import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';
import { MemoryPasswordResetStore } from '../../apps/api/src/storage/password-reset-store.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { grantPlatformAdmin } from '../helpers/admins.js';

/**
 * Two requests about one account at the same moment, and the limits that must
 * hold between them (GAP-328, GAP-329, GAP-330, GAP-332, GAP-340).
 */
type Json = Record<string, any>;
const PASSWORD = 'Password123!Secure';
const staff = createSessionToken(
  '00000000-0000-4000-a000-0000000000d1',
  'staff@staff.invalid',
  ['platform_admin'],
  3600
);

const caller =
  (app: FastifyInstance) =>
  async (method: string, url: string, token?: string, payload?: unknown, from = '127.0.0.1') => {
    const res = await app.inject({
      method: method as never,
      url: `/api/v1${url}`,
      remoteAddress: from,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      ...(payload ? { payload: payload as never } : {}),
    });
    return { status: res.statusCode, body: (res.body ? JSON.parse(res.body) : {}) as Json };
  };

describe('one account, two requests at once', () => {
  let app: FastifyInstance;
  let call: ReturnType<typeof caller>;
  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', LOG_LEVEL: 'fatal' });
    call = caller(app);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
  afterAll(async () => {
    await app.close();
  });
  const register = async (name: string) => {
    const email = `${name}@account-races.example`;
    const res = await call('POST', '/auth/register', undefined, {
      email,
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: name,
      role: 'candidate',
    });
    expect(res.status).toBe(201);
    return { email, token: res.body.token as string, id: res.body.user.id as string };
  };
  /** About as long as a slow database takes to answer. */
  const roundTrip = () => new Promise<void>((resolve) => setTimeout(resolve, 30));
  /** Holds the next write until the test lets it go. */
  const holdNextWrite = () => {
    let release = () => {};
    // The memory store keeps nothing of its own, so there is no write to pass on.
    const spy = vi
      .spyOn(MemoryCoreStore.prototype, 'commit')
      .mockImplementationOnce(() => new Promise<void>((resolve) => (release = resolve)));
    return {
      reached: () => vi.waitFor(() => expect(spy).toHaveBeenCalled()),
      release: () => release(),
    };
  };

  it('refuses the old password while it is being changed (GAP-328)', async () => {
    const person = await register('changing');
    const write = holdNextWrite();
    const change = call('POST', '/auth/password', person.token, {
      currentPassword: PASSWORD,
      newPassword: 'Another-password-1',
    });
    await write.reached();
    const signIn = call('POST', '/auth/login', undefined, {
      email: person.email,
      password: PASSWORD,
    });
    // Long enough to check a password: without the turn it would answer here.
    await Promise.race([signIn, new Promise((resolve) => setTimeout(resolve, 1500))]);
    write.release();
    expect((await change).status).toBe(200);
    expect((await signIn).status).toBe(401);
    const again = await call('POST', '/auth/login', undefined, {
      email: person.email,
      password: 'Another-password-1',
    });
    expect(again.status).toBe(200);
    expect((await call('GET', '/auth/session', again.body.token)).status).toBe(200);
  });

  it('sends at most three reset emails, also for requests at once (GAP-330)', async () => {
    const person = await register('forgetful');
    const count = MemoryPasswordResetStore.prototype.countSince;
    vi.spyOn(MemoryPasswordResetStore.prototype, 'countSince').mockImplementation(async function (
      this: MemoryPasswordResetStore,
      ...args
    ) {
      const sent = await count.apply(this, args);
      await roundTrip();
      return sent;
    });
    const asked = await Promise.all(
      Array.from({ length: 8 }, (_, n) =>
        call(
          'POST',
          '/auth/password-reset/request',
          undefined,
          { email: person.email },
          `10.0.0.${n + 1}`
        )
      )
    );
    expect(asked.map((r) => r.status)).toEqual(Array(8).fill(202));
    const { jobs } = (await call('GET', '/internal/worker-jobs')).body;
    expect(
      jobs.filter(
        (j: Json) => j.type === 'auth.password_reset_requested' && j.payload.to === person.email
      )
    ).toHaveLength(3);
  });

  it.each([
    ['roles', { roles: ['candidate'] }],
    ['status', { status: 'suspended', reason: 'A disagreement' }],
  ])('leaves one of two admins who take away each other’s %s (GAP-332)', async (what, change) => {
    const admins = [await register(`one-${what}`), await register(`two-${what}`)];
    for (const admin of admins) {
      await grantPlatformAdmin(
        async (token) =>
          (
            await call('PATCH', `/admin/users/${admin.id}/roles`, token, {
              roles: ['platform_admin'],
            })
          ).status
      );
    }
    vi.spyOn(MemoryCoreStore.prototype, 'commit').mockImplementation(roundTrip);
    const results = await Promise.all([
      call('PATCH', `/admin/users/${admins[1].id}/${what}`, admins[0].token, change),
      call('PATCH', `/admin/users/${admins[0].id}/${what}`, admins[1].token, change),
    ]);
    expect(results.map((r) => r.status).sort()).toEqual([200, 403]);
  });

  it('answers with the text it keeps when a character is broken in half (GAP-340)', async () => {
    const person = await register('broken');
    const nested = '['.repeat(5000) + ']'.repeat(5000);
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/evidence',
      headers: { authorization: `Bearer ${person.token}`, 'content-type': 'application/json' },
      payload: `{"type":"project","title":"Half \\ud83d of it","description":"Whole \\ud83d\\ude00","source":"github","provenance":"direct","recencyDate":"2026-01-01","extra\\udc00":${nested}}`,
    });
    expect(res.statusCode, res.body).toBe(201);
    expect(res.json().evidence).toMatchObject({
      title: 'Half \uFFFD of it',
      description: 'Whole \u{1F600}',
    });
  });
});

describe('limits per client address (GAP-329)', () => {
  it('counts every address of one IPv6 network together', async () => {
    const app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '5',
    } as never);
    const call = caller(app);
    const from = async (network: string) => {
      const statuses: number[] = [];
      for (let n = 1; n <= 6; n++) {
        statuses.push(
          (await call('GET', '/jobs', undefined, undefined, `${network}::${n}`)).status
        );
      }
      return statuses;
    };
    expect(await from('2001:db8:1:1')).toEqual([200, 200, 200, 200, 200, 429]);
    // Another network has its own count.
    expect((await from('2001:db8:1:2'))[0]).toBe(200);
    await app.close();
  });
});
