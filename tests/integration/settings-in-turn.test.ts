import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryAccountMetadataStore } from '../../apps/api/src/storage/account-store.js';

/**
 * A settings save writes the whole record. Two saves at the same moment (two
 * devices, two tabs) used to start from the same settings, so the later write
 * undid the earlier one, although both answered that they were saved.
 */
describe('Two settings saves at the same moment', () => {
  let app: FastifyInstance;
  let token: string;

  const call = async (method: 'GET' | 'PATCH', payload?: object) => {
    const res = await app.inject({
      method,
      url: '/api/v1/settings',
      headers: { authorization: `Bearer ${token}` },
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, settings: res.json().settings };
  };

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'sam@settings-turn.example',
        password: 'Password123!Secure',
        fullName: 'Sam Settings',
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
    const store = MemoryAccountMetadataStore.prototype;
    const save = store.saveSettings;
    vi.spyOn(store, 'saveSettings').mockImplementation(async function (
      this: MemoryAccountMetadataStore,
      settings
    ) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      await save.call(this, settings);
    });

    const saves = await Promise.all([
      call('PATCH', { allowDirectMessages: 'none' }),
      call('PATCH', { allowConnectionRequests: false }),
    ]);

    expect(saves.map((s) => s.status)).toEqual([200, 200]);
    expect((await call('GET')).settings).toMatchObject({
      allowDirectMessages: 'none',
      allowConnectionRequests: false,
    });
  });
});
