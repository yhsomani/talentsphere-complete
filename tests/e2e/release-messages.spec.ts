/**
 * What the released screens say about themselves (GAP-307, GAP-318): a page
 * offers only what the server will do, and says what happened when it did not.
 */
import crypto from 'node:crypto';
import { test, expect, type APIRequestContext, type Page } from '@playwright/test';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { API_BASE, publishJob, registerAccount, useSession, type TestAccount } from './fixtures.js';

const TYPESCRIPT = '10000000-0000-4000-a000-000000000001';

const suspend = async (request: APIRequestContext, account: TestAccount) => {
  const admin = createSessionToken(
    crypto.randomUUID(),
    `admin.messages.${Date.now()}@talentsphere.internal`,
    ['platform_admin']
  );
  const res = await request.patch(`${API_BASE}/admin/users/${account.user.id}/status`, {
    headers: { authorization: `Bearer ${admin}` },
    data: { status: 'suspended', reason: 'Checked in a browser test' },
  });
  expect(res.status()).toBe(200);
};

/** A deployed server lets only platform admins create a company. */
const asDeployed = (page: Page) =>
  page.route('**/api/v1/organizations/mine', async (route) => {
    const res = await route.fetch();
    await route.fulfill({ response: res, json: { ...(await res.json()), mayCreate: false } });
  });

test.describe('what the pages promise', () => {
  test('public pages claim nothing a new visitor cannot do', async ({ page }) => {
    for (const path of ['/', '/checkout', '/signup']) {
      await page.goto(path);
      const main = page.locator('main');
      await expect(main).toContainText(/we set up|we have set up/i);
      await expect(main).not.toContainText('withdraw at any time');
      await expect(main).not.toContainText(/how every role was verified/);
      await expect(main).not.toContainText(/evidence (that fits|attached)/);
    }
    await page.goto('/');
    await expect(page.locator('main')).toContainText('if the employer is on TalentSphere');
  });

  test('a hiring account that may not create a company is told so before it fills in a form', async ({
    page,
    request,
  }) => {
    await asDeployed(page);
    await useSession(page, await registerAccount(request, 'no-company', 'recruiter'));
    await page.goto('/hiring');
    await expect(page.getByTestId('company-by-team')).toContainText('sets up each company');
    await expect(page.getByTestId('org-form')).toHaveCount(0);
    await page.goto('/dashboard');
    await expect(page.getByTestId('step-1')).toContainText('Have your company added');
  });

  test('pages of the release link to nothing outside it', async ({ page, request }) => {
    const { jobId } = await publishJob(request, { requiredSkillIds: [TYPESCRIPT] });
    await useSession(page, await registerAccount(request, 'release-links'));
    for (const [path, ready] of [
      ['/dashboard', 'next-steps'],
      ['/profile', 'skills'],
      ['/evidence', 'add-work-history-btn'],
      [`/jobs/${jobId}`, 'job-match'],
    ] as const) {
      await page.goto(path);
      await expect(page.getByTestId(ready)).toBeVisible();
      for (const next of ['/goal', '/career', '/import', '/portfolio', '/network', '/learning']) {
        await expect(page.locator(`main a[href^="${next}"]`), `${path} -> ${next}`).toHaveCount(0);
      }
    }
    await expect(page.getByTestId('job-match-missing')).toHaveText('(not shown yet)');
  });

  test('says that notices appear in the app only', async ({ page, request }) => {
    await useSession(page, await registerAccount(request, 'app-only'));
    await page.goto('/notifications');
    await expect(page.locator('main')).toContainText('do not send them by email');
  });
});

test.describe('what the pages say about their state', () => {
  test('a restricted account gets a reason, not a load error', async ({ page, request }) => {
    const account = await registerAccount(request, 'restricted-lists');
    await suspend(request, account);
    await useSession(page, account);
    await page.goto('/jobs');
    await expect(page.getByRole('heading', { name: 'Jobs', level: 1 })).toBeVisible();
    await page.waitForLoadState('networkidle');
    await expect(page.getByTestId('jobs-applied-error')).toHaveCount(0);
    await page.goto('/applications');
    await expect(page.getByTestId('applications-restricted')).toBeVisible();
    await expect(page.getByTestId('load-error-retry')).toHaveCount(0);
  });

  test('a hiring account is told that applications belong to candidates', async ({
    page,
    request,
  }) => {
    await useSession(page, await registerAccount(request, 'hiring-applications', 'recruiter'));
    await page.goto('/applications');
    await expect(page.getByTestId('applications-hiring')).toBeVisible();
    await expect(page.locator('main')).not.toContainText('You haven’t applied to anything yet');
  });

  test('applications refresh when the person returns to the tab', async ({ page, request }) => {
    const job = await publishJob(request);
    const candidate = await registerAccount(request, 'returning');
    const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
      headers: { authorization: `Bearer ${candidate.token}` },
      data: {},
    });
    const { id } = (await applied.json()).application;
    await useSession(page, candidate);
    await page.goto('/applications');
    const status = page.getByTestId(`application-status-${id}`);
    await expect(status).toHaveText('Submitted');
    await request.post(`${API_BASE}/applications/${id}/transition`, {
      headers: { authorization: `Bearer ${job.recruiter.token}` },
      data: { applicationId: id, targetState: 'in_review' },
    });
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(status).toHaveText('In review');
  });

  test('a job page has its heading while it loads', async ({ page, request }) => {
    const { jobId } = await publishJob(request);
    let go = () => {};
    const held = new Promise<void>((resolve) => (go = resolve));
    await page.route(`**/api/v1/jobs/${jobId}`, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(`/jobs/${jobId}`);
    await expect(page.getByTestId('job-loading')).toBeVisible();
    await expect(page.locator('h1')).toHaveText('Job');
    go();
    await expect(page.locator('h1')).not.toHaveText('Job');
  });

  test('the applicants page has its heading while it loads', async ({ page, request }) => {
    const job = await publishJob(request);
    await useSession(page, job.recruiter);
    let go = () => {};
    const held = new Promise<void>((resolve) => (go = resolve));
    await page.route(`**/api/v1/jobs/${job.jobId}/applications`, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(`/hiring/jobs/${job.jobId}`);
    await expect(page.locator('main')).toContainText('Loading applicants');
    await expect(page.locator('h1')).toHaveText('Applicants');
    go();
    await expect(page.locator('h1')).toHaveText(job.title);
  });

  test('a notice that could not be marked as read stays unread and says so', async ({
    page,
    request,
  }) => {
    const job = await publishJob(request);
    await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
      headers: { authorization: `Bearer ${(await registerAccount(request, 'noticed')).token}` },
      data: {},
    });
    await useSession(page, job.recruiter);
    await page.route('**/notifications/mark-read', (route) => route.fulfill({ status: 503 }));
    await page.goto('/notifications');
    const row = page.locator('[data-testid^="notification-"]').first();
    await expect(row).toHaveAttribute('data-read', 'false');
    // Opens in a new tab, so this page stays.
    await row.getByRole('link').click({ modifiers: ['ControlOrMeta'] });
    await expect(page.getByTestId('notifications-mark-error')).toBeVisible();
    await expect(row).toHaveAttribute('data-read', 'false');
  });

  test('a candidate never sees the company form while the session loads', async ({
    page,
    request,
  }) => {
    await useSession(page, await registerAccount(request, 'slow-session'));
    let go = () => {};
    const held = new Promise<void>((resolve) => (go = resolve));
    await page.route('**/api/v1/auth/session', async (route) => {
      await held;
      await route.continue();
    });
    await page.goto('/hiring');
    await expect(page.locator('h1')).toHaveText('Hiring');
    await page.waitForTimeout(500);
    await expect(page.getByTestId('org-form')).toHaveCount(0);
    go();
    await expect(page.locator('main')).toContainText('Hiring tools are for hiring accounts');
  });

  test('a failed skills list is named in the job form, and Retry loads it', async ({
    page,
    request,
  }) => {
    const job = await publishJob(request);
    await useSession(page, job.recruiter);
    await page.route('**/api/v1/skills', (route) => route.fulfill({ status: 503 }));
    await page.goto('/hiring');
    await page.getByTestId('post-job-btn').click();
    const failure = page.getByTestId('job-skills-error');
    await expect(failure).toContainText('without skills');
    await page.unroute('**/api/v1/skills');
    await failure.getByTestId('load-error-retry').click();
    await expect(page.getByLabel('TypeScript', { exact: true })).toBeVisible();
    await expect(failure).toHaveCount(0);
  });

  test('a member without review rights is not told that the job does not exist', async ({
    page,
    request,
  }) => {
    const job = await publishJob(request);
    const member = await registerAccount(request, 'plain-member', 'recruiter');
    const added = await request.post(`${API_BASE}/organizations/${job.orgId}/members`, {
      headers: { authorization: `Bearer ${job.recruiter.token}` },
      data: { userId: member.user.id, role: 'member' },
    });
    expect(added.status()).toBe(201);
    await useSession(page, member);
    await page.goto(`/hiring/jobs/${job.jobId}`);
    await expect(page.getByTestId('hiring-job-error')).toContainText(
      'Your role at the company does not include reviewing applicants'
    );
  });

  test('the dashboard counts the jobs of every company of the account', async ({
    page,
    request,
  }) => {
    const first = await publishJob(request);
    const second = await publishJob(request);
    const added = await request.post(`${API_BASE}/organizations/${second.orgId}/members`, {
      headers: { authorization: `Bearer ${second.recruiter.token}` },
      data: { userId: first.recruiter.user.id, role: 'recruiter' },
    });
    expect(added.status()).toBe(201);
    await useSession(page, first.recruiter);
    await page.goto('/dashboard');
    await expect(page.getByTestId('figure-published-jobs')).toHaveText('2');
    await expect(page.locator('main')).toContainText(second.title);
    await expect(page.locator('main')).toContainText(second.orgName);
  });
});
