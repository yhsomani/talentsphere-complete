# TalentSphere — User-Flow Coverage Register

**Status:** Documentation production baseline · updated 26 December 2026 on branch `docs/full-product-user-flow-architecture-2026-12-26`.  
**No completion claim:** All generated flow diagrams remain DRAFT; Mermaid rendering and independent interaction/state audits have not passed.

## 1. Evidence-backed inventory and diagram counts

| Measure | Identified | Documented / drafted | Validated | Render-checked | Approved |
|---|---:|---:|---:|---:|---:|
| Product domains | 22 | 22 in feature catalogue and module maps | 0 | 0 | 0 |
| Catalogued features | 214 | 214 mapped to at least one screen in the generated inventory crosswalk | 0 end-to-end audits | 0 | 0 |
| First-class screen specifications | 405 | 405 canonical specs | 0 | 0 | 0 |
| Unique screen IDs | 405 | 405 | 405 unique at discovery | n/a | n/a |
| Individual screen-flow diagrams | 405 expected | **405 DRAFT** | 0 | 0 | 0 |
| Module-level diagrams | 22 domain maps expected | **22 DRAFT** | 0 | 0 | 0 |
| Platform-level overview diagrams | 1 overview expected | **3 DRAFT maps** (platform flow, IA context map, personal navigation map) | 0 | 0 | 0 |
| Narrative user journeys | 27 | 27 canonical narrative journeys | 0 | 0 | 0 |
| Role/journey diagrams | 27 expected | **27 DRAFT** | 0 | 0 | 0 |
| Journey steps diagrammed | 221 source table rows | 221 in journey diagrams | 0 | 0 | 0 |
| BRD business processes | 13 | 13 canonical process descriptions | 0 | 0 | 0 |
| Cross-role process diagrams | 13 expected | **13 DRAFT** (7 reused from BRD, 6 diagrammed from BRD step tables) | 0 | 0 | 0 |
| Feature-specific state diagrams | 132 | 132 indexed at source | 0 transition audits | 0 | 0 |
| Shared FRD state diagrams | 4 | 4 indexed at source | 0 transition audits | 0 | 0 |
| Total state diagram blocks | 136 | 136 inventoried | 0 | 0 | 0 |
| Workflow-bearing nested interfaces | Not yet counted | Embedded in parent screen specs; separate census pending | 0 | 0 | 0 |
| Distinct operation-ID values (summed per source file) | 1,284 | 1,284 inventoried | 0 contracts audited | n/a | 0 |
| Distinct field-ID values (summed per source file) | 1,769 | 1,769 inventoried | 0 field/control audits | n/a | 0 |
| Independently audited interaction contracts | To be audited per screen/action | Source action IDs and field tables exist; generated flow metadata exists | 0 | 0 | 0 |
| Path / From-to rows | 405 | 405 inventoried | 405 entry/exit completeness checks (27 Dec 2026) | n/a | 0 |
| Path rows with an explicit screen ID | 405 expected | 405 contain screen IDs | 0 full route audits | n/a | 0 |
| Path rows without an explicit screen ID or destination tag in either half | 0 target | **0** (was 47 rows with no ID at all, and 203 rows with a gap in one half) | Scripted re-extraction, 27 Dec 2026 | n/a | 0 |
| Unknown screen IDs in source Path rows | 0 | **0 found** | Static reference check | n/a | n/a |
| Overlay keyword hits | To classify | 93 search hits; not unique interface count | 0 overlay census | 0 | 0 |

**Generated flow-diagram arithmetic:** 405 screen + 22 module + 28 journey-file diagrams (27 journeys + 1 shared lane map) + 13 cross-role process + 3 platform = **471 Mermaid blocks**. The 136 state diagrams are pre-existing authoritative lifecycle diagrams indexed separately, not counted as newly authored flow diagrams.

## 2. Domain coverage

| Domain group | Screen specs / flows | Module maps | Flow file |
|---|---:|---:|---|
| CAM / FRL / VEN | 57 / 57 | 3 | [Flows](flows/campus-freelance-ventures.md) |
| IDN / PRO | 40 / 40 | 2 | [Flows](flows/identity-profile.md) |
| JOB / REC | 38 / 38 | 2 | [Flows](flows/jobs-recruitment.md) |
| LRN | 39 / 39 | 1 | [Flows](flows/learning.md) |
| ORG / PAY | 42 / 42 | 2 | [Flows](flows/organizations-commerce.md) |
| PRJ / CAR / MNT | 41 / 41 | 3 | [Flows](flows/portfolio-career-mentorship.md) |
| SKL / ASM / CRD | 46 / 46 | 3 | [Flows](flows/skills-assessment-credentials.md) |
| SOC / MSG / COM / EVT | 48 / 48 | 4 | [Flows](flows/social-community-events.md) |
| TRS / PLT | 54 / 54 | 2 | [Flows](flows/trust-platform.md) |
| **Total** | **405 / 405** | **22** | **9 flow files** |

Feature allocation by release: R0 14 · R1 50 · R2 51 · R3 50 · R4 34 · R5 15.

## 3. Role coverage

- 8 personal capabilities.
- 17 organization roles.
- 10 staff roles.
- 5 account types and 7 organization types.
- 27 narrative user journeys and 27 draft journey diagrams.

The role inventory is an index only. Permissions, scope, consent, relationship, delegation and staff access are governed by [Access Control](../02-architecture/ACCESS_CONTROL.md). Screen access labels are not independent grants.

## 4. Batch status and evidence

| Batch | Output | State | Evidence / outstanding |
|---|---|---|---|
| Discovery and authority reconciliation | Source hierarchy and scope conflict analysis | **PASS — discovery baseline** | Full product R1–R5 remains approved under OD-A01; wedge set stays PROPOSED |
| Role inventory | Account and role index | **DRAFTED** | [ROLE_INVENTORY.md](ROLE_INVENTORY.md); permissions remain canonical in Access Control |
| Screen inventory | 405 unique screens and reverse feature-to-screen register | **DRAFTED** | [SCREEN_INVENTORY.md](SCREEN_INVENTORY.md) |
| Platform overview | 3 context/navigation diagrams | **DRAFTED** | [Platform overview](flows/platform-overview.md) |
| Module maps | 22 maps across 9 domain groups | **DRAFTED** | Nine flow companions |
| Individual screen flows | 405 diagrams | **DRAFTED** | Nine flow companions; no action-level audit passed |
| Role-based journeys | 27 diagrams / 221 steps | **DRAFTED** | [Role-based journeys](flows/role-based-journeys.md); feature-to-screen associations indexed |
| Cross-role processes | 13 diagrams | **DRAFTED** | [Cross-role processes](flows/cross-role-business-processes.md); control failure branches often remain OPEN |
| State architecture | 136 source diagrams indexed | **DISCOVERED** | [State transition index](STATE_TRANSITION_INDEX.md); transitions not audited |
| Traceability | Feature→screen→flow and journey/process crosswalk | **DRAFTED** | [Flow traceability matrix](FLOW_TRACEABILITY_MATRIX.md) joins to existing requirements matrix |
| Documentation navigation | Index links and proposed-wedge scope warning | **UPDATED** | [docs index](../INDEX.md), [flow index](flows/README.md), [legacy proposed set warning](user-flows/README.md), [documentation audit](DOCUMENTATION_AUDIT.md) |
| Nested overlays and interaction contracts | Dialog/drawer/wizard/confirmation census | **OPEN** | Each parent screen must be decomposed; no count claimed |
| Detailed state transition audit | Trigger, guard, actor, side effects, terminal/recovery state | **OPEN** | 136 life-cycle diagrams require rule/permission/actor audit |
| Mermaid static envelope and rendered check | All 471 newly authored flow diagrams | **PARTIAL — static envelope PASS; render NOT RUN** | Blocks are non-empty, recognized diagram types and balanced code fences; no Mermaid renderer available in this environment |
| Independent critical review | Six sequential review lenses | **PARTIAL / NOT RUN END-TO-END** | Specialist passes still required |
| Documentation-only diff audit | Changed file paths | **PASS** | 29 changed files; 29/29 paths under docs/; no code/schema/config/test/build/deployment paths |
| Navigation audit | 405 Path rows | **PARTIAL** | [Every row names its entries and exits by screen ID or tag](NAVIGATION_AUDIT.md); permissions, deep links and back behaviour not audited |
| Interaction audit | 1,284 operation-ID values and 1,769 field-ID values | **OPEN** | Per-control initial state, triggers, preconditions, outcomes and recovery not audited; see [INTERACTION_AUDIT.md](INTERACTION_AUDIT.md) |
| UX-flow open items | 24 items registered, 3 resolved, 2 partly done (UXF-012, UXF-017) | **OPEN** | [FLOW_OPEN_ITEMS.md](FLOW_OPEN_ITEMS.md); use formal Decision Register for owner decisions |
| Final documentation audit | Evidence-based product/UX audit | **PARTIAL** | [DOCUMENTATION_AUDIT.md](DOCUMENTATION_AUDIT.md); no 100% completion claim |

## 5. Known gaps and unresolved decisions

- The approved target scope is multi-release R1–R5 (OD-A01); exact public launch slice and ICP/languages are open under OD-A04/OD-A05/OD-A06.
- Under-18 access in R3 remains gated by OD-A14 and legal/guardian/safeguarding review.
- Legal basis, legal classification, payment custody, split settlement, payment compliance, vendor selection, recovery/session policy and launch coverage remain subject to their owner decisions.
- The 405 count excludes workflow-bearing nested dialogs, drawers, tab-specific views, wizards, inline confirmations and contextual overlays until a separate census assigns UIX IDs.
- The 132 feature-specific state diagrams and four FRD shared state diagrams have been inventoried, not transition-audited. Verify invalid transitions, triggers, actors, preconditions, postconditions, notifications, retries, terminal states and ownership.
- A feature-to-screen edge indicates source specification association; it does not prove every feature action is reachable from that screen.
- The proposed wedge user-flow set remains preserved as a pilot-slice artifact only; it does not define or narrow full product scope.

## 6. Quality gates

A screen flow is **VALIDATED** only when: entry and direct access are checked; role/scope/ownership/consent are checked against Access Control; each control has its interaction contract; all applicable loading/empty/error/offline/timeout/cancel/back/session paths are complete; all branch destinations resolve; governing business-rule and requirement IDs are cited; state transitions and side effects are verified; cross-role handoffs/notifications are explicit; and Mermaid syntax/render passes.

A domain/module/role/process flow is validated only when all included screen flows and handoffs pass, with open policy decisions clearly marked. Presence of a diagram, number of created files, static link or generated matrix alone does not satisfy a quality gate.


## 7. Flow-first master architecture increment — 26 December 2026

The new flow-first branch adds a parent graph and reconciles existing journey/screen inventories without treating draft artifacts as approved behavior.

| Measure | Identified / mapped | Drafted | Validated | Rendered | Approved |
|---|---:|---:|---:|---:|---:|
| Master ecosystem parent flow | 1 | 1 | 0 | 0 | 0 |
| Parent child-flow index | 15 | 15 | 0 | 0 | 0 |
| Human user-type/persona lifecycle mappings | 42 | 42 | 0 action-level validation | n/a | 0 |
| Organization-type lifecycle mappings | 12 | 12 | 0 | n/a | 0 |
| Organization-role lifecycle mappings | 22 | 22 | 0 permission validation | n/a | 0 |
| Platform staff-role lifecycle mappings | 15 | 15 | 0 permission validation | n/a | 0 |
| System-principal lifecycle mappings | 14 | 14 | 0 security validation | n/a | 0 |
| Canonical UJ journeys mapped to parent flows | 27 | 27 | 0 step-level validation | n/a | 0 |
| Proposed JRN process journeys mapped to parent flows | 50 | 50 | 0 step-level validation | n/a | 0 |
| BRD processes mapped to parent flows | 13 | 13 | 0 handoff validation | n/a | 0 |
| Explicit screen-to-screen candidate edges | 927 | 927 IDs assigned (894 exit-declared, 33 through the PLT-S01 notification rule) | 0 | n/a | 0 |
| Detailed transition contracts | 90 | 90 draft contracts, all with every field and exact requirement/test IDs where the sources have them (24 sign-in and payment, 23 assessment, hiring and support, 11 learning and organizations, 14 privacy requests, 18 profile; 27 Dec) | 0 | n/a | 0 |
| Text-only destination mappings | 47 | 47 closed (UXF-001) | 0 | n/a | 0 |
| Explicit cross-role swimlane scenarios | 12 | 12 | 0 | 0 | 0 |

**Counting notes:** 927 is the number of unique screen-ID edges parsed from both halves of the 405 navigation rows in all three row forms (the first count, 428, parsed exit halves of two row forms only). It is not a count of fully specified transitions. 26 critical transitions are expanded as draft contracts; the remaining edges only have stable IDs and copied source access context. Former text-only destinations are resolved in the owning screen files and listed in NAVIGATION_AUDIT; non-screen exits use defined tags rather than guessed routes. User/persona, organization and role records are different taxonomy categories and must not be summed as unique human users.

### New flow-first documents

- [Master ecosystem flow](MASTER_ECOSYSTEM_FLOW.md) — one product-level graph and 15 child-flow IDs.
- [Master screen transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md) — 927 candidate edge IDs and 90 detailed draft contracts.
- [Cross-role handoff and swimlane register](CROSS_ROLE_HANDOFF_AND_SWIMLANE_REGISTER.md) — 12 actor-separated workflows and BP crosswalk.
- [User-type lifecycle crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md) — actor/role lifecycle route for each catalogue record.
- [Journey reconciliation crosswalk](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md) — UJ/JRN/BP to parent-flow links.

### Reconciliation and quality caveats

- The old role inventory's 35 formal capabilities/roles and seven organization types do not reconcile one-to-one with the new catalogue's 22 organization roles, 15 staff roles and 12 organization types. This remains an explicit taxonomy conflict.
- The universal 20-stage lifecycle contract is defined, but a per-actor Y/C/N/A/BLOCKED applicability matrix is not complete.
- 1,284 operation-ID values, 1,769 field-ID values, 93 overlay keyword hits and 136 lifecycle diagrams remain open for detailed audit.
- The UJ/JRN/BP maps connect records to parent flow domains. They do not prove every step/action/decision/permission/notification/test is traced.
- Mermaid blocks in the newly added documents have not been rendered. No independent user, legal, accessibility, security or specialist validation is claimed.
- No greenfield flow is marked validated or approved. Existing canonical documents and owner decisions remain authoritative.


## 8. Decisions, state objects and end-to-end traceability — 26 December 2026

| Artifact | Identified / drafted | Validated | Status |
|---|---:|---:|---|
| Critical decision contracts | 28 DEC-GF records | 0 | DRAFT; exact FR/BR/permission/test joins OPEN |
| Decision-flow diagrams | 4 | 0 rendered | DRAFT |
| Cross-domain object lifecycle audit items | 33 STATE-GF records | 0 transition audits | DRAFT; canonical domain state machines remain authoritative |
| Parent-flow traceability rows | 15 | 0 end-to-end validated | MAPPED; detail links OPEN |
| Proposed end-to-end test scenarios | 15 TC-GF records | 0 executed | Test-design candidates only |

Links: [Decision Point Catalogue](DECISION_POINT_CATALOGUE.md) · [State and Recovery Audit Register](STATE_AND_RECOVERY_AUDIT_REGISTER.md) · [Flow Traceability Crosswalk](FLOW_TRACEABILITY_CROSSWALK.md).

These artifacts do not add validated product requirements or mark owner decisions complete. The 28 decision contracts describe proposed conditions and branch outcomes; the 33 state audit records identify object lifecycles and their source owners; the 15 TC-GF items are scenario definitions, not executed tests. The existing 136 domain/FRD state diagrams remain the authoritative domain-level lifecycle source until each transition is audited.
