/**
 * On a wide screen the other conversations stand beside the open one, so people
 * switch between them without leaving the page. What was written to one person
 * must never be shown under, or sent to, another (verification finding N-1).
 */
import { test, expect, type Page } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

let recruiter: Awaited<ReturnType<typeof registerAccount>>;
const threads: string[] = [];

test.beforeEach(async ({ request, page }) => {
  threads.length = 0;
  const job = await publishJob(request);
  recruiter = job.recruiter;
  for (const name of ['Person One', 'Person Two']) {
    const person = await registerAccount(request, 'switch', 'candidate', name);
    await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
      headers: { authorization: `Bearer ${person.token}` },
      data: {},
    });
    const res = await request.post(`${API_BASE}/threads`, {
      headers: { authorization: `Bearer ${recruiter.token}` },
      data: {
        recipientId: person.profile.id,
        subject: 'A job',
        initialMessage: `Hello ${name}`,
      },
    });
    expect(res.status(), await res.text()).toBe(201);
    threads.push((await res.json()).thread.id);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await useSession(page, recruiter);
  await page.goto(`/messages/${threads[0]}`);
  await expect(page.locator('h1')).toHaveText('Person One');
});

const openSecond = (page: Page) =>
  page.getByRole('navigation', { name: 'Conversations' }).getByRole('link', { name: /Person Two/ });

test('a draft for one person does not follow to the next conversation', async ({ page }) => {
  await page.getByTestId('message-input').fill('Only for Person One');
  page.once('dialog', (dialog) => void dialog.accept());
  await openSecond(page).click();
  await expect(page.locator('h1')).toHaveText('Person Two');
  await expect(page.getByTestId('message-input')).toHaveValue('');
});

test('while the next conversation loads or fails, the last one is gone', async ({ page }) => {
  let answer = () => {};
  const held = new Promise<void>((done) => (answer = done));
  await page.route(`**/api/v1/threads/${threads[1]}`, async (route) => {
    await held;
    await route.fulfill({ status: 500, json: { error: { code: 'INTERNAL', message: 'down' } } });
  });
  await openSecond(page).click();
  await expect(page.getByTestId('conversation-loading')).toBeVisible();
  await expect(page.locator('h1')).not.toHaveText('Person One');
  await expect(page.getByTestId('conversation-messages')).toHaveCount(0);
  await expect(page.getByTestId('message-input')).toHaveCount(0);
  // The list stays, so there is a way back.
  await expect(openSecond(page)).toBeVisible();

  answer();
  await expect(page.getByTestId('conversation-error')).toBeVisible();
  await expect(page.getByTestId('message-input')).toHaveCount(0);
});
