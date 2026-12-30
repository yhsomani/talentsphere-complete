/**
 * A text field stops at the length that the server accepts. Without that, a long
 * job title was refused with "Title: Too big: expected string to have <=150
 * characters" after the whole form was filled in.
 */
import { expect, test, type Page } from '@playwright/test';
import { API_BASE, registerAccount, useSession } from './fixtures.js';

const paste = async (page: Page, testId: string, text: string) => {
  await page.getByTestId(testId).fill('');
  await page.getByTestId(testId).focus();
  await page.keyboard.insertText(text);
};
const stopsAt = async (page: Page, testId: string, limit: number) => {
  await paste(page, testId, 'a'.repeat(limit + 20));
  await expect(page.getByTestId(testId), testId).toHaveValue('a'.repeat(limit));
};

test('a person: name, role and referee', async ({ page, request }) => {
  await page.goto('/signup');
  await stopsAt(page, 'signup-name', 120);

  const person = await registerAccount(request, 'limits');
  const added = await request.post(`${API_BASE}/candidates/work-history`, {
    headers: { authorization: `Bearer ${person.token}` },
    data: { companyName: 'Contoso', title: 'Engineer', startDate: '2021-01-01', isCurrent: true },
  });
  expect(added.status()).toBe(201);
  await useSession(page, person);
  await page.goto('/profile');
  await stopsAt(page, 'profile-name', 120);

  await page.goto('/evidence');
  await page.getByRole('button', { name: /Ask for a reference|Request a reference/ }).click();
  await stopsAt(page, 'input-ref-name', 150);

  await page.goto('/evidence');
  await page.getByTestId('add-work-history-btn').click();
  await stopsAt(page, 'input-title', 150);
  await stopsAt(page, 'input-company', 150);
});

test('a company: its name, and a job with the longest title and place', async ({
  page,
  request,
}) => {
  const recruiter = await registerAccount(request, 'limits-hiring', 'recruiter');
  await useSession(page, recruiter);
  await page.goto('/hiring');
  await stopsAt(page, 'org-name', 100);
  const name = `Limits ${Date.now().toString(36)}`;
  await page.getByTestId('org-name').fill(name);
  await page.getByTestId('org-submit').click();

  await page.getByTestId('post-job-btn').click();
  await stopsAt(page, 'job-title', 150);
  await stopsAt(page, 'job-location', 100);
  await page.getByTestId('job-description').fill('Keep the platform running every day.');
  // Publishing without a pay range is refused in the form.
  await page.getByTestId('job-submit').click();
  await expect(page.getByTestId('job-form')).toContainText('Give the pay range to publish');
  await page.locator('#job-salary-min').fill('50000');
  await page.locator('#job-salary-max').fill('70000');
  await page.getByTestId('job-submit').click();
  await expect(page.getByTestId('hiring-jobs')).toContainText('a'.repeat(150));
});
