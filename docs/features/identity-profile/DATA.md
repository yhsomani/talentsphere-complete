# Data: identity and profile

Entities of IDN and PRO. Shared attributes, type names, privacy, retention and deletion classes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour is in the [feature specification](SPEC.md). Everything is target design.

## IDN

```mermaid
erDiagram
  ACCOUNT ||--o{ LOGIN_IDENTITY : "signs in with"
  ACCOUNT ||--o{ AUTH_FACTOR : "proves with"
  ACCOUNT ||--o{ SESSION : opens
  ACCOUNT ||--o{ RECOVERY_REQUEST : "is recovered by"
  ACCOUNT ||--o{ CAPABILITY : has
  ACCOUNT ||--o{ ROLE_GRANT : receives
  ROLE ||--o{ ROLE_GRANT : "is given by"
  ACCOUNT ||--o{ DELEGATION : gives
  ACCOUNT ||--o{ CONSENT_RECORD : decides
  ACCOUNT ||--o{ DATA_REQUEST : makes
  ACCOUNT ||--o{ GUARDIAN_LINK : "is guarded by"
  ACCOUNT ||--o{ SECURITY_EVENT : causes
  SSO_CONNECTION ||--o{ LOGIN_IDENTITY : issues
  SSO_CONNECTION ||--o{ SESSION : opens
```

### IDN-E01 Account

The person as known to the platform. Every other domain refers to it by `account_id`.

| Attribute | Type | Rule |
| --- | --- | --- |
| `state` | enum(pending, awaiting_guardian, active, locked, restricted, deletion_scheduled, erasing, erased) | Default `pending` |
| `state_reason`? | enum(sanction, guardian_withdrawn, age_review, country_closed, reported_theft) | Required for `locked` and `restricted` |
| `state_before`? | text(20) | State to return to when a deletion is cancelled |
| `account_name` | text(120) | Used in security messages only. P2 |
| `birth_date` | date | P3. Never leaves IDN; others get `age_band` |
| `birth_date_corrected_at`? | timestamptz | Set by the one free correction |
| `age_band` | enum(minor, adult) | Computed from `birth_date` and `time_zone`; recomputed daily and on change |
| `adult_review_due` | bool | True from the 18th birthday until the review is done |
| `country`, `region`? | country, text(10) | Region is the ISO 3166-2 code, asked only where a switch needs it |
| `language`, `time_zone` | lang, tz | From registration, editable |
| `terms_version`, `terms_accepted_at` | text(20), timestamptz. Every acceptance is also kept as a consent record with purpose `terms`, so the history survives a change; TRS-E11 holds every document kind that security §12 lists. | Version from TRS-E11 |
| `terms_declined_version`? | text(20) | Version the person or guardian declined; cleared on acceptance. A material version newer than `terms_version` limits writes (IDN-F07.R9) |
| `two_step_required_at`? | timestamptz | When the duty in IDN-B10 began |
| `hold_until`? | timestamptz | End of the post-recovery hold |
| `paused_at`? | timestamptz | Set by pause (IDN-F08.R12). The state stays `active`; the profile is hidden and new messages, invitations and optional notices stop |
| `last_seen_at`? | timestamptz | Rounded to the day |

| Aspect | Value |
| --- | --- |
| Unique | `id` |
| Relationships | Referenced as `ref(Account)` by all domains |
| Indexes | `(state, updated_at)`; `(age_band, birth_date)` for the birthday job |
| Life cycle | As in the feature specification. `erased` keeps only `id`, `state` and the time |
| Privacy class | P3 |
| Retention | RT-ACC; `pending` 7 days; `awaiting_guardian` 14 days |
| On erasure | DEL-ANON (empty shell row, so that references stay valid) |
| Audit | Every state change, birth date and country change |

### IDN-E02 LoginIdentity

A contact or outside identity that finds the account.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `kind` | enum(email, phone, provider, organization) | |
| `value`? | text(320) | Normalized email or E.164 phone. Encrypted; `value_hash` is a keyed hash for lookup |
| `provider`? | text(30) | Key of a configured provider, for `provider` |
| `issuer_subject`? | text(255) | Outside subject, for `provider` and `organization` |
| `sso_connection_id`? | fk(SsoConnection) | Required for `organization` |
| `state` | enum(unproved, proved, unreachable, blocked, removed) | `blocked`: a work email after removal by the organization |
| `is_primary` | bool | One primary contact per account |
| `proved_at`?, `reversible_until`? | timestamptz | The second is set for 14 days on a replaced contact |

| Aspect | Value |
| --- | --- |
| Unique | `value_hash` while `proved` or `unreachable`; `(provider, issuer_subject)`; `(sso_connection_id, issuer_subject)` |
| Relationships | Account; SsoConnection |
| Indexes | `value_hash`; `account_id` |
| Life cycle | `unproved` → `proved` → `unreachable` or `blocked` → `removed`; `unreachable` → `proved` |
| Privacy class | P2 |
| Retention | RT-ACC; `unproved` 24 hours; `removed` 14 days for reversal |
| On erasure | DEL-ERASE |
| Audit | Add, prove, remove, block |

### IDN-E03 AuthFactor

A way to prove that the person is the owner.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `kind` | enum(password, passkey, totp, sms, recovery_code) | One-time sign-in codes are short-lived and live in the cache, hashed, not here |
| `secret` | text(4000) | Password hash, code hash, encrypted authenticator secret, or passkey public key. P4 |
| `credential_ref`? | text(1023) | Passkey credential ID |
| `label`? | text(60) | Name given by the person, for example "Work laptop" |
| `state` | enum(pending, active, used, revoked) | `used` for recovery codes only |
| `last_used_at`? | timestamptz | |
| `set_id`? | uuid | Groups the 10 recovery codes of one set |

| Aspect | Value |
| --- | --- |
| Unique | `credential_ref`; one active `password` per account; one active recovery-code set per account |
| Relationships | Account |
| Indexes | `account_id, kind, state` |
| Life cycle | `pending` (15 minutes) → `active` → `used` or `revoked` |
| Privacy class | P4 |
| Retention | RT-ACC; `pending` 15 minutes; `revoked` rows lose `secret` at once and go after 30 days |
| On erasure | DEL-ERASE |
| Audit | Add, revoke, new recovery codes; never the secret |

### IDN-E04 Session

One signed-in browser or app.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `token_hash` | text(64) | Only the hash is stored |
| `kind` | enum(browser, app, staff) | |
| `method` | enum(passkey, password, code, provider, organization, recovery) | |
| `strength` | enum(single, two_step) | |
| `proved_at` | timestamptz | Last sign-in or step-up; decides IDN-B08 and IDN-B09 |
| `sso_connection_id`? | fk(SsoConnection) | Limits the session to that organization's context |
| `last_context`? | text(80) | Reopened at next sign-in |
| `device_label`, `city`? | text(120), text(80) | Derived; no exact location |
| `ip_prefix` | text(45) | Shortened network address |
| `last_seen_at`, `expires_at` | timestamptz | |
| `ended_at`?, `end_reason`? | timestamptz, enum(sign_out, ended_by_owner, expired, security, organization, staff) | |

| Aspect | Value |
| --- | --- |
| Unique | `token_hash` |
| Relationships | Account; SsoConnection |
| Indexes | `account_id, ended_at`; `expires_at`; `sso_connection_id` |
| Life cycle | Active while `ended_at` is empty and `expires_at` is ahead; an ended session never reopens |
| Privacy class | P3 |
| Retention | RT-LOG, 180 days after the end |
| On erasure | DEL-ERASE |
| Audit | End by staff |

### IDN-E05 RecoveryRequest

One attempt to regain access.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | An attempt for an unknown contact creates no row |
| `state` | enum(started, waiting, ready, completed, cancelled, expired) | |
| `proofs` | json | List of `{kind, proved_at}`; kinds: email, phone, recovery_code, passkey, totp, identity_check |
| `ready_at`? | timestamptz | End of the wait |
| `review_state`? | enum(asked, accepted, refused) | Only for a repeated identity check without another proof |
| `review_by`? | ref(Account)[] | Two different staff members |
| `cancel_token_hash` | text(64) | |
| `ip_prefix`, `device_label` | text(45), text(120) | Shown to the owner in notices |

| Aspect | Value |
| --- | --- |
| Unique | One request in `started`, `waiting` or `ready` per account |
| Relationships | Account |
| Indexes | `(state, ready_at)`; `account_id, created_at` |
| Life cycle | As in the feature specification |
| Privacy class | P3 |
| Retention | RT-LOG, 12 months |
| On erasure | DEL-ERASE |
| Audit | Start, proof, completion, cancel, review with reason |

### IDN-E06 Capability

What a person does in their own name.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `key` | enum(learner, candidate, instructor, mentor, freelancer, creator, founder, guardian) | |
| `state` | enum(requested, active, suspended, ended) | |
| `state_reason`? | text(80) | Reason code shown to the person |
| `terms_version`? | text(20) | Where the capability has its own terms |
| `activated_at`?, `review_by`? | timestamptz | `review_by`: automatic suspension ends or is decided by then |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, key)` |
| Relationships | Account |
| Indexes | `(key, state)` |
| Life cycle | `requested` → `active` ↔ `suspended`; `active` or `suspended` → `ended` → `requested` |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | Every change with reason |

### IDN-E07 Role

A named bundle of permissions.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id`? | ref(Organization) | Empty for system and staff roles |
| `kind` | enum(system, custom, staff) | |
| `key` | text(40) | System key such as `recruiter`, or a slug made from the name |
| `name`, `description`? | text(60), text(300) | |
| `permissions` | text(100)[] | Child table; at most 200; each must be in the permission catalogue |
| `copied_from`? | fk(Role) | |
| `state` | enum(active, retired) | A retired role cannot be granted |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, key)`; `(org_id, lower(name))` for active roles |
| Relationships | RoleGrant |
| Indexes | `(org_id, state)` |
| Life cycle | `active` → `retired`, only when no grant is `active` or `scheduled` |
| Privacy class | P1 |
| Retention | Life of the organization; system roles without limit |
| On erasure | DEL-OWNER |
| Audit | Before and after lists of permissions |

### IDN-E08 RoleGrant

Gives one role to one person in one scope.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `role_id` | fk(Role) | |
| `org_id`? | ref(Organization) | Empty for staff grants |
| `membership_id`? | ref(Membership) | Required for organization grants |
| `scope` | text(120) | One scope in the form of access control section 6, for example `org` or `unit:{id}` |
| `limits`? | json | `max_pay_band`, `max_amount`, `region` |
| `source` | enum(person, group_map, system) | |
| `starts_at`, `ends_at`? | timestamptz | |
| `state` | enum(scheduled, active, expired, revoked) | |
| `approved_by`? | ref(Account) | Second person for staff grants |
| `grant_version` | int | Rises for each change of the person's grants in the context |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, role_id, org_id, scope)` while `scheduled` or `active` |
| Relationships | Account; Role |
| Indexes | `(org_id, state)`; `(account_id, org_id, state)`; `(state, ends_at)` |
| Life cycle | As in the feature specification. The last active `org_owner` grant cannot end |
| Privacy class | P2 |
| Retention | 24 months after the end |
| On erasure | DEL-ANON |
| Audit | `identity.grant.change` |

### IDN-E09 Delegation

Lends part of one member's permissions to another for a time.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id` | ref(Organization) | |
| `from_account_id`, `to_account_id` | fk(Account) | Different people, both active members |
| `permissions` | text(100)[] | Subset of the giver's delegable permissions |
| `scope` | text(120) | Not wider than the giver's |
| `reason`? | text(300) | Seen by both and by administrators |
| `starts_on`, `ends_on` | date | In the organization's time zone; 1 to 90 days; the last day is included |
| `state` | enum(proposed, active, declined, expired, revoked) | An accepted delegation takes effect on `starts_on` |
| `answered_at`?, `revoked_by`? | timestamptz, ref(Account) | |

| Aspect | Value |
| --- | --- |
| Unique | No two `proposed` or `active` rows for the same pair, permission and overlapping dates |
| Relationships | Account twice |
| Indexes | `(org_id, state)`; `(to_account_id, state)`; `(state, ends_on)` |
| Life cycle | As in the feature specification |
| Privacy class | P2 |
| Retention | 24 months after the end |
| On erasure | DEL-ANON |
| Audit | Every change; actions done under it carry `delegation_id` in TRS-E08 |

### IDN-E10 ConsentRecord

One decision about one purpose. Rows are only added.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | The person whose data it is. A visitor has no record, so nothing that needs consent is processed for a visitor until counsel decides (CF-19) |
| `purpose` | enum(recruiter_discovery, career_guidance, recommendations, analytics, ai_assistance, verification, talent_pool, workforce_skills, recording, external_ai_training, equality_monitoring, research, partner_sharing, pay_insight, alumni_link, terms, marketing_email, marketing_sms, model_training) | |
| `scope_org_id`? | ref(Organization) | Required for `talent_pool` and `workforce_skills` |
| `scope_ref`? | text(80) | Claim or session, for `verification` and `recording` |
| `state` | enum(granted, refused, withdrawn, expired) | |
| `decided_by` | fk(Account) | The person or the guardian |
| `notice_version`, `notice_language` | int, lang | Text shown, in TRS-E11 |
| `asked_at_place` | text(60) | Screen ID |
| `is_current` | bool | True for the newest row of person, purpose and scope |

| Aspect | Value |
| --- | --- |
| Unique | One `is_current` row per `(account_id, purpose, scope_org_id, scope_ref)` |
| Relationships | Account |
| Indexes | `(account_id, purpose) where is_current`; `(purpose, notice_version) where is_current` |
| Life cycle | No change after writing, except `is_current` |
| Privacy class | P2 |
| Retention | 24 months after the account ends, without contact details |
| On erasure | DEL-KEEP: proof of consent, under a pseudonym |
| Audit | `identity.consent.change` |

### IDN-E11 DataRequest

A request about one's own data, with one line per domain.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `requested_by`? | fk(Account) | Set when a guardian asked for the teen (IDN-F09.R14). The guardian's copy of an export holds only the allow-listed sections of IDN-F09.R14 |
| `kind` | enum(export, correction, deletion, merge, objection, nomination) | |
| `state` | enum(received, action_needed, scheduled, in_progress, ready, completed, cancelled, rejected) | |
| `areas`? | text(20)[] | Domain codes for an export; empty means all |
| `subject_type`?, `subject_id`? | text(40), uuid | Disputed record, for `correction` |
| `details`? | text(2000) | P3 |
| `other_account_id`? | fk(Account) | Account to close, for `merge`; both proofs are in `proofs` |
| `proofs`? | json | `{account_id, method, proved_at}` list, for `merge` |
| `nominee_name`?, `nominee_contact`? | text(120), text(320) | P3, encrypted |
| `nominee_may`? | enum(close, export, both) | What this nominee may ask for; required with a nomination |
| `confirmed_by`? | fk(Account)[] | Guardians who confirmed a deletion a guardian asked for |
| `objected_at`?, `objection_outcome`? | timestamptz, enum(upheld, dismissed) | The teen's objection and the staff decision |
| `erase_after`? | timestamptz | End of the grace period. For a guardian's request it is set, and the account hidden, only after every active guardian confirmed and no objection is open; until then the state is `action_needed` |
| `duty_ends_on`? | date | Named by `staff_privacy` for a referred deletion, with the reason in `answer`; shown to the person |
| `file_id`? | ref(FileObject) | Export file |
| `due_at` | timestamptz | Promise shown to the person |
| `answer`? | text(2000) | Reason of a refusal or result of a correction; for a blocked deletion, the reason for what stays |
| `domain_lines` | json | Child table: `domain`, `state` enum(waiting, blocked, done, failed), `blockers`, `erased`, `anonymized`, `kept`, `finished_at` |

| Aspect | Value |
| --- | --- |
| Unique | One open request per `(account_id, kind)` for export, deletion and merge |
| Relationships | Account |
| Indexes | `(state, due_at)`; `(state, erase_after)`; `account_id` |
| Life cycle | As in the feature specification |
| Privacy class | P3 |
| Retention | 24 months after closing, without contact details; export file 7 days |
| On erasure | DEL-KEEP: proof that the request was carried out |
| Audit | `identity.account.delete_request`, `identity.account.erase`, `identity.account.export`, `identity.account.merge` |

### IDN-E12 GuardianLink

Connects a minor with an adult who consented.

| Attribute | Type | Rule |
| --- | --- | --- |
| `minor_account_id` | fk(Account) | |
| `guardian_account_id`? | fk(Account) | Set when the guardian signs in |
| `invited_contact`? | text(320) | Encrypted; removed when the link becomes active or ends |
| `started_by` | enum(minor, guardian) | |
| `relationship`? | enum(mother, father, legal_guardian, other_relative) | Stated by the guardian |
| `state` | enum(invited, verifying, active, renewal_due, withdrawn, declined, expired, ended) | |
| `adult_check_ref`? | ref(IdentityCheck) | Outcome only |
| `adult_check_method`?, `adult_checked_at`? | text(40), timestamptz | |
| `consented_at`?, `valid_until`? | timestamptz | 12 months |
| `settings` | json | `messages_enabled`, `communities_enabled`, `events_enabled`, `study_hours`; the stricter of two guardians applies |
| `end_reason`? | enum(came_of_age, replaced, guardian_left, safety, minor_erased) | |

| Aspect | Value |
| --- | --- |
| Unique | `(minor_account_id, guardian_account_id)` while not ended; at most 2 `active` or `renewal_due` per minor |
| Relationships | Account twice |
| Indexes | `guardian_account_id, state`; `(state, valid_until)` |
| Life cycle | As in the feature specification |
| Privacy class | P3 |
| Retention | 24 months after the end |
| On erasure | DEL-KEEP: proof of guardian consent |
| Audit | Every change; staff review with reason |

### IDN-E13 SsoConnection

Enterprise sign-in and user sync of one organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id` | ref(Organization) | |
| `protocol` | enum(saml, oidc) | |
| `name` | text(60) | |
| `issuer`, `sign_in_url` | text(2048) | `https` only |
| `client_id`?, `client_secret`? | text(255), text(500) | OpenID Connect. The secret is P4 |
| `certificates` | json | Up to 2, with end dates |
| `email_domains` | text(253)[] | Each proved by the organization (ORG-E06) |
| `state` | enum(draft, testing, active, disabled) | |
| `enforcement` | enum(optional, required) | Default `optional` |
| `enforced_from`? | date | |
| `group_map` | json | Child table: `group`, `role_id`, `scope` |
| `scim_enabled` | bool | Default false |
| `scim_token_hash`?, `scim_token_ends_at`? | text(64), timestamptz | 12 months; two valid tokens during a change |
| `last_sync_at`? | timestamptz | |
| `sync_log` | json | Child table: `external_id`, `action`, `result`, `error_code`, `at`; 180 days |

| Aspect | Value |
| --- | --- |
| Unique | `(org_id, issuer)`; an email domain is in one active connection |
| Relationships | LoginIdentity; Session |
| Indexes | `org_id`; `email_domains`; `scim_token_hash` |
| Life cycle | `draft` → `testing` → `active` → `disabled` → `testing` |
| Privacy class | P4 |
| Retention | 12 months after `disabled`, secrets removed at once |
| On erasure | DEL-OWNER |
| Audit | `identity.sso.change`, `identity.scim.apply` |

### IDN-E14 SecurityEvent

A fact that matters for the safety of an account.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `kind` | enum(sign_in, sign_in_failed, new_device, factor_changed, contact_changed, recovery, sessions_ended, export_requested, deletion_requested, identity_linked, sso_refused) | |
| `risk` | enum(none, notice, high) | |
| `session_id`? | fk(Session) | |
| `device_label`?, `city`?, `ip_prefix`? | text | |
| `answer` | enum(none, confirmed, disputed) | Answer of the owner |
| `notified_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Account; Session |
| Indexes | `(account_id, created_at)`; `(kind, risk, created_at)` |
| Life cycle | `answer` can change once from `none` |
| Privacy class | P3 |
| Retention | RT-LOG; the owner sees 180 days |
| On erasure | DEL-KEEP until RT-LOG ends, under a pseudonym |
| Audit | Reading by staff is logged |

### IDN-E15 RememberedDevice

A browser or app on which the second step is skipped for 30 days.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | Never for staff or organization sign-in |
| `token_hash` | text(64) | Only the hash is stored |
| `device_label`, `city`? | text(120), text(80) | Derived; no exact location |
| `remembered_at`, `expires_at` | timestamptz | 30 days |
| `revoked_at`? | timestamptz | Set by the owner, and for all devices on password change, lock, recovery and factor removal |

| Aspect | Value |
| --- | --- |
| Unique | `token_hash` |
| Relationships | Account |
| Indexes | `account_id, revoked_at`; `expires_at` |
| Life cycle | Active until revoked or expired; never reopens |
| Privacy class | P3 |
| Retention | 180 days after the end |
| On erasure | DEL-ERASE |
| Audit | Revocation as a security event |

### IDN-E16 PasswordResetToken

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | fk(Account) | |
| `token_digest` | text(64) | One-way digest; the usable token is never stored |
| `purpose` | enum(password_reset) | |
| `created_at`, `expires_at` | timestamptz | 30 minutes (config, at most 60) |
| `consumed_at`?, `revoked_at`? | timestamptz | Consumed in the same transaction as the password change |

| Aspect | Value |
| --- | --- |
| Unique | `token_digest` |
| Relationships | Account |
| Indexes | `account_id`; `expires_at` |
| Life cycle | Open → consumed, revoked or expired |
| Privacy class | P3 |
| Retention | 24 hours after the end (config) |
| On erasure | DEL-ERASE |
| Audit | Request and reset, never the token |

## PRO

```mermaid
erDiagram
  PROFILE ||--o{ EDUCATION_ENTRY : lists
  PROFILE ||--o{ EXPERIENCE_ENTRY : lists
  PROFILE ||--o{ PROFILE_ITEM : lists
  PROFILE ||--o{ VISIBILITY_RULE : "is limited by"
  PROFILE ||--o| WORK_PREFERENCE : states
  PROFILE ||--o{ RESUME : "is source of"
  RESUME ||--o{ RESUME_VERSION : has
  PROFILE ||--o{ PROFILE_RECOMMENDATION : shows
  PROFILE ||--o{ PROFILE_VIEW : receives
  PROFILE ||--o{ IMPORT_JOB : "is filled by"
```

Three attributes repeat in the entries E02, E03 and E04 and are defined once here:

| Attribute | Type | Rule |
| --- | --- | --- |
| `source` | enum(typed, import, suggestion) | With `source_ref`? text(80), for example an offer or placement |
| `entry_state` | enum(suggested, current, removed) | `removed` rows go after 30 days |
| `claim_status` | enum(not_verified, requested, verified, changed, not_confirmed) | Read copy from CRD-V03 with `claim_version`, `verified_by`? and `verified_at`? |

### PRO-E01 Profile

The person's professional identity.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `display_name`? | text(120) | Empty until onboarding |
| `name_other_script`? | text(120) | Name in another script |
| `pronouns`? | text(40) | |
| `headline`?, `summary`? | text(160), richtext(2600) | |
| `city`?, `country`? | text(80), country | Never an exact address |
| `photo_file_id`? | ref(FileObject) | |
| `main_language` | lang | |
| `languages_published` | lang[] | At most 5 with the main one |
| `page_state` | enum(private, published, restricted) | Default `private` |
| `handle`? | text(30) | |
| `handle_history` | json | Child table: old handle, end of redirect |
| `search_engine_listing` | bool | Default false |
| `view_mode` | enum(named, type, private) | How the person appears to others; default `type` |
| `intents`? | enum(find_work, learn, prove_skills, hire, teach, explore)[] | At most 2 |
| `onboarding` | json | Step → enum(open, done, skipped); `dismissed` bool |
| `translations` | json | Child table: `subject_type`, `subject_id`, `field`, `language`, `text`, `origin` enum(person, machine), `state` enum(draft, published, out_of_date) |

| Aspect | Value |
| --- | --- |
| Unique | `account_id`; `handle` including old handles that still redirect |
| Relationships | Parent of all PRO entities |
| Indexes | `handle`; `page_state` |
| Life cycle | `private` ↔ `published`; either → `restricted` → `private`, or back to `published` after an appeal |
| Privacy class | P2; public parts P0 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE; the handle stays blocked for 12 months as a hash |
| Audit | Publish, unpublish, handle change |

### PRO-E02 EducationEntry

A stated course of study.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `organization_name` | text(160) | As the person writes it |
| `organization_id`? | ref(Organization) | |
| `qualification`, `field`? | text(160) | |
| `start_year`?, `start_month`?, `end_year`?, `end_month`? | int | Month needs a year; end not before start; end up to 10 years ahead |
| `is_current` | bool | Then the end is the expected one |
| `result`? | text(40) | Grade as printed; P3 unless shown |
| `description`? | richtext(4000) | |
| `position` | int | |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, source_ref)` when set |
| Relationships | Profile; at most 100 current per profile |
| Indexes | `(profile_id, entry_state, position)`; `organization_id` |
| Life cycle | `suggested` → `current` → `removed` |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### PRO-E03 ExperienceEntry

A stated job, internship, own venture or break.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `kind` | enum(employment, internship, freelance, venture, career_break) | |
| `organization_name`?, `organization_id`? | text(160), ref(Organization) | Name required except for `freelance` and `career_break` |
| `title`? | text(120) | Required except for `career_break` |
| `employment_type`? | enum(full_time, part_time, contract, apprenticeship, internship) | |
| `work_mode`? | enum(on_site, hybrid, remote) | |
| `city`? | text(80) | |
| `start_year`, `start_month`?, `end_year`?, `end_month`? | int | Rules as in E02; a start in the future only for `source` suggestion |
| `is_current` | bool | |
| `break_reason`? | enum(care, health, study, travel, looking_for_work, other) | P3; shown to nobody unless the person opens it |
| `description`? | richtext(4000) | |
| `skill_ids`? | ref(Skill)[] | At most 15 |
| `position` | int | |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, source_ref)` when set |
| Relationships | Profile; at most 100 current per profile |
| Indexes | `(profile_id, entry_state, position)`; `(organization_id, is_current)` for hidden employers |
| Life cycle | `suggested` → `current` → `removed` |
| Privacy class | P2; `break_reason` P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### PRO-E04 ProfileItem

Every other listed fact.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `kind` | enum(language, publication, achievement, volunteering, licence, link) | |
| `title` | text(160) | |
| `organization_name`?, `organization_id`? | text(160), ref(Organization) | |
| `level`? | enum(basic, conversational, professional, native) | `language` only, required there |
| `date_from`?, `date_to`? | date | Month precision |
| `identifier`? | text(80) | Licence number (P3) or publication identifier |
| `url`? | text(2048) | |
| `description`? | richtext(2000) | |
| `position` | int | |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, language title)` for kind `language` |
| Relationships | Profile; at most 100 current per kind |
| Indexes | `(profile_id, kind, position)` |
| Life cycle | `suggested` → `current` → `removed` |
| Privacy class | P2; `identifier` of a licence P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### PRO-E05 Resume

A named line of résumé versions for one purpose.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `name` | text(80) | Seen by the person only |
| `origin` | enum(profile, copy, empty, uploaded) | |
| `template` | text(40) | |
| `language`, `paper` | lang, enum(a4, letter) | |
| `file_id`? | ref(FileObject) | For `uploaded` |
| `target_role_id`? | ref(RoleProfile) | |
| `state` | enum(active, archived) | |

| Aspect | Value |
| --- | --- |
| Unique | `(account_id, lower(name))` while active |
| Relationships | ResumeVersion; at most 3 active on the free plan and 20 with Plus (PRO-B20) |
| Indexes | `(account_id, state, updated_at)` |
| Life cycle | `active` ↔ `archived`; removed when no version is used by an application |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### PRO-E06 ResumeVersion

One state of a résumé.

| Attribute | Type | Rule |
| --- | --- | --- |
| `resume_id` | fk(Resume) | |
| `number` | int | From 1 |
| `state` | enum(draft, final) | One draft per résumé |
| `content` | json | Sections, chosen entries with entry version, résumé-only wording marked `resume_only`, contact shown; at most 200 KB |
| `verified_marks` | json | Facts verified at `finalized_at`, with source |
| `finalized_at`? | timestamptz | |
| `files` | json | Made files: `format` enum(pdf, docx, txt), `file_id` |
| `use_count` | int | Applications that took it, reported by JOB |
| `ai_used` | bool | True when an accepted text came from AI |

| Aspect | Value |
| --- | --- |
| Unique | `(resume_id, number)`; one `draft` per résumé |
| Relationships | Resume; copied by JOB-E06 ApplicationSnapshot |
| Indexes | `(resume_id, state)` |
| Life cycle | `draft` → `final`; `final` never changes |
| Privacy class | P2 |
| Retention | RT-ACC; at most 50, then the oldest unused one is offered for removal |
| On erasure | DEL-ERASE here; the copy in JOB follows RT-HIRE |
| Audit | None |

### PRO-E07 VisibilityRule

The audience of one section or one entry.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `section` | enum(basics, photo, contact, summary, experience, education, languages, publications, achievements, volunteering, licences, links, skills, credentials, projects, recommendations) | |
| `entry_id`? | uuid | Set for an exception of one entry |
| `audience` | enum(public, signed_in, connections, employers_applied, connections_and_employers, institution, only_me) | Default `only_me`; `institution` for a supervised minor only. Sharing with a named person is not a value here: it is `PRO-E12` |
| `confirmed_at`? | timestamptz | Empty until the person has chosen |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, section, entry_id)` |
| Relationships | Profile. SKL, CRD and PRJ ask this rule for their sections |
| Indexes | `profile_id` |
| Life cycle | None. An entry rule wider than its section counts as the section's |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | Old and new audience |

### PRO-E08 WorkPreference

What work the person wants and who may know it.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `role_ids` | ref(RoleProfile)[] | At most 5 |
| `employment_types`, `work_modes` | enum[] | Values as in E03 |
| `places` | json | At most 10: city, country, `can_relocate` |
| `pay_min`? | money | With `pay_period` enum(year, month, day, hour) |
| `show_pay` | bool | Default false |
| `notice_days`?, `available_from`? | int, date | 0 to 365 |
| `work_permission` | json | Country → enum(allowed, needs_sponsorship); P3 |
| `open_state` | enum(off, on, expired) | Default `off` |
| `open_audience`? | enum(recruiters) | Required when `on` |
| `open_until`? | date | 90 days from start or renewal |
| `hidden_orgs` | json | Child table: `org_id`, `origin` enum(current_employer, person), `answer` enum(pending, hidden, allowed); `pending` counts as hidden |

| Aspect | Value |
| --- | --- |
| Unique | `account_id` |
| Relationships | Read by JOB, REC and PLT through PRO |
| Indexes | `(open_state, open_until)`; `hidden_orgs.org_id` |
| Life cycle | `off` → `on` → `expired` → `on`; `on` → `off` |
| Privacy class | P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | Open state, audience and hidden organizations |

### PRO-E09 Recommendation

A written opinion of a named person. Schema name `ProfileRecommendation`.

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_account_id`, `writer_account_id` | ref(Account) | Different adults |
| `relationship` | enum(managed_them, was_managed_by_them, same_team, client, teacher, student, mentor, mentee) | Seen from the writer |
| `organization_name`? | text(160) | |
| `period_from`, `period_to`? | date | Month precision |
| `text`? | text(3000) | From 50 characters when submitted |
| `use` | enum(shown, reference) | |
| `state` | enum(requested, draft, submitted, published, hidden, declined, withdrawn, removed, cancelled) | |
| `request_note`? | text(500) | |
| `correction_asked` | bool | Once |
| `is_mutual` | bool | Set by the 90-day rule |
| `shares` | json | Child table for references: `application_id`, `shared_at`, `revoked_at`?, `opened_at`[] |

| Aspect | Value |
| --- | --- |
| Unique | `(writer_account_id, subject_account_id, relationship)` unless declined, withdrawn, removed or cancelled |
| Relationships | Account twice |
| Indexes | `(subject_account_id, state)`; `(writer_account_id, state)` |
| Life cycle | As in the feature specification |
| Privacy class | P2 |
| Retention | RT-ACC of both; `declined` and `withdrawn` 90 days |
| On erasure | DEL-ERASE, for the writer and for the subject |
| Audit | Opening of a reference |

### PRO-E10 ProfileView

One visitor on one day.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `view_date` | date | |
| `viewer_account_id`? | ref(Account) | Only for `named` |
| `viewer_kind` | enum(recruiter, peer, institution, member, visitor) | |
| `viewer_org_id`? | ref(Organization) | Only for organizations with 10 or more members |
| `org_size_group`? | enum(under_10, 10_to_99, 100_to_999, 1000_plus) | |
| `shown_as` | enum(named, type, private) | Setting at the time |
| `opened_sections` | text(20)[] | |
| `source` | enum(search, link, connection, application, other) | |
| `dedupe_key` | text(64) | Daily keyed hash; the key is thrown away after the day |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, view_date, dedupe_key)` |
| Relationships | Profile |
| Indexes | `(profile_id, view_date)`; `viewer_account_id` |
| Life cycle | `named` can become anonymous, never the other way |
| Privacy class | P3 |
| Retention | 90 days; daily totals 24 months |
| On erasure | DEL-ERASE for the owner; visitor fields emptied for the visitor |
| Audit | None |

### PRO-E11 ImportJob

Reads a file into proposed entries.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(Account) | |
| `file_id`? | ref(FileObject) | Empty after removal |
| `method` | enum(rules, text_recognition, ai) | |
| `state` | enum(uploaded, reading, ready_for_review, applied, discarded, failed, expired) | |
| `failure`? | enum(unsafe, unreadable, password, too_large, no_text) | |
| `items` | json | Child table: `kind`, `fields`, `source_text`, `certainty` enum(clear, check), `match_entry_id`?, `decision` enum(open, accept, skip, keep_mine, use_new, keep_both) |
| `skipped_kinds` | text(30)[] | For example `birth_date` |
| `finished_at`?, `delete_after` | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | One job per account in `uploaded` or `reading` |
| Relationships | Creates PRO-E02, PRO-E03 and PRO-E04 rows |
| Indexes | `(state, delete_after)`; `account_id` |
| Life cycle | As in the feature specification |
| Privacy class | P3 |
| Retention | RT-EPH: file and `items` 24 hours after the end, else 30 days; the counts stay 90 days |
| On erasure | DEL-ERASE |
| Audit | None |

### PRO-E12 NamedShare

One section or entry shown to one named person, beside the level of PRO-E07.

| Attribute | Type | Rule |
| --- | --- | --- |
| `profile_id` | fk(Profile) | |
| `viewer_account_id` | ref(Account) | Not blocked in either direction; for a minor, already allowed to contact them |
| `section`, `entry_id`? | as PRO-E07, uuid | |
| `created_at`, `revoked_at`? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(profile_id, viewer_account_id, section, entry_id)` while not revoked |
| Relationships | Profile |
| Indexes | `(profile_id, revoked_at)`; `viewer_account_id` |
| Life cycle | Active → revoked |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE, for the owner and for the viewer |
| Audit | Create, revoke |
