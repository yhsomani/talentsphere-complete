# SOC-F04 Reactions, comments and reposts

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let people respond in a way that adds to the topic |
| Users | All individuals aged 18 or older |
| User story | SOC-F04.U1 As a reader I react or comment. <br>SOC-F04.U2 As a reader I share a post with or without my own words. <br>SOC-F04.U3 As an author I control who comments and hide a comment |
| Preconditions | The person can see the post; comments are open to them |
| Trigger | A press on a response control |
| Main flow | 1. The reader chooses a reaction, or writes a comment. <br>2. The system checks audience, blocks, comment setting and limits. <br>3. The response appears for the post's audience. <br>4. The author gets one grouped notification |
| Alternative flows | Change or remove a reaction. Reply to a comment. Repost as it is. Quote with own text and audience. The author hides a comment or closes comments. Any reader reports |
| Result | A stored response that follows the post's life |
| Rules | SOC-B05, SOC-B15, SOC-B17, SOC-B23, SOC-B24, SOC-B29 |
| Input | Reaction kind; comment text; quote text and audience |
| Output | Counts by reaction kind, comment list, repost |
| Permissions | `social.comment.create`; quotes also need `social.post.create`. The author of a post can hide comments on it |
| Validation | Comment 1 to 1,250 characters; at most one image, with the media rules of SOC-F03; one reply level |
| Errors | Comments closed: "The author has closed comments." Post not visible any more: "This post is no longer available" |
| Edge cases | Two devices react at once: the last write wins and one row stays. The commenter is erased: the comment stays as "Former member" without its text only when it has replies. A repost of a repost points to the original |
| Depends on | SOC-F03 |
| Integrations | INT-35, INT-40; produces SOC-V02 for quotes and reposts; consumes IDN-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | SOC-S03, SOC-S04, SOC-S05, SOC-S08 / SOC-E06, SOC-E07, SOC-E04 / SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P18 |

| ID | The system must |
| --- | --- |
| SOC-F04.R1 | Keep one reaction per person and subject and replace it when the person chooses another |
| SOC-F04.R2 | Apply the author's comment setting (`audience`, `connections`, `nobody`) on every write |
| SOC-F04.R3 | Allow reposts and quotes only of `public` and `members` posts, with an audience no wider than the original |
| SOC-F04.R4 | Let an author hide a comment on their post from everyone except the commenter, who sees "Hidden by the author" |
| SOC-F04.R5 | Show "Edited" on a changed comment and allow changes for 24 hours (config) |
| SOC-F04.R6 | Group notifications so that one post sends its author at most one response notification an hour (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F04.A1 | Given a visible post, when a reader reacts "Useful" and then "Interesting", then one reaction "Interesting" is counted | SOC-F04.T1 | API |
| SOC-F04.A2 | Given comments limited to connections, when another member comments, then the answer is 403 and nothing is stored | SOC-F04.T2 | API |
| SOC-F04.A3 | Given a comment with replies, when its writer deletes it, then "Comment deleted" remains with the replies | SOC-F04.T3 | integration |
| SOC-F04.A4 | Given a `members` post, when a person quotes it as `public`, then the audience is refused | SOC-F04.T4 | API |
| SOC-F04.A5 | Given a keyboard user, when they open the reaction control, then every reaction can be reached, named and chosen | SOC-F04.T5 | accessibility |
