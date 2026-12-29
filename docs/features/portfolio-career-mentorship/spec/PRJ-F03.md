# PRJ-F03 Source and deployment links

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

In R2 only a narrow, read-only connection to source hosts is needed. The general connection platform (PLT-F10) follows in R4, and this feature then moves onto it without changing what people see.

| Aspect | Specification |
| --- | --- |
| Objective | Show readers what can be checked about a repository or live site, and no more than that. |
| Users | Developers, data workers, technical writers, designers with a live site. |
| User story | PRJ-F03.U1 As a developer I want to connect a repository so that readers see my activity in it without reading the whole code.<br>PRJ-F03.U2 As a hiring manager I want to know what a signal means so that I do not take a copied repository as proof. |
| Preconditions | A project of the person. For authorship signals, a connected account at the source host with read-only access. |
| Trigger | "Add repository or live site" in the project editor. |
| Main flow | 1. The person pastes an address or connects an account and picks repositories.<br>2. The system checks the address for safety and that it opens.<br>3. With a connection, it reads metadata for the connected identity.<br>4. It shows the signals to the owner first.<br>5. The owner chooses which signals others see. |
| Alternative flows | A. No connection: only "Link opens, checked on 2026-12-25" is shown.<br>B. Private repository: only the signals the owner selects are shown, with the name hidden unless the owner shows it.<br>C. Live site: the owner proves control with a DNS record or a file at a given path.<br>D. The owner disconnects the account: signals are deleted within 24 hours and the plain link stays. |
| Result | A source link with a check date. No evidence level above E1. |
| Rules | PRJ-B03, PRJ-B06, PRJ-B12 |
| Input | Address, connected account, repository choice, visible signals. |
| Output | Signals: owner, maintainer or contributor; first and last commit month by the connected identity; commit count band (1 to 9, 10 to 49, 50 to 199, 200 or more); whether it is a fork; licence; main languages; site reachable; site control shown. |
| Permissions | Owner and contributors with `edit` access add links. Only the person whose account is connected can use its data. |
| Validation | `https` addresses only. At most 10 links for each project. Connection asks for the smallest read-only scope the host offers. |
| Errors | Host unavailable: "We could not check this today. The last check was on …". Access withdrawn at the host: the link becomes `disconnected` and the owner is told once. |
| Edge cases | A fork with no commits by the person shows "Fork, no changes by this person". Commits under an unconnected address are not counted, and the owner is told why. A repository is renamed or removed: the link becomes `unreachable` after 3 failed checks. A `confidential` project hides its links from others. |
| Depends on | PRJ-F01, IDN-F07. |
| Integrations (INT and event IDs) | INT-47; PRJ-V01 (carries `has_checked_source`). |
| Screens / Data / API | PRJ-S02, PRJ-S03, PRJ-S06 / PRJ-E04 / PRJ-P23, PRJ-P24, PRJ-P25 |

| ID | The system must |
| --- | --- |
| PRJ-F03.R1 | Read metadata only; never store source code, commit messages, or data about other contributors. |
| PRJ-F03.R2 | Show beside every signal its check date and the sentence in PRJ-B12. |
| PRJ-F03.R3 | Check each link again every 7 days (config), and on the owner's request at most once an hour. |
| PRJ-F03.R4 | Mark a link `unreachable` after 3 failed checks on different days, and never show old signals as current. |
| PRJ-F03.R5 | Delete signals within 24 hours after the connection ends. |
| PRJ-F03.R6 | Fetch addresses through an isolated fetcher that refuses private network addresses and more than 3 redirects. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F03.A1 | Given a connected account with 60 commits in a repository, when the check finishes, then the page shows "Contributor, 50 to 199 commits" with first and last month, the check date and the limit sentence. | PRJ-F03.T1 | integration |
| PRJ-F03.A2 | Given a fork without commits by the person, when shown, then it reads "Fork, no changes by this person" and the evidence level stays E1 at most. | PRJ-F03.T2 | unit |
| PRJ-F03.A3 | Given an address that resolves to a private network, when it is added, then it is refused and no request reaches it. | PRJ-F03.T3 | security |
| PRJ-F03.A4 | Given the person withdraws access at the host, when 24 hours have passed, then no signal from that account is stored or shown. | PRJ-F03.T4 | integration |
| PRJ-F03.A5 | Given the host answers with errors for one day, when a reader opens the page, then the last check date is shown and the page still works. | PRJ-F03.T5 | E2E |
