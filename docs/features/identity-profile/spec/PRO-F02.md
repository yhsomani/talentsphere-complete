# PRO-F02 Profile core and sections

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Hold professional facts once, in a structure that applications, résumés and evidence can use |
| Users | All individuals |
| User story | PRO-F02.U1 As a professional I want to record jobs and degrees with dates so that others understand my path.<br>PRO-F02.U2 As a career returner I want to describe a break neutrally so that I need not hide it.<br>PRO-F02.U3 As a member I want suggested entries from finished work so that I do not retype |
| Preconditions | Account `active` |
| Trigger | Profile page, onboarding, import, or a suggestion |
| Main flow | 1. The person opens the profile and sees sections with status and audience.<br>2. They add or edit an entry.<br>3. The system checks dates and organization and saves.<br>4. The entry shows "Not verified" with an offer to ask for a check if the organization can answer.<br>5. The person sorts items inside a section and hides empty sections |
| Alternative flows | Organization not found: free text is kept and can be linked later.<br>Suggested entry: accept, edit then accept, or refuse.<br>Verified entry: a warning names the fields that would remove the mark.<br>Removal: undo for 10 seconds, then the entry is gone |
| Result (postconditions) | Entry stored with source and status; listeners told |
| Rules (IDs) | PRO-B01, PRO-B02, PRO-B03, PRO-B06, PRO-B24, PRO-B32 |
| Input | Display name, pronouns (optional), headline, summary, city, languages, education, experience, breaks, publications, achievements, volunteering, licences, links |
| Output | Structured profile |
| Permissions | `profile.profile.update` on the own profile |
| Validation | End not before start. Start not in the future, except a role that has been accepted. Headline up to 160, summary up to 2,600, description up to 4,000 characters. Up to 100 entries per section (config). Links pass the unsafe-link check |
| Errors (user-visible outcome) | "The end date is before the start date."<br>Section full: "You can keep 100 entries here. Remove one to add another." |
| Edge cases | Two jobs overlap: allowed. Only a year is known: month is optional. The organization is renamed, or has merged outside the platform (organization records are never merged here): the entry keeps the name the person knew and links to the current page. Two tabs edit one entry: conflict view. CRD answers after the entry was edited: "Changed since verification" |
| Depends on | IDN-F01 |
| Integrations (INT and event IDs) | INT-02, INT-12, INT-22, INT-45; produces PRO-V01, PRO-V03; consumes CRD-V01, CRD-V02, CRD-V03, CAM-V02, VEN-V01, PRJ-V02, SKL-V01, SKL-V02 |
| Screens / Data / API (IDs) | PRO-S02, PRO-S03 / PRO-E01, PRO-E02, PRO-E03, PRO-E04 / PRO-P01, PRO-P02, PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P14, PRO-P50 |

| ID | The system must |
| --- | --- |
| PRO-F02.R1 | Store education, experience and items as separate entries with source, status, audience limit and order |
| PRO-F02.R2 | Accept dates by month and year, or by year alone, and mark a current role without an end |
| PRO-F02.R3 | Show the status words of PRO-B02 on every entry, using the last status received from CRD |
| PRO-F02.R4 | Warn before a verified field is changed, and remove the mark within 10 seconds after the save |
| PRO-F02.R5 | Offer a career break as an entry type with an optional reason that starts as "only me" |
| PRO-F02.R6 | Show suggested entries to the person only and add nothing until they accept |
| PRO-F02.R7 | Never ask for birth date, gender, marital status, religion, caste or identity numbers in a profile field |
| PRO-F02.R8 | Refuse a change made from an outdated copy and show both versions |
| PRO-F02.R9 | Keep the person's own spelling of an organization beside the linked organization |
| PRO-F02.R10 | Let the person add and remove a profile photo with its own audience, "only me" by default for people under 18, scanned before use, and shown publicly only when the audience is public (GAP-459) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F02.A1 | Given an experience form, when the end is before the start, then the save is refused and focus moves to the end date | PRO-F02.T1 | UI |
| PRO-F02.A2 | Given a verified job, when the title is changed and the warning confirmed, then the entry says "Changed since verification" | PRO-F02.T2 | integration |
| PRO-F02.A3 | Given a verified job, when only the description changes, then the mark stays | PRO-F02.T3 | unit |
| PRO-F02.A4 | Given a completed internship, when CAM-V02 arrives twice, then one suggestion exists and others cannot see it | PRO-F02.T4 | integration |
| PRO-F02.A5 | Given two tabs on one entry, when both save, then the second gets a conflict with both versions | PRO-F02.T5 | API |
| PRO-F02.A6 | Given another member, when they send a change to this person's entry, then the answer is 404 and nothing changes | PRO-F02.T6 | security |
| PRO-F02.A7 | Given the account was erased, when the profile is requested by ID or handle, then the answer is 404 and no entry remains in the store | PRO-F02.T7 | integration |
| PRO-F02.A8 | Given a profile photo with audience "only me", when another person opens the profile, then no photo is returned | PRO-F02.T8 | security |
