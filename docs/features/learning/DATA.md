# Data: learning

Entities of the LRN domain. Inherited attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour is in the [feature part](SPEC.md). `org_id` is present on course, path, cohort, programme, aid and tool records that belong to an organization, and empty for an independent instructor's course.

```mermaid
erDiagram
  INSTRUCTOR_PROFILE ||--o{ COURSE : "is shown with"
  COURSE ||--|{ COURSE_VERSION : has
  COURSE_VERSION ||--|{ MODULE : contains
  MODULE ||--|{ LESSON : contains
  LESSON ||--o| ASSIGNMENT : defines
  COURSE_VERSION ||--o{ QUALITY_REVIEW : "is checked by"
  COURSE ||--o{ ENROLMENT : has
  COURSE_VERSION ||--o{ ENROLMENT : "is taken as"
  COURSE_VERSION ||--o{ COHORT : "runs as"
  COHORT ||--o{ ENROLMENT : groups
  ENROLMENT ||--o{ LESSON_PROGRESS : records
  LESSON ||--o{ LESSON_PROGRESS : measures
  ENROLMENT ||--o{ SUBMISSION : makes
  ASSIGNMENT ||--o{ SUBMISSION : receives
  SUBMISSION ||--o{ PEER_REVIEW : gets
  ENROLMENT ||--o| COURSE_REVIEW : writes
  ENROLMENT ||--o{ LEARNER_NOTE : holds
  ENROLMENT ||--o{ REVIEW_CARD : practises
  ENROLMENT ||--o{ LESSON_REPORT : files
  COURSE ||--o{ ANNOUNCEMENT : sends
  ACADEMIC_PROGRAMME ||--o{ ACADEMIC_RECORD_REPORT : receives
  COURSE ||--o{ COURSE_QUESTION : has
  COURSE ||--o{ LIVE_SESSION : schedules
  COHORT ||--o{ LIVE_SESSION : schedules
  LEARNING_PATH ||--o{ PATH_ENROLMENT : has
  PATH_ENROLMENT }o--o{ ENROLMENT : "is met by"
  ACADEMIC_PROGRAMME ||--o{ CREDIT_RECORD : yields
  ENROLMENT ||--o{ CREDIT_RECORD : "is credited as"
  AID_PROGRAMME ||--o{ AID_AWARD : grants
  TOOL_REGISTRATION ||--o{ LESSON : launches
```

LRN-E21 to LRN-E27 are additions to the entity register.

## LRN — Learning

### LRN-E01 Course

The lasting identity of a course across its versions.

| Attribute | Type | Rule |
| --- | --- | --- |
| `slug` | text(120) | Made from the title; old slugs redirect |
| `owner_account_id` | ref(IDN-E01) | Accountable author |
| `visibility` | enum(public,organization) | Default public; `organization` hides it from the catalogue |
| `status` | enum(draft,published,sales_paused,withdrawn,archived) | Default draft |
| `current_version_id`? | fk(LRN-E02) | Newest published version |
| `product_id`? | ref(PAY-E01) | Empty for a free course |
| `access_days`? | int | 30 to 3,650; empty means no end |
| `credential_template_id`? | ref(CRD-E01) | Empty when no certificate is given |
| `authors` | json[] child table `course_authors` | `account_id`, `role` enum(owner,co_author,assistant), `share_bp` int 0 to 10,000, `terms_version`, `accepted_at`?, `ended_at`? |
| `withdraw_reason`? | enum(author,quality,safety,legal) | Required when withdrawn |
| `facts` | json | Computed daily: `completion_rate`, `starters`, `median_hours`, `rating_avg`, `rating_count`, `answer_hours`; null below its minimum count |

| Aspect | Value |
| --- | --- |
| Unique | `slug`; one open author row for each course and account; one owner |
| Relationships | Versions, enrolments, questions, sessions; product in PAY; template in CRD |
| Indexes | (`org_id`, `status`), (`owner_account_id`), author `account_id` |
| Life cycle | draft → published ↔ sales_paused; published or sales_paused → withdrawn → archived; draft → archived |
| Privacy class | P0 when published; author shares P3 |
| Retention | While learners have access, then 24 months archived |
| On erasure | DEL-OWNER for organization courses; independent course: ownership passes or course is withdrawn, author name DEL-ANON |
| Audit | Publish, pause, withdraw, author and share changes |

### LRN-E02 CourseVersion

A complete, frozen edition of content and rules.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_id` | fk(LRN-E01) | |
| `major`, `minor`, `patch` | int | From 1.0.0 |
| `change_type` | enum(first,patch,minor,major) | Computed; an author may only raise it |
| `status` | enum(draft,in_review,changes_requested,approved,rejected,published,superseded,retired) | Default draft |
| `title` | text(120) | 10 to 120 characters |
| `summary` | text(300) | 50 to 300 |
| `description` | richtext | 200 to 10,000 |
| `language` | lang | Spoken or written language of the lessons |
| `level` | enum(introductory,intermediate,advanced) | |
| `audience` | text(500) | Who it is for and who it is not for |
| `requirements` | text(200)[] | 0 to 10 |
| `outcomes` | json[] child table | `key`, `text` 20 to 200 characters, `skill_ids` ref(SKL-E01)[], 3 to 12 rows |
| `cover_file_id` | ref(PLT-E07) | 16:9, with `cover_alt` text(250) |
| `effort_min_hours`, `effort_max_hours` | decimal(6,1) | Computed with the author's task estimates; maximum at most 2 times the minimum |
| `pass_mark_pct` | int | 50 to 90, default 60 |
| `completion_rule` | json | Required lesson keys, weights that add up to 100 when graded items exist |
| `prerequisites` | json[] | `skill_id` or `course_id`, `note`; advice only |
| `counts_watched_recording` | bool | Default false (LRN-B31) |
| `rights_confirmed_at`? | timestamptz | Required to submit |
| `change_notes`? | text(2000) | Required for minor and major |
| `publish_at`? | timestamptz | Planned publication |
| `published_at`?, `support_until`? | timestamptz | Set by the system |
| `source_import`? | json | Package type, hash and mapping report |

| Aspect | Value |
| --- | --- |
| Unique | (`course_id`, `major`, `minor`, `patch`); one open draft for each course |
| Relationships | Modules; quality reviews; enrolments; cohorts |
| Indexes | (`course_id`, `status`), (`status`, `publish_at`) |
| Life cycle | draft → in_review → changes_requested → in_review; in_review → draft when the author takes it back; in_review → approved or rejected; approved → published; draft → published for patch and minor; published → superseded → retired; published → retired |
| Privacy class | P0 when published, P1 before |
| Retention | As long as one enrolment or credential refers to it |
| On erasure | DEL-OWNER or as LRN-E01 |
| Audit | Submit, publish, retire |

### LRN-E03 Module

An ordered group of lessons in one version.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_version_id` | fk(LRN-E02) | |
| `key` | uuid | Stable across versions |
| `title` | text(120) | 3 to 120 |
| `summary`? | text(500) | |
| `position` | int | From 1, without gaps |

| Aspect | Value |
| --- | --- |
| Unique | (`course_version_id`, `position`), (`course_version_id`, `key`) |
| Relationships | Lessons |
| Indexes | Unique ones |
| Life cycle | Follows the version; frozen after submission |
| Privacy class | P0 when published |
| Retention | With the version |
| On erasure | With the version |
| Audit | None |

### LRN-E04 Lesson

One unit of learning with its completion rule.

| Attribute | Type | Rule |
| --- | --- | --- |
| `module_id` | fk(LRN-E03) | |
| `key` | uuid | Stable across versions (LRN-B11) |
| `type` | enum(video,audio,reading,interactive,download,embedded,external_tool,quiz,test,assignment,project,live) | Fixed after the first save |
| `title` | text(120) | 3 to 120 |
| `position` | int | |
| `required` | bool | Default true |
| `is_sample` | bool | Default false; not for quiz, test, assignment, project, live |
| `outcome_keys` | uuid[] | At least one, or marked `supporting` |
| `body`? | richtext | Up to 50,000; required for reading |
| `file_id`? | ref(PLT-E07) | Required for video, audio, download, interactive |
| `duration_seconds`? | int | From the media service |
| `caption_tracks` | json[] | `lang`, `file_id`, `origin` enum(author,automatic), `confirmed_by`?, `confirmed_at`? |
| `transcript`? | richtext | Made from the confirmed captions or entered |
| `embed_url`? | text(2048) | `https`, host on the allowed list |
| `tool_id`? | fk(LRN-E23) | For external_tool, with `tool_settings` json |
| `assessment_version_id`? | ref(ASM-E04) | For quiz and test |
| `weight_pct` | int | 0 to 100; 0 for ungraded types |
| `attempt_rule`? | json | `max_attempts`, `wait_hours`, `score` enum(best,latest,average) |
| `project_steps`? | json[] | 3 to 20: `key`, `goal`, `check` enum(self,automatic), `check_ref`?, `hints` up to 3, `required` |
| `material` | json[] | `file_id`, `label`, `shareable` bool |
| `estimated_minutes`? | int | 1 to 6,000; required for interactive, embedded, external_tool, assignment, project |
| `offline_allowed` | bool | Default true for video, audio, reading, download |
| `ai_helper` | enum(on,off) | Forced off for test |
| `content_hash` | text(64) | Decides whether assessed content changed |

| Aspect | Value |
| --- | --- |
| Unique | (`module_id`, `position`); `key` within a version |
| Relationships | Assignment; progress; tool; assessment in ASM; files in PLT |
| Indexes | (`module_id`), (`key`), (`assessment_version_id`), (`tool_id`) |
| Life cycle | Follows the version. `hidden_by_case`? text(40) hides it for all learners after a trust action and removes it from the completion rule |
| Privacy class | P0 title; P1 content |
| Retention | With the version |
| On erasure | With the version |
| Audit | Hiding by a trust action |

### LRN-E05 Enrolment

One person's participation in one course.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(IDN-E01) | |
| `course_id`, `course_version_id` | fk(LRN-E01), fk(LRN-E02) | The version is pinned |
| `cohort_id`? | fk(LRN-E11) | |
| `status` | enum(active,completed,withdrawn) | Default active |
| `access_state` | enum(open,ended) | Open while one grant is open |
| `grants` | json[] child table `access_grants` | `source` enum(free,purchase,subscription,org_assigned,aid,cohort,programme), `source_ref` uuid?, `org_id`?, `opened_at`, `expires_at`?, `closed_at`?, `close_reason`? |
| `assignment_links` | json[] | Assignment over a personal enrolment: `assignment_ref`, `org_id`, `due_on`?, `state` enum(pending,accepted,refused), `asked_at`, `answered_at`?. A grant opens only on `accepted` |
| `progress_pct` | decimal(5,2) | Share of required items |
| `score_pct`? | decimal(5,2) | Weighted score, P3 |
| `last_lesson_id`? | fk(LRN-E04) | |
| `started_at`?, `completed_at`? | timestamptz | Started with the first completed required lesson |
| `completion_basis`? | enum(completed,graded) | |
| `credential_id`? | ref(CRD-E02) | |
| `offered_version_id`? | fk(LRN-E02) | Open offer of a major version |
| `settings` | json | `weekly_goal_minutes`?, `paused_until`?, `support_sharing` bool default true, `practice_enabled` bool default false, `daily_cards` default 20, `reminder_days` enum(mon,tue,wed,thu,fri,sat,sun)[] default empty, `announcements_off` bool default false |
| `early_warning`? | json | `signal` enum(inactive,behind_schedule,failing), `raised_at`, `shared_at`?, `cleared_at`? |
| `revoked`? | json | `by`, `reason_kind` enum(grade_changed,attempt_voided,breach), `reason`, `at` when a completion was revoked |
| `free_cohort_change_at`? | timestamptz | Set when the learner uses the one free change; a forced change does not set it |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `course_id`); grant (`enrolment_id`, `source`, `source_ref`) |
| Relationships | Progress, submissions, notes, cards, review, credit records |
| Indexes | (`course_id`, `status`), (`cohort_id`), (`account_id`, `access_state`), grant (`expires_at`), grant (`org_id`) |
| Life cycle | active → completed; active → withdrawn → active; completed → active after revocation. `access_state` changes on its own |
| Privacy class | P2; score, grants and warnings P3. The grant `source` is never returned to course staff when it is `aid` |
| Retention | RT-ACC; institution programme enrolments RT-EDU; warnings 90 days after the end |
| On erasure | DEL-ANON (counts stay); grants of an institution DEL-OWNER |
| Audit | Grants opened or closed by a person, waiver, revocation |

### LRN-E06 LessonProgress

What the server credits for one lesson.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id` | fk(LRN-E05) | |
| `lesson_key` | uuid | Survives version changes |
| `lesson_id` | fk(LRN-E04) | Lesson of the version in which it was last used |
| `status` | enum(in_progress,completed) | No row means not started |
| `basis`? | enum(measured,confirmed,assessed,tool_reported,waived) | Set on completion |
| `played_ranges`? | json | Merged list of second ranges |
| `position_seconds`?, `read_pct`? | int | |
| `active_seconds` | int | Credited time |
| `steps`? | json | Interactive or project steps with state and time |
| `attempt_refs`? | json[] | `attempt_id` ref(ASM-E06), `score_pct`, `evaluation_version`, `voided` |
| `counted_score_pct`? | decimal(5,2) | After the attempt rule |
| `waiver`? | json | `by`, `second_person`, `reason`, `state` enum(pending,approved,refused,expired), `asked_at`, `decided_at`?. `second_person` is never `by`; pending ends after 7 days (config); only `approved` completes the lesson |
| `completed_at`? | timestamptz | Device time, limited by server time |
| `extra_attempts`? | json[] | `by`, `reason`, `at`; at most 2 (config), each adds one to `max_attempts` |

| Aspect | Value |
| --- | --- |
| Unique | (`enrolment_id`, `lesson_key`) |
| Relationships | Enrolment, lesson |
| Indexes | Unique one; (`lesson_id`, `status`) |
| Life cycle | in_progress → completed; completed → in_progress only if assessed content changed or an attempt was voided |
| Privacy class | P2; scores P3 |
| Retention | As the enrolment. Raw player events 30 days |
| On erasure | DEL-ERASE after group figures are computed |
| Audit | Waiver |

### LRN-E07 Assignment

The task, rubric and rules of an assignment or graded project.

| Attribute | Type | Rule |
| --- | --- | --- |
| `lesson_id` | fk(LRN-E04) | Type assignment or project |
| `instructions` | richtext | 100 to 20,000 |
| `rubric` | json[] | 1 to 10 criteria: `key`, `name`, `points`, 2 to 5 levels with `text` and `points`, `outcome_key`. Same structure as the ASM rubric component |
| `grading_method` | enum(named_grader,peer,peer_confirmed,none) | `peer_confirmed`: a named grader confirms the peer result |
| `accepts` | enum(text,file,link)[] | At least one |
| `file_types`? | text(10)[] | From the allowed list |
| `max_files`, `max_file_mb` | int | Defaults 10 and 100 |
| `due` | json | `kind` enum(none,date,days_after_start), `value`? |
| `late_rule` | enum(no_deadline,no_penalty,daily_deduction) | Default no_deadline |
| `resubmissions` | int | 0 to 5, default 1 |
| `peer_settings`? | json | `reviews_needed` 3, `reviews_to_give` 3, two `calibration` samples with reference scores |
| `similarity_check` | bool | Default false |
| `ai_rule` | enum(allowed_declared,not_allowed) | Default allowed_declared |
| `team_size_max` | int | Default 1, at most 8 |

| Aspect | Value |
| --- | --- |
| Unique | `lesson_id` |
| Relationships | Submissions |
| Indexes | `lesson_id` |
| Life cycle | Follows the version |
| Privacy class | P1; calibration references are readable by course staff only |
| Retention | With the version |
| On erasure | With the version |
| Audit | None |

### LRN-E08 Submission

A learner's work and its grade.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id`, `assignment_id` | fk(LRN-E05), fk(LRN-E07) | |
| `attempt_no` | int | From 1 |
| `status` | enum(draft,submitted,in_peer_review,in_grading,held,graded,returned,accepted_ungraded) | Default draft |
| `content`? | richtext | Up to 50,000 |
| `file_ids` | ref(PLT-E07)[] | Up to `max_files`, with hashes at submission |
| `links` | text(2048)[] | Up to 10 |
| `reflection`? | text(3000) | Required for projects |
| `declaration` | json | `own_work` bool, `sources` text(2000)?, `ai_use` text(1000)? |
| `team` | json[] | `account_id`, `part` text(300), `confirmed_at`?; without it the part shows "not confirmed". A declined person is removed from the list; the removal (account, time) is kept in the audit record |
| `due_at`?, `extended_until`? | timestamptz | `extension` holds giver and private reason |
| `submitted_at`? | timestamptz | Server time |
| `grade_due_at`? | timestamptz | For a named grader: 10 days after submission (config, LRN-B25) |
| `late_deduction_pct` | int | 0 to 50 |
| `similarity`? | json | `score_pct`, `matches`, `answer` text(3000)?, `answered_at`?, `decision` enum(none,cleared,breach)?, `decided_by`?, `reason`? |
| `criterion_scores`? | json[] | `key`, `points`, `comment` |
| `grade_pct`? | decimal(5,2) | After deduction |
| `grader_type`? | enum(named_grader,peer,peer_confirmed) | |
| `graded_by`?, `graded_at`? | ref(IDN-E01), timestamptz | |
| `grade_history` | json[] | Earlier grades with person, time and reason |
| `requests` | json[] | `id`, `kind` enum(extension,regrade), `text`, `state` enum(open,accepted,declined), `answer`?, `decided_by`?, `decided_at`? |

| Aspect | Value |
| --- | --- |
| Unique | (`enrolment_id`, `assignment_id`, `attempt_no`) |
| Relationships | Peer reviews; files |
| Indexes | (`assignment_id`, `status`, `submitted_at`), (`graded_by`) |
| Life cycle | draft → submitted → in_peer_review or in_grading; in_peer_review → graded or in_grading; in_grading ↔ held; in_grading → graded or accepted_ungraded (never a capstone, LRN-B29); graded → returned → submitted; graded → in_grading |
| Privacy class | P3; similarity and extension reason P3, never shown to reviewers |
| Retention | RT-ACC; institution courses RT-EDU; similarity detail 12 months after the decision |
| On erasure | DEL-ERASE; in an institution programme DEL-OWNER |
| Audit | Grade, change, similarity decision, extension |

### LRN-E09 PeerReview

One blind review of one submission.

| Attribute | Type | Rule |
| --- | --- | --- |
| `submission_id`? | fk(LRN-E08) | Empty for a calibration sample |
| `assignment_id` | fk(LRN-E07) | |
| `reviewer_enrolment_id` | fk(LRN-E05) | |
| `kind` | enum(calibration,review) | |
| `status` | enum(assigned,in_progress,submitted,expired,returned,discarded) | Default assigned |
| `weight` | decimal(2,1) | 1.0 or 0.5 |
| `criterion_scores` | json[] | `key`, `points`, `comment`? |
| `overall_comment`? | text(3000) | At least 40 characters to submit |
| `returned_reason`? | enum(knows_author,cannot_open,unsafe) | |
| `usefulness`? | int | 1 to 5, by the author |
| `due_at` | timestamptz | 5 days after assignment (config) |
| `discard_reason`?, `discarded_by`? | text(500), ref(IDN-E01) | Both set on a discard |

| Aspect | Value |
| --- | --- |
| Unique | (`submission_id`, `reviewer_enrolment_id`) |
| Relationships | Submission, reviewer |
| Indexes | (`reviewer_enrolment_id`, `status`), (`status`, `due_at`) |
| Life cycle | assigned → in_progress → submitted; assigned or in_progress → expired or returned; submitted → discarded |
| Privacy class | P3; reviewer identity only to course staff |
| Retention | As the submission |
| On erasure | Reviewer: DEL-ANON. Author: DEL-ERASE |
| Audit | Discard |

### LRN-E10 LearningPath

An ordered programme of courses with a capstone.

| Attribute | Type | Rule |
| --- | --- | --- |
| `slug` | text(120) | |
| `owner_account_id` | ref(IDN-E01) | |
| `title`, `summary` | text(120), text(300) | As a course |
| `description` | richtext | 100 to 10,000 |
| `language`, `level` | lang, enum | As a course |
| `status` | enum(draft,in_review,published,retired) | Default draft |
| `steps` | json[] child table | 2 to 20: `key`, `position`, `course_ids` (1 to 6), `choose` int, `skill_ids`, `requires` step keys, `enforced` bool, `enforce_reason` text(300)?, `is_capstone` bool, `state` enum(active,replaced,waived) |
| `product_id`? | ref(PAY-E01) | Bundle price |
| `credential_template_id`? | ref(CRD-E01) | Needs exactly one capstone |

| Aspect | Value |
| --- | --- |
| Unique | `slug` |
| Relationships | Path enrolments; courses |
| Indexes | (`status`, `language`), step `course_ids` |
| Life cycle | draft → in_review → published → retired; in_review → draft |
| Privacy class | P0 when published |
| Retention | As a course |
| On erasure | As LRN-E01 |
| Audit | Publish, step replacement or waiver, retire |

### LRN-E11 Cohort

A dated run of one course version.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_version_id` | fk(LRN-E02) | Pinned |
| `name` | text(80) | 3 to 80 |
| `status` | enum(planned,open,running,ended,cancelled) | Default planned |
| `starts_on`, `ends_on` | date | In `time_zone` |
| `time_zone` | tz | |
| `language` | lang | |
| `min_size`, `max_size` | int | 2 to 500 |
| `taken` | int | Changed only in the enrolment transaction |
| `join_until_day` | int | Default 7 |
| `release_plan` | json[] | `module_key`, `opens_at`, `due_at`? |
| `staff` | json[] child table | `account_id`, `role` enum(facilitator,assistant), `group`? text(40) |
| `product_id`? | ref(PAY-E01) | |
| `space_id`? | ref(COM-E01) | Private community of the cohort |
| `decision`? | json | Answer to a missed minimum: `kind`, `by`, `at` |
| `cancellation`? | json | `reason`, `cause` enum(provider,platform,other), `by`, `at`; kept for a cancel or a stop |

| Aspect | Value |
| --- | --- |
| Unique | (`course_version_id`, `name`) |
| Relationships | Enrolments, live sessions |
| Indexes | (`status`, `starts_on`), staff `account_id` |
| Life cycle | planned → open → running → ended; planned or open → cancelled; running → cancelled by a stop with a reason at any time (LRN-P35) |
| Privacy class | P0 dates and size; P2 staff and members |
| Retention | 24 months after the end; institutions RT-EDU |
| On erasure | Staff names DEL-ANON |
| Audit | Date change, cancel or stop, member move |

### LRN-E12 LiveSession

A scheduled class with attendance and recording state.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_id`, `cohort_id`? | fk(LRN-E01), fk(LRN-E11) | |
| `lesson_key`? | uuid | When it counts as a lesson |
| `title`, `agenda`? | text(120), text(2000) | |
| `mode` | enum(online,in_person,mixed) | `place` text(300)? for the last two |
| `starts_at`, `planned_minutes` | timestamptz, int | 15 to 480 |
| `status` | enum(scheduled,live,ended,cancelled) | Default scheduled |
| `held_from`?, `held_to`? | timestamptz | From the room or the host |
| `not_held` | bool | Default false |
| `room_id`? | ref(PLT-E19) | |
| `host_ids` | ref(IDN-E01)[] | 1 to 5 |
| `recording_planned` | bool | Cannot become true after the session started |
| `recording_file_id`?, `recording_expires_at`? | ref(PLT-E07), timestamptz | Published only with confirmed captions |
| `attendance_threshold_pct` | int | Default 75 |
| `attendance` | child table `session_attendance` | `account_id`, `present_seconds`, `state` enum(attended,partly,absent,watched_later), `recording_choice` enum(agreed,unrecorded), `corrected_by`?, `correction_reason`? |

| Aspect | Value |
| --- | --- |
| Unique | Attendance (`live_session_id`, `account_id`) |
| Relationships | Course, cohort, room, recording |
| Indexes | (`cohort_id`, `starts_at`), (`status`, `starts_at`), attendance `account_id` |
| Life cycle | scheduled → live → ended; scheduled → cancelled |
| Privacy class | P2; recording and attendance P3 |
| Retention | Recording and chat 90 days (config); attendance as the enrolment |
| On erasure | Attendance DEL-ERASE, institution DEL-OWNER; the person's part of a recording is cut or the recording removed |
| Audit | Recording plan, attendance correction |

### LRN-E13 CourseQuestion

A question in a course and its answers.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_id`, `lesson_key`? | fk(LRN-E01), uuid | |
| `course_version_id` | fk(LRN-E02) | Label of the version |
| `media_second`? | int | |
| `author_id` | ref(IDN-E01) | |
| `title`, `body` | text(150), richtext | 10 to 150; up to 5,000 |
| `audience` | enum(course,staff) | Default course |
| `status` | enum(open,answered,resolved,hidden) | |
| `held` | bool | True for graded items until released |
| `answers` | child table `course_answers` | `author_id`, `body` up to 5,000, `by_staff` bool, `accepted` bool, `hidden` bool, `hidden_reason`?, `edited_at`?; deleting the accepted answer reopens the question |

| Aspect | Value |
| --- | --- |
| Unique | At most one accepted answer |
| Relationships | Course |
| Indexes | (`course_id`, `lesson_key`), (`course_id`, `status`, `created_at`), text search |
| Life cycle | open → answered → resolved; any → hidden and back |
| Privacy class | P2 |
| Retention | With the course |
| On erasure | DEL-ANON |
| Audit | Hide and release by staff |

### LRN-E14 LearnerNote

A private note.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id`, `account_id` | fk(LRN-E05), ref(IDN-E01) | |
| `lesson_key`?, `media_second`? | uuid, int | |
| `body` | richtext | 1 to 10,000 |
| `device_updated_at` | timestamptz | For offline conflicts |

| Aspect | Value |
| --- | --- |
| Unique | — (the ID may be created on the device) |
| Relationships | Enrolment |
| Indexes | (`account_id`, `updated_at`), (`enrolment_id`, `lesson_key`) |
| Life cycle | None |
| Privacy class | P3; excluded from search, analytics, AI use without a request, and support access |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None; refused access is a security event |

### LRN-E15 CourseReview

A rating by a person who did the work.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id`, `course_id`, `course_version_id` | fk(LRN-E05), fk(LRN-E01), fk(LRN-E02) | |
| `overall`, `clarity`, `usefulness`, `as_described` | int | 1 to 5 |
| `body`? | text(3000) | Empty or at least 30 |
| `show_name` | bool | Default false: "A learner" |
| `progress_pct_at` | int | Progress at the last edit |
| `status` | enum(published,held,removed) | |
| `edited_at`? | timestamptz | |
| `reply`? | json | `by`, `text` up to 2,000, `at` |

| Aspect | Value |
| --- | --- |
| Unique | `enrolment_id` |
| Relationships | Course, enrolment |
| Indexes | (`course_id`, `status`, `created_at`) |
| Life cycle | published ↔ held; published or held → removed |
| Privacy class | P0 text; link to the enrolment P2 |
| Retention | With the course |
| On erasure | DEL-ANON; text removed, scores kept |
| Audit | Removal by TRS |

### LRN-E16 QualityReview

A check of one version by a named reviewer.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_version_id` | fk(LRN-E02) | |
| `kind` | enum(first,major,sample,alert,organization) | |
| `status` | enum(queued,claimed,decided,cancelled) | |
| `round` | int | From 1 |
| `due_at` | timestamptz | By LRN-B36 |
| `reviewer_id`?, `claimed_at`? | ref(IDN-E01), timestamptz | Claim ends after 2 working days without work |
| `automatic_results` | json | By checklist key |
| `items` | json[] | `key` of the checklist, `result` enum(met,not_met,not_applicable), `place`?, `comment`? |
| `decision`? | enum(approved,changes_requested,rejected) | |
| `summary`? | text(3000) | |
| `appeal`? | json | Appeal of a rejection (LRN-F12.R7): `statement` text(3000), `filed_by`, `filed_at`, `reviewer_id` (never the first reviewer), `due_at`, `outcome`? enum(upheld,changed,reversed), `answer`? text(3000), `decided_at`? |

| Aspect | Value |
| --- | --- |
| Unique | One open review for each version |
| Relationships | Version |
| Indexes | (`status`, `due_at`), (`reviewer_id`, `status`) |
| Life cycle | queued ↔ claimed → decided; queued or claimed → cancelled |
| Privacy class | P1; reviewer name P2, shown to the author as "Reviewer" |
| Retention | 5 years after the version is retired |
| On erasure | Reviewer DEL-KEEP under RT-AUD |
| Audit | Claim, decision |

### LRN-E17 AcademicProgramme

Learning and credit structure under an institution's programme.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_program_id` | ref(ORG-E08) | |
| `rules_version` | int | A batch keeps its version |
| `title` | text(150) | |
| `status` | enum(draft,submitted,approved,active,closed) | |
| `batch_ids` | ref(ORG-E09)[] | |
| `terms` | json[] child table | `key`, `name`, `starts_on`, `ends_on`, `courses`: `course_id`, `credits` decimal(4,1), `compulsory` bool |
| `credit_unit` | text(40) | The institution's name for a credit |
| `grading_scale` | json[] | `label`, `min_pct`, `points`?, `is_pass` |
| `repeat_rule` | enum(best,latest) | |
| `credits_required` | decimal(5,1) | |
| `correction_days` | int | Default 15 working days |
| `submitted_by`?, `approved_by`? | ref(IDN-E01) | Must differ |

| Aspect | Value |
| --- | --- |
| Unique | (`org_program_id`, `rules_version`) |
| Relationships | Credit records; ORG programme and batches |
| Indexes | (`org_id`, `status`) |
| Life cycle | draft → submitted → approved → active → closed; submitted → draft |
| Privacy class | P1 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | Submit, approve, close |

### LRN-E18 CreditRecord

An append-only statement of credit by the institution.

| Attribute | Type | Rule |
| --- | --- | --- |
| `programme_id` | fk(LRN-E17) | |
| `student_record_id`, `account_id`? | ref(ORG-E10), ref(IDN-E01) | |
| `enrolment_id`? | fk(LRN-E05) | Empty for recognized credit |
| `course_title`, `term_key` | text(150), text(40) | Copied, because the record must not change with its source |
| `attempt_no` | int | |
| `credits` | decimal(4,1) | 0 when not passed |
| `grade_label`, `grade_points`? | text(20), decimal(4,2) | |
| `kind` | enum(earned,recognized,correction) | |
| `source_institution`? | text(200) | For recognized credit |
| `replaces_id`? | fk(LRN-E18) | For a correction, with `reason` text(500) |
| `status` | enum(proposed,recorded,replaced,declined) | |
| `proposed_by`, `approved_by`? | ref(IDN-E01) | Must differ |

| Aspect | Value |
| --- | --- |
| Unique | (`student_record_id`, `programme_id`, `course_title`, `term_key`, `attempt_no`) among `recorded` |
| Relationships | Programme, enrolment, earlier record |
| Indexes | (`org_id`, `student_record_id`), (`account_id`) |
| Life cycle | proposed → recorded or declined; recorded → replaced |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | Every change |

### LRN-E19 AidAward

An application for aid and its decision.

| Attribute | Type | Rule |
| --- | --- | --- |
| `aid_programme_id`, `account_id` | fk(LRN-E22), ref(IDN-E01) | |
| `course_id` | fk(LRN-E01) | One of the programme's courses |
| `status` | enum(submitted,approved,declined,withdrawn,expired,ended) | |
| `answers` | json | By criterion key |
| `statement` | text(1500) | 50 to 1,500 |
| `document_file_id`? | ref(PLT-E07) | Only if a criterion needs it; P4 |
| `decided_by`?, `decided_at`? | ref(IDN-E01), timestamptz | Empty only for a rule-based approval |
| `criterion_key`?, `reason`? | text(40), text(1000) | Required for a decline |
| `use_by`? | date | 30 days after approval |
| `price_grant_id`? | ref(PAY-E03) | Made by PAY |

| Aspect | Value |
| --- | --- |
| Unique | One `submitted` or `approved` for each programme and person |
| Relationships | Aid programme; grant on the enrolment |
| Indexes | (`aid_programme_id`, `status`), (`account_id`) |
| Life cycle | submitted → approved, declined or withdrawn; approved → expired or ended |
| Privacy class | P3; document P4 |
| Retention | Statement, answers and document 90 days after the decision; the rest RT-FIN |
| On erasure | DEL-ERASE for statement and document; DEL-KEEP for the money fact |
| Audit | Decision, document opened |

### LRN-E20 ReviewCard

A card for spaced practice.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id`, `account_id` | fk(LRN-E05), ref(IDN-E01) | |
| `origin` | enum(question,own) | |
| `question_version_id`? | ref(ASM-E02) | For origin question; text is read from ASM |
| `front`?, `back`? | text(500) | For origin own |
| `step` | int | 0 to 4 for 1, 3, 7, 21, 60 days |
| `due_on` | date | |
| `last_result`? | enum(knew,did_not_know) | |
| `status` | enum(proposed,active,paused,retired) | |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `question_version_id`) |
| Relationships | Enrolment |
| Indexes | (`account_id`, `status`, `due_on`) |
| Life cycle | proposed → active ↔ paused; any → retired |
| Privacy class | P3, owner only |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### LRN-E21 PathEnrolment

One person's route through a path.

| Attribute | Type | Rule |
| --- | --- | --- |
| `path_id`, `account_id` | fk(LRN-E10), ref(IDN-E01) | |
| `status` | enum(active,completed,withdrawn) | |
| `route` | json[] | Copy of the steps at the start: `step_key`, `state` enum(open,met,waived), `met_by` enum(course,evidence,exemption)?, `ref`? |
| `exemptions` | json[] | `step_key`, `evidence_ids`, `text`, `state` enum(open,accepted,declined), `decided_by`?, `reason`? |
| `assignment_ref`? | ref(ORG-E11) | When assigned |
| `completed_at`?, `credential_id`? | timestamptz, ref(CRD-E02) | |

| Aspect | Value |
| --- | --- |
| Unique | (`path_id`, `account_id`) |
| Relationships | Path; enrolments by course |
| Indexes | (`account_id`, `status`), (`path_id`, `status`) |
| Life cycle | active → completed; active ↔ withdrawn |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ANON |
| Audit | Exemption decision |

### LRN-E22 AidProgramme

Published terms of funded access.

| Attribute | Type | Rule |
| --- | --- | --- |
| `title`, `description` | text(120), richtext | |
| `sponsor_label` | text(120) | Shown name of the sponsor |
| `course_ids`, `path_ids` | uuid[] | At least one in total |
| `criteria` | json[] | 1 to 8: `key`, `text`, `answer_type` enum(yes_no,text,choice,document), `auto_rule`? |
| `covers_pct` | int | 1 to 100 |
| `places`, `places_used` | int | Changed in the decision transaction |
| `selection` | enum(draw,first_suitable) | Default draw |
| `opens_at`, `closes_at` | timestamptz | |
| `decision_by` | date | At most 10 working days after closing (config) |
| `status` | enum(draft,open,paused,closed) | |
| `funding_ref` | ref(PAY-E03) | Funding confirmed by PAY |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `title`) |
| Relationships | Awards |
| Indexes | (`status`, `closes_at`), `course_ids` |
| Life cycle | draft → open ↔ paused; open or paused → closed |
| Privacy class | P0 when open |
| Retention | RT-FIN |
| On erasure | DEL-OWNER |
| Audit | Open, change, close |

### LRN-E23 ToolRegistration

Trust between an organization's external tool or system and the platform.

| Attribute | Type | Rule |
| --- | --- | --- |
| `name` | text(80) | |
| `direction` | enum(tool,platform) | `tool`: we launch it. `platform`: it launches us |
| `issuer`, `client_id`, `deployment_id` | text(255) | |
| `launch_url`?, `login_url`, `key_set_url` | text(2048) | `https` |
| `services` | enum(deep_linking,names_roles,grades,activity_statements)[] | Each off by default |
| `claims` | enum(name,email)[] | Empty by default, with `claims_reason` text(300) |
| `status` | enum(pending,active,suspended,removed) | Active after a test launch |
| `failures_last_hour` | int | |

| Aspect | Value |
| --- | --- |
| Unique | (`issuer`, `client_id`, `deployment_id`) |
| Relationships | Lessons |
| Indexes | (`org_id`, `status`) |
| Life cycle | pending → active ↔ suspended; any → removed |
| Privacy class | P1; our signing keys are kept by PLT as P4. Used nonces are held for 10 minutes |
| Retention | 24 months after removal |
| On erasure | DEL-OWNER |
| Audit | Every change |

### LRN-E24 InstructorProfile

The public teaching page of a person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(IDN-E01) | |
| `handle` | text(40) | Same as the PRO public handle |
| `summary` | text(1500) | 50 to 1,500 |
| `subject_skill_ids` | ref(SKL-E01)[] | 1 to 10 |
| `languages` | lang[] | At least 1 |
| `links` | text(2048)[] | Up to 5 |
| `shown_claims` | json[] | Reference to a PRO entry or CRD credential; the verified state is read when shown |
| `status` | enum(draft,published,hidden) | `hidden` while the capability is suspended |
| `facts` | json | Learners taught, rating, answer time; null below 10 |

| Aspect | Value |
| --- | --- |
| Unique | `account_id`; `handle` |
| Relationships | Courses by author rows |
| Indexes | `handle`, `subject_skill_ids` |
| Life cycle | draft → published ↔ hidden |
| Privacy class | P0 when published |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | Hide and restore |

### LRN-E25 LessonReport

A learner's report of a problem in a lesson.

| Attribute | Type | Rule |
| --- | --- | --- |
| `enrolment_id` | fk(LRN-E05) | Reporter; never returned to course staff |
| `lesson_id`, `course_version_id` | fk(LRN-E04), fk(LRN-E02) | Version at the time of the report |
| `kind` | enum(media,captions_or_transcript,file,content,other) | |
| `text` | text(1000) | |
| `status` | enum(open,handled) | |
| `handled_by`?, `handled_at`?, `note`? | ref(IDN-E01), timestamptz, text(500) | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Enrolment, lesson |
| Indexes | (`course_version_id`, `status`) |
| Life cycle | open → handled |
| Privacy class | P2 |
| Retention | 12 months after handling (config) |
| On erasure | DEL-ERASE |
| Audit | None |

### LRN-E26 Announcement

A message from course staff to learners.

| Attribute | Type | Rule |
| --- | --- | --- |
| `course_id` | fk(LRN-E01) | |
| `author_id` | ref(IDN-E01) | |
| `audience` | json | `kind` enum(all,cohort,learners), `ids`? |
| `subject`, `text` | text(120), text(3000) | |
| `promotes_purchase` | bool | Never delivered or shown to a person under 18 |
| `sent_at`, `edited_at`?, `retracted_at`? | timestamptz | Retracted text is hidden from learners |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Course |
| Indexes | (`course_id`, `sent_at`) |
| Life cycle | sent → edited → retracted; sent → retracted |
| Privacy class | P2 |
| Retention | As the course |
| On erasure | Author DEL-ANON; learner ids removed from `audience` |
| Audit | Send, edit, retract |

### LRN-E27 AcademicRecordReport

A student's report of an error in the academic record.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id`, `programme_id` | ref(ORG-E01), fk(LRN-E17) | |
| `account_id` | ref(IDN-E01) | The student |
| `text` | text(2000) | |
| `answer_by` | date | `correction_days` of the programme, 15 working days by default |
| `status` | enum(open,answered) | Overdue is read from `answer_by` |
| `outcome`?, `answer`? | enum(corrected,unchanged), text(2000) | |
| `correction_record_id`? | fk(LRN-E18) | Needed for `corrected` |
| `answered_by`?, `answered_at`? | ref(IDN-E01), timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Programme, credit record |
| Indexes | (`org_id`, `status`, `answer_by`) |
| Life cycle | open → answered |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | Answer |
