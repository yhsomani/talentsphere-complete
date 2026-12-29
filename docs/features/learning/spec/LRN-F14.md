# LRN-F14 Course reviews

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Tell future learners what people who did the work think |
| Users | Learners; instructors; visitors |
| User story | LRN-F14.U1 As a learner, I want to rate clarity, usefulness and match with the description separately, so that my review helps.<br>LRN-F14.U2 As a visitor, I want to see how far a reviewer got, so that I can weigh the review |
| Preconditions | Enrolment with 25% (config) of required items completed |
| Trigger | "Write a review"; one invitation at completion |
| Main flow | 1. The learner scores three aspects and overall, and writes text.<br>2. The system adds progress and version.<br>3. The review is published after an automatic safety check.<br>4. The instructor may reply once |
| Alternative flows | Edit at any time; the date shows it. Reported review: TRS decides. How access was funded is never shown |
| Result | Published review; average updated |
| Rules | LRN-B37, LRN-B44 |
| Input | Scores 1 to 5, text, public name choice |
| Output | Review, average, distribution |
| Permissions | `learning.course_review.create` for the own enrolment. Reply: course staff |
| Validation | Text empty or 30 to 3,000 characters |
| Errors | Too early: "You can review after 3 more required items" |
| Edge cases | Refunded learners keep a review if the threshold was met. A burst of similar reviews is held for TRS-F04. Erasure: text and name are removed; the score stays in the total |
| Depends on | LRN-F03; TRS-F01 |
| Integrations | INT-35, INT-41 |
| Screens / Data / API | LRN-S03, LRN-S29, LRN-S32 / LRN-E15 / LRN-P03, LRN-P70, LRN-P71, LRN-P72 |

| ID | The system must |
| --- | --- |
| LRN-F14.R1 | Accept a review only from the holder of an enrolment with at least 25% progress who is not an author, co-author or member of the publishing organization |
| LRN-F14.R2 | Show progress and version beside each review, and let readers filter by completed learners |
| LRN-F14.R3 | Publish the average and distribution from 10 reviews and count one review for each enrolment |
| LRN-F14.R4 | Show reviews removed for policy reasons as a count with a link to the policy, and give instructors no means to hide a review |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F14.A1 | Given 20% progress, when the learner posts a review through the API, then it is refused with rule LRN-B37 | LRN-F14.T1 | API |
| LRN-F14.A2 | Given a co-author with an enrolment, when they post a review, then it is refused | LRN-F14.T2 | security |
| LRN-F14.A3 | Given 9 reviews, when the page is shown, then the reviews are visible and no average is shown | LRN-F14.T3 | integration |
