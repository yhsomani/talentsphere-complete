import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

// ADR-044: the scheduled privacy sweep carries out an erasure request once its
// 14-day cancel window has ended (ADR-024), and purges records past retention
// (GAP-026). The interval is off in tests; the sweep functions are called directly.
type SweepApp = FastifyInstance & {
  runDueErasures(nowIso?: string): Promise<number>;
  runRetentionPurge(
    nowIso?: string
  ): Promise<{ resetTokens: number; imports: number; reportTexts: number }>;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const inDays = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
const PASSWORD = 'Password123!Secure';

describe('Privacy sweep (ADR-044)', () => {
  let app: SweepApp;

  beforeAll(async () => {
    app = (await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
    })) as SweepApp;
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  const register = async (email: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Sweep Person',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    return JSON.parse(res.body).token as string;
  };
  const requestErasure = (token: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/request',
      headers: { authorization: `Bearer ${token}` },
      payload: { confirm: true },
    });
  const signIn = (email: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password: PASSWORD },
    });

  it('erases an account only after the 14-day cancel window, without the person', async () => {
    const email = 'sweep.erase@example.com';
    const token = await register(email);
    expect((await requestErasure(token)).statusCode).toBe(201);

    // Inside the window nothing happens.
    expect(await app.runDueErasures(inDays(13))).toBe(0);
    expect((await signIn(email)).statusCode).toBe(200);

    // After it, the sweep completes the request well before day 30.
    expect(await app.runDueErasures(inDays(15))).toBeGreaterThanOrEqual(1);
    expect((await signIn(email)).statusCode).not.toBe(200);
    // Nothing is left due, so a second sweep does nothing.
    expect(await app.runDueErasures(inDays(15))).toBe(0);
  });

  it('leaves a cancelled request alone', async () => {
    const email = 'sweep.cancel@example.com';
    const token = await register(email);
    const requestId = JSON.parse((await requestErasure(token)).body).erasureRequest.id;
    const cancel = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/cancel',
      headers: { authorization: `Bearer ${token}` },
      payload: { requestId },
    });
    expect(cancel.statusCode).toBe(200);

    await app.runDueErasures(inDays(20));
    expect((await signIn(email)).statusCode).toBe(200);
  });

  it('purges password-reset records a day after they expire', async () => {
    const email = 'sweep.reset@example.com';
    await register(email);
    const reset = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email },
    });
    expect(reset.statusCode).toBe(202);

    expect((await app.runRetentionPurge(new Date().toISOString())).resetTokens).toBe(0);
    expect((await app.runRetentionPurge(inDays(2))).resetTokens).toBeGreaterThanOrEqual(1);
  });

  // GAP-233, BR-273.
  it('clears what an erased person wrote in a report once the case and the appeal time are over', async () => {
    const moderator = createSessionToken(crypto.randomUUID(), 'moderator@example.com', [
      'moderator',
    ]);
    const send = async (method: 'GET' | 'POST', url: string, token: string, payload?: object) => {
      const res = await app.inject({
        method,
        url: `/api/v1${url}`,
        headers: { authorization: `Bearer ${token}` },
        ...(payload ? { payload } : {}),
      });
      expect(res.statusCode, res.body).toBeLessThan(300);
      return res.json();
    };
    const target = await register('sweep.target@example.com');
    const targetId = (await send('GET', '/auth/session', target)).user.id;
    const file = async (email: string) => {
      const token = await register(email);
      const { report } = await send('POST', '/moderation/reports', token, {
        targetType: 'user',
        targetId,
        reason: 'harassment',
        details: `Written by ${email}`,
      });
      return { token, id: report.id as string };
    };
    const details = async (id: string) =>
      (await send('GET', `/moderation/reports/${id}`, moderator)).report.details;
    const leaver = await file('sweep.leaver@example.com');
    const stayer = await file('sweep.stayer@example.com');
    const open = await file('sweep.open@example.com');
    for (const { id } of [leaver, stayer]) {
      await send('POST', `/moderation/reports/${id}/resolve`, moderator, {
        action: 'warning',
        resolutionNotes: 'A first warning.',
      });
    }
    for (const { token } of [leaver, open]) {
      await send('POST', '/settings/erasure/execute', token, { currentPassword: PASSWORD });
    }

    expect((await app.runRetentionPurge(inDays(13))).reportTexts, 'can still be appealed').toBe(0);
    const { appeal } = await send('POST', `/moderation/reports/${leaver.id}/appeal`, target, {
      reason: 'I did not write that.',
    });
    expect((await app.runRetentionPurge(inDays(15))).reportTexts, 'an appeal waits').toBe(0);
    const reviewer = createSessionToken(crypto.randomUUID(), 'reviewer@example.com', ['moderator']);
    await send('POST', `/moderation/appeals/${appeal.id}/review`, reviewer, {
      decision: 'denied',
      decisionNotes: 'The decision stands.',
    });

    expect((await app.runRetentionPurge(inDays(15))).reportTexts).toBe(1);
    expect(await details(leaver.id)).toBeUndefined();
    expect(await details(stayer.id), 'an account that exists').toContain('sweep.stayer');
    expect(await details(open.id), 'a case nobody decided').toContain('sweep.open');
  });

  it('does not undo an appeal that is decided while the sweep stores another report', async () => {
    const people = await Promise.all(
      ['first', 'second', 'accused'].map((who) => register(`sweep.race.${who}@example.com`))
    );
    const [first, second, accused] = people as [string, string, string];
    const send = async (method: 'GET' | 'POST', url: string, token: string, payload?: object) => {
      const res = await app.inject({
        method,
        url: `/api/v1${url}`,
        headers: { authorization: `Bearer ${token}` },
        ...(payload ? { payload } : {}),
      });
      expect(res.statusCode, res.body).toBeLessThan(300);
      return res.json();
    };
    const staff = () =>
      createSessionToken(crypto.randomUUID(), 'race-moderator@example.com', ['moderator']);
    const moderator = staff();
    const targetId = (await send('GET', '/auth/session', accused)).user.id;
    const reports: string[] = [];
    for (const token of [first, second]) {
      const { report } = await send('POST', '/moderation/reports', token, {
        targetType: 'user',
        targetId,
        reason: 'spam',
        details: 'Many messages.',
      });
      reports.push(report.id);
      await send('POST', `/moderation/reports/${report.id}/resolve`, moderator, {
        action: 'warning',
        resolutionNotes: 'A first warning.',
      });
      await send('POST', '/settings/erasure/execute', token, { currentPassword: PASSWORD });
    }
    const { appeal } = await send('POST', `/moderation/reports/${reports[1]}/appeal`, accused, {
      reason: 'I did not write that.',
    });

    // The first store of the sweep waits until the appeal is decided.
    const commit = MemoryCoreStore.prototype.commit;
    const slow = vi.spyOn(MemoryCoreStore.prototype, 'commit');
    slow.mockImplementationOnce(async function (this: MemoryCoreStore, ...args) {
      await send('POST', `/moderation/appeals/${appeal.id}/review`, staff(), {
        decision: 'upheld',
        decisionNotes: 'The warning was a mistake.',
      });
      return commit.apply(this, args);
    });
    try {
      await app.runRetentionPurge(inDays(15));
    } finally {
      slow.mockRestore();
    }
    const { report } = await send('GET', `/moderation/reports/${reports[1]}`, moderator);
    expect(report.status).toBe('dismissed');
  });
});
