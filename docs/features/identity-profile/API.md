# API: identity and profile

Operations and events of IDN and PRO. Style, headers, access codes, errors, rate classes, idempotency (**IK**) and event rules are in the [API specification](../../02-architecture/API_SPECIFICATION.md); permission names are in [access control](../../02-architecture/ACCESS_CONTROL.md). Everything is target design.

Conventions of this part: "version" in the last column means that `If-Match` is needed. Operations under `/v1/auth` are used without a session and always need a CSRF token or app attestation from browsers and apps. The exception is the enterprise callback IDN-P77, which the identity provider sends and which is checked by its signature. Lists use the shared cursor paging. Codes such as `code_wrong`, `password_leaked` and `limit_reached` are field codes inside a `validation_failed` answer; a 410 has the code `not_found` and the end date.

## IDN operations

### Registration, sign-in and recovery

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-P01 | `GET /v1/public/registration-options` | Countries, regions to ask for, providers and current terms | PUB | `?country=` country | 200 `countries[]`, `regions[]`, `providers[]`, `terms_version`. Never shows an accepted age | — | RL-READ; cache 5 min |
| IDN-P02 | `POST /v1/auth/registrations` | Check age and country, then start | PUB | Step `age`: `birth_date` date, `country`, `region`?. Step `contact`: `age_token` text, `account_name` 1–120, `contact` {`kind` email or phone, `value`} or `provider_token`, `language`, `time_zone`, `terms_version`, `terms_accepted` true, `signup_intent`?, `return_to`? path | 200 `age_token` (10 min) · 202 `registration_id`, `resend_after` | 403 `account_restricted` with `reason` `not_available` for age or country; 409 `version_conflict` when the terms changed | RL-AUTH; IK |
| IDN-P03 | `POST /v1/auth/registrations/{registrationId}/verify` | Prove the contact and finish | PUB | `code` 6 digits; `credential`: passkey attestation, or `password` 12–128, or none after a provider | 201 account summary and session; `state` `active` or `awaiting_guardian` | 422 `code_wrong` with `tries_left`; 409 `state_conflict` code used up; 422 `password_leaked`; 403 `account_restricted` with `reason` `banned_contact` and `appeal_url` when the proved contact matches a ban block record (TRS-E16); no account is made | RL-AUTH; IK; `identity.account.create` |
| IDN-P04 | `POST /v1/auth/codes` | Send or resend a code | PUB | `purpose` enum(registration, sign_in, recovery), `ref` uuid or `contact` | 202 `resend_after`, always alike | 429 after 5 an hour | RL-AUTH |
| IDN-P05 | `POST /v1/auth/sessions` | Sign in | PUB | `method` enum(passkey, password, code); `contact`? text(320); proof for the method; `remember_device` bool | 201 session and `me`; or 202 `challenge_id`, `methods[]` when a second step is needed | 401 `not_authenticated`, one text for all causes | RL-AUTH; security event |
| IDN-P06 | `POST /v1/auth/passkey-challenges` | Challenge for sign-in, registration or step-up | PUB | `use` enum(sign_in, register, step_up) | 201 `challenge`, `expires_at` 5 min | — | RL-AUTH |
| IDN-P07 | `POST /v1/auth/providers/{provider}/start` | Start sign-in with an outside provider | PUB | `return_to`? path, `use` enum(sign_in, register, link) | 200 `redirect_url` | 404 provider not configured | RL-AUTH |
| IDN-P08 | `POST /v1/auth/providers/{provider}/complete` | Finish the provider step | PUB | `state` text, `code` text(2048) | 201 session; or 200 `outcome` `not_linked` with `provider_token`, the same whether or not an account has this email (IDN-B07) | 502 `provider_error` | RL-AUTH; security event |
| IDN-P09 | `POST /v1/auth/challenges/{challengeId}/answer` | Second factor at sign-in | PUB | `method` enum(passkey, totp, sms, recovery_code), proof | 201 session | 401 with `tries_left` | RL-AUTH |
| IDN-P10 | `POST /v1/auth/step-up` | Fresh proof in a session | USR | as IDN-P09, with the action being stepped up; `sms` is refused for an action of sensitivity 4 | 200 `proved_at`, `valid_until`; new session ID | 409 `state_conflict` no second factor: `enrol_url`; also when `sms` is offered or is the only factor for a sensitivity-4 action | RL-AUTH |
| IDN-P14 | `DELETE /v1/auth/session` | Sign out here | USR | — | 204 | — | RL-WRITE |
| IDN-P27 | `POST /v1/auth/recoveries` | Start recovery | PUB | `contact` | 202 `recovery_id` always; unknown contacts get an ID that never succeeds | — | RL-AUTH; security event |
| IDN-P28 | `POST /v1/auth/recoveries/{recoveryId}/prove` | Add a proof | PUB | `kind` enum(email, phone, recovery_code, passkey, totp, identity_check), proof | 200 `state`, `proofs[]`, `ready_at`? | 422 `code_wrong`; 409 closed | RL-AUTH |
| IDN-P29 | `POST /v1/auth/recoveries/{recoveryId}/complete` | Set a new method | PUB | `password` or passkey attestation; `lost_factor_ids` uuid[] | 201 session, `hold_until` | 409 `state_conflict` before `ready_at` | RL-AUTH; IK; `identity.recovery.complete` |
| IDN-P30 | `POST /v1/auth/recoveries/{recoveryId}/cancel` | Stop a recovery | PUB with cancel token, or USR + OWN | `cancel_token`? text | 200 `state` cancelled | 409 already completed | RL-AUTH; `identity.recovery.cancel` |
| IDN-P83 | `POST /v1/staff/recoveries/{recoveryId}/review` | Accept or refuse a repeated identity check | STF:identity.recovery.review | `decision` enum(accept, refuse), `reason` 10–500 | 200 `review_state`, `ready_at`; takes effect after the second person | 422 `rule_violated` IDN-B13 for the same person twice | RL-WRITE; `identity.recovery.review` |
| IDN-P96 | `POST /v1/auth/password-resets` | Send a reset link | PUB | `contact` | 202, the same for every account; no link for staff, organization owners or people with payouts | — | RL-AUTH; security event |
| IDN-P97 | `POST /v1/auth/password-resets/complete` | Set the new password with the token | PUB | `token` text, `new_password` 12–128 | 204; ends all sessions and other reset tokens | 410 `not_found`, one message for expired, used, wrong, revoked or no longer eligible; 422 `password_leaked` | RL-AUTH; `identity.factor.change` |

### Own account, security and contexts

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-P31 | `GET /v1/me` | Account summary | USR | — | 200 `account_id`, `state`, `state_reason`?, `age_band`, `adult_review_due`, `country`, `language`, `time_zone`, `two_step`, `hold_until`? | — | RL-READ |
| IDN-P84 | `PATCH /v1/me` | Change name, country, language, time zone or birth date | USR + OWN; birth date +SU | `account_name`?, `country`?, `region`?, `language`?, `time_zone`?, `birth_date`? | 200 account | 422 `rule_violated` IDN-B39; 422 `rule_violated` IDN-B04 with the effect of a closed country | RL-WRITE; version; `identity.account.update` |
| IDN-P11 | `GET /v1/me/sessions` | Active sessions | USR + OWN | — | 200 list with device, city, `last_seen_at`, `is_current` | — | RL-READ |
| IDN-P12 | `DELETE /v1/me/sessions/{sessionId}` | End one session | USR + OWN | — | 204 | — | RL-WRITE; security event |
| IDN-P13 | `POST /v1/me/sessions/end-others` | End all others | USR + OWN | — | 200 `ended` int | — | RL-WRITE; security event |
| IDN-P88 | `GET /v1/me/remembered-devices` | Devices that skip the second step | USR + OWN | — | 200 list with `device_label`, `city`?, `remembered_at`, `expires_at`, `is_current` | — | RL-READ |
| IDN-P89 | `DELETE /v1/me/remembered-devices/{deviceId}`; without an ID, all | Revoke one or all | USR + OWN | — | 204 | — | RL-WRITE; security event |
| IDN-P15 | `GET /v1/me/security` | Methods, contacts, gaps, duties | USR + OWN | — | 200 `identities[]` (masked), `factors[]`, `two_step`, `duties[]` with `deadline`, `gaps[]` | — | RL-READ |
| IDN-P16 | `POST /v1/me/factors` | Start a new factor | USR + OWN +SU | `kind` enum(password, passkey, totp, sms), `label`? 1–60 | 201 `factor_id` and set-up data | — | RL-AUTH; IK |
| IDN-P17 | `POST /v1/me/factors/{factorId}/confirm` | Prove and switch on | USR + OWN | proof | 200 factor; first second factor also returns `recovery_codes[10]` once | 409 after 15 min | RL-AUTH; `identity.factor.change` |
| IDN-P18 | `DELETE /v1/me/factors/{factorId}` | Remove a factor | USR + OWN +SU | — | 204; ends other sessions | 422 `rule_violated` IDN-B11 or IDN-B10 | RL-WRITE; `identity.factor.change` |
| IDN-P19 | `PUT /v1/me/password` | Set or change the password | USR + OWN +SU | `new_password` 12–128 | 204; ends other sessions | 422 `password_leaked` | RL-AUTH; `identity.factor.change` |
| IDN-P20 | `POST /v1/me/recovery-codes` | New set, old set ends | USR + OWN +SU | — | 201 `recovery_codes[10]` once | 409 no second factor | RL-AUTH; IK; `identity.factor.change` |
| IDN-P21 | `GET /v1/me/security-events` | Own history, 180 days | USR + OWN | filter `kind`, `risk`; sort `-created_at` | 200 list | — | RL-READ |
| IDN-P22 | `POST /v1/me/security-events/{eventId}/answer` | "Yes, me" or "This wasn't me" | USR + OWN, or PUB with the token of a notice | `answer` enum(confirmed, disputed), `token`? | 200; `disputed` locks and returns `recovery_id` | 409 answered before | RL-WRITE; IK |
| IDN-P23 | `POST /v1/me/identities` | Add a contact or provider | USR + OWN +SU | `kind`, `value` or `provider_token` | 201 `identity_id`, `state` | 409 hold active with `hold_until` | RL-AUTH; IK |
| IDN-P24 | `POST /v1/me/identities/{identityId}/verify` | Prove it | USR + OWN | `code` | 200 identity | 409 `duplicate` with `merge_possible` true | RL-AUTH; `identity.contact.change` |
| IDN-P25 | `DELETE /v1/me/identities/{identityId}` | Remove | USR + OWN +SU | — | 204 | 422 `rule_violated` IDN-B11 | RL-WRITE; `identity.contact.change` |
| IDN-P26 | `PATCH /v1/me/identities/{identityId}` | Make primary, or reverse a change | USR + OWN +SU, or PUB with the reversal token | `is_primary`? true, `reverse`? true with `token` | 200 identity; reversal locks the account | 409 after 14 days | RL-WRITE; `identity.contact.change` |
| IDN-P60 | `POST /v1/me/account-merges` | Join a second own account | USR + OWN +SU | `other_account_proof` text, `keep` enum(this, other), `preview` bool | 200 preview `moves[]`, `closes[]`, 202 staff request with `ticket_id` (every join, empty accounts included) | 409 proof older than 10 min | RL-HEAVY; IK; `identity.account.merge` |
| IDN-P32 | `GET /v1/me/contexts` | Contexts for the switcher | USR | — | 200 `context_id`, `kind` enum(personal, capability, organization), name, role names, `state` enum(open, proof_needed, two_step_needed, closed), `waiting_count` | — | RL-READ |
| IDN-P33 | `PUT /v1/me/active-context` | Check and remember a context | USR | `context_id` | 200 context and permission set version | 401 `step_up_required`; 404 | RL-WRITE |
| IDN-P34 | `POST /v1/me/capabilities` | Ask for or switch on a capability | USR + OWN | `key`, `terms_version`? | 201 `state` requested or active, `missing[]` conditions | 403 `account_restricted` by age | RL-WRITE; IK; `identity.capability.change` |
| IDN-P35 | `DELETE /v1/me/capabilities/{key}` | End a capability | USR + OWN | `confirm_open_duties` bool | 200 `state` ended | 409 `state_conflict` with `duties[]`; 422 for `learner` and `candidate` | RL-WRITE; `identity.capability.change` |
| IDN-P36 | `GET /v1/me/permissions` | Permission set of the active context, for display only | USR | — | 200 `permissions[]` with scope, `grant_version` | — | RL-READ; ETag |

### Roles, grants and delegation

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-P37 | `GET /v1/orgs/{orgId}/roles` | Roles with permissions | ORG:identity.role.read | filter `kind`, `state`; sort `name` | 200 list with `grant_count` | — | RL-READ |
| IDN-P38 | `POST /v1/orgs/{orgId}/roles` | Create a custom role | ORG:identity.role.manage +SU | `name` 1–60, `description`? 300, `permissions` 1–200, `copied_from`? | 201 role, `warnings[]` | 422 `rule_violated` IDN-B22 with names; IDN-B27 at 50 roles; 402 not in the plan | RL-WRITE; IK; `identity.role.change` |
| IDN-P39 | `PATCH /v1/orgs/{orgId}/roles/{roleId}` | Change; `preview` shows who is affected | ORG:identity.role.manage +SU | as IDN-P38, `preview` bool | 200 role, `affected_members` int | 409 system role | RL-WRITE; version; `identity.role.change` |
| IDN-P40 | `DELETE /v1/orgs/{orgId}/roles/{roleId}` | Retire | ORG:identity.role.manage +SU | — | 204 | 409 `state_conflict` still granted, with count | RL-WRITE; version; `identity.role.change` |
| IDN-P41 | `GET /v1/orgs/{orgId}/role-grants` | Who holds what | ORG:identity.grant.read | filter `account_id`, `role_id`, `unit_id`, `state`, `ends_before`; sort `name`, `-starts_at` | 200 list | — | RL-READ |
| IDN-P42 | `POST /v1/orgs/{orgId}/role-grants` | Grant a role | ORG:identity.grant.manage +SU | `membership_id`, `role_id`, `scope` text(120), `limits`?, `starts_at`?, `ends_at`? | 201 grant | 422 `rule_violated` IDN-B22; 409 `duplicate` | RL-WRITE; IK; `identity.grant.change` |
| IDN-P43 | `POST /v1/orgs/{orgId}/role-grants/{grantId}/revoke` | End a grant | ORG:identity.grant.manage +SU | `reason`? 300 | 200 grant | 422 `rule_violated` IDN-B23 | RL-WRITE; `identity.grant.change` |
| IDN-P44 | `GET /v1/me/delegations` | Given and received | USR + PTY | filter `direction` given or received, `state` | 200 list | — | RL-READ |
| IDN-P45 | `POST /v1/orgs/{orgId}/delegations` | Lend permissions | ORG:identity.delegation.create +SU | `to_membership_id`, `permissions` 1–50, `scope`, `starts_on`, `ends_on`, `reason`? 300 | 201 `proposed` | 422 `rule_violated` IDN-B24 or IDN-B25; 409 overlap | RL-WRITE; IK; `identity.delegation.change` |
| IDN-P46 | `POST /v1/me/delegations/{delegationId}/answer` | Accept or decline | USR + PTY receiver | `answer` enum(accept, decline) | 200 delegation | 409 no longer proposed | RL-WRITE; `identity.delegation.change` |
| IDN-P47 | `POST /v1/me/delegations/{delegationId}/revoke` | End early | USR + PTY giver or receiver | — | 200 `revoked` | 409 ended | RL-WRITE; `identity.delegation.change` |
| IDN-P48 | `GET /v1/orgs/{orgId}/delegations`, `POST /v1/orgs/{orgId}/delegations/{delegationId}/revoke` | See and end any delegation | ORG:identity.delegation.manage | filter `state`, `account_id`; `reason` 10–300 to end | 200 list or delegation | 409 ended | RL-READ, RL-WRITE; `identity.delegation.change` |
| IDN-P49 | `POST /v1/orgs/{orgId}/access-explanations` | Why can this member do this? | ORG:identity.grant.read | `account_id`, `permission`?, `scope`? | 200 `items[]`: permission, `allowed`, `reason`, source grant or delegation, scope, end | — | RL-READ |

### Consent, data rights and guardians

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-P50 | `GET /v1/me/consents` | Purposes, current answers, needed processing | USR + OWN | — | 200 `optional[]` with state, notice, effect text; `needed[]` with reason | — | RL-READ |
| IDN-P51 | `PUT /v1/me/consents/{purpose}` | Give, refuse or withdraw | USR + OWN | `decision` enum(granted, refused, withdrawn), `notice_version`, `scope_org_id`?, `scope_ref`?, `place` text(60) | 200 consent, `effects[]` | 409 `version_conflict` with the new notice; 403 `account_restricted` by age | RL-WRITE; IK; `identity.consent.change` |
| IDN-P52 | `GET /v1/me/consents/history` | Every decision | USR + OWN | filter `purpose`; sort `-created_at` | 200 list | — | RL-READ |
| IDN-P85 | `GET /v1/me/terms` | Terms in force and the own answer | USR + OWN | — | 200 `current_version`, `accepted_version`, `change_summary`, `state` enum(accepted, needs_answer, declined, waiting_guardian), `still_open[]` | — | RL-READ |
| IDN-P86 | `POST /v1/me/terms/decision` | Accept or decline new terms | USR + OWN | `terms_version`, `decision` enum(accept, decline) | 200 as IDN-P85; a teen's answer does not decide: `state` `waiting_guardian` and the guardian is asked | 403 `not_permitted` for accept by a teen; 409 `version_conflict` when the terms changed | RL-WRITE; IK; `identity.consent.change` |
| IDN-P53 | `GET /v1/me/data-requests` | Own requests | USR + OWN | filter `kind`, `state` | 200 list | — | RL-READ |
| IDN-P54 | `POST /v1/me/data-requests` | Export, correction, objection or nominee | USR + OWN +SU | `kind` enum(export, correction, objection, nomination); `areas`? text[]; `subject_type`, `subject_id`, `details` 10–2000 for a correction; nominee fields, with `nominee_may` enum(close, export, both) | 202 request with `due_at` | 409 `duplicate` open export; 409 hold active | RL-HEAVY; IK; `identity.data_request.create` |
| IDN-P55 | `GET /v1/me/data-requests/{requestId}`; `DELETE` of the same route cancels an export, correction or objection in `received` or `action_needed` (a deletion is cancelled by IDN-P59), or ends a nomination and erases the nominee fields | State with one line per domain | USR + OWN | — | 200 request; `DELETE`: 204 | 409 on `DELETE` in any other state | RL-READ; `DELETE`: RL-WRITE |
| IDN-P56 | `POST /v1/me/data-requests/{requestId}/download-link` | Link for 15 minutes | USR + OWN +SU | — | 201 `url`, `expires_at` | 410 file removed after 7 days | RL-HEAVY; `identity.account.export` |
| IDN-P57 | `GET /v1/me/deletion-check` | What goes, stays, and what must be settled | USR + OWN | — | 200 `erased[]`, `anonymized[]`, `kept[]` with reason and `until`, `blockers[]` with action | — | RL-HEAVY |
| IDN-P58 | `POST /v1/me/deletion` | Confirm deletion | USR + OWN +SU | `confirmation` "DELETE", `check_id`, `reason`? 500 | 202 `state`, `erase_after` | 409 hold active; `action_needed` is a success with `blockers[]` | RL-HEAVY; IK; `identity.account.delete_request` |
| IDN-P59 | `POST /v1/me/deletion/cancel` | Keep the account | USR + OWN | — | 200 account in its earlier state | 409 erasure has begun; for a teen when a guardian asked, this records an objection: 200, erasure waits for trust staff | RL-WRITE; IK; `identity.account.delete_cancel` |
| IDN-P90 | `POST /v1/me/pause` | Pause the account (IDN-F08.R12) | USR + OWN +SU | — | 200 account with `paused_at`; IDN-V02 names what stops | 409 `state_conflict` not active | RL-WRITE; IK; `identity.account.pause` |
| IDN-P91 | `POST /v1/me/resume` | Resume | USR + OWN +SU | — | 200 account | 409 `state_conflict` not paused | RL-WRITE; IK; `identity.account.resume` |
| IDN-P61 | `GET /v1/me/guardians` | The minor's links and what guardians see | USR + OWN | — | 200 links, `guardian_can_see[]` | — | RL-READ |
| IDN-P62 | `POST /v1/me/guardian-invitations` | Invite; by the minor, or by a guardian to a minor | USR | `contact`, `role` enum(guardian, minor), `message`? 300 | 201 link `invited`, `expires_at` | 422 same contact as own; 409 two guardians already | RL-OUT; IK; `identity.guardian_link.change` |
| IDN-P63 | `POST /v1/auth/guardian-invitations/open` | Read an invitation before sign-in | PUB | `token` text | 200 first name of the minor, notice text, `expires_at` | 410 expired | RL-AUTH |
| IDN-P64 | `POST /v1/me/guardian-links/{linkId}/decision` | Consent, renew or refuse | USR + PTY +SU, permission `identity.guardian_link.manage` once active | `decision` enum(consent, renew, refuse), `relationship`, `consents[]` {purpose, decision}, `settings`, `notice_version` | 200 link | 403 `account_restricted` adult check missing, with `check_url`; 409 two-step missing | RL-WRITE; IK; `identity.guardian_link.change` |
| IDN-P65 | `GET /v1/me/dependants`, `GET /v1/me/dependants/{linkId}` | Guardian view: summaries, contacts by adults, settings, consents | USR + PTY | — | 200, never message text, notes or answers | 404 after the link ended | RL-READ; logged for the minor |
| IDN-P66 | `PATCH /v1/me/dependants/{linkId}/settings` | Change limits | USR + PTY +SU | `messages_enabled`?, `communities_enabled`?, `events_enabled`?, `study_hours`? | 200 effective settings; 202 when the second guardian must agree | — | RL-WRITE; version; `identity.guardian_link.change` |
| IDN-P67 | `POST /v1/me/dependants/{linkId}/withdraw` | Withdraw consent | USR + PTY +SU | `reason`? 500 | 200 `withdrawn`, `account_effect` | — | RL-WRITE; IK; `identity.guardian_link.change` |
| IDN-P68 | `POST /v1/me/adult-review` | Finish the review at 18 | USR + OWN | `terms_version`, `consents[]`, `contact_confirmed` true | 200 account with `adult_review_due` false | 409 not yet 18 | RL-WRITE; IK; `identity.account.adult_review` |
| IDN-P87 | `POST /v1/me/dependants/{linkId}/terms-decision` | Accept or decline new terms for a teen | USR + PTY +SU, `identity.guardian_link.manage` | `terms_version`, `decision` enum(accept, decline) | 200 `state` for the teen; guardian and teen are told the effect | 404 after the link ended; 409 `version_conflict` | RL-WRITE; IK; `identity.consent.change` |
| IDN-P92 | `GET, POST /v1/me/dependants/{linkId}/data-requests` | Follow or ask for a teen's export | USR + PTY; POST +SU, `identity.guardian_link.manage` | POST: `kind` enum(export), `areas`? text[] | 200 list, 202 request with `due_at`; the teen is told | 404 no active link; 409 `duplicate` open export | RL-HEAVY; IK; `identity.data_request.create` |
| IDN-P93 | `POST /v1/me/dependants/{linkId}/data-requests/{requestId}/download-link` | Link for 15 minutes to the guardian's copy | USR + PTY +SU | — | 201 `url`, `expires_at` | 404 no active link or not the guardian's request; 410 removed | RL-HEAVY; `identity.account.export` |
| IDN-P94 | `GET /v1/me/dependants/{linkId}/deletion-check` | What goes, stays and must be settled for the teen | USR + PTY | — | as IDN-P57 | 404 no active link | RL-HEAVY |
| IDN-P95 | `POST /v1/me/dependants/{linkId}/deletion`; `POST …/deletion/cancel` | Ask to delete the teen's account, or confirm the other guardian's request; the guardian takes it back | USR + PTY +SU, `identity.guardian_link.manage` | `confirmation` "DELETE", `check_id` | 202 `state` (`action_needed` without `erase_after` until every active guardian confirmed and no objection is open); 200 on cancel; the teen is told and can export first or object; erasure waits for every active guardian, and an objection goes to trust staff | 404 no active link; 409 hold active or erasure has begun | RL-HEAVY; IK; `identity.account.delete_request` |

Where IDN-P66, IDN-P71 or IDN-P73 waits for a second person, that person confirms by the same operation with the same body. One person doing both is answered with 422.

Until new material terms are accepted (IDN-F07.R9), every write except sign-in, export, deletion, appeal, support and running paid obligations, report, block, mute, consent withdrawal and cancellation answers 403 `account_restricted` with `reason` `terms_not_accepted`.

### Enterprise sign-in and provisioning

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-P69 | `GET /v1/orgs/{orgId}/sso-connections` | List connections | ORG:identity.sso.manage | — | 200 list, secrets never | — | RL-READ |
| IDN-P70 | `POST /v1/orgs/{orgId}/sso-connections` | Create a draft | ORG:identity.sso.manage +SU | `protocol`, `name` 1–60, `metadata_xml`? 200 KB or `issuer`, `sign_in_url`, `client_id`, `client_secret`, `certificates` ≤2, `email_domains` 1–50 | 201 draft with our addresses | 422 domain not proved; 402 | RL-WRITE; IK; `identity.sso.change` |
| IDN-P71 | `PATCH /v1/orgs/{orgId}/sso-connections/{connectionId}` | Change details or group map | ORG:identity.sso.manage +SU | as IDN-P70; `group_map[]` {group, role_id, scope}; `scim_enabled` | 200 connection, or 202 waiting for a second person | 422 map contains `org_owner` | RL-WRITE; version; `identity.sso.change` |
| IDN-P72 | `POST /v1/orgs/{orgId}/sso-connections/{connectionId}/test` | Test sign-in | ORG:identity.sso.manage +SU | — | 200 `redirect_url`; result with each check on return | — | RL-HEAVY |
| IDN-P73 | `POST /v1/orgs/{orgId}/sso-connections/{connectionId}/state` | Activate, disable, require | ORG:identity.sso.manage +SU | `state` enum(active, disabled), `enforcement`?, `enforced_from`? | 202 waiting for a second person, or 200 | 409 no successful test; 422 `rule_violated` fewer than 2 emergency owners | RL-WRITE; IK; `identity.sso.change` |
| IDN-P74 | `POST /v1/orgs/{orgId}/sso-connections/{connectionId}/scim-tokens` | New sync token; the old one works for 7 days | ORG:identity.sso.manage +SU | — | 201 `token` once, `ends_at` | — | RL-HEAVY; IK; `identity.sso.change` |
| IDN-P75 | `GET /v1/orgs/{orgId}/sso-connections/{connectionId}/sync-log`, `POST …/sync-holds/{holdId}/decision` | Changes and stopped mass changes | ORG:identity.sso.manage; decision +SU | filter `action`, `result`, `external_id`, dates; `decision` enum(apply, reject) | 200 list or hold | — | RL-READ, RL-WRITE; `identity.scim.apply` |
| IDN-P76 | `POST /v1/auth/sso/discover` | Is there enterprise sign-in for this address? | PUB | `email` | 200 `connection_id`? and `redirect_url`?; needs only the domain, so it reveals no account | — | RL-AUTH |
| IDN-P77 | `POST /v1/auth/sso/{connectionId}/callback` | Receive the signed answer | PUB, signed | SAML response or OpenID Connect code | 303 to the organization context, or to linking on IDN-S23 | 401 `not_authenticated` with a reference; the admin log has the failed check | RL-AUTH; security event |
| IDN-P78 | `POST /v1/me/organization-identities/link` | Link to a proved personal account, or add a personal way in | USR; +SU for an existing account | `link_token`, `birth_date`? when unknown | 200 identity | 409 linked to another person | RL-WRITE; IK; `identity.contact.change` |
| IDN-P79 | `GET, POST /scim/v2/Users` | List and create users | API:directory.sync, one connection | SCIM 2.0 User; filter `userName`, `externalId` | 200 list, 201 user; a repeat returns the same user | SCIM error format; 409 `uniqueness` | 10 a second per connection; `identity.scim.apply` |
| IDN-P80 | `GET, PUT, PATCH, DELETE /scim/v2/Users/{id}` | Change or deactivate | API:directory.sync | SCIM 2.0; `active` false ends membership. DELETE does the same and never erases the account | 200, 204 | 409 `mutability` change held for an owner | as IDN-P79 |
| IDN-P81 | `GET, POST, PATCH, DELETE /scim/v2/Groups[/{id}]` | Groups for the map | API:directory.sync | SCIM 2.0 Group | 200, 201, 204 | — | as IDN-P79 |
| IDN-P82 | `GET /scim/v2/ServiceProviderConfig`, `/Schemas`, `/ResourceTypes` | Discovery | API:directory.sync | — | 200 | — | RL-PART |

## IDN examples

**IDN-P05, password then second step**

```json
{
  "method": "password",
  "contact": "asha@example.org",
  "proof": { "password": "correct horse battery staple" },
  "remember_device": false
}
```

```json
{
  "challenge_id": "0192f3a0-7c11-7a52-9f0e-3b1d5c7e9a01",
  "methods": ["passkey", "totp", "recovery_code"],
  "expires_at": "2027-01-10T08:35:00Z"
}
```

**IDN-P51, withdraw a consent**

```json
{ "decision": "withdrawn", "notice_version": 3, "place": "IDN-S14" }
```

```json
{
  "purpose": "recruiter_discovery",
  "state": "withdrawn",
  "changed_at": "2027-01-10T08:30:00Z",
  "effects": [
    { "code": "left_candidate_search", "when": "now" },
    { "code": "open_to_work_off", "when": "now" },
    { "code": "derived_data_deleted", "when": "2027-01-11T08:30:00Z" }
  ],
  "kept": [{ "code": "existing_applications", "reason": "You sent these yourself" }]
}
```

**IDN-P42, grant a role**

```json
{
  "membership_id": "0192f3a0-1111-7a52-9f0e-3b1d5c7e9a01",
  "role_id": "0192f3a0-2222-7a52-9f0e-3b1d5c7e9a01",
  "scope": "unit:0192f3a0-3333-7a52-9f0e-3b1d5c7e9a01",
  "ends_at": "2027-06-30T18:29:59Z"
}
```

```json
{
  "id": "0192f3a0-4444-7a52-9f0e-3b1d5c7e9a01",
  "state": "active",
  "role": { "key": "recruiter", "name": "Recruiter" },
  "scope": "unit:0192f3a0-3333-7a52-9f0e-3b1d5c7e9a01",
  "starts_at": "2027-01-10T08:30:00Z",
  "ends_at": "2027-06-30T18:29:59Z",
  "grant_version": 14
}
```

**IDN-P58, delete the account**

```json
{ "confirmation": "DELETE", "check_id": "0192f3a0-5555-7a52-9f0e-3b1d5c7e9a01" }
```

```json
{
  "request_id": "0192f3a0-6666-7a52-9f0e-3b1d5c7e9a01",
  "state": "scheduled",
  "requested_at": "2027-01-10T08:30:00Z",
  "erase_after": "2027-01-24T08:30:00Z",
  "blockers": []
}
```

**IDN-P64, guardian consents**

```json
{
  "decision": "consent",
  "relationship": "legal_guardian",
  "notice_version": 2,
  "consents": [{ "purpose": "career_guidance", "decision": "granted" }],
  "settings": { "messages_enabled": false, "communities_enabled": true, "events_enabled": true }
}
```

```json
{
  "link_id": "0192f3a0-7777-7a52-9f0e-3b1d5c7e9a01",
  "state": "active",
  "valid_until": "2028-01-10T08:30:00Z",
  "account_effect": "opened"
}
```

## IDN events

`account_id` is in every payload. IDN-V02 always carries the complete current list of limits, so a consumer can replace its copy and never needs to add up changes. It is also the event that lifts limits, including those of a minor at 18.

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| IDN-V01 | `identity.account.created` | Account becomes `active` or `awaiting_guardian` | `age_band`, `locale`, `country`, `signup_intent`? | PRO creates the empty profile; PLT sets notification defaults and starts help; TRS starts risk watching | Unique by account; never holds name or contact |
| IDN-V02 | `identity.account.restricted` | State or limits change: restricted, locked, restored, guardian settings, 18th birthday | `state`, `state_reason`?, `age_band`, `restrictions` text[], `restriction_version` int | All: refuse new actions named in `restrictions`; end sessions and hide content as it says; lift what is no longer listed | A lower `restriction_version` is ignored. Handled before other personal events |
| IDN-V03 | `identity.account.deletion_requested` | Deletion scheduled or cancelled | `request_id`, `phase` enum(scheduled, cancelled), `requested_at`, `erase_after`? | All: hide the person, stop outreach, pause applications; on `cancelled` restore | Same subject order as IDN-V04 |
| IDN-V04 | `identity.account.erased` | Grace period over and no blocker | `request_id`, `erased_at` | All: apply the deletion code of each entity, then call "erasure confirmed" with counts | Repeated daily until each domain confirms; alert after 5 days |
| IDN-V05 | `identity.consent.changed` | New decision, expiry or material notice change | `purpose`, `scope_org_id`?, `state`, `notice_version`, `changed_at` | Consumers of the purpose stop, delete derived data within 24 hours, or may start | The latest `changed_at` wins. Use still needs the "has consent" call |
| IDN-V06 | `identity.grant.changed` | Grant, delegation or capability changes | `org_id`?, `grant_kind` enum(role, delegation, capability), `grant_version` | PLT clears menus and cached permission sets; ORG updates the member page | A higher `grant_version` makes older cached sets invalid |
| IDN-V07 | `identity.security.alerted` | Security event with risk `notice` or `high` | `event_id`, `kind`, `risk` | PLT notifies all proved contacts, ignoring quiet hours; TRS raises a risk signal for `high` | P3. Contact details are read by PLT at sending time |

## PRO operations

| ID | Method and route | Purpose | Access | Request (parameters and body with types and limits) | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRO-P01 | `GET /v1/me/profile` | Own profile with entries, status, audiences, suggestions | USR + OWN | — | 200 profile | — | RL-READ; ETag |
| PRO-P02 | `PATCH /v1/me/profile` | Change basics | USR + OWN | `display_name` 1–120, `name_other_script`?, `pronouns`? 40, `headline`? 160, `summary`? 2600, `city`? 80, `country`?, `photo_file_id`?, `main_language`? | 200 profile | 422 photo not scanned | RL-WRITE; version |
| PRO-P03 | `GET /v1/me/onboarding` | Steps and next action | USR + OWN | — | 200 `steps[]`, `intents[]`, `next` | — | RL-READ |
| PRO-P04 | `PATCH /v1/me/onboarding` | Save, skip or dismiss a step | USR + OWN | `intents`? ≤2, `step`?, `state`? enum(done, skipped), `dismissed`? | 200 onboarding | 403 `account_restricted` intent not allowed under 18 | RL-WRITE |
| PRO-P05 | `POST /v1/me/profile/education` | Add education | USR + OWN | fields of PRO-E02 | 201 entry | 422 dates; 422 `limit_reached` at 100 | RL-WRITE; IK |
| PRO-P06 | `PATCH /v1/me/profile/education/{entryId}` | Change | USR + OWN | as PRO-P05; `confirm_status_loss` bool | 200 entry | 409 `state_conflict` when a verified field changes without confirmation | RL-WRITE; version |
| PRO-P07 | `DELETE /v1/me/profile/education/{entryId}` | Remove | USR + OWN | — | 200 `undo_until` | — | RL-WRITE; version |
| PRO-P08 | `POST /v1/me/profile/experience` | Add experience | USR + OWN | fields of PRO-E03 | 201 entry, `hidden_employer_proposed` bool | as PRO-P05 | RL-WRITE; IK |
| PRO-P09 | `PATCH /v1/me/profile/experience/{entryId}` | Change | USR + OWN | as PRO-P08; `confirm_status_loss` | 200 entry | as PRO-P06 | RL-WRITE; version |
| PRO-P10 | `DELETE /v1/me/profile/experience/{entryId}` | Remove | USR + OWN | — | 200 `undo_until` | — | RL-WRITE; version |
| PRO-P11 | `POST /v1/me/profile/items` | Add an item | USR + OWN | `kind` and fields of PRO-E04 | 201 item | 422 unsafe link | RL-WRITE; IK |
| PRO-P12 | `PATCH /v1/me/profile/items/{itemId}` | Change | USR + OWN | as PRO-P11 | 200 item | — | RL-WRITE; version |
| PRO-P13 | `DELETE /v1/me/profile/items/{itemId}` | Remove | USR + OWN | — | 200 `undo_until` | — | RL-WRITE; version |
| PRO-P14 | `PUT /v1/me/profile/order` | Order entries of a section, or undo a removal | USR + OWN | `section`, `entry_ids` uuid[] ≤100 | 200 order | 409 list differs from stored entries | RL-WRITE |
| PRO-P50 | `POST /v1/me/profile/suggestions/{entryId}/decision` | Accept or refuse an offered entry | USR + OWN | `decision` enum(accept, refuse), `changes`? | 200 entry | 409 decided before | RL-WRITE; IK |
| PRO-P15 | `POST /v1/me/profile-imports` | Start an import | USR + OWN | `file_id`, `use_ai` bool default false | 202 import | 403 `consent_missing` for AI; 409 one is being read | RL-HEAVY; IK |
| PRO-P16 | `GET /v1/me/profile-imports/{importId}` | State and found items | USR + OWN | — | 200 import | — | RL-READ |
| PRO-P17 | `PATCH /v1/me/profile-imports/{importId}` | Save decisions | USR + OWN | `items[]` {`item_id`, `decision`, `fields`?} ≤300 | 200 import | 409 not in review | RL-WRITE; version |
| PRO-P18 | `POST /v1/me/profile-imports/{importId}/apply` | Write accepted items, all or none | USR + OWN | — | 200 `added`, `updated`, `skipped` | 422 item fails a rule, with `item_id` | RL-HEAVY; IK |
| PRO-P19 | `DELETE /v1/me/profile-imports/{importId}` | Discard, delete the file | USR + OWN | — | 204 | — | RL-WRITE |
| PRO-P20 | `GET /v1/me/resumes` | Library | USR + OWN | filter `state`; sort `-updated_at`, `name` | 200 list with `use_count`, last version | — | RL-READ |
| PRO-P21 | `POST /v1/me/resumes` | Create | USR + OWN | `name` 1–80, `origin`, `copy_of`?, `file_id`?, `template`, `language`, `paper` | 201 résumé with draft | 422 `rule_violated` PRO-B20 | RL-WRITE; IK |
| PRO-P22 | `GET /v1/me/resumes/{resumeId}` | Draft, profile changes, requirement coverage | USR + OWN | `?posting_id=` | 200 résumé, `profile_changes[]`, `coverage[]` {requirement, `shown` bool} without a score | — | RL-READ |
| PRO-P23 | `PATCH /v1/me/resumes/{resumeId}` | Save the draft or settings | USR + OWN | `name`?, `template`?, `content`? 200 KB, `apply_changes`? uuid[], `state`? enum(active, archived) | 200 résumé | 409 `state_conflict` archived, unless the change is `state` active; 409 `duplicate` name; 422 `rule_violated` active résumés over the plan limit (PRO-B20) | RL-WRITE; version |
| PRO-P24 | `DELETE /v1/me/resumes/{resumeId}` | Archive, or remove if never sent | USR + OWN | — | 200 `state` archived, or 204 | — | RL-WRITE; version |
| PRO-P25 | `POST /v1/me/resumes/{resumeId}/versions` | Finish the draft | USR + OWN | `draft_version` int | 201 version `final` | 422 over 10 pages or no contact; 422 PRO-B20 | RL-HEAVY; IK |
| PRO-P26 | `GET /v1/me/resumes/{resumeId}/versions`; `DELETE …/versions/{versionId}` removes a version that no application uses | Versions and where they were used | USR + OWN | — | 200 list with `applications[]` | 409 used by an application | RL-READ; `DELETE`: RL-WRITE |
| PRO-P27 | `POST /v1/me/resumes/{resumeId}/versions/{versionId}/files` | Make or fetch a file | USR + OWN | `format` enum(pdf, docx, txt) | 200 `url` 15 min, or 202 operation | — | RL-HEAVY; IK |
| PRO-P28 | `GET /v1/me/visibility` | Audiences and what is allowed | USR + OWN | — | 200 `rules[]` with `allowed_audiences[]` and reasons | — | RL-READ |
| PRO-P29 | `PUT /v1/me/visibility` | Change one or more audiences, or hide everything | USR + OWN | `rules[]` {`section`, `entry_id`?, `audience`} ≤200, or `hide_all` true | 200 rules, `direction`, `gains[]`, `undo_until`? | 422 `rule_violated` PRO-B07, PRO-B13 | RL-WRITE; version; `profile.visibility.change` |
| PRO-P30 | `GET /v1/me/profile/preview` | "View as" | USR + OWN | `?as=` enum(public, signed_in, connection, applied_employer, hidden_employer, institution) | 200 the profile as that reader gets it | — | RL-READ |
| PRO-P53 | `GET /v1/me/visibility/shares` | List named shares | USR + OWN | — | 200 list with person, section, entry, `created_at` | — | RL-READ |
| PRO-P54 | `POST /v1/me/visibility/shares` | Share with one named person | USR + OWN | `viewer_account_id`, `section`, `entry_id`? | 201 share | 404 blocked or unknown person; 409 `duplicate`; 422 `rule_violated` PRO-B13 | RL-WRITE; IK; `profile.visibility.change` |
| PRO-P55 | `DELETE /v1/me/visibility/shares/{shareId}` | Revoke | USR + OWN | — | 204; applies from the next read | 404 | RL-WRITE; `profile.visibility.change` |
| PRO-P31 | `GET /v1/public/profiles/{handle}` | Public page | PUB | — | 200 public sections; 308 for an old handle | 404 alike for all other cases | RL-READ; cache 60 s, cleared by PRO-V02 |
| PRO-P32 | `GET /v1/profiles/{accountId}` | Profile for a signed-in reader | USR, or ORG:profile.person.read | — | 200 fields the reader may see; adds own relation (connected, blocked by me) | 404 | RL-READ; records a view |
| PRO-P33 | `PUT /v1/me/profile/public-page` | Publish, unpublish, listing, handle | USR + OWN | `published` bool, `search_engine_listing` bool, `handle` 3–30 | 200 page state, `url` | 409 `duplicate` handle; 422 PRO-B22; 403 `account_restricted` under 18 | RL-WRITE; version; `profile.page.change` |
| PRO-P34 | `GET /v1/me/profile/handle-check` | Is it free? | USR | `?handle=` | 200 `available`, `suggestions[3]` | — | RL-SEARCH |
| PRO-P35 | `GET /v1/me/work-preferences` | Read | USR + OWN | — | 200 preferences, `proposed_hidden[]` | — | RL-READ |
| PRO-P36 | `PUT /v1/me/work-preferences` | Save all | USR + OWN | fields of PRO-E08; `hidden_orgs[]` {`org_id`, `answer`} ≤100 | 200 preferences | 403 `consent_missing`; 422 current employers unanswered; 403 under 18 | RL-WRITE; version; `profile.open_to_work.change` |
| PRO-P37 | `POST /v1/me/work-preferences/renew` | 90 more days | USR + OWN | — | 200 `open_until` | 409 not on or expired | RL-WRITE; IK |
| PRO-P38 | `GET /v1/me/recommendations` | Received, given, requests | USR + PTY | filter `direction` received or given, `state` | 200 list | — | RL-READ |
| PRO-P39 | `POST /v1/me/recommendation-requests` | Ask a connection | USR | `writer_account_id`, `relationship`, `period_from`, `period_to`?, `note`? 500 | 201 `requested` | 403 `not_permitted` not connected; 409 `duplicate`; 422 10 open | RL-OUT; IK |
| PRO-P40 | `POST /v1/recommendations`, `PATCH /v1/recommendations/{recommendationId}` | Write, edit, submit or decline | USR, writer | `subject_account_id` or `request_id`, relationship fields, `text` 50–3000, `use`, `action` enum(save, submit, decline) | 201 or 200 recommendation | 409 `duplicate` | RL-OUT; IK; version on change |
| PRO-P41 | `POST /v1/me/recommendations/{recommendationId}/decision` | Show, hide or ask for a correction | USR, subject | `decision` enum(show, hide, ask_correction), `note`? 500 | 200 | 409 correction asked before | RL-WRITE |
| PRO-P42 | `POST /v1/recommendations/{recommendationId}/withdraw` | Take it back | USR, writer | — | 200 `withdrawn` | — | RL-WRITE; `profile.recommendation.withdraw` |
| PRO-P43 | `POST /v1/me/recommendations/{recommendationId}/shares` | Share a reference with one application | USR, subject | `application_id` | 201 share with openings later | 409 `use` is not reference | RL-WRITE; IK; `profile.reference.share` |
| PRO-P51 | `DELETE /v1/me/recommendations/{recommendationId}/shares/{shareId}` | Revoke a shared reference | USR, subject | — | 204; refused to the employer from its next read | 404 | RL-WRITE; `profile.reference.revoke` |
| PRO-P52 | `POST /v1/me/recommendation-requests/{requestId}/cancel` | Cancel an open request | USR, subject | — | 200 `cancelled`; the writer can no longer submit | 409 `state_conflict` already submitted | RL-WRITE; IK |
| PRO-P44 | `GET /v1/me/profile-analytics` | Figures and visitors | USR + OWN | `?period=` 7, 30 or 90 | 200 `totals`, `trend[]`, `sources[]`, `visitors[]`, `sections[]`, `suppressed[]`, `updated_to` | — | RL-READ |
| PRO-P45 | `PUT /v1/me/profile-view-mode` | How I appear to others | USR + OWN | `view_mode` enum(named, type, private) | 200 `effects[]` | — | RL-WRITE |
| PRO-P46 | `GET /v1/me/profile/translations` | Languages and their state | USR + OWN | — | 200 per language: fields, `state` | — | RL-READ |
| PRO-P47 | `PUT /v1/me/profile/translations/{lang}` | Save or publish texts | USR + OWN | `texts[]` {`subject_type`, `subject_id`, `field`, `text`}, `publish` bool | 200 translation | 422 at 5 languages | RL-WRITE; version |
| PRO-P48 | `DELETE /v1/me/profile/translations/{lang}` | Remove a language | USR + OWN | — | 204 | 422 main language | RL-WRITE |
| PRO-P49 | `POST /v1/me/profile/translations/{lang}/draft` | Machine draft | USR + OWN | `fields`? | 202 operation, texts in `draft` | 403 `consent_missing` | RL-HEAVY; IK |

## PRO examples

**PRO-P08, add a job**

```json
{
  "kind": "employment",
  "organization_name": "Example Ltd",
  "organization_id": "0192f3b0-1111-7a52-9f0e-3b1d5c7e9a01",
  "title": "Data Analyst",
  "employment_type": "full_time",
  "work_mode": "hybrid",
  "start_year": 2024,
  "start_month": 7,
  "is_current": true
}
```

```json
{
  "id": "0192f3b0-2222-7a52-9f0e-3b1d5c7e9a01",
  "entry_state": "current",
  "claim_status": "not_verified",
  "can_request_verification": true,
  "hidden_employer_proposed": true,
  "version": 1
}
```

**PRO-P29, change audiences**

```json
{
  "rules": [
    { "section": "experience", "audience": "signed_in" },
    { "section": "contact", "audience": "employers_applied" }
  ]
}
```

```json
{
  "profile_version": 9,
  "direction": "wider",
  "gains": [
    { "section": "experience", "readers": "signed_in" },
    { "section": "contact", "readers": "employers_applied" }
  ]
}
```

**PRO-P31, public page**

```json
{
  "handle": "asha-rao",
  "display_name": "Asha Rao",
  "headline": "Data analyst",
  "language": "en",
  "sections": [
    {
      "section": "experience",
      "entries": [
        {
          "title": "Data Analyst",
          "organization_name": "Example Ltd",
          "start": "2024-07",
          "end": null,
          "claim_status": "verified",
          "verified_by": "Example Ltd",
          "verified_at": "2026-12-01"
        }
      ]
    }
  ]
}
```

**PRO-P36, open to work**

```json
{
  "role_ids": ["0192f3b0-3333-7a52-9f0e-3b1d5c7e9a01"],
  "employment_types": ["full_time"],
  "work_modes": ["remote", "hybrid"],
  "places": [{ "city": "Pune", "country": "IN", "can_relocate": false }],
  "pay_min": { "amount_minor": 120000000, "currency": "INR" },
  "pay_period": "year",
  "show_pay": false,
  "notice_days": 30,
  "open_state": "on",
  "open_audience": "recruiters",
  "hidden_orgs": [{ "org_id": "0192f3b0-1111-7a52-9f0e-3b1d5c7e9a01", "answer": "hidden" }]
}
```

```json
{
  "type": "https://docs.talentsphere.example/problems/consent",
  "title": "Recruiters can only find you if you agree",
  "status": 403,
  "code": "consent_missing",
  "purpose": "recruiter_discovery",
  "request_id": "0192f3b0-4444-7a52-9f0e-3b1d5c7e9a01"
}
```

With the consent in place the answer is 200 with the stored preferences and `"open_until": "2027-04-10"`.

## PRO events

| ID | Event | Trigger | data fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| PRO-V01 | `profile.profile.updated` | Basics, entries, items, shown recommendations or translations change | `account_id`, `profile_id`, `profile_version`, `changed_sections` | PLT asks PRO for searchable fields; CAR refreshes gaps; REC refreshes its read copy | At most one per profile every 5 seconds; the last version is always sent. A lower version is ignored |
| PRO-V02 | `profile.visibility.changed` | Audience, page state, listing or handle changes | as PRO-V01, `direction` enum(wider, narrower, mixed) | PLT and REC narrow at once and widen later; SOC updates previews | `narrower` and `mixed` go to the fast queue. Never held back |
| PRO-V03 | `profile.claim.added` | Education or experience added or a checked field changed | `account_id`, `claim_type` enum(employment, education), `claim_id`, `claim_version` | CRD knows that a check can be asked for and marks results for older versions; SKL links later evidence | Starts no check. No organization name in the payload |
| PRO-V04 | `profile.preferences.changed` | Work preferences or open state change, also by expiry or consent | `account_id`, `profile_version`, `open_state`, `open_audience`?, `hidden_orgs_changed` bool | JOB updates alerts; REC and PLT add or remove the person from candidate search and read hidden organizations from PRO | P3. Removal goes to the fast queue; pay and hidden organizations are never in the payload |
