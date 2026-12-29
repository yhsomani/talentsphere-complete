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
| OD-A16 | Proposals and contradictions of 28 December 2026 | Apply GAP-401 to GAP-440 to the specifications. Settle CF-62 to CF-83 with the agent's recommendation, taking the stricter side where a value protects people. Items that need counsel, a tax adviser or finance are written but stay unconfirmed. | 2026-12-28 | Project owner |
| OD-A17 | Major and minor review findings of 29 December 2026 | Apply all of GAP-447 to GAP-530, including rows that touch law, children, money and security. No legal, tax or finance advice has been taken; those values stay unconfirmed. GAP-441 to GAP-446 are not part of this decision. | 2026-12-29 | Project owner |

These, OD-A16 and OD-A17 are the only OD-A decisions recorded as approved in this register. The remaining OD-A items below are open.

## How OD-A16 was applied

The owner delegated the choices below and has not reviewed them one by one. "To confirm" names who must still agree before release; OD-A16 does not replace that.

| ID | Choice written into the specifications | To confirm |
|---|---|---|
| CF-62 | No outside consumer sign-in provider at R0; INT-62 stays proposed | Security, before any vendor (OD-A15) |
| CF-63 | The platform never stores a personal identity document | Counsel |
| CF-64 | An unfinished child account is removed after 14 days | Counsel |
| CF-65 | A support access grant lasts at most 60 minutes | — |
| CF-66 | Emergency access needs two people, lasts 30 minutes, review within 2 working days | Security lead |
| CF-67 | SMS is never step-up for a sensitivity-4 action | Security lead |
| CF-68 | Grievance receipt within 24 hours and answer within 7 days | Counsel (OD-33) |
| CF-69 | Course video at most 5 GB and 3 hours | Architect |
| CF-70 | Free keeps 3 résumés, Plus keeps 20 (the business model said 30) | Owner with finance (OD-15) |
| CF-71 | A second person for a refund outside the rule above INR 5,000 | Finance |
| CF-72 | A restricted employer's running applications are paused; the candidate can withdraw or decline but not accept | Trust lead |
| CF-73 | A freelance dispute is possible until release | — |
| CF-74 | Restrict at once; a deletion blocked by a duty gets an end date or partial erasure | Counsel |
| CF-75 | Proofs within 10 minutes; every join needs a ticket and a second approver and can be undone for 30 days | — |
| CF-76 | A deleted project keeps confirmed E2 | — |
| CF-77 | Moderators, then members, are asked to take over; otherwise the community is archived | — |
| CF-78 | A safety suspension decided by a person, or an account restriction, cancels future bookings with a full refund. The automatic report-driven stop does not cancel adults' bookings | Trust lead |
| CF-79 | Organization records cannot be merged | — |
| CF-80 | AI summaries in hiring are off and cannot be turned on before the AI quality gate | — |
| CF-81 | The three described users are placed in the user type catalogue §10 | — |
| CF-82 | A job post held before publication waits for a named person, as does the block on sessions with minors (GAP-411) | Child-safety lead with counsel, for the block |
| CF-83 | A removed, hidden or restricted item leaves search within 10 seconds, always | Architecture lead |

Proposals that need a further confirmation: GAP-401 (counsel, finance), 405 to 407 (counsel), 410 (finance, counsel), 411 (child-safety lead, counsel), 412, 414, 416 (finance), 421, 422, 424, 425 (counsel), 426 (finance, counsel), 427 (finance), 428 (tax adviser, OD-14).

Still open from this round: CF-84 to CF-86 in [Risks and Open Decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md).

## How OD-A17 was applied

The owner approved the rows as a set and had not reviewed them one by one. Where a row offered a choice, the agent chose as below. "To confirm" names who must still agree before release.

| GAP | Choice written into the specifications | To confirm |
|---|---|---|
| 449 | A banned person's proved contacts are kept in a disclosed block record for 24 months | Counsel |
| 458 | The review template's alternatives and risks sections do not apply to domain specifications | — |
| 478 | Unmatched bank money is resolved within 10 working days | Finance |
| 502, 524 | Under-18 access stays in R3 as designed, but no country switches it on before CAM-F10 is released there | Counsel and independent safeguarding reviewer (OD-A14) |
| 514, 516 | Journey notes corrected; the lifecycle feature column is a navigation aid, not coverage | — |
| 517 | The catalogue lists only dependencies that the specification names. It may leave out a later-release one or one that would close a loop; the validator checks this | — |
| 520 | CAR-F01 stays in R1 and stores only the goal there | — |
| 521 | ORG-F08 depends on LRN-F02; paths are optional | — |
| 522 | Interview experiences are published only by JOB-F08 | — |
| 523, 528 | The feed is a should-have; the command menu moves to R2 and search offers actions in R1 | — |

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
- [Values and thresholds](VALUES_REGISTER.md)
- [Product and document authority](../../SSOT.md)
