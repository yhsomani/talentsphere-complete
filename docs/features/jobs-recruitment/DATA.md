# Data: jobs and recruitment

Entities of JOB and REC. Conventions, inherited attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour is in the [feature part](SPEC.md); state diagrams stand there and the lists here use the same names.

## JOB: Job marketplace

```mermaid
erDiagram
  JOB_POSTING ||--|{ JOB_POSTING_VERSION : "is described by"
  JOB_POSTING ||--o{ APPLICATION : receives
  JOB_POSTING_VERSION ||--o{ APPLICATION : "is answered by"
  APPLICATION ||--o| APPLICATION_SNAPSHOT : freezes
  APPLICATION |o--o| REFERRAL : "may use"
  JOB_POSTING ||--o{ SAVED_JOB : "is kept as"
  JOB_POSTING ||--o{ PROMOTION_CAMPAIGN : "is promoted by"
  JOB_POSTING ||--o{ EXTERNAL_POSTING : "is mirrored as"
  JOB_POSTING ||--o{ REFERRAL : "is target of"
  JOB_ALERT }o--o{ JOB_POSTING : matches
  EMPLOYER_REVIEW }o--|| ORGANIZATION : "is about"
  PAY_REPORT }o--o| ORGANIZATION : names
```

### JOB-E01 JobPosting

One opening offered to people, with its state. The content is in its versions.

| Attribute | Type | Rule |
| --- | --- | --- |
| `requisition_id` | ref(Requisition) | One posting per requisition that is not closed or removed |
| `current_version_id`? | fk(JobPostingVersion) | Published version; empty before the first |
| `draft_version_id`? | fk(JobPostingVersion) | Version being written |
| `status` | enum(draft, in_review, needs_changes, scheduled, open, paused, closed, removed) | Default draft |
| `pause_reason`? | enum(employer, not_confirmed, org_restricted, appeal_reversal) | Required when paused |
| `close_reason`? | enum(filled, cancelled, expired, other) | Required when closed |
| `audience` | enum(public, internal, campus) | Default public. Internal and campus posts are never in public search |
| `client_org_id`? | ref(Organization) | Agency posts |
| `client_name_policy`? | enum(shown, after_shortlisting) | Required for agency posts |
| `slug` | text(120) | From the title; for the address only |
| `publish_at`? | timestamptz | For scheduled posts |
| `first_published_at`?, `closes_on`, `closed_at`? | timestamptz, date, timestamptz | `closes_on` limits: JOB-B11 |
| `confirmed_open_at`? | timestamptz | JOB-B12 |
| `source` | enum(native, import, campus_drive, internal_mobility) | Default native |
| `drive_id`? | ref(PlacementDrive) | Campus posts |
| `application_count` | int | Derived; decides the lock of JOB-B09 |
| `check_result`? | json | Findings of the last check: kind, field, quote, rule |

| Aspect | Value |
| --- | --- |
| Unique | (`requisition_id`) where status not in closed, removed |
| Relationships | 1 to many versions, applications, campaigns, external postings |
| Indexes | (`org_id`, `status`, `updated_at`); (`status`, `closes_on`); (`status`, `confirmed_open_at`) |
| Life cycle | See the JobPosting diagram. A closed post never reopens |
| Privacy class | P0 when published; drafts and `check_result` P1 |
| Retention | 24 months after closing, then the text is removed and counts stay |
| On erasure | DEL-OWNER; the author's name DEL-ANON |
| Audit | `jobs.posting.create`, `.publish`, `.pause`, `.close`, `.review` |

### JOB-E02 JobPostingVersion

The exact text of a post at one time. Not changed after publishing.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id` | fk(JobPosting) | — |
| `version_no` | int | From 1, no gaps |
| `state` | enum(draft, published, discarded) | One draft at most per posting |
| `title` | text(120) | 5 to 120 |
| `role_id` | ref(RoleProfile) | Taxonomy release stored beside it |
| `description`, `responsibilities` | richtext(8000), richtext(4000) | Description at least 200 |
| `employment_type` | enum(permanent, fixed_term, part_time, contract, temporary, internship, apprenticeship) | Internship and apprenticeship need CAM terms |
| `duration_months`? | int | Required for fixed_term and temporary, 1 to 60 |
| `work_mode` | enum(on_site, hybrid, remote) | — |
| `locations` | json[] | `country`, `region`?, `city`?, `lat`, `lon`; 1 to 20 unless remote |
| `remote_countries`? | country[] | Required for remote |
| `hours_per_week`?, `shift` | decimal(4,1), enum(day, night, rotating, flexible, weekend) | Hours 1 to 60 |
| `pay_min`?, `pay_max`? | money | Both or neither; JOB-B03 |
| `pay_period`? | enum(hour, day, month, year) | Required with pay |
| `variable_pay`? | text(500) | Never counted in the range |
| `benefits` | text(100)[] | At most 20 |
| `required_skills`, `preferred_skills` | json[] | `skill_id`, `level`, `reason`?; 1 to 10 and 0 to 10 |
| `experience_min_years`, `experience_max_years`? | decimal(3,1) | 0 to 40; default minimum 0 |
| `education_level`?, `education_reason`? | enum(school, diploma, bachelor, master, doctorate), text(300) | The reason is required with a level |
| `languages` | json[] | `lang`, `level` |
| `right_to_work_text`? | text(300) | — |
| `openings` | int | 1 to 500; default 1 |
| `start_by`? | date | — |
| `selection_steps` | json[] | `type`, `label` text(80), `about`? text(200); 1 to 8 |
| `reply_within_days` | int | 3 to 30; default 14 |
| `reapply_wait_days` | int | 0 to 180; default 0 |
| `resume_file_required` | bool | Default false |
| `screening_questions` | json[] | `id`, `text` text(300), `type` enum(yes_no, single, multiple, number, date, short_text), `options`, `required`, `knock_out`, `needed_answer`, `reason`; at most 10, 3 knock-out |
| `adjustment_contact_id` | ref(Account) | Default: first recruiter |
| `overseas_reference`? | json | `kind` enum(agent_registration, employer_permit), `number`, `file_id`, `checked_at`, `checked_by` |
| `legal_exception`? | json | `basis` text(500), `decided_by`, `decided_at` |
| `change_summary`? | json | Changed fields and whether applicants were told |
| `lang` | lang | Language of the text |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`, `version_no`) |
| Relationships | Belongs to a posting; applications refer to it |
| Indexes | (`posting_id`, `version_no`); (`role_id`) |
| Life cycle | `draft` → `published` or `discarded` |
| Privacy class | P0 when published; `needed_answer`, `overseas_reference.file_id` P1 |
| Retention | As the posting; a version used by a kept application stays with it |
| On erasure | DEL-OWNER |
| Audit | `jobs.posting.update` with changed field names |

### JOB-E03 SavedJob

A job a person keeps.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | — |
| `posting_id` | fk(JobPosting) | — |
| `kind` | enum(saved, hidden_job, hidden_employer) | Default saved. For hidden_employer `hidden_org_id` is set and `posting_id` holds the post it was hidden from; one entry for each employer |
| `hidden_org_id`? | ref(Organization) | — |
| `note`? | text(500) | Private |
| `reminder_sent_at`? | timestamptz | JOB-F04.R4 |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `kind`, `posting_id`) for saved and hidden_job; (`account_id`, `hidden_org_id`) for hidden_employer |
| Relationships | Account, posting |
| Indexes | (`account_id`, `kind`, `created_at`) |
| Life cycle | Created, deleted |
| Privacy class | P2 |
| Retention | RT-ACC; a saved or hidden_job entry is removed 12 months after the post closes; a hidden_employer entry stays until the person removes it |
| On erasure | DEL-ERASE |
| Audit | None |

### JOB-E04 JobAlert

A stored search that sends new matches.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | — |
| `name` | text(80) | Default from the filters |
| `criteria` | json | The filters of JOB-F02 |
| `pace` | enum(as_they_appear, daily, weekly) | Default daily |
| `channels` | enum(in_app, email, push)[] | Default in_app |
| `status` | enum(active, paused_by_person, paused_unused) | Default active |
| `goal_id`? | ref(CareerGoal) | When it came from a goal |
| `last_run_at`?, `last_opened_at`? | timestamptz | — |
| `sent_posting_ids` | child list | Post and time; kept 180 days to prevent repeats |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, hash of `criteria`) |
| Relationships | Account |
| Indexes | (`status`, `pace`, `last_run_at`); (`account_id`) |
| Life cycle | `active` ↔ `paused_by_person`; `active` → `paused_unused` → `active` |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### JOB-E05 Application

A person's application to one posting, and the status shown to that person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id` | fk(JobPosting) | — |
| `posting_version_id` | fk(JobPostingVersion) | Set at submission |
| `account_id` | ref(Account) | Age 18 or over |
| `status` | enum(draft, submitted, withdrawn, concluded) | Default draft |
| `candidate_status`? | enum(received, in_review, assessment, interview, decision_pending, on_hold, offer, hired, not_selected, offer_closed, withdrawn, closed) | Written only from REC events and withdrawal |
| `candidate_status_at`? | timestamptz | Time of the source event; older events are ignored |
| `conclusion`? | enum(hired, not_selected, offer_closed, no_decision) | Required when concluded |
| `attempt_no` | int | 1 for the first application to this post |
| `previous_application_id`? | fk(Application) | — |
| `source` | enum(search, alert, recommendation, referral, campus, agency, internal, external) | — |
| `referral_id`? | fk(Referral) | — |
| `submission_id`? | ref(CandidateSubmission) | Agency or added by hand |
| `draft` | json | Selections and answers while drafting; emptied at submission |
| `submitted_at`?, `reply_due_on`?, `concluded_at`? | timestamptz, date, timestamptz | `reply_due_on` = submission date plus `reply_within_days` |
| `withdraw_reason`? | enum(other_job, pay, place, process_too_long, changed_mind, not_said) | — |
| `reminder_sent_at`? | timestamptz | Candidate's reminder |
| `deletion_requested_at`? | timestamptz | JOB-F06.R7 |
| `paused_by_candidate_at`? | timestamptz | Set while an account deletion waits; the status itself does not change (JOB-F06.R8). Open dates move by the paused days (JOB-F06.R12) |
| `paused_by_restriction_at`? | timestamptz | Set while the organization is restricted; open dates move by the paused days, counted once if both pauses overlap (JOB-F06.R9) |
| `reopened_by`? | enum(platform, institution) | Campus reopening (CAM-F05.R12) |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`, `account_id`) where status in draft, submitted; (`posting_id`, `account_id`, `attempt_no`) |
| Relationships | 1 to 0..1 snapshot; 1 to 0..1 REC-E04 |
| Indexes | (`account_id`, `status`, `updated_at`); (`org_id`, `posting_id`, `submitted_at`); (`status`, `reply_due_on`) |
| Life cycle | See the Application diagram |
| Privacy class | P3 |
| Retention | Draft 30 days; employer's side RT-HIRE; candidate's own view RT-ACC |
| On erasure | DEL-ANON for the row, which keeps job, dates and conclusion; `draft` DEL-ERASE |
| Audit | `jobs.application.submit`, `jobs.application.withdraw` |

### JOB-E06 ApplicationSnapshot

What the candidate sent. Not changed, except for revocation marks, one replacement of the résumé file by the applicant before anyone in the employer organization has opened the application (JOB-F05.R12), and the replacement of a file by "Removed for privacy" after an upheld privacy report (PLT-F06).

| Attribute | Type | Rule |
| --- | --- | --- |
| `application_id` | fk(Application) | — |
| `display_name` | text(200) | As chosen |
| `contact` | json | `email`?, `phone`?; at least one |
| `profile_sections` | json | Chosen sections as text with source IDs |
| `resume_version_id`?, `resume_file_id`?, `resume_sha256`? | ref(ResumeVersion), ref(FileObject), char(64) | A frozen file copy. `privacy_removed_at`? on a removed file |
| `replaced_resume`? | json | The first version: `resume_version_id`, `resume_file_id`, `resume_sha256`, `replaced_at`. Never shown to the employer; kept and erased as the snapshot. Set once, under the same lock as the first opening (REC-E04 `first_opened_at`) and any export |
| `evidence` | json[] | `evidence_id`, `skill_id`, `level` E0 to E4, `status`, `observed_on`, `source_name`, `revoked_at`?; at most 10 |
| `answers` | json[] | `question_id`, `question_text`, `answer`, `provided` bool |
| `cover_note`? | text(3000) | — |
| `work_links` | text(2048)[] | At most 5, `https` |
| `referral_statement`? | json | Copy of the statement the candidate approved |
| `notice_version`, `consent_id` | text(40), ref(ConsentRecord) | — |
| `taken_at` | timestamptz | — |

| Aspect | Value |
| --- | --- |
| Unique | (`application_id`) |
| Relationships | Belongs to one application |
| Indexes | (`application_id`); child index on `evidence.evidence_id` for revocation |
| Life cycle | `complete` → `closed_to_employer` (withdrawal) → `removed` |
| Privacy class | P3 |
| Retention | RT-HIRE for the employer; the candidate's copy RT-ACC |
| On erasure | DEL-ERASE, with the file |
| Audit | Each opening by the employer: `jobs.application.read` |

### JOB-E07 EmployerReview

A person's review of work or an interview process.

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_org_id` | ref(Organization) | — |
| `author_id` | ref(Account) | P3. Never returned to the subject organization |
| `type` | enum(work, interview) | — |
| `status` | enum(draft, in_review, changes_requested, published, suspended, refused, removed, withdrawn) | Default draft |
| `eligibility` | json | `kind` enum(employment, interview), `year`, `checked_at` |
| `ratings` | json | Work: pay, management, learning, balance, fairness. Interview: clarity, respect, relevance, speed. Each 1 to 5 or not given |
| `good_text`, `improve_text` | text(3000) | Each at least 50 |
| `role_family`, `city_group`, `year` | text(80), text(80), int | The only context shown |
| `publish_after`? | date | Weekly batch or the author's delay of at most 90 days |
| `reply`? | json | `text` text(2000), `author_id`, `status` enum(in_review, published, refused), `refused_rule`?, `published_at` |
| `pending_edit`? | json | `ratings`, `good_text`, `improve_text`, `state` enum(in_review, changes_requested), `submitted_at`. Replaces the published text on approval; the published version stays visible until then |

| Aspect | Value |
| --- | --- |
| Unique | (`author_id`, `subject_org_id`, `type`) for each 12 months, checked at submission |
| Relationships | Organization, TRS cases |
| Indexes | (`subject_org_id`, `status`, `type`, `published_at`) |
| Life cycle | See the EmployerReview diagram |
| Privacy class | P0 for published text; author and eligibility P3 |
| Retention | Shown for 5 years, then removed |
| On erasure | Text DEL-ANON; author link DEL-ERASE |
| Audit | `jobs.employer_review.respond`, moderation actions in TRS |

### JOB-E08 PayReport

One pay data point given by a person or taken from an accepted offer with consent.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | — |
| `source` | enum(person, accepted_offer) | — |
| `employment_confirmed` | bool | The author has confirmed employment with the employer (JOB-B25) |
| `offer_id`? | ref(Offer) | With the separate consent only |
| `employer_org_id`?, `employer_name`? | ref(Organization), text(160) | One of them |
| `role_id`, `city`, `country` | ref(RoleProfile), text(80), country | — |
| `experience_band` | enum(y0_1, y2_4, y5_9, y10_plus) | — |
| `base_pay` | money | — |
| `variable_pay_yearly`? | money | Same currency |
| `period` | enum(hour, day, month, year) | — |
| `pay_year` | int | Not in the future; at most 3 years back |
| `status` | enum(accepted, excluded, withdrawn) | Default accepted |
| `exclusion_reason`? | enum(outlier, duplicate, abuse) | Shown to the author |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, employer, `role_id`, `pay_year`) |
| Relationships | Feeds the weekly aggregate held in the analytics store |
| Indexes | (`role_id`, `country`, `city`, `experience_band`, `status`) |
| Life cycle | `accepted` ↔ `excluded`; either → `withdrawn` |
| Privacy class | P3 |
| Retention | 3 years, then removed |
| On erasure | DEL-ERASE; the next weekly run leaves it out |
| Audit | None |

### JOB-E09 Referral

A member's named statement about a candidate for one posting.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id` | fk(JobPosting) | — |
| `candidate_id`, `referrer_id` | ref(Account) | Different people; the referrer is an active member |
| `initiated_by` | enum(candidate, referrer) | — |
| `status` | enum(requested, given, declined, used, expired, withdrawn, suspended) | — |
| `request_text`? | text(500) | — |
| `relationship`? | enum(same_team, same_company, manager, report, client, study, other) | Required when given |
| `known_from`?, `known_to`? | date | Month precision |
| `statement`? | text(1000) | At least 50 when given |
| `tie_declared`? | enum(none, family, financial, other) | Required when given |
| `share_outcome` | bool | Candidate's choice; default false |
| `expires_at` | timestamptz | 14 days for a request, 30 days when given |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`, `candidate_id`, `referrer_id`) where status in requested, given, used |
| Relationships | Posting; at most one application |
| Indexes | (`referrer_id`, `status`); (`candidate_id`, `status`); (`status`, `expires_at`) |
| Life cycle | See the Referral diagram |
| Privacy class | P3 |
| Retention | As the application; unused 90 days |
| On erasure | Candidate: DEL-ERASE. Referrer: DEL-ANON |
| Audit | `jobs.referral.create` |

### JOB-E10 PromotionCampaign

Paid, labelled visibility for one posting.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id` | fk(JobPosting) | — |
| `package_product_id`, `order_id`? | ref(Product), ref(Order) | — |
| `status` | enum(draft, awaiting_payment, scheduled, active, paused, completed, stopped, cancelled) | — |
| `days_bought`, `days_used` | int | 1 to 60; used never above bought |
| `starts_on`, `ended_at`? | date, timestamptz | — |
| `audience` | json | `role_ids`, `skill_ids`, `places` only |
| `impressions`, `opens`, `applications` | int | Counts, groups under 10 hidden on output |
| `stop_reason`? | enum(employer, post_closed, trust_action, refunded, cancelled_before_start) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`posting_id`) where status in awaiting_payment, scheduled, active, paused; (`order_id`) |
| Relationships | Posting, PAY order |
| Indexes | (`status`, `starts_on`) |
| Life cycle | See the PromotionCampaign diagram |
| Privacy class | P1 |
| Retention | RT-FIN for the order reference; counts 24 months |
| On erasure | DEL-OWNER |
| Audit | `jobs.promotion.manage` |

### JOB-E11 ExternalPosting

One posting in one outside channel or feed.

| Attribute | Type | Rule |
| --- | --- | --- |
| `posting_id`? | fk(JobPosting) | Empty while an import waits for matching |
| `direction` | enum(outbound, inbound) | — |
| `connection_id` | ref(ConnectedAccount) | — |
| `external_source`, `external_id`? | text(80), text(200) | — |
| `external_url`? | text(2048) | — |
| `status` | enum(pending, live, failed, removing, removed) | — |
| `import_result`? | enum(created, updated, duplicate, needs_person, refused) | Inbound |
| `error_code`?, `attempts` | text(60), int | — |
| `external_updated_at`?, `missing_runs` | timestamptz, int | Closed after 2 missing runs |
| `raw_item`? | json | Inbound, for mapping; RT-EPH |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `external_source`, `external_id`); (`posting_id`, `connection_id`) for outbound |
| Relationships | Posting, connection |
| Indexes | (`status`, `updated_at`); (`connection_id`, `status`) |
| Life cycle | See the ExternalPosting diagram |
| Privacy class | P1 |
| Retention | 12 months after removal |
| On erasure | DEL-OWNER |
| Audit | `jobs.distribution.manage` |

### JOB-E12 ReferralSetting

Whether an organization allows referrals.

| Attribute | Type | Rule |
| --- | --- | --- |
| `referrals_allowed` | bool | Default false |
| `changed_by`?, `changed_at`? | ref(Account), timestamptz | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`) |
| Relationships | Organization; read by the referral operations and the job page |
| Indexes | (`org_id`) |
| Life cycle | Off until turned on; either way at any time |
| Privacy class | P1 |
| Retention | While the organization exists |
| On erasure | DEL-OWNER; the name DEL-ANON |
| Audit | `jobs.referral.manage` |

## REC: Recruitment

```mermaid
erDiagram
  REQUISITION ||--|{ HIRING_TEAM_MEMBER : has
  PIPELINE_TEMPLATE ||--o{ REQUISITION : shapes
  REQUISITION ||--o{ CANDIDATE_RECORD : holds
  CANDIDATE_RECORD ||--|{ STAGE_TRANSITION : "is moved by"
  CANDIDATE_RECORD ||--o{ INTERVIEW : has
  CANDIDATE_RECORD ||--o{ ADJUSTMENT_REQUEST : "may have"
  INTERVIEW ||--o{ SCORECARD : "is judged in"
  CANDIDATE_RECORD ||--o{ HIRING_DECISION : receives
  CANDIDATE_RECORD ||--o{ OFFER : receives
  TALENT_POOL ||--o{ POOL_MEMBER : has
  POOL_MEMBER |o--o{ OUTREACH_MESSAGE : "is contacted by"
  CLIENT_ENGAGEMENT ||--o{ CANDIDATE_SUBMISSION : allows
  CLIENT_ENGAGEMENT ||--o{ CLIENT_REVIEW_LINK : shares
  CANDIDATE_SUBMISSION |o--o| CANDIDATE_RECORD : "leads to"
  REQUISITION ||--o{ EQUALITY_RESPONSE : "is measured by"
```

REC-E14, REC-E15, REC-E16 and REC-E17 are additions to the entity register. A submission has its own consent and ownership period. An adjustment request and an equality answer need a stricter class than the records they relate to.

### REC-E01 Requisition

The hiring record for one role: need, approval, team and pipeline.

| Attribute | Type | Rule |
| --- | --- | --- |
| `title`, `role_id` | text(120), ref(RoleProfile) | — |
| `unit_id`? | ref(OrgUnit) | R4 |
| `status` | enum(draft, pending_approval, approved, on_hold, filled, cancelled, refused) | `approved` at creation when no policy requires approval |
| `openings`, `filled_count` | int | Openings 1 to 500 |
| `reason`? | enum(new_need, replacement, project, seasonal) | Required with approval |
| `reason_text`? | text(1000) | — |
| `pay_band_min`?, `pay_band_max`?, `pay_period`? | money, money, enum(hour, day, month, year) | P3; visible with `recruitment.candidate.read_pay` or approval right |
| `target_start_on`? | date | — |
| `approval_steps` | json[] | `order`, `approver_id`, `decision`?, `reason`?, `decided_at`? |
| `template_id`, `template_version_no` | fk(PipelineTemplate), int | — |
| `stages` | json[] | Frozen copy: `stage_id`, `name`, `type`, `target_days` |
| `scorecard_topics` | json[] | Frozen before the first interview: `topic_id`, `name`, `skill_id`?, `steps` text[4] |
| `adjustment_contact_id` | ref(Account) | — |

| Aspect | Value |
| --- | --- |
| Unique | None beyond the ID |
| Relationships | One posting at a time; many candidate records |
| Indexes | (`org_id`, `status`, `updated_at`); (`org_id`, `unit_id`, `status`) |
| Life cycle | See the Requisition diagram |
| Privacy class | P1; pay band P3 |
| Retention | 24 months after closing |
| On erasure | DEL-OWNER; names of people DEL-ANON |
| Audit | `recruitment.requisition.create`, `.approve`, `recruitment.team.manage` |

### REC-E02 HiringTeamMember

Who may work on one requisition.

| Attribute | Type | Rule |
| --- | --- | --- |
| `requisition_id` | fk(Requisition) | — |
| `account_id` | ref(Account) | Active member of the organization, or of the agency in an engagement |
| `team_role` | enum(recruiter, hiring_manager, interviewer, agency_recruiter, observer) | — |
| `declared_tie_candidate_ids` | uuid[] | Candidate records on which the person cannot decide |
| `added_by`, `removed_at`? | ref(Account), timestamptz | — |

| Aspect | Value |
| --- | --- |
| Unique | (`requisition_id`, `account_id`) where `removed_at` is empty |
| Relationships | Requisition, account |
| Indexes | (`account_id`, `removed_at`) |
| Life cycle | Added, removed; removal acts on the next request |
| Privacy class | P2 |
| Retention | As the requisition |
| On erasure | DEL-ANON |
| Audit | `recruitment.team.manage` |

### REC-E03 PipelineTemplate

Versioned workflow of an organization: stages, topics, messages, automations.

| Attribute | Type | Rule |
| --- | --- | --- |
| `name`, `unit_id`? | text(80), ref(OrgUnit) | — |
| `version_no` | int | — |
| `status` | enum(draft, published, retired) | — |
| `stages` | json[] | 3 to 15; each with one type of the stage list |
| `scorecard_topics` | json[] | 1 to 8 |
| `message_templates` | json[] | `key` enum(receipt, delay, test, interview, rejection, offer, job_cancelled, custom), `lang`, `subject` text(150), `body` text(5000) |
| `automations` | json[] | Only the kinds listed in REC-F11 |
| `offer_approval` | enum(always, when_second_person, never) | Default when_second_person |
| `is_default` | bool | One per organization |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `name`, `version_no`); (`org_id`) where `is_default` and published |
| Relationships | Used by requisitions through a frozen copy |
| Indexes | (`org_id`, `status`) |
| Life cycle | `draft` → `published` → `retired` |
| Privacy class | P1 |
| Retention | While the organization exists |
| On erasure | DEL-OWNER |
| Audit | `recruitment.workflow.manage`, `recruitment.template.manage` |

### REC-E04 CandidateRecord

One candidate in one requisition, as the employer works on them.

| Attribute | Type | Rule |
| --- | --- | --- |
| `requisition_id` | fk(Requisition) | — |
| `application_id` | ref(Application) | — |
| `account_id` | ref(Account) | — |
| `status` | enum(active, on_hold, hired, rejected, withdrawn, offer_closed, lapsed) | Default active |
| `stage_id`, `stage_type` | uuid, enum(new, screening, assessment, interview, decision, offer, hired, closed) | Stage of the requisition's copy |
| `stage_since`, `last_activity_at` | timestamptz | — |
| `first_opened_at`?, `first_opened_by`? | timestamptz, ref(Account) | Sets status `in_review` |
| `owner_id`? | ref(Account) | Recruiter in charge. No operation sets it, notes or internal tags yet, so none of the three is offered until one is specified (OD-A22) |
| `next_update_on`? | date | Required on hold, at most 30 days ahead |
| `screening_flags` | json[] | `question_id`, `state` enum(check_needed, confirmed, overridden), `by`, `at`, `note` |
| `assessment_refs` | json[] | `assignment_id`, `state` enum(invited, started, submitted, evaluated, declined, expired, under_review, no_valid_result). `due_at`, `extended_at`?, `cancel_reason`?. No score |
| `notes` | child list | `author_id`, `text` text(5000), `created_at`, `edited_at`?; class P3 |
| `scheduled_messages` | child list | `message_id`, `text` text(5000), `template_key`?, `send_at`, `author_id`, `state` enum(scheduled, sent, cancelled, stopped); class P3 |
| `earlier_record_ids` | uuid[] | Earlier applications in this organization |
| `paused_by_candidate_at`? | timestamptz | Copied from the application. The team sees "Paused by the candidate" |
| `paused_by_restriction_at`? | timestamptz | Copied from the application. The team cannot open the record while it is set |
| `submission_id`? | fk(CandidateSubmission) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`application_id`) |
| Relationships | Requisition; transitions, interviews, decisions, offers |
| Indexes | (`org_id`, `requisition_id`, `status`, `stage_id`, `created_at`); (`org_id`, `account_id`); (`status`, `last_activity_at`) |
| Life cycle | See the CandidateRecord diagram |
| Privacy class | P3 |
| Retention | RT-HIRE |
| On erasure | DEL-ANON; notes DEL-ERASE |
| Audit | `recruitment.candidate.move`, `.reject`, `.export`; each opening in the access log |

### REC-E05 StageTransition

One change of stage or status. Only added.

| Attribute | Type | Rule |
| --- | --- | --- |
| `candidate_record_id` | fk(CandidateRecord) | — |
| `from_stage_id`?, `to_stage_id` | uuid | — |
| `from_status`?, `to_status` | enum as REC-E04 | — |
| `cause` | enum(person, bulk, candidate, post_closed, undo) | — |
| `actor_id`? | ref(Account) | Required for person, bulk, undo |
| `bulk_id`? | uuid | Groups one bulk action |
| `undone_by_id`? | fk(StageTransition) | — |
| `reason`? | text(500) | Required for hold and reopen |
| `occurred_at` | timestamptz | — |

| Aspect | Value |
| --- | --- |
| Unique | (`candidate_record_id`, `occurred_at`, `id`) |
| Relationships | Candidate record |
| Indexes | (`candidate_record_id`, `occurred_at`); (`org_id`, `to_stage_id`, `occurred_at`) |
| Life cycle | None |
| Privacy class | P3 |
| Retention | RT-HIRE, then counts only |
| On erasure | DEL-ANON |
| Audit | Is itself the history; audit entry `recruitment.candidate.move` |

### REC-E06 Interview

One planned conversation between a candidate and interviewers.

| Attribute | Type | Rule |
| --- | --- | --- |
| `candidate_record_id` | fk(CandidateRecord) | — |
| `kind` | enum(first_call, structured, technical, panel, final) | — |
| `status` | enum(proposed, scheduled, completed, no_show, cancelled, expired) | — |
| `mode` | enum(video, phone, onsite) | — |
| `duration_min` | int | 15 to 240 |
| `offered_slots` | json[] | `starts_at`, `ends_at`, `hold_until`; 1 to 10 |
| `candidate_slots` | json[] | At most 3 proposals |
| `starts_at`?, `ends_at`?, `tz` | timestamptz, timestamptz, tz | Required when scheduled |
| `participants` | json[] | `account_id`, `role` enum(interviewer, observer), `topic_ids`, `calendar_checked` bool; 1 to 8 |
| `room_id`?, `address`?, `fallback_phone`? | ref(MeetingRoom), text(500), text(20) | Address for onsite; phone for video |
| `sequence` | int | Rises with each move |
| `candidate_move_count` | int | — |
| `short_notice_agreed_at`? | timestamptz | Needed below 24 hours |
| `absent_party`? | enum(candidate, interviewer, both, technical) | Required for no_show |
| `candidate_statement`? | text(1000) | Within 5 days |
| `cancel_reason`?, `cancelled_by`? | text(300), enum(employer, candidate, system) | — |
| `candidate_brief`? | text(2000) | What to expect |

| Aspect | Value |
| --- | --- |
| Unique | A participant's scheduled times cannot overlap (PLT holds the slot) |
| Relationships | Candidate record; scorecards; adjustment arrangements |
| Indexes | (`org_id`, `starts_at`); (`candidate_record_id`, `starts_at`); (`status`, `updated_at`) |
| Life cycle | See the Interview diagram |
| Privacy class | P3 |
| Retention | RT-HIRE |
| On erasure | DEL-ANON |
| Audit | `recruitment.interview.schedule`, `recruitment.interview.cancel` |

### REC-E07 Scorecard

One interviewer's independent observations.

| Attribute | Type | Rule |
| --- | --- | --- |
| `interview_id`, `candidate_record_id` | fk(Interview), fk(CandidateRecord) | — |
| `author_id` | ref(Account) | — |
| `status` | enum(requested, draft, submitted, amended, waived) | — |
| `topics` | json[] | `topic_id`, `rating` enum(not_shown, partly, shown, strongly_shown, not_assessed), `observation` text(2000) |
| `summary`? | text(2000) | — |
| `recommend` | enum(continue, do_not_continue, unsure) | Advice of the author, not a decision |
| `tie_declared` | enum(none, family, financial, referrer, other) | Default none |
| `submitted_at`? | timestamptz | — |
| `amendments` | json[] | Earlier text, time, reason |
| `waived_by`?, `waive_reason`? | ref(Account), text(500) | Required when waived |

| Aspect | Value |
| --- | --- |
| Unique | (`interview_id`, `author_id`) |
| Relationships | Interview |
| Indexes | (`candidate_record_id`, `status`); (`author_id`, `status`) |
| Life cycle | See the Scorecard diagram |
| Privacy class | P3 |
| Retention | RT-HIRE |
| On erasure | Candidate: DEL-ERASE. Author: DEL-ANON |
| Audit | `recruitment.scorecard.submit` |

### REC-E08 HiringDecision

A named person's decision with its reason.

| Attribute | Type | Rule |
| --- | --- | --- |
| `candidate_record_id` | fk(CandidateRecord) | — |
| `type` | enum(reject, prepare_offer, reopen) | — |
| `status` | enum(recorded, undone, sent, corrected) | — |
| `decided_by` | ref(Account) | A person; service accounts refused |
| `reason_code`? | enum(requirement_not_met, right_to_work, availability, stronger_match, position_filled, job_cancelled, no_response, integrity_confirmed, other) | Required for reject |
| `reason_note`? | text(2000) | Internal; required for other and reopen |
| `support` | json[] | Topic or requirement IDs |
| `missing_scorecards_reason`? | text(500) | REC-B15 |
| `one_assessor` | bool | Derived |
| `message_text`?, `send_at`? | text(5000), timestamptz | `send_at` at most 3 days later |
| `feedback`? | json | `items` [`skill_id`, `result` enum(met, partly, not_met, not_assessed)], `comment` text(1000) |
| `review_request`? | json | `text`, `requested_at`, `answered_by`, `answer`, `answered_at`, `answered_as` enum(organization, platform_staff), `ticket_id`? |
| `replaces_id`? | fk(HiringDecision) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`candidate_record_id`) where status = recorded |
| Relationships | Candidate record |
| Indexes | (`candidate_record_id`, `created_at`); (`status`, `send_at`) |
| Life cycle | See the HiringDecision diagram |
| Privacy class | P3 |
| Retention | RT-HIRE |
| On erasure | DEL-ANON; notes and message DEL-ERASE. DEL-KEEP while a claim is open |
| Audit | `recruitment.candidate.reject`, `recruitment.decision.record` |

### REC-E09 Offer

One version of the terms offered.

| Attribute | Type | Rule |
| --- | --- | --- |
| `candidate_record_id` | fk(CandidateRecord) | — |
| `version_no`, `previous_offer_id`? | int, fk(Offer) | — |
| `status` | enum(draft, pending_approval, approved, sent, accepted, declined, expired, withdrawn, superseded, ended) | — |
| `job_title`, `employment_type`, `unit_id`? | text(120), enum as JOB-E02, ref(OrgUnit) | — |
| `location`, `work_mode` | json, enum as JOB-E02 | — |
| `base_pay`, `pay_period` | money, enum(hour, day, month, year) | P3 |
| `components` | json[] | `name`, `amount`, `period`, `guaranteed` bool |
| `start_date`, `probation_months`? | date, int | Probation 0 to 12 |
| `notice_period_days`? | int | 0 to 180 |
| `conditions` | json[] | `condition_id`, `text`, `due_on`, `state` enum(open, met, not_met, waived), `paid_by` always employer; `not_met_at`?, `response_due_on`?, `candidate_response`? text(2000), `responded_at`?, `decision`? {`outcome` enum(met, waived, offer_ends), `decided_by`, `reason`, `decided_at`}. Overdue is derived: open and past `due_on` |
| `benefits`? | text(2000) | — |
| `letter_file_id`?, `letter_sha256`? | ref(FileObject), char(64) | — |
| `answer_by` | date | 3 to 60 days ahead; can only move later |
| `answer_tz` | tz | Candidate's zone at sending |
| `prepared_by`, `approved_by`?, `approval_mode` | ref(Account), ref(Account), enum(second_person, no_second_approver, not_required) | Approver differs from preparer |
| `sent_at`?, `answered_at`? | timestamptz | — |
| `legal_name`? | text(200) | P2; given with acceptance, sent in the handover |
| `change_request`? | json | `text` text(2000), `requested_at`, `answer`? |
| `end_reason_code`?, `end_reason_text`?, `ended_by`? | enum(budget, position_removed, condition_not_met, false_information, candidate_choice, did_not_start, other), text(1000), enum(employer, candidate) | For withdrawn and ended |
| `pay_insight_consent_id`? | ref(ConsentRecord) | JOB-F09.R3 |
| `handover` | json | `state` enum(not_ready, ready, sent, unknown, confirmed, failed, cancelled), `handover_id`, `receiver`, `receiver_ref`, `missing_fields`, `started` bool? |
| `not_started`? | json | `recorded_by` enum(employer, candidate), `account_id`, `text`, `recorded_at`, `second_person_id`?, `confirmed_at`? (an employer record takes effect then), `dispute_text`?, `disputed_at`?, `staff_outcome`? enum(upheld, removed), `taken_back_at`? (REC-F07.R10) |

| Aspect | Value |
| --- | --- |
| Unique | (`candidate_record_id`, `version_no`); (`candidate_record_id`) where status in sent, accepted; `handover_id` |
| Relationships | Candidate record |
| Indexes | (`org_id`, `status`, `answer_by`); (`candidate_record_id`) |
| Life cycle | See the Offer diagram |
| Privacy class | P3; pay fields need `recruitment.candidate.read_pay` |
| Retention | RT-HIRE; an accepted offer follows the employer's employment duties after export |
| On erasure | DEL-ANON; accepted offers DEL-KEEP until the retention ends |
| Audit | `recruitment.offer.prepare`, `.approve`, `.send`, `.withdraw`, `.accept`, `recruitment.handover.send` |

### REC-E10 TalentPool

A named list of people who agreed to stay in touch.

| Attribute | Type | Rule |
| --- | --- | --- |
| `name`, `purpose` | text(80), text(300) | Purpose is shown to members |
| `role_ids` | ref(RoleProfile)[] | At most 5 |
| `status` | enum(active, archived) | Archiving ends memberships after notice |
| `owner_id` | ref(Account) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `name`) where active |
| Relationships | Pool members |
| Indexes | (`org_id`, `status`) |
| Life cycle | `active` → `archived` |
| Privacy class | P1 |
| Retention | While in use |
| On erasure | DEL-OWNER |
| Audit | `recruitment.pool.manage` |

### REC-E11 PoolMember

A person's agreement to be in one pool.

| Attribute | Type | Rule |
| --- | --- | --- |
| `pool_id`, `account_id` | fk(TalentPool), ref(Account) | — |
| `status` | enum(invited, active, declined, left, expired) | — |
| `consent_id`?, `consent_until`? | ref(ConsentRecord), timestamptz | Required when active; 12 months |
| `source` | enum(search, past_candidate, event, referral) | — |
| `internal_tags` | text(40)[] | At most 10; shown to the person on a data request |

| Aspect | Value |
| --- | --- |
| Unique | (`pool_id`, `account_id`) where status in invited, active |
| Relationships | Pool, outreach |
| Indexes | (`account_id`, `status`); (`status`, `consent_until`) |
| Life cycle | `invited` → `active`, `declined`, `expired`; `active` → `left`, `expired`; `expired` → `invited` |
| Privacy class | P3 |
| Retention | Personal data removed within 24 hours after `declined`, `left` or `expired`; a keyed hash stays 12 months to respect the refusal |
| On erasure | DEL-ERASE |
| Audit | `recruitment.pool.manage` |

### REC-E12 OutreachMessage

A first contact or follow-up to a person who did not apply.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `sender_id` | ref(Account) | — |
| `pool_member_id`?, `posting_id`? | fk(PoolMember), ref(JobPosting) | — |
| `kind` | enum(first, follow_up) | — |
| `first_message_id`? | fk(OutreachMessage) | Required for follow_up |
| `text`, `why_chosen` | text(1500), json | Facts from the search result |
| `status` | enum(queued, sent, stopped, interested, declined, no_answer) | — |
| `sent_at`?, `answered_at`? | timestamptz | — |
| `conversation_id`? | ref(Conversation) | After "Interested" |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `account_id`, `kind`, 90-day window), under a lock on (`org_id`, `account_id`) |
| Relationships | Pool member, posting |
| Indexes | (`org_id`, `account_id`, `sent_at`); (`account_id`, `sent_at`); (`sender_id`, `sent_at`) |
| Life cycle | `queued` → `sent`, `stopped`; `sent` → `interested`, `declined`, `no_answer` |
| Privacy class | P3 |
| Retention | 24 months; a refusal is kept 12 months as a keyed hash |
| On erasure | DEL-ERASE |
| Audit | `recruitment.outreach.send` |

### REC-E13 ClientEngagement

An agreement that an agency works for a client.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id` | uuid → Organization | The agency |
| `client_org_id`?, `client_name` | ref(Organization), text(160) | Without a client account `proof_file_id` is required |
| `proof_file_id`?, `proof_checked_at`? | ref(FileObject), timestamptz | Checked by staff |
| `status` | enum(proposed, active, refused, ended) | — |
| `starts_on`, `ends_on` | date | At most 24 months |
| `requisition_ids` | ref(Requisition)[] | Client's jobs in scope |
| `status_visibility` | enum(plain_status, stage) | Default plain_status |
| `ownership_days` | int | Default 180, 30 to 365 (config) |
| `accepted_by`?, `ended_by`? | ref(Account) | — |

| Aspect | Value |
| --- | --- |
| Unique | (`org_id`, `client_org_id`) where status in proposed, active |
| Relationships | Submissions. Row access for both organizations while active |
| Indexes | (`client_org_id`, `status`); (`org_id`, `status`) |
| Life cycle | `proposed` → `active` or `refused`; `active` → `ended` |
| Privacy class | P1 |
| Retention | 24 months after the end |
| On erasure | DEL-OWNER |
| Audit | `recruitment.client.manage` |

### REC-E14 CandidateSubmission

A proposal to introduce a person to one employer and job, which the person confirms or declines.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(agency, by_hand) | — |
| `engagement_id`? | fk(ClientEngagement) | Required for agency |
| `requisition_id` | fk(Requisition) | Target job |
| `account_id`?, `invite_email`? | ref(Account), text(254) | One of them; the email is removed after an answer |
| `submitted_by` | ref(Account) | — |
| `note`? | text(1000) | Shown to the candidate first, then to the client |
| `status` | enum(awaiting_candidate, confirmed, declined, expired, ownership_ended) | — |
| `application_id`? | ref(Application) | When confirmed |
| `confirmed_at`?, `owned_until`? | timestamptz, date | — |
| `blocked_reason`? | enum(applied_directly, owned_by_other) | Never returned to the agency |
| `expires_at` | timestamptz | 14 days |

| Aspect | Value |
| --- | --- |
| Unique | (client organization, `account_id`) where status = confirmed and kind = agency; under a lock on both |
| Relationships | Engagement, requisition, candidate record |
| Indexes | (`account_id`, `status`); (`engagement_id`, `status`); (`status`, `expires_at`); (`status`, `owned_until`) |
| Life cycle | `awaiting_candidate` → `confirmed`, `declined`, `expired`; `confirmed` → `ownership_ended` |
| Privacy class | P3 |
| Retention | Unconfirmed 30 days; confirmed RT-HIRE |
| On erasure | DEL-ERASE; the ownership row stays without personal data until `owned_until` |
| Audit | `recruitment.submission.create`, `recruitment.candidate.create` |

### REC-E15 AdjustmentRequest

A candidate's request for a change to interview conditions. Requests for tests are held by ASM only.

| Attribute | Type | Rule |
| --- | --- | --- |
| `candidate_record_id` | fk(CandidateRecord) | — |
| `needs` | enum(captions, sign_language, extra_time, breaks, accessible_place, remote_instead, written_questions, support_person, other)[] | — |
| `request_text`? | text(2000) | No diagnosis asked |
| `status` | enum(requested, arranged, partly_arranged, not_possible, withdrawn, closed) | — |
| `arrangement`? | text(500) | The only part interviewers see |
| `answer_reason`? | text(1000) | Required for partly_arranged and not_possible, with an alternative |
| `answered_by`?, `answered_at`? | ref(Account), timestamptz | Target 2 working days (config) |

| Aspect | Value |
| --- | --- |
| Unique | One request in state requested per candidate record |
| Relationships | Candidate record; arrangement copied to interviews |
| Indexes | (`candidate_record_id`); (`status`, `created_at`) |
| Life cycle | `requested` → `arranged`, `partly_arranged`, `not_possible`, `withdrawn`; `arranged` → `closed`, `withdrawn`; `partly_arranged`, `not_possible` → `closed` |
| Privacy class | P4; `arrangement` P3 |
| Retention | 6 months after the application closes |
| On erasure | DEL-ERASE |
| Audit | Each opening: `recruitment.adjustment.read` |

### REC-E16 EqualityResponse

Voluntary group data for fairness figures, kept apart from the application.

| Attribute | Type | Rule |
| --- | --- | --- |
| `requisition_id` | fk(Requisition) | — |
| `record_key` | char(64) | Keyed hash of the candidate record; the key is held outside REC. No plain reference |
| `answers` | json | Topics enabled for the country, for example gender, age band; each may be "Prefer not to say". Disability is not a topic until counsel confirms it |
| `collected_at` | date | Day only |

| Aspect | Value |
| --- | --- |
| Unique | (`record_key`) |
| Relationships | Read only by the aggregation job |
| Indexes | (`requisition_id`) |
| Life cycle | Created, changed or removed by the candidate until the application closes; then counted and removed |
| Privacy class | P4 |
| Retention | Removed 90 days after the requisition closes; group counts stay |
| On erasure | DEL-ERASE |
| Audit | Run of the aggregation job |

### REC-E17 ClientReviewLink

A link that lets one contact of a client without an account read the candidates who confirmed that client and job.

| Attribute | Type | Rule |
| --- | --- | --- |
| `engagement_id` | fk(ClientEngagement) | No `client_org_id`; `proof_checked_at` set |
| `requisition_id` | fk(Requisition) | In the engagement's scope |
| `recipient_email` | text(254) | One named contact |
| `token_hash`, `code_hash`?, `code_expires_at`? | char(64), char(64), timestamptz | The token and code are never stored in clear; a code lasts 10 minutes (config) |
| `expires_at` | timestamptz | Default 14 days, at most 30 (config), never after the engagement end |
| `created_by`, `revoked_at`?, `revoked_by`? | ref(Account), timestamptz, ref(Account) | — |
| `openings` | child list | `opened_at`, `result` enum(shown, code_sent, refused), `candidate_submission_ids[]` |

| Aspect | Value |
| --- | --- |
| Unique | (`token_hash`) |
| Relationships | Engagement, requisition |
| Indexes | (`engagement_id`, `requisition_id`); (`expires_at`) |
| Life cycle | Active until `expires_at`, revocation or the end of the engagement |
| Privacy class | P3 |
| Retention | 24 months after the engagement ends; how long a contact without an account may be kept is to be confirmed by counsel |
| On erasure | `recipient_email` DEL-ERASE; openings DEL-ANON |
| Audit | `recruitment.submission.create` for create and revoke; each opening in the access log |
