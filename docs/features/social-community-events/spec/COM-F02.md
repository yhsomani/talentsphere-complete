# COM-F02 Discussion spaces

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep conversations findable by subject |
| Users | Members, moderators |
| User story | COM-F02.U1 As a moderator I arrange spaces by subject. <br>COM-F02.U2 As a member I start a thread and follow it. <br>COM-F02.U3 As a member I get a digest instead of constant alerts |
| Preconditions | Active membership; the space allows writing |
| Trigger | "New thread"; "Reply" |
| Main flow | 1. The member opens a space. <br>2. They write a title and text and may add skills and files. <br>3. Similar threads are offered. <br>4. They post. <br>5. Followers are told by their chosen level. <br>6. Others reply |
| Alternative flows | Pin, lock, move to another space. Edit with a mark. Delete. Announcement space: only moderators write |
| Result | An ordered, searchable thread |
| Rules | COM-B06, COM-B07, COM-B13, COM-B19, SOC-B05, SOC-B18 |
| Input | Title, text, files, skills, notification level |
| Output | Thread list by activity or date; unread marks |
| Permissions | `community.thread.create`; spaces `community.community.manage`; pin, lock, move `community.content.moderate` |
| Validation | Title 10 to 150 characters; text up to 20,000; up to 10 files of 25 MB |
| Errors | "This thread is locked. You can read it but not reply" |
| Edge cases | A thread is moved while someone writes a reply: the reply arrives in the new space. A thread is locked meanwhile: the text is kept as a draft. A followed thread is kept while membership lasts; an invitation link ends after 14 days (config) and its record after 90; a hand-over answer is kept as an audit record. |
| Depends on | COM-F01 |
| Integrations | INT-40, INT-41; produces COM-V03; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 / COM-E03, COM-E04, COM-E05 / COM-P12, COM-P13, COM-P14, COM-P15, COM-P16, COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22 |

| ID | The system must |
| --- | --- |
| COM-F02.R1 | Enforce on the server who may write in each space |
| COM-F02.R2 | Offer up to 5 similar threads before a new one is posted |
| COM-F02.R3 | Offer the notification levels all, my threads and mentions (default), daily digest and none |
| COM-F02.R4 | Keep the text as a draft when a post is refused because the thread was locked, moved or removed |
| COM-F02.R5 | Replace the text of a deleted post that has replies by a placeholder |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F02.A1 | Given a member in a discussion space, when they post a thread, then members see it at the top of the list and can find it by search | COM-F02.T1 | E2E |
| COM-F02.A2 | Given an announcement space, when a member calls the create operation, then the answer is 403 | COM-F02.T2 | security |
| COM-F02.A3 | Given a thread locked while a reply is being written, when it is sent, then it is refused and the text is kept | COM-F02.T3 | UI |
| COM-F02.A4 | Given the level "daily digest", when 12 threads appear in a day, then one digest is sent | COM-F02.T4 | integration |
