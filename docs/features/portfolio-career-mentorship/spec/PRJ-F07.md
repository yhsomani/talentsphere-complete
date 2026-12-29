# PRJ-F07 Project opportunities

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help people find real work to practise on, without turning unpaid labour into a product. |
| Users | Learners, volunteers, maintainers, non-profit bodies, institutions. |
| User story | PRJ-F07.U1 As a learner I want beginner open-source issues that match my skills so that I can make a first contribution.<br>PRJ-F07.U2 As a charity I want to describe a defined task so that a volunteer knows the time it takes.<br>PRJ-F07.U3 As a student I want to find a writer for my project so that the team is complete. |
| Preconditions | Poster is 18 or older and allowed by PRJ-B17. |
| Trigger | "Find a project" or "Post an opportunity". |
| Main flow | 1. The poster chooses collaborator, open-source issue or volunteer work.<br>2. They state the task, outcome, skills, hours a week, end date, place and what the person gets from it.<br>3. Checks run and the post opens.<br>4. People filter and read, and see which of their skills match and which would be new.<br>5. A person sends a short message of interest with chosen projects.<br>6. The poster accepts or declines each by hand.<br>7. An accepted person joins the project as a contributor. |
| Alternative flows | A. Open-source issue: the person goes to the source host; the page records interest only.<br>B. The poster pauses, fills or closes the post; everyone waiting is told.<br>C. The end date passes: the post closes and waiting people are told. |
| Result | A contributor on a project, or a clear answer. |
| Rules | PRJ-B09, PRJ-B17, PRJ-B18 |
| Input | Type, title, task, outcome, skills, hours, dates, place, language, licence or repository, seats, message, chosen projects. |
| Output | List with reasons, decisions, team membership. |
| Permissions | Poster manages. Organization posts need `projects.opportunity.publish`. |
| Validation | Hours 1 to 20 a week (config). End date within 6 months. Task 50 to 3,000 characters. 1 to 10 seats. |
| Errors | For-profit poster: "Unpaid work can't be posted by a company. Post a paid job, internship or brief." with links. |
| Edge cases | An organization loses verification: its posts are paused. A suspected paid role described as volunteering goes to trust review. An issue closes at the host: the post closes at the next check. |
| Depends on | PRJ-F05, PLT-F04. |
| Integrations (INT and event IDs) | INT-35, INT-40, INT-41, INT-47; consumes ORG-V02. |
| Screens / Data / API | PRJ-S10, PRJ-S11, PRJ-S12 / PRJ-E08, PRJ-E10 / PRJ-P42, PRJ-P43, PRJ-P44, PRJ-P45, PRJ-P46, PRJ-P47, PRJ-P48, PRJ-P51 |

| ID | The system must |
| --- | --- |
| PRJ-F07.R1 | Refuse a post from an organization that is not a verified non-profit body or institution. |
| PRJ-F07.R2 | Show hours a week, end date, unpaid status and poster on the list card, not only on the detail page. |
| PRJ-F07.R3 | Order the list by date or by matched skills, state which, and never show a match score. |
| PRJ-F07.R4 | Tell every waiting person the outcome when a post is filled or closed. |
| PRJ-F07.R5 | Accept no more people than there are seats, also under simultaneous decisions. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F07.A1 | Given a verified company, when it posts volunteer work, then the post is refused and the paid alternatives are offered. | PRJ-F07.T1 | API |
| PRJ-F07.A2 | Given one seat and two waiting people, when two managers accept different people at once, then one succeeds and one receives 409. | PRJ-F07.T2 | integration |
| PRJ-F07.A3 | Given a post passes its end date with 3 people waiting, when it closes, then each receives one notice. | PRJ-F07.T3 | integration |
| PRJ-F07.A4 | Given a person aged 16, when they open an opportunity address, then the answer is "not found". | PRJ-F07.T4 | security |
| PRJ-F07.A5 | Given a paused post whose end date passes, then the post is `closed` and each waiting person gets one notice | PRJ-F07.T5 | integration |
