/**
 * When the API cannot confirm the session (throttled, server fault), the
 * dashboard says why and retries in place. Found by driving the running app
 * with Reticle (2026-10-10): after the global rate limit tripped, the page said
 * "Refresh to try again" — and every refresh spent more of the budget.
 */
import { test, expect } from '@playwright/test';
import { registerAccount, useSession } from './fixtures.js';

test('a throttled session check explains itself and recovers with Try again', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'throttled', 'candidate', 'Tara Throttled');
  await useSession(page, account);

  let throttle = true;
  await page.route('**/api/v1/auth/session', async (route) => {
    if (!throttle) return route.fallback();
    await route.fulfill({
      status: 429,
      headers: { 'retry-after': '30', 'content-type': 'application/json' },
      body: JSON.stringify({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many requests. Wait a moment, then try again.',
          request_id: 'req_test',
        },
      }),
    });
  });

  await page.goto('/dashboard');
  const notice = page.getByTestId('session-error');
  await expect(notice).toContainText('We could not confirm your session.');
  await expect(notice).toContainText('Too many requests right now. Try again in 30 seconds.');
  await expect(notice).not.toContainText('Refresh');

  throttle = false;
  await page.getByTestId('session-retry').click();
  await expect(page.locator('h1')).toHaveText('Welcome back, Tara Throttled');
  await expect(notice).toHaveCount(0);
});

// Every other page puts a failed load behind "Try again". Work history showed
// the reason in a plain notice with no way to retry, so the person had to
// reload the whole page. It must also never fall back to the "No roles yet"
// empty state, which would read as "you have nothing" instead of "we failed".
test('a failed work-history load offers Try again and never shows the empty state', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'wh-load', 'candidate', 'Wanda Work');
  await useSession(page, account);

  await page.route('**/api/v1/candidates/*/work-history', (route) =>
    route.fulfill({ status: 500, json: { error: 'Internal Server Error' } })
  );
  await page.goto('/evidence');

  const failure = page.getByTestId('evidence-load-error');
  await expect(failure).toContainText('Could not load your work history.');
  await expect(page.getByTestId('evidence-empty')).toHaveCount(0);

  await page.unroute('**/api/v1/candidates/*/work-history');
  await failure.getByTestId('load-error-retry').click();
  await expect(failure).toHaveCount(0);
  await expect(page.getByTestId('evidence-empty')).toBeVisible();
});
