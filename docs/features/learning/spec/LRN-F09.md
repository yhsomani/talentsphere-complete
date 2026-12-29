# LRN-F09 Live sessions

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Add live teaching with honest attendance and a real choice about recording |
| Users | Learners; hosts; assistants |
| User story | LRN-F09.U1 As a learner, I want to know before joining whether I will be recorded, so that I can decide how to take part.<br>LRN-F09.U2 As a host, I want attendance without a roll call, so that I can teach.<br>LRN-F09.U3 As a learner who missed it, I want the recording, so that I can catch up |
| Preconditions | A course or cohort; host permission; room available through PLT-F11 |
| Trigger | Host schedules; learner opens the session near its start |
| Main flow | 1. The host sets time, length, recording and attendance rule.<br>2. Learners get calendar entries and reminders.<br>3. In the lobby each person checks devices and chooses how to take part if recording is planned.<br>4. The session runs with chat, raised hands, polls and shared screen.<br>5. The room ends (PLT-V03); LRN computes attendance.<br>6. The recording is processed, captioned and published to the members |
| Alternative flows | Joining by audio only. Host absent for 15 minutes: assistants may start, otherwise the session is marked not held and a new date is asked for. In-person session: the host records attendance by hand |
| Result | Attendance by person; optional recording with captions |
| Rules | LRN-B17, LRN-B21, LRN-B31, LRN-B32 |
| Input | Schedule, recording plan, participation choice, corrections |
| Output | Room access, attendance record, recording, chat file |
| Permissions | `learning.live_session.host`. Join and recordings: members of the course or cohort |
| Validation | Length 15 to 480 minutes; at least 1 hour ahead; overlap with another session of the host gives a warning |
| Errors | Room full or provider down: a message with the host's fallback; the session is not counted against anyone's attendance |
| Edge cases | Reconnects are added together. Two devices of one person count once. A person changes their recording choice during the session: camera and microphone go off and the host is told which minutes to cut. Recording was not announced: the control is disabled |
| Depends on | LRN-F03; PLT-F11 |
| Integrations | PLT room and calendar interfaces; consumes PLT-V03; publishes no own cross-domain event; INT-40, INT-50 |
| Screens / Data / API | LRN-S15, LRN-S16 / LRN-E12 / LRN-P38, LRN-P39, LRN-P40, LRN-P41, LRN-P42, LRN-P43 |

| ID | The system must |
| --- | --- |
| LRN-F09.R1 | Compute presence as joined time within the held time, merged over devices and reconnects, and mark `attended` from 75% (config) |
| LRN-F09.R2 | Show planned recording on the session page, in the reminder and in the lobby, with the choice to join unrecorded |
| LRN-F09.R3 | Refuse to start a recording that was not announced or while a participant is under 18, and stop a running recording before a person under 18 is admitted |
| LRN-F09.R4 | Publish a recording only when captions exist and the host has confirmed them; target 48 hours (config) after the end |
| LRN-F09.R5 | Let the host correct attendance with a reason for 7 days (config) and let a learner ask for a correction |
| LRN-F09.R6 | Delete recordings and chat files 90 days (config) after the cohort ends, or after the session if it has no cohort, and show that date beside them |
| LRN-F09.R7 | Own the one definition of a live session (schedule, lobby, attendance, recording consent); courses, events and mentoring use it through adapters and add no second set of recording or attendance rules (GAP-526) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F09.A1 | Given a session held for 60 minutes and a learner present for 25 and 22 minutes, when attendance is computed, then it is 78% and `attended` | LRN-F09.T1 | unit |
| LRN-F09.A2 | Given a session without announced recording, when the host asks to record, then the request is refused with the reason | LRN-F09.T2 | API |
| LRN-F09.A3 | Given a learner who joined unrecorded, when the recording is published, then their name, voice, video and chat lines are absent | LRN-F09.T3 | manual |
| LRN-F09.A4 | Given a person who is not a member, when they use a copied join address, then they are not admitted | LRN-F09.T4 | security |
| LRN-F09.A5 | Given a scheduled session, when the host cancels it, then calendar entries are removed and members are told within 1 minute | LRN-F09.T5 | integration |
| LRN-F09.A6 | Given an event session with recording, when it is created, then the recording consent rules of this feature apply | LRN-F09.T6 | integration |
