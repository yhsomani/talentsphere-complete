# TRS-F01 Reporting and blocking

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Reporting must take less than a minute and must not ask the reporter to know the policy. The form shows three to eight reasons that fit the subject, in plain words, and maps them to the reason codes above.

| Aspect | Specification |
| --- | --- |
| Objective | Let anyone stop unwanted contact at once and tell the platform about harm |
| Users | Everyone, including people without an account who see public content |
| User story | TRS-F01.U1 As a job seeker, I report a post that asks me for a fee, so that others are not cheated.<br>TRS-F01.U2 As any member, I block a person in one step, so that contact stops now.<br>TRS-F01.U3 As a reporter, I see what happened to my report.<br>TRS-F01.U4 As a person who is not a member, I report a page that pretends to be me. |
| Preconditions | The subject is visible to the reporter, or its public link is known |
| Trigger | "Report" or "Block" in the menu of any content, profile, message, job, organization, review, event, file or room |
| Main flow | 1. The person chooses "Report".<br>2. The dialog shows the subject and reasons that fit its type.<br>3. The person picks one, adds up to 1,000 characters and up to 5 files, and may choose which messages of a thread to include.<br>4. The system preserves the evidence and shows the reference, the expected time and what happens next.<br>5. It offers "Block this person" and, for danger, local emergency and help lines.<br>6. The report joins or opens a case. |
| Alternative flows | a. **Block only:** one confirmation, then immediate effect.<br>b. **Without account:** name and a verified email are asked, with a short challenge against robots.<br>c. **For someone else:** the reporter states the relation.<br>d. **Withdraw:** the reporter withdraws; an S0 or S1 case continues. |
| Result (postconditions) | Report stored; evidence preserved; case linked; automatic step applied; contact stopped if blocked |
| Rules (IDs) | TRS-B02, TRS-B03, TRS-B04, TRS-B05, TRS-B27, TRS-B28, TRS-B30 |
| Input | Subject, reason, details, chosen evidence, contact (if no account), block choice |
| Output | Reference, target time, status in "My reports" |
| Permissions | `trust.report.create`; public operation for public subjects |
| Validation | Reason required; text required for `other` (at least 20 characters); one open report for each person, subject and reason |
| Errors (user-visible outcome) | Subject already removed: "This has already been removed. We kept your report." Duplicate: the existing report is shown. Offline: the report is kept on the device and sent later. |
| Edge cases | Author deletes content during the report; the subject is in a private community; reporter and reported are in the same running interview; reporter is under 18 (contact by an adult is at least S1); mass reporting |
| Depends on | IDN-F02 |
| Integrations (INT and event IDs) | INT-35, INT-40; consumes SOC-V02, MSG-V01; the block is stored by SOC as SOC-E03 and announced by SOC-V03. The block record is needed from R1, before the rest of SOC-F01 |
| Screens / Data / API (IDs) | TRS-S01, TRS-S02 / TRS-E01, TRS-E02 / TRS-P01, TRS-P02, TRS-P03, TRS-P12 |

| ID | The system must |
| --- | --- |
| TRS-F01.R1 | Offer "Report" within two steps from every item that a person other than the viewer created |
| TRS-F01.R2 | Show only reasons that fit the subject type, in the viewer's language, each with one example |
| TRS-F01.R3 | Store the report, its evidence snapshot and its case link in one transaction, and answer within 2 seconds (95th percentile target) |
| TRS-F01.R4 | Apply the automatic protective step of the reason within 60 seconds and record it as a temporary action with an end time |
| TRS-F01.R5 | Never include the reporter, or any detail that only the reporter could know, in a notice to the reported person |
| TRS-F01.R6 | Stop all contact listed in TRS-B27 within 5 seconds of a block, on every signed-in device |
| TRS-F01.R7 | Show each reporter whether the report is received, being reviewed or decided, with the outcome in general words ("We removed it", "We found no violation") |
| TRS-F01.R8 | Accept a public report without an account after the email is confirmed by a code, at most 5 a day for each address (config) |
| TRS-F01.R9 | Own person-level block and mute in R1: a block follows TRS-B27, and mute hides content without telling the other person; SOC-F07 and COM features use this block and do not define another (GAP-519) |
| TRS-F01.R10 | Show a reporter a question put to them in "My reports" with an answer form and its due time, without showing anything about the reported person (CF-39) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F01.A1 | Given a job post, when a job seeker reports `job_scam`, then a case with severity S1 exists, the post version is preserved and the reporter sees a reference and "within 24 hours" | TRS-F01.T1 | E2E |
| TRS-F01.A2 | Given a reported post, when its author deletes it a second later, then the case still shows the reported version | TRS-F01.T2 | integration |
| TRS-F01.A3 | Given two people in a conversation, when one blocks the other, then a message sent 5 seconds later is refused and the sender sees only "Message not delivered" | TRS-F01.T3 | API |
| TRS-F01.A4 | Given 40 reports by different accounts on one post, when they arrive within an hour, then one case holds all 40 and nothing is removed because of the number | TRS-F01.T4 | integration |
| TRS-F01.A5 | Given a person with an open report, when they send the same report again, then no second report is stored and the first is shown | TRS-F01.T5 | API |
| TRS-F01.A6 | Given a notice about removed content, when the reported person reads it or calls the API, then no response field identifies a reporter | TRS-F01.T6 | security |
| TRS-F01.A7 | Given a keyboard and a screen reader, when a person opens, completes and closes the report dialog, then focus returns to the menu that opened it and the result is announced | TRS-F01.T7 | accessibility |
| TRS-F01.A8 | Given an R1 account, when the person blocks another, then contact stops without any R3 feature | TRS-F01.T8 | security |
| TRS-F01.A9 | Given a question to the reporter, when they open "My reports" and answer in time, then the answer is on the case and the question shows as answered | TRS-F01.T9 | E2E |
