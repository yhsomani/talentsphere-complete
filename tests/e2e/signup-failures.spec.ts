/**
 * Sign-up failure handling, the counterpart of login-failures.spec.ts (GAP-292).
 *
 * SignUpPage calls fetch directly (there is no session yet), so it does not get
 * apiJson's handling: before 2026-12-17 a 5xx showed the response's message,
 * which can carry internals, and the re-entry guard was React state, so two
 * submits in the same tick both reached the API (the second then answered 409
 * "already exists" for the account the first had just created).
 */
import { test, expect } from '@playwright/test';
import type { Page, Route } from '@playwright/test';

const NETWORK = 'Could not reach TalentSphere. Check your connection and try again.';
const SERVER = 'TalentSphere had a problem on its side. Try again in a moment.';

async function fill(page: Page) {
  await page.getByTestId('signup-name').fill('Sam Example');
  await page.getByTestId('signup-email').fill('sam@example.test');
  await page.getByTestId('signup-birth-date').fill('1990-05-17');
  await page.getByTestId('signup-password').fill('a long enough password');
}

const json = (status: number, body: unknown, headers: Record<string, string> = {}) => ({
  status,
  contentType: 'application/json',
  headers,
  body: JSON.stringify(body),
});

test.describe('SIGNUP: failure messages are truthful and a submit is sent once', () => {
  test('a 5xx shows the generic server message, never the response body', async ({ page }) => {
    await page.route('**/api/v1/auth/register', (route) =>
      route.fulfill(
        json(
          500,
          {
            error: { code: 'INTERNAL', message: 'duplicate key value violates "users_email_key"' },
          },
          { 'x-request-id': 'req-signup-500' }
        )
      )
    );
    await page.goto('/signup');
    await fill(page);
    await page.getByTestId('signup-submit').click();

    await expect(page.getByTestId('signup-error')).toHaveText(
      `${SERVER} (Reference: req-signup-500)`
    );
    await expect(page.getByText('users_email_key')).toHaveCount(0);
  });

  test('a network failure says the server could not be reached and keeps the form', async ({
    page,
  }) => {
    await page.route('**/api/v1/auth/register', (route) => route.abort('internetdisconnected'));
    await page.goto('/signup');
    await fill(page);
    await page.getByTestId('signup-submit').click();

    await expect(page.getByTestId('signup-error')).toHaveText(NETWORK);
    await expect(page.getByTestId('signup-email')).toHaveValue('sam@example.test');
  });

  test('an existing email (409) still says to sign in instead', async ({ page }) => {
    await page.route('**/api/v1/auth/register', (route) =>
      route.fulfill(json(409, { error: { code: 'CONFLICT', message: 'Email already registered' } }))
    );
    await page.goto('/signup');
    await fill(page);
    await page.getByTestId('signup-submit').click();
    await expect(page.getByTestId('signup-error')).toHaveText(
      'An account with this email already exists. Sign in instead.'
    );
  });

  test('two submits in the same tick send exactly one request', async ({ page }) => {
    let requests = 0;
    let held: Route | null = null;
    await page.route('**/api/v1/auth/register', (route) => {
      requests += 1;
      held = route;
    });
    await page.goto('/signup');
    await fill(page);
    // Both submits run before React can re-render, so only a synchronous
    // re-entry guard (not the button's loading state) can stop the second.
    await page.getByTestId('signup-form').evaluate((form: HTMLFormElement) => {
      form.requestSubmit();
      form.requestSubmit();
    });
    await expect.poll(() => requests).toBe(1);
    await page.waitForTimeout(250);
    expect(requests).toBe(1);
    await held!.fulfill(
      json(503, { error: { code: 'UNAVAILABLE', message: 'Down for a moment.' } })
    );
    await expect(page.getByTestId('signup-error')).toHaveText('Down for a moment.');
  });

  test('asks for a date of birth and refuses somebody under 16 beside the field (GAP-315)', async ({
    page,
  }) => {
    await page.goto('/signup');
    await fill(page);
    const birthDate = page.getByLabel('Date of birth');
    await birthDate.fill('');
    await page.getByTestId('signup-submit').click();
    await expect(page.getByText('Enter your full date of birth.')).toBeVisible();
    await expect(birthDate).toBeFocused();

    await birthDate.fill(`${new Date().getFullYear() - 12}-01-01`);
    await page.getByTestId('signup-submit').click();
    await expect(page.getByText('You must be 16 or older to use TalentSphere.')).toBeVisible();
    await expect(birthDate).toHaveAttribute('aria-invalid', 'true');
    await expect(birthDate).toBeFocused();
    await expect(page).toHaveURL(/\/signup$/);
  });
});
