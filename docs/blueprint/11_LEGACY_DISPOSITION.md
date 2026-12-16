# Blueprint 11: legacy disposition

> **Status.** Intent, not ratified. Nothing here claims anything is built; what is built is in `docs/ARCHITECTURE.md` and `docs/mindmap/`. Decision `DEC-001`: this blueprint does not supersede `docs/SSOT.md` until `OD-PRD-31` defines ratification.
>
> **What this file holds.** How older documents relate to this blueprint. The 2026-11-25 consolidation carried out the moves recorded in `docs/archive/REMOVED_FILES.md`.
>

> **Update 2026-11-25.** The plan below was written before the consolidation and says nothing was deleted. The consolidation then happened, with the owner's approval, in a narrower form than the full gated procedure in section 5: legacy files were **merged and moved, not discarded**. `PRODUCT_BLUEPRINT/` is now `docs/blueprint/`, `Yash_Final_Project_Document/` is `docs/archive/target-blueprint/`, `BRAIN/` is `docs/history/`, and `SSOT.md`, `ARCHITECTURE.md`, the registries and every file that tests, CI or the mind map generator read stayed at their paths. Only `graphify-out/`, the empty `TalentSphere/` vault and one byte-identical duplicate were deleted. `SSOT.md` is still the source of intent; ratification (`OD-PRD-31`) has not happened. Paths below are the paths before the move: see [`REMOVED_FILES.md`](../archive/REMOVED_FILES.md) for each one's new location.

> **Merged on 2026-11-25** from the files listed below; each one is a section under its original title. Nothing was removed; the originals are in git history at commit `08387ec`.

| Section | Former file |
| --- | --- |
| Legacy Documentation Disposition Plan | `PRODUCT_BLUEPRINT/11_LEGACY_DISPOSITION/DISPOSITION_PLAN.md` |
| Legacy Feature Coverage (F-01 to F-173) | `PRODUCT_BLUEPRINT/11_LEGACY_DISPOSITION/LEGACY_FEATURE_COVERAGE.md` |

## Legacy Documentation Disposition Plan

_Former file: `PRODUCT_BLUEPRINT/11_LEGACY_DISPOSITION/DISPOSITION_PLAN.md`._

How the pre-existing documentation relates to this blueprint, what is kept, what is superseded, and the gated procedure for deleting what is no longer needed.

### 1. Position in this change

The owner asked that old documents be used where required and **deleted once their need is complete**. This change does **not** delete anything, for four reasons that can each be checked:

1. **Ratification is not done.** `DEC-001` records that the blueprint does not supersede `docs/SSOT.md` until `OD-PRD-31` defines ratification. Deleting the document the blueprint has not yet replaced would leave the project without an accepted source.
2. **Automated checks read legacy files.** `tests/unit/pricing-consistency.test.ts` reads `docs/PRICING.md`; `tests/security/route-authz-sweep.test.ts` reads `docs/system-model/06-route-authorization.md`. Deleting those files fails the test suite.
3. **Repository rules point at them.** `CLAUDE.md`, `AGENTS.md`, `README.md`, `ARCHITECTURE.md`, source comments in `packages/contracts`, `packages/domain` and `packages/ui`, SQL migration comments, `.prettierignore` and the CI workflow header reference `SSOT.md` or `docs/`.
4. **Some legacy files are the only record of what is built.** The blueprint describes the intended product; `ARCHITECTURE.md` and `docs/reports/` record the as-built state and dated evidence. They are not superseded by it.

So deletion is specified as a gated procedure (section 5), not performed here. Everything stays recoverable from git history either way.

### 2. Disposition classes

| Class | Meaning |
| --- | --- |
| **Keep** | Required by code, tests, CI or repository rules, or records as-built truth. Stays. |
| **Superseded after ratification** | Content has a counterpart in the blueprint. Candidate for deletion once section 5 passes. |
| **Archive then delete** | Historical working material with no ongoing function. Candidate after section 5. |
| **Out of scope** | Not project documentation (personal notes, tool output). Owner decides. |

### 3. Root and `docs/` files

| Legacy file or folder | Class | Blueprint counterpart | Reason |
| --- | --- | --- | --- |
| `SSOT.md` | Superseded after ratification | Whole blueprint; scope in `01_PRODUCT`, features in `02_MODULES`, registers in `09_REGISTERS` | Founder intent of record until `OD-PRD-31`. Referenced by `CLAUDE.md`, `AGENTS.md`, source comments, migrations. |
| `ARCHITECTURE.md` | Keep | `04_ARCHITECTURE` is the target; this is the as-built record | Governs what exists. |
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `RETICLE.md` | Keep | n/a | Agent and tooling rules. |
| `README.md` | Keep (update to link the blueprint after ratification) | n/a | Setup entry point. |
| `REPOSITORY_AUDIT_AND_GITHUB_ISSUE_REPORT.md`, `docs/reports/*` | Keep | n/a | Dated evidence of what happened; feeds status, not intent. |
| `BRAIN/` | Keep | n/a | Project memory and execution history. |
| `docs/INDEX.md` | Keep, add a pointer to the blueprint | `00_START_HERE/README.md` | Index of the legacy set. |
| `docs/PRICING.md` | Keep | `BIL` (parameters only) | Read by a test; prices are `OD-BIL-01`. |
| `docs/system-model/06-route-authorization.md` | Keep | `04_ARCHITECTURE/03_API_DESIGN.md` | Read by a test. |
| `docs/system-model/*` (other) | Superseded after ratification | `04_ARCHITECTURE`, `09_REGISTERS` | Source inventory and flows; as-built coverage notes should move to `ARCHITECTURE.md` first. |
| `docs/product/PRD.md` | Superseded after ratification | `01_PRODUCT` | |
| `docs/registries/FEATURE_REGISTRY.md` | Superseded after ratification | `09_REGISTERS/FEATURE_REGISTER.md` plus [`LEGACY_FEATURE_COVERAGE.md`](#legacy-feature-coverage-f-01-to-f-173) | Legacy ids `F-01…F-173` are cited in the blueprint `Source` fields; keep a mapping file after deletion. |
| `docs/registries/BUSINESS_RULE_REGISTRY.md`, `WORKFLOWS_AND_BUSINESS_RULES.md` | Superseded after ratification | `09_REGISTERS/BUSINESS_RULE_REGISTER.md`, `STATE_MACHINE_REGISTER.md` | Legacy `BR-001…248` ids are cited as sources; many were re-derived because the registry lacked text (for example `BR-263…268`). |
| `docs/experience/*` | Superseded after ratification | `03_EXPERIENCE`, `01_PRODUCT/05_USER_JOURNEYS.md` | |
| `docs/engineering/TARGET_ARCHITECTURE.md`, `TARGET_ARCHITECTURE.md`, `adr/*` | Superseded after ratification | `04_ARCHITECTURE`, `06_QUALITY_AND_PERFORMANCE` | ADR-015 and ADR-016 record decisions about built behavior; move them into `ARCHITECTURE.md` before deleting. |
| `docs/engineering/DATABASE.md`, `API_CONTRACTS.md`, `CODE_STYLE.md`, `PROJECT_MAINTENANCE.md`, `HOSTED_SUPABASE_MIGRATION_GATE.md` | Keep | n/a | Describe built behavior and gates; `CLAUDE.md` points at `CODE_STYLE.md`. |
| `docs/quality/*` | Superseded after ratification | `05_SECURITY_PRIVACY`, `06_QUALITY_AND_PERFORMANCE`, `07_DEVOPS_AND_OPERATIONS` | `ci.yml` header cites `docs/quality/TESTING.md`; update the comment first (a build file: owner approval). |
| `docs/governance/*` | Superseded after ratification | `01_PRODUCT/08_STAKEHOLDER_DECISIONS_NEEDED.md`, `09_REGISTERS` | Open conflicts move to the open decisions register. |
| `docs/history/PROJECT_HISTORY.md` | Out of scope | n/a | Agent plans. |
| `TalentSphere/` (notes vault) | Out of scope | n/a | Personal vault, excluded by `.prettierignore`. |
| `graphify-out/`, `.omc/` | Out of scope | n/a | Tool output. |

### 4. `Yash_Final_Project_Document/`

This 31-folder blueprint (about 15 MB) is the largest input. Its content was mined for the module specs and cited as `[SRC: Yash …]`. Disposition: **Superseded after ratification**, with the mapping below, except where noted.

| Legacy folder | Blueprint counterpart | Note |
| --- | --- | --- |
| `00_CONTROL_CENTRE` | `00_START_HERE`, `09_REGISTERS` | Control files describe the legacy set itself; drop after ratification. |
| `01_EXECUTIVE_AND_STRATEGY` | `01_PRODUCT/01` | |
| `02_STAKEHOLDERS_AND_USERS` | `01_PRODUCT/03`, `04` | |
| `03_BUSINESS_DOMAINS`, `04_PRODUCT_CAPABILITIES` | `01_PRODUCT/02`, `02_MODULES` | |
| `05_FEATURE_SPECIFICATIONS` | `02_MODULES` | Feature-level detail re-expressed in the new template. |
| `06_BUSINESS_PROCESSES` | `01_PRODUCT/05`, module sections 6 (state machines) | |
| `07_UI_UX_AND_DESIGN_SYSTEM` | `03_EXPERIENCE` | |
| `08_PWA_AND_MOBILE` | `02_MODULES/PWA_*`, `03_EXPERIENCE/05` | |
| `09_MODULE_FEDERATION`, `10_FRONTEND_ARCHITECTURE`, `11_BACKEND_ARCHITECTURE` | `04_ARCHITECTURE/01` | Module federation is not adopted by the blueprint (modular monolith); the decision and its alternatives are in `DEC-ARC-*`. |
| `12_DATA_AND_DATABASE` | `04_ARCHITECTURE/02` | |
| `13_API_EVENTS_AND_INTEGRATIONS` | `04_ARCHITECTURE/03` to `05`, `02_MODULES/PLT_*` | |
| `14_SECURITY_PRIVACY_COMPLIANCE` | `05_SECURITY_PRIVACY` | |
| `15_RELIABILITY_AND_PERFORMANCE` | `06_QUALITY_AND_PERFORMANCE/01` | |
| `16_QA_AND_TESTING` | `06_QUALITY_AND_PERFORMANCE/02` | |
| `17_DEVOPS_AND_INFRASTRUCTURE`, `18_OPERATIONS_AND_SUPPORT` | `07_DEVOPS_AND_OPERATIONS` | |
| `19_BUSINESS_AND_COMMERCIAL_OPERATIONS`, `21_COST_AND_FINOPS` | `02_MODULES/BIL_*`, `07_DEVOPS_AND_OPERATIONS/03` | |
| `20_ANALYTICS_AND_MEASUREMENT` | `02_MODULES/ANL_*` | |
| `22_IMPLEMENTATION_ROADMAP`, `23_MIGRATION_AND_EVOLUTION` | `08_ROADMAP` | |
| `24_RISKS_AND_DECISIONS` | `09_REGISTERS/RISK_REGISTER.md`, `OPEN_DECISIONS_REGISTER.md`, `DECISION_REGISTER.md` | |
| `25_DIAGRAM_LIBRARY` | `10_MINDMAPS`, Mermaid diagrams in each file | |
| `26_RESEARCH_AND_REFERENCES` | `02_MODULES` source traces | |
| `27_INDEPENDENT_REVIEWS` | `09_REGISTERS/INTEGRITY_REPORT.md` | Reviews are history; archive. |
| `28_TRACEABILITY_AND_COVERAGE` (2.5 MB) | [`LEGACY_FEATURE_COVERAGE.md`](#legacy-feature-coverage-f-01-to-f-173), `09_REGISTERS` | Archive then delete after the coverage matrix is accepted. |
| `29_DEVELOPER_IMPLEMENTATION_GUIDE` | `04_ARCHITECTURE/08_TECHNICAL_SPECIFICATION_INDEX.md` | |
| `30_PRIOR_IMPLEMENTATION_REFERENCE` | none | Describes a prior implementation; keep until the owner confirms it has no remaining use (`OD-PRD-30`). |
| `31_LEGACY_ARCHIVE` (1.8 MB) | none | Already an archive; archive then delete. |
| `99_FINAL_MASTER_BLUEPRINT` | `00_START_HERE/README.md` | |

### 5. Gated deletion procedure

Run only after the owner closes `OD-PRD-30` and `OD-PRD-31`. Each step is a precondition for the next.

1. **Ratify** the blueprint baseline (`OD-PRD-31`) and record a `DEC-` entry naming which legacy classes may be deleted.
2. **Verify coverage:** [`LEGACY_FEATURE_COVERAGE.md`](#legacy-feature-coverage-f-01-to-f-173) has no row without a disposition; the [integrity report](09_REGISTERS/OTHER_REGISTERS.md#integrity_reportmd) has no unexplained dangling reference to legacy ids; the owner has reviewed every `[DEC-REQ]` conflict that cites a legacy value.
3. **Move as-built facts** that exist only in a doomed file into `ARCHITECTURE.md` or `docs/reports/` (for example ADR-015 and ADR-016).
4. **Fix references.** Update `README.md`, `docs/INDEX.md` and documentation comments. Comments in source, migrations, `ci.yml` and `.prettierignore` are in or near protected build files: needs explicit owner approval per `AGENTS.md`; until then keep stub files at the old paths that point to the blueprint.
5. **Run the checks** that read documentation (`pnpm test`) and the link check; they must pass before and after.
6. **Delete in one reviewed change** limited to the classes named in step 1; keep the mapping files in this folder so legacy ids stay explainable.
7. **Tag** the last commit containing the legacy set so it can be restored from history.

### 6. What is not proposed

No change is proposed to application code, configuration, migrations, dependencies or infrastructure. The blueprint references them only as inputs.

## Legacy Feature Coverage (F-01 to F-173)

_Former file: `PRODUCT_BLUEPRINT/11_LEGACY_DISPOSITION/LEGACY_FEATURE_COVERAGE.md`._

> Status: intended-product traceability. Nothing here is a claim that anything is built. This file proves that the blueprint in `PRODUCT_BLUEPRINT/` accounts for every feature of the legacy registry `docs/registries/FEATURE_REGISTRY.md` (F-01 to F-173; detail in `SSOT.md` §7 and §9 and `docs/archive/target-blueprint/05_FEATURE_SPECIFICATIONS.md`). Legacy status columns are ignored on purpose; see `../00_START_HERE/CONVENTIONS.md` §1.

### 1. Method

1. Every legacy feature was checked against the `Source` lines and headings of all feature specifications in `../02_MODULES/` and against the module trace sections (module section 15).
2. A feature is marked Covered when one or more `FR-` ids specify it directly. It is marked Merged when its scope is absorbed into broader features and the legacy name has no separate feature. It is marked Deprecated-dropped when the registry itself marks it DEPRECATED or NOT RECOMMENDED. It is marked Gap-closed when no feature covered it, so a new `FR-` was added in this pass.
3. Legacy descriptions were taken from the registry title, `SSOT.md` §7 and §9, and the plain-language intent column of `docs/reports/FEATURE_STATUS_2026-10-21.md` (used for meaning only, never for status).
4. Before a gap was closed, existing features were searched for the same concept under another name. Where one was found, the legacy id was added to that feature's `Source` line instead of creating a duplicate.
5. Every `FR-` id in the table was checked to exist as a `###` heading in a module file, and every range was expanded and checked id by id.

### 2. Result

| Disposition | Features |
| --- | --- |
| Covered | 143 |
| Merged | 12 |
| Gap-closed | 14 |
| Deprecated-dropped | 4 |
| Total | 173 |

Fourteen new features were added (section 4). Twenty features had no citation anywhere in the blueprint before this pass; their outcomes are: F-02, F-48, F-49, F-109, F-111, F-127, F-141, F-159, F-173 Gap-closed; F-30, F-79, F-169, F-171, F-172 Covered by an existing feature (legacy id added to its `Source` line); F-129, F-167 Merged into existing features; F-38, F-39, F-62, F-63 Deprecated-dropped.

### 3. Coverage table

| F-id | Legacy name | Disposition | Blueprint FR ids | Note |
| --- | --- | --- | --- | --- |
| F-01 | Authentication & Session | Covered | FR-IDN-001, FR-IDN-002, FR-IDN-004, FR-IDN-006 to FR-IDN-011 | Registration, verification, social and passkey sign-in, throttled password sign-in, session family, refresh rotation, device list. |
| F-02 | Landing Page | Gap-closed | FR-ADM-040; content side FR-ADM-029 | Only the CMS for landing content was specified; the visitor-facing public landing page is new FR-ADM-040. |
| F-03 | Dashboard (Role-Adaptive) | Covered | FR-ANL-010 to FR-ANL-018, FR-ANL-037 | Dashboard framework and one dashboard per role; the personal workbench home is FR-ANL-037. |
| F-04 | Job Marketplace | Covered | FR-JOB-001 to FR-JOB-016, FR-SRC-003 | Feed, search, filters, detail, save, hide, report, share, saved searches and alerts. |
| F-05 | Post Job Studio | Covered | FR-ATS-001 to FR-ATS-010 | Requisition, job authoring studio, templates, compliance checks, screening questions, approval, multi-posting, lifecycle. |
| F-06 | ATS / Candidate Pipeline | Covered | FR-ATS-011 to FR-ATS-027, FR-ATS-036 to FR-ATS-040 | Pipeline, application inbox, evidence panel, scorecards, offers, hire and handoff. |
| F-07 | Learning Management System | Covered | FR-LRN-001 to FR-LRN-075 | Whole LRN module (catalog, enrollment, player, lesson types, progress, certificates, reviews); authoring is in STU. |
| F-08 | Challenges Arena | Covered | FR-ASM-001 to FR-ASM-015, FR-ASM-023 to FR-ASM-028 | Challenge catalog, workspace, practice, hints, sets, contests, sandbox, judge queue, grading. |
| F-09 | Professional Networking | Covered | FR-NET-001 to FR-NET-011, FR-NET-013 | Connections, follow, block, discovery, warm introductions, endorsements, profile view insights. |
| F-10 | Direct Messaging | Covered | FR-MSG-001 to FR-MSG-009, FR-MSG-022 to FR-MSG-026 | Direct and group conversations, requests inbox, real-time transport, offline queue, multi-device sync. |
| F-11 | AI Career Assistant (Basic) | Covered | FR-AIC-001 to FR-AIC-009 | Assistant chat, memory controls, resume feedback, interview practice, plan builder, gap analysis, drafting, apply-with-review, scope limits. |
| F-12 | Profile Management | Covered | FR-PRF-001 to FR-PRF-018 | Profile record and every section, completeness, visibility, public page, vanity URL, discoverability, versions. |
| F-13 | Resume Builder | Covered | FR-PRF-020 to FR-PRF-023, FR-PRF-028 | Resume library, builder, templates, export and share links. |
| F-14 | Notification Center | Covered | FR-NTF-001 to FR-NTF-006 | Event routing, catalog, in-app center, unread count, read and snooze, real-time delivery. |
| F-15 | Settings | Covered | FR-SET-001 to FR-SET-004, FR-SET-020 to FR-SET-022, FR-SET-029, FR-SET-030 | Settings shell, account, visibility, language and display, accessibility, AI settings, change history. |
| F-16 | Billing & Subscriptions | Covered | FR-BIL-001 to FR-BIL-011, FR-BIL-013 to FR-BIL-020 | Plans, entitlements, checkout, trials, upgrades, cancellation, portal, invoices, webhooks, reconciliation. |
| F-17 | Admin Console | Covered | FR-ADM-001 to FR-ADM-013 | Console shell, admin authentication, directory, lifecycle actions, roles, privileged access. |
| F-18 | Chrome Extension Companion | Covered | FR-PWA-032 to FR-PWA-038 | Extension pairing, job page scanner, local match preview, save job, autofill, privacy controls, updates. |
| F-19 | Product Analytics | Covered | FR-ANL-006, FR-ANL-007, FR-ANL-022, FR-ANL-023 | Analytics consent, event taxonomy, funnels and cohorts. |
| F-20 | Command Search (⌘K) | Covered | FR-SRC-001 | Global command search with role-filtered actions. |
| F-21 | Error Recovery & Resilience | Covered | FR-PWA-010, FR-PWA-014, FR-PWA-016, FR-PWA-019, FR-SRC-028, FR-SRC-034 | Offline fallback, outbox, conflict resolution, degraded states, search error and degraded modes. |
| F-22 | Gamification & XP Ledger | Covered | FR-REP-001 to FR-REP-005, FR-REP-011 to FR-REP-013 | XP rules, ledger, levels, progress screen, streaks, goals. |
| F-23 | Leaderboard & Badges | Covered | FR-REP-006 to FR-REP-009, FR-REP-014 to FR-REP-017 | Badges, issuance, revocation, Open Badges export, leaderboards and their privacy. |
| F-24 | Trust, Safety & Moderation | Covered | FR-TSF-001 to FR-TSF-022 | Reporting, policy catalogue, queue, decisions, detection, content actions, sanctions, appeals. |
| F-25 | Job Detail View | Covered | FR-JOB-007 to FR-JOB-009 | Job detail page, pay display, similar jobs. |
| F-26 | Portfolio Showcase | Covered | FR-PRF-029, FR-PRF-030 | Portfolio projects and media. |
| F-27 | Local Resume Match Preview | Covered | FR-PWA-034, FR-PRF-027 | Local resume match preview and resume tailoring. |
| F-28 | External Job Page Scanner | Covered | FR-PWA-033, FR-JOB-036 to FR-JOB-038 | Scanner in the extension, scam protection, external job import and external application tracking. |
| F-29 | Scheduled Notification Digest | Covered | FR-NTF-016 | Digests. |
| F-30 | Networking Stale-Request Nudges | Covered | FR-NET-003 | Stale-request nudges and expiry (cited legacy id added to its Source line). |
| F-31 | KPI Aggregation & Rollups | Covered | FR-ANL-001, FR-ANL-003, FR-ANL-005 | Metric registry, semantic layer and rollups, suppression. |
| F-32 | Saved Searches & Job Alerts | Covered | FR-JOB-014 to FR-JOB-016, FR-SRC-017, FR-SRC-018, FR-NTF-030 | Saved searches, alert delivery, alert subscriptions. |
| F-33 | Video Interview Rooms | Covered | FR-INT-019 to FR-INT-025, FR-PLT-024 | Rooms, in-room controls, recording consent, transcript and summary, meeting providers. |
| F-34 | Multi-Entity Backend Search | Covered | FR-SRC-002 to FR-SRC-008, FR-SRC-025 | Entity search and indexing pipeline. |
| F-35 | Feature Flag Console | Covered | FR-ADM-014, FR-ADM-015 | Feature flag console and kill switches. |
| F-36 | Application Draft Autosave | Covered | FR-JOB-021, FR-PWA-013 | Application draft autosave and local unsent drafts. |
| F-37 | Job Templates | Covered | FR-ATS-005 | Job templates and snippets. |
| F-38 | Legacy Chat Service (DEPRECATED) | Deprecated-dropped | none (replaced by FR-MSG-001 to FR-MSG-009) | Legacy chat service is deprecated in the registry; messaging is re-specified from scratch in MSG, so the old service has no successor feature. |
| F-39 | Unified Backend Stub (DEPRECATED) | Deprecated-dropped | none | An engineering stub of the old backend, not a user feature; target architecture is in 04_ARCHITECTURE and has no use for it. |
| F-40 | Institutional Managed Learning | Covered | FR-INS-001 to FR-INS-017, FR-LRN-016 | Institution tenant, roster, batches, assignments, seats, progress, interventions, managed enrollment. |
| F-41 | Procurement & Seat Licensing | Covered | FR-INS-011, FR-INS-012, FR-BIL-024, FR-BIL-026 | Seat pools, revocation, procurement and purchase orders. |
| F-42 | Provider-Agnostic Media Engine | Covered | FR-PLT-035, FR-PLT-036, FR-PLT-043, FR-STU-021 to FR-STU-027 | Transcoding abstraction, CDN, external embeds, media upload and library. |
| F-43 | B2B2C Graduation Flywheel | Covered | FR-INS-021, FR-INS-022, FR-INS-025 | Student showcase, placement outcomes, graduation transition to an independent profile. |
| F-44 | AI Media Enrichment | Covered | FR-STU-023, FR-LRN-030, FR-LRN-031 | Caption and transcript generation and editing, captions, interactive transcript. |
| F-45 | Proctoring (Third-Party, vendor-gated OD-35) | Covered | FR-ASM-035, FR-ASM-036 | Identity verification and remote proctoring; stays vendor-gated (OD-ASM-02), as the legacy registry marks it. |
| F-46 | Institutional Analytics | Covered | FR-INS-023, FR-INS-024, FR-ANL-016, FR-ANL-017 | Institutional dashboard, accreditation reports, institution and placement dashboards. |
| F-47 | Faculty Dashboard | Covered | FR-INS-015 to FR-INS-017, FR-INS-013 | Faculty progress dashboard, at-risk detection, interventions, faculty assignment. |
| F-48 | OS Shell & Workbench | Gap-closed | FR-ANL-037; related FR-SRC-001, FR-PWA-003 | Legacy intent is a configurable workspace with saved layouts; new FR-ANL-037 adds tasks, saved collections, history and layouts. Scope decision OD-ANL-12. |
| F-49 | Automation & Agents | Gap-closed | FR-NTF-033; related FR-AIC-008 | Scheduled and event-driven owner-only automation rules; autonomous agents stay out per BR-AIC-004. Approval-gated agent variant is OD-NTF-09. |
| F-50 | Institutional Course Marketplace | Merged | FR-INS-010, FR-INS-013, FR-LRN-016 | No separate marketplace: institutions assign public courses and author institution-private courses from the shared catalog. |
| F-51 | Media Health Monitoring | Covered | FR-STU-026, FR-STU-027, FR-PLT-043, FR-LRN-075 | Media processing failure alerts, weekly health check of external embeds with author alert, viewer problem reports. |
| F-52 | Certificate Verification | Covered | FR-LRN-059, FR-LRN-060, FR-EVD-015, FR-EVD-018, FR-INS-014 | Certificate issuance, verification and sharing, public verification page, institutional certificates. |
| F-53 | Professional Social Graph & Feed | Covered | FR-NET-005, FR-NET-016 to FR-NET-021 | Follow, comments, reactions, mentions, home feed, ranking transparency, feed controls; social-clone tension recorded as OD-NET-01. |
| F-54 | Content Publishing | Covered | FR-NET-014, FR-NET-015, FR-NET-022, FR-NET-024 | Posts, edits, articles, share links. |
| F-55 | Groups & Communities | Covered | FR-NET-025 to FR-NET-027 | Groups, membership, roles and group moderation. |
| F-56 | Organization & Institution Pages | Covered | FR-EMP-004 to FR-EMP-006, FR-INS-003, FR-JOB-039 | Company profile and page, careers page, institution profile, company follow. |
| F-57 | Events & Webinars | Covered | FR-EVT-001 to FR-EVT-019 | Event creation, discovery, registration, ticketing, reminders, virtual rooms, recordings. |
| F-58 | Written Recommendations | Covered | FR-NET-012, FR-PRF-031 | Written recommendations and their display on the profile. |
| F-59 | Outreach Credits (TalentMail) | Covered | FR-MSG-010 to FR-MSG-012, FR-BIL-022 | Recruiter outreach, limits and credits, candidate outreach preferences. |
| F-60 | Profile Views & Privacy Controls | Covered | FR-NET-007, FR-NET-013, FR-PRF-035, FR-SET-003, FR-SET-012 | Network privacy, profile view insights, per-field visibility, access log. |
| F-61 | Premium Candidate Tier (OD-34 gated) | Covered | FR-BIL-001, FR-BIL-002, FR-BIL-021 | Candidate plans with AI entitlement limits; still decision-gated (legacy OD-34, OD-PRD-05); prices and quotas are OD-BIL-01. Note: FR-ENT-001 cites F-61 for 'employer organization', which is a mislabel in that Source line. |
| F-62 | Sponsored Content (NOT RECOMMENDED) | Deprecated-dropped | FR-NET-023 (dormant), gate OD-NET-03 | Registry marks NOT RECOMMENDED (legacy OD-32) and SSOT §4.2 rules out an ad network. Kept as a dormant, labelled stub that serves no slot until a decision admits it. |
| F-63 | Business-Development Graph (NOT RECOMMENDED) | Deprecated-dropped | none | Registry marks NOT RECOMMENDED (legacy OD-31); a business-development people graph is a SSOT §4.2 sales-prospecting non-goal and is listed as excluded in 01_PRODUCT/02_SCOPE_AND_BOUNDARIES.md. |
| F-64 | LinkedIn Migration Engine | Covered | FR-PRF-019, FR-NET-009 | Import from an exported file and hashed-contact discovery; no live dependency on the external platform. |
| F-65 | LinkedIn Decoupling & Independence | Covered | FR-PRF-019 | Independence is achieved by file-based import only; no runtime call to the external platform exists anywhere in the blueprint. |
| F-66 | Course Creation Studio | Covered | FR-STU-007 to FR-STU-020 | Course creation wizard, curriculum builder, lesson authoring, landing page, versioning, preview. |
| F-67 | Categories, Discovery & Comparison | Covered | FR-LRN-001 to FR-LRN-007 | Catalog, taxonomy, search, filters, skill and goal browse, comparison, saved courses. |
| F-68 | Quizzes, Practice Tests & Final Exams | Covered | FR-LRN-042, FR-STU-029, FR-ASM-005, FR-ASM-016 to FR-ASM-022 | In-lesson quizzes, quiz authoring, objective questions, assessment builder, question bank, versioning. |
| F-69 | Assignments & Peer Review | Covered | FR-LRN-044, FR-LRN-045, FR-STU-030 to FR-STU-032, FR-ASM-020 | Submission, peer review, rubric authoring, grading queue, peer review configuration. |
| F-70 | Learning Paths, Programs & Specializations | Covered | FR-LRN-022 to FR-LRN-025 | Paths, tracks, programs and capstone, personal plan. |
| F-71 | Course Q&A, Discussions, Notes | Covered | FR-LRN-050 to FR-LRN-052, FR-STU-043 | Course Q&A, forums, notes and bookmarks, instructor inbox. |
| F-72 | Course Reviews & Ratings | Covered | FR-LRN-063 to FR-LRN-065, FR-STU-045 | Submit reviews, display and instructor response, moderation hand-off. |
| F-73 | Course Commerce | Covered | FR-STU-033, FR-STU-034, FR-LRN-015, FR-BIL-028 | Pricing, coupons, paid enrollment, one-time purchases. Seller of record is OD-PRD-04. |
| F-74 | Instructor Platform | Covered | FR-STU-001 to FR-STU-006, FR-STU-035, FR-STU-036, FR-STU-046 to FR-STU-048 | Instructor application, verification, profile, studio home, revenue share, payouts, roster, analytics. |
| F-75 | Employer Insights | Covered | FR-EMP-019 to FR-EMP-022, FR-EMP-032 | Reviews, responses, candidate experience ratings, reputation, brand analytics. |
| F-76 | Coding Contests & Live Leaderboards | Covered | FR-ASM-015, FR-ASM-052 | Contests and leaderboards. |
| F-77 | Skill Certification Exams | Covered | FR-ASM-048, FR-ASM-049 | Certification exams, validity, renewal and revocation. |
| F-78 | Practice Sets & Interview Prep | Covered | FR-ASM-011, FR-ASM-014 | Practice mode, challenge sets and interview prep. |
| F-79 | Articles & Newsletters | Covered | FR-NET-022 | Long-form articles and newsletters (cited legacy id added to its Source line). |
| F-80 | Profile Enhancements | Merged | FR-PRF-006, FR-PRF-008, FR-PRF-009, FR-PRF-011 | Legacy meaning (add languages, education, certifications sections) is delivered by the individual section features; no separate feature. |
| F-81 | Identity Verification | Covered | FR-BGV-003, FR-BGV-004 | Identity verification and reusable verified badge. |
| F-82 | Student Learning Analytics | Covered | FR-LRN-072, FR-ANL-012, FR-INS-015 | Learner analytics, instructor dashboard, faculty progress dashboard. |
| F-83 | Admin Platform Expansion | Merged | FR-ADM-008, FR-ADM-035, FR-BIL-030, FR-ASM-022 | Legacy meaning (remaining admin screens for organizations, challenges, billing overview) is absorbed into the console features; no separate expansion feature. |
| F-84 | Skills Graph & Taxonomy | Covered | FR-MKT-001 to FR-MKT-006, FR-SRC-014, FR-SRC-030, FR-AIC-014 | Skill catalogue, aliases, relationships, versioning, emerging skills, extraction, synonym administration. |
| F-85 | Career Graph & Progression | Covered | FR-MKT-007, FR-MKT-022 to FR-MKT-025 | Role catalogue, transition data, role transition graph, gap analysis, readiness. |
| F-86 | Salary Intelligence | Covered | FR-MKT-017 to FR-MKT-019 | Salary report submission, aggregation, display with job-page integration. |
| F-87 | Interview Experience Repository | Gap-closed | FR-EMP-034; basis FR-EMP-019 | FR-EMP-019 mentioned interview experiences in one sentence only; dedicated submission, moderation and search feature added. Verification rule is OD-EMP-10. |
| F-88 | Technical Interview Platform | Covered | FR-INT-001 to FR-INT-003, FR-INT-019 to FR-INT-023, FR-INT-029 | Interview plans, kits, rooms, collaborative editor, notes, feedback forms. |
| F-89 | Contribution Verification System | Covered | FR-EVD-007 | Evidence from verified external contributions. |
| F-90 | Peer Mentorship & Advisor Network | Covered | FR-MEN-001, FR-MEN-006 to FR-MEN-008, FR-MEN-016, FR-MEN-018 | Mentor profile, matching, requests, sessions, free peer and alumni mentoring, relationship lifecycle. |
| F-91 | Career Readiness Assessment | Covered | FR-MKT-024, FR-MKT-025, FR-AIC-006, FR-AIC-018 | Skill-gap analysis for a target role, readiness estimate, assistant gap analysis, learning recommendations. |
| F-92 | Advanced Recruiter Search | Covered | FR-SRC-021 to FR-SRC-024, FR-ATS-031, FR-ATS-032 | Talent search, blind mode, evidence filters, appearance insights, pools and sourcing search. |
| F-93 | Interview Video Recording & AI Feedback | Covered | FR-INT-021, FR-INT-024 to FR-INT-028, FR-AIC-004 | Recording consent, transcript, AI summary, async video interviews, private practice feedback. |
| F-94 | Verified Work History & References | Covered | FR-EVD-008 to FR-EVD-012, FR-BGV-006, FR-BGV-007 | Work history verification, responder portal, organization attestation, references, employer-initiated checks. |
| F-95 | Career Transition Planning | Covered | FR-MKT-022 to FR-MKT-026, FR-AIC-005, FR-MEN-017 | Transition data and explorer, gap, readiness, action plan, career plan builder, mentorship goals. |
| F-96 | Skill Evidence & Digital Credentials | Covered | FR-EVD-001 to FR-EVD-007, FR-EVD-015 to FR-EVD-024 | Verification ladder, claims, attachments, assessment and course evidence, credentials, wallet, public verification, sharing. |
| F-97 | Real-Time Job Market Analytics | Covered | FR-MKT-008, FR-MKT-012 to FR-MKT-015 | Market signals, demand and supply indices, heat maps, trends and forecasts. |
| F-98 | Employer Equity & Compensation Intelligence | Covered | FR-MKT-020, FR-MKT-021, FR-MKT-029 | Offer calibration and pay-equity insight, equity and total compensation, workforce planning view. |
| F-99 | AI Career Coach (Enhanced) | Covered | FR-AIC-001 to FR-AIC-005, FR-AIC-018 | Assistant, memory, resume feedback, interview practice, plan builder, learning recommendations. |
| F-100 | Peer Project Collaboration | Covered | FR-ASM-007, FR-LRN-046, FR-GIG-031 | Project challenges, projects and capstone work, learning projects. |
| F-101 | Badge Marketplace & Recognition | Merged | FR-REP-006 to FR-REP-010 | Badge catalog, issuance and kudos replace a marketplace of claimable badges; paid badges are barred by legacy BR-202, so badges are earned only. |
| F-102 | Hiring Manager Portal | Covered | FR-ATS-029, FR-ATS-030, FR-ANL-014 | Hiring manager workspace, tasks, dashboard. |
| F-103 | Candidate Comparison & Rubric | Covered | FR-ATS-019, FR-ATS-026, FR-ATS-027 | Comparison, scorecard templates and rubrics, blind scorecard submission and debrief. |
| F-104 | Pre-Hire Assessment Customization | Covered | FR-ASM-016, FR-ASM-046, FR-ASM-047 | Assessment builder, employer-assigned assessments, employer templates. |
| F-105 | Post-Hire Analytics & ROI Tracking | Covered | FR-ANL-025, FR-ANL-014, FR-ANL-015 | Opt-in hiring outcome and quality-of-hire analytics. |
| F-106 | Skill Prerequisite Engine | Covered | FR-LRN-010, FR-LRN-013, FR-STU-013 | Prerequisites and readiness check, eligibility gate, authoring of prerequisites. |
| F-107 | Live Q&A with Instructors | Covered | FR-LRN-047, FR-LRN-050, FR-STU-047, FR-MEN-022 | Live sessions, Q&A, hosting, group sessions and office hours. |
| F-108 | Expert Network Matching | Covered | FR-MEN-001, FR-MEN-002, FR-MEN-006, FR-MEN-022, FR-AIC-019 | Mentor and expert profiles, vetting, explainable matching, expert calls, people recommendations. |
| F-109 | Salary Negotiation Guidance | Gap-closed | FR-JOB-044 | Candidate-side negotiation guidance did not exist (only employer-side FR-ATS-039). Legacy 'suggested range' is delivered as a market reference range; personal target range is OD-JOB-12. |
| F-110 | Verified Skill Endorsements | Covered | FR-EVD-013, FR-EVD-014, FR-NET-011 | Skill endorsements, weighting and peer attestation. |
| F-111 | Industry-Specific Learning Hubs | Gap-closed | FR-LRN-076 | New feature carrying the legacy rule of at least 3 active contributors (BR-LRN-062); definition of 'active' is OD-LRN-16. |
| F-112 | Resume Parsing & Optimization | Covered | FR-PRF-024 to FR-PRF-026, FR-AIC-003 | Upload and parsing, review and merge, ATS-friendliness check, AI resume feedback. |
| F-113 | Recruiter Outreach Analytics | Covered | FR-ANL-013, FR-ATS-033, FR-ATS-046 | Recruiter dashboard, outreach campaigns, hiring reporting. |
| F-114 | Learning Impact Tracking | Covered | FR-ANL-024, FR-LRN-072, FR-STU-048 | Learning-to-outcome analytics, learner analytics, instructor analytics. |
| F-115 | Certification Exam Platform | Covered | FR-ASM-035, FR-ASM-036, FR-ASM-040, FR-ASM-042, FR-ASM-048, FR-ASM-049 | Identity, proctoring, retakes, scheduling, exams, validity. |
| F-116 | Accessibility & Inclusive Learning | Covered | FR-LRN-030, FR-LRN-038, FR-STU-028, FR-ASM-041, FR-ASM-054, FR-SET-021 | Captions, accessible player, accessibility tracks, accommodations, accessible assessment delivery, preferences. |
| F-117 | Mobile-First Job Application | Covered | FR-JOB-017, FR-PWA-025 to FR-PWA-027 | Easy apply, responsive layout, touch rules, data-saver mode. |
| F-118 | Emerging Skills Detection | Covered | FR-MKT-005, FR-SRC-030 | Emerging skill detection and promotion, taxonomy administration. |
| F-119 | Diversity & Inclusion Analytics | Covered | FR-ATS-042, FR-ANL-021, FR-MKT-036, FR-SRC-022 | Voluntary self-identification and adverse-impact monitoring, fairness monitoring, talent search fairness controls. |
| F-120 | API & Integration Platform | Covered | FR-PLT-001 to FR-PLT-014, FR-PLT-028 | API versioning, OAuth, keys, scopes, limits, webhooks, developer portal. |
| F-121 | Warm Introduction Paths | Covered | FR-NET-010, FR-MSG-013 | Warm introductions and context threads. |
| F-122 | Application Feedback Loop | Covered | FR-JOB-029, FR-EMP-021, FR-ATS-022 | Rejection feedback, candidate experience ratings, rejection reasons. |
| F-123 | Skill Decay Tracking (Freshness Engine) | Covered | FR-EVD-019, FR-EVD-027 | Expiry and status monitoring, freshness and skill decay. |
| F-124 | Project Marketplace | Covered | FR-GIG-004, FR-GIG-006, FR-GIG-031 | Project briefs, discovery, learning projects and apprenticeship pathways. |
| F-125 | Alumni Networks | Covered | FR-NET-028, FR-INS-026, FR-MEN-016 | Alumni and affinity groups, alumni outcome tracking, peer and alumni mentoring. |
| F-126 | Interview Prep Marketplace | Covered | FR-MEN-019 to FR-MEN-021 | Resume review, mock interview, coaching packages. |
| F-127 | Company Culture Assessment | Gap-closed | FR-EMP-035; related FR-EMP-019 | Only a culture rating category existed in reviews; the short culture survey with per-company results is new. Fairness scope is OD-EMP-11. |
| F-128 | Offer Comparison Tool | Gap-closed | FR-JOB-043 | FR-JOB-031 and FR-MKT-027 pointed to a comparison that no FR specified (MKT-027 compares career paths only); offer comparison added. |
| F-129 | Leadership Development | Merged | FR-LRN-022, FR-LRN-025, FR-ENT-016, FR-ENT-020 | Leadership is a track and plan on the shared engine: role-based tracks, personal plan, employee development plan with manager sharing, enterprise paths. |
| F-130 | Freelance Marketplace | Covered | FR-GIG-001 to FR-GIG-011 | Freelancer mode, briefs, discovery, invitations, proposals, award; scope gated by OD-PRD-03. |
| F-131 | Apprenticeship Matching | Covered | FR-GIG-031, FR-INS-019 | Apprenticeship pathways, placement drives. |
| F-132 | Scholarship Discovery | Gap-closed | FR-INS-033 | No scholarship feature existed in the blueprint; listing and tracking added, scope limit OD-INS-13. |
| F-133 | Volunteer Matching | Covered | FR-GIG-031 | Volunteer matching inside learning projects and pathways. |
| F-134 | Code Review Practice | Gap-closed | FR-ASM-059 | Code review challenge type did not exist (scenario and system design only); added with a reference-review comparison. |
| F-135 | System Design Practice | Covered | FR-ASM-008 | System design challenges. |
| F-136 | Micro-Learning | Merged | FR-LRN-049, FR-LRN-041, FR-LRN-070, FR-LRN-073 | Short lessons released daily by drip release, with reminders and daily review; no separate micro-learning engine. |
| F-137 | Spaced Repetition | Covered | FR-LRN-073 | Adaptive review and spaced repetition. |
| F-138 | Study Accountability Partners | Covered | FR-LRN-054 | Study groups. |
| F-139 | Local Communities & Meetups | Covered | FR-EVT-006, FR-EVT-037, FR-NET-025 | Event discovery by place, event series and community programmes, groups. |
| F-140 | Affinity Groups | Covered | FR-NET-025, FR-NET-028 | Groups and affinity groups. |
| F-141 | Onboarding Preparation | Gap-closed | FR-JOB-045 | No pre-start preparation existed after hire handoff; added with a hard boundary against HR and payroll data (OD-JOB-11). |
| F-142 | Referral Request System | Covered | FR-NET-029 to FR-NET-035, FR-JOB-024, FR-ATS-035 | Referral request, response, delivery, rewards, limits, program settings, apply with referral, referral submissions. |
| F-143 | OSS Contribution Discovery | Gap-closed | FR-AIC-035; verification via FR-EVD-007 | Legacy meaning is listing open-source issues that match a member's skills; FR-EVD-007 only verified a member's own contributions. Recommendations added. |
| F-144 | Reputation Engine (multi-context) | Covered | FR-REP-018 to FR-REP-025, FR-REP-031 | Reputation engine, signal intake and decay, recovery, visibility, weighting, context reputations, anti-gaming, explanation. |
| F-145 | Recommendation Engine Core | Covered | FR-AIC-017 to FR-AIC-021, FR-JOB-033 | Job, learning and people recommendations, cards, pluggable engine. |
| F-146 | Activity & Contribution Tracking | Merged | FR-REP-002, FR-REP-005, FR-REP-019, FR-EVD-007 | Activity history is the XP ledger and progress screen; contribution tracking is verified evidence and reputation signals; no separate engagement score is shown or used for ranking (BR-SRC-045). |
| F-147 | Unified Search & Discovery | Covered | FR-SRC-001 to FR-SRC-016, FR-SRC-020 | Command search, entity search, query syntax, suggestions, facets, ranking transparency, permission-safe filtering. |
| F-148 | Instructor Reputation System | Covered | FR-REP-023, FR-LRN-064, FR-STU-045, FR-STU-053 | Instructor reputation label, review display, review management, instructor quality score. |
| F-149 | Employer Reputation & Brand System | Covered | FR-REP-023, FR-EMP-022, FR-EMP-007 | Employer reputation components and badges, brand content. |
| F-150 | Peer Credibility Networks | Covered | FR-REP-022, FR-REP-023, FR-EVD-014 | Source credibility and collusion discounts, community standing, peer attestation weighting. |
| F-151 | Skill Supply/Demand Forecasting | Covered | FR-MKT-013 to FR-MKT-015 | Supply index, supply and demand gap, trends and forecasts. |
| F-152 | Career Trajectory Analysis | Covered | FR-MKT-023, FR-MKT-025 | Role transition graph, readiness and time-to-transition. |
| F-153 | Learning Impact Dashboard (Enhanced) | Covered | FR-ANL-024, FR-LRN-072, FR-STU-048 | Learning-to-outcome analytics, learner and instructor analytics. |
| F-154 | Interview Prediction & Benchmarking | Merged | FR-ANL-025, FR-INT-034 | Benchmarking is descriptive and opt-in; candidate-level prediction is excluded by BR-AIC-005 and gated by OD-ANL-09 (SSOT leaves this open). |
| F-155 | Adaptive Learning System | Covered | FR-LRN-066, FR-LRN-073 | Course recommendations and adaptive review. |
| F-156 | Professional Development Plan System | Covered | FR-LRN-025, FR-LRN-068, FR-MEN-017, FR-AIC-005, FR-ENT-016 | Personal plan, goals and weekly commitment, mentorship action plans, career plan builder, employee development plan. |
| F-157 | Skills Co-Learning Path Optimizer | Merged | FR-AIC-018, FR-MKT-026, FR-LRN-005, FR-LRN-025, FR-LRN-010 | Legacy meaning is ordering courses to fill the most skill gaps: gap relevance ranking, gap-to-plan, 'add all to plan' and prerequisite order together deliver it; no separate optimizer. |
| F-158 | Talent Pool Intelligence & Analytics | Covered | FR-ATS-031, FR-ATS-046, FR-ANL-015 | Talent pools, hiring reporting (sources, conversion, time to hire), employer dashboard with aggregate pool analytics. |
| F-159 | Behavioral Talent Discovery | Gap-closed | FR-SRC-035; related FR-AIC-011 | Recruiter discovery by consented, evidence-backed activity signals; engagement-based scoring is excluded (BR-SRC-045). Scope decision OD-SRC-13. |
| F-160 | Talent Segmentation & Classification | Merged | FR-ATS-031, FR-SRC-021, FR-SRC-023, FR-ENT-008 | Segments are recruiter-defined pools and filters plus aggregate workforce skill maps; platform-assigned candidate classes are not offered (BR-SRC-006, BR-AIC-006). |
| F-161 | Internal Mobility & Succession Platform | Covered | FR-ENT-010 to FR-ENT-017, FR-ENT-024, FR-ENT-025 | Job architecture, internal postings, confidential applications, matching, gigs, transfer workflow, talent review, succession. |
| F-162 | Verified Work History Network & Graph | Covered | FR-EVD-008, FR-EVD-010, FR-EVD-033 | Work history verification records, organization attestation, employer verification API. |
| F-163 | Credential Wallet & Portability | Covered | FR-EVD-017, FR-EVD-021, FR-BGV-025 | Credential wallet, portability in open formats, candidate-initiated reusable verification. |
| F-164 | Skills Evidence Narrative & Storytelling | Covered | FR-EVD-031 | Evidence narrative. |
| F-165 | Diversity, Equity & Inclusion Data System | Covered | FR-ANL-021, FR-ATS-042, FR-MKT-036 | Fairness and adverse-impact monitoring on voluntary data with k-anonymity. |
| F-166 | Interview Performance Benchmarking | Covered | FR-ANL-025, FR-INT-034 | Interview and hiring outcome benchmarking, interview operations dashboard. |
| F-167 | Candidate Comparison & Rubric (Enhanced) | Merged | FR-ATS-019, FR-ATS-026, FR-ATS-027 | Side-by-side rubric comparison of 2 to 6 candidates exists; competency weights are not adopted because BR-ATS-019 forbids an automated overall ranking (OD-ATS-11). |
| F-168 | Hiring Prediction & Success Modeling | Merged | FR-ANL-025 | Only descriptive quality-of-hire analytics; predictive success modeling is excluded by BR-AIC-005 and gated by OD-ANL-09. |
| F-169 | Community Contribution Scoring & Recognition | Covered | FR-REP-023, FR-REP-010, FR-MEN-025 | Community standing from contributions, peer recognition, mentor quality and reputation (cited legacy id added to REP-023 Source). |
| F-170 | Expert Network (Enhanced) | Covered | FR-MEN-001, FR-MEN-022, FR-MEN-023, FR-MEN-025 | Expert profiles, expert calls, marketplace rules and fees, quality management. |
| F-171 | Employer Brand Management System | Covered | FR-EMP-004, FR-EMP-007, FR-EMP-020, FR-EMP-022, FR-EMP-032 | Company page editor, brand content, review responses, reputation, brand analytics. |
| F-172 | Advanced Compensation Intelligence | Covered | FR-MKT-017 to FR-MKT-021 | Salary reports, aggregation, benchmark display, offer calibration, equity and total compensation. |
| F-173 | Company-to-Skills Mapping | Gap-closed | FR-MKT-037 | Company skill profiles from public postings; employee-level data excluded (BR-MKT-035). |

### 4. Gap-closed features (new in this pass)

Each new feature uses the full template of `../00_START_HERE/CONVENTIONS.md` §7, sits in the module that owns the capability, and reuses or appends rules, decisions, entities and events in that module's tables.

| Legacy | New FR | Module | Priority and tier | New rules | Decision opened |
| --- | --- | --- | --- | --- | --- |
| F-02 Landing Page | FR-ADM-040 Public landing page | ADM | Must · R1 | BR-ADM-035, BR-ADM-036 | none |
| F-48 OS Shell & Workbench | FR-ANL-037 Career workbench: tasks, saved items and layout | ANL | Could · R4 | BR-ANL-038, BR-ANL-039 | OD-ANL-12 |
| F-49 Automation & Agents | FR-NTF-033 Personal automation rules | NTF | Could · R4 | BR-NTF-033, BR-NTF-034 | OD-NTF-09 |
| F-87 Interview Experience Repository | FR-EMP-034 Interview experience repository | EMP | Should · R4 | BR-EMP-039 | OD-EMP-10 |
| F-109 Salary Negotiation Guidance | FR-JOB-044 Offer negotiation guidance | JOB | Could · R4 | BR-JOB-047 | OD-JOB-12 |
| F-111 Industry-Specific Learning Hubs | FR-LRN-076 Industry learning hubs | LRN | Could · R4 | BR-LRN-062, BR-LRN-063 | OD-LRN-16 |
| F-127 Company Culture Assessment | FR-EMP-035 Company culture survey | EMP | Could · R5 | BR-EMP-040, BR-EMP-041 | OD-EMP-11 |
| F-128 Offer Comparison Tool | FR-JOB-043 Offer comparison | JOB | Should · R4 | BR-JOB-045, BR-JOB-046 | none |
| F-132 Scholarship Discovery | FR-INS-033 Scholarship and funding discovery | INS | Could · R5 | BR-INS-039, BR-INS-040 | OD-INS-13 |
| F-134 Code Review Practice | FR-ASM-059 Code review challenges | ASM | Could · R4 | BR-ASM-059 | none |
| F-141 Onboarding Preparation | FR-JOB-045 Pre-start preparation | JOB | Could · R4 | BR-JOB-048, BR-JOB-049 | OD-JOB-11 |
| F-143 OSS Contribution Discovery | FR-AIC-035 Open-source contribution recommendations | AIC | Could · R4 | BR-AIC-038 | OD-AIC-11 |
| F-159 Behavioral Talent Discovery | FR-SRC-035 Contribution and growth signals in talent search | SRC | Could · R4 | BR-SRC-045, BR-SRC-046 | OD-SRC-13 |
| F-173 Company-to-Skills Mapping | FR-MKT-037 Company skill profiles | MKT | Could · R4 | BR-MKT-035, BR-MKT-036 | OD-MKT-10 |

Supporting rows appended with these features: entities ENT-ANL-25 and 26, ENT-NTF-15 and 16, ENT-JOB-19 to 21, ENT-LRN-32 and 33, ENT-SRC-23, ENT-MKT-26, ENT-INS-32 and 33, ENT-ASM-33, ENT-EMP-24, ENT-AIC-21; events EVT-NTF-019, EVT-JOB-025 and 026, EVT-LRN-032 and 033, EVT-MKT-026, EVT-INS-041, EVT-EMP-026 and 027. Sub-module maps in the owning modules list the new ids. Screens for the new features are not yet in the screen inventories of their modules (follow-up in section 7).

### 5. Legacy features kept narrower than the legacy text, with the recorded decision

| Legacy | What the blueprint does instead | Why | Where recorded |
| --- | --- | --- | --- |
| F-49 Automation & Agents | Deterministic owner-only automation rules; no autonomous agent | SSOT §4.2 forbids ungoverned autonomous AI decisions; BR-AIC-004 forbids AI agents that contact others | OD-NTF-09, BR-NTF-033 |
| F-48 OS Shell & Workbench | Personal workbench (tasks, collections, history, layouts), not a general OS shell | Stays inside the career domain; scope under DEC-002 | OD-ANL-12 |
| F-109 Salary Negotiation Guidance | Market reference range and checklist; no personal counter figure or acceptance prediction | Honest uncertainty; BR-AIC-005 bars predictive scoring | OD-JOB-12, BR-JOB-047 |
| F-141 Onboarding Preparation | Preparation content and non-sensitive checklist only | SSOT §4.2 generic HR and payroll non-goal | OD-JOB-11, BR-JOB-048 |
| F-132 Scholarship Discovery | Listing and tracking only; no adjudication, payment or fees | Payments and payroll are out of scope | OD-INS-13, BR-INS-040 |
| F-159 Behavioral Talent Discovery | Evidence-backed, consented signals as filters; no engagement scoring | Fairness and ungoverned profiling risk; legacy acceptance says no gaming vectors | OD-SRC-13, BR-SRC-045 |
| F-127 Company Culture Assessment | Informational distributions with minimum sample; no culture-fit score | Culture fit is a bias vector | OD-EMP-11, BR-EMP-040 |
| F-167 Candidate Comparison & Rubric (Enhanced) | Rubric rows for 2 to 6 candidates without weights | BR-ATS-019 forbids automated overall ranking | OD-ATS-11 |
| F-154 Interview Prediction & Benchmarking, F-168 Hiring Prediction & Success Modeling | Descriptive, opt-in benchmarking only | BR-AIC-005 prohibits predictive performance scoring; SSOT leaves F-154 and F-168 open | OD-ANL-09 (existing), FR-ANL-025 |
| F-146 Activity & Contribution Tracking | XP history and reputation labels, not an engagement score | Engagement is never a ranking signal | BR-SRC-045, FR-REP-005 |
| F-111 Industry-Specific Learning Hubs | Hub shown only with at least 3 active contributors; 'active' defined as a proposal | SSOT BR-196 does not define active | OD-LRN-16, BR-LRN-062 |
| F-87 Interview Experience Repository | Only verified interviewees may submit | Consistency with BR-EMP-021 | OD-EMP-10 |
| F-143 OSS Contribution Discovery | Recommendations from public repositories; the platform never claims issues or opens pull requests | Protects maintainers and BR-AIC-004 | OD-AIC-11, BR-AIC-038 |
| F-61 Premium Candidate Tier | Candidate plan entitlements; no price or quota fixed | Legacy OD-34 and OD-PRD-05 are undecided | OD-BIL-01, OD-PRD-05 |
| F-130 Freelance Marketplace | Specified in GIG as a gated module | General-marketplace non-goal | OD-PRD-03 |

### 6. Deprecated and dropped

| F-id | Name | Why it stays dropped |
| --- | --- | --- |
| F-38 | Legacy Chat Service (DEPRECATED) | The registry marks it deprecated. Messaging is specified from scratch in MSG; keeping a second chat service would duplicate it. |
| F-39 | Unified Backend Stub (DEPRECATED) | An engineering placeholder, not a user capability. Target architecture is in `../04_ARCHITECTURE/`. |
| F-62 | Sponsored Content (NOT RECOMMENDED) | SSOT §4.2 excludes an advertising network and legacy OD-32 keeps it out of core. A dormant, labelled stub (FR-NET-023, `Won't-now`) serves no slot until `OD-NET-03` admits it; paid placement may never affect organic ranking (BR-SRC-038). |
| F-63 | Business-Development Graph (NOT RECOMMENDED) | A sales-prospecting people graph is a SSOT §4.2 non-goal; legacy OD-31 excludes it; `../01_PRODUCT/02_SCOPE_AND_BOUNDARIES.md` lists it as excluded. Recruiter outreach stays consent-gated and quota-bound (FR-MSG-010, FR-MSG-011). |

### 7. Follow-ups for other files

- Registers in `../09_REGISTERS/` are generated from module headings and tables; regenerate them so the 14 new features, 24 new rules, 12 new decisions, 17 new entities and 9 new events appear. Counts per module change for ADM, AIC, ANL, ASM, EMP, INS, JOB, LRN, MKT, NTF and SRC.
- Screens for the new features are not yet in the screen inventories of their modules (ADM, ANL, NTF, EMP, JOB, LRN, SRC, MKT, INS, ASM, AIC). Add SCR rows at the next revision of those modules.
- `FR-ENT-001` cites `F-61` as "employer organization"; F-61 is the Premium Candidate Tier. The citation is a mislabel in that Source line and is not used here.
- `FR-PLT-` features were not changed in this pass because that file was being edited by another author. No gap found here belongs to PLT; PLT items cited above (FR-PLT-016, FR-PLT-024, FR-PLT-028, FR-PLT-035, FR-PLT-036, FR-PLT-041, FR-PLT-043) already exist.
- Module legacy-trace sections (section 15) of the modules that gained features were not rewritten; this file is the authoritative F-id trace until they are.
