# Authentication and Account Lifecycle Flow (PROPOSED)

Adapted from the reference "App Login User Flow" image to TalentSphere
invariants. **Not approved by this document:** social login, age-assurance
method, employer self-registration vs approval-only, MFA, recovery proofing,
session duration, deletion policy (open decisions at end).

**Invariants:** candidates 18+ only; authentication proves identity, never
evidence status; no response reveals whether an email is registered
(no account enumeration); invite role is set by inviter, never self-elevated;
a social-provider email match never auto-merges an existing account.

Auth sub-interfaces (`AUTH-S##`) nest under canonical screens (file 01):
S01 entry→AUTH-001, S02 role selection→AUTH-002, S03/S04 registration→AUTH-002,
S05 invite→AUTH-006, S06 verification pending→AUTH-004, S07 dead link→SYS-004,
S08 login→AUTH-003, S09/S10/S11 forgot/reset→AUTH-005, S12 social consent→
AUTH-002/003 (PROPOSED), S13 session expired→AUTH-008, S14 logout→AUTH-008,
S15 recovery→AUTH-008, S16 under-18→CAN-001, S17 rate-limited→AUTH-008,
S18 account linking→AUTH-003, S19 security settings→CAN-013/EMP-008,
S20 post-auth router, S21 deactivate/delete→CAN-013, S22 login-confirmation
popup, S23 MFA challenge→AUTH-007 (PROPOSED).

```mermaid
flowchart TD
    START([App entry, deep link, email link, protected screen]) --> ROUTER{Valid session<br/>and active account?}
    ROUTER -->|Yes| S20[AUTH-S20 Post-auth router<br/>safe last-interaction screen]
    ROUTER -->|No| S01[AUTH-S01 Entry<br/>Create account / Sign in / Invite]
    S01 -->|New user| S02[AUTH-S02 Role selection<br/>Candidate 18+ or Employer]
    S01 -->|Returning| S08[AUTH-S08 Login]
    S01 -->|Invite link| S05[AUTH-S05 Invite acceptance]
    S01 -->|Verification link| VT{Token valid, unused,<br/>unexpired?}
    S01 -->|Reset link| RT{Token valid, unused,<br/>unexpired?}
    S01 -->|Social login PROPOSED| SE{Social approved<br/>and enabled?}
    S02 -->|Candidate| S03[AUTH-S03 Candidate registration<br/>name, email, password strength/visibility,<br/>18+ attestation, terms, optional comms consent]
    S02 -->|Employer| S04[AUTH-S04 Employer registration<br/>work email, organisation<br/>self-serve vs approval PROPOSED]
    S03 --> CV{Form valid?}
    CV -->|No, inline errors| S03
    CV -->|Yes| AGE{Candidate 18+?}
    AGE -->|No| S16[AUTH-S16 Under-18 ineligibility<br/>no account created, minimal data retained]
    S16 -->|Correct entry error| S03
    S16 -->|Exit| S01
    AGE -->|Yes| S06[AUTH-S06 Check your inbox<br/>generic whether new or already registered<br/>snackbar: verification sent]
    S04 --> EV{Form valid?}
    EV -->|No| S04
    EV -->|Yes| S06
    S06 -.-> VE[/System email: verification link<br/>or existing-account notice/]
    S06 -->|Resend| RL{Within rate limits?}
    RL -->|No| S17[AUTH-S17 Too many attempts<br/>retry time, no enumeration]
    RL -->|Yes| S06
    VT -->|No| S07[AUTH-S07 Link unavailable<br/>generic invalid/expired/reused]
    VT -->|Yes| VER[Email verified<br/>signup-confirmation email]
    VER -->|Redirect, auto-login PROPOSED| S08
    S07 -->|Request replacement| S06
    S07 -->|Return| S01
    S05 --> IT{Invite valid, unexpired,<br/>for this email?}
    IT -->|No| S07
    IT -->|Yes, account exists| S08
    IT -->|Yes, no account| S04
    SE -->|No| S01
    SE -->|Yes| S12[AUTH-S12 Provider consent PROPOSED<br/>external redirect, permission screen]
    S12 --> SC{Consent granted and<br/>provider email verified?}
    SC -->|No| S08
    SC -->|Yes, identity linked| S20
    SC -->|Yes, email matches unlinked account| S18[AUTH-S18 Linking resolution<br/>authenticate existing account first<br/>never auto-merge]
    SC -->|Yes, new identity| S02
    S18 --> S08
    S08 --> LV{Form complete/valid?}
    LV -->|No| S08
    LV -->|Yes| CRED{Credentials correct?<br/>internal check only}
    CRED -->|No| LF[AUTH-S08 generic error<br/>email or password incorrect<br/>forgot-password shown]
    LF --> S08
    CRED -->|Yes| EO{Email verified?}
    EO -->|No| S06
    EO -->|Yes| ACT{Account active,<br/>not locked?}
    ACT -->|No| S17
    ACT -->|Yes| MFA{MFA enabled? PROPOSED}
    MFA -->|Yes| S23[AUTH-S23 MFA challenge]
    MFA -->|No| S22[AUTH-S22 Popup: login<br/>confirmation with username]
    S23 -->|Valid| S22
    S23 -->|Invalid/exhausted| S17
    S22 --> S20
    S20 -->|Candidate| CH[CAN-002 or CAN-001 onboarding]
    S20 -->|Employer| EH[EMP-002 or EMP-001 setup]
    S20 -->|Verifier/Admin| VH[VER-001 / ADM-001]
    S08 -->|Forgot password| S09[AUTH-S09 Enter email]
    S09 -->|Format invalid| S09
    S09 -->|Valid| S10[AUTH-S10 Generic confirmation<br/>identical for registered/unregistered]
    S10 -.-> RE[/System email: reset link<br/>only where eligible account exists/]
    S10 --> S08
    RT -->|No| S07
    RT -->|Yes| S11[AUTH-S11 Reset password<br/>repeat, strength, visibility]
    S11 --> PV{Strong and repeated<br/>correctly?}
    PV -->|No| S11
    PV -->|Yes| RD[Reset complete, snackbar<br/>other sessions invalidated]
    RD -.-> PE[/System email: credentials changed/]
    RD --> S08
    CH -->|Session expires| S13[AUTH-S13 Session expired<br/>safe internal return only]
    EH -->|Session expires| S13
    S13 -->|Re-auth succeeds| S20
    S13 -->|Fails| S08
    CH --> S19[AUTH-S19 Security settings<br/>password/email, sessions, MFA PROPOSED]
    S19 -->|Log out| S14[AUTH-S14 Logout confirmation]
    S14 -->|Cancel| S19
    S14 -->|Confirm, session revoked| S01
    S08 -->|Lost email / compromised| S15[AUTH-S15 Recovery/support<br/>proofing PROPOSED]
    S15 -->|Proofing sufficient| S11
    S15 -->|Insufficient| S15
    S19 -->|Deactivate/delete| S21[AUTH-S21 Deactivate/delete<br/>retention policy PROPOSED]
    S21 -->|Not confirmed| S19
    S21 -->|Confirmed, sessions revoked| S01
```

## Exception and recovery table (abridged; full set is a Batch 2 gate)

| Case | User-visible response | Destination | Recovery |
|---|---|---|---|
| Invalid field | Inline error, non-sensitive values preserved, password never echoed | Same screen | Correct and resubmit |
| Under-18 | Explain 18+ launch rule; no account | AUTH-S16 | Fix entry error or exit |
| Duplicate email | Same generic "check your inbox" | AUTH-S06 | Private existing-account notice; sign in/reset |
| Verification not received | Generic delivery guidance, resend | AUTH-S06 | Wait/spam/resend within limits |
| Expired/reused link | Generic "link unavailable" | AUTH-S07 | Request replacement |
| Rate limit / lockout | Generic throttle + retry time | AUTH-S17 | Wait; reset; recovery only if genuine |
| Wrong credentials | "Email or password is incorrect" (not which) | AUTH-S08 | Retry / forgot / recovery |
| Unverified email, correct password | Verify before continuing | AUTH-S06 | Resend or original link |
| Reset enumeration attempt | Identical confirmation either way | AUTH-S10 | Eligible users follow email link |
| Invite expired/mismatched/used | Generic message, no org details leaked, no role granted | AUTH-S07/S05 | Inviter reissues to correct email |
| Social denied/unavailable/unverified email | Generic failure + email alternative | AUTH-S08 | Email login; never create/link on unverified claim |
| Social email matches account | Authenticate existing account before linking | AUTH-S18 | Link in security settings only |
| Session expiry / unsafe return URL | Re-authenticate; unsafe destination ignored | AUTH-S13/S20 | Return to safe internal screen or role home |
| Network timeout, outcome unknown | Generic retry; never claim success/failure | Current screen | Idempotent retry or inbox-check path |
| Lost email / compromise | Controlled recovery, no auth bypass | AUTH-S15 | Approved proofing (PROPOSED); reset + revoke sessions |
| MFA failure (if approved) | Generic error, throttle after limit | AUTH-S23/S17 | Retry, recovery method, AUTH-S15 |
| Deletion blocked | Explain available state, invent no retention terms | AUTH-S19/S21 | Re-authenticate or support |

## Open decisions

OD-AUTH-01 social login offered/providers/data imported · OD-AUTH-02 18+
assurance method with minimal data · OD-AUTH-03 employer self-register vs
approval/invite-only · OD-AUTH-04 auto-login after verification · OD-AUTH-05
MFA mandatory/optional/role-specific · OD-AUTH-06 recovery proofing standard ·
OD-AUTH-07 session lifetime/remember-me/concurrent sessions · OD-AUTH-08
deactivation/deletion/retention/evidence handling · OD-AUTH-09 password and
lockout policy · OD-AUTH-10 phone collection timing. These consolidate into
OD-UF-01/02 in file 04; neither set is approved.
