# Data: skills, assessment and credentials

Entities of SKL, ASM and CRD. Common attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Rules are in the [feature part](SPEC.md), whose state diagrams give the allowed transitions. Values marked (config) can change without a release.

## SKL — Skills and evidence

```mermaid
erDiagram
  TAXONOMY_RELEASE ||--o{ SKILL : "publishes"
  SKILL ||--o{ SKILL_RELATION : "from"
  SKILL ||--o{ PERSON_SKILL : "is held as"
  ROLE_PROFILE }o--o{ SKILL : "requires"
  PERSON_SKILL ||--o{ EVIDENCE : "is backed by"
  PERSON_SKILL ||--o{ ENDORSEMENT : "receives"
  ENDORSEMENT ||--o| EVIDENCE : "becomes"
  SKILL ||--o{ DEMAND_SNAPSHOT : "is counted in"
```

### SKL-E01 Skill

One entry of the shared vocabulary.

| Attribute | Type | Rule |
| --- | --- | --- |
| slug | text(100) | Lower case, hyphens; kept as a redirect after a rename |
| kind | enum(skill, tool, knowledge, language, transversal) | |
| names | json | Per language: `preferred` 2 to 80 characters, `synonyms` up to 50 |
| disambiguation? | text(60) | Needed when a name is used twice |
| description | json | Per language, up to 1,000 characters |
| level_descriptors? | json | Texts for levels 1 to 4; empty uses the general ones |
| freshness_months? | int | 6 to 120; empty uses the default |
| status | enum(proposed, active, merged, split, retired, rejected) | Default `proposed` |
| source | enum(platform, external) | |
| source_ref? | json | Classification, version, entry address, changed yes or no |
| first_release_id?, last_release_id? | fk(SKL-E07) | Set on publication |
| proposal_count | int | Default 0; people who proposed the term |
| original_wording? | text(80) | For proposals |

| Aspect | Value |
| --- | --- |
| Unique | `slug`; normalized preferred name with language and disambiguation among active rows |
| Relationships | Has many relations, person skills; referenced by all domains |
| Indexes | Trigram index on names and synonyms; `status` |
| Life cycle | Skill diagram. Only publishing a release moves a row out of `proposed` or `active` |
| Privacy class | P0; proposals P1 |
| Retention | Permanent |
| On erasure | DEL-ANON for the proposer |
| Audit | Through the release |

### SKL-E02 SkillRelation

A link between two skills.

| Attribute | Type | Rule |
| --- | --- | --- |
| from_skill_id, to_skill_id | fk(SKL-E01) | Different |
| kind | enum(broader, prerequisite, related, merged_into, split_into) | No loop within `broader`, `prerequisite` or `merged_into` |
| release_id | fk(SKL-E07) | Release that added it |
| ended_release_id? | fk(SKL-E07) | Release that ended it |

| Aspect | Value |
| --- | --- |
| Unique | `from_skill_id`, `to_skill_id`, `kind` while not ended |
| Relationships | Joins two skills |
| Indexes | `(to_skill_id, kind)` |
| Life cycle | Active until ended by a release |
| Privacy class | P0 |
| Retention | Permanent |
| On erasure | Not personal |
| Audit | Through the release |

### SKL-E03 RoleProfile

What a role needs; owned by the platform or by one organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| org_id? | ref(ORG-E01) | Empty for platform profiles |
| slug | text(100) | |
| names | json | Per language, 2 to 100 characters |
| description | json | Up to 2,000 characters |
| requirements | json, child table | 1 to 30 rows: `skill_id`, `importance` enum(must_have, useful), `min_level` 1 to 4, `origin` enum(curated, observed, organization), `position` |
| based_on_id? | fk(SKL-E03) | Copied from |
| profile_version | int | Rises with each published change |
| status | enum(draft, active, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, slug)` |
| Relationships | Many skills; used by job posts and goals, which copy the requirements |
| Indexes | `(org_id, status)`; child `skill_id` |
| Life cycle | draft → active → retired; retired → active |
| Privacy class | P0 platform, P1 organization |
| Retention | Life of the owner plus 12 months |
| On erasure | DEL-OWNER |
| Audit | `skills.role_profile.change` |

### SKL-E04 PersonSkill

A skill that a person says they have.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| skill_id? | fk(SKL-E01) | Empty only while a proposed term waits |
| original_wording? | text(80) | As typed |
| claimed_level | int | 1 to 4 |
| years_used? | int | 0 to 60 |
| last_used_year? | int | 1950 to the current year |
| proof_level | enum(E0, E1, E2, E3, E4) | Computed; default E0 |
| freshness | enum(recent, ageing, old, none) | Computed |
| freshness_basis_on? | date | |
| featured, position | bool, int | At most 10 featured (config) |
| visibility | enum(public, members, recruiters, only_me) | Default follows the skills section (PRO-E07) |
| remap_state | enum(none, choice_needed) | |
| renewal_notice | enum(on, snoozed, off) | With `snoozed_until`? |
| status | enum(active, removed) | |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, skill_id)`, including removed rows |
| Relationships | One account; many evidence rows and endorsements |
| Indexes | `(skill_id, proof_level)` where active; `(account_id, position)` |
| Life cycle | active ↔ removed; a merge joins two rows |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None; taxonomy moves are kept in the release |

### SKL-E05 Evidence

One proof about one skill or one claim. Facts never change after creation.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| subject_kind | enum(skill, claim) | |
| skill_id? | fk(SKL-E01) | With subject `skill` |
| original_skill_id? | fk(SKL-E01) | As first recorded; never changed |
| person_skill_id? | fk(SKL-E04) | Empty if not listed |
| claim_type? | enum(employment, education, licence) | With subject `claim` |
| claim_id?, claim_version? | ref(PRO-E02, PRO-E03, PRO-E04), int | With subject `claim` |
| source_type | enum(course, project, attempt, contribution, endorsement, event, contest, community_answer, contract, placement, credential, verification) | |
| source_id, source_version | uuid, int | Record in the producing domain |
| source_event_id | uuid | |
| root_source_id | uuid | Joins an exam attempt and its badge |
| issuer_org_id?, issuer_name | ref(ORG-E01), text(160) | Name kept as at issue |
| level | enum(E1, E2, E3, E4) | From the derivation rule |
| derivation_rule_version | int | |
| achieved_level? | int | 1 to 4, if the source states it |
| conditions | json | Codes: graded, timed, monitoring mode, identity_checked, AI mode |
| occurred_on, valid_until? | date | |
| status | enum(active, suspended, expired, superseded, revoked) | |
| status_reason? | enum(error, misconduct, source_withdrawn, holder_request, taxonomy, erased) | P3 |
| superseded_by_id? | fk(SKL-E05) | |
| detail_visibility | enum(only_me, recruiters, public) | Default `only_me` |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, subject_kind, skill_id or claim_id, source_type, source_id, source_version)` |
| Relationships | One account; at most one person skill; source by reference |
| Indexes | `(person_skill_id, status)`; `(source_type, source_id)`; `root_source_id`; `valid_until` where active |
| Life cycle | Evidence diagram |
| Privacy class | P2; `status_reason` P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE, with SKL-V02 for each active row |
| Audit | `skills.evidence.revoke` when a person does it |

### SKL-E06 Endorsement

A named person confirms a skill in a stated context.

| Attribute | Type | Rule |
| --- | --- | --- |
| subject_account_id, endorser_account_id | ref(IDN-E01) | Different |
| skill_id | fk(SKL-E01) | |
| context_type, context_id | enum(organization, project, course, contract, community), uuid | Both records show it |
| relationship | enum(colleague, manager, report, teacher, classmate, client, project_partner, community_peer) | |
| observed_level? | int | 1 to 4 |
| statement? | text(500) | 30 or more when offered |
| qualified | bool | Result of SKL-B15 |
| mutual | bool | |
| status | enum(requested, offered, accepted, declined, withdrawn, removed) | |
| expires_at? | timestamptz | 30 days for a request |

| Aspect | Value |
| --- | --- |
| Unique | `(subject_account_id, endorser_account_id, skill_id)` among requested, offered and accepted |
| Relationships | Two accounts, one skill, at most one evidence row |
| Indexes | `(endorser_account_id, status)`; `(subject_account_id, status)` |
| Life cycle | Endorsement diagram |
| Privacy class | P2 |
| Retention | RT-ACC of the subject; declined requests 90 days |
| On erasure | Subject: DEL-ERASE. Endorser: DEL-ANON and evidence falls to E1 |
| Audit | None |

### SKL-E07 TaxonomyRelease

A reviewed set of changes to the vocabulary.

| Attribute | Type | Rule |
| --- | --- | --- |
| number? | int | Given at publishing, rising |
| kind | enum(regular, urgent) | |
| changes | child table | `type` enum(add, rename, synonym, merge, split, retire, relation, descriptor, role_profile), `target_id`, `payload`, `author_id` |
| notes | json | Per language, up to 5,000 characters |
| impact? | json | Counts per change and `computed_at` |
| status | enum(draft, in_review, approved, published, superseded, discarded) | |
| submitted_by?, approved_by? | ref(IDN-E01) | Approver is no author of a change |
| published_at? | timestamptz | |
| remap_total, remap_done | int | Progress |

| Aspect | Value |
| --- | --- |
| Unique | `number`; one `published` row |
| Relationships | Many changes, skills and relations |
| Indexes | `status` |
| Life cycle | Release diagram |
| Privacy class | P1; notes P0 when published |
| Retention | Permanent |
| On erasure | DEL-KEEP for staff names (RT-AUD) |
| Audit | `skills.taxonomy.submit`, `.approve`, `.publish` |

### SKL-E08 DemandSnapshot

Monthly count of posts that ask for a skill.

| Attribute | Type | Rule |
| --- | --- | --- |
| month | date | First day |
| skill_id | fk(SKL-E01) | |
| role_profile_id? | fk(SKL-E03) | Platform profiles only |
| country, region? | country, text(80) | |
| post_count, employer_count | int | Posts without duplicates |
| top_employer_share | decimal(5,4) | Never shown |
| share_of_role_posts? | decimal(5,4) | |
| confidence | enum(high, medium, low, suppressed) | `suppressed` below SKL-B18 |
| taxonomy_release_id | fk(SKL-E07) | |

| Aspect | Value |
| --- | --- |
| Unique | `(month, skill_id, role_profile_id, country, region)` |
| Relationships | Skill, role profile |
| Indexes | `(country, month, skill_id)` |
| Life cycle | Written monthly; rewritten after a taxonomy release |
| Privacy class | P1; released cells P0 |
| Retention | 60 months |
| On erasure | Not personal |
| Audit | None |

## ASM — Assessment and practice

An owner is either `org_id` or, for an independent instructor, `owner_account_id`; exactly one is set on ASM-E01, ASM-E03 and ASM-E05.

```mermaid
erDiagram
  QUESTION ||--|{ QUESTION_VERSION : has
  ASSESSMENT_DEFINITION ||--|{ ASSESSMENT_VERSION : has
  ASSESSMENT_VERSION }o--o{ QUESTION_VERSION : uses
  ASSESSMENT_DEFINITION ||--o{ ASSESSMENT_ASSIGNMENT : "is given as"
  ASSESSMENT_ASSIGNMENT ||--o{ ATTEMPT : allows
  ATTEMPT ||--o{ RESPONSE : contains
  RESPONSE ||--o{ EXECUTION_JOB : runs
  ATTEMPT ||--o{ EVALUATION : "is scored by"
  ATTEMPT ||--o{ INTEGRITY_SIGNAL : raises
  ATTEMPT ||--o| INTEGRITY_REVIEW : "is examined in"
  ACCOMMODATION_REQUEST }o--o{ ASSESSMENT_ASSIGNMENT : adjusts
  QUESTION ||--o{ PRACTICE_PROGRESS : "is practised in"
  INTERVIEW_ROOM ||--o{ EXECUTION_JOB : runs
```

### ASM-E01 Question

The lasting identity of a question.

| Attribute | Type | Rule |
| --- | --- | --- |
| owner_account_id? | ref(IDN-E01) | See above |
| type | enum(single_choice, multiple_choice, ordering, matching, numeric, short_text, essay, code, sql, file_upload, spoken, canvas, spreadsheet) | Fixed after creation |
| pool | enum(private, practice, validation) | No way from `practice` to `validation` |
| was_public | bool | Set once |
| current_version_id? | fk(ASM-E02) | Approved version |
| status | enum(active, compromised, retired) | |
| serving_count, last_served_at? | int, timestamptz | |
| rests_until? | date | |
| statistics | json | attempts, share_correct, discrimination, median_seconds; suppressed under 30 |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Many versions; skills through the version |
| Indexes | `(org_id, pool, type, status)`; `rests_until` |
| Life cycle | active → compromised or retired; the version carries the review states |
| Privacy class | P1, access as P3 for keys |
| Retention | Life of the owner; versions used in results for as long as the results |
| On erasure | DEL-OWNER; for an independent instructor DEL-ANON if results depend on it |
| Audit | `assessment.question.retire` |

### ASM-E02 QuestionVersion

Content, key and scoring of one version.

| Attribute | Type | Rule |
| --- | --- | --- |
| question_id, number | fk(ASM-E01), int | |
| language | lang | |
| prompt | richtext | 10 to 10,000 characters |
| media | ref(PLT-E07)[] | Text alternative required |
| body | json | Options, lists, starter code, dataset, canvas set-up; shape by type |
| answer_key | json | Never leaves the server to a test taker |
| tests? | child table | For code and SQL: `category`, `visible` bool, `input`, `expected`, `weight`, limits; up to 100 |
| rubric? | child table | Criteria: `name`, `points`, level texts; 1 to 10 |
| explanation? | richtext | Shown after |
| hints | json | 0 to 5, in order |
| written_alternative? | richtext | Required for `spoken` |
| skills | child table | 1 to 5 rows: `skill_id`, `level` |
| difficulty | enum(easy, medium, hard) | |
| expected_seconds | int | 10 to 14,400 |
| allowed_runtimes | text(40)[] | Runtime keys |
| status | enum(draft, in_review, approved, resting, compromised, retired) | |
| author_id, reviewer_id?, review_notes? | ref(IDN-E01), ref(IDN-E01), text(4000) | Reviewer is not an editor of the version |

| Aspect | Value |
| --- | --- |
| Unique | `(question_id, number)` |
| Relationships | One question; used by assessment versions |
| Indexes | `(status, difficulty)`; skills `(skill_id, level)` |
| Life cycle | Question version diagram; content is read-only from `approved` |
| Privacy class | P3 for key and tests |
| Retention | As question |
| On erasure | As question |
| Audit | `assessment.question.approve` |

### ASM-E03 AssessmentDefinition

The lasting identity of a test.

| Attribute | Type | Rule |
| --- | --- | --- |
| owner_account_id? | ref(IDN-E01) | |
| purpose | enum(practice, course, hiring, institution, validation, contest, mock) | Fixed after publishing |
| title | text(120) | 5 or more |
| current_version_id? | fk(ASM-E04) | |
| evidence_allowed | bool | Default false for hiring and institution |
| credential_template_id? | ref(CRD-E01) | Validation, institution |
| retake_wait_days, max_attempts_per_year | int | Validation: 14 and 4 (config) |
| price_id? | ref(PAY-E02) | |
| status | enum(draft, active, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | `(owner, title)` among active |
| Relationships | Versions, assignments |
| Indexes | `(org_id, purpose, status)` |
| Life cycle | draft → active → retired |
| Privacy class | P1 |
| Retention | As its latest attempt |
| On erasure | DEL-OWNER |
| Audit | `assessment.definition.retire` |

### ASM-E04 AssessmentVersion

The rules that a set of attempts follows.

| Attribute | Type | Rule |
| --- | --- | --- |
| assessment_id, number | fk(ASM-E03), int | |
| instructions | richtext | Up to 5,000 characters |
| sections | child table | 1 to 20: `title`, `position`, `time_limit_minutes`?, `order` enum(fixed, shuffled), `back_allowed` |
| items | child table | Fixed `question_version_id`, or rule `skill_id`, `type`, `difficulty`, `draw_count`; `points`, `negative_points` |
| duration_minutes | int | 5 to 480 |
| pass_percent? | decimal(5,2) | 1 to 100 |
| ai_mode | enum(ai_open, ai_platform, ai_none) | No default |
| monitoring_mode | enum(open, standard, controlled) | No default |
| supervision | enum(none, recorded) | Not `none` for `controlled` |
| result_view | enum(outcome, sections, answers) | At least `outcome` |
| signal_threshold | json | Per signal, from configuration |
| graders_per_item | int | 1 or 2; 2 for validation |
| outline? | json | Topics with weights; validation |
| status | enum(draft, validated, published, superseded, retired) | |
| published_by?, published_at? | ref(IDN-E01), timestamptz | |
| publish_approval? | json | Platform exams: `requested_by`, `second_person` (never the requester), `state` enum(pending, approved, refused, expired), `decided_at`?. Expires after 7 days (config) or when the draft changes |

| Aspect | Value |
| --- | --- |
| Unique | `(assessment_id, number)`; one `published` per assessment |
| Relationships | Definition, question versions, attempts |
| Indexes | `status` |
| Life cycle | Assessment version diagram; read-only from `published` |
| Privacy class | P1 |
| Retention | As its latest attempt |
| On erasure | DEL-OWNER |
| Audit | `assessment.definition.publish` |

### ASM-E05 AssessmentAssignment

The right of one person to take one test in a window.

| Attribute | Type | Rule |
| --- | --- | --- |
| assessment_id | fk(ASM-E03) | |
| account_id? | ref(IDN-E01) | Empty until an invited person joins |
| origin_type, origin_id? | enum(self, course, application, drive, contest, group, invitation), uuid | |
| opens_at, closes_at? | timestamptz | |
| attempts_allowed | int | Default 1 |
| message? | text(1000) | |
| conditions_accepted_at? | timestamptz | |
| evidence_consent | enum(not_asked, yes, no) | Hiring |
| status | enum(assigned, in_use, completed, declined, expired, cancelled) | |
| time_requests | child table | `id`, `text`, `until`?, `status` enum(open, granted, refused), `answered_by`?, `answered_at`? |
| changes | json[] | `by`, `what`, `reason`, `at` for extend, reopen, attempts, cancel |
| window_move? | json | `old_closes_at`, `new_closes_at`, `reason`, `moved_by` (person or job), `at`; `appeal`?: `reason`, `filed_at`, `due_at`, `outcome`?, `answer`?, `decided_by`?, `decided_at`? |
| booking? | json | Validation exams: `form`, `order_id`?, `changed_at`?, `change` enum(moved, cancelled)?, `missed` bool, `exception` enum(platform_fault, accommodation)? |

| Aspect | Value |
| --- | --- |
| Unique | `(assessment_id, account_id, origin_type, origin_id)` |
| Relationships | Definition, attempts; origin by reference |
| Indexes | `(account_id, status, closes_at)`; `(org_id, assessment_id, status)` |
| Life cycle | Assignment diagram |
| Privacy class | P3 |
| Retention | Hiring RT-HIRE; institution RT-EDU; others RT-ACC |
| On erasure | Institution DEL-OWNER; others DEL-ERASE |
| Audit | `assessment.assignment.create` |

### ASM-E06 Attempt

One sitting.

| Attribute | Type | Rule |
| --- | --- | --- |
| assignment_id | fk(ASM-E05) | |
| account_id | ref(IDN-E01) | |
| assessment_version_id | fk(ASM-E04) | Fixed at creation |
| number | int | From 1 in the assignment |
| trial | bool | Author's own run |
| paper | json | Ordered item keys, question version IDs, option order |
| started_at?, deadline_at?, submitted_at? | timestamptz | Server time |
| extra_seconds | int | P4; never returned outside the person's own view |
| credited_seconds | int | Platform incidents |
| submit_reason? | enum(person, deadline) | |
| session_key? | text(64) | Hash of the live session |
| identity_check_id? | ref(CRD-E06) | Controlled |
| recording_refs | ref(PLT-E07)[] | P4; removed by ASM-B25 |
| ai_use_statement? | text(2000) | `ai_open` |
| integrity_state | enum(none, review_open, cleared, upheld) | |
| status | enum(ready, in_progress, submitted, grading, evaluated, voided, cancelled) | |
| void_reason? | enum(integrity, technical, item_error, withdrawn) | |
| result_released_at? | timestamptz | |
| regrade_requests | child table | `id`, `item_key`?, `reason`, `due_at`, `status` enum(open, answered), `answer`?, `answered_by`? |
| fault_action? | json | `by`, `kind` enum(credit, void), `reason`, `at` |

| Aspect | Value |
| --- | --- |
| Unique | `(assignment_id, number)`; one `in_progress` per account and assessment |
| Relationships | Assignment, version, responses, evaluations, signals |
| Indexes | `deadline_at` where in progress; `(account_id, started_at)`; `(assessment_version_id, status)` |
| Life cycle | Attempt diagram |
| Privacy class | P3; marked attributes P4 |
| Retention | As assignment; validation passes for the validity plus 12 months, failures 24 months |
| On erasure | As assignment |
| Audit | `assessment.attempt.void` |

### ASM-E07 Response

The answer to one item.

| Attribute | Type | Rule |
| --- | --- | --- |
| attempt_id, item_key | fk(ASM-E06), text(20) | |
| answer? | json | Shape by type, up to 1 MB |
| file_refs | ref(PLT-E07)[] | Up to 5 |
| client_seq | int | Only a higher number replaces the answer |
| saved_at | timestamptz | Server time |
| flagged | bool | The person's own mark |
| seconds_spent | int | Approximate |
| blind_label | text(12) | Random, shown to graders |

| Aspect | Value |
| --- | --- |
| Unique | `(attempt_id, item_key)` |
| Relationships | Attempt, execution jobs |
| Indexes | `blind_label` |
| Life cycle | Written while the attempt is in progress, then read-only |
| Privacy class | P3 |
| Retention | As attempt |
| On erasure | As attempt |
| Audit | None |

### ASM-E08 ExecutionJob

One request to run code.

| Attribute | Type | Rule |
| --- | --- | --- |
| run_key | uuid | Random; the only ID that the sandbox sees |
| caller_type, caller_id | enum(practice, response, question_check, course, interview_room, regrade), uuid | |
| account_id? | ref(IDN-E01) | Never sent to the sandbox |
| runtime_key, runtime_version | text(40) | From configuration |
| kind | enum(run, submit, check) | |
| source_ref | json | Files or object reference; up to 1 MB |
| limits | json | Effective limits |
| priority | int | 1 highest to 5 |
| status | enum(queued, running, finished, failed, cancelled) | |
| attempts | int | Up to 3 |
| outcomes? | json | Per test: outcome, cpu_ms, memory_kb, cut output; hidden tests marked |
| passed_by_category? | json | |
| queued_at, started_at?, finished_at? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `run_key` |
| Relationships | Caller |
| Indexes | `(status, priority, queued_at)`; `(caller_type, caller_id)` |
| Life cycle | Execution job diagram |
| Privacy class | P3 |
| Retention | RT-EPH; outcomes of submitted answers move to the evaluation |
| On erasure | DEL-ERASE |
| Audit | None; runtime changes are configuration audit |

### ASM-E09 Evaluation

One scoring of an attempt.

| Attribute | Type | Rule |
| --- | --- | --- |
| attempt_id, number | fk(ASM-E06), int | |
| cause | enum(first, regrade_request, key_correction, appeal) | |
| item_scores | child table | `item_key`, `points`, `max_points`, `source` enum(rule, grader), `grader_id`?, `grader_round` 1 to 3, `criteria` json, `comment` text(4000)? |
| total_points, max_points | decimal(8,2) | |
| percent | decimal(5,2) | |
| outcome | enum(passed, not_passed, scored) | |
| section_results, skill_results | json | Skill results: `skill_id`, `met`, `level` |
| protected | bool | Kept higher by ASM-B17 |
| reason? | text(2000) | For every cause except `first` |
| status | enum(pending, auto_scored, awaiting_person, second_grader, adjudication, final, superseded) | |
| grade_due_at? | timestamptz | Open answers: 10 working days after submission (config) |
| missed_count | int | Default 0. Each miss sets a new date, tells the person and escalates |
| remedy_choice?, remedy_chosen_at? | enum(refund, free_retake), timestamptz | Offered from the second miss; grading goes on until a choice is made |
| finalized_by?, finalized_at? | ref(IDN-E01), timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(attempt_id, number)`; one `final` per attempt |
| Relationships | Attempt |
| Indexes | `(status, created_at)`; `item_scores(grader_id)` |
| Life cycle | Evaluation diagram |
| Privacy class | P3 |
| Retention | As attempt |
| On erasure | As attempt |
| Audit | `assessment.attempt.grade`, `assessment.result.release` |

### ASM-E10 IntegritySignal

One observation, never a judgement.

| Attribute | Type | Rule |
| --- | --- | --- |
| attempt_id, item_key? | fk(ASM-E06), text(20) | |
| kind | enum(focus_lost, large_paste, session_moved, answer_timing, similar_answer, identity_mismatch, recording_gap) | Only kinds of the monitoring mode |
| observed_at, duration_ms? | timestamptz, int | |
| detail | json | Counts and references; no answer text, no biometric data |
| excused | bool | Adjustment or platform incident |

| Aspect | Value |
| --- | --- |
| Unique | `(attempt_id, kind, observed_at)` |
| Relationships | Attempt |
| Indexes | `attempt_id` |
| Life cycle | Written once |
| Privacy class | P3 |
| Retention | 90 days after the final result, or with the review |
| On erasure | DEL-ERASE |
| Audit | Reading is logged |

### ASM-E11 IntegrityReview

A case about one attempt.

| Attribute | Type | Rule |
| --- | --- | --- |
| attempt_id | fk(ASM-E06) | |
| opened_by | enum(threshold, report, similarity, staff) | |
| points_raised | json | Plain-language points shown to the person |
| reviewer_id? | ref(IDN-E01) | Not grader, author or hiring manager of the attempt |
| person_notified_at?, explanation_due_at? | timestamptz | 7 days (config) |
| explanation? | text(3000) | With up to 5 files |
| decision? | enum(cleared, upheld, retake_offered, no_action) | |
| decision_reason? | text(2000) | 50 or more |
| decided_at? | timestamptz | |
| appeal_id? | ref(TRS-E04) | |
| status | enum(open, awaiting_explanation, in_review, cleared, upheld, retake_offered, closed_no_action, appealed, upheld_final) | |

| Aspect | Value |
| --- | --- |
| Unique | One open review per attempt |
| Relationships | Attempt, appeal |
| Indexes | `(org_id, status, explanation_due_at)` |
| Life cycle | Integrity review diagram |
| Privacy class | P3 |
| Retention | RT-TRS |
| On erasure | DEL-KEEP until the appeal period ends, then DEL-ERASE |
| Audit | `assessment.integrity.decide`, `assessment.appeal.decide` |

### ASM-E12 InterviewRoom

A shared room for a mock or a live interview.

| Attribute | Type | Rule |
| --- | --- | --- |
| kind | enum(mock_peer, mock_mentor, mock_simulated, live, trial) | |
| origin_id? | ref(REC-E06) or ref(MNT-E03) | Live or mentor |
| topic, language, level? | text(120), lang, int | |
| offered_times | json | Peers: up to 10 |
| participants | child table | `account_id`, `part` enum(candidate, interviewer, observer, peer), `joined_at`?, `removed_at`? |
| starts_at?, length_minutes | timestamptz, int | 20 to 180 |
| meeting_room_id? | ref(PLT-E19) | Audio and video |
| document_state | json reference | Shared code or canvas |
| private_notes | child table | `author_id`, `criterion`, `text`; live only |
| feedback | child table | Mock only: `from`, `to`, four areas of 20 to 2,000 characters; `from` is cleared when the author deletes the session or the account |
| recording_consent | child table | Per participant; default no |
| status | enum(seeking, scheduled, open, live, ended, no_show, cancelled) | |
| handed_over_at? | timestamptz | Live: passed to REC once |

| Aspect | Value |
| --- | --- |
| Unique | One room per live interview, trial apart |
| Relationships | Participants; interview or booking |
| Indexes | `(kind, status, topic, language)`; `starts_at` |
| Life cycle | Interview room diagram |
| Privacy class | P3 |
| Retention | Mock: 90 days or when the person deletes it. Live: RT-HIRE |
| On erasure | Mock DEL-ERASE, except feedback the person wrote for a partner: kept with the recipient, author removed (to be confirmed by counsel); live as the hiring record |
| Audit | `assessment.interview_room.end` for live rooms |

### ASM-E13 PracticeProgress

A person's private work on one practice question.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id, question_id | ref(IDN-E01), fk(ASM-E01) | |
| state | enum(started, solved, solution_shown) | |
| solved_version_id? | fk(ASM-E02) | |
| drafts | json | Per runtime, up to 256 KB each |
| hints_used, submissions | int | |
| last_outcome? | json | |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, question_id)` |
| Relationships | Question |
| Indexes | `(account_id, state)` |
| Life cycle | started → solved or solution_shown; solution_shown → solved |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### ASM-E14 AccommodationRequest

A confidential adjustment for tests. Added to the register because it has its own life cycle, privacy class and decision makers.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| kind | enum(extra_time_25, extra_time_50, extra_time_other, breaks, screen_reader_format, written_instead_of_spoken, other) | |
| scope | enum(all_tests, one_assignment) | |
| assignment_id? | fk(ASM-E05) | |
| extra_percent?, break_minutes? | int | 0 to 200; 0 to 60 |
| need_statement? | text(1000) | What would help; no diagnosis asked |
| document_refs | ref(PLT-E07)[] | Only if asked; deleted after the decision |
| decided_by?, decision_reason? | ref(IDN-E01), text(1000) | Empty for the standard extra time |
| valid_until? | date | For scope all_tests: default 24 months |
| status | enum(requested, more_information, granted, declined, ended) | |
| org_id? | ref(ORG-E01) | The institution that decides; empty for staff |
| questions | json[] | `text`, `asked_by`, `asked_at`, `answer`?, `answered_at`? |

| Aspect | Value |
| --- | --- |
| Unique | One granted row per account, kind and scope |
| Relationships | Account; optional assignment |
| Indexes | `(account_id, status)`; `(status, created_at)` |
| Life cycle | Accommodation diagram |
| Privacy class | P4 |
| Retention | Until ended plus 30 days |
| On erasure | DEL-ERASE |
| Audit | `assessment.adjustment.manage`, without the content |

## CRD — Credentials and verification

```mermaid
erDiagram
  CREDENTIAL_TEMPLATE ||--o{ CREDENTIAL : defines
  ISSUER_KEY ||--o{ CREDENTIAL : signs
  CREDENTIAL ||--|{ CREDENTIAL_STATUS_EVENT : has
  CREDENTIAL ||--o{ CREDENTIAL_SHARE : "is shown by"
  CREDENTIAL ||--o{ CREDENTIAL_DISPUTE : "is contested in"
  VERIFICATION_REQUEST ||--o{ VERIFICATION_RESULT : "is answered by"
  VERIFICATION_RESULT ||--o{ CREDENTIAL_DISPUTE : "is contested in"
```

### CRD-E01 CredentialTemplate

What an issuer may issue and under which criteria.

| Attribute | Type | Rule |
| --- | --- | --- |
| kind | enum(certificate, badge, transcript, experience) | |
| title | text(120) | 5 or more |
| criteria | text(2000) | 50 or more |
| assessment_basis | enum(completed, graded, tested, controlled, confirmed) | |
| conditions? | text(1000) | Required for `tested` and `controlled` |
| skills | child table | 0 to 20: `skill_id`, `achieved_level`? |
| valid_months? | int | 1 to 120; empty means no expiry |
| design | json | Logo, colours, signatory name and title |
| template_version | int | |
| status | enum(draft, published, retired) | Published content is read-only |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, title, template_version)` |
| Relationships | Many credentials |
| Indexes | `(org_id, status)` |
| Life cycle | draft → published → retired; a change makes a new version |
| Privacy class | P1; P0 when published |
| Retention | RT-CRED |
| On erasure | DEL-OWNER |
| Audit | `credentials.template.publish` |

### CRD-E02 Credential

A signed statement, or an outside document that the holder added.

| Attribute | Type | Rule |
| --- | --- | --- |
| holder_account_id? | ref(IDN-E01) | Empty while `awaiting_claim` |
| recipient_hash? | text(64) | Keyed hash of the address; contact encrypted, P4. Both erased when cancelled or refused |
| origin | enum(issued, imported, uploaded) | |
| template_id?, template_version? | fk(CRD-E01), int | Issued |
| source_type?, source_id? | enum(course, attempt, placement, contract, event, import, manual), uuid | |
| printed_name | text(160) | Confirmed by the holder |
| title, issuer_name | text(120), text(160) | |
| issuer_org_id? | ref(ORG-E01) | |
| content | json | Signed document; outside documents as received |
| issuer_key_id? | fk(CRD-E09) | |
| check_code? | text(26) | 128 random bits, letters and digits |
| status_list_index? | int | Place in the public status list |
| issued_on, expires_on? | date | |
| checks? | json | Import: signature, issuer_known, subject_match, status, checked_at |
| file_ref? | ref(PLT-E07) | Upload |
| hidden | bool | By the holder |
| status | enum(awaiting_claim, unverified, active, suspended, expired, superseded, revoked, lapsed, cancelled). `cancelled`: the issuer cancelled or the recipient refused while awaiting claim | |
| superseded_by_id? | fk(CRD-E02) | |

| Aspect | Value |
| --- | --- |
| Unique | `check_code`; `(holder or recipient, template_id, source_type, source_id)` among active |
| Relationships | Template, key, status events, shares, disputes |
| Indexes | `(holder_account_id, status)`; `(org_id, issued_on)`; `expires_on` where active |
| Life cycle | Credential diagram |
| Privacy class | P2; recipient contact P4 |
| Retention | RT-CRED; uploads RT-ACC; lapsed 180 days |
| On erasure | Issued: DEL-ANON, status record without personal data. Uploads: DEL-ERASE |
| Audit | `credentials.credential.issue`, `.import`, `.export` |

### CRD-E03 CredentialStatusEvent

The permanent history of a credential's status.

| Attribute | Type | Rule |
| --- | --- | --- |
| credential_id | fk(CRD-E02) | |
| from_status?, to_status | as CRD-E02 | |
| reason_class? | enum(error, criteria_not_met, misconduct, issuer_request, holder_request, source_withdrawn, key_compromised) | P3 |
| reason_text? | text(1000) | P3; holder, issuer and staff only |
| actor_id? | ref(IDN-E01) | Empty for jobs |
| effective_at | timestamptz | |
| holder_notified_at? | timestamptz | Before other notices |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Credential |
| Indexes | `(credential_id, effective_at)` |
| Life cycle | Append-only |
| Privacy class | P3 |
| Retention | RT-CRED |
| On erasure | DEL-ANON; `reason_text` removed |
| Audit | `credentials.credential.revoke`, `.suspend`, `.reinstate`, `.correct` |

### CRD-E04 VerificationRequest

A person asks an organization to confirm one claim.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| claim_type, claim_id, claim_version | enum(employment, education, licence), uuid, int | Licence: `claim_id` is the profile item (PRO-E04) |
| snapshot | json | Organization name, title, degree or licence name, start and end dates; for a licence also its number (P3) |
| route | enum(platform_org, external_contact, named_manager, documents, hire_on_platform) | |
| verifier_org_id? | ref(ORG-E01) | |
| contact? | text(254) | P4; removed 30 days after closing |
| contact_check | enum(not_needed, waiting, approved, refused) | Staff check of the domain |
| contact_refusal? | enum(wrong_person, do_not_contact) | Set by the contact without an account. A one-way hash of the address is then kept apart from the request, survives its deletion and is checked before any mail to an outside contact, CAM-P07 included (retention pending counsel confirmation) |
| answer_token_hash? | text(64) | Single use |
| consent_id | ref(IDN-E10) | Purpose `verification` |
| document_refs | ref(PLT-E07)[] | Removed 30 days after the decision |
| sent_at?, due_at? | timestamptz | 14 days (config) |
| reminders_sent | int | 0 to 2 |
| status | enum(sent, confirmed, confirmed_with_changes, declined, unable, expired, cancelled, in_document_review, document_reviewed, contact_unusable) | |
| changes_accepted_at?, accepted_claim_version? | timestamptz, int | Set by CRD-P28 `accept-changes` |

| Aspect | Value |
| --- | --- |
| Unique | One open request per claim |
| Relationships | Results |
| Indexes | `(verifier_org_id, status, due_at)`; `(account_id, status)` |
| Life cycle | Verification request diagram |
| Privacy class | P3; contact and documents P4 |
| Retention | 24 months after closing |
| On erasure | DEL-ERASE |
| Audit | `credentials.verification.requested` |

### CRD-E05 VerificationResult

The answer. Several can exist if a verifier corrects itself; the latest counts.

| Attribute | Type | Rule |
| --- | --- | --- |
| request_id | fk(CRD-E04) | |
| outcome | enum(confirmed, confirmed_with_changes, declined, unable, document_reviewed) | |
| changed_fields? | json | Only listed fields |
| confirmed_skills | uuid[] | From the claim's skills |
| private_reason? | text(500) | P3; only the person and staff |
| tie | enum(none, family, money) | Declared with every answer. Not `none`: the answer gives no evidence while another member can answer, otherwise at most E1 |
| answered_by?, answered_role? | ref(IDN-E01), text(80) | |
| verifier_org_id? | ref(ORG-E01) | |
| valid_until? | date | Licences |
| replaces_id? | fk(CRD-E05) | |
| quality_review? | json | For a sampled staff decision: `reviewer_id` (not the first decider), `own_result`, `agrees`, `at` |

| Aspect | Value |
| --- | --- |
| Unique | One current result per request |
| Relationships | Request, disputes |
| Indexes | `answered_by` (to find unusual volume) |
| Life cycle | Current → replaced |
| Privacy class | P3 |
| Retention | Confirmations RT-ACC; others 24 months |
| On erasure | DEL-ERASE |
| Audit | `credentials.verification.answered` |

### CRD-E06 IdentityCheck

The result of a check by an outside provider.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| provider, provider_ref | text(40), text(100) | |
| consent_id | ref(IDN-E10) | |
| method | enum(document_automatic, document_video, official_token) | |
| document_country? | country | No type, number or image |
| name_match? | enum(match, partial, no_match) | |
| legal_name? | text(160) | Name on the document, encrypted. Erased when `name_match` is decided, and at the latest 30 days after the check started (config; period to be confirmed by counsel) |
| is_adult? | bool | |
| repeated_person | bool | Provider's mark; opens a case |
| decided_by? | ref(IDN-E01) | Exceptions |
| checked_at?, expires_at? | timestamptz | 24 months (config) |
| status | enum(started, with_provider, needs_review, passed, failed, cancelled, expired) | |

| Aspect | Value |
| --- | --- |
| Unique | `(provider, provider_ref)`; one `passed` per account |
| Relationships | Account |
| Indexes | `(account_id, status)`; `expires_at` |
| Life cycle | Identity check diagram |
| Privacy class | P4 |
| Retention | Until expiry or withdrawal, plus 30 days; failures 90 days |
| On erasure | DEL-ERASE, and an erasure request to the provider |
| Audit | `credentials.identity_check.decide` |

### CRD-E07 CredentialShare

A link that the holder controls.

| Attribute | Type | Rule |
| --- | --- | --- |
| credential_id | fk(CRD-E02) | |
| share_code | text(26) | 128 random bits |
| note? | text(80) | Seen by the holder only |
| expires_on | date | 1 day to 24 months |
| stopped_at? | timestamptz | |
| open_count, last_opened_at? | int, timestamptz | Without the holder's own visits |
| known_openers | child table | `account_id`, `opened_at`; signed-in people only, for CRD-B22 |

| Aspect | Value |
| --- | --- |
| Unique | `share_code` |
| Relationships | Credential |
| Indexes | `(credential_id, stopped_at)` |
| Life cycle | Open → stopped or ended |
| Privacy class | P2 |
| Retention | 12 months after ending |
| On erasure | DEL-ERASE; as opener, row removed |
| Audit | None |

### CRD-E08 CredentialDispute

Someone contests a status or an answer.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| subject_type, subject_id | enum(credential, verification_result), uuid | |
| wrong_part | enum(name, dates, title, status, answer, not_mine) | |
| statement | text(3000) | 30 or more |
| file_refs | ref(PLT-E07)[] | Up to 5 |
| issuer_org_id?, issuer_answer? | ref(ORG-E01), text(2000) | |
| issuer_due_at | timestamptz | 10 working days (config) |
| decided_by? | ref(IDN-E01) | Not an earlier actor |
| decision? | enum(corrected, upheld, rejected) | `upheld`: the holder is right and the action is reversed by a new credential |
| decision_reason? | text(2000) | |
| status | enum(with_issuer, with_platform, resolved, withdrawn) | |

| Aspect | Value |
| --- | --- |
| Unique | One open dispute per person and subject |
| Relationships | Credential or result |
| Indexes | `(issuer_org_id, status, issuer_due_at)`; `(status, created_at)` |
| Life cycle | Dispute diagram |
| Privacy class | P3 |
| Retention | RT-TRS |
| On erasure | DEL-KEEP until closed, then DEL-ERASE |
| Audit | `credentials.dispute.decide` |

### CRD-E09 IssuerKey

A public signing key of an issuer. Added to the register because old signatures must stay checkable after a key changes.

| Attribute | Type | Rule |
| --- | --- | --- |
| issuer_id | text(300) | Web address or decentralized identifier of the issuer |
| key_ref | text(200) | P4; handle in the key service, never the private key |
| public_key | text(500) | Published |
| algorithm | text(40) | From the supported list in configuration |
| active_from, retired_at? | timestamptz | |
| compromised_from? | timestamptz | |
| status | enum(active, retired, compromised) | |

| Aspect | Value |
| --- | --- |
| Unique | `public_key`; one `active` per issuer and algorithm |
| Relationships | Credentials |
| Indexes | `(org_id, status)` |
| Life cycle | active → retired or compromised; retired → compromised |
| Privacy class | P0 for the public part, P4 for `key_ref` |
| Retention | As long as any credential signed with it |
| On erasure | Not personal |
| Audit | `credentials.signing_key.rotate` |

### ASM-E15 QuestionReport

A test taker's report of a faulty question.

| Attribute | Type | Rule |
| --- | --- | --- |
| attempt_id | fk(ASM-E06) | Never shown to graders as identity |
| item_key, question_version_id | text, ref | |
| text | text(1000) | |
| status | enum(open, handled) | |
| handled_by?, note? | ref(IDN-E01), text(500) | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Attempt, question version |
| Indexes | `(question_version_id, status)` |
| Life cycle | open → handled |
| Privacy class | P2 |
| Retention | As the attempt |
| On erasure | As the attempt |
| Audit | None |

### CRD-E10 BulkCredentialAction

A bulk revocation that waits for a second person.

| Attribute | Type | Rule |
| --- | --- | --- |
| org_id | ref(ORG-E01) | |
| credential_ids | ref(CRD-E02)[] | 51 to 1,000 |
| reason_class, reason | enum, text(1000) | |
| requested_by, second_person | ref(IDN-E01) | Never the same person |
| state | enum(pending, approved, refused, expired) | Expires after 7 days (config) |
| decided_at? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | One pending action per credential |
| Relationships | Credentials |
| Indexes | `(org_id, state)` |
| Life cycle | pending → approved, refused or expired |
| Privacy class | P2 |
| Retention | RT-AUD |
| On erasure | DEL-KEEP |
| Audit | `credentials.credential.revoke` |
