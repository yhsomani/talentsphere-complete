/**
 * Salary reports against real PostgreSQL (CF-43, migration 00023).
 * Proves a report and its withdrawal survive restarts, that the 5-per-day
 * limit holds under concurrent submissions, and that account erasure deletes
 * the user's reports (and only theirs) from the database.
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
  throw new Error('TEST_DATABASE_URL is required for salary tests.');
}

const dbName = `ts_pgsalaries_${crypto.randomBytes(4).toString('hex')}`;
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
  method: 'GET' | 'POST' | 'DELETE',
  url: string,
  token?: string,
  payload?: unknown
): Promise<{ status: number; data: Json }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return { status: res.statusCode, data: res.body ? JSON.parse(res.body) : {} };
}

const report = (baseSalaryMinor: number) => ({
  jobTitle: 'Staff Engineer',
  standardizedRole: 'software engineer',
  seniorityLevel: 'senior',
  location: 'Berlin',
  countryCode: 'DE',
  workMode: 'hybrid',
  currency: 'EUR',
  baseSalaryMinor,
  bonusMinor: 500000,
  equityAnnualMinor: 250000,
  yearsOfExperience: 7.5,
  companyName: 'Acme GmbH',
  companySize: 'midsize',
  industry: 'software',
  verificationType: 'self_reported',
});

describe('Salary report persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-salary-password';
  const email = (who: string) => `${who}@salaries-pg.example`;
  const WHO = ['alice', 'bob', 'carol'] as const;
  const tokens: Record<string, string> = {};
  const ids: Record<string, string> = {};
  let firstId = '';

  const login = async () => {
    for (const who of WHO) {
      tokens[who] = (
        await call(app, 'POST', '/api/v1/auth/login', undefined, { email: email(who), password })
      ).data.token;
    }
  };
  const restart = async () => {
    await app.close();
    app = await boot();
    await login();
  };
  const countFor = async (userId: string) =>
    (
      await pool.query('SELECT count(*)::int AS n FROM public.salary_reports WHERE user_id = $1', [
        userId,
      ])
    ).rows[0].n as number;

  beforeAll(async () => {
    const root = new pg.Client({ connectionString: withDb(baseUrl, 'postgres') });
    await root.connect();
    try {
      await root.query(`CREATE DATABASE ${dbName}`);
    } finally {
      await root.end();
    }
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: databaseUrl },
      stdio: 'pipe',
    });
    pool = new pg.Pool({ connectionString: databaseUrl });
    app = await boot();
    for (const who of WHO) {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email: email(who),
        password,
        dateOfBirth: '1990-05-17',
        fullName: who,
        role: 'candidate',
      });
      expect(res.status).toBe(201);
      ids[who] = res.data.user.id;
    }
    await login();
  });

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('keeps a submitted report across a restart', async () => {
    const res = await call(app, 'POST', '/api/v1/salaries/reports', tokens.alice, report(9000000));
    expect(res.status).toBe(201);
    firstId = res.data.report.id;

    await restart();
    const mine = await call(app, 'GET', '/api/v1/salaries/reports/my', tokens.alice);
    expect(mine.status).toBe(200);
    expect(mine.data.reports).toHaveLength(1);
    expect(mine.data.reports[0]).toMatchObject({
      id: firstId,
      baseSalaryMinor: 9000000,
      bonusMinor: 500000,
      equityAnnualMinor: 250000,
      yearsOfExperience: 7.5,
      currency: 'EUR',
      workMode: 'hybrid',
      companyName: 'Acme GmbH',
      status: res.data.report.status,
    });
    // Nobody else sees it.
    const bobs = await call(app, 'GET', '/api/v1/salaries/reports/my', tokens.bob);
    expect(bobs.data.reports).toHaveLength(0);
  });

  it('holds the 5-per-day limit under concurrent submissions', async () => {
    const results = await Promise.all(
      Array.from({ length: 7 }, (_, i) =>
        call(app, 'POST', '/api/v1/salaries/reports', tokens.alice, report(9100000 + i))
      )
    );
    const created = results.filter((r) => r.status === 201).length;
    expect(created).toBe(4); // one was already submitted above
    expect(results.filter((r) => r.status === 429)).toHaveLength(3);
    expect(await countFor(ids.alice)).toBe(5);
  });

  it('feeds benchmarks from the durable reports, the same after a restart', async () => {
    const url = '/api/v1/salaries/benchmarks?role=software%20engineer&level=senior&currency=EUR';
    const strip = (d: Json) => JSON.stringify(d).replace(/"updatedAt":"[^"]*"/g, '');
    const before = await call(app, 'GET', url);
    expect(before.status).toBe(200);
    await restart();
    const after = await call(app, 'GET', url);
    expect(strip(after.data)).toBe(strip(before.data));
  });

  it('keeps a withdrawal across a restart and refuses a second one', async () => {
    const res = await call(app, 'DELETE', `/api/v1/salaries/reports/${firstId}`, tokens.alice);
    expect(res.status).toBe(200);
    expect(res.data.report.status).toBe('withdrawn');
    const stored = await pool.query('SELECT status FROM public.salary_reports WHERE id = $1', [
      firstId,
    ]);
    expect(stored.rows[0].status).toBe('withdrawn');

    await restart();
    const mine = await call(app, 'GET', '/api/v1/salaries/reports/my', tokens.alice);
    expect(mine.data.reports.find((r: Json) => r.id === firstId).status).toBe('withdrawn');
    const again = await call(app, 'DELETE', `/api/v1/salaries/reports/${firstId}`, tokens.alice);
    expect(again.status).toBe(409);
  });

  it('leaves nothing behind when erasure overlaps in-flight submissions', async () => {
    const results = await Promise.all([
      call(app, 'POST', '/api/v1/salaries/reports', tokens.carol, report(7000001)),
      call(app, 'POST', '/api/v1/salaries/reports', tokens.carol, report(7000002)),
      call(app, 'POST', '/api/v1/settings/erasure/execute', tokens.carol, {
        currentPassword: password,
      }),
      call(app, 'POST', '/api/v1/salaries/reports', tokens.carol, report(7000003)),
      call(app, 'POST', '/api/v1/salaries/reports', tokens.carol, report(7000004)),
    ]);
    expect(results[2].status).toBe(200);
    // Whatever order they ran in, no report may outlive the erasure.
    expect(await countFor(ids.carol)).toBe(0);
    await app.close();
    app = await boot();
    expect(await countFor(ids.carol)).toBe(0);
    await login().catch(() => undefined);
  });

  it('deletes only the erased user’s reports', async () => {
    const bobReport = await call(
      app,
      'POST',
      '/api/v1/salaries/reports',
      tokens.bob,
      report(8800000)
    );
    expect(bobReport.status).toBe(201);
    expect(await countFor(ids.alice)).toBe(5);

    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', tokens.alice, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    expect(await countFor(ids.alice)).toBe(0);
    expect(await countFor(ids.bob)).toBe(1);

    await app.close();
    app = await boot();
    const bobToken = (
      await call(app, 'POST', '/api/v1/auth/login', undefined, {
        email: email('bob'),
        password,
      })
    ).data.token;
    const bobs = await call(app, 'GET', '/api/v1/salaries/reports/my', bobToken);
    expect(bobs.data.reports).toHaveLength(1);
  });
});
