# Master Screen Transition Catalogue

**Document ID:** DOC-NAV-TRANS-001  
**Status:** DRAFT — source-derived navigation edges plus detailed critical-path contracts; full transition validation remains open  
**Owner:** Experience Architecture with Identity/Access, Product and domain owners  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Canonical screen source:** [Screen Inventory](SCREEN_INVENTORY.md) and the nine domain screen specifications  
**Navigation row and tags:** [Screen Specifications §7](SCREEN_SPECIFICATIONS.md#7-navigation-row-of-every-screen)

## 1. Purpose and counting rules

This catalogue gives every identified screen-to-screen exit edge a stable transition identifier and separates an identified edge from a complete transition contract.

The source inventory has 405 unique first-class screen IDs and one navigation row for each, in one of three row forms. Every row names a screen ID or a defined destination tag in both halves.

This document now assigns unique `NAV-GF-####` identifiers to **927** candidate edges. 894 are named in the source screen's exit half; the other 33 are named only in the destination's entry and leave PLT-S01 Notifications, whose exit is the rule "the item named in the notification". NAV-GF-0001 to NAV-GF-0428 keep their original meaning; NAV-GF-0429 onward were added on 27 December 2026. The 927 are **candidate edges**, not 927 fully specified or validated transitions.

Exits that are not a fixed screen (a parent return, the next item of a queue, a terminal state on the same screen, an external provider or a global navigation surface) are written as bracketed destination tags defined in the [screen specifications](SCREEN_SPECIFICATIONS.md#destination-and-entry-tags). Tags are not edges and are not counted here.

Definitions:

- **Screen:** a first-class user-facing screen with a stable canonical screen ID.
- **Transition edge:** a source screen's documented exit reference to another known screen ID.
- **Transition contract:** the complete rule that allows a specific actor/action to move from source state to destination state, including trigger, permission, preconditions, input, validation, data changes, side effects, success, failure and recovery.
- **External destination:** a named provider, email/calendar/video/issuer page or other non-TalentSphere destination with its own auth, consent and return contract.
- **Terminal result:** a documented end state, not an unexplained dash.

## 2. Inventory evidence

| Measure | Count | Meaning |
|---|---:|---|
| Canonical first-class screens | 405 | Unique screen IDs in the nine screen specifications |
| Source Path / From-to rows | 405 | One screen navigation reference per screen |
| Source rows with explicit screen-ID references somewhere in the path | 405 | Every row names a known screen in its entry, its exit or both |
| Rows whose entry and exit each name a screen ID or a defined tag | 405 / 405 | 27 December 2026 pass; 0 unknown screen IDs |
| Exit-declared edges | 894 | Screen IDs in a source row's exit half |
| Entry-declared-only edges | 33 | All leave PLT-S01 and are reached through its notification rule; the other 164 were added to their source exit rows (UXF-023) |
| Unique candidate edges | 927 | No duplicate source → destination pair |
| Rows whose exit is a tag only | 12 | Return, terminal, queue or external exits with no fixed screen: IDN-S13, PRO-S09, PAY-S18, ASM-S22, CRD-S09, CRD-S11, CRD-S12, CRD-S14, PLT-S09, PLT-S13, PLT-S18, PLT-S22 |
| Fully validated transition contracts | 0 | None is validated by edge extraction alone |

The exact source wording and role/access context remain in the originating screen specification; this catalogue does not replace those sources.

### 2.1 Candidate edge counts by source domain

| Source domain | Exit-declared edges | Entry-declared only (PLT-S01 rule) | Total |
|---|---:|---:|---:|
| ASM | 43 | 0 | 43 |
| CAM | 51 | 0 | 51 |
| CAR | 41 | 0 | 41 |
| COM | 20 | 0 | 20 |
| CRD | 17 | 0 | 17 |
| EVT | 30 | 0 | 30 |
| FRL | 36 | 0 | 36 |
| IDN | 56 | 0 | 56 |
| JOB | 47 | 0 | 47 |
| LRN | 84 | 0 | 84 |
| MNT | 34 | 0 | 34 |
| MSG | 15 | 0 | 15 |
| ORG | 52 | 0 | 52 |
| PAY | 33 | 0 | 33 |
| PLT | 71 | 33 | 104 |
| PRJ | 26 | 0 | 26 |
| PRO | 42 | 0 | 42 |
| REC | 47 | 0 | 47 |
| SKL | 20 | 0 | 20 |
| SOC | 35 | 0 | 35 |
| TRS | 77 | 0 | 77 |
| VEN | 17 | 0 | 17 |
| **Total** | **894** | **33** | **927** |

## 3. Transition contract required before validation

Every `NAV-GF` row must eventually carry:

1. Source and destination screen IDs, names, route/surface and parent Flow ID.
2. Unique triggering action/event ID and initiator.
3. Human/system actor, role/capability, active context and purpose.
4. Required permission on the destination resource/action; source screen visibility is not authorization.
5. Preconditions: account, membership, assignment, consent, policy, release, entitlement, ownership and object state.
6. Input/data passed, source of truth, version/snapshot, privacy classification and fields explicitly excluded.
7. Field and business validation with exact BR/FR/FRD acceptance references.
8. System behavior, transaction boundary, idempotency/concurrency rules and synchronous/asynchronous/scheduled semantics.
9. Success state, next task/notification, audit event and analytics event where consent/purpose allows.
10. Each failure branch, user-visible message, rollback/compensation, retry rule, manual intervention, appeal and terminal state.
11. Back/close/deep-link/session-expiry behavior and safe return to the source.
12. Test scenario, owner, evidence and review status.

A transition moves from `EDGE-IDENTIFIED` to `DRAFT-CONTRACT` only when these fields are written. It moves to `VALIDATED` only after its role/permission, branch, data, state, notification, recovery and rendered-diagram checks pass. Static inventory extraction is not validation.

## 4. Stable edge register

The rows below are generated from the explicit screen IDs in both halves of each screen specification's navigation row. A row marked `entry-declared` was first found in the destination screen's entry; its status says whether it is now mirrored in the source exit or reached through the PLT-S01 notification rule. `Source access context` is copied from the source screen; it is not a grant to the destination. The destination's own access rules must be rechecked. For detailed contracts on selected critical transitions, see §5.

| Transition ID | Source screen | Destination screen | Source domain | Release | Feature references | Source access context | Status |
|---|---|---|---|---|---|---|---|
| NAV-GF-0001 | ASM-S01 | ASM-S02 | ASM | R2 | ASM-F01, ASM-F13 | assessment.question.read; create with assessment.question.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0002 | ASM-S01 | ASM-S03 | ASM | R2 | ASM-F01, ASM-F13 | assessment.question.read; create with assessment.question.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0003 | ASM-S01 | ASM-S06 | ASM | R2 | ASM-F01, ASM-F13 | assessment.question.read; create with assessment.question.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0004 | ASM-S02 | ASM-S03 | ASM | R2 | ASM-F01 | assessment.question.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0005 | ASM-S05 | ASM-S04 | ASM | R2 | ASM-F04 | Public; progress when signed in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0006 | ASM-S05 | ASM-S16 | ASM | R2 | ASM-F04 | Public; progress when signed in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0007 | ASM-S05 | ASM-S17 | ASM | R2 | ASM-F04 | Public; progress when signed in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0008 | ASM-S06 | ASM-S07 | ASM | R2 | ASM-F05 | assessment.definition.manage; publish assessment.definition.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0009 | ASM-S07 | ASM-S14 | ASM | R2 | ASM-F05, ASM-F07 | assessment.assignment.create; results assessment.attempt.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0010 | ASM-S08 | ASM-S09 | ASM | R2 | ASM-F06, ASM-F08 | The assigned person | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0011 | ASM-S08 | ASM-S22 | ASM | R2 | ASM-F06, ASM-F08 | The assigned person | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0012 | ASM-S08 | CRD-S11 | ASM | R2 | ASM-F06, ASM-F08 | The assigned person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0013 | ASM-S09 | ASM-S10 | ASM | R2, R3 | ASM-F06, ASM-F02, ASM-F10 | The assigned person, one live session | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0014 | ASM-S10 | CRD-S02 | ASM | R2 | ASM-F07, ASM-F08 | The person | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0015 | ASM-S10 | SKL-S02 | ASM | R2 | ASM-F07, ASM-F08 | The person | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0016 | ASM-S10 | ASM-S05 | ASM | R2 | ASM-F07, ASM-F08 | The person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0017 | ASM-S11 | ASM-S12 | ASM | R2 | ASM-F07 | assessment.attempt.grade | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0018 | ASM-S13 | ASM-S08 | ASM | R2 | ASM-F08 | Public to read; adults book | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0019 | ASM-S13 | CRD-S11 | ASM | R2 | ASM-F08 | Public to read; adults book | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0020 | ASM-S15 | ASM-S10 | ASM | R2 | ASM-F09 | The person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0021 | ASM-S16 | ASM-S10 | ASM | R3 | ASM-F10 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0022 | ASM-S17 | ASM-S18 | ASM | R3 | ASM-F11 | Adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0023 | ASM-S18 | ASM-S17 | ASM | R3 | ASM-F11 | Participants | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0024 | ASM-S20 | ASM-S08 | ASM | R2 | ASM-F13, ASM-F06 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0025 | ASM-S20 | ASM-S10 | ASM | R2 | ASM-F13, ASM-F06 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0026 | ASM-S20 | ASM-S13 | ASM | R2 | ASM-F13, ASM-F06 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0027 | ASM-S20 | ASM-S22 | ASM | R2 | ASM-F13, ASM-F06 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0028 | ASM-S21 | ASM-S02 | ASM | R2 | ASM-F13 | assessment.analytics.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0029 | CAR-S01 | CAR-S02 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0030 | CAR-S01 | CAR-S03 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0031 | CAR-S01 | CAR-S04 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0032 | CAR-S01 | CAR-S05 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0033 | CAR-S01 | CAR-S07 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0034 | CAR-S01 | CAR-S11 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0035 | CAR-S02 | CAR-S01 | CAR | R1 | CAR-F01 | Owner; under 18 only "Exploring" | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0036 | CAR-S02 | CAR-S03 | CAR | R1 | CAR-F01 | Owner; under 18 only "Exploring" | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0037 | CAR-S03 | CAR-S04 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0038 | CAR-S03 | PRJ-S02 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0039 | CAR-S05 | CAR-S06 | CAR | R3 | CAR-F04 | Everyone; under 18 without job links and pay | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0040 | CAR-S05 | CAR-S02 | CAR | R3 | CAR-F04 | Everyone; under 18 without job links and pay | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0041 | CAR-S06 | CAR-S02 | CAR | R3 | CAR-F04 | As CAR-S05 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0042 | CAR-S08 | CAR-S09 | CAR | R3 | CAR-F06 | Owner, 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0043 | CAR-S11 | CAR-S04 | CAR | R3 | CAR-F08 | 18 or older with consent | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0044 | CAR-S12 | CAR-S01 | CAR | R3 | CAR-F09 | Owner, 18 or older; turning off works from the message without sign-in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0045 | COM-S01 | COM-S03 | COM | R3 | COM-F01 | Everyone; ages 13 to 17 see those of their institution and courses only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0046 | COM-S01 | COM-S02 | COM | R3 | COM-F01 | Everyone; ages 13 to 17 see those of their institution and courses only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0047 | COM-S02 | COM-S03 | COM | R3 | COM-F01 | community.community.create | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0048 | COM-S03 | COM-S04 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0049 | COM-S03 | COM-S07 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0050 | COM-S03 | COM-S08 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0051 | COM-S03 | COM-S09 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0052 | COM-S03 | COM-S10 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0053 | COM-S03 | COM-S11 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0054 | COM-S04 | COM-S05 | COM | R3 | COM-F02, COM-F03 | As the community | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0055 | COM-S04 | COM-S06 | COM | R3 | COM-F02, COM-F03 | As the community | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0056 | COM-S05 | COM-S07 | COM | R3 | COM-F02, COM-F03, COM-F05 | As the community | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0057 | COM-S06 | COM-S05 | COM | R3 | COM-F02, COM-F03 | Members, by the space's rule | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0058 | COM-S08 | COM-S05 | COM | R3 | COM-F05 | community.content.moderate | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0059 | COM-S09 | COM-S10 | COM | R3, R4, R5 | COM-F01, COM-F02, COM-F06, COM-F07 | community.community.manage; plan community.plan.manage; figures community.analytics.read; transfer and archive: owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0060 | COM-S10 | MSG-S04 | COM | R3, R4 | COM-F01, COM-F06 | Members; requests and roles with community.member.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0061 | COM-S11 | COM-S03 | COM | R5 | COM-F07 | Adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0062 | CRD-S01 | CRD-S02 | CRD | R1 | CRD-F01, CRD-F04 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0063 | CRD-S01 | CRD-S03 | CRD | R1 | CRD-F01, CRD-F04 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0064 | CRD-S01 | CRD-S08 | CRD | R1 | CRD-F01, CRD-F04 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0065 | CRD-S02 | CRD-S07 | CRD | R1, R2, R4 | CRD-F01, CRD-F02, CRD-F07 | Holder | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0066 | CRD-S02 | CRD-S12 | CRD | R1, R2, R4 | CRD-F01, CRD-F02, CRD-F07 | Holder | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0067 | CRD-S03 | CRD-S02 | CRD | R1, R4 | CRD-F01, CRD-F07 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0068 | CRD-S04 | CRD-S05 | CRD | R2 | CRD-F02 | credentials.template.read, credentials.template.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0069 | CRD-S05 | CRD-S06 | CRD | R2 | CRD-F02 | credentials.credential.issue with step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0070 | CRD-S06 | CRD-S13 | CRD | R2 | CRD-F06 | credentials.credential.read; change credentials.credential.revoke | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0071 | CRD-S07 | CRD-S02 | CRD | R2 | CRD-F03 | Public, not indexed | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0072 | CRD-S08 | CRD-S01 | CRD | R1 | CRD-F04 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0073 | CRD-S08 | CRD-S12 | CRD | R1 | CRD-F04 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0074 | CRD-S13 | CRD-S06 | CRD | R2 | CRD-F06 | credentials.dispute.respond; staff credentials.dispute.decide | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0075 | EVT-S01 | EVT-S02 | EVT | R3 | EVT-F01 | Everyone | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0076 | EVT-S02 | EVT-S03 | EVT | R3 | EVT-F01, EVT-F02 | By audience | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0077 | EVT-S02 | EVT-S13 | EVT | R3 | EVT-F01, EVT-F02 | By audience | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0078 | EVT-S03 | EVT-S04 | EVT | R3 | EVT-F02 | Signed in; ages 13 to 17 by EVT-B28 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0079 | EVT-S04 | EVT-S08 | EVT | R3 | EVT-F02, EVT-F03 | The registered person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0080 | EVT-S04 | EVT-S09 | EVT | R3 | EVT-F02, EVT-F03 | The registered person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0081 | EVT-S04 | EVT-S12 | EVT | R3 | EVT-F02, EVT-F03 | The registered person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0082 | EVT-S04 | EVT-S14 | EVT | R3 | EVT-F02, EVT-F03 | The registered person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0083 | EVT-S05 | EVT-S02 | EVT | R3 | EVT-F01, EVT-F02, EVT-F05, EVT-F06, EVT-F08 | events.event.manage; publish events.event.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0084 | EVT-S05 | EVT-S06 | EVT | R3 | EVT-F01, EVT-F02, EVT-F05, EVT-F06, EVT-F08 | events.event.manage; publish events.event.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0085 | EVT-S06 | EVT-S05 | EVT | R3 | EVT-F01, EVT-F02, EVT-F03 | events.registration.read and event roles | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0086 | EVT-S06 | EVT-S07 | EVT | R3 | EVT-F01, EVT-F02, EVT-F03 | events.registration.read and event roles | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0087 | EVT-S06 | EVT-S08 | EVT | R3 | EVT-F01, EVT-F02, EVT-F03 | events.registration.read and event roles | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0088 | EVT-S06 | EVT-S11 | EVT | R3 | EVT-F01, EVT-F02, EVT-F03 | events.registration.read and event roles | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0089 | EVT-S08 | EVT-S02 | EVT | R3 | EVT-F04 | Registered; hosts with events.session.host | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0090 | EVT-S09 | MSG-S02 | EVT | R3 | EVT-F05 | Registered participants | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0091 | EVT-S09 | EVT-S13 | EVT | R3 | EVT-F05 | Registered participants | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0092 | EVT-S10 | EVT-S13 | EVT | R3 | EVT-F05 | Accepted judges | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0093 | EVT-S11 | EVT-S13 | EVT | R3 | EVT-F05, EVT-F06 | events.result.publish; corrections events.result.change | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0094 | EVT-S12 | EVT-S13 | EVT | R3 | EVT-F06 | Registered participants; standings as the event | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0095 | EVT-S13 | SOC-S06 | EVT | R3 | EVT-F05, EVT-F06, EVT-F08 | Everyone by audience; own row in private | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0096 | IDN-S01 | IDN-S02 | IDN | R0 | IDN-F01 | Visitor; a signed-in person is sent home | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0097 | IDN-S01 | IDN-S03 | IDN | R0 | IDN-F01 | Visitor; a signed-in person is sent home | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0098 | IDN-S02 | PRO-S01 | IDN | R0 | IDN-F01 | Visitor with an open registration in this browser | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0099 | IDN-S02 | IDN-S19 | IDN | R0 | IDN-F01 | Visitor with an open registration in this browser | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0100 | IDN-S03 | IDN-S04 | IDN | R0 | IDN-F02 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0101 | IDN-S03 | IDN-S05 | IDN | R0 | IDN-F02 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0102 | IDN-S03 | IDN-S23 | IDN | R0 | IDN-F02 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0103 | IDN-S03 | IDN-S24 | IDN | R0 | IDN-F02 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0104 | IDN-S05 | IDN-S06 | IDN | R0 | IDN-F04 | Anyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0105 | IDN-S06 | IDN-S07 | IDN | R0 | IDN-F03 | Signed-in person; changes need step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0106 | IDN-S06 | IDN-S08 | IDN | R0 | IDN-F03 | Signed-in person; changes need step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0107 | IDN-S07 | IDN-S05 | IDN | R0 | IDN-F02, IDN-F03 | Signed-in person; one alert can be answered from a notice link without signing in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0108 | IDN-S08 | IDN-S06 | IDN | R0 | IDN-F03 | Signed-in adult or minor with step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0109 | IDN-S10 | IDN-S11 | IDN | R0 | IDN-F06 | Permission identity.role.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0110 | IDN-S10 | IDN-S12 | IDN | R0 | IDN-F06 | Permission identity.role.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0111 | IDN-S11 | IDN-S10 | IDN | R0 | IDN-F06 | identity.role.manage with step-up; others read only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0112 | IDN-S12 | IDN-S11 | IDN | R0 | IDN-F06 | identity.grant.read; changes identity.grant.manage; delegations identity.delegation.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0113 | IDN-S14 | IDN-S15 | IDN | R0 | IDN-F07 | Signed-in person; for a minor, read with "Decided by your guardian" | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0114 | IDN-S14 | PRO-S08 | IDN | R0 | IDN-F07 | Signed-in person; for a minor, read with "Decided by your guardian" | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0115 | IDN-S15 | IDN-S16 | IDN | R0 | IDN-F08 | Signed-in person with step-up for new requests | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0116 | IDN-S16 | IDN-S24 | IDN | R0 | IDN-F08 | Signed-in person with step-up | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0117 | IDN-S17 | IDN-S01 | IDN | R3 | IDN-F09 | Holder of an invitation; deciding needs sign-in, two steps and an adult check | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0118 | IDN-S17 | IDN-S03 | IDN | R3 | IDN-F09 | Holder of an invitation; deciding needs sign-in, two steps and an adult check | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0119 | IDN-S17 | IDN-S18 | IDN | R3 | IDN-F09 | Holder of an invitation; deciding needs sign-in, two steps and an adult check | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0120 | IDN-S18 | IDN-S17 | IDN | R3 | IDN-F09 | Capability guardian, own links only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0121 | IDN-S19 | PRO-S01 | IDN | R3 | IDN-F09 | Account awaiting_guardian, or restricted after a withdrawal | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0122 | IDN-S20 | PRO-S08 | IDN | R3 | IDN-F09 | Account with adult_review_due | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0123 | IDN-S21 | IDN-S22 | IDN | R4 | IDN-F10 | identity.sso.manage with step-up; a second owner or administrator approves | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0124 | IDN-S23 | IDN-S06 | IDN | R4 | IDN-F10 | Person sent back by an identity system | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0125 | IDN-S24 | IDN-S05 | IDN | R0 | IDN-F02, IDN-F08 | Person whose account is not active | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0126 | IDN-S24 | IDN-S15 | IDN | R0 | IDN-F02, IDN-F08 | Person whose account is not active | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0127 | JOB-S01 | JOB-S02 | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0128 | JOB-S01 | JOB-S03 | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0129 | JOB-S02 | JOB-S04 | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0130 | JOB-S02 | JOB-S08 | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0131 | JOB-S02 | JOB-S10 | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0132 | JOB-S02 | JOB-S11 | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0133 | JOB-S03 | JOB-S02 | JOB | R1 | JOB-F04 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0134 | JOB-S04 | JOB-S06 | JOB | R1 | JOB-F05 | Signed-in adults | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0135 | JOB-S05 | JOB-S06 | JOB | R1 | JOB-F06 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0136 | JOB-S05 | REC-S08 | JOB | R1 | JOB-F06 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0137 | JOB-S05 | REC-S12 | JOB | R1 | JOB-F06 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0138 | JOB-S06 | REC-S08 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0139 | JOB-S06 | REC-S12 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0140 | JOB-S07 | JOB-S02 | JOB | R2 | JOB-F07 | Signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0141 | JOB-S08 | JOB-S09 | JOB | R4 | JOB-F08 | Everyone; reply with jobs.employer_review.respond | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0142 | JOB-S09 | JOB-S08 | JOB | R4 | JOB-F08 | Signed-in, eligible people | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0143 | JOB-S10 | JOB-S01 | JOB | R4 | JOB-F09 | Everyone; adding pay needs sign-in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0144 | JOB-S11 | JOB-S04 | JOB | R4 | JOB-F11 | Signed-in adults; giving needs membership of the employer | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0145 | JOB-S12 | JOB-S13 | JOB | R1 | JOB-F01 | jobs.posting.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0146 | JOB-S12 | JOB-S14 | JOB | R1 | JOB-F01 | jobs.posting.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0147 | JOB-S12 | REC-S03 | JOB | R1 | JOB-F01 | jobs.posting.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0148 | JOB-S13 | JOB-S14 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0149 | JOB-S13 | REC-S03 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0150 | JOB-S14 | JOB-S15 | JOB | R1, R4 | JOB-F01, JOB-F12 | jobs.posting.read; actions by permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0151 | JOB-S14 | REC-S03 | JOB | R1, R4 | JOB-F01, JOB-F12 | jobs.posting.read; actions by permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0152 | JOB-S14 | REC-S13 | JOB | R1, R4 | JOB-F01, JOB-F12 | jobs.posting.read; actions by permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0153 | JOB-S16 | JOB-S13 | JOB | R4 | JOB-F12 | jobs.distribution.manage with step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0154 | LRN-S01 | LRN-S02 | LRN | R2 | LRN-F01, LRN-F07 | Learner, visitor; PUB | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0155 | LRN-S01 | LRN-S03 | LRN | R2 | LRN-F01, LRN-F07 | Learner, visitor; PUB | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0156 | LRN-S01 | LRN-S11 | LRN | R2 | LRN-F01, LRN-F07 | Learner, visitor; PUB | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0157 | LRN-S02 | LRN-S03 | LRN | R2 | LRN-F01 | Learner; PUB | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0158 | LRN-S03 | LRN-S04 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0159 | LRN-S03 | LRN-S06 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0160 | LRN-S03 | LRN-S26 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0161 | LRN-S03 | LRN-S38 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0162 | LRN-S04 | LRN-S06 | LRN | R2 | LRN-F02 | Learner; USR | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0163 | LRN-S05 | LRN-S06 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0164 | LRN-S05 | LRN-S13 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0165 | LRN-S05 | LRN-S30 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0166 | LRN-S05 | LRN-S31 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0167 | LRN-S05 | LRN-S34 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0168 | LRN-S05 | LRN-S37 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0169 | LRN-S06 | LRN-S07 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0170 | LRN-S06 | LRN-S08 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0171 | LRN-S06 | LRN-S10 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0172 | LRN-S06 | LRN-S17 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0173 | LRN-S06 | LRN-S30 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0174 | LRN-S08 | LRN-S09 | LRN | R2 | LRN-F05 | Learner; learning.submission.create | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0175 | LRN-S10 | LRN-S30 | LRN | R2 | LRN-F06 | Learner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0176 | LRN-S11 | LRN-S03 | LRN | R2 | LRN-F07 | PUB; own route USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0177 | LRN-S11 | LRN-S06 | LRN | R2 | LRN-F07 | PUB; own route USR | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0178 | LRN-S12 | LRN-S11 | LRN | R2 | LRN-F07 | learning.path.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0179 | LRN-S13 | LRN-S06 | LRN | R3 | LRN-F08 | Members and staff | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0180 | LRN-S13 | LRN-S15 | LRN | R3 | LRN-F08 | Members and staff | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0181 | LRN-S14 | LRN-S16 | LRN | R3 | LRN-F08 | learning.cohort.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0182 | LRN-S14 | LRN-S32 | LRN | R3 | LRN-F08 | learning.cohort.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0183 | LRN-S16 | LRN-S15 | LRN | R3 | LRN-F09 | learning.live_session.host | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0184 | LRN-S19 | LRN-S20 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0185 | LRN-S19 | LRN-S12 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0186 | LRN-S19 | LRN-S14 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0187 | LRN-S19 | LRN-S32 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0188 | LRN-S19 | LRN-S35 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0189 | LRN-S20 | LRN-S21 | LRN | R2 | LRN-F11 | learning.course.update | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0190 | LRN-S20 | LRN-S22 | LRN | R2 | LRN-F11 | learning.course.update | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0191 | LRN-S20 | LRN-S23 | LRN | R2 | LRN-F11 | learning.course.update | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0192 | LRN-S21 | LRN-S22 | LRN | R2 | LRN-F11, LRN-F05, LRN-F06 | learning.course.update | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0193 | LRN-S22 | LRN-S06 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.submit, learning.course.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0194 | LRN-S22 | LRN-S20 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.submit, learning.course.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0195 | LRN-S23 | LRN-S20 | LRN | R2 | LRN-F11 | Course owner; each author for their own part | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0196 | LRN-S24 | LRN-S25 | LRN | R2 | LRN-F12 | staff_content_reviewer; learning.quality_review.decide | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0197 | LRN-S26 | LRN-S03 | LRN | R2 | LRN-F13 | PUB; edit by the owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0198 | LRN-S27 | LRN-S28 | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0199 | LRN-S27 | LRN-S17 | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0200 | LRN-S27 | LRN-S19 | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0201 | LRN-S27 | LRN-S32 | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0202 | LRN-S29 | LRN-S03 | LRN | R2 | LRN-F14 | Learner with at least 25% done | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0203 | LRN-S30 | LRN-S29 | LRN | R2 | LRN-F15 | Learner, also after access ended | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0204 | LRN-S31 | LRN-S06 | LRN | R2 | LRN-F16 | Learner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0205 | LRN-S32 | LRN-S20 | LRN | R2 | LRN-F16, LRN-F13, LRN-F14 | learning.analytics.read; names need learning.learner.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0206 | LRN-S33 | LRN-S14 | LRN | R4 | LRN-F17 | learning.programme.manage; credit: learning.credit.approve | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0207 | LRN-S35 | LRN-S20 | LRN | R4 | LRN-F18 | learning.course.update | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0208 | LRN-S36 | LRN-S21 | LRN | R4 | LRN-F18 | learning.interop.manage, step-up | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0209 | LRN-S38 | LRN-S05 | LRN | R3 | LRN-F20 | PUB to read; USR of 18 or older to apply | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0210 | MNT-S01 | MNT-S02 | MNT | R3 | MNT-F01 | Adult with a public profile | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0211 | MNT-S02 | MNT-S16 | MNT | R3 | MNT-F01, MNT-F03 | mentorship.offering.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0212 | MNT-S03 | MNT-S04 | MNT | R3 | MNT-F02 | Everyone of 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0213 | MNT-S03 | MNT-S15 | MNT | R3 | MNT-F02 | Everyone of 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0214 | MNT-S04 | MNT-S05 | MNT | R3 | MNT-F02, MNT-F07 | As MNT-S03 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0215 | MNT-S05 | MNT-S07 | MNT | R3, R4 | MNT-F03, MNT-F06 | Adult mentee, or party of a programme match | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0216 | MNT-S06 | MNT-S07 | MNT | R3 | MNT-F03 | Own bookings by side | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0217 | MNT-S07 | MNT-S08 | MNT | R3 | MNT-F03, MNT-F04, MNT-F07 | Parties; supervisor reads times | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0218 | MNT-S08 | MNT-S09 | MNT | R3, R4 | MNT-F04, MNT-F05, MNT-F06 | Parties; named supervisor for a minor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0219 | MNT-S08 | MNT-S11 | MNT | R3, R4 | MNT-F04, MNT-F05, MNT-F06 | Parties; named supervisor for a minor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0220 | MNT-S09 | CAR-S04 | MNT | R3 | MNT-F04 | Parties; supervisor reads shared notes | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0221 | MNT-S09 | MNT-S05 | MNT | R3 | MNT-F04 | Parties; supervisor reads shared notes | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0222 | MNT-S10 | MNT-S02 | MNT | R3 | MNT-F01, MNT-F07 | Approved mentor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0223 | MNT-S10 | MNT-S06 | MNT | R3 | MNT-F01, MNT-F07 | Approved mentor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0224 | MNT-S10 | MNT-S16 | MNT | R3 | MNT-F01, MNT-F07 | Approved mentor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0225 | MNT-S11 | MNT-S06 | MNT | R3 | MNT-F07 | Mentee of a completed booking, 14 days | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0226 | MNT-S12 | MNT-S13 | MNT | R4 | MNT-F05 | ORG:mentorship.programme.manage; report: mentorship.report.read; supervisor: sessions tab | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0227 | MNT-S13 | MNT-S12 | MNT | R4 | MNT-F05 | ORG:mentorship.match.decide | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0228 | MNT-S14 | MNT-S05 | MNT | R4 | MNT-F05 | Participant or invited person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0229 | MNT-S14 | MNT-S06 | MNT | R4 | MNT-F05 | Participant or invited person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0230 | MNT-S15 | MNT-S05 | MNT | R4 | MNT-F06 | Everyone of 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0231 | MNT-S15 | MNT-S08 | MNT | R4 | MNT-F06 | Everyone of 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0232 | MNT-S16 | MNT-S15 | MNT | R4 | MNT-F06 | Approved mentor | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0233 | MSG-S01 | MSG-S02 | MSG | R1 | MSG-F01, MSG-F03 | Everyone; organization side with messaging.org_thread.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0234 | MSG-S01 | MSG-S03 | MSG | R1 | MSG-F01, MSG-F03 | Everyone; organization side with messaging.org_thread.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0235 | MSG-S01 | MSG-S04 | MSG | R1 | MSG-F01, MSG-F03 | Everyone; organization side with messaging.org_thread.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0236 | MSG-S01 | MSG-S05 | MSG | R1 | MSG-F01, MSG-F03 | Everyone; organization side with messaging.org_thread.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0237 | MSG-S02 | MSG-S06 | MSG | R1, R3 | MSG-F01, MSG-F03, MSG-F04, MSG-F05 | Participants | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0238 | MSG-S02 | MSG-S07 | MSG | R1, R3 | MSG-F01, MSG-F03, MSG-F04, MSG-F05 | Participants | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0239 | MSG-S03 | MSG-S02 | MSG | R1 | MSG-F02 | Adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0240 | MSG-S04 | MSG-S02 | MSG | R1, R3 | MSG-F01, MSG-F02, MSG-F04 | Adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0241 | ORG-S01 | ORG-S02 | ORG | R0 | ORG-F01 | Adult with verified email and second factor; others are taken there first and return | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0242 | ORG-S03 | ORG-S05 | ORG | R0 | ORG-F02 | organizations.member.read; invite needs organizations.member.invite | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0243 | ORG-S04 | ORG-S02 | ORG | R0 | ORG-F02 | Anyone with the link; accepting needs sign-in with the invited address | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0244 | ORG-S05 | IDN-S12 | ORG | R0 | ORG-F02 | organizations.member.read; each action by its permission; own record: the member | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0245 | ORG-S06 | ORG-S03 | ORG | R4 | ORG-F03 | organizations.unit.manage; reading with organizations.settings.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0246 | ORG-S07 | ORG-S08 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0247 | ORG-S08 | ORG-S02 | ORG | R1 | ORG-F05 | organizations.verification.submit, sending with PAT-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0248 | ORG-S11 | ORG-S10 | ORG | R1 | ORG-F06 | organizations.page.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0249 | ORG-S12 | ORG-S13 | ORG | R3 | ORG-F07 | organizations.student.read; changes organizations.program.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0250 | ORG-S12 | ORG-S14 | ORG | R3 | ORG-F07 | organizations.student.read; changes organizations.program.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0251 | ORG-S13 | ORG-S14 | ORG | R3 | ORG-F07 | organizations.student.read in scope; changes organizations.student.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0252 | ORG-S14 | ORG-S13 | ORG | R3, R4 | ORG-F07, ORG-F09 | organizations.student.import or organizations.workforce.manage, PAT-16 at the start | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0253 | ORG-S16 | ORG-S17 | ORG | R4 | ORG-F08 | organizations.training.assign | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0254 | ORG-S16 | PAY-S07 | ORG | R4 | ORG-F08 | organizations.training.assign | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0255 | ORG-S19 | ORG-S14 | ORG | R4 | ORG-F09 | organizations.workforce.read; line manager for direct reports; changes organizations.workforce.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0256 | ORG-S19 | ORG-S22 | ORG | R4 | ORG-F09 | organizations.workforce.read; line manager for direct reports; changes organizations.workforce.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0257 | PAY-S01 | PAY-S02 | PAY | R2 | PAY-F01, PAY-F04 | Everyone; people under 18 see free features only | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0258 | PAY-S01 | PAY-S06 | PAY | R2 | PAY-F01, PAY-F04 | Everyone; people under 18 see free features only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0259 | PAY-S02 | PAY-S03 | PAY | R2 | PAY-F02, PAY-F03 | The buyer, adult; organization buyer with payments.order.create | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0260 | PAY-S03 | PAY-S04 | PAY | R2 | PAY-F02 | As PAY-S02 | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0261 | PAY-S04 | PAY-S05 | PAY | R2 | PAY-F02, PAY-F08, PAY-F09 | The buyer | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0262 | PAY-S05 | PAY-S04 | PAY | R2 | PAY-F08 | The buyer; organizations payments.refund.request | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0263 | PAY-S06 | PAY-S01 | PAY | R2 | PAY-F04 | The person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0264 | PAY-S06 | PAY-S02 | PAY | R2 | PAY-F04 | The person | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0265 | PAY-S07 | PAY-S02 | PAY | R2, R4 | PAY-F04, PAY-F05 | payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0266 | PAY-S07 | PAY-S08 | PAY | R2, R4 | PAY-F04, PAY-F05 | payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0267 | PAY-S07 | PAY-S09 | PAY | R2, R4 | PAY-F04, PAY-F05 | payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0268 | PAY-S08 | PAY-S02 | PAY | R2, R4 | PAY-F05, PAY-F09 | payments.billing.read; approval and credit payments.billing.manage with PAT-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0269 | PAY-S10 | PAY-S09 | PAY | R2 | PAY-F06 | Adult seller, or payments.seller_account.manage; PAT-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0270 | PAY-S10 | PAY-S11 | PAY | R2 | PAY-F06 | Adult seller, or payments.seller_account.manage; PAT-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0271 | PAY-S11 | PAY-S10 | PAY | R2 | PAY-F06 | The seller, or payments.payout.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0272 | PAY-S11 | PAY-S12 | PAY | R2 | PAY-F06 | The seller, or payments.payout.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0273 | PAY-S12 | PAY-S02 | PAY | R2 | PAY-F03 | The seller, or payments.discount.manage | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0274 | PAY-S13 | PAY-S02 | PAY | R5 | PAY-F07 | Parties of the contract | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0275 | PAY-S16 | PAY-S18 | PAY | R2, R5 | PAY-F07, PAY-F08 | payments.order.read; payments.refund.approve; payments.dispute.manage; payments.held_fund.release | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0276 | PAY-S19 | PAY-S18 | PAY | R2, R4 | PAY-F05, PAY-F09 | payments.tax_rule.manage; registers payments.ledger.export; credit payments.credit.decide | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0277 | PLT-S01 | PLT-S02 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0278 | PLT-S05 | PLT-S04 | PLT | R1 | PLT-F03 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0279 | PLT-S08 | PLT-S09 | PLT | R0 | PLT-F06 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0280 | PLT-S12 | TRS-S14 | PLT | R2 | PLT-F07 | platform.ai_policy.manage, platform.ai_model.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0281 | PLT-S16 | PLT-S17 | PLT | R4 | PLT-F10 | platform.api_client.manage; staff platform.partner.approve | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0282 | PLT-S19 | PLT-S21 | PLT | R1 | PLT-F11 | Signed-in person | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0283 | PLT-S24 | PLT-S25 | PLT | R1 | PLT-F13 | Public; editor platform.help.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0284 | PLT-S24 | TRS-S09 | PLT | R1 | PLT-F13 | Public; editor platform.help.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0285 | PLT-S25 | TRS-S09 | PLT | R1 | PLT-F13 | Public | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0286 | PLT-S27 | TRS-S14 | PLT | R0 | PLT-F01 | platform.health.read, platform.template.manage, platform.broadcast.send | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0287 | PLT-S28 | TRS-S14 | PLT | R1 | PLT-F03 | platform.health.read; platform.search.reindex | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0288 | PLT-S29 | TRS-S14 | PLT | R0, R1 | PLT-F01, TRS-F09 | platform.health.read; platform.event.replay; platform.job.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0289 | PRJ-S01 | PRJ-S02 | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0290 | PRJ-S01 | PRJ-S03 | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0291 | PRJ-S01 | PRJ-S04 | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0292 | PRJ-S01 | PRJ-S07 | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0293 | PRJ-S02 | PRJ-S03 | PRJ | R1, R2 | PRJ-F01, PRJ-F03, PRJ-F04 | Owner; contributor with edit for content | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0294 | PRJ-S02 | PRJ-S06 | PRJ | R1, R2 | PRJ-F01, PRJ-F03, PRJ-F04 | Owner; contributor with edit for content | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0295 | PRJ-S03 | PRJ-S07 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0296 | PRJ-S03 | PRJ-S08 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0297 | PRJ-S03 | PRJ-S09 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0298 | PRJ-S04 | PRJ-S05 | PRJ | R2 | PRJ-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0299 | PRJ-S05 | PRJ-S03 | PRJ | R2 | PRJ-F02 | Public, or holder of a link | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0300 | PRJ-S07 | PRJ-S03 | PRJ | R1 | PRJ-F04 | The named person or confirmer | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0301 | PRJ-S08 | PRJ-S02 | PRJ | R3 | PRJ-F05 | Owner and accepted members | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0302 | PRJ-S09 | CAR-S04 | PRJ | R3 | PRJ-F06 | Owner; invited reviewer | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0303 | PRJ-S10 | PRJ-S11 | PRJ | R4 | PRJ-F07 | Signed in, 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0304 | PRJ-S10 | PRJ-S12 | PRJ | R4 | PRJ-F07 | Signed in, 18 or older | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0305 | PRJ-S11 | PRJ-S08 | PRJ | R4 | PRJ-F07 | Signed in, 18 or older; poster sees interests | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0306 | PRJ-S12 | PRJ-S11 | PRJ | R4 | PRJ-F07 | Adult poster; organization with projects.opportunity.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0307 | PRO-S02 | PRO-S03 | PRO | R1 | PRO-F02 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0308 | PRO-S02 | PRO-S04 | PRO | R1 | PRO-F02 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0309 | PRO-S02 | PRO-S08 | PRO | R1 | PRO-F02 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0310 | PRO-S02 | PRO-S11 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0311 | PRO-S02 | PRO-S13 | PRO | R1 | PRO-F02 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0312 | PRO-S02 | PRO-S15 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0313 | PRO-S02 | PRO-S16 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0314 | PRO-S03 | PRO-S02 | PRO | R1 | PRO-F02 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0315 | PRO-S04 | PRO-S05 | PRO | R1 | PRO-F03 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0316 | PRO-S05 | PRO-S02 | PRO | R1 | PRO-F03 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0317 | PRO-S06 | PRO-S07 | PRO | R1 | PRO-F04 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0318 | PRO-S06 | PRO-S04 | PRO | R1 | PRO-F04 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0319 | PRO-S07 | PRO-S06 | PRO | R1 | PRO-F04 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0320 | PRO-S08 | PRO-S09 | PRO | R1 | PRO-F05 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0321 | PRO-S08 | PRO-S11 | PRO | R1 | PRO-F05 | Owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0322 | PRO-S10 | PRO-S14 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0323 | PRO-S11 | PRO-S10 | PRO | R1 | PRO-F06 | Adult owner | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0324 | PRO-S12 | PRO-S09 | PRO | R1 | PRO-F07 | Adult owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0325 | PRO-S12 | IDN-S14 | PRO | R1 | PRO-F07 | Adult owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0326 | PRO-S13 | PRO-S14 | PRO | R3 | PRO-F08 | Adult | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0327 | PRO-S14 | PRO-S13 | PRO | R3 | PRO-F08 | Connected adult writer | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0328 | PRO-S15 | PRO-S08 | PRO | R3 | PRO-F09 | Adult owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0329 | PRO-S16 | PRO-S09 | PRO | R5 | PRO-F10 | Owner | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0330 | REC-S01 | REC-S03 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0331 | REC-S01 | REC-S09 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0332 | REC-S01 | REC-S11 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0333 | REC-S01 | REC-S13 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0334 | REC-S02 | JOB-S13 | REC | R4 | REC-F01 | recruitment.requisition.read; edit, approve and team by permission; UJ-15 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0335 | REC-S03 | REC-S04 | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0336 | REC-S03 | REC-S05 | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0337 | REC-S03 | REC-S13 | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0338 | REC-S04 | REC-S06 | REC | R1, R2 | REC-F02, REC-F03, REC-F04, REC-F08 | Hiring team; interviewers see the pack only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0339 | REC-S04 | REC-S07 | REC | R1, R2 | REC-F02, REC-F03, REC-F04, REC-F08 | Hiring team; interviewers see the pack only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0340 | REC-S04 | REC-S10 | REC | R1, R2 | REC-F02, REC-F03, REC-F04, REC-F08 | Hiring team; interviewers see the pack only | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0341 | REC-S04 | REC-S11 | REC | R1, R2 | REC-F02, REC-F03, REC-F04, REC-F08 | Hiring team; interviewers see the pack only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0342 | REC-S05 | REC-S04 | REC | R1 | REC-F03 | recruitment.candidate.move; rejecting needs recruitment.candidate.reject | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0343 | REC-S05 | REC-S10 | REC | R1 | REC-F03 | recruitment.candidate.move; rejecting needs recruitment.candidate.reject | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0344 | REC-S06 | REC-S04 | REC | R2 | REC-F04 | recruitment.assessment.assign | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0345 | REC-S07 | REC-S04 | REC | R1 | REC-F05 | recruitment.interview.schedule | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0346 | REC-S07 | REC-S09 | REC | R1 | REC-F05 | recruitment.interview.schedule | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0347 | REC-S09 | REC-S10 | REC | R1 | REC-F05, REC-F06 | recruitment.interview.conduct, recruitment.scorecard.submit; assigned people | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0348 | REC-S10 | REC-S11 | REC | R1 | REC-F06 | recruitment.decision.record; reject with recruitment.candidate.reject | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0349 | REC-S10 | REC-S13 | REC | R1 | REC-F06 | recruitment.decision.record; reject with recruitment.candidate.reject | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0350 | REC-S11 | REC-S12 | REC | R1 | REC-F07 | recruitment.offer.read and recruitment.candidate.read_pay; prepare, approve, send and withdraw by permission | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0351 | REC-S11 | REC-S21 | REC | R1 | REC-F07 | recruitment.offer.read and recruitment.candidate.read_pay; prepare, approve, send and withdraw by permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0352 | REC-S12 | JOB-S06 | REC | R1 | REC-F07 | The candidate | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0353 | REC-S13 | REC-S04 | REC | R1 | REC-F08 | recruitment.candidate.read, recruitment.message.send | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0354 | REC-S13 | REC-S10 | REC | R1 | REC-F08 | recruitment.candidate.read, recruitment.message.send | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0355 | REC-S14 | REC-S15 | REC | R2 | REC-F09 | recruitment.search.use, plan with search | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0356 | REC-S15 | REC-S04 | REC | R2 | REC-F10 | recruitment.pool.manage, recruitment.outreach.send | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0357 | REC-S16 | JOB-S02 | REC | R2 | REC-F09, REC-F10 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0358 | REC-S16 | REC-S20 | REC | R2 | REC-F09, REC-F10 | Signed-in adults, own data | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0359 | REC-S17 | REC-S03 | REC | R1, R4 | REC-F11, REC-F08 | recruitment.workflow.manage; messages with recruitment.template.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0360 | REC-S18 | REC-S13 | REC | R2 | REC-F12 | recruitment.analytics.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0361 | REC-S18 | JOB-S12 | REC | R2 | REC-F12 | recruitment.analytics.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0362 | REC-S19 | REC-S03 | REC | R4 | REC-F13 | recruitment.client.manage, recruitment.submission.create; UJ-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0363 | REC-S19 | JOB-S13 | REC | R4 | REC-F13 | recruitment.client.manage, recruitment.submission.create; UJ-16 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0364 | REC-S20 | JOB-S04 | REC | R1, R4 | REC-F13, REC-F02 | The named person, 18 or over | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0365 | SKL-S01 | SKL-S02 | SKL | R1, R3 | SKL-F02, SKL-F05, SKL-F01 | Any signed-in person, own record | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0366 | SKL-S01 | SKL-S05 | SKL | R1, R3 | SKL-F02, SKL-F05, SKL-F01 | Any signed-in person, own record | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0367 | SKL-S01 | ASM-S13 | SKL | R1, R3 | SKL-F02, SKL-F05, SKL-F01 | Any signed-in person, own record | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0368 | SKL-S02 | SKL-S05 | SKL | R1, R3 | SKL-F03, SKL-F05, SKL-F04 | Owner. Others see evidence in the profile part of PRO | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0369 | SKL-S02 | CRD-S12 | SKL | R1, R3 | SKL-F03, SKL-F05, SKL-F04 | Owner. Others see evidence in the profile part of PRO | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0370 | SKL-S02 | ASM-S10 | SKL | R1, R3 | SKL-F03, SKL-F05, SKL-F04 | Owner. Others see evidence in the profile part of PRO | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0371 | SKL-S02 | ASM-S13 | SKL | R1, R3 | SKL-F03, SKL-F05, SKL-F04 | Owner. Others see evidence in the profile part of PRO | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0372 | SKL-S03 | SKL-S04 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0373 | SKL-S03 | SKL-S01 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0374 | SKL-S03 | ASM-S05 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0375 | SKL-S03 | ASM-S13 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0376 | SKL-S04 | SKL-S01 | SKL | R1 | SKL-F06 | Public; comparison for the signed-in person only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0377 | SKL-S05 | SKL-S02 | SKL | R3 | SKL-F04 | Connected adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0378 | SKL-S07 | SKL-S03 | SKL | R4 | SKL-F07 | Public summary; filters after sign-in; CSV by plan | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0379 | SKL-S08 | SKL-S09 | SKL | R1 | SKL-F01 | skills.taxonomy.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0380 | SOC-S01 | MSG-S04 | SOC | R3, R4 | SOC-F01, SOC-F11 | Signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0381 | SOC-S01 | SOC-S15 | SOC | R3, R4 | SOC-F01, SOC-F11 | Signed-in adults | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0382 | SOC-S03 | SOC-S04 | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0383 | SOC-S03 | SOC-S05 | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0384 | SOC-S03 | SOC-S08 | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0385 | SOC-S03 | SOC-S11 | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0386 | SOC-S04 | SOC-S05 | SOC | R3, R4 | SOC-F03, SOC-F04, SOC-F08, SOC-F09, SOC-F10 | Adults; organization editors from SOC-S12 | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0387 | SOC-S05 | SOC-S11 | SOC | R3 | SOC-F03, SOC-F04, SOC-F05, SOC-F08 | Anyone in the audience; public posts without sign-in | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0388 | SOC-S06 | SOC-S05 | SOC | R3 | SOC-F05 | The adult who holds the result | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0389 | SOC-S07 | SOC-S08 | SOC | R3, R4 | SOC-F06, SOC-F10 | Adults who write; organization editors | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0390 | SOC-S08 | SOC-S10 | SOC | R3, R4 | SOC-F06, SOC-F04, SOC-F07 | Public or members, by audience | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0391 | SOC-S08 | SOC-S11 | SOC | R3, R4 | SOC-F06, SOC-F04, SOC-F07 | Public or members, by audience | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0392 | SOC-S09 | SOC-S07 | SOC | R4 | SOC-F07 | social.newsletter.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0393 | SOC-S09 | SOC-S10 | SOC | R4 | SOC-F07 | social.newsletter.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0394 | SOC-S12 | SOC-S04 | SOC | R3 | SOC-F09 | social.org_update.manage; publishing social.org_update.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0395 | SOC-S12 | SOC-S13 | SOC | R3 | SOC-F09 | social.org_update.manage; publishing social.org_update.publish | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0396 | SOC-S13 | SOC-S05 | SOC | R3 | SOC-F09 | Everyone | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0397 | SOC-S14 | SOC-S07 | SOC | R4 | SOC-F10 | creator capability | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0398 | SOC-S14 | SOC-S09 | SOC | R4 | SOC-F10 | creator capability | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0399 | SOC-S15 | MSG-S02 | SOC | R4 | SOC-F11 | Adults; the three people concerned | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0400 | TRS-S01 | TRS-S02 | TRS | R1 | TRS-F01 | Everyone; public form without account | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0401 | TRS-S02 | TRS-S03 | TRS | R1 | TRS-F01, TRS-F03, TRS-F05 | Signed-in person; stays open for a suspended account | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0402 | TRS-S02 | TRS-S13 | TRS | R1 | TRS-F01, TRS-F03, TRS-F05 | Signed-in person; stays open for a suspended account | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0403 | TRS-S03 | TRS-S09 | TRS | R1 | TRS-F02, TRS-F03 | Affected person; organization member with trust.appeal.create | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0404 | TRS-S04 | TRS-S05 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0405 | TRS-S05 | TRS-S12 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read; decision needs trust.case.decide; no conflict of interest | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0406 | TRS-S05 | TRS-S19 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read; decision needs trust.case.decide; no conflict of interest | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0407 | TRS-S05 | TRS-S14 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read; decision needs trust.case.decide; no conflict of interest | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0408 | TRS-S06 | TRS-S05 | TRS | R1 | TRS-F03 | trust.appeal.decide, no part in the case | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0409 | TRS-S07 | TRS-S05 | TRS | R1 | TRS-F02 | Quality tab trust.quality.review; "My limits" for every moderator | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0410 | TRS-S08 | TRS-S05 | TRS | R1 | TRS-F04 | trust.signal.read; rules trust.rule.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0411 | TRS-S08 | TRS-S12 | TRS | R1 | TRS-F04 | trust.signal.read; rules trust.rule.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0412 | TRS-S08 | TRS-S19 | TRS | R1 | TRS-F04 | trust.signal.read; rules trust.rule.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0413 | TRS-S09 | TRS-S10 | TRS | R1 | TRS-F05, PLT-F13 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0414 | TRS-S10 | TRS-S13 | TRS | R1 | TRS-F05 | Owner | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0415 | TRS-S11 | TRS-S12 | TRS | R1 | TRS-F05 | trust.ticket.read, trust.ticket.reply | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0416 | TRS-S11 | TRS-S20 | TRS | R1 | TRS-F05 | trust.ticket.read, trust.ticket.reply | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0417 | TRS-S12 | TRS-S20 | TRS | R1 | TRS-F08, TRS-F05 | identity.account.read; each action by its own permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0418 | TRS-S13 | TRS-S02 | TRS | R1 | TRS-F05 | Account owner; step-up to agree | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0419 | TRS-S16 | TRS-S14 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0420 | TRS-S17 | TRS-S14 | TRS | R0 | TRS-F07 | trust.config.read; trust.flag.manage | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0421 | TRS-S18 | TRS-S14 | TRS | R0 | TRS-F07 | trust.policy.publish; public reading | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0422 | TRS-S19 | TRS-S14 | TRS | R1 | TRS-F08 | organizations.organization.read; actions by their permission | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0423 | TRS-S20 | TRS-S14 | TRS | R1 | TRS-F08 | Person with both accounts and step-up; staff identity.account.merge | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0424 | TRS-S22 | TRS-S14 | TRS | R1 | TRS-F10 | identity.data_request.manage; trust.legal_hold.manage | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0425 | TRS-S22 | TRS-S23 | TRS | R1 | TRS-F10 | identity.data_request.manage; trust.legal_hold.manage | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0426 | TRS-S23 | TRS-S05 | TRS | R1 | TRS-F10 | trust.grievance.handle | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0427 | TRS-S23 | TRS-S14 | TRS | R1 | TRS-F10 | trust.grievance.handle | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0428 | TRS-S25 | TRS-S14 | TRS | R0 | TRS-F06 | identity.staff_role.manage; read trust.audit.read | EDGE-IDENTIFIED; contract OPEN |
| NAV-GF-0429 | ASM-S03 | ASM-S01 | ASM | R2 | ASM-F01 | assessment.question.approve, not an editor of the version | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0430 | ASM-S04 | ASM-S05 | ASM | R2 | ASM-F02, ASM-F03, ASM-F04 | Signed-in person; visitors can read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0431 | ASM-S04 | ASM-S09 | ASM | R2 | ASM-F02, ASM-F03, ASM-F04 | Signed-in person; visitors can read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0432 | ASM-S04 | ASM-S19 | ASM | R2 | ASM-F02, ASM-F03, ASM-F04 | Signed-in person; visitors can read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0433 | ASM-S04 | LRN-S06 | ASM | R2 | ASM-F02, ASM-F03, ASM-F04 | Signed-in person; visitors can read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0434 | ASM-S12 | ASM-S11 | ASM | R2, R3 | ASM-F07, ASM-F10 | Assigned grader | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0435 | ASM-S13 | PAY-S02 | ASM | R2 | ASM-F08 | Public to read; adults book | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0436 | ASM-S14 | ASM-S15 | ASM | R2 | ASM-F09 | assessment.integrity.read, assessment.integrity.decide; appeals assessment.appeal.decide | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0437 | ASM-S19 | REC-S09 | ASM | R4 | ASM-F12 | Named participants; host assessment.interview_room.host | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0438 | ASM-S23 | TRS-S15 | ASM | R2 | ASM-F03 | assessment.execution.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0439 | CAM-S01 | CAM-S02 | CAM | R2 | CAM-F01 | public; save needs sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0440 | CAM-S02 | CAM-S01 | CAM | R2, R3 | CAM-F01, CAM-F03 | public | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0441 | CAM-S02 | JOB-S04 | CAM | R2, R3 | CAM-F01, CAM-F03 | public | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0442 | CAM-S03 | JOB-S13 | CAM | R2 | CAM-F01 | campus.internship.manage; staff decision block for campus.internship.review on the staff host at /cases/inter… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0443 | CAM-S03 | JOB-S14 | CAM | R2 | CAM-F01 | campus.internship.manage; staff decision block for campus.internship.review on the staff host at /cases/inter… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0444 | CAM-S04 | CAM-S05 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0445 | CAM-S04 | CAM-S06 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0446 | CAM-S04 | CAM-S07 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0447 | CAM-S04 | CAM-S09 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0448 | CAM-S04 | CAM-S10 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0449 | CAM-S05 | CAM-S04 | CAM | R3 | CAM-F02 | intern, host with campus.placement.supervise to write and campus.agreement.sign with step-up (PAT-16) to conf… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0450 | CAM-S06 | CAM-S04 | CAM | R3, R4 | CAM-F02, CAM-F04, CAM-F09 | intern for logs; supervisor; faculty | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0451 | CAM-S07 | TRS-S02 | CAM | R3 | CAM-F02 | the person on the placement; staff and recipient see the case in their own queues | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0452 | CAM-S08 | CAM-S04 | CAM | R3, R4 | CAM-F02, CAM-F04 | campus.placement.read; supervisors see their own | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0453 | CAM-S08 | CAM-S10 | CAM | R3, R4 | CAM-F02, CAM-F04 | campus.placement.read; supervisors see their own | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0454 | CAM-S09 | CAM-S04 | CAM | R3, R4 | CAM-F03, CAM-F09 | intern; host with campus.placement.evaluate; facts with campus.placement.complete | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0455 | CAM-S10 | CAM-S04 | CAM | R4 | CAM-F04 | campus.apprenticeship.manage; campus.agreement.sign with step-up; the apprentice reads and signs | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0456 | CAM-S11 | CAM-S12 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0457 | CAM-S11 | CAM-S13 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0458 | CAM-S11 | CAM-S14 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0459 | CAM-S11 | CAM-S18 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0460 | CAM-S11 | CAM-S19 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0461 | CAM-S11 | CAM-S21 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0462 | CAM-S12 | CAM-S13 | CAM | R3 | CAM-F05 | campus.drive.manage; publish with campus.drive.publish | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0463 | CAM-S13 | CAM-S12 | CAM | R3 | CAM-F05 | campus.participation.manage; exceptions campus.eligibility.override | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0464 | CAM-S13 | CAM-S18 | CAM | R3 | CAM-F05 | campus.participation.manage; exceptions campus.eligibility.override | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0465 | CAM-S14 | CAM-S11 | CAM | R3 | CAM-F05 | campus.policy.manage; students read the published text in CAM-S17 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0466 | CAM-S15 | CAM-S04 | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0467 | CAM-S15 | CAM-S16 | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0468 | CAM-S15 | CAM-S17 | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0469 | CAM-S15 | REC-S12 | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0470 | CAM-S16 | CAM-S17 | CAM | R3 | CAM-F05, CAM-F06 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0471 | CAM-S17 | CAM-S15 | CAM | R3 | CAM-F06, CAM-F05 | campus.drive.join | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0472 | CAM-S18 | CAM-S13 | CAM | R3 | CAM-F05, CAM-F06 | campus.appeal.decide | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0473 | CAM-S19 | CAM-S20 | CAM | R4 | CAM-F07 | campus.relationship.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0474 | CAM-S20 | CAM-S12 | CAM | R4 | CAM-F07 | campus.relationship.manage on either side | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0475 | CAM-S21 | ORG-S10 | CAM | R3 | CAM-F08 | campus.report.create, campus.report.publish, campus.report.read; public read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0476 | CAM-S22 | CAM-S23 | CAM | R4 | CAM-F09 | campus.programme.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0477 | CAM-S23 | CAM-S09 | CAM | R4 | CAM-F09 | trainee; owner; current and next supervisor | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0478 | CAM-S24 | CAM-S25 | CAM | R4 | CAM-F10 | ages 13 to 17 with guardian link, campus.explorer.use; reading is public | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0479 | CAM-S25 | CAM-S24 | CAM | R4 | CAM-F10 | as CAM-S24 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0480 | CAM-S26 | CAM-S25 | CAM | R4 | CAM-F10 | campus.explorer.assign; guardian with an active link | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0481 | CAM-S27 | CAM-S20 | CAM | R3, R4 | CAM-F05, CAM-F07, CAM-F09 | campus.drive.participate, campus.relationship.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0482 | CAM-S27 | CAM-S22 | CAM | R3, R4 | CAM-F05, CAM-F07, CAM-F09 | campus.drive.participate, campus.relationship.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0483 | CAM-S27 | REC-S03 | CAM | R3, R4 | CAM-F05, CAM-F07, CAM-F09 | campus.drive.participate, campus.relationship.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0484 | CAM-S28 | CAM-S25 | CAM | R4 | CAM-F10 | campus.explorer.manage, campus.explorer.publish | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0485 | CAR-S04 | ASM-S08 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0486 | CAR-S04 | JOB-S02 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0487 | CAR-S04 | LRN-S03 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0488 | CAR-S04 | MNT-S05 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0489 | CAR-S04 | PRJ-S02 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0490 | CAR-S07 | ASM-S08 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0491 | CAR-S07 | CAR-S04 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0492 | CAR-S07 | JOB-S02 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0493 | CAR-S07 | LRN-S03 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0494 | CAR-S07 | MNT-S05 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0495 | CAR-S07 | PRJ-S02 | CAR | R2 | CAR-F05 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0496 | CAR-S09 | CAR-S08 | CAR | R3 | CAR-F06 | Signed in, 18 or older | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0497 | CAR-S10 | REC-S12 | CAR | R3 | CAR-F07 | Owner, 18 or older | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0498 | CAR-S12 | PRO-S02 | CAR | R3 | CAR-F09 | Owner, 18 or older; turning off works from the message without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0499 | COM-S07 | COM-S05 | COM | R3 | COM-F04 | As the community; curating with community.library.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0500 | CRD-S10 | ORG-S01 | CRD | R1 | CRD-F04 | Holder of a single-use link | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0501 | EVT-S07 | EVT-S06 | EVT | R3 | EVT-F03 | Accepted check_in staff | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0502 | EVT-S14 | JOB-S02 | EVT | R4 | EVT-F07 | Registered adults | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0503 | EVT-S14 | PLT-S21 | EVT | R4 | EVT-F07 | Registered adults | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0504 | EVT-S15 | REC-S04 | EVT | R4 | EVT-F07 | events.booth.manage and booth staff | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0505 | FRL-S01 | FRL-S02 | FRL | R5 | FRL-F01 | public | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0506 | FRL-S02 | FRL-S09 | FRL | R5 | FRL-F01, FRL-F07 | public; request needs sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0507 | FRL-S03 | FRL-S02 | FRL | R5 | FRL-F01 | freelance.service.publish | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0508 | FRL-S04 | FRL-S06 | FRL | R5 | FRL-F02 | freelance.brief.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0509 | FRL-S05 | FRL-S06 | FRL | R5 | FRL-F02 | public; saved filters need sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0510 | FRL-S06 | FRL-S07 | FRL | R5 | FRL-F02, FRL-F03 | public or invited | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0511 | FRL-S07 | FRL-S17 | FRL | R5 | FRL-F03 | freelance.proposal.submit | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0512 | FRL-S08 | FRL-S09 | FRL | R5 | FRL-F03 | freelance.proposal.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0513 | FRL-S09 | FRL-S10 | FRL | R5 | FRL-F04 | both parties; signing with freelance.contract.accept and step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0514 | FRL-S09 | FRL-S18 | FRL | R5 | FRL-F04 | both parties; signing with freelance.contract.accept and step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0515 | FRL-S10 | FRL-S11 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0516 | FRL-S10 | FRL-S12 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0517 | FRL-S10 | FRL-S13 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0518 | FRL-S10 | FRL-S14 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0519 | FRL-S10 | FRL-S16 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0520 | FRL-S11 | FRL-S10 | FRL | R5 | FRL-F04 | freelance.milestone.submit; freelance.milestone.accept with step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0521 | FRL-S12 | FRL-S10 | FRL | R5 | FRL-F04, FRL-F05 | freelance.contract.accept; accepting with step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0522 | FRL-S12 | FRL-S14 | FRL | R5 | FRL-F04, FRL-F05 | freelance.contract.accept; accepting with step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0523 | FRL-S13 | FRL-S10 | FRL | R5 | FRL-F05 | client with freelance.milestone.secure and step-up | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0524 | FRL-S14 | FRL-S10 | FRL | R5 | FRL-F06 | parties with freelance.dispute.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0525 | FRL-S15 | FRL-S10 | FRL | R5 | FRL-F06 | freelance.dispute.decide with step-up and reason | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0526 | FRL-S15 | FRL-S14 | FRL | R5 | FRL-F06 | freelance.dispute.decide with step-up and reason | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0527 | FRL-S15 | TRS-S04 | FRL | R5 | FRL-F06 | freelance.dispute.decide with step-up and reason | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0528 | FRL-S16 | FRL-S10 | FRL | R5 | FRL-F04, FRL-F07 | client and freelancer, freelance.review.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0529 | FRL-S17 | FRL-S03 | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0530 | FRL-S17 | FRL-S05 | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0531 | FRL-S17 | FRL-S07 | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0532 | FRL-S17 | FRL-S10 | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0533 | FRL-S17 | PAY-S11 | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0534 | FRL-S18 | FRL-S09 | FRL | R5 | FRL-F08 | lead with freelance.team.manage; members; client sees roles | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0535 | FRL-S19 | FRL-S04 | FRL | R5 | FRL-F02, FRL-F04 | freelance.brief.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0536 | FRL-S19 | FRL-S08 | FRL | R5 | FRL-F02, FRL-F04 | freelance.brief.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0537 | FRL-S19 | FRL-S10 | FRL | R5 | FRL-F02, FRL-F04 | freelance.brief.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0538 | IDN-S04 | IDN-S03 | IDN | R0 | IDN-F02, IDN-F03 | Person who passed the first step, or a signed-in person | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0539 | IDN-S09 | FRL-S17 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0540 | IDN-S09 | IDN-S18 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0541 | IDN-S09 | LRN-S27 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0542 | IDN-S09 | MNT-S01 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0543 | IDN-S09 | MNT-S10 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0544 | IDN-S09 | PLT-S03 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0545 | IDN-S09 | REC-S01 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0546 | IDN-S09 | SOC-S14 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0547 | IDN-S09 | VEN-S01 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0548 | IDN-S18 | CAM-S26 | IDN | R3 | IDN-F09 | Capability guardian, own links only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0549 | IDN-S20 | PLT-S03 | IDN | R3 | IDN-F09 | Account with adult_review_due | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0550 | IDN-S22 | ORG-S05 | IDN | R4 | IDN-F10 | identity.sso.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0551 | IDN-S24 | TRS-S03 | IDN | R0 | IDN-F02, IDN-F08 | Person whose account is not active | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0552 | JOB-S15 | JOB-S14 | JOB | R2 | JOB-F10 | jobs.promotion.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0553 | JOB-S15 | PAY-S02 | JOB | R2 | JOB-F10 | jobs.promotion.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0554 | JOB-S17 | JOB-S14 | JOB | R1 | JOB-F01 | jobs.posting.review with step-up; UJ-23 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0555 | JOB-S17 | TRS-S04 | JOB | R1 | JOB-F01 | jobs.posting.review with step-up; UJ-23 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0556 | LRN-S07 | ASM-S09 | LRN | R2 | LRN-F04 | Learner | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0557 | LRN-S07 | LRN-S06 | LRN | R2 | LRN-F04 | Learner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0558 | LRN-S09 | LRN-S05 | LRN | R2 | LRN-F05 | Assigned reviewer; learning.peer_review.create | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0559 | LRN-S15 | PLT-S09 | LRN | R3 | LRN-F09 | Members and staff | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0560 | LRN-S15 | PLT-S21 | LRN | R3 | LRN-F09 | Members and staff | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0561 | LRN-S17 | LRN-S06 | LRN | R2 | LRN-F10 | Learners with open access; course staff | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0562 | LRN-S18 | LRN-S06 | LRN | R2 | LRN-F10 | Owner only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0563 | LRN-S25 | LRN-S22 | LRN | R2 | LRN-F12 | Claimant; for organization courses learning.course.approve | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0564 | LRN-S25 | LRN-S24 | LRN | R2 | LRN-F12 | Claimant; for organization courses learning.course.approve | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0565 | LRN-S28 | LRN-S27 | LRN | R2 | LRN-F05 | learning.submission.grade | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0566 | LRN-S33 | ORG-S13 | LRN | R4 | LRN-F17 | learning.programme.manage; credit: learning.credit.approve | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0567 | LRN-S34 | CRD-S02 | LRN | R4 | LRN-F17 | Student; USR | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0568 | LRN-S37 | LRN-S06 | LRN | R3 | LRN-F19 | Owner only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0569 | LRN-S39 | LRN-S38 | LRN | R3 | LRN-F20 | learning.aid.manage, learning.aid.decide | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0570 | MNT-S01 | CRD-S11 | MNT | R3 | MNT-F01 | Adult with a public profile | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0571 | MNT-S10 | PAY-S11 | MNT | R3 | MNT-F01, MNT-F07 | Approved mentor | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0572 | MNT-S17 | TRS-S05 | MNT | R3 | MNT-F01, MNT-F07 | STF:mentorship.mentor.review; safety: mentorship.safeguarding.handle; step-up sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0573 | MNT-S17 | TRS-S15 | MNT | R3 | MNT-F01, MNT-F07 | STF:mentorship.mentor.review; safety: mentorship.safeguarding.handle; step-up sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0574 | MSG-S05 | PRO-S12 | MSG | R1 | MSG-F02 | Everyone; fixed and explained for ages 13 to 17 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0575 | MSG-S06 | FRL-S10 | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0576 | MSG-S06 | JOB-S06 | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0577 | MSG-S06 | MNT-S07 | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0578 | MSG-S06 | PRO-S10 | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0579 | MSG-S06 | REC-S04 | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0580 | MSG-S07 | TRS-S02 | MSG | R1 | MSG-F05 | Present and former participants | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0581 | ORG-S02 | CAM-S11 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0582 | ORG-S02 | LRN-S19 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0583 | ORG-S02 | ORG-S03 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0584 | ORG-S02 | ORG-S07 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0585 | ORG-S02 | ORG-S08 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0586 | ORG-S02 | ORG-S11 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0587 | ORG-S02 | REC-S01 | ORG | R0 | ORG-F01 | All members; actions by permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0588 | ORG-S04 | IDN-S01 | ORG | R0 | ORG-F02 | Anyone with the link; accepting needs sign-in with the invited address | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0589 | ORG-S04 | IDN-S03 | ORG | R0 | ORG-F02 | Anyone with the link; accepting needs sign-in with the invited address | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0590 | ORG-S07 | PLT-S15 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0591 | ORG-S09 | ORG-S08 | ORG | R1 | ORG-F05 | organizations.verification.decide; not possible with a tie to the organization | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0592 | ORG-S10 | EVT-S02 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0593 | ORG-S10 | JOB-S02 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0594 | ORG-S10 | LRN-S03 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0595 | ORG-S10 | PRO-S10 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0596 | ORG-S15 | CAM-S15 | ORG | R3 | ORG-F07 | The person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0597 | ORG-S17 | ORG-S16 | ORG | R4 | ORG-F08 | organizations.training.read; a line manager sees direct reports | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0598 | ORG-S18 | LRN-S06 | ORG | R4 | ORG-F08 | The person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0599 | ORG-S20 | IDN-S14 | ORG | R4 | ORG-F09 | The employee | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0600 | ORG-S22 | JOB-S13 | ORG | R4 | ORG-F10 | organizations.internal_opportunity.manage; interest: named reviewers; succession: organizations.succession.ma… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0601 | ORG-S23 | CAM-S21 | ORG | R4 | ORG-F11 | organizations.analytics.read in scope | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0602 | ORG-S23 | LRN-S32 | ORG | R4 | ORG-F11 | organizations.analytics.read in scope | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0603 | ORG-S23 | ORG-S17 | ORG | R4 | ORG-F11 | organizations.analytics.read in scope | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0604 | ORG-S23 | REC-S18 | ORG | R4 | ORG-F11 | organizations.analytics.read in scope | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0605 | PAY-S01 | TRS-S09 | PAY | R2 | PAY-F01, PAY-F04 | Everyone; people under 18 see free features only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0606 | PAY-S03 | EVT-S04 | PAY | R2 | PAY-F02 | As PAY-S02 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0607 | PAY-S03 | JOB-S14 | PAY | R2 | PAY-F02 | As PAY-S02 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0608 | PAY-S03 | LRN-S05 | PAY | R2 | PAY-F02 | As PAY-S02 | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0609 | PAY-S03 | MNT-S07 | PAY | R2 | PAY-F02 | As PAY-S02 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0610 | PAY-S03 | PAY-S06 | PAY | R2 | PAY-F02 | As PAY-S02 | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0611 | PAY-S09 | PAY-S02 | PAY | R2, R4 | PAY-F05, PAY-F09 | The person, or payments.billing.manage; PAT-16 | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0612 | PAY-S09 | PAY-S07 | PAY | R2, R4 | PAY-F05, PAY-F09 | The person, or payments.billing.manage; PAT-16 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0613 | PAY-S14 | PAY-S01 | PAY | R2 | PAY-F01 | payments.product.manage; approval payments.price.publish | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0614 | PAY-S15 | PAY-S02 | PAY | R2 | PAY-F03 | payments.discount.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0615 | PAY-S17 | PAY-S11 | PAY | R2 | PAY-F06 | payments.payout.read, payments.payout.hold, payments.payout.release, payments.seller_account.review, payments… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0616 | PLT-S02 | PLT-S01 | PLT | R0 | PLT-F01 | Signed-in person; one-click unsubscribe opens a result page without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0617 | PLT-S03 | CAR-S04 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0618 | PLT-S03 | JOB-S06 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0619 | PLT-S03 | LRN-S06 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0620 | PLT-S03 | REC-S08 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0621 | PLT-S03 | REC-S12 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0622 | PLT-S04 | COM-S03 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0623 | PLT-S04 | EVT-S02 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0624 | PLT-S04 | JOB-S02 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0625 | PLT-S04 | LRN-S03 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0626 | PLT-S04 | MNT-S04 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0627 | PLT-S04 | ORG-S10 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0628 | PLT-S04 | PLT-S05 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0629 | PLT-S04 | PRO-S10 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0630 | PLT-S04 | SKL-S03 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0631 | PLT-S04 | SOC-S05 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0632 | PLT-S06 | IDN-S14 | PLT | R2 | PLT-F04 | Adults; for others the settings page explains why there are none | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0633 | PLT-S07 | PLT-S04 | PLT | R2 | PLT-F05 | Signed-in person; permitted actions only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0634 | PLT-S11 | IDN-S14 | PLT | R2 | PLT-F07 | Person; organization platform.ai_policy.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0635 | PLT-S14 | TRS-S21 | PLT | R1 | PLT-F09 | platform.analytics.read; platform.metric.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0636 | PLT-S15 | PLT-S16 | PLT | R1, R4 | PLT-F10, PLT-F11 | Person; organization platform.connector.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0637 | PLT-S17 | PLT-S16 | PLT | R4 | PLT-F10 | platform.webhook.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0638 | PLT-S20 | PLT-S19 | PLT | R1 | PLT-F11 | Party to the booking | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0639 | PLT-S21 | EVT-S06 | PLT | R1 | PLT-F11 | Participants; host controls platform.meeting.host | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0640 | PLT-S21 | LRN-S16 | PLT | R1 | PLT-F11 | Participants; host controls platform.meeting.host | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0641 | PLT-S21 | MNT-S09 | PLT | R1 | PLT-F11 | Participants; host controls platform.meeting.host | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0642 | PLT-S21 | REC-S09 | PLT | R1 | PLT-F11 | Participants; host controls platform.meeting.host | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0643 | PLT-S23 | TRS-S16 | PLT | R1 | PLT-F12 | platform.translation.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0644 | PLT-S26 | PLT-S03 | PLT | R0, R4 | PLT-F14, PLT-F01 | App users | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0645 | PRJ-S03 | PRO-S10 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0646 | PRJ-S05 | MSG-S04 | PRJ | R2 | PRJ-F02 | Public, or holder of a link | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0647 | PRJ-S06 | PRJ-S02 | PRJ | R2 | PRJ-F03 | Owner or contributor with edit | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0648 | PRO-S01 | CAR-S01 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0649 | PRO-S01 | JOB-S01 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0650 | PRO-S01 | LRN-S01 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0651 | PRO-S01 | ORG-S01 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0652 | PRO-S01 | PRO-S02 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0653 | PRO-S10 | CRD-S07 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0654 | PRO-S10 | MSG-S04 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0655 | PRO-S10 | PRJ-S03 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0656 | PRO-S10 | SOC-S01 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0657 | REC-S08 | ASM-S19 | REC | R1 | REC-F05 | The candidate | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0658 | REC-S08 | JOB-S06 | REC | R1 | REC-F05 | The candidate | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0659 | REC-S08 | PLT-S21 | REC | R1 | REC-F05 | The candidate | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0660 | REC-S16 | MSG-S01 | REC | R2 | REC-F09, REC-F10 | Signed-in adults, own data | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0661 | REC-S21 | REC-S04 | REC | R4 | REC-F14 | recruitment.handover.send | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0662 | SKL-S06 | JOB-S13 | SKL | R1 | SKL-F06 | skills.role_profile.manage to edit; members read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0663 | SKL-S09 | SKL-S08 | SKL | R1 | SKL-F01 | Read skills.taxonomy.manage; decide skills.taxonomy.publish | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0664 | SOC-S01 | PRO-S10 | SOC | R3, R4 | SOC-F01, SOC-F11 | Signed-in adults | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0665 | SOC-S02 | PRO-S10 | SOC | R3, R4 | SOC-F01, SOC-F02, SOC-F05, SOC-F08, SOC-F11 | Everyone signed in; the block list from R1, the rest from R3 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0666 | SOC-S02 | TRS-S02 | SOC | R3, R4 | SOC-F01, SOC-F02, SOC-F05, SOC-F08, SOC-F11 | Everyone signed in; the block list from R1, the rest from R3 | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0667 | SOC-S05 | CRD-S07 | SOC | R3 | SOC-F03, SOC-F04, SOC-F05, SOC-F08 | Anyone in the audience; public posts without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0668 | SOC-S05 | PRO-S10 | SOC | R3 | SOC-F03, SOC-F04, SOC-F05, SOC-F08 | Anyone in the audience; public posts without sign-in | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0669 | SOC-S08 | PRO-S10 | SOC | R3, R4 | SOC-F06, SOC-F04, SOC-F07 | Public or members, by audience | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0670 | SOC-S10 | SOC-S08 | SOC | R4 | SOC-F07 | Everyone, without account | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0671 | SOC-S11 | COM-S03 | SOC | R3 | SOC-F08 | Everyone; public items when signed out | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0672 | SOC-S11 | SOC-S05 | SOC | R3 | SOC-F08 | Everyone; public items when signed out | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0673 | SOC-S11 | SOC-S08 | SOC | R3 | SOC-F08 | Everyone; public items when signed out | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0674 | SOC-S14 | PAY-S11 | SOC | R4 | SOC-F10 | creator capability | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0675 | TRS-S02 | SOC-S02 | TRS | R1 | TRS-F01, TRS-F03, TRS-F05 | Signed-in person; stays open for a suspended account | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0676 | TRS-S14 | TRS-S12 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0677 | TRS-S14 | TRS-S16 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0678 | TRS-S14 | TRS-S17 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0679 | TRS-S14 | TRS-S18 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0680 | TRS-S14 | TRS-S19 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0681 | TRS-S14 | TRS-S21 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0682 | TRS-S14 | TRS-S25 | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0683 | TRS-S15 | TRS-S12 | TRS | R0 | TRS-F06 | trust.audit.read; trust.org_audit.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0684 | TRS-S15 | TRS-S19 | TRS | R0 | TRS-F06 | trust.audit.read; trust.org_audit.read | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0685 | TRS-S21 | CRD-S14 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0686 | TRS-S21 | LRN-S24 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0687 | TRS-S21 | MNT-S17 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0688 | TRS-S21 | ORG-S09 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0689 | TRS-S21 | PAY-S14 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0690 | TRS-S21 | PAY-S19 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0691 | TRS-S21 | PLT-S14 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0692 | TRS-S21 | PLT-S27 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0693 | TRS-S21 | PLT-S28 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0694 | TRS-S21 | PLT-S29 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0695 | TRS-S21 | SKL-S08 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0696 | TRS-S21 | TRS-S04 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0697 | TRS-S21 | TRS-S06 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0698 | TRS-S21 | TRS-S11 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0699 | TRS-S21 | TRS-S12 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0700 | TRS-S21 | TRS-S14 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0701 | TRS-S21 | TRS-S15 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0702 | TRS-S21 | TRS-S16 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0703 | TRS-S21 | TRS-S22 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0704 | TRS-S21 | TRS-S25 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0705 | TRS-S24 | TRS-S18 | TRS | R1 | TRS-F10 | Public | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0706 | VEN-S01 | VEN-S02 | VEN | R5 | VEN-F01, VEN-F03 | founder; ventures.venture.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0707 | VEN-S01 | VEN-S05 | VEN | R5 | VEN-F01, VEN-F03 | founder; ventures.venture.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0708 | VEN-S01 | VEN-S07 | VEN | R5 | VEN-F01, VEN-F03 | founder; ventures.venture.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0709 | VEN-S02 | VEN-S03 | VEN | R5 | VEN-F01 | members; adviser reads only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0710 | VEN-S02 | VEN-S04 | VEN | R5 | VEN-F01 | members; adviser reads only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0711 | VEN-S02 | VEN-S09 | VEN | R5 | VEN-F01 | members; adviser reads only | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0712 | VEN-S03 | VEN-S02 | VEN | R5 | VEN-F01 | ventures.venture.manage | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0713 | VEN-S04 | VEN-S02 | VEN | R5 | VEN-F01 | members; ventures.member.manage to invite | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0714 | VEN-S05 | VEN-S06 | VEN | R5 | VEN-F02 | ventures.match.use | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0715 | VEN-S06 | VEN-S04 | VEN | R5 | VEN-F02 | ventures.match.use, preference on | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0716 | VEN-S07 | VEN-S01 | VEN | R5 | VEN-F03 | public; ventures.application.create | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0717 | VEN-S08 | VEN-S07 | VEN | R5 | VEN-F03 | ventures.programme.manage, ventures.application.read, ventures.application.decide | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0718 | VEN-S09 | VEN-S10 | VEN | R5 | VEN-F04 | ventures.showcase.share | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0719 | VEN-S10 | MSG-S04 | VEN | R5 | VEN-F04 | by audience | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0720 | ASM-S06 | ASM-S21 | ASM | R2 | ASM-F05 | assessment.definition.manage; publish assessment.definition.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0721 | ASM-S09 | ASM-S04 | ASM | R2, R3 | ASM-F06, ASM-F02, ASM-F10 | The assigned person, one live session | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0722 | ASM-S10 | ASM-S15 | ASM | R2 | ASM-F07, ASM-F08 | The person | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0723 | ASM-S10 | SOC-S06 | ASM | R2 | ASM-F07, ASM-F08 | The person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0724 | ASM-S13 | ASM-S22 | ASM | R2 | ASM-F08 | Public to read; adults book | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0725 | CAM-S04 | CAM-S23 | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0726 | CAM-S11 | CAM-S08 | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0727 | CAM-S15 | CAM-S01 | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0728 | CAM-S26 | CAM-S24 | CAM | R4 | CAM-F10 | campus.explorer.assign; guardian with an active link | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0729 | CAM-S27 | CAM-S08 | CAM | R3, R4 | CAM-F05, CAM-F07, CAM-F09 | campus.drive.participate, campus.relationship.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0730 | CAR-S01 | CAM-S24 | CAR | R1 | CAR-F01 | Any signed-in person; own data | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0731 | CAR-S03 | CAR-S07 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0732 | CAR-S03 | CAR-S11 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0733 | CAR-S03 | LRN-S01 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0734 | CAR-S03 | MNT-S03 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0735 | CAR-S04 | ASM-S05 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0736 | CAR-S04 | ASM-S13 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0737 | CAR-S04 | CAR-S08 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0738 | CAR-S04 | CAR-S11 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0739 | CAR-S04 | MNT-S03 | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0740 | COM-S03 | EVT-S05 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0741 | CRD-S02 | SOC-S06 | CRD | R1, R2, R4 | CRD-F01, CRD-F02, CRD-F07 | Holder | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0742 | CRD-S07 | ORG-S10 | CRD | R2 | CRD-F03 | Public, not indexed | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0743 | EVT-S01 | EVT-S04 | EVT | R3 | EVT-F01 | Everyone | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0744 | EVT-S02 | MSG-S02 | EVT | R3 | EVT-F01, EVT-F02 | By audience | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0745 | EVT-S03 | PAY-S02 | EVT | R3 | EVT-F02 | Signed in; ages 13 to 17 by EVT-B28 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0746 | EVT-S03 | PLT-S20 | EVT | R3 | EVT-F02 | Signed in; ages 13 to 17 by EVT-B28 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0747 | FRL-S01 | FRL-S04 | FRL | R5 | FRL-F01 | public | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0748 | FRL-S10 | MSG-S02 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0749 | FRL-S10 | PAY-S13 | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0750 | IDN-S03 | ORG-S02 | IDN | R0 | IDN-F02 | Everyone | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0751 | IDN-S03 | PLT-S03 | IDN | R0 | IDN-F02 | Everyone | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0752 | IDN-S03 | REC-S01 | IDN | R0 | IDN-F02 | Everyone | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0753 | IDN-S03 | TRS-S21 | IDN | R0 | IDN-F02 | Everyone | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0754 | IDN-S04 | TRS-S21 | IDN | R0 | IDN-F02, IDN-F03 | Person who passed the first step, or a signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0755 | IDN-S09 | CRD-S11 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0756 | IDN-S09 | ORG-S01 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0757 | IDN-S09 | ORG-S02 | IDN | R0 | IDN-F05 | Signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0758 | IDN-S14 | ORG-S20 | IDN | R0 | IDN-F07 | Signed-in person; for a minor, read with "Decided by your guardian" | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0759 | IDN-S15 | PLT-S08 | IDN | R0 | IDN-F08 | Signed-in person with step-up for new requests | DRAFT-CONTRACT, all §3 fields (§5.4) |
| NAV-GF-0760 | JOB-S01 | CAM-S01 | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0761 | JOB-S01 | JOB-S07 | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0762 | JOB-S01 | PRO-S12 | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0763 | JOB-S02 | ORG-S10 | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0764 | JOB-S04 | PRO-S06 | JOB | R1 | JOB-F05 | Signed-in adults | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0765 | JOB-S05 | CAR-S10 | JOB | R1 | JOB-F06 | Signed-in adults, own data | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0766 | JOB-S06 | CAR-S09 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0767 | JOB-S06 | MSG-S02 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0768 | JOB-S06 | PLT-S20 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0769 | JOB-S06 | PRJ-S03 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0770 | JOB-S12 | JOB-S16 | JOB | R1 | JOB-F01 | jobs.posting.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0771 | JOB-S13 | ASM-S06 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0772 | JOB-S13 | CAM-S03 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0773 | JOB-S13 | JOB-S10 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0774 | JOB-S13 | SKL-S06 | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0775 | LRN-S03 | LRN-S29 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0776 | LRN-S03 | MSG-S02 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0777 | LRN-S03 | ORG-S16 | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0778 | LRN-S04 | PAY-S02 | LRN | R2 | LRN-F02 | Learner; USR | DRAFT-CONTRACT, all §3 fields (§5.3) |
| NAV-GF-0779 | LRN-S05 | LRN-S08 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0780 | LRN-S05 | LRN-S09 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0781 | LRN-S05 | LRN-S18 | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0782 | LRN-S06 | ASM-S04 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0783 | LRN-S06 | LRN-S18 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0784 | LRN-S06 | PLT-S09 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0785 | LRN-S06 | PLT-S13 | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0786 | LRN-S19 | LRN-S39 | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0787 | LRN-S20 | ASM-S06 | LRN | R2 | LRN-F11 | learning.course.update | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0788 | LRN-S27 | LRN-S16 | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0789 | MNT-S04 | MNT-S15 | MNT | R3 | MNT-F02, MNT-F07 | As MNT-S03 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0790 | MNT-S05 | PAY-S02 | MNT | R3, R4 | MNT-F03, MNT-F06 | Adult mentee, or party of a programme match | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0791 | MNT-S05 | PLT-S20 | MNT | R3, R4 | MNT-F03, MNT-F06 | Adult mentee, or party of a programme match | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0792 | MNT-S06 | MNT-S09 | MNT | R3 | MNT-F03 | Own bookings by side | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0793 | MNT-S07 | MSG-S02 | MNT | R3 | MNT-F03, MNT-F04, MNT-F07 | Parties; supervisor reads times | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0794 | MNT-S09 | MNT-S11 | MNT | R3 | MNT-F04 | Parties; supervisor reads shared notes | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0795 | ORG-S03 | IDN-S10 | ORG | R0 | ORG-F02 | organizations.member.read; invite needs organizations.member.invite | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0796 | ORG-S03 | IDN-S12 | ORG | R0 | ORG-F02 | organizations.member.read; invite needs organizations.member.invite | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0797 | ORG-S07 | IDN-S21 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0798 | ORG-S07 | LRN-S36 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0799 | ORG-S07 | REC-S17 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0800 | ORG-S07 | TRS-S15 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0801 | ORG-S10 | ORG-S01 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0802 | ORG-S10 | SOC-S13 | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0803 | ORG-S12 | LRN-S33 | ORG | R3 | ORG-F07 | organizations.student.read; changes organizations.program.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0804 | ORG-S21 | ORG-S22 | ORG | R4 | ORG-F10 | Active workforce record | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0805 | ORG-S22 | SKL-S06 | ORG | R4 | ORG-F10 | organizations.internal_opportunity.manage; interest: named reviewers; succession: organizations.succession.ma… | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0806 | PAY-S02 | PAY-S09 | PAY | R2 | PAY-F02, PAY-F03 | The buyer, adult; organization buyer with payments.order.create | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0807 | PAY-S10 | CRD-S11 | PAY | R2 | PAY-F06 | Adult seller, or payments.seller_account.manage; PAT-16 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0808 | PLT-S01 | ASM-S03 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0809 | PLT-S01 | ASM-S14 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0810 | PLT-S01 | CAM-S15 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0811 | PLT-S01 | CAR-S12 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0812 | PLT-S01 | CRD-S01 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0813 | PLT-S01 | CRD-S09 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0814 | PLT-S01 | EVT-S10 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0815 | PLT-S01 | EVT-S15 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0816 | PLT-S01 | IDN-S06 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0817 | PLT-S01 | IDN-S12 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0818 | PLT-S01 | IDN-S13 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0819 | PLT-S01 | IDN-S18 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0820 | PLT-S01 | IDN-S22 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0821 | PLT-S01 | JOB-S05 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0822 | PLT-S01 | LRN-S15 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0823 | PLT-S01 | LRN-S37 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0824 | PLT-S01 | MNT-S14 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0825 | PLT-S01 | ORG-S08 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0826 | PLT-S01 | ORG-S15 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0827 | PLT-S01 | ORG-S18 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0828 | PLT-S01 | ORG-S20 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0829 | PLT-S01 | ORG-S21 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0830 | PLT-S01 | PAY-S06 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0831 | PLT-S01 | PLT-S21 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0832 | PLT-S01 | PRO-S12 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0833 | PLT-S01 | REC-S02 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0834 | PLT-S01 | REC-S08 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0835 | PLT-S01 | REC-S16 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0836 | PLT-S01 | SOC-S01 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0837 | PLT-S01 | SOC-S05 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0838 | PLT-S01 | TRS-S02 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0839 | PLT-S01 | TRS-S10 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0840 | PLT-S01 | TRS-S14 | PLT | R0 | PLT-F01 | Signed-in person | EDGE-IDENTIFIED (entry-declared; reached through the PLT-S01 [any] notification rule); contract OPEN |
| NAV-GF-0841 | PLT-S03 | ASM-S11 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0842 | PLT-S03 | ASM-S20 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0843 | PLT-S03 | CAM-S15 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0844 | PLT-S03 | CAR-S01 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0845 | PLT-S03 | CRD-S09 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0846 | PLT-S03 | FRL-S01 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0847 | PLT-S03 | FRL-S19 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0848 | PLT-S03 | LRN-S05 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0849 | PLT-S03 | MNT-S14 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0850 | PLT-S03 | ORG-S18 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0851 | PLT-S03 | PRJ-S01 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0852 | PLT-S03 | PRO-S01 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0853 | PLT-S03 | PRO-S02 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0854 | PLT-S03 | SOC-S06 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0855 | PLT-S03 | VEN-S08 | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0856 | PLT-S04 | CAM-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0857 | PLT-S04 | COM-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0858 | PLT-S04 | EVT-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0859 | PLT-S04 | FRL-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0860 | PLT-S04 | JOB-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0861 | PLT-S04 | LRN-S01 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0862 | PLT-S04 | PRJ-S03 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0863 | PLT-S04 | SOC-S08 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0864 | PLT-S04 | SOC-S11 | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0865 | PLT-S10 | PLT-S11 | PLT | R2 | PLT-F07 | platform.ai.use; use case active | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0866 | PLT-S15 | LRN-S36 | PLT | R1, R4 | PLT-F10, PLT-F11 | Person; organization platform.connector.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0867 | PLT-S19 | LRN-S15 | PLT | R1 | PLT-F11 | Signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0868 | PLT-S19 | MNT-S06 | PLT | R1 | PLT-F11 | Signed-in person | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0869 | PLT-S24 | TRS-S01 | PLT | R1 | PLT-F13 | Public; editor platform.help.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0870 | PRJ-S01 | PRJ-S10 | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0871 | PRJ-S03 | PRJ-S02 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0872 | PRJ-S03 | SOC-S06 | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0873 | PRJ-S08 | PRJ-S12 | PRJ | R3 | PRJ-F05 | Owner and accepted members | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0874 | PRO-S01 | PRO-S03 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0875 | PRO-S01 | PRO-S04 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | DRAFT-CONTRACT, all §3 fields (§5.5) |
| NAV-GF-0876 | PRO-S01 | SKL-S01 | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0877 | PRO-S02 | MNT-S01 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0878 | PRO-S02 | ORG-S15 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0879 | PRO-S02 | PRJ-S01 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0880 | PRO-S02 | SKL-S01 | PRO | R1 | PRO-F02 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0881 | PRO-S10 | PRJ-S05 | PRO | R1 | PRO-F06 | Anyone, with the fields their audience allows | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0882 | PRO-S11 | PRO-S09 | PRO | R1 | PRO-F06 | Adult owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0883 | PRO-S12 | PRO-S08 | PRO | R1 | PRO-F07 | Adult owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0884 | REC-S01 | CAM-S27 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0885 | REC-S01 | FRL-S19 | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0886 | REC-S03 | REC-S06 | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0887 | REC-S03 | REC-S14 | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0888 | REC-S08 | PLT-S20 | REC | R1 | REC-F05 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0889 | REC-S09 | ASM-S19 | REC | R1 | REC-F05, REC-F06 | recruitment.interview.conduct, recruitment.scorecard.submit; assigned people | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0890 | REC-S12 | CAR-S10 | REC | R1 | REC-F07 | The candidate | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0891 | SKL-S03 | COM-S01 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0892 | SKL-S03 | SKL-S07 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0893 | SKL-S03 | SOC-S11 | SKL | R1 | SKL-F01 | Public | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0894 | SOC-S03 | PRO-S10 | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0895 | SOC-S05 | PLT-S09 | SOC | R3 | SOC-F03, SOC-F04, SOC-F05, SOC-F08 | Anyone in the audience; public posts without sign-in | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0896 | SOC-S12 | SOC-S07 | SOC | R3 | SOC-F09 | social.org_update.manage; publishing social.org_update.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0897 | SOC-S12 | SOC-S09 | SOC | R3 | SOC-F09 | social.org_update.manage; publishing social.org_update.publish | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0898 | TRS-S04 | FRL-S15 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0899 | TRS-S04 | JOB-S17 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0900 | TRS-S04 | TRS-S07 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0901 | TRS-S04 | TRS-S08 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0902 | TRS-S05 | MNT-S17 | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read; decision needs trust.case.decide; no conflict of interest | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0903 | TRS-S10 | TRS-S20 | TRS | R1 | TRS-F05 | Owner | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0904 | TRS-S11 | PAY-S16 | TRS | R1 | TRS-F05 | trust.ticket.read, trust.ticket.reply | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0905 | TRS-S16 | ASM-S23 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0906 | TRS-S16 | CAM-S28 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0907 | TRS-S16 | PLT-S12 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0908 | TRS-S16 | PLT-S23 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0909 | TRS-S16 | TRS-S17 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0910 | TRS-S16 | TRS-S18 | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0911 | TRS-S21 | PAY-S15 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0912 | TRS-S21 | PAY-S16 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0913 | TRS-S21 | PAY-S17 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0914 | TRS-S21 | PAY-S18 | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0915 | VEN-S01 | VEN-S06 | VEN | R5 | VEN-F01, VEN-F03 | founder; ventures.venture.create | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0916 | VEN-S06 | VEN-S05 | VEN | R5 | VEN-F02 | ventures.match.use, preference on | EDGE-IDENTIFIED (entry-declared; mirrored in source exit 2026-12-27); contract OPEN |
| NAV-GF-0917 | CAR-S03 | ASM-S13 | CAR | R2 | CAR-F02 | Owner | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0918 | COM-S03 | EVT-S02 | COM | R3 | COM-F01, COM-F02 | By type | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0919 | CRD-S02 | PRO-S02 | CRD | R1, R2, R4 | CRD-F01, CRD-F02, CRD-F07 | Holder | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0920 | EVT-S02 | ORG-S10 | EVT | R3 | EVT-F01, EVT-F02 | By audience | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0921 | JOB-S06 | ASM-S08 | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | DRAFT-CONTRACT, all §3 fields (§5.2) |
| NAV-GF-0922 | MNT-S07 | PAY-S04 | MNT | R3 | MNT-F03, MNT-F04, MNT-F07 | Parties; supervisor reads times | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0923 | PRJ-S08 | MSG-S02 | PRJ | R3 | PRJ-F05 | Owner and accepted members | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0924 | VEN-S06 | MSG-S02 | VEN | R5 | VEN-F02 | ventures.match.use, preference on | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0925 | IDN-S23 | ORG-S02 | IDN | R4 | IDN-F10 | Person sent back by an identity system | DRAFT-CONTRACT, all §3 fields (§5.1) |
| NAV-GF-0926 | ORG-S07 | JOB-S16 | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT… | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |
| NAV-GF-0927 | PLT-S19 | PLT-S15 | PLT | R1 | PLT-F11 | Signed-in person | EDGE-IDENTIFIED (exit, 2026-12-27); contract OPEN |

## 5. Critical-path transition contracts

The 90 contracts below carry every §3 field and are joined to canonical requirement, acceptance, test and rule IDs where the sources have them: §5.1 sign-in and payment (24), §5.2 assessment, hiring and support (23), §5.3 learning and organizations (11), §5.4 privacy requests (14), §5.5 profile (18), all written on 27 December 2026. They replace the 26 shorter contracts of 26 December 2026, which lacked those IDs. A field the sources do not settle says OPEN. Every other edge in §4 (837) is still `EDGE-IDENTIFIED`.

### 5.1 Sign-in and payment path contracts

These 24 transitions carry every field of §3. Each field is taken from the owning feature specification, business rules and screen specification, and names the requirement (`.R`), acceptance criterion (`.A`) and test (`.T`) IDs that already exist there. A field that the sources do not settle says OPEN. **Status of every contract below: DRAFT CONTRACT — all §3 fields written and joined to canonical IDs; not validated, because no test has run and no permission review has been done.**

Shared facts for the sign-in contracts: answers never reveal whether an account exists (IDN-B07); codes have 6 digits, live 10 minutes and allow 5 wrong tries (IDN-B05); sessions use a secure, HTTP-only, same-site cookie with a new ID after each sign-in and step-up (IDN-F02.R4); a return address is followed only when it is a platform path (IDN-F02.R9). Shared facts for the payment contracts: amounts are computed on the server (PAY-F02.R1); access is granted only on the partner's signed confirmation, never on the browser's return (PAY-B04); a price is held for 30 minutes (PAY-B05); people under 18 never reach checkout (PAY-B16).

#### NAV-GF-0096 — IDN-S01 Join → IDN-S02 Confirm contact

| Field | Contract |
|---|---|
| Trigger and action | "Continue" on IDN-S01 after the contact step; IDN-P01, IDN-P02 |
| Actor and context | Visitor, no session; invitation context when opened from ORG-S04 or IDN-S17 |
| Permission and preconditions | None. Registration is switched on for the stated country and age (IDN-F01 main flow step 2); birth date and country were asked first (IDN-F01.R1) |
| Data | Birth date, country, name, contact; terms version and language shown (IDN-F01.R8). An account is created in state `pending` only (IDN-F01.R4) |
| Validation and rules | Real past birth date within 120 years, name 1–120, well-formed contact, terms accepted (IDN-F01 validation); IDN-B01–B07, IDN-B16, IDN-B17 |
| System behaviour | Synchronous create of the pending registration; the code is sent asynchronously through INT-40. Two tabs finishing the same registration end in one account (IDN-F01.A5) |
| Success | IDN-S02 shows "We sent a message to a…@example.com" in every case |
| Failure and recovery | Age refused: "You can't create an account right now." and no birth date, country or contact is stored (IDN-F01.R2); same browser blocked 24 hours (IDN-F01.R3). Country closed: "TalentSphere is not open in your country yet." Contact already used: same IDN-S02, and the message offers sign-in instead of a code (IDN-F01.R5). Delivery failed: offer the other contact type |
| Back, deep link, session | "Change address" on IDN-S02 returns here with answers kept. A pending account is removed after 7 days (IDN-F01.R7) |
| Requirements and tests | IDN-F01.R1–R5, R7–R9; IDN-F01.A2/T2, A3/T3, A4/T4, A5/T5, A7/T7 |

#### NAV-GF-0097 — IDN-S01 Join → IDN-S03 Sign in

| Field | Contract |
|---|---|
| Trigger and action | "I already have an account" on IDN-S01, or the sign-in offer in the message sent to a used contact |
| Actor and context | Visitor who may already have an account |
| Permission and preconditions | None |
| Data | The typed contact may be carried to IDN-S03 in this browser only; nothing is stored |
| Validation and rules | IDN-B07: the move itself must not depend on whether the contact exists |
| System behaviour | Navigation only; no record changes |
| Success | IDN-S03 with the contact prefilled and the `next` address kept |
| Failure and recovery | Not applicable; a network failure leaves the person on IDN-S01 with input kept |
| Back, deep link, session | Back returns to IDN-S01 with answers kept |
| Requirements and tests | IDN-F01.U3; IDN-F01.A4/T4 (the sign-in offer for a used contact) |

#### NAV-GF-0098 — IDN-S02 Confirm contact → PRO-S01 Welcome

| Field | Contract |
|---|---|
| Trigger and action | Correct code entered, then a passkey or password created or skipped after a provider; IDN-P03, IDN-P06 |
| Actor and context | Visitor with an open registration in this browser |
| Permission and preconditions | Registration still `pending`; code not expired and not used up |
| Data | Proved contact; passkey or password hash; account moves to `active`; an empty private profile is requested from PRO (IDN-F01 result); IDN-V01 published once |
| Validation and rules | IDN-B05 for codes; password 12–128 characters and not on the leaked list (IDN-B06, IDN-F01.R6) |
| System behaviour | One transaction moves the account to `active` and opens the session; IDN-V01 is published once (IDN-F01.A1) |
| Success | PRO-S01, then the page that brought the person (IDN-F01 main flow step 7) |
| Failure and recovery | Wrong code: "That code is not right. You have 3 tries left."; after 5 wrong tries the right code is refused and a new one is needed (IDN-F01.A6). Code used up: "Ask for a new code" with IDN-P04, resend after 60 seconds |
| Back, deep link, session | A refresh of IDN-S02 keeps the open registration. A teen is routed to IDN-S19 instead (NAV-GF-0099) |
| Requirements and tests | IDN-F01.R4, R6; IDN-F01.A1/T1, A5/T5, A6/T6 |

#### NAV-GF-0099 — IDN-S02 Confirm contact → IDN-S19 Waiting for guardian

| Field | Contract |
|---|---|
| Trigger and action | Contact proved by a person aged 13 to 17 where teen accounts are switched on |
| Actor and context | Teen applicant |
| Permission and preconditions | Teen accounts on for that country; age 13–17 |
| Data | Account state `awaiting_guardian`; guardian contact entered on IDN-S19 and sent with IDN-P62; IDN-P61 shows the links and what a guardian will see |
| Validation and rules | IDN-F09; IDN-B02, IDN-B04, IDN-B34–B39 |
| System behaviour | The account opens only after a guardian consents (IDN-F09 main flow); the invitation is sent through INT-40 |
| Success | IDN-S19: "We wrote to m…@example.com. Your guardian hasn't finished yet." |
| Failure and recovery | No consent within 14 days: the account and its data are removed (IDN-F09 alternative flows). The teen can resend or name another guardian (IDN-P62) |
| Back, deep link, session | Signing in again lands on IDN-S19 while waiting |
| Requirements and tests | IDN-F09.A1/T1, A6/T6 |

#### NAV-GF-0100 — IDN-S03 Sign in → IDN-S04 Second step

| Field | Contract |
|---|---|
| Trigger and action | First method proved by a password or code when two-step sign-in is on; IDN-P05 |
| Actor and context | Account owner |
| Permission and preconditions | Account not `erasing` or `erased` (IDN-F02 preconditions); two-step on, and the first method was not a passkey with user verification |
| Data | A short-lived half-signed-in state; no session yet |
| Validation and rules | IDN-B08, IDN-B10; failed proofs limited to 5 per account in 15 minutes and 10 per address in a minute without ending sessions or blocking passkeys (IDN-F02.R3) |
| System behaviour | Synchronous |
| Success | IDN-S04, then a session with a new ID and [return] the wanted page (IDN-F02.R4, R9) |
| Failure and recovery | "Those details don't match. Try again or recover your account." Too many tries: "Wait 15 minutes, use a passkey, or recover your account." |
| Back, deep link, session | Back returns to IDN-S03 without a session. "Remember this device" skips the second factor for 30 days, never the step-up |
| Requirements and tests | IDN-F02.R2–R5, R9; IDN-F02.A1/T1, A2/T2, A5/T5 |

#### NAV-GF-0101 — IDN-S03 Sign in → IDN-S05 Recover account

| Field | Contract |
|---|---|
| Trigger and action | "I can't sign in" on IDN-S03, or a `locked` account (IDN-F02 alternative flows); IDN-P27 |
| Actor and context | Person who cannot sign in, not signed in |
| Permission and preconditions | None to start (IDN-F04 permissions) |
| Data | Contact entered on IDN-S05; one open request per account |
| Validation and rules | IDN-B07, IDN-B12, IDN-B13, IDN-B14; same answer for known and unknown contacts (IDN-F04.R1) |
| System behaviour | A code is sent asynchronously only if an account matches; every proved contact is told when recovery starts |
| Success | IDN-S05 asks for a second proof, or shows the wait end time |
| Failure and recovery | One proof: wait 72 hours, or 7 days for an `org_owner` or a person with a payout account (IDN-F04.R3). No proof: "We can't return this account without proof. Our support team can't either." Cancelled by the owner: "This recovery was stopped by the account's owner." |
| Back, deep link, session | The person can close the page; IDN-S05 at `/recover/{recoveryId}` resumes. Cancel links in every notice open `/recover/cancel` |
| Requirements and tests | IDN-F04.R1–R8; IDN-F04.A1/T1–A6/T6 |

#### NAV-GF-0102 — IDN-S03 Sign in → IDN-S23 Organization sign-in

| Field | Contract |
|---|---|
| Trigger and action | A work email of an organization with enterprise sign-in is entered, or "Sign in with my organization"; IDN-P76 |
| Actor and context | Employee or student of that organization |
| Permission and preconditions | The organization is verified, has proved the domain and has an active connection (INT-48) |
| Data | Contact domain; then the identity provider's assertion: issuer, subject, email, name, groups (INT-48 data contract) |
| Validation and rules | IDN-F10; IDN-B11, IDN-B21, IDN-B22, IDN-B40–B43. An address in a domain the organization has not proved is refused (IDN-F10.A4) |
| System behaviour | Redirect to the outside provider and back (integration specification §7.2); a replayed assertion is refused and logged (IDN-F10.A3) |
| Success | ORG-S02 in the organization context (NAV-GF-0925) |
| Failure and recovery | "Your organization's sign-in didn't work. Contact your administrator and give this reference: 7F3K." The personal methods stay offered on IDN-S03 |
| Back, deep link, session | Back to IDN-S03. Entering an organization context needs a proof no older than 12 hours by default (IDN-B08) |
| Requirements and tests | IDN-F10.A1/T1, A3/T3, A4/T4; INT-48.T2 |

#### NAV-GF-0103 — IDN-S03 Sign in → IDN-S24 Account status

| Field | Contract |
|---|---|
| Trigger and action | Successful proof for an account that is `deletion_scheduled`, `restricted` or otherwise not `active` |
| Actor and context | Account owner |
| Permission and preconditions | Proof succeeded; account state not `active` |
| Data | State, date, reason and what still works |
| Validation and rules | IDN-F02 alternative flows; TRS-F03 for restrictions |
| System behaviour | Session opens with only the actions the state allows |
| Success | IDN-S24, for example "Your account will be deleted on 24 January, 14:00. Nobody can see it now." with "Keep my account" |
| Failure and recovery | `deletion_scheduled`: only keep, export download and sign-out work (IDN-F02.A6). `restricted`: sign-in works with the reason shown. `locked`: the person is sent to IDN-S05 (NAV-GF-0125) |
| Back, deep link, session | A deep link to another page during these states returns to IDN-S24 |
| Requirements and tests | IDN-F02.A6/T6 |

#### NAV-GF-0538 — IDN-S04 Second step → IDN-S03 Sign in

| Field | Contract |
|---|---|
| Trigger and action | "Back" or "Use another way" on IDN-S04, or the half-signed-in state expires |
| Actor and context | Account owner without a full session |
| Permission and preconditions | None |
| Data | The half-signed-in state is discarded |
| Validation and rules | IDN-F02.R3 limits still count |
| System behaviour | Navigation; no session is opened |
| Success | IDN-S03 with the contact kept and the full method list |
| Failure and recovery | Not applicable |
| Back, deep link, session | The `next` address is kept |
| Requirements and tests | IDN-F02.R2; OPEN: no acceptance criterion covers leaving the second step |

#### NAV-GF-0751 — IDN-S03 Sign in → PLT-S03 Home

| Field | Contract |
|---|---|
| Trigger and action | Proof completed with no `next` address |
| Actor and context | Account owner; the last used context if its session rule is met, otherwise personal (IDN-F02 main flow step 5) |
| Permission and preconditions | Account `active` |
| Data | New session; sign-in recorded; alert when the device is new (IDN-F02 result) |
| Validation and rules | IDN-B08; IDN-F05.R5 remembers the last context per device |
| System behaviour | Synchronous session creation; the new-device notice goes through INT-40 within 2 minutes (IDN-F03.R4) |
| Success | PLT-S03 for the chosen context |
| Failure and recovery | Organization session rule not met: the personal context opens and the organization asks for a new proof (IDN-F02.A4) |
| Back, deep link, session | With a `next` address that is a platform path, that page opens instead (IDN-F02.R9) |
| Requirements and tests | IDN-F02.R4, R5, R9; IDN-F02.A4/T4, A5/T5 |

#### NAV-GF-0104 — IDN-S05 Recover account → IDN-S06 Security settings

| Field | Contract |
|---|---|
| Trigger and action | Recovery completed with two proofs, or after the wait, and a new passkey or password set; IDN-P29 |
| Actor and context | Recovered owner |
| Permission and preconditions | Request `ready`; not cancelled |
| Data | New method; all sessions and the old password end; factors marked lost are removed (IDN-F04.R5) |
| Validation and rules | IDN-B12, IDN-B14 |
| System behaviour | All proved contacts are told; the 72-hour hold starts |
| Success | IDN-S06 lists what to check next |
| Failure and recovery | Actions in IDN-B14 (payout, export, delete, contact change, granting roles) are refused for 72 hours with the end time (IDN-F04.R6, A4) |
| Back, deep link, session | Old sessions fail on their next request |
| Requirements and tests | IDN-F04.R5, R6; IDN-F04.A1/T1, A4/T4 |

#### NAV-GF-0125 — IDN-S24 Account status → IDN-S05 Recover account

| Field | Contract |
|---|---|
| Trigger and action | The main action on IDN-S24 when the account is `locked` |
| Actor and context | Person whose account is locked, for example after "This wasn't me" (IDN-F03.R5) |
| Permission and preconditions | Account `locked` |
| Data | None until recovery starts |
| Validation and rules | IDN-F04 |
| System behaviour | Navigation |
| Success | IDN-S05 |
| Failure and recovery | As NAV-GF-0101 |
| Back, deep link, session | Back to IDN-S24 |
| Requirements and tests | IDN-F03.A3/T3 |

#### NAV-GF-0925 — IDN-S23 Organization sign-in → ORG-S02 Set-up and overview

| Field | Contract |
|---|---|
| Trigger and action | The organization's provider returns a valid assertion; IDN-P77 or IDN-P78 |
| Actor and context | Employee or student; new user created by SCIM, or an existing personal account linked after its owner proves it (IDN-F10 alternative flows) |
| Permission and preconditions | Active membership from SCIM or mapping; a user without a mapped group gets `member` only (INT-48 expected behaviour 1) |
| Data | Membership with mapped roles; a personal account is never taken over (INT-48 consent) |
| Validation and rules | IDN-F10; IDN-B40–B43; `org_owner` cannot come from a group |
| System behaviour | SCIM create is idempotent by `externalId` (IDN-F10.A5) |
| Success | ORG-S02 in that organization's context only (IDN-F10.A1) |
| Failure and recovery | Deactivated member: the organization answers 404 within 60 seconds and personal records still open (IDN-F10.A2) |
| Back, deep link, session | No personal sign-in yet: the person is reminded to add one in IDN-S06, without the employer being told |
| Requirements and tests | IDN-F10.A1/T1, A2/T2, A5/T5; INT-48.T1 |

#### NAV-GF-0257 — PAY-S01 Plans → PAY-S02 Checkout

| Field | Contract |
|---|---|
| Trigger and action | "Choose plan" on PAY-S01; PAY-P22 starts a trial or a paid plan, and a paid plan opens the priced order of PAY-P08 |
| Actor and context | Adult individual, or `org_owner` or `billing_manager` for an organization plan |
| Permission and preconditions | `payments.subscription.manage`; plan on sale in the country; adult account (PAY-B16) |
| Data | Order for plan, period and quantity; price held for 30 minutes |
| Validation and rules | PAY-F04; PAY-B02, PAY-B05, PAY-B09–B16; one subscription per plan family and holder |
| System behaviour | Order created synchronously |
| Success | PAY-S02 showing price, discount, each tax, total, renewal date and refund rule before the pay button (PAY-F02.R2) |
| Failure and recovery | Not on sale: "Plans are not on sale in your country yet. Everything free works." Under 18: free features only |
| Back, deep link, session | Signed-out person is asked to sign in and returns to the same plan (information architecture §2.2) |
| Requirements and tests | PAY-F02.R2; PAY-F04.A5/T5 for trials |

#### NAV-GF-0264 — PAY-S06 My plan → PAY-S02 Checkout

| Field | Contract |
|---|---|
| Trigger and action | "Change plan" or "Pay now" on PAY-S06; PAY-P23 previews the change and PAY-P24 makes it |
| Actor and context | Subscriber |
| Permission and preconditions | `payments.subscription.manage`; an existing subscription |
| Data | Proration preview: credit for unused days and charge for remaining days (PAY-F04.R3) |
| Validation and rules | PAY-B09–B16; quantity at least the seats in use |
| System behaviour | Upgrade starts at once; downgrade takes effect at period end |
| Success | PAY-S02 with the proration lines |
| Failure and recovery | Two people change an organization plan at once: the second gets 412 (PAY-F04 edge cases). Failed renewal: retries on days 1, 3, 7 and 14 with access kept (PAY-F04.R8) |
| Back, deep link, session | Back to PAY-S06 without change |
| Requirements and tests | PAY-F04.R3, R8; PAY-F04.A1/T1 |

#### NAV-GF-0806 — PAY-S02 Checkout → PAY-S09 Billing and tax details

| Field | Contract |
|---|---|
| Trigger and action | "Add billing details" when the law asks for name, address or a tax number; PAY-P30 |
| Actor and context | Buyer |
| Permission and preconditions | Open order |
| Data | Billing name, address, tax number |
| Validation and rules | Tax number checked by format (PAY-F02 validation) |
| System behaviour | Saved for documents from now on; issued documents never change |
| Success | [return] PAY-S02 with the same order and held price (NAV-GF-0611) |
| Failure and recovery | Price hold ends meanwhile: "This price was held for 30 minutes. See the current price." |
| Back, deep link, session | Back returns to PAY-S02 |
| Requirements and tests | OPEN: no acceptance criterion covers the billing-details detour |

#### NAV-GF-0611 — PAY-S09 Billing and tax details → PAY-S02 Checkout

| Field | Contract |
|---|---|
| Trigger and action | Save on PAY-S09 when it was opened from checkout |
| Actor and context | Buyer |
| Permission and preconditions | Open order |
| Data | Billing details applied to the order |
| Validation and rules | PAY-B03: the order line copies tax treatment at the moment of sale |
| System behaviour | The tax on the order is recalculated on the server |
| Success | PAY-S02 with the updated total |
| Failure and recovery | Format error stays on PAY-S09 with the field named |
| Back, deep link, session | Same order reopened in two tabs (PAY-F02 edge cases) |
| Requirements and tests | PAY-F02.R1 |

#### NAV-GF-0259 — PAY-S02 Checkout → PAY-S03 Payment result

| Field | Contract |
|---|---|
| Trigger and action | Pay in the partner's hosted form, then the partner returns the browser; PAY-P09, PAY-P10 |
| Actor and context | Adult buyer; the payment partner (INT-49) |
| Permission and preconditions | `payments.order.create`; order not expired; at most one `processing` attempt (PAY-F02.R3) |
| Data | Order ID, amount, currency, split and return address go to the partner; card data never reaches TalentSphere (PAY-F02.R7) |
| Validation and rules | PAY-B02–B05, PAY-B16, PAY-B33; an amount sent by the client is refused (PAY-F02.A6) |
| System behaviour | Asynchronous: the partner's signed message marks the attempt `succeeded` and the order `paid`, posts the ledger and grants access in one transaction (PAY-F02.R4). Without an answer the partner is asked after 1, 5, 15 and 60 minutes, then daily for 5 days (PAY-F02.R5) |
| Success | PAY-S03: "Paid. Your course is open." |
| Failure and recovery | Refused: "Your bank did not approve this payment. You have not been charged. Try again or choose another method." Partner down: "Payments are not available now. You have not been charged" (INT-49). No answer: "We are checking your payment with your bank. Don't pay again." Paid twice: the second payment is refunded within 1 hour (PAY-F02.R6, A5) |
| Back, deep link, session | Browser closed after paying: access still arrives. The return page reads state from the server, never from the browser (PAY-F02.A2) |
| Requirements and tests | PAY-F02.R1–R8; PAY-F02.A1/T1–A7/T7; INT-49.T1–T4 |

#### NAV-GF-0608 — PAY-S03 Payment result → LRN-S05 My learning

| Field | Contract |
|---|---|
| Trigger and action | "Open your course" on PAY-S03 after a paid course order |
| Actor and context | Learner |
| Permission and preconditions | Order `paid`; enrolment created by INT-28 |
| Data | Enrolment exists once (PAY-F02.A1) |
| Validation and rules | PAY-B04 |
| System behaviour | Navigation; access already exists |
| Success | LRN-S05 with the course |
| Failure and recovery | Order still `checking`: the button is not offered until the partner confirms |
| Back, deep link, session | Same link arrives by email with the receipt |
| Requirements and tests | PAY-F02.A1/T1 |

#### NAV-GF-0610 — PAY-S03 Payment result → PAY-S06 My plan

| Field | Contract |
|---|---|
| Trigger and action | "See your plan" on PAY-S03 after a plan order |
| Actor and context | Subscriber |
| Permission and preconditions | Order `paid`; subscription created and PAY-V03 published |
| Data | New limits effective in all domains within 60 seconds (PAY-F04.R9) |
| Validation and rules | PAY-F04 |
| System behaviour | Navigation |
| Success | PAY-S06 with meters for each limit |
| Failure and recovery | As NAV-GF-0259 while the order is not confirmed |
| Back, deep link, session | — |
| Requirements and tests | PAY-F04.R9 |

#### NAV-GF-0260 — PAY-S03 Payment result → PAY-S04 Orders and documents

| Field | Contract |
|---|---|
| Trigger and action | "See the order" on PAY-S03 |
| Actor and context | Buyer |
| Permission and preconditions | Own order |
| Data | Order lines, payment state, receipt and documents |
| Validation and rules | PAY-B28 for document numbering |
| System behaviour | Navigation |
| Success | PAY-S04 at `/orders/{orderId}` |
| Failure and recovery | Not applicable |
| Back, deep link, session | The receipt email links to the same page |
| Requirements and tests | PAY-F02.U3 |

#### NAV-GF-0261 — PAY-S04 Orders and documents → PAY-S05 Ask for a refund

| Field | Contract |
|---|---|
| Trigger and action | "Ask for a refund" on an order line; PAY-P53 |
| Actor and context | Buyer; for organizations `payments.refund.request` |
| Permission and preconditions | A paid order line with no open refund request (PAY-B24) |
| Data | Rule, use so far and amount, shown before sending (PAY-F08.R1) |
| Validation and rules | PAY-B23–B27, PAY-B34; explanation 10–1,000 characters when the rule is not met |
| System behaviour | Rule met: approved without a person and sent to the partner within 1 hour (PAY-F08.R2). Rule not met: staff decide within 3 working days |
| Success | "INR 944.00 is on its way. Banks usually need several days." |
| Failure and recovery | Open bank dispute: "Your bank is already looking at this payment, so we cannot refund it here." (PAY-B27, PAY-F08.A4). Two requests at once: one is taken (PAY-F08.A3) |
| Back, deep link, session | Back to PAY-S04 without a request |
| Requirements and tests | PAY-F08.R1–R5; PAY-F08.A1/T1, A3/T3, A4/T4 |

#### NAV-GF-0262 — PAY-S05 Ask for a refund → PAY-S04 Orders and documents

| Field | Contract |
|---|---|
| Trigger and action | After sending, or "Cancel" |
| Actor and context | Buyer |
| Permission and preconditions | Own order |
| Data | Refund state on the line |
| Validation and rules | PAY-F08.R5: access ends when the partner accepts the refund, not on request |
| System behaviour | Navigation; refund progress is updated asynchronously |
| Success | PAY-S04 shows each step and the expected bank time |
| Failure and recovery | Bank refuses the refund: finance asks for another account in the buyer's name (PAY-B23) |
| Back, deep link, session | — |
| Requirements and tests | PAY-F08.R5; PAY-F08.A1/T1 |

#### NAV-GF-0273 — PAY-S12 Codes → PAY-S02 Checkout

| Field | Contract |
|---|---|
| Trigger and action | A sponsor funds grant places at `o/billing/grants` (PAY-P19 `POST X/grants` with a budget or 1 to 100,000 places), which opens checkout for the grant |
| Actor and context | Sponsor organization member with `payments.discount.manage` |
| Permission and preconditions | `payments.discount.manage`; paid or approved funding for the grant (PAY-F03 preconditions). For an order on account: verified organization, complete billing details and approved terms, with `payments.billing.manage` and step-up (PAY-F05) |
| Data | Grant order with the number of funded places |
| Validation and rules | PAY-B06, PAY-B07, PAY-B08, PAY-B34; PAY-B02. For an order on account also PAY-B12, PAY-B35, PAY-B36. A refund of an order with a grant returns the sponsor's part to the grant (PAY-F08 edge cases) |
| System behaviour | As NAV-GF-0259 once the order exists. The funder is recorded on each order line that uses the grant (PAY-F03.R4); a grant stops when its balance is used, and the sponsor is told at 80% and 100% (PAY-F03.R6) |
| Success | PAY-S02 for the grant order, then PAY-S03 |
| Failure and recovery | As NAV-GF-0259. On account: "This order is above your open credit of {amount}. Pay now or ask for a higher limit." (PAY-F05.R4) |
| Back, deep link, session | Back to PAY-S12 |
| Requirements and tests | PAY-F03.R4, R6; PAY-F05.R4; PAY-F05.A2/T2, A4/T4. OPEN: no acceptance criterion covers the sponsor's grant checkout itself |

### 5.2 Assessment, hiring and support path contracts

These 23 transitions carry every field of §3, in the same form as §5.1. Each field is taken from the owning feature specification, its API operations and the screen specification, and names the requirement (`.R`), acceptance (`.A`) and test (`.T`) IDs that exist there. A field the sources do not settle says OPEN. **Status of every contract below: DRAFT CONTRACT — all §3 fields written and joined to canonical IDs; not validated, because no test has run and no permission review has been done.**

Shared facts for the assessment contracts: the server sets the deadline (ASM-F06.R1); answer keys and hidden tests never reach the browser (ASM-F06.R9); adjustments leave no trace that organizers, graders or employers can read (ASM-F06.R7). Shared facts for the hiring contracts: the employer receives a snapshot, never the live profile (JOB-F05 permissions); the candidate sees only the wording of the candidate status table (JOB-F06.R1); fit and scorecards never produce a total, percentage or rank (JOB-F03.R4, REC-F06.R2). Shared facts for the support contracts: an agent sees account data only through an active grant for that person, area and ticket (TRS-F05.R2), and no function opens a session as another person (TRS-F05.R5).

#### NAV-GF-0010 — ASM-S08 Test lobby → ASM-S09 Test

| Field | Contract |
|---|---|
| Trigger and action | "Start" in the lobby after accepting the conditions; ASM-P28 `action=accept`, then ASM-P29 starts the clock |
| Actor and context | The assigned test taker: learner, candidate, student or contest participant |
| Permission and preconditions | `assessment.attempt.take` on the own assignment; assignment open; conditions accepted; identity check passed for controlled mode (ASM-F06 preconditions) |
| Data | Conditions version, client capability report; the server creates the attempt and its deadline. Answer keys and hidden tests are never sent (ASM-F06.R9) |
| Validation and rules | ASM-B09–B13, ASM-B16, ASM-B19, ASM-B22, ASM-B27. The lobby lists the conditions of ASM-B13 and checks browser, connection and, if needed, microphone |
| System behaviour | Synchronous start; deadline = start + duration + approved adjustment + credited incident time (ASM-F06.R1) |
| Success | ASM-S09 with the first section and the remaining time |
| Failure and recovery | Not open yet: date in the person's own zone and "Add to calendar". Closed: who to contact. Browser lacks a function: the lobby says so before the clock starts (ASM-F06 edge cases). Declining a hiring test: the employer sees "Declined" without a reason |
| Back, deep link, session | OPEN: back behaviour before the start is not specified. A second device opening the attempt asks "This test is open on another device. Continue here?" (ASM-F06.R4) |
| Requirements and tests | ASM-F06.R1, R4, R9; ASM-F06.A1/T1 |

#### NAV-GF-0011 — ASM-S08 Test lobby → ASM-S22 Adjustments

| Field | Contract |
|---|---|
| Trigger and action | "Ask for adjustments" in the lobby; ASM-P49 |
| Actor and context | The assigned test taker |
| Permission and preconditions | Own assignment, before the clock starts. Decisions: `assessment.adjustment.manage`; for hiring tests only platform staff decide, so the employer never learns of the request (ASM-F06 permissions) |
| Data | Needs and optional request text; kept out of every recruitment response (REC-F04.R5) |
| Validation and rules | ASM-B22 (OPEN: limits of the request text not stated on this screen) |
| System behaviour | Extra time of 25% or 50% is given at once (ASM-S22 empty state); other needs wait for a decision (ASM-P51, ASM-P52) |
| Success | [return] ASM-S08 with the approved adjustment counted in the stated duration |
| Failure and recovery | OPEN: the message when a request is refused or not decided before the window closes |
| Back, deep link, session | [return] the screen that opened it (ASM-S22 path) |
| Requirements and tests | ASM-F06.R7; ASM-F06.A5/T5; REC-F04.A3/T3 |

#### NAV-GF-0013 — ASM-S09 Test → ASM-S10 Result

| Field | Contract |
|---|---|
| Trigger and action | "Submit" after the summary, or the deadline passes; ASM-P33 |
| Actor and context | Test taker; the system when time ends |
| Permission and preconditions | Own live attempt, one live session |
| Data | Saved answers with sequence numbers; optional AI-use statement; receipt with time and number of answers |
| Validation and rules | Answer shape and size per type; an older sequence number is ignored (ASM-F06 validation); ASM-B16 for release |
| System behaviour | One submission per attempt however often it is sent (ASM-F06.R8); saves are accepted until 30 seconds after the deadline, then the last saved answers are submitted within 60 seconds (ASM-F06.R3); ASM-V01 starts grading (ASM-F07) |
| Success | Receipt, then ASM-S10 when the result is released, or its waiting state: "Example Ltd will release this by 12 March at the latest." |
| Failure and recovery | Not saved: "Not saved yet. We keep trying; you can go on". Time over: "Time is over. Your last saved answers were submitted at 10:45". Late save: refused with `attempt_closed` (ASM-F06.A3). Platform incident: the lost time is added and shown. Integrity review open: "Result on hold" with the reason and ASM-S15 (ASM-F07.A5) |
| Back, deep link, session | Connection lost: work continues on loaded questions for up to 5 minutes (ASM-F06.R5); device lost: continue elsewhere and the earlier screen becomes read-only (ASM-F06.R4) |
| Requirements and tests | ASM-F06.R2–R5, R8; ASM-F06.A2/T2, A3/T3, A4/T4; ASM-F07.A5/T5 |

#### NAV-GF-0721 — ASM-S09 Test → ASM-S04 Coding workspace

| Field | Contract |
|---|---|
| Trigger and action | Opening a coding question inside the test; run ASM-P10–P12, save ASM-P15, submit ASM-P16 |
| Actor and context | Test taker inside a live attempt |
| Permission and preconditions | `assessment.attempt.take` during the person's own live attempt (ASM-F02 permissions); the item is a code or SQL question |
| Data | Code and run results; the draft is saved within 5 seconds of a change and restored on any device (ASM-F02.R2); hidden tests are never sent (ASM-F06.R9) |
| Validation and rules | ASM-B05–B08, ASM-B22; size limits of the execution contract and the question's allowed languages; runtime name, exact version and limits are shown (ASM-F02.R4); completion is off in tests unless the author allows it (ASM-F02.R1) |
| System behaviour | Each job runs in a new sandbox with no network route, credentials or personal data, destroyed within 10 seconds (ASM-F03.R2, R3); expected output is compared outside the sandbox (ASM-F03.R4); running tests come first in the queue (ASM-F03.R7); runs are limited to 10 a minute (ASM-F02.R6). The attempt clock keeps running |
| Success | The workspace embedded in ASM-S09; [return] ASM-S09 |
| Failure and recovery | Waiting: "Your code is in the queue." Platform fault: "We could not run this. Your code is saved and this run does not count"; it is marked `platform_error`, retried twice and never scored as wrong (ASM-F03.R5). Too many runs: "You can run code again in 20 seconds" and the draft is kept (ASM-F02.A4). Memory: "Your program used more than 256 MB". Offline: Run disabled |
| Back, deep link, session | Same session rule as ASM-S09. The person can leave the editor with a documented key and focus is never trapped (ASM-F02.R5) |
| Requirements and tests | ASM-F02.R1, R2, R4–R6; ASM-F02.A1/T1, A2/T2, A3/T3, A4/T4; ASM-F03.R2–R5, R7; ASM-F03.A1/T1, A4/T4, A7/T7; ASM-F06.R9 |

#### NAV-GF-0015 — ASM-S10 Result → SKL-S02 Skill and its evidence

| Field | Contract |
|---|---|
| Trigger and action | "See this skill" on a passed result; SKL-P10, SKL-P11 read the skill |
| Actor and context | The person whose result it is |
| Permission and preconditions | Evaluation final and released; no open integrity review (ASM-F07.R5) |
| Data | ASM-V02 has created or updated evidence in SKL; for a hiring result, keeping it as evidence is the person's choice (ASM-P65) |
| Validation and rules | ASM-B16 |
| System behaviour | Navigation; evidence already exists. A newer evaluation stays current even if events arrive out of order (ASM-F07.A6) |
| Success | SKL-S02 with the attempt listed as proof |
| Failure and recovery | Upheld integrity case: ASM-V03 revokes the evidence and badge (ASM-F09.A2); the skill page no longer lists it |
| Back, deep link, session | Back to ASM-S10 |
| Requirements and tests | ASM-F07.R5, R6; ASM-F07.A6/T6; ASM-F09.A2/T2 |

#### NAV-GF-0014 — ASM-S10 Result → CRD-S02 Credential

| Field | Contract |
|---|---|
| Trigger and action | "See your credential" when the result created one |
| Actor and context | Holder |
| Permission and preconditions | Holder only; a passed, released evaluation for an exam whose published template grants a credential; the issuing organization is verified and not restricted at signing (CRD-F02.R1) |
| Data | A credential issued from ASM-V02 with the template's criteria and conditions printed on it (CRD-F02.R2), signed with the issuer's own key (CRD-F02.R3) |
| Validation and rules | CRD-B02, CRD-B03, CRD-B04, CRD-B07, CRD-B21, SKL-B08; the holder confirms the printed name before the first credential is issued (CRD-F02.R5) |
| System behaviour | Navigation. At most one active credential per holder, template and source, however often ASM-V02 arrives (CRD-F02.R4). The credential stays private until the holder acts (CRD-F01.R1) |
| Success | CRD-S02 |
| Failure and recovery | Issuer restricted between the result and signing: nothing is issued and the holder sees who must act (CRD-F02 edge cases). A regrade that crosses the pass mark upwards creates evidence and credentials, and the earlier result stays in the history (ASM-F07 edge cases). Revoked: reason, date and "Contest this" |
| Back, deep link, session | Back to ASM-S10 |
| Requirements and tests | CRD-F02.R1–R5; CRD-F02.A1/T1, A2/T2; CRD-F01.R1; CRD-F01.A1/T1 |

#### NAV-GF-0722 — ASM-S10 Result → ASM-S15 Your explanation

| Field | Contract |
|---|---|
| Trigger and action | The link on a held result, or the notice of a review; ASM-P48 reads the case, ASM-P46 and ASM-P47 answer it |
| Actor and context | The person whose attempt is under review |
| Permission and preconditions | An integrity review open on the own attempt; `assessment.appeal.create` for an appeal |
| Data | The points noticed in plain words; explanation up to 3,000 characters and 5 files (ASM-F09 validation) |
| Validation and rules | ASM-B19, ASM-B20, ASM-B21, ASM-B25 |
| System behaviour | The person is told within 1 working day what was noticed and by when (ASM-F09.R3); 7 days to explain, decision within 10 working days after (ASM-F09.R4) |
| Success | Opening text: "We noticed something we would like to understand. This is not a finding against you." Cleared: the result is released (ASM-F09.A5) |
| Failure and recovery | No explanation in 7 days: the reviewer decides on what exists, and silence is not an admission. Upheld: one appeal within 14 days to a different reviewer (ASM-F09.R7, A3) |
| Back, deep link, session | [return] ASM-S10. Can also be answered through the help desk by voice |
| Requirements and tests | ASM-F09.R2–R4, R7; ASM-F09.A1/T1, A3/T3, A5/T5 |

#### NAV-GF-0127 — JOB-S01 Job search → JOB-S02 Job page

| Field | Contract |
|---|---|
| Trigger and action | Opening a result in search; JOB-P12 lists, JOB-P13 reads the page |
| Actor and context | Visitor or signed-in person |
| Permission and preconditions | Public. Hidden employers and applied jobs need sign-in (JOB-F02 permissions) |
| Data | Post ID and slug; active filters kept for Back |
| Validation and rules | JOB-B03, JOB-B19, JOB-B20, JOB-B22; only `open` posts whose closing date has not passed are returned (JOB-F02.R2) |
| System behaviour | Navigation; fit is computed only for the signed-in person with `career_guidance` consent (JOB-F03 permissions) |
| Success | JOB-S02 showing pay (or "Pay not stated" on an old post), place and mode, skills, selection steps, reply time, closing date and the hiring organization (JOB-F03.R1) |
| Failure and recovery | Search down: a plain list of recent posts with a notice. Post closed since the list loaded: the page says when it closed and offers similar open jobs (JOB-F03.A5) |
| Back, deep link, session | OPEN: restoring the list position is not specified; active filters stay as removable chips (JOB-F02.R4) |
| Requirements and tests | JOB-F02.R2; JOB-F02.A3/T3; JOB-F03.R1, R6; JOB-F03.A5/T5 |

#### NAV-GF-0129 — JOB-S02 Job page → JOB-S04 Apply

| Field | Contract |
|---|---|
| Trigger and action | "Apply"; JOB-P22 starts or resumes the draft |
| Actor and context | Signed-in person aged 18 or over |
| Permission and preconditions | `jobs.application.submit`; post open; no active application for it; no waiting period running (JOB-F05 preconditions) |
| Data | Posting ID, source, optional referral ID; one draft per person and post (JOB-F05.R1) |
| Validation and rules | JOB-B08, JOB-B13–B18, JOB-B27 |
| System behaviour | Synchronous; an existing draft is resumed |
| Success | JOB-S04 with contact details, the preferred résumé version and the post's questions; no evidence pre-selected (JOB-F05.R3) |
| Failure and recovery | Already applied: "You already applied on 12 January. Open your application." Waiting period: the first possible date (JOB-F05.A4). Aged 17: 403 and nothing stored (JOB-F05.A5). Account restricted: drafts stay, submission blocked with the appeal link |
| Back, deep link, session | OPEN: the sign-in return for a signed-out visitor is not specified for jobs |
| Requirements and tests | JOB-F05.R1, R3, R5; JOB-F05.A4/T4, A5/T5 |

#### NAV-GF-0134 — JOB-S04 Apply → JOB-S06 Application detail

| Field | Contract |
|---|---|
| Trigger and action | Confirm the sharing notice and submit; JOB-P26 preview, JOB-P27 submit with `preview_hash` |
| Actor and context | Applicant |
| Permission and preconditions | Own draft; post still open; notice confirmed |
| Data | Snapshot of name, chosen contacts, chosen sections, résumé version and hash, chosen evidence, answers, post version, notice version and time. Never sex, date of birth, photo, religion, caste, marital status, pay expectation, private notes, fit or platform activity (JOB-F05 snapshot) |
| Validation and rules | Required answers present, files scanned clean, one contact channel, confirmed notice (JOB-F05 validation); no question about protected characteristics or current pay (JOB-F05.R9) |
| System behaviour | Application, snapshot, consent reference and JOB-V03 in one transaction (JOB-F05.R4); concurrent submits give one application (JOB-F05.R5, A2); REC creates exactly one candidate within 60 seconds (REC-F02.R1) |
| Success | JOB-S06 with what happens next, by when, and how to ask for adjustments; status "Received" until a team member opens it (JOB-F06.R2) |
| Failure and recovery | Post closed while drafting: refused with the reason, and the draft can be used for a similar job. Post changed: changes shown before the preview. Evidence revoked between preview and submit: confirm again without it. Unsafe file: refused, other content kept |
| Back, deep link, session | Leaving early keeps the draft 30 days. Double click or lost connection: the idempotency key returns the first result |
| Requirements and tests | JOB-F05.R2, R4, R5, R9; JOB-F05.A1/T1, A2/T2, A3/T3, A6/T6; JOB-F06.A1/T1; REC-F02.A1/T1 |

#### NAV-GF-0921 — JOB-S06 Application detail → ASM-S08 Test lobby

| Field | Contract |
|---|---|
| Trigger and action | "Take the test" after the employer sent one with REC-P15 |
| Actor and context | Candidate |
| Permission and preconditions | Active application; a test assigned to the candidate |
| Data | Assignment ID; length, purpose, rules and how to ask for adjustments are shown before acceptance (REC-F04.R1) |
| Validation and rules | REC-B03, REC-B10, REC-B11 |
| System behaviour | Navigation |
| Success | ASM-S08 for that assignment |
| Failure and recovery | Candidate withdraws first: open tests close (JOB-F06.R4) and no result is readable in REC (REC-F04.A4) |
| Back, deep link, session | The invitation notice links to the same lobby |
| Requirements and tests | REC-F04.R1, R5; REC-F04.A4/T4; JOB-F06.R4 |

#### NAV-GF-0138 — JOB-S06 Application detail → REC-S08 Choose interview time

| Field | Contract |
|---|---|
| Trigger and action | "Choose a time" when the team offered interview times; REC-P24 reads, REC-P25 chooses, proposes, moves or cancels |
| Actor and context | Candidate as a participant |
| Permission and preconditions | Active application; interview offered with 1 to 10 times (REC-F05 main flow) |
| Data | Times in UTC with the chosen zone; each participant sees their own zone by name and offset (REC-F05.R1); adjustment request through REC-P17 |
| Validation and rules | REC-B11–B14; at least 24 hours of notice unless the candidate agrees |
| System behaviour | A slot is booked for all participants or none (REC-F05.R2) |
| Success | Calendar entry with place or room, names, roles and length for everyone |
| Failure and recovery | Slot taken meanwhile: free alternatives are shown (REC-F05.A2). None suits: propose up to 3 times. Unanswered: reminders after 2 and 4 days, then `expired` with no decision taken by itself (REC-F05.R4) |
| Back, deep link, session | [return] JOB-S06 |
| Requirements and tests | REC-F05.R1, R2, R4; REC-F05.A1/T1, A2/T2, A5/T5 |

#### NAV-GF-0139 — JOB-S06 Application detail → REC-S12 Offer to the candidate

| Field | Contract |
|---|---|
| Trigger and action | "Read your offer" after the employer sent one; REC-P37 |
| Actor and context | Candidate |
| Permission and preconditions | Active application; a sent offer version |
| Data | All terms of the open version; differences from the post in words (REC-F07.R5) |
| Validation and rules | REC-B17–B21 |
| System behaviour | Navigation; no countdown on the page |
| Success | REC-S12 with the pay table and the answer date |
| Failure and recovery | Expired: "This offer ended on 4 March. You can ask the employer to renew it." Withdrawn while reading: the reason and the employer contact |
| Back, deep link, session | Notification links to the same offer |
| Requirements and tests | REC-F07.R5, R8 |

#### NAV-GF-0335 — REC-S03 Pipeline → REC-S04 Candidate

| Field | Contract |
|---|---|
| Trigger and action | Opening a candidate card or row; REC-P09 |
| Actor and context | `recruiter`, `hiring_manager` or `agency_recruiter` in the hiring team |
| Permission and preconditions | `recruitment.candidate.read`; membership of the job's hiring team. An organization owner outside the team gets 404 (REC-F02.A5) |
| Data | Snapshot, answers, evidence, history and notes; never the live profile |
| Validation and rules | REC-B01–B03, REC-B05, REC-B07, REC-B16, REC-B27 |
| System behaviour | The first opening by a team member sends status `in_review` (REC-F02.R5); every opening is logged with person and reason (REC-F02.R8) |
| Success | REC-S04 with "What was sent" in headings per section |
| Failure and recovery | Candidate withdrawn: résumé and contact details hidden within 60 seconds (REC-F02.R7) |
| Back, deep link, session | Keys J and K move between candidates and can be turned off |
| Requirements and tests | REC-F02.R5, R7, R8; REC-F02.A5/T5; JOB-F06.A1/T1 |

#### NAV-GF-0340 — REC-S04 Candidate → REC-S10 Decision

| Field | Contract |
|---|---|
| Trigger and action | "Decide" on the candidate; REC-P26 reads scorecards, REC-P29 records the decision |
| Actor and context | Hiring manager |
| Permission and preconditions | `recruitment.decision.record`; interview held, or a decision without one explained (REC-F06 preconditions) |
| Data | Topics side by side with gaps and disagreement; no average, total or ranking (REC-F06.R2) |
| Validation and rules | REC-B03–B05, REC-B14–B16; reason code; note of at least 20 characters for `other` |
| System behaviour | Synchronous record; candidate message and REC-V05 wait for the undo period (REC-F06.R5) |
| Success | REC-S10 |
| Failure and recovery | Missing card without explanation: 422 with REC-B15 (REC-F06.A2). Decider with a declared tie, a service account or an AI feature: refused (REC-F06.R4, A4) |
| Back, deep link, session | Back to REC-S04 with nothing recorded |
| Requirements and tests | REC-F06.R2–R5; REC-F06.A2/T2, A4/T4 |

#### NAV-GF-0347 — REC-S09 Interviews and scorecard → REC-S10 Decision

| Field | Contract |
|---|---|
| Trigger and action | Submit the own scorecard; REC-P27 saves, REC-P28 submits |
| Actor and context | Interviewer |
| Permission and preconditions | `recruitment.scorecard.submit`; named interviewer of a held interview |
| Data | Rating on a 4-step scale or "Not assessed" per topic, with an observation of at least 20 characters |
| Validation and rules | REC-B03, REC-B04, REC-B14, REC-B15; protected topics in notes are warned and the warning stored (REC-F06.R6) |
| System behaviour | Other people's cards open only after the own one is submitted (REC-F06.R1) |
| Success | REC-S10 with the submitted cards |
| Failure and recovery | Opening others too early: "Submit your own scorecard first. This keeps feedback independent." Missing card: reminders after 1 and 2 working days, or waived with a reason |
| Back, deep link, session | Draft kept; amendment keeps the first text visible |
| Requirements and tests | REC-F06.R1, R6; REC-F06.A1/T1 |

#### NAV-GF-0348 — REC-S10 Decision → REC-S11 Offer

| Field | Contract |
|---|---|
| Trigger and action | "Prepare offer"; REC-P29 `type=prepare_offer`, then REC-P31 creates the draft |
| Actor and context | Hiring manager, then recruiter |
| Permission and preconditions | `recruitment.decision.record`; `recruitment.offer.prepare` |
| Data | Pay, components, start date, place, type, probation, benefits, conditions, answer date and letter; pay hidden from people without `recruitment.candidate.read_pay` (REC-F07.R6) |
| Validation and rules | REC-B17–B21; pay not below the post version's lower bound unless the candidate agreed in writing; answer date 3 to 60 days ahead; no fee or deposit for the candidate |
| System behaviour | The decision waits for the undo period (REC-F06.R5); the offer stays a draft until approved |
| Success | REC-S11 with differences from the post marked |
| Failure and recovery | Openings already filled: the sender is warned before sending |
| Back, deep link, session | Undo within the period returns the candidate to the earlier state with no message (REC-F06.A3) |
| Requirements and tests | REC-F06.R5; REC-F06.A3/T3; REC-F07.R5, R6 |

#### NAV-GF-0350 — REC-S11 Offer → REC-S12 Offer to the candidate

| Field | Contract |
|---|---|
| Trigger and action | Approve and send; REC-P33 asks for approval, REC-P34 approves with step-up, REC-P35 sends |
| Actor and context | Approver, then sender; the candidate receives it |
| Permission and preconditions | `recruitment.offer.approve`, `recruitment.offer.send`; the approver did not prepare or last change the offer (REC-F07.R1) |
| Data | The approved version, never changed after sending (REC-F07.R2) |
| Validation and rules | REC-B17–B21 |
| System behaviour | A changed term returns an approved offer to `draft`; send with step-up when there is no second approver |
| Success | Candidate notified; REC-S12 opens on the new version |
| Failure and recovery | Preparer approves: 422 with REC-B17 (REC-F07.A2). Earlier answer date set after sending: 422 with REC-B19 (REC-F07.A6) |
| Back, deep link, session | — |
| Requirements and tests | REC-F07.R1, R2; REC-F07.A2/T2, A6/T6 |

#### NAV-GF-0352 — REC-S12 Offer to the candidate → JOB-S06 Application detail

| Field | Contract |
|---|---|
| Trigger and action | Accept with step-up, decline, ask for a change, or go back; REC-P38 |
| Actor and context | Candidate in their own session |
| Permission and preconditions | `recruitment.offer.accept`; only the open version; a recruiter session gets 404 (REC-F07.A5). While the employer is restricted the candidate can decline but not accept (JOB-F06.R9) |
| Data | Version number and answer |
| Validation and rules | REC-B17–B21; campus one-offer policy (INT-24) |
| System behaviour | Exactly one of accept, decline, withdraw, expire or replace succeeds for a version (REC-F07.R4); REC-V04 published once on acceptance |
| Success | JOB-S06 shows "Offer accepted" and both sides have the copy (REC-F07.A1) |
| Failure and recovery | Accept and withdraw together: one wins and the other gets 409 with the result (REC-F07.A3). Older version: 409 and the current version shown (REC-F07.A4). Second acceptance under a campus policy: refused with that policy |
| Back, deep link, session | Change of mind after acceptance: the candidate ends it with an optional reason |
| Requirements and tests | REC-F07.R3, R4; REC-F07.A1/T1, A3/T3, A4/T4, A5/T5 |

#### NAV-GF-0413 — TRS-S09 Contact support → TRS-S10 My support requests

| Field | Contract |
|---|---|
| Trigger and action | Send the request; TRS-P20 (signed out through the public form) |
| Actor and context | Any person, from any account state, including signed out (TRS-F05.R1) |
| Permission and preconditions | `trust.ticket.create` |
| Data | Category, subject 5–120 characters, description; card numbers, passwords and identity numbers typed in are hidden and the writer warned (TRS-F05.R6) |
| Validation and rules | TRS-B12, TRS-B15–B18 |
| System behaviour | The ticket gets a reference, category, priority and target time; matching help articles are offered and can be skipped |
| Success | "We have your request HD-4T8P1C. A person will answer by 18:00 today." then TRS-S10 |
| Failure and recovery | Cannot sign in: the ticket is limited to recovery and no account fact is confirmed in the thread; recovery runs through IDN-F04 |
| Back, deep link, session | Without sign-in, an email with a code opens a ticket limited to recovery (TRS-F05 alternative flow b) |
| Requirements and tests | TRS-F05.R1, R6; TRS-F05.A6/T6 |

#### NAV-GF-0414 — TRS-S10 My support requests → TRS-S13 Support access

| Field | Contract |
|---|---|
| Trigger and action | The agent's access request arrives as a push or in the thread; the person answers with TRS-P27 after step-up |
| Actor and context | The person who opened the ticket |
| Permission and preconditions | An open ticket; an agent request for named areas for 15, 30 or 60 minutes with a reason |
| Data | Areas from a closed list; messages, assessment answers, payout numbers, identity documents and secrets are never in it (TRS-F05 validation) |
| Validation and rules | TRS-B12, TRS-B15–B18 |
| System behaviour | The grant ends within 10 seconds when its time passes, the ticket is solved, the person ends it or the agent's role changes (TRS-F05.R3); every page opened under it is recorded (TRS-F05.R4) |
| Success | Agreed: the agent sees the approved areas read-only, and nothing else (TRS-F05.A2) |
| Failure and recovery | Refused or not answered: "We will help you without access." The ticket stays open and its target is unchanged (TRS-F05.A5) |
| Back, deep link, session | Back to the ticket |
| Requirements and tests | TRS-F05.R2–R4; TRS-F05.A1/T1, A2/T2, A5/T5 |

#### NAV-GF-0418 — TRS-S13 Support access → TRS-S02 Safety centre

| Field | Contract |
|---|---|
| Trigger and action | "Stop access" or Back after reviewing who looked; TRS-P29 ends, TRS-P28 lists |
| Actor and context | Account owner |
| Permission and preconditions | Signed in |
| Data | Who looked, when, why and at what, in plain words (TRS-F05.R4) |
| Validation and rules | TRS-B15–B17 |
| System behaviour | Stopping makes the agent's requests fail within 10 seconds (TRS-F05.A3) |
| Success | TRS-S02 with the support-access section updated. Empty: "Nobody from our staff has looked at your account." |
| Failure and recovery | Emergency access taken by two staff: the person is told when it ends and a privacy review task exists (TRS-F05.A4) |
| Back, deep link, session | — |
| Requirements and tests | TRS-F05.R3, R4; TRS-F05.A3/T3, A4/T4 |

#### NAV-GF-0415 — TRS-S11 Support desk → TRS-S12 Account (staff)

| Field | Contract |
|---|---|
| Trigger and action | "Open account" from a ticket; TRS-P30 search, TRS-P31 account state |
| Actor and context | Support agent on the separate staff host (TRS-F06 main flow) |
| Permission and preconditions | `identity.account.read`; a ticket or case reference; an active grant for account data beyond the ticket-safe fields (TRS-F05.R2) |
| Data | Status, creation date, country, roles and open cases; contact details masked and revealed one at a time with a reason written to the audit log (TRS-F08.R1) |
| Validation and rules | TRS-B07, TRS-B17, TRS-B22, TRS-B26; reason and reference required; name-only search refused |
| System behaviour | Each read of P3 or P4 data is logged with the ticket reference (TRS-F06.R7); the audit entry is written in the same transaction as any change (TRS-F06.R1) |
| Success | TRS-S12 with actions allowed by policy |
| Failure and recovery | No grant: only ticket-safe fields return and the attempt is logged (TRS-F05.A1). Name-only search: refused with the second detail needed (TRS-F08.A5). No result: "No account matches. Check the spelling or use the account ID." |
| Back, deep link, session | Staff sessions end after 15 minutes without activity and after 8 hours (TRS-F06.R8) |
| Requirements and tests | TRS-F05.R2, A1/T1; TRS-F06.R1, R7, R8; TRS-F08.R1, R7; TRS-F08.A5/T5, A6/T6 |

### 5.3 Learning and organization path contracts

These 11 transitions carry every field of §3, in the same form as §5.1 and §5.2. Each field comes from the owning feature specification, its API operations and the screen specification, and names the requirement (`.R`), acceptance (`.A`) and test (`.T`) IDs that exist there. A field the sources do not settle says OPEN. **Status of every contract below: DRAFT CONTRACT — all §3 fields written and joined to canonical IDs; not validated, because no test has run and no permission review has been done.**

Shared facts for the learning contracts: one enrolment per person and course, with a further grant for each new source (LRN-F02.R3); a purchase grant opens only on PAY-V01, never from the browser's return address (LRN-F02.R4); progress is credited on the server and repeated events are ignored (LRN-F03.R6); quizzes and course tests run only through ASM, and LRN stores no question, answer or key (LRN-F04.R1).

#### NAV-GF-0241 — ORG-S01 Create organization → ORG-S02 Set-up and overview

| Field | Contract |
|---|---|
| Trigger and action | "Create" on ORG-S01; ORG-P01 |
| Actor and context | Any adult account; the creator becomes owner |
| Permission and preconditions | `organizations.organization.create`; verified email and second factor (IDN-F03); others are taken there first and return (ORG-S01 access) |
| Data | Name, type, country, website and the person's own position; a unique lower-case handle of 3 to 30 characters, reserved words refused (ORG-F01.R4) |
| Validation and rules | ORG-B01, ORG-B02, ORG-B03, ORG-B10, ORG-B25; name 2 to 120 characters, web address over `https`, country supported |
| System behaviour | Up to 3 possible verified matches by registrable domain and normalized name are shown before creating (ORG-F01.R3); organization, root unit, owner membership and default policies are created in one transaction or not at all (ORG-F01.R1) |
| Success | ORG-S02 with "Only your team can see this until you verify and publish", and the context is switched (ORG-F01.A1) |
| Failure and recovery | Match found: ask that organization's admins for access, without member names. Fourth unverified organization: "You already have 3 organizations that are not verified. Verify or close one first." (ORG-F01.A3). Policy step fails: nothing remains (ORG-F01.A2) |
| Back, deep link, session | Double submit or the same idempotency key twice creates one organization (ORG-F01.A4) |
| Requirements and tests | ORG-F01.R1–R4; ORG-F01.A1/T1, A2/T2, A3/T3, A4/T4 |

#### NAV-GF-0155 — LRN-S01 Course catalogue → LRN-S03 Course page

| Field | Contract |
|---|---|
| Trigger and action | Opening a course card; LRN-P01 lists, LRN-P02 reads the page |
| Actor and context | Visitor or learner |
| Permission and preconditions | Public; personal reasons only when signed in with consent for recommendations (LRN-F01 permissions); course `published` |
| Data | Course ID and slug |
| Validation and rules | LRN-B02–B05, LRN-B37 |
| System behaviour | Navigation; a withdrawn course leaves the results within 10 seconds (LRN-F01.R7) |
| Success | LRN-S03 with outcomes, requirements, outline, graded items, completion rule, evidence level, price, access length, refund terms, last update, completion rate and reviews (LRN-F02.R1) |
| Failure and recovery | Withdrawn since listing: "This course is no longer offered" with similar courses (LRN-F01.A5). Paused: "This course is not taking new learners now." Search down: list by skill with a notice (LRN-F01.A6) |
| Back, deep link, session | OPEN: restoring filters and position on Back is not specified |
| Requirements and tests | LRN-F01.R7; LRN-F01.A5/T5, A6/T6; LRN-F02.R1 |

#### NAV-GF-0158 — LRN-S03 Course page → LRN-S04 Enrol

| Field | Contract |
|---|---|
| Trigger and action | "Enrol" on the course page |
| Actor and context | Signed-in person who meets the age and region rules |
| Permission and preconditions | `learning.enrolment.create`; course accepts learners; cohort has a place; region allowed (LRN-F02 validation) |
| Data | Self-paced or cohort choice; version, access length, certificate, evidence level and completion rule are shown before enrolling |
| Validation and rules | LRN-B01, LRN-B06–B08, LRN-B10, LRN-B15, LRN-B28, LRN-B39, LRN-B45 |
| System behaviour | Navigation; nothing is created yet |
| Success | LRN-S04 |
| Failure and recovery | Prerequisite not proven: advice and "Enrol anyway". Cohort full: "This cohort is full. The next one starts on 3 May." with a self-paced option. Aged 13 to 17 and paid: "A guardian can buy this from their own account" |
| Back, deep link, session | Already enrolled: the button says "Continue" and opens LRN-S06 instead (NAV-GF-0159) |
| Requirements and tests | LRN-F02.R1, R2 |

#### NAV-GF-0159 — LRN-S03 Course page → LRN-S06 Lesson player

| Field | Contract |
|---|---|
| Trigger and action | "Continue" for an enrolled learner, or a sample lesson; LRN-P11 |
| Actor and context | Enrolled learner, or a visitor for a sample |
| Permission and preconditions | Open access through an enrolment grant, or the sample (LRN-F03 preconditions). At least 1 sample lesson, or 5% of the content time if more, needs no enrolment (LRN-F02.R2) |
| Data | Last position on any device (LRN-F03.R1) |
| Validation and rules | LRN-B10–B14, LRN-B17, LRN-B42, LRN-B46 |
| System behaviour | Media addresses work for one learner for at most 4 hours (LRN-F03.R10) |
| Success | LRN-S06 at the last position, within 5 seconds of where the learner stopped |
| Failure and recovery | No access to a paid lesson requested by ID: 404 and no media address (LRN-F03.A6). Access ended: LRN-S05 text; notes and grades still open (LRN-F02.A3) |
| Back, deep link, session | Two devices at once: ranges merged and the later position wins |
| Requirements and tests | LRN-F02.R2; LRN-F03.R1, R10; LRN-F03.A6/T6; LRN-F02.A3/T3 |

#### NAV-GF-0162 — LRN-S04 Enrol → LRN-S06 Lesson player

| Field | Contract |
|---|---|
| Trigger and action | "Start course" for a free, assigned or included course, or the return after payment; LRN-P06 |
| Actor and context | Learner |
| Permission and preconditions | `learning.enrolment.create`; free course, an organization assignment, "Included in your plan", or a confirmed payment |
| Data | One enrolment for the person and course, with a grant for its source (LRN-F02.R3) |
| Validation and rules | LRN-F02 validation; LRN-B01, LRN-B06–B08 |
| System behaviour | Free: synchronous enrolment. Paid: the grant opens on PAY-V01 only (LRN-F02.R4); three deliveries of PAY-V01 give one enrolment and one grant (LRN-F02.A1) |
| Success | LRN-S06 at the first lesson |
| Failure and recovery | Payment pending: "Payment received, opening your course", refreshed by the live stream; or "Your payment is being confirmed. You will get access as soon as it is." Paid course asked for free: 402 and no enrolment (LRN-F02.A4). Two people for the last cohort place: one gets it, the other sees the next dates (LRN-F02.A5) |
| Back, deep link, session | Paid twice in two tabs: one grant, and the second order goes to PAY for refund |
| Requirements and tests | LRN-F02.R3, R4; LRN-F02.A1/T1, A4/T4, A5/T5 |

#### NAV-GF-0778 — LRN-S04 Enrol → PAY-S02 Checkout

| Field | Contract |
|---|---|
| Trigger and action | "Go to payment"; LRN-P06 starts checkout |
| Actor and context | Adult learner |
| Permission and preconditions | Paid course; not already covered by another grant; adults only reach checkout (PAY-B16) |
| Data | Course and version; the order is priced on the server (PAY-F02.R1) |
| Validation and rules | LRN-B28; PAY-B02–B05 |
| System behaviour | Handed to checkout, then as NAV-GF-0259 |
| Success | PAY-S02, then PAY-S03 and the course (NAV-GF-0608) |
| Failure and recovery | As NAV-GF-0259. Aged 13 to 17: "A guardian can buy this from their own account" and no checkout |
| Back, deep link, session | OPEN: leaving checkout without paying is not specified for courses |
| Requirements and tests | LRN-F02.R4; PAY-F02.R1; PAY-F02.A1/T1 |

#### NAV-GF-0169 — LRN-S06 Lesson player → LRN-S07 Quiz and test in a course

| Field | Contract |
|---|---|
| Trigger and action | Opening a lesson of type quiz or test, then "Start"; LRN-P14 |
| Actor and context | Learner with open access; course staff in preview record no progress |
| Permission and preconditions | An ASM assessment version is linked to the lesson; attempts and waiting time allow a start (LRN-F04 validation) |
| Data | Number of questions, time limit, attempts left, weight, pass mark and allowed aids, shown before the start (LRN-F04.R2) |
| Validation and rules | LRN-B15, LRN-B18, LRN-B19, LRN-B46; a course test allows 3 attempts with 8 hours between them (LRN-F04.R3) |
| System behaviour | LRN asks ASM to start the attempt; no attempt is used when the start fails for a technical reason (LRN-F04.R6) |
| Success | LRN-S07 with the rules, then the attempt inside the player |
| Failure and recovery | Too soon: "You can try again today at 16:40." (LRN-F04.A2). Start failed: "The test cannot start now. Your attempt was not used." Last attempt failed: suggested lessons and a way to ask the instructor for one more (LRN-P45) |
| Back, deep link, session | Connection lost: ASM autosave continues the attempt |
| Requirements and tests | LRN-F04.R1–R3, R6; LRN-F04.A2/T2 |

#### NAV-GF-0556 — LRN-S07 Quiz and test in a course → ASM-S09 Test

| Field | Contract |
|---|---|
| Trigger and action | Start of a graded attempt |
| Actor and context | Learner |
| Permission and preconditions | As NAV-GF-0169 |
| Data | Answers go to ASM only (LRN-F04.R1) |
| Validation and rules | ASM-F06 rules apply inside the attempt |
| System behaviour | ASM evaluates and publishes ASM-V02; LRN applies the course rule (best, latest or average) within 10 seconds (LRN-F04.R4); one result per repeated ASM-V02 (LRN-F04.A3) |
| Success | Result in the course, with explanations and a link to the related lesson; correct answers for a course test only when no attempt is left or it is passed (LRN-F04.R5) |
| Failure and recovery | Written answers: "A person will grade 2 answers. You will hear by 14 May." Voided attempt (ASM-V03): it stops counting, progress is recalculated, and a named person decides before any certificate is withdrawn (LRN-F04.A4) |
| Back, deep link, session | As NAV-GF-0013 |
| Requirements and tests | LRN-F04.R1, R4, R5; LRN-F04.A1/T1, A3/T3, A4/T4, A5/T5 |

#### NAV-GF-0170 — LRN-S06 Lesson player → LRN-S08 Assignment

| Field | Contract |
|---|---|
| Trigger and action | Opening a lesson of type assignment; LRN-P15 reads, LRN-P16 autosaves, LRN-P17 submits |
| Actor and context | Learner with open access |
| Permission and preconditions | `learning.submission.create`; published assignment with a rubric |
| Data | Rubric, due date in the learner's time zone, late rule, grading method, AI rule and use of similarity checks, shown before starting (LRN-F05.R1); text up to 50,000 characters and up to 10 files of 100 MB |
| Validation and rules | LRN-B16, LRN-B20–B26, LRN-B46; authorship confirmed before submitting |
| System behaviour | The submission is frozen with a receipt of time and file hashes (LRN-F05.R2); the late rule uses the server's receipt time after a 15-minute grace period (LRN-F05.R3) |
| Success | Receipt: "Submitted on 10 February at 18:20. 10 points are deducted because it was late." |
| Failure and recovery | File fails the safety scan: that file is named, others are kept. Closed: "Closed on 12 March. You can ask for an extension." (LRN-P18). Similarity indicator: no penalty until the learner answers or 7 days pass (LRN-F05.R9) |
| Back, deep link, session | The draft saves itself |
| Requirements and tests | LRN-F05.R1–R3, R9; LRN-F05.A1/T1, A5/T5 |

#### NAV-GF-0174 — LRN-S08 Assignment → LRN-S09 Peer review

| Field | Contract |
|---|---|
| Trigger and action | After submitting work on the peer path, opening an assigned review; LRN-P19 lists, LRN-P20 saves, submits or hands back |
| Actor and context | Learner as reviewer |
| Permission and preconditions | `learning.peer_review.create` for assigned work; the reviewer has submitted their own work first (LRN-F05 preconditions); 2 calibration samples (LRN-F05.R6) |
| Data | The work without author names, pictures or file metadata (LRN-F05.R4); scores for every criterion and a comment of at least 40 characters |
| Validation and rules | LRN-B22–B25; never one's own, a team member's or a blocked person's work (LRN-F05.R5) |
| System behaviour | Peer score is the weighted median by criterion; differences above 40 points go to a named grader (LRN-F05.R7) |
| Success | [next] the next review, or LRN-S05 when none waits |
| Failure and recovery | Reviewer recognizes the author: "I know whose work this is" returns it without penalty. Work not accessible: "I cannot open it" gives another one. Date passed: "This review was given to someone else because its date passed." Own name in a comment: warning before sending |
| Back, deep link, session | Saved drafts of a review stay |
| Requirements and tests | LRN-F05.R4–R8; LRN-F05.A2/T2, A3/T3, A4/T4 |

#### NAV-GF-0558 — LRN-S09 Peer review → LRN-S05 My learning

| Field | Contract |
|---|---|
| Trigger and action | Submitting the last waiting review |
| Actor and context | Assigned reviewer |
| Permission and preconditions | `learning.peer_review.create` |
| Data | Submitted review |
| Validation and rules | LRN-B23, LRN-B25 |
| System behaviour | Empty or copied reviews are discarded and replaced (LRN-F05 edge cases) |
| Success | LRN-S05; empty state on LRN-S09: "No reviews are waiting. We will tell you when one arrives." |
| Failure and recovery | Few peers: the fallback times of LRN-B25 apply and the learner is told what happens next (LRN-F05.R8) |
| Back, deep link, session | — |
| Requirements and tests | LRN-F05.R8; LRN-F05.A3/T3 |

### 5.4 Privacy request path contracts

These 14 transitions carry every field of §3, in the same form as §5.1 to §5.3: 8 on the person's side (privacy centre, my data, delete account, account status) and 6 on the staff side (privacy desk, grievances, the public grievance page). Each field comes from IDN-F07, IDN-F08, TRS-F10, their API operations and the screen specifications. A field the sources do not settle says OPEN. The joins to PRO-F05, ORG-F09, PLT-F06, TRS-F02, TRS-F03 and TRS-F07 were added on 27 December 2026 in a second pass. **Status of every contract below: DRAFT CONTRACT — all §3 fields written and joined to canonical IDs; not validated, because no test has run and no permission review has been done.**

Shared facts: a new data request needs step-up within the last 10 minutes (IDN-B09) and is refused for 72 hours after a recovery (IDN-B14); one open export and one open deletion at a time (IDN-F08 validation); data requests are answered within 30 days, and requests from a new device or after a changed contact wait for an identity check (TRS-B23).

#### NAV-GF-0113 — IDN-S14 Privacy centre → IDN-S15 My data

| Field | Contract |
|---|---|
| Trigger and action | "My data" in the privacy centre; IDN-P53 lists own requests |
| Actor and context | Signed-in person; for a teen's account, the guardian or the teen (IDN-F08 permissions) |
| Permission and preconditions | `identity.data_request.create`; signed in |
| Data | Own data requests and their state |
| Validation and rules | IDN-B09, IDN-B14, IDN-B31–B33, IDN-B44 |
| System behaviour | Navigation; step-up is asked when a new request is made, not on opening (IDN-S15 access) |
| Success | IDN-S15 with export, correction, objection and nominee choices |
| Failure and recovery | During the 72-hour hold after recovery: export and deletion are refused with the end time (IDN-F04.R6) |
| Back, deep link, session | [return] IDN-S14 |
| Requirements and tests | IDN-F08 preconditions; IDN-F04.A4/T4 |

#### NAV-GF-0114 — IDN-S14 Privacy centre → PRO-S08 Visibility

| Field | Contract |
|---|---|
| Trigger and action | "Who sees my profile"; PRO-P28 reads, PRO-P29 changes audiences or hides everything |
| Actor and context | Profile owner |
| Permission and preconditions | `profile.visibility.manage` on the own profile; account `active` (PRO-F05) |
| Data | One audience for each section and an optional, narrower one for each entry (PRO-F05.R1) |
| Validation and rules | PRO-B04–B11, PRO-B13; the audience must be allowed for the section, age and release; "public" and "signed-in people" are refused for the fields of PRO-B07, also through the API (PRO-F05.R3) |
| System behaviour | Before a wider audience is saved, the screen says who gains access (PRO-F05.R5). A narrower audience applies to the next request and is passed to search under INT-03 (PRO-F05.R4). The same access check serves profile pages, search, exports, recruiter views, suggestions and "View as" (PRO-F05.R2) |
| Success | Wider: "Everyone who is signed in will see your experience." Narrower: "Hidden now." "Everything is hidden. Undo" |
| Failure and recovery | Not allowed: the choice is shown as unavailable with the reason, for example "Contact details can't be public"; the API answers 422 with PRO-B07 (PRO-F05.A5). Two devices change different sections at once: both are kept or one gets a conflict, and no section becomes wider than chosen (PRO-F05.A6) |
| Back, deep link, session | Back to IDN-S14. "Hide everything" makes all three changes in one transaction and offers undo for 10 seconds (PRO-F05.R8) |
| Requirements and tests | PRO-F05.R1–R5, R8; PRO-F05.A1/T1, A3/T3, A5/T5, A6/T6 |

#### NAV-GF-0758 — IDN-S14 Privacy centre → ORG-S20 Share my skills

| Field | Contract |
|---|---|
| Trigger and action | "Skills my employer sees"; ORG-P60 |
| Actor and context | Employee who is a member of an organization |
| Permission and preconditions | Active membership with a workforce record; the plan includes workforce; the employee alone controls sharing (ORG-F09) |
| Data | Chosen shared skills: all, some or none. The choice is recorded as consent with purpose `workforce_skills` for that organization (ORG-F09.R1) |
| Validation and rules | ORG-B19, ORG-B20, ORG-B23, ORG-B27; sharing stays off until the employee turns it on (ORG-F09.R1) |
| System behaviour | [stay] saved on ORG-S20. Withdrawn skills leave search within 10 seconds, and lists and future exports within 24 hours (ORG-F09.R3). Sharing status is never a filter, an export column or a statistic by unit (ORG-F09.R5) |
| Success | First: "{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who has not answered." |
| Failure and recovery | After withdrawal: "Removed from search by {time}." People who refused, withdrew or never answered all show "Not shared" (ORG-F09.R2). The employee leaves: sharing ends that day |
| Back, deep link, session | [return] IDN-S14 |
| Requirements and tests | ORG-F09.R1–R3, R5; ORG-F09.A1/T1, A2/T2 |

#### NAV-GF-0115 — IDN-S15 My data → IDN-S16 Delete account

| Field | Contract |
|---|---|
| Trigger and action | "Delete my account"; IDN-P57 reads what goes, stays and must be settled |
| Actor and context | Signed-in owner |
| Permission and preconditions | `identity.data_request.create`; step-up; no post-recovery hold; no open deletion |
| Data | Each category erased, made anonymous or kept, with the reason and the end date of what is kept (IDN-F08.R3) |
| Validation and rules | IDN-B09, IDN-B14, IDN-B32, IDN-B33 |
| System behaviour | Synchronous check; nothing starts yet |
| Success | IDN-S16, with an offer to export first. No offers or guilt texts |
| Failure and recovery | Duty open: "You are the only owner of Acme Ltd. Choose a new owner or close it first." with the action; the state is `action_needed` and the grace period has not started (IDN-F08.A4) |
| Back, deep link, session | Back to IDN-S15 with nothing requested |
| Requirements and tests | IDN-F08.R3; IDN-F08.A4/T4 |

#### NAV-GF-0759 — IDN-S15 My data → PLT-S08 Upload and my files

| Field | Contract |
|---|---|
| Trigger and action | "My files"; PLT-P31 lists own files and storage |
| Actor and context | Signed-in person |
| Permission and preconditions | Own files; reads follow the owning domain's decision (PLT-F06 permissions) |
| Data | Files added to profile, projects and messages, with storage used |
| Validation and rules | PLT-B20–B24; a file whose state is not `ready` cannot be read (PLT-F06.R1) |
| System behaviour | Storage used and available is shown, with warnings at 80% and 100% (PLT-F06.R9). A delete with PLT-P30 erases the original, renditions, extracted text and caches within 24 hours (PLT-F06.R8) |
| Success | PLT-S08 list. Empty: "Files you add to your profile, projects and messages appear here." |
| Failure and recovery | Rejected file: "We could not accept this file because it did not pass the safety check." OPEN: the message when a delete fails is not specified |
| Back, deep link, session | Back to IDN-S15 |
| Requirements and tests | PLT-F06.R1, R8, R9; PLT-F06.A7/T7 |

#### NAV-GF-0116 — IDN-S16 Delete account → IDN-S24 Account status

| Field | Contract |
|---|---|
| Trigger and action | Type DELETE and confirm with step-up; IDN-P58 |
| Actor and context | Signed-in owner |
| Permission and preconditions | `identity.data_request.create`; step-up; duties settled (IDN-B33) |
| Data | Deletion request; the feature publishes IDN-V03 and IDN-V04, and domains confirm erasure against the order (IDN-F08.A3) |
| Validation and rules | Confirmation text is exact (IDN-F08 validation); IDN-B32, IDN-B33 |
| System behaviour | The account is hidden from search, profile pages and new contact within 10 seconds (IDN-F08.R4); sessions end; the 14-day grace period starts; each domain's confirmation is tracked and the order repeated daily (IDN-F08.R6); erasure completes within 30 days of confirmation (IDN-F08.R7) |
| Success | IDN-S24: "Your account will be deleted on 24 January, 14:00. Nobody can see it now." with "Keep my account" |
| Failure and recovery | Requested twice at once: one request exists (IDN-F08.A7). A domain silent after 5 days: request stays `in_progress` and privacy staff are alerted (IDN-F08.A3). Legal hold: held records stay and are restricted, and the person is told unless the law forbids it (IDN-F08.A6) |
| Back, deep link, session | Signing in during the grace period lands on IDN-S24 (IDN-F02.A6) |
| Requirements and tests | IDN-F08.R4, R6, R7; IDN-F08.A3/T3, A6/T6, A7/T7; IDN-F02.A6/T6 |

#### NAV-GF-0126 — IDN-S24 Account status → IDN-S15 My data

| Field | Contract |
|---|---|
| Trigger and action | "Download my export" or "Keep my account" during the grace period; IDN-P55, IDN-P56 for the export, IDN-P59 to keep |
| Actor and context | Owner of an account that is `deletion_scheduled` |
| Permission and preconditions | Within the 14-day grace period; only keep, export download and sign-out work (IDN-F02.A6) |
| Data | Export with one section per domain; each download link lives 15 minutes (IDN-F08.R1) |
| Validation and rules | IDN-B31, IDN-B32 |
| System behaviour | Keep restores the earlier state in full (IDN-F08.R5) |
| Success | Kept: "Welcome back. Everything is as it was." Export: download with step-up |
| Failure and recovery | A link opened by someone else: the file is not served (IDN-F08.A5). A domain missing from the export: the file names the missing part and a new try follows |
| Back, deep link, session | Back to IDN-S24 |
| Requirements and tests | IDN-F08.R1, R5; IDN-F08.A1/T1, A2/T2, A5/T5 |

#### NAV-GF-0551 — IDN-S24 Account status → TRS-S03 Decision and appeal

| Field | Contract |
|---|---|
| Trigger and action | "Appeal" on a restricted account; TRS-P04 reads the decision, TRS-P05 appeals |
| Actor and context | Person whose account is `restricted` |
| Permission and preconditions | `trust.appeal.create` for the affected person; an action, or a closed S0 or S1 report, not older than 30 days (TRS-F03 preconditions); the appeal stays usable while the account is suspended or banned (TRS-F03.R1) |
| Data | The decision and its reason; an appeal statement of at least 20 characters |
| Validation and rules | TRS-B06, TRS-B09, TRS-B12; one appeal for each action and party |
| System behaviour | Only reviewers who neither decided, approved nor quality-checked the case are assigned (TRS-F03.R2). The target date is shown from the first moment, and the person is told before it is missed, with a new date (TRS-F03.R5) |
| Success | "Your appeal is in. A person who did not take part in the decision will answer by 16 January." |
| Failure and recovery | Too late: "The time to appeal ended on 9 February 2027. If you have new facts, contact support." with a link to TRS-S09. Already appealed: the second is refused and the first is shown (TRS-F03.A4). Reversal: everything the action changed returns within 10 minutes, or what cannot be restored is listed (TRS-F03.R4) |
| Back, deep link, session | A banned person reaches TRS-S03 through a signed link within 30 days and can reach nothing else (TRS-F03.A3) |
| Requirements and tests | TRS-F03.R1, R2, R4, R5; TRS-F03.A1/T1, A2/T2, A3/T3, A4/T4, A5/T5 |

#### NAV-GF-0703 — TRS-S21 Staff home → TRS-S22 Privacy desk

| Field | Contract |
|---|---|
| Trigger and action | Privacy desk in the staff rail; TRS-P56 lists data requests, TRS-P60 legal holds |
| Actor and context | `staff_privacy` on the staff host |
| Permission and preconditions | `identity.data_request.manage`; staff session (TRS-F06) |
| Data | Each request's deadline, state in each domain and remaining work (TRS-F10.R1) |
| Validation and rules | TRS-B17, TRS-B23, TRS-B24 |
| System behaviour | Warnings at 50% and 80% of the time (TRS-F10.R1) |
| Success | TRS-S22. Empty: "No requests need a person." |
| Failure and recovery | A domain silent for 5 days: alert to its owner; the person's date never changes without telling them |
| Back, deep link, session | Staff session limits of TRS-F06.R8 |
| Requirements and tests | TRS-F10.R1; TRS-F06.R8 |

#### NAV-GF-0424 — TRS-S22 Privacy desk → TRS-S14 Approvals

| Field | Contract |
|---|---|
| Trigger and action | Propose a legal hold, or an action that needs a second person; TRS-P58, then TRS-P41 by the approver |
| Actor and context | Privacy officer proposes; a second staff member decides |
| Permission and preconditions | `trust.legal_hold.manage`; the approver has the permission of the action and is not the requester (TRS-F06.R5) |
| Data | Hold scope by person, organization, case or date, reason and review date |
| Validation and rules | TRS-B17, TRS-B24; a hold needs reason, scope and review date |
| System behaviour | An approved hold stops deletion of held records in every domain within 60 seconds (TRS-F10.R2); the action runs once (TRS-F06.R6) |
| Success | Hold active; reviewed every 180 days; the person is told unless the law forbids it |
| Failure and recovery | One officer alone: the hold stays proposed (TRS-F10.A4). Record changed since the request: "The record changed after this request. Ask for a new one." Request older than 24 hours: expired |
| Back, deep link, session | [return] TRS-S21 |
| Requirements and tests | TRS-F10.R2; TRS-F10.A4/T4; TRS-F06.R5, R6; TRS-F06.A1/T1 |

#### NAV-GF-0425 — TRS-S22 Privacy desk → TRS-S23 Grievances and demands

| Field | Contract |
|---|---|
| Trigger and action | "Grievances"; TRS-P62 opens the queue, including authority demands |
| Actor and context | Grievance officer |
| Permission and preconditions | `trust.grievance.handle` |
| Data | Grievances and demands with their deadlines |
| Validation and rules | TRS-B29 |
| System behaviour | Assigned to a person within 24 hours (TRS-F10.R5); acknowledged within 24 hours and answered within 7 days (config; the Indian periods need confirmation by counsel) |
| Success | TRS-S23. Empty: "No open grievances." |
| Failure and recovery | OPEN: escalation when an answer date is missed is not specified |
| Back, deep link, session | Back to TRS-S22 |
| Requirements and tests | TRS-F10.R5 |

#### NAV-GF-0426 — TRS-S23 Grievances and demands → TRS-S05 Case

| Field | Contract |
|---|---|
| Trigger and action | "Open a case" on a grievance; TRS-P63 |
| Actor and context | Grievance officer |
| Permission and preconditions | `trust.grievance.handle` to open the case; deciding it needs `trust.case.decide`, a staff session with step-up and no conflict of interest (TRS-F02 preconditions) |
| Data | The grievance becomes the source of a moderation case |
| Validation and rules | TRS-B01, TRS-B03, TRS-B05–B08, TRS-B10–B12, TRS-B26, TRS-B30; a decision is refused without clause, facts, action, duration and notice (TRS-F02.R3) |
| System behaviour | Case created and linked to the grievance; content, author ID, times, versions, context and file hashes are kept as evidence readable only inside the case (TRS-F02.R2); one active claim at a time (TRS-F02.R5) |
| Success | TRS-S05 |
| Failure and recovery | Held by another reviewer: "Another reviewer is working on this case." with a read-only view; a save on an outdated version is refused (TRS-F02.A5). A reviewer connected to the reported person is refused and the attempt is logged (TRS-F02.A6) |
| Back, deep link, session | Back to TRS-S23 |
| Requirements and tests | TRS-F02.R2, R3, R5; TRS-F02.A2/T2, A5/T5, A6/T6 |

#### NAV-GF-0427 — TRS-S23 Grievances and demands → TRS-S14 Approvals

| Field | Contract |
|---|---|
| Trigger and action | Record an authority demand and ask for its approval; TRS-P63, then TRS-P41 |
| Actor and context | Privacy staff, then a second person |
| Permission and preconditions | `trust.grievance.handle`; a written, lawful and specific demand (TRS-B29) |
| Data | Legal basis, scope asked, scope given and approvers (TRS-F10.R6) |
| Validation and rules | TRS-B17, TRS-B29; the narrowest set is given |
| System behaviour | Approved demands are counted in the transparency report (TRS-F10.R7) |
| Success | Demand answered with the approved scope |
| Failure and recovery | Requester approves own request: refused (TRS-F06.R5) |
| Back, deep link, session | [return] TRS-S21 |
| Requirements and tests | TRS-F10.R6, R7; TRS-F06.R5 |

#### NAV-GF-0705 — TRS-S24 Grievance form and transparency page → TRS-S18 Policy documents

| Field | Contract |
|---|---|
| Trigger and action | A policy link on the grievance or transparency page; TRS-P54 |
| Actor and context | Anyone, without an account |
| Permission and preconditions | Public |
| Data | Any published version of a policy |
| Validation and rules | TRS-B19, TRS-B20, TRS-B21; every published policy version stays readable with its dates and languages, so that the version a person accepted can always be shown (TRS-F07.R8) |
| System behaviour | Navigation |
| Success | TRS-S18 public reading at `/policies/{policySlug}` |
| Failure and recovery | Missing language: "This text is not available in Hindi yet. You can read it in English." |
| Back, deep link, session | Back to TRS-S24. The form itself accepts a grievance without an account, gives a reference at once and names the officer (TRS-F10.R4, A3) |
| Requirements and tests | TRS-F10.R4; TRS-F10.A3/T3; TRS-F07.R8. OPEN: no acceptance criterion covers public policy reading |

### 5.5 Profile path contracts

These 18 transitions carry every field of §3, in the same form as §5.1 to §5.4. They cover onboarding, the profile and its entries, résumé import and résumés, visibility and the public page, and recommendations. Each field comes from PRO-F01 to PRO-F08, their API operations and the screen specifications. A field the sources do not settle says OPEN. **Status of every contract below: DRAFT CONTRACT — all §3 fields written and joined to canonical IDs; not validated, because no test has run and no permission review has been done.**

Shared facts: every profile write needs an `active` account and acts only on the own profile, so another member's change answers 404 (PRO-F02.A6); no profile field asks for birth date, gender, marital status, religion, caste or identity numbers (PRO-F02.R7); no audience changes until the person confirms it (PRO-F01.R5).

#### NAV-GF-0652 — PRO-S01 Welcome → PRO-S02 My profile

| Field | Contract |
|---|---|
| Trigger and action | Finishing or skipping the welcome steps when the chosen intent is the profile, or when no task brought the person; PRO-P04 saves, skips or dismisses a step |
| Actor and context | New signed-in person |
| Permission and preconditions | `profile.profile.update`, `profile.visibility.manage` on the own profile; account `active` |
| Data | Name, up to 2 intents and up to 10 skills; each step is saved on its own (PRO-F01.R2) |
| Validation and rules | PRO-B01, PRO-B05, PRO-B13, PRO-B24; name 1 to 120 characters |
| System behaviour | No more than 6 steps; every step can be skipped and onboarding left from any step (PRO-F01.R1, R3) |
| Success | PRO-S02 with "Done. Only you can see your profile", or "Signed-in people can now see your experience" if the person confirmed that audience |
| Failure and recovery | A step fails to save: the answer stays with "Try again", and other steps are unaffected. Skipping everything leaves the profile private (PRO-F01.A2) |
| Back, deep link, session | The next visit, on any device, continues at the first open step (PRO-F01.A3). A person who came from another task returns to it instead (PRO-F01.R4, A4) |
| Requirements and tests | PRO-F01.R1–R5; PRO-F01.A1/T1, A2/T2, A3/T3, A4/T4, A5/T5 |

#### NAV-GF-0874 — PRO-S01 Welcome → PRO-S03 Entry form

| Field | Contract |
|---|---|
| Trigger and action | "Add your latest job, course or project" inside a welcome step; PRO-P05, PRO-P08 or PRO-P11 |
| Actor and context | New signed-in person |
| Permission and preconditions | `profile.profile.update`; account `active` |
| Data | One entry with source, status, audience limit and order (PRO-F02.R1) |
| Validation and rules | PRO-B01, PRO-B02, PRO-B03, PRO-B06, PRO-B24, PRO-B32 |
| System behaviour | The entry saves on its own; onboarding continues after it |
| Success | The entry is saved. OPEN: PRO-S03 lists only PRO-S02 as its exit, so the return to the next welcome step is not specified |
| Failure and recovery | As NAV-GF-0307 |
| Back, deep link, session | Leaving keeps the earlier steps (PRO-F01.R2) |
| Requirements and tests | PRO-F01.R2; PRO-F02.R1 |

#### NAV-GF-0875 — PRO-S01 Welcome → PRO-S04 Import a file

| Field | Contract |
|---|---|
| Trigger and action | "Bring in a résumé" inside a welcome step; PRO-P15 starts the import, upload by PLT-F06 |
| Actor and context | New signed-in person |
| Permission and preconditions | `profile.resume.manage` on own data |
| Data | The file only; nothing is written to the profile before the review is saved (PRO-F03.R1) |
| Validation and rules | PRO-B14–B17, PRO-B21; file type checked by content |
| System behaviour | Reading continues while onboarding goes on, and a notice appears when it is ready (PRO-F01 edge cases) |
| Success | PRO-S01: "Your file is still being read. We'll tell you when it's ready." |
| Failure and recovery | As NAV-GF-0308 |
| Back, deep link, session | The review opens later from the notice (PRO-S05) |
| Requirements and tests | PRO-F03.R1, R5; PRO-F01 edge cases |

#### NAV-GF-0307 — PRO-S02 My profile → PRO-S03 Entry form

| Field | Contract |
|---|---|
| Trigger and action | "Add" or "Edit" on a section; PRO-P05–P13 add, change or remove education, experience or items |
| Actor and context | Profile owner |
| Permission and preconditions | `profile.profile.update` on the own profile |
| Data | Entry fields; dates by month and year or by year alone, a current role without an end (PRO-F02.R2) |
| Validation and rules | PRO-B01–B03, PRO-B06, PRO-B24, PRO-B32; end not before start; headline up to 160, summary up to 2,600, description up to 4,000 characters; up to 100 entries per section; links pass the unsafe-link check |
| System behaviour | Changing a verified field asks first, and the mark goes within 10 seconds of the save (PRO-F02.R4) |
| Success | PRO-S03 with the form; on a confirmed job: "Example Ltd confirmed this job. If you change the title or dates, the mark goes until they confirm again." |
| Failure and recovery | "The end date is before the start date." with focus on the end date (PRO-F02.A1). Section full: "You can keep 100 entries here. Remove one to add another." |
| Back, deep link, session | Two tabs on one entry: the second save gets a conflict with both versions (PRO-F02.R8, A5) |
| Requirements and tests | PRO-F02.R1, R2, R4, R8; PRO-F02.A1/T1, A2/T2, A3/T3, A5/T5, A6/T6 |

#### NAV-GF-0314 — PRO-S03 Entry form → PRO-S02 My profile

| Field | Contract |
|---|---|
| Trigger and action | Save or cancel |
| Actor and context | Profile owner |
| Permission and preconditions | As NAV-GF-0307 |
| Data | The saved entry with its status words from PRO-B02 (PRO-F02.R3) |
| Validation and rules | PRO-B02 |
| System behaviour | A suggested entry is added only after the person accepts it (PRO-F02.R6; PRO-P50) |
| Success | PRO-S02 with the entry in place; ordering uses "Move up" and "Move down" (PRO-P14) |
| Failure and recovery | After a current job is saved: "Hide your open-to-work sign from Example Ltd?" A removal can be undone (PRO-P14) |
| Back, deep link, session | Cancel returns without saving |
| Requirements and tests | PRO-F02.R3, R6; PRO-F02.A4/T4 |

#### NAV-GF-0308 — PRO-S02 My profile → PRO-S04 Import a file

| Field | Contract |
|---|---|
| Trigger and action | "Import a résumé or data export"; PRO-P15 |
| Actor and context | Profile owner; adult or teen |
| Permission and preconditions | `profile.resume.manage` on own data |
| Data | The file; a ZIP is limited to 1,000 files and 200 MB unpacked |
| Validation and rules | PRO-B14–B17, PRO-B21; type by content, not by name |
| System behaviour | A file of up to 5 pages is read within 30 seconds for 95 of 100 files (target), and the person may leave meanwhile (PRO-F03.R5); text inside the file is data, never an instruction (PRO-F03.R8) |
| Success | PRO-S05 when reading ends |
| Failure and recovery | Password-protected: "Remove the password and upload again." Scan failed: "This file could not be checked, so it was not opened." Unsafe: "This file is not safe and was deleted." Too large a ZIP: refused and deleted (PRO-F03.A4) |
| Back, deep link, session | The file and the read text are deleted at the times in PRO-B17, also when the import failed (PRO-F03.R6) |
| Requirements and tests | PRO-F03.R5, R6, R8; PRO-F03.A4/T4, A6/T6 |

#### NAV-GF-0315 — PRO-S04 Import a file → PRO-S05 Review import

| Field | Contract |
|---|---|
| Trigger and action | Reading ends; PRO-P16 returns the found items |
| Actor and context | Profile owner |
| Permission and preconditions | Own import |
| Data | Found items with the source text each came from and a "Clear" or "Please check" mark (PRO-F03.R2); the data of PRO-B16 is skipped and its kinds listed (PRO-F03.R4) |
| Validation and rules | PRO-B16 |
| System behaviour | Likely duplicates are found by organization, title or degree and overlapping dates, and never merged without a choice (PRO-F03.R3) |
| Success | PRO-S05: "Nothing is in your profile yet. Check each item." |
| Failure and recovery | Image-only PDF: text recognition is tried and every item is marked "Please check". Same employer and dates: the person is asked (PRO-F03.A2) |
| Back, deep link, session | The notice opens the same review |
| Requirements and tests | PRO-F03.R2–R4; PRO-F03.A2/T2, A3/T3 |

#### NAV-GF-0316 — PRO-S05 Review import → PRO-S02 My profile

| Field | Contract |
|---|---|
| Trigger and action | Save the decisions; PRO-P17 then PRO-P18 writes accepted items, all or none |
| Actor and context | Profile owner |
| Permission and preconditions | Own import |
| Data | Accepted, edited and skipped items |
| Validation and rules | PRO-B14, PRO-B17 |
| System behaviour | All accepted items are saved or none, and a repeated save adds nothing twice (PRO-F03.R7) |
| Success | "5 added, 1 updated, 2 skipped. Your file will be deleted tomorrow." then PRO-S02 |
| Failure and recovery | Save sent twice with the same key: each item exists once (PRO-F03.A5). Discard: PRO-P19 deletes the file |
| Back, deep link, session | Leaving before saving writes nothing (PRO-F03.R1) |
| Requirements and tests | PRO-F03.R1, R7; PRO-F03.A1/T1, A5/T5 |

#### NAV-GF-0317 — PRO-S06 Résumés → PRO-S07 Résumé editor

| Field | Contract |
|---|---|
| Trigger and action | "New résumé" or opening one; PRO-P21 creates, PRO-P22 reads |
| Actor and context | Owner |
| Permission and preconditions | `profile.resume.manage` on own résumés |
| Data | Chosen profile entries; résumé-only wording is marked and never copied to the profile (PRO-F04.R2) |
| Validation and rules | PRO-B18–B21; name 1 to 80 characters; at most 10 pages; one contact method or the platform link |
| System behaviour | Building a résumé never changes the profile (PRO-F04.R1); drafts save 2 seconds after typing stops (PRO-F04.R8) |
| Success | PRO-S07 with the draft |
| Failure and recovery | Limit reached: "You have {limit} résumés. Archive one first." AI draft with an invented fact: not shown, and "No good suggestion this time." (PRO-F04.R7, A4) |
| Back, deep link, session | Another member's résumé ID answers 404 (PRO-F04.A6) |
| Requirements and tests | PRO-F04.R1, R2, R7, R8; PRO-F04.A1/T1, A4/T4, A6/T6 |

#### NAV-GF-0319 — PRO-S07 Résumé editor → PRO-S06 Résumés

| Field | Contract |
|---|---|
| Trigger and action | "Finish" or back; PRO-P25 finishes a version, PRO-P27 makes the file |
| Actor and context | Owner |
| Permission and preconditions | Own draft |
| Data | A finished version with a number, a date and the list of source entry versions (PRO-F04.R3) |
| Validation and rules | PRO-B18–B21 |
| System behaviour | Finished versions cannot change (PRO-F04.R3, A2); PDF with tags and reading order, plus DOCX and plain text (PRO-F04.R6) |
| Success | "Version 4 is ready. It will not change." then PRO-S06 |
| Failure and recovery | File could not be made: the version stays, with "Try again". Deleting a résumé that was sent archives it, and the employer keeps the version sent (PRO-F04.A3) |
| Back, deep link, session | Opened from an application, it returns there |
| Requirements and tests | PRO-F04.R3, R4, R6; PRO-F04.A2/T2, A3/T3, A5/T5 |

#### NAV-GF-0309 — PRO-S02 My profile → PRO-S08 Visibility

| Field | Contract |
|---|---|
| Trigger and action | "Who sees this"; PRO-P28 |
| Actor and context | Profile owner |
| Permission and preconditions | `profile.visibility.manage` on the own profile |
| Data | Audiences per section and entry |
| Validation and rules | As NAV-GF-0114 |
| System behaviour | As NAV-GF-0114 |
| Success | PRO-S08 |
| Failure and recovery | As NAV-GF-0114 |
| Back, deep link, session | Back to PRO-S02 |
| Requirements and tests | PRO-F05.R1, R5 |

#### NAV-GF-0320 — PRO-S08 Visibility → PRO-S09 View as

| Field | Contract |
|---|---|
| Trigger and action | "View as" a kind of reader; PRO-P30 |
| Actor and context | Profile owner |
| Permission and preconditions | Own profile |
| Data | The page as that reader would get it |
| Validation and rules | PRO-F05.R2: the same access check as real readers |
| System behaviour | Read-only preview |
| Success | Nothing visible: "A visitor sees \"not found\"." Current employer: "They see no open-to-work sign and can't find you in candidate search." The frame title names the reader |
| Failure and recovery | OPEN: preview failure state not specified |
| Back, deep link, session | [return] the screen that opened it |
| Requirements and tests | PRO-F05.R2; PRO-F05.A4/T4 |

#### NAV-GF-0321 — PRO-S08 Visibility → PRO-S11 Public page settings

| Field | Contract |
|---|---|
| Trigger and action | "Public page"; PRO-P33 publishes, unpublishes, sets listing and handle; PRO-P34 checks a handle |
| Actor and context | Adult owner |
| Permission and preconditions | `profile.public_page.publish`; adult account `active` with at least a display name; at least one public section |
| Data | Handle, published state, listing choice |
| Validation and rules | PRO-B04, PRO-B07, PRO-B09, PRO-B13, PRO-B22, PRO-B23; handle form, reserved words and uniqueness |
| System behaviour | The page is not listed by search engines unless the person allows it (PRO-F06.R2); an old handle redirects for 12 months and goes to nobody else (PRO-F06.R4) |
| Success | "Your page is live at …/people/asha-rao" |
| Failure and recovery | No public section: "Make at least one section visible to everyone first." Taken: "That name is taken" with 3 free suggestions; two people at once: one gets it (PRO-F06.A3). Reserved: "This name can't be used". Teen account: refused with `account_restricted` (PRO-F06.A6) |
| Back, deep link, session | Back to PRO-S08 |
| Requirements and tests | PRO-F06.R2, R4; PRO-F06.A2/T2, A3/T3, A4/T4, A6/T6 |

#### NAV-GF-0323 — PRO-S11 Public page settings → PRO-S10 Person page

| Field | Contract |
|---|---|
| Trigger and action | "See my page"; PRO-P31 for visitors, PRO-P32 for signed-in readers |
| Actor and context | The owner, then anyone |
| Permission and preconditions | Reading needs no permission; fields follow each audience |
| Data | Only sections and entries whose audience is "public" for visitors who are not signed in (PRO-F06.R1) |
| Validation and rules | PRO-B04, PRO-B09, PRO-B22 |
| System behaviour | Checked or not-checked status in words beside each claim (PRO-F06.R5); main content without scripts (PRO-F06.R6 target) |
| Success | PRO-S10; the owner sees "You're viewing your own page" with an edit link |
| Failure and recovery | Unknown, unpublished, restricted and erased profiles all answer 404 alike: "This page isn't available." (PRO-F06.R3, A5) |
| Back, deep link, session | Shared links open the same page |
| Requirements and tests | PRO-F06.R1, R3, R5; PRO-F06.A1/T1, A5/T5 |

#### NAV-GF-0654 — PRO-S10 Person page → MSG-S04 New message or group

| Field | Contract |
|---|---|
| Trigger and action | "Message"; MSG-P16 asks whether writing is allowed, MSG-P02 writes |
| Actor and context | Signed-in reader |
| Permission and preconditions | The person's contact rules allow it (MSG-P16) |
| Data | Recipient handle |
| Validation and rules | OPEN: MSG contact-rule feature not joined in this increment |
| System behaviour | Contact permission is checked before the form opens |
| Success | MSG-S04 with the recipient, then MSG-S02 |
| Failure and recovery | MSG-S04: "This person does not take message requests." Request limit used: "You can send more requests tomorrow" |
| Back, deep link, session | Back to PRO-S10 |
| Requirements and tests | OPEN: join to the MSG feature's acceptance criteria |

#### NAV-GF-0311 — PRO-S02 My profile → PRO-S13 Recommendations

| Field | Contract |
|---|---|
| Trigger and action | "Recommendations"; PRO-P38 lists, PRO-P39 asks a connection |
| Actor and context | Adult owner |
| Permission and preconditions | Adult; asks only to connected adults who have not blocked each other |
| Data | Received, given and requested recommendations; at most 10 open requests |
| Validation and rules | PRO-B13, PRO-B25–B27 |
| System behaviour | Nothing is shown until the person agrees, and the person cannot change the words (PRO-F08.R2) |
| Success | Empty: "Ask someone who worked with you. You decide whether it's shown." |
| Failure and recovery | Not connected: "You can ask people you are connected with." |
| Back, deep link, session | Back to PRO-S02 |
| Requirements and tests | PRO-F08.R1, R2; PRO-F08.A1/T1 |

#### NAV-GF-0326 — PRO-S13 Recommendations → PRO-S14 Write a recommendation

| Field | Contract |
|---|---|
| Trigger and action | Answering a request to write one; PRO-P40 writes, edits, submits or declines |
| Actor and context | Connected adult writer |
| Permission and preconditions | `profile.recommendation.create`; both adults, connected and not blocked |
| Data | Text 50 to 3,000 characters with the relationship and period |
| Validation and rules | PRO-B25–B27; one recommendation per writer, person and relationship |
| System behaviour | Two submits in two tabs give one recommendation (PRO-F08.A5) |
| Success | "Asha will read this first and decides whether to show it. You can withdraw it at any time." |
| Failure and recovery | Existing one: "Edit the recommendation you already wrote" |
| Back, deep link, session | The notice opens the same form |
| Requirements and tests | PRO-F08.R1; PRO-F08.A5/T5 |

#### NAV-GF-0327 — PRO-S14 Write a recommendation → PRO-S13 Recommendations

| Field | Contract |
|---|---|
| Trigger and action | The person decides on a received text; PRO-P41 shows, hides or asks for a correction; the writer can withdraw with PRO-P42 |
| Actor and context | Profile owner; writer for a withdrawal |
| Permission and preconditions | Own recommendations |
| Data | Decision; a shown text that the writer edits goes back to the person for approval |
| Validation and rules | PRO-B25–B27 |
| System behaviour | A withdrawn text leaves the profile on the next request and search under INT-03 (PRO-F08.R3); recommendations given both ways within 90 days are labelled (PRO-F08.R4); no evidence or skill level comes from a recommendation (PRO-F08.R6) |
| Success | PRO-S13 with the decision applied |
| Failure and recovery | Writer withdraws a shown text: the next page view omits it and the person is told (PRO-F08.A2) |
| Back, deep link, session | A reference shared with one application shows only there (PRO-F08.R5, A3) |
| Requirements and tests | PRO-F08.R3–R6; PRO-F08.A2/T2, A3/T3, A4/T4 |

## 6. Text-only destination resolution

**Status:** RESOLVED at the navigation-row level on 27 December 2026 (UXF-001). Every one of the 405 navigation rows now names a screen ID or a defined tag in both halves. The tags are defined in the [screen specifications](SCREEN_SPECIFICATIONS.md#destination-and-entry-tags).

| Former destination wording | Resolution used | Tag |
|---|---|---|
| A fixed page named in words ("job editor", "course player") | Exact canonical screen ID | none |
| "Next case", "next item", "queue" | Next item of the same queue; the queue screen when none waits | `[next]` |
| "Back", "the page before", "the form" | Browser-history return to the opener with state kept (information architecture §3 rule 4) | `[return]` |
| "—", "confirmation", "reference page" | Terminal result on the same screen | `[stay]` |
| Provider sign-in, partner app, payment or identity provider | External destination with a stated return | `[external]` |
| "Every staff screen", "any task", "object pages" | Listed screen IDs, or `[any]` with the information architecture rule that selects the target | `[any]`, `[staff rail]` |

Every `[external]` hand-off is now listed in [integration specification §7.2](../02-architecture/INTEGRATION_SPECIFICATION.md#72-screen-hand-offs-to-outside-services), keyed by its INT contract and screen. The `EXT-###` family proposed in the first version of this section is not registered in SSOT, so it is not used.

## 7. Required cross-screen decision branches

The edge register is not a substitute for the decision catalogue. The following branches must be made explicit wherever applicable:

- **Identity:** signed-out, existing account, unverified contact, expired challenge, MFA/step-up, suspected takeover, disabled/restricted account and session expiry.
- **Context/access:** personal vs organization context, valid vs revoked membership, role scope, resource ownership, consent state, delegated action, separation of duties and entitlement.
- **Learning:** public vs private course, prerequisite, seat/waitlist, free vs sponsored vs paid, duplicate enrollment, entitlement expiry, offline conflict, assessment retake and withdrawal.
- **Assessment/evidence:** assigned vs unassigned attempt, attempt limit, accommodation, outage, pending/manual grade, integrity hold, appeal, evidence mapping, correction and revocation.
- **Recruitment:** active vs expired job, application eligibility, duplicate application, candidate withdrawal, recruiter conflict, incomplete scorecard, human decision, offer approval, negotiation and expiry.
- **Commerce:** provider success/failure/pending/unknown, duplicate callback, partial/full refund, dispute, payout hold, expired plan and entitlement grace.
- **Trust/support:** report intake, severity/SLA, conflict check, evidence minimization, escalation, moderation outcome, appeal, reversal, reopen and account restriction.
- **External systems:** redirect failure, callback signature/state mismatch, replay, rate limit, degraded provider, data reconciliation and partner exit.

Each branch needs a `DEC-GF-####` identifier or a reference to the existing canonical business decision. A branch without an identified source rule is OPEN, not assumed behavior.

## 8. Validation and gap status

| Check | Current result | Required closure evidence |
|---|---|---|
| Screen ID uniqueness | 405 unique IDs in source census | Repeat uniqueness scan after any ID change |
| Explicit screen-to-screen edge extraction | 927 unique candidate edges from all three row forms (894 exit-declared, 33 entry-declared through the PLT-S01 rule) | Compare source Path text to this register after updates |
| Transition ID uniqueness | 927 IDs in this document; 0 duplicates | Global duplicate-ID scan against repository |
| Entry/exit completeness | 405 / 405 rows name a screen ID or defined tag in both halves | Repeat after any screen change |
| Entry/exit reciprocity | Every entry-declared edge is now in its source's exit row, except the 33 from the PLT-S01 rule; 400 exit edges are not echoed in the destination's entry, which is expected because an entry names the main ways in | RESOLVED (UXF-023) |
| Source permission captured | Source access context copied for every candidate edge | Recheck destination authorization and action permission |
| Trigger/action IDs | Written with API operation IDs for the 90 transitions in §5.1 to §5.5; OPEN elsewhere | Assign stable action ID and exact trigger per branch |
| Preconditions/data/validation | COMPLETE-DRAFT for 90 transitions: 24 sign-in and payment (§5.1), 23 assessment, hiring and support (§5.2), 11 learning and organizations (§5.3), 14 privacy requests (§5.4), 18 profile (§5.5); OPEN for the remainder | Contract fields above and source evidence |
| Failure/recovery | PARTIAL for critical-path examples; OPEN for remainder | Enumerate all branch outcomes, retries, rollback and human handling |
| Notifications and analytics | OPEN | Exact event/recipient/channel/preference/delivery and analytics consent |
| External destination registry | DRAFTED — [integration specification §7.2](../02-architecture/INTEGRATION_SPECIFICATION.md#72-screen-hand-offs-to-outside-services) joins every `[external]` hand-off to its contract; consumer sign-in is INT-62, PROPOSED (UXF-024); none offered at R0 | Owner review; vendor approval under OD-A15 before any provider |
| Mermaid render/accessibility | Render result in the [coverage register](FLOW_COVERAGE_REGISTER.md#4-evidence-status); readability and accessibility NOT RUN | Visual and accessibility review |
| Owner approval | NOT GRANTED | Decision Register update and SSOT acceptance |

## 9. Immediate work queue

1. Complete the remaining transition contracts, grouped by domain. The main sign-in, payment, assessment, hiring, support, learning, organization-creation, privacy-request and profile paths are drafted in §5.1 to §5.5; next are the remaining links of those domains and the other domains.
2. Have the drafted consumer sign-in contract INT-62 reviewed before any vendor is approved under OD-A15; R0 offers none (UXF-024).
3. Split a screen into a separate UIX interface only when it has an independent purpose, permission, lifecycle or navigation semantics; see [flow standards](FLOW_STANDARDS.md).
4. Verify every destination permission and negative authorization test against [Access Control](../02-architecture/ACCESS_CONTROL.md).
5. Join every transition to the parent/child `FLOW-GF`, canonical UJ/JRN/BP, feature, FR/BR, data, INT/EVT, TC and release.
6. Re-run navigation, ID, local-link, anchor and Mermaid rendering checks after synchronized changes.

**Status:** PARTIAL — unique IDs exist for all 927 identified screen-to-screen edges, but only the critical-path examples have draft contracts and none is yet reported as validated.
