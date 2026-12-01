# TalentSphere FlowMindmap

> **Status.** Living document, created 2026-12-01 by the council audit ([report](reports/COUNCIL_AUDIT_2026-12-01.md)). Every diagram describes code on `main` after the council PR (base `442c50e`), checked by reading the files named under each diagram. Product intent stays in [SSOT](SSOT.md) and the [transformation plan](product/TRANSFORMATION_PLAN.md); what is broken stays in the [gap register](governance/GAP_REGISTER.md).
>
> **What this file holds.** One integrated picture of the product: who uses it, what they can do, how a click travels to the database and back, what data goes where, and the lifecycle of each important record. **What it does not hold:** the full generated graph of every route, rule and test (that is the [generated mind map](mindmap/README.md), with 301 routes and 326 rules), the intended-product maps ([blueprint 10](blueprint/10_MINDMAPS.md)) or per-screen behaviour ([APP_FLOW](experience/APP_FLOW.md)).

## How to read this map

**Labels on nodes.** `CURRENT` is in code on `main` and reachable by a user. `PREVIEW` is in code but keeps its data in process memory, so it is lost on restart, and the screen says so (TPD-03). `PARKED` is in code behind an off flag (TPD-04). `PLANNED` is decided but not built. `DEFERRED` waits on an owner decision or on evidence. `REMOVED` was built and taken out. A node with no label is a heading.

**IDs.** The IDs are the ones the rest of the docs already use, so each node can be looked up: `J-` journeys ([journey registry](experience/JOURNEY_REGISTRY.md)), `F-` features ([feature registry](registries/FEATURE_REGISTRY.md)), `BR-` business rules ([rule registry](registries/BUSINESS_RULE_REGISTRY.md)), `API-`, `DB-` and `STATE-` from the generated [ID ledger](mindmap/master/ID_LEDGER.json) (stable across regenerations), `ADR-` and `TPD-` decisions ([DECISIONS](engineering/DECISIONS.md), [transformation plan §16](product/TRANSFORMATION_PLAN.md)), `GAP-` open problems. This file adds no new ID scheme.

**Verification.** Every Mermaid block below parses with Mermaid 11.4.1 (the validator in `mindmap/tools/validate-mermaid.mjs`). Each section ends with the files it was checked against.

## Contents

- [A. Master product mindmap](#a-master-product-mindmap)
- [B. User journeys](#b-user-journeys)
- [C. Application flow (one request, end to end)](#c-application-flow-one-request-end-to-end)
- [D. System architecture](#d-system-architecture)
- [E. Data flow, retention and deletion](#e-data-flow-retention-and-deletion)
- [F. State machines](#f-state-machines)
- [G. Traceability index](#g-traceability-index)

## A. Master product mindmap

The wedge is early-career technical talent and the teams that hire them (TPD-02). The core loop is: build a verified record, find a job that matches it, apply with evidence, get hired.

```mermaid
mindmap
  root((TalentSphere))
    Vision
      Prove a career with evidence, not claims
      Real or hidden: no screen loses data silently TPD-03
      Candidates free for the core loop TPD-10 recommended
    Personas and roles
      Candidate CURRENT
      Recruiter and hiring team CURRENT
      Referee via emailed link CURRENT
      Platform admin CURRENT
      Hiring manager DEFERRED GAP-055
      Institution admin DEFERRED GAP-055
      Instructor DEFERRED
      Anonymous visitor: jobs, proof page, reference link CURRENT
      Staff roles: moderator, verification staff, course author CURRENT API only
      Service account and worker CURRENT
    Identity F-01
      Sign up and sign in CURRENT
      httpOnly session cookie and CSRF header ADR-019 ADR-035
      Password change and reset by email CURRENT
      Sign out others CURRENT
      Account-security audit trail CURRENT GAP-005
      MFA and idle timeout DEFERRED GAP-013
    Career record
      Profile F-12 CURRENT
      Work history and verification F-94 CURRENT
        Work-email check
        References from referees
        Bronze Silver Gold tiers
      Evidence F-96 CURRENT
      Skill-signal ledger TPD-09 CURRENT
      Import JSON Resume and CSV ADR-033 CURRENT
      Career goal and gaps ADR-034 CURRENT
      Portfolio F-26 CURRENT
      Resumes F-13 PREVIEW
    Hiring
      Organizations and member roles ADR-032 CURRENT
      Post and publish jobs F-05 CURRENT
      Job search and match F-04 CURRENT
      Apply with evidence and draft autosave CURRENT
      Pipeline F-06 CURRENT
      Offer accept or decline CURRENT GAP-050
      Sourcing, scheduling, scorecards DEFERRED GAP-051
    Learning and proof
      Courses, enrolment, certificates F-07 CURRENT
      Challenges F-08 CURRENT not executed
      Code runner ADR-021 PLANNED
    Connect
      Messages F-10 CURRENT
      Notifications F-14 CURRENT
      Connections F-09 CURRENT
      People search PREVIEW
      Proof feed and communities TPD-07 PLANNED
    Account and data rights
      Settings F-15 CURRENT
      Data export CURRENT snapshot
      Erasure now or after 14 days ADR-024 CURRENT
      Scheduled erasure executor T-002 PLANNED
    Money
      Billing F-16 off by default BILLING_MODE
      Stripe Checkout, Portal, webhook CURRENT when enabled
      Prices and launch policy DEFERRED issue 50
    Platform
      Admin console F-17 CURRENT
      Moderation F-24 CURRENT
      Feature flags F-35 CURRENT
      Behavioural scoring, segmentation PARKED TPD-04
      Offline app shell CURRENT
    Integrations
      Brevo email opt-in ADR-018
      Stripe opt-in
      S3-compatible object store ADR-020
      ClamAV required for deployed uploads
```

Checked against: `apps/web/src/App.tsx` (33 routes), `apps/api/src/durability.ts`, `apps/api/src/parked.ts`, `packages/domain/src/applications.ts`, `docs/engineering/DECISIONS.md`.

## B. User journeys

Each journey shows the screens (`/path`), the API call (with its ledger ID), the decision points and what happens on failure. Journeys not drawn here (J-04 to J-28) have no end-to-end screen path yet; their status is in [APP_FLOW](experience/APP_FLOW.md#journeys-as-wired-2026-11-30) and the [journey registry](experience/JOURNEY_REGISTRY.md).

### B1. J-02 Apply → Track → Hire (candidate) — CURRENT end to end

Terminal state in the registry: "Offer accepted". Reached in the browser since GAP-050 (`tests/e2e/offer-to-hire.spec.ts`).

```mermaid
flowchart TD
  A["/jobs: browse (public)"] --> B["/jobs/:id: detail and match"]
  B --> C{"Signed in?"}
  C -- no --> L["/login?return=/jobs/:id"] --> B
  C -- yes --> D["Write note, attach evidence<br/>draft autosaves every 0.8 s"]
  D --> E["Apply: API-047 POST /jobs/:id/apply"]
  E --> F{"Job published? BR-16<br/>Already applied? BR-039"}
  F -- "422 or 409" --> FE["Inline error, draft kept"] --> D
  F -- "201" --> G["/applications: status Submitted"]
  G --> H["Hiring team moves the application<br/>(B2), candidate gets a notification"]
  H --> I{"Status"}
  I -- "Not taken forward" --> R["Closed: Rejected"]
  I -- "Offer made" --> O{"Candidate answers"}
  O -- "Accept offer: transition to hired" --> HI["Closed: Hired<br/>hiring team notified"]
  O -- "Decline offer: transition to withdrawn" --> W["Closed: Withdrawn<br/>hiring team notified"]
  G -- "Withdraw (any active status)" --> W
```

Failure and recovery: an expired session on any step sends the person to `/login?return=…` and the draft survives (GAP-053); a server error shows the masked message with a request reference (GAP-063). Rules: BR-02 candidates only, BR-15/BR-039 one active application per job, BR-040 only the hiring team moves an application forward, except that the candidate accepts their own offer (`candidateAcceptsOffer`).

Checked against: `apps/web/src/pages/JobDetailPage.tsx`, `ApplicationsPage.tsx`, `apps/api/src/server.ts` (route `POST /api/v1/applications/:id/transition`), `packages/domain/src/applications.ts`, `packages/domain/src/notifications.ts`.

### B2. J-03 Post → Hire (recruiter) — CURRENT, without sourcing

```mermaid
flowchart TD
  S["/signup?role=recruiter"] --> H["/hiring"]
  H --> O{"Member of an organization?"}
  O -- no --> CO["Create organization: API-026"] --> H
  O -- yes --> J["New job: API-031 POST /jobs (draft)"]
  J --> P["Publish: API-034 PATCH /jobs/:id/status"]
  P --> PV{"Allowed transition? STATE-014<br/>member may publish? ADR-032"}
  PV -- "no: 403 or 422" --> J
  PV -- yes --> PUB["Listed on /jobs"]
  PUB --> HJ["/hiring/jobs/:id: API-050 applicants"]
  HJ --> M["Start review, Shortlist, Interviews, Make offer"]
  M --> AN{"Candidate answers the offer"}
  AN -- accepted --> HD["Hired, notification 'Offer accepted'"]
  AN -- declined --> WD["Withdrawn, notification 'Offer declined'"]
  HJ --> MK["Or Mark hired directly"]
  HJ --> RJ["Don't move forward, optional reason C-18"]
  HJ --> MS["Message: API-113 POST /threads"]
  PUB --> PC["Pause or close the job"]
```

Not built: candidate search and sourcing, interview scheduling, scorecards (GAP-051, `interview-routes.ts` has APIs and no screen).

Checked against: `apps/web/src/pages/HiringPage.tsx`, `HiringJobPage.tsx`, `packages/domain/src/jobs.ts`, `packages/domain/src/org-roles.ts`.

### B3. J-01 (part) Build a verified record — CURRENT

```mermaid
flowchart TD
  D["/dashboard: next steps"] --> EV["/evidence"]
  EV --> WH["Add role: API-271"]
  WH --> VE["Verify work email: API-272<br/>hashed code, expires"]
  VE --> MAIL["Worker sends email (Brevo or dev outbox)"]
  MAIL --> CODE{"Code correct and fresh?"}
  CODE -- no --> VE
  CODE -- yes --> T1["Tier rises"]
  WH --> RR["Request reference: API-273"]
  RR --> MAIL2["Worker emails the referee"]
  MAIL2 --> RF["/reference/:id (public, single-use token)"]
  RF --> RD{"Submitted within 30 days?"}
  RD -- no --> EXP["Expired"]
  RD -- yes --> T1
  EV --> IM["/import: JSON Resume or CSV, API-290"]
  IM --> RV["Review: accept or skip each entry"]
  RV --> CM["Commit: API-294, unverified claims"]
  CM -. "7 days" .-> UN["Undo: API-295"]
  EV --> ADD["Add evidence: API-014"]
  ADD --> SIG["Skill signals written in the same transaction"]
  SIG --> SP["Skill profile: API-297"]
  SP --> GO["/goal: gaps against published jobs, API-298, API-299"]
```

Email fails closed: with no provider configured the API refuses the verification and reference routes rather than queueing mail that never leaves (GAP-004).

Checked against: `apps/web/src/pages/EvidencePage.tsx`, `ImportPage.tsx`, `GoalPage.tsx`, `ReferencePage.tsx`, `apps/api/src/import-routes.ts`, `packages/domain/src/work-history-graph.ts`, `skill-signals.ts`.

### B4. Account security and data rights — CURRENT

```mermaid
flowchart TD
  SU["/signup: API-005"] --> SESS["Session cookie ts_session, 24 h"]
  LI["/login: API-006"] --> RL{"Per-address and per-email<br/>limits, GAP-007"}
  RL -- "over limit: 429" --> LI
  RL -- ok --> PW{"Password correct?"}
  PW -- no --> LI
  PW -- yes --> SESS
  FP["/forgot-password"] --> RQ["API-283: same answer for any address"]
  RQ --> RM["Worker emails a 30-minute single-use link"]
  RM --> RP["/reset-password: API-284"]
  RP --> RA["New password, every session ended<br/>audit row auth.password_reset"]
  SESS --> ST["/settings"]
  ST --> CP["Change password: API-007<br/>other sessions ended, audit row"]
  ST --> SO["Sign out other devices: API-009, audit row"]
  ST --> EXP["Export my data (snapshot)"]
  ST --> ER{"Erase account"}
  ER -- "now, with password" --> DEL["Erased (ADR-024)"]
  ER -- "request: API-216" --> GR["14-day cancel window"]
  GR -- "cancel: API-218" --> ST
  GR -- "execute: API-219" --> DEL
```

The three audit rows (password changed, password reset, other sessions signed out) are written in the same database transaction as the change and record only the event and the account id (GAP-005). Sign-in attempts are not audited durably (see the council report, finding CA-08).

Checked against: `apps/api/src/server.ts` (auth and settings routes), `packages/domain/src/auth.ts`, `packages/domain/src/admin.ts` (`accountSecurityAudit`), `packages/domain/src/settings.ts`.

## C. Application flow (one request, end to end)

The same path serves every durable write. Shown for "candidate accepts an offer".

```mermaid
sequenceDiagram
  actor U as Candidate
  participant UI as ApplicationsPage (React)
  participant H as lib/api.ts fetch helper
  participant API as Fastify route
  participant D as packages/domain
  participant P as persist() core transaction
  participant DB as PostgreSQL
  participant W as Worker
  U->>UI: Click "Accept offer", confirm
  UI->>H: POST /applications/:id/transition {targetState: hired}
  H->>API: cookie ts_session + X-TalentSphere-CSRF: 1
  API->>API: Origin and CSRF check, rate limit, resolve session
  API->>API: Zod: TransitionApplicationInputSchema
  API->>D: transitionApplicationState (BR-041, candidateAcceptsOffer)
  D-->>API: updated application or DomainError
  API->>D: hiringTeamApplicationUpdate -> notification text
  API->>P: application + notifications
  P->>DB: BEGIN, UPDATE, INSERT, COMMIT
  P-->>API: Maps updated after commit
  API->>DB: dispatchJob application.status_changed (after commit, GAP-041)
  API-->>H: 200 {application}, no durability header (sent only as ephemeral)
  H-->>UI: reload list
  UI-->>U: Row moves to Closed: Hired
  W->>DB: claim job FOR UPDATE SKIP LOCKED, record event
```

Error branch: a `DomainError` becomes the JSON error envelope (`422`, `403`, `404`, `409`); an unexpected error is masked as `500` with the request id (GAP-063), and the shared notice appears when the response says `ephemeral` (GAP-060).

Checked against: `apps/web/src/lib/api.ts`, `apps/api/src/server.ts` (`persist`, `dispatchJob`, error handler), `apps/api/src/storage/core-store.ts`, `apps/worker/src/claim.ts`.

## D. System architecture

```mermaid
flowchart LR
  subgraph Browser
    PWA["React PWA (Vite)<br/>33 routes, service worker shell"]
  end
  subgraph Host["Oracle VM (ADR-025), Compose"]
    CAD["Caddy: static app, CSP and HSTS,<br/>/api, /health, /ready to API"]
    API["Fastify API, single writer<br/>route modules, ADR-022"]
    MAPS["Core read model in Maps<br/>hydrated at boot, ADR-015/017"]
    EPH["Preview modules in Maps<br/>PREVIEW, lost on restart"]
    WK["Worker: leased claims"]
    PG[("PostgreSQL 16<br/>66 migrations, app role")]
    BK["Nightly age-encrypted backup<br/>systemd timer"]
  end
  STR["Stripe (BILLING_MODE=stripe)"]
  BRV["Brevo (EMAIL_PROVIDER=brevo)"]
  OBJ["S3-compatible object store"]
  AV["ClamAV"]
  PWA -->|HTTPS| CAD --> API
  API --> MAPS
  API --> EPH
  API -->|"persist(): one transaction"| PG
  API -->|enqueue| PG
  WK -->|"claim, SKIP LOCKED"| PG
  WK --> BRV
  API --> STR
  STR -->|signed webhook| CAD
  API -->|SigV4| OBJ
  API -->|INSTREAM| AV
  BK --> PG
  BK -->|encrypted upload| OBJ
```

Boundaries: the API owns every product table; the worker writes only `background_jobs` and its `worker_health` heartbeat; Stripe and Brevo are off unless configured; uploads are refused in a deployed environment until ClamAV is configured, which no compose file does yet (GAP-054). Not present: identity provider, remote AI model, push or SMS, search engine, metrics backend.

Checked against: `docs/ARCHITECTURE.md` §2 to §4, `deploy/oracle/compose.yaml`, `deploy/oracle/Caddyfile`, `apps/worker/src/index.ts`.

## E. Data flow, retention and deletion

```mermaid
flowchart LR
  subgraph Sources
    S1["Person: forms"]
    S2["Import file text"]
    S3["Referee: emailed link"]
    S4["Stripe events"]
  end
  subgraph Validate
    Z["Zod contracts"]
    DR["Domain rules"]
  end
  subgraph Store["PostgreSQL (owner: API)"]
    ID["users, profiles,<br/>sessions cut-off, revoked_sessions"]
    REC["work_history, evidence,<br/>skill_signals, references"]
    HIRE["organizations, jobs,<br/>job_applications, drafts"]
    MSG["messages, notifications"]
    BILL["subscriptions, invoices,<br/>billing_events"]
    AUD["admin_audit_logs<br/>(admin and account-security)"]
    Q["background_jobs"]
    TOK["password_reset_tokens,<br/>verification challenges (hashed)"]
  end
  subgraph Out["Consumers"]
    O1["Owner's screens"]
    O2["Hiring team: summaries only,<br/>no evidence metadata C-12"]
    O3["Public proof page /verify/:hash"]
    O4["Email via worker"]
    O5["Export snapshot"]
  end
  S1 --> Z --> DR --> ID & REC & HIRE & MSG
  S2 --> Z
  S3 --> Z
  S4 -->|"signature checked"| BILL
  ID & REC & HIRE & MSG --> O1
  HIRE --> O2
  REC --> O3
  Q --> O4
  ID & REC & HIRE & MSG --> O5
  DR -.->|"same transaction"| AUD
  DR -.->|"after commit"| Q
```

| Data | Retention today | Deleted by erasure? | Open problem |
| --- | --- | --- | --- |
| Account, profile, record, applications, messages | Until the person erases | Yes (ADR-024) | Scheduled executor T-002 not built |
| `background_jobs` (finished), `revoked_sessions` (expired) | Purged by the API (`purgeOlderThan`, expiry delete) | n/a | — |
| Password-reset tokens, import batches | Kept indefinitely | Yes for the person | GAP-026 |
| `admin_audit_logs` (including account-security rows) | Kept indefinitely | No: keeps the account id only | GAP-026, retention period not set (owner) |
| Invoices, billing events | Kept | Hard-deleted | GAP-025 may conflict with accounting law (owner, legal) |
| Backups | 3 local, daily and weekly off-host | Not purged after erasure | GAP-026 (owner) |
| Preview modules (resumes, people search, …) | Process memory only | Lost on restart | GAP-040 |

Checked against: `apps/api/src/storage/core-store.ts` (erasure ops), `billing-store.ts`, `password-reset-store.ts`, `deploy/oracle/backup.sh`, the gap register §2.2.

## F. State machines

### F1. Application (STATE-011, STATE-012)

```mermaid
stateDiagram-v2
  [*] --> submitted: candidate applies
  draft --> submitted
  draft --> withdrawn
  submitted --> in_review: team
  submitted --> rejected: team
  in_review --> shortlisted: team
  shortlisted --> interviewing: team
  interviewing --> offered: team
  offered --> hired: team marks hired, or candidate accepts
  offered --> withdrawn: candidate declines
  submitted --> withdrawn: candidate
  in_review --> withdrawn: candidate
  shortlisted --> withdrawn: candidate
  interviewing --> withdrawn: candidate
  in_review --> rejected: team
  shortlisted --> rejected: team
  interviewing --> rejected: team
  offered --> rejected: team
  hired --> [*]
  rejected --> [*]
  withdrawn --> [*]
```

`expired` exists in the type and the database enum but no code moves an application there (council finding CA-12).

### F2. Job posting (STATE-013, STATE-014)

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval
  draft --> published
  pending_approval --> approved
  pending_approval --> draft
  approved --> published
  approved --> draft
  published --> paused
  published --> closed
  paused --> published
  paused --> closed
  closed --> archived
  draft --> archived
  published --> archived
  paused --> archived
  archived --> [*]
```

### F3. Work-history verification and references (STATE-032, STATE-033)

A role's status is not moved step by step: `calculateVerificationScoreAndBadge` recomputes it from the score each time an email is confirmed or a reference arrives (score 25 or more is `verified`, with bronze 25, silver 50, gold 80).

```mermaid
stateDiagram-v2
  state "Role verification (derived from score)" as V {
    [*] --> unverified
    unverified --> pending_verification: work email set or reference requested
    pending_verification --> verified: score reaches 25
    unverified --> verified: score reaches 25
  }
  state "Reference" as R {
    [*] --> requested
    requested --> submitted: referee answers within 30 days
  }
```

The status is recomputed on every change, so it can also fall back (for example to `pending_verification` when a reference is removed); `pending_verification` means a work email is set or any reference exists. `disputed` and `rejected` (role) and `declined` and `flagged` (reference) exist in the types and the database but no code sets them (council finding CA-12). An unanswered reference link stops working after 30 days (`referenceLinkExpired`); its row stays `requested`.

### F4. Background job (STATE-006)

```mermaid
stateDiagram-v2
  [*] --> queued: dispatchJob after commit
  queued --> running: claim with lease
  running --> succeeded
  running --> queued: transient failure, backoff
  running --> failed: permanent error
  running --> dead: attempts exhausted or unknown kind
  queued --> canceled
  succeeded --> [*]
  failed --> [*]
  dead --> [*]
```

### F5. Erasure request (STATE-025)

```mermaid
stateDiagram-v2
  [*] --> grace_period: request
  grace_period --> cancelled: person cancels
  grace_period --> processing: person executes
  processing --> completed
  completed --> [*]
  cancelled --> [*]
  note right of grace_period
    14-day window, done by day 30 (ADR-024).
    The scheduled executor (T-002) is PLANNED.
  end note
```

`pending` also exists in `ErasureRequestStatus`; new requests start in `grace_period`.

### F6. Evidence (STATE-010) and import batch (STATE-047)

```mermaid
stateDiagram-v2
  state "Evidence" as E {
    [*] --> pending
    pending --> verified: verifier
    verified --> verified: staff or higher level only
    pending --> disputed
    verified --> disputed
    disputed --> verified: staff only
    pending --> revoked
    verified --> revoked
    disputed --> revoked
  }
  state "Import batch" as I {
    [*] --> ready_for_review
    ready_for_review --> applied: commit
    applied --> undone: within 7 days
  }
```

Evidence `expired` is checked (it cannot be verified or attached) but no code sets it (CA-12).

Checked against: `packages/domain/src/core.ts`, `jobs.ts`, `work-history-graph.ts`, `background-jobs.ts`, `settings.ts`, `evidence.ts`, `imports.ts`. Diagrams show the moves the domain functions make, not every value the types allow.

## G. Traceability index

Requirement → feature → journey → code → test, for the paths drawn above. Test files are under `tests/`.

| Journey / flow | Features and rules | Code | Tests (result at the council PR) |
| --- | --- | --- | --- |
| J-02 apply to hire | F-04, F-06, F-25, BR-02, BR-15, BR-040, BR-041 | `JobDetailPage.tsx`, `ApplicationsPage.tsx`, `applications.ts`, route `POST /applications/:id/transition` (API-051) | `e2e/offer-to-hire.spec.ts`, `e2e/core-loop.spec.ts`, `integration/offer-and-auth-audit.test.ts`, `unit/jobs-applications-domain.test.ts` (pass) |
| J-03 post to hire | F-05, F-06, ADR-032 | `HiringPage.tsx`, `HiringJobPage.tsx`, `jobs.ts`, `org-roles.ts` | `e2e/jobs-applications.spec.ts`, `e2e/offer-to-hire.spec.ts` (pass) |
| J-01 verified record | F-12, ADR-033, ADR-034, TPD-09 | `EvidencePage.tsx`, `import-routes.ts`, `skill-signals.ts` | `e2e/core-loop.spec.ts`, `e2e/profile-import.spec.ts`, `e2e/career-goal.spec.ts` (pass) |
| Account security | F-01, ADR-019, ADR-035, GAP-005 | `server.ts` auth routes, `auth.ts`, `admin.ts` | `integration/password-reset.test.ts`, `integration/offer-and-auth-audit.test.ts`, `e2e/account-security.spec.ts`, `e2e/password-reset.spec.ts` (pass) |
| Data rights | F-15, ADR-024 | `server.ts` settings routes, `settings.ts` | `e2e/account-deletion.spec.ts`, `pg/erasure*.test.ts` (pass) |
| Application flow | ADR-015, ADR-017, GAP-041 | `persist`, `core-store.ts`, `claim.ts` | `pg/concurrency.test.ts`, `pg/job-claim-fencing.test.ts` (pass) |

Coverage of everything else (all 301 routes, 33 screens, 326 rules) is generated in [DOC_CODE_RECONCILIATION](mindmap/quality/DOC_CODE_RECONCILIATION.md).
