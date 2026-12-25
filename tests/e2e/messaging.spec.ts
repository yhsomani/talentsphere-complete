/**
 * A hiring team and an applicant talk to each other (2026-10-11). Before,
 * messaging existed only in the API — no screen — and anyone could message
 * anyone. Now a recruiter messages an applicant from their card, the
 * candidate hears about it, replies from Messages, and the recruiter sees
 * the reply. Both sides drive the real UI.
 */
import { test, expect } from '@playwright/test';
import { API_BASE, PASSWORD, publishJob, registerAccount, useSession } from './fixtures.js';

test('a recruiter messages an applicant, the candidate replies, both see the conversation', async ({
  browser,
  request,
}) => {
  const { jobId, title, recruiter } = await publishJob(request);
  const candidate = await registerAccount(request, 'msg-candidate', 'candidate', 'Casey Candidate');
  const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: {},
  });
  expect(applied.status()).toBe(201);
  const applicationId = (await applied.json()).application.id;

  // Recruiter: from the applicant's card.
  const rita = await (await browser.newContext()).newPage();
  await useSession(rita, recruiter);
  await rita.goto(`/hiring/jobs/${jobId}`);
  await rita.getByRole('button', { name: 'Message Casey Candidate' }).click();
  const dialog = rita.getByRole('dialog', { name: 'Message Casey Candidate' });
  await expect(dialog).toContainText(`About ${title}.`);
  await dialog.getByLabel('Message').fill('Thanks for applying — are you free on Thursday?');
  await dialog.getByRole('button', { name: 'Send' }).click();
  await rita.waitForURL('**/messages/**');
  await expect(rita.locator('h1')).toHaveText('Casey Candidate');
  await expect(rita.getByTestId('conversation-messages')).toContainText(
    'Thanks for applying — are you free on Thursday?'
  );
  const conversationUrl = rita.url();
  expect(applicationId).toBeTruthy();

  // Candidate, on a phone: the bell counts it, Messages lists it as new.
  const caseyContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const casey = await caseyContext.newPage();
  await useSession(casey, candidate);
  await casey.goto('/dashboard');
  await expect(casey.getByTestId('bar-notifications')).toHaveAccessibleName(
    'Notifications 1 unread'
  );
  await casey.goto('/messages');
  const row = casey.getByTestId('messages-list').getByRole('link');
  await expect(row).toHaveCount(1);
  await expect(row).toContainText('Rita Recruiter');
  await expect(row).toContainText(title);
  await expect(row).toContainText('1 new');
  await row.click();
  await expect(casey.locator('h1')).toHaveText('Rita Recruiter');
  await expect(casey.getByTestId('conversation-messages')).toContainText('free on Thursday?');
  // Reading it cleared the bell too.
  await expect(casey.getByTestId('bar-notifications')).toHaveAccessibleName('Notifications');
  const overflow = await casey.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBe(0);

  await casey.getByLabel('Your message').fill('Thursday works for me.');
  await casey.getByRole('button', { name: 'Send' }).click();
  await expect(casey.getByLabel('Your message')).toHaveValue('');
  const mine = casey.locator('[data-mine="true"]');
  await expect(mine).toHaveCount(1);
  await expect(mine).toContainText('You');
  await expect(mine).toContainText('Thursday works for me.');

  // Recruiter sees the reply (on return to the conversation).
  await rita.goto(conversationUrl);
  await expect(rita.getByTestId('conversation-messages')).toContainText('Thursday works for me.');
  await expect(rita.locator('[data-mine="false"]')).toContainText('Casey Candidate');
});

// Until the session profile has loaded the page cannot tell whose messages are
// whose. It used to treat every message as someone else's in that window, so a
// person's own message flashed up under their own name on the wrong side. It
// must wait for the session instead (and the check below must not depend on
// how fast the session answers).
test('a conversation never shows your own message as someone else’s while the session loads', async ({
  browser,
  request,
}) => {
  const { jobId, recruiter } = await publishJob(request);
  const candidate = await registerAccount(
    request,
    'msg-late-session',
    'candidate',
    'Casey Candidate'
  );
  const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: {},
  });
  expect(applied.status()).toBe(201);
  const started = await request.post(`${API_BASE}/threads`, {
    headers: { authorization: `Bearer ${recruiter.token}` },
    data: {
      recipientId: candidate.profile.id,
      initialMessage: 'Are you free on Thursday?',
      clientMessageId: 'late-session-first',
    },
  });
  expect(started.ok()).toBe(true);
  const threadId = (await started.json()).thread.id as string;
  const replied = await request.post(`${API_BASE}/threads/${threadId}/messages`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: { content: 'Thursday works for me.' },
  });
  expect(replied.ok()).toBe(true);

  const rita = await (await browser.newContext()).newPage();
  await useSession(rita, recruiter);
  // Record any moment a message under the viewer's own name is marked as
  // someone else's, however briefly it is on screen.
  await rita.addInitScript(() => {
    (window as unknown as { __mislabelled: boolean }).__mislabelled = false;
    const look = () => {
      for (const item of document.querySelectorAll('[data-mine="false"]')) {
        if (item.textContent?.includes('Rita Recruiter')) {
          (window as unknown as { __mislabelled: boolean }).__mislabelled = true;
        }
      }
    };
    new MutationObserver(look).observe(document, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
    });
  });
  // Hold the session answer back until the conversation itself has arrived.
  let releaseSession!: () => void;
  const sessionHeld = new Promise<void>((resolve) => {
    releaseSession = resolve;
  });
  await rita.route('**/api/v1/auth/session', async (route) => {
    await sessionHeld;
    await route.continue();
  });
  const threadLoaded = rita.waitForResponse(
    (res) => res.url().endsWith(`/api/v1/threads/${threadId}`) && res.request().method() === 'GET'
  );
  await rita.goto(`/messages/${threadId}`);
  await (await threadLoaded).finished();
  // Let the page draw whatever it is going to draw with the conversation in hand.
  await rita.evaluate(
    () =>
      new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())))
  );
  releaseSession();

  await expect(rita.getByTestId('conversation-messages')).toContainText('Thursday works for me.');
  await expect(rita.locator('[data-mine="true"]')).toHaveCount(1);
  await expect(rita.locator('[data-mine="true"]')).toContainText('You');
  await expect(rita.locator('[data-mine="false"]')).toHaveCount(1);
  await expect(rita.locator('[data-mine="false"]')).toContainText('Casey Candidate');
  expect(
    await rita.evaluate(() => (window as unknown as { __mislabelled: boolean }).__mislabelled)
  ).toBe(false);
});

// A conversation or an applicant list that does not exist, or that belongs to
// someone else, will not exist on a second try. Offering "Try again" there is a
// button that cannot work; the job and course pages already send the person
// back instead.
test('a missing conversation or hiring job says so and offers no retry', async ({
  page,
  request,
}) => {
  const { recruiter } = await publishJob(request);
  const unknownId = '00000000-0000-4000-8000-000000000123';

  await useSession(page, recruiter);
  await page.goto(`/messages/${unknownId}`);
  await expect(page.getByTestId('conversation-error')).toContainText(
    'does not exist, or you are not part of it'
  );
  await expect(page.getByTestId('load-error-retry')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'All messages' })).toBeVisible();

  await page.goto(`/hiring/jobs/${unknownId}`);
  await expect(page.getByTestId('hiring-job-error')).toContainText(
    'does not exist or belongs to another company'
  );
  await expect(page.getByTestId('load-error-retry')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Back to hiring' })).toBeVisible();
});

test('nobody can write to a person who deleted their account', async ({ page, request }) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'gone');
  const as = (token: string) => ({ authorization: `Bearer ${token}` });
  const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: as(candidate.token),
    data: {},
  });
  expect(applied.status()).toBe(201);
  const started = await request.post(`${API_BASE}/threads`, {
    headers: as(job.recruiter.token),
    data: { recipientId: candidate.profile.id, initialMessage: 'Shall we talk?' },
  });
  expect(started.status()).toBe(201);
  const threadId = (await started.json()).thread.id;
  const erased = await request.post(`${API_BASE}/settings/erasure/execute`, {
    headers: as(candidate.token),
    data: { currentPassword: PASSWORD },
  });
  expect(erased.status()).toBe(200);

  await useSession(page, job.recruiter);
  await page.goto(`/messages/${threadId}`);
  await expect(page.getByTestId('conversation-ended')).toBeVisible();
  await expect(page.getByTestId('conversation-messages')).toContainText('Shall we talk?');
  await expect(page.getByTestId('message-form')).toHaveCount(0);
});

test('a message being written stays readable when the other person deletes their account', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'going');
  const as = (token: string) => ({ authorization: `Bearer ${token}` });
  await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: as(candidate.token),
    data: {},
  });
  const started = await request.post(`${API_BASE}/threads`, {
    headers: as(job.recruiter.token),
    data: { recipientId: candidate.profile.id, initialMessage: 'Shall we talk?' },
  });
  await useSession(page, job.recruiter);
  await page.goto(`/messages/${(await started.json()).thread.id}`);
  await page.getByTestId('message-input').fill('A long answer.');
  const erased = await request.post(`${API_BASE}/settings/erasure/execute`, {
    headers: as(candidate.token),
    data: { currentPassword: PASSWORD },
  });
  expect(erased.status()).toBe(200);
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(page.getByTestId('conversation-ended')).toBeVisible();
  await expect(page.getByTestId('message-input')).toHaveValue('A long answer.');
  await expect(page.getByTestId('message-input')).toBeFocused();
  await expect(page.getByTestId('message-send')).toHaveCount(0);
});
