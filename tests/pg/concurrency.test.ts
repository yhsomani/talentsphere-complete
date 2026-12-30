/**
 * Concurrency and data-integrity guarantees on a REAL PostgreSQL.
 *
 * Found by adversarial review of the ADR-015 persistence layer: with a real
 * database, every commit is an await, so two requests can both pass a
 * read-model check before either writes. Before the fix, 40 concurrent wrong
 * email codes were recorded as ONE attempt (a 6-digit code was brute-forcible
 * in batches), and a concurrent hire + withdrawal were both acknowledged with
 * only one surviving. These tests reproduce both races and the other
 * pg-only failures (values Postgres cannot store surfacing as 500s, one-time
 * credentials left in the jobs table).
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
import { PgCoreStore } from '../../apps/api/src/storage/core-store.js';
import { createPgJobStore } from '../../packages/domain/src/index.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for the pg suite');
}

const dbName = `ts_pgrace_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => url.replace(/\/[^/?]*(\?|$)/, `/${name}$1`);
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
  method: 'GET' | 'POST' | 'PATCH',
  url: string,
  token?: string,
  payload?: unknown
): Promise<{ status: number; body: Json }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
}

let pool: pg.Pool;
const sql = async <T = Json>(query: string, params: unknown[] = []) =>
  (await pool.query(query, params)).rows as T[];

async function register(app: FastifyInstance, email: string, role = 'candidate') {
  const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
    email,
    password: 'a-long-enough-passphrase',
    dateOfBirth: '1990-05-17',
    fullName: 'Race Tester',
    role,
  });
  expect(res.status).toBe(201);
  return res.body as { token: string; user: { id: string }; profile: { id: string } };
}

describe('Concurrency and integrity on PostgreSQL', () => {
  let app: FastifyInstance;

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

  it('counts every evaluated wrong email code even when 40 arrive at once', async () => {
    const employer = await register(app, 'brute-rec@acme-corp.io', 'recruiter');
    await call(app, 'POST', '/api/v1/organizations', employer.token, {
      name: 'Acme Corp',
      slug: 'acme-corp-brute',
      website: 'https://acme-corp.io',
    });
    const cand = await register(app, 'brute@example.org');
    const wh = await call(app, 'POST', '/api/v1/candidates/work-history', cand.token, {
      companyName: 'Acme Corp',
      title: 'Engineer',
      startDate: '2020-01-01',
      isCurrent: true,
    });
    const id = wh.body.workHistory.id;
    const url = `/api/v1/candidates/work-history/${id}/verify-email`;
    await call(app, 'POST', url, cand.token, { corporateEmail: 'me@acme-corp.io' });
    const outbox = await call(app, 'GET', '/api/v1/internal/worker-jobs');
    const code: string = outbox.body.jobs.find(
      (j: Json) =>
        j.type === 'work_history.email_verification_requested' && j.payload.workHistoryId === id
    ).payload.code;
    const wrong = (n: number) => String((Number(code) + n) % 1_000_000).padStart(6, '0');

    const burst = await Promise.all(
      Array.from({ length: 40 }, (_, i) =>
        call(app, 'POST', url, cand.token, {
          corporateEmail: 'me@acme-corp.io',
          verificationCode: wrong(i + 1),
        })
      )
    );
    const evaluated = burst.filter((r) => r.status === 422).length;
    expect(burst.every((r) => [409, 422, 429].includes(r.status))).toBe(true);
    expect(evaluated).toBeGreaterThanOrEqual(1);
    expect(evaluated).toBeLessThanOrEqual(5);
    // Every evaluated guess is on record — before the fix this was 1 after 40.
    const [row] = await sql(
      'SELECT attempts FROM public.work_history_email_challenges WHERE work_history_id = $1',
      [id]
    );
    expect(row.attempts).toBe(evaluated);

    for (let i = evaluated; i < 5; i++) {
      const r = await call(app, 'POST', url, cand.token, {
        corporateEmail: 'me@acme-corp.io',
        verificationCode: wrong(100 + i),
      });
      expect(r.status).toBe(422);
    }
    const locked = await call(app, 'POST', url, cand.token, {
      corporateEmail: 'me@acme-corp.io',
      verificationCode: code,
    });
    expect(locked.status).toBe(429);
    const [after] = await sql(
      'SELECT email_verified_at FROM public.verified_work_histories WHERE id = $1',
      [id]
    );
    expect(after.email_verified_at).toBeNull();
  });

  it('acknowledges exactly one of a concurrent hire and withdrawal, every time', async () => {
    const rec = await register(app, 'race-rec@acme.example', 'recruiter');
    const org = await call(app, 'POST', '/api/v1/organizations', rec.token, {
      name: 'Race Org',
      slug: 'race-org',
    });
    const job = await call(app, 'POST', '/api/v1/jobs', rec.token, {
      orgId: org.body.organization.id,
      title: 'Race Engineer',
      description: 'A long enough description.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    });
    const jobId = job.body.job.id;
    await call(app, 'PATCH', `/api/v1/jobs/${jobId}/status`, rec.token, { status: 'published' });

    for (let i = 0; i < 5; i++) {
      const cand = await register(app, `race-cand-${i}@example.org`);
      const applied = await call(app, 'POST', `/api/v1/jobs/${jobId}/apply`, cand.token, {});
      const id = applied.body.application.id;
      for (const targetState of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
        const moved = await call(app, 'POST', `/api/v1/applications/${id}/transition`, rec.token, {
          applicationId: id,
          targetState,
        });
        expect(moved.status).toBe(200);
      }
      const results = await Promise.all([
        call(app, 'POST', `/api/v1/applications/${id}/transition`, rec.token, {
          applicationId: id,
          targetState: 'hired',
        }),
        call(app, 'POST', `/api/v1/applications/${id}/transition`, cand.token, {
          applicationId: id,
          targetState: 'withdrawn',
        }),
      ]);
      const winners = results.filter((r) => r.status === 200);
      expect(winners).toHaveLength(1);
      const acknowledged = winners[0].body.application.status;
      const [row] = await sql('SELECT status FROM public.job_applications WHERE id = $1', [id]);
      expect(row.status).toBe(acknowledged);
      const served = await call(app, 'GET', `/api/v1/applications/${id}`, rec.token);
      expect(served.body.application.status).toBe(acknowledged);
    }
  });

  it('turns values Postgres cannot store into validation errors, not 500s', async () => {
    const cand = await register(app, 'dates@example.org');
    const rec = await register(app, 'salary@acme.example', 'recruiter');
    const org = await call(app, 'POST', '/api/v1/organizations', rec.token, {
      name: 'Salary Org',
      slug: 'salary-org',
    });
    const statuses = [
      (
        await call(app, 'POST', '/api/v1/candidates/work-history', cand.token, {
          companyName: 'Acme',
          title: 'Eng',
          startDate: '2023-02-30',
          isCurrent: true,
        })
      ).status,
      (
        await call(app, 'POST', '/api/v1/jobs', rec.token, {
          orgId: org.body.organization.id,
          title: 'Job',
          description: 'A long description',
          location: 'Remote',
          salaryMinMinor: 1e20,
        })
      ).status,
      (
        await call(app, 'POST', '/api/v1/auth/register', undefined, {
          email: `${'a'.repeat(250)}@example.com`,
          password: 'a-long-enough-passphrase',
          dateOfBirth: '1990-05-17',
          fullName: 'Long Email',
        })
      ).status,
    ];
    expect(statuses).toEqual([400, 400, 400]);

    // Defence in depth below the contracts: a data exception from Postgres
    // itself (SQLSTATE class 22) is a VALIDATION_FAILED, never an unhandled error.
    const store = new PgCoreStore(pool);
    const now = new Date().toISOString();
    await expect(
      store.commit([
        {
          kind: 'evidence',
          value: {
            id: crypto.randomUUID(),
            subjectId: crypto.randomUUID(),
            type: 'project',
            title: 'Impossible date',
            description: 'd',
            source: 's',
            provenance: 'p',
            verificationLevel: 'self_declared',
            status: 'pending',
            recencyDate: '2023-02-30',
            createdAt: now,
            updatedAt: now,
          } as never,
        },
      ])
    ).rejects.toMatchObject({ name: 'DomainError', code: 'VALIDATION_FAILED' });
  });

  it('a password change survives a restart and a stale write cannot restore the old password', async () => {
    const acct = await register(app, 'rotate@example.org');
    const changed = await call(app, 'POST', '/api/v1/auth/password', acct.token, {
      currentPassword: 'a-long-enough-passphrase',
      newPassword: 'a-brand-new-passphrase',
    });
    expect(changed.status).toBe(200);
    const [row] = await sql<{ password_hash: string; sessions_valid_after: Date }>(
      'SELECT password_hash, sessions_valid_after FROM public.users WHERE id = $1',
      [acct.user.id]
    );
    expect(row.sessions_valid_after).not.toBeNull();

    // A write computed from the record as it was before the change (what a
    // concurrent login re-hash or moderation action would send) is refused.
    const store = new PgCoreStore(pool);
    const stale = {
      id: acct.user.id,
      email: 'rotate@example.org',
      roles: ['candidate' as const],
      passwordHash: 'pbkdf2-sha512$10000$stale$stale',
      createdAt: new Date().toISOString(),
      status: 'active',
    };
    await expect(
      store.commit([{ kind: 'user', base: stale, value: { ...stale, status: 'suspended' } }])
    ).rejects.toMatchObject({ code: 'CONFLICT' });
    const [after] = await sql<{ password_hash: string; status: string }>(
      'SELECT password_hash, status FROM public.users WHERE id = $1',
      [acct.user.id]
    );
    expect(after).toEqual({ password_hash: row.password_hash, status: 'active' });

    // After a restart the old session is still refused and the new one works.
    await app.close();
    app = await boot();
    expect((await call(app, 'GET', '/api/v1/auth/session', acct.token)).status).toBe(401);
    expect((await call(app, 'GET', '/api/v1/auth/session', changed.body.token)).status).toBe(200);
  });

  it('a signed-out session stays refused after a restart, and expired entries are pruned', async () => {
    const acct = await register(app, 'sign-out@example.org');
    const other = (
      await call(app, 'POST', '/api/v1/auth/login', undefined, {
        email: 'sign-out@example.org',
        password: 'a-long-enough-passphrase',
      })
    ).body.token as string;
    // An entry whose token expired yesterday protects nothing.
    await sql(
      `INSERT INTO public.revoked_sessions (session_id, user_id, expires_at)
       VALUES ('expired-entry', $1, now() - interval '1 day')`,
      [acct.user.id]
    );

    expect((await call(app, 'POST', '/api/v1/auth/sign-out', acct.token)).body.ended).toBe(true);
    const rows = await sql<{ session_id: string; expires_at: Date }>(
      'SELECT session_id, expires_at FROM public.revoked_sessions WHERE user_id = $1',
      [acct.user.id]
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].session_id).not.toBe('expired-entry');
    // Kept exactly as long as the token could have been used.
    const remainingMs = rows[0].expires_at.getTime() - Date.now();
    expect(remainingMs).toBeGreaterThan(23 * 3600_000);
    expect(remainingMs).toBeLessThanOrEqual(24 * 3600_000);

    await app.close();
    app = await boot();
    expect((await call(app, 'GET', '/api/v1/auth/session', acct.token)).status).toBe(401);
    expect((await call(app, 'GET', '/api/v1/auth/session', other)).status).toBe(200);
  });

  it('refuses a signed token for an account the database no longer holds', async () => {
    const acct = await register(app, 'removed-out-of-band@example.org');
    expect((await call(app, 'GET', '/api/v1/auth/session', acct.token)).status).toBe(200);
    // Removed directly in SQL (ADR-015: seen after the next restart).
    await sql('DELETE FROM public.profiles WHERE user_id = $1', [acct.user.id]);
    await sql('DELETE FROM public.users WHERE id = $1', [acct.user.id]);
    await app.close();
    app = await boot();
    // Not a ghost session carrying the token's own email and roles.
    const session = await call(app, 'GET', '/api/v1/auth/session', acct.token);
    expect(session.status).toBe(401);
    expect(session.body.error.message).toBe('This account no longer exists.');
    expect((await call(app, 'GET', '/api/v1/settings', acct.token)).status).toBe(401);
  });

  it('labels exactly the routes whose data does not survive a restart', async () => {
    const durable = await app.inject({ method: 'GET', url: '/api/v1/jobs' });
    expect(durable.headers['x-talentsphere-durability']).toBeUndefined();
    const cand = await register(app, 'labels@example.org');
    const auth = { authorization: `Bearer ${cand.token}` };
    // Gamification is still kept in process memory.
    const ephemeral = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/summary',
      headers: auth,
    });
    expect(ephemeral.statusCode).toBe(200);
    expect(ephemeral.headers['x-talentsphere-durability']).toBe('ephemeral');
    // Billing is durable since migration 00052.
    const billing = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/subscription',
      headers: auth,
    });
    expect(billing.statusCode).toBe(200);
    expect(billing.headers['x-talentsphere-durability']).toBeUndefined();
    // Notifications are durable since migration 00044.
    const notifications = await app.inject({
      method: 'GET',
      url: '/api/v1/notifications',
      headers: auth,
    });
    expect(notifications.statusCode).toBe(200);
    expect(notifications.headers['x-talentsphere-durability']).toBeUndefined();
    const settings = await app.inject({
      method: 'GET',
      url: '/api/v1/settings',
      headers: auth,
    });
    expect(settings.statusCode).toBe(200);
    expect(settings.headers['x-talentsphere-durability']).toBeUndefined();
    // Data export includes non-durable preview modules, so the snapshot must
    // continue reporting that caveat even though export metadata is durable.
    const snapshot = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: auth,
      payload: { format: 'json' },
    });
    expect(snapshot.statusCode).toBe(200);
    expect(snapshot.headers['x-talentsphere-durability']).toBe('ephemeral');
    // Admin account changes and erasure execution write PostgreSQL rows
    // (GAP-046), so they carry no label, refusals included.
    for (const [method, url, payload] of [
      ['GET', '/api/v1/admin/users', undefined],
      ['PATCH', `/api/v1/admin/users/${cand.user.id}/status`, { status: 'suspended' }],
      ['PATCH', `/api/v1/admin/users/${cand.user.id}/roles`, { roles: ['candidate'] }],
      ['POST', '/api/v1/settings/erasure/execute', { currentPassword: 'wrong-password-here' }],
    ] as const) {
      const res = await app.inject({ method, url, headers: auth, payload: payload as never });
      expect(res.statusCode).toBeGreaterThanOrEqual(400);
      expect(res.headers['x-talentsphere-durability']).toBeUndefined();
    }
  });

  it('strips one-time credentials from a job payload once the job is finished', async () => {
    const jobs = createPgJobStore((text, params) => pool.query(text, params as unknown[]));
    const payload = { to: 'referee@example.org', referenceId: 'r1', token: 'secret-token' };
    const delivered = await jobs.enqueue({ kind: 'reference.requested', payload });
    const retried = await jobs.enqueue({
      kind: 'work_history.email_verification_requested',
      payload: { to: 'me@acme-corp.io', code: '123456' },
    });
    const failed = await jobs.enqueue({ kind: 'reference.requested', payload });
    const claimed = await jobs.claim({ limit: 1000, leaseMs: 60_000 });
    expect(claimed.map((j) => j.id)).toEqual(
      expect.arrayContaining([delivered.job.id, retried.job.id, failed.job.id])
    );

    await jobs.complete(delivered.job.id);
    await jobs.fail(retried.job.id, {
      disposition: 'retry',
      error: 'smtp timeout',
      maxAttempts: 5,
      backoffMs: 0,
      attempts: 1,
    });
    await jobs.fail(failed.job.id, {
      disposition: 'permanent',
      error: 'no provider',
      maxAttempts: 5,
      backoffMs: 0,
      attempts: 1,
    });

    const rows = await sql<{ id: string; payload: Json }>(
      'SELECT id, payload FROM public.background_jobs WHERE id = ANY($1::uuid[])',
      [[delivered.job.id, retried.job.id, failed.job.id]]
    );
    const byId = Object.fromEntries(rows.map((r) => [r.id, r.payload]));
    expect(byId[delivered.job.id]).toEqual({ to: 'referee@example.org', referenceId: 'r1' });
    expect(byId[failed.job.id]).toEqual({ to: 'referee@example.org', referenceId: 'r1' });
    // A job that will retry still needs its code to deliver the email.
    expect(byId[retried.job.id]).toEqual({ to: 'me@acme-corp.io', code: '123456' });
  });
});
