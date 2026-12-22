/**
 * What the hiring board says and where focus goes when a move did not go as
 * asked (verification findings R-2 and R-3).
 */
import { test, expect } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

let id: string;
let token: string;
let jobId: string;

test.beforeEach(async ({ request, page }) => {
  const job = await publishJob(request);
  jobId = job.jobId;
  token = job.recruiter.token;
  const person = await registerAccount(request, 'pipeline', 'candidate', 'Pia Pipeline');
  const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
    headers: { authorization: `Bearer ${person.token}` },
    data: {},
  });
  id = (await applied.json()).application.id;
  await useSession(page, job.recruiter);
  await page.goto(`/hiring/jobs/${jobId}`);
  await expect(page.getByTestId(`applicant-${id}`)).toBeVisible();
});

test('a teammate already gave the same answer: that is no error', async ({ page, request }) => {
  const moved = await request.post(`${API_BASE}/applications/${id}/transition`, {
    headers: { authorization: `Bearer ${token}` },
    data: { applicationId: id, targetState: 'rejected' },
  });
  expect(moved.status()).toBe(200);
  await page.getByTestId(`reject-${id}`).click();
  await page.getByTestId('confirm-reject').click();
  // The same answer twice is no error: they are where this person wanted them.
  await expect(page.getByTestId('pipeline-announcement')).toContainText('Not selected');
});

test('someone else moved the applicant while the question was open', async ({ page, request }) => {
  await page.getByTestId(`reject-${id}`).click();
  await page.route(`**/applications/${id}/transition`, async (route) => {
    for (const targetState of ['in_review', 'shortlisted']) {
      await request.post(`${API_BASE}/applications/${id}/transition`, {
        headers: { authorization: `Bearer ${token}` },
        data: { applicationId: id, targetState },
      });
    }
    await route.fulfill({ status: 409, json: { error: { code: 'CONFLICT', message: 'moved' } } });
  });
  await page.getByTestId('confirm-reject').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('pipeline-error')).toContainText('It is now: Shortlisted.');
  await expect(page.getByTestId('pipeline-error')).toBeFocused();
});

test('a recorded move is shown even when the list cannot be fetched again', async ({ page }) => {
  await page.route(`**/jobs/${jobId}/applications`, (route) => route.abort());
  await page.getByTestId(`move-in_review-${id}`).click();
  await expect(page.getByTestId('pipeline-announcement')).toHaveText(
    'Pia Pipeline is now: In review.'
  );
  await expect(page.getByTestId(`applicant-status-${id}`)).toHaveText('In review');
  await expect(page.getByTestId('hiring-job-error')).toHaveCount(0);
});

test('a move that simply failed keeps its place: message in the card, focus on the button', async ({
  page,
}) => {
  await page.route(`**/applications/${id}/transition`, (route) =>
    route.fulfill({ status: 500, json: {} })
  );
  const button = page.getByTestId(`move-in_review-${id}`);
  await button.press('Enter');
  await expect(page.getByTestId(`applicant-${id}`).getByTestId('pipeline-error')).toBeVisible();
  await expect(button).toBeFocused();
});

test('a job change whose reply is lost is shown as done', async ({ page }) => {
  await page.route(`**/jobs/${jobId}/status`, async (route) => {
    await route.fetch();
    await route.abort();
  });
  await page.getByTestId('job-action-paused').click();
  await expect(page.getByTestId('hiring-job-status')).toHaveText('Paused');
  await expect(page.getByTestId('pipeline-error')).toHaveCount(0);
});
