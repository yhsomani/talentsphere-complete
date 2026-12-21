<!-- Generated from PRODUCT_BLUEPRINT sources by grep-based extraction. Do not edit by hand; edit the source specs and regenerate. -->

# Open Decisions Register

> **Status.** Index, part of the proposed blueprint (not ratified, `DEC-001`). Questions the blueprint leaves to stakeholders; nothing here claims anything is built (what is built is in `docs/ARCHITECTURE.md` and `docs/mindmap/`). The extraction tool named in the comment above is not in this repository, so this file is kept by hand.

Every question that needs stakeholder input. Nothing here has been silently resolved; the default proposal is what the blueprint assumes until a decision is recorded.

**Total: 598.**

## 01_PRODUCT/08_STAKEHOLDER_DECISIONS_NEEDED.md

Source: [01_PRODUCT/08_STAKEHOLDER_DECISIONS_NEEDED.md](../01_PRODUCT.md#08--stakeholder-decisions-needed)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-PRD-01 | North-star metric and metric hierarchy: Which single north-star metric, or which approved hierarchy, governs success claims? | A: `ns.career_progress_verified` (SSOT §2.4). B: `ns.evidence_backed_conversations` (target metrics catalogue). C: A as north star, B as the leading indicator. | C [PROP]: outcome as north star, conversations as leading indicator; all targets set only after a measured baseline. Also define the "active candidate" window (default 30 days [PROP]). | | U1: instrumenting R1 metrics. |
| OD-PRD-02 | Admission of each OS-expansion module: Which of `MEN`, `GIG`, `EVT`, `MKT`, `ENT` are admitted into the product, and in what order? | Per module: admit, admit narrowed, defer, reject. | [PROP] Admit `EVT` (free events, no ticketing) and `MKT` (aggregate career paths) first because they need no money flow; admit `MEN` after `OD-PRD-04`; admit `ENT` only with `OD-PRD-20` boundary; decide `GIG` last after `OD-PRD-03`. | | U4. |
| OD-PRD-03 | Freelance marketplace boundary: How far does `GIG` go? | A: Listing only (offerings and projects, contracts off-platform). B: Managed contracts with milestones and held funds. C: Out of scope. | A first [PROP], restricted to career-related professional services, with B only after `OD-PRD-04`. | | U4. |
| OD-PRD-04 | Seller of record and money flow for third-party sales: Who is the seller of record for paid courses, mentoring, gigs and event tickets; how are payouts, tax, refunds and disputes handled? | A: Platform sells first-party content only; no third-party payouts. B: Merchant-of-record provider handles tax and payouts. C: Marketplace model with connected accounts; platform takes commission. | A until a money-flow ADR is approved [PROP]; then B or C chosen with finance and legal advice. Commission rate and refund window decided then (SSOT recommendations of 70/30 and 30 days are noted, not adopted). | | U3 (paid first-party courses), U4 (marketplaces). |
| OD-PRD-05 | Candidate premium tier: Is there a paid candidate tier, what does it include, at what price? | A: No candidate tier. B: Tools-only tier (variants, analytics, AI quota). C: B plus career services credits. | B [PROP], with the free core loop protected (`BR-XCT-027`); price set by owner with cost data. Coded price recommendations in `docs/PRICING.md` are not adopted. | | U3. |
| OD-PRD-06 | Employer packaging and free posting policy: Seat, job-slot or hybrid pricing; how many free active jobs; quota values; grace period. | A: Per seat. B: Per active job. C: Hybrid seats plus slot bundles. Free tier: none, limited, unlimited. | C with a limited free tier [PROP] so small employers can close the loop for candidates; values set by owner. | | U1 for the free tier (R1 needs employers), U2 for paid packaging. |
| OD-PRD-07 | Institution licensing model: Per seat, per cohort or campus licence; what happens to seats at graduation. | A: Per provisioned seat per term. B: Per cohort. C: Campus licence. | A with seat release at graduation [PROP]. | | U2. |
| OD-PRD-08 | Billing owner inside organizations: Do entitlements in an org context come from the org subscription, the acting user's plan, or both? | A: Org subscription only. B: Acting user only. C: Org, with personal plans adding personal tools only. | C [PROP]. | | U2. |
| OD-PRD-09 | R1 pilot scope: Which loop does the first pilot prove? | A: Full GA loop including first-party learning and practice. B: Prove → Showcase → Apply with non-AI matching; learning in R1 limited to free first-party courses. C: Narrow beta (identity, profile, evidence verification, jobs, applications, messaging) without learning. | B [PROP]: proves evidence and hiring value early while keeping `DEC-003` (learning in scope) with a minimal catalog. | | U1. |
| OD-PRD-10 | Launch jurisdictions, data residency and legal regime: Which countries at launch; where data is hosted; which privacy and employment laws apply. | A: Single country first. B: One region (for example one economic area). C: Global from launch. | A or B with counsel [PROP]; no compliance claim before mapping (SSOT Amendment G India note). | | U1. |
| OD-PRD-11 | Minimum age and minors policy: Minimum age for independent accounts; whether minors can be managed learners; what is locked for them. | A: 16 (SSOT provisional). B: 18. C: Jurisdiction-specific with attestation. | C with attestation and no date of birth unless counsel requires it [PROP]; minors only as managed learners with discoverability, outreach and marketplaces locked (`BR-XCT-071`). | | U1. |
| OD-PRD-12 | `min_cohort_k` default and overrides: Value of the small-cell threshold; what k counts; permitted overrides. | Default k of 5, 10 or 20; k counts distinct people or reports. | k ≥ 10 distinct people for public and sensitive cells [SRC: SSOT Amendment G]; lower values need owner and counsel approval. | | U2 (institution analytics). |
| OD-PRD-13 | Erasure clocks: Cancel window, completion deadline and deactivation purge values. | Cancel window 7 or 30 days; completion within 30 days of request or of window end. | 7-day cancel window, completion within 30 days of the request [PROP, target BR-T060]. | | U1. |
| OD-PRD-14 | Predictive or automated hiring decisions: Are candidate-level predictive scores or automated screening ever admitted? | A: Permanently excluded. B: Excluded from GA; admission only through a governance process with validation, fairness, human control and legal review. | B [SRC: SSOT Amendment E]; advisory suggested order with explanation stays allowed. | | U3. |
| OD-PRD-15 | Proctoring: Is remote proctoring offered; vendor or in-house; webcam and screen capture? | A: No proctoring; integrity by design and review. B: Live human proctoring for institution-run exams only. C: Vendor automated proctoring. | A until institution demand is shown, then B [PROP]. | | U3. |
| OD-PRD-16 | Community content breadth: Posts, articles, groups and newsletters: which are offered? | A: None beyond referrals and messaging. B: Topic groups and Q&A only. C: Posts, articles and groups with non-viral ordering. | B [PROP]. | | U2. |
| OD-PRD-17 | Company reviews and salary reports: Are company reviews and salary reports allowed; anonymous or not? | A: Neither. B: Salary reports (aggregate only) without reviews. C: Both, anonymous to employers and public, with verified-employment signal. | B first, C after moderation capacity exists [PROP]. | | U2 (reviews), U4 (salary). |
| OD-PRD-18 | Promoted placements: Is any paid visibility offered? | A: None. B: Labelled promoted jobs in separate slots only. | A [PROP]. | | U3. |
| OD-PRD-19 | Background-check scope and vendor model: Which checks (employment, education, criminal), which vendor model, which countries? | A: None; referee and employer confirmation only. B: Employment and education via vendor. C: Full vendor catalog. | A in R1–R3, B in R4 [PROP]. | | U3. |
| OD-PRD-20 | Enterprise internal mobility boundary: Where does `ENT` stop relative to HR systems? | A: Skills inventory and internal roles only. B: A plus mandated learning and read-only HRIS sync. C: B plus performance data (rejected by default as an HR non-goal). | B [PROP]; manager notification on internal application defaults to off. | | U4. |
| OD-PRD-21 | AI funding and provider strategy: How are AI costs funded for free users; which providers; is bring-your-own-key allowed? | A: No paid inference for free users. B: Small platform-funded quota under a cost policy. C: Bring-your-own-key for power users. | A in R1 (non-AI matching), B from R4 with a cost policy [PROP]. | | U3. |
| OD-PRD-22 | Real-time video: Build, integrate or omit video for interviews, mentoring and events? | A: External meeting links only. B: Embedded third-party video. C: First-party media servers. | A [PROP]. | | U2. |
| OD-PRD-23 | External integration priorities: Which integrations first: LinkedIn data import, calendar, partner ATS, HRIS, SIS/LMS, background-check vendor, public API pricing? | Any order; API enterprise-only or metered. | Calendar and résumé/LinkedIn-export import in R1–R2; SIS roster import in R3; ATS and HRIS in R5; API enterprise-only at launch [SRC: SSOT OD-53]. | | U2. |
| OD-PRD-24 | White-label and co-branding: Can institutions or enterprises brand the experience? | A: None. B: Co-branded pages. C: Full white-label. | B first [SRC: SSOT OD-20]. | | U3. |
| OD-PRD-25 | User research before R1: Commission research to validate personas and journeys before building R1? | A: Yes, before R1 build. B: In parallel with R1 build. C: After the pilot. | B [PROP]. | | U1. |
| OD-PRD-26 | Government identity verification: Is identity-document verification offered or required (for mentors, freelancers, payees, or anyone)? | A: Never. B: Only where a payment provider requires it. C: Optional for anyone as an evidence signal. | B [PROP]. | | U3. |
| OD-PRD-27 | Monetary referral bonuses: Does the platform track or pay referral bonuses? | A: No. B: Track eligibility only; employers pay outside. C: Pay through the platform. | A [PROP]. | | U3. |
| OD-PRD-28 | Public gamification: Are XP, levels and leaderboards public? | A: Private only. B: Opt-in public badges, no leaderboards. C: Public leaderboards for contests. | B, with C only inside events [PROP]. | | U2. |
| OD-PRD-29 | Commercial use of aggregate data: May k-anonymous aggregates be sold as insights or used for research? | A: No. B: Inside paid tiers only, never person-level. C: Research partnerships with consent `data.research_aggregate`. | B [PROP]; C stays hidden until decided. | | U4. |
| OD-PRD-30 | Legacy code disposition: Is the blueprint built by evolving the existing code or by rebuilding? | A: Evolve existing modules where they match the blueprint. B: Rebuild. C: Module-by-module decision. | C [PROP], recorded in `11_LEGACY_DISPOSITION`. | | U1. |
| OD-PRD-31 | Blueprint ratification governance: Who ratifies `[PROP]` items, and when does the blueprint supersede `docs/SSOT.md`? | A: Owner ratifies per module. B: Owner ratifies per tier. C: Blueprint supersedes SSOT at once. | A [PROP]; SSOT stays founder intent until each module is ratified. | | U1. |
| OD-PRD-32 | Restore a green CI gate before further pushes: Should further pushes to `main` wait until the lint gate is green? | A: Yes, fix lint first. B: Allow documentation-only pushes while red. C: Keep pushing. | A [PROP]. Fixing requires touching files outside this blueprint and possibly Prettier configuration, which is a build file reserved to humans by the repository instructions. | | U1. |
| OD-PRD-33 | Accessibility commitment and independent audit: Commit to WCAG 2.2 AA conformance and fund an independent audit? | A: Yes before GA. B: Target only, audit later. | A [PROP]; no conformance claim until an audit report exists. | | U1. |
| OD-PRD-34 | Support model: Channels, hours, free-user support, support access-session length. | A: Help center and email for all; chat for paid. B: Email for all. | A, access sessions 60 minutes [PROP]. | | U1. |
| OD-PRD-35 | Moderation operating model: In-house or outsourced moderators; degree of automated triage. | A: In-house with automated triage for spam. B: Outsourced first-line with in-house appeals. | A [SRC: SSOT OD-05 "AI-triage for spam; human for bans"]. | | U1. |
| OD-PRD-36 | Native apps and browser-extension sync: Are native apps ever built; may the browser extension sync to the server? | Extension: local-only (SSOT BR-30) or opt-in sync (J-11). Native: never, later, wrappers. | Extension opt-in sync with explicit consent [PROP]; no native apps until PWA limits are measured. | | U3. |
| OD-PRD-37 | Managed learners applying before graduation: Can a `STD` apply to jobs outside placement drives before graduation? | A: Never (SSOT §5.9). B: Institution decides per cohort. C: Always. | B [PROP]. | | U2. |
| OD-PRD-38 | Languages and locales at launch: Which languages, scripts and currencies are supported at launch? | A: One language. B: A short list tied to `OD-PRD-10`. | B [PROP]; all strings externalized from R0. | | U1. |

## ADM

Source: [02_MODULES/ADM_Admin_Console_Support_Operations.md](../02_MODULES/ADM_Admin_Console_Support_Operations.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ADM-01 | Build the support desk in-house or integrate a vendor desk behind an adapter? | A: build; B: vendor with adapter; C: vendor first, build later | C `[PROP]` | Product owner | FR-ADM-020 to FR-ADM-027 implementation shape |
| OD-ADM-02 | Admin console on a separate origin, or a path on the product origin with stricter policy? | Separate origin; same origin | Separate origin `[PROP]` | Security and platform lead | FR-ADM-002, FR-PWA-008 |
| OD-ADM-03 | Support service levels (first response, resolution) per plan and priority. | Values by tier | Defaults in FR-ADM-022 `[PROP]`; legacy OPEN-16 unresolved | Product owner with support lead | FR-ADM-022 enforcement |
| OD-ADM-04 | May org admins disable support view-as for their members? | Yes; no; for institutions only | Yes for orgs and institutions | Product owner and legal | FR-ADM-024 |
| OD-ADM-05 | Statutory deadlines and jurisdictions the platform commits to for privacy requests. | Per target markets | Table of jurisdictions with 30-day default `[PROP]` | Legal and privacy lead | FR-ADM-033 |
| OD-ADM-06 | Are internal staff notes disclosed in data-subject access exports? | Include; include with redaction; exclude | Include with redaction pending counsel review | Legal | FR-ADM-004 |
| OD-ADM-07 | Refund approval threshold requiring FIN-L. | Amount per currency | Parameter `admin.refund.secondApprovalAmount`, no default amount until decided | Finance owner | FR-ADM-035 |
| OD-ADM-08 | Policy for non-notification of account actions (law enforcement, safety). | Never; with SAD basis and review date | With SAD basis and 30-day review `[PROP]` | Legal and security | BR-ADM-025 |
| OD-ADM-09 | Staff monitoring disclosure and works-council or labor-law requirements. | Disclosed policy; consult | Disclosed policy | Legal | FR-ADM-013 |
| OD-ADM-10 | Where may staff access production personal data from (regions, managed devices)? | Any; allowlisted regions; managed devices only | Managed devices plus allowlist `[PROP]` | Security lead | FR-ADM-002 |
| OD-ADM-11 | Status page: build, or use a hosted provider? | Build; hosted | Hosted provider through adapter `[PROP]` | Platform lead | FR-ADM-038 |
| OD-ADM-12 | May custom admin roles be created, or only the fixed catalogue? | Fixed; custom with SAD approval | Fixed catalogue `[PROP]` | Security lead | FR-ADM-007 |
| OD-ADM-13 | Does staff-run support and finance tooling brush the SSOT §4.2 non-goal of generic HR or payroll (staff scheduling, performance scores)? | Keep strictly to operations tooling; allow agent scoring | Strictly operations; agent scoring only inside FR-ADM-026 rubric `[PROP]` | Product owner | FR-ADM-026 |

## AIC

Source: [02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md](../02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-AIC-01 | Which AI capabilities are in the first release and which providers are acceptable | List of capabilities; provider shortlist | Assistant chat, resume feedback, skill gap, explanations; providers behind the gateway | Owner | R4 scope |
| OD-AIC-02 | AI allowances and prices per plan; whether a paid cost policy exists for free users | None; limited free quota; none for free | Free users use local or free quota only (`BR-AIC-009`); amounts set with BIL | Owner and BIL lead | FR-AIC-027 |
| OD-AIC-03 | Which AI features minors may use | Learning only; none; full with controls | Learning and exploration only | Owner and counsel | `BR-AIC-030` |
| OD-AIC-04 | Data residency and region restrictions for providers | Single region; per-region routing | Per-region routing with allowlist | Counsel and security | FR-AIC-028 |
| OD-AIC-05 | Regulatory notification duties and classification (for example hiring-related AI as high-risk in some jurisdictions) | Treat recruiter-side fit as high-risk everywhere; by jurisdiction | Treat as high-risk everywhere | Counsel | FR-AIC-011, FR-AIC-016 |
| OD-AIC-06 | Candidate human-review SLA and which employers must offer it | 7 days; 14 days; by region | 7 days for all AI-enabled employers | Product and counsel | FR-AIC-015 |
| OD-AIC-07 | Should recruiter-side AI fit exist at all in v1, given non-goal on ungoverned autonomous decisions | Yes with controls; talent search only; none | Yes with controls, opt-in per job | Owner | FR-AIC-011 |
| OD-AIC-08 | Demographic data collection for fairness audits (consent, regions) | Voluntary survey; none; third-party audit | Voluntary survey plus counterfactual tests | Counsel and owner | FR-AIC-016 |
| OD-AIC-09 | Employer-side matching weights: may orgs customize beyond hiding dimensions | None; limited with audit | None beyond hiding | Product | FR-AIC-011 |
| OD-AIC-10 | Retention of AI history content default | 30; 90; 365 days | 90 days | Product and counsel | FR-AIC-025 |
| OD-AIC-11 | Which code-hosting providers may be used as sources for open-source recommendations, and under what terms? | GitHub only; GitHub and GitLab; more later | GitHub first, then GitLab, through the adapter `[PROP]` | Engineering lead and counsel | FR-AIC-035 |

## ANL

Source: [02_MODULES/ANL_Analytics_Reporting_Insights.md](../02_MODULES/ANL_Analytics_Reporting_Insights.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ANL-01 | How broad is the first analytics release given "analytics for every role"? | A: all dashboards; B: platform, candidate, recruiter, institution first; C: platform only | B, with minimal viable slice = FR-ANL-001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 019, 028 at R1 to R2; role dashboards follow their feature modules | Product owner | All ANL build |
| OD-ANL-02 | Consent defaults and legal basis for product analytics per jurisdiction | Opt-in everywhere; opt-in where required, notice elsewhere | Opt-in everywhere until counsel advises (legacy OPEN-08) | Counsel, Privacy | FR-ANL-006 |
| OD-ANL-03 | Analytics store: Postgres schema, separate analytics DB, or managed warehouse | Options | Postgres schema first, separate store when volume or isolation requires (legacy OPEN-25) | Engineering lead | FR-ANL-002 |
| OD-ANL-04 | Retention of raw and pseudonymous events and salt rotation | Months | 25 months raw, aggregates longer (legacy OPEN-08) | Counsel, Privacy | FR-ANL-009 |
| OD-ANL-05 | North-star metric: Evidence-Backed Hiring Conversations per week or Verifiable Career Progress, or a hierarchy | EBHC; VCP; hierarchy | Hierarchy with VCP for candidate outcomes and EBHC for marketplace health (legacy OPEN-51) | Product owner | FR-ANL-019 |
| OD-ANL-06 | Adverse-impact threshold and legal interpretation | 0.8 ratio or other | 0.8 as a review signal only; counsel interprets | Counsel, Responsible-AI lead | FR-ANL-021 |
| OD-ANL-07 | Support and moderation SLA targets | Per class | Defined after baseline measurement (legacy OPEN-16) | Support and T&S leads | FR-ANL-020 |
| OD-ANL-08 | Metric review cadence and owners | Quarterly, semi-annual | Quarterly (legacy OPEN-15) | Metric steward | FR-ANL-001, 035 |
| OD-ANL-09 | Predictive hiring or success models (SSOT F-168) | Allow; defer; forbid | Defer until fairness and consent gates pass | Product owner, Counsel | FR-ANL-025 |
| OD-ANL-10 | First-party analytics only or an analytics SaaS | First-party; SaaS with server-side forwarding | First-party; SaaS only server-side and allow-listed | Engineering lead, Privacy | FR-ANL-002, 007 |
| OD-ANL-11 | Do employer admins see individual recruiter metrics? | Never; team-level; individual with consent of the recruiter | Team-level only | Product owner, Counsel | FR-ANL-013, 015 |
| OD-ANL-12 | Is a cross-module personal workbench (tasks, saved collections, history, custom layout) in scope as the SSOT F-48 "OS Shell & Workbench" feature, which is priority 4 in SSOT and part of the owner's operating-system goal under `DEC-002`? | A: include as specified; B: keep only the role dashboards of FR-ANL-010 and FR-ANL-011; C: defer | A at tier R4, `Could` `[PROP]` | Product owner | FR-ANL-037, FR-NTF-033 |

## ASM

Source: [02_MODULES/ASM_Assessments_Challenges_Integrity.md](../02_MODULES/ASM_Assessments_Challenges_Integrity.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ASM-01 | Sandbox technology, isolation model and resource limits (the TD-05 decision text is missing from the SSOT) | Container with seccomp; microVM; managed service | Isolated, network-less runner with signed results; limits as in BR-ASM-011; until it exists, code attempts stay `unverified` (SSOT V61-22) | Engineering, Security | FR-ASM-023, 025 |
| OD-ASM-02 | Proctoring vendor, which exams need L3, and the alternative for candidates who refuse | Vendor live; vendor recorded; none; test centre | Vendor behind an adapter at SSOT Ph10 (OD-35); L3 only for high-stakes certifications with an alternative | Founder, Legal | FR-ASM-036 |
| OD-ASM-03 | Show correct answers after a pass or fail on evidence-eligible assessments? | Never; after retake window; immediately | After the retake window closes, for secure items never (YASH-G3 decision pending) | Product, Assessment lead | FR-ASM-050 |
| OD-ASM-04 | Attempt and cooldown defaults for evidence-eligible assessments | 24 h and 3 per 7 days; stricter; per assessment | 24 h and 3 per 7 days; certification 7 days | Product | FR-ASM-040 |
| OD-ASM-05 | Certification validity default and renewal | Perpetual; 2 years; per certification | Perpetual default, configurable; renewal by retake or recertification exam (SSOT OD-18) | Product | FR-ASM-049 |
| OD-ASM-06 | Leaderboard display rules and minors | Public; opt-in only; institution only | Opt-out available, display names only, minors excluded from public boards | Legal, Product | FR-ASM-052 |
| OD-ASM-07 | Role mapping: Exam Administrator, Proctor, Employer actors have no SSOT §5.4 role | Map to PAD, IAD, MOD, EAD as in section 2; create new roles | Map as in section 2 | Product, Security | Section 2 |
| OD-ASM-08 | Calibration thresholds, sample sizes and the standard-setting method | Angoff; bookmark; empirical | 200 attempts, 50 per item, reliability threshold set by psychometrician, Angoff for exams | Assessment lead | FR-ASM-044, 055 |
| OD-ASM-09 | Is AI-assisted grading allowed, and where? | Off; practice and assignments only; all | Off for evidence-eligible; optional for assignments and practice | Product, Legal | FR-ASM-028 |
| OD-ASM-10 | Similarity corpus scope and fingerprint retention | Platform only; platform plus public web | Platform plus approved public corpus; fingerprints retained with the case | Security, Legal | FR-ASM-033 |
| OD-ASM-11 | Employer assessment data retention and delivery to ATS | Delete with requisition; retain per employer agreement | Delete on requisition close plus {12 months}, subject to candidate rights | Legal | FR-ASM-046 |
| OD-ASM-12 | Contest infrastructure and rated contests | Separate sandbox pool; shared | Separate pool (SSOT OD-44); rated contests after unrated pilot | Engineering | FR-ASM-015 |
| OD-ASM-13 | Which integrity signals and thresholds may be enabled before validation | All at L1; only after false-positive study | Enable flagging only after a fairness review (YASH-G3 testing note) | Integrity lead, Legal | FR-ASM-032 |
| OD-ASM-14 | Publish practice item content or keep secure | Public statements; hidden | Public for practice challenges; secure for exam pools | Product | FR-ASM-039 |

## ATS

Source: [02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md](../02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ATS-01 | May requisition-free postings exist | Never; policy opt-in | Org policy opt-in | Product owner | FR-ATS-004, 008 |
| OD-ATS-02 | Should the platform enforce approval of postings by verified orgs | Always review; accelerated for verified | Accelerated for verified, with fraud scoring | Product owner and T&S | FR-ATS-008 |
| OD-ATS-03 | Legacy BR-069 auto-transitions to `stale_withdrawn` after 14 days; `candidate_unresponsive` as a status | Adopt as status; propose only; flag | Propose only, flag `candidate_unresponsive`, no automatic status change | Product owner | FR-ATS-041 |
| OD-ATS-04 | Billing credit when a requisition auto-pauses (BR-071) | Credit; none | Defer to BIL | Finance and product owner | FR-ATS-003 |
| OD-ATS-05 | Are internal notes disclosable in data access requests | Always; redacted; never | Disclosable with redaction of third-party data and privileged notes, counsel to confirm | Counsel | FR-ATS-025, 045 |
| OD-ATS-06 | Daily outreach cap and global opt-out period | 100 and 12 months proposed | As proposed | Product owner | FR-ATS-033 |
| OD-ATS-07 | Agency attribution window and fees | Window days; fees on platform or outside | Window set per agreement; fees outside platform | Product owner | FR-ATS-035 |
| OD-ATS-08 | Audit and decision log retention | 3, 7 years | 7 years | Counsel | FR-ATS-043 |
| OD-ATS-09 | AI bias-audit attestation requirement per jurisdiction | Always; where required | Where required | Counsel | FR-ATS-047 |
| OD-ATS-10 | Do employers bear sourcing features (brush with the §4.2 non-goal of generic HR) | Include narrowly; exclude | Include as career-domain sourcing only; no payroll, HRIS or performance management | Product owner | FR-ATS-031 to 033, 040 |
| OD-ATS-11 | Legacy F-167 asks for side-by-side rubric scores "with weights" for more than two candidates, while `BR-ATS-019` forbids an automated overall ranking. May hiring teams define competency weights? | A: no weights, rows only (current FR-ATS-019); B: team-defined weights shown as an informational weighted subtotal that never sorts or filters automatically; C: weighted ranking | A `[PROP]`; B is a possible later option | Product owner and fairness lead | FR-ATS-019 |

## BGV

Source: [02_MODULES/BGV_Verification_Background_Checks.md](../02_MODULES/BGV_Verification_Background_Checks.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-BGV-01 | Which jurisdictions launch, and who validates rule packs and disclosures? | US only; US+UK+India; none until counsel signs off | No criminal checks anywhere until counsel approves a rule pack per jurisdiction; identity, education and employment first | Legal counsel + product owner | FR-BGV-002, FR-BGV-011, FR-BGV-014 |
| OD-BGV-02 | Does background screening fit within SSOT §4.2 non-goals ("not generic HR") and the owner's OS goal? | In scope as hiring support; out of scope except identity/education/employment | In scope, narrowly, as hiring support only | Product owner | Whole module |
| OD-BGV-03 | May candidates carry criminal check results between employers? | Never; with age limit 30 days; yes | Never (employer-specific) | Legal + product owner | FR-BGV-025, BR-BGV-016 |
| OD-BGV-04 | Is sanctions and watchlist screening in scope? | Yes (attested orgs); no | Yes, attested orgs only, later release | Product owner | FR-BGV-012 |
| OD-BGV-05 | Are credit checks, social media screening, driving records or continuous monitoring in scope? | No; some later | No (explicit non-scope) | Product owner + legal | Scope |
| OD-BGV-06 | Retention periods per data class and jurisdiction | Defaults here; counsel's schedule | Defaults in BR-BGV-026 until counsel sets schedules | Legal | FR-BGV-026 |
| OD-BGV-07 | Does the ATS collect voluntary demographic data for adverse-impact analysis? | No; voluntary with consent; yes | Voluntary with consent, outside BGV | Legal + product owner | FR-BGV-031 |
| OD-BGV-08 | Vendor selection and number of vendors at launch | One per type; two for failover | Two vendors per critical type and region where available | Product owner + procurement | FR-BGV-016 |
| OD-BGV-09 | Platform fee and who bears vendor cost for candidate-initiated checks | Candidate pays; employer sponsors; subscription bundle | Priced in BIL; decision pending | Product owner + finance | FR-BGV-025, FR-BGV-028 |
| OD-BGV-10 | Should a "compliance reviewer" be a distinct role? | PAD sub-role; new role | PAD sub-role | Product owner | Permission matrix |
| OD-BGV-11 | Does identity verification apply to all users (e.g., for recruiters and instructors) beyond opt-in? | Opt-in for candidates; required for recruiters and instructors | Opt-in for candidates; required for payout roles via BIL; recruiters via EMP | Product owner | FR-BGV-003 |
| OD-BGV-12 | Waiting period length and notice delivery fallback | 5 business days; jurisdiction-specific; mail fallback | 5 business days default, rule-pack override | Legal | FR-BGV-021 |

## BIL

Source: [02_MODULES/BIL_Billing_Plans_Entitlements.md](../02_MODULES/BIL_Billing_Plans_Entitlements.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-BIL-01 | What are the prices, currencies, AI quotas and limits for every plan? (SSOT V61-09: none decided; docs/PRICING.md values are recommendations only.) | Founder sets after cost model and market research | No numbers in the blueprint; parameter names only | Founder, Finance | FR-BIL-001, FR-BIL-021, FR-BIL-022 |
| OD-BIL-02 | Payment provider scope: Stripe only, or add local methods (bank debit, UPI, wallets) and region partners; statutory retention by country. | Stripe only at first; add per region | Stripe via a provider port; 7-year retention default | Founder, Legal | FR-BIL-007, FR-BIL-033 |
| OD-BIL-03 | Tax approach: provider tax product, Merchant of Record, or own engine. | A: provider tax; B: MoR; C: own | A for first regions, revisit at scale | Finance, Legal | FR-BIL-014 |
| OD-BIL-04 | Trial policy: which plans, days, card required. | None, 14 days with card, or no-card trial | 14 days with card on entry paid plans | Product, Finance | FR-BIL-008 |
| OD-BIL-05 | Free-tier limits and free-recruiter posting policy (`free_active_jobs_limit`). | Unlimited today, capped, or none | Capped at a value Finance sets | Product, Founder | FR-BIL-012, FR-BIL-022 |
| OD-BIL-06 | Entitlements follow the user or the organization's billing owner. | Per user; per organization; both (BR-BIL-009) | Both, as in BR-BIL-009 | Product | FR-BIL-003, FR-BIL-012 |
| OD-BIL-07 | Subscription refund policy. | No refunds; 14 days first payment; 30 days | 14 days first payment with low-usage test | Finance, Legal | FR-BIL-016 |
| OD-BIL-08 | Regional pricing and purchasing-power policy. | List price in USD only; local currency same value; adjusted per region | Local currency list prices; no PPP until data | Finance | FR-BIL-006 |
| OD-BIL-09 | Overage policy for AI and other meters. | Hard cap; credit packs; metered overage | Hard cap | Product, Finance | FR-BIL-023 |
| OD-BIL-10 | Payout terms and whether third-party funds may be held (escrow); this touches SSOT §4.2 (no general marketplace, not payroll) and financial regulation. | No escrow; provider-managed escrow; own escrow | No escrow; revenue share paid with hold period; escrow is gated (see GIG OD) | Founder, Legal | FR-BIL-029 |
| OD-BIL-11 | Who may buy what (SSOT BR-07 says billing actions are recruiter-only, conflicting with learner purchases and candidate plans). | Keep BR-07; replace with BR-BIL-033 | Replace with BR-BIL-033 | Founder | FR-BIL-007, FR-BIL-028 |
| OD-BIL-12 | Enterprise sales workflow: quotes only, or a sales CRM. | Quotes only; integrate external CRM | Quotes only | Founder | FR-BIL-027 |
| OD-BIL-13 | Revenue recognition basis for marketplace sales (gross or net) and the ERP target. | Gross; net as agent | Net as agent, confirm with accountant | Finance | FR-BIL-020 |
| OD-BIL-14 | Plan names and audiences: SSOT lists Free, Pro, Team, Enterprise; code lists Candidate Pro, Recruiter Starter, Recruiter Enterprise. | Adopt audience-prefixed names; keep SSOT names | Audience-prefixed; map SSOT names | Product | FR-BIL-001, FR-BIL-022 |
| OD-BIL-15 | Pay-per-use outreach credits (SSOT F-59) in scope or only weekly caps. | Caps only; credits | Caps only | Product | FR-BIL-022 |

## EMP

Source: [02_MODULES/EMP_Employer_Organisation_Teams_Brand.md](../02_MODULES/EMP_Employer_Organisation_Teams_Brand.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-EMP-01 | Employer verification rigor (registry only, documents, paid check) and manual review SLA | Light, standard, strict | Standard: domain plus registry or documents, 2 business days target | Product owner and T&S | FR-EMP-002 |
| OD-EMP-02 | Which roles consume paid seats (hiring managers and interviewers free or paid) | All paid; only recruiters paid | Recruiters and coordinators paid; hiring managers and interviewers free with limited permissions | Product owner (commercial) | FR-EMP-011 |
| OD-EMP-03 | Is a signed DPA a hard gate before access to applications | Hard gate; click-through at onboarding; none | Click-through accepted at onboarding plus signed DPA for enterprise on request; hard gate only after 14 days in jurisdictions that require it | Counsel | FR-EMP-024 |
| OD-EMP-04 | May verified employers disable the reviews tab | Never; allowed | Never for verified orgs (reviews are candidate-protection) | Product owner | FR-EMP-005, FR-EMP-019 |
| OD-EMP-05 | May agencies post for an anonymous client | Never; allowed with verified client hidden | Never; client shown | Product owner and T&S | FR-EMP-017 |
| OD-EMP-06 | Plan prices, seat quotas and limits | Open | Owned by BIL; EMP stores none | Product owner | FR-EMP-023 |
| OD-EMP-07 | Scope of reviews (employees plus applicants vs applicants only) and the brush with SSOT §4.2 non-goal of a general reviews platform | Candidates only; employees included | Verified employees and applicants included, strictly employer-related | Product owner | FR-EMP-019 |
| OD-EMP-08 | Whether staffing agencies and recruitment businesses are in scope (brushes the non-goal of generic HR and a general marketplace) | Out; limited | Limited: agency posting and submission only, no payroll or contingent workforce management | Product owner | FR-EMP-017, 018 |
| OD-EMP-09 | Subsidiary candidate sharing defaults | Isolated; shared | Isolated | Counsel | FR-EMP-016 |
| OD-EMP-10 | May people without a platform-recorded interview submit experiences (labelled unverified), or only verified interviewees as BR-EMP-021 requires? | Verified only; verified plus labelled unverified | Verified only `[PROP]` | Product owner and Trust lead | FR-EMP-034 |
| OD-EMP-11 | Is a structured culture survey in scope, given the fairness risk of culture-fit framing and the SSOT F-127 title "Company Culture Assessment"? | A: include as informational distributions (FR-EMP-035); B: keep only the culture category rating in reviews (FR-EMP-019); C: defer | A `[PROP]` | Product owner and fairness lead | FR-EMP-035 |

## ENT

Source: [02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md](../02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ENT-01 | Is ENT in scope given SSOT §4.2 "not a generic HR/payroll system" and the owner's "operating system" goal? | A: full module; B: L&D and skills only; C: internal job board only; D: defer | A with minimal viable slice = FR-ENT-001, 002, 003, 005, 011, 012, 018, 019, 027, 029 (workspace, SSO, SCIM, linking, internal jobs, learning and compliance, hub, access log); talent review, succession, gigs, HRIS later | Product owner | All ENT build |
| OD-ENT-02 | Is talent review and succession allowed even in narrow form? | Allow; allow skills-readiness only; exclude | Allow skills-readiness only | Product owner, Counsel | FR-ENT-024, 025 |
| OD-ENT-03 | Employee access to their own talent review and succession data | Always; summary only; legal minimum | Summary and legal minimum | Counsel, Product | FR-ENT-024, 025 |
| OD-ENT-04 | Employees who decline linking: mandatory learning through a workspace-only view? | Yes; no | Yes | Counsel, Product | FR-ENT-005, 018 |
| OD-ENT-05 | Manager visibility of inventory | Employee choice; manager sees all enterprise-scoped | Employee choice | Product, Counsel | FR-ENT-007, 026 |
| OD-ENT-06 | Cap on tenure rules in eligibility | None; 6, 12, 24 months | 12 months | Product | FR-ENT-011 |
| OD-ENT-07 | Internal gigs: in scope? (brushes time and allocation tracking) | Yes; no | Yes, allocation-percentage only | Product owner | FR-ENT-014 |
| OD-ENT-08 | Data residency options | None; EU/US regions | Choice recorded at setup, availability per platform | Platform, Counsel | FR-ENT-001 |
| OD-ENT-09 | Compliance record retention, offboarding schedule, budgets and leave pauses | Retention years; budgets in or out; leave pause | 7 years; budgets out; admin-set pauses only | Counsel, Product | FR-ENT-019, 021, 028 |
| OD-ENT-10 | Regional presets and works-council rules by country | Preset list | Strict default for countries with employee-representation consultation duties; list from counsel | Counsel | FR-ENT-031 |
| OD-ENT-11 | Which HRIS connectors first | Vendor list | CSV/SFTP and one major vendor driven by first customer | Product owner | FR-ENT-004 |

## EVD

Source: [02_MODULES/EVD_Evidence_Work_History_Credentials.md](../02_MODULES/EVD_Evidence_Work_History_Credentials.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-EVD-01 | Does the public verification page show the holder's name? (SSOT BR-150 vs F-96 step 3 conflict) | Never; first name + last initial; holder opt-in | Holder opt-in, default off | Product owner + privacy officer | FR-EVD-018, BR-EVD-007 |
| OD-EVD-02 | How long can an endorser withdraw? (SSOT: 30 days) | 30 days; any time | Any time, as the endorsement is the endorser's statement | Product owner | FR-EVD-013 |
| OD-EVD-03 | Is the 2nd-degree endorsement boost kept? (unreachable if endorsements need direct connection) | Remove boost; allow 2nd-degree endorsements | Remove the boost | Product owner | FR-EVD-014 |
| OD-EVD-04 | Peer attestation threshold | 3 endorsers and weight 1.5; 5 and 3.0; configurable | 3 endorsers, weight ≥ 1.5, configurable | Product owner | FR-EVD-014, FR-EVD-001 |
| OD-EVD-05 | Holder-bound credentials (DID or key binding) at launch? | Platform-attested only; holder DID optional; mandatory | Platform-attested first, optional holder binding later | Architecture + product owner | FR-EVD-021, FR-EVD-025 |
| OD-EVD-06 | Status of credentials when an issuer is suspended | Stay valid; show warning; invalidate | Show "issuer suspended" warning, still verifiable | Trust and safety lead | FR-EVD-022 |
| OD-EVD-07 | Retention list for legal holds and dispute records | 7 years; 3 years; per jurisdiction | Per-jurisdiction schedule decided by counsel | Legal | FR-EVD-034, ENT-EVD-14 |
| OD-EVD-08 | Do verification staff need their own role code? | Sub-role of PAD; new role | Sub-role of PAD | Product owner | Permission matrix |
| OD-EVD-09 | Who may verify when an employer no longer exists or has no verified domain? | Peer path only; documents reviewed manually; both | Peer path plus manual document review with dual approval | Product owner | FR-EVD-008, FR-EVD-032 |
| OD-EVD-10 | Conflict with SSOT §4.2 non-goals: does an issuer registry and credential network amount to a generic credential marketplace? | Keep narrowly for career credentials; restrict issuer classes | Keep narrowly; no non-career credential issuers | Product owner | FR-EVD-022 |
| OD-EVD-11 | Which instructor attestations count and how are independence checks defined? (SSOT leaves open) | Instructor never beyond peer_attested; allow authority for institution-owned courses | peer_attested only unless the institution issuer class applies | Product owner | BR-EVD-003 |

## EVT

Source: [02_MODULES/EVT_Events_Hackathons_Community_Programmes.md](../02_MODULES/EVT_Events_Hackathons_Community_Programmes.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-EVT-01 | Is EVT in scope given SSOT §4.2 and the "operating system" goal? | A: full module; B: webinars and career fairs only; C: defer all | A, phased: R6 Minimal viable slice = FR-EVT-001, 004, 006, 007, 010, 013, 014, 015, 017, 031, 035 (free webinars, no paid tickets, no hackathons, no fair) | Product owner | All EVT build |
| OD-EVT-02 | May candidates/students host public events (meetups, study groups)? | A: no; B: yes with trust tier; C: only in groups (`NET`) | A | Product owner, Trust and Safety | FR-EVT-001 |
| OD-EVT-03 | Build a native live room later or stay on external providers? | External only; native later | External only | Product owner, Engineering | FR-EVT-015, 018 |
| OD-EVT-04 | Paid tickets: are they in scope, platform fee, payout model? | None; free only in v1; paid via `BIL` | Free only in v1 | Finance, Product | FR-EVT-009 paid features |
| OD-EVT-05 | Moderation review SLA and trusted-host criteria | Parameter values | Review within 1 business day; trust after 3 clean events | Trust and Safety | FR-EVT-004, 035 |
| OD-EVT-06 | Legal basis and retention for attendee data; recordings in other jurisdictions | Counsel input | 24 months, then anonymize | Counsel, Privacy | BR-EVT-024, FR-EVT-019 |
| OD-EVT-07 | Minors at events and hackathons | Min age 13, 16 or 18; guardian consent | 18 for employer and hackathon events | Counsel, Product | FR-EVT-025 |
| OD-EVT-08 | Cash prizes and sweepstakes law | Cash allowed; in-kind only | In-kind and recognition only until counsel advises | Counsel | FR-EVT-024, 029 |

## GIG

Source: [02_MODULES/GIG_Freelance_Contract_Project_Work.md](../02_MODULES/GIG_Freelance_Contract_Project_Work.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-GIG-01 | **Is GIG in scope at all, and what is the minimal slice?** SSOT has F-130 (priority 3, Ph7) and F-124 but also lists "general-purpose marketplace" and "generic HR/payroll" as non-goals. | A: out of scope. B: learning and apprenticeship projects only (FR-GIG-031 with INS and EVD). C: B plus evidence-based fixed-price projects, mode A payment (pay on acceptance), no escrow, no time tracking (FR-GIG-001 to 017, 020 to 029, 032). D: C plus gated escrow and hourly. E: general marketplace (rejected by SSOT §4.2). | B first (lowest regulatory risk and best fit to evidence), then C after OD-GIG-04, 05, 06 are decided | Founder (DEC-002) | Entire module |
| OD-GIG-02 | **Escrow decision gate.** SSOT S-14 says "escrow via Stripe". Holding third-party funds raises money-transmission and licensing questions. | A: no holding (mode A only); B: provider-managed funding (mode B) through a licensed provider; C: platform escrow (rejected by default) | A until Legal confirms B with a named provider and countries | Founder, Legal, Finance | FR-GIG-018 mode B, FR-GIG-016 fund handling |
| OD-GIG-03 | **Time tracking decision gate.** Hourly work and monitoring raise classification and privacy risk and touch the HR non-goal. | A: not offered; B: manual time entry only; C: timer with optional screenshots | A | Founder, Legal | FR-GIG-019 |
| OD-GIG-04 | Worker-classification stance and governing law defaults by jurisdiction. | Block only exclusivity; also block fixed hours; per-country rules | Rules in BR-GIG-014 with country configuration | Legal | FR-GIG-012, 022 |
| OD-GIG-05 | Tax reporting responsibility (W-9, W-8, 1099, DAC7, other) and vendor. | Provider-hosted collection and filing; own filings | Provider or vendor-hosted | Finance, Legal | FR-GIG-021 |
| OD-GIG-06 | Supported countries and sanctions policy for freelancers and clients. | Start with a short list; expand | Start with countries where BIL payouts and tax are supported | Founder, Legal | FR-GIG-003, 023 |
| OD-GIG-07 | Client types: organizations only, or also individuals. | Organizations only; add individuals later | Organizations only | Product | FR-GIG-004 |
| OD-GIG-08 | Fee model (client-side, freelancer-side) and any hire-conversion fee. | Parameters; none | No numbers here; no conversion fee | Founder, Finance | FR-GIG-020, 030 |
| OD-GIG-09 | Category allowlist and prohibited list. | Software, data, design, writing, marketing, research, translation, training content; others later | The listed categories | Product, Legal | FR-GIG-004 |
| OD-GIG-10 | Minimum project budget and maximum duration. | Parameters | Set with Finance; maximum 6 months proposed | Product, Finance | FR-GIG-004 |
| OD-GIG-11 | Free proposal allowance and plan quotas (BIL entitlement values). | Parameters | Set with OD-BIL-01 | Product, Finance | FR-GIG-009 |
| OD-GIG-12 | Review window and revision limit defaults (7 days, 2 revisions) and auto-accept. | Shorter, longer, or none | As in BR-GIG-008, BR-GIG-009 | Product | FR-GIG-014 |
| OD-GIG-13 | Volunteer matching (SSOT F-133) in scope under GIG or elsewhere. | Out; under learning projects; separate | Out of GIG; revisit with INS and NET | Product | None |

## IDN

Source: [02_MODULES/IDN_Identity_Authentication_Account.md](../02_MODULES/IDN_Identity_Authentication_Account.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-IDN-01 | Which mechanism issues sessions: managed auth vendor (script-visible JWT) or first-party same-origin cookie sessions? | (a) vendor JWT, (b) first-party cookies | (b) per SSOT V61-13 and this blueprint (no script-readable token) | Owner and security lead | FR-IDN-009, 010 |
| OD-IDN-02 | Role resolution: legacy "highest wins" or explicit active role context? | (a) highest wins, (b) single active context | (b) because union of roles causes conflicts of interest | Product director | FR-IDN-022 |
| OD-IDN-03 | Allow passkey-only signup in the first release? | yes, no | no (email-code verification first) | Product director | FR-IDN-006 |
| OD-IDN-04 | Erasure cooling-off length and deactivation retention. | 7 or 30 days; 12 months or 24 months | 7 days cooling-off with completion ≤ 30 days; 12 months deactivation | Owner and counsel | FR-IDN-026, 027 |
| OD-IDN-05 | Recovery for accounts with no verified email or phone. | support identity check, none | human identity check with SAD approval, never shortened | Security lead | FR-IDN-020 |
| OD-IDN-06 | Step-up freshness window. | 300, 600, 900 seconds | 300 s | Security lead | FR-IDN-015 |
| OD-IDN-07 | SMS provider and enabling phone verification. | none, vendor A, vendor B | disabled until chosen | Owner | FR-IDN-003 |
| OD-IDN-08 | Block password reuse of last N? | off, N=5 | off (no composition rules; breach check suffices) | Security lead | FR-IDN-017 |
| OD-IDN-09 | Merge two accounts of one person. | not supported, support-assisted | support-assisted with both identities' proof, deferred | Product director | FR-IDN-024 |
| OD-IDN-10 | Notify the subject when support views their account? | always, unless legally prohibited, never | always unless legally prohibited | Owner and counsel | FR-IDN-028 |
| OD-IDN-11 | Minimum age and guardian-consented minors. | 13, 16, 18; guardian flow yes/no | 16, attestation only, no guardian flow | Owner and counsel | FR-IDN-029 |
| OD-IDN-12 | Is there a terminal `terminated` account state distinct from suspended-then-erased? | add state, no | no, use suspended then erasure by TSF | Product director | SM-IDN-01 |
| OD-IDN-13 | SSO and SCIM plan tier. | all paid, enterprise only | enterprise only (R4) | Owner | FR-IDN-005 |
| OD-IDN-14 | Session idle and absolute lifetimes (source docs disagree: 14/30 days, 30/90 days). | 14/30, 30/90 | 14/30 with remember-me 90 | Security lead | FR-IDN-009 |

## INS

Source: [02_MODULES/INS_Institutions_Managed_Learning.md](../02_MODULES/INS_Institutions_Managed_Learning.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-INS-01 | Which institution types launch first: higher education, bootcamps and training providers only (18+), or also schools with minors? | A: 18+ only; B: add minors with guardian flow | A for first release, B after OD-INS-05 | Founder, Legal | FR-INS-030, tenant minors flag |
| OD-INS-02 | How far may INS go toward a student information system (grades, attendance, fees)? SSOT §4.2 forbids generic HR/payroll, not SIS, but breadth is undecided. | A: managed-learning data only; B: add attendance and grades import | A | Founder | Scope of ENT-INS-09, FR-INS-015 |
| OD-INS-03 | Employer relations breadth: partner list and drives only, or a CRM with pipelines. | A: list and drives; B: lightweight CRM | A (BR-INS-033) | Founder | FR-INS-020 |
| OD-INS-04 | Retention period and purge policy for student records by region. | 7 years default (SSOT OD-19) vs shorter or per-country | 7 years, configurable within bounds | Legal | FR-INS-032 |
| OD-INS-05 | Legal regime for minors and education records per country (age floor, guardian verification strength, FERPA-style response window, directory information). | Country table with counsel input | Age floor 16, response window 30 days, email-plus-DOB guardian check | Legal | FR-INS-030, FR-INS-031 |
| OD-INS-06 | Verification review SLA and who staffs it. | No SLA vs stated SLA | No promise in UI until staffing is decided | Ops | FR-INS-002 |
| OD-INS-07 | Import row cap and file size. | 5,000 rows (SSOT OD-21) vs larger | 5,000 rows, 10 MB | Eng | FR-INS-008 |
| OD-INS-08 | White-label scope. | Co-branded only; full white-label enterprise-only (SSOT OD-20) | Co-branded in this module | Founder | FR-INS-003 |
| OD-INS-09 | Timing of institutional SSO and LTI relative to R3. SSOT OD-16 says SSOT Ph6; large institutions often need SSO at purchase. | R3 vs R5 | R5 (tier already set), revisit with first institutional customer | Founder | FR-INS-027, FR-INS-028 |
| OD-INS-10 | At-risk detection: rules only, or ML-assisted ranking beside rules. | Rules only; rules plus ranked suggestion | Rules only | Product, AI governance | FR-INS-016 |
| OD-INS-11 | Can institutions buy seats before BIL commercial scale (SSOT §23.4 exit 2 says Ph3, F-41 says Ph6)? | Manual invoicing by `FIN` first; self-serve checkout later | Manual pools created by `FIN` until BIL R5 | Founder | FR-INS-011 timing |
| OD-INS-12 | One-offer placement policy defaults and any regional restrictions on student participation requirements. | Default off; allow institution to enable | Default off | Product, Legal | FR-INS-019 |
| OD-INS-13 | Scope of funding: listing and tracking only, or also in-platform applications, document upload and award decisions? | A: listing and tracking only (FR-INS-033); B: add application forms and document upload; C: add award decisions and disbursement | A `[PROP]` | Product owner and Legal | FR-INS-033 |

## INT

Source: [02_MODULES/INT_Interviews_Scheduling.md](../02_MODULES/INT_Interviews_Scheduling.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-INT-01 | Build or buy the video stack | Build on WebRTC; third-party SDK | Third-party SDK behind an abstraction [PROP] | Engineering and product owner | FR-INT-019 to 023 |
| OD-INT-02 | Calendar integration phase (legacy OD-09 recommends manual scheduling first) | Manual first; calendars at launch | Manual and ICS at R2, calendar sync at R2 end | Product owner | FR-INT-004 |
| OD-INT-03 | Default recording retention and whether recording is on by default | Off by default; on | Off by default, 30 days when on | Product owner and counsel | FR-INT-021, 033 |
| OD-INT-04 | Jurisdictions requiring all-party consent and AI notice | Per-jurisdiction rule library | Rule library with strictest default | Counsel | FR-INT-021, 024 |
| OD-INT-05 | Whether async video interviews are offered at all given fairness concerns | Offer with alternatives; exclude | Offer with text and audio alternatives and no automated scoring | Product owner | FR-INT-026 to 028 |
| OD-INT-06 | Number masking provider for phone interviews | Provider; none | None at first | Product owner | FR-INT-016 |
| OD-INT-07 | Candidate reschedule limit and notice | 2 and 24 h proposed | As proposed | Product owner | FR-INT-012 |

## JOB

Source: [02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md](../02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-JOB-01 | Re-application cooldown after a terminal application | 90 days (legacy), shorter after withdrawal, none | 90 days, waived once if withdrawn within 24 hours [PROP] (legacy V61-23 proposes a different rule; unresolved) | Product owner | FR-JOB-022, FR-JOB-027 |
| OD-JOB-02 | Profile completeness threshold to apply | 70 percent (legacy), lower for easy apply, none | 70 percent, configurable | Product owner | FR-JOB-017, FR-JOB-022 |
| OD-JOB-03 | Default listing expiry | 60 days (BR-057) vs 45 days (SM-JOB t8 in legacy) | 60 days, employer adjustable 14 to 90 | Product owner | FR-JOB-035, FR-JOB-040 |
| OD-JOB-04 | Legal effect of accepting an offer on platform | Intent record only; legally binding acceptance via e-sign; both | Intent record plus e-sign hook where employer requires it | Counsel and product owner | FR-JOB-031, FR-JOB-032 |
| OD-JOB-05 | May a recruiter or hiring manager also apply to jobs from the same account | Separate candidate persona; same account in candidate mode; never | Separate persona, same login with mode switch | Product owner | Section 2 |
| OD-JOB-06 | Whether sponsored or promoted listings exist (conflicts with SSOT §4.2 non-goal of an ad network) | None; employer boost labelled; none now | None now (Won't-now); if opened, labelled and never default sort | Product owner | FR-JOB-004 |
| OD-JOB-07 | SSOT allows a recruiter "hide pay" toggle; transparency rules say pay must show where required | Allow hide only where not legally required; never allow | Allow only outside required jurisdictions | Product owner and counsel | FR-JOB-007 |
| OD-JOB-08 | Scope of imported listings (brushes the non-goal of a general marketplace) | Out of scope; licensed partner feeds only; broad aggregation | Licensed partner feeds only | Product owner | FR-JOB-037 |
| OD-JOB-09 | May employers show a "Viewed" signal to candidates | Never; employer opt-in; always | Employer opt-in per job | Product owner | FR-JOB-026 |
| OD-JOB-10 | Application terminal state set (legacy differs: stale_withdrawn, candidate_unresponsive, archived, offer_declined) | Adopt SM-JOB-01 as written; adopt legacy set | SM-JOB-01 with `expired` and `offer_declined`; `candidate_unresponsive` as a flag (see ATS) | Product owner | SM-JOB-01 |
| OD-JOB-11 | Should employers be able to collect any documents or forms through TalentSphere before day one (for example right-to-work or tax forms), given the SSOT §4.2 non-goal of generic HR or payroll? | A: no, preparation content only (FR-JOB-045); B: limited non-sensitive uploads; C: hand off to the employer's HR system only | A `[PROP]` | Product owner and counsel | FR-JOB-045 |
| OD-JOB-12 | Legacy F-109 "suggested range and talking points": may guidance show a personal target range, or only the market reference band (for example the 25th to 75th percentile) with no single recommended figure (`BR-JOB-047`)? | A: market reference band only; B: add a personalized target range derived from the candidate's evidence and level; C: no numbers | A `[PROP]` | Product owner and counsel | FR-JOB-044 |

## LRN

Source: [02_MODULES/LRN_Learning_Course_Experience.md](../02_MODULES/LRN_Learning_Course_Experience.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-LRN-01 | When do paid courses ship and in what form: first-party only first, or an instructor marketplace? | First-party only; marketplace later; both | First-party paid courses first (SSOT V61-21); third-party marketplace gated by a separate decision on seller of record, tax and payouts | Founder, Finance | FR-LRN-015, 018, 021 |
| OD-LRN-02 | Which evidence rung and issuer class does a completion of a third-party instructor course earn? | Always claimed; authority_verified with instructor class only with graded assessment or independent sign-off; platform class only for platform-authored | Authority-verified with instructor class only with a graded protected assessment or independent sign-off; none for watch-only | Product, Trust | FR-LRN-071 |
| OD-LRN-03 | Refund window and progress threshold | 14 or 30 days; thresholds 10, 20, 50 percent | 30 days and 20 percent (SSOT OD-29) | Founder, Finance, Legal | FR-LRN-021 |
| OD-LRN-04 | Video completion threshold and seek-skip cap | 80, 90, 100 percent; cap 10, 25, 50 percent | 90 percent and 25 percent | Product | FR-LRN-036 |
| OD-LRN-05 | Does downloadable video ship, and with which DRM? | None, text only, DRM video | Text and transcripts first; DRM video when media cost model accepted | Founder, Engineering | FR-LRN-037 |
| OD-LRN-06 | Live session provider | Build, vendor adapter, defer | Defer; vendor adapter behind an interface (SSOT OD-33) | Founder | FR-LRN-047 |
| OD-LRN-07 | Certificate validity and legal-name policy | Perpetual or timed; legal or display name | Perpetual default, timed for compliance courses; learner chooses name before first issue (SSOT OD-18) | Product, Legal | FR-LRN-059 |
| OD-LRN-08 | Minimum reviews before public rating and incentivized review policy | 3, 5, 10 | 5; incentivized reviews prohibited and declared | Product, Trust | FR-LRN-063, 064 |
| OD-LRN-09 | Concurrent stream limit and account-sharing enforcement | 1, 2, 3; flag only or block | 2 and flag only | Product, Security | FR-LRN-039 |
| OD-LRN-10 | Retention periods | progress 90 days, notes 365 days, financial 7 years | As proposed; Legal confirms by jurisdiction | Legal | BR-LRN-012, FR-LRN-052 |
| OD-LRN-11 | Gamification split between LRN and REP | LRN emits events only; or LRN keeps streaks | LRN keeps streak computation and emits events; REP owns XP, badges | Product | FR-LRN-061, 069 |
| OD-LRN-12 | Default institution visibility of learner data | completion only; completion and scores; full | Completion and scores, with learner disclosure before first lesson | Product, Legal, institutions | FR-LRN-016 |
| OD-LRN-13 | Personalization consent default | opt-in or opt-out by region | Opt-in for behavioral personalization; generic rails otherwise | Legal, Product | FR-LRN-066 |
| OD-LRN-14 | "Popular" badge and ranking fairness for new instructors | Pure popularity; blend with quality; exploration slots | Blend with quality and reserve exploration slots for new courses | Product | FR-LRN-001, 004 |
| OD-LRN-15 | Minors in discussions and live sessions | Block, restrict, allow with guardian rules | Restrict by age band per IDN policy | Legal, Trust | FR-LRN-047, 051 |
| OD-LRN-16 | SSOT BR-196 requires at least 3 active contributors for an industry hub but does not define "active" or a time window. | 1 approved contribution in 90 days; 2 in 180 days; any activity including comments | 1 approved contribution in 90 days `[PROP]` | Product owner | FR-LRN-076 |

## MEN

Source: [02_MODULES/MEN_Mentorship_Coaching_Career_Services.md](../02_MODULES/MEN_Mentorship_Coaching_Career_Services.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-MEN-01 | **Is MEN in scope at all, and what is the minimal slice?** SSOT carries peer mentorship (F-90) and expert network (F-108, F-170) but not a paid coaching marketplace. | A: out of scope. B: free peer and alumni mentorship plus institution and employer programs (FR-MEN-001 to 003 without pricing, 004 to 008, 010 to 018, 024, 027). C: B plus paid 1:1 sessions, resume review, mock interview (adds FR-MEN-009, 019, 020, 021, 023, 025, 026). D: C plus group sessions and expert calls (FR-MEN-022). | B as the minimal slice; C only after OD-MEN-02, OD-MEN-04 and OD-BIL-10 are decided | Founder (DEC-002) | Entire module |
| OD-MEN-02 | Does a paid coaching marketplace breach the SSOT §4.2 non-goal "general-purpose marketplace"? | Allow only the allowlisted career categories (BR-MEN-027); disallow paid | Allow allowlisted categories if slice C is chosen | Founder | FR-MEN-023 |
| OD-MEN-03 | Video: external meeting links only, or an in-platform room (SSOT OD-33 defers live video). | External links; vendor room later | External allowlisted links | Founder, Eng | FR-MEN-010 |
| OD-MEN-04 | Platform commission on mentor sessions, tips, and whether programs may be paid. | Percent fee; tips allowed or not | Fee parameter `[PROP]` 20 percent; no tips; free programs | Founder, Finance | FR-MEN-009, 013, 023 |
| OD-MEN-05 | Safeguarding SLAs and who staffs review (TSF capacity). | Hours for serious reports | 24 hours triage for serious reports | Ops, Legal | FR-MEN-024 |
| OD-MEN-06 | Are minors allowed to be mentored at all, and under which legal conditions per country? | No; institution programs only | Institution programs only with L3 mentors and guardian consent (ties to OD-INS-05) | Legal, Founder | BR-MEN-002 |
| OD-MEN-07 | Non-circumvention rule: duration, detection method, penalties. | 30 days with message filtering; none | 30 days with filtering and review; escape after 5 paid sessions | Product, Legal | BR-MEN-004 |
| OD-MEN-08 | Recording and AI summaries policy. | Never; opt-in per session | Opt-in per session by all participants; off by default | Legal, AI governance | FR-MEN-010, 011 |
| OD-MEN-09 | Employer-run programs: can employees mentor internally without the platform treating it as HR? | Allowed with conflict rules | Allowed (BR-MEN-021, BR-MEN-030) | Product | FR-MEN-013 |
| OD-MEN-10 | Regulated advice exclusion list and country exceptions. | Fixed list vs per-country | Fixed list in BR-MEN-027 | Legal | FR-MEN-023 |
| OD-MEN-11 | Default mentor capacity and rate bounds. | Capacity 5, 10, 20; rate bounds per currency | Capacity 10; bounds set with Finance | Product, Finance | FR-MEN-003 |
| OD-MEN-12 | Recognition of external coaching credentials (for example professional coaching bodies) as verified. | Display self-declared; verify with issuer | Display with verification via EVD where possible | Product | FR-MEN-002 |

## MKT

Source: [02_MODULES/MKT_Market_Intelligence_Career_Pathing.md](../02_MODULES/MKT_Market_Intelligence_Career_Pathing.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-MKT-01 | Is MKT in scope beyond the taxonomy slice given SSOT §4.2 and the "operating system" goal? | A: full module; B: taxonomy + salary + path explorer only; C: taxonomy only | A, with minimal viable slice = FR-MKT-001, 002, 003, 004, 007, 008, 010, 012, 033 at R1 to R4 (taxonomy and demand, no salary, no paths) | Product owner | Salary, paths, dashboards |
| OD-MKT-02 | Compute and publication cadence for salary data (SSOT F-86 nightly vs BR-182 quarterly) | Nightly compute with weekly publication; nightly; quarterly | Nightly compute, weekly publication | Product owner | FR-MKT-018 |
| OD-MKT-03 | Which external data sources and taxonomies, and their licensing and cost | List of providers | None until legal review; use platform data and public statistics only | Product owner, Finance, Counsel | FR-MKT-006, 009 |
| OD-MKT-04 | Default for including members' skills in aggregate supply counts | Opt-out default (aggregate use allowed) or opt-in | Opt-out default for aggregate, clearly disclosed, counsel to confirm | Counsel, Privacy | FR-MKT-013, 034 |
| OD-MKT-05 | What `min_cohort_k` counts (distinct people, reports, employers) and whether employers' opt-in may lower the company-level threshold of 3 (BR-180) | People vs reports; override yes/no | Distinct contributors; no lowering without a decision record | Owner, Counsel | FR-MKT-018, 033 |
| OD-MKT-06 | Independence rule for emerging skill signals | ≥ 3 distinct employer or institution sources, or only count distinct entities | ≥ 3 distinct employer or institution sources and ≥ 5 signals | Taxonomy owner | FR-MKT-005 |
| OD-MKT-07 | Are market insights free, or gated by plan (employer dashboards, API)? | Free; per plan; per seat | Candidate insights free; employer and API by plan | Commercial owner | FR-MKT-029, 032 |
| OD-MKT-08 | Employer pay-equity analysis: legal scope, markets, retention of uploads, sensitive group data | Offer, defer | Defer protected-group analysis; offer role/level/location pay gap only | Counsel, Product | FR-MKT-020 |
| OD-MKT-09 | Dispute SLA | Business days | 10 business days | Data owner | FR-MKT-035 |
| OD-MKT-10 | Thresholds for company skill profiles: minimum postings per company, per skill and the lookback window. | 5 / 2 / 12 months; 10 / 3 / 12 months; 3 / 1 / 6 months | 5 postings, 2 per skill, 12 months `[PROP]` | Data owner | FR-MKT-037 |

## MSG

Source: [02_MODULES/MSG_Messaging_Realtime_Communication.md](../02_MODULES/MSG_Messaging_Realtime_Communication.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-MSG-01 | How much recruiter volume is acceptable without becoming a sales-prospecting suite? | One-to-one only; small batches up to N; bulk campaigns | One-to-one only, caps per `BR-MSG-005` | Owner | FR-MSG-010, FR-MSG-011 |
| OD-MSG-02 | Maximum group conversation size and whether group chats exist in v1 | 50; 100; none | 50, R2 | Product | FR-MSG-004 |
| OD-MSG-03 | Plan values for outreach credits, weekly caps beyond the SSOT figures, storage quotas | Set per plan by BIL | SSOT caps (20, 50, custom), credits to be set with BIL under this decision | Owner and BIL lead | FR-MSG-011, FR-MSG-030 |
| OD-MSG-04 | Is end-to-end encryption required? | Not in v1; optional for direct chats; default | Not in v1 (`BR-MSG-018`) | Owner and security officer | FR-MSG-020 |
| OD-MSG-05 | Retention period of application-related messages and whether candidates can delete them | 12 months; 24 months; jurisdiction-based | 24 months bounded 6 to 84, legal review | Counsel | FR-MSG-027 |
| OD-MSG-06 | Minors' messaging scope | Connections only; institution staff allowed; no messaging | Connections and institution staff | Owner and counsel | `BR-MSG-008` |
| OD-MSG-07 | Voice notes and transcription in v1 | Yes; later; never | Later (R3) | Product | FR-MSG-003, FR-MSG-032 |
| OD-MSG-08 | Show candidates a recruiter response-time badge | Yes; no | Yes with minimum sample | Product | FR-MSG-014 |

## NET

Source: [02_MODULES/NET_Networking_Community_Referrals.md](../02_MODULES/NET_Networking_Community_Referrals.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-NET-01 | How far does NET go before it becomes a "social-media clone" (SSOT §4.2)? Is the career-topic requirement on every post acceptable? | A: topics required; B: topics optional; C: groups-only content | A with the excluded formats in section 1.3 | Owner | FR-NET-014, FR-NET-019 |
| OD-NET-02 | Default feed view: ranked or chronological? | Top; Recent; per-member sticky choice | Top, sticky choice, one tap to Recent | Owner | FR-NET-019 |
| OD-NET-03 | Are sponsored posts allowed at all (self-serve advertising is a non-goal)? | Never; employer pages only with sales review; open | Never until decided | Owner | FR-NET-023 |
| OD-NET-04 | Do referral bonuses exist on TalentSphere, and is recording monetary bounties acceptable (payroll is a non-goal)? | XP only; record external payment; platform-paid | XP and record only | Owner and counsel | FR-NET-033 |
| OD-NET-05 | Referral limit wording conflict: F-142 says fewer than 3 requests per 30 days; BR-233 says max 3 per 30 days. | Block at the 3rd; block at the 4th | Max 3 (BR-233): block the 4th | Product owner | FR-NET-029 |
| OD-NET-06 | Is a 70 percent skill match an acceptable gate on asking for a referral, given fairness and AIC explainability? | Hard gate; soft warning; none | Soft warning plus the 70 percent hard gate only when the employer sets it | Owner and AIC lead | FR-NET-029 |
| OD-NET-07 | Connection caps and nudge schedule values | As proposed; stricter; none | As proposed | Product | FR-NET-001, 003 |
| OD-NET-08 | Minimum age and minors' network scope; may minors use groups and referrals? | 16 and 17 limited; 18 only | 16 and 17 limited per `BR-NET-011`; referrals disabled for minors | Owner and counsel | FR-NET-001, 010, 029 |
| OD-NET-09 | Enable hashed-contact discovery at all? | Yes; no; later | Later (R4) | Owner and counsel | FR-NET-009 |
| OD-NET-10 | Weight of endorsements in matching | None; low weight; equal to self-reported | Low weight, labelled | AIC lead | FR-NET-011 |
| OD-NET-11 | Should referrer notes be visible to candidates? | Hidden; visible | Hidden from candidate, visible to recruiters | Product and counsel | FR-NET-030 |
| OD-NET-12 | Referrer eligibility: F-142 says "works at company at most 6 months" which is ambiguous (maximum or minimum tenure) | Any verified current employee; minimum 3 months; maximum tenure | Any verified current employee, employer may add a minimum tenure | Product | FR-NET-030 |

## NTF

Source: [02_MODULES/NTF_Notifications_Communication.md](../02_MODULES/NTF_Notifications_Communication.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-NTF-01 | Is SMS offered, in which countries, and with which provider? | none, security only, security plus time-critical | security plus time-critical, disabled until a provider is chosen | Owner | FR-NTF-013 |
| OD-NTF-02 | Email provider and region (Brevo default proposed in V61-08, unratified). | Brevo, other | provider-independent port; decision pending | Owner | FR-NTF-007 |
| OD-NTF-03 | Digest times and whether 21:00 and 08:00 fall inside quiet hours; allowed digest frequencies (BR-T087 caps 1 per day; instant, daily, weekly are for job alerts only). | deliver at window end, ignore quiet hours | deliver at quiet-hours end; digests daily or weekly | Product director | FR-NTF-016 |
| OD-NTF-04 | Time zone for scheduled jobs (UTC or user local day; source DOR-010 open). | UTC, user local | user local, scheduled in UTC buckets | Product director | FR-NTF-016, FR-REP-011 |
| OD-NTF-05 | Are open and click tracking used, and for which classes? | none, engagement only | clicks only for engagement and marketing with analytics consent; no open tracking | Owner and counsel | FR-NTF-008 |
| OD-NTF-06 | Are native mobile apps planned (affects mobile push)? | PWA only, native later | PWA only (feature is `Could`) | Owner | FR-NTF-012 |
| OD-NTF-07 | Org-branded sender for employer messages. | allowed, never | never (`Won't-now`); org identity appears in the body | Product director | FR-NTF-007 |
| OD-NTF-08 | Retention of delivery detail. | 30, 90, 180 days | 90 days | Counsel | FR-NTF-022 |
| OD-NTF-09 | SSOT F-49 names "Automation & Agents". May the platform offer autonomous agents that act for a member (for example auto-apply or auto-message), or only the deterministic owner-only rules of FR-NTF-033? | A: deterministic owner-only rules; B: A plus scheduled agent tasks where every outgoing action needs the member's explicit approval (the legacy F-49 position); C: autonomous agents | A `[PROP]`; C conflicts with SSOT §4.2 and `BR-AIC-004` | Product owner and counsel | FR-NTF-033 scope, FR-AIC-008 extension |

## PLT

Source: [02_MODULES/PLT_Platform_API_Integrations_Media_Files.md](../02_MODULES/PLT_Platform_API_Integrations_Media_Files.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-PLT-01 | Deprecation window for the public API: SSOT §12.18 says at least 6 months; the target API standard proposes 90 days. | 90 days; 6 months; 12 months for enterprise | 6 months `[PROP]` (stricter wins) | Product owner and platform lead | FR-PLT-001 |
| OD-PLT-02 | Success response shape: SSOT `{success, data, meta}` versus target `{items, page}` and bare resources (OPEN-46). | SSOT envelope; bare resources with `items`/`page` | Bare resources and `{items, page}` for lists, problem+json for errors `[PROP]`; the envelope is not used | Platform lead | FR-PLT-006, SDKs |
| OD-PLT-03 | Interface defaults in conflict: list page default 20 (SSOT CON-003) versus 25 (target); idempotency replay window 24 hours (CON-005) versus 14 days (offline clients). | 20 or 25; 24 hours or 14 days | 25 and 14 days `[PROP]` | Platform lead | FR-PLT-006, FR-PLT-007 |
| OD-PLT-04 | Which plans and roles may use the public API, personal tokens and webhooks. | Paid only; all with low limits | Free: personal read tokens; paid: org keys, OAuth apps and webhooks; enterprise: higher limits and SSO `[PROP]` | Product owner with BIL owner | FR-PLT-003, FR-PLT-011 |
| OD-PLT-05 | Rule assigning kinds to the transactional versus heavy queue; user-local versus UTC cadence for digests and streaks; legacy ambiguity about `failed`; infrastructure for heavy jobs. | Runtime and resource rule; local-day fan-out | Rule in FR-PLT-039; local-day fan-out for user-facing schedules, UTC for platform schedules `[PROP]` | Platform lead | FR-PLT-039, FR-PLT-040, BR-PLT-031 |
| OD-PLT-06 | Object storage provider, regions and data residency per tenant. | Single region; per-region buckets; customer-chosen | Single primary region with residency tiers added for institutions later `[PROP]` | Security lead and product owner | FR-PLT-030 |
| OD-PLT-07 | Antivirus engine choice and acceptable scan latency. | ClamAV self-hosted; commercial API; both | ClamAV plus a second engine for suspicious cases `[PROP]` | Security lead | FR-PLT-031 |
| OD-PLT-08 | Video processing vendor (Mux, Cloudflare Stream, self-hosted), DRM and offline need. | Vendor; self-host; DRM yes or no | Managed vendor, no DRM in v1 `[PROP]` (legacy OD-14 open) | Platform lead and LRN owner | FR-PLT-035 |
| OD-PLT-09 | Does HRIS sync, even read-only, brush the SSOT §4.2 non-goal of generic HR? | Exclude; read-only directory sync only | Read-only directory sync with field allowlist `[PROP]` | Product owner | FR-PLT-019 |
| OD-PLT-10 | Lawful basis and notification duties for candidates imported from an employer's ATS. | Employer controller, no outreach; outreach with acknowledgment | Employer is controller; no automatic outreach unless the org acknowledges lawful basis `[PROP]` | Legal and privacy lead | FR-PLT-018 |
| OD-PLT-11 | Criteria and thresholds (N apps, abuse record) for opening an integration directory to third-party apps. | Never; unlisted private only; curated directory | Unlisted private apps first; curated directory only after gate review `[PROP]` | Product owner | FR-PLT-027 |
| OD-PLT-12 | Is SMS in scope and for what purposes (OTP, reminders, marketing)? | None; OTP and security only; reminders too | OTP and security only until legal review `[PROP]` | Product owner and legal | FR-PLT-023 |
| OD-PLT-13 | Retention periods per file class and for logs. | Values per class | Defaults in FR-PLT-033 `[PROP]` | Legal and privacy lead | FR-PLT-033, FR-PLT-010 |
| OD-PLT-14 | Rate-limit and quota values per plan and endpoint class; storage per plan. | Values | Placeholders in FR-PLT-005 and FR-PLT-032 `[PROP]`; calibrate with load tests | Product owner with BIL | FR-PLT-005, FR-PLT-032 |
| OD-PLT-15 | Payment provider(s) per region and whether a second provider is supported. | Stripe only; Stripe plus regional | Stripe only for v1 `[PROP]` | Finance owner and product owner | FR-PLT-022 |
| OD-PLT-16 | Priority list of ATS, HRIS, LMS and identity verification vendors to build first. | Ranked list | Greenhouse, Lever for ATS; Canvas and Moodle for LTI; Entra and Okta for SSO; vendor RFP for IDV `[PROP]` | Product owner | FR-PLT-018 to FR-PLT-025 |

## PRF

Source: [02_MODULES/PRF_Profile_Resume_Portfolio.md](../02_MODULES/PRF_Profile_Resume_Portfolio.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-PRF-01 | Should public profiles be indexable by search engines by default? | Off by default; on by default; user chooses at onboarding | Off by default (`noindex`), user opts in | Product owner + legal | FR-PRF-014, BR-PRF-038 |
| OD-PRF-02 | Are DOCX export and OCR in the first release? | Both; PDF/JSON only; PDF/DOCX only | PDF and JSON first, DOCX and OCR after | Product owner | FR-PRF-023, FR-PRF-024 |
| OD-PRF-03 | How long are open-to-work signals valid before renewal? | 30, 90, 180 days | 90 days | Product owner | FR-PRF-033, BR-PRF-024 |
| OD-PRF-04 | Which profile view analytics are free versus paid? | Counts free, names paid; all free; all paid | Counts free, named viewers gated by plan (BIL) | Product owner + finance | FR-PRF-035 |
| OD-PRF-05 | Minimum number of views before showing a breakdown? | 3, 5, 10 | 5 | Privacy officer | BR-PRF-028 |
| OD-PRF-06 | Should user photos be allowed at all in resumes and recruiter views? | Allowed everywhere; hidden from recruiter views until interview; allowed by user choice | User choice, hidden in recruiter list views by default | Legal + product owner | BR-PRF-030, FR-PRF-004, FR-PRF-021 |
| OD-PRF-07 | Does the extension of profile to organizations/companies belong here? | Company pages in EMP only; shared | EMP owns company pages; PRF is people only | Product owner | module boundary |
| OD-PRF-08 | Is a profile video introduction in scope? | Yes (short clip); no | Defer; revisit after moderation capacity is known | Product owner | FR-PRF-030 |
| OD-PRF-09 | Are non-English profiles (multiple language versions of one profile) supported? | Single language; multi-language profile | Single language at launch; multi-language later [PROP] | Product owner | FR-PRF-003, FR-PRF-021 |
| OD-PRF-10 | Conflict with SSOT §4.2 non-goal "social clone": do recommendations, profile views and public open-to-work frame stay within the career-OS scope? | Keep narrowly (as specified); drop recommendations and frames | Keep as specified; no feed or follower features in PRF | Product owner | FR-PRF-031, FR-PRF-033, FR-PRF-035 |

## PWA

Source: [02_MODULES/PWA_PWA_Offline_Mobile_Extension.md](../02_MODULES/PWA_PWA_Offline_Mobile_Extension.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-PWA-01 | When is the queued-write outbox (class QW) built and enabled? The legacy ADR-T10 revisit trigger needs a measured threshold. | Build now; wait for telemetry threshold; never | Specified fully but dormant until `Draft rescue rate` and `Submit network failure rate` cross a threshold set by the product owner `[PROP]` | Product owner with frontend platform lead | FR-PWA-014, FR-PWA-017 activation |
| OD-PWA-02 | Conflict: SSOT BR-30 says extension data stays in `chrome.storage.local` with no sync, fetch or network; SSOT J-11 ends with a sync ("Profile diff applied"). | A: no network at all; B: local scan and match, network only for explicit user actions (pair, profile refresh, save, resume attach, config); C: full sync | B `[PROP]` (adopted in BR-PWA-016) | Product owner and security lead | FR-PWA-032 to FR-PWA-037 |
| OD-PWA-03 | May recruiter pipelines (others' personal data) be cached offline? | Never; metadata only; encrypted full | Never `[PROP]` | Security lead and product owner | FR-PWA-011 |
| OD-PWA-04 | May message bodies be cached for offline reading? | Metadata only; bodies encrypted with 3-day TTL | Metadata only `[PROP]` | Security lead with MSG owner | FR-PWA-008, FR-PWA-011 |
| OD-PWA-05 | May institutions or organizations force shared-device mode (no offline retention) on managed devices? | Yes by tenant policy; user choice only | Yes by tenant policy `[PROP]` | Product owner with INS owner | FR-PWA-008 |
| OD-PWA-06 | Is a recruiter-facing extension variant in scope (candidate sourcing on external sites)? It touches the SSOT §4.2 social-clone and scraping boundaries. | Not in scope; later with legal review | Not in scope for v1 `[PROP]` | Product owner and legal | Section 4E scope |
| OD-PWA-07 | Are offline video and course downloads allowed (SSOT-era ADR-T10 excluded them)? | No; text and documents only; full with licensing | Text and documents only after R6 `[PROP]` | Product owner with LRN owner | FR-PWA-020 |
| OD-PWA-08 | Numeric thresholds for the wrapper triggers (iOS push reach, install share, store acquisition loss). | Values per trigger | None set; metrics collected first | Product owner | FR-PWA-030 |
| OD-PWA-09 | Telemetry consent default (opt-in or opt-out for anonymous usage data) per jurisdiction. | Opt-in; opt-out where lawful | Opt-in everywhere until legal review `[PROP]` | Legal and privacy lead with SET owner | FR-PWA-039 |
| OD-PWA-10 | Supported browser versions and minimum OS versions (compatibility matrix). | Evergreen two latest; wider | Latest two major versions of Chrome, Edge, Safari (iOS 16.4 or newer for web push), Firefox `[PROP]` | Frontend platform lead | FR-PWA-029 |
| OD-PWA-11 | Which job sites may the scanner support given their terms of service and scraping rules? | User-viewed pages only; allowlist after legal review | Structured-data and user-click only; site adapters only after legal review `[PROP]` | Legal and product owner | FR-PWA-033, FR-PWA-036 |
| OD-PWA-12 | Who owns store developer accounts and signing keys; is Safari extension support required? | Company-owned; contractor | Company-owned with two-person key access; Safari later `[PROP]` | Security lead | FR-PWA-031 |

## REP

Source: [02_MODULES/REP_Gamification_Reputation.md](../02_MODULES/REP_Gamification_Reputation.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-REP-01 | Daily XP cap value and per-category caps (legacy 200 XP/day). | 200, per-category caps | 200 total with category caps | Product director | FR-REP-002 |
| OD-REP-02 | Level thresholds and names. | linear, gentle curve | gentle curve tuned after a simulation, neutral names | Product director | FR-REP-004 |
| OD-REP-03 | Leaderboard and streak reset time zone and cadence (legacy SSOT GAP-006 open; weekly and all-time tabs proposed; DOR-010). | UTC, user local | per-user local day for streaks; UTC week for boards with local display | Product director | FR-REP-011, 014, 027 |
| OD-REP-04 | May enterprise internal boards exist given the non-goal "not generic HR"? | no, narrow opt-in learning challenges only | narrow opt-in learning challenges with no HR use (BR-REP-035) | Owner | FR-REP-017 |
| OD-REP-05 | Dedicated consent scope for reputation display (`reputation.share_summary`). | new scope, reuse `evidence.share_summary` | new scope in the SET catalog | Privacy lead | FR-REP-021 |
| OD-REP-06 | Employer reputation from anonymous candidate reviews: allowed, credibility rules, legal review. | allowed with rules, never | allowed with credibility checks and k-minimum | Owner and counsel | FR-REP-023 |
| OD-REP-07 | May reputation labels be an input to recruiter-facing ranking or matching? | no, advisory display only, allowlisted input | advisory display only until the fairness audit and kill-switch conditions of the matching rules are met | Owner | BR-REP-024 |
| OD-REP-08 | Default gamification intensity per role. | Standard for all, role-based | Standard learning, Minimal recruiter and employer | Product director | FR-REP-026 |
| OD-REP-09 | Half-life and recovery periods. | 12, 24, 36 months | 24 months half-life; 12 months negative expiry | Product director | FR-REP-019, 020 |
| OD-REP-10 | Public leaderboard for all users or only within cohorts and connections. | global public, cohort and connections only | opt-in global plus cohort | Product director | FR-REP-014 |
| OD-REP-11 | Badge marketplace claims by issuers other than the platform (F-101). | platform and instructors only, open issuers | platform, instructors and institutions with issuer class shown | Product director | FR-REP-010 |
| OD-REP-12 | Gamification for minors if allowed by region. | none, private only | private only | Owner and counsel | BR-REP-032 |

## SET

Source: [02_MODULES/SET_Settings_Privacy_Consent.md](../02_MODULES/SET_Settings_Privacy_Consent.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SET-01 | Erasure clocks: cooling-off, completion deadline, deactivation purge cannot all be 30 days from one start. | 7-day cooling-off + 30-day completion; 30-day cancel window | 7 days + 30 days; deactivation retention 12 months (links OD-IDN-04) | Owner and counsel | FR-SET-015 |
| OD-SET-02 | Backup age-out and restore replay for erasure. | 35 days, 90 days | 35 days with erasure log replay | Security lead and counsel | BR-SET-018 |
| OD-SET-03 | Treatment of existing grants when purpose text changes: legacy sources conflict (stay active under old version vs treated as not granted). | materiality flag decides; always re-confirm | Materiality flag: material = not granted until re-confirmed, non-material = stays | Privacy lead and counsel | FR-SET-008 |
| OD-SET-04 | Statutory timelines per region (DSAR, breach notice) and India DPDP mapping. | counsel to supply | Parameters in FR-SET-027, no claims until reviewed | Counsel | FR-SET-027 |
| OD-SET-05 | `data.research_aggregate` scope: ever offered? | hidden, offered with separate consent | hidden until a research program is defined | Owner | FR-SET-005 |
| OD-SET-06 | Default expiry for per-employer grants. | 12 months, until revoked | 12 months with 14-day reminder | Product director | FR-SET-007 |
| OD-SET-07 | Export exclusion list (fraud signals, reporter identities, staff security notes, referee free text). | per item | as listed in FR-SET-013, counsel to review | Counsel | FR-SET-013 |
| OD-SET-08 | Disposition of attestations a person gave for others on erasure (anonymize vs delete). | anonymize to "former colleague", delete | anonymize (keeps others' verification intact) | Owner | FR-SET-015 |
| OD-SET-09 | May an institution or employer require data sharing as a condition of managed accounts? | never, only coursework records | coursework records by role; all discretionary sharing by personal consent | Owner and counsel | FR-SET-031 |
| OD-SET-10 | Adverse-impact monitoring needs demographic data: collection, consent, separation from matching. | voluntary audit-only attributes, none | voluntary audit-only scope, separate store, never used in matching | Owner and counsel | new scope needed (propose `audit.demographics`) |
| OD-SET-11 | Data residency regions and sub-processor register publication. | US only, US+EU | decision pending; engine supports both | Owner | FR-SET-027 |
| OD-SET-12 | Does any sale or sharing of personal data exist (affects opt-out UI)? | none, some | none by design | Owner | FR-SET-009, 027 |

## SRC

Source: [02_MODULES/SRC_Search_Discovery.md](../02_MODULES/SRC_Search_Discovery.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SRC-01 | Which search engine, and when does the staged maturity move (database FTS to hybrid to dedicated engine)? | Database FTS only; managed engine; self-hosted engine | Start with database FTS plus trigram for R2; adopt a dedicated engine behind the adapter when people search or volume requires it (trigger criteria to be set) | Architecture lead | FR-SRC-025, FR-SRC-026 |
| OD-SRC-02 | Is semantic or vector retrieval in scope for search (separate from AIC matching)? | No; hybrid after evaluation; yes | Hybrid after offline evaluation and fairness checks | Product owner | FR-SRC-027 |
| OD-SRC-03 | Is employer rating a legitimate job ranking input (legacy weight 0.10)? | Keep disclosed; remove; make a filter only | Keep disclosed at launch; reconsider after evaluation; never for talent ranking | Product owner | BR-SRC-005, FR-SRC-003 |
| OD-SRC-04 | Fairness audit requirements for talent search (automated-decision regulations) | Internal monitoring only; formal third-party bias audit | Internal monitoring plus audit-ready documentation; third-party audit per counsel | Legal + product owner | FR-SRC-022 |
| OD-SRC-05 | Personalization default on or off | On with disclosure; off until opt-in; region-based | On with disclosure except consent-first regions | Product owner + privacy officer | FR-SRC-016 |
| OD-SRC-06 | Search history retention | 30, 90, 365 days | 90 days | Privacy officer | FR-SRC-019, BR-SRC-013 |
| OD-SRC-07 | Launch languages for multilingual search | English only; add per demand | English first, others by `[DEC-REQ]` demand | Product owner | FR-SRC-032 |
| OD-SRC-08 | May promoted placements ever exist (conflict with SSOT §4.2 "not an ad network")? | Never; labeled sponsored slots outside ranking | Never in R0–R5; revisit with explicit scope decision | Product owner | BR-SRC-038 |
| OD-SRC-09 | Is "taxonomy editor" a distinct role? | PAD sub-role; new role | PAD sub-role | Product owner | Permission matrix |
| OD-SRC-10 | Can guests search people at all? | No; public indexable only with caps; yes | Public indexable only, 20 results, no pagination | Product owner + privacy officer | FR-SRC-004 |
| OD-SRC-11 | Should searching people be possible for employers without verified organization status? | No; limited | No (verified orgs only for talent search); normal people search for all signed-in users | Product owner | FR-SRC-021 |
| OD-SRC-12 | Is a global "search everything including private messages" feature intended? | No; own messages only (MSG) | Own messages only, owned by MSG, not SRC | Product owner | Scope |
| OD-SRC-13 | Which behavioral or activity signals may recruiters use in discovery, given the SSOT §4.2 limit on ungoverned automated decisions and the fairness risk of engagement-based ranking (SSOT F-159 lists "engagement scoring")? | A: evidence-derived signals only, as filters (FR-SRC-035); B: A plus platform engagement metrics; C: none | A `[PROP]` | Product owner and fairness lead | FR-SRC-035 |

## STU

Source: [02_MODULES/STU_Instructor_Studio_Content_Production.md](../02_MODULES/STU_Instructor_Studio_Content_Production.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-STU-01 | Is a third-party instructor marketplace with payouts in scope, and under what revenue share, seller of record, tax and payout rules? | First-party only; marketplace; both | First-party only first; marketplace behind a separate decision (SSOT V61-21); default share 70/30 as a starting proposal (OD-28) | Founder, Finance, Legal | FR-STU-005, 033, 035, 036 |
| OD-STU-02 | Review model: all submissions human-reviewed, sampled for trusted instructors, or automated-only for low-risk topics | Full; risk-based sampling; automated | Full review for first course and structural versions; risk-based sampling afterwards; SLA 72 hours (SSOT OD-42) | Operations, Product | FR-STU-038, 039 |
| OD-STU-03 | Content license and IP terms, including what happens to learner access if an instructor terminates | Perpetual for enrolled learners; limited; per-agreement | Learners keep access for their access period; platform license continues for that period | Legal | BR-STU-047 |
| OD-STU-04 | Copyright process jurisdiction, windows and agent registration | US DMCA style; EU notice-and-action; both | Both, selected by claimant region, with windows set by Legal | Legal | FR-STU-050 |
| OD-STU-05 | ASR and machine translation providers and the sensitive-content opt-out | Managed provider; self-hosted model; manual only | Managed provider behind an interface with opt-out for sensitive courses | Engineering, Legal | FR-STU-023, 051 |
| OD-STU-06 | Verification levels required to publish free and paid courses | Email only; identity for paid; identity for all | Identity required for paid courses and payouts; email for free | Product, Trust | FR-STU-002, BR-STU-037 |
| OD-STU-07 | Open instructor onboarding or curated invitation | Open application; invite only; mixed | Open application with review, institution invitations as a fast lane | Founder | FR-STU-001 |
| OD-STU-08 | Strike thresholds and suspension rules | 3 in 12 months; 2; severity-weighted | 3 in 12 months with severity weighting | Trust and safety | FR-STU-049 |
| OD-STU-09 | Policy on AI-generated or synthetic course content | Prohibit; allow with disclosure; allow with labeling to learners | Allow with mandatory disclosure and learner-visible label for synthetic voices or video | Product, Legal | FR-STU-038, 052 |
| OD-STU-10 | Price tiers, minimum price and regional bands | Fixed tiers; free-form price | Fixed tiers owned by BIL | Finance, Product | FR-STU-033 |
| OD-STU-11 | Free-coupon allowance | 0, 20 per month, unlimited | 20 redemptions per month | Product | FR-STU-034 |
| OD-STU-12 | Media size limits and storage quotas per instructor | Fixed; tiered by status | 10 GB per video, quota by verification level | Product, Engineering | FR-STU-021, 025 |
| OD-STU-13 | DRM level availability and provider | Signed URLs only; encrypted HLS; multi-DRM | Signed URLs and encrypted HLS first; DRM for premium courses when cost justified (SSOT OD-03, OD-14) | Founder, Engineering | FR-STU-024 |

## TSF

Source: [02_MODULES/TSF_Trust_Safety_Moderation.md](../02_MODULES/TSF_Trust_Safety_Moderation.md)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-TSF-01 | Which regimes apply (EU DSA, UK Online Safety Act, others) and when | Full DSA baseline everywhere; per-region | Apply the DSA baseline everywhere cheaply and enable region-specific extras | Counsel | FR-TSF-030, FR-TSF-021 |
| OD-TSF-02 | Conflict: BR-059 says flags expire after 7 days if not actioned; accountable review of user reports must not expire | Lapse only automated flags; lapse all; none | Lapse only unreported automated flags | Product owner | FR-TSF-008 |
| OD-TSF-03 | Moderation staffing model (in-house, vendor, mixed), languages and hours | In-house; vendor; mix | Undecided; design assumes tiers MOD-1 to MOD-S | Owner | Operations |
| OD-TSF-04 | How much speech moderation beyond safety and legality (political, off-topic) | Label and limit reach; remove; none | Label and limit reach | Owner | `POL-15` |
| OD-TSF-05 | SLA and accuracy targets | Proposed tiers; stricter; looser | P0 15 minutes, P1 24 hours, P2 72 hours, P3 7 days; accuracy target set after baseline | Owner and counsel | `BR-TSF-004`, FR-TSF-032 |
| OD-TSF-06 | Appeal SLAs | 7 and 14 days; 3 and 7 days | 7 days for suspensions, bans, credentials; 14 days others | Product | `BR-TSF-014` |
| OD-TSF-07 | Authority reporting, jurisdictions and on-call hours for P0 | 24x7; business hours with partner | 24x7 on-call for P0 once live | Owner and counsel | FR-TSF-024, FR-TSF-025 |
| OD-TSF-08 | Handling legal requests from jurisdictions with weak legal protections | Comply; escalate; refuse | Escalate to counsel and SAD, default refuse bulk | Counsel | FR-TSF-028 |
| OD-TSF-09 | Transparency report cadence and public data scope | Semiannual; annual | Semiannual | Counsel | FR-TSF-029 |
| OD-TSF-10 | Moderator exposure limits (hours, breaks) | As proposed; stricter | As proposed, reviewed with occupational health | Ops lead | FR-TSF-031 |
| OD-TSF-11 | Retention periods for reports, evidence, sanctions | As proposed; shorter; longer | As in `BR-TSF-032` | Counsel | FR-TSF-027 |
| OD-TSF-12 | Whether to collect government ID or use ID verification partners for ban evasion and employer verification | Yes; only for high-risk; no | Only for high-risk and employer verification | Owner and counsel | FR-TSF-016, FR-TSF-023 |

## 03_EXPERIENCE/01_INFORMATION_ARCHITECTURE.md

Source: [03_EXPERIENCE/01_INFORMATION_ARCHITECTURE.md](../03_EXPERIENCE.md#01-information-architecture)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-UX-01 | Should the console be on a separate host (for example `admin.`) rather than `/console`? | Same host path; separate host | Same host path for IA, separate session cookie scope handled by IDN; revisit with security | Security officer | Console routing |
| OD-UX-02 | Sidebar shell versus keeping a top-nav shell with mega-menus | Sidebar; top nav | Sidebar (section 3) | Product owner | All shell work |
| OD-UX-03 | Is a "view as user" capability allowed for support? | None; read-only view; full impersonation | Read-only "view account as support sees it", no impersonation | Security officer and legal | Section 6.5 |
| OD-UX-04 | Are staff accounts separate identities from personal accounts? | Separate; same | Separate [PROP] | Security officer | Console login |
| OD-UX-05 | Scope of Enterprise people directory | Skills only; skills plus org chart | Skills and reporting line only, no HR data | Product owner | ENT module |
| OD-UX-06 | Step-up authentication window for sensitive console routes | 5, 15, 30 minutes | 15 minutes | Security officer | Console |
| OD-UX-07 | Can any user self-create an employer or institution organization? | Self-serve; sales-assisted | Employer self-serve with verification; institution request-and-approve | Product owner | Onboarding |
| OD-UX-08 | "Preview as role" for EAD | Include; exclude | Include as read-only | Product owner | EMP |
| OD-UX-09 | Support impersonation | See OD-UX-03 | Not offered | Security officer | Console |
| OD-UX-10 | Locale in URL for localized public pages | Prefix; domain; none | Prefix `/{locale}/` for public pages only once a second language ships | Product owner | Localization |

## 03_EXPERIENCE/02_DESIGN_SYSTEM.md

Source: [03_EXPERIENCE/02_DESIGN_SYSTEM.md](../03_EXPERIENCE.md#02-design-system)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-DSY-01 | Keep as-built motion durations or legacy ones? | Default: as-built. Decides: design lead. Blocks: motion tokens | | | |
| OD-DSY-02 | Icon library: continue custom `Icons.tsx` or adopt a Lucide-compatible set | Default: adopt compatible set, keep custom for domain icons. Decides: design lead | | | |
| OD-DSY-03 | Dark mode image dimming default | Default on at 8 percent. Decides: design lead | | | |
| OD-UX-11 | Minimum group size for analytics breakdowns | Default 5 [PROP]. Decides: privacy officer. Blocks: ANL, INS reports | | | |

## 03_EXPERIENCE/03_INTERACTION_PATTERNS.md

Source: [03_EXPERIENCE/03_INTERACTION_PATTERNS.md](../03_EXPERIENCE.md#03-interaction-patterns)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-UX-12 | Posting limits for unverified employer organizations | None; low cap; manual approval | Manual approval for first job, low cap after | Product owner and TSF | Employer onboarding |
| OD-UX-13 | Mentor application response window | Parameter | Shown as a parameter, no number promised | Product owner | MEN |
| OD-UX-14 | Real-time collaborative editing | Not offered; offered for documents | Not offered; soft locks only | Engineering | STU, ATS |
| OD-UX-15 | Trash retention and undo-send window | 7, 30, 90 days; 10 s undo send | 30 days; 10 s | Privacy officer | SET |

## 03_EXPERIENCE/04_ACCESSIBILITY_AND_INCLUSION.md

Source: [03_EXPERIENCE/04_ACCESSIBILITY_AND_INCLUSION.md](../03_EXPERIENCE.md#04-accessibility-and-inclusion)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-AXS-01 | Target jurisdictions and statutes for the conformance statement | List | EU (EAA, EN 301 549), US (ADA, 508), UK (Equality Act) | Legal | Statement, ACR |
| OD-AXS-02 | Policy for a third-party component below AA (proctoring, video, payment) | Block; accept with alternative; accept with risk | Block unless an alternative path exists | Product owner and legal | ASM, INT, BIL |
| OD-AXS-03 | Launch languages and RTL support in first release | Set | English first; RTL supported in code and tests from R0 | Product owner | Localization |
| OD-AXS-04 | Default extra-time multiplier pre-approved without documentation | 25, 50, 100 percent | 50 percent | Legal and institutions | ASM |
| OD-AXS-05 | Human-reviewed captions for all course content, or authors' responsibility with auto captions fallback | Both | Auto fallback labeled; human review required for paid courses | Product owner | STU, LRN |

## 03_EXPERIENCE/05_RESPONSIVE_MOBILE_PWA_UX.md

Source: [03_EXPERIENCE/05_RESPONSIVE_MOBILE_PWA_UX.md](../03_EXPERIENCE.md#05-responsive-mobile-and-pwa-ux)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-RWD-01 | Browser and OS support matrix | Last 2 versions; last 3; evergreen only | Last 2 major versions of Chrome, Edge, Firefox, Safari (macOS, iOS), Samsung Internet; iOS 16.4+ for push | Engineering and product | Build targets |
| OD-RWD-02 | Offline validity of downloaded lessons | 7, 14, 30 days | 30 days, subject to license | Product and legal | LRN, PWA |
| OD-RWD-03 | Whether application submission may be queued offline and auto-sent | Manual only; auto | Manual confirm after reconnect | Product owner | JOB, PWA |
| OD-RWD-04 | Encrypting local caches | Off; WebCrypto session-bound | WebCrypto, session-bound | Security officer | PWA |

## 03_EXPERIENCE/06_CONTENT_AND_MICROCOPY_GUIDE.md

Source: [03_EXPERIENCE/06_CONTENT_AND_MICROCOPY_GUIDE.md](../03_EXPERIENCE.md#06-content-and-microcopy-guide)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-CPY-01 | Jurisdictions the legal copy is drafted for | List | GDPR/UK GDPR, CCPA/CPRA, DPDP, NYC LL144 first | Counsel | Section 6 |
| OD-CPY-02 | "Resume" or "CV" default by locale | US resume; UK/EU/India CV | By locale setting | Content lead | Terminology |
| OD-CPY-03 | Minimum age and age gate pattern | 13, 16, 18 by region | 16 in EU, 13 US, hiring features 18 | Counsel | IDN onboarding |
| OD-CPY-04 | Institution local term overrides ("batch" for cohort) | Allow; disallow | Allow display override in institution workspaces | Product owner | INS |

## 03_EXPERIENCE/07_SCREEN_STATE_CHECKLIST.md

Source: [03_EXPERIENCE/07_SCREEN_STATE_CHECKLIST.md](../03_EXPERIENCE.md#07-screen-and-state-checklist)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SCR-01 | Draft expiry for applications | 30, 90, 180 days | 90 days with reminder | Product owner | JOB |
| OD-SCR-02 | Employer view of candidate contact details before an application advances | Always; after Screen; after candidate consent | After Screen stage, org setting | Product owner and privacy officer | ATS |
| OD-SCR-03 | Read receipts defaults for candidates and recruiters | Off for candidates, on for recruiters; off for both | Off for both, opt-in | Privacy officer | MSG |
| OD-SCR-04 | Reject message delay option | Immediate only; delay options | Immediate default, 24-hour delay optional | Product owner | ATS |
| OD-SCR-05 | Single-key shortcuts inside console drawers | Allowed; disallowed | Allowed, disableable | Security and accessibility lead | ADM |

## 04_ARCHITECTURE/01_SYSTEM_ARCHITECTURE.md

Source: [04_ARCHITECTURE/01_SYSTEM_ARCHITECTURE.md](../04_ARCHITECTURE.md#01--system-architecture)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-nn | An open architecture decision that needs stakeholder input (§23). | | | | |
| OD-ARC-01 | Ratify retiring ADR-015 (boot-hydrated Map read model, single writer) in favor of SQL reads everywhere? | Keep ADR-015; ratify DEC-ARC-002 | Ratify DEC-ARC-002 [DEC-REQ] | Product owner with architect | Multiple API replicas; enabling any `ephemeral` module in production |
| OD-ARC-02 | Which success and list envelope and pagination style? | As-built error envelope plus offset pages; SSOT `{success,data,meta}` cursor default 20; target `{items,page}` cursor default 25 with RFC 9457 errors | Target style with RFC 9457; transition period accepting both error shapes in the web client [DEC-REQ] (legacy OPEN-46) | Architect with product owner | Contract generation; all list routes |
| OD-ARC-03 | Session and identity authority and parameters | Self-issued cookie sessions (DEC-ARC-006/007); managed identity provider; ADR-T06 access plus refresh | Self-issued opaque session cookies; idle 60 min, absolute 30 days [PROP]; password hash upgrade to Argon2id behind the as-built PBKDF2 verifier [DEC-REQ] | Security officer (SAD) and product owner | IDN build; enterprise SSO |
| OD-ARC-04 | Server-state library in the web client | Keep fetch helper; TanStack Query; other | TanStack Query over `apiJson` [DEC-REQ]; requires a dependency change | Frontend lead with product owner | Web feature-module work at scale |
| OD-ARC-05 | Hosting platform and managed PostgreSQL vendor | As-built Oracle VM with Compose; managed container platform on a major cloud; Supabase-hosted PostgreSQL | Managed containers plus managed PostgreSQL with point-in-time recovery; vendor open [DEC-REQ] (legacy OPEN-14) | Product owner and finance | Production deployment |
| OD-ARC-06 | Home region and residency partitions | Single region; region plus EU partition; per-customer region | Single region with `data_region` readiness (DEC-ARC-024) [DEC-REQ] | Product owner with counsel | Enterprise and institution sales in regulated markets |
| OD-ARC-07 | Which module owns the skills taxonomy (no dedicated module code exists)? | PRF sub-module; EVD; MKT; new module code | MKT owns the taxonomy (its module spec claims it, ENT-MKT-01); because MKT is OS-expansion scope, the taxonomy sub-module must be built and released at R1 ahead of the rest of MKT, with SRC holding only a search projection (ENT-SRC-08) [DEC-REQ] | Product owner | PRF, EVD, JOB, LRN, ASM all reference skills |
| OD-ARC-08 | Realtime transport hosting and live interview media vendor | Own gateway; managed realtime service; for video: a WebRTC provider or external meeting links only | Own gateway for signals; WebRTC provider behind `VideoRoomPort` for INT with external-link fallback [DEC-REQ] | Architect and product owner | INT live interviews, MSG presence |
| OD-ARC-09 | Code runner: self-hosted sandbox or vendor | gVisor or Firecracker self-hosted; vendor API | Decide after a security review spike; until then no verified code scores [DEC-REQ] (legacy OPEN-27) | Security officer and product owner | ASM verified scores; EVD `challenge_pass` credentials |
| OD-ARC-10 | Numeric trigger values for scale steps S1–S7 | Defaults in §21 or measured baselines | Use §21 defaults until the first load baseline, then replace [DEC-REQ] | Architect | Capacity planning |
| OD-ARC-11 | When to introduce Redis | Day one; at trigger S4 | At trigger S4 [DEC-REQ] | Architect | Rate limiting at scale; realtime fan-out |
| OD-ARC-12 | Video transcode and playback vendor | Mux; Cloudflare Stream; cloud-native media services; self-hosted | Managed vendor behind `MediaProviderPort`, selected on cost per minute delivered and caption support [DEC-REQ] (SSOT OD-14) | Product owner and finance | LRN and STU uploaded video |
| OD-ARC-13 | Which model providers, under what data-processing terms, and is bring-your-own-key supported? | Named providers with zero-retention terms; BYO key per user; BYO key per organization | At least two providers behind the gateway, zero data retention and no training on inputs contractually required; BYO key per organization only [DEC-REQ] | Product owner, counsel, security officer | Any remote model execution |
| OD-ARC-14 | Deprecation windows and extraction team threshold | First-party 90 days vs SSOT 6 months; partner API window; `extraction.min_independent_teams` | First-party 90 days; partner 12 months; team threshold 3 [DEC-REQ] (legacy OPEN-B18) | Product owner | API lifecycle policy |
| OD-ARC-15 | What may an enterprise tenant see about its own employees' personal TalentSphere data? | Nothing beyond tenant-created records; employee-chosen fields via consent; full profile | Tenant-created records plus fields the employee shares through `enterprise.workforce_profile`; never external applications, job-seeking signals or external search presence [DEC-REQ] | Product owner with counsel | ENT build; enterprise SSO enforcement on workforce accounts |

## 04_ARCHITECTURE/02_DATA_MODEL.md

Source: [04_ARCHITECTURE/02_DATA_MODEL.md](../04_ARCHITECTURE.md#02--data-model)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-16 | Legal retention durations per retention class | Defaults in §2.2; counsel-set per jurisdiction | Use §2.2 defaults in non-production; counsel sets production values [DEC-REQ] (legacy OPEN-08) | Counsel with product owner | Production launch; sweep jobs |
| OD-ARC-17 | Erasure clocks and whether tombstoned or pseudonymized records satisfy erasure law | 7-day cooling-off plus 30-day completion; 30-day cancel window | 7-day cooling-off, 30-day completion, counterparty and financial retention as listed [DEC-REQ] (V61-07) | Counsel and privacy owner | SET erasure build |
| OD-ARC-18 | Person-owned rows reference `users.id` or `profiles.id` (SSOT §14.4 open) | Account id; profile id | Account id (`owner_account_id`) everywhere; `profiles` is 1:1 [DEC-REQ] | Architect | All person-owned tables |
| OD-ARC-19 | Retire or absorb the as-built intelligence experiment tables (§3.11) | Absorb into AIC, MKT, REP, EMP; archive and drop | Decide per table in `11_LEGACY_DISPOSITION` with a moving migration [DEC-REQ] | Product owner | Cleanup migrations |
| OD-ARC-20 | Credential format for issued credentials | Open Badges 3.0; W3C Verifiable Credentials 2.0; signed PDF only | Open Badges 3.0 (which uses the VC data model) plus PDF rendering [DEC-REQ] | Product owner with EVD owner | EVD issuance, INS certificates |

## 04_ARCHITECTURE/03_API_DESIGN.md

Source: [04_ARCHITECTURE/03_API_DESIGN.md](../04_ARCHITECTURE.md#03--api-design)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-21 | Do as-built route paths that differ from this catalog get renamed, aliased or kept? | Rename with deprecation; permanent aliases; keep as-built | Keep the as-built path where it already matches the style rules; otherwise add the target path and deprecate the old one under §8 [DEC-REQ] | Architect | Contract generation |
| OD-ARC-22 | Partner API scope at first release | Jobs and applications only; plus learning and credentials; full parity | Jobs, applications, interviews and webhooks first; learning and credentials with INS [DEC-REQ] | Product owner | PLT tier |
| OD-ARC-23 | Rate-limit numbers for RL-PARTNER and business quotas per plan | Defaults in §9; plan-specific | Defaults until load baseline; plan quotas from BIL [DEC-REQ] | Product owner and finance | Partner onboarding |

## 04_ARCHITECTURE/04_EVENTS_AND_ASYNC.md

Source: [04_ARCHITECTURE/04_EVENTS_AND_ASYNC.md](../04_ARCHITECTURE.md#04--events-and-asynchronous-processing)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-24 | Migration of `background_jobs.status` values (`failed`, `canceled`) to the target set (`retry_wait`, `cancelled`) | Rename in place; map at read time; new table | Additive migration with a mapping step: `failed` with attempts below max → `retry_wait`, otherwise `dead`; `canceled` → `cancelled` [DEC-REQ] | Architect with database lead | DEC-ARC-010 implementation |
| OD-ARC-25 | Which domain events are exposed to partners as webhook types | All; curated list; none at first | Curated list: job published or closed, application submitted, stage changed, offer accepted, interview scheduled, credential issued or revoked [DEC-REQ] | Product owner | PLT partner webhooks |

## 04_ARCHITECTURE/05_INTEGRATIONS_AND_ADAPTERS.md

Source: [04_ARCHITECTURE/05_INTEGRATIONS_AND_ADAPTERS.md](../04_ARCHITECTURE.md#05--integrations-and-adapters)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-26 | Background-check and identity-verification vendors and regions | Single global vendor; regional vendors; employer brings its own vendor account | Employer-brought vendor accounts through `BackgroundCheckPort` first, platform account later [DEC-REQ] (SSOT OD-27) | Product owner with counsel | BGV |
| OD-ARC-27 | Second email provider for failover | None; warm standby | None at launch; add after measured delivery incidents [DEC-REQ] (SSOT OD-10) | Product owner | NTF resilience |
| OD-ARC-28 | Unified HRIS and ATS API vendor versus direct adapters | Direct per vendor; unified-API vendor | Unified-API vendor for HRIS when ENT starts; direct adapters for the two most requested ATS [DEC-REQ] | Product owner | ENT, PLT imports |

## 04_ARCHITECTURE/06_AI_ARCHITECTURE.md

Source: [04_ARCHITECTURE/06_AI_ARCHITECTURE.md](../04_ARCHITECTURE.md#06--ai-architecture)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-29 | May TalentSphere ever train or fine-tune models on platform data? | Never; opt-in purpose-specific consent; aggregate-only | Never for personal data; reconsider only with opt-in consent and counsel review [DEC-REQ] | Product owner with counsel | Any model customization |
| OD-ARC-30 | Fairness thresholds and external bias audits for hiring-related AI (automated employment decision tool laws in some jurisdictions) | Internal thresholds only; independent audit before launch in regulated jurisdictions | Independent audit before enabling `aic.match.rank` or `ats.application.summary` for employers in jurisdictions that require it [DEC-REQ] | Counsel and product owner | Employer-facing AI |
| OD-ARC-31 | Free-user AI allowance and its cost policy | Zero-cost targets only; a funded allowance | Zero-cost targets only until finance approves a cost policy [DEC-REQ] (V61-09) | Finance and product owner | AIC tiers |
| OD-ARC-32 | Interview recording and AI notes | Not offered; opt-in per interview with all-party consent | Opt-in per interview, off by default, jurisdiction check [DEC-REQ] | Counsel | INT AI features |

## 04_ARCHITECTURE/07_SEARCH_MEDIA_REALTIME_ARCHITECTURE.md

Source: [04_ARCHITECTURE/07_SEARCH_MEDIA_REALTIME_ARCHITECTURE.md](../04_ARCHITECTURE.md#07--search-media-and-realtime-architecture)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-33 | Geo search implementation | Geohash prefix in plain PostgreSQL; PostGIS extension | Geohash prefix first; PostGIS if radius accuracy complaints or managed host supports it at no extra cost [DEC-REQ] | Architect | Job location radius search |
| OD-ARC-34 | Sponsored or promoted job slots | Not offered; labelled sponsored slot separate from ranking | Not offered; any sponsored slot needs a product decision because it brushes the ad-network non-goal (SSOT §4.2) [DEC-REQ] | Product owner | JOB monetization |
| OD-ARC-35 | DRM or download protection for course video | None (signed tokens only); DRM for institution content | Signed tokens only; DRM only on contract requirement [DEC-REQ] | Product owner | STU, INS premium content |

## 04_ARCHITECTURE/08_TECHNICAL_SPECIFICATION_INDEX.md

Source: [04_ARCHITECTURE/08_TECHNICAL_SPECIFICATION_INDEX.md](../04_ARCHITECTURE.md#08--technical-specification-index)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ARC-36 | Normalize event prefixes to module codes (C-01)? | Rename spec events; keep and map in the registry | Rename before any event is emitted in code, since nothing is built; until then keep a mapping [DEC-REQ] | Architect with module owners | AsyncAPI generation |
| OD-ARC-37 | Organization and tenant ownership split (C-03) | IDN tenant registry plus kind aggregates; EMP, INS, ENT each own a separate tenant table | IDN tenant registry plus kind aggregates [DEC-REQ] | Architect with EMP, INS, ENT owners | RLS generator; IDN and EMP build |

## 05_SECURITY_PRIVACY/01_SECURITY_ARCHITECTURE.md

Source: [05_SECURITY_PRIVACY/01_SECURITY_ARCHITECTURE.md](../05_SECURITY_PRIVACY.md#security-architecture)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SEC-nn | Security decision for stakeholders | OD-SEC-01..OD-SEC-16 (§25). OD-SEC-17 onward live in 03_COMPLIANCE_MAP.md | | | |
| OD-SEC-01 | Session constants in §8.1 (refresh idle and absolute, shared-device cap, privileged cap, step-up window) | A: values in §8.1; B: shorter (7/30 days) for stronger stolen-token bounds; C: longer for PWA convenience | A | Product owner + `SAD` | IDN session features, PWA offline sign-in |
| OD-SEC-02 | Password minimum length and server-side pepper | A: 12 chars, no pepper; B: 8 chars (NIST minimum) plus mandatory breached check; C: 12 chars plus KMS pepper | A | `SAD` | IDN sign-up |
| OD-SEC-03 | Which roles must use MFA | A: all tenant roles mandatory, personal roles optional (§7.1); B: tenant admins only; C: everyone | A | Product owner + `SAD` | Recruiter onboarding |
| OD-SEC-04 | Offer passwordless email sign-in for candidates | A: yes, candidates and students only; B: no | A | Product owner | IDN sign-in screens |
| OD-SEC-05 | Social sign-in providers | A: none at R0, add OIDC providers at R1; B: at R0; C: never | A | Product owner | IDN |
| OD-SEC-06 | Recovery hold length for MFA accounts without a factor | A: 72 h; B: 24 h [SRC: Yash 14 §2.1]; C: support-verified only | A | `SAD` | Account recovery |
| OD-SEC-07 | Keep a self-issued token service (current ADR-004) or adopt a managed identity provider | A: keep and harden to §8; B: managed IdP for authentication with platform authorization; C: hybrid (managed IdP for enterprise SSO only) | A until enterprise SSO (R5), then revisit | Product owner + `SAD` + architecture | All of IDN; SSO |
| OD-SEC-08 | Remove the API role's ability to bypass RLS | A: application role subject to RLS FORCE, a separate audited maintenance role for jobs that need cross-tenant scans; B: keep bypass, rely on application checks | A | Architecture + `SAD` | Data access layer |
| OD-SEC-09 | Mutual TLS for internal service traffic | A: private network plus service tokens; B: mTLS service mesh | A until more than one deployable service exists | Architecture | Deployment topology |
| OD-SEC-10 | Upload type allowlist, size limits and storage quotas per plan | A: §13.2 values; B: stricter evidence types (PDF and images only) | A | Product owner | EVD, LRN, STU, MSG uploads |
| OD-SEC-11 | Capture permissions for interviews and proctoring (SSOT §15.6 conflict) | A: capture-enabled routes served as separate documents with `camera=(self)`, `microphone=(self)`; B: enable for the whole app; C: delegate capture to an embedded provider origin only | A | Architecture + `SAD` | INT video interviews, ASM proctoring |
| OD-SEC-12 | Rate-limit values per class and per plan | A: §16.2 values, tuned after load baseline; B: plan-differentiated from launch | A | Product owner + SRE | Public API pricing, abuse controls |
| OD-SEC-13 | Require managed devices for staff console access | A: yes for `PAD`, `SAD`, `FIN`; B: all staff; C: no | B | `SAD` | Staff operations |
| OD-SEC-14 | Ratify vulnerability SLAs (SSOT §15.8 vs V61-26 alternatives) | A: SSOT §15.8; B: target hypotheses | A | `SAD` | Release gates |
| OD-SEC-15 | Bug bounty programme | A: private programme after general availability; B: public; C: disclosure policy only | A | `SAD` + product owner | n/a (post-GA) |
| OD-SEC-16 | Employer verification method before job publishing | A: verified email domain matching company website plus business registry check for paid plans; B: domain only; C: manual review for every new org | A | Product owner + TSF lead | JOB publishing, scam prevention |

## 05_SECURITY_PRIVACY/02_PRIVACY_AND_DATA_GOVERNANCE.md

Source: [05_SECURITY_PRIVACY/02_PRIVACY_AND_DATA_GOVERNANCE.md](../05_SECURITY_PRIVACY.md#privacy-and-data-governance)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-PRV-nn | Privacy decision | OD-PRV-01..OD-PRV-16 (§17) | | | |
| OD-PRV-01 | Collect fairness self-identification data, and under which Article 9(2) condition and US practice | A: voluntary self-identification with explicit consent, separate store; B: no collection, external audits only; C: per-employer collection as processor | A, counsel to confirm basis per market | Product owner + counsel | Bias monitoring (fairness doc §4), EEOC and LL144 audits |
| OD-PRV-02 | Erasure clocks (SSOT DOR-017) and backup retention | A: 7-day cancel, 30-day completion, 35-day backups; B: 30-day cancel then 30-day completion (60 total, needs counsel); C: no cancel window | A | Product owner + counsel | SET erasure flow |
| OD-PRV-03 | Accept the `subject_ref` and identity-map design for unlinkable history | A: accept; B: rewrite history rows on erasure (breaks hash chain) | A | Privacy lead + `SAD` + counsel | Audit, consent and evidence history design |
| OD-PRV-04 | Ratify retention defaults in §7 | A: §7 values; B: per-market tables | A, with per-market overrides where counsel requires | Counsel + product owner | Retention jobs |
| OD-PRV-05 | Employer retention for applications and recordings | A: employer-configurable within platform minimum and maximum; B: fixed platform value | A | Product owner + counsel | ATS, INT |
| OD-PRV-06 | Retention of assessment attempts and integrity media | A: §7 values; B: shorter media retention (7 days) | A | ASM owner + counsel | ASM |
| OD-PRV-07 | Basis for operational telemetry (consent or legitimate interest) | A: legitimate interest with allowlist; B: consent (synthetic-only client SLIs) | A | Counsel | Client SLIs in NFR doc |
| OD-PRV-08 | Scope of Global Privacy Control handling | A: opt-out of analytics and any sharing; B: sharing only | A | Product owner + counsel | ANL |
| OD-PRV-09 | AI provider terms required before enablement (no training, retention ceiling, region) | A: zero retention or ≤ 30 days, no training, region-bound; B: provider defaults | A | Privacy lead + AI governance | AIC enablement |
| OD-PRV-10 | Use of personal data to train or fine-tune any model | A: never; B: only with a dedicated consent scope and de-identification | A | Product owner + counsel | AIC roadmap |
| OD-PRV-11 | Minimum age per market and minors through institutions | A: §10 defaults; B: 18+ only, institutions excluded for minors | A | Counsel + product owner | IDN sign-up, INS |
| OD-PRV-12 | `min_cohort_k` for salary cells (BR-135 ≥ 5 vs default 10) | A: 10; B: 5 with additional noise; C: 20 for small markets | A | Product owner + counsel | MKT, EMP insights |
| OD-PRV-13 | Customer notice period for new subprocessors | A: 30 days; B: 14 days | A | Counsel | Enterprise contracts |
| OD-PRV-14 | Lawful basis for showing marketplace candidates to employers before an application (search presence) | A: consent (`search.discoverable`); B: legitimate interest with opt-out | A | Counsel | SRC recruiter search |
| OD-PRV-15 | Disclosure of anonymous reviewer identity on legal request | A: only on valid legal order, with notice to reviewer where lawful; B: never store identity | A | Counsel + TSF lead | EMP reviews |
| OD-PRV-16 | What happens to employer copies of applications when a candidate erases | A: employer keeps as controller under its retention, candidate told; B: platform deletes on candidate erasure | A | Counsel | ATS, SET erasure receipt |

## 05_SECURITY_PRIVACY/03_COMPLIANCE_MAP.md

Source: [05_SECURITY_PRIVACY/03_COMPLIANCE_MAP.md](../05_SECURITY_PRIVACY.md#compliance-map)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SEC-17 | Launch markets and the order of expansion | A: design for EU, UK, US, India, launch in a subset; B: one market only | A | Product owner + counsel | Every regime determination |
| OD-SEC-18 | Controller and processor roles for ATS, INS and ENT processing (privacy doc §1) | A: processor for tenant workflows, controller for marketplace and profiles; B: joint controller for marketplace-originated applications | A | Counsel | Data processing agreements, rights routing |
| OD-SEC-19 | EU AI Act role and scope: which features are high-risk AI systems, whether TalentSphere is provider, and whether high-risk features launch in the EU before conformity work completes | A: treat matching, ranking, screening, proctoring and learning-outcome evaluation as high-risk and withhold them in the EU until conformity is done; B: launch descriptive-only features in the EU; C: launch all with deployer instructions | A | Counsel + product owner + AI governance | AIC, SRC, ATS, ASM, LRN in EU |
| OD-SEC-20 | Whether any ranking or matching feature is an automated employment decision tool under NYC LL 144 and similar rules, and who commissions the bias audit | A: assume yes; platform provides audit data packs and commissions a platform-level audit employers can rely on where permitted; B: employers responsible entirely | A | Counsel | AIC and ATS in covered locations |
| OD-SEC-21 | Background checks: partner consumer reporting agency, which checks, when in the process | A: partner-run, post-offer only, platform orchestrates notices; B: not offered | B until a partner is selected (BGV brushes the "not generic HR" non-goal) | Product owner + counsel | BGV module |
| OD-SEC-22 | Minimum age per market and whether any under-13 path exists | A: no under-13 accounts anywhere; B: institution-only under-13 with school consent | A | Counsel | IDN, INS |
| OD-SEC-23 | Appointment of a DPO, EU and UK representatives, India grievance officer | A: appoint when entering the market; B: before launch | B | Counsel + product owner | GDPR, DPDP readiness |
| OD-SEC-24 | Primary hosting region and EU partition timing | A: single primary region plus approved transfer mechanisms, EU partition later [SRC: SSOT §15.9.3]; B: EU region from launch | A | Product owner + architecture + counsel | Infrastructure, AI routing |
| OD-SEC-25 | Assurance programme: SOC 2 and ISO 27001 timing | A: SOC 2 Type I before first enterprise contract, Type II after one observation period; ISO later; B: ISO first | A | Product owner + `SAD` | Enterprise sales |
| OD-SEC-26 | DSA classification (hosting service or online platform) and EU P2B obligations | A: online platform obligations for public content surfaces; B: hosting service only | A | Counsel | TSF, NET, EMP reviews |
| OD-SEC-27 | FERPA "school official" contract model for INS customers | A: standard institution data agreement; B: per-institution negotiation | A | Counsel | INS onboarding |
| OD-SEC-28 | E-signature approach for offers and contracts | A: built-in simple electronic signature with audit; B: integrate an e-signature provider | A for gig and mentoring terms, B for offer letters if employers require | Product owner | ATS offers, GIG contracts |
| OD-SEC-29 | Enforce pay transparency at publishing time or warn only | A: block publish in covered locations; B: warn | A | Product owner + counsel | JOB publishing |
| OD-SEC-30 | Publish an accessibility statement and Accessibility Conformance Report at launch | A: yes, at launch; B: on buyer request only | A | Product owner | Public sector and education sales |
| OD-SEC-31 | DPDP readiness: consent manager integration and Significant Data Fiduciary preparation | A: build consent ledger compatible with consent managers, prepare SDF artifacts if volumes approach designation; B: defer | A | Counsel | India launch |
| OD-SEC-32 | PCI scope confirmation and sanctions screening approach | A: provider-hosted payments only, self-assessment, provider screening; B: embedded card fields | A | `FIN` + counsel | BIL |

## 05_SECURITY_PRIVACY/04_FAIRNESS_AND_AI_GOVERNANCE.md

Source: [05_SECURITY_PRIVACY/04_FAIRNESS_AND_AI_GOVERNANCE.md](../05_SECURITY_PRIVACY.md#fairness-and-ai-governance)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-AIG-nn | Decision | OD-AIG-01..OD-AIG-10 (§11) | | | |
| OD-AIG-01 | Scope of confidence-based auto-apply (SSOT §15.10.5 ≥ 0.85) | A: only formatting and the user's own drafts; B: also tagging and categorization of the user's own content; C: none | A | Product owner + AI governance | AIC suggestions |
| OD-AIG-02 | Whether camera or screen proctoring is offered at all | A: recorded for human review only, no biometric analysis, opt-in alternative (test center or live proctor); B: not offered | B until a DPIA and EU AI Act review are complete | Product owner + counsel | ASM proctored assessments |
| OD-AIG-03 | Offer anonymized first-stage review mode | A: optional per job; B: default on; C: not offered | A | Product owner | ATS review screens |
| OD-AIG-04 | Use inferred demographics for monitoring when self-identification is sparse | A: never; B: only for aggregate audits with counsel approval and no individual storage | A | Counsel + AI governance | Bias monitoring coverage |
| OD-AIG-05 | Ratify thresholds in §4.3 | A: §4.3 values; B: stricter (0.9 impact ratio) | A | AI governance + counsel | Release gates for HIGH systems |
| OD-AIG-06 | Allow bulk actions on deterministic filters (not AI order) | A: yes, filter visible and saved with the action; B: no bulk rejection at all | A | Product owner | ATS bulk actions |
| OD-AIG-07 | Whether candidate-level predictive features are ever admitted (SSOT Part I §E) | A: excluded; B: admitted only after separate governance review | A | Product owner + counsel | AIC roadmap |
| OD-AIG-08 | Who acts as EU AI Act provider for tenant-configured models | A: TalentSphere provider for platform models; tenants may not bring custom scoring models; B: allow customer models with tenant as provider | A | Counsel | Enterprise AI customization |
| OD-AIG-09 | Independent bias audit commissioning and frequency | A: yearly platform-level audit; B: per-employer audits only | A | Counsel + product owner | REG-06 readiness |
| OD-AIG-10 | Sources allowed for career assistant answers on legal, immigration or compensation questions | A: link to authoritative sources, no individualized legal advice; B: refuse the topic | A | Product owner + counsel | AIS-14 |

## 06_QUALITY_AND_PERFORMANCE/01_NON_FUNCTIONAL_REQUIREMENTS.md

Source: [06_QUALITY_AND_PERFORMANCE/01_NON_FUNCTIONAL_REQUIREMENTS.md](../06_QUALITY_AND_PERFORMANCE.md#non-functional-requirements)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-NFR | 01..14 | | | | |
| OD-NFR-01 | Precedence between SSOT §20.11 hot-path values and per-feature criteria (list, search, dashboard latency) | A: tighter value is the target, looser is the alert threshold; B: feature criteria win; C: §20.11 wins | A | Product owner + SRE lead | Latency SLOs, feature acceptance |
| OD-NFR-02 | Device lab list for RMP-2 and oldest supported OS versions | A: one low-tier Android and oldest iPhone receiving security updates; B: broader matrix | A | Engineering lead | NFR-COMPAT-002 |
| OD-NFR-03 | Percentile and source of record for web vitals, and per-route budgets that exceed global targets | A: synthetic p75 on RMP-1 of record, global targets for non-heavy routes (§4.1); B: field p75 of record | A | Product owner + frontend lead | NFR-PERF-011..014, 024 |
| OD-NFR-04 | JavaScript budget per route (200 KB rule vs per-route 250–400 KB) | A: §4.2 split between first render and lazy allowance; B: SSOT §20.9 values | A | Frontend lead | CI size gate |
| OD-NFR-05 | Launch and growth forecast per role and target corpus sizes (§6 answers) | n/a — inputs required | Load test at assumed scenarios until forecasts exist, labelled as scenarios | Product owner + finance | NFR-SCL-002, 003, 009, 011; capacity plan |
| OD-NFR-06 | Tenant fairness cap under contention | A: 25%; B: plan-based shares | A | SRE lead + product owner | NFR-SCL-006 |
| OD-NFR-07 | On-call model and dead-letter review cadence | A: business-hours review with paging for P0/P1; B: 24×7 rotation | A until enterprise contracts require 24×7 | Product owner | NFR-REL-006, alert routing |
| OD-NFR-08 | Availability targets per surface | A: 99.9% core, 99.5% secondary (§3.4); B: 99.95% core with multi-zone | A | Product owner + SRE lead | NFR-AVL-001..008 |
| OD-NFR-09 | WCAG 2.2 forward-target list (SSOT §21.5 conflict) | A: all A and AA criteria in the gate, only 2.4.13 as target; B: keep SSOT list as targets | A | Product owner + design lead | NFR-A11Y-004, 006, 007, 010, 018 |
| OD-NFR-10 | Launch locales | A: English only at launch with full internationalization readiness; B: English plus market languages per OD-SEC-17 | A | Product owner | NFR-I18N-002 |
| OD-NFR-11 | Database and storage RPO/RTO (SSOT ≤ 15 min / ≤ 2 h vs target ≤ 5 min / ≤ 1 h; Auth row conflict) | A: one database RPO ≤ 5 min, RTO ≤ 1 h; B: SSOT values | B until HA and WAL archiving are measured, then A | SRE lead + product owner | NFR-DR-001..004 |
| OD-NFR-12 | Region-loss DR scope | A: single region with cross-region backups (restore in new region, RTO hours); B: warm standby region | A | Product owner + finance | NFR-DR-005 |
| OD-NFR-13 | Customer-facing SLA | A: none at launch; B: enterprise SLA below internal SLO | A | Product owner | Enterprise contracts |
| OD-NFR-14 | Progressive rollout mechanism and automatic rollback thresholds (SSOT §22.3: p95 +20% or 5xx > 0.1%) | A: feature-flag cohorts with those thresholds; B: traffic splitting between deployments (needs multi-instance and expand/contract migrations) | A | SRE lead | Release process |

## 06_QUALITY_AND_PERFORMANCE/02_QA_AND_TEST_STRATEGY.md

Source: [06_QUALITY_AND_PERFORMANCE/02_QA_AND_TEST_STRATEGY.md](../06_QUALITY_AND_PERFORMANCE.md#qa-and-test-strategy)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-QA-01 | Pyramid ratio as monitored shape or enforced gate | monitor only / enforce | monitor only | QA lead, engineering lead | metric design |
| OD-QA-02 | Coverage floors | none / per package | 90 percent branch for domain; reported elsewhere | engineering lead | G1 |
| OD-QA-03 | Browser and device matrix | Chromium only / plus Firefox, WebKit, mobile | Chromium merge; others nightly | product owner, QA lead | E2E setup |
| OD-QA-04 | Accessibility conformance target | WCAG 2.1 AA / 2.2 AA | WCAG 2.2 AA | product owner, legal | a11y gates |
| OD-QA-05 | Launch locale set | English only / multiple | English first, i18n-ready | product owner | localization tests |
| OD-QA-06 | Defect SLAs and stale-report window | as proposed / custom | section 7.4 | QA lead, engineering lead | triage process |
| OD-QA-07 | UAT cohort composition and exit threshold | internal / external beta | internal plus consented beta, all complete core loop | product owner | UAT |
| OD-QA-08 | Performance budgets and expected peak load | section 14 / custom | section 14, peak set from stakeholder volumes | product owner, SRE | perf gates |
| OD-QA-09 | AI fairness tolerance and statistical test | as proposed / custom | agreed significance, parity within tolerance | AI lead, legal | G8 |
| OD-QA-10 | Flake thresholds and quarantine duration | as proposed / custom | one release cycle quarantine; threshold set after baseline | QA lead | flaky policy |
| OD-QA-11 | Targets for quality metrics | after baseline | propose after first release cycle | engineering lead | dashboards |

## 06_QUALITY_AND_PERFORMANCE/03_ENGINEERING_STANDARDS.md

Source: [06_QUALITY_AND_PERFORMANCE/03_ENGINEERING_STANDARDS.md](../06_QUALITY_AND_PERFORMANCE.md#engineering-standards)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-ENG-01 | Function size and complexity thresholds | advisory / lint-enforced | advisory, lint warning | engineering lead | lint config |
| OD-ENG-02 | Idempotency key retention window | hours / days | days, set by longest client retry horizon | architecture owner | API standard |
| OD-ENG-03 | Migration lock and statement timeouts | strict / lenient | strict lock timeout, per-migration override with note | DB owner | migration tooling |
| OD-ENG-04 | PR size guideline and minimum reviewer count | as proposed / custom | under 400 lines; one non-author reviewer plus CODEOWNER | engineering lead | branch protection |
| OD-ENG-05 | Signed commits required | yes / no | no initially | security officer | branch protection |
| OD-ENG-06 | License allow-list | permissive only / case by case | permissive only | legal, engineering lead | license check |
| OD-ENG-07 | Vulnerability response targets | as proposed / custom | section 9.2 | security officer | dependency gate |
| OD-ENG-08 | Default outbound timeouts per adapter class | tune after baseline | set from measured provider p99 | architecture owner | adapters |
| OD-ENG-09 | Split `server.ts` into module folders and timing | now / when first module outgrows it | defer until needed; requires approval | architecture owner | module layout |

## 07_DEVOPS_AND_OPERATIONS/01_INFRASTRUCTURE_AND_DEPLOYMENT.md

Source: [07_DEVOPS_AND_OPERATIONS/01_INFRASTRUCTURE_AND_DEPLOYMENT.md](../07_DEVOPS_AND_OPERATIONS.md#infrastructure-and-deployment)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-OPS-01 | Cloud and vendor selection per component class | single cloud / multi-vendor managed | managed Postgres, managed container platform, S3-compatible storage, one observability vendor | architecture owner, finance | all infrastructure |
| OD-OPS-02 | Staging scale ratio to production | 10 percent / 50 percent / full | enough to run perf tests proportionally | SRE, finance | G4 |
| OD-OPS-03 | Dedicated search engine vs Postgres full-text | Postgres first / dedicated | Postgres first, ADR on measured need | architecture owner | SRC module |
| OD-OPS-04 | Observability retention periods | per data class | logs short, metrics longer, audit per security policy | SRE, security officer | observability cost |
| OD-OPS-05 | Pipeline duration budget | as measured | set after first baseline | engineering lead | CI design |
| OD-OPS-06 | Dedicated single-tenant deployments for enterprise | not offered / offered | not offered initially | product owner | EMP, ENT modules |
| OD-OPS-07 | Change-freeze calendar | cadence rules | freeze around declared high-traffic periods, defined by cadence name | product owner, SRE | release planning |
| OD-OPS-08 | Auto-rollback thresholds | tune after baseline | relative to baseline error and latency | SRE | G7 |
| OD-OPS-09 | SLO targets and error budget policy | after baseline | per section 14 parameters | product owner, SRE | alerting |
| OD-OPS-10 | Capacity input values | stakeholder estimates | relative multiples until supplied | product owner | capacity plan |
| OD-OPS-11 | RPO and RTO per tier | tiers as proposed / custom | section 16.1 | product owner, SRE, legal | backup design |
| OD-OPS-12 | Backup retention and immutability window | per regulation | set with privacy lead | security officer, legal | backup cost |
| OD-OPS-13 | Multi-region strategy | A / B / C | A | architecture owner, product owner | infrastructure |
| OD-OPS-14 | Data residency model | global / regional / tenant-pinned | global initially, residency-aware design | legal, privacy lead | database topology |
| OD-OPS-15 | Cost budgets per environment | stakeholder | supplied by finance | finance | cost alerts |

## 07_DEVOPS_AND_OPERATIONS/02_OPERATIONS_AND_SUPPORT.md

Source: [07_DEVOPS_AND_OPERATIONS/02_OPERATIONS_AND_SUPPORT.md](../07_DEVOPS_AND_OPERATIONS.md#operations-and-support)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-SUP-01 | On-call rotation structure and sizing | follow-the-sun / single region / best-effort | primary plus secondary, size set by actual team | engineering lead, HR | on-call launch |
| OD-SUP-02 | Named privacy lead and security officer roles | assign internal / external | internal named roles | leadership | incident and privacy workflows |
| OD-SUP-03 | Acknowledgment, update and resolution targets per severity | as section 6 qualitative / numeric | Sev 1 ack 5 minutes, first update within 30 minutes, then every 30; Sev 2 ack 15 minutes, update every 60 | engineering lead, product owner | incident process, status page |
| OD-SUP-04 | Breach notification and data-subject-request deadlines | jurisdiction-specific | follow the strictest applicable legal timeframe, confirmed by legal | legal, privacy lead | RB-SEC-04, RB-PRV-\* |
| OD-SUP-05 | Maintenance notice lead time | hours / days | days for user-impacting maintenance | product owner | status policy |
| OD-SUP-06 | Support channels, hours and per-plan SLAs | email only / plus chat and phone | email and in-app first; chat for paid plans | product owner, finance | support design |
| OD-SUP-07 | Refund and credit approval thresholds | by amount | agent up to a low threshold, `FIN` above | finance | billing workflow |
| OD-SUP-08 | Release cadence and freeze criteria | continuous / scheduled | continuous for low risk, scheduled for high risk, freeze by declared conditions | product owner, SRE | release plan |
| OD-SUP-09 | Vendor security attestations required | none / specific reports | evidence of recognized security attestation or equivalent questionnaire | security officer, legal | vendor onboarding |
| OD-SUP-10 | Targets for operations metrics | after baseline | propose after two quarterly cycles | engineering lead | dashboards |
| OD-SUP-11 | In-house support vs outsourced tier 1 | in-house / outsourced | in-house initially | product owner | staffing |

## 07_DEVOPS_AND_OPERATIONS/03_MAINTENANCE_AND_SUSTAINABILITY.md

Source: [07_DEVOPS_AND_OPERATIONS/03_MAINTENANCE_AND_SUSTAINABILITY.md](../07_DEVOPS_AND_OPERATIONS.md#maintenance-and-sustainability)

| ID | Question | Options | Default proposal | Decider | Blocks |
| --- | --- | --- | --- | --- | --- |
| OD-MNT-01 | Reserved maintenance capacity share | fixed share / per-cycle negotiation | fixed minority share, reviewed quarterly | engineering lead, product owner | planning |
| OD-MNT-02 | Allowed dependency lag | one major / two majors / n.a. | one major behind latest supported | tech lead | health review |
| OD-MNT-03 | Debt ceiling thresholds | numeric after baseline | set after first quarterly review | engineering lead | debt policy |
| OD-MNT-04 | Deprecation notice periods | per class | section 7.3 defaults, contract terms override | product owner, legal | deprecation process |
| OD-MNT-05 | Bus-factor target | two / three for critical | two for all, three for security and database | engineering lead | continuity plan |
| OD-MNT-06 | EOL start threshold | multiplier | 1.5 x lead time | tech lead | horizon register |
| OD-MNT-07 | Maintain a platform wind-down template | yes / no | yes, annual review | leadership | EOL planning |
| OD-MNT-08 | Targets for sustainability metrics | after baseline | propose after two quarterly cycles | engineering lead | dashboards |
| OD-MNT-09 | Dependency update automation and its configuration location | tool choice | automated PR batches; config as an owner-approved build file | repository owner | upgrade flow |
