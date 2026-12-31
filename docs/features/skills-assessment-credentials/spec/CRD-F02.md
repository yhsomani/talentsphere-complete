# CRD-F02 Credential issuing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Issue signed certificates and badges that state what was done, under which conditions and for how long they count |
| Users | Instructors, institutions, employers, event organizers |
| User story | CRD-F02.U1 As an institution, I want certificates to go out when results are final, so that nobody waits for paper.<br>CRD-F02.U2 As an employer, I want the criteria on the certificate, so that I know what it means |
| Preconditions | The organization is verified. A template is published |
| Trigger | LRN-V03, ASM-V02, EVT-V03, EVT-V04, CAM-V02, FRL-V03 with a template; or a manual or bulk issue |
| Main flow | 1. An authorized person creates a template: kind, title, criteria, conditions, skills, expiry, design.<br>2. A second look by preview; then publishing.<br>3. A source event or a person issues.<br>4. The system checks issuer, template, duplicate and the holder's confirmed name.<br>5. It signs, stores, sends CRD-V01 and tells the holder |
| Alternative flows | Bulk issue from a CSV: preview by row, then a background job with a report. A recipient without an account gets an email to claim it. Signing is unavailable: the item waits as "Certificate pending" and is retried hourly |
| Result | A signed credential with a check code |
| Rules | CRD-B02, CRD-B03, CRD-B04, CRD-B07, CRD-B21, SKL-B08 |
| Input | Template fields; recipients; dates |
| Output | Credential, PDF, check code, issue report |
| Permissions | `credentials.template.manage`; `credentials.credential.issue` with step-up for manual and bulk issue |
| Validation | Title 5 to 120, criteria 50 to 2,000 characters. 0 to 20 skills. Bulk up to 5,000 rows (config). A template that declares a controlled assessment must name its identity check and supervision method |
| Errors | "Row 31: this person already holds this certificate". "Verify your organization before issuing" |
| Edge cases | The template changes after issue: earlier credentials keep their version. The same event arrives twice: one credential. The issuer is restricted between event and signing: nothing is issued and the holder sees who must act |
| Depends on | CRD-F01, ORG-F05 |
| Integrations | INT-04, INT-08, INT-26, INT-32, INT-33; CRD-V01, ORG-V02 |
| Screens / Data / API | CRD-S02, CRD-S04, CRD-S05, CRD-S06, CRD-S07 / CRD-E01, CRD-E02, CRD-E09 / CRD-P10, CRD-P11, CRD-P12, CRD-P13, CRD-P14, CRD-P15, CRD-P22, CRD-P47, CRD-P49, CRD-P50 |

| ID | The system must |
| --- | --- |
| CRD-F02.R1 | Refuse issuing by an organization that is not verified or is restricted at the moment of signing |
| CRD-F02.R2 | Require criteria and conditions in every template and print them on the credential page |
| CRD-F02.R3 | Sign each credential with the issuer's own key held in the key service; no person and no application log can read a private key |
| CRD-F02.R4 | Issue at most one active credential for a holder, template and source, however often the event arrives |
| CRD-F02.R5 | Ask the holder to confirm the printed name before the first credential is issued |
| CRD-F02.R6 | Report a bulk issue by row as issued, waiting for claim, duplicate or refused with the reason |
| CRD-F02.R7 | Keep old public keys published after a rotation, so that earlier signatures can still be checked |
| CRD-F02.R8 | Let the issuer cancel or re-address a credential that awaits claim, and let the recipient answer "This is not me" without an account, which voids the invitation and erases the address (GAP-482) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F02.A1 | Given an unverified organization, when it issues by API, then the answer is `rule_violated` with GEN-B30 | CRD-F02.T1 | security |
| CRD-F02.A2 | Given LRN-V03 arrives twice, when processing ends, then one certificate exists | CRD-F02.T2 | integration |
| CRD-F02.A3 | Given a CSV of 100 rows with 3 duplicates and 2 bad dates, when it is issued, then 95 are issued and 5 rows show their reason | CRD-F02.T3 | integration |
| CRD-F02.A4 | Given one changed character in the signed content, when the signature is checked, then it is invalid | CRD-F02.T4 | security |
| CRD-F02.A5 | Given a key was rotated, when an older credential is checked, then it is still valid | CRD-F02.T5 | integration |
| CRD-F02.A6 | Given a credential awaiting claim at a wrong address, when the recipient answers that it is not them, then the invitation is void and the address is erased | CRD-F02.T6 | security |
