// A refused request is logged once, with the request id under one `reqId`
// key. Fastify's per-request logger already binds `reqId`; the error handler
// also passed it, so every rejected or failed request wrote a JSON line with
// a duplicate key, which strict log parsers reject.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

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
});
