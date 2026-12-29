# REC-F03 Screening

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Check hard requirements quickly, with a person reading each doubtful case |
| Users | `recruiter`, `hiring_manager` |
| User story | REC-F03.U1 As a recruiter I set questions with the answers the job needs.<br>REC-F03.U2 As a recruiter I check each flagged answer before anything happens to the candidate |
| Preconditions | Questions are part of the post version |
| Trigger | Editing a post; a new application with a flagged answer |
| Main flow | 1. The recruiter adds questions: yes or no, one choice, several choices, number, date, short text.<br>2. For hard requirements they mark the answers needed and state why.<br>3. Applications arrive; answers that miss a hard requirement are marked "Check needed".<br>4. The recruiter opens the queue, reads the answer beside the résumé and evidence.<br>5. They confirm "Requirement not met", which opens a rejection draft, or override with a note |
| Alternative flows | Unclear answer: ask the candidate in the thread; the mark stays.<br>Résumé contradicts the answer: both are shown, without a conclusion.<br>AI summary (R2, PLT-F07): labelled, lists sources and unknowns, and can be hidden |
| Result | Every flag is resolved by a named person |
| Rules | REC-B03, REC-B04, REC-B08, REC-B09, REC-B16 |
| Input | Questions with type, options, needed answer and reason |
| Output | Screening queue, resolved flags |
| Permissions | `recruitment.screening.manage` for questions; `recruitment.candidate.move` to override; `recruitment.candidate.reject` to reject |
| Validation | At most 10 questions, 3 of them knock-out; question 10 to 300 characters; reason required for a knock-out |
| Errors | Refused topic: "Ask only whether the person can do the task, not about health", with an example |
| Edge cases | Optional question left open: shown as "Not answered", no flag.<br>Candidate corrects an answer by message: both are kept and the flag stays for the person to resolve |
| Depends on | REC-F02 |
| Integrations | INT-19, INT-42 |
| Screens / Data / API | JOB-S13, REC-S03, REC-S04, REC-S05 / JOB-E02, JOB-E06, REC-E04 / REC-P08, REC-P14 |

| ID | The system must |
| --- | --- |
| REC-F03.R1 | flag, and never move or reject, a candidate whose answer misses a hard requirement |
| REC-F03.R2 | tell the candidate beside a knock-out question that the answer matters and that a person checks it |
| REC-F03.R3 | refuse questions on the list of REC-B09 before the post is published |
| REC-F03.R4 | store who confirmed or overrode each flag, when, and the note |
| REC-F03.R5 | leave status and order unchanged for flagged candidates until a person acts |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F03.A1 | Given a "No" to a licence question / When the application arrives / Then it is in "Check needed" and the candidate still sees "Received" | REC-F03.T1 | integration |
| REC-F03.A2 | Given a flagged candidate / When no person acts for 60 days / Then no rejection exists | REC-F03.T2 | integration |
| REC-F03.A3 | Given a question "Are you married?" / When the post is checked / Then it is a "fix" finding | REC-F03.T3 | unit |
| REC-F03.A4 | Given an override / When the history is opened / Then it names the person, time and note | REC-F03.T4 | API |
