# Early careers, freelance and ventures

This group covers three ways into work that differ from an ordinary job: a first supervised step (CAM), independent paid work (FRL) and starting something new with others (VEN). All three reuse the platform's hiring, payment, project and evidence domains, and add only the rules that those domains do not have. The general [business rules](../../01-product/BUSINESS_RULES.md) apply; the tables here hold what is particular. Values marked "(config)" are starting assumptions.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## CAM Early careers and campus

CAM takes a student from study to work and shows an institution what really happened to its students. An internship is a JOB posting with extra terms, and its applicants move through a REC pipeline. CAM starts where hiring ends: agreement, tracking, evaluation and completion. For placement drives, CAM decides who may register, when they are seen and which offer rules of the institution apply. The employer still decides whom to hire. Student enrolment records stay in ORG. School students get exploration only, never recruitment.

### CAM business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| CAM-B01 | No student pays to apply, be interviewed, be placed, or receive a completion record. No drive, post or agreement may ask for a fee, deposit or purchase | Protects people with the least bargaining power; fee requests are a common sign of job fraud |
| CAM-B02 | An internship states a stipend amount and period, or is labelled "Unpaid" with a reason and passes the unpaid check | Pay must be known before applying |
| CAM-B03 | An unpaid internship is allowed only where the country and region rule table permits it, for one of three reasons (credit required by a study programme, registered non-profit volunteering, government scheme), for at most 8 weeks (config) and 20 hours a week (config), and after approval by a staff reviewer | Product limit; the legal position in each place is an assumption for counsel to confirm |
| CAM-B04 | An internship lasts 2 to 52 weeks (config), at most 40 hours a week (config), has 1 to 8 learning goals, and names a mentor before it starts | A learning placement needs a goal and a person |
| CAM-B05 | After the first application, stipend, stipend period and maximum hours cannot be made worse. Any other change notifies every open applicant | People applied to what they read |
| CAM-B06 | A placement starts only after the intern and the host confirm the same agreement version, and the institution too when the study programme requires it | One agreed version prevents disputes |
| CAM-B07 | A log that nobody reviewed is shown as "Not reviewed". It is never treated as approved and never counts against the intern | Silence is not a judgement |
| CAM-B08 | A report about harassment, discrimination or safety goes to the trust team at once. It is never shown to the person named in it, nor to the host without the reporter's agreement | Fear of retaliation stops reports |
| CAM-B09 | Evaluations by intern and supervisor are revealed together: when both are submitted, or 14 days (config) after the end date | Neither side can answer in revenge |
| CAM-B10 | The completion record states facts: role, organization, dates, hours and skills confirmed. It cannot be withheld because of a poor evaluation, an issue report or a declined job offer. A placement that ended early gets no completion record; the host can still confirm the dates worked | The record belongs to the person who did the work, and says only what happened |
| CAM-B11 | With a verified host, role and dates are E4 and each skill that the supervisor confirms is E2. With an unverified host, both are E1. A supervisor with a declared family or money tie confirms no skill above E1; another mentor of the host confirms if there is one | Common evidence scale |
| CAM-B12 | Apprentices on the platform are 18 or older. An apprenticeship becomes active only after its government registration number is recorded | Platform age rule; it is reported that Indian law allows a lower age and requires registration, an assumption for counsel |
| CAM-B13 | The platform never asks for or stores a national identity number for an apprenticeship. It records only that the government portal confirmed identity, and when | Least data |
| CAM-B14 | A drive may filter only on programme, batch, marks, open backlogs, past backlogs, study gap and earlier campus offers. Filters on sex, caste, religion, disability, marital status, birthplace or age are refused | Protected characteristics are never used for matching |
| CAM-B15 | A missing fact gives "Cannot be checked yet" with the missing item, never "Not eligible" | A gap in records is not a fact about the student |
| CAM-B16 | A placement policy is visible to students at least 7 days (config) before the first registration deadline that uses it | People need to know rules before choosing |
| CAM-B17 | A participation follows the policy version in force when the student registered. A later version applies only if it is better for the student | No retroactive penalty |
| CAM-B18 | A student has at least 3 days (config) to answer a drive offer. The system never accepts or declines for a student | An offer is a personal decision |
| CAM-B19 | A placement policy governs campus drives only. It cannot block or reveal applications made outside a drive | The institution does not own the student's job search |
| CAM-B20 | Every round result, rejection and offer is recorded by a named person | Shared hiring rule |
| CAM-B21 | An employer without a verified organization has no access to student data on the platform. The institution runs the drive and sends a list only of students who agreed to share a named set of data with that employer | Unknown parties cannot be held to the platform's rules |
| CAM-B22 | Only the student can record that they opted out of placement. Staff cannot do it for them | Opt-outs change the headline rate |
| CAM-B23 | Placement figures use the fixed definitions in CAM-F08. An institution cannot rename, hide or change a denominator | Comparable, honest reports |
| CAM-B24 | The headline counts a student as placed only when an accepted job offer is confirmed by a platform offer or by the student | An institution's own word is shown separately |
| CAM-B25 | A published report is frozen. A correction creates a new version, and the old version stays readable with the reason | Trust in published numbers |
| CAM-B26 | A group figure needs at least 10 people; otherwise it is hidden, and a second figure is hidden too when the first could be calculated from it | Privacy floor |
| CAM-B27 | The strongest penalty for missed rounds is exclusion from the next 1 to 3 drives (config). An appeal suspends the penalty until it is decided | One bad week must not end a career start |
| CAM-B28 | People aged 13 to 17 see no employers, posts, applications, adverts or adult strangers in the explorer, and nobody can search for them | Shared rule for minors |
| CAM-B29 | Explorer reflections are visible only to the student. A guardian and a school see completion, not text | Honest thinking needs privacy |
| CAM-B30 | An appeal is decided by a person who did not take the original decision, within 5 working days (config), with written reasons. Where the institution has nobody else who can decide, platform staff check the process and the reasons and never make the choice about a candidate. Such an appeal is referred to them automatically | Fair process |
| CAM-B31 | A trainee always has one programme owner and one named supervisor for the current rotation | Rotations otherwise leave people without support |
| CAM-B32 | Slots are given by a method shown to students: registration order, random, or by programme group. No method uses marks or fit | No hidden ranking |
| CAM-B33 | An officer may grant an eligibility exception or decide a "cannot be checked" case by hand, with a written reason. The drive page shows how many exceptions were granted | Records are sometimes wrong or late; the count keeps exceptions honest |

### CAM life cycles

InternshipTerms (CAM-E01):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> ready: paid and valid
  draft --> in_review: unpaid, submitted
  in_review --> ready: approved
  in_review --> refused: refused
  refused --> draft: edited
  ready --> draft: changed before publishing
  ready --> locked: posting closed
  locked --> [*]
```

Placement (CAM-E02), used for internships, apprenticeships and trainees:

```mermaid
stateDiagram-v2
  [*] --> proposed: offer accepted or self-arranged
  proposed --> agreed: all parties confirm one version
  proposed --> cancelled
  agreed --> active: start date reached
  agreed --> cancelled
  active --> paused: agreed pause
  paused --> active
  active --> completing: end date or host marks finished
  active --> ended_early
  paused --> ended_early
  completing --> completed: facts confirmed
  completed --> [*]
  ended_early --> [*]
  cancelled --> [*]
```

PlacementLog (CAM-E03) and PlacementEvaluation (CAM-E04):

```mermaid
stateDiagram-v2
  state "Log or check-in" as L {
    [*] --> l_draft
    l_draft --> l_submitted
    l_submitted --> returned: reviewer asks for more
    returned --> l_submitted
    l_submitted --> acknowledged
  }
  state "Evaluation" as E {
    [*] --> e_draft
    e_draft --> e_submitted
    e_submitted --> revealed: both in, or 14 days
  }
```

PlacementIssue (CAM-E11):

```mermaid
stateDiagram-v2
  [*] --> open
  open --> acknowledged
  open --> escalated: sensitive kind or no answer in time
  acknowledged --> resolved
  acknowledged --> escalated
  escalated --> resolved
  resolved --> open: reporter reopens within 14 days
  open --> withdrawn: by the reporter
  resolved --> [*]
  withdrawn --> [*]
```

ApprenticeshipContract (CAM-E05):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> signed: both parties sign
  signed --> submitted: sent to the government portal
  submitted --> returned: portal asks for a correction
  returned --> submitted
  submitted --> registered: number recorded
  registered --> active: start date
  active --> suspended
  suspended --> active
  active --> assessment_due: training period ends
  assessment_due --> completed
  active --> terminated
  suspended --> terminated
  draft --> cancelled
  signed --> cancelled
  completed --> [*]
  terminated --> [*]
  cancelled --> [*]
```

PlacementDrive (CAM-E06) and DriveRound (CAM-E07):

```mermaid
stateDiagram-v2
  state "Drive" as D {
    [*] --> d_draft
    d_draft --> published
    published --> registration_closed
    registration_closed --> published: deadline extended
    registration_closed --> running
    running --> d_completed
    d_draft --> d_cancelled
    published --> d_cancelled
    registration_closed --> d_cancelled
    running --> d_cancelled
  }
  state "Round" as R {
    [*] --> planned
    planned --> scheduled
    scheduled --> in_progress
    in_progress --> results_recorded
    planned --> r_cancelled
    scheduled --> r_cancelled
  }
```

DriveParticipation (CAM-E08):

```mermaid
stateDiagram-v2
  [*] --> registered
  registered --> in_progress: first round starts
  in_progress --> offered
  in_progress --> not_selected
  offered --> accepted
  offered --> declined
  offered --> offer_lapsed: no answer or offer withdrawn
  registered --> withdrawn
  in_progress --> withdrawn
  registered --> removed: officer, with reason and appeal
  accepted --> offer_lapsed: offer ended before start
  withdrawn --> registered: closed by an acceptance that ended, or registers again before the deadline
  removed --> registered: appeal upheld
  accepted --> [*]
  declined --> [*]
  not_selected --> [*]
  offer_lapsed --> [*]
  withdrawn --> [*]
  removed --> [*]
```

CampusRelationship (CAM-E09) and PlacementPolicy (CAM-E10):

```mermaid
stateDiagram-v2
  state "Relationship" as C {
    [*] --> prospect
    prospect --> invited
    invited --> active
    invited --> declined
    declined --> invited
    prospect --> active: employer not on the platform
    active --> paused
    paused --> active
    active --> ended
    paused --> ended
  }
  state "Policy version" as P {
    [*] --> p_draft
    p_draft --> p_published
    p_published --> superseded: next version published
    p_published --> closed: season ends
  }
```

StudentAppeal (CAM-E12), PlacementReport (CAM-E14), TraineeProgramme (CAM-E15), ExplorerActivity (CAM-E16) and ExplorerEntry (CAM-E17):

```mermaid
stateDiagram-v2
  state "Appeal" as A {
    [*] --> a_submitted
    a_submitted --> a_in_review
    a_in_review --> upheld
    a_in_review --> partly_upheld
    a_in_review --> not_upheld
    a_submitted --> a_withdrawn
  }
  state "Report" as T {
    [*] --> frozen
    frozen --> t_published
    t_published --> t_superseded
  }
  state "Trainee programme" as G {
    [*] --> g_draft
    g_draft --> g_open
    g_open --> g_running
    g_running --> g_closed
    g_open --> g_cancelled
  }
  state "Explorer activity" as X {
    [*] --> x_draft
    x_draft --> x_in_review
    x_in_review --> x_draft: changes asked
    x_in_review --> x_published
    x_published --> retired
  }
  state "Explorer entry" as Y {
    [*] --> saved
    saved --> started
    started --> finished
  }
```

A prefix such as `d_` or `x_` in the diagrams only keeps state names apart; the stored value has no prefix. PlacementOutcome (CAM-E13) holds the student's choice for a season (`undecided`, `seeking`, `opted_out`; changeable by the student until the report cut-off) and the basis of a placement (`none`, `platform_offer`, `student_confirmed`, `institution_recorded`).

### CAM features

| Feature | Name |
| --- | --- |
| [CAM-F01](spec/CAM-F01.md) | Internship marketplace |
| [CAM-F02](spec/CAM-F02.md) | Internship agreement and tracking |
| [CAM-F03](spec/CAM-F03.md) | Internship completion and evaluation |
| [CAM-F04](spec/CAM-F04.md) | Apprenticeships |
| [CAM-F05](spec/CAM-F05.md) | Campus placement drives |
| [CAM-F06](spec/CAM-F06.md) | Student placement workspace |
| [CAM-F07](spec/CAM-F07.md) | Employer and campus relations |
| [CAM-F08](spec/CAM-F08.md) | Placement reporting |
| [CAM-F09](spec/CAM-F09.md) | Graduate and trainee programmes |
| [CAM-F10](spec/CAM-F10.md) | School explorer |

## FRL Freelance and services

FRL lets a person or a small team sell a clear piece of work to a client, and lets both be sure of scope and money before work starts. It decides briefs, proposals, contracts, acceptance and work disputes. It does not move money: a licensed partner behind PAY holds it, releases it and pays out. It offers fixed-price milestones only in its first release. Hourly work needs time tracking, which either becomes surveillance or is easy to dispute. Repeated work is a contract with a milestone for each month.

### FRL business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| FRL-B01 | A person of 18 or older may publish services and propose. The `freelancer` capability needs an identity check, a seller account and the freelance terms | Clients pay a person they cannot meet |
| FRL-B02 | A client is a verified organization, or a person who passes an identity check before securing money for the first time | Both sides need the same certainty |
| FRL-B03 | Proposals are free. A freelancer may have 20 open proposals (config), and a brief takes 50 (config) and then pauses | Limits stop mass sending without charging for a chance to work |
| FRL-B04 | A brief shows a fixed budget or a range, or the label "Budget not given". The maximum of a range is at most twice the minimum | Freelancers must be able to judge a brief |
| FRL-B05 | A brief may not ask for free finished work. A trial is a paid milestone | Unpaid trials exploit freelancers |
| FRL-B06 | The contract is the version that both parties accept. Until then nobody owes work or money | One agreed text |
| FRL-B07 | The platform fee is 10% of the milestone (config), charged to the client on top. The freelancer receives the agreed price, less only tax that law makes the payer withhold. Price, fee and tax lines are shown to both parties before they accept and stay fixed for that contract | The [business model](../../01-product/BUSINESS_MODEL.md) sets the fee; the total stays easy to read |
| FRL-B08 | Work on a milestone starts after its money is secured. Before that, the page says "Wait before you start" | Unpaid work is the main risk of freelancing |
| FRL-B09 | Scope, price, date or acceptance terms change only through a change request that the other party accepts within 7 days (config). Silence is a refusal | Prevents scope drift |
| FRL-B10 | After delivery the client has an acceptance period of 14 days (config; a contract may set 7 to 21). A request for changes ends the period; the next delivery starts it again | The freelancer must not wait for ever |
| FRL-B11 | Without an answer, the milestone is accepted automatically at the end of the period, but only when at least two reminders reached the client, one of them in the last 48 hours. If the required reminders did not reach the client, the period is extended once by 3 days (config) and support is told; after that, staff decide | Silence counts only after fair notice |
| FRL-B12 | A client may ask for changes within the agreed scope as often as the contract says (default 2 rounds per milestone). More rounds, or work outside the scope, need a change request | Fair to both |
| FRL-B13 | Freelancer late by more than 3 days (config): the client may agree on a new date, accept part of the work, or cancel the milestone with its money returned in full. With part of the work delivered, the return needs agreement or a dispute decision | Lateness has a known result |
| FRL-B14 | Client late with money by 5 days (config), or with agreed input by its date: the freelancer may pause without blame. Due dates move by the days lost | The freelancer must not pay for the client's delay |
| FRL-B15 | Secured money can be released in full, returned in full, or split. A split needs the signed agreement of both parties or a dispute decision, and its parts must add up to the held amount | No one-sided reduction |
| FRL-B16 | A dispute can be opened while money is held, from the delivery, a missed date or an end request not agreed within 14 days (config) until release, also after acceptance. Opening it stops automatic acceptance and release. When no money is held, no payment is in progress and no delivery waits for an answer, either party may end the contract alone after 14 days (config) without an answer to an end request; no dispute arises | After release the platform has no money to decide on |
| FRL-B17 | Dispute deadlines: answer 5 days, talks 7 days, staff decision 10 working days, request for a review 7 days (all config). A missed answer does not decide the case; staff decide on the evidence present | Clear times without a win by silence |
| FRL-B18 | A dispute is decided by a trust analyst with written reasons. A second staff member approves it when the amount is above INR 50,000 (config), and a different person handles a review | Two pairs of eyes on money |
| FRL-B19 | Reviews are revealed together: when both are in, or 14 days (config) after the contract ends. A party may answer once. A review is never traded for money or for a dispute result | Honest feedback |
| FRL-B20 | Messages and pages warn when someone proposes payment outside the platform, and say what protection is lost. Contact details are not blocked. Asking repeatedly for outside payment while a contract is open is a report reason | Warn first; punish only patterns |
| FRL-B21 | Rights in the work and confidentiality are clauses that the parties choose from a short list or replace with their own text. The page says that this is not legal advice | Clear choices without posing as a lawyer |
| FRL-B22 | Under the default rights clause, rights pass to the client when the milestone is released, not before | Payment and rights change hands together |
| FRL-B23 | FRL stores no money state of its own. It shows the state that PAY reports | One truth about money |
| FRL-B24 | A freelancer is not presented as an employee, and the platform sets no working hours. Days with an open contract and payout totals can be exported by the freelancer and by staff | It is reported that labour rules may require such data; whether they apply is an open legal question |
| FRL-B25 | A client chooses whether to be named, described as "Client in (industry)", or not mentioned in the freelancer's record | Work can be confidential |

### FRL life cycles

ServiceListing (FRL-E01), ProjectBrief (FRL-E02) and Proposal (FRL-E03):

```mermaid
stateDiagram-v2
  state "Service" as S {
    [*] --> s_draft
    s_draft --> s_published
    s_published --> s_paused
    s_paused --> s_published
    s_published --> s_restricted: trust action
    s_restricted --> s_published: reversed
    s_paused --> archived
    s_draft --> archived
  }
  state "Brief" as B {
    [*] --> b_draft
    b_draft --> b_open
    b_open --> b_paused: by client, or 50 proposals
    b_paused --> b_open
    b_open --> awarded
    b_open --> b_closed
    b_paused --> b_closed
    b_open --> b_restricted: trust action
    b_restricted --> b_open: reversed
  }
  state "Proposal" as P {
    [*] --> p_draft
    p_draft --> p_submitted
    p_submitted --> shortlisted
    p_submitted --> not_selected
    shortlisted --> not_selected
    p_submitted --> selected
    shortlisted --> selected
    p_submitted --> p_withdrawn
    shortlisted --> p_withdrawn
    p_submitted --> p_expired: valid-until date passed
    shortlisted --> p_expired: valid-until date passed
    selected --> shortlisted: contract cancelled before it is active
    selected --> p_submitted: same, if it was never shortlisted
  }
```

Contract (FRL-E04):

```mermaid
stateDiagram-v2
  [*] --> draft: proposal selected or package requested
  draft --> proposed: one party signs a version
  proposed --> draft: other party asks for a change
  proposed --> active: both signed the same version
  draft --> cancelled
  proposed --> cancelled
  active --> paused: agreed, or client late
  paused --> active
  active --> completed: every milestone is final
  active --> ended_early: end terms agreed or decided, or no answer in 14 days with no money held
  paused --> ended_early
  completed --> [*]
  ended_early --> [*]
  cancelled --> [*]
```

Milestone (FRL-E05). `released`, `settled` and `cancelled` are final.

```mermaid
stateDiagram-v2
  [*] --> planned
  planned --> awaiting_funds: client starts securing
  awaiting_funds --> funded: PAY-V05
  awaiting_funds --> planned: payment failed
  funded --> submitted: delivery
  submitted --> changes_requested
  changes_requested --> submitted
  submitted --> accepted: client, or automatic after notice
  accepted --> released: PAY-V06
  funded --> disputed
  submitted --> disputed
  changes_requested --> disputed
  accepted --> disputed: before release
  disputed --> accepted: withdrawn after acceptance
  funded --> settled: bank dispute lost
  submitted --> settled: bank dispute lost
  changes_requested --> settled: bank dispute lost
  accepted --> settled: bank dispute lost
  disputed --> funded: withdrawn, work goes on
  disputed --> settled: decision carried out
  funded --> settled: agreed split or return, or cancelled for lateness (FRL-B13)
  submitted --> settled: agreed split
  changes_requested --> settled: agreed split
  planned --> cancelled
  released --> [*]
  settled --> [*]
  cancelled --> [*]
```

Deliverable (FRL-E06), ContractChange (FRL-E07) and WorkReview (FRL-E09):

```mermaid
stateDiagram-v2
  state "Deliverable" as D {
    [*] --> d_submitted
    d_submitted --> d_changes_requested
    d_submitted --> d_accepted
    d_changes_requested --> replaced: next delivery
  }
  state "Change request" as C {
    [*] --> c_proposed
    c_proposed --> c_accepted
    c_proposed --> c_declined
    c_proposed --> c_withdrawn
    c_proposed --> c_expired: 7 days
  }
  state "Review" as R {
    [*] --> r_draft
    r_draft --> r_submitted
    r_submitted --> r_published: both in, or 14 days
    r_published --> withheld: trust action
    withheld --> r_published: reversed
  }
```

WorkDispute (FRL-E08):

```mermaid
stateDiagram-v2
  [*] --> open
  open --> negotiation: answer given
  open --> staff_review: no answer in 5 days
  negotiation --> agreed: both sign a settlement
  negotiation --> staff_review: 7 days without agreement, or asked by a party
  staff_review --> agreed: parties settle first
  staff_review --> decided
  decided --> review_requested: within 7 days
  decided --> final: no request in 7 days
  review_requested --> final: second decision
  open --> withdrawn: by the opener
  negotiation --> withdrawn
  agreed --> [*]
  final --> [*]
  withdrawn --> [*]
```

A prefix such as `s_` only keeps state names apart in a diagram; the stored value has no prefix.

### FRL features

| Feature | Name |
| --- | --- |
| [FRL-F01](spec/FRL-F01.md) | Service profile and packages |
| [FRL-F02](spec/FRL-F02.md) | Project briefs |
| [FRL-F03](spec/FRL-F03.md) | Proposals and selection |
| [FRL-F04](spec/FRL-F04.md) | Contracts and milestones |
| [FRL-F05](spec/FRL-F05.md) | Protected payment |
| [FRL-F06](spec/FRL-F06.md) | Work disputes |
| [FRL-F07](spec/FRL-F07.md) | Two-way reviews |
| [FRL-F08](spec/FRL-F08.md) | Teams and agencies for services |

## VEN Ventures

VEN helps people test an idea with others before they commit years to it. It gives a private workspace, a way to find a complementary partner by mutual consent, programmes run by incubators, and a page to show progress to chosen people. It stops there. No investment is offered, accepted, valued or brokered, and the platform gives no legal advice. Hiring goes through JOB, mentoring through MNT, events through EVT and project work through PRJ.

### VEN business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| VEN-B01 | A venture is private to its members until they share it. A university, employer or incubator sees nothing without an application or a share | Ideas and student work belong to their authors |
| VEN-B02 | An assumption states a claim, how it will be tested and what result would prove it wrong, before the test starts | Prevents reading results as one wishes |
| VEN-B03 | Matching is off by default. A person appears only after switching it on, and only to others who also have it on | Consent of both sides |
| VEN-B04 | Before mutual interest, a card shows skills, evidence levels, commitment, region and interests, without name, photo, employer or contact | First look at fit, and protects people who have a job |
| VEN-B05 | A declined or unanswered interest is never announced. It lapses after 21 days (config), and the same person cannot be asked again for 90 days (config) | Avoids pressure |
| VEN-B06 | A person can hide matching from a current employer and from named organizations and people | People explore while employed |
| VEN-B07 | Team agreements are checklists of topics to discuss, with "not discussed", "discussed" and "written down elsewhere". They create no rights, and the page says to ask a lawyer | Not legal advice |
| VEN-B08 | No page may state an amount sought, a valuation, a share offer or a return. Text that does is refused | Investment transactions are excluded |
| VEN-B09 | Revenue, user numbers and investor names are shown as "Stated by the founders, not verified" | Honest display |
| VEN-B10 | A programme decision is made by a named person against criteria published before applications open. A programme states its fee, equity request and obligations before anyone applies | Founders must know the price of joining |
| VEN-B11 | Leaving a venture takes effect at once. Access ends, past contributions stay named unless the person asks for removal | Clear exits |
| VEN-B12 | A venture always has one owner. When the owner leaves, the owner names another member, or the venture closes after 30 days (config) | Accountability |
| VEN-B13 | A venture may recruit paid staff only through JOB, as a verified organization | Same checks as every employer |
| VEN-B14 | Members are 18 or older | Shared age rule for matching with adults |

### VEN life cycles

Venture (VEN-E01), VentureMember (VEN-E02) and Assumption (VEN-E03):

```mermaid
stateDiagram-v2
  state "Venture" as V {
    [*] --> v_active
    v_active --> v_paused
    v_paused --> v_active
    v_active --> v_closed
    v_paused --> v_closed
    v_closed --> v_active: reopened by the owner at closing, within 90 days
  }
  state "Member" as M {
    [*] --> invited
    invited --> m_active
    invited --> m_declined
    m_active --> left
    m_active --> removed
  }
  state "Assumption" as A {
    [*] --> untested
    untested --> testing
    testing --> supported
    testing --> contradicted
    testing --> unclear
    unclear --> testing
    supported --> testing: tested again
    contradicted --> testing: changed and tested again
    untested --> dropped
  }
```

FounderPreference (VEN-E04) and FounderInterest (VEN-E07):

```mermaid
stateDiagram-v2
  state "Preference" as P {
    [*] --> off
    off --> on
    on --> off
    on --> hidden: paused by the person or after 90 days without a visit
    hidden --> on
  }
  state "Interest" as I {
    [*] --> sent
    sent --> mutual: the other is interested too
    sent --> i_declined
    sent --> lapsed: 21 days
    sent --> i_withdrawn
    mutual --> ended: either closes contact
  }
```

IncubatorProgramme (VEN-E05), ProgrammeApplication (VEN-E06) and VentureShowcase (VEN-E08):

```mermaid
stateDiagram-v2
  state "Programme" as G {
    [*] --> g_draft
    g_draft --> g_open
    g_open --> selecting
    selecting --> running
    running --> g_completed
    g_open --> g_cancelled
    selecting --> g_cancelled
  }
  state "Application" as Q {
    [*] --> q_draft
    q_draft --> q_submitted
    q_submitted --> in_review
    in_review --> accepted
    in_review --> waitlisted
    in_review --> q_declined
    waitlisted --> accepted
    waitlisted --> q_declined
    accepted --> confirmed: venture takes the place
    accepted --> waitlisted: last place taken at the same moment
    accepted --> q_withdrawn
    waitlisted --> q_withdrawn
    confirmed --> q_withdrawn: before the start
    q_submitted --> q_declined: programme cancelled
    q_submitted --> q_withdrawn
    in_review --> q_withdrawn
  }
  state "Showcase" as W {
    [*] --> w_draft
    w_draft --> w_published
    w_published --> w_unpublished
    w_unpublished --> w_published
  }
```

A prefix such as `v_` only keeps state names apart in a diagram; the stored value has no prefix.

### VEN features

| Feature | Name |
| --- | --- |
| [VEN-F01](spec/VEN-F01.md) | Venture workspace |
| [VEN-F02](spec/VEN-F02.md) | Co-founder and early-team matching |
| [VEN-F03](spec/VEN-F03.md) | Programmes and incubators |
| [VEN-F04](spec/VEN-F04.md) | Venture showcase |
