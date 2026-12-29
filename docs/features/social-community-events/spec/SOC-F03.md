# SOC-F03 Post composer

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Publish a professional update to a known audience |
| Users | Individuals aged 18 or older; organization editors through SOC-F09 |
| User story | SOC-F03.U1 As a professional I post text with an image, video, document, link or poll. <br>SOC-F03.U2 As an author I choose who sees a post and who may comment. <br>SOC-F03.U3 As an author I correct or delete a post |
| Preconditions | Account not restricted; files passed the safety scan |
| Trigger | "Write a post", or "Share" on platform content |
| Main flow | 1. The person writes text and adds one kind of attachment. <br>2. For media they add a text alternative and answer the AI question. <br>3. They choose audience and comment setting; the last choice is suggested. <br>4. They read the preview. <br>5. They post. <br>6. The system stores the post, starts checks and offers it to the feeds of its audience |
| Alternative flows | Save as draft. Edit with visible history. Narrow the audience. Delete. A high-risk check result holds the post for review and tells the author. The media check suspects undeclared AI media: the author is asked to confirm or explain |
| Result | A published post with revision 1, or a draft, or a held post |
| Rules | SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B19, SOC-B20, SOC-B24, SOC-B29 |
| Input | Text, attachment, text alternative, AI declaration, audience, comment setting, hashtags, mentions |
| Output | Post with state, revision count and labels |
| Permissions | `social.post.create` |
| Validation | Text up to 3,000 characters; required when there is no attachment. Up to 10 images of 10 MB. One video up to 10 minutes and 500 MB. One PDF up to 100 pages and 20 MB. A poll question up to 140 and options up to 60 characters (config) |
| Errors | File refused: "This file did not pass the safety check." Text alternative missing: "Describe the image, or mark it as decorative." Editing a voted poll: "A poll cannot change after the first vote" |
| Edge cases | A link target becomes unsafe later: the link is disabled with a notice. A video is still converting: the post is visible to its author only until ready. An edit while someone comments: the comment keeps the revision number it answered |
| Depends on | PLT-F06, TRS-F02 |
| Integrations | INT-35, INT-41, INT-42; produces SOC-V02, SOC-V04; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | SOC-S04, SOC-S05 / SOC-E04, SOC-E05, SOC-E08 / SOC-P18, SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P57 |

| ID | The system must |
| --- | --- |
| SOC-F03.R1 | Require an audience on every post and show it beside the author's name |
| SOC-F03.R2 | Refuse to widen the audience of a published post |
| SOC-F03.R3 | Keep each earlier text of a post as a revision that readers of the post can open |
| SOC-F03.R4 | Require an AI declaration for each image, audio and video file, show the label on post, quote, feed and preview, and keep the file's provenance data |
| SOC-F03.R5 | Require a text alternative for each image or a "decorative" mark, and captions or a text summary for each video |
| SOC-F03.R6 | Show a PDF as accessible pages without running scripts or active content, with download off unless the author allows it |
| SOC-F03.R7 | Accept one vote per account in a poll, allow a change until it closes, and hide the split below 10 votes |
| SOC-F03.R8 | On deletion hide the post, its comments and plain reposts from all reads within 5 seconds and erase them after 30 days |
| SOC-F03.R9 | Publish once when the same request is sent twice |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F03.A1 | Given an author with a scanned image, when they post to `connections`, then a connection sees it and another member gets "not found" | SOC-F03.T1 | API |
| SOC-F03.A2 | Given a published post with audience `connections`, when the author sets `public`, then the change is refused with rule SOC-B15 | SOC-F03.T2 | API |
| SOC-F03.A3 | Given an edited post, when a reader opens "Edited", then every earlier text and its time is shown | SOC-F03.T3 | UI |
| SOC-F03.A4 | Given a video without an AI declaration, when the author posts, then the post is refused and the question is focused | SOC-F03.T4 | UI |
| SOC-F03.A5 | Given a poll with 9 votes, when anyone reads it, then only "Fewer than 10 votes" is shown; with the 10th vote the split appears | SOC-F03.T5 | unit |
| SOC-F03.A6 | Given a post with comments, a plain repost and a quote, when it is deleted, then the comments and the plain repost are gone and the quote shows "This post was deleted" | SOC-F03.T6 | integration |
| SOC-F03.A7 | Given a slow network, when the same create request arrives twice with one key, then one post exists | SOC-F03.T7 | API |
