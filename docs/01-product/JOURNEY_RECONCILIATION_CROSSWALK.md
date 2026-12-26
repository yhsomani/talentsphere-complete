# Journey Reconciliation Crosswalk

**Document ID:** DOC-JOURNEY-XWALK-001  
**Status:** DRAFT — taxonomy and parent-flow mappings; step-level reconciliation not yet validated  
**Parent:** [Master Ecosystem Flow](../03-experience/MASTER_ECOSYSTEM_FLOW.md)  
**Canonical narrative journey owner:** [User Journeys](USER_JOURNEYS.md)  
**Process journey discovery owner:** [Ecosystem Journey Architecture](ECOSYSTEM_JOURNEY_ARCHITECTURE.md)  
**Cross-role business-process owner:** [BRD §13](BRD.md#13-business-processes)

## 1. Why three journey layers exist

The corpus contains different kinds of journey records. These should be connected, not forced into one flat list:

1. **FLOW-GF** is the product-level parent/child flow. It defines an ecosystem domain, its start/end conditions and cross-domain connections.
2. **UJ** is a person- or organization-centered narrative journey: a particular audience pursues an outcome across the product.
3. **JRN** is a reusable lifecycle/service process, often shared by multiple UJ journeys (for example verification, payment, deletion, interview, appeal or vendor incident).
4. **BP** is a multi-actor business process with explicit responsibilities and handoffs.
5. **NAV-GF** is a candidate screen-to-screen transition, not a user journey.

A UJ may traverse many FLOW-GF domains. One JRN may be invoked by several UJ journeys. A BP may instantiate multiple JRN processes and touch many screens. These relationships are intentionally many-to-many.

## 2. UJ-01…UJ-27 to parent-flow mapping

The table maps each existing canonical narrative journey to relevant parent domains. It does not claim that the legacy narrative steps have already been mapped one by one to screens/actions/decisions. A range such as JRN is not a replacement for the canonical UJ ID.

| Journey ID | Existing canonical journey | Parent flow links | Status |
|---|---|---|---|
| UJ-01 | School student explores | FLOW-GF-001,002,003,004,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-02 | Student: campus to first job | FLOW-GF-004,006,007,008,009,012 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-03 | Graduate: proof to hire (main loop) | FLOW-GF-002,003,006,007,008,011,013,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-04 | Career switcher | FLOW-GF-003,004,006,007,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-05 | Working professional grows | FLOW-GF-003,004,006,007,009 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-06 | Developer proves skill | FLOW-GF-004,006,007 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-07 | Designer or creator builds a portfolio and audience | FLOW-GF-005,006,007,012 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-08 | Instructor earns | FLOW-GF-003,004,005,006,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-09 | Mentor guides | FLOW-GF-003,006,010,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-10 | Mentee gets help | FLOW-GF-003,010,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-11 | Freelancer | FLOW-GF-003,006,007,010,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-12 | Consultant or expert | FLOW-GF-003,005,006,007,010,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-13 | Founder | FLOW-GF-003,008,009,011,013,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-14 | Startup or small business hires | FLOW-GF-003,008,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-15 | Enterprise hires | FLOW-GF-003,008,009,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-16 | Agency recruits for clients | FLOW-GF-003,008,013,015 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-17 | Institution runs placement | FLOW-GF-003,004,006,008,009,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-18 | Training provider sells programmes | FLOW-GF-003,004,005,006,011,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-19 | Enterprise trains and moves staff | FLOW-GF-003,004,006,009,011,013,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-20 | Community owner | FLOW-GF-003,012,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-21 | Event organizer | FLOW-GF-003,011,012,013 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-22 | Guardian | FLOW-GF-002,003,013,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-23 | Moderator resolves a case | FLOW-GF-013,014,015 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-24 | Finance closes the month | FLOW-GF-011,013,015 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-25 | Person leaves and takes data | FLOW-GF-002,003,013,014,015 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-26 | Lifelong learner | FLOW-GF-003,004,006,007,014 | MAPPED TO PARENT DOMAINS; step links OPEN |
| UJ-27 | Non-technical professional | FLOW-GF-002,003,004,006,007,008 | MAPPED TO PARENT DOMAINS; step links OPEN |

## 3. JRN-001…JRN-050 to parent-flow mapping

The JRN definitions remain reusable lifecycle/process records. The mapping below identifies parent flow domains; detailed JRN step → screen/action/decision mapping remains OPEN pending reconciliation with UJ, BP, feature and screen owners.

| Process journey ID | Existing proposed process journey | Parent flow links | Classification |
|---|---|---|---|
| JRN-001 | Anonymous discovery to informed registration | FLOW-GF-001,002 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-002 | Registration, account verification and recovery | FLOW-GF-002,003,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-003 | Onboarding, goal and preference capture | FLOW-GF-003 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-004 | Person activates multiple capabilities | FLOW-GF-003,005,010 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-005 | Personal/organization context switch | FLOW-GF-003 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-006 | Profile visibility and audience sharing | FLOW-GF-007,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-007 | Personal data access, correction and export | FLOW-GF-014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-008 | Account restriction, suspension, appeal and reactivation | FLOW-GF-013,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-009 | Account closure and deletion | FLOW-GF-014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-010 | Accessibility accommodation and assisted support | FLOW-GF-013,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-011 | Career goal to skill gap and development plan | FLOW-GF-004,006,007 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-012 | Learning discovery and course selection | FLOW-GF-004 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-013 | Course authoring, review and publication | FLOW-GF-004,005 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-014 | Cohort and instructor-led learning | FLOW-GF-004,009 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-015 | Learning delivery and progress recovery | FLOW-GF-004,006 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-016 | Assignment, rubric and peer review | FLOW-GF-004,006,010 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-017 | Practical project and contribution attribution | FLOW-GF-006,007,012 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-018 | Assessment creation, delivery and integrity | FLOW-GF-004,006,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-019 | Skill validation and evidence issuance | FLOW-GF-006 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-020 | Credential exchange and verification | FLOW-GF-001,006 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-021 | Evidence correction, dispute and revocation | FLOW-GF-006,013,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-022 | Portfolio assembly and external import | FLOW-GF-006,007 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-023 | Career exploration and role comparison | FLOW-GF-007 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-024 | Job/internship search and quality evaluation | FLOW-GF-007,008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-025 | Employer onboarding and verification | FLOW-GF-003,008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-026 | Requisition design and job publication | FLOW-GF-008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-027 | Candidate application and status lifecycle | FLOW-GF-008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-028 | Structured assessment and interview | FLOW-GF-006,008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-029 | Offer, acceptance, rejection and onboarding handoff | FLOW-GF-008,014 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-030 | Candidate feedback and decision challenge | FLOW-GF-008,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-031 | Post-hire outcome and evidence update | FLOW-GF-006,007,008 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-032 | Organization setup, verification and policy | FLOW-GF-003,008,009 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-033 | Membership invitation, grant, review and offboarding | FLOW-GF-003,009,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-034 | Institution cohort and placement programme | FLOW-GF-004,008,009 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-035 | Enterprise workforce skills and internal mobility | FLOW-GF-004,007,009 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-036 | Instructor/mentor onboarding and quality lifecycle | FLOW-GF-005,010,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-037 | Paid service engagement and dispute | FLOW-GF-010,011,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-038 | Community and event lifecycle | FLOW-GF-012,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-039 | Partner onboarding and integration operation | FLOW-GF-015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-040 | Plan selection and subscription lifecycle | FLOW-GF-011 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-041 | Order, payment, refund and settlement | FLOW-GF-011 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-042 | Payout, withholding and month-end reconciliation | FLOW-GF-011,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-043 | Support request and escalation | FLOW-GF-013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-044 | Report, moderation, investigation and appeal | FLOW-GF-013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-045 | Fraud/risk detection and human adjudication | FLOW-GF-002,011,013 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-046 | Privacy complaint, legal hold and regulatory response | FLOW-GF-013,014,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-047 | Incident detection, communication and recovery | FLOW-GF-013,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-048 | Vendor outage, replacement and exit | FLOW-GF-011,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-049 | Analytics/experiment approval and review | FLOW-GF-007,013,015 | REUSABLE PROCESS; not a 1:1 persona journey |
| JRN-050 | Release, rollback and customer communication | FLOW-GF-011,013,015 | REUSABLE PROCESS; not a 1:1 persona journey |

## 4. Cross-role process mapping

The existing BRD business processes BP-01…BP-13 are the cross-role process source. Their domain links should be read together with the swimlane/handoff register. A journey-to-flow link does not prove a handoff is complete.

| BP ID | Existing process | Parent flow links | Handoff validation |
|---|---|---|---|
| BP-01 | Employer onboarding and verification | FLOW-GF-003,008,013 | OPEN |
| BP-02 | Job to hire | FLOW-GF-007,008,013 | OPEN |
| BP-03 | Course creation to payout | FLOW-GF-004,005,011,013 | OPEN |
| BP-04 | Assessment lifecycle | FLOW-GF-004,006,013 | OPEN |
| BP-05 | Credential lifecycle | FLOW-GF-001,006,013,014 | OPEN |
| BP-06 | Placement season | FLOW-GF-004,006,008,009,013 | OPEN |
| BP-07 | Mentorship transaction | FLOW-GF-010,011,013 | OPEN |
| BP-08 | Freelance contract | FLOW-GF-007,010,011,013 | OPEN |
| BP-09 | Moderation and appeal | FLOW-GF-013,014 | OPEN |
| BP-10 | Refund and payment dispute | FLOW-GF-011,013 | OPEN |
| BP-11 | Month-end close | FLOW-GF-011,015 | OPEN |
| BP-12 | Personal data request | FLOW-GF-014,015 | OPEN |
| BP-13 | Guardian consent for a minor | FLOW-GF-002,003,013,014 | BLOCKED pending counsel/safeguarding decision |

## 5. Reconciliation rules

1. Preserve all existing UJ, JRN and BP identifiers. Never renumber them to fit the new parent-flow IDs.
2. An existing UJ remains canonical for its person/business outcome until an owner-approved merge/split is recorded.
3. A JRN is not a second user journey when it is a reusable process used by several UJs. Keep the process specification once and link to it.
4. A BP is cross-role when it changes responsibility between different people, organizations or system actors. A sequence of steps is not an explicit handoff unless the receiving actor, notification/queue, responsibility and deadline are clear.
5. Each actual flow step must eventually reference a `FLOW-GF`, UJ/JRN/BP, SCR, NAV, ACT, DEC, FR/NFR, BR, permission, DATA, INT/EVT and TC where applicable.
6. A journey with no UI screen can still be valid when the actor/system operation is named and a justified operational or terminal state is documented.
7. Do not use aggregate counts as evidence of complete branch coverage.

## 6. Known reconciliation gaps

| Gap ID | Gap | Affected records | Required resolution | Status |
|---|---|---|---|---|
| GAP-JRN-001 | Step-level UJ ↔ FLOW-GF mapping is not complete | UJ-01…27 | Link every narrative step to parent flow and relevant screen/system operation | OPEN |
| GAP-JRN-002 | JRN process contracts not reconciled to canonical UJ steps | JRN-001…050 | Identify reusable process steps, avoid duplicate journeys, preserve one owner per behavior | OPEN |
| GAP-JRN-003 | BP handoffs may be implied by adjacency | BP-01…13 | Name sender, receiver, accepted task, queue/notification, SLA, rejection, timeout and closure | OPEN |
| GAP-JRN-004 | Journey steps not fully linked to action/decision/requirement IDs | UJ/JRN/BP | Build a traceable step ledger and verify acceptance tests | OPEN |
| GAP-JRN-005 | Minor and guardian journey eligibility not approved | UJ-01, UJ-22, JRN-010, JRN-013, JRN-034 | Qualified legal and safeguarding decisions before activation | BLOCKED |
| GAP-JRN-006 | Candidate parent-flow link can be mistaken for screen reachability | All | Cross-link each screen transition and audit its permission/branch/return path | OPEN |

## 7. Coverage statement

- 27 / 27 existing UJ IDs have a proposed parent-flow mapping.
- 50 / 50 proposed JRN IDs have a proposed parent-flow mapping.
- 13 / 13 BP IDs have a proposed parent-flow mapping.
- These are mapping counts, not validation counts. Step-level coverage, action/decision/permission mapping, notifications, failure branches and test results remain open.

**Status:** PARTIAL — all existing journey/process identifiers are connected to the parent flow graph, but step-by-step canonical reconciliation and cross-role handoff validation remain outstanding.
