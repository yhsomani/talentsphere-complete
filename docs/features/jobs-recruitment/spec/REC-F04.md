# REC-F04 Candidate assessment

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | See relevant skill under fair conditions, with no more effort than needed |
| Users | `recruiter`, `hiring_manager`, candidates |
| User story | REC-F04.U1 As a recruiter I send a test that fits the job and see the result by skill.<br>REC-F04.U2 As a candidate I know length, purpose and rules before I start, and can ask for adjustments.<br>REC-F04.U3 As a candidate I reuse a recent result instead of repeating a test |
| Preconditions | Published assessment version; active candidate |
| Trigger | "Send a test" for one person or a stage |
| Main flow | 1. The recruiter chooses a test. The page shows skills covered, length and time already asked from candidates of this job.<br>2. They set the due date (default 7 days) and allow reuse.<br>3. The candidate sees reason, length, rules, retention and "Ask for adjustments".<br>4. They accept and take it in ASM.<br>5. The recruiter sees the state, then the result by skill with conditions and limits.<br>6. A person decides the next step |
| Alternative flows | Decline: shown as "Declined"; the team may continue without it.<br>Reuse: the candidate shares a result of the same test from the last 12 months (config).<br>Adjustment: handled by ASM; REC shows "Standard conditions apply".<br>Integrity review: "Result under review", nothing more.<br>Outage: the due date moves |
| Result | A reference to a result that never moves the candidate |
| Rules | REC-B03, REC-B10, REC-B11 |
| Input | Assessment version, due date, message |
| Output | State, result by skill, conditions |
| Permissions | `recruitment.assessment.assign`, `recruitment.assessment.read` |
| Validation | Due in 2 to 30 days; time limits of REC-B10; test skills include a required skill |
| Errors | Over the limit: "This would ask candidates for 210 minutes. The limit is 180." |
| Edge cases | Withdrawal during the test: the employer never gets the result.<br>Test withdrawn by its author: open assignments may finish, new ones are refused.<br>Attempt voided: "No valid result", and a new attempt if the review allows it |
| Depends on | REC-F02, ASM-F06 |
| Integrations | INT-09; consumes ASM-V01, ASM-V02, ASM-V03, ASM-V04 |
| Screens / Data / API | REC-S04, REC-S06 / REC-E04, ASM-E05 / REC-P15, REC-P16, REC-P17, REC-P70 |

| ID | The system must |
| --- | --- |
| REC-F04.R1 | show length, purpose, rules and adjustment request before a candidate accepts a test |
| REC-F04.R2 | refuse a test that has no required skill of the job or exceeds the limits of REC-B10 |
| REC-F04.R3 | read a result from ASM for each view, show it by skill with its conditions, and store no copy of a score |
| REC-F04.R4 | offer the same test under the same conditions to everyone in a stage, and list who did not get it |
| REC-F04.R5 | keep adjustment requests and integrity signals out of every recruitment response |
| REC-F04.R6 | Tell both sides when a test invitation expires, and let the recruiter extend it once or cancel it with a reason (GAP-467). REC checks each invitation at its due date, and the extension or cancellation changes the ASM assignment through INT-09 |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F04.A1 | Given an evaluated attempt / When the recruiter opens the candidate / Then the result by skill is shown and the stage is unchanged | REC-F04.T1 | integration |
| REC-F04.A2 | Given 120 minutes of tests already sent for a job / When a 90-minute test is added / Then the answer is 422 with REC-B10 | REC-F04.T2 | API |
| REC-F04.A3 | Given extra time was granted / When any team member reads the candidate / Then nothing shows it | REC-F04.T3 | security |
| REC-F04.A4 | Given withdrawal before evaluation / When the evaluation ends / Then no result is readable in REC | REC-F04.T4 | integration |
| REC-F04.A5 | Given an expired test, when the recruiter extends it, then the candidate gets a new due date and a second extension is refused | REC-F04.T5 | E2E |
