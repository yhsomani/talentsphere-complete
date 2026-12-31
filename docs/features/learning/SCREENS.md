# Screens: learning

Screens of the LRN domain. Inherited layouts, states, field defaults, accessibility and analytics are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses are in the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md); patterns (PAT) are in the [UX specification](../../03-experience/UX_SPECIFICATION.md) and components (CMP) in the [design system](../../03-experience/DESIGN_SYSTEM.md).

`{base}` in a route is `/teach` for an independent instructor and `/o/{orgHandle}` for an organization. A row that is missing from a screen means that the inherited default applies; validation is then in the field table, if there is one. A quiz is ungraded and a test is graded; the screens use these two words only in that sense.

```mermaid
flowchart LR
  S01["S01 Catalogue"] --> S02["S02 Compare"]
  S01 --> S03["S03 Course page"]
  S01 --> S11["S11 Path"]
  S02 --> S03
  S03 --> S04["S04 Enrol"]
  S03 --> S26["S26 Instructor"]
  S03 --> S38["S38 Aid"]
  S04 --> S06["S06 Player"]
  S05["S05 My learning"] --> S06
  S05 --> S31["S31 My progress"]
  S05 --> S37["S37 Practice"]
  S05 --> S34["S34 Academic record"]
  S06 --> S07["S07 Quiz and test"]
  S06 --> S08["S08 Assignment"]
  S08 --> S09["S09 Peer review"]
  S06 --> S10["S10 Project"]
  S06 --> S17["S17 Questions"]
  S06 --> S18["S18 Notes"]
  S06 --> S30["S30 Completion"]
  S30 --> S29["S29 Review"]
  S05 --> S13["S13 Cohort"]
  S13 --> S15["S15 Live session"]
```

```mermaid
flowchart LR
  S27["S27 Teaching home"] --> S19["S19 Courses"]
  S27 --> S28["S28 Grading"]
  S27 --> S17["S17 Questions"]
  S19 --> S20["S20 Course editor"]
  S20 --> S21["S21 Lesson editor"]
  S20 --> S23["S23 Authors and shares"]
  S20 --> S22["S22 Preview and submit"]
  S22 --> S25["S25 Quality review"]
  S24["S24 Review queue"] --> S25
  S19 --> S32["S32 Course figures"]
  S19 --> S14["S14 Cohorts"]
  S14 --> S16["S16 Session setup"]
  S19 --> S12["S12 Path builder"]
  S19 --> S35["S35 Import and export"]
  S36["S36 Learning tools"] --> S21
  S33["S33 Academic programme"] --> S14
  S39["S39 Aid management"]
```

## Finding and enrolling

### LRN-S01 Course catalogue

| Aspect | Specification |
| --- | --- |
| Route | `/courses`, paths under `/paths` |
| Purpose | Find a course or path by skill and honest facts |
| Persona and access | Learner, visitor; PUB |
| Reached from / leads to | [rail] Learn, Courses and paths; PLT-S04, CAR-S03 / LRN-S02, LRN-S03, LRN-S11 |
| Layout | LT-LIST; filters left, cards right, no preview |
| Sections and components | Reason line when opened from a gap; CMP-35 search; CMP-27 filters: skill, language, captions, level, effort, price, graded work, credit, provider, updated; CMP-40 cards with all facts of LRN-F01.R2; CMP-55 label; compare tray for 2 to 4 |
| Data | LRN-E01, LRN-E02, LRN-E10 |
| Actions | Search and filter LRN-P01; add to comparison; save the search (PLT-F03) |
| Validation | Search up to 100 characters; fifth course: "You can compare up to 4 courses" |
| States | Empty: "No course matches all your filters. Without 'Hindi captions' there are 6." Search down: list by skill with "Search is not available now. You can browse by skill." |
| Small screen | Filters in a sheet with the count on its button; compare tray fixed at the bottom |
| Accessibility extras | "Promoted" is read before the title; result count is announced after filtering |
| Analytics events | `catalogue_filtered`, `course_compared`, `course_opened` |
| Features | LRN-F01, LRN-F07 |

### LRN-S02 Compare courses

| Aspect | Specification |
| --- | --- |
| Route | `/courses?compare={id},{id}` |
| Purpose | Choose between 2 to 4 courses on equal facts |
| Persona and access | Learner; PUB |
| Reached from / leads to | LRN-S01 / LRN-S03 |
| Layout | LT-DETAIL without side column; one table, first column fixed |
| Sections and components | PAT-13. Rows as in LRN-F01.R5; "Show differences only" switch; definition links |
| Data | LRN-E01, LRN-E02, LRN-E15 |
| Actions | Remove a course; open it; LRN-P01 |
| Validation | At least 2 |
| States | One left: "Add another course to compare." with "Back to courses" |
| Small screen | One fact at a time as a list of courses |
| Accessibility extras | Real table with row and column headers |
| Analytics events | `comparison_viewed` |
| Features | LRN-F01 |

### LRN-S03 Course page

| Aspect | Specification |
| --- | --- |
| Route | `/courses/{courseId}/{slug}` |
| Purpose | Judge a course and start it |
| Persona and access | Everyone; PUB, members for organization courses |
| Reached from / leads to | LRN-S01, search, plan / LRN-S04, LRN-S06, LRN-S26, LRN-S38, LRN-S29, MSG-S02, ORG-S16 |
| Layout | LT-DETAIL; side column with price, access, start dates and main action |
| Sections and components | Outcomes, each with its lessons and tasks; who it is for and not for; requirements; outline with type, length and samples; "How you complete it" with weights; "What it proves" with CMP-36; instructor with CMP-56; facts with definitions; version notes; refund terms; cohorts; reviews with progress of the reviewer and a "Completed only" filter; aid link |
| Data | LRN-E01, LRN-E02, LRN-E04, LRN-E11, LRN-E15, LRN-E24 |
| Actions | Enrol or Continue LRN-P06; play a sample LRN-P02; reviews LRN-P03; report (PAT-26); add to plan (CAR) |
| States | Reviews empty: "No reviews yet. Learners can write one after a quarter of the course." Paused: "This course is not taking new learners now." Withdrawn: "This course is no longer offered" with similar courses |
| Small screen | Price and action fixed at the bottom; outline closed by default |
| Accessibility extras | Sample player with captions on when the system asks for them |
| Analytics events | `sample_played`, `enrol_started`, `reviews_filtered` |
| Features | LRN-F01, LRN-F02, LRN-F14 |

### LRN-S04 Enrol

| Aspect | Specification |
| --- | --- |
| Route | `/courses/{courseId}/{slug}/enrol` |
| Purpose | Confirm what the person will get, then enrol or pay |
| Persona and access | Learner; USR |
| Reached from / leads to | LRN-S03 / LRN-S06, or PAY-S02 checkout |
| Layout | LT-FOCUS |
| Sections and components | Chosen format and dates; summary: version, access, effort, completion rule, certificate, who sees progress; prerequisite advice with own evidence; CMP-49 price |
| Data | LRN-E02, LRN-E05, LRN-E11 |
| Actions | "Start course", "Go to payment" LRN-P06 |
| Validation | A cohort must have places |
| States | Payment pending: "Payment received, opening your course", refreshed by the live stream. Full: "This cohort is full. The next one starts on 3 May." Under 18 and paid: "A guardian can buy this from their own account" |
| Small screen | Action fixed at the bottom |
| Accessibility extras | Price and terms come before the button in reading order |
| Analytics events | `enrol_confirmed` with source kind free or paid only |
| Features | LRN-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S04.cohort_id | When do you want to learn? | Radio | Yes | At your own pace, or the next cohort if the course has no self-paced form | Open cohorts with places | "Choose a start date or your own pace" | Hidden if there is one choice |
| LRN-S04.acknowledged_prerequisites | I know that this course expects these skills | Checkbox | When a prerequisite is not proven | Off | Must be on | "Confirm that you have read what the course expects" | Not stored after enrolment |

### LRN-S05 My learning

| Aspect | Specification |
| --- | --- |
| Route | `/learn` |
| Purpose | Continue, and see what is due |
| Persona and access | Learner; USR |
| Reached from / leads to | [rail] Learn, My learning; PLT-S03 / LRN-S06, LRN-S13, LRN-S30, LRN-S31, LRN-S34, LRN-S37, LRN-S08, LRN-S09, LRN-S18 |
| Layout | LT-DASH |
| Sections and components | Continue; due soon (tests, assignments, reviews to give, sessions); active, completed and ended courses; paths; practice due; version offers; aid applications; assignment card for a course already started: who assigned it, due date, what the organization would see, "Link" and "Keep private" ("They will see it as not started"); course announcements with "edited" or "retracted", "Report" (CMP-48) and "Switch off for this course" |
| Data | LRN-E05, LRN-E09, LRN-E20, LRN-E21 |
| Actions | LRN-P07, LRN-P28, LRN-P19; leave a course LRN-P09 with PAT-10; take or keep a version LRN-P10 after the list of differences; accept or refuse an assignment LRN-P99; announcements LRN-P105, switch off LRN-P77 |
| States | Empty: "Courses you start appear here. Pick a skill you want to show, and we list courses that end in proof." with "Find a course". Ended access: "Access ended on 4 June. Your notes and results are still here." |
| Small screen | Continue card first |
| Accessibility extras | Progress as text, not only a bar |
| Analytics events | `course_continued`, `course_left` |
| Features | LRN-F02, LRN-F16, LRN-F07 |

## Learning

### LRN-S06 Lesson player

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/lessons/{lessonId}` |
| Purpose | Learn, on any device and connection |
| Persona and access | Learner with open access; staff in preview |
| Reached from / leads to | LRN-S05, LRN-S03 / [next] next lesson, LRN-S07, LRN-S08, LRN-S10, LRN-S17, LRN-S30, ASM-S04, LRN-S18, PLT-S09, PLT-S13; [external] an outside tool launched inside the player (INT-52) |
| Layout | LT-PLAYER; content, outline right, tools tabs below: Transcript, Notes, Questions, Material |
| Sections and components | CMP-52 player (speed, quality, audio only, captions); reading view with text size; sandboxed frame for interactive, embedded and external content with the provider's name; completion line that states what is missing, for example "Watch 4 more minutes or read the transcript"; learning helper CMP-45 with source links; offline switch; "Report a problem" with the lesson |
| Data | LRN-E03, LRN-E04, LRN-E05, LRN-E06, LRN-E14 |
| Actions | Load LRN-P11; progress LRN-P12; confirm LRN-P13; launch LRN-P14; note LRN-P49; ask LRN-P45; report LRN-P102 |
| Validation | "I have read this" is active after the time floor, with the remaining time shown |
| States | Media preparing: "This video is still being prepared. You can read the transcript." Offline: "Offline. Your progress is kept on this device and sent later." Tool failed: "The tool did not answer. Try again." Access ended: LRN-S05 text |
| Small screen | Content first; outline and tools in tabs; picture stays while reading the transcript |
| Accessibility extras | Full keyboard map; no automatic play; transcript follows the video only when asked; frame has a title and a way out |
| Analytics events | `lesson_opened`, `lesson_completed` with type and basis |
| Features | LRN-F03, LRN-F10 |

### LRN-S07 Quiz and test in a course

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/lessons/{lessonId}` with type quiz or test |
| Purpose | Check understanding, or be graded, with rules known first |
| Persona and access | Learner |
| Reached from / leads to | LRN-S06 / ASM-S09 for a graded attempt; LRN-S06 for the next lesson |
| Layout | LT-PLAYER; for a test LT-FOCUS |
| Sections and components | Start card: counts or not, questions, time, attempts left, pass mark, allowed help; the ASM delivery component; result with score, explanations and lesson links |
| Data | LRN-E04, LRN-E06; ASM-E06 through ASM |
| Actions | Start LRN-P14; answers through ASM; ask for one more attempt LRN-P45 with audience staff |
| Validation | By ASM |
| States | Waiting time: "You can try again today at 16:40." Start failed: "The test cannot start now. Your attempt was not used." Written answers: "A person will grade 2 answers. You will hear by 14 May." |
| Small screen | One question at a time |
| Accessibility extras | Time left announced at 10 minutes, 5 minutes and 1 minute; extra time from ASM shown on the start card |
| Analytics events | `quiz_started`, `quiz_finished` without scores |
| Features | LRN-F04 |

### LRN-S08 Assignment

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/lessons/{lessonId}` with type assignment |
| Purpose | Do, submit and learn from graded work |
| Persona and access | Learner; `learning.submission.create` |
| Reached from / leads to | LRN-S06, LRN-S05 / LRN-S09 |
| Layout | LT-FORM; side column with rubric, due date and rules |
| Sections and components | Task; rubric CMP-43 read-only; dates and late rule with an example deduction; editor; CMP-14 files; CMP-41 timeline: submitted, reviews, grade, with latest dates; result by criterion; similarity panel with passages and "This is an indicator, not a finding"; request buttons; for a listed team member "Confirm my part" or "Remove my name" |
| Data | LRN-E07, LRN-E08, LRN-E09 |
| Actions | Load LRN-P15; autosave LRN-P16; submit LRN-P17 (PAT-10); requests LRN-P18; rate a review LRN-P20; confirm LRN-P16, remove own name LRN-P108 |
| States | Receipt: "Submitted on 10 February at 18:20. 10 points are deducted because it was late." Closed: "Closed on 12 March. You can ask for an extension." Waiting for a grader: the date by which the grade is due; a capstone past it shows "Another grader now has your work." Ungraded: "Nobody graded this in time. It counts as done, without points, and your other work decides the score." |
| Small screen | Rubric opens as a sheet |
| Accessibility extras | Rubric as a table with headers; deadline in words and time zone |
| Analytics events | `assignment_submitted`, `extension_requested` |
| Features | LRN-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S08.content | Your work | Rich text | If text is the only accepted form | Empty | Up to 50,000 characters | "Shorten your text to 50,000 characters" | Autosave |
| LRN-S08.file_ids | Files | File | If files are the only accepted form | None | Up to 10 of 100 MB, listed types | "This file type is not accepted. Use PDF, DOCX, PNG or ZIP" (from the task) | Names hidden from reviewers |
| LRN-S08.links | Links | URL list | If links are the only accepted form | None | Up to 10 | "Enter an address that starts with https://" | |
| LRN-S08.team | Who worked on this? | Person picker with part | If the task allows teams | Self | Up to 8, enrolled in the course; part 10 to 300 characters | "Describe each person's part" | Each member confirms; an unconfirmed part shows "not confirmed" and does not block submitting |
| LRN-S08.sources | Sources you used | Text area | No | Empty | Up to 2,000 | "Use at most 2,000 characters" | Part of `declaration` |
| LRN-S08.ai_use | How you used AI | Text area | If AI was used and the task allows it | Empty | Up to 1,000 | "Say how you used AI" | With "I did not use AI" as a choice |
| LRN-S08.own_work | This is my own work, apart from the sources named | Checkbox | Yes | Off | Must be on | "Confirm that this is your own work" | Asked at submit |
| LRN-S08.request_text | Reason or question | Text area | In a request | Empty | 20 to 3,000 | "Write at least 20 characters" | Private: "You do not have to give health details" |

### LRN-S09 Peer review

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/reviews/{reviewId}` |
| Purpose | Judge another learner's work fairly and usefully |
| Persona and access | Assigned reviewer; `learning.peer_review.create` |
| Reached from / leads to | LRN-S05, LRN-S08 / [next] next review, or LRN-S05 when none waits |
| Layout | LT-PLAYER; work left, rubric right |
| Sections and components | Progress "Practice 1 of 2" or "Review 2 of 3"; work without name; CMP-43; tips for comments; after practice, own scores beside the reference with an explanation |
| Data | LRN-E07, LRN-E08, LRN-E09 |
| Actions | LRN-P19, LRN-P20; "I know whose work this is", "I cannot open it", report (PAT-26) |
| States | None: "No reviews are waiting. We will tell you when one arrives." Taken over: "This review was given to someone else because its date passed." |
| Small screen | Tabs Work and Rubric |
| Accessibility extras | If the work itself is not accessible, "I cannot open it" gives another one without penalty |
| Analytics events | `peer_review_submitted` |
| Features | LRN-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S09.criterion_scores | (name of each criterion) | Radio by level | Yes | None | One level each | "Choose a level for 'Method'" | Optional comment up to 1,000 each |
| LRN-S09.overall_comment | What works, and what would you improve? | Text area | Yes | Empty | 40 to 3,000; own name gives a warning | "Write at least 40 characters, so that it helps" | |
| LRN-S09.return_reason | Why do you hand this back? | Radio | When handing back | None | Listed values | "Choose a reason" | |

### LRN-S10 Guided project

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/lessons/{lessonId}` with type project |
| Purpose | Build something real, step by step |
| Persona and access | Learner |
| Reached from / leads to | LRN-S06 / LRN-S30, portfolio draft (PRJ) |
| Layout | LT-PLAYER; steps left, work area right |
| Sections and components | Brief and what it proves; steps with goal, check and hints; supplied material marked "Provided by the course"; results; reflection; CMP-51 for code steps |
| Data | LRN-E04, LRN-E06, LRN-E08 |
| Actions | Save and check LRN-P25; complete LRN-P26 |
| States | Finished: "Project finished. A private draft is in your portfolio. Nobody sees it until you publish it." Check failed to run: "We could not check this step. You can continue." |
| Small screen | One step at a time; says that a wide screen is better for code |
| Accessibility extras | Check results are announced and say what to change |
| Analytics events | `project_step_done`, `project_completed` |
| Features | LRN-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S10.file_ids | Your files | File | One result of any kind | None | Up to 10 of 100 MB | "Add a file, a link or a text as your result" | |
| LRN-S10.links | Links to your result | URL list | One result of any kind | None | Up to 10 | "Enter an address that starts with https://" | |
| LRN-S10.reflection | Which decisions were yours, and why? | Text area | Yes | Empty | 100 to 3,000 | "Write at least 100 characters" | Goes into the draft |
| LRN-S10.own_work | I did this myself, apart from the material provided | Checkbox | Yes | Off | Must be on | "Confirm that you did this yourself" | |

### LRN-S11 Learning path

| Aspect | Specification |
| --- | --- |
| Route | `/paths/{pathId}/{slug}`; own route `/learn/paths/{pathEnrolmentId}` |
| Purpose | See the whole route, then follow it |
| Persona and access | PUB; own route USR |
| Reached from / leads to | LRN-S01, plan / LRN-S03, LRN-S06 |
| Layout | LT-DETAIL |
| Sections and components | Totals of time and price; steps with state: done, met by evidence (linked), open, locked with the reason; choice steps; capstone; exemption request; credential |
| Data | LRN-E10, LRN-E21, LRN-E05 |
| Actions | LRN-P05, LRN-P27, LRN-P28; ask for an exemption LRN-P29 |
| Validation | Exemption: 1 to 10 evidence items; text up to 1,000 characters |
| States | Step waived: "This course is no longer offered. The path owner waived this step." |
| Small screen | Vertical list with the current step open |
| Accessibility extras | State is text; order is a numbered list |
| Analytics events | `path_started`, `exemption_requested` |
| Features | LRN-F07 |

### LRN-S13 Cohort

| Aspect | Specification |
| --- | --- |
| Route | `/learn/cohorts/{cohortId}` |
| Purpose | Know what happens when, with whom |
| Persona and access | Members and staff |
| Reached from / leads to | LRN-S05 / LRN-S06, LRN-S15, community space (COM) |
| Layout | LT-DETAIL |
| Sections and components | This week; schedule with local times; sessions; staff; members who chose to show their name; link to the space; choice card after a move or cancellation |
| Data | LRN-E11, LRN-E12, LRN-E05 |
| Actions | LRN-P36; own choice LRN-P37 |
| Validation | One choice |
| States | Cancelled: "This cohort will not start: too few people joined. Choose by 9 May: the group of 1 June, your own pace, or a refund. Your access stays until then." Stopped: "This cohort was stopped: {reason}. Choose by {date}." |
| Small screen | This week first |
| Accessibility extras | Schedule as a list, not only a calendar grid |
| Analytics events | `cohort_choice_made` |
| Features | LRN-F08 |

### LRN-S15 Live session

| Aspect | Specification |
| --- | --- |
| Route | `/learn/sessions/{sessionId}` |
| Purpose | Prepare, join, and later watch |
| Persona and access | Members and staff |
| Reached from / leads to | LRN-S13, PLT-S19, PLT-S01 reminder / PLT-S21 room; recording in PLT-S09 |
| Layout | LT-FOCUS before, LT-PLAYER in the room and for the recording |
| Sections and components | Time, agenda, attendance rule; recording notice; PAT-14 device check; room with chat, hand, polls, captions, recording sign; afterwards own attendance with "Something wrong?", recording with captions and deletion date |
| Data | LRN-E12 |
| Actions | Join LRN-P41; ask for a correction (private question, LRN-P45) |
| Validation | A choice is required if recording is planned |
| States | Early: "The room opens at 17:45." Not held: "This session did not take place. It does not count against you." |
| Small screen | Chat and people in tabs; audio-only switch |
| Accessibility extras | Live captions where the room provides them; chat and polls usable by keyboard and screen reader |
| Analytics events | `session_joined` |
| Features | LRN-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S15.recording_choice | This session will be recorded. How do you want to take part? | Radio: "Record me" / "Join without being recorded: camera and microphone stay off, your name is hidden, your chat is left out" | If recording is planned | None | One of two | "Choose how you want to take part" | Can be changed during the session |

### LRN-S17 Course questions

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/questions`; staff `{base}/questions` |
| Purpose | Ask, answer and find answers |
| Persona and access | Learners with open access; course staff |
| Reached from / leads to | LRN-S06, LRN-S27 / LRN-S06 at the lesson minute |
| Layout | LT-LIST with preview |
| Sections and components | Search; filters lesson, unanswered, mine; staff: held, due; CMP-53 thread; "Course staff" label; accepted answer first |
| Data | LRN-E13 |
| Actions | LRN-P44, LRN-P45, LRN-P46, LRN-P47; report (PAT-26) |
| States | Empty: "Ask the first question. Others with the same doubt will thank you." Held: "Only the course staff can see this now, because it is about graded work." |
| Small screen | Thread on its own page |
| Accessibility extras | Replies have headings with author role and time |
| Analytics events | `question_asked`, `answer_accepted` |
| Features | LRN-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S17.title | Your question in one sentence | Text | Yes | Empty | 10 to 150 | "Write at least 10 characters" | Similar questions appear below |
| LRN-S17.body | What did you try? | Rich text | No | Empty | Up to 5,000 | "Use at most 5,000 characters" | |
| LRN-S17.lesson_key | Lesson and time | Select | No | Current lesson and time | Lesson of the course | "Choose a lesson" | |
| LRN-S17.audience | Who can see it? | Radio | Yes | Everyone in the course | Course, staff only | "Choose who can see it" | |
| LRN-S17.answer_body | Your answer | Rich text | To answer | Empty | 2 to 5,000 | "Write an answer" | |

### LRN-S18 My notes

| Aspect | Specification |
| --- | --- |
| Route | `/learn/notes`, and a tab in LRN-S06 |
| Purpose | Keep and find private notes |
| Persona and access | Owner only |
| Reached from / leads to | LRN-S05, LRN-S06 / LRN-S06 at the lesson minute |
| Layout | LT-LIST with preview |
| Sections and components | "Only you can see your notes"; search; by course; export; make a practice card |
| Data | LRN-E14 |
| Actions | LRN-P48, LRN-P49, LRN-P50 with PAT-09; LRN-P91 |
| States | Empty: "Write a note while you learn. It keeps the lesson and the minute." Conflict: PAT-23 |
| Small screen | List, then note |
| Features | LRN-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S18.body | Note | Rich text | Yes | Empty | 1 to 10,000 | "Shorten your note to 10,000 characters" | Autosave |

### LRN-S29 Write a course review

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/review` |
| Purpose | Tell others what the course is like |
| Persona and access | Learner with at least 25% done |
| Reached from / leads to | LRN-S30, LRN-S03 / LRN-S03 |
| Layout | LT-FOCUS |
| Sections and components | Four scores; text; preview line "Written after 60% of the course, version 2.1" |
| Data | LRN-E15 |
| Actions | LRN-P70, LRN-P71 |
| States | Too early: "You can review after 3 more required items." Published: "Your review is online. You can change it at any time." |
| Accessibility extras | Scores are radio groups with words, not only stars |
| Analytics events | `review_published` |
| Features | LRN-F14 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S29.overall | Overall | Radio 1 to 5 | Yes | None | 1 to 5 | "Choose an overall rating" | Words from "Poor" to "Excellent" |
| LRN-S29.clarity | Clear teaching | Radio 1 to 5 | Yes | None | 1 to 5 | "Rate how clear it was" | |
| LRN-S29.usefulness | Useful for my goal | Radio 1 to 5 | Yes | None | 1 to 5 | "Rate how useful it was" | |
| LRN-S29.as_described | As described on its page | Radio 1 to 5 | Yes | None | 1 to 5 | "Rate whether it matched its description" | |
| LRN-S29.body | What should others know? | Text area | No | Empty | Empty or 30 to 3,000 | "Write at least 30 characters or leave it empty" | |
| LRN-S29.show_name | Show my name | Switch | Yes | Off | — | — | Off shows "A learner" |

### LRN-S30 Completion and certificate

| Aspect | Specification |
| --- | --- |
| Route | `/learn/{enrolmentId}/completion` |
| Purpose | See what is missing, then get the certificate |
| Persona and access | Learner, also after access ended |
| Reached from / leads to | LRN-S06, LRN-S05 / credential (CRD), LRN-S29, profile |
| Layout | LT-DETAIL |
| Sections and components | Checklist with state and score; "What this proves" with CMP-36; name confirmation; CMP-44; next: add to profile, share (separate choice), related jobs and next course; revocation notice with reason and appeal |
| Data | LRN-E05, LRN-E06 |
| Actions | LRN-P08, LRN-P73 |
| States | Not complete: "2 items are missing, and your score is 58%. You need 60%. You can still improve the test 'Joins'." Pending: "Certificate pending. Your completion is recorded." |
| Accessibility extras | No motion or sound for the success |
| Analytics events | `certificate_requested` |
| Features | LRN-F15 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S30.name_source | Name on the certificate | Radio: profile name, profile name marked verified by a matching identity check | Yes | Profile name | Name must exist | "Add a name to your profile first" | To CRD |
| LRN-S30.show_score | Show my score on the certificate | Switch | If graded | Off | — | — | To CRD |

### LRN-S31 My progress

| Aspect | Specification |
| --- | --- |
| Route | `/learn/progress` |
| Purpose | Steer one's own pace, and see what others see |
| Persona and access | Learner |
| Reached from / leads to | LRN-S05, suggestion message / LRN-S06 |
| Layout | LT-DASH |
| Sections and components | By course: time by week against the goal, realistic finish date, dates; suggestion card with reason; "Who can see what" table; settings |
| Data | LRN-E05, LRN-E06 |
| Actions | LRN-P74, LRN-P77 |
| States | Empty: "Start a course to see your pace here." |
| Small screen | One course at a time |
| Accessibility extras | CMP-54 with a table view |
| Analytics events | `goal_set`, `support_sharing_changed` |
| Features | LRN-F16 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S31.weekly_goal_minutes | Weekly goal | Number, hours and minutes | No | None | 15 to 2,400 minutes | "Enter 15 minutes to 40 hours" | `settings` |
| LRN-S31.paused_until | Pause until | Date | No | None | Up to 90 days ahead | "Choose a date within 90 days" | No warnings while paused |
| LRN-S31.support_sharing | Let the course staff know if I fall behind | Switch | Yes | On, explained at enrolment | — | — | Off: nothing is shared |

### LRN-S34 My academic record

| Aspect | Specification |
| --- | --- |
| Route | `/learn/academic-record` |
| Purpose | See credit, get a transcript, report an error |
| Persona and access | Student; USR |
| Reached from / leads to | LRN-S05 / CRD-S02 when the transcript is issued; [stay] request and error-report states on this screen |
| Layout | LT-DETAIL |
| Sections and components | Awarding body first; terms with courses, credits, grades; replaced records closed below their correction; total against required; requests; own error reports with the date an answer is due, then the answer |
| Data | LRN-E17, LRN-E18, LRN-E27 |
| Actions | LRN-P83; transcript and error report LRN-P84 |
| States | Empty: "Your institution has not recorded credit yet." Requested: "Your institution's transcript is being prepared. We will tell you when it is ready." |
| Small screen | Terms as cards |
| Accessibility extras | Record as tables with captions |
| Analytics events | `transcript_requested` |
| Features | LRN-F17 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S34.text | What is wrong? | Text area | For an error report | Empty | 20 to 2,000 | "Say which record is wrong and why" | Goes to the institution |

### LRN-S37 Practice

| Aspect | Specification |
| --- | --- |
| Route | `/learn/practice` |
| Purpose | Recall what was learned, in a few minutes |
| Persona and access | Owner only |
| Reached from / leads to | LRN-S05, PLT-S01 reminder / LRN-S06 at the lesson |
| Layout | LT-FOCUS |
| Sections and components | Card: question, "Show answer", "I knew it" and "I did not know it"; next date; proposed cards; own card; daily limit and reminder days |
| Data | LRN-E20 |
| Actions | LRN-P90, LRN-P91, LRN-P77 |
| States | Done: "Nothing more today. The next cards are due on Thursday." Empty: "Switch on practice for a course, and we suggest cards from its quizzes." |
| Small screen | Buttons at the bottom |
| Accessibility extras | Keys for reveal and answer; no time limit |
| Analytics events | `practice_finished` |
| Features | LRN-F19 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S37.front | Question | Text area | For an own card | Empty | 1 to 500 | "Write a question" | |
| LRN-S37.back | Answer | Text area | For an own card | Empty | 1 to 500 | "Write the answer" | |
| LRN-S37.daily_cards | Cards a day | Number | Yes | 20 | 5 to 100 | "Enter 5 to 100" | `settings` |
| LRN-S37.reminder_days | Remind me on | Checkboxes | No | None | Days of the week | — | `settings`; no day chosen, no reminder |

### LRN-S38 Financial aid

| Aspect | Specification |
| --- | --- |
| Route | `/courses/{courseId}/{slug}/aid`; own applications in LRN-S05 |
| Purpose | Judge the chance and apply |
| Persona and access | PUB to read; USR of 18 or older to apply |
| Reached from / leads to | LRN-S03 / LRN-S05 |
| Layout | LT-FORM |
| Sections and components | Criteria, share covered, places left, deadline, decision date, how places are given; "The instructor and other learners will not know"; form; status timeline |
| Data | LRN-E22, LRN-E19 |
| Actions | LRN-P92, LRN-P93, LRN-P94 |
| States | None: "No aid is open for this course now." Approved: "You have a place. Start by 30 June." Declined: reason, criterion and other open programmes |
| Small screen | Criteria before the form |
| Analytics events | `aid_applied` without answers |
| Features | LRN-F20 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S38.answers | (text of each criterion) | As the criterion says | Yes | Empty | By type | "Answer this question" | Autosave of the draft on the device |
| LRN-S38.statement | How will this course help you? | Text area | Yes | Empty | 50 to 1,500 | "Write at least 50 characters" | Deleted 90 days after the decision |
| LRN-S38.document_file_id | Document | File | Only if a criterion asks | None | PDF, JPG, PNG; 10 MB | "Add a PDF or picture of up to 10 MB" | Seen by decision-makers only |

## Teaching

### LRN-S27 Teaching home

| Aspect | Specification |
| --- | --- |
| Route | `/teach`; in an organization the same list is part of `/o/{orgHandle}/home` |
| Purpose | Do what learners are waiting for |
| Persona and access | Instructor, faculty |
| Reached from / leads to | IDN-S09 context switch / LRN-S28, LRN-S17, LRN-S19, LRN-S32, LRN-S16 |
| Layout | LT-DASH |
| Sections and components | Work by due time with counts; sessions of 7 days; support list entry; courses with figures; earnings card by PAY (personal context only); set-up steps for new instructors; sent announcements with "Edit" and "Retract" |
| Data | LRN-E08, LRN-E13, LRN-E16, LRN-E12 |
| Actions | LRN-P51, LRN-P21, LRN-P44; announcement LRN-P78, edit or retract LRN-P104 |
| States | Empty: "Nothing is waiting. Your next session is on Tuesday." Earnings: "Earnings can't be loaded now" with "Try again" |
| Small screen | Work first |
| Accessibility extras | Due times in words |
| Analytics events | `work_item_opened`, `announcement_sent` |
| Features | LRN-F13, LRN-F16 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S27.subject | Subject of the announcement | Text | Yes | Empty | 3 to 120 | "Write a subject" | |
| LRN-S27.text | Announcement | Text area | Yes | Empty | 10 to 3,000 | "Write a message of at least 10 characters" | |
| LRN-S27.promotes_purchase | This asks learners to buy something | Checkbox | No | Off | — | — | Not sent to people under 18 |

### LRN-S19 Courses

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses` |
| Purpose | See and start courses, paths and imports |
| Persona and access | `learning.course.read` |
| Reached from / leads to | LRN-S27 / LRN-S20, LRN-S12, LRN-S14, LRN-S32, LRN-S35, LRN-S39 |
| Layout | LT-LIST |
| Sections and components | CMP-26: title, version, state, role, learners, last change; tabs Courses and Paths; open invitations as co-author |
| Data | LRN-E01, LRN-E02, LRN-E10 |
| Actions | New LRN-P52; new version LRN-P60; pause or withdraw LRN-P65 (PAT-08, says what learners keep) |
| Validation | New course: title 10 to 120 characters, language, level, visibility (fields of LRN-S20) |
| States | Empty: "Teach something you can prove. Start with what a learner will be able to do." with "New course" |
| Small screen | Cards |
| Analytics events | `course_created` |
| Features | LRN-F11, LRN-F12 |

### LRN-S20 Course editor

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/{courseId}/edit` |
| Purpose | Build the course from its outcomes |
| Persona and access | `learning.course.update` |
| Reached from / leads to | LRN-S19 / LRN-S21, LRN-S22, LRN-S23, ASM-S06 |
| Layout | LT-FORM; sections Basics, Outcomes, Outline, Completion, Page, Price; side column with readiness |
| Sections and components | Outcome map: outcome by lesson and task, gaps marked; outline with move by drag or menu; computed effort; version type and affected learners; who is editing; restore points |
| Data | LRN-E02, LRN-E03, LRN-E04 |
| Actions | LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P58; check LRN-P61 |
| States | In review: "This version is with a reviewer until 14 May. Take it back to edit." Conflict: PAT-23 |
| Small screen | Text edits and order; says that a wide screen is better |
| Accessibility extras | "Move up", "Move down", "Move to module" for each row |
| Analytics events | `draft_saved` at most once in 10 minutes |
| Features | LRN-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S20.title | Title | Text | Yes | Empty | 10 to 120 | "Enter a title of at least 10 characters" | Autosave for all fields |
| LRN-S20.summary | Summary | Text area | Yes | Empty | 50 to 300 | "Write 50 to 300 characters" | |
| LRN-S20.description | Description | Rich text | Yes | Empty | 200 to 10,000 | "Write at least 200 characters" | |
| LRN-S20.language | Language of the lessons | Select | Yes | Interface language | Supported languages | "Choose a language" | |
| LRN-S20.level | Level | Radio | Yes | None | Introductory, intermediate, advanced | "Choose a level" | |
| LRN-S20.audience | Who is it for, and who is it not for? | Text area | Yes | Empty | 30 to 500 | "Write at least 30 characters" | |
| LRN-S20.requirements | What must a learner know or have? | Text list | No | None | Up to 10 of 200 | "Use at most 200 characters for each" | |
| LRN-S20.prerequisites | Skills or courses to know first | Skill and course picker | No | None | Up to 10 | "Choose from the list" | Advice only |
| LRN-S20.outcomes | After this course, learners can… | Repeated text with skill picker | Yes | 3 empty rows | 3 to 12; 20 to 200 characters; at least 1 skill | "Start with a verb: 'Write a query that joins two tables'" | |
| LRN-S20.cover_file_id | Cover picture | File | Yes | None | JPG, PNG, WebP; 1280 by 720 or more; 5 MB | "Use a picture of at least 1280 by 720" | |
| LRN-S20.cover_alt | Describe the picture | Text | Yes | Empty | 5 to 250 | "Describe the picture in a few words" | |
| LRN-S20.required_lessons | Required for completion | Checkbox on each lesson | Yes | On | At least 1 | "Choose at least one required lesson" | `completion_rule` |
| LRN-S20.weights | Weight of graded items | Number for each | If graded items exist | Equal | Sum 100 | "The weights add up to 90. They must add up to 100" | |
| LRN-S20.pass_mark_pct | Pass mark | Number | If graded items exist | 60 | 50 to 90 | "Enter 50 to 90" | |
| LRN-S20.counts_watched_recording | Watching a recording counts as attendance | Switch | No | Off | — | — | For live lessons |
| LRN-S20.visibility | Who can find it? | Radio | Yes | Everyone | Everyone, only this organization | "Choose who can find it" | Second choice in an organization only |
| LRN-S20.access_days | How long do learners keep access? | Select or number | Yes | No end | 30 to 3,650 days | "Enter 30 to 3,650 days" | On the course |
| LRN-S20.product_id | Price | Link to PAY form | Yes | Free | Product approved in PAY | "Set a price or choose Free" | Edited in PAY |
| LRN-S20.credential_template_id | Certificate | Select | No | None | Active template | "Choose a certificate or none" | From CRD |
| LRN-S20.change_notes | What changed? | Text area | From version 1.1 | Empty | 20 to 2,000 | "Tell learners what changed" | Shown to learners |

### LRN-S21 Lesson editor

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/{courseId}/edit/lessons/{lessonId}` |
| Purpose | Make one lesson, with access for everyone |
| Persona and access | `learning.course.update` |
| Reached from / leads to | LRN-S20 / LRN-S22 |
| Layout | LT-FORM; preview beside |
| Sections and components | Fields by type; CMP-14 with resume; caption editor beside the video with "Drafted automatically. Check it before learners see it."; rubric builder; project steps; peer settings with 2 samples; question picker from ASM |
| Data | LRN-E04, LRN-E07 |
| Actions | LRN-P57, LRN-P59; new questions open the ASM builder |
| Validation | As in the table; only fields of the chosen type appear |
| States | Converting: "We are preparing the video. You can go on." Failed: "This file could not be read. Use MP4, MOV or WebM." |
| Small screen | Text and caption fixes only |
| Accessibility extras | Caption editor works by keyboard; missing alternative text is named by picture |
| Analytics events | `captions_confirmed` |
| Features | LRN-F11, LRN-F05, LRN-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S21.type | Kind of lesson | Radio | Yes | None | Types of LRN-E04 | "Choose a kind" | Fixed after saving |
| LRN-S21.title | Title | Text | Yes | Empty | 3 to 120 | "Enter a title" | |
| LRN-S21.outcome_keys | Which outcomes does it serve? | Checkbox list | Yes | None | At least 1, or "Supporting" | "Choose an outcome" | |
| LRN-S21.required | Required for completion | Switch | Yes | On | — | — | |
| LRN-S21.is_sample | Free sample | Switch | No | Off | Not for graded types | "Graded items cannot be samples" | |
| LRN-S21.body | Text | Rich text | Reading | Empty | Up to 50,000; pictures need a description | "Describe picture 2" | |
| LRN-S21.file_id | Media or file | File | Video, audio, download, interactive | None | Video 5 GB, 3 hours; audio 2 GB; file 500 MB | "This file is larger than {limit}" | (config) |
| LRN-S21.caption_tracks | Captions | Caption editor or VTT, SRT file | Video, audio | Draft made by the system | Spoken language; confirmed | "Check and confirm the captions" | Names who confirmed |
| LRN-S21.transcript | Transcript | Rich text | Video, audio | From captions | At least 1 character for each minute of speech | "Add a transcript" | |
| LRN-S21.embed_url | Address of the page | URL | Embedded | Empty | Allowed host | "This site cannot be embedded. Use a link in a reading lesson" | |
| LRN-S21.tool_id | Tool | Select | External tool | None | Active tool of the organization | "Choose a tool" | |
| LRN-S21.assessment_version_id | Quiz or test | ASM picker | Quiz, test | None | Published in ASM | "Choose a published quiz" | |
| LRN-S21.attempt_rule | Attempts | Number, hours, rule | Test | 3, 8 hours, best | 1 to 10; 0 to 168 hours | "Enter 1 to 10 attempts" | |
| LRN-S21.estimated_minutes | How long does it take? | Number | Interactive, embedded, tool, assignment, project | Empty | 1 to 6,000 | "Enter the minutes a learner needs" | |
| LRN-S21.material | Material for download | File list | No | None | Up to 20; "Learners may share it" for each | "Choose whether learners may share it" | |
| LRN-S21.offline_allowed | Can be saved offline | Switch | No | On | — | — | |
| LRN-S21.ai_helper | Learning helper | Switch | No | On | Off for tests | — | |
| LRN-S21.instructions | Task | Rich text | Assignment, project | Empty | 100 to 20,000 | "Describe the task in at least 100 characters" | LRN-E07 for the rows below |
| LRN-S21.rubric | Rubric | Rubric builder | Assignment, graded project | One empty criterion | 1 to 10 criteria, 2 to 5 levels | "Describe each level of 'Method'" | |
| LRN-S21.grading_method | Who grades? | Radio | Assignment, project | Named grader | Named grader; peers; peers, then a grader; no grading | "Choose who grades" | Says which can give E3 |
| LRN-S21.accepts | What can learners hand in? | Checkbox list | Assignment | Text and file | At least 1; file types and count | "Choose at least one form" | |
| LRN-S21.due | Due | Radio with date or days | Assignment | No due date | Date ahead or 1 to 365 days | "Enter a date in the future" | |
| LRN-S21.late_rule | Late work | Radio | If due | No penalty | Two values with due date | "Choose a rule for late work" | Shows an example |
| LRN-S21.resubmissions | Further tries | Number | Assignment | 1 | 0 to 5 | "Enter 0 to 5" | |
| LRN-S21.peer_settings | Practice samples | Two files with scores | Peers | Empty | Both scored on every criterion | "Score both samples" | |
| LRN-S21.similarity_check | Check for similar text | Switch | No | Off | — | — | Learners are told |
| LRN-S21.ai_rule | Use of AI | Radio | Assignment, project | Allowed if declared | Two values | "Choose a rule" | |
| LRN-S21.team_size_max | Largest team | Number | No | 1 | 1 to 8 | "Enter 1 to 8" | |
| LRN-S21.project_steps | Steps | Repeated group | Project | 3 empty | 3 to 20; goal 10 to 500; up to 3 hints | "Add a goal to step 2" | |

### LRN-S22 Preview, submit and publish

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/{courseId}/submit` |
| Purpose | See the course as a learner, fix gaps, send and publish it |
| Persona and access | `learning.course.submit`, `learning.course.publish` |
| Reached from / leads to | LRN-S20 / LRN-S06 in preview, LRN-S20 at the problem |
| Layout | LT-FORM |
| Sections and components | Preview at three widths; problem list with links; differences with CMP-57 and affected learners; reviewer's points by lesson; due time; publish card |
| Data | LRN-E02, LRN-E16 |
| Actions | LRN-P61, LRN-P62; "Appeal" after a rejection (LRN-P109) |
| States | Sent: "Sent. You will have an answer by Thursday 14 May." Changes: "3 points to change. Each one links to its place." Published: "Your course is online." |
| Analytics events | `course_submitted`, `course_published` |
| Features | LRN-F11, LRN-F12 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S22.rights_confirmed | I own or may use everything in this course | Checkbox | Yes | Off | Must be on | "Confirm your rights to the material" | Time is stored |
| LRN-S22.publish_at | Publish | Radio: now, or date and time | Yes | Now | Within 180 days | "Choose a time within 180 days" | |

### LRN-S23 Authors and shares

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/{courseId}/authors`; invitation `/teach/invitations/{courseId}` |
| Purpose | Agree on roles and money before the first sale |
| Persona and access | Course owner; each author for their own part |
| Reached from / leads to | LRN-S20, invitation / LRN-S20 |
| Layout | LT-SETTINGS |
| Sections and components | Authors with role, share, acceptance; total; example calculation by PAY with its commission; later sales only notice; history |
| Data | LRN-E01 |
| Actions | LRN-P63, LRN-P64 |
| States | Waiting: "Waiting for Asha to accept 30%. The course cannot be sold yet." |
| Accessibility extras | Total is announced when a share changes |
| Analytics events | `author_invited`, `share_accepted` |
| Features | LRN-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S23.account_id | Person | Person search | Yes | Empty | Has the instructor capability to receive a share | "This person must become an instructor first" | |
| LRN-S23.role | Role | Select | Yes | Co-author | Owner, co-author, assistant | "Choose a role" | One owner |
| LRN-S23.share_bp | Share of the instructor revenue | Percent, 2 decimals | For a paid course | 0 | 0.00 to 100.00; sum 100 | "The shares add up to 90%. 10% is missing" | Assistants 0 |
| LRN-S23.accept | I accept this role and share | Checkbox | To accept | Off | Must be on | "Confirm to accept" | By the invited person |

### LRN-S12 Path builder

| Aspect | Specification |
| --- | --- |
| Route | `{base}/paths/{pathId}/edit`; `/o/{orgHandle}/programmes` is one list of paths and academic programmes, with a type filter |
| Purpose | Order courses towards one result |
| Persona and access | `learning.path.manage` |
| Reached from / leads to | LRN-S19 / LRN-S11 preview |
| Layout | LT-FORM |
| Sections and components | Steps with order menu; totals; open exemption requests; alerts for withdrawn courses with the remaining days |
| Data | LRN-E10, LRN-E21 |
| Actions | LRN-P30, LRN-P31, LRN-P32, LRN-P29 (decide) |
| States | Empty: "Add the first course. A path needs at least 2 steps." |
| Small screen | Reading and requests |
| Accessibility extras | Move by menu |
| Analytics events | `path_published` |
| Features | LRN-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S12.title | Title | Text | Yes | Empty | 10 to 120 | "Enter a title of at least 10 characters" | |
| LRN-S12.summary | Summary | Text area | Yes | Empty | 50 to 300 | "Write 50 to 300 characters" | |
| LRN-S12.description | Description | Rich text | Yes | Empty | 100 to 10,000 | "Write at least 100 characters" | |
| LRN-S12.language | Language | Select | Yes | Interface language | Supported | "Choose a language" | |
| LRN-S12.level | Level | Radio | Yes | None | Three values | "Choose a level" | |
| LRN-S12.step_courses | Courses of this step | Course picker | Yes | None | 1 to 6 published | "Choose a course" | |
| LRN-S12.step_choose | How many must be done? | Number | Yes | All | 1 to the number listed | "Enter 1 to 4" | |
| LRN-S12.step_requires | Needs first | Step picker | No | None | No circle | "Steps 2 and 4 need each other" | |
| LRN-S12.step_enforced | Lock until then | Switch | No | Off | — | — | |
| LRN-S12.step_enforce_reason | Why? | Text | If locked | Empty | 20 to 300 | "Tell learners why" | Shown to learners |
| LRN-S12.is_capstone | This is the capstone | Radio over steps | For a credential | None | Exactly 1, graded by a person | "Choose one capstone" | |
| LRN-S12.product_id | Bundle price | Link to PAY form | No | None | Approved product | "Choose a product or none" | |
| LRN-S12.credential_template_id | Credential | Select | No | None | Active template | "Choose a credential or none" | |

### LRN-S14 Cohort management

| Aspect | Specification |
| --- | --- |
| Route | `{base}/cohorts`, `{base}/cohorts/{cohortId}` |
| Purpose | Plan and run dated groups |
| Persona and access | `learning.cohort.manage` |
| Reached from / leads to | LRN-S19 / LRN-S16, LRN-S32 |
| Layout | LT-LIST, then LT-DETAIL |
| Sections and components | Cohort list; schedule editor with "Move all later dates"; members and groups; decision card for a missed minimum; "Stop this cohort" with a required reason |
| Data | LRN-E11, LRN-E05 |
| Actions | LRN-P33, LRN-P34, LRN-P35, LRN-P37 |
| States | Minimum missed: "6 of 10 places are taken. Decide by tomorrow, 10:00: start anyway, move, or cancel." Stop: "Future sessions are cancelled and each member chooses a new date, their own pace or a refund." Empty: "Plan a first group with fixed dates." |
| Small screen | Decisions and member list |
| Accessibility extras | Schedule as an editable list |
| Analytics events | `cohort_opened`, `cohort_cancelled` |
| Features | LRN-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S14.name | Name | Text | Yes | Month and year | 3 to 80, unique in the course | "This name is already used" | |
| LRN-S14.starts_on | Starts | Date | Yes | None | At least 3 days ahead | "Choose a date at least 3 days ahead" | |
| LRN-S14.ends_on | Ends | Date | Yes | From effort | After the start | "The end must be after the start" | |
| LRN-S14.time_zone | Time zone | Select | Yes | Own | IANA names | "Choose a time zone" | |
| LRN-S14.language | Language of the group | Select | Yes | Course language | Supported | "Choose a language" | |
| LRN-S14.min_size | Smallest size | Number | Yes | 5 | 2 to the largest size | "Enter 2 or more" | |
| LRN-S14.max_size | Largest size | Number | Yes | 30 | Up to 500; not under members | "28 people have joined. Enter 28 or more" | |
| LRN-S14.join_until_day | Late joining until day | Number | Yes | 7 | 0 to 30 | "Enter 0 to 30" | |
| LRN-S14.release_plan | When do modules open? | Date for each module | Yes | Even spread | In order, inside the dates | "Module 3 opens before module 2" | With due dates |
| LRN-S14.staff | Facilitators | Person picker with group | Yes | Self | At least 1 facilitator | "Add a facilitator" | |
| LRN-S14.product_id | Price | Link to PAY form | No | Price of the course | Approved product | "Choose a product" | |

### LRN-S16 Session setup and attendance

| Aspect | Specification |
| --- | --- |
| Route | `{base}/sessions/{sessionId}` |
| Purpose | Schedule a class and keep a correct attendance record |
| Persona and access | `learning.live_session.host` |
| Reached from / leads to | LRN-S14, LRN-S27 / LRN-S15 |
| Layout | LT-DETAIL |
| Sections and components | Form; after the end: held time, attendance table with correction, recording with caption check and minutes to cut |
| Data | LRN-E12 |
| Actions | LRN-P38, LRN-P39, LRN-P40, LRN-P42, LRN-P43 |
| Validation | As in the table; correction reason 10 to 500 characters |
| States | Recording blocked: "Recording was not announced, so it cannot be started." or "A person under 18 is here, so this session cannot be recorded." |
| Small screen | Attendance as a list |
| Analytics events | `session_scheduled`, `recording_published` |
| Features | LRN-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S16.title | Title | Text | Yes | Lesson title | 3 to 120 | "Enter a title" | |
| LRN-S16.agenda | Agenda | Text area | No | Empty | Up to 2,000 | "Use at most 2,000 characters" | |
| LRN-S16.mode | Where? | Radio | Yes | Online | Online, in person, mixed | "Choose where it takes place" | |
| LRN-S16.place | Place | Text | Not online | Empty | 5 to 300 | "Enter the address" | Members only |
| LRN-S16.starts_at | Starts | Date and time | Yes | None | At least 1 hour ahead | "Choose a time at least 1 hour ahead" | Overlap gives a warning |
| LRN-S16.planned_minutes | Length | Number | Yes | 60 | 15 to 480 | "Enter 15 to 480 minutes" | |
| LRN-S16.host_ids | Hosts | Person picker | Yes | Self | 1 to 5 course staff | "Add a host" | |
| LRN-S16.recording_planned | Record this session | Switch | Yes | Off | Not after the start; not with members under 18 | "Recording must be announced before the session" | |
| LRN-S16.attendance_threshold_pct | Counts as attended from | Percent | Yes | 75 | 50 to 100 | "Enter 50 to 100" | |

### LRN-S28 Grading

| Aspect | Specification |
| --- | --- |
| Route | `{base}/grading`, `{base}/grading/{submissionId}` |
| Purpose | Grade fairly and in time |
| Persona and access | `learning.submission.grade` |
| Reached from / leads to | LRN-S27 / [next] next submission, or LRN-S27 when none waits |
| Layout | LT-LIST, then LT-PLAYER with work and rubric |
| Sections and components | Queue by due time with the reason; work; CMP-43; peer reviews side by side with weights; similarity passages, learner's answer and decision; grade history; extension dialog |
| Data | LRN-E08, LRN-E09, LRN-E07 |
| Actions | LRN-P21, LRN-P22, LRN-P23, LRN-P24; keys for next and levels |
| States | Empty: "No work is waiting." Waiting for an answer: "The learner can answer until 21 May. You can grade, but not apply a penalty." |
| Small screen | Reading and comments; scoring by criterion in steps |
| Accessibility extras | Full keyboard grading |
| Analytics events | `submission_graded` with waiting time |
| Features | LRN-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S28.criterion_scores | (name of each criterion) | Radio by level or points | Yes | None | 0 to the points of the criterion | "Score 'Method'" | Comment up to 1,000 each |
| LRN-S28.overall_comment | Comment to the learner | Text area | Yes | Empty | 20 to 5,000 | "Write at least 20 characters" | |
| LRN-S28.allow_resubmission | Allow another try | Switch | No | Off | Only if tries are left | "No further tries are allowed by the task" | |
| LRN-S28.change_reason | Reason for the change | Text area | When changing a released grade | Empty | 20 to 1,000 | "Give a reason" | Learner sees it |
| LRN-S28.similarity_decision | Decision | Radio: no problem, rules broken | For a flagged work | None | After the answer or 7 days | "You can decide from 21 May" | |
| LRN-S28.similarity_consequence | Consequence | Radio: none, new submission, no points | If rules broken | None | One | "Choose a consequence" | |
| LRN-S28.similarity_reason | Reason | Text area | With a decision | Empty | 30 to 2,000 | "Explain your decision" | Learner sees it, with the appeal link |
| LRN-S28.extended_until | New date | Date and time | Extension | None | Future | "Choose a date in the future" | |
| LRN-S28.private_reason | Private reason | Text | No | Empty | Up to 500 | "Use at most 500 characters" | Not shown to other graders |

### LRN-S32 Course figures and support

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/{courseId}/figures` |
| Purpose | Improve the course, and help people in time |
| Persona and access | `learning.analytics.read`; names need `learning.learner.read` |
| Reached from / leads to | LRN-S19, LRN-S27 / LRN-S20, message |
| Layout | LT-DASH |
| Sections and components | Starts and completion with definitions; where learners stop, by lesson; difficulty of graded items; support list: name, reason in words, since when, "Write"; learners with progress; replies to reviews; per learner "One more attempt" with a reason (`learning.submission.grade`), showing how many of 2 are used; "Waive an item" naming a second person; "Waiting for your approval" list of waivers; "Revoke completion" for a completed learner, with a preview of the certificate and evidence effect; lesson problem reports with lesson and version, "Mark handled" |
| Data | LRN-E05, LRN-E06, LRN-E15 |
| Actions | LRN-P75, LRN-P76, LRN-P78, LRN-P72, LRN-P24, waive LRN-P37, approve or refuse LRN-P101, revoke LRN-P100, LRN-P103 |
| States | Small group: "Too few learners to show. Figures appear from 10." Support list empty: "Nobody needs a message now." |
| Small screen | Support list first |
| Accessibility extras | CMP-54 with a table view |
| Analytics events | `support_message_started` |
| Features | LRN-F16, LRN-F13, LRN-F14 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S32.reply | Reply to the review | Text area | Yes | Empty | 1 to 2,000 | "Write a reply" | Public |
| LRN-S32.extra_attempt_reason | Reason for one more attempt | Text area | For an extra attempt | Empty | Up to 500 | "Give a reason" | At most 2 for a lesson (config) |
| LRN-S32.waiver_second_person | Who confirms? | Person picker | For a waiver | None | Holds `learning.completion.override`; not yourself | "Choose another person" | |
| LRN-S32.waiver_reason | Reason for the waiver | Text area | For a waiver | Empty | 20 to 1,000 | "Give a reason" | The learner is told |
| LRN-S32.revoke_reason_kind | Why revoke? | Radio | To revoke | None | Grade changed, attempt voided, rules broken | "Choose a reason" | |
| LRN-S32.revoke_reason | Explain | Text area | To revoke | Empty | 20 to 1,000 | "Give a reason" | The learner sees it, with the appeal link |
| LRN-S32.report_note | Note on a lesson report | Text | No | Empty | Up to 500 | "Use at most 500 characters" | |

### LRN-S26 Instructor page

| Aspect | Specification |
| --- | --- |
| Route | `/instructors/{handle}`; edit `/teach/profile` |
| Purpose | Judge a teacher on checked facts |
| Persona and access | PUB; edit by the owner |
| Reached from / leads to | LRN-S03 / LRN-S03, profile (PRO) |
| Layout | LT-DETAIL; edit LT-FORM with PAT-28 |
| Sections and components | Summary; background, each "Verified by …" or "Stated by the instructor"; courses; figures from 10; subjects; languages |
| Data | LRN-E24, LRN-E01 |
| Actions | LRN-P04, LRN-P69 |
| States | Hidden: "This page is not available." |
| Analytics events | `instructor_viewed` |
| Features | LRN-F13 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S26.summary | About your teaching | Text area | Yes | Empty | 50 to 1,500 | "Write at least 50 characters" | |
| LRN-S26.subject_skill_ids | Subjects | Skill picker | Yes | None | 1 to 10 | "Choose at least one subject" | |
| LRN-S26.languages | Languages you teach in | Multi-select | Yes | Profile languages | At least 1 | "Choose a language" | |
| LRN-S26.links | Links | URL list | No | None | Up to 5 | "Enter an address that starts with https://" | |
| LRN-S26.shown_claims | Background to show | Checkbox list | No | None | Own profile entries and credentials | — | |

## Quality, programmes, tools and aid

### LRN-S24 Course review queue

| Aspect | Specification |
| --- | --- |
| Route | Staff host `/course-reviews` |
| Purpose | Take the next review without a conflict |
| Persona and access | `staff_content_reviewer`; `learning.quality_review.decide` |
| Reached from / leads to | TRS-S21 / LRN-S25 |
| Layout | LT-LIST |
| Sections and components | CMP-26 by due time: title, kind, language, round, automatic result; "You have a tie to this author" where it applies |
| Data | LRN-E16 |
| Actions | LRN-P66, LRN-P67 |
| States | Empty: "No course is waiting." |
| Small screen | Reading only |
| Features | LRN-F12 |

### LRN-S25 Course review

| Aspect | Specification |
| --- | --- |
| Route | Staff host `/course-reviews/{reviewId}`; organization `/o/{orgHandle}/courses/reviews/{reviewId}` |
| Purpose | Decide on evidence, point by point |
| Persona and access | Claimant; for organization courses `learning.course.approve` |
| Reached from / leads to | LRN-S24 / [next] next review in LRN-S24; LRN-S22 shows the decision to the authors |
| Layout | LT-PLAYER; course as a learner sees it, checklist right |
| Sections and components | Differences CMP-57; automatic results; the 10 items; places picked from the course; earlier rounds; decision |
| Data | LRN-E16, LRN-E02 |
| Actions | Save LRN-P67; decide LRN-P68; on an appeal, a different reviewer upholds, changes or reverses with an answer (LRN-P110) |
| States | Claim ended: "This review went back to the queue after 2 working days without changes." |
| Small screen | Not offered; says so |
| Accessibility extras | Checklist by keyboard while the video plays |
| Analytics events | `quality_decided` |
| Features | LRN-F12 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S25.items | (each checklist item) | Radio: met, not met, does not apply | Yes | Automatic result | All answered | "Answer 'Rights'" | |
| LRN-S25.place | Where? | Lesson and time picker | If not met | None | Inside the version | "Choose the place" | |
| LRN-S25.comment | What must change? | Text area | If not met | Empty | 20 to 2,000 | "Say what must change" | |
| LRN-S25.decision | Decision | Radio: approve, ask for changes, reject | Yes | None | Approve only if nothing is "not met" | "Resolve 'Access' or ask for changes" | |
| LRN-S25.summary | Message to the author | Text area | Yes | Empty | 20 to 3,000 | "Write a short message" | |

### LRN-S33 Academic programme

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/programmes/{programmeId}` |
| Purpose | Define credit, and record it with two people |
| Persona and access | `learning.programme.manage`; credit: `learning.credit.approve` |
| Reached from / leads to | [rail] Learning, Programmes; ORG-S12 / LRN-S14, ORG-S13 |
| Layout | LT-FORM; tabs Structure, Batches, Credit |
| Sections and components | "Awarding body: (institution)"; terms with courses and credits; scale; approval card; missing grades by faculty member; proposed credit with bulk approval (PAT-06); corrections; error reports with due date |
| Data | LRN-E17, LRN-E18, LRN-E27 |
| Actions | LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83, LRN-P106, answer LRN-P107 |
| States | Not verified: "Only a verified institution can give credit. Finish verification first." Own proposal: "Another person must approve this." |
| Small screen | Reading |
| Accessibility extras | Tables with headers for terms and scale |
| Analytics events | `programme_submitted`, `credit_recorded` |
| Features | LRN-F17 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S33.org_program_id | Programme of the institution | Select | Yes | None | Active ORG-E08 | "Choose a programme" | |
| LRN-S33.title | Title | Text | Yes | From the programme | 5 to 150 | "Enter a title" | |
| LRN-S33.batch_ids | Batches | Multi-select | Yes | None | Not on other rules | "Batch 2026 already follows other rules" | |
| LRN-S33.terms | Terms | Repeated: name, start, end | Yes | One | 1 to 16; no overlap | "Term 2 starts before term 1 ends" | |
| LRN-S33.term_courses | Courses of the term | Course picker with credits, compulsory | Yes | None | 0.5 to 60 in steps of 0.5 | "Enter credits from 0.5 to 60" | |
| LRN-S33.credit_unit | Name of a credit | Text | Yes | "Credit" | 2 to 40 | "Enter a name" | |
| LRN-S33.grading_scale | Grades | Repeated: label, from %, points, pass | Yes | Empty | 2 to 15; no gaps from 0 to 100 | "No grade covers 45% to 49%" | |
| LRN-S33.repeat_rule | If a course is repeated | Radio | Yes | None | Best, latest | "Choose which result counts" | |
| LRN-S33.credits_required | Credits needed | Number | Yes | Empty | 0.5 to 1,000; reachable | "The terms offer only 118 credits" | |
| LRN-S33.correction_days | Working days to answer an error report | Number | Yes | 15 | 1 to 60 | "Enter 1 to 60" | |
| LRN-S33.grade_label | Final grade | Select for each student | For credit | From the score | Label of the scale | "Choose a grade" | Proposal |
| LRN-S33.source_institution | Recognized from | Text | For recognized credit | Empty | 3 to 200 | "Name the institution" | |
| LRN-S33.correction_reason | Reason for the correction | Text area | For a correction | Empty | 20 to 500 | "Give a reason" | Kept with both records |
| LRN-S33.report_outcome | Result of the report | Radio | To answer | None | Corrected, unchanged | "Choose a result" | Corrected needs the new record |
| LRN-S33.report_answer | Answer to the student | Text area | To answer | Empty | 20 to 2,000 | "Write at least 20 characters" | |

### LRN-S35 Import and export

| Aspect | Specification |
| --- | --- |
| Route | `{base}/courses/transfers` |
| Purpose | Bring content in, take it out |
| Persona and access | `learning.course.update` |
| Reached from / leads to | LRN-S19 / LRN-S20 |
| Layout | LT-FORM; PAT-25 |
| Sections and components | Upload; report: mapped, changed, not supported, with lesson and cause; accept; export choice; history |
| Data | LRN-E02 |
| Actions | LRN-P85 |
| States | Unreadable: "The file imsmanifest.xml is missing. Export the package again." Duplicate: "You imported this package on 2 May. Import it again?" |
| Small screen | Status only |
| Accessibility extras | Report as a table |
| Analytics events | `package_imported`, `package_exported` |
| Features | LRN-F18 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S35.file_id | Package | File | Import | None | ZIP or IMSCC, 500 MB, 5,000 files | "Use a package of up to 500 MB" | |
| LRN-S35.course_id | Into | Select | Import | New course | Own draft | "Choose a course" | |
| LRN-S35.accept_report | Import what can be converted | Checkbox | Import | Off | Must be on | "Read the report and confirm" | |
| LRN-S35.version_id | Version to export | Select | Export | Newest | Own version | "Choose a version" | |
| LRN-S35.format | Format | Radio | Export | Common Cartridge | Common Cartridge, SCORM 2004 | "Choose a format" | |

### LRN-S36 Learning tools

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/settings/connections/learning-tools` |
| Purpose | Connect external tools and systems with least data |
| Persona and access | `learning.interop.manage`, step-up |
| Reached from / leads to | ORG-S07, PLT-S15 / LRN-S21 |
| Layout | LT-SETTINGS |
| Sections and components | Tools with state and failures; form; our addresses to copy; test launch; data that will be sent, in words |
| Data | LRN-E23 |
| Actions | LRN-P86, LRN-P87 |
| States | Empty: "Connect a tool or system you already use." Test failed: "The key could not be read at the address you gave." |
| Analytics events | `tool_activated` |
| Features | LRN-F18 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S36.name | Name | Text | Yes | Empty | 2 to 80 | "Enter a name" | |
| LRN-S36.direction | Who opens whom? | Radio | Yes | We open the tool | Two values | "Choose a direction" | |
| LRN-S36.issuer | Issuer | URL | Yes | Empty | `https` | "Enter the issuer address" | |
| LRN-S36.client_id | Client ID | Text | Yes | Empty | 1 to 255 | "Enter the client ID" | |
| LRN-S36.deployment_id | Deployment ID | Text | Yes | Empty | 1 to 255 | "Enter the deployment ID" | |
| LRN-S36.launch_url | Launch address | URL | If we open the tool | Empty | `https` | "Enter an address that starts with https://" | |
| LRN-S36.login_url | Login address | URL | Yes | Empty | `https` | "Enter the login address" | |
| LRN-S36.key_set_url | Key address | URL | Yes | Empty | `https`, readable | "No key was found at this address" | |
| LRN-S36.services | Services | Checkbox list | No | All off | Four values of LRN-E23 | — | |
| LRN-S36.claims | Send name or email | Checkbox list | No | Off | Name, email | — | Learners are told |
| LRN-S36.claims_reason | Why does it need this? | Text | If name or email | Empty | 20 to 300 | "Give a reason learners will see" | |

### LRN-S39 Aid management

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/courses/aid`; platform programmes on the staff host `/course-aid` |
| Purpose | Fund places and decide fairly |
| Persona and access | `learning.aid.manage`, `learning.aid.decide` |
| Reached from / leads to | LRN-S19 / [stay] decision recorded on this screen; LRN-S38 shows the answer to the applicant |
| Layout | LT-LIST, then LT-FORM; decisions LT-DETAIL |
| Sections and components | Programmes with places and dates; form; applications one at a time with criteria; "Hand over" for a personal tie; totals from 10 |
| Data | LRN-E22, LRN-E19 |
| Actions | LRN-P95, LRN-P96, LRN-P97, LRN-P98 |
| States | No place: "The last place was given a moment ago." Small numbers: "Totals appear from 10 applications." |
| Small screen | Decisions |
| Analytics events | `aid_decided` without the applicant |
| Features | LRN-F20 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-S39.title | Title | Text | Yes | Empty | 5 to 120, unique | "Enter a title" | |
| LRN-S39.description | Description | Rich text | Yes | Empty | 50 to 5,000 | "Write at least 50 characters" | |
| LRN-S39.sponsor_label | Shown sponsor | Text | Yes | Organization name | 2 to 120 | "Enter the sponsor" | |
| LRN-S39.targets | Courses and paths | Picker | Yes | None | 1 to 50 | "Choose a course or path" | `course_ids`, `path_ids` |
| LRN-S39.criteria | Criteria | Repeated: text, answer type, automatic rule | Yes | One | 1 to 8; no protected characteristic unless the law allows it and staff approved | "This criterion needs approval" | Not stricter after opening |
| LRN-S39.covers_pct | Share of the price | Percent | Yes | 100 | 1 to 100 | "Enter 1 to 100" | |
| LRN-S39.places | Places | Number | Yes | Empty | 1 to 10,000; funded | "The funding covers 20 places" | |
| LRN-S39.selection | If more people qualify than places | Radio | Yes | Draw | Draw, first suitable | "Choose a method" | |
| LRN-S39.opens_at | Opens | Date and time | Yes | Now | Now or later | "Choose a future time" | |
| LRN-S39.closes_at | Closes | Date and time | Yes | 30 days later | 7 to 180 days after opening | "Leave at least 7 days" | |
| LRN-S39.decision_by | Answer by | Date | Yes | 10 working days after closing | At most that | "Choose a date within 10 working days" | |
| LRN-S39.funding_ref | Funding | Link to PAY | Yes | None | Confirmed | "Confirm the funding first" | |
| LRN-S39.decision | Decision | Radio: approve, decline, hand over | Yes | None | Place left | "No place is left" | |
| LRN-S39.criterion_key | Criterion not met | Select | If declined | None | One | "Choose the criterion" | |
| LRN-S39.reason | Reason | Text area | If declined | Empty | 20 to 1,000 | "Give a reason" | Applicant sees it |
