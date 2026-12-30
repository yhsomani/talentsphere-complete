/**
 * An event about a saved change is stored in the transaction that saves the
 * change (transactional outbox): both exist or neither does. Also measures how
 * far behind the queue is, on real rows.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createPgJobStore } from '../../packages/domain/src/background-jobs.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) throw new Error('TEST_DATABASE_URL is required for outbox tests.');

const dbName = `ts_pgoutbox_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (name: string) => {
  const target = new URL(baseUrl);
  target.pathname = `/${name}`;
  return target.toString();
};

const boot = () =>
  buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: withDb(dbName),
    LOG_LEVEL: 'fatal',
  } as never);

describe('Events are saved with the change they report', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  let candidate: string;
  let employer: string;
  let jobId: string;

  const call = (method: 'POST' | 'PATCH', url: string, session: string, payload: object) =>
    app.inject({
      method,
      url: `/api/v1${url}`,
      headers: session ? { authorization: `Bearer ${session}` } : {},
      payload,
    });
  const sql = async (text: string, params: unknown[] = []) =>
    (await pool.query(text, params)).rows as Record<string, any>[];
  const register = async (address: string, role: string) =>
    (
      await call('POST', '/auth/register', '', {
        email: address,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Casey',
        role,
      })
    ).json().token as string;
  const events = (kind: string) =>
    sql('SELECT xmin::text AS tx, payload FROM background_jobs WHERE kind = $1', [kind]);
  const withBrokenQueue = async (run: () => Promise<void>) => {
    await sql(`CREATE OR REPLACE FUNCTION refuse_job() RETURNS trigger AS $$
      BEGIN RAISE EXCEPTION 'queue down'; END; $$ LANGUAGE plpgsql`);
    await sql(`CREATE TRIGGER refuse_job BEFORE INSERT ON background_jobs FOR EACH ROW
      EXECUTE FUNCTION refuse_job()`);
    try {
      await run();
    } finally {
      await sql('DROP TRIGGER refuse_job ON background_jobs');
    }
  };

  beforeAll(async () => {
    const admin = new pg.Client({ connectionString: withDb('postgres') });
    await admin.connect();
    await admin.query(`CREATE DATABASE ${dbName}`);
    await admin.end();
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: withDb(dbName) },
      stdio: 'pipe',
    });
    pool = new pg.Pool({ connectionString: withDb(dbName), max: 2 });
    app = await boot();
    candidate = await register('casey@example.org', 'candidate');
    employer = await register('rita@example.org', 'recruiter');
    const org = await call('POST', '/organizations', employer, { name: 'Acme', slug: 'acme-ob' });
    const job = await call('POST', '/jobs', employer, {
      orgId: org.json().organization.id,
      title: 'Outbox engineer',
      description: 'A role used to check that an application and its event are saved together.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    });
    jobId = job.json().job.id;
    const live = await call('PATCH', `/jobs/${jobId}/status`, employer, { status: 'published' });
    expect(live.statusCode).toBe(200);
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(baseUrl, dbName);
  });

  it('keeps neither the application nor its event when the queue refuses it', async () => {
    await withBrokenQueue(async () => {
      const refused = await call('POST', `/jobs/${jobId}/apply`, candidate, {});
      expect(refused.statusCode).toBeGreaterThanOrEqual(500);
    });
    expect(await sql('SELECT id FROM job_applications')).toEqual([]);
    expect(await events('application.submitted')).toEqual([]);
  });

  it('lets the person apply again afterwards, and saves both in one transaction', async () => {
    const applied = await call('POST', `/jobs/${jobId}/apply`, candidate, {});
    expect(applied.statusCode).toBe(201);
    const rows = await sql('SELECT id, xmin::text AS tx FROM job_applications');
    const queued = await events('application.submitted');
    expect(rows).toHaveLength(1);
    expect(queued).toHaveLength(1);
    expect(queued[0]!.payload.applicationId).toBe(rows[0]!.id);
    expect(queued[0]!.tx).toBe(rows[0]!.tx);
  });

  it('measures the longest wait of jobs that are due, and counts dead ones', async () => {
    const store = createPgJobStore((text, params) => pool.query(text, params));
    await sql('DELETE FROM background_jobs');
    expect(await store.delay()).toEqual({ oldestWaitingSeconds: 0, deadJobs: 0 });

    // Waiting for a retry that is not due yet is not a delay.
    await sql(`INSERT INTO background_jobs (kind, payload, status, run_after)
      VALUES ('a', '{}', 'queued', now() + interval '1 hour')`);
    expect((await store.delay()).oldestWaitingSeconds).toBe(0);

    await sql(`INSERT INTO background_jobs (kind, payload, status, run_after, lock_expires_at) VALUES
      ('a', '{}', 'queued', now() - interval '5 minutes', NULL),
      ('a', '{}', 'running', now() - interval '3 hours', now() - interval '20 minutes'),
      ('a', '{}', 'dead', now() - interval '3 hours', NULL)`);
    const delay = await store.delay();
    expect(delay.oldestWaitingSeconds).toBeGreaterThanOrEqual(1200);
    expect(delay.oldestWaitingSeconds).toBeLessThan(1260);
    expect(delay.deadJobs).toBe(1);
  });

  it('shows a stuck queue to administrators even while the worker is alive', async () => {
    // Roles are read at start-up, so the promoted account needs a restart.
    await sql("UPDATE users SET roles = ARRAY['platform_admin'] WHERE email = 'rita@example.org'");
    await app.close();
    app = await boot();
    const login = await call('POST', '/auth/login', '', {
      email: 'rita@example.org',
      password: 'Password123!Secure',
    });
    const session = login.json().token as string;
    const queue = async () => {
      const res = await app.inject({
        method: 'GET',
        url: '/api/v1/admin/health-diagnostics',
        headers: { authorization: `Bearer ${session}` },
      });
      expect(res.statusCode).toBe(200);
      return res.json().diagnostics;
    };
    await sql(`INSERT INTO worker_health (id, last_seen_at) VALUES (1, now())
      ON CONFLICT (id) DO UPDATE SET last_seen_at = now()`);
    await sql('DELETE FROM background_jobs');
    expect((await queue()).queue).toBe('operational');

    await sql(`INSERT INTO background_jobs (kind, payload, status, run_after)
      VALUES ('a', '{}', 'queued', now() - interval '11 minutes')`);
    const stuck = await queue();
    expect(stuck.queue).toBe('degraded');
    expect(stuck.oldestWaitingJobSeconds).toBeGreaterThanOrEqual(660);
  });
});
