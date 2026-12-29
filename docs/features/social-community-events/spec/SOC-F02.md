# SOC-F02 Feed

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The feed is a bounded reading list. It favours items a person can act on, and it ends. Ranking happens in three open steps: collect posts no older than 14 days (config) from connections, follows, followed topics and communities; order them by the allowed signals; then apply limits (at most 2 items in a row and 3 in 20 from one author, at most 20% from outside the person's own choices).

| Aspect | Specification |
| --- | --- |
| Objective | Show a short, relevant list of professional updates with a true reason for each |
| Users | All individuals |
| User story | SOC-F02.U1 As a member I see useful posts and why I see them. <br>SOC-F02.U2 As a member I switch to "Latest" and it stays that way. <br>SOC-F02.U3 As a member I tell the feed what I want less of |
| Preconditions | Signed in. Ranking needs personalization consent |
| Trigger | Opening the feed, or loading more |
| Main flow | 1. The person opens the feed. <br>2. The system collects posts the person may see and removes blocked, muted, hidden and restricted items. <br>3. It orders them by the chosen mode. <br>4. Each ranked item shows its reason. <br>5. The person reads, responds or hides an item. <br>6. At the end of the session limit the feed says "You are up to date" and offers other useful pages |
| Alternative flows | No consent, or "Latest" chosen: time order without reasons. New member: suggested topics and organizations to follow, labelled as suggestions. "Show less of this" on author or topic. "Keep reading" after the stop loads 20 more on request |
| Result | A list the person can explain and change |
| Rules | SOC-B05, SOC-B08, SOC-B09, SOC-B10, SOC-B11, SOC-B12, SOC-B13, SOC-B14, SOC-B29 |
| Input | Mode, cursor, feedback choice |
| Output | Ordered posts, reason code and text per item, promoted label, end marker |
| Permissions | Any signed-in person, own feed only |
| Validation | Mode is `relevant` or `latest` |
| Errors | Ranking not available: the feed falls back to "Latest" and says "Showing latest posts" |
| Edge cases | A post is deleted or its audience narrowed while the page is open: the next read or action shows "No longer available"; a person follows nobody; a burst of posts from one organization |
| Depends on | SOC-F01, SOC-F03 |
| Integrations | INT-41; consumes CAR-V01, IDN-V05, LRN-V01, EVT-V01, PRJ-V01, TRS-V01, TRS-V02; reads promoted jobs through the JOB interface |
| Screens / Data / API | SOC-S02, SOC-S03 / SOC-E02, SOC-E04, SOC-E14 / SOC-P16, SOC-P17, SOC-P14, SOC-P15 |

| ID | The system must |
| --- | --- |
| SOC-F02.R1 | Return only posts the reader may see at the moment of reading, whatever the ranking cache holds |
| SOC-F02.R2 | Offer "Relevant" and "Latest", keep the choice across devices, and use "Latest" while personalization consent is missing |
| SOC-F02.R3 | Attach to each ranked item one reason that names the signal that added most to its place |
| SOC-F02.R4 | Accept ranking inputs only from the list in SOC-B09, held as versioned configuration that is approved through TRS-F07, with a published description |
| SOC-F02.R5 | End the session list after 60 items or when no unseen item is left, and continue only after a deliberate action |
| SOC-F02.R6 | Label promoted items, keep them to 1 in 10, never place one first, and show none to people under 18 |
| SOC-F02.R7 | Apply "show less" to the next load and list each such choice where the person can undo it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F02.A1 | Given a person with consent, when the feed loads, then each ranked item shows a reason that matches its stored top signal | SOC-F02.T1 | integration |
| SOC-F02.A2 | Given a person chose "Latest", when they open the feed on another device, then posts are in time order and no post from an unfollowed author appears | SOC-F02.T2 | E2E |
| SOC-F02.A3 | Given a person withdraws personalization consent, when they next open the feed, then it is in "Latest" mode | SOC-F02.T3 | integration |
| SOC-F02.A4 | Given 60 items were shown, when the person scrolls on, then no item loads until they press "Keep reading" | SOC-F02.T4 | UI |
| SOC-F02.A5 | Given a cached list with a post whose author has just blocked the reader, when the reader loads the feed, then the post is absent | SOC-F02.T5 | security |
| SOC-F02.A6 | Given a ranking configuration that names a signal outside SOC-B09, when it is submitted, then it is refused | SOC-F02.T6 | unit |
