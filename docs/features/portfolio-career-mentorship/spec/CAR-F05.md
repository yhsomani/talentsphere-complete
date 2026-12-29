# CAR-F05 Readiness view

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help a person decide whether to apply now, and what would help most, dimension by dimension. |
| Users | Job seekers. |
| User story | CAR-F05.U1 As a job seeker I want to see which part of my preparation is thin so that I work on that part and not on everything.<br>CAR-F05.U2 As a cautious applicant I want to be told that I may apply anyway so that a view does not stop me. |
| Preconditions | A role or job goal. |
| Trigger | "How ready am I?" on a goal. |
| Main flow | 1. The system evaluates the six dimensions by the table above.<br>2. Each shows its state, reasons, unknowns and one action.<br>3. The page says "You can apply whenever you want. This view is only for you." |
| Alternative flows | A. The person disagrees and gives a reason; the note is shown beside the state and changes nothing else.<br>B. Any dimension can be hidden. |
| Result | A computed view. Nothing is sent to an employer. |
| Rules | CAR-B07, CAR-B08, CAR-B13 |
| Input | Goal, gap snapshot, profile facts, answers on practical conditions. |
| Output | Six dimension cards. |
| Permissions | Owner only. |
| Validation | Personal note up to 300 characters. |
| Errors | One source fails: that dimension shows "We could not check this now"; the others work. |
| Edge cases | A disability adjustment or a care duty affects a practical condition: the page never suggests hiding or changing it. Career break: earlier experience still counts in full, and the break is not mentioned. |
| Depends on | CAR-F02. |
| Integrations (INT and event IDs) | INT-15, INT-23. |
| Screens / Data / API | CAR-S07 / CAR-E01, CAR-E04 / CAR-P03, CAR-P16 |

| ID | The system must |
| --- | --- |
| CAR-F05.R1 | Give each of the six dimensions one of `ready`, `nearly`, `needs_work`, `unknown` or `not_needed`, with reasons. |
| CAR-F05.R2 | Offer no total, average, percentage, progress ring or comparison with others on this view, in the API or in exports. |
| CAR-F05.R3 | Show the sentence that the person may apply at any time, on every version of the view. |
| CAR-F05.R4 | Refuse every request for this view by anyone except the owner, including staff outside a logged support grant. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F05.A1 | Given two required items `claimed_not_proven` out of nine, when evaluated, then "Skills shown" is `needs_work` and names both. | CAR-F05.T1 | unit |
| CAR-F05.A2 | Given the API answer, when its fields are checked against the contract, then no numeric total exists. | CAR-F05.T2 | API |
| CAR-F05.A3 | Given a recruiter with the person's application, when they request the view, then the answer is 404. | CAR-F05.T3 | security |
| CAR-F05.A4 | Given the work preference on place is unanswered, when evaluated, then "Practical conditions" is `unknown` with the question to answer. | CAR-F05.T4 | unit |
| CAR-F05.A5 | Given any readiness result, also one with every line `needs_work`, when the view opens, then the sentence that the person may apply at any time is shown | CAR-F05.T5 | UI |
