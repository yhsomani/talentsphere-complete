import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';

/**
 * A save writes the whole record. Two saves at the same moment (two switches,
 * two tabs) used to start from the same preferences, so the later write undid
 * the earlier one, although both answered that they were saved.
 */
describe('Two notification preference saves at the same moment', () => {
  let app: FastifyInstance;
  let token: string;

  const call = async (method: 'GET' | 'PATCH', payload?: object) => {
    const res = await app.inject({
      method,
      url: '/api/v1/notifications/preferences',
      headers: { authorization: `Bearer ${token}` },
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, preferences: res.json().preferences };
  };

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'pat@preferences-turn.example',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Pat Preferences',
        role: 'candidate',
      },
    });
    token = res.json().token;
  });
  afterAll(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('keeps both changes', async () => {
    // A database takes a moment to answer; memory does not.
    const store = MemoryCoreStore.prototype;
    const commit = store.commit;
    vi.spyOn(store, 'commit').mockImplementation(async function (this: MemoryCoreStore, ...args) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      return commit.apply(this, args);
    });

    const saves = await Promise.all([
      call('PATCH', { allowMessages: false }),
      call('PATCH', { allowApplications: false }),
    ]);

    expect(saves.map((s) => s.status)).toEqual([200, 200]);
    expect((await call('GET')).preferences).toMatchObject({
      allowMessages: false,
      allowApplications: false,
    });
  });
});
