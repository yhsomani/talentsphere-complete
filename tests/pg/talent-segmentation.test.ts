/**
 * Talent classifications against real PostgreSQL (F-160, migration 00040).
 * Proves a declared stealth survives a restart and keeps the candidate hidden
 * from recruiters, and that account erasure removes the row.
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
  throw new Error('TEST_DATABASE_URL is required for talent segmentation tests.');
}

const dbName = `ts_pgsegment_${crypto.randomBytes(4).toString('hex')}`;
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

describe('Talent classification persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-segment-password';
  const email = (who: string) => `${who}@segment-pg.example`;
  const login = async (who: string) =>
    (await call(app, 'POST', '/api/v1/auth/login', undefined, { email: email(who), password })).data
      .token as string;
  const rows = async () =>
    (
      await pool.query(
        'SELECT engagement_segment, years_of_experience::float AS years FROM public.candidate_segmentations'
      )
    ).rows;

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

  it('keeps a declared stealth across a restart, until erasure', async () => {
    const registered: Record<string, Json> = {};
    for (const [who, role] of [
      ['quiet', 'candidate'],
      ['seeker', 'recruiter'],
    ]) {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email: email(who!),
        password,
        dateOfBirth: '1990-05-17',
        fullName: `Segment ${who}`,
        role,
      });
      expect(res.status).toBe(201);
      registered[who!] = res.data;
    }
    const userId = registered.quiet!.user.id as string;
    const classify = (token: string, payload: object) =>
      call(app, 'POST', '/api/v1/recruiter/talent-segmentation/classify', token, payload);
    const recruiterRead = async (token: string) =>
      (await call(app, 'GET', `/api/v1/recruiter/talent-segmentation/candidates/${userId}`, token))
        .status;

    const declared = await classify(registered.quiet!.token, {
      isStealthMode: true,
      yearsOfExperience: 7,
    });
    expect(declared.status).toBe(200);
    expect(await rows()).toEqual([{ engagement_segment: 'stealth', years: 7 }]);

    await app.close();
    app = await boot();

    expect(await recruiterRead(await login('seeker'))).toBe(403);
    const token = await login('quiet');
    const own = await call(
      app,
      'GET',
      `/api/v1/recruiter/talent-segmentation/candidates/${userId}`,
      token
    );
    expect(own.data.segmentation).toMatchObject({
      id: declared.data.segmentation.id,
      candidateId: userId,
      engagementSegment: 'stealth',
      yearsOfExperience: 7,
    });
    // A second classification replaces the row rather than adding one.
    expect((await classify(token, {})).data.segmentation.engagementSegment).toBe('stealth');
    expect((await rows()).length).toBe(1);

    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', token, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);
    expect(await rows()).toEqual([]);
  });
});
