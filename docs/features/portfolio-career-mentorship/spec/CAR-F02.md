# CAR-F02 Skill gap view

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show what a role asks for, what the person has shown, what is unknown, and one useful action for each. |
| Users | All individuals with a role or job goal. |
| User story | CAR-F02.U1 As a career switcher I want to see which requirements I already meet so that I do not start from zero.<br>CAR-F02.U2 As a self-taught developer I want to know whether I lack a skill or only lack proof so that I spend time on the right thing. |
| Preconditions | An open goal with a role or job. |
| Trigger | Opening the goal's gap page. |
| Main flow | 1. The system reads the requirements and their source.<br>2. It reads the person's skill records, evidence and dates.<br>3. It gives each requirement one state by CAR-B04.<br>4. It lists required items first, then preferred, each with state, reason, evidence used and one next action.<br>5. The person opens any item to see why. |
| Alternative flows | A. "I have this": the person adds the skill or evidence, and the item is computed again.<br>B. "Not relevant for me": the item moves to a separate list with an optional reason and can return.<br>C. Compare with one job instead of the role profile.<br>D. Add the action to the plan. |
| Result | A dated snapshot. Nothing is written to SKL. |
| Rules | CAR-B03, CAR-B04, CAR-B05, CAR-B06, CAR-B07, CAR-B08 |
| Input | Goal, requirement source, person's corrections. |
| Output | Requirement list with states and reasons, counts in words, difference from the last snapshot. |
| Permissions | Owner only. |
| Validation | The source must have at least 3 requirements; otherwise the page says there is too little to compare. |
| Errors | Source unavailable: the last snapshot is shown with its date. |
| Edge cases | A job lists 25 required skills: the page says that posts often ask for more than is needed and shows which 8 appear most often in similar posts. Two sources disagree on level: both are shown and the lower one is used for the state. Evidence is revoked: the state changes, with "Proof was withdrawn on …". |
| Depends on | CAR-F01, SKL-F06. |
| Integrations (INT and event IDs) | INT-13, INT-15, INT-16, INT-43; consumes SKL-V01, SKL-V02, SKL-V03, SKL-V04. |
| Screens / Data / API | CAR-S03 / CAR-E04 / CAR-P03, CAR-P06, CAR-P07 |

| ID | The system must |
| --- | --- |
| CAR-F02.R1 | Give every requirement exactly one state using the order in CAR-B04. |
| CAR-F02.R2 | Show for each item the evidence used, its level and date, and one sentence that explains the state. |
| CAR-F02.R3 | Show the source name, date and number of posts used above the list. |
| CAR-F02.R4 | Summarize only as counts in words, for example "9 required: 5 shown, 2 need proof, 2 we don't know yet". |
| CAR-F02.R5 | Offer one action for each open item, chosen by its state: tell us (`not_shown`), learn (`below_level`), prove (`claimed_not_proven`), renew (`proof_old`). |
| CAR-F02.R6 | Order open required items by how often the source asks for them, then alphabetically, and state that order. |
| CAR-F02.R7 | Compute the view within 2 seconds for 60 requirements and 200 personal skills. |
| CAR-F02.R8 | Compute again within 5 minutes (config) after an evidence event for the person. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F02.A1 | Given a required skill at level 3 and a person with level 3 and only E0, when the view is computed, then the state is `claimed_not_proven` and the action is a way to prove it. | CAR-F02.T1 | unit |
| CAR-F02.A2 | Given no skill record for a required item, when shown, then the words are "We don't know yet" and not "missing" or "gap". | CAR-F02.T2 | UI |
| CAR-F02.A3 | Given every combination of level, evidence, freshness and importance, when computed, then the state equals the gap table. | CAR-F02.T3 | unit |
| CAR-F02.A4 | Given a preferred item that is not met, when listed, then it is under "Could add" and not counted as open. | CAR-F02.T4 | unit |
| CAR-F02.A5 | Given a credential behind a met item is revoked, when the event is processed, then the state changes and the reason is shown. | CAR-F02.T5 | integration |
| CAR-F02.A6 | Given 60 requirements and 200 skills, when the page is requested, then the 95th percentile of server time is under 2 seconds. | CAR-F02.T6 | performance |
