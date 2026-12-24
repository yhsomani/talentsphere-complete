// CF-42: maintenance mode refuses writes with 503, keeps reads and the admin
// routes working, and lifting it restores writes.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

describe('Maintenance mode (CF-42)', () => {
  let app: FastifyInstance;
  let candidateToken: string;
  const adminToken = createSessionToken(
    '00000000-0000-4000-a000-000000000098',
    'admin.maintenance@talentsphere.internal',
    ['platform_admin']
  );

  const setMaintenance = (inMaintenance: boolean) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/admin/maintenance',
      headers: { authorization: `Bearer ${adminToken}` },
      payload: { inMaintenance, reason: 'Scheduled maintenance window for the test.' },
    });
  const writeAsCandidate = () =>
    app.inject({
      method: 'POST',
      url: '/api/v1/connections/request',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { recipientId: '00000000-0000-4000-8000-000000000000' },
    });

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    } as never);
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'maintenance.candidate@example.com',
        password: 'a-long-enough-passphrase',
        dateOfBirth: '1990-05-17',
        fullName: 'Maintenance Candidate',
        role: 'candidate',
      },
    });
    candidateToken = JSON.parse(res.body).token;
  });
  afterAll(() => app.close());

  it('refuses writes while on, keeps reads and admin routes, and recovers when lifted', async () => {
    expect((await writeAsCandidate()).statusCode).toBe(404); // reaches the handler
    expect((await setMaintenance(true)).statusCode).toBe(200);

    const refused = await writeAsCandidate();
    expect(refused.statusCode).toBe(503);
    expect(refused.headers['retry-after']).toBe('300');
    expect(JSON.parse(refused.body).error.code).toBe('SERVICE_UNAVAILABLE');

    const read = await app.inject({
      method: 'GET',
      url: '/api/v1/connections',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(read.statusCode).toBe(200);
    const login = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: 'maintenance.candidate@example.com', password: 'a-long-enough-passphrase' },
    });
    expect(login.statusCode).toBe(200);
    // Stateless POSTs compute a result and keep nothing, so they stay open.
    const scan = await app.inject({
      method: 'POST',
      url: '/api/v1/moderation/scan',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { content: 'hello there' },
    });
    expect(scan.statusCode).not.toBe(503);

    expect((await setMaintenance(false)).statusCode).toBe(200);
    expect((await writeAsCandidate()).statusCode).toBe(404);
  });
});
