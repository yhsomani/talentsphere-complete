# Reports

Each file here records one audit on its date, at the commit it names. None describes the code as it is today: the code, the tests and [ARCHITECTURE](../ARCHITECTURE.md) win ([authority order](../INDEX.md#authority-order)). The list is in [INDEX](../INDEX.md#reports).

- Do not load a report by default. Open one when a gap, task or decision points at it.
- A finding is current only if the [gap register](../governance/GAP_REGISTER.md), the [tracker](../governance/IMPLEMENTATION_TRACKER.md), the code or a test confirms it.
- Do not rewrite a report to match later code. Put a dated correction at the top and keep the rest.
- New findings go to the gap register. Add a report only for a new audit, and link it from INDEX.
- `tests/integration/privacy-boundaries.test.ts` cites `ENGINEERING_AUDIT_2026-12-02.md`, so that file keeps its name.
