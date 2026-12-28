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
| State diagrams, 132 in feature specifications and 4 in the FRD | 136 | 136 | 0 | [State transition index](STATE_TRANSITION_INDEX.md) |
| Object life cycles to audit across domains | 33 | 33 | 0 | [State and recovery register](STATE_AND_RECOVERY_AUDIT_REGISTER.md) |
| Critical decision contracts, with 4 diagrams | 28 | 28 | 0 | [Decision point catalogue](DECISION_POINT_CATALOGUE.md) |
| Proposed end-to-end scenarios | 15 | 15 | 0 executed | [Flow traceability crosswalk](FLOW_TRACEABILITY_CROSSWALK.md) |
| Operation IDs named in screens | 1,282 | — | 0 contracts audited | Screen files; 1,284 when counted per file |
| Field IDs in screens | 1,769 | — | 0 | Screen files |
| Dialogs, drawers and wizards with their own ID | Not counted | — | 0 | UXF-003; 93 keyword hits are only a search result |

The actor counts are in the [actor catalogue](../01-product/USER_TYPE_AND_ROLE_CATALOG.md#10-relation-to-the-authorization-model). People, organization types, roles and capabilities are different kinds of record and are never added.

## 2. Screens by domain group

| Domain group | Screens and flows | Module maps | Flow file |
| --- | --: | --: | --- |
| CAM / FRL / VEN | 57 | 3 | [Flows](flows/campus-freelance-ventures.md) |
| IDN / PRO | 40 | 2 | [Flows](flows/identity-profile.md) |
| JOB / REC | 38 | 2 | [Flows](flows/jobs-recruitment.md) |
| LRN | 39 | 1 | [Flows](flows/learning.md) |
| ORG / PAY | 42 | 2 | [Flows](flows/organizations-commerce.md) |
| PRJ / CAR / MNT | 41 | 3 | [Flows](flows/portfolio-career-mentorship.md) |
| SKL / ASM / CRD | 46 | 3 | [Flows](flows/skills-assessment-credentials.md) |
| SOC / MSG / COM / EVT | 48 | 4 | [Flows](flows/social-community-events.md) |
| TRS / PLT | 54 | 2 | [Flows](flows/trust-platform.md) |
| **Total** | **405** | **22** | **9 files** |

Features by release: R0 14 · R1 50 · R2 51 · R3 50 · R4 34 · R5 15.

## 3. What a diagram or link does not prove

- A link between a feature and a screen shows that one specification names the other. It does not prove that every action of the feature can be reached there.
- An edge between two screens is a candidate until its contract states actor, permission, data, failure and recovery.
- A module map shows a subset of the edges of its domain.
- The full scope is R1 to R5 (OD-A01). The first public slice, the first customer, languages, legal bases, payment custody and access under 18 wait for their owner decisions; see [open items](FLOW_OPEN_ITEMS.md#formal-owner-decisions-that-remain-controlling).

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
