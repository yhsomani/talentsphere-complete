# ORG-F06 Organization page

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Visitors can judge an organization by checked facts, open roles and programmes |
| Users | Visitors, candidates, students; page editors |
| User story | **ORG-F06.U1** As a candidate I want facts about an employer so that I can decide to apply. **ORG-F06.U2** As an editor I want to preview and publish changes |
| Preconditions | Organization exists; public and indexable only when verified |
| Trigger | Opening the page from a job, credential, search or link; "Edit page" |
| Main flow | 1. Editor fills in summary, facts, places, links, benefits and pictures<br>2. Editor previews on small and wide screens<br>3. Editor publishes a version<br>4. Visitors see facts, verification, open jobs, programmes, events and people who chose to be shown |
| Alternative flows | **Institution:** adds programmes and, only when published by CAM-F08, placement outcomes. **Roll back:** editor republishes an earlier version. **Unverified:** page is visible only to members and by direct link, with the label "Not verified" |
| Result | A published version; search entry updated |
| Rules | ORG-B10, ORG-B13, ORG-B23, ORG-B27 |
| Input | Summary, sections, media, links, languages |
| Output | Public page, search document |
| Permissions | `organizations.page.manage`; reading is public |
| Validation | Summary 50 to 2,000 characters; up to 12 images with text alternatives; up to 5 links checked for safety |
| Errors | "Add a text alternative to each picture before publishing." |
| Edge cases | A person is listed as staff only if they allow it on their membership of that organization and their membership is active. Restricted organization: page shows a neutral notice and no jobs. Placement rates without a published report are held for review. Paid plans add layout options, never a badge that looks like verification |
| Depends on | ORG-F05 |
| Integrations | INT-41, INT-35 |
| Screens / Data / API | ORG-S05, ORG-S10, ORG-S11 / ORG-E03, ORG-E07 / ORG-P33, ORG-P34, ORG-P35, ORG-P72 |

| ID | The system must |
| --- | --- |
| ORG-F06.R1 | Mark each fact with its source: "Checked by TalentSphere on {date}" or "Stated by the organization" |
| ORG-F06.R2 | Allow search engines only for verified, unrestricted organizations |
| ORG-F06.R3 | Keep drafts separate from the published version and keep the last 20 versions |
| ORG-F06.R4 | List open jobs, programmes and events from their owning domains at reading time, not copied into the page |
| ORG-F06.R5 | Show a person under "People" only when that person has switched listing on for this organization (off by default) and the membership is active, and remove them within 1 hour when either ends |
| ORG-F06.R6 | Answer the public page within 500 ms at the 95th percentile (target) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F06.A1 | Given a verified organization, when a visitor opens the page, then checked and stated facts are told apart by text, not only by colour | ORG-F06.T1 | accessibility |
| ORG-F06.A2 | Given an unverified organization, when a search engine requests the page, then it is marked not to be indexed | ORG-F06.T2 | API |
| ORG-F06.A3 | Given a listed employee who leaves, when 1 hour has passed, then the page does not show them | ORG-F06.T3 | integration |
| ORG-F06.A4 | Given a picture without a text alternative, when the editor publishes, then it is refused and the picture is named | ORG-F06.T4 | UI |
| ORG-F06.A5 | Given a new member who has chosen nothing, when a visitor opens the page, then they are not listed | ORG-F06.T5 | security |
