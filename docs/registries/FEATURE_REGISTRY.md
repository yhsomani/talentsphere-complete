# TalentSphere — FEATURE_REGISTRY.md v6.0

## Authority

This file owns the canonical 173-feature identities, names and dependency references, and since 2026-12-22 the current [implementation status](#implementation-status-2026-12-22) of each feature. It also owns the [acceptance criteria](#first-release-acceptance-criteria-21-features) of the first release. It does not own release scope or record acceptance: [PRD §8](../product/PRD.md#8-ga-scope) owns release scope and [OPERATIONS §8](../quality/OPERATIONS.md#8-release) owns release evidence. When the status here and the code disagree, the code and tests at the commit under review win; correct the row. The [2026-12-20 product audit](../reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md) is dated evidence only. Do not present a route, a screen or a priority as proof that a feature is complete.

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

### 6.4 Notes on the register

- **Phase** is an old planning label, not a release order. [PRD §8](../product/PRD.md#8-ga-scope) sets the order of work, and the phases are left as they are, also where a feature stands before one it depends on (owner decision 2026-12-24, GAP-273); [SSOT §23.1](../SSOT.md#231-phases-010) lists the titles.
- F-144 to F-173 were once numbered F-121 to F-150. Very old text may use those numbers.
- F-115 needs F-45 only if proctoring is wanted. The two depend on each other.
- F-154 and F-168 predict interviews and hires. SSOT Amendment E keeps such predictions out of the product until a governance, fairness and legal review, and SSOT §15.10.2 forbids predicting performance. The owner has not said whether the two are limited to describing past results.

## Implementation status (2026-12-22)

This section is the current per-feature status. It was read from the source at `58ab2c7d`: the web pages and the API calls they make, `apps/api/src/durability.ts`, `apps/api/src/parked.ts`, the route modules, `packages/domain/src` and the test files. Application code there is the same as at `dd1a8cb` apart from dependency versions; the latest full test run is in [TESTING](../quality/TESTING.md#latest-full-run).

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
| F-10 Direct Messaging | `/messages`, durable, participants only; the recipient's "who can message me" preference is enforced, except during an open application (BR-276) | No realtime delivery |
| F-14 Notification Center | `/notifications`, bell count, durable | In-app only: no push and no email |
| F-20 Command Search (⌘K) | "Go to page" opens any page in the person's menu | It does not search jobs, people or courses (see F-34) |
| F-25 Job Detail View | `/jobs/:id` with match explanation and apply | None recorded |
| F-36 Application Draft Autosave | Saves while typing and on leaving the page, durable | None recorded |
| F-52 Certificate Verification | `/verify/:hash`, durable, revocable | Covers course completion certificates and evidence proofs only |

### Partially implemented (77)

Usable in the web app:

| Feature | What works | Missing |
| --- | --- | --- |
| F-01 Authentication & Session | Email and password, httpOnly cookie, sign-out, password change and emailed reset; refuses people under 16 | OAuth, sign-up email check, MFA (GAP-013) |
| F-04 Job Marketplace | Browse, filter, match, apply | Saved searches and alerts have no screen (F-32) |
| F-05 Post Job Studio | Create, publish, pause, close | No way to edit a job, also not a draft; no templates or scheduled publishing (BR-11; not planned) |
| F-06 ATS / Candidate Pipeline | Stage moves to offer and hire, audited | Interview scheduling and scorecards have no screen (GAP-051) |
| F-07 Learning Management System | Courses, enrolment, lessons, progress, certificates; durable | No authoring screen; quizzes are not graded |
| F-08 Challenges Arena | List, timed session, submit; durable | Submitted code is never run: score 0, evidence marked `executed: false` (issue #49) |
| F-09 Professional Networking | People search, request, respond, withdraw; durable. Parked behind `FEATURE_CONNECTIONS`: `/network` works only where the flag is on (GAP-326) | No suggestions or follow; a request shows the name and headline of a private profile |
| F-12 Profile Management | Name, headline, bio, location, visibility; durable | No photo upload screen (F-80 for other sections) |
| F-13 Resume Builder | Create, edit and delete a résumé, upload and download files; durable | The web app cannot export a résumé, though the API can. Editing covers title, template, headline, summary and contact email; a contact email can be changed but not removed, because the API accepts only a valid address |
| F-15 Settings | Visibility, who can send messages, data export, erasure; durable | Digest, theme and language are stored but not acted on. Connection requests are hidden with F-09 (GAP-353) |
| F-16 Billing & Subscriptions | Stripe checkout, portal and webhooks; durable | Off by default (ADR-027); never exercised against live Stripe |
| F-17 Admin Console | User search and status, audit log, health, maintenance mode; moderation queue on `/moderation` | Role changes, flags and organization members have no screen |
| F-21 Error Recovery & Resilience | Shared error, retry and timeout handling; offline app shell | No offline changes or sync |
| F-24 Trust, Safety & Moderation | Report a job or a message, "My reports", appeals, the queue and decisions on `/moderation`, bans by two admins; durable | A pending ban proposal is in memory: after a restart the first admin asks again |
| F-26 Portfolio Showcase | Create and list projects with visibility; durable | Evidence cannot be attached from the web app |
| F-34 Multi-Entity Backend Search | `GET /search` over people, jobs and more; the Network page uses it for people | No general search screen |
| F-56 Organization & Institution Pages | Create a company (in a deployed system platform admins only), see its jobs; member roles are enforced; members can be added, removed and given another role through the API; durable | Screens for members; any way to edit the company; a public page |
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
| F-32 Saved Searches & Job Alerts | Saved searches, bookmarks and alerts; durable | No screen; alerts are not sent anywhere |
| F-35 Feature Flag Console | List and change flags, audited; durable | No screen |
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

## First-release acceptance criteria (21 features)

What each `GA` feature of [PRD §8](../product/PRD.md#approved-first-release-2026-12-22) must do. Approved on 2026-12-23 by the delegate the owner named for this documentation work; the owner can change any line. They replace the wider lists in [SSOT §9](../SSOT.md) where the two differ: sign-in with other accounts, a completeness score, a photo and speed targets are not part of this release.

- A criterion says what must be true. It does not say that it is true. The test files for each feature are in [TESTING §5](../quality/TESTING.md#tests-for-each-feature-of-the-first-release), with the criteria that have no test. Known faults are in the [gap register](../governance/GAP_REGISTER.md); where a criterion fails today, the gap is named beside it.
- "Hiring team" means the members of a company whose role allows `review_candidates` in `ORG_ROLE_POLICY`: owner, admin, recruiter and hiring manager.
- Every feature on the J-02 path must also pass the [journey checks](../quality/TESTING.md#when-a-journey-is-accepted).
- IDs are `AC-<feature>-<n>`. A number is never used again, so a removed line leaves a gap.

### Account and shell

| ID | F-01 Authentication and session |
| --- | --- |
| AC-F01-1 | Registering with a new email creates one account and one profile together. A second registration with the same email answers 409 |
| AC-F01-2 | After 50 wrong passwords for one account within 15 minutes, sign-in answers 429 for that account. The answers for a known and an unknown email are the same |
| AC-F01-3 | Signing out ends that session on the server. "Sign out other devices" ends every other session and keeps this one |
| AC-F01-4 | A reset link works once, expires after 30 minutes, is sent at most three times an hour, and ends every session when used. The request answers the same for unknown emails |
| AC-F01-5 | The reset email arrives in a real mailbox (T-001) |
| AC-F01-7 | A name has 2 to 120 characters and a new password 8 to 256 |
| AC-F01-8 | When deployed, sign-up, password change and reset refuse a password known from a breach, and the reset link still works afterwards. If the list cannot be asked, the password is accepted |
| AC-F01-9 | Sign-up asks for a date of birth, refuses anybody under 16 and does not keep the date (BR-272) |

| ID | F-02 Landing page |
| --- | --- |
| AC-F02-1 | A signed-out visitor sees the headline, how a role is verified, and a button that leads to sign-up |
| AC-F02-2 | The page has no WCAG A or AA violation that axe detects, and fits phone widths |
| AC-F02-3 | A new visitor can do everything that the landing, pricing and sign-up pages claim |
| AC-F02-4 | A visitor can reach jobs from the page. A signed-in visitor gets a link to the dashboard in place of sign-up |

| ID | F-03 Dashboard |
| --- | --- |
| AC-F03-1 | A new candidate sees figures of zero from their own account, not sample data |
| AC-F03-2 | While an offer waits, the dashboard says so and links to the answer |
| AC-F03-3 | If one part fails to load, the rest stays, the failed part is named, and "Try again" repeats only that part. |
| AC-F03-4 | Every next step leads to something in the release |
| AC-F03-5 | The figures count the person's applications in progress, roles confirmed by email, references received and evidence items |
| AC-F03-6 | A hiring account sees the jobs of every company it belongs to |

| ID | F-15 Settings |
| --- | --- |
| AC-F15-1 | A person can set who sees their profile. The choice survives a reload and is the same on the profile page |
| AC-F15-2 | The page offers only settings that the product acts on |
| AC-F15-3 | A person can download their data, with a section for each kind of data that ADR-043 lists |
| AC-F15-4 | Deleting the account on the profile page needs the typed word DELETE and the current password, and takes effect at once |
| AC-F15-5 | An erasure request made through the API can be cancelled for 14 days and is carried out after that. No screen offers it |
| AC-F15-6 | Published legal text describes these rights and names an address where a test mail gets an answer from a person (T-002) |
| AC-F15-7 | A person can set who can message them, and the choice survives a reload |
| AC-F15-8 | When the last active owner or admin of a company deletes their account, its published and paused jobs close. While another one remains, the jobs stay open |

| ID | F-21 Error recovery, with "Go to page" (part of F-20) |
| --- | --- |
| AC-F21-1 | A network failure, a server error and a refused request each show their own sentence (`requestFailureMessage` and `apiErrorFromResponse` in `apps/web/src/lib/api.ts`). A raw server error is never shown |
| AC-F21-2 | `/dashboard`, `/jobs`, `/jobs/:id`, `/applications`, `/notifications`, `/messages`, `/messages/:id`, `/hiring` and `/hiring/jobs/:id` say when they cannot load, and recover with "Try again" |
| AC-F21-3 | Offline, a reload shows the app shell and says "You are offline" |
| AC-F21-4 | When a session ends during an action, the person returns to sign-in and then to the page they were on |
| AC-F21-6 | A conversation or hiring job that does not exist says so and offers no retry |
| AC-F21-7 | "Go to page" lists only the pages that the person's menu has. It does not search jobs or people |

### Profile and proof

| ID | F-12 Profile |
| --- | --- |
| AC-F12-1 | A person can edit their name, headline, location, bio and visibility, and the change survives a reload. A name has 2 to 120 characters, as at sign-up |
| AC-F12-2 | When a save fails because the connection is lost, the text stays in the open form and can be saved again. A reload loses it. A name that is too short is marked on its field |
| AC-F12-3 | Only the owner can change a profile through the profile route (BR-05) |
| AC-F12-4 | A profile does not have to reach any level of completeness before applying (ADR-051) |
| AC-F12-5 | A suspended account keeps export, password and deletion, and gets no edit form |

| ID | F-13 Résumé builder |
| --- | --- |
| AC-F13-1 | A person can create a résumé, see it after a reload, and edit title, template, headline, summary and contact email. Content that the form does not show is kept |
| AC-F13-2 | Only PDF and Word files up to 5 MB are accepted, and each is scanned for malware first. Without a scanner, a deployed API refuses the upload. The first bytes must match the declared type; for a Word file they show only that it is a ZIP container |
| AC-F13-3 | A résumé and its files are visible only to their owner. Another person's résumé id answers like a missing one |
| AC-F13-4 | An export says "verified" only for evidence that is verified |
| AC-F13-5 | A person can delete their own résumé, after a question. Its exports go too, and applications already sent do not change |

| ID | F-60 Profile privacy (controls only: views are not recorded) |
| --- | --- |
| AC-F60-1 | The server enforces `public`, `recruiters_only`, `connections_only` and `private` for profile, evidence and work history |
| AC-F60-2 | `recruiters_only` data opens only to someone with a hiring role who is also a hiring member of a company |
| AC-F60-3 | `connections_only` is not offered while connections are outside the release. A person who chose it earlier still sees it |
| AC-F60-4 | The hiring team of a job that the person applied to can see a private profile, and the person is told so before applying. After a withdrawal that application shows only the name, the status and the dates (owner decision 2026-12-25, GAP-373) |

| ID | F-84 Skills taxonomy |
| --- | --- |
| AC-F84-1 | Only a platform admin can add skills or relations. Evidence can refer only to known skills (BR-141, BR-144) |
| AC-F84-2 | Prerequisite links cannot form a loop (BR-147), and a graph read stops at depth 5 (BR-146) |
| AC-F84-3 | A person can add a listed skill to their profile once, and see related skills |

| ID | F-94 Verified work history |
| --- | --- |
| AC-F94-1 | A role starts unverified. A start date in the future (later than today anywhere on earth), or an end date before the start, is refused |
| AC-F94-2 | A work email verifies a role only after the emailed code is entered, and only when the address matches the website of the one company with that name |
| AC-F94-3 | A candidate cannot be their own referee, use another of their mailboxes, or ask the same person twice for one role while a request is open (SSOT-AMD-21) |
| AC-F94-4 | A referee link works once and expires after 30 days. The referee sees what they vouch for |
| AC-F94-5 | On the pipeline screen the hiring team sees each role of an applicant: company, title, dates, level, and whether a work email was confirmed. It never sees the work email |
| AC-F94-6 | Code and referee emails arrive in real mailboxes (T-001) |
| AC-F94-7 | No work-history answer gives the work email to anyone but the person and platform admins |

| ID | F-96 Skill evidence |
| --- | --- |
| AC-F96-1 | New evidence is unverified, and its owner cannot verify it |
| AC-F96-2 | A peer can verify only if that account submitted a reference for the person. A peer can raise a level, not lower it |
| AC-F96-3 | The public proof page does not add the person's name or email to the proof. The title is text that the person wrote (BR-150) |
| AC-F96-4 | Revoked evidence cannot be attached to an application, and a revocation is recorded once |

### Find and apply

| ID | F-04 Job marketplace |
| --- | --- |
| AC-F04-1 | Anyone can list published jobs. A draft job answers 404 to people outside the company |
| AC-F04-2 | Jobs can be filtered by text, type and experience |
| AC-F04-3 | A person can have only one active application per job, also when the same request arrives several times at once (BR-15) |
| AC-F04-4 | After a withdrawal or a rejection the person can apply again at once |
| AC-F04-5 | An account with only the recruiter role cannot apply (BR-02) |
| AC-F04-6 | Paused, closed and archived jobs also answer 404 to people outside the company |
| AC-F04-7 | Jobs can be filtered by work mode |
| AC-F04-8 | A member of a company cannot apply to its jobs, whatever their role there (BR-02) |

| ID | F-25 Job detail |
| --- | --- |
| AC-F25-1 | The page shows location, work mode, type, experience, pay when given, description and required skills |
| AC-F25-2 | A signed-in candidate sees which required skills they have shown and what each rests on. A signed-out visitor sees the plain list |
| AC-F25-3 | "Add evidence" beside a missing skill leads to a place where the person can add it, or the link is not there. No released screen adds skill evidence, so there is no link |
| AC-F25-4 | If the job is paused or closed while the person writes, the page says so and keeps their note |

| ID | F-36 Draft autosave |
| --- | --- |
| AC-F36-1 | The cover note is saved while typing and restored after a reload. The last edit is sent when the person leaves the page (BR-18) |
| AC-F36-2 | Drafts and their versions survive a restart and are private to the candidate |
| AC-F36-3 | No draft can be saved for a job with an active application. Applying closes the draft |
| AC-F36-5 | The chosen evidence is saved and restored with the note |
| AC-F36-6 | The newest edit of a page wins, also when an older save arrives after it |

### Post and review

| ID | F-05 Post a job |
| --- | --- |
| AC-F05-1 | Only an owner, admin or recruiter of the company, with a recruiter account, or a platform admin, can create a job or change its status (BR-01, BR-12) |
| AC-F05-2 | A recruiter can save a job as a draft or publish it |
| AC-F05-3 | A published job can be paused, published again and closed. Closing asks first and cannot be undone |
| AC-F05-4 | Trying again after a failed publish does not create a second job |
| AC-F05-6 | A job needs a title of at least 3 characters, a description of at least 10 and a location of at least 2 |

| ID | F-06 Applicant pipeline |
| --- | --- |
| AC-F06-1 | Only the hiring team of the job, or a platform admin, can see its applicants and move them (BR-040) |
| AC-F06-2 | Stages run submitted, in review, shortlisted, interviewing, offered, hired. No stage is skipped. An open application can be rejected by the team or withdrawn by the candidate (BR-041) |
| AC-F06-3 | The candidate can accept or decline their own offer, and no other candidate can. Accepting records the hire and tells the team. The hiring team can also record the hire |
| AC-F06-5 | A rejection reason is optional and private. The candidate never sees it (BR-19) |
| AC-F06-6 | Nobody makes a hiring move on their own application, not even a platform admin. Withdrawing and answering an offer stay with the candidate (BR-02) |

| ID | F-56 Organization |
| --- | --- |
| AC-F56-1 | In a deployed system with the default setting (`ORGANIZATION_CREATION` not set to `self_serve`), only a platform admin can create a company. The API tells others that the TalentSphere team sets companies up |
| AC-F56-2 | A company and its first owner are created together |
| AC-F56-3 | Only an owner, admin or platform admin can add a member. A member's role decides what they can do |
| AC-F56-7 | The same people can remove a member or change the role, and a member can leave. Access ends or changes with the next request. The owner cannot be removed or demoted |
| AC-F56-6 | The hiring page does not offer company set-up to a person whom the server will refuse |

### Talk and be told

| ID | F-10 Messages |
| --- | --- |
| AC-F10-1 | The hiring team and a candidate can message each other only after the candidate applied, or when they are connected |
| AC-F10-2 | Only participants can read a conversation. Two people share one conversation |
| AC-F10-3 | A message that is sent again is stored once |
| AC-F10-4 | A message has 1 to 5,000 characters |
| AC-F10-5 | The recipient's "who can message me" choice applies, except while an application between the two is open |

| ID | F-14 Notifications |
| --- | --- |
| AC-F14-1 | The hiring team is told about a new application, an accepted offer, a declined offer and a withdrawal by the candidate. Deleting an account withdraws its applications without a notice. The notice of a new application does not name the candidate |
| AC-F14-2 | The candidate is told each time the team moves the application, unless they turned application notices off. An offer is always told |
| AC-F14-3 | A notice about an application, a message or a reference is stored in the same transaction as its event. Other notices (connections, introductions, referrals) are stored right after it, and a failure is only logged. All survive a restart |
| AC-F14-4 | A person can mark all their notices as read, and nobody else's |
| AC-F14-5 | The product says that notices appear in the app only |
| AC-F14-6 | A person can mark one of their own notices as read |
| AC-F14-7 | When a job closes, each person who still waits is told once, and their application continues |

### Safety

| ID | F-17 Admin console |
| --- | --- |
| AC-F17-1 | Only a platform admin can use the admin routes (BR-06) |
| AC-F17-2 | An admin can list users and suspend one with a reason, but not their own account |
| AC-F17-3 | The change and its audit row are stored together or not at all (BR-067) |
| AC-F17-4 | Maintenance mode refuses writes, keeps reads and admin routes, and can be lifted |
| AC-F17-6 | An admin can search for a user and reactivate them. Lifting a ban from the admin console, or making somebody a platform admin, needs two different platform admins (BR-068). One platform admin who did not decide the case can lift it by accepting an appeal. An account that its owner deleted cannot be reactivated |

| ID | F-24 Trust and safety |
| --- | --- |
| AC-F24-1 | A signed-in person can report a job or a message from its screen and later see the outcome, but not who decided or the note on the decision |
| AC-F24-2 | Only moderators and platform admins see the queue. Nobody decides a report that they filed or that is about them |
| AC-F24-3 | A moderator sees a reported message and not the rest of the conversation |
| AC-F24-4 | A permanent ban needs two different platform admins (BR-068). The admin console cannot set one |
| AC-F24-5 | The affected person can appeal within 14 days. Someone else decides. An accepted appeal undoes only that decision: an account is restored, and a job goes back to its team, paused |
| AC-F24-7 | The privacy notice says that moderators can read reported messages (T-002) |
| AC-F24-8 | A job's own hiring team gets no report button on that job |
| AC-F24-9 | A suspended person can still send an appeal, also when an admin suspended them from the console |
| AC-F24-10 | A decision that would change nothing is refused, and every step of a case leaves an audit row |

### Not criteria: waiting for a decision

No approved rule requires these, and none is true today.

| Statement | What happens now | Decided in |
| --- | --- | --- |
| Sign-up proves that the person controls the email address | It does not | GAP-013, accepted for the pilot |
| A candidate can send a résumé with an application | An application holds a cover letter and chosen evidence only | Owner: is this intended? |
| A candidate can add skill evidence in the release | Evidence comes from challenges, courses and import, which are `NEXT` | Owner: accept, or add a form |
| A mistake in a published job can be corrected | Close the job and post it again | T-104 |
| A hire is recorded only after the candidate accepts | The hiring team can also choose "Mark hired" on an offer | Decided 2026-12-01: both may record it (ADR-036, AC-F06-3) |

### What `NEXT` features need first

Notes to settle before a `NEXT` feature is accepted. They come from an earlier product draft that was not approved, and are proposals.

| Feature or journey | To settle |
| --- | --- |
| F-07, J-01 | A learner marks each lesson done, and the course completes when all are marked. Decide what proves completion: watching alone should prove nothing, the server should decide, and nobody should get credit from their own course. BR-048 (a final test with 70%) has no code. A learner keeps their course version, progress and access |
| F-52 | A revoked certificate still answers and shows its status. Decide which name a certificate shows, how long it is valid and what remains of it after an account is erased |
| F-08 | Extra time given for a personal need is never shown to employers. A candidate accepts the rules before an attempt that counts. A real code runner exists (T-013) |
| F-09 | Decide who may send a connection request, how many, whether a refusal is silent, and when a request expires. The connection routes must ask `canViewProfile` before they show a name or headline (GAP-326) |
| F-32 | An alert is checked again when it is sent, has a daily limit, and can be ended with one link |
| F-91, F-95, J-26 | The readiness result is explained, uses no protected attribute and no private message, and is never shown to employers |
| F-102, J-03 | Talent search never filters or ranks by a protected attribute or a stand-in for one. Views and exports are logged. If a fit result is ever shown to a recruiter, it never rejects, hides or moves a candidate by itself, and the candidate is told that it is used |
| J-04 | An invitation works once, for one email address, for 7 days. Decide how a company is verified |
| F-112 | The import rules below |

### Import rules (F-112)

Built so far: JSON Resume and CSV (ADR-033). Next: PDF and Word résumés, a LinkedIn data export and GitHub (T-030).

1. Import only a file that the person exported, an official API that the person approved, or an open standard. Never scrape, never ask for another site's password, never act inside a signed-in session.
2. Every import ends on a review screen. Nothing is on the profile before the person confirms, and each item can be edited, skipped or accepted.
3. An imported item is a claim with its source. Only a check by the issuer or by TalentSphere raises its level.
4. A repeated item is skipped by default. Positions match on company, title and start month; education on institution, degree and start year; skills on the known skill; certificates on issuer and number.
5. Read only what the import needs, and delete the raw file on a schedule. Scan a file for malware before reading it.
6. Ignore contact and connection lists: they hold other people's data.
7. A confirmed import can be undone for a limited time.
8. A certificate link that could not be checked says "link provided", not "verified".

| Source | Way in | Verification |
| --- | --- | --- |
| Any résumé, also from Naukri or Internshala | Upload PDF or Word | None |
| LinkedIn | The member's own data export (ZIP of CSV files) | None |
| GitHub | OAuth with read-only access | The account and repository facts |
| Coursera, Udemy, HackerRank, Internshala | A certificate link that the person pastes | "Link provided", unless the site's terms allow a check |
| Open Badges, W3C credentials | File or address | By the standard |

Read each provider's current terms before building. This table is from November 2026. Accepted when: a two-page PDF reaches the review screen with positions, education and skills; the same file again proposes no duplicate; a LinkedIn export stores no connection; an archive over the limit is refused with nothing imported; an undo removes everything from that import; each item shows its source; raw files are gone after the set time.

## Detailed feature contracts (moved)

The detailed records for the highest-leverage features (F-01, F-12, F-84 and others) are in [SSOT §9](../SSOT.md#9-detailed-feature-specifications). The copy that was here was out of date in one place: it described the privacy-preserving proof as a zero-knowledge-style proof, which SSOT corrects (a hash commitment is not zero-knowledge). Only the inventory and the contract template below remain in this file.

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
