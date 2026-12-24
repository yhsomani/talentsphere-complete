/** The company handle while a company is set up: typed, and suggested from the name. */
import { expect, test } from '@playwright/test';

test('a handle can hold a hyphen, and a name without Latin letters says what is missing', async ({
  page,
}) => {
  const run = Date.now().toString(36);
  await page.goto('/signup?role=recruiter');
  await page.getByTestId('signup-name').fill('Asha Handle');
  await page.getByTestId('signup-email').fill(`handle.${run}@example.com`);
  await page.getByTestId('signup-birth-date').fill('1990-05-17');
  await page.getByTestId('signup-password').fill('correct horse battery');
  await page.getByTestId('signup-submit').click();
  await page.waitForURL('**/hiring');
  const name = page.getByTestId('org-name');
  const handle = page.getByTestId('org-slug');

  await name.fill('Éclair Bakery');
  await expect(handle).toHaveValue('eclair-bakery');

  // No handle can be suggested from this name: the handle is what is missing.
  await name.fill('टाटा');
  await expect(handle).toHaveValue('');
  await page.getByTestId('org-submit').click();
  await expect(handle).toBeFocused();
  await expect(page.getByText('Enter your company name.')).toHaveCount(0);
  await expect(page.getByText('Enter a handle of at least 2 letters')).toBeVisible();

  await handle.pressSequentially(`tata-${run}-`);
  await expect(handle).toHaveValue(`tata-${run}-`);
  await page.getByTestId('org-submit').click();
  await expect(page.locator('h1')).toHaveText('Hiring at टाटा');
});
