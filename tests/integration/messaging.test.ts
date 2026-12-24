import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { FastifyInstance } from 'fastify';
import crypto from 'node:crypto';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';

describe('Direct Messaging Integration (F-10, WF-10)', () => {
  let app: FastifyInstance;
  let aliceToken: string;
  let aliceProfileId: string;
  let bobToken: string;
  let bobProfileId: string;
  let charlieToken: string;
  let charlieProfileId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: 0,
      LOG_LEVEL: 'error',
    });
    await app.ready();

    // 1. Register Alice
    const aliceRes = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'alice.msg@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Alice Messaging',
        role: 'candidate',
      },
    });
    const aliceJson = aliceRes.json();
    aliceToken = aliceJson.token;
    aliceProfileId = aliceJson.profile.id;

    // 2. Register Bob
    const bobRes = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'bob.msg@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Bob Messaging',
        role: 'candidate',
      },
    });
    const bobJson = bobRes.json();
    bobToken = bobJson.token;
    bobProfileId = bobJson.profile.id;

    // 3. Register Charlie
    const charlieRes = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'charlie.outsider@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Charlie Outsider',
        role: 'candidate',
      },
    });
    const charlieJson = charlieRes.json();
    charlieToken = charlieJson.token;
    charlieProfileId = charlieJson.profile.id;

    // 4. Alice and Bob connect. Charlie stays a stranger to both.
    const requested = await app.inject({
      method: 'POST',
      url: '/api/v1/connections/request',
      headers: { authorization: `Bearer ${aliceToken}` },
      payload: { recipientId: bobProfileId },
    });
    expect(requested.statusCode).toBe(201);
    const accepted = await app.inject({
      method: 'POST',
      url: `/api/v1/connections/${requested.json().connection.id}/respond`,
      headers: { authorization: `Bearer ${bobToken}` },
      payload: { action: 'accept' },
    });
    expect(accepted.statusCode).toBe(200);
  });

  it('refuses a conversation with someone you are not connected to and never applied with', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${charlieToken}` },
      payload: { recipientId: aliceProfileId, initialMessage: 'Unsolicited hello' },
    });
    expect(res.statusCode).toBe(403);
    expect(res.json().error.message).toContain('connected with');
    const aliceThreads = await app.inject({
      method: 'GET',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${aliceToken}` },
    });
    expect(aliceThreads.json().threads).toHaveLength(0);
  });

  afterAll(async () => {
    await app.close();
  });

  it('prevents self-messaging when creating threads', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${aliceToken}` },
      payload: {
        recipientId: aliceProfileId,
        initialMessage: 'Talking to myself',
      },
    });

    expect(res.statusCode).toBe(422);
    expect(res.json().error.code).toBe('VALIDATION_FAILED');
  });

  it('creates thread, sends initial message, and enforces participant privacy (F-10)', async () => {
    // 1. Alice creates thread with Bob
    const createRes = await app.inject({
      method: 'POST',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${aliceToken}` },
      payload: {
        recipientId: bobProfileId,
        subject: 'TypeScript Collaboration',
        initialMessage: 'Hey Bob, want to pair on the Fastify modular monolith?',
        clientMessageId: 'alice-init-1',
      },
    });
    expect(createRes.statusCode).toBe(201);
    const threadData = createRes.json();
    const threadId = threadData.thread.id;
    expect(threadId).toBeDefined();
    expect(threadData.message.content).toContain('Hey Bob');

    // 2. Alice views threads -> 0 unread for Alice
    const aliceThreadsRes = await app.inject({
      method: 'GET',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${aliceToken}` },
    });
    expect(aliceThreadsRes.statusCode).toBe(200);
    const aliceThreads = aliceThreadsRes.json().threads;
    expect(aliceThreads).toHaveLength(1);
    expect(aliceThreads[0].unreadCount).toBe(0);

    // 3. Bob views threads -> 1 unread for Bob
    const bobThreadsRes = await app.inject({
      method: 'GET',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${bobToken}` },
    });
    expect(bobThreadsRes.statusCode).toBe(200);
    const bobThreads = bobThreadsRes.json().threads;
    expect(bobThreads).toHaveLength(1);
    expect(bobThreads[0].unreadCount).toBe(1);

    // 4. Charlie (outsider) views threads -> 0 threads
    const charlieThreadsRes = await app.inject({
      method: 'GET',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${charlieToken}` },
    });
    expect(charlieThreadsRes.statusCode).toBe(200);
    expect(charlieThreadsRes.json().threads).toHaveLength(0);

    // 5. Charlie attempts to read Alice & Bob thread -> 403 FORBIDDEN
    const charlieReadRes = await app.inject({
      method: 'GET',
      url: `/api/v1/threads/${threadId}`,
      headers: { authorization: `Bearer ${charlieToken}` },
    });
    expect(charlieReadRes.statusCode).toBe(403);
    expect(charlieReadRes.json().error.code).toBe('FORBIDDEN');

    // 6. Charlie attempts to send message into Alice & Bob thread -> 403 FORBIDDEN
    const charlieSendRes = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/messages`,
      headers: { authorization: `Bearer ${charlieToken}` },
      payload: {
        content: 'I am spying on you',
      },
    });
    expect(charlieSendRes.statusCode).toBe(403);
    expect(charlieSendRes.json().error.code).toBe('FORBIDDEN');

    // 7. Bob reads thread -> messages marked read
    const bobReadRes = await app.inject({
      method: 'GET',
      url: `/api/v1/threads/${threadId}`,
      headers: { authorization: `Bearer ${bobToken}` },
    });
    expect(bobReadRes.statusCode).toBe(200);
    expect(bobReadRes.json().messages).toHaveLength(1);

    // Bob unread count is now 0
    const bobThreadsAfterRead = await app.inject({
      method: 'GET',
      url: '/api/v1/threads',
      headers: { authorization: `Bearer ${bobToken}` },
    });
    expect(bobThreadsAfterRead.json().threads[0].unreadCount).toBe(0);

    // 8. Bob replies with clientMessageId for deduplication (WF-10, WIT-010)
    const bobReplyRes1 = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/messages`,
      headers: { authorization: `Bearer ${bobToken}` },
      payload: {
        content: 'Sounds great Alice! Lets build it.',
        clientMessageId: 'bob-reply-uuid-1234',
      },
    });
    expect(bobReplyRes1.statusCode).toBe(201);
    const bobMsgId = bobReplyRes1.json().message.id;

    // 9. Bob retries sending identical clientMessageId -> idempotent 200 with deduplicated: true
    const bobReplyRes2 = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/messages`,
      headers: { authorization: `Bearer ${bobToken}` },
      payload: {
        content: 'Sounds great Alice! Lets build it.',
        clientMessageId: 'bob-reply-uuid-1234',
      },
    });
    expect(bobReplyRes2.statusCode).toBe(200);
    expect(bobReplyRes2.json().deduplicated).toBe(true);
    expect(bobReplyRes2.json().message.id).toBe(bobMsgId);

    // 10. Verify worker queue dispatched messaging event
    const jobsRes = await app.inject({
      method: 'GET',
      url: '/api/v1/internal/worker-jobs',
    });
    const jobs = jobsRes.json().jobs;
    const msgJob = jobs.find(
      (j: any) => j.type === 'messaging.message.sent' && j.payload.messageId === bobMsgId
    );
    expect(msgJob).toBeDefined();
    expect(msgJob.payload.recipientIds).toContain(aliceProfileId);
  });

  // POST /threads/:id/read had no test (audit A10-003, cross-review C-24 T3).
  it('marks a thread read for a participant only (POST /threads/:id/read)', async () => {
    const auth = (token: string) => ({ authorization: `Bearer ${token}` });
    const started = await app.inject({
      method: 'POST',
      url: '/api/v1/threads',
      headers: auth(aliceToken),
      payload: { recipientId: bobProfileId, initialMessage: 'Unread until Bob says so' },
    });
    expect([200, 201]).toContain(started.statusCode);
    const threadId = started.json().thread.id;
    const sent = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/messages`,
      headers: auth(aliceToken),
      payload: { content: 'One more unread message' },
    });
    expect(sent.statusCode).toBe(201);
    const unreadFor = async (token: string) => {
      const res = await app.inject({ method: 'GET', url: '/api/v1/threads', headers: auth(token) });
      expect(res.statusCode).toBe(200);
      return res.json().threads.find((t: any) => t.id === threadId).unreadCount as number;
    };
    expect(await unreadFor(bobToken)).toBeGreaterThan(0);

    // No token, a non-participant and an unknown thread are refused, and
    // none of them changes Bob's read position.
    const anon = await app.inject({ method: 'POST', url: `/api/v1/threads/${threadId}/read` });
    expect(anon.statusCode).toBe(401);
    const outsider = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/read`,
      headers: auth(charlieToken),
    });
    expect(outsider.statusCode).toBe(403);
    expect(outsider.json().error.code).toBe('FORBIDDEN');
    const unknown = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${crypto.randomUUID()}/read`,
      headers: auth(bobToken),
    });
    expect(unknown.statusCode).toBe(404);
    expect(await unreadFor(bobToken)).toBeGreaterThan(0);
    const aliceBefore = await unreadFor(aliceToken);

    const read = await app.inject({
      method: 'POST',
      url: `/api/v1/threads/${threadId}/read`,
      headers: auth(bobToken),
    });
    expect(read.statusCode).toBe(200);
    expect(Number.isNaN(Date.parse(read.json().lastReadAt))).toBe(false);
    expect(await unreadFor(bobToken)).toBe(0);
    // Bob reading moves only Bob's position.
    expect(await unreadFor(aliceToken)).toBe(aliceBefore);
  });

  it.each([
    ['opening the conversation', 'GET', ''],
    ['marking it as read', 'POST', '/read'],
  ] as const)('%s leaves a message that is still being stored unread', async (_w, method, path) => {
    const call = (as: string, verb: 'GET' | 'POST', url: string, payload?: object) =>
      app.inject({ method: verb, url, headers: { authorization: `Bearer ${as}` }, payload });
    const { threads } = (await call(bobToken, 'GET', '/api/v1/threads')).json();
    const url = `/api/v1/threads/${threads[0].id}`;
    await call(aliceToken, 'POST', `${url}/messages`, { content: 'Seen before it was opened' });

    // Not in the millisecond of the message before it: read receipts count in those.
    const sentBefore = Date.now();
    await vi.waitUntil(() => Date.now() > sentBefore);

    // The next message is stored slowly, as on a database.
    let stored = () => {};
    const commit = vi
      .spyOn(MemoryCoreStore.prototype, 'commit')
      .mockImplementationOnce(() => new Promise<void>((resolve) => (stored = resolve)));
    const sending = call(aliceToken, 'POST', `${url}/messages`, { content: 'Not seen yet' });
    await vi.waitFor(() => expect(commit).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 5));
    expect((await call(bobToken, method, `${url}${path}`)).statusCode).toBe(200);
    stored();
    expect((await sending).statusCode).toBe(201);
    commit.mockRestore();

    const after = (await call(bobToken, 'GET', '/api/v1/threads')).json();
    expect(after.threads[0].unreadCount).toBe(1);
  });

  it('keeps messages of the same millisecond in the order they were sent', async () => {
    const call = (as: string, verb: 'GET' | 'POST', url: string, payload?: object) =>
      app.inject({ method: verb, url, headers: { authorization: `Bearer ${as}` }, payload });
    const { threads } = (await call(bobToken, 'GET', '/api/v1/threads')).json();
    const url = `/api/v1/threads/${threads[0].id}`;
    const sent = Array.from({ length: 8 }, (_, n) => `Same moment ${n}`);
    vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + 5 });
    try {
      for (const [n, content] of sent.entries()) {
        const res = await call(n % 2 ? aliceToken : bobToken, 'POST', `${url}/messages`, {
          content,
        });
        expect(res.statusCode).toBe(201);
      }
    } finally {
      vi.useRealTimers();
    }
    const { messages } = (await call(bobToken, 'GET', url)).json();
    expect(messages.slice(-8).map((m: { content: string }) => m.content)).toEqual(sent);
  });
});
