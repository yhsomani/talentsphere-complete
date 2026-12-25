# TalentSphere — 12-Document Consolidation Map (PROPOSED)

**Date:** 2026-12-25 · **Status:** PROPOSED; executes only through docs-only bridge briefs after OD-A01–OD-A05, one brief / one branch / one PR at a time, HEAD re-verified before each. **Basis:** audit inventory at main `5ac7eab` — 110 Markdown files. No code inspected; nothing pushed.

**Rule:** the 12 documents are the reader-facing blueprint. Depth is tiered by evidence — **Normative** (active wedge, full spec), **Outline** (next release), **Intent** (options: problem, gate evidence, open decisions only). Consolidation moves and demotes; it does not rewrite 747k words, and it does not delete governance registers.

## Target hierarchy

```
docs/
├── 00_DOCUMENTATION_INDEX.md          GENERATED from SSOT; never hand-synced
├── 01_PRODUCT_FOUNDATION/
│   ├── PRODUCT_CHARTER.md             identity stated once (draft prepared)
│   ├── BUSINESS_REQUIREMENTS.md       case, measures, assumptions, stop rules
│   └── PRODUCT_REQUIREMENTS.md        principles, catalogue w/ status, links
├── 02_FEATURE_SPECIFICATIONS/         one file per ACTIVE domain, one index;
│   │                                  deferred domains = intent pages
│   └── (domain files, not one god-file)
├── 03_USER_EXPERIENCE/
│   └── UX_AND_DESIGN_SPECIFICATION.md journeys, IA, design system, a11y,
│                                      screen×state matrix (active screens)
├── 04_DOMAIN_AND_ARCHITECTURE/
│   ├── DOMAIN_AND_DATA_MODEL.md       active domains at full depth only
│   └── SOLUTION_ARCHITECTURE.md       system, API contracts, integrations,
│                                      access control, deployment/ops
├── 05_QUALITY_AND_GOVERNANCE/
│   ├── SECURITY_PRIVACY_AND_NFR.md    security, privacy, performance, SLOs
│   ├── QUALITY_AND_ACCEPTANCE_STRATEGY.md  test strategy, release gates
│   └── PRODUCT_GOVERNANCE.md          decisions, conflicts, values, risks,
│                                      assumptions, glossary, agent rules index
└── 06_DELIVERY/
    └── PRODUCT_ROADMAP.md             evidence-gated phases, abandonment
                                       criteria; traceability GENERATED
```

Root files stay outside the 12: `SSOT.md` (sole entry point + acceptance record + ID registry), `AGENTS.md` (precedence ladder, reading budgets), thin adapters (`CLAUDE.md`, `GEMINI.md`), `README.md`, `ONBOARDING.md`. Agent skill mirrors (`.agents/skills/` ≡ `.claude/skills/`, verbatim duplicates) collapse to one canonical copy plus generated mirror with parity check.

## Existing → target map

| Existing (at 5ac7eab) | Target home | Action | Depth |
|---|---|---|---|
| `SSOT.md` | stays root | Keep; add acceptance record, stricter-side rule, exhaustive ID registry | Normative |
| `docs/INDEX.md` | `00_DOCUMENTATION_INDEX.md` | Replace with generated index (OD-A11) or redirect stub until then | Generated |
| `docs/GLOSSARY.md` (~55 terms) | `PRODUCT_GOVERNANCE.md` §Glossary | Expand to controlled vocabulary; banned synonyms (verified/checked/proof) | Normative |
| `docs/governance/GOVERNANCE.md` | `PRODUCT_GOVERNANCE.md` | Merge; add values register, decision/conflict/assumption registers | Normative |
| `docs/01-product/BRD.md` (75 KB) | `BUSINESS_REQUIREMENTS.md` | Demote §§15/16/19/20 bodies to links; add micro-cluster, pre-registered assumption tests, numeric gate table | Normative (wedge) |
| `docs/01-product/BUSINESS_MODEL.md` | `BUSINESS_REQUIREMENTS.md` §Model | Merge; one primary stream (OD-A03); price-test register | Outline |
| `docs/PRICING.md` | — | Quarantine banner now; delete after test-fixture migration (separate brief); its numbers forbidden meanwhile | Retire |
| `docs/01-product/COMPETITIVE_STRATEGY.md` (75 KB) | `BUSINESS_REQUIREMENTS.md` §Competitive | Compress to hypotheses with expiry dates; competitors as references, not feature lists | Outline |
| `docs/01-product/PRD.md` | `PRODUCT_REQUIREMENTS.md` | §6 behaviour → principles + links; audience table gains first-release column (18+); catalogue status column | Normative (wedge) |
| `docs/01-product/FEATURE_CATALOG.md` | `PRODUCT_REQUIREMENTS.md` §Catalogue | Add status: committed candidate / option / excluded, distinct from release | Normative |
| `docs/01-product/BUSINESS_RULES.md` + `docs/registries/BUSINESS_RULE_REGISTRY.md` | `PRODUCT_REQUIREMENTS.md` §Rules | One rule-ID family; registry quarantined as test fixture, then deleted after fixture migration | Normative (active rules) |
| `docs/registries/FEATURE_REGISTRY.md` | — | Quarantine as test fixture; extract IDs to test-owned data; delete prose; one-time old→new ID map in release note | Retire |
| `docs/01-product/FRD.md` (47 KB) | `02_FEATURE_SPECIFICATIONS/` domain files | State machines become normative exact states in owning domain file, or architecture patterns — one home, not both | Tiered |
| `docs/01-product/NFR.md` | `SECURITY_PRIVACY_AND_NFR.md` §NFR | Keep measurable format; add signed load statement prerequisite, SLO register statuses | Normative targets, PROPOSED until measured |
| `docs/01-product/USER_JOURNEYS.md` (72 KB) | `UX_AND_DESIGN_SPECIFICATION.md` §Journeys | Cut to 5–7 evidenced journeys for active audiences, each with failure variants; rest to intent | Normative (wedge) |
| `docs/01-product/features/*.md` (9 files, ~1.08 MB) | `02_FEATURE_SPECIFICATIONS/` | See domain triage below; 12-section template per active feature | Tiered |
| `docs/03-experience/UX_SPECIFICATION.md`, `INFORMATION_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `ACCESSIBILITY.md`, `SCREEN_SPECIFICATIONS.md` | `UX_AND_DESIGN_SPECIFICATION.md` | Merge; destination/depth budget; screen×state matrix, no blank active cells; a11y exception register | Normative (wedge) |
| `docs/03-experience/screens/*.md` (9 files, ~0.64 MB) | `UX_AND_DESIGN_SPECIFICATION.md` appendix / active screen files | Active screens only at full depth; deferred collapse to intent | Tiered |
| `docs/02-architecture/DOMAIN_ARCHITECTURE.md`, `DATA_ARCHITECTURE.md`, `DATA_DICTIONARY.md` | `DOMAIN_AND_DATA_MODEL.md` | Merge; split PLT/TRS logically; normalize filterable fields; JSON only frozen snapshots | Normative (active domains) |
| `docs/02-architecture/data/*.md` (9 files, ~0.35 MB) | `DOMAIN_AND_DATA_MODEL.md` sections | Active domains full depth; deferred intent only, no schema | Tiered |
| `docs/02-architecture/SYSTEM_ARCHITECTURE.md`, `API_SPECIFICATION.md`, `INTEGRATION_SPECIFICATION.md` (159 KB) | `SOLUTION_ARCHITECTURE.md` | Contract discipline: interface/list/event/API contracts for active edges only; minimal topology with measured triggers | Normative (active) |
| `docs/02-architecture/api/*.md` (9 files, ~0.38 MB) | `SOLUTION_ARCHITECTURE.md` §API | Active domains only; deferred domains get no API surface | Tiered |
| `docs/02-architecture/ACCESS_CONTROL.md` (115 KB), `SECURITY_SPECIFICATION.md` (80 KB) | `SECURITY_PRIVACY_AND_NFR.md` | Assurance matrix from sensitivity; isolation invariant register; break-glass; lawful-basis register PROPOSED for counsel | Normative design; no compliance claim |
| `docs/engineering/API_CONTRACTS.md` (63 KB) | — | Quarantine as test fixture; delete after fixture migration; generated OpenAPI diff replaces hand contracts | Retire |
| `docs/engineering/CODE_REVIEW_SPEC.md` (40 KB) | `QUALITY_AND_ACCEPTANCE_STRATEGY.md` §Review | Shrink to risk-tiered review; one merge rule; no bot on critical path | Normative |
| `docs/04-engineering/TEST_STRATEGY.md`, `ENGINEERING_STANDARDS.md` | `QUALITY_AND_ACCEPTANCE_STRATEGY.md` | Tiered gates, waiver register, severity crosswalk, single release-gate checklist | Normative |
| `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md`, `OBSERVABILITY_AND_RELIABILITY.md` | `SOLUTION_ARCHITECTURE.md` §Operations | Recovery budget per store; page-only-on-harm; restore drill incl. keys | Normative |
| `docs/04-engineering/PRODUCTION_READINESS_CROSSWALK.md` | `QUALITY_AND_ACCEPTANCE_STRATEGY.md` §Readiness | Rename statuses Documented/Partial/Decision/Open; "Covered" never means documented-only | Normative |
| `docs/05-project-management/IMPLEMENTATION_ROADMAP.md` | `PRODUCT_ROADMAP.md` | Replace date phases with evidence gates + abandonment criteria; options need re-entry evidence | Normative |
| `docs/05-project-management/REQUIREMENTS_TRACEABILITY.md` (73 KB) | generated view linked from `PRODUCT_ROADMAP.md` | Generated from structured declarations (OD-A11); hand range-arithmetic retired as evidence | Generated |
| `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` | `PRODUCT_GOVERNANCE.md` §Registers | Keep and extend: CF-01–25, OD-01–43 mapped to gates, OD-A01–A15, risk register | Normative |
| `docs/05-project-management/backlog/*.md` (9 files, ~0.18 MB) | `PRODUCT_ROADMAP.md` §Active backlog | Active scope only; option backlog rows deleted — options carry re-entry evidence, not backlog | Tiered |
| `.claude/rules/*.md` (8 thin pointers) | stay; content from audit `AI_AGENT_RULES.md` | Pointer-thin rules into book-length owners replaced with self-contained rules + reading budgets | Normative |
| `.claude/agents/`, `.claude/commands/` | stay | Keep; parity-checked against `AGENTS.md` | — |

## Domain triage (the nine quintuplicated groups)

Each group currently exists five times (features + api + data + screens + backlog, ~2.75 MB total). Consolidation keeps full depth only where the wedge needs it:

- **Keep, normative (R0/R1 candidates):** identity-profile (import-first), jobs-recruitment, trust-platform (minimal: audit/config, safety/support), organizations (org kernel only, commerce split out).
- **Outline (options, re-entry evidence named):** skills-assessment-credentials (thin concierge work-sample first; full assessment/credential wallet later), learning (partner/import + assessed proof-creating work; no course marketplace), portfolio-career-mentorship (structured projects/goals only).
- **Intent pages only (cut from navigation/plans until gate):** social-community-events, campus-freelance-ventures, commerce/Plus/promotion, enterprise org. No schema, API, event consumer, or screen until paying/validated workflow + funded fixed costs + fresh owner approval.

R1 feature budget is a hard cap: adding a feature removes one.

## Sequencing (each step one docs-only bridge brief)

1. **Brief 1 — authority:** SSOT acceptance record + stricter-side rule + catalogue status column + PRICING quarantine banner. Small, reversible, unblocks everything. *(Needs OD-A01, OD-A05.)*
2. **Brief 2 — identity:** charter into `01_PRODUCT_FOUNDATION/`, BRD/PRD demotions to links, values register closing R0/R1 conflicts, PRD minors/release table, SLO register statuses.
3. **Brief 3 — tiering:** R3–R5 and deferred domains to outline/intent; collapse quintuplication for deferred groups; screen×state matrix for active scope.
4. **Brief 4 — generation:** generated index/traceability/ID census + orphan/dangling checks (needs OD-A11); glossary expansion and banned-synonym lint.
5. **Brief 5 — agent rules:** `AI_AGENT_RULES.md` into `.claude/rules/`, adapter parity, skill-mirror collapse.
6. **Separate, not documentation-only:** legacy fixture migration (registries, API_CONTRACTS, PRICING) touching tests — own approval, own brief; deletions only after it verifies.

## Acceptance checks for the consolidated corpus

- Every ID resolves to exactly one definition; orphan report empty for active scope.
- One feature count, one rule-ID family, one price universe (corpus-wide search).
- No under-18 implication before its gate; no R1 claim traces to an option feature.
- Fresh-agent dry run: from charter + index alone, a new PM/engineer can answer what this is, who it serves, what to build first, and what must never be done.
- Per-file reading budget respected; named owner per document in SSOT.
