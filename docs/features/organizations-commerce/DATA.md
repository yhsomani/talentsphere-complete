# Data: organizations and commerce

Entities of ORG and PAY. Shared attributes, type names, privacy, retention and deletion classes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour and life cycles are in the [feature specification](SPEC.md). Everything is target design.

`org_id` is present on every organization record and is listed below only where it means something particular. "Feature specification" under Life cycle means the state diagram there is the only list of allowed changes.

## ORG

```mermaid
erDiagram
  ORGANIZATION ||--|{ ORG_UNIT : contains
  ORG_UNIT ||--o{ ORG_UNIT : "is parent of"
  ORGANIZATION ||--o{ MEMBERSHIP : has
  ORG_UNIT ||--o{ MEMBERSHIP : places
  ORGANIZATION ||--o{ INVITATION : sends
  INVITATION ||--o| MEMBERSHIP : creates
  ORGANIZATION ||--o{ ORG_POLICY : sets
  ORGANIZATION ||--o{ ORG_VERIFICATION : asks
  ORGANIZATION ||--o{ ORG_PAGE : shows
  ORGANIZATION ||--o{ ACADEMIC_PROGRAM : offers
  ACADEMIC_PROGRAM ||--o{ BATCH : "runs as"
  BATCH ||--o{ STUDENT_RECORD : lists
  ORGANIZATION ||--o{ IMPORT_BATCH : loads
  ORGANIZATION ||--o{ TRAINING_ASSIGNMENT : assigns
  MEMBERSHIP ||--o| WORKFORCE_RECORD : describes
  ORGANIZATION ||--o{ INTERNAL_OPPORTUNITY : offers
  INTERNAL_OPPORTUNITY ||--o{ INTERNAL_INTEREST : receives
  ORGANIZATION ||--o{ SUCCESSION_PLAN : keeps
```

### ORG-E01 Organization

The tenant. Every other organization record points to it.

| Attribute | Type | Rule |
| --- | --- | --- |
| `name` | text(120) | At least 2 characters |
| `handle` | text(30) | 3 to 30 of a–z, 0–9 and hyphen. Reserved words refused. An old handle redirects for 12 months |
| `type` | enum(company, startup, agency, institution, training_provider, nonprofit, community_body, incubator) | Change starts a new verification |
| `legal_name`? | text(200) | Set from an approved verification |
| `country`, `region`? | country, text(10) | |
| `time_zone`, `language` | tz, lang | Defaults from the country |
| `website`? | text(2048) | `https` |
| `size_band`? | enum(1_9, 10_49, 50_249, 250_999, 1000_plus) | |
| `state` | enum(active, restricted, closing, closed) | Default `active` |
| `restriction_reason`? | text(60) | Code, required for `restricted` |
| `closing_on`? | date | Required for `closing` |
| `verification_state` | enum(unverified, pending, verified, lapsed, revoked) | Derived from ORG-E06 and stored for reading. `pending` only while there is no valid approval |
| `verified_until`? | date | |
| `logo_file_id`? | ref(FileObject) | |
| `domains` | child list | `domain` text(253), `method` enum(dns, mailbox), `state` enum(waiting, proven, lost), `proven_at`?, `last_checked_at`?, `fail_days` int |
| `close_requested_by`? | ref(Membership) | The owner who asked to close |
| `close_answer`? | enum(waiting, agreed, refused) | Set when another owner must answer |
| `access_requests` | child list | `account_id`, `note`? text(500), `state` enum(open, accepted, declined), `decided_by`?, `invitation_id`?, `created_at`; a declined request is kept 90 days (config) and blocks a new one from that account for as long |

| Aspect | Value |
| --- | --- |
| Unique | `handle`; one `proven` domain across all verified organizations |
| Relationships | Referenced as `ref(Organization)` by all domains |
| Indexes | `(country, normalized name)`; `(state, closing_on)`; `(verification_state, verified_until)` |
| Life cycle | Feature specification |
| Privacy class | P1; published facts P0 |
| Retention | While active; after closing, 24 months, then name and country only for references |
| On erasure | DEL-OWNER |
| Audit | Create, state, name, type, domain |

### ORG-E02 OrgUnit

A node of the organization's tree.

| Attribute | Type | Rule |
| --- | --- | --- |
| `parent_id`? | fk(OrgUnit) | Empty only for the root |
| `name` | text(80) | At least 2 characters |
| `kind` | enum(root, campus, department, team, client, other) | `client` stops inheritance |
| `code`? | text(30) | |
| `cost_centre`? | text(40) | |
| `path` | uuid[] | Root to self, recomputed on a move; at most 6 |
| `state` | enum(active, archived) | Default `active` |

| Aspect | Value |
| --- | --- |
| Unique | One root per organization; `(org_id, parent_id, name)` while active; `(org_id, code)` |
| Relationships | Parent of units; referenced as `unit_id` by all organization records |
| Indexes | `path` (contains) |
| Life cycle | active ↔ archived; the root is never archived |
| Privacy class | P1 |
| Retention | With the organization |
| On erasure | DEL-OWNER |
| Audit | Create, move, archive |

### ORG-E03 Membership

One person in one organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | Adult |
| `state` | enum(active, suspended, ended) | |
| `primary_unit_id` | fk(OrgUnit) | Default root |
| `position`? | text(120) | |
| `listed_on_page` | bool | Default false; only the member changes it |
| `role_summary` | text(40)[] | Read copy of role keys. Grants themselves are IDN-E08 |
| `source` | enum(creator, invitation, directory, offer) | |
| `ends_on`? | date | Access ends at the end of that day |
| `ended_at`?, `end_reason`? | timestamptz, enum(left, removed, expired, org_closed, account_closed) | Both required for `ended` |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, account_id)` while not `ended` |
| Relationships | Unit, invitation, workforce record |
| Indexes | `(account_id, state)`; `(org_id, state, primary_unit_id)`; `ends_on` |
| Life cycle | Feature specification. ORG-B02 is checked with the organization row locked |
| Privacy class | P2 |
| Retention | 24 months after the end |
| On erasure | DEL-ANON |
| Audit | Every change |

### ORG-E04 Invitation

A one-time offer of membership to one address.

| Attribute | Type | Rule |
| --- | --- | --- |
| `email` | text(320) | Normalized |
| `token_hash` | text(64) | P4. Replaced on resend |
| `unit_id` | fk(OrgUnit) | |
| `role_keys` | text(40)[] | 1 to 10 |
| `message`? | text(500) | |
| `membership_ends_on`? | date | |
| `state` | enum(pending, accepted, declined, revoked, expired) | |
| `opens_at`?, `expires_at` | timestamptz | `opens_at` is used after an accepted offer; expiry 14 days after opening, 7 days for an ownership transfer (config) |
| `resend_count` | int | 0 to 3 |
| `replaces_owner_id`? | fk(Membership) | Ownership transfer: this owner's role ends on acceptance |
| `offer_id`? | ref(Offer) | When made from REC-V04 |
| `accepted_by`? | ref(Account) | |

| Aspect | Value |
| --- | --- |
| Unique | `token_hash`; `(org_id, email)` while `pending` |
| Relationships | Creates one membership |
| Indexes | `(state, expires_at)` |
| Life cycle | Feature specification |
| Privacy class | P2 |
| Retention | 90 days after it is closed |
| On erasure | DEL-ERASE by address |
| Audit | Send, resend, revoke, accept |

### ORG-E05 OrgPolicy

One version of one policy value.

| Attribute | Type | Rule |
| --- | --- | --- |
| `unit_id`? | fk(OrgUnit) | Empty means the whole organization |
| `key` | text(60) | From the policy list in ORG-F04 |
| `value` | json | Checked against the key's type and platform minimum |
| `policy_version` | int | Rises per organization, unit and key |
| `effective_from`, `effective_to`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, unit_id, key, policy_version)`; no overlap in validity |
| Relationships | Unit |
| Indexes | `(org_id, key, effective_from)` |
| Life cycle | Versions are added, never edited |
| Privacy class | P1 |
| Retention | RT-AUD |
| On erasure | DEL-OWNER |
| Audit | Every version |

### ORG-E06 OrgVerification

One request to prove the organization, with its evidence and decision.

| Attribute | Type | Rule |
| --- | --- | --- |
| `cause` | enum(first, expiry, fact_changed, owners_changed, staff) | |
| `state` | enum(draft, submitted, in_review, info_requested, approved, rejected, withdrawn, lapsed, revoked, superseded) | |
| `legal_name`, `registration_type`, `registration_number` | text(200), text(40), text(60) | Claimed values |
| `officer_name`?, `callback_number`? | text(120), text(20) | P3 |
| `evidence_file_ids` | ref(FileObject)[] | 0 to 6. P4 |
| `checks` | child list | `kind` enum(register, document, domain, officer_letter, call_back, duplicate, risk), `class` enum(official, authority, other), `result` enum(passed, failed, not_possible), `source` text(200), `by`?, `at` |
| `question`?, `answer`? | text(1000) | Last exchange; earlier ones in the audit entry |
| `answer_due`? | date | 14 days after a question |
| `reviewer_id`?, `second_reviewer_id`? | ref(Account) | Different people |
| `quality_review`? | json | For a sampled decision: `reviewer_id` (not the first decider), `own_result`, `agrees`, `at` |
| `decision_reason`? | text(1000) | Required for rejected and revoked |
| `decided_at`?, `valid_until`? | timestamptz, date | 24 months (config) |

| Aspect | Value |
| --- | --- |
| Unique | One open request per organization; one `approved` per organization |
| Relationships | Organization |
| Indexes | `(state, created_at)`; `(registration_type, registration_number)` |
| Life cycle | Feature specification |
| Privacy class | P4 |
| Retention | Files: 30 days after the decision, or until an appeal against it is decided, then only check results. Record: 24 months after it ends |
| On erasure | DEL-KEEP for the check results, names removed |
| Audit | Submit, open, question, decision |

### ORG-E07 OrgPage

One version of the public page.

| Attribute | Type | Rule |
| --- | --- | --- |
| `page_version` | int | |
| `state` | enum(draft, published, superseded, unpublished) | |
| `summary` | text(2000) | 50 or more to publish |
| `sections` | json | Up to 12 blocks: text, benefits, places, media, programmes |
| `links` | child list | Up to 5: `label` text(60), `url` |
| `media` | child list | Up to 12: `file_id`, `alt_text` text(300) |
| `language` | lang | One row per language and version |
| `published_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, language, page_version)`; one `published` and one `draft` per language |
| Relationships | Organization |
| Indexes | `(org_id, state)` |
| Life cycle | draft → published → superseded; published → unpublished; the last 20 versions are kept |
| Privacy class | P0 when published |
| Retention | With the organization |
| On erasure | DEL-OWNER |
| Audit | Publish |

### ORG-E08 AcademicProgram

An institution's administrative programme.

| Attribute | Type | Rule |
| --- | --- | --- |
| `unit_id` | fk(OrgUnit) | |
| `name`, `code` | text(160), text(30) | |
| `award_level` | enum(school, certificate, diploma, bachelor, master, doctorate, other) | |
| `field`? | text(120) | |
| `duration_months` | int | 1 to 120 |
| `grade_scale` | enum(cgpa_10, gpa_4, percent, letter) | |
| `state` | enum(active, archived) | |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, code)` |
| Relationships | Has batches; referenced by LRN-E17 |
| Indexes | `(org_id, state)` |
| Life cycle | active ↔ archived; not archived while a batch is active |
| Privacy class | P0 |
| Retention | With the organization |
| On erasure | DEL-OWNER |
| Audit | Create, change |

### ORG-E09 Batch

One intake of a programme.

| Attribute | Type | Rule |
| --- | --- | --- |
| `program_id` | fk(AcademicProgram) | |
| `name`, `code` | text(80), text(30) | |
| `starts_on`, `ends_on` | date | End after start |
| `state` | enum(planned, active, completed, archived) | |
| `faculty` | child list | `membership_id` fk(Membership), `duty` enum(coordinator, teacher, mentor) |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, code)`; `(batch, membership_id)` |
| Relationships | Programme, student records |
| Indexes | `(org_id, state)`; faculty `membership_id` |
| Life cycle | planned → active → completed → archived |
| Privacy class | P1 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER |
| Audit | Faculty changes |

### ORG-E10 StudentRecord

What the institution records about one student. It is not the person's profile.

| Attribute | Type | Rule |
| --- | --- | --- |
| `batch_id` | fk(Batch) | |
| `account_id`? | ref(Account) | Only after the person accepted |
| `link_state` | enum(none, invited, linked, declined) | |
| `student_number` | text(40) | |
| `full_name`, `email`? | text(160), text(320) | Emptied, with number, birth date, grade and disputes, when `voided` |
| `birth_date`? | date | P3. Used for the age rule and matching |
| `state` | enum(active, on_leave, graduated, left, transferred, voided) | Default `active` |
| `state_reason`?, `ended_on`? | text(200), date | Date required for the last three |
| `grade`? | decimal(5,2) | P3. In the programme's scale |
| `open_backlogs`? | int | P3 |
| `disputes` | child list | `field`, `note` text(1000), `state` enum(open, corrected, kept), `opened_at`, `closed_at`?, `answer`? |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, student_number)`; `(org_id, account_id, batch_id)` |
| Relationships | Batch; read by CAM through ORG |
| Indexes | `(org_id, batch_id, state)`; `account_id`; `(org_id, email)` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | RT-EDU |
| On erasure | DEL-OWNER; the account link is removed at once; a `voided` record keeps only its ID, reason, actor and time |
| Audit | Every change with field names |

### ORG-E11 TrainingAssignment

Learning that an organization gives to people, with one child row per recipient.

| Attribute | Type | Rule |
| --- | --- | --- |
| `unit_id` | fk(OrgUnit) | |
| `target_type`, `target_id` | enum(course, path), ref | |
| `purpose` | text(300) | At least 10 characters |
| `mandatory` | bool | |
| `due_on`? | date | |
| `reports_result` | bool | Default false; pass or fail is reported only when true |
| `standing` | bool | New unit members are added |
| `seat_source` | enum(licence, purchase, free) | |
| `state` | enum(draft, active, closed, cancelled) | |
| `recipients` | child list | `account_id`, `state` enum(waiting_seat, assigned, started, completed, waived, ended), `cause`?, `entitlement_id`?, `enrolment_id`?, `reports_result` (copied at start), `completed_on`?, `passed`?, `waive_reason`? |

| Aspect | Value |
| --- | --- |
| Unique | `(assignment, account_id)` |
| Relationships | Unit; enrolment in LRN; seat in PAY |
| Indexes | `(org_id, state, due_on)`; recipients `(account_id, state)` |
| Life cycle | Recipient states in the feature specification. "Overdue" is computed, not stored |
| Privacy class | P2; `passed` P3. No other learning fact may be added (ORG-B18) |
| Retention | 24 months after closing |
| On erasure | DEL-ANON |
| Audit | Assign, waive, export |

### ORG-E12 WorkforceRecord

Work facts of one member and the skills they agreed to share.

| Attribute | Type | Rule |
| --- | --- | --- |
| `membership_id` | fk(Membership) | |
| `kind` | enum(employee, contractor, intern) | |
| `state` | enum(starting, active, ended) | |
| `position`, `unit_id` | text(120), fk(OrgUnit) | |
| `manager_membership_id`? | fk(Membership) | Not self, no loop |
| `starts_on`, `ends_on`? | date | |
| `sharing` | child list | `person_skill_id` ref(PersonSkill), `shared_since`. Only the person writes it. No row is kept for a refusal |
| `sharing_consent_id`? | ref(ConsentRecord) | Purpose `workforce_skills`. Never returned to the employer |
| `corrections` | child list | `field`, `note` text(1000), `state` enum(open, corrected, kept), `opened_at`, `closed_at`?, `answer`? |

| Aspect | Value |
| --- | --- |
| Unique | `membership_id` |
| Relationships | Membership, manager |
| Indexes | `(org_id, unit_id, state)`; `manager_membership_id`; sharing `person_skill_id` |
| Life cycle | starting → active → ended; starting → ended when the person does not start |
| Privacy class | P2; sharing P3 |
| Retention | Work facts 24 months after the end; sharing removed the same day |
| On erasure | DEL-ANON; sharing DEL-ERASE |
| Audit | Work facts; reading of skills in bulk |

### ORG-E13 InternalOpportunity

A role, project or rotation offered to employees.

| Attribute | Type | Rule |
| --- | --- | --- |
| `unit_id` | fk(OrgUnit) | |
| `kind` | enum(role, project, secondment, rotation) | |
| `title`, `description` | text(120), richtext(5000) | Title at least 5 |
| `skill_needs` | child list | `skill_id` ref(Skill), `importance` enum(needed, helpful); up to 15 |
| `time_share` | int | 5 to 100 percent |
| `starts_on`?, `ends_on`? | date | End required except for `role` |
| `audience`, `audience_unit_ids` | enum(all_members, units), uuid[] | |
| `reviewer_ids` | fk(Membership)[] | 1 to 5 |
| `posting_id`?, `public_from`? | ref(JobPosting), timestamptz | At most 30 days after opening |
| `state` | enum(draft, open, filled, closed) | |

| Aspect | Value |
| --- | --- |
| Unique | `posting_id` |
| Relationships | Interests; JOB posting by INT-46 |
| Indexes | `(org_id, state, unit_id)` |
| Life cycle | Feature specification |
| Privacy class | P1 |
| Retention | 24 months after closing |
| On erasure | DEL-OWNER |
| Audit | Publish, reviewer change |

### ORG-E14 ImportBatch

One bulk file and what was done with each row.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(students, workforce) | |
| `file_id` | ref(FileObject) | |
| `mapping` | json | File column to field |
| `default_batch_id`? | fk(Batch) | |
| `state` | enum(uploaded, checking, ready, committing, committed, failed, cancelled, expired, rolling_back, rolled_back, partly_rolled_back) | |
| `counts` | json | new, changed, unchanged, error, possible_duplicate, skipped |
| `rows` | child list | `row_no`, `class`, `target_id`?, `target_version`?, `new_values`, `old_values`, `errors` code[], `accepted` bool, `outcome`? enum(written, held_back, restored, not_restored) |
| `confirmed_by`?, `committed_at`?, `rollback_until`? | ref(Account), timestamptz | 72 hours (config) |

| Aspect | Value |
| --- | --- |
| Unique | One `committing` or `rolling_back` import per organization and kind |
| Relationships | Student and workforce records |
| Indexes | `(org_id, created_at)`; rows `(batch, class)` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | File and rows RT-EPH; counts 24 months |
| On erasure | DEL-ERASE of matching rows |
| Audit | Upload, confirm, roll back, download of errors |

### ORG-E15 InternalInterest

An employee's confidential interest in an internal opportunity. Added to the register because it has its own life cycle and stricter access than its parent.

| Attribute | Type | Rule |
| --- | --- | --- |
| `opportunity_id` | fk(InternalOpportunity) | |
| `account_id` | ref(Account) | |
| `note`? | text(1000) | |
| `included_skill_ids` | ref(PersonSkill)[] | Chosen by the person |
| `application_id`? | ref(Application) | For roles with a posting |
| `state` | enum(submitted, in_discussion, accepted, not_selected, withdrawn) | |
| `start_on`? | date | Agreed start date, set with `accepted`. The workforce record changes on that day; until then either side can withdraw, which returns a `filled` opportunity to `open` |
| `manager_release_at`? | timestamptz | Set only by the person |

| Aspect | Value |
| --- | --- |
| Unique | `(opportunity_id, account_id)` while open |
| Relationships | Opportunity |
| Indexes | `(opportunity_id, state)`; `account_id` |
| Life cycle | Feature specification |
| Privacy class | P3; readable by the person and the named reviewers only |
| Retention | 12 months after closing |
| On erasure | DEL-ERASE |
| Audit | Every read by a reviewer |

### ORG-E16 SuccessionPlan

A confidential plan for one key role. Added to the register for its separate access list.

| Attribute | Type | Rule |
| --- | --- | --- |
| `role_title`, `unit_id` | text(120), fk(OrgUnit) | |
| `holder_membership_id`? | fk(Membership) | |
| `editor_ids`, `viewer_ids` | fk(Membership)[] | At least one editor, at most 10 in total |
| `entries` | child list | `membership_id`, `readiness` enum(now, one_to_two_years, later), `reason` text(500) at least 10, `author_id`, `at` |
| `review_due` | date | 12 months after the last review |
| `state` | enum(active, archived) | |

| Aspect | Value |
| --- | --- |
| Unique | `(plan, membership_id)` |
| Relationships | Memberships |
| Indexes | `(org_id, state)`; `review_due` |
| Life cycle | active → archived |
| Privacy class | P3 |
| Retention | 24 months after archiving; an entry 30 days after the person leaves |
| On erasure | DEL-ERASE of the entry |
| Audit | Every read and change |

## PAY

```mermaid
erDiagram
  PRODUCT ||--o{ PRICE : "is sold at"
  ORDER ||--|{ ORDER_LINE : has
  PRICE ||--o{ ORDER_LINE : "is copied to"
  DISCOUNT ||--o{ ORDER_LINE : lowers
  COMMISSION_RULE ||--o{ ORDER_LINE : "is copied to"
  ORDER ||--o{ PAYMENT_ATTEMPT : "is paid by"
  ORDER_LINE ||--o{ ENTITLEMENT : grants
  SUBSCRIPTION ||--o{ ENTITLEMENT : grants
  SUBSCRIPTION ||--o{ ORDER : renews
  ORDER_LINE ||--o{ REFUND : "is returned by"
  PAYMENT_ATTEMPT ||--o{ PAYMENT_DISPUTE : "is contested in"
  SELLER_ACCOUNT ||--o{ ORDER_LINE : earns
  SELLER_ACCOUNT ||--o{ PAYOUT : receives
  ORDER ||--o{ INVOICE : documents
  BILLING_ACCOUNT ||--o{ INVOICE : owes
  TAX_PROFILE ||--o{ INVOICE : "is copied to"
  ORDER ||--o| HELD_FUND : fills
  ACCOUNTING_PERIOD ||--o{ LEDGER_ENTRY : contains
  RECONCILIATION_RUN ||--o{ LEDGER_ENTRY : checks
  PROVIDER_MESSAGE ||--o{ LEDGER_ENTRY : causes
```

Dated tax rules, refund rules, the chart of accounts and all limits are configuration entries (TRS-E09); PAY copies the version it used. A "party" below is `*_type` enum(account, org) with `*_id` ref(Account) or ref(Organization).

### PAY-E01 Product

Something that can be sold, and what it grants.

| Attribute | Type | Rule |
| --- | --- | --- |
| `key` | text(60) | Stable, never reused |
| `kind` | enum(plan, course, mentoring, event_ticket, promotion, assessment_credit, community_membership, milestone, licence, service_fee) | |
| `family`? | text(40) | Required for `plan`; one subscription per family and holder |
| `name`, `description` | text(120), text(1000) | One row per language |
| `audience` | enum(person, organization, both) | |
| `subject_type`?, `subject_id`? | text(30), uuid | For seller products: the course, offering or ticket type |
| `seller_account_id`? | fk(SellerAccount) | Empty for our own products |
| `grants` | child list | `key` text(80), `value_type` enum(flag, limit, credit), `value` int, `reset` enum(none, month, once). Keys marked `never_sold` are refused |
| `tax_category` | text(30) | |
| `refund_rule_key` | text(40) | |
| `state` | enum(draft, active, retired) | |

| Aspect | Value |
| --- | --- |
| Unique | `key`; `(subject_type, subject_id)` |
| Relationships | Prices, order lines |
| Indexes | `(kind, state)`; `seller_account_id` |
| Life cycle | draft → active → retired; a retired plan still serves its subscribers |
| Privacy class | P0 when active |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Every change |

### PAY-E02 Price

One dated, immutable price.

| Attribute | Type | Rule |
| --- | --- | --- |
| `product_id` | fk(Product) | |
| `price_version` | int | |
| `amount` | money | Zero or more, before tax |
| `country_group` | text(20) | |
| `period` | enum(once, month, year) | |
| `per` | enum(item, seat, band) | |
| `segment` | text(30) | Default `standard`. Never derived from a person's behaviour, need or device |
| `valid_from`, `valid_to`? | timestamptz | |
| `state` | enum(draft, in_approval, scheduled, active, retired) | |
| `drafted_by`, `approved_by`? | ref(Account) | Different people; approval not needed for seller products |
| `change_reason` | text(500) | |

| Aspect | Value |
| --- | --- |
| Unique | No overlap in validity for `(product_id, country_group, currency, period, segment)`, by an exclusion rule |
| Relationships | Product |
| Indexes | the same key with `valid_from` |
| Life cycle | Feature specification |
| Privacy class | P0 when active |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Draft, approve, withdraw |

### PAY-E03 Discount

A coupon or a grant.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(percent, amount, free, grant) | |
| `code_normalized`? | text(24) | Letters and digits; empty for list-based grants |
| `percent`?, `amount`? | int 1 to 100, money | One of them, by kind |
| `funder` | enum(platform, seller, sponsor) | |
| `funder_party` | party | |
| `product_ids` | fk(Product)[] | 1 to 100, or all products of one seller |
| `eligibility`? | json | Batch, list or aid award for grants |
| `starts_at`, `ends_at` | timestamptz | At most 12 months |
| `max_uses`, `max_per_person` | int | 1 to 100,000; default 1 |
| `uses_reserved`, `uses_done` | int | Their sum never exceeds `max_uses` |
| `budget`?, `budget_left`? | money | Grants |
| `state` | enum(draft, active, paused, ended) | |

| Aspect | Value |
| --- | --- |
| Unique | `code_normalized` while not `ended` |
| Relationships | Order lines |
| Indexes | `(funder_id, state)`; `(state, ends_at)` |
| Life cycle | draft → active ↔ paused → ended |
| Privacy class | P1; eligibility lists P2 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP; the person is removed from eligibility lists |
| Audit | Create, change, end |

### PAY-E04 Order

One purchase by one buyer.

| Attribute | Type | Rule |
| --- | --- | --- |
| `number` | text(20) | Shown to people |
| `buyer` | party | |
| `placed_by` | ref(Account) | Adult |
| `state` | enum(draft, awaiting_approval, awaiting_payment, on_account, paid, partly_refunded, refunded, cancelled, expired) | |
| `cause` | enum(purchase, renewal, change, add_seats) | |
| `subscription_id`? | fk(Subscription) | |
| `quote_id`? | fk(Invoice) | The accepted quote; unique, so one order per quote |
| `net_total`, `discount_total`, `tax_total`, `gross_total` | money | Equal to the sum of the lines |
| `billing_snapshot` | json | Name, address, tax number at sale. P2 |
| `po_number`? | text(40) | |
| `approver_id`? | ref(Account) | |
| `expires_at` | timestamptz | 30 minutes (config) or the subject's shorter hold; 7 days (config) while awaiting organization approval |
| `paid_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `number`; `quote_id` |
| Relationships | Lines, attempts, invoices |
| Indexes | `(buyer_id, created_at)`; `(state, expires_at)` |
| Life cycle | Feature specification |
| Privacy class | P2 |
| Retention | RT-FIN; unpaid orders 90 days |
| On erasure | DEL-KEEP |
| Audit | Approve, on account, cancel by staff |

### PAY-E05 OrderLine

One bought item with everything fixed at sale.

| Attribute | Type | Rule |
| --- | --- | --- |
| `order_id`, `product_id`, `price_id` | fk | |
| `subject_type`, `subject_id` | text(30), uuid | |
| `beneficiary_account_id`? | ref(Account) | When someone else pays |
| `quantity` | int | 1 to 500; seats up to 50,000 |
| `unit_price`, `coupon_amount`, `grant_amount`, `net` | money | |
| `coupon_id`?, `grant_id`? | fk(Discount) | At most one each |
| `tax_lines` | json | Component, rate, base, amount, rule version |
| `seller_account_id`? | fk(SellerAccount) | |
| `commission_rule_id`?, `commission_rate`?, `commission_amount`? | fk, decimal(5,4), money | Copied at sale |
| `withholding` | json | Kind, rate, base, amount, rule version |
| `seller_amount`?, `release_on`? | money, date | `release_on` is set when the hold period can be computed |
| `refund_rule` | json | Copy of the rule |
| `refunded_amount` | money | Never above the line's gross |
| `cost_centre_split`? | json | Adds up to 100% |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Order, product, price, discount, seller |
| Indexes | `order_id`; `(seller_account_id, release_on)`; `(subject_type, subject_id)` |
| Life cycle | Only `refunded_amount` and `release_on` change after sale |
| Privacy class | P2; seller amounts P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | By its order |

### PAY-E06 PaymentAttempt

One try to pay an order.

| Attribute | Type | Rule |
| --- | --- | --- |
| `order_id` | fk(Order) | |
| `attempt_no` | int | |
| `provider`, `provider_ref`? | text(30), text(100) | |
| `method` | enum(card, upi, net_banking, wallet, bank_transfer) | |
| `amount` | money | |
| `state` | enum(created, action_required, processing, succeeded, failed, unknown, abandoned) | |
| `failure_code`? | text(40) | Mapped to plain words |
| `state_at` | timestamptz | Partner time of the last applied fact |
| `next_check_at`? | timestamptz | After 1, 5, 15 and 60 minutes, then daily for 5 days |

| Aspect | Value |
| --- | --- |
| Unique | `(provider, provider_ref)`; `(order_id, attempt_no)`; one `processing` per order |
| Relationships | Order, disputes |
| Indexes | `next_check_at` |
| Life cycle | Feature specification. `succeeded` is final |
| Privacy class | P3. No card data |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | — (kept in messages) |

### PAY-E07 Subscription

A plan held by a person or organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| `holder` | party | |
| `family` | text(40) | |
| `product_id`, `price_id` | fk | |
| `quantity` | int | Seats |
| `state` | enum(trialing, active, past_due, ended) | |
| `period_start`, `period_end` | timestamptz | |
| `cancel_at_period_end` | bool | Default false |
| `next_change`? | json | Downgrade or fewer seats at the period end |
| `trial_ends_at`?, `trial_continue` | timestamptz, bool | Default false |
| `renewal` | enum(automatic, request, invoice) | |
| `payment_token`? | text(200) | P4. The partner's token, never a card number |
| `mandate` | json | `ref`, `state` enum(none, waiting, active, paused, revoked, expired), `max_amount` |
| `notice_sent_at`?, `retry_no` | timestamptz, int | Renewal notice accepted for delivery; 0 to 4 |
| `keep_choice`? | json | Items that the holder chose to keep after a downgrade |

| Aspect | Value |
| --- | --- |
| Unique | `(holder, family)` while not `ended` |
| Relationships | Entitlements, renewal orders |
| Indexes | `(state, period_end)` |
| Life cycle | Feature specification |
| Privacy class | P2; token P4 |
| Retention | RT-FIN; token removed when it ends |
| On erasure | Ended first, then DEL-KEEP |
| Audit | Start, change, cancel |

### PAY-E08 Entitlement

The right of one holder to one key. A seat is an entitlement given to an account.

| Attribute | Type | Rule |
| --- | --- | --- |
| `holder` | party | |
| `key` | text(80) | Example `jobs.active_posts` |
| `source_type`, `source_id` | enum(subscription, order_line, grant, free, staff), uuid | |
| `is_seat` | bool | |
| `limit`?, `used` | int | Empty limit means a flag |
| `resets_at`? | timestamptz | |
| `state` | enum(scheduled, active, grace, ended, revoked) | |
| `valid_from`, `valid_until`? | timestamptz | |
| `seat_moves` | int | Moves in the last 30 days, at most 2 |
| `uses` | child list | `reference_id`, `amount`, `at`, `returned_at`? |

| Aspect | Value |
| --- | --- |
| Unique | `(holder, key, source_type, source_id)`; `(entitlement, reference_id)` for uses |
| Relationships | Subscription, order line |
| Indexes | `(holder, key, state)`; `valid_until` |
| Life cycle | Feature specification |
| Privacy class | P2 |
| Retention | 24 months after the end |
| On erasure | DEL-ERASE |
| Audit | Staff grants, revocation |

### PAY-E09 SellerAccount

A person or organization that is paid through the platform.

| Attribute | Type | Rule |
| --- | --- | --- |
| `owner` | party | |
| `country`, `currency` | country, char(3) | |
| `state` | enum(in_progress, in_review, active, restricted, refused, closed) | |
| `provider_account_ref`? | text(100) | P4 |
| `identity_check_id`? | ref(IdentityCheck) | |
| `terms_version`, `terms_accepted_at` | text(20), timestamptz | |
| `missing_steps` | text(40)[] | From the partner |
| `bank_last4`?, `bank_changed_at`? | text(4), timestamptz | Payout waits 72 hours after a change |
| `payout_hold_reason`? | text(500) | P3 |
| `held_at`?, `review_on`?, `renewed_at`?, `release_ground`? | timestamptz, date, timestamptz, enum(legal_order, partner_block, open_dispute) | A finance hold: `review_on` at most 30 days ahead, one renewal; released after 60 days unless a ground is named |
| `document_consent` | bool | Agreement that we issue documents in the seller's name |
| `written_off`? | child list | `amount`, `reason`, evidence files, two people, date; stays visible |

| Aspect | Value |
| --- | --- |
| Unique | `owner`; `provider_account_ref` |
| Relationships | Products, payouts, tax profile |
| Indexes | `(state, updated_at)` |
| Life cycle | Feature specification |
| Privacy class | P4 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP, after the balance is paid out |
| Audit | Every change; staff reads |

### PAY-E10 CommissionRule

One dated rate for one kind of sale.

| Attribute | Type | Rule |
| --- | --- | --- |
| `sale_kind` | enum(course, mentoring, event_ticket, community_membership, milestone) | One rate for each |
| `country_group` | text(20) | |
| `rate` | decimal(5,4) | 0 to 0.5000 |
| `charged_to` | enum(seller, buyer) | `buyer` for `milestone`: the fee is added on top |
| `valid_from`, `valid_to`? | timestamptz | At least 30 days after notice to sellers |
| `state` | enum(draft, in_approval, scheduled, active, retired) | |
| `drafted_by`, `approved_by`? | ref(Account) | Different people |

| Aspect | Value |
| --- | --- |
| Unique | No overlap for `(sale_kind, country_group)` |
| Relationships | Copied to order lines |
| Indexes | `(sale_kind, valid_from)` |
| Life cycle | As price |
| Privacy class | P0 when active |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Draft, approve |

### PAY-E11 LedgerEntry

One balanced entry with its postings. Rows are only added.

| Attribute | Type | Rule |
| --- | --- | --- |
| `entry_no` | bigint | Without a gap per legal entity |
| `legal_entity` | text(20) | |
| `event_kind`, `event_id` | text(40), uuid | What caused it |
| `booked_on`, `period_id` | date, fk(AccountingPeriod) | The period must be open |
| `reverses_id`? | fk(LedgerEntry) | |
| `reason`? | text(500) | Required for manual entries, at least 10 characters |
| `prepared_by`?, `approved_by`? | ref(Account) | Manual entries; different people |
| `postings` | child list | `account` text(10), `side` enum(debit, credit), `amount` money above zero, `party`?, `order_line_id`? |

| Aspect | Value |
| --- | --- |
| Unique | `(legal_entity, entry_no)`; `(event_kind, event_id)`; `reverses_id` |
| Relationships | Period |
| Indexes | `(booked_on)`; postings `(account, booked_on)`; postings `(party_id, account)` |
| Life cycle | None. Update and delete are refused for every database role |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP; holds IDs only |
| Audit | Manual entries |

### PAY-E12 Payout

One transfer to one seller.

| Attribute | Type | Rule |
| --- | --- | --- |
| `seller_account_id` | fk(SellerAccount) | |
| `run_date` | date | |
| `amount` | money | Equal to the sum of its lines, above zero |
| `lines` | child list | `kind` enum(earning, reversal, offset, revenue_share), `order_line_id`?, `amount` signed |
| `state` | enum(scheduled, held, sent, settled, failed, returned, cancelled) | |
| `provider_ref`?, `failure_code`? | text(100), text(40) | |
| `held_by`?, `hold_reason`? | ref(Account), text(500) | |
| `held_at`?, `review_on`?, `renewed_at`?, `release_ground`? | timestamptz, date, timestamptz, enum(legal_order, partner_block, open_dispute) | A finance hold: `review_on` at most 30 days ahead, one renewal; released after 60 days unless a ground is named |
| `sent_at`?, `settled_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(seller_account_id, currency, run_date)`; an earning line in one payout that has not failed |
| Relationships | Seller |
| Indexes | `(state, run_date)` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Hold, release |

### PAY-E13 Refund

Money returned for one order line.

| Attribute | Type | Rule |
| --- | --- | --- |
| `order_line_id` | fk(OrderLine) | |
| `amount` | money | Up to what is left |
| `cause` | enum(request, cancelled_service, dispute, platform) | |
| `reason_code`, `explanation`? | text(30), text(1000) | P3 |
| `rule_result` | json | Rule, facts used, computed amount |
| `state` | enum(requested, awaiting_approval, approved, declined, processing, succeeded, failed) | |
| `requested_by`?, `prepared_by`?, `approved_by`? | ref(Account) | The last two differ above the limit |
| `decision_reason`? | text(500) | Shown to the buyer |
| `access_ends` | bool | Default true |
| `provider_ref`?, `succeeded_at`? | text(100), timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | One open refund per line |
| Relationships | Line, credit note |
| Indexes | `(state, created_at)` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP; explanation removed |
| Audit | Decision |

### PAY-E14 PaymentDispute

A chargeback or bank complaint.

| Attribute | Type | Rule |
| --- | --- | --- |
| `attempt_id` | fk(PaymentAttempt) | |
| `provider_ref`, `reason_code` | text(100), text(40) | |
| `amount`, `fee`? | money | |
| `answer_by` | timestamptz | |
| `state` | enum(opened, evidence_sent, accepted, won, lost) | |
| `evidence` | child list | `kind`, `file_id`?, `text`? text(2000) |
| `handled_by`? | ref(Account) | |

| Aspect | Value |
| --- | --- |
| Unique | `provider_ref` |
| Relationships | Attempt |
| Indexes | `(state, answer_by)` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Evidence, acceptance |

### PAY-E15 Invoice

A fiscal document: invoice, credit note, commission invoice or statement.

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(invoice, bill_of_supply, credit_note, commission_invoice, quote) | A quote has its own number series and no tax effect |
| `number`? | text(30) | Given on issue, no gap per `legal_entity`, `kind` and `fiscal_year` |
| `legal_entity`, `fiscal_year` | text(20), text(9) | |
| `supplier_snapshot`, `buyer_snapshot` | json | P2 |
| `order_id`?, `corrects_id`? | fk(Order), fk(Invoice) | The second is required for a credit note. A corrected document also names it in `replaces_id` |
| `replaces_id`? | fk(Invoice) | The original that a corrected document replaces |
| `certificates` | child list | `file_id`, `amount`, `uploaded_by`, `uploaded_at`; each belongs to this invoice |
| `lines`, `tax_summary` | json | Copied from order lines |
| `total`, `amount_due` | money | |
| `po_number`?, `due_on`? | text(40), date | |
| `valid_until`? | date | Quotes only; no acceptance after it |
| `state` | enum(draft, issued, part_paid, paid, overdue, credited, written_off) | |
| `write_off`? | json | Reason, evidence files, two people, date; the amount stays visible |
| `issued_at`? | timestamptz | |
| `authority_ref`?, `file_id`? | text(100), ref(FileObject) | |

| Aspect | Value |
| --- | --- |
| Unique | `(legal_entity, kind, fiscal_year, number)` |
| Relationships | Order, original document |
| Indexes | `(buyer, issued_at)`; `(state, due_on)` |
| Life cycle | Feature specification. After issue only state, amount due and authority reference change |
| Privacy class | P2 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Issue, credit, write off |

### PAY-E16 HeldFund

Our record of money held by the licensed partner for one milestone.

| Attribute | Type | Rule |
| --- | --- | --- |
| `contract_id`, `milestone_id` | ref(Contract), ref(Milestone) | |
| `order_id` | fk(Order) | The client's payment |
| `seller_account_id` | fk(SellerAccount) | |
| `amount`, `client_fee`, `tax` | money | The fee is on top of the milestone amount |
| `state` | enum(requested, secured, frozen, released, returned, split, cancelled) | |
| `provider_ref`? | text(100) | |
| `hold_ends_at`? | timestamptz | The partner's longest holding time |
| `instruction` | json | `kind`, `key`, `to_seller`, `to_client`, `sent_at`, `confirmed_at`? |
| `decision_ref`? | ref(WorkDispute) | Required to leave `frozen`, unless the work dispute is withdrawn or the bank result ends the freeze |
| `frozen_by`? | enum(work_dispute, bank_dispute)[] | The fund stays `frozen` while the list is not empty |

| Aspect | Value |
| --- | --- |
| Unique | `milestone_id` while not `cancelled` or `returned`; instruction `key` |
| Relationships | Order, seller |
| Indexes | `(state, hold_ends_at)`; `contract_id` |
| Life cycle | Feature specification |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | Blocks closing while money is held; then DEL-KEEP |
| Audit | Every instruction |

### PAY-E17 ReconciliationRun

One daily comparison of ledger, partner and bank.

| Attribute | Type | Rule |
| --- | --- | --- |
| `legal_entity`, `provider`, `day` | text(20), text(30), date | |
| `run_no` | int | A changed partner report leads to a new run |
| `state` | enum(running, matched, exceptions, resolved, failed) | |
| `totals` | json | Ledger, partner and bank by currency |
| `exceptions` | child list | `kind` enum(missing_in_ledger, missing_at_partner, amount_differs, late, duplicate, held_fund_differs), `amount`, `ref`, `owner_id`?, `state` enum(open, waiting, resolved), `resolution` enum(waited, matched, reversed, partner_fixed)?, `note`? text(1000), `entry_id`? |

| Aspect | Value |
| --- | --- |
| Unique | `(legal_entity, provider, day, run_no)` |
| Relationships | Ledger entries |
| Indexes | exceptions `(state, owner_id)` |
| Life cycle | running → matched, exceptions or failed; exceptions → resolved |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Resolution |

### PAY-E18 TaxProfile

Tax identity of a buyer or seller.

| Attribute | Type | Rule |
| --- | --- | --- |
| `party` | party | |
| `legal_name` | text(200) | |
| `address` | json | Lines, city, region, postal code, country |
| `tax_status` | enum(consumer, registered, unregistered, foreign) | |
| `tax_numbers` | child list | `kind` (for India `gstin`, `pan`), `value` P4, `checked_state` enum(format_ok, confirmed, failed) |
| `valid_from`, `valid_to`? | timestamptz | A change makes a new version |

| Aspect | Value |
| --- | --- |
| Unique | One current version per party |
| Relationships | Copied to orders and invoices |
| Indexes | `(party_id, valid_from)` |
| Life cycle | Versions |
| Privacy class | P4 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP when documents exist, otherwise DEL-ERASE |
| Audit | Change; staff reads |

### PAY-E19 BillingAccount

How an organization pays. Added to the register because credit terms and contacts belong to neither a plan nor an invoice.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id` | ref(Organization) | |
| `tax_profile_id` | fk(TaxProfile) | |
| `contacts` | child list | `name` text(120), `email`, `gets` enum(invoices, reminders, both); at least 1 |
| `needs_approval_above`? | money | Internal purchase approval |
| `credit_state` | enum(none, requested, approved, refused, suspended) | |
| `credit_limit`?, `terms_days`? | money, int 7 to 90 | Default 30 |
| `credit_decided_by`?, `credit_reason`? | ref(Account), text(500) | |
| `purchase_orders` | child list | `number` text(40), `limit`?, `ends_on`?, `used` |
| `cost_centres` | child list | `code` text(40), `name` text(80) |

| Aspect | Value |
| --- | --- |
| Unique | `org_id`; `(account, purchase order number)` |
| Relationships | Invoices, tax profile |
| Indexes | `credit_state` |
| Life cycle | Credit: none → requested → approved or refused; approved ↔ suspended |
| Privacy class | P2; limit P3 |
| Retention | RT-FIN |
| On erasure | DEL-OWNER; a contact person is replaced or removed |
| Audit | Details, credit |

### PAY-E20 AccountingPeriod

One month of one legal entity. Added to the register because a closed month controls every posting.

| Attribute | Type | Rule |
| --- | --- | --- |
| `legal_entity`, `month` | text(20), date | First day of the month |
| `state` | enum(open, closing, closed) | |
| `checks` | json | Result of each check in PAY-F10.R6 |
| `prepared_by`?, `closed_by`? | ref(Account) | Different people |
| `closed_at`?, `trial_balance` | timestamptz, json | |

| Aspect | Value |
| --- | --- |
| Unique | `(legal_entity, month)` |
| Relationships | Ledger entries |
| Indexes | `(legal_entity, state)` |
| Life cycle | Feature specification. A closed month is never reopened |
| Privacy class | P1 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Close |

### PAY-E21 ProviderMessage

One signed message from the payment partner, stored before it is processed. Added to the register as the basis for "applied once".

| Attribute | Type | Rule |
| --- | --- | --- |
| `provider`, `provider_event_id` | text(30), text(100) | |
| `kind` | enum(authorized, paid, failed, refunded, dispute_opened, dispute_closed, payout_paid, payout_failed, seller_updated, hold_changed, mandate_changed) | |
| `occurred_at`, `received_at` | timestamptz | Order of facts follows `occurred_at` |
| `body_encrypted` | text | P4 |
| `state` | enum(stored, applied, ignored, waiting, failed) | `waiting`: the fact it depends on has not arrived |
| `tries`, `error`? | int, text(200) | |

| Aspect | Value |
| --- | --- |
| Unique | `(provider, provider_event_id)` |
| Relationships | Attempt, refund, payout, dispute, held fund by partner reference |
| Indexes | `(state, received_at)` |
| Life cycle | stored → applied, ignored, waiting or failed; waiting → applied |
| Privacy class | P4 |
| Retention | Body 90 days; other fields RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Manual replay |

### PAY-E22 BankTransfer

A transfer received from a customer, and what was done with any part that matched no invoice.

| Attribute | Type | Rule |
| --- | --- | --- |
| `legal_entity`, `bank_ref` | text(20), text(80) | From the bank file or partner message |
| `amount`, `unmatched_amount` | money | `unmatched_amount` is never above `amount` |
| `received_on`, `due_on` | date | `due_on` 10 working days after receipt (config; pending finance confirmation) |
| `payer_name`, `payer_reference`? | text(200), text(140) | P2 |
| `billing_account_id`? | fk(BillingAccount) | Empty when the customer is unknown |
| `state` | enum(matched, unmatched, waiting_for_second, allocated, returned, held_credit) | |
| `allocations` | child list | `invoice_id`, `amount` |
| `decided_by`?, `approved_by`?, `reason`? | ref(Account), ref(Account), text(500) | Two different people |

| Aspect | Value |
| --- | --- |
| Unique | `(legal_entity, bank_ref)` |
| Relationships | Billing account, invoices, ledger entries |
| Indexes | `(state, due_on)`; `billing_account_id` |
| Life cycle | matched, or unmatched → waiting_for_second → allocated, returned or held_credit; a refused approval returns to unmatched |
| Privacy class | P3 |
| Retention | RT-FIN |
| On erasure | DEL-KEEP |
| Audit | Every decision and approval |
