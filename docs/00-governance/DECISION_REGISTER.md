# Decision Register

This is the sole canonical record of formal project-owner decisions. It records only decisions with a named decision-maker and date. Proposed defaults, assumptions, agent recommendations, and draft specifications are not approvals.

## Decision rules

- A decision must include an ID, outcome, date, named decision-maker, rationale or alternatives where material, and affected canonical documents.
- A working assumption or `PROPOSED` item is not an approved decision.
- Owner decisions do not override legal duties, safety controls, or release gates.
- A decision that changes product scope must update SSOT, the owning product document, and traceability in the same change.
- Open decision questions OD-01…OD-44 and unresolved conflicts CF-01… are owned by [Risks and Open Decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md).

## Owner decisions approved

| ID | Decision | Approved outcome | Date | Decision-maker |
|---|---|---|---|---|
| OD-A01 | Full product scope | Keep the full multi-release R1–R5 roadmap as committed scope. Release gates, sequencing, budget, and staffing remain separately controlled. | 2026-12-25 | Project owner |
| OD-A02 | Entry wedge | Keep a broad Indian final-year student + startup launch without a concierge bundle. This does not settle the exact ICP, languages, operating cover, or launch slice. | 2026-12-25 | Project owner |
| OD-A03 | Monetization validation | Include a real payment test in the R1 pilot and select one primary revenue stream for that test. This does not approve payment custody, provider, tax, pricing, or PCI scope. | 2026-12-25 | Project owner |

These are the only OD-A decisions recorded as approved in this register. The remaining OD-A items below are open.

## Pending owner decisions

| ID | Decision required | Accountable decision-maker | Required before |
|---|---|---|---|
| OD-A04 | Approve the public launch slice, funded staffing and trust/safety coverage, discovery budget, cash limits, and stop-loss boundaries. | Owner with Finance and Trust & Safety | Public pilot / launch |
| OD-A05 | Approve the per-release SSOT acceptance process, entry plan, discovery budget, and price-test authority; map every outstanding decision to a gate or defer it explicitly. | Owner | Before treating the product blueprint as accepted for delivery |
| OD-A06 | Confirm the initial ideal customer profile and anti-personas, registration gates, launch languages, and exclusion impact. | Owner with Product and UX | Before pilot recruitment |
| OD-A07 | Approve a workload statement covering expected active users, peak concurrency/mix, largest tenant and pipeline, data volumes, and cost ceiling. | Owner with CTO and Finance | Before performance sign-off |
| OD-A08 | Approve the release-specific SLO and disaster-recovery path, including which objectives remain internal and whether any may become contractual. | Owner with CTO and Operations | Before external service commitments |
| OD-A09 | Decide account recovery method, session lifetimes, and break-glass/self-grant conditions. | Owner with Security lead | Before R1 opens |
| OD-A10 | Set abandonment criteria, maximum funded loss per release, and measurable pivot triggers. | Owner with Finance | Before build and each release funding gate |
| OD-A11 | Decide whether read-only generated indexes, matrices, and identifier censuses are allowed, and settle the agent risk-class naming convention. | Owner with Governance | Before governance automation changes |
| OD-A12 | Confirm lawful bases, controller/processor roles, data classification, statutory response clocks, and the platform's legal classification. | Qualified counsel; owner accepts resulting product changes | Before affected public data and platform workflows |
| OD-A13 | Confirm payment compliance scope (including applicable PCI assessment) and the legally approved model for payment custody, split settlement, refunds, and payouts. | Counsel, qualified assessor, Finance, and owner | Before payment release; held-funds flows require separate approval |
| OD-A14 | Decide whether under-18 access can open, and approve age/guardian verification, staffed safeguarding, and independent review. | Counsel and independent safeguarding reviewer; owner makes go/no-go | Before any under-18 product work is enabled |
| OD-A15 | Approve vendors and spend in risk order, including payment, identity, sandbox, media, and AI providers with data, security, and exit terms. | Owner with Security, Privacy, and Finance | Before vendor commitment |

## Engineering and documentation direction

The following are target-design directions recorded in the canonical architecture and governance documents. They are not a substitute for owner approval where the decision affects budget, launch, legal position, or external commitments:

- Domain and surface tiering, with active, designed, and deferred work distinguished.
- One authoritative writer per domain entity and explicit interface/event contracts.
- A modular application as the default; separate only workloads that need an independent security, reliability, or scaling boundary.
- Workload evidence before capacity, SLO, and cost commitments.
- Security assurance based on data sensitivity, least privilege, step-up, recovery, and tenant-isolation invariants.
- A screen-by-state matrix, offline decision table, and risk-tiered release gates.

## Related registers

- [Risks, dependencies, open decisions, and document conflicts](../05-project-management/RISKS_AND_OPEN_DECISIONS.md)
- [Risk summary](RISK_REGISTER.md)
- [Values and thresholds](VALUES_REGISTER.md)
- [Product and document authority](../../SSOT.md)
