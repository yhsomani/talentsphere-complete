# CAR-F04 Career path explorer

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show routes other people took, or that editors describe, without claiming to predict. |
| Users | Students, career switchers, professionals; people under 18 in a reduced form. |
| User story | CAR-F04.U1 As a teacher I want to see roles that people with my background moved to so that I can consider options I had not heard of.<br>CAR-F04.U2 As a student I want to know how certain a path is so that I do not treat one story as a rule. |
| Preconditions | None for browsing. |
| Trigger | "Explore paths", a role page, or an exploring goal. |
| Main flow | 1. The person picks a starting role or background, a target, or neither.<br>2. The system lists steps between roles.<br>3. Each step shows source, number of people, period, middle time, the range for the middle half, and a confidence label.<br>4. The person opens a step to see what usually changes: skills, training, licence, typical trade-offs.<br>5. They set a role as a goal, or save the path to an exploring goal. |
| Alternative flows | A. Too few people: only the editorial description is shown, or "Not enough data yet".<br>B. A route needs a licence or degree in the chosen country: this is shown first, with its source.<br>C. List view in place of the diagram. |
| Result | Nothing is stored except what the person saves. |
| Rules | CAR-B12, CAR-B19 |
| Input | Start, target, country, field. |
| Output | Paths and steps with their basis. |
| Permissions | Everyone, signed in or not. Editors with `career.path.manage` draft and retire editorial paths; a second editor approves. |
| Validation | Role from the taxonomy. |
| Errors | No path between the two roles: "We found no route in our data. That does not mean there is none." with related roles. |
| Edge cases | A step is common only because one employer dominates: any step where one organization supplies over half of the people is not shown as data. Pay is not shown inside a path; a link leads to job ranges with their source. A person withdraws consent: their history leaves the next monthly computation. |
| Depends on | SKL-F06, PLT-F09. |
| Integrations (INT and event IDs) | INT-15, INT-37, INT-43; INT-41 |
| Screens / Data / API | CAR-S05, CAR-S06, CAR-S13 / CAR-E05 / CAR-P17, CAR-P18, CAR-P43, CAR-P44, CAR-P45, CAR-P46, CAR-P47 |

| ID | The system must |
| --- | --- |
| CAR-F04.R1 | Compute data-based steps monthly and only from career histories whose owners agreed to group use. |
| CAR-F04.R2 | Show source, number of people, period, median, middle-half range and confidence label on every data-based step. |
| CAR-F04.R3 | Suppress any step with fewer than 10 people or with more than half of them from one organization. |
| CAR-F04.R4 | Avoid the words "chance", "probability" and "you will" and state "This describes other people, not you." |
| CAR-F04.R5 | Provide the same information as a list for screen readers and small screens. |
| CAR-F04.R6 | Let an editor write career paths, require a second reviewer who is never the author to approve before publishing, show a review date and allow retirement (GAP-495) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F04.A1 | Given a step with 9 people, when the path is shown, then the step has no figures and the count is not revealed. | CAR-F04.T1 | unit |
| CAR-F04.A2 | Given a step with 45 people from 2023 to 2026, when shown, then source, 45, the period, the range and "medium" appear. | CAR-F04.T2 | UI |
| CAR-F04.A3 | Given a person withdraws consent, when the next monthly computation runs, then their history is not in any count. | CAR-F04.T3 | integration |
| CAR-F04.A4 | Given a person aged 15, when they open a path, then no pay figure or job link is present. | CAR-F04.T4 | security |
| CAR-F04.A5 | Given a drafted path, when the author tries to publish it, then publishing is refused until another person approves | CAR-F04.T5 | security |
| CAR-F04.A6 | Given a published editorial path, when an editor with `career.path.manage` retires it with a reason, then it is gone from search and from its own address, and the record keeps the approver and the retirement time. A person without the permission is refused. | CAR-F04.T6 | security |
