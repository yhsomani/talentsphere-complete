// CF-39: a person on the recipient's block list cannot send a connection
// request, and gets the same answer as for a closed inbox.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

async function register(app: FastifyInstance, email: string) {
  const res = await app.inject({
    method: 'POST',
    url: '/api/v1/auth/register',
    payload: {
      email,
      password: 'a-long-enough-passphrase',
      dateOfBirth: '1990-05-17',
      fullName: email.split('@')[0],
      role: 'candidate',
    },
  });
  expect(res.statusCode).toBe(201);
  return JSON.parse(res.body) as { token: string; user: { id: string } };
}

describe('Connection block list (CF-39)', () => {
  let app: FastifyInstance;
  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    } as never);
  });
  afterAll(() => app.close());

  it('refuses a blocked sender and accepts everyone else', async () => {
    const recipient = await register(app, 'recipient.block@example.com');
    const blocked = await register(app, 'blocked.block@example.com');
    const friend = await register(app, 'friend.block@example.com');
    const prefs = await app.inject({
      method: 'POST',
      url: '/api/v1/networking/warm-intros/preferences',
      headers: { authorization: `Bearer ${recipient.token}` },
      payload: { blockedUserIds: [blocked.user.id] },
    });
    expect(prefs.statusCode).toBe(200);

    const send = (token: string) =>
      app.inject({
        method: 'POST',
        url: '/api/v1/connections/request',
        headers: { authorization: `Bearer ${token}` },
        payload: { recipientId: recipient.user.id },
      });
    expect((await send(blocked.token)).statusCode).toBe(403);
    expect((await send(friend.token)).statusCode).toBe(201);
  });
});
