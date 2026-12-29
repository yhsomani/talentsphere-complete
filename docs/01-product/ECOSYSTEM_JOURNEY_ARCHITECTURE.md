# Ecosystem Journey Architecture

**Document ID:** DOC-JOURNEY-002  
**Status:** PROPOSED — first-pass journey discovery  
**Owner:** Product + Experience Architecture  
**Related:** [User Journey Catalogue](./USER_JOURNEYS.md), [Screen Inventory](../03-experience/SCREEN_INVENTORY.md), [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Purpose and relationship to existing journeys

This document adds a greenfield lifecycle and cross-role discovery layer. It does not claim the journeys below have been validated with users. The existing 27 narrative journeys in USER_JOURNEYS.md remain the current canonical journey source until the owner approves consolidation. New journey IDs in this file are proposed additions; avoid duplicating an existing UJ journey. Where an existing UJ already covers the intent, extend it rather than create another competing truth.

Journey architecture is organized around a person's lifecycle, an organization's lifecycle, the evidence lifecycle and the platform's operating lifecycle. The journey is the end-to-end business outcome; a screen sequence is only one manifestation of it.

## 2. Complete journey contract

Every approved journey must document these fields. A blank field must be marked NOT APPLICABLE with rationale or OPEN with an owner; omission is not acceptance.

| # | Required field | Minimum content |
|---|---|---|
| 1 | Start condition | Trigger, initiating event and current lifecycle state |
| 2 | Participants | Person, organization roles, staff and system actors |
| 3 | Intent | User goal and business outcome |
| 4 | Preconditions | Eligibility, identity, status, consent, data and dependencies |
| 5 | Entry point | Link, notification, dashboard, search, API, invitation or offline support |
| 6 | Screens | Stable screen IDs and surface/context |
| 7 | Actions | User/system actions and action IDs |
| 8 | System responses | State, data, audit, calculations, side effects and confirmation |
| 9 | Decisions | Decision owner, rules, thresholds and explanation |
| 10 | Business rules | Authoritative rule IDs |
| 11 | Alternative routes | Optional, assisted, delegated, offline and exception routes |
| 12 | Failure scenarios | Validation, network, vendor, abuse, concurrency and policy failures |
| 13 | Recovery | Retry, resume, correction, rollback, support or appeal |
| 14 | Notifications | Recipient, channel, timing, preference, content and deduplication |
| 15 | Permissions | Role, resource, tenant, relationship, purpose and entitlement |
| 16 | Data changes | Entity, owner, lifecycle, retention and audit |
| 17 | Completion | Explicit success, rejection, cancellation, expiry or terminal state |
| 18 | Exit | Destination, next actor or safe close |
| 19 | Traceability | Requirements, features, decisions, risks and integrations |
| 20 | Verification | Acceptance criteria, test scenarios, analytics and release gate |

## 3. Proposed journey inventory

### 3.1 Individual and personal account lifecycle

| ID | Journey | Trigger / actors | Required terminal outcomes and exception coverage | Features |
|---|---|---|---|---|
| JRN-001 | Anonymous discovery to informed registration | Visitor, prospect | Register, continue anonymously, decline, or exit; disclose value, price, data use and eligibility before commitment | IDN-F01, PLT-F03 |
| JRN-002 | Registration, account verification and recovery | Prospect, identity system, support | Active, pending, rejected or abandoned; wrong email/phone, recycled number, lost factor, takeover and accessible recovery | IDN-F01, IDN-F02, IDN-F04 |
| JRN-003 | Onboarding, goal and preference capture | New account, personalization service | Complete, skip optional steps, resume or delete draft; no forced sensitive data or fabricated skill claims | PRO-F01, CAR-F01 |
| JRN-004 | Person activates multiple capabilities | Learner, instructor, mentor, creator | Approved, pending, rejected, suspended, withdrawn or expired; role-specific terms and appeal | IDN-F05 |
| JRN-005 | Personal/organization context switch | Member, owner/admin | Switch, deny, request grant or return to personal context; stale/revoked role and wrong-tenant handling | IDN-F05 |
| JRN-006 | Profile visibility and audience sharing | Person, viewer, verifier | Share, narrow, expire or revoke; preview what recipients can see and propagate cache/search changes | PRO-F05 |
| JRN-007 | Personal data access, correction and export | Data subject, privacy ops, processors | Verified request, export delivered, correction completed, narrowed scope, legal hold or reasoned refusal | IDN-F08 |
| JRN-008 | Account restriction, suspension, appeal and reactivation | Person, trust team, appeal reviewer | Restricted, upheld, reversed, expired or reinstated; preserve data rights and due process | TRS-F02, TRS-F03 |
| JRN-009 | Account closure and deletion | Person, privacy ops, system processors | Cancel during allowed period, export, delete, anonymize or retain legally required records; prove downstream propagation | IDN-F08 |
| JRN-010 | Accessibility accommodation and assisted support | Person, support and accessibility team | Accommodation delivered, alternative route offered or limitation escalated; protect sensitive accommodation data | none |

### 3.2 Learn, practise, demonstrate and verify

| ID | Journey | Trigger / actors | Required terminal outcomes and exception coverage | Features |
|---|---|---|---|---|
| JRN-011 | Career goal to skill gap and development plan | Learner/professional, skills service | Plan accepted, edited, dismissed or reset; explain missing evidence and uncertain inferences | CAR-F01, CAR-F02, CAR-F03 |
| JRN-012 | Learning discovery and course selection | Learner, issuer/provider | Enrol, save, compare, choose external provider or exit; price, prerequisites, rights and quality status | LRN-F01, LRN-F02 |
| JRN-013 | Course authoring, review and publication | Author, reviewer, organization | Draft, review, revision, publish, reject, archive or takedown; versioning, accessibility and IP | LRN-F11, LRN-F12 |
| JRN-014 | Cohort and instructor-led learning | Learner, instructor, coordinator | Enrol, attend, complete, withdraw or transfer; schedule change, waitlist, absence and accommodation | LRN-F08, LRN-F09 |
| JRN-015 | Learning delivery and progress recovery | Learner, content provider | Complete, resume, download where licensed, sync offline progress or recover; media/vendor/network outage | LRN-F03 |
| JRN-016 | Assignment, rubric and peer review | Learner, reviewer, instructor | Submitted, late, returned, graded, appealed or withdrawn; reviewer conflict and anonymous review leakage | LRN-F05 |
| JRN-017 | Practical project and contribution attribution | Team members, reviewer | Accepted, revised, disputed or withdrawn; authorship, contribution, IP, source artifacts and team exit | PRJ-F04, PRJ-F05 |
| JRN-018 | Assessment creation, delivery and integrity | Author, test taker, proctor/monitor | Scheduled, started, saved, submitted, expired, voided or appealed; accommodation, outage, suspected misconduct | ASM-F05, ASM-F06, ASM-F07 |
| JRN-019 | Skill validation and evidence issuance | Person, assessor, issuer | Issued, pending, failed, expired, corrected, disputed or revoked; evidence criteria and issuer authority | ASM-F08, CRD-F02 |
| JRN-020 | Credential exchange and verification | Holder, issuer, verifier | Share, verify, reject, revoke or expire; selective disclosure, unavailable issuer and status endpoint failure | CRD-F03 |
| JRN-021 | Evidence correction, dispute and revocation | Holder, source, issuer, reviewer | Corrected, upheld, revoked, withdrawn or unresolved; downstream users are notified proportionately | none |
| JRN-022 | Portfolio assembly and external import | Person, source platform | Import, map, exclude, publish or revoke; source validation, duplicates, ownership and license restrictions | PRO-F04, PRO-F03 |

### 3.3 Career, opportunities and hiring

| ID | Journey | Trigger / actors | Required terminal outcomes and exception coverage | Features |
|---|---|---|---|---|
| JRN-023 | Career exploration and role comparison | Person, career adviser | Choose target, save alternatives or exit; distinguish inference from labour-market evidence | CAR-F04 |
| JRN-024 | Job/internship search and quality evaluation | Candidate, employer, moderation | View, save, report, apply or exit; scam signals, expired roles, misleading terms and accessibility | JOB-F03, JOB-F01 |
| JRN-025 | Employer onboarding and verification | Employer, verification analyst | Verified, limited, rejected, appealed or closed; beneficial ownership and representative authority where required | ORG-F01, ORG-F05 |
| JRN-026 | Requisition design and job publication | Hiring manager, recruiter | Draft, approve, publish, pause, revise, close or reject; pay range, location, accommodations and legal terms | REC-F01, JOB-F01 |
| JRN-027 | Candidate application and status lifecycle | Candidate, recruiter, system | Submitted, withdrawn, screened, shortlisted, rejected, offered, hired or closed; status accuracy and message history | JOB-F05, REC-F02 |
| JRN-028 | Structured assessment and interview | Candidate, interviewer, panel | Invited, accommodated, completed, scored, rescheduled or appealed; conflict, no-show and technical failure | REC-F04, REC-F05, REC-F06 |
| JRN-029 | Offer, acceptance, rejection and onboarding handoff | Candidate, employer, HR | Offered, negotiated, accepted, declined, expired or withdrawn; secure documents and clear next responsibility | REC-F07 |
| JRN-030 | Candidate feedback and decision challenge | Candidate, recruiter, appeal reviewer | Feedback delivered, correction, procedural appeal or closure; no disclosure of another candidate's information | REC-F06 |
| JRN-031 | Post-hire outcome and evidence update | Employee, employer, individual | Consented update, declined, disputed or expired; no employer-controlled personal evidence | none |

### 3.4 Organization, institution and expert lifecycles

| ID | Journey | Trigger / actors | Required terminal outcomes and exception coverage | Features |
|---|---|---|---|---|
| JRN-032 | Organization setup, verification and policy | Owner, verifier, billing admin | Draft, verified, limited, rejected, appealed or closed | ORG-F01, ORG-F02, ORG-F05 |
| JRN-033 | Membership invitation, grant, review and offboarding | Owner, admin, member | Accepted, declined, expired, revoked or transferred; pending work and audit | ORG-F03 |
| JRN-034 | Institution cohort and placement programme | Placement officer, faculty, learner, employer | Programme complete, deferred or withdrawn; roster error, consent issue and placement dispute | ORG-F07, CAM-F05 |
| JRN-035 | Enterprise workforce skills and internal mobility | L&D, manager, employee | Plan, enrolment, skill review, opportunity move or opt-out; employee privacy and manager scope | ORG-F09, ORG-F10 |
| JRN-036 | Instructor/mentor onboarding and quality lifecycle | Expert, verifier, learner, support | Approved, active, paused, remediated or exited; safeguarding, conflicts, conduct and appeal | MNT-F01, LRN-F13 |
| JRN-037 | Paid service engagement and dispute | Client, expert, finance, support | Proposal, contract, delivery, acceptance, cancellation, refund or dispute; custody and provider dependencies | MNT-F03, MNT-F05 |
| JRN-038 | Community and event lifecycle | Owner, organizer, member, moderator | Publish, attend, cancel, moderate, report or close; unsafe attendee and access needs | COM-F01, EVT-F01 |
| JRN-039 | Partner onboarding and integration operation | Partner admin, developer, security | Approved, sandbox, enabled, degraded, suspended or terminated; scopes, keys, version and data return | PLT-F10 |

### 3.5 Commerce, support and platform operations

| ID | Journey | Trigger / actors | Required terminal outcomes and exception coverage | Features |
|---|---|---|---|---|
| JRN-040 | Plan selection and subscription lifecycle | Buyer, billing system | Trial, active, upgrade, downgrade, past due, canceled or expired; price change, tax and entitlement transition | PAY-F04 |
| JRN-041 | Order, payment, refund and settlement | Buyer, seller, provider, finance | Authorized, captured, fulfilled, refunded, partially refunded, disputed, settled or failed; idempotency and reconciliation | PAY-F02, PAY-F03 |
| JRN-042 | Payout, withholding and month-end reconciliation | Seller, finance, provider | Eligible, held, paid, reversed or disputed; identity, tax, sanctions and ledger mismatches | PAY-F07, PAY-F08 |
| JRN-043 | Support request and escalation | Any user, support agent | Solved, referred, pending, reopened or appealed; service outage and vulnerable-user prioritization | TRS-F05 |
| JRN-044 | Report, moderation, investigation and appeal | Reporter, subject, moderator, reviewer | Triage, contain, investigate, action, appeal, reverse or close; preserve evidence and avoid retaliation | TRS-F02, TRS-F03 |
| JRN-045 | Fraud/risk detection and human adjudication | Risk signal, investigator, affected user | Monitor, challenge, restrict, release or sanction; false positive, evidence and appeal | TRS-F04 |
| JRN-046 | Privacy complaint, legal hold and regulatory response | Data subject, privacy/legal ops | Verified, scoped, completed, held, referred or refused with rationale; clock and audit | TRS-F10 |
| JRN-047 | Incident detection, communication and recovery | Monitoring, on-call, affected users | Contained, restored, postmortem and follow-up; degraded mode, data integrity and customer notice | PLT-F01, TRS-F09 |
| JRN-048 | Vendor outage, replacement and exit | Vendor, operations, data owner | Failover, degraded service, migration, contract exit or termination; data export and deletion proof | none |
| JRN-049 | Analytics/experiment approval and review | Product analyst, privacy and governance | Approved, limited, stopped or invalidated; consent, cohort size, bias and causal claims | PLT-F09 |
| JRN-050 | Release, rollback and customer communication | Product, operations, support, owner | Approved, staged, paused, rolled back or closed; migration not in scope here, backward compatibility and support readiness | none |

The Features column (GAP-516) maps each journey to the features that most directly support it. It is a navigation aid, not a coverage claim: "none" means no feature was identified, and "not yet mapped" means the journey has not been reviewed.

## 4. Journey dependencies and no-dead-end rule

Every journey links to preceding and following journeys. Examples:

- Learning completion is not a career outcome until a learner can inspect its evidence, correct it, share it and use it in an opportunity workflow.
- Rejection is not a complete hiring outcome until the candidate is notified, the record is accurate and a challenge route exists where policy allows.
- A moderation action is not complete until the subject is notified appropriately, appeal rights are defined, and the reporter's safety is considered.
- A paid transaction is not complete at payment success; fulfillment, refund, settlement, payout and reconciliation states must be accounted for.
- Account deletion is not complete when a database row is removed; relevant indexes, processors, exports, backups, legal holds and audit references need distinct handling.

## 5. Traceability requirements

The traceability chain is:

`USER → PERSONA → ACCOUNT → ROLE/CONTEXT → JOURNEY → SCREEN → ACTION → FEATURE → FR/NFR → BR → PERMISSION → DATA → INT/EVT → ANALYTIC → TC → RELEASE`

Not every link is one-to-one. The matrix must preserve explicit many-to-many relationships without copying requirements into multiple authoritative files.

## 6. Open completeness conditions

- Existing narrative journey steps must be upgraded to the 20-field contract before claiming completion.
- Every one of the proposed journeys must receive owner review and map to stable screen/action IDs.
- Per-control interactions, overlays, notifications, external actors and failure states are not enumerated exhaustively by this discovery inventory.
- Journey IDs must be reconciled with the existing USER_JOURNEYS.md before adoption.
- Test IDs and actual test results must not be invented or reported as run.
