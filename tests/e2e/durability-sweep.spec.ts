/**
 * P0 exit, second clause (transformation plan §15.1; GAP-040, R-20): no
 * listed screen, as it loads, calls a route that keeps its data in process
 * memory. Requests made by later clicks (submit, export, upload) are not
 * driven here. The check is that each route is classified; that a durable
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

async function sweep(page: Page, paths: string[]): Promise<string[]> {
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
    ['admin', admin, [...SCREENS, '/admin']],
  ] as const) {
    const context = await browser.newContext();
    const page = await context.newPage();
    if (account) await useSession(page, account);
    for (const line of await sweep(page, [...screens])) found.push(`${who}: ${line}`);
    await context.close();
  }
  expect(found, found.join('\n')).toEqual([]);
});
