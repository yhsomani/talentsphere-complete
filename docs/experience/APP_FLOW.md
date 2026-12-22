# TalentSphere — APP_FLOW.md v6.0

> **Status.** Living document. The route table describes the current app; the numbered sections describe intended journeys.

Source cross-check: `431c425a`, 2026-10-23; the route table, durability labels and
the as-wired journey diagrams re-checked against `466ba74`, 2026-11-30 (documentation
audit; UX gaps are in the [gap register](../governance/GAP_REGISTER.md) §2.4 and §2.5);
the route table and "Where navigation lives" re-read on 2026-12-22 after the frontend
rebuild (ADR-050), which changed no route, guard or API call.
The table below is the current router; numbered sections retain the intended journey model and are not acceptance
claims. Request/error behavior is owned by [API_CONTRACTS.md](../engineering/API_CONTRACTS.md).

## Current browser routes

`App.tsx` mounts 33 child routes under one `Layout`; 20 are wrapped with `RequireAuth`,
which checks only the non-secret signed-in marker (the session itself is the httpOnly
cookie, ADR-019). No route has a role guard: Admin and Hiring check the role inside the
page. `SessionProvider` loads current user/profile/memberships from the API. Server
permissions still decide every protected action. A missing marker redirects to
`/login?return=...`; the login helper validates local return paths.

| Routes | UI access / purpose |
| --- | --- |
| `/`, `/login`, `/signup` | Public landing and credentials |
| `/forgot-password`, `/reset-password` | Public password reset by emailed link (ADR-019) |
| `/jobs`, `/jobs/:id` | Public browsing; application requires authentication |
| `/reference/:id` | Public shell; emailed token authorizes reference access/submission |
| `/verify/:hash` | Public proof verification |
| `/checkout`, `/privacy`, `/terms` | Public shells; purchase/account calls need a session; legal text is draft |
| `/dashboard`, `/profile`, `/settings` | Guarded account workspaces |
| `/applications`, `/evidence`, `/assessments` | Guarded application/evidence/challenge workflows. The candidate accepts or declines an offer on `/applications` (ADR-036). `/assessments` is called Challenges in the navigation |
| `/import`, `/goal` | Guarded profile import (reached from Evidence, ADR-033) and career goal (reached from Profile → Skills, ADR-034); both durable |
| `/portfolio`, `/resumes`, `/network` | Guarded. Portfolio, connections, résumés, résumé exports and uploaded résumé files are durable (ADR-038, ADR-039); Network's people search stores nothing (`GET /api/v1/search` is stateless). All three are in the top bar on a wide screen and in the menu on a narrow one (GAP-061 closed) |
| `/learning`, `/learning/:id`, `/career` | Guarded course and career views. Courses, enrolment, progress and certificates are durable; Career readiness reads skill freshness, which is durable since ADR-040; the readiness check itself is stateless. Learning is in the top bar and the menu; Career readiness is reached from Profile → Skills |
| `/notifications`, `/messages`, `/messages/:id` | Guarded messaging and notifications |
| `/hiring`, `/hiring/jobs/:id`, `/admin` | Guarded shells; API role/ownership checks remain essential |
| `/reports` | Guarded. What this person reported and its outcome, and the decisions about their account or content with an appeal form (`ReportsPage.tsx`). A restricted account reaches it too |
| `/moderation` | Guarded. For moderators and platform admins: reports waiting for a decision, decided reports, and appeals (`ModerationPage.tsx`, F-24). The API checks the role on every route |
| `*` | NotFoundPage |

`/register`, `/courses`, `/challenges`, `/career/*`, `/recruiter/*`,
`/hm/dashboard`, `/paths`, `/teach/*`, `/cart`, `/orders`, `/feed`, `/posts/:id`,
`/articles/:id`, `/communities`, `/events` and `/institution/*` below are planned
browser routes, not mounted routes. Backend endpoints with similar names do not
make those pages exist.

### Where navigation lives

`destinationsFor` in `apps/web/src/components/navigation.ts` decides what each person sees, and `Layout.tsx` places it. From 1024 px a signed-in person has the destinations in the top bar; below that, a top bar with a menu that lists everything, and a tab bar with the main destinations. What is shown is a convenience: the API decides what is allowed.

| Who | Main destinations | Also in the top bar and the menu |
| --- | --- | --- |
| Signed out | Jobs, Pricing, and Sign in or Create account | |
| Candidate | Dashboard, Jobs, Applications, Work history, Messages | Resumes |
| Recruiter, hiring manager, platform admin | Dashboard, Hiring, Jobs, Messages | Resumes; Moderation and Admin for a platform admin |
| Moderator | As for a candidate, or for hiring with a hiring role | Moderation as well |
| Suspended or banned account | Dashboard, Profile, Reports and decisions | Nothing else (K-14) |

Notifications is the bell in the top bar; on a wide screen Messages is a round button beside it. Profile, Settings, and Reports and decisions are in the account menu on a wide screen and in the menu on a narrow one. "Go to page" (Ctrl or Cmd K) finds any of these by name.

Portfolio, Network, Learning and Challenges have no menu entry since 2026-12-22, because they are not in the first release ([ADR-051](../engineering/DECISIONS.md#adr-051--first-release-scope-and-two-application-rules)). Their pages still open by address and the API is unchanged. For the same reason "Only my connections" is offered as a profile visibility only to a person who already chose it (`visibilityOptions` in `apps/web/src/lib/visibility.ts`). Two in-page links to other features outside the release stay for now: `/import` on Work history (F-112) and `/career` on the profile (F-91).

**Reporting.** A signed-in person can report a job from its page and a message from its conversation (`ReportButton.tsx`). A job's own hiring team does not get the button. A moderator sees the reported message and who sent it, not the rest of the conversation, and only when the person who reported it received it; the report dialog says so.

### Journeys as wired (2026-12-01)

These diagrams show what the screens actually connect today. Dotted lines are
indirect (email, notification) or keyboard-palette-only paths.

```mermaid
flowchart TD
  L["/ Landing"] --> SU["/signup (POST /auth/register)"]
  L --> J["/jobs (GET /jobs)"]
  SU --> D["/dashboard"]
  D --> EV["/evidence: add role (POST /candidates/work-history)"]
  EV --> VE["Verify work email (POST .../verify-email)"]
  EV --> RR["Request reference (POST .../references/request)"]
  RR -.->|"emailed link"| RF["/reference/:id (referee, public)"]
  EV --> IM["/import"]
  D --> J
  D -->|"next steps incl. Set a career goal"| GO
  J --> JD["/jobs/:id (GET /jobs/:id/match)"]
  JD -->|"anonymous"| LG["/login?return=/jobs/:id"]
  LG --> JD
  JD -->|"draft autosaves; POST /jobs/:id/apply"| AP["/applications"]
  AP -->|"withdraw, or decline an offer"| WD["withdrawn"]
  AP -->|"accept an offer"| HI["hired"]
  AP -.->|"hiring team acts"| NT["/notifications (bell)"]
  NT --> MS["/messages/:id (reply)"]
  D --> PR["/profile (account menu or menu)"]
  PR --> GO["/goal (link in Skills)"]
  PR --> CA["/career (link in Skills)"]
  D -->|"top bar or menu"| PF["/portfolio, /resumes, /network, /learning, /assessments"]
```

```mermaid
flowchart TD
  L["/ Landing: Start hiring"] --> SU["/signup?role=recruiter"]
  SU --> H["/hiring"]
  H -->|"no org yet"| ORG["Create organization (POST /organizations)"]
  ORG --> H
  H -->|"POST /jobs (draft)"| JB["Job draft"]
  JB -->|"PATCH /jobs/:id/status: published"| PUB["Published, visible on /jobs"]
  H --> HJ["/hiring/jobs/:id (GET /jobs/:id/applications)"]
  HJ -->|"POST /applications/:id/transition"| ST["in_review, shortlisted, interviewing, offered, hired or rejected"]
  ST -.->|"candidate accepts or declines; notification"| AN["Offer accepted or declined"]
  HJ -->|"Message: POST /threads"| CV["/messages/:id"]
  HJ -->|"PATCH status"| PC["paused or closed"]
  D["/dashboard (org jobs summary)"] --> H
```

Closed since 2026-11-30: onboarding next step for the goal (GAP-052), draft
autosave (GAP-053), menu entry points (GAP-061) and the candidate's offer answer
(GAP-050, ADR-036). Still missing against the target journeys below: recruiter
sourcing, interview scheduling and scorecards (GAP-051), and any institution or
hiring-manager-specific screen (GAP-055). The integrated view of these flows is
in [FLOWMINDMAP](../history/consolidated-2026-12/FLOWMINDMAP.md#b-user-journeys).

## 1. Navigation Model

### Public
`/`, `/login`, `/register`, `/verify/:hash`

### Authenticated core
`/dashboard`, `/profile`, `/jobs`, `/applications`, `/courses`, `/challenges`, `/messages`, `/notifications`, `/settings`

### Career intelligence
`/career/readiness`, `/career/transition`, `/career/benchmarks`, `/salaries`

### Recruiter
`/recruiter/search`, `/recruiter/pools`, `/recruiter/analytics`, `/hm/dashboard`

### Learning
`/paths`, `/teach/*`, `/cart`, `/checkout`, `/orders`

### Social
`/feed`, `/posts/:id`, `/articles/:id`, `/communities`, `/events`

### Institutional
`/institution/*`

## 2. Universal Request Flow

```text
User action
→ UI validation
→ API request
→ AuthN
→ AuthZ + purpose policy
→ domain validation
→ transaction
→ event/audit
→ response
→ query/cache update
→ user feedback
```

## 3. Candidate Core Flow

```text
Landing
→ Sign up / Sign in
→ Onboarding
→ Career goal
→ Skill profile
→ Gap analysis
→ Learning
→ Practice
→ Evidence
→ Career profile
→ Job discovery
→ Match explanation
→ Application
→ Interview
→ Outcome
→ Feedback
→ Next action
```

### Built today (checked against the code, 2026-12-09)

The sequence above is the target journey. Status of each step in the code:

| Step | Status | Evidence |
| --- | --- | --- |
| Landing, sign up / sign in | Built | `LandingPage.tsx`, `SignUpPage.tsx`, `LoginPage.tsx`; password reset by emailed link |
| Onboarding | Partial | No onboarding screen or wizard. `DashboardPage.tsx` shows a numbered "Next steps" list derived from the account's data: complete profile, add work history, set a career goal, verify a role, apply to a job |
| Career goal | Built | `GoalPage.tsx` at `/goal`, `GET/PUT/DELETE /api/v1/goals/mine`, durable; reached from the dashboard step and Profile → Skills |
| Skill profile | Partial | No standalone skills route. The Skills section of `/profile` (`SkillsSection.tsx`) lets the candidate list catalogue skills (recorded as self-attestation through `POST /api/v1/skills/freshness`, durable) and shows the skills that go with each. Proof of a skill comes through evidence (`/evidence`) and is shown per goal skill on `/goal` ("Shown" or "Not shown yet", strongest rung, sources) |
| Gap analysis | Partial | `/goal` lists the skills postings for the target role ask for (only the 15 most in-demand, `GOAL_MAX_SKILLS` in `packages/domain/src/career-goals.ts`, so the list is not exhaustive), how many postings ask for each, whether you have shown it, and one next step per skill. It is a per-skill list, not a scored gap analysis |
| Learning | Built, not linked from the goal | `/learning` and `/learning/:id`: courses, enrolment, lesson completion, certificate number on completion (`LearningPage.tsx`, `CoursePage.tsx`). The `/goal` next step points only to `/evidence`, never to a course |
| Practice | Built | `/assessments` (`AssessmentsPage.tsx`): `/api/v1/challenges`, start-session, submit; durable. The evaluator never runs the submitted code (`challenge-routes.ts`) |
| Evidence | Built | `/evidence`; a challenge submission is also stored once per challenge as unverified evidence (`challenge-routes.ts`) |
| Career profile | Partial | `/profile`, `/portfolio`, `/resumes`, and the `/career` readiness check (stateless). There is no single career-profile page |
| Job discovery | Built | `/jobs` (public) and `/jobs/:id` |
| Match explanation | Built | `JobDetailPage.tsx` calls `GET /api/v1/jobs/:id/match` and shows "You’ve shown X of Y" required skills, with how many are verified by someone else; hidden when the job lists no required skills |
| Application | Built | `POST /api/v1/jobs/:id/apply` with draft autosave, `/applications` to track, withdraw, accept or decline an offer |
| Interview | Status text only | The candidate sees "You are in the interview stage." on `/applications`. Scheduling, assessments and scorecards are `FEATURE_HIRING_EXTRAS` routes, parked and API only |
| Outcome | Built | `/applications` shows offered, hired, rejected and withdrawn with a plain explanation; the candidate is notified when the hiring team moves the application (`candidateApplicationUpdate` in `server.ts`) |
| Feedback | Not built for candidates | The recorded rejection reason is deliberately never shown to the candidate (BR-19, `applicationForCandidate` in `packages/domain/src/applications.ts`); it appears only to the hiring team on `HiringJobPage.tsx`, and the candidate sees "The company decided not to move forward." Application feedback routes (`/api/v1/applications/:id/feedback`) are parked and API only |
| Next action | Partial | The dashboard's "Next step" card (`NextMove.tsx`) walks a candidate from profile to "Apply to a job"; once every step is done it says "You’re all set" and points to the open jobs. For a hiring team it then says how many applications wait for a first review. There is no follow-up tied to an application outcome (offer, hire or rejection) |

## 4. Recruiter Flow

```text
Organization setup
→ Job creation
→ Publish readiness
→ Candidate discovery
→ Evidence-aware review
→ Shortlist
→ Communication
→ Interview
→ Scorecard
→ Decision
→ Outcome record
```

**Built today (each step read from `apps/web/src`, `apps/api/src`, `packages/domain/src` on 2026-12-09, `955bbe4`; a read of the source, not a test result):**

| Step | State | Evidence |
| --- | --- | --- |
| Organization setup | Built, restricted when deployed | `HiringPage.tsx` lists `GET /api/v1/organizations/mine` and creates one with `POST /api/v1/organizations`. `ORGANIZATION_CREATION` defaults to `admins_only` in staging and production (a platform admin creates the organisation and adds its people, ADR-041) |
| Job creation | Built | `POST /api/v1/jobs` from `HiringPage.tsx` |
| Publish readiness | Partly | Publishing is `PATCH /api/v1/jobs/:id/status`: `transitionJobStatus` enforces who may act and which moves are legal (BR-11, BR-12), and `assertJobPlanAllowsPublishing` enforces the plan limit. There is no check that a job's content is complete; the readiness validator in the domain (`validateCoursePublishReadiness`) covers courses only. Publishing also creates job alerts for matching saved searches |
| Candidate discovery | Parked | Talent pools (`FEATURE_HIRING_EXTRAS`) and recruiter discovery routes (`FEATURE_BEHAVIORAL_SCORING`) are parked: both are off in staging and production unless a stored flag turns them on, and no web screen calls them (`parked.ts`). Talent pools keep their data in process memory (`talent-pool-routes.ts` holds them in `Map`s), unlike interviews, which persist through `storage.interviews`. The recruiter talent-segmentation routes (`/api/v1/recruiter/talent-segmentation/*`) are in `FEATURE_BEHAVIORAL_SCORING`, also parked |
| Evidence-aware review | Built | `HiringJobPage.tsx` shows each applicant's cover letter and attached evidence with its verification status |
| Shortlist | Built | "Start review" and "Shortlist" in `STAGE_ACTIONS` |
| Communication | Built | `HiringJobPage.tsx` opens a thread with `POST /api/v1/threads`; `MessagesPage.tsx` and `ConversationPage.tsx` carry the messages |
| Interview, Scorecard | Parked, API only | `/api/v1/interviews/*` (assessments, scorecards, review) are in `FEATURE_HIRING_EXTRAS`: off when deployed unless a stored flag enables them, no web screen. Once enabled they persist through `storage.interviews` (PostgreSQL-backed, migration 00026, outside tests). The web app offers only "Move to interviews" |
| Decision | Built | "Make offer", "Mark hired" and a confirmed reject (with an optional reason, recorded only if given) in `HiringJobPage.tsx`. The hiring team may mark an offered application hired itself; the candidate can also accept (`candidateAcceptsOffer`, GAP-050) |
| Outcome record | Partly | `hiredAt`, `rejectedAt` and the optional rejection reason are stored on the application. No post-hire outcome (retention, performance) is recorded |

## 5. Institution Flow

```text
Create tenant
→ Configure programs
→ Manage seats/users
→ Assign learning
→ Track progress
→ Assess
→ Credential
→ Employer transition
→ Graduation / independence
```

**Built today (each step searched in `apps/web/src`, `apps/api/src`, `packages/domain/src` and `supabase/migrations` on 2026-12-09, `0351bd6`; a read of the source, not a test result):**

| Step | State | Evidence |
| --- | --- | --- |
| Create tenant | Partly | There is no institution type. An institution is an ordinary organisation, which a platform admin creates (`ORGANIZATION_CREATION` defaults to `admins_only`, ADR-041); the `institution_admin` role exists and counts only for an owner or admin of that organisation (`administersInstitution`, `alumni-routes.ts`) |
| Configure programs, manage seats/users | Not built | No program, cohort or seat model exists in the API, domain or migrations. The alumni code says seat codes "are not issued or checked by anything yet", so a seat is confirmed by an administrator |
| Assign learning | Not built | Learners enrol themselves (`POST /api/v1/courses/:id/enroll`, `LearningPage.tsx`); nothing assigns a course to a person or batch |
| Track progress | Learner side only | `GET /api/v1/courses/:id/progress` serves the learner (`CoursePage.tsx`). No institution-facing progress view exists. `/api/v1/learning/impact/dashboard` aggregates outcomes that learners record themselves and publishes only past a cohort floor (BR-189) |
| Assess | Built (candidate side) | `AssessmentsPage.tsx` and `/api/v1/challenges` |
| Credential | Built for course completion | Finishing a course mints a certificate (`mintCourseCertificate`, `packages/domain/src/lms.ts`), listed for the learner by `GET /api/v1/certificates/my` and `CredentialsSection.tsx`, publicly verifiable by number or hash (`/api/v1/certificates/:certificateNumber`, `/certificates/verify/:hash`) and revocable by an admin or instructor (BR-154, GAP-024). Verifying an evidence item as an institution accepts an actor holding `institution_admin`, `instructor` or `platform_admin` (`evidence.ts`). Nothing issues a credential on behalf of an institution's own program, because no program model exists |
| Employer transition, graduation / independence | Parked | Only alumni affiliation with a graduation year exists (`alumni-routes.ts`, migration 00033). Those routes belong to `FEATURE_COMMUNITY`, which is off in staging and production unless a stored flag turns it on, runs in memory and has no web screen (`parked.ts`, `PARKED_FEATURES`) |

## 6. Recovery

```text
Failure
→ Explain what failed
→ Preserve user work
→ Retry safely
→ Offer alternate path
→ Confirm final state
```

## 7. State Preservation

Refresh/back/forward/mobile interruption must not cause silent data loss.

**Built today (read from `apps/web/src` on 2026-12-09, `8867927`):** only the job application form keeps work. `JobDetailPage.tsx` autosaves the cover letter and attached evidence to `PUT /api/v1/jobs/:id/draft` 800 ms after an edit and tries to send the last edit on leaving the page or `pagehide` (with `keepalive`). Saves normally run one at a time and a newer edit waits for the one in flight. Leaving the page is the exception: that flush is sent at once, even while an earlier save is in flight, and the API applies the writes to one draft (save, discard, restore) one at a time in the order they arrive, so the newest request to arrive wins and a discard is not undone by a save that read the draft first (GAP-262). A submit in flight still blocks the flush; if the submit fails, the note is queued and saved again (GAP-301). A person whose earlier application to the job was withdrawn, rejected or expired sees the form again, and the first save starts a new draft (GAP-300). The order is arrival order, not send order: if the network delivers the older request last, the older text still wins (GAP-267). A submit that races the very first autosave can also leave an active draft for an applied job (GAP-268). No other form is saved. Some are guarded (2026-12-22, `c169542`): `useUnsavedChanges` asks before a reload, a closed tab or a followed link on the conversation reply, settings, profile, challenge session, reference, add-role and reference-request forms, and on a job application whose draft could not be saved; dialogs passed `dirty` ask before closing (`Modal`). The browser's Back button is not covered. The web app's only `localStorage`/`sessionStorage` use is the session marker (`lib/session.ts`, `lib/SessionContext.tsx`). The rule above is therefore still a target for Back navigation and for unguarded forms.

**Confirmations, applying again and settings (2026-12-22, `c169542`):**

- A question comes before: suspending or reactivating a user and turning maintenance mode on (`AdminPage`); making an offer and marking hired (`HiringJobPage`); withdrawing an application or declining an offer (`ApplicationsPage`); declining or withdrawing a connection request (`NetworkPage`); removing a role (`EvidencePage`); submitting a reference (`ReferencePage`); clearing the goal (`GoalPage`); cancelling or undoing an import (`ImportPage`); deleting a résumé file (`ResumeFiles`); leaving a challenge session with code typed (`AssessmentsPage`).
- After a withdrawn, rejected or expired application, the job page offers the application form again (ADR-051; `JobDetailPage`).
- Settings offers "who can send you messages". It no longer shows "show email" or "show activity": their only readers are parked routes (`apps/api/src/parked.ts`). Restore them if those routes are unparked. Saved values are left unchanged.

## 8. Critical Error Screens

- 401: session expired → reauthenticate without losing return intent.
- 403: explain access scope → do not leak existence-sensitive information.
- 404: safe not-found experience.
- 409: concurrency/idempotency conflict → show current state + recovery.
- 429: rate limit → show retry timing.
- 5xx: generic user message + request ID + retry.
- Maintenance: explain scope and retry path.

**Built today (read from `apps/web/src/lib/api.ts` and `apps/api/src/server.ts` on 2026-12-09, `8867927`):**

| Status | In the web app |
| --- | --- |
| 401 | Done. A 401 while signed in clears the session and redirects to `/login?return=<current path>`; the sign-in page says why. Login itself uses a plain `fetch`, so a wrong password is not a "session expired". |
| 403 | No shared screen. `api.ts` deliberately leaves 403 to the caller; `HiringJobPage`, `ConversationPage` and `ReferencePage` treat 403 and 404 alike, and `ProfilePage` hides sections the role cannot use. |
| 404 | Done for unknown routes (`NotFoundPage`, catch-all route in `App.tsx`). A missing record is handled per page. |
| 409 | Per page only: `JobDetailPage`, `HiringPage` (slug taken) and `SignUpPage`. There is no shared "show current state and recover" view. |
| 429 | Done. The message gives the `Retry-After` wait in seconds or minutes, or the server's own text. |
| 5xx | Done. For callers of `apiJson`, a masked "problem on its side" message with the request reference (`Reference: <id>`) is shown (GAP-063); a 503 speaks for itself. `LoginPage` and `SignUpPage` use a plain `fetch` (a 401 there means wrong credentials) but build other errors with the same helper (`apiErrorFromResponse`), so a 5xx on sign-in or registration is masked and carries the reference too, and both end a hung request after 20 s. Failed loads render the shared `LoadError` (`components/ui/Feedback.tsx`: message plus one "Try again" button, which reloads the page unless the page passes its own retry), used across the pages; a render crash lands in `RouteErrorBoundary`. Mutations (saves, sends) show the message inline and have no automatic retry. |
| Network failure, timeout | Done. `apiJson` ends a request after 20 s by default and says whether it timed out or could not connect. A caller can replace that limit: résumé uploads (`ResumeFiles`) allow 120 s, and `PaidPlans` passes its own abort signal with no deadline, so those requests can wait longer. |
| Maintenance | While the `SYSTEM_MAINTENANCE` flag is on, the API refuses writes with 503, "Reading still works; try again shortly" and a `Retry-After: 300` header (`server.ts`, CF-42). Not refused: reads, `/api/v1/admin/*`, sign-in, sign-out, the Stripe webhook, and the stateless compute-only POSTs in `STATELESS_ROUTES`. The web app reads `Retry-After` only for 429, so the 300 seconds is not shown. The web app shows that message where a write fails; there is no site-wide maintenance banner. |

## 9. Assessment Flow

```text
Start assessment
→ bind session/policy
→ load protected content
→ answer
→ autosave
→ warning checkpoints
→ submit
→ server validation
→ score
→ result
```

No AI candidate assistance during AI_PROHIBITED.

## 10. Evidence Flow

```text
Evidence created
→ provenance recorded
→ validation
→ verification (when required)
→ status
→ capability update
→ matching/recommendation recalculation
→ audit
```

## 11. Detailed Behavioral Corpus

The complete corpus is canonical elsewhere: the 28 journeys (J-01 to J-28) are in [`JOURNEY_REGISTRY.md`](JOURNEY_REGISTRY.md), and the 66 workflows, integrity traces and state machines are in [`../registries/BUSINESS_RULE_REGISTRY.md`](../registries/BUSINESS_RULE_REGISTRY.md#talentsphere--workflows_and_business_rulesmd-v60) (former `WORKFLOWS_AND_BUSINESS_RULES.md`) §10. SSOT Part V holds the rules. This document is the navigation and application-flow view and does not repeat those definitions. A second copy of the workflow register that was here was removed on 2026-10-21.


