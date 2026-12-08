# System Dependency Graph

## 1. Layers

```mermaid
flowchart TB
  subgraph WEB["apps/web (React PWA)"]
    SCRN["33 screens / 45 components"]
  end
  subgraph API["apps/api (Fastify)"]
    RT["300 endpoints"]
  end
  subgraph WRK["apps/worker"]
    JB["46 job kinds (2 email)"]
  end
  subgraph PKG["packages"]
    DOM["domain: 335 rules"]
    CON["contracts: 148 schemas"]
    CFG["config"]
    OBS["observability"]
    UI["ui tokens"]
  end
  subgraph DATA["Postgres"]
    TBL[("118 tables / 67 migrations")]
  end
  subgraph EXTS["External"]
    STR["Stripe (BILLING_MODE=stripe)"]
    BRV["Brevo email (opt-in)"]
  end
  SCRN -->|CALLS| RT
  RT -->|CALLS| DOM
  RT -->|VALIDATES| CON
  RT -->|READS/WRITES| TBL
  RT -->|TRIGGERS| JB
  JB -->|CLAIMS| TBL
  JB -->|CALLS| BRV
  RT -->|CALLS| STR
  API --> CFG
  WRK --> CFG
  API --> OBS
  SCRN --> UI
```

## 2. API module → domain / store / table / screen matrix

Derived from `CALLS`, `WRITES` and rule-ownership edges. Tables listed are only those reached through a persist kind (see [data flows](../data/END_TO_END_DATA_FLOWS.md)); stores that run their own SQL appear under "store".

| API module    | Domain modules used                                                 | Stores                                                                                                         | Tables (persist kinds)                                                                                                                                   | Screens calling it                                            |
| ------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| jobs          | core, saved-searches, admin, application-drafts                     | core-store.ts, saved-job-store.ts, saved-search-store.ts                                                       | application_evidence, job_applications, job_skills, jobs, notifications                                                                                  | /dashboard, /hiring, /hiring/jobs/:id, /jobs, /jobs/:id       |
| skills        | core, admin, skill-forecasting, skill-decay                         | core-store.ts                                                                                                  | skills                                                                                                                                                   | /career, /hiring                                              |
| reputation    | core, reputation-engine, instructor-reputation, employer-reputation |                                                                                                                |                                                                                                                                                          |                                                               |
| recruiter     | core, admin, talent-pool-intelligence, talent-segmentation          |                                                                                                                |                                                                                                                                                          |                                                               |
| interviews    | core, technical-interview, admin                                    | core-store.ts                                                                                                  | application_evidence, job_applications                                                                                                                   |                                                               |
| billing       | billing, core                                                       | billing-store.ts                                                                                               |                                                                                                                                                          |                                                               |
| alumni        | core, alumni-networks, admin                                        |                                                                                                                |                                                                                                                                                          |                                                               |
| moderation    | moderation, core, admin                                             | core-store.ts                                                                                                  | job_skills, jobs, users                                                                                                                                  |                                                               |
| auth          | auth, core, admin, profile                                          | background-jobs.ts, core-store.ts                                                                              | profiles, revoked_sessions, users                                                                                                                        | /forgot-password, /login, /reset-password, /signup            |
| evidence      | evidence, core, profile                                             | core-store.ts                                                                                                  | evidence, evidence_skills                                                                                                                                | /dashboard, /jobs/:id                                         |
| settings      | settings, core, auth, stripe-billing                                | account-store.ts, billing-store.ts, core-store.ts, erasure-store.ts, saved-job-store.ts, saved-search-store.ts | application_evidence, evidence, import_batches, job_applications, messages, notifications, profiles, thread_participants, users, verified_work_histories | /profile, /settings                                           |
| admin         | admin, core                                                         | admin-audit-store.ts, background-jobs.ts, core-store.ts, feature-flag-store.ts                                 | users                                                                                                                                                    | /admin                                                        |
| candidates    | work-history-graph, core, admin, profile                            | background-jobs.ts, core-store.ts                                                                              | employment_references, notifications, verified_work_histories, work_history_email_challenges                                                             | /career, /dashboard, /evidence, /reference/:id                |
| networking    | core, warm-introductions, admin                                     |                                                                                                                |                                                                                                                                                          |                                                               |
| applications  | core, admin, applications, application-feedback                     | core-store.ts                                                                                                  | application_evidence, job_applications, notifications                                                                                                    | /applications, /dashboard, /hiring/jobs/:id, /jobs, /jobs/:id |
| courses       | core, lms, admin                                                    |                                                                                                                |                                                                                                                                                          | /learning, /learning/:id                                      |
| organizations | core, admin, org-roles, application-feedback                        | core-store.ts                                                                                                  | org_memberships, organizations                                                                                                                           | /dashboard, /hiring                                           |
| imports       | imports, core, evidence, work-history-graph                         | core-store.ts                                                                                                  | evidence, evidence_skills, import_batches, verified_work_histories                                                                                       | /import                                                       |
| resumes       | core, resumes                                                       |                                                                                                                |                                                                                                                                                          | /resumes                                                      |
| ai            | ai-gateway, assessment, core                                        |                                                                                                                |                                                                                                                                                          |                                                               |
| career        | career-trajectory, core                                             |                                                                                                                |                                                                                                                                                          | /career                                                       |
| connections   | networking, core                                                    |                                                                                                                |                                                                                                                                                          | /network                                                      |
| job-templates | core, admin, job-templates                                          | core-store.ts                                                                                                  | job_skills, jobs                                                                                                                                         |                                                               |
| portfolio     | portfolio, core, networking                                         |                                                                                                                |                                                                                                                                                          | /portfolio                                                    |
| referrals     | core, referral-requests, admin                                      | core-store.ts                                                                                                  | application_evidence, job_applications                                                                                                                   |                                                               |
| threads       | messaging, core, settings, gamification                             | account-store.ts, core-store.ts                                                                                | message_threads, notifications, thread_participants                                                                                                      | /hiring/jobs/:id, /messages, /messages/:id                    |
| activity      | activity-contributions, core, profile                               |                                                                                                                |                                                                                                                                                          |                                                               |
| challenges    | core, challenges, assessment                                        | core-store.ts                                                                                                  | evidence, evidence_skills                                                                                                                                | /assessments                                                  |
| files         | core, files                                                         |                                                                                                                |                                                                                                                                                          |                                                               |
| notifications | core, notifications                                                 | core-store.ts                                                                                                  | notification_preferences, notifications                                                                                                                  | /notifications                                                |
| salaries      | salary-intelligence, core                                           |                                                                                                                |                                                                                                                                                          |                                                               |
| search        | search, profile, portfolio                                          |                                                                                                                |                                                                                                                                                          | /network                                                      |
| certificates  | core, lms, evidence                                                 | core-store.ts                                                                                                  | evidence, evidence_skills, messages, notifications, thread_participants                                                                                  |                                                               |
| gamification  | gamification                                                        |                                                                                                                |                                                                                                                                                          |                                                               |
| learning      | learning-impact, core, admin                                        |                                                                                                                |                                                                                                                                                          |                                                               |
| profile       | core, profile, notifications, analytics                             | core-store.ts                                                                                                  | notifications, profiles                                                                                                                                  | /profile                                                      |
| analytics     | analytics, admin                                                    |                                                                                                                |                                                                                                                                                          |                                                               |
| goals         | career-goals                                                        |                                                                                                                |                                                                                                                                                          | /dashboard, /goal                                             |
| health        | core                                                                | core-store.ts, feature-flag-store.ts                                                                           |                                                                                                                                                          |                                                               |
| ready         |                                                                     |                                                                                                                |                                                                                                                                                          |                                                               |
| feature-flags | auth, admin, core, org-roles                                        | feature-flag-store.ts                                                                                          |                                                                                                                                                          |                                                               |
| xp            |                                                                     |                                                                                                                |                                                                                                                                                          |                                                               |
| modules       | core                                                                |                                                                                                                |                                                                                                                                                          |                                                               |
| lessons       | lms, core, evidence                                                 | core-store.ts                                                                                                  | evidence, evidence_skills                                                                                                                                | /learning/:id                                                 |
| verify        | core, evidence, lms                                                 |                                                                                                                |                                                                                                                                                          | /verify/:hash                                                 |
| references    | core, work-history-graph                                            |                                                                                                                |                                                                                                                                                          | /reference/:id                                                |
| internal      |                                                                     | background-jobs.ts                                                                                             |                                                                                                                                                          |                                                               |
| feedback      | application-feedback                                                |                                                                                                                |                                                                                                                                                          |                                                               |

## 3. Package dependencies

Workspace imports found in `src` (`from '@talentsphere/*'`), computed by scan:

| Package/app            | Imports workspace packages |
| ---------------------- | -------------------------- |
| apps/api               | config, contracts, domain  |
| apps/web               | ui                         |
| apps/worker            | domain, observability      |
| packages/config        | none                       |
| packages/contracts     | none                       |
| packages/domain        | none                       |
| packages/observability | none                       |
| packages/ui            | none                       |
| packages/testing       | domain                     |

The graph holds the edges `apps/api DEPENDS_ON domain/*` (54 edges). The web app imports **no** domain or contracts package: request/response types are re-declared in `apps/web/src/lib/types.ts` and pages, so API contract drift is not caught by the compiler.

## 4. Table dependency graph (foreign keys)

See [database entity map](../data/DATABASE_ENTITY_MAP.md) section 4.

Per-module detail diagrams: [MODULE_GRAPHS.md](MODULE_GRAPHS.md).
