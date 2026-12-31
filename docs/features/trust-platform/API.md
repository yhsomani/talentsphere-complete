# API: trust, safety, administration and platform services

Operations and events of TRS and PLT. Style, headers, access codes, errors, rate classes, idempotency (**IK**) and event rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md); permission names are in [access control](../../02-architecture/ACCESS_CONTROL.md). Entities are in the [data part](DATA.md). Everything is target design.

In the last column "version" means that `If-Match` is needed. Staff operations always need step-up and run on the staff host. An action that needs a second person answers 202 with an `approval_id` and takes effect after approval.

## TRS operations

### Reports, decisions and appeals

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-P01 | `POST /v1/reports` (without account `POST /v1/public/reports`) | Report something | USR, `trust.report.create`; or PUB with verified email | `subject_type`, `subject_id` or `subject_url`, `subject_version`?, `reason_code`, `details`? 1000, `context_ids`? max 20, `file_ids`? max 5, `on_behalf_of`?; PUB also `name` 200, `email`, `email_code` | 201 `id`, `reference`, `first_action_due_at`, `decision_due_at`, `block_available` | 409 `duplicate` with the open report | RL-WRITE, 20 a day (PUB 5 a day); IK; `trust.report.create` |
| TRS-P02 | `GET /v1/me/reports`; `POST /v1/me/reports/{reportId}/withdraw` | Follow or withdraw own reports | USR OWN | `?status=`; sort `created_at` | 200 list: reference, subject title, reason, status, `outcome_public`, dates, `information_requests[]` {`id`, `question`, `due_at`, `answered_at`?} | 409 `state_conflict` when decided | RL-READ; `trust.report.withdraw` |
| TRS-P03 | `GET /v1/public/report-reasons` | Reasons that fit a subject | PUB | `?subject_type=` | 200 `reasons[]` {code, label, example, details_required}, `help_lines[]` by country | — | RL-READ; cache 1 hour |
| TRS-P04 | `GET /v1/me/moderation-actions`, `GET /v1/me/moderation-actions/{actionId}` | Decisions about me or my organization | USR OWN, or ORG:`trust.appeal.create` | `?status=` | 200 decision code, clause, facts for the person, notice, dates, `appeal` {possible, until, id}. Never a reporter; `information_requests[]` {`id`, `question`, `due_at`, `answered_at`?} | — | RL-READ |
| TRS-P05 | `POST /v1/moderation-actions/{actionId}/appeals`; `POST /v1/me/reports/{reportId}/appeals` | Appeal | USR OWN; ORG:`trust.appeal.create`; or a signed appeal link | `statement` 20–3000, `file_ids`? max 10, `language` | 201 appeal with `due_at` | 409 `duplicate`; 422 `rule_violated` TRS-B09 after the window | RL-WRITE; IK; `trust.appeal.create` |
| TRS-P06 | `GET /v1/me/appeals/{appealId}`; `POST …/withdraw` | Follow or withdraw an appeal | As TRS-P05 | — | 200 status, `due_at`, outcome, answer | 409 `state_conflict` | RL-READ |
| TRS-P69 | `POST /v1/me/moderation-actions/{actionId}/resubmissions` | Send a corrected version of hidden content | USR OWN, or ORG:`trust.appeal.create` | `subject_version`, `note`? 1000 | 201 resubmission `waiting`; the case returns to the queue | 409 `duplicate` one waits; 409 `state_conflict` action is not an active hide_until_changed | RL-WRITE; IK; `trust.case.update` |
| TRS-P07 | `GET /v1/staff/cases` | Case queue | STF:`trust.case.read` | `?queue=&severity=&status=&assignee=&language=&reason_code=&due_before=`; sort `due_at` (default), `priority`, `created_at` | 200 list without evidence; conflicts left out | — | RL-READ |
| TRS-P08 | `GET /v1/staff/cases/{caseId}` | Case with evidence, context, history | STF:`trust.case.read` | `?reveal_evidence_id=` opens one graphic item | 200 case, reports without reporter identity, evidence, signals, earlier actions, allowed actions | 403 `not_permitted` on conflict of interest | RL-READ; `trust.case.read` |
| TRS-P09 | `POST /v1/staff/cases/{caseId}/claim`; `POST …/release`; `POST /v1/staff/cases/next` | Take, give back or ask for work | STF:`trust.case.decide` | `next`: `queues[]`, `languages[]` | 200 case, `claimed_until` | 409 `state_conflict`; 422 `rule_violated` TRS-B11 | RL-WRITE; `trust.case.claim` |
| TRS-P10 | `PATCH /v1/staff/cases/{caseId}` | Change reason, severity, queue, assignee, links, notes | STF:`trust.case.assign` | `severity`?, `reason_code`?, `queue`?, `assignee_id`?, `linked_subjects`? max 500, `note`? 4000, `change_reason` 20–1000 | 200 case | — | RL-WRITE; version; `trust.case.update` |
| TRS-P11 | `POST /v1/staff/cases/{caseId}/decide` | Save the decision (a `ban` notice says that a hash of the proved contacts is kept for 24 months, TRS-E16) | STF:`trust.case.decide`, plus the permission of the action | `decision_code`, `targets[]`, `policy_document_id`, `clause`, `facts` 50–4000, `notice` 4000, `ends_at`?, `feature_key`?, `cancel_interviews`? bool (restriction for dangerous conduct only), `internal_note`? | 200 case with actions; 202 with `approval_id` for `ban`, `restrict_organization` | 422 `rule_violated` TRS-B07 | RL-WRITE; version; IK; `trust.case.decide` |
| TRS-P12 | `POST /v1/staff/cases/{caseId}/information-requests`; `POST …/evidence`; the person asked answers by `POST /v1/me/information-requests/{requestId}/answer` (`text` 1–3000, `file_ids`?, USR PTY); `GET /v1/me/information-requests` lists those put to me (USR PTY) | Ask a party, or preserve more | STF:`trust.case.decide` | `party`, `question` 1000; or `subject_type`, `subject_id` | 201 request with `due_at`; 201 evidence | — | RL-WRITE; `trust.case.update` |
| TRS-P13 | `POST /v1/staff/moderation-actions/{actionId}/reverse` | Reverse after new facts | STF:`trust.action.reverse` | `cause`, `reason` 20–1000, `notice` | 200 action | 409 `state_conflict` | RL-WRITE; IK; `trust.action.reverse` |
| TRS-P70 | `POST /v1/staff/moderation-actions/{actionId}/resubmissions/{resubmissionId}/decide` | Restore or refuse a corrected version | STF:`trust.case.decide` | `decision` enum(restore, refuse), `reason` 20–1000 | 200 action; restore sends TRS-V02 and the author is told | 409 decided | RL-WRITE; IK; `trust.case.decide` |
| TRS-P14 | `GET /v1/staff/appeals`, `GET /v1/staff/appeals/{appealId}` | Appeal queue and file | STF:`trust.appeal.decide` | `?status=&language=`; sort `due_at` | 200; first reasoning only after a provisional view | 403 for a person with a part in the case | RL-READ; `trust.case.read` |
| TRS-P15 | `POST /v1/staff/appeals/{appealId}/provisional-view`; `POST …/decide` | Record a view, then decide | STF:`trust.appeal.decide` | `view`; then `outcome`, `answer` 20–4000, `replacement`? action | 200 appeal | 409 when no provisional view exists | RL-WRITE; IK; `trust.appeal.decide` |
| TRS-P16 | `GET /v1/staff/quality-reviews` | Today's sample, agreement figures | STF:`trust.quality.review` | `?period=&reason_code=&language=` | 200 `items[]` without first outcome, only for decisions the caller's role may take, `figures` | — | RL-READ |
| TRS-P17 | `POST /v1/staff/cases/{caseId}/quality-reviews` | Record a blind second view | STF:`trust.quality.review` | `own_outcome`, `clause`, `comment` 2000 | 201 `agrees`, first outcome | 409 `duplicate`; 403 a decision the caller's role may not take | RL-WRITE; `trust.quality.review` |

### Signals, support and access

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-P18 | `GET /v1/staff/risk-signals`; `GET /v1/staff/risk-rules` | Signals and rule quality | STF:`trust.signal.read` | `?subject_type=&subject_id=&signal_code=&confidence=&status=`; sort `created_at`, `confidence` | 200 list with explanation and linked IDs | — | RL-READ; `trust.signal.read` |
| TRS-P19 | `POST /v1/staff/risk-signals/{signalId}/resolve`; `PUT /v1/staff/risk-rules/{signalCode}` | Confirm or dismiss; change a rule | STF:`trust.case.decide`; STF:`trust.rule.manage` | `result`, `reason` 500, `lift_hold` bool; rule: definition, `effect`, `test_file_id` | 200 signal; 202 rule with `approval_id` | 422 `rule_violated` TRS-B13 | RL-WRITE; IK; `trust.signal.resolve`, `trust.rule.change` |
| TRS-P20 | `POST /v1/me/support-tickets` (signed out `POST /v1/public/support-tickets`) | Ask for help | USR, `trust.ticket.create`; or PUB | `category`, `subject` 5–120, `description` 20–5000, `deadline_today`, `page_ref`?, `error_ref`?, `file_ids`? max 5; PUB: `email`, `email_code` | 201 `reference`, `first_answer_due_at` | — | RL-WRITE, 10 a day; IK; `trust.ticket.create` |
| TRS-P21 | `GET /v1/me/support-tickets`, `GET …/{ticketId}` | Own tickets and thread | USR OWN | `?status=` | 200 thread without internal notes | — | RL-READ |
| TRS-P22 | `POST /v1/me/support-tickets/{ticketId}/messages`; `POST …/rating` | Reply; rate | USR OWN | `text` 1–5000, `file_ids`?; `rating` 1–5, `text`? 500 | 201 message | 409 when `closed` | RL-WRITE; IK |
| TRS-P23 | `GET /v1/staff/tickets`, `GET /v1/staff/tickets/{ticketId}` | Support queue | STF:`trust.ticket.read` | `?status=&category=&priority=&assignee=&language=`; sort `first_answer_due_at` | 200 | — | RL-READ; `trust.ticket.read` |
| TRS-P24 | `PATCH /v1/staff/tickets/{ticketId}` | Assign, categorize, change state | STF:`trust.ticket.reply` | `status`?, `assignee_id`?, `category`?, `priority`? | 200 | 409 `state_conflict` | RL-WRITE; version |
| TRS-P25 | `POST /v1/staff/tickets/{ticketId}/messages` | Answer or note | STF:`trust.ticket.reply` | `text` 5000, `internal` bool, `proposed_change`? {operation, values} | 201 | — | RL-WRITE; IK; `trust.ticket.reply` |
| TRS-P26 | `POST /v1/staff/access-grants` | Ask for access, or take emergency access | STF:`trust.access_grant.request`; `trust.break_glass.use` for `break_glass` | `kind`, `ticket_id` or `case_id` or `incident_ref`, `account_id` or `org_id`, `areas[]`, `minutes` 15, 30 or 60 (`break_glass`: 15 or 30), `reason` 20–1000, `mode` | 201 `requested` | 422 `rule_violated` TRS-B15 | RL-WRITE; IK; `trust.access_grant.request` |
| TRS-P27 | `POST /v1/me/access-grants/{grantId}/answer`; staff `POST /v1/staff/access-grants/{grantId}/approve` | Person agrees or refuses; second staff member for a person who cannot sign in, or to confirm emergency access | USR OWN +SU; STF:`trust.access_grant.approve`; `trust.break_glass.use` for `break_glass` | `answer` agree or refuse, `areas[]`? (fewer) | 200 grant | 409 when expired | RL-WRITE; IK; `trust.access_grant.answer` |
| TRS-P28 | `GET /v1/me/access-grants` | Who looked, when, why, at what | USR OWN | — | 200 list with `views[]`; staff shown as first name and team | — | RL-READ |
| TRS-P29 | `POST /v1/me/access-grants/{grantId}/end`; staff `POST /v1/staff/access-grants/{grantId}/end` | Stop access | USR OWN, or the staff member | — | 200 | — | RL-WRITE; `trust.access_grant.end` |

### Accounts, organizations and approvals

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-P30 | `POST /v1/staff/accounts/search` | Find an account; a body keeps the term out of logs | STF:`identity.account.read` | One of `account_id`, `email`, `phone`; or `name` with `country`, `birth_year` or `org_id`; `reference` | 200 max 20: ID, name, masked contacts, state | 422 for a name alone | RL-SEARCH; `identity.account.search` |
| TRS-P31 | `GET /v1/staff/accounts/{accountId}`; `POST …/reveal-contact`; `GET …/{accountId}/security-events` | Account state; show one contact; security events of one account | STF:`identity.account.read`; STF:`identity.account.read_contact`; events: STF:`identity.security_event.read` | `reveal`: `contact_id`, `reason`, `reference`; events: `reference` of an open ticket, case or incident for this account | 200 state, capabilities, memberships, actions, tickets, grants; areas of an active grant; events: type, time, device and city, never a full network address | 403 outside the grant; events: 403 without an open reference | RL-READ; `identity.account.read`; each event read `identity.security_event.read` |
| TRS-P32 | `POST /v1/staff/accounts/{accountId}/restrict` | Restrict, or end all sessions | STF:`identity.account.restrict`; STF:`identity.session.revoke` | `case_id`, `kind` feature, account or sessions, `feature_key`?, `ends_at`, `reason` | 200 action, or 202 for permanent | 409 `state_conflict` | RL-WRITE; IK; `identity.account.restrict` |
| TRS-P33 | `POST /v1/staff/accounts/{accountId}/restore` | Lift a restriction | STF:`identity.account.restore` | `action_id`, `reason` | 200 | — | RL-WRITE; IK; `identity.account.restore` |
| TRS-P34 | `GET /v1/staff/organizations`, `GET …/{orgId}` | Find and read | STF:`organizations.organization.read` | `?q=&domain=&country=&verification=&status=` | 200 | — | RL-READ; `organizations.organization.read` |
| TRS-P35 | `POST /v1/staff/organizations/{orgId}/restrict` | Restrict, or close an insolvent organization | STF:`organizations.organization.restrict` | `case_id`, `ends_at`?, `reason`, `features[]`?, `action`? enum(restrict, close_insolvent) default restrict, `evidence_file_ids`? required for close_insolvent | 202 `approval_id` | — | RL-WRITE; IK; `organizations.organization.restrict` |
| TRS-P36 | `POST /v1/staff/organizations/{orgId}/restore` | Restore | STF:`organizations.organization.restore` | `action_id`, `reason` | 200 | — | RL-WRITE; IK; `organizations.organization.restore` |
| TRS-P37 | `POST /v1/staff/account-merges`; `GET …/{mergeId}` | Start and follow a merge. A merge begun by the person (IDN-P60) creates the same record | STF:`identity.account.merge` | `ticket_id`, `kept_account_id`, `merged_account_id` | 201 `proof_pending` | 409 with the blocking reason | RL-WRITE; IK; `identity.account.merge` |
| TRS-P38 | `POST /v1/me/account-merges/{mergeId}/prove`; `POST …/confirm` | Prove one account; agree to choices | USR OWN +SU | `prove`: none, once in each session; `confirm`: `choices` json | 200 state, preview by domain | 409 when proofs are over 10 minutes apart | RL-AUTH; IK |
| TRS-P39 | `POST /v1/staff/account-merges/{mergeId}/undo` | Undo within 30 days | STF:`identity.account.merge` | `reason` | 202 `approval_id` | 409 after `undo_until` | RL-WRITE; IK; `identity.account.merge_undo` |
| TRS-P40 | `GET /v1/staff/approvals` | Requests I can decide or made | STF: any staff role | `?status=&mine=`; sort `expires_at` | 200 with exact change | — | RL-READ |
| TRS-P41 | `POST /v1/staff/approvals/{approvalId}/decide` | Approve or reject | STF: the permission of the requested action | `decision`, `reason` (required to reject), `target_version` | 200 `executed`, or `failed` with code | 403 for the requester; 409 expired or changed | RL-WRITE; IK; `trust.approval.decide` |

### Audit, configuration and policy

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-P42 | `GET /v1/staff/audit-entries`; organization `GET /v1/orgs/{orgId}/audit-entries` | Search the log | STF:`trust.audit.read`; ORG:`trust.org_audit.read` | `?actor=&action=&target_type=&target_id=&occurred_after=&occurred_before=` (range max 90 days) | 200; for an organization staff appear as "Platform staff" | — | RL-SEARCH; `trust.audit.read` |
| TRS-P43 | `POST /v1/staff/audit-exports`; `POST /v1/orgs/{orgId}/audit-exports` | Export | STF:`trust.audit.export`; ORG:`trust.org_audit.export` +SU | Same filters, `format` csv or json, `reason` | 202 operation; file for 24 hours | — | RL-HEAVY; IK; `trust.audit.export` |
| TRS-P44 | `POST /v1/staff/audit-verifications` | Check the chain for a period | STF:`trust.audit.read` | `from`, `to` | 202; result `intact`, or first bad `partition` and `seq` | — | RL-HEAVY |
| TRS-P45 | `GET /v1/staff/config`, `GET /v1/staff/config/{key}` | Settings, meaning, history | STF:`trust.config.read` | `?q=&owner=&critical=&scope_kind=` | 200 | — | RL-READ |
| TRS-P46 | `POST /v1/staff/config/{key}/versions` | Draft a value and ask for publication | STF:`trust.config.manage` | `scope_kind`, `scope_value`?, `value`, `starts_at`, `ends_at`?, `reason`, `consulted_role`? | 202 `approval_id` | 422 outside range | RL-WRITE; IK; `trust.config.draft` |
| TRS-P47 | `POST /v1/staff/config/{key}/rollback` | Restore an earlier version at once | STF:`trust.config.publish` | `version_id`, `reason` | 200 active; a confirmation request is open for 24 hours | — | RL-WRITE; IK; `trust.config.rollback` |
| TRS-P48 | `GET /v1/client-config` | Client-safe settings and flags for this caller | PUB or USR | `?platform=&app_version=` | 200 `settings`, `flags`; ETag | — | RL-READ |
| TRS-P49 | `GET /v1/staff/feature-flags` | Flags with owner and expiry | STF:`trust.config.read` | `?status=&owner=&expiring_before=` | 200 | — | RL-READ |
| TRS-P50 | `PUT /v1/staff/feature-flags/{key}` | Create or change | STF:`trust.flag.manage` | `description`, `owner_id`, `rules`, `safe_default`, `client_safe`, `expires_at`, `reason` | 200, or 202 when it widens use | 422 `rule_violated` TRS-B21 | RL-WRITE; version; `trust.flag.change` |
| TRS-P51 | `POST /v1/staff/feature-flags/{key}/pause` | Switch off now | STF:`trust.flag.manage` | `reason` | 200 | — | RL-WRITE; `trust.flag.pause` |
| TRS-P52 | `GET /v1/staff/policies` | Documents and versions | STF:`trust.config.read` | `?kind=&status=` | 200 | — | RL-READ |
| TRS-P53 | `POST /v1/staff/policies/{slug}/versions`; `POST …/{versionId}/publish` | Draft; ask for publication | STF:`trust.policy.publish` | `kind`, `bodies` by language, `clauses`?, `change_summary` 1000, `material_change`, `applies_to`?, `effective_at`, `counsel_reference` | 201 draft; 202 `approval_id` | 422 when a launch language is missing | RL-WRITE; version; `trust.policy.publish` |
| TRS-P54 | `GET /v1/public/policies/{slug}` | Read any published version | PUB | `?version=&language=&country=` | 200 body, dates, `versions[]` | — | RL-READ; cache |

### Dashboard, privacy and legal

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-P55 | `GET /v1/staff/dashboard` | Figures by section | STF:`trust.dashboard.read` and the section's permission | `?section=&period_from=&period_to=&country=` | 200 `alerts[]`, `metrics[]` {key, value, updated_at, stale, definition} | 403 for a section | RL-READ |
| TRS-P56 | `GET /v1/staff/data-requests`, `GET …/{requestId}` | Data requests with state by domain | STF:`identity.data_request.manage` | `?kind=&status=&due_before=`; sort `due_at` | 200 | — | RL-READ; `identity.data_request.read` |
| TRS-P57 | `POST /v1/staff/data-requests/{requestId}/actions` | Ask for identity check, resolve an exception, extend, refuse, complete; for a nominee request record the proof checks of two staff members and open closing or export as the person allowed; for a blocked deletion name the duty end date or approve partial erasure | STF:`identity.data_request.manage` | `action`, `reason`, `ground`?, `domain`? | 200 | 409 when a domain is open | RL-WRITE; IK; `identity.data_request.change` |
| TRS-P58 | `POST /v1/staff/legal-holds` | Propose a hold | STF:`trust.legal_hold.manage` | `title`, `scope`, `legal_basis`, `tell_person`, `review_at` | 202 `approval_id`, count of records | — | RL-WRITE; IK; `trust.legal_hold.start` |
| TRS-P59 | `POST /v1/staff/legal-holds/{holdId}/release` | Release | STF:`trust.legal_hold.manage` | `reason` | 202 `approval_id` | — | RL-WRITE; IK; `trust.legal_hold.release` |
| TRS-P60 | `GET /v1/staff/legal-holds` | List with state by domain | STF:`trust.legal_hold.manage` | `?status=&review_before=` | 200 | — | RL-READ |
| TRS-P61 | `POST /v1/public/grievances`; `GET /v1/public/grievance-contact` | Complain; see the officer | PUB or USR | `kind` (`nominee_request` included), `name`, `email`, `email_code`, `country`, `text` 20–5000, `subject_url`?, `file_ids`? | 201 `reference`, `ack_due_at`, `answer_due_at` | — | RL-WRITE, 5 a day; IK; `trust.grievance.create` |
| TRS-P62 | `GET /v1/staff/grievances` | Queue; also authority demands | STF:`trust.grievance.handle` | `?kind=&status=&country=`; sort `answer_due_at` | 200 | — | RL-READ |
| TRS-P63 | `POST /v1/staff/grievances/{grievanceId}/actions` | Assign, open a case, answer, record a demand | STF:`trust.grievance.handle` | `action`, `text`?, `demand`? | 200, or 202 for a demand | — | RL-WRITE; IK; `trust.grievance.answer` |
| TRS-P64 | `GET /v1/public/transparency-reports`; staff `POST /v1/staff/transparency-reports` | Read; build and publish | PUB; STF:`trust.transparency.publish` | `period` | 200; 202 `approval_id` | — | RL-READ; cache |
| TRS-P67 | `GET, POST /v1/staff/breaches`, `GET /v1/staff/breaches/{breachId}` | List, read and start a breach record | STF:`trust.incident.manage` | POST: `title`, `detected_at`, `data_categories[]`, `people_affected`?, `description` 20–5000 | 200; 201 record with `deadlines[]` | — | RL-WRITE; IK; `trust.breach.create` |
| TRS-P68 | `PATCH /v1/staff/breaches/{breachId}` | Update scope, record a report sent, close | STF:`trust.incident.manage` | `data_categories[]`?, `people_affected`?, `report`? {`recipient`, `sent_at`, `reference`}, `status`?, `reason` | 200 | 422 closing while a report is not sent and no `reason` explains it | RL-WRITE; version; `trust.breach.update` |
| TRS-P65 | `GET /v1/staff/staff-access` | Who holds which staff role, last use, next review | STF:`identity.staff_role.manage` or `trust.audit.read` | `?role=&review_due=` | 200 | — | RL-READ |
| TRS-P66 | `POST /v1/staff/staff-access/changes`; `POST …/reviews/{reviewId}` | Give or end a role; answer a review | STF:`identity.staff_role.manage`; STF:`identity.access_review.run` | `account_id`, `role`, `ends_at`, `reason`; or `keep` bool | 202 `approval_id`; 200 when ending | 403 for oneself | RL-WRITE; IK; `identity.staff_role.change` |

A block is stored by SOC through its own operation. The report dialog calls it after the report.

### Staff action values

| Operation and field | Values |
| --- | --- |
| TRS-P11 `decision_code`; TRS-P17 `own_outcome` | the `decision_code` values of TRS-E03 |
| TRS-P13 `cause` | correction |
| TRS-P15 `view`; `outcome` | uphold, change, reverse; upheld, changed, reversed |
| TRS-P19 `result` | confirm, dismiss |
| TRS-P41 `decision` | approve, reject |
| TRS-P57 `action` | request_identity_check, resolve_exception, extend, refuse, complete, record_nominee_proof, open_closing, open_export, name_duty_end, approve_partial_erasure, uphold_objection, dismiss_objection |
| TRS-P63 `action` | assign, open_case, answer, record_demand |
| PLT-P56 `decision` | approve, send_back |
| PLT-P77 `decision` | approve, send_back |

### TRS examples

**TRS-P01, report a job post**

```json
{
  "subject_type": "job",
  "subject_id": "0192f3a0-1111-7a52-9f0e-3b1d5c7e9a01",
  "subject_version": 3,
  "reason_code": "job_scam",
  "details": "They ask for a deposit of 2,000 rupees before the interview."
}
```

```json
{
  "id": "0192f3a0-2222-7a52-9f0e-3b1d5c7e9a02",
  "reference": "RP-7K2M9Q",
  "status": "in_case",
  "first_action_due_at": "2027-01-10T12:30:00Z",
  "decision_due_at": "2027-01-11T08:30:00Z",
  "block_available": true
}
```

**TRS-P11, decide a case**

```json
{
  "decision_code": "remove",
  "targets": [{ "type": "job", "id": "0192f3a0-1111-7a52-9f0e-3b1d5c7e9a01" }],
  "policy_document_id": "0192f3a0-3333-7a52-9f0e-3b1d5c7e9a03",
  "clause": "jobs.no_fees",
  "facts": "Version 3 of the post, second paragraph, asks applicants to pay a deposit before an interview.",
  "notice": "We removed this post because it asks candidates to pay. Charging candidates is not allowed. You can appeal until 9 February 2027."
}
```

```json
{
  "case_id": "0192f3a0-4444-7a52-9f0e-3b1d5c7e9a04",
  "status": "decided",
  "version": 7,
  "actions": [{
    "id": "0192f3a0-5555-7a52-9f0e-3b1d5c7e9a05",
    "decision_code": "remove",
    "order": "remove",
    "status": "active",
    "confirmations": [{ "domain": "jobs", "state": "pending" }],
    "appeal_until": "2027-02-09T10:00:00Z"
  }]
}
```

**TRS-P27, agree to support access for fewer areas**

```json
{ "answer": "agree", "areas": ["applications_list"] }
```

```json
{
  "id": "0192f3a0-6666-7a52-9f0e-3b1d5c7e9a06",
  "status": "active",
  "areas": ["applications_list"],
  "mode": "view",
  "starts_at": "2027-01-10T08:30:00Z",
  "ends_at": "2027-01-10T09:00:00Z"
}
```

**TRS-P46, change a setting**

```json
{
  "scope_kind": "platform",
  "value": 30,
  "starts_at": "2027-02-01T00:00:00Z",
  "reason": "Appeal window confirmed by counsel, reference L-14.",
  "consulted_role": "staff_privacy"
}
```

```json
{
  "id": "0192f3a0-7777-7a52-9f0e-3b1d5c7e9a07",
  "key": "trust.appeal.window_days",
  "status": "pending_approval",
  "approval_id": "0192f3a0-8888-7a52-9f0e-3b1d5c7e9a08"
}
```

### TRS events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| TRS-V01 | `trust.action.applied` | An action with an order becomes active | `action_id`, `case_id`, `subject_type`, `subject_id`, `subject_owner_id`, `action`, `reason_code`, `starts_at`, `ends_at`?, `appeal_until` | The owner domain carries out the order and confirms by call; PLT hides the subject in search and suggestions and notifies the owner | First 3 attempts within 1 minute, in the `critical` pool; alert after 5 minutes without confirmation. The reporter is never in the event |
| TRS-V02 | `trust.action.reversed` | Reversal or end of an action | `action_id`, `case_id`, `subject_type`, `subject_id`, `cause`, `reversed_at` | The owner restores the state before the action; PLT indexes again and notifies | A reversal that arrives before its action cancels that action |
| TRS-V03 | `trust.config.changed` | A setting, flag or policy version becomes active, is paused or rolled back | `kind` (setting, flag, policy), `key`, `scope_kind`, `scope_value`?, `version_id`, `effective_at` | Drop the cached value and read again. IDN asks for acceptance after a material policy change | Order kept by key. Processes also compare versions every 60 seconds, so a lost event cannot leave an old value |
| TRS-V04 | `trust.account.merged` | An approved merge starts, or is undone | `merge_id`, `kept_account_id`, `merged_account_id`, `direction` (merge, undo) | Every domain moves its records, applies its own duplicate rule and confirms by call | Idempotent by `merge_id` and `direction`; undo is handled only after merge is confirmed |
| TRS-V05 | `trust.hold.changed` | A legal hold becomes active or is released | `hold_id`, `state`, `scope` (types and IDs) | Every domain stops or resumes deletion for the scope and confirms the count | `critical` pool. No legal reason in the event. Retention jobs also ask TRS before each run |

## PLT operations

### Notifications, home and search

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-P01 | `GET /v1/me/notifications` | List across contexts | USR OWN | `?status=&category=&context_id=`; sort `created_at` | 200 list, `unread_count` | — | RL-READ |
| PLT-P02 | `POST /v1/me/notifications/mark` | Read, unread or archive | USR OWN | `ids[]` max 100 or `before` time, `state` read, available or archived | 200 `unread_count` | — | RL-WRITE |
| PLT-P03 | `GET /v1/me/notification-preferences` | Matrix with locked cells and reasons | USR OWN | — | 200 | — | RL-READ |
| PLT-P04 | `PUT /v1/me/notification-preferences` | Save | USR OWN | `matrix`, `type_overrides`?, `quiet_from`, `quiet_to`, `digest`, `digest_hour`, `sound` | 200 | 422 `rule_violated` PLT-B02 | RL-WRITE; version; `platform.preference.change` for marketing |
| PLT-P05 | `POST /v1/public/unsubscribe` | One-click stop from an email | PUB with signed token | `token` | 200 category and channel now off | None for age: an unsubscribe link keeps working, since it can only switch messages off | RL-WRITE; IK |
| PLT-P06 | `GET /v1/me/stream` | Server-sent hints | USR | `Last-Event-ID` | 200 stream: `type`, `id` only | — | 5 open streams for each person |
| PLT-P07 | `GET /v1/staff/notification-types` | Types, templates, defaults | STF:`platform.template.manage` | `?category=&language=` | 200 | — | RL-READ |
| PLT-P08 | `PUT /v1/staff/notification-types/{type}/templates/{language}`; `POST /v1/staff/broadcasts` | Edit a template; service message to many | STF:`platform.template.manage`; STF:`platform.broadcast.send` | `subject`, `body`, `push_text`; broadcast: audience rule, text, `send_at`, `test_sent` true | 200, or 202 for security and legal templates and every broadcast | 422 unknown value name | RL-WRITE; version; `platform.template.change`, `platform.broadcast.send` |
| PLT-P09 | `GET /v1/staff/deliveries` | Delivery health and search by message | STF:`platform.health.read` | `?channel=&provider=&status=&occurred_after=` | 200 figures and attempts without addresses | — | RL-READ |
| PLT-P10 | `POST /v1/callbacks/messages/{provider}` | Delivery result from a provider | Signed by the provider | Provider body | 204 | 401 bad signature | RL-PART; IK by message ID |
| PLT-P11 | `GET /v1/me/home` | Blocks for the active context | USR or ORG member | — | 200 `primary`, `blocks[]` max 6 {key, class, items[] max 5, more, error?} | — | RL-READ |
| PLT-P12 | `PATCH /v1/me/home/items/{itemId}` | Snooze or dismiss | USR OWN | `snooze` 1d, 3d or 7d, or `state` dismissed | 200 | 422 `rule_violated` PLT-B10 for P1 | RL-WRITE |
| PLT-P13 | `GET /v1/search` | Search everything allowed | USR, `platform.search.use` | `q` 1–200, `type`?, type filters, `sort` relevance or newest, `limit`, `cursor` | 200 `results[]` {type, id, title, context, match_reason, promoted}, `facets`, `correction`? | — | RL-SEARCH |
| PLT-P14 | `GET /v1/search/suggestions` | While typing | PUB or USR | `q` 2–200, `type`? | 200 up to 3 groups of 3 | — | RL-SEARCH |
| PLT-P15 | `GET /v1/me/saved-searches` | List | USR OWN | — | 200 | — | RL-READ |
| PLT-P16 | `POST /v1/me/saved-searches` | Save | USR OWN | `name` 80, `entity_type`, `query`, `filters` | 201 | 422 at 50 | RL-WRITE; IK |
| PLT-P17 | `PATCH /v1/me/saved-searches/{searchId}` | Rename, reorder | USR OWN | `name`?, `position`? | 200 | — | RL-WRITE; version |
| PLT-P18 | `DELETE /v1/me/saved-searches/{searchId}`; `DELETE /v1/me/recent-searches` | Remove | USR OWN | — | 204 | — | RL-WRITE |
| PLT-P19 | `GET /v1/staff/search/health` | Freshness, differences, empty searches | STF:`platform.health.read` | `?entity_type=&period=` | 200 | — | RL-READ |
| PLT-P20 | `POST /v1/staff/search/rebuilds`; `PUT /v1/staff/search/weights` | Rebuild; change weights | STF:`platform.search.reindex`; STF:`trust.config.manage` | `entity_type`?; `weights`, `test_result_id` | 202 | 409 rebuild running | RL-HEAVY; IK; `platform.search.reindex` |
| PLT-P21 | `GET /v1/public/search` | Search public content | PUB | As PLT-P13 | 200 public results only | — | RL-READ public limit |
| PLT-P22 | `GET /v1/me/recommendations` | Suggestions for one place | USR OWN | `surface`, `limit` max 10 | 200 `mode` personal or editorial, `items[]` {id, item, reasons[]} | — | RL-READ |
| PLT-P23 | `POST /v1/me/recommendations/{recommendationId}/feedback` | Opened, not interested, less from source, undo | USR OWN | `kind` | 200 | — | RL-WRITE |
| PLT-P24 | `GET /v1/me/recommendation-settings`; `DELETE /v1/me/recommendation-history` | What is used; reset dismissals and stored items | USR OWN | — | 200 `consent`, `signals[]`, `hidden_sources[]`; 204. The consent itself changes by IDN-P51 | — | RL-WRITE |
| PLT-P25 | `GET /v1/me/commands` | Permitted actions and pages | USR | `?context_id=` | 200 `commands[]` {key, label, synonyms, target}; ETag | — | RL-READ |

### Files, AI and offline

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-P26 | `POST /v1/files` | Ask for an upload | USR, `platform.file.create`, and the owner domain's right | `purpose`, `owner_type`?, `owner_id`?, `file_name` 255, `media_type`, `size_bytes`, `checksum`, `ai_origin`? | 201 `id`, `parts[]` {number, url}, `expires_at` | 413; 415; 402 at the storage limit | RL-HEAVY; IK |
| PLT-P27 | `POST /v1/files/{fileId}/complete`; `GET …/parts` | Finish; see received parts | OWN | `parts[]` {number, etag} | 202 `scanning` | 409 missing part | RL-WRITE; IK |
| PLT-P28 | `GET /v1/files/{fileId}` | State and renditions | OWN, or owner domain's right | — | 200 | — | RL-READ |
| PLT-P29 | `POST /v1/files/{fileId}/links` | Signed read link | The owner domain's read right | `rendition`?, `disposition` | 200 `url`, `expires_at` in 5 minutes | 409 when not `ready` | RL-READ; read of P3 and P4 is logged |
| PLT-P30 | `DELETE /v1/files/{fileId}`; staff `POST /v1/staff/files/{fileId}/quarantine`, `…/release` | Delete; isolate | OWN; STF:`platform.file.quarantine` | staff: `reason` | 204; 200 | 409 when a record still needs it | RL-WRITE; `platform.file.delete`, `platform.file.quarantine` |
| PLT-P31 | `GET /v1/me/files` | Own files and storage | USR OWN | `?purpose=&status=`; sort `size_bytes`, `created_at` | 200 list, `used_bytes`, `limit_bytes` | — | RL-READ |
| PLT-P32 | `PATCH /v1/files/{fileId}`; `PUT /v1/files/{fileId}/captions/{language}`; `POST /v1/files/{fileId}/retry` | Alternative text; captions; convert again | OWN | `alt_text` 500; `cues[]` {start_ms, end_ms, text 200} or `file_id`, `checked` | 200 | 422 overlapping cues | RL-WRITE; version |
| PLT-P33 | `POST /v1/ai/requests` | Ask for a draft or explanation | USR, `platform.ai.use` | `use_case_key`, `source_refs[]` max 10, `inputs`? json, `language`, `stream` bool | 200 stream or 202 `id` | 403 `consent_missing`; 409 `state_conflict` with `reason` assessment_lock; 402 at the plan limit; 429 daily limit | RL-HEAVY; IK |
| PLT-P34 | `GET /v1/ai/requests/{requestId}`; `POST …/cancel` | Result; stop | OWN | — | 200 `status`, `output`, `citations[]`, `label` | — | RL-READ |
| PLT-P35 | `POST /v1/ai/requests/{requestId}/outcome` | Record choice, flag a problem | OWN | `choice`, `flagged_reason`? 500 | 200 | — | RL-WRITE |
| PLT-P36 | `GET /v1/me/ai-history`; `DELETE …/{requestId}/content` | See use; delete content | USR OWN | `?use_case_key=` | 200; 204 | — | RL-READ |
| PLT-P37 | `GET /v1/staff/ai/use-cases` | Policies, versions, evaluation | STF:`platform.ai_policy.manage` | `?status=` | 200 | — | RL-READ |
| PLT-P38 | `POST /v1/staff/ai/use-cases/{key}/versions`; `POST …/{version}/evaluate`; `POST …/{version}/activate` | Draft, test, release | STF:`platform.ai_model.manage` | Fields of PLT-E10; `evaluation_set_id` | 201; 202 operation; 202 `approval_id` | 409 not evaluated | RL-WRITE; `platform.ai_policy.change` |
| PLT-P39 | `POST /v1/staff/ai/use-cases/{key}/suspend` | Stop now | STF:`platform.ai_policy.manage` | `reason` | 200 | — | RL-WRITE; `platform.ai_policy.suspend` |
| PLT-P40 | `GET /v1/staff/ai/usage`; `GET /v1/orgs/{orgId}/ai/usage`; `PUT /v1/orgs/{orgId}/ai/policy` | Cost and use; switches for members | STF:`platform.ai_policy.manage`; ORG:`platform.ai_policy.manage` +SU | `?period=&use_case_key=`; `disabled_use_cases[]`, `monthly_limit`? money | 200 | — | RL-READ, RL-WRITE; `platform.ai_policy.change` |
| PLT-P41 | `POST /v1/me/offline-packs` | Build a pack | USR OWN of the enrolment | `device_id`, `subject_type`, `subject_id`, `quality` | 202 `id`, estimated size | 402 or 422 at the limits | RL-HEAVY; IK |
| PLT-P42 | `GET /v1/me/offline-packs`, `GET …/{packId}` | List; manifest | USR OWN | `?device_id=` | 200 files, key, `expires_at` | 410 when ended | RL-READ |
| PLT-P43 | `DELETE /v1/me/offline-packs/{packId}` | Remove | USR OWN | — | 204 | — | RL-WRITE |
| PLT-P44 | `POST /v1/me/sync` | Send offline work | USR OWN | `device_id`, `device_time`, `changes[]` max 200 {client_id, entity, id?, base_version, values, made_at} | 200 `results[]` {client_id, state accepted, merged, conflict or refused, current?, reason?} | — | RL-HEAVY; each `client_id` counts once |

### Analytics and developer platform

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-P45 | `POST /v1/analytics/events` | Receive client events | USR with `analytics` consent. A visitor without an account has no consent record, so nothing is accepted from one until counsel decides (CF-19) | `events[]` max 50 {id, name, schema_version, occurred_at, screen_id, properties} | 202 `accepted`, `dropped` | — | 60 batches a minute |
| PLT-P46 | `GET /v1/staff/metrics` | Definitions | STF:`platform.analytics.read` | `?status=&owner=` | 200 | — | RL-READ |
| PLT-P47 | `PUT /v1/staff/metrics/{key}` | Draft or approve a definition | STF:`platform.metric.manage` | Fields of PLT-E12, `approve`? | 200 new version | 422 when `min_group` is under 10 | RL-WRITE; version; `platform.metric.change` |
| PLT-P48 | `GET /v1/staff/metrics/{key}/values`; `GET /v1/orgs/{orgId}/metrics/{key}/values` | Values | STF:`platform.analytics.read`; ORG: the permission of the metric's domain, such as `career.outcome.read` or `community.analytics.read` | `from`, `to`, `by`? dimension, filters | 200 points with `suppressed` marks, `updated_at` | 422 `rule_violated` PLT-B35 for revealing filters | RL-HEAVY |
| PLT-P49 | `GET /v1/me/connected-accounts`; `GET /v1/orgs/{orgId}/connected-accounts` | Connected services | USR OWN; ORG:`platform.connector.manage` | — | 200 provider, purpose, state, last contact; never tokens | — | RL-READ |
| PLT-P50 | `POST /v1/me/connected-accounts`; `POST /v1/orgs/{orgId}/connected-accounts`; `POST /v1/connected-accounts/callback` | Start and finish | USR, `platform.connected_account.manage` +SU; ORG:`platform.connector.manage` +SU | `provider`, `purpose`, `return_to` | 201 `authorize_url`; 200 connection | 502 `provider_error` | RL-WRITE; `platform.connection.create` |
| PLT-P51 | `DELETE /v1/me/connected-accounts/{connectionId}`; `DELETE /v1/orgs/{orgId}/connected-accounts/{connectionId}` | End | As PLT-P49 | — | 204 | — | `platform.connection.revoke` |
| PLT-P52 | `GET /v1/orgs/{orgId}/api-clients` | Clients with usage | ORG:`platform.api_client.manage` | `?status=` | 200 | — | RL-READ |
| PLT-P53 | `POST /v1/orgs/{orgId}/api-clients` | Create in the sandbox | ORG:`platform.api_client.manage` +SU | `name` 80, `purpose` 500, `contact_email`, `privacy_url`, `redirect_uris[]` max 10, `scopes[]` | 201 `client_id`, `client_secret` once | 422 at 10 clients | RL-WRITE; IK; `platform.api_client.change` |
| PLT-P54 | `PATCH /v1/orgs/{orgId}/api-clients/{clientId}`; `POST …/submit`; `POST …/retire` | Change, ask for production, retire | As PLT-P53 | Changed fields; `security_answers` json | 200 | A wider scope returns the change to review | RL-WRITE; version; `platform.api_client.change` |
| PLT-P55 | `POST /v1/orgs/{orgId}/api-clients/{clientId}/secrets` | New secret; the old one works up to 7 days | As PLT-P53 | `old_ends_at` | 201 secret once | — | RL-WRITE; IK; `platform.api_client.rotate` |
| PLT-P56 | `GET /v1/staff/api-clients`; `POST …/{clientId}/review`; `POST …/{clientId}/suspend` | Review; stop | STF:`platform.partner.approve` | `decision`, `note`, `scopes[]` | 202 `approval_id`; suspend 200 | — | `platform.partner.approve` |
| PLT-P57 | `GET /v1/oauth/authorize` | Consent page for a person | USR | `client_id`, `redirect_uri`, `scope`, `state`, `code_challenge`, `code_challenge_method` S256 | Page PLT-S18, then redirect with code | Unknown address: no redirect | RL-AUTH |
| PLT-P58 | `POST /v1/oauth/token`; `POST /v1/oauth/revoke` | Tokens | Client | Code with proof key, refresh, or client credentials | 200 access token for 1 hour | 400 by the OAuth standard | RL-AUTH |
| PLT-P59 | `GET /v1/me/authorizations` | Apps with access to my data | USR OWN | — | 200 client, scopes, purpose, last use, end | — | RL-READ |
| PLT-P60 | `DELETE /v1/me/authorizations/{authorizationId}` | Remove an app | USR OWN | — | 204 | — | `platform.authorization.revoke` |
| PLT-P61 | `GET /v1/orgs/{orgId}/webhooks` | Endpoints and state | ORG:`platform.webhook.manage` | — | 200 | — | RL-READ |
| PLT-P62 | `POST /v1/orgs/{orgId}/webhooks` | Add an endpoint | As PLT-P61 +SU | `client_id`, `url`, `event_types[]` | 201 secret once, `pending_verification` | 422 private address | RL-WRITE; IK; `platform.webhook.change` |
| PLT-P63 | `PATCH` and `DELETE /v1/orgs/{orgId}/webhooks/{webhookId}`; `POST …/verify`; `POST …/secrets` | Change, remove, verify, rotate | As PLT-P62 | `event_types[]`?, `status`? | 200 or 204 | — | version; `platform.webhook.change` |
| PLT-P64 | `GET /v1/orgs/{orgId}/webhooks/{webhookId}/deliveries` | Deliveries of 30 days | As PLT-P61 | `?status=&event_type=` | 200 with payload and response code | — | RL-READ |
| PLT-P65 | `POST /v1/orgs/{orgId}/webhooks/{webhookId}/replays` | Send again | As PLT-P61 | `delivery_ids[]` max 100, or `from` and `to` | 202 | — | RL-HEAVY; IK |

### Calendar, language, help, devices and operations

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-P66 | `GET /v1/me/availability` | Own rules | USR OWN | `?purpose=` | 200 | — | RL-READ |
| PLT-P67 | `PUT /v1/me/availability/{purpose}` | Save rules | USR OWN | Fields of PLT-E18 | 200, `affected_events[]` outside the new hours | 422 overlapping hours | RL-WRITE; version |
| PLT-P68 | `POST /v1/scheduling/slots` | Free times for a booking | PTY of the booking, or the right of the calling domain | `booking_type`, `booking_id`, `participant_ids[]` max 20, `minutes` 10–480, `from`, `to`, `tz`, `hold_slot`? | 200 `slots[]`, `outside_calendar_checked`; with hold `held_until` | 409 slot taken, with 3 others | RL-SEARCH |
| PLT-P69 | `GET /v1/me/calendar` | Own entries | USR OWN | `from`, `to` max 92 days, `?context_id=` | 200 | — | RL-READ |
| PLT-P70 | `GET /v1/calendar-feeds/{secret}.ics`; `POST /v1/me/calendar-feed` | Private feed; replace its address | Secret address; USR OWN +SU | `full_titles` bool | 200 calendar; 201 new address, old one ends | 404 for an old address | RL-READ; `platform.calendar_feed.rotate` |
| PLT-P71 | `POST /v1/meetings/{roomId}/join` | Join token | PTY | `recording_consent`? bool, `media` audio or video | 200 `token` for 10 minutes, `server_url`, `role` | 403 not a participant; 409 not open | RL-WRITE |
| PLT-P72 | `POST /v1/meetings/{roomId}/controls`; `POST …/recording-consent` | Host: admit, mute, remove, start or stop recording, end; person: give or withdraw consent | `platform.meeting.host` PTY; PTY | `action`, `account_id`?; `consent` bool | 200 | 422 `rule_violated` PLT-B40 | RL-WRITE; `platform.recording.start`, `platform.recording.stop` |
| PLT-P73 | `GET /v1/me/calendar/{eventId}.ics`; `POST /v1/me/calendar/{eventId}/answer` | One calendar file; accept or decline | PTY | `answer` | 200 | — | RL-READ |
| PLT-P74 | `GET /v1/public/locales` | Active languages, countries, formats | PUB | — | 200. The person's language and zone are saved by IDN-P84 | — | cache 1 hour |
| PLT-P75 | `GET /v1/public/locales/{language}/messages` | Interface texts by version | PUB | `?version=&area=` | 200 texts, `missing[]` | — | cache; ETag |
| PLT-P76 | `GET /v1/staff/translations` | Work list | STF:`platform.translation.manage` | `?language=&status=&q=&area=`; sort `updated_at` | 200, `complete_percent` | — | RL-READ |
| PLT-P77 | `PUT /v1/staff/translations/{language}/{key}`; `POST …/review` | Write; review | STF:`platform.translation.manage` | `text` 5000; `decision` | 200 | 422 placeholder missing; 403 own text | RL-WRITE; version |
| PLT-P78 | `GET /v1/public/help` | Search or list by screen | PUB | `?q=&screen_id=&language=&role=` | 200 | — | RL-SEARCH |
| PLT-P79 | `GET /v1/public/help/{slug}` | Read | PUB | `?language=` | 200 | — | cache |
| PLT-P80 | `POST /v1/public/help/{slug}/feedback` | Helpful or not | PUB | `helpful` bool, `text`? 500 | 204 | — | RL-WRITE |
| PLT-P81 | `PUT /v1/staff/help/{slug}`; `POST …/publish` | Edit; publish | STF:`platform.help.manage` | Fields of PLT-E21 | 200 | — | RL-WRITE; version |
| PLT-P82 | `PATCH /v1/me/guidance/{slug}` | Keep tour state | USR OWN | `step`, `state` | 200 | — | RL-WRITE |
| PLT-P83 | `PUT /v1/me/devices/{deviceId}`; `GET /v1/me/devices` lists own devices | Register or refresh a device | USR OWN | `platform`, `app_version`?, `push_address`?, `push_allowed` | 200 | — | RL-WRITE |
| PLT-P84 | `DELETE /v1/me/devices/{deviceId}` | Stop push and end packs | USR OWN | — | 204 | — | RL-WRITE |
| PLT-P85 | `GET /v1/public/app-versions/{platform}` | Current, minimum, end dates | PUB | `?version=` | 200 `current`, `minimum`, `ends_at`?, `reason`? | — | cache 5 min |
| PLT-P86 | `GET /v1/operations/{operationId}` | State of long work | OWN | — | 200 | — | RL-READ |
| PLT-P87 | `POST /v1/operations/{operationId}/cancel` | Stop | OWN; STF:`platform.job.manage` | — | 200 | 409 when finished | RL-WRITE |
| PLT-P88 | `GET /v1/staff/events/dead` | Failed events by consumer | STF:`platform.health.read` | `?type=&consumer=&occurred_after=` | 200 without payload text | — | RL-READ |
| PLT-P89 | `POST /v1/staff/events/replays` | Replay | STF:`platform.event.replay` | `event_ids[]` max 1000, or type, consumer and period; `reason` | 202; over 1,000 events with `approval_id` | 409 older than 25 days (PLT-F01.R10) | RL-HEAVY; IK; `platform.event.replay` |

Domains reach PLT and TRS inside the application by registered interfaces, not by HTTP: `notify`, `index`, `home_item`, `request_ai`, `create_calendar_event`, `write_audit`, `publish_event`, `read_config`, `is_restricted`.

### PLT examples

**PLT-P13, search** `GET /v1/search?q=data%20analyst&type=job&place=pune&limit=1`

```json
{
  "data": [{
    "type": "job",
    "id": "0192f3a1-1111-7a52-9f0e-3b1d5c7e9b01",
    "title": "Data analyst",
    "context": "Example Ltd, Pune, hybrid",
    "match_reason": { "code": "title_match", "text": "Title matches your words" },
    "promoted": false
  }],
  "facets": { "work_mode": { "hybrid": 12, "remote": 5 } },
  "correction": null,
  "page": { "next_cursor": "c2Vj", "has_more": true }
}
```

**PLT-P26, ask for an upload**

```json
{
  "purpose": "resume",
  "file_name": "asha-resume.pdf",
  "media_type": "application/pdf",
  "size_bytes": 482113,
  "checksum": "9f2c6d1e0b7a4c5d8e3f1a2b4c6d8e0f9f2c6d1e0b7a4c5d8e3f1a2b4c6d8e0f"
}
```

```json
{
  "id": "0192f3a1-2222-7a52-9f0e-3b1d5c7e9b02",
  "status": "awaiting_upload",
  "parts": [{ "number": 1, "url": "https://upload.example/q/0192f3a1?part=1" }],
  "expires_at": "2027-01-11T08:30:00Z"
}
```

**PLT-P33, refused during a test**

```json
{
  "use_case_key": "lesson_explain",
  "source_refs": [{ "type": "lesson", "id": "0192f3a1-3333-7a52-9f0e-3b1d5c7e9b03" }],
  "inputs": { "question": "Why is a hash join faster here?" },
  "language": "en",
  "stream": false
}
```

```json
{
  "type": "https://docs.talentsphere.example/problems/state-conflict",
  "title": "AI help is off while your test is open",
  "status": 409,
  "code": "state_conflict",
  "reason": "assessment_lock",
  "rule_id": "PLT-B27",
  "request_id": "0192f3a1-4444-7a52-9f0e-3b1d5c7e9b04"
}
```

**PLT-P68, slots across time zones**

```json
{
  "booking_type": "interview",
  "booking_id": "0192f3a1-5555-7a52-9f0e-3b1d5c7e9b05",
  "participant_ids": ["0192f3a1-6666-7a52-9f0e-3b1d5c7e9b06"],
  "minutes": 45,
  "from": "2027-03-25T00:00:00Z",
  "to": "2027-04-01T00:00:00Z",
  "tz": "Asia/Kolkata"
}
```

```json
{
  "slots": [{ "starts_at": "2027-03-26T09:00:00Z", "ends_at": "2027-03-26T09:45:00Z" }],
  "outside_calendar_checked": false
}
```

**PLT-P44, offline work with a conflict**

```json
{
  "device_id": "0192f3a1-7777-7a52-9f0e-3b1d5c7e9b07",
  "device_time": "2027-01-10T18:00:00Z",
  "changes": [{
    "client_id": "n-41",
    "entity": "learner_note",
    "id": "0192f3a1-8888-7a52-9f0e-3b1d5c7e9b08",
    "base_version": 2,
    "values": { "text": "Index scans read fewer pages." },
    "made_at": "2027-01-10T16:12:00Z"
  }]
}
```

```json
{
  "results": [{
    "client_id": "n-41",
    "state": "conflict",
    "current": { "version": 3, "text": "Index scans can read fewer pages." }
  }]
}
```

### PLT events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| PLT-V01 | `platform.file.scanned` | A scan ends, or a later finding changes the result | `file_id`, `owner_type`, `owner_id`, `result`, `status`, `renditions_ready` | The owner domain shows the file, or marks it as rejected and asks for another | The file state in PLT decides, not the event; a second event for one file replaces the first |
| PLT-V02 | `platform.notification.failed` | An address fails for good, or every channel of a security or transaction message failed | `account_id`, `channel`, `address_hash`, `reason`, `notification_type` | IDN marks the contact and asks for a new one at next sign-in; TRS counts it as a sign of a false account | The address itself is never in the event |
| PLT-V03 | `platform.meeting.ended` | A room ends | `room_id`, `subject_type`, `subject_id`, `started_at`, `ended_at`, `end_reason`, `attendance[]` {account_id, minutes}, `recording_file_id`? | MNT, LRN, REC and EVT close the session and apply their own attendance rule | Sent once for each room. For an external link it is not sent, and people confirm attendance |
