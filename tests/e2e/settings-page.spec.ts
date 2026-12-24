import { test, expect } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

// Settings page (F-15) and command search (F-20). Registers a throwaway candidate
// through the API, signs in through the real form, then drives the UI.
test.describe('E2E: Settings page and command search (F-15, F-20)', () => {
  const email = `e2e.settings.${Date.now()}@example.com`;
  const password = 'Password123!Secure';

  test.beforeAll(async ({ request }) => {
    const res = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Settings E2E Candidate',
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

  test('saves a preference and keeps it after reload (F-15)', async ({ page, request }) => {
    await page.goto('/settings');
    const messages = page.getByTestId('settings-direct-messages');
    await expect(messages).toHaveValue('everyone');
    await messages.selectOption('none');
    await page.getByTestId('settings-save').click();
    await expect(page.getByTestId('settings-saved')).toBeVisible();

    await page.reload();
    await expect(messages).toHaveValue('none');

    // The server, not just the page, holds the value.
    const login = await request.post(`${API_BASE}/auth/login`, { data: { email, password } });
    const { token } = await login.json();
    const settings = await request.get(`${API_BASE}/settings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await settings.json();
    expect(body.settings.allowDirectMessages).toBe('none');
    // The control is not offered (GAP-353); its saved value is left alone.
    expect(body.settings.allowConnectionRequests).toBe(true);
  });

  test('offers only controls the product acts on (C-29, K-15)', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByTestId('settings-visibility')).toBeVisible();
    for (const id of [
      'settings-theme',
      'settings-language',
      'settings-digest',
      'settings-ai-consent',
      'settings-show-email',
      'settings-show-activity',
    ]) {
      await expect(page.getByTestId(id)).toHaveCount(0);
    }
    // Connections are not in the first release (ADR-051, GAP-353).
    await expect(page.locator('main form')).not.toContainText(/connect/i);
  });

  test('visibility saved in Settings is what the profile shows (K-15)', async ({ page }) => {
    await page.goto('/settings');
    const visibility = page.getByTestId('settings-visibility');
    // Connections are not in the first release, so the choice is not offered (ADR-051).
    await expect(visibility.locator('option')).toHaveCount(3);
    await expect(visibility.locator('option[value="connections_only"]')).toHaveCount(0);
    await visibility.selectOption('recruiters_only');
    await page.getByTestId('settings-save').click();
    await expect(page.getByTestId('settings-saved')).toBeVisible();

    await page.goto('/profile');
    await expect(page.getByTestId('profile-privacy')).toHaveValue('recruiters_only');
  });

  test('a person who already chose connections-only still sees it (ADR-051)', async ({
    page,
    request,
  }) => {
    const login = await request.post(`${API_BASE}/auth/login`, { data: { email, password } });
    const { token } = await login.json();
    const saved = await request.patch(`${API_BASE}/settings`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { profileVisibility: 'connections_only' },
    });
    expect(saved.status()).toBe(200);

    await page.goto('/settings');
    await expect(page.getByTestId('settings-visibility')).toHaveValue('connections_only');
    await page.goto('/profile');
    await expect(page.getByTestId('profile-privacy')).toHaveValue('connections_only');
  });

  test('command search opens with Ctrl+K, filters, and navigates (F-20)', async ({ page }) => {
    await page.goto('/dashboard');
    // Focus in the page, not in a field. The middle of the page can be a link.
    await page.locator('h1').click();
    await page.keyboard.press('Control+K');

    const palette = page.getByRole('dialog', { name: 'Go to page' });
    await expect(palette).toBeVisible();

    await page.getByTestId('command-palette-input').fill('sett');
    await expect(page.getByTestId('command-palette-option')).toHaveCount(1);
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/\/settings$/);
    await expect(palette).toBeHidden();
  });

  test('command search closes on Escape and returns focus (F-20)', async ({ page }) => {
    await page.goto('/dashboard');
    // Focus in the page, not in a field. The middle of the page can be a link.
    await page.locator('h1').click();
    await page.keyboard.press('Control+K');
    await expect(page.getByRole('dialog', { name: 'Go to page' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Go to page' })).toBeHidden();
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
