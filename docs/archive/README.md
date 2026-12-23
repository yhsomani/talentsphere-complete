# Archive

> **Status.** Frozen. Nothing here is current, and nothing here is a requirement. It is kept so earlier work can be traced, not so it can be followed.
>
> **What this file holds.** What the archive contains and the rules for reading it. The INDEX entry is [`../INDEX.md` §8](../INDEX.md#history-and-unapproved-proposals).

| Path | What it is |
| --- | --- |
| [`target-blueprint/`](target-blueprint/README.md) | The October 2026 redesign proposal, 40 files and about 1.27 million words. Never approved. A shorter blueprint was made from it in November; that one was not approved either and was removed on 2026-12-23 ([GOVERNANCE §9](../governance/GOVERNANCE.md#9-decisions-about-documentation)) |
| [`REMOVED_FILES.md`](REMOVED_FILES.md) | Where every removed or merged path went, and the commit to restore it from |

## Retention decision (D1)

On 2026-12-15 the owner chose to keep `target-blueprint/` in the tree, frozen ([D1](../reports/D1_ARCHIVE_DECISION_2026-12-15.md)), until the question of approving the blueprint (`OD-PRD-31`) was closed. That question was answered with "no" on 2026-12-23, so the owner has been asked again. Until the owner says so in words, the folder stays.

## Rules

- **Do not load by default.** Individual files run to hundreds of kilobytes. Open one only when a register row, decision or `REMOVED_FILES.md` entry points at it.
- **Do not edit the archived content.** The one exception is a link whose target was removed: it becomes a plain path. A correction belongs in the living owner ([`../SSOT.md`](../SSOT.md), [`../ARCHITECTURE.md`](../ARCHITECTURE.md) or the registers), with a link back here if provenance matters.
- **It does not override anything.** Where it disagrees with the SSOT or the code, the [authority order](../INDEX.md#authority-order) decides, and the archive is last.
