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
| Current counts | Refresh stale system-model inventory | Pending | `docs/system-model/01-inventory-and-coverage.md`; use current source counts and source SHA |
| Current counts | Reconcile API contract historical/current paragraphs | Pending | `docs/engineering/API_CONTRACTS.md:224` and following section |
| Current evidence | Publish one current-head test/build ledger | Pending | `docs/quality/TESTING.md` plus generated evidence workflow |
| Traceability | Resolve unmapped endpoint/screen/feature associations | Pending | DG-001 through DG-004 |
| Authority | Resolve ADR namespace conflict | Owner decision | DOC-001 / DG-009 |
| Authority | Resolve SSOT versus as-built stack conflict | Owner decision | DOC-002 / DG-010 |
| Identifiers | Reconcile SSOT BR ranges semantically | Owner decision | DOC-003 / DG-011 |
| Deployment | Verify hosted migrations, RLS, and restore acceptance | Blocked | DG-006; requires authorized target evidence |
| Links | Repair or disposition 154 archive/history links | Pending | DOC-014 / DG-012 |
| Generator | Replace standalone MMD/HTML/visual output generation | In progress | Markdown maps exist; machine-data contracts remain under explicit exception |
| Generator | Retire architecture HTML explorer | Complete | Replaced by Markdown maps and hierarchy documents |
| Data contracts | Replace graph/ledger JSON only with tested Markdown-compatible contracts | Unverified | Do not remove until consumers and durability tests are redesigned |

## Completion rule

A row may move to Complete only when the stated evidence exists on the exact branch head. Product decisions and hosted-environment evidence cannot be marked complete by documentation edits alone.
