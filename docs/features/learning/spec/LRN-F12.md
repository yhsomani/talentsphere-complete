# LRN-F12 Course quality review and publishing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep false claims, unusable lessons and unsafe content out, without slowing down good instructors |
| Users | `staff_content_reviewer`; instructors; organizations with their own approval |
| User story | LRN-F12.U1 As an instructor, I want a decision by a known date with exact points, so that I can plan.<br>LRN-F12.U2 As a reviewer, I want the differences since the last version, so that I check what changed.<br>LRN-F12.U3 As a learner, I want the course to have been checked, so that I do not waste my time |
| Preconditions | Draft passes the readiness check |
| Trigger | Submission; a sample after publishing; reports or a sharp fall in ratings |
| Main flow | 1. The submission enters the queue with its due time.<br>2. A reviewer without a conflict claims it.<br>3. The reviewer works through the checklist and samples lessons.<br>4. The reviewer approves, requests changes or rejects, with a reason for each point.<br>5. The author publishes at once or on a set date.<br>6. The system updates the catalogue and offers the version to learners |
| Alternative flows | Minor and patch: automatic checks only. Course visible only inside one organization: a holder of `learning.course.approve` who is not an author decides, and the platform samples safety and captions. Quality alert: a new review opens; the course stays online unless harm is likely |
| Result | Decision stored; version `published`; LRN-V01 |
| Rules | LRN-B09, LRN-B17, LRN-B35, LRN-B36, LRN-B45 |
| Input | Checklist results, comments, decision |
| Output | Decision with points, publication, notice to learners |
| Permissions | `learning.quality_review.decide` (staff); `learning.course.approve`; `learning.course.publish`; `learning.course.archive`; `learning.course.unpublish` (staff) |
| Validation | Every item answered; each "not met" has a comment and a place |
| Errors | Due time will be missed: the author is told before it passes, with a new time |
| Edge cases | The submitted version is frozen; editing means taking it back. A claim expires after 2 working days (config) without work. After two refusals on the same point another reviewer takes the third round |
| Depends on | LRN-F11; TRS-F02 |
| Integrations | INT-35; publishes LRN-V01, LRN-V07; consumes TRS-V01 and TRS-V02; INT-41 |
| Screens / Data / API | LRN-S19, LRN-S22, LRN-S24, LRN-S25 / LRN-E16, LRN-E02 / LRN-P61, LRN-P62, LRN-P65, LRN-P66, LRN-P67, LRN-P68, LRN-P109, LRN-P110 |

Review checklist. Items marked "auto" are checked by the system before a person looks. The key is stored with each result.

| Key | Item | Check |
| --- | --- | --- |
| `outcomes` | Outcomes | Observable, covered by required content, no promise of a job, salary or result |
| `effort` | Effort (auto, then sampled) | Range agrees with media and reading length |
| `accuracy` | Accuracy and currency | Sampled lessons are correct and name the versions of tools or laws they depend on |
| `teaching` | Teaching | Clear sequence, examples, practice before grading |
| `assessment` | Assessment | Graded items test the outcomes; the rubric can be used by someone else |
| `access` | Access (auto, then sampled) | Captions, transcripts, text alternatives, contrast, keyboard use of interactive parts |
| `production` | Sound and picture (auto, then sampled) | Speech is understandable, text is readable on a phone |
| `rights` | Rights | The author confirms ownership or a licence for all material |
| `safety` | Safety and law | No harmful instructions, discrimination, hidden advertising or requests to pay elsewhere |
| `honesty` | Honest page | Title, summary, requirements and instructor facts match the content |

| ID | The system must |
| --- | --- |
| LRN-F12.R1 | Track the due time of LRN-B36 (5 and 2 working days, config) and show it to author and reviewer |
| LRN-F12.R2 | Prevent a reviewer with a conflict of interest under LRN-B36 from claiming the review |
| LRN-F12.R3 | Show reviewers the differences from the last published version and the automatic results |
| LRN-F12.R4 | Require a checklist item, a place and a reason for every requested change |
| LRN-F12.R5 | Publish approved versions atomically: page, new enrolments and offers to learners use the same version, and search follows within 60 seconds |
| LRN-F12.R6 | Sample at least 5% (config) of minor versions within 14 days |
| LRN-F12.R7 | Allow one appeal of a rejection, decided by a different reviewer under the appeal rules of TRS-F03 and kept on the version review (LRN-P109, LRN-P110) |
| LRN-F12.R8 | Require a reason and show the count of affected learners before a sold course is paused or withdrawn, tell them, and keep their access or refund under LRN-B45 (GAP-486) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F12.A1 | Given a reviewer who co-authors another course with the author, when they claim the review, then it is refused | LRN-F12.T1 | API |
| LRN-F12.A2 | Given a "not met" item without a comment, when the reviewer decides, then the system asks for the comment | LRN-F12.T2 | UI |
| LRN-F12.A3 | Given an approved version and a publication date, when the time comes, then page, search and new enrolments show the new version within 60 seconds | LRN-F12.T3 | E2E |
| LRN-F12.A4 | Given a harmful lesson confirmed by trust staff, when TRS-V01 arrives, then the lesson is hidden for all learners and completion does not require it | LRN-F12.T4 | integration |
| LRN-F12.A5 | Given an instructor, when they call the decision operation, then it is refused | LRN-F12.T5 | security |
| LRN-F12.A6 | Given a claimed review, when the author takes the version back, then the version is `draft`, the review is `cancelled` and the reviewer is told | LRN-F12.T6 | integration |
| LRN-F12.A7 | Given a sold course, when the owner withdraws it, then learners are told and keep access or get a refund under LRN-B45 | LRN-F12.T7 | E2E |
| LRN-F12.A8 | Given a rejected version, when the author appeals, then a reviewer other than the first decides and the statement, outcome and answer are kept with the review | LRN-F12.T8 | integration |
