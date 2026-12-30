/**
 * The owner's decisions of 2026-12-24 (ADR-056) against real PostgreSQL: the
 * sign-in history, how long records are kept, what else an account deletion
 * removes, and the end of stored AI keys.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { ERASURE_LEDGER } from '../helpers/erasure-inventory.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for retention tests.');
}
const dbName = `ts_retention_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
const PASSWORD = 'Password123!Secure';
const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();

type Json = Record<string, any>;
type SweepApp = FastifyInstance & {
  runRetentionPurge(nowIso?: string): Promise<Record<string, number>>;
};
const boot = async () =>
  (await buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    TOKEN_SECRET: 'retention-test-secret-0123456789abcdef',
    LOG_LEVEL: 'fatal',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_ACCOUNT_FAILURE_MAX: '3',
  } as never)) as SweepApp;

describe('Sign-in history, retention and erasure (ADR-056)', () => {
  let app: SweepApp;
  let pool: pg.Pool;

  const call = async (
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
    url: string,
    token?: string,
    payload?: unknown,
    expected?: number
  ): Promise<Json> => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload: payload as never,
    });
    if (expected) expect(res.statusCode, res.body).toBe(expected);
    else expect(res.statusCode, res.body).toBeLessThan(300);
    return res.body ? JSON.parse(res.body) : {};
  };
  const register = (email: string, role = 'candidate') =>
    call('POST', '/auth/register', undefined, {
      email,
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: `Person ${email.split('@')[0]}`,
      role,
    });
  const signIn = (email: string, password: string, expected: number) =>
    call('POST', '/auth/login', undefined, { email, password }, expected);
  const rows = async (sql: string, params: unknown[] = []): Promise<Json[]> =>
    (await pool.query(sql, params)).rows;
  /** Entries are stored without anybody waiting for them. */
  const history = (count: number) =>
    vi.waitFor(async () => {
      const found = await rows('SELECT * FROM public.sign_in_events ORDER BY occurred_at');
      expect(found).toHaveLength(count);
      return found;
    });
  const erase = (token: string) =>
    call('POST', '/settings/erasure/execute', token, { currentPassword: PASSWORD });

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

  it('records each attempt with hashes only, keeps it 90 days and erases it with the account', async () => {
    const email = 'history@example.org';
    await signIn(email, PASSWORD, 401); // before the account exists
    await history(1);
    const { user } = await register(email);
    const other = await register('history-other@example.org');
    await signIn(email, 'Wrong-password-1', 401);
    await history(2);
    await signIn('History@Example.org', PASSWORD, 200);
    await history(3);
    await signIn('history-other@example.org', PASSWORD, 200);
    const events = await history(4);

    expect(events.map((e) => [e.outcome, e.user_id])).toEqual([
      ['failed', null],
      ['failed', user.id],
      ['succeeded', user.id],
      ['succeeded', other.user.id],
    ]);
    expect(new Set(events.slice(0, 3).map((e) => e.email_hash)).size).toBe(1);
    expect(events[3].email_hash).not.toBe(events[0].email_hash);
    expect(new Set(events.map((e) => e.address_hash)).size).toBe(1);
    expect(events.every((e) => e.request_id)).toBe(true);
    expect(JSON.stringify(events)).not.toMatch(/example\.org|127\.0\.0\.1|password/i);
    // Not a plain hash of the email, which anybody could compute from a list.
    const plain = crypto.createHash('sha256').update(email).digest('hex');
    expect(events[0].email_hash).not.toBe(plain);

    await app.close();
    app = await boot();
    const { token } = await signIn(email, PASSWORD, 200);
    const again = await history(5);
    expect(again[4].email_hash, 'the key is the same after a restart').toBe(events[0].email_hash);
    const exported = await call('POST', '/settings/export', token, { format: 'json' });
    expect(exported.data.signInHistory.map((e: Json) => Object.keys(e))).toEqual(
      Array(3).fill(['occurredAt', 'outcome'])
    );

    await erase(token);
    const left = await rows('SELECT user_id FROM public.sign_in_events');
    expect(left).toEqual([{ user_id: other.user.id }]);

    expect((await app.runRetentionPurge(inDays(89))).signIns).toBe(0);
    expect((await app.runRetentionPurge(inDays(91))).signIns).toBe(1);
    await history(0);
  });

  it('records attempts refused for the account, and signs in when the history cannot be stored', async () => {
    const email = 'history-limit@example.org';
    await register(email);
    for (let i = 0; i < 3; i += 1) await signIn(email, 'Wrong-password-1', 401);
    await signIn(email, PASSWORD, 429);
    expect((await history(4)).map((e) => e.outcome)).toEqual(Array(4).fill('failed'));

    await register('history-down@example.org');
    await pool.query('ALTER TABLE public.sign_in_events RENAME TO sign_in_events_away');
    try {
      await signIn('history-down@example.org', PASSWORD, 200);
      await signIn('history-down@example.org', 'Wrong-password-1', 401);
    } finally {
      await pool.query('ALTER TABLE public.sign_in_events_away RENAME TO sign_in_events');
    }
  });

  it('deletes audit entries after two years, but not the status an appeal goes back to', async () => {
    const target = crypto.randomUUID();
    const add = (event: string, ageDays: number, metadata: Json = {}) =>
      pool.query(
        `INSERT INTO public.admin_audit_logs
           (id, event_name, actor_id, target_id, target_type, metadata, created_at)
         VALUES ($1, $2, 'admin', $3, 'user', $4, $5)`,
        [crypto.randomUUID(), event, target, JSON.stringify(metadata), inDays(-ageDays)]
      );
    await add('application.status_changed', 732);
    await add('application.status_changed', 728);
    await add('auth.password_changed', 900);
    await add('USER_STATUS_UPDATED', 1000, { newStatus: 'suspended' });
    await add('USER_STATUS_UPDATED', 900, { newStatus: 'active' });
    await add('USER_STATUS_UPDATED', 800, { newStatus: 'suspended', reportId: 'r' });

    expect((await app.runRetentionPurge()).auditLogs).toBe(4);
    expect(
      await rows(
        'SELECT event_name, metadata FROM public.admin_audit_logs WHERE target_id = $1 ORDER BY created_at',
        [target]
      )
    ).toEqual([
      { event_name: 'USER_STATUS_UPDATED', metadata: { newStatus: 'active' } },
      { event_name: 'application.status_changed', metadata: {} },
    ]);
  });

  it('deletes what a finished import held after 30 days and still names the source of a role', async () => {
    const { token, user } = await register('import-retention@example.org');
    const start = async (source: string, content: string) => {
      const { import: made } = await call('POST', '/imports', token, { source, content });
      const accept = made.items.map((i: Json) => ({ itemId: i.id }));
      await call('POST', `/imports/${made.id}/commit`, token, { accept });
      return made.id as string;
    };
    const roles = await start(
      'csv_positions',
      'company,title,start_date,end_date\nKeepsake Ltd,Engineer,2020-01-01,2021-01-01\nGone Ltd,Tester,2018-01-01,2019-01-01\n'
    );
    const skills = await start('csv_skills', 'name\nTypeScript\n');
    const roleList = async () =>
      (await call('GET', `/candidates/${user.id}/work-history`, token)).workHistories as Json[];
    const gone = (await roleList()).find((h) => h.companyName === 'Gone Ltd')!;

    expect((await app.runRetentionPurge(inDays(29))).imports).toBe(0);
    expect((await app.runRetentionPurge(inDays(31))).imports).toBe(2);
    expect((await app.runRetentionPurge(inDays(31))).imports, 'done once').toBe(0);
    const left = await rows('SELECT * FROM public.import_batches WHERE owner_id = $1', [user.id]);
    expect(left.map((r) => r.id)).toEqual([roles]);
    expect(JSON.stringify(left)).not.toMatch(/Ltd|Engineer|2020-01-01/);
    expect(skills).not.toBe(roles);

    await app.close();
    app = await boot();
    expect((await roleList()).map((h) => h.importedFrom)).toEqual([
      'csv_positions',
      'csv_positions',
    ]);
    await call('DELETE', `/candidates/work-history/${gone.id}`, token);
    expect((await app.runRetentionPurge(inDays(31))).imports).toBe(1);
    await call('DELETE', `/candidates/work-history/${(await roleList())[0].id}`, token);
    expect((await app.runRetentionPurge(inDays(31))).imports).toBe(1);
    expect(
      await rows('SELECT id FROM public.import_batches WHERE owner_id = $1', [user.id])
    ).toEqual([]);
  });

  it('clears the words of a case after a year, or once the writer has left and the case is over', async () => {
    const reporter = await register('case-reporter@example.org');
    const target = await register('case-target@example.org');
    const leaver = await register('case-leaver@example.org');
    for (const who of ['moderator', 'reviewer']) await register(`case-${who}@example.org`);
    await pool.query("UPDATE public.users SET roles = ARRAY['moderator'] WHERE email = ANY($1)", [
      ['case-moderator@example.org', 'case-reviewer@example.org'],
    ]);
    await app.close();
    app = await boot();
    const { token: moderator } = await signIn('case-moderator@example.org', PASSWORD, 200);
    const { token: reviewer } = await signIn('case-reviewer@example.org', PASSWORD, 200);
    const decide = async (person: Json) => {
      const { report } = await call('POST', '/moderation/reports', reporter.token, {
        targetType: 'user',
        targetId: person.user.id,
        reason: 'harassment',
        details: 'Words of the reporter',
      });
      await call('POST', `/moderation/reports/${report.id}/resolve`, moderator, {
        action: 'warning',
        resolutionNotes: 'The reason for the decision.',
      });
      const { appeal } = await call(
        'POST',
        `/moderation/reports/${report.id}/appeal`,
        person.token,
        {
          reason: 'Words of the appellant',
        }
      );
      return { report: report.id as string, appeal: appeal.id as string };
    };
    const review = (id: string) =>
      call('POST', `/moderation/appeals/${id}/review`, reviewer, {
        decision: 'denied',
        decisionNotes: 'The decision stands.',
      });
    const texts = async (c: { report: string; appeal: string }) =>
      (
        await rows(
          `SELECT r.details, r.resolution_notes, a.reason FROM public.moderation_reports r
             JOIN public.moderation_appeals a ON a.report_id = r.id WHERE a.id = $1`,
          [c.appeal]
        )
      )[0];
    const kept = await decide(target);
    const left = await decide(leaver);
    await erase(leaver.token);
    await review(kept.appeal);

    const early = await app.runRetentionPurge(inDays(15));
    expect([early.reportTexts, early.appealTexts], 'one appeal still waits').toEqual([0, 0]);
    await review(left.appeal);
    const after = await app.runRetentionPurge(inDays(15));
    expect([after.reportTexts, after.appealTexts]).toEqual([0, 1]);
    expect(await texts(left)).toMatchObject({ details: 'Words of the reporter', reason: '' });
    expect(await texts(kept)).toMatchObject({ reason: 'Words of the appellant' });

    const year = await app.runRetentionPurge(inDays(365 + 16));
    expect([year.reportTexts, year.appealTexts]).toEqual([2, 1]);
    // Why the decision was taken stays: the person it is about can read it.
    expect(await texts(kept)).toEqual({
      details: null,
      resolution_notes: 'The reason for the decision.',
      reason: '',
    });
  });

  it('removes memberships, notification settings and the two free-text reasons with an account', async () => {
    const owner = await register('erase-owner@example.org', 'recruiter');
    const member = await register('erase-member@example.org', 'recruiter');
    const candidate = await register('erase-candidate@example.org');
    const { organization } = await call('POST', '/organizations', owner.token, {
      name: 'Erase Org',
      slug: 'erase-org',
    });
    await call('POST', `/organizations/${organization.id}/members`, owner.token, {
      userId: member.user.id,
      role: 'recruiter',
    });
    const { job } = await call('POST', '/jobs', owner.token, {
      orgId: organization.id,
      title: 'Erase Engineer',
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    await call('PATCH', `/jobs/${job.id}/status`, owner.token, { status: 'published' });
    const { application } = await call('POST', `/jobs/${job.id}/apply`, candidate.token, {
      attachedEvidenceIds: [],
    });
    for (const targetState of ['in_review', 'rejected']) {
      await call('POST', `/applications/${application.id}/transition`, owner.token, {
        applicationId: application.id,
        targetState,
        reason: targetState === 'rejected' ? 'Asked for too much money' : undefined,
      });
    }
    await call('PATCH', '/notifications/preferences', candidate.token, { allowMessages: false });
    // A request that was cancelled keeps its reason too, until the account goes.
    for (let i = 0; i < 2; i += 1) {
      const { erasureRequest } = await call('POST', '/settings/erasure/request', candidate.token, {
        confirm: true,
        reason: 'A private reason',
      });
      if (i === 0) {
        await call('POST', '/settings/erasure/cancel', candidate.token, {
          requestId: erasureRequest.id,
        });
      }
    }
    const count = async (sql: string, id: string) => (await rows(sql, [id])).length;
    const prefs = 'SELECT id FROM public.notification_preferences WHERE user_id = $1';
    const memberships = 'SELECT id FROM public.org_memberships WHERE user_id = $1';
    expect(await count(prefs, candidate.profile.id)).toBe(1);
    expect(await count(memberships, member.user.id)).toBe(1);

    await erase(candidate.token);
    expect(await count(prefs, candidate.profile.id)).toBe(0);
    expect(
      await rows('SELECT status, rejection_reason FROM public.job_applications WHERE id = $1', [
        application.id,
      ])
    ).toEqual([{ status: 'rejected', rejection_reason: null }]);
    expect(
      await rows(
        'SELECT status, reason FROM public.data_erasure_requests WHERE user_id = $1 ORDER BY status',
        [candidate.user.id]
      )
    ).toEqual([
      { status: 'cancelled', reason: null },
      { status: 'completed', reason: null },
    ]);

    await erase(member.token);
    const { members } = await call('GET', `/organizations/${organization.id}/members`, owner.token);
    expect(members.map((m: Json) => m.userId)).toEqual([owner.user.id]);
    const jobStatus = async () =>
      (await rows('SELECT status FROM public.jobs WHERE id = $1', [job.id]))[0].status;
    expect(await jobStatus(), 'the company still has its owner').toBe('published');
    // The last owner: the jobs close first, which needs the membership.
    await erase(owner.token);
    expect(await jobStatus()).toBe('closed');
    expect(await count(memberships, owner.user.id)).toBe(0);
  });

  it('deletes payment events after 13 months and keeps the invoice', async () => {
    const { user } = await register('payment-events@example.org');
    await pool.query(
      `INSERT INTO public.billing_events (user_id, event_type, provider, provider_event_id, created_at)
       VALUES ($1, 'old', 'stripe', 'evt_old', NOW() - INTERVAL '14 months'),
              ($1, 'recent', 'stripe', 'evt_recent', NOW() - INTERVAL '12 months')`,
      [user.id]
    );
    await pool.query(
      `INSERT INTO public.invoices (id, user_id, amount_cents, currency, status, created_at)
       VALUES (gen_random_uuid(), $1, 4900, 'USD', 'paid', NOW() - INTERVAL '14 months')`,
      [user.id]
    );
    expect((await app.runRetentionPurge()).paymentEvents).toBe(1);
    expect(
      await rows('SELECT event_type FROM public.billing_events WHERE user_id = $1', [user.id])
    ).toEqual([{ event_type: 'recent' }]);
    expect(await rows('SELECT id FROM public.invoices WHERE user_id = $1', [user.id])).toHaveLength(
      1
    );
  });

  it('refuses AI keys and deletes the ones that were saved', async () => {
    const { token, user } = await register('ai-key@example.org');
    await call('PATCH', '/settings', token, { theme: 'dark' });
    await call('PATCH', '/settings', token, { byoAiKey: 'sk-never-stored' }, 400);
    const stored = () =>
      rows('SELECT theme, byo_ai_key FROM public.user_settings WHERE user_id = $1', [user.id]);
    expect(await stored()).toEqual([{ theme: 'dark', byo_ai_key: null }]);

    await pool.query("UPDATE public.user_settings SET byo_ai_key = 'enc:v1:a:b:c'");
    await app.close();
    app = await boot();
    expect((await call('GET', '/settings', token)).settings.theme, 'still readable').toBe('dark');
    expect((await app.runRetentionPurge()).aiKeys).toBeGreaterThanOrEqual(1);
    expect(await stored()).toEqual([{ theme: 'dark', byo_ai_key: null }]);
  });

  it('has an index for every foreign key of the tables in use (GAP-028)', async () => {
    const unindexed = await rows(`
      SELECT c.conrelid::regclass::text AS table, a.attname AS column
        FROM pg_constraint c
        JOIN pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = c.conkey[1]
       WHERE c.contype = 'f' AND c.connamespace = 'public'::regnamespace
         AND NOT EXISTS (SELECT 1 FROM pg_index i
                          WHERE i.indrelid = c.conrelid AND i.indkey[0] = c.conkey[1])
       ORDER BY 1, 2`);
    // The rest are keys of tables that no code writes (GAP-030).
    const inUse = unindexed.filter(
      (key) => ERASURE_LEDGER[key.table] && ERASURE_LEDGER[key.table].state !== 'not-written'
    );
    // Nothing deletes a skill, so this key is never followed.
    expect(inUse).toEqual([{ table: 'skill_signals', column: 'skill_id' }]);
  });
});
