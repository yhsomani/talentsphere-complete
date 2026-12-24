/**
 * Malformed path ids on PostgreSQL (GAP-045, GAP-014): every classified route
 * with a path parameter must answer a malformed id with a 4xx, never a 5xx.
 * PostgreSQL rejects a non-UUID value for a `uuid` column, so a store that
 * passes the raw parameter through turns a probe into a 500 and an error log.
 */
import { execFileSync } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import pg from 'pg';
import { buildApp } from '../../apps/api/src/server.js';
import { DURABLE_ROUTES, STATELESS_ROUTES } from '../../apps/api/src/durability.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for the malformed path id sweep.');
}
const dbName = `ts_malformed_ids_${process.pid}_${Date.now()}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);

// Not a UUID, a number, and a quote that would break naive SQL building.
const MALFORMED = ['not-a-uuid', '1', "x'--"];
const ADMIN_PARAM_ROUTES = new Set([
  'PATCH /api/v1/admin/users/:id/status',
  'PATCH /api/v1/admin/users/:id/roles',
  'PUT /api/v1/admin/feature-flags/:key',
]);

const bootApp = async (databaseUrl: string): Promise<FastifyInstance> => {
  const instance = await buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'fatal',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never);
  await instance.ready();
  return instance;
};

describe('Malformed path ids never cause a 5xx (GAP-045)', () => {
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
    app = await bootApp(databaseUrl);
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('answers every classified route with a path parameter without a server error', async () => {
    // Some swept routes end the caller's session (for example revoking a
    // session by id), so candidate/recruiter requests check session first and
    // re-register if needed. Admin is promoted in public.users and restarted
    // before the sweep, and must stay valid throughout (re-registering cannot
    // grant DB-backed platform_admin without UPDATE public.users + restart).
    const roles = ['candidate', 'recruiter', 'admin'] as const;
    type Role = (typeof roles)[number];
    const tokens = {} as Record<Role, string>;
    let users = 0;
    const newUser = async (role: 'candidate' | 'recruiter') => {
      users += 1;
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `${role}-malformed-ids-${users}@example.com`,
          password: 'Password123!',
          dateOfBirth: '1990-05-17',
          fullName: `Malformed ${role} ${users}`,
          role,
        },
      });
      expect(res.statusCode).toBe(201);
      tokens[role] = JSON.parse(res.body).token;
    };

    const adminEmail = 'admin-malformed-ids@example.com';
    const adminPassword = 'Password123!';
    const adminReg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: adminEmail,
        password: adminPassword,
        dateOfBirth: '1990-05-17',
        fullName: 'Malformed Admin',
        role: 'candidate',
      },
    });
    expect(adminReg.statusCode).toBe(201);
    // Sessions are checked against public.users in PG mode, so grant privileged
    // roles in DB and restart app so the read model reloads them.
    await pool.query(
      "UPDATE public.users SET roles = ARRAY['platform_admin', 'moderator', 'instructor'] WHERE email = $1",
      [adminEmail]
    );
    await app.close();
    app = await bootApp(databaseUrl);

    const adminLogin = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: adminEmail, password: adminPassword },
    });
    expect(adminLogin.statusCode).toBe(200);
    tokens.admin = JSON.parse(adminLogin.body).token;
    const adminSession = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { authorization: `Bearer ${tokens.admin}` },
    });
    expect(adminSession.statusCode).toBe(200);
    expect(JSON.parse(adminSession.body).user.roles).toContain('platform_admin');

    const liveToken = async (role: Role) => {
      const session = await app.inject({
        method: 'GET',
        url: '/api/v1/auth/session',
        headers: { authorization: `Bearer ${tokens[role]}` },
      });
      if (role === 'admin') {
        expect(session.statusCode, 'admin session must stay valid during sweep').toBe(200);
        return tokens.admin;
      }
      if (session.statusCode !== 200) await newUser(role);
      return tokens[role];
    };
    for (const role of ['candidate', 'recruiter'] as const) await newUser(role);

    const routes = [...DURABLE_ROUTES, ...STATELESS_ROUTES].filter((key) => key.includes('/:'));
    expect(routes.length).toBeGreaterThan(50);

    const serverErrors: string[] = [];
    let authenticatedAnswers = 0;
    let adminParamChecks = 0;
    for (const key of routes) {
      const [method, path] = key.split(' ');
      for (const value of MALFORMED) {
        const url = path.replace(/:[A-Za-z]+/g, encodeURIComponent(value));
        for (const role of roles) {
          const res = await app.inject({
            method: method as 'GET',
            url,
            headers: { authorization: `Bearer ${await liveToken(role)}` },
            payload: ['POST', 'PUT', 'PATCH'].includes(method) ? {} : undefined,
          });
          if (res.statusCode !== 401) authenticatedAnswers += 1;
          if (role === 'admin' && ADMIN_PARAM_ROUTES.has(key)) {
            adminParamChecks += 1;
            expect(res.statusCode, `${key} [${value}] as admin`).toBeGreaterThanOrEqual(400);
            expect(res.statusCode, `${key} [${value}] as admin`).toBeLessThan(500);
            expect(res.statusCode, `${key} [${value}] as admin`).not.toBe(401);
            expect(res.statusCode, `${key} [${value}] as admin`).not.toBe(403);
          }
          if (res.statusCode >= 500) {
            serverErrors.push(`${res.statusCode} ${key} [${value}] as ${role}`);
          }
        }
      }
    }
    expect(serverErrors).toEqual([]);
    expect(adminParamChecks).toBe(ADMIN_PARAM_ROUTES.size * MALFORMED.length);
    // The probes reached the handlers rather than stopping at authentication.
    expect(authenticatedAnswers).toBeGreaterThan(routes.length * 4);
  }, 300_000);
});
