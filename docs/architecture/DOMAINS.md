# TalentSphere — Major Domains (`D1`–`D10`), Subdomains, Capabilities & All 173 Features

> **Frozen snapshot, maintained by hand.** Written from the mind-map data of 2026-12-17 to 2026-12-21; its counts and statuses are not current. For the current status of a feature use the [feature registry](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22).

**Source basis:** [`../SSOT.md`](../SSOT.md) (v6.3), [`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md) (`F-01`–`F-173`), [`HIERARCHY.md`](HIERARCHY.md) (frozen `30` Subdomains / `55` Capabilities), `../mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21) (`05ef130b` at this view's basis; the file last recorded `dd1a8cb` before its removal, 2026-12-21).

> **Option A Note (2026-12-17 `.md`-only directive):** All visual maps below (1 cross-domain overview + 10 domain-wise maps for `D1`–`D10`) are embedded directly as `click`-free Mermaid v11 blocks inside this Markdown file; no external `.svg` or additional `.mmd` files were created.

## 1. Domain Overview (`L0` → `L1` → `L2`)

```mermaid
flowchart LR
  TS["TS-PROJECT: TalentSphere (L0)"]
  TS --> D1["D1: Identity, Profile & Trust Foundation"]
  D1 --> SD_D1_01["SD-D1-01: Authentication & Session"]
  D1 --> SD_D1_02["SD-D1-02: Profile, Resume & Portfolio Showcase"]
  D1 --> SD_D1_03["SD-D1-03: Account Settings, Privacy & Erasure"]
  D1 --> SD_D1_04["SD-D1-04: Identity & Credential Verification"]
  TS --> D2["D2: Skills, Evidence & Career Graph (Core Wedge)"]
  D2 --> SD_D2_01["SD-D2-01: Skills Graph & Taxonomy"]
  D2 --> SD_D2_02["SD-D2-02: Evidence, Work History & Credentials"]
  D2 --> SD_D2_03["SD-D2-03: Career Planning & Compensation Guidance"]
  TS --> D3["D3: Learning & Content Production"]
  D3 --> SD_D3_01["SD-D3-01: Core LMS & Guided Progression"]
  D3 --> SD_D3_02["SD-D3-02: Course Authoring, Commerce & Instructor Operations"]
  D3 --> SD_D3_03["SD-D3-03: Practice, Peer Learning & Discovery"]
  TS --> D4["D4: Assessments & Challenges"]
  D4 --> SD_D4_01["SD-D4-01: Coding Challenges, Contests & Technical Practice"]
  D4 --> SD_D4_02["SD-D4-02: Skill Certifications & Proctoring"]
  D4 --> SD_D4_03["SD-D4-03: Technical Interviewing & Prep"]
  TS --> D5["D5: Job Marketplace, Recruiting & ATS"]
  D5 --> SD_D5_01["SD-D5-01: Candidate Job Discovery & Applications"]
  D5 --> SD_D5_02["SD-D5-02: Employer Job Publishing & Recruiting Pipeline"]
  D5 --> SD_D5_03["SD-D5-03: Sourcing, Rubrics & Recruiting Intelligence"]
  TS --> D6["D6: Networking, Community & Engagement"]
  D6 --> SD_D6_01["SD-D6-01: Professional Networking & Recommendations"]
  D6 --> SD_D6_02["SD-D6-02: Communities, Events & Civic Engagement"]
  D6 --> SD_D6_03["SD-D6-03: Gamification & Multi-Context Reputation"]
  TS --> D7["D7: Communication & Notifications"]
  D7 --> SD_D7_01["SD-D7-01: Messaging & Synchronous Communication"]
  D7 --> SD_D7_02["SD-D7-02: Notifications & Digests"]
  TS --> D8["D8: AI & Intelligence"]
  D8 --> SD_D8_01["SD-D8-01: AI Career Assistants & Media Enrichment"]
  D8 --> SD_D8_02["SD-D8-02: Matching & Recommendation Core"]
  D8 --> SD_D8_03["SD-D8-03: Compensation, Market & Employer Intelligence"]
  TS --> D9["D9: Institutions & B2B2C"]
  D9 --> SD_D9_01["SD-D9-01: Institutional Learning & Campus Delivery"]
  D9 --> SD_D9_02["SD-D9-02: Enterprise Mobility & Succession"]
  TS --> D10["D10: Platform, Search, Media, Governance & Monetization"]
  D10 --> SD_D10_01["SD-D10-01: Application Shell, Edge & Workbench"]
  D10 --> SD_D10_02["SD-D10-02: Search, Media, Migration & Platform APIs"]
  D10 --> SD_D10_03["SD-D10-03: Governance, Trust & Safety, Analytics"]
  D10 --> SD_D10_04["SD-D10-04: Monetization & Commercial Tiers"]
```

| Domain | Name | Subdomains (`L2`) | Capabilities (`L3`) | Features (`L4`) | Domain Status | Visual Map |
| --- | --- | ---: | ---: | ---: | --- | --- |
| `D1` | Identity, Profile & Trust Foundation | 4 | 5 | 11 | `CONFLICTED` | Inline Mermaid (`#d1` section below) |
| `D2` | Skills, Evidence & Career Graph (Core Wedge) | 3 | 6 | 19 | `VERIFIED` | Inline Mermaid (`#d2` section below) |
| `D3` | Learning & Content Production | 3 | 7 | 24 | `CONFLICTED` | Inline Mermaid (`#d3` section below) |
| `D4` | Assessments & Challenges | 3 | 5 | 11 | `CONFLICTED` | Inline Mermaid (`#d4` section below) |
| `D5` | Job Marketplace, Recruiting & ATS | 3 | 7 | 24 | `CONFLICTED` | Inline Mermaid (`#d5` section below) |
| `D6` | Networking, Community & Engagement | 3 | 6 | 25 | `VERIFIED` | Inline Mermaid (`#d6` section below) |
| `D7` | Communication & Notifications | 2 | 2 | 5 | `VERIFIED` | Inline Mermaid (`#d7` section below) |
| `D8` | AI & Intelligence | 3 | 5 | 16 | `CONFLICTED` | Inline Mermaid (`#d8` section below) |
| `D9` | Institutions & B2B2C | 2 | 3 | 7 | `DOCUMENTED` | Inline Mermaid (`#d9` section below) |
| `D10` | Platform, Search, Media, Governance & Monetization | 4 | 9 | 31 | `CONFLICTED` | Inline Mermaid (`#d10` section below) |

---

## D1: Identity, Profile & Trust Foundation

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Identity, cookie/HMAC session management, profile management, resumes, portfolio showcase, account settings/erasure, and certificate/identity verification. `CONFLICTED` due to `SSOT ADR-001` (Supabase Auth) vs as-built `ARCHITECTURE.md` §3 (custom PBKDF2 + HMAC httpOnly cookie).
- **Journeys (`J-*`):** `J-01`, `J-04`, `J-05`, `J-17`
- **Workflows (`WF-*` / `WIT-*`):** `WF-12` (`WIT-012`), `WF-40`, `WF-41`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-05`, `BR-26`, `BR-063`, `BR-128`, `BR-133`, `BR-134`, `BR-197`, `MIG-01`..`MIG-08`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{LoginPage,SignUpPage,ForgotPasswordPage,ResetPasswordPage,ProfilePage,ResumesPage,PortfolioPage,SettingsPage,VerifyPage,PrivacyPage,TermsPage}.tsx`, `apps/api/src/{server,session-cookie,resume-routes,portfolio-routes,file-routes,import-routes}.ts`, `apps/api/src/storage/{core-store,account-store,erasure-store,password-reset-store,resume-store,portfolio-store,file-store}.ts`, `packages/domain/src/{auth,profile,resumes,portfolio,settings,imports}.ts`
- **Database Tables (`supabase/migrations/`):** `users`, `revoked_sessions`, `password_reset_tokens`, `profiles`, `resumes`, `resume_exports`, `portfolio_projects`, `portfolio_project_skills`, `portfolio_project_media`, `portfolio_project_evidence`, `user_settings`, `data_erasure_requests`, `data_export_requests`, `files`, `import_batches`
- **Test Evidence (`05ef130b`):** `tests/integration/auth-profile.test.ts`, `tests/integration/session-cookie.test.ts`, `tests/pg/password-reset.test.ts`, `tests/pg/resumes.test.ts`, `tests/pg/portfolio.test.ts`, `tests/pg/erasure-completeness.test.ts`, `tests/e2e/auth-profile.spec.ts`, `tests/e2e/portfolio-resumes.spec.ts`, `tests/e2e/account-deletion.spec.ts`

```mermaid
flowchart LR
  D1["D1: Identity, Profile & Trust Foundation"]
  D1 --> SD_D1_01["SD-D1-01: Authentication & Session"]
  SD_D1_01 --> CAP_D1_01["CAP-D1-01: Registration, Login, Cookie Session & Password Reset"]
  CAP_D1_01 --> F_01["F-01: Authentication & Session [CONFLICTED]"]
  D1 --> SD_D1_02["SD-D1-02: Profile, Resume & Portfolio Showcase"]
  SD_D1_02 --> CAP_D1_02["CAP-D1-02: Core Profile Management & Enhancements"]
  CAP_D1_02 --> F_12["F-12: Profile Management [VERIFIED]"]
  CAP_D1_02 --> F_80["F-80: Profile Enhancements [DOCUMENTED]"]
  SD_D1_02 --> CAP_D1_03["CAP-D1-03: Resume Authoring, Parsing & Portfolio Showcase"]
  CAP_D1_03 --> F_13["F-13: Resume Builder [VERIFIED]"]
  CAP_D1_03 --> F_26["F-26: Portfolio Showcase [VERIFIED]"]
  CAP_D1_03 --> F_112["F-112: Resume Parsing & Optimization [DOCUMENTED]"]
  CAP_D1_03 --> F_143["F-143: OSS Contribution Discovery [DOCUMENTED]"]
  D1 --> SD_D1_03["SD-D1-03: Account Settings, Privacy & Erasure"]
  SD_D1_03 --> CAP_D1_04["CAP-D1-04: Settings, Export, Erasure & Privacy Controls"]
  CAP_D1_04 --> F_15["F-15: Settings [VERIFIED]"]
  CAP_D1_04 --> F_60["F-60: Profile Views & Privacy Controls [VERIFIED]"]
  D1 --> SD_D1_04["SD-D1-04: Identity & Credential Verification"]
  SD_D1_04 --> CAP_D1_05["CAP-D1-05: Certificate & Identity Verification"]
  CAP_D1_05 --> F_52["F-52: Certificate Verification [VERIFIED]"]
  CAP_D1_05 --> F_81["F-81: Identity Verification [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D1-01` Authentication & Session | `CAP-D1-01` Registration, Login, Cookie Session & Password Reset | `F-01` | Authentication & Session | P10 / Ph0 | – | `CONFLICTED` | CONFLICTED: SSOT ADR-001 (Supabase Auth) vs as-built custom PBKDF2 + HMAC httpOnly cookie (`ARCHITECTURE.md` §3). Auth/reset routes & UI verified in `05ef130b`; `T-065` duplicate-email answer deferred. (Code: `apps/api/src/server.ts`, `apps/api/src/session-cookie.ts`, `packages/domain/src/auth.ts`; Tests: `tests/integration/auth-profile.test.ts`, `tests/integration/session-cookie.test.ts`) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-02` Core Profile Management & Enhancements | `F-12` | Profile Management | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED core profile + JSON Resume/CSV import (`T-027`, `ADR-033`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/api/src/import-routes.ts`, `apps/api/src/storage/core-store.ts`; Tests: `tests/integration/auth-profile.test.ts`, `tests/integration/imports.test.ts`) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-02` Core Profile Management & Enhancements | `F-80` | Profile Enhancements | P6 / Ph1/Ph8 | F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-03` Resume Authoring, Parsing & Portfolio Showcase | `F-13` | Resume Builder | P7 / Ph1 | F-12 | `VERIFIED` | VERIFIED durable resumes & file upload UI (`T-007`, `ADR-038`, `ADR-039`) in `05ef130b` (`clamd` staging pending `T-038`). (Code: `apps/api/src/resume-routes.ts`, `apps/api/src/file-routes.ts`, `apps/api/src/storage/resume-store.ts`; Tests: `tests/unit/resumes-domain.test.ts`, `tests/integration/resumes.test.ts`) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-03` Resume Authoring, Parsing & Portfolio Showcase | `F-26` | Portfolio Showcase | P8 / Ph1 | F-12 | `VERIFIED` | VERIFIED durable PG portfolio (`00011`); `PortfolioPage.tsx` does not attach `evidenceIds` (`J-01`); foreign ID probe open (`GAP-264`/`GAP-291`). (Code: `apps/api/src/portfolio-routes.ts`, `apps/api/src/storage/portfolio-store.ts`, `packages/domain/src/portfolio.ts`; Tests: `tests/unit/portfolio-domain.test.ts`, `tests/integration/portfolio.test.ts`) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-03` Resume Authoring, Parsing & Portfolio Showcase | `F-112` | Resume Parsing & Optimization | P6 / Ph8 | F-13, F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-03` Resume Authoring, Parsing & Portfolio Showcase | `F-143` | OSS Contribution Discovery | P4 / Ph8 | F-89, F-26 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D1-03` Account Settings, Privacy & Erasure | `CAP-D1-04` Settings, Export, Erasure & Privacy Controls | `F-15` | Settings | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED durable settings & scheduled erasure (`ADR-024`, `ADR-044`); `POST /settings/export` intentionally ephemeral; `byoAiKey` unused (`GAP-224`); legal/retention owner-gated (`T-002`, `GAP-233`). (Code: `apps/api/src/server.ts`, `apps/api/src/storage/account-store.ts`, `apps/api/src/storage/erasure-store.ts`; Tests: `tests/unit/settings-domain.test.ts`, `tests/integration/settings.test.ts`) |
| `SD-D1-03` Account Settings, Privacy & Erasure | `CAP-D1-04` Settings, Export, Erasure & Privacy Controls | `F-60` | Profile Views & Privacy Controls | P6 / Ph8 | F-12 | `VERIFIED` | VERIFIED privacy visibility controls (`ADR-041`); profile-view logging not built (`PARTIAL`). (Code: `apps/api/src/server.ts`, `apps/web/src/pages/SettingsPage.tsx`, `packages/domain/src/profile.ts`; Tests: `tests/integration/privacy-boundaries.test.ts`, `tests/e2e/settings-page.spec.ts`) |
| `SD-D1-04` Identity & Credential Verification | `CAP-D1-05` Certificate & Identity Verification | `F-52` | Certificate Verification | P8 / Ph3 | F-07 | `VERIFIED` | VERIFIED public `/verify/:hash`, durable certificates & revocations (`00021`, `00062`, `GAP-246`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`; Tests: `tests/unit/certificate-verification-domain.test.ts`, `tests/integration/certificate-verification.test.ts`) |
| `SD-D1-04` Identity & Credential Verification | `CAP-D1-05` Certificate & Identity Verification | `F-81` | Identity Verification | P3 / Ph9 | F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D2: Skills, Evidence & Career Graph (Core Wedge)

- **Canonical Status:** `VERIFIED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Core Wedge domain: canonical skills graph, skill freshness/decay, evidence items, digital credentials, verified work history & referee attestations, career goals/readiness/trajectory. Core wedge (`F-84`, `F-91`, `F-94`, `F-95`, `F-96`, `F-123`, `F-162`) is `VERIFIED` in `05ef130b`; credential wallet (`F-163`), narrative (`F-164`), and negotiation/offer tools (`F-109`, `F-128`, `F-141`) remain `DOCUMENTED`.
- **Journeys (`J-*`):** `J-01`, `J-06`, `J-26`
- **Workflows (`WF-*` / `WIT-*`):** `WF-42`, `WF-43`, `WF-47`, `WF-48`, `WF-54`, `WF-57`, `WF-65`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-141`..`BR-163`, `BR-225`..`BR-232`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{EvidencePage,VerifyPage,ReferencePage,CareerPage,GoalPage}.tsx`, `apps/api/src/{server,skill-routes,skill-freshness-routes,endorsement-routes,career-trajectory-routes}.ts`, `apps/api/src/storage/{core-store,skill-relationship-store,skill-freshness-store}.ts`, `packages/domain/src/{skill-signals,skill-decay,work-history-graph,career-goals,career-trajectory,evidence}.ts`
- **Database Tables (`supabase/migrations/`):** `skills`, `skill_relationships`, `evidence`, `evidence_skills`, `skill_signals`, `skill_freshness`, `skill_freshness_history`, `verified_work_histories`, `employment_references`, `work_history_email_challenges`, `career_goals`, `career_transitions`, `progression_benchmarks`, `career_milestone_evaluations`
- **Test Evidence (`05ef130b`):** `tests/pg/skill-signals.test.ts`, `tests/pg/skill-freshness.test.ts`, `tests/pg/career-goals.test.ts`, `tests/integration/work-history-graph.test.ts`, `tests/integration/skill-decay.test.ts`, `tests/e2e/evidence-skills.spec.ts`, `tests/e2e/work-history-graph.spec.ts`, `tests/e2e/career-goal.spec.ts`, `tests/e2e/career-readiness.spec.ts`

```mermaid
flowchart LR
  D2["D2: Skills, Evidence & Career Graph (Core Wedge)"]
  D2 --> SD_D2_01["SD-D2-01: Skills Graph & Taxonomy"]
  SD_D2_01 --> CAP_D2_01["CAP-D2-01: Canonical Skills Graph & Company Mapping"]
  CAP_D2_01 --> F_84["F-84: Skills Graph & Taxonomy [VERIFIED]"]
  CAP_D2_01 --> F_173["F-173: Company-to-Skills Mapping [DOCUMENTED]"]
  SD_D2_01 --> CAP_D2_02["CAP-D2-02: Skill Freshness, Decay & Emerging Detection"]
  CAP_D2_02 --> F_118["F-118: Emerging Skills Detection [DOCUMENTED]"]
  CAP_D2_02 --> F_123["F-123: Skill Decay Tracking (Freshness Engine) [VERIFIED]"]
  D2 --> SD_D2_02["SD-D2-02: Evidence, Work History & Credentials"]
  SD_D2_02 --> CAP_D2_03["CAP-D2-03: Skill Evidence, Credentials & Wallet"]
  CAP_D2_03 --> F_96["F-96: Skill Evidence & Digital Credentials [VERIFIED]"]
  CAP_D2_03 --> F_163["F-163: Credential Wallet & Portability [DOCUMENTED]"]
  CAP_D2_03 --> F_164["F-164: Skills Evidence Narrative & Storytelling [DOCUMENTED]"]
  SD_D2_02 --> CAP_D2_04["CAP-D2-04: Verified Work History, References & Endorsements"]
  CAP_D2_04 --> F_89["F-89: Contribution Verification System [DOCUMENTED]"]
  CAP_D2_04 --> F_94["F-94: Verified Work History & References [VERIFIED]"]
  CAP_D2_04 --> F_110["F-110: Verified Skill Endorsements [VERIFIED]"]
  CAP_D2_04 --> F_162["F-162: Verified Work History Network & Graph [VERIFIED]"]
  D2 --> SD_D2_03["SD-D2-03: Career Planning & Compensation Guidance"]
  SD_D2_03 --> CAP_D2_05["CAP-D2-05: Career Readiness, Goals, Transitions & Trajectory"]
  CAP_D2_05 --> F_85["F-85: Career Graph & Progression [VERIFIED]"]
  CAP_D2_05 --> F_91["F-91: Career Readiness Assessment [VERIFIED]"]
  CAP_D2_05 --> F_95["F-95: Career Transition Planning [VERIFIED]"]
  CAP_D2_05 --> F_152["F-152: Career Trajectory Analysis [VERIFIED]"]
  CAP_D2_05 --> F_156["F-156: Professional Development Plan System [DOCUMENTED]"]
  SD_D2_03 --> CAP_D2_06["CAP-D2-06: Offer Comparison, Salary Negotiation & Onboarding Prep"]
  CAP_D2_06 --> F_109["F-109: Salary Negotiation Guidance [DOCUMENTED]"]
  CAP_D2_06 --> F_128["F-128: Offer Comparison Tool [DOCUMENTED]"]
  CAP_D2_06 --> F_141["F-141: Onboarding Preparation [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-01` Canonical Skills Graph & Company Mapping | `F-84` | Skills Graph & Taxonomy | P10 / Ph1–2 | F-12, F-07, F-08 | `VERIFIED` | VERIFIED durable curated skills graph (`00002`, `00060`, `ADR-040`) in `05ef130b`. (Code: `apps/api/src/skill-routes.ts`, `apps/api/src/storage/skill-relationship-store.ts`, `apps/web/src/components/SkillsSection.tsx`; Tests: `tests/unit/evidence-skills-domain.test.ts`, `tests/integration/evidence-skills.test.ts`) |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-01` Canonical Skills Graph & Company Mapping | `F-173` | Company-to-Skills Mapping | P3 / Ph4 | F-84, F-04 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-02` Skill Freshness, Decay & Emerging Detection | `F-118` | Emerging Skills Detection | P4 / Ph8 | F-84 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-02` Skill Freshness, Decay & Emerging Detection | `F-123` | Skill Decay Tracking (Freshness Engine) | P9 / Ph3 | F-84, F-96 | `VERIFIED` | VERIFIED durable PG freshness (`00025`, `ADR-040`, `GAP-212`) in `05ef130b` (`GAP-214` RLS policy fix owner-gated). (Code: `apps/api/src/skill-freshness-routes.ts`, `apps/api/src/storage/skill-freshness-store.ts`, `packages/domain/src/skill-decay.ts`; Tests: `tests/unit/skill-decay-domain.test.ts`, `tests/integration/skill-decay.test.ts`) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-03` Skill Evidence, Credentials & Wallet | `F-96` | Skill Evidence & Digital Credentials | P10 / Ph2 | F-12, F-26 | `VERIFIED` | VERIFIED durable skill evidence & digital credentials (`00001`, `00002`, `00060`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/web/src/components/CredentialsSection.tsx`, `apps/web/src/pages/EvidencePage.tsx`; Tests: `tests/unit/evidence-skills-domain.test.ts`, `tests/integration/evidence-skills.test.ts`) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-03` Skill Evidence, Credentials & Wallet | `F-163` | Credential Wallet & Portability | P3 / Ph5 | F-96 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-03` Skill Evidence, Credentials & Wallet | `F-164` | Skills Evidence Narrative & Storytelling | P4 / Ph5 | F-96, F-26 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-04` Verified Work History, References & Endorsements | `F-89` | Contribution Verification System | P5 / Ph8 | F-26, F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-04` Verified Work History, References & Endorsements | `F-94` | Verified Work History & References | P7 / Ph3 | F-12, F-58 | `VERIFIED` | VERIFIED durable work history & referee verification (`00041`, `00043`) in `05ef130b` (`T-001` live email delivery owner-gated). (Code: `apps/api/src/server.ts`, `packages/domain/src/work-history-graph.ts`, `apps/web/src/pages/EvidencePage.tsx`; Tests: `tests/unit/work-history-graph-domain.test.ts`, `tests/integration/work-history-graph.test.ts`) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-04` Verified Work History, References & Endorsements | `F-110` | Verified Skill Endorsements | P7 / Ph8 | F-96, F-12, F-58 | `VERIFIED` | VERIFIED API/domain (`FEATURE_COMMUNITY` parked in `parked.ts`; `GAP-248` `BR-131` enforced). (Code: `apps/api/src/endorsement-routes.ts`, `packages/domain/src/peer-credibility.ts`; Tests: `tests/unit/peer-credibility-domain.test.ts`, `tests/integration/peer-credibility.test.ts`) |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-04` Verified Work History, References & Endorsements | `F-162` | Verified Work History Network & Graph | P5 / Ph4 | F-94, F-84 | `VERIFIED` | VERIFIED durable work-history graph (`00041`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `packages/domain/src/work-history-graph.ts`; Tests: `tests/unit/work-history-graph-domain.test.ts`, `tests/integration/work-history-graph.test.ts`) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-85` | Career Graph & Progression | P9 / Ph3 | F-12, F-04, F-06, F-84 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/career-trajectory-routes.ts`, `packages/domain/src/career-trajectory.ts`; Tests: `tests/unit/career-trajectory-domain.test.ts`, `tests/integration/career-trajectory.test.ts`) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-91` | Career Readiness Assessment | P9 / Ph2 | F-84, F-08, F-12 | `VERIFIED` | VERIFIED stateless readiness assessment on `/career` in `05ef130b`. (Code: `apps/api/src/career-trajectory-routes.ts`, `apps/web/src/pages/CareerPage.tsx`; Tests: `tests/e2e/career-readiness.spec.ts`) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-95` | Career Transition Planning | P7 / Ph4 | F-84, F-91, F-07 | `VERIFIED` | VERIFIED durable `/goal` (`00066`, `T-032`); transition-plan routes parked under `FEATURE_MARKET_INSIGHTS` (`J-06`). (Code: `apps/api/src/career-trajectory-routes.ts`, `apps/web/src/pages/GoalPage.tsx`, `packages/domain/src/career-goals.ts`; Tests: `tests/unit/career-goals-domain.test.ts`, `tests/integration/career-goals.test.ts`) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-152` | Career Trajectory Analysis | P7 / Ph4 | F-85, F-86, F-93 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/career-trajectory-routes.ts`, `packages/domain/src/career-trajectory.ts`; Tests: `tests/unit/career-trajectory-domain.test.ts`, `tests/integration/career-trajectory.test.ts`) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-156` | Professional Development Plan System | P6 / Ph4–5 | F-91, F-95, F-145 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-06` Offer Comparison, Salary Negotiation & Onboarding Prep | `F-109` | Salary Negotiation Guidance | P5 / Ph8 | F-86, F-98 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-06` Offer Comparison, Salary Negotiation & Onboarding Prep | `F-128` | Offer Comparison Tool | P7 / Ph4 | F-86, F-98, F-109 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-06` Offer Comparison, Salary Negotiation & Onboarding Prep | `F-141` | Onboarding Preparation | P1 / Ph8 | F-06, F-33 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D3: Learning & Content Production

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Courses, enrollments, lesson progress, certificates (`F-07`), backend course authoring (`F-66`), and peer/discovery extensions. `CONFLICTED` on `F-07` (`BR-091` registry 5-lesson minimum vs code 3-lesson minimum per `T-038`); core LMS learner loop is `VERIFIED` in `05ef130b` while authoring UI, commerce, quizzes, assignments, and learning paths remain `DOCUMENTED`.
- **Journeys (`J-*`):** `J-01`, `J-07`, `J-18`, `J-19`, `J-20`, `J-25`
- **Workflows (`WF-*` / `WIT-*`):** `WF-03` (`WIT-003`), `WF-24` (`WIT-024`), `WF-25` (`WIT-025`), `WF-26`..`WF-31`, `WF-64`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-21`..`BR-23`, `BR-046`..`BR-048`, `BR-091`..`BR-115`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{LearningPage,CoursePage}.tsx`, `apps/api/src/server.ts`, `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`
- **Database Tables (`supabase/migrations/`):** `courses`, `course_modules`, `lessons`, `course_enrollments`, `lesson_progress`, `course_certificates`, `course_skills`, `certificate_revocations`
- **Test Evidence (`05ef130b`):** `tests/unit/lms-domain.test.ts`, `tests/integration/lms-courses.test.ts`, `tests/pg/lms.test.ts`, `tests/e2e/learning-page.spec.ts`, `tests/e2e/lesson-player.spec.ts`, `tests/e2e/assessment-lms.spec.ts`

```mermaid
flowchart LR
  D3["D3: Learning & Content Production"]
  D3 --> SD_D3_01["SD-D3-01: Core LMS & Guided Progression"]
  SD_D3_01 --> CAP_D3_01["CAP-D3-01: Courses, Enrollments & Completion"]
  CAP_D3_01 --> F_07["F-07: Learning Management System [CONFLICTED]"]
  CAP_D3_01 --> F_116["F-116: Accessibility & Inclusive Learning [DOCUMENTED]"]
  CAP_D3_01 --> F_136["F-136: Micro-Learning [DOCUMENTED]"]
  CAP_D3_01 --> F_137["F-137: Spaced Repetition [DOCUMENTED]"]
  SD_D3_01 --> CAP_D3_02["CAP-D3-02: Learning Paths, Prerequisites & Adaptive Optimization"]
  CAP_D3_02 --> F_70["F-70: Learning Paths, Programs & Specializations [DOCUMENTED]"]
  CAP_D3_02 --> F_106["F-106: Skill Prerequisite Engine [DOCUMENTED]"]
  CAP_D3_02 --> F_155["F-155: Adaptive Learning System [DOCUMENTED]"]
  CAP_D3_02 --> F_157["F-157: Skills Co-Learning Path Optimizer [DOCUMENTED]"]
  SD_D3_01 --> CAP_D3_03["CAP-D3-03: Industry Learning Hubs & Leadership Development"]
  CAP_D3_03 --> F_111["F-111: Industry-Specific Learning Hubs [DOCUMENTED]"]
  CAP_D3_03 --> F_129["F-129: Leadership Development [DOCUMENTED]"]
  D3 --> SD_D3_02["SD-D3-02: Course Authoring, Commerce & Instructor Operations"]
  SD_D3_02 --> CAP_D3_04["CAP-D3-04: Course Creation Studio & Instructor Platform"]
  CAP_D3_04 --> F_66["F-66: Course Creation Studio [VERIFIED]"]
  CAP_D3_04 --> F_74["F-74: Instructor Platform [DOCUMENTED]"]
  SD_D3_02 --> CAP_D3_05["CAP-D3-05: Course Q&A, Reviews & Commerce"]
  CAP_D3_05 --> F_71["F-71: Course Q&A, Discussions, Notes [DOCUMENTED]"]
  CAP_D3_05 --> F_72["F-72: Course Reviews & Ratings [VERIFIED]"]
  CAP_D3_05 --> F_73["F-73: Course Commerce [DOCUMENTED]"]
  CAP_D3_05 --> F_107["F-107: Live Q&A with Instructors [DOCUMENTED]"]
  D3 --> SD_D3_03["SD-D3-03: Practice, Peer Learning & Discovery"]
  SD_D3_03 --> CAP_D3_06["CAP-D3-06: Quizzes, Assignments & Peer Review"]
  CAP_D3_06 --> F_68["F-68: Quizzes, Practice Tests & Final Exams [DOCUMENTED]"]
  CAP_D3_06 --> F_69["F-69: Assignments & Peer Review [DOCUMENTED]"]
  CAP_D3_06 --> F_100["F-100: Peer Project Collaboration [DOCUMENTED]"]
  SD_D3_03 --> CAP_D3_07["CAP-D3-07: Catalog Discovery, Practice Sets, Projects & Scholarships"]
  CAP_D3_07 --> F_67["F-67: Categories, Discovery & Comparison [DOCUMENTED]"]
  CAP_D3_07 --> F_78["F-78: Practice Sets & Interview Prep [DOCUMENTED]"]
  CAP_D3_07 --> F_124["F-124: Project Marketplace [DOCUMENTED]"]
  CAP_D3_07 --> F_132["F-132: Scholarship Discovery [DOCUMENTED]"]
  CAP_D3_07 --> F_138["F-138: Study Accountability Partners [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-01` Courses, Enrollments & Completion | `F-07` | Learning Management System | P9 / Ph1 | F-01, F-12 | `CONFLICTED` | CONFLICTED (`BR-091`: registry requires >=5 lessons vs `packages/domain/src/lms.ts` enforces 3, `T-038`). Durable LMS + UI verified in `05ef130b`; no web authoring UI (`J-07`). (Code: `apps/api/src/server.ts`, `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`; Tests: `tests/unit/lms-domain.test.ts`, `tests/integration/lms-courses.test.ts`) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-01` Courses, Enrollments & Completion | `F-116` | Accessibility & Inclusive Learning | P7 / Ph8 | F-07, F-44 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-01` Courses, Enrollments & Completion | `F-136` | Micro-Learning | P2 / Ph4 | F-07, F-42 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-01` Courses, Enrollments & Completion | `F-137` | Spaced Repetition | P2 / Ph6 | F-07, F-68 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-02` Learning Paths, Prerequisites & Adaptive Optimization | `F-70` | Learning Paths, Programs & Specializations | P8 / Ph7 | F-07, F-66 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-02` Learning Paths, Prerequisites & Adaptive Optimization | `F-106` | Skill Prerequisite Engine | P7 / Ph5 | F-07, F-70, F-84 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-02` Learning Paths, Prerequisites & Adaptive Optimization | `F-155` | Adaptive Learning System | P6 / Ph5 | F-07, F-84, F-145 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-02` Learning Paths, Prerequisites & Adaptive Optimization | `F-157` | Skills Co-Learning Path Optimizer | P4 / Ph5 | F-84, F-114, F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-03` Industry Learning Hubs & Leadership Development | `F-111` | Industry-Specific Learning Hubs | P4 / Ph8 | F-07, F-55 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-03` Industry Learning Hubs & Leadership Development | `F-129` | Leadership Development | P3 / Ph5 | F-07, F-84 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-04` Course Creation Studio & Instructor Platform | `F-66` | Course Creation Studio | P8 / Ph7 | F-07, F-42 | `VERIFIED` | VERIFIED backend course authoring API (`POST /api/v1/courses`, `/modules`, `/lessons`, `/publish` in `lms-store.ts`, `tests/integration/lms-courses.test.ts`); no web authoring screen (`J-07`). (Code: `apps/api/src/server.ts`, `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`; Tests: `tests/integration/lms-courses.test.ts`, `tests/pg/lms.test.ts`) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-04` Course Creation Studio & Instructor Platform | `F-74` | Instructor Platform | P6 / Ph7 | F-07, F-66 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-05` Course Q&A, Reviews & Commerce | `F-71` | Course Q&A, Discussions, Notes | P6 / Ph7 | F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-05` Course Q&A, Reviews & Commerce | `F-72` | Course Reviews & Ratings | P6 / Ph7 | F-07 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory; no course review UI). (Code: `apps/api/src/instructor-reputation-routes.ts`, `packages/domain/src/instructor-reputation.ts`; Tests: `tests/unit/instructor-reputation-domain.test.ts`, `tests/integration/instructor-reputation.test.ts`) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-05` Course Q&A, Reviews & Commerce | `F-73` | Course Commerce | P6 / Ph7 | F-07, F-16 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-05` Course Q&A, Reviews & Commerce | `F-107` | Live Q&A with Instructors | P6 / Ph5 | F-07, F-71, F-10 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-06` Quizzes, Assignments & Peer Review | `F-68` | Quizzes, Practice Tests & Final Exams | P8 / Ph7 | F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-06` Quizzes, Assignments & Peer Review | `F-69` | Assignments & Peer Review | P8 / Ph7 | F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-06` Quizzes, Assignments & Peer Review | `F-100` | Peer Project Collaboration | P4 / Ph5 | F-07, F-69, F-10 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-67` | Categories, Discovery & Comparison | P6 / Ph7 | F-07, F-145 | `DOCUMENTED` | DOCUMENTED / Partial UI: basic course category filter exists on `LearningPage.tsx`; full comparison/catalog engine unbuilt (`T-012`). (Code: `apps/web/src/pages/LearningPage.tsx`) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-78` | Practice Sets & Interview Prep | P5 / Ph9 | F-08 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-124` | Project Marketplace | P5 / Ph5 | F-07, F-26, F-100 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-132` | Scholarship Discovery | P3 / Ph6 | F-40, F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-138` | Study Accountability Partners | P3 / Ph6 | F-07, F-55 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D4: Assessments & Challenges

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Coding challenges (`F-08`), technical interview platform (`F-88`), certifications, and proctoring. `F-08` is `VERIFIED` (simulated runner; live Judge0 CE pending `T-013`) and `F-88` is `VERIFIED` in `05ef130b` (durable `00026` PG store, parked under `FEATURE_HIRING_EXTRAS`, no web UI); `F-45` <-> `F-115` carries a `CONFLICTED` dependency cycle (`GAP-273`).
- **Journeys (`J-*`):** `J-01`, `J-21`, `J-27`
- **Workflows (`WF-*` / `WIT-*`):** `WF-04` (`WIT-004`), `WF-32`, `WF-33`, `WF-45`, `WF-46`, `WF-51`, `WF-53`, `WF-63`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-24`, `BR-049`..`BR-052`, `BR-138`..`BR-140`, `BR-169`..`BR-175`, `BR-198`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/AssessmentsPage.tsx`, `apps/api/src/{challenge-routes,interview-routes}.ts`, `apps/api/src/storage/{challenge-store,interview-store}.ts`, `packages/domain/src/{assessment,technical-interview}.ts`
- **Database Tables (`supabase/migrations/`):** `challenges`, `challenge_skills`, `assessment_sessions`, `challenge_submissions`, `interview_questions`, `interview_assessments`, `interview_scorecards`, `interview_ai_feedbacks`
- **Test Evidence (`05ef130b`):** `tests/unit/challenges-assessment-domain.test.ts`, `tests/integration/challenges-assessment.test.ts`, `tests/pg/challenges.test.ts`, `tests/pg/interviews.test.ts`, `tests/e2e/challenges.spec.ts`, `tests/e2e/technical-interview.spec.ts`

```mermaid
flowchart LR
  D4["D4: Assessments & Challenges"]
  D4 --> SD_D4_01["SD-D4-01: Coding Challenges, Contests & Technical Practice"]
  SD_D4_01 --> CAP_D4_01["CAP-D4-01: Challenges Arena & Live Contests"]
  CAP_D4_01 --> F_08["F-08: Challenges Arena [VERIFIED]"]
  CAP_D4_01 --> F_76["F-76: Coding Contests & Live Leaderboards [DOCUMENTED]"]
  SD_D4_01 --> CAP_D4_02["CAP-D4-02: Code Review & System Design Practice"]
  CAP_D4_02 --> F_134["F-134: Code Review Practice [DOCUMENTED]"]
  CAP_D4_02 --> F_135["F-135: System Design Practice [DOCUMENTED]"]
  D4 --> SD_D4_02["SD-D4-02: Skill Certifications & Proctoring"]
  SD_D4_02 --> CAP_D4_03["CAP-D4-03: Certification Exams & Proctoring"]
  CAP_D4_03 --> F_45["F-45: Proctoring (Third-Party, vendor-gated OD-35) [CONFLICTED]"]
  CAP_D4_03 --> F_77["F-77: Skill Certification Exams [DOCUMENTED]"]
  CAP_D4_03 --> F_115["F-115: Certification Exam Platform [CONFLICTED]"]
  D4 --> SD_D4_03["SD-D4-03: Technical Interviewing & Prep"]
  SD_D4_03 --> CAP_D4_04["CAP-D4-04: Technical Interview Platform & AI Feedback"]
  CAP_D4_04 --> F_88["F-88: Technical Interview Platform [VERIFIED]"]
  CAP_D4_04 --> F_93["F-93: Interview Video Recording & AI Feedback [DOCUMENTED]"]
  SD_D4_03 --> CAP_D4_05["CAP-D4-05: Interview Repository & Prep Marketplace"]
  CAP_D4_05 --> F_87["F-87: Interview Experience Repository [DOCUMENTED]"]
  CAP_D4_05 --> F_126["F-126: Interview Prep Marketplace [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-01` Challenges Arena & Live Contests | `F-08` | Challenges Arena | P9 / Ph1 | F-01, F-12 | `VERIFIED` | VERIFIED durable PG challenge runner (`00004`, `00063`); execution is simulated (`T-013` Judge0 CE pending owner host). (Code: `apps/api/src/challenge-routes.ts`, `apps/api/src/storage/challenge-store.ts`, `packages/domain/src/assessment.ts`; Tests: `tests/unit/challenges-assessment-domain.test.ts`, `tests/integration/challenges-assessment.test.ts`) |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-01` Challenges Arena & Live Contests | `F-76` | Coding Contests & Live Leaderboards | P5 / Ph9 | F-08 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-02` Code Review & System Design Practice | `F-134` | Code Review Practice | P4 / Ph5 | F-08, F-26 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-02` Code Review & System Design Practice | `F-135` | System Design Practice | P4 / Ph5 | F-88, F-08 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-02` Skill Certifications & Proctoring | `CAP-D4-03` Certification Exams & Proctoring | `F-45` | Proctoring (Third-Party, vendor-gated OD-35) | P4 / Ph10 | F-40, F-115 | `CONFLICTED` | CONFLICTED / PROPOSED: Dependency cycle `F-45 <-> F-115` (`GAP-273`); vendor-gated `OD-35`; not built. (`UNVERIFIED` / No code or test path) |
| `SD-D4-02` Skill Certifications & Proctoring | `CAP-D4-03` Certification Exams & Proctoring | `F-77` | Skill Certification Exams | P8 / Ph3 | F-08 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-02` Skill Certifications & Proctoring | `CAP-D4-03` Certification Exams & Proctoring | `F-115` | Certification Exam Platform | P9 / Ph3 | F-77, F-45 | `CONFLICTED` | CONFLICTED (`GAP-273`: dependency cycle `F-115 <-> F-45` and `Ph3` vs `Ph10` phase inversion); unbuilt (`T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-04` Technical Interview Platform & AI Feedback | `F-88` | Technical Interview Platform | P9 / Ph3 | F-08, F-33, F-06 | `VERIFIED` | VERIFIED durable PG interviews (`00026`, `GAP-255`), gated by `FEATURE_HIRING_EXTRAS` (`GAP-051` no web UI; `T-013` Judge0 CE pending). (Code: `apps/api/src/interview-routes.ts`, `apps/api/src/storage/interview-store.ts`, `packages/domain/src/technical-interview.ts`; Tests: `tests/unit/technical-interview-domain.test.ts`, `tests/integration/technical-interview.test.ts`) |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-04` Technical Interview Platform & AI Feedback | `F-93` | Interview Video Recording & AI Feedback | P7 / Ph4 | F-33, F-06, F-88 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-05` Interview Repository & Prep Marketplace | `F-87` | Interview Experience Repository | P7 / Ph4 | F-04, F-56, F-88 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-05` Interview Repository & Prep Marketplace | `F-126` | Interview Prep Marketplace | P5 / Ph4 | F-87, F-90, F-88 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D5: Job Marketplace, Recruiting & ATS

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Core Wedge employer/candidate hiring domain: job marketplace (`F-04`), job detail (`F-25`), saved searches/alerts (`F-32`), application drafts (`F-36`), job publishing (`F-05`), ATS pipeline (`F-06`), orgs (`F-56`), plus parked hiring extras (`F-37`, `F-92`, `F-102`, `F-122`, `F-142`, `F-158`, `F-159`). `CONFLICTED` on `F-04` (`GAP-290` `BR-15` 90-day cooldown vs immediate re-apply); core hiring loop `VERIFIED` in `05ef130b`.
- **Journeys (`J-*`):** `J-02`, `J-03`, `J-04`, `J-10`, `J-27`
- **Workflows (`WF-*` / `WIT-*`):** `WF-01` (`WIT-001`), `WF-02` (`WIT-002`), `WF-05` (`WIT-005`), `WF-06` (`WIT-006`), `WF-14` (`WIT-014`), `WF-15` (`WIT-015`), `WF-55`, `WF-56`, `WF-58`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-01`..`BR-04`, `BR-10`..`BR-20`, `BR-036`..`BR-042`, `BR-045`, `BR-054`, `BR-057`, `BR-058`, `BR-061`, `BR-062`, `BR-069`..`BR-071`, `BR-129`, `BR-130`, `BR-176`, `BR-199`, `BR-217`..`BR-224`, `BR-233`..`BR-240`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{JobsPage,JobDetailPage,ApplicationsPage,HiringPage,HiringJobPage}.tsx`, `apps/api/src/{server,organization-routes,saved-job-routes,application-draft-routes,job-template-routes,application-feedback-routes,referral-routes,talent-pool-routes,behavioral-discovery-routes}.ts`, `apps/api/src/storage/{core-store,saved-search-store,saved-job-store,job-alert-store,application-draft-store}.ts`, `packages/domain/src/{jobs,applications,application-drafts,application-feedback,org-roles,job-templates,referral-requests,talent-pool-intelligence,behavioral-talent-discovery}.ts`
- **Database Tables (`supabase/migrations/`):** `organizations`, `org_memberships`, `jobs`, `job_skills`, `job_applications`, `application_evidence`, `saved_searches`, `saved_jobs`, `job_alerts`, `application_drafts`, `application_draft_versions`, `job_templates`, `feedback_templates`, `application_feedback`, `referral_requests`, `referral_outcomes`, `talent_pools`, `talent_pool_members`, `behavioral_talent_profiles`
- **Test Evidence (`05ef130b`):** `tests/integration/jobs-applications.test.ts`, `tests/integration/application-draft-race.test.ts`, `tests/pg/job-alerts.test.ts`, `tests/pg/org-roles.test.ts`, `tests/pg/application-drafts.test.ts`, `tests/e2e/core-loop.spec.ts`, `tests/e2e/offer-to-hire.spec.ts`, `tests/e2e/application-draft-autosave.spec.ts`

```mermaid
flowchart LR
  D5["D5: Job Marketplace, Recruiting & ATS"]
  D5 --> SD_D5_01["SD-D5-01: Candidate Job Discovery & Applications"]
  SD_D5_01 --> CAP_D5_01["CAP-D5-01: Job Marketplace, Detail, Saved Searches & Mobile Apply"]
  CAP_D5_01 --> F_04["F-04: Job Marketplace [CONFLICTED]"]
  CAP_D5_01 --> F_25["F-25: Job Detail View [VERIFIED]"]
  CAP_D5_01 --> F_32["F-32: Saved Searches & Job Alerts [VERIFIED]"]
  CAP_D5_01 --> F_117["F-117: Mobile-First Job Application [DOCUMENTED]"]
  SD_D5_01 --> CAP_D5_02["CAP-D5-02: Application Drafts, Feedback & Referrals"]
  CAP_D5_02 --> F_36["F-36: Application Draft Autosave [VERIFIED]"]
  CAP_D5_02 --> F_122["F-122: Application Feedback Loop [VERIFIED]"]
  CAP_D5_02 --> F_142["F-142: Referral Request System [VERIFIED]"]
  SD_D5_01 --> CAP_D5_03["CAP-D5-03: Freelance & Apprenticeship Marketplaces"]
  CAP_D5_03 --> F_130["F-130: Freelance Marketplace [DOCUMENTED]"]
  CAP_D5_03 --> F_131["F-131: Apprenticeship Matching [DOCUMENTED]"]
  D5 --> SD_D5_02["SD-D5-02: Employer Job Publishing & Recruiting Pipeline"]
  SD_D5_02 --> CAP_D5_04["CAP-D5-04: Post Job Studio, Templates & Org Pages"]
  CAP_D5_04 --> F_05["F-05: Post Job Studio [VERIFIED]"]
  CAP_D5_04 --> F_37["F-37: Job Templates [VERIFIED]"]
  CAP_D5_04 --> F_56["F-56: Organization & Institution Pages [VERIFIED]"]
  SD_D5_02 --> CAP_D5_05["CAP-D5-05: ATS Pipeline, Hiring Manager Portal & Outreach"]
  CAP_D5_05 --> F_06["F-06: ATS / Candidate Pipeline [VERIFIED]"]
  CAP_D5_05 --> F_59["F-59: Outreach Credits (TalentMail) [DOCUMENTED]"]
  CAP_D5_05 --> F_102["F-102: Hiring Manager Portal [VERIFIED]"]
  CAP_D5_05 --> F_113["F-113: Recruiter Outreach Analytics [DOCUMENTED]"]
  D5 --> SD_D5_03["SD-D5-03: Sourcing, Rubrics & Recruiting Intelligence"]
  SD_D5_03 --> CAP_D5_06["CAP-D5-06: Recruiter Search, Talent Pools & Behavioral Discovery"]
  CAP_D5_06 --> F_92["F-92: Advanced Recruiter Search [VERIFIED]"]
  CAP_D5_06 --> F_158["F-158: Talent Pool Intelligence & Analytics [VERIFIED]"]
  CAP_D5_06 --> F_159["F-159: Behavioral Talent Discovery [VERIFIED]"]
  SD_D5_03 --> CAP_D5_07["CAP-D5-07: Rubrics, Custom Assessments & DE&I Analytics"]
  CAP_D5_07 --> F_103["F-103: Candidate Comparison & Rubric [DOCUMENTED]"]
  CAP_D5_07 --> F_104["F-104: Pre-Hire Assessment Customization [DOCUMENTED]"]
  CAP_D5_07 --> F_119["F-119: Diversity & Inclusion Analytics [DOCUMENTED]"]
  CAP_D5_07 --> F_165["F-165: Diversity, Equity & Inclusion Data System [DOCUMENTED]"]
  CAP_D5_07 --> F_167["F-167: Candidate Comparison & Rubric (Enhanced) [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-01` Job Marketplace, Detail, Saved Searches & Mobile Apply | `F-04` | Job Marketplace | P9 / Ph2 | F-01, F-12 | `CONFLICTED` | CONFLICTED (`GAP-290` / `BR-15`: 90-day cooldown documented vs immediate re-apply in code/PG test). Core marketplace & apply loop verified in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/api/src/saved-job-routes.ts`, `packages/domain/src/jobs.ts`; Tests: `tests/integration/jobs-applications.test.ts`, `tests/pg/core-persistence.test.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-01` Job Marketplace, Detail, Saved Searches & Mobile Apply | `F-25` | Job Detail View | P7 / Ph2 | F-04 | `VERIFIED` | VERIFIED job detail, match explanation (`T-032`), and partial-load retry (`T-061`) in `05ef130b`. (Code: `apps/web/src/pages/JobDetailPage.tsx`, `apps/api/src/server.ts`; Tests: `tests/e2e/job-match.spec.ts`, `tests/e2e/saved-searches-alerts.spec.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-01` Job Marketplace, Detail, Saved Searches & Mobile Apply | `F-32` | Saved Searches & Job Alerts | P7 / Ph2 | F-04 | `VERIFIED` | VERIFIED durable saved searches, bookmarks, and deduplicated job alerts (`00018`, `00068`) in `05ef130b`. (Code: `apps/api/src/saved-job-routes.ts`, `apps/api/src/storage/saved-search-store.ts`, `apps/api/src/storage/saved-job-store.ts`; Tests: `tests/unit/saved-searches-domain.test.ts`, `tests/integration/saved-searches.test.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-01` Job Marketplace, Detail, Saved Searches & Mobile Apply | `F-117` | Mobile-First Job Application | P5 / Ph8 | F-04, F-33 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-02` Application Drafts, Feedback & Referrals | `F-36` | Application Draft Autosave | P7 / Ph1 | F-04 | `VERIFIED` | VERIFIED durable draft autosave & apply queue (`T-097`, `GAP-268`); client arrival-order residual `GAP-267` open. (Code: `apps/api/src/application-draft-routes.ts`, `apps/api/src/storage/application-draft-store.ts`, `packages/domain/src/application-drafts.ts`; Tests: `tests/unit/application-drafts-domain.test.ts`, `tests/integration/application-drafts.test.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-02` Application Drafts, Feedback & Referrals | `F-122` | Application Feedback Loop | P9 / Ph3 | F-06, F-04 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; in-memory; `CF-36` anonymous insights `k>=10`). (Code: `apps/api/src/application-feedback-routes.ts`, `packages/domain/src/application-feedback.ts`; Tests: `tests/unit/application-feedback-domain.test.ts`, `tests/integration/application-feedback.test.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-02` Application Drafts, Feedback & Referrals | `F-142` | Referral Request System | P8 / Ph4 | F-09, F-04 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/referral-routes.ts`, `packages/domain/src/referral-requests.ts`; Tests: `tests/unit/referral-requests-domain.test.ts`, `tests/integration/referral-requests.test.ts`) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-03` Freelance & Apprenticeship Marketplaces | `F-130` | Freelance Marketplace | P3 / Ph7 | F-04, F-100, F-124 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-03` Freelance & Apprenticeship Marketplaces | `F-131` | Apprenticeship Matching | P3 / Ph6 | F-04, F-40 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-04` Post Job Studio, Templates & Org Pages | `F-05` | Post Job Studio | P8 / Ph2 | F-04 | `VERIFIED` | VERIFIED in `05ef130b` (job creation, publish, experience bands `T-028`). (Code: `apps/api/src/server.ts`, `apps/api/src/organization-routes.ts`, `packages/domain/src/jobs.ts`; Tests: `tests/integration/jobs-applications.test.ts`, `tests/e2e/core-loop.spec.ts`) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-04` Post Job Studio, Templates & Org Pages | `F-37` | Job Templates | P6 / Ph2 | F-05 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; in-memory; no web UI). (Code: `apps/api/src/job-template-routes.ts`, `packages/domain/src/job-templates.ts`; Tests: `tests/unit/job-templates-domain.test.ts`, `tests/integration/job-templates.test.ts`) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-04` Post Job Studio, Templates & Org Pages | `F-56` | Organization & Institution Pages | P5 / Ph8 | F-12, F-40 | `VERIFIED` | VERIFIED org CRUD/memberships (`organization-routes.ts`); reputation/pages parked under `FEATURE_REPUTATION` (`GAP-221` admin-only org creation). (Code: `apps/api/src/organization-routes.ts`, `apps/api/src/employer-reputation-routes.ts`, `packages/domain/src/employer-reputation.ts`; Tests: `tests/integration/org-roles.test.ts`, `tests/pg/org-roles.test.ts`) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-05` ATS Pipeline, Hiring Manager Portal & Outreach | `F-06` | ATS / Candidate Pipeline | P9 / Ph2–3 | F-04, F-05 | `VERIFIED` | VERIFIED core ATS pipeline + candidate offer accept/decline (`ADR-036`, `GAP-050`). (Code: `apps/api/src/server.ts`, `apps/api/src/organization-routes.ts`, `packages/domain/src/applications.ts`; Tests: `tests/integration/jobs-applications.test.ts`, `tests/integration/offer-and-auth-audit.test.ts`) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-05` ATS Pipeline, Hiring Manager Portal & Outreach | `F-59` | Outreach Credits (TalentMail) | P5 / Ph8 | F-10 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-05` ATS Pipeline, Hiring Manager Portal & Outreach | `F-102` | Hiring Manager Portal | P8 / Ph3 | F-06, F-88 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked; `GAP-055` `hiring_manager` falls through to recruiter UI). (Code: `apps/api/src/interview-routes.ts`, `packages/domain/src/technical-interview.ts`, `packages/domain/src/org-roles.ts`; Tests: `tests/integration/technical-interview.test.ts`, `tests/e2e/technical-interview.spec.ts`) |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-05` ATS Pipeline, Hiring Manager Portal & Outreach | `F-113` | Recruiter Outreach Analytics | P6 / Ph8 | F-59, F-06 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-06` Recruiter Search, Talent Pools & Behavioral Discovery | `F-92` | Advanced Recruiter Search | P9 / Ph3 | F-12, F-34, F-08, F-96 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; `GAP-051` no recruiter sourcing UI). (Code: `apps/api/src/talent-pool-routes.ts`, `packages/domain/src/talent-pool-intelligence.ts`; Tests: `tests/unit/talent-pool-intelligence-domain.test.ts`, `tests/integration/talent-pool-intelligence.test.ts`) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-06` Recruiter Search, Talent Pools & Behavioral Discovery | `F-158` | Talent Pool Intelligence & Analytics | P6 / Ph3 | F-92, F-84, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; `GAP-229`/`GAP-245` fixed). (Code: `apps/api/src/talent-pool-routes.ts`, `packages/domain/src/talent-pool-intelligence.ts`; Tests: `tests/unit/talent-pool-intelligence-domain.test.ts`, `tests/integration/talent-pool-intelligence.test.ts`) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-06` Recruiter Search, Talent Pools & Behavioral Discovery | `F-159` | Behavioral Talent Discovery | P6 / Ph4 | F-123, F-84, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_BEHAVIORAL_SCORING` parked in `parked.ts`; in-memory). (Code: `apps/api/src/behavioral-discovery-routes.ts`, `packages/domain/src/behavioral-talent-discovery.ts`; Tests: `tests/unit/behavioral-talent-discovery-domain.test.ts`, `tests/integration/behavioral-talent-discovery.test.ts`) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-103` | Candidate Comparison & Rubric | P6 / Ph3 | F-06, F-92 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-104` | Pre-Hire Assessment Customization | P7 / Ph3 | F-06, F-08, F-88 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-119` | Diversity & Inclusion Analytics | P4 / Ph8 | F-06 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-165` | Diversity, Equity & Inclusion Data System | P3 / Ph8 | F-119 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-167` | Candidate Comparison & Rubric (Enhanced) | P5 / Ph3 | F-88, F-103 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D6: Networking, Community & Engagement

- **Canonical Status:** `VERIFIED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Durable professional connections (`F-09`) plus parked API modules for warm intros (`F-121`), alumni (`F-125`), gamification (`F-22`, `F-23`), and multi-context reputation (`F-144`, `F-146`, `F-148`, `F-149`, `F-150`) `VERIFIED` in `05ef130b`; social feed (`F-53`), publishing (`F-54`), recommendations (`F-58`), newsletters (`F-79`), and community events (`F-55`, `F-57`, `F-133`, `F-139`, `F-140`) remain `DOCUMENTED`.
- **Journeys (`J-*`):** `J-05`, `J-08`, `J-12`, `J-22`, `J-23`, `J-24`
- **Workflows (`WF-*` / `WIT-*`):** `WF-11` (`WIT-011`), `WF-34`, `WF-35`, `WF-38`, `WF-49`, `WF-50`, `WF-59`, `WF-60`, `WF-62`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-25`, `BR-053`, `BR-060`, `BR-116`..`BR-127`, `BR-131`, `BR-132`, `BR-152`, `BR-153`, `BR-164`..`BR-168`, `BR-194`..`BR-196`, `BR-202`, `BR-209`..`BR-216`, `BR-241`..`BR-248`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/NetworkPage.tsx`, `apps/api/src/{connection-routes,warm-intro-routes,alumni-routes,gamification-routes,reputation-routes,activity-routes,instructor-reputation-routes,employer-reputation-routes,endorsement-routes}.ts`, `apps/api/src/storage/connection-store.ts`, `packages/domain/src/{networking,warm-introductions,alumni-networks,gamification,reputation-engine,activity-contributions,instructor-reputation,employer-reputation,peer-credibility}.ts`
- **Database Tables (`supabase/migrations/`):** `connections`, `warm_introduction_preferences`, `warm_introduction_requests`, `alumni_affiliations`, `alumni_groups`, `alumni_group_members`, `alumni_mentorship`, `xp_transactions`, `user_gamification_profiles`, `gamification_badges`, `user_badges`, `reputation_scores`, `reputation_signals`, `reputation_history`, `reputation_recovery_plans`, `activity_events`, `contribution_scores`, `instructor_reputation_breakdown`, `instructor_endorsements`, `employer_reputation_breakdown`, `employer_reviews`, `skill_endorsements`, `endorsement_weights`
- **Test Evidence (`05ef130b`):** `tests/integration/networking.test.ts`, `tests/integration/connection-block-list.test.ts`, `tests/integration/peer-credibility.test.ts`, `tests/integration/gamification.test.ts`, `tests/e2e/network-page.spec.ts`, `tests/e2e/reputation-engine.spec.ts`, `tests/e2e/warm-introductions.spec.ts`

```mermaid
flowchart LR
  D6["D6: Networking, Community & Engagement"]
  D6 --> SD_D6_01["SD-D6-01: Professional Networking & Recommendations"]
  SD_D6_01 --> CAP_D6_01["CAP-D6-01: Connections, Nudges, Warm Intros & Expert Network"]
  CAP_D6_01 --> F_09["F-09: Professional Networking [VERIFIED]"]
  CAP_D6_01 --> F_30["F-30: Networking Stale-Request Nudges [DOCUMENTED]"]
  CAP_D6_01 --> F_108["F-108: Expert Network Matching [DOCUMENTED]"]
  CAP_D6_01 --> F_121["F-121: Warm Introduction Paths [VERIFIED]"]
  CAP_D6_01 --> F_170["F-170: Expert Network (Enhanced) [DOCUMENTED]"]
  SD_D6_01 --> CAP_D6_02["CAP-D6-02: Social Feed, Publishing, Newsletters & Recommendations"]
  CAP_D6_02 --> F_53["F-53: Professional Social Graph & Feed [DOCUMENTED]"]
  CAP_D6_02 --> F_54["F-54: Content Publishing [DOCUMENTED]"]
  CAP_D6_02 --> F_58["F-58: Written Recommendations [DOCUMENTED]"]
  CAP_D6_02 --> F_79["F-79: Articles & Newsletters [DOCUMENTED]"]
  SD_D6_01 --> CAP_D6_03["CAP-D6-03: Peer Mentorship & Alumni Networks"]
  CAP_D6_03 --> F_90["F-90: Peer Mentorship & Advisor Network [DOCUMENTED]"]
  CAP_D6_03 --> F_125["F-125: Alumni Networks [VERIFIED]"]
  D6 --> SD_D6_02["SD-D6-02: Communities, Events & Civic Engagement"]
  SD_D6_02 --> CAP_D6_04["CAP-D6-04: Groups, Events, Meetups, Affinity & Volunteering"]
  CAP_D6_04 --> F_55["F-55: Groups & Communities [DOCUMENTED]"]
  CAP_D6_04 --> F_57["F-57: Events & Webinars [DOCUMENTED]"]
  CAP_D6_04 --> F_133["F-133: Volunteer Matching [DOCUMENTED]"]
  CAP_D6_04 --> F_139["F-139: Local Communities & Meetups [DOCUMENTED]"]
  CAP_D6_04 --> F_140["F-140: Affinity Groups [DOCUMENTED]"]
  D6 --> SD_D6_03["SD-D6-03: Gamification & Multi-Context Reputation"]
  SD_D6_03 --> CAP_D6_05["CAP-D6-05: XP Ledger, Leaderboards & Badges"]
  CAP_D6_05 --> F_22["F-22: Gamification & XP Ledger [VERIFIED]"]
  CAP_D6_05 --> F_23["F-23: Leaderboard & Badges [VERIFIED]"]
  CAP_D6_05 --> F_101["F-101: Badge Marketplace & Recognition [DOCUMENTED]"]
  SD_D6_03 --> CAP_D6_06["CAP-D6-06: Reputation Engine, Activity Scoring & Credibility Networks"]
  CAP_D6_06 --> F_144["F-144: Reputation Engine (multi-context) [VERIFIED]"]
  CAP_D6_06 --> F_146["F-146: Activity & Contribution Tracking [VERIFIED]"]
  CAP_D6_06 --> F_148["F-148: Instructor Reputation System [VERIFIED]"]
  CAP_D6_06 --> F_149["F-149: Employer Reputation & Brand System [VERIFIED]"]
  CAP_D6_06 --> F_150["F-150: Peer Credibility Networks [VERIFIED]"]
  CAP_D6_06 --> F_169["F-169: Community Contribution Scoring & Recognition [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-09` | Professional Networking | P8 / Ph2 | F-12 | `VERIFIED` | VERIFIED durable connections & block lists (`T-006`, `GAP-249`) in `05ef130b`. (Code: `apps/api/src/connection-routes.ts`, `apps/api/src/storage/connection-store.ts`, `packages/domain/src/networking.ts`; Tests: `tests/unit/networking-domain.test.ts`, `tests/integration/networking.test.ts`) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-30` | Networking Stale-Request Nudges | P6 / Ph2 | F-09 | `DOCUMENTED` | DOCUMENTED (UNVERIFIED): Test comment references `F-30`, but no stale-request nudge scheduler exists in `apps/`. (Tests: `tests/e2e/resumes-networking-portfolio.spec.ts`) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-108` | Expert Network Matching | P4 / Ph7 | F-09, F-12, F-10 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-121` | Warm Introduction Paths | P8 / Ph4 | F-09, F-12, F-56, F-125 | `VERIFIED` | VERIFIED API/domain (`FEATURE_HIRING_EXTRAS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/warm-intro-routes.ts`, `packages/domain/src/warm-introductions.ts`; Tests: `tests/unit/warm-introductions-domain.test.ts`, `tests/integration/warm-introductions.test.ts`) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-170` | Expert Network (Enhanced) | P4 / Ph7 | F-144, F-90 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-02` Social Feed, Publishing, Newsletters & Recommendations | `F-53` | Professional Social Graph & Feed | P5 / Ph8 | F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-02` Social Feed, Publishing, Newsletters & Recommendations | `F-54` | Content Publishing | P5 / Ph8 | F-12 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-02` Social Feed, Publishing, Newsletters & Recommendations | `F-58` | Written Recommendations | P6 / Ph8 | F-53 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-02` Social Feed, Publishing, Newsletters & Recommendations | `F-79` | Articles & Newsletters | P5 / Ph8 | F-54 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-03` Peer Mentorship & Alumni Networks | `F-90` | Peer Mentorship & Advisor Network | P5 / Ph4 | F-12, F-10, F-55 | `DOCUMENTED` | DOCUMENTED / Partial API: alumni mentorship request/respond endpoints exist in `alumni-routes.ts` (parked `FEATURE_COMMUNITY`, `J-08`); general peer mentorship & advisor network unbuilt. (Code: `apps/api/src/alumni-routes.ts`; Tests: `tests/integration/alumni-networks.test.ts`) |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-03` Peer Mentorship & Alumni Networks | `F-125` | Alumni Networks | P7 / Ph4 | F-12, F-09, F-40 | `VERIFIED` | VERIFIED API/domain (`FEATURE_COMMUNITY` parked in `parked.ts`; in-memory). (Code: `apps/api/src/alumni-routes.ts`, `packages/domain/src/alumni-networks.ts`; Tests: `tests/unit/alumni-networks-domain.test.ts`, `tests/integration/alumni-networks.test.ts`) |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-55` | Groups & Communities | P5 / Ph8 | F-53 | `DOCUMENTED` | DOCUMENTED / Partial API: institutional alumni groups exist in `alumni-routes.ts` (parked `FEATURE_COMMUNITY`); general communities unbuilt (`T-012`). (Code: `apps/api/src/alumni-routes.ts`; Tests: `tests/integration/alumni-networks.test.ts`) |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-57` | Events & Webinars | P5 / Ph8 | F-53 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-133` | Volunteer Matching | P2 / Ph7 | F-26, F-100 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-139` | Local Communities & Meetups | P3 / Ph7 | F-09, F-55, F-57 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-140` | Affinity Groups | P3 / Ph7 | F-55, F-09 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-05` XP Ledger, Leaderboards & Badges | `F-22` | Gamification & XP Ledger | P8 / Ph1 | F-07, F-08 | `VERIFIED` | VERIFIED API/domain (`FEATURE_GAMIFICATION` parked in `parked.ts`; in-memory; server-issued XP `T-080`). (Code: `apps/api/src/gamification-routes.ts`, `packages/domain/src/gamification.ts`; Tests: `tests/unit/gamification-domain.test.ts`, `tests/unit/xp-awarder.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-05` XP Ledger, Leaderboards & Badges | `F-23` | Leaderboard & Badges | P7 / Ph2 | F-22 | `VERIFIED` | VERIFIED API/domain (`FEATURE_GAMIFICATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/gamification-routes.ts`, `packages/domain/src/gamification.ts`; Tests: `tests/unit/gamification-domain.test.ts`, `tests/integration/gamification.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-05` XP Ledger, Leaderboards & Badges | `F-101` | Badge Marketplace & Recognition | P4 / Ph8 | F-23, F-26 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-144` | Reputation Engine (multi-context) | P9 / Ph2 | F-96, F-58, F-72 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/reputation-routes.ts`, `packages/domain/src/reputation-engine.ts`; Tests: `tests/unit/reputation-engine-domain.test.ts`, `tests/integration/reputation-visibility.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-146` | Activity & Contribution Tracking | P7 / Ph3 | F-123, F-84, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/activity-routes.ts`, `packages/domain/src/activity-contributions.ts`; Tests: `tests/unit/activity-contributions-domain.test.ts`, `tests/integration/activity-contributions.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-148` | Instructor Reputation System | P8 / Ph7 | F-72, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/instructor-reputation-routes.ts`, `packages/domain/src/instructor-reputation.ts`; Tests: `tests/unit/instructor-reputation-domain.test.ts`, `tests/integration/instructor-reputation.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-149` | Employer Reputation & Brand System | P7 / Ph8 | F-75, F-56, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/employer-reputation-routes.ts`, `packages/domain/src/employer-reputation.ts`; Tests: `tests/unit/employer-reputation-domain.test.ts`, `tests/integration/employer-reputation.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-150` | Peer Credibility Networks | P7 / Ph8 | F-110, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_COMMUNITY` parked in `parked.ts`; in-memory). (Code: `apps/api/src/endorsement-routes.ts`, `packages/domain/src/peer-credibility.ts`; Tests: `tests/unit/peer-credibility-domain.test.ts`, `tests/integration/peer-credibility.test.ts`) |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-169` | Community Contribution Scoring & Recognition | P5 / Ph7 | F-55, F-144 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D7: Communication & Notifications

- **Canonical Status:** `VERIFIED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Durable 1:1 direct messaging (`F-10`) and in-app notification center + preferences (`F-14`) are `VERIFIED` in `05ef130b`. Scheduled digests (`F-29`) and video interview rooms (`F-33`) remain `DOCUMENTED` (worker delivers transactional verification/reference/reset emails only, `T-001` Brevo owner-gated); `F-38` (Legacy Chat) is `PROPOSED` (deprecated).
- **Journeys (`J-*`):** `J-02`, `J-03`, `J-05`
- **Workflows (`WF-*` / `WIT-*`):** `WF-10` (`WIT-010`)
- **Business Rules (`BR-*` / `MIG-*`):** `BR-31`, `BR-045`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{MessagesPage,ConversationPage,NotificationsPage}.tsx`, `apps/api/src/{server,notification-routes}.ts`, `apps/worker/src/email/{service,brevo,templates,config}.ts`, `packages/domain/src/{messaging,notifications}.ts`
- **Database Tables (`supabase/migrations/`):** `message_threads`, `thread_participants`, `messages`, `notifications`, `notification_preferences`, `background_jobs`
- **Test Evidence (`05ef130b`):** `tests/unit/messaging-domain.test.ts`, `tests/unit/notifications-domain.test.ts`, `tests/integration/messaging.test.ts`, `tests/integration/notifications.test.ts`, `tests/e2e/messaging.spec.ts`, `tests/e2e/notifications.spec.ts`

```mermaid
flowchart LR
  D7["D7: Communication & Notifications"]
  D7 --> SD_D7_01["SD-D7-01: Messaging & Synchronous Communication"]
  SD_D7_01 --> CAP_D7_01["CAP-D7-01: Direct Messaging, Video Rooms & Legacy Chat"]
  CAP_D7_01 --> F_10["F-10: Direct Messaging [VERIFIED]"]
  CAP_D7_01 --> F_33["F-33: Video Interview Rooms [DOCUMENTED]"]
  CAP_D7_01 --> F_38["F-38: Legacy Chat Service (DEPRECATED) [PROPOSED]"]
  D7 --> SD_D7_02["SD-D7-02: Notifications & Digests"]
  SD_D7_02 --> CAP_D7_02["CAP-D7-02: Notification Center & Scheduled Digests"]
  CAP_D7_02 --> F_14["F-14: Notification Center [VERIFIED]"]
  CAP_D7_02 --> F_29["F-29: Scheduled Notification Digest [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D7-01` Messaging & Synchronous Communication | `CAP-D7-01` Direct Messaging, Video Rooms & Legacy Chat | `F-10` | Direct Messaging | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED durable 1:1 messaging in `05ef130b`. (Code: `apps/api/src/server.ts`, `packages/domain/src/messaging.ts`, `apps/web/src/pages/MessagesPage.tsx`; Tests: `tests/unit/messaging-domain.test.ts`, `tests/integration/messaging.test.ts`) |
| `SD-D7-01` Messaging & Synchronous Communication | `CAP-D7-01` Direct Messaging, Video Rooms & Legacy Chat | `F-33` | Video Interview Rooms | P8 / Ph3 | F-10 | `DOCUMENTED` | DOCUMENTED / Partial API: interview join/consent/end endpoints exist (`FEATURE_HIRING_EXTRAS`), no WebRTC video room server or UI. (Code: `apps/api/src/interview-routes.ts`; Tests: `tests/integration/technical-interview.test.ts`) |
| `SD-D7-01` Messaging & Synchronous Communication | `CAP-D7-01` Direct Messaging, Video Rooms & Legacy Chat | `F-38` | Legacy Chat Service (DEPRECATED) | P0 / – | – | `PROPOSED` | PROPOSED (DEPRECATED in `FEATURE_REGISTRY.md`; Priority 0). (`UNVERIFIED` / No code or test path) |
| `SD-D7-02` Notifications & Digests | `CAP-D7-02` Notification Center & Scheduled Digests | `F-14` | Notification Center | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED durable in-app notifications & preferences in `05ef130b`. (Code: `apps/api/src/notification-routes.ts`, `packages/domain/src/notifications.ts`, `apps/web/src/pages/NotificationsPage.tsx`; Tests: `tests/unit/notifications-domain.test.ts`, `tests/integration/notifications.test.ts`) |
| `SD-D7-02` Notifications & Digests | `CAP-D7-02` Notification Center & Scheduled Digests | `F-29` | Scheduled Notification Digest | P7 / Ph2 | F-14 | `DOCUMENTED` | DOCUMENTED (UNVERIFIED): Worker delivers transactional email (verification/reference/reset), not scheduled notification digests. (Code: `apps/worker/src/email/service.ts`) |

---

## D8: AI & Intelligence

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** AI gateway (`F-11`), salary intelligence (`F-86`), market/skill forecasting (`F-97`, `F-151`), and employer insights (`F-75`). `CONFLICTED` on `F-86` (`BR-180` k=3 override vs `ADR-028` k>=10 distinct people, `GAP-252`); `F-11` (`FEATURE_AI_ASSISTANT`) and `F-86`/`F-97`/`F-151` (`FEATURE_MARKET_INSIGHTS`) APIs are parked and `VERIFIED` in `05ef130b`, while `F-63` is `PROPOSED` (not recommended) and `F-44`, `F-99`, `F-145`, `F-154`, `F-166`, `F-168` remain `DOCUMENTED`.
- **Journeys (`J-*`):** `J-06`, `J-22`, `J-26`
- **Workflows (`WF-*` / `WIT-*`):** `WF-07` (`WIT-007`), `WF-36`, `WF-37`, `WF-44`, `WF-61`
- **Business Rules (`BR-*` / `MIG-*`):** `BR-33`, `BR-065`, `BR-066`, `BR-135`..`BR-137`, `BR-177`..`BR-188`, `BR-207`, `BR-208`
- **Implementation (`apps/*`, `packages/*`):** `apps/api/src/{ai-routes,salary-routes,skill-forecast-routes,employer-reputation-routes}.ts`, `apps/api/src/storage/salary-store.ts`, `packages/domain/src/{ai-gateway,salary-intelligence,skill-forecasting,employer-reputation}.ts`
- **Database Tables (`supabase/migrations/`):** `ai_conversations`, `ai_messages`, `ai_usage_meters`, `salary_reports`, `salary_aggregates`, `skill_market_signals`, `skill_forecasts`
- **Test Evidence (`05ef130b`):** `tests/integration/ai-gateway.test.ts`, `tests/integration/salary-intelligence.test.ts`, `tests/pg/salaries.test.ts`, `tests/e2e/salary-intelligence.spec.ts`, `tests/e2e/skill-forecasting.spec.ts`

```mermaid
flowchart LR
  D8["D8: AI & Intelligence"]
  D8 --> SD_D8_01["SD-D8-01: AI Career Assistants & Media Enrichment"]
  SD_D8_01 --> CAP_D8_01["CAP-D8-01: AI Career Assistant, Coach & Media Enrichment"]
  CAP_D8_01 --> F_11["F-11: AI Career Assistant (Basic) [VERIFIED]"]
  CAP_D8_01 --> F_44["F-44: AI Media Enrichment [DOCUMENTED]"]
  CAP_D8_01 --> F_99["F-99: AI Career Coach (Enhanced) [DOCUMENTED]"]
  D8 --> SD_D8_02["SD-D8-02: Matching & Recommendation Core"]
  SD_D8_02 --> CAP_D8_02["CAP-D8-02: Recommendation Engine Core"]
  CAP_D8_02 --> F_145["F-145: Recommendation Engine Core [DOCUMENTED]"]
  D8 --> SD_D8_03["SD-D8-03: Compensation, Market & Employer Intelligence"]
  SD_D8_03 --> CAP_D8_03["CAP-D8-03: Salary, Equity & Compensation Intelligence"]
  CAP_D8_03 --> F_86["F-86: Salary Intelligence [CONFLICTED]"]
  CAP_D8_03 --> F_98["F-98: Employer Equity & Compensation Intelligence [DOCUMENTED]"]
  CAP_D8_03 --> F_172["F-172: Advanced Compensation Intelligence [DOCUMENTED]"]
  SD_D8_03 --> CAP_D8_04["CAP-D8-04: Market Analytics, Skill Forecasting & Employer Insights"]
  CAP_D8_04 --> F_75["F-75: Employer Insights [VERIFIED]"]
  CAP_D8_04 --> F_97["F-97: Real-Time Job Market Analytics [VERIFIED]"]
  CAP_D8_04 --> F_127["F-127: Company Culture Assessment [DOCUMENTED]"]
  CAP_D8_04 --> F_151["F-151: Skill Supply/Demand Forecasting [VERIFIED]"]
  CAP_D8_04 --> F_171["F-171: Employer Brand Management System [DOCUMENTED]"]
  SD_D8_03 --> CAP_D8_05["CAP-D8-05: Predictive Modeling, Benchmarking & BD Graph"]
  CAP_D8_05 --> F_63["F-63: Business-Development Graph (NOT RECOMMENDED) [PROPOSED]"]
  CAP_D8_05 --> F_154["F-154: Interview Prediction & Benchmarking [DOCUMENTED]"]
  CAP_D8_05 --> F_166["F-166: Interview Performance Benchmarking [DOCUMENTED]"]
  CAP_D8_05 --> F_168["F-168: Hiring Prediction & Success Modeling [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D8-01` AI Career Assistants & Media Enrichment | `CAP-D8-01` AI Career Assistant, Coach & Media Enrichment | `F-11` | AI Career Assistant (Basic) | P8 / Ph1/Ph4 | F-12 | `VERIFIED` | VERIFIED API/domain (`FEATURE_AI_ASSISTANT` parked in `parked.ts`; `GET /ai/usage` ephemeral; no web UI). (Code: `apps/api/src/ai-routes.ts`, `packages/domain/src/ai-gateway.ts`; Tests: `tests/unit/ai-gateway-domain.test.ts`, `tests/integration/ai-gateway.test.ts`) |
| `SD-D8-01` AI Career Assistants & Media Enrichment | `CAP-D8-01` AI Career Assistant, Coach & Media Enrichment | `F-44` | AI Media Enrichment | P6 / Ph4 | F-42, F-11 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-01` AI Career Assistants & Media Enrichment | `CAP-D8-01` AI Career Assistant, Coach & Media Enrichment | `F-99` | AI Career Coach (Enhanced) | P7 / Ph4 | F-12, F-84, F-91, F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-02` Matching & Recommendation Core | `CAP-D8-02` Recommendation Engine Core | `F-145` | Recommendation Engine Core | P8 / Ph2–3 | F-84, F-144 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-03` Salary, Equity & Compensation Intelligence | `F-86` | Salary Intelligence | P9 / Ph3 | F-04, F-06, F-56 | `CONFLICTED` | CONFLICTED (`BR-180` k=3 company override vs `ADR-028` k>=10 distinct people, `GAP-252`; `FEATURE_MARKET_INSIGHTS` parked while PG `salary-store.ts` verified in `05ef130b`). (Code: `apps/api/src/salary-routes.ts`, `apps/api/src/storage/salary-store.ts`, `packages/domain/src/salary-intelligence.ts`; Tests: `tests/unit/salary-intelligence-domain.test.ts`, `tests/integration/salary-intelligence.test.ts`) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-03` Salary, Equity & Compensation Intelligence | `F-98` | Employer Equity & Compensation Intelligence | P7 / Ph3 | F-56, F-86 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-03` Salary, Equity & Compensation Intelligence | `F-172` | Advanced Compensation Intelligence | P4 / Ph8 | F-86, F-98, F-109 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-75` | Employer Insights | P7 / Ph9 | F-12, F-56 | `VERIFIED` | VERIFIED API/domain (`FEATURE_REPUTATION` parked in `parked.ts`; in-memory). (Code: `apps/api/src/employer-reputation-routes.ts`, `packages/domain/src/employer-reputation.ts`; Tests: `tests/unit/employer-reputation-domain.test.ts`, `tests/integration/employer-reputation.test.ts`) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-97` | Real-Time Job Market Analytics | P5 / Ph4 | F-04, F-06 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/skill-forecast-routes.ts`, `packages/domain/src/skill-forecasting.ts`; Tests: `tests/unit/skill-forecasting-domain.test.ts`, `tests/integration/skill-forecasting.test.ts`) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-127` | Company Culture Assessment | P4 / Ph5 | F-56, F-75 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-151` | Skill Supply/Demand Forecasting | P7 / Ph4 | F-84, F-86, F-97 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/skill-forecast-routes.ts`, `packages/domain/src/skill-forecasting.ts`; Tests: `tests/unit/skill-forecasting-domain.test.ts`, `tests/integration/skill-forecasting.test.ts`) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-171` | Employer Brand Management System | P3 / Ph8 | F-56, F-75, F-149 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-05` Predictive Modeling, Benchmarking & BD Graph | `F-63` | Business-Development Graph (NOT RECOMMENDED) | P0 / Ph10+ | – | `PROPOSED` | PROPOSED (NOT RECOMMENDED in `FEATURE_REGISTRY.md`; Priority 0). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-05` Predictive Modeling, Benchmarking & BD Graph | `F-154` | Interview Prediction & Benchmarking | P6 / Ph4 | F-88, F-102, F-105 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-05` Predictive Modeling, Benchmarking & BD Graph | `F-166` | Interview Performance Benchmarking | P5 / Ph4 | F-88, F-102 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-05` Predictive Modeling, Benchmarking & BD Graph | `F-168` | Hiring Prediction & Success Modeling | P3 / Ph5 | F-88, F-105 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D9: Institutions & B2B2C

- **Canonical Status:** `DOCUMENTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** Institutional managed learning (`F-40`), seat procurement (`F-41`), graduation flywheel (`F-43`), analytics (`F-46`), faculty dashboard (`F-47`), institutional marketplace (`F-50`), and enterprise mobility (`F-161`). Overall `DOCUMENTED` / unbuilt (`GAP-055` `institution_admin` falls through to candidate UI); only `alumni-routes.ts` affiliations (`FEATURE_COMMUNITY`) exist as partial API routes.
- **Journeys (`J-*`):** `J-09`, `J-12`, `J-13`, `J-14`, `J-15`, `J-16`
- **Workflows (`WF-*` / `WIT-*`):** `WF-16` (`WIT-016`)..`WF-23` (`WIT-023`)
- **Business Rules (`BR-*` / `MIG-*`):** `BR-072`..`BR-082`
- **Implementation (`apps/*`, `packages/*`):** `apps/api/src/alumni-routes.ts` (partial affiliation endpoints only); `packages/domain/src/alumni-networks.ts`
- **Database Tables (`supabase/migrations/`):** `alumni_affiliations` (no cohort, seat-pool, procurement, or faculty tables exist)
- **Test Evidence (`05ef130b`):** `tests/integration/alumni-networks.test.ts` (alumni affiliation subset only); institutional flows `UNVERIFIED`

```mermaid
flowchart LR
  D9["D9: Institutions & B2B2C"]
  D9 --> SD_D9_01["SD-D9-01: Institutional Learning & Campus Delivery"]
  SD_D9_01 --> CAP_D9_01["CAP-D9-01: Managed Learning, Faculty Dashboard & Course Marketplace"]
  CAP_D9_01 --> F_40["F-40: Institutional Managed Learning [DOCUMENTED]"]
  CAP_D9_01 --> F_47["F-47: Faculty Dashboard [DOCUMENTED]"]
  CAP_D9_01 --> F_50["F-50: Institutional Course Marketplace [DOCUMENTED]"]
  SD_D9_01 --> CAP_D9_02["CAP-D9-02: Institutional Procurement, Analytics & B2B2C Graduation"]
  CAP_D9_02 --> F_41["F-41: Procurement & Seat Licensing [DOCUMENTED]"]
  CAP_D9_02 --> F_43["F-43: B2B2C Graduation Flywheel [DOCUMENTED]"]
  CAP_D9_02 --> F_46["F-46: Institutional Analytics [DOCUMENTED]"]
  D9 --> SD_D9_02["SD-D9-02: Enterprise Mobility & Succession"]
  SD_D9_02 --> CAP_D9_03["CAP-D9-03: Internal Mobility & Succession Platform"]
  CAP_D9_03 --> F_161["F-161: Internal Mobility & Succession Platform [DOCUMENTED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-01` Managed Learning, Faculty Dashboard & Course Marketplace | `F-40` | Institutional Managed Learning | P8 / Ph3 | F-01, F-07 | `DOCUMENTED` | DOCUMENTED (Partial alumni API parked under `FEATURE_COMMUNITY`; cohort/seat institutional LMS not built per `JOURNEY_REGISTRY.md` `J-09`). (Code: `apps/api/src/alumni-routes.ts`, `packages/domain/src/alumni-networks.ts`; Tests: `tests/unit/alumni-networks-domain.test.ts`, `tests/integration/alumni-networks.test.ts`) |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-01` Managed Learning, Faculty Dashboard & Course Marketplace | `F-47` | Faculty Dashboard | P6 / Ph3 | F-40 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-01` Managed Learning, Faculty Dashboard & Course Marketplace | `F-50` | Institutional Course Marketplace | P6 / Ph3 | F-40, F-42 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-02` Institutional Procurement, Analytics & B2B2C Graduation | `F-41` | Procurement & Seat Licensing | P6 / Ph6 | F-40, F-16 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-02` Institutional Procurement, Analytics & B2B2C Graduation | `F-43` | B2B2C Graduation Flywheel | P6 / Ph3 | F-40 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-02` Institutional Procurement, Analytics & B2B2C Graduation | `F-46` | Institutional Analytics | P6 / Ph3 | F-40 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D9-02` Enterprise Mobility & Succession | `CAP-D9-03` Internal Mobility & Succession Platform | `F-161` | Internal Mobility & Succession Platform | P3 / Ph6–7 | F-84, F-91, F-132 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |

---

## D10: Platform, Search, Media, Governance & Monetization

- **Canonical Status:** `CONFLICTED`
- **Domain Visual Map:** Inline Mermaid v11 map below (`.md`-only directive)
- **Summary:** App shell (`F-02`, `F-03`, `F-20`, `F-21`), unified search (`F-34`, `F-147`), admin & moderation (`F-17`, `F-24`, `F-35`), analytics (`F-19`, `F-31`, `F-114`, `F-153`, `F-160`), and Stripe billing (`F-16`). `CONFLICTED` on `F-24` (`GAP-271` `BR-154` 7d SLA vs 14d appeal window); core shell/search/admin/billing are `VERIFIED` in `05ef130b` (`BILLING_MODE=disabled` default `T-014`); extension (`F-18`, `F-27`, `F-28`), OS shell (`F-48`, `F-49`), media engine (`F-42`, `F-51`), and LinkedIn migration (`F-64`, `F-65`) remain `DOCUMENTED`, while `F-39`/`F-61`/`F-62` are `PROPOSED`.
- **Journeys (`J-*`):** `J-07`, `J-11`, `J-14`, `J-17`, `J-18`, `J-28`
- **Workflows (`WF-*` / `WIT-*`):** `WF-08` (`WIT-008`), `WF-09` (`WIT-009`), `WF-13` (`WIT-013`), `WF-19` (`WIT-019`)
- **Business Rules (`BR-*` / `MIG-*`):** `BR-06`..`BR-09`, `BR-27`..`BR-30`, `BR-32`, `BR-34`, `BR-055`, `BR-056`, `BR-059`, `BR-067`, `BR-068`, `BR-083`..`BR-090`, `BR-189`..`BR-193`, `BR-200`, `BR-201`, `BR-203`..`BR-206`, `MIG-01`..`MIG-08`
- **Implementation (`apps/*`, `packages/*`):** `apps/web/src/pages/{LandingPage,DashboardPage,AdminPage,CheckoutPage,ImportPage,NotFoundPage}.tsx`, `apps/web/src/components/{Layout,CommandPalette,RouteErrorBoundary}.tsx`, `apps/web/public/sw.js`, `apps/api/src/{server,billing-stripe,stripe-gateway,search-routes,analytics-routes,learning-impact-routes,talent-segmentation-routes,import-routes,file-routes}.ts`, `apps/api/src/storage/{core-store,admin-audit-store,feature-flag-store,billing-store,moderation-store,file-store}.ts`, `packages/{config,contracts,domain,observability,testing,ui}`
- **Database Tables (`supabase/migrations/`):** `audit_logs`, `admin_audit_logs`, `feature_flags`, `platform_config`, `search_history`, `moderation_reports`, `moderation_appeals`, `analytics_events`, `analytics_daily_kpis`, `learning_outcomes`, `learning_impact_metrics`, `candidate_segmentations`, `subscriptions`, `invoices`, `entitlements`, `billing_events`, `stripe_customers`, `worker_health`
- **Test Evidence (`05ef130b`):** `tests/unit/web-shell.test.ts`, `tests/unit/design-token-colors.test.ts`, `tests/unit/durability-classification.test.ts`, `tests/security/csrf-route-sweep.test.ts`, `tests/pg/billing.test.ts`, `tests/pg/admin-audit.test.ts`, `tests/pg/feature-flags.test.ts`, `tests/e2e/accessibility-axe.spec.ts`, `tests/e2e/route-smoke.spec.ts`, `tests/e2e/checkout-idempotency.spec.ts`

```mermaid
flowchart LR
  D10["D10: Platform, Search, Media, Governance & Monetization"]
  D10 --> SD_D10_01["SD-D10-01: Application Shell, Edge & Workbench"]
  SD_D10_01 --> CAP_D10_01["CAP-D10-01: Landing, Role-Adaptive Dashboard & Error Resilience"]
  CAP_D10_01 --> F_02["F-02: Landing Page [VERIFIED]"]
  CAP_D10_01 --> F_03["F-03: Dashboard (Role-Adaptive) [VERIFIED]"]
  CAP_D10_01 --> F_21["F-21: Error Recovery & Resilience [VERIFIED]"]
  SD_D10_01 --> CAP_D10_02["CAP-D10-02: Command Search, OS Shell & Automation"]
  CAP_D10_02 --> F_20["F-20: Command Search (⌘K) [VERIFIED]"]
  CAP_D10_02 --> F_48["F-48: OS Shell & Workbench [DOCUMENTED]"]
  CAP_D10_02 --> F_49["F-49: Automation & Agents [DOCUMENTED]"]
  SD_D10_01 --> CAP_D10_03["CAP-D10-03: Chrome Extension & Edge Scanners"]
  CAP_D10_03 --> F_18["F-18: Chrome Extension Companion [DOCUMENTED]"]
  CAP_D10_03 --> F_27["F-27: Local Resume Match Preview [DOCUMENTED]"]
  CAP_D10_03 --> F_28["F-28: External Job Page Scanner [DOCUMENTED]"]
  D10 --> SD_D10_02["SD-D10-02: Search, Media, Migration & Platform APIs"]
  SD_D10_02 --> CAP_D10_04["CAP-D10-04: Multi-Entity & Unified Search"]
  CAP_D10_04 --> F_34["F-34: Multi-Entity Backend Search [VERIFIED]"]
  CAP_D10_04 --> F_147["F-147: Unified Search & Discovery [VERIFIED]"]
  SD_D10_02 --> CAP_D10_05["CAP-D10-05: Media Engine, Health & API Platform"]
  CAP_D10_05 --> F_39["F-39: Unified Backend Stub (DEPRECATED) [PROPOSED]"]
  CAP_D10_05 --> F_42["F-42: Provider-Agnostic Media Engine [DOCUMENTED]"]
  CAP_D10_05 --> F_51["F-51: Media Health Monitoring [DOCUMENTED]"]
  CAP_D10_05 --> F_120["F-120: API & Integration Platform [DOCUMENTED]"]
  SD_D10_02 --> CAP_D10_06["CAP-D10-06: LinkedIn Migration & Independence"]
  CAP_D10_06 --> F_64["F-64: LinkedIn Migration Engine [DOCUMENTED]"]
  CAP_D10_06 --> F_65["F-65: LinkedIn Decoupling & Independence [DOCUMENTED]"]
  D10 --> SD_D10_03["SD-D10-03: Governance, Trust & Safety, Analytics"]
  SD_D10_03 --> CAP_D10_07["CAP-D10-07: Admin Console, Feature Flags & Moderation"]
  CAP_D10_07 --> F_17["F-17: Admin Console [VERIFIED]"]
  CAP_D10_07 --> F_24["F-24: Trust, Safety & Moderation [CONFLICTED]"]
  CAP_D10_07 --> F_35["F-35: Feature Flag Console [VERIFIED]"]
  CAP_D10_07 --> F_83["F-83: Admin Platform Expansion [DOCUMENTED]"]
  SD_D10_03 --> CAP_D10_08["CAP-D10-08: Product, Learning, Post-Hire & Segmentation Analytics"]
  CAP_D10_08 --> F_19["F-19: Product Analytics [VERIFIED]"]
  CAP_D10_08 --> F_31["F-31: KPI Aggregation & Rollups [VERIFIED]"]
  CAP_D10_08 --> F_82["F-82: Student Learning Analytics [DOCUMENTED]"]
  CAP_D10_08 --> F_105["F-105: Post-Hire Analytics & ROI Tracking [DOCUMENTED]"]
  CAP_D10_08 --> F_114["F-114: Learning Impact Tracking [VERIFIED]"]
  CAP_D10_08 --> F_153["F-153: Learning Impact Dashboard (Enhanced) [VERIFIED]"]
  CAP_D10_08 --> F_160["F-160: Talent Segmentation & Classification [VERIFIED]"]
  D10 --> SD_D10_04["SD-D10-04: Monetization & Commercial Tiers"]
  SD_D10_04 --> CAP_D10_09["CAP-D10-09: Billing, Subscriptions, Candidate Tier & Sponsored Content"]
  CAP_D10_09 --> F_16["F-16: Billing & Subscriptions [VERIFIED]"]
  CAP_D10_09 --> F_61["F-61: Premium Candidate Tier (OD-34 gated) [PROPOSED]"]
  CAP_D10_09 --> F_62["F-62: Sponsored Content (NOT RECOMMENDED) [PROPOSED]"]
```

| Subdomain (`L2`) | Capability (`L3`) | Feature ID (`L4`) | Feature Name | P / Phase | Dependencies | Canonical Status | Evidence & Implementation Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-01` Landing, Role-Adaptive Dashboard & Error Resilience | `F-02` | Landing Page | P3 / Ph0 | – | `VERIFIED` | VERIFIED in `05ef130b` (`LandingPage.tsx`, `web-shell.test.ts`, `route-smoke.spec.ts`). (Code: `apps/web/src/pages/LandingPage.tsx`, `apps/web/src/components/LandingArt.tsx`; Tests: `tests/unit/web-shell.test.ts`, `tests/e2e/route-smoke.spec.ts`) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-01` Landing, Role-Adaptive Dashboard & Error Resilience | `F-03` | Dashboard (Role-Adaptive) | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED (Partial role adaptation: `institution_admin` & `hiring_manager` fall through per `GAP-055`). (Code: `apps/web/src/pages/DashboardPage.tsx`, `apps/web/src/components/Layout.tsx`; Tests: `tests/unit/web-shell.test.ts`, `tests/e2e/route-smoke.spec.ts`) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-01` Landing, Role-Adaptive Dashboard & Error Resilience | `F-21` | Error Recovery & Resilience | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED error boundary, 404/noindex (`T-064`), offline SW app shell (`T-009`), and retry UX (`GAP-282`/`GAP-283`) in `05ef130b`. (Code: `apps/web/src/components/RouteErrorBoundary.tsx`, `apps/web/src/pages/NotFoundPage.tsx`, `apps/web/public/sw.js`; Tests: `tests/unit/caddy-routing.test.ts`, `tests/e2e/not-found.spec.ts`) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-02` Command Search, OS Shell & Automation | `F-20` | Command Search (⌘K) | P7 / Ph2 | F-01 | `VERIFIED` | VERIFIED stateless `/api/v1/search/commands` + `CommandPalette.tsx` in `05ef130b`. (Code: `apps/api/src/search-routes.ts`, `apps/web/src/components/CommandPalette.tsx`; Tests: `tests/integration/search.test.ts`, `tests/e2e/unified-search.spec.ts`) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-02` Command Search, OS Shell & Automation | `F-48` | OS Shell & Workbench | P4 / Ph2+ | F-01, F-03 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-02` Command Search, OS Shell & Automation | `F-49` | Automation & Agents | P4 / Ph3+ | F-48 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-03` Chrome Extension & Edge Scanners | `F-18` | Chrome Extension Companion | P5 / Ph2 | F-01 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-03` Chrome Extension & Edge Scanners | `F-27` | Local Resume Match Preview | P6 / Ph2 | F-18 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-03` Chrome Extension & Edge Scanners | `F-28` | External Job Page Scanner | P6 / Ph2 | F-18 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-04` Multi-Entity & Unified Search | `F-34` | Multi-Entity Backend Search | P7 / Ph2 | F-04, F-07 | `VERIFIED` | VERIFIED stateless `/api/v1/search` & `/autocomplete`; search history parked behind `FEATURE_SEARCH_HISTORY`. (Code: `apps/api/src/search-routes.ts`, `packages/domain/src/search.ts`; Tests: `tests/unit/search-domain.test.ts`, `tests/integration/search.test.ts`) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-04` Multi-Entity & Unified Search | `F-147` | Unified Search & Discovery | P8 / Ph2 | F-84, F-145 | `VERIFIED` | VERIFIED stateless search across entities in `05ef130b` (`FEATURE_SEARCH_HISTORY` parked). (Code: `apps/api/src/search-routes.ts`, `packages/domain/src/search.ts`; Tests: `tests/unit/search-domain.test.ts`, `tests/integration/search.test.ts`) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-05` Media Engine, Health & API Platform | `F-39` | Unified Backend Stub (DEPRECATED) | P0 / – | – | `PROPOSED` | PROPOSED (DEPRECATED in `FEATURE_REGISTRY.md`; Priority 0). (`UNVERIFIED` / No code or test path) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-05` Media Engine, Health & API Platform | `F-42` | Provider-Agnostic Media Engine | P8 / Ph2 | F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-05` Media Engine, Health & API Platform | `F-51` | Media Health Monitoring | P6 / Ph4 | F-42 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-05` Media Engine, Health & API Platform | `F-120` | API & Integration Platform | P2 / Ph10 | F-01, F-34 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-06` LinkedIn Migration & Independence | `F-64` | LinkedIn Migration Engine | P5 / Ph1/2 | F-12 | `DOCUMENTED` | DOCUMENTED (`J-17` partial: JSON Resume & CSV v1 built in `T-027`; LinkedIn source/OAuth `T-030` PLANNED). (Code: `apps/api/src/import-routes.ts`, `packages/domain/src/imports.ts`, `apps/web/src/pages/ImportPage.tsx`; Tests: `tests/integration/imports.test.ts`, `tests/e2e/profile-import.spec.ts`) |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-06` LinkedIn Migration & Independence | `F-65` | LinkedIn Decoupling & Independence | P8 / Ph1/2 | F-64 | `DOCUMENTED` | DOCUMENTED (`T-027` establishes native ownership; LinkedIn decoupling v2 `T-030` PLANNED). (Code: `apps/api/src/import-routes.ts`, `packages/domain/src/imports.ts`; Tests: `tests/integration/imports.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-07` Admin Console, Feature Flags & Moderation | `F-17` | Admin Console | P10 / Ph0 | F-01 | `VERIFIED` | VERIFIED durable admin actions & atomic audit (`T-069`, `GAP-242`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/api/src/storage/admin-audit-store.ts`, `packages/domain/src/admin.ts`; Tests: `tests/unit/admin-domain.test.ts`, `tests/integration/admin.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-07` Admin Console, Feature Flags & Moderation | `F-24` | Trust, Safety & Moderation | P8 / Ph2 | F-01 | `CONFLICTED` | CONFLICTED (`GAP-271`: code cites `BR-154` 7-day SLA for a 14-day moderation appeal window). Durable reports/appeals (`00064`) verified in `05ef130b`; pending ban proposals in-memory. (Code: `apps/api/src/server.ts`, `apps/api/src/storage/moderation-store.ts`, `packages/domain/src/moderation.ts`; Tests: `tests/unit/moderation-domain.test.ts`, `tests/integration/moderation.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-07` Admin Console, Feature Flags & Moderation | `F-35` | Feature Flag Console | P6 / Ph2 | F-17 | `VERIFIED` | VERIFIED durable feature flags (`00051`) & atomic audit (`T-069`) in `05ef130b`. (Code: `apps/api/src/server.ts`, `apps/api/src/storage/feature-flag-store.ts`, `packages/domain/src/admin.ts`; Tests: `tests/unit/admin-domain.test.ts`, `tests/integration/admin.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-07` Admin Console, Feature Flags & Moderation | `F-83` | Admin Platform Expansion | P3 / Ph8 | F-17 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-19` | Product Analytics | P7 / Ph1 | F-01 | `VERIFIED` | VERIFIED API/domain (`FEATURE_PRODUCT_ANALYTICS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/analytics-routes.ts`, `packages/domain/src/analytics.ts`; Tests: `tests/unit/analytics-domain.test.ts`, `tests/integration/analytics.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-31` | KPI Aggregation & Rollups | P6 / Ph2 | F-19 | `VERIFIED` | VERIFIED API/domain (`FEATURE_PRODUCT_ANALYTICS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/analytics-routes.ts`, `packages/domain/src/analytics.ts`; Tests: `tests/unit/analytics-domain.test.ts`, `tests/integration/analytics.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-82` | Student Learning Analytics | P6 / Ph7 | F-07 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-105` | Post-Hire Analytics & ROI Tracking | P4 / Ph4 | F-102, F-93 | `DOCUMENTED` | DOCUMENTED (`UNVERIFIED`; no confirmed code or test in `apps/`/`tests/`, tracked under `T-012`). (`UNVERIFIED` / No code or test path) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-114` | Learning Impact Tracking | P9 / Ph4 | F-07, F-04, F-06 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/learning-impact-routes.ts`, `packages/domain/src/learning-impact.ts`; Tests: `tests/unit/learning-impact-domain.test.ts`, `tests/integration/learning-impact.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-153` | Learning Impact Dashboard (Enhanced) | P7 / Ph4 | F-114, F-85, F-86 | `VERIFIED` | VERIFIED API/domain (`FEATURE_MARKET_INSIGHTS` parked in `parked.ts`; in-memory). (Code: `apps/api/src/learning-impact-routes.ts`, `packages/domain/src/learning-impact.ts`; Tests: `tests/unit/learning-impact-domain.test.ts`, `tests/integration/learning-impact.test.ts`) |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-160` | Talent Segmentation & Classification | P5 / Ph4 | F-84, F-85, F-144 | `VERIFIED` | VERIFIED API/domain (`FEATURE_BEHAVIORAL_SCORING` parked in `parked.ts`; `GAP-243` `<k` fixed). (Code: `apps/api/src/talent-segmentation-routes.ts`, `packages/domain/src/talent-segmentation.ts`; Tests: `tests/unit/talent-segmentation-domain.test.ts`, `tests/integration/talent-segmentation.test.ts`) |
| `SD-D10-04` Monetization & Commercial Tiers | `CAP-D10-09` Billing, Subscriptions, Candidate Tier & Sponsored Content | `F-16` | Billing & Subscriptions | P7 / Ph5 | F-01 | `VERIFIED` | VERIFIED durable billing/Stripe routes & idempotency (`BILLING_MODE=disabled` free-only launch default `T-014`; paid-plan copy/return `GAP-062` open). (Code: `apps/api/src/billing-stripe.ts`, `apps/api/src/stripe-gateway.ts`, `apps/api/src/storage/billing-store.ts`; Tests: `tests/unit/billing-domain.test.ts`, `tests/integration/billing.test.ts`) |
| `SD-D10-04` Monetization & Commercial Tiers | `CAP-D10-09` Billing, Subscriptions, Candidate Tier & Sponsored Content | `F-61` | Premium Candidate Tier (OD-34 gated) | P4 / Ph10+ | F-60 | `PROPOSED` | PROPOSED (`OD-34` gated; no candidate premium billing code). (`UNVERIFIED` / No code or test path) |
| `SD-D10-04` Monetization & Commercial Tiers | `CAP-D10-09` Billing, Subscriptions, Candidate Tier & Sponsored Content | `F-62` | Sponsored Content (NOT RECOMMENDED) | P0 / Ph10+ | – | `PROPOSED` | PROPOSED (NOT RECOMMENDED in `FEATURE_REGISTRY.md`; Priority 0). (`UNVERIFIED` / No code or test path) |

