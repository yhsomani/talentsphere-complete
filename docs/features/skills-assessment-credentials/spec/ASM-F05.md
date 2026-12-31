# ASM-F05 Assessment builder

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Compose fair timed tests from the bank with sections, rules and scoring |
| Users | Instructors, faculty, recruiters, institutions, event organizers |
| User story | ASM-F05.U1 As a recruiter, I want a 45-minute test for a role from reviewed questions, so that I do not need to write one.<br>ASM-F05.U2 As a faculty member, I want each student to get an equal but different paper, so that copying is harder |
| Preconditions | Permission `assessment.definition.manage`. Approved questions exist |
| Trigger | "New test", or copying a test |
| Main flow | 1. The author chooses the purpose and enters title, target skills and instructions.<br>2. They add sections with fixed questions or rules ("4 of 12 medium SQL questions").<br>3. They set time, order, points, negative marks, pass mark, retakes, AI mode, monitoring mode and what the person sees afterwards.<br>4. The system checks the draft and shows length, skills covered and warnings.<br>5. The author takes a trial attempt.<br>6. They publish and assign people, a group or a job stage |
| Alternative flows | Start from a template for a role. A change after publishing creates a new version for people who have not started |
| Result | A published version and assignments with windows |
| Rules | ASM-B01, ASM-B13, ASM-B19, ASM-B22, ASM-B24 |
| Input | Settings, sections, selection rules, people or groups, window, message |
| Output | Published test, assignment list, invitations |
| Permissions | `assessment.definition.manage` to build, `assessment.definition.publish` to publish (a second person for platform exams), `assessment.assignment.create` to assign |
| Validation | 1 to 20 sections, 1 to 200 questions, 5 to 480 minutes. A rule has at least twice as many approved questions as it draws. Points above 0. The pass mark is 1% to 100%. `controlled` mode only for `validation` and `institution` purposes. An assignment window is at least as long as the test plus the largest adjustment |
| Errors | "Section 2 asks for 6 hard questions and needs at least 12 approved ones. There are 5". For a purpose other than hiring, "This test takes 110 minutes. Consider a shorter one" is a warning, not a block. A hiring test over 90 minutes is refused (ASM-B24) |
| Edge cases | The time zone of the window is shown in the organizer's and the person's zone. A person is assigned twice through two groups: one assignment. A question is retired after publishing: new papers skip it if the pool stays large enough, otherwise the author must act |
| Depends on | ASM-F01 |
| Integrations | INT-09, INT-10, INT-11, INT-40; no outgoing events |
| Screens / Data / API | ASM-S06, ASM-S07 / ASM-E03, ASM-E04, ASM-E05 / ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23, ASM-P24, ASM-P25, ASM-P26, ASM-P72 |

| ID | The system must |
| --- | --- |
| ASM-F05.R1 | Build papers from fixed questions and from selection rules by skill, type and difficulty |
| ASM-F05.R2 | Check the draft for missing keys, thin pools, unreachable pass mark, missing text alternatives and total length before publishing |
| ASM-F05.R3 | Publish a platform exam only after a second named person approves, and create an immutable version on publishing and keep started attempts on their version |
| ASM-F05.R4 | Require a stated AI mode, monitoring mode and result visibility; there is no silent default at publishing |
| ASM-F05.R5 | Assign to people, groups or a hiring stage, once per person, with a window, an attempt limit and a message |
| ASM-F05.R6 | Let the author take a trial attempt that is excluded from statistics and results |
| ASM-F05.R7 | Allow evidence from a hiring or institution test only if the author switches it on, the pass mark is published and at least 10 questions or one graded task cover the skill (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F05.A1 | Given a rule draws 6 from 5 approved questions, when the author publishes, then it is refused with the section named | ASM-F05.T1 | API |
| ASM-F05.A2 | Given a person started version 1, when version 2 is published, then the person finishes version 1 and new starters get version 2 | ASM-F05.T2 | integration |
| ASM-F05.A3 | Given a person is in two assigned groups, when the assignment is sent, then one assignment and one message exist | ASM-F05.T3 | integration |
| ASM-F05.A4 | Given a member without the permission, when they publish through the API, then the answer is 403 | ASM-F05.T4 | security |
| ASM-F05.A5 | Given no AI mode is chosen, when the author publishes, then the field is named as missing | ASM-F05.T5 | UI |
| ASM-F05.A6 | Given a platform exam, when the person who asked to publish approves it, then it is refused and the version stays unpublished | ASM-F05.T6 | security |
