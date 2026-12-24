/**
 * A password known from a breach is refused at sign-up, change and reset
 * (T-108, ADR-031). When the list cannot be asked, the password is allowed.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

const BREACHED = 'correct horse battery';
const GOOD = 'a phrase nobody leaked yet';

describe('breached passwords', () => {
  let app: FastifyInstance;
  let down = false;
  const lines: string[] = [];
  const post = (url: string, payload: object, token?: string) =>
    app.inject({
      method: 'POST',
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload,
    });
  const register = (email: string, password: string) =>
    post('/auth/register', {
      email,
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Pat Person',
      role: 'candidate',
    });

  beforeAll(async () => {
    app = await buildApp(
      { NODE_ENV: 'test', PORT: 0, LOG_LEVEL: 'warn' },
      {
        logStream: { write: (line) => void lines.push(line) },
        breachedPasswordLookup: async (password) => {
          if (down) throw new Error('no answer');
          return password === BREACHED;
        },
      }
    );
    await app.ready();
  });
  afterAll(async () => {
    await app.close();
  });

  it('refuses it at sign-up, creates no account, and says what to do', async () => {
    const refused = await register('breach.signup@example.com', BREACHED);
    expect(refused.statusCode).toBe(422);
    expect(refused.json().error).toMatchObject({
      code: 'VALIDATION_FAILED',
      details: { field: 'password' },
    });
    expect(refused.json().error.message).toMatch(/known from a data breach/);
    // The address is still free.
    expect((await register('breach.signup@example.com', GOOD)).statusCode).toBe(201);
  });

  it('refuses it at a password change and keeps the old password', async () => {
    const { token } = (await register('breach.change@example.com', GOOD)).json();
    const refused = await post(
      '/auth/password',
      { currentPassword: GOOD, newPassword: BREACHED },
      token
    );
    expect(refused.statusCode).toBe(422);
    expect(refused.json().error.details).toEqual({ field: 'newPassword' });
    const login = await post('/auth/login', { email: 'breach.change@example.com', password: GOOD });
    expect(login.statusCode).toBe(200);
  });

  it('refuses it at a reset without using up the link', async () => {
    await register('breach.reset@example.com', GOOD);
    await post('/auth/password-reset/request', { email: 'breach.reset@example.com' });
    const jobs = (await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' })).json();
    const token = jobs.jobs.find(
      (j: { type: string; payload: { to?: string } }) =>
        j.type === 'auth.password_reset_requested' && j.payload.to === 'breach.reset@example.com'
    ).payload.token;
    const refused = await post('/auth/password-reset/confirm', { token, newPassword: BREACHED });
    expect(refused.statusCode).toBe(422);
    expect(refused.json().error.details).toEqual({ field: 'newPassword' });
    const again = await post('/auth/password-reset/confirm', { token, newPassword: `${GOOD}!` });
    expect(again.statusCode).toBe(200);
  });

  it('allows the password when the list cannot be asked, and logs that without it', async () => {
    down = true;
    lines.length = 0;
    expect((await register('breach.down@example.com', BREACHED)).statusCode).toBe(201);
    down = false;
    const log = lines.join('');
    expect(log).toContain('Breached-password check failed');
    expect(log).not.toContain(BREACHED);
  });
});

describe('where the outside list is asked', () => {
  it.each([
    ['production', 1],
    ['staging', 1],
    ['development', 0],
    ['test', 0],
  ])('%s: %i request for a sign-up', async (NODE_ENV, requests) => {
    const outside = vi.fn(async () => new Response('', { status: 200 }));
    vi.stubGlobal('fetch', outside);
    const app = await buildApp({ NODE_ENV, STORAGE: 'memory', PORT: 0, LOG_LEVEL: 'error' });
    try {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `where.${NODE_ENV}@example.com`,
          password: GOOD,
          dateOfBirth: '1990-05-17',
          fullName: 'Pat Person',
        },
      });
      expect(res.statusCode).toBe(201);
      expect(outside).toHaveBeenCalledTimes(requests);
    } finally {
      await app.close();
      vi.unstubAllGlobals();
    }
  });
});
