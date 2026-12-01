/**
 * Account-security audit against real PostgreSQL (GAP-005, ADR-037): a
 * password change and sign-out-others each leave an `admin_audit_logs` row
 * holding only the event and the account id.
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
  throw new Error('TEST_DATABASE_URL is required for account-security audit tests.');
}

const dbName = `ts_pgsecaudit_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
const boot = () =>
  buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'error',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never);

type Json = Record<string, any>;
async function call(
  app: FastifyInstance,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  url: string,
  token?: string,
  payload?: unknown
): Promise<{ status: number; data: Json; durability: unknown }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return {
    status: res.statusCode,
    data: res.body ? JSON.parse(res.body) : {},
    durability: res.headers['x-talentsphere-durability'],
  };
}

describe('Account-security audit persistence', () => {
  let app: FastifyInstance;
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

  it('writes one row per change, with no secret in it', async () => {
    const reg = await call(app, 'POST', '/api/v1/auth/register', undefined, {
      email: 'sec-audit-pg@example.org',
      password: 'Password123!Secure',
      fullName: 'Audit Person',
      role: 'candidate',
    });
    expect(reg.status).toBe(201);
    const userId = reg.data.user.id as string;
    const changed = await call(app, 'POST', '/api/v1/auth/password', reg.data.token, {
      currentPassword: 'Password123!Secure',
      newPassword: 'AnotherPassword456!',
    });
    expect(changed.status).toBe(200);
    expect(
      (await call(app, 'POST', '/api/v1/auth/sign-out-others', changed.data.token)).status
    ).toBe(200);

    const { rows } = await pool.query(
      'SELECT event_name, actor_id, target_id, target_type, metadata FROM public.admin_audit_logs WHERE actor_id = $1 ORDER BY created_at',
      [userId]
    );
    expect(rows.map((r) => r.event_name).sort()).toEqual([
      'auth.password_changed',
      'auth.signed_out_other_sessions',
    ]);
    for (const r of rows) {
      expect(r).toMatchObject({ target_id: userId, target_type: 'user', metadata: {} });
    }
    expect(JSON.stringify(rows)).not.toContain('sec-audit-pg@example.org');
  });
});
