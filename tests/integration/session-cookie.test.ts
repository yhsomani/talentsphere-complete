import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import {
  cookieCsrfProblem,
  mayReturnTokenInBody,
  readCookie,
  sessionTokenOf,
} from '../../apps/api/src/session-cookie.js';

// Session cookie (ADR-019): an httpOnly cookie carries the session for the
// web app; Bearer still works; cookie-only writes need the CSRF header and an
// allowed Origin.
describe('Session cookie (ADR-019)', () => {
  let app: FastifyInstance;
  let cookie: string;
  let bearer: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
      CORS_ALLOWED_ORIGINS: 'http://localhost:5173',
    });
    await app.ready();
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'cookie.candidate@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Cookie Candidate',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    bearer = JSON.parse(res.body).token;
    const setCookie = String(res.headers['set-cookie']);
    expect(setCookie).toMatch(
      /^ts_session=[^;]+; Path=\/api; HttpOnly; SameSite=Lax; Max-Age=86400$/
    );
    // Not Secure outside deployed environments, so it works on http://localhost.
    expect(setCookie).not.toContain('Secure');
    cookie = setCookie.split(';')[0];
  });

  afterAll(async () => {
    await app.close();
  });

  it('signs in from the cookie alone for reads', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { cookie },
    });
    expect(res.statusCode).toBe(200);
  });

  it('refuses a cookie-only write without the CSRF header', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/sign-out-others',
      headers: { cookie },
    });
    expect(res.statusCode).toBe(403);
    expect(JSON.parse(res.body).error.message).toContain('X-TalentSphere-CSRF');
  });

  it('refuses a cookie-only write from another origin, even with the header', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/sign-out-others',
      headers: { cookie, 'x-talentsphere-csrf': '1', origin: 'https://evil.example' },
    });
    expect(res.statusCode).toBe(403);
  });

  it('accepts a cookie write with the header from an allowed origin, and renews the cookie', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/sign-out-others',
      headers: { cookie, 'x-talentsphere-csrf': '1', origin: 'http://localhost:5173' },
    });
    expect(res.statusCode).toBe(200);
    const renewed = String(res.headers['set-cookie']).split(';')[0];
    expect(renewed).toMatch(/^ts_session=.+/);
    expect(renewed).not.toBe(cookie);
    // The old cookie was ended with every other session.
    const old = await app.inject({
      method: 'GET',
      url: '/api/v1/auth/session',
      headers: { cookie },
    });
    expect(old.statusCode).toBe(401);
    cookie = renewed;
    // A browser call (Origin set) gets the cookie only (ADR-035); the cookie
    // value is the session token.
    expect(JSON.parse(res.body)).not.toHaveProperty('token');
    bearer = decodeURIComponent(renewed.slice('ts_session='.length));
  });

  it('still accepts the Bearer header, with no CSRF header needed', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/sign-out',
      headers: { authorization: `Bearer ${bearer}` },
    });
    expect(res.statusCode).toBe(200);
    expect(String(res.headers['set-cookie'])).toContain(
      'ts_session=; Path=/api; HttpOnly; SameSite=Lax; Max-Age=0'
    );
  });

  it('does not block sign-in for a browser holding a stale cookie', async () => {
    // A cookie whose session ended (another device signed out) is still sent
    // with the login form, which carries no CSRF header.
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      headers: { cookie: 'ts_session=ended.session-token' },
      payload: { email: 'cookie.candidate@example.com', password: 'Password123!Secure' },
    });
    expect(res.statusCode).toBe(200);
    expect(String(res.headers['set-cookie'])).toMatch(/^ts_session=/);
  });

  // ADR-035 (GAP-002): a browser gets the httpOnly cookie only; the token stays
  // out of the response body, where page script could read it.
  it.each([
    ['the CSRF header the web app sends', { 'x-talentsphere-csrf': '1' }],
    ['an Origin header', { origin: 'http://localhost:5173' }],
  ])('keeps the token out of a browser sign-in body (%s)', async (_label, headers) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      headers,
      payload: { email: 'cookie.candidate@example.com', password: 'Password123!Secure' },
    });
    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body).not.toHaveProperty('token');
    expect(body.user.email).toBe('cookie.candidate@example.com');
    expect(String(res.headers['set-cookie'])).toMatch(/^ts_session=[^;]+; Path=\/api; HttpOnly/);
  });

  it('returns the token to a Node script that signs in with the built-in fetch', async () => {
    const address = await app.listen({ port: 0, host: '127.0.0.1' });
    const res = await fetch(`${address}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        email: 'cookie.candidate@example.com',
        password: 'Password123!Secure',
      }),
    });
    expect(res.status).toBe(200);
    expect(typeof (await res.json()).token).toBe('string');
  });

  it('keeps the token out of a browser registration body', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      headers: { 'x-talentsphere-csrf': '1', origin: 'http://localhost:5173' },
      payload: {
        email: 'cookie.browser@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Browser Candidate',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    expect(JSON.parse(res.body)).not.toHaveProperty('token');
    expect(String(res.headers['set-cookie'])).toMatch(/^ts_session=/);
  });

  it('still returns the token to an API client that sends no browser headers', () => {
    expect(mayReturnTokenInBody({})).toBe(true);
    expect(mayReturnTokenInBody({ authorization: 'Bearer x' })).toBe(true);
    // Node's built-in fetch sends Sec-Fetch-Mode, so it must not count as a browser.
    expect(mayReturnTokenInBody({ 'sec-fetch-mode': 'cors' })).toBe(true);
    expect(mayReturnTokenInBody({ 'x-talentsphere-csrf': '1' })).toBe(false);
  });

  it('parses cookies and picks the Bearer header first', () => {
    expect(readCookie('a=1; ts_session=abc%2Edef; b=2', 'ts_session')).toBe('abc.def');
    expect(readCookie('ts_session=', 'ts_session')).toBeNull();
    expect(readCookie(undefined, 'ts_session')).toBeNull();
    expect(sessionTokenOf({ authorization: 'Bearer x', cookie: 'ts_session=y' })).toEqual({
      token: 'x',
      via: 'bearer',
    });
    expect(sessionTokenOf({ cookie: 'ts_session=y' })).toEqual({ token: 'y', via: 'cookie' });
    expect(cookieCsrfProblem('GET', {}, [])).toBeNull();
    expect(cookieCsrfProblem('POST', { 'x-talentsphere-csrf': '1' }, [])).toBeNull();
  });
});
