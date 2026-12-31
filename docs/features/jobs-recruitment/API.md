# API and events: jobs and recruitment

Operations and events of JOB and REC. Style, headers, access codes, lists, errors, rate classes, idempotency and the event envelope are in the [API specification](../../02-architecture/API_SPECIFICATION.md) and are not repeated. Permissions are in [access control](../../02-architecture/ACCESS_CONTROL.md), field rules in the [data part](DATA.md).

In every table `{o}` stands for `/v1/orgs/{orgId}`. **V** means that `If-Match` is required. `text(n)` gives the maximum length. Reading a candidate also needs membership of the hiring team; otherwise the answer is 404.

## JOB: Job marketplace

### Operations

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-P01 | `POST {o}/job-postings` | Create a draft | ORG:`jobs.posting.create` | `requisition_id`? uuid, `title` text(120), version fields? | 201 posting with draft version | 409 `state_conflict` requisition not approved | RL-WRITE / IK / `jobs.posting.create` |
| JOB-P02 | `GET {o}/job-postings` | List own posts | ORG:`jobs.posting.read` | Filters `status`, `role_id`, `unit_id`, `closing_before`, `q` text(100); sort `-updated_at`, `closes_on`, `title` | 200 list with counts of new and overdue candidates | — | RL-READ |
| JOB-P03 | `GET {o}/job-postings/{postingId}` | Read one with draft, findings, locks | ORG:`jobs.posting.read` | — | 200 posting, `locked_fields[]`, `notice_fields[]` | — | RL-READ |
| JOB-P04 | `PATCH {o}/job-postings/{postingId}` | Edit the draft version, or start one from the published version | ORG:`jobs.posting.update` | Any JOB-E02 field; V | 200 posting | 422 `rule_violated` JOB-B09; 412 | RL-WRITE / — / `jobs.posting.update` |
| JOB-P05 | `POST {o}/job-postings/{postingId}/check` | Run all checks without publishing | ORG:`jobs.posting.update` | — | 200 `findings[]` {`kind`, `field`, `quote`, `rule_id`, `suggestion`?} | — | RL-HEAVY |
| JOB-P06 | `POST {o}/job-postings/{postingId}/publish` | Publish the draft version | ORG:`jobs.posting.publish` | `publish_at`? timestamptz, `notice_confirmed` bool (needed when applicants are told), `external_connection_ids`? uuid[]; V | 200 posting in `open`, `scheduled` or `in_review` | 402 limit of open posts; 422 JOB-B01, JOB-B03, JOB-B04, JOB-B05, JOB-B06 | RL-WRITE / IK / `jobs.posting.publish` |
| JOB-P07 | `POST {o}/job-postings/{postingId}/pause` | Pause | ORG:`jobs.posting.close` | `tell_applicants` bool; V | 200 posting | 409 not open | RL-WRITE / — / `jobs.posting.pause` |
| JOB-P08 | `POST {o}/job-postings/{postingId}/confirm-open` | Confirm that the job is open, or end a pause | ORG:`jobs.posting.publish` | V | 200 posting with `confirmed_open_at` | 409 closed; 422 checks fail | RL-WRITE / — / `jobs.posting.publish` |
| JOB-P09 | `POST {o}/job-postings/{postingId}/close` | Close. On a scheduled post it cancels the schedule and returns the post to `draft`; on a post never published it sets the draft version `discarded` and the post `closed` with reason `cancelled` | ORG:`jobs.posting.close` | `reason` enum(filled, cancelled, other), `undecided` enum(keep_deciding, answer_now), `seen_undecided_count` int; `discard_draft`? bool, on a published post only discards the draft version and empties `draft_version_id`; `undecided` and `seen_undecided_count` are sent only when an open or paused post closes | 200 posting, `undecided_count` | 409 count changed since shown | RL-WRITE / IK / `jobs.posting.close` |
| JOB-P10 | `GET {o}/job-postings/{postingId}/versions` | History with differences | ORG:`jobs.posting.read` | `compare`? two version numbers | 200 list or differences | — | RL-READ |
| JOB-P11 | `POST {o}/job-postings/{postingId}/duplicate` | New draft from a post | ORG:`jobs.posting.create` | — | 201 posting | — | RL-WRITE / IK / `jobs.posting.create` |
| JOB-P12 | `GET /v1/public/jobs` | Search | PUB | `q` text(200), `country`, `city`, `radius_km` 0 to 200, `work_mode`, `role_id`, `skill`, `skill_match` enum(any, all), `employment_type`, `pay_min`, `currency`, `pay_period`, `include_no_pay` bool, `experience_years`, `education_max`, `shift`, `lang`, `published_within_days`, `closing_within_days`, `no_experience` bool; sort `relevance`, `-published_at`, `-pay`, `closes_on`. Signed in also `include_hidden` bool | 200 list with `total`, `order_reason`, `limiting_filter`? | — | RL-SEARCH |
| JOB-P13 | `GET /v1/public/jobs/{postingId}` | Job page | PUB | — | 200 published version, employer facts, reply record or `not_enough_data`, `referrals_allowed` | 410 `not_found` when removed by a trust action; internal posts 404 for non-members | RL-READ |
| JOB-P14 | `GET /v1/me/jobs/{postingId}/fit` | Explained fit | USR | — | 200 `dimensions[]` | 403 `consent_missing` | RL-READ |
| JOB-P15 | `PUT /v1/me/saved-jobs/{postingId}` | Save, note or hide | USR | `kind` enum(saved, hidden_job, hidden_employer), `note`? text(500) | 200 entry | 422 limit | RL-WRITE |
| JOB-P16 | `DELETE /v1/me/saved-jobs/{postingId}` | Remove | USR OWN | `kind` | 204 | — | RL-WRITE |
| JOB-P17 | `GET /v1/me/saved-jobs` | List | USR OWN | Filters `kind`, `posting_status`; sort `-created_at`, `closes_on` | 200 list with changes since saving | — | RL-READ |
| JOB-P18 | `POST /v1/me/job-alerts` | Create an alert | USR | `name`? text(80), `criteria`, `pace` enum(as_they_appear, daily, weekly), `channels[]` | 201 alert | 409 `duplicate`; 403 `consent_missing` for the channel | RL-WRITE / IK |
| JOB-P19 | `GET /v1/me/job-alerts` | List alerts | USR OWN | Filter `status` | 200 list | — | RL-READ |
| JOB-P20 | `PATCH /v1/me/job-alerts/{alertId}` | Change, pause, resume | USR OWN | Same fields, `status` enum(active, paused_by_person); V | 200 alert | 412 | RL-WRITE |
| JOB-P21 | `DELETE /v1/me/job-alerts/{alertId}` | Delete | USR OWN | V | 204 | — | RL-WRITE |
| JOB-P22 | `POST /v1/me/applications` | Start or resume a draft | USR | `posting_id`, `source`, `referral_id`?, `submission_id`? | 201 draft, or 200 existing draft | 409 `duplicate` active application; 409 post not open; 422 JOB-B14 with `possible_from` | RL-WRITE / IK |
| JOB-P23 | `GET /v1/me/applications` | List | USR OWN | Filters `group` enum(action, with_employer, finished, draft), `status`; sort `-updated_at`, `reply_due_on` | 200 list | — | RL-READ |
| JOB-P24 | `GET /v1/me/applications/{applicationId}`; `?format=pdf` gives a copy of what was sent | Detail with history, next step, sent content | USR OWN | — | 200 application | — | RL-READ |
| JOB-P25 | `PATCH /v1/me/applications/{applicationId}` | Save the draft | USR OWN | `contact`, `resume_version_id`?, `profile_section_ids[]`, `evidence_ids[]` max 10, `answers[]`, `cover_note`? text(3000), `work_links[]` max 5; V | 200 draft | 409 already submitted | RL-WRITE |
| JOB-P26 | `GET /v1/me/applications/{applicationId}/preview` | What the employer will receive | USR OWN | — | 200 snapshot preview, `preview_hash`, `missing[]`, `post_changes[]` | — | RL-READ |
| JOB-P27 | `POST /v1/me/applications/{applicationId}/submit` | Submit | USR OWN | `preview_hash` char(64), `notice_version` text(40), `notice_accepted` true | 201 application `submitted` | 409 preview is out of date, post not open; 403 `account_restricted`; 422 JOB-B14 | RL-WRITE / IK / `jobs.application.submit` |
| JOB-P28 | `POST /v1/me/applications/{applicationId}/withdraw` | Withdraw | USR OWN | `reason`? enum, `join_pool` bool default false | 200 application | 409 already concluded | RL-WRITE / IK / `jobs.application.withdraw` |
| JOB-P29 | `DELETE /v1/me/applications/{applicationId}` | Delete a draft, or the own copy of a finished application | USR OWN | — | 204 | 409 while submitted | RL-WRITE |
| JOB-P30 | `GET /v1/me/job-suggestions` | Suggestions with reasons | USR | `limit` max 20 | 200 list, `personalized` bool | — | RL-READ |
| JOB-P31 | `POST /v1/me/job-suggestions/{postingId}/feedback` | Say what does not fit, or reset | USR | `value` enum(more_like_this, not_this_kind, too_far, pay_too_low, wrong_level, reset_all) | 204 | — | RL-WRITE |
| JOB-P32 | `GET /v1/public/organizations/{orgHandle}/reviews` | Read reviews | PUB | Filters `type`, `year`, `role_family`; sort `-published_at` only | 200 list, `averages` or `not_enough_data` | — | RL-READ |
| JOB-P33 | `POST /v1/me/employer-reviews`; `GET` of the same route lists own reviews | Write and submit | USR | `org_id`, `type`, `ratings`, `good_text`, `improve_text`, `delay_days`? 0 to 90, `submit` bool | 201 review | 422 JOB-B23; 409 `duplicate` in 12 months | RL-WRITE / IK |
| JOB-P34 | `PATCH /v1/me/employer-reviews/{reviewId}` | Correct | USR OWN | Same fields; V | 200 review; a published review stays visible and the change waits as `pending_edit`, otherwise again `in_review` | 409 removed | RL-WRITE |
| JOB-P35 | `DELETE /v1/me/employer-reviews/{reviewId}` | Withdraw | USR OWN | — | 204 | — | RL-WRITE |
| JOB-P36 | `POST {o}/employer-reviews/{reviewId}/reply` | Reply in public | ORG:`jobs.employer_review.respond` | `text` text(2000) | 201 reply `in_review` | 409 reply exists | RL-WRITE / — / `jobs.employer_review.respond` |
| JOB-P37 | `GET /v1/public/pay-insights` | Pay figures | PUB | `role_id`, `country`, `region`?, `city`?, `experience_band`?, `currency` | 200 figures per source, or `suppressed` with `wider_group` | — | RL-SEARCH |
| JOB-P38 | `POST /v1/me/pay-reports`; `GET` of the same route lists own pay reports | Add own pay | USR | Fields of JOB-E08 | 201 report | 409 `duplicate`; 422 outside limits | RL-WRITE / IK |
| JOB-P39 | `DELETE /v1/me/pay-reports/{reportId}` | Withdraw | USR OWN | — | 204 | — | RL-WRITE |
| JOB-P40 | `POST {o}/job-promotions` | Order a campaign | ORG:`jobs.promotion.manage` | `posting_id`, `package_product_id`, `starts_on`, `audience` | 201 campaign with `checkout_ref` | 409 active campaign exists, post not open | RL-WRITE / IK / `jobs.promotion.manage` |
| JOB-P41 | `GET {o}/job-promotions` | Campaigns and results | ORG:`jobs.promotion.manage` | Filters `posting_id`, `status`; sort `-starts_on` | 200 list | — | RL-READ |
| JOB-P42 | `POST {o}/job-promotions/{campaignId}/stop` | Stop; on a scheduled campaign, cancel with a full refund | ORG:`jobs.promotion.manage` | — | 200 campaign, `unused_days` | 409 ended | RL-WRITE / IK / `jobs.promotion.manage` |
| JOB-P43 | `POST /v1/me/referral-requests` | Ask for a referral | USR | `posting_id`, `referrer_id`, `text` text(500), `shared_section_ids[]`, `share_outcome` bool default false | 201 referral | 422 not connected, not a member, limit, employer has referrals off | RL-OUT / IK |
| JOB-P44 | `GET /v1/me/referrals` | Asked, received and given | USR PTY | Filters `role` enum(candidate, referrer), `status`; sort `-created_at` | 200 list | — | RL-READ |
| JOB-P45 | `POST /v1/me/referrals/{referralId}/answer` | Give, decline or withdraw; the candidate changes outcome sharing | USR PTY | `action` enum(give, decline, withdraw, set_sharing), `share_outcome`? bool (candidate only), `relationship`?, `known_from`?, `known_to`?, `statement`? text(1000), `tie_declared`? | 200 referral | 422 JOB-B26; 422 `give` while the employer has referrals off | RL-WRITE / — / `jobs.referral.create` |
| JOB-P46 | `POST {o}/job-postings/{postingId}/external-postings` | Send to channels | ORG:`jobs.posting.publish` | `connection_ids[]` max 10 | 202 external postings `pending` | 409 post not open | RL-HEAVY / IK / `jobs.posting.publish` |
| JOB-P47 | `GET {o}/external-postings` | State per channel | ORG:`jobs.posting.read` | Filters `posting_id`, `direction`, `status`, `import_result`; sort `-updated_at` | 200 list | — | RL-READ |
| JOB-P48 | `POST {o}/job-imports` | Start an import, or deliver items | ORG:`jobs.distribution.manage` or API:`jobs.write` | `connection_id`, `items`? max 500 | 202 operation; result counts new, changed, duplicate, refused | 422 more than 5,000 items in a run | RL-HEAVY / IK / `jobs.distribution.manage` |
| JOB-P49 | `POST /v1/me/referrals` | Refer first | USR | `posting_id`, `candidate_id`, statement fields as JOB-P45 | 201 referral `given` | 422 JOB-B26, limit, employer has referrals off | RL-OUT / IK / `jobs.referral.create` |
| JOB-P50 | `DELETE {o}/external-postings/{externalPostingId}` | Take down in one channel, or resolve a doubtful import | ORG:`jobs.posting.publish` | `match_posting_id`? uuid for imports | 202 | — | RL-WRITE / — / `jobs.distribution.manage` |
| JOB-P51 | `POST /v1/staff/job-postings/{postingId}/decision` | Decide a held post | STF:`jobs.posting.review` | `decision` enum(approve, needs_changes, refuse), `rule_id`?, `text` text(2000), `reference_checked`? bool | 200 posting | 409 not in review | RL-WRITE / IK / `jobs.posting.review` |
| JOB-P52 | `POST /v1/me/applications/{applicationId}/remind` | One polite reminder | USR OWN | — | 204 | 422 before the date plus 3 days, or within 14 days | RL-OUT / IK |
| JOB-P53 | `POST /v1/me/applications/{applicationId}/deletion-request` | Ask the employer to delete the data | USR OWN | — | 202 `due_on` | 409 while submitted; 409 legal hold | RL-WRITE / IK / `jobs.application.delete_request` |
| JOB-P54 | `GET {o}/referral-settings`; `PUT` of the same route changes it | Allow or stop referrals | ORG:`jobs.referral.manage` | `referrals_allowed` bool; V | 200 setting | 412 | RL-WRITE / — / `jobs.referral.manage` |
| JOB-P55 | `POST /v1/me/applications/{applicationId}/replace-file` | Replace the résumé file once | USR OWN | `resume_version_id` or `file_id` | 200 application with `file_replaced_at` | 409 already opened by the employer, already replaced, or not submitted; 422 file not scanned clean | RL-WRITE / IK / `jobs.application.submit` |
| JOB-P56 | `PATCH {o}/employer-reviews/{reviewId}/reply` | Edit a refused reply and send it again | ORG:`jobs.employer_review.respond` | `text` text(2000); V | 200 reply `in_review` | 409 reply not refused | RL-WRITE / — / `jobs.employer_review.respond` |

### Examples

**JOB-P06 Publish**

```http
POST /v1/orgs/0192a7c0-1111-7abc-8def-000000000001/job-postings/0192a7c1-2222-7abc-8def-000000000002/publish
If-Match: "4"
Idempotency-Key: 5b0f3c1e9a7d4e21
```

```json
{ "publish_at": null, "notice_confirmed": false, "external_connection_ids": [] }
```

```json
{
  "id": "0192a7c1-2222-7abc-8def-000000000002",
  "status": "in_review",
  "version_no": 1,
  "review": {
    "expected_by": "2027-01-13T12:30:00Z",
    "findings": [
      { "kind": "hold", "field": "description", "quote": "refundable deposit of INR 2,000", "rule_id": "JOB-B04" }
    ]
  }
}
```

**JOB-P14 Explained fit**

```json
{
  "posting_id": "0192a7c1-2222-7abc-8def-000000000002",
  "version_no": 2,
  "computed_at": "2027-01-12T09:00:00Z",
  "dimensions": [
    { "key": "required_skill", "label": "SQL", "value": "meets", "reason": "Tested on 3 Nov 2026 at the level asked", "facts": [{ "type": "evidence", "id": "0192b0aa-3333-7abc-8def-000000000003", "level": "E3" }] },
    { "key": "required_skill", "label": "Python", "value": "unknown", "reason": "Python is not on your profile", "facts": [], "next_step": { "type": "add_skill" } },
    { "key": "pay", "label": "Pay", "value": "partly", "reason": "The range ends below your wish. Only you see this", "facts": [] }
  ]
}
```

**JOB-P27 Submit**

```json
{ "preview_hash": "9f2c5d0b7a1e4c3f8d6b2a90e1f7c4d58b3a6e2f1c0d9b8a7f6e5d4c3b2a1908", "notice_version": "apply-2027-01", "notice_accepted": true }
```

```json
{
  "id": "0192b1d4-4444-7abc-8def-000000000004",
  "posting_id": "0192a7c1-2222-7abc-8def-000000000002",
  "posting_version_no": 2,
  "status": "submitted",
  "candidate_status": "received",
  "submitted_at": "2027-01-12T09:14:03Z",
  "reply_due_on": "2027-01-26",
  "snapshot_id": "0192b1d4-5555-7abc-8def-000000000005"
}
```

**JOB-P12 Search** `GET /v1/public/jobs?q=data%20analyst&country=IN&city=Pune&radius_km=25&pay_min=60000000&currency=INR&pay_period=year&include_no_pay=false`

```json
{
  "data": [
    {
      "id": "0192a7c1-2222-7abc-8def-000000000002",
      "slug": "data-analyst-pune",
      "title": "Data analyst",
      "organization": { "handle": "example-foods", "name": "Example Foods", "verified": true },
      "work_mode": "hybrid",
      "places": ["Pune"],
      "pay": { "min": { "amount_minor": 70000000, "currency": "INR" }, "max": { "amount_minor": 95000000, "currency": "INR" }, "period": "year" },
      "published_at": "2027-01-10T05:00:00Z",
      "confirmed_open_at": "2027-01-10T05:00:00Z",
      "closes_on": "2027-02-09",
      "promoted": false
    }
  ],
  "total": 1,
  "order_reason": "text_role_place_freshness",
  "limiting_filter": null,
  "page": { "next_cursor": null, "has_more": false }
}
```

### Events

JOB-V05 is an addition to the event register: search, the pipeline and drives need to know about changes to an open post.

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| JOB-V01 | `jobs.posting.published` | State becomes `open` from draft, review or schedule | `posting_id`, `version_no`, `requisition_id`, `audience`, `role_id`, `skill_ids[]`, `country`, `closes_on`, `client_org_id`? | PLT indexes and matches alerts; SKL updates requirement maps; CAR updates gap sources; CAM links the drive; JOB-F12 sends to channels | Internal and campus posts carry `audience`; PLT must not index them for the public |
| JOB-V02 | `jobs.posting.closed` | State becomes `closed`, `removed` or `paused` | `posting_id`, `state`, `reason`, `undecided_count`, `closed_at` | PLT removes it from search within 10 seconds; REC lists open answers, starts the 30-day period on closing, and after 30 days (config) of `removed` ends undecided applications (JOB-F06.R10); CAM informs the drive | A later JOB-V01 or JOB-V05 for the same post may restore it after a pause; compare `occurred_at` |
| JOB-V03 | `jobs.application.submitted` | Submission is stored | `application_id`, `posting_id`, `posting_version_id`, `account_id`, `snapshot_id`, `source`, `referral_id`?, `drive_id`?, `submission_id`?, `reopened_by`? enum(platform, institution), `submitted_at` | REC creates one record, or reactivates it when `reopened_by` is set; CAM updates participation; PLT confirms to the candidate; CAR counts it if consent exists | Natural key `application_id`. P3: no answers, contact details or evidence in the event |
| JOB-V04 | `jobs.application.withdrawn` | Candidate withdraws, or account erasure closes it | `application_id`, `posting_id`, `account_id`, `withdrawn_at`, `reason_code`? | REC closes the record, interviews, tests and offers and hides contact data; CAM updates; PLT stops reminders | Handled before other waiting events of the same application |
| JOB-V05 | `jobs.posting.updated` | A new version of an open post, a new closing date, a confirmation or the end of a pause | `posting_id`, `version_no`, `state`, `changed_fields[]`, `applicants_told` bool, `closes_on`, `confirmed_open_at` | PLT refreshes the index; REC shows the new version to the team; CAM checks drive terms; JOB-F12 updates channels | Only the newest version counts; older ones are skipped |

## REC: Recruitment

### Operations

`{c}` stands for `/v1/orgs/{orgId}/candidates/{candidateId}`. Pay fields are left out for callers without `recruitment.candidate.read_pay`.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-P01 | `POST {o}/requisitions` | Create | ORG:`recruitment.requisition.create` | Fields of REC-E01, `template_id`? | 201 requisition | — | RL-WRITE / IK / `recruitment.requisition.create` |
| REC-P02 | `GET {o}/requisitions` | List | ORG:`recruitment.requisition.read` | Filters `status`, `unit_id`, `mine` bool, `awaiting_my_approval` bool; sort `-updated_at`, `target_start_on` | 200 list | — | RL-READ |
| REC-P03 | `GET {o}/requisitions/{requisitionId}` | Read with team, stages, approval | ORG:`recruitment.requisition.read` | — | 200 requisition | — | RL-READ |
| REC-P04 | `PATCH {o}/requisitions/{requisitionId}` | Edit, hold, resume or cancel | ORG:`recruitment.requisition.create` | REC-E01 fields, `status`? enum(on_hold, approved, cancelled), `reason`?, `keep_offer_ids[]`? with hold or cancel; V | 200 requisition, `approval_restarted` bool | 409 state; 422 a sent offer is neither withdrawn nor named to be kept, with `open_offers[]` | RL-WRITE / — / `recruitment.requisition.update` |
| REC-P05 | `POST {o}/requisitions/{requisitionId}/submit` | Ask for approval | ORG:`recruitment.requisition.create` | `approver_ids[]` 1 to 5 | 200 `pending_approval` | 422 requester among approvers | RL-WRITE / IK / `recruitment.requisition.submit` |
| REC-P06 | `POST {o}/requisitions/{requisitionId}/decision` | Approve, send back or refuse | ORG:`recruitment.requisition.approve` | `decision` enum(approve, send_back, refuse), `reason`? text(1000), needed unless approve; V | 200 requisition | 422 own request; 409 not this person's turn | RL-WRITE / IK / `recruitment.requisition.approve` |
| REC-P07 | `PUT {o}/requisitions/{requisitionId}/team` | Set the hiring team | ORG:`recruitment.team.manage` | `members[]` {`account_id`, `team_role`}, 1 to 30; V | 200 team | 422 not a member of the organization or agency | RL-WRITE / — / `recruitment.team.manage` |
| REC-P08 | `GET {o}/requisitions/{requisitionId}/candidates` | Board or list | ORG:`recruitment.candidate.read` | Filters `stage_id`, `status`, `flag` enum(check_needed, reply_due, not_opened), `source`, `owner_id`, `skill`, `evidence_level_min`, `q` text(100); sort `submitted_at` (default), `-last_activity_at`, `name` | 200 list with counts per stage | 422 for any other sort key, for example fit | RL-READ |
| REC-P09 | `GET {c}` | Candidate page: snapshot, answers, evidence state, history, notes | ORG:`recruitment.candidate.read` and `jobs.application.read` | `include[]` enum(snapshot, notes, history, earlier) | 200 record | 404 after withdrawal for the snapshot part | RL-READ / — / access log |
| REC-P10 | `POST {c}/move` | Change stage, undo or reopen | ORG:`recruitment.candidate.move` | `action` enum(move, undo, reopen), `stage_id`?, `reason`? text(500); V | 200 record, `undo_until` | 412 with `changed_by`, `changed_at`; 409 withdrawn; 409 newer application (REC-F02.R9) | RL-WRITE / IK / `recruitment.candidate.move` |
| REC-P11 | `POST {o}/requisitions/{requisitionId}/bulk-actions` | Preview, then run one action | ORG: permission of the action; reject needs `recruitment.candidate.reject` and role `recruiter` or `agency_recruiter` | `mode` enum(preview, run, cancel), `action` enum(move, reject, message, hold, assign_test), `candidate_ids[]` max 100, `params`, `preview_token`? | 200 preview {`included`, `excluded[]` {`id`, `cause`}, `message`}; run 202 operation, `undo_until` | 409 preview out of date; 422 REC-B07 | RL-HEAVY / IK / audit of the action |
| REC-P12 | `POST {c}/notes` | Add an internal note | ORG:`recruitment.candidate.comment` | `text` text(5000) | 201 note, `warnings[]` | — | RL-WRITE |
| REC-P13 | `POST {c}/hold` | Hold or resume | ORG:`recruitment.candidate.move` | `on_hold` bool, `next_update_on`? date, `reason`? text(500); V | 200 record | 422 date over 30 days | RL-WRITE / — / `recruitment.candidate.move` |
| REC-P14 | `POST {c}/screening-flags/{questionId}` | Confirm or override a flag | ORG:`recruitment.candidate.move` | `state` enum(confirmed, overridden), `note` text(1000), required to override | 200 flag; `confirmed` returns a rejection draft and rejects nobody | 409 already resolved | RL-WRITE / — / `recruitment.screening.resolve` |
| REC-P15 | `POST {c}/assessments` | Send a test | ORG:`recruitment.assessment.assign` | `assessment_version_id`, `due_at`, `reuse_allowed` bool, `message`? text(1000) | 201 `assignment_id`, state `invited`, `total_minutes_for_job` | 422 REC-B10 | RL-OUT / IK / `recruitment.assessment.assign` |
| REC-P16 | `GET {c}/assessments` | State and result by skill, read from ASM | ORG:`recruitment.assessment.read` | — | 200 list with `due_at`, `extended_at` | 502, 504 when ASM does not answer | RL-READ / — / each read |
| REC-P17 | `POST /v1/me/applications/{applicationId}/adjustment-requests` | Ask for adjustments, or withdraw the request | USR OWN | `for` enum(interview, test), `needs[]`, `request_text`? text(2000), `action`? enum(ask, withdraw), default ask; `withdraw` is for `interview` only, withdraws every request in `requested` or `arranged` and removes the arrangement from interviews; a test adjustment is ended by ASM-P50 | 201 request. `test` is passed to ASM and leaves no copy in REC | 409 one request is open | RL-WRITE / IK |
| REC-P18 | `POST {c}/adjustments/{adjustmentId}/answer` | Arrange or explain | ORG:`recruitment.adjustment.read`, adjustment contact only | `status` enum(arranged, partly_arranged, not_possible), `arrangement`? text(500), `answer_reason`? text(1000) | 200 request | 422 reason missing | RL-WRITE / — / `recruitment.adjustment.answer` |
| REC-P19 | `POST {c}/interviews` | Offer times or book | ORG:`recruitment.interview.schedule` | Fields of REC-S07: `kind`, `mode`, `duration_min`, `participants[]`, `offered_slots[]` 1 to 10, `tz`, `room` or `address`, `fallback_phone`?, `candidate_brief`?, `book_directly` bool | 201 interview, `calendar_not_checked[]` | 409 slot taken with `alternatives[]`; 422 REC-B12 | RL-OUT / IK / `recruitment.interview.schedule` |
| REC-P20 | `GET {o}/interviews` | Own or team interviews | ORG:`recruitment.interview.read` | Filters `mine` bool, `status`, `starts_after`, `starts_before`, `scorecard` enum(missing, submitted); sort `starts_at` | 200 list; the pack needs `recruitment.interview.conduct` | — | RL-READ |
| REC-P21 | `PATCH {o}/interviews/{interviewId}` | Move, change people or place | ORG:`recruitment.interview.schedule` | Changed fields, `message`? text(1000); V | 200 interview, `sequence` | 409 slot taken, completed | RL-OUT / — / `recruitment.interview.schedule` |
| REC-P22 | `POST {o}/interviews/{interviewId}/cancel` | Cancel | ORG:`recruitment.interview.schedule` | `reason` text(300), `offer_new_times` bool | 200 interview | 409 completed | RL-WRITE / IK / `recruitment.interview.cancel` |
| REC-P23 | `POST {o}/interviews/{interviewId}/outcome` | Held or no-show | ORG:`recruitment.interview.conduct` | `outcome` enum(completed, no_show), `absent_party`? | 200 interview | 422 before start plus 15 minutes | RL-WRITE / IK / `recruitment.interview.outcome` |
| REC-P24 | `GET /v1/me/interviews/{interviewId}` | Candidate's view | USR PTY | — | 200 times, zone, people, place, brief | — | RL-READ |
| REC-P25 | `POST /v1/me/interviews/{interviewId}/respond` | Choose, propose, move, cancel, state | USR PTY | `action` enum(choose, propose, ask_move, cancel, state_absence), `slot`?, `slots[]`? max 3, `text`? text(1000), `short_notice_ok`? bool | 200 interview | 409 slot taken with `alternatives[]`; open to a restricted account (access control §3.1) | RL-WRITE / IK |
| REC-P26 | `GET {c}/scorecards` | Read | ORG:`recruitment.scorecard.read` | — | 200 `own`, `others[]` or `others_hidden` with counts | — | RL-READ |
| REC-P27 | `PUT {o}/interviews/{interviewId}/scorecard` | Save the own draft, or amend | ORG:`recruitment.scorecard.submit`, assigned | `topics[]`, `summary`?, `recommend`, `tie_declared`, `amend_reason`?; V | 200 scorecard, `warnings[]` | 403 not assigned | RL-WRITE |
| REC-P28 | `POST {o}/interviews/{interviewId}/scorecard/submit` | Submit, or waive a missing card | ORG:`recruitment.scorecard.submit`; waive: `recruitment.decision.record` | `waive_for`? account ID, `waive_reason`? text(500) | 200 scorecard | 422 topics open | RL-WRITE / IK / `recruitment.scorecard.submit` |
| REC-P29 | `POST {c}/decisions` | Record a decision | ORG:`recruitment.decision.record`; reject also `recruitment.candidate.reject` | `type` enum(reject, prepare_offer, reopen), `reason_code`?, `reason_note`?, `support[]`, `missing_scorecards_reason`?, `message_text`?, `send_at`?, `feedback`?, `tie_declared` bool; V | 201 decision, `undo_until` | 422 REC-B04, REC-B15; 403 service account; 409 open decision; 409 newer application on reopen (REC-F02.R9) | RL-WRITE / IK / `recruitment.candidate.reject` or `recruitment.decision.record` |
| REC-P30 | `POST {c}/decisions/{decisionId}/undo` | Undo, or answer a review request | ORG:`recruitment.decision.record` | `action` enum(undo, answer_review), `answer`? text(2000), `outcome`? enum(kept, corrected) | 200 decision | 409 undo period over; 422 same person answers (GEN-B24). With one active member the request goes to platform staff instead (REC-F06.R8), who answer in the support ticket (TRS-P25) | RL-WRITE / IK / `recruitment.decision.undo` |
| REC-P31 | `POST {c}/offers` | Create a draft or a new version | ORG:`recruitment.offer.prepare` | Fields of REC-S11 | 201 offer, `differences[]` | 409 no decision, an accepted offer exists | RL-WRITE / IK / `recruitment.offer.prepare` |
| REC-P32 | `PATCH {o}/offers/{offerId}` | Edit before sending; move `answer_by` later after sending | ORG:`recruitment.offer.prepare` | Offer fields; V; after sending, also `conditions[]` {`condition_id`, `state` enum(met, waived, not_met)}; `not_met` starts the response time and tells the candidate; `change_request_answer`? text(2000), also after sending | 200 offer | 409 sent, except `answer_by`, condition states and the change answer; 422 REC-B19 | RL-WRITE / — / `recruitment.offer.prepare` |
| REC-P33 | `POST {o}/offers/{offerId}/submit` | Ask for approval | ORG:`recruitment.offer.prepare` | `approver_id`? | 200 `pending_approval` or `approved` | 422 required term missing | RL-WRITE / IK |
| REC-P34 | `POST {o}/offers/{offerId}/approval` | Approve or send back | ORG:`recruitment.offer.approve` +SU | `decision` enum(approve, send_back), `reason`?, `tie_declared` bool; V | 200 offer | 422 REC-B17 | RL-WRITE / IK / `recruitment.offer.approve` |
| REC-P35 | `POST {o}/offers/{offerId}/send` | Send; +SU when there is no second approver | ORG:`recruitment.offer.send` | `message`? text(2000); V | 200 `sent`; an earlier open version becomes `superseded` | 409 not approved, post removed | RL-OUT / IK / `recruitment.offer.send` |
| REC-P36 | `POST {o}/offers/{offerId}/withdraw` | Withdraw, or end after acceptance | ORG:`recruitment.offer.withdraw` +SU | `reason_code`, `reason_text` text(1000), `second_person_id`? required after acceptance, except with one active member (REC-F07.R9) | 200 offer, or 202 until the second person confirms by the same operation | 409 already answered; 422 `condition_not_met` without the decision of REC-P71 | RL-WRITE / IK / `recruitment.offer.withdraw` |
| REC-P37 | `GET /v1/me/offers/{offerId}` | Candidate reads the offer | USR PTY | — | 200 offer, `differences[]`, letter link | — | RL-READ |
| REC-P38 | `POST /v1/me/offers/{offerId}/respond` | Accept, decline, ask for change, end | USR PTY `recruitment.offer.accept`; +SU to accept | `action` enum(accept, decline, ask_change, end, answer_condition, did_not_start, take_back_did_not_start, dispute_did_not_start), `version_no`, `condition_id`? with `answer_condition`, `text`? text(2000), `pay_insight_consent`? bool, `legal_name`? text 1 to 200, with `accept` | 200 offer | 409 version replaced, expired, withdrawn; 422 drive policy; open to a restricted account (access control §3.1); 409 on `accept` while the organization is restricted | RL-WRITE / IK / `recruitment.offer.accept` |
| REC-P39 | `POST {o}/candidate-messages`; `GET` lists scheduled messages; `DELETE …/{messageId}` cancels one before `send_at` | Send or schedule | ORG:`recruitment.message.send` | `candidate_ids[]` max 100, `template_key`?, `text` text(5000), `send_at`? | 202 result per person | 422 empty fields by person; 409 rejection text without decision; 409 already sent, on cancel | RL-OUT / IK / `recruitment.message.send` |
| REC-P40 | `GET {o}/message-templates` | Read templates | ORG:`recruitment.message.send` | Filters `key`, `lang` | 200 list | — | RL-READ |
| REC-P41 | `PUT {o}/message-templates/{templateKey}` | Edit | ORG:`recruitment.template.manage` | `lang`, `subject` text(150), `body` text(5000); V | 200 template | 422 unknown field | RL-WRITE / — / `recruitment.template.manage` |
| REC-P42 | `GET {o}/replies-due` | Candidates waiting for an answer | ORG:`recruitment.candidate.read` | Filters `requisition_id`, `owner_id`, `overdue` bool; sort `reply_due_on` | 200 list, `reply_record` | — | RL-READ |
| REC-P43 | `GET {o}/people-search` | Search people who opted in, or open one | ORG:`recruitment.search.use` | `purpose` text(200) or `requisition_id`; `role_id`, `skill` with `level_min` E0 to E4, `experience_min`, `country`, `city`, `radius_km`, `work_mode`, `lang`, `notice_max_days`, `person_ref`?; sort `-availability_confirmed_at` (default), `distance`, `-skills_shown` | 200 list with `matches[]`, `unknown[]`; no contact, pay or age | 402 plan; 422 no role or skill | RL-SEARCH, 100 openings a day / — / each search and opening |
| REC-P44 | `POST {o}/talent-pools` | Create, rename or archive (`pool_id` given) | ORG:`recruitment.pool.manage` | `pool_id`?, `name`, `purpose`, `role_ids[]`, `status`? | 201 or 200 pool | 409 `duplicate` name | RL-WRITE / IK / `recruitment.pool.manage` |
| REC-P45 | `GET {o}/talent-pools` | Pools, with members of one | ORG:`recruitment.pool.manage` | `pool_id`?, `status`; sort `name`, `-updated_at` | 200 list | — | RL-READ |
| REC-P46 | `POST {o}/talent-pools/{poolId}/members` | Invite | ORG:`recruitment.pool.manage` | `person_ref`, `message`? text(500) | 202 `invited` | 422 neutral `contact_not_possible` | RL-OUT / IK / `recruitment.pool.manage` |
| REC-P47 | `DELETE {o}/talent-pools/{poolId}/members/{memberId}` | Remove | ORG:`recruitment.pool.manage` | — | 204 | — | RL-WRITE / — / `recruitment.pool.manage` |
| REC-P48 | `POST {o}/outreach` | First message or follow-up | ORG:`recruitment.outreach.send` | `person_ref`, `kind`, `posting_id`? or `purpose` text(200), `text` text(1500) | 202 message | 422 neutral `contact_not_possible`; 402 plan | RL-OUT and REC-B23 / IK / `recruitment.outreach.send` |
| REC-P49 | `POST /v1/me/outreach/{messageId}/respond` | Answer | USR PTY | `answer` enum(interested, declined), `share_contact` bool | 200 message, `conversation_id`? | 409 answered | RL-WRITE / IK |
| REC-P50 | `GET /v1/me/talent-pools` | Pools that hold the person | USR OWN | — | 200 list with organization, purpose, consent end | — | RL-READ |
| REC-P51 | `POST /v1/me/talent-pools/{memberId}/respond` | Agree, decline, renew, leave | USR OWN | `action` enum(agree, decline, renew, leave) | 200 membership | 409 pool archived | RL-WRITE / IK |
| REC-P52 | `GET {o}/pipeline-templates` | List with versions | ORG:`recruitment.requisition.read` | Filters `status`, `unit_id` | 200 list | — | RL-READ |
| REC-P53 | `PUT {o}/pipeline-templates/{templateId}/draft` | Save a draft | ORG:`recruitment.workflow.manage` | Fields of REC-E03; V | 200 template, `problems[]` | 422 REC-B03 for a forbidden automation | RL-WRITE |
| REC-P54 | `POST {o}/pipeline-templates/{templateId}/publish` | Publish, or apply to a running job | ORG:`recruitment.workflow.manage`; apply: `recruitment.candidate.move` | `apply_to_requisition_id`?, `stage_map`? | 200 template version | 409 newer version; 422 stage without target | RL-WRITE / IK / `recruitment.workflow.manage` |
| REC-P55 | `GET {o}/recruitment-analytics` | Process figures | ORG:`recruitment.analytics.read` | `metric[]`, `from`, `to` max 36 months, `unit_id`, `role_id`, `requisition_id`; max 3 filters | 200 figures with definition, count, `suppressed` | — | RL-READ |
| REC-P56 | `GET {o}/recruitment-analytics/fairness` | Selection rates by group; `format=csv` for a file | ORG:`recruitment.analytics.read` | `from`, `to`, `role_id`?, `format` enum(json, csv) | 200 rates, counts, unknown share, `look_closer` | — | RL-HEAVY / — / `recruitment.analytics.read` |
| REC-P57 | `PUT /v1/me/applications/{applicationId}/equality-response` | Give, change or remove (`answers` null) voluntary data | USR OWN | `answers`, `consent` true | 204 | 409 application closed | RL-WRITE |
| REC-P58 | `POST {o}/client-engagements` | Propose | ORG:`recruitment.client.manage` | Fields of REC-E13 | 201 `proposed` | 422 organization unverified; 409 `duplicate` | RL-WRITE / IK / `recruitment.client.manage` |
| REC-P59 | `POST {o}/client-engagements/{engagementId}/respond` | Accept, refuse or end | ORG:`recruitment.client.manage` of the named party | `action` enum(accept, refuse, end), `reason`? text(500) | 200 engagement | 409 state | RL-WRITE / IK / `recruitment.client.manage` |
| REC-P60 | `GET {o}/client-engagements` | List | ORG:`recruitment.client.manage` or `recruitment.submission.create` | Filters `side` enum(agency, client), `status` | 200 list | — | RL-READ |
| REC-P61 | `POST {o}/candidate-submissions` | Propose a person for a job (agency), or add by hand | ORG:`recruitment.submission.create` or `recruitment.candidate.create` | `kind`, `requisition_id`, `engagement_id`?, `account_id`? or `invite_email`?, `note`? text(1000) | 202 `awaiting_candidate` | 422 neutral `not_available`; 409 engagement not active | RL-OUT / IK / `recruitment.submission.create` |
| REC-P62 | `GET {o}/candidate-submissions` | List with ownership ends | ORG:`recruitment.submission.create` | Filters `status`, `engagement_id`, `requisition_id`; sort `-created_at`, `owned_until` | 200 list | — | RL-READ |
| REC-P63 | `POST /v1/me/candidate-submissions/{submissionId}/respond` | Confirm (opens an application draft) or decline | USR PTY | `action` enum(confirm, decline) | 200 submission, `application_id`? | 409 expired | RL-WRITE / IK |
| REC-P64 | `GET {c}/handover` | Fields, sources, receiver, state | ORG:`recruitment.handover.send` | — | 200 handover | 409 offer not accepted | RL-READ |
| REC-P65 | `POST {c}/handover` | Send, or download a file | ORG:`recruitment.handover.send` | `fields`, `mode` enum(connected, file) | 202 `sent` | 409 `state_conflict` already sent or `unknown`; 422 missing fields | RL-HEAVY / IK / `recruitment.handover.send` |
| REC-P66 | `POST {c}/handover/update` | Started, moved date, did not start | ORG:`recruitment.handover.send` | `change` enum(started, date_moved, did_not_start), `start_date`?; `did_not_start` needs the record of REC-F07.R10 | 202 handover | 409 not sent | RL-WRITE / IK / `recruitment.handover.send` |
| REC-P67 | `POST {o}/candidate-exports` | Export candidates of one job | ORG:`recruitment.candidate.export` +SU | `requisition_id`, `reason` text(300), `fields[]` | 202 operation; link valid 24 hours | 403 | RL-HEAVY / IK / `recruitment.candidate.export` |
| REC-P68 | `GET /v1/me/employer-contacts` | First messages and submissions waiting | USR OWN | Filters `kind` enum(outreach, submission), `status`; sort `-created_at` | 200 list, `appearances` by kind of organization, from 10 upwards | — | RL-READ |
| REC-P69 | `GET {o}/requisitions/{requisitionId}/impact` | What a hold or cancel touches | ORG:`recruitment.requisition.create` | — | 200 `posting`, `candidate_counts` by stage, `open_offers[]` {`offer_id`, `candidate_id`, `answer_by`} | — | RL-READ |
| REC-P70 | `POST {c}/assessments/{assignmentId}` | Extend once, or cancel, a test invitation | ORG:`recruitment.assessment.assign` | `action` enum(extend, cancel), `due_at`? for extend, `reason`? text(500), required for cancel | 200 assignment with `due_at`, `extended_at` | 409 already extended, submitted or cancelled; 422 due date outside 2 to 30 days | RL-OUT / IK / `recruitment.assessment.assign` |
| REC-P71 | `POST {o}/offers/{offerId}/conditions/{conditionId}/decision` | Decide a condition marked not met | ORG:`recruitment.decision.record` +SU | `outcome` enum(met, waived, offer_ends), `reason` text(1000), `tie_declared` bool; V | 200 offer with the decider, time and reason | 409 candidate's response time still runs; 403 service account; 422 declared tie | RL-WRITE / IK / `recruitment.decision.record` |
| REC-P72 | `POST {o}/offers/{offerId}/did-not-start` | Record that the person did not start, take that record back, or dispute the candidate's record | ORG:`recruitment.offer.withdraw` +SU | `action` enum(record, confirm, cancel, take_back, dispute), `text` text(1000), `second_person_id`? with `record` | 200 offer with `not_started`; `record` is pending until the second person sends `confirm` with step-up, or for 24 hours with one active member, and `cancel` drops it meanwhile, and `dispute` opens a support ticket of category `hiring` linked to the offer, answered on the support desk (TRS-S11, TRS-P25) | 409 offer not accepted; 422 before the start date or more than 30 days (config) after it, for record | RL-WRITE / IK / `recruitment.offer.withdraw` |
| REC-P77 | `POST /v1/staff/offers/{offerId}/did-not-start/decide` | Decide a disputed did-not-start record raised by support ticket | STF:`trust.case.decide` | `outcome` enum(upheld, removed), `reason` 20–1000 | 200 offer; both sides are told; `removed` restores the offer and counts under REC-B21 as the facts require | 409 no open dispute | RL-WRITE / IK / `trust.case.decide` |
| REC-P73 | `POST /v1/me/applications/{applicationId}/review-request` | Ask for a review of a rejection | USR OWN | `text` text 20 to 2,000 | 201 `requested_at`, `answered_as` expected | 409 no sent rejection, or already asked | RL-WRITE / IK |
| REC-P74 | `POST {o}/client-engagements/{engagementId}/review-links`; `GET` lists them with openings | Invite a client contact to a reviewer link | ORG:`recruitment.submission.create` | `requisition_id`, `recipient_email`, `expires_on`? | 201 link with `expires_at`; the address receives the link | 422 client has an account, agreement not checked, or job outside the engagement; 409 engagement not active | RL-OUT / IK / `recruitment.submission.create` |
| REC-P75 | `POST {o}/client-engagements/{engagementId}/review-links/{linkId}/revoke` | Revoke a link at once | ORG:`recruitment.submission.create` or `recruitment.client.manage` of the agency | — | 204 | — | RL-WRITE / — / `recruitment.submission.create` |
| REC-P76 | `POST /v1/public/review-links/open` | Open a reviewer link | PUB with token | `token`, `code`? | 200 job title, agency name, expiry, `candidates[]` {`display_name`, `profile_sections`, `evidence[]`, `answers[]`, `work_links[]`, `confirmed_on`} | 403 `code_required`, and a code is sent to the address; 404 expired, revoked, ended or wrong code | RL-AUTH, and per link: 5 wrong codes lock it for 1 hour, at most 3 code sends an hour (config) / — / each opening |

The confirmation of a second person in REC-P36 uses the same operation with the same reason and the ID of the first request. Attempts by one person to do both answer 422, except where the organization has only one active member (REC-F07.R9): the answer is 202, the end takes effect after 24 hours (config) and the same person may cancel it before then.

**Reviewer links.** REC-P76 returns only submissions of that engagement and job in state `confirmed`, from the snapshot the candidate confirmed. It never returns email, phone, pay, notes, scorecards, decisions, adjustment or equality data. A candidate who withdrew, or whose application is paused, is left out. Responses are not cached.

**Paused applications.** While the organization is restricted, every ORG operation that reads or changes a candidate's application, record, interview, test, offer or message, or exports them, answers 403 `not_permitted`. While the candidate has asked for account deletion, moves, decisions, offers and messages (REC-P10, REC-P29, REC-P31, REC-P35, REC-P39) answer 409 `state_conflict`.

### Examples

**REC-P10 Move**

```json
{ "action": "move", "stage_id": "0192c000-0003-7abc-8def-000000000013", "reason": null }
```

```json
{
  "id": "0192b1d5-6666-7abc-8def-000000000006",
  "stage": { "id": "0192c000-0003-7abc-8def-000000000013", "name": "Interview", "type": "interview" },
  "status": "active",
  "version": 7,
  "undo_until": "2027-01-14T10:52:00Z"
}
```

A stale version answers 412:

```json
{
  "type": "https://docs.talentsphere.example/problems/version-conflict",
  "title": "Someone else changed this candidate",
  "status": 412,
  "code": "version_conflict",
  "request_id": "0192b1d6-7777-7abc-8def-000000000007",
  "changed_by": { "name": "Asha R" },
  "changed_at": "2027-01-14T10:42:11Z",
  "current": { "version": 7, "stage_type": "interview" }
}
```

**REC-P11 Bulk preview**

```json
{ "mode": "preview", "action": "reject", "candidate_ids": ["0192b1d5-6666-7abc-8def-000000000006", "0192b1d5-6667-7abc-8def-000000000008"], "params": { "reason_code": "position_filled", "template_key": "rejection" } }
```

```json
{
  "included": 1,
  "excluded": [{ "id": "0192b1d5-6667-7abc-8def-000000000008", "cause": "not_opened" }],
  "message": "The job was filled before your application was decided.",
  "preview_token": "pv_8f1c2b",
  "undo_minutes": 10
}
```

**REC-P29 Reject with feedback**

```json
{
  "type": "reject",
  "reason_code": "requirement_not_met",
  "reason_note": "SQL joins were not shown in the structured interview.",
  "support": ["topic:0192c100-0001-7abc-8def-000000000021"],
  "message_text": "Thank you for the time you gave us. We were looking for stronger SQL for this role.",
  "send_at": null,
  "feedback": { "items": [{ "skill_id": "0192d000-0001-7abc-8def-000000000031", "result": "partly" }], "comment": "Practise joins over several tables." }
}
```

```json
{ "id": "0192b200-8888-7abc-8def-000000000009", "type": "reject", "status": "recorded", "decided_by": { "name": "Vikram S" }, "undo_until": "2027-01-20T11:10:00Z" }
```

**REC-P38 Accept**

```json
{ "action": "accept", "version_no": 2, "pay_insight_consent": false }
```

```json
{ "id": "0192b300-9999-7abc-8def-000000000010", "version_no": 2, "status": "accepted", "answered_at": "2027-01-25T06:20:41Z", "start_date": "2027-03-01", "copy_file_id": "0192b300-aaaa-7abc-8def-000000000011" }
```

**REC-P26 Scorecards before the own card is submitted**

```json
{ "own": { "status": "draft", "topics": [] }, "others": null, "others_hidden": { "submitted": 1, "requested": 2, "reason": "submit_own_first" } }
```

### Events

REC-V06 is an addition to the event register: a declined, expired, withdrawn or ended offer changes the candidate's status, the drive policy and the handover.

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| REC-V01 | `recruitment.candidate.stage_changed` | First opening, move, hold, resume, reopen, lapse | `candidate_record_id`, `application_id`, `posting_id`, `from_stage_type`, `to_stage_type`, `candidate_status`, `next_update_on`?, `correction` bool, `changed_at` | JOB sets the status and history; CAM updates the drive; PLT notifies when the status changed | A move is published after its undo period when it would notify the candidate, otherwise at once. No stage name, actor or note |
| REC-V02 | `recruitment.interview.scheduled` | Booked, moved or cancelled | `interview_id`, `application_id`, `candidate_record_id`, `change` enum(scheduled, moved, cancelled), `starts_at`, `ends_at`, `tz`, `mode`, `participant_ids[]`, `sequence` | PLT writes calendar entries and reminders; MSG opens the thread | Lower `sequence` is ignored. No adjustment data |
| REC-V03 | `recruitment.offer.sent` | A version is sent | `offer_id`, `offer_version`, `application_id`, `candidate_record_id`, `account_id`, `answer_by` | JOB sets `offer`; CAM checks its policy; PLT notifies and plans reminders | No pay in the event. A higher version replaces the lower |
| REC-V04 | `recruitment.offer.accepted` | Candidate accepts | `offer_id`, `offer_version`, `application_id`, `candidate_record_id`, `posting_id`, `account_id`, `org_id`, `unit_id`?, `job_title`, `start_date`, `employment_type`, `accepted_at` | JOB sets `hired`; CAM applies the one-offer rule; ORG prepares an invitation; CAR proposes to close the goal; CRD plans the start confirmation | Natural key `offer_id`. No pay in the event or logs |
| REC-V05 | `recruitment.candidate.rejected` | A rejection is sent after undo or delay | `candidate_record_id`, `application_id`, `account_id`, `reason_code`, `feedback_shared` bool, `decided_at` | JOB sets `not_selected`; CAM updates; CAR uses it with consent; PLT notifies | Never published for a recorded but unsent decision. No text and no decider |
| REC-V06 | `recruitment.offer.closed` | Offer declined, expired, withdrawn or ended after acceptance | `offer_id`, `offer_version`, `application_id`, `candidate_record_id`, `account_id`, `outcome` enum(declined, expired, withdrawn, ended), `ended_by` enum(candidate, employer, system), `closed_at` | JOB sets `offer_closed`; REC returns a filled requisition to `approved`; CAM frees the student from the one-offer rule; ORG closes the invitation; CAR and CRD drop planned steps; PLT stops reminders | `ended` after REC-V04 with the same `offer_id` cancels its effects. A superseded version publishes nothing |
