/**
 * Application draft autosave (GAP-053, plan R-32): the note to the hiring team
 * survives a reload, and the draft is gone once the application is sent.
 */
import { test, expect } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

test('keeps the cover note across a reload and clears it after applying', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-autosave');
  await useSession(page, candidate);

  await page.goto(`/jobs/${jobId}`);
  const note = page.getByTestId('apply-cover-letter');
  await note.fill('I shipped the billing service you describe.');
  await expect(page.getByTestId('apply-draft-status')).toHaveText('Draft saved.');

  await page.reload();
  await expect(note).toHaveValue('I shipped the billing service you describe.');

  await page.getByTestId(`apply-btn-${jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();
  const draft = await request.get(`${API_BASE}/jobs/${jobId}/draft`, {
    headers: { authorization: `Bearer ${candidate.token}` },
  });
  expect(draft.status()).toBe(404);
});

test('saves the last edit when the person leaves the job page at once', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-flush');
  await useSession(page, candidate);

  await page.goto(`/jobs/${jobId}`);
  await page.getByTestId('apply-cover-letter').fill('Typed just before leaving.');
  await page.getByTestId('nav-jobs').first().click();
  await expect(page).toHaveURL(/\/jobs$/);

  await expect
    .poll(async () => {
      const res = await request.get(`${API_BASE}/jobs/${jobId}/draft`, {
        headers: { authorization: `Bearer ${candidate.token}` },
      });
      return res.ok() ? (await res.json()).draft.coverLetter : null;
    })
    .toBe('Typed just before leaving.');
});
