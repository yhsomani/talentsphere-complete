/**
 * Offline app shell (GAP-065, tracker T-009): after one visit, reloading
 * with no network still opens TalentSphere and says it is offline, instead
 * of the browser's own error page.
 */
import { test, expect } from '@playwright/test';

test('reloads into the app shell when the network is gone', async ({ page, context }) => {
  await page.goto('/jobs');
  await page.evaluate(() => navigator.serviceWorker.ready);
  // The first load ran before the worker existed; load again so the worker
  // sees, and caches, the page's assets.
  await page.reload();
  await expect
    .poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null))
    .toBe(true);
  await expect(page.locator('header')).toBeVisible();

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('header')).toBeVisible();
  await expect(page.getByText('You are offline.', { exact: false })).toBeVisible();
  await context.setOffline(false);
});

test('a page opened before still opens when the network is gone', async ({ page, context }) => {
  await page.goto('/jobs');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  // Another page load must not drop the first page's script from the device.
  await page.goto('/privacy');
  await expect(page.locator('h1')).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(async () =>
        (await (await caches.open('talentsphere-shell-v3')).keys()).some((r) =>
          /JobsPage/.test(r.url)
        )
      )
    )
    .toBe(true);

  await context.setOffline(true);
  await page.goto('/jobs');
  await expect(page.getByTestId('route-not-loaded')).toHaveCount(0);
  await expect(page.locator('h1')).toBeVisible();
  await context.setOffline(false);
});

test('a page whose script cannot be fetched says so and can be tried again', async ({
  page,
  context,
}) => {
  let down = true;
  await context.route(/PrivacyPage-.*\.js/, (route) => (down ? route.abort() : route.continue()));
  await page.goto('/');
  await page
    .getByRole('link', { name: /privacy/i })
    .first()
    .click();
  await expect(page.getByTestId('route-not-loaded')).toBeVisible();
  await expect(page.locator('header')).toBeVisible();

  down = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByTestId('route-not-loaded')).toHaveCount(0);
  await expect(page).toHaveTitle(/privacy/i);
});
