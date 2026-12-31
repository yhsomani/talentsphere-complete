# CRD-F06 Revocation, correction and dispute

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Fix or withdraw a claim fairly, and tell those who relied on it |
| Users | Issuers, verifiers, holders, staff |
| User story | CRD-F06.U1 As an issuer, I want to correct a misspelled name, so that the certificate stays usable.<br>CRD-F06.U2 As a holder, I want to contest a revocation, so that an error does not cost me a job |
| Preconditions | An issued credential or an answered verification |
| Trigger | An error, an integrity finding, a report, a holder's request, a compromised key |
| Main flow | 1. An authorized person chooses correct, suspend or revoke, with a reason.<br>2. The system shows who is affected and asks for step-up sign-in.<br>3. The holder is told first.<br>4. The status changes, the public page follows, and CRD-V02 or CRD-V04 is sent.<br>5. SKL stops counting the evidence; hiring teams with an open application see a neutral notice |
| Alternative flows | **Dispute:** the holder states what is wrong and adds files; the issuer answers; unresolved cases go to staff, whose decision binds. **Holder request:** a holder can ask for removal of their name from a credential. **Key compromise:** all credentials signed with the key after the suspected date are re-signed or revoked in one supervised job |
| Result | A correct present status and a complete history |
| Rules | CRD-B03, CRD-B08, CRD-B18, CRD-B19, CRD-B22 |
| Input | Action, reason, corrected fields, dispute text, files |
| Output | New status, new credential, notices, decision |
| Permissions | `credentials.credential.revoke`; `credentials.dispute.create`; `credentials.dispute.respond`; `credentials.dispute.decide` for staff who did not act before |
| Validation | Reason from the list plus 20 to 1,000 characters. A dispute within 12 months of the action |
| Errors | "This credential was already replaced on 3 June" |
| Edge cases | A bulk revocation above 50 (config) needs a second person. A dispute succeeds: a corrected credential is issued and linked to the old one; the revoked record is not reopened. The issuer no longer exists: staff decide |
| Depends on | CRD-F02 |
| Integrations | INT-13, INT-35; CRD-V02, CRD-V04, SKL-V02 |
| Screens / Data / API | CRD-S06, CRD-S12, CRD-S13, CRD-S14 / CRD-E03, CRD-E08, CRD-E09, CRD-E10 / CRD-P16, CRD-P17, CRD-P18, CRD-P19, CRD-P39, CRD-P40, CRD-P41, CRD-P42, CRD-P43, CRD-P44, CRD-P47, CRD-P48 |

| ID | The system must |
| --- | --- |
| CRD-F06.R1 | Record every status change with actor, reason class, time and earlier status, and allow no deletion of this history |
| CRD-F06.R2 | Send the holder's notice before any other notice of the same change |
| CRD-F06.R3 | Issue a correction as a new signed credential and point the old page to it |
| CRD-F06.R4 | Show third parties the status and date, never the reason |
| CRD-F06.R5 | Move a dispute to staff after 10 working days without an issuer's answer (config) and decide within 10 more |
| CRD-F06.R6 | Tell the people in CRD-B22 within 24 hours, in neutral words, and never change an application stage |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F06.A1 | Given a revoked badge, when the public page, the profile and an open application are read within 5 minutes, then all show it as not valid | CRD-F06.T1 | E2E |
| CRD-F06.A2 | Given a correction, when the old link is opened, then it says "Replaced" and leads to the new credential | CRD-F06.T2 | E2E |
| CRD-F06.A3 | Given a revocation of 51 credentials by one person, when it is confirmed, then it waits for the named second person, and the requester cannot approve it | CRD-F06.T3 | security |
| CRD-F06.A4 | Given an issuer is silent for 10 working days, when the job runs, then the dispute is with the platform and both sides are told | CRD-F06.T4 | integration |
| CRD-F06.A5 | Given a member without the permission, when they revoke by API, then it is refused and audited | CRD-F06.T5 | security |
