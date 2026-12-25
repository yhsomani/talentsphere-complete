/**
 * The public reference form (/reference/:id#token=…) is used by people who
 * have no TalentSphere account, so its failure messages are all they see.
 * It calls fetch directly (a signed-in visitor must not be redirected on a
 * 401), so before 2026-12-17 it did not get apiJson's handling: a network
 * failure showed the browser's own text ("Failed to fetch"), and a 5xx showed
 * the response's message, which can carry internals (GAP-294).
 */
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

const NETWORK = 'Could not reach TalentSphere. Check your connection and try again.';
const SERVER = 'TalentSphere had a problem on its side. Try again in a moment.';
const ID = '11111111-2222-4333-8444-555555555555';

async function openFilledForm(page: Page) {
  await page.route(`**/api/v1/references/${ID}`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        reference: {
          id: ID,
          status: 'requested',
          relationship: 'manager',
          refereeName: 'Robin Referee',
          candidateName: 'Casey Candidate',
          companyName: 'Acme',
          title: 'Engineer',
          startDate: '2022-01-01',
          isCurrent: true,
        },
      }),
    })
  );
  await page.goto(`/reference/${ID}#token=tok-123`);
  await expect(page.getByTestId('reference-form')).toBeVisible();
  // Who reads the answers, before they are given (GAP-377).
  await expect(page.getByTestId('reference-readers')).toContainText(
    'Casey Candidate can read your answers and your note'
  );
  await expect(page.getByTestId('reference-readers')).toContainText('Companies do not see them');
  for (const name of ['confirm-title', 'confirm-dates']) {
    await page.locator(`input[name="${name}"]`).first().check();
  }
  for (const key of ['technicalProficiency', 'collaborationRating', 'deliveryReliability']) {
    await page.getByTestId(`rating-${key}-4`).check();
  }
}

const SUBMIT = `**/api/v1/candidates/work-history/references/${ID}/submit`;

test.describe('REFERENCE: submit failures are truthful', () => {
  test('a network failure says the server could not be reached', async ({ page }) => {
    await openFilledForm(page);
    await page.route(SUBMIT, (route) => route.abort('internetdisconnected'));
    await page.getByTestId('reference-submit').click();
    await page.getByTestId('confirm-accept').click();
    await expect(page.getByTestId('confirm-error')).toHaveText(NETWORK);
    // The answers stay, so a retry is one click.
    await expect(page.getByTestId('rating-technicalProficiency-4')).toBeChecked();
  });

  test('a 5xx shows the generic server message, never the response body', async ({ page }) => {
    await openFilledForm(page);
    await page.route(SUBMIT, (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        headers: { 'x-request-id': 'req-ref-500' },
        body: JSON.stringify({ error: { code: 'INTERNAL', message: 'pool exhausted at db-1' } }),
      })
    );
    await page.getByTestId('reference-submit').click();
    await page.getByTestId('confirm-accept').click();
    await expect(page.getByTestId('confirm-error')).toHaveText(
      `${SERVER} (Reference: req-ref-500)`
    );
    await expect(page.getByText('pool exhausted')).toHaveCount(0);
  });

  test('a refused link (4xx) keeps the server explanation', async ({ page }) => {
    await openFilledForm(page);
    await page.route(SUBMIT, (route) =>
      route.fulfill({
        status: 410,
        contentType: 'application/json',
        body: JSON.stringify({
          error: { code: 'GONE', message: 'This reference link has expired.' },
        }),
      })
    );
    await page.getByTestId('reference-submit').click();
    await page.getByTestId('confirm-accept').click();
    await expect(page.getByTestId('confirm-error')).toHaveText('This reference link has expired.');
  });
});
