# Manual journey audit, slices 1 to 3 (2026-12-15 and 2026-12-16)

> **Dated snapshot.** Source revision `62bbda4` (`main`). Slice 1 ran on in-memory storage; slice 2 repeated it on a real PostgreSQL 16 database and added durability, integrity, connections, messaging and company membership. Slice 3 (2026-12-16, same revision's application code) covered the offer, hired, rejected and withdrawn paths. It is **not** a full audit: section 5 lists what was not tested and why. Current code, `GAP_REGISTER.md` and `IMPLEMENTATION_TRACKER.md` govern conflicts.

## 1. Environment and method

- Built with `pnpm build`. API started from `apps/api/dist/index.js` with a locally generated `TOKEN_SECRET` and `BILLING_MODE=disabled`; web served by Vite on port 5173 proxying `/api`. Slice 1 used `STORAGE=memory`. Slice 2 used a disposable PostgreSQL 16 cluster outside the repository on port 5433, with all 68 migrations applied by `pnpm db:migrate` (123 public tables); the API logged `storage: pg … exclusive writer lease acquired`. `pnpm test:pg` against a separate disposable database: 35 files, 117 tests passed.
- Interactions were driven through the real web UI in Chromium using Playwright scripts (clicks, typing, navigation, reloads, sign-out). They are **scripted browser sessions, not a human tester**; screenshots and response logs were kept in the session scratchpad and are not committed.
- Authorization checks (section 3) called the real HTTP API as each actor, with the session cookie and the `X-TalentSphere-CSRF` header the app itself sends.
- **Correction:** the first version of this report said no PostgreSQL server was available. That was wrong: the server binaries are installed under `/usr/lib/postgresql/16/bin` and were simply not on `PATH` (there is still no Docker daemon).
- **Limits:** the separate worker process was not run. Email delivery is not integrated (issue #44), so email verification and password-reset delivery are BLOCKED. Results in 3.1 to 3.3 were obtained on in-memory storage and the same scripts were rerun on PostgreSQL with identical outcomes.

## 2. Actors

| Actor | How created | Used for |
| ----- | ----------- | -------- |
| Candidate (owner of an application) | UI sign-up, "I'm looking for work" | Apply, track, notifications |
| Recruiter with company | UI sign-up, "I'm hiring", then create company | Post job, review, move stages |
| Unrelated candidate | UI sign-up | Negative access checks |
| Recruiter of a different company | UI sign-up and own company | Cross-organization checks |
| Anonymous | No session | Unauthenticated checks |

The sign-up screen offers two roles (candidate, recruiter). The other eight roles in `ROLE_VALUES` (`hiring_manager`, `course_author`, `instructor`, `institution_admin`, `platform_admin`, `moderator`, `verification_staff`, `service_account`) have no sign-up path and were **not covered**.

## 3. Evidence register

Result is PASS only where the behaviour was executed and observed. "Expected" is the documented or conventional behaviour.

### 3.1 Authentication (UI)

| ID | Journey | Result | Observed |
| -- | ------- | ------ | -------- |
| A-01 | Candidate sign-up | PASS | Account created, lands on `/dashboard` |
| A-02 | Recruiter sign-up | PASS | Account created, lands on `/hiring` |
| A-03 | Sign-up with an existing email | PASS (see OBS-1) | Stays on `/signup`; message "An account with this email already exists." |
| A-04a | Sign-up with empty form | PASS | Stays on `/signup`; "Enter your full name." and field guidance shown |
| A-04b | Sign-up with a 3-character password | PASS | Stays on `/signup`; "Use at least 8 characters for your password." |
| A-05 | Sign-in with wrong password | PASS | "Invalid email or password."; no session |
| A-05b | Sign-in with an unknown email | PASS | Identical message to A-05 (no enumeration at sign-in) |
| A-06 | Sign out | PASS | Redirected to `/login` |
| A-08 | Signed-out user opens `/dashboard` | PASS | Redirected to `/login?return=%2Fdashboard` |
| A-09 | Valid sign-in after sign-out | PASS | Lands on `/dashboard` |
| A-10 | Page reload while signed in | PASS | Session persists |
| A-07 | Candidate opens `/hiring` and `/admin` by URL | OBSERVED | Both render an explanatory screen ("Hiring tools are for hiring accounts", "only available to platform administrators"); API enforcement is covered by I-01 to I-04 |

### 3.2 Application lifecycle across two users (UI)

| ID | Journey | Result | Observed |
| -- | ------- | ------ | -------- |
| B-01 | Recruiter opens `/hiring` with no company | PASS | Company set-up form shown |
| B-02 | Recruiter creates a company | PASS | Hiring view for the new company |
| B-03 | Recruiter posts and publishes a job | PASS | Job listed as Published with Pause and Close actions |
| B-04 | Candidate sees the published job on `/jobs` | PASS | Listed |
| B-06 | Candidate applies with a note | PASS | "You applied … Current status: Submitted" |
| B-07 | Candidate reopens the job after applying | PASS | Apply button gone; status shown (UI duplicate prevention only; server-side duplicate apply not tested) |
| B-08 | Candidate `/applications` | PASS | Application listed with Withdraw |
| B-09 | Recruiter opens the job pipeline | PASS | Applicant(s) listed with Start review, Message, Don't move forward |
| B-13 | Both users' status before any change | PASS | "Submitted" for both |
| B-14 | Recruiter chooses Start review | PASS | Recruiter and candidate both see "In review" |
| B-15 | Candidate notification for the change | PASS | One unread notification naming job, company and "in review" |
| B-16 | Recruiter chooses Don't move forward | PASS | Candidate sees "Not selected" |
| B-17 | Candidate controls on a rejected application | PASS | No Withdraw or Accept offer controls |
| B-18 | Recruiter controls on a rejected application | PASS | No further stage controls |

### 3.3 Authorization (API, as each actor)

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| I-01 | Who may list a job's applicants | PASS | Owner recruiter 200; other-company recruiter, unrelated candidate, applicant all 403; anonymous 401 |
| I-02 | Who may read one application | PASS | Owner candidate and owner recruiter 200; unrelated candidate and other-company recruiter 403; anonymous 401 |
| I-03a/b | Unrelated candidate and other-company recruiter move an application | PASS | 403 |
| I-03g | Owning candidate performs a recruiter-only valid transition (`submitted` to `in_review`) | PASS | 403 |
| I-03c/d/h | Owning candidate or anyone requests `offered`, `hired`, `shortlisted` from `submitted` | PASS | 422 (invalid state transition); application unchanged |
| I-03e | Anonymous transition | PASS | 401 |
| I-03f | State after all denied attempts | PASS | Still `submitted` |
| I-04 | Job status change (`PATCH /api/v1/jobs/:id/status`) by unrelated candidate, other-company recruiter, applicant | PASS | 403; anonymous 401; job still published |
| I-05 | Candidate posts a job | PASS | 400 |
| I-06 | Unrelated candidate's `/applications/my` | PASS | Does not contain another user's application |

### 3.4 Durability and integrity (PostgreSQL)

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| P-01 | Journeys A, B and I rerun on PostgreSQL | PASS | Same outcomes as in-memory; the "Part of this page is a preview: some of what you enter here is not saved yet" notice is no longer shown |
| D-01 | Five simultaneous applications from one candidate to one job | PASS | Statuses `201, 409, 409, 409, 409`; one database row |
| D-02 | Sequential duplicate application | PASS | `409` `CONFLICT` "An active application for this job already exists (BR-15)." with a request ID |
| D-03a | Candidate withdraws | PASS | `200`; database status `withdrawn` |
| D-03b | Candidate re-applies immediately after withdrawing | OBSERVED | `201` and a second row. SSOT and registry say a 90-day cooldown applies; see GAP-290 (slice 3 shows the same after a rejection) |
| D-04 | Direct duplicate `INSERT` of an active application | PASS | Refused by `uq_job_applications_one_active` |
| DB-01 | Application table | OBSERVED | Foreign keys to `jobs` and `profiles` with `ON DELETE CASCADE`; row-level-security policies for the candidate and for recruiters of the job's organization |
| E-01 | Session issued before an API restart, after restart with a new token secret | PASS | Redirected to `/login` |
| E-02 | Candidate signs in after the restart | PASS | Persisted credentials work |
| E-03 | Candidate's applications after the restart | PASS | "Submitted" and "Withdrawn" |
| E-05 | Recruiter's pipeline after the restart | PASS | The two active applications; rejected and withdrawn ones sit under other filters |
| E-06 | Read model after restart | PASS | A fresh process hydrated 8 users, 2 organizations, 1 job and 4 applications from PostgreSQL |

### 3.5 Connections between users (API, as each actor, with database checks)

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| F-01 | Pat requests Quinn with a note | PASS | `201` |
| F-02 | Duplicate request while pending | PASS | `409` |
| F-03 | Reverse request while one is pending | OBSERVED | `409` (not auto-accepted) |
| F-04 | Request to oneself | PASS | `422` |
| F-05 | Request to a user that does not exist | PASS | `404` |
| F-06 | Stranger accepts or withdraws someone else's request | PASS | `403` for both |
| F-07 | Sender accepts their own request; anonymous accepts | PASS | `403`; `401` |
| F-09 | Notification for the request | OBSERVED | One request notification row |
| F-10 to F-13 | Receiver accepts | PASS | `200`; both see each other, the stranger sees neither; sender gets a `connection_accepted` notification; database status `accepted` |
| F-14 | Request after already connected | PASS | `409` |
| F-15 | Receiver rejects; the rejected sender re-requests at once | PASS / OBSERVED | Reject `200`; re-request `201` (no cooldown; requests are rate limited and block-checked by the prior owner decision CF-39, which this audit did not exercise) |
| F-16 | Sender withdraws; receiver then tries to accept | PASS | `200`; `422` |
| F-17 | Stranger removes a connection; a party removes it | PASS | `403`; `200`; it disappears from both lists. Re-request after removal returns `201` |

### 3.6 Messaging (UI and database)

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| G-01 to G-03 | Recruiter opens the first-message form on an applicant and sends | PASS | Conversation created and opened; one thread with two participants in the database |
| G-04, G-05 | Candidate's message list and conversation | PASS | Unread marker; the recruiter's message is readable |
| G-06, G-07 | Candidate replies; recruiter opens the thread | PASS | Both sides see the full conversation |
| G-08 | Second first-message to the same applicant | PASS | The existing thread is reused (one thread, three messages). The script's expected count was wrong and was corrected after checking the database |
| G-09 | Empty message | PASS | No row created |
| G-10 | Stranger reads the thread, lists its messages, posts into it, or lists threads | PASS | `403`; no intruder message stored; the thread is not in their list |
| G-11 | Anonymous reads the thread | PASS | `401` |

### 3.7 Organization membership and the role matrix (API)

The oracle is `ORG_ROLE_POLICY` in `packages/domain/src/org-roles.ts`.

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| H-01 | Owner adds an admin and a recruiter; admin adds a hiring manager and a member | PASS | `201` each |
| H-02, H-03 | Add an existing member again; add a user that does not exist | PASS | `409`; `404` |
| H-04 | Grant the `owner` role through the endpoint | PASS | `400`; not stored |
| H-05 | Recruiter, hiring manager, member, outsider and candidate add a member; a member makes themselves admin | PASS | `403` for all; database unchanged |
| H-06 | View the organization's jobs | PASS | Owner, admin, recruiter, hiring manager, member `200`; outsider and candidate `403` |
| H-07 | Review applicants | PASS | Owner, admin, recruiter, hiring manager `200`; member and outsider `403` |
| H-08 | Pause and republish the job | PASS | Admin and recruiter `200`; hiring manager, member, outsider denied; job still published |
| H-09 | A candidate account creates a company | OBSERVED | Allowed on this development instance. This is the documented `self_serve` policy in development and test; `admins_only` applies when deployed (GAP-221, ADR-041; covered by `tests/integration/privacy-boundaries.test.ts`). The deployed-mode refusal was not exercised here |

### 3.8 Offer, hired, rejected and withdrawn paths (slice 3, PostgreSQL)

Oracle: `ALLOWED_APPLICATION_TRANSITIONS` in `packages/domain/src/core.ts` and `transitionApplicationState` in `packages/domain/src/applications.ts` (only the candidate may withdraw; only the candidate owner may accept an offer, `offered` to `hired`; every other move is for a member with `review_candidates` or a platform admin, BR-040; the rejection reason is recruiter-private, BR-19). Run on a fresh database with all 68 migrations; the API was started with `AUTH_RATE_LIMIT_MAX_REQUESTS=5000` after the default limit locked the test client out (see OBS-6).

| ID | Check | Result | Observed |
| -- | ----- | ------ | -------- |
| K-00, K-01 | Recruiter creates a company and a published job; candidate applies through the UI | PASS | Status `submitted` |
| K-02, K-03 | Recruiter walks the pipeline with the real buttons | PASS | At each state the UI offers exactly the next legal stage plus a reject control: `submitted` to `in_review` to `shortlisted` to `interviewing` to `offered`, and at `offered` a `hired` control |
| K-04, K-05 | Candidate sees "Offer made" and accepts through the UI | PASS | Accept and Withdraw controls shown; after accepting the database has `hired` with `hired_at` set; the candidate sees "Hired" with no Accept or Withdraw control |
| K-06 | Recruiter's pipeline | PASS | Applicant under the Hired filter; no stage or reject controls remain |
| K-07 | Notifications | PASS | Candidate told at each stage (in review, shortlisted, interviews, offer); recruiter told "Offer accepted" |
| K-08 | Audit trail (`admin_audit_logs`) | PASS | One `application.status_changed` row per move with `fromStatus` and `toStatus` (five for this application) |
| K-10 | Recruiter attempts `shortlisted`, `interviewing`, `offered`, `hired`, `submitted`, `draft` from `submitted` | PASS | `422` each. `expired` returns `400` because it is not an allowed target in the request contract |
| K-11 | Candidate rejects own application; stranger, other-company recruiter or the hiring team withdraws it; member or other-company recruiter moves it | PASS | `403` each; application unchanged |
| K-12 | Unknown state, empty body, unknown application | PASS | `400`, `400`, `404` |
| K-12c | Request body `applicationId` differs from the path id | OBSERVED | `200`; the path id was used and the move applied (see OBS-4) |
| K-20 to K-22 | Owner, hiring manager and recruiter move one application to `offered` between them; member, stranger and other-company recruiter try to hire; candidate tries to reject their own offer; candidate accepts | PASS | Hiring-side moves `200`; the five denied attempts `403`; acceptance `200` with `hired_at` set |
| K-23 | Any move on a `hired` application, by recruiter or candidate | PASS | `422` for every target (terminal) |
| K-30 to K-32 | Recruiter rejects with a private reason | PASS | Stored in the database and readable by the hiring team; absent from the candidate's application view, list and notifications (BR-19, C-18); `rejected` is final (`422` to reopen or withdraw) |
| K-40 | Candidate declines an offer (withdraws) | PASS | `200`; `withdrawn` with `withdrawn_at`; accepting afterwards `422`; hiring team notified |
| K-50 | Candidate accepts while the recruiter rejects the same offered application, three rounds | PASS | One `200` and one `409` each time; the final row, `hired_at` or `rejected_at`, and the single audit row leaving `offered` all agree |
| K-60, K-61 | Apply to a paused or closed job | PASS | `422` with the BR-16 message "Applications are only accepted for published jobs" |
| K-90, K-91 | Candidate whose application is hired or in review applies again to the same job | PASS | `409` "An active application for this job already exists (BR-15)" |
| K-91 | Candidate whose application was rejected, or withdrawn, applies again | OBSERVED | `201` and a second application, immediately. No 90-day cooldown; see GAP-290 |
| K-92 | Job status changes by the owner | OBSERVED | `published` and `paused` both ways `200`; `closed` then `published` or `paused` `422`; `closed` to `archived` `200`; `archived` to `published` `422`. Consistent with BR-11 (a forward chain) |
| K-93 to K-95 | A job with `in_review`, `submitted` and `offered` applications is closed | OBSERVED | `200`; the applications keep their statuses; no notification to applicants; the recruiter can still shortlist and a candidate can still accept an offer and become `hired`; a candidate can still withdraw. The candidate's job page then says "Job not available. This job does not exist or is no longer open." while the applications page still lists the application as in progress (see OBS-5) |

## 4. Findings

**One verified conflict between documented intent and implementation was found (F-01, GAP-290). No code defects were found in the journeys above, so no code was changed.**

| ID | Type | Severity | Statement |
| -- | ---- | -------- | --------- |
| F-01 | Documentation conflict, needs an owner decision | P3 (Low) | SSOT and registry `BR-15` say a 90-day cooldown follows a withdrawal; the code and `DECISIONS.md` allow immediate re-application, and a PostgreSQL test asserts it. Recorded as GAP-290. Slice 3 found the same after a rejection (`201` at once); a hired or in-progress application blocks re-application (`409`). A fix would change application rules and possibly the schema, so it needs owner approval and was not attempted. |
| OBS-1 | Improvement (suspected, not a defect) | P4 | Sign-up discloses whether an email is registered ("An account with this email already exists.") while sign-in does not (A-03 vs A-05b). This is a common usability trade-off; changing it touches authentication and is R3, so it needs an owner decision. |
| OBS-2 | Not a product issue | n/a | In development, the Reticle overlay opens a websocket to `localhost:4400` and logs console errors when it is not running. Dev-only (`reticle-dev.ts`). |
| OBS-4 | Contract hygiene (not a defect) | P4 | The transition request has a required `applicationId` in the body as well as the path id, and the handler ignores the body value: a mismatched body id returned `200` and moved the path's application (K-12c). Authorization is checked on the path's application, so no access is gained, but the redundant field is not validated. |
| OBS-5 | Undocumented behaviour, needs an owner decision | P4 | Closing a job leaves existing applications as they are and tells no one; offers can still be accepted and applications progressed on a closed job, and the candidate's job page is replaced by "Job not available" while the applications page still shows "In progress". The business-rule registry and SSOT only require that new submissions are blocked (K-61), which holds. |
| OBS-6 | Positive control measured | n/a | Authentication routes allow exactly 10 attempts, then return `429 RATE_LIMIT_EXCEEDED` with `x-ratelimit-limit: 10` and `retry-after: 900`. It is also why a burst of test sign-ups locked the test client out. |
| OBS-3 | Information | n/a | Invalid stage jumps return 422, not 403. Role denial is 403 (I-03g). |

### Tester errors found and corrected during the run

These were mistakes in the audit scripts, recorded so they are not mistaken for product results:

1. An early run reported two applicants where one was expected. The aborted first attempt had already created an application. Not a defect.
2. The first authorization run used `POST` for the job-status route, which is `PATCH`, so every job-status result was a 404 from a route that does not exist. Those results were discarded and the checks rerun (I-04 above).
3. A first status comparison moved a different applicant from the one the candidate session owned. Rerun with the candidate's own application (B-13 to B-16).
4. The messaging script first queried a column that does not exist, then expected two messages where the rerun correctly produced three because the thread was reused (G-08). Checked against the database.
5. The first draft of this report said no PostgreSQL server was available (see section 1).
6. Slice 3: a script expected `422` for the `expired` target (the contract answers `400`) and expected no audit row for an application whose mismatched-id request actually succeeded (K-12c, K-81); a sign-in probe used a wrong path and so reported a rate-limit window as cleared when it had not; and two re-application checks (K-70, K-71) were confounded because a closed job cannot be reopened and was refused for that reason. The re-application checks were rerun on fresh published jobs (K-91).

## 5. Not tested (explicit status)

| Area | Status | Reason or next action |
| ---- | ------ | --------------------- |
| Separate worker process and the job queue | Not tested | Run the worker against the audit database; this includes `BR-058` (auto-archive after 90 days in `submitted`) and any time-based expiry |
| Email verification, password reset delivery, referee links | BLOCKED | No email delivery (issue #44) |
| Warm intros, endorsements, referrals, connection rate limit and block list | Not tested | Next slice |
| Company invitations and removing a member | Not tested | There is no invitation flow, no remove-member endpoint and no web screen for adding members; adding is API-only |
| Deployed-mode `admins_only` company creation | Not tested | Needs a staging-style configuration; covered by an integration test |
| Institution, instructor and course authoring, moderation, verification staff, admin console | Not tested | No sign-up path; needs seeded accounts or an admin to grant roles |
| Declining an offer through the UI (the button is labelled Withdraw) | Not tested | Tested through the API only (K-40); check the wording a candidate sees |
| Side effects of a hire on the candidate's work history, profile and analytics | Not tested | Next slice |
| Expired sessions mid-submit, refresh during submit, back navigation, offline | Not tested | Next slice |
| Responsive layout and accessibility | Not tested | `pnpm test:a11y` and `pnpm test:performance` are separate checks |
| IDOR on profiles, resumes, files, settings | Not tested | Next slice |

## 6. Next actions

1. Convert the passing journeys A, B and I into regression coverage under `tests/e2e` and `tests/integration` after checking for existing equivalents, so they run in CI.
2. Ask the owner to decide GAP-290 (90-day cooldown, a shorter one, or none, after a withdrawal or a rejection), OBS-1 (sign-up discloses whether an email is registered; R3) and OBS-5 (what closing a job should do to open applications).
3. Next slice: warm intros, endorsements and referrals, profile, resume and file access (IDOR), hire side effects, and the worker process.
