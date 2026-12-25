/**
 * J-02 Apply → Track → Hire and J-03 Post → Hire, driven to their end state in
 * the browser (GAP-050, GAP-080): the candidate applies, the hiring team moves
 * them to an offer on the pipeline screen, and the candidate accepts (or
 * declines) it on their applications page. The hiring team sees the answer.
 */
import { test, expect, type Page, type APIRequestContext } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

async function applyAndOffer(
  request: APIRequestContext,
  candidatePage: Page,
  recruiterPage: Page,
  label: string
) {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, label, 'candidate', `Offer ${label}`);
  await useSession(candidatePage, candidate);
  await useSession(recruiterPage, job.recruiter);

  await candidatePage.goto(`/jobs/${job.jobId}`);
  await candidatePage.getByTestId(`apply-btn-${job.jobId}`).click();
  await expect(candidatePage.getByTestId('apply-done')).toBeVisible();

  await recruiterPage.goto(`/hiring/jobs/${job.jobId}`);
  const applicant = recruiterPage.locator('[data-testid^="applicant-"]', {
    hasText: `Offer ${label}`,
  });
  for (const [button, status] of [
    ['Start review', 'In review'],
    ['Shortlist', 'Shortlisted'],
    ['Move to interviews', 'Interviewing'],
    ['Make offer', 'Offer made'],
  ]) {
    await applicant.getByRole('button', { name: button }).click();
    // An offer cannot be moved back, so the pipeline asks first.
    if (button === 'Make offer') await recruiterPage.getByTestId('confirm-accept').click();
    await expect(applicant).toContainText(status);
  }
  return job;
}

test('the candidate accepts an offer and the hiring team sees the hire', async ({
  browser,
  request,
}) => {
  const candidatePage = await (await browser.newContext()).newPage();
  const recruiterPage = await (await browser.newContext()).newPage();
  const job = await applyAndOffer(request, candidatePage, recruiterPage, 'accept');

  await candidatePage.goto('/applications');
  const row = candidatePage.getByTestId('applications-active').locator('li', {
    hasText: job.title,
  });
  await expect(row).toContainText('Offer made');
  await row.getByRole('button', { name: 'Accept offer' }).click();
  await candidatePage.getByTestId('confirm-accept-offer').click();
  await expect(
    candidatePage.getByTestId('applications-closed').locator('li', { hasText: job.title })
  ).toContainText('Hired');
  // Focus does not fall to the page body when the dialog's opener disappears.
  await expect(candidatePage.locator('#closed-heading')).toBeFocused();

  await recruiterPage.reload();
  await recruiterPage.getByTestId('pipeline-filter-hired').click();
  await expect(
    recruiterPage.locator('[data-testid^="applicant-"]', { hasText: 'Offer accept' })
  ).toContainText('Hired');
  await recruiterPage.goto('/notifications');
  await expect(recruiterPage.getByText(`Offer accepted: ${job.title}`)).toBeVisible();
});

test('the candidate declines an offer and the hiring team is told', async ({
  browser,
  request,
}) => {
  const candidatePage = await (await browser.newContext()).newPage();
  const recruiterPage = await (await browser.newContext()).newPage();
  const job = await applyAndOffer(request, candidatePage, recruiterPage, 'decline');

  await candidatePage.goto('/applications');
  const row = candidatePage.getByTestId('applications-active').locator('li', {
    hasText: job.title,
  });
  await row.getByRole('button', { name: 'Decline offer' }).click();
  await expect(candidatePage.getByRole('dialog')).toContainText('Decline this offer?');
  await candidatePage.getByTestId('confirm-withdraw').click();
  await expect(
    candidatePage.getByTestId('applications-closed').locator('li', { hasText: job.title })
  ).toContainText('Withdrawn');

  await recruiterPage.goto('/notifications');
  await expect(recruiterPage.getByText(`Offer declined: ${job.title}`)).toBeVisible();
});

test('an offer is announced on the dashboard, and its job can still be read once it is paused', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'offer-paused');
  const stranger = await registerAccount(request, 'offer-stranger');
  const as = (token: string) => ({ authorization: `Bearer ${token}` });
  const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: as(candidate.token),
    data: {},
  });
  const applicationId = (await applied.json()).application.id;
  for (const targetState of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
    const moved = await request.post(`${API_BASE}/applications/${applicationId}/transition`, {
      headers: as(job.recruiter.token),
      data: { applicationId, targetState },
    });
    expect(moved.status()).toBe(200);
  }
  const paused = await request.patch(`${API_BASE}/jobs/${job.jobId}/status`, {
    headers: as(job.recruiter.token),
    data: { status: 'paused' },
  });
  expect(paused.status()).toBe(200);

  await useSession(page, candidate);
  await page.goto('/dashboard');
  await expect(page.getByTestId('offer-waiting')).toContainText(
    `You have an offer for ${job.title}`
  );
  await expect(page.getByTestId('figure-active-applications')).toHaveText('1');
  await page.getByTestId('offer-waiting').getByRole('link').click();
  await expect(page).toHaveURL(/\/applications$/);
  await page.getByRole('link', { name: job.title }).click();
  await expect(page.locator('h1')).toHaveText(job.title);
  await expect(page.locator('main')).toContainText('Own the deployment platform end to end.');
  await expect(page.locator('main')).toContainText('not accepting applications');
  await expect(page.getByTestId('apply-done')).toBeVisible();
  await expect(page.getByTestId('job-panels-error')).toHaveCount(0);

  await useSession(page, stranger);
  await page.goto(`/jobs/${job.jobId}`);
  await expect(page.getByTestId('job-error')).toBeVisible();
});
