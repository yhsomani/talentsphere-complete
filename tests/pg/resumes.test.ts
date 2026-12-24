/**
 * Résumés against real PostgreSQL (T-007, ADR-038). Proves a résumé with its
 * sections, an edit, its exports and an export's soft delete survive a
 * restart, another person still cannot read it, an application draft can
 * still name it after the restart, and account erasure removes the rows.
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
  throw new Error('TEST_DATABASE_URL is required for résumé tests.');
}

const dbName = `ts_pgresumes_${crypto.randomBytes(4).toString('hex')}`;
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
): Promise<{ status: number; data: Json }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return { status: res.statusCode, data: res.body ? JSON.parse(res.body) : {} };
}

describe('Résumé persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-resume-password';
  const login = async (who: string) =>
    (
      await call(app, 'POST', '/api/v1/auth/login', undefined, {
        email: `${who}@resume-pg.example`,
        password,
      })
    ).data.token as string;
  const count = async (table: string) =>
    (await pool.query(`SELECT count(*)::int AS n FROM public.${table}`)).rows[0].n as number;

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
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('keeps résumés and exports across a restart, private to their owner', async () => {
    let tokens: Record<string, string> = {};
    for (const who of ['owner', 'stranger']) {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email: `${who}@resume-pg.example`,
        password,
        dateOfBirth: '1990-05-17',
        fullName: `Resume ${who}`,
        role: 'candidate',
      });
      expect(res.status).toBe(201);
      tokens[who] = res.data.token;
    }

    const created = await call(app, 'POST', '/api/v1/resumes', tokens.owner, {
      title: 'Backend résumé',
      template: 'technical',
      headline: 'Backend engineer',
      contactEmail: 'owner@resume-pg.example',
      experience: [
        {
          company: 'Ledger Co',
          title: 'Engineer',
          startDate: '2024-01',
          isCurrent: true,
          highlights: ['Cut payment errors by half'],
        },
      ],
      education: [{ institution: 'City University', degree: 'BSc', startDate: '2019-09' }],
      skills: [{ name: 'TypeScript', level: 'advanced' }],
    });
    expect(created.status).toBe(201);
    const id = created.data.resume.id as string;
    const edited = await call(app, 'PATCH', `/api/v1/resumes/${id}`, tokens.owner, {
      title: 'Backend résumé v2',
      isPrimary: true,
    });
    expect(edited.status).toBe(200);
    const kept = await call(app, 'POST', `/api/v1/resumes/${id}/export`, tokens.owner, {
      format: 'markdown',
    });
    const dropped = await call(app, 'POST', `/api/v1/resumes/${id}/export`, tokens.owner, {
      format: 'json',
    });
    expect([kept.status, dropped.status]).toEqual([201, 201]);
    expect(
      (await call(app, 'DELETE', `/api/v1/resumes/exports/${dropped.data.export.id}`, tokens.owner))
        .status
    ).toBe(200);
    expect(await count('resumes')).toBe(1);
    expect(await count('resume_exports')).toBe(2);

    // Restart: a fresh API process rebuilt from Postgres only.
    await app.close();
    app = await boot();
    tokens = { owner: await login('owner'), stranger: await login('stranger') };

    const mine = await call(app, 'GET', '/api/v1/resumes', tokens.owner);
    expect(mine.status).toBe(200);
    expect(mine.data.resumes).toHaveLength(1);
    expect(mine.data.resumes[0]).toEqual(edited.data.resume);
    expect(mine.data.resumes[0]).toMatchObject({
      title: 'Backend résumé v2',
      template: 'technical',
      isPrimary: true,
      skills: [{ name: 'TypeScript', level: 'advanced' }],
    });

    const active = await call(app, 'GET', `/api/v1/resumes/${id}/exports`, tokens.owner);
    expect(active.data.exports.map((e: Json) => e.id)).toEqual([kept.data.export.id]);
    expect(active.data.exports[0].sha256Hash).toBe(kept.data.export.sha256Hash);
    const all = await call(
      app,
      'GET',
      `/api/v1/resumes/${id}/exports?includeDeleted=true`,
      tokens.owner
    );
    expect(all.data.exports.find((e: Json) => e.id === dropped.data.export.id)).toMatchObject({
      status: 'deleted',
    });

    // A foreign id answers like a missing one (GAP-228).
    expect((await call(app, 'GET', `/api/v1/resumes/${id}`, tokens.stranger)).status).toBe(404);
    expect(
      (await call(app, 'PATCH', `/api/v1/resumes/${id}`, tokens.stranger, { title: 'Mine now' }))
        .status
    ).toBe(404);

    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', tokens.owner, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    expect(await count('resumes')).toBe(0);
    expect(await count('resume_exports')).toBe(0);
  });

  // GAP-212: the résumé store writes SQL then the Map. Two overlapping edits of
  // one résumé used to both succeed and could leave them holding different
  // versions. The second is now refused (409, as persist() does) and the
  // survivor is the same in SQL and in what the API serves.
  it('refuses an overlapping edit and keeps SQL and the API in step (GAP-212)', async () => {
    const reg = await call(app, 'POST', '/api/v1/auth/register', undefined, {
      email: 'racer@resume-pg.example',
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Resume racer',
      role: 'candidate',
    });
    expect(reg.status).toBe(201);
    const token = reg.data.token as string;
    const created = await call(app, 'POST', '/api/v1/resumes', token, { title: 'Start' });
    expect(created.status).toBe(201);
    const id = created.data.resume.id as string;

    // Hold the first write inside the database for half a second, so the second
    // request is certain to arrive while the guard is still held. Without this
    // the two requests could finish one after the other and the test would
    // pass or fail by timing, not by the guard.
    await pool.query(`CREATE FUNCTION public.slow_resume_write() RETURNS trigger
      LANGUAGE plpgsql AS $$ BEGIN PERFORM pg_sleep(0.5); RETURN NEW; END $$`);
    await pool.query(`CREATE TRIGGER slow_resume_write BEFORE UPDATE ON public.resumes
      FOR EACH ROW EXECUTE FUNCTION public.slow_resume_write()`);
    let a: Awaited<ReturnType<typeof call>>;
    let b: Awaited<ReturnType<typeof call>>;
    try {
      [a, b] = await Promise.all([
        call(app, 'PATCH', `/api/v1/resumes/${id}`, token, { title: 'Edit A' }),
        call(app, 'PATCH', `/api/v1/resumes/${id}`, token, { title: 'Edit B' }),
      ]);
    } finally {
      await pool.query('DROP TRIGGER slow_resume_write ON public.resumes');
      await pool.query('DROP FUNCTION public.slow_resume_write()');
    }
    expect([a.status, b.status].sort()).toEqual([200, 409]);
    const winner = a.status === 200 ? 'Edit A' : 'Edit B';

    const stored = (await pool.query('SELECT title FROM public.resumes WHERE id = $1', [id]))
      .rows[0].title;
    const served = (await call(app, 'GET', '/api/v1/resumes', token)).data.resumes.find(
      (r: Json) => r.id === id
    ).title;
    expect(stored).toBe(winner);
    expect(served).toBe(winner);
  });

  // GAP-212: two deletes of one export used to both succeed. The second is
  // refused while the first is writing, and the row ends up deleted once.
  it('refuses an overlapping delete of one export (GAP-212)', async () => {
    const reg = await call(app, 'POST', '/api/v1/auth/register', undefined, {
      email: 'export-racer@resume-pg.example',
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Export racer',
      role: 'candidate',
    });
    expect(reg.status).toBe(201);
    const token = reg.data.token as string;
    const created = await call(app, 'POST', '/api/v1/resumes', token, { title: 'Export me' });
    const resumeId = created.data.resume.id as string;
    const exported = await call(app, 'POST', `/api/v1/resumes/${resumeId}/export`, token, {
      format: 'markdown',
    });
    expect(exported.status).toBe(201);
    const exportId = exported.data.export.id as string;

    await pool.query(`CREATE FUNCTION public.slow_export_write() RETURNS trigger
      LANGUAGE plpgsql AS $$ BEGIN PERFORM pg_sleep(0.5); RETURN NEW; END $$`);
    await pool.query(`CREATE TRIGGER slow_export_write BEFORE UPDATE ON public.resume_exports
      FOR EACH ROW EXECUTE FUNCTION public.slow_export_write()`);
    let a: Awaited<ReturnType<typeof call>>;
    let b: Awaited<ReturnType<typeof call>>;
    try {
      [a, b] = await Promise.all([
        call(app, 'DELETE', `/api/v1/resumes/exports/${exportId}`, token),
        call(app, 'DELETE', `/api/v1/resumes/exports/${exportId}`, token),
      ]);
    } finally {
      await pool.query('DROP TRIGGER slow_export_write ON public.resume_exports');
      await pool.query('DROP FUNCTION public.slow_export_write()');
    }
    expect([a.status, b.status].sort()).toEqual([200, 409]);
    const row = await pool.query('SELECT status FROM public.resume_exports WHERE id = $1', [
      exportId,
    ]);
    expect(row.rows[0].status).toBe('deleted');
  });

  it('deletes a résumé with its exports and forgets it in a draft (GAP-309)', async () => {
    const reg = await call(app, 'POST', '/api/v1/auth/register', undefined, {
      email: 'deleter@resume-pg.example',
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Resume deleter',
      role: 'candidate',
    });
    const token = reg.data.token as string;
    const id = (await call(app, 'POST', '/api/v1/resumes', token, { title: 'Old' })).data.resume.id;
    const kept = (await call(app, 'POST', '/api/v1/resumes', token, { title: 'New' })).data.resume
      .id;
    expect(
      (await call(app, 'POST', `/api/v1/resumes/${id}/export`, token, { format: 'json' })).status
    ).toBe(201);
    // Drafts belong to a job; its row is all that the foreign key asks for.
    const client = await pool.connect();
    const jobId = crypto.randomUUID();
    try {
      await client.query('SET session_replication_role = replica');
      await client.query(
        `INSERT INTO public.application_drafts (id, candidate_id, job_id, resume_id, cover_letter)
         VALUES ($1, $2, $3, $4, 'My note.')`,
        [crypto.randomUUID(), reg.data.profile.id, jobId, id]
      );
    } finally {
      await client.query('SET session_replication_role = DEFAULT');
      client.release();
    }

    expect((await call(app, 'DELETE', `/api/v1/resumes/${id}`, token)).status).toBe(200);
    const rows = async (sql: string, value: string) => (await pool.query(sql, [value])).rows;
    expect(await rows('SELECT id FROM public.resume_exports WHERE resume_id = $1', id)).toEqual([]);
    expect(
      await rows(
        'SELECT resume_id, cover_letter FROM public.application_drafts WHERE job_id = $1',
        jobId
      )
    ).toEqual([{ resume_id: null, cover_letter: 'My note.' }]);

    await app.close();
    app = await boot();
    const mine = await call(app, 'GET', '/api/v1/resumes', await login('deleter'));
    expect(mine.data.resumes.map((r: Json) => r.id)).toEqual([kept]);
  });
});
