# Cross-Role Business Process Flows — BP-01 to BP-13

**Status:** DRAFT cross-role process maps derived from [BRD §13](../../01-product/BRD.md#13-business-processes) · documentation-only.  
**Authority:** BRD business-process descriptions and embedded diagrams remain canonical. This companion adds an index and explicit handoff audit; it does not invent missing legal, financial, approval or policy rules. [Access Control](../../02-architecture/ACCESS_CONTROL.md) governs permissions and separation of duties; [Business Rules](../../01-product/BUSINESS_RULES.md) governs business rules.

## Coverage

- 13 / 13 BRD processes represented.
- Existing Mermaid diagrams reused from BRD: 7.
- Step-table processes diagrammed: 6.
- Processes lacking explicit steps and diagrams: 0.
- Not validated until handoff, notification, state, exception, business-rule and render audits pass.

## BP-01 — Employer onboarding and verification (R1)

**Purpose:** —  
**Actors identified in source:** org_owner, staff_verification, staff_trust_analyst  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
flowchart TD
  A["Owner creates the organization"] --> B["Gives legal name, website, registration data and role"]
  B --> C{"Automatic checks agree?"}
  C -->|"Yes"| D["Reviewer confirms"]
  C -->|"No or unclear"| E["Reviewer asks for more proof"]
  E --> F{"Proof is enough?"}
  F -->|"No"| G["Refusal with reason and appeal"]
  F -->|"Yes"| D
  D --> H["Organization is verified"]
  H --> I["First post passes a fairness and fraud check"]
  I --> J["Re-check on change of owner, name or risk signal"]

```

### Cross-role audit checklist

- **Initiator:** org_owner, staff_verification, staff_trust_analyst (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** org_owner, staff_verification, staff_trust_analyst.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-02 — Job to hire (R1)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: Recruiter or founder<br/>Writes the post with skills, pay range, place and process<br/>Control: Pay or a stated reason; discriminatory terms are stopped"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: Candidate<br/>Sees explained fit and applies with a snapshot and chosen evidence<br/>Control: Consent for this employer only; no minimum profile completeness"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: Recruiter<br/>Reviews against stated requirements, moves or rejects<br/>Control: Named person and reason for each rejection"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: Interviewers<br/>Meet the candidate, complete scorecards alone<br/>Control: Others' scores stay hidden until one's own is submitted"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: Hiring manager<br/>Decides after the scorecards<br/>Control: Reason recorded; computed fit cannot be the only reason"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Recruiter<br/>Sends the offer after any needed approval<br/>Control: Offer content is fixed when sent"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Control for step 6 satisfied?}
  D6 -->|Yes| S7["Step 7 · Actor: Candidate<br/>Accepts, declines or negotiates<br/>Control: Time to decide is stated"]
  D6 -->|No / unresolved| OPEN6["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S7 --> D7{Control for step 7 satisfied?}
  D7 -->|Yes| S8["Step 8 · Actor: Recruiter<br/>Closes the post; every other candidate gets an outcome<br/>Control: Post cannot close with unanswered applicants without a bulk outcome"]
  D7 -->|No / unresolved| OPEN7["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S8 --> D8{Control for step 8 satisfied?}
  D8 -->|Yes| S9["Step 9 · Actor: Employer and hire<br/>Confirm that work started<br/>Control: Source for BM-01; becomes a verified experience entry if the person agrees"]
  D8 -->|No / unresolved| OPEN8["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S9 --> D9{Final control and completion criteria satisfied?}
  D9 -->|Yes| DONE["Completion: —"]
  D9 -->|No| OPEN9["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | Recruiter or founder | Candidate | Writes the post with skills, pay range, place and process | Pay or a stated reason; discriminatory terms are stopped | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | Candidate | Recruiter | Sees explained fit and applies with a snapshot and chosen evidence | Consent for this employer only; no minimum profile completeness | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | Recruiter | Interviewers | Reviews against stated requirements, moves or rejects | Named person and reason for each rejection | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | Interviewers | Hiring manager | Meet the candidate, complete scorecards alone | Others' scores stay hidden until one's own is submitted | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | Hiring manager | Recruiter | Decides after the scorecards | Reason recorded; computed fit cannot be the only reason | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Recruiter | Candidate | Sends the offer after any needed approval | Offer content is fixed when sent | Sequence adjacency only; explicit handoff confirmation not stated |
| 7 | Candidate | Recruiter | Accepts, declines or negotiates | Time to decide is stated | Sequence adjacency only; explicit handoff confirmation not stated |
| 8 | Recruiter | Employer and hire | Closes the post; every other candidate gets an outcome | Post cannot close with unanswered applicants without a bulk outcome | Sequence adjacency only; explicit handoff confirmation not stated |
| 9 | Employer and hire | Process terminal / external actor | Confirm that work started | Source for BM-01; becomes a verified experience entry if the person agrees | n/a |

### Cross-role audit checklist

- **Initiator:** Recruiter or founder (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-03 — Course creation to payout (R2)

**Purpose:** —  
**Actors identified in source:** instructor, content_author, staff_content_reviewer, learner, staff_finance, payment partner  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
flowchart LR
  A["Instructor onboards"] --> B["Identity, tax and payout checks"]
  B --> C["Builds course with outcomes and assessed work"]
  C --> D{"Quality review"}
  D -->|"Changes needed"| C
  D -->|"Approved"| E["Published with price and share"]
  E --> F["Learner pays the partner"]
  F --> G["Refund period ends"]
  G --> H["Earnings become payable"]
  H --> I["Payout and statement"]

```

### Cross-role audit checklist

- **Initiator:** instructor, content_author, staff_content_reviewer, learner, staff_finance, payment partner (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** instructor, content_author, staff_content_reviewer, learner, staff_finance, payment partner.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-04 — Assessment life cycle (R2)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: Subject expert<br/>Writes items tied to a skill and level<br/>Control: Second expert reviews content, bias and accessibility"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: Assessment lead<br/>Trials the items and sets the passing standard<br/>Control: Decision and data are kept"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: Author<br/>Composes and publishes a version<br/>Control: Published versions never change"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: Test taker<br/>Sees rules, AI policy and adjustments, then takes the test<br/>Control: Consent to any integrity measure; fair handling of lost connection"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: Evaluator<br/>Scores; a person decides where judgement counts<br/>Control: Blind where possible"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Reviewer<br/>Examines any integrity signal<br/>Control: A signal is never proof (GEN-B25)"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Control for step 6 satisfied?}
  D6 -->|Yes| S7["Step 7 · Actor: Test taker<br/>Gets result and reasons, may appeal<br/>Control: Another person decides"]
  D6 -->|No / unresolved| OPEN6["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S7 --> D7{Control for step 7 satisfied?}
  D7 -->|Yes| S8["Step 8 · Actor: Skills service<br/>Records evidence of level E3 or E4<br/>Control: Withdrawn everywhere if voided"]
  D7 -->|No / unresolved| OPEN7["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S8 --> D8{Control for step 8 satisfied?}
  D8 -->|Yes| S9["Step 9 · Actor: Assessment lead<br/>Retires leaked, unfair or old items<br/>Control: People affected are told and may retake"]
  D8 -->|No / unresolved| OPEN8["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S9 --> D9{Final control and completion criteria satisfied?}
  D9 -->|Yes| DONE["Completion: —"]
  D9 -->|No| OPEN9["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | Subject expert | Assessment lead | Writes items tied to a skill and level | Second expert reviews content, bias and accessibility | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | Assessment lead | Author | Trials the items and sets the passing standard | Decision and data are kept | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | Author | Test taker | Composes and publishes a version | Published versions never change | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | Test taker | Evaluator | Sees rules, AI policy and adjustments, then takes the test | Consent to any integrity measure; fair handling of lost connection | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | Evaluator | Reviewer | Scores; a person decides where judgement counts | Blind where possible | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Reviewer | Test taker | Examines any integrity signal | A signal is never proof (GEN-B25) | Sequence adjacency only; explicit handoff confirmation not stated |
| 7 | Test taker | Skills service | Gets result and reasons, may appeal | Another person decides | Sequence adjacency only; explicit handoff confirmation not stated |
| 8 | Skills service | Assessment lead | Records evidence of level E3 or E4 | Withdrawn everywhere if voided | Sequence adjacency only; explicit handoff confirmation not stated |
| 9 | Assessment lead | Process terminal / external actor | Retires leaked, unfair or old items | People affected are told and may retake | n/a |

### Cross-role audit checklist

- **Initiator:** Subject expert (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-05 — Credential life cycle (R2)

**Purpose:** —  
**Actors identified in source:** issuer staff, holder, verifier, staff_verification. **Controls:** only verified organizations issue; each credential shows criteria and level; revocation needs a reason and tells the holder; the public page shows status and only the details that the holder shares. **Result:** anyone with a link can   
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
stateDiagram-v2
  [*] --> Offered: criteria met
  Offered --> Active: issued and signed
  Active --> Disputed: holder, issuer or verifier objects
  Disputed --> Active: confirmed or corrected
  Disputed --> Revoked: found wrong
  Active --> Expired: end date reached
  Expired --> Active: renewed as a new issue
  Active --> Revoked: issuer withdraws with reason
  Revoked --> [*]

```

### Cross-role audit checklist

- **Initiator:** issuer staff, holder, verifier, staff_verification. **Controls:** only verified organizations issue; each credential shows criteria and level; re (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** issuer staff, holder, verifier, staff_verification. **Controls:** only verified organizations issue; each credential shows criteria and level; revocation needs a reason and tells the holder; the publi.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-06 — Placement season (R3)

**Purpose:** —  
**Actors identified in source:** placement_officer, institution_admin, recruiter, students. **Controls:** rules are published before the drive; a change of rule is recorded and announced; a student can question eligibility; no fee to students for taking part; the report uses the definitions of BM-13. **Exceptions:** employer withdr  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
flowchart TD
  A["College signs the agreement and data terms"] --> B["Imports programmes, batches and students"]
  B --> C["Students claim accounts and check their data"]
  C --> D["College publishes placement policy"]
  D --> E["Employers are invited or apply; college approves"]
  E --> F["Drive opens with eligibility rules"]
  F --> G["Eligible students apply by choice"]
  G --> H["Rounds, interviews, offers"]
  H --> I{"Offer accepted?"}
  I -->|"Yes"| J["One-offer rule is applied"]
  I -->|"No"| F
  J --> K["Start confirmed"]
  K --> L["College checks and signs the report"]

```

### Cross-role audit checklist

- **Initiator:** placement_officer, institution_admin, recruiter, students. **Controls:** rules are published before the drive; a change of rule is recorded and a (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** placement_officer, institution_admin, recruiter, students. **Controls:** rules are published before the drive; a change of rule is recorded and announced; a student can question eligibility; no fee to.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-07 — Mentorship transaction (R3)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: Mentor<br/>Applies with expertise, limits, format and price or free<br/>Control: Identity check; experience is supported by evidence"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: Mentee<br/>States a goal and picks an offer and time<br/>Control: Price and cancellation rule shown before payment"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: Payment partner<br/>Takes payment<br/>Control: Platform does not hold the money (GEN-B45)"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: Both<br/>Meet and agree actions<br/>Control: Contact stays on the platform; recording only by consent of both"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: Both<br/>Confirm that the session took place<br/>Control: No-show rule applied equally to both sides"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Payment partner<br/>Releases the mentor's share after the waiting period<br/>Control: Statement shows fee and tax"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Control for step 6 satisfied?}
  D6 -->|Yes| S7["Step 7 · Actor: Mentee<br/>Gives feedback or reports conduct<br/>Control: Conduct reports go to trust staff, not to the mentor"]
  D6 -->|No / unresolved| OPEN6["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S7 --> D7{Final control and completion criteria satisfied?}
  D7 -->|Yes| DONE["Completion: —"]
  D7 -->|No| OPEN7["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | Mentor | Mentee | Applies with expertise, limits, format and price or free | Identity check; experience is supported by evidence | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | Mentee | Payment partner | States a goal and picks an offer and time | Price and cancellation rule shown before payment | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | Payment partner | Both | Takes payment | Platform does not hold the money (GEN-B45) | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | Both | Both | Meet and agree actions | Contact stays on the platform; recording only by consent of both | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | Both | Payment partner | Confirm that the session took place | No-show rule applied equally to both sides | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Payment partner | Mentee | Releases the mentor's share after the waiting period | Statement shows fee and tax | Sequence adjacency only; explicit handoff confirmation not stated |
| 7 | Mentee | Process terminal / external actor | Gives feedback or reports conduct | Conduct reports go to trust staff, not to the mentor | n/a |

### Cross-role audit checklist

- **Initiator:** Mentor (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-08 — Freelance contract (R5)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** scope changes need both parties; dispute staff have no interest in the contract; both reviews are revealed together; the licensed arrangement for held money must be approved before opening. **Result:** agreed work, traceable payment and evidence that the client confirmed.  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
sequenceDiagram
  participant C as Client
  participant F as Freelancer
  participant P as Payment partner
  participant T as Dispute staff
  C->>F: Brief and invitation
  F->>C: Proposal with scope, evidence and price
  C->>F: Contract with milestones, both accept
  C->>P: Secures money for the first milestone
  P-->>F: Money is secured, work may start
  F->>C: Delivers
  alt Accepted, or the stated review time passes
    C->>P: Release
    P-->>F: Payment less the disclosed fee
  else Not as agreed
    C->>F: Asks for changes
    C->>T: Opens a dispute if there is no agreement
    T->>P: Release, return or split by a reasoned decision
  end

```

### Cross-role audit checklist

- **Initiator:** Not individually decomposed in BRD section (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-09 — Moderation and appeal (R1)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: Anyone<br/>Reports from the item itself<br/>Control: Reporter is protected and can block at once"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: System<br/>Sets priority by type of harm and legal time limit<br/>Control: Temporary limits at most 72 hours without a person; except a held job post and the block on sessions with minors, which wait for a named person (GEN-B26)"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: staff_moderator<br/>Reads evidence and context, applies the written policy<br/>Control: Least access; upsetting material is blurred"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: Second person<br/>Agrees to severe actions<br/>Control: Needed for permanent removal of an account"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: System<br/>Informs both sides with the rule and the reason<br/>Control: Reporter's identity is not revealed"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Affected person<br/>Appeals<br/>Control: A different reviewer decides (GEN-B24)"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Control for step 6 satisfied?}
  D6 -->|Yes| S7["Step 7 · Actor: Quality lead<br/>Samples decisions each week<br/>Control: Errors lead to restored content and better policy"]
  D6 -->|No / unresolved| OPEN6["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S7 --> D7{Final control and completion criteria satisfied?}
  D7 -->|Yes| DONE["Completion: —"]
  D7 -->|No| OPEN7["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | Anyone | System | Reports from the item itself | Reporter is protected and can block at once | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | System | staff_moderator | Sets priority by type of harm and legal time limit | Temporary limits at most 72 hours without a person; except a held job post and the block on sessions with minors, which wait for a named person (GEN-B26) | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | staff_moderator | Second person | Reads evidence and context, applies the written policy | Least access; upsetting material is blurred | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | Second person | System | Agrees to severe actions | Needed for permanent removal of an account | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | System | Affected person | Informs both sides with the rule and the reason | Reporter's identity is not revealed | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Affected person | Quality lead | Appeals | A different reviewer decides (GEN-B24) | Sequence adjacency only; explicit handoff confirmation not stated |
| 7 | Quality lead | Process terminal / external actor | Samples decisions each week | Errors lead to restored content and better policy | n/a |

### Cross-role audit checklist

- **Initiator:** Anyone (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-10 — Refund and payment dispute (R2)

**Purpose:** —  
**Actors identified in source:** buyer, seller, staff_support, staff_finance, payment partner. **Controls:** a refund above the limit needs a second person; never more than was paid; money returns to the original method; each step posts to the ledger. If access is restored after a chargeback is won, the entries are reversed. **Resu  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
flowchart TD
  A["Buyer asks for a refund"] --> B{"Inside the published rule?"}
  B -->|"Yes"| C["Refund is approved by rule"]
  B -->|"No"| D["Staff review with reason"]
  D -->|"Accepted"| C
  D -->|"Refused"| E["Answer with reason and grievance route"]
  C --> F["Partner returns the money"]
  F --> G["Access ends, seller share is reversed, documents are corrected"]
  H["Bank opens a chargeback"] --> I["Finance gathers order, access and message records"]
  I --> J["Partner reports the result"]
  J --> G

```

### Cross-role audit checklist

- **Initiator:** buyer, seller, staff_support, staff_finance, payment partner. **Controls:** a refund above the limit needs a second person; never more than was p (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** buyer, seller, staff_support, staff_finance, payment partner. **Controls:** a refund above the limit needs a second person; never more than was paid; money returns to the original method; each step po.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-11 — Month-end close (R2)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: staff_finance<br/>Fixes the cut-off and stops late changes to the period<br/>Control: Later corrections go to the next period"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: System<br/>Compares ledger, partner report and bank statement<br/>Control: Each difference becomes an item with an owner"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: staff_finance<br/>Explains or corrects each item<br/>Control: Reversing entries only (GEN-B43)"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: staff_finance<br/>Checks seller liabilities, refunds, tax collected and deducted<br/>Control: Agreed with statements sent to sellers"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: Second finance person<br/>Approves the close<br/>Control: Not the person who made the entries"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Tax adviser<br/>Files returns<br/>Control: Filing record kept"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Control for step 6 satisfied?}
  D6 -->|Yes| S7["Step 7 · Actor: Head of Finance<br/>Publishes income, cost and BM-19 to BM-21<br/>Control: Same definitions every month"]
  D6 -->|No / unresolved| OPEN6["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S7 --> D7{Final control and completion criteria satisfied?}
  D7 -->|Yes| DONE["Completion: —"]
  D7 -->|No| OPEN7["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | staff_finance | System | Fixes the cut-off and stops late changes to the period | Later corrections go to the next period | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | System | staff_finance | Compares ledger, partner report and bank statement | Each difference becomes an item with an owner | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | staff_finance | staff_finance | Explains or corrects each item | Reversing entries only (GEN-B43) | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | staff_finance | Second finance person | Checks seller liabilities, refunds, tax collected and deducted | Agreed with statements sent to sellers | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | Second finance person | Tax adviser | Approves the close | Not the person who made the entries | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Tax adviser | Head of Finance | Files returns | Filing record kept | Sequence adjacency only; explicit handoff confirmation not stated |
| 7 | Head of Finance | Process terminal / external actor | Publishes income, cost and BM-19 to BM-21 | Same definitions every month | n/a |

### Cross-role audit checklist

- **Initiator:** staff_finance (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-12 — Personal data request (R0)

**Purpose:** —  
**Actors identified in source:** the person or guardian, staff_privacy, organizations that hold their own records. **Controls:** no reason is demanded for leaving; a copy is delivered only to the confirmed person; other people's data is removed from exports; erasure is complete only when all domains confirm (GEN-B61). **Result:** a  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Source-defined diagram (reused from BRD)

```mermaid
flowchart LR
  A["Person asks in the privacy centre"] --> B["Identity is confirmed"]
  B --> C{"Type"}
  C -->|"Export"| D["Every domain supplies its part"]
  C -->|"Correction"| E["Changed, or refused with reason"]
  C -->|"Erasure"| F["Account is restricted; effects are explained"]
  F --> G{"Legal duty to keep something?"}
  G -->|"Yes"| H["Kept apart, minimal, with end date"]
  G -->|"No"| I["Every domain erases and confirms"]
  H --> I
  D --> J["Answer and record"]
  E --> J
  I --> J

```

### Cross-role audit checklist

- **Initiator:** the person or guardian, staff_privacy, organizations that hold their own records. **Controls:** no reason is demanded for leaving; a copy is deli (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** the person or guardian, staff_privacy, organizations that hold their own records. **Controls:** no reason is demanded for leaving; a copy is delivered only to the confirmed person; other people's data.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## BP-13 — Guardian consent for a minor (R3)

**Purpose:** —  
**Actors identified in source:** Not individually decomposed in BRD section  
**Completion/result:** —  
**Controls:** —  
**Exceptions:** —

### Step-by-step cross-role flow draft

```mermaid
flowchart TD
  START([Process start]) --> S1["Step 1 · Actor: Minor, 13 to 17<br/>States a date of birth and gives a guardian's contact<br/>Control: Nothing except this process is available"]
  S1 --> D1{Control for step 1 satisfied?}
  D1 -->|Yes| S2["Step 2 · Actor: Guardian<br/>Proves adulthood and the relationship by an approved method<br/>Control: Least data kept; method approved by counsel"]
  D1 -->|No / unresolved| OPEN1["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S2 --> D2{Control for step 2 satisfied?}
  D2 -->|Yes| S3["Step 3 · Actor: Guardian<br/>Reads a short notice and agrees by purpose<br/>Control: No bundled consent"]
  D2 -->|No / unresolved| OPEN2["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S3 --> D3{Control for step 3 satisfied?}
  D3 -->|Yes| S4["Step 4 · Actor: System<br/>Opens a limited account<br/>Control: Private, not searchable, not recruited, not profiled"]
  D3 -->|No / unresolved| OPEN3["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S4 --> D4{Control for step 4 satisfied?}
  D4 -->|Yes| S5["Step 5 · Actor: Guardian<br/>Sees safety information and can withdraw<br/>Control: Withdrawal restricts at once"]
  D4 -->|No / unresolved| OPEN4["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S5 --> D5{Control for step 5 satisfied?}
  D5 -->|Yes| S6["Step 6 · Actor: Person at 18<br/>Chooses new settings and takes full control<br/>Control: Guardian link ends; earlier limits stay until the person changes them"]
  D5 -->|No / unresolved| OPEN5["OPEN: BRD does not define this control-failure resolution; do not infer an outcome"]
  S6 --> D6{Final control and completion criteria satisfied?}
  D6 -->|Yes| DONE["Completion: —"]
  D6 -->|No| OPEN6["OPEN: process exception route needs governing policy"]
  DONE --> END([Process complete])
```

### Handoff register

| Step | Responsible actor | Receiver / next actor | Action | Control | Receiver explicit in source? |
|---|---|---|---|---|---|
| 1 | Minor, 13 to 17 | Guardian | States a date of birth and gives a guardian's contact | Nothing except this process is available | Sequence adjacency only; explicit handoff confirmation not stated |
| 2 | Guardian | Guardian | Proves adulthood and the relationship by an approved method | Least data kept; method approved by counsel | Sequence adjacency only; explicit handoff confirmation not stated |
| 3 | Guardian | System | Reads a short notice and agrees by purpose | No bundled consent | Sequence adjacency only; explicit handoff confirmation not stated |
| 4 | System | Guardian | Opens a limited account | Private, not searchable, not recruited, not profiled | Sequence adjacency only; explicit handoff confirmation not stated |
| 5 | Guardian | Person at 18 | Sees safety information and can withdraw | Withdrawal restricts at once | Sequence adjacency only; explicit handoff confirmation not stated |
| 6 | Person at 18 | Process terminal / external actor | Chooses new settings and takes full control | Guardian link ends; earlier limits stay until the person changes them | n/a |

### Cross-role audit checklist

- **Initiator:** Minor, 13 to 17 (only where the source identifies a first actor; confirm in BRD).
- **Responsible actor(s):** Not individually decomposed in BRD section.
- **Receiving actor:** explicit handoffs only; sequence adjacency is not proof of a confirmed handoff.
- **System-triggered work:** include only where the source names a system trigger, scheduler, notification or partner callback; otherwise OPEN.
- **Approval/rejection:** follow BRD decisions and controls; unresolved outcomes remain OPEN.
- **Notifications:** recipient, channel and timing are not presumed from a state transition.
- **Completion:** —.

## Cross-process gaps requiring audit

1. There is no common event/notification catalogue embedded in every BRD process. Recipient, channel, timing, retry and escalation must be linked to canonical notification/integration specifications before validation.
2. Where BRD provides a step table without rejection/timeout branches, control failure is marked OPEN rather than invented.
3. Payment partner callbacks, credential issuer/source responses, identity provider outcomes, calendar/video integrations and organization handoffs require explicit external actor contracts.
4. Stateful business objects need independent state-transition diagrams in addition to navigation/sequence diagrams.
5. Each branch must be checked against a `GEN-B` or domain `*-B` business-rule ID during traceability audit; no branch is counted rule-validated yet.
