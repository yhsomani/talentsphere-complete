# Documentation remediation tracker

| Track | Work item | State | Evidence / next action |
| --- | --- | --- | --- |
| Architecture | Embed seven architecture maps in Markdown | Complete | [`../architecture/README.md`](../architecture/README.md) |
| Architecture | Remove standalone SVG and MMD visual derivatives | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) |
| Audit | Create and refresh repository inventory | Complete | [`DOCUMENTATION_INVENTORY.md`](DOCUMENTATION_INVENTORY.md); refreshed from main `2ad1143bb934a65b482263ab1faca51738b447d6` using the recursive Git tree (223 tracked docs files, 205 docs Markdown/MDX, 242 Markdown/MDX repository-wide). |
| Audit | Record severity-ranked findings | Complete | [`DOCUMENTATION_AUDIT_REPORT.md`](DOCUMENTATION_AUDIT_REPORT.md) |
| Audit | Record documentation and traceability gaps | Complete | [`DOCUMENTATION_GAP_REGISTER.md`](DOCUMENTATION_GAP_REGISTER.md) |
| Governance | Record standalone artifact migration and retained data exceptions | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) |
| Governance | Record exact remediation states | Complete | This tracker |
| Current counts | Refresh stale system-model inventory | Complete | `docs/system-model/01-inventory-and-coverage.md`; the historical source banner remains dated and is not replaced by this repository-wide inventory. |
| Current counts | Reconcile API contract historical/current paragraphs | Complete | `docs/engineering/API_CONTRACTS.md`; active measurement is 300 registrations, 297 unique pairs, 180 durable, 12 stateless |
| Current evidence | Publish one current-head test/build ledger | Complete for `dd1a8cb` (2026-12-21) | `docs/quality/TESTING.md` plus generated evidence workflow |
| Traceability | Resolve unmapped endpoint/screen/feature associations | Pending | DG-001 through DG-004 |
| Authority | Resolve ADR namespace conflict | Owner decision | DOC-001 / DG-009 |
| Authority | Resolve SSOT versus as-built stack conflict | Owner decision | DOC-002 / DG-010 |
| Identifiers | Reconcile SSOT BR ranges semantically | Owner decision | DOC-003 / DG-011 |
| Deployment | Verify hosted migrations, RLS, and restore acceptance | Blocked | DG-006; requires authorized target evidence |
| Links | Repair or disposition 154 archive/history links | Complete (re-measured 2026-12-21: 0 broken; DG-012) | DOC-014 / DG-012 |
| Generator | Replace standalone MMD/HTML/visual output generation | Complete | Markdown maps exist; machine-data contracts remain under explicit exception |
| Generator | Retire architecture HTML explorer | Complete | Replaced by Markdown maps and hierarchy documents |
| Data contracts | Replace graph/ledger JSON only with tested Markdown-compatible contracts | Unverified | Do not remove until consumers and durability tests are redesigned; retained datasets are listed in `MARKDOWN_MIGRATION_REGISTER.md` |
| PWA | Correct service-worker/offline-shell documentation | Complete | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` now matches `apps/web/src/main.tsx` and `apps/web/public/sw.js`; offline sync remains unimplemented |
| Navigation | Clarify current versus historical architecture sources and refresh tracked documentation counts | Complete | `docs/architecture/README.md`, `docs/INDEX.md`, `docs/DIAGRAM_MAP.md`, and `DOCUMENTATION_INVENTORY.md`; current Git-tree baseline `2ad1143bb934a65b482263ab1faca51738b447d6`. |
| Feature evidence | Refresh feature-status authority and prevent route/priority-based completion claims | Complete | `docs/registries/FEATURE_REGISTRY.md`; exact-commit source and test evidence remains authoritative, and the 2026-12-20 product audit is a dated domain-level snapshot. |
| Current main evidence | Record PR #397 baseline and actual workflow states | Complete | `DOCUMENTATION_AUDIT_REPORT.md`; docs-governance and agent-governance passed, while main CI run `50667812511` was still in progress at inspection. |
| Semantic deduplication | Full corpus-wide manual semantic review | Pending | Follow `GOVERNANCE.md` §2. No similarity-based classification, automated merge or deletion; no complete all-file semantic pass is claimed. |

## Completion rule

A row may move to Complete only when the stated evidence exists on the exact branch head. Product decisions and hosted-environment evidence cannot be marked complete by documentation edits alone.
