# ASM-F07 Evaluation and grading

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Turn answers into a score that can be explained, with a human decision where judgement is needed |
| Users | Graders, faculty, instructors, hiring managers, test takers |
| User story | ASM-F07.U1 As a grader, I want a rubric and no names, so that I grade the work.<br>ASM-F07.U2 As a test taker, I want to see how my result came about and ask for a check, so that I can trust it.<br>ASM-F07.U3 As an exam owner, I want to correct a wrong key once for everyone, so that all are treated alike |
| Preconditions | The attempt is submitted |
| Trigger | ASM-V01; a grader opens the queue; a key correction; a regrade request |
| Main flow | 1. Closed, code, SQL and spreadsheet answers are scored by rule.<br>2. Open answers enter the grading queue.<br>3. A grader scores each criterion and comments.<br>4. If two graders are required, the second does not see the first; a large difference goes to a third.<br>5. The evaluation becomes final and is released under ASM-B16.<br>6. ASM-V02 goes to SKL, CRD, REC, LRN, EVT and CAR |
| Alternative flows | The person asks for a regrade within 14 days (config), stating question and reason; a different grader answers. A corrected key starts a regrade of all affected attempts with a preview. A grader declares a conflict of interest and the item moves on |
| Result | A final evaluation with section scores, pass or fail, and feedback |
| Rules | ASM-B07, ASM-B08, ASM-B14, ASM-B15, ASM-B16, ASM-B17 |
| Input | Rubric scores, comments, corrections, regrade reason |
| Output | Evaluation, result page, events |
| Permissions | `assessment.attempt.grade` for assigned items; `assessment.result.release` to release; `assessment.attempt.read` for hiring use. The person reads their own result. Regrade request: `assessment.appeal.create` |
| Validation | Each criterion scored within its range. A comment is required for a score under 50% of a criterion or an override |
| Errors | "Criterion 3 needs a score". "This attempt is under review, so the result can't be released yet" |
| Edge cases | A code job ended with `platform_error`: the score waits and the job is repeated. A grader leaves: items return to the queue after 48 hours (config). A regrade crosses the pass mark upwards: evidence and credentials are created; the earlier result stays in the history |
| Depends on | ASM-F06 |
| Integrations | INT-07, INT-08, INT-09, INT-10, INT-11; ASM-V02, ASM-V03 |
| Screens / Data / API | ASM-S07, ASM-S10, ASM-S11, ASM-S12 / ASM-E07, ASM-E09 / ASM-P34, ASM-P35, ASM-P36, ASM-P37, ASM-P38, ASM-P39, ASM-P40, ASM-P65, ASM-P71 |

| ID | The system must |
| --- | --- |
| ASM-F07.R1 | Score automatic types by the published rules and give the same score for the same answer and version every time |
| ASM-F07.R2 | Hide name, photo, organization and earlier scores from graders, and give each answer a random label |
| ASM-F07.R3 | Refuse to finalize while an open answer has no human score |
| ASM-F07.R4 | Require two independent graders in validation exams and a third when totals differ by more than 10% of the points (config) |
| ASM-F07.R5 | Hold release and all outgoing results while an integrity review is open |
| ASM-F07.R6 | Keep every evaluation with its number, grader, rubric version and reason, and mark the earlier one superseded |
| ASM-F07.R7 | Show the person total, section scores, pass mark, grader comments and, if the author allows it, the correct answers |
| ASM-F07.R8 | Preview a mass regrade with counts of raised, unchanged and protected scores before it runs |
| ASM-F07.R9 | Answer a regrade request within 10 working days (config) with a reason |
| ASM-F07.R10 | Set a grading due time of 10 working days (config) for open answers, escalate when it passes, tell the person with a new date and offer a refund or free retake after a second miss (GAP-481) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F07.A1 | Given an essay without a human score, when finalizing is tried, then it is refused | ASM-F07.T1 | API |
| ASM-F07.A2 | Given two graders give 60 and 75 of 100, when the second saves, then a third grader is asked | ASM-F07.T2 | integration |
| ASM-F07.A3 | Given a corrected key would raise 40 scores and lower 3, when the regrade runs, then 40 rise, 3 keep their score and the preview showed both numbers | ASM-F07.T3 | integration |
| ASM-F07.A4 | Given a grader opens an answer, when the page and its data are inspected, then no identity field is present | ASM-F07.T4 | security |
| ASM-F07.A5 | Given an open integrity review, when scoring ends, then no ASM-V02 is sent and the person sees "Result on hold" with the reason | ASM-F07.T5 | integration |
| ASM-F07.A6 | Given ASM-V02 for evaluation 2 arrives before evaluation 1, when consumers process both, then evaluation 2 stays current | ASM-F07.T6 | integration |
| ASM-F07.A7 | Given an answer not graded on time, when the due time passes, then it is escalated and the person has a new date | ASM-F07.T7 | integration |
| ASM-F07.A8 | Given a second missed grading date on a paid exam, when the person chooses a refund, then PAY is asked once to refund the order in full | ASM-F07.T8 | integration |
