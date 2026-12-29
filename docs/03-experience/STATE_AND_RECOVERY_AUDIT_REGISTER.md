# Lifecycle State and Recovery Audit Register

**Document ID:** DOC-STATE-AUDIT-001  
**Status:** DRAFT — cross-domain state object audit plan; no state machine in this register is approved  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Existing state inventory:** [State Transition Index](#8-state-transition-index)  
**Transition contracts:** [Master Screen Transition Catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md)  
**Business decision catalogue:** [Decision Point Catalogue](DECISION_POINT_CATALOGUE.md)

## 1. Purpose and authority

This register connects object lifecycles to the master ecosystem flow and defines the audit scope. The owning feature specifications and FRD remain the canonical source for each object's actual states/transitions. This register does not copy their Mermaid diagrams or silently redefine state labels. The proposed `STATE-GF` IDs identify audit work items, not replacement domain state codes.

The existing index contains 132 feature-specific state diagram blocks and four shared FRD lifecycle diagrams (136 total). None of those diagrams is counted as transition-validated by this register. A diagram count says nothing about invalid transitions, guard rules, actors, side effects, expiry, retry, recovery or terminal outcomes.

## 2. State object inventory

| Audit ID | Object lifecycle | Canonical domain owner | Required distinct state families | High-risk transitions / recovery | Screen and source anchors | Audit status |
|---|---|---|---|---|---|---|
| STATE-GF-0001 | Person account | Identity/profile | Join, verify, active, restricted, reactivated, closure pending, closed | Pending/rejected verification, takeover, deletion hold, recovery, appeal | IDN-S01…IDN-S08; identity-profile feature spec | OPEN — full transition audit required |
| STATE-GF-0002 | Authentication session | Identity/profile | Created, active, step-up required, expired, revoked | Refresh failure, factor loss, suspicious login, replay and session revocation | IDN-S03…IDN-S07; identity-profile feature spec | OPEN — full transition audit required |
| STATE-GF-0003 | Person identity verification claim | Identity / credential | Unverified, pending, verified, limited, rejected, expired, disputed, revoked | Source unavailable, mismatch, manual review and appeal | IDN/PRO/CRD feature specs; issuer/source policy | OPEN — full transition audit required |
| STATE-GF-0004 | Capability application | Identity/profile | Draft, submitted, under review, more information, approved, rejected, withdrawn, suspended, expired | Reviewer conflict, SLA, re-application, appeal and capability expiry | IDN-F05/F06, actor catalogue | OPEN — full transition audit required |
| STATE-GF-0005 | Organization membership | Organization/commerce | Invited, pending, active, limited, suspended, revoked, expired, left | Invitation expired, wrong recipient, transfer, offboarding and pending-work ownership | ORG-S03…ORG-S05; organizations-commerce feature spec | OPEN — full transition audit required |
| STATE-GF-0006 | Role grant / delegation | Identity/profile | Requested, granted, active, narrowed, expired, revoked, denied | Stale scope, self-grant, SoD conflict, delegation expiry and reapproval | IDN-S10…IDN-S13; Access Control | OPEN — full transition audit required |
| STATE-GF-0007 | Organization verification | Organization/commerce | Draft, submitted, pending, verified, limited, more evidence, rejected, appealed, expired, closed | Authority mismatch, stale evidence, ownership change and re-review | ORG-S08…ORG-S09; organizations-commerce feature spec | OPEN — full transition audit required |
| STATE-GF-0008 | Course / learning offering | Learning | Draft, review, revision, approved, published, paused, withdrawn, archived | Rights/quality finding, version supersession, incident takedown and learner continuity | Learning feature spec; LRN screens | OPEN — full transition audit required |
| STATE-GF-0009 | Course version | Learning | Draft, submitted, approved, published, superseded, withdrawn | Version immutable after use; rollback/deprecation and historical access | Learning feature spec | OPEN — full transition audit required |
| STATE-GF-0010 | Enrollment | Learning | Requested, pending entitlement, active, waitlisted, completed, withdrawn, suspended, expired, refunded | Duplicate request, capacity, prerequisite failure, access lapse, refund and appeal | LRN-S03…LRN-S06; learning feature spec | OPEN — full transition audit required |
| STATE-GF-0011 | Lesson progress / sync record | Learning | Not started, in progress, checkpointed, completed, conflict, invalidated | Offline conflict, upload/network failure, cross-device resume and authoritative merge | LRN-S06 and learning feature spec | OPEN — full transition audit required |
| STATE-GF-0012 | Assessment definition/version | Assessment | Draft, review, approved, published, paused, retired | Question/rubric change, integrity review, accessibility and version freeze | ASM-S01…ASM-S07; skills-assessment-credentials feature spec | OPEN — full transition audit required |
| STATE-GF-0013 | Assessment assignment / attempt | Assessment | Assigned, scheduled, ready, in progress, saved, submitted, awaiting grade, final, voided, expired, appealed | Attempt limit, outage, resume, time extension, duplicate submit, integrity hold and retake | ASM-S08…ASM-S15; skills-assessment-credentials feature spec | OPEN — full transition audit required |
| STATE-GF-0014 | Submission / assignment | Learning / assessment | Draft, uploaded, submitted, late, under review, returned, accepted, rejected, withdrawn, appealed | File scan, deadline, reviewer absence, conflict, revision and appeal | LRN-S08…LRN-S09; learning feature spec | OPEN — full transition audit required |
| STATE-GF-0015 | Peer review / evaluation | Learning / assessment | Queued, assigned, accepted, in progress, submitted, overdue, reassigned, invalidated, appealed, closed | Reviewer decline/conflict, anonymity breach, SLA and second review | LRN-S09 and assessment feature spec | OPEN — full transition audit required |
| STATE-GF-0016 | Project and contribution | Projects/portfolio | Draft, active, submitted, published, contributor invited, accepted, disputed, withdrawn, archived | Attribution dispute, IP claim, collaborator exit, source-link revocation and edit conflict | PRJ-S01…PRJ-S09; portfolio-career-mentorship feature spec | OPEN — full transition audit required |
| STATE-GF-0017 | Skill / evidence item | Skills/evidence | Claimed, submitted, corroborated, verified, contested, corrected, expired, revoked, archived | Provenance failure, source correction, skill mapping dispute and downstream disclosure invalidation | SKL-S01…SKL-S05; skills-assessment-credentials feature spec | OPEN — full transition audit required |
| STATE-GF-0018 | Credential | Credentials | Prepared, issued, active, suspended, corrected, renewed, expired, disputed, revoked | Issuer authority expiry, key compromise, holder correction and public status outage | CRD-S01…CRD-S12; credential feature spec | OPEN — full transition audit required |
| STATE-GF-0019 | Portfolio/share grant | Portfolio/career | Private draft, published, shared, narrowed, expired, revoked, archived | Recipient mismatch, consent withdrawal, copied/exported copies and cached search removal | PRJ-S04…PRJ-S06; portfolio feature spec | OPEN — full transition audit required |
| STATE-GF-0020 | Job posting | Jobs/recruitment | Draft, review, published, paused, revised, rejected, expired, closed, removed | Employer verification change, scam report, moderation, reactivation and candidate notification | JOB-S12+ and REC screens; jobs-recruitment feature spec | OPEN — full transition audit required |
| STATE-GF-0021 | Requisition | Recruitment | Draft, approval pending, approved, open, paused, filled, cancelled, closed | Budget/role approval, job version, role expiry and unresolved applicants | REC-S02…REC-S03; recruitment feature spec | OPEN — full transition audit required |
| STATE-GF-0022 | Candidate application | Recruitment | Draft, submitted, received, screening, shortlisted, assessment, interview, offer, hired, rejected, withdrawn, expired, closed | Duplicate, withdrawal, stage dispute, employer closure, no response, candidate privacy and appeal | JOB-S04…JOB-S06; REC-S03…REC-S13 | OPEN — full transition audit required |
| STATE-GF-0023 | Interview / scorecard | Recruitment | Proposed, invited, accepted, scheduled, rescheduled, in progress, completed, scorecard pending, submitted, cancelled, no-show | Conflict, accommodation, calendar/video provider failure and incomplete scoring | REC-S07…REC-S09; ASM-S19 | OPEN — full transition audit required |
| STATE-GF-0024 | Offer | Recruitment | Draft, pending approval, approved, sent, viewed, negotiated, accepted, declined, expired, withdrawn, rescinded | Signer authority, stale approval, negotiation, expiry, candidate withdrawal and legal review | REC-S10…REC-S12; recruitment feature spec | OPEN — full transition audit required |
| STATE-GF-0025 | Subscription / plan | Commerce | Trial, active, renewal pending, past due, grace, upgraded, downgraded, cancellation scheduled, cancelled, expired | Provider failure, price change, seat/usage limit, restore and cancellation effective date | PAY-S01, PAY-S06…PAY-S09 | OPEN — full transition audit required |
| STATE-GF-0026 | Order / payment | Commerce | Created, pending, authorized, captured, failed, unknown, fulfilled, partially fulfilled, reversed, disputed, closed | Provider timeout, idempotency, duplicate callback, amount mismatch and ledger reconciliation | PAY-S02…PAY-S05; payment/ledger rules | OPEN — full transition audit required |
| STATE-GF-0027 | Refund / chargeback | Commerce | Requested, under review, approved, rejected, submitted to provider, pending, refunded, partial, disputed, reversed, closed | Dual control, provider timeout, chargeback, partial fulfillment and entitlement change | PAY-S05 and finance operation specification | OPEN — full transition audit required |
| STATE-GF-0028 | Seller balance / payout | Commerce | Accruing, held, eligible, approved, submitted, paid, failed, reversed, disputed, closed | Tax/identity hold, refund reserve, bank failure and settlement mismatch | PAY-S10…PAY-S12; finance rules | OPEN — full transition audit required |
| STATE-GF-0029 | Support ticket | Trust/support | New, triaged, assigned, waiting on user, waiting internal, escalated, resolved, reopened, closed | SLA breach, duplicate, unsafe attachment, reassignment and satisfaction complaint | TRS-S09…TRS-S12; trust-platform feature spec | OPEN — full transition audit required |
| STATE-GF-0030 | Moderation / trust case and appeal | Trust/support | Reported, triaged, investigating, contained, decided, appealed, under appeal, upheld, varied, reversed, remitted, closed | Urgent risk, false report, conflict of interest, expiry and independent appeal | TRS-S01…TRS-S08; trust-platform feature spec | OPEN — full transition audit required |
| STATE-GF-0031 | Privacy/data-rights request | Identity/privacy | Received, identity verification, scoped, legal review, in progress, processor pending, partially fulfilled, fulfilled, refused with reason, closed | Legal hold, controller dispute, processor failure and backup expiry | IDN-S14…IDN-S24; privacy feature and data architecture | OPEN — full transition audit required |
| STATE-GF-0032 | Partner integration / connection | Platform/integration | Applied, under review, sandbox, approved, enabled, degraded, suspended, revoked, migrating, terminated | Credential rotation, scope change, schema version, webhook replay, outage and data deletion | PLT partner/integration screens; integration specification | OPEN — full transition audit required |
| STATE-GF-0033 | Incident / recovery record | Platform operations | Detected, triaged, declared, contained, mitigated, monitoring, resolved, postmortem, closed | Escalation, status communications, rollback, data integrity check and recurring incident | TRS/PLT ops screens; deployment and observability docs | OPEN — full transition audit required |

## 3. State machine contract

For every state object, complete an authoritative transition record with:

1. Object type, stable entity key, tenant/owner and source-of-truth.
2. Initial state and all named valid states; distinguish object status from account/access/verification/entitlement status.
3. Transition ID, source state, destination state and whether it is reversible.
4. Trigger: user action, authorized staff action, domain event, external callback, scheduled job, timeout or recovery.
5. Initiating actor and any approving actor; exact role, scope, permission, purpose and separation-of-duties rule.
6. Preconditions and guard conditions, including data freshness, version, concurrency and idempotency.
7. State mutation, associated data changes, ledger/evidence side effects and transaction boundary.
8. Notifications/events: recipients, channel, template, preference, timing, deduplication, expiry and failed delivery.
9. Invalid transitions and how a user/system receives a safe denial.
10. Timeouts, expiry, retries, compensation, rollback and manual recovery.
11. Terminal states, reopen/appeal rules, retention/deletion obligations and downstream invalidation.
12. Acceptance criteria and tests, including negative permissions, duplicate event, stale version, race, partial failure and recovery.
13. Evidence of rendered diagram, reviewer, decision status and last verified date.

## 4. Lifecycle invariants

- Each independently governed object has its own lifecycle. A suspended account does not automatically imply a credential is revoked; a canceled subscription does not automatically mean an already-fulfilled order is reversed.
- State changes must be attributable to a user, authorized staff member or bounded system principal.
- A callback is not authoritative until signature, source, scope, replay key, version and expected current state are verified.
- A retry must be safe or must first reconcile the existing transaction. Payments, submissions, applications, offers and destructive actions cannot be duplicated by a browser refresh.
- Expiry, revocation and deletion invalidate future access but do not necessarily erase historical audit or legally retained records.
- A transition with a required human decision cannot be silently inferred from an AI score, risk signal, missing response or timeout unless an approved business rule explicitly allows it.
- Every pending state has an owner, expected next event, timeout/escalation and user-visible explanation.
- Every rejection, suspension, restriction or revocation has a reason code and any applicable remediation/appeal route.
- Every terminal state states whether the process is closed, object archived, data deleted/anonymized, or obligations remain.
- State transitions across domains are coordinated through explicit events/contracts; one object's transition does not silently grant permissions on another object.

## 5. High-priority state transition review queue

| Priority | Lifecycle group | Transitions to inspect first | Failure and recovery required |
|---|---|---|---|
| P0 | Account, session, membership and role grant | Verify, activate, step-up, restrict, revoke, re-grant, offboard, delete | Takeover, wrong tenant, expired factor, stale grant, appeal and data rights |
| P0 | Order, payment, refund, payout and entitlement | Authorize, capture, fulfill, refund, dispute, settle, payout, reverse, expire | Unknown provider result, duplicate event, ledger mismatch, dual control and hold |
| P0 | Evidence, credential and verification | Claim, verify, issue, correct, challenge, expire, revoke, revalidate | Issuer outage, key compromise, source correction, stale cache and downstream disclosure |
| P0 | Job, application, interview and offer | Publish, apply, shortlist, reject, withdraw, interview, offer, accept, expire | Human accountability, candidate notice, role closure, consent and appeal |
| P1 | Course, enrollment, assignment and assessment | Publish, enroll, start, pause, submit, grade, complete, withdraw, retake | Offline resume, time extension, reviewer failure, integrity review and learning continuity |
| P1 | Moderation, support and appeals | Report, triage, contain, decide, notify, appeal, reverse, close | Urgent safety, false positive, conflict, SLA breach and independent review |
| P1 | Data-rights, partner and incident | Request, hold, export/delete, enable, degrade, revoke, recover | Partial processor failure, contract exit, rollback and communication |

## 6. State/decision/transition traceability

A state change must join to one or more `DEC-GF` decision branches, `NAV-GF` navigation transitions where a screen moves, `ACT-GF` action contracts, canonical FR/BR, permission, DATA, INT/EVT, notification, test and release gate. An object transition may have no user-facing screen, but its initiating actor, operational queue and user-visible outcome must still be defined.

## 7. Completion status

| Measure | Count | Status |
|---|---:|---|
| Existing canonical lifecycle diagram blocks | 136 | Indexed; transition audit open |
| Object lifecycle audit items in this register | 33 | Identified and mapped to owner/document family |
| Proposed critical decision contracts | 28 | Draft; canonical BR/test joins open |
| State transitions verified by independent owner | 0 | Not performed |
| Invalid transitions tested | 0 | Not performed |
| Rendered and visually reviewed state diagrams | 0 in this increment | Not performed |
| Formal approval | 0 | Not granted |

**Status:** PARTIAL — this register identifies 33 cross-domain object lifecycles and a transition-audit contract; actual source transition verification, recovery tests, rendering and owner approval remain outstanding.

## 8. State-transition index

Merged from `STATE_TRANSITION_INDEX.md` on 2026-12-29; the status lines below apply to this section only.

**Status:** Source-discovery index · documentation-only · 26 December 2026.  
**Authority:** The nine files under [01-product/features/](../01-product/features/) own business-entity lifecycle diagrams and the state names/transitions. This index deliberately does not copy those diagrams, preventing a second competing source of truth.

### 8.1 Discovered lifecycle diagrams

| Feature specification group | Lifecycle section | State-diagram blocks found | Authoritative source |
|---|---|---:|---|
| Identity and professional profile | IDN / PRO | 9 | [identity-profile.md](../01-product/features/identity-profile.md#idn-identity-and-access) |
| Jobs and recruitment | JOB / REC | 13 | [jobs-recruitment.md](../01-product/features/jobs-recruitment.md#job-job-marketplace) |
| Learning | LRN | 6 | [learning.md](../01-product/features/learning.md#lrn--learning) |
| Skills, assessment and credentials | SKL / ASM / CRD | 17 | [skills-assessment-credentials.md](../01-product/features/skills-assessment-credentials.md#skl--skills-and-evidence) |
| Campus, freelance and ventures | CAM / FRL / VEN | 17 | [campus-freelance-ventures.md](../01-product/features/campus-freelance-ventures.md#cam-early-careers-and-campus) |
| Organizations and commerce | ORG / PAY | 21 | [organizations-commerce.md](../01-product/features/organizations-commerce.md) |
| Projects, career and mentorship | PRJ / CAR / MNT | 9 | [portfolio-career-mentorship.md](../01-product/features/portfolio-career-mentorship.md#prj--projects-and-portfolio) |
| Social, messaging, communities and events | SOC / MSG / COM / EVT | 10 | [social-community-events.md](../01-product/features/social-community-events.md#soc--professional-network) |
| Trust and platform | TRS / PLT | 30 | [trust-platform.md](../01-product/features/trust-platform.md#trs-trust-safety-and-administration) |
| Functional requirements shared lifecycles | FRD §24.1–§24.4 | 4 | [FRD §24](../01-product/FRD.md#24-shared-state-machines) |
| **Total feature-specific** | **22 product domains** | **132** | Nine canonical feature specifications |
| **Total including shared FRD lifecycles** | **22 product domains + shared behaviours** | **136** | Nine feature specifications + FRD |

Arithmetic: 9 + 13 + 6 + 17 + 17 + 21 + 9 + 10 + 30 = **132** feature-specific state-diagram blocks; 132 + 4 shared FRD diagrams = **136** in total.

### 8.2 Shared functional lifecycle models

The [FRD §24](../01-product/FRD.md#24-shared-state-machines) defines four cross-domain lifecycle models: publishable content, bookable things, requests between two parties, and payable things. They apply alongside domain-specific lifecycles, with domain exceptions explicitly overriding or extending shared rules. These four diagrams are counted in the 136 total above.

### 8.3 State lifecycle themes represented

- Identity: account, recovery request, role grant, delegation, data request, guardian link, enterprise sign-in, capability and account lifecycle.
- Profile: public page, import, résumé version, open-to-work, recommendation, and profile-section lifecycle.
- Jobs and recruitment: job posting, application, employer review, referrals, promotions, external postings, requisitions, candidate records, interviews, scorecards, hiring decisions, offers, client engagement, candidate submission, interview adjustment.
- Learning: course, course version, enrolment, submission, peer review, cohort, live session, quality review, learning path, academic programme and aid award.
- Skills/assessment/credentials: skill, taxonomy release, evidence, endorsement, question and assessment version, assignment, attempt, evaluation, execution job, integrity review, interview room, accommodation, credential, verification request, identity check and credential dispute.
- Campus/freelance/ventures: internship terms, placement, log/evaluation, issue, apprenticeship contract, drive, participation, campus relationship/policy, student appeal, placement report, trainee programme, explorer entry, service listing, brief, proposal, contract, milestone, deliverable, change, work review, dispute, venture, member, assumption, founder interest/preferences, incubator application and showcase.
- Organizations/commerce: organization, verification, invitation, membership, unit/batch/student record, import, training recipient, internal opportunity/interest, order, payment attempt, subscription, entitlement, price, seller/payout, refund/dispute, held funds, invoice and accounting period.
- Projects/career/mentorship: project, contribution, source link, portfolio, milestone, feedback, opportunity, goal, plan, interview experience, outcome check-in, mentor, offering, booking, session, programme, participant, match and review.
- Social/events: connection request, post/article, introduction/newsletter, message request, conversation, community, membership, event, registration, competition entry/result.
- Trust/platform: report, moderation case/action, appeal, risk signal, support ticket, access grant, approval request, configuration version, feature flag, policy document, account merge, legal hold, grievance, notification/delivery attempt, recommendation, file/rendition, AI request/policy, connected account/client/webhook, API key, calendar event/meeting room, offline pack, translation, help article and metric definition.

### 8.4 Audit status

| Audit | Result |
|---|---|
| Source discovery | **PASS — 132 blocks located across nine canonical feature-specification groups** |
| State names/transition extraction | **NOT YET AUDITED** — 132 domain-specific and 4 shared diagrams remain in their owning feature/FRD files |
| Invalid-transition inventory | **OPEN** — must be checked against each domain's business rules and entity invariants |
| Actor/permission preconditions | **OPEN** — validate every transition against Access Control and domain permissions |
| Trigger and event attribution | **OPEN** — validate UI, scheduler, external callback and staff triggers |
| Postconditions and side effects | **OPEN** — validate audit, notification, ledger, entitlement, access and derived-evidence side effects |
| Terminal states and recovery | **OPEN** — verify terminal/reopen, expiry, retry, dispute, appeal and deletion behaviours |
| Diagram rendering | Drawn without error; see the [coverage register](FLOW_COVERAGE_REGISTER.md#4-evidence-status) |
| Owner approval | **NOT GRANTED** |

### 8.5 Required transition audit record

For each lifecycle diagram, the audit must record: entity/lifecycle ID; initial state; each transition; trigger; initiating and approving actor; permission/scope/consent preconditions; guard/business-rule ID; state update; postconditions/side effects; notification; invalid transition; timeout/expiry; retry/recovery; terminal states; and source link. A Mermaid state diagram that omits any of these is not automatically complete.

### 8.6 Related documentation

[User-flow coverage register](FLOW_COVERAGE_REGISTER.md) · [Flow standards](FLOW_STANDARDS.md) · [Access Control](../02-architecture/ACCESS_CONTROL.md) · [Business Rules](../01-product/BUSINESS_RULES.md) · [BRD process flows](flows/cross-role-business-processes.md)
