# LRN-F20 Scholarships and financial aid

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Open paid learning to people who cannot pay, by rules that are known in advance |
| Users | Learners; sponsors (organizations and the platform); decision-makers |
| User story | LRN-F20.U1 As a learner, I want to know the criteria, the number of places and the decision date, so that I can judge my chance.<br>LRN-F20.U2 As a sponsor, I want to fund places and see the effect without seeing private circumstances.<br>LRN-F20.U3 As a decision-maker, I want applications in one form, so that I treat them equally |
| Preconditions | Open aid programme for the course or path |
| Trigger | "Apply for aid" on a course page |
| Main flow | 1. The sponsor sets courses, criteria, share of the price, places and dates; PAY confirms the funding.<br>2. The learner answers short questions; a document is asked for only if a criterion needs it.<br>3. A named person decides against the criteria.<br>4. Approved: PAY creates the price grant and LRN opens an aid grant on the enrolment.<br>5. The learner starts within 30 days (config) |
| Alternative flows | Partial aid: the rest is paid at checkout. Criterion that the system can check (for example student of a partner institution): approval may be immediate, a decline never is. More suitable applicants than places: the published order, by default a random draw among those who meet the criteria |
| Result | Award with decision and reason; funded access |
| Rules | LRN-B06, LRN-B44 |
| Input | Criteria answers, statement, optional document |
| Output | Decision, funded enrolment, sponsor totals |
| Permissions | `learning.aid.manage`, `learning.aid.decide`; the applicant sees their own |
| Validation | Statement 50 to 1,500 characters; one open application for each programme and person |
| Errors | Places used up during the application: the draft is kept and other programmes are shown |
| Edge cases | Decision-maker knows the applicant: must hand over. Award not used: the place returns after 30 days. False statement found: a person decides; learning results stay. Applicants under 18 cannot apply, because the award is a contract |
| Depends on | LRN-F02; PAY-F03 |
| Integrations | PAY-F03 through its interface; consumes PAY-V03; INT-40, INT-39 |
| Screens / Data / API | LRN-S38, LRN-S39 / LRN-E19, LRN-E22 / LRN-P92, LRN-P93, LRN-P94, LRN-P95, LRN-P96, LRN-P97, LRN-P98 |

| ID | The system must |
| --- | --- |
| LRN-F20.R1 | Publish criteria, amount, places, deadline and decision date before the first application, and refuse stricter criteria afterwards |
| LRN-F20.R2 | Record a named person, a criterion and a reason for every decline |
| LRN-F20.R3 | Never award more places than are funded, also with simultaneous decisions |
| LRN-F20.R4 | Hide aid as the source of access from instructors, co-learners, employers, certificates and reviews |
| LRN-F20.R5 | Give sponsors only totals (applications, awards, starts, completions) for groups of at least 10 |
| LRN-F20.R6 | Delete statements and documents 90 days (config) after the decision, and keep the decision |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F20.A1 | Given 1 place left, when two decision-makers approve two people at once, then one approval succeeds and the other is told that no place is left | LRN-F20.T1 | integration |
| LRN-F20.A2 | Given an aid-funded learner, when the instructor opens the learner list, then nothing shows how access was funded | LRN-F20.T2 | security |
| LRN-F20.A3 | Given a decline without a reason, when it is saved, then it is refused | LRN-F20.T3 | API |
| LRN-F20.A4 | Given a decision 91 days ago, when the retention job has run, then the statement is gone and the decision remains | LRN-F20.T4 | integration |
