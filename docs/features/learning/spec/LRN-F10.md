# LRN-F10 Course questions and notes

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Get help at the point of confusion, and keep one's own thinking |
| Users | Learners; instructors; teaching assistants |
| User story | LRN-F10.U1 As a learner, I want to ask at the minute I got lost, so that the answer has context.<br>LRN-F10.U2 As an instructor, I want repeated questions together, so that I improve the lesson.<br>LRN-F10.U3 As a learner, I want private notes with time links, so that I can return to the point |
| Preconditions | Enrolment with open access; notes stay readable afterwards |
| Trigger | "Ask" or "Note" in the player |
| Main flow | 1. The learner writes a question; lesson and time are attached.<br>2. The system shows similar answered questions first.<br>3. The question is posted to the course, or privately to the course staff.<br>4. Others answer; an answer by course staff is marked.<br>5. The asker accepts an answer |
| Alternative flows | A question on a graded item is hidden from other learners until course staff release it. Notes work offline |
| Result | Searchable answers; private notes |
| Rules | LRN-B33, LRN-B46 |
| Input | Question title and text; answer; note |
| Output | Thread, notifications, note export |
| Permissions | `learning.course_question.create` with access to the course. Release and hide: course staff with `learning.submission.grade`. Notes: owner only |
| Validation | Title 10 to 150 characters; text up to 5,000; note up to 10,000 |
| Errors | Posting too fast: next possible time. Content of a blocked person is hidden |
| Edge cases | Erased account: questions stay as "Former member", notes are deleted. A lesson is replaced: questions keep the version label |
| Depends on | LRN-F03; TRS-F01 |
| Integrations | INT-35, INT-36, INT-40. An accepted answer here is not evidence; only COM-V02 is |
| Screens / Data / API | LRN-S06, LRN-S17, LRN-S18 / LRN-E13, LRN-E14 / LRN-P44, LRN-P45, LRN-P46, LRN-P47, LRN-P48, LRN-P49, LRN-P50 |

| ID | The system must |
| --- | --- |
| LRN-F10.R1 | Attach lesson, version and media time to each question and open them again from the answer |
| LRN-F10.R2 | Show up to 5 similar answered questions before posting |
| LRN-F10.R3 | Show the course staff's median answer time over 90 days on the course page when at least 10 questions exist, against a target of 3 working days (config) |
| LRN-F10.R4 | Keep notes readable and exportable by their owner after access ends, and by no other person at any time |
| LRN-F10.R5 | Hold questions on graded items from other learners until course staff release them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F10.A1 | Given a question on a graded assignment, when another learner searches, then it is absent until released | LRN-F10.T1 | integration |
| LRN-F10.A2 | Given an organization administrator or staff account, when it requests a learner's notes, then the answer is "not found" and the attempt is logged | LRN-F10.T2 | security |
| LRN-F10.A3 | Given a note written offline and edited on a second device, when both are saved, then the learner sees both texts and chooses | LRN-F10.T3 | E2E |
| LRN-F10.A4 | Given a deleted account, when erasure has run, then its notes are gone and its questions show "Former member" | LRN-F10.T4 | integration |
