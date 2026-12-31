# LRN-F15 Completion and certificates

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make "completed" mean the same for everyone and turn it into a credential that says what was proven |
| Users | Learners; employers as readers; organizations that assigned the course |
| User story | LRN-F15.U1 As a learner, I want a checklist of what is missing, so that I can finish.<br>LRN-F15.U2 As a learner, I want the certificate to say whether my work was graded, so that it is believed |
| Preconditions | Enrolment `active`; course version with a completion rule |
| Trigger | The last required item completes or a grade arrives |
| Main flow | 1. The system evaluates the rule of the learner's version.<br>2. The enrolment becomes `completed`; LRN-V03 is published.<br>3. The learner confirms the name for the first certificate.<br>4. CRD issues it with outcomes, skills and basis.<br>5. SKL records evidence.<br>6. The learner may add it to the profile or share it |
| Alternative flows | Course without certificate: completion is recorded only. Item waived by the organization with a reason and a second person. Completion found invalid: a named person revokes it, LRN-V08 is published, and the learner can appeal |
| Result | Completed enrolment; at most one valid certificate for it |
| Rules | LRN-B14, LRN-B15, LRN-B16, LRN-B25, LRN-B40 |
| Input | Name confirmation; choice to show the score |
| Output | Completion record, certificate reference, evidence |
| Permissions | The learner. Waive: `learning.completion.override` (organization courses only, two persons). Revoke after a changed grade: `learning.grade.change` |
| Validation | The name is the profile name, marked verified when an identity check matched it |
| Errors | CRD not available: "Certificate pending. Your completion is recorded", with automatic retry. Provider restricted: "Certificate pending: waiting for the course provider" |
| Edge cases | A second certificate is issued only for a new major version completed as such. The provider leaves: the learner keeps the certificate. Name change: reissue through CRD-F06 |
| Depends on | LRN-F03; CRD-F02; SKL-F03 |
| Integrations | INT-04, INT-05, INT-13; publishes LRN-V03, LRN-V08; consumes CRD-V01, CRD-V02 |
| Screens / Data / API | LRN-S30, LRN-S32 / LRN-E05, LRN-E06 / LRN-P08, LRN-P22, LRN-P37, LRN-P73, LRN-P100, LRN-P101 |

| ID | The system must |
| --- | --- |
| LRN-F15.R1 | Show at any time each required item, its state, the current weighted score and what is still needed |
| LRN-F15.R2 | Evaluate completion on the server within 10 seconds of the last change, and publish LRN-V03 exactly once for each completion |
| LRN-F15.R3 | Send the completion basis (`completed` or `graded`), the skill claims and the credential template in LRN-V03, so that CRD can issue once for each enrolment and template |
| LRN-F15.R4 | Have the certificate state outcomes, skills, course version, effort, basis, issuer and date; the score appears only if the learner chooses |
| LRN-F15.R5 | Claim E1 for completion, and E3 only for skills covered by graded items that meet LRN-B16 |
| LRN-F15.R6 | Refuse the words degree, diploma and licence in the title of a certificate template used by a platform course |
| LRN-F15.R7 | Require a named person and a reason to waive an item or revoke a completion, and tell the learner. A waiver also needs approval by a second named person, never the requester |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F15.A1 | Given all lessons complete and a weighted score of 58% with a pass mark of 60%, when the rule runs, then the course is not complete and the page names the graded items that can still be improved | LRN-F15.T1 | unit |
| LRN-F15.A2 | Given two final events processed at once, when completion is reached, then one LRN-V03 and one certificate exist | LRN-F15.T2 | integration |
| LRN-F15.A3 | Given a course whose lessons were only confirmed, when it is completed, then LRN-V03 claims E1 | LRN-F15.T3 | integration |
| LRN-F15.A4 | Given a revoked completion, when LRN-V08 is processed, then the credential shows "revoked", the evidence stops counting and the learner sees the reason and the appeal link | LRN-F15.T4 | E2E |
| LRN-F15.A5 | Given CRD is down for an hour, when it returns, then the certificate is issued without action by the learner | LRN-F15.T5 | integration |
| LRN-F15.A6 | Given a learner who calls the certificate operation before completion, then it answers 409 | LRN-F15.T6 | API |
| LRN-F15.A7 | Given a completed course, when a person with `learning.grade.change` revokes it with a reason, then the enrolment is active again, LRN-V08 is published and the learner sees the reason and the appeal link | LRN-F15.T7 | integration |
| LRN-F15.A8 | Given a waiver request, when the requester approves it, then it is refused, and the item stays open until the named second person approves | LRN-F15.T8 | security |
