/**
 * CSRF protection on every state-changing route (ADR-019, GAP-082).
 *
 * A browser attaches the httpOnly session cookie to a cross-site request, so
 * a cookie-authenticated unsafe request must carry `X-TalentSphere-CSRF: 1`
 * and, when the browser sends `Origin`, an allowed origin. session-cookie.test.ts
 * proves this on a few routes; this sweep proves it on every registered
 * POST, PUT, PATCH and DELETE route that needs a signed-in user, so a route
 * that reads the session some other way cannot slip through.
 *
 * A route "needs a signed-in user" when an anonymous call to it answers 401.
 * Public routes (sign-in, registration, webhooks) are not judged: the cookie
 * gives them nothing.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

const ALLOWED_ORIGIN = 'http://localhost:5173';
const FOREIGN_ORIGIN = 'https://attacker.example';
const SOME_UUID = '00000000-0000-4000-8000-000000000000';
// A path parameter. Fastify prints a segment shared by routes that name it
// differently as ":id|:jobId", which is one segment, not two.
const PARAM = /:[A-Za-z]+(?:\|:[A-Za-z]+)*/g;
const CSRF_REFUSALS = [
  'This request needs the X-TalentSphere-CSRF header.',
  'This request comes from a site that may not use your session.',
];

/** Every unsafe route as "METHOD /full/path", rebuilt from Fastify's printed route tree. */
function unsafeRoutes(app: FastifyInstance): string[] {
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
      if (/^(POST|PUT|PATCH|DELETE)$/.test(method)) routes.push(`${method} ${full}`);
    }
  }
  return routes;
}

const csrfRefusal = (statusCode: number, body: string): boolean =>
  statusCode === 403 && CSRF_REFUSALS.some((message) => body.includes(message));

describe('CSRF protection on every state-changing route (ADR-019, GAP-082)', () => {
  let app: FastifyInstance;
  let cookie = '';
  let users = 0;

  /** A fresh candidate's session cookie. */
  async function newCookie(): Promise<string> {
    users += 1;
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `csrf-sweep-${users}@example.com`,
        password: 'Password123!',
        fullName: `Csrf sweep ${users}`,
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    return String(res.headers['set-cookie']).split(';')[0];
  }

  /** The cookie, replaced when the last request ended its session (sign-out, erasure). */
  async function liveCookie(): Promise<string> {
    const session = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { cookie },
    });
    if (session.statusCode !== 200) cookie = await newCookie();
    return cookie;
  }

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '1000000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000000',
      CORS_ALLOWED_ORIGINS: ALLOWED_ORIGIN,
    } as never);
    await app.ready();
    cookie = await newCookie();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('refuses forged cookie requests and accepts genuine ones on every route that needs a session', async () => {
    const unprotected: string[] = [];
    const blockedWhenGenuine: string[] = [];
    let judged = 0;

    for (const key of unsafeRoutes(app)) {
      const [method, path] = key.split(' ');
      const url = path.replace(PARAM, SOME_UUID);
      const body = method === 'DELETE' ? undefined : '{}';
      const json = body !== undefined ? { 'content-type': 'application/json' } : {};
      const call = async (headers: Record<string, string>) =>
        app.inject({
          method: method as 'POST',
          url,
          headers: { ...json, ...headers },
          payload: body,
        });

      const anonymous = await call({});
      if (anonymous.statusCode !== 401) continue;
      judged += 1;

      // A cross-site form or fetch: the cookie, no CSRF header.
      const noHeader = await call({ cookie: await liveCookie() });
      if (!csrfRefusal(noHeader.statusCode, noHeader.body)) {
        unprotected.push(`${key} without the header: ${noHeader.statusCode}`);
      }
      // A cross-site script that adds the header: the browser still sends its Origin.
      const foreign = await call({
        cookie: await liveCookie(),
        'x-talentsphere-csrf': '1',
        origin: FOREIGN_ORIGIN,
      });
      if (!csrfRefusal(foreign.statusCode, foreign.body)) {
        unprotected.push(`${key} from ${FOREIGN_ORIGIN}: ${foreign.statusCode}`);
      }
      // The web app itself: header and allowed origin pass the CSRF check.
      const genuine = await call({
        cookie: await liveCookie(),
        'x-talentsphere-csrf': '1',
        origin: ALLOWED_ORIGIN,
      });
      if (csrfRefusal(genuine.statusCode, genuine.body) || genuine.statusCode === 401) {
        blockedWhenGenuine.push(`${key}: ${genuine.statusCode}`);
      }
    }

    expect(unprotected).toEqual([]);
    expect(blockedWhenGenuine).toEqual([]);
    // About 146 routes need a session today; a parser or setup failure would shrink this.
    expect(judged).toBeGreaterThan(120);
  }, 120_000);
});
