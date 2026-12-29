# REC-F05 Interview scheduling

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Agree a time quickly and get everyone to the right place |
| Users | `recruiter`, `hiring_manager`, `interviewer`, candidates |
| User story | REC-F05.U1 As a recruiter I offer times that suit all interviewers.<br>REC-F05.U2 As a candidate I choose, move or cancel in my own time zone.<br>REC-F05.U3 As an interviewer I get a complete pack and a reminder |
| Preconditions | Active candidate; scorecard topics set for the job |
| Trigger | "Plan interview" |
| Main flow | 1. The recruiter chooses type, length, mode, interviewers and topics for each.<br>2. The system proposes free times for all, between 08:00 and 20:00 of every participant.<br>3. The recruiter offers 1 to 10 times.<br>4. The candidate chooses one and may ask for interview adjustments.<br>5. Everyone gets the calendar entry, place or room, names, roles and length.<br>6. Reminders go out 24 hours and 1 hour before.<br>7. After it, scorecards are requested |
| Alternative flows | None suits: the candidate proposes up to 3 times.<br>Move: either side, with new times; the entry is updated, not duplicated.<br>Cancel: a reason is required from the employer, optional for the candidate.<br>No-show: REC-B13.<br>Panel: several interviewers in one meeting, or a chain of meetings in one day with breaks |
| Result | One valid time for all participants |
| Rules | REC-B11, REC-B12, REC-B13, REC-B14 |
| Input | Form REC-S07; answer in REC-S08 |
| Output | Interview, calendar entries, thread, reminders |
| Permissions | `recruitment.interview.schedule`, `recruitment.interview.read`, `recruitment.interview.conduct`; the candidate as participant |
| Validation | Length 15 to 240 minutes; at least 24 hours of notice unless the candidate agrees; 1 to 8 interviewers; address or fallback phone required |
| Errors | Slot taken meanwhile: free alternatives are shown.<br>Outside calendar not readable: "Calendar not checked" beside the name |
| Edge cases | Clock change between booking and interview: local times stay right.<br>Candidate changes time zone: the entry follows, and the page names the zone.<br>Interviewer leaves the organization: the recruiter is asked to replace them.<br>Room fails: fallback phone or a new room in one step |
| Depends on | REC-F02, PLT-F11 |
| Integrations | INT-21, INT-50; publishes REC-V02; consumes PLT-V03, JOB-V04 |
| Screens / Data / API | JOB-S06, REC-S07, REC-S08, REC-S09 / REC-E06, REC-E15 / REC-P17, REC-P18, REC-P19, REC-P20, REC-P21, REC-P22, REC-P23, REC-P24, REC-P25 |

| ID | The system must |
| --- | --- |
| REC-F05.R1 | store times in UTC with the zone chosen, and show each participant their own zone by name and offset |
| REC-F05.R2 | book a slot for all participants or for none |
| REC-F05.R3 | update the same calendar entry on a move and stop reminders of the old time |
| REC-F05.R4 | remind the candidate twice about unanswered times, after 2 and 4 days, before the state becomes `expired`, and take no decision by itself |
| REC-F05.R5 | let a person record a no-show only after 15 minutes, name the absent party, and show the candidate's statement beside it |
| REC-F05.R6 | keep recording off unless every participant agrees in that session |
| REC-F05.R7 | show interviewers the arrangement for an adjustment, never the request text |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F05.A1 | Given a candidate in Berlin and an interviewer in Pune / When a time is booked across a clock change / Then both entries show the same moment | REC-F05.T1 | integration |
| REC-F05.A2 | Given two recruiters choose one slot / When both confirm / Then one succeeds and the other sees alternatives | REC-F05.T2 | integration |
| REC-F05.A3 | Given an absent interviewer / When the outcome is recorded / Then the candidate record shows no mark and a new time is offered | REC-F05.T3 | API |
| REC-F05.A4 | Given an adjustment request / When an interviewer opens the pack / Then only "Captions on, 10-minute break" is shown | REC-F05.T4 | security |
| REC-F05.A5 | Given a candidate on a phone / When they open the invitation / Then they can choose, propose or cancel in at most 3 steps | REC-F05.T5 | UI |
