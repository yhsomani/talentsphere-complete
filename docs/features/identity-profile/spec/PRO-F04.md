# PRO-F04 Résumé builder and variants

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make a fitting résumé for each kind of role from one set of facts, and know which version went where |
| Users | Job seekers |
| User story | PRO-F04.U1 As a job seeker I want a variant for each kind of role so that I show what matters.<br>PRO-F04.U2 As an applicant I want to see the exact version I sent so that I can prepare for the interview |
| Preconditions | Account `active` |
| Trigger | Résumé library, or "Choose résumé" in an application |
| Main flow | 1. The person starts from the profile, from another résumé, or empty.<br>2. They choose sections and entries and their order.<br>3. They write a summary and, where useful, a résumé-only wording for an entry.<br>4. The preview shows pages, length and accessibility hints.<br>5. "Save version" makes a final version.<br>6. They download it or attach it to an application |
| Alternative flows | A profile fact changed: the résumé says "Your profile changed" and offers each update; nothing changes by itself.<br>Job in mind: the editor lists which stated requirements the résumé shows, and never gives a score.<br>AI help from R2: reworded text beside the old, accepted piece by piece.<br>Uploaded file as résumé: kept as it is, without structure |
| Result (postconditions) | Final version stored; use in applications listed |
| Rules (IDs) | PRO-B18, PRO-B19, PRO-B20, PRO-B21 |
| Input | Name for the résumé, template, chosen entries, wording, language, paper size |
| Output | PDF (tagged for screen readers), DOCX, plain text |
| Permissions | `profile.resume.manage` on own résumés |
| Validation | Résumé name 1 to 80 characters. At most 10 pages. At least one contact method or the platform link |
| Errors (user-visible outcome) | Limit reached: "You have {limit} résumés. Archive one first."<br>File could not be made: the version stays, "Try again" |
| Edge cases | Deleting a résumé that was sent: it is archived; the employer keeps the version sent. An experience entry is removed from the profile: finished versions keep it. A credential is revoked: finished versions keep their text, the online check shows the revocation, and the person is told which versions name it. Names in Hindi and English on one page use fonts that hold both |
| Depends on | PRO-F02 |
| Integrations (INT and event IDs) | INT-42; the version is frozen by JOB in INT-19; consumes SKL-V02, CRD-V02 |
| Screens / Data / API (IDs) | PRO-S06, PRO-S07 / PRO-E05, PRO-E06 / PRO-P20, PRO-P21, PRO-P22, PRO-P23, PRO-P24, PRO-P25, PRO-P26, PRO-P27 |

| ID | The system must |
| --- | --- |
| PRO-F04.R1 | Build a résumé from chosen profile entries without changing the profile |
| PRO-F04.R2 | Mark résumé-only wording and never copy it to the profile unasked |
| PRO-F04.R3 | Make each finished version unchangeable, with a number, a date and the list of source entry versions |
| PRO-F04.R4 | List for each version the applications that used it |
| PRO-F04.R5 | Show profile changes since the last version and apply only those the person picks |
| PRO-F04.R6 | Make PDF files with tags, reading order and selectable text, and a DOCX and plain-text form of the same content |
| PRO-F04.R7 | Reject an AI draft that contains a number, date, organization or skill not found in the source, before the person sees it |
| PRO-F04.R8 | Save drafts 2 seconds after typing stops |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F04.A1 | Given a profile with 4 jobs, when a résumé with 2 is finished, then the file shows 2 and the profile still has 4 | PRO-F04.T1 | E2E |
| PRO-F04.A2 | Given a finished version, when a change is sent to it, then the answer is 409 `state_conflict` | PRO-F04.T2 | API |
| PRO-F04.A3 | Given a version used in an application, when the résumé is deleted, then it is archived and the application still opens the version | PRO-F04.T3 | integration |
| PRO-F04.A4 | Given an AI draft with an invented percentage, when it is checked, then it is not shown and the person sees "No good suggestion this time" | PRO-F04.T4 | integration |
| PRO-F04.A5 | Given a made PDF, when an accessibility checker and a screen reader read it, then headings, lists and order are right | PRO-F04.T5 | accessibility |
| PRO-F04.A6 | Given another member's résumé ID, when it is requested, then the answer is 404 | PRO-F04.T6 | security |
| PRO-F04.A7 | Given a free account with 3 résumés, when a fourth is created, then the answer is 422 PRO-B20; with Plus the 20th is accepted and the 21st refused. | PRO-F04.T7 | API |
