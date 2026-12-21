# Documentation vs Code vs Tests

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

The three sources of truth, compared per documented ID. **Documentation is intent, not implementation evidence**: a status below comes from the documented status (for features) or from whether code cites the ID, and is raised or flagged only by code and test evidence.

- Documented IDs come from `docs/registries/FEATURE_REGISTRY.md` (F-), `docs/experience/JOURNEY_REGISTRY.md` (J-) and `docs/registries/BUSINESS_RULE_REGISTRY.md` (BR-). They are graph nodes with the **same IDs**, so no second ID exists for the same entity.
- Code evidence: an `IMPLEMENTS` edge, when a route handler block in `server.ts` or a source file cites the ID (file and line on the edge). A citation is the code's own claim; files that implement a feature without citing it are invisible here.
- Test evidence: a `TESTED_BY` edge, when a test file cites the ID; ✓ = that file passed in the [execution run](EXECUTION_RESULTS.json), ✗ = it has failures.
- Feature status: the 2026-10-21 documented status, mapped to the map's vocabulary and **never changed by this map**. Where today's code or tests disagree with it, the row is flagged in the *Disagreement* column for an owner to review; confidence rises only with code and passing-test evidence.

## 1. Summary

| Measure | Value |
| --- | --- |
| Documented features | 173; documented status (2026-10-21): Partially implemented 87, Not implemented 75, Implemented, unverified 6, Deprecated or rejected 4, Broken or regressed 1 |
| Features cited by source code | 58 of 173 |
| Features cited by a test file | 66 of 173 (66 with a passing cited test file) |
| Documented *Not implemented*, but cited by endpoint handlers today | 0 |
| Documented implemented/partial, cited nowhere | 30 |
| Documented journeys cited by code or tests | 3 of 28 |
| Documented business rules cited by source | 92 of 248 (cited by tests: 104) |
| Endpoints citing no documented ID (code without a registry trace) | 200 of 300 |
| Screens citing no documented ID | 29 of 33 |
| Numeric claims in living docs that differ from source today | 8 of 16 living-doc claims checked (16 claims in total, including dated snapshots) |

## 2. Numeric claims in living documents

Each row is a number a document states, found by a fixed pattern, against the same quantity measured from source now. A mismatch usually means the document was written at an earlier commit; it is listed, not corrected here, because the owning document decides its own wording.

| Document | Line | Kind | Quantity | Document says | Source today | Result |
| --- | --- | --- | --- | --- | --- | --- |
| docs/INDEX.md | 180 | living | migration files | 68 | 68 | matches |
| docs/INDEX.md | 182 | living | unique method/path pairs | 297 | 297 | matches |
| docs/INDEX.md | 150 | living | documented features | 173 | 173 | matches |
| docs/INDEX.md | 151 | living | documented business rules | 248 | 248 | matches |
| docs/INDEX.md | 152 | living | documented journeys | 28 | 28 | matches |
| docs/INDEX.md | 234 | living | documented journeys | 28 | 28 | matches |
| docs/engineering/API_CONTRACTS.md | 224 | living | unique method/path pairs | 298 | 297 | differs from today |
| docs/engineering/API_CONTRACTS.md | 226 | living | unique method/path pairs | 297 | 297 | matches |
| docs/system-model/01-inventory-and-coverage.md | 5 | living | route registrations | 301 | 300 | differs from today |
| docs/system-model/01-inventory-and-coverage.md | 452 | living | route registrations | 281 | 300 | differs from today |
| docs/system-model/01-inventory-and-coverage.md | 3 | living | unique method/path pairs | 297 | 297 | matches |
| docs/system-model/01-inventory-and-coverage.md | 452 | living | unique method/path pairs | 278 | 297 | differs from today |
| docs/system-model/01-inventory-and-coverage.md | 444 | living | migration files | 53 | 68 | differs from today |
| docs/system-model/01-inventory-and-coverage.md | 454 | living | page components | 29 | 33 | differs from today |
| docs/SSOT.md | 6548 | living | migration files | 55 | 68 | differs from today |
| docs/SSOT.md | 6557 | living | migration files | 55 | 68 | differs from today |

Measured today: migration files 68, route registrations 300, unique method/path pairs 297, DURABLE_ROUTES size 180, DURABLE_ROUTES + STATELESS_ROUTES size 360, page components 33, documented features 173, documented journeys 28, documented business rules 248.

## 3. Features (F-01..F-173)

| ID | Feature | Category | Documented status (2026-10-21) | Cited by source | Cited by tests | Status/confidence | Disagreement |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F-01 | Authentication & Session | Identity | Partially implemented | none | integration/auth-profile.test.ts ✓, integration/reputation-visibility.test.ts ✓, e2e/auth-profile.spec.ts ✓, e2e/web-ui.spec.ts ✓ | PARTIALLY_IMPLEMENTED/MEDIUM |  |
| F-02 | Landing Page | Shell | Implemented, unverified | none | unit/web-shell.test.ts ✓ | IMPLEMENTED/MEDIUM |  |
| F-03 | Dashboard (Role-Adaptive) | Shell | Implemented, unverified | none | unit/web-shell.test.ts ✓ | IMPLEMENTED/MEDIUM |  |
| F-04 | Job Marketplace | Marketplace | Partially implemented | 11 API | unit/database-migrations.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, unit/production-config.test.ts ✓, unit/saved-searches-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, integration/saved-searches.test.ts ✓ (+3) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-05 | Post Job Studio | Marketplace | Partially implemented | 1 MOD (domain/job-templates) | unit/job-templates-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/job-templates.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/job-templates.spec.ts ✓, e2e/jobs-applications.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-06 | ATS / Candidate Pipeline | Recruiting | Partially implemented | 1 API | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/jobs-applications.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-07 | Learning Management System | Learning | Partially implemented | 2 SVC, 1 API, 1 SCR (/learning/:id, apps/api/src/storage/index.ts, apps/api/src/storage/lms-store.ts) | unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓, e2e/learning-page.spec.ts ✓, e2e/lesson-player.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-08 | Challenges Arena | Assessment | Broken or regressed | 2 SVC, 1 MOD, 1 SCR (domain/challenges, /assessments, apps/api/src/storage/index.ts) | unit/challenges-assessment-domain.test.ts ✓, integration/challenges-assessment.test.ts ✓, e2e/assessment-lms.spec.ts ✓, e2e/challenges.spec.ts ✓ | BROKEN/HIGH |  |
| F-09 | Professional Networking | Social | Partially implemented | 2 MOD, 2 SVC (domain/alumni-networks, domain/networking, apps/api/src/storage/index.ts) | unit/alumni-networks-domain.test.ts ✓, unit/database-migrations.test.ts ✓, unit/networking-domain.test.ts ✓, integration/alumni-networks.test.ts ✓, integration/networking.test.ts ✓, e2e/alumni-networks.spec.ts ✓ (+3) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-10 | Direct Messaging | Communication | Implemented, unverified | 1 API, 1 MOD (domain/messaging) | unit/messaging-domain.test.ts ✓, integration/messaging.test.ts ✓, e2e/resumes-networking-portfolio.spec.ts ✓ | IMPLEMENTED/HIGH |  |
| F-11 | AI Career Assistant (Basic) | AI | Partially implemented | none | unit/ai-gateway-domain.test.ts ✓, integration/ai-gateway.test.ts ✓ | PARTIALLY_IMPLEMENTED/MEDIUM |  |
| F-12 | Profile Management | Identity | Partially implemented | 1 MOD (domain/alumni-networks) | unit/alumni-networks-domain.test.ts ✓, integration/alumni-networks.test.ts ✓, integration/auth-profile.test.ts ✓, e2e/alumni-networks.spec.ts ✓, e2e/auth-profile.spec.ts ✓, e2e/messaging-notifications-ai.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-13 | Resume Builder | Identity | Partially implemented | 2 SVC (apps/api/src/storage/index.ts, apps/api/src/storage/resume-store.ts) | unit/resumes-domain.test.ts ✓, integration/resumes.test.ts ✓, e2e/messaging-notifications-ai.spec.ts ✓, e2e/portfolio-resumes.spec.ts ✓, e2e/resumes-networking-portfolio.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-14 | Notification Center | Communication | Implemented, unverified | none | unit/notifications-domain.test.ts ✓, integration/notifications.test.ts ✓, e2e/messaging-notifications-ai.spec.ts ✓ | IMPLEMENTED/MEDIUM |  |
| F-15 | Settings | Shell | Partially implemented | 8 API, 1 MOD (domain/settings) | unit/database-migrations.test.ts ✓, unit/settings-domain.test.ts ✓, integration/settings.test.ts ✓, e2e/analytics.spec.ts ✓, e2e/assessment-lms.spec.ts ✓, e2e/auth-profile.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-16 | Billing & Subscriptions | Monetization | Partially implemented | 9 API, 2 MOD, 1 SVC (domain/billing, domain/stripe-billing, apps/api/src/storage/index.ts) | unit/billing-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/billing.test.ts ✓, integration/stripe-billing.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, e2e/web-ui.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-17 | Admin Console | Governance | Partially implemented | 8 API, 2 SVC, 1 MOD (domain/admin, apps/api/src/storage/billing-store.ts, apps/api/src/storage/index.ts) | unit/admin-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/admin.test.ts ✓, pg/admin-audit.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-18 | Chrome Extension Companion | Edge | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-19 | Product Analytics | Telemetry | Partially implemented | 1 MOD (domain/analytics) | unit/analytics-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/analytics.test.ts ✓, e2e/analytics.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-20 | Command Search (⌘K) | Shell | Implemented, unverified | 1 COMP, 1 MOD (CommandPalette, domain/search) | unit/database-migrations.test.ts ✓, unit/search-domain.test.ts ✓, integration/search.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, e2e/settings-page.spec.ts ✓ | IMPLEMENTED/HIGH |  |
| F-21 | Error Recovery & Resilience | Shell | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-22 | Gamification & XP Ledger | Engagement | Partially implemented | 1 MOD (domain/gamification) | unit/database-migrations.test.ts ✓, unit/gamification-domain.test.ts ✓, integration/gamification.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-23 | Leaderboard & Badges | Engagement | Partially implemented | 1 MOD (domain/gamification) | unit/database-migrations.test.ts ✓, unit/gamification-domain.test.ts ✓, integration/gamification.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-24 | Trust, Safety & Moderation | Safety | Partially implemented | 10 API, 2 SVC (apps/api/src/storage/index.ts, apps/api/src/storage/moderation-store.ts) | unit/database-migrations.test.ts ✓, unit/moderation-domain.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-25 | Job Detail View | Marketplace | Implemented, unverified | 11 API | unit/database-migrations.test.ts ✓, unit/saved-searches-domain.test.ts ✓, integration/saved-searches.test.ts ✓, e2e/saved-searches-alerts.spec.ts ✓ | IMPLEMENTED/HIGH |  |
| F-26 | Portfolio Showcase | Identity | Partially implemented | 2 SVC, 1 MOD (domain/portfolio, apps/api/src/storage/index.ts, apps/api/src/storage/portfolio-store.ts) | unit/database-migrations.test.ts ✓, unit/portfolio-domain.test.ts ✓, integration/portfolio.test.ts ✓, e2e/portfolio-resumes.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-27 | Local Resume Match Preview | Edge | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-28 | External Job Page Scanner | Edge | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-29 | Scheduled Notification Digest | Communication | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-30 | Networking Stale-Request Nudges | Engagement | Not implemented | none | e2e/resumes-networking-portfolio.spec.ts ✓ | NOT_IMPLEMENTED/MEDIUM |  |
| F-31 | KPI Aggregation & Rollups | Analytics | Partially implemented | 1 MOD (domain/analytics) | unit/analytics-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/analytics.test.ts ✓, e2e/analytics.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-32 | Saved Searches & Job Alerts | Candidate | Partially implemented | 11 API, 2 SVC, 1 MOD (domain/search, apps/api/src/storage/index.ts, apps/api/src/storage/job-alert-store.ts) | unit/database-migrations.test.ts ✓, unit/saved-searches-domain.test.ts ✓, unit/search-domain.test.ts ✓, integration/saved-searches.test.ts ✓, integration/search.test.ts ✓, e2e/saved-searches-alerts.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-33 | Video Interview Rooms | Communication | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-34 | Multi-Entity Backend Search | Platform | Partially implemented | 1 MOD (domain/search) | unit/database-migrations.test.ts ✓, unit/search-domain.test.ts ✓, integration/search.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-35 | Feature Flag Console | Administration | Partially implemented | 8 API, 1 MOD, 1 SVC (domain/admin, apps/api/src/storage/index.ts) | unit/admin-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/admin.test.ts ✓, pg/feature-flags.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-36 | Application Draft Autosave | Candidate | Partially implemented | 2 SVC, 1 MOD (domain/application-drafts, apps/api/src/storage/index.ts, apps/api/src/storage/application-draft-store.ts) | unit/application-drafts-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/application-drafts.test.ts ✓, e2e/application-drafts.spec.ts ✓, pg/application-drafts.test.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-37 | Job Templates | Recruiting | Partially implemented | 1 MOD (domain/job-templates) | unit/database-migrations.test.ts ✓, unit/job-templates-domain.test.ts ✓, integration/job-templates.test.ts ✓, e2e/job-templates.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-38 | Legacy Chat Service (DEPRECATED) | Communication | Deprecated or rejected | none | none | DEPRECATED/LOW |  |
| F-39 | Unified Backend Stub (DEPRECATED) | Platform | Deprecated or rejected | none | none | DEPRECATED/LOW |  |
| F-40 | Institutional Managed Learning | Institutions | Partially implemented | 1 MOD (domain/alumni-networks) | unit/alumni-networks-domain.test.ts ✓, integration/alumni-networks.test.ts ✓, e2e/alumni-networks.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-41 | Procurement & Seat Licensing | Institutions | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-42 | Provider-Agnostic Media Engine | Platform | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-43 | B2B2C Graduation Flywheel | Institutions | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-44 | AI Media Enrichment | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-45 | Proctoring (Third-Party, vendor-gated OD-35) | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-46 | Institutional Analytics | Institutions | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-47 | Faculty Dashboard | Institutions | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-48 | OS Shell & Workbench | OS | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-49 | Automation & Agents | OS | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-50 | Institutional Course Marketplace | Institutions | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-51 | Media Health Monitoring | Platform | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-52 | Certificate Verification | Verification | Partially implemented | 4 API, 1 MOD, 1 SCR (domain/lms, /verify/:hash) | unit/certificate-verification-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/certificate-verification.test.ts ✓, e2e/certificate-verification.spec.ts ✓, e2e/credentials.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-53 | Professional Social Graph & Feed | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-54 | Content Publishing | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-55 | Groups & Communities | Community | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-56 | Organization & Institution Pages | Recruiting | Partially implemented | 21 API, 1 MOD (domain/employer-reputation) | unit/employer-reputation-domain.test.ts ✓, integration/employer-reputation.test.ts ✓, e2e/employer-reputation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-57 | Events & Webinars | Community | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-58 | Written Recommendations | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-59 | Outreach Credits (TalentMail) | Recruiting | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-60 | Profile Views & Privacy Controls | Networking | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-61 | Premium Candidate Tier (OD-34 gated) | Business | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-62 | Sponsored Content (NOT RECOMMENDED) | Business | Deprecated or rejected | none | none | DEPRECATED/LOW |  |
| F-63 | Business-Development Graph (NOT RECOMMENDED) | Intelligence | Deprecated or rejected | none | none | DEPRECATED/LOW |  |
| F-64 | LinkedIn Migration Engine | Integration | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-65 | LinkedIn Decoupling & Independence | Foundation | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-66 | Course Creation Studio | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-67 | Categories, Discovery & Comparison | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-68 | Quizzes, Practice Tests & Final Exams | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-69 | Assignments & Peer Review | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-70 | Learning Paths, Programs & Specializations | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-71 | Course Q&A, Discussions, Notes | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-72 | Course Reviews & Ratings | Learning | Not implemented | 1 MOD (domain/instructor-reputation) | unit/instructor-reputation-domain.test.ts ✓, integration/instructor-reputation.test.ts ✓, e2e/instructor-reputation.spec.ts ✓ | NOT_IMPLEMENTED/HIGH |  |
| F-73 | Course Commerce | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-74 | Instructor Platform | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-75 | Employer Insights | Intelligence | Partially implemented | 21 API, 1 MOD (domain/employer-reputation) | unit/employer-reputation-domain.test.ts ✓, integration/employer-reputation.test.ts ✓, e2e/employer-reputation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-76 | Coding Contests & Live Leaderboards | Assessment | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-77 | Skill Certification Exams | Assessment | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-78 | Practice Sets & Interview Prep | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-79 | Articles & Newsletters | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-80 | Profile Enhancements | Profile | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-81 | Identity Verification | Verification | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-82 | Student Learning Analytics | Analytics | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-83 | Admin Platform Expansion | Administration | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-84 | Skills Graph & Taxonomy | Platform | Partially implemented | 10 API, 2 MOD, 2 SVC, 1 COMP (SkillsSection, domain/skill-forecasting, domain/work-history-graph) | unit/database-migrations.test.ts ✓, unit/evidence-skills-domain.test.ts ✓, unit/skill-forecasting-domain.test.ts ✓, unit/talent-segmentation-domain.test.ts ✓, unit/work-history-graph-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ (+8) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-85 | Career Graph & Progression | Intelligence | Partially implemented | 1 API, 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, unit/database-migrations.test.ts ✓, unit/talent-segmentation-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, integration/talent-segmentation.test.ts ✓, e2e/career-trajectory.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-86 | Salary Intelligence | Intelligence | Partially implemented | 1 MOD, 1 SVC (domain/salary-intelligence, apps/api/src/storage/salary-store.ts) | unit/database-migrations.test.ts ✓, unit/salary-intelligence-domain.test.ts ✓, unit/skill-forecasting-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, integration/skill-forecasting.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-87 | Interview Experience Repository | Candidate | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-88 | Technical Interview Platform | Hiring | Partially implemented | 1 MOD, 1 SVC (domain/technical-interview, apps/api/src/storage/interview-store.ts) | unit/database-migrations.test.ts ✓, unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-89 | Contribution Verification System | Verification | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-90 | Peer Mentorship & Advisor Network | Community | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-91 | Career Readiness Assessment | Career | Partially implemented | 1 SCR (/career) | e2e/career-readiness.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-92 | Advanced Recruiter Search | Recruiting | Partially implemented | 2 API, 1 MOD (domain/talent-pool-intelligence) | unit/database-migrations.test.ts ✓, unit/talent-pool-intelligence-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-93 | Interview Video Recording & AI Feedback | Hiring | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-94 | Verified Work History & References | Verification | Partially implemented | 9 API, 1 MOD (domain/work-history-graph) | unit/database-migrations.test.ts ✓, unit/work-history-graph-domain.test.ts ✓, integration/work-history-graph.test.ts ✓, e2e/work-history-graph.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-95 | Career Transition Planning | Career | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-96 | Skill Evidence & Digital Credentials | Verification | Partially implemented | 2 API, 1 COMP (CredentialsSection) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓, e2e/credentials.spec.ts ✓, e2e/evidence-skills.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-97 | Real-Time Job Market Analytics | Intelligence | Partially implemented | 1 MOD (domain/skill-forecasting) | unit/skill-forecasting-domain.test.ts ✓, integration/skill-forecasting.test.ts ✓, e2e/skill-forecasting.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-98 | Employer Equity & Compensation Intelligence | Intelligence | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-99 | AI Career Coach (Enhanced) | AI | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-100 | Peer Project Collaboration | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-101 | Badge Marketplace & Recognition | Gamification | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-102 | Hiring Manager Portal | Recruiting | Partially implemented | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-103 | Candidate Comparison & Rubric | Recruiting | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-104 | Pre-Hire Assessment Customization | Hiring | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-105 | Post-Hire Analytics & ROI Tracking | Analytics | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-106 | Skill Prerequisite Engine | Learning | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-107 | Live Q&A with Instructors | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-108 | Expert Network Matching | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-109 | Salary Negotiation Guidance | Career | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-110 | Verified Skill Endorsements | Verification | Partially implemented | 1 MOD (domain/peer-credibility) | unit/peer-credibility-domain.test.ts ✓, integration/peer-credibility.test.ts ✓, e2e/peer-credibility.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-111 | Industry-Specific Learning Hubs | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-112 | Resume Parsing & Optimization | Candidate | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-113 | Recruiter Outreach Analytics | Recruiting | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-114 | Learning Impact Tracking | Analytics | Partially implemented | 2 API, 1 MOD (domain/learning-impact) | unit/database-migrations.test.ts ✓, unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-115 | Certification Exam Platform | Assessment | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-116 | Accessibility & Inclusive Learning | Platform | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-117 | Mobile-First Job Application | Candidate | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-118 | Emerging Skills Detection | Intelligence | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-119 | Diversity & Inclusion Analytics | Hiring | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-120 | API & Integration Platform | Platform | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-121 | Warm Introduction Paths | Networking | Partially implemented | none | unit/database-migrations.test.ts ✓, unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | PARTIALLY_IMPLEMENTED/MEDIUM |  |
| F-122 | Application Feedback Loop | Jobs | Partially implemented | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-123 | Skill Decay Tracking (Freshness Engine) | Verification | Partially implemented | 2 SVC (apps/api/src/storage/index.ts, apps/api/src/storage/skill-freshness-store.ts) | unit/database-migrations.test.ts ✓, unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-124 | Project Marketplace | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-125 | Alumni Networks | Networking | Partially implemented | 1 MOD (domain/alumni-networks) | unit/alumni-networks-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/alumni-networks.test.ts ✓, e2e/alumni-networks.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-126 | Interview Prep Marketplace | Careers | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-127 | Company Culture Assessment | Companies | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-128 | Offer Comparison Tool | Careers | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-129 | Leadership Development | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-130 | Freelance Marketplace | Jobs | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-131 | Apprenticeship Matching | Jobs | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-132 | Scholarship Discovery | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-133 | Volunteer Matching | Community | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-134 | Code Review Practice | Skills | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-135 | System Design Practice | Skills | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-136 | Micro-Learning | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-137 | Spaced Repetition | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-138 | Study Accountability Partners | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-139 | Local Communities & Meetups | Networking | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-140 | Affinity Groups | Community | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-141 | Onboarding Preparation | Careers | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-142 | Referral Request System | Jobs | Partially implemented | none | unit/database-migrations.test.ts ✓, unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | PARTIALLY_IMPLEMENTED/MEDIUM |  |
| F-143 | OSS Contribution Discovery | Portfolio | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-144 | Reputation Engine (multi-context) | Platform | Partially implemented | 21 API, 3 MOD (domain/employer-reputation, domain/instructor-reputation, domain/peer-credibility) | unit/database-migrations.test.ts ✓, unit/employer-reputation-domain.test.ts ✓, unit/instructor-reputation-domain.test.ts ✓, unit/peer-credibility-domain.test.ts ✓, unit/reputation-engine-domain.test.ts ✓, integration/employer-reputation.test.ts ✓ (+7) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-145 | Recommendation Engine Core | Platform | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-146 | Activity & Contribution Tracking | Platform | Partially implemented | 1 API, 1 MOD (domain/activity-contributions) | unit/activity-contributions-domain.test.ts ✓, unit/behavioral-talent-discovery-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/activity-contributions.test.ts ✓, integration/behavioral-talent-discovery.test.ts ✓, e2e/activity-contributions.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-147 | Unified Search & Discovery | Platform | Partially implemented | 1 API | integration/search.test.ts ✓, e2e/unified-search.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-148 | Instructor Reputation System | Reputation | Partially implemented | 2 API, 1 MOD (domain/instructor-reputation) | unit/database-migrations.test.ts ✓, unit/instructor-reputation-domain.test.ts ✓, integration/instructor-reputation.test.ts ✓, e2e/instructor-reputation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-149 | Employer Reputation & Brand System | Reputation | Partially implemented | 21 API, 1 MOD (domain/employer-reputation) | unit/database-migrations.test.ts ✓, unit/employer-reputation-domain.test.ts ✓, integration/employer-reputation.test.ts ✓, e2e/employer-reputation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-150 | Peer Credibility Networks | Reputation | Partially implemented | 2 MOD (domain/behavioral-talent-discovery, domain/peer-credibility) | unit/behavioral-talent-discovery-domain.test.ts ✓, unit/database-migrations.test.ts ✓, unit/peer-credibility-domain.test.ts ✓, integration/behavioral-talent-discovery.test.ts ✓, integration/peer-credibility.test.ts ✓, e2e/behavioral-talent-discovery.spec.ts ✓ (+1) | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-151 | Skill Supply/Demand Forecasting | Intelligence | Partially implemented | 1 MOD (domain/skill-forecasting) | unit/database-migrations.test.ts ✓, unit/skill-forecasting-domain.test.ts ✓, integration/skill-forecasting.test.ts ✓, e2e/skill-forecasting.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-152 | Career Trajectory Analysis | Intelligence | Partially implemented | 2 API, 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-153 | Learning Impact Dashboard (Enhanced) | Intelligence | Partially implemented | 2 API, 1 MOD (domain/learning-impact) | unit/database-migrations.test.ts ✓, unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-154 | Interview Prediction & Benchmarking | Intelligence | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-155 | Adaptive Learning System | Personalization | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-156 | Professional Development Plan System | Career | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-157 | Skills Co-Learning Path Optimizer | Learning | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-158 | Talent Pool Intelligence & Analytics | Recruiting | Partially implemented | 3 API, 1 MOD (domain/talent-pool-intelligence) | unit/database-migrations.test.ts ✓, unit/talent-pool-intelligence-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-159 | Behavioral Talent Discovery | Discovery | Partially implemented | 3 API | unit/behavioral-talent-discovery-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/behavioral-talent-discovery.test.ts ✓, e2e/behavioral-talent-discovery.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-160 | Talent Segmentation & Classification | Analytics | Partially implemented | 4 API | unit/database-migrations.test.ts ✓, unit/talent-segmentation-domain.test.ts ✓, integration/talent-segmentation.test.ts ✓, e2e/talent-segmentation.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-161 | Internal Mobility & Succession Platform | Enterprise | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-162 | Verified Work History Network & Graph | Verification | Partially implemented | 9 API, 1 MOD (domain/work-history-graph) | unit/database-migrations.test.ts ✓, unit/work-history-graph-domain.test.ts ✓, integration/work-history-graph.test.ts ✓, e2e/work-history-graph.spec.ts ✓ | PARTIALLY_IMPLEMENTED/HIGH |  |
| F-163 | Credential Wallet & Portability | Credential | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-164 | Skills Evidence Narrative & Storytelling | Credential | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-165 | Diversity, Equity & Inclusion Data System | Analytics | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-166 | Interview Performance Benchmarking | Analytics | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-167 | Candidate Comparison & Rubric (Enhanced) | Hiring | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-168 | Hiring Prediction & Success Modeling | Analytics | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-169 | Community Contribution Scoring & Recognition | Community | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-170 | Expert Network (Enhanced) | Community | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-171 | Employer Brand Management System | Company | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |
| F-172 | Advanced Compensation Intelligence | Analytics | Partially implemented | none | none | PARTIALLY_IMPLEMENTED/LOW | documented as (partially) implemented, but no source or test file cites the ID |
| F-173 | Company-to-Skills Mapping | Intelligence | Not implemented | none | none | NOT_IMPLEMENTED/LOW |  |

## 4. Code without a registry trace

Endpoints whose handler block cites no F-/BR- ID, by API module: skills 16, reputation 13, interviews 13, jobs 11, alumni 11, auth 8, networking 8, evidence 7, applications 7, organizations 7, imports 7, resumes 7, connections 6, job-templates 6, portfolio 6, referrals 6, activity 5, ai 5, challenges 5, files 5, notifications 5, salaries 5, career 4, gamification 4, search 4, profile 3, billing 3, analytics 3, goals 3, recruiter 3, feature-flags 1, feedback 1, learning 1, candidates 1. Screens: /, /login, /signup, /forgot-password, /reset-password, /checkout, /privacy, /terms, /jobs, /jobs/:id, /reference/:id, /dashboard, /applications, /evidence, /import, /goal, /profile, /settings, /portfolio, /resumes, /network, /learning, /notifications, /messages, /messages/:id, /hiring, /hiring/jobs/:id, /admin, /*.

## 5. Journeys (J-01..J-28)

See [USER_JOURNEYS section 4](../journeys/USER_JOURNEYS.md). 25 of 28 documented journeys are named by no code or test.

## 6. Business rules (BR-01..BR-248)

| ID | Rule (registry text) | Cited by source | Cited by tests | Status/confidence |
| --- | --- | --- | --- | --- |
| BR-01 | Only `ROLE_RECRUITER`/`ROLE_ADMIN` may create/edit job postings | 2 MOD (domain/job-templates, domain/jobs) | unit/database-migrations.test.ts ✓, unit/job-templates-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/job-templates.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/job-templates.spec.ts ✓ (+1) | IMPLEMENTED/HIGH |
| BR-02 | Only `ROLE_USER` may submit applications; recruiters may not apply | 2 MOD (domain/application-drafts, domain/applications) | unit/application-drafts-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/application-drafts.test.ts ✓, integration/jobs-applications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-03 | Candidates review own applications only; recruiters all for their companies | 1 MOD (domain/applications) | integration/technical-interview.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-04 | Only recruiters/admins create scorecards and notes | none | none | UNKNOWN/LOW |
| BR-05 | User edits own profile only; admin any | none | none | UNKNOWN/LOW |
| BR-06 | Flags, audit, settings, user mgmt, moderation are admin-only | 2 MOD (domain/admin, domain/settings) | unit/admin-domain.test.ts ✓, unit/settings-domain.test.ts ✓, integration/admin.test.ts ✓, integration/settings.test.ts ✓, e2e/analytics.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-07 | Billing actions available to recruiters, not users/admins | none | none | UNKNOWN/LOW |
| BR-08 | Route-level RBAC matches shared route registry | none | none | UNKNOWN/LOW |
| BR-09 | Domain-level authorization backs state-changing commands | none | none | UNKNOWN/LOW |
| BR-10 | Job publish-readiness rule server-validated | none | e2e/assessment-lms.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-11 | Job lifecycle: draft→pending_approval→approved→scheduled→published→paused→closed→archived | 1 MOD (domain/jobs) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-12 | Recruiters update/publish/archive only own-company jobs | 3 MOD (domain/application-feedback, domain/job-templates, domain/jobs) | unit/application-feedback-domain.test.ts ✓, unit/database-migrations.test.ts ✓, unit/job-templates-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/application-feedback.test.ts ✓, integration/job-templates.test.ts ✓ (+4) | IMPLEMENTED/HIGH |
| BR-13 | Hidden jobs are client-preference; reversible | none | e2e/messaging-notifications-ai.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-14 | Saved-search digest runs as service-owned/audited scheduler | none | none | UNKNOWN/LOW |
| BR-15 | No duplicate ACTIVE application per user per job (partial UNIQUE + 90-day cooldown post-terminal) | 2 MOD (domain/application-drafts, domain/applications) | unit/application-drafts-domain.test.ts ✓, unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, pg/core-persistence.test.ts ✓, e2e/application-drafts.spec.ts ✓, e2e/mutation-feedback.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-16 | No applications to closed/unavailable jobs | 1 MOD (domain/applications) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-17 | Application lifecycle server-owned append-only | none | none | UNKNOWN/LOW |
| BR-18 | Application drafts autosave 30s; recoverable; versions retained | 1 MOD, 1 SVC (domain/application-drafts, apps/api/src/storage/application-draft-store.ts) | unit/application-drafts-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/application-drafts.test.ts ✓, e2e/application-drafts.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-19 | Candidate notes/scorecards recruiter-scoped; never candidate-visible | 1 MOD (domain/applications) | integration/core-notifications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-20 | Status-event history append-only | none | none | UNKNOWN/LOW |
| BR-21 | Lesson completion idempotent | none | integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-22 | Lesson prerequisites gate progression | 1 MOD, 1 SCR (domain/lms, /learning/:id) | unit/lms-domain.test.ts ✓, unit/web-course.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-23 | Course completion → certificate + XP bonus | 2 MOD (domain/evidence, domain/lms) | unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/assessment-lms.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-24 | Challenge language allowlist; execution limits per TD-05 | 1 MOD (domain/assessment) | unit/challenges-assessment-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-25 | XP idempotent UNIQUE(user_id, reference_type, reference_id); daily cap **200 XP/day** | 2 MOD (domain/assessment, domain/gamification) | unit/challenges-assessment-domain.test.ts ✓, unit/gamification-domain.test.ts ✓, integration/gamification.test.ts ✓, e2e/assessment-lms.spec.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, unit/xp-awarder.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-26 | Resume exports append-only; artifact soft-delete | 1 MOD, 1 SVC (domain/resumes, apps/api/src/storage/resume-store.ts) | unit/database-migrations.test.ts ✓, unit/resumes-domain.test.ts ✓, integration/resumes.test.ts ✓, e2e/resumes-networking-portfolio.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-27 | Analytics metadata whitelist-only; no raw text/tokens/secrets | 1 MOD (domain/analytics) | unit/analytics-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/analytics.test.ts ✓, e2e/analytics.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-28 | Admin status distinguishes live/inferred/degraded/not-configured | 1 MOD (domain/admin) | unit/admin-domain.test.ts ✓, integration/admin.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-29 | Admin actions: confirmation + audit + rollback | 1 MOD (domain/admin) | unit/admin-domain.test.ts ✓, integration/admin.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-30 | Extension data stays in chrome.storage.local; no sync/fetch/network | none | none | UNKNOWN/LOW |
| BR-31 | Schedulers dry-run default; idempotent delivery keys | none | none | UNKNOWN/LOW |
| BR-32 | Subscription state webhook-owned | none | none | UNKNOWN/LOW |
| BR-33 | AI drafts never auto-commit to records | none | none | UNKNOWN/LOW |
| BR-34 | T&S report lifecycle pending→under_review→resolved/dismissed | 1 MOD (domain/moderation) | unit/moderation-domain.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-35 | SUPERSEDED — closures cited in SSOT §10.19 (ADR-029) | none | unit/registry-id-tags.test.ts ✓ | UNKNOWN/MEDIUM |
| BR-036 | Jobs require approved org + verified owner | none | none | UNKNOWN/LOW |
| BR-037 | Applications require ≥70% profile | none | none | UNKNOWN/LOW |
| BR-038 | Candidates may apply only to open jobs | 1 MOD (domain/applications) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-039 | Duplicate applications prevented (DB + app) | 1 MOD (domain/applications) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, e2e/jobs-applications.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-040 | Recruiters access only their org's applications | 1 MOD (domain/applications) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/jobs-applications.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-041 | Strict application state machine | 1 MOD (domain/applications) | unit/jobs-applications-domain.test.ts ✓, integration/jobs-applications.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-042 | Offers require completed HM-scoped scorecard review | none | none | UNKNOWN/LOW |
| BR-043 | Resumes are scanned for viruses before text extraction | none | none | UNKNOWN/LOW |
| BR-044 | Extracted resume text encrypted at rest | none | none | UNKNOWN/LOW |
| BR-045 | Rejection emails sent with configurable delay (default 24h) | none | none | UNKNOWN/LOW |
| BR-046 | Course enrollments unique per (user, course) for active status | 1 MOD (domain/lms) | unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-047 | Module progress strictly sequential | 1 MOD, 1 SCR (domain/lms, /learning/:id) | unit/lms-domain.test.ts ✓, unit/web-course.test.ts ✓, integration/lms-courses.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-048 | Course completion requires passing final assessment (≥70%) | none | none | UNKNOWN/LOW |
| BR-049 | Challenge submissions run in isolated sandbox | none | unit/challenges-assessment-domain.test.ts ✓, integration/challenges-assessment.test.ts ✓ | UNKNOWN/MEDIUM |
| BR-050 | Sandbox execution has hard resource limits (30s CPU, 512MB RAM, 1GB disk) | 1 MOD (domain/challenges) | none | IMPLEMENTED/MEDIUM |
| BR-051 | Challenge test cases split: public + hidden | 1 MOD (domain/challenges) | unit/challenges-assessment-domain.test.ts ✓, integration/challenges-assessment.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-052 | Plagiarism detection runs asynchronously | none | none | UNKNOWN/LOW |
| BR-053 | Badges minted only upon verified milestone completion | none | none | UNKNOWN/LOW |
| BR-054 | Referral rewards pay out after referred candidate's first verified hire | none | none | UNKNOWN/LOW |
| BR-055 | Subscription changes apply at period boundary (or prorated) | none | none | UNKNOWN/LOW |
| BR-056 | Entitlements derive from active subscription only | none | none | UNKNOWN/LOW |
| BR-057 | Jobs auto-close after expiry (configurable, default 60 days) | none | none | UNKNOWN/LOW |
| BR-058 | Applications auto-archive after 90 days in submitted | none | none | UNKNOWN/LOW |
| BR-059 | Moderation flags expire after 7 days if not actioned | none | none | UNKNOWN/LOW |
| BR-060 | XP transactions unique per (user, reference_type, reference_id) | none | none | UNKNOWN/LOW |
| BR-061 | Profile completeness ≥70% gate for job applications | none | none | UNKNOWN/LOW |
| BR-062 | Verified organizations receive accelerated job approval | none | none | UNKNOWN/LOW |
| BR-063 | Candidates may request data export; delivered within 30 days | none | none | UNKNOWN/LOW |
| BR-064 | Recruiters see verified signals on candidate profiles | none | none | UNKNOWN/LOW |
| BR-065 | AI output presentation follows capability-specific evaluation and uncertainty policy; no universal confidence  | none | none | UNKNOWN/LOW |
| BR-066 | AI outputs that fail the capability-specific quality/evaluation gate are suppressed or routed to human/non-AI  | none | none | UNKNOWN/LOW |
| BR-067 | All admin actions are audit-logged | 1 MOD, 1 SVC (domain/admin, apps/api/src/storage/index.ts) | unit/admin-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/admin.test.ts ✓, pg/admin-audit.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-068 | Account termination requires Platform Admin dual approval | 2 MOD, 1 SVC (domain/admin, domain/moderation, apps/api/src/storage/moderation-store.ts) | unit/admin-domain.test.ts ✓, unit/moderation-domain.test.ts ✓, integration/admin.test.ts ✓, integration/moderation.test.ts ✓, e2e/gamification-billing-admin-search.spec.ts ✓, e2e/moderation.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-069 | Interviewer inactivity auto-escalation: 7 business days → HM escalation; 14 days → auto-transition stale_withd | none | none | UNKNOWN/LOW |
| BR-070 | Candidate non-response auto-release: 5 business days → reminders; 8 days → candidate_unresponsive | none | none | UNKNOWN/LOW |
| BR-071 | Abandoned requisition protection: >21 calendar days → review; 30 days → auto-pause + billing credit | none | none | UNKNOWN/LOW |
| BR-072 | Managed learners access course only while org holds unexpired assigned seat | none | none | UNKNOWN/LOW |
| BR-073 | Seat revocation triggers 7-day grace; in-progress assessments never interrupted | none | none | UNKNOWN/LOW |
| BR-074 | Seat consumption atomic; last-seat concurrency never oversells | none | none | UNKNOWN/LOW |
| BR-075 | Revoked seat returns to pool; learner progress and certificates retained | none | none | UNKNOWN/LOW |
| BR-076 | Graduation transition retains all verified signals and severs FERPA-restricted records | none | none | UNKNOWN/LOW |
| BR-077 | Bulk imports require dry-run validation preview; no silent partial imports | none | none | UNKNOWN/LOW |
| BR-078 | Faculty/Proctor hold no org-level billing, licensing, or user-management privileges | none | none | UNKNOWN/LOW |
| BR-079 | Employer-facing student showcases require recorded, revocable consent | none | none | UNKNOWN/LOW |
| BR-080 | Every org-owned record scoped by `organization_id`; cross-tenant reads prohibited | none | none | UNKNOWN/LOW |
| BR-081 | Institutional pricing tiers configurable per course/package; never hard-coded | none | none | UNKNOWN/LOW |
| BR-082 | Course-access authorization server-side: org + learner + license + enrollment + validity | none | none | UNKNOWN/LOW |
| BR-083 | External media validated before publication; invalid/private/embed-blocked rejected | none | none | UNKNOWN/LOW |
| BR-084 | Provider embedding restrictions never bypassed; protected content never downloaded | none | none | UNKNOWN/LOW |
| BR-085 | Provider capabilities determine available playback/completion settings | none | none | UNKNOWN/LOW |
| BR-086 | Broken external provider isolated to affected content item; course remains functional | none | none | UNKNOWN/LOW |
| BR-087 | Platform stores learner progress even for externally hosted playback where trackable | none | none | UNKNOWN/LOW |
| BR-088 | Unsupported providers produce explicit errors, never silent broken embeds | none | none | UNKNOWN/LOW |
| BR-089 | Authors attest right to use external content before publication | none | none | UNKNOWN/LOW |
| BR-090 | Org provider allowlists enforced server-side | none | none | UNKNOWN/LOW |
| BR-091 | Course submission requires ≥5 lessons and ≥30 min total content | 1 MOD (domain/lms) | unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-092 | Course requires ≥1 video or text lesson (no quiz-only courses) | 1 MOD (domain/lms) | unit/lms-domain.test.ts ✓, integration/lms-courses.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-093 | Structural edits to a published course require a new version | none | none | UNKNOWN/LOW |
| BR-094 | Free-preview lessons ≤20% of course content | none | none | UNKNOWN/LOW |
| BR-095 | Rating requires ≥20% course progress and verified enrolment | none | none | UNKNOWN/LOW |
| BR-096 | Category assignment required before submission | none | none | UNKNOWN/LOW |
| BR-097 | Instructor must have an approved profile before publishing | none | none | UNKNOWN/LOW |
| BR-098 | Course image ≥750×422, ≤4MB | none | none | UNKNOWN/LOW |
| BR-099 | Coupon cannot reduce price below platform minimum | none | none | UNKNOWN/LOW |
| BR-100 | Refund window 30 days from purchase (configurable), pro-rated after | none | none | UNKNOWN/LOW |
| BR-101 | Instructor earnings = 70% of net revenue after platform commission (configurable) | none | none | UNKNOWN/LOW |
| BR-102 | Course announcements limited to 1/day/course | none | none | UNKNOWN/LOW |
| BR-103 | Peer review requires ≥2 completed reviews per submission | none | none | UNKNOWN/LOW |
| BR-104 | Instructor cannot review or rate own course | none | none | UNKNOWN/LOW |
| BR-105 | Course version preserves existing student progress | none | none | UNKNOWN/LOW |
| BR-106 | Learning-path courses complete in declared order when sequenced | none | none | UNKNOWN/LOW |
| BR-107 | Quiz attempts bounded by configured max; practice quizzes unlimited | none | none | UNKNOWN/LOW |
| BR-108 | Graded quiz contributes to course grade; passing score configurable | none | none | UNKNOWN/LOW |
| BR-109 | Final exam cumulative; required for course completion when configured | none | none | UNKNOWN/LOW |
| BR-110 | Program certificate issued only when all required path courses complete | none | none | UNKNOWN/LOW |
| BR-111 | Assignment late submission flagged, graded per instructor policy | none | none | UNKNOWN/LOW |
| BR-112 | Auto-grading for code assignments reuses the challenge sandbox | none | none | UNKNOWN/LOW |
| BR-113 | Question-bank reuse preserves per-attempt snapshots (no retroactive edits) | none | none | UNKNOWN/LOW |
| BR-114 | Course archive/unpublish preserves enrolled-student access per policy | none | none | UNKNOWN/LOW |
| BR-115 | All course purchases are idempotent and webhook-owned | none | none | UNKNOWN/LOW |
| BR-116 | One reaction per user per target; changeable, never additive | none | none | UNKNOWN/LOW |
| BR-117 | One repost per user per post | none | none | UNKNOWN/LOW |
| BR-118 | Post edits retain an "edited" marker and version history | none | none | UNKNOWN/LOW |
| BR-119 | Comment authors and post authors may moderate; authors may disable comments | none | none | UNKNOWN/LOW |
| BR-120 | Mentions notify only if the recipient allows mentions | 1 MOD (domain/notifications) | unit/notifications-domain.test.ts ✓, integration/notifications.test.ts ✓, e2e/messaging-notifications-ai.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-121 | Follows unique; blocked/muted targets cannot be followed | none | none | UNKNOWN/LOW |
| BR-122 | Post visibility enforced server-side (public/connections/org/private) | none | none | UNKNOWN/LOW |
| BR-123 | Newsletter subscriptions opt-in only; one-click unsubscribe (RFC 8058) | none | none | UNKNOWN/LOW |
| BR-124 | Feed must always offer a chronological view; ranking factors disclosed on demand | none | none | UNKNOWN/LOW |
| BR-125 | UGC passes pre-publish abuse scan; post rate limits per actor | 1 MOD (domain/moderation) | unit/moderation-domain.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-126 | Sponsored content labelled as sponsored; never undisclosed in organic ranking | none | none | UNKNOWN/LOW |
| BR-127 | Mute hides content without unfollowing and without notifying the muted party | none | none | UNKNOWN/LOW |
| BR-128 | Minors (16+) get private-by-default profiles and restricted outreach | none | none | UNKNOWN/LOW |
| BR-129 | Outreach credit consumed on send to a non-connection; refunded on reply within 7 days | none | none | UNKNOWN/LOW |
| BR-130 | Outreach weekly caps: 20 (Pro), 50 (Team), custom (Enterprise) | none | none | UNKNOWN/LOW |
| BR-131 | Endorsements require an existing connection | 1 MOD (domain/peer-credibility) | unit/peer-credibility-domain.test.ts ✓, integration/erasure-ephemeral.test.ts ✓, integration/peer-credibility.test.ts ✓, integration/privacy-boundaries.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-132 | Written recommendations display only after recipient acceptance | none | none | UNKNOWN/LOW |
| BR-133 | Profile-view logging honours the viewer's privacy mode | none | none | UNKNOWN/LOW |
| BR-134 | Identity-verification badges only via approved partners; failure never blocks core use | none | none | UNKNOWN/LOW |
| BR-135 | Salary aggregates displayed only with reports from ≥10 different people for a role/location cell ([ADR-028](.. | none | none | UNKNOWN/LOW |
| BR-136 | Anonymous reviews hide identity from employer and public, never from Platform Admin/legal | none | none | UNKNOWN/LOW |
| BR-137 | Company responses are appended, never edit the original review | none | none | UNKNOWN/LOW |
| BR-138 | Interview questions require moderation before public display | none | none | UNKNOWN/LOW |
| BR-139 | Contest submissions locked at server-authoritative end time; clock skew never extends | none | none | UNKNOWN/LOW |
| BR-140 | Certification exam pass requires the configured score in a single attempt (retake policy configurable) | none | none | UNKNOWN/LOW |
| BR-141 | Skills taxonomy curated by Platform Admin; no user can create canonical skills | 1 SVC (apps/api/src/storage/skill-relationship-store.ts) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-142 | Skill relationships are directional: `prerequisite_of`, `subskill_of`, `supersedes` | none | none | UNKNOWN/LOW |
| BR-143 | Correlations (`correlates_with`) are bidirectional and computed statistically | none | none | UNKNOWN/LOW |
| BR-144 | Every course, challenge, job, and candidate skill tag MUST reference a canonical skill | none | unit/job-templates-domain.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/job-templates.test.ts ✓, e2e/job-templates.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-145 | Skill market signals update daily from aggregated data | none | none | UNKNOWN/LOW |
| BR-146 | Skill graph traversal depth bounded (max 5 hops) | 1 MOD (domain/skills) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-147 | Skill relationships must be acyclic for `prerequisite_of` (validated at write time) | 1 MOD, 1 SVC (domain/skills, apps/api/src/storage/skill-relationship-store.ts) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-148 | Emerging skills require minimum 5 independent signals before taxonomy promotion | none | none | UNKNOWN/LOW |
| BR-149 | Credentials are append-only; revocation creates a new record with `revoked_at` | 1 MOD (domain/evidence) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-150 | Every credential has a public verification URL (no PII exposed) | 2 MOD (domain/evidence, domain/lms) | unit/certificate-verification-domain.test.ts ✓, unit/database-migrations.test.ts ✓, unit/evidence-skills-domain.test.ts ✓, unit/lms-domain.test.ts ✓, integration/certificate-verification.test.ts ✓, integration/evidence-skills.test.ts ✓ (+4) | IMPLEMENTED/HIGH |
| BR-151 | Credential evidence links are immutable once issued | none | none | UNKNOWN/LOW |
| BR-152 | Endorsement weights derive from endorser's verified reputation + relationship proximity | none | none | UNKNOWN/LOW |
| BR-153 | Anonymous endorsements are not permitted (P-01) | none | unit/peer-credibility-domain.test.ts ✓, integration/peer-credibility.test.ts ✓, e2e/peer-credibility.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-154 | Appeal path exists for disputed credentials; SLA ≤7 days | 2 MOD (domain/lms, domain/moderation) | unit/certificate-verification-domain.test.ts ✓, unit/moderation-domain.test.ts ✓, integration/certificate-verification.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/moderation.test.ts ✓, e2e/moderation.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-155 | Privacy-preserving proofs allow skill verification without revealing full profile | 2 MOD (domain/evidence, domain/lms) | unit/evidence-skills-domain.test.ts ✓, integration/evidence-skills.test.ts ✓, integration/lms-courses.test.ts ✓, e2e/evidence-skills.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-156 | Credential issue requires underlying achievement verified by platform activity | none | none | UNKNOWN/LOW |
| BR-157 | Career outcome tracking requires explicit user opt-in | 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-158 | Aggregated career data requires `min_cohort_k` for display: k ≥ 10 different people by default; stricter featu | 1 MOD (domain/career-trajectory) | none | IMPLEMENTED/MEDIUM |
| BR-159 | Individual career transitions visible only to the user | 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-160 | Progression benchmarks by role require ≥20 data points to publish | 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-161 | Salary progression tracked separately from base salary | 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-162 | Career graph updates do not retroactively alter historical benchmarks | none | none | UNKNOWN/LOW |
| BR-163 | Career path recommendations must disclose data sources and confidence intervals | 1 MOD (domain/career-trajectory) | unit/career-trajectory-domain.test.ts ✓, integration/career-trajectory.test.ts ✓, e2e/career-trajectory.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-164 | Reputation score is derived, never manually set | none | none | UNKNOWN/LOW |
| BR-165 | Reputation is skill-specific | none | none | UNKNOWN/LOW |
| BR-166 | Time-decay: signals older than 24 months count less | none | none | UNKNOWN/LOW |
| BR-167 | Reputation is private by default; recruiter visibility requires candidate consent or active application | none | integration/reputation-engine.test.ts ✓, integration/reputation-visibility.test.ts ✓, e2e/reputation-engine.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-168 | Reputation signals are auditable | none | none | UNKNOWN/LOW |
| BR-169 | Interview recording requires dual consent | 1 MOD, 1 SVC (domain/technical-interview, apps/api/src/storage/interview-store.ts) | unit/database-migrations.test.ts ✓, unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-170 | Recordings encrypted at rest; retention ≤90 days unless extended | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-171 | AI feedback is advisory; never a hiring decision input without human review | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-172 | AI analysis excludes protected attributes | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-173 | Interview questions are company-scoped; not visible to candidates before assessment | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, security/core-authz.test.ts ✓, e2e/technical-interview.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓, pg/interviews.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-174 | Assessment scores are append-only; changes are compensating entries | 1 MOD (domain/technical-interview) | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-175 | Live coding environment reuses the challenge sandbox | none | unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, e2e/technical-interview.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-176 | Comparison across candidates uses structured rubrics, never free-form scores | 1 MOD, 1 SVC (domain/technical-interview, apps/api/src/storage/interview-store.ts) | unit/database-migrations.test.ts ✓, unit/technical-interview-domain.test.ts ✓, integration/technical-interview.test.ts ✓, security/core-authz.test.ts ✓, e2e/technical-interview.spec.ts ✓, pg/interviews.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-177 | Salary reports require verification: self-reported (0.5) or verified via employment (1.0) | 1 MOD, 1 SVC (domain/salary-intelligence, apps/api/src/storage/salary-store.ts) | unit/database-migrations.test.ts ✓, unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-178 | Aggregated salary data requires verified reports from k ≥ 10 different people per cell; a caller can raise the | 1 MOD (domain/salary-intelligence) | unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-179 | Salary data displayed in minor units + ISO-4217 currency | none | none | UNKNOWN/LOW |
| BR-180 | Company-specific salary data shown only if company has ≥3 reports OR opted in | 1 MOD (domain/salary-intelligence) | unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-181 | Users may withdraw their salary submission at any time | 1 MOD (domain/salary-intelligence) | unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-182 | Salary intelligence updates quarterly; historical data versioned | none | none | UNKNOWN/LOW |
| BR-183 | Equity data (F-98) separately aggregated from salary | 1 MOD, 1 SVC (domain/salary-intelligence, apps/api/src/storage/salary-store.ts) | unit/database-migrations.test.ts ✓, unit/salary-intelligence-domain.test.ts ✓, integration/salary-intelligence.test.ts ✓, e2e/salary-intelligence.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-184 | Recommendation factors must be disclosed ("why am I seeing this?") | none | none | UNKNOWN/LOW |
| BR-185 | Recommendations never use protected attributes | none | none | UNKNOWN/LOW |
| BR-186 | Users can dismiss recommendations; dismissals train the model | none | none | UNKNOWN/LOW |
| BR-187 | Recommendations may not include promoted content without explicit "sponsored" label | none | none | UNKNOWN/LOW |
| BR-188 | Recommendation engine must be replaceable without breaking downstream features | none | none | UNKNOWN/LOW |
| BR-189 | Course outcome correlation requires ≥30 enrolled learners with measurable outcomes | 1 MOD (domain/learning-impact) | unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓, unit/route-rules-in-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-190 | Individual learner outcomes are never exposed without consent | 1 MOD (domain/learning-impact) | unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-191 | Course quality scores derived from outcomes visible to instructors, not publicly ranked | none | integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-192 | Learning impact analytics do not create incentives to lower standards | none | none | UNKNOWN/LOW |
| BR-193 | Correlation is not causation — all outcome claims labelled as correlational | 1 MOD (domain/learning-impact) | unit/learning-impact-domain.test.ts ✓, integration/learning-impact.test.ts ✓, e2e/learning-impact.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-194 | Peer mentorship sessions have a 30-day inactivity auto-close | none | none | UNKNOWN/LOW |
| BR-195 | Expert network calls may be paid; platform takes a transparent fee | none | none | UNKNOWN/LOW |
| BR-196 | Industry hubs must have ≥3 active contributors to display | none | none | UNKNOWN/LOW |
| BR-197 | Resume parsing never auto-applies changes without user review | none | none | UNKNOWN/LOW |
| BR-198 | Custom assessments must be approved by Platform Admin before deployment | none | none | UNKNOWN/LOW |
| BR-199 | Candidate comparison requires verified profiles only | none | none | UNKNOWN/LOW |
| BR-200 | DE&I analytics use aggregated data only; individual demographic data never stored | 2 MOD (domain/talent-pool-intelligence, domain/talent-segmentation) | unit/talent-pool-intelligence-domain.test.ts ✓, unit/talent-segmentation-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, integration/talent-segmentation.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓, e2e/talent-segmentation.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-201 | Post-hire analytics require employer consent and are aggregate-only | none | unit/talent-pool-intelligence-domain.test.ts ✓, integration/talent-pool-intelligence.test.ts ✓, e2e/talent-pool-intelligence.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-202 | Badge marketplace prohibits paid badges; all badges earned | none | none | UNKNOWN/LOW |
| BR-203 | Mobile-first application must maintain feature parity with desktop | none | none | UNKNOWN/LOW |
| BR-204 | Accessibility is a release gate; WCAG 2.2 AA mandatory | none | none | UNKNOWN/LOW |
| BR-205 | API access requires enterprise tier; rate-limited per CON-006 | none | none | UNKNOWN/LOW |
| BR-206 | Emerging skills require platform-wide adoption before taxonomy promotion | none | none | UNKNOWN/LOW |
| BR-207 | Job market analytics require k ≥10 data points per geographic cell | none | none | UNKNOWN/LOW |
| BR-208 | All new AI-powered features inherit AI safety rules SSOT §15.10 (ADR-029) | none | none | UNKNOWN/LOW |
| BR-209 | Introducer consent required for each introduction | 1 MOD (domain/warm-introductions) | unit/database-migrations.test.ts ✓, unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-210 | Max path depth = 4 | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-211 | Max 10 intro requests/week/user | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-212 | Introducer can opt out of intro services | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-213 | Target can block all intro requests | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-214 | Introduction messages separate from cold outreach | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-215 | Paths visible only to requester | 1 MOD (domain/warm-introductions) | unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-216 | No path suggestion for blocked users | 1 MOD (domain/warm-introductions) | unit/database-migrations.test.ts ✓, unit/warm-introductions-domain.test.ts ✓, integration/warm-introductions.test.ts ✓, e2e/warm-introductions.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-217 | Minimum reason category required on rejection | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-218 | Feedback delivered within 7 days of decision | none | none | UNKNOWN/LOW |
| BR-219 | Feedback visible only to candidate | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-220 | Aggregate insights use k ≥10 | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-221 | AI drafts require human review before sending | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-222 | Candidate can request feedback if not provided (30-day window) | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-223 | Negative feedback must include actionable element | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-224 | Feedback templates org-configurable | 1 MOD (domain/application-feedback) | unit/application-feedback-domain.test.ts ✓, unit/database-migrations.test.ts ✓, integration/application-feedback.test.ts ✓, e2e/application-feedback.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-225 | Freshness score computed nightly, immutable per day | 1 MOD, 1 SVC (domain/skill-decay, apps/api/src/storage/skill-freshness-store.ts) | unit/database-migrations.test.ts ✓, unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-226 | Decay curves per skill category, admin-configurable | 1 MOD (domain/skill-decay) | unit/skill-decay-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-227 | Freshness <20 demotes to self-reported | 1 MOD (domain/skill-decay) | unit/skill-decay-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-228 | Re-verification restores freshness to 100 | 1 MOD (domain/skill-decay) | unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-229 | Self-attestation counts 0.5× | 1 MOD (domain/skill-decay) | unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-230 | Freshness visible to candidate always; recruiter-visible only with consent | none | integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-231 | Market drift alerts opt-in | none | none | UNKNOWN/LOW |
| BR-232 | Freshness stored historically (time-series) | 1 SVC (apps/api/src/storage/skill-freshness-store.ts) | unit/database-migrations.test.ts ✓, unit/skill-decay-domain.test.ts ✓, integration/skill-decay.test.ts ✓, e2e/skill-decay.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-233 | Max 3 referral requests per 30 days per candidate | 1 MOD (domain/referral-requests) | unit/database-migrations.test.ts ✓, unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-234 | Referrer consent required per request | 1 MOD (domain/referral-requests) | unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-235 | Referral tag visible to recruiter (priority signal) | none | integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | UNKNOWN/MEDIUM |
| BR-236 | Referral rewards follow org policy; XP default | 1 MOD (domain/referral-requests) | unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-237 | System verifies referrer's employment | 1 MOD (domain/referral-requests) | unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-238 | No referral request from blocked user | 1 MOD (domain/referral-requests) | unit/referral-requests-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-239 | Referrer max 20 referrals/quarter | 1 MOD (domain/referral-requests) | unit/referral-requests-domain.test.ts ✓ | IMPLEMENTED/HIGH |
| BR-240 | Referral attribution tracked 12 months | 1 MOD (domain/referral-requests) | unit/database-migrations.test.ts ✓, unit/referral-requests-domain.test.ts ✓, integration/referral-requests.test.ts ✓, e2e/referral-requests.spec.ts ✓ | IMPLEMENTED/HIGH |
| BR-241 | Affiliation verified (email domain or institutional seat) | none | none | UNKNOWN/LOW |
| BR-242 | Alumni discovery respects privacy settings | 1 MOD (domain/settings) | none | IMPLEMENTED/MEDIUM |
| BR-243 | Alumni group default-join, opt-out allowed | none | none | UNKNOWN/LOW |
| BR-244 | Alumni job postings must be from verified alumni | none | none | UNKNOWN/LOW |
| BR-245 | Alumni mentorship opt-in | none | none | UNKNOWN/LOW |
| BR-246 | No cross-institution data leakage | none | none | UNKNOWN/LOW |
| BR-247 | Graduated students retain alumni status | none | unit/database-migrations.test.ts ✓ | UNKNOWN/MEDIUM |
| BR-248 | Alumni networks public or private (institution choice) | none | unit/database-migrations.test.ts ✓ | UNKNOWN/MEDIUM |

Uncited rules are `UNKNOWN`, not `NOT_IMPLEMENTED`: a rule can be enforced without its ID in a comment.
