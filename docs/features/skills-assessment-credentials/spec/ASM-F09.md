# ASM-F09 Integrity and appeals

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Protect the meaning of results without treating people as suspects |
| Users | Test takers; reviewers in organizations and on the trust team |
| User story | ASM-F09.U1 As a test taker, I want to see what was noticed and explain it, so that I am judged fairly.<br>ASM-F09.U2 As a reviewer, I want the context beside each signal, so that I do not mistake a weak connection for cheating |
| Preconditions | The conditions named the monitoring mode and the person accepted them |
| Trigger | A signal pattern above the threshold of the test, a report, or a similarity finding |
| Main flow | 1. Signals are stored with time and question.<br>2. After submission the pattern is compared with the threshold; one signal alone opens a review only for `identity_mismatch` or a strong `similar_answer`.<br>3. A review opens, the result is held and ASM-V04 is sent.<br>4. A reviewer looks at signals, answers and context and either closes the case or asks the person.<br>5. The person sees the points in plain words, explains and may add files.<br>6. The reviewer decides: cleared, attempt voided, or retake offered, with a written reason.<br>7. The person can appeal to a different reviewer |
| Alternative flows | Clearing releases the result. An upheld case voids the attempt, sends ASM-V03 and revokes what was derived from it. Repeated upheld cases can be referred to TRS, which alone decides on accounts |
| Result | A reasoned decision and a closed case |
| Rules | ASM-B19, ASM-B20, ASM-B21, ASM-B25 |
| Input | Signals, recordings where consented, explanation, files |
| Output | Notice, decision, appeal decision |
| Permissions | `assessment.integrity.read` to look, `assessment.integrity.decide` to decide; never the grader, author or hiring manager of the same attempt. `assessment.appeal.create` for the person; `assessment.appeal.decide` for a person who did not decide before |
| Validation | A decision needs a reason of 50 to 2,000 characters and names the points relied on. Explanation up to 3,000 characters and 5 files |
| Errors | "This attempt was graded by you, so another person must review it" |
| Edge cases | No explanation in 7 days: the reviewer decides on what exists; silence is not an admission. For a person with an approved adjustment, `focus_lost` is not counted. The employer closes the job during the review: the case is still finished. An organization without a second reviewer: the platform's trust team decides the appeal |
| Depends on | ASM-F06, TRS-F03 |
| Integrations | INT-13, INT-35; ASM-V03, ASM-V04 |
| Screens / Data / API | ASM-S14, ASM-S15 / ASM-E10, ASM-E11 / ASM-P32, ASM-P43, ASM-P44, ASM-P45, ASM-P46, ASM-P47, ASM-P48 |

| ID | The system must |
| --- | --- |
| ASM-F09.R1 | Collect only the signals listed for the mode, and list them to the person before the start |
| ASM-F09.R2 | Never change a score, a hiring stage or an account because of a signal without a named person's decision |
| ASM-F09.R3 | Tell the person within 1 working day after a review opens what was noticed, what happens next and by when |
| ASM-F09.R4 | Give 7 days to explain and decide within 10 working days after that (config); remind the reviewer at 7 working days and escalate at 10 |
| ASM-F09.R5 | Show reviewers known innocent causes beside each signal and connection incidents at the same time |
| ASM-F09.R6 | Tell an employer only "Result on hold" during a review and "Result not available" after an upheld one |
| ASM-F09.R7 | Accept one appeal within 14 days and refuse the first reviewer as its decider |
| ASM-F09.R8 | Delete recordings by ASM-B25 and log each opening with person and reason |
| ASM-F09.R9 | Perform no emotion, gaze, voice or face analysis and offer no setting to enable it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F09.A1 | Given an attempt with ten `focus_lost` signals, when it is scored, then the score is the same as without them | ASM-F09.T1 | integration |
| ASM-F09.A2 | Given a review is upheld, when it closes, then ASM-V03 is sent and the evidence and badge from the attempt are revoked | ASM-F09.T2 | integration |
| ASM-F09.A3 | Given the first reviewer opens the appeal, when they try to decide, then it is refused | ASM-F09.T3 | security |
| ASM-F09.A4 | Given a recruiter reads a held result, when page and API are inspected, then neither signals nor reasons are present | ASM-F09.T4 | security |
| ASM-F09.A5 | Given an appeal clears the attempt, when it closes, then the original result is released and new evidence is recorded | ASM-F09.T5 | integration |
| ASM-F09.A6 | Given a case closed 31 days ago, when the recording is requested, then it no longer exists | ASM-F09.T6 | integration |
