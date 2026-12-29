# API contracts and endpoint reference

> **Test input, not product documentation.** Automated tests read this file by its path. It predates the blueprint and has no authority; [SSOT.md](../../SSOT.md) says what is intended. Remove it when those tests no longer read it. Links to removed documents are shown as plain text.

Source cross-check: `431c425a`, 2026-10-23; error table, status codes, billing
retry rules and the endpoint index re-checked against `50d9861` plus the pass-2
fixes K-01…K-12, 2026-11-22; route ownership, the import rows, the 429 table and
the index table syntax re-checked against `466ba74`, 2026-11-30 (documentation
audit, gap register GAP-201). This document describes the checked-in HTTP
implementation; it is not a live API or production acceptance result.

## Contract ownership

- Routes: `buildApp` in [server.ts](../../apps/api/src/server.ts) keeps the
  remaining routes and registers one module per feature,
  `apps/api/src/*-routes.ts` (43 files on 2026-12-23, ADR-022). Billing routes are in
  [billing-routes.ts](../../apps/api/src/billing-routes.ts), and the ones that
  replace them when Stripe is on are in
  [billing-stripe.ts](../../apps/api/src/billing-stripe.ts). Parked routes
  ([parked.ts](../../apps/api/src/parked.ts)) answer 404 in deployed
  environments unless their flag is on.
- Request fields, defaults and bounds: [contracts](../../packages/contracts/src/index.ts).
- Business transitions: [domain modules](../../packages/domain/src/index.ts).
- Who may call a route: the Access column of the [index](#complete-static-endpoint-index). The rules behind it are in [org-roles.ts](../../packages/domain/src/org-roles.ts) and SECURITY.
- Persistence: database reference. A route header is not a whole-feature durability guarantee.

Some early targets are not built, or only in places: an OpenAPI 3.1 document, cursor
pagination everywhere, an idempotency key on every write, circuit breakers and
realtime. The old lists of planned service contracts are explained in
SSOT section 13.
A user's own AI key cannot be saved: `PATCH /settings` answers 400 to `byoAiKey` (ADR-056).

## Transport, validation and errors

The API is JSON over HTTP under `/api/v1`; `/health` is also available. There is
no generated OpenAPI document. Protected routes accept the httpOnly `ts_session`
cookie, which is what the web app uses, or `Authorization: Bearer <token>` from
other API clients; Bearer wins when both are sent. A write signed by the cookie also
needs `X-TalentSphere-CSRF: 1` and, when the browser sends `Origin`, an allowed origin
(ADR-019, `session-cookie.ts`). Tokens are TalentSphere HMAC sessions, not Supabase JWTs. `extractUser`
checks token validity and current account/session state; individual handlers
check roles and record ownership. Public reads and provider callbacks have their
own access rules. Never infer authorization from the URL or frontend guard.

The global handler in `server.ts` returns:

```json
{"error":{"code":"VALIDATION_FAILED","message":"The submitted payload failed schema validation.","request_id":"request-id","details":[{"path":"email","message":"Invalid email"}]}}
```

| Failure | HTTP | Implementation |
| --- | --- | --- |
| Zod payload or query parsing (including strict booleans such as `includeUnverified=maybe`) | 400 | `VALIDATION_FAILED`, field paths in `details` as `[{ path, message }]` |
| Malformed JSON or another Fastify/plugin client error | 400 / 415 | `REQUEST_FAILED`; message masked as "The request could not be completed." in deployed environments |
| Body over a route's `bodyLimit` | 413 | `REQUEST_FAILED` (same masking). Analytics ingest 64 KB, activity ingest 16 KB |
| Missing/invalid/expired/revoked session | 401 | `UNAUTHENTICATED` |
| Role, ownership, tenant, privacy or assessment AI denial; restricted account outside its allow-list | 403 | `FORBIDDEN` / `UNAUTHORIZED` / domain code |
| Missing record | 404 | `NOT_FOUND`. A private record of somebody else gives the same answer for résumés, files, message threads, portfolio projects, work-history entries and applications (GAP-228, GAP-291) |
| Conflicting state, unique key, repeated one-way action or guarded concurrent update | 409 | `CONFLICT` |
| Domain validation, policy or illegal transition | 422 | `VALIDATION_FAILED`, `INVALID_STATE_TRANSITION` or `POLICY_VIOLATION`; distinct from Zod's 400. A wrong re-entered password names the field in `details.field` |
| AI quota or payment requirement | 402 | `FREE_USER_AI_QUOTA_EXCEEDED` / `PAYMENT_REQUIRED` |
| Throttling by the rate-limit plugin (global, auth, per-route limits) | 429 | `RATE_LIMIT_EXCEEDED`, generic message; the plugin sets `Retry-After` |
| Throttling by a group budget (`HEAVY_ROUTE_BUDGETS`) | 429 | `RATE_LIMIT_EXCEEDED`, message with the wait time, and `Retry-After` |
| Any JSON body | — | Half of a broken character (a lone surrogate) is replaced by U+FFFD before the route reads it (GAP-340) |
| Throttling by a domain budget | 429 | `RATE_LIMIT_EXCEEDED` with a specific message; no `Retry-After`, no `details` |
| Disabled provider/service, unqueued email, unreachable payment provider | 503 | `SERVICE_UNAVAILABLE` |
| Unexpected error | 500 | `INTERNAL_SERVER_ERROR`; details masked in deployed environments |

A `DomainError` code missing from the handler's status map is answered with 400.

Every response gets `x-request-id`. A path that the router itself refuses (malformed encoding, 400; an over-long parameter, 414) is answered before any hook, so it has the envelope with `REQUEST_FAILED`, `x-request-id` and `nosniff`, and no other header of the API. `HEAD` is answered like `GET`, also on a parked route. A route whose data is lost on restart also sends `x-talentsphere-durability: ephemeral`. In maintenance mode most writes answer 503 `SERVICE_UNAVAILABLE` with `Retry-After: 300`; ARCHITECTURE §21 lists what keeps working.

The global limiter defaults to 300 requests
per minute per verified account, otherwise per client address. In every limit an IPv6 address counts by its /64 (`loginAddressKey`). `/health`,
`/api/v1/health` and `/ready` are exempt. Login/signup have stricter limits
(`AUTH_RATE_LIMIT_MAX_REQUESTS`, default 10 per 15 min per address and email for
sign-in, twice that per address for sign-up).
`TRUST_PROXY` controls address interpretation. Stripe webhooks still share global
throttling. See operations.

Limits that answer 429, besides the global limiter. "Window" is `RATE_LIMIT_WINDOW_MS`, one minute by default:

| Limit | Scope | Raised by |
| --- | --- | --- |
| Sign-in attempts | `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min per address + email | plugin |
| Failed sign-ins for one account, from any address | `AUTH_ACCOUNT_FAILURE_MAX` (default 50) per 15 min; unknown emails behave identically. Each attempt is counted before the password check, so parallel guesses count against each other; a success clears the window | domain |
| Erasure password checks | `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min per account | plugin |
| Sign-up | twice `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min per address | plugin |
| Password change (`POST /auth/password`) | `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min per account (per address without a session) | plugin |
| Password reset request | the sign-in limit, keyed separately per address + email | plugin |
| Password reset confirm | `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min per address | plugin |
| Password reset emails for one account | 3 per hour (ADR-019) | domain |
| Analytics ingest | 60 requests per minute per caller | plugin |
| Activity ingest | 60 requests per minute per account | plugin |
| Work-email codes | 1 per role per 60 s; 5 per account per hour; 10 per address per day | domain |
| Reference invitations | 10 per account per hour | domain |
| AI routes except `GET /ai/usage` | 20 per window per account | group |
| Warm-introduction paths and requests, together | 30 per window per account | group |
| Connection requests | 30 per window per account | group |
| Import routes | 20 per window per account | group |
| Search | 60 per window per account, or per address when signed out | group |
| Recruiter segmentation and discovery | 60 per window per account | group |
| Moderation scan | 30 per window per account | plugin |
| Moderation reports | 10 per window per account | plugin |
| Moderation reports still open | 25 per reporter | domain |
| Failed sign-ins from one address | Twice `AUTH_RATE_LIMIT_MAX_REQUESTS` per 15 min (GAP-007) | domain |
| Wrong work-email codes | 5 per code, then a new code is needed | domain |
| Salary reports | 5 per account per UTC day | domain |
| Endorsements | 5 per account per 7 days | domain |
| Warm-introduction requests | 10 per account per week | domain |
| Referral requests; referrals made | 3 per candidate per 30 days; 20 per referrer per quarter | domain |

The work-email and reference budgets are reserved when the request passes the
check, before anything is awaited, so parallel requests cannot all pass the same
check. A request that then fails (the record could not be saved or the email job
could not be queued, 503) gives its reservation back. Budgets are per API process.

## Readiness

`GET /ready` (no `/api/v1` prefix, no authentication, exempt from the limiter)
answers 200 `{"status":"ready"}` or 503 `{"status":"not_ready"}`. In PostgreSQL
mode it is a database round trip with a 2 s limit; concurrent calls share one
probe and its result is reused for 1 s. When the writer lease is lost, or a
write got no answer from the database, every request including `/ready` is
answered 503 before any handler runs. Memory mode is always ready. `/health` does no I/O and is liveness only.

Success bodies are handler-specific objects, not a universal `data` envelope.
`PaginationQuerySchema` is page/limit based, but is not universally used; do not
add `cursor` to arbitrary calls and expect pagination. Likewise, an idempotency
field is meaningful only where the handler actually consumes it.

## Representative requests and effects

All paths in this table have the `/api/v1` prefix. Exact optional fields and
limits live in the named schemas, avoiding a second drifting schema definition.

| Request | Input / success body | Rules and side effects |
| --- | --- | --- |
| `POST /auth/register` | `RegisterInputSchema`: email, password, fullName, dateOfBirth (`YYYY-MM-DD`), candidate/recruiter role. Under 16 answers 422 with `details.field` = `dateOfBirth`; the date is not stored (BR-272). Returns user and profile and sets the session cookie. The token is in the body only for a client that sends neither `Origin` nor the CSRF header (ADR-035) | Persists account/profile; arbitrary elevated roles cannot be self-registered. When deployed, a password known from a breach answers 422 with `details.field` (ADR-031); the same holds for a change and a reset |
| `POST /auth/login` | `LoginInputSchema`; user and profile, with the token under the same rule as registration | Password verification, decoy hash for unknown email, legacy-hash upgrade. 401 for a wrong email or password; 429 above either sign-in limit (see above) |
| `GET /auth/session` | Session; user/profile/memberships | Uses current account roles, status, revocation and issuance cutoff |
| `POST /auth/password` | `ChangePasswordInputSchema` | Verifies current password; advances session cutoff; ends unused reset links |
| `POST /auth/password-reset/request` | `PasswordResetRequestInputSchema`: email; 202 message | Same answer for every email; for a known account stores a hashed token and queues the reset email; at most 3 an hour per account (ADR-019). Deployed without email delivery it stores and queues nothing (GAP-004) |
| `POST /files?purpose=&name=` | `FileUploadQuerySchema`; body is the file with its Content-Type; 201 `{ file }` | Purpose rules in `packages/domain/src/files.ts`; type checked against the first bytes; scanned; 413 over 5 MB; 503 when deployed without a scanner (ADR-020) |
| `GET /files/:id/url` | 200 `{ url, expiresAt }` | Owner only (404 otherwise); link works for 5 minutes |
| `POST /auth/password-reset/confirm` | `PasswordResetConfirmInputSchema`: token, newPassword; 200 message | Claims the token once; refused after 30 minutes (422); sets the password, advances the session cutoff, clears the cookie, issues no session |
| `POST /evidence` | `CreateEvidenceInputSchema`; evidence | Uses caller's profile; validates all skill IDs before one transaction |
| `POST /evidence/:id/verify` | `VerifyEvidenceInputSchema`; evidence | Verification level requires corresponding authority; guarded state update |
| `POST /jobs/:id/apply` | `SubmitApplicationInputSchema`: optional coverLetter and attachedEvidenceIds; application | Evidence ownership, published job, one active application, database conflict handling |
| `POST /applications/:id/transition` | `TransitionApplicationInputSchema` | Party authorization and `ALLOWED_APPLICATION_TRANSITIONS`; persists before response |
| `POST /billing/checkout` | `{ "planTier": "candidate_pro", "billingCycle": "monthly", "idempotencyKey": "purchase-1" }`; 201 `{ "url": "..." }` | Server chooses Stripe price. 403 plan not for this role; 409 a paid subscription is already live; 503 price not configured, provider failure or billing not in `stripe` mode |
| `POST /billing/portal` | Session; 200 `{ "url": "..." }` | Requires a linked Stripe customer |
| `POST /billing/stripe-webhook` | Raw JSON plus `stripe-signature`; processing status | SDK signature verification, normalized events, atomic billing event/state storage |
| `POST /ai/career-assistant/chat` | `AIChatInputSchema`; conversationId, message, provenance | Assessment prohibition, prompt checks, quota from the stored subscription's entitlements (`aiQuotaForEntitlements`), heuristic response; memory state |
| `POST /ai/assistant/query` | `AIAssistantQueryInputSchema`; answer, disclaimer | Separate echo-style scaffold; assessment check but no chat quota/firewall |
| `POST /settings/erasure/execute` | Session and `ExecuteErasureInputSchema` `{ "currentPassword": "..." }`; 200 with `anonymizedHash` | Immediate multi-stage erasure; does not enforce the request grace period. Missing password 400; wrong password 422 with `details.field = "currentPassword"`; a concurrent erasure of the same account 409; over the per-account limit 429. Resuming an interrupted erasure needs no password; an already completed one answers 200 again |

For example, a signed-in client can submit a job application with a JSON body
`{"coverLetter":"I would like to apply."}` and `Content-Type: application/json`.
The job ID belongs in the route. A duplicate active application is a conflict,
not a second successful application. Tests: `tests/integration/jobs-applications.test.ts`.

## Billing modes and retry semantics

`disabled` is the default. `simulated` activates test subscriptions without taking
money and is refused in production. `stripe` registers the real adapter; missing
keys/webhook secret/catalog or duplicate configured price IDs fail configuration
checks. Outside Stripe mode, checkout/portal/Stripe callback routes return 503.
The generic `/billing/webhook` uses `x-talentsphere-signature`, a separate HMAC
format; it is not the Stripe callback.

Checkout scopes provider idempotency by account, plan, cycle and client key.
The web client reuses its key only when the previous attempt's outcome is
unknown (network failure or timeout); after any answered failure, or when the
plan or cycle changes, it sends a new key, so a retry cannot replay a failure
Stripe stored under the old key. A new key after an error can leave an extra,
unused Checkout Session open until it expires; one open session per user is an
owner decision. Stripe event IDs are recorded with state changes by
`BillingStore.applyEvent`. `customer.subscription.*` events apply the
subscription re-fetched from Stripe, not the event's snapshot, so same-second
events cannot undo a newer state; if Stripe cannot be reached the webhook
answers 503 before anything is recorded and Stripe redelivers. A second live
subscription for one user is logged at error level with both ids. Subscription
reconciliation handles event ordering and entitlement changes; invoice events
update invoice records. A full current-period refund only ends
access when its payment belongs to the active subscription. Partial, old-period
and unrelated refunds do not. Disputes and voided invoices remain unsupported.
A browser checkout-success redirect alone does not grant entitlements.

Two concurrent checkout sessions can still produce a superseded paid subscription;
its automatic resolution remains a policy gap. Event dispatch occurs after billing
commit, not in a transactional outbox. Tests use fake gateways unless explicitly
identified otherwise; live processing is unverified here.

## Status codes added or changed by SSOT-AMD and the pass-2 fixes

Paths have the `/api/v1` prefix. Each row names the requirement it comes from.

| Route | Status and code | When |
| --- | --- | --- |
| `POST /auth/login` | 429 `RATE_LIMIT_EXCEEDED` | Per-account failed sign-ins over `AUTH_ACCOUNT_FAILURE_MAX` in 15 min, from any address; same answer for unknown emails (AMD-04). Parallel attempts each count (K-05) |
| `GET /auth/session` | 200 | Also for suspended or banned accounts; their other non-allow-listed routes stay 403 (AMD-17) |
| `POST /settings/erasure/execute` | 400 / 422 / 409 / 429 | See the table above (AMD-01) |
| `POST /evidence/:id/dispute` | 409 `CONFLICT`; 422 `INVALID_STATE_TRANSITION` | Already disputed and awaiting review; the record is revoked (AMD-19) |
| `POST /evidence/:id/revoke` | 409 `CONFLICT` | Already revoked (AMD-19) |
| `PATCH /resumes/:id`, `DELETE /resumes/:id`, `DELETE /resumes/exports/:exportId`, `PATCH` and `DELETE /portfolio/projects/:id`, `POST /skills/freshness`, `POST /skills/:skillId/reverify` | 409 `CONFLICT` (`reason: concurrent_modification`) | Another write to the same record is in flight; reload and retry (GAP-212, `RecordWriteGuard`) |
| `POST /skills/freshness/refresh-all` | 200 `{ message, skipped, failed }` | `skipped` counts records left alone because a write to them was in flight, `failed` those that could not be saved; run it again to include them (GAP-212) |
| `POST /jobs/:id/apply` | 422 `INVALID_STATE_TRANSITION` | An attached evidence record is revoked or expired (AMD-19) |
| `GET /jobs` | 200 `{ jobs }` or `{ jobs, total, totalOpen }`; 400 `VALIDATION_FAILED` | Every option may be left out: `page`, `limit` (1 to 100; 20 when only `page` is given), `search` (title, place, company, description; 200 characters), `workMode`, `jobType`, `experienceLevel`. With an option the answer also counts the matching and the open jobs; without one it is the whole list, as before 2026-12-25 (GAP-357) |
| `GET /admin/users` | 200 `{ users, total }`; 400 `VALIDATION_FAILED` | `page` and `limit` as for `GET /jobs`, beside `search` and `status`. `total` counts every match, not the page (GAP-357) |
| `POST /jobs` | 200 `{ job, deduplicated: true }`; 400 `VALIDATION_FAILED` | 200: a retry with the `clientRequestId` of an earlier submission of the same account for the same company; without one every call creates a job (GAP-337). 400: only one end of the salary range (GAP-336) |
| `POST /jobs/:id/apply`, `PUT /jobs/:jobId/draft` | 404 `NOT_FOUND` | The job was never announced, or is archived and the person has no draft or application there (GAP-331). A paused or closed job answers 422 to an application |
| `PUT /jobs/:jobId/draft` | 409 `CONFLICT` | The body has a `revision` (`writer`, one open page; `number`, counting its edits) and a newer edit of the same writer is stored already. Without `revision` no order is checked (GAP-267) |
| `POST /applications/:id/transition` | 422 `VALIDATION_FAILED` | `applicationId` in the body is not the application in the address (GAP-308) |
| `POST /moderation/reports/:id/resolve` | 422 | The action would change nothing: it does not fit the kind of target, the account does not exist, or the job is missing or closed already. The report stays open (GAP-298) |
| `PUT /jobs/:jobId/draft` | 422 `INVALID_STATE_TRANSITION` | The candidate already has an active application to the job (not rejected, withdrawn or expired), so its draft is closed, also when no draft row exists yet (GAP-268). Once no application is open, the first save replaces the submitted draft with a new one at version 1, without the content already sent (ADR-051, GAP-300; the `PUT` handler in `application-draft-routes.ts`) |
| `POST /skills/freshness`, `POST /skills/:skillId/reverify` | 400 `VALIDATION_FAILED` | A verification source other than `self_attestation`. A client cannot set the verification date; registering a skill already held re-verifies it (`RegisterSkillFreshnessInputSchema`, `ReverifySkillInputSchema`, `skill-freshness-routes.ts`) |
| `POST /threads`, `POST /threads/:id/messages` | 403 `FORBIDDEN` | The recipient's message preference refuses the sender (`assertRecipientAcceptsMessages`). Not applied while an application between the two is open (not rejected, withdrawn or expired), to a retry of an already stored `clientMessageId`, or to opening an existing thread without a message. One message for every preference |
| `POST /threads`, `POST /threads/:id/messages` | 422 `POLICY_VIOLATION` | The other person deleted their account, so nobody would read the message (GAP-382). A retry of a stored message in the conversation is still answered; a retried `POST /threads` is not |
| `PATCH /admin/users/:id/roles` | 202 | The change would make somebody a platform admin: `pendingApproval: true`, and nothing changes until a second platform admin sends it within 24 hours (BR-068, GAP-375). A restart forgets the proposal |
| `PATCH /moderation/reports/:id/status`, `POST /moderation/reports/:id/resolve` | 403 `FORBIDDEN` | The moderator filed the report, or it is about them or their content; for a job, they may manage the hiring team's jobs (`assertNotOwnModerationCase`, `isModerationSubject`) |
| `POST /moderation/appeals/:id/review` | 403 `FORBIDDEN` | The same own-case rule; the reviewer is the appellant or resolved the report; or anyone but a `platform_admin` upholds an appeal against a ban (`assertMayDecideAppeal`) |
| `GET /moderation/reports/my`, `GET /moderation/reports/:id` | 200 | Whoever filed the report gets neither `resolvedBy`, the id of the moderator who decided, nor `resolutionNotes`. The person it is about finds the note under `aboutMe` (GAP-327) |
| `PATCH /admin/users/:id/status` | 202 `{ pendingApproval, message, user }`; 422 `INVALID_STATE_TRANSITION` | 202: the first platform admin asks to reactivate a banned (`deactivated`) account, and nothing changes until a different one sends the same request within 24 hours (BR-068). 422: the account was deleted by its owner |
| `GET /evidence/:id`, `GET /evidence/subject/:subjectId` | 200 / 403 / 404 unchanged | Callers other than the owner, `platform_admin`, `verification_staff` and `moderator` get the record without its internal metadata (K-03) |
| `POST /notifications/mark-read` | 422 `VALIDATION_FAILED` | Neither `"all": true` nor a non-empty `notificationIds` (e.g. `{}`) (AMD-20) |
| `PATCH /profile/me`, `PATCH /settings` with `profileVisibility` | 409 `CONFLICT` | Another write to the same profile is still running (GAP-323) |
| `POST /settings/export` | 200 | `data.notificationPreferences` holds the notification choices once the person has opened or changed them (GAP-380). `data.reportsFiled` holds the reports the caller filed, in the same form as `GET /moderation/reports/my` (`reportForReporter`): no `resolvedBy`, no `resolutionNotes`. Reports about the caller are not in it (GAP-233). `data.appealsWritten` holds the caller's own appeals without `reviewedBy` and `decisionNotes` (`appealForAppellant`) |
| `PATCH /settings` with `byoAiKey` | 400 | AI keys cannot be saved, and no response holds the field any more (ADR-056) |
| Any signed-in request | 409 `CONFLICT` | The account is being deleted at that moment (GAP-323) |
| `POST /notifications/mark-read`, `GET /threads/:id` | 200 | Two requests that mark the same notification read at once both succeed; before 2026-12-23 the second got 409 `CONFLICT` |
| `POST /connections/request` | 403 | The recipient's stored `allowConnectionRequests` is false (AMD-26). Reading it never creates the recipient's settings (K-11) |
| `GET /activity/users/:userId/score` | 403 / 404 | 403 when the profile is not visible to the caller (accepted connections can see `connections_only`, K-07) or the person hides activity and the caller is not owner, admin or moderator; 404 unknown user (AMD-05) |
| `POST /activity/events` | 413 / 422 / 429 | Body over 16 KB; metadata over the limits (30 keys, key over 64 characters, depth 4, 50 array items, 1,000-character strings, over 4 KB serialized) (AMD-11, K-06); over 60 per minute. `weight` and `occurredAt` are ignored (GAP-342) |
| `POST /salaries/reports` | 201 | `verificationType` is ignored: every report is self-reported (GAP-343) |
| `POST /interviews/assessments/:id/ai-feedback` | 503 | In staging and production, until an AI provider is connected (GAP-344) |
| `POST /analytics/events` | 413 / 422 / 429 | Body over 64 KB; metadata with over 30 keys, a key over 64 characters, depth over 4, over 4 KB after sanitising, a secret-looking key or a bearer-token value (longer strings and arrays are cut, not refused) (AMD-11, K-06); over 60 per minute |
| `POST /candidates/work-history/:id/verify-email` (no code) | 429 / 503 | 429 inside the 60 s cooldown for that role, or over 5 per account per hour or 10 per address per day (AMD-06). 503 if delivery is not configured in production/staging, or the email job could not be queued; in that case the new code is discarded, the budget is returned and an immediate retry is accepted (K-05) |
| `POST /candidates/work-history/:id/verify-email` | 409 `CONFLICT` | The address is a live referee on one of the candidate's roles (K-01) |
| `POST /candidates/work-history/:id/verify-email` (with or without a code) | 422 `VALIDATION_FAILED` | The email domain does not match the website of the organization carrying the role's company name. No such website, organizations of that name with different domains, or a `companyId` of another name: the role cannot be verified by email (`resolveEmployerDomain`, `assertCorporateEmailEligible`) |
| `POST /candidates/work-history/:id/references/request` | 409 `CONFLICT` | The referee is the candidate's account email or this role's work email, another of the candidate's own addresses, or already asked on this role and the request is still live (AMD-21, K-01). A request whose link expired, or a declined one, can be asked again (K-02) |
| `POST /candidates/work-history/:id/references/request` | 429 / 503 | Over 10 per account per hour (AMD-06). 503 if delivery is not configured or the invitation could not be queued; the stored request is removed and the budget is returned, so a retry is accepted (K-02, K-05) |
| `POST /alumni/affiliations/:id/verify` | 422 | The `email_domain` method while account emails are unverified. Creating an affiliation with a matching domain no longer auto-verifies it (stays `unverified`, 201) (AMD-03) |
| `GET /applications/:id`, `GET /jobs/:id/applications` | 200 | For the hiring team a withdrawn application has no `coverLetter`, no evidence and no work history (empty lists, zero counts), and `candidate` holds only `id`, `userId` and `fullName` (GAP-373) |
| `GET /candidates/:candidateId/work-history`, `GET /candidates/:candidateId/work-history-graph` | 200 | Only the person and platform admins see `pending_verification`; for others such a role is `unverified`, the list has no `updatedAt`, and the graph leaves out a reference that did not confirm it (GAP-374) |
| `GET /candidates/:candidateId/work-history-graph` | 400 | `includeUnverified` other than `true/false/1/0` (AMD-10) |
| `POST /billing/stripe-webhook` | 503 | Stripe could not be reached to re-fetch the subscription; nothing recorded, Stripe redelivers (AMD-16) |
| `GET /ready` | 200 / 503 | See Readiness (AMD-13, K-08) |

Unchanged codes on changed routes: public employer reviews no longer include
`reviewerId` for other readers (K-04); erasure also clears the caller's
in-memory records (K-12). Neither changes a status code. The data export
(`POST /settings/export`) and the candidate's own transition response
(`POST /applications/:id/transition`) carry applications without
`rejectionReason` (`applicationForCandidate`).

## Complete static endpoint index

The table below is a source-registration index, not an OpenAPI specification or
proof that every branch ran. It was generated from the literal
`app.<method>('<path>'` and `scope.<method>('<path>'` registrations in
[server.ts](../../apps/api/src/server.ts),
[billing-stripe.ts](../../apps/api/src/billing-stripe.ts) and the
`apps/api/src/*-routes.ts` modules (rows are not grouped by file); source line numbers
are no longer listed because they went stale on every change. Schemas are the
named `.parse` calls inside each registration span; `handler` means inspect
inline validation or the callback adapter. Response formats remain owned by the
handler and its integration tests.

`P` means listed in `DURABLE_ROUTES`, `S` in `STATELESS_ROUTES`, and `E` means the
API labels it ephemeral. `P` only applies to PostgreSQL mode and does not prove
all downstream state survives restart. Some `E` routes also write durable rows.
Three Stripe paths have conditional disabled-mode registrations and enabled-mode
implementations; they are listed once.

Measured on 2026-12-24: 304 registrations and 301 different routes, of which 184 are `P`, 12 are `S` and 105 are `E` (job templates moved from `E` to `P` on 2026-12-29, issue #48: now 191 `P` and 98 `E`). 127 routes are parked since 2026-12-24 (`apps/api/src/parked.ts`: since 2026-12-29 30 `P`, 1 `S`, 96 `E`) and answer 404 when deployed unless their flag is on.

### Who may call a route

The Access column was read from every handler at `f53c57dc` on 2026-12-23. The handler decides; this column helps a reader. Two tests hold it to the code. `tests/security/route-authz-sweep.test.ts` proves which routes answer without a session and compares the public rows with this table. `tests/security/route-access-rules.test.ts` calls every route that is not parked as each kind of person and compares who gets in with the words in the column (GAP-261). For parked routes only the first test applies.

| Value | Meaning |
| --- | --- |
| public | Anyone, without signing in |
| public, by visibility | Anyone may call. The answer is refused, or filtered, by the profile or project visibility rule (`canViewProfile`, `canViewPortfolioProject`) |
| link token | The secret in an emailed link, or the signature in a download link, is the credential |
| signed webhook | A signature from the payment sender is the credential. No session |
| test only | Answers in development and test. Elsewhere 404 |
| signed in | Any account in good standing. Any extra rule follows in words |
| own | Signed in, and only the caller's own records |
| participants | Signed in, and named on the record. The words after it say who |
| company: `permission` | A member whose company role has that permission in `ORG_ROLE_POLICY` |
| role: names | The account holds one of these platform roles |
| moderator | Role `moderator` or `platform_admin` |
| platform admin | Role `platform_admin` |
| institution administrator | Role `institution_admin` and owner or admin of that institution's organization, or `platform_admin` |
| the course's instructor | The account named as instructor on the course |
| ; parked | The route also answers 404 when deployed, before any other check, unless its feature flag is on (`parked.ts`) |

**Rules that hold for every row, so the column does not repeat them**

- A platform admin passes every "company" and "role" value. For "own" and "participants" a platform admin passes only where the row says so.
- "recruiter account" means the account also needs the platform role `recruiter`. The company role alone is not enough.
- A suspended or banned account can use only the 13 routes in `RESTRICTED_SESSION_ROUTES` (`server.ts`). Routes with an optional session treat it as signed out, except the two work-history reads, which answer 403.
- A write signed by the cookie also needs the CSRF header and an allowed origin (`sessionSourceOf`).
- No route uses a worker secret. The worker talks to the database, not to the API.

| Method and path | Access | Request schema | Registry |
| --- | --- | --- | --- |
| `GET /health` | public | handler | S |
| `GET /ready` | public | handler | S |
| `GET /api/v1/health` | public | handler | S |
| `GET /api/v1/feature-flags` | public | handler | P |
| `POST /api/v1/auth/register` | public | `RegisterInputSchema` | P |
| `POST /api/v1/auth/login` | public | `LoginInputSchema` | P |
| `POST /api/v1/auth/password` | own, with the current password | `ChangePasswordInputSchema` | P |
| `POST /api/v1/auth/sign-out` | own | handler | P |
| `POST /api/v1/auth/sign-out-others` | own | handler | P |
| `POST /api/v1/auth/password-reset/request` | public | `PasswordResetRequestInputSchema` | P |
| `POST /api/v1/auth/password-reset/confirm` | link token | `PasswordResetConfirmInputSchema` | P |
| `POST /api/v1/files` | own | `FileUploadQuerySchema` | P |
| `GET /api/v1/files` | own | handler | P |
| `GET /api/v1/files/:id/url` | own | handler | P |
| `GET /api/v1/files/:id/content` | link token | `FileContentQuerySchema` | P |
| `DELETE /api/v1/files/:id` | own | handler | P |
| `GET /api/v1/auth/session` | own | handler | P |
| `GET /api/v1/profile/me` | own | handler | P |
| `PATCH /api/v1/profile/me` | own | `UpdateProfileInputSchema` | P |
| `GET /api/v1/profile/:id` | public, by visibility | handler | P |
| `POST /api/v1/evidence` | own | `CreateEvidenceInputSchema` | P |
| `GET /api/v1/evidence/:id` | public, by visibility | handler | P |
| `GET /api/v1/evidence/mine` | own | handler | P |
| `GET /api/v1/evidence/subject/:subjectId` | public, by visibility | handler | P |
| `POST /api/v1/evidence/:id/verify` | never the subject. Peer level: a confirmed referee, or role: verification_staff. Institution level: role: institution_admin, instructor. Authority level: role: verification_staff | `VerifyEvidenceInputSchema` | P |
| `POST /api/v1/evidence/:id/dispute` | a confirmed referee, whoever verified it, or role: verification_staff, moderator | `DisputeEvidenceInputSchema` | P |
| `POST /api/v1/evidence/:id/revoke` | own; or whoever verified it, except a peer; or role: verification_staff | `RevokeEvidenceInputSchema` | P |
| `GET /api/v1/evidence/:id/verify-public` | public | handler | P |
| `GET /api/v1/skills` | public | handler | P |
| `GET /api/v1/skills/profile/me` | own | handler | P |
| `POST /api/v1/skills` | platform admin | `CreateSkillInputSchema` | P |
| `POST /api/v1/skills/relationships` | platform admin | `CreateSkillRelationshipInputSchema` | P |
| `GET /api/v1/skills/:id/graph` | public | handler | P |
| `POST /api/v1/organizations` | platform admin when deployed; signed in when `ORGANIZATION_CREATION` is `self_serve` | `CreateOrganizationInputSchema` | P |
| `GET /api/v1/organizations/mine` | own; `mayCreate` says whether `POST /organizations` would accept the caller | handler | P |
| `GET /api/v1/organizations/:id/jobs` | company: `view_jobs` | handler | P |
| `GET /api/v1/organizations/:id` | public | handler | P |
| `POST /api/v1/organizations/:id/members` | company: `manage_organization` | `AddOrganizationMemberInputSchema` | P |
| `GET /api/v1/organizations/:id/members` | company: `manage_organization` | handler | P |
| `PATCH /api/v1/organizations/:id/members/:userId` | company: `manage_organization`; never the owner's own membership | `UpdateOrganizationMemberInputSchema` | P |
| `DELETE /api/v1/organizations/:id/members/:userId` | company: `manage_organization`; own, to leave; never the owner's own membership | handler | P |
| `POST /api/v1/jobs` | company: `manage_jobs`, recruiter account | `CreateJobInputSchema` | P |
| `GET /api/v1/jobs` | public (published jobs only) | `ListJobsQuerySchema` | P |
| `GET /api/v1/jobs/:id` | public when published; otherwise company: `view_jobs` | handler | P |
| `GET /api/v1/jobs/:id/match` | own; the job must be published, or company: `view_jobs` | handler | P |
| `GET /api/v1/goals/mine` | own | handler | P |
| `PUT /api/v1/goals/mine` | own | `SetCareerGoalInputSchema` | P |
| `DELETE /api/v1/goals/mine` | own | handler | P |
| `POST /api/v1/imports` | own | `CreateImportInputSchema` | P |
| `GET /api/v1/imports` | own | handler | P |
| `GET /api/v1/imports/templates/:source` | signed in | `ImportTemplateParamsSchema` (params) | P |
| `GET /api/v1/imports/:id` | own | handler | P |
| `POST /api/v1/imports/:id/commit` | own | `CommitImportInputSchema` | P |
| `POST /api/v1/imports/:id/undo` | own | handler | P |
| `DELETE /api/v1/imports/:id` | own | handler | P |
| `PATCH /api/v1/jobs/:id/status` | company: `manage_jobs`, recruiter account | `UpdateJobStatusInputSchema` | P |
| `POST /api/v1/job-templates` | company: `manage_jobs`, and role: recruiter, hiring_manager; parked | `CreateJobTemplateInputSchema` | P |
| `GET /api/v1/job-templates` | company: `view_jobs`; parked | handler | P |
| `GET /api/v1/job-templates/:id` | company: `view_jobs`; parked | handler | P |
| `PATCH /api/v1/job-templates/:id` | company: `manage_jobs`, and role: recruiter, hiring_manager; parked | `UpdateJobTemplateInputSchema` | P |
| `DELETE /api/v1/job-templates/:id` | company: `manage_jobs`, and role: recruiter, hiring_manager; parked | handler | P |
| `POST /api/v1/job-templates/:id/instantiate` | company: `manage_jobs`, recruiter account; parked | `InstantiateJobFromTemplateInputSchema` | P |
| `POST /api/v1/jobs/:id/save-as-template` | company: `manage_jobs`, and role: recruiter, hiring_manager; parked | `SaveJobAsTemplateInputSchema` | P |
| `POST /api/v1/salaries/reports` | own; parked | `SubmitSalaryReportInputSchema` | P |
| `GET /api/v1/salaries/reports/my` | own; parked | handler | P |
| `DELETE /api/v1/salaries/reports/:id` | own; parked | handler | P |
| `GET /api/v1/salaries/benchmarks` | public; parked | `SalaryBenchmarkQuerySchema` | P |
| `GET /api/v1/salaries/company/:companyName` | public; parked | handler | P |
| `POST /api/v1/jobs/:id/apply` | own; not an account with role recruiter and without candidate; not a member of the company | `SubmitApplicationInputSchema` | P |
| `GET /api/v1/applications/my` | own | handler | P |
| `GET /api/v1/applications/:id` | own, or company: `review_candidates` | handler | P |
| `GET /api/v1/jobs/:id/applications` | company: `review_candidates` | handler | P |
| `POST /api/v1/applications/:id/transition` | company: `review_candidates`, but not on one's own application; own, only to withdraw or accept an offer. Withdraw: own only | `TransitionApplicationInputSchema` | P |
| `POST /api/v1/applications/:id/feedback` | company: `review_candidates`, and role: recruiter, hiring_manager; parked | `CreateApplicationFeedbackInputSchema` | E |
| `GET /api/v1/applications/:id/feedback` | own, or company: `review_candidates`; parked | handler | E |
| `POST /api/v1/applications/:id/feedback/request` | own; parked | handler | E |
| `POST /api/v1/organizations/:orgId/feedback-templates` | company: `manage_jobs`, and role: recruiter, hiring_manager; parked | `CreateFeedbackTemplateInputSchema` | E |
| `GET /api/v1/organizations/:orgId/feedback-templates` | company: `review_candidates`; parked | handler | E |
| `GET /api/v1/feedback/aggregate-insights` | public; parked | handler | E |
| `POST /api/v1/skills/freshness` | own | `RegisterSkillFreshnessInputSchema` | P |
| `GET /api/v1/skills/freshness/my` | own | handler | P |
| `GET /api/v1/candidates/:candidateProfileId/skills/freshness` | own; company: `review_candidates` where the person applied and has not withdrawn; or platform admin | handler | P |
| `POST /api/v1/skills/:skillId/reverify` | own | `ReverifySkillInputSchema` | P |
| `POST /api/v1/skills/freshness/refresh-all` | platform admin | handler | P |
| `POST /api/v1/interviews/questions` | company: `review_candidates`; parked | `CreateInterviewQuestionInputSchema` | P |
| `GET /api/v1/interviews/questions` | company: `review_candidates`; not an account with role candidate and without recruiter; parked | handler | P |
| `POST /api/v1/interviews/assessments` | company: `review_candidates`; parked | `ScheduleInterviewAssessmentInputSchema` | P |
| `GET /api/v1/interviews/assessments/:id` | participants: the candidate, the assigned interviewer, or company: `review_candidates`; parked | handler | P |
| `POST /api/v1/interviews/assessments/:id/join` | participants: the candidate, the assigned interviewer, or company: `review_candidates`; parked | handler | P |
| `POST /api/v1/interviews/assessments/:id/consent` | participants: the candidate, the assigned interviewer, or company: `review_candidates`; parked | `SetRecordingConsentInputSchema` | P |
| `POST /api/v1/interviews/assessments/:id/end` | participants: the assigned interviewer, or company: `review_candidates`; never the candidate; parked | handler | P |
| `POST /api/v1/interviews/assessments/:id/code` | participants: the candidate, the assigned interviewer, or company: `review_candidates`; parked | `ExecuteInterviewCodeInputSchema` | S |
| `POST /api/v1/interviews/assessments/:id/scorecard` | participants: the assigned interviewer, or company: `review_candidates`; never the candidate; parked | `SubmitInterviewScorecardInputSchema` | P |
| `POST /api/v1/interviews/assessments/:id/scorecard/compensate` | participants: the assigned interviewer, or company: `review_candidates`; never the candidate; parked | `CompensateInterviewScorecardInputSchema` | P |
| `GET /api/v1/interviews/assessments/:id/scorecards` | participants: the candidate, the assigned interviewer, or company: `review_candidates`; parked | handler | P |
| `POST /api/v1/interviews/assessments/:id/ai-feedback` | participants: the assigned interviewer, or company: `review_candidates`; never the candidate; parked | handler | P |
| `POST /api/v1/interviews/assessments/:id/review` | participants: the assigned interviewer, or company: `review_candidates`; never the candidate; parked | handler | P |
| `POST /api/v1/reputation/signals` | moderator; parked | `AddReputationSignalInputSchema` | E |
| `GET /api/v1/reputation/users/:userId` | own; company: `review_candidates` where the person applied and has not withdrawn, and role: recruiter, hiring_manager; or platform admin; parked | handler | E |
| `GET /api/v1/reputation/my/signals` | own; parked | handler | E |
| `POST /api/v1/reputation/recovery` | own; parked | `StartRecoveryPlanInputSchema` | E |
| `POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete` | moderator; parked | handler | E |
| `POST /api/v1/reputation/recalculate-all` | platform admin; parked | handler | E |
| `GET /api/v1/reputation/instructors/:instructorId` | public; parked | handler | E |
| `POST /api/v1/reputation/instructors/:instructorId/metrics` | platform admin (GAP-345); parked | `SubmitInstructorMetricsInputSchema` | E |
| `POST /api/v1/reputation/instructors/:instructorId/endorse` | role: instructor, course_author; never yourself; parked | `CreateInstructorEndorsementInputSchema` | E |
| `POST /api/v1/reputation/instructors/:instructorId/reviews` | signed in; never yourself; parked | `SubmitInstructorReviewInputSchema` | E |
| `POST /api/v1/reputation/instructors/recompute` | platform admin; parked | handler | E |
| `GET /api/v1/reputation/organizations/:organizationId` | public; parked | handler | E |
| `POST /api/v1/reputation/organizations/:organizationId/reviews` | signed in; not an owner or admin of that company; parked | `SubmitEmployerReviewInputSchema` | E |
| `POST /api/v1/reputation/organizations/:organizationId/metrics` | platform admin (GAP-345); parked | `SubmitEmployerMetricsInputSchema` | E |
| `GET /api/v1/reputation/organizations/:organizationId/reviews` | public; parked | handler | E |
| `GET /api/v1/challenges` | public | handler | P |
| `GET /api/v1/challenges/:id` | public | handler | P |
| `POST /api/v1/challenges` | role: instructor, course_author | `CreateChallengeInputSchema` | P |
| `POST /api/v1/challenges/:id/start-session` | own | handler | P |
| `POST /api/v1/challenges/:id/submit` | own | `SubmitChallengeSolutionInputSchema` | P |
| `POST /api/v1/ai/assistant/query` | signed in; not during an open assessment; parked | `AIAssistantQueryInputSchema` | E |
| `GET /api/v1/xp/ledger` | own; parked | handler | E |
| `GET /api/v1/courses` | public (published courses only) | handler | P |
| `POST /api/v1/courses` | role: instructor, course_author | `CreateCourseInputSchema` | P |
| `GET /api/v1/courses/:id` | public when published; otherwise the course's instructor or platform admin | handler | P |
| `POST /api/v1/courses/:id/modules` | the course's instructor, or platform admin | `CreateCourseModuleInputSchema` | P |
| `POST /api/v1/modules/:id/lessons` | the course's instructor, or platform admin | `CreateLessonInputSchema` | P |
| `POST /api/v1/courses/:id/publish` | the course's instructor, or platform admin | handler | P |
| `POST /api/v1/courses/:id/enroll` | own; not the course's instructor | handler | P |
| `GET /api/v1/courses/:id/progress` | own | `CourseProgressResponseSchema` | P |
| `POST /api/v1/lessons/:id/complete` | own, while enrolled | handler | P |
| `GET /api/v1/certificates/:certificateNumber` | public | handler | P |
| `GET /api/v1/verify/:hash` | public | handler | P |
| `GET /api/v1/certificates/verify/:hash` | public | handler | P |
| `GET /api/v1/certificates/my` | own | handler | P |
| `POST /api/v1/certificates/:certificateNumber/revoke` | the course's instructor holding role instructor, or platform admin | `RevokeCertificateInputSchema` | P |
| `GET /api/v1/threads` | own | handler | P |
| `POST /api/v1/threads` | signed in; the two people are connected, or one applied to a job of a company where the other has `review_candidates` | `CreateThreadInputSchema` | P |
| `GET /api/v1/threads/:id` | participants: the people in the conversation | handler | P |
| `POST /api/v1/threads/:id/messages` | participants: the people in the conversation | `SendMessageInputSchema` | P |
| `POST /api/v1/threads/:id/read` | participants: the people in the conversation | handler | P |
| `GET /api/v1/notifications` | own | handler | P |
| `GET /api/v1/notifications/summary` | own | handler | P |
| `POST /api/v1/notifications/mark-read` | own | `MarkNotificationsReadInputSchema` | P |
| `GET /api/v1/notifications/preferences` | own | handler | P |
| `PATCH /api/v1/notifications/preferences` | own | `UpdateNotificationPreferencesInputSchema` | P |
| `POST /api/v1/ai/conversations` | own; parked | `CreateAIConversationInputSchema` | E |
| `GET /api/v1/ai/conversations` | own; parked | handler | E |
| `GET /api/v1/ai/conversations/:id` | own; parked | handler | E |
| `POST /api/v1/ai/career-assistant/chat` | own; not during an open assessment; parked | `AIChatInputSchema` | E |
| `GET /api/v1/ai/usage` | own | handler | E |
| `POST /api/v1/resumes` | own | `CreateResumeInputSchema` | P |
| `GET /api/v1/resumes` | own | handler | P |
| `GET /api/v1/resumes/:id` | own | handler | P |
| `PATCH /api/v1/resumes/:id` | own | `UpdateResumeInputSchema` | P |
| `DELETE /api/v1/resumes/:id` | own | handler | P |
| `POST /api/v1/resumes/:id/export` | own | `ExportResumeInputSchema` | P |
| `GET /api/v1/resumes/:id/exports` | own | handler | P |
| `DELETE /api/v1/resumes/exports/:exportId` | own | handler | P |
| `POST /api/v1/connections/request` | signed in; parked | `RequestConnectionInputSchema` | P |
| `GET /api/v1/connections` | own; parked | handler | P |
| `GET /api/v1/connections/status/:targetUserId` | own; parked | handler | P |
| `POST /api/v1/connections/:id/respond` | participants: the recipient; parked | `RespondConnectionInputSchema` | P |
| `POST /api/v1/connections/:id/withdraw` | participants: the sender; parked | handler | P |
| `DELETE /api/v1/connections/:id` | participants: either person; parked | handler | P |
| `POST /api/v1/networking/warm-intros/preferences` | own; parked | `UpdateWarmIntroPreferencesInputSchema` | E |
| `GET /api/v1/networking/warm-intros/preferences` | own; parked | handler | E |
| `GET /api/v1/networking/warm-intros/paths` | own; parked | handler | E |
| `POST /api/v1/networking/warm-intros/requests` | signed in; parked | `CreateWarmIntroRequestInputSchema` | E |
| `GET /api/v1/networking/warm-intros/requests/incoming` | own; parked | handler | E |
| `GET /api/v1/networking/warm-intros/requests/outgoing` | own; parked | handler | E |
| `GET /api/v1/networking/warm-intros/requests/:id` | participants: requester, introducer, or the target once approved; or platform admin; parked | handler | E |
| `POST /api/v1/networking/warm-intros/requests/:id/respond` | participants: the introducer; parked | `RespondWarmIntroRequestInputSchema` | E |
| `POST /api/v1/referrals/requests` | signed in; parked | `CreateReferralRequestInputSchema` | E |
| `GET /api/v1/referrals/requests/incoming` | own; parked | handler | E |
| `GET /api/v1/referrals/requests/outgoing` | own; parked | handler | E |
| `GET /api/v1/referrals/requests/:id` | participants: the candidate or the referrer; or company: `review_candidates`; parked | handler | E |
| `POST /api/v1/referrals/requests/:id/respond` | participants: the referrer; parked | `RespondReferralRequestInputSchema` | E |
| `GET /api/v1/referrals/outcomes` | own; for a named company, company: `review_candidates`; platform admin sees all; parked | handler | E |
| `POST /api/v1/skills/endorsements` | signed in; only for someone you are connected with; parked | `CreateSkillEndorsementInputSchema` | E |
| `GET /api/v1/skills/endorsements/recipients/:recipientId` | public, by visibility; parked | handler | E |
| `DELETE /api/v1/skills/endorsements/:id` | participants: the endorser; parked | handler | E |
| `GET /api/v1/skills/endorsements/my/given` | own; parked | handler | E |
| `GET /api/v1/skills/forecast/top-growth` | public; parked | `TopEmergingSkillsQuerySchema` | E |
| `POST /api/v1/skills/:skillId/market-signals` | platform admin; parked | `RecordSkillMarketSignalInputSchema` | E |
| `GET /api/v1/skills/:skillId/forecast` | public; parked | `QuerySkillForecastInputSchema` | E |
| `POST /api/v1/skills/:skillId/forecast/generate` | role: recruiter, hiring_manager; parked | `GenerateSkillForecastInputSchema` | E |
| `POST /api/v1/career/transitions` | own; parked | `RecordCareerTransitionInputSchema` | E |
| `GET /api/v1/career/transitions/my` | own; parked | handler | E |
| `GET /api/v1/career/benchmarks` | public; parked | `QueryCareerBenchmarksQuerySchema` | E |
| `POST /api/v1/career/transition-probability` | public; parked | `CalculateTransitionProbabilityInputSchema` | E |
| `GET /api/v1/career/pathways` | public; parked | `CareerProgressionPathwaysQuerySchema` | E |
| `POST /api/v1/career/milestones/readiness` | own | `EvaluateMilestoneReadinessInputSchema` | S |
| `POST /api/v1/learning/impact/outcomes` | own, while enrolled or after completing; parked | `RecordLearningOutcomeInputSchema` | E |
| `GET /api/v1/learning/impact/courses/:courseId` | public; parked | `QueryLearningImpactInputSchema` | E |
| `POST /api/v1/learning/impact/courses/:courseId/compute` | the course's instructor, or platform admin; parked | `ComputeLearningImpactInputSchema` | E |
| `GET /api/v1/learning/impact/dashboard` | public; parked | `LearningImpactDashboardQuerySchema` | E |
| `POST /api/v1/recruiter/talent-pools` | company: `review_candidates`; parked | `CreateTalentPoolInputSchema` | E |
| `GET /api/v1/recruiter/talent-pools` | company: `review_candidates`; parked | handler | E |
| `GET /api/v1/recruiter/talent-pools/:poolId` | company: `review_candidates`; parked | handler | E |
| `POST /api/v1/recruiter/talent-pools/:poolId/members` | company: `review_candidates`; parked | `AddPoolMemberInputSchema` | E |
| `PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId` | company: `review_candidates`; parked | `UpdatePoolMemberStatusInputSchema` | E |
| `GET /api/v1/recruiter/talent-pools/:poolId/intelligence` | company: `review_candidates`; parked | `QueryPoolIntelligenceInputSchema` | E |
| `POST /api/v1/recruiter/discovery/behavioral/compute` | own; or role: recruiter, hiring_manager, for a person they may see; parked | `ComputeBehavioralProfileInputSchema` | E |
| `GET /api/v1/recruiter/discovery/behavioral` | role: recruiter, hiring_manager; parked | `DiscoverBehavioralTalentQuerySchema` | E |
| `GET /api/v1/recruiter/discovery/behavioral/:candidateId` | own; or role: recruiter, hiring_manager, for a person they may see; parked | handler | E |
| `POST /api/v1/recruiter/talent-segmentation/classify` | own; or role: recruiter, hiring_manager, for a person they may see; parked | `ClassifyCandidateInputSchema` | E |
| `GET /api/v1/recruiter/talent-segmentation/segments` | role: recruiter, hiring_manager; parked | `QuerySegmentDistributionInputSchema` | E |
| `GET /api/v1/recruiter/talent-segmentation/candidates` | role: recruiter, hiring_manager; parked | `FilterSegmentedTalentQuerySchema` | E |
| `GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId` | own; or role: recruiter, hiring_manager, for a person they may see; parked | handler | E |
| `POST /api/v1/alumni/affiliations` | own; parked | `CreateAlumniAffiliationInputSchema` | E |
| `POST /api/v1/alumni/affiliations/:id/verify` | institution administrator; own is let in but cannot complete any method; parked | `VerifyAlumniAffiliationInputSchema` | E |
| `GET /api/v1/alumni/affiliations/my` | own; parked | handler | E |
| `GET /api/v1/alumni/institutions/:institutionId/directory` | verified alumni of the institution, or institution administrator; parked | `QueryAlumniDirectoryInputSchema` | E |
| `POST /api/v1/alumni/institutions/:institutionId/groups` | verified alumni of the institution, or institution administrator; parked | `CreateAlumniGroupInputSchema` | E |
| `GET /api/v1/alumni/institutions/:institutionId/groups` | verified alumni of the institution, or institution administrator; parked | handler | E |
| `POST /api/v1/alumni/groups/:id/join` | verified alumni of the institution, or institution administrator; parked | `JoinAlumniGroupInputSchema` | E |
| `GET /api/v1/alumni/groups/:id/members` | verified alumni of the institution, or institution administrator; parked | handler | E |
| `POST /api/v1/alumni/mentorship/request` | verified alumni of the institution; never to yourself; parked | `RequestAlumniMentorshipInputSchema` | E |
| `POST /api/v1/alumni/mentorship/:id/respond` | participants: the mentor; either person to mark it completed; parked | `RespondAlumniMentorshipInputSchema` | E |
| `GET /api/v1/alumni/mentorship/my` | own; parked | handler | E |
| `POST /api/v1/activity/events` | own; parked | `RecordActivityEventInputSchema` | E |
| `GET /api/v1/activity/events` | own; parked | handler | E |
| `GET /api/v1/activity/scores/me` | own; parked | handler | E |
| `GET /api/v1/activity/users/:userId/score` | signed in, by profile visibility and the person's activity setting; parked | handler | E |
| `POST /api/v1/activity/recalculate` | own; parked | handler | E |
| `POST /api/v1/portfolio/projects` | own | `CreatePortfolioProjectInputSchema` | P |
| `GET /api/v1/portfolio/projects` | own | handler | P |
| `GET /api/v1/portfolio/projects/:id` | public, by visibility | handler | P |
| `PATCH /api/v1/portfolio/projects/:id` | own | `UpdatePortfolioProjectInputSchema` | P |
| `DELETE /api/v1/portfolio/projects/:id` | own | handler | P |
| `GET /api/v1/portfolio/showcase/:targetUserId` | public, by visibility | handler | P |
| `GET /api/v1/gamification/summary` | own; parked | handler | E |
| `GET /api/v1/gamification/transactions` | own; parked | handler | E |
| `GET /api/v1/gamification/badges` | own; parked | handler | E |
| `GET /api/v1/gamification/leaderboard` | signed in; parked | `GetLeaderboardQuerySchema` | E |
| `GET /api/v1/settings` | own | handler | P |
| `PATCH /api/v1/settings` | own | `UpdateUserSettingsInputSchema` | P |
| `POST /api/v1/settings/export` | own | `RequestDataExportInputSchema` | E |
| `GET /api/v1/settings/export/latest` | own | handler | P |
| `POST /api/v1/settings/erasure/request` | own | `RequestErasureInputSchema` | P |
| `GET /api/v1/settings/erasure/status` | own | handler | P |
| `POST /api/v1/settings/erasure/cancel` | own | `CancelErasureInputSchema` | P |
| `POST /api/v1/settings/erasure/execute` | own, with the current password; a closed account may finish its own interrupted erasure | `ExecuteErasureInputSchema` | P |
| `POST /api/v1/billing/checkout` | own | `CreateCheckoutSessionInputSchema` | P |
| `POST /api/v1/billing/portal` | own | handler | P |
| `POST /api/v1/billing/stripe-webhook` | signed webhook | handler | P |
| `GET /api/v1/billing/plans` | public | handler | S |
| `GET /api/v1/billing/subscription` | own | handler | P |
| `POST /api/v1/billing/subscribe` | own | `SubscribePlanInputSchema` | P |
| `POST /api/v1/billing/cancel` | own | `CancelSubscriptionInputSchema` | P |
| `GET /api/v1/billing/invoices` | own | handler | P |
| `POST /api/v1/billing/webhook` | signed webhook | `ProcessPaymentWebhookInputSchema` | P |
| `GET /api/v1/admin/users` | platform admin | `AdminListUsersQuerySchema` | P |
| `PATCH /api/v1/admin/users/:id/status` | platform admin; not to suspend their own account; `active` or `suspended` only, and a suspension only of an active account. Lifting a ban needs two platform admins | `AdminUpdateUserStatusInputSchema` | P |
| `PATCH /api/v1/admin/users/:id/roles` | platform admin; cannot remove their own admin role | `AdminUpdateUserRolesInputSchema` | P |
| `GET /api/v1/admin/feature-flags` | platform admin | handler | P |
| `PUT /api/v1/admin/feature-flags/:key` | platform admin | `AdminToggleFeatureFlagInputSchema` | P |
| `GET /api/v1/admin/audit-logs` | platform admin | `AdminQueryAuditLogsSchema` | P |
| `GET /api/v1/admin/health-diagnostics` | platform admin | handler | S |
| `POST /api/v1/admin/maintenance` | platform admin | `AdminSetMaintenanceModeInputSchema` | P |
| `GET /api/v1/search` | public, by visibility | `SearchQueryInputSchema` | S |
| `GET /api/v1/search/autocomplete` | public, by visibility | `AutocompleteQueryInputSchema` | S |
| `GET /api/v1/search/commands` | public (the list depends on the caller's roles) | handler | S |
| `GET /api/v1/search/history` | own; parked | handler | E |
| `DELETE /api/v1/search/history` | own; parked | `ClearSearchHistoryInputSchema` | E |
| `POST /api/v1/moderation/scan` | signed in | `ScanContentInputSchema` | S |
| `POST /api/v1/moderation/reports` | signed in | `CreateModerationReportInputSchema` | P |
| `GET /api/v1/moderation/reports/my` | own (reports filed, and decisions about the caller) | handler | P |
| `GET /api/v1/moderation/reports` | moderator | handler | P |
| `GET /api/v1/moderation/reports/:id` | moderator, or whoever filed it | handler | P |
| `PATCH /api/v1/moderation/reports/:id/status` | moderator; not a case they filed or that is about them | `UpdateModerationReportStatusInputSchema` | P |
| `POST /api/v1/moderation/reports/:id/resolve` | moderator; not a case they filed or that is about them. A ban needs two platform admins. Suspending an admin needs a platform admin | `ResolveModerationReportInputSchema` | P |
| `POST /api/v1/moderation/reports/:id/appeal` | the person the decision is about; for a job, company: `manage_jobs` | `CreateModerationAppealInputSchema` | P |
| `GET /api/v1/moderation/appeals` | moderator | handler | P |
| `POST /api/v1/moderation/appeals/:id/review` | moderator; not the appellant, the subject or whoever decided. Lifting a ban needs a platform admin | `ReviewModerationAppealInputSchema` | P |
| `POST /api/v1/jobs/saved-searches` | own | `CreateSavedSearchInputSchema` | P |
| `GET /api/v1/jobs/saved-searches` | own | handler | P |
| `GET /api/v1/jobs/saved-searches/:id` | own | handler | P |
| `PATCH /api/v1/jobs/saved-searches/:id` | own | `UpdateSavedSearchInputSchema` | P |
| `DELETE /api/v1/jobs/saved-searches/:id` | own | handler | P |
| `POST /api/v1/jobs/saved-searches/:id/run` | own | handler | P |
| `GET /api/v1/jobs/alerts` | own | handler | P |
| `PATCH /api/v1/jobs/alerts/:id/read` | own | handler | P |
| `POST /api/v1/jobs/:id/save` | own; the job must be published, or company: `view_jobs` | handler | P |
| `DELETE /api/v1/jobs/:id/save` | own | handler | P |
| `GET /api/v1/jobs/saved` | own | handler | P |
| `PUT /api/v1/jobs/:jobId/draft` | own; not an account with role recruiter and without candidate | `SaveApplicationDraftInputSchema` | P |
| `GET /api/v1/jobs/:jobId/draft` | own | handler | P |
| `DELETE /api/v1/jobs/:jobId/draft` | own | handler | P |
| `POST /api/v1/jobs/:jobId/draft/restore` | own | `RestoreApplicationDraftVersionInputSchema` | P |
| `GET /api/v1/applications/drafts` | own | handler | P |
| `POST /api/v1/analytics/events` | public; parked | `RecordAnalyticsEventBatchInputSchema`, `RecordAnalyticsEventInputSchema` | E |
| `GET /api/v1/analytics/events` | platform admin; parked | handler | E |
| `GET /api/v1/analytics/kpis` | platform admin; parked | handler | E |
| `POST /api/v1/candidates/work-history` | own | `CreateWorkHistoryInputSchema` | P |
| `POST /api/v1/candidates/work-history/:id/verify-email` | own, or platform admin | `VerifyWorkHistoryEmailInputSchema` | P |
| `POST /api/v1/candidates/work-history/:id/references/request` | own, or platform admin | `RequestEmploymentReferenceInputSchema` | P |
| `GET /api/v1/references/:refId` | link token | handler | P |
| `POST /api/v1/candidates/work-history/references/:refId/submit` | link token; never the candidate | `SubmitEmploymentReferenceInputSchema` | P |
| `GET /api/v1/candidates/:candidateId/work-history` | public, by visibility; also company: `review_candidates` where the person applied and has not withdrawn | handler | P |
| `GET /api/v1/candidates/:candidateId/work-history-graph` | public, by visibility; also company: `review_candidates` where the person applied and has not withdrawn | `QueryWorkHistoryGraphSchema` | P |
| `DELETE /api/v1/candidates/work-history/:id` | own | handler | P |
| `GET /api/v1/internal/worker-jobs` | test only | handler | S |
