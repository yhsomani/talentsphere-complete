# Gap numbers cited by code (historical)

Code, tests and migrations cite `GAP-nnn` numbers from the gap register that the 25 December 2026
blueprint replaced. This table says what each cited number meant.

**History, not a status list.** A row describes the problem as it was first recorded in the text
recovered from git; many were fixed later, and none has been re-checked. The current
[gap register](../01-product/GAP_REGISTER.md) reuses 21 of these numbers with other meanings:
for a number cited in code, use this table.

| Number | What it meant |
| --- | --- |
| GAP-001 | The web page itself has no Content-Security-Policy, HSTS or Permissions-Policy. |
| GAP-002 | Register, login, password change and sign-out-others still return the session `token` in the JSON body, although ADR-019 moved the browser session into an httpOnly cookie. |
| GAP-003 | The API and worker connect as the PostgreSQL superuser in the Oracle compose file; no table forces RLS, so the policies in the migrations give no defence on the real access path. |
| GAP-004 | Password reset does not fail closed when email delivery is unconfigured: it answers 202 and enqueues a job that the worker then fails. |
| GAP-005 | Password change, reset and sign-out-others are audited only to an in-memory array; logins are not audited. |
| GAP-006 | Admin role and status changes are written, then audited in a separate step outside the transaction. |
| GAP-007 | Login rate limit is keyed on IP plus email, so varying the email bypasses it; every login runs a full PBKDF2 (210,000 iterations) on the 4-thread libuv pool. |
| GAP-008 | `TOKEN_SECRET` doubles as the file-URL signing key, and the signed download URL (with `signature=`) lands in request logs. |
| GAP-009 | `packages/domain/src/input-security.ts` calls itself the mandatory input firewall, but no production code imports it (only tests and the package index re-export). |
| GAP-010 | The client-bundle secret scan checks 5 names and misses `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `BREVO_API_KEY`, `S3_SECRET_ACCESS_KEY` and `BYO_AI_KEY_ENCRYPTION_KEY`. |
| GAP-011 | `POST /moderation/scan` is anonymous and accepts 10,000 characters; `GET /feedback/aggregate-insights` aggregates every organisation's feedback anonymously (suppressed below 10 per category). |
| GAP-013 | No idle timeout, MFA or sign-up email verification. |
| GAP-014 | Non-UUID path ids reach `uuid` columns unguarded in the file and saved-search stores (only the job-alert store guards). |
| GAP-022 | `profiles.user_id` and `org_memberships.user_id` have no foreign key to `users`; nor do `job_applications.referral_id` and `evidence.verified_by`. |
| GAP-023 | Mixed identity keys: several columns named `user_id` hold profile ids (`course_enrollments`, `course_certificates`, `thread_participants`, `notification_preferences`), while newer tables use user ids. |
| GAP-024 | `certificate_revocations` is never written: revocation is stored on `course_certificates` only, so `revoked_by` is lost. |
| GAP-026 | No retention purge for expired password-reset tokens or import batches (parsed personal data); no retention defined for audit logs, moderation records, billing events or backups; no scheduled erasure job. |
| GAP-027 | Deleting an organisation would cascade through jobs to candidates' applications and evidence links. |
| GAP-028 | About 15 foreign-key columns on cascade or lookup paths have no index; `job_alerts` has no uniqueness guard. |
| GAP-029 | The hosted-migration guard only scans files named `NNNNN_x.sql` while the runner applies any `.sql`, and it does not catch `SECURITY DEFINER` functions or grants to `anon`. |
| GAP-030 | 58 tables exist that no production SQL reads or writes, because their modules keep state in memory (AI, gamification, reputation, salary, interviews and others). |
| GAP-040 | At the audit, 106 routes (of 298 unique) kept state in process Maps (round 2 moved 14 of them to `DURABLE_ROUTES` and 2 to `STATELESS_ROUTES`, which leaves 90 by that count), and 44 more are parked behind flags. |
| GAP-041 | Background jobs are enqueued after the write commits, failures are logged and swallowed, and `dispatchJob` never passes the idempotency key the job store supports. |
| GAP-042 | Business rules are restated in route handlers (admin self-demotion, BR-173 question-bank access, referral 30-day window, BR-160/BR-189 publication thresholds, default role "Software Engineer", duplicated session checks in erasure resume). |
| GAP-043 | Role vocabulary drift: `assertPlatformAdmin` also accepts `admin`, `HIRING_ROLES` includes `employer`; neither is a valid role. |
| GAP-044 | The API does not use `packages/observability`; it builds its own logger with a different redact list. |
| GAP-045 | No route validates path parameters and no route uses Fastify schemas; params are cast. |
| GAP-046 | Admin user changes, data export and erasure execute write durable rows but carry the `ephemeral` durability header, because they are missing from `DURABLE_ROUTES`. |
| GAP-050 | The candidate cannot accept or decline an offer; only the hiring team can mark "hired". |
| GAP-053 | Durable application-draft APIs exist but the web app never calls them; the cover letter is lost on refresh or a 401 redirect. |
| GAP-054 | Uploads cannot work in any deployed variant: no compose file configures ClamAV or persistent file storage, so the file API returns 503 when deployed, and there is no upload screen. |
| GAP-060 | The web app never reads the `x-talentsphere-durability` header. (At the time of the audit) only Resumes and Skills warn users; Career readiness, Network search, Admin and data export call ephemeral routes silently. |
| GAP-061 | `/assessments` has no entry point; Portfolio, Resumes, Network and Learning are reachable only through the Ctrl/Cmd+K palette, so not on mobile. |
| GAP-062 | The pricing page says "free, no card" even when Stripe checkout is enabled, and ignores the `?checkout=success \ |
| GAP-063 | Inconsistent error handling: Evidence drops the server reason and has no retry, Learning has no retry, Job detail swallows match and evidence failures, paid plans vanish on failure, and 5xx messages show no request id. |
| GAP-065 | No service worker is registered, so the app is installable but has no offline shell, contrary to the PWA-first positioning; T-009 was built in an earlier thread but never reached `main`. |
| GAP-066 | Design-system drift: no radius, z-index or focus tokens; motion tokens differ from the doc; `layout.css` repeats the palette as literal hex; about 23 hex and 252 px literals in feature code; no dark mode, bottom navigation or sidebar … |
| GAP-070 | No server-side connection or request timeouts are set on Fastify. |
| GAP-071 | 15 declared settings are never read (`API_URL`, `LOG_FORMAT`, `DIRECT_URL`, four `SUPABASE_*`, four `SUPABASE_BUCKET_*`, four `AI_*`); the register said 13 until re-counted on 2026-12-09. |
| GAP-072 | `TRUST_PROXY` and the rate-limit settings are not checked at boot, although OPERATIONS.md said they were. |
| GAP-080 | When found, no journey was driven to its end state in a browser, and 16 of 28 journeys had no spec. |
| GAP-081 | Authorization predicates and redaction are never named in a unit test: `canAccessFile`, `canSeeEvidenceInternals`, `withoutSecrets`, `verifySessionToken`, `canTransitionJob`, the import review functions. |
| GAP-082 | The accessibility spec audits 9 of 33 routes with no axe or contrast check; performance guards are loose (5 s render) on 7 routes; no coverage report, CSRF-specific test, dependency or image scan. |
| GAP-083 | Wrong ID tags in tests: F-130 (Freelance Marketplace) is tagged on behavioral-discovery tests; F-18 and F-72 on unrelated suites; tests cite BR-253 to BR-267 though the registry ends at BR-248. |
| GAP-085 | The migration guard tests assert on SQL text only, and 15 migrations are named by no test. |
| GAP-102 | The container image ships source and dev dependencies; no health checks for API, worker or web; no log rotation or memory limits, though ADR-030 says "Docker logs with rotation". |
| GAP-103 | CI has no `permissions:` block, no dependency or image scan, and validates one of three compose files. |
| GAP-113 | The route modules' feature IDs are sparse: 201 of 301 endpoints and 28 of 33 screens cite no registry ID, so traceability from feature to code relies on searching by path. |
| GAP-210 | Every pipeline move now lands in `admin_audit_logs`, whose only index is `(created_at, id)` and which has no retention. |
| GAP-211 | No test proves the pipeline audit row rolls back with a failed move; both tests check only successful moves. |
| GAP-212 | The write-through stores (résumés, skill freshness, and the older portfolio store) have no per-record write guard, unlike `persist()`. |
| GAP-213 | The data export (`compileDataExportArchive`) leaves out skill freshness and résumé exports, both now durable personal data. |
| GAP-214 | The 00025 RLS policies on `skill_freshness` compare `auth.uid()` with `candidate_id`, which holds a profile id. |
| GAP-215 | The durability sweep covers page loads of 25 screens only: no clicks, billing off (so the paid-plan path of `PaidPlans` never runs), and not `/messages/:id`, `/verify/:hash`, `/reference/:id` or the sign-in pages. |
| GAP-217 | Anyone can sign up with `role: 'recruiter'` and then read every `recruiters_only` profile, its evidence, unverified work-history roles and `recruiters_only` portfolio projects. |
| GAP-218 | Anonymous search lists `connections_only` and `recruiters_only` portfolio projects (title, project URL, id): it restates the visibility rule and skips only `private`. |
| GAP-219 | `GET /skills/endorsements/recipients/:id` answers anonymously with every endorsement, its `endorserId` and `notes`, ignoring the recipient's profile privacy. |
| GAP-220 | Talent pools accept `connections_only` candidates the recruiter is refused and ids of people who do not exist (privacy defaults to `public`); the stealth-mode check reads a field nothing stores. |
| GAP-221 | Any signed-in account can create an organization under any name and website, become its owner and post jobs as it. |
| GAP-222 | Password reset stores the token, then enqueues through `dispatchJob`, which swallows a failure: no email, and the request counts toward the 3-per-hour limit. |
| GAP-223 | Endorsement weighting looks up the endorser's evidence by user id in a map keyed by profile id, so the specialization bonus never applies. |
| GAP-224 | `PATCH /settings` accepts and stores `twoFactorEnabled` and an encrypted `byoAiKey`; nothing uses either. |
| GAP-225 | The worker's stop deadline (8 s, under Docker's 10 s grace) is shorter than the email send timeout (20 s) and the handler timeout (30 s). |
| GAP-226 | A job claimed but not started because its lease is nearly over ("lapsed") still used an attempt; enough lapses mark it `dead` without the handler ever running. |
| GAP-228 | Resume routes answered 403 for another person's resume and 404 for a missing one, so ids could be enumerated. |
| GAP-229 | A talent pool created or listed without `orgId` used the person's first membership, whatever their role there, so a member without `review_candidates` could create and list pools and a person in several organizations acted in the first one. |
| GAP-230 | Erasure deleted the file row, then the stored object, and only logged a failed object delete. |
| GAP-231 | Test gaps behind "tested" claims: no object-level authorization sweep (the route sweep checks anonymous callers only), and Stripe and Brevo erasure are untested. |
| GAP-232 | The pnpm 11.7.0 and Fastify 5.12.5 pins were reported as affected by two advisories, and CI had no dependency scan. |
| GAP-233 | Six tables keep rows keyed to the person after erasure with no recorded decision: `certificate_revocations`, `courses`, `moderation_appeals`, `moderation_reports`, `notification_preferences` and `org_memberships`. |
| GAP-234 | Eight tables the app writes are not exercised by the erasure test: `challenge_submissions`, `employment_references`, `interview_questions`, `interview_scorecards`, `salary_reports`, `skill_freshness` and `subscriptions` could not be seeded … |
| GAP-235 | `pnpm audit` reported 27 advisories after the Fastify bump: 2 critical and 3 high in test and dev tooling, 3 high in production dependencies (`zod` <4.6.6 and two in `react-router` <7.18.5), the rest moderate or low. |
| GAP-238 | The static page metadata uses the vision wording, "PWA-first Career Operating System" with a "Talent Graph and Evidence Graph", while the landing page says "Verified work history and jobs". |
| GAP-239 | A design pass over the web UI found the look was already the project's own (flat cards, one 4px radius, spruce green, Newsreader display type), but a few screens broke from it: the sign-in page was hand-styled (centred card, weight-800 … |
| GAP-240 | Unknown URLs answered HTTP 200: both Caddyfiles used `try_files {path} /index.html`, so the not-found page was a soft 404 that crawlers could index. |
| GAP-261 | No test checks every route's role or ownership rule. |
| GAP-262 | The application draft can lose the newest edit when the tab closes during a save. |
| GAP-264 | A portfolio project can be probed by id. |
| GAP-266 | Codex does not review draft PRs, so a PR opened as a draft can be merged before any independent review. |
| GAP-267 | The draft write queue orders writes by arrival, not by send. |
| GAP-268 | Submitting an application and the first autosave of its draft are not serialized. |
| GAP-280 | Editing a pull request's title or description while CI runs cancels that CI run. |
| GAP-288 | The UI copy still carried slop that the earlier pass (T-048) missed, because that pass judged by vocabulary. |
| GAP-289 | The recruiter's applicant list showed how a role was verified only as text and a "Best verified role" badge. |
| GAP-291 | `GAP-228` set the rule that another person's private record answers `404`, with the same body as a missing one, so ids cannot be probed. |
| GAP-292 | Sign-in blamed the password for failures that were not about it, and could leak a server error. |
| GAP-293 | Sign-up had the same blind spots as sign-in (GAP-292), plus a double submit. |
| GAP-294 | The public reference form (`/reference/:id#token=…`), used by referees who have no account, showed the browser's own error text on a network failure ("Failed to fetch") and a 5xx response's `error.message`, which `apiJson` masks because it … |
| GAP-295 | A report about a message cannot lead to action against the sender. |
| GAP-296 | Accepting an appeal reverses more, or less, than the decision that was appealed. |
| GAP-298 | Two moderation outcomes are recorded without taking effect. |
| GAP-299 | The review gate accepts a fallback review that did not read the whole change. |
| GAP-302 | A person who has a candidate account and is also a hiring member of a company can apply to that company's job and move the application to `hired` alone. |
| GAP-303 | No route removes a member from an organization or changes a member's role. |
| GAP-304 | An account erased after the last backup returns when that backup is restored. |
| GAP-305 | Moderation decisions write no durable audit row. |
| GAP-306 | Closing a job leaves its open applications as they are and tells nobody. |
| GAP-307 | Nine faults in how J-02 screens show their state. (1) `/jobs`: a restricted account sees a failed "already applied" check. (2) `/jobs/:id`: no main heading while loading. (3) `/applications`: a hiring account sees the candidate's empty … |
| GAP-308 | `POST /api/v1/applications/:id/transition` requires `applicationId` in the body and ignores it. |
| GAP-309 | A résumé export can be deleted, but a résumé cannot. |
| GAP-310 | Some states exist in the types although no code sets them: `expired` for an application, evidence, an enrolment and a certificate; `declined` and `flagged` for a reference. |
| GAP-312 | An interview saved without a link gets an invented address at `meet.talentsphere.io`. |
| GAP-313 | Deleting a recruiter's account does not close their jobs, and does not archive a company that has no other admin. |
| GAP-314 | The hash of a work-email code has no server key: it is SHA-256 of the record id and a six-digit code. |
| GAP-315 | Nothing asks for a person's age. |
| GAP-316 | The deployed API and worker images contain the development dependencies. |
| GAP-317 | A candidate who turns off application notices is not told about an offer either. |
| GAP-318 | Pages promise steps that a person cannot take in a deployed system, in 20 places, and leave out one limit. (a) Only a platform admin can create a company, but the landing, pricing, sign-up, dashboard and hiring pages invite a recruiter to … |
| GAP-319 | A résumé export calls every linked evidence item verified, whatever its status is. |
| GAP-320 | One platform admin can block an account alone, and the person cannot appeal. |
| GAP-321 | A recruiter does not see how each role of an applicant was verified. |
| GAP-322 | A password change or reset can work and still answer that it failed. |
| GAP-323 | What a person saves while their account is being deleted outlives the deletion. |
| GAP-324 | When another tab signs out or signs in as somebody else, an open page keeps the first person's data and goes on saving it, now into the second person's account. |
| GAP-325 | Replies that arrive after signing out are taken as current. |
| GAP-326 | A connection request shows the name and the live headline of a person whose profile is private. |
| GAP-327 | The person who sent a report receives the id of the moderator who decided it. |
| GAP-328 | A sign-in with the old password that is still being checked when the password changes gets a valid session. |
| GAP-329 | The limits on sign-ups, on reset requests and on all requests count every IPv6 address by itself; sign-in counts a /64 as one. |
| GAP-330 | Reset requests sent together pass the limit of three an hour. |
| GAP-331 | Someone who knows the id of an unpublished job can save an application draft for it, and the list of drafts then shows its title, company and location. |
| GAP-332 | Two platform admins who demote each other at the same moment leave none. |
| GAP-333 | The jobs of an employer stay open after its last own admin deletes their account, because the platform admin who created the company is still its owner. |
| GAP-334 | A platform admin can withdraw somebody's application. |
| GAP-335 | A rejected candidate who later joins the hiring team can read why they were rejected. |
| GAP-336 | A job posted through the API with only one end of the salary range is saved without a salary, and the answer is a success. |
| GAP-337 | A job can be posted twice when the first request gets no answer and is still being saved at the moment of the retry. |
| GAP-338 | Deleting an account leaves the name, email and words of a person who gave a reference. |
| GAP-339 | A saved search accepts any text as a skill id, although only an id can be stored. |
| GAP-340 | Text with a broken Unicode character (half of a surrogate pair) is stored differently from what is shown. |
| GAP-341 | A repeated subscribe request with the same key does not stop at the replay. |
| GAP-342 | A caller could choose the weight (up to 10) and the time, even a future one, of their own activity event. |
| GAP-343 | A caller could mark their own salary report as `employment_verified`, which doubles its weight, although nothing checks employment. |
| GAP-344 | AI interview feedback was made up: without any code result it assumed 80% of the tests passed and wrote "optimal time complexity achieved". |
| GAP-345 | People can write the numbers that make up a reputation score. |
| GAP-353 | Settings offered "Allow connection requests" and message choices worded around connections, while connections are parked when deployed |
| GAP-355 | A plan cancelled in Stripe's billing portal still showed as active, with no end date |
| GAP-356 | The pricing page offered "Subscribe" on plans the account cannot buy, and on every plan when it already paid for one |
| GAP-357 | Lists without an upper limit were sent and drawn whole. |
| GAP-373 | A hiring team keeps reading a person's live profile after that person withdrew. |
| GAP-374 | The public work-history graph shows that a referee did not confirm a role. |
| GAP-375 | One platform admin can supply the second admin that a ban needs. |
| GAP-376 | Jobs stay open when nobody at the employer runs them any more. |
| GAP-377 | The reference form is wrong about who reads the answers. |
| GAP-378 | One upload during the nightly backup leaves that night without any off-host copy. |
| GAP-380 | The data export leaves out the notification choices. |
| GAP-381 | The subject of a conversation survives the deletion of the person who wrote it. |
| GAP-382 | Two rules of the API do not fit the product. |
