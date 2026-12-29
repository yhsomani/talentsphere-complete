# REC-F08 Candidate communication

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Every candidate gets timely, respectful and accurate messages |
| Users | `recruiter`, `hiring_manager`, candidates |
| User story | REC-F08.U1 As a recruiter I send clear messages from templates and can personalize them.<br>REC-F08.U2 As a recruiter I see who is waiting for an answer.<br>REC-F08.U3 As a candidate I reply in one thread for each application |
| Preconditions | An application exists |
| Trigger | A stage change with a message, a reply date coming close, "Write" |
| Main flow | 1. The recruiter opens the thread or the list "Replies due".<br>2. They pick a template; fields such as name and job are filled.<br>3. A preview shows the exact text in the candidate's language if a version exists.<br>4. They send now or at a set time.<br>5. Delivery state is shown |
| Alternative flows | Many recipients: one private message each, never a group.<br>Job closed or filled: the list of undecided people with one step to answer them (REC-B07).<br>Email address fails: the in-app message stays and the recruiter is told |
| Result | Nobody waits without knowing until when |
| Rules | REC-B05, REC-B06, REC-B07, REC-B16 |
| Input | Template, text, time |
| Output | Messages in the application thread; "Replies due" list; reply record |
| Permissions | `recruitment.message.send`; `recruitment.template.manage` for templates |
| Validation | Text 20 to 5,000 characters; unknown fields block sending; links are checked |
| Errors | Empty field: "The interview date is missing for 2 people", with the names |
| Edge cases | Withdrawn candidate in a selection: skipped.<br>Candidate blocked the recruiter: only system messages about the application are sent.<br>Quiet hours: non-urgent messages wait; an interview change within 24 hours does not |
| Depends on | MSG-F03 |
| Integrations | INT-21, INT-40; MSG-F03 thread; publishes nothing of its own |
| Screens / Data / API | REC-S01, REC-S04, REC-S13, REC-S17 / REC-E03, REC-E04, MSG-E03 / REC-P39, REC-P40, REC-P41, REC-P42 |

| ID | The system must |
| --- | --- |
| REC-F08.R1 | send the reminders of REC-B06 and show each waiting candidate with the days over the reply date |
| REC-F08.R2 | provide default templates in English and Hindi for receipt, delay, test, interview, rejection by reason, offer and job cancelled |
| REC-F08.R3 | send a rejection only together with a recorded decision |
| REC-F08.R4 | stop a scheduled message when the candidate's state changes in a way that makes it wrong, and tell the author |
| REC-F08.R5 | show the reply record of the organization to its own team before the public sees it on job pages |
| REC-F08.R6 | when a member of a hiring team is suspended, leaves or is removed, also by directory sync, pass their open candidates, scheduled messages and reminders to one other person: another recruiter of the team, else the hiring manager, else an organization owner; give that person one notice and leave reply dates unchanged |
| REC-F08.R7 | Remind the recruiter before a promised update date on a held candidate, require a new date to keep the hold, and tell the candidate when a date is missed (GAP-472) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F08.A1 | Given a reply date in 3 days / When the daily job runs / Then the recruiter gets one reminder that lists all such candidates | REC-F08.T1 | integration |
| REC-F08.A2 | Given a message planned for tomorrow and a withdrawal today / When the time comes / Then nothing is sent | REC-F08.T2 | integration |
| REC-F08.A3 | Given 40 recipients / When the message is sent / Then no recipient can see another | REC-F08.T3 | security |
| REC-F08.A4 | Given a rejection template / When it is sent without a decision / Then the answer is 409 | REC-F08.T4 | API |
| REC-F08.A5 | Given a recruiter removed by directory sync with 12 waiting candidates / When the event is processed / Then one other named person owns all 12, the reply dates are unchanged and that person has one notice | REC-F08.T5 | integration |
| REC-F08.A6 | Given a hold with a promised date that passed, when the daily job runs, then the candidate is told and the recruiter must set a new date | REC-F08.T6 | integration |
