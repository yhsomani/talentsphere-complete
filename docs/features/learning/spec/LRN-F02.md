# LRN-F02 Course page and enrolment

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a person judge a course before paying, and give access exactly once for the right reason |
| Users | Learners; learning administrators who assign courses; sponsors |
| User story | LRN-F02.U1 As a learner, I want to see outcomes, requirements, assessed work, price and refund terms on one page, so that nothing surprises me later.<br>LRN-F02.U2 As a learner, I want to try sample lessons, so that I can judge the teaching.<br>LRN-F02.U3 As an employee, I want an assigned course to appear ready to start, so that I do not pay for it |
| Preconditions | Course `published`. Enrolment needs a signed-in person who meets the age and region rules |
| Trigger | "Enrol", an assignment (ORG-V04), an approved aid award, or a cohort place |
| Main flow | 1. The person reads the page and samples a lesson.<br>2. The person selects self-paced or a cohort.<br>3. The system shows what they will get: version, access length, certificate, evidence level, completion rule.<br>4. Free: the system enrols. Paid: PAY checkout opens.<br>5. On PAY-V01 the system opens a grant and starts the enrolment.<br>6. The person lands on the first lesson |
| Alternative flows | Already enrolled: the button says "Continue". Prerequisite not proven: advice and "Enrol anyway". Assigned: no checkout; an earlier personal enrolment is linked only after the learner agrees. Aid available: link to the application. Subscription includes the course: "Included in your plan" |
| Result | One `active` enrolment pinned to the current version with an open grant; LRN-V02 |
| Rules | LRN-B01, LRN-B06, LRN-B07, LRN-B08, LRN-B10, LRN-B15, LRN-B28, LRN-B39, LRN-B45 |
| Input | Course, cohort (optional), source, order reference for paid access |
| Output | Enrolment, confirmation, receipt by PAY |
| Permissions | Page: public. Enrol: `learning.enrolment.create`. Assign: `organizations.training.assign`. Add or move: `learning.enrolment.manage` |
| Validation | Course accepts learners; cohort has a place; region allowed; one enrolment for each person and course |
| Errors | Payment pending: "Your payment is being confirmed. You will get access as soon as it is." Cohort full: the next dates and a self-paced option. Sales paused: "This course is not taking new learners now" |
| Edge cases | Paid twice in two tabs: one grant, and the second order goes to PAY for refund. Refund while another grant is open: access stays. Leaving and returning: old progress returns. Leaving an employer: that grant closes; certificates and evidence stay. Aged 13 to 17: free, school or guardian enrolments only; a paid course says "A guardian can buy this from their own account" |
| Depends on | LRN-F01; PAY-F02 |
| Integrations | INT-28, INT-27, INT-39; consumes PAY-V01, PAY-V02, PAY-V03, ORG-V04, ORG-V02, ORG-V03; publishes LRN-V02; INT-36 |
| Screens / Data / API | LRN-S03, LRN-S04, LRN-S05 / LRN-E01, LRN-E02, LRN-E05 / LRN-P02, LRN-P06, LRN-P07, LRN-P08, LRN-P09, LRN-P10, LRN-P99 |

| ID | The system must |
| --- | --- |
| LRN-F02.R1 | Show on the course page: outcomes with their lessons and tasks, requirements, outline with lesson types and lengths, graded items with weights, completion rule, evidence level, instructor, price, access length, refund terms from PAY, last update, version notes, completion rate and reviews |
| LRN-F02.R2 | Offer at least 1 sample lesson, or 5% of the content time if that is more (config), without enrolment |
| LRN-F02.R3 | Create at most one enrolment for each person and course, and add a further grant when a new source arrives. An organization assignment over a personal enrolment adds its grant only after the learner accepts; until then, and after a refusal, the organization sees only "assigned, not started" and nothing from the personal enrolment |
| LRN-F02.R4 | Open a purchase grant only after PAY-V01, never from the browser's return address |
| LRN-F02.R5 | Close a purchase grant within 60 seconds of PAY-V02 and end access only if no other grant is open |
| LRN-F02.R6 | Keep grades, notes, completion and credentials readable after access has ended |
| LRN-F02.R7 | Start an assigned enrolment within 5 minutes of ORG-V04 (where the person already enrolled on their own, ask for their agreement instead, LRN-P99) and tell the learner who assigned it, the due date and what the organization can see |
| LRN-F02.R8 | Let the learner leave at any time, state what stays, and restore progress when they return |
| LRN-F02.R9 | Show an enrolled learner a new major version with the differences, what carries over and the date on which support of their version ends |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F02.A1 | Given a paid order, when PAY-V01 is delivered three times, then one enrolment with one purchase grant exists | LRN-F02.T1 | integration |
| LRN-F02.A2 | Given an enrolment with a purchase grant and an organization grant, when the order is refunded, then the lessons stay open | LRN-F02.T2 | integration |
| LRN-F02.A3 | Given only a purchase grant, when the order is refunded, then lessons answer "access ended" and notes and grades still open | LRN-F02.T3 | E2E |
| LRN-F02.A4 | Given a paid course, when a person asks the enrolment operation for free access, then it answers 402 and no enrolment exists | LRN-F02.T4 | security |
| LRN-F02.A5 | Given a cohort with one place, when two people enrol at the same moment, then one gets it and the other sees the next dates | LRN-F02.T5 | integration |
| LRN-F02.A6 | Given a learner on version 2.0, when 3.0 is published, then the learner stays on 2.0 until they accept the offer | LRN-F02.T6 | E2E |
| LRN-F02.A7 | Given a learner who deletes their account, when erasure has run, then the enrolment has no personal data and the completion rate of past periods is unchanged | LRN-F02.T7 | integration |
| LRN-F02.A8 | Given a personal enrolment, when an organization assigns the same course and the learner refuses, then no grant is added and the organization sees "assigned, not started" with no progress, score or date | LRN-F02.T8 | security |
