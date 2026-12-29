# Cross-Role Handoff and Swimlane Register

**Document ID:** DOC-CROSSROLE-SWIMLANE-001  
**Status:** DRAFT — actor-separated workflows; destination permission, exact event IDs and acceptance references remain open  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Journey crosswalk:** [Journey Reconciliation](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md)  
**Existing source processes:** [BRD §13](../01-product/BRD.md#13-business-processes) and [BP-01…BP-13 diagrams](flows/cross-role-business-processes.md)  
**Authorization authority:** [Access Control](../02-architecture/ACCESS_CONTROL.md)

## 1. Handoff model

A multi-actor process is not complete merely because a Mermaid line connects one role to another. Every handoff must identify:

- initiating actor and the authority that permits the action;
- named receiving actor or queue, with current assignment/scope;
- task or object state transferred and the minimum data needed;
- system acknowledgement, durable record and correlation/reference;
- notification or queue semantics, including retry and recipient preference;
- receiver accept, decline, reject, delegate or timeout behavior;
- deadline, escalation, reassignment and conflict-of-interest controls;
- terminal outcome and any appeal, dispute, correction or recovery path.

The actor lane, system lane and external-provider lane are separate. A user-visible success message is emitted only after the authoritative state change is confirmed. A notification attempt is not proof that the receiver accepted the work.

## 2. Responsibility and permission boundaries

| Participant family | Responsibility | Authority boundary |
|---|---|---|
| Individual / learner / candidate | Initiate own request, choose what evidence to share, complete assigned work, withdraw or appeal | Own records and explicitly consented disclosure; no access to other people’s records |
| Instructor / mentor / reviewer / assessor | Deliver assigned learning, mentoring or evaluation | Assigned course/cohort/submission/session only; conflict recusal; no self-review of appeal |
| Organization owner/admin | Verify organization, grant/revoke scoped memberships and operate policies | Organization scope only; finance, hiring, privacy and trust actions require distinct permissions |
| Recruiter | Manage assigned requisition pipeline and candidate communication | Candidate data only for active mandate/requisition and purpose |
| Hiring manager / panel | Define criteria, independently evaluate, make accountable human decision | Assigned requisition/interview; interviewer scope is minimized; separation of duties |
| Institution/faculty/placement | Manage approved programmes, cohorts, assessment and placement | Approved institutional purpose, cohort and student-data authority; no blanket portfolio disclosure |
| Finance operator | Reconcile orders, refunds, payouts and ledger exceptions | Assigned financial records; dual control for high-impact adjustments; cannot alter evidence or hiring decisions |
| Support / moderator / investigator | Triage requests, investigate reports and enforce approved policy | Case-scoped, minimized evidence; no generic content browsing; independent appeal reviewer |
| Privacy/legal operations | Resolve data rights, legal holds and regulatory response | Verified subject/authority, jurisdiction and purpose; record scope and retention exception |
| Platform operations / partner | Maintain integrations, incidents and external service contracts | Approved scopes and workload identity; no user-level business decision authority |
| Automated system actors | Route tasks, enforce deadlines, update derived views, send notifications and reconcile events | Pre-authorized idempotent operation only; risk signals are not final sanctions |

## 3. Key cross-role workflows

### XRF-001 — Learner enrollment and instructor delivery

**Parent flows:** FLOW-GF-004, FLOW-GF-005, FLOW-GF-011  
**Screens:** LRN-S01…LRN-S10; PAY-S02…PAY-S04; instructor authoring/teaching screens  
**Start:** Learner opens an offering or receives a programme assignment.  
**End:** Enrollment active and learning completed/withdrawn/expired; any paid fulfillment/refund settled.

```mermaid
flowchart TD
 subgraph L["Learner"]
  L1["Discover offering"] --> L2["Review terms, prerequisites and accessibility"]
  L2 --> L3["Enroll / accept assignment"]
  L8["Learn, submit and request feedback"]
 end
 subgraph P["Platform"]
  P1["Check publication, eligibility, seat and duplicate state"]
  P2{"Paid or entitlement required?"}
  P3["Create enrollment and access grant"]
  P4["Record progress, attempts and completion"]
  P5["Notify participants and update evidence"]
 end
 subgraph I["Instructor / provider"]
  I1["Publish approved course version"] --> I2["Manage cohort and content"]
  I3["Review submission / give feedback"]
 end
 subgraph PAY["Payment partner / finance"]
  F1["Authorize and report payment result"]
  F2["Reconcile fulfillment, refund and seller balance"]
 end
 L1 --> P1
 L3 --> P1 --> P2
 P2 -- "Paid" --> F1 --> P3
 P2 -- "Free / sponsored / already entitled" --> P3
 I1 --> I2 --> P1
 P3 --> I2 --> L8
 L8 --> I3 --> P4
 P4 --> P5 --> L8
 P4 --> F2
```

**Handoff contract:** The learner owns the enrollment request; the platform owns eligibility and enrollment state; the provider owns instructional content and rubric version; an authorized instructor reviews assigned work; the payment provider owns its payment status while TalentSphere reconciles order/entitlement state.

**Decisions and exceptions:** Offering unpublished/withdrawn, no seat, prerequisite missing, payment failed/unknown, instructor unavailable, late submission, review conflict, learner withdrawal, refund request or credential criteria unmet. Unknown payment status must be reconciled by provider reference before retry. Enrollment denial must not expose private cohort data. Instructor feedback cannot be converted into verified skill evidence without a governed evidence rule.

### XRF-002 — Instructor content submission and administrative approval

**Parent flows:** FLOW-GF-005, FLOW-GF-004, FLOW-GF-013  
**Screens:** authoring, content-review queue, version detail, learner catalogue/player, support/report screens  
**Start:** Instructor submits a draft content version for review.  
**End:** Version published, returned for revision, rejected, withdrawn or taken down with appeal/retention handling.

```mermaid
flowchart TD
 subgraph A["Instructor / author"]
  A1["Create version and declare rights"] --> A2["Submit for review"]
  A5["Revise, resubmit or appeal"]
 end
 subgraph S["Platform workflow"]
  S1["Freeze submitted version and verify required metadata"]
  S2["Assign independent reviewer and check conflict"]
  S3{"Decision"}
  S4["Publish exact approved version"]
  S5["Record reason, notify author and retain history"]
 end
 subgraph R["Content reviewer / administrator"]
  R1["Review quality, rights, accessibility and safety"]
  R2["Approve / request changes / reject / escalate"]
 end
 subgraph D["Learner / discovery"]
  D1["View published version"]
  D2["Report issue or request support"]
 end
 A2 --> S1 --> S2 --> R1 --> R2 --> S3
 S3 -- "Approve" --> S4 --> D1
 S3 -- "Revise / reject" --> S5 --> A5
 D1 --> D2 --> S2
```

**Handoff contract:** Author is responsible for accuracy, license and declared provenance; reviewer is responsible for an independent policy decision; platform records version and review reason; a second reviewer handles appeal or conflict. Review approval is not equivalent to legal clearance of an unverified rights claim.

**Exceptions:** Rights evidence missing, reviewer conflict, inaccessible content, unsafe material, external media license expiry, duplicate version, abuse report, appeal or takedown. The prior published version remains governed by its version/license state; new draft approval must not rewrite completed learner records.

### XRF-003 — Project submission and assessor evaluation

**Parent flows:** FLOW-GF-006, FLOW-GF-010  
**Screens:** LRN-S08/LRN-S10, PRJ-S01…PRJ-S09, assigned review/grading screens, SKL/CRD evidence screens  
**Start:** Learner submits a work sample or project for evaluation.  
**End:** Accepted, returned for revision, rejected, disputed or withdrawn; evidence is separately issued only where criteria are met.

```mermaid
flowchart TD
 subgraph U["Learner / team"]
  U1["Create work and attribute contributions"] --> U2["Submit version and required declarations"]
  U6["Revise, withdraw or dispute"]
 end
 subgraph SYS["Platform"]
  S1["Check deadline, ownership, artifact safety and submission state"]
  S2["Assign eligible conflict-free reviewer"]
  S3["Freeze rubric/version and preserve receipt"]
  S4{"Evaluation outcome"}
  S5["Attach accepted evidence reference if criteria permit"]
 end
 subgraph R["Reviewer / assessor"]
  R1["Open assigned anonymized or disclosed work"]
  R2["Evaluate against rubric and record reasons"]
 end
 subgraph P["Instructor / programme owner"]
  P1["Resolve reassignment, late work or appeal routing"]
 end
 U2 --> S1 --> S2 --> S3 --> R1 --> R2 --> S4
 S4 -- "Accepted" --> S5
 S4 -- "Revise / reject" --> U6
 S4 -- "Conflict / missing reviewer" --> P1 --> S2
```

**Handoff contract:** Submitter controls source artifacts and attribution; platform freezes the submission/rubric; reviewer can evaluate only assigned work; instructor/programme owner handles reassignment and policy exceptions; appeal goes to an independent reviewer.

**Exceptions:** File scan failure, late submission, duplicate/replayed submit, co-author dispute, reviewer conflict, missed SLA, appeal or rubric version change. The learner sees pending status until evaluation is final. No score or review opinion should become a credential automatically.

### XRF-004 — Mentor booking and session completion

**Parent flows:** FLOW-GF-010, FLOW-GF-011, FLOW-GF-013  
**Screens:** mentor directory/profile, availability, booking/session, feedback, support, checkout/refund  
**Start:** Mentee requests an available mentor slot or accepts an assignment.  
**End:** Session completed, cancelled, rescheduled, no-show, disputed or refunded.

```mermaid
flowchart TD
 subgraph M["Mentee"]
  M1["Discover mentor and scope"] --> M2["Request slot and disclose purpose"]
  M6["Attend, reschedule or cancel"]
  M7["Give feedback or raise concern"]
 end
 subgraph SYS["Platform"]
  S1["Check mentor approval, availability, eligibility and conflict"]
  S2["Reserve slot and create booking state"]
  S3["Send invitations and reminders"]
  S4["Record attendance and session completion"]
 end
 subgraph E["Mentor"]
  E1["Accept / decline / propose another slot"]
  E2["Conduct session and record agreed outcome"]
 end
 subgraph PAY["Payment provider / finance"]
  P1["Authorize payment or validate entitlement"]
  P2["Settle, refund or hold amount by dispute state"]
 end
 M2 --> S1 --> S2
 S2 -- "By request" --> E1
 S2 -- "Instant booking" --> P1
 E1 -- "Accept" --> P1
 E1 -- "Decline" --> S5["Release the slot; nothing is charged"]
 P1 --> S3 --> M6 --> E2 --> S4 --> M7 --> P2
```

**Handoff contract:** Mentee controls booking request and selected purpose; platform manages slot/booking state; mentor accepts only within declared expertise and policy; payment provider supplies payment truth; support/appeal handles contested conduct or refund separately.

**Exceptions:** Mentor verification expiry, conflicting booking, decline, reschedule, no-show, network failure, safeguarding concern, payment timeout or complaint. Rebooking must not double-charge; attendance is not proof of a good outcome; sensitive session content is not exposed to finance.

### XRF-005 — Credential issuance, verification and dispute

**Parent flows:** FLOW-GF-006, FLOW-GF-001, FLOW-GF-013, FLOW-GF-014  
**Screens:** CRD-S01…CRD-S12; evidence/skill pages; public verification  
**Start:** Authorized issuer decides a person meets a published criterion.  
**End:** Credential issued and verifiable, held/pending, corrected, expired, disputed or revoked.

```mermaid
flowchart TD
 subgraph H["Credential holder"]
  H1["Review eligibility and consent"] --> H2["Receive and inspect credential"]
  H3["Share selected verification link"]
  H4["Challenge inaccurate or revoked evidence"]
 end
 subgraph I["Issuer"]
  I1["Check issuer authority, identity and criteria"]
  I2["Record human/authorized issuance decision"]
  I3["Correct, renew or revoke under issuer policy"]
 end
 subgraph SYS["TalentSphere"]
  S1["Validate issuer scope and criterion evidence"]
  S2["Create verifiable status and audit record"]
  S3["Serve minimum public/consented verification result"]
  S4["Route dispute and downstream notifications"]
 end
 subgraph V["Verifier"]
  V1["Scan or open verification URL"]
  V2["Read authenticity, scope, expiry and status"]
 end
 I1 --> S1 --> I2 --> S2 --> H2
 H2 --> H3 --> V1 --> S3 --> V2
 H4 --> S4 --> I3 --> S2
```

**Handoff contract:** Issuer is the authority for the credential claim and correction/revocation; holder controls optional sharing; TalentSphere validates source/issuer status and exposes a minimized response; verifier receives only authenticity, scope and current status.

**Exceptions:** Issuer unverified, key/status service unavailable, holder identity mismatch, expiry, dispute, incorrect metadata, revoked credential or issuer closure. Unknown is not equivalent to valid. Revocation is not hidden by a stale cached verification result.

### XRF-006 — Candidate application, recruiter review and offer

**Parent flows:** FLOW-GF-007, FLOW-GF-008, FLOW-GF-013  
**Screens:** JOB-S01…JOB-S06, REC-S01…REC-S13, interview screens (REC-S07…REC-S09, ASM-S19), offer screens (REC-S11, REC-S12)  
**Start:** Candidate applies to an active role after reviewing employer, job terms and evidence use.  
**End:** Candidate hired, rejected, withdrew or expired; all applicants receive a recorded outcome.

```mermaid
flowchart TD
 subgraph C["Candidate"]
  C1["Review job and employer terms"] --> C2["Select evidence and consent"] --> C3["Submit application"]
  C7["Complete assessment / interview"] --> C8["Accept, negotiate or decline offer"]
 end
 subgraph SYS["Platform"]
  S1["Validate eligibility, deadline, duplicate and consent"]
  S2["Create immutable receipt and scoped candidate packet"]
  S3["Route queue task and notify recruiter"]
  S4{"Stage outcome"}
  S5["Record final status and notify candidate"]
 end
 subgraph R["Recruiter"]
  R1["Review against published criteria"]
  R2["Request interview / reject / shortlist"]
  R3["Prepare offer and request approval"]
 end
 subgraph H["Hiring manager / panel"]
  H1["Submit independent scorecards"]
  H2["Record human decision and reason"]
  H3["Approve authorized offer terms"]
 end
 subgraph EXT["External communication / assessment provider"]
  E1["Deliver interview invitation / assessment"]
  E2["Return result/availability status"]
 end
 C3 --> S1 --> S2 --> S3 --> R1 --> R2 --> S4
 S4 -- "Advance" --> E1 --> E2 --> C7 --> H1 --> H2
 H2 -- "Selected" --> R3 --> H3 --> C8
 H2 -- "Not selected" --> S5
 S4 -- "Reject / withdraw / expire" --> S5
 C8 --> S5
```

**Handoff contract:** Candidate decides what to disclose and can withdraw; recruiter handles only assigned requisition; hiring manager owns the human selection decision; interviewers score independently; platform maintains stage history and routes tasks; assessment provider returns its result without deciding hiring.

**Exceptions:** Closed job, stale requisition, duplicate application, consent withdrawn, recruiter role revoked, scorecard conflict, interview outage, candidate no-show, rejected offer, offer expiry, candidate withdrawal, employer suspension. No silence-based rejection without an explicit agreed policy and notification; all final statuses are recorded.

### XRF-007 — Employer verification and job publication

**Parent flows:** FLOW-GF-003, FLOW-GF-008, FLOW-GF-013  
**Screens:** ORG-S01…ORG-S10, verification queue, JOB-S12+, moderation  
**Start:** Employer representative creates organization and submits verification.  
**End:** Organization verified/limited/rejected/closed; each job separately approved, published, paused or removed.

```mermaid
flowchart TD
 subgraph E["Employer owner"]
  E1["Create organization and attest authority"] --> E2["Submit evidence and job draft"]
 end
 subgraph SYS["Platform"]
  S1["Create pending org; limit protected actions"]
  S2["Verify representative/entity; check risk"]
  S3{"Organization result"}
  S4["Apply job policy checks and moderation"]
  S5{"Job result"}
 end
 subgraph V["Verification / moderation staff"]
  V1["Review evidence independently"]
  V2["Approve, request evidence, limit or reject"]
  V3["Review job terms and scam/discrimination signals"]
 end
 subgraph C["Candidate"]
  C1["See published job and report it if needed"]
 end
 E1 --> S1 --> E2 --> S2 --> V1 --> V2 --> S3
 S3 -- "Verified" --> S4
 S4 -- "First 3 posts (config), hold finding or other required staff check" --> V3 --> S5
 S4 -- "Otherwise" --> S5
 S3 -- "Limited / rejected / more evidence: drafts only" --> E2
 S5 -- "Published" --> C1
 S5 -- "Returned / rejected / paused" --> E2
```

**Handoff contract:** Owner attests representative authority; verification analyst makes an independent organization decision; moderator reviews the first 3 posts (config) of an organization and every post with a hold finding (JOB-B07); platform records exact decision and scope; candidates see status disclosures and have a report route.

**Exceptions:** Incomplete evidence, beneficial-owner/representative mismatch, organization false positive, changed legal entity, fake job signal, missing pay/terms, prohibited criteria, appeal or suspension. Organization verification never guarantees a job is safe.

### XRF-008 — Institution placement programme

**Parent flows:** FLOW-GF-004, FLOW-GF-006, FLOW-GF-008, FLOW-GF-009, FLOW-GF-013  
**Screens:** ORG-S12+, CAM placement, student, employer and recruitment screens  
**Start:** Institution approves a cohort or placement programme.  
**End:** Learner placed/declined/withdrawn/deferred and programme close reconciled.

```mermaid
flowchart TD
 subgraph I["Institution leader / placement officer"]
  I1["Verify programme authority and create cohort"] --> I2["Define notice, eligibility and placement rules"]
  I6["Resolve exceptions and close cohort"]
 end
 subgraph F["Faculty / learner"]
  F1["Faculty maps readiness criteria"] --> F2["Learner reviews notice and chooses participation"]
  F3["Learner consents to a specific employer/application"]
 end
 subgraph SYS["Platform"]
  S1["Validate roster, purpose and access scopes"]
  S2["Offer approved opportunities to eligible cohort"]
  S3["Create consented application/placement handoff"]
  S4["Record status, feedback and outcome"]
 end
 subgraph E["Employer / recruiter"]
  E1["Publish approved opportunity"] --> E2["Review only candidates who applied"]
  E3["Confirm placement / decision"]
 end
 I1 --> I2 --> S1 --> F1 --> E1 --> S2 --> F2 --> F3 --> S3 --> E2 --> E3 --> S4 --> I6
```

**Handoff contract:** Institution controls programme/roster authority; learner chooses whether to participate and where evidence is shared; recruiter receives only a specific application packet; faculty supports readiness but does not make employer selection; platform records consent and placement outcome.

**Exceptions:** Wrong roster, student withdraws, institution access expires, employer withdraws role, no placement, accommodation request, data authority disputed, delayed outcome or complaint. Institution-wide cohort presence does not imply consent to send every student profile to every employer.

### XRF-009 — Support escalation and administrative intervention

**Parent flows:** FLOW-GF-013, FLOW-GF-014  
**Screens:** TRS-S01…TRS-S20; relevant account, verification or finance queue  
**Start:** User files support/report or an allowed system signal creates a case.  
**End:** Resolved, referred, contained, actioned, appealed, reversed or closed.

```mermaid
flowchart TD
 subgraph U["Requester / affected user"]
  U1["Submit report or request"] --> U2["Track status, respond or appeal"]
 end
 subgraph SYS["Platform"]
  S1["Validate intake and safe attachments"]
  S2["Classify case, urgency, SLA and access scope"]
  S3{"Case family / severity"}
  S4["Assign queue, deduplicate and record audit"]
  S5["Notify permitted participants"]
 end
 subgraph SUP["Support agent"]
  A1["Investigate with minimized record access"]
  A2["Resolve, explain or escalate"]
 end
 subgraph OPS["Specialist administrator"]
  O1["Trust / finance / privacy / identity decision"]
  O2["Record reason, evidence and remedy"]
 end
 subgraph AP["Independent appeal reviewer"]
  P1["Review without conflict"]
  P2["Uphold, vary, reverse or remit"]
 end
 U1 --> S1 --> S2 --> S3 --> S4 --> A1 --> A2
 A2 -- "Requires specialist authority" --> O1 --> O2 --> S5
 A2 -- "Resolved by support" --> S5
 O2 --> U2
 U2 -- "Appeal" --> P1 --> P2
 P2 -- "Uphold" --> S5
 P2 -- "Vary / reverse" --> S6["Apply the changed outcome"] --> S5
 P2 -- "Remit" --> O1
```

**Handoff contract:** Support is intake/triage and communication; only specialist roles decide trust/finance/privacy/identity mutations; appeal is independent; the requester receives permitted status/reason/remedy information; the platform records case access and action audit.

**Exceptions:** Anonymous report, duplicate report, attachment safety failure, imminent risk, case SLA breach, agent conflict, inaccessible requester, specialist queue unavailable, reopened issue or appeal deadline. Keep reporter identity confidential when policy requires; do not leak the subject's private data to the reporter.

### XRF-010 — Refund and payment dispute

**Parent flows:** FLOW-GF-011, FLOW-GF-013  
**Screens:** PAY-S02…PAY-S18, support/finance screens  
**Start:** Buyer requests refund, payment status is disputed or provider sends chargeback notice.  
**End:** Full/partial refund, dispute won/lost, request rejected with reason, or manual reconciliation.

```mermaid
flowchart TD
 subgraph B["Buyer"]
  B1["Open order and request refund / raise dispute"]
  B4["Provide evidence or appeal outcome"]
 end
 subgraph SYS["Platform"]
  S1["Check order owner, refundable amount, usage and duplicate case"]
  S2["Create refund/dispute case and place appropriate hold"]
  S3["Reconcile provider status and internal ledger"]
  S4["Apply approved result to entitlement and order"]
 end
 subgraph F["Finance operator"]
  F1["Investigate payment, fulfillment and refund policy"]
  F2["Approve / reject / escalate with required dual control"]
 end
 subgraph EXT["Payment provider"]
  E1["Confirm capture, reversal, refund or chargeback"]
 end
 B1 --> S1 --> S2 --> F1 --> F2
 F2 --> E1 --> S3 --> S4 --> B4
```

**Handoff contract:** Buyer can request a review; finance evaluates policy/ledger/provider evidence; high-impact adjustment requires independent approval; provider controls settlement status; platform controls order/entitlement state and customer notification.

**Exceptions:** Payment unknown, duplicate refund request, partial fulfillment, used service, seller balance insufficient, chargeback, wrong currency/amount, provider failure or finance conflict. A refund request is not a completed refund; a payment dispute does not automatically erase learning/credential history.

### XRF-011 — Moderation, restriction and independent appeal

**Parent flows:** FLOW-GF-013, FLOW-GF-014  
**Screens:** TRS-S01…TRS-S08, relevant user-owned status/appeal screen  
**Start:** Report, signal or policy incident triggers an assigned case.  
**End:** No action, warning, removal, temporary/permanent restriction, reversal or remitted investigation.

```mermaid
flowchart TD
 subgraph R["Reporter / system signal"]
  R1["Submit report or risk signal"]
 end
 subgraph SYS["Platform"]
  S1["Triage, prioritize and preserve evidence"]
  S2["Check investigator assignment and conflicts"]
  S3["Apply only pre-authorized interim containment, where needed"]
  S4["Notify subject where safe and required"]
 end
 subgraph INV["Investigator / moderator"]
  I1["Review evidence and policy"]
  I2["Record reasoned outcome and scope"]
 end
 subgraph SUB["Affected subject"]
  U1["View permitted decision and request appeal"]
 end
 subgraph AP["Independent appeal reviewer"]
  A1["Review fresh and original evidence"]
  A2["Uphold, vary, reverse or remit"]
 end
 R1 --> S1 --> S2 --> S3 --> I1 --> I2 --> S4 --> U1
 U1 -- "Appeal" --> A1 --> A2
 A2 -- "Uphold" --> S5["Record and notify the final outcome"]
 A2 -- "Vary / reverse" --> S6["Apply the changed outcome"] --> S5
 A2 -- "Remit" --> I1
```

**Handoff contract:** A report is a signal, not proof; investigator is accountable for case outcome; containment must be proportionate and time-limited; subject retains permitted data/support/appeal rights; appeal reviewer cannot be the original decision maker.

**Exceptions:** Retaliatory/false report, urgent safety threat, missing evidence, investigator conflict, policy ambiguity, expired temporary action, appeal delay or reviewer overturn. Preserve an immutable case history while hiding restricted content appropriately.

### XRF-012 — Privacy request and processor deletion

**Parent flows:** FLOW-GF-014, FLOW-GF-015, FLOW-GF-013  
**Screens:** IDN privacy/data settings, TRS support, staff privacy/legal console, partner admin  
**Start:** Person requests access, correction, export or deletion.  
**End:** Request fulfilled, partially fulfilled, held, referred or refused with reviewable reasons.

```mermaid
flowchart TD
 subgraph D["Data subject"]
  D1["Submit rights request and verify control"]
  D5["Review export / correction / retention explanation"]
 end
 subgraph P["Privacy operations"]
  P1["Scope identity, purpose, data categories and jurisdiction"]
  P2{"Legal hold or lawful retention exception?"}
  P3["Approve scope and processor task list"]
  P4["Review completion evidence and exceptions"]
 end
 subgraph SYS["Platform / processors"]
  S1["Inventory source systems, indexes and derived data"]
  S2["Execute access/correction/export/deletion by request ID"]
  S3["Collect completion or failure evidence from each processor"]
 end
 subgraph LEG["Legal / compliance"]
  L1["Review hold, exception or regulator request"]
 end
 D1 --> P1 --> P2
 P2 -- "Yes / unclear" --> L1
 L1 -- "Data not held or excepted" --> P3
 L1 -- "Held or excepted data" --> D5
 P2 -- "No" --> P3 --> S1 --> S2 --> S3 --> P4 --> D5
```

**Handoff contract:** Data subject requests; privacy operations verifies/scope; legal decides qualified retention questions; each processor acts only on an authorized instruction; platform collects processor completion evidence and communicates retained/erased/anonymized categories and review date.

**Exceptions:** Identity cannot be verified, data exists in multiple tenants, processor unreachable, backup expiry window, legal hold, contested controller/processor authority or deletion job partial failure. Never claim deletion complete while a required processor remains unresolved; expose an explainable partial/pending result.

## 4. Existing BP-01…BP-13 coverage crosswalk

| BP ID | Business process | Swimlane supplement | Parent flow(s) | Status |
|---|---|---|---|---|
| BP-01 | Employer onboarding and verification | XRF-007 | FLOW-GF-003,008,013 | DRAFT; exact decision/notification contracts OPEN |
| BP-02 | Job to hire | XRF-006 | FLOW-GF-007,008,013 | DRAFT; candidate-stage and handoff acceptance OPEN |
| BP-03 | Course creation to payout | XRF-002, XRF-001 | FLOW-GF-004,005,011 | DRAFT; rights/review/settlement contracts OPEN |
| BP-04 | Assessment lifecycle | XRF-003 | FLOW-GF-004,006,013 | DRAFT; attempt/integrity/appeal branches OPEN |
| BP-05 | Credential lifecycle | XRF-005 | FLOW-GF-001,006,013,014 | DRAFT; issuer/source and status callbacks OPEN |
| BP-06 | Placement season | XRF-008 | FLOW-GF-004,006,008,009 | DRAFT; student consent and roster authority OPEN |
| BP-07 | Mentorship transaction | XRF-004 | FLOW-GF-010,011,013 | DRAFT; safeguarding/cancellation states OPEN |
| BP-08 | Freelance contract | XRF-010 (refunds and disputes only); no freelance contract swimlane yet | FLOW-GF-007,010,011,013 | PARTIAL; contract acceptance and IP/dispute branches OPEN |
| BP-09 | Moderation and appeal | XRF-011 | FLOW-GF-013,014 | DRAFT; policy, proportionality and appeal SLA OPEN |
| BP-10 | Refund and payment dispute | XRF-010 | FLOW-GF-011,013 | DRAFT; provider/ledger reconciliation OPEN |
| BP-11 | Month-end close | XRF-010 plus finance operating flow | FLOW-GF-011,015 | PARTIAL; full close/withholding/tax reconciliation not detailed here |
| BP-12 | Personal data request | XRF-012 | FLOW-GF-014,015 | DRAFT; jurisdiction and processor proof OPEN |
| BP-13 | Guardian consent for minor | — (separate gated design only) | FLOW-GF-002,003,013,014 | BLOCKED pending legal and safeguarding decision |

## 5. Additional cross-role process scenarios to discover

These are required future flow candidates, not declared complete by the 12 diagrams above:

1. Learner saves offline progress, sync conflict occurs, instructor sees authoritative progress.
2. Learner withdraws from cohort and instructor/finance/organization entitlements reconcile.
3. Peer reviewer declines or misses SLA and platform reassigns without leaking submission identity.
4. Credential issuer suspends operations and holders/verifiers receive accurate status.
5. Candidate requests accommodation and only authorized interview participants receive the minimum needed detail.
6. Employer loses verification or recruiter mandate during an active hiring pipeline.
7. Institution roster is corrected and affected invitations/applications/analytics are reconciled.
8. Organization owner is replaced, staff grants are revalidated and open workflows retain accountability.
9. Partner webhook is replayed or schema-breaking; partner is quarantined and customer notified.
10. Incident automation takes containment action and security/on-call staff review it.
11. Fraud signal is challenged and a human investigator reverses a false positive.
12. Subscription expiry changes entitlement while a learner is partway through a course.
13. Creator withdraws licensed content after enrollment; learner continuity and rights are resolved.
14. Job is removed after applications; candidates are notified and lawful application evidence retained.
15. Support case escalates to privacy/legal and is reopened after processor failure.

## 6. Validation rules and status

A swimlane flow becomes **VALIDATED** only when:

- all participants and their responsibilities are named;
- each receiving actor/queue has an actual assignment and scoped permission;
- each handoff has a task/event/reference, recipient, notification and delivery failure rule;
- accept, decline, reject, conflict, no-response, timeout, escalation and reassignment are mapped;
- data disclosure and retention obey purpose, consent and tenant boundaries;
- object state transitions and side effects are verified against the owning feature/rule documents;
- terminal outcomes, recovery, appeal and audit are defined;
- acceptance criteria and test scenario identifiers are linked;
- Mermaid syntax is rendered and reviewed for readability/accessibility;
- product owner and relevant domain owner approve the process.

| Measure | Count | Status |
|---|---:|---|
| Existing BRD cross-role processes | 13 | Source-defined; prior diagrams remain DRAFT |
| New explicit cross-role swimlane scenarios | 12 | DRAFT |
| Existing BP IDs mapped to supplement | 12 | XRF links present; handoff validation OPEN |
| Minor/guardian process | 1 | BLOCKED; not specified as an active flow |
| Validated swimlane workflows | 0 | No independent stakeholder, permission, renderer or acceptance-test validation claimed |

**Status:** PARTIAL — twelve core cross-role workflows are separated into actor lanes and twelve existing BP records are cross-linked; full handoff, permission, event, exception, rendering and acceptance validation remains open.
