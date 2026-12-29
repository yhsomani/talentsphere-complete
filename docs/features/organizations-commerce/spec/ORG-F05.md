# ORG-F05 Organization verification

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-446 limits an organization while a check caused by a takeover signal is open. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | People can trust that an employer or issuer exists and that the people acting for it are allowed to |
| Users | Owners, admins; `staff_verification` |
| User story | **ORG-F05.U1** As an owner I want to prove our organization so that we can hire. **ORG-F05.U2** As a reviewer I want all evidence in one place so that I decide consistently. **ORG-F05.U3** As a candidate I want to see what was checked and when |
| Preconditions | Organization `active`; step-up done |
| Trigger | "Verify your organization"; expiry reminder; change that needs a new check |
| Main flow | 1. Owner sees which evidence their type and country need<br>2. Owner enters legal name and registration number, uploads documents, proves a domain<br>3. System checks the number's format, the register where an interface exists, the domain, and duplicates<br>4. Reviewer compares evidence with independent sources and records each check as passed, failed or not possible<br>5. Reviewer approves or rejects with a reason<br>6. Organization becomes `verified` with an end date; the public page shows what was checked |
| Alternative flows | **More information:** reviewer asks a specific question; owner has 14 days. **Rejected:** reason, what to correct, new request after correction, or appeal through TRS-F03. **Re-verification:** same flow, pre-filled; the old approval stays valid while the review runs, until its grace end. **High risk:** signals from TRS-F04 require a second reviewer |
| Result | Verification state, evidence record, ORG-V01 |
| Rules | ORG-B10, ORG-B11, ORG-B12, ORG-B13, ORG-B14 |
| Input | Legal name, registration type and number, documents, domain, officer name, contact number |
| Output | Decision, checks, valid-until date |
| Permissions | `organizations.verification.submit`; `organizations.verification.decide` for staff |
| Validation | 1 to 6 files, PDF, JPEG or PNG, 10 MB each; number format by country and type; officer name required for a letter |
| Errors | "We could not find this number in the register. Check it, or upload the certificate." |
| Edge cases | Two organizations claim one registration number: both go to one reviewer; branches of the same legal entity are allowed when the first owner confirms. Register interface down: manual path, no automatic failure. Evidence proves false later: revoke and publish ORG-V02. Overseas recruitment of people in India: a licence number is asked for (reported Indian emigration rules, assumption until counsel confirms) |
| Depends on | ORG-F01, TRS-F02 |
| Integrations | INT-35, INT-40, ORG-V01, ORG-V02; INT-59 |
| Screens / Data / API | ORG-S08, ORG-S09 / ORG-E06, ORG-E01 / ORG-P28, ORG-P29, ORG-P30, ORG-P31, ORG-P32 |

| ID | The system must |
| --- | --- |
| ORG-F05.R1 | Show the exact evidence list for the organization's type and country before the person starts |
| ORG-F05.R2 | Refuse approval unless one official check and one authority check are recorded as passed |
| ORG-F05.R3 | Show the review target of 3 working days (config) and tell the owner when it is missed |
| ORG-F05.R4 | Set the end date to 24 months after approval and send reminders 60, 30 and 7 days before |
| ORG-F05.R5 | Move to `lapsed` when the 30-day grace period ends, block new posts, credentials and claims, and leave running applications untouched |
| ORG-F05.R6 | Start a new check when legal name, number, type or country changes, or when all owners change within 30 days |
| ORG-F05.R7 | Show the public: verified or not, legal name, country, kinds of evidence checked, date. Never show documents or officer names |
| ORG-F05.R8 | Refuse a reviewer who has or had in the past 24 months a membership in the organization |
| ORG-F05.R9 | Require a second reviewer when the risk level is high or the decision overturns an earlier one |
| ORG-F05.R10 | Order the review queue without any use of plan or payment (CRD-B21), and set no reviewer pay, rank or target by the share of approvals |
| ORG-F05.R11 | Send a random share (config) of organization decisions to a second reviewer who decides without seeing the first result; correct a wrong result, publishing ORG-V02 where verification is lost |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F05.A1 | Given complete evidence, when the reviewer approves, then the state is `verified`, the date is set and JOB accepts a post | ORG-F05.T1 | E2E |
| ORG-F05.A2 | Given only a proven email domain, when approval is tried, then it is refused with ORG-B11 | ORG-F05.T2 | unit |
| ORG-F05.A3 | Given a lapsed organization with 5 candidates in progress, when a recruiter opens the pipeline, then it works, and publishing a new post answers 422 | ORG-F05.T3 | integration |
| ORG-F05.A4 | Given a verified organization, when its legal name is changed, then a new request opens and the page keeps the earlier verified name until the decision | ORG-F05.T4 | integration |
| ORG-F05.A5 | Given a reviewer who was a member last year, when they open the case, then deciding is not possible | ORG-F05.T5 | security |
| ORG-F05.A6 | Given two reviewers decide at the same time, when both submit, then the second gets 412 and sees the first decision | ORG-F05.T6 | API |
| ORG-F05.A7 | Given two waiting organizations, one paying, when the work list is sorted, then the plan has no effect on the order | ORG-F05.T7 | integration |
| ORG-F05.A8 | Given a sampled organization decision, when the second reviewer opens it, then the first result is not shown until their own is recorded | ORG-F05.T8 | security |
