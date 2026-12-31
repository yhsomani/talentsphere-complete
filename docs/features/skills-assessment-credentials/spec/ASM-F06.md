# ASM-F06 Assessment delivery

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a person take a test calmly, with correct time and no lost work, on weak connections too |
| Users | Test takers: learners, candidates, students, contest participants |
| User story | ASM-F06.U1 As a candidate with an unstable connection, I want my answers kept, so that the network does not decide my result.<br>ASM-F06.U2 As a person who needs extra time, I want it without telling the employer, so that I am judged on skill.<br>ASM-F06.U3 As a test taker, I want to know the rules before the clock starts, so that nothing surprises me |
| Preconditions | An open assignment or booking. The person accepted the conditions. For controlled mode, the identity check passed |
| Trigger | "Open test" from an invitation, a course, an application or an exam booking |
| Main flow | 1. The lobby shows the conditions of ASM-B13 and checks browser, connection and, if needed, microphone.<br>2. The person starts; the server sets the deadline.<br>3. They answer, flag questions and see answered and open counts.<br>4. Answers are saved with a sequence number, and the saved time is shown.<br>5. They review the summary and submit.<br>6. They get a receipt with time and number of answers |
| Alternative flows | **Connection lost:** a banner shows it, work continues on loaded questions, answers wait in the browser; the clock keeps running. **Device lost:** the person signs in elsewhere and continues. **Time ends:** saved answers are submitted. **Platform incident:** the lost time is added and shown. **Declining a hiring test:** the employer sees "Declined" without a reason |
| Result | A submitted attempt and event ASM-V01 |
| Rules | ASM-B09, ASM-B10, ASM-B11, ASM-B12, ASM-B13, ASM-B16, ASM-B19, ASM-B22, ASM-B27 |
| Input | Answers, flags, heartbeats, consent to recording, adjustment request |
| Output | Paper, remaining time, saved state, receipt |
| Permissions | `assessment.attempt.take` and the own assignment. An organizer sees state, not answers, until submission. Adjustments: `assessment.adjustment.manage`; for hiring tests only platform staff decide, so the employer never learns of the request |
| Validation | Answer shape and size for each type. A sequence number older than the stored one is ignored |
| Errors | "Not saved yet. We keep trying; you can go on". "Time is over. Your last saved answers were submitted at 10:45". "This test is open on another device. Continue here?" |
| Edge cases | A changed device clock has no effect. The window closes during an attempt: the attempt keeps its full time unless the conditions said that all stop together. The browser lacks a function: the lobby says so before the clock starts |
| Depends on | ASM-F05 |
| Integrations | INT-09, INT-10, INT-11, INT-40, INT-42; ASM-V01 |
| Screens / Data / API | ASM-S08, ASM-S09, ASM-S20, ASM-S22, ASM-S07 / ASM-E05, ASM-E06, ASM-E07, ASM-E14, ASM-E15 / ASM-P27, ASM-P28, ASM-P29, ASM-P30, ASM-P31, ASM-P32, ASM-P33, ASM-P49, ASM-P50, ASM-P51, ASM-P52, ASM-P66, ASM-P67, ASM-P26, ASM-P68, ASM-P69, ASM-P70 |

| ID | The system must |
| --- | --- |
| ASM-F06.R1 | Compute the deadline on the server as start time plus duration, plus the approved adjustment, plus credited incident time. After a platform incident lost time is credited or the attempt voided (ASM-P26, R13), and a voided attempt is not used up. |
| ASM-F06.R2 | Save each changed answer within 5 seconds and confirm it with the server's time; keep unsent answers in the browser until confirmed |
| ASM-F06.R3 | Accept saves and submission until 30 seconds after the deadline (config), then submit the last saved answers by itself within 60 seconds |
| ASM-F06.R4 | Restore the attempt on another device with all saved answers and the correct remaining time, and make the earlier screen read-only |
| ASM-F06.R5 | Load the next questions of the open section in advance so that a loss of connection of up to 5 minutes does not stop work |
| ASM-F06.R6 | Announce remaining time at 10, 5 and 1 minutes, visually and to screen readers, and let the person hide the clock between these |
| ASM-F06.R7 | Apply adjustments without any trace in what organizers, graders or employers can read |
| ASM-F06.R8 | Store one submission per attempt, however often the request is repeated |
| ASM-F06.R9 | Never send answer keys, hidden tests or points of unseen questions to the browser |
| ASM-F06.R10 | Refuse AI service requests from a person with a running `ai_none` attempt, on every surface, and say why |
| ASM-F06.R11 | Run a recording check before a controlled-mode attempt, start the clock only when it passes, and on stopped recording or withdrawn consent pause, explain and let the person resume or end without a finding of cheating (GAP-480) |
| ASM-F06.R12 | Let the person report a faulty question during an attempt without stopping the clock, and show the report to the grader and the author (GAP-483) |
| ASM-F06.R13 | Let the assigner extend, reopen, cancel, credit time to or void an assigned test with a reason and a notice, and let the taker ask for more time (GAP-484) |
| ASM-F06.R14 | If an adjustment request is not answered before the assignment window closes, move that person's window and deadline, record a written reason and allow an appeal (CF-154, CF-159) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F06.A1 | Given a 60-minute test with 25% extra time, when it starts at 10:00:00 UTC, then the deadline is 11:15:00 UTC whatever the device clock says | ASM-F06.T1 | unit |
| ASM-F06.A2 | Given the connection fails for 3 minutes, when it returns before the deadline, then all answers written meanwhile are saved in order | ASM-F06.T2 | E2E |
| ASM-F06.A3 | Given a save arrives 31 seconds after the deadline, when it is processed, then it is refused with `attempt_closed` and the last earlier save counts | ASM-F06.T3 | API |
| ASM-F06.A4 | Given the person submits twice at once, when both requests finish, then one submission and one ASM-V01 exist | ASM-F06.T4 | integration |
| ASM-F06.A5 | Given a person has extra time, when the recruiter reads the result by screen, API or export, then nothing shows an adjustment | ASM-F06.T5 | security |
| ASM-F06.A6 | Given a running `ai_none` attempt, when the person asks the career assistant in another tab, then the request is refused with the reason | ASM-F06.T6 | integration |
| ASM-F06.A7 | Given a screen reader and 400% zoom, when a person completes a test with every closed type, then all steps work and each time warning is announced once | ASM-F06.T7 | accessibility |
| ASM-F06.A8 | Given a controlled attempt, when recording stops, then the person is told and no integrity finding is made automatically | ASM-F06.T8 | E2E |
| ASM-F06.A9 | Given a running attempt, when the person reports a question, then the attempt continues and the report reaches the grader | ASM-F06.T9 | E2E |
| ASM-F06.A10 | Given an assigned test, when the assigner extends it, then the taker sees the new date and the change is logged | ASM-F06.T10 | API |
| ASM-F06.A11 | Given an unanswered adjustment request, when the assignment window closes, then that person's window and deadline move, the reason is recorded and they can appeal | ASM-F06.T11 | integration |
