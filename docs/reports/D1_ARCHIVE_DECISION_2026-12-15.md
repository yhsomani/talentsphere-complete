# Decision brief D1: the `archive/target-blueprint` tree, 2026-12-15

> **Status.** Dated report. Measured on `main` at `320e405` (merge of PR #339). It prepares owner decision D1 from [`DOC_DISPOSITION_2026-12-15.md`](DOC_DISPOSITION_2026-12-15.md). **Nothing was moved, merged or deleted**, and no decision is recorded here: the owner decides, and a decision is recorded in `DECISIONS.md` or the blueprint decision register, not in this report.
>
> **What this file holds.** The options, the evidence for each, a recommendation, and a per-file ledger of the 40 files in the tree.

## 1. The question

`docs/archive/target-blueprint/` holds 40 Markdown files, 14.7 MB, 38% of all Markdown bytes in the repository. It is the former `Yash_Final_Project_Document/`: an October 2026 redesign blueprint that is frozen, unratified and not current (see [`../archive/README.md`](../archive/README.md)). Should it stay in the working tree, and if not, what must be true first?

## 2. Evidence

**The proposed disposition plan already says what happens, and when.** [`blueprint/11_LEGACY_DISPOSITION.md`](../blueprint/11_LEGACY_DISPOSITION.md) §4 classes the tree "Superseded after ratification" and maps each folder to a blueprint counterpart (the Counterpart column below is copied from it). Its §5 gives a seven-step gated deletion procedure. Step 1 is to ratify the blueprint (`OD-PRD-31`) and record a `DEC-` entry naming which classes may go. Both `OD-PRD-30` and `OD-PRD-31` are still open proposals in [`OPEN_DECISIONS_REGISTER.md`](../blueprint/09_REGISTERS/OPEN_DECISIONS_REGISTER.md), so no class is yet cleared. The plan itself is part of the unratified blueprint.

**The plan keeps one class regardless:** `30_PRIOR_IMPLEMENTATION_REFERENCE` (2 files, 1.06 MB) has no blueprint counterpart and is to be kept until `OD-PRD-30` is resolved.

**"Mined into the blueprint" cannot be shown by text match.** Taking every run of 10 consecutive words in the archive (765,000 distinct runs):

| Where the run also appears | Share |
| -------------------------- | ----: |
| `docs/blueprint/` | 0.1% |
| Any other living document, report or mind map text | 7.5% |
| Another file inside the archive | 7.3% |
| Nowhere else (unique to one archive file) | 86.6% |

This is expected, because the plan says the content was "re-expressed in the new template", and it also means a text comparison cannot prove preservation. The only coverage matrix that exists, [`LEGACY_FEATURE_COVERAGE.md`](../blueprint/11_LEGACY_DISPOSITION.md#legacy-feature-coverage-f-01-to-f-173), covers the 173 SSOT features (F-01 to F-173), not the archive's sections, rules, decisions or diagrams. The missing evidence is a fact-level map from archive items to where each now lives.

**Duplication inside the archive.** `13_API_EVENTS_AND_INTEGRATIONS_PART4` shares 94.5% of its text with other archive files and `PART3` 54%; `25_DIAGRAM_LIBRARY` shares 55% with living documents. These are the only parts that look redundant. The three files total about 1.1 MB, and only their shared text is redundant.

**What removal would break today:**

- `archive/REMOVED_FILES.md`: 237 links into the tree. It is the map from the 515 paths removed on 2026-11-25 to where they went.
- 13 other links from `SSOT.md` (6), `INDEX.md` (3), `product/TRANSFORMATION_PLAN.md` (2), `mindmap/DOCUMENTATION_MAP.md` (1) and `archive/README.md` (1). The SSOT links point to the target privacy and data-lifecycle design and to a UX crosswalk that the SSOT says is not approved.
- Provenance text: 15 blueprint files cite their sources as `[SRC: Yash …]`, and 32 blueprint files in all name the tree or its former path.
- The generated mind map stores references to specific archive files: about 18,250 in `mindmap/master/MASTER_PROJECT_GRAPH.json` and 3,582 in `mindmap/master/ID_LEDGER.json`. The generator does not scan the archive (`generate.py` excludes it), so regenerating would not need the tree, but the stored references would dangle, and `ID_LEDGER.json` identifiers must not be renumbered.
- `scripts/docs_governance.py`, `scripts/validate-agent-governance.mjs` and the workflows do not name the tree. I did not test whether removing it would fail them, for example through a repository-wide link check.

**What removal would not do:** shrink the repository. Git history keeps every file, so a clone is the same size. It would cut the working tree by 14.7 MB and remove search noise. The noise is already handled by the archive README and the INDEX reading guide, which tell readers and agents not to load the tree.

## 3. Options

| Option | What it does | Bytes leaving the tree | Needs first | Risk |
| ------ | ------------ | ---------------------: | ----------- | ---- |
| A. Retain | Keep as is, frozen | 0 | Nothing | None. Costs disk and search noise only |
| B. Trim duplicates inside the archive | Remove only text shown to be repeated in other archive files | Under 1.1 MB, at most | A line-level verification that nothing unique is lost; edits a frozen tree | Low; small gain |
| C. Staged, per the proposed plan | After `OD-PRD-31` and a `DEC-` entry, remove the classes it clears: `00_CONTROL_CENTRE` (0.74 MB), `27_INDEPENDENT_REVIEWS` (0.33 MB), `28_TRACEABILITY_AND_COVERAGE` (4 files, 2.80 MB) | 3.9 MB (26% of the tree) | Ratification; coverage matrix accepted; fix the links above; tag the last commit that contains the tree | Medium; touches REMOVED_FILES, SSOT and mind map references |
| D. Remove the whole tree | Everything including `30_PRIOR_IMPLEMENTATION_REFERENCE` | 14.7 MB | Everything in C plus `OD-PRD-30`, and a fact-level preservation ledger for the other 31 files | High; the plan itself says to keep class 30 |
| E. Move out of the tree | A tagged release or a separate repository, with a stub README and a pointer | 14.7 MB | A place to host it, and the same link fixes as C and D | Medium; ties preservation to a second location |

## 4. Recommendation

**Option A now, and leave C for after `OD-PRD-31`.** The measured benefit of removal is small, because history keeps the files and the reading rules already keep the tree out of normal context. The cost is real: 237 plus 13 live links, about 21,800 stored references in the generated graph, and no verified proof of preservation. Option D contradicts the proposed plan.

If the owner wants progress without ratifying the blueprint, the safest first step is to build the preservation ledger for the classes C would remove (`00`, `27`, `28`), since that is what the plan requires before any deletion.

## 5. Decision requested

Choose A, B, C, D or E. For C or D, also say whether `OD-PRD-31` is to be closed now, and which option it takes. This report does not close it.

## 6. Ledger

Per file, sorted by name. Overlap columns are shares of the file's distinct 10-word runs. "Live links" counts Markdown links into that file from outside the archive tree and `REMOVED_FILES.md`; `REMOVED_FILES.md` has its own count in the last column.

| File | KB | Plan class | Blueprint counterpart | In blueprint | In other living docs | In another archive file | Live links | From REMOVED_FILES |
| ---- | -: | ---------- | --------------------- | -----------: | -------------------: | ----------------------: | ---------: | -----------------: |
| `00_CONTROL_CENTRE.md` | 726 | Drop after ratification | 00_START_HERE, 09_REGISTERS | 0.1% | 0.1% | 3.1% | 1 | 20 |
| `01_EXECUTIVE_AND_STRATEGY.md` | 45 | Superseded after ratification | 01_PRODUCT/01 | 1.0% | 4.6% | 8.5% | 0 | 3 |
| `02_STAKEHOLDERS_AND_USERS.md` | 146 | Superseded after ratification | 01_PRODUCT/03, 04 | 0.3% | 2.4% | 2.7% | 0 | 4 |
| `03_BUSINESS_DOMAINS.md` | 25 | Superseded after ratification | 01_PRODUCT/02, 02_MODULES | 1.2% | 5.0% | 5.7% | 0 | 2 |
| `04_PRODUCT_CAPABILITIES.md` | 200 | Superseded after ratification | 01_PRODUCT/02, 02_MODULES | 0.2% | 12.5% | 14.0% | 0 | 3 |
| `05_FEATURE_SPECIFICATIONS.md` | 845 | Superseded after ratification | 02_MODULES | 0.1% | 6.6% | 4.5% | 0 | 10 |
| `06_BUSINESS_PROCESSES.md` | 769 | Superseded after ratification | 01_PRODUCT/05, module state machines | 0.1% | 1.2% | 1.1% | 0 | 14 |
| `07_UI_UX_AND_DESIGN_SYSTEM.md` | 676 | Superseded after ratification | 03_EXPERIENCE | 0.1% | 0.6% | 0.6% | 0 | 10 |
| `08_PWA_AND_MOBILE.md` | 282 | Superseded after ratification | 02_MODULES/PWA_*, 03_EXPERIENCE/05 | 0.2% | 0.3% | 1.7% | 0 | 7 |
| `09_MODULE_FEDERATION.md` | 454 | Superseded after ratification | 04_ARCHITECTURE/01 (not adopted) | 0.1% | 0.1% | 0.8% | 0 | 13 |
| `10_FRONTEND_ARCHITECTURE.md` | 178 | Superseded after ratification | 04_ARCHITECTURE/01 | 0.3% | 0.3% | 2.9% | 0 | 3 |
| `11_BACKEND_ARCHITECTURE.md` | 290 | Superseded after ratification | 04_ARCHITECTURE/01 | 0.2% | 16.2% | 2.9% | 0 | 5 |
| `12_DATA_AND_DATABASE.md` | 559 | Superseded after ratification | 04_ARCHITECTURE/02 | 0.1% | 1.7% | 1.6% | 0 | 7 |
| `13_API_EVENTS_AND_INTEGRATIONS.md` | 606 | Superseded after ratification | 04_ARCHITECTURE/03-05, 02_MODULES/PLT_* | 0.1% | 0.3% | 16.9% | 0 | 9 |
| `13_API_EVENTS_AND_INTEGRATIONS_PART2.md` | 537 | Superseded after ratification | 04_ARCHITECTURE/03-05, 02_MODULES/PLT_* | 0.1% | 0.1% | 2.1% | 0 | 6 |
| `13_API_EVENTS_AND_INTEGRATIONS_PART3.md` | 639 | Superseded after ratification | 04_ARCHITECTURE/03-05, 02_MODULES/PLT_* | 0.1% | 0.1% | 54.2% | 0 | 1 |
| `13_API_EVENTS_AND_INTEGRATIONS_PART4.md` | 419 | Superseded after ratification | 04_ARCHITECTURE/03-05, 02_MODULES/PLT_* | 0.1% | 0.1% | 94.5% | 0 | 6 |
| `14_SECURITY_PRIVACY_COMPLIANCE.md` | 384 | Superseded after ratification | 05_SECURITY_PRIVACY | 0.2% | 6.9% | 3.7% | 2 | 8 |
| `15_RELIABILITY_AND_PERFORMANCE.md` | 170 | Superseded after ratification | 06_QUALITY_AND_PERFORMANCE/01 | 0.2% | 0.2% | 1.7% | 0 | 5 |
| `16_QA_AND_TESTING.md` | 483 | Superseded after ratification | 06_QUALITY_AND_PERFORMANCE/02 | 0.1% | 12.8% | 3.4% | 0 | 6 |
| `17_DEVOPS_AND_INFRASTRUCTURE.md` | 201 | Superseded after ratification | 07_DEVOPS_AND_OPERATIONS | 0.2% | 20.0% | 2.3% | 0 | 5 |
| `18_OPERATIONS_AND_SUPPORT.md` | 170 | Superseded after ratification | 07_DEVOPS_AND_OPERATIONS | 0.3% | 2.2% | 2.3% | 0 | 4 |
| `19_BUSINESS_AND_COMMERCIAL_OPERATIONS.md` | 108 | Superseded after ratification | 02_MODULES/BIL_*, 07/03 | 0.3% | 10.0% | 3.0% | 0 | 3 |
| `20_ANALYTICS_AND_MEASUREMENT.md` | 57 | Superseded after ratification | 02_MODULES/ANL_* | 0.8% | 1.1% | 2.7% | 0 | 1 |
| `21_COST_AND_FINOPS.md` | 90 | Superseded after ratification | 02_MODULES/BIL_*, 07/03 | 0.6% | 0.6% | 3.4% | 0 | 2 |
| `22_IMPLEMENTATION_ROADMAP.md` | 343 | Superseded after ratification | 08_ROADMAP | 0.1% | 11.9% | 2.0% | 0 | 4 |
| `23_MIGRATION_AND_EVOLUTION.md` | 235 | Superseded after ratification | 08_ROADMAP | 0.2% | 31.1% | 1.6% | 0 | 4 |
| `24_RISKS_AND_DECISIONS.md` | 417 | Superseded after ratification | 09_REGISTERS (risk, open decisions) | 0.1% | 12.2% | 3.3% | 0 | 7 |
| `25_DIAGRAM_LIBRARY.md` | 34 | Superseded after ratification | 10_MINDMAPS | 0.6% | 54.9% | 8.6% | 0 | 2 |
| `26_RESEARCH_AND_REFERENCES.md` | 39 | Superseded after ratification | 02_MODULES source traces | 1.4% | 1.4% | 8.1% | 0 | 2 |
| `27_INDEPENDENT_REVIEWS.md` | 327 | History; archive | 09_REGISTERS/INTEGRITY_REPORT | 0.1% | 0.1% | 0.9% | 0 | 5 |
| `28_TRACEABILITY_AND_COVERAGE.md` | 343 | Archive, then delete after coverage matrix accepted | LEGACY_FEATURE_COVERAGE, 09_REGISTERS | 0.1% | 20.7% | 12.7% | 0 | 12 |
| `28_TRACEABILITY_AND_COVERAGE_PART2.md` | 814 | Archive, then delete after coverage matrix accepted | LEGACY_FEATURE_COVERAGE, 09_REGISTERS | 0.1% | 0.4% | 3.1% | 0 | 9 |
| `28_TRACEABILITY_AND_COVERAGE_PART3.md` | 810 | Archive, then delete after coverage matrix accepted | LEGACY_FEATURE_COVERAGE, 09_REGISTERS | 0.0% | 17.7% | 1.5% | 0 | 4 |
| `28_TRACEABILITY_AND_COVERAGE_PART4.md` | 770 | Archive, then delete after coverage matrix accepted | LEGACY_FEATURE_COVERAGE, 09_REGISTERS | 0.0% | 19.5% | 6.2% | 2 | 15 |
| `29_DEVELOPER_IMPLEMENTATION_GUIDE.md` | 32 | Superseded after ratification | 04_ARCHITECTURE/08 | 0.9% | 1.4% | 3.7% | 0 | 1 |
| `30_PRIOR_IMPLEMENTATION_REFERENCE.md` | 838 | No counterpart; keep until OD-PRD-30 | none | 0.1% | 4.4% | 4.3% | 0 | 9 |
| `30_PRIOR_IMPLEMENTATION_REFERENCE_PART2.md` | 193 | No counterpart; keep until OD-PRD-30 | none | 0.3% | 0.5% | 1.8% | 0 | 1 |
| `99_FINAL_MASTER_BLUEPRINT.md` | 60 | Superseded after ratification | 00_START_HERE/README | 0.8% | 1.1% | 5.3% | 1 | 4 |
| `README.md` | 4 | Archive README | n/a | 5.5% | 5.5% | 18.2% | 7 | 1 |

## 7. Limitations

- **The overlap measure undercounts re-expressed content.** It matches exact runs of 10 words after lower-casing and dropping link targets. Content rewritten into the blueprint template would not match, so a low overlap does not mean the facts are absent; it means this method cannot show they are present.
- **No fact-level preservation was attempted.** Mapping archive rules, decisions and diagrams to their new homes is the precondition named in the options table, and it has not been done.
- **The disposition plan is itself unratified**, and was written before the 2026-11-25 consolidation. Its Counterpart column is copied, not verified. Folder `31_LEGACY_ARCHIVE` named in the plan is not present in the tree.
- **Link counts** cover relative Markdown links and plain-text path mentions found by search in tracked Markdown and the generated mind map files; other consumers outside the repository are unknown.
