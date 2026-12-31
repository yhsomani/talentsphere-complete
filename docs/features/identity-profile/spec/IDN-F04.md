# IDN-F04 Account recovery

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Recovery is slow on purpose when proof is thin. A proof is one of: control of a proved contact, a recovery code, a passkey or authenticator still held, or a repeat of an identity check made earlier under CRD-F05. Email and phone count as two proofs. Two email addresses count as one.

| Aspect | Specification |
| --- | --- |
| Objective | Give the owner a way back that an attacker cannot use faster than the owner can stop it |
| Users | People who cannot sign in |
| User story | IDN-F04.U1 As a member who lost a phone I want to use a recovery code so that I get in now.<br>IDN-F04.U2 As an owner under attack I want to cancel someone else's recovery so that they fail |
| Preconditions | None. The visitor may not be signed in |
| Trigger | "I can't sign in", or a locked account |
| Main flow | 1. The person enters a contact.<br>2. The system gives a neutral answer and sends a code if an account matches.<br>3. The person proves the contact and is asked for a second proof.<br>4. With two proofs they set a new passkey or password.<br>5. All sessions and old passwords end, every contact is told, and the 72-hour hold begins |
| Alternative flows | Forgotten password only: a one-time reset link (IDN-F04.R9) sets a new password and leaves second factors as they are.<br>One proof: the wait starts, all contacts are told at the start, at half time and at the end, and each message has "Cancel".<br>Second proof found during the wait: recovery continues at once.<br>No proof: a person with an earlier identity check can repeat it and ask for a review by two staff members; for anyone else the page explains that the account cannot be recovered and offers registration.<br>Staff account: recovery is not self-service; two holders of `identity.staff_role.manage` approve a new enrolment under TRS-F06 |
| Result (postconditions) | New sign-in method, no old sessions, hold in place, audit entry |
| Rules (IDs) | IDN-B05, IDN-B07, IDN-B12, IDN-B13, IDN-B14, IDN-B42, IDN-B44 |
| Input | Contact, code, second proof, new method |
| Output | Request state and the time it becomes ready |
| Permissions | None to start. Cancelling needs a link from a notice or a signed-in session |
| Validation | One open request per account. A work email removed by its organization is not a proof |
| Errors (user-visible outcome) | Not enough proof: "We need one more proof, or you can wait until 12 January, 10:30."<br>Cancelled: "This recovery was stopped by the account's owner." |
| Edge cases | Attacker and owner both hold a contact: any cancel wins, and a second cancelled request in 30 days makes every request in the next 30 days need two proofs. Person dies or is incapable: handled by the nominee process in IDN-F08. Phone number reassigned by the carrier: SMS alone gives only one proof, so the wait applies |
| Depends on | IDN-F02, CRD-F05 for the identity-check proof from R2 |
| Integrations (INT and event IDs) | INT-40; produces IDN-V07 |
| Screens / Data / API (IDs) | IDN-S05 / IDN-E03, IDN-E05, IDN-E14, IDN-E16 / IDN-P27, IDN-P28, IDN-P29, IDN-P30, IDN-P83, IDN-P96, IDN-P97 |

| ID | The system must |
| --- | --- |
| IDN-F04.R1 | Give the same answer whether or not the contact matches an account |
| IDN-F04.R2 | Allow recovery at once only with two proofs of different kinds, at least one of which is not a contact |
| IDN-F04.R3 | With one proof, wait 72 hours, or 7 days for an `org_owner` or a person with an active payout account |
| IDN-F04.R4 | Notify every proved contact at the start, midway and at the end of a wait, each time with a one-step cancel link |
| IDN-F04.R5 | End all sessions and remove the password and any factor the person marks as lost when recovery completes |
| IDN-F04.R6 | Refuse the actions in IDN-B14 for 72 hours after completion and show the end time |
| IDN-F04.R7 | Provide no staff function that changes a sign-in method, contact or waiting time |
| IDN-F04.R8 | Require two proofs for every new request for 30 days after two cancelled requests |
| IDN-F04.R9 | Offer password reset by one-time link (OD-A23) under security specification section 8.1 and CTL-73: 256-bit token stored only as a digest, 30 minutes (config, at most 60) and single use, the same answer for every account, abuse limits, all sessions ended, notices and audit, and no second factor enrolled, removed or bypassed. For an account with no second factor the IDN-B14 hold starts after the reset. Staff accounts, organization owners and people with payouts get the same neutral answer and no link |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F04.A1 | Given a proved email and a valid recovery code, when both are given, then a new passkey can be set at once and old sessions fail | IDN-F04.T1 | E2E |
| IDN-F04.A2 | Given only a proved phone, when recovery starts, then it is `waiting` for 72 hours and the email address receives a notice with a cancel link | IDN-F04.T2 | integration |
| IDN-F04.A3 | Given a waiting request, when the cancel link is used, then the request is `cancelled` and cannot complete | IDN-F04.T3 | security |
| IDN-F04.A4 | Given a recovery completed 1 hour ago, when payout details are changed, then the change is refused with the time the hold ends | IDN-F04.T4 | API |
| IDN-F04.A5 | Given a support agent with full support permissions, when every staff operation is listed and tried, then none changes a sign-in method or a wait | IDN-F04.T5 | security |
| IDN-F04.A6 | Given an unknown contact, when recovery is asked, then text and response-time band equal those for a known contact | IDN-F04.T6 | security |
| IDN-F04.A7 | Given a used or expired reset link, when it is opened and a password is sent, then nothing changes and the same safe message is shown | IDN-F04.T7 | security |
| IDN-F04.A8 | Given an account with a second factor, when the password is reset by link, then all sessions end and the next sign-in still asks for the second factor | IDN-F04.T8 | security |
| IDN-F04.A9 | Given an organization owner or a staff account, when a reset link is asked, then the answer is the same as for anyone and no link is sent | IDN-F04.T9 | security |
