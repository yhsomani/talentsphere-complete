/**
 * Accessibility checks on the recruiter's own screens (GAP-082). The candidate
 * routes are in accessibility.spec.ts; its beforeEach signs in a candidate on
 * every navigation, so the recruiter pages are audited here with their own
 * session. Same measures, per route: one h1, no skipped heading level, every
 * visible control named, text contrast, and no sideways scroll at 320px.
 */
import { test, expect, type Page } from '@playwright/test';
import { contrastFailures } from './a11y-helpers.js';
import { publishJob, registerAccount, useSession } from './fixtures.js';

async function routeFindings(page: Page, path: string): Promise<string[]> {
  await page.goto(path);
  // A bounce to /login would still show one h1 and audit the wrong page.
  await expect(page).toHaveURL((url) => url.pathname === path);
  await expect(page.locator('h1'), `${path} must have exactly one h1`).toHaveCount(1);
  await page.waitForLoadState('networkidle');
  const findings: string[] = [];

  const levels = await page
    .locator('h1, h2, h3, h4, h5, h6')
    .evaluateAll((nodes) =>
      nodes
        .filter((n) => (n as HTMLElement).offsetParent !== null || n.tagName === 'H1')
        .map((n) => Number(n.tagName.slice(1)))
    );
  if (levels[0] !== 1) findings.push(`outline starts at h${levels[0]}`);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) findings.push(`h${levels[i - 1]} jumps to h${levels[i]}`);
  }

  findings.push(
    ...(await page.evaluate(() => {
      const unnamed: string[] = [];
      const controls = document.querySelectorAll<HTMLElement>(
        'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"]'
      );
      controls.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const id = el.getAttribute('id');
        const named =
          (el.textContent ?? '').trim() ||
          el.getAttribute('aria-label')?.trim() ||
          el.getAttribute('aria-labelledby')?.trim() ||
          el.getAttribute('title')?.trim() ||
          (el.matches('input, select, textarea') &&
            ((id && document.querySelector(`label[for="${id}"]`)) || el.closest('label')));
        if (!named) unnamed.push(`control #${i} <${el.tagName.toLowerCase()}> has no name`);
      });
      return unnamed;
    }))
  );

  findings.push(...(await contrastFailures(page)).map((f) => `contrast ${f}`));

  await page.setViewportSize({ width: 320, height: 800 });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (overflow > 1) findings.push(`overflows by ${overflow}px at 320px wide`);
  await page.setViewportSize({ width: 1280, height: 720 });

  return findings.map((f) => `${path}: ${f}`);
}

test('recruiter screens pass the per-route accessibility checks', async ({ page, request }) => {
  const recruiter = await registerAccount(request, 'a11y-rec', 'recruiter');
  const job = await publishJob(request, { recruiter });
  await useSession(page, recruiter);

  const findings: string[] = [];
  for (const path of [
    '/dashboard',
    '/hiring',
    `/hiring/jobs/${job.jobId}`,
    '/messages',
    '/notifications',
    '/settings',
  ]) {
    findings.push(...(await routeFindings(page, path)));
  }
  expect(findings).toEqual([]);
});
