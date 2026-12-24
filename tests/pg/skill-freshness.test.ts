/**
 * Listed skills and their freshness against real PostgreSQL (GAP-040,
 * ADR-040). Proves a skill a candidate adds and a re-verification survive a
 * restart, stay private to the candidate, and that account erasure removes
 * the rows; and that a skill relationship an admin curates survives a restart.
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
  throw new Error('TEST_DATABASE_URL is required for skill freshness tests.');
}

const dbName = `ts_pgskillfresh_${crypto.randomBytes(4).toString('hex')}`;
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

describe('Skill freshness persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-skills-password';
  const login = async (who: string) =>
    (
      await call(app, 'POST', '/api/v1/auth/login', undefined, {
        email: `${who}@skills-pg.example`,
        password,
      })
    ).data.token as string;
  const count = async () =>
    (await pool.query('SELECT count(*)::int AS n FROM public.skill_freshness')).rows[0].n as number;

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

  it('keeps listed skills across a restart, private to their owner, until erasure', async () => {
    let tokens: Record<string, string> = {};
    for (const who of ['owner', 'stranger']) {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email: `${who}@skills-pg.example`,
        password,
        dateOfBirth: '1990-05-17',
        fullName: `Skills ${who}`,
        role: 'candidate',
      });
      expect(res.status).toBe(201);
      tokens[who] = res.data.token;
    }
    const skills = (await call(app, 'GET', '/api/v1/skills', tokens.owner)).data.skills as Json[];
    expect(skills.length).toBeGreaterThanOrEqual(2);
    const [first, second] = skills;

    for (const skill of [first!, second!]) {
      const added = await call(app, 'POST', '/api/v1/skills/freshness', tokens.owner, {
        skillId: skill.id,
        verificationSource: 'self_attestation',
      });
      expect(added.status).toBe(201);
    }
    // Only the server may say that evidence stands behind a skill.
    const claimed = await call(app, 'POST', `/api/v1/skills/${second!.id}/reverify`, tokens.owner, {
      source: 'evidence',
    });
    expect(claimed.status).toBe(400);
    const reverified = await call(
      app,
      'POST',
      `/api/v1/skills/${second!.id}/reverify`,
      tokens.owner,
      { source: 'self_attestation' }
    );
    expect(reverified.status).toBe(200);
    expect(await count()).toBe(2);

    await app.close();
    app = await boot();
    tokens = { owner: await login('owner'), stranger: await login('stranger') };

    const mine = await call(app, 'GET', '/api/v1/skills/freshness/my', tokens.owner);
    expect(mine.status).toBe(200);
    const bySkill = new Map((mine.data.records as Json[]).map((r) => [r.skillId, r]));
    expect([...bySkill.keys()].sort()).toEqual([first!.id, second!.id].sort());
    expect(bySkill.get(second!.id)).toEqual(reverified.data.freshness);
    expect(
      (await call(app, 'GET', '/api/v1/skills/freshness/my', tokens.stranger)).data.records
    ).toEqual([]);
    const profileId = (mine.data.records as Json[])[0]!.candidateId as string;
    expect(
      (await call(app, 'GET', `/api/v1/candidates/${profileId}/skills/freshness`, tokens.stranger))
        .status
    ).toBe(403);

    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', tokens.owner, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    expect(await count()).toBe(0);
  });

  it('keeps the curated skill graph across a restart and refuses a duplicate', async () => {
    const reg = await call(app, 'POST', '/api/v1/auth/register', undefined, {
      email: 'graph-admin@skills-pg.example',
      password,
      dateOfBirth: '1990-05-17',
      fullName: 'Graph Admin',
      role: 'candidate',
    });
    expect(reg.status).toBe(201);
    // Sessions are checked against the users table, so the role is granted
    // there and read back by a restart (as tests/pg/challenges.test.ts does).
    await pool.query("UPDATE public.users SET roles = ARRAY['platform_admin'] WHERE email = $1", [
      'graph-admin@skills-pg.example',
    ]);
    await app.close();
    app = await boot();
    const signIn = async () =>
      (
        await call(app, 'POST', '/api/v1/auth/login', undefined, {
          email: 'graph-admin@skills-pg.example',
          password,
        })
      ).data.token as string;
    let admin = await signIn();
    const skills = (await call(app, 'GET', '/api/v1/skills', admin)).data.skills as Json[];
    const [a, b] = skills;
    const link = {
      sourceSkillId: a!.id,
      targetSkillId: b!.id,
      relationshipType: 'correlates_with',
    };
    expect((await call(app, 'POST', '/api/v1/skills/relationships', admin, link)).status).toBe(201);
    expect((await call(app, 'POST', '/api/v1/skills/relationships', admin, link)).status).toBe(409);

    await app.close();
    app = await boot();
    admin = await signIn();
    const graph = await call(app, 'GET', `/api/v1/skills/${a!.id}/graph`, admin);
    expect(graph.status).toBe(200);
    expect(JSON.stringify(graph.data.graph)).toContain(b!.id);
    const { rows } = await pool.query('SELECT count(*)::int AS n FROM public.skill_relationships');
    expect(rows[0].n).toBe(1);
  });
});
