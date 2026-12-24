/**
 * One database connection dies while a request uses it, on a REAL PostgreSQL.
 *
 * The process must survive: other requests are not part of the problem. The
 * exception is a write that may have been stored although its answer never
 * came. The read model then no longer matches the database, so the API stops
 * serving and restarts through the same path as a lost writer lease (ADR-015).
 * Requires TEST_DATABASE_URL. Run: pnpm test:pg.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for the lost-connection tests.');
}
const dbName = `ts_pglost_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
const NUL = String.fromCharCode(0);

describe('A database connection lost during a request', () => {
  let pool: pg.Pool;
  let app: FastifyInstance;
  let token = '';
  let userId = '';
  const restart = vi.fn();

  const boot = () =>
    buildApp(
      { NODE_ENV: 'test', STORAGE: 'pg', DATABASE_URL: databaseUrl, LOG_LEVEL: 'fatal' } as never,
      { onWriterLeaseLost: restart }
    );
  const call = async (method: 'GET' | 'POST' | 'PUT' | 'PATCH', url: string, payload?: unknown) => {
    const res = await app.inject({
      method,
      url,
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      payload: payload === undefined ? undefined : JSON.stringify(payload),
    });
    return { status: res.statusCode, body: JSON.parse(res.body) };
  };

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
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'lost@example.com',
        fullName: 'Lost Connection',
        password: 'long-journey-passphrase-7',
        role: 'candidate',
      },
    });
    const body = JSON.parse(res.body);
    token = body.token;
    userId = body.user.id;
  }, 120_000);

  beforeEach(() => restart.mockClear());

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  /** Holds the person's row, starts `write`, and kills the backend that waits. */
  async function killWhileWaiting(lockSql: string, write: () => Promise<{ status: number }>) {
    const blocker = await pool.connect();
    try {
      await blocker.query('BEGIN');
      await blocker.query(lockSql, [userId]);
      const pending = write();
      await vi.waitFor(async () => {
        const { rowCount } = await pool.query(
          `SELECT pg_terminate_backend(pid) FROM pg_stat_activity
           WHERE datname = $1 AND wait_event_type = 'Lock'`,
          [dbName]
        );
        expect(rowCount).toBe(1);
      });
      return await pending;
    } finally {
      await blocker.query('ROLLBACK');
      blocker.release();
    }
  }

  it('fails that request only, and the next one works', async () => {
    const res = await killWhileWaiting(
      'SELECT 1 FROM public.profiles WHERE user_id = $1 FOR UPDATE',
      () => call('PATCH', '/api/v1/profile/me', { headline: 'Never stored' })
    );
    expect(res.status).toBe(500);
    // Nothing was stored and nothing is shown, so no restart is needed.
    expect(restart).not.toHaveBeenCalled();
    expect((await call('PATCH', '/api/v1/profile/me', { headline: 'Stored' })).status).toBe(200);
    expect((await call('GET', '/api/v1/profile/me')).body.profile.headline).toBe('Stored');
  });

  it('does the same in a store with its own transaction', async () => {
    const res = await killWhileWaiting('SELECT 1 FROM public.users WHERE id = $1 FOR UPDATE', () =>
      call('POST', '/api/v1/jobs/saved-searches', { title: 'Backend' })
    );
    expect(res.status).toBe(500);
    expect(restart).not.toHaveBeenCalled();
    expect((await call('POST', '/api/v1/jobs/saved-searches', { title: 'Backend' })).status).toBe(
      201
    );
  });

  it('answers text the database cannot store with 422, in every store', async () => {
    const text = `a${NUL}b`;
    for (const [method, url, payload] of [
      ['PATCH', '/api/v1/profile/me', { headline: text }],
      ['POST', '/api/v1/jobs/saved-searches', { title: text }],
      [
        'POST',
        '/api/v1/jobs/saved-searches',
        { title: 'By skill', criteria: { requiredSkillIds: ['typescript'] } },
      ],
      ['PUT', '/api/v1/goals/mine', { title: text }],
    ] as const) {
      const res = await call(method, url, payload);
      expect([url, res.status, res.body.error?.code]).toEqual([url, 422, 'VALIDATION_FAILED']);
    }
  });

  it.each([
    ['a transaction', 'COMMIT', 'headline', 'public.profiles', 'user_id'],
    [
      'a single statement',
      'INSERT INTO public.career_goals',
      'title',
      'public.career_goals',
      'user_id',
    ],
  ])('restarts when the answer to %s is lost', async (_name, sql, column, table, key) => {
    const value = `Stored by ${sql.slice(0, 6)}`;
    // The real thing: the server commits, but its answer is never read.
    const original = pg.Client.prototype.query as (...args: unknown[]) => unknown;
    let armed = true;
    const spy = vi.spyOn(pg.Client.prototype, 'query').mockImplementation(function (
      this: unknown,
      ...args: unknown[]
    ) {
      if (armed && typeof args[0] === 'string' && args[0].trim().startsWith(sql)) {
        armed = false;
        const { stream } = (this as { connection: { stream: import('node:net').Socket } })
          .connection;
        stream.pause();
        void vi
          .waitFor(async () => {
            const { rows } = await pool.query(
              `SELECT ${column} AS v FROM ${table} WHERE ${key} = $1`,
              [userId]
            );
            expect(rows[0]?.v).toBe(value);
          })
          .finally(() => stream.destroy());
      }
      return original.apply(this, args) as never;
    });
    try {
      const res =
        sql === 'COMMIT'
          ? await call('PATCH', '/api/v1/profile/me', { headline: value })
          : await call('PUT', '/api/v1/goals/mine', { title: value });
      expect(armed).toBe(false);
      expect(res.status).toBe(500);
    } finally {
      spy.mockRestore();
    }
    // What is stored and what is shown now differ: refuse to serve it.
    expect(restart).toHaveBeenCalledTimes(1);
    expect((await call('GET', '/ready')).status).toBe(503);
    expect((await call('GET', '/api/v1/profile/me')).status).toBe(503);

    await app.close();
    app = await boot();
    const shown =
      sql === 'COMMIT'
        ? (await call('GET', '/api/v1/profile/me')).body.profile.headline
        : JSON.stringify((await call('GET', '/api/v1/goals/mine')).body);
    expect(shown).toContain(value);
  });
});
