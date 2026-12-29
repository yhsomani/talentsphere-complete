# PRJ-F06 Project review and feedback

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give the owner critique they can act on, from people they chose. |
| Users | All individuals who ask; peers, mentors and experts who answer. |
| User story | PRJ-F06.U1 As a designer I want to ask two specific questions so that the feedback is about what I can change.<br>PRJ-F06.U2 As a reviewer I want a clear structure so that I can be honest and useful in ten minutes. |
| Preconditions | A saved project. Reviewers are people the owner may contact under MSG rules, or a mentor in a booking. |
| Trigger | "Ask for feedback". |
| Main flow | 1. The owner picks up to 10 people and writes 1 to 3 questions.<br>2. Each reviewer receives a request and read access to that project only.<br>3. The reviewer fills in the three parts and any answers.<br>4. The owner reads it and marks what helped.<br>5. The owner can turn a next step into a plan item. |
| Alternative flows | A. The reviewer declines or does not answer in 21 days: the access ends.<br>B. Both agree to show the feedback on the project page.<br>C. The reviewer retracts it: it is removed everywhere.<br>D. Either side reports the exchange. |
| Result | Private feedback for the owner. No evidence and no score. |
| Rules | PRJ-B16, PRJ-B18 |
| Input | Reviewers, questions, the three parts, relationship. |
| Output | Feedback list; for the reviewer, how many of their reviews were marked helpful. |
| Permissions | Owner and the reviewer read their exchange. Readers see it only when both agreed. |
| Validation | Each question 10 to 200 characters. Each of the three parts 20 to 1,500 characters. |
| Errors | Part missing: "Add one next step. It can be small." Access ended: "This request has closed." |
| Edge cases | The project changes after feedback: the feedback shows which version it was about. The project is `confidential`: the reviewer sees the same limited view as other readers, and the owner is told so before sending. The project is deleted: open requests close. |
| Depends on | PRJ-F01. |
| Integrations (INT and event IDs) | INT-35, INT-40. |
| Screens / Data / API | PRJ-S03, PRJ-S09 / PRJ-E07 / PRJ-P38, PRJ-P39, PRJ-P40, PRJ-P41 |

| ID | The system must |
| --- | --- |
| PRJ-F06.R1 | Give a reviewer read access only to the requested project and end it when the request closes or after 21 days (config). |
| PRJ-F06.R2 | Require all three parts before the feedback can be sent. |
| PRJ-F06.R3 | Offer no numeric rating anywhere in this feature. |
| PRJ-F06.R4 | Show feedback to others only while both the owner and the reviewer agree; either can end it. |
| PRJ-F06.R5 | Record the project version that the feedback refers to and mark feedback on an older version. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F06.A1 | Given a request to a reviewer for an `only_me` project, when the reviewer opens it, then they can read that project and none of the owner's other private projects. | PRJ-F06.T1 | security |
| PRJ-F06.A2 | Given two of three parts filled, when the reviewer sends, then it is refused with the message on the missing part. | PRJ-F06.T2 | UI |
| PRJ-F06.A3 | Given feedback shown publicly, when the reviewer ends their agreement, then it is gone from the page at the next request. | PRJ-F06.T3 | integration |
| PRJ-F06.A4 | Given 21 days without an answer, when the reviewer opens the link, then access is refused with "This request has closed." | PRJ-F06.T4 | API |
