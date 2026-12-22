# TalentSphere repository and product audit — 2026-12-20

> **Audit baseline:** `main` at `d63153653c4861bfe6d985731455b3f611c03cea` (PR #393 merge).
> **Evidence snapshot:** GitHub repository inspection on 2026-12-20. Main CI run [50661928396](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928396) was still in progress when checked; its Dependency audit had passed and Verify had reached browser E2E/accessibility/performance. The audit does not convert an in-progress run into a pass.
> **Purpose and authority:** dated audit snapshot only. It does not replace [SSOT](../SSOT.md), [PRD](../product/PRD.md), [ARCHITECTURE](../ARCHITECTURE.md), the canonical feature/business-rule/journey registries, the [gap register](../governance/GAP_REGISTER.md), or the [implementation tracker](../governance/IMPLEMENTATION_TRACKER.md).

## 1. Executive verdict

**TalentSphere is a substantial working application and a documented modular-monolith product, but it is not production-ready and the complete product objective is not yet met.**

The repository includes a React web/PWA, Fastify API, PostgreSQL persistence, a background worker, domain and contract packages, a shared UI library, integrations, extensive automated tests, deployment assets, and a large documentation/governance system. Rebuilding it from scratch would destroy useful working functionality and repeat decisions already captured in ADRs.

The central delivery problem is not a lack of screens or a lack of documentation. It is the gap between a broad 173-feature product portfolio and a small, explicitly approved release scope; between API presence and complete browser journeys; between declared persistence and actual durable storage; and between CI success and operational proof.

The product's own PRD §8 directs the team to **stabilize before expanding** until the founder approves exact feature IDs and journey IDs for a release. That rule remains controlling. Implementing the whole feature inventory or the unratified greenfield blueprint would silently expand scope.

### Decision

| Dimension | Audit result | Meaning |
|---|---|---|
| Product definition | Established | Clear evidence-backed career-loop thesis and target personas exist |
| Product/release scope | Blocked on owner ratification | Exact GA feature-ID and journey-ID membership is absent |
| Web/API implementation | Substantial, partial by journey | Many core modules exist; several are API-only, parked, simulated or incomplete |
| Architecture | Established, with hard limits | Modular monolith; one API writer; core plus ephemeral modules |
| Persistence | Partial | Core loop persists; long-tail modules must not be assumed durable |
| UI/UX system | Partially implemented | Real shared tokens/components exist; some documented target layouts/states are not built |
| Automated quality | Strong CI infrastructure, incomplete proof | Many test layers exist; current main E2E was still running at audit time |
| Security/privacy | Not cleared for release | Authorization/documentation gaps and owner/legal decisions remain |
| Operations | Not proven | Staging, real provider delivery, populated migration rehearsal and restore drill remain |
| Governance | Improving, not enforced at GitHub merge boundary | Agent/doc checks exist, but main ruleset is disabled |

**No production-readiness declaration is justified.**

## 2. Audit method, evidence and limits

### What was inspected

This pass checked the repository tree and metadata, latest commits/PRs/issues/workflows, root and scoped agent instructions, README and package manifests, the web route tree, the shared design tokens, API durability declarations, application-draft API/client/test code, the CI workflow, and the canonical product, architecture, journey, testing, security/operations and governance documents.

The recursive Git tree returned **1,124 tracked entries**. The current feature register contains **173 unique F-IDs**; the business-rule register contains **248 unique BR-IDs**; the journey register defines **J-01 through J-28**. These are inventory/identity counts, not completion counts.

The open-PR API returned no open pull requests at the inspection point. The latest closed PR was [#393](https://github.com/yhsomani/talentsphere-complete/pull/393), merged into `main` at the audit baseline. Its Codex code-review attempt failed because the review usage limit was reached; GitHub showed no submitted review record for that PR. Do not describe the review-request workflow as a completed independent review.

### What this audit does not claim

This was not a fresh local build, complete file-by-file source review, live database session, staging deployment, penetration test, manual screen-reader test, real provider delivery, populated-data migration rehearsal, or restore drill. No test was run locally in this audit session. Runtime and external-environment evidence must be collected separately.

The generated mind maps, code-to-doc reconciliations, system-model tables and older reports are useful evidence, but they are dated artifacts. Their counts and statuses must be regenerated or rechecked against the named current commit before being treated as current.

## 3. Product blueprint and requirements

### Product vision

TalentSphere is a PWA-first Career Operating System built around a **Talent Graph** and an **Evidence Graph**. Its differentiated outcome is a coherent, evidence-backed career loop:

`GOAL → GAP → LEARN → PRACTICE → PROVE → VERIFY → DISCOVER → MATCH → APPLY → INTERVIEW → OUTCOME → NEW EVIDENCE → NEXT ACTION`

The product should help candidates understand readiness, improve skills, produce verifiable proof, discover relevant opportunities and learn from outcomes. Recruiters should discover capabilities, understand why a candidate matches, communicate, interview and make auditable decisions. Instructors and institutions should connect learning to trustworthy outcomes.

The product is not intended to be a generic social network, a full HR/payroll suite, an autonomous hiring engine, or a service that guarantees employment or salary outcomes.

### Personas and permissions

The PRD names candidate/learner, career switcher, professional, recruiter, hiring manager, employer administrator, instructor/course author, institution administrator/faculty, mentor/expert, moderator, verification operator, support, finance and platform administrator.

These are product personas, not interchangeable permissions. Server-side authorization must continue to use the canonical role and organization-membership policy. A visible screen or route must never be treated as proof of permission. Every role-specific flow needs ownership, tenant, status-transition and denial-path tests.

### Existing requirement ownership

The repository already has authoritative homes for most requested deliverables:

| Deliverable | Existing canonical home |
|---|---|
| Product vision, intent and system rules | [`docs/SSOT.md`](../SSOT.md) |
| Product/business requirements and release scope | [`docs/product/PRD.md`](../product/PRD.md) |
| Feature identities and dependencies | [`docs/registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md) |
| Business rules and state transitions | [`docs/registries/BUSINESS_RULE_REGISTRY.md`](../registries/BUSINESS_RULE_REGISTRY.md) |
| User journeys and terminal outcomes | [`docs/experience/JOURNEY_REGISTRY.md`](../experience/JOURNEY_REGISTRY.md) |
| As-built architecture | [`docs/ARCHITECTURE.md`](../ARCHITECTURE.md) |
| API contracts and data model | [`docs/engineering/API_CONTRACTS.md`](../engineering/API_CONTRACTS.md), [`DATABASE.md`](../engineering/DATABASE.md) |
| UI/UX design system | [`docs/experience/UI_UX_DESIGN_SYSTEM.md`](../experience/UI_UX_DESIGN_SYSTEM.md) |
| Security, testing and operations | [`SECURITY.md`](../quality/SECURITY.md), [`TESTING.md`](../quality/TESTING.md), [`OPERATIONS.md`](../quality/OPERATIONS.md) |
| Architecture decisions | [`docs/engineering/DECISIONS.md`](../engineering/DECISIONS.md) |
| Current work and gaps | [`IMPLEMENTATION_TRACKER.md`](../governance/IMPLEMENTATION_TRACKER.md), [`GAP_REGISTER.md`](../governance/GAP_REGISTER.md) |

BRD/SRS concerns are largely distributed across the SSOT, PRD, business-rule register, API contracts, database specification, security requirements and acceptance documentation. Do not create competing files that restate those sources. The canonical set and authority order are defined by [`docs/INDEX.md`](../INDEX.md).

The repository also contains a `blueprint/` and `archive/target-blueprint/` with a much larger intended product. Those are explicitly unratified proposals; they must not supersede the SSOT or silently expand the release.

## 4. Feature and functionality catalogue

The feature register is the canonical 173-feature identity inventory. The generated [feature catalogue](../mindmap/catalog/FEATURE_CATALOG.md) decomposes modules into smaller capabilities and links source, routes, data and tests. It should be regenerated from the current source before publishing fresh implementation counts. The feature register itself does not claim implementation status.

The following is a domain-level status summary, not a replacement feature register:

| Domain | Present implementation | Main gaps / limits |
|---|---|---|
| Identity and profiles | Registration, login/session, password reset, profile and settings flows | Sign-up email verification and MFA are not built; idle timeout is absent/accepted as a pilot risk |
| Career identity and evidence | Work history, evidence, reference flows, skill signals, verification and public proof | Some trust/referee decisions remain owner-gated; profile completeness is not a J-02 application gate |
| Jobs and employer setup | Job browsing, details, organizations, publishing and status controls | Full recruiter sourcing, org team/invite management and some job-management journeys lack complete web flows |
| Applications and ATS | Apply, track, recruiter pipeline and offer/hire status path | Draft autosave has a remaining page-close ordering race; offer terms/expiry are not a complete offer object; re-apply rule conflicts with BR-15 |
| Messaging and notifications | Durable threads/messages and notification center | Email delivery is not proven on a live sender; push/SMS are not implemented |
| Learning and credentials | Courses, enrolment, lessons, completion, challenge and certificates | Course authoring UI and broader learning-path/cohort journeys are incomplete; challenge evaluation is simulated, not a trusted isolated execution service |
| Resume, portfolio and import | Resume management, file-backed resume uploads, portfolio, JSON Resume and CSV import | Portfolio-to-evidence presentation is incomplete; PDF/DOCX/LinkedIn/GitHub import v2 is not built |
| Networking and community | Connection flows and selected alumni/referral APIs | Multiple capabilities are parked or API-only; complete referral, mentorship and group journeys are not reachable in the web UI |
| Reputation and market intelligence | Selected APIs and domain calculations | Important routes are parked; some reputation/salary/privacy thresholds still have open decisions |
| Admin, moderation and governance | Admin console, moderation reports/appeals, audit records and controls | Role/ownership authorization coverage is not represented by a complete machine-checkable matrix |
| Billing and subscriptions | Stripe adapter, Checkout/Portal/webhook and subscription persistence in code | Launch decision is free-only; billing is disabled by default and live acceptance is not a launch dependency |
| AI | Local heuristic/scaffold and consent/quota-related contracts | No remote model execution is established; BYO key/provider wiring is not a complete production AI service |
| Operations and integrations | PostgreSQL worker, email adapter, object-storage adapter, malware-scanning support, deployment and backup assets | Presence of assets does not prove configured provider, deployed host, successful delivery or restore |

### Important completion rule

A route, screen, service or database table is not a completed feature. Release acceptance must prove the complete user outcome, including role and ownership enforcement, durable state after restart, idempotent retries, failure/recovery states, notifications/audit, accessible responsive UI, and automated evidence tied to the candidate commit.

## 5. User journeys and flow audit

The 28 J-IDs are target journey contracts. They are not a passing E2E inventory. The current Journey Registry describes many as partial or unbuilt.

### Core release-candidate journeys

- **J-02 Apply → Track → Hire:** job discovery, application draft, submission, recruiter review, communication, decision and candidate outcome. The registry records selected implemented steps, but interview scheduling/scorecards are API-only or parked, offers are represented mainly as a status, and the full terminal path is not yet accepted end to end.
- **J-03 Post → Source → Hire:** organization and job publishing exist. Candidate sourcing/talent pools and the complete recruiter discovery experience are not a finished web journey.
- **J-04 Org Setup → Team → Launch:** organization creation and job publishing exist; membership management is available through an API, but the complete team/invite and administrator journey is not proven.
- **J-27 Hiring Manager → Assess → Hire → Track:** hiring-manager permission boundaries exist, but dedicated assessment/scorecard and post-hire tracking experiences remain incomplete.

### Broader portfolio

The Journey Registry describes J-01, J-05, J-06, J-17, J-19, J-20, J-21, J-22, J-24, J-26 and several other journeys as partial, API-only, parked or not built. Examples include no browser extension/offline sync journey, no agency/client billing model, no institution cohort/placement model, no creator payout flow, no feed/newsletter flow, no contest ranking flow and no peer-review assignment/rubric flow.

The next action is not to implement all 28 journeys indiscriminately. Approve the exact F-ID/J-ID release membership in PRD §8, then complete every accepted path to its documented terminal state.

## 6. Application architecture

### As-built topology

```mermaid
flowchart LR
  Browser["React 19 + Vite PWA"] --> Proxy["Caddy / static hosting"]
  Proxy --> API["Fastify 5 API (single writer)"]
  API --> Contracts["Zod contracts"]
  API --> Domain["Shared domain rules"]
  API --> PG[("PostgreSQL")]
  PG --> Worker["PostgreSQL-backed worker"]
  Worker --> Mail["Brevo adapter (opt-in)"]
  API --> Stripe["Stripe adapter (disabled by default)"]
  API --> Objects["Local / S3-compatible object storage"]
  Objects --> Scanner["ClamAV scanning"]
```

This is a pnpm workspace modular monolith, not a microservice system. The web app calls the Fastify API; the API composes contracts, domain rules, authorization, persistence and integrations; a separate worker claims background jobs from PostgreSQL.

### Architectural decisions to preserve

- React 19/TypeScript/Vite for the web client.
- Fastify 5/TypeScript for the API.
- PostgreSQL as the architecture-of-record database.
- Zod contracts and shared domain logic.
- One API writer per database, protected by an advisory lock.
- PostgreSQL-backed worker and explicit durability classification.
- Brevo as selected transactional-email provider.
- Stripe adapter retained, but free-only launch means do not simulate paid capability as live.
- Self-hosted Judge0 CE is the selected isolated-execution direction; do not enable scoring before a real isolated runner is provisioned and verified.
- Object storage is behind an adapter with malware scanning.

### Constraints and architecture debt

1. **Single writer:** exactly one API instance per database is the supported configuration. Horizontal API replicas are not established.
2. **Core versus long-tail persistence:** the core career loop persists to PostgreSQL, but numerous long-tail modules remain ephemeral, parked or partially durable. Read `apps/api/src/durability.ts` before claiming any module is persistent.
3. **Read-model architecture:** core read models are hydrated from SQL at boot and used in process; this is a deliberate transitional boundary, not a fully normalized multi-writer design.
4. **Search:** in-process matching exists; PostgreSQL full-text search is not an established runtime integration.
5. **Offline:** the PWA app-shell cache exists; offline data synchronization does not.
6. **AI:** no remote model execution is established in the as-built architecture.
7. **Observability:** logs/health checks exist, but metrics, tracing and actionable production alerts are not established as complete.
8. **Hosted database path:** Supabase migration history and adapter assets exist; live hosted schema/application state remains unverified and migration execution is owner-gated.
9. **API modularization:** route modules have been extracted from the large server file, but `server.ts` is still a remaining decomposition work item.
10. **Authorization traceability:** route-wide authorization is not yet represented by a complete machine-checkable role/ownership matrix (GAP-261).

## 7. UI/UX and design-system audit

### What exists

The application has React route pages and a shared UI package, with canonical tokens for colour, spacing, typography, radii and stacking. The visual language uses spruce/green semantic accents, ink text, paper backgrounds, IBM Plex Sans/Mono and Newsreader. The design system describes progressive disclosure, actionable empty states, recoverable errors, keyboard/focus behavior and WCAG 2.2 AA as the target.

The web route tree includes public landing, sign-up/sign-in/password recovery, job discovery/detail, public references and verification, plus authenticated dashboard, applications, profile/settings, evidence, import, goals, portfolio, resumes, network, learning/courses, career, notifications/messages, recruiter/hiring and admin pages.

### Design-target items not established as built

The design-system document's built-versus-target note identifies dark mode, mobile bottom navigation/bottom sheets, a desktop sidebar, a syncing state, and onboarding, skill explorer, recruiter search, interview, community and institution screen families as not built at its cited source checkpoint. The built navigation described there is a one-row header and overlay menu. Its canonical state and micro-interaction lists are specifications, not proof that every page implements them.

### Required design acceptance

For every release-scoped page, verify keyboard-only completion, visible focus, screen-reader names/status updates, contrast, error recovery, loading/empty/success/permission/restricted states, no horizontal overflow at 320px, 200% zoom/reflow, reduced motion, and real phone/tablet/desktop screenshots. Automated a11y checks do not replace manual assistive-technology verification.

## 8. Security, privacy and data integrity

### Positive foundations

The repository has server-side role/domain checks, httpOnly cookie session work, CSRF controls, input validation contracts, audit records, dependency/security suites, file scanning and explicit data-retention/erasure domain rules. Existing tests cover selected authorization, ownership, malformed input, rate-limit and privacy boundaries.

### Release-relevant unresolved issues

| Finding | Evidence / consequence | Required disposition |
|---|---|---|
| Main merge protection disabled | Main ruleset `25351558` is disabled, does not include `refs/heads/main`, and `main.protected` is false. A prior PR merged despite failing lint and skipping later CI. | Repository administrator must enable ruleset and required checks. [Issue #388](https://github.com/yhsomani/talentsphere-complete/issues/388). |
| Review fallback not configured | PR #393's Codex review hit the usage limit; `AI_GATEWAY_MODEL` is missing, so fallback cannot complete. | Owner must set a supported provider/model variable and verify exact-head artifacts. [Issue #390](https://github.com/yhsomani/talentsphere-complete/issues/390). |
| Incomplete route authorization matrix | Current documentation and sweeps do not declare/enforce role and ownership rules for every route. | Complete the route-to-policy contract and tests before treating authorization as fully audited (GAP-261). |
| Foreign-record 403/404 inconsistency | Some private portfolio/work-history/application records distinguish forbidden from nonexistent records. | Owner must decide the privacy policy before changing observable authorization behavior (GAP-291). |
| Application draft page-close race | API serializes writes by arrival, not client revision. A keepalive flush can overtake an older in-flight autosave; an older payload can then become the final write. | GAP-267 proposes a revision counter and lower-revision rejection. This is a public contract change and explicitly owner-gated; do not implement without approval. |
| Re-application cooldown conflict | BR-15 states a 90-day cooldown after terminal state, while the implementation and tests allow immediate reapplication after withdrawal/rejection. | Product owner must resolve GAP-290 and align SSOT, rule registry, implementation and PostgreSQL tests. |
| MFA and account email verification absent | Security documentation records these as accepted pilot risks; MFA and sign-up email verification are not built. | Re-evaluate before public launch; decide requirements and provider prerequisites. |
| Export/erasure and retention | Export is not yet a complete statutory workflow; legal text, counsel review, monitored privacy/security contacts and several retention periods remain outstanding. | Owner/counsel approval and real completion evidence required. |
| Data durability | A route or page may use in-memory state even where related schema tables exist. | Approve feature scope first; verify PostgreSQL round-trip, restart survival, isolation and idempotency for every included module. |

Authentication, authorization, privacy, retention, migrations and production changes are high-risk. The broad product request does not waive the root agent policy's approval requirements.

## 9. Testing and quality assurance

### Existing test architecture

- Vitest unit and integration/API tests.
- Dedicated API security suite.
- PostgreSQL persistence/concurrency/migration tests.
- Playwright browser E2E, accessibility and performance checks.
- Migration-integrity and architecture-boundary Node tests.
- GitHub Actions CI, documentation-governance and agent-governance workflows.

The latest independently measured full local suite recorded by `TESTING.md` is historical: at `e2fac96` on 2026-12-09 it reported 1,817 passed plus one expected failure, PostgreSQL 116/116, migration tests 5/5 and Playwright 338/338. It is not a measurement of current `main`.

At the audit snapshot, main CI run [50661928396](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928396) was still in progress: Dependency audit passed; Verify had reached End-to-end, accessibility and performance. Therefore the final result for `d631536` was **pending**, not passed. The prior main SHA `05997f2` had passed Verify and Dependency audit, but that result does not transfer automatically to a later commit.

### Coverage gaps

- A test suite's existence does not prove every feature, role or terminal journey is tested.
- The test documentation records incomplete end-to-end coverage for the full set of 28 journeys.
- Performance checks are gross-regression guards, not ratified SLO budgets; database query counts and queue age are not measured as release budgets.
- Automated accessibility is not a manual screen-reader test.
- Clean-database migration CI does not satisfy the populated-database migration rehearsal.
- Test doubles do not prove live Brevo, Stripe, object storage or Judge0 acceptance.
- CI success is not deployment, recovery or production evidence.

## 10. Documentation and project governance

### Existing governance structure

The root `AGENTS.md` is the shared authority. `CLAUDE.md`, `GEMINI.md`, Copilot instructions and scoped `AGENTS.md` files are adapters or task-specific supplements. The repository has scripts and CI checks for agent-governance and documentation-governance validation. The documentation index defines the authority order and discourages duplicate sources of truth.

### Remaining governance risks

- The documentation is very large. Dated reports and generated diagrams are easy to mistake for current facts unless their source SHA is checked.
- The 173-feature register is an inventory, not a release commitment; its status must be tied to current code and tests.
- The owner-gated BR-249..BR-254 identifier/rule mapping remains unresolved; no mapping should be invented.
- The document authority/registry proposals are not ratified replacements for current `GOVERNANCE.md`.
- Scoped agent adapters were inspected, but actual file-loading behavior for every external agent runtime was not empirically exercised in this pass.
- The branch ruleset is disabled, so repository policy is not technically enforced at the merge boundary.

Keep one canonical owner per subject. Update the owning document, then its index, evidence references and generated views. Do not create parallel PRD/SRS/feature/rule copies.

## 11. Prioritized implementation and acceptance roadmap

This roadmap coordinates existing tracker items/issues; it does not create a second backlog or approve new release scope.

### P0 — unblock trustworthy delivery

1. **Protect main:** owner/admin activates the Main ruleset for `refs/heads/main`, makes CI and dependency audit required, chooses whether agent/doc checks are mandatory, and proves failing checks block a test PR. (T-085, GAP-263, issue #388.)
2. **Prove transactional email:** configure Brevo account, sender DNS and secrets; verify real staging email for password-reset and referee templates, expiry, retry and redaction. (T-001, issue #44.)
3. **Complete privacy/legal operations:** counsel approves privacy/terms, retention and erasure wording; publish real monitored privacy/security contacts; verify erasure completion against approved clocks. (T-002, issue #45.)
4. **Rehearse migration 00043:** use only an owner-authorized restored populated copy; record checksum, collision analysis, backfill, constraints, row effects and recovery. Never rehearse on production. (T-003, issue #46.)
5. **Deploy and recover staging:** provision the approved Oracle configuration and separate worker, execute smoke tests, verify file scanning and backup, perform a database+file restore drill. (T-004, issue #47.)

### P1 — finish only the approved beta/core loop

6. Ratify exact F-ID and J-ID membership in PRD §8.
7. Complete J-02, J-03, J-04 and dependent J-27 acceptance contracts across browser flows, roles, retries, persistence, notifications and terminal outcomes.
8. For every approved feature, prove persistence or keep it parked/visibly ephemeral. Do not make every route durable by default. (T-010, issue #48.)
9. Provision the isolated Judge0 runner and finalize assessment trust/scoring rules before enabling real scoring. (T-013, issue #49.)
10. Repair exact-head independent review fallback by configuring a currently supported `AI_GATEWAY_MODEL`; do not weaken fail-closed SHA/base verification. (Issue #390.)

### P2/P3 — after owner decisions and release needs

11. Resolve the application-draft ordering contract (GAP-267), BR-15 cooldown conflict (GAP-290), foreign-record privacy response policy (GAP-291) and route authorization matrix (GAP-261).
12. Close remaining module durability work, route-module decomposition, error-branch assertion gaps and documentation/identifier reconciliation through the existing tracker.
13. Add SLO budgets, database/queue metrics, alert routing, a manual assistive-technology audit and a tested rollback procedure before broader growth.

### Acceptance traceability

For each approved feature, require:

`PRD scope → F-ID → J-ID → user story/use case → BR-ID → preconditions → UI action → API contract → authorization → state transition → persistence → notification/audit → retry/failure/recovery → automated assertions → exact CI evidence → staging acceptance`.

A release gate is PASS only when its evidence names the exact candidate SHA and environment. An implementation status, route smoke or green CI alone is insufficient.

## 12. Changes made by this audit

This audit adds this dated report and updates the documentation index and current evidence pointers. It does **not** change application code, database schema, migrations, authentication/authorization behavior, secrets, billing policy, production configuration or release scope. No external owner-only action has been marked complete.

The next implementation change should target a verified, in-scope defect that can be addressed within the root agent policy's risk class. The currently documented application-draft race requires a contract revision and owner approval; branch protection, repository variables, legal approval, provider setup, populated-database rehearsal and staging/restore are owner/admin actions.

## 13. Final audit status

**Overall: PARTIAL.** Product definition, architecture, feature inventory, journeys, design system, mind maps, documentation, testing infrastructure and governance are substantially present. Full release-scope ratification, complete journey implementation, all-route security proof, durable implementation of approved modules, independent review enforcement and operational production acceptance are not complete.

**Release verdict: NOT READY.** Do not declare the platform production-ready until all owner and technical gates in [`OPERATIONS.md` §8](../quality/OPERATIONS.md#8-release) pass against the exact release candidate.

## 14. Main-branch revalidation supplement — 2026-12-21

This section revalidates selected repository, governance and CI facts after PR #398. It supplements the 2026-12-20 audit; it does not claim a new line-by-line semantic audit of every document or feature.

**Exact baseline:** `main` at `6b5c7a2af98db96a4d4f193f592cb2ec94617216`, Git tree `91db1dcfdd37b4c859ac6f95dd08403186863127`. The recursive Git tree contains 1,131 tracked entries. The `docs/` subtree contains 223 tracked files, including 205 Markdown/MDX files; the repository contains 242 Markdown/MDX files in total. The `docs/` inventory also contains 6 JSON, 7 Python, 2 CSV, 1 DOT and 2 MJS files across 28 directory entries. These figures match the 2026-12-21 tracked-tree inventory in [DOCUMENTATION_INVENTORY.md](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md); no count correction or file disposition is justified by this recheck.

### Repository and instruction governance

- No open pull requests were returned at the baseline inspection.
- All 19 tracked root/scoped instruction entry points (root policy, tool adapters and nested `AGENTS.md`/`CLAUDE.md` files) were checked for their authority references and scope. Root `AGENTS.md` remains the shared policy. Nested `AGENTS.md` files add subsystem-specific requirements; tool adapters direct agents back to the root policy. The two Claude specialist agent definitions are read-only QA/security roles. The canonical `.agents/skills/` and Claude mirror trees share the same Git tree object. No conflicting permission or merge authority was identified in the inspected instruction material.
- This is a repository-text check only. The actual instruction-loading behavior of every external agent host was not empirically exercised.
- The proposed `DOCUMENT_AUTHORITY.md` and `DOCUMENT_REGISTRY.md` remain proposals. This recheck does not ratify them or displace `GOVERNANCE.md`, `INDEX.md` or root `AGENTS.md`.

### Specific control verification

- **Codex fallback signal (issue [#279](https://github.com/yhsomani/talentsphere-complete/issues/279)):** the current workflow requires the Codex connector identity and an explicit usage-limit notice, validates exactly one `Reviewed head` and `Reviewed base` against the live PR head/base, requires the preceding request marker, and rechecks the PR revision before proceeding. The regression test covers matching, stale, missing, malformed and conflicting SHA signals. The current-main CI run executed `Verify Codex usage-limit signal binds exact head and base` successfully. Issue #279 remains open; this report does not claim its required independent review or issue closure.
- **Main-branch protection (issue [#388](https://github.com/yhsomani/talentsphere-complete/issues/388)):** GitHub's branch endpoint still reports `main.protected=false`. The required ruleset configuration is therefore not verified as enforced. This is a repository-admin action, not a change that can be represented as completed by editing documentation.
- **Owner/operations gates:** issues [#44](https://github.com/yhsomani/talentsphere-complete/issues/44) (Brevo sender and mailbox proof), [#45](https://github.com/yhsomani/talentsphere-complete/issues/45) (legal/privacy approval and erasure evidence), [#46](https://github.com/yhsomani/talentsphere-complete/issues/46) (populated-database migration rehearsal), and [#47](https://github.com/yhsomani/talentsphere-complete/issues/47) (staging and restore drill) remain open P0 owner/operations gates. P1 follow-ups [#48](https://github.com/yhsomani/talentsphere-complete/issues/48), [#49](https://github.com/yhsomani/talentsphere-complete/issues/49) and [#390](https://github.com/yhsomani/talentsphere-complete/issues/390) remain open for owner-approved durability scope, isolated assessment execution, and AI Gateway model configuration respectively.

### CI evidence at the baseline

For main commit `6b5c7a2af98db96a4d4f193f592cb2ec94617216`, GitHub run [50671309343](https://github.com/yhsomani/talentsphere-complete/actions/runs/50671309343) showed the dependency audit passing. In the `Verify (lint, types, tests, build, E2E)` job, Prettier lint, workflow YAML validation, typecheck, the unit/integration/security suite, migration-history guard, architecture rules, hosted-Supabase incompatibility guard, clean-database migrations, schema preflight, PostgreSQL persistence tests, and browser-bundle secret scan had completed successfully. The final Playwright E2E/accessibility/performance step was still **in progress** at capture time; the job is not recorded as passed here. The documentation-governance and agent-governance checks for the same main SHA completed successfully. The Codex review request itself was skipped, and Claude/AI Gateway fallback jobs were skipped; no independent review pass is claimed.

A local clone/build was not run in this audit context: `git ls-remote https://github.com/yhsomani/talentsphere-complete.git HEAD` failed because the local shell could not resolve `github.com`. Hosted check-run status above is the available execution evidence, not a substitute for a completed current-PR run.

### Implementation disposition and remaining limits

No application behavior, public contract, database schema, migration, production configuration, credential, billing policy or release scope was changed. The previously identified application-draft ordering issue remains gated on a contract decision and owner approval under the repository's risk policy. The current release scope still requires explicit feature/journey ratification; the feature inventory is not a release commitment. No product capability is promoted to complete or production-ready by this supplement.

No document was deleted, renamed or moved. The existing SSOT, PRD, feature/business-rule/journey registries, architecture record, quality documents, governance registers and historical/archive boundaries already define the intended sources of truth. Rewriting them wholesale or deleting retained material without the required semantic/dependency review would add risk rather than remove duplication.

**Revalidated status: PARTIAL — release NOT READY.** The repository structure, documentation counts and selected governance controls were rechecked; product acceptance, independent review enforcement, branch protection and owner-controlled operational evidence remain incomplete. The scope of this supplement is deliberately bounded and is not a claim that all 242 Markdown/MDX files or all product features received line-by-line semantic review.

## 15. Local execution and remediation supplement — 2026-12-21

Baseline: `main` at `8a17cd2` (merge of PR #399), working branch `claude/nifty-heisenberg-13tj80`. This supplement closes the limit recorded in §14 ("a local clone/build was not run") and records the changes made in the same pass.

### What was executed

Every suite was run locally; the exact commands and counts are in [TESTING.md, "Latest measured run (2026-12-21)"](../quality/TESTING.md). In summary: install, typecheck, lint, build, all Vitest suites (1,879 passed plus 1 expected failure), PostgreSQL 118/118 on a throwaway database, the `scripts/tests` node suites, the three documentation/agent governance validators and Playwright 361/361 all passed. The only failure seen was environmental: the preinstalled Chromium build differs from the one the pinned Playwright expects, which a throwaway config outside the repository worked around.

### Findings acted on

| ID | Finding | Evidence | Severity | Disposition |
| --- | --- | --- | --- | --- |
| AUD-21-01 | Every rejected (4xx) or failed (5xx) API request was logged as a JSON line with the `reqId` key twice: Fastify's per-request logger already binds `reqId`, and the global error handler passed it again. Strict JSON log parsers reject or misread a line with duplicate keys, so exactly the lines an operator needs during an incident were the malformed ones. | Integration log output at `8a17cd2` (`"reqId":"req_…","reqId":"req_…"`); `apps/api/src/server.ts` `logRejected` and the three `API request failed` calls | Medium (observability) | FIXED: the handler no longer repeats `reqId`. Regression test `tests/integration/request-log-fields.test.ts` fails on the old code (two `"reqId":` keys) and passes after. `buildApp` gained a `logStream` test seam (overrides only); no route, response body or public contract changed. R1. |
| AUD-21-02 | `deploy/oracle/README.md` was stale against the compose files (GAP-272): no mention of the `clamav` service, `files_data`, `FILE_STORAGE`, `BILLING_MODE=stripe`, or which services already define health checks; `NEW_SUPABASE_PROJECT.md` asked to "implement" scheduled erasure that ADR-044 already built. | GAP-272 row; `deploy/oracle/compose.yaml`; `deploy/coolify/compose.yaml`; ADR-039; ADR-044 | Low | FIXED (documentation only; no compose, Dockerfile or configuration change). GAP-272 marked FIXED and the register summary recounted by hand. R0. |

### Considered and deliberately not changed

- **Route-level code splitting** (the web build warns about a 512 kB chunk): GAP-278 records the owner's 2026-12-14 decision to keep one script so every screen opens offline. Not reopened.
- **Unvalidated moderation queue filters** (`GET /api/v1/moderation/reports`): unknown values only narrow the list to nothing, behind moderator authority; no defect.
- **Owner-gated items** — GAP-261 (route authorization matrix), GAP-264/GAP-291 (403 vs 404 policy), GAP-267 (draft ordering contract), GAP-290 (BR-15 cooldown), GAP-214 (RLS), GAP-263 (branch protection), issues #44–#49 and #390: each needs an owner decision, a migration, a public contract change or an external action that AGENTS.md reserves for the owner. None was implemented.
- **Documentation restructuring**: the SSOT, index, authority registry and governance registers already assign one owner per subject (§14). Moving or merging documents would break the generated mind map's references and the retained archive (decision D1) for no verified accuracy gain.

### Status

**PARTIAL — release NOT READY.** The repository builds and its full automated suite passes locally at this commit, and two verified defects were fixed. Product acceptance, staging, live-provider evidence, branch protection and the owner decisions above remain open, as in §13–§14. Snapshot views derived earlier (for example `docs/architecture/VERIFICATION_AND_GAPS.md` and the generated mind map) still show GAP-272 as open until they are regenerated.

### Follow-up (2026-12-21, after PR #400 merged at `dd1a8cb`)

- The mind map was regenerated with the documented pipeline from a fresh throwaway-copy test run at `dd1a8cb` (Vitest 1,880, PostgreSQL 118, Playwright 361, all passed). Its validation report now passes 16/16, `scripts/tests/test_docgraph.py` passes, and `docs/architecture/VERIFICATION_AND_GAPS.md` shows GAP-272 as fixed (hand-updated row; that view's other figures stay at its `05ef130b` basis).
- Agent instructions were corrected against source: `packages/domain/src/auth.ts` reads `TOKEN_SECRET` as well as the password work factor from `process.env`, and `pnpm lint` also runs the architecture-boundary check (root and `packages/domain` `AGENTS.md`, `README.md`). The mind-map generator's README text no longer says AGENTS.md forbids installs.
- **Document coverage of this pass (all 242 tracked Markdown/MDX files, by authority class).** Historical (`docs/archive`, `docs/history`, `docs/reports`: 69) were not rewritten, as `GOVERNANCE.md` §1 and §7 require; their local links are checked by `scripts/documentation_integrity.py` (0 issues). Generated (`docs/mindmap`: 37) were regenerated through their generator. Proposal (`docs/blueprint`: 49) describes intended behaviour and was checked for links only. The 87 living documents (root, `docs/` canonical and specialist files, agent adapters, skills and nested `AGENTS.md`) were swept mechanically against source for: cited repository paths, `pnpm` scripts, `node`/`python` script files, `/api/v1` routes, `name()` functions, environment-variable names, `path:line` ranges, F-/BR-/J-/GAP-/T- identifiers, "current main" statements, numeric claims and index reachability. Dispositions: every path that no longer exists is a "former file" provenance note; every route not registered in source is SSOT intent, a `TRANSFORMATION_PLAN.md` proposal or a rejected ADR alternative; unmatched identifiers are the legacy spellings that §2 says to preserve until C-9 (for example `BR-40`/`BR-41` in the dated system-model record) or owner-gated IDs (BR-249..BR-254); unmatched upper-case names are status vocabulary or retired variables that are labelled as retired. Corrected: the `auth.ts` environment reads and `pnpm lint` scope (root and domain `AGENTS.md`, `README.md`), stale "current main" pointers, the execution-snapshot commit, the GAP-272 view row, the mind-map README text (through its generator), and `.claude/agents/qa-reviewer.md`, whose read-only tool list contradicted an instruction to execute checks. A mechanical sweep is not a line-by-line semantic review of every sentence; contradictions between intent and as-built text stay with the owner.
- **Claim-by-claim review of the as-built references (2026-12-21).** Each factual statement in `ARCHITECTURE.md`, `API_CONTRACTS.md` (every route row: route exists, named schema exists, storage label matches `durability.ts`), `DATABASE.md` (every named table/identifier), `SECURITY.md` (controls table and present-tense claims), `OPERATIONS.md` (operational numbers and probes), `PRICING.md` (every price, AI limit and job limit), `APP_FLOW.md` (route list), `CODE_REVIEW_SPEC.md` (workflow retry/poll numbers), `CODE_STYLE.md`, `HOSTED_SUPABASE.md` and the route table of `system-model/06-route-authorization.md` was checked against source. Stale statements corrected: maintenance mode (refuses writes since CF-42), AI quota (follows entitlements), Reticle (optional, C-12), `/ready` routing (GAP-100 closed), skill freshness and graph durability (ADR-040), the dependency-audit result (now 1 moderate, dated), undated "current" counts and baselines, and the ADR-035..048 verification note. `scripts/documentation_integrity.py` skipped every link whose text is a code span; that is fixed with a regression test, and `docs/architecture/tools/build_architecture.py` now performs the edge check it reported. Intent and plan documents (`SSOT.md`, `PRD.md`, `TRANSFORMATION_PLAN.md`, `TARGET_ARCHITECTURE.md`, registries) describe intended behaviour and were checked for references and identifiers only; differences between them and the code are owner decisions.
