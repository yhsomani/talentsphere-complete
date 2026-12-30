/**
 * Accessibility verification suite (docs/quality/TESTING.md §3 "Accessibility").
 *
 * Runs against the real built app in Chromium — jsdom is not available in
 * this repo, and a11y claims are only worth anything when measured in a browser.
 *
 * Covered: semantics/landmarks, accessible names, form labelling, heading
 * order, keyboard reachability, skip link, focus order, reflow, reduced motion.
 */
import { test, expect } from '@playwright/test';
import { contrastFailures, routeFindings } from './a11y-helpers.js';
import { ensureCourse } from './content.js';
import { publishJob, registerAccount, sessionCookie, useSession } from './fixtures.js';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

const ROUTES = [
  { path: '/', name: 'Landing' },
  { path: '/dashboard', name: 'Dashboard' },
  { path: '/login', name: 'Login' },
  { path: '/checkout', name: 'Checkout' },
  { path: '/evidence', name: 'Evidence' },
  { path: '/assessments', name: 'Assessments' },
  { path: '/jobs', name: 'Jobs' },
  { path: '/privacy', name: 'Privacy' },
  { path: '/terms', name: 'Terms' },
  // GAP-082: the rest of the public and candidate routes.
  { path: '/signup', name: 'Sign up' },
  { path: '/forgot-password', name: 'Forgot password' },
  { path: '/reset-password', name: 'Reset password' },
  { path: '/applications', name: 'Applications' },
  { path: '/import', name: 'Import' },
  { path: '/goal', name: 'Goal' },
  { path: '/profile', name: 'Profile' },
  { path: '/settings', name: 'Settings' },
  { path: '/portfolio', name: 'Portfolio' },
  { path: '/resumes', name: 'Resumes' },
  { path: '/network', name: 'Network' },
  { path: '/learning', name: 'Learning' },
  { path: '/career', name: 'Career' },
  { path: '/notifications', name: 'Notifications' },
  { path: '/messages', name: 'Messages' },
  { path: '/reports', name: 'Reports and decisions' },
];

const INTERACTIVE = 'a[href], button, input, select, textarea, [role="button"], [role="link"]';
const IMAGES = 'img';

// /dashboard, /evidence and /assessments are auth-gated (App.tsx RequireAuth):
// without a session they bounce to /login, and every audit below would then
// silently measure the login screen instead of the route named in ROUTES.
// Register a throwaway user per test and install the session before the first
// navigation so the audited page is the page under test.
test.beforeEach(async ({ page, request }) => {
  const registered = await request.post(`${API_BASE}/auth/register`, {
    data: {
      email: `e2e.a11y.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.com`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: 'A11Y Probe',
      role: 'candidate',
    },
  });
  expect(registered.ok()).toBeTruthy();
  const { token, user } = await registered.json();
  await page.context().addCookies(sessionCookie(token));
  await page.addInitScript(
    (session: { token: string; user: unknown }) => {
      localStorage.setItem('talentsphere_user', JSON.stringify(session.user));
    },
    { token, user }
  );
});

test.describe('A11Y: Document semantics (WCAG 2.2 AA)', () => {
  test('every route declares a language and a descriptive title', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      const lang = await page.getAttribute('html', 'lang');
      expect(lang, `${route.path} must declare a document language`).toBeTruthy();

      const title = await page.title();
      expect(title.trim().length, `${route.path} must have a non-empty title`).toBeGreaterThan(0);
    }
  });

  test('every route exposes banner, main and contentinfo landmarks', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await expect(page.locator('header'), `${route.path} banner`).toHaveCount(1);
      await expect(page.locator('main'), `${route.path} main`).toHaveCount(1);
      await expect(page.locator('footer'), `${route.path} contentinfo`).toHaveCount(1);
      await expect(page.getByRole('navigation', { name: 'Main Navigation' })).toHaveCount(1);
    }
  });

  test('every route has exactly one h1', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      const h1s = page.locator('h1');
      await expect(h1s, `${route.path} must have exactly one h1`).toHaveCount(1);
      const text = (await h1s.first().innerText()).trim();
      expect(text.length, `${route.path} h1 must not be empty`).toBeGreaterThan(0);
    }
  });

  test('heading levels never skip a level', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      // Wait for the SPA (and any auth redirect) to settle before measuring.
      await expect(page.locator('h1')).toHaveCount(1);
      const levels = await page
        .locator('h1, h2, h3, h4, h5, h6')
        .evaluateAll((nodes) =>
          nodes
            .filter((n) => (n as HTMLElement).offsetParent !== null || n.tagName === 'H1')
            .map((n) => Number(n.tagName.slice(1)))
        );

      expect(levels[0], `${route.path} must start its outline at h1`).toBe(1);
      for (let i = 1; i < levels.length; i++) {
        const jump = levels[i] - levels[i - 1];
        expect(
          jump,
          `${route.path} jumps from h${levels[i - 1]} to h${levels[i]}`
        ).toBeLessThanOrEqual(1);
      }
    }
  });
});

test.describe('A11Y: Accessible names (WCAG 2.5.3 Label in Name / 4.1.2 Name, Role, Value)', () => {
  test('every interactive control has an accessible name', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await expect(page.locator('h1')).toHaveCount(1);
      const controls = page.locator(INTERACTIVE);
      const count = await controls.count();

      for (let i = 0; i < count; i++) {
        const control = controls.nth(i);
        if (!(await control.isVisible())) continue;
        const name = (await control.evaluate((el) => el.textContent ?? '')) ?? '';
        const aria = await control.getAttribute('aria-label');
        const labelledBy = await control.getAttribute('aria-labelledby');
        const title = await control.getAttribute('title');
        // Form controls are named via <label for> / wrapping <label>, not text.
        const namedByLabel = await control.evaluate((el) => {
          if (!el.matches('input, select, textarea')) return false;
          const id = el.getAttribute('id');
          if (id && document.querySelector(`label[for="${id}"]`)) return true;
          return el.closest('label') !== null;
        });
        const hasName =
          name.trim().length > 0 ||
          (aria?.trim().length ?? 0) > 0 ||
          (labelledBy?.trim().length ?? 0) > 0 ||
          (title?.trim().length ?? 0) > 0 ||
          namedByLabel;
        expect(hasName, `${route.path} control #${i} has no accessible name`).toBe(true);
      }
    }
  });

  test('every form input has a programmatic label', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await expect(page.locator('h1')).toHaveCount(1);
      const inputs = page.locator('input:not([type="hidden"]), select, textarea');
      const count = await inputs.count();

      for (let i = 0; i < count; i++) {
        const input = inputs.nth(i);
        if (!(await input.isVisible())) continue;

        const id = await input.getAttribute('id');
        const ariaLabel = await input.getAttribute('aria-label');
        const labelledBy = await input.getAttribute('aria-labelledby');
        const hasLabelElement =
          id !== null && (await page.locator(`label[for="${id}"]`).count()) > 0;
        const wrappedInLabel = await input.evaluate((el) => el.closest('label') !== null);
        const hasName =
          (ariaLabel?.trim().length ?? 0) > 0 ||
          (labelledBy?.trim().length ?? 0) > 0 ||
          hasLabelElement ||
          wrappedInLabel;

        expect(hasName, `${route.path} input #${i} has no programmatic label`).toBe(true);
      }
    }
  });

  test('every image carries an alt attribute', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await expect(page.locator('h1')).toHaveCount(1);
      const images = page.locator(IMAGES);
      const count = await images.count();

      for (let i = 0; i < count; i++) {
        const alt = await images.nth(i).getAttribute('alt');
        expect(alt, `${route.path} image #${i} is missing an alt attribute`).not.toBeNull();
      }
    }
  });

  test('no element uses a positive tabindex', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      const positive = await page
        .locator('[tabindex]')
        .evaluateAll((nodes) =>
          nodes.map((n) => Number((n as HTMLElement).getAttribute('tabindex'))).filter((v) => v > 0)
        );
      expect(positive, `${route.path} must not rely on positive tabindex`).toHaveLength(0);
    }
  });
});

test.describe('A11Y: Keyboard operation (WCAG 2.1.1 Keyboard / 2.4.1 Bypass Blocks)', () => {
  test('the skip link is revealed on focus and moves focus to main content', async ({ page }) => {
    await page.goto('/');

    const skipLink = page.locator('a[href="#main-content"]');
    // Before the app has rendered there is nothing for Tab to reach.
    await skipLink.waitFor({ state: 'attached' });
    await page.keyboard.press('Tab');

    await expect(skipLink).toBeFocused();
    // A skip link that is never revealed is not a bypass mechanism.
    const box = await skipLink.boundingBox();
    expect(box, 'skip link must be visibly positioned once focused').not.toBeNull();
    expect(box!.x, 'skip link must be on-screen once focused').toBeGreaterThanOrEqual(0);
    expect(box!.y, 'skip link must be on-screen once focused').toBeGreaterThanOrEqual(0);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.locator('main#main-content')).toBeFocused();
  });

  test('primary navigation is reachable by keyboard alone', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('nav-jobs').waitFor();

    const reached: string[] = [];
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      const testid = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      if (testid) reached.push(testid);
      if (reached.includes('nav-jobs')) break;
    }

    expect(reached, 'tab order must reach the Opportunities nav link').toContain('nav-jobs');
  });

  test('every interactive control on the login form is operable by keyboard', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('h1')).toHaveCount(1);

    // NOTE: `${INTERACTIVE}:visible` would bind :visible only to the last
    // selector branch, letting the (correctly) display:none mobile menu
    // button through as an unfocusable "control". Filter visibility across
    // every branch instead: WCAG keyboard operability applies to controls a
    // user can actually see.
    const focusable = page.locator(INTERACTIVE).filter({ visible: true });
    const count = await focusable.count();
    expect(count, 'login page must expose interactive controls').toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await focusable.nth(i).focus();
      const isFocused = await focusable.nth(i).evaluate((el) => el === document.activeElement);
      expect(isFocused, `login control #${i} must be focusable`).toBe(true);
    }
  });

  // A button that goes `disabled` while its request runs makes the browser drop
  // focus to <body>, and nothing gives it back: after a failed sign-in a keyboard
  // user has to Tab through the whole page again. The shared Button now marks the
  // loading state with aria-disabled and ignores clicks, so focus stays put.
  test('focus stays on the submit button while a request runs and after it fails', async ({
    page,
  }) => {
    await page.goto('/login');
    await page.getByLabel(/email/i).fill('nobody@example.com');
    await page.getByLabel(/password/i).fill('wrong-password-1');
    const submit = page.getByRole('button', { name: /^sign in$/i });
    await submit.focus();
    await page.keyboard.press('Enter');

    await expect(
      page.getByRole('alert').filter({ hasText: /invalid email or password/i })
    ).toBeVisible();
    await expect(submit).toBeFocused();
  });

  test('focused controls render a visible focus indicator', async ({ page }) => {
    await page.goto('/');

    const outline = await page.getByTestId('nav-dashboard').evaluate((el) => {
      el.focus();
      const style = window.getComputedStyle(el);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
    });

    const hasOutline = outline.outlineStyle !== 'none' && parseFloat(outline.outlineWidth) > 0;
    expect(hasOutline, 'focused navigation must show a visible focus ring').toBe(true);
  });

  // Forced-colors mode (Windows High Contrast) removes box-shadow and author
  // border colours, so a ring drawn with box-shadow alone disappears. Buttons
  // and fields set `outline: none` inline and draw their ring with a shadow;
  // without a forced-colors outline their keyboard focus is invisible there.
  test('form controls keep a visible focus indicator in forced-colors mode', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto('/jobs');
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);

    const controls = [
      ['search field', page.locator('#jobs-search')],
      ['select', page.locator('#jobs-work-mode')],
      ['button or link', page.getByTestId('nav-jobs')],
    ] as const;
    for (const [name, control] of controls) {
      await control.focus();
      const outline = await control.evaluate((el) => {
        const style = window.getComputedStyle(el);
        return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
      });
      expect(
        outline.style !== 'none' && outline.width >= 2,
        `the focused ${name} needs an outline of at least 2px in forced-colors mode`
      ).toBe(true);
    }

    await page.goto('/login');
    for (const control of [
      page.locator('input[type="email"]'),
      page.locator('button[type="submit"]'),
    ]) {
      await control.focus();
      const style = await control.evaluate((el) => window.getComputedStyle(el).outlineStyle);
      expect(style, 'a focused login control needs an outline in forced-colors mode').not.toBe(
        'none'
      );
    }
  });
});

test.describe('A11Y: Text contrast (WCAG 1.4.3 Contrast Minimum)', () => {
  test('visible text meets 4.5:1, or 3:1 when large', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      await expect(page.locator('h1')).toHaveCount(1);
      await page.waitForLoadState('networkidle');
      const failures = await contrastFailures(page);
      expect(failures, `${route.path} has text below the contrast minimum`).toEqual([]);
    }
  });
});

test.describe('A11Y: Detail pages', () => {
  // ROUTES holds fixed paths; these templates need a real record to render.
  test('a job and a course pass the per-route checks', async ({ page, request }) => {
    const job = await publishJob(request);
    const course = await ensureCourse(request);
    const findings: string[] = [];
    const courseRes = await request.get(`${API_BASE}/courses/${course.id}`);
    expect(courseRes.ok()).toBeTruthy();
    const courseTitle = (await courseRes.json()).course.title as string;
    for (const [path, mustShow] of [
      [`/jobs/${job.jobId}`, job.title],
      [`/learning/${course.id}`, courseTitle],
    ]) {
      findings.push(...(await routeFindings(page, path!, mustShow)));
    }
    expect(findings).toEqual([]);
  });
});

test.describe('A11Y: Reflow and motion preferences (WCAG 1.4.10 / 2.3.3)', () => {
  test('no route requires horizontal scrolling at a 320px viewport', async ({ page }) => {
    for (const route of ROUTES) {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(route.path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(
        overflow,
        `${route.path} overflows horizontally by ${overflow}px at 320px wide`
      ).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  // The page hides sideways scrolling, so text that runs past the right edge is
  // clipped and cannot be reached; scrollWidth stays within the viewport and the
  // test above cannot see it. A name, company or URL with no spaces is the
  // trigger, so seed one and measure where each element actually ends.
  test('long unbroken names stay inside the viewport at 360px', async ({ page, request }) => {
    const unbroken = 'Averyveryveryveryveryveryverylongunbrokencompanynamewithoutanyspaces'; // 67 characters
    const recruiter = await registerAccount(request, 'long.rec', 'recruiter', `Rita ${unbroken}`);
    const auth = { authorization: `Bearer ${recruiter.token}` };
    const org = await request.post(`${API_BASE}/organizations`, {
      headers: auth,
      data: { name: unbroken, slug: `long-${Date.now()}` },
    });
    expect(org.status(), 'create organization').toBe(201);
    const job = await request.post(`${API_BASE}/jobs`, {
      headers: auth,
      data: {
        orgId: (await org.json()).organization.id,
        title: 'Senior Principal Staff Distributed Systems Reliability Engineer',
        description: 'Own the platform.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
        workMode: 'remote',
        jobType: 'full_time',
      },
    });
    const jobId = (await job.json()).job.id;
    await request.patch(`${API_BASE}/jobs/${jobId}/status`, {
      headers: auth,
      data: { status: 'published' },
    });
    const candidate = await registerAccount(request, 'long.cand', 'candidate', `Asha ${unbroken}`);
    const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
      headers: { authorization: `Bearer ${candidate.token}` },
      data: { coverLetter: 'Interested.' },
    });
    expect(applied.ok(), 'apply').toBeTruthy();

    const pastEdge = () =>
      page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        return [...document.querySelectorAll<HTMLElement>('body *')]
          .filter((el) => {
            const box = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            return (
              box.width > 0 &&
              box.right > width + 1 &&
              style.position !== 'fixed' &&
              style.visibility !== 'hidden' &&
              !el.closest('.sr-only')
            );
          })
          .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').slice(0, 40)}"`)
          .slice(0, 3);
      });

    await page.setViewportSize({ width: 360, height: 800 });
    await useSession(page, candidate);
    await page.goto('/dashboard');
    await expect(page.getByText(/Senior Principal/).first()).toBeVisible();
    expect(await pastEdge(), 'dashboard (applicant view) runs past the right edge').toEqual([]);

    await useSession(page, recruiter);
    await page.goto(`/hiring/jobs/${jobId}`);
    await expect(page.getByText(/Asha/).first()).toBeVisible();
    expect(await pastEdge(), 'applicant list (recruiter view) runs past the right edge').toEqual(
      []
    );
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test('content is not hidden when text is zoomed to 200%', async ({ page }) => {
    await page.setViewportSize({ width: 640, height: 512 });

    for (const route of ROUTES) {
      await page.goto(route.path);
      await page.evaluate(() => {
        (document.documentElement as HTMLElement).style.fontSize = '200%';
      });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `${route.path} overflows at 200% text zoom`).toBeLessThanOrEqual(1);
      await page.evaluate(() => {
        (document.documentElement as HTMLElement).style.fontSize = '';
      });
    }
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test('honours the reduced-motion preference', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // The standard reduced-motion reset uses a 0.01ms duration rather than 0,
    // because some engines skip animations declared as 0. The requirement is
    // that nothing perceptible remains, so anything at or below 1ms passes.
    const offenders = await page.evaluate(() => {
      const MAX_SECONDS = 0.001;
      const toSeconds = (value: string) =>
        value.endsWith('ms') ? parseFloat(value) / 1000 : parseFloat(value);
      const out: string[] = [];
      document.querySelectorAll<HTMLElement>('*').forEach((el) => {
        const s = window.getComputedStyle(el);
        if (s.animationName !== 'none' && toSeconds(s.animationDuration) > MAX_SECONDS) {
          out.push(`${el.tagName} animation ${s.animationName} ${s.animationDuration}`);
        }
        if (s.transitionProperty !== 'none' && toSeconds(s.transitionDuration) > MAX_SECONDS) {
          out.push(`${el.tagName} transition ${s.transitionProperty} ${s.transitionDuration}`);
        }
      });
      return out;
    });

    expect(
      offenders,
      'no element may keep a perceptible animation/transition under prefers-reduced-motion'
    ).toHaveLength(0);
    await page.emulateMedia({ reducedMotion: null });
  });
});

test.describe('A11Y: Page-specific structure', () => {
  test('every vacancy on the jobs page is named and actionable by keyboard', async ({
    page,
    request,
  }) => {
    // Real postings: the page renders only what the API publishes.
    await publishJob(request, { title: 'Accessible Vacancy Engineer' });
    await page.goto('/jobs');

    const cards = page.locator('[data-testid^="job-card-"]');
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count, 'jobs page must render vacancy entries').toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const title = (await card.locator('h2, h3, h4').first().innerText()).trim();
      expect(title.length, `vacancy #${i} must expose a non-empty title`).toBeGreaterThan(0);

      const action = card.locator('button, a[href]').first();
      await expect(action, `vacancy #${i} must expose an action control`).toBeVisible();
      await action.focus();
      const focused = await action.evaluate((el) => el === document.activeElement);
      expect(focused, `vacancy #${i} action must be keyboard focusable`).toBe(true);
    }
  });

  test('each pricing option is a labelled region whose action is keyboard reachable', async ({
    browser,
  }) => {
    // Signed out, so the sign-up actions are present.
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('/checkout');

    const regions = page.locator('section[data-testid^="plan-"]');
    await expect(regions.first()).toBeVisible();
    const count = await regions.count();
    expect(count, 'pricing must list its options').toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const region = regions.nth(i);
      const labelledBy = await region.getAttribute('aria-labelledby');
      expect(labelledBy, `option #${i} must be labelled by its heading`).toBeTruthy();
      await expect(page.locator(`#${labelledBy}`)).toHaveText(/\S/);
      const cta = region.locator('a[href]');
      await cta.focus();
      expect(await cta.evaluate((el) => el === document.activeElement)).toBe(true);
    }
    await context.close();
  });
});
