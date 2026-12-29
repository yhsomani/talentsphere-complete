# PRO-F06 Public profile page

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give people one address to share that shows only what they published |
| Users | All adult individuals; visitors |
| User story | PRO-F06.U1 As a professional I want a short address so that I can put it on a card or résumé.<br>PRO-F06.U2 As a visitor I want to see what is checked and what is only stated so that I can judge |
| Preconditions | Adult account `active`; at least a display name |
| Trigger | "Publish page" |
| Main flow | 1. The person picks a handle.<br>2. They see the page as a visitor would.<br>3. They publish and choose separately if search engines may list it.<br>4. Visitors open the address and see public sections with their status words |
| Alternative flows | Signed-in readers see the same address with the sections their audience allows, plus actions such as connect or message where contact rules allow.<br>Unpublish: the address answers "not found" at once.<br>Handle change: the old address redirects |
| Result (postconditions) | Page reachable; listing choice sent to search engines by page headers and the site map |
| Rules (IDs) | PRO-B04, PRO-B07, PRO-B09, PRO-B13, PRO-B22, PRO-B23 |
| Input | Handle, publish choice, listing choice, which sections |
| Output | Page, link, QR code, link preview with name and headline only |
| Permissions | `profile.public_page.publish`; reading needs none |
| Validation | Handle form, reserved words, uniqueness. At least one section is public |
| Errors (user-visible outcome) | Handle taken: "That name is taken" with 3 free suggestions.<br>Reserved: "This name can't be used" |
| Edge cases | A handle that looks like another person or a brand: allowed unless reserved, and it can be reported. Account restricted or deleted: "not found". A revoked credential disappears from the page after CRD-V02. Mass reading by robots: limits by network address, and names lists are never offered |
| Depends on | PRO-F05 |
| Integrations (INT and event IDs) | INT-03, INT-12, INT-13, INT-35; produces PRO-V02; consumes TRS-V01, TRS-V02 |
| Screens / Data / API (IDs) | PRO-S10, PRO-S11 / PRO-E01, PRO-E07 / PRO-P31, PRO-P32, PRO-P33, PRO-P34 |

| ID | The system must |
| --- | --- |
| PRO-F06.R1 | Serve at `/people/{handle}` only sections and entries whose audience is "public" to visitors who are not signed in |
| PRO-F06.R2 | Tell search engines not to list the page unless the person allowed it, and remove it from the site map when that changes |
| PRO-F06.R3 | Answer an unknown, unpublished, restricted and erased profile alike with 404 |
| PRO-F06.R4 | Redirect an old handle for 12 months and give it to nobody else in that time |
| PRO-F06.R5 | Show the checked or not-checked status in words beside each claim |
| PRO-F06.R6 | Show the main content without scripts and within 2.5 seconds on a mid-range phone with a slow 4G connection at the 75th percentile, as a target to be measured |
| PRO-F06.R7 | Offer "Report this profile" to every visitor |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F06.A1 | Given a page with public experience and private education, when a visitor opens it and reads its source, then no education data is present | PRO-F06.T1 | security |
| PRO-F06.A2 | Given listing is not allowed, when the page is fetched, then it carries the "do not list" instruction and is not in the site map | PRO-F06.T2 | integration |
| PRO-F06.A3 | Given two people ask for one handle at the same time, when both save, then one gets it and the other sees "taken" | PRO-F06.T3 | API |
| PRO-F06.A4 | Given a handle changed yesterday, when the old address is opened, then it redirects to the new one | PRO-F06.T4 | integration |
| PRO-F06.A5 | Given a published page, when it is unpublished, then the next visit answers 404 | PRO-F06.T5 | E2E |
| PRO-F06.A6 | Given a teen account, when publishing is sent to the API, then it is refused with `account_restricted` | PRO-F06.T6 | API |
