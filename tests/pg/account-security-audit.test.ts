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
      dateOfBirth: '1990-05-17',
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

  it('writes one row per pipeline move in the same transaction (CA-15, ADR-038)', async () => {
    const reg = async (email: string, role: string) => {
      const r = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `Pipeline ${role}`,
        role,
      });
      expect(r.status).toBe(201);
      return r.data;
    };
    const recruiter = await reg('pipeline-recruiter-pg@example.org', 'recruiter');
    const candidate = await reg('pipeline-candidate-pg@example.org', 'candidate');
    const org = await call(app, 'POST', '/api/v1/organizations', recruiter.token, {
      name: 'Pipeline Audit Org',
      slug: 'pipeline-audit-org',
    });
    const job = await call(app, 'POST', '/api/v1/jobs', recruiter.token, {
      orgId: org.data.organization.id,
      title: 'Pipeline Engineer',
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    const jobId = job.data.job.id as string;
    await call(app, 'PATCH', `/api/v1/jobs/${jobId}/status`, recruiter.token, {
      status: 'published',
    });
    const applied = await call(app, 'POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {
      attachedEvidenceIds: [],
    });
    expect(applied.status).toBe(201);
    const id = applied.data.application.id as string;
    for (const targetState of ['in_review', 'rejected']) {
      const moved = await call(
        app,
        'POST',
        `/api/v1/applications/${id}/transition`,
        recruiter.token,
        {
          applicationId: id,
          targetState,
          reason: targetState === 'rejected' ? 'Reason text kept off the audit row' : undefined,
        }
      );
      expect(moved.status).toBe(200);
    }

    const { rows } = await pool.query(
      `SELECT actor_id, target_type, metadata FROM public.admin_audit_logs
        WHERE event_name = 'application.status_changed' AND target_id = $1 ORDER BY created_at`,
      [id]
    );
    expect(rows).toEqual([
      {
        actor_id: recruiter.user.id,
        target_type: 'application',
        metadata: { fromStatus: 'submitted', toStatus: 'in_review' },
      },
      {
        actor_id: recruiter.user.id,
        target_type: 'application',
        metadata: { fromStatus: 'in_review', toStatus: 'rejected' },
      },
    ]);
    expect(JSON.stringify(rows)).not.toContain('Reason text kept off the audit row');
  });

  it('rolls the move and its notice back when the audit row cannot be written (GAP-211)', async () => {
    const reg = async (email: string, role: string) => {
      const r = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `Rollback ${role}`,
        role,
      });
      expect(r.status).toBe(201);
      return r.data;
    };
    const recruiter = await reg('rollback-recruiter-pg@example.org', 'recruiter');
    const candidate = await reg('rollback-candidate-pg@example.org', 'candidate');
    const org = await call(app, 'POST', '/api/v1/organizations', recruiter.token, {
      name: 'Rollback Audit Org',
      slug: 'rollback-audit-org',
    });
    const job = await call(app, 'POST', '/api/v1/jobs', recruiter.token, {
      orgId: org.data.organization.id,
      title: 'Rollback Engineer',
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    const jobId = job.data.job.id as string;
    await call(app, 'PATCH', `/api/v1/jobs/${jobId}/status`, recruiter.token, {
      status: 'published',
    });
    const applied = await call(app, 'POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {
      attachedEvidenceIds: [],
    });
    expect(applied.status).toBe(201);
    const id = applied.data.application.id as string;
    const move = () =>
      call(app, 'POST', `/api/v1/applications/${id}/transition`, recruiter.token, {
        applicationId: id,
        targetState: 'in_review',
      });
    const state = async () => ({
      status: (await pool.query('SELECT status FROM public.job_applications WHERE id = $1', [id]))
        .rows[0].status,
      audits: (
        await pool.query(
          `SELECT count(*)::int AS n FROM public.admin_audit_logs
            WHERE event_name = 'application.status_changed' AND target_id = $1`,
          [id]
        )
      ).rows[0].n,
      notices: (
        await pool.query(
          'SELECT count(*)::int AS n FROM public.notifications WHERE reference_id = $1',
          [id]
        )
      ).rows[0].n,
    });

    // The audit insert is the last write of the move; making it fail inside
    // the database proves the earlier writes are in the same transaction.
    await pool.query(`
      CREATE FUNCTION public.fail_pipeline_audit() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN RAISE EXCEPTION 'forced audit failure'; END $$`);
    await pool.query(`
      CREATE TRIGGER fail_pipeline_audit BEFORE INSERT ON public.admin_audit_logs
      FOR EACH ROW WHEN (NEW.event_name = 'application.status_changed')
      EXECUTE FUNCTION public.fail_pipeline_audit()`);
    try {
      const failed = await move();
      expect(failed.status).toBeGreaterThanOrEqual(500);
      expect(await state()).toEqual({ status: 'submitted', audits: 0, notices: 0 });
    } finally {
      await pool.query('DROP TRIGGER fail_pipeline_audit ON public.admin_audit_logs');
      await pool.query('DROP FUNCTION public.fail_pipeline_audit()');
    }

    // Control: with the failure removed the same move succeeds and all three
    // writes land, so the zeros above were the rollback and not a broken test.
    expect((await move()).status).toBe(200);
    expect(await state()).toEqual({ status: 'in_review', audits: 1, notices: 1 });
  });
});
