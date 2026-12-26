# UX Flow Open Items Register

**Status:** Working documentation-gap register · not the formal Project Owner Decision Register.  
**Decision authority:** Formal product, legal, financial, launch and governance decisions remain only in [DECISION_REGISTER.md](../00-governance/DECISION_REGISTER.md) and [RISKS_AND_OPEN_DECISIONS.md](../05-project-management/RISKS_AND_OPEN_DECISIONS.md). This register records unresolved documentation work and links to those decisions; it does not approve scope or policy.

| ID | Open item | Evidence | Required resolution | Status |
|---|---|---|---|---|
| UXF-001 | Resolve 47 path rows without exact destination screen IDs | [Navigation audit](NAVIGATION_AUDIT.md): 405 path rows, 358 with an explicit screen ID, 47 text-only, 0 unknown screen IDs | Classify each as canonical screen, dynamic queue, parent return, external destination, terminal state or formal open product decision; update owning screen specification and module maps | OPEN |
| UXF-002 | Complete per-control interaction contracts | [Interaction audit](INTERACTION_AUDIT.md): 1,284 document-local distinct operation-ID values and 1,769 document-local distinct field-ID values | Expand every action/control into initial state, trigger, preconditions, behavior, validation, success/failure, notification, navigation and recovery; link FR/GEN-B/domain rule and acceptance criteria | OPEN |
| UXF-003 | Decompose nested interfaces | [Interaction audit](INTERACTION_AUDIT.md): 93 keyword search hits for dialog/drawer/modal/wizard/confirmation/sheet; unique interface count not yet known | Review all 405 parent screens; assign UIX IDs where a nested interface has independent purpose, access, entry/exit or lifecycle; do not count ordinary tabs/field errors as independent screens | OPEN |
| UXF-004 | Audit 136 lifecycle models | [State transition index](STATE_TRANSITION_INDEX.md): 132 domain-specific plus 4 shared FRD state diagrams | Verify every transition's trigger, guard/business-rule ID, actor, role/scope, precondition, postcondition, side effects, notification, invalid transition, timeout, retry, recovery and terminal state | OPEN |
| UXF-005 | Verify cross-role handoffs | [Cross-role process flows](flows/cross-role-business-processes.md): 13 process diagrams; some step-to-step actor transitions are only sequence adjacency | Confirm initiator, responsible actor, receiving actor, system-triggered work, approval/rejection, ownership transfer, notification and completion against the BRD/domain specifications | OPEN |
| UXF-006 | Define external destination registry | [Navigation audit](NAVIGATION_AUDIT.md) contains provider sign-in, partner app, email, calendar, external issuer, payment provider and dynamic follow-up wording | Give each external destination an ID, provider/owner, data and consent scope, authentication, callback/return path, timeout/failure handling and deauthorization route | OPEN |
| UXF-007 | Audit role-to-screen eligibility | [Role inventory](ROLE_INVENTORY.md): 35 formal capabilities/roles, five account types and seven organization types; [Access Control](../02-architecture/ACCESS_CONTROL.md) is authoritative | Cross-check all 27 journeys and 405 screens against account state, active context, role, scope, ownership, delegation, consent, separation of duties and release gate; UI visibility is not a grant | OPEN |
| UXF-008 | Validate diagram rendering and visual readability | 471 newly authored Mermaid blocks passed a static envelope check; no Mermaid renderer is available in this working environment | Run a supported Mermaid renderer/preview over every flow file; capture errors and confirm no clipping, overlapping or unreadable nodes; record renderer/version | OPEN |
| UXF-009 | Complete step-level requirements and acceptance trace | [Requirements traceability](../05-project-management/REQUIREMENTS_TRACEABILITY.md) already maps features, FRs, journeys, screens, operations, integrations and criteria; [flow matrix](FLOW_TRACEABILITY_MATRIX.md) links the diagrams | Verify each important branch links to exact FR/FRD acceptance criterion, GEN-B/domain rule, role permission and state transition; identify flows with no requirement/criterion | OPEN |
| UXF-010 | Validate cross-cutting notification behavior | Existing PLT notification lifecycle and shared UX rules are canonical, but process-level recipients/channels/timing are not all linked | For each trigger, confirm recipient, channel, timing, consent, deduplication, retries, quiet hours, expiry, delivery failure and user preference behavior; do not invent recipients | OPEN |
| UXF-011 | Validate direct entry, back navigation and session expiry per screen/action | Common rules exist in the IA, FRD, screen standards and UX specification; generated screen diagrams use a shared recovery skeleton | Confirm direct URLs/deep links, browser history, context switches, back/close, stale session, step-up and safe resumption for each relevant action | OPEN |

| UXF-012 | Assign transition IDs and complete transition contracts for screen-to-screen edges | [Master screen transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md): 428 unique candidate edges; 26 detailed draft contracts; 0 validated | Reconcile all 428 edges to exact action/decision/permission/data/notification/failure/recovery/test contracts; keep source and destination authorization separate | OPEN |
| UXF-013 | Resolve actor and organization taxonomy conflict | [Actor lifecycle crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md): 42 USER, 12 ORG types, 22 org roles, 15 staff roles, 14 system principals; legacy [ROLE_INVENTORY.md](ROLE_INVENTORY.md) states 35 formal capabilities/roles and seven org types | Build a semantic role crosswalk, retire/merge duplicates only with owner decision, and update Access Control/SSOT consistently | OPEN |
| UXF-014 | Reconcile narrative journeys and reusable service processes | [Journey crosswalk](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md): 27 UJ, 50 JRN and 13 BP records linked to 15 parent flows | Map each step to parent flow, screen/system operation, action, decision, requirement and test; preserve one source of truth per behavior | OPEN |
| UXF-015 | Complete lifecycle stage applicability per actor | [Actor lifecycle crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md) defines 20 lifecycle stages and routes each actor; individual applicability matrix remains partial | Mark each applicable stage Y/C/N/A/BLOCKED for all human, organization, staff and machine actors with rationale and entry/exit evidence | OPEN |
| UXF-016 | Verify cross-role handoffs and receiver responsibilities | [Cross-role handoff and swimlane register](CROSS_ROLE_HANDOFF_AND_SWIMLANE_REGISTER.md): 12 new actor-separated scenarios mapped to 12 existing BP records; 0 validated | Validate sender, receiver/queue, assignment, permission, event/notification, SLA, accept/reject, timeout, reassignment, terminal and appeal | OPEN |
| UXF-017 | Join critical transitions and process branches to exact requirements | Master transition catalogue details 26 high-impact paths but exact FR/BR/TC references remain open | Join each critical transition to canonical FR/BR, permission, data owner, integration/event, acceptance criterion and test ID | OPEN |

## Formal owner decisions that remain controlling

Do not convert these into assumptions or close them through a user-flow diagram:

- OD-A04: public launch slice, staffed trust/safety coverage, budget and stop-loss.
- OD-A05: SSOT acceptance process, entry plan, discovery budget and price-test authority.
- OD-A06: initial ICP, anti-personas, registration gates, languages and exclusion impact.
- OD-A09: account recovery method, session lifetimes and break-glass/self-grant conditions.
- OD-A12: lawful bases, controller/processor roles, data classification, statutory clocks and legal classification.
- OD-A13: payment compliance, custody, split settlement, refunds and payouts.
- OD-A14: whether under-18 access can open and what legal/guardian/safeguarding controls are required.
- OD-A15: vendor approvals and spend, including payment, identity, media and AI providers.

Use the formal [Decision Register](../00-governance/DECISION_REGISTER.md) for status, accountable decision-maker and dates. The proposed wedge-flow OD-UF items are not owner approvals.

## Completion policy

An item can be closed only with a source citation, the owning document updated, affected screen/flow links refreshed, and a verification result recorded in [FLOW_COVERAGE_REGISTER.md](FLOW_COVERAGE_REGISTER.md). A text-only route being “understood” informally is not closure evidence.
