# TalentSphere — User-Flow Coverage Register

**Status:** WORKING REGISTER. It holds the current counts and check results of the flow documentation, not a history. Git holds earlier results.  
**Limit:** counts show what is written down. They do not show that a flow is correct, tested or approved. No flow is `VALIDATED` or `APPROVED`. The statuses are defined in the [flow standards](FLOW_STANDARDS.md#8-review-statuses).

## 1. Inventory

| Subject | Count | Drafted | Validated | Owner or source |
| --- | --: | --: | --: | --- |
| Product domains, with one module map each | 22 | 22 | 0 | [Feature catalogue](../01-product/FEATURE_CATALOG.md) |
| Features, each with at least one screen | 214 | 214 | 0 | [Feature catalogue](../01-product/FEATURE_CATALOG.md) |
| Screens, each with one flow diagram | 405 | 405 | 0 | [Screen inventory](SCREEN_INVENTORY.md) |
| Platform overview diagrams | 3 | 3 | 0 | [Platform overview](flows/platform-overview.md) |
| User journeys, with 221 steps | 27 | 27 | 0 | [User journeys](../01-product/USER_JOURNEYS.md); [diagrams](flows/role-based-journeys.md) |
| Business processes | 13 | 13 | 0 | [BRD §13](../01-product/BRD.md#13-business-processes); [diagrams](flows/cross-role-business-processes.md) |
| Process journeys (proposed) | 50 | 50 | 0 | [Journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md); [crosswalk](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md) |
| Parent flow and its child flows | 1 + 15 | 16 | 0 | [Master ecosystem flow](MASTER_ECOSYSTEM_FLOW.md) |
| Cross-role swimlanes | 12 | 12 | 0 | [Swimlane register](CROSS_ROLE_HANDOFF_AND_SWIMLANE_REGISTER.md) |
| Screen-to-screen edges | 927 | 90 with a full contract | 0 | [Transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md) |
| State diagrams, 132 in feature specifications and 4 in the FRD | 136 | 136 | 0 | [State transition index](STATE_AND_RECOVERY_AUDIT_REGISTER.md#8-state-transition-index) |
| Object life cycles to audit across domains | 33 | 33 | 0 | [State and recovery register](STATE_AND_RECOVERY_AUDIT_REGISTER.md) |
| Critical decision contracts, with 4 diagrams | 28 | 28 | 0 | [Decision point catalogue](DECISION_POINT_CATALOGUE.md) |
| Proposed end-to-end scenarios | 15 | 15 | 0 executed | [Flow traceability crosswalk](FLOW_TRACEABILITY_MATRIX.md#7-parent-flow-traceability-crosswalk-draft) |
| Operation IDs named in screens | 1,282 | — | 0 contracts audited | Screen files; 1,284 when counted per file |
| Field IDs in screens | 1,769 | — | 0 | Screen files |
| Dialogs, drawers and wizards with their own ID | Not counted | — | 0 | UXF-003; 93 keyword hits are only a search result |

The actor counts are in the [actor catalogue](../01-product/USER_TYPE_AND_ROLE_CATALOG.md#10-relation-to-the-authorization-model). People, organization types, roles and capabilities are different kinds of record and are never added.

## 2. Screens by domain group

| Domain group | Screens and flows | Module maps | Flow file |
| --- | --: | --: | --- |
| CAM / FRL / VEN | 57 | 3 | [Flows](../features/campus-freelance-ventures/FLOWS.md) |
| IDN / PRO | 40 | 2 | [Flows](../features/identity-profile/FLOWS.md) |
| JOB / REC | 38 | 2 | [Flows](../features/jobs-recruitment/FLOWS.md) |
| LRN | 39 | 1 | [Flows](../features/learning/FLOWS.md) |
| ORG / PAY | 42 | 2 | [Flows](../features/organizations-commerce/FLOWS.md) |
| PRJ / CAR / MNT | 41 | 3 | [Flows](../features/portfolio-career-mentorship/FLOWS.md) |
| SKL / ASM / CRD | 46 | 3 | [Flows](../features/skills-assessment-credentials/FLOWS.md) |
| SOC / MSG / COM / EVT | 48 | 4 | [Flows](../features/social-community-events/FLOWS.md) |
| TRS / PLT | 54 | 2 | [Flows](../features/trust-platform/FLOWS.md) |
| **Total** | **405** | **22** | **9 files** |

Features by release: R0 14 · R1 49 · R2 52 · R3 50 · R4 34 · R5 15.

## 3. What a diagram or link does not prove

- A link between a feature and a screen shows that one specification names the other. It does not prove that every action of the feature can be reached there.
- An edge between two screens is a candidate until its contract states actor, permission, data, failure and recovery.
- A module map shows a subset of the edges of its domain.
- The full scope is R1 to R5 (OD-A01). The first public slice, the first customer, languages, legal bases, payment custody and access under 18 wait for their owner decisions; see [open items](#71-formal-owner-decisions-that-remain-controlling).

## 4. Evidence status

Checked on 28 December 2026, on the working tree that introduced this register, based on commit `7ddefc0`. Only the link check can be repeated from this repository (`scripts/documentation_integrity.py`). The scripts for rendering, navigation and links between documents were temporary and are not kept here, so those rows are results of that day and not a standing check.

| Check | Result | Limit |
| --- | --- | --- |
| Navigation rows name an entry and an exit | PASS, 405 of 405; 0 unknown screens | Permissions, direct addresses and back behaviour not audited (UXF-007, UXF-011) |
| Edge count against the catalogue | PASS, 927 | Counts only |
| Links between feature, screen, API, data, event, permission and matrix | PASS after correction of the mismatches found | Agreement between documents, not correctness |
| Mermaid diagrams drawn by a renderer | 723 of 723 rendered with Mermaid 11.17.2 in Chromium on 28 December 2026 | Readability and text alternatives NOT RUN (UXF-008) |
| Internal links and anchors | PASS | — |
| Contract of every control | OPEN | UXF-002 |
| State transitions, one by one | OPEN | UXF-004, UXF-019 |
| Cross-role hand-offs with the receiving side | OPEN | UXF-005, UXF-016 |
| Notifications: recipient, channel, timing | OPEN | UXF-010 |

## 5. Evidence that no document can supply

None of the following has been done for this blueprint: interviews with users or buyers, a usability test, a test with assistive technology, hands-on testing of competitors, independent market sizing, a qualified legal opinion, an outside security assessment, and a full review of the flows by a human specialist. Until they exist, statements that depend on them stay assumptions.

## 6. When a flow is validated

A screen flow is `VALIDATED` only when all of these are true:

1. Entry and direct access were checked, with role, scope, ownership and consent from [Access Control](../02-architecture/ACCESS_CONTROL.md).
2. Every control has its [interaction contract](FLOW_STANDARDS.md#3-interaction-contract).
3. Loading, empty, error, offline, timeout, cancel, back and session paths that apply are complete.
4. Every branch reaches a named destination.
5. The rule, requirement and criterion are cited.
6. State changes, side effects, hand-offs and notifications are explicit.
7. The diagram is drawn without an error and a person has read it.

A domain, role or process flow is validated only when all its screen flows and hand-offs are, and its open policy decisions are marked.

## 7. Flow open items

Merged from `FLOW_OPEN_ITEMS.md` on 2026-12-29; the status lines below apply to this section only.

**Status:** Working documentation-gap register · not the formal Project Owner Decision Register.  
**Decision authority:** Formal product, legal, financial, launch and governance decisions remain only in [DECISION_REGISTER.md](../00-governance/DECISION_REGISTER.md) and [RISKS_AND_OPEN_DECISIONS.md](../05-project-management/RISKS_AND_OPEN_DECISIONS.md). This register records unresolved documentation work and links to those decisions; it does not approve scope or policy.

| ID | Open item | Evidence | Required resolution | Status |
|---|---|---|---|---|
| UXF-001 | Resolve 47 path rows without exact destination screen IDs | 27 Dec 2026: re-measured per half and across all three row forms, 203 rows had a gap (93 no exit ID, 158 no entry ID, 93 screens named by no other row). All 203 rewritten in the owning screen files; 0 rows now lack a screen ID or defined tag; 0 screen IDs removed | Classified with the [navigation tags](SCREEN_SPECIFICATIONS.md#destination-and-entry-tags); screen files, Screen Inventory and transition catalogue synchronized | RESOLVED — navigation-row level; permissions and deep links stay under UXF-007 and UXF-011 |
| UXF-002 | Complete per-control interaction contracts | [Contract](FLOW_STANDARDS.md#3-interaction-contract): 1,284 document-local distinct operation-ID values and 1,769 document-local distinct field-ID values | Expand every action/control into initial state, trigger, preconditions, behavior, validation, success/failure, notification, navigation and recovery; link FR/GEN-B/domain rule and acceptance criteria | OPEN |
| UXF-003 | Decompose nested interfaces | 93 keyword search hits for dialog/drawer/modal/wizard/confirmation/sheet; unique interface count not yet known | Review all 405 parent screens; assign UIX IDs where a nested interface has independent purpose, access, entry/exit or lifecycle; do not count ordinary tabs/field errors as independent screens | OPEN |
| UXF-004 | Audit 136 lifecycle models | [State transition index](STATE_AND_RECOVERY_AUDIT_REGISTER.md#8-state-transition-index): 132 domain-specific plus 4 shared FRD state diagrams | Verify every transition's trigger, guard/business-rule ID, actor, role/scope, precondition, postcondition, side effects, notification, invalid transition, timeout, retry, recovery and terminal state | OPEN |
| UXF-005 | Verify cross-role handoffs | [Cross-role process flows](flows/cross-role-business-processes.md): 13 process diagrams; some step-to-step actor transitions are only sequence adjacency | Confirm initiator, responsible actor, receiving actor, system-triggered work, approval/rejection, ownership transfer, notification and completion against the BRD/domain specifications | OPEN |
| UXF-006 | Define external destination registry | [Integration specification §7.2](../02-architecture/INTEGRATION_SPECIFICATION.md#72-screen-hand-offs-to-outside-services), 27 Dec 2026: 15 hand-offs, each keyed by its INT contract or feature and the screens that use it, with data that leaves, consent and trust, way back, failure and how it ends. Eight screens that handed off without an `[external]` tag were tagged | Registry drafted from the INT contracts and screen states; no new ID family | RESOLVED — drafted; consumer sign-in is INT-62, see UXF-024 |
| UXF-007 | Audit role-to-screen eligibility | 35 capabilities and roles, five account types and seven organization types in [Access Control](../02-architecture/ACCESS_CONTROL.md) | Cross-check all 27 journeys and 405 screens against account state, active context, role, scope, ownership, delegation, consent, separation of duties and release gate; UI visibility is not a grant | OPEN |
| UXF-008 | Validate visual readability of the diagrams | All Mermaid blocks were drawn without error on 28 Dec 2026; see the [coverage register](#4-evidence-status). Nobody has looked at each picture | Check every diagram for clipping, overlap, unreadable nodes and a text alternative; record the reviewer | PARTIAL — rendering done, readability OPEN |
| UXF-009 | Complete step-level requirements and acceptance trace | [Requirements traceability](../05-project-management/REQUIREMENTS_TRACEABILITY.md) already maps features, FRs, journeys, screens, operations, integrations and criteria; [flow matrix](FLOW_TRACEABILITY_MATRIX.md) links the diagrams | Verify each important branch links to exact FR/FRD acceptance criterion, GEN-B/domain rule, role permission and state transition; identify flows with no requirement/criterion | OPEN |
| UXF-010 | Validate cross-cutting notification behavior | Existing PLT notification lifecycle and shared UX rules are canonical, but process-level recipients/channels/timing are not all linked | For each trigger, confirm recipient, channel, timing, consent, deduplication, retries, quiet hours, expiry, delivery failure and user preference behavior; do not invent recipients | OPEN |
| UXF-011 | Validate direct entry, back navigation and session expiry per screen/action | Common rules exist in the IA, FRD, screen standards and UX specification; generated screen diagrams use a shared recovery skeleton | Confirm direct URLs/deep links, browser history, context switches, back/close, stale session, step-up and safe resumption for each relevant action | OPEN |
| UXF-012 | Assign transition IDs and complete transition contracts for screen-to-screen edges | [Master screen transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md): 927 unique candidate edges (428 before 27 Dec); 90 detailed draft contracts; 0 validated | Reconcile all 927 edges to exact action/decision/permission/data/notification/failure/recovery/test contracts; keep source and destination authorization separate | PARTIAL — 90 contracts drafted 27 Dec 2026: sign-in and payment (24, catalogue §5.1), assessment, hiring and support (23, §5.2), learning and organizations (11, §5.3), privacy requests (14, §5.4), profile (18, §5.5); the other 837 links OPEN |
| UXF-013 | Resolve actor and organization taxonomy conflict | [Actor catalogue §10](../01-product/USER_TYPE_AND_ROLE_CATALOG.md#10-relation-to-the-authorization-model), 28 Dec 2026: all 105 records joined to [Access Control](../02-architecture/ACCESS_CONTROL.md); 9 have no equivalent; the duplicate role inventory is gone | Owner reviews the join and decides on the sponsor, multi-entity group and organization privacy duties | PROPOSED — owner review |
| UXF-014 | Reconcile narrative journeys and reusable service processes | [Journey crosswalk](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md): 27 UJ, 50 JRN and 13 BP records linked to 15 parent flows | Map each step to parent flow, screen/system operation, action, decision, requirement and test; preserve one source of truth per behavior | OPEN |
| UXF-015 | Complete lifecycle stage applicability per actor | [Actor lifecycle crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md) defines 20 lifecycle stages and routes each actor; individual applicability matrix remains partial | Mark each applicable stage Y/C/N/A/BLOCKED for all human, organization, staff and machine actors with rationale and entry/exit evidence | OPEN |
| UXF-016 | Verify cross-role handoffs and receiver responsibilities | [Cross-role handoff and swimlane register](CROSS_ROLE_HANDOFF_AND_SWIMLANE_REGISTER.md): 12 new actor-separated scenarios mapped to 12 existing BP records; 0 validated | Validate sender, receiver/queue, assignment, permission, event/notification, SLA, accept/reject, timeout, reassignment, terminal and appeal | OPEN |
| UXF-017 | Join critical transitions and process branches to exact requirements | Master transition catalogue: All 90 critical transitions in catalogue §5 joined to exact .R/.A/.T and business-rule IDs where the sources have them, on 27 Dec 2026; the privacy-path joins to PRO-F05, ORG-F09, PLT-F06, TRS-F02, TRS-F03 and TRS-F07, and the joins of grant checkout, the coding workspace and credential issuing to PAY-F03, PAY-F05, ASM-F02, ASM-F03, CRD-F01 and CRD-F02, were added in later passes; no contract in §5.1 to §5.4 names an unjoined feature, and §5.5 names one (MSG contact rules, NAV-GF-0654); process branches were not checked in this work | Join each critical transition to canonical FR/BR, permission, data owner, integration/event, acceptance criterion and test ID | PARTIAL |
| UXF-018 | Resolve product decision contracts to canonical rule and requirement IDs | [Decision Point Catalogue §2.1](DECISION_POINT_CATALOGUE.md#21-governing-rules-requirements-and-tests), 28 Dec 2026: all 28 decisions joined; the summaries that differed from their rules were corrected to the rule | Owner decisions named in the last column of §2.1; validation of each decision under §8 | PARTIAL — joined, not validated |
| UXF-019 | Audit state transitions and recovery across business objects | [State and Recovery Audit Register](STATE_AND_RECOVERY_AUDIT_REGISTER.md): 33 object lifecycle audit records; existing [State Transition Index](STATE_AND_RECOVERY_AUDIT_REGISTER.md#8-state-transition-index) contains 136 diagram blocks | Verify valid/invalid transitions, trigger, actor, guard, side effects, timeout, retry, compensation, terminal/reopen, notification and appeal for every source state machine | OPEN |
| UXF-020 | Validate parent-flow end-to-end traceability | [Flow Traceability Crosswalk](FLOW_TRACEABILITY_MATRIX.md#7-parent-flow-traceability-crosswalk-draft): 15 parent flow rows and 15 proposed TC-GF scenarios | Resolve exact actor/role/screen/action/decision/requirement/rule/data/integration/test/release links; run each test only in an authorized future validation phase | OPEN |
| UXF-021 | SOC-S02 and TRS-S02 both claimed `/settings/safety` and both listed blocked people | Route scan of 405 screens, 27 Dec 2026: the only exact duplicate full-page route; TRS-S02's "Unblock" had no action ID | SOC-S02 moved to `/settings/safety/contact` and owns the block list; TRS-S02 links to it; information architecture §2.3 updated | PROPOSED — owner review |
| UXF-022 | PAY-S14 to PAY-S19 were reached from a "Finance home" that no screen owned | Information architecture §2.6 listed `/finance` with no screen | `/finance` opens the finance section of TRS-S21; the six PAY rows name TRS-S21; information architecture §2.6 updated | PROPOSED — owner review |
| UXF-023 | 197 screen-to-screen edges were named only by the destination's entry, not by the source's exit | [Transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md), 27 Dec 2026: 164 added to 83 source exit rows (with 8 more edges found while replacing words such as "checkout" and "thread" with screen IDs); the remaining 33 leave PLT-S01, whose exit is the rule "the item named in the notification" | Source exit rows updated; catalogue rows re-statused; 0 screen IDs removed | RESOLVED |
| UXF-024 | Consumer sign-in providers have no integration contract | INT-62 was written on 28 Dec 2026 from the rules already in the identity specification. IDN-F01 and IDN-F02 now cite it, and the screens no longer name a provider | No provider at R0 (decided 28 Dec 2026, CF-62); a vendor needs approval under OD-A15; security review of the protocol checks and time limits | PROPOSED — contract drafted; no provider at R0 |

### 7.1 Formal owner decisions that remain controlling

Do not convert these into assumptions or close them through a user-flow diagram:

- OD-A04: public launch slice, staffed trust/safety coverage, budget and stop-loss.
- OD-A05: SSOT acceptance process, entry plan, discovery budget and price-test authority.
- OD-A06: initial ICP, anti-personas, registration gates, languages and exclusion impact.
- OD-A09: account recovery method, session lifetimes and break-glass/self-grant conditions.
- OD-A12: lawful bases, controller/processor roles, data classification, statutory clocks and legal classification.
- OD-A13: payment compliance, custody, split settlement, refunds and payouts.
- OD-A14: whether under-18 access can open and what legal/guardian/safeguarding controls are required.
- OD-A15: vendor approvals and spend, including payment, identity, media and AI providers.

Use the formal [Decision Register](../00-governance/DECISION_REGISTER.md) for status, accountable decision-maker and dates.

### 7.2 Completion policy

An item can be closed only with a source citation, the owning document updated, affected screen/flow links refreshed, and a verification result recorded in this register. A text-only route being “understood” informally is not closure evidence.
