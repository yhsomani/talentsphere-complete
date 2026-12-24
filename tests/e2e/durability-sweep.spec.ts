/**
 * P0 exit, second clause (transformation plan §15.1; GAP-040, R-20): no
 * listed screen, as it loads, calls a route that keeps its data in process
 * memory, and the everyday writes (profile, goal, apply, work history,
 * portfolio, resume, a résumé upload, an import, the data export, settings, a
 * lesson, a message) do not either, apart from the data export, which stays
 * labelled on purpose. Billing is off in the browser tests, so the billing
 * clicks are driven with only the list of plans replaced (the API then refuses
 * them, which is after the request this test looks at). The check is that each route is classified; that a durable
 * route really keeps its data is proven by the tests in tests/pg. Every page is opened as a candidate, a recruiter with a published
 * job and an administrator, and every API request it makes is matched to its
 * route template. A template outside DURABLE_ROUTES and STATELESS_ROUTES
 * (apps/api/src/durability.ts) is the one a deployed API labels
 * `x-talentsphere-durability: ephemeral`. The header itself cannot be used
 * here: the browser-test API runs without PostgreSQL, so it labels everything.
 */
import { test, expect, type Page, type APIRequestContext } from '@playwright/test';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { DURABLE_ROUTES, STATELESS_ROUTES } from '../../apps/api/src/durability.js';
import { API_BASE, publishJob, registerAccount, useSession, type TestAccount } from './fixtures.js';
import { ensureCourse } from './content.js';

const SCREENS = [
  '/',
  '/privacy',
  '/terms',
  '/checkout',
  '/dashboard',
  '/applications',
  '/evidence',
  '/import',
  '/goal',
  '/profile',
  '/settings',
  '/portfolio',
  '/resumes',
  '/network',
  '/learning',
  '/career',
  '/notifications',
  '/messages',
  '/hiring',
  '/assessments',
  '/reports',
  '/jobs',
];

const UNKNOWN = '00000000-0000-4000-8000-000000000000';

const SIGNED_OUT_SCREENS = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/privacy',
  '/terms',
  '/checkout',
  // Without a #token fragment the page makes no request at all; any token
  // makes it call the lookup route.
  `/reference/${UNKNOWN}#token=sweep`,
  `/verify/${'0'.repeat(64)}`,
];

const templates = [...DURABLE_ROUTES, ...STATELESS_ROUTES].map((key) => {
  const [method, path] = key.split(' ');
  return { method, pattern: new RegExp(`^${path!.replace(/:[^/]+/g, '[^/]+')}$`) };
});

/** True when the request hits a durable or stateless route template. */
const kept = (method: string, pathname: string) =>
  templates.some((t) => t.method === method && t.pattern.test(pathname));

/** Records every API request on the page that hits an unclassified route. */
function unclassified(page: Page): Set<string> {
  const seen = new Set<string>();
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (!url.pathname.startsWith('/api/')) return;
    if (!kept(req.method(), url.pathname)) {
      // The screen showing when the request left, not the one being opened next.
      const screen = new URL(page.url()).pathname;
      seen.add(`${screen} -> ${req.method()} ${url.pathname}`);
    }
  });
  return seen;
}

async function sweep(page: Page, paths: string[]): Promise<string[]> {
  const seen = unclassified(page);
  for (const path of paths) {
    await page.goto(path);
    // Some screens poll (the notification count), so "idle" may never come.
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => undefined);
  }
  return [...seen].sort();
}

async function makeAdmin(request: APIRequestContext): Promise<TestAccount> {
  const account = await registerAccount(request, 'sweep.admin', 'candidate', 'Sweep Admin');
  const bootstrap = createSessionToken(
    '00000000-0000-4000-a000-00000000b0a7',
    'ops.sweep@talentsphere.internal',
    ['platform_admin']
  );
  const grant = await request.patch(`${API_BASE}/admin/users/${account.user.id}/roles`, {
    headers: { authorization: `Bearer ${bootstrap}` },
    data: { roles: ['platform_admin'] },
  });
  expect(grant.status()).toBe(200);
  return account;
}

test('no listed screen loads data from process memory', async ({ browser, request }) => {
  test.setTimeout(300_000);
  const course = await ensureCourse(request);
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'sweep.candidate');
  const admin = await makeAdmin(request);

  // A hiring team may message only an applicant, so the conversation needs one.
  const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: { coverLetter: 'I have run production platforms for six years.' },
  });
  expect(applied.status()).toBe(201);
  const thread = await request.post(`${API_BASE}/threads`, {
    headers: { authorization: `Bearer ${job.recruiter.token}` },
    data: {
      recipientId: candidate.profile.id,
      subject: 'Platform role',
      initialMessage: 'Are you free for a call on Thursday?',
    },
  });
  expect(thread.status()).toBe(201);
  const conversation = `/messages/${(await thread.json()).thread.id}`;

  const found: string[] = [];
  for (const [who, account, screens] of [
    // Signed out: the sign-in pages, and the pages a referee or a verifier
    // opens from a link. An unknown id calls the same API route as a real one.
    ['visitor', null, [...SIGNED_OUT_SCREENS, '/jobs', `/jobs/${job.jobId}`]],
    [
      'candidate',
      candidate,
      [...SCREENS, `/jobs/${job.jobId}`, `/learning/${course.id}`, conversation],
    ],
    ['recruiter', job.recruiter, [...SCREENS, `/hiring/jobs/${job.jobId}`, conversation]],
    ['admin', admin, [...SCREENS, '/admin', '/moderation']],
  ] as const) {
    const context = await browser.newContext();
    const page = await context.newPage();
    if (account) await useSession(page, account);
    for (const line of await sweep(page, [...screens])) found.push(`${who}: ${line}`);
    await context.close();
  }
  expect(found, found.join('\n')).toEqual([]);
});

// The everyday writes, driven through the UI: each request a click makes must
// hit a classified route too (GAP-215).
test('no everyday click writes to process memory', async ({ browser, request }) => {
  test.setTimeout(300_000);
  const course = await ensureCourse(request);
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'sweep.clicks');
  const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: { coverLetter: 'I have run production platforms for six years.' },
  });
  expect(applied.status()).toBe(201);
  const thread = await request.post(`${API_BASE}/threads`, {
    headers: { authorization: `Bearer ${job.recruiter.token}` },
    data: {
      recipientId: candidate.profile.id,
      subject: 'Platform role',
      initialMessage: 'Are you free for a call on Thursday?',
    },
  });
  expect(thread.status()).toBe(201);
  const conversation = `/messages/${(await thread.json()).thread.id}`;
  const second = await publishJob(request, {});

  const context = await browser.newContext();
  const page = await context.newPage();
  await useSession(page, candidate);
  const seen = unclassified(page);

  await page.goto('/profile');
  await page.getByTestId('profile-headline').fill('Platform engineer');
  await page.getByTestId('profile-save').click();
  await expect(page.getByTestId('profile-saved')).toBeVisible();

  await page.goto('/goal');
  await page.getByTestId('goal-title').fill('Staff Platform Engineer');
  await page.getByTestId('goal-save').click();
  await expect(page.getByTestId('goal-plan')).toBeVisible();

  await page.goto(`/jobs/${second.jobId}`);
  await page.getByTestId('apply-cover-letter').fill('Ten years building distributed systems.');
  await page.getByTestId(`apply-btn-${second.jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();

  await page.goto('/evidence');
  await page.getByTestId('add-work-history-btn').click();
  await page.getByTestId('input-company').fill('Contoso');
  await page.getByTestId('input-title').fill('Site Reliability Engineer');
  await page.getByTestId('input-start-date').fill('2021-03-01');
  await page.getByTestId('submit-employment-btn').click();
  await expect(page.getByText('Site Reliability Engineer').first()).toBeVisible();

  await page.goto('/portfolio');
  await page.getByLabel('Project title').fill('Sweep project');
  await page
    .getByLabel('What you built and what you did')
    .fill('A project added by the durability sweep to drive the portfolio form.');
  await page.getByTestId('portfolio-add').click();
  await expect(page.getByTestId('portfolio-created')).toBeVisible();

  await page.goto('/resumes');
  await page.getByLabel('Resume title (optional)').fill('Sweep resume');
  await page.getByTestId('resume-create').click();
  await expect(page.getByTestId('resume-created')).toBeVisible();

  await page.getByLabel('Upload a resume you already have').setInputFiles({
    name: 'sweep.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4\n1 0 obj << >> endobj\ntrailer << >>\n%%EOF\n'),
  });
  await page.getByTestId('resume-file-upload').click();
  await expect(page.getByTestId('resume-file-done')).toBeVisible();

  await page.goto('/import');
  await page.getByTestId('import-file').setInputFiles({
    name: 'resume.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({ work: [{ name: 'Fabrikam', position: 'Analyst', startDate: '2019-01' }] })
    ),
  });
  await page.getByTestId('import-start').click();
  await expect(page.getByTestId('import-review')).toBeVisible();
  await page.getByTestId('import-confirm').click();
  await expect(page.getByTestId('import-done')).toBeVisible();

  await page.goto('/profile');
  const download = page.waitForEvent('download');
  await page.getByTestId('export-data').click();
  expect((await download).suggestedFilename()).toBe('talentsphere-export.json');
  await expect(page.getByTestId('export-done')).toBeVisible();

  await page.goto('/settings');
  const connections = page.getByLabel('Allow connection requests');
  await connections.setChecked(!(await connections.isChecked()));
  await page.getByTestId('settings-save').click();
  await expect(page.getByTestId('settings-saved')).toBeVisible();

  await page.goto(`/learning/${course.id}`);
  await page.getByTestId('course-enroll').click();
  await page.getByTestId('lesson-item').first().click();
  await page.getByTestId('lesson-complete').click();
  await expect(page.getByTestId('course-progress')).toContainText('1 of ');

  await page.goto(conversation);
  await page.getByTestId('message-input').fill('Thursday works for me.');
  await page.getByTestId('message-send').click();
  // The list beside the conversation shows the same words as a preview.
  await expect(
    page.getByTestId(/^message-[0-9a-f]{8}-/).filter({ hasText: 'Thursday works for me.' })
  ).toBeVisible();

  // The paid-plan path (GAP-215): the offer is made up, the requests are real.
  await page.route('**/api/v1/billing/plans', (route) =>
    route.fulfill({
      json: {
        checkoutEnabled: true,
        plans: [
          {
            tier: 'candidate_pro',
            name: 'Candidate Pro',
            description: 'Sweep plan',
            priceMonthlyCents: 1999,
            priceYearlyCents: 19999,
            features: [],
            currency: 'USD',
            targetRole: 'candidate',
          },
        ],
      },
    })
  );
  await page.goto('/checkout');
  for (const [button, path] of [
    ['subscribe-candidate_pro', '/billing/checkout'],
    ['manage-billing', '/billing/portal'],
  ]) {
    const asked = page.waitForRequest((req) => req.url().endsWith(path));
    await page.getByTestId(button).click();
    await asked;
    await expect(page.getByTestId(button)).toBeEnabled();
  }

  await page.goto('/notifications');
  await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => undefined);
  // Shown only while something is unread.
  const markAll = page.getByTestId('notifications-mark-all');
  if (await markAll.count()) {
    await markAll.click();
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => undefined);
  }

  await context.close();
  const found = [...seen].sort();
  // The one write that stays labelled on purpose (GAP-040, durability.ts): the
  // export snapshot includes modules that are still in memory. Pinned here so
  // that a new labelled write, or the export becoming durable, fails the test.
  // The AI usage meter, read only where paid plans are on offer, is in memory too.
  expect(found, found.join('\n')).toEqual([
    '/checkout -> GET /api/v1/ai/usage',
    '/profile -> POST /api/v1/settings/export',
  ]);
});
