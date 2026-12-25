# TalentSphere — Plans, pricing and entitlements

> [!CAUTION]
> **QUARANTINED LEGACY TEST FIXTURE — DO NOT USE FOR PRODUCT OR PRICING DECISIONS.**
> Automated tests read this file by its path. It predates the blueprint, contains superseded USD/candidate-pays numbers, and has **no authority**. [Business Model](01-product/BUSINESS_MODEL.md) and [SSOT.md](../SSOT.md) own pricing intent. Delete this file once test fixtures are migrated.

> **Status.** Living document: plans, limits and how the code enforces them. Prices are not approved.

Single authoritative description of what is sold and how it is enforced. The
code is the source of truth; this file says what the code does today.
Prices are **recommendations awaiting founder sign-off** (SSOT OD-34 "price
TBD"); no market research or cost model backs them yet.

## Launch availability (ADR-027)

**Current launch policy: free-only early access.** Paid plans are not currently offered
for purchase. `BILLING_MODE=disabled` is the default; the API reports
`checkoutEnabled: true` only when Stripe is explicitly enabled and configured.
The web pricing page hides the paid-plan component unless the API reports that
checkout is enabled. The backend refuses paid-plan activation when billing is
disabled, and production refuses simulated billing.

The paid plan catalogue and Stripe test-mode price references below describe
configured/future billing capability. They are **not an offer to purchase**,
approved prices, or evidence of live payment acceptance. ADR-027 remains the
launch decision until the owner records a replacement decision after the pilot.
Verification and professional credibility are never sold.

## Where plans live (one source)

| Concern | Location |
| --- | --- |
| Plans, prices (USD minor units), marketing copy, per-plan limits | `packages/domain/src/billing.ts` (`PLATFORM_PLANS`, `getPlanEntitlements`) |
| Effective access from stored subscription (active/trialing only) | `effectiveEntitlements` in `packages/domain/src/stripe-billing.ts` |
| AI quota (derived from entitlements, no second table) | `AI_QUOTA_LIMITS`, `aiQuotaForEntitlements` in `ai-gateway.ts` |
| Posting limit | `assertCanPublishAnotherJob` in `billing.ts` |
| Stripe price mapping | env `STRIPE_PRICE_*` (6 vars, see `.env.example`) |
| Public catalogue | `GET /api/v1/billing/plans`; per-user state `GET /api/v1/billing/subscription` |

## Segments and plans (as coded)

| Plan | Audience | Monthly | Yearly | AI chat/day | Active jobs |
| --- | --- | --- | --- | --- | --- |
| Free | Candidates | $0 | $0 | 5 req / 5,000 tokens | n/a |
| Candidate Pro | Professionals | $19.99 | $199.90 | 50 req / 100,000 tokens | n/a |
| Recruiter Starter | Small hiring teams | $99 | $990 | 25 req / 50,000 tokens | 5 |
| Recruiter Enterprise | High-volume hiring | $299 | $2,990 | 200 req / 500,000 tokens | 1,000 |

Yearly = 10 months' price. No trials, add-ons or usage billing exist. Section 64
invariants (`validateMonetizationIntegrity`): no plan buys credibility, hiring
rank, assessment bypass or private evidence.

## Enforcement status (verified by tests)

| Rule | Status |
| --- | --- |
| AI chat quota follows the stored subscription (402 when exceeded) | **Enforced** (`tests/integration/plan-enforcement.test.ts`) |
| Recruiter Starter: max 5 published jobs per organisation, on create and on status change | **Enforced** (same test, direct API calls) |
| Paid access only from verified Stripe state; failed/unpaid/canceled = free | **Enforced** (`effectiveEntitlements`, `stripe-billing` tests) |
| Duplicate / stale / forged Stripe webhooks | **Covered** by `tests/integration/stripe-billing.test.ts` |
| `hasAdvancedAnalytics`, "unlimited resume variations", "priority showcase visibility", multi-seat workspace, Deep Talent Graph | **Removed from the plan feature lists (2026-11-20); not gated or not implemented.** The one-line description of Recruiter Enterprise promised "unlimited postings, team seats, and deep graph analytics" until 2026-12-24; it now names its real limit, 1,000 published jobs. Do not re-add a line until it is implemented and gated (the `plan-limits-domain` test reads the descriptions and the feature lists). The `hasAdvancedAnalytics` / `canExportCredentials` entitlement flags still exist and are read nowhere. |
| Free recruiters (no subscription) posting jobs | **Unlimited today.** Policy undecided; `activeJobPostingLimit` deliberately ignores non-recruiter tiers. |

## Stripe (test mode only)

Created 2026-10-24 in the account's test mode (`livemode:false`), prices carry
`lookup_key` and `plan_tier` metadata. Test-mode ids (not secrets):

| Env var | Stripe price id |
| --- | --- |
| `STRIPE_PRICE_CANDIDATE_PRO_MONTHLY` | `price_1UU4BXQrKkHLd2iB9CO3UBKk` |
| `STRIPE_PRICE_CANDIDATE_PRO_YEARLY` | `price_1UU4BYQrKkHLd2iBxM57fYMV` |
| `STRIPE_PRICE_RECRUITER_STARTER_MONTHLY` | `price_1UU4BZQrKkHLd2iBd8RfXUF3` |
| `STRIPE_PRICE_RECRUITER_STARTER_YEARLY` | `price_1UU4BaQrKkHLd2iBdg6j10x9` |
| `STRIPE_PRICE_RECRUITER_ENTERPRISE_MONTHLY` | `price_1UU4BbQrKkHLd2iBQc7WxwhI` |
| `STRIPE_PRICE_RECRUITER_ENTERPRISE_YEARLY` | `price_1UU4BcQrKkHLd2iB53hLfihE` |

Products: `prod_VV4KkfaSHb0Frj` (Candidate Pro), `prod_VV4K2x3G9kR1Lk`
(Recruiter Starter), `prod_VV4Kd7dtezjlpr` (Recruiter Enterprise). Nothing live
was created; no payment, checkout or webhook delivery was exercised against
Stripe. The webhook endpoint (`/api/v1/billing/stripe-webhook`) is not
registered until a public HTTPS API URL exists; the signing secret goes into
the deployment environment, never into chat or git.

## Changing a plan safely

1. Edit `PLATFORM_PLANS` / `getPlanEntitlements` (limits and copy together; the
   unit test `plan-limits-domain` fails if AI copy and limits drift).
2. Create a **new** Stripe price (prices are immutable), update the env var,
   archive the old price.
3. Enforce any new limit through a domain function called by the route, with an
   API-level test that bypasses the UI.

## Open decisions and not done

- Founder approval of the prices above; currency is USD only.
- Free-recruiter posting policy; which advertised features to build or drop.
- Frontend: `PaidPlans.tsx` (shown only when the server reports Stripe checkout
  enabled) now lists each plan's features from `/billing/plans` and has a
  monthly/yearly toggle; the browser sends the plan and cycle only. It also shows the signed-in user's current plan and today's AI usage (read from
  `/billing/subscription` and `/ai/usage`, display only) with a limit-reached
  prompt. It has no comparison table yet, and was not exercised in
  a running app (needs Stripe test config).
- Stripe: webhook registration, upgrade/downgrade proration, trials.
- Not verified: any live billing.

## Review notes (2026-10-24)

- AI quota values were aligned to the entitlement table: free 20 to 5, Candidate Pro 500 to 50, Enterprise 5,000 to 200 requests/day (tokens 1M to 500k). This lowers limits that were previously generous; confirm before any paying customer exists.
- Entitlements follow the **acting user's** subscription, not the organisation's. A free-plan member of a paying organisation is not capped, and downgrades do not unpublish existing jobs. Deciding an organisation-level billing owner is an open product decision.
- The AI usage meter is in process memory (ephemeral): it resets on restart and is not shared between API instances, so quotas are not durable.
- Publishes are serialised per organisation in the API process; a second API instance would need a database-level guard.
