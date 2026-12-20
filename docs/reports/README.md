# Reports (dated snapshots)

> **Status.** Not a living document set. Every file in this folder is a point-in-time record of one audit, review or plan, measured at the revision it names. None of them describes the code as it is today; current code, tests and [`../ARCHITECTURE.md`](../ARCHITECTURE.md) win any conflict, as set out in the [authority order](../INDEX.md#authority-order).
>
> **What this file holds.** Reading and editing rules for this folder. The list of reports, with dates and contents, is [`../INDEX.md` §7](../INDEX.md#7-reports-dated-snapshots); this file does not repeat it.

## Reading rules

- **Do not load these by default.** Several are very large (the two audit-evidence files are about 700 KB and 640 KB). Open one only when a task, register row or decision points at it, and read the cited section.
- **A finding here is current only if something live confirms it:** a row in [`GAP_REGISTER.md`](../governance/GAP_REGISTER.md) or [`IMPLEMENTATION_TRACKER.md`](../governance/IMPLEMENTATION_TRACKER.md), the code, or a test. A report saying something is missing or failing is not evidence that it still is.
- **One report is read first for status questions.** [`REPOSITORY_PRODUCT_AUDIT_2026-12-20.md`](REPOSITORY_PRODUCT_AUDIT_2026-12-20.md) is step 1 of the INDEX read order: it records the latest repository-level product/architecture/release audit at main `d631536`. It is a dated snapshot, not a living status page; the tracker, gap register, current code and exact workflow runs remain authoritative for live work state.

## Editing rules

- Do not rewrite a report to match later code. Add a dated correction or status banner at the top, as `FEATURE_STATUS_2026-10-21.md` does, and keep the original text and values.
- Record new findings and open work in the gap register and tracker, not in a new report. Add a report only for a new dated audit, and link it from the INDEX.
- Do not move or rename a report without checking for references: two tests cite report paths in comments (`tests/integration/privacy-boundaries.test.ts`, `tests/security/core-authz.test.ts`), and registers and ADRs link into them.
