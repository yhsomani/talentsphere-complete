/**
 * Axe scan of the public and candidate routes (GAP-082). The other accessibility
 * specs check what this repo wrote by hand; axe adds its own rule set (ARIA use,
 * names, labels, landmarks, colour contrast, duplicate ids and more) against
 * WCAG 2.0, 2.1 and 2.2 level A and AA. Any violation fails the test, with the
 * rule, the help link and the selectors in the message.
 */
import AxeBuilder from '@axe-core/playwright';
import { test, expect, type Page } from '@playwright/test';
import { ensureCourse } from './content.js';
import { publishJob, sessionCookie } from './fixtures.js';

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
  '/reports',
];

// Routes that render for a signed-out visitor. They get a second pass without a
// session, because the anonymous header and sign-in controls differ from the signed-in one.
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  // The form a valid emailed link opens; the token is never submitted here.
  '/reset-password#token=axe-probe',
  '/privacy',
  '/terms',
  '/jobs',
  '/checkout',
];

async function scan(page: Page, path: string, options: { openAccountMenu?: boolean } = {}) {
  await page.goto(path);
  await expect(page.locator('h1')).toHaveCount(1);
  // Data-backed routes render the h1 before their fetch settles; scan the loaded DOM.
  await page.waitForLoadState('networkidle');
  if (options.openAccountMenu) {
    // Axe skips what is not rendered, so open the menu to scan its panel too.
    await page.getByTestId('account-menu-toggle').click();
    await expect(page.locator('#account-menu-panel')).toBeVisible();
  }
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const report = violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help}\n  ${v.helpUrl}\n` +
      v.nodes.map((n) => `  - ${n.target.join(' ')}`).join('\n')
  );
  expect(report, `${path}\n${report.join('\n')}`).toEqual([]);
}

for (const path of PUBLIC_ROUTES) {
  test(`axe (signed out): ${path} has no WCAG 2.x A or AA violations`, async ({ page }) => {
    await scan(page, path);
  });
}

// Narrow enough that the data tables scroll sideways, which must work from the keyboard.
for (const path of ['/privacy', '/checkout']) {
  test(`axe (320px wide): ${path} has no WCAG 2.x A or AA violations`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await scan(page, path);
  });
}

test.describe('signed in', () => {
  test.beforeEach(async ({ page, request }) => {
    const registered = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `e2e.axe.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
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
      await scan(page, path);
    });
  }

  test('axe: the open account menu has no WCAG 2.x A or AA violations', async ({ page }) => {
    await scan(page, '/dashboard', { openAccountMenu: true });
  });

  // The detail pages are separate templates; they need a real job and course.
  test('axe: a job detail page has no WCAG 2.x A or AA violations', async ({ page, request }) => {
    const job = await publishJob(request);
    await scan(page, `/jobs/${job.jobId}`);
  });

  test('axe: a course detail page has no WCAG 2.x A or AA violations', async ({
    page,
    request,
  }) => {
    const course = await ensureCourse(request);
    await scan(page, `/learning/${course.id}`);
  });

  // 1024-1279px: the account name is visually hidden, but must still name the button.
  test('axe: /dashboard at 1100px keeps an accessible name on the account menu', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await scan(page, '/dashboard');
    await expect(page.getByTestId('account-menu-toggle')).toHaveAccessibleName(/\S/);
  });
});
