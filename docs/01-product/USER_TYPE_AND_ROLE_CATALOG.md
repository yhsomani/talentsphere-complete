# User Type and Role Catalogue

**Document ID:** DOC-ACTOR-001  
**Status:** PROPOSED — taxonomy and permission model for review  
**Owner:** Product + Identity/Access Architecture  
**Companion:** [Master blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Do not collapse these concepts

| Concept | Definition | Example | Why it is separate |
|---|---|---|---|
| Person | Human being | One individual | The person exists across accounts and organizations |
| Account | Authenticated platform identity bound to a person or authorized non-human principal | Personal account | Sign-in and account lifecycle are not employment roles |
| Persona | User need/context used for experience design | Final-year learner, career switcher | One person can fit multiple personas over time |
| Account type / status | Eligibility and lifecycle condition | Active, suspended, pending deletion | Status gates operation; it is not a permission |
| Capability | A product function a person is eligible to use | Learner, instructor, mentor, creator | Capability can be activated/revoked independently |
| Role | Named permission bundle in one acting context | Recruiter in Org A | Role is contextual, scoped and auditable |
| Permission | One action on one resource | candidate.application.read | Access checks must be explicit at action/resource level |
| Membership | Relationship between person and organization | Employee of Company A | Leaving an organization must not delete personal identity |
| Subscription | Commercial agreement with a customer | Employer Team plan | Payment status is not authority over another person's records |
| Entitlement | Purchased or granted product limit | Number of active requisitions | Entitlements constrain use; they never grant access rights |
| Verification status | State of a particular claim or entity | Organization verification pending | A verified company does not make every job legitimate |
| System principal | Non-human identity with bounded authority | Notification dispatcher | System identities have explicit workload scope and audit trail |

## 2. Person and persona inventory

These are discovery personas, not demographic claims or mutually exclusive account types.

| ID | User type / persona | Primary intent | Principal product areas |
|---|---|---|---|
| USER-001 | Anonymous visitor | Understand value, explore public content, verify public credentials | Public discovery, help, credential verification |
| USER-002 | Prospective learner | Decide what to learn and whether to register | Discovery, learning paths, public course previews |
| USER-003 | School-age learner | Explore careers and learning safely | Only if age policy and safeguarding are approved |
| USER-004 | Higher-education student | Build proof, learn, collaborate and seek placement | Learning, projects, portfolio, campus, career |
| USER-005 | Final-year student | Prepare for first role and placement season | Assessments, internships, jobs, career plan |
| USER-006 | Graduate / early-career candidate | Demonstrate capability and obtain work | Evidence, portfolio, opportunities, applications |
| USER-007 | Career switcher / returner | Translate prior experience into a new role | Skills mapping, learning, projects, career plan |
| USER-008 | Working professional | Grow, prove capability and move internally/externally | Evidence, mobility, learning, network |
| USER-009 | Independent practitioner | Build reputation and show work | Portfolio, evidence, project and service opportunities |
| USER-010 | Learner with accessibility needs | Use the full product through accessible workflows | All relevant surfaces and assistive support |
| USER-011 | Low-bandwidth / mobile-first user | Complete core journeys under connectivity and device constraints | Mobile, offline-tolerant learning and recovery |
| USER-012 | Instructor / course author | Create, deliver, improve and earn from learning | Creator workspace, content, cohorts, assessments |
| USER-013 | Mentor / coach | Provide structured, safe expert guidance | Mentor onboarding, availability, booking, session and payout |
| USER-014 | Assessor / reviewer | Evaluate a submission consistently | Rubrics, assignment review, assessment and appeals |
| USER-015 | Credential issuer | Issue, update, correct and revoke proof | Issuer registry, credential management |
| USER-016 | Credential verifier | Confirm a credential for an allowed purpose | Public verification and consented verification |
| USER-017 | Creator / publisher | Publish professional work and manage rights | Portfolio, content and community |
| USER-018 | Freelancer / consultant | Win and deliver a paid engagement | Contract, project, invoicing, dispute (gated) |
| USER-019 | Founder / startup operator | Recruit, develop and coordinate a team | Employer workspace, jobs, skills and projects |
| USER-020 | Small-business owner | Hire without an enterprise recruiting team | Verification, job, pipeline, interview and close |
| USER-021 | Recruiter / talent acquisition specialist | Source, assess and communicate with candidates | Requisition, search, pipeline and analytics |
| USER-022 | Hiring manager | Define role outcomes and make accountable decisions | Job requirements, review, interview, offer |
| USER-023 | Interviewer / panel member | Evaluate defined evidence and interview criteria | Interview plan, scorecard and conflict controls |
| USER-024 | Talent sourcer / agency recruiter | Source under a client mandate | Agency tenant, client scope, requisition delegation |
| USER-025 | Employee / internal candidate | Develop skills and apply to internal opportunities | Workforce profile, learning and mobility |
| USER-026 | People / HR administrator | Manage workforce operations within delegated scope | Organization policy, membership and HR integrations |
| USER-027 | L&D / workforce development leader | Identify gaps and run development programmes | Skills planning, learning administration, analytics |
| USER-028 | Line manager | Support team development and review | Team learning, skill evidence and mobility |
| USER-029 | Institution leader / dean | Govern institutional programmes and outcomes | Institution workspace, policy and reporting |
| USER-030 | Placement / career services officer | Support student readiness and employer engagement | Cohorts, opportunities, placement and outcomes |
| USER-031 | Faculty / academic coordinator | Manage learning and assessment | Course, class, rubric and learner support |
| USER-032 | Student success / programme advisor | Support retention, progression and intervention | Cohort signals under strict access policy |
| USER-033 | Training-provider administrator | Manage commercial training operations | Provider verification, catalogues and learner operations |
| USER-034 | Community owner / moderator | Operate a safe professional community | Community configuration, moderation and appeals |
| USER-035 | Event organizer / facilitator | Publish and run an event | Events, registration, attendance and follow-up |
| USER-036 | Guardian / authorized supporter | Manage approved safeguards for a dependent | Consent and narrow safety controls only, subject to legal approval |
| USER-037 | Public-sector / workforce programme sponsor | Support a publicly funded cohort or programme | Contracted programme, aggregate outcomes and audit |
| USER-038 | Non-profit / social impact partner | Deliver access, mentoring or learning programmes | Sponsored cohorts, consent and outcome reporting |
| USER-039 | Integration partner | Connect an external system | Partner onboarding, scopes, API and support |
| USER-040 | Developer / solution architect | Build and maintain a customer integration | Developer portal, keys, sandbox and change notice |
| USER-041 | Content / assessment supplier | License content or question banks | Supplier contract, rights and catalogue connector |
| USER-042 | Identity / payment / cloud provider | Deliver a managed service | Vendor interface and provider operations |

## 3. Organization types

Organization classification informs onboarding and policy; it is not a role.

| ID | Type | Primary jobs-to-be-done | Verification considerations |
|---|---|---|---|
| ORG-001 | Employer / company | Recruit, develop and retain people | Legal entity, representative authority, job legitimacy |
| ORG-002 | Startup / small business | Hire and develop with low admin burden | Entity and accountable owner |
| ORG-003 | Recruitment agency | Recruit under client mandates | Client mandate, scope, jurisdiction and candidate disclosure |
| ORG-004 | Educational institution | Learning, credentials, student support and placements | Recognition/authority, institutional domains and data authority |
| ORG-005 | Training / education provider | Teach and issue provider credentials | Rights, seller identity and credential claims |
| ORG-006 | Professional body / issuer | Standards, assessment, membership and credentials | Issuer authority and scope |
| ORG-007 | Non-profit / public programme | Deliver access or workforce programmes | Funding terms, beneficiary safeguards and reporting |
| ORG-008 | Enterprise / multi-entity group | Global workforce and learning | Tenant hierarchy, SSO, legal entities and delegated administration |
| ORG-009 | Community / association | Professional membership, events and peer support | Owner identity, moderation and member safety |
| ORG-010 | Incubator / accelerator | Support ventures and founders | Programme authority; no investment transaction without separate approval |
| ORG-011 | Client / buyer of services | Source independent professional work | Contract authority, scope and payment policy |
| ORG-012 | Government / public authority | Sponsored programmes and employment initiatives | Procurement, legal basis, records and transparency obligations |

## 4. Organization role catalogue

The same human may hold multiple roles, but permissions must be activated in one explicit context at a time.

| ID | Role | Scope | Core permission families |
|---|---|---|---|
| ROLE-ORG-001 | Organization owner | Organization | Ownership transfer, org settings and member governance |
| ROLE-ORG-002 | Organization administrator | Delegated organization or unit | Member, configuration and operational administration |
| ROLE-ORG-003 | Billing administrator | Billing account | Plans, invoices, payment methods, refunds within limits |
| ROLE-ORG-004 | Compliance / privacy administrator | Assigned compliance scope | Data requests, policy evidence and audit; no general content access |
| ROLE-ORG-005 | Recruiter | Assigned requisitions | Source, review, message and manage candidate pipeline |
| ROLE-ORG-006 | Hiring manager | Assigned requisitions | Define role, review evidence and record human decisions |
| ROLE-ORG-007 | Interviewer | Assigned interview | View minimized candidate packet, submit scorecard |
| ROLE-ORG-008 | Agency recruiter | Client mandate | Recruit only within active client and job scope |
| ROLE-ORG-009 | L&D administrator | Learning programmes | Create/assign learning and see authorized progress |
| ROLE-ORG-010 | Line manager | Assigned team | View permitted team development and internal opportunities |
| ROLE-ORG-011 | Placement officer | Institution cohort | Manage placements and approved student workflows |
| ROLE-ORG-012 | Faculty / instructor | Course / cohort | Teach, assess and give feedback to enrolled learners |
| ROLE-ORG-013 | Programme administrator | Programme / cohort | Enrollment, schedule, support and outcome administration |
| ROLE-ORG-014 | Credential issuer | Issuer scope | Issue, correct, renew and revoke authorized credentials |
| ROLE-ORG-015 | Content author | Content workspace | Draft and edit owned/licensed content |
| ROLE-ORG-016 | Content reviewer | Review queue | Review quality, rights, accessibility and policy |
| ROLE-ORG-017 | Community manager | Community | Community settings and member management |
| ROLE-ORG-018 | Moderator | Assigned case/queue | Review, contain and decide within policy scope |
| ROLE-ORG-019 | Finance operator | Finance queue | Reconciliation, refunds and payouts subject to dual control |
| ROLE-ORG-020 | Analyst | Approved dataset / purpose | Aggregate reporting and minimized records |
| ROLE-ORG-021 | Partner administrator | Partner integration | Manage approved client connection and support |
| ROLE-ORG-022 | Auditor | Time-bound read-only scope | Inspect defined evidence and logs, without mutation |

## 5. Platform staff roles

Staff authority is not inherited from customer organization roles. Access is purpose-bound, time-limited and logged.

| ID | Role | Allowed purpose | Prohibited default |
|---|---|---|---|
| ROLE-STAFF-001 | Customer support agent | Access/account/product assistance using minimized records | Read private messages or full evidence by default |
| ROLE-STAFF-002 | Trust and safety investigator | Investigate reports and abuse cases | Unrelated account browsing |
| ROLE-STAFF-003 | Moderator | Apply content/community policy to assigned cases | Silent identity or financial action |
| ROLE-STAFF-004 | Appeal reviewer | Independently review contested decisions | Review own initial decision |
| ROLE-STAFF-005 | Verification analyst | Review identity, organization or issuer evidence | Self-approve high-risk exceptions |
| ROLE-STAFF-006 | Finance operations | Reconcile, refund and settle within limits | Unilateral high-value payout changes |
| ROLE-STAFF-007 | Privacy operations | Fulfil data rights and processor requests | Reuse data for unrelated product analytics |
| ROLE-STAFF-008 | Legal / compliance counsel | Review legal holds, policy and regulatory requests | Unlogged bulk access |
| ROLE-STAFF-009 | Security responder | Contain security incidents and investigate access | Permanent broad access |
| ROLE-STAFF-010 | Platform administrator | Operate configuration and platform services | Implicit permission to inspect user content |
| ROLE-STAFF-011 | Reliability / on-call operator | Restore service, inspect telemetry and runbooks | Content access without incident justification |
| ROLE-STAFF-012 | Content operations | Handle catalog quality, rights and takedowns | Alter issued evidence without issuer workflow |
| ROLE-STAFF-013 | Data governance steward | Maintain taxonomy, metrics and data-quality policy | Change source evidence without owner process |
| ROLE-STAFF-014 | Fraud analyst | Investigate transaction/identity risk | Make employment decisions |
| ROLE-STAFF-015 | Research / accessibility specialist | Run consented studies and accessibility review | Production record access outside approved test scope |

## 6. System and machine actors

| ID | Principal | Allowed operation | Control expectation |
|---|---|---|---|
| SYS-001 | Authentication/session service | Validate credentials and sessions | Key rotation, audience binding and revocation |
| SYS-002 | Notification dispatcher | Deliver approved notification payloads | Template control, preference enforcement and idempotency |
| SYS-003 | Search indexer | Build permitted search documents | Field-level privacy filtering and deletion propagation |
| SYS-004 | Evidence processor | Accept validated source events and update derived views | Source allowlist, provenance and replay controls |
| SYS-005 | Recommendation service | Generate explainable suggestions | No authority to make consequential decisions |
| SYS-006 | AI assistant / agent runtime | Perform bounded user-authorized tasks | Tool scopes, user confirmation for consequential actions and full audit |
| SYS-007 | Payment provider adapter | Receive payment status and issue provider calls | Signature validation, idempotency and ledger reconciliation |
| SYS-008 | Credential verifier | Validate permitted credential proofs | No unintended personal data disclosure |
| SYS-009 | Integration webhook consumer | Process registered external events | Signature, replay protection, versioning and quarantine |
| SYS-010 | Data export/deletion worker | Fulfil approved data-rights jobs | Legal hold checks, processor propagation and completion evidence |
| SYS-011 | Risk/fraud detector | Emit risk signals | Signals are not final sanctions; human review and appeal |
| SYS-012 | Analytics pipeline | Produce governed metrics | Purpose limitation, minimization and retention |
| SYS-013 | Backup/restore controller | Protect and restore platform data | Restore testing, access segregation and deletion policy |
| SYS-014 | Incident automation | Execute pre-authorized containment playbooks | Narrow allowlist, human escalation and audit |

## 7. Authorization invariants

1. Deny by default; permissions are action/resource pairs and are enforced server-side.
2. A person acts in a single explicit context: personal or one organization membership.
3. Tenant, resource, relationship, purpose, consent, policy, status and entitlement checks are separate.
4. Subscription/entitlement never grants permission.
5. Staff access requires a reason, approved case and narrow time-bound scope.
6. High-impact decisions require separation of duties, an attributable human decision, explanation and appeal.
7. Search, counts, recommendations, exports and notifications must not leak inaccessible records.
8. Organization exit revokes that organization's rights without taking the person's personal data.
9. Machine principals have independent identity, least-privilege scopes, expiry, revocation and audit.
10. The role catalogue is not complete until every permission has an owner, resource scope, test and reason code.

## 8. Lifecycle and status model

A complete design must separately define states for: account, session, person verification, organization verification, membership, capability, role grant, subscription, entitlement, job, application, credential, evidence item, payment, payout, support case, trust case, integration and deletion request. Never use one global status to represent these independent lifecycles.

## 9. Open decisions

- Whether and when under-18 users are eligible is blocked on counsel and independent safeguarding review.
- Guardian/supporter access must be limited to approved lawful purposes and must not expose private messages, assessment answers or unrelated personal records.
- Identity verification level depends on risk and jurisdiction; collect the least data necessary.
- Organization verification does not guarantee every job, buyer, issuer or member is trustworthy.
- The final permission catalogue must be generated from approved domain operations, not invented as one giant static list.

## 10. Relation to the authorization model

[Access Control](../02-architecture/ACCESS_CONTROL.md) is the only authority for account types, capabilities, roles, scopes and permissions. It defines 5 account types, 8 personal capabilities, 17 organization roles, 10 staff roles (35 in all) and 7 organization types. The records in this catalogue describe who the people are and what they need. They grant nothing, and the two sets of counts are never added.

The tables below join the two. They are **PROPOSED** and need owner review. "Persona of" means that the person uses the named role or account type and needs no role of their own. "Narrower than" means that the record is one part of the canonical entry. "Combination of" means that several separate grants are needed.

### 10.1 People

| ID | Name | In Access Control | Relation | Note |
|---|---|---|---|---|
| USER-001 | Anonymous visitor | Visitor | Same | Public P0 pages, credential verification, registration, illegal content report. |
| USER-002 | Prospective learner | Visitor; then Adult + `learner` | Persona of | `learner` is automatic at registration. |
| USER-003 | School-age learner | Supervised minor + `learner` | Persona of | Ages 13 to 17, from R3, guardian consent. |
| USER-004 | Higher-education student | Adult + `learner`, `candidate` | Persona of | Student record belongs to the institution; not a role. |
| USER-005 | Final-year student | Adult + `learner`, `candidate` | Persona of | Drive access through `campus.drive.join`. |
| USER-006 | Graduate / early-career candidate | Adult + `candidate` | Persona of | `learner` also held in the base set. |
| USER-007 | Career switcher / returner | `candidate`, `learner` | Persona of | No extra permission. |
| USER-008 | Working professional | `candidate`, `learner`, `member` | Persona of | `member` applies only in an organization context. |
| USER-009 | Independent practitioner | `freelancer`, `creator` | Combination of | Paid service work starts R5. |
| USER-010 | Learner with accessibility needs | Adult or Supervised minor | Persona of | Accessibility need changes no permission. |
| USER-011 | Low-bandwidth / mobile-first user | Visitor or Adult | Persona of | Device constraint changes no permission. |
| USER-012 | Instructor / course author | `instructor` | Same | Organization-context authoring uses `content_author` or `faculty`. |
| USER-013 | Mentor / coach | `mentor` | Same | Bookings and sessions; `self`-context capability. |
| USER-014 | Assessor / reviewer | `faculty`, `interviewer` | Persona of | Assigned grading or scorecards only. |
| USER-015 | Credential issuer | `learning_admin`, `institution_admin`, `people_admin` | Persona of | All three hold `credentials.credential.issue`. |
| USER-016 | Credential verifier | Visitor; Partner clients | Persona of | No partner scope for checks until an operation exists; they use the public status of a credential. |
| USER-017 | Creator / publisher | `creator` | Same | Adult self-activation. |
| USER-018 | Freelancer / consultant | `freelancer` | Same | R5; identity check and seller account. |
| USER-019 | Founder / startup operator | `founder`, `org_owner`, `recruiter` | Combination of | Venture is personal; hiring is organization context. |
| USER-020 | Small-business owner | `org_owner`, `recruiter` | Combination of | `recruiter` is a separate, visible self-grant. |
| USER-021 | Recruiter / talent acquisition specialist | `recruiter` | Same | Scope `job`, `unit` or `org`. |
| USER-022 | Hiring manager | `hiring_manager` | Same | Scope `job` or `unit`. |
| USER-023 | Interviewer / panel member | `interviewer` | Same | Assigned interviews only. |
| USER-024 | Talent sourcer / agency recruiter | `agency_recruiter`; `recruiter` | Persona of | Agency: `client` scope. In-house sourcing: `recruiter`. |
| USER-025 | Employee / internal candidate | `member`, `candidate`, `learner` | Combination of | Personal and work contexts never add up. |
| USER-026 | People / HR administrator | `people_admin`, `org_admin` | Combination of | Policy and connectors need `org_admin`. |
| USER-027 | L&D / workforce development leader | `learning_admin`, `analyst` | Combination of | Assignment plus group figures. |
| USER-028 | Line manager | `member` | Persona of | `ORG-E12` relation gives direct reports' training and skills. |
| USER-029 | Institution leader / dean | `institution_admin`, `analyst` | Combination of | Records and group reporting. |
| USER-030 | Placement / career services officer | `placement_officer` | Same | Scope `batch`, `unit` or `org`. |
| USER-031 | Faculty / academic coordinator | `faculty` | Same | Scope `course`, `cohort` or `batch`. |
| USER-032 | Student success / programme advisor | none | No equivalent | Custom role covers reading; no advisor case queue. |
| USER-033 | Training-provider administrator | Training provider + `org_admin`, `learning_admin` | Combination of | Billing additionally needs `billing_manager`. |
| USER-034 | Community owner / moderator | `community_manager` | Same | Scope `record:community`; also held personally. |
| USER-035 | Event organizer / facilitator | `event_organizer` | Same | Scope `record:event` or `org`; also personal. |
| USER-036 | Guardian / authorized supporter | `guardian` | Same | R3 context; no messages, notes or test answers. |
| USER-037 | Public-sector / workforce programme sponsor | none | No equivalent | `analyst` reads only its own organization. |
| USER-038 | Non-profit / social impact partner | Public or non-profit body + `learning_admin`, `analyst` | Combination of | Covers own cohorts only, not another tenant's. |
| USER-039 | Integration partner | Partner clients | Same | Scoped client, never more rights than authorizer. |
| USER-040 | Developer / solution architect | `org_admin` | Narrower than | Only `platform.api_client.manage`, `platform.webhook.manage`, `platform.connector.manage`. |
| USER-041 | Content / assessment supplier | none | No equivalent | No partner scope imports content or question banks. |
| USER-042 | Identity / payment / cloud provider | none | No equivalent | External supplier, not an acting role. |

### 10.2 Organization types

| ID | Name | In Access Control | Relation | Note |
|---|---|---|---|---|
| ORG-001 | Employer / company | Company or startup | Narrower than | Canonical type also covers startups. |
| ORG-002 | Startup / small business | Company or startup | Narrower than | Same verification and limits. |
| ORG-003 | Recruitment agency | Recruitment agency | Same | Active client engagement required. |
| ORG-004 | Educational institution | Educational institution | Same | Acts on students through own records. |
| ORG-005 | Training / education provider | Training provider | Same | No unpartnered degree claims. |
| ORG-006 | Professional body / issuer | Community or professional body | Persona of | Canonical row omits credential issuing and assessment; see 10.6. |
| ORG-007 | Non-profit / public programme | Public or non-profit body | Same | Verification uses public registers. |
| ORG-008 | Enterprise / multi-entity group | none | No equivalent | Units cover one tenant, not several legal entities. |
| ORG-009 | Community / association | Community or professional body | Narrower than | Recruitment only after company verification. |
| ORG-010 | Incubator / accelerator | Incubator | Same | No investment transactions. |
| ORG-011 | Client / buyer of services | Company or startup | Persona of | "buy services"; individuals use `freelance.brief.manage`. |
| ORG-012 | Government / public authority | Public or non-profit body | Persona of | Procurement and transparency add no permission. |

### 10.3 Organization roles

| ID | Name | In Access Control | Relation | Note |
|---|---|---|---|---|
| ROLE-ORG-001 | Organization owner | `org_owner` | Same | Scope `org`. |
| ROLE-ORG-002 | Organization administrator | `org_admin` | Same | Cannot remove, demote or grant owner. |
| ROLE-ORG-003 | Billing administrator | `billing_manager` | Same | Refunds are `payments.refund.request` only. |
| ROLE-ORG-004 | Compliance / privacy administrator | none | No equivalent | No organization permission processes data requests. |
| ROLE-ORG-005 | Recruiter | `recruiter` | Same | Assigned requisitions = `job` scope. |
| ROLE-ORG-006 | Hiring manager | `hiring_manager` | Same | Approvals bounded by `max_pay_band`. |
| ROLE-ORG-007 | Interviewer | `interviewer` | Same | No pay; others' scorecards after own. |
| ROLE-ORG-008 | Agency recruiter | `agency_recruiter` | Same | Scope `client`. |
| ROLE-ORG-009 | L&D administrator | `learning_admin` | Same | Scope `unit` or `org`. |
| ROLE-ORG-010 | Line manager | `member` | Persona of | Access comes from `ORG-E12` relation, not role. |
| ROLE-ORG-011 | Placement officer | `placement_officer` | Same | Scope `batch`, `unit` or `org`. |
| ROLE-ORG-012 | Faculty / instructor | `faculty` | Same | Not the personal `instructor` capability. |
| ROLE-ORG-013 | Programme administrator | `institution_admin` | Narrower than | One programme/cohort; training providers use `learning_admin`. |
| ROLE-ORG-014 | Credential issuer | `learning_admin`, `institution_admin`, `people_admin` | Narrower than | Issue and revoke only, via custom role. |
| ROLE-ORG-015 | Content author | `content_author` | Same | Cannot approve or publish own content. |
| ROLE-ORG-016 | Content reviewer | `learning_admin` | Narrower than | `learning.course.approve`, `assessment.question.approve` only. |
| ROLE-ORG-017 | Community manager | `community_manager` | Same | Scope `record:community`. |
| ROLE-ORG-018 | Moderator | `community_manager` | Narrower than | `community.content.moderate`, `community.case.escalate` only. |
| ROLE-ORG-019 | Finance operator | none | No equivalent | Reconciliation and payout release are staff-only. |
| ROLE-ORG-020 | Analyst | `analyst` | Same | Groups of at least 10 people. |
| ROLE-ORG-021 | Partner administrator | `org_admin` | Narrower than | API client, webhook and connector permissions only. |
| ROLE-ORG-022 | Auditor | none | No equivalent | Custom role with `trust.org_audit.read` and end date. |

### 10.4 Staff roles

| ID | Name | In Access Control | Relation | Note |
|---|---|---|---|---|
| ROLE-STAFF-001 | Customer support agent | `staff_support` | Same | Private sections need approved access grant. |
| ROLE-STAFF-002 | Trust and safety investigator | `staff_trust_analyst` | Same | Never decides on automatic signal alone. |
| ROLE-STAFF-003 | Moderator | `staff_moderator` | Same | Never appeals own decision. |
| ROLE-STAFF-004 | Appeal reviewer | `staff_moderator`, `staff_trust_analyst` | Narrower than | `trust.appeal.decide`, never as first decider. |
| ROLE-STAFF-005 | Verification analyst | `staff_verification` | Same | Never verifies anyone tied to them. |
| ROLE-STAFF-006 | Finance operations | `staff_finance` | Narrower than | Canonical also sets prices, commission and tax. |
| ROLE-STAFF-007 | Privacy operations | `staff_privacy` | Narrower than | Canonical also handles holds, grievances, policy. |
| ROLE-STAFF-008 | Legal / compliance counsel | `staff_privacy` | Narrower than | `trust.legal_hold.manage`, `trust.grievance.handle`. |
| ROLE-STAFF-009 | Security responder | `staff_security` | Same | Break-glass limited and reviewed. |
| ROLE-STAFF-010 | Platform administrator | `staff_platform_admin` | Same | Never reads private content. |
| ROLE-STAFF-011 | Reliability / on-call operator | `staff_platform_admin` | Narrower than | `platform.health.read`, `platform.job.manage`, `trust.incident.manage`. |
| ROLE-STAFF-012 | Content operations | `staff_content_reviewer`, `staff_moderator` | Combination of | Quality via reviewer; rights takedowns via moderator. |
| ROLE-STAFF-013 | Data governance steward | `staff_content_reviewer`, `staff_platform_admin` | Combination of | Taxonomy and metrics; no data-quality policy permission. |
| ROLE-STAFF-014 | Fraud analyst | `staff_trust_analyst` | Narrower than | `trust.signal.read`, `payments.payout.hold`. |
| ROLE-STAFF-015 | Research / accessibility specialist | none | No equivalent | No study or test-environment permission. |

### 10.5 System principals

[Access Control §16](../02-architecture/ACCESS_CONTROL.md#16-service-and-partner-clients) defines classes of service, not named principals.

| ID | Name | In Access Control | Relation | Note |
|---|---|---|---|---|
| SYS-001 | Authentication/session service | Internal services | Narrower than | Own identity, short-lived credentials. |
| SYS-002 | Notification dispatcher | Internal services | Narrower than | Decision rechecked when job runs. |
| SYS-003 | Search indexer | Internal services | Narrower than | Tenant carried and checked. |
| SYS-004 | Evidence processor | Internal services | Narrower than | No general "all" right. |
| SYS-005 | Recommendation service | Internal services | Narrower than | Fixed permission list not yet enumerated. |
| SYS-006 | AI assistant / agent runtime | Internal services | Narrower than | Carries requesting account, context, purpose; sandbox has none. |
| SYS-007 | Payment provider adapter | Internal services | Narrower than | Webhook verification is a security control. |
| SYS-008 | Credential verifier | Internal services | Narrower than | External checks use the public status of a credential; no partner scope until an operation exists. |
| SYS-009 | Integration webhook consumer | Internal services | Narrower than | Inbound processing, not a partner client. |
| SYS-010 | Data export/deletion worker | Internal services | Narrower than | Named system actor, fixed permissions. |
| SYS-011 | Risk/fraud detector | Internal services | Narrower than | Humans decide cases. |
| SYS-012 | Analytics pipeline | Internal services | Narrower than | Purpose carried with job. |
| SYS-013 | Backup/restore controller | Internal services | Narrower than | Production access path is separate. |
| SYS-014 | Incident automation | Internal services | Narrower than | No break-glass permission for machines. |

### 10.6 Records with no equivalent

A custom role is possible only where the plan includes it, and only from organization permissions that its author holds. It can never close a staff or cross-tenant gap.

| Record | Proposed treatment | What nobody can do today |
|---|---|---|
| USER-032 Advisor | Custom role with `organizations.student.read`, `learning.learner.read`, `learning.analytics.read`, `learning.announcement.send` | Keep a case or intervention queue |
| USER-037 Programme sponsor | Fits no type that sees another organization. A sponsor is a public or non-profit body whose `analyst` reads only its own organization; no cross-tenant figures exist, and adding them needs a new owner decision | See the results of a funded cohort that another organization runs |
| ORG-006 Professional body that issues credentials | Community or professional body for communities and events. To issue credentials it is verified as a training provider under its own legal name; the community type gains no issuing right | Issue from a community-type organization |
| USER-041 Content supplier | No role. A supplier that writes in its own tenant is a training provider with `content_author` | Deliver licensed content into another tenant |
| USER-042 Provider | No role. Governed by its [integration contract](../02-architecture/INTEGRATION_SPECIFICATION.md) | — |
| ORG-008 Multi-entity group | One legal entity is one tenant with units. Each further legal entity is its own tenant with its own verification; nobody administers them together | Administer several legal entities at once |
| ROLE-ORG-004 Compliance or privacy administrator | Custom role with `trust.org_audit.read` and `organizations.policy.manage`. The data-request duty needs an owner decision | Handle a data request about the organization's own records: `identity.data_request.manage` is a staff permission |
| ROLE-ORG-019 Finance operator | No role. The organization side is `billing_manager` | Run reconciliation or release a payout, which stay with staff |
| ROLE-ORG-022 Auditor | Custom role with `trust.org_audit.read` and an end date | Hold read-only audit access on a plan without custom roles |
| ROLE-STAFF-015 Research or accessibility specialist | No role. No access to production data is intended | — |

Five canonical roles have no record of their own above: `people_admin`, `institution_admin` and `member` in organizations, and `staff_content_reviewer` and `staff_auditor` among staff. The first four appear only inside other records; `staff_auditor` appears in none. The catalogue therefore cannot replace Access Control.
