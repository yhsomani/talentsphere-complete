# TalentSphere — FEATURE_REGISTRY.md v6.0

## Authority

This file owns the canonical 173-feature identities, names and dependency references, and since 2026-12-22 the current [implementation status](#implementation-status-2026-12-22) of each feature. It is not a release-scope register or an acceptance ledger: [PRD §8](../product/PRD.md#8-ga-scope) owns release scope and [OPERATIONS §8](../quality/OPERATIONS.md#8-release) owns release evidence. When the status here and the code disagree, the code and tests at the commit under review win; correct the row. Older status sources are dated evidence only: the [2026-12-20 product audit](../reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md), the [frozen feature catalog](../mindmap/catalog/FEATURE_CATALOG.md) (code at `e5c598a`) and the [2026-10-21 matrix](../reports/FEATURE_STATUS_2026-10-21.md). Do not present a route, a screen or a priority as proof that a feature is complete.

## Portfolio rule

173 features = capability inventory, not a promise of simultaneous GA scope.

## Canonical register

### 6.1 Baseline & Core Features (F-01 … F-120)

| ID | Feature | Category | P | Phase | Key dependencies |
| --- | --- | --- | --- | --- | --- |
| F-01 | Authentication & Session | Identity | 10 | Ph0 | – |
| F-02 | Landing Page | Shell | 3 | Ph0 | – |
| F-03 | Dashboard (Role-Adaptive) | Shell | 10 | Ph0 | F-01 |
| F-04 | Job Marketplace | Marketplace | 9 | Ph2 | F-01, F-12 |
| F-05 | Post Job Studio | Marketplace | 8 | Ph2 | F-04 |
| F-06 | ATS / Candidate Pipeline | Recruiting | 9 | Ph2–3 | F-04, F-05 |
| F-07 | Learning Management System | Learning | 9 | Ph1 | F-01, F-12 |
| F-08 | Challenges Arena | Assessment | 9 | Ph1 | F-01, F-12 |
| F-09 | Professional Networking | Social | 8 | Ph2 | F-12 |
| F-10 | Direct Messaging | Communication | 10 | Ph0 | F-01 |
| F-11 | AI Career Assistant (Basic) | AI | 8 | Ph1/Ph4 | F-12 |
| F-12 | Profile Management | Identity | 10 | Ph0 | F-01 |
| F-13 | Resume Builder | Identity | 7 | Ph1 | F-12 |
| F-14 | Notification Center | Communication | 10 | Ph0 | F-01 |
| F-15 | Settings | Shell | 10 | Ph0 | F-01 |
| F-16 | Billing & Subscriptions | Monetization | 7 | Ph5 | F-01 |
| F-17 | Admin Console | Governance | 10 | Ph0 | F-01 |
| F-18 | Chrome Extension Companion | Edge | 5 | Ph2 | F-01 |
| F-19 | Product Analytics | Telemetry | 7 | Ph1 | F-01 |
| F-20 | Command Search (⌘K) | Shell | 7 | Ph2 | F-01 |
| F-21 | Error Recovery & Resilience | Shell | 10 | Ph0 | F-01 |
| F-22 | Gamification & XP Ledger | Engagement | 8 | Ph1 | F-07, F-08 |
| F-23 | Leaderboard & Badges | Engagement | 7 | Ph2 | F-22 |
| F-24 | Trust, Safety & Moderation | Safety | 8 | Ph2 | F-01 |
| F-25 | Job Detail View | Marketplace | 7 | Ph2 | F-04 |
| F-26 | Portfolio Showcase | Identity | 8 | Ph1 | F-12 |
| F-27 | Local Resume Match Preview | Edge | 6 | Ph2 | F-18 |
| F-28 | External Job Page Scanner | Edge | 6 | Ph2 | F-18 |
| F-29 | Scheduled Notification Digest | Communication | 7 | Ph2 | F-14 |
| F-30 | Networking Stale-Request Nudges | Engagement | 6 | Ph2 | F-09 |
| F-31 | KPI Aggregation & Rollups | Analytics | 6 | Ph2 | F-19 |
| F-32 | Saved Searches & Job Alerts | Candidate | 7 | Ph2 | F-04 |
| F-33 | Video Interview Rooms | Communication | 8 | Ph3 | F-10 |
| F-34 | Multi-Entity Backend Search | Platform | 7 | Ph2 | F-04, F-07 |
| F-35 | Feature Flag Console | Administration | 6 | Ph2 | F-17 |
| F-36 | Application Draft Autosave | Candidate | 7 | Ph1 | F-04 |
| F-37 | Job Templates | Recruiting | 6 | Ph2 | F-05 |
| F-38 | Legacy Chat Service (DEPRECATED) | Communication | 0 | – | – |
| F-39 | Unified Backend Stub (DEPRECATED) | Platform | 0 | – | – |
| F-40 | Institutional Managed Learning | Institutions | 8 | Ph3 | F-01, F-07 |
| F-41 | Procurement & Seat Licensing | Institutions | 6 | Ph6 | F-40, F-16 |
| F-42 | Provider-Agnostic Media Engine | Platform | 8 | Ph2 | F-07 |
| F-43 | B2B2C Graduation Flywheel | Institutions | 6 | Ph3 | F-40 |
| F-44 | AI Media Enrichment | Learning | 6 | Ph4 | F-42, F-11 |
| F-45 | Proctoring (Third-Party, vendor-gated OD-35) | Learning | 4 | Ph10 | F-40, F-115 |
| F-46 | Institutional Analytics | Institutions | 6 | Ph3 | F-40 |
| F-47 | Faculty Dashboard | Institutions | 6 | Ph3 | F-40 |
| F-48 | OS Shell & Workbench | OS | 4 | Ph2+ | F-01, F-03 |
| F-49 | Automation & Agents | OS | 4 | Ph3+ | F-48 |
| F-50 | Institutional Course Marketplace | Institutions | 6 | Ph3 | F-40, F-42 |
| F-51 | Media Health Monitoring | Platform | 6 | Ph4 | F-42 |
| F-52 | Certificate Verification | Verification | 8 | Ph3 | F-07 |
| F-53 | Professional Social Graph & Feed | Networking | 5 | Ph8 | F-12 |
| F-54 | Content Publishing | Networking | 5 | Ph8 | F-12 |
| F-55 | Groups & Communities | Community | 5 | Ph8 | F-53 |
| F-56 | Organization & Institution Pages | Recruiting | 5 | Ph8 | F-12, F-40 |
| F-57 | Events & Webinars | Community | 5 | Ph8 | F-53 |
| F-58 | Written Recommendations | Networking | 6 | Ph8 | F-53 |
| F-59 | Outreach Credits (TalentMail) | Recruiting | 5 | Ph8 | F-10 |
| F-60 | Profile Views & Privacy Controls | Networking | 6 | Ph8 | F-12 |
| F-61 | Premium Candidate Tier (OD-34 gated) | Business | 4 | Ph10+ | F-60 |
| F-62 | Sponsored Content (NOT RECOMMENDED) | Business | 0 | Ph10+ | – |
| F-63 | Business-Development Graph (NOT RECOMMENDED) | Intelligence | 0 | Ph10+ | – |
| F-64 | LinkedIn Migration Engine | Integration | 5 | Ph1/2 | F-12 |
| F-65 | LinkedIn Decoupling & Independence | Foundation | 8 | Ph1/2 | F-64 |
| F-66 | Course Creation Studio | Learning | 8 | Ph7 | F-07, F-42 |
| F-67 | Categories, Discovery & Comparison | Learning | 6 | Ph7 | F-07, F-145 |
| F-68 | Quizzes, Practice Tests & Final Exams | Learning | 8 | Ph7 | F-07 |
| F-69 | Assignments & Peer Review | Learning | 8 | Ph7 | F-07 |
| F-70 | Learning Paths, Programs & Specializations | Learning | 8 | Ph7 | F-07, F-66 |
| F-71 | Course Q&A, Discussions, Notes | Learning | 6 | Ph7 | F-07 |
| F-72 | Course Reviews & Ratings | Learning | 6 | Ph7 | F-07 |
| F-73 | Course Commerce | Learning | 6 | Ph7 | F-07, F-16 |
| F-74 | Instructor Platform | Learning | 6 | Ph7 | F-07, F-66 |
| F-75 | Employer Insights | Intelligence | 7 | Ph9 | F-12, F-56 |
| F-76 | Coding Contests & Live Leaderboards | Assessment | 5 | Ph9 | F-08 |
| F-77 | Skill Certification Exams | Assessment | 8 | Ph3 | F-08 |
| F-78 | Practice Sets & Interview Prep | Learning | 5 | Ph9 | F-08 |
| F-79 | Articles & Newsletters | Networking | 5 | Ph8 | F-54 |
| F-80 | Profile Enhancements | Profile | 6 | Ph1/Ph8 | F-12 |
| F-81 | Identity Verification | Verification | 3 | Ph9 | F-12 |
| F-82 | Student Learning Analytics | Analytics | 6 | Ph7 | F-07 |
| F-83 | Admin Platform Expansion | Administration | 3 | Ph8 | F-17 |
| F-84 | Skills Graph & Taxonomy | Platform | 10 | Ph1–2 | F-12, F-07, F-08 |
| F-85 | Career Graph & Progression | Intelligence | 9 | Ph3 | F-12, F-04, F-06, F-84 |
| F-86 | Salary Intelligence | Intelligence | 9 | Ph3 | F-04, F-06, F-56 |
| F-87 | Interview Experience Repository | Candidate | 7 | Ph4 | F-04, F-56, F-88 |
| F-88 | Technical Interview Platform | Hiring | 9 | Ph3 | F-08, F-33, F-06 |
| F-89 | Contribution Verification System | Verification | 5 | Ph8 | F-26, F-12 |
| F-90 | Peer Mentorship & Advisor Network | Community | 5 | Ph4 | F-12, F-10, F-55 |
| F-91 | Career Readiness Assessment | Career | 9 | Ph2 | F-84, F-08, F-12 |
| F-92 | Advanced Recruiter Search | Recruiting | 9 | Ph3 | F-12, F-34, F-08, F-96 |
| F-93 | Interview Video Recording & AI Feedback | Hiring | 7 | Ph4 | F-33, F-06, F-88 |
| F-94 | Verified Work History & References | Verification | 7 | Ph3 | F-12, F-58 |
| F-95 | Career Transition Planning | Career | 7 | Ph4 | F-84, F-91, F-07 |
| F-96 | Skill Evidence & Digital Credentials | Verification | 10 | Ph2 | F-12, F-26 |
| F-97 | Real-Time Job Market Analytics | Intelligence | 5 | Ph4 | F-04, F-06 |
| F-98 | Employer Equity & Compensation Intelligence | Intelligence | 7 | Ph3 | F-56, F-86 |
| F-99 | AI Career Coach (Enhanced) | AI | 7 | Ph4 | F-12, F-84, F-91, F-07 |
| F-100 | Peer Project Collaboration | Learning | 4 | Ph5 | F-07, F-69, F-10 |
| F-101 | Badge Marketplace & Recognition | Gamification | 4 | Ph8 | F-23, F-26 |
| F-102 | Hiring Manager Portal | Recruiting | 8 | Ph3 | F-06, F-88 |
| F-103 | Candidate Comparison & Rubric | Recruiting | 6 | Ph3 | F-06, F-92 |
| F-104 | Pre-Hire Assessment Customization | Hiring | 7 | Ph3 | F-06, F-08, F-88 |
| F-105 | Post-Hire Analytics & ROI Tracking | Analytics | 4 | Ph4 | F-102, F-93 |
| F-106 | Skill Prerequisite Engine | Learning | 7 | Ph5 | F-07, F-70, F-84 |
| F-107 | Live Q&A with Instructors | Learning | 6 | Ph5 | F-07, F-71, F-10 |
| F-108 | Expert Network Matching | Networking | 4 | Ph7 | F-09, F-12, F-10 |
| F-109 | Salary Negotiation Guidance | Career | 5 | Ph8 | F-86, F-98 |
| F-110 | Verified Skill Endorsements | Verification | 7 | Ph8 | F-96, F-12, F-58 |
| F-111 | Industry-Specific Learning Hubs | Learning | 4 | Ph8 | F-07, F-55 |
| F-112 | Resume Parsing & Optimization | Candidate | 6 | Ph8 | F-13, F-12 |
| F-113 | Recruiter Outreach Analytics | Recruiting | 6 | Ph8 | F-59, F-06 |
| F-114 | Learning Impact Tracking | Analytics | 9 | Ph4 | F-07, F-04, F-06 |
| F-115 | Certification Exam Platform | Assessment | 9 | Ph3 | F-77, F-45 |
| F-116 | Accessibility & Inclusive Learning | Platform | 7 | Ph8 | F-07, F-44 |
| F-117 | Mobile-First Job Application | Candidate | 5 | Ph8 | F-04, F-33 |
| F-118 | Emerging Skills Detection | Intelligence | 4 | Ph8 | F-84 |
| F-119 | Diversity & Inclusion Analytics | Hiring | 4 | Ph8 | F-06 |
| F-120 | API & Integration Platform | Platform | 2 | Ph10 | F-01, F-34 |

### 6.2 v2.1 Integration Family (F-121 … F-143) — preserved numbering

| ID | Feature | Category | P | Phase | Key dependencies |
| --- | --- | --- | --- | --- | --- |
| F-121 | Warm Introduction Paths | Networking | 8 | Ph4 | F-09, F-12, F-56, F-125 |
| F-122 | Application Feedback Loop | Jobs | 9 | Ph3 | F-06, F-04 |
| F-123 | Skill Decay Tracking (Freshness Engine) | Verification | 9 | Ph3 | F-84, F-96 |
| F-124 | Project Marketplace | Learning | 5 | Ph5 | F-07, F-26, F-100 |
| F-125 | Alumni Networks | Networking | 7 | Ph4 | F-12, F-09, F-40 |
| F-126 | Interview Prep Marketplace | Careers | 5 | Ph4 | F-87, F-90, F-88 |
| F-127 | Company Culture Assessment | Companies | 4 | Ph5 | F-56, F-75 |
| F-128 | Offer Comparison Tool | Careers | 7 | Ph4 | F-86, F-98, F-109 |
| F-129 | Leadership Development | Learning | 3 | Ph5 | F-07, F-84 |
| F-130 | Freelance Marketplace | Jobs | 3 | Ph7 | F-04, F-100, F-124 |
| F-131 | Apprenticeship Matching | Jobs | 3 | Ph6 | F-04, F-40 |
| F-132 | Scholarship Discovery | Learning | 3 | Ph6 | F-40, F-07 |
| F-133 | Volunteer Matching | Community | 2 | Ph7 | F-26, F-100 |
| F-134 | Code Review Practice | Skills | 4 | Ph5 | F-08, F-26 |
| F-135 | System Design Practice | Skills | 4 | Ph5 | F-88, F-08 |
| F-136 | Micro-Learning | Learning | 2 | Ph4 | F-07, F-42 |
| F-137 | Spaced Repetition | Learning | 2 | Ph6 | F-07, F-68 |
| F-138 | Study Accountability Partners | Learning | 3 | Ph6 | F-07, F-55 |
| F-139 | Local Communities & Meetups | Networking | 3 | Ph7 | F-09, F-55, F-57 |
| F-140 | Affinity Groups | Community | 3 | Ph7 | F-55, F-09 |
| F-141 | Onboarding Preparation | Careers | 1 | Ph8 | F-06, F-33 |
| F-142 | Referral Request System | Jobs | 8 | Ph4 | F-09, F-04 |
| F-143 | OSS Contribution Discovery | Portfolio | 4 | Ph8 | F-89, F-26 |

### 6.3 Gap-Analysis Family (F-144 … F-173) — renumbered (former F-121 … F-150)

| ID | Feature | Category | P | Phase | Key dependencies |
| --- | --- | --- | --- | --- | --- |
| F-144 | Reputation Engine (multi-context) | Platform | 9 | Ph2 | F-96, F-58, F-72 |
| F-145 | Recommendation Engine Core | Platform | 8 | Ph2–3 | F-84, F-144 |
| F-146 | Activity & Contribution Tracking | Platform | 7 | Ph3 | F-123, F-84, F-144 |
| F-147 | Unified Search & Discovery | Platform | 8 | Ph2 | F-84, F-145 |
| F-148 | Instructor Reputation System | Reputation | 8 | Ph7 | F-72, F-144 |
| F-149 | Employer Reputation & Brand System | Reputation | 7 | Ph8 | F-75, F-56, F-144 |
| F-150 | Peer Credibility Networks | Reputation | 7 | Ph8 | F-110, F-144 |
| F-151 | Skill Supply/Demand Forecasting | Intelligence | 7 | Ph4 | F-84, F-86, F-97 |
| F-152 | Career Trajectory Analysis | Intelligence | 7 | Ph4 | F-85, F-86, F-93 |
| F-153 | Learning Impact Dashboard (Enhanced) | Intelligence | 7 | Ph4 | F-114, F-85, F-86 |
| F-154 | Interview Prediction & Benchmarking | Intelligence | 6 | Ph4 | F-88, F-102, F-105 |
| F-155 | Adaptive Learning System | Personalization | 6 | Ph5 | F-07, F-84, F-145 |
| F-156 | Professional Development Plan System | Career | 6 | Ph4–5 | F-91, F-95, F-145 |
| F-157 | Skills Co-Learning Path Optimizer | Learning | 4 | Ph5 | F-84, F-114, F-07 |
| F-158 | Talent Pool Intelligence & Analytics | Recruiting | 6 | Ph3 | F-92, F-84, F-144 |
| F-159 | Behavioral Talent Discovery | Discovery | 6 | Ph4 | F-123, F-84, F-144 |
| F-160 | Talent Segmentation & Classification | Analytics | 5 | Ph4 | F-84, F-85, F-144 |
| F-161 | Internal Mobility & Succession Platform | Enterprise | 3 | Ph6–7 | F-84, F-91, F-132 |
| F-162 | Verified Work History Network & Graph | Verification | 5 | Ph4 | F-94, F-84 |
| F-163 | Credential Wallet & Portability | Credential | 3 | Ph5 | F-96 |
| F-164 | Skills Evidence Narrative & Storytelling | Credential | 4 | Ph5 | F-96, F-26 |
| F-165 | Diversity, Equity & Inclusion Data System | Analytics | 3 | Ph8 | F-119 |
| F-166 | Interview Performance Benchmarking | Analytics | 5 | Ph4 | F-88, F-102 |
| F-167 | Candidate Comparison & Rubric (Enhanced) | Hiring | 5 | Ph3 | F-88, F-103 |
| F-168 | Hiring Prediction & Success Modeling | Analytics | 3 | Ph5 | F-88, F-105 |
| F-169 | Community Contribution Scoring & Recognition | Community | 5 | Ph7 | F-55, F-144 |
| F-170 | Expert Network (Enhanced) | Community | 4 | Ph7 | F-144, F-90 |
| F-171 | Employer Brand Management System | Company | 3 | Ph8 | F-56, F-75, F-149 |
| F-172 | Advanced Compensation Intelligence | Analytics | 4 | Ph8 | F-86, F-98, F-109 |
| F-173 | Company-to-Skills Mapping | Intelligence | 3 | Ph4 | F-84, F-04 |

### 6.4 Distribution Summary

The distribution of features by category, priority and phase is in [SSOT §7.4](../SSOT.md#74-distribution-summary).

## Implementation status (2026-12-22)

This section is the current per-feature status. It replaces the 2026-10-21 matrix as the first place to look ([`FEATURE_STATUS_2026-10-21.md`](../reports/FEATURE_STATUS_2026-10-21.md) stays as the dated record). It was read from the source at `58ab2c7d`: the web pages and the API calls they make, `apps/api/src/durability.ts`, `apps/api/src/parked.ts`, the route modules, `packages/domain/src` and the test files. Application code there is the same as at `dd1a8cb` apart from dependency versions; the last full local test run was at `dd1a8cb` ([TESTING](../quality/TESTING.md)).

**How to read it.** A status describes the capability the feature's name promises, not its whole SSOT §9 contract, which is larger. *Parked* means the routes answer 404 in staging and production unless an admin turns the feature flag on (`parked.ts`). *Memory* means the data is lost when the API restarts.

| Status | Meaning here | Features |
| --- | --- | ---: |
| Implemented and verified | Accepted against its full SSOT contract, with evidence for an exact commit | 0 |
| Implemented, not fully verified | Usable end to end in the web app, with automated tests; the full contract has not been accepted | 8 |
| Partially implemented | Some of it works; the missing part is named | 77 |
| Planned | An approved release or decision commits to building it | 0 |
| Not implemented | No code found for what the name promises | 82 |
| Blocked | Cannot start until a named owner decision | 2 |
| Deprecated or rejected | Retired, or marked not recommended in the register | 4 |
| Unknown | Could not be classified from the source | 0 |

No feature is "implemented and verified" because no acceptance against a full feature contract is recorded anywhere in the repository. No whole feature is "planned": [PRD §8](../product/PRD.md#approved-first-release-2026-12-22) lists what is in the first release (approved 2026-12-22), and every feature on its GA and NEXT lists already has some working code. The phases in the register above are intent, not commitments. The tracker does commit to two missing parts: running submitted code (T-013, part of F-08) and importing PDF, DOCX and LinkedIn exports (T-030, part of F-112 and F-64).

### Implemented, not fully verified (8)

| Feature | What works | Known limit |
| --- | --- | --- |
| F-02 Landing Page | `/` | Legal pages it links to are unapproved drafts |
| F-03 Dashboard (Role-Adaptive) | `/dashboard` with next steps for candidates and an organization job summary for hiring roles | No institution, instructor or moderator view |
| F-10 Direct Messaging | `/messages`, durable, participants only; the recipient's "who can message me" preference is enforced, except during an open application (semantics await the owner, SSOT §27.8 item 10) | No realtime delivery |
| F-14 Notification Center | `/notifications`, bell count, durable | In-app only: no push and no email |
| F-20 Command Search (⌘K) | The palette opens pages | It does not search jobs, people or courses (see F-34) |
| F-25 Job Detail View | `/jobs/:id` with match explanation and apply | None recorded |
| F-36 Application Draft Autosave | Saves while typing and on leaving the page, durable | The newest edit can lose to an older save that arrives late (GAP-267) |
| F-52 Certificate Verification | `/verify/:hash`, durable, revocable | Covers course completion certificates and evidence proofs only |

### Partially implemented (77)

Usable in the web app:

| Feature | What works | Missing |
| --- | --- | --- |
| F-01 Authentication & Session | Email and password, httpOnly cookie, sign-out, password change and emailed reset | OAuth, sign-up email check, MFA (GAP-013) |
| F-04 Job Marketplace | Browse, filter, match, apply | Saved searches and alerts have no screen (F-32) |
| F-05 Post Job Studio | Create, publish, pause, close | No editing screen, templates or scheduled publishing (BR-11, conflict C-25) |
| F-06 ATS / Candidate Pipeline | Stage moves to offer and hire, audited | Interview scheduling and scorecards have no screen (GAP-051) |
| F-07 Learning Management System | Courses, enrolment, lessons, progress, certificates; durable | No authoring screen; quizzes are not graded |
| F-08 Challenges Arena | List, timed session, submit; durable | Submitted code is never run: score 0, evidence marked `executed: false` (issue #49) |
| F-09 Professional Networking | People search, request, respond, withdraw; durable | No suggestions or follow |
| F-12 Profile Management | Name, headline, bio, location, visibility; durable | No photo upload screen (F-80 for other sections) |
| F-13 Resume Builder | Create and edit a résumé, upload and download files; durable | The web app cannot export a résumé, though the API can. Editing covers title, template, headline, summary and contact email; a contact email can be changed but not removed, because the API accepts only a valid address |
| F-15 Settings | Visibility, connection requests, data export, erasure; durable | Digest, theme and language are stored but not acted on |
| F-16 Billing & Subscriptions | Stripe checkout, portal and webhooks; durable | Off by default (ADR-027); never exercised against live Stripe |
| F-17 Admin Console | User search and status, audit log, health, maintenance mode; moderation queue on `/moderation` | Role changes, flags and organization members have no screen |
| F-21 Error Recovery & Resilience | Shared error, retry and timeout handling; offline app shell | No offline changes or sync |
| F-26 Portfolio Showcase | Create and list projects with visibility; durable | Evidence cannot be attached from the web app |
| F-34 Multi-Entity Backend Search | `GET /search` over people, jobs and more; the Network page uses it for people | No general search screen |
| F-60 Profile Views & Privacy Controls | Four visibility levels, enforced on the server | Profile views are not recorded |
| F-67 Categories, Discovery & Comparison | Course list with a level filter | Categories and comparison |
| F-80 Profile Enhancements | Headline, bio and location | Languages, education and other sections |
| F-84 Skills Graph & Taxonomy | Skill list and related skills on the profile; durable | Taxonomy management has no screen |
| F-91 Career Readiness Assessment | `/career` readiness check | Result is computed and not stored |
| F-94 Verified Work History & References | Work-email codes, referee links, score and tier; durable | Email must be configured; work-email verification needs an organization of the role's company name with a matching website, otherwise only references are available (CF-11) |
| F-95 Career Transition Planning | `/goal`: gaps for a target role and one next step each (ADR-034); durable | Transition plans are API only and parked (`FEATURE_MARKET_INSIGHTS`) |
| F-96 Skill Evidence & Digital Credentials | Evidence, verification levels, public proof, skill-signal ledger; durable | Portable credentials |
| F-102 Hiring Manager Portal | A `hiring_manager` member can review applicants on the recruiter screens | No view of their own (GAP-055) |
| F-106 Skill Prerequisite Engine | Prerequisite links stored and shown as related skills; cycles refused | Nothing sequences learning from them |
| F-112 Resume Parsing & Optimization | Import from JSON Resume and CSV with review and undo (ADR-033); durable | PDF, DOCX and any optimisation (TS-11) |
| F-117 Mobile-First Job Application | The apply form works on a phone | Saved answers; offline apply |
| F-123 Skill Decay Tracking | Freshness stored and used by the profile and readiness check; durable | No prompt to refresh a skill |
| F-147 Unified Search & Discovery | Same endpoint as F-34 | Same as F-34 |
| F-162 Verified Work History Network & Graph | Graph endpoint used by the evidence page; durable | Scoring policy is not ratified |

In the API only, on by default:

| Feature | What works | Missing |
| --- | --- | --- |
| F-24 Trust, Safety & Moderation | Reports, queue, resolution, appeals, two-person bans; durable | Screens: report a job or a message, the queue, decisions, appeals. A moderator sees a reported message and can suspend its sender; a closed job is not reopened by an appeal (GAP-298); pending ban proposals are in memory |
| F-32 Saved Searches & Job Alerts | Saved searches, bookmarks and alerts; durable | No screen; alerts are not sent anywhere |
| F-35 Feature Flag Console | List and change flags, audited; durable | No screen |
| F-56 Organization & Institution Pages | Create and read an organization, add members; durable | No public page |
| F-66 Course Creation Studio | Create course, modules and lessons, publish; durable | No screen |

In the API only and parked. All of these need a screen as well as the missing part named:

| Flag | Features | Storage | Also missing |
| --- | --- | --- | --- |
| `FEATURE_AI_ASSISTANT` | F-11 AI Career Assistant (Basic) | Memory | Any language model: replies are local rules |
| `FEATURE_PRODUCT_ANALYTICS` | F-19 Product Analytics, F-31 KPI Aggregation & Rollups | Memory | The web app sends no events; no scheduled roll-up |
| `FEATURE_GAMIFICATION` | F-22 Gamification & XP Ledger, F-23 Leaderboard & Badges | Memory | — |
| `FEATURE_HIRING_EXTRAS` (interviews) | F-33 Video Interview Rooms, F-88 Technical Interview Platform, F-93 Interview Video Recording & AI Feedback, F-103 Candidate Comparison & Rubric | Durable | No video or recording; code is simulated and refused when deployed; scorecards exist but nothing compares candidates |
| `FEATURE_HIRING_EXTRAS` (other) | F-37 Job Templates, F-92 Advanced Recruiter Search, F-121 Warm Introduction Paths, F-122 Application Feedback Loop, F-142 Referral Request System, F-158 Talent Pool Intelligence & Analytics | Memory | F-92 has talent pools but no candidate search |
| `FEATURE_COMMUNITY` | F-55 Groups & Communities, F-90 Peer Mentorship & Advisor Network, F-110 Verified Skill Endorsements, F-125 Alumni Networks, F-150 Peer Credibility Networks | Memory | Groups and mentoring exist for alumni only |
| `FEATURE_MARKET_INSIGHTS` (salaries) | F-86 Salary Intelligence, F-98 Employer Equity & Compensation Intelligence | Durable | Equity data |
| `FEATURE_MARKET_INSIGHTS` (other) | F-82 Student Learning Analytics, F-85 Career Graph & Progression, F-97 Real-Time Job Market Analytics, F-114 Learning Impact Tracking, F-118 Emerging Skills Detection, F-151 Skill Supply/Demand Forecasting, F-152 Career Trajectory Analysis, F-153 Learning Impact Dashboard (Enhanced) | Memory | Real market data: figures come only from what users and admins enter |
| `FEATURE_BEHAVIORAL_SCORING` | F-159 Behavioral Talent Discovery, F-160 Talent Segmentation & Classification | Memory | — |
| `FEATURE_REPUTATION` | F-74 Instructor Platform, F-75 Employer Insights, F-144 Reputation Engine, F-146 Activity & Contribution Tracking, F-148 Instructor Reputation System, F-149 Employer Reputation & Brand System, F-169 Community Contribution Scoring & Recognition | Memory | F-74 has reputation figures only; F-169 has activity scores only |

Partly covered by other features and with no route of their own: F-68 Quizzes, Practice Tests & Final Exams (a quiz lesson type exists and is not graded), F-72 Course Reviews & Ratings (reviews of the instructor, parked under `FEATURE_REPUTATION`; none of the course), F-83 Admin Platform Expansion (role, flag and member routes without screens).

### Not implemented (82)

F-18, F-27 to F-30, F-40 to F-44, F-46 to F-51, F-53, F-54, F-57 to F-59, F-64, F-65, F-69 to F-71, F-73, F-76 to F-79, F-81, F-87, F-89, F-99 to F-101, F-104, F-105, F-107 to F-109, F-111, F-113, F-115, F-116, F-119, F-120, F-124, F-126 to F-141, F-143, F-145, F-154 to F-157, F-161, F-163 to F-168, F-170 to F-173.

Some of these have a related piece that must not be mistaken for the feature:

- F-29 Scheduled Notification Digest: a digest preference is stored; nothing reads or sends it.
- F-40 Institutional Managed Learning: an institution is an ordinary organization; there is no cohort, programme or seat model.
- F-77 Skill Certification Exams: certificates record course completion, not an exam.
- F-81 Identity Verification: work email is checked; identity is not.
- F-87 Interview Experience Repository: a parked question bank exists, not candidates' experiences.
- F-89 Contribution Verification System and F-101 Badge Marketplace: activity scores and badges exist (parked); verification and a marketplace do not.
- F-99 AI Career Coach (Enhanced): only the basic assistant (F-11) exists.
- F-145 Recommendation Engine Core: the match shown on a job page is computed for that job; nothing recommends jobs or courses.
- F-172 Advanced Compensation Intelligence: nothing beyond F-86 and F-98.

### Blocked, deprecated and rejected (6)

| Feature | Status | Reason |
| --- | --- | --- |
| F-45 Proctoring | Blocked | Vendor decision OD-35 |
| F-61 Premium Candidate Tier | Blocked | OD-34; a Candidate Pro plan exists in code but paid plans are not offered (ADR-027) |
| F-38 Legacy Chat Service, F-39 Unified Backend Stub | Deprecated | Marked deprecated in the register |
| F-62 Sponsored Content, F-63 Business-Development Graph | Rejected | Marked not recommended in the register |

### Keeping this section true

Update a feature's row in the same pull request that changes its screen, route, storage or flag. Move a feature to "implemented and verified" only with a link to its acceptance evidence and the commit it was run on.

## Detailed feature contracts (moved)

The detailed records for the highest-leverage features (F-01, F-12, F-84 and others) are canonical in [`SSOT.md`](../SSOT.md), §9. The copy that was here was out of date in one place: it described the privacy-preserving proof as a zero-knowledge-style proof, which SSOT corrects (a hash commitment is not zero-knowledge). Only the inventory and the contract template below remain in this file.

## Required contract for every feature

```text
Feature ID
Name
Purpose
User value
Business value
Target roles
Dependencies
Entry points
Journey
Behavior
Rules
Inputs/outputs
States
Permissions
Data
API/events
Frontend
Backend
Integrations
Analytics
Security/privacy
Performance
Observability
Errors
Edge cases
Recovery
Tests
Acceptance
Evidence/status
Decision
Future extension
```

## Status rule

```text
PLANNED
→ IN DEVELOPMENT
→ IMPLEMENTED
→ VERIFIED
→ RELEASED
```

Alternative states:
`BLOCKED`, `DEPRECATED`, `REJECTED`.

Documentation alone cannot advance a feature to IMPLEMENTED. In the [status section](#implementation-status-2026-12-22), "implemented, not fully verified" is IMPLEMENTED on this scale and "implemented and verified" is VERIFIED; no feature is RELEASED.
