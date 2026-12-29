# CAM-F01 Internship marketplace

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Internships do not get their own posting or application system. A second system would split search, tracking and safety. JOB publishes and receives; CAM supplies the terms that make a post an internship.

| Aspect | Specification |
| --- | --- |
| Objective | Let students find internships with known stipend, length, mentor and learning goals, and let employers publish them honestly |
| Users | Students and recent graduates aged 18 or older; `recruiter`; `staff_trust_analyst` for the unpaid check |
| User story | **CAM-F01.U1** As a student, I want stipend, length, hours and goals before I apply, so that I choose something I can afford and learn from.<br>**CAM-F01.U2** As a recruiter, I want to add internship terms to a normal post, so that applicants reach my existing pipeline.<br>**CAM-F01.U3** As a trust analyst, I want to check unpaid internships before they are public, so that students are not exploited |
| Preconditions | The organization is verified (ORG-F05); a draft JOB posting has work type "internship" |
| Trigger | The recruiter chooses "Internship" while creating a post; the student opens "Internships" |
| Main flow | 1. The recruiter creates a post in JOB and chooses "Internship".<br>2. The terms step asks for stipend, weeks, hours, start window, mentor, learning goals, credit and possible conversion to a job.<br>3. The system validates and marks the terms `ready`.<br>4. JOB publishes the post.<br>5. A student searches, filters by stipend, weeks, place and start, and opens the page.<br>6. The student applies through JOB-F05 |
| Alternative flows | **Unpaid:** the recruiter picks a reason and confirms the declaration; terms go to `in_review`; the analyst approves or refuses with a reason; the recruiter can edit and submit again.<br>**Mentor not known yet:** the post says "Mentor to be named before start"; the placement cannot start without one.<br>**Change after publishing:** a permitted change notifies applicants |
| Result | A published post with ready terms; applications in JOB and REC as for any job |
| Rules | CAM-B01, CAM-B02, CAM-B03, CAM-B04, CAM-B05 |
| Input | Terms fields of CAM-S03; job fields of JOB-F01 |
| Output | "Stipend INR 15,000 a month" or "Unpaid: credit required by your programme"; weeks, hours, mentor, goals, conversion statement |
| Permissions | Read: public. Edit: `campus.internship.manage`. Unpaid decision: `campus.internship.review` (staff) |
| Validation | Stipend above 0 when paid; weeks and hours in range; 1 to 8 goals of 10 to 200 characters; unpaid needs reason and declaration |
| Errors | Publishing without ready terms: "Finish the internship terms first". Unpaid not allowed: "Unpaid internships are not allowed for this location. Add a stipend" |
| Edge cases | Part stipend, part benefits: only money counts as stipend. A range is allowed when the maximum is at most twice the minimum. A post moved to a region where unpaid is not allowed returns to `draft`. A student who applies to two posts of one employer has two applications |
| Depends on | JOB-F01, JOB-F05, ORG-F05 |
| Integrations | Consumes JOB-V01, JOB-V02; search through INT-41; pipeline through INT-19 |
| Screens / Data / API | CAM-S01, CAM-S02, CAM-S03 / CAM-E01, JOB-E01 / CAM-P01, CAM-P02, CAM-P03, CAM-P04, CAM-P76 |

| ID | The system must |
| --- | --- |
| CAM-F01.R1 | store internship terms once for each posting of work type internship and refuse publication until the terms are `ready` |
| CAM-F01.R2 | require a stipend amount, currency and period, or the unpaid flag with one listed reason and a declaration by a named person |
| CAM-F01.R3 | refuse an unpaid internship outside the limits of CAM-B03 before it reaches a reviewer |
| CAM-F01.R4 | show the label "Unpaid" with its reason in search results and at the top of the page |
| CAM-F01.R5 | offer filters for minimum stipend, paid only, weeks, hours, start month, work mode and place; "Paid only" is on by default and visible as a filter |
| CAM-F01.R6 | refuse a worse stipend, stipend period or maximum hours after the first application |
| CAM-F01.R7 | refuse text in the terms that asks applicants for money and send the post to TRS as a risk signal |
| CAM-F01.R8 | remove posts with refused or withdrawn terms from search within the search freshness target |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F01.A1 | Given a paid 12-week draft with valid terms, when the recruiter publishes, then the post is public and shows stipend, weeks, hours, mentor and goals | CAM-F01.T1 | E2E |
| CAM-F01.A2 | Given a draft with no stipend and no unpaid reason, when publishing is tried, then it is refused and the stipend field is named | CAM-F01.T2 | API |
| CAM-F01.A3 | Given an unpaid internship of 12 weeks, when it is submitted, then it is refused under CAM-B03 and no review case is created | CAM-F01.T3 | unit |
| CAM-F01.A4 | Given one application, when the recruiter lowers the stipend, then the change is refused with `rule_violated` and rule CAM-B05 | CAM-F01.T4 | API |
| CAM-F01.A5 | Given a member without `campus.internship.manage`, when they send terms for the posting, then 403 is returned and nothing changes | CAM-F01.T5 | security |
| CAM-F01.A6 | Given two recruiters edit the same terms, when the second saves an old version, then 412 is returned and both versions are shown | CAM-F01.T6 | integration |
