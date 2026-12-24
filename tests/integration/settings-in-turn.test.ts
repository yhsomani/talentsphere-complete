import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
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
  let sam: { token: string; id: string };

  const register = async (name: string): Promise<{ token: string; id: string }> => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${name}@settings-turn.example`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `${name} Settings`,
        role: 'candidate',
      },
    });
    return { token: res.json().token, id: res.json().user.id };
  };
  const askToConnect = async (recipientId: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/connections/request',
      headers: { authorization: `Bearer ${sam.token}` },
      payload: { recipientId },
    });
    expect(res.statusCode).toBe(201);
  };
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
    sam = await register('sam');
    token = sam.token;
  });
  afterEach(() => void vi.restoreAllMocks());
  afterAll(() => app.close());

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

  it.each([
    ['lee', 'opening the settings for the first time', false, () => call('GET')],
    ['kim', 'somebody asks to connect', true, (userId: string) => askToConnect(userId)],
  ])('keeps a change %s saves while %s', async (name, _when, savedBefore, read) => {
    const person = await register(name);
    token = person.token;
    if (savedBefore) await call('PATCH', { allowDirectMessages: 'everyone' });
    // The first read is slow, so the change is saved before that read ends.
    const store = MemoryAccountMetadataStore.prototype;
    const getSettings = store.getSettings;
    let reads = 0;
    vi.spyOn(store, 'getSettings').mockImplementation(async function (
      this: MemoryAccountMetadataStore,
      userId
    ) {
      const found = await getSettings.call(this, userId);
      await new Promise((resolve) => setTimeout(resolve, reads++ === 0 ? 60 : 1));
      return found;
    });

    const reading = read(person.id);
    await vi.waitFor(() => expect(reads).toBe(1), { interval: 1 });
    const saved = await call('PATCH', { allowDirectMessages: 'none' });
    await reading;

    expect(saved.status).toBe(200);
    expect((await call('GET')).settings.allowDirectMessages).toBe('none');
  });
});
