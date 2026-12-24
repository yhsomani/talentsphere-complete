import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';
import { MemoryModerationStore } from '../../apps/api/src/storage/moderation-store.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

// Two people acting on one case at the same moment. Every step checks the case,
// waits for the store, then changes it, so both used to pass the check and the
// case and the account could end up disagreeing (verification finding V-1).
type App = Awaited<ReturnType<typeof buildApp>>;
let app: App;
let nextAccount = 0;

const token = (n: number, role: string) =>
  createSessionToken(`00000000-0000-4000-a000-00000000a00${n}`, `staff${n}@example.test`, [
    role,
  ] as never);
const moderatorA = token(1, 'moderator');
const moderatorB = token(2, 'moderator');
const admin = token(3, 'platform_admin');

const call = async (method: 'GET' | 'POST', url: string, bearer: string, payload?: object) => {
  const res = await app.inject({
    method,
    url: `/api/v1${url}`,
    headers: bearer ? { authorization: `Bearer ${bearer}` } : {},
    payload,
  });
  return { status: res.statusCode, body: res.json() };
};

const register = async () => {
  const { body } = await call('POST', '/auth/register', '', {
    email: `race${++nextAccount}@example.test`,
    password: 'Password123!Secure',
    dateOfBirth: '1990-05-17',
    fullName: `Person ${nextAccount}`,
    role: 'candidate',
  });
  return { id: body.user.id as string, token: body.token as string };
};

const accountStatus = async (id: string) => {
  const { body } = await call('GET', '/admin/users?limit=100', admin);
  return body.users.find((u: { id: string }) => u.id === id).status as string;
};

const reportAbout = async (accountId: string) => {
  const reporter = await register();
  const { body } = await call('POST', '/moderation/reports', reporter.token, {
    targetType: 'user',
    targetId: accountId,
    reason: 'spam',
  });
  return body.report.id as string;
};

const resolve = (reportId: string, by: string, action: string) =>
  call('POST', `/moderation/reports/${reportId}/resolve`, by, {
    action,
    resolutionNotes: 'Reviewed the evidence.',
  });

beforeAll(async () => {
  app = await buildApp({ NODE_ENV: 'test', LOG_LEVEL: 'error' } as never);
  // As slow as a database.
  const slow = () => new Promise<void>((done) => setTimeout(done, 20));
  vi.spyOn(MemoryCoreStore.prototype, 'commit').mockImplementation(slow);
  for (const method of ['saveReport', 'saveAppeal'] as const) {
    vi.spyOn(MemoryModerationStore.prototype, method).mockImplementation(slow);
  }
});

afterAll(async () => {
  vi.restoreAllMocks();
  await app.close();
});

it('two decisions on one report at once: one is taken, the other is refused', async () => {
  const person = await register();
  const reportId = await reportAbout(person.id);

  const both = await Promise.all([
    resolve(reportId, moderatorA, 'user_suspended'),
    resolve(reportId, moderatorB, 'dismissed'),
  ]);

  expect(both.map((r) => r.status)).toEqual([200, 409]);
  expect(await accountStatus(person.id)).toBe('suspended');
  const { body } = await call('GET', `/moderation/reports/${reportId}`, admin);
  expect(body.report.actionTaken).toBe('user_suspended');
});

it('two appeals and two reviews at once: one of each is taken', async () => {
  const person = await register();
  const reportId = await reportAbout(person.id);
  expect((await resolve(reportId, moderatorA, 'user_suspended')).status).toBe(200);

  const appeal = () =>
    call('POST', `/moderation/reports/${reportId}/appeal`, person.token, {
      reason: 'This decision is a mistake.',
    });
  const appeals = await Promise.all([appeal(), appeal()]);
  expect(appeals.map((r) => r.status)).toEqual([201, 409]);

  const review = (by: string, decision: string) =>
    call('POST', `/moderation/appeals/${appeals[0]!.body.appeal.id}/review`, by, {
      decision,
      decisionNotes: 'Read again with the evidence.',
    });
  const reviews = await Promise.all([review(moderatorB, 'upheld'), review(admin, 'denied')]);
  expect(reviews.map((r) => r.status)).toEqual([200, 409]);
  expect(reviews[0]!.body.appeal.status).toBe('upheld');
  expect(await accountStatus(person.id)).toBe('active');
});

it('a refused or failed step does not keep the case locked', async () => {
  const person = await register();
  const reportId = await reportAbout(person.id);
  vi.spyOn(MemoryCoreStore.prototype, 'commit').mockRejectedValueOnce(new Error('down'));
  expect((await resolve(reportId, moderatorA, 'dismissed')).status).toBe(500);
  expect((await resolve(reportId, moderatorA, 'dismissed')).status).toBe(200);
});

it('two reports about one account at once: each decided report agrees with the account', async () => {
  const person = await register();
  const first = await reportAbout(person.id);
  const second = await reportAbout(person.id);
  expect((await resolve(first, moderatorA, 'user_suspended')).status).toBe(200);
  const appeal = await call('POST', `/moderation/reports/${first}/appeal`, person.token, {
    reason: 'This decision is a mistake.',
  });

  const [review, decision] = await Promise.all([
    call('POST', `/moderation/appeals/${appeal.body.appeal.id}/review`, moderatorB, {
      decision: 'upheld',
      decisionNotes: 'Read again with the evidence.',
    }),
    resolve(second, moderatorA, 'user_suspended'),
  ]);

  expect([review.status, decision.status]).toEqual([200, 409]);
  expect(await accountStatus(person.id)).toBe('active');
  const { body } = await call('GET', `/moderation/reports/${second}`, admin);
  expect(body.report.status).toBe('pending');
});

it('a decision whose account change fails is not recorded, so it can be made again', async () => {
  const person = await register();
  const reportId = await reportAbout(person.id);
  vi.spyOn(MemoryCoreStore.prototype, 'commit').mockRejectedValueOnce(new Error('down'));
  expect((await resolve(reportId, moderatorA, 'user_suspended')).status).toBe(500);
  expect(await accountStatus(person.id)).toBe('active');
  expect((await resolve(reportId, moderatorA, 'user_suspended')).status).toBe(200);
  expect(await accountStatus(person.id)).toBe('suspended');
});
