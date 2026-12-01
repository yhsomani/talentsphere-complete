/**
 * P0 exit, second clause (transformation plan §15.1; GAP-040, R-20): no
 * screen a person can reach calls a route that keeps its data in process
 * memory. Every page is opened as a candidate, a recruiter with a published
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

const templates = [...DURABLE_ROUTES, ...STATELESS_ROUTES].map((key) => {
  const [method, path] = key.split(' ');
  return { method, pattern: new RegExp(`^${path!.replace(/:[^/]+/g, '[^/]+')}$`) };
});

/** True when the request hits a durable or stateless route template. */
const kept = (method: string, pathname: string) =>
  templates.some((t) => t.method === method && t.pattern.test(pathname));

async function sweep(page: Page, paths: string[]): Promise<string[]> {
  const seen = new Set<string>();
  let current = '';
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (!url.pathname.startsWith('/api/')) return;
    if (!kept(req.method(), url.pathname)) {
      seen.add(`${current} -> ${req.method()} ${url.pathname}`);
    }
  });
  for (const path of paths) {
    current = path;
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

test('no reachable screen answers from process memory', async ({ browser, request }) => {
  test.setTimeout(300_000);
  const course = await ensureCourse(request);
  const job = await publishJob(request, {});
  const candidate = await registerAccount(request, 'sweep.candidate');
  const admin = await makeAdmin(request);

  const found: string[] = [];
  for (const [who, account, extra] of [
    ['candidate', candidate, [`/jobs/${job.jobId}`, `/learning/${course.id}`]],
    ['recruiter', job.recruiter, [`/hiring/jobs/${job.jobId}`]],
    ['admin', admin, ['/admin']],
  ] as const) {
    const page = await (await browser.newContext()).newPage();
    await useSession(page, account);
    for (const line of await sweep(page, [...SCREENS, ...extra])) found.push(`${who}: ${line}`);
    await page.close();
  }
  expect(found, found.join('\n')).toEqual([]);
});
