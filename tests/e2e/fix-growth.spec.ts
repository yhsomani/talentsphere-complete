/**
 * Interaction fixes on the growth pages: confirmation before something is
 * thrown away, no stale dialog timer, and no endless or lost states. Failures
 * and slow replies are produced by intercepting the API.
 */
import { test, expect, type Page } from '@playwright/test';
import { registerAccount, useSession } from './fixtures.js';

const json = (body: unknown, status = 200) => ({
  status,
  contentType: 'application/json',
  body: JSON.stringify(body),
});

const role = {
  id: 'wh-fix-growth',
  companyName: 'Northwind',
  title: 'Engineer',
  startDate: '2022-01-01',
  isCurrent: true,
  verificationStatus: 'unverified',
  verificationScore: 0,
  badgeTier: 'none',
  references: [],
};

async function signIn(page: Page, request: Parameters<typeof registerAccount>[0], label: string) {
  await useSession(page, await registerAccount(request, label));
}

test('leaving a challenge with typed code asks first', async ({ page, request }) => {
  await signIn(page, request, 'fix-leave');
  await page.route('**/api/v1/challenges', (route) =>
    route.fulfill(
      json({
        challenges: [
          {
            id: 'c1',
            title: 'Trim',
            description: 'Trim a string.',
            difficulty: 'easy',
            category: 'strings',
            timeLimitMs: 1000,
            policyMode: 'OPEN',
            publicTestCases: [],
          },
        ],
      })
    )
  );
  await page.route('**/start-session', (route) =>
    route.fulfill(json({ session: { id: 's1', timeLimitSeconds: 600 } }))
  );

  await page.goto('/assessments');
  await page.getByTestId('challenge-start').click();
  await page.getByTestId('challenge-code').fill('const a = 1;');
  await page.getByTestId('challenge-leave').click();
  await page.getByTestId('confirm-cancel').click();
  await expect(page.getByTestId('challenge-code')).toHaveValue('const a = 1;');

  await page.getByTestId('challenge-leave').click();
  await page.getByTestId('confirm-accept').click();
  await expect(page.getByTestId('challenge-session')).toHaveCount(0);
  await expect(page.getByTestId('challenge-start')).toBeFocused();
});

test('closing a sent reference dialog does not let its timer close the next one', async ({
  page,
  request,
}) => {
  await signIn(page, request, 'fix-reference');
  await page.route('**/api/v1/candidates/*/work-history', (route) =>
    route.fulfill(json({ workHistories: [role] }))
  );
  await page.route('**/references/request', (route) =>
    route.fulfill(json({ reference: { status: 'requested' } }, 201))
  );
  await page.clock.install();
  await page.goto('/evidence');

  await page.getByTestId(`request-ref-${role.id}`).click();
  await page.getByTestId('input-ref-name').fill('Alex Morgan');
  await page.getByTestId('input-ref-email').fill('alex@northwind.test');
  await page.getByTestId('submit-reference-btn').click();
  await expect(page.getByTestId('ref-success')).toBeVisible();
  await expect(page.getByTestId('submit-reference-btn')).toBeDisabled();
  await page.keyboard.press('Escape');

  await page.getByTestId(`request-ref-${role.id}`).click();
  await page.getByTestId('input-ref-name').fill('Sam Lee');
  await page.clock.fastForward(3000);
  await expect(page.getByTestId('input-ref-name')).toHaveValue('Sam Lee');

  // Typed input is not thrown away by Escape without asking.
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('modal-discard')).toBeVisible();
});

test('an accepted code that does not verify the role is not shown as verified', async ({
  page,
  request,
}) => {
  await signIn(page, request, 'fix-unmatched');
  const pending = {
    ...role,
    emailVerificationPending: {
      email: 'me@elsewhere.test',
      expiresAt: new Date(Date.now() + 600_000).toISOString(),
    },
  };
  await page.route('**/api/v1/candidates/*/work-history', (route) =>
    route.fulfill(json({ workHistories: [pending] }))
  );
  await page.route('**/verify-email', (route) =>
    route.fulfill(json({ workHistory: pending, message: 'Mailbox confirmed, employer not.' }))
  );

  await page.goto('/evidence');
  await page.getByTestId(`verify-code-input-${role.id}`).fill('123456');
  await page.getByTestId(`verify-code-submit-${role.id}`).click();
  await expect(page.getByTestId(`verify-unverified-${role.id}`)).toHaveText(
    'Mailbox confirmed, employer not.'
  );
  await expect(page.getByText('Email verified', { exact: true })).toHaveCount(0);
});

test('career says the session could not be confirmed instead of loading for ever', async ({
  page,
  request,
}) => {
  await signIn(page, request, 'fix-career');
  await page.route('**/api/v1/auth/session', (route) => route.fulfill(json({}, 500)));
  await page.goto('/career');
  await expect(page.getByTestId('session-error')).toBeVisible();
});

test('a course that fails to load keeps its way back and retries in place', async ({
  page,
  request,
}) => {
  await signIn(page, request, 'fix-course');
  await page.route('**/api/v1/courses/missing-load**', (route) => route.fulfill(json({}, 500)));
  await page.goto('/learning/missing-load');
  await expect(page.getByTestId('load-error')).toBeVisible();
  await expect(page.getByRole('link', { name: 'All courses' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Course');
});
