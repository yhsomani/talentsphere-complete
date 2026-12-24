import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { MemoryCoreStore, type CoreStore } from '../../apps/api/src/storage/core-store.js';

/**
 * Two writes to one profile at once: the second starts from a copy that the
 * first is about to replace, so it must be refused and not undo the first. The
 * same holds for anything saved while the account is being deleted.
 */
describe('Writes to one profile at the same time (GAP-323)', () => {
  let app: FastifyInstance;
  let token: string;
  let profileId: string;
  let userId: string;
  const password = 'Password123!Secure';

  const call = async (method: 'GET' | 'POST' | 'PATCH' | 'PUT', url: string, payload?: object) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: res.json() };
  };

  beforeEach(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' });
    token = '';
    const res = await call('POST', '/auth/register', {
      email: 'race@profile.example',
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Rosa Race',
    });
    expect(res.status).toBe(201);
    token = res.body.token;
    profileId = res.body.profile.id;
    userId = res.body.user.id;
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('keeps every change that was answered as saved', async () => {
    // As slow as a database.
    vi.spyOn(MemoryCoreStore.prototype, 'commit').mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 20))
    );
    const [first, second] = await Promise.all([
      call('PATCH', '/profile/me', { privacy: 'private' }),
      call('PATCH', '/profile/me', { headline: 'Site reliability engineer' }),
    ]);

    expect([first.status, second.status]).toEqual([200, 409]);
    expect(second.body.error.code).toBe('CONFLICT');
    expect((await call('GET', '/profile/me')).body.profile.privacy).toBe('private');

    const again = await call('PATCH', '/profile/me', { headline: 'Site reliability engineer' });
    expect(again.status).toBe(200);
    expect(again.body.profile).toMatchObject({
      privacy: 'private',
      headline: 'Site reliability engineer',
    });
  });

  it('saves nothing new for an account while it is being deleted', async () => {
    let saves: Array<ReturnType<typeof call>> = [];
    const store: CoreStore = MemoryCoreStore.prototype;
    vi.spyOn(store, 'commit').mockImplementation(async (ops) => {
      const deletes = ops.some((op) => op.kind === 'notificationsDeleteForRecipient');
      if (deletes) {
        saves = [
          call('PATCH', '/profile/me', { headline: 'Still here' }),
          call('POST', '/candidates/work-history', {
            companyName: 'Late Works',
            title: 'Engineer',
            startDate: '2021-01-01',
            isCurrent: true,
          }),
          call('POST', '/resumes', { title: 'Late resume' }),
        ];
      }
      await new Promise((resolve) => setTimeout(resolve, deletes ? 20 : 60));
    });

    const erased = await call('POST', '/settings/erasure/execute', {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    expect((await Promise.all(saves)).map((res) => res.status)).toEqual([409, 409, 409]);

    token = createSessionToken('00000000-0000-4000-a000-0000000000a1', 'admin@profile.example', [
      'platform_admin',
    ]);
    const left = JSON.stringify([
      (await call('GET', `/profile/${profileId}`)).body,
      (await call('GET', `/candidates/${userId}/work-history`)).body,
    ]);
    expect(left).not.toMatch(/Rosa Race|Still here|Late Works/);
  });
});
