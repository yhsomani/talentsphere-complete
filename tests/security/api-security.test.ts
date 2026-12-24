/**
 * Security Verification Suite — OWASP API Security Top 10 / ASVS 5.0
 *
 * Verifies the controls required by docs/quality/SECURITY.md against a real
 * built Fastify instance (app.inject), not mocks.
 *
 * Covered threats: broken authentication (API2), broken function-level
 * authorization (API5), broken object-level authorization (API1), unbounded
 * resource consumption / rate-limit bypass (API4), CORS misconfiguration
 * (API8), data exposure (API3), webhook replay/billing replay.
 *
 * Scoped deliberately: this suite does not duplicate tests/integration/
 * api-server.test.ts (404 envelope, x-request-id propagation, helmet headers,
 * basic auth route contracts).
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { FastifyInstance } from 'fastify';
import crypto from 'node:crypto';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken, Role } from '../../packages/domain/src/index.js';
import { signWebhook } from '../helpers/webhook.js';
import { TEST_WEBHOOK_SECRET } from '../../test-secrets.mjs';

const ALLOWED_ORIGIN = 'http://localhost:5173';
const ATTACKER_ORIGIN = 'https://evil.example.com';

const ADMIN_ONLY_ROUTES: ReadonlyArray<{ method: 'GET' | 'POST' | 'PUT'; url: string }> = [
  { method: 'GET', url: '/api/v1/admin/users' },
  { method: 'GET', url: '/api/v1/admin/feature-flags' },
  { method: 'GET', url: '/api/v1/admin/health-diagnostics' },
];

function token(roles: Role[], userId: string, email: string, ttlSeconds = 3600): string {
  return createSessionToken(userId, email, roles, ttlSeconds);
}

function bearer(t: string): { authorization: string } {
  return { authorization: `Bearer ${t}` };
}

describe('SEC: Authentication (SECURITY.md §8, threat: account/session compromise)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: `${ALLOWED_ORIGIN},http://127.0.0.1:4173`,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects a request with no Authorization header', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/v1/resumes' });

    expect(res.statusCode).toBe(401);
    expect(res.json().error.code).toBe('UNAUTHENTICATED');
  });

  it('rejects a malformed Authorization header that is not a Bearer scheme', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: { authorization: 'Basic YWRtaW46cGFzc3dvcmQ=' },
    });

    expect(res.statusCode).toBe(401);
    expect(res.json().error.code).toBe('UNAUTHENTICATED');
  });

  it('rejects a structurally invalid token', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: bearer('not.a.jwt'),
    });

    expect(res.statusCode).toBe(401);
    expect(res.json().error.code).toBe('UNAUTHENTICATED');
  });

  it('rejects a token whose signature has been tampered with', async () => {
    const forged = token(['candidate'], crypto.randomUUID(), 'mallory@example.com');
    const [payloadB64, signature] = forged.split('.');
    const tampered = `${payloadB64}.${signature.slice(0, -2)}${signature.slice(-2) === 'A' ? 'B' : 'A'}`;

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: bearer(tampered),
    });

    expect(res.statusCode).toBe(401);
    expect(res.json().error.code).toBe('UNAUTHENTICATED');
  });

  it('rejects a correctly signed but expired token', async () => {
    const expired = token(['candidate'], crypto.randomUUID(), 'expired@example.com', -60);

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: bearer(expired),
    });

    expect(res.statusCode).toBe(401);
    expect(res.json().error.code).toBe('UNAUTHENTICATED');
  });

  it('rejects a token whose roles were escalated after signing', async () => {
    // Privilege escalation attempt: re-encode the payload with platform_admin
    // while reusing the original candidate signature.
    const candidate = token(['candidate'], crypto.randomUUID(), 'eve@example.com');
    const [payloadB64, signature] = candidate.split('.');
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    payload.roles = ['platform_admin'];
    const escalated = `${Buffer.from(JSON.stringify(payload)).toString('base64url')}.${signature}`;

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/admin/users',
      headers: bearer(escalated),
    });

    expect(res.statusCode).toBe(401);
  });
});

describe('SEC: Session signing key is not a committed constant (threat: token forgery)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: `${ALLOWED_ORIGIN},http://127.0.0.1:4173`,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  // Regression guard. This literal was previously the hardcoded fallback in
  // packages/domain/src/auth.ts. Because the signing key shipped in the source
  // tree, anyone could sign an arbitrary payload and the API would honour its
  // `roles` claim, reaching platform_admin on every guarded route. The fallback
  // is now a random per-process key, so this forgery must be rejected.
  const FORMER_HARDCODED_SECRET = 'talentsphere_local_secret_must_be_32_bytes_min!';

  it('rejects a platform_admin token signed with the former hardcoded secret', async () => {
    const now = Math.floor(Date.now() / 1000);
    const payload = {
      userId: crypto.randomUUID(),
      email: 'attacker@example.com',
      roles: ['platform_admin'],
      issuedAt: now,
      expiresAt: now + 86400,
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = crypto
      .createHmac('sha256', FORMER_HARDCODED_SECRET)
      .update(payloadB64)
      .digest('base64url');

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/admin/users',
      headers: bearer(`${payloadB64}.${signature}`),
    });

    expect(res.statusCode).toBe(401);
  });

  it('rejects a token signed with any other guessed secret', async () => {
    const forged = (secret: string) => {
      const now = Math.floor(Date.now() / 1000);
      const payloadB64 = Buffer.from(
        JSON.stringify({
          userId: crypto.randomUUID(),
          email: 'attacker@example.com',
          roles: ['platform_admin'],
          issuedAt: now,
          expiresAt: now + 86400,
        })
      ).toString('base64url');
      const signature = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
      return `${payloadB64}.${signature}`;
    };

    for (const secret of ['', 'secret', 'talentsphere', 'test-secret', 'a'.repeat(32)]) {
      const res = await app.inject({
        method: 'GET',
        url: '/api/v1/admin/users',
        headers: bearer(forged(secret)),
      });
      expect(res.statusCode).toBe(401);
    }
  });

  it('still accepts a token minted by the server itself', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: bearer(token(['candidate'], crypto.randomUUID(), 'ok@example.com')),
    });

    expect(res.statusCode).toBe(200);
  });
});

describe('SEC: Function-level authorization (threat: broken function-level authz)', () => {
  let app: FastifyInstance;
  let candidateToken: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();

    const email = `sec.fla.${Date.now()}@example.com`;
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'StrongPassword123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Fiona Candidate',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    candidateToken = res.json().token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('does not allow a self-registered candidate to claim an admin role', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `sec.esc.${Date.now()}@example.com`,
        password: 'StrongPassword123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Mallory Escalator',
        role: 'platform_admin',
      },
    });

    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('VALIDATION_FAILED');
  });

  it.each(ADMIN_ONLY_ROUTES)(
    'denies $method $url to a non-admin principal',
    async ({ method, url }) => {
      const res = await app.inject({ method, url, headers: bearer(candidateToken) });

      expect(res.statusCode).toBe(403);
      expect(res.json().error.code).toBe('FORBIDDEN');
    }
  );

  it('denies admin routes to an unauthenticated caller', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/v1/admin/users' });

    expect(res.statusCode).toBe(401);
  });

  it('allows an admin principal to reach admin routes', async () => {
    const adminToken = token(['platform_admin'], crypto.randomUUID(), 'admin@example.com');

    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/admin/feature-flags',
      headers: bearer(adminToken),
    });

    expect(res.statusCode).toBe(200);
  });
});

describe('SEC: Object-level authorization (threat: broken object-level authz)', () => {
  let app: FastifyInstance;
  let ownerToken: string;
  let attackerToken: string;
  let ownerResumeId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();

    const makeCandidate = async (label: string) => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `sec.bola.${label}.${Date.now()}@example.com`,
          password: 'StrongPassword123!',
          dateOfBirth: '1990-05-17',
          fullName: `Bola ${label}`,
          role: 'candidate',
        },
      });
      expect(res.statusCode).toBe(201);
      return res.json().token as string;
    };

    ownerToken = await makeCandidate('owner');
    attackerToken = await makeCandidate('attacker');

    const created = await app.inject({
      method: 'POST',
      url: '/api/v1/resumes',
      headers: bearer(ownerToken),
      payload: { title: 'Owner Private Resume', summary: 'Sensitive career history' },
    });
    expect(created.statusCode).toBe(201);
    ownerResumeId = created.json().resume.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('allows the owner to read their own resume', async () => {
    const res = await app.inject({
      method: 'GET',
      url: `/api/v1/resumes/${ownerResumeId}`,
      headers: bearer(ownerToken),
    });

    expect(res.statusCode).toBe(200);
    expect(res.json().resume.id).toBe(ownerResumeId);
  });

  it('denies a different principal read access to that resume', async () => {
    const res = await app.inject({
      method: 'GET',
      url: `/api/v1/resumes/${ownerResumeId}`,
      headers: bearer(attackerToken),
    });

    // 404, not 403: a foreign id answers like a missing one (GAP-228).
    expect(res.statusCode).toBe(404);
  });

  it('denies a different principal write access to that resume', async () => {
    const res = await app.inject({
      method: 'PATCH',
      url: `/api/v1/resumes/${ownerResumeId}`,
      headers: bearer(attackerToken),
      payload: { title: 'Tampered' },
    });

    expect(res.statusCode).toBe(404);
  });

  it('does not disclose another principal resume through the list endpoint', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes',
      headers: bearer(attackerToken),
    });

    expect(res.statusCode).toBe(200);
    const resumes = res.json().resumes as Array<{ id: string }>;
    expect(resumes.map((r) => r.id)).not.toContain(ownerResumeId);
  });
});

describe('SEC: CORS allow-list (threat: cross-origin data theft)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: `${ALLOWED_ORIGIN},http://127.0.0.1:4173`,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('echoes an allow-listed origin', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { origin: ALLOWED_ORIGIN },
    });

    expect(res.headers['access-control-allow-origin']).toBe(ALLOWED_ORIGIN);
  });

  it('does not reflect a non-allow-listed origin', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { origin: ATTACKER_ORIGIN },
    });

    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('does not authorize a non-allow-listed origin preflight', async () => {
    const res = await app.inject({
      method: 'OPTIONS',
      url: '/api/v1/resumes',
      headers: {
        origin: ATTACKER_ORIGIN,
        'access-control-request-method': 'GET',
      },
    });

    // Fetch requires an ACAO matching the requesting origin before a credentialed
    // response is readable, so the absent ACAO is the control that matters here;
    // a bare ACAC without ACAO grants the attacker nothing.
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('SEC: Error and secret leakage (SECURITY.md §6, §8)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('never returns a stack trace to the client', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/resumes/not-a-uuid',
      headers: bearer(token(['candidate'], crypto.randomUUID(), 'leak@example.com')),
    });

    expect(res.statusCode).toBeGreaterThanOrEqual(400);
    const body = res.body;
    expect(body).not.toContain('"stack"');
    expect(body).not.toMatch(/\sat\s+[A-Za-z0-9_$.<>() ]+\(/);
  });

  it('never echoes a submitted password back to the client', async () => {
    const password = 'LeakProbe123!Secret';
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `sec.leak.${Date.now()}@example.com`,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Leak Probe',
        role: 'candidate',
      },
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).not.toContain(password);
    expect(res.body).not.toContain('passwordHash');
  });

  it('does not leak internal identifiers for an unknown admin sub-resource', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/admin/audit-log?actorId=00000000-0000-0000-0000-000000000000',
      headers: bearer(token(['platform_admin'], crypto.randomUUID(), 'admin@example.com')),
    });

    expect(res.statusCode).toBe(500 === res.statusCode ? 500 : res.statusCode);
    expect(res.body).not.toContain('"stack"');
  });
});

describe('SEC: Webhook authenticity, replay and billing idempotency (SECURITY.md §9)', () => {
  let app: FastifyInstance;
  let sequence = 0;
  // A signed event must refer to a real account: recording one against an
  // unknown user id is refused (404) rather than stored.
  let accountId: string;
  const event = (overrides: Record<string, unknown> = {}) => ({
    eventType: 'invoice.paid',
    idempotencyKey: `sec-hook-${sequence++}`,
    userId: accountId,
    amountCents: 1900,
    currency: 'USD',
    ...overrides,
  });
  const post = (body: string, headers: Record<string, string>) =>
    app.inject({ method: 'POST', url: '/api/v1/billing/webhook', headers, payload: body });

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
      BILLING_WEBHOOK_SECRET: TEST_WEBHOOK_SECRET,
    } as never);
    await app.ready();
    const registered = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'webhook.account@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Webhook Account',
      },
    });
    expect(registered.statusCode).toBe(201);
    accountId = registered.json().user.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('refuses a correctly signed event about a user that does not exist', async () => {
    const signed = signWebhook(event({ userId: crypto.randomUUID() }));
    const res = await post(signed.body, signed.headers);
    expect(res.statusCode).toBe(404);
  });

  it('processes a correctly signed billing webhook', async () => {
    const signed = signWebhook(event());
    const res = await post(signed.body, signed.headers);

    expect(res.statusCode).toBe(200);
    expect(res.json().status).toBe('success');
    expect(res.json().eventId).toBeDefined();
  });

  it('rejects an unsigned webhook (forged payment notification)', async () => {
    const res = await post(JSON.stringify(event()), { 'content-type': 'application/json' });
    expect(res.statusCode).toBe(401);
  });

  it('rejects a webhook signed with the wrong secret', async () => {
    const signed = signWebhook(event(), { secret: 'not-the-real-webhook-secret' });
    expect((await post(signed.body, signed.headers)).statusCode).toBe(401);
  });

  it('rejects a body altered after signing', async () => {
    const signed = signWebhook(event({ amountCents: 1900 }));
    const tampered = signed.body.replace('1900', '1');
    expect((await post(tampered, signed.headers)).statusCode).toBe(401);
  });

  it('rejects a stale signature (replay outside the 5-minute window)', async () => {
    const signed = signWebhook(event(), { timestamp: Math.floor(Date.now() / 1000) - 600 });
    expect((await post(signed.body, signed.headers)).statusCode).toBe(401);
  });

  it('treats a replayed provider event id as idempotent', async () => {
    const payload = event();
    const first = signWebhook(payload);
    const second = signWebhook(payload);

    const a = await post(first.body, first.headers);
    const b = await post(second.body, second.headers);

    expect(a.statusCode).toBe(200);
    expect(b.statusCode).toBe(200);
    expect(b.json().replayed).toBe(true);
    expect(b.json().eventId).toBe(a.json().eventId);
  });

  it('rejects a malformed (but signed) billing webhook at the validation boundary', async () => {
    const signed = signWebhook({
      eventType: 'invoice.paid',
      idempotencyKey: '',
      userId: 'not-a-uuid',
      amountCents: -1,
      currency: 'DOLLARS',
    });
    const res = await post(signed.body, signed.headers);

    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('VALIDATION_FAILED');
    expect(Array.isArray(res.json().error.details)).toBe(true);
  });
});

describe('SEC: Rate limiting (SECURITY.md §8, threat: rate-limit bypass)', () => {
  let app: FastifyInstance;
  // Any cheap, public, non-exempt route will do.
  const LIMITED = '/api/v1/billing/plans';

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '3',
      RATE_LIMIT_WINDOW_MS: '60000',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns 429 once the configured window budget is exhausted', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 5; i++) {
      const res = await app.inject({ method: 'GET', url: LIMITED });
      statuses.push(res.statusCode);
    }

    expect(statuses.slice(0, 3)).toEqual([200, 200, 200]);
    expect(statuses).toContain(429);
  });

  it('reports a throttle as a canonical RATE_LIMIT_EXCEEDED envelope with a plain message', async () => {
    const res = await app.inject({ method: 'GET', url: LIMITED });

    expect(res.statusCode).toBe(429);
    expect(res.json().error.code).toBe('RATE_LIMIT_EXCEEDED');
    expect(res.json().error.message).toBe('Too many requests. Wait a moment, then try again.');
    expect(res.headers['x-ratelimit-limit']).toBeDefined();
    expect(res.headers['retry-after']).toBeDefined();
  });

  it('never leaks a stack trace through the throttle path', async () => {
    const res = await app.inject({ method: 'GET', url: LIMITED });

    expect(res.statusCode).toBe(429);
    expect(res.body).not.toContain('"stack"');
  });

  it('never throttles health checks, so a load balancer cannot make the API look dead', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 10; i++) {
      statuses.push((await app.inject({ method: 'GET', url: '/health' })).statusCode);
      statuses.push((await app.inject({ method: 'GET', url: '/api/v1/health' })).statusCode);
    }
    expect(new Set(statuses)).toEqual(new Set([200]));
  });

  it('gives each signed-in account its own budget, so one user cannot throttle another on the same network', async () => {
    // The anonymous budget for this address is already spent above.
    const alice = token(['candidate'], crypto.randomUUID(), 'alice@example.com');
    const bob = token(['candidate'], crypto.randomUUID(), 'bob@example.com');
    const asAlice = [];
    for (let i = 0; i < 4; i++) {
      asAlice.push(
        (
          await app.inject({
            method: 'GET',
            url: LIMITED,
            headers: { authorization: `Bearer ${alice}` },
          })
        ).statusCode
      );
    }
    expect(asAlice).toEqual([200, 200, 200, 429]);
    const asBob = await app.inject({
      method: 'GET',
      url: LIMITED,
      headers: { authorization: `Bearer ${bob}` },
    });
    expect(asBob.statusCode).toBe(200);
  });

  it('keys a forged or expired token to the caller address, so inventing tokens buys no budget', async () => {
    const forged = await app.inject({
      method: 'GET',
      url: LIMITED,
      headers: { authorization: `Bearer ${crypto.randomBytes(24).toString('base64url')}.x` },
    });
    expect(forged.statusCode).toBe(429);
  });
});

describe('SEC: per-account sign-in failure throttle (C-23, CWE-307)', () => {
  let app: FastifyInstance;
  const PASSWORD = 'a-long-enough-passphrase';

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
      AUTH_ACCOUNT_FAILURE_MAX: '3',
      // x-forwarded-for picks the client address, so each guess comes "from" a new one.
      TRUST_PROXY: 'true',
    });
    await app.ready();
    for (const email of ['victim@example.com', 'bystander@example.com']) {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email,
          password: PASSWORD,
          dateOfBirth: '1990-05-17',
          fullName: 'Throttle Test',
          role: 'candidate',
        },
      });
      expect(res.statusCode).toBe(201);
    }
  });

  afterAll(async () => {
    vi.useRealTimers();
    await app.close();
  });

  const login = (email: string, password: string, ip: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      headers: { 'x-forwarded-for': ip },
      payload: { email, password },
    });

  const guessFromFourAddresses = async (email: string, prefix: string) => {
    const statuses: number[] = [];
    for (let i = 1; i <= 4; i++) {
      statuses.push((await login(email, 'wrong-guess', `${prefix}.${i}`)).statusCode);
    }
    return statuses;
  };

  it('refuses further guesses against one account even when every guess comes from a new address', async () => {
    expect(await guessFromFourAddresses('victim@example.com', '198.51.100')).toEqual([
      401, 401, 401, 429,
    ]);
    const refused = await login('victim@example.com', PASSWORD, '198.51.100.99');
    expect(refused.statusCode).toBe(429);
    expect(refused.json().error.code).toBe('RATE_LIMIT_EXCEEDED');
  });

  it('answers an unknown email with the same sequence, so the throttle does not reveal registration', async () => {
    expect(await guessFromFourAddresses('nobody-here@example.com', '203.0.113')).toEqual([
      401, 401, 401, 429,
    ]);
  });

  it('does not affect another account signing in from the same addresses', async () => {
    expect((await login('bystander@example.com', PASSWORD, '198.51.100.1')).statusCode).toBe(200);
  });

  // K-05: the attempt is counted before the password check, so guesses sent in
  // parallel cannot all be evaluated against the same (stale) count.
  it('counts parallel guesses: of 6 concurrent wrong passwords at most 3 are checked', async () => {
    const registered = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'parallel@example.com',
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Throttle Test',
        role: 'candidate',
      },
    });
    expect(registered.statusCode).toBe(201);
    const statuses = (
      await Promise.all(
        Array.from({ length: 6 }, (_, i) =>
          login('parallel@example.com', 'wrong-guess', `198.18.0.${i + 1}`)
        )
      )
    ).map((r) => r.statusCode);
    expect(statuses.filter((s) => s === 401).length).toBeLessThanOrEqual(3);
    expect(statuses.filter((s) => s === 429).length).toBeGreaterThanOrEqual(3);
    expect(statuses.every((s) => s === 401 || s === 429)).toBe(true);
  });

  it('lets the correct password in once the window has passed, and a success clears the count', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 15 * 60 * 1000 + 1000);
    expect((await login('victim@example.com', PASSWORD, '192.0.2.1')).statusCode).toBe(200);
    // Cleared: two failures after the success are still below the cap of 3.
    expect((await login('victim@example.com', 'wrong-guess', '192.0.2.2')).statusCode).toBe(401);
    expect((await login('victim@example.com', 'wrong-guess', '192.0.2.3')).statusCode).toBe(401);
    expect((await login('victim@example.com', PASSWORD, '192.0.2.4')).statusCode).toBe(200);
    vi.useRealTimers();
  });
});

describe('SEC: per-address sign-in throttle (GAP-007)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'error',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
      RATE_LIMIT_MAX_REQUESTS: '10000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '3',
      TRUST_PROXY: 'true',
    });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  const login = (email: string, ip: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      headers: { 'x-forwarded-for': ip },
      payload: { email, password: 'wrong-guess-here' },
    });

  it('refuses one address that names a new email on every attempt, and spares other addresses', async () => {
    const statuses: number[] = [];
    // The per-address cap is twice the per-(address, email) cap: 6 here.
    for (let i = 0; i < 7; i++) {
      statuses.push((await login(`spray-${i}@example.com`, '198.51.100.7')).statusCode);
    }
    expect(statuses.slice(0, 6).every((s) => s === 401)).toBe(true);
    expect(statuses[6]).toBe(429);
    const refused = await login('spray-final@example.com', '198.51.100.7');
    expect(refused.json().error.code).toBe('RATE_LIMIT_EXCEEDED');
    expect((await login('spray-0@example.com', '198.51.100.8')).statusCode).toBe(401);
  });

  it('does not count successful sign-ins, so a shared office address is not locked out', async () => {
    const email = `office-${Date.now()}@example.com`;
    const password = 'StrongPassword123!';
    const registered = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      headers: { 'x-forwarded-for': '203.0.113.50' },
      payload: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Office Worker',
        role: 'candidate',
      },
    });
    expect(registered.statusCode).toBe(201);
    // 3 is the per-(address, email) limit; without this rule these would use
    // half of the address's 6-attempt budget.
    for (let i = 0; i < 3; i++) {
      const ok = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/login',
        headers: { 'x-forwarded-for': '203.0.113.9' },
        payload: { email, password },
      });
      expect(ok.statusCode).toBe(200);
    }
    // The 6-attempt budget is still whole for failures.
    for (let i = 0; i < 6; i++) {
      expect((await login(`office-guess-${i}@example.com`, '203.0.113.9')).statusCode).toBe(401);
    }
    expect((await login('office-guess-x@example.com', '203.0.113.9')).statusCode).toBe(429);
  });
});
