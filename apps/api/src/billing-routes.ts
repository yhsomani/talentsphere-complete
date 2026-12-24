/**
 * Billing and subscriptions (F-16, Section 64, WF-16, WIT-016): plans, the
 * subscription and its entitlements, invoices, the generic payment webhook and
 * the Stripe set-up (`billing-stripe.ts` holds the Stripe routes). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). All records live in
 * storage.billing.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  PLATFORM_PLANS,
  buildPriceCatalog,
  cancelSubscription,
  createSubscription,
  getPlanEntitlements,
  settleSubscription,
  type AuthPayload,
  type Subscription,
} from '@talentsphere/domain';
import {
  CancelSubscriptionInputSchema,
  ProcessPaymentWebhookInputSchema,
  SubscribePlanInputSchema,
} from '@talentsphere/contracts';
import type { ServerEnv } from '@talentsphere/config';
import {
  cancelWithStripe,
  registerStripeBilling,
  type StripeBillingDeps,
} from './billing-stripe.js';
import { createStripeGateway, type StripeGateway } from './stripe-gateway.js';
import type { Storage, StoredUser } from './storage/index.js';

export interface BillingRouteDeps {
  env: ServerEnv;
  overrides: { stripeGateway?: StripeGateway };
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  safeEqualHex(a: string, b: string): boolean;
  storage: Storage;
  usersById: ReadonlyMap<string, StoredUser>;
}

export async function registerBillingRoutes(app: FastifyInstance, deps: BillingRouteDeps) {
  const { env, overrides, extractUser, dispatchJob, safeEqualHex, storage, usersById } = deps;

  // Stripe (BILLING_MODE=stripe): the gateway owns every SDK call; the catalog
  // maps Stripe price ids to plans on the server, so the client never names a
  // price or an amount.
  const stripeGateway: StripeGateway | undefined =
    env.BILLING_MODE === 'stripe'
      ? (overrides.stripeGateway ??
        createStripeGateway({
          secretKey: env.STRIPE_SECRET_KEY!,
          webhookSecret: env.STRIPE_WEBHOOK_SECRET!,
          logger: app.log,
        }))
      : undefined;
  const priceCatalog = buildPriceCatalog({
    'candidate_pro:monthly': env.STRIPE_PRICE_CANDIDATE_PRO_MONTHLY,
    'candidate_pro:yearly': env.STRIPE_PRICE_CANDIDATE_PRO_YEARLY,
    'recruiter_starter:monthly': env.STRIPE_PRICE_RECRUITER_STARTER_MONTHLY,
    'recruiter_starter:yearly': env.STRIPE_PRICE_RECRUITER_STARTER_YEARLY,
    'recruiter_enterprise:monthly': env.STRIPE_PRICE_RECRUITER_ENTERPRISE_MONTHLY,
    'recruiter_enterprise:yearly': env.STRIPE_PRICE_RECRUITER_ENTERPRISE_YEARLY,
  });
  const stripeDeps: StripeBillingDeps | undefined = stripeGateway
    ? {
        appUrl: env.APP_URL.replace(/\/+$/, ''),
        storage,
        gateway: stripeGateway,
        catalog: priceCatalog,
        extractUser,
        getAccountEmail: (userId) => usersById.get(userId)?.email,
        dispatchJob: (event) => dispatchJob(event),
        log: {
          warn: (obj, msg) => app.log.warn(obj, msg),
          error: (obj, msg) => app.log.error(obj, msg),
        },
      }
    : undefined;

  if (stripeDeps) {
    await registerStripeBilling(app, stripeDeps);
  } else {
    // The routes exist in every mode and refuse honestly when Stripe is off.
    const stripeOff = (): never => {
      throw new DomainError(
        'SERVICE_UNAVAILABLE',
        'Stripe billing is not enabled on this server.',
        {
          billingMode: env.BILLING_MODE,
        }
      );
    };
    app.post('/api/v1/billing/checkout', async (req: FastifyRequest) => {
      extractUser(req);
      return stripeOff();
    });
    app.post('/api/v1/billing/portal', async (req: FastifyRequest) => {
      extractUser(req);
      return stripeOff();
    });
    app.post('/api/v1/billing/stripe-webhook', async () => stripeOff());
  }

  /**
   * Account erasure (F-17): ends the Stripe customer, which also ends its
   * subscriptions, then removes every local billing record. A Stripe failure
   * throws, so the caller can refuse before changing anything else.
   */
  const eraseBillingData = async (userId: string): Promise<void> => {
    const customerId = await storage.billing.getStripeCustomerId(userId);
    if (customerId && stripeGateway) {
      await stripeGateway.deleteCustomer(customerId);
    } else if (customerId) {
      app.log.warn(
        { userId },
        'Stripe customer not deleted at erasure: BILLING_MODE is not stripe; remove it in the Stripe dashboard'
      );
    }
    await storage.billing.eraseUser(userId);
  };

  /** A stable id for the implicit free subscription, so reads need not write. */
  const implicitFreeSubscriptionId = (userId: string): string => {
    const bytes = crypto.createHash('sha256').update(`free-subscription:${userId}`).digest();
    bytes[6] = (bytes[6]! & 0x0f) | 0x50;
    bytes[8] = (bytes[8]! & 0x3f) | 0x80;
    const hex = bytes.subarray(0, 16).toString('hex');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
  };

  /**
   * Applies elapsed time to a user's stored subscription (a scheduled
   * cancellation whose period has ended) and drops entitlements to the free
   * tier when that happens. Returns the up-to-date subscription, if any.
   */
  const settleUserSubscription = async (userId: string): Promise<Subscription | undefined> => {
    const current = await storage.billing.getSubscription(userId);
    if (!current) return undefined;
    const settled = settleSubscription(current);
    if (settled !== current) {
      await storage.billing.saveState({
        subscription: settled,
        entitlements: getPlanEntitlements(userId, 'free'),
      });
    }
    return settled;
  };

  // 1. Get available platform plans (public catalog)
  app.get('/api/v1/billing/plans', async (_req: FastifyRequest, reply: FastifyReply) => {
    return reply.status(200).send({
      plans: Object.values(PLATFORM_PLANS),
      billingMode: env.BILLING_MODE,
      // True only when a purchase can really be started (Stripe is configured).
      checkoutEnabled: env.BILLING_MODE === 'stripe',
    });
  });

  // 2. Get user's current subscription & active entitlements
  app.get('/api/v1/billing/subscription', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);

    let subscription = await settleUserSubscription(session.userId);
    if (!subscription) {
      const now = new Date().toISOString();
      subscription = {
        id: implicitFreeSubscriptionId(session.userId),
        userId: session.userId,
        planTier: 'free',
        status: 'active',
        currentPeriodStart: now,
        currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        cancelAtPeriodEnd: false,
        createdAt: now,
        updatedAt: now,
      };
    }

    const entitlements =
      (await storage.billing.getEntitlements(session.userId)) ??
      getPlanEntitlements(session.userId, subscription.planTier);

    return reply.status(200).send({
      subscription,
      entitlements,
    });
  });

  // 3. Subscribe or upgrade plan tier
  app.post('/api/v1/billing/subscribe', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = SubscribePlanInputSchema.parse(req.body);

    if (input.planTier !== 'free') {
      // With Stripe, paid plans exist only after a verified payment: they are
      // bought through Checkout and activated by Stripe's signed webhook.
      if (env.BILLING_MODE === 'stripe') {
        throw new DomainError(
          'POLICY_VIOLATION',
          'Paid plans are bought through Stripe Checkout: POST /api/v1/billing/checkout.'
        );
      }
      // No processor: activating a paid plan here would hand out paid
      // entitlements and an "invoice" for money never collected, so outside
      // BILLING_MODE=simulated (dev/test only) paid plans are refused.
      if (env.BILLING_MODE !== 'simulated') {
        throw new DomainError(
          'SERVICE_UNAVAILABLE',
          'Paid plans are not available yet. TalentSphere is free while payments are being set up.',
          { billingMode: env.BILLING_MODE }
        );
      }
    }

    // Stripe keeps billing a paid subscription until it is canceled there, so
    // a local switch to "free" would leave the customer paying for nothing.
    if (env.BILLING_MODE === 'stripe') {
      const live = await settleUserSubscription(session.userId);
      if (
        live &&
        live.planTier !== 'free' &&
        ['active', 'trialing', 'past_due'].includes(live.status)
      ) {
        throw new DomainError(
          'CONFLICT',
          'Cancel your paid subscription before switching to the free plan.'
        );
      }
    }

    // Returns the answer and never sends it: awaiting a sent reply gives
    // undefined, so the caller could not see that it was a replay (GAP-341).
    const replayFor = async (key: string) => {
      const match = await storage.billing.findInvoiceByIdempotencyKey(session.userId, key);
      if (!match) return undefined;
      // The same key must mean the same request. Replaying it with a
      // different plan or cycle is a client bug that would otherwise be
      // answered with the first request's result as if it were this one.
      const requestedPlan = PLATFORM_PLANS[input.planTier];
      const requestedAmount =
        input.billingCycle === 'yearly'
          ? requestedPlan.priceYearlyCents
          : requestedPlan.priceMonthlyCents;
      if (requestedAmount !== match.amountCents) {
        throw new DomainError(
          'CONFLICT',
          'This idempotency key was already used for a different plan or billing cycle.'
        );
      }
      return {
        message: 'Subscription already active for this idempotency key.',
        subscription: await storage.billing.getSubscription(session.userId),
        invoice: match,
        entitlements: await storage.billing.getEntitlements(session.userId),
        isDuplicate: true,
      };
    };

    if (input.idempotencyKey) {
      const replay = await replayFor(input.idempotencyKey);
      if (replay) return reply.status(200).send(replay);
    }

    const result = createSubscription({
      userId: session.userId,
      planTier: input.planTier,
      billingCycle: input.billingCycle,
      idempotencyKey: input.idempotencyKey,
      // Reaching here with a paid tier is only possible under
      // BILLING_MODE=simulated (guarded above; refused in production config).
      allowSimulatedPayment: env.BILLING_MODE === 'simulated',
    });

    const saved = await storage.billing.saveState({
      subscription: result.subscription,
      entitlements: result.entitlements,
      invoice: result.invoice,
    });
    if (saved === 'duplicate' && input.idempotencyKey) {
      // A concurrent request with the same key committed first.
      const replay = await replayFor(input.idempotencyKey);
      if (replay) return reply.status(200).send(replay);
    }

    await dispatchJob({
      type: 'billing.subscription.created',
      payload: {
        userId: session.userId,
        subscriptionId: result.subscription.id,
        planTier: result.subscription.planTier,
      },
      enqueuedAt: new Date().toISOString(),
    });

    return reply.status(201).send({
      message: 'Subscription successfully activated.',
      // Re-read: an existing row keeps its id when the plan changes.
      subscription: (await storage.billing.getSubscription(session.userId)) ?? result.subscription,
      invoice: result.invoice,
      entitlements: result.entitlements,
    });
  });

  // 4. Cancel active subscription
  app.post('/api/v1/billing/cancel', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CancelSubscriptionInputSchema.parse(req.body || {});

    const current = await settleUserSubscription(session.userId);
    if (!current || current.planTier === 'free' || current.status === 'canceled') {
      throw new DomainError(
        'INVALID_STATE_TRANSITION',
        'No active paid subscription found to cancel.'
      );
    }

    let cancelled: Subscription;
    if (current.stripeSubscriptionId) {
      // Stripe is the source of truth: cancel there first, then mirror it.
      if (!stripeDeps) {
        throw new DomainError(
          'SERVICE_UNAVAILABLE',
          'This subscription is managed by Stripe, which is not configured on this server.'
        );
      }
      cancelled = await cancelWithStripe(stripeDeps, current, input.immediate);
    } else {
      cancelled = cancelSubscription(current, input.immediate);
      await storage.billing.saveState({
        subscription: cancelled,
        ...(input.immediate ? { entitlements: getPlanEntitlements(session.userId, 'free') } : {}),
      });
    }

    await dispatchJob({
      type: 'billing.subscription.cancelled',
      payload: {
        userId: session.userId,
        subscriptionId: cancelled.id,
        immediate: input.immediate,
      },
      enqueuedAt: new Date().toISOString(),
    });

    return reply.status(200).send({
      message: input.immediate
        ? 'Subscription canceled immediately.'
        : 'Subscription set to cancel at end of current billing period.',
      subscription: cancelled,
    });
  });

  // 5. Get user invoices history
  app.get('/api/v1/billing/invoices', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const invoices = await storage.billing.listInvoices(session.userId);

    return reply.status(200).send({
      invoices,
    });
  });

  // 6. External Payment Webhook (signed, replay-resistant, idempotent - WIT-016)
  //
  // Generic provider-agnostic endpoint (kept for non-Stripe senders; Stripe uses
  // /api/v1/billing/stripe-webhook with its own signature scheme). Every call
  // must carry
  //   x-talentsphere-signature: t=<unix seconds>,v1=<hex HMAC-SHA256>
  // over `${t}.${rawBody}` with BILLING_WEBHOOK_SECRET, within five minutes.
  // With no secret configured the endpoint refuses everything: an
  // unconfigured webhook must never fall back to trusting its callers.
  // Replays are recognised durably: the idempotency key is stored with the
  // event, so a retry after a restart is still a replay.
  const WEBHOOK_TOLERANCE_SECONDS = 300;
  await app.register(async (scope) => {
    // The signature covers the exact bytes received, so this route keeps the
    // raw body; parsing still goes through Fastify's hardened JSON parser.
    const defaultJsonParser = scope.getDefaultJsonParser('error', 'error');
    scope.addContentTypeParser('application/json', { parseAs: 'string' }, (req, body, done) => {
      (req as FastifyRequest & { rawBody?: string }).rawBody = body as string;
      defaultJsonParser(req, body as string, done);
    });

    scope.post('/api/v1/billing/webhook', async (req: FastifyRequest, reply: FastifyReply) => {
      if (!env.BILLING_WEBHOOK_SECRET) {
        throw new DomainError('SERVICE_UNAVAILABLE', 'Billing webhooks are not configured.');
      }
      const header = req.headers['x-talentsphere-signature'];
      const parts = new Map(
        (typeof header === 'string' ? header : '')
          .split(',')
          .map((kv) => kv.trim().split('=') as [string, string])
      );
      const timestamp = Number(parts.get('t'));
      const provided = parts.get('v1') ?? '';
      const rawBody = (req as FastifyRequest & { rawBody?: string }).rawBody ?? '';
      const expected = crypto
        .createHmac('sha256', env.BILLING_WEBHOOK_SECRET)
        .update(`${timestamp}.${rawBody}`)
        .digest('hex');
      const fresh =
        Number.isFinite(timestamp) &&
        Math.abs(Date.now() / 1000 - timestamp) <= WEBHOOK_TOLERANCE_SECONDS;
      if (!fresh || !safeEqualHex(provided, expected)) {
        throw new DomainError('UNAUTHENTICATED', 'Webhook signature is missing, invalid or stale.');
      }

      const input = ProcessPaymentWebhookInputSchema.parse(req.body);

      // A signed event about nobody must not be recorded against a user id
      // that does not exist.
      if (!usersById.has(input.userId)) {
        throw new DomainError('NOT_FOUND', 'The webhook refers to an unknown user.');
      }

      const outcome = await storage.billing.applyEvent({
        provider: 'generic',
        providerEventId: input.idempotencyKey,
        eventType: input.eventType,
        userId: input.userId,
        payload: {
          amountCents: input.amountCents,
          currency: input.currency,
          subscriptionId: input.subscriptionId,
        },
      });
      if (outcome === 'duplicate') {
        return reply.status(200).send({
          replayed: true,
          message: 'Billing event already processed (idempotent duplicate).',
          eventId: input.idempotencyKey,
        });
      }

      await dispatchJob({
        type: 'billing.webhook.received',
        payload: {
          eventId: input.idempotencyKey,
          eventType: input.eventType,
          userId: input.userId,
        },
        enqueuedAt: new Date().toISOString(),
      });

      return reply.status(200).send({
        status: 'success',
        message: 'Billing webhook processed successfully.',
        eventId: input.idempotencyKey,
      });
    });
  });

  return { eraseBillingData, settleUserSubscription };
}
