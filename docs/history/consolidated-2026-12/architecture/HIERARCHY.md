# TalentSphere — Complete 11-Level Architecture Hierarchy (`L0`–`L10`)

> **Frozen snapshot, maintained by hand.** Written from the mind-map data of 2026-12-17 to 2026-12-21; its counts and statuses are not current. For features use the [feature registry](../../../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22), for the system as built use [ARCHITECTURE](../../../ARCHITECTURE.md).

**Source basis:** [`../SSOT.md`](../../../SSOT.md) (v6.3), [`../ARCHITECTURE.md`](../../../ARCHITECTURE.md), [`../registries/FEATURE_REGISTRY.md`](../../../registries/FEATURE_REGISTRY.md), [`../registries/BUSINESS_RULE_REGISTRY.md`](../../../registries/BUSINESS_RULE_REGISTRY.md), [`../experience/JOURNEY_REGISTRY.md`](../../../experience/JOURNEY_REGISTRY.md), [`../governance/IDENTIFIER_CROSSWALK.md`](../../../governance/IDENTIFIER_CROSSWALK.md), `../mindmap/master/MASTER_PROJECT_GRAPH.json` (removed 2026-12-21), `../mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21).

---

## 1. 11-Level Hierarchy Model (`L0`–`L10`) & ID Namespace Rules

TalentSphere's architecture knowledge base organizes every product intent, specification, code artifact, and verification record into an **11-level (`L0`–`L10`) hierarchy**.

```mermaid
flowchart TB
  L0["L0 PROJECT: TS-PROJECT TalentSphere"]
  L1["L1 MAJOR_DOMAIN: D1..D10 (10 Domains)"]
  L2["L2 SUBDOMAIN: SD-D1-01..SD-D10-04 (30 Subdomains)"]
  L3["L3 CAPABILITY: CAP-D1-01..CAP-D10-09 (55 Capabilities)"]
  L4["L4 FEATURE: F-01..F-173 (173 Canonical Features)"]
  L5["L5 SUBFEATURE: SF-* (MPG FEAT 258 / MIN 480)"]
  L6["L6 MICRO_FEATURE: MF-* (MPG MIN 480 / SUB 1,295)"]
  L7["L7 NANO_FEATURE: NF-* (MPG SML 1,148 / TNY 878 / NANO 2,646)"]
  L8["L8 DETAILED_SPECIFICATION: 248 BR-*, 8 MIG-*, 66 WF-*, 25 WIT-*, 28 J-*"]
  L9["L9 IMPLEMENTATION: 3 Apps, 6 Packages, 33 Pages, 36 Route Modules, 25 Stores, 118 DB Tables"]
  L10["L10 VERIFICATION: 312+7 Test Files, 10 CI Workflows, 161 GAP-*, 38 SSOT GAP-*; graph snapshot has 99 T-*, current tracker has 100 items"]

  L0 --> L1
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
  L5 --> L6
  L6 --> L7
  L4 -. "specified by" .-> L8
  L4 -. "implemented by" .-> L9
  L9 -. "enforces" .-> L8
  L10 -. "verifies / tracks" .-> L4
  L10 -. "verifies" .-> L9
```

> **How to use this hierarchy.** This is the architecture knowledge graph's classification and traceability model, not a mandatory backlog hierarchy. Plan delivery as `Product → Domain → Capability → Feature → User story / use case → Acceptance criteria → Engineering task`. Use L5–L7 subfeature/micro-feature/nano-feature nodes only when the decomposition is actionable or improves traceability; do not create separate work items for every UI field, control or error branch. Journeys, rules, screens, APIs, data, NFRs and tests are cross-cutting relationships, not forced child levels. The L10 tracker count in the graph is a dated snapshot; the current tracker includes T-100.

### 1.1 ID Namespace & Tree-Attachment Rules
- **Local knowledge-graph structural IDs (`SD-*`, `CAP-D*`, `SF-*`, `MF-*`, `NF-*`, `SPEC-*`, `IMPL-*`, `DB-*`, `CI-*`)**: Introduced solely as local structural containers in `docs/architecture/`. They are **distinct from**:
  - Canonical registries (`F-01`..`F-173`, `BR-01`..`BR-35` [two-digit preserved per `C-9`], `BR-036`..`BR-248`, `MIG-01`..`MIG-08`, `J-01`..`J-28`, `WF-01`..`WF-66`, `WIT-001`..`WIT-025`, `GAP_REGISTER` `GAP-001`..`GAP-294`, `SSOT GAP-001`..`SSOT GAP-038`, `T-001`..`T-100`, source-qualified `ADR-*`).
  - Unratified SSOT V61-30 target-blueprint IDs (`CAP-*`, `FEAT-*`, `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*`, `REVW-*`) under [`../blueprint/README.md`](../../../blueprint/README.md).
- **Tree attachment**: `parent_id` forms a single-rooted structural tree at `TS-PROJECT` (`parent_id: null`). `L0`..`L7` nest strictly (`PROJECT -> MAJOR_DOMAIN -> SUBDOMAIN -> CAPABILITY -> FEATURE -> SUBFEATURE -> MICRO_FEATURE -> NANO_FEATURE`). Cross-cutting `L8`..`L10` nodes (`J-*`, `WF-*`, `WIT-*`, `BR-*`, `MIG-*`, `APP-*`, `PKG-*`, `IMPL-*`, `DB-*`, `TEST-*`, `CI-*`, `GAP-*`, `SSOT-GAP-*`, `T-*`) attach via `parent_id` to their primary owning domain `D1`..`D10` or `TS-PROJECT` and link across features via typed `edges`.

| Level | Node Type | Count / Scope | ID Pattern / Source |
| --- | --- | --- | --- |
| `L0` | `PROJECT` | `1` TalentSphere Career Operating System | `TS-PROJECT` |
| `L1` | `MAJOR_DOMAIN` | `10` canonical domains | `D1`..`D10` |
| `L2` | `SUBDOMAIN` | `30` logical subdomains under `D1`..`D10` | `SD-D1-01`..`SD-D10-04` (local structural ID) |
| `L3` | `CAPABILITY` | `55` cohesive capabilities under `SD-*` | `CAP-D1-01`..`CAP-D10-09` (local structural ID) |
| `L4` | `FEATURE` | All `173` canonical features (`63 VERIFIED`, `7 CONFLICTED`, `98 DOCUMENTED`, `5 PROPOSED`) | `F-01`..`F-173` (`FEATURE_REGISTRY.md`) |
| `L5` | `SUBFEATURE` | Functional slices grounded in `SSOT.md` §9 & `MASTER_PROJECT_GRAPH.json` (removed 2026-12-21) (`FEAT`: `258` / `MIN`: `480`) | `SF-*` (local structural ID) |
| `L6` | `MICRO_FEATURE` | Concrete endpoint/UI/worker concerns (`MIN`: `480` / `SUB`: `1,295`) | `MF-*` (local structural ID) |
| `L7` | `NANO_FEATURE` | Field constraints, error branches, state rules, UI bindings (`SML`: `1,148` / `TNY`: `878` / `NANO`: `2,646`; excludes raw Markdown `SEC`: `10,909`) | `NF-*` (local structural ID) |
| `L8` | `DETAILED_SPECIFICATION` | `248` `BR-*`, `8` `MIG-*`, `66` `WF-*`, `25` `WIT-*`, `28` `J-*`, Zod schemas (`packages/contracts`), SQL specs | `BR-*`, `MIG-*`, `WF-*`, `WIT-*`, `J-*`, `SPEC-*` |
| `L9` | `IMPLEMENTATION` | `3` apps, `6` packages, `33` web pages, `34` `*-routes.ts` + `server.ts` + `billing-stripe.ts`, `25` `storage/*.ts`, `118` unique DB tables / `68` migrations | `APP-*`, `PKG-*`, `IMPL-*`, `DB-*` |
| `L10` | `VERIFICATION` | `312` `.test/.spec` + `5` suite helpers + `5` `tests/helpers/` + `10` root (`332` under `tests/`), `7` `scripts/tests/`, `10` CI workflows, `161` `GAP_*`, `38` `SSOT GAP-*`, `99` `T-*` | `TEST-*`, `CI-*`, `GAP-*`, `SSOT-GAP-*`, `T-*` |

---

## 2. `L0` → `L4` Frozen Taxonomy (`TS-PROJECT` → `D1`..`D10` → `30 SD-*` → `55 CAP-D*` → `173 F-*`)

This taxonomy is the **single authoritative structural spine** consumed across [`DOMAINS.md`](DOMAINS.md), [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md), and [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md). Human-readable architecture diagrams are embedded in [`README.md`](README.md); the current graph dataset and explorer are generated tool artifacts whose counts and evidence must be regenerated from the source before being quoted. No standalone documentation diagram files are maintained.

### D1: Identity, Profile & Trust Foundation (4 Subdomains, 5 Capabilities, 11 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D1-01` Authentication & Session | `CAP-D1-01` Registration, Login, Cookie Session & Password Reset | `F-01` (Authentication & Session) | `F-01`: `CONFLICTED` |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-02` Core Profile Management & Enhancements | `F-12` (Profile Management), `F-80` (Profile Enhancements) | `F-12`: `VERIFIED`, `F-80`: `DOCUMENTED` |
| `SD-D1-02` Profile, Resume & Portfolio Showcase | `CAP-D1-03` Resume Authoring, Parsing & Portfolio Showcase | `F-13` (Resume Builder), `F-26` (Portfolio Showcase), `F-112` (Resume Parsing & Optimization), `F-143` (OSS Contribution Discovery) | `F-13`: `VERIFIED`, `F-26`: `VERIFIED`, `F-112`: `DOCUMENTED`, `F-143`: `DOCUMENTED` |
| `SD-D1-03` Account Settings, Privacy & Erasure | `CAP-D1-04` Settings, Export, Erasure & Privacy Controls | `F-15` (Settings), `F-60` (Profile Views & Privacy Controls) | `F-15`: `VERIFIED`, `F-60`: `VERIFIED` |
| `SD-D1-04` Identity & Credential Verification | `CAP-D1-05` Certificate & Identity Verification | `F-52` (Certificate Verification), `F-81` (Identity Verification) | `F-52`: `VERIFIED`, `F-81`: `DOCUMENTED` |

### D2: Skills, Evidence & Career Graph (Core Wedge) (3 Subdomains, 6 Capabilities, 19 Features) — `VERIFIED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-01` Canonical Skills Graph & Company Mapping | `F-84` (Skills Graph & Taxonomy), `F-173` (Company-to-Skills Mapping) | `F-84`: `VERIFIED`, `F-173`: `DOCUMENTED` |
| `SD-D2-01` Skills Graph & Taxonomy | `CAP-D2-02` Skill Freshness, Decay & Emerging Detection | `F-118` (Emerging Skills Detection), `F-123` (Skill Decay Tracking (Freshness Engine)) | `F-118`: `DOCUMENTED`, `F-123`: `VERIFIED` |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-03` Skill Evidence, Credentials & Wallet | `F-96` (Skill Evidence & Digital Credentials), `F-163` (Credential Wallet & Portability), `F-164` (Skills Evidence Narrative & Storytelling) | `F-96`: `VERIFIED`, `F-163`: `DOCUMENTED`, `F-164`: `DOCUMENTED` |
| `SD-D2-02` Evidence, Work History & Credentials | `CAP-D2-04` Verified Work History, References & Endorsements | `F-89` (Contribution Verification System), `F-94` (Verified Work History & References), `F-110` (Verified Skill Endorsements), `F-162` (Verified Work History Network & Graph) | `F-89`: `DOCUMENTED`, `F-94`: `VERIFIED`, `F-110`: `VERIFIED`, `F-162`: `VERIFIED` |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-05` Career Readiness, Goals, Transitions & Trajectory | `F-85` (Career Graph & Progression), `F-91` (Career Readiness Assessment), `F-95` (Career Transition Planning), `F-152` (Career Trajectory Analysis), `F-156` (Professional Development Plan System) | `F-85`: `VERIFIED`, `F-91`: `VERIFIED`, `F-95`: `VERIFIED`, `F-152`: `VERIFIED`, `F-156`: `DOCUMENTED` |
| `SD-D2-03` Career Planning & Compensation Guidance | `CAP-D2-06` Offer Comparison, Salary Negotiation & Onboarding Prep | `F-109` (Salary Negotiation Guidance), `F-128` (Offer Comparison Tool), `F-141` (Onboarding Preparation) | `F-109`: `DOCUMENTED`, `F-128`: `DOCUMENTED`, `F-141`: `DOCUMENTED` |

### D3: Learning & Content Production (3 Subdomains, 7 Capabilities, 24 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-01` Courses, Enrollments & Completion | `F-07` (Learning Management System), `F-116` (Accessibility & Inclusive Learning), `F-136` (Micro-Learning), `F-137` (Spaced Repetition) | `F-07`: `CONFLICTED`, `F-116`: `DOCUMENTED`, `F-136`: `DOCUMENTED`, `F-137`: `DOCUMENTED` |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-02` Learning Paths, Prerequisites & Adaptive Optimization | `F-70` (Learning Paths, Programs & Specializations), `F-106` (Skill Prerequisite Engine), `F-155` (Adaptive Learning System), `F-157` (Skills Co-Learning Path Optimizer) | `F-70`: `DOCUMENTED`, `F-106`: `DOCUMENTED`, `F-155`: `DOCUMENTED`, `F-157`: `DOCUMENTED` |
| `SD-D3-01` Core LMS & Guided Progression | `CAP-D3-03` Industry Learning Hubs & Leadership Development | `F-111` (Industry-Specific Learning Hubs), `F-129` (Leadership Development) | `F-111`: `DOCUMENTED`, `F-129`: `DOCUMENTED` |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-04` Course Creation Studio & Instructor Platform | `F-66` (Course Creation Studio), `F-74` (Instructor Platform) | `F-66`: `VERIFIED`, `F-74`: `DOCUMENTED` |
| `SD-D3-02` Course Authoring, Commerce & Instructor Operations | `CAP-D3-05` Course Q&A, Reviews & Commerce | `F-71` (Course Q&A, Discussions, Notes), `F-72` (Course Reviews & Ratings), `F-73` (Course Commerce), `F-107` (Live Q&A with Instructors) | `F-71`: `DOCUMENTED`, `F-72`: `VERIFIED`, `F-73`: `DOCUMENTED`, `F-107`: `DOCUMENTED` |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-06` Quizzes, Assignments & Peer Review | `F-68` (Quizzes, Practice Tests & Final Exams), `F-69` (Assignments & Peer Review), `F-100` (Peer Project Collaboration) | `F-68`: `DOCUMENTED`, `F-69`: `DOCUMENTED`, `F-100`: `DOCUMENTED` |
| `SD-D3-03` Practice, Peer Learning & Discovery | `CAP-D3-07` Catalog Discovery, Practice Sets, Projects & Scholarships | `F-67` (Categories, Discovery & Comparison), `F-78` (Practice Sets & Interview Prep), `F-124` (Project Marketplace), `F-132` (Scholarship Discovery), `F-138` (Study Accountability Partners) | `F-67`: `DOCUMENTED`, `F-78`: `DOCUMENTED`, `F-124`: `DOCUMENTED`, `F-132`: `DOCUMENTED`, `F-138`: `DOCUMENTED` |

### D4: Assessments & Challenges (3 Subdomains, 5 Capabilities, 11 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-01` Challenges Arena & Live Contests | `F-08` (Challenges Arena), `F-76` (Coding Contests & Live Leaderboards) | `F-08`: `VERIFIED`, `F-76`: `DOCUMENTED` |
| `SD-D4-01` Coding Challenges, Contests & Technical Practice | `CAP-D4-02` Code Review & System Design Practice | `F-134` (Code Review Practice), `F-135` (System Design Practice) | `F-134`: `DOCUMENTED`, `F-135`: `DOCUMENTED` |
| `SD-D4-02` Skill Certifications & Proctoring | `CAP-D4-03` Certification Exams & Proctoring | `F-45` (Proctoring (Third-Party, vendor-gated OD-35)), `F-77` (Skill Certification Exams), `F-115` (Certification Exam Platform) | `F-45`: `CONFLICTED`, `F-77`: `DOCUMENTED`, `F-115`: `CONFLICTED` |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-04` Technical Interview Platform & AI Feedback | `F-88` (Technical Interview Platform), `F-93` (Interview Video Recording & AI Feedback) | `F-88`: `VERIFIED`, `F-93`: `DOCUMENTED` |
| `SD-D4-03` Technical Interviewing & Prep | `CAP-D4-05` Interview Repository & Prep Marketplace | `F-87` (Interview Experience Repository), `F-126` (Interview Prep Marketplace) | `F-87`: `DOCUMENTED`, `F-126`: `DOCUMENTED` |

### D5: Job Marketplace, Recruiting & ATS (3 Subdomains, 7 Capabilities, 24 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-01` Job Marketplace, Detail, Saved Searches & Mobile Apply | `F-04` (Job Marketplace), `F-25` (Job Detail View), `F-32` (Saved Searches & Job Alerts), `F-117` (Mobile-First Job Application) | `F-04`: `CONFLICTED`, `F-25`: `VERIFIED`, `F-32`: `VERIFIED`, `F-117`: `DOCUMENTED` |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-02` Application Drafts, Feedback & Referrals | `F-36` (Application Draft Autosave), `F-122` (Application Feedback Loop), `F-142` (Referral Request System) | `F-36`: `VERIFIED`, `F-122`: `VERIFIED`, `F-142`: `VERIFIED` |
| `SD-D5-01` Candidate Job Discovery & Applications | `CAP-D5-03` Freelance & Apprenticeship Marketplaces | `F-130` (Freelance Marketplace), `F-131` (Apprenticeship Matching) | `F-130`: `DOCUMENTED`, `F-131`: `DOCUMENTED` |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-04` Post Job Studio, Templates & Org Pages | `F-05` (Post Job Studio), `F-37` (Job Templates), `F-56` (Organization & Institution Pages) | `F-05`: `VERIFIED`, `F-37`: `VERIFIED`, `F-56`: `VERIFIED` |
| `SD-D5-02` Employer Job Publishing & Recruiting Pipeline | `CAP-D5-05` ATS Pipeline, Hiring Manager Portal & Outreach | `F-06` (ATS / Candidate Pipeline), `F-59` (Outreach Credits (TalentMail)), `F-102` (Hiring Manager Portal), `F-113` (Recruiter Outreach Analytics) | `F-06`: `VERIFIED`, `F-59`: `DOCUMENTED`, `F-102`: `VERIFIED`, `F-113`: `DOCUMENTED` |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-06` Recruiter Search, Talent Pools & Behavioral Discovery | `F-92` (Advanced Recruiter Search), `F-158` (Talent Pool Intelligence & Analytics), `F-159` (Behavioral Talent Discovery) | `F-92`: `VERIFIED`, `F-158`: `VERIFIED`, `F-159`: `VERIFIED` |
| `SD-D5-03` Sourcing, Rubrics & Recruiting Intelligence | `CAP-D5-07` Rubrics, Custom Assessments & DE&I Analytics | `F-103` (Candidate Comparison & Rubric), `F-104` (Pre-Hire Assessment Customization), `F-119` (Diversity & Inclusion Analytics), `F-165` (Diversity, Equity & Inclusion Data System), `F-167` (Candidate Comparison & Rubric (Enhanced)) | `F-103`: `DOCUMENTED`, `F-104`: `DOCUMENTED`, `F-119`: `DOCUMENTED`, `F-165`: `DOCUMENTED`, `F-167`: `DOCUMENTED` |

### D6: Networking, Community & Engagement (3 Subdomains, 6 Capabilities, 25 Features) — `VERIFIED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-01` Connections, Nudges, Warm Intros & Expert Network | `F-09` (Professional Networking), `F-30` (Networking Stale-Request Nudges), `F-108` (Expert Network Matching), `F-121` (Warm Introduction Paths), `F-170` (Expert Network (Enhanced)) | `F-09`: `VERIFIED`, `F-30`: `DOCUMENTED`, `F-108`: `DOCUMENTED`, `F-121`: `VERIFIED`, `F-170`: `DOCUMENTED` |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-02` Social Feed, Publishing, Newsletters & Recommendations | `F-53` (Professional Social Graph & Feed), `F-54` (Content Publishing), `F-58` (Written Recommendations), `F-79` (Articles & Newsletters) | `F-53`: `DOCUMENTED`, `F-54`: `DOCUMENTED`, `F-58`: `DOCUMENTED`, `F-79`: `DOCUMENTED` |
| `SD-D6-01` Professional Networking & Recommendations | `CAP-D6-03` Peer Mentorship & Alumni Networks | `F-90` (Peer Mentorship & Advisor Network), `F-125` (Alumni Networks) | `F-90`: `DOCUMENTED`, `F-125`: `VERIFIED` |
| `SD-D6-02` Communities, Events & Civic Engagement | `CAP-D6-04` Groups, Events, Meetups, Affinity & Volunteering | `F-55` (Groups & Communities), `F-57` (Events & Webinars), `F-133` (Volunteer Matching), `F-139` (Local Communities & Meetups), `F-140` (Affinity Groups) | `F-55`: `DOCUMENTED`, `F-57`: `DOCUMENTED`, `F-133`: `DOCUMENTED`, `F-139`: `DOCUMENTED`, `F-140`: `DOCUMENTED` |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-05` XP Ledger, Leaderboards & Badges | `F-22` (Gamification & XP Ledger), `F-23` (Leaderboard & Badges), `F-101` (Badge Marketplace & Recognition) | `F-22`: `VERIFIED`, `F-23`: `VERIFIED`, `F-101`: `DOCUMENTED` |
| `SD-D6-03` Gamification & Multi-Context Reputation | `CAP-D6-06` Reputation Engine, Activity Scoring & Credibility Networks | `F-144` (Reputation Engine (multi-context)), `F-146` (Activity & Contribution Tracking), `F-148` (Instructor Reputation System), `F-149` (Employer Reputation & Brand System), `F-150` (Peer Credibility Networks), `F-169` (Community Contribution Scoring & Recognition) | `F-144`: `VERIFIED`, `F-146`: `VERIFIED`, `F-148`: `VERIFIED`, `F-149`: `VERIFIED`, `F-150`: `VERIFIED`, `F-169`: `DOCUMENTED` |

### D7: Communication & Notifications (2 Subdomains, 2 Capabilities, 5 Features) — `VERIFIED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D7-01` Messaging & Synchronous Communication | `CAP-D7-01` Direct Messaging, Video Rooms & Legacy Chat | `F-10` (Direct Messaging), `F-33` (Video Interview Rooms), `F-38` (Legacy Chat Service (DEPRECATED)) | `F-10`: `VERIFIED`, `F-33`: `DOCUMENTED`, `F-38`: `PROPOSED` |
| `SD-D7-02` Notifications & Digests | `CAP-D7-02` Notification Center & Scheduled Digests | `F-14` (Notification Center), `F-29` (Scheduled Notification Digest) | `F-14`: `VERIFIED`, `F-29`: `DOCUMENTED` |

### D8: AI & Intelligence (3 Subdomains, 5 Capabilities, 16 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D8-01` AI Career Assistants & Media Enrichment | `CAP-D8-01` AI Career Assistant, Coach & Media Enrichment | `F-11` (AI Career Assistant (Basic)), `F-44` (AI Media Enrichment), `F-99` (AI Career Coach (Enhanced)) | `F-11`: `VERIFIED`, `F-44`: `DOCUMENTED`, `F-99`: `DOCUMENTED` |
| `SD-D8-02` Matching & Recommendation Core | `CAP-D8-02` Recommendation Engine Core | `F-145` (Recommendation Engine Core) | `F-145`: `DOCUMENTED` |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-03` Salary, Equity & Compensation Intelligence | `F-86` (Salary Intelligence), `F-98` (Employer Equity & Compensation Intelligence), `F-172` (Advanced Compensation Intelligence) | `F-86`: `CONFLICTED`, `F-98`: `DOCUMENTED`, `F-172`: `DOCUMENTED` |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-04` Market Analytics, Skill Forecasting & Employer Insights | `F-75` (Employer Insights), `F-97` (Real-Time Job Market Analytics), `F-127` (Company Culture Assessment), `F-151` (Skill Supply/Demand Forecasting), `F-171` (Employer Brand Management System) | `F-75`: `VERIFIED`, `F-97`: `VERIFIED`, `F-127`: `DOCUMENTED`, `F-151`: `VERIFIED`, `F-171`: `DOCUMENTED` |
| `SD-D8-03` Compensation, Market & Employer Intelligence | `CAP-D8-05` Predictive Modeling, Benchmarking & BD Graph | `F-63` (Business-Development Graph (NOT RECOMMENDED)), `F-154` (Interview Prediction & Benchmarking), `F-166` (Interview Performance Benchmarking), `F-168` (Hiring Prediction & Success Modeling) | `F-63`: `PROPOSED`, `F-154`: `DOCUMENTED`, `F-166`: `DOCUMENTED`, `F-168`: `DOCUMENTED` |

### D9: Institutions & B2B2C (2 Subdomains, 3 Capabilities, 7 Features) — `DOCUMENTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-01` Managed Learning, Faculty Dashboard & Course Marketplace | `F-40` (Institutional Managed Learning), `F-47` (Faculty Dashboard), `F-50` (Institutional Course Marketplace) | `F-40`: `DOCUMENTED`, `F-47`: `DOCUMENTED`, `F-50`: `DOCUMENTED` |
| `SD-D9-01` Institutional Learning & Campus Delivery | `CAP-D9-02` Institutional Procurement, Analytics & B2B2C Graduation | `F-41` (Procurement & Seat Licensing), `F-43` (B2B2C Graduation Flywheel), `F-46` (Institutional Analytics) | `F-41`: `DOCUMENTED`, `F-43`: `DOCUMENTED`, `F-46`: `DOCUMENTED` |
| `SD-D9-02` Enterprise Mobility & Succession | `CAP-D9-03` Internal Mobility & Succession Platform | `F-161` (Internal Mobility & Succession Platform) | `F-161`: `DOCUMENTED` |

### D10: Platform, Search, Media, Governance & Monetization (4 Subdomains, 9 Capabilities, 31 Features) — `CONFLICTED`

| Subdomain (`L2`) | Capability (`L3`) | Features (`L4`) | Canonical Statuses |
| --- | --- | --- | --- |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-01` Landing, Role-Adaptive Dashboard & Error Resilience | `F-02` (Landing Page), `F-03` (Dashboard (Role-Adaptive)), `F-21` (Error Recovery & Resilience) | `F-02`: `VERIFIED`, `F-03`: `VERIFIED`, `F-21`: `VERIFIED` |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-02` Command Search, OS Shell & Automation | `F-20` (Command Search (⌘K)), `F-48` (OS Shell & Workbench), `F-49` (Automation & Agents) | `F-20`: `VERIFIED`, `F-48`: `DOCUMENTED`, `F-49`: `DOCUMENTED` |
| `SD-D10-01` Application Shell, Edge & Workbench | `CAP-D10-03` Chrome Extension & Edge Scanners | `F-18` (Chrome Extension Companion), `F-27` (Local Resume Match Preview), `F-28` (External Job Page Scanner) | `F-18`: `DOCUMENTED`, `F-27`: `DOCUMENTED`, `F-28`: `DOCUMENTED` |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-04` Multi-Entity & Unified Search | `F-34` (Multi-Entity Backend Search), `F-147` (Unified Search & Discovery) | `F-34`: `VERIFIED`, `F-147`: `VERIFIED` |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-05` Media Engine, Health & API Platform | `F-39` (Unified Backend Stub (DEPRECATED)), `F-42` (Provider-Agnostic Media Engine), `F-51` (Media Health Monitoring), `F-120` (API & Integration Platform) | `F-39`: `PROPOSED`, `F-42`: `DOCUMENTED`, `F-51`: `DOCUMENTED`, `F-120`: `DOCUMENTED` |
| `SD-D10-02` Search, Media, Migration & Platform APIs | `CAP-D10-06` LinkedIn Migration & Independence | `F-64` (LinkedIn Migration Engine), `F-65` (LinkedIn Decoupling & Independence) | `F-64`: `DOCUMENTED`, `F-65`: `DOCUMENTED` |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-07` Admin Console, Feature Flags & Moderation | `F-17` (Admin Console), `F-24` (Trust, Safety & Moderation), `F-35` (Feature Flag Console), `F-83` (Admin Platform Expansion) | `F-17`: `VERIFIED`, `F-24`: `CONFLICTED`, `F-35`: `VERIFIED`, `F-83`: `DOCUMENTED` |
| `SD-D10-03` Governance, Trust & Safety, Analytics | `CAP-D10-08` Product, Learning, Post-Hire & Segmentation Analytics | `F-19` (Product Analytics), `F-31` (KPI Aggregation & Rollups), `F-82` (Student Learning Analytics), `F-105` (Post-Hire Analytics & ROI Tracking), `F-114` (Learning Impact Tracking), `F-153` (Learning Impact Dashboard (Enhanced)), `F-160` (Talent Segmentation & Classification) | `F-19`: `VERIFIED`, `F-31`: `VERIFIED`, `F-82`: `DOCUMENTED`, `F-105`: `DOCUMENTED`, `F-114`: `VERIFIED`, `F-153`: `VERIFIED`, `F-160`: `VERIFIED` |
| `SD-D10-04` Monetization & Commercial Tiers | `CAP-D10-09` Billing, Subscriptions, Candidate Tier & Sponsored Content | `F-16` (Billing & Subscriptions), `F-61` (Premium Candidate Tier (OD-34 gated)), `F-62` (Sponsored Content (NOT RECOMMENDED)) | `F-16`: `VERIFIED`, `F-61`: `PROPOSED`, `F-62`: `PROPOSED` |

---

## 3. `L5` Subfeatures → `L6` Micro-Features → `L7` Nano-Features

Source-grounded decomposition extracted from `../mindmap/master/MASTER_PROJECT_GRAPH.json` (removed 2026-12-21) (`FEAT`: `258`, `MIN`: `480`, `SUB`: `1,295`, `SML`: `1,148`, `TNY`: `878`, `NANO`: `2,646`; raw Markdown `SEC` nodes [`10,909`] excluded) and verified against `apps/`, `packages/`, and `supabase/migrations/`.

| Domain / `L4` Feature | `L5` Subfeatures (`SF-*`) | `L6` Micro-Features (`MF-*`) | `L7` Nano-Features (`NF-*`) | Source Basis (`MASTER_PROJECT_GRAPH` / Code) | Status |
| --- | --- | --- | --- | --- | --- |
| `D1` / `F-01` Auth & Session | `SF-D1-01` Registration, Login, Cookie Session, Password Reset | `MF-D1-01` `POST /api/v1/auth/{register,login,sign-out,sign-out-others}`, `POST /api/v1/auth/password-reset/{request,confirm}`, PBKDF2 hashing, HMAC cookie | `NF-D1-01` `ttlSeconds = 86400` (`GAP-013`), IP+email & IP-only `/64` rate limits (`GAP-007`), `password_reset_tokens` purge (`ADR-044`), `LoginPage`/`SignUpPage` 20s deadline (`GAP-292`/`293`) | `FEAT-004..009`, `FEAT-242` (`19` `SML` / `11` `TNY` / `40` `NANO`); `apps/api/src/session-cookie.ts`, `packages/domain/src/auth.ts` | `CONFLICTED` (`SSOT ADR-001` vs cookie; core `VERIFIED`) |
| `D1` / `F-12`, `F-13`, `F-26` Profile, Resumes, Portfolio | `SF-D1-02` Profile edit, CSV/JSON Resume import, Resume builder/exports, Portfolio projects | `MF-D1-02` `GET/PATCH /api/v1/profile/me`, `/api/v1/imports/*`, `/api/v1/resumes/*`, `/api/v1/files/*`, `/api/v1/portfolio/projects/*` | `NF-D1-02` `RecordWriteGuard` 409 overlap (`GAP-212`), foreign resume 404 (`GAP-228`), `resumes.export` append-only (`BR-26`), `ImportPage` undo | `apps/api/src/{import,resume,file,portfolio}-routes.ts`, `storage/{resume,portfolio,file}-store.ts` | `VERIFIED` (`05ef130b`) |
| `D1` / `F-15` Settings, Export & Erasure | `SF-D1-03` Account settings, Data export, Scheduled erasure | `MF-D1-03` `GET/PATCH /api/v1/settings`, `POST /api/v1/settings/export`, `POST /api/v1/settings/erasure/{request,cancel,execute}` | `NF-D1-03` 14-day cancel window & 30-day `completeBy` (`ADR-024`), hourly sweep (`ADR-044`), delete S3 object before `files` row (`GAP-230`), `x-talentsphere-durability: ephemeral` on `POST /export` | `packages/domain/src/settings.ts`, `apps/api/src/storage/{account,erasure}-store.ts`, `tests/pg/erasure-completeness.test.ts` | `VERIFIED` (`GAP-233` 7 retained tables owner-gated) |
| `D2` / `F-84`, `F-123` Skills & Freshness | `SF-D2-01` Curated skills taxonomy, Skill relationships, Freshness decay & reverification | `MF-D2-01` `GET/POST /api/v1/skills`, `POST /api/v1/skills/relationships`, `GET /api/v1/skills/:id/graph`, `POST /api/v1/skills/freshness/refresh-all` | `NF-D2-01` Acyclic `prerequisite_of` (`BR-147`), max 5 hops (`BR-146`), freshness `<20` demotes to self-reported (`BR-227`), reverify resets `100` (`BR-228`), `RecordWriteGuard` skip | `apps/api/src/{skill,skill-freshness}-routes.ts`, `packages/domain/src/{skill-signals,skill-decay}.ts`, `00002`, `00025`, `00060` | `VERIFIED` (`GAP-214` RLS fix owner-gated) |
| `D2` / `F-94`, `F-96`, `F-162` Evidence & Work History | `SF-D2-02` Evidence claims, Digital credentials, Verified work history & referee attestations | `MF-D2-02` `POST /api/v1/evidence`, `/evidence/:id/{verify,dispute,revoke}`, `/candidates/work-history/*`, `/references/:refId/submit` | `NF-D2-02` Work-email challenge OTP, disposable email & end-before-start guards (`GAP-236`/`237`), `#token` fragment link (`ReferencePage.tsx`), `SECRET_PAYLOAD_KEYS` stripped on terminal jobs | `packages/domain/src/{evidence,work-history-graph}.ts`, `00041`, `00043`, `tests/e2e/work-history-graph.spec.ts` | `VERIFIED` (`05ef130b`) |
| `D3` / `F-07`, `F-66`, `F-52` LMS & Certificates | `SF-D3-01` Course catalog, Authoring API, Enrollment, Lesson progress, Certificates | `MF-D3-01` `GET/POST /api/v1/courses`, `/modules`, `/lessons`, `/publish`, `/enroll`, `/lessons/:id/complete`, `GET /api/v1/verify/:hash`, `/certificates/:num/revoke` | `NF-D3-01` Idempotent lesson completion (`BR-21`), course completion mints unverified signal (`ADR-023`, `T-033`), cert revocation revokes evidence (`GAP-246`), 3-lesson minimum vs `BR-091` 5 | `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`, `00005`, `00021`, `00062` | `CONFLICTED` (`BR-091`; core `VERIFIED`) |
| `D4` / `F-08`, `F-88` Challenges & Interviews | `SF-D4-01` Challenges arena, Assessment sessions, Interview questions, Scorecards | `MF-D4-01` `GET/POST /api/v1/challenges/*`, `/start-session`, `/submit`, `POST /api/v1/interviews/{questions,assessments,scorecard,ai-feedback,review}` | `NF-D4-01` Simulated submission scoring (`T-013`), compensating scorecard entries (`BR-174`), `requireInterviewPanel` check (`J-02`), stateless `/code` runner | `apps/api/src/{challenge,interview}-routes.ts`, `storage/{challenge,interview}-store.ts`, `00004`, `00026`, `00063` | `VERIFIED` (`F-88` parked `FEATURE_HIRING_EXTRAS`) |
| `D5` / `F-04`, `F-05`, `F-06`, `F-32`, `F-36` Jobs & ATS | `SF-D5-01` Job CRUD, Saved searches & alerts, Application drafts, Pipeline & Offer/Hire | `MF-D5-01` `GET/POST /api/v1/jobs`, `PATCH /jobs/:id/status`, `POST /jobs/:id/apply`, `PUT /jobs/:jobId/draft`, `POST /applications/:id/transition`, `/organizations/:id/members` | `NF-D5-01` `isUuid` 404 guard (`GAP-014`, `T-098`), `uq_job_alerts_search_job` (`00068`), per-draft queue `markSubmittedAfterApply` (`T-097`), `ORG_ROLE_POLICY` (`ADR-032`), `candidateAcceptsOffer` (`ADR-036`) | `FEAT-026`, `FEAT-027`, `FEAT-034`; `apps/api/src/{saved-job,application-draft,organization}-routes.ts`, `packages/domain/src/{jobs,applications,application-drafts,org-roles}.ts` | `CONFLICTED` (`F-04` `GAP-290`; ATS `VERIFIED`) |
| `D6` / `F-09`, `F-22`, `F-144`..`F-150` Networking & Reputation | `SF-D6-01` Connections & blocks, Warm intros, Alumni, XP ledger, Reputation engine | `MF-D6-01` `/api/v1/connections/*`, `/networking/warm-intros/*`, `/alumni/*`, `/gamification/*`, `/reputation/*`, `/skills/endorsements/*` | `NF-D6-01` `isBlockedBy` check (`GAP-249`), `HEAVY_ROUTE_BUDGETS` 30/window (`GAP-247`), `createXpAwarder` 200/day (`GAP-254`), `BR-131` connected endorsement (`GAP-248`) | `apps/api/src/{connection,warm-intro,alumni,gamification,reputation,endorsement}-routes.ts` | `VERIFIED` (connections durable; extras parked) |
| `D7` / `F-10`, `F-14` Messaging & Notifications | `SF-D7-01` 1:1 threads, Messages, Notification inbox, Worker email dispatch | `MF-D7-01` `GET/POST /api/v1/threads/*`, `GET/POST /api/v1/notifications/*`, `apps/worker/src/claim.ts` `runClaimCycle` | `NF-D7-01` `60s` lease > `30s` handler timeout, `35s` stop deadline < `40s` compose grace (`GAP-225`), `JobStore.release` on lapse (`GAP-226`), `DEV OUTBOX` | `apps/api/src/{server,notification-routes}.ts`, `apps/worker/src/{index,loop,claim}.ts`, `00006`, `00007`, `00042` | `VERIFIED` (`T-001` Brevo owner-gated) |
| `D8` / `F-11`, `F-86`, `F-97` AI & Market Intelligence | `SF-D8-01` AI assistant gateway, Salary reports & benchmarks, Skill forecasts | `MF-D8-01` `POST /api/v1/ai/career-assistant/chat`, `GET /ai/usage`, `/api/v1/salaries/*`, `/api/v1/skills/forecast/*` | `NF-D8-01` `aiDataUsageConsent` gate (`GAP-251`), `min_cohort_k >= 10` (`ADR-028`) vs `BR-180` (`k=3`), 5/day per-user salary lock (`T-083`), `<k` label (`GAP-243`) | `apps/api/src/{ai,salary,skill-forecast}-routes.ts`, `storage/salary-store.ts`, `00008`, `00023`, `00035` | `CONFLICTED` (`F-86` `GAP-252`; parked APIs `VERIFIED`) |
| `D10` / `F-16`, `F-17`, `F-20`, `F-24`, `F-34`, `F-35` Platform & Governance | `SF-D10-01` Command search, Moderation, Admin flags & audit, Stripe billing, Security middleware | `MF-D10-01` `GET /api/v1/search/*`, `/api/v1/moderation/*`, `/api/v1/admin/*`, `/api/v1/billing/*`, `PUT /admin/feature-flags/:key` | `NF-D10-01` Atomic `featureFlag`+`adminAudit` (`T-069`), `SYSTEM_MAINTENANCE` 503 writes (`GAP-250`), `MAX_OPEN_REPORTS=25` (`GAP-244`), CSRF sweep 146 routes (`T-099`), `BILLING_MODE=disabled` default | `apps/api/src/{server,search-routes,billing-stripe}.ts`, `storage/{admin-audit,feature-flag,billing,moderation}-store.ts` | `CONFLICTED` (`F-24` `GAP-271`; platform `VERIFIED`) |

---

## 4. User Hierarchy (Roles, Permissions & Personas)

- **Authorization Chain (`docs/SSOT.md` §5.1):** `IDENTITY → ROLE → PERMISSION → RESOURCE OWNERSHIP → TENANT / WORKSPACE → PURPOSE / CONTEXT → POLICY DECISION` (server-side, deny-by-default).
- **Tier 1 Base Account Roles (`packages/contracts/src/index.ts` `ROLE_VALUES`):** `candidate` (`ROLE_USER`), `recruiter` (`ROLE_RECRUITER`), `platform_admin` (`ROLE_ADMIN`), plus `moderator`, `instructor`, `course_author`, `institution_admin`, `hiring_manager` (note `employer` and `admin` removed from `ROLE_VALUES` per `GAP-043`).
- **Tier 2 Contextual Workspace Roles (`ORG_ROLE_POLICY` in `packages/domain/src/org-roles.ts`, `ADR-032`):** `owner`, `admin`, `hiring_manager` (implemented); 24 contextual roles documented in `SSOT.md` §5.5 (Candidate, Recruiter, Hiring Manager, Interviewer, Org Admin, Agency Recruiter, Finance Admin, Support Agent, Moderator, Platform Admin, Service Account, Instructor, Mentor, Course Author, Institution Admin, Department Admin, Faculty/Proctor, Managed Learner, Billing/Procurement Manager, Student, Peer Reviewer, Contest Participant, Content Author, Company Reviewer).
- **Personas (`P-A`–`P-T`, omitting `P-P`):** 19 canonical personas defined in `SSOT.md` §5.5 (`GAP-055` notes `institution_admin` and `hiring_manager` currently fall through in `apps/web/src/components/Layout.tsx`).
- **Status:** `CONFLICTED` / `PARTIALLY_IMPLEMENTED` (core RBAC & `ORG_ROLE_POLICY` `VERIFIED`; Tier 2 contextual & institutional UI gaps `GAP-055`, `GAP-261`, `CF-16`).

---

## 5. `L8` Detailed Specifications (`J-01`–`J-28`, `WF-01`–`WF-66`, `WIT-001`–`WIT-025`, `BR-01`–`BR-248`, `MIG-01`–`MIG-08`)

### 5.1 Canonical Journeys (`J-01`–`J-28`)

- **Journey Lifecycle Contract (`SSOT.md` §5.2):** `ENTRY → DISCOVERY → ONBOARDING → SETUP → FIRST VALUE → CORE WORKFLOW → SUCCESS → FOLLOW-UP → RETENTION`.
- **Recovery Contract (`SSOT.md` §5.3):** `ERROR → DETECTION → EXPLANATION → RECOVERY OPTION → RETRY / ALTERNATIVE → RESOLUTION`.

| ID | Name | Persona | Terminal Outcome | As-Built State (`JOURNEY_REGISTRY.md`) | Canonical Status |
| --- | --- | --- | --- | --- | --- |
| `J-01` | Learn → Prove → Showcase | P-A, P-B | Portfolio with verified signals | Partial: Learn: `/learning` courses, lessons, certificate. Prove: `/assessments` challenges and `/evidence`. Showcase: `/portfolio` projects with a visibility setting, and the public `/verify/:hash` page for certificates and evidence proofs *(Missing/Parked: `PortfolioPage.tsx` never mentions evidence, so the web app does not attach evidence to a portfolio project (the API accepts `evidenceIds`); no reached "portfolio with verified signals" screen)* | `IMPLEMENTED` (Partial) |
| `J-02` | Apply → Track → Hire | P-A, P-B | Offer accepted | Core implemented: Browse jobs, apply, autosave draft, recruiter screen/offer, candidate accept/decline (`JobsPage.tsx`, `JobDetailPage.tsx`, `ApplicationsPage.tsx`, `HiringJobPage.tsx`) *(Missing/Parked: Completeness gate not built; interviews/scorecards API-only & parked (`FEATURE_HIRING_EXTRAS`); offer terms/expiry not stored)* | `VERIFIED` (Core E2E) |
| `J-03` | Post → Source → Hire | P-C, P-E, P-S | Offer extended | Partial: Post: `/hiring` job creation and publishing. Hire: stage actions through "Make offer" (the terminal state) and "Mark hired" on `/hiring/jobs/:id` *(Missing/Parked: Source is parked: talent pools (`FEATURE_HIRING_EXTRAS`) and recruiter discovery (`FEATURE_BEHAVIORAL_SCORING`), no web screen; see [APP_FLOW §4](../../../experience/UI_UX_DESIGN_SYSTEM.md))* | `IMPLEMENTED` (Partial) |
| `J-04` | Org Setup → Team → Launch | P-C, P-E | First hire | Partial: Org creation (`POST /organizations`, `/hiring`); publishing a job; marking a hire *(Missing/Parked: Team: adding members is `POST /api/v1/organizations/:id/members` for an owner or admin only, and no web page calls it. Whether org creation is open to every account depends on the deployed setting, so check `APP_FLOW.md` §4)* | `IMPLEMENTED` (Partial) |
| `J-05` | Profile → Network → Referral | P-A, P-B | Referred hire | Partial: Profile and `/network` connections (request, respond, withdraw) *(Missing/Parked: Referral requests and warm-introduction paths are API only and parked under `FEATURE_HIRING_EXTRAS`; no web page references either, so "referred hire" is not reachable from the web app)* | `IMPLEMENTED` (Partial) |
| `J-06` | AI Career Path: Gap → Plan → Execute | P-B | Gaps addressed | Partial: Gap: `/goal` (the 15 most in-demand skills for the target role). Plan and execute: `/goal` gives one next step per skill and links only to `/evidence`; learning (`/learning`) and challenges (`/assessments`) are separate screens with no link from the goal *(Missing/Parked: Career transition plans (`/api/v1/career/transitions`), pathways and benchmarks are parked under `FEATURE_MARKET_INSIGHTS`; the career assistant is parked under `FEATURE_AI_ASSISTANT`; there is no generated plan or "gaps addressed" tracking)* | `IMPLEMENTED` (Partial) |
| `J-07` | Creator: Author → Publish → Monetize | P-G | Revenue | Partial: Authoring: `POST /api/v1/courses`, modules and publish, durable, and creation is limited to the `instructor`, `course_author` and `platform_admin` roles (`server.ts`) *(Missing/Parked: No web authoring screen (`LearningPage.tsx` and `CoursePage.tsx` only enrol and learn). No course price, order, payout or settlement code was found; `/api/v1/billing/*` and `/checkout` are the employer plans, not creator sales. Revenue and monthly settlement are not built)* | `IMPLEMENTED` (Partial) |
| `J-08` | Mentor: Match → Guide → Impact | P-H | Impact measured | Not built: Alumni mentorship request and respond routes (`/api/v1/alumni/mentorship/*`) *(Missing/Parked: Parked under `FEATURE_COMMUNITY`, no web screen, no impact measurement)* | `DOCUMENTED` (Not built) |
| `J-09` | Institution: Cohort → Place → Track | P-I | Placement reported | Not built: Institutions are ordinary organisations created by a platform admin; see [APP_FLOW §5](../../../experience/UI_UX_DESIGN_SYSTEM.md) *(Missing/Parked: No cohort, program or placement-reporting model, and no institution screen)* | `DOCUMENTED` (Not built) |
| `J-10` | Agency: Multi-Org → Pipeline → Bill | P-F | Client invoice | Not built: `/api/v1/organizations/mine` lists the organizations an account belongs to *(Missing/Parked: No agency or client model, no pipeline sharing and no client invoice was found)* | `DOCUMENTED` (Not built) |
| `J-11` | Extension: Install → Local-First → Sync | P-A | Profile diff applied | Not built: None *(Missing/Parked: No browser extension exists in the repository (`apps/` holds `api`, `web` and `worker` only), and no local-first sync or profile-diff code was found)* | `DOCUMENTED` (Not built) |
| `J-12` | B2B2C Graduation Flywheel | P-I, ML | Independent candidate | Not built: Alumni affiliation with a graduation year exists as API routes (`alumni-routes.ts`) *(Missing/Parked: Parked under `FEATURE_COMMUNITY`, no web screen, and nothing moves a graduate to an independent candidate account)* | `DOCUMENTED` (Not built) |
| `J-13` | Institutional Media Authoring | P-G, P-K | Course assigned to batch | Not built: Courses and enrolment are individual *(Missing/Parked: No cohort, batch, class or faculty model; the "cohort" matches in the code are statistics in salary, talent-pool and learning-impact code. The learning-impact routes are parked under `FEATURE_MARKET_INSIGHTS`)* | `DOCUMENTED` (Not built) |
| `J-14` | Institutional Procurement & Licensing | P-J | Seats provisioned | Not built: A paid-plan description mentions team seats (`packages/domain/src/billing.ts`) *(Missing/Parked: No procurement, licence or seat provisioning code was found; the description is plan text only)* | `DOCUMENTED` (Not built) |
| `J-15` | Faculty: Teach → Monitor → Intervene | P-K | At-risk students intervened | Not built: Courses and enrolment are individual *(Missing/Parked: No cohort, batch, class or faculty model; the "cohort" matches in the code are statistics in salary, talent-pool and learning-impact code. The learning-impact routes are parked under `FEATURE_MARKET_INSIGHTS`)* | `DOCUMENTED` (Not built) |
| `J-16` | Corporate L&D: Mandate → Track → Certify | P-L, P-T | Certification + HRIS sync | Partial: Course completion issues a certificate with a number and a public proof (`/verify/:hash` in the web app, `/api/v1/verify/:hash` in the API) *(Missing/Parked: No mandate, assignment or L&D tracking, and no HRIS integration code was found)* | `IMPLEMENTED` (Partial) |
| `J-17` | LinkedIn Migration On-ramp | New user | Native account complete | Partial: `/import` (`ImportPage.tsx`): upload a JSON Resume file or one of four TalentSphere CSV templates (roles, education, skills, certifications), review each item, commit, and undo; durable (`/api/v1/imports`) *(Missing/Parked: There is no LinkedIn source or connection. The only sources are `json_resume` and the `csv_*` templates (`packages/domain/src/imports.ts`), so a LinkedIn export would have to be converted first)* | `IMPLEMENTED` (Partial) |
| `J-18` | Creator: Author → Publish → Sell → Payout | P-G | Monthly settlement | Partial: Authoring: `POST /api/v1/courses`, modules and publish, durable, and creation is limited to the `instructor`, `course_author` and `platform_admin` roles (`server.ts`) *(Missing/Parked: No web authoring screen (`LearningPage.tsx` and `CoursePage.tsx` only enrol and learn). No course price, order, payout or settlement code was found; `/api/v1/billing/*` and `/checkout` are the employer plans, not creator sales. Revenue and monthly settlement are not built)* | `IMPLEMENTED` (Partial) |
| `J-19` | Self-Paced Learner: Discover → Certify | P-M | Path enrolled | Partial: Courses, enrolment, progress and certificates are durable (`/learning`) *(Missing/Parked: No learning path, program, capstone or program certificate; `/paths` is a planned route, not a mounted one)* | `IMPLEMENTED` (Partial) |
| `J-20` | Learner: Path → Courses → Capstone → Cert | P-M | Program certificate | Partial: Courses, enrolment, progress and certificates are durable (`/learning`) *(Missing/Parked: No learning path, program, capstone or program certificate; `/paths` is a planned route, not a mounted one)* | `IMPLEMENTED` (Partial) |
| `J-21` | Contestant: Register → Compete → Rank → Certify | P-Q | Certification badge | Partial: Challenges: list, start a session, submit; a submission becomes unverified evidence (`/assessments`) *(Missing/Parked: No contest registration, ranking or certification badge; the leaderboard routes are parked under `FEATURE_GAMIFICATION`)* | `IMPLEMENTED` (Partial) |
| `J-22` | Researcher: Company → Reviews → Compare → Apply | P-O | Apply started | Not built: Organization and instructor review routes exist (`/api/v1/reputation/*/reviews`); moderation report and appeal routes are durable, written through `storage.moderation` to Postgres, though pending ban proposals stay in memory (`durability.ts`); no web page calls them *(Missing/Parked: The review routes are parked under `FEATURE_REPUTATION` and have no web screen; no company comparison screen; "published review" is not reachable from the web app)* | `DOCUMENTED` (Not built) |
| `J-23` | Author: Post → Engage → Article → Newsletter | P-N | Audience established | Not built: None *(Missing/Parked: No post, article, feed or newsletter code was found)* | `DOCUMENTED` (Not built) |
| `J-24` | Reviewer: Write → Moderate → Publish → Response | Any verified user | Published review | Not built: Organization and instructor review routes exist (`/api/v1/reputation/*/reviews`); moderation report and appeal routes are durable, written through `storage.moderation` to Postgres, though pending ban proposals stay in memory (`durability.ts`); no web page calls them *(Missing/Parked: The review routes are parked under `FEATURE_REPUTATION` and have no web screen; no company comparison screen; "published review" is not reachable from the web app)* | `DOCUMENTED` (Not built) |
| `J-25` | Peer Reviewer: Assigned → Rubric Review → Feedback | Student | Grade finalized | Not built: "peer_reviewed" is one label on a skill signal (`packages/domain/src/skill-signals.ts`) *(Missing/Parked: No peer-review assignment, rubric or grade finalization flow)* | `DOCUMENTED` (Not built) |
| `J-26` | Career Switcher: Assess → Plan → Transition | P-R | Role transition confirmed | Partial: F-91: `/career` readiness check (stateless) and skill freshness. F-07 enrol: `/learning`. F-08 challenges: `/assessments`. Apply: F-04 on `/jobs/:id` *(Missing/Parked: F-95 (transition plan), F-85 (career pathways and benchmarks) are `FEATURE_MARKET_INSIGHTS` routes, parked, no web screen; F-88 interviews are parked and API only; "role transition confirmed" has no screen or record)* | `IMPLEMENTED` (Partial) |
| `J-27` | Hiring Manager: Define → Assess → Hire → Track | P-S | Post-hire outcome recorded | Partial: A `hiring_manager` member can view jobs and review candidates but not manage jobs (`ORG_ROLE_POLICY`); the hiring team moves applications and records hired or rejected *(Missing/Parked: Define and assess: interview and scorecard routes are parked and API only. Track: the outcome record holds only `hiredAt`, `rejectedAt` and a rejection reason, with no post-hire outcome)* | `IMPLEMENTED` (Partial) |
| `J-28` | Skills Analyst: Analyze → Recommend → Measure | P-T | Learning program impact reported | Not built: Learning-impact routes (`/api/v1/learning/impact/*`) *(Missing/Parked: Parked under `FEATURE_MARKET_INSIGHTS`, no web screen)* | `DOCUMENTED` (Not built) |

### 5.2 Workflows (`WF-01`–`WF-66`) & Workflow Integrity Traces (`WIT-001`–`WIT-025`)

All `66` workflows and `25` integrity traces preserved verbatim from `docs/SSOT.md` §10.6–§10.7:

| Workflow ID | Workflow Name | Terminal Outcome | Integrity Trace (`WIT-*`) | Key Invariant / Safeguard (`SSOT.md` §10.7) |
| --- | --- | --- | --- | --- |
| `WF-01` | Candidate Discovery → Application | Application submitted | `WIT-001` | Idempotency-Key + draft restore |
| `WF-02` | Recruiter Sourcing Pipeline | Shortlist confirmed | `WIT-002` | Tenant-scoped RLS + optimistic locking |
| `WF-03` | Course Enrollment & Completion | Certificate + XP | `WIT-003` | Unique enrollment guard + idempotent XP |
| `WF-04` | Challenge Participation & Scoring | Score recorded | `WIT-004` | Sandbox ≤30s + idempotent score |
| `WF-05` | Application Review & Decision | Hired / rejected | `WIT-005` | Mandatory scorecard precondition |
| `WF-06` | Offer Management & Negotiation | Offer accepted / expired | `WIT-006` | Single active offer constraint |
| `WF-07` | AI Career Assistant Conversation | User-accepted action | `WIT-007` | `<user_content>` sanitization + heuristic fallback |
| `WF-08` | Content Moderation & Enforcement | Resolution logged | `WIT-008` | Append-only queue + two-human review on bans |
| `WF-09` | Subscription Purchase & Upgrade | Active entitlement | `WIT-009` | Webhook signature + idempotent credit |
| `WF-10` | Messaging Thread & Response | Message persisted + ack | `WIT-010` | clientMessageId dedupe + Realtime RLS |
| `WF-11` | XP Earning & Level Progression | Ledger row + level | `WIT-011` | UNIQUE(user_id, reference_type, reference_id) |
| `WF-12` | Onboarding & First-Experience | First meaningful action | `WIT-012` | Resumable onboarding + email verify retry |
| `WF-13` | Reported Content Review | Action logged + appeal window | `WIT-013` | Severity SLA escalation + immutable audit |
| `WF-14` | Invitation & Team Growth | Membership active | `WIT-014` | Unique crypto token + 7-day TTL |
| `WF-15` | Employer Brand Profile Setup | Profile published + verified | `WIT-015` | Domain verification gate |
| `WF-16` | Institutional License Purchase | Pool active + invoice reconciled | `WIT-016` | Idempotency (PO number + Stripe event.id) |
| `WF-17` | Bulk Student Import | Students provisioned + report | `WIT-017` | Validate-then-commit |
| `WF-18` | Batch Course Assignment | Batch enrolled + seats exact | `WIT-018` | Row lock + CHECK used≤total |
| `WF-19` | Media Ingestion & Validation | Media validated + ready | `WIT-019` | Validation states + SSRF allow-list |
| `WF-20` | License Revocation & Seat Reassignment | Seat returned + reassigned | `WIT-020` | Row lock + progress retained |
| `WF-21` | Graduation Transition (B2B2C) | Independent profile active | `WIT-021` | Never auto-convert + transactional |
| `WF-22` | Institutional Renewal | Renewal confirmed | `WIT-022` | Expiry scan job + grace period |
| `WF-23` | Purchase Approval | Purchase approved + PO issued | `WIT-023` | Configurable chain + RBAC per level |
| `WF-24` | Course Publish Review | Approved / rejected with feedback | `WIT-024` | Admin review SLA ≤72h + max 3 rejections |
| `WF-25` | Course Purchase & Enrolment | Enrolled | `WIT-025` | Webhook-owned fulfillment |
| `WF-26` | Coupon Redemption | Discount applied | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-27` | Refund Request → Review → Refund/Deny | Refunded / denied | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-28` | Instructor Payout Settlement | Payout paid | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-29` | Quiz Attempt & Grading | Grade recorded | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-30` | Assignment Submit → Grade / Peer Review | Grade finalized | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-31` | Path Enrolment & Progression | Path completed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-32` | Contest Lifecycle | Results published | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-33` | Certification Exam Attempt | Pass / fail / expired | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-34` | Post Publish → Feed Distribution | Post visible in feed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-35` | Newsletter Issue Send | Sent / paused | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-36` | Company Review Moderation | Published / removed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-37` | Salary Report Aggregation | Aggregated | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-38` | Recommendation Request → Give → Accept → Display | Displayed / declined | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-39` | Outreach Credit Send → Reply → Refund | Replied / expired | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-40` | Profile View Logging | Logged per privacy mode | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-41` | LinkedIn Migration Import | Native account complete | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-42` | Skill Gap Assessment → Learning Plan | Learning plan activated | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-43` | Career Readiness Evaluation | Readiness score computed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-44` | Salary Data Submission → Aggregation | Aggregated | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-45` | Technical Interview Assessment | Assessment completed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-46` | Interview Recording + AI Feedback | Feedback report generated | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-47` | Skill Evidence Issuance | Credential verified | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-48` | Contribution Verification | Commit impact verified | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-49` | Peer Mentorship Match → Session | Session completed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-50` | Expert Network Call Request | Call concluded | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-51` | Custom Assessment Creation → Deployment | Assessment live | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-52` | Post-Hire Outcome Tracking | Outcome recorded | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-53` | Certification Exam Attempt | Pass/fail/expired | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-54` | Emerging Skill Detection → Publication | New skill added to taxonomy | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-55` | Warm Introduction Request → Delivery | Intro delivered | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-56` | Application Feedback → Learning Loop | Improvement action | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-57` | Skill Freshness → Re-verification | Freshness restored | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-58` | Referral Request → Hire | Referral outcome | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-59` | Alumni Network Join → Connect | Alumni connection | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-60` | Reputation Signal → Score Update | Score recomputed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-61` | Recommendation → Acceptance → Learning | Feedback loop | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-62` | Activity Tracking → Discovery | Behavioral signal | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-63` | Interview Prep → Session → Feedback | Prep completed | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-64` | Adaptive Learning → Mastery | Skill mastered | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-65` | PDP Goal → Milestone → Achievement | Goal achieved | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |
| `WF-66` | Internal Mobility Match → Transition | Internal move | `—` | `DOCUMENTED` (`SSOT.md` §10.6) |

### 5.3 Canonical Business Rules (`BR-01`–`BR-35`, `BR-036`–`BR-248`) & Migration Rules (`MIG-01`–`MIG-08`)

Preserves exact two-digit labels for `BR-01`–`BR-35` (35 rules, per `C-9` and `scripts/docs_governance.py`) and three-digit labels for `BR-036`–`BR-248` (213 rules = **248 total `BR-*`**) plus **`MIG-01`–`MIG-08`** (8 rules). Source & test citation counts come from [`../mindmap/quality/DOC_CODE_RECONCILIATION.md`](../../../mindmap/quality/DOC_CODE_RECONCILIATION.md) §6.

| Rule ID | Canonical Rule Text (`BUSINESS_RULE_REGISTRY.md`) | Code / Test Citation (`DOC_CODE_RECONCILIATION.md`) | Canonical Status |
| --- | --- | --- | --- |
| `BR-01` | Only `ROLE_RECRUITER`/`ROLE_ADMIN` may create/edit job postings | Code: 2 MOD (domain/job-templates, domain/jobs); Tests: unit/job-templates-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/job-templates.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/job-templates.spec.ts ✓, unit/registry-id-tags.test.ts ✓ | `VERIFIED` |
| `BR-02` | Only `ROLE_USER` may submit applications; recruiters may not apply | Code: 2 MOD (domain/application-drafts, domain/applications); Tests: unit/application-drafts-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/application-drafts.test.ts ✓, integration/jobs-applications.test.ts ✓ | `VERIFIED` |
| `BR-03` | Candidates review own applications only; recruiters all for their companies | Code: 1 MOD (domain/applications); Tests: integration/technical-interview.test.ts ✓ | `VERIFIED` |
| `BR-04` | Only recruiters/admins create scorecards and notes | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-05` | User edits own profile only; admin any | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-06` | Flags, audit, settings, user mgmt, moderation are admin-only | Code: 2 MOD (domain/admin, domain/settings); Tests: unit/admin-domain.test.ts ✓, unit/settings-domain.test.ts ✓, integration/admin.test.ts ✓, integration/settings.test.ts ✓, e2e/analytics.spec.ts ✓ | `VERIFIED` |
| `BR-07` | Billing actions available to recruiters, not users/admins | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-08` | Route-level RBAC matches shared route registry | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-09` | Domain-level authorization backs state-changing commands | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-10` | Job publish-readiness rule server-validated | Code: none; Tests: e2e/assessment-lms.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-11` | Job lifecycle: draft→pending_approval→approved→scheduled→published→paused→closed→archived | Code: 1 MOD (domain/jobs); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | `VERIFIED` |
| `BR-12` | Recruiters update/publish/archive only own-company jobs | Code: 3 MOD (domain/application-feedback, domain/job-templates, domain/jobs); Tests: unit/application-feedback-domain.test.ts ✓, unit/job-templates-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/application-feedback.test.ts ✓, integration/job-templates.test.ts ✓, integration/jobs-applications.test.ts ✓ (+3) | `VERIFIED` |
| `BR-13` | Hidden jobs are client-preference; reversible | Code: none; Tests: e2e/messaging-notifications-ai.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-14` | Saved-search digest runs as service-owned/audited scheduler | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-15` | No duplicate ACTIVE application per user per job (partial UNIQUE + 90-day cooldown post-terminal) | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, pg/core-persistence.test.ts ✓, e2e/application-drafts.spec.ts ✓, e2e/mutation-feedback.spec.ts ✓ | `CONFLICTED` |
| `BR-16` | No applications to closed/unavailable jobs | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | `VERIFIED` |
| `BR-17` | Application lifecycle server-owned append-only | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-18` | Application drafts autosave 30s; recoverable; versions retained | Code: 1 MOD, 1 SVC (domain/application-drafts, apps/api/src/storage/application-draft-store.ts); Tests: unit/application-drafts-domain.test.ts ✓, integration/application-drafts.test.ts ✓, e2e/application-drafts.spec.ts ✓ | `VERIFIED` |
| `BR-19` | Candidate notes/scorecards recruiter-scoped; never candidate-visible | Code: 1 MOD (domain/applications); Tests: integration/core-notifications.test.ts ✓ | `VERIFIED` |
| `BR-20` | Status-event history append-only | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-21` | Lesson completion idempotent | Code: none; Tests: integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-22` | Lesson prerequisites gate progression | Code: 1 MOD, 1 SCR (domain/lms, /learning/:id); Tests: unit/lms-domain.test.ts ✓, unit/web-course.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | `VERIFIED` |
| `BR-23` | Course completion → certificate + XP bonus | Code: 2 MOD (domain/evidence, domain/lms); Tests: unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | `VERIFIED` |
| `BR-24` | Challenge language allowlist; execution limits per TD-05 | Code: 1 MOD (domain/assessment); Tests: unit/challenges-assessment-domain.test.ts ✓ | `VERIFIED` |
| `BR-25` | XP idempotent UNIQUE(user_id, reference_type, reference_id); daily cap **200 XP/day** | Code: 2 MOD (domain/assessment, domain/gamification); Tests: unit/challenges-assessment-domain.test.ts ✓, unit/gamification-domain.test.ts ✓, integration/gamification.test.ts ✓, e2e/assessment-lms.spec.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, unit/xp-awarder.test.ts ✓ | `VERIFIED` |
| `BR-26` | Resume exports append-only; artifact soft-delete | Code: 1 MOD, 1 SVC (domain/resumes, apps/api/src/storage/resume-store.ts); Tests: unit/database-migrations.test.ts ✓, unit/resumes-domain.test.ts ✓, integration/resumes.test.ts ✓, e2e/resumes-networking-portfolio.spec.ts ✓ | `VERIFIED` |
| `BR-27` | Analytics metadata whitelist-only; no raw text/tokens/secrets | Code: 1 MOD (domain/analytics); Tests: unit/analytics-domain.test.ts ✓, integration/analytics.test.ts ✓, e2e/analytics.spec.ts ✓ | `VERIFIED` |
| `BR-28` | Admin status distinguishes live/inferred/degraded/not-configured | Code: 1 MOD (domain/admin); Tests: unit/admin-domain.test.ts ✓, integration/admin.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | `VERIFIED` |
| `BR-29` | Admin actions: confirmation + audit + rollback | Code: 1 MOD (domain/admin); Tests: unit/admin-domain.test.ts ✓, integration/admin.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | `VERIFIED` |
| `BR-30` | Extension data stays in chrome.storage.local; no sync/fetch/network | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-31` | Schedulers dry-run default; idempotent delivery keys | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-32` | Subscription state webhook-owned | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-33` | AI drafts never auto-commit to records | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-34` | T&S report lifecycle pending→under_review→resolved/dismissed | Code: 1 MOD (domain/moderation); Tests: unit/moderation-domain.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | `VERIFIED` |
| `BR-35` | SUPERSEDED — closures cited in SSOT §10.19 (ADR-029) | Code: none; Tests: unit/registry-id-tags.test.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-036` | Jobs require approved org + verified owner | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-037` | Applications require ≥70% profile | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-038` | Candidates may apply only to open jobs | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | `VERIFIED` |
| `BR-039` | Duplicate applications prevented (DB + app) | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/jobs-applications.spec.ts ✓ | `VERIFIED` |
| `BR-040` | Recruiters access only their org's applications | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/jobs-applications.spec.ts ✓ | `VERIFIED` |
| `BR-041` | Strict application state machine | Code: 1 MOD (domain/applications); Tests: unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | `VERIFIED` |
| `BR-042` | Offers require completed HM-scoped scorecard review | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-043` | Resumes are scanned for viruses before text extraction | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-044` | Extracted resume text encrypted at rest | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-045` | Rejection emails sent with configurable delay (default 24h) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-046` | Course enrollments unique per (user, course) for active status | Code: 1 MOD (domain/lms); Tests: unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | `VERIFIED` |
| `BR-047` | Module progress strictly sequential | Code: 1 MOD, 1 SCR (domain/lms, /learning/:id); Tests: unit/lms-domain.test.ts ✓, unit/web-course.test.ts ✓, integration/lms-courses.test.ts ✓ | `VERIFIED` |
| `BR-048` | Course completion requires passing final assessment (≥70%) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-049` | Challenge submissions run in isolated sandbox | Code: 1 MOD (domain/assessment); Tests: unit/challenges-assessment-domain.test.ts ✓, integration/challenges-assessment.test.ts ✓ | `VERIFIED` |
| `BR-050` | Sandbox execution has hard resource limits (30s CPU, 512MB RAM, 1GB disk) | Code: 1 MOD (domain/challenges); Tests: none | `IMPLEMENTED` |
| `BR-051` | Challenge test cases split: public + hidden | Code: 2 MOD (domain/assessment, domain/challenges); Tests: unit/challenges-assessment-domain.test.ts ✓, integration/challenges-assessment.test.ts ✓ | `VERIFIED` |
| `BR-052` | Plagiarism detection runs asynchronously | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-053` | Badges minted only upon verified milestone completion | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-054` | Referral rewards pay out after referred candidate's first verified hire | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-055` | Subscription changes apply at period boundary (or prorated) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-056` | Entitlements derive from active subscription only | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-057` | Jobs auto-close after expiry (configurable, default 60 days) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-058` | Applications auto-archive after 90 days in submitted | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-059` | Moderation flags expire after 7 days if not actioned | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-060` | XP transactions unique per (user, reference_type, reference_id) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-061` | Profile completeness ≥70% gate for job applications | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-062` | Verified organizations receive accelerated job approval | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-063` | Candidates may request data export; delivered within 30 days | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-064` | Recruiters see verified signals on candidate profiles | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-065` | AI output presentation follows capability-specific evaluation and uncertainty policy; no universal confidence threshold is assumed (SSOT wording, ADR-029) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-066` | AI outputs that fail the capability-specific quality/evaluation gate are suppressed or routed to human/non-AI fallback (SSOT wording, ADR-029) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-067` | All admin actions are audit-logged | Code: 1 MOD, 1 SVC (domain/admin, apps/api/src/storage/index.ts); Tests: unit/admin-domain.test.ts ✓, integration/admin.test.ts ✓, pg/admin-audit.test.ts ✓ | `VERIFIED` |
| `BR-068` | Account termination requires Platform Admin dual approval | Code: 2 MOD, 1 SVC (domain/admin, domain/moderation, apps/api/src/storage/moderation-store.ts); Tests: unit/admin-domain.test.ts ✓, unit/moderation-domain.test.ts ✓, integration/admin.test.ts ✓, integration/moderation.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, e2e/moderation.spec.ts ✓ | `VERIFIED` |
| `BR-069` | Interviewer inactivity auto-escalation: 7 business days → HM escalation; 14 days → auto-transition stale_withdrawn | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-070` | Candidate non-response auto-release: 5 business days → reminders; 8 days → candidate_unresponsive | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-071` | Abandoned requisition protection: >21 calendar days → review; 30 days → auto-pause + billing credit | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-072` | Managed learners access course only while org holds unexpired assigned seat | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-073` | Seat revocation triggers 7-day grace; in-progress assessments never interrupted | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-074` | Seat consumption atomic; last-seat concurrency never oversells | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-075` | Revoked seat returns to pool; learner progress and certificates retained | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-076` | Graduation transition retains all verified signals and severs FERPA-restricted records | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-077` | Bulk imports require dry-run validation preview; no silent partial imports | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-078` | Faculty/Proctor hold no org-level billing, licensing, or user-management privileges | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-079` | Employer-facing student showcases require recorded, revocable consent | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-080` | Every org-owned record scoped by `organization_id`; cross-tenant reads prohibited | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-081` | Institutional pricing tiers configurable per course/package; never hard-coded | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-082` | Course-access authorization server-side: org + learner + license + enrollment + validity | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-083` | External media validated before publication; invalid/private/embed-blocked rejected | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-084` | Provider embedding restrictions never bypassed; protected content never downloaded | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-085` | Provider capabilities determine available playback/completion settings | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-086` | Broken external provider isolated to affected content item; course remains functional | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-087` | Platform stores learner progress even for externally hosted playback where trackable | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-088` | Unsupported providers produce explicit errors, never silent broken embeds | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-089` | Authors attest right to use external content before publication | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-090` | Org provider allowlists enforced server-side | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-091` | Course submission requires ≥5 lessons and ≥30 min total content | Code: 1 MOD (domain/lms); Tests: unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | `CONFLICTED` |
| `BR-092` | Course requires ≥1 video or text lesson (no quiz-only courses) | Code: 1 MOD (domain/lms); Tests: unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | `VERIFIED` |
| `BR-093` | Structural edits to a published course require a new version | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-094` | Free-preview lessons ≤20% of course content | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-095` | Rating requires ≥20% course progress and verified enrolment | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-096` | Category assignment required before submission | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-097` | Instructor must have an approved profile before publishing | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-098` | Course image ≥750×422, ≤4MB | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-099` | Coupon cannot reduce price below platform minimum | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-100` | Refund window 30 days from purchase (configurable), pro-rated after | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-101` | Instructor earnings = 70% of net revenue after platform commission (configurable) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-102` | Course announcements limited to 1/day/course | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-103` | Peer review requires ≥2 completed reviews per submission | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-104` | Instructor cannot review or rate own course | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-105` | Course version preserves existing student progress | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-106` | Learning-path courses complete in declared order when sequenced | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-107` | Quiz attempts bounded by configured max; practice quizzes unlimited | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-108` | Graded quiz contributes to course grade; passing score configurable | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-109` | Final exam cumulative; required for course completion when configured | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-110` | Program certificate issued only when all required path courses complete | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-111` | Assignment late submission flagged, graded per instructor policy | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-112` | Auto-grading for code assignments reuses the challenge sandbox | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-113` | Question-bank reuse preserves per-attempt snapshots (no retroactive edits) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-114` | Course archive/unpublish preserves enrolled-student access per policy | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-115` | All course purchases are idempotent and webhook-owned | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-116` | One reaction per user per target; changeable, never additive | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-117` | One repost per user per post | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-118` | Post edits retain an "edited" marker and version history | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-119` | Comment authors and post authors may moderate; authors may disable comments | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-120` | Mentions notify only if the recipient allows mentions | Code: 1 MOD (domain/notifications); Tests: unit/notifications-domain.test.ts ✓, integration/notifications.test.ts ✓, e2e/messaging-notifications-ai.spec.ts ✓ | `VERIFIED` |
| `BR-121` | Follows unique; blocked/muted targets cannot be followed | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-122` | Post visibility enforced server-side (public/connections/org/private) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-123` | Newsletter subscriptions opt-in only; one-click unsubscribe (RFC 8058) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-124` | Feed must always offer a chronological view; ranking factors disclosed on demand | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-125` | UGC passes pre-publish abuse scan; post rate limits per actor | Code: 1 MOD (domain/moderation); Tests: unit/moderation-domain.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | `VERIFIED` |
| `BR-126` | Sponsored content labelled as sponsored; never undisclosed in organic ranking | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-127` | Mute hides content without unfollowing and without notifying the muted party | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-128` | Minors (16+) get private-by-default profiles and restricted outreach | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-129` | Outreach credit consumed on send to a non-connection; refunded on reply within 7 days | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-130` | Outreach weekly caps: 20 (Pro), 50 (Team), custom (Enterprise) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-131` | Endorsements require an existing connection | Code: 1 MOD (domain/peer-credibility); Tests: unit/peer-credibility-domain.test.ts ✓, integration/erasure-ephemeral.test.ts ✓, integration/peer-credibility.test.ts ✓, integration/privacy-boundaries.test.ts ✓ | `VERIFIED` |
| `BR-132` | Written recommendations display only after recipient acceptance | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-133` | Profile-view logging honours the viewer's privacy mode | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-134` | Identity-verification badges only via approved partners; failure never blocks core use | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-135` | Salary aggregates displayed only with reports from ≥10 different people for a role/location cell ([ADR-028](../../../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-136` | Anonymous reviews hide identity from employer and public, never from Platform Admin/legal | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-137` | Company responses are appended, never edit the original review | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-138` | Interview questions require moderation before public display | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-139` | Contest submissions locked at server-authoritative end time; clock skew never extends | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-140` | Certification exam pass requires the configured score in a single attempt (retake policy configurable) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-141` | Skills taxonomy curated by Platform Admin; no user can create canonical skills | Code: 1 SVC (apps/api/src/storage/skill-relationship-store.ts); Tests: unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | `VERIFIED` |
| `BR-142` | Skill relationships are directional: `prerequisite_of`, `subskill_of`, `supersedes` | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-143` | Correlations (`correlates_with`) are bidirectional and computed statistically | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-144` | Every course, challenge, job, and candidate skill tag MUST reference a canonical skill | Code: none; Tests: unit/job-templates-domain.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/job-templates.test.ts ✓, e2e/job-templates.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-145` | Skill market signals update daily from aggregated data | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-146` | Skill graph traversal depth bounded (max 5 hops) | Code: 1 MOD (domain/skills); Tests: unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | `VERIFIED` |
| `BR-147` | Skill relationships must be acyclic for `prerequisite_of` (validated at write time) | Code: 1 MOD, 1 SVC (domain/skills, apps/api/src/storage/skill-relationship-store.ts); Tests: unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | `VERIFIED` |
| `BR-148` | Emerging skills require minimum 5 independent signals before taxonomy promotion | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-149` | Credentials are append-only; revocation creates a new record with `revoked_at` | Code: 1 MOD (domain/evidence); Tests: unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | `VERIFIED` |
| `BR-150` | Every credential has a public verification URL (no PII exposed) | Code: 2 MOD (domain/evidence, domain/lms); Tests: unit/certificate-verification-domain.test.ts ✓, unit/evidence-skills-domain.test.ts ✓, unit/lms-domain.test.ts ✓, integration/certificate-verification.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/lms-courses.test.ts ✓ (+3) | `VERIFIED` |
| `BR-151` | Credential evidence links are immutable once issued | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-152` | Endorsement weights derive from endorser's verified reputation + relationship proximity | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-153` | Anonymous endorsements are not permitted (P-01) | Code: none; Tests: unit/peer-credibility-domain.test.ts ✓, integration/peer-credibility.test.ts ✓, e2e/peer-credibility.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-154` | Appeal path exists for disputed credentials; SLA ≤7 days | Code: 2 MOD (domain/lms, domain/moderation); Tests: unit/certificate-verification-domain.test.ts ✓, unit/moderation-domain.test.ts ✓, integration/certificate-verification.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | `CONFLICTED` |
| `BR-155` | Privacy-preserving proofs allow skill verification without revealing full profile | Code: 2 MOD (domain/evidence, domain/lms); Tests: unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/evidence-skills.spec.ts ✓ | `VERIFIED` |
| `BR-156` | Credential issue requires underlying achievement verified by platform activity | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-157` | Career outcome tracking requires explicit user opt-in | Code: 1 MOD (domain/career-trajectory); Tests: unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | `VERIFIED` |
| `BR-158` | Aggregated career data requires `min_cohort_k` for display: k ≥ 10 different people by default; stricter feature values stay (career benchmarks 20, BR-160) ([ADR-028](../../../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) | Code: 1 MOD (domain/career-trajectory); Tests: none | `IMPLEMENTED` |
| `BR-159` | Individual career transitions visible only to the user | Code: 1 MOD (domain/career-trajectory); Tests: unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | `VERIFIED` |
| `BR-160` | Progression benchmarks by role require ≥20 data points to publish | Code: 1 MOD (domain/career-trajectory); Tests: unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | `VERIFIED` |
| `BR-161` | Salary progression tracked separately from base salary | Code: 1 MOD (domain/career-trajectory); Tests: unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | `VERIFIED` |
| `BR-162` | Career graph updates do not retroactively alter historical benchmarks | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-163` | Career path recommendations must disclose data sources and confidence intervals | Code: 1 MOD (domain/career-trajectory); Tests: unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | `VERIFIED` |
| `BR-164` | Reputation score is derived, never manually set | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-165` | Reputation is skill-specific | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-166` | Time-decay: signals older than 24 months count less | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-167` | Reputation is private by default; recruiter visibility requires candidate consent or active application | Code: none; Tests: integration/reputation-engine.test.ts ✓, integration/reputation-visibility.test.ts ✓, e2e/reputation-engine.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-168` | Reputation signals are auditable | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-169` | Interview recording requires dual consent | Code: 1 MOD, 1 SVC (domain/technical-interview, apps/api/src/storage/interview-store.ts); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `VERIFIED` |
| `BR-170` | Recordings encrypted at rest; retention ≤90 days unless extended | Code: 1 MOD (domain/technical-interview); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `VERIFIED` |
| `BR-171` | AI feedback is advisory; never a hiring decision input without human review | Code: 1 MOD (domain/technical-interview); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `VERIFIED` |
| `BR-172` | AI analysis excludes protected attributes | Code: 1 MOD (domain/technical-interview); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `VERIFIED` |
| `BR-173` | Interview questions are company-scoped; not visible to candidates before assessment | Code: 1 MOD (domain/technical-interview); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, security/core-authz.test.ts ✓, e2e/technical-interview.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓, pg/interviews.test.ts ✓ | `VERIFIED` |
| `BR-174` | Assessment scores are append-only; changes are compensating entries | Code: 1 MOD (domain/technical-interview); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `VERIFIED` |
| `BR-175` | Live coding environment reuses the challenge sandbox | Code: none; Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-176` | Comparison across candidates uses structured rubrics, never free-form scores | Code: 1 MOD, 1 SVC (domain/technical-interview, apps/api/src/storage/interview-store.ts); Tests: unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, security/core-authz.test.ts ✓, e2e/technical-interview.spec.ts ✓, pg/interviews.test.ts ✓ | `VERIFIED` |
| `BR-177` | Salary reports require verification: self-reported (0.5) or verified via employment (1.0) | Code: 1 MOD, 1 SVC (domain/salary-intelligence, apps/api/src/storage/salary-store.ts); Tests: unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | `VERIFIED` |
| `BR-178` | Aggregated salary data requires verified reports from k ≥ 10 different people per cell; a caller can raise the threshold, never lower it ([ADR-028](../../../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) | Code: 1 MOD (domain/salary-intelligence); Tests: unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | `VERIFIED` |
| `BR-179` | Salary data displayed in minor units + ISO-4217 currency | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-180` | Company-specific salary data shown only if company has ≥3 reports OR opted in | Code: 1 MOD (domain/salary-intelligence); Tests: unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | `CONFLICTED` |
| `BR-181` | Users may withdraw their salary submission at any time | Code: 1 MOD (domain/salary-intelligence); Tests: unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | `VERIFIED` |
| `BR-182` | Salary intelligence updates quarterly; historical data versioned | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-183` | Equity data (F-98) separately aggregated from salary | Code: 1 MOD, 1 SVC (domain/salary-intelligence, apps/api/src/storage/salary-store.ts); Tests: unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | `VERIFIED` |
| `BR-184` | Recommendation factors must be disclosed ("why am I seeing this?") | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-185` | Recommendations never use protected attributes | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-186` | Users can dismiss recommendations; dismissals train the model | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-187` | Recommendations may not include promoted content without explicit "sponsored" label | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-188` | Recommendation engine must be replaceable without breaking downstream features | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-189` | Course outcome correlation requires ≥30 enrolled learners with measurable outcomes | Code: 1 MOD (domain/learning-impact); Tests: unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | `VERIFIED` |
| `BR-190` | Individual learner outcomes are never exposed without consent | Code: 1 MOD (domain/learning-impact); Tests: unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | `VERIFIED` |
| `BR-191` | Course quality scores derived from outcomes visible to instructors, not publicly ranked | Code: none; Tests: integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-192` | Learning impact analytics do not create incentives to lower standards | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-193` | Correlation is not causation — all outcome claims labelled as correlational | Code: 1 MOD (domain/learning-impact); Tests: unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | `VERIFIED` |
| `BR-194` | Peer mentorship sessions have a 30-day inactivity auto-close | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-195` | Expert network calls may be paid; platform takes a transparent fee | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-196` | Industry hubs must have ≥3 active contributors to display | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-197` | Resume parsing never auto-applies changes without user review | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-198` | Custom assessments must be approved by Platform Admin before deployment | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-199` | Candidate comparison requires verified profiles only | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-200` | DE&I analytics use aggregated data only; individual demographic data never stored | Code: 2 MOD (domain/talent-pool-intelligence, domain/talent-segmentation); Tests: unit/talent-pool-intelligence-domain.test.ts ✓, unit/talent-segmentation-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, integration/talent-segmentation.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓, e2e/talent-segmentation.spec.ts ✓ | `VERIFIED` |
| `BR-201` | Post-hire analytics require employer consent and are aggregate-only | Code: none; Tests: unit/talent-pool-intelligence-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-202` | Badge marketplace prohibits paid badges; all badges earned | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-203` | Mobile-first application must maintain feature parity with desktop | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-204` | Accessibility is a release gate; WCAG 2.2 AA mandatory | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-205` | API access requires enterprise tier; rate-limited per CON-006 | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-206` | Emerging skills require platform-wide adoption before taxonomy promotion | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-207` | Job market analytics require k ≥10 data points per geographic cell | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-208` | All new AI-powered features inherit AI safety rules SSOT §15.10 (ADR-029) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-209` | Introducer consent required for each introduction | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-210` | Max path depth = 4 | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-211` | Max 10 intro requests/week/user | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-212` | Introducer can opt out of intro services | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-213` | Target can block all intro requests | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓ | `VERIFIED` |
| `BR-214` | Introduction messages separate from cold outreach | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-215` | Paths visible only to requester | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-216` | No path suggestion for blocked users | Code: 1 MOD (domain/warm-introductions); Tests: unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | `VERIFIED` |
| `BR-217` | Minimum reason category required on rejection | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | `VERIFIED` |
| `BR-218` | Feedback delivered within 7 days of decision | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-219` | Feedback visible only to candidate | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | `VERIFIED` |
| `BR-220` | Aggregate insights use k ≥10 | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓ | `VERIFIED` |
| `BR-221` | AI drafts require human review before sending | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓ | `VERIFIED` |
| `BR-222` | Candidate can request feedback if not provided (30-day window) | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓ | `VERIFIED` |
| `BR-223` | Negative feedback must include actionable element | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | `VERIFIED` |
| `BR-224` | Feedback templates org-configurable | Code: 1 MOD (domain/application-feedback); Tests: unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | `VERIFIED` |
| `BR-225` | Freshness score computed nightly, immutable per day | Code: 1 MOD, 1 SVC (domain/skill-decay, apps/api/src/storage/skill-freshness-store.ts); Tests: unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | `VERIFIED` |
| `BR-226` | Decay curves per skill category, admin-configurable | Code: 1 MOD (domain/skill-decay); Tests: unit/skill-decay-domain.test.ts ✓ | `VERIFIED` |
| `BR-227` | Freshness <20 demotes to self-reported | Code: 1 MOD (domain/skill-decay); Tests: unit/skill-decay-domain.test.ts ✓ | `VERIFIED` |
| `BR-228` | Re-verification restores freshness to 100 | Code: 1 MOD (domain/skill-decay); Tests: unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | `VERIFIED` |
| `BR-229` | Self-attestation counts 0.5× | Code: 1 MOD (domain/skill-decay); Tests: unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | `VERIFIED` |
| `BR-230` | Freshness visible to candidate always; recruiter-visible only with consent | Code: none; Tests: integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-231` | Market drift alerts opt-in | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-232` | Freshness stored historically (time-series) | Code: 1 SVC (apps/api/src/storage/skill-freshness-store.ts); Tests: unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | `VERIFIED` |
| `BR-233` | Max 3 referral requests per 30 days per candidate | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `VERIFIED` |
| `BR-234` | Referrer consent required per request | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `VERIFIED` |
| `BR-235` | Referral tag visible to recruiter (priority signal) | Code: none; Tests: integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `DOCUMENTED` (Cited by test only) |
| `BR-236` | Referral rewards follow org policy; XP default | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `VERIFIED` |
| `BR-237` | System verifies referrer's employment | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `VERIFIED` |
| `BR-238` | No referral request from blocked user | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓ | `VERIFIED` |
| `BR-239` | Referrer max 20 referrals/quarter | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓ | `VERIFIED` |
| `BR-240` | Referral attribution tracked 12 months | Code: 1 MOD (domain/referral-requests); Tests: unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | `VERIFIED` |
| `BR-241` | Affiliation verified (email domain or institutional seat) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-242` | Alumni discovery respects privacy settings | Code: 1 MOD (domain/settings); Tests: none | `IMPLEMENTED` |
| `BR-243` | Alumni group default-join, opt-out allowed | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-244` | Alumni job postings must be from verified alumni | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-245` | Alumni mentorship opt-in | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-246` | No cross-institution data leakage | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-247` | Graduated students retain alumni status | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `BR-248` | Alumni networks public or private (institution choice) | Code: none; Tests: none | `DOCUMENTED` (`UNVERIFIED`) |
| `MIG-01` | Imported data becomes project-owned; user may edit/delete/replace/export | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-02` | Migration is one-way and user-initiated; no continuous sync by default | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-03` | Migration never auto-publishes; imported posts land as drafts | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-04` | Imported skills are self-reported until natively verified | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-05` | Connection graphs are never imported; hashed-email mutual-consent discovery only, hashes TTL-bound | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-06` | Provider tokens server-side, short-lived, revocable; disconnect purges tokens + raw archive | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-07` | External provider IDs are never primary keys, auth claims, URLs, or analytics keys | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |
| `MIG-08` | Every provider surface is feature-flagged and removable without core schema change | `packages/domain/src/imports.ts`, `apps/api/src/import-routes.ts` (`MIG-01..04` v1); `T-030` v2 planned | `VERIFIED` (`MIG-01..04`) / `DOCUMENTED` (`MIG-05..08`) |

---

## 6. `L9` Implementation & `L10` Verification Rollup

- **`L9` Implementation (`APP-*`, `PKG-*`, `IMPL-*`, `DB-*`):** Full inventory of `3` apps (`apps/web`, `apps/api`, `apps/worker`), `6` workspace packages (`config`, `contracts`, `domain`, `observability`, `testing`, `ui`), `33` web pages, `34` `*-routes.ts` + `server.ts` + `billing-stripe.ts`, `25` `storage/*.ts`, `180` `DURABLE_ROUTES` / `12` `STATELESS_ROUTES` / `121` `PARKED_ROUTES` across `9` keys, and `118` unique DB tables (`119` `CREATE TABLE` statements) across `68` migrations is documented in [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md).
- **`L10` Verification (`TEST-*`, `CI-*`, `GAP-*`, `SSOT-GAP-*`, `T-*`):** The dated graph snapshot records `312` `.test/.spec` files + `5` suite helpers + `5` `tests/helpers/` + `10` root (`332` total under `tests/`), `7` `scripts/tests/`, `EXECUTION_RESULTS.json` (removed 2026-12-21) (`05ef130b`; the file last recorded `dd1a8cb` before its removal, 2026-12-21), `10` `.github/workflows/*.yml`, `161` `GAP_REGISTER` rows, `38` `SSOT GAP-*` rows and `99` `T-*` entries. The current tracker contains `100` items (`T-001`–`T-100`); the dated graph inventory is documented in [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md).
