# Documentation map

Until 2026-11-25 the repository held several large documentation trees written at different times for different purposes. They were consolidated that day into one home, [`docs/`](../INDEX.md). This page says what each part is for, which one wins when they disagree, and where `project-mindmap/` fits. It reconciles by pointing, not by copying: each topic stays in its owning document.

**Current tree snapshot:** at `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` (2026-12-21), Git tracks 223 files under `docs/` (205 Markdown/MDX) and 242 Markdown/MDX files repository-wide (`git ls-files`). Earlier snapshot: at `eaa26ad06af4a8ec3ce0c901c9c66240cded3006` (2026-12-20), 215 files under `docs/` (196 Markdown/MDX) and 233 Markdown files repository-wide. The file counts in the following classification tables are explicitly dated 2026-11-25 or are group-level historical snapshots; they are not current inventory totals or a per-file ownership audit. The controlling semantic-deduplication procedure is in [`governance/GOVERNANCE.md` §2](../governance/GOVERNANCE.md#manual-semantic-deduplication-required). This map is navigational and does not certify semantic uniqueness, owner assignment or content coverage.

## 1. The documentation set

| Part | Files (2026-11-25) | What it describes | Status of its claims |
| --- | --- | --- | --- |
| Source code (`apps/`, `packages/`, `supabase/`, `tests/`) | n/a | What exists | The only implementation evidence |
| [`docs/ARCHITECTURE.md`](../ARCHITECTURE.md) | 1 | Architecture as built: boundaries, invariants, decisions | Hand-written as-built record; governs what exists after the code |
| **`docs/mindmap/`** (this folder, was `project-mindmap/`) | generated | Everything that exists, reverse-engineered from source, with stable IDs, evidence and test results | Generated from source and an executed test run; see [FINAL_REPORT](FINAL_REPORT.md) for its limits |
| [`docs/`](../INDEX.md) (as-built references, registries, system model, reports) | 32 | Requirements registries (F-, BR-, J-), engineering references (API, database), quality, governance, dated reports | Mixed: registries are intent; engineering references describe implementation at their date; `reports/` are dated snapshots |
| [`docs/SSOT.md`](../SSOT.md) | 1 | Canonical product and system intent | Intent. The accepted source of intent until a replacement is ratified |
| [`docs/blueprint/`](../blueprint/README.md) (was `PRODUCT_BLUEPRINT/`) | 49 | A from-scratch definition of the intended product (30 modules, 1,144 features), with its own intended-product mind maps | Intent. Not ratified: its own `DEC-001` says it does not supersede `SSOT.md` until `OD-PRD-31` defines ratification |
| [`docs/archive/target-blueprint/`](../archive/target-blueprint/README.md) (was `Yash_Final_Project_Document/`) | 40 | A greenfield redesign blueprint (sections `00` to `30` and `99`; final authority is section 99) | Archived proposal. Every area was Draft, Under Review or Revision Required; `tests_executed = 0` by its own statement |
| [`docs/history/PROJECT_HISTORY.md`](../history/PROJECT_HISTORY.md) (was `BRAIN/`) | 1 | Agent execution memory and a conceptual model | History |

Removed on 2026-11-25 and not replaced: `graphify-out/` (output of a knowledge-graph tool run on 2026-10-23, superseded by this folder) and `TalentSphere/` (an empty personal Obsidian vault). Every moved, merged or deleted path is listed in [`docs/archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md).

## 2. Which one wins

This follows the authority order in [`docs/INDEX.md`](../INDEX.md).

1. **What exists:** the code, then `ARCHITECTURE.md`, then this folder (a frozen snapshot of the code at `e5c598a`; it records the commit its test results come from and is no longer regenerated). Dated reports and snapshots never override newer source.
2. **What is intended:** `SSOT.md`, then the `docs/` registries and specialised documents. `docs/blueprint/` and `docs/archive/target-blueprint/` are proposals until ratified; the gated plan for retiring older documents is in [`docs/blueprint/11_LEGACY_DISPOSITION.md`](../blueprint/11_LEGACY_DISPOSITION.md).
3. **History:** `docs/reports/`, `docs/history/`, `docs/archive/`.

## 3. Two kinds of mind map

There are two mind-map sets and they answer different questions:

| Set | Question | Source |
| --- | --- | --- |
| [`docs/mindmap/master`](master/MASTER_PROJECT_MINDMAP.md) | What does the repository actually contain and do? | Source code and test results |
| [`docs/blueprint/10_MINDMAPS.md`](../blueprint/10_MINDMAPS.md) | What is the product meant to become? | The blueprint's module specifications |

Read them side by side to see the distance between intent and implementation. The link between the two is the documented ID: this map carries `F-`, `J-` and `BR-` IDs from the `docs/` registries as nodes and shows which code and tests cite each one ([DOC_CODE_RECONCILIATION](quality/DOC_CODE_RECONCILIATION.md)). The blueprint uses its own module-based feature IDs; a crosswalk from those to `F-` IDs is in the "Legacy feature coverage" section of [`11_LEGACY_DISPOSITION.md`](../blueprint/11_LEGACY_DISPOSITION.md).

## 4. Overlaps and disagreements found

- **Three intent corpora.** `SSOT.md`, `docs/blueprint/` and `docs/archive/target-blueprint/` each describe the whole intended product. Only `SSOT.md` is named as the source of intent in `docs/INDEX.md`; the other two say themselves that they are not ratified. Choosing one is an owner decision (open issue #46, ADR-015 ratification, and `OD-PRD-31` cover parts of it); the consolidation put them in one tree and labelled them, but did not make that decision.
- **Numbers drift.** Counts of routes, migrations and durable routes are restated in several documents. The [numeric-claims check](quality/DOC_CODE_RECONCILIATION.md#2-numeric-claims-in-living-documents) compared each against source at the last generation (`e5c598a`); it is not re-run, so compare a count against the code by hand before relying on it. Dated snapshots are expected to differ and are labelled as such.
- **Documented status vs code.** Feature statuses in `docs/reports/FEATURE_STATUS_2026-10-21.md` are a dated snapshot. Where today's code contradicts one, the reconciliation file flags it rather than silently changing it.
- **Product description vs code.** The product is described as PWA-first. `apps/web/src/main.tsx` registers `/sw.js` in production builds, and `apps/web/public/sw.js` caches an offline app shell; there is no offline mutation or sync ([ARCHITECTURE.md](../ARCHITECTURE.md) states this; GAP-065 is closed). An earlier version of this bullet said no service worker was registered; that was true when it was written and is no longer. Two generated sentences still say it: `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` section 11 (which names `main.tsx` as the registration in the same sentence) and the matching line in the generator's output. The map is no longer regenerated; correct such a line by hand after checking the source.
- **Module federation.** The archived target blueprint describes module federation; the built system is a modular monolith and `SSOT.md` (V61-15) lists federation as Proposed only.

## 5. Keeping this map current

This folder is no longer regenerated: its generators were removed on 2026-12-21 ([GOVERNANCE.md §2](../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)), so the map keeps the `dd1a8cb` test results and the `e5c598a` code snapshot it names. Correct a passage by hand after verifying it against the source (see [README](README.md#maintaining-this-snapshot)). The removed generator read `docs/registries/`, `docs/experience/JOURNEY_REGISTRY.md`, `docs/reports/FEATURE_STATUS_2026-10-21.md` and a few other `docs/` files; those paths no longer have a tool reading them.

## 6. Authority class by document group

This table applies the classes of [`DOCUMENTATION_PHASE_STATUS.md` section 3.1](../history/DOCUMENTATION_PHASE_STATUS.md#31-authority-classes) to each group of the 219 tracked Markdown files (the rows sum to 219), so every file is in a group; three rows are explicitly unclassified (`quality/` and `experience/`; the `README`, `COMPANY`, `RETICLE` and `deploy/` row; the four `docs/` navigation files) and the rows named below carry named exceptions. It is a **proposed classification, not a ratification**: who owns each group is an open owner decision ([section 7](../history/DOCUMENTATION_PHASE_STATUS.md#7-owner-decisions-that-must-remain-open)), and a class here never makes a document approved. The meaning of each class, and what it may authorise, stays in section 3.1; the order in which documents win stays in [`docs/INDEX.md`](../INDEX.md#authority-order). Where a group mixes classes, the exception is named. Counts were taken with `git ls-files '*.md'` at `bd9374d`; the baseline in `DOCUMENTATION_PHASE_STATUS.md` section 9.4 was taken at `c76cd19`, an ancestor, and both give 219.

| Group (Markdown files) | Proposed class | Basis and exceptions |
| --- | --- | --- |
| `docs/SSOT.md` (1) | Requirement, ratification record not cited | `INDEX.md` calls it the canonical intent and puts it first in the intent order; no document cited here records a ratification, so `APPROVED_REQUIREMENT` is not claimed. Its claims are not individually tagged (open decision). |
| `docs/product/PRD.md`, `registries/` (3) | Requirement, ratification unrecorded | `INDEX.md` lists them as requirement documents. No per-row approval record exists, so no row is claimed as `APPROVED_REQUIREMENT`. |
| `docs/ARCHITECTURE.md`, `engineering/` (10) | `AS_BUILT_EVIDENCE` | Describe implementation at their date. Exceptions: `engineering/TARGET_ARCHITECTURE.md` is `PROPOSAL`; `engineering/DECISIONS.md` is `DECISION_RECORD`; `CODE_STYLE.md` and `CODE_REVIEW_SPEC.md` set rules, `HOSTED_SUPABASE.md` is a runbook, `FREE_FOR_DEV_REVIEW.md` records dated decisions and `AUTONOMOUS_ENGINEERING_SYSTEM.md` describes itself as design rationale; none of these four is claimed as as-built and each needs a per-file class. |
| `docs/quality/` (3), `docs/experience/` (3) | Mixed, per file unclassified | They state requirements and describe what is built in the same file (for example `SECURITY.md`), so one class would misstate one half. Not classified here. |
| `docs/governance/` (5), `docs/system-model/` (4) | `EXECUTION_STATE` and `GAP_OR_RISK` | `IMPLEMENTATION_TRACKER.md` is execution state; `GOVERNANCE.md` (policy), `DOCUMENTATION_PHASE_STATUS.md`, `IDENTIFIER_CROSSWALK.md`, `system-model/02-flows.md` and `06-route-authorization.md` fit neither class and need a per-file class; `GAP_REGISTER.md`, `GOVERNANCE.md` conflicts and `03-conflicts-conditions-audit.md` are gaps; `01-inventory-and-coverage.md` is a dated snapshot (`HISTORICAL`). |
| `docs/product/IDEAL_STATE_GAP_ANALYSIS.md`, `TRANSFORMATION_PLAN.md` (2) | `PROPOSAL` | Every decision status in the first is `Proposed`. |
| `docs/blueprint/` (49) | `PROPOSAL` | `DEC-001` says it does not supersede `SSOT.md` until `OD-PRD-31` defines ratification. |
| `docs/archive/target-blueprint/` (40 of the 41 under `archive/`) | `PROPOSAL` (archived) | Archived; every area was Draft, Under Review or Revision Required. |
| rest of `docs/archive/` (1), `docs/reports/` (15), `docs/history/` (4) | `HISTORICAL` | Dated evidence of what happened, not current state. |
| `docs/mindmap/` (37) | `GENERATED` | Source inputs own the meaning. `DOCUMENTATION_MAP.md` (this file) is hand-written and carries the class of the group it describes. |
| Root and tool instructions: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/`, `.claude/`, `.github/`, nested `AGENTS.md`/`CLAUDE.md` (32) | Agent policy | Policy for agents. `AGENTS.md` owns authority, risk and merge rules; the adapters and mirrored skills point to it and do not restate it. |
| `README.md`, `COMPANY.md`, `RETICLE.md`, `deploy/` (6) | Per file, unclassified | Not yet classified. Listed so no file is silently outside the scheme. |
| `docs/INDEX.md`, `DIAGRAM_MAP.md`, `FLOWMINDMAP.md`, `PRICING.md` (4) | Per file, unclassified | Navigation and curated views (`INDEX.md`, `DIAGRAM_MAP.md`, `FLOWMINDMAP.md`) and a pricing reference (`PRICING.md`) that mixes intent with what is enforced. Not classified here. |

Agent policy is not one of the eight section 3.1 classes. It is shown as its own row rather than forced into one, and whether to add a class is an owner decision, not made here.
