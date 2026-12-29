# Flow Traceability Crosswalk

**Document ID:** DOC-FLOW-TRACE-001  
**Status:** DRAFT — parent-flow traceability map; exact canonical ID joins and verification remain open  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Journey owner/crosswalk:** [Journey Reconciliation](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md)  
**Screen transition owner:** [Master Screen Transition Catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md)  
**Actor lifecycle owner:** [User-Type Lifecycle Crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md)  
**Decision owner:** [Decision Point Catalogue](DECISION_POINT_CATALOGUE.md)  
**State owner:** [Lifecycle State and Recovery Audit](STATE_AND_RECOVERY_AUDIT_REGISTER.md)

## 1. Traceability contract

The intended chain is:

`USER → ACCOUNT → ROLE/CONTEXT → PERMISSION → FLOW → UJ/JRN/BP → SCREEN → NAV → ACT → DEC → STATE → FR/NFR → BR → DATA → INT/EVT → TC → RELEASE`

This is a many-to-many graph. A parent-flow link does not assert that every referenced actor uses every listed screen or that every JRN step maps to every flow ID. Screen access must be checked for the particular actor/context/action. Exact action IDs, requirements, rules, data contracts, integration/event IDs and tests remain owned by their canonical sources; this crosswalk identifies where each link must be resolved.

## 2. Parent flow crosswalk

| Parent flow | Flow outcome | Actor records / role families | Canonical UJ | Reusable JRN | BRD BP | Screen families / representative IDs | Candidate decisions | Canonical requirement owners | Proposed scenario ID | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| FLOW-GF-001 | Public discovery and guest access | USER-001,002,016,024 | UJ-01,03,24; UJ-02,04,06,26,27 as entry context | JRN-001,020,024 | BP-05 | JOB-S01,S02; LRN-S01; SKL-S03,S04; CRD-S07; ORG-S10; TRS-S01 | DEC-GF-0001,0002,0014 | FRD, NFR, public visibility, access-control and credential rules | TC-GF-0001 | OPEN — mapping only |
| FLOW-GF-002 | Identity, authentication and recovery | USER-001…042 (identity-bearing human types) | UJ-01…27 where identity required | JRN-001,002,005,008,009 | BP-12,13 | IDN-S01…S09, S14…S24; PRO-S01; TRS-S09 | DEC-GF-0002,0003,0004,0025,0028 | Identity/profile feature spec; Access Control; security and privacy requirements | TC-GF-0002 | OPEN — mapping only |
| FLOW-GF-003 | Onboarding, capability activation and context | USER-002…042; ORG-001…012; ROLE-ORG/STAFF | UJ-01…27 as applicable | JRN-003,004,005,025,032,033,036 | BP-01,06,13 | IDN-S09…S13; ORG-S01…S09; role/workspace destinations | DEC-GF-0003…0007,0015 | Actor catalogue; Access Control; identity/org verification rules | TC-GF-0003 | OPEN — mapping only |
| FLOW-GF-004 | Learning discovery, enrollment and delivery | USER-002…018,025,027,031,033 | UJ-01…12,17…19,26,27 | JRN-011…016,018 | BP-03,04,06 | LRN-S01…S11 and learning domain screen family; PAY-S02…S04 | DEC-GF-0008…0011,0022,0028 | Learning feature spec; FRD learning requirements; enrollment and completion rules | TC-GF-0004 | OPEN — mapping only |
| FLOW-GF-005 | Instructor and creator lifecycle | USER-012,017,033,041; ROLE-ORG-012,015,016 | UJ-07,08,12,18 | JRN-013,036 | BP-03 | LRN authoring/review/publishing screens; ORG content roles; PAY-S10…S12 | DEC-GF-0005,0013,0020,0021 | Learning/content rights and review rules; creator lifecycle; commerce/payout rules | TC-GF-0005 | OPEN — mapping only |
| FLOW-GF-006 | Skill, assessment, project and credential evidence | USER-004…018,025,028,031 | UJ-02…12,17…19,26,27 | JRN-016…022,028,031 | BP-04,05,06 | SKL-S01…S05; ASM-S01…S23; PRJ-S01…S12; CRD-S01…S14 | DEC-GF-0011…0013,0028 | Evidence, assessment, credential and project feature specs; provenance and dispute rules | TC-GF-0006 | OPEN — mapping only |
| FLOW-GF-007 | Portfolio, career and opportunity discovery | USER-004…011,018,025 | UJ-02…07,11,12,26,27 | JRN-006,011,022…024,031,035,049 | BP-02,08 | PRJ-S04…S06; SKL-S01…S04; JOB-S01…S03; CAR and portfolio screens | DEC-GF-0007,0014 | Portfolio/career, consent, audience and recommendation requirements | TC-GF-0007 | OPEN — mapping only |
| FLOW-GF-008 | Employer recruitment and hiring | USER-005,006,019…024; ORG-001…003,008 | UJ-02,03,05,13…17,27 | JRN-024…031 | BP-01,02,06 | ORG-S01…S10; JOB-S01…S17; REC-S01…S21; ASM-S19 | DEC-GF-0015…0019,0007,0028 | Jobs/recruitment feature specs; Access Control; fair hiring and human-decision rules | TC-GF-0008 | OPEN — mapping only |
| FLOW-GF-009 | Institution, cohort and workforce development | USER-004,005,008,025…032,037,038 | UJ-02,05,17,19,22 | JRN-014,032…035 | BP-06 | ORG-S12+; CAM placement; LRN programme/cohort screens; organization reports | DEC-GF-0006…0008,0007 | Institution/campus and workforce features; student-data authority, consent and purpose rules | TC-GF-0009 | OPEN — mapping only |
| FLOW-GF-010 | Mentorship, review and expert services | USER-009,013,014,018; ROLE-ORG-012,016 | UJ-09…12 | JRN-004,016,036,037 | BP-07,08 | MNT screens; PRJ-S09; assigned review and booking surfaces; PAY screens | DEC-GF-0005,0007,0020,0021 | Mentor, project review and paid-service feature specs; conflict/safeguarding rules | TC-GF-0010 | OPEN — mapping only |
| FLOW-GF-011 | Subscription, payment, refund and payout | USER-009,012,013,018…020,033,035; ORG customer types | UJ-08,09,11…15,18,21,24 | JRN-037,040…042,048 | BP-03,07,08,10,11 | PAY-S01…S19; finance and order screens | DEC-GF-0009,0010,0020…0022,0028 | Commerce/ledger/payment requirements, refund/payout and tax/compliance decisions | TC-GF-0011 | OPEN — mapping only |
| FLOW-GF-012 | Community, communication and events | USER-017,034,035,038 | UJ-07,20,21 | JRN-017,038 | BP-09 where moderation applies | SOC, MSG, COM and EVT screen groups | DEC-GF-0001,0007,0023,0027 | Community, messaging, events, safety and notification requirements | TC-GF-0012 | OPEN — mapping only |
| FLOW-GF-013 | Support, trust, moderation and appeals | All users; ROLE-STAFF-001…006,008,009,014 | UJ-08…25 as exception/support route | JRN-008,010,021,030,036…038,043…047,049,050 | BP-01…BP-12 as applicable | TRS-S01…S25; support, case, appeal and staff surfaces | DEC-GF-0004,0005,0015,0016,0018,0020,0023,0024,0027 | Trust, safety, appeal, support, incident and administrative business rules | TC-GF-0013 | OPEN — mapping only |
| FLOW-GF-014 | Data rights, restriction and closure | USER-001…042; organization data subjects; ROLE-STAFF-007,008 | UJ-01,03…05,13,19,22,23,25,26 | JRN-006…010,021,029,046 | BP-12,13 | IDN-S14…S24; TRS support/appeal; organization offboarding screens | DEC-GF-0003,0007,0008,0023…0025 | Data architecture, security, privacy, retention and account lifecycle rules | TC-GF-0014 | OPEN — mapping only |
| FLOW-GF-015 | Partner integration and platform operations | USER-039…042; ROLE-ORG-021; ROLE-STAFF-009…015; SYS-001…014 | UJ-16,23…25 | JRN-039,042,046…050 | BP-11,12 | PLT integration/ops screens; partner portal; TRS staff and incident screens | DEC-GF-0025…0028 | Integration specification; operating model; reliability, security and analytics requirements | TC-GF-0015 | OPEN — mapping only |

## 3. Proposed end-to-end test scenario register

The following are scenario IDs reserved for test design. They are not implementation tests and have not been executed.

| Scenario ID | Parent flow | Scenario definition | Positive outcome | Negative/recovery branch |
|---|---|---|---|---|
| TC-GF-0001 | FLOW-GF-001 | Anonymous visitor opens public course/job/credential and attempts a protected action | Public resource loads; protected action enters correct identity path | Hidden/private/expired resources do not leak; visitor receives neutral state |
| TC-GF-0002 | FLOW-GF-002 | Register, verify, sign-in, step-up, expire session and recover | Eligible account gets a valid session and resumes safely | Expired/replayed factor, account restriction and recovery do not bypass controls |
| TC-GF-0003 | FLOW-GF-003 | Activate capability, accept organization invitation and switch context | Correct capability/grant enables authorized workspace | Wrong tenant, revoked invitation, stale grant and SoD conflict are denied |
| TC-GF-0004 | FLOW-GF-004 | Discover, enroll, pay/claim entitlement, learn and resume | Valid learner reaches an authorized lesson and records progress | Capacity/prerequisite/payment/timeout/offline failure resolves without duplicate order/enrollment |
| TC-GF-0005 | FLOW-GF-005 | Create, submit, review, revise and publish content; settle creator earnings | Exact approved version becomes discoverable | Rights failure, reviewer conflict, appeal, takedown or payout hold remains explicit |
| TC-GF-0006 | FLOW-GF-006 | Submit assessment/project, obtain review and map valid source evidence | Final evidence appears with provenance and governed mapping | Unassigned/late/voided/appealed result is not silently treated as verified evidence |
| TC-GF-0007 | FLOW-GF-007 | Build portfolio, share selected evidence and revoke access | Recipient sees only allowed current fields | Expiry/revoke/cache and unauthorized viewer deny or invalidate share |
| TC-GF-0008 | FLOW-GF-008 | Employer verifies, publishes role, receives application, interviews and offers | Named human decision and candidate outcome are recorded | Fake job, closed role, duplicate application, conflict, incomplete scorecard and offer expiry resolve |
| TC-GF-0009 | FLOW-GF-009 | Institution invites cohort, learner consents and placement outcome recorded | Authorized cohort/placement progress is visible by purpose | Wrong roster, withheld consent, institution exit and employer withdrawal preserve data boundaries |
| TC-GF-0010 | FLOW-GF-010 | Mentor accepts booking or reviewer assignment, performs work and closes | Session/review completed with correct feedback and payment state | Decline, conflict, no-show, outage, complaint and refund route are handled |
| TC-GF-0011 | FLOW-GF-011 | Purchase, provider callback, fulfill, refund and payout reconcile | Ledger, entitlement and settlement states agree | Unknown status, replayed callback, partial refund, chargeback and dual-control hold do not duplicate value |
| TC-GF-0012 | FLOW-GF-012 | Publish community/event item, attend, report and moderate | Members see permitted content/event; organizer closes outcome | Safety report, cancellation, refund, privacy and appeal route are explicit |
| TC-GF-0013 | FLOW-GF-013 | Create support/safety case, escalate, decide and appeal | Case closes with reason and permitted notice | SLA breach, conflict, false positive, reopened case and independent reviewer path are explicit |
| TC-GF-0014 | FLOW-GF-014 | Submit access/correction/export/deletion request across processors | Scope fulfilled with evidence and category-level result | Identity failure/legal hold/processor outage yields an explained partial or pending state |
| TC-GF-0015 | FLOW-GF-015 | Onboard partner, process event, handle outage and exit | Approved scoped integration operates and is decommissioned safely | Replay/schema/key failure is quarantined, escalated and reconciled |

## 4. Gap and completeness checks

| Check | Evidence available | State |
|---|---|---|
| Parent flow → user/role family | Actor lifecycle crosswalk covers all catalogue rows | MAPPED; permission proof OPEN |
| Parent flow → UJ/JRN/BP | Journey reconciliation crosswalk covers 27 UJ, 50 JRN and 13 BP IDs | MAPPED; step proof OPEN |
| Parent flow → screens | Screen anchors and feature-to-screen source references present | PARTIAL; not every individual journey step assigned |
| Screen → candidate transition | 927 source-derived NAV IDs, 90 with draft contracts | 837 EDGE-IDENTIFIED; 0 contracts validated |
| Screen action → permission | Access Control remains canonical | OPEN; no complete role × action matrix |
| Flow branch → decision | 28 DEC-GF draft decision contracts | DRAFT; rules and tests joined (Decision Point Catalogue §2.1); validation OPEN |
| Lifecycle state → transition | 33 audit items, existing 136 diagram blocks indexed | OPEN; no independent transition test |
| Requirement → acceptance/test | Existing FR/NFR and feature traceability sources identified | OPEN; exact per-branch links not complete |
| Integration/event → failure/recovery | Integration spec and system flows linked | OPEN; per-partner contracts and event IDs not all joined |
| Release gate / owner approval | Decision Register and roadmap remain authoritative | OPEN; no new product acceptance implied |

## 5. Rules for closing a traceability gap

A row is not complete because a link or ID is present. Closure requires the referenced document to contain the actual contract, the IDs to resolve, the actor to have the exact permission in the exact context, both successful and failed branches to have outcomes, and an acceptance test/review to record the result. Missing source data or owner policy remains OPEN/BLOCKED instead of being filled with invented requirements.

**Status:** PARTIAL — all 15 parent flows have a multi-artifact crosswalk and 15 proposed end-to-end scenarios. No scenario has been run; exact transition-level requirement joins and authorization proof remain open.
