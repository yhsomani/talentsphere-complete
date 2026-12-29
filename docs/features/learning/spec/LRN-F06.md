# LRN-F06 Guided projects

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | End learning with something the person made and can show |
| Users | Learners; instructors; employers later, through the portfolio |
| User story | LRN-F06.U1 As a learner, I want steps with checks and hints, so that I finish a real piece of work.<br>LRN-F06.U2 As a learner, I want the result as a draft in my portfolio, so that I do not describe it twice |
| Preconditions | Access to a course with a `project` lesson |
| Trigger | Opening the project lesson |
| Main flow | 1. The learner reads the brief, the supplied material and what the result will prove.<br>2. The learner works through steps; each has a goal, a check and up to 3 hints.<br>3. The learner adds results: files, links, text.<br>4. The learner describes which decisions were their own.<br>5. The learner completes the project; a graded project goes to grading as in LRN-F05.<br>6. LRN publishes LRN-V04 and PRJ creates a private draft that the learner may edit and publish |
| Alternative flows | Code or SQL steps use ASM-F02 and ASM-F03. Team project: roles come from PRJ-F05 from R3. The learner deleted the draft: it is made again only on request from the course |
| Result | Project completed; private draft in PRJ; evidence by LRN-B16 |
| Rules | LRN-B16, LRN-B27, LRN-B46 |
| Input | Step confirmations, files, links, reflection |
| Output | Step state, automatic check results, draft project |
| Permissions | The learner only; graders after completion |
| Validation | All required steps done; at least one result; reflection 100 to 3,000 characters |
| Errors | A step check cannot run: "We could not check this step. You can continue"; in a graded project a person looks at it |
| Edge cases | A learner presents someone else's result: report through TRS, and evidence is withdrawn after a decision. Material changes in a new version: the learner keeps the old material |
| Depends on | LRN-F03; PRJ-F01; ASM-F03 for code steps |
| Integrations | INT-06, INT-05; publishes LRN-V04 |
| Screens / Data / API | LRN-S10, LRN-S21 / LRN-E04, LRN-E06, LRN-E08 / LRN-P11, LRN-P25, LRN-P26 |

| ID | The system must |
| --- | --- |
| LRN-F06.R1 | Present a project as 3 to 20 steps, each with a goal, an acceptance check (automatic or by the learner) and optional hints |
| LRN-F06.R2 | Save results and step state continuously, and let the learner work outside the platform and return |
| LRN-F06.R3 | List supplied material apart from the learner's own files, and pass on to PRJ only files that the course may share |
| LRN-F06.R4 | Publish LRN-V04 once for each completed project, after grading if it is graded, so that PRJ holds one private draft |
| LRN-F06.R5 | Never publish, share or announce the project itself |
| LRN-F06.R6 | Claim E3 only for a project scored by a named grader or by ASM checks that cover the outcome; otherwise E1 |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F06.A1 | Given a completed project, when LRN-V04 is delivered twice, then PRJ holds one private draft that names the course | LRN-F06.T1 | integration |
| LRN-F06.A2 | Given a required step that is open, when the learner completes the project, then the system names the step and publishes nothing | LRN-F06.T2 | API |
| LRN-F06.A3 | Given a supplied dataset that may not be shared, when the draft opens, then the dataset is absent and a note says so | LRN-F06.T3 | E2E |
| LRN-F06.A4 | Given an ungraded project, when evidence is recorded, then its level is E1 | LRN-F06.T4 | integration |
| LRN-F06.A5 | Given another signed-in person, when they request the project, then they get "not found" | LRN-F06.T5 | security |
