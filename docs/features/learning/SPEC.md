# Learning features

This file specifies the Learning domain (LRN): finding a course, taking it, being assessed on it, teaching it, and running it for a cohort, an institution or an employer. Entities are in the [data part](DATA.md), operations in the [API part](API.md), screens in the [screen part](SCREENS.md) and tasks in the [backlog part](BACKLOG.md).

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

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
| LRN-B25 | If a review is missing 5 days after assignment (config) it is given to another person. If fewer than 2 reviews exist 10 days after submission (config) the work goes to the instructor. If the instructor has not graded it after 7 more days (config) it is accepted without a score, its weight leaves the course score, and it gives no graded evidence. Work that waits for a named grader from the start follows the same times: it is due 10 days after submission (config) and, 7 days later (config), is accepted without a score. A capstone is never accepted without a score (LRN-B29): 17 days after submission (config) another grader named by the course staff takes it. Two reviews that disagree go to the instructor under the same two 7-day limits | A learner is never blocked by the silence of others |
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

### LRN features

| Feature | Name |
| --- | --- |
| [LRN-F01](spec/LRN-F01.md) | Course catalogue and discovery |
| [LRN-F02](spec/LRN-F02.md) | Course page and enrolment |
| [LRN-F03](spec/LRN-F03.md) | Learning player |
| [LRN-F04](spec/LRN-F04.md) | Quizzes and knowledge checks |
| [LRN-F05](spec/LRN-F05.md) | Assignments and peer review |
| [LRN-F06](spec/LRN-F06.md) | Guided projects |
| [LRN-F07](spec/LRN-F07.md) | Learning paths and specializations |
| [LRN-F08](spec/LRN-F08.md) | Cohort learning |
| [LRN-F09](spec/LRN-F09.md) | Live sessions |
| [LRN-F10](spec/LRN-F10.md) | Course questions and notes |
| [LRN-F11](spec/LRN-F11.md) | Course authoring studio |
| [LRN-F12](spec/LRN-F12.md) | Course quality review and publishing |
| [LRN-F13](spec/LRN-F13.md) | Instructor profile and dashboard |
| [LRN-F14](spec/LRN-F14.md) | Course reviews |
| [LRN-F15](spec/LRN-F15.md) | Completion and certificates |
| [LRN-F16](spec/LRN-F16.md) | Learning analytics |
| [LRN-F17](spec/LRN-F17.md) | Academic programmes and credit |
| [LRN-F18](spec/LRN-F18.md) | Learning-tool interoperability |
| [LRN-F19](spec/LRN-F19.md) | Review practice |
| [LRN-F20](spec/LRN-F20.md) | Scholarships and financial aid |
