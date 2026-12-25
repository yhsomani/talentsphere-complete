# TalentSphere journeys

## Authority

Canonical user journeys are J-01 through J-28. These are target journeys, not a passing test inventory. A [limited manual journey audit (2026-12-15)](../reports/MANUAL_JOURNEY_AUDIT_2026-12-15.md) covers selected authentication and recruiter/application flows only; it is not a full audit of all 28 journeys and does not certify every terminal outcome. Isolated API assertions do not prove the terminal outcomes below.

## Journey register

### 16.1 Complete Journey Register (J-01..J-28)

| ID | Name | Persona | Terminal |
| --- | --- | --- | --- |
| J-01 | Learn → Prove → Showcase | P-A, P-B | Portfolio with verified signals |
| J-02 | Apply → Track → Hire | P-A, P-B | Offer accepted |
| J-03 | Post → Source → Hire | P-C, P-E, P-S | Offer extended |
| J-04 | Org Setup → Team → Launch | P-C, P-E | First hire |
| J-05 | Profile → Network → Referral | P-A, P-B | Referred hire |
| J-06 | AI Career Path: Gap → Plan → Execute | P-B | Gaps addressed |
| J-07 | Creator: Author → Publish → Monetize | P-G | Revenue |
| J-08 | Mentor: Match → Guide → Impact | P-H | Impact measured |
| J-09 | Institution: Cohort → Place → Track | P-I | Placement reported |
| J-10 | Agency: Multi-Org → Pipeline → Bill | P-F | Client invoice |
| J-11 | Extension: Install → Local-First → Sync | P-A | Profile diff applied |
| J-12 | B2B2C Graduation Flywheel | P-I, ML | Independent candidate |
| J-13 | Institutional Media Authoring | P-G, P-K | Course assigned to batch |
| J-14 | Institutional Procurement & Licensing | P-J | Seats provisioned |
| J-15 | Faculty: Teach → Monitor → Intervene | P-K | At-risk students intervened |
| J-16 | Corporate L&D: Mandate → Track → Certify | P-L, P-T | Certification + HRIS sync |
| J-17 | LinkedIn Migration On-ramp | New user | Native account complete |
| J-18 | Creator: Author → Publish → Sell → Payout | P-G | Monthly settlement |
| J-19 | Self-Paced Learner: Discover → Certify | P-M | Path enrolled |
| J-20 | Learner: Path → Courses → Capstone → Cert | P-M | Program certificate |
| J-21 | Contestant: Register → Compete → Rank → Certify | P-Q | Certification badge |
| J-22 | Researcher: Company → Reviews → Compare → Apply | P-O | Apply started |
| J-23 | Author: Post → Engage → Article → Newsletter | P-N | Audience established |
| J-24 | Reviewer: Write → Moderate → Publish → Response | Any verified user | Published review |
| J-25 | Peer Reviewer: Assigned → Rubric Review → Feedback | Student | Grade finalized |
| J-26 | Career Switcher: Assess → Plan → Transition | P-R | Role transition confirmed |
| J-27 | Hiring Manager: Define → Assess → Hire → Track | P-S | Post-hire outcome recorded |
| J-28 | Skills Analyst: Analyze → Recommend → Measure | P-T | Learning program impact reported |

Three points in this register are open, and the owner decides:

- J-11 ends with a sync of the profile, but BR-30 says that the browser extension never sends anything. One of them must change.
- The personas of J-15 and J-27 differ from [SSOT §5.5](../SSOT.md#55-personas), and "ML" (J-12), "New user" (J-17), "Any verified user" (J-24) and "Student" (J-25) are not personas there.
- Only J-02 and J-26 are described step by step.

### Built today: every journey except J-02 (checked against the code, 2026-12-09 and 2026-12-10)

The register above is the target. This table records what the code supports for every journey except J-02, which has its own table below. "Not found" means a search of `apps/`, `packages/` and `supabase/migrations` found no route, table or screen for it, not that a design exists elsewhere.

| ID | Status | What exists | What is missing or parked |
| --- | --- | --- | --- |
| J-01 | Partial | Learn: `/learning` courses, lessons, certificate. Prove: `/assessments` challenges (submitted code is stored and never run) and `/evidence`. Showcase: `/portfolio` projects with a visibility setting, and the public `/verify/:hash` page for certificates and evidence proofs | `PortfolioPage.tsx` never mentions evidence, so the web app does not attach evidence to a portfolio project (the API accepts `evidenceIds`); no reached "portfolio with verified signals" screen |
| J-03 | Partial | Post: `/hiring` job creation and publishing. Hire: stage actions through "Make offer" (the terminal state) and "Mark hired" on `/hiring/jobs/:id` | Source is parked: talent pools (`FEATURE_HIRING_EXTRAS`) and recruiter discovery (`FEATURE_BEHAVIORAL_SCORING`), no web screen; talent pools also keep their data in process memory (`talent-pool-routes.ts`) |
| J-04 | Partial | Org creation (`POST /organizations`, `/hiring`); publishing a job; marking a hire | Team: adding, changing and removing members is `/api/v1/organizations/:id/members` for an owner or admin only, and no web page calls it. In a deployed system only a platform admin can create a company (ADR-041) |
| J-05 | Partial | Profile and `/network` connections (request, respond, withdraw) | Referral requests and warm-introduction paths are API only and parked under `FEATURE_HIRING_EXTRAS`; no web page references either, so "referred hire" is not reachable from the web app |
| J-06 | Partial | Gap: `/goal` (at most the 15 most in-demand skills for the target role, `GOAL_MAX_SKILLS`: a list with how many postings ask for each, not a score). Plan and execute: `/goal` gives one next step per skill and links only to `/evidence`; learning (`/learning`) and challenges (`/assessments`) are separate screens with no link from the goal | Career transition plans (`/api/v1/career/transitions`), pathways and benchmarks are parked under `FEATURE_MARKET_INSIGHTS`; the career assistant is parked under `FEATURE_AI_ASSISTANT`; there is no generated plan or "gaps addressed" tracking |
| J-26 | Partial | F-91: `/career` readiness check (stateless) and skill freshness. F-07 enrol: `/learning`. F-08 challenges: `/assessments`. Apply: F-04 on `/jobs/:id` | F-95 (transition plan), F-85 (career pathways and benchmarks) are `FEATURE_MARKET_INSIGHTS` routes, parked, no web screen; F-88 interviews are parked and API only; "role transition confirmed" has no screen or record |
| J-09 | Not built | Institutions are ordinary organisations created by a platform admin; see [the table below](#j-09-institution-what-exists) | No cohort, program or placement-reporting model, and no institution screen |
| J-12 | Not built | Alumni affiliation with a graduation year exists as API routes (`alumni-routes.ts`) | Parked under `FEATURE_COMMUNITY`, no web screen, and nothing moves a graduate to an independent candidate account |
| J-17 | Partial | `/import` (`ImportPage.tsx`): upload a JSON Resume file or one of four TalentSphere CSV templates (roles, education, skills, certifications), review each item, commit, and undo; durable (`/api/v1/imports`) | There is no LinkedIn source or connection. The only sources are `json_resume` and the `csv_*` templates (`packages/domain/src/imports.ts`), so a LinkedIn export would have to be converted first |
| J-27 | Partial | A `hiring_manager` member can view jobs and review candidates but not manage jobs (`ORG_ROLE_POLICY`); the hiring team moves applications and records hired or rejected | Define and assess: interview and scorecard routes are parked and API only. Track: the outcome record holds only `hiredAt`, `rejectedAt` and a rejection reason, with no post-hire outcome |
| J-07, J-18 | Partial | Authoring: `POST /api/v1/courses`, modules and publish, durable, and creation is limited to the `instructor`, `course_author` and `platform_admin` roles (`course-routes.ts`) | No web authoring screen (`LearningPage.tsx` and `CoursePage.tsx` only enrol and learn). No course price, order, payout or settlement code was found; `/api/v1/billing/*` and `/checkout` are the employer plans, not creator sales. Revenue and monthly settlement are not built |
| J-08 | Not built | Alumni mentorship request and respond routes (`/api/v1/alumni/mentorship/*`) | Parked under `FEATURE_COMMUNITY`, no web screen, no impact measurement |
| J-10 | Not built | `/api/v1/organizations/mine` lists the organizations an account belongs to | No agency or client model, no pipeline sharing and no client invoice was found |
| J-11 | Not built | None | No browser extension exists in the repository (`apps/` holds `api`, `web` and `worker` only), and no local-first sync or profile-diff code was found |
| J-13, J-15 | Not built | Courses and enrolment are individual | No cohort, batch, class or faculty model; the "cohort" matches in the code are statistics in salary, talent-pool and learning-impact code. The learning-impact routes are parked under `FEATURE_MARKET_INSIGHTS` |
| J-14 | Not built | None. The plan text that mentioned team seats was removed on 2026-12-24 (`packages/domain/src/billing.ts`) | No procurement, licence or seat provisioning code was found |
| J-16 | Partial | Course completion issues a certificate with a number and a public proof (`/verify/:hash` in the web app, `/api/v1/verify/:hash` in the API) | No mandate, assignment or L&D tracking, and no HRIS integration code was found |
| J-19, J-20 | Partial | Courses, enrolment, progress and certificates are durable (`/learning`) | No learning path, program, capstone or program certificate; `/paths` is a planned route, not a mounted one |
| J-21 | Partial | Challenges: list, start a session, submit; a submission becomes unverified evidence (`/assessments`) | No contest registration, ranking or certification badge; the leaderboard routes are parked under `FEATURE_GAMIFICATION` |
| J-22, J-24 | Not built | Organization and instructor review routes exist (`/api/v1/reputation/*/reviews`); moderation report and appeal routes are durable, written through `storage.moderation` to Postgres, though pending ban proposals stay in memory (`durability.ts`); the web pages `/reports` and `/moderation` use them | The review routes are parked under `FEATURE_REPUTATION` and have no web screen; no company comparison screen; "published review" is not reachable from the web app |
| J-23 | Not built | None | No post, article, feed or newsletter code was found |
| J-25 | Not built | "peer_reviewed" is one label on a skill signal (`packages/domain/src/skill-signals.ts`) | No peer-review assignment, rubric or grade finalization flow |
| J-28 | Not built | Learning-impact routes (`/api/v1/learning/impact/*`) | Parked under `FEATURE_MARKET_INSIGHTS`, no web screen |

#### J-09 Institution, what exists

Read from the code on 2026-12-09; not a test result.

| Step | State | What exists |
| --- | --- | --- |
| Create the institution | Partly | There is no institution type. It is an ordinary organisation that a platform admin creates (`ORGANIZATION_CREATION`, ADR-041). The `institution_admin` role counts only for an owner or admin of that organisation (`administersInstitution`, `alumni-routes.ts`) |
| Programs, seats and users | Not built | No program, cohort or seat exists in the API, the domain or the migrations. No seat code is issued or checked, so an administrator confirms a seat |
| Assign learning | Not built | Learners enrol themselves (`POST /api/v1/courses/:id/enroll`) |
| Track progress | Learner side only | `GET /api/v1/courses/:id/progress`. The parked learning-impact dashboard adds up outcomes that learners record, and publishes only above a group size (BR-189) |
| Assess | Candidate side | `AssessmentsPage.tsx`, `/api/v1/challenges` |
| Issue a credential | For course completion | `mintCourseCertificate` (`packages/domain/src/lms.ts`); anyone can check it by number or hash, and an admin or instructor can revoke it (BR-154). Nothing issues a credential for an institution's own program |
| Move to an employer, graduate | Parked | Only alumni affiliation with a graduation year (`alumni-routes.ts`, `FEATURE_COMMUNITY`), in memory, with no screen |

### 16.2 J-02 Apply → Track → Hire (Detailed)

```mermaid
flowchart TD
    A["Browse and filter jobs"] --> B["Read a job"]
    B --> C{"Signed in as a candidate?"}
    C -- "No" --> D["Sign in or create an account"]
    D --> B
    C -- "Yes" --> E["Write the application. The draft saves itself"]
    E -- "Send. The team gets a notice" --> F["Submitted"]
    F --> G["In review"]
    G --> H["Shortlisted"]
    H --> I["Interviewing. Status only"]
    I --> J["Offered"]
    J -- "Candidate accepts, or the team marks it" --> K["Hired. Final"]
    F & G & H & I & J -- "Team closes it" --> L["Rejected"]
    F & G & H & I & J -- "Candidate withdraws or declines" --> M["Withdrawn"]
    L & M -. "May apply again, no wait" .-> B
```

The hiring team makes each move from Submitted to Offered. The candidate gets an in-app notice of each move, unless they turned those notices off, which today only the API can do. An offer is always told. When the job closes, each person who still waits is told once and their application continues. There is no completeness gate (ADR-051). Interview scheduling and scorecards are parked, so "Interviewing" is a status only.

**As built, candidate side** (read from the source on 2026-12-09, corrected 2026-12-23; not a test result):

| Step | State | Evidence |
| --- | --- | --- |
| Landing, sign up, sign in | Built | `LandingPage.tsx`, `SignUpPage.tsx`, `LoginPage.tsx`; password reset by emailed link |
| First steps | Partly | No onboarding wizard. The dashboard's "Next step" card (`NextMove.tsx`) opens the first step still to do and lists the rest: profile, work history, a verified role, an application. When all are done it points to the open jobs. Nothing follows up on the outcome of an application |
| Browse jobs, filter results, view detail | Built | `JobsPage.tsx` (text search; work-mode, job-type and experience filters), `JobDetailPage.tsx` |
| See the match | Built | `GET /api/v1/jobs/:id/match`: "You’ve shown X of Y" required skills and how many someone else verified. Hidden when the job lists no required skills |
| Click Apply | Built | Apply form on `JobDetailPage.tsx` |
| Completeness gate | Not built, and not required for the first release (ADR-051) | `submitJobApplication` (`packages/domain/src/applications.ts`) enforces only BR-02 (recruiters cannot apply), BR-16 (published jobs only) and BR-15 (no duplicate active application); no profile-completeness check exists in the domain, API or web app |
| Autosave draft | Built | `PUT /api/v1/jobs/:id/draft`, 800 ms after an edit and once more when the person leaves, even while an earlier save runs (GAP-262). Each page numbers its edits, and the API refuses one that is older than what it stored (GAP-267). When a submit fails, the note is saved again (GAP-301). After an earlier application ended, the first save starts a new draft (GAP-300) |
| Submit | Built | `POST /api/v1/jobs/:id/apply`. After a withdrawal, a rejection or an expiry the person can apply again (ADR-051, GAP-300) |
| Recruiter notified | Built | The same request creates an in-app `application_received` notice for the organisation's members; no email or push (`application-routes.ts`) |
| Recruiter screens, shortlist | Built | Status moves in `HiringJobPage.tsx` (`in_review`, `shortlisted`, `interviewing`, `offered`) |
| Schedule interview, interview, scorecard | API only, parked | `interview-routes.ts` and `technical-interview.ts` (F-88) expose assessment scheduling and scorecards under `/api/v1/interviews/*`, which belong to the parked `FEATURE_HIRING_EXTRAS` (off in staging and production unless a stored flag enables it; once enabled, assessments and scorecards are written through `storage.interviews`, which is PostgreSQL-backed by migration 00026 outside tests); `HiringJobPage.tsx` offers only the "Move to interviews" status change and the web app has no screen that schedules an interview or records a scorecard |
| HM review | API only, parked, on the interview assessment | F-102: `POST /api/v1/interviews/assessments/:id/review` moves an assessment from `scored` to `reviewed` (`reviewInterviewAssessment`, `packages/domain/src/technical-interview.ts`) and writes an `interview.reviewed` audit entry. The route checks `requireInterviewPanel` (the interview's hiring-team panel), not the `hiring_manager` role, and the web app has no screen for it. The application pipeline itself has no hiring-manager status: the organisation role `hiring_manager` can review candidates but cannot create, edit, publish or close jobs (`ORG_ROLE_POLICY` in `org-roles.ts`) |
| Offer | Status only | `offered` is a status move by the hiring team. A search of `apps`, `packages` and `supabase` for offer terms, letter or expiry fields found none (only market-level `avgSalaryOffered` in skill forecasts), so no offer document, terms or expiry is stored |
| Accept, hire recorded | Built | `ApplicationsPage.tsx` "Accept offer" moves `offered` to `hired` (GAP-050, DEC-C01); declining is a withdrawal. The hiring team may also mark an offered application hired. `hiredAt`, `rejectedAt` and the optional reason are stored; nothing is recorded after the hire |
| Feedback | Not built for candidates | The rejection reason is never shown to the candidate (BR-19, `applicationForCandidate`); the page says "The company decided not to move forward." The feedback routes are parked |

**As built, hiring side** (same source and dates):

| Step | State | Evidence |
| --- | --- | --- |
| Company set-up | Built, restricted when deployed | `HiringPage.tsx`, `POST /api/v1/organizations`. `ORGANIZATION_CREATION` is `admins_only` in staging and production: a platform admin creates the company and adds its people (ADR-041). The hiring page and the dashboard say so to an account that may not create one (`mayCreate`) |
| Create a job | Built | `POST /api/v1/jobs` from `HiringPage.tsx` |
| Publish | Partly | `PATCH /api/v1/jobs/:id/status`: `transitionJobStatus` enforces who may act and which moves are legal (BR-11, BR-12), `assertJobPlanAllowsPublishing` the plan limit. Nothing checks that the job's content is complete. Publishing also creates alerts for matching saved searches |
| Review applicants | Built | `HiringJobPage.tsx` shows the note, the work history and any attached evidence with how far each is confirmed |
| Write to an applicant | Built | `POST /api/v1/threads` from `HiringJobPage.tsx`; `MessagesPage.tsx`, `ConversationPage.tsx` |

**Acceptance evidence (2026-12-22, T-105).** One row for each point of the [acceptance contract](../quality/TESTING.md#when-a-journey-is-accepted). "Covered" means an automated test asserts it; it is not a manual or production check.

| Contract point | State | Tests |
| --- | --- | --- |
| Identity, role and organisation membership | Covered | `tests/integration/journey-authorization.test.ts`, `tests/integration/org-roles.test.ts` |
| Ownership and tenant checks for every read and write | Covered. Another person's application answers like a missing one, `404` (GAP-291) | `tests/integration/journey-authorization.test.ts`: each read and write tried by an anonymous caller, another candidate, a member without the hiring role and a recruiter of another company, and a check that nothing changed |
| Validation, loading, empty, error and offline states | Covered | `tests/e2e/journey-apply-to-hire.spec.ts` (each of six screens fails, says so and recovers), `tests/e2e/mutation-feedback.spec.ts`, `tests/unit/web-api-json.test.ts` |
| Duplicate requests, concurrent moves, safe retry | Covered | `tests/pg/journey.test.ts` (five submissions at once store one), `tests/pg/concurrency.test.ts` (hire against withdrawal), `tests/e2e/journey-apply-to-hire.spec.ts` (lost reply, changed offer, two teammates) |
| State after an API restart; separate users | Covered for the API. The worker sends nothing for this journey | `tests/pg/journey.test.ts` (a restart after every step) |
| Job paused or closed during application | Covered: no new application, open ones continue, and everybody who still waits is told once that the job closed (GAP-306) and can still read the job from their application (GAP-369) | `tests/e2e/journey-apply-to-hire.spec.ts`, `tests/pg/journey.test.ts`, `tests/integration/job-closed-notice.test.ts` |
| Draft order, recovery and submit race | Covered, also a late older save, which the API refuses with 409 (GAP-267) | `tests/integration/application-draft-race.test.ts`, `tests/e2e/application-draft-autosave.spec.ts`, `tests/pg/application-drafts.test.ts` |
| Status guard and what each side sees | Covered | `tests/integration/journey-authorization.test.ts`, `tests/e2e/offer-to-hire.spec.ts` |
| Messages and notices | Covered in the app. Email is not sent for this journey and is not claimed (T-001) | `tests/pg/messaging.test.ts`, `tests/e2e/messaging.spec.ts`, `tests/e2e/notifications.spec.ts`, `tests/integration/core-notifications.test.ts` |
| Keyboard, small screens, screen reader | Keyboard at 360 px and 1280 px, axe rules, focus and announcements covered. No person has tried it with a screen reader | `tests/e2e/journey-apply-to-hire.spec.ts` |
| Terminal outcome | Covered: `hired` is final, stored, and shown to both sides | `tests/e2e/journey-apply-to-hire.spec.ts`, `tests/e2e/offer-to-hire.spec.ts`, `tests/pg/journey.test.ts` |

### 16.3 J-26 Career Switcher (Detailed)

```mermaid
flowchart LR
    A[Target role identified] --> B[F-91 Career Readiness]
    B --> C{Skills gap?}
    C -->|Yes| D[F-95 Career Transition Plan]
    D --> E[F-84 suggests learning]
    E --> F[F-07 enroll courses]
    F --> G[F-08 challenges + F-69 assignments]
    G --> H[F-96 Skill Evidence]
    H --> I[F-85 Career Graph comparison]
    I --> J{Ready?}
    J -->|Yes| K[Apply via F-04]
    J -->|No| D
    K --> L[F-88 Interview Platform]
    L --> M[Hired + outcome tracked]
```

---

## Journey contract

Every journey must define the following contract. The target journey and the as-built journey remain separate; never turn a target step into an implementation claim.

1. **Identity and scope:** stable journey ID, name, persona/user goal, release classification when applicable, owning domain/features and dependencies.
2. **Entry and actors:** entry point, preconditions, required account/workspace state, actors, role context and permissions for every protected action.
3. **Flow:** ordered user, system and external-service steps; routes/screens and relevant controls; decision branches; alternate, cancellation and back-navigation paths.
4. **Rules and state:** applicable business-rule IDs, validation, state transitions, idempotency/concurrency expectations and persisted data effects.
5. **Failure and recovery:** authorization denial, invalid input, unavailable provider, timeout, retry, duplicate submission, partial failure, recovery and safe terminal states.
6. **Communication and observability:** notifications, recipients/channels, analytics events, audit events and operational signals, with privacy constraints.
7. **Outcome and acceptance:** an observable terminal state, measurable user outcome, and Given/When/Then acceptance criteria covering the main path and at least one relevant negative or recovery path.
8. **Verification evidence:** linked automated tests at the appropriate layers, assertions for durable effects where applicable, exact source commit and exact test/CI run. Identify manual checks and anything not exercised.

A route, screen, API handler, mock, isolated assertion or route-smoke visit is evidence for that element only; it does not prove the journey's terminal outcome. Record a journey as partial when a required step is parked, API-only, not connected in the user interface, or lacks required evidence. Mark genuinely inapplicable contract fields `NOT_APPLICABLE` with a reason rather than silently omitting them.

## Journey status

A journey is not complete for release acceptance until the relevant user-facing path reaches its documented terminal outcome, critical alternate and failure/recovery paths are verified, and the evidence is current for the exact candidate commit. A target journey may remain documented without being in the current release scope.
