# API: projects, career development and mentorship

Operations and events of PRJ, CAR and MNT. Style, headers, access codes, errors, rate classes and event rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md). Attribute rules are in the [data part](DATA.md). In the last column, a rate class is named only when it is not RL-READ for reads or RL-WRITE for writes; "V" means that `If-Match` is required.

## PRJ — Projects and portfolio

The operations of PRJ-F01 and PRJ-F04 belong to R1.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-P01 | `GET /v1/me/projects` | Own projects | USR | `status`, `kind`, `origin_type`, `q` (100); sort `updated_at`, `title` | 200 list of cards | — | — |
| PRJ-P02 | `POST /v1/me/projects` | Create a draft | USR `projects.project.manage` | Any PRJ-E01 content field; `title` needed | 201 project | 422 PRJ-B15 limit | IK |
| PRJ-P03 | `GET /v1/projects/{projectId}` | Read a project | USR, by visibility, membership or an open request | — | 200 project, limited by PRJ-B03 | 404 when hidden | — |
| PRJ-P04 | `PATCH /v1/projects/{projectId}` | Change content or visibility | USR + OWN, or PTY with `edit` for content | Changed fields | 200 project | 403 on visibility by a member, or a visibility other than `only_me` under 18 (PRJ-B18); 409 when restricted | V |
| PRJ-P05 | `POST /v1/projects/{projectId}/publish` | Publish | USR + OWN `projects.project.publish` | `visibility`, `rights_confirmed` true, `rights_text_version` | 200 project | 422 missing items, listed by field; 403 visibility other than `only_me` under 18 (PRJ-B18) | IK, audit `project.published` |
| PRJ-P06 | `POST /v1/projects/{projectId}/archive` | Take down | USR + OWN | — | 200 project | 409 not published | — |
| PRJ-P07 | `DELETE /v1/projects/{projectId}` | Delete | USR + OWN | — | 204; with members, ownership is offered to those with `manage` for 30 days (PRJ-F05) | 409 when restricted by an open case | V, audit `project.deleted` |
| PRJ-P08 | `POST /v1/projects/{projectId}/assets` | Attach an uploaded file | OWN or `edit` | `file_id`, `kind`, `caption?`, `alt_text?`, `is_decorative` | 201 asset | 409 scan not clean; 422 limit | — |
| PRJ-P09 | `PATCH /v1/projects/{projectId}/assets/{assetId}` | Text or order | OWN or `edit` | `caption`, `alt_text`, `is_decorative`, `position` | 200 asset | — | V |
| PRJ-P10 | `DELETE /v1/projects/{projectId}/assets/{assetId}` | Remove a file | OWN or `edit` | — | 204 | — | V |
| PRJ-P11 | `GET /v1/public/projects/{projectId}` | Public view | PUB | — | 200 public fields | 404 unless public, or when the owner is under 18 | Cached 5 minutes |
| PRJ-P12 | `GET /v1/me/portfolios` | Own portfolios | USR | — | 200 list with domain state | — | — |
| PRJ-P13 | `POST /v1/me/portfolios` | Create | USR | `name`, `page_name`, `theme`, `accent_colour?` | 201 portfolio | 409 `duplicate` page name; 422 limit | IK |
| PRJ-P14 | `PATCH /v1/me/portfolios/{portfolioId}` | Change | USR + OWN | Name, page name, theme, colour, `sections` (20), `allow_indexing` | 200 portfolio | 409 `duplicate`; 422 contrast with `suggested_colour` | V |
| PRJ-P15 | `POST /v1/me/portfolios/{portfolioId}/publish` | Publish | USR + OWN `projects.project.publish` | — | 200 with address | 422 no visible project; 403 under 18 (PRJ-B18) | IK, audit `portfolio.published` |
| PRJ-P16 | `POST /v1/me/portfolios/{portfolioId}/unpublish` | Back to draft | USR + OWN | — | 200 portfolio | 409 not published | — |
| PRJ-P17 | `GET /v1/public/people/{handle}/portfolios/{pageName}` | Public page | PUB | — | 200 sections and visible projects; 308 for an old name | 404, also when the owner is under 18 | Cached 1 minute |
| PRJ-P18 | `POST /v1/me/portfolios/{portfolioId}/links` | Private link | USR + OWN | `label` (80), `expires_at`, `passcode?` (6 to 64), `include_private_project_ids[]` | 201 link with address, shown once | 403 under 18 (PRJ-B18); 422 PRJ-B13 | IK |
| PRJ-P19 | `GET /v1/me/portfolios/{portfolioId}/links` | List links | USR + OWN | `active` | 200 list without tokens | — | — |
| PRJ-P20 | `DELETE /v1/me/portfolios/{portfolioId}/links/{linkId}` | Withdraw a link | USR + OWN | — | 204 | — | — |
| PRJ-P21 | `POST /v1/public/portfolio-links/open` | Open by link | PUB | `token`, `passcode?` | 200 page data | 403 `passcode_required`; 404 expired or withdrawn, or the owner is under 18; 429 after 10 wrong passcodes | `no-store` |
| PRJ-P22 | `GET /v1/me/portfolios/{portfolioId}/views` | Counts | USR + OWN | `from`, `to` (90 days), `group_by=project,link` | 200 days and counts | — | — |
| PRJ-P23 | `POST /v1/projects/{projectId}/source-links` | Add a link | OWN or `edit`; `projects.source.connect` | `kind`, `url`, `connected_account_id?`, `visible_signals[]` | 202 link `pending` | 422 unsafe or private address; 422 limit | RL-HEAVY |
| PRJ-P24 | `POST /v1/projects/{projectId}/source-links/{linkId}/check` | Check now, or change shown signals | Person who added it | `visible_signals?` | 202 link | 429 more than one check an hour | RL-HEAVY |
| PRJ-P25 | `DELETE /v1/projects/{projectId}/source-links/{linkId}` | Remove | OWN, or who added it | — | 204 | — | — |
| PRJ-P26 | `GET /v1/projects/{projectId}/contributions` | Contributions | By project access; hidden states to parties only | `status` | 200 list | — | — |
| PRJ-P27 | `POST /v1/projects/{projectId}/contributions` | Name a person, or write own part | OWN, or member with `manage`; a member for self | `person_account_id`, `role_title`, `statement?`, dates, `skills[]` (5), `access` | 201 `proposed` or `accepted` | 403 person cannot be contacted; 409 `duplicate`; 422 team full | RL-OUT, IK |
| PRJ-P28 | `PATCH /v1/contributions/{contributionId}` | Edit text, role, dates, skills or access | Person for text; owner or `manage` for access | Changed fields | 200; a confirmed one returns to `accepted` | 403 on another's text | V, audit when it was confirmed |
| PRJ-P29 | `POST /v1/contributions/{contributionId}/respond` | Accept or refuse being named | PTY: the person | `decision=accept,refuse`, `note?` | 200 | 409 already answered; 422 team full | IK |
| PRJ-P30 | `POST /v1/contributions/{contributionId}/request-confirmation` | Ask a confirmer | PTY: the person | `confirmer_account_id` or `confirmer_email`, `relation` | 200 `requested` | 422 PRJ-B08; 422 request limit | RL-OUT, IK |
| PRJ-P31 | `POST /v1/contributions/{contributionId}/decide` | Confirm, suggest or decline | PTY: the confirmer `projects.contribution.confirm` | `decision=confirm,suggest_change,decline`, `basis` (300), `suggested_text?`, `reason?`, `text_hash` | 200 | 409 answered or text changed; 422 PRJ-B08 | IK, audit `contribution.decided` |
| PRJ-P32 | `POST /v1/contributions/{contributionId}/withdraw` | Withdraw statement or confirmation | PTY: person, confirmer or owner | `reason` (500); `action`? remove, by the owner, hides the statement from the page and keeps it in the person's own record | 200 | 409 | audit `contribution.withdrawn` |
| PRJ-P33 | `POST /v1/contributions/{contributionId}/dispute` | Dispute, or ask for review after 14 days | PTY: accepted member or confirmer | `reason` (10 to 500), `ask_review` | 200, `case_id` after review | 409 too early for review | IK, audit `contribution.disputed` |
| PRJ-P34 | `GET /v1/me/contribution-requests` | Requests to me | USR | `type=named,confirm`, `status` | 200 list | — | — |
| PRJ-P35 | `GET /v1/projects/{projectId}/milestones` | Milestones | PTY | `status`, `responsible` | 200 list by position | — | — |
| PRJ-P36 | `POST /v1/projects/{projectId}/milestones` | Add | PTY `edit` | `title`, `outcome?`, `responsible_contribution_id?`, `due_on?` | 201 | 422 limit of 50 | IK |
| PRJ-P37 | `PATCH /v1/milestones/{milestoneId}` | Change or move | PTY `edit` | Fields, `status`, `position`, `result_url` | 200 | 409 transition | V |
| PRJ-P38 | `POST /v1/projects/{projectId}/feedback-requests` | Ask for feedback | USR + OWN | `reviewer_account_ids[]` (10), `questions[]` (3), `booking_id?` | 201 list | 403 person cannot be contacted | RL-OUT, IK |
| PRJ-P39 | `GET /v1/projects/{projectId}/feedback` | Read feedback | OWN all; reviewer own; others public ones | `status` | 200 list | — | — |
| PRJ-P40 | `POST /v1/project-feedback/{feedbackId}/answer`; the project owner cancels an unanswered request with `POST …/cancel`, and the reviewer's access ends at once | Give or decline | PTY: reviewer `projects.feedback.create`; cancel: the project owner | `works_well`, `i_question`, `next_step`, `answers[]`, `relation`, or `decline` true | 200 | 409 closed | IK |
| PRJ-P41 | `PATCH /v1/project-feedback/{feedbackId}` | Helpful, agree to show, retract | PTY | `helpful` (owner), `agree_public` (each own), `retract` (reviewer) | 200 | 403 on the other's field | V |
| PRJ-P42 | `GET /v1/project-opportunities` | Find opportunities | USR, 18 or older | `type`, `skill[]`, `hours_max`, `place_mode`, `language`, `ends_after`, `mine`; sort `created_at`, `skills_matched` | 200 cards with matched and new skills | 404 under 18 | RL-SEARCH |
| PRJ-P43 | `POST /v1/project-opportunities` | Create or publish | USR or ORG:`projects.opportunity.publish` | PRJ-E08 fields, `publish` | 201 | 422 PRJ-B17 | IK, audit `opportunity.published` |
| PRJ-P44 | `GET /v1/project-opportunities/{opportunityId}` | Read | USR, 18 or older | — | 200 | 404 | — |
| PRJ-P45 | `PATCH /v1/project-opportunities/{opportunityId}` | Edit, pause, fill or close | Poster | Fields, `status` | 200 | 409 transition | V |
| PRJ-P46 | `POST /v1/project-opportunities/{opportunityId}/interests` | Send interest | USR, 18 or older | `message` (20 to 1,000), `project_ids[]` (5) | 201 | 409 `duplicate` or not open | RL-OUT, IK |
| PRJ-P47 | `GET /v1/project-opportunities/{opportunityId}/interests` | Read interests | Poster | `status` | 200 | — | — |
| PRJ-P48 | `POST /v1/opportunity-interests/{interestId}/decide` | Accept or decline | Poster | `decision=accept,decline`, `note?` | 200, `contribution_id` | 409 no seat left | IK |
| PRJ-P49 | `DELETE /v1/me/portfolios/{portfolioId}` | Delete | USR + OWN | — | 204, links end | — | V |
| PRJ-P50 | `DELETE /v1/milestones/{milestoneId}` | Remove a planned milestone | PTY `manage` | — | 204 | 409 when done | V |
| PRJ-P51 | `POST /v1/opportunity-interests/{interestId}/withdraw` | Withdraw interest | USR + OWN | — | 200 | 409 | — |
| PRJ-P52 | `POST /v1/contributions/{contributionId}/settle` | End a dispute by agreement | PTY: both must agree | `agreed_text?`, `outcome=renew,unconfirmed,withdraw` | 200; status changes when both sent the same outcome | 409 a case is open | IK, audit `contribution.settled` |
| PRJ-P53 | `PUT /v1/me/portfolios/{portfolioId}/domain` | Own domain, R5; empty value removes it | USR + OWN | `domain` | 202 with DNS record | 402; 409 domain in use | RL-HEAVY, audit `portfolio.domain_changed` |
| PRJ-P54 | `POST /v1/projects/{projectId}/team` | Turn teamwork on, end it, leave, or hand over | OWN; leave and accept: member; remove and cancel: `manage` | `action=start,end,leave,remove_member,cancel_invite,offer_ownership,accept_ownership`, `member_id?`, `create_conversation?` | 200 project | 409 | IK, audit on ownership |
| PRJ-P55 | `POST /v1/projects/{projectId}/restore` | Restore a deleted project | USR + OWN | — | 200 `archived` | 409 after 30 days, or a member took it over | — |

Example, PRJ-P05:

```json
POST /v1/projects/0193a1c0-1111-7000-8000-000000000001/publish
{ "visibility": "public", "rights_confirmed": true, "rights_text_version": "2027-01" }

200
{ "id": "0193a1c0-1111-7000-8000-000000000001", "kind": "business_operations", "title": "Weekly stock count in half the time",
  "status": "published", "visibility": "public", "confidentiality": "limited", "organization_description": "A regional grocery chain",
  "ai_use": "assisted", "ai_use_note": "A tool drafted the first checklist. I tested and rewrote it with the team.",
  "published_at": "2027-02-01T09:00:00Z", "url": "/projects/0193a1c0-1111-7000-8000-000000000001/weekly-stock-count",
  "evidence": { "level": null, "skills": [], "reason": "no_asset_or_link" }, "version": 6 }
```

Example, PRJ-P31:

```json
POST /v1/contributions/0193a1c0-2222-7000-8000-000000000001/decide
{ "decision": "confirm", "basis": "I led the team in these months.", "text_hash": "9f2c…" }

200
{ "id": "0193a1c0-2222-7000-8000-000000000001", "status": "confirmed", "confirmed_at": "2027-02-03T10:00:00Z",
  "confirmer": { "account_id": "0193a1c0-aaaa-7000-8000-000000000001", "display_name": "Ravi Menon", "relation": "lead" },
  "is_mutual": false, "version": 4 }
```

Example, PRJ-P18:

```json
POST /v1/me/portfolios/0193a1c0-3333-7000-8000-000000000001/links
{ "label": "Studio North", "expires_at": "2027-03-01T00:00:00Z", "passcode": "tulip-42", "include_private_project_ids": [] }

201
{ "id": "0193a1c0-4444-7000-8000-000000000001", "label": "Studio North", "expires_at": "2027-03-01T00:00:00Z",
  "has_passcode": true, "url": "https://app.talentsphere.example/portfolio-links/mV3k…" }
```

### PRJ events

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| PRJ-V01 | `projects.project.published` | PRJ-P05, or a published project's skills, assets or links change | `project_id, owner_account_id, visibility, skill_ids, has_asset, has_link, has_checked_source, version` | SKL: E1 for the skills when `has_asset` or `has_link`. PLT: index by visibility. SOC: offers sharing, posts nothing by itself. CAR (added consumer): completes linked plan items | Consumers read the visibility again before showing |
| PRJ-V02 | `projects.contribution.confirmed` | Status `confirmed` | `contribution_id, project_id, person_account_id, confirmer_account_id, relation, skill_ids, is_mutual, confirmed_at` | SKL: E2. PRO: shows the line | SKL keys on contribution and `confirmed_at` |
| PRJ-V03 | `projects.contribution.withdrawn` (added) | A confirmed contribution is edited, disputed, withdrawn or restricted, or its confirmer is erased | `contribution_id, person_account_id, reason=edited,disputed,withdrawn,restricted,confirmer_erased` | SKL: stops the E2 evidence and publishes SKL-V02. PRO: removes the line | Wins over an earlier PRJ-V02 by `occurred_at` |
| PRJ-V04 | `projects.project.unpublished` (added) | Archived, deleted, restricted, or visibility narrowed | `project_id, owner_account_id, status, visibility` | PLT: removes from the index within 10 seconds. SKL: ends E1 from the project; E2 of confirmed contributors stays (PRJ-F05). SOC: shows "no longer available" | Priority queue |

## CAR — Career development

Unless stated, access is `USR` with `OWN` and `career.goal.manage`; a record of another person answers 404.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-P01 | `GET /v1/me/career-goals` | Goals | USR | `status` | 200 list with next step | — | — |
| CAR-P02 | `POST /v1/me/career-goals` | Create | USR | `kind`, `role_profile_id?`, `typed_role?`, `job_posting_id?`, `interests[]`, `reason?`, `limits?`, `target_month?`, `hours_per_week?`, `preferred_places[]`, `activate` | 201 goal | 422 CAR-B01; 403 kind not allowed under 18 | IK |
| CAR-P03 | `PATCH /v1/me/career-goals/{goalId}` | Change, exclude a requirement, readiness notes | USR | Changed fields; `excluded_requirements`, `readiness_notes`, `hidden_dimensions`, `replace_trial` | 200 goal | 409 closed goal | V |
| CAR-P04 | `POST /v1/me/career-goals/{goalId}/activate` | Make active or reopen | USR | — | 200 goal and the one now waiting | 422 CAR-B01 on reopening | IK |
| CAR-P05 | `POST /v1/me/career-goals/{goalId}/close` | Pause, achieve or drop | USR | `action=pause,achieve,drop` | 200 goal | 409 | — |
| CAR-P06 | `GET /v1/me/career-goals/{goalId}/gap` | Latest gap view | USR | `source=role,job`, `job_posting_id?` | 200 snapshot | 409 exploring goal; 422 fewer than 3 requirements | — |
| CAR-P07 | `POST /v1/me/career-goals/{goalId}/gap/refresh` | Compute again | USR | `source?` | 200 snapshot | — | RL-HEAVY |
| CAR-P08 | `GET /v1/me/career-goals/{goalId}/plan` | Plan and items | USR | `status`, `kind` | 200 plan | 404 no plan | — |
| CAR-P09 | `POST /v1/me/career-goals/{goalId}/plan` | Create a plan | USR | `hours_per_week`, `target_month?`, `start=proposal,empty` | 201 plan with `proposal` | 409 plan exists | IK |
| CAR-P10 | `POST /v1/career-plans/{planId}/items` | Add item | USR + OWN; the shared person with `suggest` creates a proposal | CAR-E03 fields | 201 item or proposal | 422 limit | IK |
| CAR-P11 | `PATCH /v1/me/plan-items/{itemId}` | Change, move or skip | USR | Fields, `status`, `position` | 200 | 409 transition | V |
| CAR-P12 | `POST /v1/me/plan-items/{itemId}/complete` | Mark done | USR | — | 200 | 409 already done | IK |
| CAR-P13 | `DELETE /v1/me/plan-items/{itemId}` | Remove | USR | — | 204 | — | V |
| CAR-P14 | `POST /v1/me/career-plans/{planId}/proposals` | Ask for a new proposal | USR | `hours_per_week?`, `target_month?` | 200 proposal with changes and reasons | — | RL-HEAVY |
| CAR-P15 | `POST /v1/me/career-plans/{planId}/proposals/{proposalId}/apply` | Accept all, some or none | USR | `accept_change_ids[]` | 200 plan | 409 proposal ended or plan changed | IK |
| CAR-P16 | `GET /v1/me/career-goals/{goalId}/readiness` | Readiness by dimension | USR | — | 200 six dimensions, no total | 409 exploring goal | — |
| CAR-P17 | `GET /v1/public/career-paths` | Find paths | PUB | `from_role`, `to_role`, `country`, `field`; sort `people_count`, `title` | 200 list of published paths only | — | RL-SEARCH |
| CAR-P18 | `GET /v1/public/career-paths/{pathId}` | One path | PUB | — | 200 path; under 18 without job links | 404, also for a draft or retired path | — |
| CAR-P43 | `GET /v1/staff/career-paths` | Editorial paths to work on | STF:`career.path.manage` | `status=draft,published,retired`, `country`, `review_due` | 200 list | — | — |
| CAR-P44 | `POST /v1/staff/career-paths` | Draft an editorial path | STF:`career.path.manage` | `from_role_id?`, `to_role_id`, `country`, `typical_changes`, `legal_requirements?`, `sources[]` | 201 draft | 409 a draft for this route exists; 422 a figure sent, or no source | IK, audit `career.path.drafted` |
| CAR-P45 | `PATCH /v1/staff/career-paths/{pathId}` | Change a draft | STF:`career.path.manage`, the author | Fields of CAR-P44 | 200 draft | 403 not the author; 409 not a draft | V, audit `career.path.edited` |
| CAR-P46 | `POST /v1/staff/career-paths/{pathId}/approve` | Approve and publish | STF:`career.path.manage`, not the author | — | 200 path; any published path on the same route is retired | 403 author; 409 not a draft | V, IK, audit `career.path.approved` |
| CAR-P47 | `POST /v1/staff/career-paths/{pathId}/retire` | Retire a path or discard a draft | STF:`career.path.manage` | `reason` (20 to 1,000) | 200 | 409 already retired, or `histories` basis | V, IK, audit `career.path.retired` |
| CAR-P19 | `GET /v1/me/interview-preparations` | Preparations | USR, 18 or older | `open` | 200 | — | — |
| CAR-P20 | `POST /v1/me/interview-preparations` | Start | USR, 18 or older | One of `interview_id`, `job_posting_id`, `role_profile_id`; `interview_at?`, `goal_id?` | 201 with checklist | 409 `duplicate` | IK |
| CAR-P21 | `PATCH /v1/me/interview-preparations/{prepId}` | Save checklist, examples, questions | USR | CAR-E09 fields | 200 | — | V |
| CAR-P22 | `DELETE /v1/me/interview-preparations/{prepId}` | Delete | USR | — | 204 | — | V |
| CAR-P23 | `GET /v1/interview-experiences` | Replaced by JOB-P32 (`type=interview`) | — | — | — | Replaced by JOB-F08 (GAP-522); not built. | — |
| CAR-P24 | `POST /v1/me/interview-experiences` | Replaced by JOB-P33 | — | — | — | Replaced by JOB-F08 (GAP-522); not built. | — |
| CAR-P25 | `PATCH /v1/me/interview-experiences/{experienceId}` | Replaced by JOB-P34 | — | — | — | Replaced by JOB-F08 (GAP-522); not built. | — |
| CAR-P26 | `POST /v1/me/interview-experiences/{experienceId}/withdraw` | Replaced by JOB-P35 | — | — | — | Replaced by JOB-F08 (GAP-522); not built. | — |
| CAR-P27 | `GET /v1/me/offer-comparisons` | Comparisons | USR `career.offer_comparison.manage` | `id?`, `format=json,csv` | 200 with computed totals | — | `no-store` |
| CAR-P28 | `POST /v1/me/offer-comparisons` | Create | same | `name`, `factors[]`, `offers[]` (5), `offer_ids[]` to copy own offers | 201 | 404 offer is not the person's | IK |
| CAR-P29 | `PATCH /v1/me/offer-comparisons/{comparisonId}` | Change or refresh a copy | same | Fields, `refresh_offer_id?` | 200 | — | V |
| CAR-P30 | `DELETE /v1/me/offer-comparisons/{comparisonId}` | Delete | same | — | 204 | — | V |
| CAR-P31 | `GET /v1/me/career-assistant/conversations` | Conversations | USR `career.assistant.use`, 18 or older | `id?` for its messages | 200 | — | — |
| CAR-P32 | `POST /v1/me/career-assistant/conversations` | Start | same | `language`, `allowed_data[]` | 201 | 403 `consent_missing` | IK |
| CAR-P33 | `POST /v1/me/career-assistant/conversations/{conversationId}/messages` | Ask; answer as an event stream | same | `text` (4,000), `attached_comparison_id?` | 200 stream: text, sources, data used, suggestions | 403 `consent_missing`; 409 AI-restricted test; 429 daily limit | RL-HEAVY, IK |
| CAR-P34 | `DELETE /v1/me/career-assistant/conversations/{conversationId}` | Delete | same | — | 204 | — | — |
| CAR-P35 | `POST /v1/me/career-assistant/suggestions/{suggestionId}/decide` | Accept, edit or reject | same | `decision`, `edited_content?` | 200 with `created_ref` | 409 decided | IK |
| CAR-P36 | `GET /v1/me/outcome-check-ins` | Check-ins | USR, 18 or older | `status` | 200 | — | — |
| CAR-P37 | `POST /v1/me/outcome-check-ins/{checkInId}/answer` | Answer, change, skip or delete the answer | USR `career.outcome.create` | `outcome`, `plan_helped?`, `missing_text?`, `allow_group_use`, or `skip`, or `delete` | 200 with next-step proposals | 409 cancelled | IK |
| CAR-P38 | `POST /v1/public/outcome-check-ins/turn-off` | Turn off without sign-in | PUB with signed token | `token` | 204 | 404 | RL-AUTH |
| CAR-P39 | `PUT /v1/me/career-plans/{planId}/sharing` | Share or stop | USR `career.plan.share` | `account_id` or null, `level=read,suggest` | 200 | 422 person is neither the mentor in a booking nor an adviser of the person's institution | audit `career_plan.shared` |
| CAR-P40 | `GET /v1/career-plans/{planId}` | Read a shared plan | PTY `career.plan.read` | — | 200 goal title, items; no reason, limits or notes | 404 after the end | — |
| CAR-P41 | `POST /v1/me/career-plans/{planId}/state` | Pause or resume | USR | `action=pause,resume`, `until?` | 200 | 409 | — |
| CAR-P42 | `POST /v1/staff/interview-experiences/{experienceId}/decide` | Replaced by employer review moderation (TRS-F02) | — | — | — | Replaced by JOB-F08 (GAP-522); not built. | — |

Example, CAR-P06:

```json
GET /v1/me/career-goals/0193b2d0-1111-7000-8000-000000000001/gap

200
{ "goal_id": "0193b2d0-1111-7000-8000-000000000001", "computed_at": "2027-06-01T08:00:00Z",
  "source": { "type": "role_profile", "name": "Data analyst, entry", "date": "2027-05-15", "posts_used": 212 },
  "counts": { "required": { "met": 5, "claimed_not_proven": 2, "not_shown": 2 }, "preferred": { "met": 1, "not_shown": 3 } },
  "items": [ { "key": "sql", "skill": { "id": "0193b2d0-5555-7000-8000-000000000001", "name": "SQL" }, "importance": "required",
    "needed_level": 3, "needed_evidence": "E2", "state": "claimed_not_proven", "known_level": 3, "evidence_level": "E0",
    "evidence_date": null, "reason_code": "level_enough_proof_missing",
    "action": { "kind": "prove", "target_type": "assessment", "target_id": "0193b2d0-6666-7000-8000-000000000001" } } ] }
```

Example, CAR-P15:

```json
POST /v1/me/career-plans/0193b2d0-2222-7000-8000-000000000001/proposals/0193b2d0-3333-7000-8000-000000000001/apply
{ "accept_change_ids": ["c1", "c3"] }

200
{ "id": "0193b2d0-2222-7000-8000-000000000001", "status": "active", "hours_per_week": 4, "target_month": "2027-12-01",
  "applied": ["c1", "c3"], "not_applied": ["c2"], "proposal": null, "version": 9 }
```

Example, CAR-P28:

```json
POST /v1/me/offer-comparisons
{ "name": "February", "factors": ["Learning", "Travel"],
  "offers": [ { "label": "Offer A", "source": "typed", "currency": "INR", "fixed": 100000000, "guaranteed_variable": 5000000,
    "target_variable": 20000000, "joining_bonus": 10000000, "bonus_repayment": "Repaid if I leave within 12 months",
    "equity_text": "500 options over 4 years", "deadline": "2027-02-12", "ratings": { "Learning": 4, "Travel": 2 } } ] }

201
{ "id": "0193b2d0-4444-7000-8000-000000000001", "name": "February", "factors": ["Learning", "Travel"],
  "offers": [ { "label": "Offer A", "source": "typed", "deadline": "2027-02-12",
    "certain_first_year": { "amount_minor": 115000000, "currency": "INR" },
    "certain_second_year": { "amount_minor": 105000000, "currency": "INR" },
    "conditional_at_target": { "amount_minor": 15000000, "currency": "INR" },
    "not_valued": ["Equity: 500 options over 4 years"], "conditions": ["Joining bonus: Repaid if I leave within 12 months"],
    "ratings": { "Learning": 4, "Travel": 2 } } ],
  "notice": "before_tax_not_advice", "version": 1 }
```

### CAR events

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| CAR-V01 | `career.goal.set` | A goal becomes active, waits, closes or changes role | `goal_id, account_id, kind, role_profile_id, status` | LRN, JOB, MNT, PLT: replace the goal used for suggestions, or remove it | No reason, limits or interests. Not published for people under 18 |
| CAR-V02 | `career.plan.item_completed` | An item becomes `done` | `item_id, plan_id, account_id, kind, target_type, completed_by=person,event` | PLT: next step on home | Once for each completion |
| CAR-V03 | `career.outcome.reported` | Answer with consent for group use, or its removal | `check_in_id, account_id, goal_role_profile_id, outcome, plan_helped, day_offset, removed` | PLT: metric. SKL: role profile quality | `removed` true takes an answer out. Never with "prefer not to say" |

## MNT — Mentorship and guidance

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-P01 | `GET /v1/me/mentor-profile` | Own profile and missing steps | USR | — | 200 | 404 none | — |
| MNT-P02 | `PUT /v1/me/mentor-profile` | Create or change | USR `mentorship.offering.manage` | MNT-E01 editable fields | 200; new topics or scope of an approved mentor go to review while the old ones stay | 422 topic without proof; 422 MNT-B04 with position; 422 `minors_check_*` is staff-only | V when it exists |
| MNT-P03 | `POST /v1/me/mentor-profile/submit` | Submit | USR | `terms_version` | 200 `submitted` | 422 missing parts; 409 within 30 days of refusal | IK |
| MNT-P04 | `POST /v1/me/mentor-profile/state` | Pause, resume or stop | USR | `action=pause,resume,close`, `until?`, `confirm_cancel_count?` | 200 | 409 count of future bookings changed | IK, audit `mentor.state_changed` |
| MNT-P05 | `GET /v1/staff/mentor-reviews` | Queue of applications and quality reviews | STF:`mentorship.mentor.review` | `type=application,renewal,quality,safety,problem`, `status`; sort `submitted_at`, `priority` | 200 | — | audit read |
| MNT-P06 | `POST /v1/staff/mentor-applications/{mentorId}/decide` | Decide | STF:`mentorship.mentor.review` | `decision=approve,changes,reject`, `reason` (20 to 1,000), `parts[]` | 200 | 403 own application; 409 | IK, audit `mentor.decided` |
| MNT-P07 | `GET /v1/me/mentor-offerings` | Own offerings | USR | `status` | 200 with net amount | — | — |
| MNT-P08 | `POST /v1/me/mentor-offerings` | Create | USR `mentorship.offering.manage` | MNT-E02 fields | 201 `draft` | 422 MNT-B06 | IK |
| MNT-P09 | `PATCH /v1/me/mentor-offerings/{offeringId}` | Change, activate, pause, retire | USR; `mentorship.offering.publish` for `status` | Fields, `status` | 200 | 409 no approved profile or seller account | V |
| MNT-P10 | `GET /v1/mentors` | Search | PUB; reasons need USR | `need` (200), `topic[]`, `language[]`, `price_max`, `free`, `format`, `kind`, `free_after`, `free_before`; sort `need`, `next_free`, `price`, `newest` | 200 cards with reasons, total price, next free time | 404 under 18 | RL-SEARCH |
| MNT-P11 | `GET /v1/mentors/{handle}` | Mentor page | PUB | — | 200 | 404 blocked, not approved or under 18 | — |
| MNT-P12 | `GET /v1/mentor-offerings/{offeringId}/slots` | Free slots | USR | `from`, `to` (14 days), `tz` | 200 with offsets | — | — |
| MNT-P13 | `POST /v1/bookings` | Hold a slot | USR `mentorship.booking.create`, 18 or older, or party of a match | `offering_id` or `match_id`, `starts_at`, `tz` | 201 `held` with `hold_expires_at`, refund times, total | 409 slot taken with `alternatives[]`; 422 MNT-B05 neutral, MNT-B15, open limit; 403 `account_restricted` | IK |
| MNT-P14 | `POST /v1/bookings/{bookingId}/submit` | Send question and go on | PTY: mentee | `question`, `share_plan` | 200 `requested`, `awaiting_payment` with `order_id`, or `confirmed` | 409 hold ended | IK |
| MNT-P15 | `POST /v1/bookings/{bookingId}/decide` | Accept or decline | PTY: mentor `mentorship.booking.decide` | `decision`, `note?` | 200 | 409 | IK |
| MNT-P16 | `GET /v1/me/bookings` | Bookings | USR | `side=mentor,mentee`, `status`, `from`, `to`; sort `starts_at` | 200 | — | — |
| MNT-P17 | `GET /v1/bookings/{bookingId}` | One booking | PTY | — | 200 | 404 | — |
| MNT-P18 | `POST /v1/bookings/{bookingId}/move` | Move, or propose times | PTY | Mentee: `starts_at`. Mentor: `proposed_times[]` (3) | 200 | 409 slot taken; 422 MNT-B10 | IK |
| MNT-P19 | `POST /v1/bookings/{bookingId}/move/respond` | Answer a proposal | PTY: mentee | `starts_at`, or `cancel` true for a full refund | 200 | 409 | IK |
| MNT-P20 | `GET /v1/bookings/{bookingId}/cancellation-quote` | Refund now | PTY | — | 200 `refund_percent`, amount, `changes_at` | 409 | — |
| MNT-P21 | `POST /v1/bookings/{bookingId}/cancel` | Cancel | PTY | `reason?` (500), `expected_refund_percent`, `give_refund_percent?` (mentor) | 200 | 409 `quote_changed` with the new quote | IK, audit `booking.cancelled` |
| MNT-P22 | `GET /v1/mentoring-sessions/{sessionId}` | Session, question, shared plan, last actions | PTY or supervisor | — | 200 | 404 | — |
| MNT-P23 | `POST /v1/mentoring-sessions/{sessionId}/join` | Join token | PTY or supervisor | `role` | 200 token of 10 minutes | 409 not open, with `opens_at` | audit for supervisor |
| MNT-P24 | `POST /v1/mentoring-sessions/{sessionId}/attendance` | Confirm or contest | PTY | `took_place`, `contest_reason?` | 200 | 409 after 72 hours | IK |
| MNT-P25 | `GET /v1/mentoring-sessions/{sessionId}/notes` | Notes and actions | PTY; supervisor shared only | `kind` | 200 | — | — |
| MNT-P26 | `POST /v1/mentoring-sessions/{sessionId}/notes` | Add | PTY; mentor needs `mentorship.session.host` | `kind`, `body`, action fields | 201 | 422 MNT-B19 private note about a minor; 422 limit of 5 actions | IK |
| MNT-P27 | `PATCH /v1/session-notes/{noteId}` | Change or tick | PTY; private: author | `body`, `action_done`, `restore_version?` | 200 | — | V |
| MNT-P28 | `DELETE /v1/session-notes/{noteId}` | Delete private note or own action | Author | — | 204 | 409 shared note | V |
| MNT-P29 | `POST /v1/bookings/{bookingId}/problem` | Report a problem, answer, settle, decide | PTY; `decide`: STF:`mentorship.mentor.review` | `action=open,answer,settle,ask_staff,decide`, `text` (the reason on `decide`), `refund_percent?` (0 to 100) | 200 | 409 after 72 hours, or before the 3 days for `ask_staff`, or `decide` when not `with_staff` and no appeal is open; 403 decider is a party or decided the appealed decision | IK, audit `booking.problem` |
| MNT-P30 | `GET /v1/orgs/{orgId}/mentorship-programmes` | Programmes | ORG:`mentorship.programme.manage` | `status`, `unit_id` | 200 | — | — |
| MNT-P31 | `POST /v1/orgs/{orgId}/mentorship-programmes` | Create | same | MNT-E06 fields | 201 | 402; 403 minors without a verified institution | IK, audit `programme.created` |
| MNT-P32 | `PATCH /v1/orgs/{orgId}/mentorship-programmes/{programmeId}` | Change | same | Fields | 200 | 409 minors setting after opening | V, audit `programme.changed` |
| MNT-P33 | `POST /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/state` | Open, match, run, close, cancel | same | `status`, `confirm_cancel_count?` | 200 | 409; 422 no supervisor | IK, audit `programme.state_changed` |
| MNT-P34 | `POST /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/participants` | Invite, by list or batch | same | `account_ids[]` or `batch_id`, `side` | 202 operation | 422 limit | RL-HEAVY, IK |
| MNT-P35 | `PUT /v1/me/programme-participations/{programmeId}` | Join, decline, change preferences, opt out, leave | USR, invited or in the audience | `status`, `side`, `topics[]`, `languages[]`, `capacity`, `preferences?`, `auto_match` | 200 | 403 minor without guardian consent; 403 mentor without the check | IK |
| MNT-P36 | `POST /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/matches/propose` | Propose pairs, or add one by hand | ORG:`mentorship.match.decide` | `mentor_id?`, `mentee_id?`, `acknowledged?` | 202 operation or 201 | 422 line manager without `acknowledged` | RL-HEAVY, IK |
| MNT-P37 | `GET /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/matches` | Matches | same | `status`, `unmatched` | 200 with reasons | — | — |
| MNT-P38 | `POST /v1/programme-matches/{matchId}/respond` | Agree, refuse or end | PTY | `decision=agree,refuse,end`, `reason?` | 200 | 409 | IK |
| MNT-P39 | `POST /v1/orgs/{orgId}/programme-matches/decide` | Approve, discard or end, up to 100 | ORG:`mentorship.match.decide` | `items[] {match_id, decision}` | 200 result for each | — | IK, audit `match.decided` |
| MNT-P40 | `GET /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/report` | Group figures | ORG:`mentorship.report.read` | `unit_id?` | 200; suppressed below 10 | — | — |
| MNT-P41 | `GET /v1/group-sessions` | Find group sessions, or one with `id` | PUB | `id?`, `topic[]`, `type`, `language`, `free`, `from`, `to`; sort `starts_at` | 200 | 404 under 18 | RL-SEARCH |
| MNT-P42 | `POST /v1/me/group-sessions` | Create, also a series | USR `mentorship.offering.publish` | MNT-E04 fields, `repeat_weeks?` (12) | 201 list | 409 overlap; 409 seller account | IK |
| MNT-P43 | `PATCH /v1/me/group-sessions/{sessionId}` | Change, move, go on below minimum | Mentor | Fields, `go_ahead_below_minimum` | 200; a new date gives each seat a choice | 422 fewer seats than booked | V |
| MNT-P44 | `POST /v1/me/group-sessions/{sessionId}/cancel` | Cancel | Mentor | `reason` | 200 | 409 | IK, audit `group_session.cancelled` |
| MNT-P45 | `POST /v1/group-sessions/{sessionId}/seats` | Book a seat or join the waiting list | USR, 18 or older | `question?`, `question_anonymous`, `join_waitlist` | 201 booking | 409 full; 409 `duplicate` | IK |
| MNT-P46 | `GET /v1/group-sessions/{sessionId}/questions` | Question list. `PATCH` on `/questions/{bookingId}` lets the mentor set `answered` | PTY | `answered` | 200 without names where asked | — | — |
| MNT-P47 | `POST /v1/bookings/{bookingId}/review` | Review | PTY: mentee `mentorship.review.create` | Three ratings, `body?` | 201 | 409 not held or after 14 days | IK |
| MNT-P48 | `GET /v1/mentors/{handle}/reviews` | Read reviews | PUB | sort `created_at` | 200 count, average from 10 | — | — |
| MNT-P49 | `POST /v1/mentor-reviews/{reviewId}/reply` | Answer once; `withdraw` by the author | Mentor, or author for `withdraw` | `reply` (1,000) or `withdraw` | 200 | 409 answered | IK |
| MNT-P50 | `GET /v1/me/mentor-dashboard` | Sessions, actions, quality signals, limits | USR, mentor | `period` | 200 | — | — |
| MNT-P51 | `POST /v1/bookings/{bookingId}/conduct-report` | Report conduct | PTY, supervisor or guardian | `category`, `details` (2,000), `block` | 201 `report_id` | — | IK, audit `booking.conduct_reported`; creates TRS-E01 in the same request |
| MNT-P52 | `POST /v1/staff/mentors/{mentorId}/state` | Pause, suspend or restore | STF:`mentorship.mentor.review`; safety cases STF:`mentorship.safeguarding.handle` | `action`, `reason`, `case_id?`, `cancel_bookings` | 200 | 403 own profile; 422 `cancel_bookings` false on a safety suspension. Only the safeguarding permission clears the block on sessions with minors | IK, audit `mentor.restricted` |
| MNT-P53 | `GET /v1/orgs/{orgId}/mentorship-programmes/{programmeId}/sessions` | Session dates for supervisors | ORG: named supervisor | `from`, `to` | 200 times and pairs, no questions | — | audit read |
| MNT-P54 | `GET /v1/mentoring-sessions/{sessionId}/export` | Own copy of shared notes | PTY | `format=pdf,html` | 200 file | — | RL-HEAVY |
| MNT-P55 | `POST /v1/staff/mentors/{mentorId}/minors-check` | Record the further safeguarding check for minors | STF:`mentorship.safeguarding.handle`; step-up | `outcome=passed,failed,withdrawn`, `checked_on`, `valid_until` (when `passed`), `reference` (120), `reason` (20 to 1,000) | 200 | 403 own profile; 422 `valid_until` past or more than 12 months after `checked_on` (config, to be confirmed by counsel) | IK, audit `mentor.minors_check_recorded` |
| MNT-P56 | `POST /v1/bookings/{bookingId}/shares` | Share one own item with the mentor | PTY: mentee | `item_type=resume,mock_result,project`, `item_id` | 201 share with `expires_at` | 403 under 18; 404 not the mentee's item; 409 booking not `requested` or `confirmed`, or ended over 7 days (config) | IK, audit `booking.item_shared` |
| MNT-P57 | `DELETE /v1/bookings/{bookingId}/shares/{shareId}` | Revoke | PTY: mentee | — | 204; the next read fails | 404 | audit `booking.item_share_revoked` |
| MNT-P58 | `GET /v1/bookings/{bookingId}/shares`, `/{shareId}` | List shares; open one item | PTY: mentee lists; mentor of this booking lists and opens live shares | — | 200 item read at request time | 404 revoked, expired, booking cancelled, blocked or not a party | `no-store`, audit the mentor's read |
| MNT-P59 | `POST /v1/bookings/{bookingId}/remedy` | Choose after both were absent or the room failed (MNT-B13) | PTY: mentee | `choice=refund,new_time`, `starts_at` (new time) | 200 booking | 409 not waiting for a choice, deadline passed or slot taken | IK, audit `booking.remedy_chosen` |

Example, MNT-P13 then MNT-P14:

```json
POST /v1/bookings
{ "offering_id": "0193c3e0-1111-7000-8000-000000000001", "starts_at": "2027-06-10T13:30:00Z", "tz": "Asia/Kolkata" }

201
{ "id": "0193c3e0-2222-7000-8000-000000000001", "status": "held", "hold_expires_at": "2027-06-01T10:10:00Z",
  "starts_at": "2027-06-10T13:30:00Z", "ends_at": "2027-06-10T14:15:00Z",
  "local_times": { "mentee": "2027-06-10T19:00+05:30", "mentor": "2027-06-10T15:30+02:00" },
  "total": { "amount_minor": 118000, "currency": "INR" },
  "refund_rule": [ { "until": "2027-06-09T13:30:00Z", "percent": 100 }, { "until": "2027-06-10T11:30:00Z", "percent": 50 }, { "until": null, "percent": 0 } ] }

POST /v1/bookings/0193c3e0-2222-7000-8000-000000000001/submit
{ "question": "I teach mathematics and want to move into data work. Which first project would you choose?", "share_plan": true }

200
{ "id": "0193c3e0-2222-7000-8000-000000000001", "status": "awaiting_payment", "order_id": "0193c3e0-9999-7000-8000-000000000001" }
```

Example, MNT-P21:

```json
POST /v1/bookings/0193c3e0-2222-7000-8000-000000000001/cancel
{ "expected_refund_percent": 50, "reason": "I am ill." }

200
{ "id": "0193c3e0-2222-7000-8000-000000000001", "status": "cancelled", "end_kind": "mentee_cancelled", "refund_percent": 50,
  "refund": { "amount_minor": 59000, "currency": "INR" }, "version": 5 }
```

Example, MNT-P37, one match:

```json
{ "id": "0193c3e0-7777-7000-8000-000000000001", "status": "proposed", "origin": "system",
  "mentor": { "participant_id": "0193c3e0-7a00-7000-8000-000000000001", "display_name": "Meera Iyer" },
  "mentee": { "participant_id": "0193c3e0-7b00-7000-8000-000000000001", "display_name": "Arjun Das" },
  "reasons": ["Both chose Data analysis", "Both speak Hindi", "3 shared free hours a week"],
  "open_points": ["Mentor asked for mentees in their final year; year is not given"] }
```

### MNT events

| ID | Event | Trigger | data fields | Consumer processing | Particular rule |
| --- | --- | --- | --- | --- | --- |
| MNT-V01 | `mentorship.booking.confirmed` | Status `confirmed`, or a confirmed booking moved | `booking_id, session_id, mentor_account_id, mentee_account_id, starts_at, ends_at, order_line_id, programme_id, involves_minor, change=new,moved` | PAY: notes the date from which release is counted. PLT: calendar, room, reminders. MSG: thread, with supervisor when a minor takes part | `moved` replaces the earlier times by version |
| MNT-V02 | `mentorship.session.completed` | Booking `completed` or `mentee_no_show` | `booking_id, session_id, mentee_account_id, order_line_id, ended_at, outcome=held,mentee_no_show, release_paused` | PAY: release after the hold unless paused. CAR: completes the linked item when `held`. PLT: follow-up when `held` | Published again with a higher version when a problem opens or is settled |
| MNT-V03 | `mentorship.booking.cancelled` | A confirmed booking ends without a session by any other cause, or a problem is settled with a refund | `booking_id, session_id, order_line_id, end_kind, refund_percent, starts_at` | PAY: refunds that share once. PLT: frees time, tells the other party | PAY keys on `booking_id` and version |
| MNT-V04 | `mentorship.mentor.status_changed` (added) | Approved, paused, suspended, restored or closed | `mentor_id, account_id, status, reason_class` | IDN: capability `mentor`. PLT: index. PAY: seller offers | Priority queue; any state that leaves search must reach it within 10 seconds |
