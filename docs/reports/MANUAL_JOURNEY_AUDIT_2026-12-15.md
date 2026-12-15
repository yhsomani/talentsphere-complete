# Manual journey audit, first slice (2026-12-15)

> **Dated snapshot.** Source revision `62bbda4` (`main`). This is the first slice of a larger journey audit; it covers authentication, the recruiter-to-candidate application lifecycle and server-side authorization of jobs and applications. It is **not** a full audit. Sections 4 and 5 list what was not tested and why. Current code, `GAP_REGISTER.md` and `IMPLEMENTATION_TRACKER.md` govern conflicts.

## 1. Environment and method

- Built with `pnpm build`. API started from `apps/api/dist/index.js` with `STORAGE=memory`, a locally generated `TOKEN_SECRET` and `BILLING_MODE=disabled`; web served by Vite on port 5173 proxying `/api`.
- Interactions were driven through the real web UI in Chromium using Playwright scripts (clicks, typing, navigation, reloads, sign-out). They are **scripted browser sessions, not a human tester**; screenshots and response logs were kept in the session scratchpad and are not committed.
- Authorization checks (section 3) called the real HTTP API as each actor, with the session cookie and the `X-TalentSphere-CSRF` header the app itself sends.
- **Limits:** no PostgreSQL server (client tools only) and no Docker daemon, so every result is for in-memory storage. Persistence, restart behaviour, database integrity and the worker are **BLOCKED**, not tested. Email delivery is not integrated (issue #44), so email verification and password-reset delivery are BLOCKED.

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

## 4. Findings

**No verified defects were found in the journeys above, so nothing was fixed in this slice.**

| ID | Type | Severity | Statement |
| -- | ---- | -------- | --------- |
| OBS-1 | Improvement (suspected, not a defect) | P4 | Sign-up discloses whether an email is registered ("An account with this email already exists.") while sign-in does not (A-03 vs A-05b). This is a common usability trade-off; changing it touches authentication and is R3, so it needs an owner decision. |
| OBS-2 | Not a product issue | n/a | In development, the Reticle overlay opens a websocket to `localhost:4400` and logs console errors when it is not running. Dev-only (`reticle-dev.ts`). |
| OBS-3 | Information | n/a | Invalid stage jumps return 422, not 403. Role denial is 403 (I-03g). |

### Tester errors found and corrected during the run

These were mistakes in the audit scripts, recorded so they are not mistaken for product results:

1. An early run reported two applicants where one was expected. The aborted first attempt had already created an application. Not a defect.
2. The first authorization run used `POST` for the job-status route, which is `PATCH`, so every job-status result was a 404 from a route that does not exist. Those results were discarded and the checks rerun (I-04 above).
3. A first status comparison moved a different applicant from the one the candidate session owned. Rerun with the candidate's own application (B-13 to B-16).

## 5. Not tested (explicit status)

| Area | Status | Reason or next action |
| ---- | ------ | --------------------- |
| Persistence, restart, referential integrity, transactions | BLOCKED | No PostgreSQL server; run `pnpm test:pg` and a durable run against a disposable database |
| Email verification, password reset delivery, referee links | BLOCKED | No email delivery (issue #44) |
| Connections (Network), warm intros, endorsements, referrals | Not tested | Next slice: A to B request, accept, reject, revoke, duplicate, notification |
| Messaging between candidate and recruiter | Not tested | `message-*` and first-message form exist on the pipeline page |
| Organization membership, invitations, roles inside a company | Not tested | Needs member invite flow and a second member |
| Institution, instructor and course authoring, moderation, verification staff, admin console | Not tested | No sign-up path; needs seeded accounts or an admin to grant roles |
| Withdraw, accept offer, hired path, closed or paused job behaviour | Not tested | Next slice |
| Server-side duplicate application, expired sessions mid-submit, concurrent actions, refresh during submit, back navigation, offline | Not tested | Next slice |
| Responsive layout and accessibility | Not tested | `pnpm test:a11y` and `pnpm test:performance` are separate checks |
| IDOR on entities other than jobs and applications (profiles, resumes, files, settings, messages) | Not tested | Next slice |

## 6. Next actions

1. Convert the passing journeys A, B and I into regression coverage under `tests/e2e` and `tests/integration` after checking for existing equivalents, so they run in CI.
2. Run the connections and messaging slice, then organization membership.
3. Repeat the lifecycle against a disposable PostgreSQL database.
4. Ask the owner whether OBS-1 should change (R3).
