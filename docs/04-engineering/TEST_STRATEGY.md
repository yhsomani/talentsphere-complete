# Test strategy

This file owns how requirements are verified: levels, environments, data, gates, and the scenario sets that every feature and integration must cover. Tests for a feature (`LRN-F03.T1`) are listed beside its acceptance criteria in the [feature specifications](../features/README.md); tests for an integration (`INT-04.T1`) in the [integration specification](../02-architecture/INTEGRATION_SPECIFICATION.md); tests for shared behaviour (`FR-01.T1`) in the [functional requirements](../01-product/FRD.md). Tests that exist are in `tests/`; a listed test ID does not mean that the test exists. Results are never recorded in this blueprint.

## 1. Principles

1. Every requirement has a named way to verify it. A requirement that cannot be verified is rewritten.
2. Test the rule at the lowest level that can prove it, and the outcome for the person at the highest level that needs it.
3. The failure path is part of the feature. A feature with only a passing happy path is unfinished.
4. A test names the criterion it proves. Coverage of lines is a hint, coverage of criteria is the measure.
5. A test that fails now and then is a defect. It is fixed or removed from the gate within 5 working days with an owner. It is never re-run until it passes.
6. People find what scripts cannot: usability, tone, fairness, accessibility with real tools.

## 2. Levels

| Level | Proves | Uses | Runs |
| --- | --- | --- | --- |
| Unit | Rules, calculations, state transitions, permission decisions | No network, clock controlled | Every change |
| Property | Invariants over many generated inputs: ledger balance, ranking order, schedule overlap, cursor paging | No network | Every change |
| Database | Constraints, tenant isolation policies, transactions, locks, queries at volume, migrations | A real database of the production version | Every change that touches data |
| Integration (domain) | One domain with its real storage and outbox | Real database; other domains behind their contract | Every change |
| Contract | API matches OpenAPI; event payloads match schemas; adapters match provider sandboxes | Recorded and live sandbox | Every change; live nightly |
| API | Access, validation, errors, idempotency, paging, limits of each operation | Running service | Every change |
| UI component | Component states, keyboard, names and roles | Isolated renderer | Every change |
| End to end | A journey across domains as a person experiences it | Full stack with provider sandboxes | Core journeys on every merge; all nightly |
| Cross-domain | Each of INT-01 to INT-62, with failure and replay | Full stack with fault injection | Nightly |
| Security | Controls in the security specification | Static, dependency, dynamic, manual | Every change; manual before R1 and each later release |
| Performance | Targets in NFR | Production-like environment and data volume | Weekly and before a release |
| Reliability | Behaviour when parts fail | Fault injection | Monthly and before a release |
| Accessibility | WCAG 2.2 AA and real use | Automated rules, keyboard, screen readers, users with disabilities | Every change; manual for each feature; users for each release |
| Migration | Data survives a change and can go forward with the old version still running | Copy of production shape with synthetic data | Each data change |
| Recovery | Restore, replay and failover | Separate environment | Quarterly |
| Fairness | Computed fit and screening questions do not disadvantage groups | Synthetic and consented data, reviewed by people | Before release of the feature, then twice a year |
| Exploratory and usability | Whether people succeed and understand | People from the target group | Each release |

## 3. What each kind of feature must cover

A feature specification lists its own tests. The author checks the list against these sets and leaves one out only with a reason.

| Set | Scenarios |
| --- | --- |
| TSC-01 Standard | Main flow with typical data; result visible to every party; audit and event written |
| TSC-02 Alternative | Each alternative flow; leaving and returning; other language; small screen |
| TSC-03 Invalid input | Each field at, below and above its limit; wrong type; unknown field; script and markup; emoji, Devanagari, right-to-left text; oversized body |
| TSC-04 Missing information | Each required field absent; optional all absent; a referenced record gone |
| TSC-05 Unauthorized | No session; wrong context; missing permission; other tenant; other person's record; expired delegation; restricted account; under 18 |
| TSC-06 Duplicate | Double click; repeated request with the same key; same key, other body; same event twice; two tabs |
| TSC-07 Concurrency | Two people edit; last seat, last slot, last coupon; cancel while paying; withdraw while a recruiter moves |
| TSC-08 External failure | Provider refuses, times out, answers late, answers twice, sends in the wrong order, sends a false signature |
| TSC-09 Partial failure | Crash after commit and before publish; one consumer fails; one of many items in a bulk action fails |
| TSC-10 Retry | Retry succeeds without a second effect; retry ends in the dead-letter store; replay after a fix |
| TSC-11 Consistency | Copies match their source after a change, a missed event and a rebuild |
| TSC-12 Deletion | Record removed; account erased; under legal hold; shown to others who hold a snapshot |
| TSC-13 Recovery | Session lost in the middle; draft recovered; data restored to a point in time |
| TSC-14 Time | Daylight-saving change; end of month; leap day; clock difference; expiry at the exact second |
| TSC-15 Consent | Never given; withdrawn in the middle; guardian withdraws |
| TSC-16 Entitlement | Below, at and above the limit; downgrade while over; plan expired |

## 4. Core journeys that gate every release

| Test | Journey | From release | Includes |
| --- | --- | --- | --- |
| E2E-01 | Register, verify, secure the account, export data, delete, confirm that nothing remains | R0 | Recovery; deletion stopped within the grace period |
| E2E-02 | Create an organization, verify it, invite a colleague, remove them | R1 | Last owner; expired invitation |
| E2E-03 | UJ-03 and UJ-14: build a profile, add verified evidence, apply; recruiter reviews, interviews, offers; candidate accepts | R1 | Withdrawal; rejection with reason; job closed with open applications |
| E2E-04 | Report a job, moderate, notify, appeal, reverse | R1 | Conflict of interest |
| E2E-05 | Buy a course, learn, submit graded work, get a certificate, verify it publicly | R2 | Failed payment; refund removes access |
| E2E-06 | Take a coding test with a broken connection, get evaluated, see evidence and use it in an application | R2 | Sandbox failure; voided attempt |
| E2E-07 | Instructor creates, submits, publishes, sells and is paid | R2 | Review sends it back; payout fails |
| E2E-08 | Revoke a credential and watch every surface | R2 | Open application is flagged |
| E2E-09 | Placement season: import students, drive, rounds, slots, offers, report | R3 | Import errors; one-offer rule; appeal |
| E2E-10 | Book, pay, meet and review a mentor | R3 | Mentor does not appear |
| E2E-11 | Minor with guardian: join, learn, limits hold, turn 18, in a test country where CAM-F10 is on | R3 | Guardian withdraws consent |
| E2E-12 | Enterprise sign-in, directory sync, unit permissions, assigned training, leaver | R4 | Sync replay; person keeps their own account |
| E2E-13 | Freelance contract with two milestones, one disputed | R5 | Partial release; books balance |

## 5. Particular subjects

### Tenant isolation

A generated set calls every organization operation with a valid user of another organization, and with a member who lacks the permission. It uses the OpenAPI document, so a new operation is covered when it is added. A second set queries the database with each role to prove the second line of defence. Any leak blocks the release.

### Money

- Property tests: for every sequence of order, payment, refund, dispute, commission and payout, debits equal credits and no balance changes without an entry.
- Provider messages are replayed late, twice, out of order and with false signatures.
- Rounding is tested for each currency and tax case with examples agreed with finance.
- Reconciliation is tested with planted differences, and it must find each one.

### Untrusted code

An escape suite runs before each change to the sandbox and monthly: network access, reading other jobs, fork and memory exhaustion, long output, time manipulation, symbolic links, known kernel and runtime weaknesses, reading hidden tests. The sandbox passes only when each attempt is contained, reported and leaves nothing behind. An outside specialist tests it before R2.

### Assessment integrity

The server's clock decides. Tests change the client clock, reload, reconnect, open two devices, submit after the end, and ask AI features for help from another page during a restricted attempt.

### AI features

| Check | Method |
| --- | --- |
| Quality | A reviewed evaluation set for each use, with a threshold agreed before release |
| Safety | Prompt injection through résumés, posts, files and web pages; requests for protected data; harmful advice |
| Fairness | Paired inputs that differ only in a name, gender signal, college or region |
| Control | No use records a consequential change without a person's action |
| Failure | Provider down, slow, over budget, or returns an invalid shape: the way without AI still works |
| Regression | The set runs again when a model, prompt or policy changes |

### Search and recommendations

A judged query set for each language, zero-result rate, freshness after a change, and access filtering: a private item must never appear in results, counts, suggestions or cached pages.

### Accessibility

Automated rules catch only part of the problems. Each feature is used once by keyboard only, once at 400% zoom, and once with each screen reader in the [test matrix](../03-experience/ACCESSIBILITY.md). A blocking problem for one group blocks the release.

### Production-readiness behaviour

| Behaviour | Conditions | Passes when |
| --- | --- | --- |
| Cache | A source changes; the cache is emptied; many callers miss one key at once | No stale restricted data, no personal answer from a shared cache, the source is not overloaded |
| Optimistic change (PAT-29) | The server refuses or times out | The earlier state returns, with a message and a way to try again |
| Undo (PAT-09) | Undo succeeds, fails and comes too late | The shown state matches the stored state in each case |
| Error boundary | A part of a page throws while drawing | The rest of the page works, the part offers retry, the error is reported without personal data |
| Trust rules (GEN-B55 to GEN-B58) | Before each release with a changed public text | Each name, logo, claim and commitment shown has its recorded permission or proof |
| Honest choice (UX specification §10) | Sign-up, purchase, cancellation, consent | No false urgency, nothing pre-selected, refusing is as easy as accepting |
| Marketing consent | Consent never given, given, withdrawn; unsubscribe from an old message | No marketing message without current consent; an old link still unsubscribes |

### Migration

Each data change is tested in the order used in production: expand, deploy, backfill, switch, contract. At each step the previous version of the application must still work, and stopping must be safe.

Every SQL migration also needs meaningful static regression coverage in `tests/unit/**/*.test.ts`. The test must reference the exact migration filename and assert the migration's important safety and behavior properties (for example, table/view targets, RLS and grants, constraints, privilege boundaries, version guards, or non-destructive behavior, as applicable). The migration inventory test must scan all unit-test files recursively so a dedicated migration test in a separate file is counted; do not limit discovery to `database-migrations.test.ts` or satisfy the inventory with a filename-only assertion. For each migration change, run `pnpm test:unit` and validate execution against a disposable PostgreSQL database using the existing migration/test workflow. Static SQL assertions do not replace execution tests, and no validation may target production or hosted Supabase.

### Product-specific cross-domain scenarios

The following scenarios bind the product examples to the shared standards. They supplement, and do not replace, feature-level tests and the E2E journeys above. A scenario passes only when every expected result and pass criterion is met on the stated conditions.

| ID | Behaviour verified | Expected result | Test conditions | Pass criteria |
| --- | --- | --- | --- | --- |
| TSP-01 | Published course catalogue and learner-progress cache isolation | Public catalogue data may be shared only within its public cache class; personal progress, enrolment, attempts and entitlements never appear for another account or tenant. A committed progress change is reflected within its owning freshness target. | Two learners and two organizations use the same published course; warm shared and process caches; change progress, revoke access, switch context and retry with reordered responses. | Zero cross-account/tenant disclosures; no private response at the edge; all access/status changes meet their zero-staleness requirement; catalogue and progress queries meet NFR latency and query-count targets. |
| TSP-02 | Paid course enrolment and entitlement | Only a valid, confirmed provider outcome produces one ledger effect and one matching entitlement. Duplicate or late callbacks do not duplicate a charge, refund or enrolment. | Success, pending, timeout, invalid signature, duplicate, delayed, out-of-order and replayed callbacks; concurrent checkout attempts; provider unavailable during callback processing. | Ledger invariants hold; at most one effect per idempotency key/provider event; no entitlement before confirmed payment; refunds and reversals follow INT-28; pending state remains truthful. |
| TSP-03 | Learning progress and assessment submission | A confirmed answer or progress update survives retry/reconnect; an unacknowledged or failed submission is never shown as complete; duplicate submissions do not create duplicate attempts or evidence. | Drop connection before and after commit, lose acknowledgement, replay same key, submit from two tabs/devices, alter client clock, submit at the deadline and reload while autosave is pending. | No acknowledged answer is lost; each accepted mutation has one effect; server time and attempt rules prevail; course completion/evidence changes only after the owning domains accept the state. |
| TSP-04 | Course material and assignment upload safety | Course images, learning materials, lesson media and assignment files remain inaccessible until inspection completes and are served only to the authorized audience. | Wrong content type, polyglot, malware test file, excessive size/pixels, malformed media, scanner/converter timeout, expired link, cross-account and cross-tenant identifier substitution. | No unscanned or infected file is delivered; scanner outage leaves the item quarantined; refusals are audited; a private file cannot be fetched by an unrelated account or tenant. |
| TSP-05 | Instructor, recruiter and organization authorization | Every operation is denied unless the active context, tenant, relationship, role, scope, purpose and consent permit it. | Matrix of learner, instructor, recruiter, placement officer, unit administrator, organization administrator and staff contexts across two tenants; stale grants, removed members and direct API calls. | Zero cross-tenant reads/writes; no privilege gained by UI visibility or organization ownership alone; revoked grants meet CTL-24 and NFR-SEC-04; all denials are safe and auditable. |
| TSP-06 | Concurrent learning, assessments and hiring workload | Under the approved release workload, performance, availability and reliability targets hold without data loss or tenant starvation. | Run concurrent catalogue browsing, lesson starts, media requests, assessment starts/submissions, job searches, applications and notification fan-out at the owner-approved peak and three-times peak; inject one provider and one worker failure. | Every applicable NFR-PERF, NFR-SCAL, NFR-REL and NFR-AVL target passes; no confirmed progress/application/payment is lost or duplicated; queue age and recovery remain within their owning limits; lower-priority work is shed before protected journeys. |
| TSP-07 | Analytics and reporting privacy | Aggregate reporting respects purpose, tenant scope, suppression and anti-differencing protections; analytics never becomes an alternate source of truth. | Cohorts below and above the NFR privacy floor, repeated filter combinations, deleted/restricted people, role changes and delayed source events. | Groups below the threshold and derivable comparisons are suppressed; no restricted person is re-identified; report values reconcile to source records; sensitive values do not enter logs, traces or metric labels. |

## 6. Environments and data

| Environment | Purpose | Data | Providers |
| --- | --- | --- | --- |
| Local | Development | Small synthetic set | Fakes |
| Change preview | Review of one change | Synthetic, removed with the change | Fakes |
| Integration | Merged work, nightly suites | Synthetic at medium volume | Sandboxes |
| Staging | Release rehearsal, performance, recovery | Synthetic at production volume and shape | Sandboxes |
| Production | Real use | Real; test accounts are marked and excluded from measures | Real |

Real personal data never leaves production. Synthetic data covers names and addresses from several regions and scripts, long and single names, old and incomplete records, and people with several capabilities and organizations.

## 7. Gates

| Gate | Condition |
| --- | --- |
| Merge | Unit, property, database, integration, contract, API and component suites pass; static and dependency checks have no new high finding; new criteria have tests; a person other than the author has reviewed |
| Deploy to staging | Core journeys pass on the merged build |
| Release | All journeys of the release pass on the exact build; performance within NFR; no open defect of severity 1 or 2; accessibility review done; security conditions for that release met; restore rehearsed in the last quarter; rollback rehearsed |
| Widen exposure | Error rate, latency and guardrail measures stay within limits for the watch period |

| Defect severity | Meaning | Rule |
| --- | --- | --- |
| 1 | Data exposed or lost, money wrong, safety risk, core journey impossible | Stop the release; act now |
| 2 | Core journey blocked for a group, wrong decision shown, serious accessibility barrier | Blocks the release |
| 3 | Feature impaired with a workaround | Planned with a date |
| 4 | Small visual or wording fault | Backlog |

## 8. Requirement to verification method

| Requirement type | Main method | Also |
| --- | --- | --- |
| Feature requirement `.R` | The test paired with its criterion | Set TSC-01 to TSC-16 |
| Domain or general rule `-B` | Unit or property test that names the rule | API test when a person can break it |
| Permission | Generated access suite | Unit tests of the decision order |
| Entity rule | Database test | Migration test |
| API operation `-P` | Contract and API tests | Tenant suite |
| Event `-V` | Schema test at the producer, handler test at each consumer | Replay test |
| Integration `INT` | Cross-domain test with failure | Reconciliation check in production |
| Screen `-S` | Component and journey tests | Manual accessibility and language review |
| NFR | The method in its row | Monitoring in production |
| Journey `UJ` | End-to-end test | Usability session |

## 9. Responsibilities

| Role | Duty |
| --- | --- |
| Product owner of the domain | Criteria are testable; accepts the feature |
| Engineer | Writes the tests with the change |
| Quality lead | Owns this strategy, journeys, environments, and the stability of the suites |
| Security lead | Security and sandbox tests; outside tests |
| Designer | Usability and accessibility sessions |
| Domain expert (finance, legal, education, hiring) | Agrees examples for money, consent, grading and hiring |

## 10. Measures

Criteria with a passing test; defects that reached people, by severity and by the level that should have caught them; time from change to result; unstable tests and their age; time to detect and to restore. Counts of tests are not a measure.
