# apps/api modules, part 2 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](api-1.md), [part 3](api-3.md), [part 4](api-4.md), [part 5](api-5.md), [part 6](api-6.md).

| Module | ID |
| --- | --- |
| [api/billing](#apibilling-mod-090) | MOD-090 |
| [api/candidates](#apicandidates-mod-065) | MOD-065 |
| [api/career](#apicareer-mod-082) | MOD-082 |
| [api/certificates](#apicertificates-mod-074) | MOD-074 |
| [api/challenges](#apichallenges-mod-068) | MOD-068 |
| [api/connections](#apiconnections-mod-079) | MOD-079 |
| [api/courses](#apicourses-mod-071) | MOD-071 |

## api/billing (MOD-090)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/billing in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 9, MINOR 12, SUB 47, SMALL 30, TINY 15, NANO 70. **Status:** IMPLEMENTED 176, PARTIALLY_IMPLEMENTED 6, UNKNOWN 2. **Verification:** PATH_LEVEL 153, UNKNOWN 3, VERIFIED 18.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-179 no first-party web caller found; MIN-181 no first-party web caller found; MIN-034 no first-party web caller found; MIN-183 no first-party web caller found; MIN-184 no first-party web caller found; MIN-185 no first-party web caller found; MIN-186 no first-party web caller found; MIN-187 no first-party web caller found.

**Called from (web screens and components):** FEAT-192 Component PaidPlans

### Module map (to minor features)

```mermaid
mindmap
  root((api/billing))
    FEAT_128[FEAT-128 api/billing/cancel]
      MIN_179[MIN-179 Submit billing/cancel]
    FEAT_122[FEAT-122 api/billing/checkout - PARTIAL]
      MIN_180[MIN-180 Submit billing/checkout]
      MIN_181[MIN-181 Submit billing/checkout - UNKNOWN]
    FEAT_129[FEAT-129 api/billing/invoices]
      MIN_034[MIN-034 Read billing/invoices]
    FEAT_125[FEAT-125 api/billing/plans]
      MIN_035[MIN-035 Read billing/plans]
    FEAT_123[FEAT-123 api/billing/portal - PARTIAL]
      MIN_182[MIN-182 Submit billing/portal]
      MIN_183[MIN-183 Submit billing/portal - UNKNOWN]
    FEAT_124[FEAT-124 api/billing/stripe-webhook]
      MIN_184[MIN-184 Submit billing/stripe-webhook]
      MIN_185[MIN-185 Submit billing/stripe-webhook]
    FEAT_127[FEAT-127 api/billing/subscribe]
      MIN_186[MIN-186 Submit billing/subscribe]
    FEAT_126[FEAT-126 api/billing/subscription]
      MIN_036[MIN-036 Read billing/subscription]
    FEAT_130[FEAT-130 api/billing/webhook]
      MIN_187[MIN-187 Submit billing/webhook]
```

### FEAT-128 api/billing/cancel

api/billing/cancel

```mermaid
mindmap
  root((api/billing/cancel))
    MIN_179[MIN-179 Submit billing/cancel]
      SUB_692[SUB-692 Access control]
        NANO_919[NANO-919 Requires a signed-in session]
      SUB_693[SUB-693 Request validation]
        SML_512[SML-512 CancelSubscriptionInputSchema]
          TNY_161[TNY-161 Field immediate]
            NANO_920[NANO-920 immediate: default false]
          TNY_162[TNY-162 Field reason]
            NANO_921[NANO-921 reason: maximum 500 characters]
            NANO_922[NANO-922 reason: optional]
      SUB_694[SUB-694 Business rules]
        SML_513[SML-513 Rule getPlanEntitlements]
        SML_514[SML-514 Rule cancelSubscription]
      SUB_695[SUB-695 Persistence]
      SUB_696[SUB-696 Background work]
        SML_515[SML-515 Enqueue billing.subscription.cancelled - PARTIAL]
      SUB_697[SUB-697 Responses]
        SML_516[SML-516 Success responses]
          NANO_923[NANO-923 HTTP 200]
        SML_517[SML-517 Failure branches]
          NANO_924[NANO-924 INVALID_STATE_TRANSITION 422: No active paid subscri...]
          NANO_925[NANO-925 SERVICE_UNAVAILABLE 503: This subscription is manage...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-128 | MAJOR | MOD-090 | api/billing/cancel |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-179 | MINOR | FEAT-128 | Submit billing/cancel | 4. Cancel active subscription POST /api/v1/billing/cancel for any signed-in session; validates CancelSubscriptionInputSchema; calls getPlanEntitlements, cancelSubscription; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/cancel) | API-226, TEST-092 |
| SUB-692 | SUB | MIN-179 | Access control | Who may call POST /api/v1/billing/cancel: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| NANO-919 | NANO | SUB-692 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) | ROLE-001 |
| SUB-693 | SUB | MIN-179 | Request validation | The request is parsed with CancelSubscriptionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SML-512 | SMALL | SUB-693 | CancelSubscriptionInputSchema | CancelSubscriptionInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema) | SCH-053 |
| TNY-161 | TINY | SML-512 | Field immediate | immediate (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema.immediate) |  |
| NANO-920 | NANO | TNY-161 | immediate: default false | immediate default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema.immediate) |  |
| TNY-162 | TINY | SML-512 | Field reason | reason (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema.reason) |  |
| NANO-921 | NANO | TNY-162 | reason: maximum 500 characters | reason maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema.reason) |  |
| NANO-922 | NANO | TNY-162 | reason: optional | reason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelSubscriptionInputSchema.reason) |  |
| SUB-694 | SUB | MIN-179 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SML-513 | SMALL | SUB-694 | Rule getPlanEntitlements | Calls getPlanEntitlements (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (getPlanEntitlements) | RULE-070 |
| SML-514 | SMALL | SUB-694 | Rule cancelSubscription | Calls cancelSubscription (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (cancelSubscription) | RULE-075 |
| SUB-695 | SUB | MIN-179 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.saveState. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SUB-696 | SUB | MIN-179 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SML-515 | SMALL | SUB-696 | Enqueue billing.subscription.cancelled | Dispatches job:billing.subscription.cancelled; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-009 |
| SUB-697 | SUB | MIN-179 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SML-516 | SMALL | SUB-697 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| NANO-923 | NANO | SML-516 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| SML-517 | SMALL | SUB-697 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/cancel) |  |
| NANO-924 | NANO | SML-517 | INVALID_STATE_TRANSITION 422: No active paid subscription found to cancel. | Throws DomainError(INVALID_STATE_TRANSITION) "No active paid subscription found to cancel." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-212 |
| NANO-925 | NANO | SML-517 | SERVICE_UNAVAILABLE 503: This subscription is managed by Stripe, which is not configured on thi | Throws DomainError(SERVICE_UNAVAILABLE) "This subscription is managed by Stripe, which is not configured on this server." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-213 |

### FEAT-122 api/billing/checkout

api/billing/checkout

```mermaid
mindmap
  root((api/billing/checkout))
    MIN_180[MIN-180 Submit billing/checkout]
      SUB_698[SUB-698 Access control]
        NANO_926[NANO-926 Requires a signed-in session]
        NANO_927[NANO-927 Idempotency key honoured]
      SUB_699[SUB-699 Request validation]
        SML_518[SML-518 CreateCheckoutSessionInputSchema]
          TNY_163[TNY-163 Field planTier]
            NANO_928[NANO-928 planTier: one of: candidate_pro, recruiter_starter,...]
          TNY_164[TNY-164 Field billingCycle]
            NANO_929[NANO-929 billingCycle: one of: monthly, yearly]
            NANO_930[NANO-930 billingCycle: default monthly]
          TNY_165[TNY-165 Field idempotencyKey]
            NANO_931[NANO-931 idempotencyKey: minimum 1 characters]
            NANO_932[NANO-932 idempotencyKey: maximum 128 characters]
            NANO_933[NANO-933 idempotencyKey: optional]
      SUB_700[SUB-700 Persistence]
      SUB_701[SUB-701 Responses]
        SML_519[SML-519 Success responses]
          NANO_934[NANO-934 HTTP 201]
        SML_520[SML-520 Failure branches]
          NANO_935[NANO-935 FORBIDDEN 403: The plan.name plan is not available f...]
          NANO_936[NANO-936 SERVICE_UNAVAILABLE 503: That plan is not available...]
          NANO_937[NANO-937 CONFLICT 409: You already have a paid subscription....]
          NANO_938[NANO-938 NOT_FOUND 404: Account not found.]
    MIN_181[MIN-181 Submit billing/checkout - UNKNOWN]
      SUB_702[SUB-702 Access control]
        NANO_939[NANO-939 Requires a signed-in session]
      SUB_703[SUB-703 Persistence]
      SUB_704[SUB-704 Responses]
        SML_521[SML-521 Success responses]
          NANO_940[NANO-940 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-122 | MAJOR | MOD-090 | api/billing/checkout |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-180 | MINOR | FEAT-122 | Submit billing/checkout | Start a purchase. The client names a plan and cycle; the price comes from the server-side catalog. POST /api/v1/billing/checkout for any signed-in session; validates CreateCheckoutSessionInputSchema; durable (PostgreSQL); responds 201; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) | API-280, TEST-134, TEST-149, TEST-310 |
| SUB-698 | SUB | MIN-180 | Access control | Who may call POST /api/v1/billing/checkout: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| NANO-926 | NANO | SUB-698 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) | ROLE-001 |
| NANO-927 | NANO | SUB-698 | Idempotency key honoured | A repeated request with the same Idempotency-Key returns the stored result instead of acting twice. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| SUB-699 | SUB | MIN-180 | Request validation | The request is parsed with CreateCheckoutSessionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| SML-518 | SMALL | SUB-699 | CreateCheckoutSessionInputSchema | CreateCheckoutSessionInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema) | SCH-052 |
| TNY-163 | TINY | SML-518 | Field planTier | planTier (enum, required): one of: candidate_pro, recruiter_starter, recruiter_enterprise | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.planTier) |  |
| NANO-928 | NANO | TNY-163 | planTier: one of: candidate_pro, recruiter_starter, recruiter_enterprise | planTier one of: candidate_pro, recruiter_starter, recruiter_enterprise. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.planTier) |  |
| TNY-164 | TINY | SML-518 | Field billingCycle | billingCycle (enum, optional): one of: monthly, yearly; default 'monthly' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.billingCycle) |  |
| NANO-929 | NANO | TNY-164 | billingCycle: one of: monthly, yearly | billingCycle one of: monthly, yearly. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.billingCycle) |  |
| NANO-930 | NANO | TNY-164 | billingCycle: default 'monthly' | billingCycle default 'monthly'; message "monthly". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.billingCycle) |  |
| TNY-165 | TINY | SML-518 | Field idempotencyKey | idempotencyKey (string, optional): minimum 1 characters; maximum 128 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.idempotencyKey) |  |
| NANO-931 | NANO | TNY-165 | idempotencyKey: minimum 1 characters | idempotencyKey minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.idempotencyKey) |  |
| NANO-932 | NANO | TNY-165 | idempotencyKey: maximum 128 characters | idempotencyKey maximum 128 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.idempotencyKey) |  |
| NANO-933 | NANO | TNY-165 | idempotencyKey: optional | idempotencyKey optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCheckoutSessionInputSchema.idempotencyKey) |  |
| SUB-700 | SUB | MIN-180 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| SUB-701 | SUB | MIN-180 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| SML-519 | SMALL | SUB-701 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| NANO-934 | NANO | SML-519 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| SML-520 | SMALL | SUB-701 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/checkout) |  |
| NANO-935 | NANO | SML-520 | FORBIDDEN 403: The ${plan.name} plan is not available for your account type. | Throws DomainError(FORBIDDEN) "The ${plan.name} plan is not available for your account type." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts | ERR-252 |
| NANO-936 | NANO | SML-520 | SERVICE_UNAVAILABLE 503: That plan is not available for purchase yet. | Throws DomainError(SERVICE_UNAVAILABLE) "That plan is not available for purchase yet." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts | ERR-253 |
| NANO-937 | NANO | SML-520 | CONFLICT 409: You already have a paid subscription. Manage or change it from the bil | Throws DomainError(CONFLICT) "You already have a paid subscription. Manage or change it from the billing portal." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts | ERR-254 |
| NANO-938 | NANO | SML-520 | NOT_FOUND 404: Account not found. | Throws DomainError(NOT_FOUND) "Account not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts | ERR-255 |
| MIN-181 | MINOR | FEAT-122 | Submit billing/checkout | POST /api/v1/billing/checkout for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) | API-220, TEST-134, TEST-149, TEST-310 |
| SUB-702 | SUB | MIN-181 | Access control | Who may call POST /api/v1/billing/checkout [disabled-mode]: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) |  |
| NANO-939 | NANO | SUB-702 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) | ROLE-001 |
| SUB-703 | SUB | MIN-181 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) |  |
| SUB-704 | SUB | MIN-181 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) |  |
| SML-521 | SMALL | SUB-704 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) |  |
| NANO-940 | NANO | SML-521 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/checkout [disabled-mode]) |  |

### FEAT-129 api/billing/invoices

api/billing/invoices

```mermaid
mindmap
  root((api/billing/invoices))
    MIN_034[MIN-034 Read billing/invoices]
      SUB_122[SUB-122 Access control]
        NANO_133[NANO-133 Requires a signed-in session]
        NANO_134[NANO-134 Idempotency key honoured]
      SUB_123[SUB-123 Persistence]
      SUB_124[SUB-124 Responses]
        SML_081[SML-081 Success responses]
          NANO_135[NANO-135 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-129 | MAJOR | MOD-090 | api/billing/invoices |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-034 | MINOR | FEAT-129 | Read billing/invoices | 5. Get user invoices history GET /api/v1/billing/invoices for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/billing/invoices) | API-227, TEST-092, TEST-134, TEST-149 |
| SUB-122 | SUB | MIN-034 | Access control | Who may call GET /api/v1/billing/invoices: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |
| NANO-133 | NANO | SUB-122 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) | ROLE-001 |
| NANO-134 | NANO | SUB-122 | Idempotency key honoured | A repeated request with the same Idempotency-Key returns the stored result instead of acting twice. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |
| SUB-123 | SUB | MIN-034 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.listInvoices. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |
| SUB-124 | SUB | MIN-034 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |
| SML-081 | SMALL | SUB-124 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |
| NANO-135 | NANO | SML-081 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/invoices) |  |

### FEAT-125 api/billing/plans

api/billing/plans

```mermaid
mindmap
  root((api/billing/plans))
    MIN_035[MIN-035 Read billing/plans]
      SUB_125[SUB-125 Access control]
        NANO_136[NANO-136 Open to anonymous callers]
      SUB_126[SUB-126 Persistence]
      SUB_127[SUB-127 Responses]
        SML_082[SML-082 Success responses]
          NANO_137[NANO-137 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-125 | MAJOR | MOD-090 | api/billing/plans |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-035 | MINOR | FEAT-125 | Read billing/plans | 1. Get available platform plans (public catalog) GET /api/v1/billing/plans for anyone (public); stateless (keeps no state); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/billing/plans) | API-223, TEST-092, TEST-134, TEST-141, TEST-145, TEST-177 ... |
| SUB-125 | SUB | MIN-035 | Access control | Who may call GET /api/v1/billing/plans: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) |  |
| NANO-136 | NANO | SUB-125 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) | ROLE-001 |
| SUB-126 | SUB | MIN-035 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) |  |
| SUB-127 | SUB | MIN-035 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) |  |
| SML-082 | SMALL | SUB-127 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) |  |
| NANO-137 | NANO | SML-082 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/plans) |  |

### FEAT-123 api/billing/portal

api/billing/portal

```mermaid
mindmap
  root((api/billing/portal))
    MIN_182[MIN-182 Submit billing/portal]
      SUB_705[SUB-705 Access control]
        NANO_941[NANO-941 Requires a signed-in session]
      SUB_706[SUB-706 Persistence]
      SUB_707[SUB-707 Responses]
        SML_522[SML-522 Success responses]
          NANO_942[NANO-942 HTTP 200]
        SML_523[SML-523 Failure branches]
          NANO_943[NANO-943 NOT_FOUND 404: No billing account yet. Choose a plan...]
    MIN_183[MIN-183 Submit billing/portal - UNKNOWN]
      SUB_708[SUB-708 Access control]
        NANO_944[NANO-944 Requires a signed-in session]
      SUB_709[SUB-709 Persistence]
      SUB_710[SUB-710 Responses]
        SML_524[SML-524 Success responses]
          NANO_945[NANO-945 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-123 | MAJOR | MOD-090 | api/billing/portal |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-182 | MINOR | FEAT-123 | Submit billing/portal | Stripe-hosted self-service: update the card, view invoices, cancel. POST /api/v1/billing/portal for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) | API-281, TEST-310 |
| SUB-705 | SUB | MIN-182 | Access control | Who may call POST /api/v1/billing/portal: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| NANO-941 | NANO | SUB-705 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) | ROLE-001 |
| SUB-706 | SUB | MIN-182 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| SUB-707 | SUB | MIN-182 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| SML-522 | SMALL | SUB-707 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| NANO-942 | NANO | SML-522 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| SML-523 | SMALL | SUB-707 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/portal) |  |
| NANO-943 | NANO | SML-523 | NOT_FOUND 404: No billing account yet. Choose a plan first. | Throws DomainError(NOT_FOUND) "No billing account yet. Choose a plan first." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts | ERR-256 |
| MIN-183 | MINOR | FEAT-123 | Submit billing/portal | POST /api/v1/billing/portal for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) | API-221, TEST-310 |
| SUB-708 | SUB | MIN-183 | Access control | Who may call POST /api/v1/billing/portal [disabled-mode]: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) |  |
| NANO-944 | NANO | SUB-708 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) | ROLE-001 |
| SUB-709 | SUB | MIN-183 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) |  |
| SUB-710 | SUB | MIN-183 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) |  |
| SML-524 | SMALL | SUB-710 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) |  |
| NANO-945 | NANO | SML-524 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/portal [disabled-mode]) |  |

### FEAT-124 api/billing/stripe-webhook

api/billing/stripe-webhook

```mermaid
mindmap
  root((api/billing/stripe-webhook))
    MIN_184[MIN-184 Submit billing/stripe-webhook]
      SUB_711[SUB-711 Access control]
        NANO_946[NANO-946 Open to anonymous callers]
      SUB_712[SUB-712 Persistence]
      SUB_713[SUB-713 Responses]
        SML_525[SML-525 Success responses]
          NANO_947[NANO-947 HTTP 200]
    MIN_185[MIN-185 Submit billing/stripe-webhook]
      SUB_714[SUB-714 Access control]
        NANO_948[NANO-948 Open to anonymous callers]
      SUB_715[SUB-715 Business rules]
        SML_526[SML-526 Rule getPlanEntitlements]
        SML_527[SML-527 Rule settleSubscription]
      SUB_716[SUB-716 Persistence]
      SUB_717[SUB-717 Responses]
        SML_528[SML-528 Success responses]
          NANO_949[NANO-949 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-124 | MAJOR | MOD-090 | api/billing/stripe-webhook |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-184 | MINOR | FEAT-124 | Submit billing/stripe-webhook | POST /api/v1/billing/stripe-webhook for anyone (public); durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) | API-282, TEST-134, TEST-145, TEST-149, TEST-310 |
| SUB-711 | SUB | MIN-184 | Access control | Who may call POST /api/v1/billing/stripe-webhook: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) |  |
| NANO-946 | NANO | SUB-711 | Open to anonymous callers | auth: public-signed-webhook. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) | ROLE-001 |
| SUB-712 | SUB | MIN-184 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) |  |
| SUB-713 | SUB | MIN-184 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) |  |
| SML-525 | SMALL | SUB-713 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) |  |
| NANO-947 | NANO | SML-525 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/billing-stripe.ts (POST /api/v1/billing/stripe-webhook) |  |
| MIN-185 | MINOR | FEAT-124 | Submit billing/stripe-webhook | POST /api/v1/billing/stripe-webhook for anyone (public); calls getPlanEntitlements, settleSubscription; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) | API-222, TEST-134, TEST-145, TEST-149, TEST-310 |
| SUB-714 | SUB | MIN-185 | Access control | Who may call POST /api/v1/billing/stripe-webhook [disabled-mode]: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |
| NANO-948 | NANO | SUB-714 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) | ROLE-001 |
| SUB-715 | SUB | MIN-185 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |
| SML-526 | SMALL | SUB-715 | Rule getPlanEntitlements | Calls getPlanEntitlements (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (getPlanEntitlements) | RULE-070 |
| SML-527 | SMALL | SUB-715 | Rule settleSubscription | Calls settleSubscription (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (settleSubscription) | RULE-076 |
| SUB-716 | SUB | MIN-185 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.eraseUser, billing.getStripeCustomerId, billing.getSubscription, billing.saveState. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |
| SUB-717 | SUB | MIN-185 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |
| SML-528 | SMALL | SUB-717 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |
| NANO-949 | NANO | SML-528 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/stripe-webhook [disabled-mode]) |  |

### FEAT-127 api/billing/subscribe

api/billing/subscribe

```mermaid
mindmap
  root((api/billing/subscribe))
    MIN_186[MIN-186 Submit billing/subscribe]
      SUB_718[SUB-718 Access control]
        NANO_950[NANO-950 Requires a signed-in session]
        NANO_951[NANO-951 Idempotency key honoured]
      SUB_719[SUB-719 Request validation]
        SML_529[SML-529 SubscribePlanInputSchema]
          TNY_166[TNY-166 Field planTier]
            NANO_952[NANO-952 planTier: one of: free, candidate_pro, recruiter_sta...]
          TNY_167[TNY-167 Field billingCycle]
            NANO_953[NANO-953 billingCycle: one of: monthly, yearly]
            NANO_954[NANO-954 billingCycle: default monthly]
          TNY_168[TNY-168 Field paymentMethodId]
            NANO_955[NANO-955 paymentMethodId: minimum 1 characters]
            NANO_956[NANO-956 paymentMethodId: maximum 100 characters]
            NANO_957[NANO-957 paymentMethodId: optional]
          TNY_169[TNY-169 Field idempotencyKey]
            NANO_958[NANO-958 idempotencyKey: minimum 1 characters]
            NANO_959[NANO-959 idempotencyKey: maximum 128 characters]
            NANO_960[NANO-960 idempotencyKey: optional]
      SUB_720[SUB-720 Business rules]
        SML_530[SML-530 Rule createSubscription]
      SUB_721[SUB-721 Persistence]
      SUB_722[SUB-722 Background work]
        SML_531[SML-531 Enqueue billing.subscription.created - PARTIAL]
      SUB_723[SUB-723 Responses]
        SML_532[SML-532 Success responses]
          NANO_961[NANO-961 HTTP 200]
          NANO_962[NANO-962 HTTP 201]
        SML_533[SML-533 Failure branches]
          NANO_963[NANO-963 POLICY_VIOLATION 422: Paid plans are bought through...]
          NANO_964[NANO-964 SERVICE_UNAVAILABLE 503: Paid plans are not availabl...]
          NANO_965[NANO-965 CONFLICT 409: Cancel your paid subscription before s...]
          NANO_966[NANO-966 CONFLICT 409: This idempotency key was already used...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-127 | MAJOR | MOD-090 | api/billing/subscribe |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-186 | MINOR | FEAT-127 | Submit billing/subscribe | 3. Subscribe or upgrade plan tier POST /api/v1/billing/subscribe for any signed-in session; validates SubscribePlanInputSchema; calls createSubscription; durable (PostgreSQL); responds 200, 201; 4 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/subscribe) | API-225, TEST-092, TEST-118, TEST-183 |
| SUB-718 | SUB | MIN-186 | Access control | Who may call POST /api/v1/billing/subscribe: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| NANO-950 | NANO | SUB-718 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) | ROLE-001 |
| NANO-951 | NANO | SUB-718 | Idempotency key honoured | A repeated request with the same Idempotency-Key returns the stored result instead of acting twice. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SUB-719 | SUB | MIN-186 | Request validation | The request is parsed with SubscribePlanInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SML-529 | SMALL | SUB-719 | SubscribePlanInputSchema | SubscribePlanInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema) | SCH-051 |
| TNY-166 | TINY | SML-529 | Field planTier | planTier (enum, required): one of: free, candidate_pro, recruiter_starter, recruiter_enterprise | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.planTier) |  |
| NANO-952 | NANO | TNY-166 | planTier: one of: free, candidate_pro, recruiter_starter, recruiter_enterprise | planTier one of: free, candidate_pro, recruiter_starter, recruiter_enterprise. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.planTier) |  |
| TNY-167 | TINY | SML-529 | Field billingCycle | billingCycle (enum, optional): one of: monthly, yearly; default 'monthly' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.billingCycle) |  |
| NANO-953 | NANO | TNY-167 | billingCycle: one of: monthly, yearly | billingCycle one of: monthly, yearly. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.billingCycle) |  |
| NANO-954 | NANO | TNY-167 | billingCycle: default 'monthly' | billingCycle default 'monthly'; message "monthly". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.billingCycle) |  |
| TNY-168 | TINY | SML-529 | Field paymentMethodId | paymentMethodId (string, optional): minimum 1 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.paymentMethodId) |  |
| NANO-955 | NANO | TNY-168 | paymentMethodId: minimum 1 characters | paymentMethodId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.paymentMethodId) |  |
| NANO-956 | NANO | TNY-168 | paymentMethodId: maximum 100 characters | paymentMethodId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.paymentMethodId) |  |
| NANO-957 | NANO | TNY-168 | paymentMethodId: optional | paymentMethodId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.paymentMethodId) |  |
| TNY-169 | TINY | SML-529 | Field idempotencyKey | idempotencyKey (string, optional): minimum 1 characters; maximum 128 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.idempotencyKey) |  |
| NANO-958 | NANO | TNY-169 | idempotencyKey: minimum 1 characters | idempotencyKey minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.idempotencyKey) |  |
| NANO-959 | NANO | TNY-169 | idempotencyKey: maximum 128 characters | idempotencyKey maximum 128 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.idempotencyKey) |  |
| NANO-960 | NANO | TNY-169 | idempotencyKey: optional | idempotencyKey optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubscribePlanInputSchema.idempotencyKey) |  |
| SUB-720 | SUB | MIN-186 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SML-530 | SMALL | SUB-720 | Rule createSubscription | Calls createSubscription (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (createSubscription) | RULE-074 |
| SUB-721 | SUB | MIN-186 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.findInvoiceByIdempotencyKey, billing.getEntitlements, billing.getSubscription, billing.saveState. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SUB-722 | SUB | MIN-186 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SML-531 | SMALL | SUB-722 | Enqueue billing.subscription.created | Dispatches job:billing.subscription.created; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-010 |
| SUB-723 | SUB | MIN-186 | Responses | Success 200, 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SML-532 | SMALL | SUB-723 | Success responses | HTTP 200, 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| NANO-961 | NANO | SML-532 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| NANO-962 | NANO | SML-532 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| SML-533 | SMALL | SUB-723 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/subscribe) |  |
| NANO-963 | NANO | SML-533 | POLICY_VIOLATION 422: Paid plans are bought through Stripe Checkout: POST /api/v1/billing/ch | Throws DomainError(POLICY_VIOLATION) "Paid plans are bought through Stripe Checkout: POST /api/v1/billing/checkout." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-208 |
| NANO-964 | NANO | SML-533 | SERVICE_UNAVAILABLE 503: Paid plans are not available yet. TalentSphere is free while payments  | Throws DomainError(SERVICE_UNAVAILABLE) "Paid plans are not available yet. TalentSphere is free while payments are being set up." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-209 |
| NANO-965 | NANO | SML-533 | CONFLICT 409: Cancel your paid subscription before switching to the free plan. | Throws DomainError(CONFLICT) "Cancel your paid subscription before switching to the free plan." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-210 |
| NANO-966 | NANO | SML-533 | CONFLICT 409: This idempotency key was already used for a different plan or billing  | Throws DomainError(CONFLICT) "This idempotency key was already used for a different plan or billing cycle." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-211 |

### FEAT-126 api/billing/subscription

api/billing/subscription

```mermaid
mindmap
  root((api/billing/subscription))
    MIN_036[MIN-036 Read billing/subscription]
      SUB_128[SUB-128 Access control]
        NANO_138[NANO-138 Requires a signed-in session]
      SUB_129[SUB-129 Business rules]
        SML_083[SML-083 Rule getPlanEntitlements]
      SUB_130[SUB-130 Persistence]
      SUB_131[SUB-131 Responses]
        SML_084[SML-084 Success responses]
          NANO_139[NANO-139 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-126 | MAJOR | MOD-090 | api/billing/subscription |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-036 | MINOR | FEAT-126 | Read billing/subscription | 2. Get user's current subscription & active entitlements GET /api/v1/billing/subscription for any signed-in session; calls getPlanEntitlements; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/billing/subscription) | API-224, TEST-092, TEST-134, TEST-149, TEST-150, TEST-184 ... |
| SUB-128 | SUB | MIN-036 | Access control | Who may call GET /api/v1/billing/subscription: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |
| NANO-138 | NANO | SUB-128 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) | ROLE-001 |
| SUB-129 | SUB | MIN-036 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |
| SML-083 | SMALL | SUB-129 | Rule getPlanEntitlements | Calls getPlanEntitlements (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (getPlanEntitlements) | RULE-070 |
| SUB-130 | SUB | MIN-036 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.getEntitlements. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |
| SUB-131 | SUB | MIN-036 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |
| SML-084 | SMALL | SUB-131 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |
| NANO-139 | NANO | SML-084 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/billing/subscription) |  |

### FEAT-130 api/billing/webhook

api/billing/webhook

```mermaid
mindmap
  root((api/billing/webhook))
    MIN_187[MIN-187 Submit billing/webhook]
      SUB_724[SUB-724 Access control]
        NANO_967[NANO-967 Open to anonymous callers]
        NANO_968[NANO-968 Idempotency key honoured]
      SUB_725[SUB-725 Request validation]
        SML_534[SML-534 ProcessPaymentWebhookInputSchema]
          TNY_170[TNY-170 Field eventType]
            NANO_969[NANO-969 eventType: minimum 1 characters]
            NANO_970[NANO-970 eventType: maximum 64 characters]
          TNY_171[TNY-171 Field idempotencyKey]
            NANO_971[NANO-971 idempotencyKey: minimum 1 characters]
            NANO_972[NANO-972 idempotencyKey: maximum 128 characters]
          TNY_172[TNY-172 Field subscriptionId]
            NANO_2794[NANO-2794 subscriptionId: optional]
          TNY_173[TNY-173 Field userId]
          TNY_174[TNY-174 Field amountCents]
            NANO_976[NANO-976 amountCents: must be an integer]
            NANO_977[NANO-977 amountCents: minimum 0]
          TNY_175[TNY-175 Field currency]
            NANO_978[NANO-978 currency: exact length 3 characters]
            NANO_979[NANO-979 currency: default USD]
      SUB_726[SUB-726 Persistence]
      SUB_727[SUB-727 Background work]
        SML_535[SML-535 Enqueue billing.webhook.received - PARTIAL]
      SUB_728[SUB-728 Responses]
        SML_536[SML-536 Success responses]
          NANO_980[NANO-980 HTTP 200]
        SML_537[SML-537 Failure branches]
          NANO_981[NANO-981 SERVICE_UNAVAILABLE 503: Billing webhooks are not co...]
          NANO_982[NANO-982 UNAUTHENTICATED 401: Webhook signature is missing, i...]
          NANO_983[NANO-983 NOT_FOUND 404: The webhook refers to an unknown user.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-130 | MAJOR | MOD-090 | api/billing/webhook |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-187 | MINOR | FEAT-130 | Submit billing/webhook | POST /api/v1/billing/webhook for anyone (public); validates ProcessPaymentWebhookInputSchema; durable (PostgreSQL); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/billing/webhook) | API-228, TEST-092, TEST-141, TEST-145, TEST-183, TEST-310 |
| SUB-724 | SUB | MIN-187 | Access control | Who may call POST /api/v1/billing/webhook: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| NANO-967 | NANO | SUB-724 | Open to anonymous callers | auth: public-signed-webhook. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) | ROLE-001 |
| NANO-968 | NANO | SUB-724 | Idempotency key honoured | A repeated request with the same Idempotency-Key returns the stored result instead of acting twice. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SUB-725 | SUB | MIN-187 | Request validation | The request is parsed with ProcessPaymentWebhookInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SML-534 | SMALL | SUB-725 | ProcessPaymentWebhookInputSchema | ProcessPaymentWebhookInputSchema: 6 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema) | SCH-054 |
| TNY-170 | TINY | SML-534 | Field eventType | eventType (string, required): minimum 1 characters; maximum 64 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.eventType) |  |
| NANO-969 | NANO | TNY-170 | eventType: minimum 1 characters | eventType minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.eventType) |  |
| NANO-970 | NANO | TNY-170 | eventType: maximum 64 characters | eventType maximum 64 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.eventType) |  |
| TNY-171 | TINY | SML-534 | Field idempotencyKey | idempotencyKey (string, required): minimum 1 characters; maximum 128 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.idempotencyKey) |  |
| NANO-971 | NANO | TNY-171 | idempotencyKey: minimum 1 characters | idempotencyKey minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.idempotencyKey) |  |
| NANO-972 | NANO | TNY-171 | idempotencyKey: maximum 128 characters | idempotencyKey maximum 128 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.idempotencyKey) |  |
| TNY-172 | TINY | SML-534 | Field subscriptionId | subscriptionId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.subscriptionId) |  |
| NANO-2794 | NANO | TNY-172 | subscriptionId: optional | subscriptionId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.subscriptionId) |  |
| TNY-173 | TINY | SML-534 | Field userId | userId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.userId) |  |
| TNY-174 | TINY | SML-534 | Field amountCents | amountCents (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.amountCents) |  |
| NANO-976 | NANO | TNY-174 | amountCents: must be an integer | amountCents must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.amountCents) |  |
| NANO-977 | NANO | TNY-174 | amountCents: minimum 0 | amountCents minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.amountCents) |  |
| TNY-175 | TINY | SML-534 | Field currency | currency (string, optional): exact length 3 characters; default 'USD' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.currency) |  |
| NANO-978 | NANO | TNY-175 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.currency) |  |
| NANO-979 | NANO | TNY-175 | currency: default 'USD' | currency default 'USD'; message "USD". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ProcessPaymentWebhookInputSchema.currency) |  |
| SUB-726 | SUB | MIN-187 | Persistence | Durable: writes go through the PostgreSQL store; store calls billing.applyEvent. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SUB-727 | SUB | MIN-187 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SML-535 | SMALL | SUB-727 | Enqueue billing.webhook.received | Dispatches job:billing.webhook.received; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-012 |
| SUB-728 | SUB | MIN-187 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SML-536 | SMALL | SUB-728 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| NANO-980 | NANO | SML-536 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| SML-537 | SMALL | SUB-728 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/billing/webhook) |  |
| NANO-981 | NANO | SML-537 | SERVICE_UNAVAILABLE 503: Billing webhooks are not configured. | Throws DomainError(SERVICE_UNAVAILABLE) "Billing webhooks are not configured." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-214 |
| NANO-982 | NANO | SML-537 | UNAUTHENTICATED 401: Webhook signature is missing, invalid or stale. | Throws DomainError(UNAUTHENTICATED) "Webhook signature is missing, invalid or stale." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-215 |
| NANO-983 | NANO | SML-537 | NOT_FOUND 404: The webhook refers to an unknown user. | Throws DomainError(NOT_FOUND) "The webhook refers to an unknown user." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-216 |


## api/candidates (MOD-065)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/candidates in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 8, SUB 35, SMALL 43, TINY 27, NANO 88. **Status:** IMPLEMENTED 205. **Verification:** PATH_LEVEL 177, UNKNOWN 3, VERIFIED 21.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-039 no first-party web caller found; MIN-038 no first-party web caller found.

**Called from (web screens and components):** FEAT-160 Screen /career, FEAT-162 Screen /dashboard, FEAT-163 Screen /evidence, FEAT-178 Screen /reference/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/candidates))
    FEAT_043[FEAT-043 api/candidates/skills]
      MIN_039[MIN-039 Read candidates/:candidateProfileId/skills/freshness]
    FEAT_151[FEAT-151 api/candidates/work-history]
      MIN_001[MIN-001 Delete candidates/work-history/:id]
      MIN_037[MIN-037 Read candidates/:candidateId/work-history]
      MIN_188[MIN-188 Submit candidates/work-history]
      MIN_189[MIN-189 Submit candidates/work-history/:id/references/request]
      MIN_190[MIN-190 Submit candidates/work-history/:id/verify-email]
      MIN_191[MIN-191 Submit candidates/work-history/references/:refId/submit]
    FEAT_153[FEAT-153 api/candidates/work-history-graph]
      MIN_038[MIN-038 Read candidates/:candidateId/work-history-graph]
```

### FEAT-043 api/candidates/skills

api/candidates/skills

```mermaid
mindmap
  root((api/candidates/skills))
    MIN_039[MIN-039 Read candidates/:candidateProfileId/skills/freshness]
      SUB_140[SUB-140 Access control]
        NANO_145[NANO-145 Requires a signed-in session]
      SUB_1287[SUB-1287 Business rules]
        SML_1089[SML-1089 Rule isPlatformAdmin]
      SUB_141[SUB-141 Persistence]
      SUB_142[SUB-142 Responses]
        SML_089[SML-089 Success responses]
          NANO_147[NANO-147 HTTP 200]
        SML_090[SML-090 Failure branches]
          NANO_148[NANO-148 NOT_FOUND 404: Candidate profile candidateProfileId...]
          NANO_149[NANO-149 FORBIDDEN 403: Skill freshness is private to the can...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-043 | MAJOR | MOD-065 | api/candidates/skills |  | IMPLEMENTED |  | apps/api/src/skill-freshness-routes.ts |  |
| MIN-039 | MINOR | FEAT-043 | Read candidates/:candidateProfileId/skills/freshness | GET /api/v1/candidates/:candidateProfileId/skills/freshness for any signed-in session; calls isPlatformAdmin; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) | API-060, TEST-131, TEST-211, TEST-273 |
| SUB-140 | SUB | MIN-039 | Access control | Who may call GET /api/v1/candidates/:candidateProfileId/skills/freshness: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| NANO-145 | NANO | SUB-140 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) | ROLE-001 |
| SUB-1287 | SUB | MIN-039 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| SML-1089 | SMALL | SUB-1287 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-141 | SUB | MIN-039 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| SUB-142 | SUB | MIN-039 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| SML-089 | SMALL | SUB-142 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| NANO-147 | NANO | SML-089 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| SML-090 | SMALL | SUB-142 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/candidates/:candidateProfileId/skills/freshness) |  |
| NANO-148 | NANO | SML-090 | NOT_FOUND 404: Candidate profile ${candidateProfileId} not found. | Throws DomainError(NOT_FOUND) "Candidate profile ${candidateProfileId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-064 |
| NANO-149 | NANO | SML-090 | FORBIDDEN 403: Skill freshness is private to the candidate and visible to recruiters  | Throws DomainError(FORBIDDEN) "Skill freshness is private to the candidate and visible to recruiters only within application context (BR-230)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-065 |

### FEAT-151 api/candidates/work-history

api/candidates/work-history

```mermaid
mindmap
  root((api/candidates/work-history))
    MIN_001[MIN-001 Delete candidates/work-history/:id]
      SUB_001[SUB-001 Access control]
        NANO_001[NANO-001 Requires a signed-in session]
      SUB_002[SUB-002 Persistence]
        SML_001[SML-001 Writes verified_work_histories]
      SUB_003[SUB-003 Responses]
        SML_002[SML-002 Success responses]
          NANO_002[NANO-002 HTTP 200]
        SML_003[SML-003 Failure branches]
          NANO_003[NANO-003 NOT_FOUND 404: Work history record id not found.]
          NANO_004[NANO-004 FORBIDDEN 403: Only the person this role belongs to...]
    MIN_037[MIN-037 Read candidates/:candidateId/work-history]
      SUB_132[SUB-132 Access control]
        NANO_140[NANO-140 Open to anonymous callers]
      SUB_133[SUB-133 Persistence]
      SUB_134[SUB-134 Responses]
        SML_085[SML-085 Success responses]
          NANO_141[NANO-141 HTTP 200]
    MIN_188[MIN-188 Submit candidates/work-history]
      SUB_729[SUB-729 Access control]
        NANO_984[NANO-984 Requires a signed-in session]
      SUB_730[SUB-730 Request validation]
        SML_538[SML-538 CreateWorkHistoryInputSchema]
          TNY_176[TNY-176 Field companyName]
            NANO_985[NANO-985 companyName: minimum 1 characters]
            NANO_986[NANO-986 companyName: maximum 150 characters]
          TNY_177[TNY-177 Field companyId]
            NANO_2795[NANO-2795 companyId: optional]
          TNY_178[TNY-178 Field title]
            NANO_989[NANO-989 title: minimum 1 characters]
            NANO_990[NANO-990 title: maximum 150 characters]
          TNY_179[TNY-179 Field employmentType]
            NANO_991[NANO-991 employmentType: one of: full_time, part_time, contra...]
            NANO_992[NANO-992 employmentType: default full_time]
          TNY_180[TNY-180 Field startDate]
          TNY_181[TNY-181 Field endDate]
            NANO_993[NANO-993 endDate: optional]
          TNY_182[TNY-182 Field isCurrent]
            NANO_994[NANO-994 isCurrent: default false]
          TNY_183[TNY-183 Field description]
            NANO_995[NANO-995 description: maximum 3000 characters]
            NANO_996[NANO-996 description: optional]
          TNY_184[TNY-184 Field corporateEmail]
            NANO_997[NANO-997 corporateEmail: optional]
          TNY_185[TNY-185 Field skills]
            NANO_998[NANO-998 skills: list of string]
            NANO_999[NANO-999 skills: default]
          TNY_186[TNY-186 Field clientRequestId]
            NANO_1000[NANO-1000 clientRequestId: minimum 1 characters]
            NANO_1001[NANO-1001 clientRequestId: maximum 100 characters]
            NANO_1002[NANO-1002 clientRequestId: optional]
      SUB_731[SUB-731 Business rules]
        SML_539[SML-539 Rule createWorkHistory]
      SUB_732[SUB-732 Persistence]
        SML_540[SML-540 Writes verified_work_histories]
      SUB_733[SUB-733 Responses]
        SML_541[SML-541 Success responses]
          NANO_1003[NANO-1003 HTTP 200]
          NANO_1004[NANO-1004 HTTP 201]
        SML_542[SML-542 Failure branches]
          NANO_1005[NANO-1005 VALIDATION_FAILED 422: companyId does not match a k...]
    MIN_189[MIN-189 Submit candidates/work-history/:id/references/request]
      SUB_734[SUB-734 Access control]
        NANO_1006[NANO-1006 Requires a signed-in session]
      SUB_735[SUB-735 Request validation]
        SML_543[SML-543 RequestEmploymentReferenceInputSchema]
          TNY_187[TNY-187 Field refereeName]
            NANO_1008[NANO-1008 refereeName: minimum 2 characters]
            NANO_1009[NANO-1009 refereeName: maximum 150 characters]
          TNY_188[TNY-188 Field refereeEmail]
          TNY_189[TNY-189 Field relationship]
            NANO_1010[NANO-1010 relationship: one of: manager, peer, direct_report,...]
          TNY_190[TNY-190 Field clientRequestId]
            NANO_1011[NANO-1011 clientRequestId: minimum 1 characters]
            NANO_1012[NANO-1012 clientRequestId: maximum 100 characters]
            NANO_1013[NANO-1013 clientRequestId: optional]
      SUB_736[SUB-736 Business rules]
        SML_544[SML-544 Rule assertReferenceRequestAllowed]
        SML_545[SML-545 Rule requestEmploymentReference]
        SML_1116[SML-1116 Rule isPlatformAdmin]
      SUB_737[SUB-737 Persistence]
        SML_546[SML-546 Writes employment_references]
      SUB_738[SUB-738 Responses]
        SML_547[SML-547 Success responses]
          NANO_1014[NANO-1014 HTTP 200]
          NANO_1015[NANO-1015 HTTP 201]
        SML_548[SML-548 Failure branches]
          NANO_1016[NANO-1016 NOT_FOUND 404: Work history record id not found.]
          NANO_1017[NANO-1017 FORBIDDEN 403: Access denied to request reference f...]
          NANO_1018[NANO-1018 SERVICE_UNAVAILABLE 503: Reference invitations are...]
          NANO_1019[NANO-1019 SERVICE_UNAVAILABLE 503: Reference invitation could...]
    MIN_190[MIN-190 Submit candidates/work-history/:id/verify-email]
      SUB_739[SUB-739 Access control]
        NANO_1020[NANO-1020 Requires a signed-in session]
      SUB_740[SUB-740 Request validation]
        SML_549[SML-549 VerifyWorkHistoryEmailInputSchema]
          TNY_191[TNY-191 Field corporateEmail]
          TNY_192[TNY-192 Field verificationCode]
            NANO_1022[NANO-1022 verificationCode: minimum 4 characters]
            NANO_1023[NANO-1023 verificationCode: maximum 32 characters]
            NANO_1024[NANO-1024 verificationCode: optional]
      SUB_741[SUB-741 Business rules]
        SML_550[SML-550 Rule assertCorporateEmailEligible]
        SML_551[SML-551 Rule assertEmailCodeIssuable]
        SML_552[SML-552 Rule verifyCorporateEmail]
        SML_1117[SML-1117 Rule isPlatformAdmin]
      SUB_742[SUB-742 Persistence]
        SML_553[SML-553 Writes verified_work_histories]
        SML_554[SML-554 Writes work_history_email_challenges]
      SUB_743[SUB-743 Responses]
        SML_555[SML-555 Success responses]
          NANO_1025[NANO-1025 HTTP 200]
          NANO_1026[NANO-1026 HTTP 202]
        SML_556[SML-556 Failure branches]
          NANO_1027[NANO-1027 NOT_FOUND 404: Work history record id not found.]
          NANO_1028[NANO-1028 FORBIDDEN 403: Access denied to verify this work hi...]
          NANO_1029[NANO-1029 SERVICE_UNAVAILABLE 503: Work-email verification is...]
          NANO_1030[NANO-1030 SERVICE_UNAVAILABLE 503: Verification email could n...]
          NANO_1031[NANO-1031 VALIDATION_FAILED 422: No verification is pending f...]
          NANO_1032[NANO-1032 VALIDATION_FAILED 422: This code has expired. Reque...]
          NANO_1033[NANO-1033 RATE_LIMIT_EXCEEDED 429: Too many incorrect codes....]
          NANO_1034[NANO-1034 VALIDATION_FAILED 422: That code is not correct.]
    MIN_191[MIN-191 Submit candidates/work-history/references/:refId/submit]
      SUB_744[SUB-744 Access control]
        NANO_1035[NANO-1035 Requires a signed-in session]
        NANO_1037[NANO-1037 Guard: canViewProfile]
      SUB_745[SUB-745 Request validation]
        SML_557[SML-557 SubmitEmploymentReferenceInputSchema]
          TNY_193[TNY-193 Field token]
            NANO_1038[NANO-1038 token: minimum 6 characters]
            NANO_1039[NANO-1039 token: optional]
          TNY_194[TNY-194 Field confirmDates]
          TNY_195[TNY-195 Field confirmTitle]
          TNY_196[TNY-196 Field technicalProficiency]
            NANO_1040[NANO-1040 technicalProficiency: must be an integer]
            NANO_1041[NANO-1041 technicalProficiency: minimum 1]
            NANO_1042[NANO-1042 technicalProficiency: maximum 5]
          TNY_197[TNY-197 Field collaborationRating]
            NANO_1043[NANO-1043 collaborationRating: must be an integer]
            NANO_1044[NANO-1044 collaborationRating: minimum 1]
            NANO_1045[NANO-1045 collaborationRating: maximum 5]
          TNY_198[TNY-198 Field deliveryReliability]
            NANO_1046[NANO-1046 deliveryReliability: must be an integer]
            NANO_1047[NANO-1047 deliveryReliability: minimum 1]
            NANO_1048[NANO-1048 deliveryReliability: maximum 5]
          TNY_199[TNY-199 Field leadershipRating]
            NANO_1049[NANO-1049 leadershipRating: must be an integer]
            NANO_1050[NANO-1050 leadershipRating: minimum 1]
            NANO_1051[NANO-1051 leadershipRating: maximum 5]
            NANO_1052[NANO-1052 leadershipRating: optional]
          TNY_200[TNY-200 Field endorsedSkills]
            NANO_1053[NANO-1053 endorsedSkills: list of string]
            NANO_1054[NANO-1054 endorsedSkills: default]
          TNY_201[TNY-201 Field summaryNotes]
            NANO_1055[NANO-1055 summaryNotes: maximum 2000 characters]
            NANO_1056[NANO-1056 summaryNotes: optional]
      SUB_746[SUB-746 Business rules]
        SML_558[SML-558 Rule canViewProfile]
        SML_559[SML-559 Rule calculateVerificationScoreAndBadge]
        SML_560[SML-560 Rule referenceLinkExpired]
        SML_561[SML-561 Rule submitEmploymentReference]
        SML_1118[SML-1118 Rule isPlatformAdmin]
        SML_1151[SML-1151 Rule isVerifiedHiringViewer]
      SUB_747[SUB-747 Persistence]
        SML_562[SML-562 Writes notifications]
        SML_563[SML-563 Writes verified_work_histories]
        SML_564[SML-564 Writes employment_references]
      SUB_748[SUB-748 Responses]
        SML_565[SML-565 Success responses]
          NANO_1057[NANO-1057 HTTP 200]
        SML_566[SML-566 Failure branches]
          NANO_1058[NANO-1058 NOT_FOUND 404: Employment reference refId not found.]
          NANO_1059[NANO-1059 FORBIDDEN 403: Candidate cannot submit their own re...]
          NANO_1060[NANO-1060 UNAUTHORIZED 403: This reference can only be submit...]
          NANO_1061[NANO-1061 NOT_FOUND 404: Candidate not found.]
          NANO_1062[NANO-1062 FORBIDDEN 403: This profile is private or restricte...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-151 | MAJOR | MOD-065 | api/candidates/work-history |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-001 | MINOR | FEAT-151 | Delete candidates/work-history/:id | 7. Remove a role from your own work history. Before this, a mistaken entry could only be removed by deleting the whole account. Its references and any open email verification go with it (FK cascade in Postgres, applyToReadModel here); a referee's link stops working. Owner only: an administrator removing someone's record is a moderation decision with its own trail, not this route. DELETE /api/v1/ca | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) | API-278, TEST-140, TEST-160 |
| SUB-001 | SUB | MIN-001 | Access control | Who may call DELETE /api/v1/candidates/work-history/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| NANO-001 | NANO | SUB-001 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) | ROLE-001 |
| SUB-002 | SUB | MIN-001 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobs.cancelQueued. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| SML-001 | SMALL | SUB-002 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SUB-003 | SUB | MIN-001 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| SML-002 | SMALL | SUB-003 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| NANO-002 | NANO | SML-002 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| SML-003 | SMALL | SUB-003 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (DELETE /api/v1/candidates/work-history/:id) |  |
| NANO-003 | NANO | SML-003 | NOT_FOUND 404: Work history record "${id}" not found. | Throws DomainError(NOT_FOUND) "Work history record "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-235 |
| NANO-004 | NANO | SML-003 | FORBIDDEN 403: Only the person this role belongs to can remove it. | Throws DomainError(FORBIDDEN) "Only the person this role belongs to can remove it." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-251 |
| MIN-037 | MINOR | FEAT-151 | Read candidates/:candidateId/work-history | 5. Get Candidate Work History Records (F-94) GET /api/v1/candidates/:candidateId/work-history for anyone (public); durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) | API-276, TEST-139, TEST-140, TEST-145, TEST-151, TEST-160 ... |
| SUB-132 | SUB | MIN-037 | Access control | Who may call GET /api/v1/candidates/:candidateId/work-history: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) |  |
| NANO-140 | NANO | SUB-132 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) | ROLE-001 |
| SUB-133 | SUB | MIN-037 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) |  |
| SUB-134 | SUB | MIN-037 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) |  |
| SML-085 | SMALL | SUB-134 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) |  |
| NANO-141 | NANO | SML-085 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history) |  |
| MIN-188 | MINOR | FEAT-151 | Submit candidates/work-history | 1. Add Work History Entry (F-94) POST /api/v1/candidates/work-history for any signed-in session; validates CreateWorkHistoryInputSchema; calls createWorkHistory; durable (PostgreSQL); writes verified_work_histories; responds 200, 201; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/candidates/work-history) | API-271, TEST-097, TEST-098, TEST-099, TEST-103, TEST-139 ... |
| SUB-729 | SUB | MIN-188 | Access control | Who may call POST /api/v1/candidates/work-history: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| NANO-984 | NANO | SUB-729 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) | ROLE-001 |
| SUB-730 | SUB | MIN-188 | Request validation | The request is parsed with CreateWorkHistoryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| SML-538 | SMALL | SUB-730 | CreateWorkHistoryInputSchema | CreateWorkHistoryInputSchema: 11 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema) | SCH-137 |
| TNY-176 | TINY | SML-538 | Field companyName | companyName (string, required): minimum 1 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.companyName) |  |
| NANO-985 | NANO | TNY-176 | companyName: minimum 1 characters | companyName minimum 1 characters; message "Company name is required". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.companyName) |  |
| NANO-986 | NANO | TNY-176 | companyName: maximum 150 characters | companyName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.companyName) |  |
| TNY-177 | TINY | SML-538 | Field companyId | companyId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.companyId) |  |
| NANO-2795 | NANO | TNY-177 | companyId: optional | companyId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.companyId) |  |
| TNY-178 | TINY | SML-538 | Field title | title (string, required): minimum 1 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.title) |  |
| NANO-989 | NANO | TNY-178 | title: minimum 1 characters | title minimum 1 characters; message "Job title is required". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.title) |  |
| NANO-990 | NANO | TNY-178 | title: maximum 150 characters | title maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.title) |  |
| TNY-179 | TINY | SML-538 | Field employmentType | employmentType (enum, optional): one of: full_time, part_time, contract, internship, freelance; default 'full_time' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.employmentType) |  |
| NANO-991 | NANO | TNY-179 | employmentType: one of: full_time, part_time, contract, internship, freelance | employmentType one of: full_time, part_time, contract, internship, freelance. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.employmentType) |  |
| NANO-992 | NANO | TNY-179 | employmentType: default 'full_time' | employmentType default 'full_time'; message "full_time". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.employmentType) |  |
| TNY-180 | TINY | SML-538 | Field startDate | startDate (calendarDate(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.startDate) |  |
| TNY-181 | TINY | SML-538 | Field endDate | endDate (calendarDate(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.endDate) |  |
| NANO-993 | NANO | TNY-181 | endDate: optional | endDate optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.endDate) |  |
| TNY-182 | TINY | SML-538 | Field isCurrent | isCurrent (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.isCurrent) |  |
| NANO-994 | NANO | TNY-182 | isCurrent: default false | isCurrent default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.isCurrent) |  |
| TNY-183 | TINY | SML-538 | Field description | description (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.description) |  |
| NANO-995 | NANO | TNY-183 | description: maximum 3000 characters | description maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.description) |  |
| NANO-996 | NANO | TNY-183 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.description) |  |
| TNY-184 | TINY | SML-538 | Field corporateEmail | corporateEmail (emailAddress(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.corporateEmail) |  |
| NANO-997 | NANO | TNY-184 | corporateEmail: optional | corporateEmail optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.corporateEmail) |  |
| TNY-185 | TINY | SML-538 | Field skills | skills (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.skills) |  |
| NANO-998 | NANO | TNY-185 | skills: list of string | skills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.skills) |  |
| NANO-999 | NANO | TNY-185 | skills: default [] | skills default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.skills) |  |
| TNY-186 | TINY | SML-538 | Field clientRequestId | clientRequestId (string, optional): minimum 1 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.clientRequestId) |  |
| NANO-1000 | NANO | TNY-186 | clientRequestId: minimum 1 characters | clientRequestId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.clientRequestId) |  |
| NANO-1001 | NANO | TNY-186 | clientRequestId: maximum 100 characters | clientRequestId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.clientRequestId) |  |
| NANO-1002 | NANO | TNY-186 | clientRequestId: optional | clientRequestId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWorkHistoryInputSchema.clientRequestId) |  |
| SUB-731 | SUB | MIN-188 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| SML-539 | SMALL | SUB-731 | Rule createWorkHistory | Calls createWorkHistory (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (createWorkHistory) | RULE-271 |
| SUB-732 | SUB | MIN-188 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| SML-540 | SMALL | SUB-732 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SUB-733 | SUB | MIN-188 | Responses | Success 200, 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| SML-541 | SMALL | SUB-733 | Success responses | HTTP 200, 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| NANO-1003 | NANO | SML-541 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| NANO-1004 | NANO | SML-541 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| SML-542 | SMALL | SUB-733 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history) |  |
| NANO-1005 | NANO | SML-542 | VALIDATION_FAILED 422: companyId does not match a known organization. | Throws DomainError(VALIDATION_FAILED) "companyId does not match a known organization." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-234 |
| MIN-189 | MINOR | FEAT-151 | Submit candidates/work-history/:id/references/request | 3. Request Employment Reference (F-94) POST /api/v1/candidates/work-history/:id/references/request for any signed-in session; validates RequestEmploymentReferenceInputSchema; calls assertReferenceRequestAllowed, requestEmploymentReference, isPlatformAdmin; durable (PostgreSQL); writes employment_references; responds 200, 201; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) | API-273, TEST-097, TEST-098, TEST-103, TEST-139, TEST-140 ... |
| SUB-734 | SUB | MIN-189 | Access control | Who may call POST /api/v1/candidates/work-history/:id/references/request: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| NANO-1006 | NANO | SUB-734 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) | ROLE-001 |
| SUB-735 | SUB | MIN-189 | Request validation | The request is parsed with RequestEmploymentReferenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| SML-543 | SMALL | SUB-735 | RequestEmploymentReferenceInputSchema | RequestEmploymentReferenceInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema) | SCH-139 |
| TNY-187 | TINY | SML-543 | Field refereeName | refereeName (string, required): minimum 2 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.refereeName) |  |
| NANO-1008 | NANO | TNY-187 | refereeName: minimum 2 characters | refereeName minimum 2 characters; message "Referee name must be at least 2 characters". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.refereeName) |  |
| NANO-1009 | NANO | TNY-187 | refereeName: maximum 150 characters | refereeName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.refereeName) |  |
| TNY-188 | TINY | SML-543 | Field refereeEmail | refereeEmail (emailAddress(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.refereeEmail) |  |
| TNY-189 | TINY | SML-543 | Field relationship | relationship (enum, required): one of: manager, peer, direct_report, mentor, client | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.relationship) |  |
| NANO-1010 | NANO | TNY-189 | relationship: one of: manager, peer, direct_report, mentor, client | relationship one of: manager, peer, direct_report, mentor, client. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.relationship) |  |
| TNY-190 | TINY | SML-543 | Field clientRequestId | clientRequestId (string, optional): minimum 1 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.clientRequestId) |  |
| NANO-1011 | NANO | TNY-190 | clientRequestId: minimum 1 characters | clientRequestId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.clientRequestId) |  |
| NANO-1012 | NANO | TNY-190 | clientRequestId: maximum 100 characters | clientRequestId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.clientRequestId) |  |
| NANO-1013 | NANO | TNY-190 | clientRequestId: optional | clientRequestId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestEmploymentReferenceInputSchema.clientRequestId) |  |
| SUB-736 | SUB | MIN-189 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| SML-544 | SMALL | SUB-736 | Rule assertReferenceRequestAllowed | Calls assertReferenceRequestAllowed (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (assertReferenceRequestAllowed) | RULE-274 |
| SML-545 | SMALL | SUB-736 | Rule requestEmploymentReference | Calls requestEmploymentReference (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (requestEmploymentReference) | RULE-277 |
| SML-1116 | SMALL | SUB-736 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-737 | SUB | MIN-189 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobs.enqueue. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| SML-546 | SMALL | SUB-737 | Writes employment_references | Writes table employment_references (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (employment_references) | DB-106 |
| SUB-738 | SUB | MIN-189 | Responses | Success 200, 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| SML-547 | SMALL | SUB-738 | Success responses | HTTP 200, 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| NANO-1014 | NANO | SML-547 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| NANO-1015 | NANO | SML-547 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| SML-548 | SMALL | SUB-738 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/references/request) |  |
| NANO-1016 | NANO | SML-548 | NOT_FOUND 404: Work history record "${id}" not found. | Throws DomainError(NOT_FOUND) "Work history record "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-235 |
| NANO-1017 | NANO | SML-548 | FORBIDDEN 403: Access denied to request reference for this record. | Throws DomainError(FORBIDDEN) "Access denied to request reference for this record." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-243 |
| NANO-1018 | NANO | SML-548 | SERVICE_UNAVAILABLE 503: Reference invitations are unavailable until email delivery is configur | Throws DomainError(SERVICE_UNAVAILABLE) "Reference invitations are unavailable until email delivery is configured." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-244 |
| NANO-1019 | NANO | SML-548 | SERVICE_UNAVAILABLE 503: Reference invitation could not be queued. | Throws DomainError(SERVICE_UNAVAILABLE) "Reference invitation could not be queued." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-245 |
| MIN-190 | MINOR | FEAT-151 | Submit candidates/work-history/:id/verify-email | 2. Verify Corporate Email for Work History (F-94) — two steps.  Step 1 (no verificationCode): policy check, then a single-use 6-digit code is sent to the address. Step 2 (with verificationCode): the code proves the candidate controls the mailbox, and only then is the record marked email-verified. Previously step 1 alone marked the record verified, so anyone could claim any corporate address they c | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) | API-272, TEST-098, TEST-139, TEST-140, TEST-160, TEST-221 |
| SUB-739 | SUB | MIN-190 | Access control | Who may call POST /api/v1/candidates/work-history/:id/verify-email: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| NANO-1020 | NANO | SUB-739 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) | ROLE-001 |
| SUB-740 | SUB | MIN-190 | Request validation | The request is parsed with VerifyWorkHistoryEmailInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| SML-549 | SMALL | SUB-740 | VerifyWorkHistoryEmailInputSchema | VerifyWorkHistoryEmailInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema) | SCH-138 |
| TNY-191 | TINY | SML-549 | Field corporateEmail | corporateEmail (emailAddress(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema.corporateEmail) |  |
| TNY-192 | TINY | SML-549 | Field verificationCode | verificationCode (string, optional): minimum 4 characters; maximum 32 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema.verificationCode) |  |
| NANO-1022 | NANO | TNY-192 | verificationCode: minimum 4 characters | verificationCode minimum 4 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema.verificationCode) |  |
| NANO-1023 | NANO | TNY-192 | verificationCode: maximum 32 characters | verificationCode maximum 32 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema.verificationCode) |  |
| NANO-1024 | NANO | TNY-192 | verificationCode: optional | verificationCode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyWorkHistoryEmailInputSchema.verificationCode) |  |
| SUB-741 | SUB | MIN-190 | Business rules | Domain functions from packages/domain called by the handler (4). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| SML-550 | SMALL | SUB-741 | Rule assertCorporateEmailEligible | Calls assertCorporateEmailEligible (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/work-history-graph.ts (assertCorporateEmailEligible) | RULE-272 |
| SML-551 | SMALL | SUB-741 | Rule assertEmailCodeIssuable | Calls assertEmailCodeIssuable (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (assertEmailCodeIssuable) | RULE-273 |
| SML-552 | SMALL | SUB-741 | Rule verifyCorporateEmail | Calls verifyCorporateEmail (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (verifyCorporateEmail) | RULE-275 |
| SML-1117 | SMALL | SUB-741 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-742 | SUB | MIN-190 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobs.enqueue. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| SML-553 | SMALL | SUB-742 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SML-554 | SMALL | SUB-742 | Writes work_history_email_challenges | Writes table work_history_email_challenges (00043_core_persistence_alignment.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00043_core_persistence_alignment.sql (work_history_email_challenges) | DB-108 |
| SUB-743 | SUB | MIN-190 | Responses | Success 200, 202; 8 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| SML-555 | SMALL | SUB-743 | Success responses | HTTP 200, 202. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| NANO-1025 | NANO | SML-555 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| NANO-1026 | NANO | SML-555 | HTTP 202 | Replies 202 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| SML-556 | SMALL | SUB-743 | Failure branches | 8 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/:id/verify-email) |  |
| NANO-1027 | NANO | SML-556 | NOT_FOUND 404: Work history record "${id}" not found. | Throws DomainError(NOT_FOUND) "Work history record "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-235 |
| NANO-1028 | NANO | SML-556 | FORBIDDEN 403: Access denied to verify this work history record. | Throws DomainError(FORBIDDEN) "Access denied to verify this work history record." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-236 |
| NANO-1029 | NANO | SML-556 | SERVICE_UNAVAILABLE 503: Work-email verification is unavailable until email delivery is configu | Throws DomainError(SERVICE_UNAVAILABLE) "Work-email verification is unavailable until email delivery is configured." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-237 |
| NANO-1030 | NANO | SML-556 | SERVICE_UNAVAILABLE 503: Verification email could not be queued. | Throws DomainError(SERVICE_UNAVAILABLE) "Verification email could not be queued." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-238 |
| NANO-1031 | NANO | SML-556 | VALIDATION_FAILED 422: No verification is pending for this address. Request a new code. | Throws DomainError(VALIDATION_FAILED) "No verification is pending for this address. Request a new code." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-239 |
| NANO-1032 | NANO | SML-556 | VALIDATION_FAILED 422: This code has expired. Request a new code. | Throws DomainError(VALIDATION_FAILED) "This code has expired. Request a new code." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-240 |
| NANO-1033 | NANO | SML-556 | RATE_LIMIT_EXCEEDED 429: Too many incorrect codes. Request a new code. | Throws DomainError(RATE_LIMIT_EXCEEDED) "Too many incorrect codes. Request a new code." -> HTTP 429. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-241 |
| NANO-1034 | NANO | SML-556 | VALIDATION_FAILED 422: That code is not correct. | Throws DomainError(VALIDATION_FAILED) "That code is not correct." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-242 |
| MIN-191 | MINOR | FEAT-151 | Submit candidates/work-history/references/:refId/submit | 4. Submit Employment Reference (F-94) POST /api/v1/candidates/work-history/references/:refId/submit for any signed-in session; validates SubmitEmploymentReferenceInputSchema; calls canViewProfile, calculateVerificationScoreAndBadge, referenceLinkExpired, submitEmploymentReference ...; durable (PostgreSQL); writes notifications, verified_work_histories, employment_references; responds 200; 5 failur | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) | API-275, TEST-097, TEST-103, TEST-139, TEST-140, TEST-145 ... |
| SUB-744 | SUB | MIN-191 | Access control | Who may call POST /api/v1/candidates/work-history/references/:refId/submit: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| NANO-1035 | NANO | SUB-744 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) | ROLE-001 |
| NANO-1037 | NANO | SUB-744 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SUB-745 | SUB | MIN-191 | Request validation | The request is parsed with SubmitEmploymentReferenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SML-557 | SMALL | SUB-745 | SubmitEmploymentReferenceInputSchema | SubmitEmploymentReferenceInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema) | SCH-140 |
| TNY-193 | TINY | SML-557 | Field token | token (string, optional): minimum 6 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.token) |  |
| NANO-1038 | NANO | TNY-193 | token: minimum 6 characters | token minimum 6 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.token) |  |
| NANO-1039 | NANO | TNY-193 | token: optional | token optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.token) |  |
| TNY-194 | TINY | SML-557 | Field confirmDates | confirmDates (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.confirmDates) |  |
| TNY-195 | TINY | SML-557 | Field confirmTitle | confirmTitle (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.confirmTitle) |  |
| TNY-196 | TINY | SML-557 | Field technicalProficiency | technicalProficiency (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.technicalProficiency) |  |
| NANO-1040 | NANO | TNY-196 | technicalProficiency: must be an integer | technicalProficiency must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.technicalProficiency) |  |
| NANO-1041 | NANO | TNY-196 | technicalProficiency: minimum 1 | technicalProficiency minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.technicalProficiency) |  |
| NANO-1042 | NANO | TNY-196 | technicalProficiency: maximum 5 | technicalProficiency maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.technicalProficiency) |  |
| TNY-197 | TINY | SML-557 | Field collaborationRating | collaborationRating (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.collaborationRating) |  |
| NANO-1043 | NANO | TNY-197 | collaborationRating: must be an integer | collaborationRating must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.collaborationRating) |  |
| NANO-1044 | NANO | TNY-197 | collaborationRating: minimum 1 | collaborationRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.collaborationRating) |  |
| NANO-1045 | NANO | TNY-197 | collaborationRating: maximum 5 | collaborationRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.collaborationRating) |  |
| TNY-198 | TINY | SML-557 | Field deliveryReliability | deliveryReliability (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.deliveryReliability) |  |
| NANO-1046 | NANO | TNY-198 | deliveryReliability: must be an integer | deliveryReliability must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.deliveryReliability) |  |
| NANO-1047 | NANO | TNY-198 | deliveryReliability: minimum 1 | deliveryReliability minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.deliveryReliability) |  |
| NANO-1048 | NANO | TNY-198 | deliveryReliability: maximum 5 | deliveryReliability maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.deliveryReliability) |  |
| TNY-199 | TINY | SML-557 | Field leadershipRating | leadershipRating (number, optional): must be an integer; minimum 1; maximum 5; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.leadershipRating) |  |
| NANO-1049 | NANO | TNY-199 | leadershipRating: must be an integer | leadershipRating must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.leadershipRating) |  |
| NANO-1050 | NANO | TNY-199 | leadershipRating: minimum 1 | leadershipRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.leadershipRating) |  |
| NANO-1051 | NANO | TNY-199 | leadershipRating: maximum 5 | leadershipRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.leadershipRating) |  |
| NANO-1052 | NANO | TNY-199 | leadershipRating: optional | leadershipRating optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.leadershipRating) |  |
| TNY-200 | TINY | SML-557 | Field endorsedSkills | endorsedSkills (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.endorsedSkills) |  |
| NANO-1053 | NANO | TNY-200 | endorsedSkills: list of string | endorsedSkills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.endorsedSkills) |  |
| NANO-1054 | NANO | TNY-200 | endorsedSkills: default [] | endorsedSkills default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.endorsedSkills) |  |
| TNY-201 | TINY | SML-557 | Field summaryNotes | summaryNotes (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.summaryNotes) |  |
| NANO-1055 | NANO | TNY-201 | summaryNotes: maximum 2000 characters | summaryNotes maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.summaryNotes) |  |
| NANO-1056 | NANO | TNY-201 | summaryNotes: optional | summaryNotes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmploymentReferenceInputSchema.summaryNotes) |  |
| SUB-746 | SUB | MIN-191 | Business rules | Domain functions from packages/domain called by the handler (6). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SML-558 | SMALL | SUB-746 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-559 | SMALL | SUB-746 | Rule calculateVerificationScoreAndBadge | Calls calculateVerificationScoreAndBadge (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (calculateVerificationScoreAndBadge) | RULE-270 |
| SML-560 | SMALL | SUB-746 | Rule referenceLinkExpired | Calls referenceLinkExpired (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/work-history-graph.ts (referenceLinkExpired) | RULE-276 |
| SML-561 | SMALL | SUB-746 | Rule submitEmploymentReference | Calls submitEmploymentReference (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (submitEmploymentReference) | RULE-278 |
| SML-1118 | SMALL | SUB-746 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SML-1151 | SMALL | SUB-746 | Rule isVerifiedHiringViewer | Calls isVerifiedHiringViewer (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/profile.ts (isVerifiedHiringViewer) | RULE-333 |
| SUB-747 | SUB | MIN-191 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SML-562 | SMALL | SUB-747 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SML-563 | SMALL | SUB-747 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SML-564 | SMALL | SUB-747 | Writes employment_references | Writes table employment_references (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (employment_references) | DB-106 |
| SUB-748 | SUB | MIN-191 | Responses | Success 200; 5 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SML-565 | SMALL | SUB-748 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| NANO-1057 | NANO | SML-565 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| SML-566 | SMALL | SUB-748 | Failure branches | 5 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/candidates/work-history/references/:refId/submit) |  |
| NANO-1058 | NANO | SML-566 | NOT_FOUND 404: Employment reference "${refId}" not found. | Throws DomainError(NOT_FOUND) "Employment reference "${refId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-247 |
| NANO-1059 | NANO | SML-566 | FORBIDDEN 403: Candidate cannot submit their own reference. | Throws DomainError(FORBIDDEN) "Candidate cannot submit their own reference." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-248 |
| NANO-1060 | NANO | SML-566 | UNAUTHORIZED 403: This reference can only be submitted from the link sent to the referee | Throws DomainError(UNAUTHORIZED) "This reference can only be submitted from the link sent to the referee." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-249 |
| NANO-1061 | NANO | SML-566 | NOT_FOUND 404: Candidate not found. | Throws DomainError(NOT_FOUND) "Candidate not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-250 |
| NANO-1062 | NANO | SML-566 | FORBIDDEN 403: This profile is private or restricted to authorized roles. | Throws DomainError(FORBIDDEN) "This profile is private or restricted to authorized roles." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-017 |

### FEAT-153 api/candidates/work-history-graph

api/candidates/work-history-graph

```mermaid
mindmap
  root((api/candidates/work-history-graph))
    MIN_038[MIN-038 Read candidates/:candidateId/work-history-graph]
      SUB_135[SUB-135 Access control]
        NANO_142[NANO-142 Open to anonymous callers]
      SUB_136[SUB-136 Request validation]
        SML_086[SML-086 QueryWorkHistoryGraphSchema]
          TNY_011[TNY-011 Field includeUnverified]
            NANO_143[NANO-143 includeUnverified: default false]
      SUB_137[SUB-137 Business rules]
        SML_087[SML-087 Rule buildWorkHistoryGraph]
      SUB_138[SUB-138 Persistence]
      SUB_139[SUB-139 Responses]
        SML_088[SML-088 Success responses]
          NANO_144[NANO-144 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-153 | MAJOR | MOD-065 | api/candidates/work-history-graph |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-038 | MINOR | FEAT-153 | Read candidates/:candidateId/work-history-graph | 6. Get Candidate Work History Network & Graph (F-162) GET /api/v1/candidates/:candidateId/work-history-graph for anyone (public); validates QueryWorkHistoryGraphSchema; calls buildWorkHistoryGraph; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) | API-277, TEST-139, TEST-145, TEST-221 |
| SUB-135 | SUB | MIN-038 | Access control | Who may call GET /api/v1/candidates/:candidateId/work-history-graph: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| NANO-142 | NANO | SUB-135 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) | ROLE-001 |
| SUB-136 | SUB | MIN-038 | Request validation | The request is parsed with QueryWorkHistoryGraphSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| SML-086 | SMALL | SUB-136 | QueryWorkHistoryGraphSchema | QueryWorkHistoryGraphSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryWorkHistoryGraphSchema) | SCH-141 |
| TNY-011 | TINY | SML-086 | Field includeUnverified | includeUnverified (queryBoolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryWorkHistoryGraphSchema.includeUnverified) |  |
| NANO-143 | NANO | TNY-011 | includeUnverified: default false | includeUnverified default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryWorkHistoryGraphSchema.includeUnverified) |  |
| SUB-137 | SUB | MIN-038 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| SML-087 | SMALL | SUB-137 | Rule buildWorkHistoryGraph | Calls buildWorkHistoryGraph (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (buildWorkHistoryGraph) | RULE-279 |
| SUB-138 | SUB | MIN-038 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| SUB-139 | SUB | MIN-038 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| SML-088 | SMALL | SUB-139 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |
| NANO-144 | NANO | SML-088 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/candidates/:candidateId/work-history-graph) |  |


## api/career (MOD-082)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/career in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 6, SUB 29, SMALL 22, TINY 27, NANO 68. **Status:** IMPLEMENTED 152, PARTIALLY_IMPLEMENTED 6. **Verification:** PATH_LEVEL 138, UNKNOWN 1, VERIFIED 13.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-040 ephemeral: state held in process memory, lost on restart; MIN-040 no first-party web caller found; MIN-041 ephemeral: state held in process memory, lost on restart; MIN-041 no first-party web caller found; MIN-193 ephemeral: state held in process memory, lost on restart; MIN-193 no first-party web caller found; MIN-042 ephemeral: state held in process memory, lost on restart; MIN-042 no first-party web caller found; MIN-194 ephemeral: state held in process memory, lost on restart; MIN-194 no first-party web caller found.

**Called from (web screens and components):** FEAT-160 Screen /career

### Module map (to minor features)

```mermaid
mindmap
  root((api/career))
    FEAT_096[FEAT-096 api/career/benchmarks]
      MIN_040[MIN-040 Read career/benchmarks]
    FEAT_099[FEAT-099 api/career/milestones]
      MIN_192[MIN-192 Submit career/milestones/readiness]
    FEAT_098[FEAT-098 api/career/pathways]
      MIN_041[MIN-041 Read career/pathways]
    FEAT_097[FEAT-097 api/career/transition-probability]
      MIN_193[MIN-193 Submit career/transition-probability]
    FEAT_095[FEAT-095 api/career/transitions]
      MIN_042[MIN-042 Read career/transitions/my]
      MIN_194[MIN-194 Submit career/transitions]
```

### FEAT-096 api/career/benchmarks

api/career/benchmarks

```mermaid
mindmap
  root((api/career/benchmarks))
    MIN_040[MIN-040 Read career/benchmarks]
      SUB_143[SUB-143 Access control]
        NANO_150[NANO-150 Open to anonymous callers]
      SUB_144[SUB-144 Request validation]
        SML_091[SML-091 QueryCareerBenchmarksQuerySchema]
          TNY_012[TNY-012 Field fromRole]
            NANO_151[NANO-151 fromRole: minimum 1 characters]
            NANO_152[NANO-152 fromRole: maximum 100 characters]
            NANO_153[NANO-153 fromRole: optional]
          TNY_013[TNY-013 Field toRole]
            NANO_154[NANO-154 toRole: minimum 1 characters]
            NANO_155[NANO-155 toRole: maximum 100 characters]
            NANO_156[NANO-156 toRole: optional]
          TNY_014[TNY-014 Field industry]
            NANO_157[NANO-157 industry: maximum 100 characters]
            NANO_158[NANO-158 industry: optional]
          TNY_015[TNY-015 Field minSamples]
            NANO_159[NANO-159 minSamples: must be an integer]
            NANO_160[NANO-160 minSamples: minimum 0]
            NANO_161[NANO-161 minSamples: maximum 1000]
            NANO_162[NANO-162 minSamples: default 20]
          TNY_016[TNY-016 Field baselineSalary]
            NANO_163[NANO-163 baselineSalary: must be positive]
            NANO_164[NANO-164 baselineSalary: optional]
      SUB_145[SUB-145 Business rules]
        SML_092[SML-092 Rule calculateCareerTransitionProbability]
        SML_1090[SML-1090 Rule benchmarkSampleFloor]
      SUB_146[SUB-146 Persistence - PARTIAL]
      SUB_147[SUB-147 Responses]
        SML_093[SML-093 Success responses]
          NANO_165[NANO-165 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-096 | MAJOR | MOD-082 | api/career/benchmarks |  | IMPLEMENTED |  | apps/api/src/career-trajectory-routes.ts |  |
| MIN-040 | MINOR | FEAT-096 | Read career/benchmarks | 3. Query Progression Benchmarks (BR-160: requires sample count >= 20 to publish) GET /api/v1/career/benchmarks for anyone (public); validates QueryCareerBenchmarksQuerySchema; calls calculateCareerTransitionProbability, benchmarkSampleFloor; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) | API-164, TEST-093, TEST-101, TEST-145, TEST-174 |
| SUB-143 | SUB | MIN-040 | Access control | Who may call GET /api/v1/career/benchmarks: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| NANO-150 | NANO | SUB-143 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) | ROLE-001 |
| SUB-144 | SUB | MIN-040 | Request validation | The request is parsed with QueryCareerBenchmarksQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| SML-091 | SMALL | SUB-144 | QueryCareerBenchmarksQuerySchema | QueryCareerBenchmarksQuerySchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema) | SCH-120 |
| TNY-012 | TINY | SML-091 | Field fromRole | fromRole (string, optional): minimum 1 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.fromRole) |  |
| NANO-151 | NANO | TNY-012 | fromRole: minimum 1 characters | fromRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.fromRole) |  |
| NANO-152 | NANO | TNY-012 | fromRole: maximum 100 characters | fromRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.fromRole) |  |
| NANO-153 | NANO | TNY-012 | fromRole: optional | fromRole optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.fromRole) |  |
| TNY-013 | TINY | SML-091 | Field toRole | toRole (string, optional): minimum 1 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.toRole) |  |
| NANO-154 | NANO | TNY-013 | toRole: minimum 1 characters | toRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.toRole) |  |
| NANO-155 | NANO | TNY-013 | toRole: maximum 100 characters | toRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.toRole) |  |
| NANO-156 | NANO | TNY-013 | toRole: optional | toRole optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.toRole) |  |
| TNY-014 | TINY | SML-091 | Field industry | industry (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.industry) |  |
| NANO-157 | NANO | TNY-014 | industry: maximum 100 characters | industry maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.industry) |  |
| NANO-158 | NANO | TNY-014 | industry: optional | industry optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.industry) |  |
| TNY-015 | TINY | SML-091 | Field minSamples | minSamples (number, optional): must be an integer; minimum 0; maximum 1000; default 20 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.minSamples) |  |
| NANO-159 | NANO | TNY-015 | minSamples: must be an integer | minSamples must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.minSamples) |  |
| NANO-160 | NANO | TNY-015 | minSamples: minimum 0 | minSamples minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.minSamples) |  |
| NANO-161 | NANO | TNY-015 | minSamples: maximum 1000 | minSamples maximum 1000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.minSamples) |  |
| NANO-162 | NANO | TNY-015 | minSamples: default 20 | minSamples default 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.minSamples) |  |
| TNY-016 | TINY | SML-091 | Field baselineSalary | baselineSalary (number, optional): must be positive; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.baselineSalary) |  |
| NANO-163 | NANO | TNY-016 | baselineSalary: must be positive | baselineSalary must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.baselineSalary) |  |
| NANO-164 | NANO | TNY-016 | baselineSalary: optional | baselineSalary optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryCareerBenchmarksQuerySchema.baselineSalary) |  |
| SUB-145 | SUB | MIN-040 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| SML-092 | SMALL | SUB-145 | Rule calculateCareerTransitionProbability | Calls calculateCareerTransitionProbability (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (calculateCareerTransitionProbability) | RULE-080 |
| SML-1090 | SMALL | SUB-145 | Rule benchmarkSampleFloor | Calls benchmarkSampleFloor (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (benchmarkSampleFloor) | RULE-323 |
| SUB-146 | SUB | MIN-040 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| SUB-147 | SUB | MIN-040 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| SML-093 | SMALL | SUB-147 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |
| NANO-165 | NANO | SML-093 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/benchmarks) |  |

### FEAT-099 api/career/milestones

api/career/milestones

```mermaid
mindmap
  root((api/career/milestones))
    MIN_192[MIN-192 Submit career/milestones/readiness]
      SUB_749[SUB-749 Access control]
        NANO_1063[NANO-1063 Requires a signed-in session]
      SUB_750[SUB-750 Request validation]
        SML_567[SML-567 EvaluateMilestoneReadinessInputSchema]
          TNY_202[TNY-202 Field targetRole]
            NANO_1064[NANO-1064 targetRole: minimum 1 characters]
            NANO_1065[NANO-1065 targetRole: maximum 100 characters]
          TNY_203[TNY-203 Field candidateSkills]
            NANO_1066[NANO-1066 candidateSkills: list of string]
            NANO_1067[NANO-1067 candidateSkills: minimum 1 items]
          TNY_204[TNY-204 Field requiredSkills]
            NANO_1068[NANO-1068 requiredSkills: list of string]
            NANO_1069[NANO-1069 requiredSkills: optional]
          TNY_205[TNY-205 Field yearsOfExperience]
            NANO_1070[NANO-1070 yearsOfExperience: minimum 0]
            NANO_1071[NANO-1071 yearsOfExperience: maximum 50]
          TNY_206[TNY-206 Field requiredYearsOfExperience]
            NANO_1072[NANO-1072 requiredYearsOfExperience: minimum 0]
            NANO_1073[NANO-1073 requiredYearsOfExperience: maximum 50]
            NANO_1074[NANO-1074 requiredYearsOfExperience: optional]
          TNY_207[TNY-207 Field educationLevel]
            NANO_1075[NANO-1075 educationLevel: one of: none, bootcamp, associate,...]
            NANO_1076[NANO-1076 educationLevel: default bachelor]
          TNY_208[TNY-208 Field requiredEducationLevel]
            NANO_1077[NANO-1077 requiredEducationLevel: one of: none, bootcamp, ass...]
            NANO_1078[NANO-1078 requiredEducationLevel: default bachelor]
      SUB_751[SUB-751 Business rules]
        SML_568[SML-568 Rule evaluateMilestoneReadiness]
      SUB_752[SUB-752 Persistence]
      SUB_753[SUB-753 Responses]
        SML_569[SML-569 Success responses]
          NANO_1079[NANO-1079 HTTP 200]
        SML_570[SML-570 Failure branches]
          NANO_1080[NANO-1080 NOT_FOUND 404: Candidate profile required to evalua...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-099 | MAJOR | MOD-082 | api/career/milestones |  | IMPLEMENTED |  | apps/api/src/career-trajectory-routes.ts |  |
| MIN-192 | MINOR | FEAT-099 | Submit career/milestones/readiness | 6. Evaluate Candidate Milestone Readiness (F-85, F-152) POST /api/v1/career/milestones/readiness for any signed-in session; validates EvaluateMilestoneReadinessInputSchema; calls evaluateMilestoneReadiness; stateless (keeps no state); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) | API-167, TEST-093, TEST-173, TEST-174 |
| SUB-749 | SUB | MIN-192 | Access control | Who may call POST /api/v1/career/milestones/readiness: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| NANO-1063 | NANO | SUB-749 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) | ROLE-001 |
| SUB-750 | SUB | MIN-192 | Request validation | The request is parsed with EvaluateMilestoneReadinessInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| SML-567 | SMALL | SUB-750 | EvaluateMilestoneReadinessInputSchema | EvaluateMilestoneReadinessInputSchema: 7 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema) | SCH-123 |
| TNY-202 | TINY | SML-567 | Field targetRole | targetRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.targetRole) |  |
| NANO-1064 | NANO | TNY-202 | targetRole: minimum 1 characters | targetRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.targetRole) |  |
| NANO-1065 | NANO | TNY-202 | targetRole: maximum 100 characters | targetRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.targetRole) |  |
| TNY-203 | TINY | SML-567 | Field candidateSkills | candidateSkills (array, required): list of string; minimum 1 items | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.candidateSkills) |  |
| NANO-1066 | NANO | TNY-203 | candidateSkills: list of string | candidateSkills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.candidateSkills) |  |
| NANO-1067 | NANO | TNY-203 | candidateSkills: minimum 1 items | candidateSkills minimum 1 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.candidateSkills) |  |
| TNY-204 | TINY | SML-567 | Field requiredSkills | requiredSkills (array, optional): list of string; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredSkills) |  |
| NANO-1068 | NANO | TNY-204 | requiredSkills: list of string | requiredSkills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredSkills) |  |
| NANO-1069 | NANO | TNY-204 | requiredSkills: optional | requiredSkills optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredSkills) |  |
| TNY-205 | TINY | SML-567 | Field yearsOfExperience | yearsOfExperience (number, required): minimum 0; maximum 50 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.yearsOfExperience) |  |
| NANO-1070 | NANO | TNY-205 | yearsOfExperience: minimum 0 | yearsOfExperience minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.yearsOfExperience) |  |
| NANO-1071 | NANO | TNY-205 | yearsOfExperience: maximum 50 | yearsOfExperience maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.yearsOfExperience) |  |
| TNY-206 | TINY | SML-567 | Field requiredYearsOfExperience | requiredYearsOfExperience (number, optional): minimum 0; maximum 50; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredYearsOfExperience) |  |
| NANO-1072 | NANO | TNY-206 | requiredYearsOfExperience: minimum 0 | requiredYearsOfExperience minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredYearsOfExperience) |  |
| NANO-1073 | NANO | TNY-206 | requiredYearsOfExperience: maximum 50 | requiredYearsOfExperience maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredYearsOfExperience) |  |
| NANO-1074 | NANO | TNY-206 | requiredYearsOfExperience: optional | requiredYearsOfExperience optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredYearsOfExperience) |  |
| TNY-207 | TINY | SML-567 | Field educationLevel | educationLevel (enum, optional): one of: none, bootcamp, associate, bachelor, master, doctorate; default 'bachelor' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.educationLevel) |  |
| NANO-1075 | NANO | TNY-207 | educationLevel: one of: none, bootcamp, associate, bachelor, master, doctorate | educationLevel one of: none, bootcamp, associate, bachelor, master, doctorate. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.educationLevel) |  |
| NANO-1076 | NANO | TNY-207 | educationLevel: default 'bachelor' | educationLevel default 'bachelor'; message "bachelor". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.educationLevel) |  |
| TNY-208 | TINY | SML-567 | Field requiredEducationLevel | requiredEducationLevel (enum, optional): one of: none, bootcamp, associate, bachelor, master, doctorate; default 'bachelor' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredEducationLevel) |  |
| NANO-1077 | NANO | TNY-208 | requiredEducationLevel: one of: none, bootcamp, associate, bachelor, master, doctorate | requiredEducationLevel one of: none, bootcamp, associate, bachelor, master, doctorate. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredEducationLevel) |  |
| NANO-1078 | NANO | TNY-208 | requiredEducationLevel: default 'bachelor' | requiredEducationLevel default 'bachelor'; message "bachelor". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (EvaluateMilestoneReadinessInputSchema.requiredEducationLevel) |  |
| SUB-751 | SUB | MIN-192 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| SML-568 | SMALL | SUB-751 | Rule evaluateMilestoneReadiness | Calls evaluateMilestoneReadiness (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (evaluateMilestoneReadiness) | RULE-083 |
| SUB-752 | SUB | MIN-192 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| SUB-753 | SUB | MIN-192 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| SML-569 | SMALL | SUB-753 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| NANO-1079 | NANO | SML-569 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| SML-570 | SMALL | SUB-753 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/milestones/readiness) |  |
| NANO-1080 | NANO | SML-570 | NOT_FOUND 404: Candidate profile required to evaluate milestones. | Throws DomainError(NOT_FOUND) "Candidate profile required to evaluate milestones." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts | ERR-159 |

### FEAT-098 api/career/pathways

api/career/pathways

```mermaid
mindmap
  root((api/career/pathways))
    MIN_041[MIN-041 Read career/pathways]
      SUB_148[SUB-148 Access control]
        NANO_166[NANO-166 Open to anonymous callers]
      SUB_149[SUB-149 Request validation]
        SML_094[SML-094 CareerProgressionPathwaysQuerySchema]
          TNY_017[TNY-017 Field originRole]
            NANO_167[NANO-167 originRole: minimum 1 characters]
            NANO_168[NANO-168 originRole: maximum 100 characters]
          TNY_018[TNY-018 Field industry]
            NANO_169[NANO-169 industry: maximum 100 characters]
            NANO_170[NANO-170 industry: default Technology]
          TNY_019[TNY-019 Field enforceKAnonymity]
            NANO_171[NANO-171 enforceKAnonymity: default true]
      SUB_150[SUB-150 Business rules]
        SML_095[SML-095 Rule generateProgressionPathways]
        SML_096[SML-096 Rule projectSalaryTrajectory]
      SUB_151[SUB-151 Persistence - PARTIAL]
      SUB_152[SUB-152 Responses]
        SML_097[SML-097 Success responses]
          NANO_172[NANO-172 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-098 | MAJOR | MOD-082 | api/career/pathways |  | IMPLEMENTED |  | apps/api/src/career-trajectory-routes.ts |  |
| MIN-041 | MINOR | FEAT-098 | Read career/pathways | 5. Discover Career Progression Pathways & Salary Trajectory (F-152, BR-160, BR-161) GET /api/v1/career/pathways for anyone (public); validates CareerProgressionPathwaysQuerySchema; calls generateProgressionPathways, projectSalaryTrajectory; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) | API-166, TEST-093, TEST-145, TEST-174 |
| SUB-148 | SUB | MIN-041 | Access control | Who may call GET /api/v1/career/pathways: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| NANO-166 | NANO | SUB-148 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) | ROLE-001 |
| SUB-149 | SUB | MIN-041 | Request validation | The request is parsed with CareerProgressionPathwaysQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| SML-094 | SMALL | SUB-149 | CareerProgressionPathwaysQuerySchema | CareerProgressionPathwaysQuerySchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema) | SCH-122 |
| TNY-017 | TINY | SML-094 | Field originRole | originRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.originRole) |  |
| NANO-167 | NANO | TNY-017 | originRole: minimum 1 characters | originRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.originRole) |  |
| NANO-168 | NANO | TNY-017 | originRole: maximum 100 characters | originRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.originRole) |  |
| TNY-018 | TINY | SML-094 | Field industry | industry (string, optional): maximum 100 characters; default 'Technology' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.industry) |  |
| NANO-169 | NANO | TNY-018 | industry: maximum 100 characters | industry maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.industry) |  |
| NANO-170 | NANO | TNY-018 | industry: default 'Technology' | industry default 'Technology'; message "Technology". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.industry) |  |
| TNY-019 | TINY | SML-094 | Field enforceKAnonymity | enforceKAnonymity (preprocess, optional): default true | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.enforceKAnonymity) |  |
| NANO-171 | NANO | TNY-019 | enforceKAnonymity: default true | enforceKAnonymity default true. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CareerProgressionPathwaysQuerySchema.enforceKAnonymity) |  |
| SUB-150 | SUB | MIN-041 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| SML-095 | SMALL | SUB-150 | Rule generateProgressionPathways | Calls generateProgressionPathways (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (generateProgressionPathways) | RULE-081 |
| SML-096 | SMALL | SUB-150 | Rule projectSalaryTrajectory | Calls projectSalaryTrajectory (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (projectSalaryTrajectory) | RULE-082 |
| SUB-151 | SUB | MIN-041 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| SUB-152 | SUB | MIN-041 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| SML-097 | SMALL | SUB-152 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |
| NANO-172 | NANO | SML-097 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/pathways) |  |

### FEAT-097 api/career/transition-probability

api/career/transition-probability

```mermaid
mindmap
  root((api/career/transition-probability))
    MIN_193[MIN-193 Submit career/transition-probability]
      SUB_754[SUB-754 Access control]
        NANO_1081[NANO-1081 Open to anonymous callers]
      SUB_755[SUB-755 Request validation]
        SML_571[SML-571 CalculateTransitionProbabilityInputSchema]
          TNY_209[TNY-209 Field fromRole]
            NANO_1082[NANO-1082 fromRole: minimum 1 characters]
            NANO_1083[NANO-1083 fromRole: maximum 100 characters]
          TNY_210[TNY-210 Field toRole]
            NANO_1084[NANO-1084 toRole: minimum 1 characters]
            NANO_1085[NANO-1085 toRole: maximum 100 characters]
          TNY_211[TNY-211 Field industry]
            NANO_1086[NANO-1086 industry: maximum 100 characters]
            NANO_1087[NANO-1087 industry: default Technology]
          TNY_212[TNY-212 Field baselineSalary]
            NANO_1088[NANO-1088 baselineSalary: must be positive]
            NANO_1089[NANO-1089 baselineSalary: optional]
      SUB_756[SUB-756 Business rules]
        SML_572[SML-572 Rule calculateCareerTransitionProbability]
      SUB_757[SUB-757 Persistence - PARTIAL]
      SUB_758[SUB-758 Responses]
        SML_573[SML-573 Success responses]
          NANO_1090[NANO-1090 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-097 | MAJOR | MOD-082 | api/career/transition-probability |  | IMPLEMENTED |  | apps/api/src/career-trajectory-routes.ts |  |
| MIN-193 | MINOR | FEAT-097 | Submit career/transition-probability | 4. Calculate Transition Probability (BR-163: disclose data sources and confidence intervals) POST /api/v1/career/transition-probability for anyone (public); validates CalculateTransitionProbabilityInputSchema; calls calculateCareerTransitionProbability; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) | API-165, TEST-093, TEST-145, TEST-174 |
| SUB-754 | SUB | MIN-193 | Access control | Who may call POST /api/v1/career/transition-probability: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| NANO-1081 | NANO | SUB-754 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) | ROLE-001 |
| SUB-755 | SUB | MIN-193 | Request validation | The request is parsed with CalculateTransitionProbabilityInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| SML-571 | SMALL | SUB-755 | CalculateTransitionProbabilityInputSchema | CalculateTransitionProbabilityInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema) | SCH-121 |
| TNY-209 | TINY | SML-571 | Field fromRole | fromRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.fromRole) |  |
| NANO-1082 | NANO | TNY-209 | fromRole: minimum 1 characters | fromRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.fromRole) |  |
| NANO-1083 | NANO | TNY-209 | fromRole: maximum 100 characters | fromRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.fromRole) |  |
| TNY-210 | TINY | SML-571 | Field toRole | toRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.toRole) |  |
| NANO-1084 | NANO | TNY-210 | toRole: minimum 1 characters | toRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.toRole) |  |
| NANO-1085 | NANO | TNY-210 | toRole: maximum 100 characters | toRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.toRole) |  |
| TNY-211 | TINY | SML-571 | Field industry | industry (string, optional): maximum 100 characters; default 'Technology' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.industry) |  |
| NANO-1086 | NANO | TNY-211 | industry: maximum 100 characters | industry maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.industry) |  |
| NANO-1087 | NANO | TNY-211 | industry: default 'Technology' | industry default 'Technology'; message "Technology". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.industry) |  |
| TNY-212 | TINY | SML-571 | Field baselineSalary | baselineSalary (number, optional): must be positive; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.baselineSalary) |  |
| NANO-1088 | NANO | TNY-212 | baselineSalary: must be positive | baselineSalary must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.baselineSalary) |  |
| NANO-1089 | NANO | TNY-212 | baselineSalary: optional | baselineSalary optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CalculateTransitionProbabilityInputSchema.baselineSalary) |  |
| SUB-756 | SUB | MIN-193 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| SML-572 | SMALL | SUB-756 | Rule calculateCareerTransitionProbability | Calls calculateCareerTransitionProbability (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (calculateCareerTransitionProbability) | RULE-080 |
| SUB-757 | SUB | MIN-193 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| SUB-758 | SUB | MIN-193 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| SML-573 | SMALL | SUB-758 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |
| NANO-1090 | NANO | SML-573 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transition-probability) |  |

### FEAT-095 api/career/transitions

api/career/transitions

```mermaid
mindmap
  root((api/career/transitions))
    MIN_042[MIN-042 Read career/transitions/my]
      SUB_153[SUB-153 Access control]
        NANO_173[NANO-173 Requires a signed-in session]
      SUB_154[SUB-154 Persistence - PARTIAL]
      SUB_155[SUB-155 Responses]
        SML_098[SML-098 Success responses]
          NANO_174[NANO-174 HTTP 200]
        SML_099[SML-099 Failure branches]
          NANO_175[NANO-175 NOT_FOUND 404: Candidate profile not found.]
    MIN_194[MIN-194 Submit career/transitions]
      SUB_759[SUB-759 Access control]
        NANO_1091[NANO-1091 Requires a signed-in session]
      SUB_760[SUB-760 Request validation]
        SML_574[SML-574 RecordCareerTransitionInputSchema]
          TNY_213[TNY-213 Field fromRole]
            NANO_1092[NANO-1092 fromRole: minimum 1 characters]
            NANO_1093[NANO-1093 fromRole: maximum 100 characters]
          TNY_214[TNY-214 Field toRole]
            NANO_1094[NANO-1094 toRole: minimum 1 characters]
            NANO_1095[NANO-1095 toRole: maximum 100 characters]
          TNY_215[TNY-215 Field fromCompanyId]
            NANO_2796[NANO-2796 fromCompanyId: optional]
          TNY_216[TNY-216 Field toCompanyId]
            NANO_2797[NANO-2797 toCompanyId: optional]
          TNY_217[TNY-217 Field transitionDate]
            NANO_1100[NANO-1100 transitionDate: must match pattern / d 4 - d 2 - d 2 /]
            NANO_1101[NANO-1101 transitionDate: optional]
          TNY_218[TNY-218 Field salaryDelta]
          TNY_219[TNY-219 Field timeInRoleMonths]
            NANO_1102[NANO-1102 timeInRoleMonths: must be an integer]
            NANO_1103[NANO-1103 timeInRoleMonths: minimum 1]
            NANO_1104[NANO-1104 timeInRoleMonths: maximum 600]
          TNY_220[TNY-220 Field consentFlag]
      SUB_761[SUB-761 Business rules]
        SML_575[SML-575 Rule recordCareerTransition]
      SUB_762[SUB-762 Persistence - PARTIAL]
      SUB_763[SUB-763 Background work]
        SML_576[SML-576 Enqueue career.transition_recorded - PARTIAL]
      SUB_764[SUB-764 Responses]
        SML_577[SML-577 Success responses]
          NANO_1105[NANO-1105 HTTP 201]
        SML_578[SML-578 Failure branches]
          NANO_1106[NANO-1106 NOT_FOUND 404: Candidate profile required to record...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-095 | MAJOR | MOD-082 | api/career/transitions |  | IMPLEMENTED |  | apps/api/src/career-trajectory-routes.ts |  |
| MIN-042 | MINOR | FEAT-095 | Read career/transitions/my | 2. Get My Career Transitions (BR-159: Individual career transitions visible only to the user) GET /api/v1/career/transitions/my for any signed-in session; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) | API-163, TEST-093, TEST-174 |
| SUB-153 | SUB | MIN-042 | Access control | Who may call GET /api/v1/career/transitions/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| NANO-173 | NANO | SUB-153 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) | ROLE-001 |
| SUB-154 | SUB | MIN-042 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| SUB-155 | SUB | MIN-042 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| SML-098 | SMALL | SUB-155 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| NANO-174 | NANO | SML-098 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| SML-099 | SMALL | SUB-155 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (GET /api/v1/career/transitions/my) |  |
| NANO-175 | NANO | SML-099 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts | ERR-158 |
| MIN-194 | MINOR | FEAT-095 | Submit career/transitions | 1. Record Opt-in Career Transition (BR-157, BR-159, BR-161) POST /api/v1/career/transitions for any signed-in session; validates RecordCareerTransitionInputSchema; calls recordCareerTransition; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) | API-162, TEST-093, TEST-101, TEST-174 |
| SUB-759 | SUB | MIN-194 | Access control | Who may call POST /api/v1/career/transitions: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| NANO-1091 | NANO | SUB-759 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) | ROLE-001 |
| SUB-760 | SUB | MIN-194 | Request validation | The request is parsed with RecordCareerTransitionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SML-574 | SMALL | SUB-760 | RecordCareerTransitionInputSchema | RecordCareerTransitionInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema) | SCH-119 |
| TNY-213 | TINY | SML-574 | Field fromRole | fromRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.fromRole) |  |
| NANO-1092 | NANO | TNY-213 | fromRole: minimum 1 characters | fromRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.fromRole) |  |
| NANO-1093 | NANO | TNY-213 | fromRole: maximum 100 characters | fromRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.fromRole) |  |
| TNY-214 | TINY | SML-574 | Field toRole | toRole (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.toRole) |  |
| NANO-1094 | NANO | TNY-214 | toRole: minimum 1 characters | toRole minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.toRole) |  |
| NANO-1095 | NANO | TNY-214 | toRole: maximum 100 characters | toRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.toRole) |  |
| TNY-215 | TINY | SML-574 | Field fromCompanyId | fromCompanyId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.fromCompanyId) |  |
| NANO-2796 | NANO | TNY-215 | fromCompanyId: optional | fromCompanyId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.fromCompanyId) |  |
| TNY-216 | TINY | SML-574 | Field toCompanyId | toCompanyId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.toCompanyId) |  |
| NANO-2797 | NANO | TNY-216 | toCompanyId: optional | toCompanyId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.toCompanyId) |  |
| TNY-217 | TINY | SML-574 | Field transitionDate | transitionDate (string, optional): must match pattern /^\d{4}-\d{2}-\d{2}$/; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.transitionDate) |  |
| NANO-1100 | NANO | TNY-217 | transitionDate: must match pattern /^\d{4}-\d{2}-\d{2}$/ | transitionDate must match pattern /^\d{4}-\d{2}-\d{2}$/. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.transitionDate) |  |
| NANO-1101 | NANO | TNY-217 | transitionDate: optional | transitionDate optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.transitionDate) |  |
| TNY-218 | TINY | SML-574 | Field salaryDelta | salaryDelta (number, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.salaryDelta) |  |
| TNY-219 | TINY | SML-574 | Field timeInRoleMonths | timeInRoleMonths (number, required): must be an integer; minimum 1; maximum 600 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.timeInRoleMonths) |  |
| NANO-1102 | NANO | TNY-219 | timeInRoleMonths: must be an integer | timeInRoleMonths must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.timeInRoleMonths) |  |
| NANO-1103 | NANO | TNY-219 | timeInRoleMonths: minimum 1 | timeInRoleMonths minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.timeInRoleMonths) |  |
| NANO-1104 | NANO | TNY-219 | timeInRoleMonths: maximum 600 | timeInRoleMonths maximum 600. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.timeInRoleMonths) |  |
| TNY-220 | TINY | SML-574 | Field consentFlag | consentFlag (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordCareerTransitionInputSchema.consentFlag) |  |
| SUB-761 | SUB | MIN-194 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SML-575 | SMALL | SUB-761 | Rule recordCareerTransition | Calls recordCareerTransition (packages/domain/src/career-trajectory.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-trajectory.ts (recordCareerTransition) | RULE-078 |
| SUB-762 | SUB | MIN-194 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SUB-763 | SUB | MIN-194 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SML-576 | SMALL | SUB-763 | Enqueue career.transition_recorded | Dispatches job:career.transition_recorded; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-013 |
| SUB-764 | SUB | MIN-194 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SML-577 | SMALL | SUB-764 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| NANO-1105 | NANO | SML-577 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| SML-578 | SMALL | SUB-764 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts (POST /api/v1/career/transitions) |  |
| NANO-1106 | NANO | SML-578 | NOT_FOUND 404: Candidate profile required to record career transition. | Throws DomainError(NOT_FOUND) "Candidate profile required to record career transition." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/career-trajectory-routes.ts | ERR-157 |


## api/certificates (MOD-074)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/certificates in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 4, SUB 16, SMALL 18, TINY 1, NANO 14. **Status:** IMPLEMENTED 57, PARTIALLY_IMPLEMENTED 1. **Verification:** PATH_LEVEL 45, UNKNOWN 2, VERIFIED 6.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-043 no first-party web caller found; MIN-195 no first-party web caller found; MIN-045 no first-party web caller found.

**Called from (web screens and components):** FEAT-187 Component CredentialsSection

### Module map (to minor features)

```mermaid
mindmap
  root((api/certificates))
    FEAT_066[FEAT-066 api/certificates]
      MIN_043[MIN-043 Read certificates/:certificateNumber]
    FEAT_069[FEAT-069 api/certificates/my]
      MIN_044[MIN-044 Read certificates/my]
    FEAT_070[FEAT-070 api/certificates/revoke]
      MIN_195[MIN-195 Submit certificates/:certificateNumber/revoke]
    FEAT_068[FEAT-068 api/certificates/verify]
      MIN_045[MIN-045 Read certificates/verify/:hash]
```

### FEAT-066 api/certificates

api/certificates

```mermaid
mindmap
  root((api/certificates))
    MIN_043[MIN-043 Read certificates/:certificateNumber]
      SUB_156[SUB-156 Access control]
        NANO_176[NANO-176 Open to anonymous callers]
      SUB_157[SUB-157 Persistence]
      SUB_158[SUB-158 Responses]
        SML_100[SML-100 Success responses]
          NANO_177[NANO-177 HTTP 200]
        SML_101[SML-101 Failure branches]
          NANO_178[NANO-178 NOT_FOUND 404: Certificate certificateNumber not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-066 | MAJOR | MOD-074 | api/certificates |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-043 | MINOR | FEAT-066 | Read certificates/:certificateNumber | Public Certificate Verification Endpoint (Zero-PII verification BR-150, BR-155) GET /api/v1/certificates/:certificateNumber for anyone (public); durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) | API-107, TEST-094, TEST-111, TEST-145, TEST-170, TEST-175 ... |
| SUB-156 | SUB | MIN-043 | Access control | Who may call GET /api/v1/certificates/:certificateNumber: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| NANO-176 | NANO | SUB-156 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) | ROLE-001 |
| SUB-157 | SUB | MIN-043 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| SUB-158 | SUB | MIN-043 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| SML-100 | SMALL | SUB-158 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| NANO-177 | NANO | SML-100 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| SML-101 | SMALL | SUB-158 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/:certificateNumber) |  |
| NANO-178 | NANO | SML-101 | NOT_FOUND 404: Certificate "${certificateNumber}" not found. | Throws DomainError(NOT_FOUND) "Certificate "${certificateNumber}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-124 |

### FEAT-069 api/certificates/my

api/certificates/my

```mermaid
mindmap
  root((api/certificates/my))
    MIN_044[MIN-044 Read certificates/my]
      SUB_159[SUB-159 Access control]
        NANO_179[NANO-179 Requires a signed-in session]
      SUB_160[SUB-160 Persistence]
      SUB_161[SUB-161 Responses]
        SML_102[SML-102 Success responses]
          NANO_180[NANO-180 HTTP 200]
        SML_103[SML-103 Failure branches]
          NANO_181[NANO-181 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-069 | MAJOR | MOD-074 | api/certificates/my |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-044 | MINOR | FEAT-069 | Read certificates/my | Learner's Earned Certificates (F-52) GET /api/v1/certificates/my for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/certificates/my) | API-110, TEST-094, TEST-175, TEST-248 |
| SUB-159 | SUB | MIN-044 | Access control | Who may call GET /api/v1/certificates/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| NANO-179 | NANO | SUB-159 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) | ROLE-001 |
| SUB-160 | SUB | MIN-044 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| SUB-161 | SUB | MIN-044 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| SML-102 | SMALL | SUB-161 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| NANO-180 | NANO | SML-102 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| SML-103 | SMALL | SUB-161 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/my) |  |
| NANO-181 | NANO | SML-103 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |

### FEAT-070 api/certificates/revoke

api/certificates/revoke

```mermaid
mindmap
  root((api/certificates/revoke))
    MIN_195[MIN-195 Submit certificates/:certificateNumber/revoke]
      SUB_765[SUB-765 Access control]
        NANO_1107[NANO-1107 Requires a signed-in session]
      SUB_766[SUB-766 Request validation]
        SML_579[SML-579 RevokeCertificateInputSchema]
          TNY_221[TNY-221 Field reason]
            NANO_1108[NANO-1108 reason: minimum 5 characters]
            NANO_1109[NANO-1109 reason: maximum 1000 characters]
      SUB_767[SUB-767 Business rules]
        SML_580[SML-580 Rule revokeCourseCertificate]
        SML_1177[SML-1177 Rule revokeEvidenceOfCertificate]
      SUB_768[SUB-768 Persistence]
        SML_1178[SML-1178 Writes evidence]
        SML_1179[SML-1179 Writes evidence_skills]
        SML_581[SML-581 Writes thread_participants]
        SML_582[SML-582 Writes messages]
        SML_583[SML-583 Writes notifications]
      SUB_1304[SUB-1304 Background work]
        SML_1180[SML-1180 Enqueue evidence.propagate - PARTIAL]
      SUB_769[SUB-769 Responses]
        SML_584[SML-584 Success responses]
          NANO_1110[NANO-1110 HTTP 200]
        SML_585[SML-585 Failure branches]
          NANO_1111[NANO-1111 NOT_FOUND 404: Certificate certificateNumber not fo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-070 | MAJOR | MOD-074 | api/certificates/revoke |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-195 | MINOR | FEAT-070 | Submit certificates/:certificateNumber/revoke | Revoke Certificate (Admin or Instructor authority, F-52, BR-154) POST /api/v1/certificates/:certificateNumber/revoke for any signed-in session; validates RevokeCertificateInputSchema; calls revokeCourseCertificate, revokeEvidenceOfCertificate; durable (PostgreSQL); writes evidence, evidence_skills, thread_participants, messages, notifications; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) | API-111, TEST-094, TEST-175, TEST-179, TEST-248 |
| SUB-765 | SUB | MIN-195 | Access control | Who may call POST /api/v1/certificates/:certificateNumber/revoke: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| NANO-1107 | NANO | SUB-765 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) | ROLE-001 |
| SUB-766 | SUB | MIN-195 | Request validation | The request is parsed with RevokeCertificateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-579 | SMALL | SUB-766 | RevokeCertificateInputSchema | RevokeCertificateInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeCertificateInputSchema) | SCH-076 |
| TNY-221 | TINY | SML-579 | Field reason | reason (string, required): minimum 5 characters; maximum 1000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeCertificateInputSchema.reason) |  |
| NANO-1108 | NANO | TNY-221 | reason: minimum 5 characters | reason minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeCertificateInputSchema.reason) |  |
| NANO-1109 | NANO | TNY-221 | reason: maximum 1000 characters | reason maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeCertificateInputSchema.reason) |  |
| SUB-767 | SUB | MIN-195 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-580 | SMALL | SUB-767 | Rule revokeCourseCertificate | Calls revokeCourseCertificate (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (revokeCourseCertificate) | RULE-141 |
| SML-1177 | SMALL | SUB-767 | Rule revokeEvidenceOfCertificate | Calls revokeEvidenceOfCertificate (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/evidence.ts (revokeEvidenceOfCertificate) | RULE-335 |
| SUB-768 | SUB | MIN-195 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.revokeCertificate. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-1178 | SMALL | SUB-768 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-1179 | SMALL | SUB-768 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SML-581 | SMALL | SUB-768 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SML-582 | SMALL | SUB-768 | Writes messages | Writes table messages (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (messages) | DB-028 |
| SML-583 | SMALL | SUB-768 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-1304 | SUB | MIN-195 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-1180 | SMALL | SUB-1304 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SUB-769 | SUB | MIN-195 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-584 | SMALL | SUB-769 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| NANO-1110 | NANO | SML-584 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| SML-585 | SMALL | SUB-769 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/certificates/:certificateNumber/revoke) |  |
| NANO-1111 | NANO | SML-585 | NOT_FOUND 404: Certificate "${certificateNumber}" not found. | Throws DomainError(NOT_FOUND) "Certificate "${certificateNumber}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-124 |

### FEAT-068 api/certificates/verify

api/certificates/verify

```mermaid
mindmap
  root((api/certificates/verify))
    MIN_045[MIN-045 Read certificates/verify/:hash]
      SUB_162[SUB-162 Access control]
        NANO_182[NANO-182 Open to anonymous callers]
      SUB_163[SUB-163 Business rules]
        SML_104[SML-104 Rule verifyPublicCertificateProof]
      SUB_164[SUB-164 Persistence]
      SUB_165[SUB-165 Responses]
        SML_105[SML-105 Success responses]
          NANO_183[NANO-183 HTTP 200]
        SML_106[SML-106 Failure branches]
          NANO_184[NANO-184 NOT_FOUND 404: Certificate with verification proof h...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-068 | MAJOR | MOD-074 | api/certificates/verify |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-045 | MINOR | FEAT-068 | Read certificates/verify/:hash | Direct Certificate Verification Alias (F-52) GET /api/v1/certificates/verify/:hash for anyone (public); calls verifyPublicCertificateProof; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) | API-109, TEST-094, TEST-145, TEST-175, TEST-248 |
| SUB-162 | SUB | MIN-045 | Access control | Who may call GET /api/v1/certificates/verify/:hash: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| NANO-182 | NANO | SUB-162 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) | ROLE-001 |
| SUB-163 | SUB | MIN-045 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| SML-104 | SMALL | SUB-163 | Rule verifyPublicCertificateProof | Calls verifyPublicCertificateProof (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (verifyPublicCertificateProof) | RULE-142 |
| SUB-164 | SUB | MIN-045 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| SUB-165 | SUB | MIN-045 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| SML-105 | SMALL | SUB-165 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| NANO-183 | NANO | SML-105 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| SML-106 | SMALL | SUB-165 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/certificates/verify/:hash) |  |
| NANO-184 | NANO | SML-106 | NOT_FOUND 404: Certificate with verification proof hash "${hash}" not found. | Throws DomainError(NOT_FOUND) "Certificate with verification proof hash "${hash}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-126 |


## api/challenges (MOD-068)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/challenges in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 5, SUB 23, SMALL 19, TINY 13, NANO 46. **Status:** IMPLEMENTED 109, PARTIALLY_IMPLEMENTED 1. **Verification:** PATH_LEVEL 94, UNKNOWN 1, VERIFIED 11.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-047 no first-party web caller found; MIN-196 no first-party web caller found.

**Called from (web screens and components):** FEAT-159 Screen /assessments

### Module map (to minor features)

```mermaid
mindmap
  root((api/challenges))
    FEAT_054[FEAT-054 api/challenges]
      MIN_046[MIN-046 Read challenges]
      MIN_047[MIN-047 Read challenges/:id]
      MIN_196[MIN-196 Submit challenges]
    FEAT_055[FEAT-055 api/challenges/start-session]
      MIN_197[MIN-197 Submit challenges/:id/start-session]
    FEAT_056[FEAT-056 api/challenges/submit]
      MIN_198[MIN-198 Submit challenges/:id/submit]
```

### FEAT-054 api/challenges

api/challenges

```mermaid
mindmap
  root((api/challenges))
    MIN_046[MIN-046 Read challenges]
      SUB_166[SUB-166 Access control]
        NANO_185[NANO-185 Open to anonymous callers]
      SUB_167[SUB-167 Business rules]
        SML_107[SML-107 Rule filterChallengeForCandidate]
      SUB_168[SUB-168 Persistence]
      SUB_169[SUB-169 Responses]
        SML_108[SML-108 Success responses]
          NANO_186[NANO-186 HTTP 200]
    MIN_047[MIN-047 Read challenges/:id]
      SUB_170[SUB-170 Access control]
        NANO_187[NANO-187 Open to anonymous callers]
      SUB_171[SUB-171 Business rules]
        SML_109[SML-109 Rule filterChallengeForCandidate]
      SUB_172[SUB-172 Persistence]
      SUB_173[SUB-173 Responses]
        SML_110[SML-110 Success responses]
          NANO_188[NANO-188 HTTP 200]
        SML_111[SML-111 Failure branches]
          NANO_189[NANO-189 NOT_FOUND 404: Challenge with ID id not found.]
    MIN_196[MIN-196 Submit challenges]
      SUB_770[SUB-770 Access control]
        NANO_1112[NANO-1112 Requires a signed-in session]
      SUB_771[SUB-771 Request validation]
        SML_586[SML-586 CreateChallengeInputSchema]
          TNY_222[TNY-222 Field slug]
            NANO_1113[NANO-1113 slug: minimum 2 characters]
            NANO_1114[NANO-1114 slug: maximum 50 characters]
            NANO_1115[NANO-1115 slug: must match pattern / a-z0-9- + /]
          TNY_223[TNY-223 Field title]
            NANO_1116[NANO-1116 title: minimum 3 characters]
            NANO_1117[NANO-1117 title: maximum 150 characters]
          TNY_224[TNY-224 Field description]
            NANO_1118[NANO-1118 description: minimum 10 characters]
            NANO_1119[NANO-1119 description: maximum 10000 characters]
          TNY_225[TNY-225 Field difficulty]
            NANO_1120[NANO-1120 difficulty: one of: easy, medium, hard]
          TNY_226[TNY-226 Field category]
            NANO_1121[NANO-1121 category: minimum 2 characters]
            NANO_1122[NANO-1122 category: maximum 100 characters]
          TNY_227[TNY-227 Field skillIds]
            NANO_1123[NANO-1123 skillIds: list of guid]
            NANO_1124[NANO-1124 skillIds: optional]
          TNY_228[TNY-228 Field testCases]
            NANO_1125[NANO-1125 testCases: list of object]
            NANO_1126[NANO-1126 testCases: minimum 2 items]
          TNY_229[TNY-229 Field timeLimitMs]
            NANO_1127[NANO-1127 timeLimitMs: must be an integer]
            NANO_1128[NANO-1128 timeLimitMs: minimum 100]
            NANO_1129[NANO-1129 timeLimitMs: maximum 30000]
            NANO_1130[NANO-1130 timeLimitMs: default 5000]
          TNY_230[TNY-230 Field memoryLimitMb]
            NANO_1131[NANO-1131 memoryLimitMb: must be an integer]
            NANO_1132[NANO-1132 memoryLimitMb: minimum 64]
            NANO_1133[NANO-1133 memoryLimitMb: maximum 512]
            NANO_1134[NANO-1134 memoryLimitMb: default 512]
          TNY_231[TNY-231 Field policyMode]
            NANO_1135[NANO-1135 policyMode: one of: AI_PROHIBITED, AI_RESTRICTED, A...]
            NANO_1136[NANO-1136 policyMode: default AI_PROHIBITED]
      SUB_772[SUB-772 Business rules]
        SML_587[SML-587 Rule createChallenge]
      SUB_773[SUB-773 Persistence]
      SUB_774[SUB-774 Responses]
        SML_588[SML-588 Success responses]
          NANO_1137[NANO-1137 HTTP 201]
        SML_589[SML-589 Failure branches]
          NANO_1138[NANO-1138 CONFLICT 409: Challenge with slug input.slug alread...]
          NANO_2623[NANO-2623 NOT_FOUND 404: Canonical skill skillId does not exi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-054 | MAJOR | MOD-068 | api/challenges |  | IMPLEMENTED |  | apps/api/src/challenge-routes.ts |  |
| MIN-046 | MINOR | FEAT-054 | Read challenges | GET /api/v1/challenges for anyone (public); calls filterChallengeForCandidate; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) | API-091, TEST-145, TEST-170, TEST-176, TEST-245 |
| SUB-166 | SUB | MIN-046 | Access control | Who may call GET /api/v1/challenges: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| NANO-185 | NANO | SUB-166 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) | ROLE-001 |
| SUB-167 | SUB | MIN-046 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| SML-107 | SMALL | SUB-167 | Rule filterChallengeForCandidate | Calls filterChallengeForCandidate (packages/domain/src/challenges.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/challenges.ts (filterChallengeForCandidate) | RULE-085 |
| SUB-168 | SUB | MIN-046 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| SUB-169 | SUB | MIN-046 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| SML-108 | SMALL | SUB-169 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| NANO-186 | NANO | SML-108 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges) |  |
| MIN-047 | MINOR | FEAT-054 | Read challenges/:id | GET /api/v1/challenges/:id for anyone (public); calls filterChallengeForCandidate; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) | API-092, TEST-095, TEST-145 |
| SUB-170 | SUB | MIN-047 | Access control | Who may call GET /api/v1/challenges/:id: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| NANO-187 | NANO | SUB-170 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) | ROLE-001 |
| SUB-171 | SUB | MIN-047 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| SML-109 | SMALL | SUB-171 | Rule filterChallengeForCandidate | Calls filterChallengeForCandidate (packages/domain/src/challenges.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/challenges.ts (filterChallengeForCandidate) | RULE-085 |
| SUB-172 | SUB | MIN-047 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| SUB-173 | SUB | MIN-047 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| SML-110 | SMALL | SUB-173 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| NANO-188 | NANO | SML-110 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| SML-111 | SMALL | SUB-173 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (GET /api/v1/challenges/:id) |  |
| NANO-189 | NANO | SML-111 | NOT_FOUND 404: Challenge with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Challenge with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-100 |
| MIN-196 | MINOR | FEAT-054 | Submit challenges | POST /api/v1/challenges for any signed-in session; validates CreateChallengeInputSchema; calls createChallenge; durable (PostgreSQL); responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) | API-093, TEST-095, TEST-245 |
| SUB-770 | SUB | MIN-196 | Access control | Who may call POST /api/v1/challenges: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| NANO-1112 | NANO | SUB-770 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) | ROLE-001 |
| SUB-771 | SUB | MIN-196 | Request validation | The request is parsed with CreateChallengeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| SML-586 | SMALL | SUB-771 | CreateChallengeInputSchema | CreateChallengeInputSchema: 10 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema) | SCH-020 |
| TNY-222 | TINY | SML-586 | Field slug | slug (string, required): minimum 2 characters; maximum 50 characters; must match pattern /^[a-z0-9-]+$/ | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.slug) |  |
| NANO-1113 | NANO | TNY-222 | slug: minimum 2 characters | slug minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.slug) |  |
| NANO-1114 | NANO | TNY-222 | slug: maximum 50 characters | slug maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.slug) |  |
| NANO-1115 | NANO | TNY-222 | slug: must match pattern /^[a-z0-9-]+$/ | slug must match pattern /^[a-z0-9-]+$/; message "Slug must be lowercase alphanumeric with hyphens". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.slug) |  |
| TNY-223 | TINY | SML-586 | Field title | title (string, required): minimum 3 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.title) |  |
| NANO-1116 | NANO | TNY-223 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.title) |  |
| NANO-1117 | NANO | TNY-223 | title: maximum 150 characters | title maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.title) |  |
| TNY-224 | TINY | SML-586 | Field description | description (string, required): minimum 10 characters; maximum 10000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.description) |  |
| NANO-1118 | NANO | TNY-224 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.description) |  |
| NANO-1119 | NANO | TNY-224 | description: maximum 10000 characters | description maximum 10000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.description) |  |
| TNY-225 | TINY | SML-586 | Field difficulty | difficulty (enum, required): one of: easy, medium, hard | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.difficulty) |  |
| NANO-1120 | NANO | TNY-225 | difficulty: one of: easy, medium, hard | difficulty one of: easy, medium, hard. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.difficulty) |  |
| TNY-226 | TINY | SML-586 | Field category | category (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.category) |  |
| NANO-1121 | NANO | TNY-226 | category: minimum 2 characters | category minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.category) |  |
| NANO-1122 | NANO | TNY-226 | category: maximum 100 characters | category maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.category) |  |
| TNY-227 | TINY | SML-586 | Field skillIds | skillIds (array, optional): list of guid; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.skillIds) |  |
| NANO-1123 | NANO | TNY-227 | skillIds: list of guid | skillIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.skillIds) |  |
| NANO-1124 | NANO | TNY-227 | skillIds: optional | skillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.skillIds) |  |
| TNY-228 | TINY | SML-586 | Field testCases | testCases (array, required): list of object; minimum 2 items | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.testCases) |  |
| NANO-1125 | NANO | TNY-228 | testCases: list of object | testCases list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.testCases) |  |
| NANO-1126 | NANO | TNY-228 | testCases: minimum 2 items | testCases minimum 2 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.testCases) |  |
| TNY-229 | TINY | SML-586 | Field timeLimitMs | timeLimitMs (number, optional): must be an integer; minimum 100; maximum 30000; default 5000 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.timeLimitMs) |  |
| NANO-1127 | NANO | TNY-229 | timeLimitMs: must be an integer | timeLimitMs must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.timeLimitMs) |  |
| NANO-1128 | NANO | TNY-229 | timeLimitMs: minimum 100 | timeLimitMs minimum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.timeLimitMs) |  |
| NANO-1129 | NANO | TNY-229 | timeLimitMs: maximum 30000 | timeLimitMs maximum 30000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.timeLimitMs) |  |
| NANO-1130 | NANO | TNY-229 | timeLimitMs: default 5000 | timeLimitMs default 5000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.timeLimitMs) |  |
| TNY-230 | TINY | SML-586 | Field memoryLimitMb | memoryLimitMb (number, optional): must be an integer; minimum 64; maximum 512; default 512 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.memoryLimitMb) |  |
| NANO-1131 | NANO | TNY-230 | memoryLimitMb: must be an integer | memoryLimitMb must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.memoryLimitMb) |  |
| NANO-1132 | NANO | TNY-230 | memoryLimitMb: minimum 64 | memoryLimitMb minimum 64. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.memoryLimitMb) |  |
| NANO-1133 | NANO | TNY-230 | memoryLimitMb: maximum 512 | memoryLimitMb maximum 512. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.memoryLimitMb) |  |
| NANO-1134 | NANO | TNY-230 | memoryLimitMb: default 512 | memoryLimitMb default 512. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.memoryLimitMb) |  |
| TNY-231 | TINY | SML-586 | Field policyMode | policyMode (enum, optional): one of: AI_PROHIBITED, AI_RESTRICTED, AI_ALLOWED, POST_ASSESSMENT_ONLY; default 'AI_PROHIBITED' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.policyMode) |  |
| NANO-1135 | NANO | TNY-231 | policyMode: one of: AI_PROHIBITED, AI_RESTRICTED, AI_ALLOWED, POST_ASSESSMENT_ONLY | policyMode one of: AI_PROHIBITED, AI_RESTRICTED, AI_ALLOWED, POST_ASSESSMENT_ONLY. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateChallengeInputSchema.policyMode) |  |
| NANO-1136 | NANO | TNY-231 | policyMode: default 'AI_PROHIBITED' | policyMode default 'AI_PROHIBITED'; message "AI_PROHIBITED". | IMPLEMENTED | VERIFIED | packages/contracts/src/index.ts (CreateChallengeInputSchema.policyMode) | TEST-170, TEST-084, TEST-095, TEST-245, TEST-018, TEST-027 |
| SUB-772 | SUB | MIN-196 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| SML-587 | SMALL | SUB-772 | Rule createChallenge | Calls createChallenge (packages/domain/src/challenges.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/challenges.ts (createChallenge) | RULE-084 |
| SUB-773 | SUB | MIN-196 | Persistence | Durable: writes go through the PostgreSQL store; store calls challenges.saveChallenge. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| SUB-774 | SUB | MIN-196 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| SML-588 | SMALL | SUB-774 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| NANO-1137 | NANO | SML-588 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| SML-589 | SMALL | SUB-774 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges) |  |
| NANO-1138 | NANO | SML-589 | CONFLICT 409: Challenge with slug "${input.slug}" already exists. | Throws DomainError(CONFLICT) "Challenge with slug "${input.slug}" already exists." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-101 |
| NANO-2623 | NANO | SML-589 | NOT_FOUND 404: Canonical skill ${skillId} does not exist (BR-144). | Throws DomainError(NOT_FOUND) "Canonical skill ${skillId} does not exist (BR-144)." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-019 |

### FEAT-055 api/challenges/start-session

api/challenges/start-session

```mermaid
mindmap
  root((api/challenges/start-session))
    MIN_197[MIN-197 Submit challenges/:id/start-session]
      SUB_775[SUB-775 Access control]
        NANO_1139[NANO-1139 Requires a signed-in session]
      SUB_776[SUB-776 Business rules]
        SML_590[SML-590 Rule startAssessmentSession]
      SUB_777[SUB-777 Persistence]
      SUB_778[SUB-778 Responses]
        SML_591[SML-591 Success responses]
          NANO_1140[NANO-1140 HTTP 201]
        SML_592[SML-592 Failure branches]
          NANO_1141[NANO-1141 NOT_FOUND 404: Candidate profile required before st...]
          NANO_1142[NANO-1142 NOT_FOUND 404: Challenge with ID challengeId not fo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-055 | MAJOR | MOD-068 | api/challenges/start-session |  | IMPLEMENTED |  | apps/api/src/challenge-routes.ts |  |
| MIN-197 | MINOR | FEAT-055 | Submit challenges/:id/start-session | Assessment Session & Submission Endpoints POST /api/v1/challenges/:id/start-session for any signed-in session; calls startAssessmentSession; durable (PostgreSQL); responds 201; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) | API-094, TEST-084, TEST-095, TEST-170, TEST-176, TEST-245 |
| SUB-775 | SUB | MIN-197 | Access control | Who may call POST /api/v1/challenges/:id/start-session: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| NANO-1139 | NANO | SUB-775 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) | ROLE-001 |
| SUB-776 | SUB | MIN-197 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| SML-590 | SMALL | SUB-776 | Rule startAssessmentSession | Calls startAssessmentSession (packages/domain/src/assessment.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/assessment.ts (startAssessmentSession) | RULE-045 |
| SUB-777 | SUB | MIN-197 | Persistence | Durable: writes go through the PostgreSQL store; store calls challenges.saveSession. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| SUB-778 | SUB | MIN-197 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| SML-591 | SMALL | SUB-778 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| NANO-1140 | NANO | SML-591 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| SML-592 | SMALL | SUB-778 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/start-session) |  |
| NANO-1141 | NANO | SML-592 | NOT_FOUND 404: Candidate profile required before starting assessment. | Throws DomainError(NOT_FOUND) "Candidate profile required before starting assessment." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-102 |
| NANO-1142 | NANO | SML-592 | NOT_FOUND 404: Challenge with ID ${challengeId} not found. | Throws DomainError(NOT_FOUND) "Challenge with ID ${challengeId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-103 |

### FEAT-056 api/challenges/submit

api/challenges/submit

```mermaid
mindmap
  root((api/challenges/submit))
    MIN_198[MIN-198 Submit challenges/:id/submit]
      SUB_779[SUB-779 Access control]
        NANO_1143[NANO-1143 Requires a signed-in session]
      SUB_780[SUB-780 Request validation]
        SML_593[SML-593 SubmitChallengeSolutionInputSchema]
          TNY_232[TNY-232 Field sessionId]
            NANO_2798[NANO-2798 sessionId: optional]
          TNY_233[TNY-233 Field language]
            NANO_1146[NANO-1146 language: one of: typescript, javascript, python, r...]
          TNY_234[TNY-234 Field code]
            NANO_1147[NANO-1147 code: minimum 1 characters]
            NANO_1148[NANO-1148 code: maximum 50000 characters]
      SUB_781[SUB-781 Business rules]
        SML_594[SML-594 Rule evaluateChallengeSubmission]
      SUB_782[SUB-782 Persistence]
        SML_596[SML-596 Writes evidence]
        SML_597[SML-597 Writes evidence_skills]
      SUB_783[SUB-783 Background work]
        SML_598[SML-598 Enqueue evidence.propagate - PARTIAL]
      SUB_784[SUB-784 Responses]
        SML_599[SML-599 Success responses]
          NANO_1149[NANO-1149 HTTP 200]
        SML_600[SML-600 Failure branches]
          NANO_1150[NANO-1150 NOT_FOUND 404: Candidate profile required.]
          NANO_1151[NANO-1151 NOT_FOUND 404: Challenge with ID challengeId not fo...]
          NANO_1152[NANO-1152 NOT_FOUND 404: Assessment session not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-056 | MAJOR | MOD-068 | api/challenges/submit |  | IMPLEMENTED |  | apps/api/src/challenge-routes.ts |  |
| MIN-198 | MINOR | FEAT-056 | Submit challenges/:id/submit | POST /api/v1/challenges/:id/submit for any signed-in session; validates SubmitChallengeSolutionInputSchema; calls evaluateChallengeSubmission; durable (PostgreSQL); writes evidence, evidence_skills; responds 200; 3 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) | API-095, TEST-095, TEST-124, TEST-170, TEST-176, TEST-245 |
| SUB-779 | SUB | MIN-198 | Access control | Who may call POST /api/v1/challenges/:id/submit: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| NANO-1143 | NANO | SUB-779 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) | ROLE-001 |
| SUB-780 | SUB | MIN-198 | Request validation | The request is parsed with SubmitChallengeSolutionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-593 | SMALL | SUB-780 | SubmitChallengeSolutionInputSchema | SubmitChallengeSolutionInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema) | SCH-021 |
| TNY-232 | TINY | SML-593 | Field sessionId | sessionId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.sessionId) |  |
| NANO-2798 | NANO | TNY-232 | sessionId: optional | sessionId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.sessionId) |  |
| TNY-233 | TINY | SML-593 | Field language | language (enum, required): one of: typescript, javascript, python, rust, go | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.language) |  |
| NANO-1146 | NANO | TNY-233 | language: one of: typescript, javascript, python, rust, go | language one of: typescript, javascript, python, rust, go. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.language) |  |
| TNY-234 | TINY | SML-593 | Field code | code (string, required): minimum 1 characters; maximum 50000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.code) |  |
| NANO-1147 | NANO | TNY-234 | code: minimum 1 characters | code minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.code) |  |
| NANO-1148 | NANO | TNY-234 | code: maximum 50000 characters | code maximum 50000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitChallengeSolutionInputSchema.code) |  |
| SUB-781 | SUB | MIN-198 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-594 | SMALL | SUB-781 | Rule evaluateChallengeSubmission | Calls evaluateChallengeSubmission (packages/domain/src/assessment.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/assessment.ts (evaluateChallengeSubmission) | RULE-046 |
| SUB-782 | SUB | MIN-198 | Persistence | Durable: writes go through the PostgreSQL store; store calls challenges.recordSubmission. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-596 | SMALL | SUB-782 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-597 | SMALL | SUB-782 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-783 | SUB | MIN-198 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-598 | SMALL | SUB-783 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SUB-784 | SUB | MIN-198 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-599 | SMALL | SUB-784 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| NANO-1149 | NANO | SML-599 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| SML-600 | SMALL | SUB-784 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts (POST /api/v1/challenges/:id/submit) |  |
| NANO-1150 | NANO | SML-600 | NOT_FOUND 404: Candidate profile required. | Throws DomainError(NOT_FOUND) "Candidate profile required." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-104 |
| NANO-1151 | NANO | SML-600 | NOT_FOUND 404: Challenge with ID ${challengeId} not found. | Throws DomainError(NOT_FOUND) "Challenge with ID ${challengeId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-103 |
| NANO-1152 | NANO | SML-600 | NOT_FOUND 404: Assessment session not found. | Throws DomainError(NOT_FOUND) "Assessment session not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/challenge-routes.ts | ERR-105 |


## api/connections (MOD-079)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/connections in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 6, SUB 28, SMALL 22, TINY 3, NANO 20. **Status:** IMPLEMENTED 80, PARTIALLY_IMPLEMENTED 5. **Verification:** PATH_LEVEL 63, UNKNOWN 5, VERIFIED 11.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-002 no first-party web caller found; MIN-049 no first-party web caller found; MIN-200 no first-party web caller found.

**Called from (web screens and components):** FEAT-173 Screen /network

### Module map (to minor features)

```mermaid
mindmap
  root((api/connections))
    FEAT_085[FEAT-085 api/connections]
      MIN_002[MIN-002 Delete connections/:id]
      MIN_048[MIN-048 Read connections]
    FEAT_084[FEAT-084 api/connections/request]
      MIN_201[MIN-201 Submit connections/request]
    FEAT_087[FEAT-087 api/connections/respond]
      MIN_199[MIN-199 Submit connections/:id/respond]
    FEAT_086[FEAT-086 api/connections/status]
      MIN_049[MIN-049 Read connections/status/:targetUserId]
    FEAT_088[FEAT-088 api/connections/withdraw]
      MIN_200[MIN-200 Submit connections/:id/withdraw]
```

### FEAT-085 api/connections

api/connections

```mermaid
mindmap
  root((api/connections))
    MIN_002[MIN-002 Delete connections/:id]
      SUB_004[SUB-004 Access control]
        NANO_005[NANO-005 Requires a signed-in session]
      SUB_005[SUB-005 Persistence]
      SUB_006[SUB-006 Background work]
        SML_004[SML-004 Enqueue connection.removed - PARTIAL]
      SUB_007[SUB-007 Responses]
        SML_005[SML-005 Success responses]
          NANO_006[NANO-006 HTTP 200]
        SML_006[SML-006 Failure branches]
          NANO_007[NANO-007 NOT_FOUND 404: Connection with ID id not found.]
          NANO_008[NANO-008 FORBIDDEN 403: Access denied to connection.]
    MIN_048[MIN-048 Read connections]
      SUB_174[SUB-174 Access control]
        NANO_190[NANO-190 Requires a signed-in session]
      SUB_175[SUB-175 Persistence]
      SUB_176[SUB-176 Responses]
        SML_112[SML-112 Success responses]
          NANO_191[NANO-191 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-085 | MAJOR | MOD-079 | api/connections |  | IMPLEMENTED |  | apps/api/src/connection-routes.ts |  |
| MIN-002 | MINOR | FEAT-085 | Delete connections/:id | DELETE /api/v1/connections/:id for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) | API-139, TEST-115, TEST-225 |
| SUB-004 | SUB | MIN-002 | Access control | Who may call DELETE /api/v1/connections/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| NANO-005 | NANO | SUB-004 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) | ROLE-001 |
| SUB-005 | SUB | MIN-002 | Persistence | Durable: writes go through the PostgreSQL store; store calls connections.remove. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| SUB-006 | SUB | MIN-002 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| SML-004 | SMALL | SUB-006 | Enqueue connection.removed | Dispatches job:connection.removed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-015 |
| SUB-007 | SUB | MIN-002 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| SML-005 | SMALL | SUB-007 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| NANO-006 | NANO | SML-005 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| SML-006 | SMALL | SUB-007 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (DELETE /api/v1/connections/:id) |  |
| NANO-007 | NANO | SML-006 | NOT_FOUND 404: Connection with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Connection with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts | ERR-141 |
| NANO-008 | NANO | SML-006 | FORBIDDEN 403: Access denied to connection. | Throws DomainError(FORBIDDEN) "Access denied to connection." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts | ERR-142 |
| MIN-048 | MINOR | FEAT-085 | Read connections | GET /api/v1/connections for any signed-in session; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (GET /api/v1/connections) | API-135, TEST-101, TEST-115, TEST-225, TEST-289 |
| SUB-174 | SUB | MIN-048 | Access control | Who may call GET /api/v1/connections: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) |  |
| NANO-190 | NANO | SUB-174 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) | ROLE-001 |
| SUB-175 | SUB | MIN-048 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) |  |
| SUB-176 | SUB | MIN-048 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) |  |
| SML-112 | SMALL | SUB-176 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) |  |
| NANO-191 | NANO | SML-112 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections) |  |

### FEAT-084 api/connections/request

api/connections/request

```mermaid
mindmap
  root((api/connections/request))
    MIN_201[MIN-201 Submit connections/request]
      SUB_796[SUB-796 Access control]
        NANO_1160[NANO-1160 Requires a signed-in session]
      SUB_797[SUB-797 Request validation]
        SML_612[SML-612 RequestConnectionInputSchema]
          TNY_236[TNY-236 Field recipientId]
          TNY_237[TNY-237 Field note]
            NANO_1162[NANO-1162 note: maximum 500 characters]
            NANO_1163[NANO-1163 note: optional]
      SUB_798[SUB-798 Business rules]
        SML_613[SML-613 Rule requestConnection]
      SUB_799[SUB-799 Persistence]
      SUB_800[SUB-800 Background work]
        SML_614[SML-614 Enqueue connection.requested - PARTIAL]
      SUB_801[SUB-801 Responses]
        SML_615[SML-615 Success responses]
          NANO_1164[NANO-1164 HTTP 201]
        SML_616[SML-616 Failure branches]
          NANO_1165[NANO-1165 NOT_FOUND 404: Recipient user not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-084 | MAJOR | MOD-079 | api/connections/request |  | IMPLEMENTED |  | apps/api/src/connection-routes.ts |  |
| MIN-201 | MINOR | FEAT-084 | Submit connections/request | POST /api/v1/connections/request for any signed-in session; validates RequestConnectionInputSchema; calls requestConnection; durable (PostgreSQL); responds 201; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) | API-134, TEST-096, TEST-101, TEST-105, TEST-113, TEST-115 ... |
| SUB-796 | SUB | MIN-201 | Access control | Who may call POST /api/v1/connections/request: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| NANO-1160 | NANO | SUB-796 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) | ROLE-001 |
| SUB-797 | SUB | MIN-201 | Request validation | The request is parsed with RequestConnectionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SML-612 | SMALL | SUB-797 | RequestConnectionInputSchema | RequestConnectionInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestConnectionInputSchema) | SCH-039 |
| TNY-236 | TINY | SML-612 | Field recipientId | recipientId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestConnectionInputSchema.recipientId) |  |
| TNY-237 | TINY | SML-612 | Field note | note (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestConnectionInputSchema.note) |  |
| NANO-1162 | NANO | TNY-237 | note: maximum 500 characters | note maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestConnectionInputSchema.note) |  |
| NANO-1163 | NANO | TNY-237 | note: optional | note optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestConnectionInputSchema.note) |  |
| SUB-798 | SUB | MIN-201 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SML-613 | SMALL | SUB-798 | Rule requestConnection | Calls requestConnection (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (requestConnection) | RULE-154 |
| SUB-799 | SUB | MIN-201 | Persistence | Durable: writes go through the PostgreSQL store; store calls connections.insert. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SUB-800 | SUB | MIN-201 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SML-614 | SMALL | SUB-800 | Enqueue connection.requested | Dispatches job:connection.requested; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-017 |
| SUB-801 | SUB | MIN-201 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SML-615 | SMALL | SUB-801 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| NANO-1164 | NANO | SML-615 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| SML-616 | SMALL | SUB-801 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/request) |  |
| NANO-1165 | NANO | SML-616 | NOT_FOUND 404: Recipient user not found. | Throws DomainError(NOT_FOUND) "Recipient user not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts | ERR-139 |

### FEAT-087 api/connections/respond

api/connections/respond

```mermaid
mindmap
  root((api/connections/respond))
    MIN_199[MIN-199 Submit connections/:id/respond]
      SUB_785[SUB-785 Access control]
        NANO_1153[NANO-1153 Requires a signed-in session]
      SUB_786[SUB-786 Request validation]
        SML_601[SML-601 RespondConnectionInputSchema]
          TNY_235[TNY-235 Field action]
            NANO_1154[NANO-1154 action: one of: accept, reject]
      SUB_787[SUB-787 Business rules]
        SML_602[SML-602 Rule acceptConnection]
        SML_603[SML-603 Rule rejectConnection]
      SUB_788[SUB-788 Persistence]
      SUB_789[SUB-789 Background work]
        SML_604[SML-604 Enqueue connection.accepted - PARTIAL]
        SML_605[SML-605 Enqueue connection.rejected - PARTIAL]
      SUB_790[SUB-790 Responses]
        SML_606[SML-606 Success responses]
          NANO_1155[NANO-1155 HTTP 200]
        SML_607[SML-607 Failure branches]
          NANO_1156[NANO-1156 NOT_FOUND 404: Connection request with ID id not fo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-087 | MAJOR | MOD-079 | api/connections/respond |  | IMPLEMENTED |  | apps/api/src/connection-routes.ts |  |
| MIN-199 | MINOR | FEAT-087 | Submit connections/:id/respond | POST /api/v1/connections/:id/respond for any signed-in session; validates RespondConnectionInputSchema; calls acceptConnection, rejectConnection; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) | API-137, TEST-096, TEST-101, TEST-105, TEST-113, TEST-115 ... |
| SUB-785 | SUB | MIN-199 | Access control | Who may call POST /api/v1/connections/:id/respond: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| NANO-1153 | NANO | SUB-785 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) | ROLE-001 |
| SUB-786 | SUB | MIN-199 | Request validation | The request is parsed with RespondConnectionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SML-601 | SMALL | SUB-786 | RespondConnectionInputSchema | RespondConnectionInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondConnectionInputSchema) | SCH-040 |
| TNY-235 | TINY | SML-601 | Field action | action (enum, required): one of: accept, reject | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondConnectionInputSchema.action) |  |
| NANO-1154 | NANO | TNY-235 | action: one of: accept, reject | action one of: accept, reject. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondConnectionInputSchema.action) |  |
| SUB-787 | SUB | MIN-199 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SML-602 | SMALL | SUB-787 | Rule acceptConnection | Calls acceptConnection (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (acceptConnection) | RULE-155 |
| SML-603 | SMALL | SUB-787 | Rule rejectConnection | Calls rejectConnection (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (rejectConnection) | RULE-156 |
| SUB-788 | SUB | MIN-199 | Persistence | Durable: writes go through the PostgreSQL store; store calls connections.update. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SUB-789 | SUB | MIN-199 | Background work | Enqueues 2 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SML-604 | SMALL | SUB-789 | Enqueue connection.accepted | Dispatches job:connection.accepted; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-014 |
| SML-605 | SMALL | SUB-789 | Enqueue connection.rejected | Dispatches job:connection.rejected; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-016 |
| SUB-790 | SUB | MIN-199 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SML-606 | SMALL | SUB-790 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| NANO-1155 | NANO | SML-606 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| SML-607 | SMALL | SUB-790 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/respond) |  |
| NANO-1156 | NANO | SML-607 | NOT_FOUND 404: Connection request with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Connection request with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts | ERR-140 |

### FEAT-086 api/connections/status

api/connections/status

```mermaid
mindmap
  root((api/connections/status))
    MIN_049[MIN-049 Read connections/status/:targetUserId]
      SUB_177[SUB-177 Access control]
        NANO_192[NANO-192 Requires a signed-in session]
      SUB_178[SUB-178 Business rules]
        SML_113[SML-113 Rule getConnectionBetween]
      SUB_179[SUB-179 Persistence]
      SUB_180[SUB-180 Responses]
        SML_114[SML-114 Success responses]
          NANO_193[NANO-193 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-086 | MAJOR | MOD-079 | api/connections/status |  | IMPLEMENTED |  | apps/api/src/connection-routes.ts |  |
| MIN-049 | MINOR | FEAT-086 | Read connections/status/:targetUserId | GET /api/v1/connections/status/:targetUserId for any signed-in session; calls getConnectionBetween; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) | API-136, TEST-115, TEST-206, TEST-225 |
| SUB-177 | SUB | MIN-049 | Access control | Who may call GET /api/v1/connections/status/:targetUserId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |
| NANO-192 | NANO | SUB-177 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) | ROLE-001 |
| SUB-178 | SUB | MIN-049 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |
| SML-113 | SMALL | SUB-178 | Rule getConnectionBetween | Calls getConnectionBetween (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (getConnectionBetween) | RULE-159 |
| SUB-179 | SUB | MIN-049 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |
| SUB-180 | SUB | MIN-049 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |
| SML-114 | SMALL | SUB-180 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |
| NANO-193 | NANO | SML-114 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (GET /api/v1/connections/status/:targetUserId) |  |

### FEAT-088 api/connections/withdraw

api/connections/withdraw

```mermaid
mindmap
  root((api/connections/withdraw))
    MIN_200[MIN-200 Submit connections/:id/withdraw]
      SUB_791[SUB-791 Access control]
        NANO_1157[NANO-1157 Requires a signed-in session]
      SUB_792[SUB-792 Business rules]
        SML_608[SML-608 Rule withdrawConnection]
      SUB_793[SUB-793 Persistence]
      SUB_794[SUB-794 Background work]
        SML_609[SML-609 Enqueue connection.withdrawn - PARTIAL]
      SUB_795[SUB-795 Responses]
        SML_610[SML-610 Success responses]
          NANO_1158[NANO-1158 HTTP 200]
        SML_611[SML-611 Failure branches]
          NANO_1159[NANO-1159 NOT_FOUND 404: Connection request with ID id not fo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-088 | MAJOR | MOD-079 | api/connections/withdraw |  | IMPLEMENTED |  | apps/api/src/connection-routes.ts |  |
| MIN-200 | MINOR | FEAT-088 | Submit connections/:id/withdraw | POST /api/v1/connections/:id/withdraw for any signed-in session; calls withdrawConnection; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) | API-138, TEST-115 |
| SUB-791 | SUB | MIN-200 | Access control | Who may call POST /api/v1/connections/:id/withdraw: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| NANO-1157 | NANO | SUB-791 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) | ROLE-001 |
| SUB-792 | SUB | MIN-200 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| SML-608 | SMALL | SUB-792 | Rule withdrawConnection | Calls withdrawConnection (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (withdrawConnection) | RULE-157 |
| SUB-793 | SUB | MIN-200 | Persistence | Durable: writes go through the PostgreSQL store; store calls connections.update. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| SUB-794 | SUB | MIN-200 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| SML-609 | SMALL | SUB-794 | Enqueue connection.withdrawn | Dispatches job:connection.withdrawn; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-018 |
| SUB-795 | SUB | MIN-200 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| SML-610 | SMALL | SUB-795 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| NANO-1158 | NANO | SML-610 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| SML-611 | SMALL | SUB-795 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts (POST /api/v1/connections/:id/withdraw) |  |
| NANO-1159 | NANO | SML-611 | NOT_FOUND 404: Connection request with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Connection request with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/connection-routes.ts | ERR-140 |


## api/courses (MOD-071)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/courses in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 7, SUB 28, SMALL 20, TINY 15, NANO 65. **Status:** IMPLEMENTED 141. **Verification:** PATH_LEVEL 124, VERIFIED 11.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-202 no first-party web caller found; MIN-204 no first-party web caller found; MIN-205 no first-party web caller found.

**Called from (web screens and components):** FEAT-168 Screen /learning, FEAT-169 Screen /learning/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/courses))
    FEAT_059[FEAT-059 api/courses]
      MIN_050[MIN-050 Read courses]
      MIN_051[MIN-051 Read courses/:id]
      MIN_202[MIN-202 Submit courses]
    FEAT_063[FEAT-063 api/courses/enroll]
      MIN_203[MIN-203 Submit courses/:id/enroll]
    FEAT_060[FEAT-060 api/courses/modules]
      MIN_204[MIN-204 Submit courses/:id/modules]
    FEAT_064[FEAT-064 api/courses/progress]
      MIN_052[MIN-052 Read courses/:id/progress]
    FEAT_062[FEAT-062 api/courses/publish]
      MIN_205[MIN-205 Submit courses/:id/publish]
```

### FEAT-059 api/courses

api/courses

```mermaid
mindmap
  root((api/courses))
    MIN_050[MIN-050 Read courses]
      SUB_181[SUB-181 Access control]
        NANO_194[NANO-194 Open to anonymous callers]
      SUB_182[SUB-182 Persistence]
      SUB_183[SUB-183 Responses]
        SML_115[SML-115 Success responses]
          NANO_195[NANO-195 HTTP 200]
    MIN_051[MIN-051 Read courses/:id]
      SUB_184[SUB-184 Access control]
        NANO_196[NANO-196 Requires a signed-in session]
      SUB_1288[SUB-1288 Business rules]
        SML_1091[SML-1091 Rule isPlatformAdmin]
      SUB_185[SUB-185 Persistence]
      SUB_186[SUB-186 Responses]
        SML_116[SML-116 Success responses]
          NANO_198[NANO-198 HTTP 200]
        SML_117[SML-117 Failure branches]
          NANO_199[NANO-199 NOT_FOUND 404: Course with ID or slug id not found.]
          NANO_200[NANO-200 NOT_FOUND 404: Course with ID or slug id not found.]
    MIN_202[MIN-202 Submit courses]
      SUB_802[SUB-802 Access control]
        NANO_1166[NANO-1166 Requires a signed-in session]
      SUB_803[SUB-803 Request validation]
        SML_617[SML-617 CreateCourseInputSchema]
          TNY_238[TNY-238 Field title]
            NANO_1167[NANO-1167 title: minimum 3 characters]
            NANO_1168[NANO-1168 title: maximum 200 characters]
          TNY_239[TNY-239 Field slug]
            NANO_1169[NANO-1169 slug: minimum 2 characters]
            NANO_1170[NANO-1170 slug: maximum 100 characters]
            NANO_1171[NANO-1171 slug: must match pattern / a-z0-9- + /]
          TNY_240[TNY-240 Field description]
            NANO_1172[NANO-1172 description: minimum 10 characters]
            NANO_1173[NANO-1173 description: maximum 5000 characters]
          TNY_241[TNY-241 Field level]
            NANO_1174[NANO-1174 level: one of: beginner, intermediate, advanced]
            NANO_1175[NANO-1175 level: default beginner]
          TNY_242[TNY-242 Field estimatedDurationMinutes]
            NANO_1176[NANO-1176 estimatedDurationMinutes: must be an integer]
            NANO_1177[NANO-1177 estimatedDurationMinutes: minimum 10]
            NANO_1178[NANO-1178 estimatedDurationMinutes: maximum 10000]
            NANO_1179[NANO-1179 estimatedDurationMinutes: default 60]
          TNY_243[TNY-243 Field passingScorePercent]
            NANO_1180[NANO-1180 passingScorePercent: must be an integer]
            NANO_1181[NANO-1181 passingScorePercent: minimum 1]
            NANO_1182[NANO-1182 passingScorePercent: maximum 100]
            NANO_1183[NANO-1183 passingScorePercent: default 70]
          TNY_244[TNY-244 Field xpReward]
            NANO_1184[NANO-1184 xpReward: must be an integer]
            NANO_1185[NANO-1185 xpReward: minimum 0]
            NANO_1186[NANO-1186 xpReward: maximum 200]
            NANO_1187[NANO-1187 xpReward: default 50]
          TNY_245[TNY-245 Field skillIds]
            NANO_1188[NANO-1188 skillIds: list of guid]
            NANO_1189[NANO-1189 skillIds: optional]
      SUB_804[SUB-804 Persistence]
      SUB_805[SUB-805 Responses]
        SML_618[SML-618 Success responses]
          NANO_1190[NANO-1190 HTTP 201]
        SML_619[SML-619 Failure branches]
          NANO_1191[NANO-1191 FORBIDDEN 403: Only instructors, course authors and...]
          NANO_1192[NANO-1192 NOT_FOUND 404: Profile not found. Please create a p...]
          NANO_1193[NANO-1193 CONFLICT 409: Course with slug input.slug already e...]
          NANO_2624[NANO-2624 NOT_FOUND 404: Canonical skill skillId does not exi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-059 | MAJOR | MOD-071 | api/courses |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-050 | MINOR | FEAT-059 | Read courses | LMS Endpoints (F-07) GET /api/v1/courses for anyone (public); durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/courses) | API-098, TEST-111, TEST-145, TEST-170, TEST-175, TEST-248 ... |
| SUB-181 | SUB | MIN-050 | Access control | Who may call GET /api/v1/courses: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) |  |
| NANO-194 | NANO | SUB-181 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) | ROLE-001 |
| SUB-182 | SUB | MIN-050 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) |  |
| SUB-183 | SUB | MIN-050 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) |  |
| SML-115 | SMALL | SUB-183 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) |  |
| NANO-195 | NANO | SML-115 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses) |  |
| MIN-051 | MINOR | FEAT-059 | Read courses/:id | GET /api/v1/courses/:id for any signed-in session; calls isPlatformAdmin; durable (PostgreSQL); responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/courses/:id) | API-100, TEST-055, TEST-094, TEST-105, TEST-110, TEST-111 ... |
| SUB-184 | SUB | MIN-051 | Access control | Who may call GET /api/v1/courses/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| NANO-196 | NANO | SUB-184 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) | ROLE-001 |
| SUB-1288 | SUB | MIN-051 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| SML-1091 | SMALL | SUB-1288 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-185 | SUB | MIN-051 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| SUB-186 | SUB | MIN-051 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| SML-116 | SMALL | SUB-186 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| NANO-198 | NANO | SML-116 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| SML-117 | SMALL | SUB-186 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id) |  |
| NANO-199 | NANO | SML-117 | NOT_FOUND 404: Course with ID or slug "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID or slug "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-109 |
| NANO-200 | NANO | SML-117 | NOT_FOUND 404: Course with ID or slug "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID or slug "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-109 |
| MIN-202 | MINOR | FEAT-059 | Submit courses | POST /api/v1/courses for any signed-in session; validates CreateCourseInputSchema; durable (PostgreSQL); responds 201; 4 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/courses) | API-099, TEST-111, TEST-248 |
| SUB-802 | SUB | MIN-202 | Access control | Who may call POST /api/v1/courses: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| NANO-1166 | NANO | SUB-802 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) | ROLE-001 |
| SUB-803 | SUB | MIN-202 | Request validation | The request is parsed with CreateCourseInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| SML-617 | SMALL | SUB-803 | CreateCourseInputSchema | CreateCourseInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema) | SCH-023 |
| TNY-238 | TINY | SML-617 | Field title | title (string, required): minimum 3 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.title) |  |
| NANO-1167 | NANO | TNY-238 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.title) |  |
| NANO-1168 | NANO | TNY-238 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.title) |  |
| TNY-239 | TINY | SML-617 | Field slug | slug (string, required): minimum 2 characters; maximum 100 characters; must match pattern /^[a-z0-9-]+$/ | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.slug) |  |
| NANO-1169 | NANO | TNY-239 | slug: minimum 2 characters | slug minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.slug) |  |
| NANO-1170 | NANO | TNY-239 | slug: maximum 100 characters | slug maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.slug) |  |
| NANO-1171 | NANO | TNY-239 | slug: must match pattern /^[a-z0-9-]+$/ | slug must match pattern /^[a-z0-9-]+$/; message "Slug must be lowercase alphanumeric with hyphens". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.slug) |  |
| TNY-240 | TINY | SML-617 | Field description | description (string, required): minimum 10 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.description) |  |
| NANO-1172 | NANO | TNY-240 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.description) |  |
| NANO-1173 | NANO | TNY-240 | description: maximum 5000 characters | description maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.description) |  |
| TNY-241 | TINY | SML-617 | Field level | level (enum, optional): one of: beginner, intermediate, advanced; default 'beginner' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.level) |  |
| NANO-1174 | NANO | TNY-241 | level: one of: beginner, intermediate, advanced | level one of: beginner, intermediate, advanced. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.level) |  |
| NANO-1175 | NANO | TNY-241 | level: default 'beginner' | level default 'beginner'; message "beginner". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.level) |  |
| TNY-242 | TINY | SML-617 | Field estimatedDurationMinutes | estimatedDurationMinutes (number, optional): must be an integer; minimum 10; maximum 10000; default 60 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.estimatedDurationMinutes) |  |
| NANO-1176 | NANO | TNY-242 | estimatedDurationMinutes: must be an integer | estimatedDurationMinutes must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.estimatedDurationMinutes) |  |
| NANO-1177 | NANO | TNY-242 | estimatedDurationMinutes: minimum 10 | estimatedDurationMinutes minimum 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.estimatedDurationMinutes) |  |
| NANO-1178 | NANO | TNY-242 | estimatedDurationMinutes: maximum 10000 | estimatedDurationMinutes maximum 10000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.estimatedDurationMinutes) |  |
| NANO-1179 | NANO | TNY-242 | estimatedDurationMinutes: default 60 | estimatedDurationMinutes default 60. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.estimatedDurationMinutes) |  |
| TNY-243 | TINY | SML-617 | Field passingScorePercent | passingScorePercent (number, optional): must be an integer; minimum 1; maximum 100; default 70 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.passingScorePercent) |  |
| NANO-1180 | NANO | TNY-243 | passingScorePercent: must be an integer | passingScorePercent must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.passingScorePercent) |  |
| NANO-1181 | NANO | TNY-243 | passingScorePercent: minimum 1 | passingScorePercent minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.passingScorePercent) |  |
| NANO-1182 | NANO | TNY-243 | passingScorePercent: maximum 100 | passingScorePercent maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.passingScorePercent) |  |
| NANO-1183 | NANO | TNY-243 | passingScorePercent: default 70 | passingScorePercent default 70. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.passingScorePercent) |  |
| TNY-244 | TINY | SML-617 | Field xpReward | xpReward (number, optional): must be an integer; minimum 0; maximum 200; default 50 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.xpReward) |  |
| NANO-1184 | NANO | TNY-244 | xpReward: must be an integer | xpReward must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.xpReward) |  |
| NANO-1185 | NANO | TNY-244 | xpReward: minimum 0 | xpReward minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.xpReward) |  |
| NANO-1186 | NANO | TNY-244 | xpReward: maximum 200 | xpReward maximum 200. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.xpReward) |  |
| NANO-1187 | NANO | TNY-244 | xpReward: default 50 | xpReward default 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.xpReward) |  |
| TNY-245 | TINY | SML-617 | Field skillIds | skillIds (array, optional): list of guid; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.skillIds) |  |
| NANO-1188 | NANO | TNY-245 | skillIds: list of guid | skillIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.skillIds) |  |
| NANO-1189 | NANO | TNY-245 | skillIds: optional | skillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseInputSchema.skillIds) |  |
| SUB-804 | SUB | MIN-202 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.saveCourse. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| SUB-805 | SUB | MIN-202 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| SML-618 | SMALL | SUB-805 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| NANO-1190 | NANO | SML-618 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| SML-619 | SMALL | SUB-805 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses) |  |
| NANO-1191 | NANO | SML-619 | FORBIDDEN 403: Only instructors, course authors and platform admins can create course | Throws DomainError(FORBIDDEN) "Only instructors, course authors and platform admins can create courses." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-106 |
| NANO-1192 | NANO | SML-619 | NOT_FOUND 404: Profile not found. Please create a profile first. | Throws DomainError(NOT_FOUND) "Profile not found. Please create a profile first." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-107 |
| NANO-1193 | NANO | SML-619 | CONFLICT 409: Course with slug "${input.slug}" already exists. | Throws DomainError(CONFLICT) "Course with slug "${input.slug}" already exists." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-108 |
| NANO-2624 | NANO | SML-619 | NOT_FOUND 404: Canonical skill ${skillId} does not exist (BR-144). | Throws DomainError(NOT_FOUND) "Canonical skill ${skillId} does not exist (BR-144)." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-019 |

### FEAT-063 api/courses/enroll

api/courses/enroll

```mermaid
mindmap
  root((api/courses/enroll))
    MIN_203[MIN-203 Submit courses/:id/enroll]
      SUB_806[SUB-806 Access control]
        NANO_1194[NANO-1194 Requires a signed-in session]
      SUB_807[SUB-807 Business rules]
        SML_620[SML-620 Rule enrollUserInCourse]
      SUB_808[SUB-808 Persistence]
      SUB_809[SUB-809 Responses]
        SML_621[SML-621 Success responses]
          NANO_1195[NANO-1195 HTTP 201]
        SML_622[SML-622 Failure branches]
          NANO_1196[NANO-1196 NOT_FOUND 404: Course with ID id not found.]
          NANO_1197[NANO-1197 NOT_FOUND 404: Profile not found. Please create a p...]
          NANO_1198[NANO-1198 FORBIDDEN 403: You cannot enrol in a course you teach.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-063 | MAJOR | MOD-071 | api/courses/enroll |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-203 | MINOR | FEAT-063 | Submit courses/:id/enroll | POST /api/v1/courses/:id/enroll for any signed-in session; calls enrollUserInCourse; durable (PostgreSQL); responds 201; 3 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) | API-104, TEST-094, TEST-105, TEST-110, TEST-111, TEST-126 ... |
| SUB-806 | SUB | MIN-203 | Access control | Who may call POST /api/v1/courses/:id/enroll: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| NANO-1194 | NANO | SUB-806 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) | ROLE-001 |
| SUB-807 | SUB | MIN-203 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| SML-620 | SMALL | SUB-807 | Rule enrollUserInCourse | Calls enrollUserInCourse (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (enrollUserInCourse) | RULE-134 |
| SUB-808 | SUB | MIN-203 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.saveEnrollment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| SUB-809 | SUB | MIN-203 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| SML-621 | SMALL | SUB-809 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| NANO-1195 | NANO | SML-621 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| SML-622 | SMALL | SUB-809 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/enroll) |  |
| NANO-1196 | NANO | SML-622 | NOT_FOUND 404: Course with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-110 |
| NANO-1197 | NANO | SML-622 | NOT_FOUND 404: Profile not found. Please create a profile first. | Throws DomainError(NOT_FOUND) "Profile not found. Please create a profile first." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-107 |
| NANO-1198 | NANO | SML-622 | FORBIDDEN 403: You cannot enrol in a course you teach. | Throws DomainError(FORBIDDEN) "You cannot enrol in a course you teach." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-119 |

### FEAT-060 api/courses/modules

api/courses/modules

```mermaid
mindmap
  root((api/courses/modules))
    MIN_204[MIN-204 Submit courses/:id/modules]
      SUB_810[SUB-810 Access control]
        NANO_1199[NANO-1199 Requires a signed-in session]
      SUB_811[SUB-811 Request validation]
        SML_623[SML-623 CreateCourseModuleInputSchema]
          TNY_246[TNY-246 Field title]
            NANO_1200[NANO-1200 title: minimum 2 characters]
            NANO_1201[NANO-1201 title: maximum 200 characters]
          TNY_247[TNY-247 Field description]
            NANO_1202[NANO-1202 description: maximum 1000 characters]
            NANO_1203[NANO-1203 description: optional]
          TNY_248[TNY-248 Field orderIndex]
            NANO_1204[NANO-1204 orderIndex: must be an integer]
            NANO_1205[NANO-1205 orderIndex: minimum 0]
      SUB_812[SUB-812 Persistence]
      SUB_813[SUB-813 Responses]
        SML_624[SML-624 Success responses]
          NANO_1206[NANO-1206 HTTP 201]
        SML_625[SML-625 Failure branches]
          NANO_1207[NANO-1207 NOT_FOUND 404: Course with ID id not found.]
          NANO_1208[NANO-1208 FORBIDDEN 403: Only the course instructor or platfo...]
          NANO_1209[NANO-1209 CONFLICT 409: Module with orderIndex input.orderInd...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-060 | MAJOR | MOD-071 | api/courses/modules |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-204 | MINOR | FEAT-060 | Submit courses/:id/modules | POST /api/v1/courses/:id/modules for any signed-in session; validates CreateCourseModuleInputSchema; durable (PostgreSQL); responds 201; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) | API-101, TEST-111 |
| SUB-810 | SUB | MIN-204 | Access control | Who may call POST /api/v1/courses/:id/modules: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| NANO-1199 | NANO | SUB-810 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) | ROLE-001 |
| SUB-811 | SUB | MIN-204 | Request validation | The request is parsed with CreateCourseModuleInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| SML-623 | SMALL | SUB-811 | CreateCourseModuleInputSchema | CreateCourseModuleInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema) | SCH-024 |
| TNY-246 | TINY | SML-623 | Field title | title (string, required): minimum 2 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.title) |  |
| NANO-1200 | NANO | TNY-246 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.title) |  |
| NANO-1201 | NANO | TNY-246 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.title) |  |
| TNY-247 | TINY | SML-623 | Field description | description (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.description) |  |
| NANO-1202 | NANO | TNY-247 | description: maximum 1000 characters | description maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.description) |  |
| NANO-1203 | NANO | TNY-247 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.description) |  |
| TNY-248 | TINY | SML-623 | Field orderIndex | orderIndex (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.orderIndex) |  |
| NANO-1204 | NANO | TNY-248 | orderIndex: must be an integer | orderIndex must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.orderIndex) |  |
| NANO-1205 | NANO | TNY-248 | orderIndex: minimum 0 | orderIndex minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateCourseModuleInputSchema.orderIndex) |  |
| SUB-812 | SUB | MIN-204 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.saveModule. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| SUB-813 | SUB | MIN-204 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| SML-624 | SMALL | SUB-813 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| NANO-1206 | NANO | SML-624 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| SML-625 | SMALL | SUB-813 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/modules) |  |
| NANO-1207 | NANO | SML-625 | NOT_FOUND 404: Course with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-110 |
| NANO-1208 | NANO | SML-625 | FORBIDDEN 403: Only the course instructor or platform admin can add modules. | Throws DomainError(FORBIDDEN) "Only the course instructor or platform admin can add modules." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-111 |
| NANO-1209 | NANO | SML-625 | CONFLICT 409: Module with orderIndex ${input.orderIndex} already exists in this cour | Throws DomainError(CONFLICT) "Module with orderIndex ${input.orderIndex} already exists in this course." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-112 |

### FEAT-064 api/courses/progress

api/courses/progress

```mermaid
mindmap
  root((api/courses/progress))
    MIN_052[MIN-052 Read courses/:id/progress]
      SUB_187[SUB-187 Access control]
        NANO_201[NANO-201 Requires a signed-in session]
      SUB_188[SUB-188 Request validation]
        SML_118[SML-118 CourseProgressResponseSchema]
          TNY_020[TNY-020 Field enrolled]
          TNY_021[TNY-021 Field completedLessonIds]
            NANO_202[NANO-202 completedLessonIds: list of string]
            NANO_203[NANO-203 completedLessonIds: optional]
          TNY_022[TNY-022 Field nextLessonId]
            NANO_204[NANO-204 nextLessonId: may be null]
            NANO_205[NANO-205 nextLessonId: optional]
          TNY_023[TNY-023 Field locked]
            NANO_206[NANO-206 locked: optional]
      SUB_189[SUB-189 Business rules]
        SML_119[SML-119 Rule computeCourseLockState]
      SUB_190[SUB-190 Persistence]
      SUB_191[SUB-191 Responses]
        SML_120[SML-120 Success responses]
          NANO_207[NANO-207 HTTP 200]
        SML_121[SML-121 Failure branches]
          NANO_208[NANO-208 NOT_FOUND 404: Course with ID id not found.]
          NANO_209[NANO-209 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-064 | MAJOR | MOD-071 | api/courses/progress |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-052 | MINOR | FEAT-064 | Read courses/:id/progress | GET /api/v1/courses/:id/progress for any signed-in session; validates CourseProgressResponseSchema; calls computeCourseLockState; durable (PostgreSQL); responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) | API-105, TEST-111, TEST-170, TEST-248 |
| SUB-187 | SUB | MIN-052 | Access control | Who may call GET /api/v1/courses/:id/progress: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| NANO-201 | NANO | SUB-187 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) | ROLE-001 |
| SUB-188 | SUB | MIN-052 | Request validation | The request is parsed with CourseProgressResponseSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| SML-118 | SMALL | SUB-188 | CourseProgressResponseSchema | CourseProgressResponseSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema) | SCH-026 |
| TNY-020 | TINY | SML-118 | Field enrolled | enrolled (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.enrolled) |  |
| TNY-021 | TINY | SML-118 | Field completedLessonIds | completedLessonIds (array, optional): list of string; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.completedLessonIds) |  |
| NANO-202 | NANO | TNY-021 | completedLessonIds: list of string | completedLessonIds list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.completedLessonIds) |  |
| NANO-203 | NANO | TNY-021 | completedLessonIds: optional | completedLessonIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.completedLessonIds) |  |
| TNY-022 | TINY | SML-118 | Field nextLessonId | nextLessonId (string, optional): may be null; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.nextLessonId) |  |
| NANO-204 | NANO | TNY-022 | nextLessonId: may be null | nextLessonId may be null. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.nextLessonId) |  |
| NANO-205 | NANO | TNY-022 | nextLessonId: optional | nextLessonId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.nextLessonId) |  |
| TNY-023 | TINY | SML-118 | Field locked | locked (record, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.locked) |  |
| NANO-206 | NANO | TNY-023 | locked: optional | locked optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CourseProgressResponseSchema.locked) |  |
| SUB-189 | SUB | MIN-052 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| SML-119 | SMALL | SUB-189 | Rule computeCourseLockState | Calls computeCourseLockState (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (computeCourseLockState) | RULE-137 |
| SUB-190 | SUB | MIN-052 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| SUB-191 | SUB | MIN-052 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| SML-120 | SMALL | SUB-191 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| NANO-207 | NANO | SML-120 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| SML-121 | SMALL | SUB-191 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/courses/:id/progress) |  |
| NANO-208 | NANO | SML-121 | NOT_FOUND 404: Course with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-110 |
| NANO-209 | NANO | SML-121 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |

### FEAT-062 api/courses/publish

api/courses/publish

```mermaid
mindmap
  root((api/courses/publish))
    MIN_205[MIN-205 Submit courses/:id/publish]
      SUB_814[SUB-814 Access control]
        NANO_1210[NANO-1210 Requires a signed-in session]
      SUB_815[SUB-815 Business rules]
        SML_626[SML-626 Rule validateCoursePublishReadiness]
      SUB_816[SUB-816 Persistence]
      SUB_817[SUB-817 Responses]
        SML_627[SML-627 Success responses]
          NANO_1211[NANO-1211 HTTP 200]
        SML_628[SML-628 Failure branches]
          NANO_1212[NANO-1212 NOT_FOUND 404: Course with ID id not found.]
          NANO_1213[NANO-1213 FORBIDDEN 403: Only the course instructor or platfo...]
          NANO_1214[NANO-1214 VALIDATION_FAILED 422: Course publish requirements...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-062 | MAJOR | MOD-071 | api/courses/publish |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-205 | MINOR | FEAT-062 | Submit courses/:id/publish | POST /api/v1/courses/:id/publish for any signed-in session; calls validateCoursePublishReadiness; durable (PostgreSQL); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) | API-103, TEST-111 |
| SUB-814 | SUB | MIN-205 | Access control | Who may call POST /api/v1/courses/:id/publish: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| NANO-1210 | NANO | SUB-814 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) | ROLE-001 |
| SUB-815 | SUB | MIN-205 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| SML-626 | SMALL | SUB-815 | Rule validateCoursePublishReadiness | Calls validateCoursePublishReadiness (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (validateCoursePublishReadiness) | RULE-133 |
| SUB-816 | SUB | MIN-205 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.saveCourse. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| SUB-817 | SUB | MIN-205 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| SML-627 | SMALL | SUB-817 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| NANO-1211 | NANO | SML-627 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| SML-628 | SMALL | SUB-817 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/courses/:id/publish) |  |
| NANO-1212 | NANO | SML-628 | NOT_FOUND 404: Course with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Course with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-110 |
| NANO-1213 | NANO | SML-628 | FORBIDDEN 403: Only the course instructor or platform admin can publish this course. | Throws DomainError(FORBIDDEN) "Only the course instructor or platform admin can publish this course." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-117 |
| NANO-1214 | NANO | SML-628 | VALIDATION_FAILED 422: Course publish requirements not met: ${readiness.errors.join('; ')} | Throws DomainError(VALIDATION_FAILED) "Course publish requirements not met: ${readiness.errors.join('; ')}" -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-118 |
