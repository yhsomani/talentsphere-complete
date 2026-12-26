# Decision Register

Tracks formal project decisions (`DEC`), engineering documentation decisions, and pending owner/counsel decisions (`OD-A01`…`OD-A15` and `OD-01`…`OD-43`).

**Rule:** A working assumption or `PROPOSED` item is not an approved decision. Formal approval requires a date, named decision-maker, and updated documents.

## Engineering Documentation Decisions (Decided by Master Architect)

- Domain and surface tiering (`R0`/`R1` normative, `R2` outline, `R3`–`R5` intent-only).
- Logical split of `PLT` and `TRS` god domains; contract discipline for active interfaces/lists/events/APIs.
- Minimal topology with measured triggers (no microservices, broker, search cluster, or per-domain DBs by default).
- Workload-before-targets, [Values Register](VALUES_REGISTER.md), and stricter-side conflict rule.
- Assurance matrix, isolation invariants, SLO register statuses (`PROPOSED`/`INTERNAL`/`CONTRACTUAL`), screen×state matrix, offline decision table.

## Approved Owner Decisions (2026-12-25)

| ID | Decision | Outcome |
| --- | --- | --- |
| `OD-A01` | Scope | **Approved (Owner):** Keep full multi-release roadmap (`R1`–`R5`) as committed scope. |
| `OD-A02` | Entry Wedge | **Approved (Owner):** Keep broad Indian final-year student + startup launch without concierge bundle. |
| `OD-A03` | Monetization | **Approved (Owner):** Move a real payment test into `R1` pilot with one primary revenue stream. |

## Pending Owner & Counsel Decisions

Full options, evidence, and consequences are in [Solution and Decision Register](../06-audit/2026-12-25/SOLUTION_AND_DECISION_REGISTER.md).

- **Top Remaining Owner Decisions:** `OD-A04` (Launch slice + staffing budget), `OD-A05` (SSOT acceptance record + pricing authority).
- **Remaining Owner Decisions:** `OD-A06`…`OD-A11`, `OD-A15` (ICP/languages, load statement, SLO/DR stage, reset/sessions/self-grant, abandonment/pivots, generators/CR rename, vendors).
- **Counsel / Assessor Decisions:** `OD-A12`…`OD-A14` (Lawful basis, legal clocks, data classification, PCI scope, minors/guardian method).
