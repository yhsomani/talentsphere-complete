# Jobs and recruitment

This group covers the path from an employer's need to an accepted offer. The job marketplace (JOB) publishes work, helps people find it and carries their applications. Recruitment (REC) is the employer's side: it turns each application into a fair, recorded process that ends with an answer from a named person. Identity, organizations, tests, messages, money and moderation belong to other groups and are used here through their interfaces.

Entities are in the [data part](DATA.md), operations and events in the [API part](API.md), screens in the [screen part](SCREENS.md) and work packages in the [backlog part](BACKLOG.md). Permission names and the roles that hold them are in [access control](../../02-architecture/ACCESS_CONTROL.md).

**Access that applies to both domains.** A permission counts only in the active organization. Seeing a candidate also needs a place in the hiring team of that requisition (REC-E02); an interviewer sees only the people assigned to them. Owners and administrators do not see candidates unless they also hold a hiring role and join the team, and joining is recorded and visible to the team.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## JOB: Job marketplace

The marketplace gives a job seeker work that is real, complete and current, and lets them apply with proof they choose. It gives an employer a post that is checked before the public sees it. JOB decides what is published, what search may show and whether an application was submitted. It does not decide pipeline stages (REC), internship terms (CAM), whether an organization is real (ORG), or sanctions (TRS).

### JOB business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| JOB-B01 | Only an organization with a current verification (ORG-F05) can publish. Drafts are allowed before verification | Fake employers are the main harm in this market; GEN-B30 |
| JOB-B02 | An organization may have 3 open posts free of charge (config). Its plan may raise the limit | Shared decision; the number is a starting assumption |
| JOB-B03 | Every new post states a pay range before it is published (OD-A20). An older post without one is labelled "Pay not stated" in search, on the page and in alerts. The upper bound may be at most 2 times the lower bound (config) | Pay openness; a very wide range informs nobody |
| JOB-B04 | A post that asks a candidate to pay, deposit, buy equipment or training, or send bank or identity documents to be considered is not published | No candidate pays to be considered, for work at home or abroad |
| JOB-B05 | Wording that prefers or excludes people by sex, age, religion, caste, race, nationality beyond the right to work, marital or family status, pregnancy, disability, sexual orientation, gender identity or appearance is not published. A genuine legal exception needs a stated basis and a staff decision | Fair access; the list is configuration per country and needs counsel's confirmation |
| JOB-B06 | A post for work outside India that accepts applicants in India needs a recruiting agent registration number, or a foreign employer's permit reference, checked by staff before publishing and shown on the page. Until counsel has answered [OD-11](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md), the country setting blocks these posts | Reported Indian rule on overseas recruitment. That it applies to a job platform is an assumption for counsel |
| JOB-B07 | The first 3 posts (config) of an organization, and every post with a "hold" finding, wait for a staff decision. The target is 1 working day (config) | Risk is highest at the start; the time is an operating assumption |
| JOB-B08 | A published post is never overwritten. Each change creates a numbered version, and each application keeps the version it answered | Candidates must be able to see what they applied to |
| JOB-B09 | After the first submitted application these are locked: hiring organization or client, role, employment type, work country, a reduction of either pay bound, screening questions, education requirement, and a longer waiting period. To change them, close the post and publish a new one | A change here makes it another job |
| JOB-B10 | After the first submitted application these may change, and every active applicant is told what changed: higher pay, city, work mode, working hours, required skills, experience range, selection steps, earlier closing date | People may want to withdraw |
| JOB-B11 | A post closes on its closing date: 30 days after publishing by default, 90 at most, and 180 in total with extensions (config) | Old posts waste applicants' time |
| JOB-B12 | An employer confirms every 30 days (config) that the job is still open. Seven days without an answer pauses the post | Prevents posts for jobs that no longer exist |
| JOB-B13 | A person has at most one draft or active application for a post. A draft set aside because an earlier application was reopened does not count while that application is active (REC-F02.R10) | Prevents duplicates |
| JOB-B14 | A person may apply again after withdrawal or a negative decision. Only a waiting period stated on the post prevents it; default none, 180 days at most (config) | Shared decision |
| JOB-B15 | Profile completeness never prevents an application | Shared decision |
| JOB-B16 | An application is submitted only by the candidate, after a preview of exactly what the employer will receive | Informed consent; GEN-B51 |
| JOB-B17 | A submitted application holds a snapshot. Later profile edits do not change it, except that evidence revoked at its source is marked as revoked | A stable record that does not keep false proof alive; GEN-B13 |
| JOB-B18 | The candidate chooses which evidence and profile sections to send. A required item that is not sent is shown to the employer as "Not provided", never as a failure | Control stays with the person |
| JOB-B19 | Fit is shown by dimension as "Meets", "Partly", "Does not meet" or "Not known", each with its reason. No total, percentage, rank or order is calculated or stored | Hidden scores invite misuse |
| JOB-B20 | Pay expectation and protected characteristics are never sent to the employer by the fit view and never used in search order | Prevents pay anchoring and discrimination |
| JOB-B21 | Closing a post never rejects anyone. Undecided candidates keep their status until a named person answers. After 30 days (config) without an answer the status becomes "Closed without a decision" and counts in the employer's reply record | A person must get a true state, not a rejection nobody made |
| JOB-B22 | Promoted posts carry the label "Promoted", take at most 1 of any 5 consecutive results (config), must match every filter, and never change fit, evidence or reviews | Paid placement must stay honest and useful |
| JOB-B23 | An employer review needs a confirmed employment record for that organization, or an application on the platform that reached an interview, in the last 5 years (config). One review per person, organization and type in 12 months | Reviews must come from people who were there |
| JOB-B24 | The employer never receives a reviewer's identity. It may publish one reply per review and may report a review. It cannot pay to hide, remove or reorder reviews | Protects reviewers and trust |
| JOB-B25 | A pay figure is shown only from at least 10 people and at least 3 employers, with source, sample size and date range. Otherwise the wider group is offered, or nothing. An own report counts toward this floor only when the author's employment there is confirmed. | Privacy floor; three employers stop one from being identified |
| JOB-B26 | A referral is made by a current member of the hiring organization who states the relationship under their own name. It is information for the reader, not a place in the queue. Asking for or paying a fee for a referral is forbidden | Accountability; prevents the sale of referrals |
| JOB-B27 | People under 18 cannot apply or receive job alerts | Shared age decision; GEN-B07 |
| JOB-B28 | Imported posts obey the same rules as native posts and name their source. A post whose employer is not verified on the platform is not imported | One standard for every post |

### JOB life cycles

Job posting:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> closed: discarded by employer
  draft --> in_review: publish asked, hold finding or new employer
  draft --> open: publish asked, checks pass
  draft --> scheduled: publish date in the future, checks pass
  in_review --> needs_changes: staff ask for a correction
  needs_changes --> in_review: resubmitted
  in_review --> open: staff approve
  in_review --> scheduled: staff approve, date in the future
  in_review --> removed: staff refuse
  in_review --> closed: withdrawn by employer
  needs_changes --> closed: withdrawn by employer
  scheduled --> open: publish time reached
  scheduled --> draft: cancelled by employer
  open --> paused: employer, no confirmation or organization restricted
  paused --> open: employer confirms and checks pass
  open --> closed: employer or closing date
  paused --> closed: employer or closing date
  open --> removed: trust action
  paused --> removed: trust action
  removed --> paused: action reversed
  closed --> [*]
```

A closed post is not reopened. It can be duplicated into a new draft, so that applicants always know which opening they answered.

Application:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: candidate confirms preview
  draft --> [*]: deleted, or 30 days unused
  submitted --> withdrawn: candidate
  submitted --> concluded: hired, not selected, offer closed or no decision
  concluded --> submitted: employer reopens, candidate told
  withdrawn --> submitted: campus participation restored, employer told who reopened it
  withdrawn --> [*]
  concluded --> [*]
```

Employer review:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submitted
  in_review --> published: approved
  in_review --> changes_requested: text breaks a rule
  changes_requested --> in_review: corrected
  in_review --> refused: not allowed
  published --> suspended: eligibility disputed
  suspended --> published: confirmed
  suspended --> removed: not confirmed
  published --> removed: trust action
  removed --> published: action reversed
  published --> withdrawn: author
  changes_requested --> withdrawn: author
```

Referral:

```mermaid
stateDiagram-v2
  [*] --> requested: candidate asks
  [*] --> given: employee offers first
  requested --> given: employee agrees and states relationship
  requested --> declined: employee
  requested --> expired: 14 days
  given --> used: candidate applies with it
  given --> expired: 30 days or post closed
  given --> withdrawn: either person before application
  used --> suspended: trust review
  suspended --> used: cleared
```

Promotion campaign:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> awaiting_payment: ordered
  awaiting_payment --> active: order paid, start date reached
  awaiting_payment --> scheduled: order paid, later start date
  scheduled --> active: start job on the start date
  scheduled --> paused: post not open on the start date
  scheduled --> cancelled: before start, full refund
  awaiting_payment --> cancelled: 24 hours unpaid
  active --> paused: post not open
  paused --> active: post open again
  active --> completed: days used
  active --> stopped: employer or trust action
  paused --> stopped: post closed or removed
```

External posting:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> live: channel accepted
  pending --> failed: refused, or retries used
  failed --> pending: retried
  live --> removing: post paused, closed or removed
  removing --> removed: channel confirmed
  removing --> failed: retries used
```

### Candidate status wording

REC sends one of these values with every change (INT-20). The candidate sees the wording below, never the employer's internal stage name.

| Value | Set when | Candidate sees | Explanation shown |
| --- | --- | --- | --- |
| `received` | Submitted, and no team member has opened it | Received | The employer has your application. Nobody has opened it yet |
| `in_review` | A team member opened it, or it is in a screening stage | Being reviewed | Someone in the hiring team has opened your application |
| `assessment` | A test was sent | Test sent | Before: You have a test to complete by the date shown. After: The employer is looking at your result |
| `interview` | Interview times were proposed or booked | Interview | The next step: choose a time, or the booked time |
| `decision_pending` | Decision stage, or a decision is recorded but not yet sent | Decision being made | The employer is deciding |
| `on_hold` | A person put the candidate on hold | On hold | The employer has paused your application and expects to update you by the date shown |
| `offer` | An offer was sent | Offer received | Read the offer and answer by the date shown |
| `hired` | The candidate accepted | Offer accepted | You accepted this offer |
| `not_selected` | A rejection was sent | Not selected | The employer's message and reason |
| `offer_closed` | Offer declined, expired, withdrawn, or cancelled after acceptance | Offer closed | Who ended the offer and when |
| `withdrawn` | Candidate withdrew | Withdrawn | You withdrew on the date shown |
| `closed` | The post closed and 30 days passed without an answer | Closed without a decision | The job closed and the employer did not send a decision |

### JOB features

| Feature | Name |
| --- | --- |
| [JOB-F01](spec/JOB-F01.md) | Job publishing |
| [JOB-F02](spec/JOB-F02.md) | Job search and filters |
| [JOB-F03](spec/JOB-F03.md) | Job page and explained fit |
| [JOB-F04](spec/JOB-F04.md) | Saved jobs and alerts |
| [JOB-F05](spec/JOB-F05.md) | Application |
| [JOB-F06](spec/JOB-F06.md) | Application tracking |
| [JOB-F07](spec/JOB-F07.md) | Job recommendations |
| [JOB-F08](spec/JOB-F08.md) | Employer reviews |
| [JOB-F09](spec/JOB-F09.md) | Pay insight |
| [JOB-F10](spec/JOB-F10.md) | Job promotion |
| [JOB-F11](spec/JOB-F11.md) | Referrals |
| [JOB-F12](spec/JOB-F12.md) | External job distribution and import |

## REC: Recruitment

Recruitment gives an employer one record per opening and one record per candidate, from the first look to the accepted offer. Its value is fairness that can be shown: the same questions, independent feedback, a named decider, a reason and an answer for everyone. REC decides stages, interviews, decisions and offers. It does not score tests (ASM), publish posts (JOB), carry messages (MSG) or run employment after the hire (ORG and external HR systems).

### REC business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| REC-B01 | Every post has one hiring record (requisition) with its team and stages. From R1 it is created with the post; from R4 an organization may require approval before posting | One place for access and history |
| REC-B02 | Every stage change names the person who made it and the time. The system itself may only create a record in the first stage, record facts sent by the candidate, and mark a record closed under JOB-B21 | Accountability |
| REC-B03 | No rule, test result, answer or model output rejects a person or sorts people into an order of merit | Shared decision; GEN-B20 |
| REC-B04 | A rejection needs a named person, a reason from the list and, when "Other" is chosen, a text. Computed advice can never be the only reason | GEN-B20, GEN-B21 |
| REC-B05 | The candidate's status follows the stage type (INT-20). A decision can be undone for 10 minutes (config) and a rejection message can be delayed by 3 days at most (config). Until then the candidate sees "Decision being made" | True and calm information |
| REC-B06 | Every candidate gets an answer. Reminders go to the recruiter 3 days before the reply date, on it, and weekly after it; to the hiring manager 7 days after it; and after 14 days without any change (config). A staff change or a hold never moves the reply date. While an application is paused, because the candidate asked for account deletion or the organization is restricted, reminders and reply, test and offer dates stop, and move by the paused days when the pause ends | Silence is the main complaint this product answers |
| REC-B07 | A bulk action covers at most 100 candidates of one job (config) and shows the list and the effect first. Offers and hires are never made in bulk. A bulk rejection needs one common reason, only candidates opened by a team member, and `recruiter` or `agency_recruiter`; it runs after a 10-minute undo period | Speed without careless harm |
| REC-B08 | A knock-out answer marks the candidate "Check needed". A person reads the answer and confirms or overrides it. The candidate is told on the form which answers matter | People misread questions; consequential decisions stay human |
| REC-B09 | All candidates for a post get the same screening questions. Questions on protected characteristics, current pay, health, family plans or criminal record beyond a stated legal need are refused | Equal treatment |
| REC-B10 | Tests must relate to a required skill, state their length before starting, and take at most 90 minutes in one test and 180 minutes in total for one job (config). Work that the employer would use is not a test and must be paid through FRL | Proportion; no free labour |
| REC-B11 | A candidate may ask for adjustments at any time without giving a diagnosis. Requests for tests go only to ASM. Requests for interviews are read only by the adjustment contact; interviewers see the arrangement, not the reason. A request never counts in a decision | Access and privacy; class P4 |
| REC-B12 | Interviews are proposed with at least 24 hours of notice (config) and shown in each person's own time zone. The candidate gets at least 3 times when possible and may ask twice for other times without giving a reason | Fair chance to attend |
| REC-B13 | A no-show is recorded by a person after 15 minutes (config). A candidate can state what happened within 5 days. A missed interview by the employer never counts against the candidate, who is offered a new time first | Technical failure is not a lack of interest |
| REC-B14 | Scorecard topics are fixed before the first interview of a job. An interviewer sees others' scorecards only after submitting their own. No average or total is calculated | Independent judgement |
| REC-B15 | A final decision needs all requested scorecards, or a written reason why it was made without them. A person with a declared family or financial tie to the candidate cannot decide or approve. Each person is asked to declare a tie before deciding or approving, and a declared tie removes them from that application. | Structured evidence; GEN-B35 |
| REC-B16 | Notes, reasons and scorecards must be about the job. The form warns about protected topics. A candidate gets shared feedback, and on a data request everything written about them that the law lets them see | People write more carefully when it can be read |
| REC-B17 | An offer needs approval by a different person if the organization's policy says so (default: on when a second person can approve). In a one-person company it is sent with step-up and recorded as "No second approver" | Prevents mistakes and false offers; GEN-B35 |
| REC-B18 | A sent offer is fixed. A change creates a new version that replaces the earlier one. A candidate has at most one open offer for one application | The candidate must know what is valid |
| REC-B19 | An offer stays open at least 3 days; default 7 (config). Its date can be extended, never shortened | No pressure |
| REC-B20 | Only the candidate accepts, with step-up. The first recorded act among accept, decline and withdraw counts | Nobody can be bound by another |
| REC-B21 | An open offer can be withdrawn with step-up and a reason that the candidate sees. After acceptance it can be ended only with a reason from a list and a second person, and the candidate is told of legal help. In an organization with only one active member the end is recorded as "No second person" after step-up and takes effect 24 hours later (config). Both count in the employer's record when at least 10 offers exist | Withdrawn offers do serious harm |
| REC-B22 | Search finds only adults with the consent `recruiter_discovery` and an active setting. The current employer and blocked organizations never see the person. Contact details stay hidden until the person agrees | Shared decision; opt-in |
| REC-B23 | Contact limits: one first message and one follow-up after 5 working days per person and organization in 90 days; 30 first messages per recruiter and day; 10 per person and week from all employers (all config). A refusal ends contact by that organization for 12 months | Respect; keeps the channel useful |
| REC-B24 | A talent pool holds only people who agreed to that organization's pool. Consent lasts 12 months (config) and can be ended in one action | Purpose limits |
| REC-B25 | An agency may send a person to a client only after the person confirmed that client and job. A confirmed submission gives the agency ownership for that client for 180 days (config). The first confirmed submission counts. A direct application within the last 180 days comes before any agency | Consent, and one clear rule in disputes |
| REC-B26 | Figures about groups follow the floor of 10 people. Equality answers are voluntary, stored apart from the application, never visible per person, and never used in a decision | GEN-B63 |
| REC-B27 | Hiring data is kept 24 months after the application closes, then anonymized. A candidate can ask for earlier deletion; a legal hold is told to the person when the law allows it | RT-HIRE; [OD-07](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |
| REC-B28 | A hire is handed over once, after a person has checked every field. Scorecards, notes, test results and adjustments are never sent | INT-51; data minimum |
| REC-B29 | A change of workflow settings applies to jobs created later. A running job changes only when its recruiter accepts the new version, and no candidate loses a stage | Equal treatment within one job |

### REC life cycles

Requisition:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval: submitted
  draft --> approved: no approval needed
  pending_approval --> approved: all approvers agree
  pending_approval --> draft: sent back with a reason
  pending_approval --> refused: refused with a reason
  approved --> on_hold: paused
  on_hold --> approved: resumed
  approved --> filled: openings filled
  filled --> approved: accepted offer ended before start
  approved --> cancelled: need ended
  on_hold --> cancelled: need ended
```

Candidate record:

```mermaid
stateDiagram-v2
  [*] --> active: application received
  active --> on_hold: person, with next update date
  on_hold --> active: person
  active --> rejected: decision sent
  on_hold --> rejected: decision sent
  active --> hired: offer accepted
  active --> offer_closed: offer declined, expired or withdrawn
  hired --> offer_closed: ended before start
  offer_closed --> active: person continues
  offer_closed --> rejected: decision sent
  rejected --> active: person reopens, candidate told
  active --> withdrawn: candidate
  on_hold --> withdrawn: candidate
  withdrawn --> active: campus participation restored, employer told
  active --> lapsed: 30 days after post closed
  on_hold --> lapsed: 30 days after post closed
```

An application with a live offer or a booked interview does not lapse.

Interview:

```mermaid
stateDiagram-v2
  [*] --> proposed: times offered
  [*] --> scheduled: time agreed in advance
  proposed --> scheduled: candidate chooses
  proposed --> proposed: other times offered
  proposed --> expired: no answer after two reminders
  expired --> proposed: offered again
  scheduled --> proposed: move asked
  scheduled --> completed: held
  scheduled --> no_show: recorded by a person
  no_show --> proposed: new time offered
  proposed --> cancelled: either side
  scheduled --> cancelled: either side
```

Scorecard:

```mermaid
stateDiagram-v2
  [*] --> requested: interview held
  requested --> draft: started
  draft --> submitted: interviewer submits
  submitted --> amended: correction, first text kept
  requested --> waived: hiring manager, with a reason
  draft --> waived: hiring manager, with a reason
```

Hiring decision:

```mermaid
stateDiagram-v2
  [*] --> recorded: named person
  recorded --> undone: within undo period
  recorded --> sent: undo period or delay over
  sent --> corrected: later decision replaces it
```

Offer:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval: submitted
  draft --> approved: no approval needed
  pending_approval --> approved: approved
  pending_approval --> draft: sent back
  approved --> draft: edited before sending
  approved --> sent: sent to candidate
  sent --> accepted: candidate
  sent --> declined: candidate
  sent --> expired: date passed
  sent --> withdrawn: employer
  sent --> superseded: new version sent
  accepted --> ended: either side before start, or did not start
```

Pool member: `invited` → `active`, `declined` or `expired` (30 days without an answer); `active` → `left` (person or organization) or `expired` (consent ended); `expired` → `invited` when asked again under REC-B23. Outreach message: `queued` → `sent` or `stopped`; `sent` → `interested`, `declined` or `no_answer` (21 days).

Client engagement: `proposed` → `active` (client accepts) or `refused`; `active` → `ended`. Candidate submission:

```mermaid
stateDiagram-v2
  [*] --> awaiting_candidate: agency or recruiter names client and job
  awaiting_candidate --> confirmed: candidate applies through it
  awaiting_candidate --> declined: candidate
  awaiting_candidate --> expired: 14 days
  confirmed --> ownership_ended: 180 days or withdrawn consent
```

Interview adjustment: `requested` → `arranged`, `partly_arranged` or `not_possible` (the last two with a reason and an alternative) → `closed`. The states `requested` and `arranged` can also move to `withdrawn`.

### Stage types and rejection reasons

Every stage has one type: `new`, `screening`, `assessment`, `interview`, `decision`, `offer`, `hired`, `closed`. The default pipeline of R1 is New, Screening, Interview, Decision, Offer. Assessment is added in R2.

| Reason code | Wording the candidate receives by default |
| --- | --- |
| `requirement_not_met` | A required skill or qualification was not shown. The requirement is named |
| `right_to_work` | The right to work that the job needs was not confirmed |
| `availability` | The start date or hours did not match |
| `stronger_match` | Another candidate showed more of what this job needs |
| `position_filled` | The job was filled before your application was decided |
| `job_cancelled` | The employer stopped hiring for this job |
| `no_response` | You did not answer after two reminders |
| `integrity_confirmed` | A review confirmed a breach of the test rules. The appeal way is named |
| `other` | The text written by the employer |

### REC features

| Feature | Name |
| --- | --- |
| [REC-F01](spec/REC-F01.md) | Requisitions and approval |
| [REC-F02](spec/REC-F02.md) | Hiring pipeline |
| [REC-F03](spec/REC-F03.md) | Screening |
| [REC-F04](spec/REC-F04.md) | Candidate assessment |
| [REC-F05](spec/REC-F05.md) | Interview scheduling |
| [REC-F06](spec/REC-F06.md) | Scorecards and hiring decision |
| [REC-F07](spec/REC-F07.md) | Offers and acceptance |
| [REC-F08](spec/REC-F08.md) | Candidate communication |
| [REC-F09](spec/REC-F09.md) | Candidate search |
| [REC-F10](spec/REC-F10.md) | Talent pools and outreach |
| [REC-F11](spec/REC-F11.md) | Workflow configuration |
| [REC-F12](spec/REC-F12.md) | Recruitment analytics |
| [REC-F13](spec/REC-F13.md) | Agency recruiting |
| [REC-F14](spec/REC-F14.md) | Hire handover |
