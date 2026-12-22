/**
 * What a candidate typed or saved earlier is not lost to a slow or failed
 * request, and the apply form waits for the session.
 */
import { test, expect, type Route } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

test('a draft that fails to load is not overwritten, and retry offers it', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-load-fail');
  const headers = { authorization: `Bearer ${candidate.token}` };
  const put = await request.put(`${API_BASE}/jobs/${jobId}/draft`, {
    headers,
    data: { coverLetter: 'Saved last week.', attachedEvidenceIds: [] },
  });
  expect(put.ok()).toBeTruthy();
  await useSession(page, candidate);

  let writes = 0;
  const draftUrl = `**/api/v1/jobs/${jobId}/draft`;
  await page.route(draftUrl, (route) => {
    if (route.request().method() === 'PUT') writes += 1;
    return route.fulfill({ status: 500, json: { error: 'Internal Server Error' } });
  });
  await page.goto(`/jobs/${jobId}`);
  await expect(page.getByTestId('apply-draft-error')).toBeVisible();
  await page.getByTestId('apply-cover-letter').fill('Typed while it was broken.');
  await page.waitForTimeout(1200); // past the autosave delay
  expect(writes).toBe(0);

  await page.unroute(draftUrl);
  await page.getByTestId('apply-draft-error').getByTestId('load-error-retry').click();
  const choice = page.getByTestId('apply-draft-conflict');
  await expect(choice).toContainText('Saved last week.');
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('Typed while it was broken.');
  await choice.getByRole('button', { name: 'Use the saved draft' }).click();
  await expect(page.getByTestId('apply-cover-letter')).toBeFocused();
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('Saved last week.');
});

test('the apply form is not offered while the session is unconfirmed', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'apply-session');
  await useSession(page, candidate);
  await page.route('**/api/v1/auth/session', (route) =>
    route.fulfill({ status: 500, json: { error: 'Internal Server Error' } })
  );
  await page.goto(`/jobs/${jobId}`);
  await expect(page.getByTestId('session-error')).toBeVisible();
  await expect(page.getByTestId('apply-form')).toHaveCount(0);

  await page.unroute('**/api/v1/auth/session');
  await page.getByTestId('session-retry').click();
  await page.getByTestId(`apply-btn-${jobId}`).click();
  await expect(page.getByTestId('apply-success')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'You applied' })).toBeFocused();
});

test('text typed while a message is sending stays in the box', async ({ page, request }) => {
  const candidate = await registerAccount(request, 'send-keeps-text');
  await useSession(page, candidate);
  // The thread is mocked: only the composer's behaviour is under test.
  await page.route('**/api/v1/threads/t-1', (route) =>
    route.fulfill({
      status: 200,
      json: { thread: { id: 't-1' }, participants: [], messages: [] },
    })
  );
  let held: Route | null = null;
  await page.route('**/api/v1/threads/t-1/messages', (route) => {
    held = route;
  });
  await page.goto('/messages/t-1');
  const box = page.getByTestId('message-input');
  const send = page.getByTestId('message-send');
  await box.fill('First message.');
  await send.click();
  await expect(send).toHaveText('Sending…');
  await box.press('End');
  await box.pressSequentially(' And a second thought');
  await held!.fulfill({ status: 201, json: {} });
  await expect(box).toHaveValue('And a second thought');

  // Emptying the box does not drop focus from the button.
  await send.focus();
  await send.click();
  await held!.fulfill({ status: 201, json: {} });
  await expect(box).toHaveValue('');
  await expect(send).toBeFocused();
});

test('a withdrawn application leaves the job open to apply again (ADR-051)', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 're-apply');
  const headers = { authorization: `Bearer ${candidate.token}` };
  const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, { headers, data: {} });
  expect(applied.status()).toBe(201);
  const applicationId = (await applied.json()).application.id;
  const withdrawn = await request.post(`${API_BASE}/applications/${applicationId}/transition`, {
    headers,
    data: { applicationId, targetState: 'withdrawn' },
  });
  expect(withdrawn.ok()).toBeTruthy();
  await useSession(page, candidate);

  await page.goto(`/jobs/${jobId}`);
  await expect(page.getByTestId('apply-earlier')).toContainText(
    'You withdrew your earlier application'
  );
  await page.getByTestId(`apply-btn-${jobId}`).click();
  await expect(page.getByTestId('apply-success')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'You applied' })).toBeFocused();
  await expect(page.getByTestId(`apply-status-${jobId}`)).toHaveText('Submitted');

  await page.reload();
  await expect(page.getByTestId('apply-done')).toBeVisible();
  await expect(page.getByTestId('apply-form')).toHaveCount(0);
});
