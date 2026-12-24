import { test, expect } from '@playwright/test';
import { registerAccount, useSession } from './fixtures.js';

/**
 * C-21 (a), K-09: a checkout key is reused only when the outcome of the last
 * attempt is unknown (network failure or timeout), so the server (and Stripe)
 * can return the session it may already have opened. After an answered
 * failure (here a 503) the retry gets a NEW key: Stripe may have stored that
 * failure under the old key and would replay it. Changing the cycle is a new
 * purchase and gets a new key. Billing is disabled in the e2e API, so the
 * plans and checkout responses are intercepted.
 */
const json = (body: unknown, status = 200) => ({
  status,
  contentType: 'application/json',
  body: JSON.stringify(body),
});

const PLANS = {
  checkoutEnabled: true,
  plans: [
    {
      tier: 'candidate_pro',
      name: 'Candidate Pro',
      description: 'Test plan',
      priceMonthlyCents: 1999,
      priceYearlyCents: 19999,
      features: ['Test feature'],
      currency: 'USD',
      targetRole: 'candidate',
    },
  ],
};

test('checkout keys: reused after a network failure, new after an answered failure or a cycle change', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'checkout-key');
  await useSession(page, account);

  await page.route('**/api/v1/billing/plans', (route) => route.fulfill(json(PLANS)));
  const bodies: Array<{ planTier: string; billingCycle: string; idempotencyKey?: string }> = [];
  await page.route('**/api/v1/billing/checkout', (route) => {
    bodies.push(route.request().postDataJSON());
    // The first attempt never gets an answer (outcome unknown); every later
    // one fails with 503, so the page stays put and the user can retry.
    if (bodies.length === 1) return route.abort('failed');
    return route.fulfill(
      json(
        {
          error: {
            code: 'SERVICE_UNAVAILABLE',
            message: 'Try again in a moment.',
            request_id: 'r',
          },
        },
        503
      )
    );
  });

  await page.goto('/checkout');
  const subscribe = page.getByTestId('subscribe-candidate_pro');
  await expect(subscribe).toBeEnabled();
  await subscribe.click(); // network failure
  await expect.poll(() => bodies.length).toBe(1);
  await expect(subscribe).toBeEnabled();
  await subscribe.click(); // same key; answered 503
  await expect.poll(() => bodies.length).toBe(2);
  await expect(subscribe).toBeEnabled();
  await subscribe.click(); // new key after the 503
  await expect.poll(() => bodies.length).toBe(3);

  await page.getByTestId('cycle-yearly').click();
  await expect(subscribe).toBeEnabled();
  await subscribe.click();
  await expect.poll(() => bodies.length).toBe(4);

  expect(bodies[0].idempotencyKey).toBeTruthy();
  expect(bodies[1].idempotencyKey).toBe(bodies[0].idempotencyKey);
  expect(bodies[2].idempotencyKey).toBeTruthy();
  expect(bodies[2].idempotencyKey).not.toBe(bodies[1].idempotencyKey);
  expect(bodies[3]).toMatchObject({ planTier: 'candidate_pro', billingCycle: 'yearly' });
  expect(bodies[3].idempotencyKey).not.toBe(bodies[2].idempotencyKey);
  expect(bodies[3].idempotencyKey).not.toBe(bodies[0].idempotencyKey);
});

test('the pricing page speaks of paid plans only when they are on offer (GAP-062)', async ({
  page,
}) => {
  await page.route('**/api/v1/billing/plans', (route) => route.fulfill(json(PLANS)));
  await page.goto('/checkout');
  await expect(page.getByTestId('paid-plans')).toBeVisible();
  await expect(page.getByText('nothing here asks for a card')).toHaveCount(0);
  await expect(page.getByText('The paid plans below are optional')).toBeVisible();
  await expect(page.getByTestId('checkout-returned')).toHaveCount(0);

  // The address can be typed by anyone, so coming back is not a confirmation.
  await page.goto('/checkout?checkout=success');
  await expect(page.getByTestId('checkout-returned')).toContainText(
    'once the payment is confirmed'
  );
  await page.goto('/checkout?checkout=cancelled');
  await expect(page.getByTestId('checkout-returned')).toContainText('has not changed');
});

test('a failed load of the paid plans says so and can be tried again (GAP-063)', async ({
  page,
}) => {
  let broken = true;
  await page.route('**/api/v1/billing/plans', (route) =>
    broken
      ? route.fulfill(
          json({ error: { code: 'INTERNAL', message: 'Failed.', request_id: 'r' } }, 500)
        )
      : route.fulfill(json(PLANS))
  );
  await page.goto('/checkout');
  const error = page.getByTestId('paid-plans-error');
  await expect(error).toContainText('could not check whether paid plans are available');
  broken = false;
  await error.getByTestId('load-error-retry').click();
  await expect(page.getByTestId('paid-plans')).toBeVisible();
  await expect(error).toHaveCount(0);
});

test('a plan the account cannot buy says why instead of offering Subscribe (GAP-356)', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'checkout-role');
  await useSession(page, account);
  const recruiterPlan = {
    ...PLANS.plans[0],
    tier: 'recruiter_starter',
    name: 'Recruiter Starter',
    targetRole: 'recruiter',
  };
  await page.route('**/api/v1/billing/plans', (route) =>
    route.fulfill(json({ ...PLANS, plans: [...PLANS.plans, recruiterPlan] }))
  );
  await page.goto('/checkout');
  await expect(page.getByTestId('not-for-sale-recruiter_starter')).toHaveText(
    'For hiring accounts only'
  );
  await expect(page.getByTestId('subscribe-recruiter_starter')).toHaveCount(0);
  await expect(page.getByTestId('subscribe-candidate_pro')).toBeEnabled();

  let status = 'active';
  await page.route('**/api/v1/billing/subscription', (route) =>
    route.fulfill(
      json({
        subscription: {
          planTier: 'candidate_pro',
          status,
          cancelAtPeriodEnd: false,
          currentPeriodEnd: '2027-01-24T12:00:00.000Z',
        },
        entitlements: { planTier: status === 'active' ? 'candidate_pro' : 'free' },
      })
    )
  );
  await page.reload();
  await expect(page.getByTestId('not-for-sale-candidate_pro')).toHaveText('Your current plan');
  await expect(page.getByTestId('not-for-sale-recruiter_starter')).toHaveText(
    'You already have a paid plan'
  );

  // A subscription that has ended can be bought again.
  status = 'canceled';
  await page.reload();
  await expect(page.getByTestId('subscribe-candidate_pro')).toBeEnabled();
});
