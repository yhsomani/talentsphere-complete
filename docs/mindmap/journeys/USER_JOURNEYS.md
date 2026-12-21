# User Journeys and Personas

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Two kinds of journey are mapped, and they are kept apart:

- **Executable journeys (`JOUR-`)** are derived from the Playwright e2e specs (`tests/e2e/*.spec.ts`): each `test(...)` that drives a page (`goto`, `click`, `fill`) is one journey; `test.describe` groups are not journeys. The specs were executed on 2026-12-21: passed 145 (column *Run result*). A passing test proves the steps it asserts, in Chromium, against the in-memory API; it does not prove the Postgres path or other browsers.
- **Documented target journeys (`J-01`..`J-28`)** come from `docs/experience/JOURNEY_REGISTRY.md`. They describe intent. Section 4 shows which of them any code or test cites.

Full step lists, API paths and entry points: [`USER_JOURNEYS.json`](USER_JOURNEYS.json) (every field, no truncation).

## 1. Personas and roles (Branch 02)

Roles come from `packages/domain/src/core.ts` `Role`. Authorization in the API is mostly **resource-ownership and guard functions**, not role checks; explicit role checks are counted below. The route guard is **token presence only**; roles choose the navigation set in `Layout`, and role-specific pages gate themselves (`AdminPage` requires `platform_admin`, `HiringPage` requires `isRecruiter`).

| ID | Role | Endpoints with an explicit role check | Quoted-role mentions in api/domain/web source | Source |
| --- | --- | --- | --- | --- |
| ROLE-001 | anonymous | 0 | 9 | No session token |
| ROLE-002 | candidate | 0 | 27 | Role in packages/domain core.ts `Role` |
| ROLE-003 | recruiter | 0 | 37 | Role in packages/domain core.ts `Role` |
| ROLE-004 | hiring_manager | 0 | 21 | Role in packages/domain core.ts `Role` |
| ROLE-005 | course_author | 0 | 5 | Role in packages/domain core.ts `Role` |
| ROLE-006 | instructor | 0 | 7 | Role in packages/domain core.ts `Role` |
| ROLE-007 | institution_admin | 0 | 3 | Role in packages/domain core.ts `Role` |
| ROLE-008 | platform_admin | 0 | 51 | Role in packages/domain core.ts `Role` |
| ROLE-009 | moderator | 1 | 13 | Role in packages/domain core.ts `Role` |
| ROLE-010 | verification_staff | 0 | 3 | Role in packages/domain core.ts `Role` |
| ROLE-011 | service_account | 0 | 1 | Role in packages/domain core.ts `Role` |
| ROLE-012 | service:worker | 0 | 0 | Background worker process identity (direct DB access, not a session role) |

Explicit role checks outside `platform_admin`: GET /api/v1/moderation/reports/:id requires moderator.

Endpoint authentication levels (from handler bodies, comments stripped): session-required 246, public 39, session-optional 13, public-signed-webhook 2. Endpoints that only exist in development/test (404 otherwise): GET /api/v1/internal/worker-jobs.

### Navigation set per persona (`apps/web/src/components/Layout.tsx`)

| Set | Items |
| --- | --- |
| PUBLIC_NAV | Jobs (/jobs), Pricing (/checkout) |
| CANDIDATE_NAV | Dashboard (/dashboard), Jobs (/jobs), Applications (/applications), Work history (/evidence), Messages (/messages) |
| HIRING_NAV | Dashboard (/dashboard), Hiring (/hiring), Jobs (/jobs), Messages (/messages) |
| MORE_NAV | Portfolio (/portfolio), Resumes (/resumes), Network (/network), Learning (/learning), Assessments (/assessments) |
| RESTRICTED_NAV | Dashboard (/dashboard), Profile (/profile) |
| ADMIN (appended for platform_admin) | Admin (/admin) |

Selection rule (Layout.tsx): signed-out → PUBLIC_NAV; restricted account → RESTRICTED_NAV; roles ∩ {recruiter, hiring_manager, platform_admin} → HIRING_NAV; otherwise CANDIDATE_NAV; platform_admin additionally gets the Admin item.

### Screen access (Branch 02/07)

| ID | Route | Gate | APIs called |
| --- | --- | --- | --- |
| SCR-001 | / | public |  |
| SCR-002 | /login | public | POST /api/v1/auth/login |
| SCR-003 | /signup | public | POST /api/v1/auth/register |
| SCR-030 | /forgot-password | public | POST /api/v1/auth/password-reset/request |
| SCR-031 | /reset-password | public | POST /api/v1/auth/password-reset/confirm |
| SCR-004 | /checkout | public |  |
| SCR-005 | /privacy | public |  |
| SCR-006 | /terms | public |  |
| SCR-007 | /jobs | public | GET /api/v1/jobs, GET /api/v1/applications/my |
| SCR-008 | /jobs/:id | public | GET /api/v1/evidence/mine, GET /api/v1/jobs/:id, POST /api/v1/jobs/:id/apply ... |
| SCR-009 | /reference/:id | public | GET /api/v1/references/:refId, POST /api/v1/candidates/work-history/references/:refId/submit |
| SCR-010 | /verify/:hash | public | GET /api/v1/verify/:hash |
| SCR-011 | /dashboard | RequireAuth (token present in localStorage) | GET /api/v1/evidence/mine, GET /api/v1/organizations/mine, GET /api/v1/organizations/:id/jobs ... |
| SCR-012 | /applications | RequireAuth (token present in localStorage) | GET /api/v1/applications/my, POST /api/v1/applications/:id/transition |
| SCR-013 | /evidence | RequireAuth (token present in localStorage) | POST /api/v1/candidates/work-history, POST /api/v1/candidates/work-history/:id/verify-email, POST /api/v1/candidates/work-history/:id/verify-email ... |
| SCR-032 | /import | RequireAuth (token present in localStorage) | POST /api/v1/imports, GET /api/v1/imports, GET /api/v1/imports/templates/:source ... |
| SCR-033 | /goal | RequireAuth (token present in localStorage) | GET /api/v1/goals/mine, PUT /api/v1/goals/mine, DELETE /api/v1/goals/mine |
| SCR-014 | /profile | RequireAuth (token present in localStorage) | PATCH /api/v1/profile/me, POST /api/v1/settings/export, POST /api/v1/settings/erasure/execute |
| SCR-015 | /settings | RequireAuth (token present in localStorage) | GET /api/v1/settings, PATCH /api/v1/settings |
| SCR-016 | /portfolio | RequireAuth (token present in localStorage) | POST /api/v1/portfolio/projects, GET /api/v1/portfolio/projects |
| SCR-017 | /resumes | RequireAuth (token present in localStorage) | POST /api/v1/resumes, GET /api/v1/resumes |
| SCR-018 | /network | RequireAuth (token present in localStorage) | POST /api/v1/connections/request, GET /api/v1/connections, POST /api/v1/connections/:id/respond ... |
| SCR-019 | /learning | RequireAuth (token present in localStorage) | GET /api/v1/courses, POST /api/v1/courses/:id/enroll |
| SCR-020 | /learning/:id | RequireAuth (token present in localStorage) | GET /api/v1/courses/:id, POST /api/v1/courses/:id/enroll, GET /api/v1/courses/:id/progress ... |
| SCR-021 | /career | RequireAuth (token present in localStorage) | GET /api/v1/skills, GET /api/v1/skills/freshness/my, POST /api/v1/career/milestones/readiness ... |
| SCR-022 | /notifications | RequireAuth (token present in localStorage) | GET /api/v1/notifications, POST /api/v1/notifications/mark-read |
| SCR-023 | /messages | RequireAuth (token present in localStorage) | GET /api/v1/threads |
| SCR-024 | /messages/:id | RequireAuth (token present in localStorage) | GET /api/v1/threads/:id, POST /api/v1/threads/:id/messages |
| SCR-025 | /hiring | RequireAuth (token present in localStorage) | GET /api/v1/skills, POST /api/v1/organizations, GET /api/v1/organizations/mine ... |
| SCR-026 | /hiring/jobs/:id | RequireAuth (token present in localStorage) | GET /api/v1/jobs/:id, PATCH /api/v1/jobs/:id/status, GET /api/v1/jobs/:id/applications ... |
| SCR-027 | /assessments | RequireAuth (token present in localStorage) | GET /api/v1/challenges, POST /api/v1/challenges/:id/start-session, POST /api/v1/challenges/:id/submit |
| SCR-028 | /admin | RequireAuth (token present in localStorage) | GET /api/v1/admin/users, PATCH /api/v1/admin/users/:id/status, GET /api/v1/admin/audit-logs ... |
| SCR-029 | /* | public |  |

## 2. Structural flows verified from source (not from tests)

| Flow | Behaviour | Evidence |
| --- | --- | --- |
| Guard redirect | Unauthenticated visit to a guarded route navigates to `/login?return=<path>`; replace-navigation | `apps/web/src/App.tsx` RequireAuth |
| Session end (401) | `apiFetch` clears the stored session, remembers the API's reason in sessionStorage, and hard-redirects to `/login?return=` | `apps/web/src/lib/api.ts` apiFetch |
| 403 | Not handled globally; callers show it inline and keep the session | `apps/web/src/lib/api.ts` header comment |
| Login 401 | Login must not use `apiFetch` (401 means wrong credentials) | `apps/web/src/lib/api.ts` header comment |
| Restricted account | Suspended/banned users can sign in but are confined to profile, password, devices, export and deletion; nav reduces to Dashboard + Profile | `Layout.tsx` RESTRICTED_NAV; `server.ts` resolveSession |
| Request timeout | `apiJson` aborts after 20 s with an `ApiError` | `apps/web/src/lib/api.ts` apiJson |
| Route announcements | Layout announces route changes via a polite live region | `Layout.tsx` route-announcer |

## 3. E2E-derived journey inventory (145 journeys in 43 spec files)

| ID | Spec | Journey (test title) | Persona hint | Screens visited | Entry | Steps | API paths | Run result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JOUR-001 | accessibility.spec.ts | the skip link is revealed on focus and moves focus to main content | unspecified | / | / | 7 | 0 | passed |
| JOUR-002 | accessibility.spec.ts | primary navigation is reachable by keyboard alone | unspecified | / | / | 2 | 0 | passed |
| JOUR-003 | accessibility.spec.ts | every interactive control on the login form is operable by keyboard | unspecified | /login | /login | 3 | 0 | passed |
| JOUR-132 | accessibility.spec.ts | focus stays on the submit button while a request runs and after it fails | unspecified | /login | /login | 7 | 0 | passed |
| JOUR-004 | accessibility.spec.ts | focused controls render a visible focus indicator | unspecified | / | / | 2 | 0 | passed |
| JOUR-133 | accessibility.spec.ts | form controls keep a visible focus indicator in forced-colors mode | unspecified | /jobs, /login | /jobs | 5 | 0 | passed |
| JOUR-134 | accessibility.spec.ts | long unbroken names stay inside the viewport at 360px | candidate, recruiter | /dashboard, /hiring/jobs/:id | /dashboard | 12 | 3 | passed |
| JOUR-005 | accessibility.spec.ts | honours the reduced-motion preference | unspecified | / | / | 2 | 0 | passed |
| JOUR-006 | accessibility.spec.ts | every vacancy on the jobs page is named and actionable by keyboard | unspecified | /jobs | /jobs | 6 | 0 | passed |
| JOUR-007 | accessibility.spec.ts | each pricing option is a labelled region whose action is keyboard reachable | unspecified | /checkout | /checkout | 5 | 0 | passed |
| JOUR-008 | account-deletion.spec.ts | confirm stays disabled until DELETE and a password are both entered | candidate | /profile | /profile | 10 | 0 | passed |
| JOUR-009 | account-deletion.spec.ts | a wrong password is shown on the field, keeps the account, and is gone after reopening | candidate | /profile | /profile | 25 | 1 | passed |
| JOUR-010 | account-deletion.spec.ts | the right password deletes the account and signs out | candidate | /profile | /profile | 9 | 1 | passed |
| JOUR-011 | account-security.spec.ts | changing the password signs out the other device and keeps this one | candidate | /dashboard, /profile | /dashboard | 24 | 1 | passed |
| JOUR-012 | account-security.spec.ts | signing out ends the session on the server, not only in this browser | candidate | /dashboard | /dashboard | 11 | 2 | passed |
| JOUR-013 | account-security.spec.ts | signing out of other devices ends the other session and keeps this one | candidate | /dashboard, /profile | /dashboard | 15 | 1 | passed |
| JOUR-118 | application-draft-autosave.spec.ts | keeps the cover note across a reload and clears it after applying | candidate | /jobs/:id | /jobs/${jobId} | 8 | 1 | passed |
| JOUR-119 | application-draft-autosave.spec.ts | saves the last edit when the person leaves the job page at once | candidate | /jobs/:id | /jobs/${jobId} | 5 | 1 | passed |
| JOUR-110 | career-goal.spec.ts | sets a goal, shows the gaps with next steps, and clears it | candidate | /profile | /profile | 19 | 1 | passed |
| JOUR-111 | career-goal.spec.ts | says so when no open posting matches the goal | candidate | /goal | /goal | 4 | 0 | passed |
| JOUR-120 | career-goal.spec.ts | the dashboard lists setting a goal as a next step until one is set (GAP-052) | candidate | /dashboard | /dashboard | 9 | 0 | passed |
| JOUR-015 | career-readiness.spec.ts | a candidate with no skills is sent to add some first | candidate | /career | /career | 3 | 0 | passed |
| JOUR-016 | career-readiness.spec.ts | picks a role, must state education, and sees a score with the missing milestones | candidate | /career | /career | 14 | 0 | passed |
| JOUR-017 | career-readiness.spec.ts | a lower education level lowers the education part of the score | candidate | /career | /career | 5 | 0 | passed |
| JOUR-019 | challenges.spec.ts | lists real challenges and shows only the public examples in a session | candidate | /assessments | /assessments | 5 | 0 | passed |
| JOUR-020 | challenges.spec.ts | submits a solution, says it was not run or scored, and stores it as unverified | candidate | /assessments | /assessments | 15 | 1 | passed |
| JOUR-021 | checkout-idempotency.spec.ts | checkout keys: reused after a network failure, new after an answered failure or a cycle change | candidate | /checkout | /checkout | 17 | 2 | passed |
| JOUR-124 | content-security-policy.spec.ts | the policy is in force: an injected inline script does not run | unspecified | / | / | 2 | 0 | passed |
| JOUR-022 | core-loop.spec.ts | a recruiter signs up, sets up a company and publishes a job | recruiter |  |  | 13 | 0 | passed |
| JOUR-023 | core-loop.spec.ts | a candidate signs up and sees a dashboard about them, not a demo | candidate | /dashboard | /dashboard | 10 | 0 | passed |
| JOUR-024 | core-loop.spec.ts | the candidate proves a role: work email code, then a reference | unspecified | /evidence | /evidence | 18 | 0 | passed |
| JOUR-025 | core-loop.spec.ts | the referee vouches from the emailed link, which then stops working | unspecified |  |  | 7 | 0 | passed |
| JOUR-026 | core-loop.spec.ts | the candidate finds the job and applies with a note | unspecified | /applications, /jobs | /jobs | 10 | 0 | passed |
| JOUR-027 | core-loop.spec.ts | the recruiter sees how the applicant is verified and moves them forward | unspecified | /hiring | /hiring | 16 | 0 | passed |
| JOUR-028 | core-loop.spec.ts | the candidate sees the new status and can withdraw | unspecified | /applications | /applications | 8 | 0 | passed |
| JOUR-030 | credentials.spec.ts | a new candidate sees an empty credentials section | candidate | /profile | /profile | 2 | 0 | passed |
| JOUR-031 | credentials.spec.ts | an earned certificate is listed with a link to its public verification | candidate | /profile, /verify/:hash | /profile | 13 | 0 | passed |
| JOUR-032 | credentials.spec.ts | verified skill evidence is listed with a working link; unverified evidence is not | institution_admin | /profile | /profile | 11 | 2 | passed |
| JOUR-033 | credentials.spec.ts | a revoked certificate is shown as not valid, with the reason | platform_admin | /verify/:hash | /verify/${cert.verificationProofHash} | 5 | 1 | passed |
| JOUR-034 | credentials.spec.ts | a link that matches nothing is a final answer with no retry button | unspecified | /verify/:hash | /verify/0000000000000000000000000000000000000000000000000000000000000000 | 3 | 0 | passed |
| JOUR-129 | durability-sweep.spec.ts | no everyday click writes to process memory | candidate | /evidence, /goal, /import, /jobs/:id, /learning/:id, /notifications, /portfolio, /profile, /resumes, /settings | /profile | 25 | 3 | passed |
| JOUR-035 | frontend-fixes.spec.ts | FE-07: text inputs have a border that meets 3:1 contrast | unspecified | /signup | /signup | 2 | 0 | passed |
| JOUR-036 | frontend-fixes.spec.ts | FE-04: retrying after a failed publish does not create a second job | recruiter |  |  | 10 | 2 | passed |
| JOUR-037 | frontend-fixes.spec.ts | FE-06: closing a job asks first, and Cancel leaves it open | unspecified |  |  | 10 | 0 | passed |
| JOUR-038 | frontend-fixes.spec.ts | FE-11: the applicant filter is a group of toggle buttons, not fake tabs | unspecified |  |  | 8 | 0 | passed |
| JOUR-039 | frontend-fixes.spec.ts | sign-in sends one request however fast it is submitted | unspecified | /login | /login | 4 | 1 | passed |
| JOUR-040 | frontend-fixes.spec.ts | FE-05: an API outage is not reported as a dead reference link | unspecified | /reference/:id | /reference/ref_${run}#token=not-a-real-token | 6 | 1 | passed |
| JOUR-154 | gamification-billing-admin-search.spec.ts | presents free-only early-access pricing while paid checkout is disabled | unspecified | /checkout | /checkout | 8 | 1 | passed |
| JOUR-041 | hostile-user.spec.ts | script payloads in the name never execute | unspecified |  |  | 2 | 0 | passed |
| JOUR-042 | hostile-user.spec.ts | a stored script payload is shown as text on the dashboard | candidate | /dashboard | /dashboard | 7 | 1 | passed |
| JOUR-043 | hostile-user.spec.ts | a 10,000 character name and a SQL-looking email are refused without a crash | unspecified |  |  | 3 | 0 | passed |
| JOUR-044 | hostile-user.spec.ts | a forged token sends the user to sign in and is discarded | platform_admin | /admin, /privacy | /privacy | 4 | 0 | passed |
| JOUR-045 | hostile-user.spec.ts | a candidate cannot reach admin data through the API or the page | candidate | /admin | /admin | 4 | 1 | passed |
| JOUR-112 | job-filters.spec.ts | a recruiter states the experience a job needs, and candidates filter by type and experience | recruiter | /hiring, /jobs | /hiring | 21 | 3 | passed |
| JOUR-113 | job-match.spec.ts | shows which required skills the candidate has shown, and from what | candidate | /jobs/:id | /jobs/${jobId} | 11 | 1 | passed |
| JOUR-114 | job-match.spec.ts | signed-out visitors see the plain skill list | unspecified | /jobs/:id | /jobs/${jobId} | 3 | 0 | passed |
| JOUR-130 | job-match.spec.ts | names the details that failed to load, and Retry loads them (GAP-063) | candidate | /jobs/:id | /jobs/${jobId} | 10 | 2 | passed |
| JOUR-047 | learning-page.spec.ts | lists courses, filters by level, and enrolls | unspecified | /learning | /learning | 9 | 0 | passed |
| JOUR-135 | lesson-player.spec.ts | the course page reads as a hierarchy and its lessons show keyboard focus | candidate | /learning/:id | /learning/${courseId} | 6 | 0 | passed |
| JOUR-049 | lesson-player.spec.ts | a learner works through a course to a certificate | candidate | /learning | /learning | 25 | 1 | passed |
| JOUR-050 | lesson-player.spec.ts | a course that does not exist is a final answer with no retry button | candidate | /learning/:id | /learning/c0000000-0000-0000-0000-00000000ffff | 3 | 0 | passed |
| JOUR-141 | login-failures.spec.ts | a network failure says the server could not be reached, not that credentials are wrong | unspecified | /login | /login | 5 | 1 | passed |
| JOUR-142 | login-failures.spec.ts | a 5xx shows the generic server message, never the response body | unspecified | /login | /login | 3 | 1 | passed |
| JOUR-143 | login-failures.spec.ts | a 503 keeps its own explanation (maintenance or outage) | unspecified | /login | /login | 2 | 1 | passed |
| JOUR-144 | login-failures.spec.ts | wrong credentials (401) still show the server message | unspecified | /login | /login | 2 | 1 | passed |
| JOUR-051 | messaging.spec.ts | a recruiter messages an applicant, the candidate replies, both see the conversation | candidate | /dashboard, /hiring/jobs/:id, /messages | /hiring/jobs/${jobId} | 25 | 1 | passed |
| JOUR-136 | messaging.spec.ts | a conversation never shows your own message as someone else’s while the session loads | candidate | /messages/:id | /messages/${threadId} | 13 | 4 | passed |
| JOUR-137 | messaging.spec.ts | a missing conversation or hiring job says so and offers no retry | unspecified | /hiring/jobs/:id, /messages/:id | /messages/${unknownId} | 8 | 0 | passed |
| JOUR-052 | mutation-feedback.spec.ts | apply shows pending state before any response exists, then reconciles on 201 | unspecified | /jobs/:id | /jobs/${job.jobId} | 10 | 0 | passed |
| JOUR-053 | mutation-feedback.spec.ts | employment attestation shows pending state, blocks dismissal, and survives retry | unspecified | /evidence | /evidence | 18 | 1 | passed |
| JOUR-054 | mutation-feedback.spec.ts | apply failure rolls back to idle with a safe error message, then retry succeeds | unspecified | /jobs/:id | /jobs/${job.jobId} | 12 | 0 | passed |
| JOUR-055 | mutation-feedback.spec.ts | apply conflict (409) reconciles to the server record instead of a dead Apply | unspecified | /jobs/:id | /jobs/${job.jobId} | 5 | 1 | passed |
| JOUR-056 | mutation-feedback.spec.ts | every rejected status (403, 404, 429) surfaces its message and stays idle | unspecified | /jobs/:id | /jobs/${job.jobId} | 6 | 0 | passed |
| JOUR-057 | mutation-feedback.spec.ts | rapid double activation sends exactly one request | unspecified | /jobs/:id | /jobs/${job.jobId} | 4 | 0 | passed |
| JOUR-058 | mutation-feedback.spec.ts | a response for one job never lands on another job the user moved to | unspecified | /jobs/:id | /jobs/${job.jobId} | 6 | 0 | passed |
| JOUR-059 | mutation-feedback.spec.ts | a verify-email rejection is still shown after the list refetch (regression) | unspecified | /evidence | /evidence | 10 | 2 | passed |
| JOUR-060 | mutation-feedback.spec.ts | reference request shows pending feedback and confirms only from the server | unspecified | /evidence | /evidence | 10 | 1 | passed |
| JOUR-061 | mutation-feedback.spec.ts | the pricing page asks for no card and never starts a purchase | unspecified | /checkout | /checkout | 6 | 0 | passed |
| JOUR-062 | mutation-feedback.spec.ts | offline submission fails truthfully and succeeds after reconnect | unspecified | /jobs/:id | /jobs/${job.jobId} | 10 | 0 | passed |
| JOUR-063 | mutation-feedback.spec.ts | a dead session (401) mid-mutation clears state and returns to sign-in with ?return= | unspecified | /jobs/:id | /jobs/${job.jobId} | 4 | 0 | passed |
| JOUR-064 | mutation-feedback.spec.ts | applied state is restored from the server after a reload (hydration) | unspecified | /jobs, /jobs/:id | /jobs/${job.jobId} | 8 | 1 | passed |
| JOUR-065 | mutation-feedback.spec.ts | "Send a new code" is locked for a minute after a send, then unlocks | unspecified | /evidence | /evidence | 11 | 1 | passed |
| JOUR-131 | mutation-feedback.spec.ts | Cancel closes the work email form, sends nothing and returns focus | unspecified | /evidence | /evidence | 7 | 1 | passed |
| JOUR-066 | navigation.spec.ts | a guarded deep link resumes after sign-in via ?return= | candidate | /evidence | /evidence | 10 | 1 | passed |
| JOUR-067 | navigation.spec.ts | sign-out clears the session and parks the user on /login | unspecified | /dashboard | /dashboard | 9 | 0 | passed |
| JOUR-068 | navigation.spec.ts | an unknown path renders the 404 page with working destinations | unspecified |  | /no-such-page | 7 | 0 | passed |
| JOUR-069 | navigation.spec.ts | client-side navigation retitles the document and announces it | unspecified | / | / | 3 | 0 | passed |
| JOUR-070 | navigation.spec.ts | the active header destination carries aria-current="page" | unspecified | /jobs | /jobs | 4 | 0 | passed |
| JOUR-071 | navigation.spec.ts | push navigation returns the viewport to the top | unspecified | / | / | 3 | 0 | passed |
| JOUR-072 | navigation.spec.ts | mobile menu is a dismissable disclosure with focus handoff | unspecified | / | / | 13 | 0 | passed |
| JOUR-073 | navigation.spec.ts | modal traps Tab, closes on Escape and restores focus to its opener | unspecified | /evidence | /evidence | 6 | 0 | passed |
| JOUR-074 | navigation.spec.ts | signed out, candidate and hiring accounts each get their own destinations | recruiter | /, /dashboard | / | 19 | 1 | passed |
| JOUR-121 | navigation.spec.ts | from the menu panel at 375 px | unspecified | /dashboard | /dashboard | 4 | 0 | passed |
| JOUR-122 | navigation.spec.ts | from the account menu at 1280 px | unspecified | /dashboard | /dashboard | 4 | 0 | passed |
| JOUR-076 | network-page.spec.ts | sends a request, shows it as sent, and withdraws it | unspecified | /network | /network | 9 | 0 | passed |
| JOUR-077 | network-page.spec.ts | finds a member by name and connects with them | unspecified | /network | /network | 7 | 0 | passed |
| JOUR-078 | network-page.spec.ts | does not offer the signed-in member as a connection of their own | unspecified | /network | /network | 5 | 0 | passed |
| JOUR-145 | not-found.spec.ts | renders 404, manages noindex robots meta tag, and exposes recovery links | unspecified |  | /definitely-not-a-real-route | 10 | 0 | passed |
| JOUR-146 | not-found.spec.ts | recovery links to /jobs and /dashboard navigate away and clear noindex | unspecified |  | /definitely-not-a-real-route | 10 | 0 | passed |
| JOUR-079 | notifications.spec.ts | a recruiter is told about a new applicant and lands on that job’s pipeline | candidate | /hiring | /hiring | 14 | 1 | passed |
| JOUR-080 | notifications.spec.ts | a candidate sees their application move and marks everything read | candidate | /dashboard | /dashboard | 15 | 2 | passed |
| JOUR-081 | notifications.spec.ts | someone with no notifications sees what will appear there | candidate | /notifications | /notifications | 3 | 0 | passed |
| JOUR-125 | offer-to-hire.spec.ts | the candidate accepts an offer and the hiring team sees the hire | unspecified | /applications, /notifications | /applications | 11 | 0 | passed |
| JOUR-126 | offer-to-hire.spec.ts | the candidate declines an offer and the hiring team is told | unspecified | /applications, /notifications | /applications | 8 | 0 | passed |
| JOUR-123 | offline-shell.spec.ts | reloads into the app shell when the network is gone | unspecified | /jobs | /jobs | 4 | 0 | passed |
| JOUR-115 | password-reset.spec.ts | a forgotten password can be reset from an emailed link | candidate | /dashboard, /login | /login | 25 | 1 | passed |
| JOUR-116 | password-reset.spec.ts | a reset link without a token says so | unspecified | /reset-password | /reset-password | 2 | 0 | passed |
| JOUR-082 | performance.spec.ts | client-side navigation responds within the gross-regression guard | candidate | / | / | 10 | 1 | passed |
| JOUR-083 | performance.spec.ts | signed-in pages do not shift as they load, on a phone or a desktop | candidate | /privacy | /privacy | 2 | 0 | passed |
| JOUR-085 | portfolio-resumes.spec.ts | adds a portfolio project and shows it after reload (F-26) | unspecified | /portfolio | /portfolio | 7 | 0 | passed |
| JOUR-086 | portfolio-resumes.spec.ts | creates a resume and shows it after reload (F-13) | unspecified | /resumes | /resumes | 6 | 0 | passed |
| JOUR-127 | portfolio-resumes.spec.ts | uploads a résumé file, keeps it after reload, downloads and deletes it (GAP-054) | unspecified | /resumes | /resumes | 11 | 0 | passed |
| JOUR-128 | portfolio-resumes.spec.ts | refuses a file that is not a PDF or Word document | unspecified | /resumes | /resumes | 4 | 0 | passed |
| JOUR-087 | privacy-contact.spec.ts | unverified privacy contacts are not represented as a staffed DPO or an SLA | unspecified | /privacy | /privacy | 6 | 0 | passed |
| JOUR-117 | profile-import.spec.ts | imports a JSON Resume after review, shows the source, and undoes it | candidate | /evidence, /import | /evidence | 24 | 0 | passed |
| JOUR-147 | reference-failures.spec.ts | a network failure says the server could not be reached | unspecified |  |  | 3 | 0 | passed |
| JOUR-148 | reference-failures.spec.ts | a 5xx shows the generic server message, never the response body | unspecified |  |  | 3 | 0 | passed |
| JOUR-149 | reference-failures.spec.ts | a refused link (4xx) keeps the server explanation | unspecified |  |  | 2 | 0 | passed |
| JOUR-088 | responsive.spec.ts | the header is one row, and the menu that holds navigation fits at every width | unspecified | /hiring/jobs/:id | /hiring/jobs/${seeded.jobId} | 18 | 0 | passed |
| JOUR-089 | responsive.spec.ts | a dialog is a bottom sheet on phones and a centred panel from 640 px | unspecified | /hiring/jobs/:id | /hiring/jobs/${seeded.jobId} | 13 | 0 | passed |
| JOUR-090 | restricted-account.spec.ts | shows an honest notice, reduced navigation and no refused requests | platform_admin | /dashboard | /dashboard | 24 | 1 | passed |
| JOUR-091 | session-resilience.spec.ts | a throttled session check explains itself and recovers with Try again | candidate | /dashboard | /dashboard | 7 | 1 | passed |
| JOUR-138 | session-resilience.spec.ts | a failed work-history load offers Try again and never shows the empty state | candidate | /evidence | /evidence | 6 | 1 | passed |
| JOUR-093 | settings-page.spec.ts | saves a preference and keeps it after reload (F-15) | unspecified | /settings | /settings | 9 | 2 | passed |
| JOUR-094 | settings-page.spec.ts | offers only controls the product acts on (C-29, K-15) | unspecified | /settings | /settings | 3 | 0 | passed |
| JOUR-095 | settings-page.spec.ts | connections-only visibility saved in Settings is what the profile shows (K-15) | unspecified | /profile, /settings | /settings | 5 | 0 | passed |
| JOUR-096 | settings-page.spec.ts | command search opens with Ctrl+K, filters, and navigates (F-20) | unspecified | /dashboard | /dashboard | 8 | 0 | passed |
| JOUR-097 | settings-page.spec.ts | command search closes on Escape and returns focus (F-20) | unspecified | /dashboard | /dashboard | 5 | 0 | passed |
| JOUR-150 | signup-failures.spec.ts | a 5xx shows the generic server message, never the response body | unspecified | /signup | /signup | 4 | 1 | passed |
| JOUR-151 | signup-failures.spec.ts | a network failure says the server could not be reached and keeps the form | unspecified | /signup | /signup | 4 | 1 | passed |
| JOUR-152 | signup-failures.spec.ts | an existing email (409) still says to sign in instead | unspecified | /signup | /signup | 3 | 1 | passed |
| JOUR-153 | signup-failures.spec.ts | two submits in the same tick send exactly one request | unspecified | /signup | /signup | 3 | 1 | passed |
| JOUR-099 | skills-graph.spec.ts | adding a skill shows it with its related skills, and it cannot be added twice | candidate | /profile | /profile | 10 | 0 | passed |
| JOUR-100 | ui-sweep.spec.ts | sign-in with return=${target} stays on this site | candidate | /login | /login?return=${encodeURIComponent(target)} | 6 | 0 | passed |
| JOUR-101 | web-ui.spec.ts | renders landing page with accessibility skip-link and truthful PWA capability status | unspecified | / | / | 17 | 0 | passed |
| JOUR-102 | web-ui.spec.ts | guards the dashboard and displays career cockpit after real sign-in | candidate | /, /dashboard | /dashboard | 22 | 1 | passed |
| JOUR-103 | web-ui.spec.ts | authenticates candidate via login page and redirects to dashboard (F-01) | candidate | /login | /login | 19 | 1 | passed |
| JOUR-104 | web-ui.spec.ts | pricing is truthful: free, no card, and paid plans cannot be bought (F-16) | candidate | /checkout | /checkout | 9 | 1 | passed |
| JOUR-105 | web-ui.spec.ts | navigates to evidence page and validates work history attestations with anti-fraud checks | candidate | /evidence, /login | /evidence | 25 | 2 | passed |
| JOUR-106 | web-ui.spec.ts | takes a challenge in a session and is told plainly that nothing was run or scored | candidate | /assessments, /login | /login | 18 | 1 | passed |
| JOUR-107 | web-ui.spec.ts | browses real job postings, is asked to sign in, then applies and tracks it | candidate | /applications, /jobs, /jobs/:id | /jobs | 18 | 0 | passed |
| JOUR-108 | web-ui.spec.ts | renders privacy policy and terms of service pre-launch gates | unspecified | /privacy, /terms | /privacy | 12 | 0 | passed |
| JOUR-139 | web-ui.spec.ts | a wrapped price heading keeps a display line height | unspecified | /checkout | /checkout | 3 | 0 | passed |
| JOUR-140 | web-ui.spec.ts | the file field button looks like the rest of the buttons | candidate | /import | /import | 4 | 0 | passed |
| JOUR-109 | work-history-removal.spec.ts | removes a mistaken role after saying what goes with it, and keeps the rest | candidate | /evidence | /evidence | 25 | 2 | passed |

## 4. Documented target journeys (J-01..J-28) against code and tests

A documented journey is *cited* when a source or test file names its ID. Citation is weak evidence of intent, not proof that the terminal outcome is reachable; the full comparison is in [DOC_CODE_RECONCILIATION](../quality/DOC_CODE_RECONCILIATION.md).

| ID | Journey | Personas | Terminal outcome | Cited by source | Cited by tests (result) | Status/confidence |
| --- | --- | --- | --- | --- | --- | --- |
| J-01 | Learn → Prove → Showcase | P-A, P-B | Portfolio with verified signals | none | e2e/core-loop.spec.ts (passed) | PARTIALLY_IMPLEMENTED/MEDIUM |
| J-02 | Apply → Track → Hire | P-A, P-B | Offer accepted | none | unit/jobs-applications-domain.test.ts (passed), e2e/core-loop.spec.ts (passed), e2e/offer-to-hire.spec.ts (passed), integration/offer-and-auth-audit.test.ts (passed) | PARTIALLY_IMPLEMENTED/MEDIUM |
| J-03 | Post → Source → Hire | P-C, P-E, P-S | Offer extended | none | e2e/core-loop.spec.ts (passed), e2e/offer-to-hire.spec.ts (passed) | PARTIALLY_IMPLEMENTED/MEDIUM |
| J-04 | Org Setup → Team → Launch | P-C, P-E | First hire | none | none | UNKNOWN/LOW |
| J-05 | Profile → Network → Referral | P-A, P-B | Referred hire | none | none | UNKNOWN/LOW |
| J-06 | AI Career Path: Gap → Plan → Execute | P-B | Gaps addressed | none | none | UNKNOWN/LOW |
| J-07 | Creator: Author → Publish → Monetize | P-G | Revenue | none | none | UNKNOWN/LOW |
| J-08 | Mentor: Match → Guide → Impact | P-H | Impact measured | none | none | UNKNOWN/LOW |
| J-09 | Institution: Cohort → Place → Track | P-I | Placement reported | none | none | UNKNOWN/LOW |
| J-10 | Agency: Multi-Org → Pipeline → Bill | P-F | Client invoice | none | none | UNKNOWN/LOW |
| J-11 | Extension: Install → Local-First → Sync | P-A | Profile diff applied | none | none | UNKNOWN/LOW |
| J-12 | B2B2C Graduation Flywheel | P-I, ML | Independent candidate | none | none | UNKNOWN/LOW |
| J-13 | Institutional Media Authoring | P-G, P-K | Course assigned to batch | none | none | UNKNOWN/LOW |
| J-14 | Institutional Procurement & Licensing | P-J | Seats provisioned | none | none | UNKNOWN/LOW |
| J-15 | Faculty: Teach → Monitor → Intervene | P-K | At-risk students intervened | none | none | UNKNOWN/LOW |
| J-16 | Corporate L&D: Mandate → Track → Certify | P-L, P-T | Certification + HRIS sync | none | none | UNKNOWN/LOW |
| J-17 | LinkedIn Migration On-ramp | New user | Native account complete | none | none | UNKNOWN/LOW |
| J-18 | Creator: Author → Publish → Sell → Payout | P-G | Monthly settlement | none | none | UNKNOWN/LOW |
| J-19 | Self-Paced Learner: Discover → Certify | P-M | Path enrolled | none | none | UNKNOWN/LOW |
| J-20 | Learner: Path → Courses → Capstone → Cert | P-M | Program certificate | none | none | UNKNOWN/LOW |
| J-21 | Contestant: Register → Compete → Rank → Certify | P-Q | Certification badge | none | none | UNKNOWN/LOW |
| J-22 | Researcher: Company → Reviews → Compare → Apply | P-O | Apply started | none | none | UNKNOWN/LOW |
| J-23 | Author: Post → Engage → Article → Newsletter | P-N | Audience established | none | none | UNKNOWN/LOW |
| J-24 | Reviewer: Write → Moderate → Publish → Response | Any verified user | Published review | none | none | UNKNOWN/LOW |
| J-25 | Peer Reviewer: Assigned → Rubric Review → Feedback | Student | Grade finalized | none | none | UNKNOWN/LOW |
| J-26 | Career Switcher: Assess → Plan → Transition | P-R | Role transition confirmed | none | none | UNKNOWN/LOW |
| J-27 | Hiring Manager: Define → Assess → Hire → Track | P-S | Post-hire outcome recorded | none | none | UNKNOWN/LOW |
| J-28 | Skills Analyst: Analyze → Recommend → Measure | P-T | Learning program impact reported | none | none | UNKNOWN/LOW |

3 of 28 documented journeys are cited by any code or test file; the other 25 have **no implementation evidence that names them** (status UNKNOWN, not NOT_IMPLEMENTED: parts of them may exist under other names, such as the e2e journeys above).

Fields not derivable by static analysis (start condition, user inputs, validation rules, business logic per step, decision branches, recovery paths, exit conditions, related journeys) are **not recorded** rather than invented. The test's own steps and assertions are in the JSON.
