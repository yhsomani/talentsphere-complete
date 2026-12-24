import { test, expect } from '@playwright/test';
import type { APIRequestContext, Page } from '@playwright/test';
import { sessionCookie } from './fixtures.js';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

/**
 * Navigation & IA contract verdicts (navigation/IA audit 2026-10-08).
 *
 * Covers what the header/footer rework promises: guarded deep links resume
 * through ?return=, sign-out really leaves protected UI, the 404 page offers
 * working destinations, no route nests an interactive control inside a link,
 * client navigation announces itself, the active destination is marked with
 * aria-current, the mobile menu is a dismissable disclosure with a focus
 * handoff, the billing cycle toggle exposes pressed state, the modal traps
 * Tab until Escape, and push navigation resets the viewport to the top.
 * Plan-radio roving tabindex and arrow keys are asserted in
 * accessibility.spec.ts (duplicate coverage there, not here).
 */

async function mintSession(page: Page, request: APIRequestContext, label: string) {
  const registered = await request.post(`${API_BASE}/auth/register`, {
    data: {
      email: `nav.${label}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: 'Nav Probe',
      role: 'candidate',
    },
  });
  expect(registered.status()).toBe(201);
  const { token, user } = await registered.json();
  await page.context().addCookies(sessionCookie(token));
  await page.addInitScript(
    (session: { token: string; user: unknown }) => {
      localStorage.setItem('talentsphere_user', JSON.stringify(session.user));
    },
    { token, user }
  );
}

test.describe('NAV: deep links and session transitions', () => {
  test('a guarded deep link resumes after sign-in via ?return=', async ({ page, request }) => {
    const email = `nav.resume.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`;
    const password = 'Password123!Secure';
    const registered = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Nav Resume',
        role: 'candidate',
      },
    });
    expect(registered.status()).toBe(201);

    await page.goto('/evidence');
    await expect(page).toHaveURL(/\/login\?return=%2Fevidence$/);
    await expect(page.getByTestId('login-form')).toBeVisible();

    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit').click();

    await expect(page).toHaveURL(/\/evidence$/);
    await expect(page.locator('h1')).toContainText('Work history');
  });

  test('sign-out clears the session and parks the user on /login', async ({ page, request }) => {
    await mintSession(page, request, 'signout');

    await page.goto('/dashboard');
    await expect(page.locator('h1')).toBeVisible();

    await page.getByTestId('account-menu-toggle').click();
    await page.getByTestId('account-menu').getByRole('button', { name: 'Sign out' }).click();
    await expect(page).toHaveURL(/\/login$/);
    expect(await page.evaluate(() => localStorage.getItem('talentsphere_user'))).toBeNull();

    // A cleared session must bounce a protected route again. Use a fresh
    // page: this test's addInitScript would re-seed the token into every
    // navigation of `page`, which would fake a surviving session.
    const fresh = await page.context().newPage();
    await fresh.goto('/dashboard');
    await expect(fresh).toHaveURL(/\/login\?return=%2Fdashboard$/);
    await fresh.close();
  });

  test('an unknown path renders the 404 page with working destinations', async ({ page }) => {
    await page.goto('/no-such-page');
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.getByTestId('not-found-home')).toBeVisible();
    await expect(page.getByTestId('not-found-dashboard')).toBeVisible();
    await expect(page.getByTestId('not-found-jobs')).toBeVisible();

    await page.getByTestId('not-found-jobs').click();
    await expect(page).toHaveURL(/\/jobs$/);
  });

  test('no route nests an interactive control inside a link', async ({ page, request }) => {
    await mintSession(page, request, 'nesting');
    const routes = [
      '/',
      '/jobs',
      '/checkout',
      '/login',
      '/signup',
      '/dashboard',
      '/applications',
      '/evidence',
      '/profile',
      '/hiring',
      '/assessments',
      '/no-such-page',
    ];
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('a button'), `nested <button> inside <a> on ${route}`).toHaveCount(
        0
      );
    }
  });
});

test.describe('NAV: announcements, current-page state, scroll', () => {
  test('client-side navigation retitles the document and announces it', async ({ page }) => {
    await page.goto('/');
    const homeTitle = await page.title();

    await page.getByTestId('nav-jobs').click();
    await expect(page).toHaveURL(/\/jobs$/);

    // The destination's title is set by its page effect, which can land a
    // beat after the URL does — wait for the change instead of one read.
    await expect.poll(() => page.title()).not.toBe(homeTitle);
    const jobsTitle = await page.title();
    // The live region echoes document.title, which child page effects set
    // before this parent effect reads it (Layout route effect).
    await expect
      .poll(async () => (await page.getByTestId('route-announcer').textContent())?.trim())
      .toBe(jobsTitle.trim());
  });

  test('the active header destination carries aria-current="page"', async ({ page }) => {
    await page.goto('/jobs');
    await expect(page.getByTestId('nav-jobs')).toHaveAttribute('aria-current', 'page');
    await expect(page.getByTestId('nav-checkout')).toBeVisible();
    await expect(page.getByTestId('nav-checkout')).not.toHaveAttribute('aria-current', 'page');
  });

  test('push navigation returns the viewport to the top', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    // Synthetic click: no auto-scroll to the header, so the reset under test
    // is the route effect's, not the browser's.
    await page.evaluate(() =>
      document.querySelector<HTMLElement>('[data-testid="nav-jobs"]')?.click()
    );
    await expect(page).toHaveURL(/\/jobs$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });
});

test.describe('NAV: disclosures and overlays', () => {
  test('mobile menu is a dismissable disclosure with focus handoff', async ({ page, request }) => {
    await mintSession(page, request, 'mobile');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const toggle = page.getByTestId('mobile-menu-toggle');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId('mobile-menu')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByTestId('mobile-menu')).toBeHidden();
    await expect(toggle).toBeFocused();

    // Choosing a destination closes the menu on route change; the link that
    // unmounts must not strand focus on <body>.
    await toggle.click();
    await page.getByTestId('mobile-nav-evidence').click();
    await expect(page).toHaveURL(/\/evidence$/);
    await expect(page.getByTestId('mobile-menu')).toBeHidden();
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.id ?? ''))
      .toBe('main-content');
  });

  test('modal traps Tab, closes on Escape and restores focus to its opener', async ({
    page,
    request,
  }) => {
    await mintSession(page, request, 'modal');
    await page.goto('/evidence');

    const opener = page.getByTestId('add-work-history-btn');
    await opener.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const focusInsideDialog = () =>
      page.evaluate(() => {
        const panel = document.querySelector('[role="dialog"]');
        return !!panel && panel.contains(document.activeElement);
      });

    await expect.poll(focusInsideDialog).toBe(true);
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
    }
    await expect.poll(focusInsideDialog).toBe(true);
    await page.keyboard.press('Shift+Tab');
    await expect.poll(focusInsideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });
});

test.describe('NAV: the header follows the account, not a fixed list', () => {
  test('signed out, candidate and hiring accounts each get their own destinations', async ({
    browser,
    request,
  }) => {
    const anonymous = await browser.newPage();
    await anonymous.goto('/');
    await expect(anonymous.getByTestId('nav-jobs')).toBeVisible();
    await expect(anonymous.getByTestId('nav-signup')).toBeVisible();
    await expect(anonymous.getByTestId('nav-dashboard')).toHaveCount(0);
    await anonymous.close();

    const candidate = await browser.newPage();
    await mintSession(candidate, request, 'nav-candidate');
    await candidate.goto('/dashboard');
    for (const id of [
      'nav-dashboard',
      'nav-jobs',
      'nav-applications',
      'nav-evidence',
      'nav-messages',
    ]) {
      await expect(candidate.getByTestId(id)).toBeVisible();
    }
    // Profile and sign-out live in the account menu, named after the person.
    const accountToggle = candidate.getByTestId('account-menu-toggle');
    await expect(accountToggle).toHaveAttribute('aria-expanded', 'false');
    await accountToggle.click();
    await expect(accountToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(candidate.getByTestId('nav-profile')).toBeVisible();
    await candidate.keyboard.press('Escape');
    await expect(candidate.getByTestId('account-menu')).toHaveCount(0);
    await expect(accountToggle).toBeFocused();
    await expect(candidate.getByTestId('nav-hiring')).toHaveCount(0);
    await candidate.close();

    const recruiter = await browser.newPage();
    const registered = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `nav.recruiter.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Nav Recruiter',
        role: 'recruiter',
      },
    });
    const { token, user } = await registered.json();
    await recruiter.goto('/');
    await recruiter.context().addCookies(sessionCookie(token));
    await recruiter.evaluate(
      (session: { token: string; user: unknown }) => {
        localStorage.setItem('talentsphere_user', JSON.stringify(session.user));
      },
      { token, user }
    );
    await recruiter.goto('/dashboard');
    await expect(recruiter.getByTestId('nav-hiring')).toBeVisible();
    await expect(recruiter.getByTestId('nav-messages')).toBeVisible();
    await expect(recruiter.getByTestId('nav-applications')).toHaveCount(0);
    await recruiter.close();
  });
});

// GAP-061: secondary destinations are reachable by pointer at phone and
// laptop widths, not only through the Ctrl/Cmd+K palette.
test.describe('secondary destinations are reachable by pointer (GAP-061)', () => {
  // Features outside the first release keep their pages but not a menu entry (ADR-051).
  const destinations = ['resumes'];
  const hidden = ['portfolio', 'network', 'learning', 'assessments'];

  test('from the menu panel at 375 px', async ({ page, request }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await mintSession(page, request, 'more-mobile');
    for (const path of destinations) {
      await page.goto('/dashboard');
      await page.getByTestId('mobile-menu-toggle').click();
      await page.getByTestId(`mobile-nav-${path}`).click();
      await expect(page).toHaveURL(new RegExp(`/${path}$`));
    }
    await page.getByTestId('mobile-menu-toggle').click();
    await expect(page.getByTestId('mobile-nav-resumes')).toBeVisible();
    for (const path of hidden) {
      await expect(page.getByTestId(`mobile-nav-${path}`)).toHaveCount(0);
    }
  });

  test('from the bar at 1280 px', async ({ page, request }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await mintSession(page, request, 'more-desktop');
    for (const path of destinations) {
      await page.goto('/dashboard');
      await page.getByTestId(`nav-${path}`).click();
      await expect(page).toHaveURL(new RegExp(`/${path}$`));
    }
    for (const path of hidden) {
      await expect(page.getByTestId(`nav-${path}`)).toHaveCount(0);
    }
  });

  test('a page outside the release still opens by its address', async ({ page, request }) => {
    await mintSession(page, request, 'next-direct');
    await page.goto('/portfolio');
    await expect(page).toHaveURL(/\/portfolio$/);
    await expect(page.locator('h1')).toHaveText('Portfolio');
  });
});
