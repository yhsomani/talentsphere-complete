# TalentSphere security and privacy

This file owns the security controls, the accepted and open risks, and the privacy record. Who may call each route is in [API_CONTRACTS](../engineering/API_CONTRACTS.md#who-may-call-a-route); how long data is kept, table by table, is in [DATABASE](../engineering/DATABASE.md#retention-and-what-remains-after-erasure); incidents and breaches are in [OPERATIONS §6](OPERATIONS.md#6-incident-lifecycle).

**What this is not.** It is not a security audit or a release approval. The first table was read from the code on 2026-11-30 and single rows were updated later, with the date where it matters. No outside penetration test has been done. Run the security, PostgreSQL and browser suites on the exact release candidate.

**Open decision that matters for launch:** GAP-263 (GitHub enforces the checks since 2026-12-25, but no approval by a second person), in the [gap register](../governance/GAP_REGISTER.md). The questions for counsel are in [§14](#questions-for-counsel-t-002).

## Controls as built

This section states what the code enforces, with evidence. The numbered sections below hold the requirements and the details.

| Control | As built | Evidence | Open gap |
| --- | --- | --- | --- |
| Browser session | Signed HMAC token in the httpOnly `ts_session` cookie (`SameSite=Lax`, `Path=/api`, `Secure` when deployed, 24 h). API clients may send `Authorization: Bearer`; Bearer wins over the cookie. A browser call (one carrying `Origin` or the CSRF header) never gets the token in a response body; a plain API client does | `apps/api/src/session-cookie.ts` `mayReturnTokenInBody`; ADR-019, ADR-035 | none known (GAP-002 closed) |
| CSRF | A cookie-authenticated unsafe request must carry `X-TalentSphere-CSRF: 1` and, when the browser sends `Origin`, an allowed origin | `session-cookie.ts`; `apps/web/src/lib/api.ts` | Proved route-wide by `tests/security/csrf-route-sweep.test.ts` (2026-12-17): every unsafe route that needs a session (about 146) refuses a cookie request without the header and one from a foreign origin, and accepts the web app's own; `tests/integration/session-cookie.test.ts` covers the cookie itself |
| Password hashing | PBKDF2-SHA512, 210,000 iterations (deployed floor enforced), older hashes upgraded at login, decoy hash for unknown emails. Sign-in is limited per address and email, and per address alone at twice that budget (20 unsuccessful sign-ins from one address in 15 minutes by default; IPv6 addresses count by their /64; successful sign-ins do not count), checked before any hashing | `packages/domain/src/auth.ts` (`loginAttemptsPerAddressMax`); `packages/config/src/env.ts` | No load test of hashing under attack (GAP-007 follow-up) |
| Log level | `LOG_LEVEL` defaults to `info`; the API refuses to start with `debug` or `trace` in staging or production (GAP-227, PR #167). Secrets and tokens are redacted by one list, `LOG_REDACT_PATHS` | `packages/config/src/env.ts` (`productionConfigProblems`); `tests/unit/production-config.test.ts` | The compose files default it to `info` (`LOG_LEVEL: ${LOG_LEVEL:-info}`) |
| Foreign object ids | A private record of somebody else answers 404 with the same body as a missing id, so ids cannot be probed: résumés, files, message threads, portfolio projects, work-history entries and applications (GAP-228, GAP-291, ADR-045) | `resume-routes.ts`, `portfolio-routes.ts`, `work-history-routes.ts`, `application-routes.ts`; `tests/integration/journey-authorization.test.ts` | Parked routes are not swept |
| Talent-pool organization | A pool request names an organization where the person holds `review_candidates`; without `orgId` only such organizations count, and several are refused until one is named (GAP-229, ADR-045) | `apps/api/src/talent-pool-routes.ts` (`resolvePoolOrgId`); `tests/integration/talent-pool-org-resolution.test.ts` | A platform admin without a membership still maps to a fixed organization id |
| Erasure inventory | Every table that holds a person id is classified as erased, retained or not written by the app; a new table fails the test until classified, and so does a written table that the test cannot fill (GAP-234). A stored object is deleted before its file row, so a failed delete is retried (GAP-230, GAP-231). While a deletion runs, new requests of that person get 409 (GAP-323). It first waits up to 5 seconds for their requests that are already under way, so that it also removes what those save (`openRequestsFinished` in `server.ts`) | `tests/helpers/erasure-inventory.ts`; `tests/pg/erasure-completeness.test.ts`; `tests/integration/erasure-file-failure.test.ts`; `tests/integration/profile-write-race.test.ts`; `tests/integration/erasure-open-requests.test.ts` | A request that takes longer than those 5 seconds can still save after the deletion; the API logs a warning. Source inventory on 2026-12-24: 36 erased, 12 retained and 39 not written by the app; every retained entry has a recorded decision (ADR-056). These are inventory classifications, not proof of a production erasure drill. The email provider keeps its own log of sent mail, which an erasure here does not reach (GAP-231). |
| Update schemas | A PATCH keeps only the fields it names: the resume and portfolio-project update schemas apply no defaults (zod 4 would reset a private project to public on a title-only edit, GAP-235, ADR-047). Ids validate with `z.guid()`, as zod 3's `uuid()` did | `packages/contracts/src/index.ts` (`partialWithoutDefaults`); `tests/unit/contract-partial-updates.test.ts`; `tests/integration/partial-updates-keep-fields.test.ts` | A new partial schema must use the helper |
| Password reset | Hashed single-use token, 30 minutes, at most 3 emails per account per hour, also for requests at the same moment (GAP-330); confirm ends every session. When deployed without email delivery, a request creates no token and no job, logs a warning, and answers the same 202. The same holds while the account is being deleted, and the deletion cancels a reset email that is still queued (GAP-323) | ADR-019; migration 00058; `tests/integration/password-reset.test.ts` | none known (GAP-004 closed) |
| Session ending | Password change and sign-out-others advance `sessions_valid_after`; single sign-out records a revoked session; roles and status re-read on every request. A sign-in that is still checking the old password while it changes is refused (GAP-328) | `server.ts` `resolveSession`, `credentialTurn`; migrations 00045, 00046 | No idle timeout or MFA (GAP-013) |
| Organisation roles | Every organisation action checks the member's role (`memberMay`, `ORG_ROLE_POLICY`) | `packages/domain/src/org-roles.ts`; ADR-032 | none known |
| Recruiter-only data | `recruiters_only` profiles, their evidence and unverified roles, and recruiter-only projects open only to a hiring role with a `review_candidates` membership in some organization; the self-chosen role alone is not enough. Search, endorsements and talent pools apply the same profile and project rules as direct reads | `isVerifiedHiringViewer` in `packages/domain/src/profile.ts`; ADR-041; `tests/integration/privacy-boundaries.test.ts` | Organizations are not verified: during the beta only admins create them (`ORGANIZATION_CREATION`) |
| Data export completeness | `POST /settings/export` has a section for every durable store that erasure clears; a new durable store adds its section in the same PR | `compileDataExportArchive` in `packages/domain/src/settings.ts`; ADR-043; `tests/integration/data-export-coverage.test.ts` | The reports a person filed are included since 2026-12-24, without who decided and without the moderator's note (`reportForReporter`). So are the appeals they wrote (`appealForAppellant`). Parked in-memory modules are exported only while an admin has them on |
| Files | Magic-byte type check, ClamAV scan that fails closed when deployed, private objects, 5-minute HMAC-signed read URLs, `nosniff` and `attachment`. Links are signed with a key derived from `TOKEN_SECRET` for that purpose only; request logs keep the names of query parameters and none of their values; a client `x-request-id` is kept only if it is 1 to 128 plain characters | `apps/api/src/file-routes.ts`, `file-storage/`, `log-safety.ts`; ADR-020 | No deployed scanner yet (GAP-054) |
| Security headers | Helmet on API responses; CSP only when deployed. Caddy gives the page `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, a same-origin Content-Security-Policy (`script-src 'self'`, no inline script; inline styles allowed), HSTS for one year (this host only) and a Permissions-Policy that turns off camera, microphone, geolocation, payment and USB. API responses keep Helmet's own CSP | `server.ts` (helmet); `deploy/oracle/Caddyfile`, `deploy/coolify/Caddyfile`; `tests/e2e/content-security-policy.spec.ts` runs the app under the production policy | none known (GAP-001 closed) |
| Database privilege | In both compose files the API and worker log in as `talentsphere_app`: row read and write only, no DDL, no roles, no extensions, no server programs. It keeps `BYPASSRLS` because the API is the authorization layer; the schema owner runs migrations only | `deploy/oracle/app-role.sql`, `deploy/oracle/initdb/`, compose files | RLS is still not a defence on this path: it would need an app-specific policy set (GAP-003, accepted 2026-12-24) |
| Audit | Admin user and flag changes go to the durable `admin_audit_logs`; an admin change and its audit row commit in one transaction. Password change, reset and sign-out-others go to the same table, in the same transaction, with the event and account id only (ADR-037). Sign-in attempts go to `sign_in_events`, with the email and network address as keyed hashes (BR-277). Known effect: these rows share the admin console's 50-row audit view; `GET /api/v1/admin/audit-logs?eventName=` filters them | `server.ts` admin and auth routes; `tests/pg/admin-audit.test.ts`; `tests/integration/offer-and-auth-audit.test.ts`; `tests/pg/retention.test.ts` | Attempts that a rate limit refuses before the email is checked are not recorded. Nothing alerts on the history: a person has to look |
| Input firewall | `packages/domain/src/input-security.ts` (SQLi, XSS and SSRF checks) is a library only tests call, and its header now says so; the API fetches no user-supplied URL today. Any future URL fetch must call `validateOutboundUrl` | grep of `apps/` and `packages/` | none today (GAP-009 closed by relabel) |
| Client bundle | CI scans `apps/web/dist` for the values and the names of 10 server secrets (CI sentinels), including the Stripe, Brevo, S3 and BYO-AI keys | `scripts/check-client-secrets.mjs` | none known (CI supplies sentinels for all 10 since GAP-010) |
| Boot refusals | Deployed boot refuses a missing or short `TOKEN_SECRET`, published test secrets, `STORAGE=memory`, the local `DATABASE_URL`, a low PBKDF2 count, the transaction pooler, a wrong Supabase project ref or missing `sslmode=verify-full`, non-HTTPS `APP_URL` with email or Stripe on; production also refuses localhost CORS and simulated billing | `packages/config/src/env.ts` `productionConfigProblems` | none known. Deployed boot also refuses an unset `TRUST_PROXY`, `LOG_LEVEL` `debug` or `trace`, and the published test `BILLING_WEBHOOK_SECRET`. A zero or negative rate limit is refused in every environment (GAP-072) |

Added by commit `c169542` (2026-12-22):

| Control | As built | Evidence | Open gap |
| --- | --- | --- | --- |
| Moderation separation of duties | A moderator or admin cannot change or resolve a report they filed or that is about them or their content. An appeal cannot be reviewed by the appellant, the resolver or the subject, and only a platform admin can lift a ban. Reversing one sanction restores the account only as far as the other sanctions allow, and a suspension does not soften a ban. Two people cannot change one case, or two cases about one account, at the same moment: the second gets 409 `CONFLICT` and nothing changes. The account changes before its case is marked decided, so a failure in between leaves the case open, and deciding it again the same way repairs it. Until then the account is already suspended (or, for an upheld appeal, restored) while its case says otherwise; dismissing the case at that point leaves the suspension without a decision to appeal, and a platform admin has to reactivate the account (the lock is held in memory, so it relies on one API process per database) | `packages/domain/src/moderation.ts` (`assertNotOwnModerationCase`, `assertMayDecideAppeal`, `accountStatusWithout`); `apps/api/src/moderation-routes.ts` (`oneAtATime`); `tests/integration/moderation-concurrency.test.ts` | See the open residuals below |
| Employer domain | A work email verifies a role only when its domain matches the website of the organization carrying the role's company name | `packages/domain/src/work-history-graph.ts` (`resolveEmployerDomain`, `assertCorporateEmailEligible`) | See the open residuals below |
| Message preference | The recipient's `allowDirectMessages` is checked on a new conversation and on each new message; an open application between the two is exempt | `packages/domain/src/messaging.ts` (`assertRecipientAcceptsMessages`); `message-routes.ts` | None: the owner confirmed the rule on 2026-12-24 (BR-276) |
| Candidate-facing application data | The data export and the candidate's transition response omit the hiring team's `rejectionReason` | `packages/domain/src/applications.ts` (`applicationForCandidate`) | See the open residuals below |
| Skill verification source | A client can claim only `self_attestation` | `packages/contracts/src/index.ts` (`RegisterSkillFreshnessInputSchema`, `ReverifySkillInputSchema`) | None recorded |
| Finished jobs | The hourly privacy sweep purges finished jobs older than 7 days, which can hold a reset token or work-email code | `server.ts` (`runRetentionPurge`, `JOB_RETENTION_MS`) | The sweep does not run when `NODE_ENV` is `test` |
| Search text | A search stores neither its words nor the account in the job queue, only the kind of result and the count. The request log holds the client address and the path, and no query value. Search history is a separate feature, off when deployed (ADR-042) | `apps/api/src/search-routes.ts` (`search.queried`), `log-safety.ts` (`redactUrl`) | The web server in front of the API keeps no access log, but its own error log was not checked for query text |
| Database errors in logs | PostgreSQL quotes values in its errors. The API log leaves out the detail, the context and the message of a refused value; it keeps the code, the constraint and the call stack | `safeLogFields` in `apps/api/src/storage/loggable-error.ts`; `tests/integration/request-log-fields.test.ts` | The worker's own log lines carry job ids, statuses, times and error texts, and its queries send no text that a person typed (read in the code 2026-12-24; no test) |
| Job details | A background job names records and accounts by id, with states and counts. It holds no text that a person wrote, such as a project title, and no amount paid. The exceptions are the three emails that the worker sends (work-email code, reference request, password reset): their jobs hold the address, the names and the code or token | `dispatchJob` calls in `apps/api/src`; `tests/integration/portfolio.test.ts` | Finished jobs, with their account ids, stay for 7 days |

### Open residuals (2026-12-22)

Known and not fixed. They are not accepted risks: the owner has not decided on them (launch item 20 in [OPERATIONS §8](OPERATIONS.md#launch-list)).

- The platform admin who proposed a ban can still lift it alone, by upholding the appeal, unless another rule refuses them: the resolver recorded on the report is the second admin.
- Roles verified earlier against a domain that did not match the employer keep their verification and points; nothing re-checks them.
- Where organization creation is self-serve (`ORGANIZATION_CREATION`; the default in development and test, while deployed environments default to `admins_only`), someone can register an organization under an employer's name with their own website domain.
- The candidate's data export still includes referees' free-text notes (`summaryNotes`) on the references the candidate requested.
- The work-email check refuses a company website that is a bare top-level domain (`https://com`). It keeps no list of public suffixes, so a website such as `co.uk` would still match every address under it.
- “Who can send you messages” does not cover the note in a connection request. The `allowConnectionRequests` preference controls that (hidden in Settings while connections are parked, GAP-353); whether the first setting should also apply is an owner decision.
- One platform admin can suspend an account from the admin console. The person reads the reason and can appeal, and another moderator or admin decides the appeal. Lifting a ban from the console takes two platform admins, like the ban itself (BR-068). The first request is kept in the audit log, but the open proposal is in memory only, so after a restart the first admin asks again.
- Camera and microphone are switched off for the whole site (`Permissions-Policy`). Live interviews would need them. Before interviews leave the parked list, the owner decides the policy. A response header covers the whole web document, so the interview room would have to load as its own page, and an embedded meeting also needs its provider in `frame-src`.

### Accepted risks (pilot)

Recorded so that they are decisions, not omissions. Review before real users; owner: Yash.

- No MFA, no idle timeout (24-hour fixed sessions), no sign-up email verification (GAP-013).
- Rate-limit and login-failure counters live in one process and reset on restart; acceptable while the single-writer lease keeps one API process (GAP-091).
- `GET /feedback/aggregate-insights` stays anonymous: it returns category counts across organisations, suppressed below the ADR-028 threshold of 10. `POST /moderation/scan` requires sign-in since 2026-12-01, so the abuse filter cannot be tuned against anonymously (GAP-011).

- No CAPTCHA, by decision: the former SSOT HDN-008 ([history copy](../history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md#from-ssotmd-id-lists-2026-12-23)) says never to gate on one. Rate limits and the lockout counters are the control. If abuse appears on registration, password reset or a public form, use a non-interactive challenge (Cloudflare Turnstile); a new subprocessor needs the owner (council review D6).
- Dependency advisories (GAP-232, GAP-235, ADR-047): the `Dependency audit` CI job fails on a high or critical advisory in a production dependency (making it a required check is a branch-protection setting). The pnpm advisory `GHSA-vhr2-359g-qgjm` could not be confirmed (GitHub answers 404); pnpm is on 11.29.0 as a precaution. **Measured 2026-12-24:** `pnpm audit` and `pnpm audit --prod` report no known vulnerability. The two moderate findings before it were one advisory, [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) (slow parsing of a `semver` range): the lockfile moved from `semver` 7.8.5 to 7.8.6 (through `fastify`) and from 6.3.1 to 6.3.2 (development tooling, through `@babel/core`), with owner approval.

Next review of this list: before the first real users, and no later than 2027-03-01.

## 1. Security Objective

Protect identity, private career data, evidence, assessments, tenant data, financial state, credentials, provider credentials and audit history.

## 2. Security Architecture

```text
Browser
→ HTTPS
→ AuthN
→ Session verification
→ Authorization
→ Purpose/privacy policy
→ Domain validation
→ DB constraints + RLS
→ Audit
```

## 3. Authorization

Use:
`Identity → Role → Permission → Resource ownership → Tenant → Purpose → Policy`.

Never trust client role/tenant IDs.

## 4. Supabase Security

RLS is required on exposed tables and should be tested with allow/deny assertions. Supabase's current guidance also distinguishes table grants from RLS policies, so both must be designed together. [Supabase Data API security](https://supabase.com/docs/guides/api/securing-your-api)

### Private-data RLS corrections (migrations 00047–00048)

The API currently uses its own Fastify sessions and authorizes in code; its
privileged database connection bypasses RLS. Database policies are a
defense-in-depth boundary for future direct JWT/PostgREST access, **not** a
substitute for API authorization.

- Migration 00047 corrects profile-id versus auth-user-id comparisons for
  messaging and notifications. It removes direct participant insertion,
  constrains message authorship and notification update columns, and replaces
  a recursive thread participant policy with a fixed-search-path,
  `SECURITY DEFINER` membership helper.
- Real PostgreSQL two-account tests exposed a second defect: an unqualified
  `user_id` in the notification-preference subquery bound to the inner
  `profiles` table, denying legitimate owners. Forward-only migration 00048
  explicitly uses `notification_preferences.user_id`.
- `tests/pg/private-data-rls.test.ts` runs under transaction-local
  `authenticated` role and JWT subject. It checks owner reads/writes,
  cross-account denials, absent-claim denials, membership insertion,
  sender impersonation, and notification field restrictions.
- Migration 00069 (ADR-055) removes the rules with the same id mix-up from the
  course and skill-freshness tables, so only the API reads and writes them. What was
  public stays public. `tests/pg/identity-keys.test.ts` checks both.
- The CI build checks synthetic server-secret values are absent from the
  shipped web bundle. This is **not** a substitute for scanning real
  deployment assets, repository history, or rotating compromised credentials.

Do not enable direct database access solely because these tests pass. Verify
production grants, all additional permissive policies, function ownership,
and the actual identity mapping in the deployed Supabase project first.

### Deployment safety boundaries (2026-10-18)

- Automated interview code execution is a development/test **simulation**, not
  a sandbox. The API refuses this endpoint with `SERVICE_UNAVAILABLE` in
  staging/production until a real isolated executor and abuse controls exist.
- Work-history badge scoring counts independently endorsed skills only, not
  skills entered by a candidate; any change to this trust policy requires
  owner review before merge.
- Public privacy/security inboxes are configured via build-time
  `VITE_PRIVACY_EMAIL`/`VITE_SECURITY_EMAIL` only after ownership and
  monitoring have been verified. No unsupported response SLA is advertised.
  The legal pages remain **unapproved drafts** and do not pass a launch gate
  merely because addresses are configured.

## 5. Threat Model

Primary threats:
- broken object-level authorization;
- broken function-level authorization;
- account/session compromise;
- tenant isolation failure;
- SSRF;
- XSS/CSRF;
- unsafe file upload;
- webhook replay;
- rate-limit bypass;
- secret leakage;
- supply-chain compromise;
- prompt injection;
- AI data leakage;
- assessment cheating;
- billing replay/double effects.

## 6. Sensitive Data

```text
PUBLIC
INTERNAL
PRIVATE
SENSITIVE
RESTRICTED
NEVER-EXTERNAL
```

Assessment answer keys, provider secrets, access tokens and security internals are never sent to external AI.

**Encryption of single fields.** Not built. The first plan (former SSOT §15.5) named the AI key, phone number, tax ID, raw résumé text and billing event payload, each under its own key. The AI key had it until 2026-12-24; such keys can no longer be saved (ADR-056). For everything else, the database disk and the backups are what protect them. Before a feature stores a tax ID, an interview recording, an identity document, a date of birth or a disability note, decide how that field is encrypted.

## 7. File Security

```text
UPLOAD
→ validate size/type
→ MIME/content inspection
→ malware scan where needed
→ isolated storage
→ access policy
→ signed delivery
→ lifecycle
```

## 8. API Security

- Zod validation at boundary.
- Allow-listed filters/sorts.
- Rate limiting.
- Idempotency.
- CSRF strategy aligned to auth transport.
- Secure headers.
- CORS allow-list.
- No stack traces to clients.

### Session signing key

Session tokens are `base64url(payload).base64url(HMAC-SHA256(payload))`, where the
payload carries `userId`, `email`, and `roles`. The signature proves who the caller was
when the token was issued; for any account the API knows, `resolveSession`
(`apps/api/src/server.ts`) then applies the account's **current** roles and status on
every request (see "Account state" below). With durable storage (`STORAGE=pg`, required
in production) a token for an identity with no account row is refused ("This account no
longer exists."). Memory storage, used only in development and tests, still lets such
tokens keep their signed claims — the test suites mint platform-admin tokens that way —
so the signing key remains a full privilege boundary there.

- The key is `process.env.TOKEN_SECRET` and **must be at least 32 characters** in any
  deployed environment. `validateServerEnv()` enforces the length when it is set.
- There is **no hardcoded fallback key**. If `TOKEN_SECRET` is unset, the domain layer
  generates a random per-process key, so tokens remain unforgeable but do not survive a
  restart. A committed constant would let anyone read a valid signing key out of the
  source tree and mint a `platform_admin` token.
- Generate a key with:
  `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
- Regression coverage: `tests/security/api-security.test.ts`, describe block
  *"SEC: Session signing key is not a committed constant"*, asserts that a token signed
  with the former hardcoded literal and with other guessed secrets is rejected.
- Any component that mints tokens out of band (test harnesses, scripts) must set
  `TOKEN_SECRET` for the API process as well; see `test-secrets.mjs`.
- Deployed (`NODE_ENV=production` or `staging`), the API refuses to start without
  `TOKEN_SECRET`, with `STORAGE=memory` or with the local default `DATABASE_URL`;
  production also refuses localhost CORS and `BILLING_MODE=simulated` —
  `productionConfigProblems()` in `packages/config`. Both deployed environments send a
  Content-Security-Policy on **API responses** and hide internal error messages from
  clients (`isDeployed()`). Caddy adds the page's own CSP, HSTS and Permissions-Policy (GAP-001).

### What a moderator can read

A moderator reads one private message only when a person who received it reports it (GAP-295,
`reportedMessage` and `moderatorView` in `apps/api/src/moderation-routes.ts`): the message and its author,
never the rest of the conversation. A report by anyone else, or by the author, shows nothing,
because a report accepts any ID. These reads are not logged.

### Ending sessions

Tokens are stateless, so a session can only be ended by a rule the API checks on every
request. Changing a password (`POST /api/v1/auth/password`: current password required,
throttled per account like login) sets `users.sessions_valid_after`; `resolveSession`
refuses every token issued before it, and the response carries a fresh token so this
device stays signed in. Tokens record their issue time in whole seconds, so the cut-off
is the start of the next second — a token minted earlier in the same second is refused
too. Suspended accounts may change their password. User-record writes carry `base`, so a
concurrent login re-hash or moderation action computed from the old record cannot
restore the old password (`tests/pg/concurrency.test.ts`).

- **Sign out of other devices** (`POST /api/v1/auth/sign-out-others`, profile page) uses
  the same cut-off without changing the password; this device gets a fresh token.
  Allowed for suspended accounts.
- **Sign-out** ends this session on the server, not only in the browser (OWASP ASVS
  V3.3.1). Every token carries a random `sessionId`; `POST /api/v1/auth/sign-out` records
  it in `revoked_sessions` (migration 00046) until the token would have expired, and
  `resolveSession` refuses it on every route. Expired rows are pruned on each new
  sign-out. The web app clears its copy first and sends the request with `keepalive`,
  so being offline never keeps anyone signed in locally — but then the server copy
  lives until expiry. Tokens minted before session ids existed (before 2026-10-11)
  cannot be singled out; sign-out reports `ended: false` for them and they expire
  within 24 hours. Coverage: `tests/security/session-sign-out.test.ts`,
  `tests/pg/concurrency.test.ts` (survives a restart), e2e `account-security`.
- **Telling the person:** when a session ends on its own, the web app shows the API's
  reason once on the sign-in page (tab-scoped `sessionStorage`, rendered as text).

### Account state

- Suspended or banned accounts are confined to reading their session and profile,
  changing their password, signing out, viewing their reports, appealing, and exporting
  or erasing their data (`RESTRICTED_SESSION_ROUTES`); every other route
  returns 403. Erased accounts have no credential (`!erased`) and every token for them
  returns 401. Role changes apply on the next request.
- Coverage: `tests/security/core-authz.test.ts` "account state is enforced on every request".

### Passwords and credential endpoints

- PBKDF2-SHA512, 210,000 iterations, per-user salt, stored as
  `pbkdf2-sha512$<iterations>$<salt>$<hash>`; older hashes are upgraded on the next
  successful login. Unknown-email logins run a decoy hash so response time does not
  reveal whether an account exists.
- When deployed, a new password (sign-up, change, reset) that is known from a breach is refused
  (T-108, ADR-031). `apps/api/src/breached-passwords.ts` sends the first five characters of its
  SHA-1 to `api.pwnedpasswords.com`, never the password, the full hash or who is asking. If the
  service fails or takes more than 2 seconds, the password is allowed and a warning is logged.
  Existing passwords are not checked. A reset checks before it uses up the link.
  `tests/integration/breached-passwords.test.ts` uses a stand-in. On 2026-12-23 the lookup was
  also run by hand against the real service: a leaked password was found, a random one was not.
- Login is rate-limited per client IP + email (`AUTH_RATE_LIMIT_MAX_REQUESTS`, default 10 per
  15 minutes) and sign-up per client IP at twice that (default 20), on top of the global limiter.
- Failed sign-ins are also counted per account (email) across every client address
  (`AUTH_ACCOUNT_FAILURE_MAX`, default 50 per 15 minutes; in memory, per process). Successes
  are not counted and clear the count, as does a password change. Unknown emails are counted
  the same way, so the 429 does not reveal which addresses are registered.
- Global limiter: 300 requests per minute per signed-in account (keyed by the verified
  token's user id), or per client address for anonymous and invalid-token callers (every limit counts an
  IPv6 address by its /64, GAP-329), so a
  forged token buys no budget. Health checks are exempt. Behind a proxy set `TRUST_PROXY`,
  or every anonymous caller shares the proxy's bucket. A throttle answers 429
  `RATE_LIMIT_EXCEEDED` with a plain message and `Retry-After` in every environment.
  (The former default — 100 per 15 minutes per address — locked a normal user out after
  about 20 page views; found by driving the running app with Reticle on 2026-10-10.)

### Verification credentials (the product's trust boundary)

A verification tier is only as strong as the proof behind it, so the person being
verified must never hold the proof.

- **Corporate email:** a single-use 6-digit code is emailed to the address; only a
  hash made with a server key is stored (`work_history_email_challenges`, key from
  `deriveWorkEmailCodeKey`), so the table alone does not allow guessing the code. It expires
  after 15 minutes and allows 5 wrong attempts. Until the email is sent, its queued job
  holds the code itself. The code is never returned to the browser that asked for it.
- **References:** the referee's one-time token is delivered only to the referee; only
  its SHA-256 is stored (`employment_references.token_hash`), submission requires it,
  and it dies on use. The candidate never sees it.
- **Concurrency:** both checks are check-then-act; `persist()` refuses a write whose base
  record changed or has another write in flight, and Postgres re-checks the decisive
  columns, so concurrent guesses cannot be folded into one attempt
  (`tests/pg/concurrency.test.ts`).
- **At rest in the job queue:** the email job carries the code/token until delivered;
  every terminal job transition strips `token` and `code` from the payload.
- **When the role goes away:** removing a role (`DELETE /api/v1/candidates/work-history/:id`,
  owner only) or erasing the account deletes its references and open email check and
  cancels their still-queued emails (credentials stripped), so a referee is not emailed
  a dead link on behalf of someone who withdrew the request. Best effort: an email the
  worker has already picked up still goes out (`tests/integration/work-history-removal.test.ts`,
  `tests/pg/work-history-removal.test.ts`).
- **Delivery:** development uses the dev outbox; deployed environments support the opt-in Brevo adapter in `apps/worker/src/email/brevo.ts`. Live mailbox delivery and sender approval remain unverified. Without configured delivery, the work-email and reference creation endpoints fail closed; the password-reset request gives its usual 202 answer but stores no token and queues no job (GAP-004, closed). Queue idempotency does not establish exactly-once handler execution; see [ARCHITECTURE §18](../ARCHITECTURE.md#18-asynchronous-behavior).

### Object-level authorization

Every route that loads a record by id must check the caller's relationship to it
(owner, organization member, participant, admin) — "signed in" is not enough. The
adversarial review of 2026-10-10 found the interview-assessment routes acting for any
signed-in user (including moving another company's job application through a
scorecard); they are now scoped to the hiring team and the assessed candidate
(`tests/security/core-authz.test.ts`, "interview assessments are scoped…"). Being the
assigned interviewer gives access only while that person is a member of the hiring
organization (`interviewAccess` in `apps/api/src/interview-routes.ts`).

Messaging follows the product rule: a conversation can be started
only between connected people, or between a candidate and a member of the hiring
team of a job they applied to (`mayStartConversation`); before 2026-10-11 any
signed-in user could message any profile. Only participants can read or post, and
erasing an account deletes the person's messages
(`tests/integration/messaging-rules.test.ts`, `tests/pg/messaging.test.ts`).
The recipient's message preference is also enforced (`assertRecipientAcceptsMessages`;
see "Controls as built" above and `tests/integration/security-fixes.test.ts`).

## 9. Webhooks

Verify provider signature + timestamp/replay window. Record provider event ID and make handling idempotent.

### Billing webhook — signed (closed 2026-10-10)

`POST /api/v1/billing/webhook` rejects every request that does not carry

```text
x-talentsphere-signature: t=<unix seconds>,v1=<hex HMAC-SHA256(BILLING_WEBHOOK_SECRET, "<t>.<raw body>")>
```

with `t` within 300 seconds of the server clock (constant-time comparison over the exact
bytes received). With no `BILLING_WEBHOOK_SECRET` configured the endpoint refuses
everything (503) rather than trusting callers. Duplicate event ids are idempotent.
Coverage: `tests/security/api-security.test.ts` (unsigned, wrong secret, stale timestamp,
tampered body, valid).

**Caveat:** this scheme is TalentSphere's own and serves only `BILLING_MODE=simulated`
and tests. Real payments use the Stripe endpoint below; the two are never both the source
of paid access (`BILLING_MODE=disabled` is the default; `simulated` is refused in
production).

### Stripe billing (added 2026-10-23)

With `BILLING_MODE=stripe`:

- `POST /api/v1/billing/stripe-webhook` verifies Stripe's `Stripe-Signature` over the
  exact bytes received (SDK `constructEvent`, 5-minute tolerance). Missing, forged, stale
  or altered requests get 401 and change nothing.
- Stripe is the source of truth. A paid tier exists only after a signed subscription event
  at a price id in the server-side catalog, in `active`/`trialing` status. `past_due`,
  `unpaid`, `paused`, `incomplete` and `canceled` fall back to free. The Checkout success
  redirect grants nothing, and `POST /billing/subscribe` refuses paid plans.
- The client names a plan and cycle only; price ids come from `STRIPE_PRICE_*`.
- Events are recorded and applied in one transaction keyed by `(provider, event id)`;
  duplicates are no-ops, and an event older than the newest applied one is skipped
  (Stripe does not guarantee order).
- Account erasure deletes the Stripe customer first (a Stripe outage stops the erasure
  before anything else changes, so it can be retried) and then the local billing rows. While
  `BILLING_MODE` is not `stripe`, a customer created earlier stays at Stripe; the API only
  logs that, and someone must delete it in the Stripe Dashboard.
- Personal data sent to Stripe: the account email and user id (metadata). Stripe holds card
  data; this API never sees or stores it.
- Billing tables have RLS on. Only `stripe_customers` has `REVOKE ALL FROM PUBLIC`
  (migration 00052); `subscriptions`, `invoices`, `entitlements` and `billing_events` keep
  owner `SELECT` policies (00014) and lose only INSERT, UPDATE and DELETE for `anon` and
  `authenticated` (00053). The API's privileged connection bypasses RLS either way.
- Provider failures return a generic 503; details go to the server log without secrets.

`scripts/check-client-secrets.mjs` scans the browser bundle for the Stripe secret key and
webhook secret (GAP-010). A full refund of the charge that paid for the current period ends
the paid subscription (`billing-stripe.ts`, the `refund` case); partial refunds, refunds of
an earlier period, disputes and voided invoices are recorded or ignored and change no access.
Coverage: `tests/unit/stripe-billing-domain.test.ts`, `tests/integration/stripe-billing.test.ts`,
`tests/pg/billing.test.ts`, `tests/unit/production-config.test.ts`.

## 10. AI Security

Before any provider call:
1. authenticate;
2. resolve entitlement;
3. classify data;
4. inspect assessment context;
5. evaluate policy;
6. minimize context;
7. invoke provider;
8. validate output;
9. record provenance.

## 11. Assessment Security

AI restrictions must be inherited by all AI routes. Protected answers are never returned to clients.

## 12. Security Testing Baseline

Use OWASP ASVS 5.0 and OWASP API Security Top 10 as the verification frameworks. **Status:** this names the reference frameworks only. No ASVS verification level or scope has been approved by the owner ([open decision](../governance/GOVERNANCE.md#9-decisions-about-documentation)), no per-requirement ASVS mapping exists in the documentation (a few source comments and security tests cite ASVS items, which is not a mapping), and no assessment or certification has been performed. Do not describe the application as ASVS-compliant or as meeting any level. [OWASP ASVS](https://asvs.owasp.org/) and [OWASP security projects](https://devguide.owasp.org/en/02-foundations/05-top-ten/)

## 13. Incident Response

The levels, the steps when personal data was exposed, and requests from authorities are in [OPERATIONS §6](OPERATIONS.md#6-incident-lifecycle). Evidence is saved before anything is restarted or cleaned.

## 14. Privacy

This section records what the product does with personal data, for the people who run it and for counsel. It makes no claim of legal compliance. The published notice is `apps/web/src/pages/PrivacyPage.tsx`, a draft that no lawyer has reviewed (T-002). Which laws apply depends on the launch countries, which are not decided. For India that is the DPDP Act and its Rules, with their staged start dates ([MeitY documents](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa)).

### Why the product uses personal data

Features of the first release only. The legal basis of each row is for counsel; the draft notice names bases that nobody has confirmed.

| Purpose | Data | Who receives it | Features |
| --- | --- | --- | --- |
| Account, sign-in and security | Name, email, password hash, session records, IP address in logs and sign-in limits, security events | Brevo, for password-reset mail | F-01, F-21 |
| A profile and its evidence | Name, headline, biography, location, skills, evidence links | Whoever the person's visibility setting allows | F-12, F-60, F-84, F-96 |
| Résumés | Résumé text, uploaded files, exports | Only the person | F-13 |
| Checking work history | Employer, title, dates, work email address, the referee's name, email and answers | The work mailbox and the referee, through Brevo. The hiring team of a job the person applied to sees each role with its dates and level, and whether an email was confirmed (`rolesForReviewers`), never the address, the referee or the answers. The candidate can read the answers | F-94 |
| Applying and hiring | Application, cover letter, attached evidence, status, the team's notes and rejection reason | The hiring team of that company, whatever the visibility setting is. The person does not see the rejection reason. After a withdrawal the team keeps only the name, the status and the dates (GAP-373), and the records of the parked interview and feedback tools | F-04, F-05, F-06, F-25, F-36, F-56 |
| Messages and notices | Messages between two people, notices, preferences | The other person. A moderator, only for a message that its receiver reported | F-10, F-14 |
| Safety | Reports with free text, decisions, appeals, admin actions | Moderators and platform admins | F-17, F-24 |
| Handling requests | Export and deletion requests and their dates | The person | F-15 |

There is no advertising, no sale of data and no third-party analytics (ADR-030). No automated decision rejects or ranks a person: people move every application.

### Who processes data for us

| Processor | Role | Personal data | Safeguard and state |
| --- | --- | --- | --- |
| Oracle Cloud | Host, database disk, object storage, backups | All of it | One region, not chosen yet. Backups are encrypted with a key kept elsewhere. Account not set up (T-004) |
| Brevo | Sends mail | Address, name in the text, one-time codes and links | Off until configured (T-001). Accepts, does not confirm delivery |
| Cloudflare | DNS, and forwarding of the privacy and security inboxes | Mail that people send to those addresses | Planned (ADR-030). The proxy stays off, because it would see all traffic |
| healthchecks.io, UptimeRobot | Monitoring | None expected | Planned |

Stripe is off for the launch (ADR-027). No AI provider is connected, and the AI routes answer 404 when deployed, except `GET /ai/usage`, which only returns the caller's own counter. Sentry and Supabase are not used. Adding a processor needs the owner and a change to the notice first.

### Retention and rights

- **How long:** the only limits in code are in [DATABASE](../engineering/DATABASE.md#retention-and-what-remains-after-erasure). Everything else is kept while the account exists. Decided on 2026-12-24 ([ADR-054](../engineering/DECISIONS.md#adr-054--owner-decisions-before-launch-age-kept-records-database-and-alerts)): invoices stay after an erasure, and the text of a report goes once its case is over. Decided the same day ([ADR-056](../engineering/DECISIONS.md#adr-056--sign-in-history-how-long-records-are-kept-and-what-an-erasure-removes)): limits for audit entries, sign-ins, finished imports and the words of a case. Payment events go after 13 months. How long invoices are kept is not decided (R-09b).
- **Backups:** nightly copies are kept 14 days and weekly ones 4 weeks (ADR-025, ADR-056), so erased data is gone from every backup 28 days after the erasure. The notice says so. After a request with the 14-day cancel window that can be day 42, and ADR-024 promises 30 days: question 4 for counsel covers it. The owner sets the rule on the bucket (GAP-026).
- **After a restore,** erased accounts come back and are erased again before the API takes traffic. For that, file storage keeps the id of each erased account and the time (ADR-024). With local file storage, losing the host also loses the records made since the last backup.
- **Rights:** a copy and a deletion are on the Profile page. Correcting, restricting, objecting, and requests from people without an account are handled by a person ([OPERATIONS §7](OPERATIONS.md#a-privacy-request)).
- **Withdrawing consent to AI use** (`aiDataUsageConsent`, off by default and shown on no screen) stops the assistant from reading skills at the next question. It removes nothing from earlier conversations, which live in memory only.
- **The notice is incomplete:** it does not say that moderators can read a reported message, or that a candidate can read the answers of their referees. The reference form tells the referee (GAP-377).

### Questions for counsel (T-002)

1. Which countries and which kinds of customer does the launch cover?
2. Is TalentSphere the controller, a processor for employers, or both, and for which data?
3. What is the legal basis of each purpose above, and where is consent needed? Must acceptance of the terms be recorded? No record exists today.
4. How long are audit, billing, hiring, moderation, consent and rights records kept? The product uses two years for audit entries and one year for the words of a moderation case since 2026-12-24 (ADR-056). Is 28 days in backups after an erasure acceptable? SSOT §15.9.2 asks for two years for hiring decisions, which conflicts with erasure.
5. Does matching or evidence scoring count as a regulated automated decision or a high-risk AI system?
6. What is the minimum age? The product uses 16 since 2026-12-24: sign-up checks a date of birth and does not keep it (BR-272).
7. Are work-email checks and references "background screening" under any law that applies?
8. Who must be told of a breach, and by when? Is an impact assessment (DPIA) needed before launch, as SSOT §15.9.1 says?
9. Which accessibility standard must be met and documented?
10. May audit rows, and the record that an account was erased, keep the ID of an erased person?
11. What does the notice have to say about browser storage and data leaving the country?
12. Do online-safety laws apply to messages, profiles and job posts (EU Digital Services Act, UK Online Safety Act), and what do they ask of reporting, statements of reasons and appeals?
