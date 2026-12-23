# Archive

> **Status.** Frozen. Nothing here is current, and nothing here is a requirement. It is kept so earlier work can be traced, not so it can be followed.
>
> **What this file holds.** What the archive contains and the rules for reading it. The INDEX entry is [`../INDEX.md` §8](../INDEX.md#history-and-unapproved-proposals).

| Path                                                               | What it is                                                                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`target-blueprint/`](target-blueprint/README.md)                  | The October 2026 greenfield redesign blueprint, about 15 MB in total. An unratified proposal that was mined into `../blueprint/` (`docs/blueprint/README.md`). |
| [`REMOVED_FILES.md`](REMOVED_FILES.md)                             | Where every path removed or merged on 2026-11-25 went, and the commit to restore it from.                                                       |

## Retention decision (D1)

On 2026-12-15 the owner chose option A in [`../reports/D1_ARCHIVE_DECISION_2026-12-15.md`](../reports/D1_ARCHIVE_DECISION_2026-12-15.md): keep `target-blueprint/` in the tree, frozen. Recorded here at the owner's request on 2026-12-16. Do not propose removing or trimming it unless the owner reopens D1; revisit when `OD-PRD-31` (blueprint ratification) closes, since removal would break about 250 live links and the mind map's stored references.

## Rules

- **Do not load by default.** Individual files run to hundreds of kilobytes. Open one only when a register row, decision or `REMOVED_FILES.md` entry points at it.
- **Do not edit the archived content.** A correction belongs in the living owner ([`../SSOT.md`](../SSOT.md), [`../ARCHITECTURE.md`](../ARCHITECTURE.md) or the registers), with a link back here if provenance matters.
- **It does not override anything.** Where it disagrees with the SSOT, the proposed blueprint or the code, the [authority order](../INDEX.md#authority-order) decides, and the archive is last.
