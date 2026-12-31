# Learning API

Operations and events of the LRN domain. Common rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md), permissions in [access control](../../02-architecture/ACCESS_CONTROL.md#88-learning-lrn), entities in the [data part](DATA.md).

**Notation in this part.** `CRS:<permission>` is short for: a signed-in person who holds the permission for an own course in the personal context, or `ORG:<permission>` with a scope that reaches the course. `ENR` means `USR` and `OWN` of the enrolment with open access; `ENR*` allows ended access. A course, draft or person outside the caller's reach answers 404. `IM` marks operations that need `If-Match`.

## Catalogue and enrolment

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P01 | GET `/v1/public/courses` | List courses and paths, or compare by ID | PUB | `kind` course, path; `q` ≤100; `skill`, `language`, `caption_language`, `level`, `format` self_paced, cohort; `provider` independent, organization, institution; `effort_min`, `effort_max` 0–1000; `price_min`, `price_max` minor units with `currency`; `graded`, `credit`, `free` bool; `updated_after`; `id` 2–4 for a comparison. Sort `relevance`, `-updated`, `effort`, `price`, `-rating` | 200 list of cards: facts, null where a minimum count is missed, `promoted` bool | — | RL-SEARCH |
| LRN-P02 | GET `/v1/public/courses/{courseId}` | Course page | PUB; `organization` visibility: members | `version_id`? for the holder of that version | 200 page, outline, rules, facts with definitions, refund terms from PAY, cohorts, sample lessons, `my_enrolment_id`? | 404 never published; 200 with `status: withdrawn` and no outline | RL-READ |
| LRN-P03 | GET `/v1/public/courses/{courseId}/reviews` | Reviews | PUB | `completed_only` bool; `overall` 1–5; sort `-created_at`, `overall`, `-overall` | 200 list; summary with average (null under 10) and `removed_count` | — | RL-READ |
| LRN-P04 | GET `/v1/public/instructors/{handle}` | Instructor page | PUB | — | 200 profile, claims with `verified_by`?, courses, facts | — | RL-READ |
| LRN-P05 | GET `/v1/public/paths/{pathId}` | Path page | PUB | — | 200 steps, totals, reasons for enforced prerequisites; signed in: steps already met | — | RL-READ |
| LRN-P06 | POST `/v1/courses/{courseId}/enrolments` | Enrol, or start checkout | USR `learning.enrolment.create` | `source` free, purchase, subscription; `cohort_id`?; `acknowledged_prerequisites` bool | 201 enrolment; for purchase 202 `{next: "checkout", order_id}` and no enrolment; 200 when it already exists | 402 paid course asked for as free, or plan does not include it; 403 `account_restricted` age or region; 409 `state_conflict` cohort full (with next dates), sales paused | RL-WRITE, IK |
| LRN-P07 | GET `/v1/me/enrolments` | My learning | USR OWN | `status`, `access_state`; sort `-last_activity`, `due` | 200 list with progress, next lesson, due date | — | RL-READ |
| LRN-P08 | GET `/v1/me/enrolments/{enrolmentId}` | Outline, progress, completion checklist | ENR* | — | 200 modules, lesson states, `checklist`, `score_pct`, `visible_to` (who sees what), `version_offer`? with differences and `support_until`, certificate state | — | RL-READ |
| LRN-P09 | POST `/v1/me/enrolments/{enrolmentId}/withdraw` | Leave the course | ENR* | `reason`? enum(time,level,content,other) | 200 enrolment `withdrawn` | 409 already withdrawn | RL-WRITE |
| LRN-P99 | POST `/v1/me/enrolments/{enrolmentId}/assignment-link` | Accept or refuse linking an organization assignment to a personal enrolment; a refusal can be changed to accept later | USR OWN | `assignment_id`; `answer` accept, refuse | 200 state; on accept the organization grant opens | 404; 409 already accepted or the assignment has ended | RL-WRITE, IK |
| LRN-P10 | POST `/v1/me/enrolments/{enrolmentId}/version-change` | Take or decline a major version | ENR | `version_id`, `choice` accept, decline | 200 new progress map | 409 member of a running cohort; offer ended | RL-WRITE, IK |

## Player

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P11 | GET `/v1/me/enrolments/{enrolmentId}/lessons/{lessonId}` | Lesson content | ENR; sample lessons through LRN-P02 | `quality`?, `offline` bool | 200 content, signed media addresses (≤4 h), captions, transcript, position, rule, project steps, `ai_helper` | 403 `rule_violated` LRN-B28 not open yet, with date | RL-READ |
| LRN-P12 | POST `/v1/me/enrolments/{enrolmentId}/lessons/{lessonId}/progress` | Report played ranges, reading or steps | ENR | `events` 1–100: `event_id`, `kind` played, read, step; `from_s`, `to_s`, `speed` 0.5–3, `read_pct`, `step_key`, `at`, `offline` | 200 credited state | 409 `state_conflict` lesson not in this version; events older than 30 days are listed as `ignored` | 120 per minute; repeat by `event_id` is safe |
| LRN-P13 | POST `/v1/me/enrolments/{enrolmentId}/lessons/{lessonId}/confirm` | Confirm reading, download or embedded page | ENR | `kind` read, downloaded, viewed | 200 lesson `completed`, basis `confirmed` | 422 `rule_violated` LRN-B12, with remaining seconds; 409 type not confirmable | RL-WRITE |
| LRN-P14 | POST `/v1/me/enrolments/{enrolmentId}/lessons/{lessonId}/launch` | Start a quiz, test, package or external tool | ENR | `confirmed_rules` bool for a test | 200 `{kind: "attempt", attempt_id}` or `{kind: "tool", launch_url, expires_at}` | 409 no attempts left or waiting time, with `next_at`; 502 tool or ASM failed, no attempt used | RL-WRITE, IK |
| LRN-P102 | POST `/v1/me/enrolments/{enrolmentId}/lessons/{lessonId}/reports` | Report a problem with a lesson | ENR* | `kind` media, captions_or_transcript, file, content, other; `text` 10–1,000 | 201 | 404 | 10 per day, IK |
| LRN-P103 | GET `/v1/teaching/courses/{courseId}/lesson-reports`; POST `/v1/teaching/lesson-reports/{reportId}/handled` | Course staff list reports and mark them handled | CRS:`learning.course.read` | `status`; `note`? ≤500 | 200 reports with lesson version, without the reporter's name | 404 | RL-READ; RL-WRITE |

## Assignments, peer review and projects

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P15 | GET `/v1/me/enrolments/{enrolmentId}/assignments/{assignmentId}` | Task, rubric, dates, own submissions | ENR* | — | 200 with deadline in UTC and time zone, late rule, status, grade, comments, similarity | — | RL-READ |
| LRN-P16 | PUT `/v1/me/enrolments/{enrolmentId}/assignments/{assignmentId}/submission` | Save the draft. A listed team member reads the draft through LRN-P15 and sends `confirm_part` true from their own enrolment, also after submission until the 48 hours of LRN-F05 end | ENR `learning.submission.create` | `content` ≤50,000, `file_ids` ≤10, `links` ≤10, `reflection`, `declaration`, `team` | 200 draft | 409 already submitted; 413; 415 | RL-WRITE, IM |
| LRN-P17 | POST `/v1/me/submissions/{submissionId}/submit` | Submit | USR OWN | `own_work` true; `sources`?, `ai_use`? | 200 receipt: time, file hashes, deduction, next step | 409 closed or already submitted; 422 files not scanned | RL-WRITE, IK, `learning.submission.submit` |
| LRN-P108 | POST `/v1/me/submissions/{submissionId}/team-membership` | A listed person declines or removes their name | USR PTY | `answer` decline | 200; the name leaves the team list; submitter and grader are told | 404 not listed; 409 grade already released | RL-WRITE, IK |
| LRN-P18 | POST `/v1/me/submissions/{submissionId}/requests` | Ask for an extension or regrade, or answer a similarity indicator | USR OWN | `kind` extension, regrade, similarity_answer; `text` 20–3,000 | 201 request; an automatic extension is accepted at once | 409 after 14 days, second regrade, second automatic extension | RL-WRITE |
| LRN-P19 | GET `/v1/me/peer-reviews` | Assigned and done reviews | USR OWN `learning.peer_review.create` | `status`, `course_id`; sort `due_at` | 200 list with work, rubric and calibration result; no author data | — | RL-READ |
| LRN-P20 | PUT `/v1/me/peer-reviews/{reviewId}` | Save, submit or hand back a review; rate one received | USR PTY | `criterion_scores`, `overall_comment`, `submit` bool; or `return_reason`; or, by the author, `usefulness` 1–5 | 200 review; for calibration also reference and explanation | 409 expired; 422 criterion missing, comment under 40 | RL-WRITE, IM |
| LRN-P21 | GET `/v1/teaching/courses/{courseId}/submissions` | Grading queue | CRS:`learning.submission.grade` | `status`, `assignment_id`, `cohort_id`, `reason` new, disagreement, no_reviews, regrade, extension, similarity; sort `due_at` (the grading due time), `submitted_at` | 200 list with waiting time; aid and accommodation reasons absent | — | RL-READ |
| LRN-P22 | POST `/v1/teaching/submissions/{submissionId}/grade` | Grade, or change a released grade | CRS:`learning.submission.grade`; change: `learning.grade.change` | `criterion_scores`, `overall_comment` ≤5,000, `allow_resubmission` bool, `reason` for a change; `request_id`?, `request_decision`? accepted, declined, `answer`? (a decline changes no grade); `discard_review_id`? with `reason`, for an abusive or empty peer review, which is then reassigned. With `request_id` or `discard_review_id` alone, no scores are needed and the submission state does not change | 200 submission `graded` or `returned` | 409 graded by someone else, or held; 422 criterion missing; 403 own work | RL-WRITE, IM, IK, `learning.submission.grade`, `learning.grade.change` |
| LRN-P23 | POST `/v1/teaching/submissions/{submissionId}/similarity-decision` | Decide a similarity indicator | CRS:`learning.submission.grade` | `decision` cleared, breach; `reason` 30–2,000; `consequence` none, resubmit, zero_points | 200 submission | 422 `rule_violated` LRN-B26 before the answer or 7 days | RL-WRITE, `learning.similarity.decide` |
| LRN-P24 | POST `/v1/teaching/assignments/{assignmentId}/extensions` | Give an extension; `POST /v1/teaching/enrolments/{enrolmentId}/lessons/{lessonKey}/extra-attempt` gives one more quiz or test attempt, with a `reason` | CRS:`learning.submission.grade` | `enrolment_ids` 1–100, `until`, `private_reason`? ≤500 | 200 per enrolment | 422 date in the past, or the learner already has 2 extra attempts (config) | RL-WRITE, `learning.extension.grant` |
| LRN-P25 | PATCH `/v1/me/enrolments/{enrolmentId}/projects/{lessonId}` | Save steps, results and reflection | ENR | `steps` [{`key`, `done`, `note`}], `file_ids`, `links`, `reflection` ≤3,000, `run_check` step key | 200 project state, check result | 502 check could not run | RL-WRITE, IM |
| LRN-P26 | POST `/v1/me/enrolments/{enrolmentId}/projects/{lessonId}/complete` | Finish the project | ENR | `own_work` true; `renew_draft` bool to ask again for a deleted portfolio draft | 200 completed, or `in_grading` | 422 open steps listed, reflection under 100 | RL-WRITE, IK |

## Paths, cohorts and live sessions

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P27 | POST `/v1/paths/{pathId}/enrolments` | Start a path | USR `learning.enrolment.create` | `source` free, purchase | 201 path enrolment with route; purchase 202 with `order_id` | 402; 409 exists | RL-WRITE, IK |
| LRN-P28 | GET `/v1/me/path-enrolments/{pathEnrolmentId}`; `POST …/{pathEnrolmentId}/withdraw` leaves the path, and course enrolments and progress stay | Route and progress; the route without an ID lists all | USR OWN | `status` for the list | 200 steps, `met_by`, remaining effort, exemptions | — | RL-READ, RL-WRITE |
| LRN-P29 | POST `/v1/me/path-enrolments/{pathEnrolmentId}/exemptions` | Ask for, or decide, an exemption | USR OWN; decide: CRS:`learning.path.manage` | Ask: `step_key`, `evidence_ids` 1–10, `text` ≤1,000. Decide: `step_key`, `decision`, `reason` 20–1,000 | 200 route | 409 step met or request open | RL-WRITE, `learning.exemption.decide` |
| LRN-P30 | POST `/v1/teaching/paths`; `GET` lists own paths and `GET …/{pathId}` reads the draft | Create a path | CRS:`learning.path.manage` | `title`, `summary`, `language`, `level` | 201 draft | — | RL-WRITE |
| LRN-P31 | PATCH `/v1/teaching/paths/{pathId}` | Edit; replace or waive a step | CRS:`learning.path.manage` | Attributes of LRN-E10, `steps` 2–20 | 200 path | 422 circular or unreachable step (named) | RL-WRITE, IM, `learning.path.change` when published |
| LRN-P32 | POST `/v1/teaching/paths/{pathId}/publish` | Submit; after approval publish; or retire | CRS:`learning.path.manage` and `learning.course.publish` | `action` submit, publish, retire | 200 path | 409 step course not published, not approved | RL-WRITE, `learning.path.publish` |
| LRN-P33 | POST `/v1/teaching/courses/{courseId}/cohorts`; `GET` of the same route lists the cohorts of the course | Plan a cohort | CRS:`learning.cohort.manage` | Fields of LRN-S14 | 201 cohort `planned` | 422 dates, size | RL-WRITE, IK |
| LRN-P34 | PATCH `/v1/teaching/cohorts/{cohortId}` | Edit, open, move, answer a missed minimum | CRS:`learning.cohort.manage` | Fields; `action`? open, start_anyway, move | 200 cohort; members told of a move | 409 maximum under members; start date of a running cohort | RL-WRITE, IM, `learning.cohort.change` |
| LRN-P35 | POST `/v1/teaching/cohorts/{cohortId}/cancel` | Cancel, or stop a running cohort | CRS:`learning.cohort.manage`; platform staff: STF:`learning.course.unpublish` | `reason` 20–1,000; platform staff: `cause` provider, platform or other (a stop by course staff is `provider`) | 200 cohort `cancelled`, future live sessions cancelled; LRN-V06 | 409 ended | RL-WRITE, IK, `learning.cohort.cancel` |
| LRN-P36 | GET `/v1/cohorts/{cohortId}` | Schedule, staff, sessions, own dates and open choice | Members, staff; PUB sees dates and places left | — | 200 cohort | — | RL-READ |
| LRN-P37 | POST `/v1/teaching/cohorts/{cohortId}/members` | Add, move, remove; waive an item; also a member's own choice after a change | ORG:`learning.enrolment.manage`; waive `learning.completion.override`; own choice: USR OWN; independent course: CRS:`learning.cohort.manage` | `action` add, move, remove, waive, choose; `account_ids` 1–200; `to_cohort_id`; `lesson_key`, `reason`, and for waive `second_person_id` (a holder of `learning.completion.override` other than the requester); `choice` new_date, self_paced, refund; a member changes cohort once without a fee with `action` choose, `choice` new_date and `to_cohort_id`; course staff use `move` for an independent course | 200 result per person; waive 202 until the second person agrees | 409 full; 403 no second change without fee | RL-WRITE, IK, `learning.enrolment.manage`, `learning.completion.override` |
| LRN-P100 | POST `/v1/teaching/enrolments/{enrolmentId}/completion-revocation` | Revoke a course completion | CRS:`learning.grade.change` +SU | `reason_kind` grade_changed, attempt_voided, breach; `reason` 20–1,000 | 200; the enrolment is active again and LRN-V08 is published | 404; 409 not completed | RL-WRITE, IK, `learning.grade.change` |
| LRN-P101 | POST `/v1/teaching/enrolments/{enrolmentId}/lessons/{lessonKey}/waiver-decision` | The named second person approves or refuses a waiver asked with LRN-P37 | ORG:`learning.completion.override` +SU | `decision` approve, refuse; `reason`? ≤1,000 | 200; approve completes the lesson with the basis `waived` | 403 requester or not the named person; 409 decided or expired | RL-WRITE, IK, `learning.completion.override` |
| LRN-P38 | POST `/v1/teaching/live-sessions` | Schedule | CRS:`learning.live_session.host` | Fields of LRN-S16 | 201 session, calendar entries sent | 422 under 1 hour ahead | RL-WRITE, IK |
| LRN-P39 | PATCH `/v1/teaching/live-sessions/{sessionId}` | Edit, publish the recording, mark not held | CRS:`learning.live_session.host` | Fields; `publish_recording`, `not_held` | 200 session | 409 recording added after the start; captions not confirmed | RL-WRITE, IM, `learning.live_session.change` |
| LRN-P40 | POST `/v1/teaching/live-sessions/{sessionId}/cancel` | Cancel | CRS:`learning.live_session.host` | `reason` ≤500 | 200 | 409 already live or ended | RL-WRITE, IK |
| LRN-P41 | POST `/v1/live-sessions/{sessionId}/join`; `GET /v1/live-sessions/{sessionId}` reads time, room state, recording choice and the published recording | Enter the lobby or room, change the recording choice | Members and staff | `recording_choice` agreed, unrecorded, required if recording is planned | 200 room token for 2 minutes, device rights | 409 opens 15 minutes before the start; 503 room provider | RL-WRITE |
| LRN-P42 | GET `/v1/teaching/live-sessions/{sessionId}/attendance` | Attendance | CRS:`learning.learner.read` | `state` | 200 list, held time, threshold | — | RL-READ |
| LRN-P43 | PATCH `/v1/teaching/live-sessions/{sessionId}/attendance/{accountId}` | Correct one record | CRS:`learning.live_session.host` | `state`, `reason` 10–500 | 200 record | 409 after 7 days | RL-WRITE, `learning.attendance.correct` |

## Questions and notes

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P44 | GET `/v1/courses/{courseId}/questions` | List and search | ENR or course staff | `q` ≤150 (also for similar questions), `lesson_key`, `status`, `mine`, `held` (staff); sort `-created_at`, `media_second` | 200 list with answers | — | RL-READ |
| LRN-P45 | POST `/v1/courses/{courseId}/questions` | Ask | ENR `learning.course_question.create` | `title` 10–150, `body` ≤5,000, `lesson_key`?, `media_second`?, `audience` course, staff | 201; `held: true` on graded items | — | 10 per hour, IK |
| LRN-P46 | POST `/v1/course-questions/{questionId}/answers` | Answer | ENR or staff `learning.course_question.create` | `body` 2–5,000 | 201 answer, `by_staff` | 409 hidden | 30 per hour, IK |
| LRN-P47 | PATCH `/v1/course-questions/{questionId}`; `PATCH` and `DELETE /v1/course-answers/{answerId}` let the author edit or delete an answer, and course staff hide it with a reason | Edit, accept an answer, release, hide | Author; release and hide: CRS:`learning.submission.grade` | `title`, `body`, `accepted_answer_id`, `held` false, `hidden` with `reason` | 200 | — | RL-WRITE, IM |
| LRN-P48 | GET `/v1/me/notes` | Notes, or export | USR OWN | `course_id`, `q`; `format` json, markdown; sort `-updated_at`, `lesson` | 200 list or file | — | RL-READ |
| LRN-P49 | PUT `/v1/me/notes/{noteId}` | Create or replace, with an ID made on the device | USR OWN | `enrolment_id`, `lesson_key`?, `media_second`?, `body` 1–10,000, `device_updated_at` | 200 or 201 | 412 with the other text | RL-WRITE, IM on change |
| LRN-P50 | DELETE `/v1/me/notes/{noteId}` | Delete | USR OWN | — | 204; can be restored for 30 days; `POST /v1/me/notes/{noteId}/restore` restores it | — | RL-WRITE, IM |

## Studio, quality and publishing

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P51 | GET `/v1/teaching/courses` | Own courses and work list | CRS:`learning.course.read` | `status`, `role`; `include` work_items; sort `-updated_at`, `title` | 200 list; `work_items` by due time with counts | — | RL-READ |
| LRN-P52 | POST `/v1/teaching/courses` | Start a course | CRS:`learning.course.create` | `title` 10–120, `language`, `level`, `visibility` | 201 course and draft version | 403 no instructor capability | RL-WRITE, IK |
| LRN-P53 | GET `/v1/teaching/course-versions/{versionId}` | Draft or version, with differences and restore points | CRS:`learning.course.read`; assigned reviewer; preview link | `compare_to`?, `preview_token`? | 200 full version, `differences`, `affected_learners` | — | RL-READ |
| LRN-P54 | PATCH `/v1/teaching/course-versions/{versionId}` | Edit facts, rules, outcomes; restore | CRS:`learning.course.update` | Fields of LRN-S20; `restore_point`?; `create_preview_link` bool | 200 version | 409 not a draft; 422 change type lower than computed | 120 per minute, IM |
| LRN-P55 | PUT `/v1/teaching/course-versions/{versionId}/outline` | Order modules and lessons | CRS:`learning.course.update` | `modules` 1–50 [{`key`, `title`, `summary`?, `lesson_keys`}], at most 500 lessons | 200 outline | 409 unknown or missing key | RL-WRITE, IM |
| LRN-P56 | POST `/v1/teaching/course-versions/{versionId}/lessons` | Add a lesson | CRS:`learning.course.update` | `module_key`, `type`, `title`, `after_key`? | 201 lesson | — | RL-WRITE, IK |
| LRN-P57 | PATCH `/v1/teaching/lessons/{lessonId}` | Edit a lesson, confirm captions | CRS:`learning.course.update` | Fields of LRN-S21; `confirm_captions` lang | 200 lesson | 409 frozen; 415 media type | 120 per minute, IM |
| LRN-P58 | DELETE `/v1/teaching/lessons/{lessonId}` | Remove from the draft | CRS:`learning.course.update` | — | 204 | 409 frozen | RL-WRITE, IM |
| LRN-P59 | PUT `/v1/teaching/lessons/{lessonId}/assignment` | Set task, rubric, dates, peer settings | CRS:`learning.course.update` | Attributes of LRN-E07 | 200 assignment | 422 rubric points, calibration samples missing | RL-WRITE, IM |
| LRN-P60 | POST `/v1/teaching/courses/{courseId}/versions` | Start a new version | CRS:`learning.course.update` | — | 201 draft copied from the published version | 409 a draft is open (its ID) | RL-WRITE, IK |
| LRN-P61 | POST `/v1/teaching/course-versions/{versionId}/submit` | Check readiness, submit, or take back | CRS:`learning.course.submit` | `action` check, submit, take_back, discard; `rights_confirmed` true to submit; `discard` archives a never-published course, or deletes a new-version draft while the published version stays, and cancels an open quality review | 200 `problems` [{`code`, `lesson_key`?, `field`?}]; submit adds `review_due_at` | 422 problems left | RL-WRITE, IK, `learning.course.submit` |
| LRN-P62 | POST `/v1/teaching/course-versions/{versionId}/publish` | Publish now or later | CRS:`learning.course.publish` | `publish_at`? within 180 days | 200 version | 409 not approved; seller not ready; shares not accepted | RL-WRITE, IK, `learning.course.publish` |
| LRN-P63 | POST `/v1/teaching/courses/{courseId}/authors` | Invite an author, change role or share, end a role | Course owner, CRS:`learning.course.update` | `account_id`, `role`, `share_bp` 0–10,000, `end` bool | 200 authors with acceptance state (own share and total only for co-authors) | 409 last owner; 422 sum over 10,000 | RL-OUT, IK, `learning.author.change` |
| LRN-P64 | POST `/v1/me/course-invitations/{courseId}/respond` | Accept or decline role, share or ownership | USR, invited | `accept` bool, `terms_version` | 200 | 409 changed since shown | RL-WRITE, IK, `learning.author.accept` |
| LRN-P65 | POST `/v1/teaching/courses/{courseId}/withdraw` | Pause or resume sales, withdraw | CRS:`learning.course.archive`; staff host: STF:`learning.course.unpublish` | `action` pause, resume, withdraw; `reason` enum and `text` ≤1,000; `keep_access` false only for staff | 200 course; LRN-V07 when withdrawn | 409 state | RL-WRITE, IK, `learning.course.withdraw` |
| LRN-P66 | GET `/v1/staff/learning/quality-reviews` | Review queue | STF:`learning.quality_review.decide` | `status`, `kind`, `language`, `overdue`; sort `due_at` | 200 list, `conflict` bool | — | RL-READ |
| LRN-P67 | POST `/v1/staff/learning/quality-reviews/{reviewId}/claim` | Claim, release or save items | STF:`learning.quality_review.decide`; ORG:`learning.course.approve` for kind `organization` | `action` claim, release, save; `items`? | 200 review, differences, automatic results | 403 `rule_violated` LRN-B36 conflict; 409 claimed | RL-WRITE, IM |
| LRN-P68 | POST `/v1/staff/learning/quality-reviews/{reviewId}/decision` | Decide | As LRN-P67, by the claimant | `decision`, `items` all keys, `summary` 20–3,000 | 200 review | 422 item or comment missing | RL-WRITE, IK, `learning.quality_review.decide` |
| LRN-P109 | POST `/v1/teaching/course-versions/{versionId}/appeal` | Appeal a rejected version, once | CRS:`learning.course.submit` | `statement` text(3000) | 201 appeal with `due_at` | 409 not rejected or already appealed | RL-WRITE, IK, `learning.quality_review.appeal` |
| LRN-P110 | POST `/v1/staff/learning/quality-reviews/{reviewId}/appeal-decision` | Decide the appeal | STF:`learning.quality_review.decide`; ORG:`learning.course.approve` for kind `organization`; never the first reviewer | `outcome` upheld, changed, reversed; `answer` text(3000) | 200 review | 403 `rule_violated` first reviewer; 409 already decided | RL-WRITE, IK, `learning.quality_review.appeal_decide` |

For kind `organization` the two operations are also served at `/v1/orgs/{orgId}/quality-reviews/{reviewId}/…`, because organization approvers have no staff access.

## Instructor, reviews, completion and analytics

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P69 | PATCH `/v1/me/instructor-profile` | Edit and publish the teaching page | USR OWN, `instructor` | Attributes of LRN-E24; `publish` bool | 200 profile | 403 capability suspended | RL-WRITE, IM |
| LRN-P70 | PUT `/v1/me/enrolments/{enrolmentId}/review` | Write or edit the review | ENR* `learning.course_review.create` | `overall`, `clarity`, `usefulness`, `as_described` 1–5; `body`; `show_name` | 200 or 201 review | 422 `rule_violated` LRN-B37 with items still needed | RL-WRITE, IM on change |
| LRN-P71 | DELETE `/v1/me/enrolments/{enrolmentId}/review` | Withdraw the review | USR OWN | — | 204 | — | RL-WRITE |
| LRN-P72 | PUT `/v1/teaching/course-reviews/{reviewId}/reply` | Reply once, edit the reply | CRS:`learning.course.update` | `text` 1–2,000 | 200 | 409 removed review | RL-WRITE |
| LRN-P73 | POST `/v1/me/enrolments/{enrolmentId}/certificate` | Confirm name and score display | ENR* | `name_source` profile, verified; `show_score` bool | 202 pending, or 200 with `credential_id` | 409 not completed, or no certificate for this course | RL-WRITE, IK |
| LRN-P74 | GET `/v1/me/learning-summary` | Own pace, plan, warnings, who sees what | USR OWN | `course_id`? | 200 by course: goal, active time by week, finish estimate, `visible_to` | — | RL-READ |
| LRN-P75 | GET `/v1/teaching/courses/{courseId}/analytics` | Group figures | CRS:`learning.analytics.read` | `cohort_id`, `version_id`, `from`, `to` | 200 starts, completion, drop-off by lesson, item difficulty; `suppressed: true` under 10 | 422 filter combination would isolate a small group | RL-READ |
| LRN-P76 | GET `/v1/teaching/courses/{courseId}/support-list` | Learners who may need a message | CRS:`learning.analytics.read` and `learning.learner.read` | `cohort_id`, `signal` | 200 name, signal, plain reason, since | — | RL-READ |
| LRN-P77 | PATCH `/v1/me/enrolments/{enrolmentId}/settings` | Goal, pause, sharing, practice | ENR* | `weekly_goal_minutes` 15–2,400 or null; `paused_until` ≤90 days; `support_sharing`; `practice_enabled`; `announcements_off`; `reminder_days`; `daily_cards` 5–100 | 200 settings | — | RL-WRITE |
| LRN-P78 | POST `/v1/teaching/courses/{courseId}/announcements` | Write to all learners, a cohort or chosen learners | CRS:`learning.announcement.send` | `audience` all, cohort, learners; `ids` ≤200; `subject` 3–120; `text` 10–3,000; `promotes_purchase` bool | 202 sent through PLT | 422 promotion of other paid products. One marked `promotes_purchase` is not sent or shown to anyone under 18; none goes to a learner who switched announcements off | 5 per day and course, IK, `learning.announcement.send` |
| LRN-P104 | PATCH `/v1/teaching/announcements/{announcementId}` | Edit or retract, with a visible mark | CRS:`learning.announcement.send` | `subject`?, `text`?, or `retract` true | 200 with `edited_at` or `retracted_at` | 404; 409 already retracted | RL-WRITE, IK, `learning.announcement.send` |
| LRN-P105 | GET `/v1/me/enrolments/{enrolmentId}/announcements` | Announcements the learner received | ENR* | cursor | 200 with "edited" or "retracted" marks; retracted ones show no text | — | RL-READ |

## Programmes, interoperability, practice and aid

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-P79 | POST `/v1/orgs/{orgId}/academic-programmes` | Create, or a new rules version | ORG:`learning.programme.manage` | Fields of LRN-S33; `copy_from`? | 201 draft | 403 `rule_violated` LRN-B40 not a verified institution | RL-WRITE, IK |
| LRN-P80 | PATCH `/v1/orgs/{orgId}/academic-programmes/{programmeId}` | Edit, submit, close; GET of the same route reads, without ID lists | ORG:`learning.programme.manage` | Fields; `action`? submit, close | 200 | 409 approved rules are frozen | RL-WRITE, IM, `learning.programme.change` |
| LRN-P81 | POST `/v1/orgs/{orgId}/academic-programmes/{programmeId}/approve` | Approve or return | ORG:`learning.programme.manage`, another person, +SU | `decision` approve, return; `reason` | 200 | 403 submitted by the caller | RL-WRITE, IK, `learning.programme.approve` |
| LRN-P82 | POST `/v1/orgs/{orgId}/credit-records` | Propose, record, recognize or correct credit | Propose: ORG:`learning.submission.grade`; record and correct: ORG:`learning.credit.approve` +SU | `action` propose, record, decline; `records` 1–200: `programme_id`, `student_record_id`, `enrolment_id`?, `term_key`, `grade_label`, `credits`, `kind`, `source_institution`?, `replaces_id`?, `reason`? | 200 result per record | 409 `duplicate`; 403 proposer is approver | RL-HEAVY, IK, `learning.credit.record` |
| LRN-P83 | GET `/v1/me/credit-records` | Own credit; staff of the institution: `/v1/orgs/{orgId}/credit-records` | USR OWN; ORG:`learning.programme.manage` | `programme_id`, `term_key`; org: `student_record_id` | 200 records, totals, awarding body; for the student also own error reports with state, `answer_by` and answer | — | RL-READ |
| LRN-P84 | POST `/v1/me/transcripts` | Ask for a transcript, or report an error | USR OWN | `programme_id`; `kind` transcript, error_report; `text` for a report | 202; CRD issues the transcript; a report gets `answer_by` | 409 no recorded credit | RL-HEAVY, IK |
| LRN-P106 | GET `/v1/orgs/{orgId}/academic-record-reports` | Error reports of the institution, by due date | ORG:`learning.programme.manage` | `status`, `programme_id` | 200 reports with `answer_by` | — | RL-READ |
| LRN-P107 | POST `/v1/orgs/{orgId}/academic-record-reports/{reportId}/answer` | Answer a report; a correction is a new record through LRN-P82 | ORG:`learning.programme.manage` | `outcome` corrected, unchanged; `answer` 20–2,000; `correction_record_id`? | 200; the student is told | 409 already answered; 422 corrected without a record | RL-WRITE, IK |
| LRN-P85 | POST `/v1/teaching/transfers` | Import or export a package | CRS:`learning.course.update` | `direction` import, export; `file_id`, `course_id`?; `version_id`, `format` common_cartridge, scorm_2004; `accept_report` bool | 202 operation with mapping report or file | 413 over 500 MB; 422 unreadable, names the file | RL-HEAVY, IK, `learning.package.transfer` |
| LRN-P86 | POST `/v1/orgs/{orgId}/learning-tools` | Register; GET lists | ORG:`learning.interop.manage` +SU | Fields of LRN-S36 | 201 `pending` with our keys and addresses | 409 `duplicate` | RL-WRITE, IK, `learning.tool.register` |
| LRN-P87 | PATCH `/v1/orgs/{orgId}/learning-tools/{toolId}` | Edit, test, activate, suspend, remove | ORG:`learning.interop.manage` +SU | Fields; `action` test, activate, suspend, remove | 200, test result | 409 test launch not passed | RL-WRITE, IM, `learning.tool.change` |
| LRN-P88 | POST `/v1/lti/launches` | Incoming launch from another system, and login start | PUB, signed message of an active registration | `id_token`, `state` by the LTI 1.3 standard | 302 to the lesson, or to account linking | 401 signature, nonce, time; 403 suspended | RL-PART |
| LRN-P89 | POST `/v1/lti/results` | Score from an external tool | partner scope `learning.launch`, limited to its own line items | `user_ref`, `line_item`, `score_given` ≥0, `score_maximum` >0, `activity_progress`, `grading_progress`, `timestamp` | 200 | 409 older than the stored result; after the end: accepted for 30 days for a decision by staff | RL-PART |
| LRN-P90 | GET `/v1/me/review-cards` | Due and proposed cards | USR OWN | `due` bool, `course_id`, `status`, `offline` bool | 200 cards within the daily limit | — | RL-READ |
| LRN-P91 | POST `/v1/me/review-cards/{cardId}/answers` | Answer, accept, edit, pause or retire; a new device-made ID creates an own card | USR OWN | `result` knew, did_not_know; or `action` accept, pause, retire; or `front`, `back` 1–500, `enrolment_id`; `at` | 200 card with `due_on` | — | RL-WRITE, IK |
| LRN-P92 | GET `/v1/public/aid-programmes` | Open aid with criteria and dates | PUB | `course_id`, `path_id`; sort `closes_at` | 200 list, places left | — | RL-READ |
| LRN-P93 | POST `/v1/aid-programmes/{aidProgrammeId}/applications` | Apply | USR, 18 or older | `course_id`, `answers`, `statement` 50–1,500, `document_file_id`? | 201 award `submitted`, or `approved` by rule | 409 open application, closed | RL-WRITE, IK |
| LRN-P94 | GET `/v1/me/aid-awards` | Own applications; `POST …/{awardId}/withdraw` withdraws | USR OWN | `status` | 200 list with decision and reason | — | RL-READ |
| LRN-P95 | POST `/v1/teaching/aid-programmes`; `GET` of the same route lists own programmes, drafts included | Create | ORG or STF:`learning.aid.manage` | Fields of LRN-S39 | 201 draft | 422 dates | RL-WRITE, IK |
| LRN-P96 | PATCH `/v1/teaching/aid-programmes/{aidProgrammeId}` | Edit, open, pause, close | ORG or STF:`learning.aid.manage` | Fields; `action` open, pause, close | 200, totals for groups of 10 or more | 409 stricter criteria after opening, funding not confirmed; 202 when a second person must approve | RL-WRITE, IM, `learning.aid.change` |
| LRN-P97 | GET `/v1/teaching/aid-programmes/{aidProgrammeId}/applications` | Applications to decide | ORG or STF:`learning.aid.decide` | `status`; sort `submitted_at` | 200 list; opening a document is logged | — | RL-READ |
| LRN-P98 | POST `/v1/teaching/aid-awards/{awardId}/decision` | Approve, decline or hand over | ORG or STF:`learning.aid.decide` | `decision` approve, decline, hand_over; `criterion_key`, `reason` 20–1,000 for a decline | 200 award | 409 no place left, decided already | RL-WRITE, IK, `learning.aid.decide` |

## Examples

LRN-P06, free course:

```json
POST /v1/courses/0192a1b0-0000-7000-8000-000000000001/enrolments
Idempotency-Key: 3f0c7a52e1b94d6c

{ "source": "free", "cohort_id": null, "acknowledged_prerequisites": true }
```

```json
HTTP/1.1 201 Created

{
  "id": "0192a1b0-0000-7000-8000-000000000101",
  "course_id": "0192a1b0-0000-7000-8000-000000000001",
  "course_version_id": "0192a1b0-0000-7000-8000-000000000011",
  "status": "active",
  "access_state": "open",
  "access_expires_at": null,
  "progress_pct": 0,
  "next_lesson_id": "0192a1b0-0000-7000-8000-000000000201",
  "completion_rule": { "required_items": 12, "pass_mark_pct": 60 },
  "visible_to": [{ "who": "course_staff", "fields": ["progress", "grades", "early_warning"] }],
  "version": 1
}
```

LRN-P12, one played range and an impossible one:

```json
POST /v1/me/enrolments/0192a1b0-0000-7000-8000-000000000101/lessons/0192a1b0-0000-7000-8000-000000000201/progress

{
  "events": [
    { "event_id": "0192a1c0-0000-7000-8000-000000000001", "kind": "played", "from_s": 0, "to_s": 30, "speed": 1.5, "at": "2027-02-01T08:00:20Z", "offline": false },
    { "event_id": "0192a1c0-0000-7000-8000-000000000002", "kind": "played", "from_s": 30, "to_s": 600, "speed": 3, "at": "2027-02-01T08:00:40Z", "offline": false }
  ]
}
```

```json
HTTP/1.1 200 OK

{
  "status": "in_progress",
  "credited_seconds": 70,
  "played_pct": 11.7,
  "position_seconds": 600,
  "limited": [{ "event_id": "0192a1c0-0000-7000-8000-000000000002", "credited_s": 40, "rule_id": "LRN-B13" }],
  "ignored": [],
  "enrolment_progress_pct": 0
}
```

LRN-P17:

```json
POST /v1/me/submissions/0192a1b0-0000-7000-8000-000000000301/submit
Idempotency-Key: 9b1de0a7c4f84a11

{ "own_work": true, "sources": "City open data portal, bus stops 2026", "ai_use": "Checked spelling" }
```

```json
HTTP/1.1 200 OK

{
  "id": "0192a1b0-0000-7000-8000-000000000301",
  "status": "in_peer_review",
  "submitted_at": "2027-02-10T12:50:02Z",
  "late_deduction_pct": 10,
  "files": [{ "file_id": "0192a1b0-0000-7000-8000-000000000401", "sha256": "9c56cc51b374c3ba189210d5b6d4bf57790d351c96c47c02190ecf1e430635ab" }],
  "next": { "kind": "give_reviews", "count": 3, "due_at": "2027-02-15T12:50:02Z", "graded_at_latest": "2027-02-27T12:50:02Z" }
}
```

LRN-P22:

```json
POST /v1/teaching/submissions/0192a1b0-0000-7000-8000-000000000301/grade
If-Match: "4"
Idempotency-Key: 51c2d7f0aa9e4b3d

{
  "criterion_scores": [
    { "key": "method", "points": 30, "comment": "Clear choice of model, with a reason." },
    { "key": "result", "points": 45, "comment": "The map is correct. Name the date of the data." }
  ],
  "overall_comment": "Good work. State the limits of the data in the first paragraph.",
  "allow_resubmission": false
}
```

```json
HTTP/1.1 200 OK

{ "id": "0192a1b0-0000-7000-8000-000000000301", "status": "graded", "points": 75, "late_deduction_pct": 10, "grade_pct": 65, "grader_type": "named_grader", "version": 5 }
```

LRN-P61 with problems:

```json
POST /v1/teaching/course-versions/0192a1b0-0000-7000-8000-000000000012/submit
Idempotency-Key: 77ab0c1e5d2f4986

{ "action": "submit", "rights_confirmed": true }
```

```json
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://docs.talentsphere.example/problems/rule-violated",
  "title": "2 things must be fixed before review",
  "status": 422,
  "code": "rule_violated",
  "request_id": "0192a1d0-0000-7000-8000-000000000001",
  "rule_id": "LRN-B17",
  "problems": [
    { "code": "captions_not_confirmed", "lesson_key": "0192a1b0-0000-7000-8000-000000000202" },
    { "code": "outcome_not_covered", "field": "outcomes[2]" }
  ]
}
```

## Events

LRN-V06, LRN-V07 and LRN-V08 are additions to the event register. All other rules are inherited from the [API specification](../../02-architecture/API_SPECIFICATION.md#11-events). Data class is P2 unless stated.

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| LRN-V01 | `learning.course.published` | A version is published (LRN-P62 or planned time), or sales resume | `course_id`, `course_version_id`, `change_type`, `visibility`, `org_id`?, `product_id`?, `skill_ids`, `language`. P0 | PLT indexes the course and notifies followers who asked. SOC offers the author a post, never posts itself. PAY opens the product for sale | Consumers ignore a lower version number |
| LRN-V02 | `learning.enrolment.started` | First grant opened on an enrolment | `enrolment_id`, `account_id`, `course_id`, `org_id`?, `assignment_id`?, `started_at` | PLT sends the welcome message. ORG updates the assignment. CAR links the plan item | `org_id` only when an organization assigned the course. Never tells the grant source |
| LRN-V03 | `learning.course.completed` | Completion rule met; also for a path | `enrolment_id`, `account_id`, `course_id`, `course_version_id`, `completed_at`, `completion_basis` completed or graded, `credential_template_id`?, `skill_claims` [{`skill_id`, `level` E1 or E3}], `org_id`?, `subject_kind` course or path, `path_enrolment_id`? | CRD issues (INT-04). SKL records evidence (INT-05). CAR completes the plan item. ORG closes the assignment. PLT notifies | Once for each completion. For a path, `course_id` and `course_version_id` name the capstone |
| LRN-V04 | `learning.project.completed` | Guided project finished, after grading when graded | `enrolment_id`, `account_id`, `guided_project_id` (the lesson key), `course_id`, `completed_at`, `graded`, `skill_claims` | PRJ makes a private draft (INT-06). SKL records evidence | PRJ then reads the material from LRN, which checks ownership and `shareable` |
| LRN-V05 | `learning.learner.at_risk` | 48 hours after the learner was told, if the cause remains and sharing is on | `enrolment_id`, `account_id`, `org_id`?, `signal` inactive, behind_schedule or failing. P3 | PLT notifies the course staff. ORG updates its assignment or programme view | To an assigning employer only `behind_schedule`; `org_id` is absent for other signals unless the organization teaches the course. Not used for ages 13 to 17 with `inactive` |
| LRN-V06 | `learning.cohort.cancelled` | LRN-P35, or no answer to a missed minimum | `cohort_id`, `course_id`, `org_id`?, `reason_kind`, `cause`?, `choose_until`. P1 | PLT tells members and removes calendar entries. PAY allows a refund for order lines of this cohort, in full when `cause` is provider or platform | The refund itself starts with the member's choice (LRN-P37) |
| LRN-V07 | `learning.course.withdrawn` | LRN-P65, TRS-V01, or no instructor for 14 days (config, LRN-B45) | `course_id`, `org_id`?, `reason_kind`, `access_until`? P1 | PLT removes it from search. PAY stops sales, prepares refunds when access ends at once, and allows a full refund to a learner who can no longer finish. CAR and ORG mark items "No longer offered" | Wins over an earlier LRN-V01 for the same course |
| LRN-V08 | `learning.completion.revoked` | A named person confirms that a completion was not valid | `enrolment_id`, `account_id`, `course_id`, `org_id`?, `credential_id`?, `reason_kind` grade_changed, attempt_voided or breach | CRD opens a revocation (CRD-F06). CAR and ORG reopen the item | The evidence claim is withdrawn by a call to SKL (INT-05), so SKL-V02 is the only event about evidence. Must be ordered after LRN-V03 of the same enrolment |

Events consumed by LRN: ASM-V01, ASM-V02, ASM-V03 (INT-10); CRD-V01, CRD-V02, CRD-V03 (certificate state, instructor facts); SKL-V02 (path steps); SKL-V04 (skill mapping); PAY-V01, PAY-V02, PAY-V03 (INT-28, INT-39); PAY-V04 (instructor dashboard); ORG-V02, ORG-V03, ORG-V04, ORG-V05 (restriction, membership end, assignment, student status); CAR-V01 (options for a goal); TRS-V01, TRS-V02, TRS-V03; PLT-V01 (files), PLT-V03 (rooms); IDN-V02, IDN-V03, IDN-V04, IDN-V05.
