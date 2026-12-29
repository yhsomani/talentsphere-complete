# SOC-F09 Organization updates and followers

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

ORG-F06 owns the page and its facts. This feature adds the organization's posts, its followers and the desk where editors prepare updates.

| Aspect | Specification |
| --- | --- |
| Objective | Give a verified organization a public voice with internal control |
| Users | `org_admin`, `community_manager`, `content_author`; visitors and followers |
| User story | SOC-F09.U1 As an editor I publish an update for my organization. <br>SOC-F09.U2 As an administrator I see who published what. <br>SOC-F09.U3 As a visitor I follow an organization |
| Preconditions | The organization is verified (ORG-F05); the editor's active context is that organization |
| Trigger | "New update" in the organization workspace; "Follow" on the page |
| Main flow | 1. The editor writes an update with the same tools as SOC-F03. <br>2. If the organization's policy requires approval, a second person approves. <br>3. The update appears on the page and in followers' feeds. <br>4. The desk shows the named editor and approver |
| Alternative flows | Schedule. Save as a draft for a colleague. Post to members only (`organization`). Reply to comments as the organization |
| Result | A post whose author is the organization |
| Rules | SOC-B07, SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B27, SOC-B30 |
| Input | As SOC-F03 |
| Output | Organization post, follower count, desk history |
| Permissions | `social.org_update.manage` to draft, edit and see the desk; `social.org_update.publish` to publish and to approve |
| Validation | As SOC-F03; `connections` is not an audience for organizations |
| Errors | "Your organization must be verified before it can publish updates" |
| Edge cases | Verification is lost: posts are hidden from the public and editing stops until it is restored. The editor leaves: posts stay with the organization. An editor is in the wrong context: the composer names the publishing identity before posting |
| Depends on | ORG-F05, SOC-F03 |
| Integrations | INT-38, INT-35; consumes ORG-V02, ORG-V03; produces SOC-V02, SOC-V04 |
| Screens / Data / API | SOC-S04, SOC-S12, SOC-S13 / SOC-E04, SOC-E02 / SOC-P46, SOC-P47, SOC-P48, SOC-P59, SOC-P08, SOC-P09 |

| ID | The system must |
| --- | --- |
| SOC-F09.R1 | Publish as an organization only for a verified organization and a person with `social.org_update.publish` in that active context |
| SOC-F09.R2 | Store the acting person and show them only in the organization's desk |
| SOC-F09.R3 | Require a different person's approval when the organization's policy asks for it |
| SOC-F09.R4 | Name the publishing identity in the composer and in the final button, for example "Post as Acme Labs" |
| SOC-F09.R5 | Hide the organization's posts from the public within 5 minutes, and from search within 10 seconds, when ORG-V02 restricts it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F09.A1 | Given a verified organization and an editor, when they publish, then followers see the organization as author and no personal name | SOC-F09.T1 | E2E |
| SOC-F09.A2 | Given the same editor in personal context, when they call the organization operation, then the answer is 403 | SOC-F09.T2 | security |
| SOC-F09.A3 | Given a policy that needs approval, when the author approves their own update, then it is refused | SOC-F09.T3 | API |
| SOC-F09.A4 | Given a restricted organization, when a visitor opens its updates, then none is shown and the desk explains why | SOC-F09.T4 | integration |
