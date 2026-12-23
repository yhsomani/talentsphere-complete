# TalentSphere documentation

Start here. Every document is listed once, with the question it answers. Links are relative to this file.

## Start here

| I want to… | Read |
| --- | --- |
| set up and run the project | [README](../README.md) |
| know what the product is, what is in the first release and what comes next | [PRD](product/PRD.md) |
| know what is built and which rules the code must follow | [ARCHITECTURE](ARCHITECTURE.md) |
| know if a feature is built, and when it is good enough | [Feature status](registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) and [acceptance criteria](registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features) |
| pick up work | [Implementation tracker](governance/IMPLEMENTATION_TRACKER.md) |
| know what is wrong or missing | [Gap register](governance/GAP_REGISTER.md#status-summary-2026-12-23) |
| know what must be true before launch | [Launch list](quality/OPERATIONS.md#launch-list) |
| work here as a coding agent | [AGENTS.md](../AGENTS.md), then [Task context paths](#task-context-paths) |

## Subjects and owners

One document owns each subject. The others link to it.

### Product and experience

| Document | Owns |
| --- | --- |
| [product/PRD.md](product/PRD.md) | Product summary, the approved first release, the roadmap, parked features |
| [SSOT.md](SSOT.md) | The long-term intent: purpose, users, modules, feature contracts, target design. Large: search for the ID or heading |
| [registries/FEATURE_REGISTRY.md](registries/FEATURE_REGISTRY.md) | Features F-01 to F-173: identity, dependencies, status, acceptance criteria |
| [registries/BUSINESS_RULE_REGISTRY.md](registries/BUSINESS_RULE_REGISTRY.md) | Rules BR-01 to BR-248, which of them the first release leaves out, and the state tables read from the code |
| [experience/JOURNEY_REGISTRY.md](experience/JOURNEY_REGISTRY.md) | User journeys J-01 to J-28 and the steps that are built |
| [experience/UI_UX_DESIGN_SYSTEM.md](experience/UI_UX_DESIGN_SYSTEM.md) | Routes, navigation, screen states, design tokens, components, accessibility, wording |
| [PRICING.md](PRICING.md) | Plans, prices, and which limits the code enforces |

### Engineering

| Document | Owns |
| --- | --- |
| [ARCHITECTURE.md](ARCHITECTURE.md) | The architecture as built: boundaries, invariants, limits |
| [engineering/DECISIONS.md](engineering/DECISIONS.md) | Decisions: ADR-015 to ADR-052, the two early ADR series, and TPD-01 to TPD-11 |
| [engineering/API_CONTRACTS.md](engineering/API_CONTRACTS.md) | All 297 routes, who may call each one, errors and retries |
| [engineering/DATABASE.md](engineering/DATABASE.md) | Tables, migrations, data lifecycle |
| [engineering/HOSTED_SUPABASE.md](engineering/HOSTED_SUPABASE.md) | The hosted Supabase adapter and how far it is behind |
| [engineering/CODE_STYLE.md](engineering/CODE_STYLE.md) | Code conventions |
| [engineering/CODE_REVIEW_SPEC.md](engineering/CODE_REVIEW_SPEC.md) | How a change is reviewed and when it may merge |

### Quality and operations

| Document | Owns |
| --- | --- |
| [quality/SECURITY.md](quality/SECURITY.md) | Security controls, risks, sessions, privacy record |
| [quality/TESTING.md](quality/TESTING.md) | Test strategy, latest full run, tests for each release feature, CI |
| [quality/OPERATIONS.md](quality/OPERATIONS.md) | Launch list, incidents, runbooks, backups, alerts, configuration |
| [deploy/oracle/README.md](../deploy/oracle/README.md), [RECOVERY.md](../deploy/oracle/RECOVERY.md), [NEW_SUPABASE_PROJECT.md](../deploy/oracle/NEW_SUPABASE_PROJECT.md) | Staging on Oracle, backup and restore checks, and a new Supabase project. Kept beside the files they operate |

### Governance

| Document | Owns |
| --- | --- |
| [governance/GOVERNANCE.md](governance/GOVERNANCE.md) | Rules for documents, identifiers and status words |
| [governance/GAP_REGISTER.md](governance/GAP_REGISTER.md) | Open gaps, unfinished engineering steps, open conflicts |
| [governance/IMPLEMENTATION_TRACKER.md](governance/IMPLEMENTATION_TRACKER.md) | Unfinished work items |
| [governance/IDENTIFIER_CROSSWALK.md](governance/IDENTIFIER_CROSSWALK.md) | Which document owns each ID series, and numbers used twice |

## Which roadmap to use

[PRD §8](product/PRD.md#8-ga-scope) is the only product roadmap. It sets no dates. The tracker says what to work on now, [GAP_REGISTER §3](governance/GAP_REGISTER.md#3-roadmap) lists engineering steps (R-01 to R-83), and [OPERATIONS §8](quality/OPERATIONS.md#launch-list) lists what a launch needs. Phase numbers in SSOT §23 and the feature registry (Ph0 to Ph10) are history.

## Authority order

When two documents disagree:

1. **What exists:** the code, then [ARCHITECTURE](ARCHITECTURE.md).
2. **What is intended:** [SSOT](SSOT.md), through the owner of the subject in the tables above. A later accepted decision in [DECISIONS](engineering/DECISIONS.md) replaces what it names.
3. **History:** everything under "Reports" and "History" below. It shows what happened, never the current state.

[GOVERNANCE §1](governance/GOVERNANCE.md#1-authority) has the full rule. Unsettled conflicts are in [GAP_REGISTER §4](governance/GAP_REGISTER.md#4-open-conflicts). Do not settle one by assumption.

## Task context paths

Load the row that matches the task, then search the [gap register](governance/GAP_REGISTER.md) and the [tracker](governance/IMPLEMENTATION_TRACKER.md) for the area. Read the tests before saying that a behaviour exists. [AGENTS.md](../AGENTS.md) defines R0 to R4; a row without a tag is not lower risk, and personal data is always R3.

| Task | Rules and intent | Code | Tests |
| --- | --- | --- | --- |
| Sign-in and permissions (R3) | [SECURITY](quality/SECURITY.md); [who may call a route](engineering/API_CONTRACTS.md#who-may-call-a-route); [BUSINESS_RULE_REGISTRY](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/auth.ts`; `apps/api/src/session-cookie.ts` | `tests/security`; `tests/integration/auth-profile.test.ts`; `tests/unit/web-session-cookie.test.ts` |
| Profiles | [FEATURE_REGISTRY](registries/FEATURE_REGISTRY.md); [JOURNEY_REGISTRY](experience/JOURNEY_REGISTRY.md) | `packages/domain/src/profile.ts`; `apps/web/src/pages/ProfilePage.tsx` | `tests/e2e` |
| Jobs | [FEATURE_REGISTRY](registries/FEATURE_REGISTRY.md); [BUSINESS_RULE_REGISTRY](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/jobs.ts`; `apps/api/src/job-template-routes.ts`; `apps/api/src/saved-job-routes.ts`; `apps/web/src/pages/JobsPage.tsx` | `tests/integration`; `tests/e2e` |
| Applications and hiring | [BUSINESS_RULE_REGISTRY](registries/BUSINESS_RULE_REGISTRY.md); [JOURNEY_REGISTRY](experience/JOURNEY_REGISTRY.md) | `packages/domain/src/applications.ts`; `apps/api/src/application-draft-routes.ts`; `apps/api/src/interview-routes.ts`; `apps/web/src/pages/HiringJobPage.tsx` | `tests/e2e` |
| Learning and assessments | [FEATURE_REGISTRY](registries/FEATURE_REGISTRY.md); [BUSINESS_RULE_REGISTRY](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/lms.ts`; `packages/domain/src/assessment.ts`; `apps/api/src/challenge-routes.ts` | `tests/integration` |
| Messages and notifications | [BUSINESS_RULE_REGISTRY](registries/BUSINESS_RULE_REGISTRY.md); [OPERATIONS](quality/OPERATIONS.md) | `packages/domain/src/messaging.ts`; `packages/domain/src/notifications.ts`; `apps/api/src/notification-routes.ts`; `apps/worker/src/email` | `tests/integration` |
| Billing (R3) | [PRICING](PRICING.md); [SECURITY](quality/SECURITY.md) | `packages/domain/src/billing.ts`; `packages/domain/src/stripe-billing.ts`; `apps/api/src/billing-stripe.ts`; `apps/api/src/stripe-gateway.ts` | `tests/integration/billing.test.ts`; `tests/integration/stripe-billing.test.ts`; `tests/pg/billing.test.ts`; `tests/e2e/checkout-idempotency.spec.ts` |
| Search | [FEATURE_REGISTRY](registries/FEATURE_REGISTRY.md) | `apps/api/src/search-routes.ts`; `packages/domain/src/search.ts` | `tests/integration/search.test.ts` |
| AI | [SECURITY](quality/SECURITY.md); [API_CONTRACTS](engineering/API_CONTRACTS.md) | `packages/domain/src/ai-gateway.ts`; `apps/api/src/ai-routes.ts` | `tests/integration/ai-gateway.test.ts`; `tests/e2e/messaging-notifications-ai.spec.ts`; `tests/security/injection-defenses.test.ts` |
| Security and privacy (R3) | [SECURITY](quality/SECURITY.md); [DECISIONS](engineering/DECISIONS.md) | `packages/domain/src/input-security.ts`; `packages/domain/src/log-redaction.ts`; `apps/api/src/log-safety.ts` | `tests/security` |
| Database and migrations (R3) | [DATABASE](engineering/DATABASE.md); [HOSTED_SUPABASE](engineering/HOSTED_SUPABASE.md) | `supabase/migrations`; `scripts/migrate.mjs` | `tests/pg`; `scripts/tests/migration-integrity.test.mjs` |
| Background jobs | [OPERATIONS](quality/OPERATIONS.md); [DATABASE](engineering/DATABASE.md) | `apps/worker/src/claim.ts`; `apps/worker/src/loop.ts`; `apps/worker/src/queue.ts`; `packages/domain/src/background-jobs.ts` | `tests/integration`; `tests/pg` |
| Screens | [UI_UX_DESIGN_SYSTEM](experience/UI_UX_DESIGN_SYSTEM.md); [JOURNEY_REGISTRY](experience/JOURNEY_REGISTRY.md) | `apps/web/src`; `packages/ui/src` | `tests/e2e` |
| API | [API_CONTRACTS](engineering/API_CONTRACTS.md); [CODE_STYLE](engineering/CODE_STYLE.md) | `packages/contracts`; `apps/api/src/server.ts`; `apps/api/src/durability.ts` | `tests/integration` |
| Deployment (R3/R4) | [OPERATIONS](quality/OPERATIONS.md); [HOSTED_SUPABASE](engineering/HOSTED_SUPABASE.md) | `deploy`; `scripts/release-preflight.mjs` | `tests/security/deploy-uploads.test.ts`; `.github/workflows/ci.yml` |
| Documentation | [GOVERNANCE](governance/GOVERNANCE.md); [IDENTIFIER_CROSSWALK](governance/IDENTIFIER_CROSSWALK.md) | `scripts/docs_governance.py`; `scripts/documentation_integrity.py` | `scripts/tests/test_docs_governance.py`; `scripts/tests/test_documentation_integrity.py` |
| Code review | [CODE_REVIEW_SPEC](engineering/CODE_REVIEW_SPEC.md); [AGENTS.md](../AGENTS.md) | `.github/workflows/agent-review-gate.yml`; `.github/workflows/claude-fallback-review.yml`; `scripts/verify-claude-fallback-artifact.sh` | `scripts/tests/verify-claude-fallback-artifact.test.mjs` |

## Agent instructions and governance

[Repository-root AGENTS.md](../AGENTS.md) is the shared authority for permissions, risk classes, approval, validation and merge rules. Nested files only add to it. Host adapters, skills, reviewer prompts and workflows link to it and have no authority of their own.

| Scope | File |
| --- | --- |
| API, web and worker | [apps/api/AGENTS.md](../apps/api/AGENTS.md); [apps/web/AGENTS.md](../apps/web/AGENTS.md); [apps/worker/AGENTS.md](../apps/worker/AGENTS.md) |
| Packages, tests, migrations | [contracts](../packages/contracts/AGENTS.md); [domain](../packages/domain/AGENTS.md); [tests](../tests/AGENTS.md); [SQL migrations](../supabase/migrations/AGENTS.md) |
| Host adapters | [Claude](../CLAUDE.md); [Gemini](../GEMINI.md); [Copilot](../.github/copilot-instructions.md); [Cursor](../.cursor/rules/repository.mdc) |
| Claude reviewers and commands | [QA reviewer](../.claude/agents/qa-reviewer.md); [security reviewer](../.claude/agents/security-reviewer.md); [Reticle command](../.claude/commands/reticle.md) |
| Skills | [autonomous engineering](../.agents/skills/autonomous-engineering/SKILL.md); [autofix](../.agents/skills/autofix/SKILL.md); [CodeRabbit review](../.agents/skills/code-review/SKILL.md) with [auth recovery](../.agents/skills/code-review/references/auth-recovery.md) and [CLI workflows](../.agents/skills/code-review/references/cli-workflows.md). `.claude/skills/` is an identical mirror |
| Tool settings | [Claude](../.claude/settings.json); [Gemini](../.gemini/settings.json) |
| Workflows | [agent governance](../.github/workflows/agent-governance.yml); [review gate](../.github/workflows/agent-review-gate.yml), which runs from the default branch on `workflow_run`; [Codex review](../.github/workflows/codex-review.yml); [Claude fallback](../.github/workflows/claude-fallback-review.yml); [Gateway fallback](../.github/workflows/gateway-fallback-review.yml); [ready after CI](../.github/workflows/ready-after-ci.yml) |
| Checks | [agent governance validator](../scripts/validate-agent-governance.mjs); [fallback artifact check](../scripts/verify-claude-fallback-artifact.sh) |

## Reports

Each report describes the repository on its date. A finding is current only if the gap register, the code or a test confirms it. Rules for the folder: [reports/README.md](reports/README.md).

| Report | Contents |
| --- | --- |
| [Documentation audit, 2026-12-22](reports/DOCUMENTATION_AUDIT_2026-12-22.md) | Contradictions, merges, code against documents |
| [Repository and product audit, 2026-12-20](reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md) | Product, journeys, architecture, security, release blockers |
| [Journey audit by hand, 2026-12-15](reports/MANUAL_JOURNEY_AUDIT_2026-12-15.md) | Sign-in, hiring and permission journeys in a browser |
| [Engineering audit, 2026-12-02](reports/ENGINEERING_AUDIT_2026-12-02.md) | Route permissions and privacy findings (GAP-217 to GAP-224) |
| [Specialist council, 2026-12-02](reports/SPECIALIST_COUNCIL_2026-12-02.md) | Erasure acceptance criteria, owner decisions D1 to D7 |

Older reports: [remediation audit 2026-12-08](reports/REMEDIATION_AUDIT_2026-12-08.md), [AI tooling audit](reports/AI_ECOSYSTEM_AUDIT_2026-12-09.md), [documentation remediation](reports/DOCUMENTATION_REMEDIATION_2026-12-19.md) and its [baseline](reports/DOCUMENTATION_REMEDIATION_BASELINE.md), [file dispositions](reports/DOC_DISPOSITION_2026-12-15.md), [decision D1](reports/D1_ARCHIVE_DECISION_2026-12-15.md), [council audit 2026-12-01](reports/COUNCIL_AUDIT_2026-12-01.md), [documentation audit 2026-11-30](reports/DOCS_AUDIT_2026-11-30.md), [Free for Developers review](reports/FREE_FOR_DEV_REVIEW_2026-11-27.md), [duplicate scan](reports/DOC_DEDUP_2026-11-25.md), [October audits](reports/AUDITS_2026-10.md), [October repository state](reports/REPOSITORY_STATE_2026-10.md), [feature status](reports/FEATURE_STATUS_2026-10-21.md), [plan](reports/FEATURE_PLAN_2026-10-21.md), [traceability](reports/FEATURE_TRACEABILITY_MATRIX.md), [improvement program](reports/IMPROVEMENT_PROGRAM_2026-10-10.md), and the evidence ledger [part 1](reports/AUDIT_EVIDENCE_2026-10-21.md) and [part 2](reports/AUDIT_EVIDENCE_2026-10-21_PART2.md).

## History and unapproved proposals

None of this is current. Open one only when something points to it.

| Where | What |
| --- | --- |
| [history/CLOSED_WORK.md](history/CLOSED_WORK.md) | Closed gaps, finished tasks, settled conflicts, word for word |
| [history/PROJECT_HISTORY.md](history/PROJECT_HISTORY.md) | How the project got here, up to October 2026 |
| [history/consolidated-2026-12/](history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md) | Text moved out of the living documents in December 2026 |
| [archive/REMOVED_FILES.md](archive/REMOVED_FILES.md) | Every removed path, where its content went, and how to read it from Git |
| [archive/target-blueprint/](archive/target-blueprint/README.md) | The first redesign blueprint, never approved ([rules](archive/README.md)) |
| [blueprint/](blueprint/README.md) | A wider product definition with 30 modules, never approved |
| [mindmap/](mindmap/README.md) | A frozen map of the code at `e5c598a` (2026-12-21) |

## Layout

Project documents live under `docs/`. These stay outside because a tool reads them from a fixed path: `README.md`, `AGENTS.md` and its nested copies, `CLAUDE.md`, `GEMINI.md`, the files in `.github/`, `.cursor/`, `.claude/` and `.agents/`, and the runbooks in `deploy/oracle/`.

- Documents keep their names and paths. Applied migrations, tests and the review workflows cite them.
- Add to an existing document first. A new one needs its own purpose and a line in this index in the same change; `scripts/documentation_integrity.py` checks that.
- Files are Markdown, tables have no alignment padding, and diagrams are Mermaid blocks.
- A file with a date in its name is a record. A file without one is kept current.
