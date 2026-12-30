/**
 * Lists without an upper limit draw 50 rows at a time. With 2,000 jobs the Jobs
 * page was 34,000 elements, and typing four letters in its search took two
 * seconds on a slow phone.
 */
import { expect, test, type Page } from '@playwright/test';
import { registerAccount, useSession } from './fixtures.js';

test.use({ viewport: { width: 390, height: 844 } });

const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const at = (n: number) => new Date(Date.UTC(2026, 10, 1) - n * 60_000).toISOString();
const job = (n: number) => ({
  id: id(n),
  orgId: id(9000),
  title: `${n % 2 ? 'Designer' : 'Engineer'} ${n}`,
  description: 'Build things.',
  location: 'Pune',
  salaryMinMinor: 5_000_000,
  salaryMaxMinor: 7_000_000,
  status: 'published',
  createdAt: at(n),
  updatedAt: at(n),
  organization: { id: id(9000), name: 'Long List Ltd', slug: 'long-list' },
});
const answer = (page: Page, path: string, body: () => unknown) =>
  page.route(`**/api/v1/${path}`, (route) => route.fulfill({ json: body() }));

test('a long job list grows on request, and Back returns to the same job', async ({ page }) => {
  const all = Array.from({ length: 120 }, (_, n) => job(n));
  let failing = false;
  let release: (() => void) | null = null;
  await page.route('**/api/v1/jobs?*', async (route) => {
    if (failing) return route.fulfill({ status: 500, json: {} });
    const asked = new URL(route.request().url()).searchParams;
    const words = asked.get('search')?.toLowerCase() ?? '';
    // This one search is slow.
    if (words === 'design') await new Promise<void>((done) => (release = done));
    const matching = all.filter((one) => one.title.toLowerCase().includes(words));
    const end = Number(asked.get('page')) * Number(asked.get('limit'));
    const jobs = matching.slice(end - Number(asked.get('limit')), end);
    return route.fulfill({ json: { jobs, total: matching.length, totalOpen: all.length } });
  });
  await answer(page, 'jobs/*', () => ({ job: job(80) }));
  await page.goto('/jobs');
  const rows = page
    .getByTestId('jobs-list')
    .getByRole('listitem')
    .filter({ has: page.locator('h2') });
  await expect(rows).toHaveCount(50);
  await expect(page.getByText('120 open roles')).toBeVisible();
  await expect(page.getByText('Showing 50 of 120')).toBeVisible();

  // A page that does not arrive leaves the list as it is, and the button asks again.
  failing = true;
  await page.getByRole('button', { name: 'Show 50 more' }).click();
  await expect(page.getByText('Could not load more')).toBeVisible();
  await expect(rows).toHaveCount(50);
  failing = false;
  await page.getByRole('button', { name: 'Show 50 more' }).click();
  await expect(rows).toHaveCount(100);
  await expect(page.getByText('Could not load more')).toHaveCount(0);
  // The keyboard goes on from the first new job, not from past the last one.
  await expect(page.getByTestId(`job-card-${id(50)}`)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId(`job-link-${id(50)}`)).toBeFocused();

  await page.getByTestId(`job-link-${id(80)}`).click();
  await expect(page).toHaveURL(new RegExp(id(80)));
  await page.goBack();
  await expect(rows).toHaveCount(100);
  await expect(page.getByTestId(`job-link-${id(80)}`)).toBeInViewport();

  // A second visit starts at the top; Back from it returns to the longer list.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole('banner').getByRole('link', { name: 'TalentSphere' }).click();
  await page.goto('/jobs');
  await expect(rows).toHaveCount(50);
  await page.goBack();
  await page.goBack();
  await expect(rows).toHaveCount(100);

  await page.getByRole('button', { name: 'Show 20 more' }).click();
  await expect(rows).toHaveCount(120);
  await expect(page.getByTestId('jobs-more')).toHaveCount(0);

  // A search looks at every job, also those not drawn, and starts at the top.
  await page.getByTestId('jobs-search').fill('engineer');
  await expect(page.getByText('60 of 120 roles match')).toBeVisible();
  await expect(rows).toHaveCount(50);

  // While another search loads, "Show more" waits: rows of two searches never mix.
  await page.getByTestId('jobs-search').fill('design');
  await expect(page.getByTestId('jobs-more')).toHaveAttribute('aria-disabled', 'true');
  await page.getByTestId('jobs-more').click({ force: true });
  await expect.poll(() => release !== null).toBe(true);
  release!();
  await expect(rows.filter({ hasText: 'Designer' })).toHaveCount(50);
  await expect(rows).toHaveCount(50);
  await page.getByTestId('jobs-search').fill('designer 119');
  await expect(rows).toHaveCount(1);
});

test('an applicant who moves to the end of a long column stays on screen', async ({
  page,
  request,
}) => {
  await useSession(page, await registerAccount(request, 'long-board', 'recruiter'));
  const applicants = Array.from({ length: 60 }, (_, n) => ({
    id: id(n),
    jobId: id(1),
    candidateId: id(100 + n),
    status: n === 59 ? 'submitted' : 'in_review',
    createdAt: at(n),
    updatedAt: at(n),
    candidate: { id: id(100 + n), userId: id(200 + n), fullName: `Person ${n}` },
    attachedEvidenceIds: [],
    evidence: [],
    workHistory: [],
    workHistorySummary: { roles: 0, emailVerifiedRoles: 0, bestTier: 'none' },
  }));
  await answer(page, 'jobs/*', () => ({ job: job(1) }));
  await answer(page, 'jobs/*/applications', () => ({ applications: applicants }));
  await answer(page, 'applications/*/transition', () => {
    applicants[59].status = 'in_review';
    return { application: applicants[59] };
  });
  await page.goto(`/hiring/jobs/${id(1)}`);
  await expect(page.getByTestId('stage-in_review-more')).toHaveText('Show 9 more');
  await page.getByTestId(`move-in_review-${id(59)}`).click();
  const card = page.getByTestId(`applicant-${id(59)}`);
  await expect(card.getByTestId('pipeline-announcement')).toBeFocused();
  await expect(card.getByTestId('pipeline-announcement')).toBeInViewport();
});

test('a long conversation opens at the newest messages and unfolds upwards', async ({
  page,
  request,
}) => {
  const me = await registerAccount(request, 'long-talk');
  await useSession(page, me);
  const message = (n: number) => ({
    id: id(n),
    threadId: id(1),
    senderId: n % 2 ? me.profile.id : id(5000),
    content: `Message ${n}.`,
    createdAt: at(200 - n),
  });
  let count = 120;
  await answer(page, 'threads', () => ({ threads: [] }));
  await answer(page, `threads/${id(1)}`, () => ({
    thread: { id: id(1), subject: null },
    participants: [
      { userId: me.profile.id, fullName: 'Casey Candidate' },
      { userId: id(5000), fullName: 'Rita Recruiter' },
    ],
    messages: Array.from({ length: count }, (_, n) => message(n)),
  }));
  // The messages often arrive before the session does.
  await page.route('**/api/v1/auth/session', async (route) => {
    await new Promise((done) => setTimeout(done, 300));
    await route.continue();
  });
  await page.goto(`/messages/${id(1)}`);
  const messages = page.getByTestId('conversation-messages').locator('> li');
  await expect(messages).toHaveCount(50);
  await expect(page.getByTestId(`message-${id(119)}`)).toBeInViewport();

  await page.getByRole('button', { name: 'Show 50 earlier messages' }).click();
  await expect(messages).toHaveCount(100);
  await expect(page.getByTestId(`message-${id(69)}`)).toBeFocused();
  await expect(page.getByTestId(`message-${id(69)}`)).toBeInViewport();

  // A new message is added; nothing already open folds away again.
  count = 121;
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(messages).toHaveCount(101);
  await page.getByRole('button', { name: 'Show 20 earlier messages' }).click();
  await expect(messages).toHaveCount(121);
  await expect(page.getByTestId('conversation-earlier')).toHaveCount(0);
});
