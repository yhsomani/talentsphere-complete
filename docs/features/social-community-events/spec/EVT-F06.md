# EVT-F06 Coding competitions

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

ASM runs and scores the attempts. EVT owns the contest, its ranking and its results.

| Aspect | Specification |
| --- | --- |
| Objective | Rank many people on the same tasks, at the same time, by an open method |
| Users | Developers, students, institutions |
| User story | EVT-F06.U1 As a participant I compete in a timed contest and see how I stand. <br>EVT-F06.U2 As an organizer I correct a wrong task for everyone. <br>EVT-F06.U3 As a participant I can answer a suspicion before results are final |
| Preconditions | A published assessment version from ASM; scoring and penalty rules published |
| Trigger | "Enter contest" at the start time |
| Main flow | 1. The participant accepts the rules, including the AI rule. <br>2. EVT asks ASM for an attempt with one end time for all. <br>3. They solve tasks in ASM's workspace. <br>4. The board updates; it may freeze for the last part. <br>5. The contest ends and evaluation finishes. <br>6. Similarity and integrity reviews are decided. <br>7. Provisional, then final results appear |
| Alternative flows | A window contest: each person starts within a window and has equal time. Extra time as an approved adjustment. Judging again after a task error. A platform outage: extension for all, or the affected task is removed for all |
| Result | A ranking that can be explained row by row |
| Rules | EVT-B20, EVT-B21, EVT-B22, EVT-B23, EVT-B24, EVT-B28 |
| Input | Contest setup, attempts from ASM, review decisions |
| Output | Standings, provisional and final results, E3 evidence for scores above the published mark |
| Permissions | `events.registration.create`; `events.event.manage`; `events.result.publish`; `events.result.change` |
| Validation | Duration 15 minutes to 12 hours; at least one task; one attempt for each person |
| Errors | "The contest has ended. Your last submission from 11:59:58 counts" |
| Edge cases | Many submissions in the last minute: submission time counts, not evaluation time. A late evaluation changes ranks after the freeze: ranks show "Evaluation running". One person with two accounts: a review, not automatic removal. A voided attempt after final results: a corrected version is published. An outage extension or task removal needs a declared incident and is decided by the incident lead. |
| Depends on | ASM-F06, EVT-F02 |
| Integrations | INT-11, INT-33; consumes ASM-V01, ASM-V02, ASM-V03; produces EVT-V04 |
| Screens / Data / API | EVT-S05, EVT-S11, EVT-S12, EVT-S13 / EVT-E07 / EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P38, EVT-P39, EVT-P40, EVT-P51, EVT-P53, EVT-P57 |

| ID | The system must |
| --- | --- |
| EVT-F06.R1 | Rank by points, then lower penalty, share equal ranks and skip the next |
| EVT-F06.R2 | Refresh the board within 15 seconds of an evaluation and show how many evaluations are still running |
| EVT-F06.R3 | Judge again every attempt that a changed task affects, and publish no result until all are done |
| EVT-F06.R4 | Hold prize places with an open integrity review and tell the participant what is asked, with 48 hours to answer (config) |
| EVT-F06.R5 | Publish a correction as a new result version with a reason and tell each person whose place changed |
| EVT-F06.R6 | Show no suspicion about a person in public |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F06.A1 | Given two entries with equal points and penalty at the top, when ranks are computed, then they are 1, 1 and the next is 3 | EVT-F06.T1 | unit |
| EVT-F06.A2 | Given wrong test data in one task, when it is corrected, then all attempts at that task are judged again and the board says so | EVT-F06.T2 | integration |
| EVT-F06.A3 | Given a similarity signal on rank 2, when the organizer publishes, then rank 2 is held until a named person decides | EVT-F06.T3 | API |
| EVT-F06.A4 | Given 2,000 submissions in the last minute, when the contest ends, then all are accepted and the board is current within 5 minutes | EVT-F06.T4 | performance |
| EVT-F06.A5 | Given final results and a later voided attempt, when the correction is published, then version 2 names the reason and the evidence is replaced | EVT-F06.T5 | integration |
