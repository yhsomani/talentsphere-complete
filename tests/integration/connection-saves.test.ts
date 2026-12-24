import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryConnectionStore } from '../../apps/api/src/storage/connection-store.js';

/**
 * A person's list of connections was read before the store answered. For a
 * person without one, two requests at the same moment each started a new list,
 * and the later one replaced the earlier until the next restart.
 */
describe('Two first connection requests at the same moment', () => {
  let app: FastifyInstance;
  const people: Record<string, { token: string; id: string }> = {};

  const call = async (method: 'GET' | 'POST', url: string, who: string, payload?: object) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: { authorization: `Bearer ${people[who].token}` },
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: res.json() };
  };
  const connect = (from: string, to: string) =>
    call('POST', '/connections/request', from, { recipientId: people[to].id });

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    for (const who of ['ann', 'bob', 'cat']) {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `${who}@connection-saves.example`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: `${who} Connector`,
          role: 'candidate',
        },
      });
      people[who] = { token: res.json().token, id: res.json().user.id };
    }
  });
  afterAll(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('are both listed', async () => {
    // A database takes a moment to answer; memory does not.
    const store = MemoryConnectionStore.prototype;
    const insert = store.insert;
    vi.spyOn(store, 'insert').mockImplementation(async function (this: MemoryConnectionStore) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      await insert.call(this);
    });

    const sent = await Promise.all([connect('ann', 'bob'), connect('ann', 'cat')]);

    expect(sent.map((s) => s.status)).toEqual([201, 201]);
    const { connections } = (await call('GET', '/connections?status=pending_sent', 'ann')).body;
    expect(connections).toHaveLength(2);
  });
});
