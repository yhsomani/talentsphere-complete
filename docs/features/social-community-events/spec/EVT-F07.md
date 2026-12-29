# EVT-F07 Career fairs

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let candidates and employers meet briefly, in turn, with respect for both sides' time |
| Users | Students, job seekers, employers, institutions |
| User story | EVT-F07.U1 As a student I queue for a few employers and get called. <br>EVT-F07.U2 As a recruiter I meet people one after another and note next steps. <br>EVT-F07.U3 As an institution I see how the fair went |
| Preconditions | Fair published; booths belong to verified organizations; the visitor is registered and 18 or older |
| Trigger | "Join queue" at a booth |
| Main flow | 1. The visitor reads a booth's jobs. <br>2. They choose what to share and join the queue. <br>3. They see their place and expected wait. <br>4. The booth calls the next person. <br>5. The visitor joins within 3 minutes. <br>6. They talk for the booth's meeting length. <br>7. The recruiter writes a next step; the visitor can apply |
| Alternative flows | Booked slots instead of a queue. Missed call. Leave the queue. The booth pauses or closes: waiting people are told and may leave contact by choice. In person: the same queue with a call to the desk |
| Result | Short meetings, with follow-up only where the visitor agreed |
| Rules | EVT-B26, EVT-B27, EVT-B28 |
| Input | Booth details, queue entry, sharing choice, next step |
| Output | Queue place, meeting link, follow-up list |
| Permissions | `events.booth.manage`; visitors with a registration |
| Validation | At most 3 queues at once; meeting length 5 to 20 minutes; note up to 500 characters |
| Errors | "You are in 3 queues. Leave one to join another" |
| Edge cases | Called at two booths at once: the first accepted call wins and the other keeps the place. The connection drops during a meeting: 2 minutes to return. The booth's staff leave: the queue pauses after 10 minutes without a call |
| Depends on | EVT-F02, JOB-F01 |
| Integrations | Reads jobs from JOB; adds an agreed contact to REC-E10 through REC; INT-40; consumes SOC-V03, PLT-V03 |
| Screens / Data / API | EVT-S14, EVT-S15 / EVT-E10, EVT-E11 / EVT-P43, EVT-P44, EVT-P45, EVT-P46, EVT-P47, EVT-P48, EVT-P49 |

| ID | The system must |
| --- | --- |
| EVT-F07.R1 | Keep the order of joining in each queue, with only the moves of EVT-B26 |
| EVT-F07.R2 | Let one staff member call a person, also when two press "Call next" at once |
| EVT-F07.R3 | Share only what the visitor chose for that booth, and stop access when they withdraw it |
| EVT-F07.R4 | Show an expected wait from the last 5 meetings, or "Not known yet" |
| EVT-F07.R5 | Create no application and no rejection from a meeting |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F07.A1 | Given two staff call at the same moment, when both calls end, then they have two different visitors in queue order | EVT-F07.T1 | integration |
| EVT-F07.A2 | Given a visitor misses a first call, when 3 minutes pass, then they are 3 places lower and are told | EVT-F07.T2 | unit |
| EVT-F07.A3 | Given a visitor who did not share a résumé, when the recruiter opens the visitor, then no résumé is offered | EVT-F07.T3 | security |
| EVT-F07.A4 | Given a visitor in 3 queues, when they join a fourth, then it is refused | EVT-F07.T4 | API |
