# System architecture

This file owns the shape of the system: its deployable parts, the modules inside them, how they talk, the technology chosen for each layer and the conditions that would change a choice. Everything here is target design; it does not describe what is built ([SSOT](../../SSOT.md), rules for these documents).

Related owners: domain boundaries, entities and events are in the [domain architecture](DOMAIN_ARCHITECTURE.md); storage, tenancy and data life cycle in the [data architecture](DATA_ARCHITECTURE.md); contracts in the [API specification](API_SPECIFICATION.md) and the [integration specification](INTEGRATION_SPECIFICATION.md); threats and controls in the [security specification](SECURITY_SPECIFICATION.md); numeric service targets in the [non-functional requirements](../01-product/NFR.md); operation in [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md).

## 1. What drives the design

| Driver | Where it comes from | What it asks of the architecture |
| --- | --- | --- |
| Evidence must be trusted and revocable everywhere | SKL-F03, CRD-F06, INT-13 | One writer per fact, reliable events, no silent copies |
| Hiring steps must be exact and explainable | JOB-F05, REC-F02, REC-F06 | Transactions, frozen snapshots, an audit trail in the same transaction |
| Money must match the bank | PAY-F10, INT-49 | Append-only ledger, provider messages as truth, daily reconciliation |
| One person acts in many contexts and organizations | IDN-F05, IDN-F06, ORG-F02 | One permission service, active context on every request, tenant isolation at two layers |
| Strangers' code runs on the platform | ASM-F03 | A separate environment that holds nothing worth stealing |
| Public pages must be found by search engines | PRO-F06, JOB-F03, LRN-F01, ORG-F06 | Pages rendered on the server, cacheable, removed quickly when unpublished |
| Weak connections and small phones are normal | PLT-F08, ASM-F06 | Small first load, resumable uploads, drafts and answers kept on the device |
| People can leave and take their data | IDN-F08, INT-36 | Every domain can export, restrict and erase by `account_id`, and prove it |
| Load comes in peaks: drive days, contests, deadlines | CAM-F05, EVT-F06, ASM-F06 | Queues with priorities, separate worker pools, load that is shed in a planned order |
| A small team must run it | BO-10 | Few deployable parts, managed services, one way to do each thing |

### Planning assumptions

No load figure is known. These assumptions are used until measurements replace them.

| ID | Assumption | Used for | Replaced by |
| --- | --- | --- | --- |
| AS-A01 | R0 to R2 are built by one to three product teams that share one on-call rota | Number of deployable parts | Actual staffing at each release review |
| AS-A02 | Before each release the owner states an expected peak. The system is load-tested at three times that peak | Capacity | Measured peaks |
| AS-A03 | Public and list reads far outnumber writes | Caching, replicas | Request statistics from R1 |
| AS-A04 | Most people are in India at first, and many use a phone on a variable connection | Region, page weight, offline use | Field measurements |
| AS-A05 | Code runs and tests start in bursts at announced times | Separate queues, pre-scaling from the calendar | Schedule data from R2 |
| AS-A06 | Interview and mentoring rooms hold at most 8 people; interactive classes at most 100; larger audiences watch a broadcast | Live rooms | Use of PLT-F11 |
| AS-A07 | Personal data of every user may be stored in India until R5 | Single region | Counsel's answer before the first country beyond India |
| AS-A08 | PostgreSQL full-text search meets the search target through R2 | No search engine at the start | Measurement against the trigger in DEC-12 |
| AS-A09 | An AI provider accepts a contract without training on our data and with an acceptable processing region | PLT-F07 | Signed contract before R2 |
| AS-A10 | A licensed Indian payment partner offers split settlement, seller checks and refunds that reverse the split | PAY-F06, PAY-F08 | Due diligence before R2 |

## 2. Options compared

Scores run from 1 (poor) to 5 (good). They are judgements about this product, not measurements. A score of 1 for correctness, privacy or isolation excludes an option.

| Criterion | Weight | Plain monolith | Modular application plus separate risky parts | Service-oriented, 5 to 8 services | Microservices, one per domain | Serverless functions first | Bought products joined by a headless front end |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Correctness of flows across domains | 5 | 5 | 5 | 3 | 2 | 3 | 2 |
| Speed of change for a small team | 5 | 5 | 5 | 3 | 2 | 3 | 3 |
| Low operating effort | 4 | 5 | 4 | 3 | 1 | 4 | 3 |
| Tenant and privacy control | 4 | 5 | 5 | 3 | 2 | 3 | 1 |
| Isolation of untrusted and heavy work | 4 | 1 | 4 | 4 | 5 | 3 | 3 |
| Independent scaling | 2 | 2 | 3 | 4 | 5 | 5 | 3 |
| Freedom to change vendor | 2 | 4 | 4 | 4 | 4 | 1 | 1 |
| **Weighted total (maximum 130)** | | 106, excluded | **116** | 86 | 70 | 82 | 61, excluded |

**Why the others lose.**

- *Plain monolith.* It would run strangers' programs, video conversion and live media beside personal data and hiring. That fails on isolation alone.
- *Service-oriented and microservices.* The product's main loop crosses eight domains (PRO, SKL, JOB, REC, MSG, CRD, CAR, PLT). Network calls between them would add partial failures, distributed erasure and version coordination before there is any load to justify it. The boundaries are also least certain now, and moving a boundary inside one application is far cheaper than moving it between services.
- *Serverless first.* Long connections, database connection limits and cold starts fit badly with messaging, tests and live updates, and it ties the design to one vendor. Functions remain allowed for small glue work at the edge.
- *Bought products.* A learning system, a recruiting system and a community product each keep their own person, permissions and consent. The value of TalentSphere is the evidence that joins them, and that is exactly what this option splits. Buying remains right for payments, e-mail, SMS, identity checks and media conversion.

The result is not sensitive to the weights: with independent scaling at the highest weight (5), the chosen option still leads with 125 against 98 for services.

## 3. Decision

**One modular application, one PostgreSQL system of record, and four parts that run apart from the first day they are needed.** The application is one code base with one module per domain. It is started in several process roles so that a slow job never takes a request's place.

| Separate part | Why it is separate | First needed |
| --- | --- | --- |
| Background workers | Slow and retried work must not use request capacity | R0 |
| Media pipeline | Opens hostile files with complex decoders; heavy and bursty | R0 for scan and images, R2 for video |
| Live rooms | Long-lived media connections with different scaling and network needs | R1 for interviews |
| Code execution | Runs hostile programs | R2 |

### What would change the decision

A module leaves the application only when a measured limit has lasted four weeks after normal tuning, and an architecture decision is recorded. Valid reasons:

1. Its load forces the whole application to scale by more than half of its capacity for one module.
2. It needs a different availability or security boundary, for example a regulator or large customer requires it.
3. Its releases block other modules more than twice in a quarter, although the module rules are kept.
4. Its data growth threatens the shared database's recovery time target.

Team preference is not a reason. The likely order is PLT search, PLT notifications, MSG, then ASM delivery ([extraction order](DOMAIN_ARCHITECTURE.md#8-extraction-order)). A module that keeps the rules of section 7 can be moved by replacing its in-process interface with a network client; its events stay the same.

## 4. System context

```mermaid
flowchart TB
  person["Individuals<br/>learner, candidate, mentor, seller"]
  orgs["Organization members<br/>employer, institution, provider"]
  staff["Platform staff"]
  public["Public visitors and<br/>search engines"]
  partner["Partner systems"]
  ts(["TalentSphere"])
  person --> ts
  orgs --> ts
  staff --> ts
  public --> ts
  partner <--> ts
  ts <--> pay["Licensed payment partner"]
  ts --> comms["E-mail, SMS and push providers"]
  ts <--> idp["Identity providers and<br/>enterprise directories"]
  ts <--> kyc["Identity check provider"]
  ts --> ai["AI model provider"]
  ts <--> cal["External calendars"]
  ts <--> repos["Code repositories"]
  ts <--> lms["Learning tools and<br/>HR systems"]
  ts <--> cred["Credential networks"]
  ts --> safe["Malware and unsafe-link services"]
```

Every external system sits behind an adapter owned by one domain. An adapter translates names and errors, holds the credentials, applies timeouts and can be replaced without touching the domain.

## 5. Containers

```mermaid
flowchart TB
  browser["Web app<br/>browser, installable"]
  native["Mobile apps, R4"]
  edge["Edge<br/>CDN, firewall, bot and rate rules"]
  browser --> edge
  native --> edge
  subgraph core["Core environment, private network"]
    web["Web renderer<br/>public pages and app shell"]
    api["API role<br/>all domain modules"]
    staffapi["Staff role<br/>separate host, restricted sign-in"]
    stream["Stream role<br/>server-sent events, WebSocket"]
    relay["Relay role<br/>outbox to consumers"]
    worker["Worker role<br/>jobs and event handlers, by pool"]
    sched["Scheduler role<br/>one active leader"]
    db[("PostgreSQL<br/>primary, standby, read replica")]
    cache[("Cache<br/>limits, hints, short reads")]
    files[("Object storage<br/>private and public buckets")]
    analytics[("Analytics store")]
  end
  subgraph media["Media environment"]
    scan["Scan and convert"]
  end
  subgraph live["Live room environment"]
    sfu["Media servers and relay servers"]
  end
  subgraph sandbox["Sandbox account, no route to core data"]
    ctl["Run controller"]
    vms["Single-use micro virtual machines"]
  end
  edge --> web
  edge --> api
  edge --> staffapi
  edge --> stream
  edge --> files
  web --> api
  api --> db
  staffapi --> db
  api --> cache
  stream --> cache
  relay --> db
  worker --> db
  worker --> files
  worker --> analytics
  sched --> db
  worker --> scan
  scan --> files
  browser <--> sfu
  sfu --> api
  ctl -->|"pulls run packages, returns results"| api
  ctl --> vms
```

| Container | Responsibility | Holds state | Scales by |
| --- | --- | --- | --- |
| Edge | TLS, caching of public pages and assets, request filtering, coarse rate limits | Cache only | Provider |
| Web renderer | Server rendering of public pages and the first view of the app. Calls the same API as every client. No business rules, no database access | No | Request concurrency |
| API role | Authentication, permission checks, commands and queries of all domains | No | Request concurrency, CPU |
| Staff role | The `/v1/staff` operations on a separate host with its own network rule and sign-in policy. Same build as the API, with only the staff routes loaded | No | Fixed small count |
| Stream role | Holds open connections; sends hints and message frames | Connections only | Open connections |
| Relay role | Reads the outbox and hands events to consumer queues in order per subject | No | One active per partition |
| Worker role | Event handlers and jobs in pools: `critical`, `default`, `bulk`, `media`, `ai` | No | Age of the oldest job in the pool |
| Scheduler role | Starts timed work once, under a database lock | No | One active, one waiting |
| Media environment | Malware scan, type check, image and document conversion, video renditions | Temporary files | Queue age |
| Live room environment | Forwards audio, video and data; records only with consent | Connections; recordings go to storage | Open tracks |
| Sandbox account | Runs programs | Nothing after a run | Queue age and warm pool size |

All core roles start from the same built image. This keeps the version of every handler and every route equal.

## 6. Front end

Code is split by route; a route's code loads when it is opened, and shared parts load once. When a release removes a part that an open page asks for, the page offers a reload and keeps unsaved input. Each area of a page has an error boundary that shows a retry and reports the error, so that one failing part does not blank the page. Requests in flight for the same data are shared, not repeated. Search follows NFR-PERF-18, long lists NFR-PERF-17.

### Rendering

| Surface | How it is rendered | Cache | Reason |
| --- | --- | --- | --- |
| Public job, course, organization, credential, event, article, help | On the server, full content without scripts, structured data for search engines | At the edge, up to 10 minutes (config), purged by event | Found by search engines, fast on small phones |
| Public profile | On the server, full content without scripts, structured data for search engines | No edge cache, so that a narrower setting applies on the next request (PRO-B09) | A privacy change must not wait |
| Search results for visitors | On the server; filter combinations are marked not to be indexed | 10 seconds, so that a removed or hidden item leaves in time (CF-83) | Avoids endless crawl pages |
| Signed-in app | First view on the server, then client-side navigation | Never at the edge | Fast start and quick work |
| Tests, code editor, live room, boards | In the browser after a light server frame | Never | Highly interactive |
| Staff console | Separate entry and host, client-side | Never | No shared session with the public app |

A public page that is unpublished, expired or restricted (profiles have no edge copy) answers 404 or 410 and leaves the sitemap. The purge must reach the edge within 60 seconds; until then the page shows the older public content, never private content, because the renderer only asks for public views.

### State, forms and offline

- **Server data** lives in one request cache with keys that match API resources. A server-sent hint marks a key stale; the client then reads it again. No second copy in a global store.
- **View state** (filters, tab, sort, page) lives in the address, so links and the back button work.
- **Local state** stays in the component. A shared client store is used only for the active context, language, theme and connection state.
- **Forms** take their field rules from the published API schemas and repeat them for quick feedback. The server decides. Autosave sends the version with `If-Match` and shows the conflict choice defined in the [screen specifications](../03-experience/SCREEN_SPECIFICATIONS.md#3-states-every-screen-has).
- **Optimistic display** is allowed for reversible, low-value actions (save a job, react, mark as read). It is not allowed for applications, offers, payments, submissions, stage moves or consent; these wait for the server.

The web app is installable. A service worker keeps the app frame, static assets, chosen lessons and the person's own drafts. Rules:

| Kept on the device | Not kept on the device |
| --- | --- |
| Downloaded lessons with an expiry date, own course notes, drafts of forms and messages, answers of the current test until confirmed | Other people's candidate data, staff data, test questions after submission, identity documents, payment data |

Queued work carries its idempotency key, so that a repeated send after reconnecting has one effect. Answers carry a sequence number and the server accepts the newest. Sign-out, account restriction and context removal clear local data. A new version is offered, not forced, while a test, call or unsaved form is open.

### Structure

The front end has one application shell and one package per domain group, loaded on demand. A domain package may use the design system, the API client and its own code. It may not import another domain package; shared pieces such as a person card come from the design system or from a small slot interface. Page weight is budgeted per route group and checked in the pipeline ([NFR](../01-product/NFR.md)).

Native apps (PLT-F14, R4) use the same API, contracts, tokens and texts. They are justified for push on all devices, background download, camera capture and calls. Until R4 the web app covers these where browsers allow.

## 7. Modules inside the application

```mermaid
flowchart TB
  subgraph module["One domain module, for example JOB"]
    direction TB
    routes["Routes<br/>HTTP, schema check, response mapping"]
    handlers["Event handlers and jobs"]
    app["Application layer<br/>commands, queries, permission check, transaction"]
    dom["Domain layer<br/>entities, rules, state changes. No input or output"]
    ports["Ports<br/>interfaces the module needs"]
    infra["Infrastructure<br/>own tables, outbox, provider adapters"]
    pub["Public interface<br/>the only part other modules may import"]
    routes --> app
    handlers --> app
    pub --> app
    app --> dom
    app --> ports
    infra -. implements .-> ports
  end
  other["Other modules"] --> pub
```

| Layer | Contains | Must not contain |
| --- | --- | --- |
| Routes | Parsing, authentication result, request schema, mapping of results and errors | Rules, queries |
| Application | One function per use case: check permission, load, call the domain, save, write audit and outbox entries in one transaction | HTTP or provider types |
| Domain | Entities, value types, allowed transitions, calculations | Database, clock, network, random numbers. These arrive as values |
| Infrastructure | Queries on the module's own schema, provider adapters | Decisions |
| Public interface | Typed queries and commands for other modules, and event types | Internal entities |

Rules for calls between modules:

1. A synchronous call to another module is a **query**, or a command that the caller can do without. The command of one module never waits for a command of another inside its own transaction. The exceptions are the platform calls that must be atomic with the change: write an outbox event (PLT-E22), write an audit entry (TRS-E08), and store an idempotency result. PLT and TRS supply that code and remain the only writers of those tables.
2. Module dependencies form no cycle for synchronous calls. A reaction in the other direction uses an event. The allowed synchronous directions are:

| Caller | May call |
| --- | --- |
| Every module | IDN (permission, consent), TRS (audit, configuration, restriction state), PLT (files, search query, notification request) |
| JOB | ORG, PRO, SKL, PAY (entitlement) |
| REC | JOB, PRO, SKL, ORG, ASM, CRD, PAY (entitlement) |
| CAM | ORG, JOB, REC |
| LRN | ORG, PAY, ASM, SKL |
| CAR | SKL, LRN, JOB, REC (feedback shared with the candidate), MNT |
| CRD | ORG, SKL |
| MNT, FRL | ORG, PAY, PRO, SKL |
| EVT | ORG, PAY, PRO, SKL, ASM (contest attempts) |
| VEN | PRO, SKL, JOB, MNT |
| COM, SOC, MSG | ORG, PRO, SKL (topics) |
| PRJ | PRO, SKL, LRN (material of a guided project) |
| PRO | ORG, SKL, CRD (request a verification) |
| ASM | ORG, SKL |
| SKL, ORG, PAY, TRS, IDN | Only the shared set in the first row |
| COM | PAY (entitlement and checkout, INT-57) |
| MSG | SOC (relation between two people, INT-34) |
| VEN | PRJ (milestones) |
| PLT | IDN and TRS only |

   Sometimes a lower module needs an answer from a higher one. PLT needs the searchable fields of a changed record; CRD needs the display name for a certificate; IDN needs to know what blocks an erasure. The higher module then **registers a function** with the lower one when the application starts. The lower module owns the interface and never imports the higher module.

3. A module reaches another module's data for display through a batch query (`getMany(ids)`), so that lists do not make one call per row.
4. Architecture tests in the pipeline fail a build that breaks these rules ([engineering standards](../04-engineering/ENGINEERING_STANDARDS.md)).

## 8. API edge

A request passes these steps in order. A failure at any step stops it.

1. Edge: TLS, size limit, request filtering, coarse limit by address.
2. Request ID and trace started; body parsed with a size limit of 1 MB (files use signed upload).
3. Session or token verified; account state and age band loaded.
4. CSRF check for cookie sessions; origin check.
5. Rate class counted by person, address or client.
6. Request schema checked; unknown fields refused.
7. Acting context resolved to one set of grants.
8. Permission and ownership checked in the application layer; the tenant and person are set on the database transaction.
9. Idempotency key looked up where required.
10. Use case runs; entity, audit, outbox and idempotency result commit together.
11. Response mapped to the public schema; fields not in the schema are dropped.

There is no separate back end for each front end. The web renderer may combine calls for a first view. A composite read endpoint is added only for a measured slow screen, and it belongs to the domain that owns the screen's main record.

## 9. Event backbone

```mermaid
flowchart LR
  uc["Use case"] -->|"one transaction"| t[("Domain tables")]
  uc -->|"same transaction"| o[("Outbox PLT-E22")]
  o --> r["Relay<br/>ordered per subject"]
  r --> q1["Queue per consumer"]
  q1 --> h["Handler"]
  h -->|"one transaction"| w[("Consumer tables and processed event ID")]
  h -->|"8 failed attempts"| d[("Dead letters")]
  d -->|"checked replay"| q1
  r --> wh["Webhook queue, R4"]
```

- The relay reads committed outbox rows in order, creates one delivery per registered consumer and marks the row relayed. A database notification wakes it; polling every second is the fallback. It reads by commit visibility, not by ID alone, so that a long transaction cannot cause a skipped row.
- One relay process is active for each of 16 partitions (config), chosen by a hash of the subject ID. This keeps order per subject.
- A failing event blocks only later events of the same subject and consumer, not the queue.
- Envelope, retry and version rules are in the [API specification](API_SPECIFICATION.md#11-events). Processed IDs are kept 30 days there, so a dead letter must be replayed or closed within 25 days. After that the domain's reconciliation job repairs the state from the source instead of replaying.
- **Reconciliation.** Each read copy has a job that compares it with its source by version and repairs differences: hourly for applications against candidate records, daily for the rest (class RC-2 in the [integration specification](INTEGRATION_SPECIFICATION.md#14-retry-and-recovery-classes)). Events make copies fresh; reconciliation makes them right.
- Relayed outbox rows are kept 7 days for replay, then dropped by partition.

## 10. Background jobs and schedules

| Pool | Work | Rule |
| --- | --- | --- |
| `critical` | Permission changes, consent withdrawal, restrictions, payment messages, security notices | Reserved capacity; never shares workers |
| `default` | Event handlers, notifications, search updates | Fair share per organization |
| `bulk` | Imports, exports, erasure, digests, recomputation | Runs in batches of at most 500 rows, pauses when the database is under pressure |
| `media` | File scan and conversion orders | Own limits |
| `ai` | AI requests that may wait | Stops at the spending limit |

A job has a type, payload with IDs only, priority, tenant, unique key, attempt count, time limit and next run time. A worker takes a job under a lease and renews it; when a worker dies the lease ends and another takes over. Every handler is therefore written to be safe when run twice. Long jobs save their position after each batch.

| Schedule | Work | Owner |
| --- | --- | --- |
| Every minute | Due scheduled posts, messages and reminders; job posts reaching open or close time; expiring booking holds | Owning domain through PLT |
| Every 15 minutes | Unknown payment attempts asked from the partner | PAY |
| Hourly | Job alerts and digests by the person's time zone; delegations and grants that end | JOB, PLT, IDN |
| Daily | Retention, reconciliation of copies (applications: hourly), credential expiry, evidence freshness, payment reconciliation, audit anchor, warehouse load | Each domain |
| Weekly | Orphaned files, unused permissions report, full search comparison | PLT, TRS |
| Monthly | Partition creation three months ahead, restore drill data set, access review export | PLT, TRS |

Times are stored in UTC and computed from the person's or organization's time zone. A missed run is caught up once, not once per missed interval, unless the job states otherwise.

## 11. Caching

| What | Where | Lifetime (config) | Removed by |
| --- | --- | --- | --- |
| Static assets with a content hash in the name | Edge and browser | 1 year | New name |
| Public pages and `/v1/public` reads, except search | Edge | 10 minutes | Purge by record tag on publish, visibility, restriction or erasure event |
| Public search results and search reads | Edge | 10 seconds, so that a removed or hidden item leaves in time (CF-83) | Expiry |
| Permission set of a person in a context | Application memory, shared cache | 60 seconds | IDN-V06 and ORG-V03; a changed grant version makes the old entry invalid at once |
| Configuration and flags | Application memory | 30 seconds | TRS-V03 |
| Taxonomy release | Application memory | Until a new release | SKL-V04 |
| Counters shown on lists | Shared cache | 60 seconds | Expiry |
| Rate-limit counters | Shared cache | The window | Expiry |

The cache never holds the only copy of anything. If it is lost, reads go to the database under a concurrency limit and rate limits fall back to a stricter count in each process. P3 and P4 data are not cached outside the process. High-risk actions (offers, payouts, staff access, erasure) read permissions from the database each time.

Cache rules:

- A response that depends on who asks is `private, no-store` unless the table above names it. The edge never stores a response to a request that carries a session cookie or `Authorization`, and never stores a response that sets a cookie.
- The cache key holds tenant, context, language and a version of the stored shape, so that a release never reads an old shape.
- A write commits first and then removes the entry. Lifetimes get a random spread of up to 10% (config).
- When a popular entry expires, one caller rebuilds it while others wait or get the old value briefly. A missing record may be cached for up to 30 seconds (config). Neither applies to permissions, restrictions or erasure.
- The shared cache has a memory limit with eviction, and reports hit rate and evictions.
- HTML is revalidated with an `ETag` on each use; only files with a content hash are cached for a year.

## 12. Files and media

1. The client asks for an upload with purpose, name, type and size. PLT checks the purpose rule and quota and returns a signed address for a quarantine bucket. Large files use resumable parts.
2. The upload finishes; PLT creates a scan job. The file is unusable until PLT-V01 reports it clean.
3. The media environment checks the real type against the stated type, scans it, removes location, device and author metadata from images, documents and video (PLT-B22, keeping AI-origin marks), and converts: images to several sizes, documents to page images and text, video to adaptive streaming renditions with captions as separate tracks.
4. Clean results move to the private bucket under a random key. Public files are copied to the public bucket only when their owner publishes.
5. Private files are read through signed addresses valid for 5 minutes (config) that the owning domain issues after its own permission check.

The converter process has no network; a separate controller moves files between its two buckets, and each file is handled in a fresh process. User files are served from a separate domain so that they can never read the session of the app. A file that nobody refers to is removed after 30 days.

Images are delivered in the layout widths of the design system, as AVIF or WebP with a fallback, at a starting quality of 80 (config, AS-N15), following NFR-PERF-19. Upload parts that are never completed and refused files in quarantine are removed by a storage lifecycle rule. No bucket is public except the public bucket, and each role has only the bucket rights it uses.

## 13. Search

Search starts inside PostgreSQL. Each searchable record has one `PLT-E04 SearchDocument` with text per language, filters, visibility class, allowed audience and source version. Domains announce changes by event; PLT then calls the search function that the domain registered, and never reads its tables.

- **Access.** The query always includes the caller's audience: public, signed in, connections, organization, or none. Candidate search also requires the open-to-work consent and excludes the current employer. A result is checked again by its owner when it is opened. If an index entry is stale, the owner's check wins.
- **Languages.** English uses stemming. Hindi and other languages use a simple word split with trigram matching for spelling differences, and transliterated skill names come from taxonomy synonyms.
- **Ranking.** Text match, recency and declared filters. Promoted posts are a separate, labelled slot. The reasons for an order can be shown.
- **Hiding is faster than showing.** Removal, restriction and visibility loss go through the `critical` pool.

The trigger for a dedicated engine is in DEC-12. The query interface hides the engine, and a second index can be filled beside the first and compared before switching.

## 14. Realtime

| Need | Channel | Guarantee |
| --- | --- | --- |
| "Something changed" for screens and notifications | Server-sent events at `/v1/me/stream` | A hint; the client reads the resource again. After a gap it refreshes all visible data |
| Conversations | WebSocket for sending frames and receipt; HTTP for history and as fallback | A message is accepted only when it is stored; the client keeps it as "Sending" until then |
| Shared editor and canvas | WebSocket with a conflict-free merge format; snapshot every 30 seconds | Reconnect continues from the last snapshot |
| Audio and video | WebRTC through the live room environment | Best effort |

Stream processes learn about changes through publish and subscribe in the cache, addressed by account and conversation. Connections are authorized at opening, checked again every 5 minutes, and closed by restriction, sign-out or grant change. On a release, connections drain over 10 minutes with random reconnect delay so that clients do not return at the same moment.

## 15. Notifications

A domain asks PLT-F01 to notify a person with a type, subject ID and values. It does not choose a channel. PLT decides by type (security, transactional, activity, marketing), consent, preferences, quiet hours, age rules, language and duplicates, then writes the in-app notification and creates one delivery job per outside channel. Delivery results return through signed provider messages. A hard bounce or complaint stops that address and publishes PLT-V02. Security notices ignore quiet hours and cannot be switched off. Each provider has a second provider or a stated fallback channel.

Messages outside the app contain as little as possible: "You have an update on your application at Acme", not the outcome or a score.

## 16. Code execution isolation

The design assumes that every submitted program is hostile.

| Rule | Detail |
| --- | --- |
| Separate account | Own cloud account and network; no peering, no shared credentials. A full takeover reaches no core data |
| Pull, not push | The controller asks the core for work with a short-lived certificate. The core never opens a connection into the sandbox account |
| One run, one machine | Each run gets a new micro virtual machine with its own kernel, read-only language image and small writable memory disk. It is destroyed after the run |
| No network, no secrets | No network device, no metadata service, no credentials, no account ID. The run package has a random run ID, source, inputs and limits |
| Hidden tests stay outside | The machine receives inputs only. Expected outputs are compared by the controller side, so a program cannot read them |
| Hard limits from outside | CPU time, wall time, memory, processes, files and output size are enforced by the host. Values belong to ASM-F03 |
| Output is data | Output is cut at its limit, checked as text and escaped wherever it is shown |
| Fairness | Separate queues for exams, live interviews, contests and practice, in that order. One person has at most 2 runs at a time (config) |
| Fast start | A warm pool of ready machines per language, enlarged before scheduled tests |
| Images | Built from pinned versions by the pipeline, scanned, listed with their language version; a test version pins its image |

SQL exercises use the same machine with an embedded database engine and the exercise data set. They never touch a platform database.

If the sandbox is unavailable, practice shows that runs are paused. In a timed test answers are still saved, the run is queued, and time is added back by the rule of ASM-F06.

## 17. Live rooms

A media server forwards streams between participants (a selective forwarding unit). `PLT-E19 MeetingRoom` holds the plan and access; the media server holds nothing lasting. The core issues a token for one person, one room and one role, valid for joining within 10 minutes. Relay servers over port 443 support strict networks. When bandwidth falls, video is reduced first and audio is kept. Recording is off by default, needs the consent of every recorded person, shows a constant sign, and stops when someone withdraws. Rooms close 30 minutes after the planned end if empty, and PLT-V03 reports the end.

## 18. Payments boundary

- Card, bank and UPI details are entered only on pages or fields of the payment partner. TalentSphere stores the partner's reference and display data such as the last four digits.
- The partner holds and splits money. TalentSphere never has a pooled customer balance; the ledger is a record of what the partner holds and owes.
- The state of a payment changes only by a verified partner message or by asking the partner's server. The browser's return page proves nothing.
- Every partner message is stored once by its message ID before it is processed. Order of arrival is not trusted; the payment's own state machine decides.
- PAY has an adapter interface with: create payment, get payment, refund, create seller, seller state, split, payout state, mandate, and message verification. A second partner can be added by country or method.

## 19. AI gateway

Every AI use is a registered **use case** in `PLT-E10 AiPolicy`: purpose, owner, allowed data classes, prompt version, model class, cost limit, output schema, label, review rule and evaluation set. The gateway refuses anything else.

```mermaid
flowchart LR
  d["Domain request<br/>use case and IDs"] --> p["Policy<br/>consent, age, assessment lock, budget"]
  p --> r["Redact<br/>remove identifiers not needed"]
  r --> m["Model provider<br/>primary or second"]
  m --> v["Check<br/>schema, sources, safety"]
  v --> l["Label and log<br/>PLT-E09 AiRequest"]
  l --> u["Person confirms, edits or discards"]
  p -->|"refused"| f["Feature without AI"]
```

- User text and files are treated as data, not instructions. The model has no direct access to tools that change data; it returns a draft, and the person's confirmation runs the normal use case with the person's own permission.
- Every feature with AI has a way to finish the task without it.
- The log stores use case, prompt version, model, size, cost, result state and the person's choice. Content is kept 30 days only where the person agreed or an appeal needs it.
- A model or prompt change must pass its evaluation set, including checks for different results between groups where the text concerns people, before release behind a flag.

## 20. Analytics

Product events are sent by the client only with analytics consent, and never for people under 18. Operational facts come from domain events. Both go through one collector that checks the event against a registered schema and removes unknown fields. The analytics store holds pseudonymous person keys; the link to the account stays in the core database and is deleted on erasure. Metrics are defined once in `PLT-E12 MetricDefinition` and computed by versioned queries. Groups under 10 people are suppressed, and overlapping queries that would reveal a small group are refused. The [data architecture](DATA_ARCHITECTURE.md#10-analytics-store) describes storage.

## 21. Technology decisions

The first line of each decision is the capability needed. The product name is a recommended default and can be replaced by an equal one. No product was tested for this document; each default needs a short proof before its first release. The owner approves vendors and contracts.

### DEC-01 Application shape

| Aspect | Decision |
| --- | --- |
| Context | 22 domains, a small team, flows that cross domains, some hostile or heavy work |
| Options | Six shapes, compared in section 2 |
| Decision | One modular application in several process roles, plus sandbox, media, workers and live rooms |
| Consequences | One release for all domains; module rules must be checked by machine; one database to protect |
| Reversal trigger | The conditions in section 3 |

### DEC-02 Language and runtime

| Aspect | Decision |
| --- | --- |
| Context | Input and output dominate; the same rules and schemas are needed in the browser, the server and later mobile apps |
| Options | TypeScript on Node.js; Kotlin or Java; Go; Python |
| Decision | One typed language across client and server. Default: TypeScript in strict mode on the current long-term-support Node.js |
| Consequences | One hiring profile and shared contracts. CPU-heavy work must go to workers. Types do not check data at run time, so schemas are required at every edge |
| Reversal trigger | A part whose CPU use dominates cost after profiling may use another language behind a network contract, for example the run controller in Go or Rust |

### DEC-03 HTTP framework and contracts

| Aspect | Decision |
| --- | --- |
| Context | One OpenAPI 3.1 document must match the running service |
| Options | A thin schema-first framework; a full framework with dependency injection; GraphQL; remote procedure calls |
| Decision | A thin framework in which request and response schemas are the source of the OpenAPI document. Default: Fastify with schemas written once in a validation library that exports JSON Schema. REST, not GraphQL |
| Consequences | Modules own their structure and the framework stays in the route layer. Clients may make more calls; section 8 allows measured composite reads |
| Reversal trigger | Partners with measured need for flexible queries: add a read-only GraphQL edge for partners, not a replacement |

### DEC-04 Web front end

| Aspect | Decision |
| --- | --- |
| Context | Public pages must work without scripts; the app is highly interactive; hosting must stay movable |
| Options | React with a server-rendering framework (Next.js or React Router in framework mode); Vue with Nuxt; SvelteKit; separate static site and app |
| Decision | One React and TypeScript code base with server rendering in an ordinary container. Default: React Router in framework mode, because it adds no server cache of its own and runs on any Node.js host. The CDN owns caching |
| Consequences | Large supply of skills and accessible components. Image resizing and page caching come from our own media and edge parts |
| Reversal trigger | Public page targets are missed for two releases after optimization, or the framework loses maintenance |

### DEC-05 System of record

| Aspect | Decision |
| --- | --- |
| Context | Strong transactions, rich constraints, tenant isolation, search and queues at modest scale |
| Options | PostgreSQL; MySQL; a document database; a distributed SQL database |
| Decision | A relational database with row-level security. Default: managed PostgreSQL, one cluster, one schema per domain, a standby in another zone |
| Consequences | One system to learn, back up and secure. Vertical limits must be watched |
| Reversal trigger | Primary above 60% CPU at the normal weekly peak for four weeks after tuning and replica use, or restore time over the recovery target. Then move the largest module's data to its own cluster first |

### DEC-06 Data access

| Aspect | Decision |
| --- | --- |
| Context | Exact control of queries, locks and row-level security settings |
| Options | Full object mapper; typed query builder; plain SQL files |
| Decision | A typed query builder with plain SQL allowed, inside the infrastructure layer only. Default: Kysely. Migrations are SQL files |
| Consequences | More explicit code; queries can be read and explained in review |
| Reversal trigger | The library is abandoned; the layer rule limits the change to one place |

### DEC-07 Tenant isolation

| Aspect | Decision |
| --- | --- |
| Context | Thousands of small organizations and a few large ones; people belong to several; candidates share records with employers |
| Options | A database per organization; a schema per organization; shared tables with a tenant column |
| Decision | Shared tables with `org_id`, permission checks in the application, row-level security as a second line ([data architecture](DATA_ARCHITECTURE.md#2-tenant-isolation)) |
| Consequences | Cheap for small tenants and possible for cross-party records. A large tenant can disturb others, so jobs and limits are fair per tenant |
| Reversal trigger | A signed enterprise contract requires physical separation: run a separate copy of the whole platform for that customer, never a special branch |

### DEC-08 Event transport

| Aspect | Decision |
| --- | --- |
| Context | Events must not be lost or invented; volume is unknown and at first small |
| Options | Outbox and queues in PostgreSQL; outbox with a managed queue; a log platform such as Kafka |
| Decision | Transactional outbox with consumer queues in PostgreSQL |
| Consequences | One system to operate and exact commits. Queue tables need care: small rows, partitions, aggressive cleaning |
| Reversal trigger | Relay delay p95 over 5 seconds for four weeks after tuning, or queue work over 20% of database load. Then the relay writes to a managed broker; producers and handlers do not change |

### DEC-09 Background jobs

| Aspect | Decision |
| --- | --- |
| Context | Jobs must be created in the same transaction as the change that needs them |
| Options | Jobs in PostgreSQL; jobs in the cache; a workflow engine; cloud queues |
| Decision | Jobs in PostgreSQL with leases, five pools and unique keys. Default: a maintained library such as pg-boss or Graphile Worker, behind our own interface |
| Consequences | No lost job after a crash. Long processes (erasure, placement drive, dispute) are modelled as stored states, not as sleeping code |
| Reversal trigger | More than three domain processes need visual versioned workflows with human steps longer than a month: evaluate a workflow engine such as Temporal |

### DEC-10 Shared cache

| Aspect | Decision |
| --- | --- |
| Context | Rate limits, hints to open connections and short reads across processes |
| Options | None; Redis-compatible managed cache; in-memory grid |
| Decision | A managed Redis-compatible cache. Default: Valkey. It is never a source of truth |
| Consequences | One more part, whose loss must be survivable and is tested |
| Reversal trigger | None expected; provider change needs no code change |

### DEC-11 Object storage and edge

| Aspect | Decision |
| --- | --- |
| Context | Files, video, exports, backups, static assets |
| Options | Storage and CDN of the hosting cloud; an independent CDN in front; own servers |
| Decision | S3-compatible storage in India with versioning and access logs, and a CDN with purge by tag, firewall and bot control. Default: the hosting cloud's storage with an independent edge such as Cloudflare |
| Consequences | The edge sees traffic in clear text, so its contract and log handling are part of the privacy review |
| Reversal trigger | Purge misses the 60-second target or video delivery cost exceeds the budget line for two quarters |

### DEC-12 Search

| Aspect | Decision |
| --- | --- |
| Context | Filters and access rules matter more than language ranking at first |
| Options | PostgreSQL full text and trigram; OpenSearch; Typesense or Meilisearch; a hosted search product |
| Decision | PostgreSQL on a read replica in R1, behind an engine-neutral query interface |
| Consequences | No second system to secure and erase from. Typo tolerance, facets and Indian-language quality are limited |
| Reversal trigger | Any one, measured over four weeks after tuning: search p95 above the NFR target; index updates above the freshness target; or a judged test set of at least 200 real queries in which a trial engine is clearly better. Default next step: OpenSearch, because of its language analysers and access filters |

### DEC-13 Realtime transport

| Aspect | Decision |
| --- | --- |
| Context | Many people need small hints; few need two-way traffic |
| Options | Polling; server-sent events; WebSocket for everything; a hosted realtime service |
| Decision | Server-sent events for hints, WebSocket for conversations and shared editing, polling every 30 seconds as fallback |
| Consequences | Simple failure behaviour. Two connection types in the stream role |
| Reversal trigger | Open connections need more stream processes than API processes for four weeks: compare a hosted service |

### DEC-14 Code isolation technology

| Aspect | Decision |
| --- | --- |
| Context | A shared-kernel escape would expose other people's runs |
| Options | Ordinary containers; containers with a user-space kernel (gVisor); micro virtual machines (Firecracker); a hosted sandbox service; running in the browser |
| Decision | A separate kernel per run. Default: Firecracker micro virtual machines on hosts that expose hardware virtualization |
| Consequences | Strongest boundary, but suitable hosts cost more and image handling is our work. In-browser runs may be added for practice only, never for scored work |
| Reversal trigger | Suitable hosts cannot be had in the region or exceed the budget line: gVisor on single-use hosts, with a written acceptance by the security owner. A hosted service is allowed only with processing in an approved region |

### DEC-15 Media conversion

| Aspect | Decision |
| --- | --- |
| Context | Images and documents from R0; course video from R2 |
| Options | Own workers for all; managed video conversion; a full hosted video platform |
| Decision | Own isolated workers for scan, images and documents. Managed conversion for video into HLS renditions with signed access. No strong copy protection; a visible mark with the learner's name is optional per course |
| Consequences | Video cost grows with use and is measured per course. Signed streams can still be recorded by a determined person; the seller terms say so |
| Reversal trigger | Video conversion cost is above the cost of own workers, including operation, for two quarters |

### DEC-16 Live rooms

| Aspect | Decision |
| --- | --- |
| Context | Interviews in R1, classes and mentoring in R3, technical interviews in R4 |
| Options | Links to outside meeting tools; a hosted video interface; an open-source media server run by us |
| Decision | An open-source media server with a compatible hosted offer, so that we can start hosted and move. Default: LiveKit. An outside meeting link is always possible as the fallback |
| Consequences | One client library for all uses. Hosted use depends on Indian media locations and contract terms |
| Reversal trigger | Hosting terms or region are not acceptable: run it ourselves. Classes above AS-A06: add a broadcast output |

### DEC-17 Payment partner

| Aspect | Decision |
| --- | --- |
| Context | INR first, UPI and cards, sellers paid by split, mandates for subscriptions, no pooled funds |
| Options | Indian licensed payment aggregators with split settlement (Razorpay, Cashfree and others); an international provider; direct bank integration |
| Decision | One licensed Indian aggregator behind the PAY adapter. Starting candidate for due diligence: Razorpay; second candidate: Cashfree. Milestone funds (PAY-F07, R5) are a separate decision because they need a lawful holding product |
| Consequences | Fees and seller checks follow the partner. Settlement timing limits payout promises |
| Reversal trigger | Failed due diligence, missing refund-of-split support, success rate below the agreed floor for two months, or sales in a country the partner does not serve |

### DEC-18 AI models

| Aspect | Decision |
| --- | --- |
| Context | Drafting, explaining, extracting and classifying under strict policy |
| Options | One hosted provider; several behind a gateway; self-hosted open models |
| Decision | Own gateway with two model classes, `fast` and `strong`, mapped to models by configuration, and a tested second provider for each critical use case. Default: Anthropic Claude models through a contract that excludes training and fits the region rule |
| Consequences | Model names never appear in domain code. Prompts and evaluations are versioned assets of ours |
| Reversal trigger | Contract or region cannot be met (AS-A09), or a second model wins on our evaluation set at lower cost |

### DEC-19 Analytics store

| Aspect | Decision |
| --- | --- |
| Context | Small data at first, strict consent and group-size rules |
| Options | The core database; a separate PostgreSQL database; a column store; a hosted product analytics tool |
| Decision | R1: a separate PostgreSQL database, loaded by workers, with metrics as versioned SQL. No third-party trackers |
| Consequences | Full control of consent and erasure. Less ready-made analysis for product teams |
| Reversal trigger | The nightly load exceeds 2 hours or a standard report exceeds 30 seconds after tuning: move to a column store such as ClickHouse with the same event schemas |

### DEC-20 Identity

| Aspect | Decision |
| --- | --- |
| Context | One account with many contexts, guardians, delegation, consent and step-up |
| Options | A hosted identity product; self-hosted Keycloak; own module on audited libraries |
| Decision | Own IDN module with established libraries for password hashing, passkeys and OpenID Connect. SAML and SCIM (IDN-F10, R4) through a broker component behind an adapter. No self-made cryptography |
| Consequences | Full control over context and age rules, and full responsibility: independent security test before R1 and yearly |
| Reversal trigger | The security test finds structural faults, or the team cannot staff ownership: move sign-in to Keycloak and keep permissions in IDN |

### DEC-21 Hosting

| Aspect | Decision |
| --- | --- |
| Context | India first, separate accounts, small operations team, second region in the same country |
| Options | A large cloud with two Indian regions; a platform-as-a-service; Indian cloud providers; own hardware |
| Decision | Managed containers, managed PostgreSQL, storage and key service in one cloud with two Indian regions. Default: AWS, Mumbai as primary and Hyderabad as second, with a managed container service instead of Kubernetes |
| Consequences | Some lock-in in networking and access rules; application parts stay in ordinary containers |
| Reversal trigger | More than 20 separately deployed parts, or a customer needs our software in its own environment: reconsider Kubernetes. Cost or law: the exit plan in [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#15-vendor-exit) |

### DEC-22 Infrastructure and delivery

| Aspect | Decision |
| --- | --- |
| Context | Every environment must be repeatable and reviewed |
| Options | Declarative infrastructure code; cloud-specific templates; manual set-up |
| Decision | Declarative code with reviewed plans, one pipeline, signed images promoted unchanged between environments. Default: OpenTofu and the pipeline of the repository host |
| Consequences | No manual change in production except in an incident, and then it is written back the same day |
| Reversal trigger | None expected |

### DEC-23 Observability

| Aspect | Decision |
| --- | --- |
| Context | One request crosses roles, queues and providers |
| Options | A full commercial suite; open-source stack; cloud-native tools |
| Decision | OpenTelemetry in all code, so that the back end can be changed. Default: a managed back end with storage in India for logs; security logs also copied to our own storage |
| Consequences | Cost follows volume, so sampling and field rules are part of review |
| Reversal trigger | Price above the budget line for two quarters, or data location cannot be met |

### DEC-24 Mobile apps

| Aspect | Decision |
| --- | --- |
| Context | The installable web app serves until R4 |
| Options | Web only; one cross-platform code base; two native code bases |
| Decision | One cross-platform code base in R4 with the same language and contracts. Default: React Native with Expo |
| Consequences | Shared logic and tokens, separate screens. Store rules on digital sales need a PAY decision before R4 |
| Reversal trigger | Field data shows that web push, offline and install rates already meet the goals: postpone |

### DEC-25 Message delivery providers

| Aspect | Decision |
| --- | --- |
| Context | Sign-in codes and hiring notices must arrive; SMS in India needs registered senders and templates |
| Options | One provider for all channels; best provider per channel; own mail servers |
| Decision | An adapter per channel with a primary and a tested second provider for e-mail and SMS. Default e-mail: Amazon SES. SMS: an Indian provider with template registration, chosen by finance and operations. Web push directly; phone push through the platforms' services |
| Consequences | Two contracts per channel; suppression lists are ours, not the provider's |
| Reversal trigger | Delivery below the NFR target for two weeks |

### DEC-26 Repository

| Aspect | Decision |
| --- | --- |
| Context | Contract, server, client and specification change together |
| Options | One repository; one per part |
| Decision | One repository with module boundaries checked by machine. The sandbox images and controller are in it but have their own pipeline and release |
| Consequences | One change can carry a whole feature; the pipeline must build only what changed |
| Reversal trigger | An outside party must maintain one part |

### DEC-27 Configuration and flags

| Aspect | Decision |
| --- | --- |
| Context | Prices, limits, retention and regional switches change without a release and need approval |
| Options | Hosted flag service; own TRS-F07 store |
| Decision | Own store (TRS-E09, TRS-E10) with types, approval, history and a safe default in code. No personal data leaves for flag evaluation |
| Consequences | We build a small evaluation library and screens |
| Reversal trigger | Need for statistical experiments beyond simple rollout: evaluate a self-hosted tool |

### DEC-28 Further countries

| Aspect | Decision |
| --- | --- |
| Context | R5 opens countries that may require local storage |
| Options | One global database; regional copies of the whole platform ("cells") with a small global directory; per-table regional placement |
| Decision | Prepare for cells now: `region` on Account and Organization, no assumption of one database in IDs or links. Build a second cell only when a country needs it |
| Consequences | Almost no cost now. Cross-cell applications and connections will need an explicit, consented transfer |
| Reversal trigger | Counsel confirms that contract terms are enough and no country requires local storage |

## 22. Scaling path

Move to the next stage only when its trigger is measured. Percentages refer to the normal weekly peak over four weeks, after ordinary tuning.

| Stage | Shape | Trigger to move on |
| --- | --- | --- |
| 1. Start (R0, R1) | Two copies of each stateless role in different zones; one database with standby in another zone; one replica for search and reports | API CPU above 60% with autoscaling at its planned maximum, or replica lag above 5 seconds |
| 2. Separate the reads (R2) | Autoscaling per role and pool; replicas for search, public pages and reports; partitioned tables; sandbox and video scale alone | Primary CPU above 60%, or connection use above 70% through the pooler |
| 3. Take load out | Dedicated search engine; event broker; column store. Each by its own trigger (DEC-12, DEC-08, DEC-19) | One module causes over 40% of primary load |
| 4. Split data | The largest module moves to its own database cluster, still in the same application | Section 3 conditions for a separate service are met |
| 5. Split service or add cell | Extraction in the stated order, or a regional cell (DEC-28) | — |

Announced peaks (contests, drives, exams) are entered in a load calendar. The platform enlarges the warm pool and roles 30 minutes before the start, and organizers of large tests receive a confirmed start window.

## 23. Reliability patterns

| Pattern | Rule |
| --- | --- |
| Time limits | Every outside call has one. Defaults (config): database statement 5 s for requests, 60 s for jobs; call between modules 2 s; provider connect 2 s, provider answer 10 s; AI answer 30 s with streaming; whole request 15 s, except a streamed AI answer, whose endpoint allows 35 s. A caller always waits longer than the limit it calls |
| Retry | Only repeatable calls. In a request: once. Event handlers: 8 attempts from 5 seconds to 6 hours. Outside providers from a job: 5 attempts in about 1 hour |
| Circuit breaker | Per provider: opens at 50% failures over 20 calls in 60 seconds, tries again after 30 seconds (config). The feature shows its fallback |
| Bulkhead | Separate connection pools and concurrency limits per role, job pool and provider |
| Load shedding | Under pressure, refuse in this order: suggestions and analytics, AI, exports, search suggestions, public search. Sign-in, tests in progress, applications and payments are last |
| Fair use | Rate classes per person and client; job share per organization |
| Graceful stop | Stop taking work, finish within 30 seconds (jobs hand back their lease), then exit |
| Health | `live` says that the process works; `ready` says that it can reach the database. Provider failure does not make a process unready |
| Read-only mode | A switch refuses writes with a clear message while reading continues; used in database failover and restore |
| Degraded data | Screens show a missing section as failed; they never show zero or "none" for unknown |
| Load balancing | Requests go to ready instances only. Failed health checks remove an instance after 3 tries (config). An instance that stops is taken out first, then drains requests, uploads and streams. Streams and live rooms reconnect to any instance |
| Circuit states | Closed: calls pass and failures are counted. Open: calls fail at once. Half-open: one trial call every 30 seconds (integration specification RY-X); success closes it, a failure opens it again. State changes are a metric and an alert |
| Autoscaling | Web roles scale on processor use and request latency, workers on queue age, within NFR-SCAL-07. Scaling down waits for work to drain and never stops a running test or live room |
| Backpressure | Each queue has a highest depth and age. Above it, producers get 429 or 503 with `Retry-After`, or work is put off; nothing is dropped silently. Retries back off exponentially with random spread within a retry budget |

## 24. Failure modes

| Component | Failure | What people notice | Handling |
| --- | --- | --- | --- |
| Edge | Provider outage | Site unreachable | Provider status and own check from outside; documented switch of name records to a reduced direct path with basic filtering |
| Web renderer | Crash or overload | Public pages from cache; app may not start | Other copies take over; edge serves stale public pages for up to 1 hour, except records that were purged |
| API role | Bad release | Errors on some actions | Automatic stop of the rollout and return to the last version |
| Database primary | Zone or host failure | Short interruption of saving | Automatic failover to the standby; clients retry with the same idempotency key |
| Database | Data damaged by a fault | Wrong records | Writes stopped for the affected module; restore to a point in time beside production; repair by script with two-person review |
| Read replica | Lag or loss | Search and reports older than usual | Requests that need current data use the primary; searches move to another replica |
| Shared cache | Loss | Slightly slower; live hints stop | Direct reads under limits; clients poll; stricter local rate limits |
| Relay | Stopped | Actions work; follow-up steps are late | Alert on age; standby takes the lock; nothing is lost because the outbox is stored |
| Consumer | Repeated failure on one event | One record's follow-up is late | Dead letter, alert, fix and replay |
| Worker pool | Queue grows | Late notifications, exports or search | More workers; `bulk` pauses; `critical` has its own workers |
| Scheduler | Two leaders or none | Late or doubled timed work | Database lock allows one; unique job keys stop doubles; alert on missing heartbeat |
| Object storage | Region failure | Files cannot open or upload | Records stay usable; uploads are asked again later; second-region copy from R4 |
| Media pipeline | Queue or converter failure | "Processing" lasts longer | Upload is kept; retry in a fresh process; a file that fails three times is refused with a reason |
| Malware service | Unavailable | New files wait | Never skip the scan; show the waiting state |
| Sandbox | Capacity or outage | Run waits or is paused | Exam queue first; time returned in timed tests |
| Sandbox | Escape suspected | Runs paused | Stop the account, keep evidence, rebuild from code; core data is unreachable from there |
| Live rooms | Server failure | Call drops, then rejoins | Client joins another server with the same token; outside meeting link as fallback |
| Payment partner | Outage | Payment page fails | Nothing is charged twice: one attempt key per order; offer another method; access opens when the late message arrives |
| Payment message | Missing or out of order | "We are confirming your payment" | Ask the partner every 15 minutes; the state machine ignores older facts |
| E-mail or SMS provider | Outage | Code or notice late | Second provider; the screen offers another sign-in method |
| Identity provider | Outage | That sign-in button fails | Other sign-in methods; enterprise break-glass owner account |
| AI provider | Outage or refusal | Draft help missing | Second provider, then the feature without AI |
| Search index | Behind or damaged | New items missing; hidden items must not open | Owner check on opening; rebuild beside the old index |
| Permission cache | Old grant | Access slightly too long | A changed grant invalidates the entry: next request, and within 5 seconds on streams and cached decisions (access control). The 60-second entry life is only a backstop |
| Key service | Unavailable | Encrypted fields and new files fail | Data keys kept in memory for 5 minutes; features without P4 data continue |
| Configuration | Bad value | Wrong limits or a feature disappears | Typed limits on values, two-person approval, one-step return to the last value |

## 25. Key sequences

### Apply to a job (JOB-F05, INT-19, INT-20)

```mermaid
sequenceDiagram
  autonumber
  actor C as Candidate
  participant W as Web app
  participant J as JOB module
  participant P as PRO and SKL modules
  participant D as Database
  participant R as Relay and workers
  participant H as REC module
  C->>W: Review and send application
  W->>J: Submit with idempotency key
  J->>J: Check post is open, age, restriction, no active application
  J->>P: Read chosen résumé version, evidence and consent
  P-->>J: Data the person agreed to share
  J->>D: Save application, snapshot, audit and outbox in one transaction
  D-->>J: Committed
  J-->>W: 201 with status "Received"
  R->>H: JOB-V03 application submitted
  H->>D: Create candidate record once per application
  R->>C: Confirmation notice
  H->>D: Recruiter moves the stage, REC-V01 stored
  R->>J: REC-V01 stage changed
  J->>D: Update the candidate's plain status
```

A second submit with the same key returns the first answer. A second application while one is active is refused by a unique rule in the database, not only by a check. If the post closes during submission, the row lock on the post decides which came first, and the candidate gets a clear answer.

### Paid enrolment (LRN-F02, PAY-F02, INT-28)

```mermaid
sequenceDiagram
  autonumber
  actor L as Learner
  participant W as Web app
  participant Y as PAY module
  participant X as Payment partner
  participant R as Relay and workers
  participant N as LRN module
  L->>W: Choose course and pay
  W->>Y: Create order with idempotency key
  Y->>Y: Price from catalogue, tax, discount, seller split
  Y->>X: Create payment
  X-->>Y: Payment reference
  Y-->>W: Open partner page
  L->>X: Pay
  X-->>W: Return to site
  W->>Y: Read order state
  Y-->>W: "Confirming"
  X->>Y: Signed message, payment captured
  Y->>Y: Verify, store once, check amount and currency
  Y->>Y: Order paid, ledger and entitlement in one transaction
  R->>N: PAY-V01 order paid
  N->>N: Create enrolment once per order line
  R->>W: Hint, then page shows the course
  alt Seat or course no longer available
    N->>Y: Ask for full refund
    Y->>X: Refund and reverse split
  end
```

### Run code (ASM-F02, ASM-F03)

```mermaid
sequenceDiagram
  autonumber
  actor T as Person
  participant A as ASM module
  participant Q as Run queue
  participant K as Run controller
  participant V as Micro virtual machine
  T->>A: Run with source and language
  A->>A: Check limits and attempt state, save source
  A->>Q: Create execution job
  A-->>T: 202 with operation ID
  K->>Q: Ask for work by priority
  Q-->>K: Random run ID, source, inputs, limits
  K->>V: Take a warm machine and start
  V-->>K: Output, exit state, time and memory
  K->>V: Destroy
  K->>A: Signed result
  A->>A: Compare with expected output, store result once
  A-->>T: Hint, then result
  alt No result before the lease ends
    A->>Q: Queue again, at most 2 more times
    A-->>T: "The run could not finish. It did not count"
  end
```

### Erase an account (IDN-F08, INT-36)

```mermaid
sequenceDiagram
  autonumber
  actor U as Person
  participant I as IDN module
  participant R as Relay and workers
  participant D as Every other domain
  participant S as Erasure register
  U->>I: Ask for deletion, confirm with second factor
  I->>D: Ask what blocks deletion
  D-->>I: Open contracts, payouts, sole ownership, holds
  I-->>U: What is removed, what stays and why
  U->>I: Confirm
  I->>I: Create data request, end sessions, restrict account
  R->>D: IDN-V03 deletion requested
  D->>D: Hide public data, stop processing
  Note over U,I: Cooling-off period, the person can cancel
  I->>S: Record account ID and time
  I->>I: Erase contact details and sign-in data
  R->>D: IDN-V04 account erased
  D->>D: Erase, anonymize or keep by rule
  D-->>I: Result per entity group
  I->>I: Close request when all domains have answered
  I-->>U: Final notice sent to the address held only for this purpose
```

The [data architecture](DATA_ARCHITECTURE.md#14-erasure) defines the steps, time limits and proof.

## 26. Product-specific integration invariants

The domain and integration specifications own individual records and contracts. This section makes their cross-cutting engineering consequences explicit for TalentSphere's actual product areas. It adds no new product feature or technology mandate.

| Product flow | Domain owners | Required architecture behaviour | Verification reference |
| --- | --- | --- | --- |
| Published course catalogue and learner progress | LRN; PLT search and delivery; IDN/ORG context | Cache only published, audience-safe catalogue data under §11 rules. Learner progress, private enrolment state, assessment attempts and entitlements are account- and, where applicable, tenant-scoped. Never reuse a shared cache entry for another person. Catalogue filters and learner history use bounded, indexed, cursor-paged reads owned by the relevant domain; no cross-domain table joins. | NFR-PERF-07, NFR-PERF-21, CTL-21/22; TSP-01 |
| Learning completion and assessed work | LRN, ASM, SKL, CRD | LRN owns learning progress, ASM owns attempt state and SKL owns evidence. A UI must not present a completion or credential as confirmed until the owning domain has committed the required state and the relevant integration has been accepted. Replayed or stale events cannot create duplicate progress, certificates or evidence. | INT-04/05/07/10; E2E-05/06; TSP-03 |
| Paid enrolment and entitlement | PAY, LRN, PLT notifications | PAY owns payment and ledger state. LRN grants or removes course entitlement only from the verified, idempotently processed payment/refund outcome defined by INT-28. A pending, timed-out, duplicate, out-of-order or invalidly signed callback cannot grant duplicate access or duplicate money movement. | INT-28/49; CTL-19; NFR-REL-02; E2E-05; TSP-02 |
| Course content and learner submissions | PLT, LRN, ASM | Course images, lesson media, learning materials and assignment files use the common purpose-specific upload pipeline in §12. Files stay quarantined until clean; each download is authorized by the owning domain and audience. Scanner or converter failure never makes a file usable. | CTL-15/16/67/68/69; E2E-05/06; TSP-04 |
| Hiring and candidate evidence | JOB, REC, SKL, PRO, ORG | Candidate discovery respects consent and visibility at query and read time. A hiring decision uses a dated snapshot with source references; evidence revocation and permission changes propagate under the established freshness targets. Organization access is scoped by org, unit, role and purpose. | INT-03/13/19/20; CTL-08/09/21/22/24; NFR-INT-02/03; E2E-03; TSP-05 |
| Organization, campus and instructor access | ORG, CAM, LRN, ASM, REC | Every organization-owned record has its tenant key and is protected by forced RLS plus server-side permission and scope checks. An organization administrator does not gain learner, candidate, assessment or scorecard access merely by being an administrator; grants are explicit and audited. | Access Control §§5–11; CTL-08/09/21/24; E2E-02/09/12; TSP-05 |
| Notifications, reports and asynchronous work | PLT, MSG and the initiating domain | Domains publish committed facts through the outbox and use registered handlers. Workers are idempotent, leased, bounded by timeout/retry policy and observable by request/event ID. Notification delivery failure does not roll back a committed enrolment, assessment or application; the user sees a truthful pending/failure state where delivery is relevant. | API Specification §§8/11; System Architecture §§9/10/15/23; NFR-REL-02/03; TSP-02/03 |
| Analytics and aggregate reporting | PLT analytics; owning source domains | Read models are derived from source-owned events or approved views. Reports apply the privacy floor, suppression and anti-differencing rules in NFR-PRIV-06. Analytics do not become an alternate authority for access, progress, payment or hiring decisions, and sensitive payloads are not copied into logs or metric labels. | Data Architecture §10; Security §§7/8.17; NFR-PRIV-06; NFR-OBS-05; TSP-07 |

### 26.1 Product workload profiles

Capacity is not defined by invented user counts. Before each release, the owner records the expected peak and burst profile, the test data volume, the concurrency mix and the cost ceiling. The load profile must include, when those capabilities are in the release:

1. Simultaneous course-catalogue browsing and course-page reads.
2. Concurrent lesson starts and media delivery, including weak-network clients.
3. A synchronized assessment start, autosave and submission burst, with reconnect and retry traffic.
4. Job search, candidate search, application submission and recruiter pipeline changes.
5. Organization/campus imports and report generation.
6. Payment callbacks, notification fan-out and recovery after a provider interruption.

Every profile is tested at the NFR's three-times stated peak. Preserve priority for in-progress assessments, payment correctness, sign-in and application submission during overload; shed lower-priority suggestions, analytics and optional AI first as §23 specifies. No profile is passed merely because average throughput is high: p95/p99 latency, error rates, queue age, data correctness, tenant isolation and recovery must all meet their owning requirements.

### 26.2 Cross-domain data and failure rules

- Keep one writer per entity. A read model is explicitly stale-able, carries source version and event identity, and is never treated as the authority for a consequential decision.
- Use set-based reads, fixed query counts and measured indexes for catalogues, enrolments, progress, assessment attempts, candidate pipelines and analytics. Add an index only for an identified query and validate its write/storage cost.
- All state-changing payment, enrolment, assessment-submit, application and bulk-import operations define idempotency and concurrency behaviour before implementation.
- A lost acknowledgement is not proof of failure. The client checks the authoritative operation state before offering a repeat action, and repeats with the same key where the API contract requires it.
- A provider outage must not turn a missing value into zero, a pending operation into success, or a failed delivery into a failed business transaction.
- Every cross-domain flow has an owner, contract, permission and consent check, audit expectation, timeout, retry class, reconciliation path and failure-state test in the integration specification.

