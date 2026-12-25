import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

describe('Fastify Modular API Server Integration (E-09, E-10)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      RATE_LIMIT_MAX_REQUESTS: 1000,
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health & Observability Endpoints', () => {
    it('GET /health returns 200 with status ok and version', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.status).toBe('ok');
      expect(body.version).toBe('0.1.0');
      expect(body.timestamp).toBeDefined();
    });

    it('GET /api/v1/health returns 200 with environment information', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/health',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.status).toBe('ok');
      expect(body.environment).toBe('test');
    });

    // C-07: readiness for a load balancer / orchestrator. Memory mode has no
    // database and is always ready; pg mode is covered in tests/pg/writer-lease.test.ts.
    it('GET /ready returns 200 ready, without storage detail', async () => {
      const response = await app.inject({ method: 'GET', url: '/ready' });
      expect(response.statusCode).toBe(200);
      expect(JSON.parse(response.body)).toEqual({ status: 'ready' });
      // Labelled exactly like /health (memory mode labels every response;
      // pg mode labels neither — tests/pg/writer-lease.test.ts).
      const health = await app.inject({ method: 'GET', url: '/health' });
      expect(response.headers['x-talentsphere-durability']).toBe(
        health.headers['x-talentsphere-durability']
      );
    });

    it('GET /ready is exempt from the rate limiter, like /health', async () => {
      const limited = await buildApp({
        NODE_ENV: 'test',
        LOG_LEVEL: 'error',
        RATE_LIMIT_MAX_REQUESTS: 2,
      });
      try {
        const statuses: number[] = [];
        for (let i = 0; i < 5; i += 1) {
          statuses.push((await limited.inject({ method: 'GET', url: '/ready' })).statusCode);
        }
        expect(statuses).toEqual([200, 200, 200, 200, 200]);
        // The limiter is really this tight for other routes.
        for (let i = 0; i < 3; i += 1)
          await limited.inject({ method: 'GET', url: '/api/v1/feature-flags' });
        expect(
          (await limited.inject({ method: 'GET', url: '/api/v1/feature-flags' })).statusCode
        ).toBe(429);
      } finally {
        await limited.close();
      }
    });

    it('GET /api/v1/feature-flags returns active flags', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/feature-flags',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.flags.FEATURE_LMS).toBe(true);
      expect(body.flags.FEATURE_AI_MATCHING).toBe(false);
    });
  });

  describe('Security & Error Contract Compliance', () => {
    it('formats 404 for unknown routes into canonical ErrorEnvelope', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/non-existent-route',
      });

      expect(response.statusCode).toBe(404);
      const body = JSON.parse(response.body);
      expect(body.error).toBeDefined();
      expect(body.error.code).toBe('NOT_FOUND');
      expect(body.error.request_id).toBeDefined();
      expect(body.error.request_id.startsWith('req_')).toBe(true);
    });

    it('preserves client-supplied x-request-id across the lifecycle', async () => {
      const customReqId = 'req_custom_tracer_999';
      const response = await app.inject({
        method: 'GET',
        url: '/health',
        headers: {
          'x-request-id': customReqId,
        },
      });

      expect(response.statusCode).toBe(200);
      expect(response.headers['x-request-id']).toBe(customReqId);
    });

    it('sets server timeouts (GAP-070)', async () => {
      expect(app.initialConfig.connectionTimeout).toBe(10_000);
      expect(
        (app.initialConfig as { requestTimeout?: number }).requestTimeout ??
          app.server.requestTimeout
      ).toBe(60_000);
      expect(app.initialConfig.keepAliveTimeout).toBe(5_000);
    });

    it('replaces an oversized or unsafe x-request-id with a server id (GAP-008)', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
        headers: { 'x-request-id': 'x'.repeat(500) },
      });
      expect(response.headers['x-request-id']).toMatch(/^req_[0-9a-f-]{36}$/);
    });

    it('attaches Helmet security headers', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-frame-options']).toBe('SAMEORIGIN');
    });
  });

  describe('Auth Route Contracts', () => {
    it('accepts valid registration input', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: 'candidate@talentsphere.test',
          password: 'StrongPassword123!',
          dateOfBirth: '1990-05-17',
          fullName: 'Alice Test',
          role: 'candidate',
        },
      });

      expect(response.statusCode).toBe(201);
      const body = JSON.parse(response.body);
      expect(body.user.email).toBe('candidate@talentsphere.test');
      expect(body.profile.fullName).toBe('Alice Test');
    });

    it('rejects invalid registration with 400 and VALIDATION_FAILED code', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: 'invalid-email',
          password: '123', // Too short (< 8 chars)
          dateOfBirth: '1990-05-17',
          fullName: 'A', // Too short (< 2 chars)
        },
      });

      expect(response.statusCode).toBe(400);
      const body = JSON.parse(response.body);
      expect(body.error.code).toBe('VALIDATION_FAILED');
      expect(body.error.request_id).toBeDefined();
      expect(body.error.details).toBeDefined();
      expect(Array.isArray(body.error.details)).toBe(true);
    });

    // Each payload breaks one rule only, so that each rule is needed (AC-F01-7).
    it.each([
      ['password', 'a'.repeat(7), 400],
      ['password', 'k7#mQ2zp', 201],
      ['password', 'k7#mQ2zp'.repeat(32), 201],
      ['password', `${'k7#mQ2zp'.repeat(32)}x`, 400],
      ['fullName', 'A', 400],
      ['email', 'no-at-sign.example', 400],
    ])('checks %s on its own (%#)', async (field, value, expected) => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `one-rule.${crypto.randomUUID()}@talentsphere.test`,
          password: 'StrongPassword123!',
          dateOfBirth: '1990-05-17',
          fullName: 'Alice Test',
          [field]: value,
        },
      });
      expect(response.statusCode).toBe(expected);
      if (expected === 400) {
        const { details } = JSON.parse(response.body).error;
        expect(details.map((d: { path: string }) => d.path)).toEqual([field]);
      }
    });

    it.each([
      ['/api/v1/jobs/%zz', 400],
      [`/api/v1/jobs/${'a'.repeat(5000)}`, 414],
    ])('answers an address the router refuses in the same envelope (%#)', async (url, status) => {
      const response = await app.inject({ method: 'GET', url });
      expect(response.statusCode).toBe(status);
      const { error } = JSON.parse(response.body);
      expect(error).toEqual({
        code: 'REQUEST_FAILED',
        message: expect.any(String),
        request_id: response.headers['x-request-id'],
      });
      expect(error.request_id).toBeTruthy();
    });

    it('accepts valid login input', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/login',
        payload: {
          email: 'candidate@talentsphere.test',
          password: 'StrongPassword123!',
        },
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.token).toBeDefined();
      expect(body.user.email).toBe('candidate@talentsphere.test');
    });
  });
});
