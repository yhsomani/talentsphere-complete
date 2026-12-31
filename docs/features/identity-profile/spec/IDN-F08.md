# IDN-F08 Data export, correction and account deletion

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let people take, correct and remove their data themselves, and be able to prove that it was done |
| Users | Everyone; privacy staff for exceptions |
| User story | IDN-F08.U1 As a member I want a full export so that I can use my history elsewhere.<br>IDN-F08.U2 As a member I want to correct a wrong record held by an employer so that I am judged on facts.<br>IDN-F08.U3 As a leaver I want my account deleted, with time to change my mind |
| Preconditions | Signed in with step-up. No post-recovery hold for export or deletion |
| Trigger | Privacy centre |
| Main flow | Export: 1. Choose all data or chosen areas.<br>2. The system collects from every domain.<br>3. A notice says that it is ready.<br>4. Download with step-up.<br>Deletion: 5. The system shows what goes, what stays and why, and duties to settle.<br>6. The person can export first, types DELETE and confirms with step-up.<br>7. The account is hidden, sessions end and the grace period starts.<br>8. After 14 days every domain erases and confirms.<br>9. A last message states completion and any kept records |
| Alternative flows | Correction of own fields: edited directly in the owning screen.<br>Correction of a record owned by an organization or issuer: a request goes to the owner, who answers within 30 days (config) with accept or refuse and a reason; the person can take it to TRS-F10.<br>Cancel deletion in the grace period: everything returns as it was.<br>Nominee: the person names someone and chooses whether they may ask for closing, export or both after death or incapacity. The nominee asks without an account through the public form (TRS-P61); two staff members check the proof before anything happens; the nominee gets no sign-in and no message text.<br>Objection to a use: handled as a request to TRS-F10 |
| Result (postconditions) | Request stored with a dated trail; file available or data erased; kept items listed |
| Rules (IDs) | IDN-B09, IDN-B14, IDN-B31, IDN-B32, IDN-B33, IDN-B44 |
| Input | Kind, areas, reason (optional), confirmation text, nominee contact |
| Output | ZIP with JSON and readable HTML, CSV for tables, original files; status page |
| Permissions | `identity.data_request.create` for the person; a guardian or the teen for a teen's account; no other adult for an adult (access control section 3.1); `identity.data_request.manage` for `staff_privacy` |
| Validation | One open export and one open deletion at a time. Confirmation text is exact |
| Errors (user-visible outcome) | Duty open: "You are the only owner of Acme Ltd. Choose a new owner or close it first." with the action.<br>A domain fails to export: the file names the missing part and a new try follows |
| Edge cases | Legal hold: held records stay, access is restricted, and the person is told unless the law forbids it. Active applications: the employer sees "Paused by the candidate" during the grace period, and they are withdrawn when it ends. Messages stay for the other people under "Former member". A new registration with the same contact after erasure is a new account. Erasure is applied again after any restore from a backup. A correction of an organization's record goes to the organization's owner, by support ticket until a queue and a screen exist. |
| Depends on | IDN-F07, PLT-F06; from R1, the staff work queue in TRS-F10 |
| Integrations (INT and event IDs) | INT-36, INT-40; produces IDN-V03, IDN-V04 |
| Screens / Data / API (IDs) | IDN-S15, IDN-S16, IDN-S24 / IDN-E01, IDN-E11 / IDN-P53, IDN-P54, IDN-P55, IDN-P56, IDN-P57, IDN-P58, IDN-P59, IDN-P90, IDN-P91 |

| ID | The system must |
| --- | --- |
| IDN-F08.R1 | Prepare an export within 72 hours, keep it for 7 days, and give each download link a life of 15 minutes |
| IDN-F08.R2 | Leave out other people's private data, hidden reviewer names, security secrets and integrity detection rules, and say that they were left out |
| IDN-F08.R3 | Show before confirmation each category that is erased, made anonymous or kept, with the reason and the end date of what is kept |
| IDN-F08.R4 | Hide the account from search, profile pages and new contact within 10 seconds of the deletion request |
| IDN-F08.R5 | Restore the earlier state in full when deletion is cancelled during the grace period |
| IDN-F08.R6 | Track a confirmation from each domain, repeat the order daily while one is missing, and alert privacy staff 5 days after the erasure order |
| IDN-F08.R7 | Mark erasure complete only when every domain has confirmed, within 30 days after the person confirmed the request |
| IDN-F08.R8 | Refer a deletion blocked by an unsettled duty for 30 days to `staff_privacy` with the duty named. Within 5 working days (config) of the referral staff name the end date or approve erasure of everything the duty does not need, and the person sees the reason and end date |
| IDN-F08.R9 | Keep a record of the finished request without contact details for 24 months |
| IDN-F08.R10 | Pass a correction request to the record's owner within 1 hour and show the person the answer and its reason |
| IDN-F08.R11 | Store what each nominee may ask for (closing, export or both), accept the nominee's request without an account, act only after two staff members have checked the proof, refuse what was not allowed and offer what was, and give the nominee no sign-in and no message text (proof accepted: pending counsel confirmation) |
| IDN-F08.R12 | Offer pause: hide the profile, stop new messages and invitations and optional notices, keep everything, keep running obligations, and resume on the next confirmed request (GAP-505) |
| IDN-F08.R13 | At R0 handle deletion exceptions and referrals of IDN-F08.R8 through a support ticket to `staff_privacy`; the TRS-F10 queue extends this from R1 (GAP-518) |
| IDN-F08.R14 | After counsel confirms VAL-007, and not before, close an account unused for that period through the deletion path, with `security` notices 60 and 30 days before; a sign-in stops it. A hold, money owed or held, a running obligation or being the only owner of an organization stops the closure (CF-20) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F08.A1 | Given data in every built domain, when a full export is made, then it holds one section per domain and opens without the platform | IDN-F08.T1 | integration |
| IDN-F08.A2 | Given a deletion on day 0, when the owner signs in on day 10 and keeps the account, then profile, memberships and applications are as before | IDN-F08.T2 | E2E |
| IDN-F08.A3 | Given one domain does not confirm, when 5 days have passed since IDN-V04, then the request is still `in_progress` and privacy staff are alerted | IDN-F08.T3 | integration |
| IDN-F08.A4 | Given a sole owner, when deletion is asked, then the state is `action_needed` and the grace period has not started | IDN-F08.T4 | API |
| IDN-F08.A5 | Given an export link from yesterday, when it is opened by someone else, then the file is not served | IDN-F08.T5 | security |
| IDN-F08.A6 | Given a legal hold on two messages, when erasure runs, then only those two messages remain and are restricted | IDN-F08.T6 | integration |
| IDN-F08.A7 | Given deletion was requested twice at the same time, when both run, then one request exists | IDN-F08.T7 | API |
| IDN-F08.A8 | Given a wrong job title held by an employer, when the person asks for a correction and the employer refuses, then the person sees the reason and a way to take it to privacy staff | IDN-F08.T8 | integration |
| IDN-F08.A9 | Given a nominee allowed only to close, when they ask for an export, then it is refused and closing is offered | IDN-F08.T9 | security |
| IDN-F08.A10 | Given a payout dispute open for 30 days, when staff approve partial erasure, then only the named payment records stay and the person sees the reason and end date | IDN-F08.T10 | integration |
| IDN-F08.A11 | Given an active account, when the person pauses it, then others cannot find or message it and resuming restores it | IDN-F08.T11 | E2E |
| IDN-F08.A12 | Given an R0 deletion blocked for 30 days, when the daily job runs, then a support ticket with the duty named reaches staff_privacy | IDN-F08.T12 | integration |
| IDN-F08.A13 | Given VAL-007 is not confirmed, or a hold or held money exists, when the weekly job runs, then no unused account is closed | IDN-F08.T13 | integration |
