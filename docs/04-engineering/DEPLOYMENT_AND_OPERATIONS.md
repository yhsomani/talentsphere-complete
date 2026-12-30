# Deployment and operations

This file owns how a change reaches people, how the platform is recovered and how it is run each day. Numeric targets are in the [non-functional requirements](../01-product/NFR.md); signals and alerts in [observability and reliability](OBSERVABILITY_AND_RELIABILITY.md); parts and products in the [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md); test gates in the [test strategy](TEST_STRATEGY.md); release content and business gates in the [roadmap](../05-project-management/IMPLEMENTATION_ROADMAP.md). Everything here is a plan. Values marked (config) are starting assumptions.

| ID | Assumption | Replaced by |
| --- | --- | --- |
| AS-A11 | From R1 the on-call rota has at least four engineers and one deputy lead for each week | Staffing at the R1 gate |
| AS-A12 | Until R4, support and moderation cover follow the legal time limits, while engineers are called outside working hours only for SEV-1 and SEV-2 | Contracts with enterprise customers |
| AS-A13 | One cloud provider with two Indian regions is chosen (DEC-21) | Provider decision before R0 |

## 1. Environments

The [test strategy](TEST_STRATEGY.md#6-environments-and-data) says which tests and data each environment has. This table says how each is run.

| Environment | Life | Shape | Who may change it | Outside access |
| --- | --- | --- | --- | --- |
| Local | Per engineer | All roles in containers, provider fakes | The engineer | None |
| Change preview | From opening a change until merge, at most 7 days | Web, API, small database | Pipeline | Company sign-in |
| Integration | Permanent | One copy of each role | Pipeline | Company sign-in |
| Staging | Permanent; load-test size on demand | Same definitions as production, smaller counts | Pipeline | Company sign-in |
| Production | Permanent | Two or more copies of each role in different zones | Pipeline with approval | Public |
| Sandbox account | One for staging, one for production | Run controller and hosts | Its own pipeline | None inward |
| Recovery | Created for a drill or a real recovery | As production | Pipeline and incident lead | None until accepted |

Each environment has its own cloud account, network, keys, database, provider accounts and domain name. No route and no shared credential connects production to another environment. Security logs and backups sit in two further accounts, where production administrators can read but not delete.

## 2. Access to production

- No permanent administrator access. A person asks for a role with a reason and a ticket, a second person approves, and the access ends after at most 4 hours (config). Every command is logged.
- Read access to the production database follows the same path, uses a read-only role and is limited by the staff access rules of TRS-F06.
- Two sealed emergency accounts with hardware keys exist. Use needs two people, lasts 30 minutes, raises an alert and is reviewed within 2 working days (CF-66, access control). They are tested every quarter.
- A manual change made during an incident is written into the infrastructure code within one working day. A daily comparison reports any difference between code and reality.

## 3. Infrastructure as code

| Rule | Detail |
| --- | --- |
| One source | Networks, databases, roles, queues, storage, keys, alerts, dashboards and edge rules are defined in the repository |
| Modules | One module per part, used by every environment with different sizes |
| State | Stored encrypted with locking, separate for each environment |
| Review | A change shows its plan. A plan that replaces or deletes a store needs two approvals and is refused by default through deletion protection |
| Policy checks | The pipeline refuses public storage, open network rules, missing encryption, missing owner and cost tags, and stores outside approved regions |
| Rebuild proof | Staging is rebuilt from nothing twice a year |

## 4. Pipeline

```mermaid
flowchart LR
  A["Change opened"] --> B["Checks<br/>types, style, module rules, secrets"]
  B --> C["Tests<br/>merge gate"]
  C --> D["Preview"]
  D --> E["Review by another person"]
  E --> F["Merge"]
  F --> G["Build once<br/>image, component list, signature"]
  G --> H["Integration environment<br/>core journeys"]
  H --> I["Staging<br/>schema step, journeys, performance smoke"]
  I --> J{"Approval"}
  J --> K["Production schema step"]
  K --> L["5% of traffic"]
  L --> M["25%"]
  M --> N["100%"]
  L -.->|"limits broken"| R["Automatic return"]
  M -.->|"limits broken"| R
  N -.->|"limits broken"| R
```

| Stage | Must be true to continue |
| --- | --- |
| Checks | Types, style, module boundaries, no secret in the change, licences allowed, no new high finding in dependencies, page weight within budget, texts present in each release language |
| Tests | The merge gate of the test strategy |
| Review | Approved by someone other than the author, and by the owner of any contract, permission, money, privacy or schema change |
| Build | Built once in an isolated runner. The image is signed, has a list of its components and a record of its source, and is never rebuilt for another environment |
| Integration | Core journeys pass |
| Staging | Schema step succeeds, all journeys of the current release pass, key pages and operations are within target at smoke load, and the old version still works on the new schema |
| Approval | R0 to R1: a person approves each production release. Later: automatic for low-risk changes inside working hours when the error budget is healthy |
| Production steps | Watch periods of 15 minutes at 5%, 30 minutes at 25%, 60 minutes at 100% (config) with the limits below |

**Automatic stop.** During a watch period the new version is compared with the old one. The release returns when any of these holds for 5 minutes (config): server errors above 1% and twice the old version; read or write latency p95 above target and 30% worse; any failed core synthetic check; ready checks failing; front-end error sessions up by half.

Target times: merge gate under 15 minutes, merge to staging under 45 minutes, return to the old version under 10 minutes.

## 5. Ways to release

| Way | Use |
| --- | --- |
| Gradual traffic | Every release of web, API, staff and stream roles. A person stays on one version during a visit |
| Rolling | Workers, relay and scheduler. Old and new handlers must both understand every event in the queue |
| Flag first | New behaviour is released switched off, then opened to staff, a test group, 5%, 25% and all |
| Shadow | A replaced calculation runs beside the old one without effect, and differences are reported. Used for fit explanation, ledger rules, permissions and search |
| Side by side | New search index, new database version, new region: filled, compared, switched |
| Separate cadence | Sandbox images and controller, media environment, and mobile apps (R4). The API supports the current and the two previous mobile versions, and at least 12 months |

A release contains few changes. More than one release a day is normal.

## 6. Feature flags

- A flag has a type, owner, purpose, default, end date and the features it touches (TRS-E10). Types: release (at most 90 days), operation (a permanent switch for degradation, renewed before each 180-day expiry of TRS-B21), permission by region or age, and plan limit, which belongs to PAY.
- The code default is the safe state. If configuration cannot be read, the last known value applies, then the default.
- Changing a flag in production is a change and is logged. Switching on or widening a flag needs a second person; switching off needs none (TRS-B21).
- A flag never replaces a permission check.
- A release flag past its end date fails the pipeline of the team that owns it.
- Operation switches exist from the first release of the part for: AI, recommendations, code runs, uploads, live rooms, new registrations, publishing of posts and jobs, outgoing messages by channel, checkout, payouts, and read-only mode.

## 7. Going back

| Situation | Action |
| --- | --- |
| Fault in new behaviour behind a flag | Switch it off (seconds) |
| Fault in a release | Return traffic to the previous image (under 10 minutes) |
| Fault after the schema was expanded | Return the image; the extra column does no harm |
| Fault after a contract step | No way back by image. Fix forward, which is why the contract step waits at least 7 days |
| Wrong data written by a fault | Stop the writer, then repair by script (RB-04) |
| Wrong configuration | Activate the previous version (RB-26) |
| Bad mobile release (R4) | Stop the rollout in the store, switch the feature off by flag, demand an update only for a security fault |

The three latest images are kept ready. A return is rehearsed in staging once a month and before each lettered release (R0 to R5).

## 8. Database change procedure

The steps expand, write both, backfill, check, switch and contract are defined in the [data architecture](../02-architecture/DATA_ARCHITECTURE.md#6-changing-the-schema). In operation:

1. The author adds the change file with its statement of locks, duration, way back and policy effect.
2. The pipeline runs it on an empty database, on the previous schema with synthetic data of production volume, and with the previous application version running.
3. A second engineer with database knowledge reviews it. Changes to row-level security, ledger, audit or personal data also need the security owner.
4. In production the schema step runs before the new image, with lock and statement limits. A failed step stops the release and leaves the old version serving.
5. Backfills run as `bulk` jobs with progress and pause, never inside the schema step.
6. A contract step is its own release with a second approval, at least 7 days after the switch, after a check that nothing reads the old form.
7. Before a contract step on a table with personal or financial data, a restore point is noted.

## 9. Secrets and configuration

| Matter | Rule |
| --- | --- |
| Storage | In the managed secret store of the environment. Never in the repository, an image, a log, a ticket or a chat |
| Delivery | Read by the running role with its own identity. Each role can read only its own secrets |
| Preference | Short-lived identities between parts instead of secrets, wherever the platform offers them |
| Rotation (config) | Provider keys every 90 days or as the provider allows; database credentials every 30 days, automatic; after any suspicion at once (RB-11) |
| Overlap | Two valid values during rotation, so that nobody notices |
| Detection | Scan of each change, the whole history weekly, and of logs |

Configuration has three layers. **Deployment settings** (sizes, addresses) are infrastructure code. **Product configuration** (limits, prices, periods, texts of policies) lives in TRS-F07 with type, allowed range, approval, start time and history. **Flags** are described above. The application checks its deployment settings when it starts and refuses to start with a missing or invalid one.

## 10. Backup and restore

What is copied, where and for how long is in the [data architecture](../02-architecture/DATA_ARCHITECTURE.md#16-backup). The targets are a data loss of at most 5 minutes, and recovery within 4 hours from R1 and 1 hour from R4 ([NFR](../01-product/NFR.md)).

| Check | Rhythm |
| --- | --- |
| Age of the newest log segment and success of the full copy | Continuous, alert ALT-08 |
| Automatic restore of the latest backup into an empty environment, with counts, ledger balance, audit chain and policy tests | Weekly |
| Drill by people from the written procedure, timed | Quarterly, and before each lettered release |
| Restore of single files and one organization's data | Twice a year |
| Restore in the second region | Yearly until R4, then twice a year |

**Drill procedure.**

1. The drill lead chooses a scenario and a point in time that the team does not know in advance.
2. The team creates the recovery environment from code.
3. The team restores the database to the point in time and connects a copy of the file store.
4. The erasure register is applied and the tests above run.
5. The team starts the application in read-only mode and runs the core journeys.
6. The recorder notes the time of each step, the data lost and every place where the procedure was wrong.
7. The recovery environment is removed and its removal is confirmed.
8. The procedure is corrected within 5 working days. A missed target becomes a severity 2 defect.

## 11. Disaster recovery

| Stage | From | Second region holds | Loss of a zone | Loss of the region |
| --- | --- | --- | --- | --- |
| A. Restore | R1 | Encrypted backups and logs, copy of images, keys, network definition ready to create | Automatic, a few minutes | Create the environment from code and restore (RB-12) |
| B. Warm | R4 | Running database replica, replicated files, smallest set of roles | Automatic | Promote the replica, enlarge roles, switch names |
| C. Active in both | Only if a contract demands it and DEC-28 or a new decision allows it | Full copy taking traffic | Automatic | Traffic moves away |

Stage A must prove the 4-hour target in a drill before R1 opens. If it cannot, the owner decides between a later opening and an earlier stage B.

**Order of recovery.** 1. Sign-in, permissions, audit. 2. Data read-only. 3. Tests in progress, applications, interviews and messages. 4. Payments and their messages. 5. Notifications. 6. Learning and files. 7. Search. 8. Everything else. A status page outside our own infrastructure informs people from the first 30 minutes on.

## 12. Incidents and on-call

### Severity

| Level | Meaning | Example | First answer (config) | Updates |
| --- | --- | --- | --- | --- |
| SEV-1 | People harmed, data exposed or lost, money wrong, or a core journey down for most | Cross-tenant exposure; sign-in down; ledger out of balance | 15 minutes, at any hour | Every 30 minutes |
| SEV-2 | A core journey down for a group, or serious risk without harm yet | Applications fail in one browser; payment confirmations late; a timed test at risk | 30 minutes, at any hour | Every hour |
| SEV-3 | A feature impaired with another way to do it | AI drafts unavailable; search 10 minutes behind | 4 working hours | Daily |
| SEV-4 | Small fault or a sign of a future one | Slow report; certificate with 20 days left | 2 working days | In the ticket |

When in doubt choose the higher level. Anyone in the company may declare an incident.

### Process

1. **Declare.** Open the incident channel and record. Name an incident lead. The lead decides and does not repair.
2. **Limit the harm.** Prefer a flag, a return to the last version or read-only mode to finding the cause.
3. **Name roles.** Lead, investigator, communicator, recorder. For personal data add `staff_privacy` and `staff_security`; for money add `staff_finance`; for a test, drive or contest add the contact of the organizer.
4. **Inform.** Status page for SEV-1 and SEV-2. Direct notice to organizations in a running test, drive or interview.
5. **Decide on legal notices.** For any possible security or data incident, the privacy lead starts the notice clock at the moment of awareness. Reported Indian limits are 6 hours to the national response team and 72 hours for the detailed report to the data protection board. Counsel confirms the limits and texts before R1.
6. **Recover,** confirm with the core synthetic checks and with one affected person or organization, then close.
7. **Learn.** A written review without blame within 5 working days for SEV-1 and SEV-2: time line, effect on people, causes, what helped, actions with owner and date. Actions are planned like other work, and overdue ones are shown to the owner every month.

### On-call

- One primary and one secondary engineer for each week, with a handover meeting. From R4, a separate rota for the sandbox and live rooms if their alerts exceed two a week.
- Every alert that wakes a person has a runbook, needs action now, and describes harm to people. An alert that needed no action twice in a month is changed or removed.
- After a night call the person starts later the next day. More than two night calls a week on average over a month stops feature work in the area that caused them.
- Trust and safety has its own duty rota because its legal time limits run at all hours.

An alert that nobody acknowledges within the first-answer time of its level goes to the second person, then to the engineering lead, then to the owner.

## 13. Runbooks

Each runbook lives here in short form. It names no person, only a role. The person on call may do every step unless a step names another role.

| ID | Runbook | Used for, or short steps |
| --- | --- | --- |
| RB-01 | Core service failing | Errors or unavailability of web or API |
| RB-02 | Return to the previous release | Fault after a release |
| RB-03 | Database primary failure | Failover |
| RB-04 | Damaged or wrongly changed data | Repair or restore to a point in time |
| RB-05 | Events delayed or in dead letters | Relay, consumers |
| RB-06 | Suspected personal data breach | Any store or processor |
| RB-07 | Suspected exposure between tenants | Isolation fault |
| RB-08 | Payment messages missing or books differ | PAY |
| RB-09 | Sandbox outage or suspected escape | ASM-F03 |
| RB-10 | Sign-in failing or under attack | IDN |
| RB-11 | Secret or key exposed | Any part |
| RB-12 | Loss of the region | Recovery in the second region |
| RB-13 | Search late or damaged | Pause the engine's updates, compare versions, rebuild beside, switch. If hidden records may be shown, switch search off first and treat as RB-06 |
| RB-14 | E-mail or SMS not arriving | Check provider state and bounce rate, switch to the second provider, resend codes only on the person's request, tell people about another sign-in method |
| RB-15 | Live rooms failing | Move new rooms to other servers or hosting, send the outside meeting link to rooms that start within the hour, offer a new time |
| RB-16 | Uploads or conversion waiting | Check scanner signatures and workers, enlarge the pool, never skip the scan, remove a file that crashes the converter three times |
| RB-17 | Job pool behind | Find the job type and tenant that fill it, pause `bulk`, enlarge the pool, limit the tenant, confirm that `critical` is unaffected |
| RB-18 | AI failing or over budget | Switch the use case to the second model, then off by its flag; check for abuse by one account; the budget owner approves more |
| RB-19 | Erasure or retention late | Find the domain without an answer, correct and repeat its step, inform `staff_privacy` before day 28, record the reason |
| RB-20 | Database under pressure | Stop the most expensive query or job, shed load in the stated order, move reads to the replica, enlarge the primary as the last step |
| RB-21 | Edge, name or certificate fault | Compare inside and outside checks, renew or replace the certificate, switch to the reduced direct path, purge wrongly cached pages |
| RB-22 | Test, contest or drive at risk | Confirm that answers are saved, pause the clock for everyone affected, inform the organizer, enlarge or move capacity, record the time given back |
| RB-23 | Audit chain does not match | Treat as SEV-1. Freeze staff access, keep the store as evidence, compare with the last anchor, find the gap; only `staff_security` closes it |
| RB-24 | Wave of harmful content or fake jobs | Switch on limits for new accounts, hold posts for review, start the trust duty rota, take down by pattern with a person's decision on sanctions |
| RB-25 | Storage or partition limit near | Create partitions, check why removal stopped, look for a hold, enlarge storage |
| RB-26 | Wrong configuration | Activate the previous version, list what the wrong value changed, repair by RB-04 |
| RB-27 | Front end failing for a group | Find browser, language, region and version, return the front end or switch the feature off, check that an old service worker does not keep the fault |
| RB-28 | Cache lost | Confirm that stricter limits are active and the database is within limits, restart empty, watch the rise of load |

### RB-01 Core service failing

1. Open the journey dashboard. Decide whether the fault is at the edge, web, API, database or a provider by comparing the outside check, the inside check and the trace of a failed request.
2. A release, flag or configuration change in the last 2 hours? Go back first (RB-02, RB-26).
3. One provider failing? Confirm that its circuit is open and the fallback is shown. Switch the feature off if waiting requests fill the API.
4. Database slow or unreachable? RB-20 or RB-03.
5. Overload without a fault? Enlarge the role, then shed load in the order of the [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md#23-reliability-patterns).
6. One tenant or address causing it? Limit it at the edge.
7. Confirm with the core synthetic checks for 15 minutes. Check that queues are falling and that timed tests got their time back.

### RB-02 Return to the previous release

1. Stop the rollout. No other release may start.
2. Check whether a contract step of the schema has run. If it has, do not go back; correct forward or switch the feature off.
3. Send all traffic to the previous image. Return workers, relay and scheduler as well.
4. Confirm that the previous version understands events written by the new one. If not, stop the affected consumer and leave its queue waiting.
5. Purge public pages rendered by the faulty version.
6. Watch errors and latency for 30 minutes.
7. Look for wrong data written meanwhile (RB-04). Block the faulty image from being released again.

### RB-03 Database primary failure

1. Confirm the failure from two places. Do not promote by hand while the managed failover is running.
2. If no new primary exists after 5 minutes, start the failover by the provider's procedure.
3. Make sure that the old primary cannot accept writes.
4. Check that the pooler reaches the new primary, that a test write commits, and that replicas follow.
5. Confirm that relay and scheduler hold exactly one lock each.
6. Compare the last committed audit entry with the audit anchor and the application's last known commits. Estimate lost transactions.
7. Ask the payment partner for all payments since 30 minutes before the failure, and compare.
8. Create a new standby. Leave read-only mode when it is in step.

### RB-04 Damaged or wrongly changed data

1. Stop the cause: switch the feature off, stop the job or put the module into read-only mode.
2. Note the first and last wrong change from audit entries and request IDs. List the affected people and organizations.
3. Choose the way: a repair script from data that is still right, or a copy restored to the minute before the fault.
4. For a restore, create it beside production. Never put an old copy over production unless nearly all data is damaged; that decision belongs to the incident lead and the owner.
5. Write a script with a dry run, a row limit and an audit reason. A second engineer reviews it, and the data owner of the domain approves the list. Finance approves changes to money, which are always reversing entries.
6. Run it on the restored copy, then in production in batches.
7. Publish correction events so that copies are repaired, and run the comparison jobs.
8. Tell affected people what was wrong and what was corrected. If data was seen by the wrong people, start RB-06.

### RB-05 Events delayed or in dead letters

1. Find out whether the relay, one consumer or one event type is behind.
2. Relay stopped: check its lock and oldest open transaction, end a transaction that blocks it, restart it. The standby must take over within a minute.
3. One consumer: read the error and the event ID. Do not delete events.
4. Contract fault: return the producer or the consumer to the last version (RB-02).
5. After the correction, replay with permission `platform.event.replay`, first one event, then 100, then the rest at a limited speed. Follow order per subject.
6. A dead letter older than 25 days is not replayed. Run the comparison job of the integration.
7. Check the late effects that matter most: withdrawn consent, restrictions, payment access, application status.

### RB-06 Suspected personal data breach

1. Declare SEV-1. Note the time of awareness; the notice clock starts now.
2. Call `staff_security` and `staff_privacy`. Limit the channel to people who are needed.
3. Stop the exposure: close access, end sessions, revoke keys, switch the feature or processor off.
4. Keep evidence: copy logs, images and access records to the held store. Do not rebuild machines before that.
5. Establish what data, whose, how many people, since when, seen by whom, and whether it was encrypted. Mark each answer as known, likely or unknown.
6. The privacy lead and counsel decide on notices to authorities, organizations and people, using the prepared texts. The first notice may be incomplete and says so.
7. Tell affected people plainly what happened, what it means and what they can do. Prepare support.
8. Correct the cause, search for the same fault elsewhere, watch for misuse.
9. Complete the record of the breach, also when no notice was required, with the reason.

### RB-07 Suspected exposure between tenants

1. Declare SEV-1 and switch the affected operation off at once.
2. Repeat the case with two test organizations. Determine which line failed: permission check, row-level security, cache key, search audience, file address or export.
3. Purge caches and signed addresses that may hold the wrong data.
4. Use request logs and audit entries to list each reading of a record by another tenant.
5. If one reading is confirmed, or cannot be ruled out, follow RB-06.
6. Correct both lines. Add the case to the generated access suite and run the whole suite.
7. Release the operation again only with approval of the security owner.

### RB-08 Payment messages missing or books differ

1. Decide which case it is: messages do not arrive, messages are refused, or the daily comparison differs.
2. Messages do not arrive: check the partner's status and our address and certificate; start the job that asks for open payments; do not grant access by hand.
3. Messages refused: check signature secret, rotation and clock. Never switch verification off.
4. Difference: list each case as missing here, missing there, other amount or other state. Pause payouts of the affected sellers. If the ledger itself does not balance, pause all payouts and declare SEV-1.
5. Finance decides each case. Corrections are reversing entries with the reason and the partner's reference.
6. Refund double payments first.
7. Run the comparison again until the difference is zero or each remaining case has an owner.

### RB-09 Sandbox outage or suspected escape

1. Any sign of an escape (network traffic, unknown process on a host, unexpected key use): switch code runs off, cut the account's connections, keep disks and memory of the host, call `staff_security`. Treat it as SEV-1.
2. Revoke the controller's certificate and the account's roles. Confirm in the core logs that nothing unusual used the dispatch interface.
3. Rebuild the account from code with new images. Run the escape suite. Only the security owner opens it again.
4. Outage without such a sign: check host capacity, warm pool and image store. Give capacity to exams, then interviews, then contests; pause practice.
5. For timed tests follow RB-22.
6. After recovery, run waiting jobs in priority order. Runs that were lost do not count against anyone.

### RB-10 Sign-in failing or under attack

1. Compare failures by method, provider, address range, country and client version.
2. One provider or channel down: put a notice on the sign-in page and offer the other methods; RB-14 for codes.
3. Many different accounts from related addresses: raise the edge rules, add a challenge, lower RL-AUTH. Do not lock accounts by number of failures alone, because that lets an attacker shut people out.
4. Accounts signed in by an attacker: end sessions, require a new password and second factor, undo changes to contact and payout details, hold payouts for 72 hours, inform the people.
5. Staff accounts affected: end all staff sessions and follow RB-06.
6. Own release at fault: RB-02.
7. Afterwards check that real people can sign in again and that support has a text for them.

### RB-11 Secret or key exposed

1. Assume it was used. Note where it was visible and since when.
2. Create the new value, put it beside the old one, move all users of it, then revoke the old one. When misuse is likely, revoke first and accept the interruption.
3. Read the usage log of the secret since the exposure. Any unknown use starts RB-06.
4. Special cases. Credential signing key: revoke it, publish the time from which it is not trusted, sign affected credentials again, inform holders and verifiers. Field key: encrypt the values again with a new key. Session secret: end all sessions. Provider key: ask the provider for its log.
5. Remove the secret from the place where it appeared. Removing it without revoking it does not count.
6. Close the gap that let it out, and add its pattern to the scanner.

### RB-12 Loss of the region

1. Confirm with the provider and from outside that the region will not return within the recovery target. The incident lead and the owner decide to move; the decision is recorded with the time.
2. Publish the status and stop all deployments.
3. Stage A: create the environment in the second region from code, and restore the database to the last log segment. Stage B: promote the replica.
4. Make sure that the lost region cannot take writes when it returns: remove its names and block its database credentials.
5. Apply the erasure register, check ledger balance and audit chain, estimate the lost minutes.
6. Start roles in the order of recovery in section 11, first read-only. Run the core synthetic checks.
7. Switch names and purge the edge. Change provider addresses for payment, e-mail and identity messages.
8. Compare payments with the partner, and ask organizers of running tests what must be repeated.
9. Return only as a planned change after at least one week of stable data in both regions.

## 14. Cost control

| Rule | Detail |
| --- | --- |
| Owner | Every resource carries domain, part, environment and owner. Cost without an owner is a defect |
| Budget line | The owner sets a monthly budget for each release. Warnings at 60%, 80% and 100%, and on a day that costs twice the average of the last 7 days |
| Unit cost | Followed each month: per active person, application, course hour watched, code run, live minute, AI request by use, message by channel |
| Limits by design | Spending limits for AI and SMS per person, organization and day; limits for uploads, code runs and room length |
| Ordinary savings | Staging sleeps at night, preview ends after 7 days, cold files move to cheaper storage, log fields are reviewed |
| Order of saving | Never save on backups, security logs, audit, a second zone or moderation cover |
| Review | Monthly by finance and engineering. A forecast above the budget line needs a decision, not only a note |

## 15. Vendor exit

Every provider has an entry with owner, contract end, notice period, data held, region, replacement, steps and estimated work. The entry is checked yearly. A contract must allow export in an open format and deletion with written confirmation.

| Provider type | What ties us | Exit |
| --- | --- | --- |
| Hosting | Access rules, managed services, key service | Containers, PostgreSQL, S3-type storage and infrastructure code are rebuilt elsewhere. Data moves by replication and file copy. Keys are not moved: values are encrypted again. Rehearsed on paper yearly |
| Edge | Rules, purge interface | Second configuration kept in code; names are held at a separate registrar |
| Payment | Saved mandates and tokens, seller accounts | New sales on the second partner; mandates are moved if the partner's agreement allows, otherwise people confirm again; the old contract stays until refunds and disputes have ended |
| E-mail, SMS, push | Sender reputation, registered templates | Second provider already runs a small part of the traffic |
| Identity check | Check results | Only result, date and reference are kept by us; new checks go to the new provider |
| Live rooms | Client library | The same open-source server runs by ourselves |
| Video conversion | Rendition settings | Originals are kept, so everything can be converted again |
| AI | Prompts tuned to a model | Own prompts and evaluation sets; second model already tested |
| Observability | Dashboards and alerts | OpenTelemetry; dashboards and alerts are code |

## 16. Change calendar

| Period | Rule |
| --- | --- |
| Working days, 10:00 to 16:00 India time | Normal releases |
| Fridays after 14:00, weekends, public holidays | Only corrections for SEV-1 and SEV-2 |
| 48 hours before and during a platform-wide exam, contest or placement drive | No change to ASM, CAM, IDN, the sandbox or the database, except to correct an incident |
| Last 2 and first 3 working days of a month | No change to ledger, tax or payout rules |
| Announced peaks from the load calendar | Capacity is raised and tested the day before |
| Provider maintenance | Entered as soon as it is announced, with its fallback |
| Error budget used up | Only reliability and safety work in that journey, as described in [observability and reliability](OBSERVABILITY_AND_RELIABILITY.md#4-error-budgets) |

The calendar is visible to support, trust and customer teams. An organization with a scheduled test or drive can see that its window is protected.

## 17. Launch readiness

A lettered release opens only when each line has a named person and a link to proof. "Mostly" counts as no. Business gates are in the [roadmap](../05-project-management/IMPLEMENTATION_ROADMAP.md#4-gates-between-releases) and are not repeated.

### Every release

- [ ] All release gates of the test strategy pass on the exact build
- [ ] Load test at three times the stated peak meets the NFR (AS-A02)
- [ ] Service objectives, dashboards, synthetic checks and alerts exist for each new journey, and each alert was fired once on purpose
- [ ] Runbooks for new parts were followed by someone who did not write them
- [ ] Return to the previous version and one restore were rehearsed within the last quarter
- [ ] Each new provider has a contract, a data processing entry, a tested fallback and an exit entry
- [ ] Each new entity has a retention class and passes export and erasure tests
- [ ] New permissions, limits and flags are in the registers with safe defaults
- [ ] Threats of new parts were reviewed and security findings are closed as the security specification demands
- [ ] Accessibility and language reviews are done
- [ ] Support, trust and finance staff were trained on new cases and have texts
- [ ] Budget line, unit cost estimate and spending limits are set
- [ ] Status page, incident contacts and escalation were tested

### Before any public launch

One list for trust and law. Each line needs an owner and proof; the binding rule is in the owning document.

- [ ] A qualified lawyer reviewed the points listed in [security §12](../02-architecture/SECURITY_SPECIFICATION.md#12-legal-documents-that-the-platform-needs); country, reviewer, date, versions and outcome are recorded
- [ ] Counsel documented whether TalentSphere (or a specific component) is an e-commerce entity and/or marketplace e-commerce entity for G.S.R. 789(E). Where applicable, the 1 January 2027 commencement duties are evidenced before the relevant activity opens, including annual dark-pattern self-audit/certificate, sponsored-listing disclosure, prior-price display, grievance handling and marketplace-specific consumer-data/bundling rules.
- [ ] Privacy notice and terms are published and linked from public page footers, sign-up, account settings, apps and e-mail footers; acceptance is recorded
- [ ] Marketing consent is separate and unticked; every marketing message has a working one-step unsubscribe
- [ ] Each data class has a retention period, with a rule for inactive accounts
- [ ] No non-essential tracker runs before consent; a visitor can refuse as easily as accept, and change the choice later
- [ ] A person can get a copy of their data and ask for erasure, and both were tried end to end
- [ ] The copyright complaint procedure is published and answered, and any required agent registration is done
- [ ] A review of sign-up, purchase, cancellation and consent found no dark pattern
- [ ] Refund, renewal and cancellation terms show before payment; cancelling is as easy as buying; there are no hidden fees
- [ ] No false countdown, scarcity, review, customer logo, metric or certification claim
- [ ] A reviewer independent of the journey delivery owner completed the [ethical-design review](../03-experience/UX_SPECIFICATION.md#101-review-record-for-commercial-and-consent-journeys) for every applicable pricing, trial/renewal, cancellation/refund, consent/withdrawal, sharing, upgrade and marketing surface; the dated record links findings, owners and closure evidence, with no unresolved high-impact finding
- [ ] AI output is labelled as GEN-B53 requires
- [ ] Parental consent works before any account under 18 opens
- [ ] Licences of code, images, icons, fonts and media are on record, and required notices are published
- [ ] SDKs and suppliers are reviewed, processing agreements signed and the supplier list published
- [ ] Legal name, registered address, support and grievance contacts are published and answered
- [ ] Published service commitments match measurement
- [ ] The core journeys work with a keyboard alone
- [ ] Contrast and alternative text pass the [accessibility specification](../03-experience/ACCESSIBILITY.md)

### R0 Foundation

- [ ] Production, staging, backup and log accounts exist and are separate
- [ ] Emergency access was used once in a test and raised its alert
- [ ] The isolation suite finds a planted leak
- [ ] Audit chain and daily anchor are checked by an independent script
- [ ] Erasure and export work for every R0 entity, also after a restore
- [ ] E-mail and SMS sender registration is approved, with a second provider for codes

### R1 Verified career loop

- [ ] Stage A of disaster recovery met the 4-hour target in a drill
- [ ] Outside security test is done and its conditions are met
- [ ] Duty rotas for engineering and for trust and safety cover every hour that law or section 12 demands
- [ ] Legal notice texts, incident clock and contacts are approved by counsel
- [ ] Job and profile pages pass checks by search engines' own tools, and removal reaches the edge within 60 seconds
- [ ] Interview rooms work on the supported browsers and on a restricted office network, with the outside link as fallback
- [ ] Hiding a profile is proven in search, cache and candidate lists

### R2 Learn and prove

- [ ] Sandbox escape suite and outside test passed
- [ ] Exam rehearsal with a simultaneous start at three times the expected number, including a sandbox failure
- [ ] Payment partner approved the live account; late, doubled, missing and false messages were tested against its test system
- [ ] A rehearsal month was closed by finance with zero unexplained differences
- [ ] Video plays at the lowest supported speed, and offline lessons expire as planned
- [ ] Each AI use passed its evaluation set, works when switched off and stops at its budget
- [ ] Outside check of content security on checkout pages

### R3 Network and campus

- [ ] Limits for people under 18 pass in every domain, in search, messaging, recommendations and analytics
- [ ] Social and messaging features can be switched off by age and region without a release
- [ ] Feed and messaging hold under a load test with very large communities
- [ ] Trust duty rota met its time limits for four weeks before opening
- [ ] A placement drive was rehearsed with bulk import, clash of slots and the one-offer rule
- [ ] Live classes were tested at the largest allowed size

### R4 Enterprise

- [ ] Stage B of disaster recovery met the 1-hour target twice
- [ ] Outside test of tenant isolation passed, including units and agencies
- [ ] Enterprise sign-in, user sync and removal were tested with two directory products; a removed employee loses access within the target
- [ ] Public API, limits and webhooks were tested by a partner from public documents alone
- [ ] Mobile apps passed store review, and forced update and remote switch-off were tested
- [ ] Support hours and objectives promised in contracts are measured in the same way as in the contracts

### R5 Open marketplace

- [ ] The partner's holding, release and return of milestone money was tested with real small amounts
- [ ] Daily comparison of held funds shows no unexplained difference for 30 days in the pilot
- [ ] Dispute cases have staff, time limits and a second reviewer
- [ ] For each country: law, tax, storage region, language, payment, moderation and support entries are complete and approved by the owner
- [ ] A regional cell, if needed, was recovered on its own in a drill

## 18. Evidence for the open release blockers

This section says what to run and what to record for GitHub issues #44 to #47. It proves nothing by itself: each line stays open until a named person has done it on the named system and linked the proof. Keep secrets, tokens, addresses of real people and message contents out of the record.

Every record names the date, the operator, the environment, the `main` commit and the result.

### #44 Email delivery

1. Create the Brevo sender and add SPF, DKIM and DMARC for the sending domain at the DNS host.
2. Set `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`, `EMAIL_FROM` and an HTTPS `APP_URL` in the staging secret store.
3. Run [the smoke check](../../deploy/oracle/smoke.sh), then the test send it prints.
4. With test mailboxes, receive a work-email verification, a referee request and a password reset. Open each link once, then again and after it expires: the second and third tries must be refused.
5. Make the provider reject a send and confirm that operators see the failure and the retries.
6. Stop the worker between the send and the job acknowledgement and record whether the message arrives twice.

Record also: received date for each of the three messages, and the SPF, DKIM and DMARC results from the message headers.

### #45 Privacy, legal and erasure

1. Counsel approves the Privacy Policy and Terms. Record the version and the public address.
2. The owner records the operator's legal name and the privacy and security inboxes; send one test message to each and record who received it.
3. The owner and counsel decide what happens to organization-owned records, records shared by several people and backup copies.
4. On staging, request erasure, cancel it, request it again, let it run, and interrupt one run. Check the status shown at each step.
5. Compare the export and the erasure with every table and file store that holds the test person's data.
6. Restore a backup taken before the erasure and confirm the person is erased again ([recovery](../../deploy/oracle/RECOVERY.md)).

Record also: the approved retention periods and backup expiry. Do not claim deletion from backups without the evidence of step 6 and the expiry rule.

### #46 Migration rehearsal on a populated copy

The owner names and authorizes the source backup first. Use an isolated copy only; never point these commands at production.

1. Restore the backup into the isolated database and record its date and PostgreSQL version.
2. `DATABASE_URL=<copy> node scripts/release-preflight.mjs --mode=pre-00043`. Settle each reported collision by an approved rule before going on.
3. Count the rows of every table.
4. `DATABASE_URL=<copy> node scripts/migrate.mjs`. It applies every pending migration, not only 00043; record the list and the checksum of `00043_core_persistence_alignment.sql`.
5. Run it a second time: it must apply nothing.
6. `DATABASE_URL=<copy> node scripts/release-preflight.mjs --mode=schema`, count the rows again and explain every difference.
7. Start the application on the copy and run the smoke journeys.
8. Restore the source backup again to show the way back, or record the reviewed fix-forward plan.

### #47 Oracle staging and recovery

Follow the [host preparation and deployment](../../deploy/oracle/README.md) and the [full recovery drill](../../deploy/oracle/RECOVERY.md).

1. `bash deploy/oracle/smoke.sh` passes on the host.
2. Stop the worker and confirm that a monitored alert arrives for the stale heartbeat.
3. Start a second API against the same database and record that it is refused.
4. Restore database and files on a spare host and time each step against the recovery targets.
5. Return to the previous version and record how long it took.

Record also: restore time and data lost, in the table in `RECOVERY.md`.
