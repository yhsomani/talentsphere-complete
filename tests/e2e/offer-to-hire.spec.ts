/**
 * J-02 Apply → Track → Hire and J-03 Post → Hire, driven to their end state in
 * the browser (GAP-050, GAP-080): the candidate applies, the hiring team moves
 * them to an offer on the pipeline screen, and the candidate accepts (or
 * declines) it on their applications page. The hiring team sees the answer.
 */
import { test, expect, type Page, type APIRequestContext } from '@playwright/test';
import { publishJob, registerAccount, useSession } from './fixtures.js';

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
