# REC-F02 Hiring pipeline

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | The team sees where each candidate stands and what to do next |
| Users | `recruiter`, `hiring_manager`, `agency_recruiter` |
| User story | REC-F02.U1 As a recruiter I see new candidates and move them with their history kept.<br>REC-F02.U2 As a recruiter I act on many candidates at once without mistakes.<br>REC-F02.U3 As a hiring manager I read what the candidate sent, in the order it arrived |
| Preconditions | Open or closed post with candidates; membership of the hiring team |
| Trigger | A new application; opening a job |
| Main flow | 1. JOB-V03 creates one record in the first stage.<br>2. The recruiter opens the board or list. The default order is oldest application first.<br>3. They open a candidate: snapshot, answers, evidence, history, notes.<br>4. They move the candidate; the team and, where it changes, the candidate status are updated.<br>5. The history shows who, when, from, to |
| Alternative flows | Hold: needs a date for the next update to the candidate.<br>Bulk: select, choose action, check the list and the effect, confirm; excluded people are listed with the cause.<br>Add by hand: the person gets an invitation to confirm (REC-E14); a record opens only after they apply.<br>Reopen after rejection: needs a reason and informs the candidate |
| Result | One current stage for each candidate and a complete history |
| Rules | REC-B01, REC-B02, REC-B03, REC-B05, REC-B07, REC-B16, REC-B27 |
| Input | Stage, note, hold date, selection |
| Output | Board, list, candidate page, history |
| Permissions | `recruitment.candidate.read`, `recruitment.candidate.move`, `recruitment.candidate.comment`, `recruitment.candidate.create`, `recruitment.candidate.export`; `jobs.application.read` for the snapshot |
| Validation | Target stage belongs to the job; note at most 5,000 characters; hold date within 30 days |
| Errors | Someone else moved the candidate: "Asha moved this candidate to Interview at 10:42. Your move was not made." with both choices |
| Edge cases | Candidate withdraws during a move: the withdrawal wins and the résumé closes.<br>Two applications of one person to different jobs of the team: a link is shown, records stay separate.<br>Member leaves the team: access ends with the next request.<br>Bulk job half done when a colleague moves one person: that person is skipped and listed |
| Depends on | JOB-F05 |
| Integrations | INT-19, INT-20, INT-24, INT-37; consumes JOB-V02, JOB-V03, JOB-V04, SKL-V02; publishes REC-V01 |
| Screens / Data / API | REC-S01, REC-S03, REC-S04, REC-S20 / REC-E01, REC-E02, REC-E03, REC-E04, REC-E05, REC-E14 / REC-P08, REC-P09, REC-P10, REC-P11, REC-P12, REC-P13, REC-P61, REC-P67 |

| ID | The system must |
| --- | --- |
| REC-F02.R1 | create exactly one candidate record for each application within 60 seconds of submission |
| REC-F02.R2 | offer the orders "received" (default, oldest first), "last activity" and "name", and never an order by fit, score or referral |
| REC-F02.R3 | refuse a move based on an old version and show who changed the record |
| REC-F02.R4 | show a bulk preview with the number, the people excluded and the message they will get, and run it with a per-person result |
| REC-F02.R5 | record the first opening of an application by a team member and send the status `in_review` |
| REC-F02.R6 | allow undo of a move for 10 minutes and send no candidate message before that |
| REC-F02.R7 | hide résumé and contact details within 60 seconds after withdrawal |
| REC-F02.R8 | log every opening of a candidate page and every export with person and reason |
| REC-F02.R9 | refuse to reopen a record when the person has a newer submitted application for the same post, and link to that record for people who may see it |
| REC-F02.R10 | reopen a rejected record the same way whether or not the candidate has an unsent draft for the post: the reopened application is the one kept, the draft cannot be submitted while it is active and stays readable to the candidate until its normal end (JOB-F05.R1), the candidate is told, and nothing sent to the employer mentions a draft |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F02.A1 | Given JOB-V03 is delivered three times / When all are processed / Then one candidate record exists | REC-F02.T1 | integration |
| REC-F02.A2 | Given two recruiters open one candidate / When both move them / Then the first move stands and the second gets 412 with the name and time | REC-F02.T2 | integration |
| REC-F02.A3 | Given 60 selected people of whom 2 were never opened / When bulk rejection is previewed / Then 58 are included and 2 listed as not opened | REC-F02.T3 | API |
| REC-F02.A4 | Given a hiring manager / When they call bulk rejection / Then the answer is 403 | REC-F02.T4 | security |
| REC-F02.A5 | Given an organization owner outside the team / When they open the candidate / Then the answer is 404 | REC-F02.T5 | security |
| REC-F02.A6 | Given a keyboard user on the board / When they use the card menu / Then they can move a candidate without dragging and the result is announced | REC-F02.T6 | accessibility |
| REC-F02.A7 | Given a rejected candidate who applied again / When a recruiter reopens the old record / Then the answer is 409 with the newer record and nothing changes | REC-F02.T7 | API |
| REC-F02.A8 | Given a rejected candidate with a new draft / When the record is reopened / Then the candidate is told the draft is set aside and nothing sent to the employer mentions a draft | REC-F02.T8 | security |
