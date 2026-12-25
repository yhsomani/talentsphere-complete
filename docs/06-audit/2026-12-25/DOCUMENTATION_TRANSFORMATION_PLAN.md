# Documentation Transformation Plan (delta, not rewrite)

Principle: do not rewrite 747k words. Tier depth by release, delete duplication, generate indexes, quarantine legacy. Target corpus for R1: normative R0/R1 + outline R2 + intent-only R3–R5.

## 1. Final hierarchy (adapted to existing layout, minimal moves)

Keep the existing `docs/01-product … 05-project-management` shape — renaming everything is churn without benefit. Add governance/audit homes; demote overlaps in place.

```
SSOT.md                     sole entry point; acceptance record; ownership; ID registry (exhaustive)
AGENTS.md                   precedence ladder, risk classes CR-0…4, reading budgets (<8 KB)
CLAUDE.md / GEMINI.md …     thin adapters importing AGENTS.md (parity-checked)
.claude/rules/              00-governance 10-product 20-performance 30-security
                            40-reliability 50-ux-accessibility 60-privacy 70-documentation
docs/
  INDEX.md                  GENERATED from SSOT (or redirect stub until generator approved)
  GLOSSARY.md               controlled vocabulary: E-levels, banned synonyms, term owners
  00-governance/            DECISION_REGISTER (OD-A + OD-01…43 mapping), VALUES_REGISTER,
                            ASSUMPTIONS_AND_OPEN_DECISIONS, RISK_REGISTER
  01-product/               BRD (case/measures/assumptions only), PRD (principles+links),
                            FEATURE_CATALOG (status column), USER_JOURNEYS, BUSINESS_MODEL,
                            BUSINESS_RULES, COMPETITIVE_STRATEGY (hypotheses + expiry), FRD, NFR
                            features/ — R0/R1 normative; R2 outline; R3+ intent pages
  02-architecture/          SYSTEM/DOMAIN/DATA/API/ACCESS/SECURITY/INTEGRATION
                            api/ data/ — active domains only at full depth
  03-experience/            UX/IA/ACCESSIBILITY/DESIGN_SYSTEM/SCREEN_SPECIFICATIONS + state matrix
                            screens/ — active releases only
  04-engineering/           DEPLOYMENT/OBSERVABILITY/TEST_STRATEGY/ENGINEERING_STANDARDS
                            PRODUCTION_READINESS_CROSSWALK (statuses renamed)
  05-project-management/    IMPLEMENTATION_ROADMAP, REQUIREMENTS_TRACEABILITY (GENERATED),
                            RISKS_AND_OPEN_DECISIONS, backlog/ (active only)
  06-audit/                 this pack's findings/solutions/traceability (dated, then Git holds past)
```

## 2. Keep / consolidate / retire

**Keep (normative, fix in place):** SSOT ownership/ID intent; BRD assumptions/measures; PRD principles; catalogue; modular-monolith architecture set; security/access; UX/a11y/design; test strategy; RISKS/CF registers. Apply delta specs (`REPLACEMENT_SPECS.md`) rather than rewriting.

**Consolidate:**
- BRD §§15/16/19/20 bodies → links to ops/business-model/risks/security owners. PRD §6 behaviour → principles + links. FRD state machines → normative exact states or architecture patterns (choose one).
- Vision/mission stated once (SSOT), linked elsewhere.
- Five-file domain quintuplication (~2.75 MB): active domains keep features/data/API/screens/backlog; deferred domains collapse to one intent page each; backlog rows for options deleted (options have re-entry evidence, not backlog).
- Skill mirrors: `.agents/skills/` ≡ `.claude/skills/` (45,453 B verbatim) → one canonical copy + generated mirror or symlink-equivalent process; parity check in CI. Adapters (Gemini/Copilot/Cursor) diffed against AGENTS.
- ID families: freeze new; SSOT table exhaustive with owner+regex; merge/retire <10-instance families (MI/TSP/DPN → OD/RSK); rename agent risk R0–R4 → CR-0…4 to end release collision.
- Glossary: expand from ~55 terms/4,269 B to controlled vocabulary (cluster, gate, config, assumption vs working assumption, fit/readiness/gap, E0–E4, seller vs organization, acting context); "Recommendation" split into two terms; banned-synonym list (verified/checked/proof used interchangeably → one term per level).

**Retire (sequenced, owner-approved):**
- `docs/PRICING.md` (7,454 B): quarantine banner + INDEX label now; delete after test-fixture migration. Its USD/candidate-pays numbers forbidden in pricing discussion meanwhile.
- `docs/registries/FEATURE_REGISTRY.md` (51,151 B), `BUSINESS_RULE_REGISTRY.md` (31,162 B), `docs/engineering/API_CONTRACTS.md` (62,653 B): quarantine as test fixtures with owner + removal condition; extract IDs to test-owned data; delete prose; publish one-time old→new ID map in release note/Git history, not living docs. *Fixture migration touches tests — separate brief, not documentation-only.*
- `CODE_REVIEW_SPEC.md` (40,019 B): shrink to risk-tiered review; resolve merge-authority contradiction by owner decision; remove bot-critical-path.
- Dated status inside retained files ("implementation status 2026-12-22") → Git history, per SSOT rule 2. Future-dated legal-check note corrected/re-dated.
- R3–R5 full-depth specs → intent pages (problem, gate evidence, open decisions); detail returns at gate. This is the single largest maintenance saving.

## 3. Migration order (each step one docs PR via bridge)

1. Acceptance record + stricter-side rule + catalogue status + PRICING quarantine (unblocks authority).
2. Values register; close R0/R1 CFs; PRD minors/release table; SLO register statuses; crosswalk status rename.
3. BRD/PRD demotions to links; glossary expansion; ID-family freeze + CR rename; precedence ladder in AGENTS.
4. Tier R3–R5 to intent; collapse deferred domain files; screen×state matrix for R1.
5. Generated INDEX/traceability/ID census (needs OD-A11); orphan/dangling gate for R1 scope.
6. Legacy fixture migration (separate, test-touching brief) → delete registries/API_CONTRACTS/PRICING.
7. Agent rules drop-in (`AI_AGENT_RULES.md`) + adapter parity check.

## 4. Link, terminology, consistency checks (read-only, CI-able)

- Every ID resolves to exactly one definition; orphan/gap report empty for active scope.
- No non-authoritative Markdown read by tests; one feature count; one rule-ID family; one price set (corpus price search).
- One entry point named identically in SSOT/INDEX/AGENTS/CLAUDE; broken-link check.
- Banned-synonym lint; minors-mention audit (no under-18 implication pre-R3); "Covered" never used for documented-only.
- Per-file size/reading budget; named owner + deputy per document in SSOT; last-verified date + sources stamp.
- Semantic-duplicate review per GOVERNANCE classes, recorded; assumptions typographically distinct and absent from acceptance criteria.
- Fresh-agent dry run: precedence, reading set, escalation format determinable from AGENTS+rules alone.
