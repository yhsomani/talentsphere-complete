# API: organizations and commerce

Operations and events of ORG and PAY. Style, headers, access codes, errors, rate classes, idempotency (**IK**) and event rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md); permission names are in [access control](../../02-architecture/ACCESS_CONTROL.md). Everything is target design.

Conventions of this part: "version" in the last column means that `If-Match` is needed. `O/` stands for `/v1/orgs/{orgId}`. `X/` stands for `/v1/me` in the personal context and `/v1/orgs/{orgId}` in an organization context; the same operation exists under both. An access cell "USR+OWN or ORG:name" gives the rule for each. In requests, `?` after a name means optional. Every staff operation needs a `reason` of 10 to 500 characters where access control asks for one.

## ORG operations

### Organization, members and units

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-P01 | `POST /v1/orgs` | Create | USR | `name` 2–120, `type` enum, `country`, `website`?, `size_band`?, `position`? 0–120, `not_same_as`? uuid[] (matches already refused) | 201 organization; or 200 `possible_matches[]` (up to 3) when `not_same_as` does not cover them | 422 `rule_violated` ORG-B01; 403 `account_restricted` under 18; 401 `step_up_required` without a second factor | RL-WRITE; IK; `organizations.organization.create` |
| ORG-P02 | `GET /v1/me/orgs` | Own memberships | USR | — | 200 `org_id`, `name`, `state`, `role_summary[]`, `units[]` | — | RL-READ |
| ORG-P03 | `GET O`; `POST O/data-exports`; `GET O/data-exports/{exportId}` | Organization record; export of the organization's records, allowed while restricted, unpaid, closing or in the download period after closing | ORG:organizations.settings.read; export: ORG:organizations.data.export +SU, with `recruitment.candidate.export` or `organizations.student.export` for those records; no candidate or application record while restricted or after a permanent ban | export: no fields | 200 organization with `verification_state`, `setup[]`; export: 202 operation, ready within 72 hours (config) with a list of contents and omissions, download by signed address (CTL-16) | export: 403 without the permission | RL-READ; export: RL-HEAVY; IK; `organizations.data.export` |
| ORG-P04 | `PATCH O` | Change name, type, country, website, size, brand | ORG:organizations.settings.manage | any changeable field | 200 organization, `verification_restarted` bool | 409 `duplicate` handle | RL-WRITE; version; `organizations.organization.update` |
| ORG-P05 | `POST O/close` | Start closing | ORG:organizations.organization.close +SU | `reason` 10–500, `confirm_name` | 202 `closing_on`; `waiting_for_second_owner` when another owner exists | 409 `state_conflict` with `blockers[]` {`kind` enum(unpaid_invoice, held_fund, active_placement, open_offer, undecided_application, accepted_not_started, paid_learner, booked_session, open_refund, seller_balance), `count`} | RL-WRITE; IK; `organizations.organization.close` |
| ORG-P06 | `POST O/close/cancel`; `POST O/close/answer` (`answer` enum(agree, refuse), by the other owner, +SU) | Stop closing | ORG:organizations.organization.close | — | 200 organization | 409 already closed | RL-WRITE; `organizations.organization.close_cancel` |
| ORG-P07 | `GET O/members` | List members | ORG:organizations.member.read | filter `state`, `role`, `unit_id`, `q` 2–80; sort `name`, `-created_at` | 200 list; addresses only with `organizations.member.invite` | — | RL-READ |
| ORG-P08 | `PATCH O/members/{membershipId}` | Change position, unit, roles, end date or suspend | position, unit, state: ORG:organizations.member.remove; roles: ORG:identity.grant.manage +SU | `position`?, `primary_unit_id`?, `grants`? [{`role_key`, `scope`}], `ends_on`?, `state`? enum(active, suspended), `reason`? | 200 membership, `access_change` {gained[], lost[]} | 422 ORG-B02; 403 beyond own rights (ORG-B06) | RL-WRITE; version; `organizations.member.change` |
| ORG-P09 | `DELETE O/members/{membershipId}` | Remove | ORG:organizations.member.remove | `reason` 10–500, `handover` [{`kind`, `to_membership_id` or `unassigned`}] | 204 | 422 ORG-B02; 409 with `open_items[]` when handover is incomplete | RL-WRITE; version; `organizations.member.remove` |
| ORG-P10 | `POST /v1/me/orgs/{orgId}/leave` | Leave | USR+OWN | — | 204 | 422 ORG-B02 | RL-WRITE; `organizations.member.leave` |
| ORG-P11 | `POST O/ownership-transfers` | Offer ownership; the new owner answers by ORG-P17 | ORG:organizations.ownership.transfer +SU | `to_membership_id`, `keep_own` bool | 201 invitation with the role `org_owner`, valid 7 days | 409 one is open | RL-WRITE; IK; `organizations.ownership.transfer` |
| ORG-P12 | `POST O/invitations`; `POST /v1/orgs/{orgId}/access-requests` asks to join; admins accept (as an invitation) or decline on ORG-S03; admins answer by `POST O/access-requests/{requestId}` (`answer` enum(accept, decline)); a person declined in the last 90 days (config) cannot ask that organization again | Invite | ORG:organizations.member.invite; roles above `member`: ORG:identity.grant.manage; asking to join: USR with a verified email | `emails` 1–100, `role_keys` 1–10, `unit_id`, `message`? 0–500, `membership_ends_on`? | 207 `results[]` {`email`, `result`, `invitation_id`?} | 422 ORG-B10; 403 ORG-B06 | RL-OUT; IK; `organizations.member.invite` |
| ORG-P13 | `GET O/invitations` | List | ORG:organizations.member.invite | filter `state`; sort `-created_at`, `expires_at` | 200 list | — | RL-READ |
| ORG-P14 | `POST O/invitations/{id}/resend` | New link | ORG:organizations.member.invite | — | 200 invitation | 409 after 3 times or not pending | RL-OUT; `organizations.invitation.resend` |
| ORG-P15 | `DELETE O/invitations/{id}` | Withdraw | ORG:organizations.member.invite | — | 204 | 409 not pending | RL-WRITE; `organizations.invitation.revoke` |
| ORG-P16 | `POST /v1/invitations/lookup` | See what the link offers | PUB | `token` text(128) in the body, never in the address | 200 `org_name`, `verification_state`, `inviter_name`, `roles[]`, `message`, `state`, `email_masked` | 404 unknown token | RL-AUTH |
| ORG-P17 | `POST /v1/invitations/accept` | Accept | USR | `token` | 201 membership | 409 used, expired or revoked; 403 `address_not_verified`; 403 under 18; 422 ORG-B06 inviter lost the right | RL-WRITE; IK; `organizations.invitation.accept` |
| ORG-P18 | `POST /v1/invitations/decline` | Decline | PUB | `token` | 204 | 409 not pending | RL-AUTH |
| ORG-P19 | `GET O/assignable-roles` | Roles the caller may give, with their permissions | ORG:organizations.member.invite | `?unit_id=` | 200 `roles[]`. Custom roles are made in IDN | — | RL-READ |
| ORG-P20 | `GET O/units` | Tree | ORG:organizations.settings.read | `?state=` | 200 `units[]` with `member_count` in scope | — | RL-READ |
| ORG-P21 | `POST O/units` | Add | ORG:organizations.unit.manage | `parent_id`, `name` 2–80, `kind`, `code`?, `cost_centre`? | 201 unit | 402 not in plan; 422 ORG-B08 depth; 409 `duplicate` | RL-WRITE; IK; `organizations.unit.create` |
| ORG-P22 | `PATCH O/units/{unitId}` | Rename or move | ORG:organizations.unit.manage | `name`?, `code`?, `cost_centre`?, `parent_id`?, `preview`? bool | 200 unit, `people_gaining`, `people_losing` | 422 loop or depth; 403 outside own scope | RL-WRITE; version; `organizations.unit.change` |
| ORG-P23 | `POST O/units/{unitId}/archive` | Archive | ORG:organizations.unit.manage | — | 200 unit | 409 with `blockers[]` | RL-WRITE; version; `organizations.unit.archive` |

### Policies, verification and page

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-P24 | `GET O/policies` | Effective values and history | ORG:organizations.settings.read | `?unit_id=`, `?group=`, `?history=` bool | 200 `policies[]` {`key`, `value`, `source`, `platform_minimum`, `changed_by`, `effective_from`} | — | RL-READ |
| ORG-P25 | `PUT O/policies/{key}` | New version | ORG:organizations.policy.manage +SU | `value`, `unit_id`?, `effective_from`? up to 90 days, `preview`? bool | 200 policy, `people_affected` | 422 ORG-B09 with the minimum; 422 `rule_violated` for `ai_summaries_in_hiring` true before the AI quality gate passes | RL-WRITE; version; `organizations.policy.change` |
| ORG-P26 | `POST O/domains` | Add a domain | ORG:organizations.settings.manage | `domain`, `method` enum(dns, mailbox) | 201 `domain_id`, `record` or `mailboxes[]` | 409 held by another (holder not named) | RL-WRITE; `organizations.domain.add` |
| ORG-P27 | `POST O/domains/{domainId}/check`; `DELETE O/domains/{domainId}` +SU removes a domain, refused while it is the only proof of a verification under review | Check now | ORG:organizations.settings.manage | `code`? 6 digits | 200 `state` | 422 `not_found_yet` | RL-HEAVY; `organizations.domain.check` |
| ORG-P28 | `GET O/verification` | State, needed evidence, open request | ORG:organizations.verification.submit | — | 200 `state`, `valid_until`, `evidence_needed[]`, `request`? | — | RL-READ |
| ORG-P29 | `POST O/verifications` | Send a request | ORG:organizations.verification.submit +SU | `legal_name` 2–200, `registration_type`, `registration_number` 1–60, `evidence_file_ids` 0–6, `officer_name`?, `callback_number`? | 201 request `submitted`, `target_date` | 409 one is open; 422 `evidence_missing` | RL-WRITE; IK; `organizations.verification.submit` |
| ORG-P30 | `POST O/verifications/{id}/answer`; `POST O/verifications/{id}/withdraw`; `POST O/verifications/{id}/appeal` (`statement` 20–3000), decided by a second reviewer as a TRS-E04 appeal through TRS-P15 | Answer a question | ORG:organizations.verification.submit | `answer` 1–1000, `evidence_file_ids`? | 200 request `in_review` | 409 answer: not `info_requested`; withdraw: already decided; appeal: not rejected or revoked, already appealed, or older than 30 days | RL-WRITE; `organizations.verification.answer` |
| ORG-P31 | `GET /v1/staff/org-verifications` | Work list and case; sampled decisions are listed for a second reviewer with the first result hidden | STF:organizations.verification.decide | filter `state`, `country`, `type`, `risk`; sort `created_at`; `?id=` for one case with evidence links of 5 min | 200 list | — | RL-READ; reads audited |
| ORG-P32 | `POST /v1/staff/org-verifications/{id}/decide` | Record checks, ask, approve, reject, revoke | STF:organizations.verification.decide; `appoint_owner`: STF:organizations.ownership.appoint, `account_id`, 202 `approval_id` | `action` enum(record_check, ask, approve, reject, revoke, appoint_owner), `check`? {`kind`, `result`, `source`}, `question`?, `reason`? 10–1000 | 200 request; `waiting_for_second` at high risk | 422 ORG-B11 (also `appoint_owner` without a passed authority check); 403 ORG-B14; 412 | RL-WRITE; version; `organizations.verification.decide` |
| ORG-P33 | `GET /v1/public/orgs/{handle}` | Public page | PUB | `?lang=` | 200 page, `facts[]` with `source`, `verification`, counts of jobs, programmes and events | 301 for an old handle; 404 when never published or unpublished | RL-READ; cache 5 min |
| ORG-P34 | `GET, PUT O/page` | Read or save the draft | ORG:organizations.page.manage | PUT: `language`, `summary` 0–2000, `sections` 0–12, `links` 0–5, `media` 0–12 | 200 draft | 422 per field | RL-WRITE; version |
| ORG-P35 | `POST O/page/publish`; `POST O/page/unpublish` takes the page down | Publish the draft or an old version | ORG:organizations.page.manage | `language`, `page_version`? | 200 page | 422 `alt_text_missing`, `summary_too_short` | RL-WRITE; IK; `organizations.page.publish` |
| ORG-P72 | `GET, PUT /v1/me/orgs/{orgId}/page-listing` | Choose to be shown under "People" | USR+OWN, active member | PUT: `listed` bool | 200 `listed`, `changed_at` | 404 not a member | RL-WRITE; `organizations.page_listing.change` |

### Institution

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-P36 | `GET O/academic-programs` | List programmes | ORG:organizations.student.read | filter `state`, `unit_id`; sort `name` | 200 list | — | RL-READ |
| ORG-P37 | `POST O/academic-programs` | Add | ORG:organizations.program.manage | `unit_id`, `name` 2–160, `code` 1–30, `award_level`, `field`?, `duration_months` 1–120, `grade_scale` | 201 programme | 409 `duplicate`; 422 wrong organization type | RL-WRITE; IK; `organizations.program.create` |
| ORG-P38 | `PATCH O/academic-programs/{id}` | Change or archive | ORG:organizations.program.manage | same fields, `state`? | 200 programme | 409 active batch | RL-WRITE; version; `organizations.program.change` |
| ORG-P39 | `GET O/batches` | List batches | ORG:organizations.student.read | filter `program_id`, `state`; sort `-starts_on` | 200 list with `student_count` | — | RL-READ |
| ORG-P40 | `POST O/batches` | Add | ORG:organizations.program.manage | `program_id`, `name`, `code`, `starts_on`, `ends_on` | 201 batch | 422 dates | RL-WRITE; IK; `organizations.batch.create` |
| ORG-P41 | `PATCH O/batches/{id}` | Change, assign faculty, complete | ORG:organizations.program.manage | same fields, `state`?, `faculty`? [{`membership_id`, `duty`}] | 200 batch | 422 member without `faculty` role | RL-WRITE; version; `organizations.batch.change` |
| ORG-P42 | `GET O/students` | Search students | ORG:organizations.student.read, faculty in own batches | filter `batch_id`, `program_id`, `state`, `link_state`, `has_dispute`, `q` 2–80; sort `full_name`, `student_number`, `grade` | 200 list | — | RL-SEARCH; reads of `grade` logged |
| ORG-P43 | `POST O/students` | Add one | ORG:organizations.student.manage | `batch_id`, `student_number` 1–40, `full_name` 1–160, `email`?, `birth_date`?, `grade`?, `open_backlogs`?, `invite` bool | 201 record | 409 `duplicate`; 422 ORG-B26 | RL-WRITE; IK; `organizations.student.create` |
| ORG-P44 | `PATCH O/students/{id}` | Correct, answer a dispute | ORG:organizations.student.manage | same fields; `dispute_answer`? {`field`, `state`, `answer` 1–1000} | 200 record | — | RL-WRITE; version; `organizations.student.change` |
| ORG-P45 | `POST O/students/status` | Change the status of 1 to 5,000 | ORG:organizations.student.manage | `student_ids` or `batch_id`, `state`, `ended_on`?, `state_reason`? | 202 operation with result per record | 422 change not allowed | RL-HEAVY; IK; `organizations.student.status` |
| ORG-P73 | `POST O/students/{id}/void` | Void a never-claimed record and erase its personal data | ORG:organizations.student.manage +SU | `reason` 10–500 | 200 record `voided` | 409 `state_conflict` claimed or already voided; 404 | RL-WRITE; IK; `organizations.student.void` |
| ORG-P46 | `POST O/imports` | Start a check | ORG:organizations.student.import +SU; workforce: ORG:organizations.workforce.manage | `kind`, `file_id`, `mapping`, `default_batch_id`? | 202 import `checking` | 413; 415; 422 `column_missing` | RL-HEAVY; IK; `organizations.import.start` |
| ORG-P47 | `GET O/imports/{id}` | State and counts | as ORG-P46 without +SU | — | 200 import | — | RL-READ |
| ORG-P48 | `GET, PATCH O/imports/{id}/rows` | See rows; correct or accept them | as ORG-P47; error file: ORG:organizations.student.export +SU | GET: filter `class`, `outcome`, `?format=csv`. PATCH: up to 500 `rows` [{`row_no`, `new_values`?, `accepted`?}] | 200 list or file | 409 not `ready` | RL-READ; download audited |
| ORG-P49 | `POST O/imports/{id}/commit` | Write | as ORG-P46 | `skip_errors` bool, `invite` bool | 202 import `committing` | 409 errors and `skip_errors` false; 409 another import is writing | RL-HEAVY; IK; `organizations.import.commit` |
| ORG-P50 | `POST O/imports/{id}/rollback` | Undo | as ORG-P46 | `reason` 10–500 | 202 import `rolling_back` | 409 after 72 hours | RL-HEAVY; IK; `organizations.import.rollback` |
| ORG-P51 | `GET /v1/me/student-records` | What institutions record about me | USR+OWN | — | 200 every field, who can see it, disputes | — | RL-READ |
| ORG-P52 | `POST /v1/me/student-records/{id}/actions` | Accept or decline the link, dispute a field, unlink | USR+OWN | `action` enum(accept, decline, dispute, unlink), `field`?, `note`? 1–1000 | 200 record | 409 already linked | RL-WRITE; `organizations.student.link` |

### Learning, workforce, mobility and analytics

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-P53 | `GET O/training-assignments` | List | ORG:organizations.training.assign | filter `state`, `unit_id`, `target_id`; sort `due_on`, `-created_at` | 200 list with counts by state | — | RL-READ |
| ORG-P54 | `POST O/training-assignments` | Create draft or active; with `preview` only the numbers | ORG:organizations.training.assign | `target_type`, `target_id`, `unit_ids`? or `account_ids`? up to 5,000 people, `purpose` 10–300, `mandatory`, `due_on`?, `reports_result`, `standing`, `seat_source`, `activate` bool, `preview` bool | 201 assignment; 200 preview `people`, `seats_needed`, `seats_free`, `cannot_assign[]` | 422 content not for organizations | RL-HEAVY; IK; `organizations.training.assign` |
| ORG-P55 | `PATCH O/training-assignments/{id}` | Change date, add people, waive, retry seats, close | ORG:organizations.training.assign | `due_on`?, `add_account_ids`?, `waive`? [{`account_id`, `reason` 5–300}], `retry_seats`?, `state`? | 200 assignment | 409 closed | RL-WRITE; version; `organizations.training.change` |
| ORG-P56 | `GET O/training-report` | Permitted progress facts | ORG:organizations.training.read, line manager for direct reports | filter `assignment_id`, `unit_id`, `state`, `overdue`; sort `due_on`, `name`; `?format=csv` | 200 `account_name`, `state` (waiting_seat, assigned, started, completed, waived, ended), `completed_on`, `passed`?; totals with suppression | — | RL-READ; export audited |
| ORG-P57 | `GET /v1/me/training-assignments` | My assignments and what is shared | USR+OWN | filter `state` | 200 list with `employer_sees[]` | — | RL-READ |
| ORG-P58 | `GET O/workforce` | Directory and skill search | ORG:organizations.workforce.read, line manager for direct reports | filter `q`, `unit_id`, `skill_id` (several), `level_min`, `state`; sort `name`; `?view=coverage` | 200 list with `shared_skills[]` {`skill`, `level`, `as_of`, `source_kind`}; coverage with suppression | — | RL-SEARCH; audited |
| ORG-P59 | `PATCH O/workforce/{id}` | Work facts | ORG:organizations.workforce.manage | `position`?, `unit_id`?, `manager_membership_id`?, `kind`?, `starts_on`?, `ends_on`?, `state`?; or `correction_id` with `outcome` enum(corrected, kept) and `answer`? | 200 record | 422 loop in reporting line | RL-WRITE; version; `organizations.workforce.change` |
| ORG-P60 | `GET, PUT /v1/me/orgs/{orgId}/skill-sharing`; `POST /v1/me/orgs/{orgId}/work-facts/corrections` (`field`, `note` 1–1000) | Choose shared skills | USR+OWN | PUT: `person_skill_ids` 0–500; empty means none | 200 list, `removed_by` time | — | RL-WRITE; consent record |
| ORG-P61 | `GET O/internal-opportunities` | Open ones for employees, own ones for managers | any active workforce record; managers: ORG:organizations.internal_opportunity.manage | filter `kind`, `unit_id`, `state`, `skill_id`; sort `-created_at` | 200 list; `my_fit` only for the caller | — | RL-READ |
| ORG-P62 | `POST O/internal-opportunities` | Draft | ORG:organizations.internal_opportunity.manage | fields of ORG-E13 | 201 opportunity | — | RL-WRITE; IK; `organizations.internal_opportunity.create` |
| ORG-P63 | `PATCH O/internal-opportunities/{id}` | Change, close, replace a reviewer | ORG:organizations.internal_opportunity.manage | same fields, `state`? enum(filled, closed) | 200 opportunity | 409 | RL-WRITE; version; `organizations.internal_opportunity.change` |
| ORG-P64 | `POST O/internal-opportunities/{id}/publish` | Open; creates the posting for `role` | ORG:organizations.internal_opportunity.manage; `jobs.posting.publish` when `public_from` is set | `public_from`? up to 30 days | 200 opportunity, `posting_id`? | 422 ORG-B13 | RL-WRITE; IK; `organizations.internal_opportunity.publish` |
| ORG-P65 | `POST O/internal-opportunities/{id}/interests` | Say "interested" | active workforce record, OWN | `note`? 0–1000, `included_skill_ids` 0–15, `accept_manager_is_reviewer`? bool | 201 interest | 409 `manager_is_reviewer` until accepted; 409 `duplicate` | RL-WRITE; IK |
| ORG-P66 | `PATCH /v1/me/internal-interests/{id}` | Withdraw, also from `accepted` before `start_on`, or allow the manager to be told | USR+OWN | `action` enum(withdraw, release_to_manager) | 200 interest | 409 closed, or `move_started` on or after `start_on` | RL-WRITE |
| ORG-P67 | `GET, PATCH O/internal-opportunities/{id}/interests` | Review | named reviewers only | PATCH: `interest_id`, `state` enum(in_discussion, accepted, not_selected, withdrawn), `start_on`? date (required for `accepted`), `message`? 0–1000 (required to withdraw) | 200 list | 404 for everyone else; 422 ORG-B21; 409 `move_started` | RL-WRITE; version; every read audited |
| ORG-P68 | `GET O/succession-plans` | Plans open to the caller | ORG:organizations.succession.manage +SU, named | — | 200 list with entries | 404 when not named | RL-READ; every read audited |
| ORG-P69 | `PUT O/succession-plans/{id}` | Create or change | ORG:organizations.succession.manage +SU, editor | fields of ORG-E16; each entry `reason` 10–500 | 200 plan | 422 reason missing | RL-WRITE; version; `organizations.succession.change` |
| ORG-P70 | `GET O/analytics/{topic}` | Group figures | ORG:organizations.analytics.read | `topic` enum(people, hiring, learning, skills, placement, spend), `from`, `to` up to 36 months, `cut` 0–2, `unit_id`? | 200 `metrics[]` with definition, `rows[]`, `suppressed` marks, `as_of` | 402 not in plan | RL-READ |
| ORG-P71 | `POST O/analytics/exports` | File or monthly report | as ORG-P70, role in `export_allowed_roles` | same parameters, `schedule`? enum(none, monthly) | 202 operation | 403 | RL-HEAVY; IK; `organizations.analytics.export` |

### Examples

Invite two people (ORG-P12):

```http
POST /v1/orgs/0193a1c2-…/invitations
Idempotency-Key: 6f1d3c1e9a7b4d52

{
  "emails": ["asha@example.com", "ravi@example"],
  "role_keys": ["recruiter"],
  "unit_id": "0193a1c2-…",
  "message": "Welcome to the hiring team."
}
```

```json
{
  "results": [
    { "email": "asha@example.com", "result": "invited", "invitation_id": "0193a1d0-…" },
    { "email": "ravi@example", "result": "invalid" }
  ]
}
```

Send a verification request (ORG-P29):

```json
{
  "legal_name": "Example Tools Private Limited",
  "registration_type": "company_register_in",
  "registration_number": "U00000KA2020PTC000000",
  "evidence_file_ids": ["0193a1d5-…"],
  "officer_name": "A. Example",
  "callback_number": "+910000000000"
}
```

```json
{
  "id": "0193a1d6-…",
  "state": "submitted",
  "cause": "first",
  "target_date": "2027-02-04",
  "checks": [{ "kind": "domain", "class": "authority", "result": "passed" }]
}
```

Commit an import (ORG-P49), then read it (ORG-P47):

```json
{ "skip_errors": true, "invite": true }
```

```json
{
  "id": "0193a1e1-…",
  "kind": "students",
  "state": "committed",
  "counts": { "new": 470, "changed": 10, "unchanged": 0, "error": 20, "possible_duplicate": 0, "skipped": 20 },
  "rollback_until": "2027-02-07T09:30:00Z"
}
```

Assign training (ORG-P54):

```json
{
  "target_type": "path",
  "target_id": "0193a1f0-…",
  "unit_ids": ["0193a1c3-…"],
  "purpose": "Yearly data protection training for the support team",
  "mandatory": true,
  "due_on": "2027-03-31",
  "reports_result": false,
  "standing": true,
  "seat_source": "licence",
  "activate": true,
  "preview": false
}
```

```json
{
  "id": "0193a1f4-…",
  "state": "active",
  "counts": { "assigned": 90, "waiting_seat": 10 },
  "employer_sees": ["assigned", "started", "completed", "completed_on"]
}
```

## ORG events

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| ORG-V01 | `organizations.organization.verified` | Verification approved | `org_id`, `type`, `country`, `verified_until` | JOB allows publishing; CRD allows issuing and claims; PLT indexes the page | An older event than the last ORG-V02 is ignored |
| ORG-V02 | `organizations.organization.restricted` | Restriction, lapse, revocation, closing; also lifting | `org_id`, `level` enum(none, lapsed, restricted, closed), `reason_class` | JOB stops new posts (all posts at `restricted`); REC pauses running applications at `restricted` and ends undecided ones at `closed` (JOB-F06.R9, R10); CRD stops issuing; LRN stops sales; PAY stops sales and holds payouts at `restricted` | `none` lifts it. High priority queue |
| ORG-V03 | `organizations.membership.changed` | Start, role or unit change, suspension, end | `org_id`, `membership_id`, `account_id`, `state`, `unit_ids[]`, `source` | IDN updates grants; PLT the context list; MSG removes from organization threads; REC passes open candidates, scheduled messages and reminders to one other person (REC-F08.R6); PAY frees seats | Kept in order by membership. An end is processed within 60 seconds |
| ORG-V04 | `organizations.training.assigned` | Assignment active, or people added | `assignment_id`, `org_id`, `unit_id`?, `target_type`, `target_id`, `account_ids[]` up to 500, `due_on`?, `mandatory`, `seat_source` | LRN takes a seat and makes one enrolment or adds an access grant per person | Several events for more than 500 people. Natural key: assignment and account |
| ORG-V05 | `organizations.student.status_changed` | Student state changes | `student_record_id`, `account_id`?, `institution_id`, `batch_id`, `status` enum(active, on_leave, graduated, left, transferred), `changed_at` | CAM checks eligibility again; COM offers alumni membership on `graduated`; LRN ends academic access grants on the last three | Consumers of campus data only |

## PAY operations

### Catalogue, checkout and discounts

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-P01 | `GET /v1/public/plans` | Plans and prices | PUB | `country`, `audience` enum(person, employer, institution, agency) | 200 `plans[]` with `grants[]`, `prices[]`, tax note, refund rule; `quoted: true` where no price is public | — | RL-READ; cache 5 min |
| PAY-P02 | `GET /v1/staff/products` | Catalogue with all price versions | STF:payments.product.manage | filter `kind`, `state`, `q`; `?at=` date shows what was valid then | 200 list | — | RL-READ |
| PAY-P03 | `POST /v1/staff/products` | Draft a product | STF:payments.product.manage | fields of PAY-E01 | 201 product | 422 PAY-B37 | RL-WRITE; IK; `payments.product.create` |
| PAY-P04 | `PATCH /v1/staff/products/{id}` | Change a draft; activate; retire | STF:payments.product.manage; state change STF:payments.price.publish | same fields, `state`? | 200 product, `subscribers_affected` | 409 `key` or `kind` of an active product | RL-WRITE; version; `payments.product.change` |
| PAY-P05 | `POST /v1/staff/products/{id}/prices` | Draft a price | STF:payments.product.manage | `amount`, `country_group`, `period`, `per`, `segment`, `valid_from` at least 1 h ahead, `change_reason` 10–500 | 201 price, `compare` with current | 409 `overlap` with version | RL-WRITE; IK; `payments.price.draft` |
| PAY-P06 | `POST /v1/staff/prices/{id}/decide` | Approve or send back | STF:payments.price.publish | `decision` enum(approve, send_back), `reason` | 200 price | 403 PAY-B34; 409 `overlap` | RL-WRITE; version; `payments.price.publish` |
| PAY-P07 | `POST /v1/staff/prices/{id}/withdraw` | Withdraw a scheduled price or end an active one | STF:payments.price.publish | `valid_to`?, `reason` | 200 price | 409 | RL-WRITE; version; `payments.price.withdraw` |
| PAY-P08 | `POST X/orders` | Create a priced order | USR or ORG:payments.order.create | `lines` 1–20 [{`product_id`, `subject_type`, `subject_id`, `quantity` 1–500, `beneficiary_account_id`?}], `code`? 4–24, `return_path`, `cost_centre_split`? | 201 order `draft` with full price summary and `expires_at` | 403 `account_restricted` PAY-B16; 409 `already_owned`; 422 `not_sold_in_country`; 422 `rule_violated` PAY-B38 (`beneficiary_not_allowed`) | RL-WRITE; IK |
| PAY-P09 | `GET X/orders/{orderId}` | Order with payment state | USR+OWN or ORG:payments.billing.read | — | 200 order, `attempt`?, `refunds[]`, `documents[]`, `next_step_url`? | — | RL-READ |
| PAY-P10 | `POST X/orders/{orderId}/pay` | Start payment, or place on account | as PAY-P08 | `method` enum(partner, on_account), `billing` {`name`, `address`?, `tax_number`?}, `po_number`? 0–40 | 200 `partner_session` (no card data); or `state` `paid`, `on_account`, `awaiting_approval` | 409 attempt `processing`; 409 expired; 422 PAY-B38 when the link or membership has ended; 422 PAY-B36 with `credit_left` | RL-HEAVY; IK; on account `payments.order.on_account` |
| PAY-P11 | `GET X/orders` | List | as PAY-P09 | filter `state`, `kind`, `from`, `to`; sort `-created_at` | 200 list | — | RL-READ |
| PAY-P12 | `POST X/orders/{orderId}/decide` | Cancel; approve or refuse in an organization | cancel: as PAY-P08; approve: ORG:payments.billing.manage, not the person who placed it | `decision` enum(cancel, approve, refuse), `reason`? | 200 order | 409 paid | RL-WRITE; version; `payments.order.decide` |
| PAY-P13 | `PUT X/orders/{orderId}/code` | Apply a code | as PAY-P08 | `code` 4–24 | 200 order | 422 `code_ended`, `code_other_product`, `code_used`, `code_used_up`, `code_unknown` | 10 per hour; IK |
| PAY-P14 | `DELETE X/orders/{orderId}/code` | Remove it | as PAY-P08 | — | 200 order | — | RL-WRITE |
| PAY-P15 | `GET X/seller/discounts` | Own codes with uses | USR+OWN or ORG:payments.discount.manage | filter `state` | 200 list | — | RL-READ |
| PAY-P16 | `POST X/seller/discounts` | Create a code | as PAY-P15 | `kind` enum(percent, amount, free), value, `product_ids` 1–100, `code`, `max_uses`, `max_per_person`, `starts_at`, `ends_at` | 201 discount, `example` {price, buyer pays, commission, earning} | 409 `duplicate`; 422 more than 12 months | RL-WRITE; IK; `payments.discount.create` |
| PAY-P17 | `PATCH X/seller/discounts/{id}` | Pause, resume, end | as PAY-P15 | `state` | 200 discount | — | RL-WRITE; version; `payments.discount.change` |
| PAY-P18 | `GET, POST /v1/staff/discounts` | Platform codes | STF:payments.discount.manage | as PAY-P16 with `reason` | 201 discount; `waiting_for_second` above the limit | 403 PAY-B34 | RL-WRITE; IK; `payments.discount.create` |
| PAY-P19 | `POST X/grants` | Fund places | ORG:payments.discount.manage, or STF for platform grants | `budget` or `places` 1–100,000, `product_ids`, `eligibility` {`batch_ids`?, `aid_scheme_id`?, `emails`? up to 5,000}, `ends_at` | 201 grant with `order_id` to pay | 422 | RL-HEAVY; IK; `payments.grant.create` |
| PAY-P20 | `GET /v1/me/grants` | Grants I can use | USR+OWN | `?product_id=` | 200 list with sponsor name | — | RL-READ |
| PAY-P73 | `PATCH /v1/staff/discounts/{id}` | Pause, resume, end or extend a platform code | STF:payments.discount.manage | `state`? enum(active, paused, ended), `ends_at`?, `reason` | 200 discount; `waiting_for_second` as PAY-P18 | 409 `state_conflict` ended; 403 PAY-B34; 422 more than 12 months | RL-WRITE; version; `payments.discount.change` |
| PAY-P74 | `GET X/grants`; `PATCH X/grants/{grantId}` | List funded grants; pause, resume, end or extend one | ORG:payments.discount.manage, or STF for platform grants | PATCH: `state`?, `ends_at`?, `reason` | 200 list with `budget_left` or places used; 200 grant | 409 `state_conflict` ended; 422 more than 12 months; 404 another organization's | RL-WRITE; version; `payments.grant.change` |

### Plans, seats and organization billing

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-P21 | `GET X/subscriptions` | Current plans, next charge | USR+OWN or ORG:payments.billing.read | — | 200 list | — | RL-READ |
| PAY-P22 | `POST X/subscriptions` | Start a trial or a paid plan | USR+OWN or ORG:payments.subscription.manage | `price_id`, `quantity`, `trial` bool | 201 subscription; or `order_id` to pay | 409 `plan_exists`; 422 PAY-B09 trial used | RL-WRITE; IK; `payments.subscription.start` |
| PAY-P23 | `POST X/subscriptions/{id}/change-preview` | See the effect | as PAY-P22 | `price_id`, `quantity` | 200 `credit`, `charge_now`, `next_renewal`, `starts_at`, `over_limit[]` {`key`, `limit`, `used`} | — | RL-READ |
| PAY-P24 | `POST X/subscriptions/{id}/change` | Change plan or seats | as PAY-P22 | same, `preview_total` money | 200 subscription, `order_id`? | 409 `price_changed`; 422 PAY-B35 seats in use | RL-WRITE; IK; version; `payments.subscription.change` |
| PAY-P25 | `POST X/subscriptions/{id}/cancel` | Cancel at the period end | as PAY-P22 | `reason_code`? | 200 subscription, `access_until` | — | RL-WRITE; IK; `payments.subscription.cancel` |
| PAY-P26 | `POST X/subscriptions/{id}/resume` | Take back a cancellation, or continue after a trial | as PAY-P22 | — | 200 subscription | 409 ended | RL-WRITE; IK; `payments.subscription.resume` |
| PAY-P27 | `PUT X/subscriptions/{id}/payment-method` | Change method, pay a failed renewal | as PAY-P22 | `renewal` enum(automatic, request, invoice) | 200 `partner_session` | 422 PAY-B11 | RL-HEAVY; IK; `payments.subscription.method` |
| PAY-P28 | `GET X/entitlements` | Limits and use | USR+OWN or any member with `organizations.settings.read` | `?key=` | 200 `key`, `limit`, `used`, `resets_at`, `state`, `over_limit`, `keep_until`? | — | RL-READ |
| PAY-P29 | `GET O/billing` | Billing account, seats, open amount | ORG:payments.billing.read | — | 200 billing account | — | RL-READ |
| PAY-P30 | `PUT O/billing` | Details, contacts, purchase orders, cost centres, approval limit, items to keep | ORG:payments.billing.manage +SU | fields of PAY-E19 except credit; `keep_choice`?, `tax_certificate`? {`invoice_id`, `file_id`, `amount`} | 200 billing account | 422 split not 100%; 422 certificate without an invoice of this organization or above the unpaid amount | RL-WRITE; version; `payments.billing.change` |
| PAY-P31 | `GET O/seats` | Seats and holders | ORG:payments.seat.assign | filter `key`, `unit_id`, `unused_since`? | 200 list, `bought`, `given` | — | RL-READ |
| PAY-P32 | `POST O/seats` | Give seats | ORG:payments.seat.assign | `key`, `account_ids` 1–500 | 207 result per person | 402 none left | RL-WRITE; IK; `payments.seat.assign` |
| PAY-P33 | `DELETE O/seats/{entitlementId}` | Take a seat back | ORG:payments.seat.assign | — | 204 | 422 PAY-B35 | RL-WRITE; `payments.seat.release` |
| PAY-P34 | `POST O/credit-requests` | Ask for terms | ORG:payments.billing.manage +SU | `limit`, `terms_days` 7–90, `note`? 0–500 | 201 `credit_state` requested | 422 not verified | RL-WRITE; IK; `payments.credit.request` |
| PAY-P35 | `POST /v1/staff/billing-accounts/{id}/credit` | Decide or suspend; prepare a quote | STF:payments.credit.decide; quote: STF:payments.product.manage | `decision` enum(approve, refuse, suspend, quote), `limit`?, `terms_days`?, `quote_lines`?, `valid_until`? date (required for a quote), `reason` | 200 billing account or quote | 403 PAY-B34 | RL-WRITE; IK; version; `payments.credit.decide` |
| PAY-P36 | `GET O/billing/usage` | Spend by cost centre, unit, product | ORG:payments.billing.read | `from`, `to` up to 24 months, `by`, `?format=csv` | 200 rows | — | RL-READ; export audited |
| PAY-P75 | `POST O/quotes/{quoteId}/accept` | Accept a quote | ORG:payments.billing.manage +SU | — | 201 order `draft` with the quoted lines, then PAY-P10 | 409 `quote_expired`; 409 `state_conflict` accepted or replaced; 404 another organization's | RL-WRITE; IK; `payments.quote.accept` |

### Sellers, payouts and held funds

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-P37 | `GET X/seller` | State, missing steps, commission in force | USR+OWN or ORG:payments.seller_account.manage | — | 200 seller | 404 none yet | RL-READ |
| PAY-P38 | `POST X/seller` | Accept terms and start | USR+OWN or ORG:payments.seller_account.manage +SU | `country`, `terms_version`, `document_consent` | 201 seller `in_progress` | 422 country not served; 403 under 18 | RL-WRITE; IK; `payments.seller_account.create` |
| PAY-P39 | `POST X/seller/partner-link` | One-time link to the partner's page | as PAY-P38 | `purpose` enum(checks, bank) | 200 `url` valid 5 min | 409 closed | RL-HEAVY; `payments.seller_account.change` |
| PAY-P40 | `GET X/seller/balance` | Pending, payable, on its way, negative | USR+OWN or ORG:payments.payout.read | — | 200 amounts by currency, `next_run`, `hold_reason`? | — | RL-READ |
| PAY-P41 | `GET X/seller/earnings` | One line per sale | as PAY-P40 | filter `product_id`, `state`, `from`, `to`; sort `-paid_at`; `?format=csv` | 200 list, price, funder, net, commission, tax, withholding, earning, `release_on` | — | RL-READ |
| PAY-P42 | `GET X/seller/payouts` | Payouts and statements | as PAY-P40 | filter `state` | 200 list with `statement_url`, `failure_text`? | — | RL-READ |
| PAY-P43 | `POST X/seller/close` | Close and pay the rest | as PAY-P38 | — | 202 `last_payout_on` | 409 open bookings or held funds | RL-WRITE; IK; `payments.seller_account.close` |
| PAY-P44 | `GET /v1/staff/sellers` | Search and review | STF:payments.seller_account.review | filter `state`, `country`, `negative_since`, `q` | 200 list | — | RL-SEARCH; reads audited |
| PAY-P45 | `POST /v1/staff/commission-rules` | Draft a rate | STF:payments.commission.manage | `sale_kind`, `country_group`, `rate` 0–0.5, `charged_to`, `valid_from` at least 30 days ahead, `reason` | 201 rule | 409 `overlap` | RL-WRITE; IK; `payments.commission.draft` |
| PAY-P46 | `POST /v1/staff/commission-rules/{id}/decide` | Approve or send back | STF:payments.commission.manage | `decision`, `reason` | 200 rule | 403 PAY-B34 | RL-WRITE; version; `payments.commission.publish` |
| PAY-P47 | `GET /v1/staff/payouts` | Runs, failures, holds | STF:payments.payout.read | filter `state`, `run_date`, `seller_account_id` | 200 list | — | RL-READ |
| PAY-P48 | `POST /v1/staff/payouts/{id}/hold` | Hold, renew once or name the ground | STF:payments.payout.hold | `reason`, `tell_seller` bool, `review_on` (at most 30 days ahead), `release_ground`? enum(legal_order, partner_block, open_dispute) | 200 payout | 409 sent, or a second renewal; 422 `review_on` over 30 days ahead | RL-WRITE; version; `payments.payout.hold` |
| PAY-P49 | `POST /v1/staff/payouts/{id}/release` | Release | STF:payments.payout.release | `reason` | 200 payout; `waiting_for_second` above the limit | 403 PAY-B34 | RL-WRITE; IK; `payments.payout.release` |
| PAY-P50 | `GET /v1/held-funds/{id}` | State for both parties | USR+PTY or ORG:payments.billing.read | — | 200 `state`, amount, client fee (client only), `timeline[]` | — | RL-READ |
| PAY-P51 | `POST X/held-funds` | Secure a milestone; returns an order for PAY-P10. Called by FRL-P33, which is the entry point for clients | client of the contract; ORG:payments.order.create | `contract_id`, `milestone_id` | 201 `held_fund_id`, `order_id` with amount, fee on top, tax | 409 contract not active; 422 partner not in the country | RL-WRITE; IK |
| PAY-P52 | `POST /v1/staff/held-funds/{id}/instruct` | Carry out a dispute decision | STF:payments.held_fund.release | `decision_ref`, `to_seller`, `to_client`, `reason` | 202 instruction, `waiting_for_second` | 422 sum differs; 409 not `frozen`, or a bank dispute is open | RL-WRITE; IK; `payments.held_fund.release` |

### Refunds, documents and books

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-P53 | `POST X/orders/{orderId}/refunds` | Preview or request a refund | USR+OWN or ORG:payments.refund.request | `order_line_id`, `quantity`?, `reason_code`, `explanation`? 10–1000, `preview` bool | 200 preview {`rule`, `facts`, `amount`, `automatic`}; 201 refund | 409 one is open; 409 `dispute_open`; 422 `explanation_needed` | RL-WRITE; IK |
| PAY-P54 | `GET /v1/staff/refunds` | Work list | STF:payments.order.read | filter `state`, `cause`, `amount_min`; sort `created_at` | 200 list | — | RL-READ |
| PAY-P55 | `POST /v1/staff/refunds` | Refund outside the rule | STF:payments.refund.approve | `order_line_id`, `amount`, `access_ends`, `reason` | 201 refund; `awaiting_approval` above INR 5,000 (config) | 422 PAY-B24 | RL-WRITE; IK; `payments.refund.create` |
| PAY-P56 | `POST /v1/staff/refunds/{id}/decide` | Approve, decline, retry, other account | STF:payments.refund.approve | `decision` enum(approve, decline, retry, other_account), `reason` | 200 refund | 403 PAY-B34 | RL-WRITE; IK; version; `payments.refund.approve` |
| PAY-P57 | `GET /v1/staff/payment-disputes` | Work list by deadline | STF:payments.dispute.manage | filter `state`; sort `answer_by` | 200 list with suggested evidence | — | RL-READ |
| PAY-P58 | `POST /v1/staff/payment-disputes/{id}/evidence` | Save or send evidence | STF:payments.dispute.manage | `items` 1–20 [{`kind`, `file_id`? or `text`? 1–2000}], `send` bool | 200 dispute | 409 deadline passed | RL-WRITE; IK; `payments.dispute.evidence` |
| PAY-P59 | `POST /v1/staff/payment-disputes/{id}/accept` | Accept the loss | STF:payments.dispute.manage | `reason` | 200 dispute | 409 | RL-WRITE; version; `payments.dispute.accept` |
| PAY-P60 | `GET X/documents` | Invoices, credit notes, statements | USR+OWN or ORG:payments.billing.read | filter `kind`, `state`, `fiscal_year` | 200 list | — | RL-READ |
| PAY-P61 | `GET X/documents/{id}/file` | Download | as PAY-P60 | `?format=` pdf or json | 302 to a link valid 5 min | 409 not issued yet | RL-READ |
| PAY-P62 | `GET, PUT X/tax-profile` | Tax details; ask for a corrected document | USR+OWN +SU, or ORG:payments.billing.manage +SU | `legal_name` 2–200, `address`, `tax_status`, `tax_numbers` 0–3, `correct_invoice_id`? | 200 profile, numbers masked | 422 `tax_number_invalid`; 409 more than 30 days after issue, or already replaced | RL-WRITE; version; `payments.tax_profile.change` |
| PAY-P63 | `GET, POST /v1/staff/tax-rules` | Read; draft or approve a dated rule | STF:payments.tax_rule.manage | `country`, `region`?, `category`, `supplier_status`, `buyer_status`, `components` [{`name`, `rate`}], `valid_from`, `adviser_note` 10–1000; or `approve_id` | 201 rule | 403 PAY-B34; 409 gap or overlap | RL-WRITE; IK; `payments.tax_rule.publish` |
| PAY-P64 | `GET /v1/staff/tax-registers` | Charged, collected, deducted per period and seller | STF:payments.ledger.export | `legal_entity`, `month`, `kind`, `?format=csv` | 200 rows | — | RL-HEAVY; `payments.ledger.export` |
| PAY-P65 | `GET /v1/staff/ledger/entries` | Entries, balances, chain of one payment | STF:payments.ledger.read | filter `account`, `party_id`, `order_id`, `event_id`, `from`, `to`; `?view=` entries, balances or chain | 200 list | — | RL-READ; reads audited |
| PAY-P66 | `POST /v1/staff/ledger/entries` | Reverse, correct or write off a debt; second person approves by the same route | STF:payments.ledger.adjust | `reverses_id`? , `postings` 2–50, `reason`; `write_off`? {`invoice_id` or `seller_account_id`, `evidence_file_ids` 1–10}; or `approve_id` | 201 entry `waiting_for_second`, then posted | 422 PAY-B30; 409 PAY-B31; 409 invoice not `overdue` or balance negative under 90 days; 403 PAY-B34 | RL-WRITE; IK; `payments.ledger.adjust` |
| PAY-P67 | `GET, POST /v1/staff/reconciliation-runs` | Read runs; start one again | STF:payments.reconciliation.run | `legal_entity`, `provider`, `day` | 200 list; 202 run | 409 running | RL-HEAVY; IK; `payments.reconciliation.run` |
| PAY-P68 | `POST /v1/staff/reconciliation-exceptions/{id}/resolve` | Assign or resolve | STF:payments.reconciliation.run | `owner_id`?, `resolution`?, `entry_id`?, `note` 10–1000 | 200 exception | 409 resolved | RL-WRITE; version; `payments.reconciliation.resolve` |
| PAY-P69 | `GET /v1/staff/accounting-periods` | Months and checks | STF:payments.ledger.read | `legal_entity` | 200 list with `checks[]` | — | RL-READ |
| PAY-P70 | `POST /v1/staff/accounting-periods/{id}/close` | Prepare, then approve | STF:payments.period.close | `step` enum(prepare, approve), `reason` | 200 period | 409 with failed `checks[]`; 403 PAY-B34 | RL-WRITE; IK; version; `payments.period.close` |
| PAY-P71 | `POST /v1/staff/ledger/exports` | Journal file; each entry once per export series | STF:payments.ledger.export | `legal_entity`, `month`, `format`, `reason` | 202 operation | — | RL-HEAVY; IK; `payments.ledger.export` |
| PAY-P76 | `GET /v1/staff/bank-transfers` | Unmatched and excess transfers by deadline | STF:payments.reconciliation.run | filter `state`, `due_before`; sort `due_on` | 200 list with `unmatched_amount`, `due_on`, suggested invoices | — | RL-READ; reads audited |
| PAY-P77 | `POST /v1/staff/bank-transfers/{id}/decide` | Allocate, return or hold as credit; the second person approves by the same route | STF:payments.ledger.adjust | `decision` enum(allocate, return, hold_credit), `allocations`? [{`invoice_id`, `amount`}], `billing_account_id`?, `reason`; or `approve_id` | 200 transfer `waiting_for_second`, then decided; the customer is told | 403 PAY-B34; 409 decided; 422 amounts over the unmatched sum, or credit without a known customer | RL-WRITE; IK; `payments.transfer.decide` |
| PAY-P72 | `POST /v1/provider-messages/{provider}` | Receive a signed partner message | Partner signature over time and raw body; 5-minute tolerance; two active secrets | Raw body up to 256 KB | 200 empty within 2 seconds, also for a repeat | 401 signature; 413 | Own limit 600 per minute; no session |

### Processing of partner messages (PAY-P72)

1. Check signature and time on the raw bytes. On failure answer 401, store nothing but a counter, raise an alert after 5 in 10 minutes.
2. Insert into `ProviderMessage`. If `(provider, provider_event_id)` exists, answer 200 and stop.
3. Answer 200. A worker takes the message and locks the attempt, refund, payout, dispute or held fund that it names.
4. Compare with the current state. A fact that would move the state backwards, or is older than `state_at`, becomes `ignored`. A fact that depends on a missing one (a refund before the payment) asks the partner for the current state; if that does not settle it, the message is `waiting` and tried again after 1, 5 and 30 minutes and then daily, with an alert on the first day.
5. Before money or status changes, read the object back from the partner (CTL-19). Apply state, ledger entry, entitlement and outbox event in one transaction. The ledger's unique key on the event stops a second posting even if step 2 failed.
6. A message is a hint about the world, not the only source: PAY-E06 `next_check_at` and the daily run find what was never sent.

### Examples

Create an order (PAY-P08). All amounts here are illustrations:

```http
POST /v1/me/orders
Idempotency-Key: 0f7c2b6d1c5e4a90

{
  "lines": [{ "product_id": "0193b001-…", "subject_type": "course", "subject_id": "0193aff0-…", "quantity": 1 }],
  "code": "START20",
  "return_path": "/orders"
}
```

```json
{
  "id": "0193b010-…",
  "number": "TS-2027-000123",
  "state": "draft",
  "expires_at": "2027-02-01T10:30:00Z",
  "lines": [{
    "id": "0193b011-…",
    "name": "SQL for analysts",
    "seller": "Example Academy",
    "unit_price": { "amount_minor": 100000, "currency": "INR" },
    "coupon": { "code": "START20", "funder": "seller", "amount": { "amount_minor": 20000, "currency": "INR" } },
    "tax": [{ "name": "IGST", "rate": "0.18", "amount": { "amount_minor": 14400, "currency": "INR" } }],
    "refund_rule": "Full refund within 14 days if you opened at most 30% of the required items."
  }],
  "gross_total": { "amount_minor": 94400, "currency": "INR" }
}
```

Start payment (PAY-P10):

```json
{ "method": "partner", "billing": { "name": "Asha Example" } }
```

```json
{
  "state": "awaiting_payment",
  "attempt_id": "0193b012-…",
  "partner_session": { "provider": "partner_a", "token": "one-time-token", "expires_at": "2027-02-01T10:30:00Z" }
}
```

Preview a downgrade (PAY-P23):

```json
{ "price_id": "0193b020-…", "quantity": 1 }
```

```json
{
  "starts_at": "2027-03-01T00:00:00Z",
  "charge_now": { "amount_minor": 0, "currency": "INR" },
  "credit": { "amount_minor": 0, "currency": "INR" },
  "next_renewal": { "on": "2027-03-01", "amount": { "amount_minor": 0, "currency": "INR" } },
  "over_limit": [{ "key": "jobs.active_posts", "limit": 3, "used": 8 }]
}
```

Preview a refund (PAY-P53):

```json
{ "order_line_id": "0193b011-…", "reason_code": "not_as_expected", "preview": true }
```

```json
{
  "rule": "course_default",
  "facts": { "days_since_purchase": 5, "required_items_opened_percent": 10 },
  "amount": { "amount_minor": 94400, "currency": "INR" },
  "automatic": true,
  "access_ends": true
}
```

A partner message as stored after mapping (PAY-P72):

```json
{
  "provider_event_id": "evt_0001",
  "payment_ref": "pay_0001",
  "kind": "paid",
  "amount": { "amount_minor": 94400, "currency": "INR" },
  "occurred_at": "2027-02-01T10:12:09Z"
}
```

Reverse an entry (PAY-P66). The reversal copies the postings of the original with sides exchanged:

```json
{ "reverses_id": "0193b040-…", "reason": "Partner fee posted twice for settlement 2027-01-31" }
```

```json
{ "id": "0193b050-…", "state": "waiting_for_second", "booked_on": "2027-02-02", "reverses_id": "0193b040-…" }
```

## PAY events

No event holds an amount. A consumer that may see amounts asks PAY.

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| PAY-V01 | `payments.order.paid` | Order becomes `paid` or `on_account` | `order_id`, `buyer_type`, `buyer_id`, `lines[]` {`order_line_id`, `product_kind`, `subject_type`, `subject_id`, `beneficiary_account_id`?, `quantity`, `entitlement_id`?}, `paid_at`, `on_account` | LRN adds an access grant; EVT confirms the registration; MNT confirms the booking; JOB starts the promotion; PLT tells the buyer | Natural key: order line. If the subject can no longer be delivered, the domain calls PAY to refund with cause `cancelled_service` |
| PAY-V02 | `payments.order.refunded` | Partner accepted a refund, or a dispute was lost | `order_id`, `refund_id`?, `full`, `lines[]` {`order_line_id`, `subject_type`, `subject_id`, `access_ends`}, `cause` enum(request, cancelled_service, dispute, chargeback, platform) | LRN closes only this access grant; EVT frees the seat; MNT closes the booking; JOB stops the promotion | After PAY-V01 for the same order. Never revokes a credential |
| PAY-V03 | `payments.entitlement.changed` | Start, change, grace, end, revocation, seat moved | `holder_type`, `holder_id`, `entitlement_id`, `key`, `limit`?, `state`, `valid_until`?, `over_limit` | Gated domains drop their stored answer; at `over_limit` they block new items | Ordered by entitlement. Consumers ask again on doubt; the stored answer lives 60 seconds at most |
| PAY-V04 | `payments.payout.settled` | Partner confirms the payout | `payout_id`, `seller_account_id`, `settled_at` | PLT tells the seller | Data class P3 |
| PAY-V05 | `payments.held_fund.secured` | Partner confirms the full amount | `held_fund_id`, `contract_id`, `milestone_id`, `secured_at` | FRL marks the milestone as secured | Nothing else may set that state |
| PAY-V06 | `payments.held_fund.released` | Partner confirms release, return or split, or a lost bank dispute returns the fund (`returned`) | `held_fund_id`, `contract_id`, `milestone_id`, `outcome` enum(released, returned, split), `at` | FRL closes the milestone; PLT tells both parties | After PAY-V05 for the same fund |
