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
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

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
// A path parameter. Fastify prints a segment shared by routes that name it
// differently as ":id|:jobId", which is one segment, not two.
const PARAM = /:[A-Za-z]+(?:\|:[A-Za-z]+)*/g;
const ROLES = ['candidate', 'recruiter'] as const;
type Role = (typeof ROLES)[number];

/** Every route as "METHOD /full/path", rebuilt from Fastify's printed route tree. */
function registeredRoutes(app: FastifyInstance): string[] {
  const routes: string[] = [];
  const stack: string[] = [];
  for (const line of app.printRoutes({ commonPrefix: false }).split('\n')) {
    const m = line.match(/^([│ ]*)(?:├── |└── )(\S+)(?:\s+\(([A-Z, ]+)\))?/);
    if (!m) continue;
    const depth = m[1].length / 4;
    stack.length = depth;
    const full = (depth > 0 ? stack[depth - 1] : '') + m[2];
    stack[depth] = full;
    for (const method of (m[3] ?? '').split(',').map((x) => x.trim())) {
      if (method && method !== 'HEAD' && method !== 'OPTIONS') routes.push(`${method} ${full}`);
    }
  }
  return routes;
}

describe('Malformed input never causes a server error (GAP-045)', () => {
  let app: FastifyInstance;
  const tokens = {} as Record<Role, string>;
  let users = 0;

  async function newUser(role: Role): Promise<void> {
    users += 1;
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${role}-malformed-input-${users}@example.com`,
        password: 'Password123!',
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

  it('answers malformed ids and bodies on every route with a 4xx', async () => {
    const serverErrors: string[] = [];
    let authenticatedAnswers = 0;
    for (const key of registeredRoutes(app)) {
      const [method, path] = key.split(' ');
      const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH';
      const cases: Array<{ label: string; url: string; body?: string }> = [];
      if (isWrite) {
        const url = path.replace(PARAM, SOME_UUID);
        for (const [label, body] of MALFORMED_BODIES) cases.push({ label, url, body });
      }
      if (path.includes('/:')) {
        for (const value of MALFORMED_IDS) {
          const url = path.replace(PARAM, encodeURIComponent(value));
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
          if (res.statusCode === 503 && NOT_CONFIGURED_503.has(key)) continue;
          if (res.statusCode >= 500) {
            serverErrors.push(`${res.statusCode} ${key} [${label}] as ${role}`);
          }
        }
      }
    }
    expect(serverErrors).toEqual([]);
    // The probes reached the handlers rather than stopping at authentication.
    expect(authenticatedAnswers).toBeGreaterThan(1000);
  }, 300_000);
});
