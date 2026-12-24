import { test, expect } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

// Profile-area interaction fixes: typed input survives a session re-read, one
// failed load does not blank the dashboard, and invalid fields take focus.
test.describe('E2E: profile, dashboard and settings interaction fixes', () => {
  const email = `e2e.fixprofile.${Date.now()}@example.com`;
  const password = 'Password123!Secure';

  test.beforeAll(async ({ request }) => {
    const res = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Fix Profile Candidate',
        role: 'candidate',
      },
    });
    expect(res.status()).toBe(201);
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email Address').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('unsaved profile edits survive a reconnect', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.getByTestId('profile-name')).toHaveValue('Fix Profile Candidate');
    await page.getByTestId('profile-headline').fill('Still being typed');

    const reread = page.waitForResponse('**/api/v1/auth/session');
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await (await reread).finished();

    await expect(page.getByTestId('profile-headline')).toHaveValue('Still being typed');
  });

  test('one failed load leaves the rest of the dashboard, and retry repeats only it', async ({
    page,
  }) => {
    await page.route('**/api/v1/evidence/mine', (route) => route.abort());
    await page.goto('/dashboard');
    await expect(page.getByTestId('load-error')).toContainText('your evidence');
    await expect(page.getByTestId('next-steps')).toBeVisible();
    await expect(page.getByTestId('figure-evidence')).toHaveText('Not loaded');

    await page.unroute('**/api/v1/evidence/mine');
    let applicationLoads = 0;
    page.on('request', (r) => {
      if (r.url().endsWith('/api/v1/applications/my')) applicationLoads += 1;
    });
    await page.getByTestId('load-error-retry').click();
    await expect(page.getByTestId('load-error')).toHaveCount(0);
    await expect(page.getByTestId('figure-evidence')).toHaveText('0');
    expect(applicationLoads).toBe(0);
  });

  test('a short name is marked on the field and focused', async ({ page }) => {
    await page.goto('/profile');
    await page.getByTestId('profile-name').fill('A');
    await page.getByTestId('profile-save').click();
    await expect(page.getByTestId('profile-name')).toBeFocused();
    await expect(page.getByTestId('profile-name')).toHaveAttribute('aria-invalid', 'true');
  });

  test('saving unchanged settings says there is nothing to save', async ({ page }) => {
    await page.goto('/settings');
    await page.getByTestId('settings-save').click();
    await expect(page.getByTestId('settings-saved')).toHaveText('No changes to save.');
  });
});
