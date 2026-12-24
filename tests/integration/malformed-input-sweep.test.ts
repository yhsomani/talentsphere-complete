/**
 * Malformed input never causes a server error (GAP-045): every registered
 * route, classified or ephemeral, answers malformed path ids and malformed
 * JSON bodies with a 4xx. The PostgreSQL side of the id check is
 * tests/pg/malformed-path-ids.test.ts; this file covers all routes on the
 * in-memory storage, including the long-tail modules that durability.ts
 * labels ephemeral.
 *
 * Calling every route also calls the ones that end a session (sign-out,
 * password change, erasure). Each request therefore goes out as a user whose
 * session is checked first and replaced when it has ended; otherwise every
 * later probe would stop at 401 and prove nothing.
 */
import crypto from 'node:crypto';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { PATH_PARAM, registeredRoutes } from '../helpers/route-tree.js';

// Routes that answer 503 by design when their integration is not configured
// (billing is off in tests; with Stripe off, server.ts answers stripeOff()).
const NOT_CONFIGURED_503 = new Set([
  'POST /api/v1/billing/webhook',
  'POST /api/v1/billing/stripe-webhook',
  'POST /api/v1/billing/checkout',
  'POST /api/v1/billing/portal',
]);

const MALFORMED_IDS = ['not-a-uuid', '1', "x'--"];
const MALFORMED_BODIES: Array<[string, string]> = [
  ['null', 'null'],
  ['array', '[]'],
  ['string', '"x"'],
  ['number', '42'],
  ['null fields', '{"id":null,"name":null,"email":null,"title":null}'],
  ['wrong types', '{"id":1,"name":[],"email":{},"title":true,"orgId":5,"jobId":[],"status":7}'],
  ['invalid JSON', '{"a":'],
];
const SOME_UUID = '00000000-0000-4000-8000-000000000000';
const ROLES = ['candidate', 'recruiter', 'platform_admin', 'moderator', 'instructor'] as const;
type Role = (typeof ROLES)[number];
const SYNTHETIC_ROLES = new Set<Role>(['platform_admin', 'moderator', 'instructor']);

describe('Malformed input never causes a server error (GAP-045)', () => {
  let app: FastifyInstance;
  const tokens = {} as Record<Role, string>;
  let users = 0;

  async function newUser(role: Role): Promise<void> {
    users += 1;
    // RegisterInputSchema only accepts candidate/recruiter; memory-mode resolveSession
    // accepts signed session tokens with fresh synthetic userIds for privileged roles.
    if (SYNTHETIC_ROLES.has(role)) {
      tokens[role] = createSessionToken(
        crypto.randomUUID(),
        `${role}-malformed-input-${users}@talentsphere.internal`,
        [role]
      );
      return;
    }
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${role}-malformed-input-${users}@example.com`,
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: `Malformed ${role} ${users}`,
        role,
      },
    });
    expect(res.statusCode).toBe(201);
    tokens[role] = JSON.parse(res.body).token;
  }

  /** The role's token, replaced by a new user's if the last request ended its session. */
  async function liveToken(role: Role): Promise<string> {
    const session = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { authorization: `Bearer ${tokens[role]}` },
    });
    if (session.statusCode !== 200) await newUser(role);
    return tokens[role];
  }

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '1000000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000000',
    } as never);
    await app.ready();
    for (const role of ROLES) await newUser(role);
  });

  afterAll(async () => {
    await app?.close();
  });

  it('finds every registered route', () => {
    // API_CONTRACTS.md documents 297; a parser failure would shrink this.
    expect(registeredRoutes(app).length).toBeGreaterThanOrEqual(290);
  });

  it('finds nothing at a path whose parameter holds a control character', async () => {
    const other: string[] = [];
    const routes = registeredRoutes(app).filter((key) => key.includes('/:'));
    expect(routes.length).toBeGreaterThan(100);
    for (const key of routes) {
      const [method, path] = key.split(' ');
      for (const value of ['%00', 'a%0Ab']) {
        const url = path.replace(PATH_PARAM, value);
        const res = await app.inject({ method: method as 'GET', url });
        if (res.statusCode !== 404) other.push(`${res.statusCode} ${key} [${value}]`);
      }
    }
    expect(other).toEqual([]);
  });

  it('answers malformed ids and bodies on every route with a 4xx', async () => {
    const serverErrors: string[] = [];
    const adminDenied: string[] = [];
    let authenticatedAnswers = 0;
    let adminHandlerAnswers = 0;
    let moderatorHandlerAnswers = 0;
    let instructorHandlerAnswers = 0;
    for (const key of registeredRoutes(app)) {
      const [method, path] = key.split(' ');
      const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH';
      const cases: Array<{ label: string; url: string; body?: string }> = [];
      if (isWrite) {
        const url = path.replace(PATH_PARAM, SOME_UUID);
        for (const [label, body] of MALFORMED_BODIES) cases.push({ label, url, body });
      }
      if (path.includes('/:')) {
        for (const value of MALFORMED_IDS) {
          const url = path.replace(PATH_PARAM, encodeURIComponent(value));
          cases.push({ label: `id ${value}`, url, body: isWrite ? '{}' : undefined });
        }
      }
      for (const { label, url, body } of cases) {
        for (const role of ROLES) {
          const res = await app.inject({
            method: method as 'GET',
            url,
            headers: {
              authorization: `Bearer ${await liveToken(role)}`,
              ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
            },
            payload: body,
          });
          if (res.statusCode !== 401) authenticatedAnswers += 1;
          if (role === 'platform_admin' && path.startsWith('/api/v1/admin/')) {
            if (res.statusCode === 401 || res.statusCode === 403) {
              adminDenied.push(`${res.statusCode} ${key} [${label}]`);
            } else {
              adminHandlerAnswers += 1;
            }
          }
          if (
            role === 'moderator' &&
            path.startsWith('/api/v1/moderation/') &&
            res.statusCode !== 401 &&
            res.statusCode !== 403
          ) {
            moderatorHandlerAnswers += 1;
          }
          if (
            role === 'instructor' &&
            (path.startsWith('/api/v1/courses') || path.startsWith('/api/v1/certificates/')) &&
            res.statusCode !== 401 &&
            res.statusCode !== 403
          ) {
            instructorHandlerAnswers += 1;
          }
          if (res.statusCode === 503 && NOT_CONFIGURED_503.has(key)) continue;
          if (res.statusCode >= 500) {
            serverErrors.push(`${res.statusCode} ${key} [${label}] as ${role}`);
          }
        }
      }
    }
    expect(serverErrors).toEqual([]);
    expect(adminDenied).toEqual([]);
    // The probes reached the handlers rather than stopping at authentication or authorization.
    expect(authenticatedAnswers).toBeGreaterThan(1000);
    expect(adminHandlerAnswers).toBeGreaterThan(0);
    expect(moderatorHandlerAnswers).toBeGreaterThan(0);
    expect(instructorHandlerAnswers).toBeGreaterThan(0);
  }, 300_000);
});
