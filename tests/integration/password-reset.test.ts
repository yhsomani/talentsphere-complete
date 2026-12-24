import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore, type CoreStore } from '../../apps/api/src/storage/core-store.js';
import { MemoryPasswordResetStore } from '../../apps/api/src/storage/password-reset-store.js';

// Password reset (ADR-019) through the API: the request answers the same way
// for unknown emails; a link works once, ends every session and does not sign
// anyone in.
describe('Password reset (ADR-019)', () => {
  let app: FastifyInstance;
  const email = 'reset.candidate@example.com';
  let oldToken: string;

  const resetJobs = async () => {
    const res = await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' });
    return (
      JSON.parse(res.body).jobs as { type: string; payload: Record<string, string> }[]
    ).filter((j) => j.type === 'auth.password_reset_requested');
  };
  const request = (address: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email: address },
    });
  const confirm = (token: string, newPassword: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/confirm',
      payload: { token, newPassword },
    });
  const login = (password: string) =>
    app.inject({ method: 'POST', url: '/api/v1/auth/login', payload: { email, password } });

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
    });
    await app.ready();
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Reset Candidate',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    oldToken = JSON.parse(res.body).token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('answers an unknown email exactly like a known one, and emails only the known one', async () => {
    const unknown = await request('nobody.here@example.com');
    const known = await request(email.toUpperCase());
    expect(unknown.statusCode).toBe(202);
    expect(known.statusCode).toBe(202);
    expect(unknown.body).toBe(known.body);
    const jobs = await resetJobs();
    expect(jobs).toHaveLength(1);
    expect(jobs[0].payload.to).toBe(email);
    expect(jobs[0].payload.token).toBeTruthy();
  });

  it('refuses a token that is unknown, and a password that is too short', async () => {
    const bad = await confirm('not-a-real-token', 'BrandNewPassword1');
    expect(bad.statusCode).toBe(422);
    expect(JSON.parse(bad.body).error.message).toContain('not valid, has expired');
    const [job] = await resetJobs();
    const short = await confirm(job.payload.token, 'short');
    expect(short.statusCode).toBe(400);
  });

  it('sets the new password once, ends every session and clears the cookie', async () => {
    const [job] = await resetJobs();
    const res = await confirm(job.payload.token, 'BrandNewPassword1');
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body).token).toBeUndefined();
    expect(String(res.headers['set-cookie'])).toContain('ts_session=; Path=/api');

    const again = await confirm(job.payload.token, 'AnotherPassword2');
    expect(again.statusCode).toBe(422);

    const session = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { authorization: `Bearer ${oldToken}` },
    });
    expect(session.statusCode).toBe(401);
    expect((await login('Password123!Secure')).statusCode).toBe(401);
    expect((await login('BrandNewPassword1')).statusCode).toBe(200);
  });

  it("using one link ends the account's other unused links", async () => {
    await request(email);
    await request(email);
    const jobs = await resetJobs();
    const [older, newer] = jobs.slice(-2);
    expect((await confirm(newer.payload.token, 'ThirdPassword33')).statusCode).toBe(200);
    expect((await confirm(older.payload.token, 'FourthPassword44')).statusCode).toBe(422);
  });

  it('sends no more than three links an hour, with the same answer', async () => {
    // Three were already sent in this hour; the fourth is answered but not sent.
    const before = (await resetJobs()).length;
    const res = await request(email);
    expect(res.statusCode).toBe(202);
    expect((await resetJobs()).length).toBe(before);
  });
});

// GAP-004: a deployed API without email delivery stores no reset token and
// queues no job, and still answers exactly as it does for an unknown email.
describe('Password reset without email delivery (deployed)', () => {
  let prodApp: FastifyInstance;

  beforeAll(async () => {
    prodApp = await buildApp(
      {
        NODE_ENV: 'production',
        STORAGE: 'memory',
        PORT: 0,
        LOG_LEVEL: 'error',
      },
      // Tests never ask the outside list (T-108).
      { breachedPasswordLookup: null }
    );
    await prodApp.ready();
    const res = await prodApp.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'no.delivery@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'No Delivery',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
  });

  afterAll(async () => {
    vi.restoreAllMocks();
    await prodApp?.close();
  });

  it('stores no token and answers like an unknown email', async () => {
    const created = vi.spyOn(MemoryPasswordResetStore.prototype, 'create');
    const request = (email: string) =>
      prodApp.inject({
        method: 'POST',
        url: '/api/v1/auth/password-reset/request',
        payload: { email },
      });
    const known = await request('no.delivery@example.com');
    const unknown = await request('nobody.at.all@example.com');
    expect(known.statusCode).toBe(202);
    expect(known.body).toBe(unknown.body);
    expect(created).not.toHaveBeenCalled();
  });
});

// GAP-322: an error means that nothing changed. Before, the new password was
// saved first, so a failure to end the unused links answered 500 while the new
// password already applied.
describe('A new password when the unused reset links cannot be ended', () => {
  let app: FastifyInstance;
  let token: string;
  const email = 'links.fail@example.com';
  const oldPassword = 'Password123!Secure';
  const newPassword = 'BrandNewPassword1';

  const post = (path: string, payload: object, bearer?: string) =>
    app.inject({
      method: 'POST',
      url: `/api/v1/auth/${path}`,
      headers: bearer ? { authorization: `Bearer ${bearer}` } : {},
      payload,
    });
  const signIn = async (password: string) => (await post('login', { email, password })).statusCode;

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' });
    const res = await post('register', {
      email,
      password: oldPassword,
      dateOfBirth: '1990-05-17',
      fullName: 'Links Fail',
      role: 'candidate',
    });
    expect(res.statusCode).toBe(201);
    token = JSON.parse(res.body).token;
  });
  afterEach(() => vi.restoreAllMocks());
  afterAll(() => app.close());

  const failOnce = () =>
    vi
      .spyOn(MemoryPasswordResetStore.prototype, 'invalidateUser')
      .mockRejectedValueOnce(new Error('database gone'));

  it('keeps the old password and the session after a failed change, and a second try works', async () => {
    failOnce();
    const change = { currentPassword: oldPassword, newPassword };

    const failed = await post('password', change, token);

    expect(failed.statusCode).toBe(500);
    expect(await signIn(newPassword)).toBe(401);
    expect(await signIn(oldPassword)).toBe(200);
    expect((await post('password', change, token)).statusCode).toBe(200);
    expect(await signIn(newPassword)).toBe(200);
  });

  it('keeps the password after a failed reset', async () => {
    await post('password-reset/request', { email });
    const jobs = JSON.parse(
      (await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' })).body
    ).jobs as { type: string; payload: Record<string, string> }[];
    const link = jobs.filter((job) => job.type === 'auth.password_reset_requested').at(-1)!;
    failOnce();

    const failed = await post('password-reset/confirm', {
      token: link.payload.token,
      newPassword: 'ThirdPassword33',
    });

    expect(failed.statusCode).toBe(500);
    expect(await signIn('ThirdPassword33')).toBe(401);
    expect(await signIn(newPassword)).toBe(200);
  });
});

// A reset asked for around a deletion used to store a record, and queue an
// email with the person's address, after the deletion had removed both.
describe('Password reset of an account that is being deleted', () => {
  const resets = MemoryPasswordResetStore.prototype;
  const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const email = 'leaving@reset.example';
  let app: FastifyInstance;
  let token: string;
  let userId: string;

  const requestReset = () =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email },
    });
  const erase = () =>
    app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${token}` },
      payload: { currentPassword: 'Password123!Secure' },
    });
  const waitingEmails = async () => {
    const res = await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' });
    return (res.json().jobs as { type: string; status: string }[]).filter(
      (job) => job.type === 'auth.password_reset_requested' && job.status === 'queued'
    );
  };
  /** Counts the person's records in the store that the app uses. */
  const watchRecords = () => {
    const eraseUser = resets.eraseUser;
    let store: MemoryPasswordResetStore | undefined;
    vi.spyOn(resets, 'eraseUser').mockImplementation(async function (
      this: MemoryPasswordResetStore,
      id
    ) {
      store = this;
      await eraseUser.call(this, id);
    });
    return () => store?.countSince(userId, new Date(0).toISOString());
  };

  beforeEach(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' });
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Lea Leaving',
      },
    });
    token = res.json().token;
    userId = res.json().user.id;
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('stores and queues nothing while the deletion runs, with the usual answer', async () => {
    const normal = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email: 'nobody@reset.example' },
    });
    const records = watchRecords();
    let asked: ReturnType<typeof requestReset> | undefined;
    const core: CoreStore = MemoryCoreStore.prototype;
    vi.spyOn(core, 'commit').mockImplementation(async (ops) => {
      if (!ops.some((op) => op.kind === 'notificationsDeleteForRecipient')) return;
      // Slower than the deletion that is under way.
      const create = resets.create;
      vi.spyOn(resets, 'create').mockImplementation(async function (
        this: MemoryPasswordResetStore,
        ...args
      ) {
        await pause(200);
        await create.call(this, ...args);
      });
      asked = requestReset();
      await pause(20);
    });

    expect((await erase()).statusCode).toBe(200);
    const answer = await asked!;

    expect([answer.statusCode, answer.body]).toEqual([normal.statusCode, normal.body]);
    expect(await records()).toBe(0);
    expect(await waitingEmails()).toEqual([]);
  });

  it('removes what a request that was already under way still saves', async () => {
    const records = watchRecords();
    const create = resets.create;
    const saving = vi.spyOn(resets, 'create').mockImplementation(async function (
      this: MemoryPasswordResetStore,
      ...args
    ) {
      await pause(300);
      await create.call(this, ...args);
    });
    const asked = requestReset();
    await vi.waitFor(() => expect(saving).toHaveBeenCalled(), { interval: 1 });

    expect((await erase()).statusCode).toBe(200);
    expect((await asked).statusCode).toBe(202);

    expect(await records()).toBe(0);
    expect(await waitingEmails()).toEqual([]);
  });

  it('cancels a reset email that was still waiting to be sent', async () => {
    await requestReset();
    expect(await waitingEmails()).toHaveLength(1);

    expect((await erase()).statusCode).toBe(200);

    expect(await waitingEmails()).toEqual([]);
  });
});
