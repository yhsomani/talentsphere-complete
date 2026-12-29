# LRN-F07 Learning paths and specializations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Order several courses towards one result without making people repeat what they can prove |
| Users | Learners; instructors, institutions and learning administrators as path authors |
| User story | LRN-F07.U1 As a learner, I want to see the whole route with time and cost, so that I can decide before the first course.<br>LRN-F07.U2 As an experienced person, I want proven skills to count, so that I start where I am.<br>LRN-F07.U3 As an institution, I want a capstone at the end, so that the credential proves ability |
| Preconditions | Path published; its courses published |
| Trigger | "Start path", or an assignment by an organization |
| Main flow | 1. The learner reads steps, prerequisites, effort and price.<br>2. The system marks steps already met by completed courses or evidence.<br>3. The learner starts; each course gets its own enrolment when opened.<br>4. The learner completes the steps, then the capstone.<br>5. A named grader scores the capstone.<br>6. CRD issues the path credential |
| Alternative flows | Choice step: "2 of these 4 courses". Exemption: the learner sends evidence and a named person decides. Bundle price: one order, several grants, by PAY |
| Result | Path enrolment `completed`; credential issued by CRD |
| Rules | LRN-B06, LRN-B10, LRN-B28, LRN-B29 |
| Input | Path structure; exemption request with evidence |
| Output | Route with state, remaining effort, credential |
| Permissions | Learn: the person. Author: `learning.path.manage` |
| Validation | 2 to 20 steps; no circular prerequisites; exactly one capstone for a credential-bearing path |
| Errors | A course in the path is withdrawn: the step shows the replacement or "waived by the path owner", never a dead end |
| Edge cases | A course finished on an older version counts. A step is added later: people already on the path keep their route and are offered the new one |
| Depends on | LRN-F02; SKL-F03; CRD-F02 |
| Integrations | INT-04, INT-05, INT-16; consumes SKL-V02; publishes LRN-V03 with `subject_kind` path |
| Screens / Data / API | LRN-S01, LRN-S05, LRN-S11, LRN-S12 / LRN-E10, LRN-E21 / LRN-P05, LRN-P27, LRN-P28, LRN-P29, LRN-P30, LRN-P31, LRN-P32 |

| ID | The system must |
| --- | --- |
| LRN-F07.R1 | Show total effort, total price, each step's state and the reason for each enforced prerequisite before the start |
| LRN-F07.R2 | Mark a step as met when its course is completed or when E3 or E4 evidence covers all of its listed skills, and name that evidence |
| LRN-F07.R3 | Refuse a path with circular or unreachable prerequisites when it is saved |
| LRN-F07.R4 | Answer an exemption request within 5 working days (config) by a named person with a reason |
| LRN-F07.R5 | Complete a path only when all required steps are met and the capstone is passed |
| LRN-F07.R6 | Require the path owner to replace or waive the step of a withdrawn course within 14 days (config); after that the step is waived automatically |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F07.A1 | Given step B needs A and A needs B, when the author saves, then the system refuses and names both steps | LRN-F07.T1 | unit |
| LRN-F07.A2 | Given E3 evidence for all skills of step 1, when the learner starts the path, then step 1 is met with a link to the evidence | LRN-F07.T2 | integration |
| LRN-F07.A3 | Given all steps met and a failed capstone, when progress is shown, then the path is not complete and no credential is requested | LRN-F07.T3 | integration |
| LRN-F07.A4 | Given a step met by evidence, when SKL-V02 revokes that evidence before completion, then the step opens again and the learner is told why | LRN-F07.T4 | integration |
