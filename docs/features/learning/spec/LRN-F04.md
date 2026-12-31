# LRN-F04 Quizzes and knowledge checks

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

A quiz (ungraded) and a course test (graded) are normal ASM assessments with a small wrapper. A second, simpler tool here would split item quality, accessibility and integrity work in two.

| Aspect | Specification |
| --- | --- |
| Objective | Tell the learner what they have and have not understood, soon after learning it |
| Users | Learners; instructors who place quizzes |
| User story | LRN-F04.U1 As a learner, I want an explanation for each answer and a link to the lesson, so that I can close the gap.<br>LRN-F04.U2 As an instructor, I want to place a check from my question bank after a lesson, so that I see what is not understood |
| Preconditions | An ASM assessment version is linked to a lesson of the type `quiz` or `test`; the learner has access |
| Trigger | Opening the lesson, or a check placed at a time mark in a video |
| Main flow | 1. The system shows purpose, number of questions, time limit, attempts left and whether it counts.<br>2. LRN asks ASM to start an attempt.<br>3. The learner answers in the ASM delivery component inside the player.<br>4. ASM evaluates and publishes ASM-V02.<br>5. LRN applies the course rule, stores the result and completes the lesson if the rule is met.<br>6. Feedback shows explanations and lesson links |
| Alternative flows | A check in a video pauses it and can be skipped if optional. Written answers wait for a grader. Last attempt failed: suggested lessons and the way to ask the instructor for one more attempt |
| Result | Latest and counted result on the lesson progress |
| Rules | LRN-B15, LRN-B18, LRN-B19, LRN-B46 |
| Input | Answers, handled by ASM |
| Output | Score, pass state, explanation by question, lesson links |
| Permissions | The learner for their own attempt. Course staff with `learning.learner.read` see results; item content follows ASM permissions |
| Validation | LRN checks attempts and waiting time before the start; ASM checks timing and answers |
| Errors | ASM not available: "The quiz cannot start now. Your attempt was not used." Connection lost: ASM autosave continues the attempt |
| Edge cases | The learner opens the next lesson before the result arrived: LRN asks ASM directly. A voided attempt (ASM-V03) stops counting and progress is recalculated. A corrected question leads to rescoring; the learner keeps a pass already shown. Extra time for an accommodation comes from ASM |
| Depends on | LRN-F03; ASM-F05, ASM-F06, ASM-F07 |
| Integrations | INT-10; consumes ASM-V01, ASM-V02, ASM-V03 |
| Screens / Data / API | LRN-S07, LRN-S32 / LRN-E04, LRN-E06 / LRN-P11, LRN-P14, LRN-P24 |

| ID | The system must |
| --- | --- |
| LRN-F04.R1 | Start quizzes and course tests only through the ASM interface and store no question, answer or key in LRN |
| LRN-F04.R2 | Show before the start: number of questions, time limit, attempts left, weight, pass mark and which aids are allowed |
| LRN-F04.R3 | Give unlimited attempts for a quiz, and for a course test 3 attempts with 8 hours between them (config). Course staff with `learning.submission.grade` may give at most 2 extra attempts (config), one at a time, with a reason (LRN-P24). |
| LRN-F04.R4 | Apply the stated rule (best, latest or average) and update lesson and course progress within 10 seconds of ASM-V02 |
| LRN-F04.R5 | Show the explanation and a link to the related lesson after submission; for a course test, correct answers appear only when no attempt is left or the test is passed |
| LRN-F04.R6 | Use no attempt when the start fails for a technical reason |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F04.A1 | Given a course test with attempts of 75% and then 40%, rule "best" and pass mark 70%, when progress is read, then the test is passed with 75% | LRN-F04.T1 | integration |
| LRN-F04.A2 | Given an attempt 1 hour ago, when the learner starts again, then the system refuses and shows the time from which it is possible | LRN-F04.T2 | API |
| LRN-F04.A3 | Given ASM-V02 delivered twice, when it is processed, then one result is stored | LRN-F04.T3 | integration |
| LRN-F04.A4 | Given an attempt voided after completion of the course, when the rule is no longer met, then learner and instructor are told and a named person decides before any certificate is withdrawn | LRN-F04.T4 | integration |
| LRN-F04.A5 | Given a failed course test with attempts left, when feedback is shown, then explanations of weak areas appear without the correct options | LRN-F04.T5 | UI |
| LRN-F04.A6 | Given a learner with 2 extra attempts, when course staff give a third, then it is refused | LRN-F04.T6 | API |
