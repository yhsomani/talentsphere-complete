import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { formatMoney } from '../lib/format.js';
import { createStableKeyer } from '../lib/idempotency.js';
import { Button, LoadError, Notice, Section, CheckIcon } from './ui/index.js';

interface Plan {
  tier: string;
  name: string;
  description: string;
  priceMonthlyCents: number;
  priceYearlyCents: number;
  features: string[];
  currency: string;
  targetRole: string;
}

interface SubscriptionState {
  planTier: string;
  status: string;
  cancelAtPeriodEnd: boolean;
  currentPeriodEnd: string;
}

interface UsageState {
  requestsUsed: number;
  requestsLimit: number;
  tokensUsed: number;
  tokensLimit: number;
}

interface PlansResponse {
  plans: Plan[];
  checkoutEnabled?: boolean;
}

export interface PaidPlansOffer {
  /** Empty unless the server says a purchase can really be started (Stripe configured). */
  plans: Plan[];
  failed: boolean;
  load(): Promise<void>;
}

/** The paid plans on offer. The pricing page's own words depend on them too (GAP-062). */
export function usePaidPlans(): PaidPlansOffer {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    try {
      const data = await apiJson<PlansResponse>('/api/v1/billing/plans');
      setPlans(data.checkoutEnabled ? data.plans.filter((p) => p.tier !== 'free') : []);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  return { plans, failed, load };
}

// Mirrors ROLES_FOR_PLAN and isLive in apps/api/src/billing-stripe.ts, for
// display only: the server refuses the purchase in any case.
const PLAN_ROLES: Record<string, readonly string[]> = {
  candidate: ['candidate'],
  recruiter: ['recruiter', 'hiring_manager'],
};
const LIVE_STATUSES = ['active', 'trialing', 'past_due'];

/**
 * Paid plans, shown only when they are on offer. Otherwise this renders
 * nothing and the page keeps its free-only early-access copy. The browser sends
 * a plan name only; the price is chosen and charged by Stripe on the server.
 */
export const PaidPlans: React.FC<{
  signedIn: boolean;
  /** Null while the session is not known yet. */
  roles: readonly string[] | null;
  offer: PaidPlansOffer;
}> = ({ signedIn, roles, offer: { plans, failed, load } }) => {
  const [subscription, setSubscription] = useState<SubscriptionState | null>(null);
  const [entitledTier, setEntitledTier] = useState<string | null>(null);
  const [usage, setUsage] = useState<UsageState | null>(null);
  const [subscriptionFailed, setSubscriptionFailed] = useState(false);
  const [usageFailed, setUsageFailed] = useState(false);
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // A retry of the same plan and cycle (after a timeout or error) reuses its
  // key, so the server returns the same Checkout Session instead of opening
  // a second one (C-21). Another plan or cycle is a new purchase: a new key.
  const checkoutKeyer = useRef(createStableKeyer());

  // Display only: the server decides the plan and the limits. Asked only
  // when paid plans are on offer, because nothing here is shown otherwise
  // (the AI usage meter is kept in memory, GAP-040).
  const offered = plans.length > 0;
  useEffect(() => {
    if (!signedIn || !offered) return;
    const controller = new AbortController();
    // Independent calls: one failing must not hide the other.
    setSubscription(null);
    setEntitledTier(null);
    setUsage(null);
    setSubscriptionFailed(false);
    setUsageFailed(false);
    apiJson<{ subscription: SubscriptionState; entitlements: { planTier: string } }>(
      '/api/v1/billing/subscription',
      {
        signal: controller.signal,
      }
    )
      .then((data) => {
        setSubscription(data.subscription);
        setEntitledTier(data.entitlements.planTier);
      })
      .catch(() => {
        if (!controller.signal.aborted) setSubscriptionFailed(true);
      });
    apiJson<{
      usage: { requestsCount: number; tokensConsumed: number };
      limits: { maxRequestsPerDay: number; maxTokensPerDay: number };
    }>('/api/v1/ai/usage', { signal: controller.signal })
      .then((data) =>
        setUsage({
          requestsUsed: data.usage.requestsCount,
          requestsLimit: data.limits.maxRequestsPerDay,
          tokensUsed: data.usage.tokensConsumed,
          tokensLimit: data.limits.maxTokensPerDay,
        })
      )
      .catch(() => {
        if (!controller.signal.aborted) setUsageFailed(true);
      });
    return () => controller.abort();
  }, [signedIn, offered]);

  if (failed) {
    return (
      <LoadError
        message="We could not check whether paid plans are available."
        onRetry={load}
        data-testid="paid-plans-error"
      />
    );
  }
  if (!offered) return null;

  const paying =
    subscription !== null &&
    subscription.planTier !== 'free' &&
    LIVE_STATUSES.includes(subscription.status);
  /** Why this account cannot buy the plan, or null when it can (GAP-356). */
  const notForSale = (plan: Plan): string | null => {
    if (!signedIn) return 'Sign in to subscribe';
    if (paying) {
      return plan.tier === subscription.planTier
        ? 'Your current plan'
        : 'You already have a paid plan';
    }
    const allowed = PLAN_ROLES[plan.targetRole];
    if (roles && allowed && !roles.some((role) => allowed.includes(role))) {
      return plan.targetRole === 'recruiter'
        ? 'For hiring accounts only'
        : 'For job seeker accounts only';
    }
    return null;
  };

  const allFeatures = Array.from(new Set(plans.flatMap((p) => p.features)));
  const go = async (path: string, body: unknown, key: string) => {
    setBusy(key);
    setError(null);
    try {
      const { url } = await apiJson<{ url: string }>(path, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      window.location.assign(url);
    } catch (err) {
      // Reuse the checkout key only when the outcome is unknown (timeout or
      // network failure, status 0): the server may have opened the session.
      // Any answered failure gets a fresh key, so a retry cannot replay a
      // failure Stripe stored under the old one (K-09).
      if (!(err instanceof ApiError && err.status === 0)) {
        checkoutKeyer.current = createStableKeyer();
      }
      setError(errorMessage(err));
      setBusy(null);
    }
  };

  const period = cycle === 'monthly' ? 'month' : 'year';
  const price = (plan: Plan) =>
    formatMoney(
      cycle === 'monthly' ? plan.priceMonthlyCents : plan.priceYearlyCents,
      plan.currency
    );
  const atLimit =
    usage && (usage.requestsUsed >= usage.requestsLimit || usage.tokensUsed >= usage.tokensLimit);

  return (
    <Section title="Paid plans" data-testid="paid-plans" className="gap-above">
      <div className="stack">
        {signedIn && (
          <div className="stack--sm" data-testid="current-plan">
            {subscription && (
              <p>
                Current plan: <strong>{(entitledTier ?? 'free').replace(/_/g, ' ')}</strong>
                {entitledTier === 'free' && subscription.planTier !== 'free'
                  ? ` (subscription ${subscription.status})`
                  : ` (${subscription.status}${
                      subscription.cancelAtPeriodEnd
                        ? `, ends ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`
                        : ''
                    })`}
              </p>
            )}
            {subscriptionFailed && (
              <Notice tone="warning" data-testid="subscription-unavailable">
                Your current plan could not be loaded right now.
              </Notice>
            )}
            {usage && (
              <>
                <label className="meter">
                  AI assistant requests today: {usage.requestsUsed} of {usage.requestsLimit}
                  <progress value={usage.requestsUsed} max={usage.requestsLimit} />
                </label>
                <label className="meter">
                  AI assistant tokens today: {usage.tokensUsed.toLocaleString()} of{' '}
                  {usage.tokensLimit.toLocaleString()}
                  <progress value={usage.tokensUsed} max={usage.tokensLimit} />
                </label>
                {atLimit && (
                  <Notice tone="error">
                    You have reached today&apos;s AI limit. Choose a higher plan below for more.
                  </Notice>
                )}
              </>
            )}
            {usageFailed && (
              <Notice tone="warning" data-testid="usage-unavailable">
                Your AI usage could not be loaded right now.
              </Notice>
            )}
          </div>
        )}
        <div role="group" aria-label="Billing period" className="segments">
          {(['monthly', 'yearly'] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cycle === c}
              onClick={() => setCycle(c)}
              data-testid={`cycle-${c}`}
            >
              {c === 'monthly' ? 'Monthly' : 'Yearly'}
            </button>
          ))}
        </div>
        {error && <Notice tone="error">{error}</Notice>}
        <div className="plans">
          {plans.map((plan) => (
            <div key={plan.tier}>
              <h3>{plan.name}</h3>
              <p className="plans__price" data-testid={`price-${plan.tier}`}>
                {price(plan)} / {period}
              </p>
              <p>{plan.description}</p>
              <ul className="plans__list">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {notForSale(plan) === null ? (
                <Button
                  loading={busy === plan.tier}
                  disabled={busy !== null}
                  onClick={() =>
                    go(
                      '/api/v1/billing/checkout',
                      {
                        planTier: plan.tier,
                        billingCycle: cycle,
                        idempotencyKey: checkoutKeyer.current({
                          planTier: plan.tier,
                          billingCycle: cycle,
                        }),
                      },
                      plan.tier
                    )
                  }
                  data-testid={`subscribe-${plan.tier}`}
                >
                  Subscribe
                </Button>
              ) : (
                <p className="muted" data-testid={`not-for-sale-${plan.tier}`}>
                  {notForSale(plan)}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="table-scroll" role="region" aria-label="Plan comparison" tabIndex={0}>
          <table data-testid="plan-comparison">
            <caption>Compare paid plans ({cycle} billing)</caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                {plans.map((plan) => (
                  <th key={plan.tier} scope="col">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Price per {period}</th>
                {plans.map((plan) => (
                  <td key={plan.tier}>{price(plan)}</td>
                ))}
              </tr>
              {allFeatures.map((feature) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  {plans.map((plan) => (
                    <td key={plan.tier}>
                      {plan.features.includes(feature) ? (
                        <span className="included">
                          <CheckIcon size={16} />
                          Included
                        </span>
                      ) : (
                        <span className="muted">Not included</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {signedIn && (
          <Button
            loading={busy === 'portal'}
            disabled={busy !== null}
            onClick={() => go('/api/v1/billing/portal', {}, 'portal')}
            data-testid="manage-billing"
          >
            Manage billing
          </Button>
        )}
      </div>
    </Section>
  );
};
