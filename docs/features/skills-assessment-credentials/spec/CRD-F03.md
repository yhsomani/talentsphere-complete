# CRD-F03 Public verification page

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let anyone check a credential in seconds, without an account |
| Users | Employers, institutions, the public |
| User story | CRD-F03.U1 As a recruiter with a paper certificate, I want to scan its code and see whether it is valid today, so that I do not rely on paper |
| Preconditions | A check code, link or QR code |
| Trigger | Opening `/verify/{code}` or typing the code at `/verify` |
| Main flow | 1. The checker opens the link.<br>2. The page shows the status first, in words, then name, title, issuer, dates, criteria and conditions.<br>3. The checker compares the name with the person or paper.<br>4. If something is wrong, they report it |
| Alternative flows | Superseded: "Replaced" with a link to the new one. The holder ended this link: "The holder has ended this link. Ask them for a new one" |
| Result | A true present answer |
| Rules | CRD-B05, CRD-B06, CRD-B07, CRD-B08, CRD-B19 |
| Input | Code |
| Output | One of: valid, was valid until, on hold, revoked, replaced, link ended, not found |
| Permissions | Public |
| Validation | Codes ignore spaces, hyphens and letter case |
| Errors | "We don't know this code. Check for typing mistakes. A code we don't know can't be confirmed" |
| Edge cases | Name printed on a forged paper differs from the page: the page tells the checker to compare. Many wrong codes from one address: slowed, then a challenge. The page works without scripts |
| Depends on | CRD-F02 |
| Integrations | INT-13; CRD-V02, CRD-V04 |
| Screens / Data / API | CRD-S07 / CRD-E02, CRD-E03, CRD-E07 / CRD-P21, CRD-P22, CRD-P23, CRD-P24 |

| ID | The system must |
| --- | --- |
| CRD-F03.R1 | Show the present status from the source, at most 60 seconds old |
| CRD-F03.R2 | Show only the fields in CRD-B05 and exclude the page from search engines |
| CRD-F03.R3 | Give the same answer and response time class for unknown and malformed codes |
| CRD-F03.R4 | State on the page the web address that genuine checks use, to expose copied pages |
| CRD-F03.R5 | Accept a report of misuse from anyone and open a case in TRS |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F03.A1 | Given a credential revoked one minute ago, when its page is opened, then it says "Revoked" with the date and no reason | CRD-F03.T1 | E2E |
| CRD-F03.A2 | Given a valid page, when its source is inspected, then no email, account ID or profile link is present | CRD-F03.T2 | security |
| CRD-F03.A3 | Given 1,000 random codes from one address, when they are requested, then limits apply and no answer differs from "not found" | CRD-F03.T3 | security |
| CRD-F03.A4 | Given a screen reader, when the page opens, then the status is the first content after the heading | CRD-F03.T4 | accessibility |
