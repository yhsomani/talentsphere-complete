/**
 * Two people in one browser (GAP-324): when another tab signs out or signs in
 * as somebody else, an open page must neither keep showing the first person's
 * data nor save it into the second person's account.
 */
import { test, expect, type Page } from '@playwright/test';
import {
  API_BASE,
  publishJob,
  registerAccount,
  sessionCookie,
  useSession,
  type TestAccount,
} from './fixtures.js';

/** What this browser holds after the second person signed in from another tab. */
async function becomeElsewhere(page: Page, account: TestAccount) {
  const other = await page.context().newPage();
  await other.goto('/privacy');
  await page.context().addCookies(sessionCookie(account.token));
  await other.evaluate(
    (user) => localStorage.setItem('talentsphere_user', JSON.stringify(user)),
    account.user
  );
}

const signOut = async (page: Page) => {
  await page.getByTestId('account-menu-toggle').click();
  await page.getByTestId('account-menu').getByRole('button', { name: 'Sign out' }).click();
};

test('a cover note of one person never reaches the next one', async ({ page, request }) => {
  const { jobId } = await publishJob(request, {});
  const first = await registerAccount(request, 'shared-first');
  const second = await registerAccount(request, 'shared-second');
  const draftOf = async (account: TestAccount) => {
    const res = await request.get(`${API_BASE}/jobs/${jobId}/draft`, {
      headers: { authorization: `Bearer ${account.token}` },
    });
    return res.ok() ? (await res.json()).draft.coverLetter : null;
  };
  const saved = await request.put(`${API_BASE}/jobs/${jobId}/draft`, {
    headers: { authorization: `Bearer ${second.token}` },
    data: { coverLetter: 'The note of the second person.' },
  });
  expect(saved.status()).toBe(200);

  await useSession(page, first);
  await page.goto(`/jobs/${jobId}`);
  const note = page.getByTestId('apply-cover-letter');
  await note.fill('Private words of the first person.');
  await expect(page.getByTestId('apply-draft-status')).toHaveText('Draft saved.');

  // The very last edit is not saved yet when the cookie becomes the second person's.
  await note.fill('Private words of the first person, not saved yet.');
  await becomeElsewhere(page, second);

  await expect(note).toHaveValue('The note of the second person.');
  // Longer than the autosave waits.
  await page.waitForTimeout(2500);
  expect(await draftOf(second)).toBe('The note of the second person.');
});

test('settings are built anew for the person who signs in from another tab', async ({
  page,
  request,
}) => {
  const first = await registerAccount(request, 'shared-settings-1');
  const second = await registerAccount(request, 'shared-settings-2');
  await useSession(page, first);
  await page.goto('/settings');
  const visibility = page.getByTestId('settings-visibility');
  const before = await visibility.inputValue();
  await visibility.selectOption('private');
  await expect(visibility).toHaveValue('private');

  await becomeElsewhere(page, second);
  await expect(visibility).toHaveValue(before);
});

test('signing out in another tab closes the page of this one', async ({ page, request }) => {
  const account = await registerAccount(request, 'shared-signout', 'candidate', 'Sam Shared');
  await useSession(page, account);
  await page.goto('/settings');
  await expect(page.getByTestId('settings-visibility')).toBeVisible();

  const other = await page.context().newPage();
  await other.goto('/settings');
  await signOut(other);
  await expect(other).toHaveURL(/\/login$/);

  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByTestId('settings-visibility')).toHaveCount(0);
});

test('a session reply that arrives after signing out changes nothing (GAP-325)', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'late-reply');
  await useSession(page, account);
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route('**/api/v1/auth/session', async (route) => {
    const reply = await route.fetch();
    await held;
    await route.fulfill({ response: reply });
  });
  await page.goto('/jobs');
  await signOut(page);
  await expect(page).toHaveURL(/\/login$/);
  const settled = page.waitForResponse('**/api/v1/auth/session');
  release();
  await settled;
  await page.waitForTimeout(300);
  await expect(page.getByTestId('account-menu-toggle')).toHaveCount(0);
  await expect(page).toHaveURL(/\/login$/);
});
