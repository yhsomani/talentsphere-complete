# ASM-F04 Practice library

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

In R2 "discussion" means a written solution, reviewed hints and a way to report a fault. From R3 each problem also links to a discussion thread owned by COM (COM-F02), so that ASM does not build a second forum.

| Aspect | Specification |
| --- | --- |
| Objective | Help people get better at coding, SQL, aptitude and domain problems at their own pace |
| Users | Learners, job seekers, returning professionals |
| User story | ASM-F04.U1 As a student, I want problems at my level with hints, so that I learn instead of giving up.<br>ASM-F04.U2 As a person without a computing background, I want practice in my own field, so that this is useful to me too |
| Preconditions | Published practice problems exist for the skill |
| Trigger | "Practice" in navigation, a plan item, a skill page or a role page |
| Main flow | 1. The person filters by skill, type, difficulty and state.<br>2. They open a problem and try it.<br>3. They ask for hints one at a time if needed.<br>4. They submit and get immediate feedback.<br>5. After solving it, or after choosing "Show solution", they read the explanation.<br>6. Progress is saved and a next problem is suggested with a reason |
| Alternative flows | Not signed in: problems can be read and closed questions tried; saving and running code need an account. Reported fault: the person gets an answer when it is handled |
| Result | Private progress. No evidence and no public rank |
| Rules | ASM-B02, ASM-B04, ASM-B23, ASM-B27 |
| Input | Answers, hint requests, reports |
| Output | Feedback, hints, solution, progress |
| Permissions | `assessment.practice.use`. Progress is visible only to the person |
| Validation | As for the question type |
| Errors | "Not correct yet. 7 of 10 tests pass" with the category of the failed tests |
| Edge cases | A problem gets a new version: progress stays, marked "Solved on an earlier version". A problem that appears in a live contest is hidden until the contest ends |
| Depends on | ASM-F01, ASM-F02 |
| Integrations | INT-16; none outgoing |
| Screens / Data / API | ASM-S05, ASM-S04 / ASM-E13 / ASM-P13, ASM-P14, ASM-P15, ASM-P16, ASM-P17 |

| ID | The system must |
| --- | --- |
| ASM-F04.R1 | Filter by skill, type, difficulty, expected time, language and own state (new, started, solved) |
| ASM-F04.R2 | Reveal hints one at a time and record how many were used, visible only to the person |
| ASM-F04.R3 | Show the solution only after solving or after an explicit choice, and mark the problem accordingly |
| ASM-F04.R4 | Keep all practice progress private and out of recruiter views, evidence and feeds |
| ASM-F04.R5 | Give a reason with each suggested problem ("Next step in SQL joins") and let the person turn suggestions off |
| ASM-F04.R6 | Take a fault report on every problem and answer the reporter when it is closed |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F04.A1 | Given a wrong answer, when it is submitted, then the person sees which category failed and no hidden test data | ASM-F04.T1 | E2E |
| ASM-F04.A2 | Given a recruiter views a profile, when the person has solved 200 problems, then no practice data is shown | ASM-F04.T2 | security |
| ASM-F04.A3 | Given a visitor without an account, when they try to run code, then they are asked to sign in and their code is still there afterwards | ASM-F04.T3 | E2E |
| ASM-F04.A4 | Given a problem is used in a running contest, when the library is searched, then it is not listed | ASM-F04.T4 | integration |
