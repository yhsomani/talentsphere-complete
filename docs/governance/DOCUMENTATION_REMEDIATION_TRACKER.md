# Documentation remediation tracker

| Track | Work item | State | Evidence / next action |
| --- | --- | --- | --- |
| Architecture | Embed seven architecture maps in Markdown | Complete | [`../architecture/README.md`](../architecture/README.md) |
| Architecture | Remove standalone SVG and MMD visual derivatives | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) |
| Audit | Create repository inventory | Complete | [`DOCUMENTATION_INVENTORY.md`](DOCUMENTATION_INVENTORY.md) |
| Audit | Record severity-ranked findings | Complete | [`DOCUMENTATION_AUDIT_REPORT.md`](DOCUMENTATION_AUDIT_REPORT.md) |
| Audit | Record documentation and traceability gaps | Complete | [`DOCUMENTATION_GAP_REGISTER.md`](DOCUMENTATION_GAP_REGISTER.md) |
| Governance | Record standalone artifact migration and retained data exceptions | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) |
| Governance | Record exact remediation states | Complete | This tracker |
| Current counts | Refresh stale system-model inventory | Complete | `docs/system-model/01-inventory-and-coverage.md`; current source banner at `39010859`, historical snapshot preserved |
| Current counts | Reconcile API contract historical/current paragraphs | Complete | `docs/engineering/API_CONTRACTS.md`; active measurement is 300 registrations, 297 unique pairs, 180 durable, 12 stateless |
| Current evidence | Publish one current-head test/build ledger | Pending | `docs/quality/TESTING.md` plus generated evidence workflow |
| Traceability | Resolve unmapped endpoint/screen/feature associations | Pending | DG-001 through DG-004 |
| Authority | Resolve ADR namespace conflict | Owner decision | DOC-001 / DG-009 |
| Authority | Resolve SSOT versus as-built stack conflict | Owner decision | DOC-002 / DG-010 |
| Identifiers | Reconcile SSOT BR ranges semantically | Owner decision | DOC-003 / DG-011 |
| Deployment | Verify hosted migrations, RLS, and restore acceptance | Blocked | DG-006; requires authorized target evidence |
| Links | Repair or disposition 154 archive/history links | Pending | DOC-014 / DG-012 |
| Generator | Replace standalone MMD/HTML/visual output generation | Complete | Markdown maps exist; machine-data contracts remain under explicit exception |
| Generator | Retire architecture HTML explorer | Complete | Replaced by Markdown maps and hierarchy documents |
| Data contracts | Replace graph/ledger JSON only with tested Markdown-compatible contracts | Unverified | Do not remove until consumers and durability tests are redesigned; retained datasets are listed in `MARKDOWN_MIGRATION_REGISTER.md` |
| PWA | Correct service-worker/offline-shell documentation | Complete | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` now matches `apps/web/src/main.tsx` and `apps/web/public/sw.js`; offline sync remains unimplemented |
| Navigation | Clarify current versus historical architecture sources and dated index counts | Complete | `docs/architecture/README.md`, `docs/INDEX.md`, and `docs/DIAGRAM_MAP.md` |

## Completion rule

A row may move to Complete only when the stated evidence exists on the exact branch head. Product decisions and hosted-environment evidence cannot be marked complete by documentation edits alone.
