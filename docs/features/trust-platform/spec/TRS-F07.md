# TRS-F07 Platform configuration

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Configuration replaces constants in code for anything the business, counsel or finance may change. It holds no secrets; those live in the secret store.

| Aspect | Specification |
| --- | --- |
| Objective | Change behaviour, policy texts and feature exposure safely and without a release |
| Users | Platform administrators, finance, privacy staff |
| User story | TRS-F07.U1 As a platform administrator, I change a limit from a set date and see what it affects.<br>TRS-F07.U2 As an approver, I compare old and new values.<br>TRS-F07.U3 As an operator, I switch a broken feature off in seconds.<br>TRS-F07.U4 As a privacy officer, I publish new terms with a date and know who must accept again. |
| Preconditions | The setting is registered with type, range, owner and scope |
| Trigger | Planned change, incident, policy update, taxonomy release |
| Main flow | 1. The administrator opens a setting and sees meaning, current value, history and the features that read it.<br>2. They enter a value for a scope (platform, country, age band, plan or organization), a reason and a start time.<br>3. The system checks type, range and rules between settings.<br>4. A second person approves; a critical setting also names the specialist consulted.<br>5. At the start time the value becomes active and TRS-V03 is published.<br>6. The administrator watches the linked measure for the next hour. |
| Alternative flows | a. **Rollback:** one action restores the earlier version; the second person confirms within 24 hours instead of before.<br>b. **Kill switch:** a flag is paused with immediate effect.<br>c. **Policy document:** the author marks the change as material or not; a material change asks people to accept again before the next use of the affected feature, with a summary of what changed.<br>d. **Taxonomy release:** SKL prepares it; TRS records approval and time. |
| Result (postconditions) | One active value for each setting and scope; complete history |
| Rules (IDs) | TRS-B17, TRS-B19, TRS-B20, TRS-B21 |
| Input | Value, scope, reason, start, end; flag rules; policy text by language |
| Output | Active value, event, history, comparison |
| Permissions | `trust.config.read`, `trust.config.manage`, `trust.config.publish`, `trust.flag.manage`, `trust.policy.publish` |
| Validation | Type and range. The most specific scope wins in the order organization, plan, age band, country, platform, but for a protective limit the strictest value always wins. No start time in the past |
| Errors (user-visible outcome) | Out of range: "Enter a value from 1 to 72." Conflict with another setting: both names and the rule are shown |
| Edge cases | Two scheduled changes on one setting; a service that cannot reach configuration (it uses the last known value, and safe defaults for protective limits); a flag past its expiry (evaluates to its safe default and warns its owner) |
| Depends on | TRS-F06 |
| Integrations (INT and event IDs) | INT-43; produces TRS-V03; policy acceptance is recorded in IDN-E10 by IDN |
| Screens / Data / API (IDs) | TRS-S14, TRS-S16, TRS-S17, TRS-S18 / TRS-E09, TRS-E10, TRS-E11, TRS-E14 / TRS-P45, TRS-P46, TRS-P47, TRS-P48, TRS-P49, TRS-P50, TRS-P51, TRS-P52, TRS-P53, TRS-P54 |

| ID | The system must |
| --- | --- |
| TRS-F07.R1 | Accept only typed values (integer, decimal, money, duration, percentage, boolean, enumeration, text, list, language map) inside the registered range |
| TRS-F07.R2 | Apply a new value on every running process within 60 seconds of its start time |
| TRS-F07.R3 | Keep every version with author, approver, reason, times and scope, and restore an earlier version with one action |
| TRS-F07.R4 | Evaluate a flag by environment, country, age band, organization, plan and a stable percentage of accounts, with the same answer for the same person |
| TRS-F07.R5 | Pause a flag everywhere within 30 seconds |
| TRS-F07.R6 | Refuse a flag that is linked to an access, consent, audit or reporting check |
| TRS-F07.R7 | Send clients only the settings marked "client-safe" |
| TRS-F07.R8 | Keep every published policy version readable, with its dates and languages, so that the version a person accepted can always be shown |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F07.A1 | Given a limit with range 1 to 72, when 100 is entered, then it is refused and nothing changes | TRS-F07.T1 | unit |
| TRS-F07.A2 | Given a live setting, when one person changes it, then it stays inactive until another person approves | TRS-F07.T2 | API |
| TRS-F07.A3 | Given a value scheduled for 10:00, when 10:01 comes, then every process uses it and TRS-V03 was published once | TRS-F07.T3 | integration |
| TRS-F07.A4 | Given a flag at 20%, when the same person returns ten times, then they get the same answer each time | TRS-F07.T4 | unit |
| TRS-F07.A5 | Given the configuration store is down, when a protective limit is read, then the last known value applies and never "no limit" | TRS-F07.T5 | integration |
| TRS-F07.A6 | Given a client request for configuration, when it returns, then no setting without the client-safe mark is present | TRS-F07.T6 | security |
