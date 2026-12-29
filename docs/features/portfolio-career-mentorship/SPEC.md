# Projects, career development and mentorship

This group covers three things a person needs between learning and work: a place to show what they made (PRJ), a way to choose a direction and see the next step (CAR), and access to people who can help (MNT). All behaviour below is a requirement. Entities are in the [data part](DATA.md), operations in the [API part](API.md) and screens in the [screen part](SCREENS.md).

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## PRJ — Projects and portfolio

A project is a piece of work described well enough that another person can judge it. A renovated kitchen, a tax-season process, a school play, a data pipeline and a poster series are all projects. The domain records what was done, by whom, under what limits and what came of it. It does not decide whether a skill is proven: it hands facts to SKL, which grades them. It does not run paid work (FRL), courses (LRN) or hackathons (EVT), but it accepts drafts from all three.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PRJ-B01 | A project can be of any kind of work. No field that only suits software is required, and media are optional. | People outside technology must be able to show work |
| PRJ-B02 | A project is private until its owner publishes it. Publishing needs a title, a summary, the owner's role and contribution, a start month, an answer on confidentiality and an answer on AI use. | A reader needs these to judge the work |
| PRJ-B03 | Confidentiality has three values. `open`: anything may be shown. `limited`: the client or employer is replaced by a general description such as "A regional bank". `confidential`: as `limited`, and files, links and figures are also refused in every view other than the owner's. | Lets people describe work without breaking a duty |
| PRJ-B04 | To publish, the owner confirms: "I have the right to show this, and it reveals nothing I promised to keep private." The confirmation is stored with its time and wording version. | Accountability stays with the person who knows the duty |
| PRJ-B05 | AI use is stated as `none`, `assisted`, `substantial` or `not_stated`. `assisted` and `substantial` need a note on what the tool did and what the person did. The statement is shown on the project. `not_stated` is shown as "AI use not stated". It never changes a rank or an evidence level by itself. | Honest disclosure without punishing use |
| PRJ-B06 | A published project with at least one skill and one asset or link gives evidence level E1 to the owner's named skills. A description alone gives none. | Evidence scale: there must be something to look at |
| PRJ-B07 | A contribution confirmed by another named person gives E2 to the skills named in it. Several confirmations never give more than E2. | Evidence scale |
| PRJ-B08 | Nobody can confirm their own contribution. When two people confirm each other on the same project, both confirmations carry the label "Mutual". | Limits exchange of favours without forbidding honest teams |
| PRJ-B09 | A named collaborator is shown to others only after accepting. A refusal removes the name at once and gives no reason to the owner unless the person writes one. | A person controls where their name appears |
| PRJ-B10 | A change to the statement, role, dates or skills of a confirmed contribution cancels the confirmation, which must be asked for again. | A confirmation covers exact words |
| PRJ-B11 | A disputed contribution stops counting as evidence at once. The parties have 14 days (config) to agree. After that either may ask staff for review. If staff cannot establish the facts, the contribution stays unconfirmed. | Staff cannot always know who did what |
| PRJ-B12 | Repository and deployment signals are indicators. They are shown as facts with a check date and the sentence "These signals do not prove authorship". They never raise an evidence level above E1. | Commit names can be set by anyone, and a repository can be copied |
| PRJ-B13 | A private portfolio link expires after 30 days by default, 180 days at most (config), and can be withdrawn at any time. The page says before sharing that withdrawal stops later access but cannot undo what was already read. | A shared link leaks over time |
| PRJ-B14 | View counts leave out the owner, known robots and repeat views from one viewer within 24 hours. The owner sees counts and days, never who viewed. | Useful signal without tracking people |
| PRJ-B15 | A person can have 3 portfolios and 100 projects (config). A project can hold 20 assets of up to 50 MB each and one video of up to 500 MB (config). | Starting assumptions on storage cost |
| PRJ-B16 | Project feedback has three parts: what works, what I question, one next step. It has no score and is never evidence. | Feedback helps a person improve; scores would turn it into rating |
| PRJ-B17 | Unpaid opportunities may be posted by individuals for shared non-commercial projects, by maintainers of open-source work, and by verified non-profit bodies and institutions. A for-profit organization must use a paid job, internship or brief. | Prevents unpaid work dressed as volunteering |
| PRJ-B18 | People aged 13 to 17 can create projects only with visibility `only_me`, plus sharing inside a course or a supervised programme. They cannot post or answer opportunities. | Shared age decision |

### Life cycles

Project (PRJ-E01):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> published: owner publishes
  published --> archived: owner takes it down
  archived --> published: owner publishes again
  published --> restricted: trust decision
  restricted --> published: decision reversed
  draft --> deleted
  archived --> deleted
  published --> deleted
  deleted --> archived: restored within 30 days, or taken over by a member
  deleted --> [*]: removed after 30 days
```

Contribution (PRJ-E02):

```mermaid
stateDiagram-v2
  [*] --> proposed: someone else names the person
  [*] --> accepted: the person writes their own part
  proposed --> accepted: person accepts
  proposed --> refused: person refuses
  proposed --> withdrawn: invitation cancelled
  accepted --> requested: confirmer asked
  requested --> confirmed
  requested --> change_suggested
  requested --> declined
  requested --> accepted: no answer in 30 days
  change_suggested --> requested: text revised
  change_suggested --> accepted: kept without confirmation
  change_suggested --> withdrawn
  requested --> withdrawn: by the person it is about
  declined --> withdrawn
  declined --> requested: another confirmer
  confirmed --> accepted: text edited
  confirmed --> disputed
  accepted --> disputed
  disputed --> confirmed: settled, confirmer renews
  disputed --> accepted: settled without confirmation
  disputed --> withdrawn
  confirmed --> withdrawn
  accepted --> withdrawn
  refused --> [*]
  withdrawn --> [*]
```

Source link (PRJ-E04):

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> checked
  pending --> unreachable
  checked --> unreachable
  unreachable --> checked
  checked --> disconnected: account access withdrawn
  disconnected --> pending: connected again
```

Portfolio (PRJ-E05), milestone (PRJ-E06), feedback (PRJ-E07), opportunity (PRJ-E08) and interest (PRJ-E10). Inside the diagram, prefixes keep equal state names apart; the stored values have no prefix.

```mermaid
stateDiagram-v2
  state "Portfolio" as pf {
    [*] --> pf_draft
    pf_draft --> pf_published
    pf_published --> pf_draft: unpublish
    pf_published --> pf_restricted: trust decision
    pf_restricted --> pf_published: reversed
  }
  state "Milestone" as ms {
    [*] --> planned
    planned --> in_progress
    in_progress --> done
    done --> in_progress: reopened
    planned --> dropped
    in_progress --> dropped
  }
  state "Feedback" as fb {
    [*] --> fb_requested
    fb_requested --> given
    fb_requested --> fb_declined
    fb_requested --> fb_expired: 21 days
    fb_requested --> fb_cancelled
    given --> retracted
    given --> fb_restricted: trust decision
    fb_restricted --> given: reversed
  }
  state "Opportunity" as op {
    [*] --> op_draft
    op_draft --> open
    open --> op_paused
    op_paused --> open
    open --> filled
    open --> closed: by poster or end date
    op_paused --> closed: by poster or end date
    filled --> open: a seat is free again
    open --> op_restricted: trust decision
    op_restricted --> open: reversed
  }
  state "Interest" as it {
    [*] --> sent
    sent --> it_accepted
    sent --> it_declined
    sent --> it_withdrawn
    it_accepted --> it_withdrawn
  }
```

### PRJ features

| Feature | Name |
| --- | --- |
| [PRJ-F01](spec/PRJ-F01.md) | Projects |
| [PRJ-F02](spec/PRJ-F02.md) | Portfolio site |
| [PRJ-F03](spec/PRJ-F03.md) | Source and deployment links |
| [PRJ-F04](spec/PRJ-F04.md) | Contribution confirmation |
| [PRJ-F05](spec/PRJ-F05.md) | Team projects and milestones |
| [PRJ-F06](spec/PRJ-F06.md) | Project review and feedback |
| [PRJ-F07](spec/PRJ-F07.md) | Project opportunities |

## CAR — Career development

CAR turns "what should I do next?" into a small number of honest answers. It keeps goals, compares proof with real requirements, holds a plan that bends with the person's life, and shows routes with their uncertainty. It never predicts whether someone will be hired, never gives one score for a person, and never makes a hiring decision. Everything it shows an individual is private to that individual unless they share it. Skill facts come from SKL and requirements from SKL and JOB; CAR only compares them.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| CAR-B01 | A person can hold 5 open goals (config). At most one is active; the rest wait. Recommendations use only the active goal. | Several directions are normal; one focus keeps advice usable |
| CAR-B02 | "Exploring" is a full goal, not an incomplete one. It has no target role, no gap view and no readiness view. It leads to small trials and paths. | Forcing an early choice gives bad advice |
| CAR-B03 | Requirements come from a named role profile (SKL-E03) or one named job post. The view states the source, its date and, for posts, how many were used. | A person must be able to judge the basis |
| CAR-B04 | Each requirement gets exactly one state, tested in this order: `not_comparable`, `not_shown`, `below_level`, `claimed_not_proven`, `proof_old`, `met`. The meanings are in the gap table below. | One order gives one answer |
| CAR-B05 | Required and preferred items are listed apart. A preferred item that is not met is never called a gap; it is "Could add". | Employers mix the two, and people exclude themselves |
| CAR-B06 | Missing information is shown as "We don't know yet", never as a lack of skill. | Absence of a record is not absence of a skill |
| CAR-B07 | Proof is enough at evidence level E2 for a required item and E1 for a preferred item (config), or at the level the job post states. | Matches the evidence scale |
| CAR-B08 | No percentage, total or rank is computed for a person. Counts by state are shown in words. | Shared decision: no single person score |
| CAR-B09 | A plan never punishes. A passed date is shown as "Date passed" with four choices: move, make smaller, skip, done. There are no streaks, no red marks and no lost progress. | Interruptions are normal: care, illness, exams, work |
| CAR-B10 | The system proposes plan changes; the person accepts all, some or none. Nothing in a plan changes without that, except the state of a linked item the person finished elsewhere. | The plan belongs to the person |
| CAR-B11 | Total planned hours a week stay within the hours the person gave. A proposal that does not fit moves the end date and says so. | An impossible plan is not a plan |
| CAR-B12 | Paths state their source, sample size, period, spread and one confidence label. Fewer than 10 people: not shown as data. 10 to 29: `low`. 30 to 99: `medium`. 100 or more: `higher` (config). Written by editors: `editorial`, with no figures. | Privacy floor and honest uncertainty |
| CAR-B13 | Readiness has six dimensions with a state and reasons each. No total, average, order between people or employer view exists. | Shared decision |
| CAR-B14 | Offer comparisons are visible to their owner only. They are never used by hiring, pay insight, recommendations or analytics. | Pay and private reasons are sensitive |
| CAR-B15 | An offer total separates certain money, conditional money and things without a money value. Equity is never valued by the system. | A single large figure misleads |
| CAR-B16 | An interview experience is written and published only as a JOB-F08 interview review. It names no person, quotes no assessment item and shows the quarter, not the date. Preparation shows the reviews of an organization only when 3 are published (config). | One publishing path; protects the author, the interviewers and tests |
| CAR-B17 | The assistant drafts and explains. It cannot apply, send, publish, book, buy, change a goal or estimate the chance of being hired. | AI policy |
| CAR-B18 | Check-ins are optional, hold at most 3 questions, and end after two without an answer. Answers enter group figures only with consent and at 10 people or more. | Useful learning without pressure |
| CAR-B19 | People aged 13 to 17 get goals of the kind `explore` and path pages without pay figures or job links. The assistant, offers, experiences and outcome check-ins are for 18 and older. | Shared age decision |

**Gap states**

| State | Shown as | Condition |
| --- | --- | --- |
| `not_comparable` | "This requirement can't be compared" | The source names no taxonomy skill, or is a condition such as a licence that no record covers |
| `not_shown` | "We don't know yet" | No personal skill record for the skill or a synonym |
| `below_level` | "Next level needed" | The highest known level is under the required level |
| `claimed_not_proven` | "You say so; proof would help" | Level is enough, highest valid evidence is under the level in CAR-B07 |
| `proof_old` | "Proof is getting old" | Level and evidence are enough, but SKL marks the evidence as past its freshness period. Used from R3; in R2 the date is shown beside `met` |
| `met` | "Shown" | Level, evidence and freshness are enough |

**Readiness dimensions**

| Dimension | Looks at | `ready` when | `unknown` when |
| --- | --- | --- | --- |
| Skills shown | Gap states of required items | No required item is `below_level`, `claimed_not_proven`, `proof_old` or `not_shown` | More than half of the required items are `not_shown` or `not_comparable` |
| Experience | Experience entries and projects against what the source asks | The stated length, or an equivalent named by the person, is covered | The person has no entries and no projects |
| Work to show | Published projects with a required skill | At least one exists | Not used |
| Application documents | A résumé version changed or confirmed for this goal in 90 days (config) | Present | Not used |
| Interview practice | Completed mock interviews or preparation for this kind of role, from R3 | One in 90 days (config) | None recorded, and always before R3 |
| Practical conditions | Place, mode, notice, work permission, licence | No conflict with the source | A condition has not been answered |

A dimension is `not_needed` when the source asks nothing about it. Otherwise it is `nearly` with one item missing and `needs_work` with more than one. When both Unknown and Needs work could apply, Unknown wins.

### Life cycles

Goal (CAR-E01), plan (CAR-E02) and plan item (CAR-E03). Prefixes in the diagram keep equal state names apart; the stored values have no prefix.

```mermaid
stateDiagram-v2
  state "Career goal" as goal {
    [*] --> waiting
    waiting --> active: chosen as focus
    active --> waiting: paused or another goal chosen
    active --> achieved
    active --> dropped
    waiting --> achieved
    waiting --> dropped
    achieved --> waiting: reopened
    dropped --> waiting: reopened
  }
  state "Career plan" as plan {
    [*] --> plan_draft
    plan_draft --> plan_active: accepted by the person
    plan_active --> plan_paused
    plan_paused --> plan_active
    plan_active --> plan_closed: goal closed
    plan_paused --> plan_closed
    plan_closed --> plan_paused: goal reopened
  }
  state "Plan item" as item {
    [*] --> planned
    planned --> in_progress
    planned --> done
    in_progress --> done
    planned --> skipped
    in_progress --> skipped
    skipped --> planned
    done --> in_progress: reopened
  }
```

Interview experience (CAR-E08) and outcome check-in (CAR-E06):

```mermaid
stateDiagram-v2
  state "Interview experience" as exp {
    [*] --> exp_draft
    exp_draft --> in_review
    in_review --> changes_requested
    changes_requested --> in_review
    in_review --> rejected
    in_review --> held: fewer than 3 for the organization
    in_review --> exp_published
    held --> exp_published
    exp_published --> held: fewer than 3 remain
    exp_published --> exp_withdrawn: by the author
    held --> exp_withdrawn
    in_review --> exp_withdrawn
    changes_requested --> exp_withdrawn
    exp_published --> exp_restricted: trust decision
    exp_restricted --> exp_published: reversed
  }
  state "Outcome check-in" as chk {
    [*] --> scheduled
    scheduled --> asked
    asked --> answered
    asked --> chk_skipped: skipped, or no answer in 21 days
    chk_skipped --> answered: late answer
    scheduled --> cancelled: turned off or goal reopened
  }
```

### CAR features

| Feature | Name |
| --- | --- |
| [CAR-F01](spec/CAR-F01.md) | Career goals |
| [CAR-F02](spec/CAR-F02.md) | Skill gap view |
| [CAR-F03](spec/CAR-F03.md) | Career plan |
| [CAR-F04](spec/CAR-F04.md) | Career path explorer |
| [CAR-F05](spec/CAR-F05.md) | Readiness view |
| [CAR-F06](spec/CAR-F06.md) | Interview preparation |
| [CAR-F07](spec/CAR-F07.md) | Offer comparison |
| [CAR-F08](spec/CAR-F08.md) | Career assistant |
| [CAR-F09](spec/CAR-F09.md) | Outcome check-ins |

## MNT — Mentorship and guidance

MNT lets a person get time with someone who has done the thing they want to do, and lets that someone be found, respected and paid. It decides who may be a mentor, what may be offered, who booked what, whether a session took place and which refund case applies. PAY moves the money, PLT owns availability, calendars and rooms, MSG owns messages and TRS decides conduct cases. Mentoring here is career and learning guidance. It is not therapy, legal, medical, immigration or investment advice, and it never sells access to a job.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| MNT-B01 | A mentor is 18 or older, has passed the identity check (CRD-F05) and is approved by a named person before anyone can book. Approval is reviewed every 12 months (config). | A stranger is given trust and private information |
| MNT-B02 | Each listed expertise needs evidence at E2 or higher, or a verified experience entry. Two mentor kinds exist: `experienced` (at least 3 years in the field, config) and `near_peer` (did it recently, for example a graduate of the last 2 years). The kind is shown. | Near peers are useful when named honestly |
| MNT-B03 | A mentor may not give therapy, medical, legal, immigration, tax or investment advice as part of an offering, unless a verified licence for that service in that country is on record and the service is allowed by configuration (default: none). | Harm outside the mentor's competence |
| MNT-B04 | No offering may promise or sell a job, referral, interview, grade or certificate. | Reported as a common form of fraud; trust |
| MNT-B05 | A mentor declares employer, paid interests and products they sell. A booking is refused when the mentor is on the hiring team for an open application of the mentee, or grades the mentee's current course or test. The refusal says only "This mentor can't take this booking". | Conflict of interest without revealing who hires |
| MNT-B06 | An offering is free, or priced between INR 200 and INR 20,000 a seat (config). The mentor sets the price; the mentee sees the total with tax; the mentor sees commission and net amount. | Starting assumption for a fair range |
| MNT-B07 | A chosen slot is held for 10 minutes (config). A request that needs the mentor's answer holds it for 48 hours or until 24 hours before the start, whichever is first. An accepted paid request holds it for 24 hours for payment. A request that needs an answer is refused when the start is less than 24 hours away | A hold must not block a calendar for long |
| MNT-B08 | A payment that arrives after the hold ended confirms the booking if the slot is still free; otherwise it is refunded in full. | Slow payment methods are common |
| MNT-B09 | Defaults: 12 hours minimum notice, 10 minutes pause after each session, bookable 60 days ahead, 5 sessions a day (config). The mentor can change them. | Protects mentors from surprise and overload |
| MNT-B10 | The mentee may move a booking twice up to 24 hours before the start, to any free slot. The mentor can only propose other times; the mentee accepts, or cancels with a full refund. | The person who paid keeps the choice |
| MNT-B11 | Cancelling by the mentee: full refund until 24 hours before; 50% until 2 hours before; then none. Within 1 hour after booking and more than 2 hours before the start: full. The mentor may always give more. | Default rule of PAY-B25, plus a short time to correct a mistake (config) |
| MNT-B12 | Cancelling or not coming by the mentor: full refund at any time, and the mentee is offered the next free times. | Fault of the mentor |
| MNT-B13 | No-show: a person who has not joined 15 minutes after the start (config) while the other is present. Mentee absent: no refund, the mentor is paid. Both absent, or a room failure of more than 10 minutes: full refund or a free new time, by the mentee's choice. | Clear facts from room records |
| MNT-B14 | Two sessions missed or cancelled under 24 hours by the mentor in 30 days (config) stop new bookings until a named person decides, within 72 hours. Existing bookings stay, because this quality stop is not a safety stop (MNT-B20). | Same limit as the `mentor` capability |
| MNT-B15 | A mentee who misses 3 free sessions in 90 days can hold one open free booking at a time for 30 days (config). They are told why and until when. | Protects volunteers without shutting anyone out |
| MNT-B16 | Money is released by PAY 4 days after the session, after the 72-hour reporting window has closed. A problem reported within 72 hours after the end pauses the release until it is settled. If the parties do not settle, a named staff member decides a refund of 0 to 100% within 5 working days (config), gives both sides the reason, and either side can appeal. | PAY-B18 |
| MNT-B17 | Shared notes and actions belong to both parties. Private notes are seen by their writer only. Recording follows PLT-B40. | Trust in the conversation |
| MNT-B18 | Programme matching proposes with reasons, a person approves, and both people can refuse once each without a reason. Anyone can leave a programme or its matching at any time. | Matching people is a human decision |
| MNT-B19 | Mentoring for ages 13 to 17 takes place only inside a programme run by a verified institution, with guardian consent, a mentor who passed the further safeguarding check, a named supervisor who can join any session unannounced, platform rooms only, no exchange of contact details, and no private notes about the minor. No open discovery, payment or public review. Booking by a mentee under 18 is possible only inside such a programme, and only once the under-18 gates have passed | Shared age decision and safeguarding |
| MNT-B20 | A safeguarding report about a mentor stops all their sessions with minors and all new bookings at once. A named person with `mentorship.safeguarding.handle` decides within 72 hours. Without a decision the limit on bookings with adults ends after 72 hours; the block on sessions with minors stays until that person decides, and the safeguarding lead is alerted at 24 and 48 hours (config). This is the named exception to GEN-B26 and TRS-B01. A safety stop decided by a person, or a restriction of the mentor's account, cancels every future booking with a full refund. (pending child-safety lead and counsel confirmation) | Temporary protection, GEN-B26 |
| MNT-B21 | Only a mentee whose session took place can review it, within 14 days. The mentor can answer once. An average appears from 10 reviews; before that the texts are shown with "Too few reviews for an average". | Real experience only; privacy floor |
| MNT-B22 | Quality signals (missed and late sessions, response time, problems upheld, reviews) open a human review. They never remove a mentor or change list order in secret. | GEN-B25 |
| MNT-B23 | A group session needs its stated minimum of people 24 hours before. If it is not reached, the mentor chooses to hold it anyway or cancel with full refunds; without a choice it is cancelled. | Attendees learn it in time |
| MNT-B24 | An employer never sees that an employee booked a mentor outside its own programme. In its programme it sees participation and group figures, never notes. | ORG-B19 |

### Life cycles

Mentor (MNT-E01) and offering (MNT-E02). Prefixes in diagrams keep equal state names apart; the stored values have no prefix.

```mermaid
stateDiagram-v2
  state "Mentor profile" as mentor {
    [*] --> m_draft
    m_draft --> submitted
    submitted --> changes_requested
    changes_requested --> submitted
    submitted --> rejected
    rejected --> m_draft: after 30 days
    submitted --> approved
    approved --> m_paused: mentor pauses
    m_paused --> approved
    approved --> suspended: protective limit or decision
    m_paused --> suspended
    suspended --> approved: review clears
    approved --> m_closed
    m_paused --> m_closed
    suspended --> m_closed
  }
  state "Offering" as offer {
    [*] --> o_draft
    o_draft --> o_active
    o_active --> o_paused
    o_paused --> o_active
    o_active --> retired
    o_paused --> retired
  }
```

Booking (MNT-E03):

```mermaid
stateDiagram-v2
  [*] --> held: slot chosen
  [*] --> waitlisted: full group
  waitlisted --> held: seat offered
  waitlisted --> cancelled: by mentee
  waitlisted --> expired: session starts or is cancelled
  held --> expired: 10 minutes, or 12 hours for a waiting-list offer (30 minutes on the last day)
  held --> requested: offering needs an answer
  held --> awaiting_payment: paid, no answer needed
  held --> confirmed: free, no answer needed
  requested --> declined
  requested --> expired: no answer in time
  requested --> awaiting_payment: accepted, paid
  requested --> confirmed: accepted, free
  requested --> cancelled: by mentee
  awaiting_payment --> confirmed: order paid
  awaiting_payment --> expired
  expired --> confirmed: late payment, slot still free
  confirmed --> cancelled: by a party, both absent, technical fault, minimum missed or safety
  confirmed --> completed: session took place
  confirmed --> mentee_no_show
  confirmed --> mentor_no_show
  mentee_no_show --> completed: corrected
  mentor_no_show --> completed: corrected
```

Session (MNT-E04), programme (MNT-E06), participant (MNT-E09), match (MNT-E07) and review (MNT-E08):

```mermaid
stateDiagram-v2
  state "Session" as ses {
    [*] --> scheduled
    scheduled --> in_progress
    in_progress --> ended
    scheduled --> not_held
    scheduled --> s_cancelled
  }
  state "Programme" as prg {
    [*] --> p_draft
    p_draft --> open
    open --> matching
    matching --> running
    running --> p_closed
    open --> p_cancelled
    matching --> p_cancelled
    running --> p_cancelled
  }
  state "Participant" as par {
    [*] --> invited
    [*] --> joined: signs up
    invited --> joined
    invited --> r_declined
    joined --> left
    joined --> removed
  }
  state "Match" as mat {
    [*] --> proposed
    proposed --> approved: organizer
    proposed --> discarded
    approved --> active: both agree
    approved --> refused
    active --> ended
  }
  state "Review" as rev {
    [*] --> submitted
    submitted --> published
    submitted --> v_rejected
    published --> restricted: trust decision
    restricted --> published: reversed
    published --> withdrawn
  }
```

### MNT features

| Feature | Name |
| --- | --- |
| [MNT-F01](spec/MNT-F01.md) | Mentor profile and onboarding |
| [MNT-F02](spec/MNT-F02.md) | Mentor discovery |
| [MNT-F03](spec/MNT-F03.md) | Availability and booking |
| [MNT-F04](spec/MNT-F04.md) | Sessions and notes |
| [MNT-F05](spec/MNT-F05.md) | Mentorship programmes |
| [MNT-F06](spec/MNT-F06.md) | Group mentoring and office hours |
| [MNT-F07](spec/MNT-F07.md) | Feedback and safeguarding |
