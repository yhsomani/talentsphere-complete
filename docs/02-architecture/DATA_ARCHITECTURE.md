# Data architecture

This file owns how data is stored, separated, kept correct, protected, moved and removed. The logical model and its conventions are in the [data dictionary](DATA_DICTIONARY.md). Which domain owns which entity is in the [domain architecture](DOMAIN_ARCHITECTURE.md#4-entity-ownership-register). Process roles and products are in the [system architecture](SYSTEM_ARCHITECTURE.md). Everything here is target design (the current R1 `apps/api/src/storage/core-store.ts` hydrates an in-process `Map` read model at boot as a single-writer process). Values marked (config) are starting assumptions.

## 1. Stores

| Store | Holds | Is it the truth? | If it is lost |
| --- | --- | --- | --- |
| Core database (PostgreSQL) | Every entity, outbox, jobs, idempotency records, audit entries | Yes, for everything except file bytes and provider-held money | Failover, then point-in-time recovery |
| Read replica | Streaming copy for search, public pages and reports | No | Another replica or the primary under limits |
| Object storage, private | Files, renditions, exports, recordings | Yes, for file bytes; the record is `PLT-E07 FileObject` | Versions, second-region copy |
| Object storage, public | Renditions that an owner published | No, built from the private store | Built again |
| Write-once storage | Audit anchors, erasure register, backups | Yes, as evidence | Second-region copy |
| Shared cache | Counters, hints, short reads | No | Starts empty |
| Search documents | One searchable copy per record (PLT-E04) | No | Rebuilt from owners |
| Analytics store | Pseudonymous events and metric tables | No | Reloaded from raw events for 13 months |
| Payment partner | Money and card data | Yes, for money | The ledger and reconciliation show the last agreed state |

Two stores never take part in one transaction. A file is stored first and its record second; a record without a file is shown as failed, and a file without a record is removed by the weekly job.

## 2. Tenant isolation

Tenancy has two lines. The first is the application: every use case resolves one acting context, checks a permission and filters by it. The second is row-level security in the database, which returns nothing when the first line is forgotten.

### How a transaction is opened

1. The application takes a connection from the pool and starts a transaction.
2. It takes the database role of the module (`mod_jobs`, `mod_recruitment` and so on) for this transaction only.
3. It sets the scope for this transaction only: `app.scope`, `app.account_id`, `app.org_id`, `app.request_id`.
4. Queries run. On commit or rollback, role and scope are gone, so that a pooled connection carries nothing to the next request.

A missing setting gives no rows. It never gives all rows.

```sql
-- Pattern for an organization record
alter table recruitment.candidate_record enable row level security;
alter table recruitment.candidate_record force row level security;
create policy org_scope on recruitment.candidate_record
  using (org_id = nullif(current_setting('app.org_id', true), '')::uuid)
  with check (org_id = nullif(current_setting('app.org_id', true), '')::uuid);
```

### Policy patterns

| Pattern | Rows visible | Example |
| --- | --- | --- |
| Person | `account_id` equals the person | Consent, career goals, notes |
| Organization | `org_id` equals the active organization | Candidate records, scorecards |
| Parties | The person is a listed party, or the active organization is | Applications, bookings, contracts, conversations |
| Published | State is published and audience is public | Public course and job reads, through the `public` scope |
| Reference | Every module may read | Taxonomy, countries. These hold no tenant data |
| System | One named job type with a stated purpose; organization set per batch where the table has one | Retention, reconciliation |
| Staff | Requires `app.access_grant_id` of a valid `TRS-E07 AccessGrant`, checked by the policy | Support access |
| Staff queue work | The staff role holds the queue's permission, and a work item in the module's own schema (case, report, review or payout) names the row; checked by the policy and every read audited. Any other account data needs a grant | Moderation, finance and privacy work |

Rules:

- The role that runs the application owns no table and cannot switch row-level security off. Schema changes use another role that no running process holds.
- A policy tests only columns of its own row or a small indexed party table in the same schema. Unit boundaries inside an organization (ORG-F03) are checked in the application, because they change with configuration.
- Every table with personal or tenant data has row-level security and a test that reads it as another tenant. A table without a policy fails the pipeline.
- `org_id` is the first column of unique rules and indexes on organization records, so that isolation also gives speed.
- Uniqueness errors must not reveal another tenant's data. A clash across tenants answers with a neutral message.

### Crossing a boundary on purpose

| Case | How |
| --- | --- |
| A candidate applies to an employer | The snapshot is a party record: the candidate and the hiring organization can read it |
| An agency works for a client | `REC-E13 ClientEngagement` names both organizations; the policy accepts either while the engagement is active |
| An institution and an employer share a drive | `CAM-E08 DriveParticipation` is a party record with an agreed list of fields |
| Search across organizations | Search documents hold only publishable fields and an audience, never a relaxed policy on the source |
| Platform reports | Analytics store, with group-size rules |

## 3. Schemas

One PostgreSQL schema for each domain, with the name used in events.

| Domain | Schema | Domain | Schema |
| --- | --- | --- | --- |
| IDN | `identity` | REC | `recruitment` |
| PRO | `profile` | CAM | `campus` |
| SKL | `skills` | FRL | `freelance` |
| ASM | `assessment` | VEN | `ventures` |
| CRD | `credentials` | PRJ | `projects` |
| LRN | `learning` | CAR | `career` |
| SOC | `social` | MNT | `mentorship` |
| MSG | `messaging` | ORG | `organizations` |
| COM | `community` | PAY | `payments` |
| EVT | `events` | TRS | `trust` |
| JOB | `jobs` | PLT | `platform` |

- A module role has rights in its own schema only. It cannot read another schema, so a forbidden join fails at once.
- Two things every module must write in its own transaction belong to other domains: outbox events (PLT) and audit entries (TRS). Each is written through a database function owned by that domain. The caller can add a row and can neither read nor change one.
- No foreign key crosses a schema. A `ref` is checked through the owner's interface when it is set, and the daily comparison job looks for references whose target is gone.
- Table and column names are the snake_case form of the entity and attribute names. The two entities called Recommendation are `profile.profile_recommendation` and `platform.system_recommendation`.

## 4. Transactions and consistency

**Rule.** One use case changes the data of one domain in one transaction, with its audit entry, outbox events and idempotency result. Everything in another domain follows by event. Default isolation is read committed, with an explicit row lock or a version check where two people can act on one row. Ranking, balance and capacity decisions use a lock on the parent row or a constraint, not a count read earlier.

### Where strong consistency is needed

| Flow | Must never happen | Guard |
| --- | --- | --- |
| Registration | Two accounts for one verified e-mail or phone | Unique rule on the normalized value |
| Grant and revoke | A removed right still used for a risky action | Risky actions read grants from the primary |
| Application | Two active applications by one person to one post | Partial unique rule on person and post while active |
| Stage move and decision | Two recruiters overwrite each other | Version check; one final decision per candidate record |
| Offer acceptance | Accepting an expired or withdrawn offer | Lock on the offer row, state and time tested inside the transaction |
| Interview, booking or room slot | Two bookings for one person's time | Exclusion rule on person and time range |
| Seats, tickets and coupons | Selling more than exist | One conditional update on the counter row, with reservations that expire |
| Test submission | Two final submissions, or an answer after the end | State change under lock; the server's clock decides |
| Ledger posting | Unbalanced or doubled entries | One transaction per posting group, balance check at commit, unique source reference |
| Payment message | Handling one message twice | Unique provider message ID |
| Milestone release | Releasing twice, or after a dispute | Lock on the held fund; allowed transitions only |
| Placement one-offer rule | Two accepted offers against the policy | Lock on the student's drive record |
| Organization owner | An organization without an owner | Lock on the organization row when an owner is removed |
| Configuration | Half of a set of values applied | A version is activated as one unit |

### Where a short delay is accepted

The classes TM-1 to TM-4 are defined in the [integration specification](INTEGRATION_SPECIFICATION.md#13-timing-classes).

| Copy | Delay | What the person sees meanwhile |
| --- | --- | --- |
| Pipeline record after an application | TM-2 | The candidate sees "Received" from the application itself |
| Skill view after new evidence | TM-2 | "Your result is being added" |
| Search after a change | Freshness target in the [NFR](../01-product/NFR.md); hiding goes first | The page itself is already right |
| Access after payment | TM-2 | "We are confirming your payment" |
| Counters and analytics | Minutes to a day | The time of the last update is shown |

**Read your own change.** After a write, the same person's reads go to the primary for 10 seconds (config), so that a lagging replica does not hide what they just did.

**Processes over several domains** (paid enrolment, hiring, erasure, disputes) are kept as state in the domain that started them. Each step can be repeated, and each has a defined way back, such as a refund. There is no distributed transaction.

## 5. Ownership and read copies

Each domain is the only writer of its schema. This matrix lists what other domains keep as a copy, and why asking each time is not enough. A new copy is added here before it is built.

| Owner | Copy held by | Fields copied | Kind | Updated by |
| --- | --- | --- | --- | --- |
| IDN | Every domain that shows a person or lets them act | Account state; age band where a rule needs it | Live copy | IDN-V01, IDN-V02 |
| IDN | PLT | Contact address used for delivery, language, time zone | Read by call at sending time, not stored except in the delivery attempt | — |
| PRO | PLT | Searchable fields with audience | Search document | PRO-V01, PRO-V02, PRO-V04 |
| PRO | REC | Open-to-work state and preferences for candidate search | Live copy | PRO-V02, PRO-V04 |
| PRO, SKL, CRD | JOB | What the candidate chose to send | Snapshot JOB-E06, never updated | At submission |
| SKL | CAR, PRO, REC | Skill, level, freshness, state of shown evidence | Live copy | SKL-V01, SKL-V02, SKL-V03 |
| SKL | Users of the taxonomy | Release number and local mapping | Live copy | SKL-V04 |
| ASM | REC, LRN, EVT | Attempt state and reference. Scores are read by call | Live copy | ASM-V01, ASM-V02, ASM-V03 |
| CRD | PRO | Verified mark and date | Live copy | CRD-V01, CRD-V02, CRD-V03 |
| LRN | ORG, CAR | Enrolment and completion state for assigned training or a plan item | Live copy | LRN-V02, LRN-V03 |
| SOC | MSG, PLT, MNT, REC | Blocks and connection state | Live copy, high priority | SOC-V01, SOC-V03 |
| JOB | REC, CAM | Post title, state, version | Live copy | JOB-V01, JOB-V02 |
| REC | JOB, CAM | Candidate's plain status | Live copy | REC-V01, REC-V03, REC-V04, REC-V05 |
| ORG | JOB, CRD, REC | Verified and restricted state | Live copy | ORG-V01, ORG-V02 |
| ORG | IDN | Membership that yields role grants | Live copy | ORG-V03 |
| ORG | CAM | Eligibility facts used for a drive decision | Snapshot per drive | At the eligibility check |
| PAY | Gated domains | Entitlement and limit | Live copy | PAY-V03 |
| PAY | — | Order lines freeze product name, price, tax and commission | Snapshot | At order |
| CRD | — | Credential freezes holder name, criteria and issuer name | Snapshot | At issue |
| TRS | Every content domain | Restriction on the domain's own record | Live copy, high priority | TRS-V01, TRS-V02 |

Every live copy stores the source ID, source version and time. An older version is ignored. The comparison job of the integration (class RC-2) finds and repairs differences. A snapshot is never repaired; it shows the time it was taken.

## 6. Changing the schema

Two versions of the application run side by side during every release. Each change therefore goes through separate releases.

| Step | What happens | May be stopped here |
| --- | --- | --- |
| 1. Expand | Add the new column, table or index. Nothing requires it yet | Yes |
| 2. Write both | The new version writes old and new form | Yes |
| 3. Backfill | A job fills old rows in batches of at most 1,000 with a pause between batches; progress is stored | Yes |
| 4. Check | A query proves that both forms agree. A constraint is added as not validated, then validated | Yes |
| 5. Switch | Reads use the new form, behind a flag | Yes, by the flag |
| 6. Contract | At least one release and 7 days later, the old form is removed | No. It needs a second approval |

Rules for each change file:

- Files are numbered, forward only, and never edited after they ran outside a developer's machine. A mistake gets a new file.
- Lock wait limit 3 seconds and statement limit 60 seconds. A change that cannot get its lock fails and is tried again later.
- Indexes are built concurrently. A new required column gets a constant default or goes through steps 1 to 4. A type change is a new column.
- Each file states: purpose, tables, lock taken, expected duration on production volume, way back, effect on row-level security, and privacy class of new columns.
- A new table comes with its policy, rights, retention class, deletion code, and tests in the same change.
- Changes run as a separate pipeline step before the new version starts. The application never changes the schema when it starts.
- Events and API schemas follow the same order: add, use, remove.

## 7. Partitioning

IDs are time-ordered (UUID version 7). Large append-only tables are partitioned by range on `id`, so that the primary key stays one column and old months can be dropped as a whole.

| Table | Partition | Removal |
| --- | --- | --- |
| Outbox (PLT-E22) | Day, from R0 | Dropped 7 days after all rows are relayed |
| Processed event IDs | Day, from R0 | Dropped after 30 days |
| Audit (TRS-E08) | Month, from R0 | Separate tables for 24-month and 8-year classes, dropped after the period |
| Notifications and delivery attempts | Month, from R1 | 12 months and 90 days (config) |
| Profile views, security events | Month, from R1 | By class RT-LOG |
| Messages (MSG-E03) | None at first | Month when the table passes the limit below |
| Execution jobs, integrity signals, lesson progress | None at first | As above |

A table that is not in the list is partitioned when it passes 100 million rows or 100 GB, or when its routine cleaning no longer finishes overnight. These limits are planning values (config). Partitions are created three months ahead, and an alert fires when fewer than two future ones exist. A partitioned table cannot have a unique rule without the partition key, so natural keys that must be unique live in a small separate table.

## 8. Rules for using the database

- One pooler in transaction mode; a fixed number of connections per process role. The sum of all pools stays below 80% of the database limit.
- Statement limits: 5 seconds in requests, 60 seconds in jobs, 5 minutes for reports on the replica.
- No request holds a transaction open while it calls a provider or another module's command.
- Lists use cursor paging on indexed keys. Each new query on a table expected to be large is reviewed with its plan on synthetic data of production volume.
- `json` columns are for structures that nobody filters by. A field that is searched, joined or ruled becomes a column.
- Money is an integer in minor units with a currency. Floating point is never used for money or scores.
- The ledger and audit tables grant insert and select only. Nobody has update or delete rights, including the owner role of the application.

- Each role states its pool size and how long it waits for a connection. When the wait ends the request fails with a retryable error; there is no endless queue. Waits, use and refusals are metrics.
- Statements slower than 500 ms (config) are logged with a normalized statement and a plan without parameter values, and reviewed. Table bloat and unused or missing indexes are reviewed each month, and large indexes are rebuilt without blocking writes.
- A page is filled by a fixed number of queries (NFR-PERF-21); related records are loaded in sets.

## 9. Search index

The index is the set of `PLT-E04 SearchDocument` rows; section 13 of the [system architecture](SYSTEM_ARCHITECTURE.md#13-search) explains queries.

| Matter | Rule |
| --- | --- |
| Content | Source type and ID, source version, title and text by language, skills, filters, audience, blocked organizations, region, published and expiry time. No contact details, scores, application data, or data of people under 18 |
| Update | Event, then a call to the search function registered by the owner. An older source version is ignored |
| Hide first | A narrower audience or a restriction sets `hidden` before anything else is recomputed |
| Expiry | The query tests the expiry time, so an expired job disappears without waiting for a job |
| Rebuild | A new index version is filled beside the old one, compared by count and sample, then switched. Changes during the rebuild go to both |
| Comparison | Daily by version for people and jobs, weekly for all types |

## 10. Analytics store

| Layer | Holds | Kept |
| --- | --- | --- |
| Raw events | Checked events with pseudonymous person key, organization, context, time | 13 months (config) |
| Facts and dimensions | Cleaned daily tables, one row per fact | 25 months (config) |
| Metrics | Results of `PLT-E12 MetricDefinition`, already grouped | While the metric is in use |
| Platform audit of queries | Who asked what | RT-AUD |

- Behavioural events need consent for the purpose `analytics`. Operational facts, such as "an application was submitted", are counted without a person key when consent is missing.
- The pseudonym comes from a secret key per person that is stored in `platform` in the core database. Deleting the key on erasure breaks the link in every table.
- P3 and P4 attributes and free text are refused by the collector. The one exception is a named fairness measure from REC-F12, which receives grouped counts, never rows.
- People under 18 produce no behavioural events. Counts for their school's reports come from the core database.
- Results with fewer than 10 people are suppressed. A second suppression hides the next smallest group where a total would reveal the first. Repeated queries that differ by one person are limited.
- Loads are repeatable by day. A late event corrects its day for up to 3 days, and the metric shows "preliminary" until then.

## 11. Encryption and keys

| Data | Protection |
| --- | --- |
| In transit | TLS 1.2 or later outside, TLS between parts inside, certificates renewed automatically |
| At rest | Storage encryption for database, files, backups and logs with keys in the managed key service |
| P4 fields | Encrypted in the application before storage. The key service protects one key per purpose; each value or file has its own data key |
| Passwords | Slow memory-hard hash with a parameter version, and a pepper in the key service |
| Tokens and codes | Only a hash is stored |
| Lookup of an encrypted value | A keyed hash in a second column, only where exact lookup is needed, for example one tax number per seller |
| Credential signing | Signing keys stay in the key service. Old public keys stay published while credentials signed with them are supported |

| Key | Purpose | Rotation (config) |
| --- | --- | --- |
| Storage keys | Database, files, backups, separate for each environment | Yearly, automatic |
| Field keys | One each for payout and tax details, health adjustments, factor secrets, connected-account tokens | Yearly. New writes use the new key and a job encrypts old values again |
| Credential signing key | Signatures of platform-issued credentials | Every 2 years, or at once on suspicion |
| Webhook secrets | One per subscription, two active during change | By the partner or yearly |
| Session and link secrets | Signing of short links | Every 90 days with overlap |

Only the module that owns the data can use its field key. Use of a key is logged. Removing a key needs two people and a waiting period of 30 days. Losing a field key means losing that data, so key material is covered by the recovery drill.

## 12. Data quality

| Rule | How |
| --- | --- |
| Refuse bad data | Types, checks, foreign keys and unique rules in the database, beside validation in the application |
| Know the source | Imported and external records keep source, batch and time |
| Avoid doubles | Natural keys for each import; organizations are matched by verified domain and registration number, then by a person's choice. Organization records are never merged, automatically or by a person (CF-79) |
| Merge safely | A merge keeps the losing ID as an alias and can be undone for 30 days |
| Skills in one language | Free text is mapped to the taxonomy with the original kept. Terms that do not match go to the taxonomy queue |
| Watch it | A daily check per domain counts broken references, impossible states, stale copies and missing required facts. The domain team owns the result |
| Correct it | Data repair runs as a reviewed script with a dry run, a row limit, an audit entry and a second person. Nobody edits a row by hand |
| Metrics agree | Each metric has one definition, an owner and a test with known input |

## 13. Life cycle and retention

Classes (RT-) and deletion codes (DEL-) are defined in the data dictionary. Each entity entry names its class. The retention engine reads the periods from configuration.

| Job | Rhythm | Work |
| --- | --- | --- |
| Expire | Hourly | Close bookings, invitations, links, drafts and sessions whose time has passed |
| Remove temporary data | Daily | RT-EPH records and their files |
| Remove closed records | Daily | Each class by its period: remove or anonymize in batches |
| Drop partitions | Daily | Only when every row is past its period and no hold applies |
| Inactive accounts | Weekly | Notices before an unused account is closed. The period is an open legal decision; until it is made no account is closed for inactivity |
| Files without a record | Weekly | Remove after 30 days |
| Proof | Weekly | Count records past their period. The expected number is 0; anything else alerts |

- Every removal job first asks `TRS-E12 LegalHold`. A held record is skipped and listed.
- Audit partitions with a hold are copied to a held store before the partition is dropped.
- System and security logs are kept 12 months. This lies inside RT-LOG and meets the longest reported Indian minimum, which counsel must confirm.
- Anonymizing removes the account ID, free text, files, exact dates and rare combinations. If a row can still point to a person, it is removed instead.

## 14. Erasure

IDN runs the process and every domain does its own part. `IDN-E11 DataRequest` holds the state and one line per domain.

```mermaid
stateDiagram-v2
  [*] --> Requested
  Requested --> Blocked: open duty found
  Blocked --> Requested: duty settled
  Requested --> CoolingOff: confirmed with second factor
  CoolingOff --> Cancelled: person returns
  CoolingOff --> Erasing: period ends
  Erasing --> Completed: every domain has answered
  Erasing --> Attention: a domain is late or failed
  Attention --> Erasing: corrected
  Completed --> [*]
  Cancelled --> [*]
```

| Day (config) | Step |
| --- | --- |
| 0 | The person sees what blocks deletion: running contracts, unpaid payouts, being the only owner of an organization, tests in progress. Each has a link to settle it. A legal hold is not shown when law forbids it |
| 0 | On confirmation, sessions end, IDN-V03 is published, public data is hidden and optional processing stops |
| 0 to 14 | Cooling-off. The person can sign in only to cancel or to take their export |
| 14 | With no open blocker (IDN-B33), the account ID is written to the erasure register in write-once storage. IDN removes contact and sign-in data and publishes IDN-V04 |
| 14 to 21 | Each domain erases, anonymizes or keeps by DEL- code, including files, search documents and copies, and reports counts by entity and the reason for anything kept |
| 19 | Privacy staff are alerted if a domain has not confirmed, 5 days after the erasure order (IDN-F08.R6) |
| At most 30 | The request is completed. A notice goes to an address held only for this purpose, which is then removed |
| Up to 35 after erasure | The last backup that holds the data expires |

- **Other people's records.** Messages stay for the other participant with the author shown as "Former member". An employer keeps the application only for RT-HIRE, with contact details removed when no legal duty needs them.
- **Outside processors** (payment, e-mail, identity check, AI, media, live rooms) get a deletion request through the adapter that owns them. Their answer is part of the domain's report.
- **Verification.** After completion, a job searches every schema and bucket for the account ID and compares the result with the reported exceptions.
- **After a restore,** the erasure register is applied again before the restored database accepts traffic. The register holds only account IDs and times, and an entry is removed 60 days after the erasure, when no backup can contain the account.
- **Partial erasure** (one section, one file, one consent) uses the same functions without closing the account.

## 15. Export and portability

An export is built as a job from one export function per domain. It contains a readable page and structured JSON files, with the person's uploaded files. It includes data that the person gave and data about them, such as evidence, applications, decisions that they may see, and consent history. It leaves out other people's private data, security signals and assessment items. The archive is encrypted at rest, available for 7 days, and needs step-up to download. The time limit for delivery belongs to IDN-F08.

## 16. Backup

| What | Method (config) | Kept |
| --- | --- | --- |
| Core database | Continuous log archive and a daily full copy, in the primary region | 35 days |
| Core database, second region | Encrypted copy of full backup and logs, from R1 | 35 days |
| Files | Versions in storage; replication to the second region from R4, daily copy before that | 35 days for removed versions |
| Analytics store | Weekly copy of definitions and tables; raw events are the source | 35 days |
| Configuration, infrastructure code, taxonomies | Repository and export | As the repository |
| Audit anchors, erasure register | Write-once storage in both regions | By class |

Backup credentials are separate from production credentials, and production roles cannot remove a backup. Targets, restore steps and drills are in [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#10-backup-and-restore). No long-term archive of personal data is made from backups.

## 17. Seed and test data

- **Seed data** is reference data that the product needs: countries, currencies, languages, permissions, system roles, notification types, a first taxonomy release, configuration defaults. It is versioned, applied by the pipeline and safe to apply twice. Seed data never creates a person or an organization in production.
- **Synthetic data** for all other environments is generated from rules with a fixed seed, including several scripts, long names, missing parts, large tenants and people with many roles. It uses reserved domains and numbers that cannot reach a real person.
- **Production data never leaves production**, also not masked. A defect that needs real data is studied in production through a logged access grant.
- Test accounts in production carry a mark, are left out of metrics, search and money reports, and are listed by owner.

## 18. Residency and further regions

- Until R5 all primary data, copies and backups stay in two Indian regions. Security logs always have a copy in India.
- Processors that handle personal data elsewhere are listed with data, place and reason in the processing register that `staff_privacy` keeps. An adapter refuses a data class that its entry does not allow.
- `region` is stored on Account and Organization from R0, and file addresses and IDs contain no assumption about one location.
- From R5, a country that requires local storage gets its own copy of the platform (a "cell"), as decided in DEC-28. A small global directory then holds only a hash of the sign-in address and the cell. An application, connection or credential across cells is an explicit transfer of a snapshot with notice to the person.

| Question | Assumption used | Who decides |
| --- | --- | --- |
| Which data of people outside India may be stored in India? | All, until R5 | Counsel, before the first other country |
| How long must hiring decision records be kept in each country? | RT-HIRE, 24 months | Counsel, per country pack |
| After how long is an unused account closed? | No automatic closing | Owner and counsel, before R2 |

## 19. Data, interoperability and privacy blueprint (proposed)

Merged from `DATA_INTEROPERABILITY_AND_PRIVACY_BLUEPRINT.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-DATA-BLUEPRINT-001  
**Status:** PROPOSED — conceptual and policy-level design  
**Owner:** Data Architecture + Privacy  
**Related:** [Logical Product Architecture](DOMAIN_ARCHITECTURE.md#9-logical-product-architecture-proposed), [Data dictionary](DATA_DICTIONARY.md)

### 19.1 Data design principles

1. A personal record belongs to the person; organizations receive scoped access for a stated purpose.
2. Data is collected only when a defined product outcome or legal duty requires it.
3. Source facts, user declarations, model inferences, derived scores and human decisions are stored and displayed as different classes.
4. Every material claim carries provenance and lifecycle state.
5. A data consumer receives the minimum fields required for the stated task.
6. Cross-domain copies are either references or labelled immutable snapshots with source and timestamp.
7. Consent, lawful basis, purpose, retention and restrictions are explicit metadata, not free-text notes.
8. Data export, correction, deletion, restriction and portability are designed end to end.
9. Aggregated analytics must not make a person identifiable through small cohorts or join attacks.
10. Retention and deletion policies account for legal holds, financial records, credential verification, abuse evidence and backup lifecycle.

### 19.2 Canonical conceptual data groups

| Group ID | Key concepts | Proposed owning domain | Main relationships |
|---|---|---|---|
| DATA-001 Person and account | Person, account, credentialed identity, session, recovery method | Identity | Person has account(s) under policy; account has sessions and grants |
| DATA-002 Organization | Organization, legal identity, unit, membership, mandate, verification | Organization | Organization has members, units, plans and programmes |
| DATA-003 Consent and purpose | Notice version, consent receipt, purpose, lawful basis, data-use restriction | Profile / Privacy | Subject, data category, purpose, recipient and expiry |
| DATA-004 Profile and visibility | Profile, section, audience, sharing grant, visibility rule | Profile | Person controls sections and share grants |
| DATA-005 Skill ontology | Skill, alias, role, proficiency definition, mapping, taxonomy version | Skills | Skills connect to roles, evidence and programmes |
| DATA-006 Evidence ledger | Evidence item, source event, artifact reference, method, reviewer, status, recency | Skills | Evidence supports/refutes a skill claim; source and subject are distinct |
| DATA-007 Credential | Issuer, credential, achievement, status, verification request, revocation | Credential | Issuer makes claim; holder controls presentation; verifier checks status |
| DATA-008 Learning | Offering, provider, course, module, lesson, enrollment, progress, assignment | Learning | Enrollment links learner to immutable offering version |
| DATA-009 Assessment | Assessment, question, rubric, attempt, response, submission, evaluation, appeal | Assessment | Evaluation may create evidence but cannot directly edit evidence status |
| DATA-010 Project/work sample | Project, task, artifact, contribution, reviewer, acceptance | Projects | Contributor attribution is explicit and contestable |
| DATA-011 Career | Goal, target role, plan, gap, recommendation, development action | Career | Recommendation cites evidence, role version and uncertainty |
| DATA-012 Opportunity | Employer, requisition, listing, job revision, terms, quality signal | Opportunity | Listing points to a verified organization and published revision |
| DATA-013 Recruitment | Application, candidate snapshot, interview, scorecard, offer, outcome | Recruitment | Candidate snapshot has source and consent context |
| DATA-014 Institution | Institution, programme, cohort, roster mapping, placement and outcomes | Institution | Institutional data is separate from personal account data |
| DATA-015 Workforce | Workforce plan, capability gap, learning programme, internal opportunity | Workforce | Employee personal evidence is linked by controlled reference |
| DATA-016 Commerce | Customer, plan, price version, quote, order, invoice, refund, payout, ledger reference | Commerce | Order snapshots price/terms at purchase time |
| DATA-017 Communication | Conversation, message, template, notification, preference, delivery receipt | Messaging | Message visibility is checked against referenced resource and current permissions |
| DATA-018 Trust and support | Report, risk signal, case, evidence hold, moderation action, appeal, support case | Trust / Support | Case references affected records without becoming their owner |
| DATA-019 Integration | Partner, connection, scope, key, webhook, mapping, sync cursor, error record | Integration | External identifiers are namespaced by provider and tenant |
| DATA-020 Analytics and AI | Event, metric, experiment, model version, inference, explanation, review | Analytics / AI | Derived output traces back to source data and version |
| DATA-021 Audit and operations | Audit event, incident, release, policy change, access reason, legal hold | Platform | Immutable event reference with actor, time and context |

### 19.3 Evidence and skill provenance contract

At minimum, an evidence item must answer:

- **Subject:** whose capability or work is represented?
- **Claim:** what precise skill, achievement, task or outcome is asserted?
- **Source:** who or what produced the underlying evidence?
- **Issuer authority:** what authority does the source have for this claim and scope?
- **Method:** self-declaration, imported record, observed contribution, automated assessment, human assessment or independent verification?
- **Artifact:** what reviewable proof exists, and what rights govern access?
- **Time:** when created, assessed, issued, last checked and when it becomes stale/expired?
- **Context:** what role, level, rubric, version, environment or constraints apply?
- **Confidence and limitations:** what is known, unknown and not inferable?
- **Status:** asserted, pending, verified, challenged, corrected, expired, revoked or withdrawn?
- **Review:** who reviewed, with what conflict-of-interest controls and appeal route?
- **Sharing:** which audience can see the claim and evidence, for what purpose and until when?

A course completion record is evidence of completion; it is not automatically proof of skill mastery. An AI-inferred skill is an inference and must never be displayed as a verified credential.

### 19.4 Data lifecycle state families

Each entity needs its own state machine. Do not reuse a generic active/inactive flag for different lifecycles. The lists below are illustrative; the [data dictionary](DATA_DICTIONARY.md) and its domain parts own the stored state values.

| Entity family | Required lifecycle states |
|---|---|
| Account | Invited, pending verification, active, restricted, recovery pending, deletion requested, closed |
| Organization | Draft, verification pending, verified, limited, suspended, rejected, closed |
| Membership | Invited, active, suspended, revoked, expired, left |
| Consent/share grant | Proposed, active, withdrawn, expired, superseded |
| Evidence | Draft, asserted, pending, verified, challenged, corrected, expired, revoked, withdrawn |
| Credential | Draft, issued, active, suspended, expired, revoked, superseded |
| Learning enrollment | Requested, enrolled, active, paused, completed, failed, withdrawn |
| Assessment attempt | Scheduled, started, autosaving, submitted, expired, under review, voided, appealed, closed |
| Application | Draft, submitted, in review, assessment, interview, offer, hired, rejected, withdrawn, closed |
| Payment/order | Created, authorized, captured, fulfilled, partially refunded, refunded, disputed, failed, canceled |
| Payout | Not eligible, pending checks, scheduled, paid, held, reversed, failed, disputed |
| Trust case | Reported, triaged, contained, investigating, decided, appealed, remedied, closed |
| Integration | Requested, approved, sandbox, enabled, degraded, suspended, revoked, exited |

### 19.5 Interoperability strategy

Prefer open formats and documented contracts when they materially improve portability or reduce lock-in.

- Evaluate **W3C Verifiable Credentials Data Model 2.0** for issuer/holder/verifier exchange, security, privacy and extensibility. A W3C Recommendation is a technical standard, not a guarantee of legal recognition.
- Evaluate **Open Badges 3.0** for achievement definitions, issuer/recipient metadata and verifiable badge exchange. Decide the conformance profile, issuer registry, status mechanism and evidence policy before claiming conformance.
- Support provider-neutral exchange for learning history, assessment evidence, skills, roles and opportunities. Map source concepts explicitly; never imply two taxonomies are equivalent without a versioned mapping.
- Provide export in human-readable and machine-readable forms with stable identifiers, timestamps, provenance and relationship context.
- Define import provenance and consent; imported claims remain imported claims until separately verified.
- Provide APIs and webhooks with scopes, versioning, audit, idempotency, pagination, deletion propagation and revocation semantics.
- Integrations should be replaceable; external provider IDs must not become TalentSphere's global identity.

### 19.6 Privacy and data rights

For every processing purpose, document: controller/processor roles; data subject; data categories; lawful basis; notice; consent where applicable; recipients; geography; transfers; subprocessors; retention; security controls; automated processing; human review; rights route; complaint route; and deletion/hold rule.

Data rights workflows must cover identity verification, request scope, record discovery, correction, export, restriction, deletion, objection where applicable, processor propagation, backup lifecycle, legal hold, exemptions and completion notice. The product must not claim deletion is complete while known processors or derived indices remain unaddressed.

### 19.7 Analytics data contract

- Events are purpose-specific and versioned.
- Do not collect message content, sensitive profile fields or raw assessment responses for generic analytics by default.
- Metrics have an owner, numerator/denominator definition, population, time window, exclusions, confidence, retention and permitted use.
- Distinguish correlation, prediction and causal evidence.
- Limit small cells and prohibit re-identification of individual learners/candidates in aggregate reports.
- Do not publish institution or employer rankings from incomplete or non-comparable cohorts.
- Experiments that affect access, ranking, assessment or opportunity require ethics/fairness/privacy review and a stop condition.

### 19.8 Open decisions and required reviews

- Qualified counsel must define jurisdiction-specific lawful bases, statutory rights and retention exceptions.
- Data protection and security teams must decide data classifications, transfer safeguards, encryption, key management, access logs and breach response.
- The credential domain must choose standards profiles and revocation/status design.
- Each customer integration must define which system is authoritative for each field.
- The owner must approve the data retention and deletion policy before live personal data is accepted.
