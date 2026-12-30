# Non-functional requirements

This file owns the measurable qualities of the platform: how fast, how reliable, how safe, how accessible and how easy to change it must be. Behaviour that people can see is in the [functional requirements](FRD.md) and the [feature specifications](../features/README.md). Controls are in the [security specification](../02-architecture/SECURITY_SPECIFICATION.md), indicators and alerts in [observability and reliability](../04-engineering/OBSERVABILITY_AND_RELIABILITY.md), test methods in the [test strategy](../04-engineering/TEST_STRATEGY.md). If a quality target elsewhere differs from this file, this file holds.

These are proposed design targets. None has been measured, because nothing is built. They are not measured service levels, ratified SLOs, contractual SLAs or evidence that a team or hosting budget can meet them. A row marked `Requirement` identifies the blueprint's selected target; it does not by itself record project-owner approval. Before a release relies on a target as an acceptance gate, the owner and CTO must approve the release's workload profile, target set, measurement method, capacity, operating coverage and cost. No target may be promised to customers or entered into a contract as an SLA/SLO without explicit approval recorded under OD-44.

## 1. How to read it

- **Status.** `Requirement` is the target currently selected by this blueprint and the intended acceptance threshold from the stated release; it becomes binding for that release only when the owner accepts the release target set. `Assumption` is a provisional starting value that must be confirmed by measurement or research with people before it binds; section 16 says how, and an assumption without a row there is checked by the method in its "Verified by" column at its "From" release. Neither label is proof of owner approval, a measured result or an external service commitment.
- **From** is the first release that must meet the target.
- **Percentiles.** p95 means that 95 of 100 cases are at least this good. Times at the service are measured where the request enters the application, without the public network. Field values are measured with real visits.
- **Reference conditions.** A mid-range Android phone of about four years of age on a 4G connection with 9 Mbit/s and 170 ms delay, and the data volume that the owner states for the release (AS-N01). Load is three times the stated peak.
- **Core journeys:** registration and sign-in, search and open a job, apply, follow an application, work a hiring pipeline, take a test, learn a lesson, pay, verify a credential, report harm. A journey counts from the release in which it exists.
- **Miss.** A missed requirement is a defect with a severity. A release opens with a known miss only when the owner accepts it in writing with a date. Security conditions that cannot be waived are in the security specification, section 13.

## 2. Performance

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-PERF-01 | API reads answer quickly | p95 300 ms, p99 1 s at the service | Requirement | R1 | Load test before release; service monitoring by route |
| NFR-PERF-02 | API writes answer quickly | p95 600 ms, p99 2 s at the service | Requirement | R1 | As NFR-PERF-01 |
| NFR-PERF-03 | Main content of public pages appears quickly | Largest Contentful Paint p75 at most 2.5 s, phones and computers counted apart | Requirement | R1 | Lab test in the pipeline; field data |
| NFR-PERF-04 | Pages react to input | Interaction to Next Paint p75 at most 200 ms | Requirement | R1 | Field data; lab test of long tasks |
| NFR-PERF-05 | Content does not jump | Cumulative Layout Shift p75 at most 0.1 | Requirement | R1 | Lab and field data |
| NFR-PERF-06 | Signed-in start is fast | First useful view of a home p75 at most 3 s; change of view inside the app p75 at most 1 s | Assumption | R1 | Field data |
| NFR-PERF-07 | Search answers quickly | p95 500 ms at the service; suggestions p95 200 ms | Requirement; suggestions Assumption | R1 | Load test with the judged query set |
| NFR-PERF-08 | Search is fresh | A change is found within 60 s, p95. A removed, hidden, restricted, narrowed or erased item is gone within 10 s, always | Requirement | R1 | Synthetic change every 5 minutes |
| NFR-PERF-09 | Notifications arrive | In the app within 5 s of the event, p95. Security messages handed to the provider within 30 s, p95 | Requirement; second value Assumption | R0 | Synthetic event; delivery records |
| NFR-PERF-10 | Code runs start quickly | 3 s from request to start, p95, also in an announced contest | Requirement | R2 | Load test with the contest profile |
| NFR-PERF-11 | Messages feel immediate | Stored and shown to an open receiver within 1 s, p95 | Assumption | R1 | Synthetic conversation |
| NFR-PERF-12 | Pages are light | Script at most 170 KB compressed; first view at most 300 KB in total without media, public or signed in; images fit the screen | Assumption | R1 | Budget check in the pipeline |
| NFR-PERF-13 | Video starts quickly | First frame p75 within 2 s on 4G; stalls below 1% of play time | Assumption | R2 | Player measurements |
| NFR-PERF-14 | Files become usable | Files up to 25 MB checked and ready within 30 s, p95; the first rendition of a 10-minute video within 10 minutes, p95 | Assumption | R0; video R2 | Synthetic upload |
| NFR-PERF-15 | AI help does not block | First text within 3 s and full draft within 30 s, p95; the task can always go on without it | Assumption | R2 | Gateway measurements |
| NFR-PERF-16 | Credential check is quick | Result page LCP p75 at most 2.5 s; status answer p95 300 ms | Requirement | R2 | Synthetic check |
| NFR-PERF-17 | Long lists stay usable | Above 100 rows loaded (config), only visible rows and a small margin are drawn; keyboard order, screen reader position and return still work | Assumption | R1 | Browser test with 1,000 rows, with keyboard and screen reader |
| NFR-PERF-18 | Typing does not flood the service | A search or suggestion request waits for a 250 ms pause (config); a newer request cancels the older and an older answer is never shown | Assumption | R1 | Browser test that counts requests and reorders answers |
| NFR-PERF-19 | Images arrive in a fitting size and format | Sizes for the layout widths, AVIF or WebP with a fallback; images below the first view load lazily, the main image does not; width and height are reserved | Assumption | R0 | Budget and layout checks in the pipeline |
| NFR-PERF-20 | Text responses are compressed | Brotli, with gzip as fallback, for text above 1 KB (config); already compressed formats are not; a response that holds a secret beside reflected input is not compressed | Requirement | R0 | Header test per response type |
| NFR-PERF-21 | Database work does not grow with the list | A request runs the same number of queries for 1 item and for the largest page | Requirement | R0 | Query-count test for list and detail requests |
| NFR-PERF-22 | Independent data is fetched together | Requests that do not depend on each other start together; dependent ones run in order; leaving a view cancels its requests | Requirement | R1 | Browser test with a network trace |

## 3. Scalability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-SCAL-01 | Headroom | All performance targets hold at three times the peak that the owner states for the release | Requirement | R1 | Load test before each release |
| NFR-SCAL-02 | Growth without redesign | Stateless parts scale out by adding copies. Doubling copies gives at least 1.7 times the throughput until the database limit | Assumption | R1 | Step load test |
| NFR-SCAL-03 | Announced peaks | Capacity for a planned contest, drive or exam is ready 30 minutes before the start | Requirement | R2 | Rehearsal; load calendar |
| NFR-SCAL-04 | One customer cannot starve others | One organization or person at its limit makes no other person's p95 worse than the target | Requirement | R1 | Load test with one heavy tenant |
| NFR-SCAL-05 | Large organizations | Pipelines with 10,000 candidates in one job, member lists with 50,000 people and imports of 50,000 rows stay usable; an import of that size ends within 30 minutes | Assumption | R4; smaller sizes of 1,000, 500 and 5,000 from R1 | Volume test |
| NFR-SCAL-06 | Stages are reached in time | Work on the next scaling stage starts when 60% of a measured limit is used over four weeks | Requirement | R1 | Monthly capacity review |
| NFR-SCAL-07 | Automatic scaling has stated limits | Each role that scales has a lowest and highest count, a trigger, a wait before scaling down and a cost alarm, all (config) | Requirement | R1 | Load test that crosses the trigger in both directions |

## 4. Reliability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-REL-01 | Requests succeed | Server errors below 0.1% of requests in a month; below 0.5% in R1 | Requirement | R1 | Service monitoring |
| NFR-REL-02 | A repeated request has one effect | 100% of operations marked IK | Requirement | R0 | API tests; fault injection |
| NFR-REL-03 | Events are not lost | Every committed event reaches each consumer or the dead-letter store. 99.9% handled within 60 s; no dead letter older than 24 hours without an owner | Requirement | R0 | Daily comparison of producers and consumers |
| NFR-REL-04 | Answers in a test are kept | No confirmed answer is lost; 99.95% of submissions succeed. After 10 minutes offline the test goes on with all answers | Requirement | R2 | End-to-end test with cut connection |
| NFR-REL-05 | Failure of a provider stays local | With any one provider down, all functions that do not need it meet their targets, and those that need it show their fallback within 10 s | Requirement | R1 | Fault injection monthly |
| NFR-REL-06 | Overload is handled | At twice the tested peak the platform refuses less important work first and does not collapse; it recovers within 5 minutes after the load falls | Requirement | R1 | Overload test |
| NFR-REL-07 | Changes rarely hurt | At most 15% of releases to production need a correction or a return; a return takes at most 10 minutes | Assumption | R1 | Release records |
| NFR-REL-08 | Drafts survive | At most the last 2 s of typing are lost in autosave forms after a crash or loss of session | Requirement | R1 | End-to-end test |

## 5. Availability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-AVL-01 | Core journeys are available | 99.5% a month in R1; 99.9% a month from R2 | Requirement | R1 | Share of good requests; synthetic checks each minute |
| NFR-AVL-02 | Other functions are available | 99.5% a month | Assumption | R2 | As above |
| NFR-AVL-03 | Announced windows | 99.9% within the window of a contest, drive or exam. No planned work 24 hours before or during it | Requirement | R2 | Report for each window |
| NFR-AVL-04 | Maintenance is not felt | Releases without interruption. If one cannot be avoided: at most 30 minutes, announced 5 days before, between 01:00 and 05:00 in India, counted as unavailable | Requirement | R1 | Release records |
| NFR-AVL-05 | Loss of one zone | Service continues within 5 minutes without human action | Requirement | R1 | Failover test twice a year |
| NFR-AVL-06 | People are informed | Public status page outside the platform, updated within 30 minutes of a SEV-1 | Requirement | R1 | Exercise |

## 6. Recoverability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-REC-01 | Little data is lost | Recovery point at most 5 minutes for the core database | Requirement | R1 | Continuous check of log age; quarterly drill |
| NFR-REC-02 | Service returns | Recovery time at most 4 hours from R1 and 1 hour from R4, also after loss of the region | Requirement | R1 | Timed drill before R1, then quarterly |
| NFR-REC-03 | Backups work | A weekly automatic restore passes counts, ledger balance, audit chain and access policies | Requirement | R0 | Restore job |
| NFR-REC-04 | Files return | Recovery point 24 hours in the other region until R4, then 15 minutes; removed versions kept 35 days | Requirement; 15 minutes Assumption | R1 | Drill twice a year |
| NFR-REC-05 | Erased stays erased | After each restore the erasure register is applied before traffic is accepted | Requirement | R0 | Part of every drill |
| NFR-REC-06 | One organization's mistake can be repaired | A wrong bulk change is undone within 1 working day without touching others | Assumption | R1 | Drill twice a year |

## 7. Data integrity

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-INT-01 | Books balance | Debits equal credits in every currency at every time; difference to the partner explained within 1 working day | Requirement | R2 | Property tests; daily reconciliation |
| NFR-INT-02 | Copies agree with their source | Daily comparison finds at most 0.01% differing copies; each is repaired within 24 hours. For access, status, revocation and money the number is zero | Requirement; 0.01% Assumption | R1 | Comparison job |
| NFR-INT-03 | Revocation reaches every surface | Within 5 minutes, always | Requirement | R1 for evidence; R2 for credentials | Synthetic revocation every hour |
| NFR-INT-04 | States are valid | No record in a state that its life cycle does not allow; no broken reference | Requirement | R0 | Constraints; daily check |
| NFR-INT-05 | Audit is complete | Every marked operation has its entry in the same transaction; the chain is valid each day | Requirement | R0 | API tests; daily chain check |
| NFR-INT-06 | Lost updates are impossible | A write on an old version is refused in 100% of versioned entities | Requirement | R0 | Concurrency tests |
| NFR-INT-07 | Issued snapshots do not change | Applications, order lines, credentials and published test versions stay byte-equal; a correction is a new version | Requirement | R1 | Hash check on a sample each week |

## 8. Security

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-SEC-01 | Verification standard | OWASP ASVS level 2 for all parts. Every item is met, not applicable with a reason, or a written exception | Requirement | R1 | Checklist with evidence; outside test |
| NFR-SEC-02 | Higher standard for the most sensitive parts | ASVS level 3 for payments, credentials and identity checks, staff access, and data of minors | Requirement | Staff access R1; payments, credentials R2; minors R3 | As NFR-SEC-01 |
| NFR-SEC-03 | Tenants are separated | No successful access across tenants in the generated tests, which cover 100% of organization operations | Requirement | R0 | Pipeline; outside test before R4 |
| NFR-SEC-04 | Access changes act at once | Next request; open streams within 5 s; people who leave through directory sync within 60 seconds | Requirement | R0; sync R4 | Integration test |
| NFR-SEC-05 | Strong sign-in | 100% of staff with hardware-bound passkeys; 100% of people in the roles named in CTL-02 with a second factor | Requirement | R0 | Weekly report |
| NFR-SEC-06 | Weaknesses are corrected in time | Critical 7 days, high 30, medium 90, low 180; critical contained within 24 hours | Requirement | R0 | Tracker; none overdue at release |
| NFR-SEC-07 | Outside test | Before R1 opens, before each later release, at least yearly. No open critical or high finding at opening | Requirement | R1 | Report of the tester |
| NFR-SEC-08 | Submitted code is contained | All attempts of the escape suite fail; the suite runs before each sandbox change and monthly | Requirement | R2 | Escape suite; outside test |
| NFR-SEC-09 | Card data stays outside | No card, bank or UPI secret in any store, log or trace of the platform | Requirement | R2 | Scan of logs weekly; review with the partner |
| NFR-SEC-10 | Encryption | TLS 1.2 or later for all traffic; 100% of P4 fields encrypted in the application | Requirement | R0 | Configuration check; schema check |
| NFR-SEC-11 | Secrets do not leak | No live secret in repository, image or log. A found one is replaced within 4 hours | Requirement | R0 | Scan on each change; weekly full scan |
| NFR-SEC-12 | Staff access is accountable | 100% of staff readings of P3 and P4 data have a reason and a case | Requirement | R0 | Monthly sample by the auditor |
| NFR-SEC-13 | Attacks are noticed | Alert within 5 minutes for the cases of the security specification, section 8.17; first answer within 15 minutes for SEV-1 | Requirement; 5 minutes Assumption | R1 | Exercise twice a year |

## 9. Privacy

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-PRIV-01 | Purpose for each use | 100% of processing activities and personal attributes have purpose, class, retention and owner in the register | Requirement | R0 | Pipeline check of the schema register; yearly review |
| NFR-PRIV-02 | Withdrawal works | Use stops within 24 hours in every domain and processor | Requirement | R0 | Synthetic withdrawal weekly |
| NFR-PRIV-03 | Erasure is complete | Within 30 days after confirmation, including 14 days to reconsider; backups 35 days after erasure; no trace beyond the listed exceptions | Requirement | R0 | Search for the account ID after each erasure |
| NFR-PRIV-04 | Export is quick and usable | Ready within 72 hours, 95% within 1 hour; opens without special software | Requirement; 1 hour Assumption | R0 | Synthetic request; review by people |
| NFR-PRIV-05 | Nothing is kept too long | No record past its period without a hold | Requirement | R0 | Weekly count |
| NFR-PRIV-06 | Small groups are protected | No figure for fewer than 10 people, and none that can be worked out by comparison | Requirement | R1 | Attack tests on each report |
| NFR-PRIV-07 | Minors are not tracked | No behavioural event, targeted suggestion or advertising identifier for an account under 18 | Requirement | R0 by refusal; R3 by design | Pipeline tests; monthly check of the analytics store |
| NFR-PRIV-08 | Few outside scripts | No advertising or cross-site tracker on any page. Every outside script is listed | Requirement | R0 | Automated page scan |
| NFR-PRIV-09 | Impact assessment | Done before build for hiring advice, assessment integrity, identity checks, AI, minors, workforce skills; reviewed yearly | Requirement | R0 | Signed record |

## 10. Accessibility

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-ACC-01 | Standard | WCAG 2.2 level AA on every screen, message and document that the platform makes | Requirement | R0 | Automatic rules on each change; manual review of each feature |
| NFR-ACC-02 | Keyboard and screen reader | Every core journey can be completed by keyboard alone and with NVDA and Firefox or Chrome, TalkBack and Chrome, VoiceOver and Safari | Requirement | R1 | Manual test for each release |
| NFR-ACC-03 | Tested by people | At least 5 people with different disabilities take part in tests for each release; serious obstacles are corrected before opening | Requirement; number Assumption | R1 | Research record |
| NFR-ACC-04 | Size and movement | Works at 200% text and 400% zoom without sideways scrolling; targets at least 24 by 24 CSS pixels; movement follows the system setting | Requirement | R0 | Automatic and visual tests |
| NFR-ACC-05 | Media | Captions for all recorded teaching video and a transcript for audio before publishing; live captions when the provider offers them | Requirement | R2 | Publishing check; sample of quality |
| NFR-ACC-06 | Time and adjustments | Every time limit can be extended, except in live events; adjustments in tests stay private | Requirement | R1; tests R2 | End-to-end test |
| NFR-ACC-07 | Obstacles are corrected | Obstacle in a core journey 7 days, other AA failures 30 days | Requirement | R1 | Tracker |
| NFR-ACC-08 | Openness | Public statement with known gaps and a contact; conformance report for each release | Requirement | R1 | Review |

## 11. Compatibility

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-COMP-01 | Browsers | Last two main versions of Chrome, Edge, Firefox, Safari and Samsung Internet; Android WebView for shared links | Requirement | R1 | Test matrix |
| NFR-COMP-02 | Devices | Widths from 320 px; Android 10 and iOS 16 or later through the browser; 3 GB memory | Assumption | R1 | Device tests; statistics |
| NFR-COMP-03 | Older browsers | Public pages can be read without script. An unsupported browser gets a clear message, not a blank page | Requirement | R1 | Automatic test |
| NFR-COMP-04 | Weak networks | Core journeys except live video and code runs work at 400 kbit/s with 400 ms delay, within three times the normal time | Assumption | R1 | Test with limited network |
| NFR-COMP-05 | Offline | Chosen lessons, own drafts and answers in a running test survive 24 hours offline and are sent without duplicates | Requirement; 24 hours Assumption | R2 | End-to-end test |
| NFR-COMP-06 | API stability | No breaking change inside a version; 12 months of overlap for partners | Requirement | R4 | Contract comparison in the pipeline |
| NFR-COMP-07 | Mobile apps | A version is supported for at least 12 months; an older one asks for an update and loses no data | Requirement | R4 | Compatibility test |

## 12. Interoperability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-IOP-01 | Personal data can move | Export as documented JSON and readable pages; résumé as PDF and structured data | Requirement | R1 | Import into a second tool by hand |
| NFR-IOP-02 | Credentials | Open Badges 3.0 and W3C Verifiable Credentials 2.0 out; Open Badges 2.0 and 3.0 in | Requirement | R4 | Conformance tools; two outside wallets |
| NFR-IOP-03 | Enterprise identity | OpenID Connect, SAML 2.0 and SCIM 2.0 with at least three common identity systems | Requirement | R4 | Tests with each system |
| NFR-IOP-04 | Learning tools | LTI 1.3 with deep linking and grades; packages in SCORM 1.2, SCORM 2004 and cmi5 | Requirement | R4 | Conformance suites; sample packages |
| NFR-IOP-05 | Calendars | iCalendar files from R1; two-way sync with two common calendar services, changes within 5 minutes | Requirement; 5 minutes Assumption | R1 | Tests with real accounts |
| NFR-IOP-06 | Jobs on the web | Structured data on every open job page is valid; a closed job answers 410 or shows its end within 60 s | Requirement | R1 | Validator; synthetic job |
| NFR-IOP-07 | Public API | 100% of operations in the OpenAPI document; a partner completes a first integration from the documents alone | Requirement | R4; document R0 | Contract test; trial with a partner |
| NFR-IOP-08 | Bulk data | Import and export as UTF-8 CSV with documented columns, templates and an error file by row | Requirement | R1 | Tests with real spreadsheet programs |

## 13. Localization

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-L10N-01 | Launch languages | 100% of interface text, messages, help for core journeys and legal texts in English and Hindi | Requirement | R1 | Pipeline check; review by native speakers |
| NFR-L10N-02 | New languages without code | A language is added by translation and configuration. No text in code | Requirement | R0 | Pseudo-language build in the pipeline |
| NFR-L10N-03 | Scripts | Devanagari and other Indian scripts, mixed scripts and right-to-left layout display and search correctly; text may grow by 40% without damage | Requirement; right-to-left before the first such language | R1 | Visual tests; query set in Hindi |
| NFR-L10N-04 | Formats | Dates, numbers (also lakh and crore), currencies, names and addresses follow language and region | Requirement | R1 | Unit tests |
| NFR-L10N-05 | Time | Stored in UTC, shown in the person's zone with its name; meetings show both zones when they differ | Requirement | R1 | Tests across time changes |
| NFR-L10N-06 | Plain words | Text for core journeys is understood at first reading by at least 8 of 10 test people in each language | Assumption | R1 | Comprehension tests |
| NFR-L10N-07 | Regional rules | Age limits, features, taxes, notices and retention change by configuration within 1 working day | Requirement | R1 | Exercise with a second test region |

## 14. Maintainability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-MNT-01 | Boundaries hold | No import, table access or write across a domain except through its interface | Requirement | R0 | Boundary check in the pipeline |
| NFR-MNT-02 | Changes are tested | Every rule and criterion has a test. At least 80% of branches in rules, money, access and assessment code | Requirement; 80% Assumption | R0 | Pipeline; trace register |
| NFR-MNT-03 | Fast feedback | Checks of one change within 15 minutes, p95; unstable tests below 1% | Assumption | R0 | Pipeline statistics |
| NFR-MNT-04 | Small steps | A normal change reaches production within 1 working day after approval | Assumption | R1 | Release records |
| NFR-MNT-05 | Dependencies stay current | No unsupported runtime, framework or database; minor updates within 30 days | Requirement; 30 days Assumption | R0 | Weekly report |
| NFR-MNT-06 | Documents stay true | A change of behaviour changes its specification in the same change; links are checked | Requirement | R0 | Review; link check |
| NFR-MNT-07 | New people can start | A new engineer runs the platform with test data within 1 working day by the written guide | Assumption | R0 | Trial with each new person |
| NFR-MNT-08 | Suppliers can be replaced | Each provider sits behind an adapter with a contract test; exit plans are reviewed yearly | Requirement | R0 | Review; second test adapter |
| NFR-MNT-09 | Configuration without release | Values marked (config) change without a build and act within 60 s | Requirement | R0 | Integration test |

## 15. Observability

| ID | Requirement | Target | Status | From | Verified by |
| --- | --- | --- | --- | --- | --- |
| NFR-OBS-01 | Any request can be followed | One request ID through all parts, jobs, events and providers; 100% of errors and slow requests traced, a sample of the rest | Requirement | R0 | Trace test |
| NFR-OBS-02 | Every journey is watched | Each core journey has an indicator, objective, alert and runbook before it opens | Requirement | R1 | Release check |
| NFR-OBS-03 | We notice first | At least 90% of SEV-1 and SEV-2 incidents are found by monitoring, not by people. Alert within 5 minutes | Assumption | R1 | Incident records |
| NFR-OBS-04 | Alerts deserve attention | At least 80% of the alerts that wake someone lead to action | Assumption | R1 | Monthly review |
| NFR-OBS-05 | Logs are clean | No secret, message text, contact data or P3 and P4 value in logs, traces or metrics | Requirement | R0 | Field allow-list; weekly scan |
| NFR-OBS-06 | Logs are kept | Security and system logs 12 months, with a copy in India; audit by its class | Requirement, period to be confirmed by counsel (OD-06) | R0 | Retention check |
| NFR-OBS-07 | Cost is visible | Cost by part, environment and use case each day; an alert at 80% of the monthly budget | Requirement | R1 | Report |
| NFR-OBS-08 | Business correctness is watched | Checks compare domains, for example each accepted application with its candidate record, every hour | Requirement | R1 | Comparison jobs |

## 16. Assumptions to validate

| ID | Assumption | Affects | How it is checked | When |
| --- | --- | --- | --- | --- |
| AS-N01 | The owner can state users, peak and data volume for each release. Nothing is known yet | NFR-SCAL-01, NFR-SCAL-05, all load tests | Statement by the owner, then measured values | Before each release is built |
| AS-N02 | The reference phone and connection fit the first audience | NFR-PERF-03, NFR-PERF-06, NFR-COMP-02, NFR-COMP-04 | Device and network statistics from the pilot | First month of R1 |
| AS-N03 | Speed targets can be met with server rendering and the planned page weight | NFR-PERF-03, NFR-PERF-12 | Prototype of the job page on real phones | R0 |
| AS-N04 | PostgreSQL search meets 500 ms, 60 s for changes and 10 s for removal through R2 | NFR-PERF-07, NFR-PERF-08 | Load test with expected volume | End of R1 |
| AS-N05 | 99.9% can be reached with two zones and one team on call | NFR-AVL-01 | Error budget in R1 | Before R2 opens |
| AS-N06 | A full recovery in the second region fits in 4 hours without a running copy there | NFR-REC-02 | Timed drill | Before R1 opens |
| AS-N07 | Warm machines keep code starts at 3 s in a contest at a cost that can be carried | NFR-PERF-10 | Contest load test with cost record | R2 build |
| AS-N08 | A 12-month period for logs and the listed retention classes satisfy the law | NFR-OBS-06, NFR-PRIV-05 | Counsel (OD-06, OD-07) | Before R0 is complete; hiring data before R1 opens |
| AS-N09 | People accept a required second factor in the named roles | NFR-SEC-05 | Drop-out and support requests in the pilot | R1 |
| AS-N10 | Correction times for weaknesses fit the team size | NFR-SEC-06 | Tracker over three months | R1 |
| AS-N11 | The number and mix of people in accessibility tests finds the serious obstacles | NFR-ACC-03 | Compare with an outside audit | After R1 |
| AS-N12 | Video, message, AI and file times in this file feel fast enough | NFR-PERF-11, NFR-PERF-13, NFR-PERF-14, NFR-PERF-15 | Usability tests and field data | R1 and R2 pilots |
| AS-N13 | The thresholds for alerts, tests and releases suit the team | NFR-REL-07, NFR-MNT-02, NFR-MNT-03, NFR-MNT-04, NFR-OBS-03, NFR-OBS-04 | Three months of data | R1 |
| AS-N14 | An 8 of 10 result in comprehension tests is a fair limit in Hindi and English | NFR-L10N-06 | First two test rounds | Before R1 opens |
| AS-N15 | The list threshold, typing pause and image formats and sizes feel fast and stay usable | NFR-PERF-17, NFR-PERF-18, NFR-PERF-19 | Field data and accessibility tests | R1 pilot |

A checked assumption becomes a requirement, with its value kept or corrected, and the change is recorded in this file.
