# TalentSphere Master Ecosystem Flow

**Document ID:** DOC-FLOW-MASTER-001  
**Status:** DRAFT — owner-directed, flow-first product architecture; formal adoption and external validation remain open  
**Authority:** This is the parent flow and index for the connected product experience. Canonical feature, permission, business-rule, data, integration, journey and screen documents remain the detailed owners until their crosswalks are completed.  
**Scope:** Future-state product definition; documentation only. No application, database, API, configuration, dependency, test, workflow, build or deployment changes are authorized by this document.

## 1. Product-flow rule

TalentSphere is one connected experience, not a set of independently browsable modules. A user enters through a public, invited, authenticated, organization, notification, external-partner or staff route; establishes identity and purpose; acts in one explicit context; completes a meaningful task; and can follow the resulting evidence, obligation or outcome into the next relevant domain.

The master flow owns the product-level connections. Child flows own the detailed business path. Feature specifications own domain behavior and rules. Screen specifications own the per-screen contract. Access Control owns authorization. Data and Integration specifications own data authority and partner contracts. This parent document must link to those owners rather than copy them.

**No dead-end rule:** every non-terminal flow node must have at least one legitimate next route, a safe cancellation/back route, or a documented recovery/appeal route. A terminal result must state what is retained, what changes, who is notified and how the user can continue.

## 2. Actor, identity and context model

The actor catalogue currently records 42 human user-type/persona entries, 12 organization types, 22 organization-role definitions, 15 platform-staff-role definitions and 14 machine/system principals. These categories are deliberately distinct: a persona is not a permission, an organization type is not a role, a role is not a permission, a subscription is not an access grant, and a machine principal is not a human user.

[User type and role catalogue §10](../01-product/USER_TYPE_AND_ROLE_CATALOG.md#10-relation-to-the-authorization-model) joins these records to the 35 capabilities and roles and the 7 organization types of [Access Control](../02-architecture/ACCESS_CONTROL.md), which stays the authority. The two sets of counts use different taxonomies and are never added. The join is PROPOSED until the owner reviews it (UXF-013).

### 2.1 Core authorization context

Every protected action is evaluated against the acting principal, account state, active personal or organization context, current membership/grant, resource relationship and tenant, action/resource permission, consent and purpose, policy and age/safeguarding eligibility, separation-of-duties controls, and entitlement where the operation is commercially limited. Navigation visibility is never an authorization grant.

An individual may hold multiple capabilities and multiple organization memberships, but each operation has one explicit acting context. Switching context invalidates stale assumptions and re-checks access at the destination and at the time of the action.

## 3. Master end-to-end ecosystem flow

```mermaid
flowchart TD
    A["Public entry: search, landing, referral, invitation, credential link"] --> B{"Is the requested resource public?"}
    B -- "Yes" --> C["Public discovery: learn, skills, roles, jobs, organizations, events, credentials"]
    B -- "No / action requires identity" --> D["Identity gate: sign in, join (age and country gate first, IDN-F01), invitation acceptance or account recovery"]
    C --> E{"What is the visitor trying to do?"}
    E -- "Explore / compare" --> C
    E -- "Save / apply / enroll / transact" --> D
    E -- "Verify credential" --> V["Public or consented credential verification"]
    E -- "Report / ask for help" --> H["Public report or support entry"]
    D --> F["Authentication, contact verification and risk-based step-up"]
    F -- "Failure" --> R["Recovery, retry, support or safe exit"]
    R --> D
    F -- "Success" --> G["Profile, consent, accessibility and goal onboarding"]
    G --> X["Choose personal context or an authorized organization context"]
    X --> P["Resolve capabilities, role grants, scope and entitlements"]
    P --> Q["Role-aware home, task inbox and contextual navigation"]
    Q --> DISC["Search, recommendations and direct module entry"]
    DISC --> L["Learning and course engagement"]
    DISC --> S["Skills, assessments and practice"]
    DISC --> CARR["Career goals and opportunity discovery"]
    DISC --> ORG["Organization, institution and enterprise workspaces"]
    DISC --> EXP["Instructor, mentor, creator and expert workspaces"]
    L --> EV["Evidence and progress ledger"]
    S --> EV
    EXP --> PUB["Content / service review and publication"]
    PUB --> L
    EV --> PORT["Portfolio, credentials and controlled sharing"]
    PORT --> CARR
    CARR --> APP["Applications, referrals and opportunity workflows"]
    ORG --> JOB["Requisitions, jobs, programmes and candidate pipelines"]
    APP --> JOB
    JOB --> HIRE["Human review, assessment, interview and offer"]
    HIRE --> OUT["Hire / placement / engagement outcome"]
    OUT --> EV
    OUT --> CARR
    ORG --> W["Workforce development and internal mobility"]
    W --> L
    W --> EV
    EXP --> M["Mentoring, review, coaching and expert engagement"]
    M --> EV
    L --> PAY["Orders, payment or entitlement check"]
    EXP --> PAY
    ORG --> PAY
    PAY --> ENT["Entitlement, fulfillment, settlement and payout"]
    ENT --> L
    ENT --> EXP
    ENT --> ORG
    Q --> COM["Community, communication and events"]
    COM --> EV
    Q --> HELP["Support, safety, privacy and disputes"]
    HELP --> CASE["Triage, investigation, appeal and resolution"]
    CASE --> Q
    SYS["Platform governance, analytics, reliability and integrations"] -. "events, controls and operational support" .-> L
    SYS -.-> JOB
    SYS -.-> PAY
    SYS -.-> CASE
    PORT --> LIFE["Account lifecycle: settings, export, restriction, appeal, closure"]
    Q --> LIFE
    LIFE --> R
```

The diagram is the parent graph. It is not a fixed linear user sequence. Public resources can be explored without an account where policy allows; protected actions cross the identity gate; invited users can enter directly into a specific workflow; organization and staff routes use distinct contexts; and lifecycle, privacy, support and recovery routes remain available from relevant states.

## 4. Domain relationship graph

The following relationships are product contracts. A module may be entered independently, but its output must resolve into the connected graph when a legitimate downstream use exists.

```mermaid
flowchart LR
    GOAL["Career / learning goal"] --> ROLE["Target role and capability requirements"]
    ROLE --> GAP["Skill-gap plan"]
    GAP --> LEARN["Learning resources / courses / cohorts"]
    LEARN --> PRACTICE["Practice, assignments and projects"]
    PRACTICE --> ASSESS["Assessment and human review"]
    ASSESS --> EVIDENCE["Evidence with source, date, scope and status"]
    EVIDENCE --> SKILLS["Skill profile and provenance"]
    SKILLS --> PORTFOLIO["Portfolio and selective disclosure"]
    EVIDENCE --> CREDENTIAL["Credential issuance / verification"]
    PORTFOLIO --> OPPORTUNITY["Jobs, internships, projects and internal mobility"]
    CREDENTIAL --> OPPORTUNITY
    OPPORTUNITY --> APPLICATION["Application and candidate consent"]
    APPLICATION --> RECRUIT["Recruiter / hiring manager workflow"]
    RECRUIT --> OUTCOME["Offer, hire, placement or rejection"]
    OUTCOME --> EVIDENCE
    OUTCOME --> GOAL
    CREATOR["Instructor / creator"] --> CONTENT["Authored and rights-cleared content"]
    CONTENT --> REVIEW["Quality, safety, accessibility and rights review"]
    REVIEW --> LEARN
    REVIEW --> PUBLISH["Publication and version lifecycle"]
    PUBLISH --> LEARN
    LEARN --> COMMERCE["Enrollment, order, entitlement and fulfillment"]
    COMMERCE --> PAYOUT["Seller settlement and payout"]
    ORG["Employer / institution / enterprise"] --> ROLE
    ORG --> PROGRAMME["Cohorts, placements and workforce programmes"]
    PROGRAMME --> LEARN
    PROGRAMME --> ASSESS
    PROGRAMME --> OUTCOME
    MENTOR["Mentor / reviewer / assessor"] --> PRACTICE
    MENTOR --> ASSESS
    MENTOR --> EVIDENCE
    TRUST["Trust, safety, privacy and support"] -. "controls and remedies" .-> CONTENT
    TRUST -.-> EVIDENCE
    TRUST -.-> APPLICATION
    TRUST -.-> COMMERCE
```

### 4.1 Required feedback loops

| Feedback loop | Trigger | Source → destination | Required behavior |
|---|---|---|---|
| Career demand to learning | Role, vacancy or internal opportunity requirements change | Employer / market signals → role ontology → skill-gap plan → learning discovery | Attribute source and date; distinguish verified demand from inference; let a person challenge a suggested gap |
| Learning to evidence | Verified completion, assessed work or accepted project | Learning / assessment / project → evidence ledger → skills / portfolio | Preserve provenance, issuer, rubric, date, validity and dispute/revocation state |
| Evidence to hiring | Candidate chooses to apply or share a portfolio | Evidence / portfolio → application evidence packet → recruiter/hiring manager | Use purpose-specific consent, minimized snapshots and revocation/expiry rules |
| Hiring to development | Rejection reason, role feedback or post-hire goal | Hiring outcome → career plan / learning | Share only appropriate feedback; do not turn recruiter opinions into verified skill facts |
| Creator quality to learner discovery | Course review, complaint, outcome or version change | Learner feedback / quality review → provider and content listing | Keep review independent, versioned and appealable |
| Support to product operations | Repeated case pattern or outage | Support / safety cases → product, reliability or policy owner | Aggregate safely; preserve case confidentiality and assign remediation ownership |

## 5. Child flow index

Each child flow has a bounded start, end conditions, parent relationship, primary actors, relevant screen families and canonical requirement owners. The IDs below are the stable flow IDs for this flow-first architecture. A listed screen is an entry/exit anchor, not proof that all controls or sub-states on that screen are complete.

| Flow ID | Child flow | Start condition | End conditions | Principal actors | Screen anchors / authoritative owners |
|---|---|---|---|---|---|
| FLOW-GF-001 | Public discovery and guest access | Public visit, search result, referral or shared link | Public exploration, verified public result, report, registration handoff or exit | Visitor, verifier, prospect, public system | JOB-S01, LRN-S01, SKL-S03, CRD-S07, TRS-S01; Information Architecture |
| FLOW-GF-002 | Identity, authentication and recovery | Join, sign-in, protected deep link, invitation or session expiry | Authenticated session, denied/expired session, recovery, support or safe exit | Person, identity service, support | IDN-S01…IDN-S09, PRO-S01; Identity feature spec and Access Control |
| FLOW-GF-003 | Onboarding, capability activation and context | First successful sign-in, invitation or role request | Personal workspace or approved organization/staff task context; pending/rejected/appealed capability | Person, organization admin, verifier, staff | IDN-S09…IDN-S13, ORG-S01…ORG-S05; Actor Catalogue and Access Control |
| FLOW-GF-004 | Learning discovery, enrollment and delivery | Learning goal, search, referral or assigned programme | Enrolled, completed, withdrawn, expired, refunded, externally fulfilled or blocked | Learner, instructor, provider, system, payment partner | LRN-S01…LRN-S11, PAY-S02…PAY-S04; Learning and Commerce features |
| FLOW-GF-005 | Instructor and creator lifecycle | Expert applies, creates content or receives an organization invitation | Published, rejected, revised, suspended, withdrawn or earnings settled | Instructor, author, reviewer, organization admin, finance | LRN creator screens, ORG screens, PAY-S10…PAY-S12; Learning, Trust and Commerce features |
| FLOW-GF-006 | Skill, assessment, project and credential evidence | Learning activity, employer assessment, project, issuer claim or imported evidence | Evidence accepted, corrected, disputed, expired, rejected or revoked | Learner, assessor, reviewer, issuer, verifier, system | SKL-S01…SKL-S05, ASM-S08…ASM-S15, PRJ-S01…PRJ-S09, CRD-S01…CRD-S12 |
| FLOW-GF-007 | Portfolio, career and opportunity discovery | Skill/evidence update, career goal or public portfolio visit | Saved plan, portfolio shared/revoked, opportunity saved/applied, or user exit | Person, career adviser, employer viewer | PRJ-S04…PRJ-S05, JOB-S01…JOB-S03, CAR screens; Portfolio and Career features |
| FLOW-GF-008 | Employer recruitment and hiring | Employer verified, requisition needed or job opened | Hired, rejected, withdrawn, expired, cancelled or closed with outcomes recorded | Employer owner, recruiter, hiring manager, interviewer, candidate, system | ORG-S01…ORG-S10, JOB-S12+, REC-S01…REC-S12, ASM-S19 |
| FLOW-GF-009 | Institution, cohort and workforce development | Programme approved, learner cohort created or workforce gap identified | Programme completed, placement, internal move, withdrawal or closure | Institution leader, placement officer, faculty, learner, employer, L&D, manager | ORG-S12+, CAM screens, LRN programme screens, REC screens |
| FLOW-GF-010 | Mentorship, review and expert services | Mentor approval, booking request, review assignment or service request | Session/review delivered, cancelled, disputed, refunded or closed | Mentee, mentor, reviewer, client, support, finance | MNT screens, PRJ-S09, PAY-S02…PAY-S12 |
| FLOW-GF-011 | Subscription, payment, refund and payout | Plan selection, paid action, renewal, cancellation or dispute | Entitled, fulfilled, refunded, disputed, expired, paid out or reconciled | Buyer, seller, finance, provider adapter, risk | PAY-S01…PAY-S19; Commerce feature and finance operating policy |
| FLOW-GF-012 | Community, communication and events | Community discovery, invitation, post, message or event | Published, attended, cancelled, reported, moderated, appealed or closed | Member, owner, organizer, moderator, system | SOC, MSG, COM and EVT screen groups |
| FLOW-GF-013 | Support, trust, moderation and appeals | User report, support request, risk signal or automated alert | Resolved, referred, contained, restricted, appealed, reversed or closed | User, support agent, moderator, investigator, appeal reviewer | TRS-S01…TRS-S20; Trust and Platform feature |
| FLOW-GF-014 | Data rights, account restriction and closure | Access/correction/export/deletion request, account restriction or closure | Request fulfilled, held, narrowed, denied with reasons, account closed or reactivated | Data subject, privacy ops, legal, system processors | IDN-S14…IDN-S24, TRS support screens; Identity and Privacy features |
| FLOW-GF-015 | Partner integration and platform operations | Partner application, external event, outage, release, incident or scheduled task | Enabled, degraded, suspended, exited, restored, rolled back or closed | Partner, developer, security, reliability, finance, system actors | PLT integration/ops screens, TRS staff screens; Integration and Operating Model |

## 6. Complete entry, onboarding and context flow

```mermaid
flowchart TD
    A["Entry: public page, deep link, invitation, notice, staff console"] --> B{"Public resource and action?"}
    B -- "Public read" --> C["Render public resource with visibility and freshness rules"]
    B -- "Protected action" --> D["Capture intended destination and action safely"]
    C --> E{"Continue with account action?"}
    E -- "No" --> Z["Return, save link or exit"]
    E -- "Yes" --> D
    D --> F{"Account exists and can authenticate?"}
    F -- "No" --> AG{"Birth date and country accepted? (IDN-F01)"}
    AG -- "No" --> RF["Refuse; store no personal data"]
    AG -- "Yes" --> G["Join and verify contact"]
    F -- "Yes" --> H["Sign in and evaluate risk"]
    G --> I{"Contact / identity verification succeeds?"}
    H --> J{"Authentication and step-up succeed?"}
    I -- "No" --> R["Keep safe draft; explain issue; retry, recover or support"]
    J -- "No" --> R
    R --> G
    R --> H
    I -- "Yes" --> K["Activate account; ages 13 to 17, where open, wait for a guardian (IDN-F09)"]
    J -- "Yes" --> L["Restore authorized session"]
    K --> M["Onboarding: profile, goals, preferences, privacy and accessibility"]
    L --> N["Resolve account state, capabilities, memberships and grants"]
    M --> N
    N --> O{"Account restricted or suspended?"}
    O -- "Yes" --> P["Restricted workspace: reason, own data, request, appeal and support"]
    O -- "No" --> Q["Choose personal or organization context"]
    Q --> S["Re-evaluate scope, role, consent, policy and entitlement"]
    S --> T["Role-aware dashboard and task inbox; a pending capability shows its status"]
    T --> U["Continue to intended destination only after action-level recheck"]
```

Key decisions:

- Public read access does not imply permission to save, contact, enroll, apply, purchase, export or act for an organization.
- Registration must collect only data required for the present transaction; optional profile completion remains skippable and resumable.
- Invitation acceptance binds the invitation to the intended recipient and organization; an expired, revoked or wrong-address invitation returns to a safe resolution state.
- Capability application is separate from role grant. Approval creates an eligible capability; an organization administrator or platform staff member grants the scoped role where applicable.
- A suspended or restricted account is not redirected into a normal dashboard. It receives a restricted workspace with decision details, data rights, appeal and support routes as permitted.
- Every protected deep link rechecks current authorization and never auto-submits a payment, application, exam, offer or other consequential operation after session recovery.

## 7. Learning-to-evidence-to-career flow

```mermaid
flowchart TD
    A["Career goal, skill gap or learning search"] --> B["Discover and compare course, path, cohort or resource"]
    B --> C{"Is offering available, suitable and accessible?"}
    C -- "No" --> D["Explain missing prerequisite / availability / accessibility; show alternatives"]
    D --> B
    C -- "Yes" --> E["Review provider, rights, outcomes, price and completion rules"]
    E --> F{"Free, included, sponsored or paid?"}
    F -- "Paid" --> G["Order / checkout / payment provider"]
    F -- "Free or entitled" --> H["Validate entitlement and enrollment eligibility"]
    G --> I{"Payment result definitive?"}
    I -- "No / timeout" --> J["Check provider status by idempotency reference; do not charge again blindly"]
    J --> I
    I -- "Failed" --> K["Show unpaid state; retry or choose another method; preserve basket"]
    K --> G
    I -- "Succeeded" --> H
    H --> L{"Prerequisites, seat, cohort and rights checks pass?"}
    L -- "No" --> M["Reject or waitlist with precise reason and next step"]
    L -- "Yes" --> N["Create enrollment and grant time/scope-limited learning entitlement"]
    N --> O["Learn, practice and resume across devices where licensed"]
    O --> P{"Assessment or assignment required?"}
    P -- "No" --> S["Completion rules evaluated"]
    P -- "Yes" --> Q["Submit attempt / assignment / project"]
    Q --> R["Automated checks plus assigned human review as configured"]
    R --> S
    S --> T{"Completion criteria met?"}
    T -- "No" --> U["Feedback, remediation, allowed retry or appeal"]
    U --> O
    T -- "Yes" --> V["Issue course completion evidence with provenance"]
    V --> W["Update skills / project / portfolio view"]
    W --> X{"Credential criterion met and issuer authorized?"}
    X -- "Yes" --> Y["Issue credential; expose verification and dispute status"]
    X -- "No" --> Z["Retain non-credential evidence; explain limitation"]
    Y --> AA["Person selectively shares portfolio/evidence"]
    Z --> AA
    AA --> AB["Career discovery / applications / internal mobility"]
```

This flow treats completion, assessment result, skill evidence and credential as different objects. The system must not infer an accredited qualification from a course completion badge; a credential is issued only by an authorized issuer under stated criteria. An assessment result may be pending, appealed, voided or corrected. A learner may withdraw or lose access while permitted personal records and legal/issuer records follow their own retention rules.

## 8. Employer, candidate and hiring flow

```mermaid
sequenceDiagram
    autonumber
    participant E as Employer owner/admin
    participant V as Verification analyst
    participant R as Recruiter
    participant C as Candidate
    participant S as TalentSphere
    participant H as Hiring manager / panel
    E->>S: Create organization and submit verification evidence
    S->>V: Queue organization claim for independent review
    V->>S: Approve, request evidence, limit or reject with reason
    S-->>E: Notify status and appeal/re-submit route
    E->>R: Grant requisition-scoped role
    R->>S: Draft requisition/job with job criteria, terms and process
    S->>S: Validate policy, required fields, entitlement and moderation
    S-->>R: Publish, return for correction or reject with reason
    S-->>C: Make eligible job discoverable
    C->>S: Review terms, choose evidence and submit application
    S->>S: Check deadline, eligibility, duplicate state and consent
    S-->>C: Receipt and application status
    S-->>R: Add application to authorized candidate queue
    R->>S: Review against stated criteria, record attributable outcome
    S-->>C: Notify advancement, request or rejection outcome
    R->>C: Invite assessment/interview with accommodation route
    C->>S: Accept, decline, request adjustment or reschedule
    S->>H: Provide minimized candidate packet and assigned scorecard
    H->>S: Submit independent scorecards and conflict declarations
    S->>S: Enforce visibility, deadline and separation of duties
    H->>S: Hiring manager records human decision and reasons
    S-->>R: Approval/offer preparation task
    R->>S: Prepare offer, authorized approver signs/sends
    S-->>C: Secure offer and expiry details
    C->>S: Accept, decline, negotiate or allow expiry
    alt Accepted
        S->>S: Record the hire and fill the requisition when accepted offers equal its openings
    else Declined or expired
        S->>S: Record the outcome and keep the requisition open
    end
    S-->>E: Hiring and process analytics within approved purpose
    S-->>C: Outcome receipt and permitted feedback/appeal route
```

**Guardrails:** employer verification is not a guarantee that every vacancy is safe; the first 3 posts (config) of an organization and every post with a hold finding wait for a staff decision (JOB-B07). Candidate evidence is disclosed only for the selected purpose and recipient. Interviewers see only the assigned packet. Hiring decisions remain attributable to a named human; a model score or recommendation is never the sole adverse decision. Every candidate receives a defined status, withdrawal path and communication outcome.

## 9. Instructor, mentor and reviewer flows

Instructor and creator flow:

1. Discover creator/instructor capability; apply or accept an organization invitation.
2. Verify identity/qualifications and confirm content rights, payout identity and any required safeguarding checks.
3. Receive an explicit capability outcome: approved, pending, rejected with reason, resubmission allowed, suspended or withdrawn.
4. Create a versioned course/programme, learning outcomes, prerequisite map, accessible content, assessment, rubric, license and refund/completion rules.
5. Submit for quality, safety, accessibility, rights and policy review.
6. Reviewer approves, requests revision, rejects or escalates; the author may revise or appeal according to policy.
7. Publish the approved version; update discovery only after publication.
8. Monitor learner progress and complaints; respond to reviews/appeals without changing historical results.
9. Receive settlement/payout only after the relevant payment, refund, chargeback, tax and payout checks; a displayed sale is not automatically withdrawable funds.
10. Pause, archive, transfer or exit the creator capability; preserve learner access and evidence according to the agreed license and policy.

Mentor/reviewer flow:

1. Apply/accept appointment, verify identity and declared expertise, conflicts and eligibility.
2. Define service scope, availability, cancellation rules, fees (if any), confidentiality and safeguarding boundaries.
3. Accept an assigned or booked session/review only when scope and conflict checks pass.
4. Run the session or assess the submission using the assigned rubric; record completion, feedback and evidence limits.
5. Escalate safety or integrity concerns through a separate case process; do not adjudicate own appeal.
6. Close, reschedule, decline or dispute the engagement; notify both parties and return to booking/review history.
7. Track quality, workload, complaints and payouts; permit suspension, remediation, appeal or offboarding.

## 10. Organization, institution and enterprise flows

Organization setup is independent of a person's profile. The organization has its own legal/operational identity, verification, membership, role grants, policies, billing account, entitlements and closure lifecycle. A human may own an organization while also being a learner or instructor in personal context.

- **Employer:** create organization → verify representative/entity → define members and separation of duties → create requisition → moderate/publish job → review applicants → interview/offer/hire → close all candidate outcomes → report.
- **Institution:** verify institution and authority → create programme/cohort → define data authority and student notice → invite staff and learners → map curriculum/assessment → operate placements → manage disputes/withdrawals → report aggregate outcomes.
- **Enterprise:** configure organization hierarchy and policies → integrate identity/HR/LMS under narrow scopes → identify skills needs → offer learning → permit internal mobility → measure only approved aggregate/role-scoped outcomes.
- **Training provider:** verify seller and issuer claims → publish catalogue/programmes → enroll learners → deliver or integrate learning → issue only authorized proof → handle refunds, support and rights.
- **Agency:** validate client mandate → scope recruiter access to specific clients/requisitions → disclose agency relationship to candidates → keep client and cross-tenant data separated → expire/deactivate access when mandate ends.

## 11. Commerce and subscription flow

```mermaid
flowchart TD
    A["Plan, course, booking, ticket or paid service selected"] --> B["Resolve buyer and acting context"]
    B --> C{"Can this buyer purchase this item?"}
    C -- "No" --> D["Explain eligibility, policy, tax or region restriction; no order"]
    C -- "Yes" --> E["Resolve price, tax, currency, seller and commercial terms"]
    E --> F["Create pending order with idempotency reference"]
    F --> G["Provider authorization / redirect / confirmation"]
    G --> H{"Definitive provider status?"}
    H -- "Pending / unknown" --> I["Reconcile by provider reference; block duplicate payment"]
    I --> H
    H -- "Failed" --> J["Mark failed/expired; preserve safe retry or alternate method"]
    J --> G
    H -- "Succeeded" --> K["Record ledger entry and fulfill order"]
    K --> L["Create/refresh entitlement or service booking"]
    L --> M["Invoice / receipt / buyer status"]
    K --> N["Seller balance subject to holds, refunds and disputes"]
    N --> O["Payout eligibility and dual-control checks"]
    O --> P["Provider payout and reconciliation"]
    K --> Q["Refund / chargeback / dispute request"]
    Q --> R["Evidence review and accountable decision"]
    R --> S["Full/partial refund, representment, rejection or escalation"]
    S --> N
```

Subscription state and entitlement state are separate. Cancellation may stop renewal without removing already-paid access immediately; past-due, grace, downgrade, usage cap and expiration behavior must be defined per plan. Payment success is not fulfillment success; fulfillment failure enters a retry/reversal/support process. High-risk refunds, payout changes and adjustments require separation of duties and immutable audit evidence.

## 12. Support, trust, moderation and administrative flow

A report, support request, moderation case, privacy request, verification case, payment dispute and account action are different case types. Each needs a responsible queue, purpose-limited evidence, priority/SLA, conflict-of-interest check, accountable outcome, notification policy, appeal route and audit trail.

```mermaid
flowchart TD
    A["Report, support request, automated signal or staff referral"] --> B["Intake: identity / anonymous eligibility, category, consent and attachments"]
    B --> C["Triage: severity, urgency, vulnerable person and SLA"]
    C --> D{"Which case family?"}
    D --> E["Support / product issue"]
    D --> F["Trust / moderation / safety"]
    D --> G["Verification / identity / organization"]
    D --> H["Finance / refund / payout"]
    D --> I["Privacy / data rights / legal"]
    E --> J["Assigned agent investigates with minimized access"]
    F --> K["Containment if justified; investigator builds case record"]
    G --> L["Independent verification analyst checks evidence"]
    H --> M["Finance operator reconciles provider and ledger"]
    I --> N["Privacy/legal verifies scope, purpose, deadline and holds"]
    J --> O["Resolution / referral / workaround"]
    K --> P["Reasoned action / no action / escalation"]
    L --> Q["Approve / request evidence / limit / reject"]
    M --> R["Refund / hold / release / dispute / reconcile"]
    N --> S["Access / correct / export / delete / hold / reasoned refusal"]
    O --> T["Notify requester; close or reopen"]
    P --> U["Notify safely; allow appeal where applicable"]
    Q --> T
    R --> T
    S --> T
    U --> V["Independent appeal review"]
    V --> W["Uphold / vary / reverse / remit"]
    W --> T
```

Administrative access is never a generic superuser permission to inspect all user content. Staff actions require a purpose, assignment, narrow record set, time-bound elevation where needed, immutable audit, and separation between investigation and appeal. Platform configuration, role/grant management, billing, refunds, payouts, verification, account restriction and legal holds are separate permission families.

## 13. Data rights and account lifecycle flow

Account closure is a multi-system process, not a single delete button. The person first sees affected features, outstanding obligations, subscriptions, organization memberships, financial records, issued credentials, legal holds and data export choices. The service verifies authority, provides a cancellation/recovery window only where policy permits, propagates requests to processors and search/indexing systems, and records any retention exception with purpose and expiry. Organization membership offboarding must not delete a person's personal identity or portable evidence.

Terminal outcomes include: active; restricted; appeal pending; reactivated; closure pending; closed; deletion/anonymization complete; or retention-limited with an explained legal/operational basis. These statuses must be distinct across account, membership, role grant, subscription, entitlement, payment, credential and data-rights request objects.

## 14. Integration and system-process flow

External providers and machine actors participate through bounded contracts. The product flow must identify who owns the source data, what purpose allows transfer, who can initiate and revoke, what state callback is authoritative, how duplicates/replays are handled, and what happens on provider outage or exit.

| Process class | Example | Product-level execution requirement | Failure and recovery |
|---|---|---|---|
| Synchronous | Permission check, enrollment eligibility, role grant, purchase confirmation where definitive | Do not report completion until required checks and durable state are confirmed | Fail closed for authorization; preserve inputs and show safe retry |
| Asynchronous/event-triggered | Notification, evidence projection, search indexing, partner webhook, credential status refresh | Emit a versioned event with actor/purpose/correlation; make processing idempotent and observable | Retry with backoff; quarantine invalid events; show pending state; reconcile |
| Scheduled | Subscription renewal, expiry, payout batch, retention/deletion job, reminder, analytics rollup | Define owner, due time, timezone, grace period, batch boundaries and late execution behavior | Re-run safely, alert owner, avoid duplicate charge/message/payout |
| Human queue | Content approval, organization verification, moderation, appeal, assessment grading | Assign responsibility, SLA, evidence access, conflict check, outcome reason and handoff | Reassign/escalate, notify delay, preserve evidence and right to appeal |
| External redirect/callback | Identity, payment, calendar, video, credential issuer | Bind request/response to the initiating transaction and authorized state | Validate signatures/state, reconcile unknown outcome and provide return/resume |

## 15. Failure and recovery invariants across the ecosystem

| Failure | User-visible response | System behavior | Recovery / final state |
|---|---|---|---|
| Invalid or missing input | Field-specific explanation; retain safe input | Reject before side effect | Correct and retry; no object transition |
| Unauthorized or wrong context | Neutral denial without record-existence leakage | Deny and audit; never trust hidden navigation | Switch valid context or request scoped grant |
| Expired session / link | Explain expiry without replaying sensitive action | Revalidate transaction and revoke invalid token | Re-authenticate, request fresh link, return to safe source |
| Provider timeout / unknown payment | Show pending, not paid or failed | Query by idempotency/provider reference | Reconcile before retry; settle to succeeded/failed/manual review |
| Duplicate callback or request | No duplicate fulfillment | Deduplicate by stable transaction/event key | Return existing result and audit replay |
| Upload/processing failure | Progress/error with retry or cancel | Quarantine untrusted files and avoid partial publication | Resume/re-upload; manual review if scan uncertain |
| Rejected approval/content | State reason and remediation/appeal route | Preserve draft/history; do not publish | Revise, resubmit or close |
| Withdrawn application / cancelled role | State final status and any remaining obligation | Stop future stage tasks and notify affected participants | Return to opportunity discovery; retain lawful audit |
| Assessment outage | Allow safe pause/resume where policy permits | Record attempt checkpoints and outage evidence | Resume, reschedule, void or appeal under explicit rule |
| Integration outage | Show degraded service and data freshness | Queue/retry, circuit-break or disable unsafe action | Reconcile and restore or use approved fallback |
| Account restriction | Explain allowed access and reason category | Block restricted actions; retain rights/appeal paths | Appeal, remediation, expiry or reactivation |
| Deletion blocked by retention | Explain categories and review date | Separate data deleted, anonymized and retained | Complete eligible scope; legal review for disputed hold |

## 16. Traceability and change control

The traceability relation is many-to-many and must be machine-auditable:

`USER → ACCOUNT → ROLE/CONTEXT → PERMISSION → FLOW → JOURNEY → SCREEN → TRANSITION → ACTION → DECISION → FR/NFR → BR → DATA → INT/EVT → TEST → RELEASE`

Additional relations: `GAP` affects all relevant nodes; `DOC` has one owner; `SEC` constrains access/data/integration/operations; and external source evidence supports (but does not itself approve) the related decision.

**Identifier namespaces for this flow architecture:**

| Prefix | Meaning | Rule |
|---|---|---|
| `FLOW-GF-###` | Parent and child greenfield flow | One bounded business outcome; no reused ID |
| `NAV-GF-####` | Candidate/detailed screen transition in the flow-first catalogue | One source-to-destination candidate edge; each actionable branch gets its own contract |
| `ACT-GF-####` | Cross-cutting action contract | One meaningful operation, not one visual control by default |
| `DEC-GF-####` | Product decision branch | Conditions and outcomes must be exhaustive for the stated scope |
| `STATE-GF-####` | Lifecycle audit item | One state and recovery audit work item; not a domain state code |
| `GAP-GF-####` | Flow defect or missing product definition | Cannot close without synchronized docs and verification |
| `TC-GF-####` | Proposed test scenario identifier | A scenario definition is not evidence that a test was run |

Existing UJ, JRN, BP, SCR, feature, FR, BR, permission, entity, integration and test identifiers remain valid in their source namespaces. Do not renumber or duplicate them. Where existing taxonomies conflict, record a crosswalk and a decision rather than silently translating.

## 17. Validation state and remaining work

This document establishes a **draft parent graph** and stable child-flow IDs. It does not validate the 405 existing screen diagrams, the 136 lifecycle diagrams, all 27 narrative journeys, the 50 proposed service journeys, or every role/control branch.

The next required work is:

1. Owner review of the proposed join between the actor catalogue and Access Control (UXF-013), then the lifecycle stages of each actor (UXF-015).
2. Reconcile UJ-01…27 with JRN-001…050 as complementary person journeys and reusable service workflows (UXF-014).
3. Complete the contracts of the remaining screen edges in the transition catalogue (UXF-012).
4. Decompose overlays into action contracts where they have an independent purpose (UXF-002, UXF-003).
5. Audit the 136 state diagrams and the cross-role handoffs, with expiry, timeout, rejection and appeal (UXF-004, UXF-016, UXF-019).
6. Join every adopted branch to requirement, rule, permission, data, integration, test and release (UXF-017, UXF-018, UXF-020).
7. Review the diagrams for readability, and the flows with people of each role and with assistive technology. A clean render is not usability evidence.
8. Resolve or explicitly block critical and high gaps; a written proposal does not resolve a policy or market question.
9. Record owner decisions in the Decision Register and update SSOT only after explicit adoption.

**Current status:** PARTIAL — the ecosystem is connected at parent-flow level and its major child flows are indexed; detailed transition contracts, crosswalks, state audits, external validation and approval remain open.
