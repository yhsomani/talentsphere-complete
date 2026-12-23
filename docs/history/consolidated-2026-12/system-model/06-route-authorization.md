# System model 06 — Route authorization and persistence (second coverage pass)

> **Historical since 2026-12-23.** Who may call each route is now the Access column of [API_CONTRACTS.md](../../../engineering/API_CONTRACTS.md#who-may-call-a-route), read again from the code. This file is kept for the findings CF-31 to CF-45 and their evidence. Its salary floor of 3 people is out of date: the rule is 10 (ADR-028).

> **Re-audited 2026-12-01 against `apps/api/src/durability.ts` (GAP-111, R-80).** The P/M column below now matches `DURABLE_ROUTES`. The evidence column no longer cites `server.ts` line numbers: the file shrank from about 11,000 to 7,461 lines as routes moved into `*-routes.ts` modules (ADR-022), so each finding names the file where its route lives today. Findings keep the wording of the pass that found them; a status note says where one has since changed.

Evidence: four read-only investigators each read the handlers for a share of the routes, then in `apps/api/src/server.ts`, and compared them with `apps/api/src/durability.ts`. The first pass ([`02-flows.md`](02-flows.md)) covered auth, jobs and applications, work history, billing and boot. Together the two passes cover most route groups; route groups not listed here were not read. Status of each claim: **Reported** (investigator cited a line) unless marked **Fixed** or **Tested**.

Legend: Auth = anonymous (anon), signed in (any), or a role. Check = the role or ownership test the handler makes. P = durable in PostgreSQL, M = memory only (lost on restart, response carries `x-talentsphere-durability: ephemeral`). Several routes labelled ephemeral also write durable rows; those are noted.

## Fixed in this pass (each has a test)

| Route | Defect | Fix |
| --- | --- | --- |
| `GET /courses/:id` | Returned unpublished courses, including lesson text, to anyone. | Visible only to the course's instructor and platform admins; everyone else gets 404. Tested in `lms-courses.test.ts`. |
| `POST /skills/:skillId/forecast/generate` | Route comment says "Admin / Recruiter" but any signed-in account could replace the cached forecast everyone reads. | Requires `recruiter`, `hiring_manager` or `platform_admin`; 403 otherwise. Tested in `skill-forecasting.test.ts`. |
| `POST /alumni/groups/:id/join` | A joiner could ask for `role: moderator` and receive it. | 403 unless the caller administers the institution. Tested in `alumni-networks.test.ts`. |
| `POST /skills/endorsements` | Accepted any recipient id, including one that is not a user. | 404 for an unknown recipient. Tested in `peer-credibility.test.ts`. |
| `POST /reputation/organizations/:id/reviews` | `isVerifiedEmployee` was taken from the request body. | Set only from the reviewer's membership of the organization. Tested in `employer-reputation.test.ts`. |
| `POST /skills/:skillId/market-signals` | Any signed-in account could post market data (earlier pass, CF-12). | Platform admin only. |
| `POST /recruiter/talent-pools/:poolId/members` | The stealth check read `profile.isStealthMode`, a field nothing sets, so a candidate who declared stealth could be pooled without applying (CF-44). | Uses the same stealth rule as `mayProfileCandidate` (declared segment or setting). Tested in `talent-pool-intelligence.test.ts`. |
| `POST /certificates/:certificateNumber/revoke` | The linked course-completion evidence stayed on the record after revocation (CF-41). | It is revoked with the certificate (`revokeEvidenceOfCertificate`); repeat-safe. Tested in `certificate-verification.test.ts`. |

## Findings from this pass (fixed, decided by the owner, or waiting on counsel where noted)

Disposition on 2026-12-08: CF-34, CF-38, CF-41, CF-44 and CF-45 are fixed; CF-35, CF-36, CF-39, CF-40 and CF-42 are fixed or closed by owner decision (GAP-247 to GAP-251); CF-37's single-account hole is fixed (GAP-252) and its floor is 10 people since 2026-12-22 (ADR-028); CF-31 and CF-32 are fixed by server-issued XP (GAP-254); CF-33 and CF-43 carry an owner decision in their last column, with CF-43's durability backlog in progress (interviews and salaries are durable, GAP-255 and GAP-256).

| ID | Finding | Evidence | Disposition |
| --- | --- | --- | --- |
| CF-31 | `POST /gamification/claim-activity` lets any account award itself XP and badges: arbitrary `referenceType`, `referenceId` and amount 1 to 200, deduplicated per pair and capped at 200 per day. A fresh reference id each time still counts toward badges and the leaderboard. | `gamification-routes.ts`; `packages/domain/src/gamification.ts` | **Fixed 2026-12-08 (GAP-254):** the route is removed. XP is issued only by server events through `createXpAwarder` (course completion, challenge submission), once per reference, 200 XP a day. |
| CF-32 | Challenge and course XP follow a different rule from the documented per-reference idempotent cap (BR-25): repeat passes earn XP until a lifetime cap of 200, and neither path updates the gamification profile that `/summary` and the leaderboard read. | `challenge-routes.ts`, `server.ts` (lesson completion); `packages/domain/src/assessment.ts` | **Fixed 2026-12-08 (GAP-254):** challenge and course XP now go through the same awarder as every other XP, so BR-25 holds (one award per reference, 200 XP a day) and the gamification profile, badges and leaderboard update with them. |
| CF-33 | `POST /settings/erasure/execute` never checks the 30-day grace period the UI and SSOT promised; any signed-in account can anonymise immediately. The request, status and cancel routes are cosmetic once execute is called. | `server.ts` (`POST /settings/erasure/execute`) | By design since ADR-024: execute is the immediate path and needs the current password; the 14-day window applies to the request flow (GAP-012). The scheduled executor is tracker T-002. **Owner decision 2026-12-08:** unchanged; ADR-024 stands. |
| CF-34 | `GET /activity/users/:userId/score` lets any signed-in user read any user's score, band and streak, ignoring the `showActivity` setting that the analytics route respects. | `activity-routes.ts` | **Fixed** (C-26): `canViewActivity` applies profile privacy and the `showActivity` setting. Re-verified 2026-12-08. |
| CF-35 | The AI data-consent setting ("Allow TalentSphere AI to use my profile data") was not checked on any AI route. The tier is derived from the stored subscription. `POST /ai/assistant/query` skips the quota and the prompt firewall. | `ai-routes.ts`, `server.ts` (`/ai/assistant/query`) | **Fixed 2026-12-08 (GAP-251).** Owner decision: profile data (the user's skills) reaches the career assistant only when `aiDataUsageConsent` is true (default false); a withdrawal applies to the next question. `/ai/assistant/query` echoes the prompt and reads no profile data, so consent does not apply there; the shared `ai` budget (20 per window) covers it. No external AI provider is called. |
| CF-36 | Anonymous reads: `GET /feedback/aggregate-insights` (cross-organization feedback counts, suppressed under 10), `GET /salaries/benchmarks` (k 5), `GET /salaries/company/:name` (k 3, below the benchmark k), `GET /reputation/organizations/:id`, `GET /reputation/organizations/:id/reviews`, instructor reputation. | `application-feedback-routes.ts`, `salary-routes.ts`, `employer-reputation-routes.ts`, `instructor-reputation-routes.ts` | **Closed 2026-12-08 (owner decision, GAP-249).** The public surface stays: every cohort is k-anonymous and `publicEmployerReview` already strips `reviewerId` (this row was stale on that point). Salary company summaries kept BR-180's floor of 3 until 2026-12-22, when the owner raised it to 10 (ADR-028). |
| CF-37 | Salary cohorts can be filled by one account: reports are auto-verified unless an outlier, self-reported counts, 5 reports a day. The company summary floor is 3 reports, which equals one person's pay at a median of 3 values; **BR-180 sets that floor at 3**, so raising it would override an approved rule (an attempt was reverted when its test failed). | `salary-routes.ts`; `packages/domain/src/salary-intelligence.ts` | **Fixed in part 2026-12-08:** the company summary now counts people, not reports (one account's reports collapse to its latest), so a single account can no longer fill a cohort (GAP-252). **Closed 2026-12-22 (owner decision):** the k = 3 override in BR-180 is withdrawn and the floor is 10 people, as for every other pay figure (ADR-028). |
| CF-38 | `isVerifiedEnrollment` on instructor reviews is still accepted from the request body, and instructor reviews are unlimited per user. (The employer flag is fixed, see above.) A server-side check was written and reverted because the API exposes no way to test it. | `instructor-reputation-routes.ts` | **Fixed**: the flag is derived from the reviewer's enrollment on the server (`instructor-reputation-routes.ts`); a body value is ignored. Re-verified 2026-12-08. Instructor reviews per user remain unlimited. |
| CF-39 | Warm-intro paths: any signed-in user can query paths to any user across the accepted-connection graph; connection requests had no rate limit or block check. | `warm-intro-routes.ts`, `connection-routes.ts` | **Closed 2026-12-08 (GAP-247, GAP-249).** Owner decision: path queries stay open to signed-in users, because the domain already honours the introducer opt-out and block list and the queries are now rate limited (30 per window). Connection requests are rate limited (30 per window) and refused, like a closed inbox, when the recipient blocked the sender. |
| CF-40 | `POST /skills/endorsements` ignored the connected-peer rule (BR-131, `SSOT.md` Permissions line). | `endorsement-routes.ts`; `packages/domain/src/peer-credibility.ts` | **Fixed 2026-12-08 (GAP-248):** an endorser with no accepted connection to the recipient gets 403 `FORBIDDEN`. The profile-id mix-up that stopped the specialization bonus was fixed earlier (GAP-223). The second-degree proximity boost stays unreachable under BR-131 (still open in `SSOT.md`). |
| CF-41 | Revoking a certificate does not revoke its linked evidence, which stays authority-verified and still verifies through `/verify/:hash`. Course-completion evidence is persisted while the certificate, enrollment and XP are not. | `server.ts` (`POST /certificates/:certificateNumber/revoke`) | **Fixed 2026-12-08**: revoking a certificate revokes its linked evidence (see the table above). |
| CF-42 | Maintenance mode only changed diagnostics output and blocked no traffic. | `server.ts` (`POST /admin/maintenance`, the maintenance `onRequest` hook) | **Fixed 2026-12-08 (GAP-250).** Owner decision: while on, every write answers 503 `SERVICE_UNAVAILABLE` with `retry-after: 300`; reads, `/admin/*`, `POST /auth/login`, `POST /auth/sign-out` and the signed Stripe webhook stay open. The flag already survived a restart (ADR-042). |
| CF-43 | In memory only, although the UI offers them: warm intros, AI conversations, activity, analytics, reputation, talent pools, alumni, referrals and job templates (issue #48). Resumes, connections, portfolio, courses, certificates, challenges and moderation reports and appeals were on this list and are durable since plan TS-03; interviews are durable since GAP-255 and salaries since GAP-256. | `apps/api/src/durability.ts` (`DURABLE_ROUTES`) | **Owner decision 2026-12-08:** accepted as a durability backlog, one module per PR in the order interviews, salaries, then the rest. Interviews (GAP-255) and salaries (GAP-256) are done; until the rest are, those routes carry the `ephemeral` label (`x-talentsphere-durability`). |
| CF-44 | Alumni and referral trust: alumni affiliation verification trusts the unverified account email; talent-pool stealth checks read a field (`isStealthMode`) not confirmed to be set; referral create passes `resumeId` through without an ownership check. | `alumni-routes.ts`, `talent-pool-routes.ts`, `referral-routes.ts` | **Fixed**: referral create checks resume ownership (`assertOwnedResume`, GAP-228); alumni affiliation no longer treats the unconfirmed email as proof (C-16); the pool stealth check is fixed 2026-12-08 (see the table above). |
| CF-45 | "Any organization membership" authorizes interview questions and scorecards, talent pools (6 routes), employer metrics, job templates and referrals, in addition to the job and applicant routes in CF-14. The member's role is never read. | `interview-routes.ts`, `talent-pool-routes.ts`, `employer-reputation-routes.ts`, `job-template-routes.ts`, `referral-routes.ts` | **Fixed 2026-11-27** with CF-14: each route now checks the member's role through `packages/domain/src/org-roles.ts` (ADR-032). |

## Route tables

### Jobs, applications, organizations, work history, billing, auth
See [`02-flows.md`](02-flows.md) (F2 to F5) and the [condition matrix](03-conflicts-conditions-audit.md#system-model-04--condition-and-business-rule-matrix) (formerly `04-conditions.md`).

### Messaging, notifications, AI, resumes, portfolio, connections, warm intros, saved searches (all signed in unless noted)

| Routes | Check | P/M |
| --- | --- | --- |
| `GET/POST /threads`, `/threads/:id`, `/threads/:id/messages`, `/threads/:id/read` | participant check on every by-id route; starting a conversation needs an accepted connection or an application link (`mayStartConversation`); sending also needs the recipient's message preference to allow the sender, except during an open application (`assertRecipientAcceptsMessages`) | P |
| `GET /notifications`, `/summary`, `POST /mark-read`, `GET/PATCH /preferences` | own records only | P (a default preference is created in memory on first read) |
| `POST /ai/assistant/query` | any signed-in; assessment prohibition and the shared `ai` request budget; no daily quota | M |
| `POST /ai/career-assistant/chat` | assessment prohibition, prompt firewall (2000 characters; injection patterns rejected), daily quota from the stored subscription (free: 5 requests and 5,000 tokens, see [PRICING](../../../PRICING.md)), conversation ownership | M |
| `POST/GET /ai/conversations`, `/:id`, `GET /ai/usage` | own | M |
| `POST/GET/PATCH /resumes`, `/:id`, `/:id/export`, `/:id/exports`, `DELETE /resumes/exports/:id` | owner (`userId`) | P (since ADR-038) |
| `POST /connections/request`, `GET /connections`, `/status/:id`, `POST /:id/respond`, `/:id/withdraw`, `DELETE /:id` | respond: recipient only; withdraw: sender only; delete: either party | P |
| `/networking/warm-intros/*` | own lists; request rate limit and block list in the domain; detail visible to requester, introducer, approved target or admin | M |
| `POST/GET /portfolio/projects`, `PATCH/DELETE /:id` | owner; reads use `canViewPortfolioProject` (anon may read public projects; `recruiters_only` passes for any recruiter) | P (showcase P) |
| `GET/POST/PATCH/DELETE /jobs/saved-searches*` | owner | P |

### Evidence, skills, courses, learning, challenges, gamification, certificates

| Routes | Check | P/M |
| --- | --- | --- |
| `POST /evidence`, `GET /evidence/mine`, `/:id`, `/subject/:id`, `POST /:id/verify`, `/dispute`, `/revoke`, `GET /:id/verify-public` | create: own profile; verify needs the role for the target level (peer: staff or confirmed referee; institution: institution admin, instructor or admin; authority: admin or verification staff); public proof is anonymous and carries no personal data | P |
| `GET /skills`, `POST /skills`, `/skills/relationships` | list anonymous; writes platform admin | P (relationships and `GET /skills/:id/graph` durable since ADR-040; this cell said "relationships M" until re-checked against `DURABLE_ROUTES` on 2026-12-21) |
| `/skills/freshness*`, `/skills/:id/reverify` | own record; `refresh-all` platform admin | P (durable since ADR-040; this cell said M until re-checked against `DURABLE_ROUTES` on 2026-12-21) |
| `/skills/endorsements*` | endorsing: signed in, with an accepted connection to the recipient (CF-40); `GET /skills/endorsements/recipients/:id` works signed out and follows the recipient's profile privacy (`canViewProfile`, GAP-219) | M |
| `GET /skills/forecast/top-growth`, `/skills/:id/forecast` | anonymous | M |
| `POST /courses`, `/:id/modules`, `/modules/:id/lessons`, `/:id/publish` | instructor, course author or admin to create; course instructor or admin to change | P |
| `POST /courses/:id/enroll`, `/lessons/:id/complete`, `GET /:id/progress` | enrollment required; no enrolling in your own course | P |
| `GET /certificates/*`, `/verify/:hash` | anonymous (`/certificates/my` signed in) | P |
| `POST /certificates/:n/revoke` | admin or the course's instructor; writes a `certificate_revocations` row in the same transaction (GAP-024) | P |
| `GET /challenges*` | anonymous (hidden tests removed) | P |
| `POST /challenges` | domain: admin, instructor or course author | P |
| `POST /challenges/:id/start-session`, `/submit` | own profile and session | P |
| `GET /xp/ledger`, `/gamification/*` | own; leaderboard shows all display names and XP | M |
| `/learning/impact/*` | outcomes: enrolled learner, once per course; metrics anonymous with cohort floor 30; compute: instructor or admin | M |

### Admin, moderation, settings, search, analytics, activity

| Routes | Check | P/M |
| --- | --- | --- |
| `GET /health`, `/feature-flags` | anonymous | stateless / P |
| `GET/PATCH /profile/me`, `GET /profile/:id` | own; `canViewProfile` for others | P |
| `GET/PATCH /settings`, `POST /settings/export`, `/erasure/*` | own (see CF-33); execute needs the current password | P (`POST /settings/export` stays labelled M on purpose: its snapshot includes in-memory modules) |
| `GET /admin/users`, `PATCH /users/:id/status`, `/roles`, feature flags, audit logs, diagnostics, maintenance | `assertPlatformAdmin` (`platform_admin` only since GAP-043); an admin cannot suspend or demote themselves; role and status changes write their audit row in the same transaction (GAP-006) | P (diagnostics and maintenance M) |
| `POST /moderation/scan` | signed in since GAP-011, compute only | M (holds no state) |
| `POST /moderation/reports`, `GET /reports/my`, `POST /reports/:id/appeal` | own; the target is not checked for existence | P |
| `GET /moderation/reports`, `/:id`, `PATCH /:id/status`, `POST /:id/resolve`, `/appeals/:id/review` | moderator or admin; a ban needs two different admins; nobody decides a report they filed or that is about them or their content; an appeal is not reviewed by the appellant or the resolver, and only a platform admin lifts a ban | P |
| `GET /search*` | anonymous; profiles gated by `canViewProfile`; published jobs only | stateless (`GET /search`, `/search/autocomplete`, `/search/commands`); search history M |
| `POST /analytics/events` | anonymous allowed; honours the user's telemetry setting; `GET` events and KPIs admin only | M |
| `POST/GET /activity/*` | own (see CF-34 for the score lookup) | M |

### Interviews, reputation, recruiter, alumni, referrals, salaries, career, job templates

| Routes | Check | P/M |
| --- | --- | --- |
| `/job-templates*` | reads: any member of the organization; writes: an organization role that may manage jobs (owner, admin, recruiter; ADR-032) | M (instantiate writes a job) |
| `/interviews/*` | an organization role that may review candidates for create and list (ADR-032); participants for read; panel only for end, score and review; the candidate view strips private notes and hidden tests; code execution is simulated and returns 503 in production and staging | P (code run is stateless; a scorecard may move an application) |
| `POST /reputation/signals`, `/recovery/.../complete`, `/recalculate-all`, `/instructors/recompute` | admin or moderator | M |
| `GET /reputation/users/:id` | self, admin, or a hiring role for a user who applied to their organization | M |
| `/reputation/instructors`, `/organizations` | reads anonymous; writes any signed in (see CF-38) | M |
| `/recruiter/talent-pools*`, `/discovery/behavioral*`, `/talent-segmentation*` | pools: an organization role that may review candidates (CF-45 fixed, ADR-032); a global hiring role for discovery and segmentation, with a stealth check | M |
| `/alumni/*` | verified alumnus or institution administrator for directory, groups and mentorship | M |
| `/referrals/*` | referrer only to respond; candidate, referrer, organization member or admin to read | M (respond may tag an application) |
| `/salaries/*` | reports: any signed in, 5 per day; benchmarks and company summary anonymous | P |
| `/career/*` | transitions own; benchmarks, probability and pathways anonymous with 20-person floor | M |

## Not read

Per-route Zod schemas, `canViewProfile` beyond its first branches, the gamification badge tail, the bodies of several domain functions (`discoverWarmIntroPaths`, `computeEndorsementWeight`, `detectSalaryOutlier`), rate limiting, the error handler, storage SQL and tests for these groups.
