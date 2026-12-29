# SOC-F06 Articles

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Publish long-form professional writing with its sources |
| Users | Creators, experts, organization editors |
| User story | SOC-F06.U1 As an expert I write, save and publish an article with sources. <br>SOC-F06.U2 As a reader I see who wrote it, when it changed and what it rests on |
| Preconditions | 18 or older, account not restricted |
| Trigger | "Write an article" |
| Main flow | 1. The author writes in the editor, which saves by itself. <br>2. They add a cover, sources, topics and a declaration of AI help and of paid interest. <br>3. They preview. <br>4. They publish; a short post announces it to their followers |
| Alternative flows | Schedule (SOC-F10). Unpublish. Change after publishing, with a correction note when much of the text changes. Send as a newsletter issue (SOC-F07) |
| Result | A public or members-only page with a stable address |
| Rules | SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B24, SOC-B29 |
| Input | Title, body, cover, sources, topics, declarations |
| Output | Article page, announcement post, revision list |
| Permissions | `social.article.publish`, or `social.org_update.publish` for an organization |
| Validation | Title 10 to 150 characters; body 300 to 100,000 characters; up to 50 sources, each with a title and an address or citation |
| Errors | "Add at least 300 characters before you publish" |
| Edge cases | Two tabs edit one draft (conflict view); the address stays when the title changes; an unpublished article answers "not found" |
| Depends on | SOC-F03 |
| Integrations | INT-41, INT-35; produces SOC-V02, SOC-V04 |
| Screens / Data / API | SOC-S07, SOC-S08 / SOC-E09, SOC-E05 / SOC-P32, SOC-P33, SOC-P34, SOC-P35 |

| ID | The system must |
| --- | --- |
| SOC-F06.R1 | Save a draft 2 seconds after typing stops and never publish without a deliberate action |
| SOC-F06.R2 | Show author, publish date, last change, sources, AI help and paid interest on the article page |
| SOC-F06.R3 | Ask for a correction note when a published body changes by more than 10% of its characters (config), and show the note at the top |
| SOC-F06.R4 | Keep the address of a published article when its title changes |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F06.A1 | Given a draft of 500 characters with one source, when the author publishes it as `public`, then the page opens for a signed-out reader with the source listed | SOC-F06.T1 | E2E |
| SOC-F06.A2 | Given a draft open in two tabs, when the older tab saves, then the author sees both versions and chooses | SOC-F06.T2 | UI |
| SOC-F06.A3 | Given a published article, when its body changes by 30% without a note, then the change is refused until a note is given | SOC-F06.T3 | API |
