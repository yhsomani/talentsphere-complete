/**
 * Sign-in failure messages must say what actually went wrong.
 *
 * LoginPage calls fetch directly (a 401 there means "wrong credentials", not
 * "dead session"), so it does not get apiJson's handling of network failures
 * and 5xx responses. Before 2026-12-17 every thrown fetch said "Please verify
 * your credentials", which sends an offline user to retype a correct password,
 * and a 5xx showed the server's message, which can carry internals.
 */
import { test, expect } from '@playwright/test';

const NETWORK = 'Could not reach TalentSphere. Check your connection and try again.';
const SERVER = 'TalentSphere had a problem on its side. Try again in a moment.';

async function fillAndSubmit(page: import('@playwright/test').Page) {
  await page.getByTestId('login-email').fill('someone@example.test');
  await page.getByTestId('login-password').fill('correct horse battery staple');
  await page.getByTestId('login-submit').click();
}

test.describe('LOGIN: failure messages are truthful', () => {
  test('a network failure says the server could not be reached, not that credentials are wrong', async ({
    page,
  }) => {
    await page.route('**/api/v1/auth/login', (route) => route.abort('internetdisconnected'));
    await page.goto('/login');
    await fillAndSubmit(page);

    await expect(page.getByTestId('login-error')).toHaveText(NETWORK);
    // What the person typed is kept, so a retry is one click.
    await expect(page.getByTestId('login-email')).toHaveValue('someone@example.test');
    await expect(page.getByTestId('login-password')).toHaveValue('correct horse battery staple');
    await expect(page.getByTestId('login-submit')).toHaveText('Sign in');
  });

  test('a 5xx shows the generic server message, never the response body', async ({ page }) => {
    await page.route('**/api/v1/auth/login', (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        headers: { 'x-request-id': 'req-login-500' },
        body: JSON.stringify({
          error: {
            code: 'INTERNAL',
            message: 'relation "users" does not exist',
            request_id: 'req-login-500',
          },
        }),
      })
    );
    await page.goto('/login');
    await fillAndSubmit(page);

    await expect(page.getByTestId('login-error')).toHaveText(
      `${SERVER} (Reference: req-login-500)`
    );
    await expect(page.getByText('relation "users" does not exist')).toHaveCount(0);
  });

  test('a 503 keeps its own explanation (maintenance or outage)', async ({ page }) => {
    await page.route('**/api/v1/auth/login', (route) =>
      route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          error: { code: 'UNAVAILABLE', message: 'TalentSphere is down for maintenance.' },
        }),
      })
    );
    await page.goto('/login');
    await fillAndSubmit(page);
    await expect(page.getByTestId('login-error')).toHaveText(
      'TalentSphere is down for maintenance.'
    );
  });

  test('wrong credentials (401) still show the server message', async ({ page }) => {
    await page.route('**/api/v1/auth/login', (route) =>
      route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({
          error: { code: 'UNAUTHORIZED', message: 'Invalid email or password' },
        }),
      })
    );
    await page.goto('/login');
    await fillAndSubmit(page);
    await expect(page.getByTestId('login-error')).toHaveText('Invalid email or password');
  });
});
