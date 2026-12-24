/**
 * Nobody under 16 gets an account (GAP-315, BR-272). The date of birth is read
 * once: it is neither stored nor sent back.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { isOldEnough } from '../../packages/domain/src/index.js';

describe('The minimum age (BR-272)', () => {
  let app: FastifyInstance;
  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', LOG_LEVEL: 'fatal' } as never);
    await app.ready();
  });
  afterAll(() => app.close());

  const signUp = (email: string, dateOfBirth?: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: { email, password: 'Password123!Secure', fullName: 'Sam Young', dateOfBirth },
    });
  const yearsAgo = (years: number, days = 0) => {
    const now = new Date();
    return new Date(
      Date.UTC(now.getUTCFullYear() - years, now.getUTCMonth(), now.getUTCDate() + days)
    )
      .toISOString()
      .slice(0, 10);
  };

  it('counts the sixteenth birthday itself, also for somebody born on 29 February', () => {
    expect(isOldEnough('2010-12-24', '2026-12-24T00:00:00.000Z')).toBe(true);
    expect(isOldEnough('2010-12-25', '2026-12-24T23:59:59.000Z')).toBe(false);
    expect(isOldEnough('2008-02-29', '2024-02-29T00:00:00.000Z')).toBe(true);
    expect(isOldEnough('2008-02-29', '2024-02-28T00:00:00.000Z')).toBe(false);
  });

  it('refuses a younger person and makes no account', async () => {
    const res = await signUp('young@age.example', yearsAgo(16, 2));
    expect(res.statusCode).toBe(422);
    expect(res.json().error).toMatchObject({
      message: 'You must be 16 or older to use TalentSphere.',
      details: { field: 'dateOfBirth' },
    });
    // The address is still free, so nothing was stored under it.
    expect((await signUp('young@age.example', yearsAgo(17))).statusCode).toBe(201);
  });

  it('does not accept a sign-up without a real date', async () => {
    expect((await signUp('none@age.example')).statusCode).toBe(400);
    expect((await signUp('none@age.example', '2001-02-30')).statusCode).toBe(400);
  });

  it('keeps and returns no date of birth', async () => {
    const res = await signUp('adult@age.example', '1987-03-09');
    expect(res.statusCode).toBe(201);
    const auth = { authorization: `Bearer ${res.json().token}` };
    const everything = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: auth,
      payload: {},
    });
    expect(everything.statusCode).toBeLessThan(300);
    expect(res.body + everything.body).not.toContain('1987-03-09');
  });
});
