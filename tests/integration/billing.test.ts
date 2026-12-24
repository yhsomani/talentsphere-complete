import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { signWebhook } from '../helpers/webhook.js';
import { TEST_WEBHOOK_SECRET } from '../../test-secrets.mjs';

describe('Billing, Subscriptions & Monetization Integration (F-16, Section 64, WF-16, WIT-016)', () => {
  let app: FastifyInstance;
  let candidateToken: string;
  let candidateUserId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
      // No payment processor exists: paid plans activate only in the explicit
      // simulated mode (see the 'disabled' suite below for the default).
      BILLING_MODE: 'simulated',
      BILLING_WEBHOOK_SECRET: TEST_WEBHOOK_SECRET,
    } as never);
    await app.ready();

    // Register a test candidate
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'billing.user@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Jordan Billing Pro',
        role: 'candidate',
      },
    });

    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.body);
    candidateToken = body.token;
    candidateUserId = body.user.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('allows public access to platform pricing catalog with integer minor units', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/plans',
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(Array.isArray(body.plans)).toBe(true);
    expect(body.plans.length).toBeGreaterThanOrEqual(4);

    const proPlan = body.plans.find((p: any) => p.tier === 'candidate_pro');
    expect(proPlan).toBeDefined();
    expect(proPlan.priceMonthlyCents).toBe(1999);
    expect(proPlan.currency).toBe('USD');
  });

  it('rejects unauthenticated requests to subscription endpoints with 401', async () => {
    const resGet = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/subscription',
    });
    expect(resGet.statusCode).toBe(401);
    const getBody = JSON.parse(resGet.body);
    expect(getBody.error.code).toBe('UNAUTHENTICATED');
    expect(getBody.error.message).toContain('Missing or malformed Authorization header');

    const resPost = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      payload: { planTier: 'candidate_pro' },
    });
    expect(resPost.statusCode).toBe(401);
    const postBody = JSON.parse(resPost.body);
    expect(postBody.error.code).toBe('UNAUTHENTICATED');
    expect(postBody.error.message).toContain('Missing or malformed Authorization header');
  });

  it('returns default free subscription and baseline entitlements for new user', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/subscription',
      headers: { authorization: `Bearer ${candidateToken}` },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.subscription.planTier).toBe('free');
    expect(body.subscription.status).toBe('active');
    expect(body.entitlements.aiDailyRequestsLimit).toBe(5);
    expect(body.entitlements.aiDailyTokensLimit).toBe(5000);
    expect(body.entitlements.hasAdvancedAnalytics).toBe(false);
  });

  it('subscribes to candidate_pro plan with idempotency and updates entitlements', async () => {
    const idempotencyKey = 'sub_idem_key_unique_888';

    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: {
        planTier: 'candidate_pro',
        billingCycle: 'monthly',
        idempotencyKey,
      },
    });

    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.body);
    expect(body.subscription.planTier).toBe('candidate_pro');
    expect(body.invoice.amountCents).toBe(1999);
    expect(body.invoice.currency).toBe('USD');
    expect(body.entitlements.aiDailyRequestsLimit).toBe(50);
    expect(body.entitlements.aiDailyTokensLimit).toBe(100000);
    expect(body.entitlements.hasAdvancedAnalytics).toBe(true);

    // Duplicate request with same idempotencyKey should return 200 with isDuplicate
    const dupRes = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: {
        planTier: 'candidate_pro',
        billingCycle: 'monthly',
        idempotencyKey,
      },
    });

    expect(dupRes.statusCode).toBe(200);
    const dupBody = JSON.parse(dupRes.body);
    expect(dupBody.isDuplicate).toBe(true);
    expect(dupBody.subscription.planTier).toBe('candidate_pro');
  });

  it('lists user invoices history with exact minor unit values', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/invoices',
      headers: { authorization: `Bearer ${candidateToken}` },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(Array.isArray(body.invoices)).toBe(true);
    expect(body.invoices.length).toBeGreaterThanOrEqual(1);
    expect(body.invoices[0].amountCents).toBe(1999);
  });

  it('queues one follow-up job when the same subscribe request is repeated (GAP-341)', async () => {
    const queuedJobs = async (userId: string) => {
      const res = await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' });
      expect(res.statusCode).toBe(200);
      const { jobs } = JSON.parse(res.body) as {
        jobs: { type: string; payload: { userId?: string } }[];
      };
      return jobs.filter(
        (job) => job.type === 'billing.subscription.created' && job.payload.userId === userId
      );
    };
    const register = async (email: string) => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: 'Robin Repeat',
          role: 'candidate',
        },
      });
      expect(res.statusCode).toBe(201);
      const { token, user } = JSON.parse(res.body);
      const subscribe = () =>
        app.inject({
          method: 'POST',
          url: '/api/v1/billing/subscribe',
          headers: { authorization: `Bearer ${token}` },
          payload: {
            planTier: 'candidate_pro',
            billingCycle: 'monthly',
            idempotencyKey: `sub_idem_repeat_${user.id}`,
          },
        });
      return { userId: user.id as string, subscribe };
    };

    // One after the other, then two at the same moment.
    const later = await register('billing.repeat@example.com');
    expect((await later.subscribe()).statusCode).toBe(201);
    const repeated = await later.subscribe();
    expect(repeated.statusCode).toBe(200);
    expect(JSON.parse(repeated.body).isDuplicate).toBe(true);
    expect(await queuedJobs(later.userId)).toHaveLength(1);

    const together = await register('billing.together@example.com');
    const answers = await Promise.all([together.subscribe(), together.subscribe()]);
    expect(answers.map((res) => res.statusCode).sort()).toEqual([200, 201]);
    expect(await queuedJobs(together.userId)).toHaveLength(1);
  });

  it('cancels active subscription gracefully', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/cancel',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: {
        immediate: false,
        reason: 'Finished job search successfully',
      },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.subscription.cancelAtPeriodEnd).toBe(true);
    expect(body.subscription.status).toBe('active');
  });

  it('rejects reuse of an idempotency key for a different plan or cycle with 409', async () => {
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'billing.conflict@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Casey Conflict',
        role: 'candidate',
      },
    });
    expect(reg.statusCode).toBe(201);
    const headers = { authorization: `Bearer ${JSON.parse(reg.body).token}` };
    const idempotencyKey = 'sub_idem_conflict_001';

    const first = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers,
      payload: { planTier: 'candidate_pro', billingCycle: 'monthly', idempotencyKey },
    });
    expect(first.statusCode).toBe(201);

    const different = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers,
      payload: { planTier: 'candidate_pro', billingCycle: 'yearly', idempotencyKey },
    });
    expect(different.statusCode).toBe(409);
    const diffBody = JSON.parse(different.body);
    expect(diffBody.error.code).toBe('CONFLICT');
    expect(diffBody.error.message).toContain('already used for a different plan or billing cycle');

    // Exactly one invoice exists: the conflicting replay created nothing.
    const invoices = await app.inject({ method: 'GET', url: '/api/v1/billing/invoices', headers });
    expect(JSON.parse(invoices.body).invoices).toHaveLength(1);
  });

  it('keeps the original cancellation timestamp when cancel is requested twice', async () => {
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'billing.cancel2@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Robin Recancel',
        role: 'candidate',
      },
    });
    const headers = { authorization: `Bearer ${JSON.parse(reg.body).token}` };
    const sub = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers,
      payload: { planTier: 'candidate_pro', billingCycle: 'monthly' },
    });
    expect(sub.statusCode).toBe(201);

    const cancelOnce = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/cancel',
      headers,
      payload: { immediate: false },
    });
    expect(cancelOnce.statusCode).toBe(200);
    const stamped = JSON.parse(cancelOnce.body).subscription.canceledAt;

    const cancelTwice = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/cancel',
      headers,
      payload: { immediate: false },
    });
    expect(cancelTwice.statusCode).toBe(200);
    expect(JSON.parse(cancelTwice.body).subscription.canceledAt).toBe(stamped);
  });

  it('processes payment webhook with replay resistance (WIT-016)', async () => {
    const idempotencyKey = 'stripe_evt_webhook_999';

    // First arrival of webhook event
    const event = {
      eventType: 'invoice.payment_succeeded',
      idempotencyKey,
      userId: candidateUserId,
      amountCents: 1999,
      currency: 'USD',
    };
    const signed = signWebhook(event);
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/webhook',
      headers: signed.headers,
      payload: signed.body,
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.status).toBe('success');
    expect(body.eventId).toBeDefined();

    // Replay of same webhook event
    const resigned = signWebhook(event);
    const replayRes = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/webhook',
      headers: resigned.headers,
      payload: resigned.body,
    });

    expect(replayRes.statusCode).toBe(200);
    const replayBody = JSON.parse(replayRes.body);
    expect(replayBody.replayed).toBe(true);

    // Verify async worker events were dispatched
    const workerRes = await app.inject({
      method: 'GET',
      url: '/api/v1/internal/worker-jobs',
    });
    expect(workerRes.statusCode).toBe(200);
    const workerBody = JSON.parse(workerRes.body);
    const jobTypes = workerBody.jobs.map((j: any) => j.type);
    expect(jobTypes).toContain('billing.subscription.created');
    expect(jobTypes).toContain('billing.subscription.cancelled');
    expect(jobTypes).toContain('billing.webhook.received');
    // What somebody paid is in their invoice, not in the job.
    const created = workerBody.jobs.find((j: any) => j.type === 'billing.subscription.created');
    expect(Object.keys(created.payload).sort()).toEqual(['planTier', 'subscriptionId', 'userId']);
  });
});

describe('Billing without a payment processor (BILLING_MODE default)', () => {
  let app: FastifyInstance;
  let token: string;

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', LOG_LEVEL: 'error' } as never);
    await app.ready();
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'no.payments@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'No Payments',
      },
    });
    token = JSON.parse(res.body).token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('refuses to activate a paid plan that nobody paid for', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/subscribe',
      headers: { authorization: `Bearer ${token}` },
      payload: { planTier: 'candidate_pro', billingCycle: 'monthly' },
    });
    expect(res.statusCode).toBe(503);
    expect(res.json().error.code).toBe('SERVICE_UNAVAILABLE');
    expect(res.json().error.message).toContain('Paid plans are not available yet');

    const sub = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/subscription',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(sub.json().subscription.planTier).toBe('free');
    const invoices = await app.inject({
      method: 'GET',
      url: '/api/v1/billing/invoices',
      headers: { authorization: `Bearer ${token}` },
    });
    expect(invoices.json().invoices).toHaveLength(0);
  });

  it('refuses every webhook while no signing secret is configured', async () => {
    const signed = signWebhook({
      eventType: 'invoice.paid',
      idempotencyKey: 'unconfigured-1',
      userId: '00000000-0000-4000-a000-000000000001',
      amountCents: 100,
    });
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/billing/webhook',
      headers: signed.headers,
      payload: signed.body,
    });
    expect(res.statusCode).toBe(503);
    const body = res.json();
    expect(body.error.code).toBe('SERVICE_UNAVAILABLE');
    expect(body.error.message).toContain('Billing webhooks are not configured');
  });
});
