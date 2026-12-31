# API: early careers, freelance and ventures

Operations and events of CAM, FRL and VEN. Style, headers, access codes, errors, rate classes, idempotency (**IK**) and event rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md); permission names are in [access control](../../02-architecture/ACCESS_CONTROL.md). Everything is target design. "Version" in the last column means that `If-Match` is needed. `{org}` stands for `/v1/orgs/{orgId}`. A broken business rule answers 422 `rule_violated` with the `rule_id` shown.

## CAM operations

Internship search uses the job search operation with `employment_type=internship` and the added filters `stipend_min`, `paid_only`, `weeks_min`, `weeks_max`, `hours_max`, `start_month`.

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-P01 | `GET /v1/public/jobs/{jobId}/internship-terms` | Terms of a published internship | PUB | — | 200 terms without review notes | — | RL-READ; cache 5 min |
| CAM-P02 | `PUT {org}/jobs/{jobId}/internship-terms` | Set terms | ORG:campus.internship.manage | All fields of CAM-S03 | 200 terms, `status`, `missing[]` | CAM-B03, CAM-B04, CAM-B05 | RL-WRITE; version; `campus.internship.manage` |
| CAM-P03 | `POST {org}/jobs/{jobId}/internship-terms/submit` | Send an unpaid internship for its check | ORG:campus.internship.manage | `declaration` true | 202 `in_review` | 409 when paid; CAM-B03 | RL-WRITE; IK |
| CAM-P04 | `POST /v1/staff/internship-terms/{termsId}/decide` | Approve or refuse | STF:campus.internship.review | `decision` enum(approve, refuse), `reason` 10–500 | 200 `status` | 409 not in review | RL-WRITE; `campus.internship.review` |
| CAM-P05 | `GET /v1/me/placements` | Own placements | USR OWN | `status`; sort `-starts_on` | 200 list | — | RL-READ |
| CAM-P06 | `GET /v1/placements/{id}` | One placement | PTY; ORG:campus.placement.read | `Placement-Link` header for a self-arranged supervisor | 200 placement, agreement, confirmations, due items, permitted actions | — | RL-READ |
| CAM-P07 | `POST /v1/me/placements`; `POST /v1/me/placements/{id}/supervisor-link` corrects the address or sends a new link, and the old link stops working | Add a self-arranged internship | USR:campus.placement.log | `host_name` or `host_org_id`, `role_title` 2–120, `starts_on`, `ends_on`, `hours_per_week`, `supervisor_email`, `goals[]` 1–8, `stipend`? | 201 placement `proposed` | 409 `duplicate` same host and dates; 422 `contact_unusable` | RL-OUT; IK |
| CAM-P08 | `POST /v1/placements/{id}/agreements` | Propose a version | PTY; ORG:campus.placement.supervise | Fields of CAM-S05, `based_on_version` int | 201 `version_no` | 409 newer version exists; 422 outside the offer | RL-WRITE; IK |
| CAM-P09 | `POST /v1/placements/{id}/agreements/{versionNo}/confirm` | Confirm a version | OWN intern; ORG:campus.agreement.sign +SU; self-arranged supervisor by a single-use `Placement-Link` header for that version | `confirm` true | 200 confirmations, `status` | 409 not the latest version | RL-WRITE; IK; `campus.agreement.sign` |
| CAM-P10 | `GET /v1/placements/{id}/logs` | Logs and check-ins | PTY; ORG:campus.placement.read | `kind`, `status`; sort `-period_start` | 200 list, `total_hours` | — | RL-READ |
| CAM-P11 | `PUT /v1/placements/{id}/logs/{kind}/{periodStart}` | Write a log or check-in | OWN for logs; ORG:campus.placement.supervise or .read for own check-in kind | Fields of CAM-S06, `submit` bool | 200 log | 409 acknowledged; 422 future week | RL-WRITE; version |
| CAM-P12 | `POST /v1/placement-logs/{id}/review` | Acknowledge or return | ORG:campus.placement.supervise | `result` enum(acknowledge, return), `note`? 1000 | 200 log | 422 note missing on return | RL-WRITE |
| CAM-P13 | `POST /v1/placements/{id}/issues` | Report a problem | OWN | Fields of CAM-S07 | 201 `reference`, `status`, `guidance` | — | RL-WRITE; IK; audit without text |
| CAM-P14 | `POST /v1/placement-issues/{id}/actions` | Move an issue on | OWN; recipient | `action` enum(acknowledge, reply, resolve, reopen, withdraw, share, escalate), `text`? 2000 | 200 issue | 404 for a host on a sensitive issue; 409 state | RL-WRITE |
| CAM-P15 | `POST /v1/placements/{id}/actions` | Pause, resume, cancel or end early | OWN; ORG:campus.placement.supervise | `action`, `date`, `reason_code`, `note`? 1000 | 200 placement | 409 state; 422 reason missing | RL-WRITE; IK; `campus.placement.end` |
| CAM-P16 | `POST /v1/placements/{id}/complete` | Confirm the facts | ORG:campus.placement.complete | `ends_on`, `total_hours`, `goals_met[]`, `on_behalf_of_host` bool | 200 `status` completed | 409 institution before 14 days (a self-arranged placement without an institution completes by itself, CAM-F03.R9) | RL-WRITE; IK; `campus.placement.complete` |
| CAM-P17 | `PUT /v1/placements/{id}/evaluations/mine` | Write the own evaluation | OWN; ORG:campus.placement.evaluate | Fields of CAM-S09, `rotation_seq`?, `submit` bool, `tie` enum(none, family, money) required from the host side | 200 own evaluation, `reveal_at` | 409 already revealed | RL-WRITE; version |
| CAM-P18 | `GET /v1/placements/{id}/evaluations` | Read evaluations | PTY; ORG:campus.placement.read | — | 200 own always; other side only when `revealed`, else `state` waiting | — | RL-READ |
| CAM-P19 | `GET {org}/placements` | Work list for host or institution | ORG:campus.placement.read | `kind`, `status`, `batch_id`, `unit_id`, `supervisor_id`, `attention` enum(log_waiting, no_supervisor, no_check_in, issue); sort `starts_on`, `-updated_at` | 200 list; no sensitive issue is counted | — | RL-READ |
| CAM-P20 | `GET {org}/apprenticeships` | Contracts | ORG:campus.apprenticeship.manage | `status`, `category`; sort `starts_on` | 200 list with `missing_count` | — | RL-READ |
| CAM-P21 | `GET /v1/apprenticeships/{id}` | One contract | OWN; ORG:campus.apprenticeship.manage | `format` enum(json, pdf) | 200 contract, `missing[]`, rule set | — | RL-READ |
| CAM-P22 | `PATCH /v1/apprenticeships/{id}` | Edit statutory fields | ORG:campus.apprenticeship.manage | Fields of CAM-S10 | 200 contract; signatures cleared after a change | 422 below the rule set; 422 `identity_number_refused` | RL-WRITE; version |
| CAM-P23 | `POST /v1/apprenticeships/{id}/transitions` | Sign or change state | OWN sign; ORG:campus.agreement.sign +SU for signing; ORG:campus.apprenticeship.manage | `to` status, `portal_contract_no`?, `date`, `reason`?, `result`? | 200 contract | 409 state; 409 `duplicate` number; CAM-B12 | RL-WRITE; IK; `campus.apprenticeship.transition` |
| CAM-P24 | `GET {org}/drives` | Drives that the organization runs or was invited to | ORG:campus.drive.read | `status`, `employer_id`, `batch_id`; sort `closes_at` | 200 list with counts (floor for employers) | — | RL-READ |
| CAM-P25 | `POST {org}/drives` | Create a draft | ORG:campus.drive.manage | Fields of CAM-S12 | 201 drive | CAM-B14, CAM-B21 | RL-WRITE; IK |
| CAM-P26 | `PATCH {org}/drives/{id}` | Change a drive | ORG:campus.drive.manage | Same; after publishing only `closes_at` later, `description`, rounds | 200 drive | 409 locked field | RL-WRITE; version |
| CAM-P27 | `POST {org}/drives/{id}/publish` | Open it to students | ORG:campus.drive.publish | — | 200 `published` | CAM-B16; 422 `missing[]` | RL-WRITE; IK; `campus.drive.publish` |
| CAM-P28 | `POST {org}/drives/{id}/cancel` | Cancel | ORG:campus.drive.publish | `reason` 10–500 | 200 | 409 completed | RL-WRITE; IK; `campus.drive.cancel` |
| CAM-P29 | `POST {org}/drives/eligibility-preview` | Count students by answer | ORG:campus.drive.manage | `batch_ids`, `rules[]` | 200 `eligible`, `not_eligible_by_rule[]`, `cannot_check[]`; named lists only with ORG:organizations.student.read | CAM-B14 | RL-HEAVY |
| CAM-P30 | `GET /v1/me/drives` | Drives for the student | USR:campus.drive.join | `state` enum(open, mine, past); sort `closes_at` | 200 list with `eligibility`, `due[]` | — | RL-READ |
| CAM-P31 | `GET /v1/me/drives/{id}` | One drive | USR:campus.drive.join | — | 200 drive, rule lines with recorded values, own participation, policy result, `exception_count` | — | RL-READ |
| CAM-P32 | `POST /v1/me/drives/{id}/registrations` | Register | USR:campus.drive.join | `resume_version_id`, `answers[]`, `share_consent` true, `shared_fields_seen[]` | 201 participation, `application_id`? | 409 `duplicate` (a `withdrawn` participation is registered again before the deadline with new consent, CAM-F06.R9); 409 deadline passed; 422 `not_eligible` with rules; policy rule | RL-WRITE; IK |
| CAM-P33 | `POST /v1/me/drives/{id}/withdraw` | Withdraw | OWN | `reason`? | 200 | 409 after an accepted offer | RL-WRITE; IK |
| CAM-P34 | `PUT {org}/drives/{id}/rounds` | Set rounds and slots | ORG:campus.drive.manage | `rounds[]` 1–10 with kind, name, times, place, `slots[]`, `stage_ref`? | 200 rounds; participants told | 422 order or overlap | RL-WRITE; version |
| CAM-P35 | `POST {org}/drive-rounds/{id}/allocate` | Give slots | ORG:campus.participation.manage | `dry_run` bool | 200 `placed`, `waiting`, `clashes[]` | 409 round started | RL-HEAVY; IK |
| CAM-P36 | `POST /v1/me/drive-rounds/{id}/slot` | Confirm or change once | OWN | `action` enum(confirm, change), `slot_no`? | 200 slot | 409 full, or already changed; 422 clash or too late | RL-WRITE; IK |
| CAM-P37 | `POST {org}/drive-rounds/{id}/attendance` | Record attendance | ORG:campus.participation.manage | `entries[]` up to 500: `participation_id`, `state`, `note`? | 200 per entry | — | RL-WRITE; IK; `campus.attendance.record` |
| CAM-P38 | `POST {org}/drive-rounds/{id}/results` | Record and release results of an institution-managed drive | ORG:campus.participation.manage | `entries[]`: `participation_id`, `result`; `decided_by_name` 2–120, `release` bool | 200; 422 lists missing results | 409 employer pipeline | RL-WRITE; IK; `campus.round.release` |
| CAM-P39 | `GET {org}/drives/{id}/participants` | Participants | ORG:campus.participation.manage | `status`, `round_id`, `attendance`; sort `created_at`, `name` | 200 list with no-show explanations and decisions, no scorecards | — | RL-READ |
| CAM-P40 | `POST {org}/drives/{id}/participant-exports` | List for an unregistered employer | ORG:campus.participation.manage +SU | `purpose` 10–300, `recipient_name` | 202 operation; file valid 24 h | CAM-B21; 409 employer pipeline | RL-HEAVY; `campus.drive.export` |
| CAM-P41 | `GET {org}/placement-policies` | Policies and versions | ORG:campus.drive.read; students of the batches | `season_code`, `status` | 200 list with rule sentences | — | RL-READ |
| CAM-P42 | `PUT {org}/placement-policies/{seasonCode}/draft` | Write the next version | ORG:campus.policy.manage | Fields of CAM-S14 | 200 draft, `examples[]`, `contradictions[]` | 422 contradiction | RL-WRITE; version |
| CAM-P43 | `POST {org}/placement-policies/{seasonCode}/publish` | Publish the draft | ORG:campus.policy.manage | `version_no` | 200 published | CAM-B16 | RL-WRITE; IK; `campus.policy.publish` |
| CAM-P44 | `POST /v1/me/placement-policy-checks` | What may I do, or what will accepting do? | USR:campus.drive.join | `drive_id`, `action` enum(register, accept) | 200 `allowed`, `rule_type`, `sentence`, `facts[]`, `ends_registrations[]` | — | RL-READ |
| CAM-P45 | `GET /v1/me/placement-seasons` | Own seasons | USR:campus.drive.join | — | 200 list: policy, choice, record facts, offers | — | RL-READ |
| CAM-P46 | `PUT /v1/me/placement-seasons/{seasonCode}/choice` | Take part or opt out | OWN | `choice` enum(seeking, opted_out), `reason`? | 200 choice and history | 409 after the cut-off | RL-WRITE; version; `campus.outcome.choose` |
| CAM-P47 | `POST /v1/me/placement-appeals`; `POST /v1/me/placement-appeals/{id}/withdraw` while `submitted` | Appeal or ask for a record check | OWN | Fields of CAM-S17 appeal | 201 appeal, `due_at` | 409 open appeal; 422 after 7 days | RL-WRITE; IK |
| CAM-P48 | `GET {org}/placement-appeals` | Queue | ORG:campus.appeal.decide | `status`, `subject`; sort `due_at` | 200 list with `can_decide` | — | RL-READ |
| CAM-P49 | `POST {org}/placement-appeals/{id}/decide` | Decide | ORG:campus.appeal.decide | `result` enum(upheld, partly_upheld, not_upheld), `reason` 30–2000, `effect`? enum of CAM-E12 | 200 appeal | 403 first decider (CAM-B30) | RL-WRITE; IK; `campus.appeal.decide` |
| CAM-P50 | `POST {org}/placement-outcomes` | Record offers the institution knows of | ORG:campus.outcome.record | `entries[]` up to 200: `student_record_id`, `employer_name`, `role`, `kind`, `fixed_pay`?, `accepted_on`? | 200 per entry; students asked to confirm | — | RL-WRITE; IK; `campus.outcome.record` |
| CAM-P51 | `POST /v1/me/placement-outcomes` | Add, confirm, reject or end an offer | OWN | `action` enum(add, confirm, reject, end), `offer_ref`?, offer fields | 200 outcome | 409 after the cut-off | RL-WRITE; IK |
| CAM-P52 | `GET {org}/campus-relationships` | Employers, or institutions for an employer | ORG:campus.relationship.manage | `status`, `q` 2–80; sort `name`, `next_visit` | 200 list, own notes only | — | RL-READ |
| CAM-P53 | `POST {org}/campus-relationships` | Add or invite | ORG:campus.relationship.manage | `partner_org_id` or `employer_name`, `contact`?, `invite` bool | 201 | 409 `duplicate` with ID | RL-OUT; IK |
| CAM-P54 | `PATCH {org}/campus-relationships/{id}` | Edit, pause, end, link an organization | ORG:campus.relationship.manage | `contact`, `notes`, `status`, `employer_org_id` | 200 | 409 state | RL-WRITE; version |
| CAM-P55 | `PUT {org}/campus-relationships/{id}/plan` | Visits and agreements | ORG:campus.relationship.manage | `visits[]` up to 50, `agreements[]` up to 50 | 200; warnings for two visits on one day | 422 end before start | RL-WRITE; version |
| CAM-P56 | `POST {org}/campus-relationships/{id}/respond` | Answer an invitation | ORG:campus.relationship.manage | `answer` enum(accept, decline), `contact_account_id`? | 200 | 409 answered | RL-WRITE; IK |
| CAM-P57 | `POST {org}/placement-reports` | Freeze cohort and calculate | ORG:campus.report.create | `season_code`, `program_ids[]`, `left_out[]`, `cut_off`, `commentary`? 1000, `correction_reason`? | 202 operation → report | 422 cut-off in the future; 422 unnamed left-out programme | RL-HEAVY; IK; `campus.report.create` |
| CAM-P58 | `GET {org}/placement-reports/{id}` | Read a report | ORG:campus.report.read | `format` enum(json, csv) | 200 figures, warnings, versions | — | RL-READ |
| CAM-P59 | `POST {org}/placement-reports/{id}/publish` | Publish | ORG:campus.report.publish | — | 200 `public_url` | 403 creator; 409 not frozen | RL-WRITE; IK; `campus.report.publish` |
| CAM-P60 | `GET /v1/public/organizations/{orgHandle}/placement-reports` | Public reports, all versions | PUB | `season_code`? | 200 list with figures and definitions | — | RL-READ; cache 1 h |
| CAM-P61 | `POST {org}/trainee-programmes` | Create | ORG:campus.programme.manage | Fields of CAM-S22 | 201 | — | RL-WRITE; IK |
| CAM-P62 | `PATCH {org}/trainee-programmes/{id}` | Change, open, close | ORG:campus.programme.manage | Same, `status` | 200 | 409 state | RL-WRITE; version; `campus.programme.change` |
| CAM-P63 | `GET {org}/trainee-programmes/{id}` | Plan and gaps | ORG:campus.programme.manage | — | 200 programme, trainees, `without_supervisor[]` | — | RL-READ |
| CAM-P64 | `PUT {org}/placements/{id}/rotations` | Plan rotations | ORG:campus.programme.manage | `rotations[]` 1–8, `change_reason`? | 200; warnings | 422 `overlap` with dates | RL-WRITE; version |
| CAM-P65 | `GET /v1/public/explorer/activities` | Kinds of work and activities | PUB | `interest`, `subject`, `kind`; sort `title` only | 200 list | — | RL-READ; cache 1 h |
| CAM-P66 | `GET /v1/public/explorer/activities/{id}` | One page | PUB | — | 200 | — | RL-READ; cache 1 h |
| CAM-P67 | `GET /v1/me/explorer/entries` | Own list | USR:campus.explorer.use | `status` | 200 with reflections | 403 `consent_missing` | RL-READ |
| CAM-P68 | `PUT /v1/me/explorer/entries/{activityId}` | Save, start, finish, reflect | USR:campus.explorer.use | `status`, `reflection`? 2000 | 200 | 403 `consent_missing` | RL-WRITE |
| CAM-P69 | `POST {org}/explorer/assignments` | Set an activity for a class | ORG:campus.explorer.assign | `activity_id`, `batch_id`, `due_on`? | 201 | 403 not own class | RL-WRITE; IK |
| CAM-P70 | `GET {org}/explorer/assignments/{id}` | Completion of a class | ORG:campus.explorer.assign | — | 200 name, `finished_on`; no reflection field | — | RL-READ |
| CAM-P71 | `GET /v1/me/guardian/{linkId}/explorer` | Guardian's view | OWN link | — | 200 titles and dates | — | RL-READ |
| CAM-P72 | `PUT /v1/staff/explorer/activities/{id}` | Write a draft | STF:campus.explorer.manage | Fields of CAM-S28, `submit` bool | 200 | 422 employer name found | RL-WRITE; version |
| CAM-P73 | `POST /v1/staff/explorer/activities/{id}/decide` | Publish, return or retire | STF:campus.explorer.publish | `decision`, `reason`? | 200 | 403 author | RL-WRITE; `campus.explorer.publish` |
| CAM-P74 | `POST {org}/drives/{id}/participants/actions` | Admit by exception, remove, or decide a no-show | ORG:campus.eligibility.override; ORG:campus.participation.manage | `action` enum(admit, remove, excuse_absence, apply_penalty), `student_record_id`, `round_id`? (required for `excuse_absence` and `apply_penalty`), `reason` 30–500 | 200 participation, or an invitation to register | 409 state, or `apply_penalty` within 48 hours without an explanation | RL-WRITE; IK; `campus.eligibility.override` |
| CAM-P75 | `POST {org}/placement-reports/{id}/named-exports` | Named data for a stated duty | ORG:campus.report.export +SU | `duty` 10–300, `recipient` | 202 operation; file valid 24 h | — | RL-HEAVY; `campus.report.export` |
| CAM-P76 | `GET /v1/staff/internship-terms` | Queue of unpaid checks | STF:campus.internship.review | `status`; sort `created_at` | 200 list | — | RL-READ |
| CAM-P77 | `POST /v1/me/drive-rounds/{id}/explanation` | Explain a no-show | OWN | `text` 30–2,000, `file_ids`? up to 5 | 200 | 409 not absent or already decided; 422 after 48 hours | RL-WRITE; IK |

An admitted student still registers with CAM-P32, because only the student can agree to share data.

### CAM examples

`POST /v1/me/drives/{id}/registrations` (CAM-P32)

```json
{ "resume_version_id": "0192a1", "answers": [], "share_consent": true,
  "shared_fields_seen": ["name", "email", "programme", "resume"] }
```

201:

```json
{ "id": "0192b7", "status": "registered", "application_id": "0192b8", "policy_version_no": 2,
  "eligibility_result": { "answer": "eligible", "record_version": 5, "rules": [
    { "rule_type": "min_grade", "required": "60.00", "recorded": "71.40", "met": true } ] } }
```

422 when a policy rule blocks:

```json
{ "type": "https://docs.talentsphere.example/problems/rule", "title": "Your placement policy does not allow this registration",
  "status": 422, "code": "rule_violated", "rule_id": "CAM-F05:offer_limit", "request_id": "0192b9",
  "errors": [{ "field": "drive_id", "code": "offer_limit",
    "params": { "sentence": "After one accepted campus offer you can join only dream drives.", "policy_version_no": 2 } }] }
```

`POST /v1/me/placement-policy-checks` (CAM-P44)

```json
{ "drive_id": "0192c1", "action": "accept" }
```

```json
{ "allowed": true, "rule_type": "offer_limit", "sentence": "Accepting ends your other campus registrations.",
  "facts": [{ "name": "accepted_campus_offers", "value": 0 }],
  "ends_registrations": [{ "drive_id": "0192c2", "title": "Example Ltd graduate engineer" }] }
```

`PUT {org}/jobs/{jobId}/internship-terms` (CAM-P02)

```json
{ "is_paid": true, "stipend_min": { "amount_minor": 1500000, "currency": "INR" },
  "stipend_max": { "amount_minor": 1500000, "currency": "INR" }, "stipend_period": "month",
  "duration_weeks": 12, "hours_per_week": 35, "start_from": "2027-05-10", "start_until": "2027-06-07",
  "mentor_account_id": "0192d1", "learning_goals": ["Ship one tested feature with a mentor"],
  "credit_possible": true, "conversion": "possible" }
```

```json
{ "id": "0192d2", "status": "ready", "missing": [], "version": 3 }
```

`POST {org}/placement-reports` (CAM-P57), result of the operation:

```json
{ "id": "0192e1", "version_no": 1, "status": "frozen", "definition_version": "1.0",
  "figures": { "cohort": 120, "opted_out": 20, "seeking": 100, "placed": 60, "institution_recorded": 10,
    "unknown": 8, "not_placed": 22, "rate_of_seeking": "60.0", "rate_of_cohort": "50.0",
    "median_fixed_pay": { "amount_minor": 62000000, "currency": "INR", "known_for": 54 } },
  "warnings": [], "suppressed": ["program:0192e7"] }
```

`POST /v1/placements/{id}/issues` (CAM-P13)

```json
{ "kind": "harassment", "text": "…", "share_with_institution": true, "share_with_host": false, "file_ids": [] }
```

```json
{ "id": "0192f1", "reference": "PI-7K2M4", "status": "escalated", "recipient": "trust",
  "guidance": { "country": "IN", "in_danger": "Call the local emergency number first." } }
```

## CAM events

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| CAM-V01 | `campus.placement.started` | Placement becomes `active` | `placement_id`, `kind`, `account_id`, `host_org_id`?, `institution_id`?, `started_on` | ORG shows it on the student or workforce view; PLT notifies the parties | Once per placement |
| CAM-V02 | `campus.placement.completed` | Facts confirmed, placement `completed` | `placement_id`, `account_id`, `employer_org_id`?, `institution_id`?, `role_title`, `started_on`, `ended_on`, `completion` (always `completed`), `confirmed_by`, `facts_source`, `skill_claims` [{`skill_id`, `level`}] | CRD issues the record; SKL records evidence; PRO offers a draft entry; ORG updates counts | Natural key `placement_id`. `confirmed_by` is empty when `facts_source` is `logs_only`. Skill claims wait for the reveal; a later event version adds them |
| CAM-V03 | `campus.drive.published` | Drive published | `drive_id`, `institution_id`, `employer_org_id`?, `batch_ids`[], `closes_at` | PLT asks CAM for eligible students, then notifies them; ORG lists it | — |
| CAM-V04 | `campus.outcome.recorded` | Offer accepted, choice changed, or outcome confirmed | `drive_id`?, `participation_id`?, `account_id`, `institution_id`, `outcome` enum(placed, not_placed, opted_out, offer_declined), `offer_id`?, `recorded_at` | ORG updates group figures; CAR asks for an outcome check-in | No pay in the event. Consumers keep the newest `recorded_at` |
| CAM-V05 | `campus.placement.ended_early` | Placement `ended_early` | `placement_id`, `account_id`, `host_org_id`?, `institution_id`?, `last_day` | ORG updates the view; PLT notifies the parties | The reason is never in the event |

## FRL operations

Client operations work in the personal context or in an organization context chosen by `X-Acting-Context`; the same permission is checked in either. "Party" means a side of the contract (PTY).

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-P01 | `GET /v1/public/services` | Search services | PUB | `q`, `category`, `skill`, `price_min`, `price_max`, `days_max`, `language`; sort `relevance`, `price`, `-published_at` | 200 list; `promoted` flag | — | RL-SEARCH |
| FRL-P02 | `GET /v1/public/services/{id}` | One service | PUB | — | 200 packages with price, fee, total; evidence; reviews summary | — | RL-READ |
| FRL-P03 | `POST /v1/services` | Create a draft | USR or ORG:freelance.service.publish | Fields of FRL-S03 | 201 | 422 limit of 10 | RL-WRITE; IK |
| FRL-P04 | `PATCH /v1/services/{id}` | Edit | OWN | Same | 200; new package version | — | RL-WRITE; version |
| FRL-P05 | `POST /v1/services/{id}/publish` | Publish | OWN +freelance.service.publish | — | 200 | FRL-B01 with `missing[]` | RL-WRITE; IK; `freelance.service.publish` |
| FRL-P06 | `POST /v1/services/{id}/state` | Pause, resume, archive | OWN | `to` enum(paused, published, archived) | 200 | 409 restricted | RL-WRITE |
| FRL-P07 | `POST /v1/services/{id}/requests` | Request a package | USR or ORG:freelance.brief.manage | `package_seq` 1–3, `message` 20–1000 | 201 `contract_id` draft, `conversation_id` | 409 paused | RL-OUT; IK |
| FRL-P08 | `GET /v1/public/briefs` | Find work | PUB | `q`, `skill`, `budget_min`, `closes_before`, `budget_given`; sort `-published_at`, `closes_on` | 200 list | — | RL-SEARCH |
| FRL-P09 | `GET /v1/public/briefs/{id}` | One brief | PUB; invited for private | — | 200 brief, questions, client facts | 404 not invited | RL-READ |
| FRL-P10 | `POST /v1/briefs` | Create a draft | USR or ORG:freelance.brief.manage | Fields of FRL-S04 | 201 | — | RL-WRITE; IK |
| FRL-P11 | `PATCH /v1/briefs/{id}` | Edit or answer a question | OWN; ORG:freelance.brief.manage | Same; `answers[]` | 200; proposers told of material changes | 409 closed | RL-WRITE; version |
| FRL-P12 | `POST /v1/briefs/{id}/publish` | Publish | OWN; ORG:freelance.brief.manage | — | 200 | FRL-B04, FRL-B05 | RL-WRITE; IK; `freelance.brief.publish` |
| FRL-P13 | `POST /v1/briefs/{id}/state` | Pause, reopen, close | OWN; ORG:freelance.brief.manage | `to`, `reason`? | 200 | 409 state | RL-WRITE |
| FRL-P14 | `POST /v1/briefs/{id}/participants` | Invite freelancers, or ask a question | Client; USR:freelance.proposal.submit for questions; decline: the invited freelancer | `kind` enum(invite, question), `account_ids[]` up to 25 or `text` 10–500; the invited freelancer declines with `kind` decline and `reason`? 0–500 | 201 | 422 invite limit | RL-OUT; IK |
| FRL-P15 | `GET /v1/me/briefs` | Own briefs as client | USR or ORG:freelance.brief.manage | `status`; sort `-updated_at` | 200 with `waiting_for_answer` | — | RL-READ |
| FRL-P16 | `POST /v1/briefs/{id}/proposals` | Start a proposal | USR or ORG:freelance.proposal.submit | Fields of FRL-S07 | 201 draft, `client_total` | 409 `duplicate`; 409 brief not open | RL-WRITE; IK |
| FRL-P17 | `PATCH /v1/proposals/{id}` | Edit | OWN | Same | 200; new version once opened by the client | 409 selected | RL-WRITE; version |
| FRL-P18 | `POST /v1/proposals/{id}/submit` | Submit | OWN | — | 200 | FRL-B03; 422 sum | RL-OUT; IK |
| FRL-P19 | `POST /v1/proposals/{id}/withdraw` | Withdraw | OWN | — | 200 | 409 selected | RL-WRITE; IK |
| FRL-P20 | `GET /v1/briefs/{id}/proposals` | Compare | Client:freelance.proposal.read | `status`; sort `created_at` (default), `total`, `due_on`, `rating` | 200 list with evidence and client total | 404 for others | RL-READ |
| FRL-P21 | `POST /v1/proposals/{id}/decide` | Shortlist, select, not select | Client:freelance.brief.manage | `decision`, `reason`? enum | 200; `contract_id` on select | 409 all places filled | RL-WRITE; IK; `freelance.proposal.decide` |
| FRL-P22 | `GET /v1/me/proposals` | Own proposals | USR or ORG:freelance.proposal.submit | `status` | 200 | — | RL-READ |
| FRL-P23 | `GET /v1/me/contracts` | Contracts of the context | USR or ORG:freelance.contract.read | `side`, `status`, `attention`; sort `next_due` | 200 | — | RL-READ |
| FRL-P24 | `GET /v1/contracts/{id}` | One contract | PTY:freelance.contract.read | `format` enum(json, pdf), `version_no`? | 200 with milestones, funds state, permitted actions | — | RL-READ |
| FRL-P25 | `PATCH /v1/contracts/{id}` | Edit the draft terms | PTY | Fields of FRL-S09 | 200 new draft version; signatures cleared | 409 active | RL-WRITE; version |
| FRL-P26 | `POST /v1/contracts/{id}/propose` | Sign first and send | PTY:freelance.contract.accept +SU | `version_no` | 200 `proposed` | 422 `missing[]`; team not agreed | RL-WRITE; IK; `freelance.contract.accept` |
| FRL-P27 | `POST /v1/contracts/{id}/accept` | Sign the same version | PTY:freelance.contract.accept +SU | `version_no` | 200 `active` | 409 `version_conflict` with the newest version; FRL-B01 | RL-WRITE; IK; `freelance.contract.accept` |
| FRL-P28 | `POST /v1/contracts/{id}/decline` | Decline or cancel before it is active | PTY | `reason`? 500 | 200 `cancelled` | 409 active | RL-WRITE; IK |
| FRL-P29 | `POST /v1/contracts/{id}/changes` | Propose a change, split, pause or end; end alone after an unanswered end request (`end_unanswered`) | PTY:freelance.contract.accept | Fields of FRL-S12 | 201 `answer_by` | 422 sum; 409 open change; 409 `end_unanswered` while money is held, a payment is in progress, a delivery waits or 14 days have not passed | RL-WRITE; IK |
| FRL-P30 | `POST /v1/contract-changes/{id}/respond` | Accept, decline, withdraw | PTY:freelance.contract.accept +SU to accept | `answer`, `note`? | 200 change, contract | 409 expired | RL-WRITE; IK; `freelance.contract.change` |
| FRL-P31 | `POST /v1/contracts/{id}/pause` | Pause or resume because the other is late | PTY | `action`, `cause` enum(funds_late, input_late) | 200 | FRL-B14 not met | RL-WRITE; IK |
| FRL-P32 | `POST /v1/contracts/{id}/complete` | Confirm skills and disclosure | Client:freelance.milestone.accept | `skill_ids[]` up to 10, `disclosure` enum(named, anonymous, none) | 200 `completed` | 409 milestone not final | RL-WRITE; IK; `freelance.disclosure.change` |
| FRL-P33 | `POST /v1/milestones/{id}/secure` | Start securing money | Client:freelance.milestone.secure +SU | `also_milestone_ids[]` up to 2 | 201 `checkout_url`, price, fee, tax, total | FRL-B02; 409 state; 503 no partner | RL-WRITE; IK 7 days |
| FRL-P34 | `GET /v1/milestones/{id}/funds` | Money state from PAY | PTY | — | 200 `state`, `partner_name`, amounts, expected payout, `hold_until` | — | RL-READ |
| FRL-P35 | `POST /v1/milestones/{id}/deliverables` | Deliver | Freelancer:freelance.milestone.submit | Fields of FRL-S11 | 201 `accept_by` after the scan | 409 not funded (stored as draft) | RL-WRITE; IK; `freelance.milestone.submit` |
| FRL-P36 | `POST /v1/deliverables/{id}/request-changes` | Ask for changes | Client:freelance.milestone.accept | `unmet_criteria[]` 1+, `note` 20–3000 | 200 `rounds_left` | FRL-B12; 409 answered | RL-WRITE; IK |
| FRL-P37 | `POST /v1/milestones/{id}/accept` | Accept, which releases money | Client:freelance.milestone.accept +SU | `amount_seen` money | 200 `accepted` | 409 disputed or accepted; 422 amount differs | RL-WRITE; IK 7 days; `freelance.milestone.accept` |
| FRL-P38 | `POST /v1/milestones/{id}/late-action` | Act on a late freelancer | Client:freelance.milestone.accept | `action` enum(new_date, accept_part, cancel_return), `due_on`?, `amounts`? | 200, or 201 change request | FRL-B13 | RL-WRITE; IK |
| FRL-P39 | `POST /v1/milestones/{id}/disputes` | Open a dispute | PTY:freelance.dispute.create | Fields of FRL-S14 | 201 dispute, deadlines | 409 released, or open dispute. Allowed on `accepted` until release | RL-WRITE; IK; `freelance.dispute.open` |
| FRL-P40 | `GET /v1/work-disputes/{id}` | Read a case | PTY; STF:freelance.dispute.decide | — | 200 timeline, visible evidence | — | RL-READ |
| FRL-P41 | `POST /v1/work-disputes/{id}/statements` | Answer or add evidence | PTY | `text` 100–5000, `file_ids[]` up to 20 | 201 | 409 decided | RL-WRITE; IK |
| FRL-P42 | `POST /v1/work-disputes/{id}/offers` | Offer a split | PTY:freelance.contract.accept | `to_freelancer`, `to_client` money | 201 | 422 sum | RL-WRITE; IK |
| FRL-P43 | `POST /v1/work-disputes/{id}/offers/{no}/answer` | Accept or decline | PTY:freelance.contract.accept +SU | `answer` | 200; `agreed` on accept | 409 replaced | RL-WRITE; IK; `freelance.milestone.settle` |
| FRL-P44 | `POST /v1/work-disputes/{id}/requests` | Ask for staff review, a review of the decision, or withdraw | PTY | `kind` enum(staff_review, second_decision, withdraw), `text`? 2000 | 200 | 409 late or wrong state | RL-WRITE; IK |
| FRL-P45 | `GET /v1/staff/work-disputes` | Queue | STF:freelance.dispute.decide | `status`, `amount_min`; sort `decision_due_at` | 200 with `can_decide` | — | RL-READ |
| FRL-P46 | `POST /v1/staff/work-disputes/{id}/decide` | Decide | STF:freelance.dispute.decide +SU | Fields of FRL-S15 | 200 `decided` or `waiting_for_second` | 403 same person; 422 sum or missing reason | RL-WRITE; IK; `freelance.dispute.decide` |
| FRL-P47 | `POST /v1/staff/work-disputes/{id}/approve` | Second person | STF:freelance.dispute.decide +SU | `answer` enum(approve, return), `note` | 200 | 403 decider | RL-WRITE; IK; `freelance.dispute.approve` |
| FRL-P48 | `PUT /v1/contracts/{id}/reviews/mine` | Write the own review | PTY:freelance.review.create | Fields of FRL-S16, `submit` bool | 200, `publish_at` | 409 published; 409 contract open | RL-WRITE; version |
| FRL-P49 | `GET /v1/contracts/{id}/reviews` | Reviews of a contract | PTY | — | 200 own; other only when published | — | RL-READ |
| FRL-P50 | `POST /v1/work-reviews/{id}/reply` | Answer once | Reviewed party | `text` 10–1000 | 200 | 409 answered | RL-WRITE; IK |
| FRL-P51 | `GET /v1/public/people/{handle}/work-reviews` | Public reviews | PUB | `side`; sort `-published_at` | 200 list, averages from 3 contracts | — | RL-READ |
| FRL-P52 | `PUT /v1/contracts/{id}/team` | Members and shares | Lead:freelance.team.manage +SU to change shares | `members[]` 2–15 | 200; agreement asked again | 422 `shares_not_100` with the sum | RL-WRITE; version |
| FRL-P53 | `POST /v1/contracts/{id}/team/answer` | Agree or decline a place; client objects to a member | Member; client | `answer`, `account_id`? | 200 | 409 funded milestone | RL-WRITE; IK |
| FRL-P54 | `POST /v1/me/freelance-exports` | Days with an open contract and payouts by year | USR OWN | `year` | 202 operation | — | RL-HEAVY |

### FRL examples

`POST /v1/milestones/{id}/secure` (FRL-P33)

```json
{ "also_milestone_ids": [] }
```

```json
{ "milestone_id": "0193a1", "status": "awaiting_funds", "partner_name": "Example Payments",
  "price": { "amount_minor": 4000000, "currency": "INR" },
  "platform_fee": { "amount_minor": 400000, "currency": "INR" },
  "tax": { "amount_minor": 72000, "currency": "INR", "on": "platform_fee" },
  "total": { "amount_minor": 4472000, "currency": "INR" },
  "checkout_url": "https://pay.talentsphere.example/c/0193a2" }
```

The tax line shows an assumed rate; PAY calculates it. The fee is returned with the price when money goes back in full.

`POST /v1/milestones/{id}/accept` (FRL-P37)

```json
{ "amount_seen": { "amount_minor": 4000000, "currency": "INR" } }
```

```json
{ "id": "0193a1", "status": "accepted", "accepted_by": "client", "accepted_at": "2027-03-02T10:15:00Z",
  "release": "on_its_way" }
```

`POST /v1/contracts/{id}/changes` (FRL-P29)

```json
{ "kind": "partial_release", "milestone_id": "0193a1", "reason": "Two of three screens are done.",
  "changes": { "to_freelancer": { "amount_minor": 2500000, "currency": "INR" },
               "to_client": { "amount_minor": 1500000, "currency": "INR" } } }
```

```json
{ "id": "0193b1", "status": "proposed", "answer_by": "2027-03-09T10:20:00Z" }
```

`POST /v1/staff/work-disputes/{id}/decide` (FRL-P46)

```json
{ "to_freelancer": { "amount_minor": 2400000, "currency": "INR" },
  "to_client": { "amount_minor": 1600000, "currency": "INR" },
  "reasons": [{ "criterion_no": 1, "met": true, "text": "The delivered file contains all listed screens." },
              { "criterion_no": 2, "met": false, "text": "No keyboard support in screens 2 and 3." }] }
```

```json
{ "id": "0193c1", "status": "decided", "needs_second_person": false, "review_until": "2027-03-20T18:29:59Z" }
```

## FRL events

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| FRL-V01 | `freelance.contract.activated` | Both signed one version | `contract_id`, `client_account_id`, `client_org_id`?, `freelancer_account_id`, `currency`, `milestone_ids`[] | PAY prepares a fund record per milestone; MSG opens the contract thread to both; PLT notifies | Once per contract |
| FRL-V02 | `freelance.milestone.accepted` | Client accepts, period ends after notice, or a decision releases in full | `contract_id`, `milestone_id`, `accepted_by` enum(client, automatic, dispute_decision), `accepted_at` | PAY releases; PLT notifies | Natural key `milestone_id`; PAY refuses while a dispute is open |
| FRL-V03 | `freelance.contract.completed` | Contract `completed`, or `ended_early` with an accepted milestone | `contract_id`, `freelancer_account_id`, `client_org_id`?, `client_account_id`, `completed_at`, `outcome` enum(completed, ended_by_agreement, ended_unanswered), `skill_claims`[{`skill_id`, `level`}], `client_disclosure` enum(named, anonymous, none) | SKL records E2; PRJ makes a private draft; CRD issues a work record when allowed | One event for each team member with confirmed skills |
| FRL-V04 | `freelance.dispute.opened` | Dispute opened | `dispute_id`, `contract_id`, `milestone_id`, `opened_by`, `opened_at` | PAY freezes the fund; TRS adds a signal | FRL has already stopped its own timer, so a late event cannot cause a release |

Splits and returns are not events. FRL calls PAY's interface "carry out settlement" with `milestone_id`, both amounts, source and a stable key, and learns the result from PAY-V06.

## VEN operations

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-P01 | `GET /v1/me/ventures` | Own ventures | USR | `status` | 200 | — | RL-READ |
| VEN-P02 | `POST /v1/ventures` | Create | USR:ventures.venture.create | `name`, `problem`, `people_affected`, `first_idea`?, `project_id`? | 201 | 403 `account_restricted` under 18 | RL-WRITE; IK |
| VEN-P03 | `GET /v1/ventures/{id}` | Workspace | PTY | — | 200 venture, members, open assumptions in order, topics, milestones from PRJ | — | RL-READ |
| VEN-P04 | `PATCH /v1/ventures/{id}` | Edit | PTY:ventures.venture.manage | Fields of VEN-S02 | 200 | — | RL-WRITE; version |
| VEN-P05 | `POST /v1/ventures/{id}/state` | Pause, resume, close, reopen, change owner | Owner; reopen: owner at closing | `to` or `new_owner_id`, `closing_note`? | 200 | 409 state, or closed over 90 days (config) ago; 403 not the owner at closing | RL-WRITE; IK; `ventures.venture.close`, `ventures.venture.reopen`, `ventures.owner.change` |
| VEN-P06 | `POST /v1/ventures/{id}/members` | Invite | PTY:ventures.member.manage | `account_id` or `email`, `role` enum(member, adviser), `title`, `is_founder` | 201 invited | 409 `duplicate`; VEN-B14 | RL-OUT; IK |
| VEN-P07 | `POST /v1/venture-members/{id}/actions` | Accept, decline, leave, remove, show on profile | OWN; Owner for remove | `action` | 200 | VEN-B12 for the last owner | RL-WRITE; IK; `ventures.member.change` |
| VEN-P08 | `POST /v1/ventures/{id}/assumptions` | Add | PTY:ventures.venture.manage | `claim` 20–300, `kind`, `risk`, `uncertainty` 1–5 | 201 | 422 limit of 200 | RL-WRITE; IK |
| VEN-P09 | `PATCH /v1/assumptions/{id}` | Edit or drop | PTY:ventures.venture.manage | Same, `status` dropped | 200 | 409 claim locked while testing | RL-WRITE; version |
| VEN-P10 | `POST /v1/assumptions/{id}/test-steps` | Start or finish a test | PTY:ventures.venture.manage | `step` enum(start, finish); start: `method`, `measure`, `limit`; finish: `result`, `outcome`, `decision` | 200 assumption | VEN-B02; 409 state | RL-WRITE; IK |
| VEN-P11 | `PUT /v1/ventures/{id}/agreement-topics/{topic}` | Own mark or link | PTY member | `state`, `link`? | 200 topic, `agreed` bool | — | RL-WRITE |
| VEN-P12 | `PUT /v1/me/founder-preference` | Set and switch | USR:ventures.match.use | Fields of VEN-S05 | 200 | 422 fewer than 3 own skills; contact text in `about` | RL-WRITE; version |
| VEN-P13 | `GET /v1/me/founder-preference` | Read own | OWN | — | 200 | — | RL-READ |
| VEN-P14 | `GET /v1/me/founder-matches` | People to consider | USR:ventures.match.use with preference `on` | `skill`, `region`, `hours_min`, `can_start`; order: conditions met, then random per day | 200 cards with `match_ref`, `reasons[]`, `unknowns[]`; `widen_hint` when empty | 409 preference off | RL-SEARCH |
| VEN-P15 | `POST /v1/me/founder-interests` | Send interest | USR:ventures.match.use | `match_ref`, `note`? 300 | 201 `sent` or `mutual` | VEN-B05; 422 limits | RL-OUT; IK |
| VEN-P16 | `POST /v1/founder-interests/{id}/answer` | Agree, decline, withdraw, end | PTY | `answer` | 200; names and thread when mutual | 409 lapsed | RL-WRITE; IK |
| VEN-P17 | `GET /v1/me/founder-interests` | Sent and received | OWN | `direction`, `status` | 200; `sent` shown for declined | — | RL-READ |
| VEN-P18 | `GET /v1/public/venture-programmes` | Open programmes | PUB | `country`, `closes_before`, `fee_none`, `equity_none`; sort `closes_on` | 200 | — | RL-READ |
| VEN-P19 | `GET /v1/public/venture-programmes/{id}` | One programme | PUB | — | 200 fee, equity, duties first | — | RL-READ |
| VEN-P20 | `POST {org}/venture-programmes` | Create | ORG:ventures.programme.manage | Fields of VEN-S08 | 201 | — | RL-WRITE; IK |
| VEN-P21 | `PATCH {org}/venture-programmes/{id}` | Edit | ORG:ventures.programme.manage | Same | 200 | 409 criteria locked | RL-WRITE; version |
| VEN-P22 | `POST {org}/venture-programmes/{id}/transitions` | Open, select, run, complete, cancel | ORG:ventures.programme.manage | `to`, `reason`? | 200 | VEN-B10 with `missing[]` | RL-WRITE; IK; `ventures.programme.open` |
| VEN-P23 | `PUT /v1/ventures/{id}/programme-applications/{programmeId}` | Write or submit | PTY:ventures.application.create | `answers[]`, `summary_blocks[]`, `terms_seen` true, `submit` bool | 200 | 409 closed | RL-WRITE; version |
| VEN-P24 | `GET {org}/venture-programmes/{id}/applications` | Read applications | ORG:ventures.application.read | `status`; sort `created_at` | 200; others' scores only after own submission | 404 for an own venture | RL-READ |
| VEN-P25 | `PUT {org}/programme-applications/{id}/scores/mine` | Score | ORG:ventures.application.read | `by_criterion` 1–5 each, `note`?, `submit` | 200 | 409 submitted | RL-WRITE; version |
| VEN-P26 | `POST {org}/programme-applications/{id}/decide` | Decide | ORG:ventures.application.decide | `decision` enum(accept, waitlist, decline), `reason` 20–1000, `wait_position`? | 200 | 409 fewer than two scores | RL-WRITE; IK; `ventures.application.decide` |
| VEN-P27 | `POST /v1/ventures/{id}/showcases` | Create | PTY:ventures.showcase.share | `title`, `blocks[]` | 201 | — | RL-WRITE; IK |
| VEN-P28 | `PATCH /v1/showcases/{id}` | Edit content and audience | PTY:ventures.showcase.share | Fields of VEN-S09 | 200 | — | RL-WRITE; version |
| VEN-P29 | `POST /v1/showcases/{id}/state` | Publish, unpublish, new link | PTY:ventures.showcase.share | `to`, `renew_link`? | 200 `url` | VEN-B08 with `marked[]` | RL-WRITE; IK; `ventures.showcase.publish` |
| VEN-P30 | `GET /v1/public/showcases/{idOrToken}` | Read | PUB with token; named reader; PTY | — | 200 page, `open_is_visible_to_founders` | 404 not a reader | RL-READ |
| VEN-P31 | `POST /v1/showcases/{id}/actions` | Agree to be named, post an update, follow, unfollow, offer help | Member or reader | `action`, `text`? 2000 | 200 | 403 action not for this role | RL-OUT for help; IK |
| VEN-P32 | `POST /v1/ventures/{id}/exports` | Export the workspace | PTY active member | `format` enum(json, pdf) | 202 operation | — | RL-HEAVY |
| VEN-P33 | `POST /v1/programme-applications/{id}/actions` | Confirm the place or withdraw | PTY:ventures.application.create | `action` enum(confirm, withdraw) | 200 `confirmed` or `waitlisted` | 409 state | RL-WRITE; IK |

### VEN examples

`GET /v1/me/founder-matches` (VEN-P14)

```json
{ "data": [{ "match_ref": "fm_9f2c", "intent": "join_idea", "region": "Karnataka, India", "hours_per_week": 15,
  "brings": [{ "skill_id": "0194a1", "name": "Sales", "level": "E3" }],
  "reasons": ["Brings Sales, which you look for", "Works in English and Hindi, like you"],
  "unknowns": ["When they can start"] }],
  "page": { "next_cursor": null, "has_more": false } }
```

`match_ref` is made for this viewer, is valid for 24 hours and cannot be turned into an account ID.

`POST /v1/me/founder-interests` (VEN-P15)

```json
{ "match_ref": "fm_9f2c", "note": "I have tested the problem with 20 shops and need a sales partner." }
```

```json
{ "id": "0194b1", "status": "sent", "lapses_at": "2027-04-22T09:00:00Z" }
```

`POST /v1/assumptions/{id}/test-steps` (VEN-P10)

```json
{ "step": "start", "method": "Talk to 15 shop owners", "measure": "Owners who show their current workaround",
  "limit": "Fewer than 8 of 15 means the claim is wrong" }
```

```json
{ "id": "0194c1", "status": "testing", "test_no": 1, "started_at": "2027-04-01T09:00:00Z" }
```

## VEN events

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| VEN-V01 | `ventures.member.joined` | Invitation accepted | `venture_id`, `account_id`, `role_title`, `is_founder`, `joined_at` | PRO offers a draft entry at E0; MSG adds the member to the venture thread | The venture's name is not in the event |
| VEN-V02 | `ventures.member.left` | Member left or was removed | `venture_id`, `account_id`, `ended_at` | MSG ends thread access; PRO offers to add an end date | Later than the matching VEN-V01 by `ended_at`; VEN itself has already ended access |
