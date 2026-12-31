# Data: trust, safety, administration and platform services

Conventions, inherited attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Life cycle diagrams are in the [feature specification](SPEC.md). Eight entities were added to the register for needs that no registered entity covers: TRS-E14, TRS-E15, TRS-E16, TRS-E17, PLT-E23, PLT-E24, PLT-E25 and PLT-E26.

## TRS: Trust, safety and administration

```mermaid
erDiagram
  REPORT }o--|| MODERATION_CASE : "joins"
  RISK_SIGNAL }o--o| MODERATION_CASE : "supports"
  MODERATION_CASE ||--o{ MODERATION_ACTION : "results in"
  MODERATION_ACTION ||--o{ APPEAL : "is contested by"
  POLICY_DOCUMENT ||--o{ MODERATION_ACTION : "is applied in"
  SUPPORT_TICKET ||--o{ ACCESS_GRANT : "justifies"
  APPROVAL_REQUEST ||--o| CONFIG_ENTRY : "allows"
  APPROVAL_REQUEST ||--o| ACCOUNT_MERGE : "allows"
  APPROVAL_REQUEST ||--o| LEGAL_HOLD : "allows"
  APPROVAL_REQUEST ||--o| MODERATION_ACTION : "allows"
  FEATURE_FLAG }o--o| APPROVAL_REQUEST : "is widened by"
  MODERATION_CASE ||--o{ AUDIT_ENTRY : "leaves"
  GRIEVANCE }o--o| MODERATION_CASE : "may open"
```

### TRS-E01 Report

One statement by one person that something is wrong.

| Attribute | Type | Rule |
| --- | --- | --- |
| `reporter_id`? | ref(Account) | Empty for a report without account. P3 |
| `reporter_email`? | text(254) | Only without account; verified. P3, encrypted |
| `on_behalf_of`? | enum(self, child, other_person, organization) | Default `self` |
| `subject_type` | enum(account, profile, post, comment, article, message, community, thread, event, job, employer_review, course, course_review, announcement, mentor_review, project, file, organization, meeting, service, brief, other_url, showcase, venture, proposal, contract, work_review, founder_interest, course_question, course_answer, peer_review, practice_question) | |
| `subject_id`? | uuid | Required except for `other_url` |
| `subject_url`? | text(2048) | Platform address, for `other_url` |
| `subject_version`? | int | Version seen by the reporter |
| `reason_code` | enum of the reason table | |
| `details`? | text(1000) | Required, at least 20 characters, for `other`. P3 |
| `context_ids`? | uuid[] | Up to 20 messages chosen by the reporter |
| `file_ids`? | ref(FileObject)[] | At most 5 |
| `case_id` | fk(ModerationCase) | Set in the same transaction |
| `status` | enum(received, in_case, decided, withdrawn) | Default `received` |
| `outcome_public`? | enum(action_taken, no_violation, moved_elsewhere) | Shown to the reporter |
| `language` | lang | |

| Aspect | Value |
| --- | --- |
| Unique | (`reporter_id`, `subject_type`, `subject_id`, `reason_code`) while `status` is `received` or `in_case` |
| Relationships | Many reports to one case |
| Indexes | (`case_id`); (`reporter_id`, `created_at`); (`subject_type`, `subject_id`) |
| Life cycle | received → in_case → decided; received or in_case → withdrawn |
| Privacy class | P3; the reporter is visible only to staff on the case |
| Retention | RT-TRS |
| On erasure | DEL-ANON for the reporter |
| Audit | `trust.report.create`; each staff read |

### TRS-E02 ModerationCase

The work item that leads to one decision about one subject. Child lists: `case_evidence` (kind, frozen content or file hash, source version, captured_at, graphic flag), `case_note` (author, text(4000)), `case_information_request` (id, to party, question, due_at, answer text(3000), file_ids ref(FileObject)[], answered_at) and `case_quality_review` (reviewer_id, own_outcome, agrees, comment, decided_at).

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type`, `subject_id` | as TRS-E01 | The main subject; linked copies in `linked_subjects` json, at most 500 |
| `subject_owner_id`? | ref(Account) | |
| `subject_org_id`? | ref(Organization) | |
| `source` | enum(report, signal, lawful_order, community, staff, assessment, dispute) | |
| `reason_code` | enum of the reason table | Can be corrected with a reason |
| `severity` | enum(S0, S1, S2, S3) | From the reason; lowering stores a reason |
| `priority` | int | Computed, 0 to 1000 |
| `queue` | enum(general, graphic, child_safety, fraud, legal, language) | |
| `first_action_due_at`, `decision_due_at` | timestamptz | From the reason table; never moved |
| `first_action_at`? | timestamptz | |
| `assignee_id`? | ref(Account) | Staff member |
| `claimed_until`? | timestamptz | 30 minutes from last activity |
| `excluded_staff_ids`? | uuid[] | Conflicts of interest |
| `status` | enum(open, in_review, waiting, pending_approval, decided, closed) | Default `open` |
| `legal_hold` | bool | Default false |

| Aspect | Value |
| --- | --- |
| Unique | One case with status other than `closed` for (`subject_type`, `subject_id`) |
| Relationships | Has reports, signals, actions |
| Indexes | (`status`, `queue`, `decision_due_at`); (`assignee_id`, `status`); (`subject_owner_id`); (`subject_org_id`) |
| Life cycle | open → in_review ⇄ waiting; in_review ⇄ pending_approval; in_review or pending_approval → decided → closed → in_review (reopened) |
| Privacy class | P3; graphic evidence encrypted separately |
| Retention | RT-TRS |
| On erasure | DEL-KEEP, with the person's identifiers separated and access limited |
| Audit | `trust.case.read`, `trust.case.claim`, `trust.case.update`, `trust.case.decide` |

### TRS-E03 ModerationAction

One decision or protective step and its effect.

| Attribute | Type | Rule |
| --- | --- | --- |
| `case_id` | fk(ModerationCase) | |
| `decision_code` | enum(no_violation, educate, warn, label, hide_until_changed, remove, limit_reach, suspend_feature, hold_payout, revoke_verification, suspend_account, restrict_organization, ban, refuse_publication) | `refuse_publication`: a job post or employer review refused before publishing; the clause is required and `order` is empty |
| `order`? | enum(label, limit_reach, hide, remove, suspend_feature, restrict_account, restrict_organization) | Sent in TRS-V01; empty when no domain must act |
| `automatic` | bool | True only for a protective step; `ends_at` then at most 72 hours. The block on sessions with minors of MNT-B20 is held on the mentor profile (MNT-E01) and has no automatic end |
| `target_type`, `target_id` | text(40), uuid | Content, account or organization |
| `feature_key`? | text(60) | For `suspend_feature` |
| `policy_document_id`, `clause`? | fk(PolicyDocument), text(40) | Required unless `automatic` or `no_violation` |
| `facts`? | text(4000) | At least 50 characters when a person decides |
| `notice`? | richtext(4000) | In the person's language |
| `found_by_software` | bool | Shown in the notice |
| `starts_at`, `ends_at`? | timestamptz | Empty end means permanent |
| `appeal_until`? | timestamptz | 30 days after notice (config) |
| `decided_by`? | ref(Account) | Empty only when `automatic` |
| `approval_id`? | fk(ApprovalRequest) | Required for `ban`, `restrict_organization` |
| `status` | enum(proposed, active, expired, reversed, rejected) | |
| `confirmations` | json | Domain, confirmed_at, error |
| `resubmissions` | child list | For `hide_until_changed`: `id`, `subject_version`, `submitted_at`, `state` enum(waiting, restored, refused), `reviewer_id`?, `reason`? text(1000), `decided_at`?. While one waits, `ends_at` does not run |
| `reversed_cause`? | enum(appeal, expiry, correction) | |

| Aspect | Value |
| --- | --- |
| Unique | One `active` action for (`target_type`, `target_id`, `decision_code`, `feature_key`) |
| Relationships | Belongs to a case; has appeals |
| Indexes | (`target_type`, `target_id`, `status`); (`status`, `ends_at`); (`case_id`) |
| Life cycle | proposed → active → expired or reversed; proposed → rejected |
| Privacy class | P3 |
| Retention | RT-TRS; a `ban` also creates the block record TRS-E16, which ends after 24 months |
| On erasure | DEL-KEEP until retention ends |
| Audit | `trust.action.apply`, `trust.action.reverse` |

### TRS-E04 Appeal

One request for a second look.

| Attribute | Type | Rule |
| --- | --- | --- |
| `action_id`? | fk(ModerationAction) | Set for an appeal against a moderation action, including a refusal before publishing (`refuse_publication`) |
| `verification_id`? | ref(ORG-E06) | Appeal of a rejected or revoked verification; exactly one of `action_id`, `report_id`, `verification_id` |
| `report_id`? | fk(Report) | Reporter's appeal on an S0 or S1 report |
| `appellant_id`? | ref(Account) | Empty for a banned person with a signed link |
| `party` | enum(affected, organization, reporter) | |
| `statement` | text(3000) | At least 20 characters |
| `file_ids`? | ref(FileObject)[] | At most 10 |
| `language` | lang | |
| `due_at` | timestamptz | 7 days (config) |
| `reviewer_id`? | ref(Account) | Not a decider, approver or quality reviewer of the case |
| `provisional_view`? | enum(uphold, change, reverse) | Stored before the first reasoning opens |
| `outcome`? | enum(upheld, changed, reversed) | |
| `answer`? | richtext(4000) | |
| `status` | enum(submitted, in_review, decided, withdrawn) | |

| Aspect | Value |
| --- | --- |
| Unique | (`action_id`, `party`); (`report_id`); (`verification_id`) |
| Relationships | Leads to a new or reversed action |
| Indexes | (`status`, `due_at`); (`appellant_id`) |
| Life cycle | submitted → in_review → decided; submitted or in_review → withdrawn |
| Privacy class | P3 |
| Retention | RT-TRS |
| On erasure | Open appeal → withdrawn; then as the case |
| Audit | `trust.appeal.create`, `trust.appeal.decide` |

### TRS-E05 RiskSignal

A hint from a rule or model for a person to check.

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type`, `subject_id` | enum(account, organization, job, review, payment, payout, attempt), uuid | |
| `signal_code` | text(60) | Registered rule key |
| `rule_version` | int | |
| `source` | enum(rule, model, provider, domain) | |
| `explanation` | text(500) | Plain words, with the place in the content |
| `confidence` | enum(low, medium, high) | |
| `linked_ids`? | uuid[] | Related accounts, at most 200 |
| `effect` | enum(none, hold, limit) | |
| `effect_until`? | timestamptz | At most 72 hours. A job post held before publication waits for a person, with an alert after 24 hours |
| `expires_at` | timestamptz | At most 180 days |
| `case_id`? | fk(ModerationCase) | |
| `status` | enum(open, confirmed, dismissed, expired) | |
| `resolved_by`?, `resolved_reason`? | ref(Account), text(500) | Required for confirmed and dismissed |

| Aspect | Value |
| --- | --- |
| Unique | (`subject_type`, `subject_id`, `signal_code`, `rule_version`) while `open` |
| Relationships | Optional case |
| Indexes | (`status`, `confidence`, `created_at`); (`subject_type`, `subject_id`) |
| Life cycle | open → confirmed, dismissed or expired |
| Privacy class | P3; never leaves TRS |
| Retention | 180 days after resolution, unless in a case |
| On erasure | DEL-ERASE unless in an open case |
| Audit | `trust.signal.read`, `trust.signal.resolve` |

### TRS-E06 SupportTicket

A question or problem of one person. Child list `ticket_message` (author kind person or staff, text(5000) with masked secrets, files, sent_at, internal flag).

| Attribute | Type | Rule |
| --- | --- | --- |
| `reference` | text(12) | Readable, random |
| `requester_id`? | ref(Account) | Empty when signed out |
| `requester_email`? | text(254) | Verified by code when signed out |
| `category` | enum(sign_in, account, profile, jobs, hiring, learning, assessment, payment, payout, organization, privacy, accessibility, technical, feedback) | |
| `subject` | text(120) | 5 or more characters |
| `priority` | enum(urgent, normal, low) | From category and deadline |
| `deadline_today` | bool | Default false |
| `page_ref`?, `error_ref`? | text(80) | Screen ID, request ID |
| `assignee_id`? | ref(Account) | |
| `first_answer_due_at` | timestamptz | By target table |
| `first_answered_at`? | timestamptz | |
| `status` | enum(new, open, waiting_on_person, waiting_internal, solved, closed) | |
| `rating`? | int | 1 to 5, with `rating_text`? text(500) |

| Aspect | Value |
| --- | --- |
| Unique | `reference` |
| Relationships | Has access grants |
| Indexes | (`status`, `first_answer_due_at`); (`requester_id`, `created_at`); (`assignee_id`, `status`) |
| Life cycle | new → open ⇄ waiting_on_person or waiting_internal → solved → closed; solved → open within 14 days |
| Privacy class | P2; messages P3 |
| Retention | 24 months after closing |
| On erasure | DEL-ANON; message text removed |
| Audit | `trust.ticket.create`, `trust.ticket.reply` |

### TRS-E07 AccessGrant

Permission for one staff member to see named areas of one account for a short time. Child list `access_view` (area, record ID, at).

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(consent, second_person, break_glass) | |
| `ticket_id`?, `case_id`? | fk | One is required, except an incident reference for `break_glass` |
| `staff_id` | ref(Account) | |
| `account_id`?, `target_org_id`? | ref | Exactly one |
| `areas` | enum(account_state, profile, applications_list, enrolments, orders, notifications, settings, org_settings)[] | Closed list |
| `mode` | enum(view, assisted_change) | Default `view` |
| `reason` | text(1000) | 20 or more characters |
| `minutes` | int | 15, 30 or 60; `break_glass` 30 |
| `answered_by`? | ref(Account) | The person, or the second staff member; required for `break_glass` and different from `staff_id` |
| `starts_at`?, `ends_at`? | timestamptz | |
| `ended_by`? | enum(time, person, staff, ticket, role_change) | |
| `privacy_reviewed_at`? | timestamptz | Required for `break_glass` in 2 working days |
| `status` | enum(requested, active, refused, expired, ended) | |

| Aspect | Value |
| --- | --- |
| Unique | One `active` grant for (`staff_id`, `account_id`) |
| Relationships | Ticket or case |
| Indexes | (`account_id`, `created_at`); (`status`, `ends_at`) |
| Life cycle | requested → active → ended; requested → refused or expired |
| Privacy class | P2 |
| Retention | RT-AUD, 8 years |
| On erasure | DEL-KEEP |
| Audit | `trust.access_grant.request`, `trust.access_grant.answer`, `trust.access_grant.end`; each view |

### TRS-E08 AuditEntry

One line of the append-only record. No `updated_at`, no `version`.

| Attribute | Type | Rule |
| --- | --- | --- |
| `partition` | text(20) | Class and month, for example `std-2027-01` |
| `seq` | bigint | Without gaps in the partition |
| `occurred_at` | timestamptz | |
| `actor_kind` | enum(person, staff, client, system) | |
| `actor_id`? | uuid | |
| `context_id`? | uuid | Acting context |
| `action` | text(80) | `domain.resource.action` |
| `target_type`, `target_id`? | text(40), uuid | |
| `changed_fields`? | json | Names, with before and after hashes |
| `reason`?, `reference`? | text(1000), text(60) | Ticket, case or approval |
| `request_id` | text(64) | |
| `ip_class`? | text(20) | Network class, not the address |
| `prev_hash`, `hash` | text(64) | SHA-256 over the canonical entry and `prev_hash` |

| Aspect | Value |
| --- | --- |
| Unique | (`partition`, `seq`) |
| Relationships | IDs only |
| Indexes | (`target_type`, `target_id`, `occurred_at`); (`actor_id`, `occurred_at`); (`org_id`, `occurred_at`); (`action`, `occurred_at`) |
| Life cycle | None. Insert and select only |
| Privacy class | P2 |
| Retention | RT-AUD |
| On erasure | DEL-KEEP; the ID no longer resolves to a person |
| Audit | Reading and export by staff write their own entries |

### TRS-E09 ConfigEntry

One version of one setting for one scope. The registered definition of a setting (type, range, owner, critical and client-safe marks, protective direction) is a value list delivered with the platform.

| Attribute | Type | Rule |
| --- | --- | --- |
| `key` | text(120) | For example `trust.appeal.window_days` |
| `scope_kind` | enum(platform, country, age_band, plan, organization) | |
| `scope_value`? | text(60) | Empty for `platform` |
| `value` | json | Checked against type and range |
| `reason` | text(1000) | 20 or more characters |
| `consulted_role`? | text(40) | Required for a critical setting |
| `starts_at`, `ends_at`? | timestamptz | |
| `approval_id`? | fk(ApprovalRequest) | Required before `scheduled` |
| `restores_id`? | fk(ConfigEntry) | For a rollback |
| `status` | enum(draft, pending_approval, scheduled, active, superseded, rejected, cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | One `active` entry for (`key`, `scope_kind`, `scope_value`) |
| Relationships | Approval; earlier version |
| Indexes | (`key`, `scope_kind`, `scope_value`, `status`); (`status`, `starts_at`) |
| Life cycle | draft → pending_approval → scheduled → active → superseded; pending_approval → rejected; scheduled → cancelled |
| Privacy class | P1 |
| Retention | Kept |
| On erasure | Staff author shown as a former member |
| Audit | `trust.config.draft`, `trust.config.publish`, `trust.config.rollback` |

### TRS-E10 FeatureFlag

| Attribute | Type | Rule |
| --- | --- | --- |
| `key` | text(80) | |
| `description` | text(500) | |
| `owner_id` | ref(Account) | |
| `safe_default` | bool | Value when paused, expired or unreadable |
| `rules` | json | Ordered: environment, country, age band, organization, plan, percentage 0 to 100 |
| `client_safe` | bool | Default false |
| `expires_at` | timestamptz | At most 180 days ahead |
| `status` | enum(draft, active, paused, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | `key` |
| Relationships | Approval for switching on or widening |
| Indexes | (`status`, `expires_at`) |
| Life cycle | draft → active ⇄ paused; active or paused → retired |
| Privacy class | P1 |
| Retention | 24 months after retirement |
| On erasure | Not personal |
| Audit | `trust.flag.change`, `trust.flag.pause` |

### TRS-E11 PolicyDocument

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(terms, privacy_notice, community_rules, moderation_policy, refund_rules, instructor_terms, mentor_terms, employer_terms, developer_terms, consent_text, accessibility_statement, grievance_notice, transparency_report) | |
| `slug` | text(60) | |
| `version_label` | text(20) | |
| `bodies` | json | Rich text for each language, English and Hindi required |
| `clauses`? | json | Code and title, for use in decisions |
| `change_summary` | text(1000) | |
| `material_change` | bool | True asks for acceptance again |
| `applies_to`? | json | Country, role |
| `effective_at` | timestamptz | At least 15 days ahead for a material change (config, counsel) |
| `status` | enum(draft, in_review, scheduled, published, superseded) | |

| Aspect | Value |
| --- | --- |
| Unique | (`slug`, `version_label`); one `published` version for (`slug`, country) |
| Relationships | Referred to by IDN-E10 consent and by actions |
| Indexes | (`slug`, `status`, `effective_at`) |
| Life cycle | draft ⇄ in_review → scheduled → published → superseded |
| Privacy class | P0 when published |
| Retention | Kept |
| On erasure | Not personal |
| Audit | `trust.policy.publish` |

### TRS-E12 LegalHold

| Attribute | Type | Rule |
| --- | --- | --- |
| `title` | text(120) | |
| `scope` | json | Accounts, organizations, cases, entity types, date range |
| `legal_basis` | text(1000) | |
| `tell_person` | bool | Default true; false needs a ground |
| `review_at` | timestamptz | At most 180 days ahead |
| `start_approval_id`, `release_approval_id`? | fk(ApprovalRequest) | |
| `domain_state` | json | Domain, records held, confirmed_at |
| `status` | enum(proposed, active, released, rejected) | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Records by ID in the domains |
| Indexes | (`status`, `review_at`) |
| Life cycle | proposed → active → released; proposed → rejected |
| Privacy class | P3 |
| Retention | RT-AUD, 8 years after release |
| On erasure | DEL-KEEP |
| Audit | `trust.legal_hold.start`, `trust.legal_hold.release` |

### TRS-E13 Grievance

A formal complaint to the named officer, or a demand by an authority.

| Attribute | Type | Rule |
| --- | --- | --- |
| `reference` | text(12) | |
| `kind` | enum(content, consumer, data_protection, accessibility, authority_demand, nominee_request) | |
| `complainant_id`? | ref(Account) | |
| `name`, `email` | text(200), text(254) | P3 |
| `country` | country | Chooses the clock |
| `text` | text(5000) | 20 or more characters |
| `subject_url`?, `file_ids`? | text(2048), ref(FileObject)[] | At most 5 files |
| `case_id`? | fk(ModerationCase) | |
| `ack_due_at`, `answer_due_at` | timestamptz | 24 hours and 7 days (config; pending counsel confirmation) |
| `officer_id`? | ref(Account) | |
| `answer`? | richtext(5000) | |
| `demand`? | json | For `authority_demand`: authority, legal basis, scope asked, scope given, approval ID |
| `status` | enum(received, acknowledged, in_review, answered, escalated, closed) | |

| Aspect | Value |
| --- | --- |
| Unique | `reference` |
| Relationships | Optional case |
| Indexes | (`status`, `answer_due_at`); (`email` keyed hash) |
| Life cycle | received → acknowledged → in_review → answered ⇄ escalated; answered → closed |
| Privacy class | P3 |
| Retention | RT-TRS; authority demands 8 years |
| On erasure | DEL-KEEP until retention ends |
| Audit | `trust.grievance.create`, `trust.grievance.answer`, `trust.demand.fulfil` |

### TRS-E14 ApprovalRequest

Added. One sensitive action that waits for a second person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `action` | text(80) | Permission of the action |
| `target_type`, `target_id`, `target_version` | text(40), uuid, int | A changed version voids the approval |
| `change` | json | Exact before and after, secrets masked |
| `reason` | text(1000) | 20 or more characters |
| `consulted_role`? | text(40) | |
| `requester_id`, `decider_id`? | ref(Account) | Must differ |
| `decision_reason`? | text(1000) | Required when rejected |
| `expires_at` | timestamptz | 24 hours (config) |
| `executed_at`?, `failure_code`? | timestamptz, text(40) | |
| `status` | enum(pending, approved, rejected, expired, executed, failed) | |

| Aspect | Value |
| --- | --- |
| Unique | One `pending` request for (`action`, `target_type`, `target_id`) |
| Relationships | Referred to by the records it allows |
| Indexes | (`status`, `expires_at`); (`requester_id`) |
| Life cycle | pending → approved → executed or failed; pending → rejected or expired |
| Privacy class | P2 |
| Retention | RT-AUD, 8 years |
| On erasure | DEL-KEEP |
| Audit | `trust.approval.request`, `trust.approval.decide` |

### TRS-E15 AccountMerge

Added. Joining two accounts of one person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kept_account_id`, `merged_account_id` | ref(Account) | Different |
| `ticket_id` | fk(SupportTicket) | |
| `kept_proven_at`?, `merged_proven_at`? | timestamptz | Within 10 minutes of each other |
| `choices` | json | Field conflicts and the person's choice |
| `domain_state` | json | Domain, moved count, done_at, error |
| `undo_until`? | timestamptz | 30 days after completion |
| `approval_id`? | fk(ApprovalRequest) | |
| `status` | enum(proof_pending, pending_approval, running, completed, undone, refused) | |

| Aspect | Value |
| --- | --- |
| Unique | One open merge for each account |
| Relationships | Ticket, approval |
| Indexes | (`merged_account_id`); (`status`) |
| Life cycle | proof_pending → pending_approval → running → completed → undone; proof_pending or pending_approval → refused |
| Privacy class | P3 |
| Retention | RT-AUD, 8 years |
| On erasure | DEL-KEEP, IDs only |
| Audit | `identity.account.merge`, `identity.account.merge_undo` |

## PLT: Platform services

```mermaid
erDiagram
  NOTIFICATION ||--o{ DELIVERY_ATTEMPT : "is sent by"
  DEVICE_REGISTRATION ||--o{ DELIVERY_ATTEMPT : "receives push"
  DEVICE_REGISTRATION ||--o{ OFFLINE_PACK : "stores"
  FILE_OBJECT ||--o{ MEDIA_RENDITION : "is converted to"
  AI_POLICY ||--o{ AI_REQUEST : "governs"
  METRIC_DEFINITION }o--o{ ANALYTICS_EVENT : "is computed from"
  API_CLIENT ||--o{ WEBHOOK_SUBSCRIPTION : "owns"
  WEBHOOK_SUBSCRIPTION ||--o{ WEBHOOK_DELIVERY : "makes"
  OUTBOX_EVENT ||--o{ WEBHOOK_DELIVERY : "causes"
  CONNECTED_ACCOUNT ||--o{ CALENDAR_EVENT : "mirrors"
  CALENDAR_EVENT ||--o| MEETING_ROOM : "meets in"
  FILE_OBJECT ||--o| OPERATION : "is a result of"
```

### TRS-E16 BanBlock

What is kept to refuse a permanently banned contact at registration, and nothing else.

| Attribute | Type | Rule |
| --- | --- | --- |
| `action_id` | fk(ModerationAction) | The `ban` |
| `contact_hash` | text(64) | Keyed hash of one proved email or phone |
| `expires_at` | timestamptz | 24 months after the ban (config; to be confirmed by counsel) |

| Aspect | Value |
| --- | --- |
| Unique | (`contact_hash`, `action_id`) |
| Relationships | Action; IDN asks for a match when a registration contact is proved |
| Indexes | `contact_hash`; `expires_at` |
| Life cycle | Created with the ban; removed at expiry or when the ban is reversed |
| Privacy class | P3 |
| Retention | Until `expires_at` |
| On erasure | DEL-KEEP until expiry; the ban notice says so |
| Audit | Creation and removal |

### TRS-E17 BreachRecord

One suspected or confirmed personal-data breach and its reporting duties.

| Attribute | Type | Rule |
| --- | --- | --- |
| `title` | text(120) | |
| `detected_at` | timestamptz | Starts the reporting clocks |
| `description` | text(5000) | |
| `data_categories` | text(60)[] | What data is affected |
| `people_affected`? | json | Count and how they are identified; restricted |
| `deadlines` | child list | `recipient` enum(cyber_authority, data_protection_board, affected_people, other), `due_at`?, `sent_at`?, `reference`? text(120). Periods are settings, to be confirmed by counsel |
| `status` | enum(open, reporting, closed) | |
| `owner_id` | ref(Account) | Staff |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Affected people and records by ID |
| Indexes | (`status`); deadlines (`due_at`) |
| Life cycle | open → reporting → closed |
| Privacy class | P3 |
| Retention | RT-AUD (to be confirmed by counsel) |
| On erasure | DEL-KEEP |
| Audit | `trust.breach.create`, `trust.breach.update` |

### PLT-E01 Notification

One item for one person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `recipient_id` | ref(Account) | |
| `context_id`? | uuid | Organization or professional context; empty is personal |
| `type` | text(60) | From the table of types |
| `category` | enum(security, transaction, hiring, learning, social, community, marketing, digest) | |
| `subject_type`, `subject_id` | text(40), uuid | |
| `params` | json | Registered values only |
| `source_event_id`? | uuid | |
| `collapse_key`?, `collapsed_count` | text(120), int | Default count 1 |
| `not_before`?, `expires_at`? | timestamptz | |
| `target` | text(200) | Platform address |
| `status` | enum(pending, available, read, archived, cancelled) | |
| `read_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | (`source_event_id`, `recipient_id`, `type`) |
| Relationships | Has delivery attempts |
| Indexes | (`recipient_id`, `status`, `created_at`); (`collapse_key`, `recipient_id`); (`not_before`) where `pending` |
| Life cycle | pending → available ⇄ read → archived; pending → cancelled |
| Privacy class | P2 |
| Retention | 12 months |
| On erasure | DEL-ERASE |
| Audit | None; proof of delivery for `security` and legal types |

### PLT-E02 DeliveryAttempt

| Attribute | Type | Rule |
| --- | --- | --- |
| `notification_id` | fk(Notification) | |
| `channel` | enum(email, push, sms) | |
| `device_id`? | fk(DeviceRegistration) | For push |
| `provider` | text(40) | |
| `attempt_no` | int | From 1 |
| `idempotency_key` | text(64) | Notification, channel and address hash |
| `provider_message_id`? | text(200) | |
| `suppressed_reason`? | enum(preference, quiet_hours_expired, limit, bad_address, consent, age) | |
| `status` | enum(queued, suppressed, sent, delivered, bounced, failed) | |

| Aspect | Value |
| --- | --- |
| Unique | (`idempotency_key`, `attempt_no`); (`provider`, `provider_message_id`) |
| Relationships | Notification |
| Indexes | (`status`, `created_at`); (`provider`, `channel`, `created_at`) |
| Life cycle | queued → sent → delivered or bounced; queued → suppressed or failed |
| Privacy class | P2, address as keyed hash |
| Retention | 90 days; security and legal notices 24 months |
| On erasure | DEL-ERASE |
| Audit | None |

### PLT-E03 NotificationPreference

One row for each person.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `matrix` | json | Category × channel: on or off. Locked categories are not stored |
| `type_overrides`? | json | Single types switched off |
| `quiet_from`, `quiet_to` | text(5) | Local time, default 21:00 and 08:00 |
| `digest` | enum(off, daily, weekly) | Default weekly |
| `digest_hour` | int | 0 to 23, default 8 |
| `sound` | bool | Default false |

| Aspect | Value |
| --- | --- |
| Unique | `account_id` |
| Relationships | Time zone and language come from the PLT-F12 preferences held in IDN-E01 |
| Indexes | Unique only |
| Life cycle | None |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | `platform.preference.change` for marketing opt-in and opt-out |

### PLT-E04 SearchDocument

| Attribute | Type | Rule |
| --- | --- | --- |
| `entity_type`, `entity_id`, `entity_version` | enum, uuid, int | Older versions are ignored |
| `audience_kind` | enum(public, members, connections, organization, unit, list) | |
| `audience_ids`? | uuid[] | |
| `blocked_account_ids`?, `blocked_org_ids`? | uuid[] | Never shown to these |
| `texts` | json | Title (200), summary (500) and body words by language |
| `facets` | json | By type |
| `skill_ids`? | ref(Skill)[] | |
| `country`? | country | |
| `published_at`?, `expires_at`? | timestamptz | Expiry is tested in the query |
| `promoted_until`? | timestamptz | Only for the labelled place |
| `index_version` | int | For rebuilds |
| `status` | enum(visible, hidden) | |

| Aspect | Value |
| --- | --- |
| Unique | (`entity_type`, `entity_id`, `index_version`) |
| Relationships | Copy; the source domain owns the truth |
| Indexes | Full text for each language; trigram on title; (`entity_type`, `status`, `expires_at`); `skill_ids`; `facets` |
| Life cycle | visible ⇄ hidden; removed with its source |
| Privacy class | As the source, at most P2 |
| Retention | As the source |
| On erasure | DEL-ERASE within 10 seconds of hiding, row removed in the same job |
| Audit | Rebuilds: `platform.search.reindex` |

### PLT-E05 SavedSearch

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `context_id`? | uuid | |
| `name` | text(80) | |
| `entity_type` | enum | Not `job`; jobs use JOB-E04 |
| `query`, `filters` | text(200), json | |
| `position` | int | |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `context_id`, `name`); at most 50 for each person |
| Relationships | None |
| Indexes | (`account_id`, `position`) |
| Life cycle | None |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### PLT-E06 Recommendation (`SystemRecommendation`)

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | Adult with consent |
| `surface` | enum(home, jobs, courses, people, mentors, events, communities, projects) | |
| `item_type`, `item_id` | text(40), uuid | |
| `position` | int | |
| `reason_codes`, `reason_params` | text(60)[], json | At least one code |
| `signals_used` | text(60)[] | From the approved list |
| `weights_version` | int | |
| `feedback`? | enum(not_interested, less_from_source, already_done) | |
| `status` | enum(offered, opened, acted, dismissed, expired) | |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `surface`, `item_type`, `item_id`) while `offered` |
| Relationships | Item by reference |
| Indexes | (`account_id`, `surface`, `status`, `position`) |
| Life cycle | offered → opened → acted or dismissed; offered → dismissed or expired |
| Privacy class | P2 |
| Retention | 90 days; dismissals stay as ID pairs with the account |
| On erasure | DEL-ERASE; also when consent ends |
| Audit | None |

### PLT-E07 FileObject

| Attribute | Type | Rule |
| --- | --- | --- |
| `owner_domain`, `owner_type`, `owner_id`? | text(20), text(40), uuid | Reference that decides access |
| `uploader_id` | ref(Account) | |
| `purpose` | enum(picture, resume, attachment, project_asset, course_video, learning_package, captions, import, verification_document, recording, export, evidence) | Chooses types, limits, class |
| `file_name` | text(255) | Cleaned |
| `media_type`, `detected_type`? | text(100) | They must agree |
| `size_bytes` | bigint | |
| `checksum` | text(64) | SHA-256 |
| `storage_key` | text(200) | Random; never shown |
| `alt_text`? | text(500) | Asked for images |
| `ai_origin` | enum(none, declared, detected, platform_made) | Default `none` |
| `scan_result`? | enum(clean, infected, type_mismatch, encrypted, unreadable) | |
| `delete_after`? | timestamptz | |
| `status` | enum(awaiting_upload, scanning, ready, rejected, quarantined, deleted, expired) | |

| Aspect | Value |
| --- | --- |
| Unique | `storage_key` |
| Relationships | Has renditions |
| Indexes | (`owner_domain`, `owner_type`, `owner_id`); (`uploader_id`, `status`); (`status`, `delete_after`) |
| Life cycle | awaiting_upload → scanning → ready ⇄ quarantined; scanning → rejected → deleted; ready or quarantined → deleted; awaiting_upload → expired |
| Privacy class | As the purpose; `verification_document` P4 |
| Retention | With the owner record; unreferenced 30 days; verification document 30 days after the decision or its appeal |
| On erasure | By the owner record; bytes removed within 24 hours |
| Audit | As CTL-69: upload request, refusal with reason, scan result, `platform.file.quarantine`, `platform.file.release`, reads of P3 and P4 files, removal |

### PLT-E08 MediaRendition

| Attribute | Type | Rule |
| --- | --- | --- |
| `file_id` | fk(FileObject) | |
| `kind` | enum(image_size, page_image, extracted_text, video_stream, audio_only, captions, transcript, poster) | |
| `variant` | text(40) | `480p`, `hi`, `w640` |
| `language`? | lang | For captions and transcript |
| `caption_origin`? | enum(uploaded, automatic, automatic_checked) | |
| `storage_key` | text(200) | |
| `size_bytes`?, `duration_ms`? | bigint, int | |
| `attempts` | int | At most 3 |
| `status` | enum(queued, processing, ready, failed) | |

| Aspect | Value |
| --- | --- |
| Unique | (`file_id`, `kind`, `variant`, `language`) |
| Relationships | Belongs to a file |
| Indexes | (`status`, `created_at`) |
| Life cycle | queued → processing → ready or failed; failed → queued |
| Privacy class | As the file |
| Retention | As the file |
| On erasure | With the file |
| Audit | None |

### PLT-E09 AiRequest

| Attribute | Type | Rule |
| --- | --- | --- |
| `use_case_key`, `policy_version` | text(60), int | fk(AiPolicy) |
| `account_id` | ref(Account) | |
| `source_refs` | json | Type and ID of the inputs |
| `language` | lang | |
| `model_ref`? | text(80) | |
| `prompt_version` | int | |
| `input_tokens`?, `output_tokens`?, `cost_micro`?, `cost_currency`? | int, int, bigint, char(3) | |
| `latency_ms`? | int | |
| `blocked_reason`? | enum(no_use_case, consent, age, region, organization, assessment_lock, limit, content) | |
| `input_content`?, `output_content`? | json | Encrypted; only as PLT-B28 allows; removed after 30 days |
| `choice`? | enum(accepted, edited, discarded) | |
| `flagged_reason`? | text(500) | |
| `status` | enum(accepted, blocked, running, succeeded, failed, cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Policy |
| Indexes | (`account_id`, `created_at`); (`use_case_key`, `created_at`); (`org_id`, `created_at`) |
| Life cycle | accepted → running → succeeded, failed or cancelled; or blocked at once |
| Privacy class | P2; content P3 |
| Retention | Record 13 months; content 30 days |
| On erasure | DEL-ERASE; cost totals stay without a person |
| Audit | `platform.ai_request.read` by staff |

### PLT-E10 AiPolicy

One version of one use case. Child list `ai_evaluation_run` (set version, language, pass mark, result, run_at).

| Attribute | Type | Rule |
| --- | --- | --- |
| `use_case_key`, `policy_version` | text(60), int | |
| `owner_id` | ref(Account) | |
| `purpose` | text(500) | |
| `allowed_fields` | json | Entity and attribute names |
| `max_data_class` | enum(P0, P1, P2, P3_selected) | |
| `prompt_template`, `prompt_version` | text(20000), int | |
| `model_class` | enum(fast, strong) | |
| `fallback_required` | bool | |
| `output_schema` | json | |
| `limits` | json | Requests and cost by person, organization, day, month |
| `regions`, `min_age` | country[], int | Minimum age default 18 |
| `label` | text(60) | |
| `status` | enum(draft, evaluating, approved, active, suspended, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | (`use_case_key`, `policy_version`); one `active` version for each key |
| Relationships | Requests; approval |
| Indexes | (`status`) |
| Life cycle | draft ⇄ evaluating → approved → active ⇄ suspended; active or suspended → retired |
| Privacy class | P1 |
| Retention | Kept |
| On erasure | Not personal |
| Audit | `platform.ai_policy.change`, `platform.ai_policy.suspend` |

An organization's switches for its members are part of ORG-E05 and are read through ORG.

### PLT-E11 AnalyticsEvent

| Attribute | Type | Rule |
| --- | --- | --- |
| `name`, `schema_version` | text(80), int | Registered |
| `person_key`? | text(64) | Pseudonym; only with consent |
| `session_key`? | text(64) | Changes every 24 hours |
| `context_kind` | enum(personal, professional, organization, visitor) | |
| `screen_id`? | text(10) | |
| `properties` | json | Registered, typed, at most 20 |
| `device_class`, `country`?, `language`? | enum(phone, tablet, desktop, app), country, lang | |
| `occurred_at`, `received_at` | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `id` from the client, so that a repeated batch counts once |
| Relationships | None in the core database |
| Indexes | By day and `name` |
| Life cycle | None |
| Privacy class | P2 with a person key, otherwise P1 |
| Retention | 13 months |
| On erasure | Key destroyed, link broken |
| Audit | Queries by staff |

### PLT-E12 MetricDefinition

| Attribute | Type | Rule |
| --- | --- | --- |
| `key`, `definition_version` | text(80), int | |
| `title`, `description` | text(120), text(1000) | In both languages |
| `owner_id` | ref(Account) | |
| `formula`, `sources`, `exclusions` | text(4000), text(80)[], text(1000) | |
| `unit` | enum(count, percent, days, money, ratio) | |
| `freshness_minutes` | int | |
| `min_group` | int | At least 10 when about people |
| `dimensions` | text(40)[] | Allowed breakdowns |
| `status` | enum(draft, approved, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | (`key`, `definition_version`); one `approved` for each key |
| Relationships | Events and entities by name |
| Indexes | (`status`) |
| Life cycle | draft → approved → retired |
| Privacy class | P1 |
| Retention | Kept |
| On erasure | Not personal |
| Audit | `platform.metric.change` |

### PLT-E13 ConnectedAccount

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`?, `org_id`? | ref | Exactly one |
| `provider` | text(40) | Repository, calendar, learning tool, HR system |
| `purpose` | enum(repository, calendar_busy, calendar_write, learning_tool, hr_handover, job_channel) | One row for each purpose |
| `external_subject` | text(200) | |
| `scopes` | text(80)[] | |
| `access_token`, `refresh_token`? | text(4000) | P4, encrypted |
| `last_ok_at`?, `last_error`? | timestamptz, text(80) | |
| `status` | enum(connected, needs_attention, revoked) | |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id` or `org_id`, `provider`, `purpose`, `external_subject`) |
| Relationships | Calendar events |
| Indexes | (`status`, `last_ok_at`) |
| Life cycle | connected ⇄ needs_attention → revoked; connected → revoked |
| Privacy class | P4 |
| Retention | Tokens removed at once on revocation |
| On erasure | DEL-ERASE, after revoking at the provider |
| Audit | `platform.connection.create`, `platform.connection.revoke` |

### PLT-E14 ApiClient

Child list `client_authorization` (account_id, scopes, purpose text version, granted_at, expires_at, revoked_at).

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id` | ref(Organization) | Owner |
| `name`, `purpose` | text(80), text(500) | |
| `contact_email`, `privacy_url` | text(254), text(2048) | |
| `client_id` | text(40) | Public |
| `secret_hashes` | json | At most 2, with end dates |
| `redirect_uris` | text(2048)[] | At most 10 |
| `scopes` | text(60)[] | |
| `rate_class` | text(20) | Default `RL-PART` |
| `reviewed_at`?, `review_note`? | timestamptz, text(1000) | |
| `status` | enum(sandbox, in_review, approved, suspended, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | `client_id`; (`org_id`, `name`) |
| Relationships | Webhook subscriptions, authorizations |
| Indexes | (`org_id`, `status`); authorizations (`account_id`, `revoked_at`) |
| Life cycle | sandbox ⇄ in_review → approved ⇄ suspended; approved or suspended → retired |
| Privacy class | P2; secrets P4 |
| Retention | 24 months after retirement |
| On erasure | A person's authorizations DEL-ERASE; client DEL-OWNER |
| Audit | `platform.api_client.change`, `platform.partner.approve`, `platform.authorization.grant`, `platform.authorization.revoke` |

### PLT-E15 WebhookSubscription

| Attribute | Type | Rule |
| --- | --- | --- |
| `client_id` | fk(ApiClient) | |
| `url` | text(2048) | `https`, public address |
| `event_types` | text(80)[] | Public types covered by the scopes |
| `secrets` | json | At most 2, encrypted |
| `failing_since`? | timestamptz | |
| `status` | enum(pending_verification, active, failing, disabled) | |

| Aspect | Value |
| --- | --- |
| Unique | (`client_id`, `url`) |
| Relationships | Deliveries |
| Indexes | (`status`, `failing_since`) |
| Life cycle | pending_verification → active ⇄ failing → disabled; active → disabled; disabled → pending_verification |
| Privacy class | P1; secrets P4 |
| Retention | With the client |
| On erasure | DEL-OWNER |
| Audit | `platform.webhook.change` |

### PLT-E16 WebhookDelivery

| Attribute | Type | Rule |
| --- | --- | --- |
| `subscription_id` | fk(WebhookSubscription) | |
| `event_id`, `event_type` | uuid, text(80) | |
| `payload` | json | IDs and state |
| `attempts`, `next_attempt_at`? | int, timestamptz | |
| `last_status_code`? | int | |
| `replay_of`? | fk(WebhookDelivery) | |
| `status` | enum(pending, delivered, failed) | |

| Aspect | Value |
| --- | --- |
| Unique | (`subscription_id`, `event_id`) where `replay_of` is empty |
| Relationships | Subscription |
| Indexes | (`status`, `next_attempt_at`); (`subscription_id`, `created_at`) |
| Life cycle | pending → delivered or failed |
| Privacy class | P2 |
| Retention | 30 days |
| On erasure | Expires |
| Audit | Replay by a person |

### PLT-E17 CalendarEvent

| Attribute | Type | Rule |
| --- | --- | --- |
| `owner_domain`, `subject_type`, `subject_id` | text(20), text(40), uuid | Interview, booking, class, event |
| `title`, `neutral_title` | text(200), text(80) | The second one is for outside calendars by default |
| `starts_at`, `ends_at`, `tz` | timestamptz, timestamptz, tz | End after start, at most 8 hours unless an event |
| `participants` | json | Account ID, role, answer(pending, accepted, declined, tentative) |
| `place_kind` | enum(room, external_link, phone, in_person) | |
| `place`? | text(2048) | Address, link or number. P3 for a private address |
| `uid`, `sequence` | text(120), int | Calendar file identity |
| `external_ids`? | json | By participant, for connected calendars |
| `status` | enum(tentative, confirmed, cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | `uid`; (`owner_domain`, `subject_id`) |
| Relationships | Optional room |
| Indexes | Exclusion of overlapping `confirmed` times for each participant (child table); (`starts_at`) |
| Life cycle | tentative → confirmed → cancelled; tentative → cancelled |
| Privacy class | P2 |
| Retention | As the owner record, at most 24 months after the event |
| On erasure | Participant DEL-ANON |
| Audit | By the owner domain |

### PLT-E18 AvailabilityRule

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `purpose` | enum(interview, mentoring, teaching, any) | |
| `tz` | tz | Hours are local |
| `weekly` | json | Weekday with start and end, no overlap |
| `exceptions`? | json | Date with other hours, or closed |
| `min_notice_minutes` | int | 0 to 20160, default 720 |
| `buffer_minutes` | int | 0 to 120, default 10 |
| `max_per_day`? | int | 1 to 20 |
| `window_days` | int | 1 to 90, default 30 |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `purpose`, `org_id`) |
| Relationships | None |
| Indexes | (`account_id`) |
| Life cycle | None |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

Busy times from a connected calendar are a short-lived copy: account, start and end only, kept until the end passes.

### PLT-E19 MeetingRoom

| Attribute | Type | Rule |
| --- | --- | --- |
| `calendar_event_id` | fk(CalendarEvent) | |
| `kind` | enum(small, class, webinar) | At most 8, 100, 1,000 people |
| `host_ids` | uuid[] | |
| `waiting_room` | bool | Default true for `small` |
| `recording_allowed` | bool | Default false |
| `recording_consents`? | json | Account, agreed_at, withdrawn_at |
| `recording_file_id`? | fk(FileObject) | |
| `attendance`? | json | Account, joined_at, left_at, minutes |
| `opened_at`?, `ended_at`? | timestamptz | |
| `end_reason`? | enum(host, empty, time, restricted) | |
| `status` | enum(scheduled, open, live, ended, cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | `calendar_event_id` |
| Relationships | Calendar event, recording file |
| Indexes | (`status`, `created_at`) |
| Life cycle | scheduled → open → live → ended; open → ended; scheduled → cancelled |
| Privacy class | P2; recording P3 |
| Retention | Room 24 months; recording 90 days unless the owner domain says less (config); chat 30 days |
| On erasure | Attendance DEL-ANON; recording removed when a recorded person asks and no duty prevents it |
| Audit | `platform.recording.start`, `platform.recording.stop`, `platform.recording.read` |

### PLT-E20 Translation

| Attribute | Type | Rule |
| --- | --- | --- |
| `key` | text(160) | |
| `language` | lang | |
| `source_text`, `text`? | text(5000) | |
| `description`, `max_length`? | text(500), int | |
| `placeholders` | text(40)[] | Must agree with the source |
| `translator_id`?, `reviewer_id`? | ref(Account) | Must differ |
| `origin` | enum(person, automatic) | Automatic text is never published without review |
| `status` | enum(missing, draft, reviewed, published, outdated) | |

| Aspect | Value |
| --- | --- |
| Unique | (`key`, `language`) |
| Relationships | None |
| Indexes | (`language`, `status`) |
| Life cycle | missing → draft → reviewed → published → outdated → draft |
| Privacy class | P0 |
| Retention | Kept |
| On erasure | Translator shown as a former member |
| Audit | `platform.translation.publish` for legal and security texts |

### PLT-E21 HelpArticle

Child list `guidance_state` (account_id, tour slug, step, state open, done or closed).

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(article, tour, tip) | |
| `slug` | text(80) | |
| `title`, `body` | text(120), richtext(20000) | By language |
| `steps`? | json | Tour: at most 5, with target and text |
| `screen_ids`? | text(10)[] | |
| `audience_roles`? | text(40)[] | |
| `owner_id`, `review_by` | ref(Account), date | At most 12 months ahead |
| `helpful_yes`, `helpful_no` | int | |
| `status` | enum(draft, in_review, published, archived) | |

| Aspect | Value |
| --- | --- |
| Unique | (`slug`, language) |
| Relationships | None |
| Indexes | Full text; `screen_ids` |
| Life cycle | draft ⇄ in_review → published → archived |
| Privacy class | P0; `guidance_state` P2 |
| Retention | Kept; state RT-ACC |
| On erasure | `guidance_state` DEL-ERASE |
| Audit | None |

### PLT-E22 OutboxEvent

| Attribute | Type | Rule |
| --- | --- | --- |
| `type`, `event_version` | text(80), int | Registered |
| `subject_type`, `subject_id`, `subject_version` | text(40), uuid, int | |
| `payload` | json | Envelope of the API specification |
| `data_class` | enum(P0, P1, P2, P3) | P4 is refused |
| `partition_no` | int | 0 to 15, from the subject ID |
| `attempts`, `relayed_at`? | int, timestamptz | |
| `status` | enum(pending, relayed, dead) | |

| Aspect | Value |
| --- | --- |
| Unique | `id` |
| Relationships | None |
| Indexes | (`partition_no`, `created_at`) where `pending`; (`type`, `created_at`) |
| Life cycle | pending → relayed; pending → dead → pending |
| Privacy class | As `data_class` |
| Retention | 7 days after relay; dead events 30 days |
| On erasure | Expires; a replay checks the erasure list |
| Audit | `platform.event.replay` |

### PLT-E23 OfflinePack

Added. Content prepared for one device.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `device_id` | ref(Account), fk(DeviceRegistration) | |
| `subject_type`, `subject_id` | enum(module, path_step), uuid | |
| `quality` | enum(text, audio, 240p, 480p, 720p) | |
| `source_version` | int | |
| `size_bytes`? | bigint | |
| `key_ref` | text(80) | Key bound to account and device |
| `last_contact_at`, `expires_at` | timestamptz | 30 days after last contact |
| `status` | enum(building, ready, failed, outdated, revoked, expired) | |

| Aspect | Value |
| --- | --- |
| Unique | (`device_id`, `subject_type`, `subject_id`) while not ended |
| Relationships | Device |
| Indexes | (`account_id`, `status`); (`expires_at`) |
| Life cycle | building → ready → outdated → building; ready → revoked or expired; building → failed |
| Privacy class | P2 |
| Retention | RT-EPH after the end |
| On erasure | DEL-ERASE; key destroyed |
| Audit | None |

### PLT-E24 DeviceRegistration

Added. A browser or app installation that can receive push or hold packs.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `session_id` | ref(Account), ref(Session) | |
| `platform` | enum(web, android, ios) | |
| `app_version`? | text(20) | |
| `push_address`? | text(2000) | P3, encrypted |
| `push_allowed` | bool | |
| `last_seen_at` | timestamptz | |
| `status` | enum(active, disabled) | Disabled on sign-out, refusal by the provider, or 90 days unseen |

| Aspect | Value |
| --- | --- |
| Unique | `push_address` keyed hash; `session_id` |
| Relationships | Packs, delivery attempts |
| Indexes | (`account_id`, `status`) |
| Life cycle | active → disabled |
| Privacy class | P3 |
| Retention | 30 days after disabling |
| On erasure | DEL-ERASE |
| Audit | None; the session is audited by IDN |

### PLT-E25 Operation

Added. State of work that takes longer than 2 seconds, for `GET /v1/operations/{id}`.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | text(60) | |
| `requested_by`, `context_id`? | ref(Account), uuid | |
| `progress` | int | 0 to 100 |
| `result_ref`? | json | Type and ID, or file ID |
| `error_code`? | text(60) | |
| `cancel_requested` | bool | |
| `status` | enum(queued, running, succeeded, failed, cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Result by reference |
| Indexes | (`requested_by`, `created_at`); (`status`, `updated_at`) |
| Life cycle | queued → running → succeeded or failed; queued or running → cancelled |
| Privacy class | P2 |
| Retention | RT-EPH, 30 days |
| On erasure | DEL-ERASE |
| Audit | By the domain |

### PLT-E26 HomeItem

Added. A read copy of one next step for one person and context.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id`, `context_id`? | ref(Account), uuid | |
| `block_key` | text(40) | From the information architecture |
| `class` | enum(P1, P2, P3, P4) | |
| `subject_type`, `subject_id` | text(40), uuid | |
| `title_key`, `params` | text(120), json | |
| `target` | text(200) | |
| `due_at`? | timestamptz | |
| `person_waiting` | bool | |
| `snoozed_until`? | timestamptz | Not after `due_at` |
| `state` | enum(open, dismissed, done) | |

| Aspect | Value |
| --- | --- |
| Unique | (`account_id`, `context_id`, `subject_type`, `subject_id`, `block_key`) |
| Relationships | Source by reference |
| Indexes | (`account_id`, `context_id`, `state`, `class`, `due_at`) |
| Life cycle | open → done or dismissed; dismissed → open when the source changes (P2 only) |
| Privacy class | P2 |
| Retention | 30 days after done or dismissed |
| On erasure | DEL-ERASE |
| Audit | None |
