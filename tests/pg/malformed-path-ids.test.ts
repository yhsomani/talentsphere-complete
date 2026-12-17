/**
 * Malformed path ids on PostgreSQL (GAP-045, GAP-014): every classified route
 * with a path parameter must answer a malformed id with a 4xx, never a 5xx.
 * PostgreSQL rejects a non-UUID value for a `uuid` column, so a store that
 * passes the raw parameter through turns a probe into a 500 and an error log.
 */
import { execFileSync } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import pg from 'pg';
import { buildApp } from '../../apps/api/src/server.js';
import { DURABLE_ROUTES, STATELESS_ROUTES } from '../../apps/api/src/durability.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for the malformed path id sweep.');
}
const dbName = `ts_malformed_ids_${process.pid}_${Date.now()}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);

// Not a UUID, a number, and a quote that would break naive SQL building.
const MALFORMED = ['not-a-uuid', '1', "x'--"];

describe('Malformed path ids never cause a 5xx (GAP-045)', () => {
  let app: FastifyInstance;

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
    app = await buildApp({
      NODE_ENV: 'test',
      STORAGE: 'pg',
      DATABASE_URL: databaseUrl,
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    } as never);
    await app.ready();
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('answers every classified route with a path parameter without a server error', async () => {
    const register = async (role: 'candidate' | 'recruiter') => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `${role}-malformed-ids@example.com`,
          password: 'Password123!',
          fullName: `Malformed ${role}`,
          role,
        },
      });
      expect(res.statusCode).toBe(201);
      return JSON.parse(res.body).token as string;
    };
    const tokens = {
      candidate: await register('candidate'),
      recruiter: await register('recruiter'),
    };

    const routes = [...DURABLE_ROUTES, ...STATELESS_ROUTES].filter((key) => key.includes('/:'));
    expect(routes.length).toBeGreaterThan(50);

    const serverErrors: string[] = [];
    for (const key of routes) {
      const [method, path] = key.split(' ');
      for (const value of MALFORMED) {
        const url = path.replace(/:[A-Za-z]+/g, encodeURIComponent(value));
        for (const [role, token] of Object.entries(tokens)) {
          const res = await app.inject({
            method: method as 'GET',
            url,
            headers: { authorization: `Bearer ${token}` },
            payload: ['POST', 'PUT', 'PATCH'].includes(method) ? {} : undefined,
          });
          if (res.statusCode >= 500) {
            serverErrors.push(`${res.statusCode} ${key} [${value}] as ${role}`);
          }
        }
      }
    }
    expect(serverErrors).toEqual([]);
  }, 300_000);
});
