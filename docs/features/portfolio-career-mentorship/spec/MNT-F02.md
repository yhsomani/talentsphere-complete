# MNT-F02 Mentor discovery

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help a person find a few suitable mentors and understand why each is shown. |
| Users | Mentees of 18 or older; visitors may browse. |
| User story | MNT-F02.U1 As a career switcher I want mentors who made the same move so that advice fits.<br>MNT-F02.U2 As a Hindi speaker with little money I want to filter by language and free sessions. |
| Preconditions | Approved mentors exist. |
| Trigger | "Find a mentor", a plan item of the kind "meet", or a gap action. |
| Main flow | 1. The person says what they need help with, or the active goal fills it in.<br>2. They filter by topic, language, free or price, format, mentor kind and free time.<br>3. Each result shows topics with proof level, kind, language, price, next free time and up to 3 reasons.<br>4. They open the mentor page and choose an offering. |
| Alternative flows | A. No result: the narrowest filter is named; group sessions and communities on the topic are offered.<br>B. Save a mentor.<br>C. Browse without the goal: reasons use the filters only. |
| Result | A chosen offering. |
| Rules | MNT-B02, MNT-B19, MNT-B21, MNT-B22 |
| Input | Need, filters, sort. |
| Output | List with reasons, mentor page. |
| Permissions | Everyone reads approved mentors. Blocked people do not see each other. |
| Validation | Need up to 200 characters; price range inside the configured limits. |
| Errors | Search unavailable: saved mentors and topics are shown. |
| Edge cases | A new mentor without reviews is labelled "New", and at least 1 of every 10 results is new when suitable ones exist. All slots taken: the mentor stays in the list with "No free time in 60 days". Times are shown in the viewer's zone. |
| Depends on | MNT-F01, PLT-F03. |
| Integrations (INT and event IDs) | INT-18, INT-41, INT-45; consumes CAR-V01, SOC-V03. |
| Screens / Data / API | MNT-S03, MNT-S04 / MNT-E01, MNT-E02 / MNT-P10, MNT-P11, MNT-P12, MNT-P48 |

| ID | The system must |
| --- | --- |
| MNT-F02.R1 | Show reasons for each suggested mentor, taken only from topics, moves in the career history the mentor published, language, format and free time. |
| MNT-F02.R2 | Never use or offer gender, age, religion, caste or a photo as a filter or reason. |
| MNT-F02.R3 | Offer sorting by match with stated need, next free time, price and newest, and name the sort in use. |
| MNT-F02.R4 | Show the total price with tax on the list. |
| MNT-F02.R5 | Return results within 1 second (95th percentile) for 20,000 mentors. |
| MNT-F02.R6 | Answer "not found" for mentor pages and leave out all marketplace links for people under 18. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F02.A1 | Given an active goal and three suitable mentors, when the list opens, then each shows at least one true reason and no number that rates the match. | MNT-F02.T1 | E2E |
| MNT-F02.A2 | Given the person was blocked by a mentor, when they search or open the address, then that mentor is not found. | MNT-F02.T2 | security |
| MNT-F02.A3 | Given a person aged 16, when they open the mentor list, then the answer is "not found". | MNT-F02.T3 | security |
| MNT-F02.A4 | Given 20,000 mentors and three filters, when searched, then the target in MNT-F02.R5 is met. | MNT-F02.T4 | performance |
