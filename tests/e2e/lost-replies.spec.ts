/**
 * What the hiring and message pages show when a reply is lost, arrives late or
 * belongs to another company. The request did its work on the server in every
 * one of these; the page must say so rather than guess.
 */
import { test, expect, type Page, type Route } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession, type TestAccount } from './fixtures.js';

const auth = (account: TestAccount) => ({ authorization: `Bearer ${account.token}` });

/** The server does the work; the browser never hears about it. */
const loseReply = async (route: Route) => {
  await route.fetch();
  await route.abort('connectionreset');
};

/** Holds the first matching reply back until `release` is called. */
const holdFirst = async (page: Page, url: string, isIt = (_route: Route) => true) => {
  let release = () => {};
  const held = new Promise<void>((done) => (release = done));
  let answered = () => {};
  const done = new Promise<void>((resolve) => (answered = resolve));
  let first = true;
  await page.route(url, async (route) => {
    if (!first || !isIt(route)) return route.continue();
    first = false;
    const response = await route.fetch();
    await held;
    await route.fulfill({ response });
    answered();
  });
  return { release, done };
};

async function fillJob(page: Page, title: string) {
  await page.getByTestId('post-job-btn').click();
  await page.getByTestId('job-title').fill(title);
  await page.getByTestId('job-location').fill('Porto');
  await page.getByTestId('job-description').fill('Keep the release pipeline green.');
  await page.locator('#job-salary-min').fill('50000');
  await page.locator('#job-salary-max').fill('70000');
}

const rowsOf = (page: Page, title: string) =>
  page.getByTestId('hiring-jobs').locator('li', { hasText: title });

test.describe('Posting a job when a reply is lost', () => {
  let recruiter: TestAccount;
  test.beforeEach(async ({ page, request }) => {
    recruiter = (await publishJob(request)).recruiter;
    await useSession(page, recruiter);
    await page.goto('/hiring');
  });

  test('a published job is not called a draft', async ({ page }) => {
    await page.route('**/api/v1/jobs/*/status', loseReply, { times: 1 });
    await fillJob(page, 'Lost publish reply');
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('hiring-notice')).toContainText('is published');
    await expect(rowsOf(page, 'Lost publish reply')).toContainText('Published');
  });

  test('a created job is not created twice', async ({ page }) => {
    await page.route('**/api/v1/jobs', loseReply, { times: 1 });
    await fillJob(page, 'Lost create reply');
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('hiring-notice')).toContainText('is published');
    await expect(rowsOf(page, 'Lost create reply')).toHaveCount(1);
  });

  test('a retry after the connection comes back finds the job of the first try', async ({
    page,
  }) => {
    let creates = 0;
    let offline = false;
    await page.route('**/api/v1/jobs', async (route) => {
      creates += 1;
      offline = true;
      await loseReply(route);
    });
    await page.route('**/api/v1/organizations/*/jobs', (route) =>
      offline ? route.abort('internetdisconnected') : route.continue()
    );
    await fillJob(page, 'Connection dropped');
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('job-form-error')).toContainText('Could not reach TalentSphere');
    // It may be saved with these details, so they cannot be changed now.
    await expect(page.getByTestId('job-form-error')).toContainText('locked until we can check');
    await expect(page.getByTestId('job-title')).toBeDisabled();

    // Still offline: nobody can tell, so nothing is sent.
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('job-form-error')).toContainText('could not check whether');

    offline = false;
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('hiring-notice')).toContainText('is published');
    await expect(rowsOf(page, 'Connection dropped')).toHaveCount(1);
    expect(creates).toBe(1);
  });

  test('a job that is still being saved cannot be changed and sent again', async ({ page }) => {
    // The reply is lost, and the list does not show the job yet.
    let creates = 0;
    let hidden = false;
    await page.route('**/api/v1/jobs', async (route) => {
      creates += 1;
      hidden = true;
      await expect(page.getByTestId('job-title')).toBeDisabled();
      await loseReply(route);
    });
    await page.route('**/api/v1/organizations/*/jobs', async (route) => {
      if (!hidden) return route.continue();
      hidden = false;
      const response = await route.fetch();
      const body = await response.json();
      body.jobs = body.jobs.filter((job: { title: string }) => job.title !== 'Slow save');
      await route.fulfill({ response, json: body });
    });
    await fillJob(page, 'Slow save');
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('job-form-error')).toContainText('locked until we can check');
    await expect(page.getByTestId('job-title')).toBeDisabled();
    await page.getByTestId('job-submit').click();
    await expect(page.getByTestId('hiring-notice')).toContainText('is published');
    await expect(rowsOf(page, 'Slow save')).toHaveCount(1);
    expect(creates).toBe(1);
  });

  test('a job that was paused is shown as paused', async ({ page }) => {
    await page.route('**/api/v1/jobs/*/status', loseReply, { times: 1 });
    await page.locator('[data-testid^="job-action-paused-"]').click();
    await expect(page.getByTestId('hiring-notice')).toContainText('is paused');
  });
});

test('Back to another company never shows the last company’s jobs', async ({ page, request }) => {
  const { recruiter, orgId, title } = await publishJob(request);
  const other = await request.post(`${API_BASE}/organizations`, {
    headers: auth(recruiter),
    data: { name: 'Second Company', slug: `second-${Date.now()}` },
  });
  expect(other.status()).toBe(201);
  const otherId = (await other.json()).organization.id;
  await useSession(page, recruiter);
  await page.goto(`/hiring?org=${otherId}`);
  await expect(page.getByText('No jobs posted yet')).toBeVisible();
  await page.getByLabel('Company').selectOption(orgId);
  await expect(rowsOf(page, title)).toHaveCount(1);

  const { release } = await holdFirst(page, `**/api/v1/organizations/${otherId}/jobs`);
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Hiring at Second Company');
  await expect(page.getByText('Loading your jobs…')).toBeVisible();
  await expect(page.getByTestId('hiring-jobs')).toHaveCount(0);
  release();
  await expect(page.getByText('No jobs posted yet')).toBeVisible();
});

test('a hiring manager is not offered changes to the job that are refused', async ({
  page,
  request,
}) => {
  const { recruiter, orgId, jobId } = await publishJob(request);
  const manager = await registerAccount(request, 'manager', 'recruiter', 'Mia Manager');
  const added = await request.post(`${API_BASE}/organizations/${orgId}/members`, {
    headers: auth(recruiter),
    data: { userId: manager.user.id, role: 'hiring_manager' },
  });
  expect(added.status(), await added.text()).toBe(201);

  await useSession(page, manager);
  await page.goto(`/hiring/jobs/${jobId}`);
  await expect(page.getByTestId('pipeline-filter-active')).toBeVisible();
  await expect(page.getByTestId('job-action-closed')).toHaveCount(0);

  await useSession(page, recruiter);
  await page.goto(`/hiring/jobs/${jobId}`);
  await expect(page.getByTestId('job-action-closed')).toBeVisible();
});

test('a late reply does not take a newer message away', async ({ page, request }) => {
  const { recruiter, jobId } = await publishJob(request);
  const person = await registerAccount(request, 'late');
  await request.post(`${API_BASE}/jobs/${jobId}/apply`, { headers: auth(person), data: {} });
  const started = await request.post(`${API_BASE}/threads`, {
    headers: auth(recruiter),
    data: { recipientId: person.profile.id, initialMessage: 'Hello' },
  });
  const threadId = (await started.json()).thread.id;
  await useSession(page, recruiter);
  await page.goto(`/messages/${threadId}`);
  await expect(page.getByTestId('conversation-messages')).toContainText('Hello');

  // A check that started before the message was sent answers after it.
  const { release, done } = await holdFirst(page, `**/api/v1/threads/${threadId}`);
  const asked = page.waitForRequest(`**/api/v1/threads/${threadId}`);
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await asked;
  // The held reply is read before the send, so it does not hold the message.
  await page.waitForTimeout(300);
  await page.getByTestId('message-input').fill('Sent in between');
  await page.getByTestId('message-send').click();
  await expect(page.getByTestId('conversation-messages')).toContainText('Sent in between');
  release();
  await done;
  await page.waitForTimeout(300);
  await expect(page.getByTestId('conversation-messages')).toContainText('Sent in between');
});

test('a late reply does not undo a newer move of another applicant', async ({ page, request }) => {
  const { recruiter, jobId } = await publishJob(request);
  const ids: string[] = [];
  for (const name of ['First Applicant', 'Second Applicant']) {
    const person = await registerAccount(request, 'mover', 'candidate', name);
    const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
      headers: auth(person),
      data: {},
    });
    ids.push((await applied.json()).application.id);
  }
  await useSession(page, recruiter);
  await page.goto(`/hiring/jobs/${jobId}`);
  const start = (id: string) =>
    page.getByTestId(`applicant-${id}`).getByRole('button', { name: /Start review/ });
  await expect(start(ids[1]!)).toBeVisible();

  // The refresh after the first move is slow; the second move is done by then.
  const { release, done } = await holdFirst(page, `**/api/v1/jobs/${jobId}/applications`);
  const refresh = page.waitForRequest(`**/api/v1/jobs/${jobId}/applications`);
  await start(ids[0]!).click();
  await refresh;
  await page.waitForTimeout(300);
  const refreshed = page.waitForResponse(`**/api/v1/jobs/${jobId}/applications`);
  await start(ids[1]!).click();
  await refreshed;
  await expect(page.getByTestId('pipeline-announcement')).toContainText('Second Applicant');
  release();
  await done;
  await page.waitForTimeout(300);
  await expect(start(ids[1]!)).toHaveCount(0);
});

test.describe('Go to page (Ctrl+K)', () => {
  test('asks before it leaves typed text behind', async ({ page, request }) => {
    await useSession(page, await registerAccount(request, 'palette'));
    await page.goto('/profile');
    await page.getByLabel('Headline').fill('Not saved yet');
    const go = async (accept: boolean) => {
      await page.keyboard.press('Control+K');
      await page.getByTestId('command-palette-input').fill('sett');
      const asked = page.waitForEvent('dialog');
      const pressed = page.keyboard.press('Enter');
      const dialog = await asked;
      expect(dialog.message()).toContain('has not been saved');
      await (accept ? dialog.accept() : dialog.dismiss());
      await pressed;
    };
    await go(false);
    await expect(page.getByLabel('Headline')).toHaveValue('Not saved yet');
    await expect(page.getByTestId('command-palette')).toBeHidden();
    await go(true);
    await expect(page).toHaveURL(/\/settings$/);
  });

  test('does not open over another dialog', async ({ page, request }) => {
    await useSession(page, (await publishJob(request)).recruiter);
    await page.goto('/hiring');
    await page.getByTestId('post-job-btn').click();
    await page.getByTestId('job-title').fill('Half written');
    await page.keyboard.press('Control+K');
    await expect(page.getByTestId('command-palette')).toHaveCount(0);
    await expect(page.getByTestId('job-title')).toHaveValue('Half written');
  });
});
