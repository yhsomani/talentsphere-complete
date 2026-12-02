# TalentSphere — APP_FLOW.md v6.0

Source cross-check: `431c425a`, 2026-10-23; the route table, durability labels and
the as-wired journey diagrams re-checked against `466ba74`, 2026-11-30 (documentation
audit; UX gaps are in the [gap register](../governance/GAP_REGISTER.md) §2.4 and §2.5).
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
| `/applications`, `/evidence`, `/assessments` | Guarded application/evidence/challenge workflows. The candidate accepts or declines an offer on `/applications` (ADR-036). `/assessments` is in the account menu (GAP-061 closed) |
| `/import`, `/goal` | Guarded profile import (reached from Evidence, ADR-033) and career goal (reached from Profile → Skills, ADR-034); both durable |
| `/portfolio`, `/resumes`, `/network` | Guarded. Portfolio, connections, résumés, résumé exports and uploaded résumé files are durable (ADR-038, ADR-039); Network's people search is ephemeral and shows the shared preview notice (GAP-060, GAP-040 residue). All three are in the account menu on laptop and the menu panel on phone (GAP-061 closed) |
| `/learning`, `/learning/:id`, `/career` | Guarded course and career views. Courses, enrolment, progress and certificates are durable; Career readiness reads skill freshness, which is durable since ADR-040; the readiness check itself is stateless. Learning is in the account menu |
| `/notifications`, `/messages`, `/messages/:id` | Guarded messaging and notifications |
| `/hiring`, `/hiring/jobs/:id`, `/admin` | Guarded shells; API role/ownership checks remain essential |
| `*` | NotFoundPage |

`/register`, `/courses`, `/challenges`, `/career/*`, `/recruiter/*`,
`/hm/dashboard`, `/paths`, `/teach/*`, `/cart`, `/orders`, `/feed`, `/posts/:id`,
`/articles/:id`, `/communities`, `/events` and `/institution/*` below are planned
browser routes, not mounted routes. Backend endpoints with similar names do not
make those pages exist.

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
  D --> PR["/profile (account menu)"]
  PR --> GO["/goal (link in Skills)"]
  PR --> CA["/career (link in Skills)"]
  D -->|"account menu"| PF["/portfolio, /resumes, /network, /learning, /assessments"]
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
in [FLOWMINDMAP](../FLOWMINDMAP.md#b-user-journeys).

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

## 8. Critical Error Screens

- 401: session expired → reauthenticate without losing return intent.
- 403: explain access scope → do not leak existence-sensitive information.
- 404: safe not-found experience.
- 409: concurrency/idempotency conflict → show current state + recovery.
- 429: rate limit → show retry timing.
- 5xx: generic user message + request ID + retry.
- Maintenance: explain scope and retry path.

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


