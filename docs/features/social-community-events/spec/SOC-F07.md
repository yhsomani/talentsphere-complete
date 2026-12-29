# SOC-F07 Newsletters

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Reach people who asked to be reached, on and off the platform |
| Users | Creators, organizations, subscribers with or without an account |
| User story | SOC-F07.U1 As a creator I send issues to subscribers. <br>SOC-F07.U2 As a reader I subscribe by email only after I confirm it. <br>SOC-F07.U3 As a subscriber I leave with one press |
| Preconditions | The author has published at least one article; an organization is verified |
| Trigger | "Create newsletter"; "Subscribe" |
| Main flow | 1. The author sets name, description, language and rhythm. <br>2. A reader enters an email address. <br>3. The system sends a confirmation message. <br>4. The reader confirms from the mailbox. <br>5. The author sends an article as an issue. <br>6. The system delivers it to active subscribers with a one-click unsubscribe |
| Alternative flows | A signed-in person subscribes to delivery inside the platform only; no email step is needed. An address bounces: suppressed. The author sends a test to themselves, pauses or closes the newsletter |
| Result | One delivery for each active subscriber and issue |
| Rules | SOC-B25, SOC-B26, SOC-B29 |
| Input | Newsletter details; address; issue |
| Output | Issue, delivery counts, subscriber count |
| Permissions | `social.newsletter.publish`, in personal or organization context |
| Validation | Name 3 to 80 characters, unique for the owner; address in valid form |
| Errors | The subscribe form always answers "Check your inbox to confirm", so it does not reveal whether an address is known |
| Edge cases | The mail provider retries: no second copy. Unsubscribe during a send: messages not yet handed over are dropped. The same address subscribes twice. An issue is deleted: the online copy goes, sent mail cannot be recalled, and the author is told so |
| Depends on | SOC-F06, PLT-F01 |
| Integrations | INT-40, INT-37; consumes PLT-V02 routed by PLT, IDN-V04, IDN-V05 |
| Screens / Data / API | SOC-S08, SOC-S09, SOC-S10 / SOC-E10, SOC-E11, SOC-E09 / SOC-P36, SOC-P37, SOC-P38, SOC-P39, SOC-P40, SOC-P41, SOC-P58 |

| ID | The system must |
| --- | --- |
| SOC-F07.R1 | Send no issue to an email address before its owner has confirmed from that mailbox |
| SOC-F07.R2 | Put a one-click unsubscribe header and a visible link in each email, both working without sign-in and taking effect at once |
| SOC-F07.R3 | Record time, wording and source of each confirmation and withdrawal |
| SOC-F07.R4 | Deliver an issue at most once to each subscriber, also after retries |
| SOC-F07.R5 | Hide subscriber addresses from the author on every surface and in every export |
| SOC-F07.R6 | Remove an address that was not confirmed after 7 days |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F07.A1 | Given an address that was entered and not confirmed, when an issue is sent, then the address receives nothing | SOC-F07.T1 | integration |
| SOC-F07.A2 | Given an active subscriber, when their mail program calls the one-click address, then the subscription ends and the next issue skips them | SOC-F07.T2 | API |
| SOC-F07.A3 | Given a send that fails half way, when the job runs again, then nobody gets two copies | SOC-F07.T3 | integration |
| SOC-F07.A4 | Given an author, when they read any newsletter operation or export, then no address appears | SOC-F07.T4 | security |
