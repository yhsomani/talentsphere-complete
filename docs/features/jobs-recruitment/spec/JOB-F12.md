# JOB-F12 External job distribution and import

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An employer maintains a job once, and people never see it twice |
| Users | `recruiter`, partners |
| User story | JOB-F12.U1 As an employer I send open posts to chosen channels and withdraw them everywhere at once.<br>JOB-F12.U2 As an employer I bring posts from my hiring system.<br>JOB-F12.U3 As a job seeker I know where an imported job comes from |
| Preconditions | A connected channel or feed; verified organization |
| Trigger | Publishing with channels selected; a feed run; a partner request |
| Main flow | 1. An admin connects a channel or feed and maps fields.<br>2. For distribution the open post is sent, and its state per channel is shown.<br>3. For import each item is matched, checked and shown as new, changed, duplicate or refused.<br>4. New items become drafts, or open directly if the admin allowed it and all checks pass |
| Alternative flows | Channel refuses: the reason and a retry.<br>Missing pay or skills: a draft with the missing fields.<br>Item absent from two feed runs in a row: the post is closed and the recruiter told; if that would close more than 30% and at least 10 posts (config), the run stops and asks |
| Result | One post per real opening, with source and external links |
| Rules | JOB-B01, JOB-B03, JOB-B04, JOB-B05, JOB-B28 |
| Input | Connection through PLT-F10, field mapping, feed address |
| Output | External postings, import report |
| Permissions | `jobs.distribution.manage` with step-up to connect; `jobs.posting.publish` to distribute; `API:jobs.write` for partners |
| Validation | Feed at most 5,000 items per run (config); `https` only |
| Errors | Feed unreachable: 3 attempts, then a notice; existing posts are not changed |
| Edge cases | Same job from two feeds: matched by external reference, then by organization, role, place and text that is at least 90% alike (config); doubtful matches wait for a person.<br>Application by external link: the page says that the application leaves TalentSphere and is not tracked |
| Depends on | JOB-F01, PLT-F10 |
| Integrations | INT-53; consumes JOB-V01, JOB-V02, JOB-V05 |
| Screens / Data / API | JOB-S14, JOB-S16 / JOB-E11 / JOB-P46, JOB-P47, JOB-P48, JOB-P50 |

| ID | The system must |
| --- | --- |
| JOB-F12.R1 | ask every channel to remove a post within 15 minutes after it is paused, closed or removed, and show a failure until it is solved |
| JOB-F12.R2 | create at most one post per external reference and organization, however often the item is delivered |
| JOB-F12.R3 | apply all publishing checks to imported items and report the result for each item |
| JOB-F12.R4 | show "From" and the source name on an imported post, and say before leaving that the application continues elsewhere |
| JOB-F12.R5 | Create a new linked draft when a closed external reference reappears, and refuse and report a feed change to a field that the post locks (GAP-469) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F12.A1 | Given the same feed delivered twice / When both runs end / Then the number of posts is unchanged after the second | JOB-F12.T1 | integration |
| JOB-F12.A2 | Given a post live on two channels / When it closes / Then both receive a removal request within 15 minutes | JOB-F12.T2 | integration |
| JOB-F12.A3 | Given an item with a candidate fee / When it is imported / Then it is refused and named in the report | JOB-F12.T3 | integration |
| JOB-F12.A4 | Given a partner without `jobs.write` / When it sends an item / Then the answer is 403 | JOB-F12.T4 | security |
| JOB-F12.A5 | Given a closed imported post, when the same reference reappears, then a new draft links to the old post | JOB-F12.T5 | integration |
