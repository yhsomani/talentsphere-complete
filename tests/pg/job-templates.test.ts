/**
 * Job templates against real PostgreSQL (migration 00022, GitHub issue #48).
 * Proves restart durability, organization isolation and that account erasure
 * keeps the organization's template.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';
import { PgJobTemplateStore } from '../../apps/api/src/storage/job-template-store.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for job-template persistence tests.');
}

const dbName = `ts_pgtemplates_${crypto.randomBytes(4).toString('hex')}`;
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

describe('Job template persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-template-test-password';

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

  it('keeps templates across restart, isolated by organization, after erasure', async () => {
    const register = async (email: string) => {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Template Tester',
        role: 'recruiter',
      });
      expect(res.status).toBe(201);
      return res.data as { token: string; user: { id: string } };
    };
    const organization = async (token: string, slug: string) => {
      const res = await call(app, 'POST', '/api/v1/organizations', token, { name: slug, slug });
      expect(res.status).toBe(201);
      return res.data.organization.id as string;
    };

    const owner = await register('template-owner@example.org');
    const outsider = await register('template-outsider@example.org');
    const orgId = await organization(owner.token, 'template-org');
    await organization(outsider.token, 'other-template-org');

    const created = await call(app, 'POST', '/api/v1/job-templates', owner.token, {
      orgId,
      templateName: 'Backend hire',
      title: 'Backend Engineer',
      description: 'Build and test resilient services.',
      location: 'Pune',
      workMode: 'hybrid',
      jobType: 'full_time',
      salaryMinMinor: 5_000_000_000,
      salaryMaxMinor: 6_000_000_000,
      currency: 'INR',
      department: 'Platform',
      screeningQuestions: [{ question: 'Why this role?', required: true }],
    });
    expect(created.status).toBe(201);
    expect(created.durability).toBeUndefined();
    const id = created.data.template.id as string;
    const route = `/api/v1/job-templates/${id}`;

    await app.close();
    app = await boot();

    const read = await call(app, 'GET', route, owner.token);
    expect(read.status).toBe(200);
    expect(read.durability).toBeUndefined();
    expect(read.data.template).toEqual(created.data.template);
    const listed = await call(app, 'GET', '/api/v1/job-templates', owner.token);
    expect(listed.data.templates.map((t: Json) => t.id)).toEqual([id]);

    // Another organization's recruiter sees and changes nothing.
    expect((await call(app, 'GET', route, outsider.token)).status).toBe(403);
    expect((await call(app, 'PATCH', route, outsider.token, { title: 'Taken' })).status).toBe(403);
    expect((await call(app, 'DELETE', route, outsider.token)).status).toBe(403);
    const otherList = await call(app, 'GET', '/api/v1/job-templates', outsider.token);
    expect(otherList.data.templates).toEqual([]);
    expect((await call(app, 'GET', '/api/v1/job-templates/not-a-uuid', owner.token)).status).toBe(
      404
    );

    const updated = await call(app, 'PATCH', route, owner.token, {
      title: 'Senior Backend Engineer',
      salaryMinMinor: null,
      salaryMaxMinor: null,
    });
    expect(updated.status).toBe(200);

    // An edit based on a copy that has since changed is refused, not merged over.
    const store = new PgJobTemplateStore(pool);
    const stale = read.data.template;
    await expect(store.update(stale, { ...stale, title: 'Stale' })).rejects.toMatchObject({
      code: 'CONFLICT',
    });
    expect((await call(app, 'DELETE', route, owner.token)).status).toBe(200);

    await app.close();
    app = await boot();

    const archived = await call(app, 'GET', route, owner.token);
    expect(archived.data.template.title).toBe('Senior Backend Engineer');
    expect(archived.data.template.salaryRange).toBeUndefined();
    expect(archived.data.template.isArchived).toBe(true);
    expect((await call(app, 'GET', '/api/v1/job-templates', owner.token)).data.templates).toEqual(
      []
    );

    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', owner.token, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    const kept = await pool.query('SELECT org_id FROM public.job_templates WHERE id = $1', [id]);
    expect(kept.rows).toEqual([{ org_id: orgId }]);
  });
});
