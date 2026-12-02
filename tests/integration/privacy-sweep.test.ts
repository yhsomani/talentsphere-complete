import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

// ADR-044: the scheduled privacy sweep carries out an erasure request once its
// 14-day cancel window has ended (ADR-024), and purges records past retention
// (GAP-026). The interval is off in tests; the sweep functions are called directly.
type SweepApp = FastifyInstance & {
  runDueErasures(nowIso?: string): Promise<number>;
  runRetentionPurge(nowIso?: string): Promise<{ resetTokens: number; imports: number }>;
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
      payload: { email, password: PASSWORD, fullName: 'Sweep Person', role: 'candidate' },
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
});
