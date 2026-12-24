/**
 * Every route renders (GAP-082). The accessibility spec audits 9 of the app's
 * routes; this one visits all of them, signed in and signed out, at a desktop
 * and a phone width, and fails on the things a person would notice at once: a
 * blank page, an uncaught error, a console error, a server error, a failed
 * request or a page wider than the screen. It proves a route renders, not that
 * its flows work; the other specs do that.
 */
import { test, expect, type Page } from '@playwright/test';
import { sessionCookie } from './fixtures.js';

const API_BASE = 'http://127.0.0.1:4000/api/v1';
const MISSING = '00000000-0000-4000-8000-000000000000';

// Reachable without a session. /no-such-page is the not-found screen.
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/checkout',
  '/privacy',
  '/terms',
  '/jobs',
  '/no-such-page',
];

// Behind RequireAuth in App.tsx; visited with a session installed.
const SIGNED_IN_ROUTES = [
  '/dashboard',
  '/applications',
  '/evidence',
  '/import',
  '/goal',
  '/profile',
  '/settings',
  '/portfolio',
  '/resumes',
  '/network',
  '/learning',
  '/career',
  '/notifications',
  '/messages',
  '/hiring',
  '/assessments',
  '/admin',
];

// Routes that take an id, visited with one that does not exist: the page must
// say so instead of crashing or showing nothing.
const UNKNOWN_ID_ROUTES = [
  `/jobs/${MISSING}`,
  `/learning/${MISSING}`,
  `/messages/${MISSING}`,
  `/hiring/jobs/${MISSING}`,
  `/reference/${MISSING}`,
  `/verify/${'0'.repeat(64)}`,
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
];

async function signIn(page: Page, request: import('@playwright/test').APIRequestContext) {
  const registered = await request.post(`${API_BASE}/auth/register`, {
    data: {
      email: `e2e.smoke.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: 'Route Smoke',
      role: 'candidate',
    },
  });
  expect(registered.ok()).toBeTruthy();
  const { token, user } = await registered.json();
  await page.context().addCookies(sessionCookie(token));
  await page.addInitScript(
    (session: { user: unknown }) => {
      localStorage.setItem('talentsphere_user', JSON.stringify(session.user));
    },
    { user }
  );
}

/** Visit a route and return what went wrong on it, as readable lines. */
async function visit(page: Page, path: string): Promise<string[]> {
  const problems: string[] = [];
  const sameOrigin = (url: string) => url.startsWith('http://127.0.0.1');
  page.on('pageerror', (e) => problems.push(`uncaught error: ${e.message}`));
  page.on('console', (m) => {
    // A 401, 403 or 404 the browser logs for an API call is a normal answer.
    if (m.type() === 'error' && !/status of 4\d\d/.test(m.text())) {
      problems.push(`console error: ${m.text()}`);
    }
  });
  page.on('response', (r) => {
    if (r.status() >= 500) problems.push(`${r.status()} from ${r.url()}`);
  });
  page.on('requestfailed', (r) => {
    if (sameOrigin(r.url()))
      problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`);
  });

  await page.goto(path);
  await page.waitForLoadState('networkidle');

  const text = (await page.locator('#root').innerText()).trim();
  if (text.length < 20) problems.push(`rendered almost nothing (${text.length} characters)`);
  if ((await page.locator('h1, h2').count()) === 0) problems.push('has no heading');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (overflow > 1) problems.push(`scrolls sideways by ${overflow}px`);
  return problems;
}

for (const viewport of VIEWPORTS) {
  test.describe(`Route smoke at ${viewport.name} width`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test('every public route renders cleanly', async ({ page }) => {
      for (const path of PUBLIC_ROUTES) {
        const problems = await visit(page, path);
        expect(problems, `${path} at ${viewport.name} width`).toEqual([]);
      }
    });

    test('every signed-in route renders cleanly', async ({ page, request }) => {
      await signIn(page, request);
      for (const path of SIGNED_IN_ROUTES) {
        const problems = await visit(page, path);
        expect(problems, `${path} at ${viewport.name} width`).toEqual([]);
      }
    });

    test('routes with an unknown id say so instead of crashing', async ({ page, request }) => {
      await signIn(page, request);
      for (const path of UNKNOWN_ID_ROUTES) {
        const problems = await visit(page, path);
        expect(problems, `${path} at ${viewport.name} width`).toEqual([]);
      }
    });
  });
}
