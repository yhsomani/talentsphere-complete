# LRN-F11 Course authoring studio

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make it easier to build a good course than a poor one |
| Users | Instructors; `content_author` in organizations; faculty |
| User story | LRN-F11.U1 As an instructor, I want to start from outcomes and attach lessons to them, so that nothing is missing.<br>LRN-F11.U2 As an instructor, I want to work with co-authors without overwriting each other.<br>LRN-F11.U3 As an instructor, I want to see what a change means for current learners before I publish it.<br>LRN-F11.U4 As a co-author, I want to accept my share before sales start |
| Preconditions | Instructor capability, or `learning.course.create` in an organization. To sell: an approved seller account (PAY-F06) |
| Trigger | "New course", "New version" or an import |
| Main flow | 1. The author states audience, outcomes, skills, language and level.<br>2. The author builds modules and lessons and links them to outcomes.<br>3. The author uploads media; captions are drafted, then checked by the author.<br>4. The author adds quizzes and tests from ASM, assignments and projects.<br>5. The author sets the completion rule and access length, and links the price product in PAY.<br>6. The author previews as a learner on phone and desktop.<br>7. The readiness list is empty; the author submits |
| Alternative flows | Import from a package (LRN-F18). AI drafts an outline or captions: labelled and accepted part by part. New version: the studio copies the published one and lists differences while editing |
| Result | A complete draft version ready for review |
| Rules | LRN-B01, LRN-B02, LRN-B09, LRN-B11, LRN-B17, LRN-B18, LRN-B34 |
| Input | Course facts, outline, lessons, files, rubric, rules, author shares |
| Output | Draft version, readiness list, difference list, preview link |
| Permissions | `learning.course.create`, `learning.course.update`, `learning.course.submit`. Course roles: owner (all), co-author (content), assistant (grade and answer) |
| Validation | Fields as in LRN-S20 and LRN-S21; video up to 5 GB and 3 hours (config, PLT-F06); 1 to 50 modules; 1 to 500 lessons |
| Errors | Upload interrupted: resumes. Conversion failed: reason and accepted formats. Someone else changed the lesson: both versions side by side |
| Edge cases | A co-author leaves: content stays, shares follow LRN-B34. The owner's account closes: an organization's course stays with it; an independent course passes to a co-author who accepts, otherwise it is withdrawn under LRN-B45. A lesson is deleted while learners are on it: it stays in their version |
| Depends on | PLT-F06; ASM-F05; PAY-F06 for paid courses |
| Integrations | INT-42 for AI drafts; PLT-V01; PAY interface for product and split |
| Screens / Data / API | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 / LRN-E01, LRN-E02, LRN-E03, LRN-E04, LRN-E07 / LRN-P51, LRN-P52, LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P57, LRN-P58, LRN-P59, LRN-P60, LRN-P61, LRN-P63, LRN-P64 |

| ID | The system must |
| --- | --- |
| LRN-F11.R1 | Save every change within 2 seconds after typing stops, show the save time, and keep restore points for 30 days |
| LRN-F11.R2 | Let several authors edit different lessons at once, show who is where, and refuse a stale write with both versions shown |
| LRN-F11.R3 | Show which outcomes have no required lesson or graded item and which lessons serve no outcome |
| LRN-F11.R4 | Draft captions for uploaded media and count them as present only after an author has confirmed them for each lesson |
| LRN-F11.R5 | Classify the changes of a new version as patch, minor or major by LRN-B09 and state how many learners are affected |
| LRN-F11.R6 | Preview the draft exactly as a learner sees it, at phone, tablet and desktop width, without recording progress |
| LRN-F11.R7 | Block sale until every listed author has accepted a share and the shares add up to 100% |
| LRN-F11.R8 | Restrict each draft to its authors, assigned reviewers and people with a preview link that expires after 14 days (config) |
| LRN-F11.R9 | Run a readiness check that lists each problem with a link to its place |
| LRN-F11.R10 | Let an author discard an unpublished course after every co-author is told, with a 30-day restore (config) (GAP-488) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F11.A1 | Given a video with unconfirmed captions, when the author submits, then the readiness list blocks it and links to that lesson | LRN-F11.T1 | integration |
| LRN-F11.A2 | Given two authors in the same lesson, when the second saves an old version, then nothing is overwritten and both texts are shown | LRN-F11.T2 | E2E |
| LRN-F11.A3 | Given a published version, when the author adds a required lesson, then the version type becomes major and cannot be set to minor | LRN-F11.T3 | unit |
| LRN-F11.A4 | Given shares of 60% and 30%, when the authors try to open sales, then the system refuses and shows the missing 10% | LRN-F11.T4 | API |
| LRN-F11.A5 | Given the browser closes during typing, when the author returns, then at most the last 2 seconds of typing are lost | LRN-F11.T5 | E2E |
| LRN-F11.A6 | Given a person who is no author, when they open a draft address, then they get "not found" | LRN-F11.T6 | security |
| LRN-F11.A7 | Given a draft with a co-author, when the owner discards it, then the co-author is told and it can be restored for 30 days | LRN-F11.T7 | API |
