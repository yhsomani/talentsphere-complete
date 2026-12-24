/**
 * The ADR-044 privacy sweep against real PostgreSQL: the due-erasure query
 * (`listDue`) and the reset-record purge (`purgeExpired`), plus a restart to
 * prove the erasure was written to the database.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for privacy sweep tests.');
}

const dbName = `ts_pgsweep_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
type SweepApp = FastifyInstance & {
  runDueErasures(nowIso?: string): Promise<number>;
  runRetentionPurge(
    nowIso?: string
  ): Promise<{ resetTokens: number; imports: number; reportTexts: number }>;
};
const boot = async () =>
  (await buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'error',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never)) as SweepApp;

const DAY_MS = 24 * 60 * 60 * 1000;
const inDays = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
const PASSWORD = 'sweep-pg-password-1';

describe('Privacy sweep on PostgreSQL (ADR-044)', () => {
  let app: SweepApp;
  let pool: pg.Pool;

  beforeAll(async () => {
    const admin = new pg.Client({ connectionString: withDb(baseUrl, 'postgres') });
    await admin.connect();
    try {
      await admin.query(`CREATE DATABASE ${dbName}`);
    } finally {
      await admin.end();
    }
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: databaseUrl },
      stdio: 'pipe',
    });
    pool = new pg.Pool({ connectionString: databaseUrl });
    app = await boot();
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  const register = async (email: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Sweep Person',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    return JSON.parse(res.body) as { token: string; user: { id: string } };
  };
  const signIn = (email: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email, password: PASSWORD },
    });

  it('carries out a due request once and keeps it erased after a restart', async () => {
    const email = 'sweep-pg@example.org';
    const { token, user } = await register(email);
    const requested = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/request',
      headers: { authorization: `Bearer ${token}` },
      payload: { confirm: true },
    });
    expect(requested.statusCode).toBe(201);

    expect(await app.runDueErasures(inDays(13))).toBe(0);
    expect(await app.runDueErasures(inDays(15))).toBe(1);
    expect(await app.runDueErasures(inDays(15))).toBe(0);

    const rows = await pool.query(
      'SELECT status FROM public.data_erasure_requests WHERE user_id = $1',
      [user.id]
    );
    expect(rows.rows.map((r) => r.status)).toEqual(['completed']);

    await app.close();
    app = await boot();
    expect((await signIn(email)).statusCode).not.toBe(200);
  });

  it('purges reset records only a day after they expire', async () => {
    const email = 'sweep-reset-pg@example.org';
    const { user } = await register(email);
    const reset = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email },
    });
    expect(reset.statusCode).toBe(202);
    const count = async () =>
      Number(
        (
          await pool.query(
            'SELECT count(*)::int AS n FROM public.password_reset_tokens WHERE user_id = $1',
            [user.id]
          )
        ).rows[0].n
      );
    expect(await count()).toBe(1);

    await app.runRetentionPurge(new Date().toISOString());
    expect(await count()).toBe(1);
    expect((await app.runRetentionPurge(inDays(2))).resetTokens).toBeGreaterThanOrEqual(1);
    expect(await count()).toBe(0);
  });
});
