/**
 * Axe scan of the public and candidate routes (GAP-082). The other accessibility
 * specs check what this repo wrote by hand; axe adds its own rule set (ARIA use,
 * names, labels, landmarks, colour contrast, duplicate ids and more) against
 * WCAG 2.0, 2.1 and 2.2 level A and AA. Any violation fails the test, with the
 * rule, the help link and the selectors in the message.
 */
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { sessionCookie } from './fixtures.js';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

const ROUTES = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/privacy',
  '/terms',
  '/jobs',
  '/checkout',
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
  '/assessments',
];

test.beforeEach(async ({ page, request }) => {
  const registered = await request.post(`${API_BASE}/auth/register`, {
    data: {
      email: `e2e.axe.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`,
      password: 'Password123!Secure',
      fullName: 'Axe Probe',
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
});

for (const path of ROUTES) {
  test(`axe: ${path} has no WCAG 2.x A or AA violations`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const report = violations.map(
      (v) =>
        `${v.id} (${v.impact}): ${v.help}\n  ${v.helpUrl}\n` +
        v.nodes.map((n) => `  - ${n.target.join(' ')}`).join('\n')
    );
    expect(report, `${path}\n${report.join('\n')}`).toEqual([]);
  });
}
