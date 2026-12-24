import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';

/**
 * Marking something read twice at once is one outcome, not a conflict: two
 * tabs, or a page that loads while it refreshes, must both be answered.
 */
describe('Reading the same thing twice at once', () => {
  let app: FastifyInstance;
  const tokens: Record<string, string> = {};
  const profiles: Record<string, string> = {};
  let threadId: string;

  const call = async (method: 'GET' | 'POST', url: string, who: string, payload?: object) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: tokens[who] ? { authorization: `Bearer ${tokens[who]}` } : {},
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: res.json() };
  };
  const send = () => call('POST', `/threads/${threadId}/messages`, 'ann', { content: 'Hello' });
  // As slow as a database.
  const slowCommits = () =>
    vi
      .spyOn(MemoryCoreStore.prototype, 'commit')
      .mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 20)));
  const unread = async () => (await call('GET', '/notifications/summary', 'ben')).body.unreadCount;

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' });
    for (const who of ['ann', 'ben']) {
      const res = await call('POST', '/auth/register', who, {
        email: `${who}@reading.example`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: who,
      });
      expect(res.status).toBe(201);
      tokens[who] = res.body.token;
      profiles[who] = res.body.profile.id;
    }
    const asked = await call('POST', '/connections/request', 'ann', { recipientId: profiles.ben });
    await call('POST', `/connections/${asked.body.connection.id}/respond`, 'ben', {
      action: 'accept',
    });
    const thread = await call('POST', '/threads', 'ann', {
      recipientId: profiles.ben,
      initialMessage: 'Hi',
    });
    expect(thread.status).toBe(201);
    threadId = thread.body.thread.id;
  });
  afterEach(() => vi.restoreAllMocks());
  afterAll(() => app.close());

  it('opens a conversation with a new message in two tabs', async () => {
    expect((await send()).status).toBe(201);
    slowCommits();

    const opened = await Promise.all([1, 2].map(() => call('GET', `/threads/${threadId}`, 'ben')));

    expect(opened.map((res) => res.status)).toEqual([200, 200]);
    expect(opened.map((res) => res.body.messages.length)).toEqual([2, 2]);
    // The connection request is a notification of its own and stays unread.
    expect(await unread()).toBe(1);
  });

  it('marks all notifications read twice', async () => {
    expect((await send()).status).toBe(201);
    slowCommits();

    const marked = await Promise.all(
      [1, 2].map(() => call('POST', '/notifications/mark-read', 'ben', { all: true }))
    );

    expect(marked.map((res) => res.status)).toEqual([200, 200]);
    expect(marked.map((res) => res.body.unreadCount)).toEqual([0, 0]);
    expect(await unread()).toBe(0);
  });
});
