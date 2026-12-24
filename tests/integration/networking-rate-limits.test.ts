// CF-39: connection requests and warm-intro path queries have a per-account
// budget, shared across the routes of a group.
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

describe('Networking rate limits (CF-39)', () => {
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

  it('stops an account after 30 warm-intro path queries, and only that account', async () => {
    const prober = await register(app, 'prober.cf39@example.com');
    const other = await register(app, 'other.cf39@example.com');
    const query = (token: string) =>
      app.inject({
        method: 'GET',
        url: `/api/v1/networking/warm-intros/paths?targetUserId=${other.user.id}`,
        headers: { authorization: `Bearer ${token}` },
      });
    for (let i = 0; i < 30; i++) expect((await query(prober.token)).statusCode).toBe(200);
    const blocked = await query(prober.token);
    expect(blocked.statusCode).toBe(429);
    expect((await query(other.token)).statusCode).toBe(200);
  });

  it('stops an account after 30 connection requests', async () => {
    const sender = await register(app, 'sender.cf39@example.com');
    const send = () =>
      app.inject({
        method: 'POST',
        url: '/api/v1/connections/request',
        headers: { authorization: `Bearer ${sender.token}` },
        // An unknown recipient answers 404 but still spends the budget.
        payload: { recipientId: '00000000-0000-4000-8000-000000000000' },
      });
    for (let i = 0; i < 30; i++) expect((await send()).statusCode).toBe(404);
    expect((await send()).statusCode).toBe(429);
  });
});
