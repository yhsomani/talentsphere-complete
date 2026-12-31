# PLT-F09 Analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Measure whether the product helps people, without watching them more than needed |
| Users | Product and operations staff; organizations and creators through their own reports |
| User story | PLT-F09.U1 As a product lead, I read a funnel whose steps have fixed definitions.<br>PLT-F09.U2 As a member, I refuse analytics and lose nothing else.<br>PLT-F09.U3 As an organization analyst, I see group figures without identifying anyone. |
| Preconditions | Event schema registered; metric approved |
| Trigger | Client action with consent; domain event; report opened |
| Main flow | 1. The client sends events in batches with a random session key.<br>2. The collector checks consent, age and schema and drops unknown fields.<br>3. Domain events add operational facts.<br>4. Jobs compute metrics from approved definitions.<br>5. Reports show figure, definition, time and suppressed groups. |
| Alternative flows | a. **No consent:** only operational counts without a person key.<br>b. **Definition changes:** a new version starts; old figures keep theirs; the change date is marked in charts. |
| Result (postconditions) | Figures that can be repeated |
| Rules (IDs) | PLT-B33, PLT-B34, PLT-B35 |
| Input | Event name `object_action`, screen ID, context type, registered properties |
| Output | Metrics, reports, exports for permitted groups |
| Permissions | `platform.analytics.read`, `platform.metric.manage`; organization reports by the permission of their domain |
| Validation | Properties are typed; free text is not a type; at most 20 properties; a metric needs owner, formula, source, exclusions, freshness and smallest group |
| Errors (user-visible outcome) | Group too small: "Not shown, because fewer than 10 people are in this group" |
| Edge cases | Consent withdrawn (events stop at once, the key is separated within 24 hours); bots and staff accounts (excluded and stated); two filters whose difference reveals a small group (refused); a person who moves from 17 to 18 (events start only after a new consent) |
| Depends on | IDN-F07 |
| Integrations (INT and event IDs) | INT-37; consumes every registered event as an operational fact; IDN-V04, IDN-V05 |
| Screens / Data / API (IDs) | PLT-S14 / PLT-E11, PLT-E12 / PLT-P45, PLT-P46, PLT-P47, PLT-P48 |

First metric definitions:

| Metric | Formula | Source |
| --- | --- | --- |
| `people_with_verified_evidence` | Accounts with at least one valid E3 or E4 evidence ÷ accounts active in 30 days | SKL-V01, SKL-V02 |
| `qualified_application_rate` | Applications that meet all must-have criteria of the post ÷ applications | JOB-V03 with JOB criteria |
| `first_reply_within_7_days` | Applications with a first human change or message in 7 days ÷ applications at least 7 days old | JOB-V03, REC-V01, REC-V05, MSG-V01 |
| `days_to_accepted_offer` | Median days from JOB-V01 to REC-V04 for posts with a hire | JOB-V01, REC-V04 |
| `accepted_offers` | Count of REC-V04 | REC-V04 |
| `course_completion_rate` | Completions ÷ enrolments that began at least 90 days ago | LRN-V02, LRN-V03 |
| `learning_to_evidence_rate` | Completions that led to E3 evidence in 30 days ÷ completions | LRN-V03, SKL-V01 |
| `action_on_time_rate` | Cases with first action inside target ÷ cases, by severity | TRS-E02 |
| `appeal_reversal_rate` | Appeals changed or reversed ÷ appeals decided | TRS-E04 |
| `message_delivery_rate` | Attempts delivered ÷ attempts sent, by channel and provider | PLT-E02 |

| ID | The system must |
| --- | --- |
| PLT-F09.R1 | Record no behavioural event without current consent for a person under 18, or for a visitor without an account (who has no consent record, CF-19) |
| PLT-F09.R2 | Refuse events and properties that are not registered, and count refusals by name |
| PLT-F09.R3 | Store a changing pseudonym instead of the account ID, and break the link on erasure |
| PLT-F09.R4 | Suppress groups under 10, and totals or filter pairs that would reveal them |
| PLT-F09.R5 | Compute each metric from one versioned definition, and show it beside the figure |
| PLT-F09.R6 | Use no advertising identifier and no third-party tracker |
| PLT-F09.R7 | Refresh daily metrics by 06:00 Indian time and show the time of the last update |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F09.A1 | Given a person who refused analytics, when they use the product for an hour, then no event with a person or session key exists | PLT-F09.T1 | security |
| PLT-F09.A2 | Given a report with groups of 40 and 6, when it opens, then the group of 6 is suppressed and the total does not reveal it | PLT-F09.T2 | unit |
| PLT-F09.A3 | Given an event with an unregistered property "comment", when it arrives, then the property is dropped before storage | PLT-F09.T3 | API |
| PLT-F09.A4 | Given one metric in two reports, when both show the same period, then the figures are equal | PLT-F09.T4 | integration |
| PLT-F09.A5 | Given an erased account, when the key is deleted, then its past events can no longer be tied to a person | PLT-F09.T5 | security |
