# Authentication and Shared System Screens (PROPOSED)

**Status:** PROPOSED · Documentation only · Batch 2 · Base `main` `3df812f`
(after PR #523). Nothing here approves a decision or authorises
implementation. Full lifecycle diagram and 23-case exception table: Batch 1
file 02 (sub-interfaces AUTH-S01…S23). This file gives each canonical screen
its individual flow/spec. Invariants: no account enumeration, candidates
18+, invite role never self-elevated, social email match never auto-merges,
authentication never grants evidence status.

## AUTH-001 — Public landing & role entry [Full spec]

- **Purpose/role:** Visitor. Explain wedge honestly, route candidate vs
  employer registration/login/invite. **Entry:** public URL, deep link,
  logout, dead-link return. Valid session? → AUTH-S20 router to role home /
  safe last-interaction screen.
- **Interactions:** create account → AUTH-002, sign in → AUTH-003, employer
  invite link → AUTH-006, verification/reset links → token decisions
  (Batch 1 file 02). Social login only if OD-UF-01 approves it; absent, not
  greyed-out, until then.
- **Decisions:** Protected deep link while signed out? → AUTH-003 with safe
  internal return only; unsafe/external return ignored. Under-18 or
  out-of-cluster messaging is honest, no fake availability.
- **States:** default, signed-in redirect, maintenance → SYS-003.
  **Exits:** AUTH-002/003/006, SYS-002. **Acceptance:** no candidate
  evidence, employer list implying endorsement, score, or outcome claim.

## AUTH-002 — Registration [Full spec]

- **Purpose:** Account creation with role branch (AUTH-S02/S03/S04).
  **Entry:** AUTH-001. Employer branch continues to EMP-001; candidate to
  CAN-001 after verification.
- **Interactions:** role selection, name/email/password (strength +
  visibility), 18+ attestation for candidates (OD-UF-02), terms, optional
  communications consent unticked and separate, phone only if OD-AUTH-10
  requires it.
- **Decisions:** Invalid form? → inline errors, non-sensitive values kept,
  password never echoed. Under 18? → AUTH-S16, no account. Duplicate email?
  → identical generic AUTH-004 "check your inbox"; existing-account notice
  sent privately, no enumeration. Employer self-serve vs approval/invite
  is OD-AUTH-03; either way EMP-001 vetting gates candidate access.
- **States:** editing, submitting (idempotent; unknown outcome → inbox-check
  path), error/retry. **Exits:** AUTH-004, AUTH-003, AUTH-001.
- **Rules/acceptance:** BR-AUTH-01. Registration creates identity only,
  never a verified-evidence claim.

## AUTH-003 — Login [Full spec]

- **Purpose/role:** All account roles (AUTH-S08, confirmation popup S22,
  linking S18). **Entry:** AUTH-001, session expiry, invite with existing
  account, verification redirect (auto-login OD-AUTH-04).
- **Interactions:** email/password, forgot → AUTH-005, recovery → AUTH-008,
  social only if OD-UF-01 approves (provider consent S12, never auto-merge).
- **Decisions:** Wrong/unknown credentials? → generic "email or password is
  incorrect", forgot option shown. Correct but unverified? → AUTH-004.
  Locked/rate-limited? → AUTH-008/S17. MFA enabled (OD-UF-01)? → AUTH-007.
  Success? → S22 confirmation → S20 role router (CAN-002/EMP-002/VER-001/
  ADM-001 or onboarding). Invite context preserved without role elevation.
- **States:** editing, submitting, generic failure, locked, error/timeout
  (no success claimed). **Exits:** role homes, AUTH-005/008/001.
- **Acceptance:** responses never reveal whether an email is registered.

## AUTH-004 — Email verification [Full spec]

- **Purpose:** Pending/resend/expired/verified states (AUTH-S06/S07).
  **Entry:** AUTH-002, AUTH-003 unverified, verification email link.
- **Interactions:** resend (rate-limited), change-email restart guidance,
  request replacement link, return to login.
- **Decisions:** Token valid/unused/unexpired? → verified, signup
  confirmation email, redirect AUTH-003 (auto-login OD-AUTH-04). Invalid/
  expired/reused? → generic AUTH-S07, replacement via resend. Resend over
  limit? → AUTH-S17 with retry time, no enumeration. Email not received? →
  generic delivery guidance (spam, address check), same message for new and
  duplicate registrations.
- **States:** pending, sent, verified, dead link, throttled, delivery
  failure. **Exits:** AUTH-003/001/008. **Acceptance:** verification proves
  inbox control only; it is never labelled evidence verification.

## AUTH-005 — Password reset [Full spec]

- **Purpose:** Request link, set new password (AUTH-S09/S10/S11).
  **Entry:** AUTH-003 forgot, reset email link, recovery AUTH-008.
- **Interactions:** enter email, generic confirmation, new password with
  repeat/strength/visibility, submit.
- **Decisions:** Registered or not? → identical AUTH-S10 confirmation; email
  sent only where eligible. Token invalid/expired/reused? → AUTH-S07,
  request new link. Weak/mismatched password? → inline errors, token usable
  only within approved lifetime/attempts (OD-AUTH-09). Success? → snackbar,
  other sessions invalidated, credentials-changed email, redirect AUTH-003.
- **States:** request, sent-generic, reset form, done, dead link, throttled,
  error. **Exits:** AUTH-003/008/001. **Acceptance:** no enumeration at any step.

## AUTH-006 — Invitation acceptance [Full spec]

- **Purpose/role:** Employer member, verifier, admin, support (AUTH-S05).
  **Entry:** invite link only; role and scope set by inviter.
- **Interactions:** view inviting context (safely scoped), register or sign
  in with invited email, set credentials, MFA enrolment if OD-UF-01 requires
  → AUTH-007, land in inviting context (EMP-002/VER-001/ADM-001/ADM-003).
- **Decisions:** Invite invalid/expired/revoked/used? → generic AUTH-S07,
  ask inviter to reissue, no org details leaked. Email mismatch? → must use
  invited email or reissue; invited role never granted to another address.
  Existing account? → AUTH-003 with invite context preserved. Self-elevation
  attempt? → impossible in flow; role comes from invite record.
- **States:** pending, mismatch, dead link, accepted, error/retry.
  **Exits:** role home, AUTH-003/001. **Rules:** BR-SEC-01, BR-EMP-05.

## AUTH-007 — MFA enrolment & step-up challenge [Outline — OD-UF-01]

- **Purpose:** Second factor for privileged/packet-viewing roles
  (AUTH-S23). Outline pending OD-UF-01 (mandatory for employer/verifier/
  admin proposed; candidate policy open).
- **Entry/exit:** AUTH-006 enrolment, AUTH-003 challenge, AUTH-S19 settings;
  success → AUTH-S22/S20, failure/exhaustion → AUTH-S17 throttle, recovery
  codes or AUTH-008 recovery. **Key states:** enrol, challenge, invalid,
  locked, recovery. MFA failure messages are generic; recovery never bypasses
  evidence/consent state.

## AUTH-008 — Session expired, account locked & recovery [Outline — OD-UF-01]

- **Purpose:** Re-authentication and lockout/recovery without data loss
  (AUTH-S13/S14/S15/S17/S19/S21 surfaces). Outline pending session/recovery
  policy (OD-AUTH-06/07/08).
- **Entry/exit:** session expiry from any screen, lockout from AUTH-003,
  lost-email/compromise from AUTH-003/005, logout confirmation, security
  settings, deactivate/delete. **Decisions:** Re-auth succeeds? → AUTH-S20
  safe return (unsafe destination ignored). Proofing sufficient? → AUTH-005
  reset; insufficient? → stay in recovery with options, no bypass. Logout
  confirmed? → session revoked → AUTH-001. Deletion confirmed after
  re-auth? → sessions revoked, confirmation sent, retention limits stated
  without invented terms (CAN-013). Unsaved work is preserved where safe and
  never auto-submitted/shared on re-auth.

## SYS-001 — Notifications inbox [Full spec]

- **Purpose/role:** All account roles. Verification events, RFIs, employer
  answers, answer-due reminders/escalations, consent/share events, vetting
  and appeal outcomes. **Entry:** nav, email link (auth required, safe return).
- **Interactions:** list/filter by type, open → owning screen (CAN-005/012,
  EMP-002/006, VER-001, ADM-002/004), mark read, notification preferences
  (channels/languages OD-UF-13; email + in-app proposed for pilot).
- **Decisions:** Notification about revoked/expired share or withdrawn
  application? → opens current state screen (SYS-004/CAN-012), never stale
  packet content. Employer overdue? → candidate notification is mandatory
  and honest (BR-EMP-03); employer reminder/escalation precedes deadline.
- **States:** loading, empty, unread/read, error (stale labelled).
  **Exits:** owning screens, settings. **Acceptance:** every state-changing
  decision in Batch 1 file 03 has a named notification or a stated reason
  none is sent (e.g. blocked people-search attempt); catalogue detail is a
  remaining gap (file 09).

## SYS-002 — Help & support request [Outline]

- **Purpose:** Contextual help creating an ADM-003 case. Outline.
- **Entry/exit:** any screen (context attached: screen ID, role, relevant
  item/application reference with user consent), AUTH-001 pre-account help
  without account data. **Key states:** compose, submitted with case
  reference, thread replies, resolved. Support never asks for passwords,
  codes, or evidence originals through this channel; recovery routes to
  AUTH-008 proofing.

## SYS-003 — Permission denied / not found / error / maintenance [Full spec]

- **Purpose/role:** All. Safe failure states. **Entry:** direct access
  without permission, missing resource, system failure, maintenance.
- **Interactions:** return to role home, retry (where safe/idempotent),
  support → SYS-002. No retry offered for permission denial.
- **Decisions:** Resource exists but not permitted vs does not exist? →
  identical response, no existence leak (packets, cases, other candidates).
  Session expired? → AUTH-008, not a generic error. Maintenance? → honest
  state, no data-loss claim beyond what is known.
- **States:** denied/not-found (merged), transient error, maintenance.
  **Exits:** AUTH-001/003, role home, SYS-002. **Acceptance:** error copy
  never exposes internals, other users, or security rules.

## SYS-004 — Share link invalid, expired, or revoked [Full spec]

- **Purpose/role:** Visitor/employer reaching a dead share; candidate proof
  that revocation/expiry work. **Entry:** share/application link after
  revocation, expiry (OD-UF-06), withdrawal, or employer removal.
- **Interactions:** sign-in route for legitimate employer users (AUTH-003,
  then EMP-005 current state), support → SYS-002. No packet content, section
  names, evidence labels, or candidate details are shown.
- **Decisions:** Revoked vs expired vs never-existed? → one generic message,
  no distinction leaked. Employer still has undecided application? →
  application state is WITHDRAWN_BY_CANDIDATE/CLOSED as applicable; no
  decision can be recorded from this screen.
- **States:** dead link only, plus maintenance SYS-003. **Exits:**
  AUTH-001/003, EMP-002 if signed in. **Rules:** BR-CONSENT-03/05.
  **Acceptance:** revocation in CAN-008 takes effect here immediately.
