/**
 * Migration 00069 (ADR-055) on real PostgreSQL: account columns point at real
 * accounts (GAP-022), an organization with jobs cannot be deleted (GAP-027),
 * and the course and skill-freshness tables are closed to direct client access
 * except for what is public (GAP-214, GAP-023). Requires TEST_DATABASE_URL.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import pg from 'pg';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) throw new Error('TEST_DATABASE_URL is required for the pg suite');

const dbName = `ts_pgkeys_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => url.replace(/\/[^/?]*(\?|$)/, `/${name}$1`);
const databaseUrl = withDb(baseUrl, dbName);
const MIGRATION = fs.readFileSync(
  'supabase/migrations/00069_identity_keys_and_company_jobs.sql',
  'utf8'
);

const id = () => crypto.randomUUID();
const person = () => ({ user: id(), profile: id() });
const learner = person();
const teacher = person();
const stranger = person();
const org = id();
const emptyOrg = id();
const job = id();
const course = id();
const draftCourse = id();
const courseModule = id();
const lesson = id();
const enrollment = id();

let pool: pg.Pool;

/** Runs `fn` in a transaction that is always rolled back. */
async function inTransaction<T>(fn: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    return await fn(client);
  } finally {
    await client.query('ROLLBACK');
    client.release();
  }
}

/** The rows a signed-in browser would see if it talked to the database directly. */
function asUser<T>(userId: string, fn: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  return inTransaction(async (client) => {
    await client.query('SET LOCAL ROLE authenticated');
    await client.query("SELECT set_config('request.jwt.claim.sub', $1, true)", [userId]);
    return fn(client);
  });
}

const PRIVATE_TABLES = [
  'skill_freshness',
  'skill_freshness_history',
  'course_enrollments',
  'lesson_progress',
  'lessons',
];

describe('Identity keys, company jobs and client rules (migration 00069)', () => {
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
    pool = new pg.Pool({ connectionString: databaseUrl, max: 4 });

    // Test-only grants, so that the policies and not missing privileges decide.
    await pool.query(`
      GRANT USAGE ON SCHEMA public, auth TO authenticated;
      GRANT SELECT, INSERT, UPDATE, DELETE ON public.skill_freshness, public.skill_freshness_history,
        public.courses, public.course_modules, public.lessons, public.course_enrollments,
        public.lesson_progress TO authenticated;
      GRANT SELECT ON public.profiles TO authenticated;
    `);
    for (const [name, who] of Object.entries({ learner, teacher, stranger })) {
      await pool.query(
        `INSERT INTO public.users (id, email, password_hash) VALUES ($1, $2, 'not-a-real-hash')`,
        [who.user, `${name}-keys@example.test`]
      );
      await pool.query(
        `INSERT INTO public.profiles (id, user_id, full_name, privacy) VALUES ($1, $2, $3, 'private')`,
        [who.profile, who.user, name]
      );
    }
    await pool.query(
      `INSERT INTO public.organizations (id, name, slug) VALUES ($1, 'Keys', 'keys'), ($2, 'Empty', 'empty')`,
      [org, emptyOrg]
    );
    await pool.query(
      `INSERT INTO public.jobs (id, org_id, title, description) VALUES ($1, $2, 'Role', 'Work')`,
      [job, org]
    );
    await pool.query(`INSERT INTO public.job_applications (job_id, candidate_id) VALUES ($1, $2)`, [
      job,
      learner.profile,
    ]);
    await pool.query(
      `INSERT INTO public.courses (id, instructor_id, title, slug, description, status)
       VALUES ($1, $3, 'Course', 'course', 'About', 'published'), ($2, $3, 'Draft', 'draft', 'About', 'draft')`,
      [course, draftCourse, teacher.profile]
    );
    await pool.query(
      `INSERT INTO public.course_modules (id, course_id, title, order_index) VALUES ($1, $2, 'One', 1)`,
      [courseModule, course]
    );
    await pool.query(
      `INSERT INTO public.lessons (id, module_id, title, content_body, order_index)
       VALUES ($1, $2, 'First', 'Text', 1)`,
      [lesson, courseModule]
    );
    await pool.query(
      `INSERT INTO public.course_enrollments (id, user_id, course_id) VALUES ($1, $2, $3)`,
      [enrollment, learner.profile, course]
    );
    await pool.query(
      `INSERT INTO public.lesson_progress (enrollment_id, lesson_id) VALUES ($1, $2)`,
      [enrollment, lesson]
    );
    await pool.query(
      `INSERT INTO public.skill_freshness (candidate_id, skill_id, freshness_score, freshness_band)
       VALUES ($1, 'sql', 40, 'stale')`,
      [learner.profile]
    );
    await pool.query(
      `INSERT INTO public.skill_freshness_history (candidate_id, skill_id, freshness_score, freshness_band)
       VALUES ($1, 'sql', 40, 'stale')`,
      [learner.profile]
    );
  }, 120_000);

  afterAll(async () => {
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('refuses a profile, a membership and a verifier without an account (GAP-022)', async () => {
    const inserts: [string, unknown[]][] = [
      [`INSERT INTO public.profiles (user_id, full_name) VALUES ($1, 'Nobody')`, [id()]],
      [`INSERT INTO public.org_memberships (org_id, user_id) VALUES ($1, $2)`, [org, id()]],
      [
        `INSERT INTO public.evidence (subject_id, type, title, recency_date, verified_by)
         VALUES ($1, 'project', 'Proof', '2026-01-01', $2)`,
        [learner.profile, id()],
      ],
    ];
    for (const [sql, values] of inserts) {
      await expect(pool.query(sql, values), sql).rejects.toMatchObject({ code: '23503' });
    }
  });

  it('refuses to delete an account that has a profile', async () => {
    await expect(
      pool.query('DELETE FROM public.users WHERE id = $1', [learner.user])
    ).rejects.toMatchObject({ code: '23503' });
  });

  it('refuses to delete an organization that has jobs, and allows an empty one (GAP-027)', async () => {
    await expect(
      pool.query('DELETE FROM public.organizations WHERE id = $1', [org])
    ).rejects.toMatchObject({ code: '23503' });
    const kept = await pool.query('SELECT 1 FROM public.job_applications WHERE job_id = $1', [job]);
    expect(kept.rowCount).toBe(1);
    const gone = await pool.query('DELETE FROM public.organizations WHERE id = $1', [emptyOrg]);
    expect(gone.rowCount).toBe(1);
  });

  it('keeps no client rule that compares an account id with a profile id (GAP-214, GAP-023)', async () => {
    const { rows } = await pool.query(
      `SELECT tablename, policyname FROM pg_policies
       WHERE schemaname = 'public' AND tablename = ANY($1)
         AND concat(qual, with_check) LIKE '%auth.%'`,
      [[...PRIVATE_TABLES, 'courses', 'course_modules']]
    );
    expect(rows).toEqual([]);
  });

  it('shows the public course and no private row to anybody who connects directly', async () => {
    for (const who of [learner, teacher, stranger]) {
      await asUser(who.user, async (c) => {
        for (const table of PRIVATE_TABLES) {
          expect((await c.query(`SELECT 1 FROM public.${table}`)).rowCount, table).toBe(0);
        }
        const courses = await c.query('SELECT id FROM public.courses');
        expect(courses.rows).toEqual([{ id: course }]);
        expect((await c.query('SELECT 1 FROM public.course_modules')).rowCount).toBe(1);
      });
    }
  });

  it('lets nobody write these tables directly', async () => {
    const inserts: [{ user: string }, string, unknown[]][] = [
      [
        learner,
        `INSERT INTO public.skill_freshness (candidate_id, skill_id, freshness_score, freshness_band)
         VALUES ($1, 'go', 100, 'fresh')`,
        [learner.profile],
      ],
      [
        stranger,
        'INSERT INTO public.course_enrollments (user_id, course_id) VALUES ($1, $2)',
        [stranger.profile, course],
      ],
      [
        stranger,
        `INSERT INTO public.courses (instructor_id, title, slug, description)
         VALUES ($1, 'Mine', 'mine', 'About')`,
        [stranger.profile],
      ],
    ];
    for (const [who, sql, values] of inserts) {
      await expect(
        asUser(who.user, (c) => c.query(sql, values)),
        sql
      ).rejects.toMatchObject({
        code: '42501',
      });
    }
    const forged = await asUser(learner.user, (c) =>
      c.query('UPDATE public.skill_freshness SET freshness_score = 100')
    );
    expect(forged.rowCount).toBe(0);
    const skipped = await asUser(learner.user, (c) =>
      c.query('DELETE FROM public.lesson_progress')
    );
    expect(skipped.rowCount).toBe(0);
  });

  it('stops when a row already points at no account', async () => {
    await inTransaction(async (client) => {
      await client.query('ALTER TABLE public.profiles DROP CONSTRAINT profiles_user_id_fkey');
      await client.query(`INSERT INTO public.profiles (user_id, full_name) VALUES ($1, 'Orphan')`, [
        id(),
      ]);
      await expect(client.query(MIGRATION)).rejects.toMatchObject({
        code: '23503',
        constraint: 'profiles_user_id_fkey',
      });
    });
  });

  it('can run twice', async () => {
    await inTransaction(async (client) => {
      await client.query(MIGRATION);
    });
  });
});
