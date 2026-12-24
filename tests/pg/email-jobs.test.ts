/**
 * The three emails a person waits for (reset link, work-email code, reference
 * invitation) are queued in the transaction that saves what they carry, so a
 * crash cannot keep one without the other (GAP-041). A work-email code is
 * stored as a keyed hash (GAP-314).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) throw new Error('TEST_DATABASE_URL is required for email job tests.');

const dbName = `ts_pgemailjobs_${crypto.randomBytes(4).toString('hex')}`;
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
    LOG_LEVEL: 'fatal',
    TOKEN_SECRET: 'email-jobs-test-secret-of-32-characters',
  } as never);

describe('Emails that carry a secret', () => {
  const email = 'casey@example.org';
  const workEmail = 'casey@contoso.example';
  let app: FastifyInstance;
  let pool: pg.Pool;
  let token: string;

  const post = (url: string, payload: unknown, session?: string) =>
    app.inject({
      method: 'POST',
      url: `/api/v1${url}`,
      headers: session ? { authorization: `Bearer ${session}` } : {},
      payload: payload as never,
    });
  const sql = async (text: string, params: unknown[] = []) =>
    (await pool.query(text, params)).rows as Record<string, any>[];
  const register = async (address: string, role: string) =>
    (
      await post('/auth/register', {
        email: address,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Casey',
        role,
      })
    ).json().token as string;
  const addRole = async (companyName: string) =>
    (
      await post(
        '/candidates/work-history',
        { companyName, title: 'SRE', startDate: '2021-01-01', isCurrent: true },
        token
      )
    ).json().workHistory.id as string;
  /** xmin is the transaction that wrote a row. */
  const jobsOf = (kind: string, to: string) =>
    sql(
      `SELECT xmin::text AS tx, status, payload FROM background_jobs
       WHERE kind = $1 AND payload->>'to' = $2 ORDER BY created_at`,
      [kind, to]
    );
  /** Makes every job insert for one address fail (test database only). */
  const withBrokenQueue = async (to: string, run: () => Promise<void>) => {
    await sql(`CREATE OR REPLACE FUNCTION refuse_job() RETURNS trigger AS $$
      BEGIN RAISE EXCEPTION 'queue down'; END; $$ LANGUAGE plpgsql`);
    await sql(`CREATE TRIGGER refuse_job BEFORE INSERT ON background_jobs FOR EACH ROW
      WHEN (NEW.payload->>'to' = '${to}') EXECUTE FUNCTION refuse_job()`);
    try {
      await run();
    } finally {
      await sql('DROP TRIGGER refuse_job ON background_jobs');
    }
  };

  beforeAll(async () => {
    const admin = new pg.Client({ connectionString: withDb(baseUrl, 'postgres') });
    await admin.connect();
    await admin.query(`CREATE DATABASE ${dbName}`);
    await admin.end();
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: databaseUrl },
      stdio: 'pipe',
    });
    pool = new pg.Pool({ connectionString: databaseUrl, max: 2 });
    app = await boot();
    token = await register(email, 'candidate');
    const employer = await register('rita@contoso.example', 'recruiter');
    const org = await post(
      '/organizations',
      { name: 'Contoso', slug: 'contoso-email-jobs', website: 'https://contoso.example' },
      employer
    );
    expect(org.statusCode).toBe(201);
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('saves a reset link and its email in one transaction, or neither', async () => {
    await withBrokenQueue(email, async () => {
      expect((await post('/auth/password-reset/request', { email })).statusCode).toBe(202);
      expect(await sql('SELECT 1 FROM password_reset_tokens')).toHaveLength(0);
    });
    expect((await post('/auth/password-reset/request', { email })).statusCode).toBe(202);
    const [link] = await sql('SELECT xmin::text AS tx FROM password_reset_tokens');
    const jobs = await jobsOf('auth.password_reset_requested', email);
    expect(jobs.map((job) => job.tx)).toEqual([link.tx]);
  });

  it('saves a reference request and its invitation in one transaction', async () => {
    const role = await addRole('Fabrikam');
    const to = 'morgan@fabrikam.example';
    const res = await post(
      `/candidates/work-history/${role}/references/request`,
      { refereeName: 'Morgan', refereeEmail: to, relationship: 'peer' },
      token
    );
    expect(res.statusCode).toBe(201);
    const [reference] = await sql(
      'SELECT xmin::text AS tx FROM employment_references WHERE work_history_id = $1',
      [role]
    );
    expect((await jobsOf('reference.requested', to)).map((job) => job.tx)).toEqual([reference.tx]);
  });

  it('saves a work-email code and its email in one transaction, with a keyed hash', async () => {
    const role = await addRole('Contoso');
    const url = `/candidates/work-history/${role}/verify-email`;
    const ask = () => post(url, { corporateEmail: workEmail }, token);
    const challenge = () =>
      sql(
        `SELECT xmin::text AS tx, code_hash FROM work_history_email_challenges
         WHERE work_history_id = $1`,
        [role]
      );
    await withBrokenQueue(workEmail, async () => {
      expect((await ask()).statusCode).toBe(503);
      expect(await challenge()).toHaveLength(0);
    });
    expect((await ask()).statusCode).toBe(202);
    const [stored] = await challenge();
    const [job] = await jobsOf('work_history.email_verification_requested', workEmail);
    expect(job.tx).toBe(stored.tx);

    // Whoever reads the database cannot check a guess against the hash.
    const code = job.payload.code as string;
    const plain = crypto.createHash('sha256').update(`${role}:${code}`).digest('hex');
    expect(stored.code_hash.trim()).toMatch(/^[0-9a-f]{64}$/);
    expect(stored.code_hash.trim()).not.toBe(plain);

    // The key comes from TOKEN_SECRET, so a restart does not end the code.
    await app.close();
    app = await boot();
    const wrong = code === '000000' ? '000001' : '000000';
    const guess = await post(url, { corporateEmail: workEmail, verificationCode: wrong }, token);
    expect(guess.statusCode).toBe(422);
    const right = await post(url, { corporateEmail: workEmail, verificationCode: code }, token);
    expect(right.statusCode).toBe(200);
  });
});
