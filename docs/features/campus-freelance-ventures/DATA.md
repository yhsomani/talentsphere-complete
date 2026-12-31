# Data: early careers, freelance and ventures

Entities of CAM, FRL and VEN. Conventions, inherited attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour and state diagrams are in the [feature part](SPEC.md); the state lists here use the same names.

## CAM: Early careers and campus

```mermaid
erDiagram
  JOB_POSTING ||--o| INTERNSHIP_TERMS : "is extended by"
  PLACEMENT ||--o{ PLACEMENT_LOG : has
  PLACEMENT ||--o{ PLACEMENT_EVALUATION : has
  PLACEMENT ||--o{ PLACEMENT_ISSUE : raises
  PLACEMENT |o--o| APPRENTICESHIP_CONTRACT : "is governed by"
  TRAINEE_PROGRAMME ||--o{ PLACEMENT : contains
  PLACEMENT_POLICY ||--o{ PLACEMENT_DRIVE : governs
  CAMPUS_RELATIONSHIP ||--o{ PLACEMENT_DRIVE : "leads to"
  PLACEMENT_DRIVE ||--o{ DRIVE_ROUND : has
  PLACEMENT_DRIVE ||--o{ DRIVE_PARTICIPATION : receives
  PLACEMENT_POLICY ||--o{ PLACEMENT_OUTCOME : "sets season of"
  PLACEMENT_POLICY ||--o{ PLACEMENT_REPORT : "is reported in"
  DRIVE_PARTICIPATION ||--o{ STUDENT_APPEAL : "can lead to"
  EXPLORER_ACTIVITY ||--o{ EXPLORER_ENTRY : "is tried as"
```

### CAM-E01 InternshipTerms

What makes a JOB posting an internship.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id` | ref(JobPosting) | One row per posting |
| `status` | enum(draft, in_review, ready, refused, locked) | Default draft |
| `is_paid` | bool | — |
| `stipend_min`?, `stipend_max`? | money | Required when paid; max at most 2 × min |
| `stipend_period`? | enum(month, week, whole) | Required when paid |
| `unpaid_reason`? | enum(study_credit, nonprofit_volunteering, government_scheme) | Required when unpaid |
| `unpaid_note`? | text(500) | Evidence for the reason |
| `declared_by`?, `declared_at`? | uuid → Account, timestamptz | Required when unpaid |
| `duration_weeks`, `hours_per_week` | int, decimal(4,1) | 2–52; up to 40; unpaid at most 8 and 20 (config) |
| `start_from`, `start_until` | date | Window of at most 180 days |
| `mentor_account_id`? | uuid → Account | Member of the host; required before a placement starts |
| `learning_goals` | text(200)[] | 1–8, each at least 10 |
| `credit_possible` | bool | — |
| `conversion` | enum(none, possible, planned) | Default none |
| `reviewed_by`?, `review_reason`? | uuid → Account, text(500) | Both set after a review |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`) |
| Relationships | 1 to 1 posting |
| Indexes | (`status`, `updated_at`) for the review queue |
| Life cycle | draft → in_review or ready; in_review → ready or refused; refused → draft; ready → draft or locked |
| Privacy class | P0 when published; `unpaid_note`, `review_reason` P1 |
| Retention | With the posting |
| On erasure | DEL-OWNER; people DEL-ANON |
| Audit | `campus.internship.manage`, `campus.internship.review` |

### CAM-E02 Placement

One person's supervised period of work: internship, apprenticeship or trainee place.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(internship, apprenticeship, trainee) | — |
| `origin` | enum(platform_offer, self_arranged) | — |
| `account_id` | uuid → Account | The intern, apprentice or trainee |
| `host_org_id`? | ref(Organization) | Required for platform offers |
| `host_name` | text(120) | Copied from the organization, or typed |
| `offer_id`?, `posting_id`? | ref(Offer), ref(JobPosting) | Required for platform offers |
| `institution_org_id`?, `student_record_id`? | ref(Organization), ref(StudentRecord) | When the institution takes part |
| `supervisor_account_id`? | uuid → Account | Required for `active`; a self-arranged placement needs instead the link confirmation of the current version |
| `supervisor_link`? | json, P4 | Hashed one-purpose token, email, expiry; self-arranged only |
| `faculty_account_id`? | uuid → Account | — |
| `programme_id`? | fk(TraineeProgramme) | Trainees only |
| `status` | enum(proposed, agreed, active, paused, completing, completed, ended_early, cancelled) | Default proposed |
| `agreement_versions` | child: `version_no`, `role_title` text(120), `starts_on`, `ends_on`, `hours_per_week`, `stipend`? money, `stipend_period`?, `goals` text(200)[], `work_place`, `confirmations` [{`party` enum(intern, host, institution), `account_id`, `at`}] | Never changed after the first confirmation |
| `current_agreement_no` | int | The version that all parties confirmed; 0 before |
| `institution_must_confirm` | bool | From the institution's policy |
| `rotations` | child: `seq`, `unit_id`, `supervisor_account_id`?, `starts_on`, `ends_on`, `goals`, `change_reason`? | Trainees; no overlap |
| `pauses` | child: `from`, `to`?, `reason`, `agreed_by`[] | At most 8 weeks in total (config) |
| `last_day`?, `end_reason`? | date, enum(student_choice, host_choice, both_agreed, study_reason, health_or_family, host_problem, transfer, other) | Required for ended_early |
| `total_hours` | decimal(7,1) | Derived from logs |
| `facts_confirmed_by`?, `facts_confirmed_at`?, `facts_source`? | uuid, timestamptz, enum(host, institution, logs_only) | Required for completed; `facts_confirmed_by` is empty for `logs_only`, set by the daily job of CAM-F03.R9 |
| `credential_id`? | ref(Credential) | Set by CRD's answer |

| Aspect | Value |
| --- | --- |
| Unique | (`offer_id`) |
| Relationships | 1 to many logs, evaluations, issues; 0..1 apprenticeship |
| Indexes | (`host_org_id`, `status`); (`institution_org_id`, `status`); (`supervisor_account_id`, `status`); (`account_id`, `starts_on`) |
| Life cycle | As in the Placement diagram; the start and end moves run in a daily job per time zone |
| Privacy class | P3 (pay, end reason) |
| Retention | RT-EDU for institution placements, otherwise 24 months after the end |
| On erasure | DEL-ANON for the intern; texts removed |
| Audit | `campus.placement.start`, `campus.placement.complete`, `campus.placement.end`, `campus.agreement.sign` |

### CAM-E03 PlacementLog

A weekly log or a check-in.

| Attribute | Type | Rule |
| --- | --- | --- |
| `placement_id` | fk(Placement) | — |
| `kind` | enum(work_log, supervisor_check_in, faculty_check_in) | — |
| `period_start` | date | Monday of the week for logs; date for check-ins |
| `hours`? | decimal(4,1) | 0–60; logs only |
| `text` | text(3000) | At least 30 |
| `goal_progress` | json | Goal number → enum(not_started, going_well, needs_help, done) |
| `blockers`? | text(1000) | — |
| `mood_ok`? | bool | Check-ins: "Is support needed?" as yes or no; never shown to the host when a faculty check-in |
| `status` | enum(draft, submitted, returned, acknowledged) | Default draft |
| `reviewed_by`?, `reviewed_at`?, `review_note`? | uuid, timestamptz, text(1000) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`placement_id`, `period_start`) where `kind` = work_log |
| Relationships | Many to 1 placement |
| Indexes | (`placement_id`, `period_start`); (`status`, `updated_at`) |
| Life cycle | draft → submitted → acknowledged, or returned → submitted. "Not reviewed" is derived after 7 days (config) |
| Privacy class | P2 |
| Retention | With the placement |
| On erasure | DEL-ERASE |
| Audit | — |

### CAM-E04 PlacementEvaluation

One side's view at the end of a placement or rotation.

| Attribute | Type | Rule |
| --- | --- | --- |
| `placement_id`, `rotation_seq`? | fk(Placement), int | — |
| `side` | enum(intern, host) | — |
| `tie`? | enum(none, family, money) | Host side: required at submit (CAM-B11) |
| `author_account_id` | uuid → Account | — |
| `ratings` | json | 1–5 or not_applicable. Intern: learning, mentoring, workload, stipend_on_time, recommend. Host: quality, reliability, teamwork, learning |
| `feedback`? | text(3000) | At least 50 for the host |
| `skills_confirmed` | json[] | Host only: `skill_id`, `goal_or_task` text(200); at most 10 |
| `status` | enum(draft, submitted, revealed) | — |
| `submitted_at`?, `reveal_at` | timestamptz | `reveal_at` = end + 14 days (config) |

| Aspect | Value |
| --- | --- |
| Unique | (`placement_id`, `rotation_seq`, `side`), nulls not distinct |
| Relationships | Many to 1 placement |
| Indexes | (`status`, `reveal_at`) |
| Life cycle | draft → submitted → revealed; both rows in one transaction |
| Privacy class | P3 |
| Retention | With the placement |
| On erasure | Author erased: text removed, ratings stay in counts. Subject erased: DEL-ERASE |
| Audit | `campus.evaluation.reveal` |

### CAM-E05 ApprenticeshipContract

Data of a statutory training contract. The government portal remains the authority.

| Attribute | Type | Rule |
| --- | --- | --- |
| `placement_id` | fk(Placement) | One each |
| `country`, `rule_set_version` | country, text(20) | Fixed at first signature |
| `category` | enum(trade, optional_trade, graduate, technician) | List comes from the rule set |
| `trade_code`, `trade_name` | text(20), text(120) | In the rule set |
| `establishment_reg_no` | text(40) | Employer's number on the portal |
| `portal_contract_no`? | text(40) | Pattern from the rule set; required for registered |
| `portal_identity_confirmed_on`? | date | A date only; no identity number |
| `basic_training_months`, `on_job_months` | decimal(4,1) | In range of the rule set |
| `basic_training_provider`? | text(160) | Required when basic training > 0 |
| `stipend_by_year` | money[] | Each at least the minimum of the rule set |
| `hours_per_week`, `leave_days` | decimal(4,1), int | In range of the rule set |
| `status` | enum(draft, signed, submitted, returned, registered, active, suspended, assessment_due, completed, terminated, cancelled) | — |
| `versions` | child: `version_no`, terms, `signatures` [{`party`, `account_id`, `at`}] | Both on one version |
| `state_history` | child: `from`, `to`, `by`, `at`, `reason`? text(500) | — |
| `return_reason`?, `termination_reason`? | text(500), enum from the rule set | — |
| `assessment_result`?, `certificate_ref`? | enum(passed, failed, absent), text(60) | — |
| `previous_contract_id`? | fk(ApprenticeshipContract) | Transfer |

| Aspect | Value |
| --- | --- |
| Unique | (`country`, `portal_contract_no`); (`placement_id`) |
| Relationships | 1 to 1 placement |
| Indexes | (`org_id`, `status`) |
| Life cycle | As in the diagram; registered needs the number, active the start date |
| Privacy class | P3 |
| Retention | RT-FIN period as an assumption for statutory records |
| On erasure | DEL-KEEP |
| Audit | `campus.apprenticeship.*` for each state change |

### CAM-E06 PlacementDrive

One employer's recruitment at one institution. `org_id` is the institution.

| Attribute | Type | Rule |
| --- | --- | --- |
| `relationship_id` | fk(CampusRelationship) | Names the employer |
| `policy_id` | fk(PlacementPolicy) | Published version at creation |
| `mode` | enum(employer_pipeline, institution_managed) | The second only without a verified employer |
| `posting_id`? | ref(JobPosting) | Required for employer_pipeline |
| `title`, `description` | text(120), richtext(5000) | — |
| `role_terms`? | json | Institution_managed: role, place, fixed_pay money, variable_pay?, bond_text? |
| `offer_kind` | enum(job, internship, internship_with_job) | — |
| `category_code`? | text(20) | From the policy |
| `is_dream` | bool | Default false |
| `eligibility` | child: `rule_type` enum(program, batch, min_grade, max_open_backlogs, max_past_backlogs, max_gap_months, earlier_offers), `values`, `scale` | Closed list; no free text |
| `opens_at`, `closes_at` | timestamptz | At least 48 hours apart (config) |
| `slot_method` | enum(registration_order, random, programme_group) | — |
| `shared_fields` | enum[] | name, email, phone, programme, batch, grades, resume; what an employer gets |
| `status` | enum(draft, published, registration_closed, running, completed, cancelled) | — |
| `cancel_reason`? | text(500) | Required when cancelled |
| `exception_count` | int | Derived |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`, `org_id`) where not cancelled |
| Relationships | 1 to many rounds and participations |
| Indexes | (`org_id`, `status`, `closes_at`) |
| Life cycle | As in the diagram |
| Privacy class | P1; `role_terms` P2 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | `campus.drive.publish`, `campus.drive.cancel`, `campus.drive.export` |

### CAM-E07 DriveRound

| Attribute | Type | Rule |
| --- | --- | --- |
| `drive_id`, `seq` | fk(PlacementDrive), int | 1–10 |
| `kind` | enum(talk, test, group_exercise, interview, other) | — |
| `name` | text(80) | — |
| `stage_ref`? | text(40) | Mapped REC stage |
| `starts_at`?, `ends_at`?, `tz` | timestamptz, timestamptz, tz | — |
| `place`? or `meeting_room_id`? | text(200), ref(MeetingRoom) | One of them for scheduled |
| `slots` | child: `starts_at`, `ends_at`, `capacity` 1–500, `panel`? | — |
| `status` | enum(planned, scheduled, in_progress, results_recorded, cancelled) | — |
| `released_at`? | timestamptz | When results became visible |

| Aspect | Value |
| --- | --- |
| Unique | (`drive_id`, `seq`) |
| Relationships | Many to 1 drive |
| Indexes | (`starts_at`) |
| Life cycle | As in the diagram |
| Privacy class | P1 |
| Retention | With the drive |
| On erasure | DEL-OWNER |
| Audit | `campus.round.release` |

### CAM-E08 DriveParticipation

One student in one drive.

| Attribute | Type | Rule |
| --- | --- | --- |
| `drive_id`, `account_id`, `student_record_id` | fk, uuid → Account, ref(StudentRecord) | — |
| `application_id`? | ref(Application) | Required for employer_pipeline |
| `policy_version_id` | fk(PlacementPolicy) | Version at registration |
| `eligibility_result` | json | `answer` enum(eligible, by_exception), `rules`[], `record_version`, `checked_at` |
| `exception_by`?, `exception_reason`? | uuid, text(500) | Both or neither |
| `share_consent_at`, `shared_fields` | timestamptz, enum[] | What the student agreed to; renewed at each new registration |
| `status` | enum(registered, in_progress, offered, accepted, declined, not_selected, offer_lapsed, withdrawn, removed) | — |
| `rounds` | child: `round_id`, `slot_no`?, `slot_state` enum(none, offered, confirmed, waiting), `slot_changes` int, `attendance` enum(unknown, present, late, absent, excused), `result` enum(none, passed, not_passed), `recorded_by`?, `explanation`? text(2000), `explanation_files`? (5), `explain_until`?, `absence_decision` enum(pending, excused, penalty)?, `decided_by`?, `decided_at`?, `decision_reason`? text(500) | — |
| `offer_id`? | ref(Offer) | — |
| `closed_by_offer_id`? | ref(Offer) | Set when an accepted offer closed this registration; used to restore it |
| `removal_reason`? | text(500) | Required when removed |

| Aspect | Value |
| --- | --- |
| Unique | (`drive_id`, `account_id`) |
| Relationships | Many to 1 drive; 1 to many appeals |
| Indexes | (`drive_id`, `status`); (`account_id`, `updated_at`) |
| Life cycle | As in the diagram; for employer_pipeline driven by REC events |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-ANON |
| Audit | `campus.eligibility.override`, `campus.participation.remove`, `campus.attendance.record` |

### CAM-E09 CampusRelationship

An institution and an employer. `org_id` is the institution.

| Attribute | Type | Rule |
| --- | --- | --- |
| `employer_org_id`?, `employer_name` | ref(Organization), text(120) | ID empty for an employer not on the platform |
| `employer_contact`? | json, P2 | name, email, phone, role |
| `owner_account_id` | uuid → Account | At the institution |
| `status` | enum(prospect, invited, active, paused, ended, declined) | — |
| `visits` | child: `date`, `kind` enum(talk, drive, meeting, fair), `place`, `calendar_event_id`? | — |
| `agreements` | child: `title`, `file_id` ref(FileObject), `starts_on`, `ends_on`, `owner_account_id` | — |
| `institution_notes`?, `employer_notes`? | text(4000) each | Returned only to the side that wrote it |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `employer_org_id`); (`org_id`, lower(`employer_name`)) where no `employer_org_id` |
| Relationships | 1 to many drives |
| Indexes | (`employer_org_id`, `status`) |
| Life cycle | As in the diagram |
| Privacy class | P2 |
| Retention | 5 years after the end (config) |
| On erasure | Contact person DEL-ERASE; the rest DEL-OWNER |
| Audit | `campus.relationship.change` |

### CAM-E10 PlacementPolicy

One version of the rules for one season.

| Attribute | Type | Rule |
| --- | --- | --- |
| `season_code`, `version_no` | text(20), int | For example `2027-28` |
| `batch_ids` | ref(Batch)[] | At least 1 |
| `rules` | child: `order`, `rule_type` (seven types of CAM-F05), `settings` json, `sentence` text(300) | One rule per type |
| `categories`? | json[] | `code`, `name`, `rank` |
| `published_at`?, `published_by`? | timestamptz, uuid | — |
| `season_starts_on`, `season_ends_on` | date | — |
| `status` | enum(draft, published, superseded, closed) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `season_code`, `version_no`); one published per season |
| Relationships | 1 to many drives, outcomes, reports |
| Indexes | (`org_id`, `status`) |
| Life cycle | draft → published → superseded or closed. Published rows never change |
| Privacy class | P1, readable by the students of the batches |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | `campus.policy.publish`, `campus.policy.apply` |

### CAM-E11 PlacementIssue

A problem that a person on a placement reports.

| Attribute | Type | Rule |
| --- | --- | --- |
| `placement_id`, `reporter_account_id` | fk(Placement), uuid | — |
| `kind` | enum(stipend, hours, tasks, supervision, other, harassment, discrimination, safety) | The last three are sensitive |
| `is_sensitive` | bool | Derived from `kind`; the reporter can set it for any kind |
| `recipient` | enum(host, institution, trust) | Always trust when sensitive |
| `share_with_institution`, `share_with_host` | bool | Default false when sensitive |
| `text` | text(4000), P3 | 30 or more |
| `file_ids` | ref(FileObject)[] | At most 5 |
| `status` | enum(open, acknowledged, escalated, resolved, withdrawn) | — |
| `trust_report_id`? | ref(Report) | Sensitive issues |
| `replies` | child: `by`, `at`, `text` | Never contains staff identity |
| `answer_due_at` | timestamptz | 5 working days (config) |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Many to 1 placement |
| Indexes | (`status`, `answer_due_at`) |
| Life cycle | As in the diagram |
| Privacy class | P3. Sensitive rows need `campus.placement.read` with a recorded share, or a trust case |
| Retention | RT-TRS |
| On erasure | DEL-KEEP while a case is open, then DEL-ERASE |
| Audit | Every staff and institution read |

### CAM-E12 StudentAppeal

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `participation_id`?, `drive_id`? | uuid, fk, fk | — |
| `subject` | enum(eligibility, record_check, penalty, removal, policy_result, outcome) | — |
| `text`, `file_ids` | text(2000), ref(FileObject)[] | 30 or more; at most 5 files |
| `first_decider_id`? | uuid | Copied from the decision |
| `status` | enum(submitted, in_review, upheld, partly_upheld, not_upheld, withdrawn) | — |
| `decided_by`?, `reason`? | uuid, text(2000) | `decided_by` differs from `first_decider_id` |
| `effect`? | enum(admit, end_penalty, restore, correct_record) | Required when upheld or partly upheld |
| `due_at` | timestamptz | 5 working days (config) |

| Aspect | Value |
| --- | --- |
| Unique | One open appeal per student, subject and drive |
| Relationships | Many to 0..1 participation |
| Indexes | (`org_id`, `status`, `due_at`) |
| Life cycle | As in the diagram; an open penalty appeal suspends the penalty |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-ANON |
| Audit | `campus.appeal.decide` |

### CAM-E13 PlacementOutcome

One student in one season.

| Attribute | Type | Rule |
| --- | --- | --- |
| `student_record_id`, `account_id`?, `season_code` | ref(StudentRecord), uuid, text(20) | — |
| `choice` | enum(undecided, seeking, opted_out) | Changed only by the student |
| `opt_out_reason`? | enum(higher_study, own_venture, family_business, public_exam, not_now, other) | Required when opted_out |
| `choice_history` | child: `choice`, `reason`, `at` | — |
| `offers` | child: `source` enum(platform, student, institution), `offer_id`?, `employer_name`, `role`, `kind` enum(job, internship), `fixed_pay`? money, `accepted_on`?, `confirmation` enum(platform_offer, student_confirmed, institution_recorded, rejected_by_student), `stands` bool | One job offer with `stands` = true at most |
| `placed_basis` | enum(none, platform_offer, student_confirmed, institution_recorded) | Derived |
| `last_answer_at`? | timestamptz | For the "unknown" definition |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `season_code`, `student_record_id`) |
| Relationships | Many to 1 season |
| Indexes | (`org_id`, `season_code`, `choice`, `placed_basis`) |
| Life cycle | `choice` moves freely between the three values until the cut-off |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-ANON |
| Audit | `campus.outcome.record`, `campus.outcome.choose` |

### CAM-E14 PlacementReport

| Attribute | Type | Rule |
| --- | --- | --- |
| `season_code`, `version_no`, `cut_off` | text(20), int, date | Cut-off not in the future |
| `program_ids`, `left_out_program_ids` | ref(AcademicProgram)[] | — |
| `definition_version` | text(10) | The table in CAM-F08 |
| `figures` | json | Counts and rates as defined, with suppressed cells marked |
| `inputs_ref` | ref(FileObject), P3 | Frozen list of record IDs and values; access with `campus.report.export` |
| `commentary`? | text(1000) | — |
| `status` | enum(frozen, published, superseded) | — |
| `created_by`, `published_by`? | uuid | Different people |
| `correction_reason`? | text(500) | From version 2 |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `season_code`, `version_no`) |
| Relationships | Reads outcomes of one season |
| Indexes | (`org_id`, `status`) |
| Life cycle | frozen → published → superseded |
| Privacy class | P0 when published; `inputs_ref` P3 |
| Retention | Report 10 years (config); inputs RT-EDU |
| On erasure | Person's line in the inputs removed; counts stay |
| Audit | `campus.report.create`, `campus.report.publish` |

### CAM-E15 TraineeProgramme

| Attribute | Type | Rule |
| --- | --- | --- |
| `name`, `description` | text(120), richtext(4000) | — |
| `owner_account_id` | uuid → Account | — |
| `starts_on`, `length_months`, `places` | date, int, int | 6–36; 1–1000 |
| `posting_ids` | ref(JobPosting)[] | — |
| `rotation_pattern` | child: `seq`, `weeks`, `goal`, `unit_id`? | 1–8; at least 4 weeks each |
| `status` | enum(draft, open, running, closed, cancelled) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `name`, `starts_on`) |
| Relationships | 1 to many placements |
| Indexes | (`org_id`, `status`) |
| Life cycle | As in the diagram |
| Privacy class | P1 |
| Retention | 5 years after closing (config) |
| On erasure | DEL-OWNER |
| Audit | `campus.programme.change` |

### CAM-E16 ExplorerActivity

Editorial content for ages 13 to 17.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(work_page, activity) | — |
| `title`, `language` | text(80), lang | — |
| `interests`, `subjects` | text(40)[] | From a fixed list |
| `role_id`? | ref(RoleProfile) | — |
| `body` | richtext(12000) | No employer names |
| `minutes`? | int | 10–40 for activities |
| `status` | enum(draft, in_review, published, retired) | — |
| `author_id`, `approved_by`? | uuid | Different people |

| Aspect | Value |
| --- | --- |
| Unique | (`title`, `language`) where published |
| Relationships | 1 to many entries |
| Indexes | (`status`, `language`) |
| Life cycle | As in the diagram |
| Privacy class | P0 when published |
| Retention | Until 24 months after retiring |
| On erasure | Author DEL-ANON |
| Audit | `campus.explorer.publish` |

### CAM-E17 ExplorerEntry

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `activity_id` | uuid, fk(ExplorerActivity) | — |
| `status` | enum(saved, started, finished) | — |
| `reflection`? | text(2000), P3 | Only the student reads it |
| `assigned_by`?, `batch_id`? | uuid, ref(Batch) | Class activity |
| `finished_on`? | date | — |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `activity_id`) |
| Relationships | Many to 1 activity |
| Indexes | (`batch_id`, `activity_id`) |
| Life cycle | saved → started → finished |
| Privacy class | P3 (minor's data). Never copied to analytics or search |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | — |

## FRL: Freelance and services

```mermaid
erDiagram
  PROJECT_BRIEF ||--o{ PROPOSAL : receives
  PROPOSAL |o--o| CONTRACT : "becomes"
  SERVICE_LISTING ||--o{ CONTRACT : "is requested as"
  CONTRACT ||--|{ MILESTONE : has
  MILESTONE ||--o{ DELIVERABLE : receives
  CONTRACT ||--o{ CONTRACT_CHANGE : "is changed by"
  MILESTONE ||--o{ WORK_DISPUTE : "can lead to"
  CONTRACT ||--o{ WORK_REVIEW : "ends with"
  MILESTONE |o--o| HELD_FUND : "is paid from"
```

### FRL-E01 ServiceListing

| Attribute | Type | Rule |
| --- | --- | --- |
| `seller_account_id`, `seller_org_id`? | uuid, ref(Organization) | The organization for an agency |
| `title`, `summary` | text(80), richtext(4000) | Title at least 10, no price |
| `category_code`, `skill_ids` | text(40), ref(Skill)[] | 1–10 skills |
| `packages` | child: `seq` 1–3, `name`, `deliverables` text(200)[], `price` money, `price_from` bool, `days` 1–180, `change_rounds` 0–10, `version_no` | — |
| `project_ids`, `evidence_ids` | ref(Project)[], ref(Evidence)[] | Up to 12 each |
| `slug` | text(100) | — |
| `status` | enum(draft, published, paused, restricted, archived) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`seller_account_id`, `slug`) |
| Relationships | 1 to many contracts |
| Indexes | (`status`, `category_code`) |
| Life cycle | As in the feature diagram |
| Privacy class | P0 when published |
| Retention | RT-ACC; archived 24 months |
| On erasure | DEL-ERASE; package text in signed contracts stays |
| Audit | `freelance.service.publish` |

### FRL-E02 ProjectBrief

| Attribute | Type | Rule |
| --- | --- | --- |
| `client_account_id`, `client_org_id`? | uuid, ref(Organization) | — |
| `title`, `outcome`, `scope`, `out_of_scope`? | text(100), text(500), richtext(5000), text(2000) | Scope at least 100 |
| `acceptance_criteria` | text(300)[] | 1–10 |
| `skill_ids` | ref(Skill)[] | 1–10 |
| `budget_kind` | enum(fixed, range, not_given) | — |
| `budget_min`?, `budget_max`? | money | Range: max at most 2 × min |
| `starts_on`?, `needed_by`?, `closes_on` | date | Closes 2–60 days ahead |
| `client_provides`? | text(1000) | — |
| `visibility` | enum(public, invited) | — |
| `invited_account_ids` | child: `account_id`, `state` enum(sent, declined, proposed), `decline_reason`? text(500) | At most 25 |
| `places` | int | 1–10, default 1 |
| `questions` | child: `asked_by`, `text`, `answer`?, `at` | Shown to every reader |
| `proposal_count` | int | Derived; pause at 50 (config) |
| `status` | enum(draft, open, paused, awarded, closed, restricted) | — |
| `close_reason`? | enum(awarded, filled_elsewhere, cancelled, expired) | — |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | 1 to many proposals |
| Indexes | (`status`, `closes_on`); (`client_account_id`, `status`); (`client_org_id`, `status`) |
| Life cycle | As in the feature diagram |
| Privacy class | P0 public; P2 invited |
| Retention | 24 months after closing |
| On erasure | DEL-ANON; organization briefs DEL-OWNER |
| Audit | `freelance.brief.publish` |

### FRL-E03 Proposal

| Attribute | Type | Rule |
| --- | --- | --- |
| `brief_id`, `freelancer_account_id`, `agency_org_id`? | fk, uuid, ref | — |
| `version_no`, `approach` | int, richtext(5000) | At least 100 |
| `milestones` | child: `seq`, `title` text(120), `price` money, `due_on`, `criteria` text(300)[] | 1–20 |
| `total` | money | Equals the sum |
| `answers`? | json | To the client's questions |
| `project_ids`, `evidence_ids` | ref[] | Up to 6 each |
| `valid_until` | date | 7–60 days ahead |
| `opened_at`? | timestamptz | First time the client read it |
| `status` | enum(draft, submitted, shortlisted, selected, not_selected, withdrawn, expired) | — |
| `result_reason`? | enum(price, dates, approach, experience, brief_closed, other) | Required for not_selected |

| Aspect | Value |
| --- | --- |
| Unique | (`brief_id`, `freelancer_account_id`) where not withdrawn or expired |
| Relationships | Many to 1 brief; 0..1 contract |
| Indexes | (`brief_id`, `status`); (`freelancer_account_id`, `status`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 (price) |
| Retention | 24 months after the brief closes |
| On erasure | DEL-ERASE, unless part of a contract |
| Audit | `freelance.proposal.decide` |

### FRL-E04 Contract

| Attribute | Type | Rule |
| --- | --- | --- |
| `client_account_id`, `client_org_id`?, `freelancer_account_id`, `agency_org_id`? | uuid, ref, uuid, ref | Client and freelancer are different people |
| `proposal_id`?, `service_id`?, `package_version`? | fk, fk, int | One source |
| `status` | enum(draft, proposed, active, paused, completed, ended_early, cancelled) | — |
| `versions` | child: `version_no`, `scope` richtext(10000), `terms` json, `signatures` [{`party`, `account_id`, `at`}] | Frozen after both signatures |
| `terms` (in version) | json | `acceptance_days` 7–21 default 14, `change_rounds` 0–10 default 2, `rights` enum(pass_on_release, licence, open_licence, own_text), `earlier_material` text, `portfolio_use` enum(after_completion, after_date, no), `confidentiality` enum(none, mutual, own_text), `confidential_years`? 1–5, `own_text`? text(10000), `client_inputs` [{`what`, `by`}] |
| `active_version_no` | int | 0 before signing |
| `fee_basis_points`, `fee_paid_by` | int, enum(client) | 1000 (config), fixed at activation |
| `currency` | char(3) | One per contract |
| `members` | child: `account_id`, `role` text(80), `shares` [{`milestone_id`, `percent` decimal(5,2)}], `agreed_at`? | Teams; shares per milestone sum to 100.00 |
| `client_disclosure`? | enum(named, anonymous, none) | Required for completed |
| `skills_confirmed` | ref(Skill)[] | By the client, at most 10 |
| `end_reason`? | text(1000) | ended_early |
| `conversation_id` | ref(Conversation) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`proposal_id`) where not cancelled |
| Relationships | 1 to many milestones, changes, reviews |
| Indexes | (`client_account_id`, `status`); (`client_org_id`, `status`); (`freelancer_account_id`, `status`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP; closed to all but the other party and finance |
| Audit | `freelance.contract.accept`, `freelance.contract.end`, `freelance.disclosure.change` |

### FRL-E05 Milestone

| Attribute | Type | Rule |
| --- | --- | --- |
| `contract_id`, `seq`, `title` | fk, int, text(120) | — |
| `price` | money | Above 0 |
| `due_on`, `days_moved` | date, int | Moved by late client input |
| `criteria` | child: `no`, `text` text(300) | 1–10 |
| `status` | enum(planned, awaiting_funds, funded, submitted, changes_requested, accepted, released, disputed, settled, cancelled) | — |
| `held_fund_id`? | ref(HeldFund) | Set by PAY-V05 |
| `submitted_at`?, `accept_by`? | timestamptz | `accept_by` = submitted + `acceptance_days`; extended once by 3 days |
| `reminders` | child: `kind` enum(delivery, half, h48, h24), `delivered` bool, `at` | — |
| `rounds_used` | int | — |
| `accepted_by`?, `accepted_at`? | enum(client, automatic, dispute_decision), timestamptz | — |
| `settlement`? | json | `to_freelancer_minor`, `to_client_minor`, `source` enum(agreement, decision, bank); parts sum to the price |

| Aspect | Value |
| --- | --- |
| Unique | (`contract_id`, `seq`) |
| Relationships | 1 to many deliverables; 0..many disputes over time, one open |
| Indexes | (`status`, `accept_by`) for the timer; (`status`, `due_on`) |
| Life cycle | As in the feature diagram. Acceptance, automatic acceptance and dispute take a row lock; the first wins |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | `freelance.milestone.accept`, `freelance.milestone.settle` |

### FRL-E06 Deliverable

| Attribute | Type | Rule |
| --- | --- | --- |
| `milestone_id`, `round_no` | fk(Milestone), int | — |
| `note` | text(3000) | — |
| `criteria_notes` | json | Criterion number → text(500) |
| `file_ids`, `links` | ref(FileObject)[], text(2048)[] | 1–20 together |
| `status` | enum(submitted, changes_requested, accepted, replaced) | — |
| `unmet_criteria`, `change_note`? | int[], text(3000) | Required for changes_requested |
| `effective_at`? | timestamptz | When every file passed the scan |

| Aspect | Value |
| --- | --- |
| Unique | (`milestone_id`, `round_no`) |
| Relationships | Many to 1 milestone |
| Indexes | (`milestone_id`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 |
| Retention | Files 12 months after the contract ends (config); rows RT-FIN |
| On erasure | DEL-KEEP for the period above |
| Audit | `freelance.milestone.submit` |

### FRL-E07 ContractChange

| Attribute | Type | Rule |
| --- | --- | --- |
| `contract_id`, `proposed_by` | fk(Contract), uuid | — |
| `kind` | enum(scope, price, date, add_milestone, remove_milestone, partial_release, pause, end_early) | — |
| `milestone_id`? | fk(Milestone) | — |
| `changes` | json | Old and new value per field; for partial_release and end_early the two amounts |
| `reason` | text(1000) | — |
| `status` | enum(proposed, accepted, declined, withdrawn, expired) | — |
| `answer_by` | timestamptz | 7 days (config); 14 days for end_early. With no money held and no delivery waiting, `expired` then lets the requester end the contract alone (FRL-B16) |

| Aspect | Value |
| --- | --- |
| Unique | One open change per milestone and kind |
| Relationships | Many to 1 contract |
| Indexes | (`status`, `answer_by`) |
| Life cycle | proposed → accepted, declined, withdrawn or expired |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | `freelance.contract.change` |

### FRL-E08 WorkDispute

| Attribute | Type | Rule |
| --- | --- | --- |
| `milestone_id`, `opened_by` | fk(Milestone), uuid | — |
| `reason` | enum(not_as_agreed, late, not_delivered, scope, no_input_from_client, end_amount, other) | — |
| `status` | enum(open, negotiation, staff_review, decided, review_requested, agreed, final, withdrawn) | — |
| `statements` | child: `party`, `text` text(5000), `file_ids` (20 at most), `at`, `hidden_from_other` bool | — |
| `offers` | child: `by`, `to_freelancer_minor`, `to_client_minor`, `at`, `answer` enum(open, accepted, declined) | Sum to the held milestone price |
| `answer_due_at`, `talks_due_at`, `decision_due_at`, `review_due_at` | timestamptz | FRL-B17 |
| `decision`? | json | `to_freelancer_minor`, `to_client_minor`, `reasons` per criterion |
| `decided_by`?, `approved_by`?, `reviewed_by`? | uuid | All different |
| `trust_case_id`? | ref(ModerationCase) | When conduct is part of it |

| Aspect | Value |
| --- | --- |
| Unique | (`milestone_id`) where not agreed, final or withdrawn |
| Relationships | Many to 1 milestone |
| Indexes | (`status`, `decision_due_at`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | `freelance.dispute.open`, `.decide`, `.approve`, `.review`; every staff read |

### FRL-E09 WorkReview

| Attribute | Type | Rule |
| --- | --- | --- |
| `contract_id`, `side`, `author_account_id` | fk(Contract), enum(client, freelancer), uuid | — |
| `ratings` | json | 1–5. Client: result, communication, dates. Freelancer: clarity, communication, answers_in_time |
| `text`? | text(1500) | At least 30 when given |
| `private_note`? | text(1000), P3 | For the platform only |
| `status` | enum(draft, submitted, published, withheld) | — |
| `publish_at` | timestamptz | End + 14 days (config) |
| `reply`? | text(1000) | Once, by the other side |

| Aspect | Value |
| --- | --- |
| Unique | (`contract_id`, `side`) |
| Relationships | Many to 1 contract |
| Indexes | (`status`, `publish_at`) |
| Life cycle | draft → submitted → published; published ↔ withheld |
| Privacy class | P3 before, P0 after publication |
| Retention | While the reviewed party's account exists |
| On erasure | Author DEL-ANON; subject erased: DEL-ERASE |
| Audit | `freelance.review.publish` |

## VEN: Ventures

```mermaid
erDiagram
  VENTURE ||--|{ VENTURE_MEMBER : has
  VENTURE ||--o{ ASSUMPTION : tests
  VENTURE ||--o{ PROGRAMME_APPLICATION : sends
  VENTURE ||--o{ VENTURE_SHOWCASE : shares
  INCUBATOR_PROGRAMME ||--o{ PROGRAMME_APPLICATION : receives
  FOUNDER_PREFERENCE ||--o{ FOUNDER_INTEREST : "sends and gets"
```

### VEN-E01 Venture

| Attribute | Type | Rule |
| --- | --- | --- |
| `name`, `problem`, `people_affected`, `first_idea`? | text(80), text(2000), text(1000), text(2000) | — |
| `stage` | enum(idea, problem_tested, prototype, first_users, operating) | Stated by the founders |
| `status` | enum(active, paused, closed) | — |
| `project_id` | ref(Project) | Private PRJ project that holds milestones |
| `linked_org_id`? | ref(Organization) | Needed to recruit |
| `agreement_topics` | child: `topic` enum(roles, time, money, rights, shares, leaving, other_jobs, confidentiality, disagreement), `marks` [{`account_id`, `state` enum(not_discussed, discussed, written_elsewhere)}], `link`? | Nine rows, made at creation |
| `closing_note`? | text(2000) | — |
| `closed_at`?, `closed_owner_id`? | timestamptz, uuid → Account | Set at closing, cleared at reopening; start the 90 days (config) of VEN-F01.R9 |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | 1 to many members, assumptions, applications, showcases |
| Indexes | (`status`) |
| Life cycle | active ↔ paused; either → closed; closed → active within 90 days |
| Privacy class | P2; never in search |
| Retention | 90 days after the last member left (config), otherwise RT-ACC of its members |
| On erasure | Stays for the other members; the person DEL-ANON |
| Audit | `ventures.venture.close`, `ventures.venture.reopen`, `ventures.owner.change` |

### VEN-E02 VentureMember

| Attribute | Type | Rule |
| --- | --- | --- |
| `venture_id`, `account_id` | fk(Venture), uuid | 18 or older |
| `role` | enum(owner, member, adviser) | One owner |
| `title` | text(80) | — |
| `is_founder`, `show_on_profile` | bool | Second default false; chosen by the member |
| `status` | enum(invited, active, declined, left, removed) | — |
| `joined_at`?, `ended_at`? | timestamptz | — |

| Aspect | Value |
| --- | --- |
| Unique | (`venture_id`, `account_id`) where invited or active; one active owner per venture |
| Relationships | Many to 1 venture |
| Indexes | (`account_id`, `status`) |
| Life cycle | invited → active or declined; active → left or removed |
| Privacy class | P2 |
| Retention | With the venture |
| On erasure | DEL-ANON |
| Audit | `ventures.member.change` |

### VEN-E03 Assumption

| Attribute | Type | Rule |
| --- | --- | --- |
| `venture_id`, `claim` | fk(Venture), text(300) | 20 or more |
| `kind` | enum(problem, customer, solution, price, channel, other) | — |
| `risk`, `uncertainty` | int | 1–5 each |
| `status` | enum(untested, testing, supported, contradicted, unclear, dropped) | — |
| `tests` | child: `method` text(1000), `measure` text(200), `limit` text(200), `started_at`, `ended_at`?, `result`? text(3000), `outcome`? enum(supported, contradicted, unclear), `decision`? enum(keep, change, drop), `by` | Method, measure and limit fixed once started |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Many to 1 venture; at most 200 |
| Indexes | (`venture_id`, `status`) |
| Life cycle | As in the feature diagram |
| Privacy class | P2 |
| Retention | With the venture |
| On erasure | Author DEL-ANON |
| Audit | — |

### VEN-E04 FounderPreference

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | uuid | — |
| `status` | enum(off, on, hidden) | Default off |
| `brings_skill_ids`, `seeks_skill_ids` | ref(Skill)[] | 1–5 each |
| `intent` | enum(have_idea, join_idea, open) | — |
| `hours_per_week`, `can_start` | int, enum(now, in_3_months, in_6_months, not_sure) | 2–60 |
| `regions`, `languages`, `remote_ok` | text(60)[], lang[], bool | — |
| `interests`, `about`? | text(40)[], text(500) | `about` is checked for names and contacts |
| `hidden_org_ids`, `hidden_account_ids` | ref[] , P3 | Current employer is offered as a preset |
| `last_seen_at` | timestamptz | Hidden after 90 days (config) |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`) |
| Relationships | 1 to many interests |
| Indexes | Search copy in PLT with status `on` only |
| Life cycle | off ↔ on; on ↔ hidden |
| Privacy class | P3 |
| Retention | RT-ACC; removed 12 months after switching off |
| On erasure | DEL-ERASE |
| Audit | — |

### VEN-E05 IncubatorProgramme

| Attribute | Type | Rule |
| --- | --- | --- |
| `title`, `description`, `for_whom` | text(100), richtext(6000), text(1000) | — |
| `fee`? | money | Empty is shown as "None" |
| `equity_request`, `duties` | text(300), text(2000) | "None" is written out |
| `criteria` | child: `no`, `text` text(200), `weight` 1–5 | 3–10; locked when open |
| `questions` | json[] | At most 15 |
| `places`, `opens_on`, `closes_on`, `results_by`, `starts_on`, `ends_on` | int, dates | 1–200; closes at least 14 days after opening |
| `mentor_hours` | int | Per venture |
| `event_ids`, `mentorship_programme_id`? | ref(Event)[], ref(MentorshipProgramme) | — |
| `status` | enum(draft, open, selecting, running, completed, cancelled) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `title`, `starts_on`) |
| Relationships | 1 to many applications |
| Indexes | (`status`, `closes_on`) |
| Life cycle | As in the feature diagram |
| Privacy class | P0 when open |
| Retention | 5 years after the end (config) |
| On erasure | DEL-OWNER |
| Audit | `ventures.programme.open` |

### VEN-E06 ProgrammeApplication

| Attribute | Type | Rule |
| --- | --- | --- |
| `programme_id`, `venture_id`, `submitted_by`? | fk, fk, uuid | — |
| `answers` | json | To the questions |
| `summary` | json | Blocks the venture chose, copied at submission |
| `scores` | child: `reviewer_id`, `by_criterion` 1–5, `note` text(1000), `submitted_at`? | Two reviewers or more |
| `status` | enum(draft, submitted, in_review, accepted, waitlisted, declined, confirmed, withdrawn) | — |
| `decided_by`?, `reason`? | uuid, text(1000) | Required for a decision |
| `wait_position`? | int | — |

| Aspect | Value |
| --- | --- |
| Unique | (`programme_id`, `venture_id`) |
| Relationships | Many to 1 programme and venture |
| Indexes | (`programme_id`, `status`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 |
| Retention | 24 months after the programme ends; summary removed at withdrawal |
| On erasure | DEL-ANON |
| Audit | `ventures.application.decide` |

### VEN-E07 FounderInterest

One-sided interest that becomes contact only when it is mutual.

| Attribute | Type | Rule |
| --- | --- | --- |
| `from_account_id`, `to_account_id` | uuid | Different |
| `note`? | text(300) | — |
| `status` | enum(sent, mutual, declined, lapsed, withdrawn, ended) | The sender sees "Sent" for declined until it would lapse |
| `lapses_at` | timestamptz | 21 days (config) |
| `ask_again_at`? | timestamptz | 90 days (config) |
| `conversation_id`? | ref(Conversation) | When mutual |

| Aspect | Value |
| --- | --- |
| Unique | Unordered pair where sent or mutual |
| Relationships | Between two preferences |
| Indexes | (`to_account_id`, `status`); (`status`, `lapses_at`) |
| Life cycle | As in the feature diagram |
| Privacy class | P3 |
| Retention | 12 months after it ends |
| On erasure | DEL-ERASE |
| Audit | — |

### VEN-E08 VentureShowcase

| Attribute | Type | Rule |
| --- | --- | --- |
| `venture_id`, `title` | fk(Venture), text(80) | — |
| `blocks` | json[] | `kind` enum(problem, solution, tests, milestones, team, help_wanted, text, media); 1–12 |
| `audience` | enum(named, link, public) | — |
| `reader_account_ids`? | uuid[] | Named; at most 200 |
| `link_token_hash`?, `link_expires_at`? | text(64) P4, timestamptz | 1–180 days, default 30 |
| `named_members` | child: `account_id`, `agreed_at` | Only those who agreed are shown |
| `updates` | child: `text` text(2000), `at` | — |
| `followers` | child: `account_id`, `at` | — |
| `opens` | child: `account_id`?, `day` | Identity for named readers only |
| `status` | enum(draft, published, unpublished) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`link_token_hash`) |
| Relationships | Many to 1 venture |
| Indexes | (`venture_id`, `status`) |
| Life cycle | draft → published ↔ unpublished |
| Privacy class | By audience: P0 public, otherwise P2 |
| Retention | With the venture; opens 12 months |
| On erasure | Person's name and opens removed |
| Audit | `ventures.showcase.publish` |
