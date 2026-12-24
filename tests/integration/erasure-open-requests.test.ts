import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryAccountMetadataStore } from '../../apps/api/src/storage/account-store.js';
import { MemoryPortfolioStore } from '../../apps/api/src/storage/portfolio-store.js';

/**
 * A request that was already under way when an account was deleted used to
 * save after the deletion had removed that kind of record. Settings are the
 * worst case, because they can hold a saved AI key.
 */
describe('Requests of an account that is being deleted', () => {
  const store = MemoryAccountMetadataStore.prototype;
  const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  let app: FastifyInstance;
  let rows: MemoryAccountMetadataStore;
  let robin: { token: string; id: string };
  let sam: { token: string; id: string };

  const register = async (name: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${name}@settings-erasure.example`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `${name} Settings`,
        role: 'candidate',
      },
    });
    return { token: res.json().token as string, id: res.json().user.id as string };
  };
  const as = (who: { token: string }) => ({ authorization: `Bearer ${who.token}` });
  const save = (theme: string) =>
    app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      headers: as(robin),
      payload: { theme },
    });
  const erase = () =>
    app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: as(robin),
      payload: { currentPassword: 'Password123!Secure' },
    });
  /** The store takes a moment to save, as a database does. */
  const slowSaves = () => {
    const original = store.saveSettings;
    vi.spyOn(store, 'saveSettings').mockImplementation(async function (
      this: MemoryAccountMetadataStore,
      settings
    ) {
      rows = this;
      await pause(400);
      await original.call(this, settings);
    });
  };

  beforeEach(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    robin = await register('robin');
    sam = await register('sam');
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('keeps no settings of a save that was under way', async () => {
    slowSaves();
    const saving = save('dark');
    await vi.waitFor(() => expect(store.saveSettings).toHaveBeenCalled(), { interval: 1 });

    const erased = await erase();
    await saving;

    expect(erased.statusCode).toBe(200);
    expect(await rows.getSettings(robin.id)).toBeNull();
  });

  it('keeps no settings of a save that waited behind another one', async () => {
    slowSaves();
    const first = save('dark');
    await vi.waitFor(() => expect(store.saveSettings).toHaveBeenCalled(), { interval: 1 });
    const second = save('light');
    await pause(5);
    const erasing = erase();

    const answers = await Promise.all([first, second, erasing]);

    expect(answers[2].statusCode).toBe(200);
    expect(answers[1].statusCode).toBe(200);
    expect(await rows.getSettings(robin.id)).toBeNull();
  });

  it('forgets settings that somebody else was reading', async () => {
    await save('dark');
    const original = store.getSettings;
    const read = vi.spyOn(store, 'getSettings').mockImplementation(async function (
      this: MemoryAccountMetadataStore,
      userId
    ) {
      const found = await original.call(this, userId);
      await pause(400);
      return found;
    });
    const asking = app.inject({
      method: 'POST',
      url: '/api/v1/connections/request',
      headers: as(sam),
      payload: { recipientId: robin.id },
    });
    await vi.waitFor(() => expect(read).toHaveBeenCalledWith(robin.id), { interval: 1 });

    const order: string[] = [];
    const forget = vi.spyOn(store, 'erase');
    await Promise.all([
      asking.then(() => order.push('read')),
      erase().then(() => order.push('erased')),
    ]);

    expect(forget).toHaveBeenCalledWith(robin.id);
    expect(order).toEqual(['read', 'erased']);
  });

  it('removes a project that was being saved', async () => {
    const projects = MemoryPortfolioStore.prototype;
    const order: string[] = [];
    const saving = vi.spyOn(projects, 'save').mockImplementation(async () => {
      await pause(400);
      order.push('saved');
    });
    vi.spyOn(projects, 'eraseUser').mockImplementation(async () => void order.push('removed'));
    const project = app.inject({
      method: 'POST',
      url: '/api/v1/portfolio/projects',
      headers: as(robin),
      payload: { title: 'Private project', description: 'Not for others', visibility: 'private' },
    });
    await vi.waitFor(() => expect(saving).toHaveBeenCalled(), { interval: 1 });

    const erased = await erase();

    expect((await project).statusCode).toBe(201);
    expect(erased.statusCode).toBe(200);
    expect(order).toEqual(['saved', 'removed']);
  });

  it('is not stopped by a request that never ends', { timeout: 15_000 }, async () => {
    const saving = vi
      .spyOn(MemoryPortfolioStore.prototype, 'save')
      .mockImplementation(() => new Promise(() => {}));
    void app
      .inject({
        method: 'POST',
        url: '/api/v1/portfolio/projects',
        headers: as(robin),
        payload: { title: 'Stuck project', description: 'Never saved', visibility: 'private' },
      })
      .then(() => undefined);
    await vi.waitFor(() => expect(saving).toHaveBeenCalled(), { interval: 1 });

    expect((await erase()).statusCode).toBe(200);
  });
});
