// A refused request is logged once, with the request id under one `reqId`
// key. Fastify's per-request logger already binds `reqId`; the error handler
// also passed it, so every rejected or failed request wrote a JSON line with
// a duplicate key, which strict log parsers reject.
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemorySavedSearchStore } from '../../apps/api/src/storage/saved-search-store.js';

describe('request log lines', () => {
  let app: FastifyInstance;
  const lines: string[] = [];

  beforeAll(async () => {
    app = await buildApp(
      {
        NODE_ENV: 'test',
        LOG_LEVEL: 'info',
        RATE_LIMIT_MAX_REQUESTS: '100000',
        AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
      },
      { logStream: { write: (line: string) => void lines.push(line) } }
    );
  });

  afterAll(async () => {
    await app.close();
  });

  it('writes the request id under exactly one reqId key on a rejected request', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {},
    });
    expect(res.statusCode).toBeGreaterThanOrEqual(400);
    expect(res.statusCode).toBeLessThan(500);
    const requestId = res.json().error.request_id as string;

    const rejected = lines.filter(
      (line) => line.includes('API request rejected') && line.includes(requestId)
    );
    expect(rejected).toHaveLength(1);
    const [line] = rejected;
    expect(line.match(/"reqId":/g)).toHaveLength(1);
    expect(JSON.parse(line)).toMatchObject({ reqId: requestId, statusCode: res.statusCode });
  });

  // A search names somebody, and the line also holds the client address.
  it.each([
    ['/api/v1/search?query=Private%20Person&type=profiles', 'Private'],
    ['/api/v1/search/autocomplete?query=Other%20Person', 'Other'],
    ['/api/v1/admin/users?search=victim%40example.com', 'victim'],
    ['/api/v1/no-such-route?query=Lost%20Person', 'Lost'],
  ])('writes no words of the query of %s', async (url, words) => {
    lines.length = 0;

    await app.inject({ method: 'GET', url });

    const path = url.split('?')[0];
    expect(lines.filter((line) => line.includes(path!))).not.toHaveLength(0);
    expect(lines.filter((line) => line.includes(words))).toEqual([]);
  });

  // PostgreSQL quotes the value it refuses, and the key of a duplicate row.
  it.each([
    [422, { code: '22P02', message: 'invalid input syntax for type uuid: "Private words"' }],
    [
      500,
      {
        code: '23505',
        message: 'duplicate key value violates unique constraint "users_email_key"',
        detail: 'Key (email)=(Private words) already exists.',
        where: "unnamed portal parameter $1 = 'Private words'",
        constraint: 'users_email_key',
      },
    ],
  ])('a database error answered with %i is logged without the value', async (status, fields) => {
    const registered = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `log-${status}@example.com`,
        dateOfBirth: '1990-05-17',
        fullName: 'Log Reader',
        password: 'long-journey-passphrase-7',
        role: 'candidate',
      },
    });
    const error = Object.assign(new pg.DatabaseError(fields.message, 100, 'error'), fields);
    const create = vi
      .spyOn(MemorySavedSearchStore.prototype, 'create')
      .mockRejectedValueOnce(error);
    lines.length = 0;
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/jobs/saved-searches',
      headers: { authorization: `Bearer ${registered.json().token}` },
      payload: { title: 'Any title' },
    });
    create.mockRestore();
    expect(res.statusCode).toBe(status);

    const logged = lines.map((line) => JSON.parse(line)).filter((line) => line.err);
    expect(logged).toHaveLength(1);
    expect(logged[0].err).toMatchObject({ code: fields.code });
    // Still enough to find the statement.
    expect(logged[0].err.stack).toContain('request-log-fields.test.ts');
    expect(lines.filter((line) => line.includes('Private words'))).toEqual([]);
  });
});
