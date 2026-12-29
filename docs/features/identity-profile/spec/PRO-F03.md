# PRO-F03 Résumé import

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Save typing without letting a parser write the person's history |
| Users | Job seekers |
| User story | PRO-F03.U1 As a job seeker I want to upload my résumé and check what was found so that my profile is right.<br>PRO-F03.U2 As a member of another network I want to use the data export I downloaded there so that I need not retype |
| Preconditions | Account `active`; adult or teen |
| Trigger | "Import" in onboarding, profile or résumé library |
| Main flow | 1. The person picks a file they own.<br>2. The file passes the safety scan.<br>3. Rule-based reading finds sections and dates.<br>4. The review shows each item beside the source text, marked "Clear" or "Please check".<br>5. The person accepts, edits or skips each one.<br>6. Items that match existing entries are shown side by side with "Keep mine", "Use new" or "Keep both".<br>7. The person saves; only the accepted items are written |
| Alternative flows | Nothing readable: the file can still be kept as an uploaded résumé, and typing is offered.<br>AI reading from R2, only with `ai_assistance`, for files that rules cannot read well; the review is the same.<br>Leave and return: decisions are kept for 30 days |
| Result (postconditions) | New entries with source `import`; file deleted by PRO-B17 |
| Rules (IDs) | PRO-B14, PRO-B15, PRO-B16, PRO-B17, PRO-B21 |
| Input | PDF, DOCX, RTF, TXT up to 10 MB and 20 pages, or a ZIP or CSV export up to 50 MB |
| Output | List of found items with source position and certainty; summary of what was added and skipped |
| Permissions | `profile.resume.manage` on own data |
| Validation | File type is checked by content, not by name. A ZIP is limited to 1,000 files and 200 MB unpacked |
| Errors (user-visible outcome) | Password-protected: "Remove the password and upload again."<br>Scan failed: "This file could not be checked, so it was not opened."<br>Unsafe: "This file is not safe and was deleted." |
| Edge cases | Image-only PDF: from the release that adds text recognition, it is tried and every item is marked "Please check"; at R1 see PRO-F03.R9. Two-column layout: order may be wrong, so source text is shown. Hindi or mixed text: supported for reading; unknown languages keep the raw text. File holds other people's contacts (referees): skipped. Import started twice: the second waits |
| Depends on | PRO-F02, PLT-F06; PLT-F07 for the AI option |
| Integrations (INT and event IDs) | INT-42; consumes PLT-V01; produces PRO-V01, PRO-V03 |
| Screens / Data / API (IDs) | PRO-S04, PRO-S05 / PRO-E11 / PRO-P15, PRO-P16, PRO-P17, PRO-P18, PRO-P19 |

| ID | The system must |
| --- | --- |
| PRO-F03.R1 | Write nothing to the profile before the person saves the review |
| PRO-F03.R2 | Show for each item the source text it came from and a "Clear" or "Please check" mark |
| PRO-F03.R3 | Find likely duplicates by organization, title or degree, and overlapping dates, and never merge them without a choice |
| PRO-F03.R4 | Skip the data named in PRO-B16 and list the kinds that were skipped |
| PRO-F03.R5 | Read a file of up to 5 pages within 30 seconds for 95 of 100 files, as a target to be measured, and let the person leave the page meanwhile |
| PRO-F03.R6 | Delete the file and the read text at the times in PRO-B17, also when the import failed |
| PRO-F03.R7 | Save all accepted items or none, and make a repeated save add nothing twice |
| PRO-F03.R8 | Treat text inside a file as data and never as an instruction, including for AI reading |
| PRO-F03.R9 | At R1 import text PDF and DOCX files only; archive exports and text recognition of images come in a later release (GAP-529) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F03.A1 | Given a résumé with 3 jobs, when one is edited, one accepted and one skipped, then the profile gains exactly 2 entries as shown in the review | PRO-F03.T1 | E2E |
| PRO-F03.A2 | Given an existing job with the same employer and dates, when the file is imported, then the person is asked and nothing is merged alone | PRO-F03.T2 | integration |
| PRO-F03.A3 | Given a file with birth date and marital status, when it is read, then neither is in the found items, and the review says that they were skipped | PRO-F03.T3 | integration |
| PRO-F03.A4 | Given a ZIP that unpacks to more than 200 MB, when it is uploaded, then it is refused and deleted | PRO-F03.T4 | security |
| PRO-F03.A5 | Given the save is sent twice with the same key, when both run, then each item exists once | PRO-F03.T5 | API |
| PRO-F03.A6 | Given an import finished 25 hours ago, when storage is checked, then file and read text are gone | PRO-F03.T6 | integration |
| PRO-F03.A7 | Given an image-only PDF at R1, when the person imports it, then they are told it cannot be read and can type or keep the file | PRO-F03.T7 | integration |
