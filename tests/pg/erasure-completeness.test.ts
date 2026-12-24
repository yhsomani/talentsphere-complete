/**
 * Account erasure against real PostgreSQL (GAP-231, council review 2026-12-02).
 *
 * The test seeds one row for the person in every user-keyed table it can fill
 * from the table's own column metadata, boots the API so it hydrates from them,
 * runs the real erasure, and reports which seeded tables still hold a row for
 * the person. A written table that the test cannot seed fails it (GAP-234).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';
import { ERASURE_LEDGER } from '../helpers/erasure-inventory.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for erasure completeness tests.');
}

const dbName = `ts_erasure_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
const PASSWORD = 'erasure-pg-password-1';
const EMAIL = 'erasure-complete@example.org';

const boot = async () =>
  (await buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'error',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never)) as FastifyInstance;

interface Column {
  table_name: string;
  column_name: string;
  data_type: string;
  is_nullable: string;
  column_default: string | null;
}

/** A uuid column that names a person: a foreign key to users or profiles, or, with no key, a person-looking name. */
const PERSON_NAME =
  /(^|_)(user_id|owner_id|candidate_id|actor_id|sender_id|recipient_id|reviewer_id|referee_id|endorser_id|requester_id|created_by|updated_by|verified_by|revoked_by|reviewed_by|resolved_by)$|_user_id$/;

/**
 * Tables whose person column holds the profile id although no foreign key says
 * so. Seeding them with the account id makes a row that erasure cannot find,
 * and the table then looks kept when it is not (GAP-233).
 */
const KEYED_BY_PROFILE = new Set(['skill_freshness', 'skill_freshness_history']);

interface Key {
  column: string;
  kind: 'user' | 'profile';
}

/** Values the check constraints demand, where a generic one is refused (GAP-234). */
const VALID: Record<string, string> = {
  'challenge_submissions.status': 'failed',
  'employment_references.relationship': 'peer',
  'files.purpose': 'resume',
  'files.scan_status': 'clean',
  'files.sha256': 'a'.repeat(64),
  'files.size_bytes': '1',
  'interview_questions.category': 'text',
  'interview_questions.difficulty': 'easy',
  'interview_scorecards.code_quality': '3',
  'interview_scorecards.communication': '3',
  'interview_scorecards.problem_solving': '3',
  'interview_scorecards.recommendation': 'neutral',
  'interview_scorecards.technical_correctness': '3',
  'salary_reports.base_salary_minor': '100000',
  'salary_reports.seniority_level': 'mid',
  'sign_in_events.address_hash': 'a'.repeat(64),
  'sign_in_events.email_hash': 'b'.repeat(64),
  'sign_in_events.outcome': 'failed',
  'skill_freshness.freshness_band': 'fresh',
  'subscriptions.plan_tier': 'candidate_pro',
};

/** Rows that erasure reaches through the record they belong to need a real one. */
const PARENT: Record<string, (ids: { user: string; profile: string }) => string> = {
  'employment_references.work_history_id': ({ user }) =>
    `(SELECT id FROM public.verified_work_histories WHERE candidate_id = '${user}' LIMIT 1)`,
  'interview_scorecards.assessment_id': ({ profile }) =>
    `(SELECT id FROM public.interview_assessments WHERE candidate_profile_id = '${profile}' LIMIT 1)`,
};

const quote = (id: string) => `"${id.replace(/"/g, '""')}"`;

/** A value for a NOT NULL column the test knows nothing about. */
function generic(col: Column): string {
  const valid = VALID[`${col.table_name}.${col.column_name}`];
  if (valid) return `'${valid}'`;
  switch (col.data_type) {
    case 'uuid':
      return 'gen_random_uuid()';
    case 'text':
    case 'character varying':
      return `'seed-${col.column_name}'`;
    case 'integer':
    case 'bigint':
    case 'smallint':
    case 'numeric':
    case 'double precision':
    case 'real':
      return '0';
    case 'boolean':
      return 'false';
    case 'jsonb':
    case 'json':
    case 'ARRAY':
      return `'{}'`;
    case 'date':
      return 'current_date';
    default:
      return col.data_type.startsWith('timestamp') ? 'now()' : 'NULL';
  }
}

describe('Account erasure removes the person from every user-keyed table it can seed (GAP-231)', () => {
  let app: FastifyInstance;
  let admin: pg.Pool;
  let userId = '';
  let profileId = '';
  const keysByTable = new Map<string, Key[]>();
  const seeded: string[] = [];
  const notSeeded: Record<string, string> = {};
  const valueOf = (k: Key) => (k.kind === 'profile' ? profileId : userId);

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
    admin = new pg.Pool({ connectionString: databaseUrl });

    app = await boot();
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: EMAIL,
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Erasure Complete',
        role: 'candidate',
      },
    });
    expect(reg.statusCode).toBe(201);
    userId = JSON.parse(reg.body).user.id;
    const token = JSON.parse(reg.body).token as string;

    // Rows the generic seed cannot build are made through the real routes first.
    const api = async (
      method: 'POST',
      url: string,
      bearer: string | undefined,
      payload: object
    ) => {
      const res = await app.inject({
        method,
        url,
        headers: bearer ? { authorization: `Bearer ${bearer}` } : {},
        payload,
      });
      expect(res.statusCode, `${method} ${url}: ${res.body}`).toBeLessThan(300);
      return JSON.parse(res.body);
    };
    const friendReg = await api('POST', '/api/v1/auth/register', undefined, {
      email: 'erasure-friend@example.org',
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: 'Erasure Friend',
      role: 'candidate',
    });
    await api('POST', '/api/v1/evidence', token, {
      type: 'project',
      title: 'Zero-downtime deploy pipeline',
      description: 'Blue/green rollout with automated rollback.',
      source: 'github',
      provenance: 'https://example.com/repo',
      recencyDate: '2026-06-01',
      skillIds: ['10000000-0000-4000-a000-000000000001'],
    });
    await api('POST', '/api/v1/candidates/work-history', token, {
      companyName: 'Ledger Co',
      title: 'Engineer',
      startDate: '2024-01-01',
      isCurrent: true,
    });
    const resume = await api('POST', '/api/v1/resumes', token, {
      title: 'Backend résumé',
      template: 'technical',
      headline: 'Backend engineer',
      contactEmail: EMAIL,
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
    await api('POST', `/api/v1/resumes/${resume.resume.id}/export`, token, { format: 'markdown' });
    await api('POST', '/api/v1/auth/password-reset/request', undefined, { email: EMAIL });
    await api('POST', '/api/v1/imports', token, {
      source: 'csv_positions',
      content: 'company,title,start_date\nAcme,Engineer,2021-04\n',
    });
    await api('POST', '/api/v1/moderation/reports', token, {
      targetType: 'user',
      targetId: friendReg.user.id,
      reason: 'harassment',
      details: 'Repeated abusive messages after being asked to stop.',
    });
    // The friend asks to connect, so the person owns a connection and a notification.
    await api('POST', '/api/v1/connections/request', friendReg.token, {
      recipientId: userId,
      note: 'Met at the meetup.',
    });
    await app.close();
    profileId = (await admin.query('SELECT id FROM public.profiles WHERE user_id = $1', [userId]))
      .rows[0].id;

    const { rows: columns } = await admin.query<Column>(
      `SELECT table_name, column_name, data_type, is_nullable, column_default
         FROM information_schema.columns
        WHERE table_schema = 'public'
        ORDER BY table_name, ordinal_position`
    );
    const { rows: fks } = await admin.query<{
      table_name: string;
      column_name: string;
      ref: string;
    }>(
      `SELECT kcu.table_name, kcu.column_name, ccu.table_name AS ref
         FROM information_schema.key_column_usage kcu
         JOIN information_schema.referential_constraints rc
           ON rc.constraint_name = kcu.constraint_name AND rc.constraint_schema = kcu.constraint_schema
         JOIN information_schema.constraint_column_usage ccu
           ON ccu.constraint_name = rc.constraint_name AND ccu.constraint_schema = rc.constraint_schema
        WHERE kcu.table_schema = 'public'`
    );
    const refOf = new Map(fks.map((f) => [`${f.table_name}.${f.column_name}`, f.ref]));
    const byTable = new Map<string, Column[]>();
    for (const c of columns) byTable.set(c.table_name, [...(byTable.get(c.table_name) || []), c]);
    for (const [table, cols] of byTable) {
      if (table === 'users') continue;
      const keys: Key[] = [];
      for (const c of cols) {
        // Ids are uuid columns, except admin_audit_logs.actor_id, which is text.
        if (c.data_type !== 'uuid' && c.data_type !== 'text') continue;
        const ref = refOf.get(`${table}.${c.column_name}`);
        if (c.data_type === 'uuid' && ref === 'users')
          keys.push({ column: c.column_name, kind: 'user' });
        else if (c.data_type === 'uuid' && ref === 'profiles')
          keys.push({ column: c.column_name, kind: 'profile' });
        else if (!ref && PERSON_NAME.test(c.column_name))
          keys.push({
            column: c.column_name,
            kind: KEYED_BY_PROFILE.has(table) ? 'profile' : 'user',
          });
      }
      if (keys.length) keysByTable.set(table, keys);
    }

    // Seed behind the API's back, then boot again so it hydrates from the rows.
    const client = await admin.connect();
    try {
      await client.query('SET session_replication_role = replica');
      await client.query('BEGIN');
      for (const [table, keys] of keysByTable) {
        const cols = byTable.get(table)!;
        const where = keys.map((k, i) => `${quote(k.column)} = $${i + 1}`).join(' OR ');
        // A row the account already owns (profile, settings...) counts as seeded.
        const existing = await client.query(
          `SELECT 1 FROM public.${quote(table)} WHERE ${where} LIMIT 1`,
          keys.map(valueOf)
        );
        if (existing.rowCount) {
          seeded.push(table);
          continue;
        }
        const insertCols = cols.filter(
          (c) =>
            keys.some((k) => k.column === c.column_name) ||
            (c.is_nullable === 'NO' && c.column_default === null)
        );
        const value = (c: Column) => {
          const k = keys.find((x) => x.column === c.column_name);
          const parent = PARENT[`${table}.${c.column_name}`];
          return k
            ? `'${valueOf(k)}'`
            : parent
              ? parent({ user: userId, profile: profileId })
              : generic(c);
        };
        await client.query('SAVEPOINT s');
        try {
          await client.query(
            `INSERT INTO public.${quote(table)} (${insertCols
              .map((c) => quote(c.column_name))
              .join(', ')}) VALUES (${insertCols.map(value).join(', ')})`
          );
          await client.query('RELEASE SAVEPOINT s');
          seeded.push(table);
        } catch (err) {
          await client.query('ROLLBACK TO SAVEPOINT s');
          notSeeded[table] = (err as Error).message.split('\n')[0];
        }
      }
      await client.query('COMMIT');
    } finally {
      client.release();
    }
    app = await boot();
  }, 180_000);

  afterAll(async () => {
    await app?.close();
    await admin?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  const rowsFor = async (table: string): Promise<number> => {
    const keys = keysByTable.get(table)!;
    const { rows } = await admin.query(
      `SELECT count(*)::int AS n FROM public.${quote(table)} WHERE ${keys
        .map((k, i) => `${quote(k.column)} = $${i + 1}`)
        .join(' OR ')}`,
      keys.map(valueOf)
    );
    return rows[0].n as number;
  };

  /** Every table name the application reads or writes with SQL (static scan). */
  const tablesTouchedBySource = (): Set<string> => {
    // The pg suite runs from the repository root (migrations load from scripts/).
    const root = process.cwd();
    const touched = new Set<string>();
    const pattern = /\b(?:FROM|UPDATE|INTO|JOIN)\s+(?:public\.)?([a-z_][a-z0-9_]*)\b/gi;
    for (const dir of ['apps/api/src', 'packages/domain/src']) {
      for (const entry of fs.readdirSync(path.join(root, dir), {
        recursive: true,
        withFileTypes: true,
      })) {
        if (!entry.isFile() || !entry.name.endsWith('.ts')) continue;
        const text = fs.readFileSync(path.join(entry.parentPath, entry.name), 'utf8');
        for (const m of text.matchAll(pattern)) touched.add(m[1].toLowerCase());
      }
    }
    return touched;
  };

  it('classifies every table that holds a person id, and no more', () => {
    const found = [...keysByTable.keys()].sort();
    const classified = Object.keys(ERASURE_LEDGER).sort();
    expect(
      found.filter((t) => !ERASURE_LEDGER[t]),
      'tables that hold a person id but are missing from tests/helpers/erasure-inventory.ts'
    ).toEqual([]);
    expect(
      classified.filter((t) => !keysByTable.has(t)),
      'ledger entries for tables that no longer hold a person id'
    ).toEqual([]);
  });

  it('keeps the not-written classification true: no source SQL touches those tables', () => {
    const touched = tablesTouchedBySource();
    const wrong = Object.entries(ERASURE_LEDGER)
      .filter(([table, e]) => e.state === 'not-written' && touched.has(table))
      .map(([table]) => table);
    expect(wrong, 'source now reads or writes these tables: classify them again').toEqual([]);
  });

  it('erases through the API and leaves exactly what the ledger says', async () => {
    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: EMAIL, password: PASSWORD },
    });
    expect(login.statusCode).toBe(200);
    const token = JSON.parse(login.body).token as string;

    const seededBefore = new Map<string, number>();
    for (const table of seeded) seededBefore.set(table, await rowsFor(table));
    expect([...seededBefore.values()].every((n) => n > 0)).toBe(true);

    const erased = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${token}` },
      payload: { currentPassword: PASSWORD },
    });
    expect(erased.statusCode).toBe(200);

    const problems: string[] = [];
    for (const [table, entry] of Object.entries(ERASURE_LEDGER)) {
      if (entry.state === 'not-written') continue;
      if (!seeded.includes(table)) {
        problems.push(`${table}: classified ${entry.state} but the test could not seed it`);
        continue;
      }
      const remaining = await rowsFor(table);
      if (entry.state === 'erased' && remaining > 0) {
        problems.push(`${table}: classified erased but ${remaining} row(s) remain`);
      }
      if (entry.state === 'retained' && remaining === 0) {
        problems.push(`${table}: classified retained but erasure removed it; update the ledger`);
      }
    }
    expect(problems).toEqual([]);
  });
});
