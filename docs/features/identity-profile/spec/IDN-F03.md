# IDN-F03 Account security

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make a stolen password insufficient, ask for fresh proof before harmful actions, and tell the owner when something unusual happens |
| Users | Everyone; two-step sign-in is mandatory for the roles in IDN-B10 |
| User story | IDN-F03.U1 As a member I want a second factor so that a leaked password does not cost me my account.<br>IDN-F03.U2 As a member I want an alert I can answer with "This wasn't me" so that I can act at once.<br>IDN-F03.U3 As an organization owner I want two-step sign-in to be required so that one weak account does not expose candidates.<br>IDN-F03.U4 As a person with two accounts I want to join them so that my record is in one place |
| Preconditions | Signed in |
| Trigger | Security settings, a duty that requires two-step sign-in, a `+SU` operation, or a risk event |
| Main flow | 1. The person opens security settings and sees methods, contacts and gaps in order of risk.<br>2. They add a passkey or an authenticator app and prove it once.<br>3. The system shows 10 single-use recovery codes and asks the person to confirm that they were stored.<br>4. Two-step sign-in turns on.<br>5. Later, a sensitive action asks for step-up and then continues where it stopped |
| Alternative flows | Alert answered "This wasn't me": the account is `locked`, all sessions end and recovery starts.<br>Alert answered "Yes, me": the event is marked confirmed.<br>Duty begins: a banner shows the days left; after the grace period the organization context is closed until two-step sign-in is on, while the personal context works.<br>Duplicate account: the person proves the second account on IDN-S08, chooses the account to keep and sees what moves |
| Result (postconditions) | Factors changed; other sessions ended where required; security event stored; owner told |
| Rules (IDs) | IDN-B08, IDN-B09, IDN-B10, IDN-B11, IDN-B15, IDN-B16, IDN-B17, IDN-B18, IDN-B44 |
| Input | Factor type and proof, contact, alert answer, second account proof |
| Output | Factor list, recovery codes shown once, sign-in history |
| Permissions | `identity.security.manage` on the own account. Organizations see only whether a member meets their policy, never the factors |
| Validation | Authenticator code accepted within one 30-second step either side and never twice. A new factor must be proved before it counts |
| Errors (user-visible outcome) | Last personal method: "Add another way to sign in before you remove this one."<br>Contact in use: "This can't be added. If it's yours, sign in to that account to join them." This text is shown only after control of the contact is proved |
| Edge cases | Step-up expires during a long form: the form is kept and proof is asked again. A shared family phone cannot be the proved phone of two accounts. A contact change during the post-recovery hold is refused with the end time |
| Depends on | IDN-F02 |
| Integrations (INT and event IDs) | INT-62, INT-40; produces IDN-V07; consumes PLT-V02 to mark a contact unreachable |
| Screens / Data / API (IDs) | IDN-S04, IDN-S06, IDN-S07, IDN-S08 / IDN-E02, IDN-E03, IDN-E11, IDN-E14, IDN-E15 / IDN-P10, IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P21, IDN-P22, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P60, IDN-P88, IDN-P89 |

| ID | The system must |
| --- | --- |
| IDN-F03.R1 | Support passkeys and authenticator apps as second factors, and SMS only for non-staff and never as step-up for an action of sensitivity 4 |
| IDN-F03.R2 | Require step-up no older than 10 minutes for every action in IDN-B09 and resume the action without loss of input |
| IDN-F03.R3 | Show recovery codes once, store only their hashes, and cancel the old set when a new one is made |
| IDN-F03.R4 | Hand a notice to every proved contact to delivery within 2 minutes of a new device, changed factor, changed contact, recovery start, export or deletion request |
| IDN-F03.R5 | Lock the account and end all sessions when the owner answers "This wasn't me" |
| IDN-F03.R6 | Refuse removal of the last personal sign-in method or last proved personal contact |
| IDN-F03.R7 | Close an organization context to a person who misses the two-step deadline, and reopen it as soon as two-step sign-in is on |
| IDN-F03.R8 | Keep sign-in and security history visible to the owner for 180 days |
| IDN-F03.R9 | Join two accounts only after both are proved in the same browser session within 10 minutes, and list what will move and what will close. Every join, empty accounts included, opens a support ticket, waits for a second staff member and can be undone for 30 days |
| IDN-F03.R10 | Let an old contact reverse a contact change for 14 days by a link that locks the account and restores the old contact |
| IDN-F03.R11 | Lock an account that is deletion_scheduled or restricted when its owner reports "This wasn't me", pause any deletion timer, and return it to the earlier state after recovery (GAP-448) |
| IDN-F03.R12 | List remembered devices, let the person revoke one or all, and revoke all on password change, lock, recovery and factor removal (GAP-453) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F03.A1 | Given a session with a proof 11 minutes old, when an export is requested, then step-up is asked and the request continues after it | IDN-F03.T1 | E2E |
| IDN-F03.A2 | Given a new `org_admin` without two-step sign-in, when 7 days pass, then the organization context is closed with an enrolment link and the personal context works | IDN-F03.T2 | integration |
| IDN-F03.A3 | Given a new-device alert, when "This wasn't me" is chosen, then all sessions end and recovery starts within 60 seconds | IDN-F03.T3 | security |
| IDN-F03.A4 | Given a used recovery code, when it is entered again, then it is refused | IDN-F03.T4 | unit |
| IDN-F03.A5 | Given a provider identity that is not linked, when it is used to sign in, then nothing is linked and the person sees the same two choices, "Sign in and link" and "Create an account", whether or not an account has that email | IDN-F03.T5 | security |
| IDN-F03.A6 | Given a second account with one application, when the person proves both, then nothing moves yet and a staff merge request with a ticket is opened with both proofs | IDN-F03.T6 | integration |
| IDN-F03.A7 | Given one passkey and no other method, when its removal is tried, then it is refused and the passkey still works | IDN-F03.T7 | API |
| IDN-F03.A8 | Given a non-staff person whose only second factor is SMS, when they step up for a sensitivity-4 action, then SMS is refused and they are asked to add a passkey or an authenticator app | IDN-F03.T8 | security |
| IDN-F03.A9 | Given a second account that holds nothing, when the person proves both, then nothing moves until a second staff member approves, and the join can be undone for 30 days | IDN-F03.T9 | integration |
| IDN-F03.A10 | Given an account scheduled for deletion, when the owner locks it and recovers it, then it is deletion_scheduled again with the remaining time | IDN-F03.T10 | integration |
| IDN-F03.A11 | Given two remembered devices, when the password is changed, then both must pass the second factor again | IDN-F03.T11 | security |
| IDN-F03.A12 | Given two remembered devices, when the owner revokes one, then it must pass the second factor again and the other stays remembered | IDN-F03.T12 | API |
