# Learning features

This file specifies the Learning domain (LRN): finding a course, taking it, being assessed on it, teaching it, and running it for a cohort, an institution or an employer. Entities are in the [data part](../../02-architecture/data/learning.md), operations in the [API part](../../02-architecture/api/learning.md), screens in the [screen part](../../03-experience/screens/learning.md) and tasks in the [backlog part](../../05-project-management/backlog/learning.md).

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../GAP_REGISTER.md#5-proposed-product-behaviour).

## LRN — Learning

LRN exists so that a person can learn something and then show it. A course on its own is weak proof, so the domain separates three things that are often mixed: time spent, completion, and assessed work. LRN decides what a course contains, who is enrolled, how progress and completion are counted, and what an instructor may change while people are learning. It does not score tests (ASM), issue credentials (CRD), decide evidence levels (SKL), set prices or execute refunds (PAY), run meeting rooms (PLT) or keep student records (ORG).

Three design choices shape the rest of the file.

1. **One enrolment, several reasons for access.** A person has one enrolment in a course, with one or more access grants behind it: bought, free, assigned by an organization, aid, cohort, subscription or academic programme. Access lasts while one grant is open. A refund of a purchase therefore never removes access that an employer pays for, and progress is never duplicated.
2. **Learners are pinned to a version.** A published course version does not change under a learner in a way that alters what they must do. Small corrections flow in; larger changes are offered.
3. **Numbers that sell a course are computed, not written by the seller.** Effort, completion, update date and rating come from the platform, with the definition one click away.

### Business rules

Values marked (config) are starting assumptions that `TRS-F07` can change without a release. Unless a source is named, the reason is a product decision.

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| LRN-B01 | A course states 3 to 12 outcomes (config). Each outcome names an observable ability, links to at least one skill in the taxonomy and to at least one required lesson or graded item | An outcome that nothing teaches is a sales claim |
| LRN-B02 | Effort is a range in hours. It is the sum of media length, reading time at 200 words a minute (config) and the author's estimate for each task. When 30 learners (config) have completed, the measured middle half of their active time is shown beside it | Authors tend to understate effort; measured time corrects them |
| LRN-B03 | "Last updated" is the publication date of the newest minor or major version. A patch does not move it | Prevents cosmetic edits that make old material look new |
| LRN-B04 | Completion rate is enrolments completed divided by enrolments started, for enrolments started between 90 days and 15 months ago (config). Started means one required lesson completed. It appears only with at least 10 starters; otherwise "Not enough learners yet". Below 50 starters, 0% and 100% are shown as "under 10%" and "over 90%" | Privacy floor of the platform; exact extremes would reveal individuals |
| LRN-B05 | Catalogue order uses relevance, outcomes, language, quality status and freshness. A paid position is labelled "Promoted" and changes no other figure | Shared decision on paid placement |
| LRN-B06 | One enrolment exists for each person and course. A new reason for access adds a grant to it | Keeps progress and evidence in one place |
| LRN-B07 | Access ends when no grant is open. Progress, grades, notes and issued credentials stay readable to the learner; lessons do not | The person earned the record, not the content licence |
| LRN-B08 | LRN tells PAY the share of required items opened and completed. PAY alone decides and executes a refund. A completed course for which a certificate was issued is reported as fully used | One owner for refund policy |
| LRN-B09 | A version is a patch (wording, captions, links, media quality), minor (new optional items, clearer tasks) or major (required items, outcomes, pass marks, weights or completion rules). The system proposes the type from the difference; the author cannot choose a lower one | Stops a changed bargain from being called a typo |
| LRN-B10 | Patch and minor versions reach enrolled learners automatically. A major version is offered with a list of differences, and the learner chooses. The old version stays usable for 180 days (config) after the offer, or until a cohort that uses it ends, whichever is later. A safety or legal withdrawal ends it at once | A learner must be able to finish what they started |
| LRN-B11 | Progress follows an item's stable key across versions. A completed item stays completed unless its assessed content changed; then only that item reopens, and the earlier result stays in history | Avoids repeated work |
| LRN-B12 | A lesson completes by its type. Video or audio: 90% (config) of distinct seconds played, or the transcript read to the end. Reading: end reached and at least 30% (config) of the estimated time passed, or the learner's own confirmation after that time. Interactive: all required steps done. Download: file fetched and confirmed. Embedded page: confirmed by the learner. External tool: result received from the tool. Quiz: submitted once. Course test, assignment and project: their own pass rule | Each type gives a different quality of signal, and the record says which one was used |
| LRN-B13 | The server computes progress from played ranges. In any period it credits no more content time than clock time multiplied by 2 (the highest speed). Seeking, muted background tabs with playback stopped, and repeated ranges add nothing | Skipping to the end must not count |
| LRN-B14 | A lesson completed only by confirmation carries the basis "confirmed". It counts towards progress and never towards graded evidence | Honest record without blocking people who learn in other ways |
| LRN-B15 | A course is complete when every required item of the learner's version is complete and the weighted score of graded items reaches the pass mark. The default pass mark is 60% (config), and the author may set 50% to 90%. The rule is shown before enrolment | People should know the bargain before they accept it |
| LRN-B16 | Completion alone is reported to SKL as E1. Graded work is reported as E3 only when it was scored by ASM, by a named grader, or by calibrated peers and then confirmed by a named grader. Work marked by peers alone, by a tool or by confirmation stays E1 | Platform evidence scale |
| LRN-B17 | Every published video or audio lesson has captions in the spoken language and a transcript. Automatic captions count only after an author has reviewed and confirmed them. Images that carry meaning have alternative text | Condition of publishing, for access and for weak connections |
| LRN-B18 | Every quiz and course test is an ASM assessment. LRN stores only the reference, the weight and the last result | One engine for items, timing, scoring and integrity |
| LRN-B19 | A quiz is ungraded, with unlimited attempts and no weight. A course test is graded, with 3 attempts and 8 hours between them (config). The best score counts unless the course states "latest" or "average" before enrolment | Practice should be free of fear; graded items should not be guessed through |
| LRN-B20 | Late work follows the assignment's stated rule: no deadline; accepted until closing with no penalty; or 10 percentage points less for each started day, for at most 5 days (config). A 15-minute grace period (config) always applies. In self-paced courses the default is no deadline | Clear, bounded and the same for everyone |
| LRN-B21 | An extension is given by a named person, or automatically, once for each assignment, for 3 days (config) when the learner asks at least 24 hours before the deadline. An accommodation extension shows graders only the new date | Private reasons stay private |
| LRN-B22 | Peer review is double-blind. Each submission gets 3 reviews and each author gives 3 (config). Names stay hidden from both sides for good. Instructors see both | Reduces favour and retaliation |
| LRN-B23 | Before the first real review of an assignment a person scores 2 calibration samples. If both total scores are within 15 percentage points of the reference (config) their reviews carry weight 1, otherwise 0.5, and they see an explanation and may try again once | Makes reviewers comparable |
| LRN-B24 | The peer score is the weighted median for each rubric criterion. If the reviews of a criterion differ by more than 40 points of 100 (config), the submission goes to a named grader | One harsh or generous review should not decide |
| LRN-B25 | If a review is missing 5 days after assignment (config) it is given to another person. If fewer than 2 reviews exist 10 days after submission (config) the work goes to the instructor. If the instructor has not graded it after 7 more days (config) it is accepted without a score, its weight leaves the course score, and it gives no graded evidence. Work that waits for a named grader from the start follows the same times: it is due 10 days after submission (config) and, 7 days later (config), is accepted without a score. A capstone is never accepted without a score (LRN-B29): 17 days after submission (config) another grader named by the course staff takes it | A learner is never blocked by the silence of others |
| LRN-B26 | A similarity result is an indicator with the matched passages. It never changes a grade by itself. The learner sees it and can answer within 7 days (config); a named person decides and gives a reason; the decision can be appealed under TRS-F03 | Platform rule on integrity signals |
| LRN-B27 | A guided project belongs to the learner. It becomes a private draft in PRJ, and only the learner publishes it. The course is always named. Supplied material is marked, and material that the course may not share is left out | Learners must not present a template as their own design |
| LRN-B28 | A prerequisite is advice by default. A path may enforce one only with a stated reason, and always accepts E3 or E4 evidence of the same skill or an approved exemption instead | Do not make people relearn what they can prove |
| LRN-B29 | A path credential needs every required step and the capstone. Capstones are graded by a named person and are never `accepted_ungraded` | The capstone is the proof |
| LRN-B30 | A cohort has a minimum and a maximum size. If the minimum is not met 3 days before the start (config), the organizer starts anyway, moves the date or cancels. On a move or cancellation, learners choose between the new date, self-paced access and a refund request | Fair handling of cancellations |
| LRN-B31 | Attendance needs presence for 75% (config) of the held time. The host may correct a record with a reason for 7 days (config). Watching a recording is recorded separately as "watched later", and counts only if the course said so before enrolment | Attendance means something only if it is defined |
| LRN-B32 | A session may be recorded only if this was announced on its page before it began. Everyone sees a notice before joining and an indicator while recording. A person who does not agree joins with camera and microphone off, under a neutral name, and is left out of the published chat. Sessions with anyone aged 13 to 17 are not recorded. Recordings are removed 90 days after the cohort ends (config) | Consent has to be real, so refusing must not exclude |
| LRN-B33 | Notes are visible to nobody but the learner. Instructors, organizations and staff cannot open them; support access under TRS-F06 excludes them | People think freely only in private |
| LRN-B34 | Every co-author accepts a role and a revenue share in writing on the platform before the first sale. Shares are in steps of 0.01% and add up to 100%. A change needs the acceptance of every author whose share falls, and applies to later sales only. Commission, currency, tax and payout terms belong to PAY | Avoids disputes about money already earned |
| LRN-B35 | A first course and every major version need a quality review. A minor version of a course in good standing publishes after the automatic checks and may be sampled within 14 days (config). A patch publishes at once | Effort goes where the risk is |
| LRN-B36 | A reviewer decides on the first submission within 5 working days and on a resubmission within 2 (config). A reviewer may not review work of an organization or author with whom they share a course, employer or payout in the last 12 months. Every refused point cites the checklist item | Predictable and fair for instructors |
| LRN-B37 | A course review needs 25% (config) of the required items completed. One review exists per enrolment, it can be edited, and it shows the reviewer's progress at that time. Authors, co-authors and their organization's members cannot review. The average appears from 10 reviews | Ratings come from people who did the work |
| LRN-B38 | An early-warning signal uses only three facts: a missed date, days without progress against the learner's own plan, and a required course test with no attempt left. It is shown to the learner first; the teacher sees it 48 hours later (config) unless the learner turns sharing off or progresses. It is never used for grading, employment or discipline, and never uses camera, typing, location or message data. For ages 13 to 17 days without progress are not used | Support, not surveillance |
| LRN-B39 | An organization that assigns a course sees assignment, due date, started, completed with its date, and passed or not passed for a mandatory test. The learner is told this before starting. It does not see scores, answers, notes, questions, attempts, time of day, aid or the course choices a person made for themselves | Learning must not become employee monitoring |
| LRN-B40 | Credit, terms, transcripts and academic awards come from a verified institution named as the awarding body. TalentSphere never appears as awarding body, and no screen calls a platform certificate a degree or diploma | The platform has no authority to award academic qualifications |
| LRN-B41 | A credit record is never edited. A correction is a new record that names the one it replaces, the person and the reason | Academic records need a trail |
| LRN-B42 | Imported packages and external tools run on a separate origin without access to the session. They receive a course-specific pseudonymous ID, and a name or email only when the organization's registration states the need and the learner has seen the notice | Untrusted content must not reach accounts |
| LRN-B43 | Review cards return after 1, 3, 7, 21 and 60 days when answered correctly, and restart at 1 day when not (config). They change no grade, certificate or evidence | Practice loses its value when it is judged |
| LRN-B44 | Aid criteria, amount, number of places, deadline and decision date are published before applications open. A named person decides within 10 working days after the deadline (config) and every applicant gets an answer with a reason. The sponsor sees totals only, above the privacy floor. Aid is never shown on a profile, course list or certificate | Dignity and equal treatment |
| LRN-B45 | A withdrawn course takes no new learners. Current learners keep it for 12 months (config) unless law or safety forbids it; then PAY is told so that refunds can be made. A course that has had no instructor who can teach or grade it for 14 days (config) is withdrawn under this rule, and learners who can no longer finish it are offered a refund | People paid for access |
| LRN-B46 | The learning helper (PLT-F07) may explain a lesson, give examples and draft practice questions, with a label and links to the lesson. It is off in course tests, exams, peer reviews and any assignment marked "no AI help". It never grades | Platform AI policy |

### Life cycles

Course:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> published: first version published
  published --> sales_paused: author pauses or authors not agreed
  sales_paused --> published
  published --> withdrawn: author, trust or legal
  sales_paused --> withdrawn
  withdrawn --> archived: last access ended
  draft --> archived: draft discarded
  archived --> [*]
```

Course version:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submitted
  draft --> published: patch or minor passes checks
  in_review --> changes_requested
  in_review --> draft: author takes it back
  changes_requested --> in_review: resubmitted
  in_review --> approved
  in_review --> rejected
  approved --> published
  published --> superseded: newer version published
  superseded --> retired: support period over
  published --> retired: course archived
  rejected --> [*]
  retired --> [*]
```

Enrolment. The status describes the learner's result; `access_state` (open or ended) describes access and moves independently.

```mermaid
stateDiagram-v2
  [*] --> active: first grant opened
  active --> completed: completion rule met
  active --> withdrawn: learner leaves
  withdrawn --> active: enrols again
  completed --> active: completion revoked after review
```

Submission:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted
  submitted --> in_peer_review: peer reviewed task
  submitted --> in_grading: graded by a named person
  in_peer_review --> in_grading: reviews missing or far apart
  in_peer_review --> graded
  in_grading --> held: similarity needs a decision
  held --> in_grading: decided
  in_grading --> graded
  in_grading --> accepted_ungraded: nobody graded in time, never a capstone
  graded --> returned: resubmission allowed
  returned --> submitted
  graded --> in_grading: regrade accepted
```

Peer review, cohort, live session and quality review:

```mermaid
stateDiagram-v2
  state "Peer review" as PR {
    [*] --> assigned
    assigned --> in_progress
    in_progress --> submitted
    assigned --> expired
    in_progress --> expired
    assigned --> handed_back: reviewer cannot judge
    in_progress --> handed_back
    submitted --> discarded: abusive or empty
  }
  state "Cohort" as CO {
    [*] --> planned
    planned --> open: enrolment opens
    open --> running: start date, and minimum met or organizer starts anyway
    open --> cancelled
    planned --> cancelled
    running --> cancelled: stopped with a reason
    running --> ended
  }
  state "Live session" as LS {
    [*] --> scheduled
    scheduled --> live
    live --> finished
    scheduled --> called_off
  }
  state "Quality review" as QR {
    [*] --> queued
    queued --> claimed
    claimed --> queued: released
    claimed --> decided
    queued --> dropped: author takes it back
    claimed --> dropped: author takes it back
  }
```

Stored values for the last two diagrams are `scheduled`, `live`, `ended`, `cancelled` for a live session and `queued`, `claimed`, `decided`, `cancelled` for a quality review. A peer review that is handed back is stored as `returned`. The diagram uses other words only because state names must be unique in one drawing.

Learning path, academic programme and aid:

```mermaid
stateDiagram-v2
  state "Learning path" as LP {
    [*] --> path_draft
    path_draft --> path_in_review
    path_in_review --> path_draft: changes requested
    path_in_review --> path_published
    path_published --> path_retired
  }
  state "Academic programme" as AP {
    [*] --> prog_draft
    prog_draft --> prog_submitted
    prog_submitted --> prog_draft: returned
    prog_submitted --> prog_approved: institution approver
    prog_approved --> prog_active: term opens
    prog_active --> prog_closed
  }
  state "Aid award" as AA {
    [*] --> aid_submitted
    aid_submitted --> aid_approved
    aid_submitted --> aid_declined
    aid_submitted --> aid_withdrawn
    aid_approved --> aid_expired: not used in time
    aid_approved --> aid_ended: course finished
  }
```

Stored values omit the prefixes `path_`, `prog_` and `aid_`.

Permission names below are defined in [access control](../../02-architecture/ACCESS_CONTROL.md#88-learning-lrn). "Course staff" means the course's authors, graders and hosts within the scope of their grant.

### LRN-F01 Course catalogue and discovery

The catalogue competes with sites where every course claims to be the best. Its value is that figures are comparable and that "we do not know yet" is an allowed answer.

| Aspect | Specification |
| --- | --- |
| Objective | Help a person find the shortest honest route to a skill and compare options on equal facts |
| Users | Learners; visitors; people sent by a career plan (CAR) |
| User story | LRN-F01.U1 As a learner, I want to filter courses by skill, language, effort, price and proof, so that I look only at those that fit me.<br>LRN-F01.U2 As a career switcher, I want to compare up to four courses side by side, so that I choose on facts.<br>LRN-F01.U3 As a person with little data, I want to know the download size before I start, so that I can plan |
| Preconditions | At least one course is `published`. No sign-in needed |
| Trigger | Opening the catalogue, a search from any page, or a link from a gap in a career plan |
| Main flow | 1. The person enters words or picks a skill.<br>2. The system lists courses and paths with their facts.<br>3. The person filters and sorts.<br>4. The person marks 2 to 4 courses and opens the comparison.<br>5. The person opens a course page |
| Alternative flows | From a gap: the skill filter is set and a line says why the list is shown. No result: the system names the filter that removes most results and offers the nearest skill in the taxonomy |
| Result | A course is chosen, or the search is saved through PLT-F03 |
| Rules | LRN-B02, LRN-B03, LRN-B04, LRN-B05, LRN-B37 |
| Input | Words, skill, language, level, effort range, price range, format, provider type, caption language, graded proof, credit-bearing, updated after |
| Output | Result cards; comparison table; reason for each promoted or recommended position |
| Permissions | Public. Personal reasons only when signed in with consent for recommendations |
| Validation | Words up to 100 characters; effort 0 to 1,000 hours; comparison 2 to 4 items |
| Errors | Search service down: a list by skill is shown with a notice. A course withdrawn since listing: "No longer offered" |
| Edge cases | New course without figures; a price in another currency is shown in the seller's currency and marked, never converted silently; a course in two languages is one result with a language choice |
| Depends on | PLT-F03; SKL-F01 |
| Integrations | INT-41, INT-16, INT-43; publishes LRN-V01 and LRN-V07 |
| Screens / Data / API | LRN-S01, LRN-S02, LRN-S03 / LRN-E01, LRN-E02, LRN-E10, LRN-E15 / LRN-P01, LRN-P02, LRN-P05 |

| ID | The system must |
| --- | --- |
| LRN-F01.R1 | Return courses and paths filtered by any combination of the input filters, sorted by relevance, newest update, effort, price or rating |
| LRN-F01.R2 | Show on every card: title, provider, main outcome, effort range, price or "Free", spoken language, caption languages, last-updated date, completion rate or "Not enough learners yet", and rating or "No rating yet" |
| LRN-F01.R3 | Link each computed figure to a one-paragraph definition and its period |
| LRN-F01.R4 | Label paid positions "Promoted" in text, limit them to 1 in every 10 results (config), and leave all their figures unchanged |
| LRN-F01.R5 | Compare 2 to 4 courses by outcomes, skills covered, effort, graded work, evidence level it can give, language, price, access length, last update, completion rate and rating |
| LRN-F01.R6 | Show the total media size in each offered quality on the comparison and course page |
| LRN-F01.R7 | Remove a withdrawn course from results within 10 seconds, and a sales-paused course from promoted positions at once |
| LRN-F01.R8 | Return to CAR at most 5 options for a skill (config), graded proof first, at least one free option when one exists, and no promoted position |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F01.A1 | Given 3 courses of which 1 has Hindi captions, when the person filters by Hindi captions, then only that course is listed | LRN-F01.T1 | integration |
| LRN-F01.A2 | Given a course with 9 starters in the period, when its card is shown, then it says "Not enough learners yet" and the API returns no number | LRN-F01.T2 | API |
| LRN-F01.A3 | Given a promoted course, when the list is read by a screen reader, then "Promoted" is announced with its title | LRN-F01.T3 | accessibility |
| LRN-F01.A4 | Given a patch published today and a minor version published in June, when the card is shown, then "last updated" shows June | LRN-F01.T4 | unit |
| LRN-F01.A5 | Given a course withdrawn by trust staff, when 10 seconds have passed, then it is absent from search and its old address explains that it is no longer offered | LRN-F01.T5 | E2E |
| LRN-F01.A6 | Given the search service is unavailable, when the catalogue opens, then a list by skill is shown with a notice | LRN-F01.T6 | integration |

### LRN-F02 Course page and enrolment

| Aspect | Specification |
| --- | --- |
| Objective | Let a person judge a course before paying, and give access exactly once for the right reason |
| Users | Learners; learning administrators who assign courses; sponsors |
| User story | LRN-F02.U1 As a learner, I want to see outcomes, requirements, assessed work, price and refund terms on one page, so that nothing surprises me later.<br>LRN-F02.U2 As a learner, I want to try sample lessons, so that I can judge the teaching.<br>LRN-F02.U3 As an employee, I want an assigned course to appear ready to start, so that I do not pay for it |
| Preconditions | Course `published`. Enrolment needs a signed-in person who meets the age and region rules |
| Trigger | "Enrol", an assignment (ORG-V04), an approved aid award, or a cohort place |
| Main flow | 1. The person reads the page and samples a lesson.<br>2. The person selects self-paced or a cohort.<br>3. The system shows what they will get: version, access length, certificate, evidence level, completion rule.<br>4. Free: the system enrols. Paid: PAY checkout opens.<br>5. On PAY-V01 the system opens a grant and starts the enrolment.<br>6. The person lands on the first lesson |
| Alternative flows | Already enrolled: the button says "Continue". Prerequisite not proven: advice and "Enrol anyway". Assigned: no checkout; an earlier personal enrolment is linked only after the learner agrees. Aid available: link to the application. Subscription includes the course: "Included in your plan" |
| Result | One `active` enrolment pinned to the current version with an open grant; LRN-V02 |
| Rules | LRN-B01, LRN-B06, LRN-B07, LRN-B08, LRN-B10, LRN-B15, LRN-B28, LRN-B39, LRN-B45 |
| Input | Course, cohort (optional), source, order reference for paid access |
| Output | Enrolment, confirmation, receipt by PAY |
| Permissions | Page: public. Enrol: `learning.enrolment.create`. Assign: `organizations.training.assign`. Add or move: `learning.enrolment.manage` |
| Validation | Course accepts learners; cohort has a place; region allowed; one enrolment for each person and course |
| Errors | Payment pending: "Your payment is being confirmed. You will get access as soon as it is." Cohort full: the next dates and a self-paced option. Sales paused: "This course is not taking new learners now" |
| Edge cases | Paid twice in two tabs: one grant, and the second order goes to PAY for refund. Refund while another grant is open: access stays. Leaving and returning: old progress returns. Leaving an employer: that grant closes; certificates and evidence stay. Aged 13 to 17: free, school or guardian enrolments only; a paid course says "Ask your guardian" |
| Depends on | LRN-F01; PAY-F02 |
| Integrations | INT-28, INT-27, INT-39; consumes PAY-V01, PAY-V02, PAY-V03, ORG-V04, ORG-V02, ORG-V03; publishes LRN-V02; INT-36 |
| Screens / Data / API | LRN-S03, LRN-S04, LRN-S05 / LRN-E01, LRN-E02, LRN-E05 / LRN-P02, LRN-P06, LRN-P07, LRN-P08, LRN-P09, LRN-P10 |

| ID | The system must |
| --- | --- |
| LRN-F02.R1 | Show on the course page: outcomes with their lessons and tasks, requirements, outline with lesson types and lengths, graded items with weights, completion rule, evidence level, instructor, price, access length, refund terms from PAY, last update, version notes, completion rate and reviews |
| LRN-F02.R2 | Offer at least 1 sample lesson, or 5% of the content time if that is more (config), without enrolment |
| LRN-F02.R3 | Create at most one enrolment for each person and course, and add a further grant when a new source arrives |
| LRN-F02.R4 | Open a purchase grant only after PAY-V01, never from the browser's return address |
| LRN-F02.R5 | Close a purchase grant within 60 seconds of PAY-V02 and end access only if no other grant is open |
| LRN-F02.R6 | Keep grades, notes, completion and credentials readable after access has ended |
| LRN-F02.R7 | Start an assigned enrolment within 5 minutes of ORG-V04 and tell the learner who assigned it, the due date and what the organization can see |
| LRN-F02.R8 | Let the learner leave at any time, state what stays, and restore progress when they return |
| LRN-F02.R9 | Show an enrolled learner a new major version with the differences, what carries over and the date on which support of their version ends |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F02.A1 | Given a paid order, when PAY-V01 is delivered three times, then one enrolment with one purchase grant exists | LRN-F02.T1 | integration |
| LRN-F02.A2 | Given an enrolment with a purchase grant and an organization grant, when the order is refunded, then the lessons stay open | LRN-F02.T2 | integration |
| LRN-F02.A3 | Given only a purchase grant, when the order is refunded, then lessons answer "access ended" and notes and grades still open | LRN-F02.T3 | E2E |
| LRN-F02.A4 | Given a paid course, when a person asks the enrolment operation for free access, then it answers 402 and no enrolment exists | LRN-F02.T4 | security |
| LRN-F02.A5 | Given a cohort with one place, when two people enrol at the same moment, then one gets it and the other sees the next dates | LRN-F02.T5 | integration |
| LRN-F02.A6 | Given a learner on version 2.0, when 3.0 is published, then the learner stays on 2.0 until they accept the offer | LRN-F02.T6 | E2E |
| LRN-F02.A7 | Given a learner who deletes their account, when erasure has run, then the enrolment has no personal data and the completion rate of past periods is unchanged | LRN-F02.T7 | integration |

### LRN-F03 Learning player

| Aspect | Specification |
| --- | --- |
| Objective | Let a person learn on any device and connection, and record progress that means something |
| Users | Enrolled learners; visitors for sample lessons |
| User story | LRN-F03.U1 As a learner, I want to continue where I stopped on another device, so that short sessions add up.<br>LRN-F03.U2 As a person who cannot or does not want to watch video, I want the transcript to count as fully as the video, so that I can complete the course.<br>LRN-F03.U3 As a commuter, I want lessons offline, so that a weak connection does not stop me |
| Preconditions | Open access, or a sample lesson |
| Trigger | Opening a course or a lesson |
| Main flow | 1. The system opens the last position.<br>2. The learner plays, reads or works through the lesson.<br>3. The player sends played ranges or steps every 15 seconds and on pause.<br>4. The server credits progress and marks the lesson complete when its rule is met.<br>5. The outline updates and the next lesson is offered |
| Alternative flows | Reading: scroll to the end, or confirm. Download: fetch and confirm. Embedded page: opens in a sandboxed frame or a new tab, then confirm. External tool: launch and wait for its result. Offline: events are stored and sent later with their times |
| Result | Lesson progress with status, basis and position; the enrolment's progress share |
| Rules | LRN-B10, LRN-B11, LRN-B12, LRN-B13, LRN-B14, LRN-B17, LRN-B42, LRN-B46 |
| Input | Play, pause, seek, speed, quality and caption choice; read position; confirmations |
| Output | Media stream, captions, transcript, files, progress |
| Permissions | The learner for their enrolment; course staff and reviewers in preview, which records no progress |
| Validation | Ranges inside the media length; clock time against credited time; lesson belongs to the learner's version |
| Errors | Media not ready: "This video is still being prepared", with the transcript. Expired media address: renewed silently. Connection too slow: quality drops one step and the player says so once |
| Edge cases | Two devices at once: ranges are merged and the later position wins. Device clock changed: offline credit is limited by server time between download and upload. A patch replaces a lesson: completion stays. Speed 3x: allowed, credited as 2x |
| Depends on | LRN-F02; PLT-F06; PLT-F08 for offline |
| Integrations | PLT-F06 for renditions and signed addresses; INT-52 for external tools; INT-42 for the learning helper |
| Screens / Data / API | LRN-S06 / LRN-E03, LRN-E04, LRN-E05, LRN-E06 / LRN-P08, LRN-P11, LRN-P12, LRN-P13, LRN-P14 |

Lesson types: `video`, `audio`, `reading`, `interactive`, `download`, `embedded`, `external_tool`, `quiz`, `test`, `assignment`, `project`, `live`.

| ID | The system must |
| --- | --- |
| LRN-F03.R1 | Resume at the last position on any device, within 5 seconds of the point where the learner stopped |
| LRN-F03.R2 | Offer speed 0.5x to 3x, quality choice including audio only, captions, a searchable transcript with time links, and full keyboard control |
| LRN-F03.R3 | Compute video progress from distinct played seconds and refuse credit above 2 times the elapsed clock time |
| LRN-F03.R4 | Complete a video lesson when 90% (config) has been played or when its transcript has been read to the end with the reading-time floor |
| LRN-F03.R5 | Record for each completed lesson the basis: `measured`, `confirmed`, `assessed`, `tool_reported` or `waived` |
| LRN-F03.R6 | Never lose reported progress: events carry an ID, repeats are ignored, and offline events are accepted for 30 days |
| LRN-F03.R7 | Show progress as items and remaining time, for example "7 of 12 required items, about 3 hours left" |
| LRN-F03.R8 | Allow lessons marked offline-capable to be stored on the device, encrypted for the app, and expire them 30 days (config) after the last connection |
| LRN-F03.R9 | Run embedded and interactive content on a separate origin with no access to the session, camera, microphone or location |
| LRN-F03.R10 | Give media addresses that work for one learner and for at most 4 hours (config) |
| LRN-F03.R11 | Let a learner report a problem with a lesson, and show it to the course staff with the lesson version (GAP-489) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F03.A1 | Given a 10-minute video, when the learner seeks to the last 30 seconds and plays to the end, then 5% is credited and the lesson is not complete | LRN-F03.T1 | integration |
| LRN-F03.A2 | Given a client that reports 10 played minutes after 1 minute of clock time, when the server receives it, then at most 2 minutes are credited | LRN-F03.T2 | security |
| LRN-F03.A3 | Given a learner who uses the transcript only, when they reach its end after the time floor, then the lesson completes with the basis `measured` | LRN-F03.T3 | accessibility |
| LRN-F03.A4 | Given the same event sent twice, when both are processed, then progress changes once | LRN-F03.T4 | integration |
| LRN-F03.A5 | Given a lesson finished offline, when the device reconnects after 2 days, then the lesson is complete with the original date | LRN-F03.T5 | E2E |
| LRN-F03.A6 | Given a person without access, when they request a paid lesson by its ID, then the answer is 404 and no media address is returned | LRN-F03.T6 | security |
| LRN-F03.A7 | Given the keyboard only, when the learner plays, changes speed, opens captions and moves on, then each action works and focus stays visible | LRN-F03.T7 | accessibility |
| LRN-F03.A8 | Given a lesson, when the learner reports a broken video, then the course staff see it with the lesson version | LRN-F03.T8 | E2E |

### LRN-F04 Quizzes and knowledge checks

A quiz (ungraded) and a course test (graded) are normal ASM assessments with a small wrapper. A second, simpler tool here would split item quality, accessibility and integrity work in two.

| Aspect | Specification |
| --- | --- |
| Objective | Tell the learner what they have and have not understood, soon after learning it |
| Users | Learners; instructors who place quizzes |
| User story | LRN-F04.U1 As a learner, I want an explanation for each answer and a link to the lesson, so that I can close the gap.<br>LRN-F04.U2 As an instructor, I want to place a check from my question bank after a lesson, so that I see what is not understood |
| Preconditions | An ASM assessment version is linked to a lesson of the type `quiz` or `test`; the learner has access |
| Trigger | Opening the lesson, or a check placed at a time mark in a video |
| Main flow | 1. The system shows purpose, number of questions, time limit, attempts left and whether it counts.<br>2. LRN asks ASM to start an attempt.<br>3. The learner answers in the ASM delivery component inside the player.<br>4. ASM evaluates and publishes ASM-V02.<br>5. LRN applies the course rule, stores the result and completes the lesson if the rule is met.<br>6. Feedback shows explanations and lesson links |
| Alternative flows | A check in a video pauses it and can be skipped if optional. Written answers wait for a grader. Last attempt failed: suggested lessons and the way to ask the instructor for one more attempt |
| Result | Latest and counted result on the lesson progress |
| Rules | LRN-B15, LRN-B18, LRN-B19, LRN-B46 |
| Input | Answers, handled by ASM |
| Output | Score, pass state, explanation by question, lesson links |
| Permissions | The learner for their own attempt. Course staff with `learning.learner.read` see results; item content follows ASM permissions |
| Validation | LRN checks attempts and waiting time before the start; ASM checks timing and answers |
| Errors | ASM not available: "The quiz cannot start now. Your attempt was not used." Connection lost: ASM autosave continues the attempt |
| Edge cases | The learner opens the next lesson before the result arrived: LRN asks ASM directly. A voided attempt (ASM-V03) stops counting and progress is recalculated. A corrected question leads to rescoring; the learner keeps a pass already shown. Extra time for an accommodation comes from ASM |
| Depends on | LRN-F03; ASM-F05, ASM-F06, ASM-F07 |
| Integrations | INT-10; consumes ASM-V01, ASM-V02, ASM-V03 |
| Screens / Data / API | LRN-S07 / LRN-E04, LRN-E06 / LRN-P11, LRN-P14 |

| ID | The system must |
| --- | --- |
| LRN-F04.R1 | Start quizzes and course tests only through the ASM interface and store no question, answer or key in LRN |
| LRN-F04.R2 | Show before the start: number of questions, time limit, attempts left, weight, pass mark and which aids are allowed |
| LRN-F04.R3 | Give unlimited attempts for a quiz, and for a course test 3 attempts with 8 hours between them (config) |
| LRN-F04.R4 | Apply the stated rule (best, latest or average) and update lesson and course progress within 10 seconds of ASM-V02 |
| LRN-F04.R5 | Show the explanation and a link to the related lesson after submission; for a course test, correct answers appear only when no attempt is left or the test is passed |
| LRN-F04.R6 | Use no attempt when the start fails for a technical reason |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F04.A1 | Given a course test with attempts of 75% and then 40%, rule "best" and pass mark 70%, when progress is read, then the test is passed with 75% | LRN-F04.T1 | integration |
| LRN-F04.A2 | Given an attempt 1 hour ago, when the learner starts again, then the system refuses and shows the time from which it is possible | LRN-F04.T2 | API |
| LRN-F04.A3 | Given ASM-V02 delivered twice, when it is processed, then one result is stored | LRN-F04.T3 | integration |
| LRN-F04.A4 | Given an attempt voided after completion of the course, when the rule is no longer met, then learner and instructor are told and a named person decides before any certificate is withdrawn | LRN-F04.T4 | integration |
| LRN-F04.A5 | Given a failed course test with attempts left, when feedback is shown, then explanations of weak areas appear without the correct options | LRN-F04.T5 | UI |

### LRN-F05 Assignments and peer review

Peer review makes graded work possible at low prices, and fails when peers disappear. The fallback in LRN-B25 is therefore part of the feature and not an operational detail.

| Aspect | Specification |
| --- | --- |
| Objective | Assess real work with a clear rubric, useful feedback and an end date that does not depend on others |
| Users | Learners as authors and reviewers; instructors, faculty and teaching assistants as graders |
| User story | LRN-F05.U1 As a learner, I want to see the rubric before I start, so that I know what good means.<br>LRN-F05.U2 As a reviewer, I want calibration samples, so that I judge fairly.<br>LRN-F05.U3 As an instructor, I want a queue sorted by waiting time, so that nobody waits too long.<br>LRN-F05.U4 As a learner, I want to answer a similarity finding, so that I am heard before a decision |
| Preconditions | Published assignment with rubric; learner has access; a reviewer has submitted their own work first |
| Trigger | Opening the assignment; submitting; a review being assigned |
| Main flow | 1. The learner reads task, rubric, due date, late rule, AI rule and grading method.<br>2. The learner works; the draft saves itself.<br>3. The learner confirms authorship and submits.<br>4. The system scans files and runs the similarity check if the task uses it.<br>5. Peer path: the learner calibrates, gives 3 reviews and receives 3.<br>6. The system combines the reviews; a grader handles disagreement.<br>7. The learner reads scores by criterion and comments, and rates the usefulness of each review |
| Alternative flows | Grading by a named person: straight to the queue, with the times of LRN-B25. Resubmission allowed: `returned`, then a new submission. Team work: one submission lists its members, and each confirms their part; an unconfirmed part does not block submitting. Extension: asked for on the assignment page |
| Result | Grade by criterion with grader type, or `accepted_ungraded`; progress updated |
| Rules | LRN-B16, LRN-B20, LRN-B21, LRN-B22, LRN-B23, LRN-B24, LRN-B25, LRN-B26, LRN-B46 |
| Input | Text, files, links, declaration of sources and AI use; review scores and comments; grade |
| Output | Grade, comments, similarity indicator, decision reasons |
| Permissions | `learning.submission.create`; `learning.peer_review.create` for assigned work; `learning.submission.grade`; `learning.grade.change` for a released grade |
| Validation | Text up to 50,000 characters; up to 10 files of 100 MB (config); every criterion scored; review comment of at least 40 characters |
| Errors | File fails the safety scan: the file is named, others are kept. After the last date: "Closed on 12 March. You can ask for an extension." Reviewer writes their own name in a comment: warning before sending |
| Edge cases | Few peers: fallback times apply. Author withdraws while under review: reviews already given still count for the reviewers. Reviewer recognizes the author: "I know whose work this is" returns it without penalty. Empty or copied reviews are discarded and replaced. Reviewer restricted: open reviews go to others |
| Depends on | LRN-F03; ASM-F07 (rubric component); PLT-F06 |
| Integrations | INT-05; PLT-V01 for file scans; similarity service behind an LRN adapter; TRS-F03 for appeals |
| Screens / Data / API | LRN-S08, LRN-S09, LRN-S21, LRN-S28 / LRN-E07, LRN-E08, LRN-E09 / LRN-P15, LRN-P16, LRN-P17, LRN-P18, LRN-P19, LRN-P20, LRN-P21, LRN-P22, LRN-P23, LRN-P24, LRN-P59 |

| ID | The system must |
| --- | --- |
| LRN-F05.R1 | Show rubric, due date in the learner's time zone, late rule, grading method, AI rule and use of similarity checks before the learner starts |
| LRN-F05.R2 | Freeze a submission at the moment of submitting and give a receipt with time and file hashes |
| LRN-F05.R3 | Apply the late rule to the server's receipt time after the 15-minute grace period, counting days from the due time, and show the deduction as a separate line |
| LRN-F05.R4 | Remove author names, pictures and file metadata from what reviewers see, and never show either side the other's name |
| LRN-F05.R5 | Never assign a review of one's own or a team member's work, or of a person whom either side has blocked |
| LRN-F05.R6 | Require 2 calibration samples and weight reviews as LRN-B23 states |
| LRN-F05.R7 | Compute the peer score as the weighted median by criterion, and send differences above 40 points to a named grader |
| LRN-F05.R8 | Reassign, escalate and finally accept without a score at the times of LRN-B25, for peer reviewed work and for work graded by a named person, but never a capstone, which goes to another named grader; tell the learner at each step what happens next |
| LRN-F05.R9 | Present similarity as matched passages with sources and the sentence "This is an indicator, not a finding", and block a penalty until the learner has answered or 7 days have passed |
| LRN-F05.R10 | Keep every grade change with grader, time and reason, and allow one regrade request within 14 days (config) |
| LRN-F05.R11 | Accept a complete team submission when some members have not confirmed their part, mark those parts "not confirmed", and give evidence from it only to members who confirm before the end of 48 hours (config) after the deadline, or after submitting when the task has none |
| LRN-F05.R12 | Let a person listed on a team submission decline or remove their name, and tell the submitter and the grader (GAP-491) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F05.A1 | Given a deadline of 18:00 and the 10-point rule, when work arrives at 18:14, then nothing is deducted; when it arrives at 18:20, then 10 points are deducted and shown | LRN-F05.T1 | unit |
| LRN-F05.A2 | Given three peer scores of 80, 78 and 20 for one criterion, when they are combined, then the submission goes to a named grader | LRN-F05.T2 | unit |
| LRN-F05.A3 | Given only 1 review after 10 days and no grade 7 days later, when the timer runs, then the work is `accepted_ungraded`, the course can be completed and no E3 claim is sent for it | LRN-F05.T3 | integration |
| LRN-F05.A4 | Given a reviewer who reads the assigned work through the API, then the answer contains no author ID, name or original file name | LRN-F05.T4 | security |
| LRN-F05.A5 | Given a similarity indicator of 85%, when a grader applies a penalty before the learner answered and before 7 days, then the action is refused | LRN-F05.T5 | API |
| LRN-F05.A6 | Given two graders with the same submission open, when both save, then the second sees the first grade and chooses | LRN-F05.T6 | integration |
| LRN-F05.A7 | Given a person without the grading permission in this course, when they open the queue, then they get "not found" | LRN-F05.T7 | security |
| LRN-F05.A8 | Given a reviewer who hands work back because they know the author, then the review is `returned`, another person gets the work and the reviewer is not marked as late | LRN-F05.T8 | integration |
| LRN-F05.A9 | Given a task graded by a named person and no grade 17 days after submission, when the timer runs, then it is `accepted_ungraded`, its weight leaves the score and the course can be completed | LRN-F05.T9 | integration |
| LRN-F05.A10 | Given a capstone with no grade 17 days after submission, when the timer runs, then it is not `accepted_ungraded` and another grader named by the course staff has it | LRN-F05.T10 | integration |
| LRN-F05.A11 | Given a course whose only instructor has been restricted for 14 days, when the timer runs, then it is withdrawn under LRN-B45 and each learner who can no longer finish is offered a refund | LRN-F05.T11 | integration |
| LRN-F05.A12 | Given a team of 4 with one unconfirmed part, when the lead submits before the deadline, then the submission is received and that member gets no evidence until they confirm | LRN-F05.T12 | integration |
| LRN-F05.A13 | Given a team submission that lists a person, when they say they did not take part, then their name is removed and both are told | LRN-F05.T13 | security |

### LRN-F06 Guided projects

| Aspect | Specification |
| --- | --- |
| Objective | End learning with something the person made and can show |
| Users | Learners; instructors; employers later, through the portfolio |
| User story | LRN-F06.U1 As a learner, I want steps with checks and hints, so that I finish a real piece of work.<br>LRN-F06.U2 As a learner, I want the result as a draft in my portfolio, so that I do not describe it twice |
| Preconditions | Access to a course with a `project` lesson |
| Trigger | Opening the project lesson |
| Main flow | 1. The learner reads the brief, the supplied material and what the result will prove.<br>2. The learner works through steps; each has a goal, a check and up to 3 hints.<br>3. The learner adds results: files, links, text.<br>4. The learner describes which decisions were their own.<br>5. The learner completes the project; a graded project goes to grading as in LRN-F05.<br>6. LRN publishes LRN-V04 and PRJ creates a private draft that the learner may edit and publish |
| Alternative flows | Code or SQL steps use ASM-F02 and ASM-F03. Team project: roles come from PRJ-F05 from R3. The learner deleted the draft: it is made again only on request from the course |
| Result | Project completed; private draft in PRJ; evidence by LRN-B16 |
| Rules | LRN-B16, LRN-B27, LRN-B46 |
| Input | Step confirmations, files, links, reflection |
| Output | Step state, automatic check results, draft project |
| Permissions | The learner only; graders after completion |
| Validation | All required steps done; at least one result; reflection 100 to 3,000 characters |
| Errors | A step check cannot run: "We could not check this step. You can continue"; in a graded project a person looks at it |
| Edge cases | A learner presents someone else's result: report through TRS, and evidence is withdrawn after a decision. Material changes in a new version: the learner keeps the old material |
| Depends on | LRN-F03; PRJ-F01; ASM-F03 for code steps |
| Integrations | INT-06, INT-05; publishes LRN-V04 |
| Screens / Data / API | LRN-S10, LRN-S21 / LRN-E04, LRN-E06, LRN-E08 / LRN-P11, LRN-P25, LRN-P26 |

| ID | The system must |
| --- | --- |
| LRN-F06.R1 | Present a project as 3 to 20 steps, each with a goal, an acceptance check (automatic or by the learner) and optional hints |
| LRN-F06.R2 | Save results and step state continuously, and let the learner work outside the platform and return |
| LRN-F06.R3 | List supplied material apart from the learner's own files, and pass on to PRJ only files that the course may share |
| LRN-F06.R4 | Publish LRN-V04 once for each completed project, after grading if it is graded, so that PRJ holds one private draft |
| LRN-F06.R5 | Never publish, share or announce the project itself |
| LRN-F06.R6 | Claim E3 only for a project scored by a named grader or by ASM checks that cover the outcome; otherwise E1 |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F06.A1 | Given a completed project, when LRN-V04 is delivered twice, then PRJ holds one private draft that names the course | LRN-F06.T1 | integration |
| LRN-F06.A2 | Given a required step that is open, when the learner completes the project, then the system names the step and publishes nothing | LRN-F06.T2 | API |
| LRN-F06.A3 | Given a supplied dataset that may not be shared, when the draft opens, then the dataset is absent and a note says so | LRN-F06.T3 | E2E |
| LRN-F06.A4 | Given an ungraded project, when evidence is recorded, then its level is E1 | LRN-F06.T4 | integration |
| LRN-F06.A5 | Given another signed-in person, when they request the project, then they get "not found" | LRN-F06.T5 | security |

### LRN-F07 Learning paths and specializations

| Aspect | Specification |
| --- | --- |
| Objective | Order several courses towards one result without making people repeat what they can prove |
| Users | Learners; instructors, institutions and learning administrators as path authors |
| User story | LRN-F07.U1 As a learner, I want to see the whole route with time and cost, so that I can decide before the first course.<br>LRN-F07.U2 As an experienced person, I want proven skills to count, so that I start where I am.<br>LRN-F07.U3 As an institution, I want a capstone at the end, so that the credential proves ability |
| Preconditions | Path published; its courses published |
| Trigger | "Start path", or an assignment by an organization |
| Main flow | 1. The learner reads steps, prerequisites, effort and price.<br>2. The system marks steps already met by completed courses or evidence.<br>3. The learner starts; each course gets its own enrolment when opened.<br>4. The learner completes the steps, then the capstone.<br>5. A named grader scores the capstone.<br>6. CRD issues the path credential |
| Alternative flows | Choice step: "2 of these 4 courses". Exemption: the learner sends evidence and a named person decides. Bundle price: one order, several grants, by PAY |
| Result | Path enrolment `completed`; credential issued by CRD |
| Rules | LRN-B06, LRN-B10, LRN-B28, LRN-B29 |
| Input | Path structure; exemption request with evidence |
| Output | Route with state, remaining effort, credential |
| Permissions | Learn: the person. Author: `learning.path.manage` |
| Validation | 2 to 20 steps; no circular prerequisites; exactly one capstone for a credential-bearing path |
| Errors | A course in the path is withdrawn: the step shows the replacement or "waived by the path owner", never a dead end |
| Edge cases | A course finished on an older version counts. A step is added later: people already on the path keep their route and are offered the new one |
| Depends on | LRN-F02; SKL-F03; CRD-F02 |
| Integrations | INT-04, INT-05, INT-16; consumes SKL-V02; publishes LRN-V03 with `subject_kind` path |
| Screens / Data / API | LRN-S01, LRN-S05, LRN-S11, LRN-S12 / LRN-E10, LRN-E21 / LRN-P05, LRN-P27, LRN-P28, LRN-P29, LRN-P30, LRN-P31, LRN-P32 |

| ID | The system must |
| --- | --- |
| LRN-F07.R1 | Show total effort, total price, each step's state and the reason for each enforced prerequisite before the start |
| LRN-F07.R2 | Mark a step as met when its course is completed or when E3 or E4 evidence covers all of its listed skills, and name that evidence |
| LRN-F07.R3 | Refuse a path with circular or unreachable prerequisites when it is saved |
| LRN-F07.R4 | Answer an exemption request within 5 working days (config) by a named person with a reason |
| LRN-F07.R5 | Complete a path only when all required steps are met and the capstone is passed |
| LRN-F07.R6 | Require the path owner to replace or waive the step of a withdrawn course within 14 days (config); after that the step is waived automatically |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F07.A1 | Given step B needs A and A needs B, when the author saves, then the system refuses and names both steps | LRN-F07.T1 | unit |
| LRN-F07.A2 | Given E3 evidence for all skills of step 1, when the learner starts the path, then step 1 is met with a link to the evidence | LRN-F07.T2 | integration |
| LRN-F07.A3 | Given all steps met and a failed capstone, when progress is shown, then the path is not complete and no credential is requested | LRN-F07.T3 | integration |
| LRN-F07.A4 | Given a step met by evidence, when SKL-V02 revokes that evidence before completion, then the step opens again and the learner is told why | LRN-F07.T4 | integration |

### LRN-F08 Cohort learning

| Aspect | Specification |
| --- | --- |
| Objective | Use a shared pace and group support for people who do not finish alone |
| Users | Learners; instructors; facilitators; institutions |
| User story | LRN-F08.U1 As a learner, I want dates and a group, so that I keep going.<br>LRN-F08.U2 As an instructor, I want to plan release dates, sessions and facilitators once, so that each run is less work.<br>LRN-F08.U3 As a learner, I want fair choices if the cohort does not start |
| Preconditions | Published course; organizer permission |
| Trigger | Organizer creates a cohort; learner picks a date |
| Main flow | 1. The organizer sets dates, time zone, size, language, facilitators and price product.<br>2. The system makes a schedule from the course outline.<br>3. Learners enrol; a community space opens.<br>4. The cohort starts if the minimum is met.<br>5. Lessons open by date, and deadlines apply.<br>6. The cohort ends; unfinished learners continue at their own pace |
| Alternative flows | Minimum missed: move, start anyway, or cancel with choices. Join late: possible until day 7 (config) with adjusted dates. Change of cohort: once without a fee if a place is free. A facilitator leaves or the course is withdrawn: course staff or platform staff may stop the running cohort |
| Result | A running group with a schedule; results by learner |
| Rules | LRN-B10, LRN-B20, LRN-B21, LRN-B30 |
| Input | Dates, size, release plan, facilitators |
| Output | Schedule, calendar entries, space, reminders |
| Permissions | `learning.cohort.manage`; platform staff with `learning.course.unpublish` may stop a cohort; `learning.enrolment.manage` to move people; facilitators see their group only |
| Validation | Start at least 3 days ahead; size 2 to 500; end after start; at least one facilitator |
| Errors | Full: "This cohort is full" and the next dates. Maximum set below current members: refused |
| Edge cases | Several time zones: deadlines are stored in UTC and shown locally. A holiday shift moves all later dates together. A person aged 13 to 17 can join only a cohort of their own institution |
| Depends on | LRN-F02; COM-F01; PLT-F11 |
| Integrations | COM space through the COM interface; PLT calendar; publishes LRN-V02 and LRN-V06; INT-28, INT-40 |
| Screens / Data / API | LRN-S13, LRN-S14 / LRN-E11, LRN-E05 / LRN-P33, LRN-P34, LRN-P35, LRN-P36, LRN-P37 |

| ID | The system must |
| --- | --- |
| LRN-F08.R1 | Pin every learner of a cohort to the course version named by the cohort |
| LRN-F08.R2 | Check the minimum 3 days (config) before the start and ask the organizer to start anyway, move or cancel; without an answer within 24 hours the cohort is cancelled |
| LRN-F08.R3 | Let course staff or platform staff stop a running cohort at any time with a reason, and cancel its future live sessions. On a move, cancellation or stop let each learner choose the new date, self-paced access or a refund request for 7 days (config), and keep access until they choose. A choice that is no longer possible, such as a withdrawn course, is not offered. A stop caused by the provider or the platform allows a full refund (PAY-B25; pending finance confirmation) |
| LRN-F08.R4 | Never give more places than the maximum, also under simultaneous orders |
| LRN-F08.R5 | Open a private cohort space for members and facilitators, and close it to new posts 90 days (config) after the end |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F08.A1 | Given a minimum of 10 and 6 learners 3 days before the start, when the check runs, then the organizer is asked and learners are told nothing until a decision or 24 hours have passed | LRN-F08.T1 | integration |
| LRN-F08.A2 | Given a cancelled cohort, when a learner chooses a refund, then PAY receives one request with the cohort as reason | LRN-F08.T2 | integration |
| LRN-F08.A3 | Given a facilitator of group A, when they request the list of group B, then they get "not found" | LRN-F08.T3 | security |
| LRN-F08.A4 | Given a running cohort, when a new major version is published, then its members see no change | LRN-F08.T4 | integration |
| LRN-F08.A5 | Given a cohort in its third week, when it is stopped, then its future live sessions are cancelled and each member can choose a new date, self-paced access or a refund for 7 days | LRN-F08.T5 | integration |

### LRN-F09 Live sessions

| Aspect | Specification |
| --- | --- |
| Objective | Add live teaching with honest attendance and a real choice about recording |
| Users | Learners; hosts; assistants |
| User story | LRN-F09.U1 As a learner, I want to know before joining whether I will be recorded, so that I can decide how to take part.<br>LRN-F09.U2 As a host, I want attendance without a roll call, so that I can teach.<br>LRN-F09.U3 As a learner who missed it, I want the recording, so that I can catch up |
| Preconditions | A course or cohort; host permission; room available through PLT-F11 |
| Trigger | Host schedules; learner opens the session near its start |
| Main flow | 1. The host sets time, length, recording and attendance rule.<br>2. Learners get calendar entries and reminders.<br>3. In the lobby each person checks devices and chooses how to take part if recording is planned.<br>4. The session runs with chat, raised hands, polls and shared screen.<br>5. The room ends (PLT-V03); LRN computes attendance.<br>6. The recording is processed, captioned and published to the members |
| Alternative flows | Joining by audio only. Host absent for 15 minutes: assistants may start, otherwise the session is marked not held and a new date is asked for. In-person session: the host records attendance by hand |
| Result | Attendance by person; optional recording with captions |
| Rules | LRN-B17, LRN-B21, LRN-B31, LRN-B32 |
| Input | Schedule, recording plan, participation choice, corrections |
| Output | Room access, attendance record, recording, chat file |
| Permissions | `learning.live_session.host`. Join and recordings: members of the course or cohort |
| Validation | Length 15 to 480 minutes; at least 1 hour ahead; overlap with another session of the host gives a warning |
| Errors | Room full or provider down: a message with the host's fallback; the session is not counted against anyone's attendance |
| Edge cases | Reconnects are added together. Two devices of one person count once. A person changes their recording choice during the session: camera and microphone go off and the host is told which minutes to cut. Recording was not announced: the control is disabled |
| Depends on | LRN-F03; PLT-F11 |
| Integrations | PLT room and calendar interfaces; consumes PLT-V03; publishes no own cross-domain event; INT-40, INT-50 |
| Screens / Data / API | LRN-S15, LRN-S16 / LRN-E12 / LRN-P38, LRN-P39, LRN-P40, LRN-P41, LRN-P42, LRN-P43 |

| ID | The system must |
| --- | --- |
| LRN-F09.R1 | Compute presence as joined time within the held time, merged over devices and reconnects, and mark `attended` from 75% (config) |
| LRN-F09.R2 | Show planned recording on the session page, in the reminder and in the lobby, with the choice to join unrecorded |
| LRN-F09.R3 | Refuse to start a recording that was not announced or while a participant is under 18 |
| LRN-F09.R4 | Publish a recording only when captions exist and the host has confirmed them; target 48 hours (config) after the end |
| LRN-F09.R5 | Let the host correct attendance with a reason for 7 days (config) and let a learner ask for a correction |
| LRN-F09.R6 | Delete recordings and chat files 90 days (config) after the cohort ends, or after the session if it has no cohort, and show that date beside them |
| LRN-F09.R7 | Own the one definition of a live session (schedule, lobby, attendance, recording consent); courses, events and mentoring use it through adapters and add no second set of recording or attendance rules (GAP-526) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F09.A1 | Given a session held for 60 minutes and a learner present for 25 and 22 minutes, when attendance is computed, then it is 78% and `attended` | LRN-F09.T1 | unit |
| LRN-F09.A2 | Given a session without announced recording, when the host asks to record, then the request is refused with the reason | LRN-F09.T2 | API |
| LRN-F09.A3 | Given a learner who joined unrecorded, when the recording is published, then their name, voice, video and chat lines are absent | LRN-F09.T3 | manual |
| LRN-F09.A4 | Given a person who is not a member, when they use a copied join address, then they are not admitted | LRN-F09.T4 | security |
| LRN-F09.A5 | Given a scheduled session, when the host cancels it, then calendar entries are removed and members are told within 1 minute | LRN-F09.T5 | integration |
| LRN-F09.A6 | Given an event session with recording, when it is created, then the recording consent rules of this feature apply | LRN-F09.T6 | integration |

### LRN-F10 Course questions and notes

| Aspect | Specification |
| --- | --- |
| Objective | Get help at the point of confusion, and keep one's own thinking |
| Users | Learners; instructors; teaching assistants |
| User story | LRN-F10.U1 As a learner, I want to ask at the minute I got lost, so that the answer has context.<br>LRN-F10.U2 As an instructor, I want repeated questions together, so that I improve the lesson.<br>LRN-F10.U3 As a learner, I want private notes with time links, so that I can return to the point |
| Preconditions | Enrolment with open access; notes stay readable afterwards |
| Trigger | "Ask" or "Note" in the player |
| Main flow | 1. The learner writes a question; lesson and time are attached.<br>2. The system shows similar answered questions first.<br>3. The question is posted to the course, or privately to the course staff.<br>4. Others answer; an answer by course staff is marked.<br>5. The asker accepts an answer |
| Alternative flows | A question on a graded item is hidden from other learners until course staff release it. Notes work offline |
| Result | Searchable answers; private notes |
| Rules | LRN-B33, LRN-B46 |
| Input | Question title and text; answer; note |
| Output | Thread, notifications, note export |
| Permissions | `learning.course_question.create` with access to the course. Release and hide: course staff with `learning.submission.grade`. Notes: owner only |
| Validation | Title 10 to 150 characters; text up to 5,000; note up to 10,000 |
| Errors | Posting too fast: next possible time. Content of a blocked person is hidden |
| Edge cases | Erased account: questions stay as "Former member", notes are deleted. A lesson is replaced: questions keep the version label |
| Depends on | LRN-F03; TRS-F01 |
| Integrations | INT-35, INT-36, INT-40. An accepted answer here is not evidence; only COM-V02 is |
| Screens / Data / API | LRN-S06, LRN-S17, LRN-S18 / LRN-E13, LRN-E14 / LRN-P44, LRN-P45, LRN-P46, LRN-P47, LRN-P48, LRN-P49, LRN-P50 |

| ID | The system must |
| --- | --- |
| LRN-F10.R1 | Attach lesson, version and media time to each question and open them again from the answer |
| LRN-F10.R2 | Show up to 5 similar answered questions before posting |
| LRN-F10.R3 | Show the course staff's median answer time over 90 days on the course page when at least 10 questions exist, against a target of 3 working days (config) |
| LRN-F10.R4 | Keep notes readable and exportable by their owner after access ends, and by no other person at any time |
| LRN-F10.R5 | Hold questions on graded items from other learners until course staff release them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F10.A1 | Given a question on a graded assignment, when another learner searches, then it is absent until released | LRN-F10.T1 | integration |
| LRN-F10.A2 | Given an organization administrator or staff account, when it requests a learner's notes, then the answer is "not found" and the attempt is logged | LRN-F10.T2 | security |
| LRN-F10.A3 | Given a note written offline and edited on a second device, when both are saved, then the learner sees both texts and chooses | LRN-F10.T3 | E2E |
| LRN-F10.A4 | Given a deleted account, when erasure has run, then its notes are gone and its questions show "Former member" | LRN-F10.T4 | integration |

### LRN-F11 Course authoring studio

| Aspect | Specification |
| --- | --- |
| Objective | Make it easier to build a good course than a poor one |
| Users | Instructors; `content_author` in organizations; faculty |
| User story | LRN-F11.U1 As an instructor, I want to start from outcomes and attach lessons to them, so that nothing is missing.<br>LRN-F11.U2 As an instructor, I want to work with co-authors without overwriting each other.<br>LRN-F11.U3 As an instructor, I want to see what a change means for current learners before I publish it.<br>LRN-F11.U4 As a co-author, I want to accept my share before sales start |
| Preconditions | Instructor capability, or `learning.course.create` in an organization. To sell: an approved seller account (PAY-F06) |
| Trigger | "New course", "New version" or an import |
| Main flow | 1. The author states audience, outcomes, skills, language and level.<br>2. The author builds modules and lessons and links them to outcomes.<br>3. The author uploads media; captions are drafted, then checked by the author.<br>4. The author adds quizzes and tests from ASM, assignments and projects.<br>5. The author sets the completion rule and access length, and links the price product in PAY.<br>6. The author previews as a learner on phone and desktop.<br>7. The readiness list is empty; the author submits |
| Alternative flows | Import from a package (LRN-F18). AI drafts an outline or captions: labelled and accepted part by part. New version: the studio copies the published one and lists differences while editing |
| Result | A complete draft version ready for review |
| Rules | LRN-B01, LRN-B02, LRN-B09, LRN-B11, LRN-B17, LRN-B18, LRN-B34 |
| Input | Course facts, outline, lessons, files, rubric, rules, author shares |
| Output | Draft version, readiness list, difference list, preview link |
| Permissions | `learning.course.create`, `learning.course.update`, `learning.course.submit`. Course roles: owner (all), co-author (content), assistant (grade and answer) |
| Validation | Fields as in LRN-S20 and LRN-S21; video up to 5 GB and 3 hours (config, PLT-F06); 1 to 50 modules; 1 to 500 lessons |
| Errors | Upload interrupted: resumes. Conversion failed: reason and accepted formats. Someone else changed the lesson: both versions side by side |
| Edge cases | A co-author leaves: content stays, shares follow LRN-B34. The owner's account closes: an organization's course stays with it; an independent course passes to a co-author who accepts, otherwise it is withdrawn under LRN-B45. A lesson is deleted while learners are on it: it stays in their version |
| Depends on | PLT-F06; ASM-F05; PAY-F06 for paid courses |
| Integrations | INT-42 for AI drafts; PLT-V01; PAY interface for product and split |
| Screens / Data / API | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 / LRN-E01, LRN-E02, LRN-E03, LRN-E04, LRN-E07 / LRN-P51, LRN-P52, LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P57, LRN-P58, LRN-P59, LRN-P60, LRN-P61, LRN-P63, LRN-P64 |

| ID | The system must |
| --- | --- |
| LRN-F11.R1 | Save every change within 2 seconds after typing stops, show the save time, and keep restore points for 30 days |
| LRN-F11.R2 | Let several authors edit different lessons at once, show who is where, and refuse a stale write with both versions shown |
| LRN-F11.R3 | Show which outcomes have no required lesson or graded item and which lessons serve no outcome |
| LRN-F11.R4 | Draft captions for uploaded media and count them as present only after an author has confirmed them for each lesson |
| LRN-F11.R5 | Classify the changes of a new version as patch, minor or major by LRN-B09 and state how many learners are affected |
| LRN-F11.R6 | Preview the draft exactly as a learner sees it, at phone, tablet and desktop width, without recording progress |
| LRN-F11.R7 | Block sale until every listed author has accepted a share and the shares add up to 100% |
| LRN-F11.R8 | Restrict each draft to its authors, assigned reviewers and people with a preview link that expires after 14 days (config) |
| LRN-F11.R9 | Run a readiness check that lists each problem with a link to its place |
| LRN-F11.R10 | Let an author discard an unpublished course after every co-author is told, with a 30-day restore (config) (GAP-488) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F11.A1 | Given a video with unconfirmed captions, when the author submits, then the readiness list blocks it and links to that lesson | LRN-F11.T1 | integration |
| LRN-F11.A2 | Given two authors in the same lesson, when the second saves an old version, then nothing is overwritten and both texts are shown | LRN-F11.T2 | E2E |
| LRN-F11.A3 | Given a published version, when the author adds a required lesson, then the version type becomes major and cannot be set to minor | LRN-F11.T3 | unit |
| LRN-F11.A4 | Given shares of 60% and 30%, when the authors try to open sales, then the system refuses and shows the missing 10% | LRN-F11.T4 | API |
| LRN-F11.A5 | Given the browser closes during typing, when the author returns, then at most the last 2 seconds of typing are lost | LRN-F11.T5 | E2E |
| LRN-F11.A6 | Given a person who is no author, when they open a draft address, then they get "not found" | LRN-F11.T6 | security |
| LRN-F11.A7 | Given a draft with a co-author, when the owner discards it, then the co-author is told and it can be restored for 30 days | LRN-F11.T7 | API |

### LRN-F12 Course quality review and publishing

| Aspect | Specification |
| --- | --- |
| Objective | Keep false claims, unusable lessons and unsafe content out, without slowing down good instructors |
| Users | `staff_content_reviewer`; instructors; organizations with their own approval |
| User story | LRN-F12.U1 As an instructor, I want a decision by a known date with exact points, so that I can plan.<br>LRN-F12.U2 As a reviewer, I want the differences since the last version, so that I check what changed.<br>LRN-F12.U3 As a learner, I want the course to have been checked, so that I do not waste my time |
| Preconditions | Draft passes the readiness check |
| Trigger | Submission; a sample after publishing; reports or a sharp fall in ratings |
| Main flow | 1. The submission enters the queue with its due time.<br>2. A reviewer without a conflict claims it.<br>3. The reviewer works through the checklist and samples lessons.<br>4. The reviewer approves, requests changes or rejects, with a reason for each point.<br>5. The author publishes at once or on a set date.<br>6. The system updates the catalogue and offers the version to learners |
| Alternative flows | Minor and patch: automatic checks only. Course visible only inside one organization: a holder of `learning.course.approve` who is not an author decides, and the platform samples safety and captions. Quality alert: a new review opens; the course stays online unless harm is likely |
| Result | Decision stored; version `published`; LRN-V01 |
| Rules | LRN-B09, LRN-B17, LRN-B35, LRN-B36, LRN-B45 |
| Input | Checklist results, comments, decision |
| Output | Decision with points, publication, notice to learners |
| Permissions | `learning.quality_review.decide` (staff); `learning.course.approve`; `learning.course.publish`; `learning.course.archive`; `learning.course.unpublish` (staff) |
| Validation | Every item answered; each "not met" has a comment and a place |
| Errors | Due time will be missed: the author is told before it passes, with a new time |
| Edge cases | The submitted version is frozen; editing means taking it back. A claim expires after 2 working days (config) without work. After two refusals on the same point another reviewer takes the third round |
| Depends on | LRN-F11; TRS-F02 |
| Integrations | INT-35; publishes LRN-V01, LRN-V07; consumes TRS-V01 and TRS-V02; INT-41 |
| Screens / Data / API | LRN-S19, LRN-S22, LRN-S24, LRN-S25 / LRN-E16, LRN-E02 / LRN-P61, LRN-P62, LRN-P65, LRN-P66, LRN-P67, LRN-P68 |

Review checklist. Items marked "auto" are checked by the system before a person looks. The key is stored with each result.

| Key | Item | Check |
| --- | --- | --- |
| `outcomes` | Outcomes | Observable, covered by required content, no promise of a job, salary or result |
| `effort` | Effort (auto, then sampled) | Range agrees with media and reading length |
| `accuracy` | Accuracy and currency | Sampled lessons are correct and name the versions of tools or laws they depend on |
| `teaching` | Teaching | Clear sequence, examples, practice before grading |
| `assessment` | Assessment | Graded items test the outcomes; the rubric can be used by someone else |
| `access` | Access (auto, then sampled) | Captions, transcripts, text alternatives, contrast, keyboard use of interactive parts |
| `production` | Sound and picture (auto, then sampled) | Speech is understandable, text is readable on a phone |
| `rights` | Rights | The author confirms ownership or a licence for all material |
| `safety` | Safety and law | No harmful instructions, discrimination, hidden advertising or requests to pay elsewhere |
| `honesty` | Honest page | Title, summary, requirements and instructor facts match the content |

| ID | The system must |
| --- | --- |
| LRN-F12.R1 | Track the due time of LRN-B36 (5 and 2 working days, config) and show it to author and reviewer |
| LRN-F12.R2 | Prevent a reviewer with a conflict of interest under LRN-B36 from claiming the review |
| LRN-F12.R3 | Show reviewers the differences from the last published version and the automatic results |
| LRN-F12.R4 | Require a checklist item, a place and a reason for every requested change |
| LRN-F12.R5 | Publish approved versions atomically: page, new enrolments and offers to learners use the same version, and search follows within 60 seconds |
| LRN-F12.R6 | Sample at least 5% (config) of minor versions within 14 days |
| LRN-F12.R7 | Allow an appeal of a rejection to a different reviewer through TRS-F03 |
| LRN-F12.R8 | Require a reason and show the count of affected learners before a sold course is paused or withdrawn, tell them, and keep their access or refund under LRN-B45 (GAP-486) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F12.A1 | Given a reviewer who co-authors another course with the author, when they claim the review, then it is refused | LRN-F12.T1 | API |
| LRN-F12.A2 | Given a "not met" item without a comment, when the reviewer decides, then the system asks for the comment | LRN-F12.T2 | UI |
| LRN-F12.A3 | Given an approved version and a publication date, when the time comes, then page, search and new enrolments show the new version within 60 seconds | LRN-F12.T3 | E2E |
| LRN-F12.A4 | Given a harmful lesson confirmed by trust staff, when TRS-V01 arrives, then the lesson is hidden for all learners and completion does not require it | LRN-F12.T4 | integration |
| LRN-F12.A5 | Given an instructor, when they call the decision operation, then it is refused | LRN-F12.T5 | security |
| LRN-F12.A6 | Given a claimed review, when the author takes the version back, then the version is `draft`, the review is `cancelled` and the reviewer is told | LRN-F12.T6 | integration |
| LRN-F12.A7 | Given a sold course, when the owner withdraws it, then learners are told and keep access or get a refund under LRN-B45 | LRN-F12.T7 | E2E |

### LRN-F13 Instructor profile and dashboard

| Aspect | Specification |
| --- | --- |
| Objective | Give learners a fair basis to trust a teacher, and give teachers one place for today's work |
| Users | Instructors; learners and visitors |
| User story | LRN-F13.U1 As an instructor, I want to see what needs me today, so that learners do not wait.<br>LRN-F13.U2 As a learner, I want to see an instructor's checked background and answer habits, so that I can judge them.<br>LRN-F13.U3 As an instructor, I want earnings beside the courses that produced them, so that I can plan |
| Preconditions | Instructor capability |
| Trigger | Opening the teaching home or a public instructor page |
| Main flow | 1. The dashboard lists work by due time: grading, questions, review points, sessions.<br>2. It shows course figures and the earnings summary from PAY.<br>3. The instructor edits the public profile and chooses which verified facts appear.<br>4. The page is published |
| Alternative flows | Teaching for an organization: the same list follows the active context, without personal earnings. No seller account: earnings show the missing steps |
| Result | Current work list; public page |
| Rules | LRN-B04, LRN-B34, LRN-B37 |
| Input | Teaching summary, subjects, languages, links, chosen facts |
| Output | Work list, figures, public page |
| Permissions | The instructor. Earnings: each seller sees only their own |
| Validation | Summary 50 to 1,500 characters; 1 to 10 subjects |
| Errors | PAY not available: the earnings card says so; the rest works |
| Edge cases | A restricted instructor: the page is hidden, learners keep access, and a co-author or the organization takes over support; if nobody can for 14 days, the course is withdrawn under LRN-B45. A verified claim is revoked: it leaves the page within 60 seconds |
| Depends on | LRN-F11; PAY-F06; CRD-F04 |
| Integrations | PAY interface for the earnings summary; consumes CRD-V02, CRD-V03, PAY-V04; INT-41 |
| Screens / Data / API | LRN-S26, LRN-S27, LRN-S32 / LRN-E24 / LRN-P04, LRN-P21, LRN-P44, LRN-P51, LRN-P69 |

| ID | The system must |
| --- | --- |
| LRN-F13.R1 | Order the work list by due time and show the count of grading, unanswered questions, review points and sessions in the next 7 days |
| LRN-F13.R2 | Mark each background fact on the public page as verified (with the verifier) or stated by the instructor |
| LRN-F13.R3 | Show learners taught, average rating and median answer time only from 10 people or items, with definitions |
| LRN-F13.R4 | Show each author only their own share of earnings, with gross, commission, refunds and net as reported by PAY |
| LRN-F13.R5 | Keep courses, learners and money of different organizations and the personal context apart |
| LRN-F13.R6 | Let learners switch off and report course announcements, let the author edit or retract one with a visible mark, and send none to people under 18 that promote a purchase (GAP-487) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F13.A1 | Given a co-author with 30%, when they open earnings, then they see their amounts and no amount of others | LRN-F13.T1 | security |
| LRN-F13.A2 | Given an unverified degree, when the public page is shown, then it says "Stated by the instructor" | LRN-F13.T2 | UI |
| LRN-F13.A3 | Given a submission due in 1 day and a question due in 2 days, when the list opens, then the submission comes first | LRN-F13.T3 | unit |
| LRN-F13.A4 | Given PAY does not answer, when the dashboard opens, then all other parts load and the earnings card offers "Try again" | LRN-F13.T4 | integration |
| LRN-F13.A5 | Given a course announcement, when the author retracts it, then learners see that it was retracted | LRN-F13.T5 | security |

### LRN-F14 Course reviews

| Aspect | Specification |
| --- | --- |
| Objective | Tell future learners what people who did the work think |
| Users | Learners; instructors; visitors |
| User story | LRN-F14.U1 As a learner, I want to rate clarity, usefulness and match with the description separately, so that my review helps.<br>LRN-F14.U2 As a visitor, I want to see how far a reviewer got, so that I can weigh the review |
| Preconditions | Enrolment with 25% (config) of required items completed |
| Trigger | "Write a review"; one invitation at completion |
| Main flow | 1. The learner scores three aspects and overall, and writes text.<br>2. The system adds progress and version.<br>3. The review is published after an automatic safety check.<br>4. The instructor may reply once |
| Alternative flows | Edit at any time; the date shows it. Reported review: TRS decides. How access was funded is never shown |
| Result | Published review; average updated |
| Rules | LRN-B37, LRN-B44 |
| Input | Scores 1 to 5, text, public name choice |
| Output | Review, average, distribution |
| Permissions | `learning.course_review.create` for the own enrolment. Reply: course staff |
| Validation | Text empty or 30 to 3,000 characters |
| Errors | Too early: "You can review after 3 more required items" |
| Edge cases | Refunded learners keep a review if the threshold was met. A burst of similar reviews is held for TRS-F04. Erasure: text and name are removed; the score stays in the total |
| Depends on | LRN-F03; TRS-F01 |
| Integrations | INT-35, INT-41 |
| Screens / Data / API | LRN-S03, LRN-S29, LRN-S32 / LRN-E15 / LRN-P03, LRN-P70, LRN-P71, LRN-P72 |

| ID | The system must |
| --- | --- |
| LRN-F14.R1 | Accept a review only from the holder of an enrolment with at least 25% progress who is not an author, co-author or member of the publishing organization |
| LRN-F14.R2 | Show progress and version beside each review, and let readers filter by completed learners |
| LRN-F14.R3 | Publish the average and distribution from 10 reviews and count one review for each enrolment |
| LRN-F14.R4 | Show reviews removed for policy reasons as a count with a link to the policy, and give instructors no means to hide a review |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F14.A1 | Given 20% progress, when the learner posts a review through the API, then it is refused with rule LRN-B37 | LRN-F14.T1 | API |
| LRN-F14.A2 | Given a co-author with an enrolment, when they post a review, then it is refused | LRN-F14.T2 | security |
| LRN-F14.A3 | Given 9 reviews, when the page is shown, then the reviews are visible and no average is shown | LRN-F14.T3 | integration |

### LRN-F15 Completion and certificates

| Aspect | Specification |
| --- | --- |
| Objective | Make "completed" mean the same for everyone and turn it into a credential that says what was proven |
| Users | Learners; employers as readers; organizations that assigned the course |
| User story | LRN-F15.U1 As a learner, I want a checklist of what is missing, so that I can finish.<br>LRN-F15.U2 As a learner, I want the certificate to say whether my work was graded, so that it is believed |
| Preconditions | Enrolment `active`; course version with a completion rule |
| Trigger | The last required item completes or a grade arrives |
| Main flow | 1. The system evaluates the rule of the learner's version.<br>2. The enrolment becomes `completed`; LRN-V03 is published.<br>3. The learner confirms the name for the first certificate.<br>4. CRD issues it with outcomes, skills and basis.<br>5. SKL records evidence.<br>6. The learner may add it to the profile or share it |
| Alternative flows | Course without certificate: completion is recorded only. Item waived by the organization with a reason and a second person. Completion found invalid: a named person revokes it, LRN-V08 is published, and the learner can appeal |
| Result | Completed enrolment; at most one valid certificate for it |
| Rules | LRN-B14, LRN-B15, LRN-B16, LRN-B25, LRN-B40 |
| Input | Name confirmation; choice to show the score |
| Output | Completion record, certificate reference, evidence |
| Permissions | The learner. Waive: `learning.completion.override` (organization courses only, two persons). Revoke after a changed grade: `learning.grade.change` |
| Validation | The name is the profile name or the verified legal name |
| Errors | CRD not available: "Certificate pending. Your completion is recorded", with automatic retry. Provider restricted: "Certificate pending: waiting for the course provider" |
| Edge cases | A second certificate is issued only for a new major version completed as such. The provider leaves: the learner keeps the certificate. Name change: reissue through CRD-F06 |
| Depends on | LRN-F03; CRD-F02; SKL-F03 |
| Integrations | INT-04, INT-05, INT-13; publishes LRN-V03, LRN-V08; consumes CRD-V01, CRD-V02 |
| Screens / Data / API | LRN-S30 / LRN-E05, LRN-E06 / LRN-P08, LRN-P22, LRN-P37, LRN-P73 |

| ID | The system must |
| --- | --- |
| LRN-F15.R1 | Show at any time each required item, its state, the current weighted score and what is still needed |
| LRN-F15.R2 | Evaluate completion on the server within 10 seconds of the last change, and publish LRN-V03 exactly once for each completion |
| LRN-F15.R3 | Send the completion basis (`completed` or `graded`), the skill claims and the credential template in LRN-V03, so that CRD can issue once for each enrolment and template |
| LRN-F15.R4 | Have the certificate state outcomes, skills, course version, effort, basis, issuer and date; the score appears only if the learner chooses |
| LRN-F15.R5 | Claim E1 for completion, and E3 only for skills covered by graded items that meet LRN-B16 |
| LRN-F15.R6 | Refuse the words degree, diploma and licence in the title of a certificate template used by a platform course |
| LRN-F15.R7 | Require a named person and a reason to waive an item or revoke a completion, and tell the learner |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F15.A1 | Given all lessons complete and a weighted score of 58% with a pass mark of 60%, when the rule runs, then the course is not complete and the page names the graded items that can still be improved | LRN-F15.T1 | unit |
| LRN-F15.A2 | Given two final events processed at once, when completion is reached, then one LRN-V03 and one certificate exist | LRN-F15.T2 | integration |
| LRN-F15.A3 | Given a course whose lessons were only confirmed, when it is completed, then LRN-V03 claims E1 | LRN-F15.T3 | integration |
| LRN-F15.A4 | Given a revoked completion, when LRN-V08 is processed, then the credential shows "revoked", the evidence stops counting and the learner sees the reason and the appeal link | LRN-F15.T4 | E2E |
| LRN-F15.A5 | Given CRD is down for an hour, when it returns, then the certificate is issued without action by the learner | LRN-F15.T5 | integration |
| LRN-F15.A6 | Given a learner who calls the certificate operation before completion, then it answers 409 | LRN-F15.T6 | API |

### LRN-F16 Learning analytics

| Aspect | Specification |
| --- | --- |
| Objective | Help learners steer themselves and teachers notice who may need help, without watching people |
| Users | Learners; instructors; learning administrators; institutions |
| User story | LRN-F16.U1 As a learner, I want to see my pace against my plan, so that I can adjust it.<br>LRN-F16.U2 As an instructor, I want to see where many learners stop, so that I improve that lesson.<br>LRN-F16.U3 As an instructor, I want a short list of people who may need a message, with the reason, so that I can help in time |
| Preconditions | Enrolment; for group figures at least 10 learners |
| Trigger | Opening a progress page; the daily check for early warnings |
| Main flow | 1. The learner sets a weekly goal.<br>2. The system shows progress, dates and a realistic finish date.<br>3. A daily check finds a missed date, 14 days (config) without progress against the plan, or a required test without attempts left.<br>4. The learner gets a private suggestion and may adjust the plan, pause or ask for help.<br>5. After 48 hours without a change the teacher sees the name and the plain reason.<br>6. The teacher sends a message |
| Alternative flows | Sharing off: the teacher sees nothing. Paused: no warning. Self-paced without a goal: no early warning for inactivity |
| Result | Adjusted plan or contact; course improvement hints |
| Rules | LRN-B04, LRN-B38, LRN-B39 |
| Input | Weekly goal, pause dates, sharing choice |
| Output | Personal progress; drop-off by lesson; item results; support list |
| Permissions | Own data: the learner. Group figures and support list: `learning.analytics.read`. Named progress: `learning.learner.read`. Training report of an employer: ORG-F08 with the fields of LRN-B39 |
| Validation | Goal 15 to 2,400 minutes a week; pause up to 90 days |
| Errors | Figures are delayed: the time of the last update is shown |
| Edge cases | Groups under 10: "Too few learners to show". A filter that would isolate a smaller group is refused. Ages 13 to 17: no inactivity warnings |
| Depends on | LRN-F03; PLT-F09 |
| Integrations | INT-40, INT-27; publishes LRN-V05 |
| Screens / Data / API | LRN-S05, LRN-S27, LRN-S31, LRN-S32 / LRN-E05, LRN-E06 / LRN-P74, LRN-P75, LRN-P76, LRN-P77, LRN-P78 |

| ID | The system must |
| --- | --- |
| LRN-F16.R1 | Show the learner, on one page, everything that the teacher and an assigning organization can see about them |
| LRN-F16.R2 | Derive early warnings only from the three facts of LRN-B38, and store the fact with each |
| LRN-F16.R3 | Tell the learner first and the teacher 48 hours later (config), unless progress, a pause or a changed plan ended the reason, or sharing is off |
| LRN-F16.R4 | Show teachers the share of learners who stop at each lesson and the difficulty of graded items, for groups of at least 10 |
| LRN-F16.R5 | Tell an assigning employer only `behind_schedule` after a missed due date, and no other signal |
| LRN-F16.R6 | Delete early-warning records 90 days (config) after the enrolment ends |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F16.A1 | Given a learner with sharing off and 20 days without progress, when the check runs, then the learner gets a suggestion and no LRN-V05 is published | LRN-F16.T1 | integration |
| LRN-F16.A2 | Given 8 learners in a cohort, when the instructor opens drop-off, then no figures are shown and the API returns none | LRN-F16.T2 | API |
| LRN-F16.A3 | Given an assigned course, when an inactivity signal is published, then its event carries no employer ID and the employer's report is unchanged | LRN-F16.T3 | security |
| LRN-F16.A4 | Given a learner aged 16, when 20 days pass without progress and no date is missed, then no warning is made | LRN-F16.T4 | unit |

### LRN-F17 Academic programmes and credit

An institution remains the only source of academic authority. LRN carries its structure and records and prints its name; it adds none of its own.

| Aspect | Specification |
| --- | --- |
| Objective | Let a verified institution deliver credit-bearing programmes and give students a transcript that can be checked |
| Users | Institution administrators; faculty; students; receiving institutions |
| User story | LRN-F17.U1 As an institution, I want terms, credit values and grading scales of my own, so that the platform fits my regulations.<br>LRN-F17.U2 As a student, I want my credits and transcript, so that I can transfer or apply.<br>LRN-F17.U3 As a faculty member, I want recorded grades to be final and corrections to be visible, so that the record is trusted |
| Preconditions | Verified institution (ORG-F05); administrative programme ORG-E08; students in ORG-E10 |
| Trigger | Institution creates a programme; a term ends; a student requests a transcript |
| Main flow | 1. The administrator links the programme to ORG-E08 and adds terms, courses, credits and scale.<br>2. A second person of the institution approves it.<br>3. Students of the batch get enrolments when the term opens.<br>4. Faculty submit final grades.<br>5. A holder of the approval right confirms them, and credit is recorded.<br>6. The student requests a transcript; CRD issues it in the institution's name |
| Alternative flows | Credit recognized from another institution: entered with source and approver. Repeat of a course: both attempts stay; the institution's rule decides which counts. Student leaves: record frozen |
| Result | Append-only credit records; verifiable transcript |
| Rules | LRN-B06, LRN-B16, LRN-B40, LRN-B41 |
| Input | Programme, terms, courses, credits, scale, final grades |
| Output | Credit record, credit total, transcript |
| Permissions | `learning.programme.manage`; `learning.credit.approve`; `learning.submission.grade` for final grades; the student reads their own |
| Validation | Credits 0.5 to 60 for each course in steps of 0.5; terms do not overlap within a batch; the approver is not the person who submitted |
| Errors | Missing final grades at term end: list by faculty member |
| Edge cases | Institution loses verification: no new records; old ones stay with the date. It leaves the platform: records are returned or kept under RT-EDU. Programme rules change: a batch keeps the rules of its intake |
| Depends on | LRN-F07; ORG-F07; CRD-F02 |
| Integrations | Consumes ORG-V05; INT-04. Transfer to a national credit system only with the institution's own access |
| Screens / Data / API | LRN-S33, LRN-S34 / LRN-E17, LRN-E18 / LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83, LRN-P84 |

| ID | The system must |
| --- | --- |
| LRN-F17.R1 | Accept a programme only from an institution with current verification, and show that institution as awarding body wherever credit appears |
| LRN-F17.R2 | Need approval by a second person of the institution before a programme becomes active |
| LRN-F17.R3 | Record credit once for each student, course and attempt, and correct it only by a new record that names the old one |
| LRN-F17.R4 | Request a transcript from CRD that lists terms, courses, credits, grades, scale, records in force and awarding body |
| LRN-F17.R5 | Keep each batch on the programme rules of its intake |
| LRN-F17.R6 | Let the student report an error and see its answer within the institution's stated period, 15 working days by default (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F17.A1 | Given an unverified organization, when it creates a programme, then it is refused | LRN-F17.T1 | API |
| LRN-F17.A2 | Given a recorded grade, when it is changed, then a second record exists, names the first and holds the reason | LRN-F17.T2 | integration |
| LRN-F17.A3 | Given the person who submitted a programme, when they approve it, then it is refused | LRN-F17.T3 | security |
| LRN-F17.A4 | Given a transcript, when it is verified publicly, then the institution is the awarding body and TalentSphere appears only as the delivery service | LRN-F17.T4 | E2E |

### LRN-F18 Learning-tool interoperability

| Aspect | Specification |
| --- | --- |
| Objective | Let institutions and employers keep the content and systems they have |
| Users | Institution and enterprise administrators; authors; partner systems |
| User story | LRN-F18.U1 As an author, I want to import a package and see what was lost, so that I can repair it.<br>LRN-F18.U2 As a university, I want to launch courses from our own system and get grades back, so that students use one place.<br>LRN-F18.U3 As an author, I want to export my course, so that I am not locked in |
| Preconditions | `learning.interop.manage` for tools; author rights for transfers |
| Trigger | Import, export, tool registration or a launch |
| Main flow | 1. The author uploads a package.<br>2. The system scans it, reads its structure and lists what maps, what changes and what is not supported.<br>3. The author accepts; lessons are added to a draft.<br>4. For tools: the administrator registers keys, addresses and data needs; a test launch must succeed.<br>5. Learners launch with a signed message.<br>6. Results return and update the item |
| Alternative flows | Platform as the tool: the university's system launches a course; the first launch links or creates an account with the learner's agreement. Activity statements go to an organization's record store if that is switched on and the learner was told |
| Result | Draft content, export file, active tool or returned result |
| Rules | LRN-B12, LRN-B16, LRN-B17, LRN-B42 |
| Input | Packages: SCORM 1.2, SCORM 2004 4th edition, cmi5 with xAPI, Common Cartridge. Tools: LTI 1.3 with Advantage services |
| Output | Mapping report; package; launch; score |
| Permissions | `learning.interop.manage` with step-up; transfer: `learning.course.update` |
| Validation | Package up to 500 MB and 5,000 files (config); keys and addresses by `https`; signature, nonce and time of every message |
| Errors | Unreadable package: file and reason. Tool does not answer: the lesson stays open with "Try again", and the administrator is told after 5 failures in an hour (config) |
| Edge cases | A package reports 100% in 3 seconds: basis `tool_reported`, E1 at most. Same package imported twice: warning and choice. Imported video without captions blocks publishing like any other |
| Depends on | LRN-F11; PLT-F10 |
| Integrations | INT-52 |
| Screens / Data / API | LRN-S35, LRN-S36 / LRN-E23, LRN-E04 / LRN-P14, LRN-P85, LRN-P86, LRN-P87, LRN-P88, LRN-P89 |

| ID | The system must |
| --- | --- |
| LRN-F18.R1 | Import the listed package types into a draft and report each unit as mapped, changed or not supported |
| LRN-F18.R2 | Run packages in a sandboxed origin and treat all their messages as untrusted |
| LRN-F18.R3 | Act as LTI 1.3 platform and tool, with deep linking, names and roles, and grade services, each switched on separately |
| LRN-F18.R4 | Send a tool only the claims stated in its registration, and a pseudonymous ID by default |
| LRN-F18.R5 | Reject a launch or result with an invalid signature, a used nonce or a time more than 5 minutes off |
| LRN-F18.R6 | Export an author's course as Common Cartridge and as SCORM 2004, with captions, transcripts and rubrics, except items whose licence forbids it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F18.A1 | Given a launch message used before, when it arrives again, then it is refused and logged | LRN-F18.T1 | security |
| LRN-F18.A2 | Given a package with an unsupported activity, when it is imported, then the report names it and the rest is in the draft | LRN-F18.T2 | integration |
| LRN-F18.A3 | Given a tool registered without name and email, when a learner launches it, then neither is in the message | LRN-F18.T3 | security |
| LRN-F18.A4 | Given an exported Common Cartridge, when it is imported again, then outline, texts and captions are equal | LRN-F18.T4 | integration |

### LRN-F19 Review practice

| Aspect | Specification |
| --- | --- |
| Objective | Keep knowledge usable after the course by short, spaced recall |
| Users | Learners |
| User story | LRN-F19.U1 As a learner, I want a 5-minute practice made from my courses, so that I do not forget.<br>LRN-F19.U2 As a learner, I want to pause or stop it without losing anything, so that it never becomes a duty |
| Preconditions | At least one completed quiz, or a card the learner made |
| Trigger | Learner switches practice on for a course; opens practice; a reminder they allowed |
| Main flow | 1. The system proposes cards from missed and key questions.<br>2. The learner accepts or removes them.<br>3. Due cards appear, at most 20 a day (config).<br>4. The learner recalls, reveals and rates the answer.<br>5. The system plans the next date |
| Alternative flows | Own cards from notes. Offline practice. After a break, due cards are spread over 14 days |
| Result | Updated card schedule |
| Rules | LRN-B18, LRN-B33, LRN-B43 |
| Input | Card answers, own cards, daily limit |
| Output | Due cards, next dates |
| Permissions | The learner only |
| Validation | Front and back 1 to 500 characters |
| Errors | A source question was withdrawn in ASM: its card is retired silently |
| Edge cases | Access to the course ended: cards stay, lesson links say that access ended |
| Depends on | LRN-F04 |
| Integrations | ASM practice items through the ASM interface; INT-40 |
| Screens / Data / API | LRN-S37 / LRN-E20 / LRN-P77, LRN-P90, LRN-P91 |

| ID | The system must |
| --- | --- |
| LRN-F19.R1 | Make cards only after the learner switches practice on for that course |
| LRN-F19.R2 | Schedule by LRN-B43 and show at most the learner's daily limit, 5 to 100, default 20 (config) |
| LRN-F19.R3 | Use no streak loss, ranking or penalty, and send reminders only on days the learner chose |
| LRN-F19.R4 | Send no practice result to instructors, organizations or SKL |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F19.A1 | Given a card at the 7-day step, when it is answered correctly, then it is due after 21 days; when not, then after 1 day | LRN-F19.T1 | unit |
| LRN-F19.A2 | Given 140 overdue cards after a break, when practice opens, then the overdue cards are spread over 14 days | LRN-F19.T2 | unit |
| LRN-F19.A3 | Given an instructor, when they open the learner's data, then no practice data exists there | LRN-F19.T3 | security |

### LRN-F20 Scholarships and financial aid

| Aspect | Specification |
| --- | --- |
| Objective | Open paid learning to people who cannot pay, by rules that are known in advance |
| Users | Learners; sponsors (organizations and the platform); decision-makers |
| User story | LRN-F20.U1 As a learner, I want to know the criteria, the number of places and the decision date, so that I can judge my chance.<br>LRN-F20.U2 As a sponsor, I want to fund places and see the effect without seeing private circumstances.<br>LRN-F20.U3 As a decision-maker, I want applications in one form, so that I treat them equally |
| Preconditions | Open aid programme for the course or path |
| Trigger | "Apply for aid" on a course page |
| Main flow | 1. The sponsor sets courses, criteria, share of the price, places and dates; PAY confirms the funding.<br>2. The learner answers short questions; a document is asked for only if a criterion needs it.<br>3. A named person decides against the criteria.<br>4. Approved: PAY creates the price grant and LRN opens an aid grant on the enrolment.<br>5. The learner starts within 30 days (config) |
| Alternative flows | Partial aid: the rest is paid at checkout. Criterion that the system can check (for example student of a partner institution): approval may be immediate, a decline never is. More suitable applicants than places: the published order, by default a random draw among those who meet the criteria |
| Result | Award with decision and reason; funded access |
| Rules | LRN-B06, LRN-B44 |
| Input | Criteria answers, statement, optional document |
| Output | Decision, funded enrolment, sponsor totals |
| Permissions | `learning.aid.manage`, `learning.aid.decide`; the applicant sees their own |
| Validation | Statement 50 to 1,500 characters; one open application for each programme and person |
| Errors | Places used up during the application: the draft is kept and other programmes are shown |
| Edge cases | Decision-maker knows the applicant: must hand over. Award not used: the place returns after 30 days. False statement found: a person decides; learning results stay. Applicants under 18 cannot apply, because the award is a contract |
| Depends on | LRN-F02; PAY-F03 |
| Integrations | PAY-F03 through its interface; consumes PAY-V03; INT-40, INT-39 |
| Screens / Data / API | LRN-S38, LRN-S39 / LRN-E19, LRN-E22 / LRN-P92, LRN-P93, LRN-P94, LRN-P95, LRN-P96, LRN-P97, LRN-P98 |

| ID | The system must |
| --- | --- |
| LRN-F20.R1 | Publish criteria, amount, places, deadline and decision date before the first application, and refuse stricter criteria afterwards |
| LRN-F20.R2 | Record a named person, a criterion and a reason for every decline |
| LRN-F20.R3 | Never award more places than are funded, also with simultaneous decisions |
| LRN-F20.R4 | Hide aid as the source of access from instructors, co-learners, employers, certificates and reviews |
| LRN-F20.R5 | Give sponsors only totals (applications, awards, starts, completions) for groups of at least 10 |
| LRN-F20.R6 | Delete statements and documents 90 days (config) after the decision, and keep the decision |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F20.A1 | Given 1 place left, when two decision-makers approve two people at once, then one approval succeeds and the other is told that no place is left | LRN-F20.T1 | integration |
| LRN-F20.A2 | Given an aid-funded learner, when the instructor opens the learner list, then nothing shows how access was funded | LRN-F20.T2 | security |
| LRN-F20.A3 | Given a decline without a reason, when it is saved, then it is refused | LRN-F20.T3 | API |
| LRN-F20.A4 | Given a decision 91 days ago, when the retention job has run, then the statement is gone and the decision remains | LRN-F20.T4 | integration |
