# JOB-F06 Application tracking

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A candidate always knows the true state, the next step and who has to act |
| Users | Candidates |
| User story | JOB-F06.U1 As a candidate I see my real status in plain words and when to expect an answer.<br>JOB-F06.U2 As a candidate I withdraw without having to explain.<br>JOB-F06.U3 As a candidate I ask the employer to delete my application data |
| Preconditions | At least one draft or application |
| Trigger | Opening "Applications", or a status notification |
| Main flow | 1. The list groups applications: "Needs your action", "With the employer", "Finished", "Drafts".<br>2. The person opens one.<br>3. The page shows status, explanation, next step, reply date, history, messages, sent content and the post version.<br>4. They act: choose a time, take a test, answer an offer, write, withdraw |
| Alternative flows | Reply date passed: the page says so, and offers one polite reminder to the employer after 3 days.<br>Withdraw: optional reason; a separate choice to join the employer's talent pool (default no).<br>Finished: feedback if given, "Apply again" when possible, and "Ask to delete my application data" |
| Result | Status equals the last one sent by REC; every change is in the history with its time |
| Rules | JOB-B14, JOB-B17, JOB-B21, REC-B05, REC-B06 |
| Input | Withdrawal reason; reminder; deletion request |
| Output | List, detail, notifications, downloadable copy of the application |
| Permissions | `jobs.application.submit` on own records |
| Validation | Withdrawal is allowed while the application is `submitted`; one reminder per application in 14 days |
| Errors | Status service delayed: last known status with its time |
| Edge cases | Withdrawal and offer at the same moment: the first recorded change wins and the other party is told.<br>Job removed for fraud: the candidate is told what was shared, and gets safety advice.<br>Employer permanently banned after the appeal time, closed as insolvent, or its post removed for 30 days (config): JOB-F06.R10, with status `closed`, and the copy stays with the candidate.<br>Organization restricted: the application is paused (JOB-F06.R9).<br>Candidate account restricted: JOB-F06.R11. After permanent closure the neutral withdrawal of access control §3.2 applies |
| Depends on | JOB-F05, MSG-F03 |
| Integrations | INT-20, INT-36, INT-40; consumes IDN-V03, REC-V01, REC-V03, REC-V04, REC-V05, REC-V06; publishes JOB-V04 |
| Screens / Data / API | JOB-S05, JOB-S06 / JOB-E05, JOB-E06 / JOB-P23, JOB-P24, JOB-P28, JOB-P52, JOB-P53 |

| ID | The system must |
| --- | --- |
| JOB-F06.R1 | show only the values and wording in the candidate status table, and show a change within 60 seconds of its event |
| JOB-F06.R2 | show "Received" until a member of the hiring team opens the application, and never show "Being reviewed" for work done only by the system |
| JOB-F06.R3 | show the expected reply date from the post and mark it as passed when it is |
| JOB-F06.R4 | withdraw with at most two actions, close the open interviews, tests and offers of that application, inform the team, and stop the team from opening the résumé and contact details |
| JOB-F06.R5 | ignore an event that is older than the stored status |
| JOB-F06.R6 | keep the candidate's copy available after the employer's copy is deleted, until the candidate deletes it |
| JOB-F06.R7 | carry a deletion request for one finished application to the employer's records and confirm the result to the person within 30 days |
| JOB-F06.R8 | mark open applications "Paused by the candidate" when the person asks for account deletion; when the person cancels, remove the mark so that applications are as before (IDN-V03) |
| JOB-F06.R9 | pause every running application of a restricted organization: its members cannot open it or its résumé, contact the candidate, move, book, test, offer, decide or export; the candidate sees "This employer is under review", keeps status, sent content and messages, can withdraw or decline an offer, and cannot accept one until the restriction ends; booked interviews are cancelled, no new test starts (a running attempt may be finished), and reply, test and offer dates move by the paused days (REC-B06) |
| JOB-F06.R10 | conclude undecided applications as `no_decision` with status `closed` when the organization is permanently banned and the appeal time has ended, when it is closed as insolvent, or when its post has stayed removed for 30 days (config); cancel open interviews, tests and unanswered offers, keep accepted offers and the candidate's copy, and tell the candidate in neutral words within 24 hours |
| JOB-F06.R11 | let a candidate whose account is restricted answer an open offer or interview (access control §3.1), keep submitted applications, and show nothing about the restriction to the employer; an interview that a trust decision cancelled for dangerous conduct stays cancelled |
| JOB-F06.R12 | while an account deletion waits, stop reply, test and offer timers, refuse decisions and messages on the application, and move the open dates by the paused days when the person cancels |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F06.A1 | Given a new application nobody opened / When 5 days pass / Then the status is still "Received" | JOB-F06.T1 | integration |
| JOB-F06.A2 | Given an internal screening stage named "Keep warm" / When the candidate opens the page / Then they see "Being reviewed" and not the stage name | JOB-F06.T2 | API |
| JOB-F06.A3 | Given two status events arriving in the wrong order / When both are processed / Then the newer fact is shown | JOB-F06.T3 | integration |
| JOB-F06.A4 | Given a booked interview / When the candidate withdraws / Then the interview is cancelled, attendees are told and the pipeline shows "Withdrawn" | JOB-F06.T4 | E2E |
| JOB-F06.A5 | Given a deletion request for a finished application / When it is completed / Then the employer's copy has no personal data and the person has a confirmation | JOB-F06.T5 | integration |
| JOB-F06.A6 | Given an open application / When deletion is asked for and cancelled after 6 days / Then the mark is gone and stage and status are as before | JOB-F06.T6 | integration |
| JOB-F06.A7 | Given a restricted employer with a submitted application and an open offer / When a recruiter opens the application and the candidate accepts / Then both are refused, withdrawal still works, and after 6 days and a lifted restriction the answer date is 6 days later | JOB-F06.T7 | E2E |
| JOB-F06.A8 | Given a banned employer with a submitted application and a booked interview / When the ban becomes final / Then the interview is cancelled, the status is `closed`, the candidate keeps the copy and is told within 24 hours | JOB-F06.T8 | integration |
| JOB-F06.A9 | Given a suspended candidate with an open offer / When they accept with step-up / Then the acceptance is stored and nothing sent to the employer names the suspension | JOB-F06.T9 | security |
| JOB-F06.A10 | Given an application with a reply date / When account deletion is asked for and cancelled after 6 days / Then decisions and messages were refused meanwhile and the reply date is 6 days later | JOB-F06.T10 | integration |
