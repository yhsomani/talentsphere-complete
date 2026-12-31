# LRN-F05 Assignments and peer review

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Peer review makes graded work possible at low prices, and fails when peers disappear. The fallback in LRN-B25 is therefore part of the feature and not an operational detail.

| Aspect | Specification |
| --- | --- |
| Objective | Assess real work with a clear rubric, useful feedback and an end date that does not depend on others |
| Users | Learners as authors and reviewers; instructors, faculty and teaching assistants as graders |
| User story | LRN-F05.U1 As a learner, I want to see the rubric before I start, so that I know what good means.<br>LRN-F05.U2 As a reviewer, I want calibration samples, so that I judge fairly.<br>LRN-F05.U3 As an instructor, I want a queue sorted by waiting time, so that nobody waits too long.<br>LRN-F05.U4 As a learner, I want to answer a similarity finding, so that I am heard before a decision |
| Preconditions | Published assignment with rubric; learner has access; a reviewer has submitted their own work first |
| Trigger | Opening the assignment; submitting; a review being assigned |
| Main flow | 1. The learner reads task, rubric, due date, late rule, AI rule and grading method.<br>2. The learner works; the draft saves itself.<br>3. The learner confirms authorship and submits.<br>4. The system scans files and runs the similarity check if the task uses it.<br>5. Peer path: the learner calibrates, gives 3 reviews and receives 3.<br>6. The system combines the reviews; a grader handles disagreement.<br>7. The learner reads scores by criterion and comments, and rates the usefulness of each review |
| Alternative flows | Grading by a named person: straight to the queue, with the times of LRN-B25. Resubmission allowed: `returned`, then a new submission. Team work: one submission lists its members, and each confirms their part; an unconfirmed part does not block submitting. Extension: asked for on the assignment page |
| Result | Grade by criterion with grader type, or `accepted_ungraded`; progress updated |
| Rules | LRN-B16, LRN-B20, LRN-B21, LRN-B22, LRN-B23, LRN-B24, LRN-B25, LRN-B26, LRN-B46 |
| Input | Text, files, links, declaration of sources and AI use; review scores and comments; grade |
| Output | Grade, comments, similarity indicator, decision reasons |
| Permissions | `learning.submission.create`; `learning.peer_review.create` for assigned work; `learning.submission.grade`; `learning.grade.change` for a released grade |
| Validation | Text up to 50,000 characters; up to 10 files of 100 MB (config); every criterion scored; review comment of at least 40 characters |
| Errors | File fails the safety scan: the file is named, others are kept. After the last date: "Closed on 12 March. You can ask for an extension." Reviewer writes their own name in a comment: warning before sending |
| Edge cases | Few peers: fallback times apply. Author withdraws while under review: reviews already given still count for the reviewers. Reviewer recognizes the author: "I know whose work this is" returns it without penalty. Empty or copied reviews are discarded and replaced. Reviewer restricted: open reviews go to others |
| Depends on | LRN-F03; ASM-F07 (rubric component); PLT-F06 |
| Integrations | INT-05; PLT-V01 for file scans; similarity service behind an LRN adapter; TRS-F03 for appeals |
| Screens / Data / API | LRN-S08, LRN-S09, LRN-S21, LRN-S28 / LRN-E07, LRN-E08, LRN-E09 / LRN-P15, LRN-P16, LRN-P17, LRN-P18, LRN-P19, LRN-P20, LRN-P21, LRN-P22, LRN-P23, LRN-P24, LRN-P59, LRN-P108 |

| ID | The system must |
| --- | --- |
| LRN-F05.R1 | Show rubric, due date in the learner's time zone, late rule, grading method, AI rule and use of similarity checks before the learner starts |
| LRN-F05.R2 | Freeze a submission at the moment of submitting and give a receipt with time and file hashes |
| LRN-F05.R3 | Apply the late rule to the server's receipt time after the 15-minute grace period, counting days from the due time, and show the deduction as a separate line |
| LRN-F05.R4 | Remove author names, pictures and file metadata from what reviewers see, and never show either side the other's name |
| LRN-F05.R5 | Never assign a review of one's own or a team member's work, or of a person whom either side has blocked |
| LRN-F05.R6 | Require 2 calibration samples and weight reviews as LRN-B23 states |
| LRN-F05.R7 | Compute the peer score as the weighted median by criterion, and send differences above 40 points to a named grader |
| LRN-F05.R8 | Reassign, escalate and finally accept without a score at the times of LRN-B25, for peer reviewed work and for work graded by a named person, but never a capstone, which goes to another named grader; tell the learner at each step what happens next |
| LRN-F05.R9 | Present similarity as matched passages with sources and the sentence "This is an indicator, not a finding", and block a penalty until the learner has answered or 7 days have passed |
| LRN-F05.R10 | Keep every grade change with grader, time and reason, and allow one regrade request within 14 days (config) |
| LRN-F05.R11 | Accept a complete team submission when some members have not confirmed their part, mark those parts "not confirmed", and give evidence from it only to members who confirm before the end of 48 hours (config) after the deadline, or after submitting when the task has none. A team grade counts for confirmed members only. An empty peer review is discarded only by a grader, never automatically. |
| LRN-F05.R12 | Let a person listed on a team submission decline or remove their name, and tell the submitter and the grader (GAP-491) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F05.A1 | Given a deadline of 18:00 and the 10-point rule, when work arrives at 18:14, then nothing is deducted; when it arrives at 18:20, then 10 points are deducted and shown | LRN-F05.T1 | unit |
| LRN-F05.A2 | Given three peer scores of 80, 78 and 20 for one criterion, when they are combined, then the submission goes to a named grader | LRN-F05.T2 | unit |
| LRN-F05.A3 | Given only 1 review after 10 days and no grade 7 days later, when the timer runs, then the work is `accepted_ungraded`, the course can be completed and no E3 claim is sent for it | LRN-F05.T3 | integration |
| LRN-F05.A4 | Given a reviewer who reads the assigned work through the API, then the answer contains no author ID, name or original file name | LRN-F05.T4 | security |
| LRN-F05.A5 | Given a similarity indicator of 85%, when a grader applies a penalty before the learner answered and before 7 days, then the action is refused | LRN-F05.T5 | API |
| LRN-F05.A6 | Given two graders with the same submission open, when both save, then the second sees the first grade and chooses | LRN-F05.T6 | integration |
| LRN-F05.A7 | Given a person without the grading permission in this course, when they open the queue, then they get "not found" | LRN-F05.T7 | security |
| LRN-F05.A8 | Given a reviewer who hands work back because they know the author, then the review is `returned`, another person gets the work and the reviewer is not marked as late | LRN-F05.T8 | integration |
| LRN-F05.A9 | Given a task graded by a named person and no grade 17 days after submission, when the timer runs, then it is `accepted_ungraded`, its weight leaves the score and the course can be completed | LRN-F05.T9 | integration |
| LRN-F05.A10 | Given a capstone with no grade 17 days after submission, when the timer runs, then it is not `accepted_ungraded` and another grader named by the course staff has it | LRN-F05.T10 | integration |
| LRN-F05.A11 | Given a course whose only instructor has been restricted for 14 days, when the timer runs, then it is withdrawn under LRN-B45 and each learner who can no longer finish is offered a refund | LRN-F05.T11 | integration |
| LRN-F05.A12 | Given a team of 4 with one unconfirmed part, when the lead submits before the deadline, then the submission is received and that member gets no evidence until they confirm | LRN-F05.T12 | integration |
| LRN-F05.A13 | Given a team submission that lists a person, when they say they did not take part, then their name is removed and both are told | LRN-F05.T13 | security |
