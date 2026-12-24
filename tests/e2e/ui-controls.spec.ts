/**
 * Rules every screen shares, from the review against the ui-ux-pro-max guidelines
 * (docs/experience/UI_UX_DESIGN_SYSTEM.md, section 2): a password can be checked,
 * a finger can hit every control, and a message or a refused click says why.
 */
import { test, expect, type Page } from '@playwright/test';
import { publishJob, registerAccount, useSession } from './fixtures.js';

test('a password can be shown, and is hidden again when the form is sent', async ({ page }) => {
  await page.route('**/api/v1/auth/login', (route) =>
    route.fulfill({ status: 401, json: { error: { message: 'Wrong email or password.' } } })
  );
  await page.goto('/login');
  const password = page.getByLabel('Password');
  await password.fill('correct horse battery');
  await expect(password).toHaveAttribute('type', 'password');

  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  await expect(password).toHaveValue('correct horse battery');
  await page.getByRole('button', { name: 'Hide password' }).click();
  await expect(password).toHaveAttribute('type', 'password');

  await page.getByRole('button', { name: 'Show password' }).click();
  await page.getByLabel('Email address').fill('someone@example.com');
  await page.getByTestId('login-submit').click();
  await expect(password).toHaveAttribute('type', 'password');
  // An error has a mark of its own, not only a colour (WCAG 1.4.1).
  await expect(page.getByTestId('login-error').locator('svg')).toBeVisible();
});

test('a message under a field goes once the field answers it', async ({ page }) => {
  await page.goto('/signup');
  await page.getByTestId('signup-name').fill('A');
  await page.getByTestId('signup-submit').evaluate((b: HTMLButtonElement) => {
    b.form!.noValidate = true;
  });
  await page.getByTestId('signup-submit').click();
  const message = page.getByText('Enter your full name.');
  await expect(message).toBeVisible();
  await page.getByTestId('signup-name').fill('Ada');
  await expect(message).toHaveCount(0);
});

/** Buttons and stand-alone links lower than 44px. A link in a sentence is exempt. */
const lowControls = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('button, a.btn, a.tap, a.back, .foot a, summary')]
      .filter((el) => el.getClientRects().length > 0 && !el.closest('.sr-only'))
      .filter((el) => el.getBoundingClientRect().height < 43.5)
      .map((el) => `${el.textContent?.trim()} ${Math.round(el.getBoundingClientRect().height)}px`)
  );

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('every control is tall enough for a finger', async ({ page, request }) => {
    const { jobId } = await publishJob(request, {});
    for (const path of ['/', '/login', '/signup', '/checkout', '/jobs', `/jobs/${jobId}`]) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.skeleton')).toHaveCount(0);
      expect(await lowControls(page), path).toEqual([]);
    }
    await useSession(page, await registerAccount(request, 'touch'));
    for (const path of ['/dashboard', '/evidence', '/resumes', '/profile', '/settings']) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.skeleton')).toHaveCount(0);
      expect(await lowControls(page), path).toEqual([]);
    }
  });
});

test('the whole job record opens the job', async ({ page, request }) => {
  const { jobId } = await publishJob(request, {});
  await page.goto('/jobs');
  const card = page.getByTestId(`job-card-${jobId}`);
  const box = (await card.boundingBox())!;
  // Its far lower corner, away from the name.
  await card.click({ position: { x: box.width - 12, y: box.height - 12 } });
  await expect(page).toHaveURL(new RegExp(`/jobs/${jobId}$`));
});

test('Send with nothing written says what is missing', async ({ page, request }) => {
  await useSession(page, await registerAccount(request, 'empty-send'));
  await page.route('**/api/v1/threads/t-1', (route) =>
    route.fulfill({
      status: 200,
      json: { thread: { id: 't-1' }, participants: [], messages: [] },
    })
  );
  await page.goto('/messages/t-1');
  await page.getByTestId('message-send').click();
  const box = page.getByTestId('message-input');
  await expect(box).toBeFocused();
  await expect(box).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText('Write a message first.')).toBeVisible();
  await box.fill('Hello');
  await expect(page.getByText('Write a message first.')).toHaveCount(0);
});

test('nothing that opens fades its text in', async ({ page }) => {
  // Text that starts see-through is below the contrast minimum until it has arrived.
  await page.goto('/');
  const fading = await page.evaluate(() => {
    const out: string[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      for (const rule of Array.from(sheet.cssRules)) {
        if (!(rule instanceof CSSKeyframesRule)) continue;
        for (const frame of Array.from(rule.cssRules) as CSSKeyframeRule[]) {
          if (frame.style.opacity) out.push(rule.name);
        }
      }
    }
    return out;
  });
  expect(fading).toEqual([]);
});
