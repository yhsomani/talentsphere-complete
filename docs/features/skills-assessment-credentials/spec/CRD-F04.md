# CRD-F04 Employment and education verification

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

R1 depends on this feature for its strongest proof, and many organizations will not answer at first. The design therefore gives the person a useful next step after every outcome and never lets silence look like a bad sign.

| Aspect | Specification |
| --- | --- |
| Objective | Let the organization named in a claim confirm it, once, for all future employers |
| Users | Professionals, graduates; verifiers in companies and institutions; verification staff |
| User story | CRD-F04.U1 As a professional, I want my former employer to confirm my job once, so that later employers need not ask again.<br>CRD-F04.U2 As a personnel officer, I want to answer in under two minutes, so that I can answer at all.<br>CRD-F04.U3 As a person whose employer never replies, I want another way, so that I am not stuck |
| Preconditions | The claim is on the profile |
| Trigger | "Get this verified" beside a job or degree |
| Main flow | 1. The person picks the claim and sees exactly which fields go to whom.<br>2. The system finds the route: a verified organization on the platform goes to its inbox.<br>3. The person agrees and sends.<br>4. A verifier compares with their records and answers: confirm, confirm with changes, not right, or unable to answer. They may confirm listed skills.<br>5. CRD-V03 is sent; the profile shows "Verified by" and the date |
| Alternative flows | **Not on the platform:** staff check the organization's domain from an independent source within 3 working days (config); then a single-use link goes to a work address at that domain. **No reply:** the person is offered a second contact, a named former manager (E2 confirmation), a document review (E1) or a new try after 30 days. **Unable:** the same choices. **Organization closed, or merged outside the platform (records are never merged here):** the successor, or documents. **Changes:** the person accepts the corrected fields into the profile or opens a dispute. **Official document systems:** used from R4 when access is approved |
| Result | A verified claim, or a neutral open end with a next step |
| Rules | CRD-B09, CRD-B10, CRD-B11, CRD-B12, CRD-B13, CRD-B14 |
| Input | Claim, optional contact, consent; answer fields; documents |
| Output | Outcome, date, verifier organization, evidence |
| Permissions | `credentials.verification.request`; `credentials.verification.respond`; `credentials.verification.review` for staff |
| Validation | Consent recorded. Single-use link valid for 14 days. "Not right" needs a reason of 20 to 500 characters that only the person reads. Documents: PDF, PNG or JPEG, up to 5 files of 10 MB |
| Errors | "This organization already has your request from 2 May". "This link has been used or has ended" |
| Edge cases | The verifier is the person: refused. The claim is edited during the check: the result applies to the version sent. Several verifiers answer: the first counts, the second is told. The verifier's organization later turns out to be fake: TRS action revokes its answers. A verifier wants to retract: a new answer with a reason starts a correction. Documents are deleted 30 days after the decision. The person is reminded before sending a document to remove personal data of other people; an upheld privacy report replaces a file in a snapshot as in PLT-F06 |
| Depends on | PRO-F02, ORG-F05 |
| Integrations | INT-02, INT-40; CRD-V03, PRO-V03, REC-V04 |
| Screens / Data / API | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 / CRD-E04, CRD-E05 / CRD-P25, CRD-P26, CRD-P27, CRD-P28, CRD-P29, CRD-P30, CRD-P31, CRD-P32, CRD-P33, CRD-P34 |

| ID | The system must |
| --- | --- |
| CRD-F04.R1 | Show the person the exact fields and the receiving organization, and store consent for the purpose `verification` before sending |
| CRD-F04.R2 | Never use a contact given only by the claimant without an independent check of its domain by staff |
| CRD-F04.R3 | Remind after 5 and 10 days, close after 14 days (config) and offer at least two next steps the same day |
| CRD-F04.R4 | Show others "Not verified" for every outcome except a confirmation, without telling which outcome it was |
| CRD-F04.R5 | Refuse an answer from the claimant, from a member without the permission or with a used link |
| CRD-F04.R6 | Give verifiers only the answer fields in CRD-B12 and no free text to employers |
| CRD-F04.R7 | Create a verified claim automatically when an offer accepted on the platform starts, after both sides confirm the start date |
| CRD-F04.R8 | Remove the verified mark within 10 seconds when a verified field is edited, and offer a new request; accepting the verifier's own corrected values keeps the mark on the new claim version |
| CRD-F04.R9 | Let an organization answer up to 200 requests in one list (config) by confirming row by row |
| CRD-F04.R10 | Tell an outside contact who named them, why and how long the address is kept, and offer "not the right person" and "do not contact me again" without an account. Either answer stops reminders at once, and no later request from anyone sends mail to that address |
| CRD-F04.R11 | Ask for the tie declaration with every answer, by an account or by link. With a declared tie, record no evidence and pass the request to another member with the permission; with no other member, record at most E1 |
| CRD-F04.R12 | Order claim, identity and organization review queues without any use of plan or payment, and set no pay, rank or target for a verifier by the share of positive answers |
| CRD-F04.R13 | Send a random share (config) of `staff_verification` decisions on claims and identity exceptions to a second reviewer, who decides without seeing the first result. A wrong result is corrected under CRD-F06 and the people in CRD-B22 are told |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F04.A1 | Given a verified former employer, when its officer confirms, then the claim shows "Verified by" and has E4 evidence | CRD-F04.T1 | E2E |
| CRD-F04.A2 | Given no answer for 14 days, when the request closes, then the person sees "No reply" with next steps and a recruiter sees "Not verified" | CRD-F04.T2 | integration |
| CRD-F04.A3 | Given the officer answers "not right", when a recruiter opens the profile, then neither the answer nor the reason is visible | CRD-F04.T3 | security |
| CRD-F04.A4 | Given the claimant is also an administrator of the organization, when they answer their own request, then it is refused | CRD-F04.T4 | security |
| CRD-F04.A5 | Given the claimant names a free-mail address as contact, when they send, then no mail goes there and the request waits for a staff check | CRD-F04.T5 | API |
| CRD-F04.A6 | Given two officers answer at the same time, when both submit, then one answer is stored and the other gets `state_conflict` | CRD-F04.T6 | integration |
| CRD-F04.A7 | Given a reviewed document only, when the claim is shown, then it says "Document reviewed" at E1 | CRD-F04.T7 | integration |
| CRD-F04.A8 | Given a contact who chose "do not contact me again", when any person names that address, then no mail is sent and the claimant sees only "This contact can't be used" | CRD-F04.T8 | security |
| CRD-F04.A9 | Given a verifier who declares a tie and another member with the permission, when the answer is sent, then no evidence is recorded and that member gets the request | CRD-F04.T9 | security |
| CRD-F04.A10 | Given a verifier who declares a tie and no other member with the permission, when the answer is sent, then the level is at most E1 | CRD-F04.T10 | integration |
| CRD-F04.A11 | Given two waiting requests, one from a paying organization, when the queue is sorted, then the plan has no effect on the order | CRD-F04.T11 | integration |
| CRD-F04.A12 | Given a sampled decision with a wrong result, when the second reviewer disagrees, then the correction reaches everyone who relied on it | CRD-F04.T12 | integration |
