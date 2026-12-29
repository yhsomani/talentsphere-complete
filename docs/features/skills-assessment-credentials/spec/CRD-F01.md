# CRD-F01 Credential wallet

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | One place for everything a person has earned or can prove, with full control of who sees it |
| Users | All individuals |
| User story | CRD-F01.U1 As a graduate, I want my degree, certificates and badges together, so that I can show them when needed.<br>CRD-F01.U2 As a holder, I want to stop a shared link, so that I control my data |
| Preconditions | An account |
| Trigger | A credential is issued, a claim is verified, or the person adds one |
| Main flow | 1. The person opens "Credentials" and sees items grouped as verified, not verified and expired.<br>2. They open one and see issuer, dates, criteria, linked skills, status and history.<br>3. They show it on the profile or create a share link with an end date.<br>4. They see each active link, how often it was opened, and can stop it |
| Alternative flows | Add from elsewhere: upload a PDF or image, or enter a link; it is stored as "Uploaded by you", E0, with the offer to verify. A credential sent by email before the person had an account is claimed after confirming that address |
| Result | A private wallet with chosen views |
| Rules | CRD-B01, CRD-B05, CRD-B06, CRD-B20 |
| Input | File, title, issuer, dates, link options |
| Output | Wallet list, share link, PDF |
| Permissions | `credentials.credential.share`; holder only |
| Validation | PDF, PNG or JPEG up to 10 MB. Issue date not in the future. Share end date 1 day to 24 months. At most 20 active links for each credential |
| Errors | "This file could not be checked for safety. Try another file" |
| Edge cases | The holder hides a credential used in an application: the frozen copy there stays, the public view ends. The same certificate is uploaded and later issued on the platform: the person is asked to merge them. Links opened by the holder are not counted |
| Depends on | SKL-F03 |
| Integrations | INT-12, INT-02; PLT-V01, CRD-V01 |
| Screens / Data / API | CRD-S01, CRD-S02, CRD-S03 / CRD-E02, CRD-E07 / CRD-P01, CRD-P02, CRD-P03, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P20 |

| ID | The system must |
| --- | --- |
| CRD-F01.R1 | List all credentials of the holder with status, source and visibility, and keep each private until the holder acts |
| CRD-F01.R2 | Create share links with a purpose note, an end date and a stop action that works within 60 seconds |
| CRD-F01.R3 | Label an uploaded file "Uploaded by you, not verified" on every surface where others can see it |
| CRD-F01.R4 | Let the holder delete uploaded items and hide, but not delete, issued ones |
| CRD-F01.R5 | Attach a credential issued to an email address only to an account that confirmed that address |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F01.A1 | Given a new badge, when another person views the profile, then it is not shown until the holder adds it | CRD-F01.T1 | security |
| CRD-F01.A2 | Given a stopped link, when it is opened after 60 seconds, then the page says that the link has ended and shows no data | CRD-F01.T2 | API |
| CRD-F01.A3 | Given an uploaded certificate, when it is added to the profile, then it carries "not verified" and gives no evidence | CRD-F01.T3 | integration |
| CRD-F01.A4 | Given a credential sent to an address, when an account without that address tries to claim it, then it is refused | CRD-F01.T4 | security |
| CRD-F01.A5 | Given an issued credential, when the holder tries to delete it, then only hiding is offered and the status record stays | CRD-F01.T5 | UI |
