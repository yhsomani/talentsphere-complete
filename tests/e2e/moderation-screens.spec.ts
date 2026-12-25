import AxeBuilder from '@axe-core/playwright';
import { test, expect, type APIRequestContext, type Page } from '@playwright/test';
import { createSessionToken } from '../../packages/domain/src/index.js';
import {
  API_BASE,
  publishJob,
  registerAccount,
  useSession,
  type PublishedJob,
  type TestAccount,
} from './fixtures.js';
import { grantPlatformAdmin } from '../helpers/admins.js';

// Reporting and moderating through the screens (F-24, F-17, T-103). The rules
// themselves are tested through the API in moderation.spec.ts.

const bearer = (token: string) => ({ authorization: `Bearer ${token}` });

async function staff(
  request: APIRequestContext,
  role: 'moderator' | 'platform_admin'
): Promise<TestAccount> {
  const account = await registerAccount(request, role);
  const root = createSessionToken(crypto.randomUUID(), `root.${Date.now()}@talentsphere.internal`, [
    'platform_admin',
  ]);
  const give = async (token: string) => {
    const res = await request.patch(`${API_BASE}/admin/users/${account.user.id}/roles`, {
      headers: bearer(token),
      data: { roles: [role] },
    });
    return res.status();
  };
  if (role === 'platform_admin') await grantPlatformAdmin(give);
  else expect(await give(root)).toBe(200);
  return account;
}

async function reportAccount(
  request: APIRequestContext,
  reporter: TestAccount,
  target: TestAccount
): Promise<string> {
  const res = await request.post(`${API_BASE}/moderation/reports`, {
    headers: bearer(reporter.token),
    data: { targetType: 'user', targetId: target.user.id, reason: 'harassment' },
  });
  expect(res.status()).toBe(201);
  return (await res.json()).report.id;
}

async function decide(page: Page, reportId: string, action: string, notes: string) {
  const row = page.getByTestId(`report-${reportId}`);
  await row.getByTestId('report-decide').click();
  await row.getByTestId('decide-action').selectOption(action);
  await row.getByTestId('decide-notes').fill(notes);
  await row.getByTestId('decide-submit').click();
}

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
}

test.describe('E2E: report and moderation screens (F-24, F-17)', () => {
  test('a reported job is closed by a moderator, and the reporter sees the outcome', async ({
    page,
    request,
  }) => {
    const job: PublishedJob = await publishJob(request);
    const candidate = await registerAccount(request, 'reporter');
    const moderator = await staff(request, 'moderator');

    await useSession(page, candidate);
    await page.goto(`/jobs/${job.jobId}`);
    await page.getByTestId('report-job').click();
    const dialog = page.getByRole('dialog', { name: 'Report this job' });
    await expect(dialog).toBeVisible();

    // A reason is needed before anything is sent.
    await page.getByTestId('report-submit').click();
    await expect(dialog).toContainText('Choose a reason.');
    await page.getByTestId('report-reason').selectOption('fraud');
    await page.getByTestId('report-note').fill('They ask applicants for a deposit.');
    await expectNoAxeViolations(page);
    const created = page.waitForResponse((r) => r.url().endsWith('/moderation/reports'));
    await page.getByTestId('report-submit').click();
    const reportId = (await (await created).json()).report.id as string;
    await expect(page.getByTestId('report-sent')).toBeVisible();

    // The same person cannot report it again while it is open, and is told so.
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await page.getByTestId('report-job').click();
    await page.getByTestId('report-reason').selectOption('spam');
    await page.getByTestId('report-submit').click();
    await expect(page.getByTestId('report-error')).toContainText('already have an active report');

    await useSession(page, moderator);
    await page.goto('/dashboard');
    await page.getByTestId('nav-moderation').click();
    const row = page.getByTestId(`report-${reportId}`);
    await expect(row).toContainText('Fraud or a scam, about a job');
    await expect(row).toContainText('They ask applicants for a deposit.');
    await expect(row.getByRole('link', { name: 'Open the job' })).toHaveAttribute(
      'href',
      `/jobs/${job.jobId}`
    );
    await row.getByTestId('report-start').click();
    await expect(row).toContainText('In review');
    await row.getByTestId('report-decide').click();
    await expect(row.getByTestId('decide-action').locator('option')).toHaveText([
      'Choose a decision',
      'Take no action',
      'Record a warning',
      'Close the job',
    ]);
    await expectNoAxeViolations(page);
    await row.getByRole('button', { name: 'Cancel' }).click();
    await decide(page, reportId, 'content_removed', 'Asking for a deposit is not allowed.');
    await expect(page.getByTestId('moderation-notice')).toContainText('job closed');
    await expect(row).toHaveCount(0);
    await page.getByTestId('moderation-show').selectOption('decided');
    await expect(row).toContainText('Job closed');

    // The server did close it, and the reporter can read the outcome.
    const after = await request.get(`${API_BASE}/jobs/${job.jobId}`);
    expect((await after.json()).job?.status).not.toBe('published');
    await useSession(page, candidate);
    await page.goto('/reports');
    await expect(page.getByTestId('my-report-row')).toContainText('Job closed');
  });

  test('a hiring team appeals a closed job and publishes it again (GAP-298)', async ({
    page,
    request,
  }) => {
    const job = await publishJob(request);
    const reporter = await registerAccount(request, 'job-reporter');
    const filed = await request.post(`${API_BASE}/moderation/reports`, {
      headers: { authorization: `Bearer ${reporter.token}` },
      data: { targetType: 'job', targetId: job.jobId, reason: 'fraud' },
    });
    const reportId = (await filed.json()).report.id as string;
    await useSession(page, await staff(request, 'moderator'));
    await page.goto('/moderation');
    await decide(page, reportId, 'content_removed', 'This looks like a scam.');
    await expect(page.getByTestId('moderation-notice')).toContainText('job closed');

    await useSession(page, job.recruiter);
    await page.goto('/reports');
    const decision = page.getByTestId('decision-row');
    await expect(decision).toContainText('Job closed');
    await decision.getByTestId('appeal-open').click();
    await decision.getByTestId('appeal-reason').fill('We never asked anyone for money.');
    await decision.getByTestId('appeal-submit').click();
    await expect(decision.getByTestId('appeal-sent')).toContainText('comes back paused');

    await useSession(page, await staff(request, 'moderator'));
    await page.goto('/moderation');
    const appeal = page
      .locator('[data-testid^="appeal-"]')
      .filter({ hasText: 'We never asked anyone for money.' })
      .first();
    await appeal.getByTestId('appeal-decision').selectOption('upheld');
    await expect(appeal).toContainText('The job goes back to the hiring team, paused.');
    await appeal.getByTestId('appeal-notes').fill('The report was mistaken.');
    await appeal.getByTestId('appeal-review-submit').click();
    await expect(page.getByTestId('moderation-notice')).toContainText('Appeal accepted');

    await useSession(page, job.recruiter);
    await page.goto(`/hiring/jobs/${job.jobId}`);
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    await expect
      .poll(
        async () => (await (await request.get(`${API_BASE}/jobs/${job.jobId}`)).json()).job?.status
      )
      .toBe('published');
  });

  test('a suspended person appeals, and an accepted appeal gives the account back', async ({
    page,
    request,
  }) => {
    const target = await registerAccount(request, 'suspended');
    const reportId = await reportAccount(
      request,
      await registerAccount(request, 'reporter'),
      target
    );
    const moderator = await staff(request, 'moderator');

    await useSession(page, moderator);
    await page.goto('/moderation');
    await page.getByTestId(`report-${reportId}`).getByTestId('report-decide').click();
    await expect(page.getByTestId('decide-action').locator('option')).not.toContainText([
      'Ban the account',
    ]);
    await page.getByRole('button', { name: 'Cancel' }).click();
    await decide(page, reportId, 'user_suspended', 'Repeated abuse in messages.');
    await expect(page.getByTestId('moderation-notice')).toContainText('account suspended');

    await useSession(page, target);
    await page.goto('/dashboard');
    await page.getByTestId('restricted-reports-link').click();
    const decision = page.getByTestId('decision-row');
    await expect(decision).toContainText('Account suspended');
    await expect(decision).toContainText('Repeated abuse in messages.');
    await decision.getByTestId('appeal-open').click();
    await decision.getByTestId('appeal-reason').fill('Too short');
    await decision.getByTestId('appeal-submit').click();
    await expect(decision).toContainText('Write at least 10 characters.');
    await decision.getByTestId('appeal-reason').fill('Those messages were not sent by me.');
    await expectNoAxeViolations(page);
    await decision.getByTestId('appeal-submit').click();
    await expect(decision.getByTestId('appeal-sent')).toBeVisible();

    // Whoever made the decision gets no form; another moderator reviews it.
    await useSession(page, moderator);
    await page.goto('/moderation');
    const appeal = page
      .locator('[data-testid^="appeal-"]')
      .filter({ hasText: 'Those messages were not sent by me.' })
      .first();
    await expect(appeal).toContainText('Account suspended');
    await expect(appeal.getByTestId('appeal-own')).toHaveText(
      'You made this decision, so another moderator has to decide the appeal.'
    );
    await expect(appeal.getByTestId('appeal-decision')).toHaveCount(0);

    await useSession(page, await staff(request, 'moderator'));
    await page.goto('/moderation');
    // Nothing is chosen for the moderator.
    await appeal.getByTestId('appeal-review-submit').click();
    await expect(appeal).toContainText('Choose a decision.');
    await appeal.getByTestId('appeal-decision').selectOption('upheld');
    await appeal.getByTestId('appeal-notes').fill('The account had been taken over.');
    await appeal.getByTestId('appeal-review-submit').click();
    await expect(page.getByTestId('moderation-notice')).toContainText('Appeal accepted');

    await useSession(page, target);
    await page.goto('/dashboard');
    await expect(page.getByTestId('nav-applications')).toBeVisible();
    await expect(page.getByTestId('restricted-notice')).toHaveCount(0);
  });

  test('an admin who suspended someone in the console gets no form for the appeal', async ({
    page,
    request,
  }) => {
    const target = await registerAccount(request, 'console');
    const admin = await staff(request, 'platform_admin');
    await useSession(page, admin);
    await page.goto('/admin');
    // The count is of background work, not of open job posts.
    await expect(page.getByText('Background tasks waiting or running')).toBeVisible();
    await page.getByTestId('admin-user-search').fill(target.email);
    await page.getByRole('button', { name: `Suspend ${target.email}` }).click();
    await page.getByTestId('admin-reason').fill('Repeated spam to applicants.');
    await page.getByRole('button', { name: 'Suspend user', exact: true }).click();
    await expect(page.getByTestId('admin-action-notice')).toContainText('is now suspended');

    const mine = await request.get(`${API_BASE}/moderation/reports/my`, {
      headers: bearer(target.token),
    });
    const [decision] = (await mine.json()).aboutMe;
    const appealed = await request.post(`${API_BASE}/moderation/reports/${decision.id}/appeal`, {
      headers: bearer(target.token),
      data: { reason: 'That was not spam, I answered them.' },
    });
    expect(appealed.status()).toBe(201);

    await page.goto('/moderation');
    const appeal = page
      .locator('[data-testid^="appeal-"]')
      .filter({ hasText: 'That was not spam, I answered them.' })
      .first();
    await expect(appeal.getByTestId('appeal-own')).toHaveText(
      'You made this decision, so another moderator has to decide the appeal.'
    );
    await expect(appeal.getByTestId('appeal-review-submit')).toHaveCount(0);
  });

  test('a ban waits for a second platform admin (BR-068)', async ({ page, request }) => {
    const target = await registerAccount(request, 'banned');
    const reportId = await reportAccount(
      request,
      await registerAccount(request, 'reporter'),
      target
    );
    const first = await staff(request, 'platform_admin');
    const second = await staff(request, 'platform_admin');

    await useSession(page, first);
    await page.goto('/moderation');
    await decide(page, reportId, 'user_banned', 'Threats of violence.');
    await expect(page.getByTestId('moderation-notice')).toContainText('second platform admin');
    await expect(page.getByTestId(`report-${reportId}`)).toBeVisible();
    const session = () =>
      request.get(`${API_BASE}/auth/session`, { headers: bearer(target.token) });
    expect((await (await session()).json()).user.status).toBe('active');

    await useSession(page, second);
    await page.goto('/moderation');
    await decide(page, reportId, 'user_banned', 'Threats of violence.');
    await expect(page.getByTestId('moderation-notice')).toContainText('account banned');
    expect((await (await session()).json()).user.status).not.toBe('active');

    // A moderator may turn the appeal down, but is not offered to lift the ban.
    const appealed = await request.post(`${API_BASE}/moderation/reports/${reportId}/appeal`, {
      headers: bearer(target.token),
      data: { reason: 'I never wrote those messages.' },
    });
    expect(appealed.status()).toBe(201);
    await useSession(page, await staff(request, 'moderator'));
    await page.goto('/moderation');
    const appeal = page
      .locator('[data-testid^="appeal-"]')
      .filter({ hasText: 'I never wrote those messages.' })
      .first();
    await expect(appeal).toContainText('Only a platform admin can accept');
    await expect(appeal.getByTestId('appeal-decision').locator('option')).toHaveText([
      'Choose a decision',
      'Turn down, the decision stands',
    ]);

    // Lifting the ban in the admin console takes two admins as well.
    await useSession(page, second);
    const lift = async () => {
      await page.goto('/admin');
      await page.getByTestId('admin-user-search').fill(target.email);
      await page.getByRole('button', { name: `Lift ban ${target.email}` }).click();
      await expect(page.getByRole('dialog')).toContainText('second platform admin');
      await page.getByTestId('admin-reason').fill('The ban was a mistake.');
      await page.getByRole('button', { name: 'Lift ban', exact: true }).click();
    };
    const notice = page.getByTestId('admin-action-notice');
    await lift();
    await expect(notice).toContainText('is still banned');
    await expect(notice).toContainText('second platform admin');
    expect((await (await session()).json()).user.status).toBe('deactivated');
    await useSession(page, first);
    await lift();
    await expect(notice).toContainText('is now active');
    expect((await (await session()).json()).user.status).toBe('active');
  });

  test('a reported message is shown to the moderator, who suspends its sender (GAP-295)', async ({
    page,
    request,
  }) => {
    const { jobId, recruiter } = await publishJob(request);
    const candidate = await registerAccount(request, 'messaged');
    const applied = await request.post(`${API_BASE}/jobs/${jobId}/apply`, {
      headers: bearer(candidate.token),
      data: { coverLetter: 'I have run platforms like this one for six years.' },
    });
    expect(applied.status()).toBe(201);
    const started = await request.post(`${API_BASE}/threads`, {
      headers: bearer(recruiter.token),
      data: { recipientId: candidate.profile.id, initialMessage: 'Pay us first to be hired.' },
    });
    const threadId = (await started.json()).thread.id as string;
    await request.post(`${API_BASE}/threads/${threadId}/messages`, {
      headers: bearer(candidate.token),
      data: { content: 'No, thank you.' },
    });

    await useSession(page, candidate);
    await page.goto(`/messages/${threadId}`);
    const report = page.locator('[data-testid^="report-message-"]');
    await expect(report).toHaveCount(1);
    await expect(report).toHaveAccessibleName(/^Report message from Rita Recruiter/);
    await report.click();
    await expect(page.getByTestId('report-form')).toContainText('not the rest of the conversation');
    await page.getByTestId('report-reason').selectOption('fraud');
    const created = page.waitForResponse((r) => r.url().endsWith('/moderation/reports'));
    await page.getByTestId('report-submit').click();
    const reportId = (await (await created).json()).report.id as string;

    await useSession(page, await staff(request, 'moderator'));
    await page.goto('/moderation');
    const row = page.getByTestId(`report-${reportId}`);
    await expect(row.getByTestId('reported-message')).toContainText('Rita Recruiter');
    await expect(row.getByTestId('reported-message')).toContainText('Pay us first to be hired.');
    await expect(row).not.toContainText('No, thank you.');
    await expectNoAxeViolations(page);
    await decide(page, reportId, 'user_suspended', 'Asking applicants for money.');
    await expect(page.getByTestId('moderation-notice')).toContainText('account suspended');

    await useSession(page, recruiter);
    await page.goto('/reports');
    await expect(page.getByTestId('decision-row')).toContainText('Account suspended');
    await expect(page.getByTestId('decision-row')).toContainText('About a message');
    await expect(page.getByTestId('appeal-open')).toBeVisible();
  });

  test('others are kept out: a candidate, a signed-out visitor and the hiring team itself', async ({
    page,
    request,
  }) => {
    const { jobId, recruiter } = await publishJob(request);
    const asked: string[] = [];
    page.on('request', (r) => {
      if (/\/moderation\/(reports|appeals)$/.test(r.url())) asked.push(r.url());
    });

    await page.goto(`/jobs/${jobId}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByTestId('report-job')).toHaveCount(0);

    await useSession(page, recruiter);
    await page.goto(`/jobs/${jobId}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByTestId('nav-hiring')).toBeVisible();
    await expect(page.getByTestId('report-job')).toHaveCount(0);

    await useSession(page, await registerAccount(request, 'outsider'));
    await page.goto('/moderation');
    await expect(page.getByTestId('moderation-forbidden')).toBeVisible();
    await expect(page.getByTestId('nav-moderation')).toHaveCount(0);
    expect(asked).toEqual([]);
  });
});

test('other work on the moderation page leaves a decision being written alone', async ({
  page,
  request,
}) => {
  const reporter = await registerAccount(request, 'mod-keeps');
  const first = await reportAccount(request, reporter, await registerAccount(request, 'mod-a'));
  const second = await reportAccount(request, reporter, await registerAccount(request, 'mod-b'));
  await useSession(page, await staff(request, 'moderator'));
  await page.goto('/moderation');

  const written = page.getByTestId(`report-${first}`);
  const other = page.getByTestId(`report-${second}`);
  await written.getByTestId('report-decide').click();
  await written.getByTestId('decide-notes').fill('A reason that took a while to write.');
  await other.getByTestId('report-start').click();
  await expect(other).toContainText('In review');
  await expect(written.getByTestId('decide-notes')).toHaveValue(
    'A reason that took a while to write.'
  );

  // The filter would take the form away too: it asks first.
  let asked = 0;
  page.on('dialog', (d) => {
    asked += 1;
    void d.dismiss();
  });
  await page.getByTestId('moderation-show').selectOption('decided');
  await expect(page.getByTestId('moderation-show')).toHaveValue('open');
  expect(asked).toBe(1);

  // Deciding the other one, with a list that then fails to load, keeps it too.
  await other.getByTestId('report-decide').click();
  await other.getByTestId('decide-action').selectOption('dismissed');
  await other.getByTestId('decide-notes').fill('Nothing wrong here.');
  // Two forms with text still ask once.
  await page.getByRole('link', { name: 'Privacy' }).click();
  await expect(page).toHaveURL(/\/moderation$/);
  expect(asked).toBe(2);
  await page.route('**/api/v1/moderation/appeals', (route) => route.abort());
  let answer = () => {};
  const held = new Promise<void>((resolve) => (answer = resolve));
  await page.route('**/moderation/reports/*/resolve', async (route) => {
    await held;
    await route.continue();
  });
  await other.getByTestId('decide-submit').click();
  // Back in the first form before the answer comes: the focus stays there.
  await written.getByTestId('decide-notes').focus();
  answer();
  await expect(page.getByTestId('moderation-error')).toBeVisible();
  await expect(written.getByTestId('decide-notes')).toBeFocused();
  await expect(written.getByTestId('decide-notes')).toHaveValue(
    'A reason that took a while to write.'
  );

  // Cancel takes the form away and gives the focus back to the button that opened it.
  await written.getByRole('button', { name: 'Cancel' }).click();
  await expect(written.getByTestId('report-decide')).toBeFocused();
});

test('a report asks before typed text is lost, and says when it is sent', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  await useSession(page, await registerAccount(request, 'report-text'));
  await page.goto(`/jobs/${job.jobId}`);
  await page.getByTestId('report-job').click();
  await page.getByTestId('report-reason').selectOption('fraud');
  await page.getByTestId('report-note').fill('They ask for money first.');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: /keep/i }).click();
  await expect(page.getByTestId('report-note')).toHaveValue('They ask for money first.');
  await page.getByTestId('report-submit').click();
  await expect(page.getByTestId('report-sent')).toBeFocused();
});
