# Observability and reliability

This file owns how the platform is watched: signals, log fields, proposed service indicators and objectives per journey, error budgets, alerts, dashboards and reliability tests. The base targets come from the [non-functional requirements](../01-product/NFR.md); if a number differs, that file is right. Reactions are in the [runbooks](DEPLOYMENT_AND_OPERATIONS.md#13-runbooks). Everything here is a plan. No figure has been measured, and no service objective or SLA is ratified. The objectives are candidate operating targets only; approve them under [OD-44](../05-project-management/RISKS_AND_OPEN_DECISIONS.md#4-open-decisions) before using them as release commitments or customer-facing promises.

| ID | Assumption | Test |
| --- | --- | --- |
| AS-A14 | The objectives in section 3 are reachable with the chosen design and useful to people | Four weeks of measurement in the R1 pilot, then every quarter |
| AS-A15 | Alert limits in section 5 separate real harm from noise | Review of each alert after its first month and in every on-call handover |

## 1. Principles

1. Measure what people experience first, then causes. A healthy server with failing applications is an outage.
2. One request can be followed from the browser to the last consumer with one trace ID.
3. Operational signals contain no personal content. They are not a second analytics system.
4. Every alert that wakes someone has harm, an action and a runbook.
5. Signals, dashboards, objectives and alerts are code and are reviewed with the feature that needs them.

## 2. Signals

| Signal | Used for | Kept (config) |
| --- | --- | --- |
| Metrics | Objectives, alerts, capacity | 13 months, with less detail after 30 days |
| Traces | Finding the slow or failing step | 14 days. All errors and slow requests, all payment and application traces, 5% of the rest |
| Logs of the application | Reason of a single failure | 30 days for quick search, 12 months in cheaper storage |
| Security logs | Investigation, legal duty | 12 months, with a copy in India in the separate log account |
| Audit entries (TRS-E08) | Proof of who did what. Part of the product, not of logging | `RT-AUD` (audit retention class, [Data architecture](../02-architecture/DATA_ARCHITECTURE.md)) |
| Error reports | Grouped faults of front end and back end with version | 90 days |
| Field measurements | Real speed in browsers by route group, device class, connection class and country | 13 months, only totals |
| Synthetic checks | Journeys at night and in places with little traffic | 13 months |

Field measurements of speed are needed to run the service and carry no person key. Behaviour analysis is separate and needs consent (PLT-F09).

Latency is shown at p50, p95 and p99 by route. Error reports are grouped by cause, carry the release and a pseudonymous account ID, have an owner for triage, and a new group after a release raises an alert. Browser errors are mapped to source with maps that are not public. An identifier sent by a client is checked for form and length before it is logged.

### Log fields

Logs are structured. A field that is not registered is dropped by the logging library before it leaves the process.

| Field | Content |
| --- | --- |
| `time`, `level`, `message_code` | UTC time, level, fixed code of the message. No free sentences built from input |
| `service`, `role`, `version`, `region`, `environment` | Where it happened |
| `request_id`, `trace_id`, `span_id` | Links |
| `operation` | API operation, job type, event type or route group, for example `JOB-P05` |
| `account_id`, `org_id` | IDs only. In exported or shared logs they are replaced by a keyed hash |
| `context_type` | personal, organization, staff, partner, system |
| `result`, `error_code`, `status`, `duration_ms`, `attempt` | Outcome |
| `subject_type`, `subject_id` | Record concerned, unless its existence is P3 (restricted personal data); then only the type |
| `provider`, `provider_ref` | Outside call |
| `address_class` | Country and network type. The full address is kept only in security logs |

**Never in any log, trace, metric label or error report:** passwords, codes, tokens, cookies, keys, request or response bodies, names, e-mail addresses, phone numbers, message or post text, résumé or document content, search words, answers, scores, pay, reports, reasons for adjustments, card or bank data, prompts and answers of AI.

Protection has four layers: a list of allowed fields in the library, types in code that refuse to be printed for P3 and P4 (restricted/sensitive) values, a pattern filter in the collector, and a daily scan of stored logs with a planted sample that must be found. A leak in logs is handled by runbook RB-11 or RB-06 ([Deployment and operations](DEPLOYMENT_AND_OPERATIONS.md)).

### Tracing

- The browser starts the trace. It passes through web, API, database, outbox, relay, handler, provider call and sandbox dispatch. An event carries `trace_id`, and the handler's trace is linked to it.
- Spans have the operation, domain, result, and number of database calls. Queries appear as names, never with values.
- A long process (hiring, erasure, dispute) has a business key by which all its traces can be found.

### Metrics

Each request role, job pool, consumer and provider adapter reports rate, errors, duration and saturation with the same names. Labels have a small fixed set of values: operation, result class, provider, pool, consumer. Account and organization IDs are never labels; a view of the largest tenants is computed from logs.

## 3. Service indicators and objectives

An indicator is the share of good events among valid events. Client mistakes (4xx) are not counted as bad, except 429 given to an ordinary user. Planned maintenance counts as unavailable. The window is 28 rolling days. All objectives are assumptions (AS-A14) until measured; measurement alone does not ratify an SLO or SLA. The owner and CTO must approve the relevant journey objective and measurement window under OD-44 before it becomes a release commitment.

### Base objectives

| Indicator | Good event | Objective |
| --- | --- | --- |
| Core availability | A core journey request without a server error, within 10 seconds | 99.5% in R1, 99.9% afterwards ([NFR](../01-product/NFR.md)) |
| Read speed | API read, measured at the service | p95 300 ms |
| Write speed | API write, measured at the service | p95 600 ms |
| Public page speed | Largest content shown, real visits | p75 2.5 s |
| Reaction to input | Interaction to next paint, real visits | p75 200 ms |

### Journeys

| Journey | From | Good event | Objective |
| --- | --- | --- | --- |
| Register and sign in | R0 | Valid attempt ends in a session without error; a code is accepted by the provider within 10 s | Core availability; 98% of codes delivered within 60 s |
| Edit and hide a profile | R1 | Saved change is shown; a narrower audience holds on the page at once and in search within 10 s | Core availability; freshness 60 s for 95%, hiding 10 s always |
| Search | R1 | Result without error | p95 500 ms; core availability |
| Apply to a job | R1 | Accepted application has a stored snapshot and a candidate record within 60 s | Core availability; 99.9% of records within 60 s and all after the hourly comparison |
| Follow an application | R1 | The status shown agrees with the pipeline within 60 s | 99.9% |
| Interview room | R1 | Permitted person joins within 10 s and stays connected or rejoins within 30 s | 99% of joins; 98% of rooms without a break over 30 s |
| Messages | R1 | Accepted message is stored and visible to the other online person within 5 s | 99% |
| Notifications | R0 | In-app notice within 5 s of the event | p95 5 s |
| Report harmful content | R1 | Report stored and in the queue within 10 s | 99.9% |
| Pay and get access | R2 | Access open within 60 s after the partner's captured payment | 99.5%; all within 30 minutes |
| Learn | R2 | Lesson opens; video starts within 4 s; progress is not lost | Core availability; 95% of starts; no lost confirmed progress |
| Run code | R2 | Run starts within 3 s and ends with a true result | p95 3 s; 99.5% without platform fault |
| Take a test | R2 | Every confirmed answer is kept, submission accepted | 99.95% of submissions; no confirmed answer lost |
| Verify a credential | R2 | Public check answers with the right state | 99.9% |
| Book and meet a mentor | R3 | Booking without double use of a slot, room as above | Core availability; no double booking |
| Placement drive | R3 | Actions of students and officers during a drive window | 99.9% within the window |
| Partner API | R4 | Valid request without a server error; webhook sent within 60 s | 99.9%; 99% of first deliveries |
| Release of milestone money | R5 | Accepted release reaches the partner within 5 minutes | 99.9% |

### Correctness

Some faults have no acceptable rate. Any single case is an incident, whatever the budget says: a record shown to another tenant, an unbalanced ledger, a doubled charge, a lost confirmed answer or application, a revoked credential shown as valid after the allowed delay, a hidden profile found by an excluded employer, contact to a minor against the rules, an erased person still present after completion.

## 4. Error budgets

The budget is what the objective leaves: at 99.9% about 40 minutes of full outage in 28 days, at 99.5% about 3 hours 20 minutes.

| Budget left | Rule for the journey's owners |
| --- | --- |
| More than 50% | Normal work and automatic releases |
| 10% to 50% | Risky changes need a second look from the on-call engineer; one reliability task is taken next |
| Less than 10% | Releases to that journey only with approval of the engineering lead |
| Used up | Only corrections, safety and reliability work until the last 7 days are within the objective |

The owner of the product and the engineering lead review budgets every month. A budget that is never touched means that the objective may be too low or that the team is too careful. A budget spent by a provider still counts, because the person felt it. The owner may lift a freeze in writing with a reason and an end date.

## 5. Alerts

Severity follows the [incident levels](DEPLOYMENT_AND_OPERATIONS.md#severity). SEV-1 and SEV-2 alerts call the on-call person; SEV-3 and SEV-4 make a ticket. "Fast burn" means that 2% of the 28-day budget is used in 1 hour, confirmed over 5 minutes. "Slow burn" means 10% in 3 days. All limits are assumptions (AS-A15).

| ID | Condition | Severity | Runbook |
| --- | --- | --- | --- |
| ALT-01 | Fast burn of core availability, or two outside checks in a row fail from two places | SEV-1 | RB-01 |
| ALT-02 | Slow burn of any journey objective | SEV-3 | RB-01 |
| ALT-03 | Read or write p95 above target for 15 minutes | SEV-3, SEV-2 when three times the target | RB-01 |
| ALT-04 | Rollout stopped or returned automatically | SEV-3 | RB-02 |
| ALT-05 | Database primary unreachable for 1 minute, or failover happened | SEV-1 | RB-03 |
| ALT-06 | Database CPU above 85% for 10 minutes, connections above 85%, or a lock wait over 60 seconds | SEV-2 | RB-20 |
| ALT-07 | Replica lag above 60 seconds for 5 minutes | SEV-3 | RB-20 |
| ALT-08 | Newest archived log older than 5 minutes for 10 minutes, or a full backup or weekly restore test failed | SEV-2 | RB-04 |
| ALT-09 | Oldest unrelayed event older than 60 seconds for 5 minutes | SEV-2 | RB-05 |
| ALT-10 | Event in dead letters: consent, restriction, permission, payment, application | SEV-2 | RB-05 |
| ALT-11 | Event in dead letters: any other type | SEV-3 | RB-05 |
| ALT-12 | Oldest job in `critical` older than 60 seconds; in `default` 10 minutes; in `bulk` 24 hours | SEV-2, SEV-3, SEV-4 | RB-17 |
| ALT-13 | Scheduler without a heartbeat for 3 minutes | SEV-2 | RB-17 |
| ALT-14 | Sign-in success rate 20% below the same hour of the previous weeks | SEV-2 | RB-10 |
| ALT-15 | Failed sign-ins at 10 times the usual level, or on many accounts from related addresses | SEV-2 | RB-10 |
| ALT-16 | Delivery of codes below 90% over 10 minutes with at least 20 codes | SEV-2 | RB-14 |
| ALT-17 | E-mail bounce rate above 5% or complaint rate above 0.1% in a day | SEV-3 | RB-14 |
| ALT-18 | Access check in the database refused a row that the application had allowed, or a canary tenant's record was read by another tenant | SEV-1 | RB-07 |
| ALT-19 | Audit chain or daily anchor does not match, or no anchor for 26 hours | SEV-1 | RB-23 |
| ALT-20 | Emergency account used, or staff read an unusual number of records | SEV-1 for the account, SEV-2 for reading | RB-06 |
| ALT-21 | Secret pattern found in a change, log or image | SEV-2 | RB-11 |
| ALT-22 | Payment success rate 20% below the usual level over 30 minutes with at least 20 attempts | SEV-2 | RB-08 |
| ALT-23 | Paid order without access after 30 minutes, or a refused payment message | SEV-2 | RB-08 |
| ALT-24 | Ledger group not balanced | SEV-1 | RB-08 |
| ALT-25 | Daily comparison with the partner has an unexplained difference | SEV-2 | RB-08 |
| ALT-26 | Exam runs wait over 10 seconds, or 2% of runs fail by platform fault over 10 minutes | SEV-2 | RB-09 |
| ALT-27 | Network traffic from a run, unknown process on a sandbox host, or unexpected use of its keys | SEV-1 | RB-09 |
| ALT-28 | Answers of a running test cannot be saved for 1 minute | SEV-1 | RB-22 |
| ALT-29 | Joining rooms fails for 5% over 10 minutes with at least 10 joins | SEV-2 | RB-15 |
| ALT-30 | Scan queue older than 10 minutes, scanner signatures older than 24 hours, or malware found in a file already in use | SEV-3; the last case SEV-2 | RB-16 |
| ALT-31 | Search freshness p95 above 5 minutes (the alert threshold; the target is in NFR-PERF-08), or hiding later than 10 seconds | SEV-3; hiding SEV-2 | RB-13 |
| ALT-32 | Comparison job finds more than 10 differences in one integration | SEV-3 | RB-05 |
| ALT-33 | AI errors above 10% for 15 minutes, or 80% of the monthly budget used | SEV-3 | RB-18 |
| ALT-34 | Domain has not answered an erasure 5 days after the erasure order (day 19, IDN-F08.R6), or a retention job left records past their period | SEV-3; from day 28 SEV-2 | RB-19 |
| ALT-35 | Certificate valid for less than 21 days; less than 7 days | SEV-4; SEV-2 | RB-21 |
| ALT-36 | Storage of a database above 75%, or fewer than two future partitions | SEV-3 | RB-25 |
| ALT-37 | Front-end sessions with errors at twice the usual share for 15 minutes | SEV-3 | RB-27 |
| ALT-38 | Shared cache unreachable for 2 minutes | SEV-2 | RB-28 |
| ALT-39 | Configuration changed outside its allowed range or without approval, or infrastructure differs from code | SEV-2 | RB-26 |
| ALT-40 | New posts, jobs or messages at 5 times the usual level from new accounts, or legal time limit of a report at 75% | SEV-2 | RB-24 |
| ALT-41 | Cost of a day at twice the average of the last 7 days | SEV-4 | RB-17 |
| ALT-42 | Region of the hosting provider reported or seen as lost | SEV-1 | RB-12 |

Rules: an alert has one owner. When a cause alert and a journey alert fire together, one call is made. Silence during planned work ends by itself after at most 2 hours. Usual levels are learned per hour of the week; until 4 weeks of data exist, a fixed limit set by the owner of the part applies.

## 6. Dashboards

| Dashboard | Reader | Shows |
| --- | --- | --- |
| Journeys | Everyone | State of each journey objective, budget left, open incidents, releases on the time line |
| Service role | On-call | Rate, errors, duration, saturation, version, slowest operations |
| Data | On-call, database lead | Load, connections, locks, slowest queries, replica lag, growth of the largest tables, partitions, backup age |
| Events and jobs | On-call, domain teams | Relay delay, lag per consumer, oldest job per pool, dead letters, differences found by comparisons |
| Providers | On-call, finance | Success, duration, circuit state, second provider share, cost |
| Tests and code runs | On-call, assessment team | Running attempts, saves, submissions, waiting runs by kind, warm pool, time given back |
| Live rooms | On-call | Joins, breaks, loss, regions, servers |
| Money | Finance, on-call | Payments by state, access delay, ledger balance, comparison state, payouts waiting |
| Trust and privacy | Trust, privacy staff | Reports against legal limits, appeals, erasure and export age, unusual staff reading |
| Security | Security staff | Attacks on sign-in, refused access, new high findings, key use |
| Real speed | Front end, product | Field measurements by route group, device and connection class |
| Capacity and cost | Engineering lead, finance | Section 8 figures, unit cost, budget line |

The staff dashboard of TRS-F09 takes its health figures from the same source, so that no second truth arises.

## 7. Synthetic checks

Checks use marked test accounts and never contact real people. They run from outside our network, from at least two Indian networks and one place abroad.

| Check | Every | From |
| --- | --- | --- |
| Home, one public job, one public profile, one course page, `robots` rules and sitemap | 1 minute | R1 (home from R0) |
| Sign in with password and with a second factor, open home, sign out | 5 minutes | R0 |
| Search for a known job and open it | 5 minutes | R1 |
| Apply to a test job; the candidate record and notice appear; withdraw | 15 minutes | R1 |
| Hide a test profile; it leaves search and the edge; show it again | 30 minutes | R1 |
| Send a message between two test accounts | 5 minutes | R1 |
| Join a test room, send sound for 20 seconds | 15 minutes | R1 |
| Upload a harmless file and the standard harmless malware sample; the second must be refused | 30 minutes | R0 |
| Run a small program in each supported language | 10 minutes | R2 |
| Start a test attempt, save, submit, get the result | 15 minutes | R2 |
| Verify one valid and one revoked credential | 5 minutes | R2 |
| Pay a small real amount in production with a company method and refund it | Daily | R2 |
| Read as the canary tenant what belongs to another tenant; must be refused | 5 minutes | R0 |
| Public API read and one signed webhook to our own receiver | 5 minutes | R4 |

## 8. Capacity

- The planning input is the stated peak of AS-A02 and the load calendar, not a wished-for number of users.
- A load model for each journey lists calls, writes, events and file traffic of one use. It is corrected with real traces each quarter.
- Load test before each lettered release and after a change of a store: the peak held for one hour, three times the peak for 15 minutes, a sudden start of a test for all participants within 60 seconds, and 24 hours at normal load to find leaks.
- Work is planned when the forecast for the next 90 days passes 60% of a limit. The limits that are watched: database CPU, connections, input and output, storage; largest table; queue rate; open connections; sandbox hosts; provider quotas; message sender limits; account limits of the cloud.
- Provider quotas are raised before a release, and the proof is part of launch readiness.

## 9. Health of dependencies

| Dependency | Watched | Unhealthy when | Automatic reaction |
| --- | --- | --- | --- |
| Payment partner | Creation success, message delay, time since the last message in busy hours | Circuit open or message delay above 5 minutes | Other method offered; asking job runs every minute |
| E-mail and SMS | Accepted, delivered, bounce, delay per operator | Delivery below limit | Codes move to the second provider |
| Identity providers | Success and duration of return | Circuit open | Button explains and shows other methods |
| Identity check | Success, waiting time | Waiting above 1 hour | Person can continue and is told later |
| AI provider | Errors, time to first word, refusals, cost, form of answers | Circuit open or budget reached | Second model, then the feature without AI |
| Live rooms | Join success, loss | Above ALT-29 limit | New rooms on other servers |
| Object storage and edge | Errors, purge time | Errors above 1% | Repeat with delay; serve older public pages |
| Calendars and repositories | Errors per connected account | Token refused | Connection is marked and the person is asked to reconnect |
| Malware and link check | Answer time, age of data | No answer | Files wait; links show a caution |

A public status page shows sign-in, jobs and applications, learning, tests and code runs, live rooms, payments, messages and the partner API. It is fed by the journey objectives, and a person writes the text.

## 10. Reliability tests

| Test | What is broken | Must hold | Rhythm |
| --- | --- | --- | --- |
| Loss of one copy | Any role is stopped under load | No lost confirmed work, short rise of errors only | Every release to staging |
| Database failover | Primary stopped during applications and payments | Retries have one effect; writing returns within the zone target | Quarterly |
| Relay and consumers | Stopped for 1 hour, then started | Everything catches up in order; urgent types first | Monthly |
| Doubled and disordered events | Injected | Same final state | Nightly |
| Cache loss | Emptied and cut off | Service continues within limits | Quarterly |
| Provider slow, wrong, down | Each adapter | Time limit, circuit, fallback and message to the person work | Monthly, and for each new adapter |
| Sandbox loss during a test | Account cut off | Answers kept, time given back, no false results | Before R2, then quarterly |
| Bad release | A planted fault | Automatic return within 10 minutes | Monthly in staging |
| Expired certificate and secret | Test environment | Alert before, clear failure after | Twice a year |
| Clock difference | One host is 2 minutes off | Limits and signatures behave; alert | Twice a year |
| Full restore, loss of region | See deployment and operations | Recovery targets | Quarterly; yearly |
| Rehearsed incident | People, not machines: a surprise case with roles and notices | Declared within 15 minutes, texts found, clock started | Twice a year, one with privacy and counsel |

Faults are injected in staging first. In production only after the same test passed there twice, inside working hours, with a stop switch, never during a protected window and never on tests, payments or live rooms with real people.

## 11. What each feature must bring

A feature is not done until it has: a journey indicator or a stated link to an existing one; metrics from the common library; traces through its events; error codes with a person-readable meaning; a dashboard panel; alerts with runbook only where a person must act; a synthetic check when it is part of a core journey; and a proof that planted personal data does not appear in its logs.
