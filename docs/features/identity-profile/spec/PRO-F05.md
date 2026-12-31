# PRO-F05 Visibility and audience controls

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

People think in terms of readers, not of flags. The control therefore names readers, and "View as" shows the true result, made by the same access check that serves real visitors.

| Aspect | Specification |
| --- | --- |
| Objective | Let the person predict exactly who sees what |
| Users | All individuals |
| User story | PRO-F05.U1 As a member I want a separate audience for each section so that I share work but not contact details.<br>PRO-F05.U2 As an employee I want my employer kept out so that I can look for work safely.<br>PRO-F05.U3 As a careful person I want to see my profile as others do so that I need not guess |
| Preconditions | Account `active` |
| Trigger | Audience button on a section, the visibility page, or the onboarding step |
| Main flow | 1. The person opens the visibility page and sees all sections with their audience.<br>2. They change an audience.<br>3. If it becomes wider, the page says who gains access.<br>4. They check with "View as": public, signed-in person, connection, employer I applied to, hidden employer.<br>5. The change is saved and applied |
| Alternative flows | One entry more private than its section.<br>"Hide everything": all sections to "only me", page unpublished and open-to-work off, in one step with undo.<br>Before R3 there are no connections, so audiences with "connections" are not offered |
| Result (postconditions) | Rules stored; search and read copies updated |
| Rules (IDs) | PRO-B04, PRO-B05, PRO-B06, PRO-B07, PRO-B08, PRO-B09, PRO-B10, PRO-B11, PRO-B13 |
| Input | Section or entry, audience, hidden organizations |
| Output | Current rules, preview |
| Permissions | `profile.visibility.manage` on own profile |
| Validation | Audience allowed for the section, age and release |
| Errors (user-visible outcome) | Not allowed: the choice is shown as unavailable with the reason, for example "Contact details can't be public" |
| Edge cases | A blocked person sees "not found", whatever the audience. Recruiter connected to the person: sees the wider of the two audiences, unless acting for a hidden employer. Application withdrawn: the employer keeps the snapshot by its retention rule but no longer counts as "employer I apply to" for the live profile. A search engine may keep an old copy for some days; the page says so |
| Depends on | PRO-F02, IDN-F07 |
| Integrations (INT and event IDs) | INT-03, INT-34; produces PRO-V02; consumes IDN-V02, IDN-V03, IDN-V05 |
| Screens / Data / API (IDs) | PRO-S08, PRO-S09 / PRO-E07, PRO-E12 / PRO-P28, PRO-P29, PRO-P30, PRO-P53, PRO-P54, PRO-P55 |

| ID | The system must |
| --- | --- |
| PRO-F05.R1 | Apply one audience to each section and an optional, narrower one to each entry |
| PRO-F05.R2 | Use the same access check for profile pages, search, exports, recruiter views, suggestions and "View as" |
| PRO-F05.R3 | Refuse "public" and "signed-in people" for the fields in PRO-B07, also through the API |
| PRO-F05.R4 | Apply a narrower audience to the next request for the page, and pass it to search under INT-03 |
| PRO-F05.R5 | State who gains access before a wider audience is saved |
| PRO-F05.R6 | Treat a reader as "employer I apply to" only while they act for an organization with an open application of this person and hold access to that application |
| PRO-F05.R7 | Give no hint in counts, filters or messages that a hidden section exists to a reader who may not see it |
| PRO-F05.R8 | Do all three changes of "Hide everything" in one transaction and offer undo for 10 seconds |
| PRO-F05.R9 | Let the person share one section or entry with one named person, list the shares and revoke one; a share never changes the section's level, a block still wins, and for a person under 18 the named person must already be allowed to contact them (PRO-B13) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F05.A1 | Given education set to "signed-in people", when a visitor opens the page, then education is absent and nothing says that it is hidden | PRO-F05.T1 | security |
| PRO-F05.A2 | Given a section set to "employers I apply to", when a recruiter of an applied employer opens it, then it is shown, and a recruiter of another employer does not see it | PRO-F05.T2 | integration |
| PRO-F05.A3 | Given a public section, when it is set to "only me", then the next request omits it, and search omits it within the INT-03 time | PRO-F05.T3 | integration |
| PRO-F05.A4 | Given each audience, when "View as" and a real reader of that kind are compared, then both show the same fields | PRO-F05.T4 | integration |
| PRO-F05.A5 | Given a request that sets contact details to "public", when it is sent to the API, then the answer is 422 with rule PRO-B07 | PRO-F05.T5 | API |
| PRO-F05.A6 | Given two devices that change different sections at once, when both save, then both changes are kept or one gets a conflict, and no section becomes wider than chosen | PRO-F05.T6 | integration |
| PRO-F05.A7 | Given a section set to "only me" and shared with one person, when that person and another open the profile, then only the named person sees it, and after revoke neither does | PRO-F05.T7 | security |
