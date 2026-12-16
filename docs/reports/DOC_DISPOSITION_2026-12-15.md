# Documentation disposition matrix, 2026-12-15

> **Status.** Dated report. Measured on `main` at `cd82ddb` (merge of PR #338). It is a proposal for owner decisions, not an authorization: **nothing was moved, merged, archived or deleted**, and no file below changes status because it appears here. It owns no requirement, rule or decision; the registers and the INDEX keep their roles.
>
> **Status update, 2026-12-16 (added; the measurements below are unchanged).** Acted on since this report: table alignment padding was removed from the living docs and the blueprint, and six broken tables were repaired (PR #358); for D2, the three blueprint registers whose every row was a verbatim copy of a module table (`BUSINESS_RULE_REGISTER.md`, `DATA_ENTITY_REGISTER.md`, `SCREEN_REGISTER.md`) became ID indexes that link to those tables, so the module specs own the rows; the event, NFR, risk, feature and open-decision registers were left as they are because their rows differ from their sources; D4 is done (`docs/reports/FREE_FOR_DEV_REVIEW_2026-11-27.md`). Owner answers of 2026-12-16: D1 keep, recorded in [`../archive/README.md`](../archive/README.md#retention-decision-d1); D3 moved to `docs/history/DOCUMENTATION_PHASE_STATUS.md`; D5 `COMPANY.md` removed; D6 decided on 2026-12-16 (agent, under the owner's delegation): not done. After the padding removal `GAP_REGISTER.md` is about 175 KB (was 313 KB) and `IMPLEMENTATION_TRACKER.md` about 64 KB (was 369 KB); the INDEX already tells readers to search by identifier rather than load them, and a split would change the validators that parse both files (R2) for a small gain. Reopen only if either file grows past roughly 300 KB again. A full refresh of the mind map's code-derived layers was also left for a separate engineering task, because it needs fresh install, build, PostgreSQL and E2E test results (`docs/mindmap/README.md`, "Regenerating"). D7 decided on 2026-12-16: keep the `.claude/skills` mirror of `.agents/skills` (owner); the validator keeps them byte-identical. The mind map's generated Markdown lost its table padding the same day (the generators never padded; a manual Prettier pass did).
>
> **What this file holds.** One disposition per tracked Markdown file (221), the measurements behind the grouped findings, the files other code reads by path, and the owner decisions that must be taken before any later change. Dispositions are file-level; see Limitations.

## 1. What the measurements show

- **221 tracked Markdown files, 38.3 MB.** Three trees hold 83% of the bytes, and none of them is the hand-written canonical set: `docs/archive/target-blueprint` 14.7 MB (38%), `docs/blueprint` 11.4 MB (30%) and the generated `docs/mindmap` 5.9 MB (15%). The canonical documents (SSOT, ARCHITECTURE, registries, engineering, quality, governance, product, experience) are about 2.2 MB.
- **Verbatim duplication across trees is low.** Comparing paragraphs and table blocks of at least 200 characters, about 2% of the archive's long-paragraph text appears in any other file (0.5% in another tree) and under 0.2% of the mind map's does. The documents are large because they are long, not because the same text is copied between them.
- **Duplication that does exist:** the 5 skill files that are byte-identical in `.agents/skills` and `.claude/skills` (by design, see D7); 7 identical 45-byte nested `CLAUDE.md` adapters; `docs/blueprint/09_REGISTERS/BUSINESS_RULE_REGISTER.md`, 89% of whose long paragraphs also appear in the `02_MODULES` specs of the same proposed blueprint (D2); about 24 KB shared between `docs/archive` and `docs/system-model`, 8 KB between `docs/archive` and `docs/engineering`, and 8 KB between `docs/reports` and `docs/history`.
- **Reachability.** Every file except 20 is reachable by links from `INDEX.md`, `AGENTS.md`, `CLAUDE.md` or `README.md`. The 20 are tool-loaded files: nested `AGENTS.md` and `CLAUDE.md`, `.claude/agents/*`, the autonomous-engineering skill files, the PR template and `COMPANY.md`. Only `COMPANY.md` has no known consumer or loader (D5).
- **Pinned paths.** 51 files are named by a script, workflow, test or source comment. Moving or renaming any of them needs the named consumer updated in the same change; the Basis column names them.

## 2. Disposition vocabulary

| Code | Meaning |
| --- | --- |
| KEEP-CANONICAL | Authoritative for its subject; keep, improve navigation only |
| KEEP-POLICY / KEEP-ADAPTER | Agent instruction files; policy lives in `AGENTS.md`, adapters only point to it |
| KEEP-LIVING | Maintained document that is not the owner of a subject |
| KEEP-NAV / KEEP-PROVENANCE | Navigation aid, or the record of where removed files went |
| KEEP-GENERATED | Output of `docs/mindmap/tools/generate.py`; regenerate, never hand-edit |
| KEEP-PROPOSED | Unratified intent or draft plan; not current state |
| HISTORICAL-KEEP | Dated snapshot or history; keep, never present as current |
| ARCHIVE-FROZEN | Already archived; retention is an owner decision |
| MIRROR | Byte-identical copy that a tool loads from this path |
| RECLASSIFY / INVESTIGATE | A change of home or a missing fact; see Section 5 |

No row is marked DELETE. Section 5 says why.

## 3. Summary by tree

| Tree | Files | MB | Share |
| --- | ---: | ---: | ---: |
| docs/archive/target-blueprint | 40 | 14.66 | 38.3% |
| docs/blueprint | 49 | 11.38 | 29.7% |
| docs/mindmap | 37 | 5.89 | 15.4% |
| docs/reports | 16 | 2.43 | 6.3% |
| docs/history | 4 | 1.32 | 3.4% |
| docs (root) | 6 | 0.87 | 2.3% |
| docs/governance | 5 | 0.84 | 2.2% |
| docs/engineering | 9 | 0.25 | 0.7% |
| docs/archive | 2 | 0.15 | 0.4% |
| docs/system-model | 4 | 0.14 | 0.4% |
| docs/product | 3 | 0.11 | 0.3% |
| agent files | 34 | 0.10 | 0.3% |
| docs/quality | 3 | 0.08 | 0.2% |
| docs/experience | 3 | 0.04 | 0.1% |
| docs/registries | 2 | 0.04 | 0.1% |
| deploy | 3 | 0.01 | 0.0% |
| root | 1 | 0.00 | 0.0% |

| Disposition | Files |
| --- | ---: |
| KEEP-PROPOSED | 52 |
| ARCHIVE-FROZEN | 40 |
| KEEP-GENERATED | 35 |
| KEEP-CANONICAL | 31 |
| HISTORICAL-KEEP | 22 |
| KEEP-POLICY | 13 |
| KEEP-ADAPTER | 10 |
| KEEP-LIVING | 6 |
| MIRROR | 5 |
| KEEP-NAV | 4 |
| INVESTIGATE | 1 |
| KEEP-PROVENANCE | 1 |
| RECLASSIFY | 1 |

## 4. Files other code reads by path

These consumers pin documentation paths, so a move is never documentation-only. Check each before any rename:

- `scripts/validate-agent-governance.mjs` reads the agent files, `docs/INDEX.md`, `docs/SSOT.md`, `docs/governance/GAP_REGISTER.md`, `docs/governance/GOVERNANCE.md`, `docs/engineering/CODE_REVIEW_SPEC.md` and `docs/engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md`.
- `scripts/docs_governance.py` and `.github/workflows/docs-governance.yml` read the INDEX, SSOT, ARCHITECTURE, the registries, the journey registry, `DECISIONS.md` and the governance documents.
- `docs/mindmap/tools/` (generate, enrich, extract, catalog, docgraph) read the SSOT, ARCHITECTURE, INDEX, registries, `API_CONTRACTS.md`, `docs/blueprint/04_ARCHITECTURE.md`, `docs/reports/FEATURE_STATUS_2026-10-21.md`, `docs/system-model/01-inventory-and-coverage.md` and the mind map README and documentation map.
- `.github/CODEOWNERS` and `.github/workflows/claude-fallback-review.yml` name `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and `docs/engineering/CODE_REVIEW_SPEC.md`; the fallback workflow reads the spec from the base commit.
- Source and tests cite `docs/PRICING.md`, `docs/engineering/API_CONTRACTS.md`, `docs/engineering/DATABASE.md`, `docs/engineering/DECISIONS.md`, `docs/experience/UI_UX_DESIGN_SYSTEM.md`, `docs/product/TRANSFORMATION_PLAN.md`, `docs/quality/SECURITY.md`, `docs/quality/TESTING.md`, `docs/system-model/06-route-authorization.md`, and two report files in test comments.

## 5. Owner decisions before any later change

Each is a separate documentation PR after the owner decides. None is started.

| ID | Decision | Evidence | Precondition |
| --- | --- | --- | --- |
| D1 | Keep or remove the `docs/archive/target-blueprint` tree (14.7 MB, 38% of Markdown bytes) | Its README says the content was mined into `docs/blueprint`, but only about 2% of its long paragraphs recur verbatim in any other file, so the claim is not shown by text match (reworded content would not match) | A preservation ledger mapping each archive section to where its unique facts live. Git history keeps removed files; `REMOVED_FILES.md` shows the pattern |
| D2 | Which of `BUSINESS_RULE_REGISTER.md` and the `02_MODULES` specs is canonical inside the proposed blueprint | 89% of the register's long paragraphs also appear in the module specs | Decide the owner of each rule, then replace the copies with links. Rule IDs must not change |
| D3 | Ratify or archive `docs/governance/DOCUMENTATION_PHASE_STATUS.md` | Its own status is "DRAFT PLAN, not ratified"; 74 KB in the governance folder | None beyond the decision |
| D4 | Move `docs/engineering/FREE_FOR_DEV_REVIEW.md` under `docs/reports/` as a dated report | Dated review of 2026-11-27; the decisions are ADR-030 and ADR-031 | Update its 1 inbound Markdown link |
| D5 | What reads `COMPANY.md` | 76 bytes, front matter `schema: agentcompanies/v1`, no inbound link or reference found | Ask the owner or the tool vendor; do not remove on the absence of references alone |
| D6 | Whether to split closed rows out of `GAP_REGISTER.md` and `IMPLEMENTATION_TRACKER.md` | 81 of 144 classified gap rows and 72 of 92 tasks are closed or implemented (see the status summaries) | `docs_governance.py` and `validate-agent-governance.mjs` parse these files, so the validators change in the same PR (R2). IDs must not be renumbered |
| D7 | Keep the `.claude/skills` mirror as a copy | Byte-identical to `.agents/skills`; INDEX names `.agents` canonical; the validator references both paths | A supported symlink or sync check, if the owner wants one source. Not recommended to change without verifying the loader |

**Why nothing is marked DELETE.** AGENTS.md and the INDEX require unique facts to be traced to a canonical owner first, and this pass did not do that at section level. Only D1 would remove a large share of bytes, and its precondition is not met.

## 6. Limitations

- **File-level, not section-level.** Section-level dispositions for 221 files (several above 600 KB) were not made. The 2026-11-25 pass in [`DOC_DEDUP_2026-11-25.md`](DOC_DEDUP_2026-11-25.md) compared sections and near-duplicates by word 4-gram similarity across 280 files; this pass did not repeat it.
- **Duplicate measure is exact match only.** Paragraphs and table blocks of 200 or more characters, after lower-casing and stripping Markdown punctuation. Reworded or reflowed copies, and single table rows inside differently shaped tables, are not detected.
- **Contradictions were not re-examined.** Open documentation conflicts stay where they are listed: `governance/GOVERNANCE.md` (C-nn) and `system-model/03-conflicts-conditions-audit.md` (CF-nn).
- **Reference counts are approximate.** Inbound counts use relative Markdown links only. "Code/CI" names are files whose text contains the document path, searched in tracked non-Markdown files under 2 MB, excluding `docs/mindmap/data`; they show a reference, not that the reference is load-bearing.
- **Graph freshness was not audited.** Whether the generated mind map matches the current code was not checked; its own README names the commit of its results.
- **Dispositions inherit each file's own status block.** Where a file has no status block (for example `docs/DIAGRAM_MAP.md` and `docs/system-model/02-flows.md`), the disposition rests on its content and links, and is lower confidence.

## 7. Matrix

Sorted by path. Size is in KB. Basis states why, then the inbound Markdown link count, code or CI consumers, and duplicate share where it is 50% or more of 20 KB or more of long paragraphs.

| Path | KB | Disposition | Basis |
| --- | ---: | --- | --- |
| `.agents/skills/autofix/SKILL.md` | 12 | KEEP-CANONICAL | Canonical skill source per INDEX §9 (1 inbound md link) |
| `.agents/skills/autonomous-engineering/SKILL.md` | 8 | KEEP-CANONICAL | Canonical skill source per INDEX §9 (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `.agents/skills/code-review/SKILL.md` | 8 | KEEP-CANONICAL | Canonical skill source per INDEX §9 (code/CI: validate-agent-governance.mjs; 1 inbound md link) |
| `.agents/skills/code-review/references/auth-recovery.md` | 4 | KEEP-CANONICAL | Canonical skill source per INDEX §9 (2 inbound md links) |
| `.agents/skills/code-review/references/cli-workflows.md` | 5 | KEEP-CANONICAL | Canonical skill source per INDEX §9 (2 inbound md links) |
| `.claude/agents/qa-reviewer.md` | 1 | KEEP-POLICY | Tool-loaded specialist, command or template file (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `.claude/agents/security-reviewer.md` | 1 | KEEP-POLICY | Tool-loaded specialist, command or template file (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `.claude/commands/reticle.md` | 2 | KEEP-POLICY | Tool-loaded specialist, command or template file (code/CI: .prettierignore; 3 inbound md links) |
| `.claude/skills/autofix/SKILL.md` | 12 | MIRROR | Byte-identical to the .agents copy; Claude loads this path. Do not remove without checking the loader (1 inbound md link) |
| `.claude/skills/autonomous-engineering/SKILL.md` | 8 | MIRROR | Byte-identical to the .agents copy; Claude loads this path. Do not remove without checking the loader (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `.claude/skills/code-review/SKILL.md` | 8 | MIRROR | Byte-identical to the .agents copy; Claude loads this path. Do not remove without checking the loader (1 inbound md link) |
| `.claude/skills/code-review/references/auth-recovery.md` | 4 | MIRROR | Byte-identical to the .agents copy; Claude loads this path. Do not remove without checking the loader (2 inbound md links) |
| `.claude/skills/code-review/references/cli-workflows.md` | 5 | MIRROR | Byte-identical to the .agents copy; Claude loads this path. Do not remove without checking the loader (2 inbound md links) |
| `.github/copilot-instructions.md` | 0 | KEEP-ADAPTER | Thin pointer to AGENTS.md; required entry point for that tool (code/CI: validate-agent-governance.mjs; 2 inbound md links) |
| `.github/pull_request_template.md` | 2 | KEEP-POLICY | Tool-loaded specialist, command or template file (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `AGENTS.md` | 8 | KEEP-POLICY | Owns authority, risk and merge rules; loaded by Claude, Codex, Gemini and Cursor (code/CI: repository.mdc, settings.json, CODEOWNERS +3; 7 inbound md links) |
| `CLAUDE.md` | 0 | KEEP-ADAPTER | Thin pointer to AGENTS.md; required entry point for that tool (code/CI: CODEOWNERS, claude-fallback-review.yml, .prettierignore +2; 2 inbound md links) |
| `COMPANY.md` | 0 | INVESTIGATE | 76 bytes, front matter only (`schema: agentcompanies/v1`), no inbound link or code reference found; consumer unknown (0 inbound md links) |
| `GEMINI.md` | 0 | KEEP-ADAPTER | Thin pointer to AGENTS.md; required entry point for that tool (code/CI: settings.json, CODEOWNERS, claude-fallback-review.yml +1; 2 inbound md links) |
| `README.md` | 5 | KEEP-CANONICAL | Project entry point (code/CI: app-role.sql, catalog.py, docgraph.py +3; 3 inbound md links) |
| `RETICLE.md` | 1 | KEEP-POLICY | Tool-loaded specialist, command or template file (code/CI: .prettierignore, validate-agent-governance.mjs; 1 inbound md link) |
| `apps/api/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `apps/api/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `apps/web/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `apps/web/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `apps/worker/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `apps/worker/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `deploy/oracle/NEW_SUPABASE_PROJECT.md` | 3 | KEEP-LIVING | Operational runbook next to the config it describes (1 inbound md link) |
| `deploy/oracle/README.md` | 5 | KEEP-LIVING | Operational runbook next to the config it describes (code/CI: app-role.sql; 3 inbound md links) |
| `deploy/oracle/RECOVERY.md` | 5 | KEEP-LIVING | Operational runbook next to the config it describes (code/CI: talentsphere-backup.service; 4 inbound md links) |
| `docs/ARCHITECTURE.md` | 42 | KEEP-CANONICAL | Canonical document (code/CI: docs-governance.yml, EVIDENCE_REGISTER.csv, COMPLETE_FEATURE_INVENTORY.json +2; 20 inbound md links) |
| `docs/DIAGRAM_MAP.md` | 11 | KEEP-LIVING | Diagram navigation and curated flows (1 inbound md link) |
| `docs/FLOWMINDMAP.md` | 35 | KEEP-LIVING | Diagram navigation and curated flows (6 inbound md links) |
| `docs/INDEX.md` | 71 | KEEP-CANONICAL | Canonical document (code/CI: docs-governance.yml, generate.py, docs_governance.py +1; 16 inbound md links) |
| `docs/PRICING.md` | 6 | KEEP-CANONICAL | Canonical document (code/CI: billing.ts, plan-limits-domain.test.ts, pricing-consistency.test.ts; 3 inbound md links) |
| `docs/SSOT.md` | 689 | KEEP-CANONICAL | Canonical document (code/CI: docs-governance.yml, generate.py, docs_governance.py +1; 23 inbound md links) |
| `docs/archive/README.md` | 2 | KEEP-NAV | Archive rules (#338) (2 inbound md links) |
| `docs/archive/REMOVED_FILES.md` | 146 | KEEP-PROVENANCE | Maps 515 removed or merged paths to where they went and the restore commit (10 inbound md links) |
| `docs/archive/target-blueprint/00_CONTROL_CENTRE.md` | 726 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (8 inbound md links) |
| `docs/archive/target-blueprint/01_EXECUTIVE_AND_STRATEGY.md` | 45 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/02_STAKEHOLDERS_AND_USERS.md` | 146 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (5 inbound md links) |
| `docs/archive/target-blueprint/03_BUSINESS_DOMAINS.md` | 25 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/04_PRODUCT_CAPABILITIES.md` | 200 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/05_FEATURE_SPECIFICATIONS.md` | 845 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/06_BUSINESS_PROCESSES.md` | 769 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/archive/target-blueprint/07_UI_UX_AND_DESIGN_SYSTEM.md` | 676 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/08_PWA_AND_MOBILE.md` | 282 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/09_MODULE_FEDERATION.md` | 454 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/10_FRONTEND_ARCHITECTURE.md` | 178 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/11_BACKEND_ARCHITECTURE.md` | 290 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/12_DATA_AND_DATABASE.md` | 559 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS.md` | 606 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (10 inbound md links) |
| `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART2.md` | 537 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (7 inbound md links) |
| `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART3.md` | 639 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART4.md` | 419 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (5 inbound md links) |
| `docs/archive/target-blueprint/14_SECURITY_PRIVACY_COMPLIANCE.md` | 384 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/archive/target-blueprint/15_RELIABILITY_AND_PERFORMANCE.md` | 170 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/16_QA_AND_TESTING.md` | 483 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/17_DEVOPS_AND_INFRASTRUCTURE.md` | 201 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/18_OPERATIONS_AND_SUPPORT.md` | 170 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/19_BUSINESS_AND_COMMERCIAL_OPERATIONS.md` | 108 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/20_ANALYTICS_AND_MEASUREMENT.md` | 57 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/21_COST_AND_FINOPS.md` | 90 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/22_IMPLEMENTATION_ROADMAP.md` | 343 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (5 inbound md links) |
| `docs/archive/target-blueprint/23_MIGRATION_AND_EVOLUTION.md` | 235 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/24_RISKS_AND_DECISIONS.md` | 417 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (5 inbound md links) |
| `docs/archive/target-blueprint/25_DIAGRAM_LIBRARY.md` | 34 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/26_RESEARCH_AND_REFERENCES.md` | 39 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (2 inbound md links) |
| `docs/archive/target-blueprint/27_INDEPENDENT_REVIEWS.md` | 327 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE.md` | 343 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (7 inbound md links) |
| `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART2.md` | 814 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART3.md` | 810 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (7 inbound md links) |
| `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md` | 770 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (8 inbound md links) |
| `docs/archive/target-blueprint/29_DEVELOPER_IMPLEMENTATION_GUIDE.md` | 32 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/archive/target-blueprint/30_PRIOR_IMPLEMENTATION_REFERENCE.md` | 838 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/30_PRIOR_IMPLEMENTATION_REFERENCE_PART2.md` | 193 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (3 inbound md links) |
| `docs/archive/target-blueprint/99_FINAL_MASTER_BLUEPRINT.md` | 60 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (4 inbound md links) |
| `docs/archive/target-blueprint/README.md` | 4 | ARCHIVE-FROZEN | Frozen; mined into docs/blueprint; retaining the tree is an owner decision (D1) (6 inbound md links) |
| `docs/blueprint/01_PRODUCT.md` | 594 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (9 inbound md links) |
| `docs/blueprint/02_MODULES/ADM_Admin_Console_Support_Operations.md` | 239 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md` | 177 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/ANL_Analytics_Reporting_Insights.md` | 196 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/ASM_Assessments_Challenges_Integrity.md` | 291 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (12 inbound md links) |
| `docs/blueprint/02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md` | 185 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/BGV_Verification_Background_Checks.md` | 160 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/BIL_Billing_Plans_Entitlements.md` | 180 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/EMP_Employer_Organisation_Teams_Brand.md` | 163 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md` | 144 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/EVD_Evidence_Work_History_Credentials.md` | 181 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/EVT_Events_Hackathons_Community_Programmes.md` | 156 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/GIG_Freelance_Contract_Project_Work.md` | 156 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/IDN_Identity_Authentication_Account.md` | 203 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/INS_Institutions_Managed_Learning.md` | 210 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/INT_Interviews_Scheduling.md` | 130 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md` | 213 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/LRN_Learning_Course_Experience.md` | 341 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (13 inbound md links) |
| `docs/blueprint/02_MODULES/MEN_Mentorship_Coaching_Career_Services.md` | 139 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/MKT_Market_Intelligence_Career_Pathing.md` | 155 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/MSG_Messaging_Realtime_Communication.md` | 151 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/NET_Networking_Community_Referrals.md` | 194 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/NTF_Notifications_Communication.md` | 170 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/PLT_Platform_API_Integrations_Media_Files.md` | 259 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/PRF_Profile_Resume_Portfolio.md` | 191 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/PWA_PWA_Offline_Mobile_Extension.md` | 217 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/REP_Gamification_Reputation.md` | 180 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/SET_Settings_Privacy_Consent.md` | 171 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/SRC_Search_Discovery.md` | 191 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/02_MODULES/STU_Instructor_Studio_Content_Production.md` | 244 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (12 inbound md links) |
| `docs/blueprint/02_MODULES/TSF_Trust_Safety_Moderation.md` | 190 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/03_EXPERIENCE.md` | 655 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (8 inbound md links) |
| `docs/blueprint/04_ARCHITECTURE.md` | 687 | KEEP-PROPOSED | Unratified proposed intent (DEC-001); read by mindmap generate.py (code/CI: generate.py; 8 inbound md links) |
| `docs/blueprint/05_SECURITY_PRIVACY.md` | 407 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (9 inbound md links) |
| `docs/blueprint/06_QUALITY_AND_PERFORMANCE.md` | 209 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (11 inbound md links) |
| `docs/blueprint/07_DEVOPS_AND_OPERATIONS.md` | 148 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (6 inbound md links) |
| `docs/blueprint/08_ROADMAP.md` | 36 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (4 inbound md links) |
| `docs/blueprint/09_REGISTERS/BUSINESS_RULE_REGISTER.md` | 674 | KEEP-PROPOSED | Unratified proposed intent (DEC-001); 89% of its long paragraphs recur in the 02_MODULES files (1 inbound md link; 89% dup paras) |
| `docs/blueprint/09_REGISTERS/DATA_ENTITY_REGISTER.md` | 216 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (2 inbound md links) |
| `docs/blueprint/09_REGISTERS/EVENT_REGISTER.md` | 136 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (1 inbound md link) |
| `docs/blueprint/09_REGISTERS/FEATURE_REGISTER.md` | 407 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (2 inbound md links) |
| `docs/blueprint/09_REGISTERS/NFR_REGISTER.md` | 197 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (1 inbound md link) |
| `docs/blueprint/09_REGISTERS/OPEN_DECISIONS_REGISTER.md` | 305 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (4 inbound md links) |
| `docs/blueprint/09_REGISTERS/OTHER_REGISTERS.md` | 106 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (5 inbound md links) |
| `docs/blueprint/09_REGISTERS/RISK_REGISTER.md` | 115 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (1 inbound md link) |
| `docs/blueprint/09_REGISTERS/SCREEN_REGISTER.md` | 210 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (1 inbound md link) |
| `docs/blueprint/10_MINDMAPS.md` | 88 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (5 inbound md links) |
| `docs/blueprint/11_LEGACY_DISPOSITION.md` | 103 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (4 inbound md links) |
| `docs/blueprint/README.md` | 47 | KEEP-PROPOSED | Unratified proposed intent (DEC-001) (32 inbound md links) |
| `docs/engineering/API_CONTRACTS.md` | 41 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: generate.py, index.ts; 10 inbound md links) |
| `docs/engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md` | 6 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: validate-agent-governance.mjs; 1 inbound md link) |
| `docs/engineering/CODE_REVIEW_SPEC.md` | 36 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: CODEOWNERS, claude-fallback-review.yml, validate-agent-governance.mjs; 1 inbound md link) |
| `docs/engineering/CODE_STYLE.md` | 2 | KEEP-CANONICAL | Canonical engineering, quality or registry document (4 inbound md links) |
| `docs/engineering/DATABASE.md` | 39 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: 00001_core_schema.sql, 00002_evidence_skills_schema.sql, 00003_jobs_applications_schema.sql +2; 15 inbound md links) |
| `docs/engineering/DECISIONS.md` | 98 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: docs-governance.yml, session-cookie.ts, docs_governance.py; 21 inbound md links) |
| `docs/engineering/FREE_FOR_DEV_REVIEW.md` | 12 | RECLASSIFY | Dated review (2026-11-27); decisions are ADR-030/031 in DECISIONS.md. Candidate to move under reports/ (D4) (1 inbound md link) |
| `docs/engineering/HOSTED_SUPABASE.md` | 2 | KEEP-CANONICAL | Canonical engineering, quality or registry document (4 inbound md links) |
| `docs/engineering/TARGET_ARCHITECTURE.md` | 11 | KEEP-PROPOSED | Intended target, not the running code (its own scope line) (4 inbound md links) |
| `docs/experience/APP_FLOW.md` | 21 | KEEP-CANONICAL | Canonical experience document (8 inbound md links) |
| `docs/experience/JOURNEY_REGISTRY.md` | 14 | KEEP-CANONICAL | Canonical experience document (code/CI: docs-governance.yml, EVIDENCE_REGISTER.csv, COMPLETE_FEATURE_INVENTORY.json +3; 10 inbound md links) |
| `docs/experience/UI_UX_DESIGN_SYSTEM.md` | 4 | KEEP-CANONICAL | Canonical experience document (code/CI: tokens.ts; 3 inbound md links) |
| `docs/governance/DOCUMENTATION_PHASE_STATUS.md` | 72 | KEEP-PROPOSED | Status: DRAFT PLAN, not ratified; owner decides whether to ratify or archive (D3) (5 inbound md links) |
| `docs/governance/GAP_REGISTER.md` | 311 | KEEP-CANONICAL | Canonical register or policy (code/CI: docs_governance.py, validate-agent-governance.mjs; 20 inbound md links) |
| `docs/governance/GOVERNANCE.md` | 52 | KEEP-CANONICAL | Canonical register or policy (code/CI: docs_governance.py, validate-agent-governance.mjs; 12 inbound md links) |
| `docs/governance/IDENTIFIER_CROSSWALK.md` | 12 | KEEP-CANONICAL | Canonical register or policy (code/CI: docs_governance.py; 4 inbound md links) |
| `docs/governance/IMPLEMENTATION_TRACKER.md` | 370 | KEEP-CANONICAL | Canonical register or policy (12 inbound md links) |
| `docs/history/AGENT_TEAMWORK_2026-10.md` | 645 | HISTORICAL-KEEP | Status block says history, not current state (7 inbound md links) |
| `docs/history/AGENT_TEAMWORK_2026-10_DATA.md` | 358 | HISTORICAL-KEEP | Status block says history, not current state (4 inbound md links) |
| `docs/history/PROJECT_HISTORY.md` | 85 | HISTORICAL-KEEP | Status block says history, not current state (8 inbound md links) |
| `docs/history/SYSTEM_MODEL_DIAGRAMS.md` | 201 | HISTORICAL-KEEP | Status block says history, not current state (3 inbound md links) |
| `docs/mindmap/DOCUMENTATION_MAP.md` | 15 | KEEP-NAV | Entry point to the generated map; read by docgraph.py (code/CI: docgraph.py; 1 inbound md link) |
| `docs/mindmap/FINAL_REPORT.md` | 9 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/README.md` | 13 | KEEP-NAV | Entry point to the generated map; read by docgraph.py (code/CI: catalog.py, docgraph.py; 10 inbound md links) |
| `docs/mindmap/VALIDATION_REPORT.md` | 10 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (1 inbound md link) |
| `docs/mindmap/architecture/API_ARCHITECTURE.md` | 280 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (6 inbound md links) |
| `docs/mindmap/architecture/BACKEND_ARCHITECTURE.md` | 55 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/architecture/FRONTEND_ARCHITECTURE.md` | 6 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/architecture/MODULE_GRAPHS.md` | 89 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (4 inbound md links) |
| `docs/mindmap/architecture/SYSTEM_DEPENDENCY_GRAPH.md` | 23 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (1 inbound md link) |
| `docs/mindmap/catalog/API_DEPENDENCY_GRAPH.md` | 24 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/catalog/DATABASE_GRAPH.md` | 33 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/catalog/DATA_FLOW_GRAPHS.md` | 111 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (4 inbound md links) |
| `docs/mindmap/catalog/FEATURE_CATALOG.md` | 57 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (22 inbound md links) |
| `docs/mindmap/catalog/GRAPH_VALIDATION.md` | 4 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/catalog/JOURNEY_GRAPHS.md` | 48 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (4 inbound md links) |
| `docs/mindmap/catalog/STATE_GRAPHS.md` | 15 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/catalog/TEST_TRACEABILITY.md` | 21 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (4 inbound md links) |
| `docs/mindmap/catalog/modules/api-1.md` | 629 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/api-2.md` | 657 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/api-3.md` | 647 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/api-4.md` | 700 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/api-5.md` | 512 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/api-6.md` | 273 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (7 inbound md links) |
| `docs/mindmap/catalog/modules/documented.md` | 120 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/catalog/modules/web-1.md` | 476 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/catalog/modules/web-2.md` | 61 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (3 inbound md links) |
| `docs/mindmap/catalog/modules/worker.md` | 88 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/data/DATABASE_ENTITY_MAP.md` | 48 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (5 inbound md links) |
| `docs/mindmap/data/END_TO_END_DATA_FLOWS.md` | 178 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (4 inbound md links) |
| `docs/mindmap/evidence/EVIDENCE_REGISTER.md` | 6 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (1 inbound md link) |
| `docs/mindmap/journeys/USER_JOURNEYS.md` | 74 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (5 inbound md links) |
| `docs/mindmap/master/MASTER_PROJECT_DIAGRAMS.md` | 22 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (2 inbound md links) |
| `docs/mindmap/master/MASTER_PROJECT_MINDMAP.md` | 24 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (8 inbound md links) |
| `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | 236 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (13 inbound md links) |
| `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` | 19 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (5 inbound md links) |
| `docs/mindmap/quality/TEST_COVERAGE_MAP.md` | 47 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (5 inbound md links) |
| `docs/mindmap/ui/SCREEN_INTERACTION_INVENTORY.md` | 117 | KEEP-GENERATED | Output of docs/mindmap/tools/generate.py; regenerate, do not hand-edit (5 inbound md links) |
| `docs/product/IDEAL_STATE_GAP_ANALYSIS.md` | 9 | KEEP-PROPOSED | Proposal, not authoritative (its own status) (2 inbound md links) |
| `docs/product/PRD.md` | 4 | KEEP-CANONICAL | Product document; read its own status block for authority (4 inbound md links) |
| `docs/product/TRANSFORMATION_PLAN.md` | 92 | KEEP-CANONICAL | Product document; read its own status block for authority (code/CI: parked.ts, admin.ts, parked-features.test.ts; 9 inbound md links) |
| `docs/quality/OPERATIONS.md` | 30 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: validate-agent-governance.mjs, performance.spec.ts; 16 inbound md links) |
| `docs/quality/SECURITY.md` | 29 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: CheckoutPage.tsx, input-security.ts, api-security.test.ts +1; 12 inbound md links) |
| `docs/quality/TESTING.md` | 16 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: ci.yml, accessibility.spec.ts, performance.spec.ts; 11 inbound md links) |
| `docs/registries/BUSINESS_RULE_REGISTRY.md` | 22 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: EVIDENCE_REGISTER.csv, COMPLETE_FEATURE_INVENTORY.json, enrich.py +3; 9 inbound md links) |
| `docs/registries/FEATURE_REGISTRY.md` | 15 | KEEP-CANONICAL | Canonical engineering, quality or registry document (code/CI: EVIDENCE_REGISTER.csv, COMPLETE_FEATURE_INVENTORY.json, catalog.py +3; 8 inbound md links) |
| `docs/reports/AI_ECOSYSTEM_AUDIT_2026-12-09.md` | 21 | HISTORICAL-KEEP | Dated snapshot (1 inbound md link) |
| `docs/reports/AUDITS_2026-10.md` | 160 | HISTORICAL-KEEP | Dated snapshot (8 inbound md links) |
| `docs/reports/AUDIT_EVIDENCE_2026-10-21.md` | 681 | HISTORICAL-KEEP | Dated snapshot; machine-collected evidence tables (11 inbound md links) |
| `docs/reports/AUDIT_EVIDENCE_2026-10-21_PART2.md` | 623 | HISTORICAL-KEEP | Dated snapshot; machine-collected evidence tables (2 inbound md links) |
| `docs/reports/COUNCIL_AUDIT_2026-12-01.md` | 43 | HISTORICAL-KEEP | Dated snapshot (6 inbound md links) |
| `docs/reports/DOCS_AUDIT_2026-11-30.md` | 68 | HISTORICAL-KEEP | Dated snapshot (5 inbound md links) |
| `docs/reports/DOC_DEDUP_2026-11-25.md` | 165 | HISTORICAL-KEEP | Dated snapshot (5 inbound md links) |
| `docs/reports/ENGINEERING_AUDIT_2026-12-02.md` | 22 | HISTORICAL-KEEP | Dated snapshot (code/CI: privacy-boundaries.test.ts; 5 inbound md links) |
| `docs/reports/FEATURE_PLAN_2026-10-21.md` | 150 | HISTORICAL-KEEP | Dated snapshot (5 inbound md links) |
| `docs/reports/FEATURE_STATUS_2026-10-21.md` | 142 | HISTORICAL-KEEP | Dated snapshot; step 4 of the status read order; read by generate.py and enrich.py (code/CI: enrich.py, generate.py; 12 inbound md links) |
| `docs/reports/FEATURE_TRACEABILITY_MATRIX.md` | 62 | HISTORICAL-KEEP | Dated snapshot (2 inbound md links) |
| `docs/reports/IMPROVEMENT_PROGRAM_2026-10-10.md` | 58 | HISTORICAL-KEEP | Dated snapshot (code/CI: core-authz.test.ts; 3 inbound md links) |
| `docs/reports/README.md` | 2 | KEEP-NAV | Reports rules (#338) (1 inbound md link) |
| `docs/reports/REMEDIATION_AUDIT_2026-12-08.md` | 10 | HISTORICAL-KEEP | Dated snapshot; step 1 of the INDEX status read order, so still linked as current-ish (3 inbound md links) |
| `docs/reports/REPOSITORY_STATE_2026-10.md` | 148 | HISTORICAL-KEEP | Dated snapshot (6 inbound md links) |
| `docs/reports/SPECIALIST_COUNCIL_2026-12-02.md` | 21 | HISTORICAL-KEEP | Dated snapshot (3 inbound md links) |
| `docs/system-model/01-inventory-and-coverage.md` | 71 | HISTORICAL-KEEP | 2026-10-23 snapshot; read by generate.py, so the path is pinned (code/CI: generate.py; 12 inbound md links) |
| `docs/system-model/02-flows.md` | 14 | HISTORICAL-KEEP | Dated verification record (2026-10-23); re-check path:line before relying on it (5 inbound md links) |
| `docs/system-model/03-conflicts-conditions-audit.md` | 30 | HISTORICAL-KEEP | Dated verification record (2026-10-23); re-check path:line before relying on it (10 inbound md links) |
| `docs/system-model/06-route-authorization.md` | 19 | KEEP-LIVING | Linked from the INDEX security task row; checked by a route-authorization test (code/CI: route-authz-sweep.test.ts; 8 inbound md links) |
| `packages/contracts/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `packages/contracts/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `packages/domain/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `packages/domain/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `supabase/migrations/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `supabase/migrations/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
| `tests/AGENTS.md` | 1 | KEEP-POLICY | Scoped instructions for that folder; loaded with the nested CLAUDE.md (0 inbound md links) |
| `tests/CLAUDE.md` | 0 | KEEP-ADAPTER | Byte-identical 45-byte adapter in 7 folders; required by the scoped-instruction loader and checked by the validator (code/CI: validate-agent-governance.mjs; 0 inbound md links) |
