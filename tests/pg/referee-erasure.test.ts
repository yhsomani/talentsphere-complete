/**
 * On a REAL PostgreSQL: deleting the account of somebody who gave a reference
 * removes their name, address and words from it, and nobody else's (GAP-338);
 * a job sent again after a restart is still one job (GAP-337).
 *
 * Requires TEST_DATABASE_URL. Run: pnpm test:pg.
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
  throw new Error('TEST_DATABASE_URL is required for the pg suite');
}
const dbName = `ts_pgreferee_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => url.replace(/\/[^/?]*(\?|$)/, `/${name}$1`);
const databaseUrl = withDb(baseUrl, dbName);
const boot = () =>
  buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'fatal',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never);

type Json = Record<string, any>;
const PASSWORD = 'a-long-enough-passphrase';

describe('What stays after an account is deleted, and after a restart', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const call = async (
    method: 'GET' | 'POST',
    url: string,
    token?: string,
    payload?: unknown
  ): Promise<{ status: number; body: Json }> => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload: payload as never,
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
  };
  const sql = async (query: string, params: unknown[] = []) =>
    (await pool.query(query, params)).rows as Json[];
  const register = async (email: string, role = 'candidate') => {
    const res = await call('POST', '/auth/register', undefined, {
      email,
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: email.split('@')[0],
      role,
    });
    expect(res.status).toBe(201);
    return res.body.token as string;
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
    pool = new pg.Pool({ connectionString: databaseUrl, max: 4 });
    app = await boot();
  }, 120_000);
  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('removes a deleted referee from the references they gave, and no other referee', async () => {
    const candidate = await register('casey@example.org');
    const referee = await register('morgan@contoso.example');
    const role = await call('POST', '/candidates/work-history', candidate, {
      companyName: 'Contoso',
      title: 'SRE',
      startDate: '2021-01-01',
      isCurrent: true,
    });
    const whId = role.body.workHistory.id as string;
    /** Asks for a reference and gives it, signed in or not. */
    const reference = async (name: string, email: string, answer: boolean, as?: string) => {
      const asked = await call(
        'POST',
        `/candidates/work-history/${whId}/references/request`,
        candidate,
        {
          refereeName: name,
          refereeEmail: email,
          relationship: 'manager',
        }
      );
      expect(asked.status, JSON.stringify(asked.body)).toBe(201);
      const id = asked.body.reference.id as string;
      if (!answer) return id;
      const [{ token }] = await sql(
        `SELECT payload->>'token' AS token FROM public.background_jobs
          WHERE kind = 'reference.requested' AND payload->>'referenceId' = $1`,
        [id]
      );
      const given = await call('POST', `/candidates/work-history/references/${id}/submit`, as, {
        token,
        confirmDates: true,
        confirmTitle: true,
        technicalProficiency: 4,
        collaborationRating: 5,
        deliveryReliability: 5,
        summaryNotes: `Words of ${name}`,
      });
      expect(given.status, JSON.stringify(given.body)).toBe(200);
      return id;
    };
    const theirs = await reference('Morgan Manager', 'morgan@work.example', true, referee);
    const other = await reference('Olga Other', 'olga@contoso.example', true);
    const waiting = await reference('Morgan Again', 'morgan@contoso.example', false);
    // A title as it was written before the notification stopped naming the referee.
    await sql(
      `UPDATE public.notifications SET title = 'Morgan Manager responded to your reference request'
        WHERE id = (SELECT id FROM public.notifications
                     WHERE type = 'reference_received' ORDER BY created_at LIMIT 1)`
    );
    await app.close();
    app = await boot();

    const erased = await call('POST', '/settings/erasure/execute', referee, {
      currentPassword: PASSWORD,
    });
    expect(erased.status, JSON.stringify(erased.body)).toBe(200);

    const check = async () => {
      const rows = await sql(
        `SELECT id, referee_name, referee_email, summary_notes, status
           FROM public.employment_references`
      );
      const byId = Object.fromEntries(rows.map((row) => [row.id, row]));
      expect(byId[theirs]).toMatchObject({
        referee_name: 'Deleted account',
        referee_email: `deleted_${theirs}@talentsphere.local`,
        summary_notes: null,
        status: 'submitted',
      });
      expect(byId[other]).toMatchObject({
        referee_name: 'Olga Other',
        referee_email: 'olga@contoso.example',
        summary_notes: 'Words of Olga Other',
      });
      const history = JSON.stringify(
        (await call('GET', '/candidates/me/work-history', candidate)).body
      );
      const inbox = JSON.stringify((await call('GET', '/notifications', candidate)).body);
      for (const text of [history, inbox]) {
        expect(text).not.toContain('Morgan Manager');
        expect(text).not.toContain('morgan@work.example');
      }
      expect(inbox).toContain('Your reference request was answered');
      expect(
        JSON.stringify(await sql('SELECT title, body FROM public.notifications'))
      ).not.toContain('Morgan Manager');
    };
    await check();
    const [job] = await sql(
      `SELECT status, payload::text AS payload FROM public.background_jobs
        WHERE kind = 'reference.requested' AND payload->>'referenceId' = $1`,
      [waiting]
    );
    expect(job.status).toBe('canceled');
    expect(job.payload).not.toContain('token');

    await app.close();
    app = await boot();
    await check();
  });

  it('returns the first job when the same submission is sent after a restart (GAP-337)', async () => {
    const owner = await register('rita@contoso.example', 'recruiter');
    const org = await call('POST', '/organizations', owner, {
      name: 'Contoso',
      slug: 'contoso-once',
    });
    const send = () =>
      call('POST', '/jobs', owner, {
        orgId: org.body.organization.id,
        title: 'Half \ud83d of a title',
        description: 'A role that is posted once.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
        clientRequestId: 'one-submission',
      });
    const first = await send();
    expect(first.status).toBe(201);
    await app.close();
    app = await boot();
    const again = await send();
    expect(again.status).toBe(200);
    expect(again.body.job.id).toBe(first.body.job.id);
    // The text shown is the text kept (GAP-340).
    expect(first.body.job.title).toBe('Half \uFFFD of a title');
    expect(again.body.job.title).toBe(first.body.job.title);
    expect(await sql('SELECT id FROM public.jobs')).toHaveLength(1);
  });
});
