# REC-F14 Hire handover

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A hire reaches onboarding and the HR system once, complete and correct |
| Users | `recruiter` with the permission, `people_admin` |
| User story | REC-F14.U1 As a recruiter I check the data and send the hire on.<br>REC-F14.U2 As an HR colleague I start onboarding without retyping |
| Preconditions | Accepted offer; conditions of the offer marked as met or waived |
| Trigger | REC-V04, then "Hand over" |
| Main flow | 1. The page lists every field, its source and the receiver.<br>2. The recruiter corrects and confirms.<br>3. ORG prepares the invitation; the HR system gets the hire if connected.<br>4. The employee number comes back.<br>5. On the start date a person confirms "Started" |
| Alternative flows | No connection: a file with the same fields.<br>Receiver refuses: the missing field is named and the hire is sent again.<br>Start date moves: an update is sent.<br>Did not start: a cancellation goes out and the record becomes `offer_closed` |
| Result | One hire in the receiver, with its reference stored |
| Rules | REC-B28 |
| Input | Department, location, manager, confirmed fields |
| Output | Handover state, receiver reference |
| Permissions | `recruitment.handover.send` |
| Validation | All fields required by the receiver's mapping |
| Errors | No answer: "We are checking whether it arrived. Do not send it again." |
| Edge cases | Two people confirm at once: one handover.<br>Offer ended after handover: a cancellation is required and shown as a task.<br>Internal hire: no invitation, only a change of unit and role (INT-46) |
| Depends on | REC-F07, ORG-F09 |
| Integrations | INT-22, INT-46, INT-51 |
| Screens / Data / API | REC-S21 / REC-E09 / REC-P64, REC-P65, REC-P66 |

| ID | The system must |
| --- | --- |
| REC-F14.R1 | show every field and its receiver before anything is sent |
| REC-F14.R2 | create at most one hire for each accepted offer, also after a lost answer |
| REC-F14.R3 | send no scorecard, note, test result, adjustment or equality data |
| REC-F14.R4 | send a correction or cancellation when the start date changes or the person does not start |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F14.A1 | Given the receiver stored the hire but its answer was lost / When the retry runs / Then the receiver has one hire and the reference is stored | REC-F14.T1 | integration |
| REC-F14.A2 | Given a handover payload / When it is inspected / Then only the fields of INT-51 are present | REC-F14.T2 | security |
| REC-F14.A3 | Given "Did not start" / When it is recorded / Then the invitation closes, a cancellation is sent and figures no longer count a hire | REC-F14.T3 | integration |
