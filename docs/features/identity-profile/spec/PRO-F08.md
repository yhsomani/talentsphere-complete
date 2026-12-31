# PRO-F08 Recommendations and references

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Add a human voice with a known relationship, without letting praise pass as proof |
| Users | Professionals |
| User story | PRO-F08.U1 As a professional I want a former manager to describe our work so that readers get context.<br>PRO-F08.U2 As a writer I want to withdraw my words so that they never mislead.<br>PRO-F08.U3 As a candidate I want to share a reference with one employer only |
| Preconditions | Both are adults, connected, and not blocked by each other |
| Trigger | "Ask for a recommendation" or "Recommend" on a profile |
| Main flow | 1. The person asks one connection and names the relationship, period and an optional topic.<br>2. The writer confirms or corrects the relationship and writes.<br>3. The person reads it and shows it, hides it, or asks once for a correction.<br>4. Shown text appears with writer, relationship and period |
| Alternative flows | Unasked recommendation: same review by the person.<br>Reference: the writer agrees to "reference" use; the person shares it with one application; the employer sees it there only.<br>Withdrawal by the writer removes it everywhere, including references not yet opened; employers who opened it see "Withdrawn" |
| Result (postconditions) | Recommendation in a clear state; both told |
| Rules (IDs) | PRO-B13, PRO-B25, PRO-B26, PRO-B27 |
| Input | Relationship, period, organization, text, use |
| Output | Shown recommendation, or shared reference |
| Permissions | `profile.recommendation.create` for the writer; the person decides on display |
| Validation | Text 50 to 3,000 characters. One recommendation per writer, person and relationship. At most 10 open requests (config) |
| Errors (user-visible outcome) | Not connected: "You can ask people you are connected with."<br>Existing one: "Edit the recommendation you already wrote" |
| Edge cases | Writer's account is erased: the text is removed, because it is theirs. Connection ends later: the text stays, both can still remove it. Paid or traded praise is reported to TRS. Writer edits a shown text: it goes back to the person for approval |
| Depends on | SOC-F01, PRO-F02 |
| Integrations (INT and event IDs) | INT-35, INT-40; produces PRO-V01; consumes SOC-V03, TRS-V01, IDN-V04 |
| Screens / Data / API (IDs) | PRO-S13, PRO-S14 / PRO-E09 / PRO-P38, PRO-P39, PRO-P40, PRO-P41, PRO-P42, PRO-P43, PRO-P51, PRO-P52 |

| ID | The system must |
| --- | --- |
| PRO-F08.R1 | Accept a recommendation only between connected adults with a stated relationship and period |
| PRO-F08.R2 | Show nothing until the person agrees, and offer the person no way to change the words |
| PRO-F08.R3 | Remove a withdrawn text from the profile with the next request and from search under INT-03 |
| PRO-F08.R4 | Label recommendations given both ways within 90 days |
| PRO-F08.R5 | Show a reference only inside the application it was shared with, and log each opening for the person |
| PRO-F08.R6 | Never create evidence or change a skill level from a recommendation |
| PRO-F08.R7 | Let the person revoke a shared reference and cancel an open request; the employer loses access to a revoked reference at its next read (GAP-456) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F08.A1 | Given a submitted text, when the person has not decided, then no other reader can see it | PRO-F08.T1 | API |
| PRO-F08.A2 | Given a shown text, when the writer withdraws it, then the next page view omits it and the person is told | PRO-F08.T2 | E2E |
| PRO-F08.A3 | Given a reference shared with application A, when a recruiter of employer B opens the profile, then no sign of it exists | PRO-F08.T3 | security |
| PRO-F08.A4 | Given two members recommend each other 10 days apart, when either is shown, then the label "Recommended each other" is present | PRO-F08.T4 | integration |
| PRO-F08.A5 | Given a writer who submits twice in two tabs, when both run, then one recommendation exists | PRO-F08.T5 | API |
| PRO-F08.A6 | Given a reference shared with an application, when the person revokes it, then the employer's next read does not return it | PRO-F08.T6 | security |
| PRO-F08.A7 | Given an open request, when the person cancels it, then the writer can no longer submit it | PRO-F08.T7 | API |
