# CRD-F07 Portable credentials

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Take credentials out and bring them in through open standards |
| Users | All individuals, issuers |
| User story | CRD-F07.U1 As a holder, I want my badges in a format that other systems can check, so that I am not tied to one site.<br>CRD-F07.U2 As a learner with badges from elsewhere, I want them recognized, so that I do not start again |
| Preconditions | An issued credential, or a file or link in a supported format |
| Trigger | "Export" on a credential, or "Add from elsewhere" |
| Main flow | 1. Export: the person chooses Open Badges 3.0 (signed file or picture with the file inside) and sees which fields it holds.<br>2. Import: the person gives a file or link; the system checks format, signature, issuer, holder and status.<br>3. The person proves control of the address or key named in it.<br>4. The result page shows each check in words.<br>5. Skills named by the issuer are mapped to the taxonomy, and the person confirms the mapping |
| Alternative flows | Open Badges 2.0 is accepted for import only. An issuer that is not known can be proposed to staff |
| Result | A file that can be checked anywhere, or an imported credential with an honest label |
| Rules | CRD-B01, CRD-B20, SKL-B08 |
| Input | File, link, proof of control |
| Output | Signed file; check result |
| Permissions | Holder only |
| Validation | 1 MB for each file, 200 imports for each person (config). Outside addresses are fetched through the protected fetch service |
| Errors | "The signature is valid, but we don't know this issuer" |
| Edge cases | The status address does not answer: "Status not checked since" and the date. The issuer revokes later: the daily check updates the wallet and evidence. A file names another person: it is refused |
| Depends on | CRD-F02 |
| Integrations | INT-54, INT-43; CRD-V03 |
| Screens / Data / API | CRD-S02, CRD-S03 / CRD-E02, CRD-E09 / CRD-P22, CRD-P23, CRD-P45, CRD-P46 |

| ID | The system must |
| --- | --- |
| CRD-F07.R1 | Export each issued credential as an Open Badges 3.0 credential in the W3C Verifiable Credentials 2.0 data model, with a status address that others can read |
| CRD-F07.R2 | Import Open Badges 2.0 and 3.0 and report signature, issuer, holder and status checks separately |
| CRD-F07.R3 | Accept an import as "Verified, issued elsewhere" only when all three checks of CRD-B20 pass |
| CRD-F07.R4 | Check the status of imported credentials daily and show the date of the last answer |
| CRD-F07.R5 | Keep exported credentials checkable after the holder leaves, without personal data on the platform |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F07.A1 | Given an exported badge, when an independent checker reads it, then the signature is valid | CRD-F07.T1 | integration |
| CRD-F07.A2 | Given a self-signed file that names a known university, when it is imported, then it says that the issuer is not known | CRD-F07.T2 | security |
| CRD-F07.A3 | Given a badge issued to another address, when it is imported, then it is refused until control of that address is proven | CRD-F07.T3 | security |
| CRD-F07.A4 | Given an outside status address on an internal network, when it is fetched, then the request is blocked | CRD-F07.T4 | security |
