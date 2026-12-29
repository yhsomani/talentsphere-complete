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
| CAM-B30 | An appeal is decided by a person who did not take the original decision, within 5 working days (config), with written reasons. Where the institution has nobody else who can decide, platform staff check the process and the reasons and never make the choice about a candidate | Fair process |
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
  withdrawn --> registered: closed by an acceptance that ended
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

### CAM-F01 Internship marketplace

Internships do not get their own posting or application system. A second system would split search, tracking and safety. JOB publishes and receives; CAM supplies the terms that make a post an internship.

| Aspect | Specification |
| --- | --- |
| Objective | Let students find internships with known stipend, length, mentor and learning goals, and let employers publish them honestly |
| Users | Students and recent graduates aged 18 or older; `recruiter`; `staff_trust_analyst` for the unpaid check |
| User story | **CAM-F01.U1** As a student, I want stipend, length, hours and goals before I apply, so that I choose something I can afford and learn from.<br>**CAM-F01.U2** As a recruiter, I want to add internship terms to a normal post, so that applicants reach my existing pipeline.<br>**CAM-F01.U3** As a trust analyst, I want to check unpaid internships before they are public, so that students are not exploited |
| Preconditions | The organization is verified (ORG-F05); a draft JOB posting has work type "internship" |
| Trigger | The recruiter chooses "Internship" while creating a post; the student opens "Internships" |
| Main flow | 1. The recruiter creates a post in JOB and chooses "Internship".<br>2. The terms step asks for stipend, weeks, hours, start window, mentor, learning goals, credit and possible conversion to a job.<br>3. The system validates and marks the terms `ready`.<br>4. JOB publishes the post.<br>5. A student searches, filters by stipend, weeks, place and start, and opens the page.<br>6. The student applies through JOB-F05 |
| Alternative flows | **Unpaid:** the recruiter picks a reason and confirms the declaration; terms go to `in_review`; the analyst approves or refuses with a reason; the recruiter can edit and submit again.<br>**Mentor not known yet:** the post says "Mentor to be named before start"; the placement cannot start without one.<br>**Change after publishing:** a permitted change notifies applicants |
| Result | A published post with ready terms; applications in JOB and REC as for any job |
| Rules | CAM-B01, CAM-B02, CAM-B03, CAM-B04, CAM-B05 |
| Input | Terms fields of CAM-S03; job fields of JOB-F01 |
| Output | "Stipend INR 15,000 a month" or "Unpaid: credit required by your programme"; weeks, hours, mentor, goals, conversion statement |
| Permissions | Read: public. Edit: `campus.internship.manage`. Unpaid decision: `campus.internship.review` (staff) |
| Validation | Stipend above 0 when paid; weeks and hours in range; 1 to 8 goals of 10 to 200 characters; unpaid needs reason and declaration |
| Errors | Publishing without ready terms: "Finish the internship terms first". Unpaid not allowed: "Unpaid internships are not allowed for this location. Add a stipend" |
| Edge cases | Part stipend, part benefits: only money counts as stipend. A range is allowed when the maximum is at most twice the minimum. A post moved to a region where unpaid is not allowed returns to `draft`. A student who applies to two posts of one employer has two applications |
| Depends on | JOB-F01, JOB-F05, ORG-F05 |
| Integrations | Consumes JOB-V01, JOB-V02; search through INT-41; pipeline through INT-19 |
| Screens / Data / API | CAM-S01, CAM-S02, CAM-S03 / CAM-E01, JOB-E01 / CAM-P01, CAM-P02, CAM-P03, CAM-P04, CAM-P76 |

| ID | The system must |
| --- | --- |
| CAM-F01.R1 | store internship terms once for each posting of work type internship and refuse publication until the terms are `ready` |
| CAM-F01.R2 | require a stipend amount, currency and period, or the unpaid flag with one listed reason and a declaration by a named person |
| CAM-F01.R3 | refuse an unpaid internship outside the limits of CAM-B03 before it reaches a reviewer |
| CAM-F01.R4 | show the label "Unpaid" with its reason in search results and at the top of the page |
| CAM-F01.R5 | offer filters for minimum stipend, paid only, weeks, hours, start month, work mode and place; "Paid only" is on by default and visible as a filter |
| CAM-F01.R6 | refuse a worse stipend, stipend period or maximum hours after the first application |
| CAM-F01.R7 | refuse text in the terms that asks applicants for money and send the post to TRS as a risk signal |
| CAM-F01.R8 | remove posts with refused or withdrawn terms from search within the search freshness target |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F01.A1 | Given a paid 12-week draft with valid terms, when the recruiter publishes, then the post is public and shows stipend, weeks, hours, mentor and goals | CAM-F01.T1 | E2E |
| CAM-F01.A2 | Given a draft with no stipend and no unpaid reason, when publishing is tried, then it is refused and the stipend field is named | CAM-F01.T2 | API |
| CAM-F01.A3 | Given an unpaid internship of 12 weeks, when it is submitted, then it is refused under CAM-B03 and no review case is created | CAM-F01.T3 | unit |
| CAM-F01.A4 | Given one application, when the recruiter lowers the stipend, then the change is refused with `rule_violated` and rule CAM-B05 | CAM-F01.T4 | API |
| CAM-F01.A5 | Given a member without `campus.internship.manage`, when they send terms for the posting, then 403 is returned and nothing changes | CAM-F01.T5 | security |
| CAM-F01.A6 | Given two recruiters edit the same terms, when the second saves an old version, then 412 is returned and both versions are shown | CAM-F01.T6 | integration |

### CAM-F02 Internship agreement and tracking

| Aspect | Specification |
| --- | --- |
| Objective | Give intern, host and institution one agreed plan, a light record of the work and a safe way to raise problems |
| Users | Interns; supervisors (members of the host); `faculty` guides; `placement_officer`; `staff_trust_analyst` |
| User story | **CAM-F02.U1** As an intern, I want my goals, dates and stipend agreed in writing, so that they cannot drift.<br>**CAM-F02.U2** As a supervisor, I want a two-minute weekly check, so that support does not become paperwork.<br>**CAM-F02.U3** As a faculty guide, I want to see who is stuck, so that I can step in early.<br>**CAM-F02.U4** As an intern, I want to report a problem without my supervisor seeing it, so that I am safe to speak |
| Preconditions | An accepted offer for an internship post, or a self-arranged internship entered by the student |
| Trigger | REC-V04 for an internship posting; the student chooses "Add an internship I arranged myself" |
| Main flow | 1. The system creates a placement in `proposed` from the offer and the terms.<br>2. The host names the supervisor and adjusts goals and dates within the offer.<br>3. The intern reads and confirms; the host confirms; the institution confirms when its programme requires it.<br>4. On the start date the placement becomes `active` and CAM-V01 is published.<br>5. Each week the intern submits a log of tasks, hours, learning, goal progress and blockers.<br>6. The supervisor acknowledges it or returns it with a question.<br>7. The supervisor does a check-in at the midpoint; the faculty guide does one every 4 weeks (config) |
| Alternative flows | **Self-arranged:** the student enters host, role, dates and the supervisor's work email; the supervisor confirms by a one-purpose link that shows only this placement; the institution approves when required.<br>**Link lost or wrong address:** the student corrects the address or sends a new link; the old link stops working.<br>**Change of plan:** any party proposes a new agreement version; the old one applies until all confirm.<br>**Pause:** agreed by intern and host, at most 8 weeks (config).<br>**Issue:** the intern picks a kind and who may see it; an ordinary kind goes to the chosen recipient; a sensitive kind goes to trust.<br>**Early end:** any party gives a last day and a reason; logs and hours are kept; the host can confirm the dates worked |
| Result | An agreed version with confirmation times; a dated log; issues with outcomes; an `active`, `completing` or `ended_early` placement |
| Rules | CAM-B04, CAM-B06, CAM-B07, CAM-B08, CAM-B10 |
| Input | Agreement, log, check-in, issue and early-end fields of CAM-S05, CAM-S06 and CAM-S07 |
| Output | Agreement with version, timeline, total hours, goal progress, open issues, next due item |
| Permissions | Intern: own placement. Supervisor: `campus.placement.supervise` and named on it. Host confirmation: `campus.agreement.sign` with step-up. Faculty and officer: `campus.placement.read` for students of their batch or unit. Issues: reporter, chosen recipient, trust |
| Validation | Dates inside the offer's range; log hours 0 to 60 a week with a warning above the agreed hours; log text 30 to 3,000 characters; early-end reason required |
| Errors | Start without all confirmations: the placement does not start and each party sees who is missing. A log for a future week: "You can log this week from Monday" |
| Edge cases | Supervisor leaves the organization: the host must name another within 5 working days (config), and the institution is told. Host restricted by TRS: the placement stays, new confirmations stop, the institution is alerted. Student leaves the institution: faculty access ends that day. Agreed hours exceeded three weeks in a row: a prompt offers the intern an issue report |
| Depends on | CAM-F01, REC-F07, MSG-F03, PLT-F01 |
| Integrations | Consumes REC-V04, ORG-V02, ORG-V03, ORG-V05, TRS-V01; produces CAM-V01, CAM-V05; sensitive issues reach TRS through INT-35; notices through INT-40 |
| Screens / Data / API | CAM-S04, CAM-S05, CAM-S06, CAM-S07, CAM-S08, CAM-S15 / CAM-E02, CAM-E03, CAM-E11 / CAM-P05, CAM-P06, CAM-P07, CAM-P08, CAM-P09, CAM-P10, CAM-P11, CAM-P12, CAM-P13, CAM-P14, CAM-P15, CAM-P19 |

| ID | The system must |
| --- | --- |
| CAM-F02.R1 | create exactly one placement for each accepted internship offer, even when the event arrives twice |
| CAM-F02.R2 | keep every agreement version with the confirming person and time, and require all confirmations on the same version |
| CAM-F02.R3 | keep a placement out of `active` until all confirmations and a named supervisor exist |
| CAM-F02.R4 | accept one log for each placement and calendar week, editable until acknowledged |
| CAM-F02.R5 | show a log older than 7 days (config) without review as "Not reviewed" and remind the supervisor at most twice |
| CAM-F02.R6 | send issue kinds harassment, discrimination and safety to TRS within 1 minute and show the reporter emergency guidance and a reference number |
| CAM-F02.R7 | hide a sensitive issue from the host in every list, export, notification and audit view available to the host |
| CAM-F02.R8 | escalate an ordinary issue to the institution, or to support when there is none, after 5 working days (config) without an answer |
| CAM-F02.R9 | end a placement early only with a last day, a reason category and a named person, and publish CAM-V05 |
| CAM-F02.R10 | limit a self-arranged supervisor's link to that one placement and expire it 30 days after the end date |
| CAM-F02.R11 | send no mail to a supervisor address that has answered "not the right person" or "do not contact me again" (CRD-B09), say who named the supervisor, why and how long the address is kept, and tell the intern only "This contact can't be used" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F02.A1 | Given an accepted internship offer, when both sides confirm version 1 and the start date arrives, then the placement is `active` and CAM-V01 is published once | CAM-F02.T1 | integration |
| CAM-F02.A2 | Given the same offer event is delivered twice, when both are handled, then one placement exists | CAM-F02.T2 | integration |
| CAM-F02.A3 | Given the intern confirmed version 1 and the host confirmed version 2, when the start date arrives, then the placement does not start and both are told | CAM-F02.T3 | unit |
| CAM-F02.A4 | Given an open harassment report, when the host's admin lists issues, exports the placement or reads notifications, then nothing shows that the report exists | CAM-F02.T4 | security |
| CAM-F02.A5 | Given a faculty guide of another unit, when they open the placement, then "not found" is returned | CAM-F02.T5 | security |
| CAM-F02.A6 | Given an active placement, when the host ends it early, then the intern sees reason and last day and can ask the host to confirm the dates | CAM-F02.T6 | E2E |
| CAM-F02.A7 | Given a log form at 400% zoom with keyboard only, when the intern submits, then every step works and the result is announced | CAM-F02.T7 | accessibility |
| CAM-F02.A8 | Given a supervisor address that chose "do not contact me again", when an intern names it for a self-arranged internship, then no mail is sent and the intern sees only "This contact can't be used" | CAM-F02.T8 | security |

### CAM-F03 Internship completion and evaluation

| Aspect | Specification |
| --- | --- |
| Objective | Turn a finished internship into a fair two-way evaluation, a record that others can check, and skill evidence |
| Users | Interns, supervisors, `faculty`; future employers as readers of the record |
| User story | **CAM-F03.U1** As an intern, I want a record of what I did that employers can check, so that my work counts later.<br>**CAM-F03.U2** As a supervisor, I want to confirm the skills I saw and nothing else.<br>**CAM-F03.U3** As an institution, I want interns' experience by employer, so that I can advise next year's students |
| Preconditions | The placement is `completing` |
| Trigger | The end date passes, or the host marks the internship finished |
| Main flow | 1. Both sides get an evaluation form.<br>2. The supervisor confirms dates, hours and goals, marks skills seen, and writes feedback.<br>3. The intern evaluates learning, mentoring, workload, stipend on time and whether they would recommend it.<br>4. When both are in, or after 14 days, both are revealed.<br>5. When the facts are confirmed the placement is `completed` and CAM-V02 is published; CRD issues the record and SKL receives evidence.<br>6. The intern may add the draft experience entry to the profile |
| Alternative flows | **Supervisor has left:** another host member with `campus.placement.evaluate` takes over.<br>**Host silent for 14 days:** the institution confirms from the logs; the record names the institution as confirming party.<br>**No host answer and no institution:** the record is E1 "Reported by the intern, supported by logs".<br>**Error of fact:** the intern asks for a correction through CRD-F06.<br>**Conversion:** the host may open a job offer in REC; the evaluation does not depend on the answer.<br>**Ended early:** both may still evaluate; no completion record is issued |
| Result | Placement `completed`; credential; evidence; evaluations visible to the parties |
| Rules | CAM-B09, CAM-B10, CAM-B11, CAM-B26 |
| Input | Fields of CAM-S09 |
| Output | Completion record, revealed evaluations, employer summary for groups of at least 10 |
| Permissions | Each party writes only their own evaluation; the host evaluates with `campus.placement.evaluate` and confirms the facts with `campus.placement.complete`. The institution reads evaluations of its own students after reveal |
| Validation | Ratings 1 to 5 with "Not applicable"; supervisor feedback 50 to 3,000 characters; at most 10 skills, each linked to a goal or task |
| Errors | Evaluation after reveal is refused: "The evaluation period has ended" |
| Edge cases | Supervisor is the subject of a trust case: another host member evaluates and the record does not mention the case. A skill outside the taxonomy waits as a proposal and gives no evidence until mapped. The host organization closes later: the record stays valid with the note "Issuer closed" |
| Depends on | CAM-F02, CRD-F02, SKL-F03 |
| Integrations | INT-26, INT-12; produces CAM-V02 |
| Screens / Data / API | CAM-S02, CAM-S04, CAM-S09 / CAM-E02, CAM-E04 / CAM-P16, CAM-P17, CAM-P18 |

| ID | The system must |
| --- | --- |
| CAM-F03.R1 | hide the content and score of each evaluation from the other party until reveal |
| CAM-F03.R2 | reveal both in one transaction when the second arrives or 14 days (config) after the end date, whichever is first, and discard unsent drafts |
| CAM-F03.R3 | issue one completion record for each completed placement with only the facts of CAM-B10 |
| CAM-F03.R4 | send evidence with the strength of CAM-B11 and the source placement ID |
| CAM-F03.R5 | let the institution confirm facts when the host has not answered for 14 days (config) |
| CAM-F03.R6 | publish an employer's internship summary only from at least 10 revealed intern evaluations, without quotations |
| CAM-F03.R7 | add the record to the profile only after the intern chooses to |
| CAM-F03.R8 | ask the supervisor to declare a family or money tie to the intern with every evaluation. With a tie, another mentor of the host confirms the skills; with none, role, dates and skills are recorded at E1 at most |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F03.A1 | Given only the supervisor has submitted, when the intern opens the page on day 5, then it says that an evaluation is waiting and shows no content | CAM-F03.T1 | E2E |
| CAM-F03.A2 | Given both submit in the same second, when processing ends, then one reveal happens and one record is issued | CAM-F03.T2 | integration |
| CAM-F03.A3 | Given a supervisor rating of 1, when completion is processed, then the record is issued and contains no rating | CAM-F03.T3 | integration |
| CAM-F03.A4 | Given an unverified host, when the placement completes, then the evidence is E1 | CAM-F03.T4 | unit |
| CAM-F03.A5 | Given 9 evaluations for an employer, when the summary is read, then figures are hidden with the reason | CAM-F03.T5 | API |
| CAM-F03.A6 | Given the intern's account is erased, when the institution reads the placement, then name and texts are gone and only the anonymous row remains | CAM-F03.T6 | integration |
| CAM-F03.A7 | Given a supervisor who declares a tie and a host with no other mentor, when the placement completes, then its evidence is E1 at most | CAM-F03.T7 | unit |

### CAM-F04 Apprenticeships

An apprenticeship is a training contract under law, not a long internship. The government portal is the authority. The platform prepares the data, tracks the life cycle and keeps references. It does not register contracts on anyone's behalf.

| Aspect | Specification |
| --- | --- |
| Objective | Let employers hire apprentices, prepare a complete contract and follow training to the final assessment |
| Users | Apprentices aged 18 or older; `people_admin`; supervisors |
| User story | **CAM-F04.U1** As an employer, I want the statutory fields checked before I submit to the portal, so that it is not returned.<br>**CAM-F04.U2** As an apprentice, I want to see my registration number, stipend and rights.<br>**CAM-F04.U3** As a supervisor, I want basic training and on-the-job hours in one place |
| Preconditions | Verified organization; an accepted offer on a post of work type "apprenticeship"; a rule set for the country exists |
| Trigger | The offer is accepted (REC-V04) |
| Main flow | 1. The system creates a contract in `draft` from offer and rule set.<br>2. The employer completes the statutory fields.<br>3. Both parties sign.<br>4. The employer submits on the government portal and records the date.<br>5. The employer records the registration number: `registered`.<br>6. On the start date the contract is `active`; logs and check-ins work as in CAM-F02.<br>7. At the end, assessment result and certificate reference are recorded |
| Alternative flows | **Portal returns it:** the reason is recorded and fields reopen; changed fields need both signatures again.<br>**Suspension:** with dates and reason.<br>**Termination:** by either side with a statutory reason and notice date |
| Result | A contract with signed versions, registration number, training record and result |
| Rules | CAM-B01, CAM-B06, CAM-B08, CAM-B12, CAM-B13 |
| Input | Fields of CAM-S10 |
| Output | Contract, checklist of missing items, printable copy, training summary |
| Permissions | `campus.apprenticeship.manage` for the employer, and `campus.agreement.sign` with step-up to sign; the apprentice reads and signs their own |
| Validation | Stipend at least the minimum in the rule set for that category and year; months in range; registration number matches the rule set's pattern and is unique per country |
| Errors | "This stipend is below the minimum of the rule set dated 2026-04-01" with the amount. Activation without a number: "Add the registration number first" |
| Edge cases | The rule set changes during a contract: the contract keeps the set it was signed under and shows a notice. The apprentice moves employer: the first contract ends as `terminated` with reason "Transfer" and a new one refers to it. A wrong number is corrected with a second person's approval |
| Depends on | CAM-F02, REC-F07 |
| Integrations | Consumes REC-V04; produces CAM-V01, CAM-V02 and CAM-V05 through the linked placement; INT-26 |
| Screens / Data / API | CAM-S06, CAM-S08, CAM-S10 / CAM-E05, CAM-E02 / CAM-P20, CAM-P21, CAM-P22, CAM-P23 |

| ID | The system must |
| --- | --- |
| CAM-F04.R1 | keep statutory fields, categories, minimum stipends and durations in a dated rule set for each country |
| CAM-F04.R2 | block `active` until a registration number and both signatures on the same version exist |
| CAM-F04.R3 | offer no field or file type for a national identity number, and refuse typed text that matches its pattern |
| CAM-F04.R4 | record each change of state with person, date and reason |
| CAM-F04.R5 | state on every contract page that registration takes place on the government portal and that the platform does not confirm legal validity |
| CAM-F04.R6 | refuse an apprentice who is younger than 18 on the start date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F04.A1 | Given a signed and registered contract, when the start date arrives, then it becomes `active` with a linked placement | CAM-F04.T1 | integration |
| CAM-F04.A2 | Given a stipend below the rule set's minimum, when the employer sends it for signature, then it is refused with the minimum shown | CAM-F04.T2 | API |
| CAM-F04.A3 | Given a signed contract is changed after a portal return, when the employer submits again, then both signatures are asked for first | CAM-F04.T3 | E2E |
| CAM-F04.A4 | Given a registration number already used, when it is entered on a second contract, then 409 `duplicate` is returned | CAM-F04.T4 | API |
| CAM-F04.A5 | Given text that looks like a national identity number, when it is entered in notes, then saving is refused with an explanation | CAM-F04.T5 | security |

### CAM-F05 Campus placement drives

With a verified employer, a drive wraps the employer's own posting and pipeline, so employer and institution never keep two lists. With an employer that is not on the platform, the institution runs the same drive itself and records results.

| Aspect | Specification |
| --- | --- |
| Objective | Run fair, visible drives with clear eligibility, orderly rounds and offer rules known in advance |
| Users | `placement_officer`, `institution_admin`, `recruiter`, students |
| User story | **CAM-F05.U1** As a placement officer, I want eligibility computed from our records, so that I stop filtering spreadsheets.<br>**CAM-F05.U2** As a recruiter, I want campus applicants in my normal pipeline.<br>**CAM-F05.U3** As a student, I want to know which rule stops me and how to challenge it.<br>**CAM-F05.U4** As a placement officer, I want offer rules applied the same way to everyone |
| Preconditions | A verified institution with programmes, batches and student records (ORG-F07); a published placement policy |
| Trigger | The officer chooses "New drive", or an employer accepts a campus invitation |
| Main flow | 1. The officer picks the employer and links its posting, or enters role terms.<br>2. The officer sets eligibility, deadline, rounds, places and the employer's category.<br>3. The preview counts students who are eligible, not eligible by rule, and cannot be checked.<br>4. Publishing notifies eligible students (CAM-V03).<br>5. Students register; each registration creates a JOB application with a snapshot.<br>6. The officer schedules rounds and allocates slots; students confirm.<br>7. Attendance is taken; the employer records results in REC and releases each round.<br>8. Offers are sent through REC; the policy check runs before acceptance.<br>9. The student accepts; the other campus registrations that the policy ends are listed and withdrawn on the same confirmation |
| Alternative flows | **Unregistered employer:** the officer enters role terms; students agree to share a named set of data with that employer; the officer exports the list and records results with the name of the employer's contact.<br>**Exception:** the officer admits a student by hand with a reason.<br>**Extra round or later deadline:** participants are told.<br>**Clash:** two slots within 60 minutes (config) for one student are refused.<br>**No-show:** marked absent; the penalty applies after 48 hours (config) in which the student can explain.<br>**Appeal:** against eligibility, penalty, removal or a policy result |
| Result | Participations with final states; outcomes for the season (CAM-V04) |
| Rules | CAM-B01, CAM-B14, CAM-B15, CAM-B16, CAM-B17, CAM-B18, CAM-B19, CAM-B20, CAM-B21, CAM-B27, CAM-B30, CAM-B32, CAM-B33 |
| Input | Drive, round and policy forms (CAM-S12, CAM-S13, CAM-S14); student records |
| Output | Eligibility result with one line per rule; schedule; participant list; policy result with the rule text |
| Permissions | Set-up: `campus.drive.manage`; opening: `campus.drive.publish`; exceptions: `campus.eligibility.override`; rounds, slots, attendance and removal: `campus.participation.manage`; policy: `campus.policy.manage`; appeals: `campus.appeal.decide`, not the first decider. Employer: `campus.drive.participate` and REC permissions on its posting. Student: `campus.drive.join` |
| Validation | At least one role, programme and batch; deadline at least 48 hours after publishing (config); marks with their scale; rounds in time order; policy rules without contradiction |
| Errors | "You can't register: this drive needs 60% and your record shows 58.4%. Ask for a record check" |
| Edge cases | A record changes before the deadline: the new value applies. It changes later: the registration stays and the officer decides. Offer withdrawn by the employer: the student is free again, limits caused by it end, and closed registrations reopen where the drive still accepts, with their linked applications (CAM-F05.R12). Two offers at once: both stay open until the student decides; of two acceptances within a moment the first by time stands and the second is refused with the policy as reason. Posting closed by TRS: registration stops |
| Depends on | ORG-F07, REC-F02, JOB-F05 |
| Integrations | INT-24, INT-25; consumes JOB-V02, JOB-V03, JOB-V04, REC-V01, REC-V03, REC-V04, REC-V05, ORG-V05; produces CAM-V03, CAM-V04 |
| Screens / Data / API | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 / CAM-E06, CAM-E07, CAM-E08, CAM-E10, CAM-E12, CAM-E13 / CAM-P24, CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P41, CAM-P42, CAM-P43, CAM-P48, CAM-P49, CAM-P74 |

**Policy engine.** A policy is a list of typed rules, evaluated in the order below. The first rule that blocks gives the answer. Every rule has a plain sentence that students read.

| Order | Rule type | Settings | Result when it applies |
| --- | --- | --- | --- |
| 1 | `season_membership` | None | Only a student who chose to take part can register |
| 2 | `attendance_penalty` | Misses that count (1 to 5), drives excluded (1 to 3) | Blocks registration for the counted drives |
| 3 | `offer_limit` | Accepted campus offers allowed (1 to 3) | At the limit, blocks registration and acceptance unless rule 4 or 5 allows it |
| 4 | `dream_offer` | Drive marked "dream", or fixed pay at least a chosen multiple (1.10 to 3.00) of the accepted offer; tries allowed (1 to 3) | Allows although the limit is reached |
| 5 | `category_step` | Ordered employer categories; an accepted offer in one allows only listed higher ones | Allows although the limit is reached |
| 6 | `internship_conversion` | Whether a job offer after an internship counts as an accepted campus offer | Adds to the count of rule 3 or not |
| 7 | `decision_time` | Days to answer (3 to 14) | Sets the earliest expiry an employer may choose for a drive offer |

Rules 4 and 5 can only widen what rule 3 forbids. If both are present, either one is enough. When a student accepts a second offer under rule 4 or 5, the page says that the first employer must be told, and the student does that in REC. No rule can cancel an offer, force an acceptance or act outside campus drives.

| ID | The system must |
| --- | --- |
| CAM-F05.R1 | compute eligibility from the student record when the drive is opened and again at registration, and answer eligible, not eligible with each failed rule, or cannot be checked with each missing fact |
| CAM-F05.R2 | refuse eligibility settings that name or stand in for a protected characteristic, and refuse free-text criteria |
| CAM-F05.R3 | create exactly one participation for each student and drive, and one linked application when the employer is registered |
| CAM-F05.R4 | store the policy version on each participation and evaluate it by CAM-B17 |
| CAM-F05.R5 | return the same policy result for the same facts and version, with the rule, its sentence and the facts used |
| CAM-F05.R6 | allocate slots by the published method without exceeding capacity or creating a clash, and let a student change once to another free slot until 12 hours (config) before the start |
| CAM-F05.R7 | show the student which registrations an acceptance will end and act only after the student confirms |
| CAM-F05.R8 | let an officer export participant data for an unregistered employer only for students with a recorded agreement for that drive, and record the export in the audit log |
| CAM-F05.R9 | accept an appeal within 7 days (config) of a decision and block the first decider from deciding it |
| CAM-F05.R10 | show round results of a registered employer from REC only, after the employer releases them; officers cannot change them |
| CAM-F05.R11 | when an employer withdraws an accepted offer before the start, free the student and reopen each registration that this acceptance closed, while the drive still accepts; list the others with the reason |
| CAM-F05.R12 | when a participation is restored after a withdrawn offer or an upheld appeal, reopen its linked application with the same content and tell the employer that the platform or the institution reopened it; a student with another active application for the post is not given a second one |
| CAM-F05.R13 | On drive cancellation set every participation to cancelled, release slots and rooms, restore eligibility and limits that the drive used, and send one notice (GAP-492) |
| CAM-F05.R14 | Give a student 48 hours (config) after a no-show to explain with files, and apply a penalty only after a named officer decides (GAP-497) |
| CAM-F05.R15 | Let an employer invited by the officer answer the invitation and give a contact in CAM-F05 at R3, without the R4 employer workspace (GAP-509) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F05.A1 | Given a drive with a 60% rule, when students with 60%, 59.9% and no marks check, then they see eligible, not eligible with the figure, and cannot be checked | CAM-F05.T1 | unit |
| CAM-F05.A2 | Given a policy with limit 1 and a dream rule of 1.50 times, when a student with an accepted INR 600,000 offer checks an INR 900,000 drive, then registration is allowed; at INR 899,999 it is blocked with the rule sentence | CAM-F05.T2 | unit |
| CAM-F05.A3 | Given a student presses "Register" twice, when both requests arrive, then one participation and one application exist | CAM-F05.T3 | integration |
| CAM-F05.A4 | Given 40 places and 60 students taking slots at once, when allocation ends, then no slot holds more than its capacity and 20 students are on the waiting list | CAM-F05.T4 | integration |
| CAM-F05.A5 | Given a stricter policy version is published, when a student who registered earlier is checked, then the earlier version applies | CAM-F05.T5 | unit |
| CAM-F05.A6 | Given an unregistered employer, when the officer exports the list, then a student who did not agree is missing from it and the export is audited | CAM-F05.T6 | security |
| CAM-F05.A7 | Given an officer applied a penalty, when the same officer sends a decision on the appeal, then 403 is returned | CAM-F05.T7 | security |
| CAM-F05.A8 | Given two registrations ended by an acceptance, when the employer ends that offer and one drive is still open, then that registration is active again and the other is listed as closed | CAM-F05.T8 | integration |
| CAM-F05.A9 | Given a student whose participation is restored in an employer pipeline / When the employer opens the drive / Then the student is listed once, with who reopened the application | CAM-F05.T9 | integration |
| CAM-F05.A10 | Given a drive with allocated slots, when it is cancelled, then slots are free, limits are restored and each student has one notice | CAM-F05.T10 | integration |
| CAM-F05.A11 | Given a recorded no-show, when the student explains within 48 hours, then no penalty applies before the officer decides | CAM-F05.T11 | E2E |
| CAM-F05.A12 | Given a registered employer invited in R3, when it accepts, then the drive can use its posting and contact | CAM-F05.T12 | E2E |

### CAM-F06 Student placement workspace

| Aspect | Specification |
| --- | --- |
| Objective | Show a student in one place what they can join, what is due, what each result means and what the rules are |
| Users | Students of an institution that uses CAM-F05 |
| User story | **CAM-F06.U1** As a student, I want today's deadlines, slots and results first.<br>**CAM-F06.U2** As a student, I want to choose to take part or opt out, and change my mind.<br>**CAM-F06.U3** As a student, I want to correct a wrong record before it costs me a drive |
| Preconditions | The student's account is linked to an active student record |
| Trigger | The student opens "Campus", or a drive notice |
| Main flow | 1. At season start the student reads the policy and chooses "Take part" or "Opt out" with a reason.<br>2. The student checks academic facts and their résumé.<br>3. The home lists what is due, then open drives by deadline with the eligibility result.<br>4. The student registers, confirms slots and sees results.<br>5. For an offer, the page shows pay, answer date and the policy effect, then leads to the offer in REC |
| Alternative flows | **Record wrong:** the student asks for a record check with a file; the institution corrects ORG data or answers with a reason.<br>**Offer from outside:** the student may add it with employer, role, fixed yearly pay and date; it is `student_confirmed`.<br>**Institution recorded an offer:** the student confirms or rejects it.<br>**Opt back in:** possible until the report cut-off date |
| Result | A current choice, registrations, confirmed slots and recorded outcomes |
| Rules | CAM-B15, CAM-B16, CAM-B17, CAM-B18, CAM-B19, CAM-B22, CAM-B30 |
| Input | Fields of CAM-S17; appeal text and files |
| Output | Due list, drives, calendar entries, policy text, history |
| Permissions | `campus.drive.join`, own data only. The officer sees registrations and outcomes, not outside applications |
| Validation | Opt-out reason from a list; outside offer pay above 0; appeal text 30 to 2,000 characters; at most 5 files |
| Errors | Registration after the deadline: "Registration closed on 2026-12-20 at 18:00 IST" with the officer's contact |
| Edge cases | A student in two programmes chooses the record for each season. A student who leaves the institution keeps read access to their history for 12 months (config) and can export it. No connection: the due list and slots of the last visit stay readable |
| Depends on | CAM-F05, PRO-F04, PLT-F11 |
| Integrations | INT-24, INT-25, INT-40; consumes REC-V01, REC-V03, REC-V05 |
| Screens / Data / API | CAM-S15, CAM-S16, CAM-S17, CAM-S18 / CAM-E08, CAM-E10, CAM-E12, CAM-E13 / CAM-P30, CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P45, CAM-P46, CAM-P47, CAM-P51 |

| ID | The system must |
| --- | --- |
| CAM-F06.R1 | order the due list by time left and show each time in the student's time zone |
| CAM-F06.R2 | record the choice of the student with time and reason, keep its history, and refuse a change made by anyone else |
| CAM-F06.R3 | show for every drive the eligibility result, each rule with the recorded value, and a link to ask for a record check |
| CAM-F06.R4 | show round results within 1 minute of their release, in plain words such as "Not selected after the technical round" |
| CAM-F06.R5 | show the policy effect of accepting an offer before the student accepts it |
| CAM-F06.R6 | never show the institution that a student applied to a job outside a drive, unless the student adds that result |
| CAM-F06.R7 | remind the student 24 hours and 2 hours (config) before a deadline or slot, within their notification settings |
| CAM-F06.R8 | Let a student withdraw from a drive after seeing the consequence and the penalty rule, and register again until the deadline (GAP-496) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F06.A1 | Given an open season, when the student opts out with "Higher study", then the choice is stored and drive notices stop | CAM-F06.T1 | E2E |
| CAM-F06.A2 | Given an officer's session, when it sends a choice for a student, then it is refused and the choice is unchanged | CAM-F06.T2 | security |
| CAM-F06.A3 | Given an outside application, when the officer views the student, then nothing refers to it | CAM-F06.T3 | security |
| CAM-F06.A4 | Given a missing mark, when the student asks for a record check and the record is corrected before the deadline, then the drive shows eligible without a new request | CAM-F06.T4 | integration |
| CAM-F06.A5 | Given an offer, when the student opens it, then the answer date and the registrations that would end are shown before the accept action | CAM-F06.T5 | UI |
| CAM-F06.A6 | Given an open drive with a registration, when the student withdraws before the deadline, then they can register again | CAM-F06.T6 | E2E |

### CAM-F07 Employer and campus relations

| Aspect | Specification |
| --- | --- |
| Objective | Keep an institution's contacts, visits, agreements and history with each employer in one shared place |
| Users | `placement_officer`; `recruiter` at registered employers |
| User story | **CAM-F07.U1** As a placement officer, I want to see what we agreed and who we spoke to last year.<br>**CAM-F07.U2** As a recruiter, I want campus invitations and visit dates in one list |
| Preconditions | Verified institution |
| Trigger | The officer adds an employer, or an employer asks for a campus visit |
| Main flow | 1. The officer adds an employer from the directory or by name.<br>2. An invitation goes to a registered employer.<br>3. The employer accepts and names a contact.<br>4. Both plan visits in a shared calendar.<br>5. Agreements are stored with start, end and owner.<br>6. Drives and outcomes appear in the history |
| Alternative flows | **Employer first:** a recruiter asks an institution that accepts requests; the officer accepts or declines.<br>**Unregistered employer:** the record is kept by the institution, with an invitation to register.<br>**End:** either side ends the relationship; running drives continue |
| Result | An `active` relationship with visits, agreements and drives |
| Rules | CAM-B01, CAM-B21, CAM-B26 |
| Input | Fields of CAM-S20 |
| Output | Directory, calendar, agreement list with expiry, history |
| Permissions | `campus.relationship.manage` on each side. Internal notes stay with the side that wrote them |
| Validation | One relationship per institution and employer; agreement file at most 20 MB; end after start |
| Errors | Duplicate employer: "This employer is already in your list" with a link |
| Edge cases | An unregistered employer registers later: the officer links the record, and the employer sees nothing written before. Two visits on one day are allowed with a warning. The contact person leaves: the record asks for another |
| Depends on | CAM-F05, ORG-F06 |
| Integrations | INT-40, INT-50; consumes ORG-V01, ORG-V02 |
| Screens / Data / API | CAM-S19, CAM-S20, CAM-S27 / CAM-E09 / CAM-P52, CAM-P53, CAM-P54, CAM-P55, CAM-P56 |

| ID | The system must |
| --- | --- |
| CAM-F07.R1 | keep one relationship record for each institution and employer pair |
| CAM-F07.R2 | show visits to both sides and offer them as calendar entries |
| CAM-F07.R3 | warn the owner 60 days and 14 days (config) before an agreement ends |
| CAM-F07.R4 | keep internal notes invisible to the other organization |
| CAM-F07.R5 | show an employer only student counts for drives it took part in, with the privacy floor |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F07.A1 | Given an invited employer, when its recruiter accepts and names a contact, then both sides show the relationship as active | CAM-F07.T1 | E2E |
| CAM-F07.A2 | Given an existing relationship, when the officer adds the same employer, then 409 is returned with the existing record | CAM-F07.T2 | API |
| CAM-F07.A3 | Given an internal note by the institution, when the employer reads the relationship, then the note is not in the response | CAM-F07.T3 | security |
| CAM-F07.A4 | Given an agreement that ends in 14 days, when the daily job runs twice, then one reminder is sent | CAM-F07.T4 | integration |

### CAM-F08 Placement reporting

Published placement rates are easy to inflate: by calling weak students "not eligible", by counting offers instead of people, or by quoting the best pay. This feature fixes the definitions and leaves the institution no switch to change them.

| Term | Exact definition |
| --- | --- |
| Cohort | Every student record of the chosen programmes and batches with status active, on leave or graduated on the cut-off date. A student who left before that date is not in it, and the number who left during the season is shown beside it. The list is frozen when the report is made |
| Opted out | Students in the cohort whose own recorded choice on the cut-off date is "opted out", split by reason |
| Seeking | Cohort minus opted out. Students who never chose are counted here |
| Eligible for at least one drive | Seeking students who met every rule of one or more published drives. Shown as information and never used as a denominator |
| Placed | Seeking students with at least one accepted job offer that stands on the cut-off date, confirmed by a platform offer or by the student. A student is counted once. Internships, apprenticeships and declined, lapsed or withdrawn offers do not count |
| Recorded by the institution | Seeking students with an offer that only the institution entered. Shown on its own line, outside "placed" |
| Unknown | Seeking students who are neither placed nor recorded by the institution, and who did not answer the outcome question in the last 60 days before the cut-off |
| Not placed | Seeking minus placed, minus recorded by the institution, minus unknown |
| Placement rate | Placed divided by seeking. "Placed divided by the whole cohort" is always beside it |
| Median pay | Median of fixed yearly pay, without variable pay, bonus, shares or benefits, over placed students with known pay. One figure per student: the accepted offer that stands. Offers in other currencies are converted at the reference rate of the acceptance date. The number of students behind it is always shown |
| Pay range | The 25th and 75th percentile. The single highest offer is never shown, because it identifies a person and misleads readers |

| Aspect | Specification |
| --- | --- |
| Objective | Produce outcome reports that students, parents, employers and regulators can rely on |
| Users | `placement_officer`, `institution_admin`, `analyst`; the public as readers |
| User story | **CAM-F08.U1** As an institution leader, I want results by programme, so that I can improve them.<br>**CAM-F08.U2** As an applicant's parent, I want to see how the rate is calculated.<br>**CAM-F08.U3** As a student, I want my outcome to be counted correctly |
| Preconditions | A season with outcomes; a cut-off date that has passed |
| Trigger | The officer chooses "Create report" |
| Main flow | 1. The officer chooses season, programmes and cut-off.<br>2. The system freezes the cohort and calculates.<br>3. The officer reviews warnings, such as many unknown outcomes.<br>4. A second person with the publish permission publishes.<br>5. The public page shows figures, counts and definitions |
| Alternative flows | **Correction:** outcomes change after publishing; a new version is made with a reason; both stay readable.<br>**Internal only:** a frozen report may stay unpublished |
| Result | A frozen, versioned report |
| Rules | CAM-B22, CAM-B23, CAM-B24, CAM-B25, CAM-B26 |
| Input | Season, programmes, cut-off, optional commentary of 1,000 characters |
| Output | Figures, pay percentiles, results by programme, definitions, version history, CSV of group figures |
| Permissions | Create: `campus.report.create`. Publish: `campus.report.publish`, not the creator. Read group figures: `campus.report.read`. Named export for a legal duty: `campus.report.export` with step-up and reason |
| Validation | Cut-off not in the future; every programme of a batch that had drives must be included in a public report or named as left out |
| Errors | "Fewer than 10 students have known pay, so median pay is hidden" |
| Edge cases | More than 20% unknown (config): the public page shows a warning beside the rate. A student erased after freezing: counts stay, the link to the person goes. Commentary with a percentage that is not in the report is refused |
| Depends on | CAM-F05, PLT-F09 |
| Integrations | Inputs are outcomes built from REC-V04 and ORG-V05; CAM-V04 feeds ORG and CAR; INT-24 |
| Screens / Data / API | CAM-S11, CAM-S21 / CAM-E13, CAM-E14 / CAM-P50, CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75 |

| ID | The system must |
| --- | --- |
| CAM-F08.R1 | calculate every figure only by the definitions above and show the definition version on the report |
| CAM-F08.R2 | show placed over seeking and placed over cohort together, with all counts, in every view and export |
| CAM-F08.R3 | keep offers entered only by the institution out of "placed" until the student confirms |
| CAM-F08.R4 | hide figures below the privacy floor and any figure from which they could be calculated |
| CAM-F08.R5 | freeze cohort and inputs on creation and allow change only as a new version with a reason |
| CAM-F08.R6 | name any programme left out of a public report on its first screen |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F08.A1 | Given 120 in the cohort, 20 opted out, 60 with confirmed offers and 10 recorded by the institution only, when the report is made, then it shows 60 of 100 (60.0%), 60 of 120 (50.0%) and 10 on a separate line | CAM-F08.T1 | unit |
| CAM-F08.A2 | Given a student who accepted one offer, declined it and accepted another, when counted, then the student counts once with the pay of the standing offer | CAM-F08.T2 | unit |
| CAM-F08.A3 | Given a programme with 12 placed and another with 4, when results by programme are shown, then the second is hidden and no difference reveals it | CAM-F08.T3 | security |
| CAM-F08.A4 | Given the creator of a report, when they try to publish it, then it is refused | CAM-F08.T4 | API |
| CAM-F08.A5 | Given a published version 1, when a correction is published, then both versions open and version 1 links to the reason | CAM-F08.T5 | E2E |

### CAM-F09 Graduate and trainee programmes

| Aspect | Specification |
| --- | --- |
| Objective | Let employers run a yearly intake whose members rotate through teams with a plan and a named supervisor each time |
| Users | `people_admin`, `recruiter`, rotation supervisors, trainees |
| User story | **CAM-F09.U1** As a programme owner, I want rotations planned for the whole intake.<br>**CAM-F09.U2** As a trainee, I want to know my next team, supervisor and goals |
| Preconditions | Verified organization; pipeline configuration (REC-F11) |
| Trigger | The owner chooses "New trainee programme" |
| Main flow | 1. The owner sets name, intake size, length, rotation pattern and goals.<br>2. One or more JOB postings recruit for it.<br>3. Each accepted hire becomes a placement of kind trainee in the programme.<br>4. The owner assigns rotations and names a supervisor for each.<br>5. Trainees log their work and are reviewed at the end of each rotation.<br>6. The programme closes with a completion record for each trainee who finished |
| Alternative flows | **Swap:** a trainee asks the owner for another rotation in the thread; the owner decides with a reason.<br>**Leave of absence:** the placement pauses and later rotations move.<br>**Early permanent role:** through ORG-F10; the placement is marked finished by agreement |
| Result | A closed programme with rotation history and records |
| Rules | CAM-B07, CAM-B09, CAM-B10, CAM-B31 |
| Input | Fields of CAM-S22 |
| Output | Rotation plan, trainee timeline, open gaps |
| Permissions | `campus.programme.manage`; supervisors see their current and next trainees; trainees see their own plan |
| Validation | Length 6 to 36 months (config); 1 to 8 rotations of at least 4 weeks; rotations of one trainee do not overlap |
| Errors | "This rotation overlaps the one that ends on 2027-06-30" |
| Edge cases | A unit closes: its future rotations are marked "Needs a new team". More trainees than places in a unit: a warning, and the owner decides |
| Depends on | CAM-F01, CAM-F02, REC-F11 |
| Integrations | Consumes REC-V04; produces CAM-V01, CAM-V02; INT-19, INT-26 |
| Screens / Data / API | CAM-S04, CAM-S06, CAM-S09, CAM-S22, CAM-S23, CAM-S27 / CAM-E15, CAM-E02 / CAM-P61, CAM-P62, CAM-P63, CAM-P64 |

| ID | The system must |
| --- | --- |
| CAM-F09.R1 | refuse overlapping rotations for one trainee, and warn the owner when a rotation has no named supervisor 14 days (config) before its start |
| CAM-F09.R2 | give trainee and supervisor the plan at least 14 days (config) before a rotation, and record later changes with a reason |
| CAM-F09.R3 | ask for a two-way evaluation at the end of each rotation under CAM-B09 |
| CAM-F09.R4 | list trainees without a current supervisor at the top of the owner's page |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F09.A1 | Given a programme with three rotations, when a hire is accepted, then a trainee placement with that pattern is created | CAM-F09.T1 | integration |
| CAM-F09.A2 | Given an existing rotation, when an overlapping one is saved, then it is refused with the conflicting dates | CAM-F09.T2 | unit |
| CAM-F09.A3 | Given a supervisor whose membership ends, when the owner opens the programme, then the trainee appears under "No supervisor" | CAM-F09.T3 | integration |

### CAM-F10 School explorer

| Aspect | Specification |
| --- | --- |
| Objective | Help people aged 13 to 17 find out what kinds of work exist and what leads there, with no route for employers to reach them |
| Users | School students with guardian consent; guardians; `faculty` of schools; `staff_content_reviewer` |
| User story | **CAM-F10.U1** As a school student, I want to try short tasks from real kinds of work.<br>**CAM-F10.U2** As a guardian, I want to know what my child can do here and what is off.<br>**CAM-F10.U3** As a teacher, I want to set an activity and see who finished it |
| Preconditions | The student has an active guardian link (IDN-F09) |
| Trigger | The student opens "Explore"; a teacher assigns an activity |
| Main flow | 1. The student picks subjects or interests by hand.<br>2. The page lists kinds of work that match the picks, in alphabetical order.<br>3. The student opens one: a day at work, typical skills, school subjects, routes in, common myths.<br>4. The student tries a 10 to 40 minute activity.<br>5. The student saves kinds of work and writes private reflections.<br>6. A saved kind of work can become an exploratory goal in CAR |
| Alternative flows | **Class activity:** the teacher assigns; the student sees who assigned it and what the teacher will see.<br>**Turns 18:** the saved items stay private in the adult account; nothing is published.<br>**Consent withdrawn:** access stops and data follows IDN-F09 |
| Result | Saved items, finished activities and private notes |
| Rules | CAM-B26, CAM-B28, CAM-B29 |
| Input | Chosen interests, saved items, reflections |
| Output | Kinds of work, activities, a personal list, class completion |
| Permissions | Student: `campus.explorer.use`, own data. Guardian: activity titles and dates. Teacher: completion of assigned activities for own class (`campus.explorer.assign`). Staff: `campus.explorer.manage`, `campus.explorer.publish`. Employers and recruiters: none |
| Validation | Reflection at most 2,000 characters with a reminder not to write contact details; activities rated for the age range |
| Errors | No guardian link: "A parent or guardian needs to agree first" with the next step |
| Edge cases | A visitor from a search engine sees a kind of work without an account and without tracking. A sponsored activity is not allowed. Reflections are not scanned; the page always shows help contacts for the country |
| Depends on | IDN-F09, CAR-F01, ORG-F07 |
| Integrations | CAR interface for goals; consumes IDN-V03, IDN-V04, IDN-V05; INT-43 |
| Screens / Data / API | CAM-S24, CAM-S25, CAM-S26, CAM-S28 / CAM-E16, CAM-E17 / CAM-P65, CAM-P66, CAM-P67, CAM-P68, CAM-P69, CAM-P70, CAM-P71, CAM-P72, CAM-P73 |

| ID | The system must |
| --- | --- |
| CAM-F10.R1 | exclude explorer users and their data from people search, recruiter tools, recommendations and behavioural analytics |
| CAM-F10.R2 | show no employer name, logo, link, post or message route anywhere in the explorer |
| CAM-F10.R3 | choose kinds of work only by what the student picked, never by past behaviour |
| CAM-F10.R4 | show the guardian and the teacher only the data listed under Permissions, and tell the student so |
| CAM-F10.R5 | publish an activity only after review by a staff content reviewer who did not write it |
| CAM-F10.R6 | stop access within 5 minutes after guardian consent is withdrawn |
| CAM-F10.R7 | Let the student create a one-page printable summary of chosen items on the device, with no public link (GAP-510) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F10.A1 | Given a 15-year-old with guardian consent, when they finish an activity, then it appears in their list and the guardian sees its title and date only | CAM-F10.T1 | E2E |
| CAM-F10.A2 | Given a recruiter with every recruitment permission, when they search for that student or call an explorer route, then nothing is found | CAM-F10.T2 | security |
| CAM-F10.A3 | Given a teacher who assigned an activity, when they read the class list, then completion is shown and reflections are not in the response | CAM-F10.T3 | security |
| CAM-F10.A4 | Given consent is withdrawn, when 5 minutes have passed, then the session is refused and the guardian gets confirmation | CAM-F10.T4 | integration |
| CAM-F10.A5 | Given the explorer is used for 10 minutes, when analytics events are inspected, then none refers to the student | CAM-F10.T5 | security |
| CAM-F10.A6 | Given a student with saved items, when they print the summary, then only chosen items appear and no link is created | CAM-F10.T6 | E2E |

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
| FRL-B11 | Without an answer, the milestone is accepted automatically at the end of the period, but only when at least two reminders reached the client, one of them in the last 48 hours. If no reminder was delivered, the period is extended once by 3 days (config) and support is told | Silence counts only after fair notice |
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

### FRL-F01 Service profile and packages

| Aspect | Specification |
| --- | --- |
| Objective | Let a freelancer present services with clear scope, price, time and proof, so that a client can start without a long exchange |
| Users | Freelancers, consultants; clients as readers |
| User story | **FRL-F01.U1** As a freelancer, I want to describe a service in up to three packages, so that clients know what they get.<br>**FRL-F01.U2** As a client, I want to see proof and price before I write, so that I contact the right person |
| Preconditions | `freelancer` capability is active |
| Trigger | The freelancer chooses "New service" |
| Main flow | 1. The freelancer writes title, summary, category and skills.<br>2. They add 1 to 3 packages with deliverables, price, days and change rounds.<br>3. They attach portfolio projects and choose evidence to show.<br>4. They preview and publish.<br>5. A client filters services, opens one and chooses "Request this package".<br>6. A contract draft opens with the package as its first milestone |
| Alternative flows | **Price on request:** allowed for one package, with a starting price.<br>**Away:** pausing hides requests and keeps the page readable.<br>**Agency:** an organization publishes under its own name with `freelance.service.publish` |
| Result | A `published` service in search |
| Rules | FRL-B01, FRL-B07, FRL-B20, FRL-B21 |
| Input | Fields of FRL-S03 |
| Output | Service page with packages, evidence levels, completed contracts, reviews and usual reply time |
| Permissions | `freelance.service.publish`; read: public |
| Validation | Title 10 to 80 characters; 1 to 3 packages; price above 0; 1 to 180 days; at most 10 skills; no prices in the title |
| Errors | Publishing without a seller account: "Finish your payout details before clients can buy" |
| Edge cases | Evidence is revoked: it leaves the page at once and the owner is told. A package changes while a client drafts a contract: the draft keeps the old version and says so. More than 10 published services (config) is refused |
| Depends on | PRO-F06, PRJ-F02 |
| Integrations | INT-41; consumes SKL-V02, TRS-V01, PAY-V03; INT-43 |
| Screens / Data / API | FRL-S01, FRL-S02, FRL-S03, FRL-S17 / FRL-E01 / FRL-P01, FRL-P02, FRL-P03, FRL-P04, FRL-P05, FRL-P06, FRL-P07 |

| ID | The system must |
| --- | --- |
| FRL-F01.R1 | publish a service only for an account with a passed identity check and a usable seller account |
| FRL-F01.R2 | show for each package the freelancer's price, the platform fee on top and the total that the client pays with known tax |
| FRL-F01.R3 | show evidence with its level and source, and claims without evidence as "Claimed" |
| FRL-F01.R4 | order search results by relevance and stated filters, and label paid placement "Promoted" |
| FRL-F01.R5 | copy the chosen package version into the contract draft |
| FRL-F01.R6 | show usual reply time only from at least 10 requests in the last 90 days, otherwise "Not enough data yet" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F01.A1 | Given a checked freelancer with a valid draft, when they publish, then the service is found in search and shows packages with fees | FRL-F01.T1 | E2E |
| FRL-F01.A2 | Given no seller account, when publishing is tried, then it is refused with the missing step | FRL-F01.T2 | API |
| FRL-F01.A3 | Given a client drafting from version 2, when the freelancer publishes version 3, then the draft keeps version 2 | FRL-F01.T3 | integration |
| FRL-F01.A4 | Given another person's service, when a user changes it by ID, then 404 is returned | FRL-F01.T4 | security |
| FRL-F01.A5 | Given revoked evidence, when 5 minutes have passed, then the service page no longer shows it | FRL-F01.T5 | integration |

### FRL-F02 Project briefs

| Aspect | Specification |
| --- | --- |
| Objective | Help a client describe work well enough that freelancers can price it |
| Users | Clients: people and organizations; freelancers as readers |
| User story | **FRL-F02.U1** As a client, I want guidance on scope and acceptance, so that proposals can be compared.<br>**FRL-F02.U2** As a client, I want to invite chosen freelancers only.<br>**FRL-F02.U3** As a freelancer, I want to see budget, dates and client history before I spend time |
| Preconditions | Signed in as an adult, or acting for a verified organization |
| Trigger | The client chooses "New brief" |
| Main flow | 1. The client states the outcome, scope, what is out of scope, deliverables and acceptance criteria.<br>2. They set budget, dates, skills and what they will provide.<br>3. They choose public or invited only, and the closing date.<br>4. The system checks for unpaid work, payment outside the platform and contact details.<br>5. The brief is published.<br>6. Freelancers find it or receive an invitation |
| Alternative flows | **Help with writing:** an AI draft from the client's notes, labelled, edited by the client.<br>**Questions:** freelancers ask in the brief; answers are visible to every reader.<br>**Close without award:** the client gives a reason; every open proposal is told |
| Result | An `open` brief |
| Rules | FRL-B03, FRL-B04, FRL-B05, FRL-B20 |
| Input | Fields of FRL-S04 |
| Output | Brief page; client facts: identity or organization check, briefs awarded, contracts completed, disputes decided against |
| Permissions | `freelance.brief.manage`, `freelance.contract.accept` for awarding |
| Validation | Title 10 to 100; scope 100 to 5,000 characters; 1 to 10 acceptance criteria; closing date 2 to 60 days ahead |
| Errors | Free work requested: "Briefs can't ask for finished work before payment. Make the trial a paid milestone" |
| Edge cases | A material change after proposals: each freelancer is told and may update or withdraw. The brief looks like a job (fixed hours, one employer, no end): the client is pointed to JOB. The client organization is restricted: the brief is hidden and proposals are kept |
| Depends on | ORG-F01 |
| Integrations | INT-41, INT-42; consumes ORG-V02, TRS-V01 |
| Screens / Data / API | FRL-S04, FRL-S05, FRL-S06, FRL-S19 / FRL-E02 / FRL-P08, FRL-P09, FRL-P10, FRL-P11, FRL-P12, FRL-P13, FRL-P14, FRL-P15 |

| ID | The system must |
| --- | --- |
| FRL-F02.R1 | require outcome, scope, at least one acceptance criterion, a budget or its label, and a closing date before publishing |
| FRL-F02.R2 | refuse text that asks for finished work without payment, and explain the paid trial |
| FRL-F02.R3 | show an invited-only brief to invited freelancers and the client's team only |
| FRL-F02.R4 | pause a brief at the proposal limit and tell the client |
| FRL-F02.R5 | close a brief at its closing date and remind the client to answer open proposals after 3 and 10 days |
| FRL-F02.R6 | show the client facts from platform records, never from the client's own text |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F02.A1 | Given a complete brief, when it is published, then freelancers find it with budget, dates and client facts | FRL-F02.T1 | E2E |
| FRL-F02.A2 | Given text that asks for free sample designs, when publishing is tried, then it is refused with the reason | FRL-F02.T2 | API |
| FRL-F02.A3 | Given an invited-only brief, when another freelancer opens its address, then "not found" is shown | FRL-F02.T3 | security |
| FRL-F02.A4 | Given 49 proposals, when two are submitted at once, then exactly one is stored and the brief is paused | FRL-F02.T4 | integration |
| FRL-F02.A5 | Given open proposals, when the scope changes, then every proposer is told once and sees what changed | FRL-F02.T5 | integration |

### FRL-F03 Proposals and selection

| Aspect | Specification |
| --- | --- |
| Objective | Let freelancers answer a brief in one shape and clients compare the answers on scope, evidence and price |
| Users | Freelancers, clients |
| User story | **FRL-F03.U1** As a freelancer, I want to propose milestones and prices, so that the contract writes itself.<br>**FRL-F03.U2** As a client, I want proposals side by side, so that I choose on more than price.<br>**FRL-F03.U3** As a freelancer, I want an answer, even when it is no |
| Preconditions | The brief is `open`; the freelancer capability is active |
| Trigger | The freelancer chooses "Write a proposal" |
| Main flow | 1. The freelancer writes how they will do the work, proposes milestones, prices and dates, and answers the client's questions.<br>2. They choose portfolio items and evidence, and see what they will receive and what the client will pay in total.<br>3. They submit.<br>4. The client reads, shortlists and compares up to four.<br>5. The client selects one; a contract draft opens.<br>6. When that contract is active, the brief is `awarded` and the client answers the others |
| Alternative flows | **Several awards:** a client may award up to the number of places in the brief.<br>**Edit:** possible until the client opens the proposal; later changes make a new version.<br>**Withdraw:** at any time before selection |
| Result | One proposal `selected`; others `not_selected` with a reason category |
| Rules | FRL-B03, FRL-B07 |
| Input | Fields of FRL-S07 |
| Output | Comparison by scope, milestones, price, dates, evidence, reviews and open questions |
| Permissions | `freelance.proposal.submit`, `freelance.proposal.read`. Proposals are never visible to other freelancers |
| Validation | Approach 100 to 5,000 characters; 1 to 20 milestones; total equals the sum of milestones; valid until 7 to 60 days ahead |
| Errors | Limit reached: "You have 20 open proposals. Withdraw one or wait for an answer" |
| Edge cases | Price above the budget is allowed and marked for the client. The brief closes while a draft is open: the draft is kept for reuse. A freelancer who is blocked by the client gets "not found". The same person cannot propose alone and as part of a team |
| Depends on | FRL-F02 |
| Integrations | INT-40; MSG context thread opens on shortlisting |
| Screens / Data / API | FRL-S06, FRL-S07, FRL-S08, FRL-S17 / FRL-E03 / FRL-P16, FRL-P17, FRL-P18, FRL-P19, FRL-P20, FRL-P21, FRL-P22 |

| ID | The system must |
| --- | --- |
| FRL-F03.R1 | store one active proposal for each freelancer and brief |
| FRL-F03.R2 | show the freelancer, before submission, the amount they will receive, tax that may be withheld, and the total that the client pays with the fee |
| FRL-F03.R3 | list proposals by time received by default, and allow sorting by price, date and rating; no computed order of people |
| FRL-F03.R4 | create a contract draft with the milestones of the selected proposal version |
| FRL-F03.R5 | tell every other proposer the result within 24 hours of the contract becoming active, with the reason category chosen by the client |
| FRL-F03.R6 | keep prices and texts of proposals from every other freelancer, before and after selection |
| FRL-F03.R7 | return the proposal to the state it had before selection when its contract is cancelled before it is active, and keep the brief open; a brief is `awarded` only when the contract is active |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F03.A1 | Given three proposals, when the client selects one, then a contract draft holds its milestones, prices and dates | FRL-F03.T1 | E2E |
| FRL-F03.A2 | Given a freelancer with 20 open proposals, when they submit another, then it is refused under FRL-B03 | FRL-F03.T2 | API |
| FRL-F03.A3 | Given a second submit of the same proposal, when it arrives with the same key, then the first result is returned | FRL-F03.T3 | API |
| FRL-F03.A4 | Given a competing freelancer, when they request the proposal list, then 404 is returned | FRL-F03.T4 | security |
| FRL-F03.A5 | Given the comparison page, when it is read by a screen reader, then each cell is announced with freelancer and criterion | FRL-F03.T5 | accessibility |
| FRL-F03.A6 | Given a selected proposal, when the contract draft is declined, then the brief is open and the proposal can be changed and selected again | FRL-F03.T6 | integration |

### FRL-F04 Contracts and milestones

> **Proposed, not approved:** GAP-445 sets what a restricted party can still do, and when timers pause. See the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | Give both parties one agreed scope, a visible path from delivery to acceptance and a fair answer when either is late |
| Users | Freelancers, clients, members of a client organization who may accept work |
| User story | **FRL-F04.U1** As a freelancer, I want acceptance criteria fixed before I start.<br>**FRL-F04.U2** As a client, I want to ask for changes within the agreed rounds.<br>**FRL-F04.U3** As a freelancer, I want silence to lead to acceptance after fair notice.<br>**FRL-F04.U4** As either party, I want to change or end the contract without a fight |
| Preconditions | A selected proposal or a requested package |
| Trigger | A contract draft is opened |
| Main flow | 1. The parties complete scope, milestones, acceptance period, change rounds, client input, rights and confidentiality.<br>2. One signs a version; the other signs the same version. The contract is `active` (FRL-V01).<br>3. The client secures milestone 1 (FRL-F05).<br>4. The freelancer works and delivers files or links with a note for each criterion.<br>5. The client accepts, or asks for changes and names the criterion that is not met.<br>6. On acceptance the money is released (FRL-V02).<br>7. After the last milestone the client confirms skills and disclosure; the contract is `completed` (FRL-V03) |
| Alternative flows | **Silent client:** reminders at delivery, half-time and 48 and 24 hours before the end; then automatic acceptance under FRL-B11.<br>**Late freelancer:** options of FRL-B13.<br>**Late client:** options of FRL-B14.<br>**Change request:** price, scope, date or a new milestone.<br>**Partial release:** either proposes a split; both sign.<br>**End early:** one party proposes an amount for work done; the other accepts, or after 14 days (config) without agreement a dispute opens while money is held. When no money is held, no payment is in progress and no delivery waits, either party ends the contract alone after 14 days (config) without an answer |
| Result | A completed or ended contract with final milestones |
| Rules | FRL-B06, FRL-B07, FRL-B08, FRL-B09, FRL-B10, FRL-B11, FRL-B12, FRL-B13, FRL-B14, FRL-B15, FRL-B21, FRL-B22, FRL-B25 |
| Input | Fields of FRL-S09, FRL-S11 and FRL-S12 |
| Output | Signed contract, milestone timeline, delivery history, change history, printable copy |
| Permissions | Read: `freelance.contract.read`. Sign: `freelance.contract.accept` with step-up. Deliver: `freelance.milestone.submit`. Accept: `freelance.milestone.accept` with step-up |
| Validation | 1 to 20 milestones, each with price, date and 1 to 10 criteria; delivery at most 20 files or links; a change request names what changes |
| Errors | Acceptance of an unfunded milestone: "This milestone has no secured money yet". Late signature on an old version: "The terms changed. Read version 3" |
| Edge cases | Accept and automatic acceptance at the same moment: one result. The client deletes the account: held money and duties are settled first. The person who may accept leaves the organization: the owner is asked to name another before the period ends; the period does not stop. A file fails the safety scan: the delivery does not count until replaced |
| Depends on | FRL-F03 |
| Integrations | INT-31, INT-32; consumes PLT-V01, PLT-V02, ORG-V03; produces FRL-V01, FRL-V02, FRL-V03 |
| Screens / Data / API | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 / FRL-E04, FRL-E05, FRL-E06, FRL-E07 / FRL-P23, FRL-P24, FRL-P25, FRL-P26, FRL-P27, FRL-P28, FRL-P29, FRL-P30, FRL-P31, FRL-P32, FRL-P35, FRL-P36, FRL-P37, FRL-P38 |

#### Clauses that the parties choose

| Matter | Choices | Default |
| --- | --- | --- |
| Rights in the work | Pass to the client on release · freelancer keeps them and grants a licence for a stated use · published under a named open licence · own text | Pass to the client on release |
| Earlier material | Freelancer lists what they bring and keeps | Empty list |
| Portfolio use | Allowed · allowed after a date · not allowed | Allowed after completion |
| Confidentiality | None · mutual, for 1 to 5 years · own text | None |
| Client disclosure | Named · "Client in (industry)" · not mentioned | Asked at completion |

| ID | The system must |
| --- | --- |
| FRL-F04.R1 | activate a contract only when both parties signed the same version, and freeze that version |
| FRL-F04.R2 | record each delivery with time, criteria notes and files, and start the acceptance period when the last file has passed the scan |
| FRL-F04.R3 | send reminders at delivery, at half-time, and 48 and 24 hours before the end, and record whether each was delivered |
| FRL-F04.R4 | accept automatically only under FRL-B11, exactly once, and state this on the record |
| FRL-F04.R5 | ask the client to name the unmet criterion when changes are requested, and count the rounds |
| FRL-F04.R6 | apply an accepted change as a new contract version and leave earlier milestones unchanged |
| FRL-F04.R7 | move due dates by the number of days by which agreed client input was late |
| FRL-F04.R8 | offer both parties the actions of FRL-B13 and FRL-B14 on the day they become available |
| FRL-F04.R9 | publish FRL-V03 only with skills that the client confirmed and the disclosure that the client chose |
| FRL-F04.R10 | let each party download the signed contract and its history in a printable form |
| FRL-F04.R11 | when no money is held, no payment is in progress and no delivery waits, let either party end the contract as `ended_early` once an end request has had no answer for 14 days (config), cancel the planned milestones and open no dispute |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F04.A1 | Given both signed version 2, when activation runs, then the contract is `active`, version 2 is frozen and FRL-V01 is published once | FRL-F04.T1 | integration |
| FRL-F04.A2 | Given a delivery with four delivered reminders and no answer, when 14 days pass, then the milestone is accepted with `accepted_by` = automatic | FRL-F04.T2 | integration |
| FRL-F04.A3 | Given every reminder failed to be delivered, when the period ends, then it is extended by 3 days and a support task exists | FRL-F04.T3 | integration |
| FRL-F04.A4 | Given the client accepts at the second the period ends, when both paths run, then one acceptance and one release exist | FRL-F04.T4 | integration |
| FRL-F04.A5 | Given an open change request, when 7 days pass, then it is `expired` and the terms are unchanged | FRL-F04.T5 | unit |
| FRL-F04.A6 | Given a member without `freelance.milestone.accept`, when they accept for the client, then 403 is returned and no money moves | FRL-F04.T6 | security |
| FRL-F04.A7 | Given client input 4 days late, when it arrives, then the due date moves by 4 days and both see why | FRL-F04.T7 | unit |
| FRL-F04.A8 | Given an active contract with only planned milestones, when an end request has no answer for 14 days and the requester ends it, then the contract is `ended_early` and no dispute exists | FRL-F04.T8 | integration |

### FRL-F05 Protected payment

| Aspect | Specification |
| --- | --- |
| Objective | Make sure that the money exists before work starts and moves only by acceptance, agreement or decision |
| Users | Freelancers, clients, `billing_manager` of a client organization, `staff_finance` |
| User story | **FRL-F05.U1** As a freelancer, I want to see that the money is secured before I start.<br>**FRL-F05.U2** As a client, I want to release money only for work I accepted.<br>**FRL-F05.U3** As either party, I want a warning before I pay or work outside the protection |
| Preconditions | Active contract; the client passed FRL-B02; the freelancer's seller account is usable |
| Trigger | The client chooses "Secure milestone" |
| Main flow | 1. The client sees amount, fee, tax lines, who holds the money and when it is released.<br>2. PAY takes the payment through the licensed partner.<br>3. PAY-V05 arrives; the milestone is `funded` and the freelancer is told to start.<br>4. Acceptance publishes FRL-V02.<br>5. PAY releases and splits; PAY-V06 arrives; the milestone is `released`.<br>6. PAY issues the invoices and tax documents |
| Alternative flows | **Several milestones:** the client may secure up to three at once.<br>**Payment fails:** the milestone returns to `planned`, with the reason and another method.<br>**Holding limit near:** 14 days before the partner's limit both choose to release, renew or return.<br>**Split or return:** by agreement or decision, carried out by PAY.<br>**Payout blocked:** the money stays held and the freelancer sees the exact step |
| Result | Money secured, released, returned or split, always with a visible state |
| Rules | FRL-B02, FRL-B07, FRL-B08, FRL-B15, FRL-B20, FRL-B23 |
| Input | Payment method in PAY's checkout; no card or bank data reaches FRL |
| Output | "INR 40,000 secured with (partner) on 2027-02-03"; statement for each milestone |
| Permissions | Secure: client with `freelance.milestone.accept`, or `billing_manager`. State: both parties |
| Validation | Amount equals the milestone price plus the shown lines; currency equals the contract currency |
| Errors | "The payment was not completed. No money was taken" or "We are waiting for the bank. Don't pay again" |
| Edge cases | Card dispute while money is held: PAY freezes it, the milestone shows "Bank review" and automatic acceptance stops. If the bank dispute is won, the fund is secured again and a waiting acceptance period starts again with new reminders; if lost, the money goes back to the client, the milestone is `settled` and any work dispute on it is closed; both are told (PAY-B27). The partner is down: securing is queued only by the client's own retry; releases retry by themselves. A freelancer delivers before funding: delivery is possible as a draft and the warning of FRL-B08 is shown |
| Depends on | FRL-F04, PAY-F07 |
| Integrations | INT-31, INT-49; consumes PAY-V05, PAY-V06; produces FRL-V02 |
| Screens / Data / API | FRL-S10, FRL-S12, FRL-S13, FRL-S17 / FRL-E05, PAY-E16 / FRL-P33, FRL-P34, FRL-P54 |

| ID | The system must |
| --- | --- |
| FRL-F05.R1 | show "Money secured" only after PAY-V05, never after a browser return |
| FRL-F05.R2 | request release once for each accepted milestone, with the milestone ID as natural key |
| FRL-F05.R3 | name the licensed partner that holds the money, and never describe the platform as the holder |
| FRL-F05.R4 | show both parties the same amounts: milestone price, client fee on top, tax lines, payout and expected date |
| FRL-F05.R5 | show the outside-payment warning in the contract thread when text or an image caption proposes it, at most once a day for each thread, and let the reader report it |
| FRL-F05.R6 | refuse signing off a split whose parts do not add up to the held amount in minor units |
| FRL-F05.R7 | let a freelancer export yearly days with an open contract and payout totals |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F05.A1 | Given a planned milestone, when the partner confirms the payment, then both see "Money secured" and the freelancer is told to start | FRL-F05.T1 | E2E |
| FRL-F05.A2 | Given the browser returns with success and no PAY-V05 has come, when the page loads, then it says that confirmation is awaited | FRL-F05.T2 | integration |
| FRL-F05.A3 | Given acceptance is sent twice, when PAY handles both, then one release is made | FRL-F05.T3 | integration |
| FRL-F05.A4 | Given a held milestone price of INR 40,000.00 and an agreed split of 25,000.00 and 15,000.01, when it is signed, then it is refused | FRL-F05.T4 | unit |
| FRL-F05.A5 | Given a message "pay me directly", when it is shown, then the warning appears and the message is delivered | FRL-F05.T5 | integration |
| FRL-F05.A6 | Given a person who is not a party, when they request the milestone's money state, then 404 is returned | FRL-F05.T6 | security |

### FRL-F06 Work disputes

| Aspect | Specification |
| --- | --- |
| Objective | Settle a disagreement about held money by evidence, in known time |
| Users | Freelancers, clients, `staff_trust_analyst`, `staff_finance` |
| User story | **FRL-F06.U1** As a party, I want to show my side with the contract and files in one place.<br>**FRL-F06.U2** As a party, I want to know every deadline and what happens if I miss it.<br>**FRL-F06.U3** As a trust analyst, I want the agreed criteria beside the delivery, so that I decide on facts |
| Preconditions | A milestone in `funded`, `submitted`, `changes_requested` or `accepted` (not yet released) with money held |
| Trigger | A party chooses "Open a dispute"; or no agreement on ending the contract in 14 days while money is held |
| Main flow | 1. The opener picks a reason, names the criterion or date, and proposes a result.<br>2. FRL-V04 blocks release.<br>3. The other party answers within 5 days with a proposal.<br>4. They have 7 days for talks; either may offer a split.<br>5. Without agreement a trust analyst reviews contract, deliveries, messages in the contract thread and statements.<br>6. The analyst decides: release, return or split, with reasons for each criterion.<br>7. After 7 days without a request for review, PAY carries it out |
| Alternative flows | **No answer:** straight to staff review on the evidence present.<br>**Agreement at any time:** a signed split ends it.<br>**Withdrawn:** work goes on and the due date moves by the days lost.<br>**Review:** another analyst decides once more; that decision is final on the platform. Rights outside the platform are not affected, and the page says so |
| Result | Milestone `settled` or back to `funded`; both know why |
| Rules | FRL-B15, FRL-B16, FRL-B17, FRL-B18 |
| Input | Fields of FRL-S14 and FRL-S15 |
| Output | Case timeline, evidence list, decision with reasons, amounts |
| Permissions | Parties: `freelance.dispute.create`. Staff: `freelance.dispute.decide`; money: `payments.held_fund.release` with a second person |
| Validation | Statement 100 to 5,000 characters; at most 20 files of 50 MB; one open dispute per milestone |
| Errors | After release: "This milestone is already paid. You can review the contract or contact support" |
| Edge cases | Opened one second before automatic acceptance: no release. Evidence contains another person's private data: staff can hide it from the other party with a note. A party is sanctioned during the case: it goes on. Both open at once: one case with both reasons. Opened after acceptance: the release waits; a release instruction already sent to the partner cannot be stopped, and if the partner confirms it the case closes as already paid |
| Depends on | FRL-F05, TRS-F05 |
| Integrations | INT-31, INT-35; produces FRL-V04; consumes PAY-V06 |
| Screens / Data / API | FRL-S14, FRL-S15 / FRL-E08 / FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44, FRL-P45, FRL-P46, FRL-P47 |

| ID | The system must |
| --- | --- |
| FRL-F06.R1 | stop automatic acceptance and release in the same transaction that opens the dispute |
| FRL-F06.R2 | show both parties each deadline with date and time zone, and remind them 48 and 24 hours before |
| FRL-F06.R3 | give the decider the signed criteria, deliveries, change rounds and dates in one view |
| FRL-F06.R4 | require a reason for each disputed criterion and amounts that add up to the held sum |
| FRL-F06.R5 | require a second staff member above the amount of FRL-B18 and a different person for a review |
| FRL-F06.R6 | carry out a result once, after agreement or after the review time has ended |
| FRL-F06.R7 | keep a dispute's existence and result out of public reviews and count only disputes decided against a party in its facts |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F06.A1 | Given a dispute opened one second before automatic acceptance, when the timer runs, then no release happens | FRL-F06.T1 | integration |
| FRL-F06.A2 | Given no answer in 5 days, when the deadline passes, then the case is in `staff_review` and no result has been set | FRL-F06.T2 | unit |
| FRL-F06.A3 | Given a decision of 60% and 40% on INR 33,333.33, when it is carried out, then the transfers and fee add up to the held amount | FRL-F06.T3 | integration |
| FRL-F06.A4 | Given the analyst who decided, when they open the review, then they cannot decide it | FRL-F06.T4 | security |
| FRL-F06.A5 | Given a party proposes a split and the other signs, when it is recorded, then the case is `agreed` and staff review stops | FRL-F06.T5 | E2E |
| FRL-F06.A6 | Given an amount of INR 50,001, when one analyst decides, then nothing is carried out until a second approves | FRL-F06.T6 | API |
| FRL-F06.A7 | Given an accepted milestone whose release is not yet sent, when the freelancer opens a dispute, then it is opened and no release is sent until it ends. | FRL-F06.T7 | integration |

### FRL-F07 Two-way reviews

| Aspect | Specification |
| --- | --- |
| Objective | Give both sides honest, comparable feedback from real contracts |
| Users | Freelancers, clients; the public as readers |
| User story | **FRL-F07.U1** As a client, I want to rate the work without fear of a bad rating in return.<br>**FRL-F07.U2** As a freelancer, I want to warn others about late or unclear clients |
| Preconditions | A contract is `completed` or `ended_early`, with at least one milestone paid in part or in full |
| Trigger | The contract ends |
| Main flow | 1. Both get a short form.<br>2. Client rates result against criteria, communication and dates; freelancer rates clarity, communication and answers in time.<br>3. Each may add a public text and a private note to the platform.<br>4. When both are in, or after 14 days, reviews are published.<br>5. Each party may answer once |
| Alternative flows | **One side only:** published after 14 days alone.<br>**Not named client:** the review shows "Client in (industry)".<br>**Report:** a review that breaks rules goes to TRS |
| Result | Published reviews on the service page and client facts |
| Rules | FRL-B19, FRL-B25 |
| Input | Fields of FRL-S16 |
| Output | Ratings by dimension with count, texts, answers |
| Permissions | `freelance.review.create`, parties only |
| Validation | Ratings 1 to 5; text 30 to 1,500 characters, optional; no contact details |
| Errors | After publication: "The review period has ended" |
| Edge cases | Account erased: the text stays as "Former member" unless the author removed it. A review that offers or asks for money is withheld. Contracts between connected accounts of one person give no review |
| Depends on | FRL-F04 |
| Integrations | INT-35, INT-40; ratings do not become SKL evidence |
| Screens / Data / API | FRL-S16, FRL-S02 / FRL-E09 / FRL-P48, FRL-P49, FRL-P50, FRL-P51 |

| ID | The system must |
| --- | --- |
| FRL-F07.R1 | hide a submitted review, its rating and its existence beyond "submitted" until publication |
| FRL-F07.R2 | publish both in one transaction |
| FRL-F07.R3 | show averages only from at least 3 contracts, always with the count, and never as a badge of level |
| FRL-F07.R4 | allow no edit after publication and one public answer |
| FRL-F07.R5 | link every review to its contract and refuse one without it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F07.A1 | Given only the client has reviewed, when the freelancer opens the contract on day 3, then no rating or text is shown | FRL-F07.T1 | security |
| FRL-F07.A2 | Given both are in, when the second is saved, then both are public at the same time | FRL-F07.T2 | integration |
| FRL-F07.A3 | Given 14 days without the second review, when the job runs twice, then the first is published once | FRL-F07.T3 | integration |
| FRL-F07.A4 | Given a person without a contract, when they send a review, then 404 is returned | FRL-F07.T4 | API |

### FRL-F08 Teams and agencies for services

| Aspect | Specification |
| --- | --- |
| Objective | Let several people deliver one contract with visible roles and shares |
| Users | Agencies, freelancers who work together |
| User story | **FRL-F08.U1** As a team lead, I want to show who does what and how money is shared.<br>**FRL-F08.U2** As a team member, I want to agree to my share before work starts |
| Preconditions | A contract draft; every member is an adult |
| Trigger | The lead chooses "Add team" |
| Main flow | 1. The lead adds members, roles and shares in percent for each milestone.<br>2. Every member agrees.<br>3. The client sees names and roles, not shares.<br>4. The lead delivers.<br>5. On release PAY pays each member with a usable seller account by share |
| Alternative flows | **Agency:** the organization is the seller and receives all; members are named without shares.<br>**Member leaves:** the lead proposes new shares for milestones that are not yet funded; those affected agree.<br>**Member without a seller account:** the share stays held until ready, or is sent to the lead when the member agrees |
| Result | A contract with a confirmed team |
| Rules | FRL-B01, FRL-B07, FRL-B15 |
| Input | Fields of FRL-S18 |
| Output | Team list, share table for members, contribution records |
| Permissions | `freelance.team.manage`; members see only their own share and the total; client sees roles |
| Validation | 2 to 15 members; shares per milestone add up to 100.00% |
| Errors | "The shares add up to 98.5%. They must be 100%" |
| Edge cases | A member disagrees after funding: the shares agreed at funding stand. A member is erased: the share due is paid out first. A client objects to a new member: they may decline it within 3 days for confidentiality reasons |
| Depends on | FRL-F04, ORG-F02 |
| Integrations | INT-31, INT-32 for each member's confirmed skills |
| Screens / Data / API | FRL-S18 / FRL-E04 / FRL-P52, FRL-P53 |

| ID | The system must |
| --- | --- |
| FRL-F08.R1 | block signing by the lead until every member has agreed to the current shares |
| FRL-F08.R2 | fix the shares of a milestone when its money is secured |
| FRL-F08.R3 | give rounding remainders in minor units to the lead and show this |
| FRL-F08.R4 | keep shares from the client and each member's share from other members |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F08.A1 | Given three members with 50%, 30% and 20%, when INR 10,000.01 is released, then the parts add up exactly and the lead gets the remainder | FRL-F08.T1 | unit |
| FRL-F08.A2 | Given one member has not agreed, when the lead signs, then it is refused and the member is named | FRL-F08.T2 | API |
| FRL-F08.A3 | Given the client opens the team, when the response is read, then it has no shares | FRL-F08.T3 | security |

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

### VEN-F01 Venture workspace

| Aspect | Specification |
| --- | --- |
| Objective | Turn an idea into tested assumptions and visible steps, with little ceremony |
| Users | Founders, student founders, early team members |
| User story | **VEN-F01.U1** As a founder, I want to write my riskiest assumption first and test it cheaply.<br>**VEN-F01.U2** As a team member, I want to see what we learned and what is next.<br>**VEN-F01.U3** As a founder, I want a list of things to agree with my team before trouble starts |
| Preconditions | Adult account; `founder` capability, self-activated |
| Trigger | The person chooses "New venture" |
| Main flow | 1. The founder names the venture and writes problem, people affected and first idea.<br>2. They add assumptions and rate risk and present certainty.<br>3. The page lists the most risky and least certain first.<br>4. For one they set a test, a measure and a limit, and start it.<br>5. They record the result and a decision: keep, change or drop.<br>6. They set milestones and invite members.<br>7. The team works through the agreement checklist |
| Alternative flows | **From a project:** a PRJ project becomes a venture and stays linked.<br>**Pause or close:** with a short note on what was learned; the workspace stays readable to members.<br>**Export:** everything as a file |
| Result | An `active` venture with a history of tests and decisions |
| Rules | VEN-B01, VEN-B02, VEN-B07, VEN-B08, VEN-B09, VEN-B11, VEN-B12, VEN-B14 |
| Input | Fields of VEN-S02, VEN-S03 and VEN-S04 |
| Output | Assumption list, test log, milestones, checklist state, team |
| Permissions | `ventures.venture.create`, `ventures.venture.manage`, `ventures.member.manage`. Role `adviser` reads and comments |
| Validation | Name 2 to 80; claim 20 to 300; measure and limit are needed before `testing`; at most 200 assumptions |
| Errors | "Say what result would prove this wrong before you start the test" |
| Edge cases | Two members edit one assumption: the later one sees both versions. The last active member leaves: the venture closes and is kept 90 days (config) for return. A member is erased: contributions show "Former member" |
| Depends on | PRJ-F01 |
| Integrations | PRJ interface for milestones; INT-45, INT-42; produces VEN-V01, VEN-V02 |
| Screens / Data / API | VEN-S01, VEN-S02, VEN-S03, VEN-S04 / VEN-E01, VEN-E02, VEN-E03 / VEN-P01, VEN-P02, VEN-P03, VEN-P04, VEN-P05, VEN-P06, VEN-P07, VEN-P08, VEN-P09, VEN-P10, VEN-P11, VEN-P32 |

**Agreement checklist topics:** roles and decisions; time each person gives; money put in and spent; what happens to rights in the work; how shares will be decided; what happens when someone leaves; other jobs and employer consent; confidentiality; how to settle a disagreement. Each topic has questions to discuss, a state for each member, and an optional link to the team's own document. The platform stores no share percentages.

| ID | The system must |
| --- | --- |
| VEN-F01.R1 | refuse the state `testing` without a test, a measure and a limit |
| VEN-F01.R2 | order open assumptions by risk times uncertainty, each rated 1 to 5, and show both ratings |
| VEN-F01.R3 | keep every result and decision with date and author, without silent change |
| VEN-F01.R4 | show a checklist topic as discussed only when every active member marked it so, and show the notice of VEN-B07 on the page and every export |
| VEN-F01.R5 | end a member's access within 1 minute after leaving or removal and publish VEN-V02 |
| VEN-F01.R6 | give no one outside the venture any sign that it exists until it is shared |
| VEN-F01.R7 | let any active member export the workspace |
| VEN-F01.R8 | Let a former owner reopen a closed venture within 90 days (config) (GAP-499) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F01.A1 | Given an assumption without a limit, when testing is started, then it is refused and the field is named | VEN-F01.T1 | API |
| VEN-F01.A2 | Given three members and two have marked the topic "what happens when someone leaves" as discussed, when the list is shown, then the topic is not shown as discussed and the third member is named to the team | VEN-F01.T2 | unit |
| VEN-F01.A3 | Given a removed member with an open page, when they save, then 404 is returned | VEN-F01.T3 | security |
| VEN-F01.A4 | Given a student venture, when the university's admin searches, then nothing shows it | VEN-F01.T4 | security |
| VEN-F01.A5 | Given a new founder, when they create a venture, add an assumption, test it and record a decision, then the history shows all four steps | VEN-F01.T5 | E2E |
| VEN-F01.A6 | Given a venture closed 30 days ago, when its former owner reopens it, then it is active with its records | VEN-F01.T6 | API |

### VEN-F02 Co-founder and early-team matching

| Aspect | Specification |
| --- | --- |
| Objective | Help people find a partner whose skills and commitment complete their own, without pressure or exposure |
| Users | Founders; people who want to join an early team |
| User story | **VEN-F02.U1** As a founder, I want to see people whose skills fill my gap.<br>**VEN-F02.U2** As an employed professional, I want to look around without my employer knowing.<br>**VEN-F02.U3** As anyone, I want contact only when both agree |
| Preconditions | `founder` capability; at least three skills in SKL; matching switched on |
| Trigger | The person opens "Find people" |
| Main flow | 1. The person states what they bring, what they look for, hours a week, time frame, region, languages and ways of working.<br>2. They choose whom to hide from and switch matching on.<br>3. The page shows people with the reasons and the unknowns for each.<br>4. They send an interest with a note of up to 300 characters.<br>5. The other person agrees, declines or does nothing.<br>6. On mutual interest names are shown and a thread opens.<br>7. After talks one invites the other to a venture |
| Alternative flows | **No match:** the page says which condition removes most people and offers to widen it.<br>**Try a small project first:** a two-week PRJ project template is offered before joining.<br>**Contact ends:** either closes it, without a reason |
| Result | A mutual contact or a new member; no trace for others |
| Rules | VEN-B03, VEN-B04, VEN-B05, VEN-B06, VEN-B14 |
| Input | Fields of VEN-S05; interest note |
| Output | Cards with reasons such as "Brings: sales, E3. You look for: sales" and "Not known: when they can start" |
| Permissions | `ventures.match.use` with own preference `on` |
| Validation | 1 to 5 skills on each side; hours 2 to 60; at most 10 open interests and 5 new a day (config) |
| Errors | "You have 10 open interests. Withdraw one or wait" |
| Edge cases | Blocked people never see each other. Both send at the same time: one mutual contact. A person switches off while an interest is open: it lapses without notice. Protected characteristics are not fields and are refused in filters |
| Depends on | VEN-F01, REC-F09 for the search rules of consenting people |
| Integrations | INT-41, INT-34 rules through MSG; consumes SOC-V03, PRO-V02, IDN-V05, SKL-V02 |
| Screens / Data / API | VEN-S05, VEN-S06 / VEN-E04, VEN-E07 / VEN-P12, VEN-P13, VEN-P14, VEN-P15, VEN-P16, VEN-P17 |

| ID | The system must |
| --- | --- |
| VEN-F02.R1 | show a person only while their preference is `on` and only to people whose preference is `on` |
| VEN-F02.R2 | show reasons and unknowns for each card and no overall score or percentage |
| VEN-F02.R3 | reveal names, profiles and the thread only after interest from both sides |
| VEN-F02.R4 | exclude people hidden by employer, organization or person, in both directions |
| VEN-F02.R5 | send no notice when an interest is declined, lapses or is withdrawn |
| VEN-F02.R6 | hide a preference after 90 days (config) without a visit, with a notice 7 days before |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F02.A1 | Given two people with matching on, when both send interest, then one thread opens and names are shown | VEN-F02.T1 | E2E |
| VEN-F02.A2 | Given a colleague at the hidden employer, when they search, then the person is absent and the count does not reveal it | VEN-F02.T2 | security |
| VEN-F02.A3 | Given only one side is interested, when the API response is inspected, then it has no name, photo, employer or account ID | VEN-F02.T3 | security |
| VEN-F02.A4 | Given a declined interest, when the sender looks, then it shows "Sent" until it lapses | VEN-F02.T4 | UI |
| VEN-F02.A5 | Given the preference is switched off, when search runs after 1 minute, then the person is not found | VEN-F02.T5 | integration |

### VEN-F03 Programmes and incubators

| Aspect | Specification |
| --- | --- |
| Objective | Let incubators and universities run an intake, a cohort and mentor hours in one place |
| Users | `org_owner` or `event_organizer` at an incubator or university, founders, mentors |
| User story | **VEN-F03.U1** As a programme lead, I want comparable applications and clear decisions.<br>**VEN-F03.U2** As a founder, I want to know fee, equity and duties before I apply.<br>**VEN-F03.U3** As a founder in the cohort, I want sessions and mentor hours in my calendar |
| Preconditions | Verified organization |
| Trigger | The lead chooses "New programme" |
| Main flow | 1. The lead writes purpose, who it is for, dates, places, criteria, fee, equity request and duties.<br>2. It opens; ventures apply with answers and a chosen workspace summary.<br>3. Two reviewers score each application against the criteria before they see each other's scores.<br>4. A named person decides; each venture gets the result and a reason.<br>5. Accepted ventures confirm their place.<br>6. Sessions are EVT events; mentor hours are booked in MNT.<br>7. The programme closes with a summary |
| Alternative flows | **Waiting list:** a free place goes to the next by the decider's order.<br>**More time:** the closing date can move later, never earlier.<br>**Venture drops out:** the place is free until the start |
| Result | A cohort of `confirmed` ventures with sessions and mentor hours |
| Rules | VEN-B01, VEN-B08, VEN-B09, VEN-B10 |
| Input | Fields of VEN-S07 and VEN-S08 |
| Output | Application list, score sheets, cohort page, mentor hours used |
| Permissions | `ventures.programme.manage`, `ventures.application.read`, `ventures.application.decide`; ventures use `ventures.application.create` |
| Validation | 3 to 10 criteria; places 1 to 200; closing date at least 14 days after opening; a fee or equity request of zero is written as "None" |
| Errors | "Name the equity you ask for, or choose None, before you open the programme" |
| Edge cases | A reviewer is a member of an applying venture: they are excluded from it. A programme is cancelled after confirmation: ventures are told and paid fees are refunded through PAY. The venture withdraws: the programme loses access to the summary, and keeps its decision record |
| Depends on | VEN-F01, EVT-F02, MNT-F04 |
| Integrations | INT-45; EVT and MNT interfaces; INT-40 |
| Screens / Data / API | VEN-S01, VEN-S07, VEN-S08 / VEN-E05, VEN-E06 / VEN-P18, VEN-P19, VEN-P20, VEN-P21, VEN-P22, VEN-P23, VEN-P24, VEN-P25, VEN-P26, VEN-P33 |

| ID | The system must |
| --- | --- |
| VEN-F03.R1 | show fee, equity request and duties at the top of the programme page and again before submission |
| VEN-F03.R2 | lock the criteria when the programme opens |
| VEN-F03.R3 | hide a reviewer's scores from the others until each has submitted |
| VEN-F03.R4 | record decider and reason, and tell every applicant the result by the stated date, or remind the lead |
| VEN-F03.R5 | give the programme only the summary that the venture chose, for the time of the application or the cohort |
| VEN-F03.R6 | let a venture withdraw from `waitlisted`, and from `confirmed` before the start, offer the free place to the next venture until the start, and close every open application with a notice when a programme is cancelled |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F03.A1 | Given an open programme, when a venture applies and is accepted, then it can confirm and sees sessions in the calendar | VEN-F03.T1 | E2E |
| VEN-F03.A2 | Given an open programme, when the lead changes a criterion, then it is refused | VEN-F03.T2 | API |
| VEN-F03.A3 | Given a reviewer without a submitted score, when they read the application, then others' scores are absent | VEN-F03.T3 | security |
| VEN-F03.A4 | Given one free place and two confirmations at once, when both arrive, then one is confirmed and the other goes to the waiting list | VEN-F03.T4 | integration |
| VEN-F03.A5 | Given a confirmed venture and a waiting list, when it withdraws before the start, then its summary is closed to the programme and the next venture is offered the place | VEN-F03.T5 | integration |

### VEN-F04 Venture showcase

| Aspect | Specification |
| --- | --- |
| Objective | Let a team show progress to people it chooses, without any fundraising function |
| Users | Founders; supporters, mentors and programme staff as readers |
| User story | **VEN-F04.U1** As a founder, I want one page that shows problem, proof and team to people I pick.<br>**VEN-F04.U2** As a supporter, I want to follow progress and offer help |
| Preconditions | An active venture; every member named on the page has agreed |
| Trigger | The founder chooses "Create showcase" |
| Main flow | 1. The founder chooses blocks: problem, solution, tests and results, milestones, team, help wanted.<br>2. Members agree to be named.<br>3. The founder picks the audience: named people, anyone with the link, or public.<br>4. The system checks the text for investment content.<br>5. The page is published.<br>6. Readers can follow updates or offer help, which opens a message request |
| Alternative flows | **Link expired or withdrawn:** the reader sees "This page is no longer shared".<br>**Update:** the founder posts a dated progress note to followers |
| Result | A `published` page with a known audience |
| Rules | VEN-B01, VEN-B08, VEN-B09 |
| Input | Fields of VEN-S09 |
| Output | Page VEN-S10; for founders a list of named readers who opened it |
| Permissions | `ventures.showcase.share`; readers by audience |
| Validation | Title 5 to 80; at most 12 blocks; link valid 1 to 180 days, default 30 |
| Errors | "Showcase pages can't state amounts sought, valuations or share offers. Remove the marked text" |
| Edge cases | A named member leaves: the name goes from the page at once. A reader without an account opens a link: the page works and the view is counted without identity. The venture closes: the page is withdrawn |
| Depends on | VEN-F01, PRJ-F02 |
| Integrations | INT-34 rules through MSG, INT-35, INT-40 |
| Screens / Data / API | VEN-S09, VEN-S10 / VEN-E08 / VEN-P27, VEN-P28, VEN-P29, VEN-P30, VEN-P31 |

| ID | The system must |
| --- | --- |
| VEN-F04.R1 | refuse publishing while text states an amount sought, a valuation, a share offer or a return |
| VEN-F04.R2 | mark figures and names of supporters as "Stated by the founders, not verified" |
| VEN-F04.R3 | stop access within 1 minute after a link or a reader is withdrawn |
| VEN-F04.R4 | tell a named reader that the founders can see that they opened the page |
| VEN-F04.R5 | offer no field, button or payment for investing, pledging or donating |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F04.A1 | Given a page shared with two people, when a third opens it, then "not found" is shown | VEN-F04.T1 | security |
| VEN-F04.A2 | Given the text "raising INR 2 crore for 10%", when publishing is tried, then it is refused and the text is marked | VEN-F04.T2 | API |
| VEN-F04.A3 | Given a member has not agreed to be named, when the page is published, then the member is not on it | VEN-F04.T3 | integration |
| VEN-F04.A4 | Given a withdrawn link, when it is opened after 1 minute, then the page is not shown | VEN-F04.T4 | integration |
