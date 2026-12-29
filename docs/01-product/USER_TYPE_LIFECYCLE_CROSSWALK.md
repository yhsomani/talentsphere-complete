# User-Type and Role Lifecycle Crosswalk

**Document ID:** DOC-ROLE-LIFECYCLE-001  
**Status:** DRAFT — complete actor crosswalk baseline; individual action/permission contracts remain open  
**Parent flow:** [Master Ecosystem Flow](../03-experience/MASTER_ECOSYSTEM_FLOW.md)  
**Actor source:** [User Type and Role Catalogue](USER_TYPE_AND_ROLE_CATALOG.md)  
**Permission authority:** [Access Control](../02-architecture/ACCESS_CONTROL.md)  
**Screen authority:** [Screen Specifications](../03-experience/SCREEN_SPECIFICATIONS.md) and the nine files it indexes

## 1. Scope and interpretation

This document turns every actor entry in the current actor catalogue into a lifecycle route. It does not collapse persona, account type, capability, role, membership, permission, verification, subscription, entitlement or system principal.

Current source counts:

- 42 human user-type/persona records: USER-001…USER-042.
- 12 organization types: ORG-001…ORG-012.
- 22 organization role records: ROLE-ORG-001…ROLE-ORG-022.
- 15 platform staff role records: ROLE-STAFF-001…ROLE-STAFF-015.
- 14 system/machine actors: SYS-001…SYS-014.

The 42 user-type records include people who may later act as organization members, staff, partners or external suppliers. Do not sum personas and roles as if they were unique people. Organization and platform roles may be held by the same person, but each task must use one explicit context.

**Taxonomy:** the counts here come from the proposed catalogue, not from the authorization model. [User type and role catalogue §10](USER_TYPE_AND_ROLE_CATALOG.md#10-relation-to-the-authorization-model) joins every record to [Access Control](../02-architecture/ACCESS_CONTROL.md) and names the nine records with no equivalent. This crosswalk grants no permission.

## 2. Universal lifecycle stage contract

A lifecycle record must address all 20 stages. Applicability is recorded as:

- **Y** — required for this actor.
- **C** — conditional; the trigger and rule must be stated.
- **N/A** — not meaningful for this actor, with rationale.
- **BLOCKED** — cannot be activated until a policy, legal, safety or owner decision exists.

| Stage | Code | Required behavior |
|---|---|---|
| 1. Discovery | L01 | How the actor learns the product exists and understands the relevant purpose/limits |
| 2. Entry point | L02 | Public page, invitation, organization workspace, staff portal, API or operational event |
| 3. Registration / invitation | L03 | Account, organization, employment, partner or machine-principal registration; token/authority binding |
| 4. Authentication | L04 | Appropriate identity assurance, session lifecycle, MFA/step-up and recovery |
| 5. Onboarding | L05 | Terms, purpose, safety, accessibility, workspace and task-specific instructions |
| 6. Profile / principal record | L06 | Minimum personal, organization, supplier or workload record; source/provenance |
| 7. Verification | L07 | Verify only claims and identities relevant to risk; distinguish pending/failed/expired/revoked |
| 8. Role / capability activation | L08 | Approved capability plus scoped role grant; no implicit permissions |
| 9. Dashboard / workspace | L09 | Role/context-specific landing, assigned work and allowed status view |
| 10. Navigation | L10 | Global, contextual, direct, notification and back/deep-link paths |
| 11. Primary activities | L11 | Main purpose and state-changing tasks |
| 12. Alternative activities | L12 | Optional, assisted, delegated, read-only and offline/low-bandwidth alternatives |
| 13. Cross-role interaction | L13 | Handoffs, assignment, collaboration, review, consent and counterpart actions |
| 14. Notifications | L14 | Event, authorized recipient, channel, preference, timing, deduplication and failure |
| 15. Payments / entitlements | L15 | Buyer/seller, plan, grant, entitlement or explicitly N/A |
| 16. Settings | L16 | Preferences, security, notification, organization, data and account controls |
| 17. Restriction / suspension | L17 | Eligibility, policy and risk restriction; permitted read/appeal/support access |
| 18. Recovery | L18 | Retry, resume, correction, re-verification, human support or appeal |
| 19. Reactivation | L19 | Reinstatement, re-approval, re-grant and renewed verification after expiry/restriction |
| 20. Closure / deletion / decommission | L20 | Account/capability/membership/partner/principal closure; data rights, obligations and audit retention |

## 3. Human user-type lifecycle crosswalk

The rows below are the role-specific lifecycle entry map. The 20-stage contract in §2 applies to each row; the role-specific exceptions in the final column override only where stated. Flow IDs resolve to the [master child-flow index](../03-experience/MASTER_ECOSYSTEM_FLOW.md#5-child-flow-index).

| User ID | User type | Lifecycle / main flow IDs | Entry and activation | Primary workspace / outcomes | Restrictions, recovery and exit conditions |
|---|---|---|---|---|---|
| USER-001 | Anonymous visitor | FLOW-GF-001 | Public landing/search/referral; no account required for permitted public read | Public discovery, public job/course/skill pages, credential check, public report | No private save/apply/enroll/transaction; protected action gates to FLOW-GF-002; neutral rate limits; exit by leaving public session |
| USER-002 | Prospective learner | FLOW-GF-001, 002, 003, 004, 006, 007 | Public learning discovery → join or guest preview → verify contact → learner capability where required | Course/path discovery, compare, enrollment, learning home, skill/evidence and portfolio | Can defer optional profile fields; failed verification/payment preserves safe draft; account export/closure via FLOW-GF-014 |
| USER-003 | School-age learner | FLOW-GF-001, 002, 003, 004, 006, 014 | **BLOCKED unless age eligibility, lawful basis and safeguarding are explicitly approved**; supervised/minor state is not an ordinary adult account | Only approved age-appropriate learning and safety surfaces if enabled | No adult-only paid services, unrestricted messaging or employer disclosure by default; guardian authority is narrow and reviewable; appeal/support and deletion rules require counsel |
| USER-004 | Higher-education student | FLOW-GF-002, 003, 004, 006, 007, 009, 012 | Institution invitation or individual join; student/institution relationship and purpose notice | Learning, cohorts, projects, skill evidence, portfolio, community and placement | Institution membership does not own personal account; revoke institutional access on exit; student data sharing is scoped; support and correction route |
| USER-005 | Final-year student | FLOW-GF-002, 003, 004, 006, 007, 008, 009 | Campus/placement invitation, public discovery or direct join; age and institution checks apply | Learning readiness, assessment, projects, portfolio, internships, applications and placement | Application withdrawal, exam accommodation/appeal, placement dispute and institution offboarding must not erase personal evidence |
| USER-006 | Graduate / early-career candidate | FLOW-GF-002, 003, 006, 007, 008, 014 | Public opportunity or evidence discovery → adult account → candidate capability | Skills, credentials, portfolio, saved jobs, applications, interviews and outcomes | Candidate controls each evidence disclosure; job scam/report, rejection/withdrawal and account recovery paths remain available |
| USER-007 | Career switcher / returner | FLOW-GF-002, 003, 004, 006, 007 | Career goal/referral → profile and goal onboarding | Role comparison, transferable skill evidence, gap plan, learning, projects and opportunities | Inferred gaps must be explainable and challengeable; no adverse employment decision from inferred profile; account rights persist on exit |
| USER-008 | Working professional | FLOW-GF-002, 003, 004, 006, 007, 009, 012 | Personal join or employer SSO/invitation; personal and employer contexts remain separate | Learning, evidence, portfolio, networking, external and internal mobility | Employer sees only authorized workforce records; internal applications and manager visibility follow distinct permissions; offboarding returns person to personal context |
| USER-009 | Independent practitioner | FLOW-GF-002, 003, 005, 006, 007, 010, 011 | Individual onboarding and capability applications; seller identity/verification when paid work is enabled | Portfolio, projects, services, contracts, mentoring or creator workspace | Service marketplace is gated by commercial/legal approval; disputes, refunds, payout holds and tax/identity verification have separate states |
| USER-010 | Learner with accessibility needs | FLOW-GF-001…FLOW-GF-014 as relevant | Same entry/identity paths; accessible onboarding and optional accommodation request | All eligible surfaces with equivalent outcomes and alternate input/output modes | Accommodation details are minimized and purpose-limited; no loss of eligibility for declining disclosure; accessible support, recovery and settings apply throughout |
| USER-011 | Low-bandwidth / mobile-first user | FLOW-GF-001, 002, 004, 006, 007, 013 | Mobile/public entry; account onboarding may be deferred until protected task | Responsive discovery, resumable learning, offline-tolerant progress and compact evidence review | Stale sync conflict is explicit; no success display before server confirmation; retry/cancel/return paths preserve safe local work |
| USER-012 | Instructor / course author | FLOW-GF-003, 004, 005, 006, 011, 013 | Instructor capability application/invitation, identity and qualification review | Authoring, course versions, assessment/rubrics, learner/cohort operations, quality queue, earnings | Cannot self-approve high-risk content or credential issue; rejected drafts remain revisable; learner complaints/refunds and suspension/appeal routes apply |
| USER-013 | Mentor / coach | FLOW-GF-003, 006, 010, 011, 013 | Mentor application, identity/expertise verification and scope declaration | Availability, booking/assignment, session room, feedback, history and payouts | Conflict/safeguarding checks, cancellation/no-show, complaint/appeal, payout hold and deactivation required |
| USER-014 | Assessor / reviewer | FLOW-GF-003, 006, 010, 013 | Assigned by issuer/provider/employer or institution; verify competence and rubric authority | Assigned grading/review queue, submission detail, scorecard and feedback | Review only assigned scope; conflict recusal; rubric/version frozen; no review of own appeal; correction and second review route |
| USER-015 | Credential issuer | FLOW-GF-003, 006, 013, 015 | Issuer organization verification and issuer-scope grant | Credential template/criteria, issue register, correction, renewal and revocation | Issuer authority, key/credential status and scope must be current; independent dispute route; cannot claim regulated recognition beyond evidence |
| USER-016 | Credential verifier | FLOW-GF-001, 006 | Public verification URL or holder-authorized request; no account for permitted public check | Public status/issuer/scope result or consented verification response | No holder profile/private data disclosure; unavailable/revoked/expired issuer status is distinct; verification queries are rate-limited and audited as required |
| USER-017 | Creator / publisher | FLOW-GF-003, 005, 006, 012, 013 | Creator capability plus content-rights and identity onboarding | Content/project authoring, publishing, audience, community and rights management | Rights review, moderation and appeals; draft/unpublished/withdrawn/versioned content remains distinct; takedown does not rewrite evidence history |
| USER-018 | Freelancer / consultant | FLOW-GF-003, 006, 007, 010, 011, 013 | Adult seller/client onboarding, scope and contract eligibility | Portfolio, proposal, contract/workspace, milestones, invoice, acceptance and payout | Engagement and payment are separately stateful; client dispute, cancellation, refund and payout hold; marketplace activation gated |
| USER-019 | Founder / startup operator | FLOW-GF-003, 008, 009, 011, 013 | Create/verify startup organization; owner role then scoped team grants | Organization dashboard, members, requisitions, hiring pipeline, workforce and billing | Verification is not a trust guarantee; sensitive finance/HR permissions separated; owner transfer and organization closure require explicit process |
| USER-020 | Small-business owner | FLOW-GF-003, 008, 011, 013 | Organization setup, representative verification and plan/entitlement check | Simplified job creation, pipeline, interviews, offers and billing | Job moderation/verification, expired jobs, candidate notifications, refunds and account support; no bypass of hiring safeguards |
| USER-021 | Recruiter / talent acquisition specialist | FLOW-GF-003, 008, 013 | Organization membership and requisition-scoped grant | Hiring home, requisition, pipeline, candidate review, communication and offer prep | Cannot access unassigned tenant/candidate data; rejection requires exact permission/reason; revoked mandate closes active access |
| USER-022 | Hiring manager | FLOW-GF-003, 008, 013 | Employer organization role grant on assigned requisition | Role requirements, candidate packet, interview panel, decisions and offer approval | Human decision accountability, conflict checks, criteria and reason codes; no sole automated adverse decision |
| USER-023 | Interviewer / panel member | FLOW-GF-003, 008, 013 | Named interview assignment and step-specific scope | Interview room, minimized candidate packet and own scorecard | Cannot browse other candidates or see private independent scores before permitted reveal; no decision/offer authority by default |
| USER-024 | Talent sourcer / agency recruiter | FLOW-GF-003, 008, 013 | Agency verification plus active client mandate | Agency workspace, scoped search, candidate relationship and assigned requisitions | Client/tenant boundary; mandate and candidate disclosure; expired/revoked mandate blocks data; no use outside client purpose |
| USER-025 | Employee / internal candidate | FLOW-GF-002, 003, 004, 006, 007, 009 | Employer invitation/SSO plus personal identity; separate personal and work context | Workforce learning, evidence, internal roles, development and mobility | Manager visibility follows scoped policy; internal application privacy; employer exit revokes membership but not personal account |
| USER-026 | People / HR administrator | FLOW-GF-003, 008, 009, 011, 013, 014 | Organization verification and HR/privacy scope grant | Members, policies, workforce records, integrations and approved reports | No default private-message/evidence access; sensitive action and data export need distinct permissions, purpose and audit |
| USER-027 | L&D / workforce development leader | FLOW-GF-003, 004, 006, 009, 011 | Organization L&D scope and approved programme | Skills planning, course/programme assignment, aggregate progress and outcomes | Individual learning evidence requires purpose/scope; employee opt-out and privacy boundaries; plan/entitlement limits separate |
| USER-028 | Line manager | FLOW-GF-003, 006, 009 | Assigned team and manager grant | Team development plan, allowed skill evidence and internal opportunities | No unrestricted personal portfolio access; team assignment/authority expires on role change; sensitive concerns go to HR/support |
| USER-029 | Institution leader / dean | FLOW-GF-003, 009, 011, 013, 014 | Institution verification, delegated leadership scope | Programme oversight, policy, outcomes and aggregate reporting | Student-level access is purpose-bound; public reporting aggregates; legal/record duties and authority must be verified |
| USER-030 | Placement / career services officer | FLOW-GF-003, 007, 008, 009, 013 | Institution membership and cohort/placement grant | Cohorts, opportunity distribution, student consent, applications and placement outcomes | No blanket candidate disclosure; employer sharing is purpose-specific; complaint, withdrawal and placement dispute route |
| USER-031 | Faculty / academic coordinator | FLOW-GF-003, 004, 006, 009, 013 | Course/cohort assignment and teaching role grant | Course workspace, attendance/cohort, assessment, rubric and learner feedback | Access only enrolled/assigned learners; rubric changes versioned; appeals reviewed by separate actor |
| USER-032 | Student success / programme advisor | FLOW-GF-003, 009, 013 | Verified institution affiliation and narrowly scoped custom role | Learner outreach and permitted progress signals; no case or task queue (role catalogue §10.6) | Sensitive signals are not definitive judgments; minimum necessary access, reason logging and escalation; no hidden adverse intervention |
| USER-033 | Training-provider administrator | FLOW-GF-003, 004, 005, 006, 011, 013 | Provider identity, seller and issuer verification as applicable | Catalogue, programmes, learners, instructors, payments and reports | Provider claims/credentials bounded by issuer authority; refund, rights, quality and suspension processes |
| USER-034 | Community owner / moderator | FLOW-GF-003, 012, 013 | Community owner verification and assigned moderation scope | Community settings, member queues, content review and appeals handoff | Owner and moderator roles separated; no silent enforcement; conflict and appeal paths; member safety and case audit |
| USER-035 | Event organizer / facilitator | FLOW-GF-003, 012, 011, 013 | Organizer capability or organization role, venue/provider checks as relevant | Event editor, registration, attendance, communication and follow-up | Cancel/refund, accessibility, attendee safety and moderation; participant data limited to event purpose |
| USER-036 | Guardian / authorized supporter | FLOW-GF-002, 003, 014 | **BLOCKED/CONDITIONAL** on legal eligibility, verified authority and active dependent link | Narrow consent/safeguarding panel only where permitted | No default message, assessment-answer, portfolio or unrelated record access; authority expiry, challenge, revoke and audit |
| USER-037 | Public-sector / workforce programme sponsor | FLOW-GF-003, 009, 011, 013, 014 | Contract/procurement, authority and sponsor workspace verification | Programme setup, aggregate outcomes, compliance reports and funded entitlements | Contract-defined purpose, retention and participant notice; no individual-level view without lawful scope |
| USER-038 | Non-profit / social impact partner | FLOW-GF-003, 004, 009, 010, 011, 013 | Partner/organization verification and programme grant | Sponsored cohorts, mentor access, learning distribution and aggregate outcomes | Beneficiary consent, safeguarding and sponsor restrictions; no resale or unrelated profiling; grant expiry/offboarding |
| USER-039 | Integration partner | FLOW-GF-015 | Partner onboarding, organization verification and contract/security review | Partner portal, app/scopes, sandbox, events, logs and support | Least-privilege scopes, key rotation/revocation, data return and deletion, incident contact, contract exit |
| USER-040 | Developer / solution architect | FLOW-GF-015 | Named partner/customer membership, developer identity and environment grant | Developer portal, API docs, sandbox, credentials and change notices | Production scopes require approval; no shared secrets in UI; key rotation, audit, test data and access termination |
| USER-041 | Content / assessment supplier | FLOW-GF-004, 005, 006, 015 | Supplier verification, rights and catalog/assessment contract | Supplier console/partner connector, content catalogue, license and issue/withdrawal notices | Rights expiry, provenance, license/use limits, takedown, supplier outage and exit/export process |
| USER-042 | Identity / payment / cloud provider | FLOW-GF-002, 011, 015 | Vendor due diligence, contract, security and integration onboarding | External-provider operations, callbacks/status and incident channels; no normal user dashboard | Bound scopes, signature validation, reconciliation, outage/degradation, termination and downstream data deletion |

## 4. Organization-type lifecycle

Every organization lifecycle follows: discovery/contract → representative authority → organization registration → verification → policy and purpose setup → membership invitations → role grants → workspace activation → programmes/transactions → reporting/support → restriction/appeal → member offboarding → closure/data retention.

| Organization ID | Type | Primary flow IDs | Additional gate and terminal condition |
|---|---|---|---|
| ORG-001 | Employer / company | FLOW-GF-008, 009, 011, 013 | Verify entity/representative; each vacancy separately moderated; close roles and candidate outcomes |
| ORG-002 | Startup / small business | FLOW-GF-008, 011, 013 | Lightweight onboarding cannot bypass job/representative verification; owner transfer and closure |
| ORG-003 | Recruitment agency | FLOW-GF-008, 013, 015 | Active client mandate, requisition scope and candidate disclosure; mandate expiry revokes access |
| ORG-004 | Educational institution | FLOW-GF-004, 006, 008, 009, 013, 014 | Verify authority, student data purpose, cohort policies and credential scope; student record exit |
| ORG-005 | Training / education provider | FLOW-GF-004, 005, 006, 011, 013 | Verify seller/content/issuer claims separately; license, refund and learning continuity |
| ORG-006 | Professional body / issuer | FLOW-GF-006, 013, 015 | Verify issuer mandate and criteria; credential correction/revocation and verifier status |
| ORG-007 | Non-profit / public programme | FLOW-GF-004, 009, 011, 013 | Grant/funding purpose, beneficiary safeguards, audit and aggregate outcomes |
| ORG-008 | Enterprise / multi-entity group | FLOW-GF-002, 003, 009, 011, 015 | Legal-entity/tenant hierarchy, SSO, delegated admin and cross-entity boundary |
| ORG-009 | Community / association | FLOW-GF-012, 013 | Owner and moderator scopes, member safety, event and content takedown |
| ORG-010 | Incubator / accelerator | FLOW-GF-007, 009, 010, 012 | Programme authority; investment transactions excluded absent separate product/legal approval |
| ORG-011 | Client / buyer of services | FLOW-GF-010, 011, 013 | Buyer authority, contract scope, acceptance, cancellation and payment dispute |
| ORG-012 | Government / public authority | FLOW-GF-009, 011, 013, 014 | Procurement, legal basis, transparency, records and jurisdiction-specific review |

## 5. Organization-role lifecycle and screen/access anchors

The role grants below are contextual and scoped. The Access Control catalogue remains authoritative for exact action permissions. Screen references below are route families, not blanket access grants.

| Role ID | Role | Lifecycle: grant → work → review/offboarding | Workspace/screen anchors | Prohibited by default / control |
|---|---|---|---|---|
| ROLE-ORG-001 | Organization owner | Verified owner claim → owner context → delegate/transfer → close org | ORG-S01…ORG-S08, PAY-S07 | No unrestricted staff/customer-record access; transfer requires verified successor and audit |
| ROLE-ORG-002 | Organization administrator | Owner grant → member/configuration operations → periodic review/revoke | ORG-S02…ORG-S07, IDN-S10…IDN-S13 | No finance, trust or private evidence without distinct permission |
| ROLE-ORG-003 | Billing administrator | Billing grant → plans/invoices/usage → reconciliation/offboard | PAY-S07…PAY-S09 | No hiring or learning access from billing role; refunds follow limits/dual control |
| ROLE-ORG-004 | Compliance / privacy administrator | Custom role → policy and organization audit → time-bound audit/offboard; data requests are handled by staff | ORG-S07, TRS privacy/support family | No general content browsing; record purpose, case and lawful basis |
| ROLE-ORG-005 | Recruiter | Requisition assignment → source/review/message → close/revoke | REC-S01…REC-S08, REC-S10…REC-S12 | Candidate data only for assigned requisition and lawful purpose |
| ROLE-ORG-006 | Hiring manager | Assigned requisition → criteria/interview/decision → transfer/close | REC-S02…REC-S11 | Named human decision with criteria/reasons; no sole algorithmic adverse decision |
| ROLE-ORG-007 | Interviewer | Interview assignment → review/scorecard → assignment expires | REC-S09, ASM-S19 | Minimized packet; own scorecard only until allowed reveal; conflict recusal |
| ROLE-ORG-008 | Agency recruiter | Client mandate → scoped requisition/candidate work → mandate ends | REC-S01…REC-S08 | Strict client boundary; no cross-client candidate reuse without lawful basis |
| ROLE-ORG-009 | L&D administrator | Programme grant → assign learning/measure allowed progress → offboard | LRN organization screens, ORG-S12+ | Access to individual learner evidence is purpose/role-limited |
| ROLE-ORG-010 | Line manager | Team assignment → development/mobility support → manager change | Workforce and learning screens | Only assigned team; no private portfolio/application visibility by default |
| ROLE-ORG-011 | Placement officer | Cohort grant → opportunity/placement administration → cohort close | ORG-S12+, CAM placement screens | Student consent and institution role checks; no blanket recruiter disclosure |
| ROLE-ORG-012 | Faculty / instructor | Course/cohort assignment → teach/assess → course/term close | LRN teaching screens, ASM grading screens | Assigned course/cohort only; grade/appeal separation |
| ROLE-ORG-013 | Programme administrator | Programme assignment → roster/schedule/support → programme close | ORG-S12… and LRN programme screens | Student record and programme scope only; no global institution admin |
| ROLE-ORG-014 | Credential issuer | Issuer authorization → issue/correct/renew/revoke → authority expiry | CRD-S04…CRD-S06, CRD-S09 | Issuer identity, scope and version checks; no unauthorized credential issuance |
| ROLE-ORG-015 | Content author | Content workspace grant → draft/version/submit → transfer/withdraw | LRN authoring screens, creator workspace | Owned/licensed content only; submit is not approval or publication |
| ROLE-ORG-016 | Content reviewer | Independent review assignment → approve/request changes/reject → close | Content review queues | Conflict check; no review of own content/appeal; reasoned outcomes |
| ROLE-ORG-017 | Community manager | Community grant → configure/member operations → offboard | SOC/COM community screens | Member data purpose and moderation boundary; cannot decide own appeal |
| ROLE-ORG-018 | Moderator | Case/queue assignment → investigate/action → handoff/appeal | TRS-S04…TRS-S08 and community moderation screens | Assigned cases only; no finance/identity decision by implication |
| ROLE-ORG-019 | Finance operator | No organization role; the organization side is `billing_manager` (plans and invoices) → offboard | PAY finance screens | Reconciliation and payout release stay with staff (role catalogue §10.6) |
| ROLE-ORG-020 | Analyst | Dataset/purpose approval → aggregate analysis → expiry/review | Analytics/reporting screens | Minimized/approved datasets; no unrestricted person-level export |
| ROLE-ORG-021 | Partner administrator | Partner membership → scopes/keys/support → rotate/terminate | Partner portal, PLT integration screens | Only own partner connections; production scopes separately approved |
| ROLE-ORG-022 | Auditor | Time-bound read-only grant → inspect evidence → expiry | Read-only audit views | Cannot mutate records; access restricted to named purpose and period |

## 6. Platform staff role lifecycle

Platform staff entry differs from customer onboarding: it requires workforce identity, training, a named case/operational purpose, just-in-time scope, periodic access review and automatic expiry. Staff cannot grant themselves access or review their own consequential decision.

| Role ID | Staff role | Operational entry and workspace | Must be denied by default | Recovery / review / exit |
|---|---|---|---|---|
| ROLE-STAFF-001 | Customer support agent | Assigned ticket → TRS-S11 support desk | Private messages, complete evidence bundle, trust/finance mutations | Escalate to owner; ticket notes are audited; role revoked on team exit |
| ROLE-STAFF-002 | Trust and safety investigator | Assigned risk/report case → TRS case queue/detail | Unrelated account browsing and employment decisions | Evidence preservation, conflict recusal, escalation and handoff |
| ROLE-STAFF-003 | Moderator | Assigned content/community case → moderation queue | Financial/identity mutation and own appeal review | Reasoned action, user notice, independent appeal and periodic policy review |
| ROLE-STAFF-004 | Appeal reviewer | Assigned appeal independent of original case → appeals queue | Own initial decision or conflicted evidence | Uphold/vary/reverse/remit with reasons; assignment ends at closure |
| ROLE-STAFF-005 | Verification analyst | Assigned identity/org/issuer claim → verification queue | Self-approval or unrelated evidence access | Request more evidence/refer/reject/approve; queue audit and re-verification |
| ROLE-STAFF-006 | Finance operations | Assigned reconciliation/refund/payout work → finance screens | Unilateral high-value payout or ledger rewrite | Dual approval, immutable adjustment, escalation and finance review |
| ROLE-STAFF-007 | Privacy operations | Verified data-rights request → privacy case queue | Unrelated analytics/content access | Legal-hold review, processor confirmation, request closure and audit |
| ROLE-STAFF-008 | Legal / compliance counsel | Assigned legal hold/regulatory case → purpose-limited legal workspace | Unlogged bulk access and product admin by implication | Matter close, hold review date, privileged-access expiry |
| ROLE-STAFF-009 | Security responder | Active incident assignment → incident/telemetry workspace | Permanent broad content access | Break-glass reason, short expiry, post-incident review and credential rotation |
| ROLE-STAFF-010 | Platform administrator | Approved configuration change → restricted platform console | User-content inspection without separate approved reason | Change record, peer review, rollback and access recertification |
| ROLE-STAFF-011 | Reliability / on-call operator | On-call incident → telemetry/runbook console | Content access without incident justification | Incident containment, postmortem and shift handoff; revoke after on-call |
| ROLE-STAFF-012 | Content operations | Assigned catalogue/rights case → content operations queue | Issued credential mutation without issuer workflow | Rights/takedown evidence, creator notice, appeal and queue closure |
| ROLE-STAFF-013 | Data governance steward | Approved taxonomy/data-quality task → governance workbench | Editing source evidence or unrestricted personal data | Versioned change proposal, steward approval, release notes and rollback |
| ROLE-STAFF-014 | Fraud analyst | Assigned fraud signal/transaction case → risk/finance queue | Employment decision and unsupported final sanction | Human adjudication, user challenge, false-positive review and risk-rule audit |
| ROLE-STAFF-015 | Research / accessibility specialist | Approved study/test scope → research or test environment | Production record access beyond consented protocol | Consent withdrawal, study deletion/retention, findings anonymization and access expiry |

## 7. System and machine principal lifecycle

Machine actors do not receive human dashboards or human account lifecycle states. Each principal has owner, purpose, approved scope, credential/secret lifecycle, environment, event source, replay/idempotency controls, observable health, failure queue, rotation/revocation and decommission proof.

| System ID | Principal | Activation / operation | Failure / recovery / decommission |
|---|---|---|---|
| SYS-001 | Authentication/session service | Key/configuration approval → authenticate, issue and revoke sessions | Step-up or fail closed; rotate keys; revoke sessions; decommission only after dependent clients migrate |
| SYS-002 | Notification dispatcher | Approved templates/events/preferences → deliver and record attempts | Retry/dedupe; dead-letter and escalate; revoke channels/templates when withdrawn |
| SYS-003 | Search indexer | Approved field projection → build/update public and scoped indexes | Retry versioned updates; prevent privacy leakage; deletion propagation and index rebuild proof |
| SYS-004 | Evidence processor | Allowlisted source event → validate provenance and project evidence | Quarantine invalid/replayed events; reconcile against source; revoke processor scope and prove backlog disposition |
| SYS-005 | Recommendation service | Approved purpose/model/version → rank or suggest with explanation | Degrade to non-personalized results; never execute adverse decisions; rollback/version and re-evaluate bias |
| SYS-006 | AI assistant / agent runtime | User grant and tool-scope approval → bounded task execution | Require confirmation for consequential actions; stop/revoke, log trace and isolate tool failure |
| SYS-007 | Payment provider adapter | Merchant/provider contract → payment status/capture/refund/payout callbacks | Verify signatures/idempotency; reconcile unknown states; rotate credentials and terminate provider contract safely |
| SYS-008 | Credential verifier | Issuer registry/purpose → verify signature/status/expiry | Show unavailable/unknown separately; rotate trust material and revoke compromised issuer keys |
| SYS-009 | Integration webhook consumer | Partner registration/version/scope → validate and process event | Reject invalid signature/replay; quarantine unsupported schema; pause partner and rotate secret |
| SYS-010 | Data export/deletion worker | Approved request/hold decision → export, correct or delete across processors | Retry/reconcile each processor; record exceptions; decommission only after request backlog is resolved |
| SYS-011 | Risk/fraud detector | Approved signal/model scope → emit risk signal | Human review before consequential action; tune/rollback; monitor false positives; disable on unsafe drift |
| SYS-012 | Analytics pipeline | Approved dataset, consent and purpose → aggregate metrics | Reject unauthorized fields; quarantine malformed data; retention expiry and dataset deletion |
| SYS-013 | Backup/restore controller | Approved retention/key policy → back up and restore | Restore testing, key rotation, access segregation and documented deletion/expiry semantics |
| SYS-014 | Incident automation | Pre-approved narrow playbook → contained action within allowlist | Human escalation on uncertainty; stop/rollback, preserve audit and revoke automation credentials |

## 8. Permissions, navigation and lifecycle state rules

1. The authoritative permission set is the action/resource matrix in [Access Control](../02-architecture/ACCESS_CONTROL.md); this crosswalk does not grant permissions.
2. A role is activated only after an authorized grant. An application/verification approval may be necessary but does not itself grant every role.
3. A person holds a personal context and may hold multiple organization memberships; each request names one acting context.
4. Account status, identity verification, organization verification, membership, role grant, subscription, entitlement, credential and support case states are independent.
5. The visible dashboard and navigation tree are derived from active context and current permissions; direct URLs are independently checked.
6. Staff access is case/incident scoped, time-limited and audited. Separation of duties applies to review, appeal, payout and other consequential operations.
7. Notifications are sent only to recipients who are permitted to receive the event and whose preference/legal basis allows the channel.
8. Restriction does not erase data rights, access to permitted appeal/support or legally required obligations.
9. Organization offboarding revokes organization authority without deleting personal profile, portfolio or credentials owned by the individual.
10. System principal expiry/rotation/revocation is independent of any human partner administrator's account.

## 9. Coverage and open defects

| Check | Current state | Required evidence |
|---|---|---|
| Human persona rows mapped | 42 / 42 | Each row has one or more flow IDs and an entry/outcome model above |
| Organization types mapped | 12 / 12 | Each has verification/purpose/closure gates |
| Organization role rows mapped | 22 / 22 | Each has scoped workspace and deny-by-default note |
| Platform staff role rows mapped | 15 / 15 | Each has operational entry, restriction and exit |
| System principals mapped | 14 / 14 | Each has activation, operations, failure, rotation and decommission |
| Full 20-stage applicability matrix for every actor | PARTIAL | Mark every stage Y/C/N/A/BLOCKED for each individual role in the next pass |
| Exact permissions per action | OPEN | Join every screen action to Access Control permission, tenant/relationship/purpose and negative test |
| Exact screen allow/deny matrix per role | OPEN | Build role × screen/action matrix from approved grants; audience wording is not authorization |
| Role-specific complete UI journeys | PARTIAL | Expand each human role/capability from start to closure with all entry/exit branches |
| Organization and staff lifecycle state machines | PARTIAL | Validate pending, verified, limited, suspended, appealed, reinstated, expired and closed states |
| Owner/legal review | NOT APPROVED | Resolve minor/guardian, HR/student data, regulated credentials, payment and staff access decisions |

## 10. Required next pass

The next role-lifecycle increment must add: (a) the full 20-stage Y/C/N/A/BLOCKED applicability matrix per USER/ROLE/SYS entry; (b) globally unique screen/action transitions for every role; (c) exact per-action permissions and denied destinations; (d) notification/event recipients and failure paths; (e) state machines and acceptance tests for all role grants, memberships and principal credentials; and (f) independent review for high-risk staff, minor, financial, employer and institution workflows.

**Status:** PARTIAL — all catalogued actor records are connected to master child-flow IDs and their distinct lifecycle routes, but per-role stage matrices and exact permission/screen authorization tests remain open.
