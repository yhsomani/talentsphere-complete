/**
 * J-02 Apply → Track → Hire against the acceptance contract (T-105,
 * docs/quality/TESTING.md §5): the cases the happy-path specs
 * (`core-loop`, `offer-to-hire`) leave out. Every screen, two people, real API.
 */
import AxeBuilder from '@axe-core/playwright';
import { test, expect, type APIRequestContext, type Browser, type Page } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession, type TestAccount } from './fixtures.js';

const bearer = (account: TestAccount) => ({ authorization: `Bearer ${account.token}` });

async function setJobStatus(
  request: APIRequestContext,
  recruiter: TestAccount,
  jobId: string,
  status: string
) {
  const res = await request.patch(`${API_BASE}/jobs/${jobId}/status`, {
    headers: bearer(recruiter),
    data: { status },
  });
  expect(res.status()).toBe(200);
}

async function applyByApi(request: APIRequestContext, candidate: TestAccount, jobId: string) {
  // As the page does it: the note is autosaved before it is sent.
  const draft = await request.put(`${API_BASE}/jobs/${jobId}/draft`, {
    headers: bearer(candidate),
    data: { coverLetter: 'First application.' },
  });
  expect(draft.status()).toBe(200);
  const res = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
    headers: bearer(candidate),
    data: { coverLetter: 'First application.' },
  });
  expect(res.status()).toBe(201);
  return (await res.json()).application.id as string;
}

async function moveByApi(
  request: APIRequestContext,
  actor: TestAccount,
  applicationId: string,
  ...states: string[]
) {
  for (const targetState of states) {
    const res = await request.post(`${API_BASE}/applications/${applicationId}/transition`, {
      headers: bearer(actor),
      data: { applicationId, targetState },
    });
    expect(res.status(), targetState).toBe(200);
  }
}

const TO_OFFER = ['in_review', 'shortlisted', 'interviewing', 'offered'];

async function pageFor(browser: Browser, account: TestAccount, options = {}): Promise<Page> {
  const page = await (await browser.newContext(options)).newPage();
  await useSession(page, account);
  return page;
}

for (const ending of ['withdrawn', 'rejected'] as const) {
  test(`a person can apply again after the first application was ${ending} (ADR-051)`, async ({
    page,
    request,
  }) => {
    const job = await publishJob(request, {});
    const candidate = await registerAccount(request, `again-${ending}`);
    const first = await applyByApi(request, candidate, job.jobId);
    await moveByApi(request, ending === 'withdrawn' ? candidate : job.recruiter, first, ending);
    await useSession(page, candidate);

    await page.goto(`/jobs/${job.jobId}`);
    // The earlier answer stays visible: applying again is a choice, not a surprise.
    await expect(page.getByTestId('apply-earlier')).toContainText(
      ending === 'withdrawn' ? 'You withdrew' : 'did not move forward'
    );
    await expect(page.getByTestId('apply-cover-letter')).toHaveValue('');
    await page.getByTestId('apply-cover-letter').fill('Second application.');
    await expect(page.getByTestId('apply-draft-status')).toHaveText('Draft saved.');
    await page.reload();
    await expect(page.getByTestId('apply-cover-letter')).toHaveValue('Second application.');
    await page.getByTestId(`apply-btn-${job.jobId}`).click();
    await expect(page.getByTestId('apply-done')).toBeVisible();
    await expect(page.getByTestId(`apply-status-${job.jobId}`)).toHaveText('Submitted');

    await page.goto('/applications');
    await expect(page.getByTestId('applications-active').locator('li')).toHaveCount(1);
    await expect(page.getByTestId('applications-closed').locator('li')).toHaveCount(1);
  });
}

test('a job paused while someone writes says so plainly and keeps their note', async ({
  page,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'paused-midway');
  await useSession(page, candidate);
  await page.goto(`/jobs/${job.jobId}`);
  const note = page.getByTestId('apply-cover-letter');
  await note.fill('Written while the job was open.');

  await setJobStatus(request, job.recruiter, job.jobId, 'paused');
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  const error = page.getByTestId('apply-error');
  await expect(error).toHaveText('This job is not accepting applications right now.');
  await expect(note).toHaveValue('Written while the job was open.');

  await setJobStatus(request, job.recruiter, job.jobId, 'published');
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();
});

test('a job closed after someone applied keeps their application and its next steps', async ({
  browser,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'closed-after', 'candidate', 'Cleo Closed');
  await applyByApi(request, candidate, job.jobId);
  await setJobStatus(request, job.recruiter, job.jobId, 'closed');

  const theirs = await pageFor(browser, candidate);
  await theirs.goto('/applications');
  const row = theirs.getByTestId('applications-active').locator('li');
  await expect(row).toContainText(job.title);
  await expect(row).toContainText('Submitted');

  const team = await pageFor(browser, job.recruiter);
  await team.goto(`/hiring/jobs/${job.jobId}`);
  const applicant = team.locator('[data-testid^="applicant-"]', { hasText: 'Cleo Closed' });
  await applicant.getByRole('button', { name: 'Start review' }).click();
  await expect(applicant).toContainText('In review');
});

test('a failed send keeps the newest note, even when the person then leaves', async ({
  page,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'failed-send');
  await useSession(page, candidate);
  await page.route('**/jobs/*/apply', (route) => route.abort('internetdisconnected'));
  await page.goto(`/jobs/${job.jobId}`);
  await page.getByTestId('apply-cover-letter').fill('The last thing I wrote.');
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  await expect(page.getByTestId('apply-error')).toContainText('Could not reach TalentSphere');

  await page.getByTestId('nav-jobs').first().click();
  await expect(page).toHaveURL(/\/jobs$/);
  await page.goto(`/jobs/${job.jobId}`);
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('The last thing I wrote.');
});

test('accepting again after the reply was lost shows the hire, not an error', async ({
  page,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'lost-reply');
  const id = await applyByApi(request, candidate, job.jobId);
  await moveByApi(request, job.recruiter, id, ...TO_OFFER);
  await useSession(page, candidate);

  // The server records the first accept, but the answer never arrives.
  let calls = 0;
  await page.route('**/applications/*/transition', async (route) => {
    calls += 1;
    if (calls > 1) return route.continue();
    await route.fetch();
    return route.abort('connectionreset');
  });
  await page.goto('/applications');
  await page.getByTestId(`accept-offer-${id}`).click();
  await page.getByTestId('confirm-accept-offer').click();
  await expect(page.getByTestId('applications-closed')).toContainText('Hired');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('an offer that changed while the dialog was open shows what happened', async ({
  page,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'changed-offer');
  const id = await applyByApi(request, candidate, job.jobId);
  await moveByApi(request, job.recruiter, id, ...TO_OFFER);
  await useSession(page, candidate);
  await page.goto('/applications');
  await page.getByTestId(`accept-offer-${id}`).click();

  await moveByApi(request, job.recruiter, id, 'rejected');
  await page.getByTestId('confirm-accept-offer').click();
  await expect(page.getByTestId('applications-notice')).toContainText(
    'This application changed before your answer arrived'
  );
  await expect(page.getByTestId('applications-closed')).toContainText('Not selected');
  await expect(page.locator('main')).not.toContainText('BR-');
});

test('two teammates moving one applicant: the second sees where they are now', async ({
  browser,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'two-teammates', 'candidate', 'Tess Teammates');
  const id = await applyByApi(request, candidate, job.jobId);
  const team = await pageFor(browser, job.recruiter);
  await team.goto(`/hiring/jobs/${job.jobId}`);
  const applicant = team.getByTestId(`applicant-${id}`);
  await expect(applicant).toContainText('Submitted');

  await moveByApi(request, job.recruiter, id, 'in_review', 'shortlisted');
  await applicant.getByRole('button', { name: 'Start review' }).click();
  await expect(applicant).toContainText('Shortlisted');
  const error = team.getByTestId('pipeline-error');
  await expect(error).toContainText('Tess Teammates');
  await expect(error).not.toContainText('BR-');
  await expect(error).not.toContainText('in_review');
});

test('each screen of the journey says when it cannot load, and recovers', async ({
  browser,
  request,
}) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'cannot-load');
  await applyByApi(request, candidate, job.jobId);
  const started = await request.post(`${API_BASE}/threads`, {
    headers: { authorization: `Bearer ${job.recruiter.token}` },
    data: { recipientId: candidate.profile.id, subject: job.title, initialMessage: job.title },
  });
  expect(started.status()).toBe(201);
  const threadId = (await started.json()).thread.id;
  const screens = [
    { who: candidate, path: '/jobs', api: '**/api/v1/jobs?*' },
    { who: candidate, path: `/jobs/${job.jobId}`, api: `**/api/v1/jobs/${job.jobId}` },
    { who: candidate, path: '/applications', api: '**/api/v1/applications/my' },
    { who: candidate, path: '/notifications', api: '**/api/v1/notifications*' },
    { who: candidate, path: '/messages', api: '**/api/v1/threads' },
    {
      who: candidate,
      path: `/messages/${threadId}`,
      api: `**/api/v1/threads/${threadId}`,
    },
    { who: job.recruiter, path: '/hiring', api: '**/api/v1/organizations/*/jobs*' },
    {
      who: job.recruiter,
      path: `/hiring/jobs/${job.jobId}`,
      api: `**/api/v1/jobs/${job.jobId}/applications`,
    },
  ];
  for (const failure of ['offline', 'server'] as const) {
    for (const { who, path, api } of screens) {
      await test.step(`${path}, ${failure}`, async () => {
        const page = await pageFor(browser, who);
        await page.route(api, (route) =>
          failure === 'offline'
            ? route.abort('internetdisconnected')
            : route.fulfill({ status: 500, json: { error: { message: 'pg: relation missing' } } })
        );
        await page.goto(path);
        const retry = page.locator('main').getByRole('button', { name: 'Try again' }).first();
        await expect(retry).toBeVisible();
        await expect(page.locator('main')).not.toContainText('pg: relation');
        await page.unroute(api);
        await retry.click();
        await expect(retry).toHaveCount(0);
        await expect(page.locator('main')).toContainText(
          path === '/notifications' ? 'Notifications' : job.title
        );
        await page.context().close();
      });
    }
  }
});

/** Presses Tab until the wanted control has focus; fails when it is never reached. */
async function tabTo(page: Page, testId: string) {
  for (let i = 0; i < 80; i += 1) {
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
    if (focused === testId) return;
    await page.keyboard.press('Tab');
  }
  throw new Error(`Keyboard focus never reached ${testId}`);
}

async function expectNoAxeViolations(page: Page, where: string) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    where
  ).toEqual([]);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow, `${where} scrolls sideways`).toBeLessThanOrEqual(0);
}

for (const width of [360, 1280]) {
  test(`apply, offer and accept work by keyboard alone at ${width} px`, async ({
    browser,
    request,
  }) => {
    const job = await publishJob(request, {});
    const candidate = await registerAccount(request, `keys-${width}`, 'candidate', 'Kai Keys');
    const viewport = { width, height: 800 };
    const theirs = await pageFor(browser, candidate, { viewport });
    const team = await pageFor(browser, job.recruiter, { viewport });

    await theirs.goto(`/jobs/${job.jobId}`);
    await expect(theirs.getByTestId('apply-form')).toBeVisible();
    await expectNoAxeViolations(theirs, 'apply form');
    await tabTo(theirs, 'apply-cover-letter');
    await theirs.keyboard.type('Typed without a mouse.');
    await tabTo(theirs, `apply-btn-${job.jobId}`);
    await theirs.keyboard.press('Enter');
    await expect(theirs.getByTestId('apply-done')).toBeVisible();
    await expectNoAxeViolations(theirs, 'application sent');

    await team.goto(`/hiring/jobs/${job.jobId}`);
    const card = team.locator('li[data-testid^="applicant-"]', { hasText: 'Kai Keys' });
    await expect(card).toBeVisible();
    const id = (await card.getAttribute('data-testid'))!.replace('applicant-', '');
    for (const [state, label] of [
      ['in_review', 'In review'],
      ['shortlisted', 'Shortlisted'],
      ['interviewing', 'Interviewing'],
      ['offered', 'Offer made'],
    ]) {
      await tabTo(team, `move-${state}-${id}`);
      await team.keyboard.press('Enter');
      if (state === 'offered') {
        // An offer cannot be moved back, so the pipeline asks first.
        await tabTo(team, 'confirm-accept');
        await team.keyboard.press('Enter');
      }
      await expect(team.getByTestId(`applicant-status-${id}`)).toHaveText(label);
      // The pressed button is replaced; the keyboard must stay with this applicant.
      await expect
        .poll(() => card.evaluate((el) => el.contains(document.activeElement)), {
          message: `focus after ${state}`,
        })
        .toBe(true);
    }
    await expectNoAxeViolations(team, 'pipeline');

    await theirs.goto('/applications');
    await expect(theirs.getByTestId(`accept-offer-${id}`)).toBeVisible();
    await expectNoAxeViolations(theirs, 'offer');
    await tabTo(theirs, `accept-offer-${id}`);
    await theirs.keyboard.press('Enter');
    await expect(theirs.getByRole('dialog')).toBeVisible();
    await expectNoAxeViolations(theirs, 'accept dialog');
    await tabTo(theirs, 'confirm-accept-offer');
    await theirs.keyboard.press('Enter');
    await expect(theirs.getByTestId('applications-closed')).toContainText('Hired');
    await expect(theirs.locator('#closed-heading')).toBeFocused();
  });
}

test('focus and announcements follow what just happened', async ({ page, request }) => {
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'announce');
  await useSession(page, candidate);
  await page.goto(`/jobs/${job.jobId}`);
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();
  // The form that held focus is gone: focus moves to the result instead of the page body.
  await expect(page.getByTestId('apply-done').getByRole('heading')).toBeFocused();

  await page.context().clearCookies();
  await useSession(page, job.recruiter);
  await page.goto(`/hiring/jobs/${job.jobId}`);
  const card = page.locator('li[data-testid^="applicant-"]');
  await card.getByRole('button', { name: 'Start review' }).click();
  await expect(page.getByTestId('pipeline-announcement')).toHaveText(
    'Casey Candidate is now: In review.'
  );
  // Someone who leaves the list takes their card with them; the filter is the nearest place left.
  await card.getByRole('button', { name: 'Don’t move forward' }).click();
  await page.getByTestId('confirm-reject').click();
  await expect(card).toHaveCount(0);
  await expect(page.getByTestId('pipeline-filter-active')).toBeFocused();
  await expect(page.getByTestId('pipeline-announcement')).toHaveText(
    'Casey Candidate is now: Not selected.'
  );
});
