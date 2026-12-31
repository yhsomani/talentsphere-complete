# REC-F07 Offers and acceptance

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A clear, approved offer that only the candidate can accept |
| Users | `recruiter`, `hiring_manager`, approvers, candidates |
| User story | REC-F07.U1 As a recruiter I prepare an offer from job data and get it approved.<br>REC-F07.U2 As a candidate I read all terms, ask for changes and accept in my own time.<br>REC-F07.U3 As an employer I know which version is valid |
| Preconditions | Decision "Prepare offer" |
| Trigger | "Prepare offer" |
| Main flow | 1. The recruiter completes pay, components, start date, place, type, probation, benefits, conditions and answer date, and attaches the letter.<br>2. Differences from the post are marked.<br>3. The approver decides with step-up.<br>4. The offer is sent; the candidate reads it in the product.<br>5. The candidate accepts with step-up, declines, or asks for a change.<br>6. Acceptance gives both sides a dated copy |
| Alternative flows | Change asked: the open offer stays valid; the employer answers or sends a new version, which replaces it after approval.<br>Extension: the date moves later at once.<br>No answer: reminders 3 days and 1 day before the end, then `expired`.<br>Withdrawal and ending after acceptance: REC-B21.<br>Candidate changes mind after acceptance: they end it with an optional reason |
| Result | One accepted, declined or closed offer; the record is complete |
| Rules | REC-B17, REC-B18, REC-B19, REC-B20, REC-B21 |
| Input | Form REC-S11; candidate's answer in REC-S12 |
| Output | Versions, approval history, signed copy with time and account |
| Permissions | `recruitment.offer.prepare`, `recruitment.offer.read`, `recruitment.offer.approve`, `recruitment.offer.send`, `recruitment.offer.withdraw`, `recruitment.decision.record`, `recruitment.candidate.read_pay`; `recruitment.offer.accept` for the candidate |
| Validation | Pay not below the lower bound of the post version applied to, unless the candidate agreed in writing in the thread; answer date 3 to 60 days ahead; start date not in the past; no fee or deposit for the candidate |
| Errors | Expired: "This offer ended on 4 March. You can ask the employer to renew it."<br>Withdrawn while reading: the reason and the employer contact |
| Edge cases | Accept and withdraw at the same moment: one wins under a row lock, both see which.<br>Campus one-offer policy: a second acceptance is refused with that policy (INT-24).<br>Openings already filled: the sender is warned before sending.<br>Conditions such as background checks are listed with who pays (the employer) and by when |
| Depends on | REC-F06 |
| Integrations | INT-20, INT-22, INT-24; publishes REC-V03, REC-V04, REC-V06 |
| Screens / Data / API | REC-S11, REC-S12 / REC-E09 / REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36, REC-P37, REC-P38, REC-P71, REC-P72, REC-P77 |

The product records agreement to the offer. Whether that forms the employment contract depends on the letter and the law of the country; the page says so.

| ID | The system must |
| --- | --- |
| REC-F07.R1 | refuse approval by the person who prepared or last changed the offer |
| REC-F07.R2 | return an approved offer to `draft` when a term changes, and never change the terms of a sent version; after sending only a later answer date, condition states and the answer to a change request are added |
| REC-F07.R3 | accept only from the candidate's own session with step-up, and only the version that is open |
| REC-F07.R4 | let exactly one of accept, decline, withdraw, expire or replace succeed for a version |
| REC-F07.R5 | list the differences between versions, and between offer and post, in words |
| REC-F07.R6 | keep pay out of events, logs, notification text and lists for people without `recruitment.candidate.read_pay` |
| REC-F07.R7 | require a reason and a second person to end an accepted offer (except as in REC-F07.R9), and tell the candidate at once |
| REC-F07.R8 | expire an offer at the end of the stated day in the candidate's time zone |
| REC-F07.R9 | where the organization has only one active member, end an accepted offer after step-up with the record "No second person", 24 hours after the request (config), during which the person can cancel it, and tell the candidate at once when it takes effect |
| REC-F07.R10 | Let the candidate or the employer record "did not start" within 30 days (config) after the start date; the other side is told and can dispute it, and the filled count is corrected (GAP-464). A record by the employer needs a second person, or with one active member the 24 hour delay of REC-F07.R9. The offer becomes `ended` with reason `did_not_start`; a dispute goes to trust staff, only they or the recording side can take the record back, and the REC-B21 count is held until a disputed record is decided. An undisputed record never counts as a withdrawn offer |
| REC-F07.R11 | Give each offer condition the states open, met, not met and overdue, give the candidate 5 working days (config) to respond to "not met", and require a named person to decide the outcome with a reason (GAP-465). `overdue` is shown when the due date passed on an open condition. Only a decision "offer ends" permits withdrawal or ending for `condition_not_met` (REC-B21) |
| REC-F07.R12 | Apply the delegate and reminder rule of REC-F01 to an offer approval that waits (GAP-473) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F07.A1 | Given an approved offer / When it is sent and the candidate accepts with step-up / Then REC-V04 is published once, status is "Offer accepted" and both have the copy | REC-F07.T1 | E2E |
| REC-F07.A2 | Given the preparer is an approver / When they approve / Then the answer is 422 with REC-B17 | REC-F07.T2 | security |
| REC-F07.A3 | Given accept and withdraw arrive together / When both are processed / Then one succeeds and the other gets 409 with the result | REC-F07.T3 | integration |
| REC-F07.A4 | Given version 2 was sent / When the candidate accepts version 1 / Then the answer is 409 and version 2 is shown | REC-F07.T4 | API |
| REC-F07.A5 | Given a recruiter session / When it calls the accept operation / Then the answer is 404 | REC-F07.T5 | security |
| REC-F07.A6 | Given an offer with 4 days left / When the employer sets an earlier date / Then the answer is 422 with REC-B19 | REC-F07.T6 | unit |
| REC-F07.A7 | Given an organization with one member and an accepted offer / When the owner ends it with step-up / Then nothing changes for 24 hours, then the offer ends, the record says "No second person" and the candidate is told | REC-F07.T7 | integration |
| REC-F07.A8 | Given an accepted offer past its start date, when the employer records did not start and a second person confirms, then the candidate is told and the requisition count drops by one | REC-F07.T8 | integration |
| REC-F07.A9 | Given an overdue condition, when the employer marks it not met, then the candidate can respond before a named person decides | REC-F07.T9 | integration |
| REC-F07.A10 | Given an offer approval waiting 3 working days, when the reminder job runs, then the approver is reminded and after 7 days the next level is asked | REC-F07.T10 | integration |
| REC-F07.A11 | Given a candidate recorded as not started, when the candidate disputes it, then both statements show, trust staff are asked to decide and the employer is told | REC-F07.T11 | integration |
