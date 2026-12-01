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
