# TRS-F03 Appeals

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Correct wrong decisions, by a person who did not take them |
| Users | Person or organization affected; reporter of an S0 or S1 matter closed as "no violation"; appeal reviewers |
| User story | TRS-F03.U1 As a person whose post was removed, I explain why it was right and get a second look.<br>TRS-F03.U2 As a reviewer, I judge the case fresh and see the first reasoning only after I have formed a view.<br>TRS-F03.U3 As a reporter of a serious matter, I ask for a second look when nothing was done. |
| Preconditions | An action, a closed S0 or S1 report, or a rejected or revoked organization verification, not older than 30 days |
| Trigger | "Appeal" in the notice or in "My reports and decisions" |
| Main flow | 1. The person reads the decision and the facts used.<br>2. They write up to 3,000 characters and add up to 10 files.<br>3. The appeal goes to a reviewer who has no part in the case and reads the language or gets a labelled translation.<br>4. The reviewer sees the evidence and the appeal, records a provisional view, then sees the first decision.<br>5. They uphold, change or reverse, with reasons.<br>6. A reversal restores content, access and counts, and removes the mark. |
| Alternative flows | a. **Suspended person:** sign-in opens a restricted area where appeal, export and support work.<br>b. **Banned person:** a signed link in the email opens the appeal without sign-in for 30 days.<br>c. **New facts after the window:** a trust analyst can reopen the case.<br>d. **Outcome cannot be restored** (an event has passed): the notice says what was lost, and support offers what policy allows. |
| Result (postconditions) | Appeal decided once; action upheld, changed or reversed; statistics updated |
| Rules (IDs) | TRS-B06, TRS-B09, TRS-B12 |
| Input | Statement, files, choice of language |
| Output | Answer with reasons and any external route that applies |
| Permissions | `trust.appeal.create` for the affected person or in the affected organization; `trust.appeal.decide` for the answer |
| Validation | One appeal for each action and party; statement at least 20 characters |
| Errors (user-visible outcome) | Too late: the date on which the window ended and the route for new facts. Already appealed: the current status. |
| Edge cases | The action ends before the answer (the appeal continues, since the mark matters); all reviewers took part (a `staff_platform_admin` appoints another person); account erased (the appeal closes as withdrawn) |
| Depends on | TRS-F02 |
| Integrations (INT and event IDs) | INT-35, INT-40; produces TRS-V02 |
| Screens / Data / API (IDs) | TRS-S02, TRS-S03, TRS-S06 / TRS-E03, TRS-E04 / TRS-P05, TRS-P06, TRS-P14, TRS-P15 |

| ID | The system must |
| --- | --- |
| TRS-F03.R1 | Offer the appeal in every notice of an action other than `no_violation` and `educate`, and keep it usable while the account is suspended or banned |
| TRS-F03.R2 | Assign only reviewers who neither decided, approved nor quality-checked the case |
| TRS-F03.R3 | Hide the first decision's reasoning until the reviewer has recorded a provisional view |
| TRS-F03.R4 | Restore everything that the action changed within 10 minutes of a reversal, or list what cannot be restored |
| TRS-F03.R5 | Show the target date from the first moment and tell the person before it is missed, with a new date |
| TRS-F03.R6 | Report the reversal rate by reason, language and action type to the quality view |
| TRS-F03.R7 | Offer "Add proof" or "Ask for review" on every automatic hold, state a target of 1 working day (config) and tell the person the outcome (GAP-451) |
| TRS-F03.R8 | Name the rule in the notice when a job post or employer review is refused before publishing, record it as a moderation action `refuse_publication` that the appeal (TRS-E04) names, and allow an appeal to a different reviewer (GAP-471) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F03.A1 | Given a removed post, when the author appeals and the reviewer reverses, then the post, its comments and its place in search return and the warning no longer counts | TRS-F03.T1 | E2E |
| TRS-F03.A2 | Given the moderator who decided a case, when appeals are assigned, then that person is never offered it and a direct call is refused | TRS-F03.T2 | security |
| TRS-F03.A3 | Given a banned person, when they open the signed link within 30 days, then they can appeal and reach nothing else | TRS-F03.T3 | security |
| TRS-F03.A4 | Given an appeal already sent, when a second is sent for the same action, then it is refused and the first is shown | TRS-F03.T4 | API |
| TRS-F03.A5 | Given an appeal near its target date, when 80% of the time has passed, then the lead is alerted, and on delay the person gets a new date | TRS-F03.T5 | integration |
| TRS-F03.A6 | Given an automatic hold, when the person asks for review, then a case exists with a target time and the outcome is sent | TRS-F03.T6 | E2E |
| TRS-F03.A7 | Given a refused employer review, when the author appeals, then a reviewer other than the first decides | TRS-F03.T7 | security |
