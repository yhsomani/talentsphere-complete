# Diagram map: where each diagram lives and how to drill down

**Purpose.** One page to start from when you want a diagram. It lists which document owns which kind of diagram, in which order to read them (overview first, detail after), and how many diagrams exist and parse. It owns no architecture content: the system itself is described in [`ARCHITECTURE.md`](../../ARCHITECTURE.md), and which document wins a disagreement is set by [`INDEX.md`](../../INDEX.md#authority-order).

**Navigation:** parent [`INDEX.md`](../../INDEX.md) · overview of the system as built [`ARCHITECTURE.md` §2](../../ARCHITECTURE.md#2-architecture-at-a-glance) · curated flows [`FLOWMINDMAP.md`](FLOWMINDMAP.md) · frozen map snapshot [`mindmap/README.md`](../../mindmap/README.md) (code at `e5c598a`)

**Scope.** Diagrams in Markdown files under `docs/` (Mermaid). Verified 2026-12-14 at `main` after PR #309: 1,205 Mermaid blocks in 96 files; every block parses with Mermaid 11.17.2. Parsing is not rendering, and layout was not checked in a browser. Mermaid `click` links are **not** used anywhere: GitHub renders Mermaid in a mode that disables them, and other renderers differ. Every route below is an ordinary Markdown link.

## Level 0: what kind of document answers what

The boxes are document groups, not software components. Arrows follow the authority order in [`INDEX.md`](../../INDEX.md#authority-order): when two documents disagree, the one the arrow starts from wins.

```mermaid
flowchart TD
  subgraph NOW["What exists today (CURRENT)"]
    CODE["Code and tests"]
    ARCH["ARCHITECTURE.md<br/>topology as built"]
    FLOW["FLOWMINDMAP.md<br/>curated flows and states"]
    GEN["docs/mindmap/<br/>frozen snapshot, e5c598a"]
  end
  subgraph WANT["What is intended (TARGET)"]
    SSOT["SSOT.md"]
    REG["Requirements and registries"]
    BLUE["docs/blueprint/<br/>unratified proposal"]
  end
  subgraph CHECK["Quality and governance"]
    QUAL["SECURITY, TESTING,<br/>OPERATIONS"]
    GOV["Gaps, tracker,<br/>decisions"]
  end
  subgraph PAST["Evidence of what happened (HISTORY)"]
    HIST["reports, history,<br/>archive"]
  end
  CODE -->|"wins over"| ARCH
  ARCH -->|"wins over"| GEN
  SSOT -->|"wins over"| REG
  REG -.->|"same intent, unratified"| BLUE
  ARCH --- FLOW
  NOW -.->|"gaps between the two"| GOV
  WANT -.->|"gaps between the two"| GOV
  QUAL --- NOW
  HIST -.->|"not current state"| NOW
```

Legend: **CURRENT** = describes the code, with a dated source check. **TARGET** = intended behaviour, not evidence that it exists. **HISTORY** = a dated snapshot. Solid arrow = wins in a disagreement; dotted arrow = relationship; line without arrow = companion documents. Labels carry the meaning, not colour.

## Level 1: domains and where their diagrams are

Read left to right: the overview first, then the detail. Every link below resolves (checked 2026-12-14). Basis tells you how far to trust a diagram.

| Domain | Overview (start here) | Detail | Basis |
| --- | --- | --- | --- |
| System context and deployment | [`ARCHITECTURE.md` §2](../../ARCHITECTURE.md#2-architecture-at-a-glance), [system context](../../ARCHITECTURE.md#2-architecture-at-a-glance) | [§23 deployment](../../ARCHITECTURE.md#23-deployment-and-runtime), [`FLOWMINDMAP.md` §D](FLOWMINDMAP.md#d-system-architecture) | CURRENT, source-checked on dates named in the document |
| Product and journeys | [`FLOWMINDMAP.md` §A](FLOWMINDMAP.md#a-master-product-mindmap) and [§A2](FLOWMINDMAP.md#a2-master-end-to-end-application-flow) | [§A3 feature hierarchy](FLOWMINDMAP.md#a3-feature-hierarchy-core-wedge), [`experience/APP_FLOW.md`](../../experience/UI_UX_DESIGN_SYSTEM.md), [`experience/JOURNEY_REGISTRY.md`](../../experience/JOURNEY_REGISTRY.md) | CURRENT (flows); TARGET (journey registry) |
| Request and application flow | [`FLOWMINDMAP.md` §C](FLOWMINDMAP.md#c-application-flow-one-request-end-to-end) | [`system-model/02-flows.md`](system-model/02-flows.md), [`mindmap/data/END_TO_END_DATA_FLOWS.md`](../../mindmap/data/END_TO_END_DATA_FLOWS.md) | CURRENT; the second is GENERATED (frozen snapshot, `e5c598a`) |
| Frontend | [`ARCHITECTURE.md` §15](../../ARCHITECTURE.md#15-frontend-architecture) | [`mindmap/architecture/FRONTEND_ARCHITECTURE.md`](../../mindmap/architecture/FRONTEND_ARCHITECTURE.md), [`mindmap/ui/SCREEN_INTERACTION_INVENTORY.md`](../../mindmap/ui/SCREEN_INTERACTION_INVENTORY.md) | CURRENT; the others are GENERATED (frozen snapshot, `e5c598a`) |
| Backend and API | [`ARCHITECTURE.md` §4](../../ARCHITECTURE.md#4-components) and [§14](../../ARCHITECTURE.md#14-api-architecture) | [`mindmap/architecture/BACKEND_ARCHITECTURE.md`](../../mindmap/architecture/BACKEND_ARCHITECTURE.md), [`mindmap/architecture/API_ARCHITECTURE.md`](../../mindmap/architecture/API_ARCHITECTURE.md), [`mindmap/architecture/MODULE_GRAPHS.md`](../../mindmap/architecture/MODULE_GRAPHS.md), [`engineering/API_CONTRACTS.md`](../../engineering/API_CONTRACTS.md) | CURRENT; the mind-map files are GENERATED (frozen snapshot, `e5c598a`) |
| Data | [`ARCHITECTURE.md` §13](../../ARCHITECTURE.md#13-data-architecture) | [`engineering/DATABASE.md`](../../engineering/DATABASE.md#core-schema-er-diagram-as-built-at-466ba74), [`FLOWMINDMAP.md` §E](FLOWMINDMAP.md#e-data-flow-retention-and-deletion), [`mindmap/data/DATABASE_ENTITY_MAP.md`](../../mindmap/data/DATABASE_ENTITY_MAP.md) | CURRENT; the ER diagram is a dated subset, not every table |
| State machines | [`FLOWMINDMAP.md` §F1](FLOWMINDMAP.md#f1-application-state-011-state-012) | [F2 job posting](FLOWMINDMAP.md#f2-job-posting-state-013-state-014), [F3 verification and references](FLOWMINDMAP.md#f3-work-history-verification-and-references-state-032-state-033), [F4 background job](FLOWMINDMAP.md#f4-background-job-state-006), [F5 erasure](FLOWMINDMAP.md#f5-erasure-request-state-025), [F6 evidence and imports](FLOWMINDMAP.md#f6-evidence-state-010-and-import-batch-state-047), [`mindmap/catalog/STATE_GRAPHS.md`](../../mindmap/catalog/STATE_GRAPHS.md) | CURRENT; the last is GENERATED (frozen snapshot, `e5c598a`) |
| Security | [`ARCHITECTURE.md` §12](../../ARCHITECTURE.md#12-authentication-and-authorization) and [§20](../../ARCHITECTURE.md#20-security-boundaries-and-limits) | [`quality/SECURITY.md`](../../quality/SECURITY.md) (text, no diagrams), [`system-model/06-route-authorization.md`](system-model/06-route-authorization.md) | CURRENT |
| Failure and recovery | [`FLOWMINDMAP.md` §H](FLOWMINDMAP.md#h-critical-failure-and-recovery-flows) | [`quality/OPERATIONS.md`](../../quality/OPERATIONS.md) (text, no diagrams) | CURRENT |
| Testing and traceability | [`quality/TESTING.md`](../../quality/TESTING.md) (text, no diagrams) | [`mindmap/catalog/TEST_TRACEABILITY.md`](../../mindmap/catalog/TEST_TRACEABILITY.md), [`mindmap/quality/TEST_COVERAGE_MAP.md`](../../mindmap/quality/TEST_COVERAGE_MAP.md) | GENERATED (frozen snapshot of `e5c598a`; test results from `dd1a8cb`) |
| Whole-project map | [`mindmap/master/MASTER_PROJECT_MINDMAP.md`](../../mindmap/master/MASTER_PROJECT_MINDMAP.md) | [`mindmap/master/MASTER_PROJECT_DIAGRAMS.md`](../../mindmap/master/MASTER_PROJECT_DIAGRAMS.md), [`mindmap/catalog/FEATURE_CATALOG.md`](../../mindmap/catalog/FEATURE_CATALOG.md), [`mindmap/catalog/JOURNEY_GRAPHS.md`](../../mindmap/catalog/JOURNEY_GRAPHS.md), [`mindmap/catalog/DATA_FLOW_GRAPHS.md`](../../mindmap/catalog/DATA_FLOW_GRAPHS.md) | GENERATED (frozen snapshot, `e5c598a`) |
| Intended product (target) | [`blueprint/README.md`](../../blueprint/README.md) | [`blueprint/04_ARCHITECTURE.md`](../../blueprint/04_ARCHITECTURE.md), [`blueprint/10_MINDMAPS.md`](../../blueprint/10_MINDMAPS.md), per-module state and ER diagrams in [`blueprint/02_MODULES/`](../../blueprint/02_MODULES/) | TARGET, unratified; not evidence that anything is built |
| Superseded model | [`history/SYSTEM_MODEL_DIAGRAMS.md`](../../history/SYSTEM_MODEL_DIAGRAMS.md#level-0-section-overview) | the 21 sections listed there | HISTORY (2026-11-10 snapshot) |

**Former generated files** (`docs/mindmap/`) were written by generators that were removed on 2026-12-21 ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)). They are a frozen snapshot of the code at `e5c598a`: correct a diagram by hand after checking the source.

## Level 2 and 3: how to drill down one subject

Two worked routes. Each step is a different document at a finer grain.

1. **A candidate applies for a job.** Journey: [`FLOWMINDMAP.md` §B1](FLOWMINDMAP.md#b1-j-02-apply--track--hire-candidate--current-end-to-end) (overview, CURRENT) → request path: [§C](FLOWMINDMAP.md#c-application-flow-one-request-end-to-end) → states: [§F1](FLOWMINDMAP.md#f1-application-state-011-state-012) → endpoints: [`engineering/API_CONTRACTS.md`](../../engineering/API_CONTRACTS.md) → tests: [`mindmap/catalog/TEST_TRACEABILITY.md`](../../mindmap/catalog/TEST_TRACEABILITY.md).
2. **Erasing an account.** Rights and flows: [§B4](FLOWMINDMAP.md#b4-account-security-and-data-rights--current) → data and retention: [§E](FLOWMINDMAP.md#e-data-flow-retention-and-deletion) → states: [§F5](FLOWMINDMAP.md#f5-erasure-request-state-025) → failure and recovery: [§H](FLOWMINDMAP.md#h-critical-failure-and-recovery-flows) → decisions: [ADR-044](../../engineering/DECISIONS.md#adr-044--an-hourly-privacy-sweep-carries-out-erasure-requests-and-purges-expired-records-adr-024-gap-026) and [ADR-045](../../engineering/DECISIONS.md#adr-045--foreign-object-ids-answer-404-pool-requests-name-their-organization-erasure-keeps-a-file-row-until-its-object-is-gone-gap-228-gap-229-gap-230).

## Inventory and validation

| Area | Mermaid blocks | Types (count) | Notes |
| --- | ---: | --- | --- |
| `docs/mindmap/` (generated) | 593 | mindmap 419, flowchart 166, state 4, ER 2, sequence 1, init 1 | Frozen snapshot (generators removed 2026-12-21); corrected by hand |
| `docs/blueprint/` (target) | 350 | state 232, ER 36, flowchart 51, mindmap 18, sequence 13 | TARGET, unratified |
| `docs/archive/` | 150 | flowchart 75, state 28, ER 26, sequence 15, journey 5, quadrant 1 | Retained as history |
| Other living documents under `docs/` | 79 | flowchart 44, state 25, sequence 4, mindmap 3, journey 2, ER 1 | `ARCHITECTURE.md`, `FLOWMINDMAP.md`, `SSOT.md`, `experience/`, `engineering/` and others |
| `docs/history/` | 33 | flowchart 32, sequence 1 | Includes the split 2026-11-10 system model |
| **Total** | **1,205** | | |

**Validation record (2026-12-14).** Every block was parsed with `mermaid.parse` from Mermaid 11.17.2 in headless Chromium: 1,205 parsed, 0 failed. Before PR #309, four failed (three archived sequence diagrams with `;` in message text, and a single 3,758-line system model that exceeded Mermaid's 500-edge limit). The link check over `docs/` (5,296 links, including this page) passes except nine `#L..` line-range anchors in `archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md`, which is kept as history.

## Known limits and decisions still open

- **Large diagrams that parse but are hard to read.** The largest are in [`blueprint/10_MINDMAPS.md`](../../blueprint/10_MINDMAPS.md) (mind maps of up to 222 lines), the 122-line system diagram in [`SSOT.md`](../../SSOT.md), and the generated module mind maps. They are not split yet. `SSOT.md` is the product specification, so splitting its diagram is the owner's decision; the module mind maps are frozen snapshots and would be split by hand.
- **Per-module state and ER diagrams** in `blueprint/02_MODULES/` describe the target, so they are not drawn from the code.
- **No diagram here is a claim that a feature exists.** Check implementation status in [`ARCHITECTURE.md`](../../ARCHITECTURE.md), the [gap register](../../governance/GAP_REGISTER.md) and the [implementation tracker](../../governance/IMPLEMENTATION_TRACKER.md).

## Keeping this page true

When a diagram is added, moved or split: update its row in Level 1, the counts above, and the validation record; run the link check; and parse every Mermaid block. Dated counts here are snapshots: re-count before quoting them. A count of Mermaid fences at `e71face6` (2026-12-22) gives 1,234 blocks in 102 files: `mindmap/` 599, `blueprint/` 350, `archive/` 150, `history/` 33 and other documents 102. Those blocks were counted, not parsed.

## Architecture diagrams in Markdown

The seven source-derived architecture diagrams are embedded directly in [`architecture/README.md`](architecture/README.md#diagrams). That file is their canonical human-readable home. They preserve a snapshot recorded on 2026-12-19 and are not current code truth; nothing regenerates them, so check the code and tests, which are the current evidence. The graph dataset they came from was removed on 2026-12-21 ([record](../../reports/DOCUMENTATION_REMEDIATION_2026-12-19.md#5-markdown-migration-register)). No standalone `.mmd`, `.svg`, HTML explorer, or rendered diagram image files are maintained under `docs/`.

| Diagram | Markdown location |
| --- | --- |
| Master overview | [Architecture README](architecture/README.md#1-master-overview) |
| Technical architecture | [Architecture README](architecture/README.md#2-technical-architecture) |
| Data flow | [Architecture README](architecture/README.md#3-data-flow) |
| User journeys | [Architecture README](architecture/README.md#4-user-journeys) |
| Dependencies | [Architecture README](architecture/README.md#5-dependencies) |
| Traceability and gaps | [Architecture README](architecture/README.md#6-traceability-and-gaps) |
| Domain maps | [Architecture README](architecture/README.md#7-domain-maps) |

The Markdown documents are the canonical maintained diagram representation. The migration that moved the diagrams into Markdown is recorded in [`reports/DOCUMENTATION_REMEDIATION_2026-12-19.md`](../../reports/DOCUMENTATION_REMEDIATION_2026-12-19.md).
