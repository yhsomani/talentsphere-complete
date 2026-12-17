import { test, expect } from '@playwright/test';

test.describe('404 NotFoundPage (T-064 / GAP-240)', () => {
  test('renders 404, manages noindex robots meta tag, and exposes recovery links', async ({
    page,
  }) => {
    await page.goto('/definitely-not-a-real-route');

    await expect(page.locator('#root')).toContainText('404');
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.locator('head meta[name="robots"][content="noindex"]')).toHaveCount(1);

    const homeLink = page.getByTestId('not-found-home');
    const dashboardLink = page.getByTestId('not-found-dashboard');
    const jobsLink = page.getByTestId('not-found-jobs');

    await expect(homeLink).toHaveAttribute('href', '/');
    await expect(dashboardLink).toHaveAttribute('href', '/dashboard');
    await expect(jobsLink).toHaveAttribute('href', '/jobs');

    await homeLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(0);
  });

  test('recovery links to /jobs and /dashboard navigate away and clear noindex', async ({
    page,
  }) => {
    await page.goto('/definitely-not-a-real-route');
    await expect(page.locator('head meta[name="robots"][content="noindex"]')).toHaveCount(1);

    await page.getByTestId('not-found-jobs').click();
    await expect(page).toHaveURL(/\/jobs$/);
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(0);

    await page.goto('/definitely-not-a-real-route');
    await expect(page.locator('head meta[name="robots"][content="noindex"]')).toHaveCount(1);

    await page.getByTestId('not-found-dashboard').click();
    await expect(page).toHaveURL(/\/login\?return=%2Fdashboard$/);
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(0);
  });
});
