/**
 * The first-release journey on real PostgreSQL (J-02, T-105): apply, review,
 * offer, hire, with the API restarted between the steps. What one side was
 * told before a restart is what both sides see after it.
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
  throw new Error('TEST_DATABASE_URL is required for PostgreSQL journey tests.');
}

const dbName = `ts_pgjourney_${crypto.randomBytes(4).toString('hex')}`;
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
const password = 'long-journey-passphrase';

describe('J-02 on PostgreSQL, across restarts', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  let recruiter: string;
  let orgId: string;

  const call = async (
    method: 'GET' | 'POST' | 'PUT' | 'PATCH',
    url: string,
    token?: string,
    payload?: unknown
  ) => {
    const res = await app.inject({
      method,
      url,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload: payload as never,
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
  };
  const register = async (name: string, role: 'candidate' | 'recruiter') => {
    const res = await call('POST', '/api/v1/auth/register', undefined, {
      email: `${name}@journey.example`,
      dateOfBirth: '1990-05-17',
      fullName: name,
      password,
      role,
    });
    expect(res.status).toBe(201);
    return res.body.token as string;
  };
  const login = async (name: string) => {
    const res = await call('POST', '/api/v1/auth/login', undefined, {
      email: `${name}@journey.example`,
      password,
    });
    expect(res.status).toBe(200);
    return res.body.token as string;
  };
  const restart = async () => {
    await app.close();
    app = await boot();
    recruiter = await login('rae');
  };
  const publishedJob = async () => {
    const job = await call('POST', '/api/v1/jobs', recruiter, {
      orgId,
      title: 'Platform Engineer',
      description: 'Run the deployment platform.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    });
    expect(job.status).toBe(201);
    const id = job.body.job.id as string;
    await setJob(id, 'published');
    return id;
  };
  const setJob = async (id: string, status: string) =>
    expect((await call('PATCH', `/api/v1/jobs/${id}/status`, recruiter, { status })).status).toBe(
      200
    );
  const move = (token: string, id: string, targetState: string) =>
    call('POST', `/api/v1/applications/${id}/transition`, token, {
      applicationId: id,
      targetState,
    });
  const storedStatus = async (id: string) =>
    (await pool.query('SELECT status FROM public.job_applications WHERE id = $1', [id])).rows[0]
      .status;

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
    recruiter = await register('rae', 'recruiter');
    const org = await call('POST', '/api/v1/organizations', recruiter, {
      name: 'Journey Labs',
      slug: 'journey-labs',
    });
    orgId = org.body.organization.id;
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('keeps every step from application to hire, and what each side was told', async () => {
    let casey = await register('casey', 'candidate');
    const jobId = await publishedJob();
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, casey, {
      coverLetter: 'Please read this.',
    });
    expect(applied.status).toBe(201);
    const id = applied.body.application.id as string;

    for (const step of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
      expect((await move(recruiter, id, step)).status).toBe(200);
      await restart();
      casey = await login('casey');
      const mine = await call('GET', '/api/v1/applications/my', casey);
      expect(mine.body.applications).toMatchObject([{ id, status: step }]);
    }

    // The job closes before the candidate answers: the offer still stands.
    await setJob(jobId, 'closed');
    await restart();
    casey = await login('casey');
    expect((await move(casey, id, 'hired')).status).toBe(200);
    await restart();
    casey = await login('casey');

    expect(await storedStatus(id)).toBe('hired');
    const applicants = await call('GET', `/api/v1/jobs/${jobId}/applications`, recruiter);
    expect(applicants.body.applications).toMatchObject([
      { id, status: 'hired', coverLetter: 'Please read this.' },
    ]);
    const jobs = await call('GET', `/api/v1/organizations/${orgId}/jobs`, recruiter);
    expect(jobs.body.jobs.find((j: { id: string }) => j.id === jobId).status).toBe('closed');

    const types = async (token: string) =>
      (await call('GET', '/api/v1/notifications', token)).body.notifications.map(
        (n: { type: string }) => n.type
      );
    expect((await types(casey)).length).toBeGreaterThanOrEqual(4);
    expect((await types(recruiter)).length).toBeGreaterThanOrEqual(2);

    // A finished application stays finished.
    expect((await move(recruiter, id, 'rejected')).status).toBe(422);
    expect((await move(casey, id, 'withdrawn')).status).toBe(422);
    expect(await storedStatus(id)).toBe('hired');
  });

  it('stores one application when the same person sends it several times at once', async () => {
    const token = await register('double', 'candidate');
    const jobId = await publishedJob();
    const results = await Promise.all(
      Array.from({ length: 5 }, () => call('POST', `/api/v1/jobs/${jobId}/apply`, token, {}))
    );
    expect(results.map((r) => r.status).sort()).toEqual([201, 409, 409, 409, 409]);
    const rows = await pool.query('SELECT id FROM public.job_applications WHERE job_id = $1', [
      jobId,
    ]);
    expect(rows.rows).toHaveLength(1);
  });

  it('keeps the private reason for a rejection, and never shows it to the candidate', async () => {
    const candidate = await register('declined', 'candidate');
    const jobId = await publishedJob();
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate, {});
    const id = applied.body.application.id as string;
    const rejected = await call('POST', `/api/v1/applications/${id}/transition`, recruiter, {
      applicationId: id,
      targetState: 'rejected',
      reason: 'PRIVATE-REASON',
    });
    expect(rejected.status).toBe(200);
    await restart();
    const forTeam = await call('GET', `/api/v1/applications/${id}`, recruiter);
    expect(forTeam.body.application.rejectionReason).toBe('PRIVATE-REASON');
    const own = await call('GET', `/api/v1/applications/${id}`, await login('declined'));
    expect(own.body.application).toMatchObject({ id, status: 'rejected' });
    expect(JSON.stringify(own.body)).not.toContain('PRIVATE-REASON');
  });

  it('refuses an application once the job is paused, before and after a restart', async () => {
    const token = await register('late', 'candidate');
    const jobId = await publishedJob();
    await setJob(jobId, 'paused');
    expect((await call('POST', `/api/v1/jobs/${jobId}/apply`, token, {})).status).toBe(422);
    await restart();
    const again = await login('late');
    expect((await call('POST', `/api/v1/jobs/${jobId}/apply`, again, {})).status).toBe(422);
    await setJob(jobId, 'published');
    expect((await call('POST', `/api/v1/jobs/${jobId}/apply`, again, {})).status).toBe(201);
  });

  it('starts a fresh draft for a second application and keeps it (ADR-051)', async () => {
    let token = await register('again', 'candidate');
    const jobId = await publishedJob();
    const draft = (coverLetter: string) =>
      call('PUT', `/api/v1/jobs/${jobId}/draft`, token, { coverLetter });
    expect((await draft('First note.')).status).toBe(200);
    const first = await call('POST', `/api/v1/jobs/${jobId}/apply`, token, {});
    expect(first.status).toBe(201);
    expect((await draft('Too late.')).status).toBe(422);
    expect((await move(token, first.body.application.id, 'withdrawn')).status).toBe(200);

    await restart();
    token = await login('again');
    expect((await draft('Second note.')).status).toBe(200);
    await restart();
    token = await login('again');
    const kept = await call('GET', `/api/v1/jobs/${jobId}/draft`, token);
    expect(kept.body.draft).toMatchObject({ coverLetter: 'Second note.', version: 1 });
    expect(kept.body.versions).toHaveLength(1);
    expect((await call('POST', `/api/v1/jobs/${jobId}/apply`, token, {})).status).toBe(201);
    expect((await call('GET', `/api/v1/jobs/${jobId}/draft`, token)).status).toBe(404);
  });
});
