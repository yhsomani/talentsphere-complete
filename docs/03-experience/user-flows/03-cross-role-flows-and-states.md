# Cross-Role Flows, State Architecture, Business Rules (PROPOSED)

Draft ID mapping to canonical screens: `CAND-EV-01`→CAN-004, `VER-Q-01`→VER-001,
`CAND-APP-01`→CAN-007/CAN-010, `EMP-REV-01`→EMP-005/006, `ADM-EMP-01`→ADM-002,
`EMP-SET-01`→EMP-001/008. Business-rule (`BR-`) numbering is proposed for this
set and claims no precedence over existing registers until reconciled (file 04).

## 1. Evidence submission → verification → level labelling

Actors: candidate (initiating, owning), verifier (checking), system
(state/labelling/notification).

```mermaid
flowchart TD
    A([Candidate session active]) --> B{18+ attested and<br/>account in good standing?}
    B -->|No| B1[Block, reason + recovery] --> Z1([End: nothing created])
    B -->|Yes| C[CAN-004 Add evidence<br/>type, claim, artefact/link, date, context]
    C --> D{Valid? required fields, file type/size,<br/>no-third-party-PII attestation}
    D -->|No| D1[Inline errors, draft preserved] --> C
    D -->|Yes| E[State DRAFT]
    E -->|Discard| F1{Confirm discard?}
    F1 -->|Cancel| E
    F1 -->|Confirm| Z2([End: deleted, nothing shared])
    E -->|Submit| G{Duplicate of submitted/<br/>checked item?}
    G -->|Yes| G1[Warn, link existing] --> E
    G -->|No| H[State SELF_REPORTED<br/>label: Self-reported, not checked]
    H --> I{Candidate requests checking<br/>CAN-006?}
    I -->|No| J([Live as SELF_REPORTED only])
    I -->|Yes| K{Type checkable?}
    K -->|No| K1[Explain; stays SELF_REPORTED] --> J
    K -->|Yes| L[State CHECK_REQUESTED, queued]
    L --> M[VER-001 queue: claim case, COI check]
    M --> N{Conflict or insufficient access?}
    N -->|Yes, reassign, no penalty| M
    N -->|No| O[VER-002 examine artefact<br/>against stated claim only]
    O --> P{Artefact supports claim?}
    P -->|Fully| Q[State CHECKED<br/>label: checked, date, method]
    P -->|Partly/overstated| R[State CHECK_RETURNED, exact gap]
    P -->|Cannot determine| S[State CHECK_INCONCLUSIVE, why]
    P -->|Appears falsified| T[State UNDER_REVIEW<br/>hidden from shares]
    R --> U[Notify candidate: gap + options]
    S --> U
    U -->|Amend/add artefact| C
    U -->|Accept self-reported| J
    U -->|Withdraw| W([State WITHDRAWN])
    T --> X{Integrity outcome}
    X -->|Cleared| O
    X -->|Confirmed| Y[State REJECTED_INTEGRITY<br/>reason + appeal path]
    Y -->|Appeals| Y2[Independent reviewer<br/>never original verifier] --> X
    Y -->|No appeal| Z3([End: terminal])
    Q --> AA{Checked claim/artefact<br/>edited afterwards?}
    AA -->|Yes| AB[Check VOIDED automatically<br/>reverts to SELF_REPORTED, history kept] --> I
    AA -->|No| AC([Live as CHECKED, portable])
    J --> AD{Staleness rule reached?}
    AC --> AD
    AD -->|Yes| AE[Age shown; never silently<br/>upgraded or dropped] --> I
    AD -->|No| AF([Steady state])
```

Rules: BR-AUTH-01 adults-only · BR-EV-01 always labelled · BR-EV-02 levels
never conflated/blended · BR-EV-03 checking never sold/expedited ·
BR-EV-04 verifier checks artefact↔claim only, no quality judgement ·
BR-EV-05 no score/ranking derived · BR-EV-06 edit voids check ·
BR-EV-07 integrity needs human review, reason, appeal to different reviewer ·
BR-EV-08 candidate-owned, export/withdraw without employer permission.

## 2. Consent share / apply → employer review → named decision

```mermaid
flowchart TD
    A([Candidate views role or<br/>employer request]) --> B{Entry path}
    B -->|Applies to role| C[CAN-007/CAN-010 application builder]
    B -->|Employer requests view| D{People-search opt-in ON?<br/>excluded in wedge, EMP-010}
    D -->|No| D1[Impossible; employer sees nothing,<br/>candidate not notified] --> Z1([End: no contact])
    D -->|Yes, if ever enabled| D2[Request shown with employer<br/>identity + purpose]
    D2 -->|Decline/ignore| D4[Expires; employer told only<br/>not available] --> Z1
    D2 -->|Accept| C
    C --> E[Per-section consent<br/>identity, evidence, contact,<br/>history, references — unticked default]
    E --> F{Minimum sections<br/>for role consented?}
    F -->|No| F1[Explain required sections;<br/>no pre-ticking] --> E
    F -->|Yes| G[Preview exactly what employer<br/>sees, incl. level labels]
    G -->|Not confirmed| E
    G -->|Confirmed| I[Application SUBMITTED<br/>consent snapshot frozen + timestamp]
    I --> J[Notify employer; candidate receipt<br/>+ response deadline]
    J --> K[EMP-005 queue, consented<br/>sections only, wait-time order]
    K -->|Not opened by deadline-1| L1[Reminder + escalate<br/>to employer admin] --> K
    K -->|Opened| M[State IN_REVIEW]
    M --> N{More info beyond<br/>consented sections?}
    N -->|Yes| N1[Request extra section]
    N1 -->|Candidate refuses| N3[Decide on what was shared;<br/>refusal never a negative signal] --> O
    N1 -->|Candidate consents| N4[Snapshot amended, logged] --> O
    N -->|No| O[EMP-007 named human decision]
    O -->|Advance| P1[ADVANCED: next step,<br/>named contact, timeframe]
    O -->|Reject| P2[REJECTED: named human +<br/>specific reason; template alone invalid]
    O -->|Role withdrawn| P3[CLOSED_ROLE_WITHDRAWN<br/>all applicants still notified]
    P1 --> Q[Notify candidate immediately<br/>CAN-012]
    P2 --> Q
    P3 --> Q
    K --> S{Deadline passes undecided?}
    S -->|Yes| S1[EMPLOYER_OVERDUE<br/>candidate told honestly]
    S1 --> S2[Employer consequence per policy<br/>PROPOSED] --> O
    I --> T{Candidate revokes<br/>before decision?}
    T -->|Yes| T1[Access ends immediately<br/>WITHDRAWN_BY_CANDIDATE<br/>already-viewed limit stated pre-share] --> Z2([End])
    Q -->|Accept next step| Z3([Handoff complete])
    Q -->|Withdraw| T1
```

Rules: BR-CONSENT-01 opt-in only, revocable, revocation unsignalled ·
BR-CONSENT-02 per-section/per-share, blanket consent invalid ·
BR-CONSENT-03 snapshot frozen, candidate-visible, exportable ·
BR-CONSENT-04 refusal never recorded as negative · BR-CONSENT-05 revocation
ends future access; pre-share screen states viewed material cannot be recalled ·
BR-EMP-01 every applicant answered · BR-EMP-02 named human + specific reason,
no automated rejection · BR-EMP-03 overdue → notification + consequence
(exact consequence PROPOSED) · BR-AI-01 AI candidate-drafting only ·
BR-EV-05 no score-sorted queue.

## 3. Employer onboarding / invite

```mermaid
flowchart TD
    A([Employer interest]) --> B{In launch micro-cluster?}
    B -->|No| B1[Waitlist, honest expectation,<br/>no candidate access] --> Z1([End])
    B -->|Yes| C[ADM-002 verify organisation,<br/>named accountable contact]
    C --> D{Verified and commitments accepted?<br/>answer everyone, named decisions,<br/>no off-platform misuse}
    D -->|No| D1[Decline with reason] --> Z2([End])
    D -->|Yes| E[Workspace PROVISIONED,<br/>invite employer admin]
    E --> F{Invite valid/unexpired?}
    F -->|No, re-verify contact| E
    F -->|Yes| H[EMP-001/008 setup: deadline,<br/>reviewer roster, commitments]
    H --> I{Setup complete?}
    I -->|No| I1[Stays PROVISIONED<br/>zero candidate access] --> H
    I -->|Yes| J[Workspace ACTIVE]
    J --> K[Admin invites reviewers,<br/>per-person, role-scoped]
    K --> L{Invitee accepts + identity/MFA?}
    L -->|No/expires| L1[Lapses; re-issue;<br/>no shared logins] --> K
    L -->|Yes| M[Reviewer active, assigned<br/>applications only]
    M --> N{Reviewer leaves?}
    N -->|Yes| N1[Deactivate immediately;<br/>past decisions keep attribution] --> K
    J --> P{Commitment breach?}
    P -->|Yes| P1[SUSPENDED: no new roles;<br/>existing applicants still owed answers]
    P1 -->|Remediation accepted| J
    P1 -->|No| P3[REMOVED: candidates notified,<br/>shared access ends] --> Z3([End])
    P -->|No| O([Steady state])
```

Rules: BR-EMP-04 one micro-cluster, others waitlisted · BR-EMP-05 named
accountable human · BR-EMP-06 incomplete setup = zero candidate access ·
BR-SEC-01 no shared logins · BR-EMP-07 suspension never cancels owed answers.

## 4. State-transition tables

### Evidence item

Valid: —→DRAFT; DRAFT→DRAFT (edit); DRAFT→deleted (confirmed discard,
terminal); DRAFT→SELF_REPORTED (submit); SELF_REPORTED→CHECK_REQUESTED;
SELF_REPORTED/CHECKED→WITHDRAWN (terminal for that instance);
CHECK_REQUESTED→CHECKED / CHECK_RETURNED / CHECK_INCONCLUSIVE / UNDER_REVIEW;
CHECK_RETURNED/INCONCLUSIVE→DRAFT (amend) or SELF_REPORTED (accept);
UNDER_REVIEW→CHECK_REQUESTED (cleared) or REJECTED_INTEGRITY (terminal,
appealable); REJECTED_INTEGRITY→UNDER_REVIEW (appeal, only exit);
CHECKED→SELF_REPORTED (any edit, automatic, mandatory).

**Invalid, always:** SELF_REPORTED→CHECKED without checking (the core trust
leak); DRAFT→CHECKED; editing checked content while keeping the label;
resurrecting WITHDRAWN/REJECTED_INTEGRITY; any payment-triggered transition.
Resting states SELF_REPORTED and CHECKED are both legitimate; self-reported
must never render as failure.

### Application

Valid: —→SUBMITTED (confirmed consent); SUBMITTED→IN_REVIEW (opened);
SUBMITTED/IN_REVIEW→ADVANCED / REJECTED / CLOSED_ROLE_WITHDRAWN /
WITHDRAWN_BY_CANDIDATE / EMPLOYER_OVERDUE (system, deadline);
EMPLOYER_OVERDUE→ADVANCED/REJECTED/CLOSED (late decision, lateness stays on
record); ADVANCED→WITHDRAWN_BY_CANDIDATE.

**Invalid, always:** reopening terminal states (new application instead);
rejection without named human/specific reason; any AI screening transition;
silent expiry — inaction must become EMPLOYER_OVERDUE with candidate
notification. EMPLOYER_OVERDUE is a breach state, never terminal.

## 5. Critical review — gaps flagged, not invented

Missing branches needing owner/policy decisions: candidate suspension
mid-application; reviewer departure with IN_REVIEW cases (recommendation:
deadline does not pause); artefacts containing third-party personal data
(redaction vs rejection, legal input); attestor/issuer contact consent flow
(unspecified — do not assume); consent expiry mid-review; duplicate candidate
accounts and evidence merge; assisted/proxy access (proxy consent must not be
silently permitted); death/incapacity and employer insolvency (park in
register).

Dead ends to refuse: error screens without recovery/draft/human path;
CHECK_RETURNED without the exact gap; waitlists without expectation-setting;
appeals routed to the original decision-maker; notifications with no next
action where one exists.

Contradictions to avoid: single "Verified" badge covering self-reported items;
paid priority verification; match %/score "just for sorting"; pre-ticked
consent; employer-side AI applicant summaries; student/instructor/course
screens from marketplace templates; silent application expiry; social-only
auth with no recovery (locks candidates out of their own evidence).

Rule discipline: every decision diamond in later batches cites ≥1 `BR-` ID;
a diamond with no rule is a missing rule or an invented decision — register
it, mark PROPOSED, route to owner. Branches depending on unapproved decisions
render but are labelled PROPOSED, never settled policy.
