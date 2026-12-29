# COM-F04 Knowledge library

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep the best guides and resources of a community in one maintained place |
| Users | Owners, moderators, experts, members |
| User story | COM-F04.U1 As an owner I curate guides and resources by subject. <br>COM-F04.U2 As a member I find the current version |
| Preconditions | Active community |
| Trigger | "Add to library", also from a thread or answer |
| Main flow | 1. A curator adds a guide, link, file or accepted answer. <br>2. They set collection, summary, level and review date. <br>3. Members find it by collection and search. <br>4. The curator is reminded at the review date |
| Alternative flows | A member proposes an item; a curator accepts or declines it with a reason. An item is marked "Outdated". The source thread is deleted: the item is withdrawn unless its author agreed to keep it |
| Result | A dated, owned collection |
| Rules | COM-B05, COM-B13, COM-B19 |
| Input | Item kind, title, summary, source, collection, review date |
| Output | Library list with version and date |
| Permissions | `community.library.manage`; any member may propose |
| Validation | Title 5 to 150, summary 20 to 500 characters; the person states the right to share |
| Errors | "Say that you may share this resource" |
| Edge cases | A linked page is gone: a weekly check marks it. A copyright report hides the file until TRS decides |
| Depends on | COM-F02 |
| Integrations | INT-35, INT-41; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S07 / COM-E07 / COM-P27, COM-P28, COM-P29 |

| ID | The system must |
| --- | --- |
| COM-F04.R1 | Show owner, last change and review date on each item |
| COM-F04.R2 | Keep versions of guides and let a curator restore one |
| COM-F04.R3 | Remind the curator at the review date and mark the item "Outdated" 30 days later if nobody reviewed it (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F04.A1 | Given an accepted answer, when a curator adds it, then the item links to its thread and names its author | COM-F04.T1 | API |
| COM-F04.A2 | Given an item 30 days past its review date, when a member opens it, then "Outdated" is shown | COM-F04.T2 | unit |
| COM-F04.A3 | Given a member without curator rights, when they add an item, then it is stored as a proposal | COM-F04.T3 | API |
