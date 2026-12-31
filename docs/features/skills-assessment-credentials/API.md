# API and events: skills, assessment and credentials

Operations and events of SKL, ASM and CRD. Style, headers, access codes, errors, rate classes and the event envelope are in the [API specification](../../02-architecture/API_SPECIFICATION.md) and are not repeated. Attribute types and limits are in the [data part](DATA.md); a request column names an attribute without its type when they are the same. "V" means that the operation needs `If-Match`. Paths omit `/v1`.

**Independent instructors.** Operations under `/orgs/{orgId}/` for questions, assessments, assignments, grading, integrity and analytics are also served under `/me/authoring/…` for a person with the `instructor` capability, limited to their own records.

## SKL — Operations

| ID | Method and route | Purpose | Access | Request | Success | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SKL-P01 | GET /public/skills | Search skills | PUB | `q` 2 to 80, `lang`, `kind`, `limit` ≤ 20. Sort: relevance | 200 list of `id`, `slug`, `name`, `kind`, `disambiguation` | — | RL-SEARCH |
| SKL-P02 | GET /public/skills/{skillId} | One skill; old IDs and slugs resolve | PUB | `lang` | 200 skill, relations, source; `resolved_from` when replaced | — | RL-READ |
| SKL-P03 | POST /me/skill-proposals | Propose a term | USR | `original_wording` 2 to 80, `kind`, `near_skill_id`? | 201 proposal | 409 `duplicate` with the existing skill | RL-WRITE |
| SKL-P04 | GET /public/role-profiles | Search roles | PUB | `q`, `lang`. Sort: relevance, `name` | 200 list | — | RL-SEARCH |
| SKL-P05 | GET /public/role-profiles/{roleProfileId} | Requirement map | PUB | `country`; signed in: `compare=me` | 200 requirements, `observed` or its reason for absence, own `proof_level` per skill | — | RL-READ |
| SKL-P06 | GET /me/skills | Own skills and suggestions | USR | `remap_state`, `proof_level`, `status`. Sort: `position`, `name`, `freshness_basis_on` | 200 list and `suggestions` | — | RL-READ |
| SKL-P07 | POST /me/skills | Add a skill | USR:`skills.person_skill.manage` | `skill_id`, `claimed_level`, `years_used`?, `last_used_year`?, `visibility`? | 201 person skill | 409 `duplicate`; 422 `rule_violated` SKL-B07 | RL-WRITE, IK |
| SKL-P08 | PATCH /me/skills/{personSkillId} | Change level, order, visibility, notices | USR:`skills.person_skill.manage` OWN | Any editable attribute; `position`; `renewal_notice` | 200 | 412 | RL-WRITE, V |
| SKL-P09 | DELETE /me/skills/{personSkillId} | Remove from the record | USR:`skills.person_skill.manage` OWN | — | 204 | — | RL-WRITE, V |
| SKL-P10 | GET /me/evidence | Own ledger | USR | `skill_id`, `status`, `level`, `source_type`. Sort: `occurred_on`, `valid_until` | 200 list | — | RL-READ |
| SKL-P11 | GET /me/evidence/{evidenceId} | One proof with conditions, history, dispute path, renewal options | USR OWN | — | 200 | — | RL-READ |
| SKL-P12 | PATCH /me/evidence/{evidenceId} | Choose who sees details | USR OWN | `detail_visibility` | 200 | — | RL-WRITE, V |
| SKL-P13 | POST /me/evidence/{evidenceId}/contest | Open the right dispute path | USR OWN | `reason` 30 to 3,000 | 201 `path` (dispute, regrade or report) and its ID | 409 already open | RL-WRITE, IK |
| SKL-P14 | GET /people/{accountId}/skills | Skills and proof that the viewer may see | USR; `ORG:skills.evidence.read` for shared evidence | `application_id`? shows frozen and present state | 200 list | — | RL-READ |
| SKL-P15 | POST /me/skills/{personSkillId}/remap | Choose after a split | USR:`skills.person_skill.manage` OWN | `skill_ids` 0 to 10 of the targets; empty keeps the old skill | 200 resulting skills | 409 no choice waiting | RL-WRITE, IK |
| SKL-P16 | POST /me/endorsements | Offer an endorsement | USR:`skills.endorsement.create` | `subject_account_id`, `skill_id`, `context_type`, `context_id`, `relationship`, `observed_level`?, `statement` 30 to 500, `request_id`? | 201 with `resulting_level` | 403 not connected or age rule; 422 SKL-B15 | RL-OUT, IK |
| SKL-P17 | POST /me/endorsement-requests | Ask up to 5 people | USR | `skill_id`, context, `endorser_ids` 1 to 5, `message`? ≤ 300 | 201 list | 429 weekly limit | RL-OUT, IK |
| SKL-P18 | POST /me/endorsements/{endorsementId}/respond; `GET /me/endorsements` lists requests received, endorsements to accept, asked and given | Accept or decline | USR PTY | `answer` enum(accept, decline) | 200 | 409 | RL-WRITE |
| SKL-P19 | DELETE /me/endorsements/{endorsementId} | Endorser withdraws or subject removes | USR PTY | — | 204 | — | RL-WRITE |
| SKL-P20 | GET /orgs/{orgId}/role-profiles | Organization's profiles | ORG member | `status`, `q`. Sort: `name`, `updated_at` | 200 list | — | RL-READ |
| SKL-P21 | POST /orgs/{orgId}/role-profiles | Create or copy | `ORG:skills.role_profile.manage` | `names`, `description`, `requirements`, `based_on_id`? | 201 | 422 over 8 must-have | RL-WRITE, IK, `skills.role_profile.change` |
| SKL-P22 | PATCH /orgs/{orgId}/role-profiles/{roleProfileId} | Edit, activate, retire | `ORG:skills.role_profile.manage` | Editable attributes, `status` | 200 | 412 | RL-WRITE, V, `skills.role_profile.change` |
| SKL-P23 | POST /orgs/{orgId}/requirement-suggestions | Skills named in a post text | `ORG:skills.role_profile.manage` | `text` ≤ 20,000, `lang` | 200 `skill_id`, matched words, `method` enum(name_match, ai) | 502 falls back to name match | RL-HEAVY |
| SKL-P24 | GET /public/skill-demand | Demand figures | PUB summary; USR filters; CSV: ORG or STF:`skills.demand.read`, and an organization needs the entitlement | `skill_id`, `role_profile_id`, `country`, `region`, `month_after`, `month_before`, `format` enum(json, csv) | 200 cells with `confidence`, counts, method | 403 for CSV without the permission; 402 for CSV without the entitlement | RL-SEARCH |
| SKL-P25 | GET /staff/taxonomy/releases | List releases | `STF:skills.taxonomy.manage` | `status`. Sort: `number` | 200 list | — | RL-READ |
| SKL-P26 | POST /staff/taxonomy/releases | Open a draft | `STF:skills.taxonomy.manage` | `kind`, `notes` | 201 | 409 an open draft of the kind exists | RL-WRITE, IK |
| SKL-P27 | PATCH /staff/taxonomy/releases/{releaseId}/changes | Add, edit, remove changes | `STF:skills.taxonomy.manage` | `upsert` ≤ 500, `remove` ids | 200 with checks | 422 loop or duplicate name | RL-WRITE, V |
| SKL-P28 | POST /staff/taxonomy/releases/{releaseId}/submit | Send to review | `STF:skills.taxonomy.manage` | — | 200 | 409 impact older than 24 hours | RL-WRITE, `skills.taxonomy.submit` |
| SKL-P29 | POST /staff/taxonomy/releases/{releaseId}/approve | Approve or return | `STF:skills.taxonomy.publish` +SU | `decision` enum(approve, return), `comment` | 200 | 403 author of a change | RL-WRITE, `skills.taxonomy.approve` |
| SKL-P30 | POST /staff/taxonomy/releases/{releaseId}/publish | Publish and start remapping | `STF:skills.taxonomy.publish` +SU | `publish_at`? | 202 operation | 409 not approved | RL-WRITE, IK, `skills.taxonomy.publish` |
| SKL-P31 | GET /staff/taxonomy/releases/{releaseId}/impact | Impact and remap progress | `STF:skills.taxonomy.manage` | `refresh` bool | 200, or 202 while computing | — | RL-HEAVY |
| SKL-P32 | GET /staff/taxonomy/proposals | Proposal queue | `STF:skills.taxonomy.manage` | `kind`. Sort: `proposal_count`, `created_at` | 200 list | — | RL-READ |
| SKL-P33 | POST /staff/taxonomy/proposals/{skillId}/decide | Accept into a draft, map or reject | `STF:skills.taxonomy.manage` | `decision` enum(add, synonym_of, reject), `target_id`?, `reason` | 200 | — | RL-WRITE |
| SKL-P34 | POST /staff/evidence/{evidenceId}/revoke | Revoke for a policy reason | `STF:skills.evidence.revoke` +SU | `reason_class`, `reason` 20 to 1,000, `case_id` | 202 waits for the second person | 409 | RL-WRITE, `skills.evidence.revoke` |

### SKL — Examples

**SKL-P07 Add a skill.** `POST /v1/me/skills`

```json
{ "skill_id": "01932b10-7c1e-7a55-9d02-5d3f1c1b0a01", "claimed_level": 2, "years_used": 3, "last_used_year": 2026, "visibility": "recruiters" }
```

```json
{
  "id": "01932b11-02aa-7c10-8f00-6a1d2f9e7b10",
  "skill": { "id": "01932b10-7c1e-7a55-9d02-5d3f1c1b0a01", "slug": "sql", "name": "SQL" },
  "claimed_level": 2, "years_used": 3, "last_used_year": 2026,
  "proof_level": "E0", "freshness": "recent", "freshness_basis_on": "2026-12-31",
  "visibility": "recruiters", "remap_state": "none", "evidence_count": 0, "version": 1
}
```

**SKL-P11 Read one proof.** `GET /v1/me/evidence/{evidenceId}` has no body.

```json
{
  "id": "01932c40-1b1b-7def-a001-0c9d8e7f6a55",
  "subject_kind": "skill",
  "skill": { "id": "01932b10-7c1e-7a55-9d02-5d3f1c1b0a01", "name": "SQL" },
  "level": "E3", "achieved_level": 2,
  "source": { "type": "credential", "id": "01932c3f-aaaa-7000-8000-1f2e3d4c5b6a", "issuer_name": "TalentSphere" },
  "conditions": ["timed", "monitoring_standard", "ai_none"],
  "occurred_on": "2027-03-02", "valid_until": "2029-03-02",
  "status": "active", "detail_visibility": "only_me",
  "contest_path": "regrade", "renewal_options": [],
  "history": [{ "status": "active", "at": "2027-03-02T10:12:04Z" }]
}
```

**SKL-P30 Publish a release.** `POST /v1/staff/taxonomy/releases/{releaseId}/publish` with `{ "publish_at": null }`

```json
{ "operation_id": "01932d00-3333-7bbb-8ccc-000000000001", "status": "queued", "progress": { "remap_total": 18250, "remap_done": 0 }, "result_ref": "/v1/staff/taxonomy/releases/01932cff-0000-7000-8000-000000000009", "error": null }
```

### SKL — Events

Every payload also has `account_id` where a person is the subject.

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| SKL-V01 | `skills.evidence.recorded` | Evidence becomes active for the first time or again | `evidence_id`, `person_skill_id`?, `subject_kind`, `skill_id`?, `claim_type`?, `claim_id`?, `level`, `source_type`, `occurred_on`, `valid_until`?, `highest_valid_level`, `reinstated` bool | CAR recomputes gaps; PRO shows the claim mark; REC updates evidence shown in open applications only if the candidate shared it; PLT updates search | Ordered per evidence |
| SKL-V02 | `skills.evidence.revoked` | Evidence is revoked, or its person is erased | `evidence_id`, `person_skill_id`?, `skill_id`?, `old_level`, `highest_valid_level`, `reason_class`, `effective_at` | All drop it from views; REC marks "Changed since application" on open applications; JOB recomputes fit | Never dropped as old; a revocation wins over any earlier event |
| SKL-V03 | `skills.person_skill.changed` | A skill is added, changed or removed, or its proof level or freshness changes | `person_skill_id`, `skill_id`, `change` enum(added, changed, removed, merged), `claimed_level`, `proof_level`, `freshness` | CAR updates gaps; PLT updates the index with access rules | Changes within 10 seconds are joined |
| SKL-V04 | `skills.taxonomy.released` | A release is published | `release_id`, `number`, `mappings` [{`type`, `from_id`, `to_ids`}], `mappings_ref` when over 500 | Each user of the taxonomy remaps its references by SKL-B04 and reports progress | Processed in number order; a consumer that misses a number loads it first |
| SKL-V05 | `skills.evidence.status_changed` | Evidence is suspended, expired or superseded | `evidence_id`, `person_skill_id`?, `skill_id`?, `status` enum(suspended, expired, superseded), `superseded_by_id`?, `highest_valid_level` | CAR, PRO, REC, JOB, PLT show the new state | Addition to the register: expiry and suspension are not revocations and must not be told as such |

## ASM — Operations

| ID | Method and route | Purpose | Access | Request | Success | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ASM-P01 | GET /orgs/{orgId}/questions | Search the bank | `ORG:assessment.question.read` | `type`, `skill_id`, `difficulty`, `pool`, `status`, `author_id`, `q`. Sort: `updated_at`, `serving_count` | 200 list without keys | — | RL-SEARCH |
| ASM-P02 | POST /orgs/{orgId}/questions | Create with a first draft, or a new draft version of an existing question | `ORG:assessment.question.manage` | `type`, `pool`, version attributes; or `from_question_id` | 201 | — | RL-WRITE, IK |
| ASM-P03 | GET /orgs/{orgId}/questions/{questionId} | Question, versions, key | `ORG:assessment.question.read` | `version`? | 200 | — | RL-READ; reading validation keys is logged |
| ASM-P04 | PATCH /orgs/{orgId}/question-versions/{versionId} | Edit a draft | `ORG:assessment.question.manage` | Version attributes | 200 | 409 approved: start a new version with ASM-P02 | RL-WRITE, V |
| ASM-P05 | POST /orgs/{orgId}/question-versions/{versionId}/submit | Check and send to review | `ORG:assessment.question.manage` | — | 202 operation (runs the solution) | 422 failing test named | RL-HEAVY |
| ASM-P06 | POST /orgs/{orgId}/question-versions/{versionId}/review | Approve or ask for changes | `ORG:assessment.question.approve` | `decision` enum(approve, changes), `notes` ≤ 4,000 | 200 | 403 editor of the version | RL-WRITE, `assessment.question.approve` |
| ASM-P07 | POST /orgs/{orgId}/questions/{questionId}/retire | Retire or mark compromised | `ORG:assessment.question.approve` | `kind` enum(retired, compromised), `reason` 20 to 1,000 | 200 with `affected_attempts` | — | RL-WRITE, `assessment.question.retire` |
| ASM-P08 | POST /orgs/{orgId}/question-imports | Import drafts | `ORG:assessment.question.manage` | `file_id`, `format` enum(csv, qti3) | 202 operation; report by row | 422 over 1,000 rows | RL-HEAVY, IK |
| ASM-P09 | GET /public/runtimes | Languages, versions, limits | PUB | — | 200 list | — | RL-READ |
| ASM-P10 | POST /me/execution-jobs | Run or submit code | USR | `caller_type`, `caller_id`, `runtime_key`, `files` [{`name`, `content`}], `kind`, `stdin`? ≤ 64 KB | 202 job | 409 attempt closed; 413; 422 runtime not allowed | RL-HEAVY, IK |
| ASM-P11 | GET /me/execution-jobs/{jobId} | State and outcomes | USR OWN | — | 200; hidden tests only as counts | — | RL-READ |
| ASM-P12 | POST /me/execution-jobs/{jobId}/cancel | Stop a run | USR OWN | — | 200 | 409 finished | RL-WRITE |
| ASM-P13 | GET /public/practice-problems | Library | PUB; own state when signed in | `skill_id`, `type`, `difficulty`, `state`, `lang`, `minutes_max`, `q`. Sort: relevance, `difficulty`, `newest` | 200 list with `reason` for suggestions | — | RL-SEARCH |
| ASM-P14 | GET /public/practice-problems/{questionId} | Problem without key | PUB | `runtime_key`? | 200 | 404 while in a live contest | RL-READ |
| ASM-P15 | PUT /me/practice-progress/{questionId} | Save a draft, take a hint, show the solution | USR | `draft`?, `action`? enum(next_hint, show_solution) | 200 progress, `hint` or `solution` | — | RL-WRITE |
| ASM-P16 | POST /me/practice-progress/{questionId}/submissions | Check an answer | USR | `answer` or `job_id` | 200 outcome by category | — | RL-WRITE, IK |
| ASM-P17 | GET /me/practice-progress | Own progress | USR | `state`, `skill_id`. Sort: `updated_at` | 200 list | — | RL-READ |
| ASM-P18 | GET /orgs/{orgId}/assessments | List tests | `ORG:assessment.definition.read` | `purpose`, `status`, `q`. Sort: `title`, `updated_at` | 200 list | — | RL-READ |
| ASM-P19 | POST /orgs/{orgId}/assessments | Create or copy | `ORG:assessment.definition.manage` | `purpose`, `title`, `copy_from_id`? | 201 with draft version | — | RL-WRITE, IK |
| ASM-P20 | PATCH /orgs/{orgId}/assessment-versions/{versionId} | Edit a draft | `ORG:assessment.definition.manage` | Version attributes | 200 | 409 published | RL-WRITE, V |
| ASM-P21 | POST /orgs/{orgId}/assessment-versions/{versionId}/validate | Check and preview | `ORG:assessment.definition.manage` | `trial` bool | 200 `errors`, `warnings`, length, skills; trial attempt ID | — | RL-HEAVY |
| ASM-P22 | POST /orgs/{orgId}/assessment-versions/{versionId}/publish | Publish | `ORG:assessment.definition.publish` | `acknowledge_warnings` codes; `second_person_id` for platform exams (holds the same permission, not the requester) | 200; 202 for platform exams, waits for the named second person (ASM-P72) | 409 not validated | RL-WRITE, `assessment.definition.publish` |
| ASM-P72 | POST /orgs/{orgId}/assessment-versions/{versionId}/publish-approval | The named second person approves or refuses a platform exam | `ORG:assessment.definition.publish` +SU | `decision` enum(approve, refuse), `reason`? ≤ 1,000 | 200; approve publishes | 403 requester or not the named person; 409 decided, expired or draft changed | RL-WRITE, IK, `assessment.definition.publish` |
| ASM-P23 | POST /orgs/{orgId}/assessments/{assessmentId}/retire | Stop new use | `ORG:assessment.definition.manage` | `reason` | 200 | — | RL-WRITE, `assessment.definition.retire` |
| ASM-P24 | POST /orgs/{orgId}/assessment-assignments | Assign people or a group | `ORG:assessment.assignment.create` | `assessment_id`, `account_ids` ≤ 500 or `group_ref`, `origin_type`, `origin_id`?, `opens_at`, `closes_at`?, `attempts_allowed` 1 to 5, `message`? | 201, or 202 over 100 people; `created`, `already_assigned` | 422 window shorter than the test | RL-OUT, IK, `assessment.assignment.create` |
| ASM-P25 | GET /orgs/{orgId}/assessment-assignments | State of assignments | `ORG:assessment.attempt.read` | `assessment_id`, `origin_id`, `status`. Sort: `closes_at`, `submitted_at` | 200 list; no adjustment data | — | RL-READ |
| ASM-P26 | PATCH /orgs/{orgId}/assessment-assignments/{assignmentId} | Extend, reopen, change attempts, cancel, credit or void; answer a time request | `ORG:assessment.assignment.create` | `opens_at`, `closes_at`, `attempts_allowed`, `status` cancelled, or assigned with a new `closes_at` to reopen an expired one; `reason` 10 to 500 for every change; `time_request_id`? with `answer` enum(granted, refused); `incident_minutes`? with `attempt_id`, allowed while the attempt runs; `void_attempt_id`? with `reason`, only after the attempt ended and only for a recorded technical fault; a voided attempt does not count toward `attempts_allowed` | 200; the taker gets a notice with the new date or state and the reason | 409 attempt running | RL-WRITE, V, audit as ASM-P24 |
| ASM-P27 | GET /me/assessment-assignments | Own tests | USR | `status`, `purpose`. Sort: `closes_at` | 200 list with conditions | — | RL-READ |
| ASM-P28 | POST /me/assessment-assignments/{assignmentId}/attempts | Accept conditions, or decline | USR OWN | `action` enum(accept, decline), `conditions_version`, `recording_consent`? | 201 attempt `ready`, or 200 declined | 409 no attempt left; 403 identity check needed | RL-WRITE, IK |
| ASM-P68 | POST /me/assessment-assignments/{assignmentId}/time-requests | Ask the assigner for more time or a reopening | USR OWN | `text` 10 to 1,000, `until`? | 201 | 409 one open, completed or cancelled | 3 per assignment, IK |
| ASM-P69 | POST /me/assessment-assignments/{assignmentId}/window-appeal | Appeal a window moved under ASM-F06.R14 | USR OWN, `assessment.appeal.create` | `reason` 30 to 3,000 | 201 with due date | 409 no move, over 14 days or used | RL-WRITE, IK |
| ASM-P70 | POST /orgs/{orgId}/assessment-assignments/{assignmentId}/window-appeal/decision; staff host for platform and hiring tests | Decide, never by the person who moved the window or decided the adjustment | `ORG:assessment.appeal.decide` or `STF:assessment.appeal.decide` +SU | `outcome` enum(upheld, changed), `answer`, `closes_at`? | 200 | 403 same person | RL-WRITE, IK, `assessment.appeal.decide` |
| ASM-P29 | POST /me/attempts/{attemptId}/start | Start the clock | USR OWN | `client` capability report | 200 `deadline_at`, first section | 409 window closed | RL-WRITE, IK |
| ASM-P30 | GET /me/attempts/{attemptId} | Paper, saved answers, time | USR OWN | `take_over` bool | 200 `server_now`, `deadline_at`, items of open sections, answers | 409 `session_elsewhere` | RL-READ |
| ASM-P31 | PUT /me/attempts/{attemptId}/responses/{itemKey} | Save one answer | USR OWN | `client_seq`, `answer`, `flagged` | 200 `saved_at`, `client_seq` | 409 `attempt_closed`, `session_elsewhere`; 413 | 120 per minute |
| ASM-P32 | POST /me/attempts/{attemptId}/heartbeat | Session, time and allowed signals | USR OWN | `session_key`, `signals` ≤ 50 [{`kind`, `at`, `duration_ms`, `item_key`}] | 200 `server_now`, `deadline_at`, `notices` | 422 signal not in the mode | 6 per minute |
| ASM-P33 | POST /me/attempts/{attemptId}/submit | Submit | USR OWN | `ai_use_statement`? | 200 receipt; a repeat returns the same receipt | — | RL-WRITE, IK |
| ASM-P66 | POST /me/attempts/{attemptId}/question-reports | Report a faulty question; the clock keeps running | USR OWN | `item_key`, `text` 10 to 1,000 | 201 | 409 attempt not running | RL-WRITE, IK |
| ASM-P67 | GET /orgs/{orgId}/question-reports; `POST /orgs/{orgId}/question-reports/{reportId}/handled` | Authors and graders read reports and mark them handled | `ORG:assessment.question.read` or `ORG:assessment.attempt.grade` | `question_version_id`, `status`; `note`? ≤ 500 | 200; graders see no taker identity | 404 | RL-READ; RL-WRITE |
| ASM-P34 | GET /me/attempts/{attemptId}/result | Own result | USR OWN | — | 200 result, or `state` waiting or on_hold with the reason and date | — | RL-READ |
| ASM-P35 | GET /orgs/{orgId}/grading-queue | Items to grade | `ORG:assessment.attempt.grade` | `assessment_id`, `type`, `round`. Sort: `submitted_at` | 200 list with blind labels | — | RL-READ |
| ASM-P36 | POST /orgs/{orgId}/evaluations/{evaluationId}/scores | Score an item or declare a conflict | `ORG:assessment.attempt.grade` | `item_key`, `criteria` [{`id`, `points`}], `comment`?, `comments_pinned`?, `conflict`? bool | 200 next state | 409 taken by another grader; 422 comment missing | RL-WRITE, V, `assessment.attempt.grade` |
| ASM-P37 | POST /orgs/{orgId}/evaluations/{evaluationId}/finalize | Finish, and release if allowed | `ORG:assessment.attempt.grade`; release needs `assessment.result.release` | `release` bool, `request_id`?, `answer`? (an unchanged score is answered with a reason) | 200 | 409 open item or review | RL-WRITE, IK, `assessment.result.release` |
| ASM-P38 | POST /orgs/{orgId}/assessment-versions/{versionId}/regrade | Correct a key for all | `ORG:assessment.definition.publish` +SU | `question_version_id`, `new_key` or `exclude_item`, `reason`, `preview` bool | 200 preview with counts; 202 run | — | RL-HEAVY, IK, `assessment.attempt.regrade` |
| ASM-P39 | POST /me/attempts/{attemptId}/regrade-request | Ask for a check | USR OWN | `item_key`?, `reason` 30 to 2,000 | 201 with due date | 409 over 14 days or open | RL-WRITE, IK |
| ASM-P71 | POST /me/attempts/{attemptId}/grading-remedy | Choose after a second missed grading date | USR OWN | `choice` enum(refund, free_retake) | 200; refund asks PAY to refund the exam order in full; free_retake opens an assignment that does not count in ASM-B18 | 409 not offered or already chosen; 422 refund without a paid order | RL-WRITE, IK |
| ASM-P40 | GET /orgs/{orgId}/attempts/{attemptId}/result | Result for the organization that assigned it | `ORG:assessment.attempt.read` | — | 200 outcome, sections, skill results, answers if hiring needs them; or `on_hold`, `not_available` | — | RL-READ; reading is logged |
| ASM-P41 | GET /public/validation-exams | Exams and outlines | PUB | `skill_id`, `form`, `q` | 200 list with price, conditions, own next date | — | RL-READ |
| ASM-P42 | POST /me/validation-exams/{assessmentId}/bookings | Book an exam | USR | `form` enum(standard, controlled), `starts_at`, `order_id`? | 201 assignment | 402; 403 identity check; 422 ASM-B18 with `next_date` | RL-WRITE, IK |
| ASM-P73 | POST /me/validation-exams/bookings/{assignmentId}/change | Cancel or move a booking, once, up to 48 hours (config) before the start | USR OWN | `action` enum(cancel, move), `starts_at` for move | 200; cancel refunds the order in full and uses no attempt; move uses no attempt | 409 inside 48 hours or already changed once | RL-WRITE, IK |
| ASM-P43 | GET /orgs/{orgId}/integrity-reviews | Queue | `ORG:assessment.integrity.read` | `status`, `assessment_id`. Sort: `explanation_due_at` | 200 list | — | RL-READ |
| ASM-P44 | GET /orgs/{orgId}/integrity-reviews/{reviewId} | Case with signals and causes | `ORG:assessment.integrity.read` | — | 200; recordings by short-lived address | 403 grader or author | RL-READ; logged |
| ASM-P45 | POST /orgs/{orgId}/integrity-reviews/{reviewId}/decide | Ask, close or decide | `ORG:assessment.integrity.decide`; appeal: `assessment.appeal.decide` | `action` enum(ask, no_action, clear, uphold, offer_retake), `points`, `reason` 50 to 2,000 | 200 | 403 decided before; 409 explanation period open | RL-WRITE, IK, `assessment.integrity.decide` |
| ASM-P46 | POST /me/integrity-reviews/{reviewId}/explanation | Explain | USR OWN | `explanation` ≤ 3,000, `file_ids` ≤ 5 | 200 | 409 closed | RL-WRITE, IK |
| ASM-P47 | POST /me/integrity-reviews/{reviewId}/appeal | Appeal | USR OWN | `reason` 30 to 3,000 | 201 with due date | 409 over 14 days or used | RL-WRITE, IK |
| ASM-P48 | GET /me/integrity-reviews/{reviewId} | Own case in plain words | USR OWN | — | 200 | — | RL-READ |
| ASM-P49 | GET /me/accommodations | Own adjustments | USR | — | 200 list | — | RL-READ |
| ASM-P50 | POST /me/accommodations | Ask, or end one with `status` ended; also answer a question | USR | `kind`, `scope`, `assignment_id`?, `extra_percent`?, `need_statement`?, `request_id`?, `answer`?, `org_id`? | 201 `granted` or `requested` | 409 attempt running | RL-WRITE, IK |
| ASM-P51 | POST /staff/accommodations/{requestId}/decide | Decide for platform and hiring tests | `STF:assessment.adjustment.manage` +SU | `decision` enum(grant, decline, ask), `reason`, `valid_until`? | 200 | — | RL-WRITE, `assessment.adjustment.manage` |
| ASM-P52 | POST /orgs/{orgId}/accommodations/{requestId}/decide; `GET /orgs/{orgId}/accommodations` lists requests to decide, and the staff host has the same read | Decide for an institution's own exams | `ORG:assessment.adjustment.manage`, institutions only | As ASM-P51 | 200 | 403 hiring purpose | RL-WRITE, same audit |
| ASM-P53 | POST /me/mock-interviews | Ask for a partner or simulator | USR, adult | `kind`, `topic`, `language`, `level`, `length_minutes`, `offered_times` 1 to 10, `booking_id`? | 201 room | 403 age or pause | RL-WRITE, IK |
| ASM-P54 | GET /me/mock-interviews; `DELETE /me/mock-interviews/{roomId}` removes the session from the own list and erases the feedback written about the person; feedback the person wrote for a partner stays with the partner, with the author name removed | Own sessions and feedback | USR | `status` | 200 list | — | RL-READ |
| ASM-P55 | POST /me/mock-interviews/{roomId}/join | Confirm, join or cancel | USR PTY | `action` enum(confirm, join, cancel) | 200 connection token of 5 minutes | 409 | RL-WRITE |
| ASM-P56 | POST /me/mock-interviews/{roomId}/feedback | Give feedback | USR PTY | `understanding`, `approach`, `explaining`, `next_step` 20 to 2,000 each | 201 | 409 given | RL-WRITE |
| ASM-P57 | POST /orgs/{orgId}/interview-rooms | Create for an interview | `ORG:assessment.interview_room.host` | `interview_id`, `question_ids` ≤ 10, `runtime_keys` | 201 room and trial room | 409 exists | RL-WRITE, IK |
| ASM-P58 | POST /interview-rooms/{roomId}/join | Join or open the trial | USR PTY | `part`, `trial` bool | 200 connection token, participants | 403 not named; 425 too early | RL-WRITE |
| ASM-P59 | PATCH /orgs/{orgId}/interview-rooms/{roomId}/notes | Private notes | `ORG:assessment.interview_room.host` PTY | `criterion`, `text` ≤ 10,000 | 200 | — | RL-WRITE, V |
| ASM-P60 | POST /orgs/{orgId}/interview-rooms/{roomId}/end | End and hand over | `ORG:assessment.interview_room.host` PTY | — | 200; a repeat has no further effect | — | RL-WRITE, IK, `assessment.interview_room.end` |
| ASM-P61 | GET /me/assessment-history | All own attempts | USR | `purpose`, `status`, `skill_id`. Sort: `started_at` | 200 list | — | RL-READ |
| ASM-P62 | GET /orgs/{orgId}/assessments/{assessmentId}/analytics | Test and item figures | `ORG:assessment.analytics.read` | `version`, `after`, `before` | 200 figures, or `suppressed` with the count needed | — | RL-HEAVY |
| ASM-P63 | GET /staff/execution/health | Queue, pools, outcomes | `STF:assessment.execution.manage` | — | 200 | — | RL-READ |
| ASM-P64 | PUT /staff/execution/runtimes/{runtimeKey} | Add, change, end a runtime | `STF:assessment.execution.manage` +SU | `language`, `version`, `image_digest`, `commands`, `limits`, `support_ends_on`, `status` | 202 waits for the second person | 422 limit over the maximum | RL-WRITE, V, `assessment.execution.change` |
| ASM-P65 | PUT /me/assessment-assignments/{assignmentId}/evidence-consent | Keep or withdraw a hiring result as evidence | USR OWN | `evidence_consent` enum(yes, no) | 200 | 409 result not released; 422 evidence not allowed by the test | RL-WRITE |

**Live connection.** Mock and live rooms use one WebSocket with the 5-minute token. Messages: `edit` (operation on shared text or canvas), `cursor`, `run`, `run_result`, `chat`, `presence`, `question_opened`, `ended`. Private notes never travel on it; they use ASM-P59. After a break the client sends its last operation number and gets what it missed.

### ASM — Examples

**ASM-P29 Start.** `POST /v1/me/attempts/{attemptId}/start` with `{ "client": { "storage": true, "microphone": false } }`

```json
{
  "id": "01940a10-0000-7000-8000-000000000010", "status": "in_progress",
  "server_now": "2027-02-01T10:00:00Z", "deadline_at": "2027-02-01T11:15:00Z",
  "ai_mode": "ai_none", "monitoring_mode": "standard", "session_key": "k7…",
  "sections": [{ "key": "s1", "title": "Queries", "items": [{ "item_key": "s1-1", "type": "sql", "prompt": "List the …", "points": 5, "runtimes": ["sql-standard"] }] }]
}
```

**ASM-P31 Save an answer.** `PUT /v1/me/attempts/{attemptId}/responses/s1-1`

```json
{ "client_seq": 14, "answer": { "files": [{ "name": "answer.sql", "content": "SELECT name FROM city;" }] }, "flagged": false }
```

```json
{ "item_key": "s1-1", "client_seq": 14, "saved_at": "2027-02-01T10:07:21Z" }
```

After the deadline and 30 seconds:

```json
{ "type": "https://docs.talentsphere.example/problems/state-conflict", "title": "Time is over. Your last saved answers were submitted.", "status": 409, "code": "attempt_closed", "request_id": "01940a55-0000-7000-8000-0000000000aa", "submitted_at": "2027-02-01T11:15:31Z" }
```

**ASM-P11 Read a job.** `GET /v1/me/execution-jobs/{jobId}` has no body.

```json
{
  "id": "01940a20-0000-7000-8000-000000000020", "status": "finished", "kind": "submit",
  "runtime": { "key": "python-3", "version": "3.13" },
  "visible_tests": [{ "name": "Sample 1", "outcome": "accepted", "input": "3 4", "expected": "7", "actual": "7", "cpu_ms": 21, "memory_kb": 9120 }],
  "hidden_by_category": [{ "category": "Large inputs", "passed": 3, "total": 5 }],
  "console": "", "console_cut": false
}
```

**ASM-P45 Decide a review.** `POST /v1/orgs/{orgId}/integrity-reviews/{reviewId}/decide`

```json
{ "action": "clear", "points": ["focus_lost"], "reason": "The connection log shows three breaks at the same times. The answers follow the person's own drafts." }
```

```json
{ "id": "01940b00-0000-7000-8000-000000000030", "status": "cleared", "decided_at": "2027-02-05T09:00:00Z", "attempt": { "id": "01940a10-0000-7000-8000-000000000010", "status": "evaluated", "integrity_state": "cleared" } }
```

### ASM — Events

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| ASM-V01 | `assessment.attempt.submitted` | First submission, by person or deadline; not for trial or practice | `attempt_id`, `assignment_id`, `account_id`, `purpose`, `origin_type`, `origin_id`?, `submitted_at`, `submit_reason` | REC shows "Test submitted"; LRN and EVT mark the task as handed in | Once per attempt |
| ASM-V02 | `assessment.attempt.evaluated` | An evaluation is final and no review is open | `attempt_id`, `account_id`, `assessment_version_id`, `purpose`, `outcome`, `conditions` [], `evaluation_version`, `evaluated_at`, `skill_results` [{`skill_id`, `met`, `level`}], `evidence_consent`, `credential_template_id`?, `valid_for_months`?, `origin_type`, `origin_id`? | SKL records evidence for met skills; CRD issues the badge; REC reads the result by ASM-P40; LRN counts it; EVT ranks it; CAR updates the plan | The highest `evaluation_version` wins. Sent again when `evidence_consent` changes. Scores are not in the event. A hiring result carries `released_to_person` |
| ASM-V03 | `assessment.attempt.voided` | A review is upheld, or a technical void | `attempt_id`, `account_id`, `purpose`, `reason` enum(integrity, technical, item_error, withdrawn), `effective_at` | SKL and CRD revoke; REC shows "Result not available"; LRN and EVT remove the result | REC gets `reason` as `not_available`. Never dropped as old |
| ASM-V04 | `assessment.integrity.review_opened` | A review opens | `review_id`, `attempt_id`, `account_id`, `purpose`, `opened_at`, `due_at` | TRS lists it for oversight; REC shows "Result on hold" | Signals and points are never in the event. The end of a review shows as ASM-V02 or ASM-V03 |

## CRD — Operations

| ID | Method and route | Purpose | Access | Request | Success | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CRD-P01 | GET /me/credentials | Wallet | USR | `status`, `origin`, `kind`. Sort: `issued_on`, `expires_on` | 200 list | — | RL-READ |
| CRD-P02 | GET /me/credentials/{credentialId} | Detail with history | USR OWN | — | 200 | — | RL-READ |
| CRD-P03 | POST /me/credentials | Add an uploaded credential | USR | `title`, `issuer_name`, `issued_on`, `expires_on`?, `file_id` or `url` | 201 `unverified` | 422 file not scanned | RL-WRITE, IK |
| CRD-P04 | PATCH /me/credentials/{credentialId} | Hide or show; confirm name | USR OWN | `hidden`?, `printed_name`? before signing | 200 | 409 signed | RL-WRITE, V |
| CRD-P05 | DELETE /me/credentials/{credentialId} | Remove an upload or import | USR OWN | — | 204 | 409 issued credential | RL-WRITE |
| CRD-P06 | POST /me/credentials/{credentialId}/shares | Create a link | USR OWN | `note`?, `expires_on` | 201 `url` | 422 over 20 links | RL-WRITE, IK |
| CRD-P07 | GET /me/credentials/{credentialId}/shares | List links | USR OWN | — | 200 list with `open_count` | — | RL-READ |
| CRD-P08 | DELETE /me/credential-shares/{shareId} | Stop a link | USR OWN | — | 204 | — | RL-WRITE |
| CRD-P09 | GET /me/credentials/{credentialId}/document | PDF with code | USR OWN | `lang` | 200 PDF, or 202 | — | RL-HEAVY |
| CRD-P10 | GET /orgs/{orgId}/credential-templates | List templates | `ORG:credentials.template.read` | `status`, `kind` | 200 list | — | RL-READ |
| CRD-P11 | POST /orgs/{orgId}/credential-templates | Create or copy | `ORG:credentials.template.manage` | Template attributes | 201 | — | RL-WRITE, IK |
| CRD-P12 | PATCH /orgs/{orgId}/credential-templates/{templateId} | Edit a draft or start a new version | `ORG:credentials.template.manage` | Template attributes, `status` retired | 200 | 412 | RL-WRITE, V |
| CRD-P13 | POST /orgs/{orgId}/credential-templates/{templateId}/publish | Publish | `ORG:credentials.template.manage` | — | 200 | 422 GEN-B30 | RL-WRITE, `credentials.template.publish` |
| CRD-P14 | POST /orgs/{orgId}/credentials | Issue one or many | `ORG:credentials.credential.issue` +SU | `template_id`, `recipients` ≤ 100 [{`account_id` or `email`, `printed_name`, `issued_on`}] or `file_id` ≤ 5,000 rows, `preview` bool | 200 preview; 202 operation with report | 422 GEN-B30 | RL-HEAVY, IK, `credentials.credential.issue` |
| CRD-P15 | GET /orgs/{orgId}/credentials | Issued register | `ORG:credentials.credential.read` | `template_id`, `status`, `issued_after`, `issued_before`, `q` name or code. Sort: `issued_on` | 200 list | — | RL-READ |
| CRD-P16 | POST /orgs/{orgId}/credentials/{credentialId}/revoke | Revoke, also a list | `ORG:credentials.credential.revoke` +SU | `reason_class`, `reason` 20 to 1,000, `credential_ids`? ≤ 1,000, `second_person_id` over 50 (holds the same permission, not the requester) | 200; 202 over 50 with `action_id`, waits for the named second person (CRD-P48) | 409 not active | RL-WRITE, IK, `credentials.credential.revoke` |
| CRD-P48 | POST /orgs/{orgId}/credential-bulk-actions/{actionId}/approval | The named second person approves or refuses a waiting bulk revoke | `ORG:credentials.credential.revoke` +SU | `decision` enum(approve, refuse), `reason`? ≤ 1,000 | 200; approve starts the revocation | 403 requester or not the named person; 409 decided or expired | RL-WRITE, IK, `credentials.credential.revoke` |
| CRD-P49 | POST /orgs/{orgId}/credentials/{credentialId}/claim-invitation | Cancel or re-address a credential that awaits claim | `ORG:credentials.credential.issue` +SU | `action` enum(cancel, re_address), `email` for re_address, `reason` 10 to 500 | 200; the old link stops at once; re_address sends a new one | 409 not awaiting claim | RL-OUT, IK, `credentials.credential.issue` |
| CRD-P50 | POST /public/credential-claims/{token}/refuse | Recipient answers "This is not me" | PUB with token | — | 200; invitation void and address erased | 404 | RL-AUTH, IK |
| CRD-P17 | POST /orgs/{orgId}/credentials/{credentialId}/suspend | Put on hold | `ORG:credentials.credential.revoke` +SU | `reason_class`, `reason`, `review_by` ≤ 30 days | 200 | 409 | RL-WRITE, `credentials.credential.suspend` |
| CRD-P18 | POST /orgs/{orgId}/credentials/{credentialId}/reinstate | End a hold | `ORG:credentials.credential.revoke` +SU | `reason` | 200 | 409 revoked | RL-WRITE, `credentials.credential.reinstate` |
| CRD-P19 | POST /orgs/{orgId}/credentials/{credentialId}/correct | Replace with a corrected one | `ORG:credentials.credential.revoke` +SU | `printed_name`?, `issued_on`?, `expires_on`?, `reason` | 201 new credential | 409 superseded | RL-WRITE, IK, `credentials.credential.correct` |
| CRD-P20 | POST /me/credentials/claim | Claim one sent by email | USR | `claim_token` | 200 | 403 address not confirmed; 409 lapsed | RL-AUTH |
| CRD-P21 | GET /public/credentials/{code} | Check by check code or share code | PUB | `lang` | 200 public view, also for every ended state | 404 same answer for all unknown codes | 30 per minute per address, then a challenge |
| CRD-P22 | GET /public/issuers/{issuerSlug}/keys | Public keys and issuer document | PUB | — | 200 | — | RL-READ, cached 1 hour |
| CRD-P23 | GET /public/credential-status/{listId} | Signed status list for outside checkers | PUB | — | 200 status list credential | — | RL-READ, cached 60 seconds |
| CRD-P24 | POST /public/credentials/{code}/reports | Report misuse | PUB | `kind` enum(name_mismatch, copied_page, fake_issuer, other), `text` ≤ 1,000, `email`? | 202 | — | RL-AUTH |
| CRD-P25 | POST /me/verification-requests | Ask for verification | USR | `claim_type`, `claim_id`, `route`, `verifier_org_id`?, `contact`?, `document_ids`? ≤ 5, `consent` true | 201 with the `snapshot` sent | 409 open request; 422 CRD-B14; 422 `contact_unusable` | RL-OUT, IK, `credentials.verification.requested` |
| CRD-P26 | GET /me/verification-requests | Own requests and next steps | USR | `status` | 200 list, `next_steps` | — | RL-READ |
| CRD-P27 | POST /me/verification-requests/{requestId}/cancel | Withdraw | USR OWN | — | 200 | 409 answered | RL-WRITE |
| CRD-P28 | POST /me/verification-requests/{requestId}/next-route; `POST …/{requestId}/accept-changes` writes the confirmed fields to the profile entry | Try another way | USR OWN | `route`, `contact`?, `document_ids`? | 201 | 409 too early | RL-OUT, IK |
| CRD-P29 | GET /orgs/{orgId}/verification-requests | Inbox | `ORG:credentials.verification.respond` | `status`, `claim_type`, `q`. Sort: `due_at` | 200 list with snapshots | — | RL-READ; logged |
| CRD-P30 | POST /orgs/{orgId}/verification-requests/{requestId}/answer | Answer or correct an answer | `ORG:credentials.verification.respond` | `outcome`, `changed_fields`?, `confirmed_skills`?, `private_reason`? 20 to 500 (required if declined), `tie` enum(none, family, money) required | 200 | 403 own claim; 409 answered | RL-WRITE, IK, `credentials.verification.answered` |
| CRD-P31 | GET /public/verification-answers/{token} | Open a single-use link | PUB with token | — | 200 snapshot, person's name, organization | 404 used or ended | RL-AUTH |
| CRD-P32 | POST /public/verification-answers/{token} | Answer by link | PUB with token | As CRD-P30, `answerer_name`, `answerer_role`; or only `refusal` enum(wrong_person, do_not_contact), with no account and no name; `tie` enum(none, family, money) with every answer | 200 | 404 | RL-AUTH, IK, same audit |
| CRD-P33 | GET /staff/verification-requests | Desk: contact checks, documents, identity exceptions and quality samples (`kind=quality_sample`, first result hidden) | `STF:credentials.verification.review` | `kind`, `status`. Sort: `due_at` | 200 list | — | RL-READ; logged |
| CRD-P34 | POST /staff/verification-requests/{requestId}/decide | Approve a contact or decide documents; record the blind second view of a sampled decision | `STF:credentials.verification.review` +SU | `decision` enum(contact_ok, contact_refused, document_reviewed, declined, ask), `source_checked`, `reason` | 200 | 403 tie to the person | RL-WRITE, `credentials.verification.answered` |
| CRD-P35 | POST /me/identity-checks | Start or withdraw | USR, adult | `country`, `method`, `legal_name` 1 to 160, `consent` true; or `withdraw` true | 201 `provider_url` | 429 3 in 24 hours | RL-AUTH, IK |
| CRD-P36 | GET /me/identity-checks | Own state | USR | — | 200 `status`, `checked_at`, `expires_at`, what is kept | — | RL-READ |
| CRD-P37 | POST /provider-callbacks/identity/{provider} | Provider result | Signed provider message | Provider format; mapped to CRD-E06 | 204; a repeat has no further effect | 401 signature; 422 more than the agreed fields | 600 per minute |
| CRD-P38 | POST /staff/identity-checks/{checkId}/decide | Decide an exception | `STF:credentials.identity_check.review` +SU | `decision` enum(pass, fail), `reason` | 200 | — | RL-WRITE, `credentials.identity_check.decide` |
| CRD-P39 | POST /me/credential-disputes | Contest | USR | `subject_type`, `subject_id`, `wrong_part`, `statement` 30 to 3,000, `file_ids` ≤ 5 | 201 with due date | 409 open; 422 over 12 months | RL-WRITE, IK |
| CRD-P40 | GET /me/credential-disputes/{disputeId}; the route without an ID lists own disputes | Progress | USR OWN | — | 200 | — | RL-READ |
| CRD-P41 | GET /orgs/{orgId}/credential-disputes | Disputes to answer | `ORG:credentials.dispute.respond` | `status`. Sort: `issuer_due_at` | 200 list | — | RL-READ |
| CRD-P42 | POST /orgs/{orgId}/credential-disputes/{disputeId}/answer | Correct or refuse | `ORG:credentials.dispute.respond` | `answer` enum(correct, refuse), `corrected_fields`?, `text` 20 to 2,000 | 200 | 409 with the platform | RL-WRITE, IK |
| CRD-P43 | POST /me/credential-disputes/{disputeId}/escalate | Go to the platform, or withdraw | USR OWN | `action` enum(escalate, withdraw), `text`? | 200 | 409 issuer still has time and has not answered | RL-WRITE |
| CRD-P44 | POST /staff/credential-disputes/{disputeId}/decide | Final decision | `STF:credentials.dispute.decide` +SU | `decision`, `reason` 50 to 2,000, `corrected_fields`? | 200 | 403 acted before | RL-WRITE, IK, `credentials.dispute.decide` |
| CRD-P45 | GET /me/credentials/{credentialId}/export | Portable file | USR OWN | `format` enum(ob3_json, ob3_png, ob3_svg) | 200 file | 409 not active | RL-HEAVY, `credentials.credential.export` |
| CRD-P46 | POST /me/credential-imports | Import and prove control | USR | `file_id` or `url`; then `import_id` with `proof` (address code or signed challenge) | 200 checks, or 202 `proof_needed` | 422 format, other holder | RL-HEAVY, IK, `credentials.credential.import` |
| CRD-P47 | POST /staff/issuers/{orgId}/keys/rotate | New key, or mark compromised | `STF:credentials.signing_key.rotate` +SU | `kind` enum(planned, compromised), `compromised_from`?, `reason` | 202 waits for the second person | — | RL-WRITE, IK, `credentials.signing_key.rotate` |

### CRD — Examples

**CRD-P21 Public check.** `GET /v1/public/credentials/{code}` has no body.

```json
{
  "status": "active", "status_text": "Valid", "checked_at": "2027-05-04T07:20:11Z",
  "title": "SQL, level Working", "kind": "badge", "printed_name": "Asha Rao",
  "issuer": { "name": "TalentSphere", "verified": true, "active": true },
  "issued_on": "2027-03-02", "expires_on": "2029-03-02",
  "criteria": "60 of 100 points in 40 questions.", "conditions": "Timed. Browser signals. No AI tools. Identity not checked.",
  "evidence_level": "E3", "replaced_by": null
}
```

**CRD-P25 Ask for verification.** `POST /v1/me/verification-requests`

```json
{ "claim_type": "employment", "claim_id": "01930000-0000-7000-8000-000000000101", "route": "platform_org", "verifier_org_id": "01920000-0000-7000-8000-000000000201", "consent": true }
```

```json
{
  "id": "01935000-0000-7000-8000-000000000301", "status": "sent", "due_at": "2027-01-24T08:30:00Z",
  "snapshot": { "organization_name": "Example Ltd", "title": "Data analyst", "started_on": "2023-06-01", "ended_on": "2026-05-31" },
  "next_steps": []
}
```

**CRD-P30 Answer.** `POST /v1/orgs/{orgId}/verification-requests/{requestId}/answer`

```json
{ "outcome": "confirmed_with_changes", "changed_fields": { "started_on": "2023-07-01" }, "confirmed_skills": ["01932b10-7c1e-7a55-9d02-5d3f1c1b0a01"] }
```

```json
{ "request_id": "01935000-0000-7000-8000-000000000301", "status": "confirmed_with_changes", "answered_at": "2027-01-12T11:02:44Z", "valid_until": null }
```

**CRD-P45 Export.** `GET /v1/me/credentials/{credentialId}/export?format=ob3_json` returns (shortened; the proof type follows the supported list in configuration):

```json
{
  "@context": ["https://www.w3.org/ns/credentials/v2", "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json"],
  "type": ["VerifiableCredential", "OpenBadgeCredential"],
  "id": "https://talentsphere.example/verify/7F3K9M2QX8RT5VWN6YBC4DHJGP",
  "issuer": { "id": "https://talentsphere.example/issuers/talentsphere", "type": ["Profile"], "name": "TalentSphere" },
  "validFrom": "2027-03-02T10:12:04Z", "validUntil": "2029-03-02T00:00:00Z",
  "credentialSubject": { "type": ["AchievementSubject"], "achievement": { "id": "https://talentsphere.example/achievements/sql-working", "type": ["Achievement"], "name": "SQL, level Working", "description": "Writes queries over several tables.", "criteria": { "narrative": "60 of 100 points in 40 questions." } } },
  "credentialStatus": { "type": "BitstringStatusListEntry", "statusPurpose": "revocation", "statusListIndex": "4821", "statusListCredential": "https://talentsphere.example/v1/public/credential-status/12" },
  "proof": { "type": "DataIntegrityProof", "cryptosuite": "eddsa-rdfc-2022", "verificationMethod": "https://talentsphere.example/issuers/talentsphere#key-3", "proofPurpose": "assertionMethod", "proofValue": "z3F…" }
}
```

### CRD — Events

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| CRD-V01 | `credentials.credential.issued` | A credential is signed or claimed | `credential_id`, `account_id`, `template_id`, `issuer_org_id`?, `kind`, `source_type`, `source_id`?, `assessment_basis`, `skill_claims` [{`skill_id`, `level`}], `issued_at`, `expires_at`?, `replaces_id`? | SKL records evidence and joins it to the attempt by `source_id`; PRO offers to show it; SOC offers a post draft; PLT notifies the holder | Not sent while `awaiting_claim` |
| CRD-V02 | `credentials.credential.revoked` | Revocation | `credential_id`, `account_id`, `reason_class`, `effective_at` | SKL revokes; PRO and SOC show "No longer valid"; PLT tells the holder first | Never dropped as old |
| CRD-V03 | `credentials.verification.completed` | A verification, identity check or import check ends | `request_id`, `account_id`, `kind` enum(employment, education, licence, identity, import), `claim_id`?, `claim_version`?, `outcome` enum(confirmed, confirmed_with_changes, declined, unable, expired, document_reviewed), `verifier_org_id`?, `confirmed_skills` [], `valid_until`? | PRO marks the claim; SKL records E4 for the claim, E2 for confirmed skills, E1 for documents; ORG, PAY and MNT unlock roles that need identity | Only confirmations reach REC. The private reason is never in the event |
| CRD-V04 | `credentials.credential.status_changed` | Suspension, reinstatement, expiry, replacement | `credential_id`, `account_id`, `status` enum(suspended, active, expired, superseded), `superseded_by_id`?, `effective_at` | SKL changes evidence state and sends SKL-V05 or SKL-V01; PRO and SOC show the state | Addition to the register: these states are not revocations |
