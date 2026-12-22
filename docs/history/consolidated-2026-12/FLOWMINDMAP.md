# TalentSphere FlowMindmap

> **Status.** Living document, created 2026-12-01 by the council audit ([report](../../reports/COUNCIL_AUDIT_2026-12-01.md)) and updated the same day by council round 2 ([report §14](../../reports/COUNCIL_AUDIT_2026-12-01.md#14-round-2-code-blockers-re-review-and-re-issued-verdict)). Every diagram describes code on the round-2 branch (base `main` `c880845`), checked by reading the files named under each diagram. Product intent stays in [SSOT](../../SSOT.md) and the [transformation plan](../../product/TRANSFORMATION_PLAN.md); what is broken stays in the [gap register](../../governance/GAP_REGISTER.md).
>
> **Currency note (2026-12-14, documentation audit).** The diagrams were last checked against code on 2026-12-01. Later decisions (ADR-041..049: parked modules, the stored maintenance switch, the data export, the hourly privacy sweep, deployed backups of uploaded files) are reflected only where marked *Since …* in the tables. On 2026-12-22 the erasure executor, the maintenance switch, the retention rows and the files backup were corrected in the diagrams and tables after re-reading `apps/api/src/server.ts` and `deploy/oracle/backup.sh`; nothing else was redrawn. Where this file and the code or a later ADR differ, the code and [DECISIONS.md](../../engineering/DECISIONS.md) win.
>
> **What this file holds.** One integrated picture of the product: who uses it, what they can do, how a click travels to the database and back, what data goes where, and the lifecycle of each important record. **What it does not hold:** the full graph of every route, rule and test (that is the [mind map](../../mindmap/README.md), a frozen snapshot of the code at `e5c598a`, 2026-12-21), the intended-product maps ([blueprint 10](../../blueprint/10_MINDMAPS.md)) or per-screen behaviour ([APP_FLOW](../../experience/APP_FLOW.md)).

## How to read this map

**Labels on nodes.** `CURRENT` is in code and reachable by a user, with its data stored in PostgreSQL. `PREVIEW` is in code but keeps its data in process memory, so it is lost on restart, and the screen says so (TPD-03). `PARKED` is in code behind an off flag (TPD-04). `PLANNED` is decided but not built. `DEFERRED` waits on an owner decision or on evidence. `REMOVED` was built and taken out. `UNKNOWN` means the code does not settle it. A node with no label is a heading.

**Relationship labels.** Edges in sections A2 and H carry one verb: `NAVIGATES` (screen to screen), `TRIGGERS` (a user action or event starts something), `CALLS` (HTTP or function call), `VALIDATES` (Zod or a domain rule checks input), `AUTHORIZES` (session, CSRF, role or ownership check), `READS`, `WRITES`, `EMITS` (enqueues a background job or a notification), `RECEIVES` (takes a job, webhook or email), `BLOCKS` (refuses, with the answer shown) and `RECOVERS` (the way back after a failure).

**Stable IDs.** The new brief's ID families map onto the schemes the repository already uses, so no ID was renumbered and no second scheme was added:

| Brief family | Used here | Where it is defined | Example |
| --- | --- | --- | --- |
| `J-` journey | `J-` (and `JOUR-` for a browser test's journey) | [journey registry](../../experience/JOURNEY_REGISTRY.md), ID ledger (removed 2026-12-21) | J-02 apply to hire |
| `F-` feature | `F-` | [feature registry](../../registries/FEATURE_REGISTRY.md) | F-13 résumés |
| `SF-` subfeature, `MF-` micro, `NF-` nano | `SUB-`, `MIN-`/`SML-`/`TNY-`, `NANO-` | frozen [catalog](../../mindmap/catalog/) snapshot (`e5c598a`) | — |
| `API-` contract | `API-` | ledger (one per route) | API-051 transition |
| `DATA-` entity | `DB-` | ledger (one per table) | DB-034 `resumes` |
| `STATE-` | `STATE-` | ledger | STATE-011 application |
| `DEC-` decision | `ADR-`, `TPD-` | [DECISIONS](../../engineering/DECISIONS.md), [transformation plan §16](../../product/TRANSFORMATION_PLAN.md) | ADR-038 |
| `REQ-` requirement | `BR-` business rule (and `RULE-` in the ledger) | [rule registry](../../registries/BUSINESS_RULE_REGISTRY.md) | BR-040 |
| `TEST-` | `TEST-` (one per test file) | ledger; TEST-269 to TEST-276 added by round 2 | TEST-272 `pg/resumes.test.ts` |

**Verification.** Every Mermaid block below parses with Mermaid 11.4.1 under jsdom, using a parse script that lived in `docs/mindmap/tools/` until 2026-12-21, run from a scratch folder where `mermaid@11.4.1` and `jsdom` were installed (neither is a project dependency). The script was removed with the documentation generators; to re-check a block, parse it in a scratch folder outside the repository. Each section ends with the files it was checked against.

## Contents

- [A. Master product mindmap](#a-master-product-mindmap)
- [A2. Master end-to-end application flow](#a2-master-end-to-end-application-flow)
- [A3. Feature hierarchy (core wedge)](#a3-feature-hierarchy-core-wedge)
- [B. User journeys](#b-user-journeys)
- [C. Application flow (one request, end to end)](#c-application-flow-one-request-end-to-end)
- [D. System architecture](#d-system-architecture)
- [E. Data flow, retention and deletion](#e-data-flow-retention-and-deletion)
- [F. State machines](#f-state-machines)
- [G. Traceability index](#g-traceability-index)
- [H. Critical failure and recovery flows](#h-critical-failure-and-recovery-flows)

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
      Pipeline-move audit trail CURRENT ADR-038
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
      Resumes F-13 CURRENT ADR-038
      Resume files upload CURRENT in code ADR-039, deployed proof pending ADR-025
      Skills list and skill graph F-84 F-123 CURRENT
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
      People search PREVIEW search history in memory
      Proof feed and communities TPD-07 PLANNED
    Account and data rights
      Settings F-15 CURRENT
      Data export CURRENT snapshot labelled partial
      Erasure now or after 14 days ADR-024 CURRENT
      Scheduled erasure executor ADR-044 CURRENT
    Money
      Billing F-16 off by default BILLING_MODE
      Stripe Checkout, Portal, webhook CURRENT when enabled
      Prices and launch policy DEFERRED issue 50
    Platform
      Admin console F-17 CURRENT
      Maintenance switch CURRENT refuses writes GAP-250
      Moderation F-24 CURRENT
      Feature flags F-35 CURRENT
      Behavioural scoring, segmentation PARKED TPD-04
      Offline app shell CURRENT
    Integrations
      Brevo email opt-in ADR-018
      Stripe opt-in
      S3-compatible object store ADR-020
      ClamAV in both compose files ADR-039
```

Checked against: `apps/web/src/App.tsx` (33 routes), `apps/api/src/durability.ts`, `apps/api/src/parked.ts`, `packages/domain/src/applications.ts`, `docs/engineering/DECISIONS.md`.

## A2. Master end-to-end application flow

One picture from a person's first visit to a hire, with every layer a request crosses. Each box names the screen, route or table it stands for; the journeys in section B zoom into each part.

```mermaid
flowchart TD
  V["Visitor: /, /jobs, /verify/:hash<br/>CURRENT"] -- NAVIGATES --> SU["/signup, /login<br/>API-005, API-006"]
  SU -- CALLS --> AUTHN{"Rate limit, password check<br/>GAP-007"}
  AUTHN -- "BLOCKS: 401 or 429" --> SU
  AUTHN -- "WRITES users, profiles DB-001" --> SES["Session cookie ts_session<br/>ADR-019, ADR-035"]
  SES -- NAVIGATES --> DASH["/dashboard"]
  DASH -- NAVIGATES --> REC["Record: /evidence, /import,<br/>/profile skills, /resumes, /goal"]
  DASH -- NAVIGATES --> JOBS["/jobs/:id: match API-301"]
  REC -- CALLS --> GATE
  JOBS -- "TRIGGERS apply API-047" --> GATE
  subgraph API["Fastify API (single writer)"]
    GATE{"AUTHORIZES: origin, CSRF header,<br/>session, role, owner"}
    VAL{"VALIDATES: Zod contract,<br/>domain rule BR-"}
    TX["persist(): one transaction<br/>Maps updated after commit"]
  end
  GATE -- "BLOCKS: 401, 403" --> SU
  GATE --> VAL
  VAL -- "BLOCKS: 400, 409, 422<br/>message shown, input kept" --> REC
  VAL --> TX
  TX -- "WRITES record DB-, audit DB-111" --> PG[("PostgreSQL 16")]
  TX -- "EMITS job after commit GAP-041" --> Q["background_jobs"]
  Q -- RECEIVES --> WK["Worker: claim, retry, dead"]
  WK -- "EMITS email" --> MAIL["Brevo or dev outbox"]
  MAIL -- RECEIVES --> REF["Referee: /reference/:id"]
  REF -- CALLS --> GATE
  HIRE["Recruiter /hiring/jobs/:id<br/>API-050, API-051"] -- "READS on load" --> PG
  HIRE -- "TRIGGERS move" --> GATE
  HIRE -- "EMITS notification" --> NOTE["/notifications<br/>candidate or hiring team"]
  NOTE -- NAVIGATES --> APPS["/applications:<br/>accept or decline the offer"]
  APPS -- "TRIGGERS transition" --> GATE
  RESTART["API restart RECOVERS<br/>every CURRENT module"] -- "READS at boot: Maps rebuilt" --> PG
```

Checked against: `apps/web/src/App.tsx`, `apps/web/src/lib/api.ts`, `apps/api/src/server.ts` (`persist`, `dispatchJob`, boot hydration), `apps/api/src/durability.ts`, `apps/worker/src/index.ts`.

## A3. Feature hierarchy (core wedge)

Persona to module to feature to subfeature, with the route and table that carry each subfeature. Only the wedge (TPD-02) is drawn; the full hierarchy to nano level, as it was at `e5c598a`, is in the frozen [catalog](../../mindmap/catalog/) snapshot.

```mermaid
flowchart LR
  C["Candidate"] --> M1["Career record"]
  C --> M2["Apply and track"]
  R["Recruiter and hiring team"] --> M3["Hiring"]
  A["Platform admin"] --> M4["Platform"]
  M1 --> F12["F-12 Profile CURRENT"]
  M1 --> F94["F-94 Work history CURRENT"]
  F94 --> F94a["Work-email check API-272"]
  F94 --> F94b["Reference request API-273"]
  M1 --> F96["F-96 Evidence CURRENT"]
  M1 --> F13["F-13 Resumes CURRENT"]
  F13 --> F13a["Build: API-127, API-130<br/>DB-034"]
  F13 --> F13b["Export, append-only: API-131<br/>DB-035"]
  F13 --> F13c["Upload a file: API-285<br/>DB-114, clamd"]
  M1 --> F123["F-123 Skills list CURRENT<br/>API-058, DB-068"]
  F123 --> F84["F-84 Related skills<br/>API-025, DB-011"]
  M1 --> GOAL["Career goal ADR-034 CURRENT"]
  M2 --> F04["F-04 Search and match CURRENT"]
  M2 --> F25["Apply with evidence API-047"]
  M2 --> ANS["Answer an offer ADR-036"]
  M3 --> F05["F-05 Post and publish API-031, API-034"]
  M3 --> F06["F-06 Pipeline API-050, API-051"]
  F06 --> F06a["Every move audited DB-111<br/>ADR-038"]
  M3 --> SRC["Sourcing, scheduling DEFERRED GAP-051"]
  M4 --> F17["F-17 Admin console CURRENT"]
  F17 --> F17a["Audit log API: admin/audit-logs"]
  F17 --> F17b["Maintenance switch CURRENT"]
  M4 --> F24["F-24 Moderation CURRENT"]
```

Checked against: `apps/api/src/resume-routes.ts`, `file-routes.ts`, `skill-freshness-routes.ts`, `server.ts` (skill graph, transition), `docs/mindmap/master/ID_LEDGER.json` (removed 2026-12-21) (every `API-` and `DB-` above looked up there).

## B. User journeys

Each journey shows the screens (`/path`), the API call (with its ledger ID), the decision points and what happens on failure. Journeys not drawn here (J-04 to J-28) have no end-to-end screen path yet; their status is in [APP_FLOW](../../experience/APP_FLOW.md#journeys-as-wired-2026-12-01) and the [journey registry](../../experience/JOURNEY_REGISTRY.md).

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

Failure and recovery: an expired session on any step sends the person to `/login?return=…` and the draft survives (GAP-053); a server error shows the masked message with a request reference (GAP-063). Rules: BR-02 candidates only, BR-15/BR-039 one active application per job, BR-03 and BR-040 only the hiring team of the job's company sees and moves an application, BR-041 the strict state machine, except that the candidate accepts their own offer (`candidateAcceptsOffer`).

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

Email fails closed: in staging and production, with no provider configured, the API refuses the verification and reference routes rather than queueing mail that never leaves (GAP-004).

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
  GR -- "window ends: hourly sweep, ADR-044" --> DEL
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
  API->>D: applicationMoveAudit -> audit row (from, to)
  API->>P: application + notifications + audit row
  P->>DB: BEGIN, UPDATE, INSERT notices, INSERT admin_audit_logs, COMMIT
  P-->>API: Maps updated after commit
  API->>DB: dispatchJob application.status_changed (after commit, GAP-041)
  API-->>H: 200 {application}, no durability header (sent only as ephemeral)
  H-->>UI: reload list
  UI-->>U: Row moves to Closed: Hired
  W->>DB: claim job FOR UPDATE SKIP LOCKED, record event
```

Error branch: a `DomainError` becomes the JSON error envelope (`422`, `403`, `404`, `409`); an unexpected error is masked as `500` with the request id (GAP-063), and the shared notice appears when the response says `ephemeral` (GAP-060).

Checked against: `apps/web/src/lib/api.ts`, `apps/api/src/server.ts` (`persist`, `dispatchJob`, error handler), `packages/domain/src/admin.ts` (`applicationMoveAudit`), `apps/api/src/storage/core-store.ts`, `apps/worker/src/claim.ts`.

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
    AV["clamd (clamav-debian 1.4)<br/>no published port;<br/>internal and egress networks"]
    FV[("files_data volume<br/>FILE_STORAGE=local")]
    WK["Worker: leased claims"]
    PG[("PostgreSQL 16<br/>68 migrations, app role")]
    BK["Nightly age-encrypted backup<br/>systemd timer"]
  end
  STR["Stripe (BILLING_MODE=stripe)"]
  BRV["Brevo (EMAIL_PROVIDER=brevo)"]
  OBJ["S3-compatible object store<br/>(FILE_STORAGE=s3)"]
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
  API -->|"local files"| FV
  API -->|INSTREAM| AV
  BK --> PG
  BK -->|encrypted upload| OBJ
```

Boundaries: the API owns every product table; the worker writes only `background_jobs` and its `worker_health` heartbeat; Stripe and Brevo are off unless configured; uploads are scanned by the `clamav` service both compose files now run, and kept on the `files_data` volume or in S3 (ADR-039); a deployed API with no scanner still refuses them. With local storage `backup.sh` archives the files volume too (GAP-209). Not present: identity provider, remote AI model, push or SMS, search engine, metrics backend.

Checked against: `docs/ARCHITECTURE.md` §2 to §4, `deploy/oracle/compose.yaml`, `deploy/coolify/compose.yaml`, `deploy/oracle/Dockerfile`, `deploy/oracle/Caddyfile`, `apps/worker/src/index.ts`.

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
    REC["work_history, evidence, skill_signals,<br/>references, resumes, skill_freshness"]
    FILES["files rows; bytes on the volume or S3"]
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
  S1 -->|"scanned by clamd"| FILES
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
| Account, profile, record, applications, messages | Until the person erases | Yes (ADR-024; the hourly sweep carries out due requests, ADR-044) | — |
| `background_jobs` (finished), `revoked_sessions` (expired) | Purged by the API (`purgeOlderThan`, expiry delete) | n/a | — |
| Password-reset tokens, import batches | Reset tokens: purged a day after expiry. Import batches: unconfirmed ones purged when their review window ends; applied ones kept (hourly sweep, `runRetentionPurge`, ADR-044) | Yes for the person | GAP-026 for the rest |
| `admin_audit_logs` (including account-security rows) | Kept indefinitely | No: keeps the account id only | GAP-026, retention period not set (owner) |
| Invoices, billing events | Kept | Hard-deleted | GAP-025 may conflict with accounting law (owner, legal) |
| Backups | 3 local, daily and weekly off-host | Not purged after erasure | GAP-026 (owner) |
| Résumés, résumé exports, listed skills, skill graph | Until the person erases (skill graph: until an admin changes it) | Yes, except the skill graph, which holds no personal data | — (made durable by round 2, ADR-038, ADR-040) |
| Uploaded files | Until the person deletes or erases | Yes (rows and objects) | Backup and restore of the files volume are in `deploy/oracle/backup.sh` and `verify-restore.sh` (GAP-209) but not yet drilled on a host |
| Preview modules (AI usage meter; parked modules, including search history behind `FEATURE_SEARCH_HISTORY`) | Process memory only | Lost on restart | GAP-040 residue, see the council report §14. The maintenance switch left this row with ADR-042: it is stored as the `SYSTEM_MAINTENANCE` flag |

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
  grace_period --> processing: person executes, or hourly sweep after the window
  processing --> completed
  completed --> [*]
  cancelled --> [*]
  note right of grace_period
    14-day window, done by day 30 (ADR-024).
    The hourly sweep (ADR-044) runs due requests.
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

| Journey / flow | Features, rules, decisions | Code | Tests (TEST- ID; all pass on the round-2 branch) |
| --- | --- | --- | --- |
| J-02 apply to hire | F-04, F-06, F-25, BR-02, BR-15, BR-040, BR-041, ADR-036 | `JobDetailPage.tsx`, `ApplicationsPage.tsx`, `applications.ts`, API-047, API-051 | TEST-269 `e2e/offer-to-hire.spec.ts`, TEST-178 `e2e/core-loop.spec.ts`, TEST-270 `integration/offer-and-auth-audit.test.ts`, TEST-031 `unit/jobs-applications-domain.test.ts` |
| J-03 post to hire, pipeline audit | F-05, F-06, ADR-032, ADR-038 | `HiringPage.tsx`, `HiringJobPage.tsx`, `jobs.ts`, `org-roles.ts`, `admin.ts` (`applicationMoveAudit`), DB-111 | TEST-187 `e2e/jobs-applications.spec.ts`, TEST-269, TEST-270, TEST-271 `pg/account-security-audit.test.ts` |
| J-01 verified record | F-12, F-94, F-96, ADR-033, ADR-034, TPD-09 | `EvidencePage.tsx`, `import-routes.ts`, `skill-signals.ts` | TEST-178, TEST-258 `e2e/profile-import.spec.ts`, TEST-254 `e2e/career-goal.spec.ts` |
| Résumés and résumé files | F-13, BR-26, ADR-038, ADR-039, ADR-020 | `ResumesPage.tsx`, `ResumeFiles.tsx`, `resume-routes.ts`, `resume-store.ts`, `file-routes.ts`, DB-034, DB-035, DB-114 | TEST-272 `pg/resumes.test.ts`, TEST-200 `e2e/portfolio-resumes.spec.ts`, TEST-274 `security/deploy-uploads.test.ts`, TEST-246 `pg/files.test.ts` |
| Skills and skill graph | F-84, F-123, BR-141 to BR-147, ADR-040 | `SkillsSection.tsx`, `skill-freshness-routes.ts`, `skill-freshness-store.ts`, `skill-relationship-store.ts`, DB-068, DB-011 | TEST-273 `pg/skill-freshness.test.ts`, TEST-276 `unit/skill-relationship-duplicate.test.ts` |
| No screen on memory (P0 exit clause) | TPD-03, GAP-040 | `durability.ts` | TEST-275 `e2e/durability-sweep.spec.ts` |
| Account security | F-01, ADR-019, ADR-035, ADR-037 | `server.ts` auth routes, `auth.ts`, `admin.ts` | TEST-241 `integration/password-reset.test.ts`, TEST-270, TEST-164 `e2e/account-security.spec.ts`, TEST-257 `e2e/password-reset.spec.ts` |
| Data rights | F-15, ADR-024 | `server.ts` settings routes, `settings.ts` | TEST-163 `e2e/account-deletion.spec.ts`, TEST-152 `pg/erasure-concurrency.test.ts` |
| Application flow | ADR-015, ADR-017, GAP-041 | `persist`, `core-store.ts`, `claim.ts` | TEST-150 `pg/concurrency.test.ts`, TEST-154 `pg/job-claim-fencing.test.ts` |

Coverage of everything else was last measured in [DOC_CODE_RECONCILIATION](../../mindmap/quality/DOC_CODE_RECONCILIATION.md), a frozen snapshot of the code at `e5c598a` (300 route registrations, 33 screens, 336 exported domain rules); it is not regenerated.

## H. Critical failure and recovery flows

What happens when a dependency fails, and how a person or operator gets back. Every branch is taken from code; none is a plan.

```mermaid
flowchart TD
  subgraph Restart["API restart or crash"]
    R1["Process stops"] -- TRIGGERS --> R2["Boot: READS every durable table"]
    R2 -- RECOVERS --> R3["Maps rebuilt: CURRENT data back"]
    R2 -- "BLOCKS: database unreachable at boot" --> R4["Process exits 1; nothing listens;<br/>compose restart: unless-stopped retries"]
    R4 -- RECOVERS --> R2
    R6["Database lost while running"] -- BLOCKS --> R7["/ready answers 503;<br/>the compose health check fails"]
    R8["Writer lease lost"] -- "BLOCKS 503: Restart the service" --> R9["API shuts down; compose restarts it"]
    R9 -- RECOVERS --> R2
    R1 -. "PREVIEW data lost" .-> R5["Search history (parked),<br/>AI usage meter"]
  end
  subgraph Write["Database error during a write"]
    W1["persist(): BEGIN ... error"] -- "ROLLBACK, Maps untouched" --> W2["500 with request id GAP-063"]
    W2 -- RECOVERS --> W3["Person retries; the form keeps its input"]
  end
  subgraph Queue["Event after a committed write"]
    Q1["Commit succeeds"] -- EMITS --> Q2{"Enqueue succeeds?"}
    Q2 -- "no: logged, swallowed" --> Q3["Event lost GAP-041 (owner)"]
    Q2 -- yes --> Q4["Worker RECEIVES"]
    Q4 -- "transient error" --> Q5["Backoff, retry"] --> Q4
    Q4 -- "attempts exhausted" --> Q6["dead STATE-006: row kept 7 days,<br/>then purged with other finished rows"]
    Q4 -- "permanent error" --> Q7["failed STATE-006: no retry"]
  end
  subgraph Upload["File upload"]
    U0["POST /files API-285"] -- "body over 5 MB: BLOCKS 413 (Fastify body limit)" --> U7["Message on the Résumés page"]
    U0 -- AUTHORIZES --> U1{"Deployed with no scanner?"}
    U1 -- "BLOCKS 503: uploads unavailable" --> U7
    U1 -- no --> U2{"Type, size, magic bytes"}
    U2 -- "BLOCKS 422" --> U7
    U2 -- "50 files already: BLOCKS 409" --> U7
    U2 --> U3{"clamd answers?"}
    U3 -- "BLOCKS 503: try again" --> U7
    U3 -- "infected: BLOCKS 422" --> U7
    U3 -- clean --> U4["WRITES object"]
    U4 -- "store fails: BLOCKS 503" --> U7
    U4 --> U5["WRITES row DB-114"]
    U5 -- "row write fails: object removed,<br/>500 with request id" --> U7
  end
  subgraph Session["Session ends mid-task"]
    S1["Any call answers 401"] -- NAVIGATES --> S2["/login?return=…, reason shown"]
    S2 -- RECOVERS --> S3["Back on the same screen; apply drafts kept GAP-053"]
  end
  subgraph Mail["Email not configured"]
    M1["Staging or production: verify work email<br/>or ask for a reference"] -- "BLOCKS 503: fails closed GAP-004" --> M2["Screen says email is unavailable"]
  end
```

Checked against: `apps/api/src/server.ts` (boot hydration, `persist`, `dispatchJob` and its 7-day purge, `/ready`, the writer-lease hook), `apps/api/src/index.ts` (exit on boot failure), `deploy/oracle/compose.yaml` (`restart`), `apps/api/src/file-routes.ts` (scan and store order), `apps/worker/src/claim.ts`, `apps/web/src/lib/api.ts` (401 handling), `packages/domain/src/files.ts`.

