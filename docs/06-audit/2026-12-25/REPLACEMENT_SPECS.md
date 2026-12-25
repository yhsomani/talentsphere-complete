# Replacement Specifications (deltas with measurable acceptance)

These deltas replace the cited sections; untouched blueprint text stands. Status per item in traceability. No vendor endorsed; defaults need proof gates.

## 1. Charter / BRD / PRD deltas

**Charter (new, one page, in SSOT):** Problem: early-career hiring runs on proxies (college/employer brand) because checked evidence is scarce and non-portable. Wedge: one micro-cluster where employers change decisions because of a defined evidence bundle (AS-B01) and pay for saved work (AS-B06). Non-goals until gates pass: minors, held funds, enterprise, social/community, course marketplace, new countries. Stop rule: AS-B01 fail → build does not start / pivot per OD-A10. Never-sold list unchanged.

**BRD deltas:** §3 provisional numeric targets before pilot (labelled provisional); §6.1 micro-cluster definition (BUS-001) + ICP/anti-personas; §14 add employer minutes saved, candidate minutes per outcome, 90-day hire retention where obtainable; §17 pre-register each AS test (sample source incl. non-founder-known, threshold, decision triggered, borderline handling); §§15/16/19/20 → links; §20 legal re-dated, counsel status explicit. Acceptance: R1 gate table (BM-02/03/06/22 + AS-B01…06) with numbers + decider exists before pilot spend.

**PRD deltas:** §4 audience table gains first-release column (18+ until R3 everywhere); §5 catalogue status replaces release-only planning; §6 → principles + links; §8 R1 promise states evidence levels available (PRD-002), R2+ as options with re-entry evidence; §10 acceptance links to generated traceability. Acceptance: no R1 claim traces to R2+ feature; minors audit clean.

## 2. Feature catalog triage

| Triage | Domains/features | Condition to move |
|---|---|---|
| **Keep (R0/R1 committed candidates)** | IDN, ORG, PRO (import-first), SKL/evidence bundle, JOB, REC, TRS-minimal, PLT-kernel; messaging only if loop needs it; search/notifications/files kernel | Fits team/budget cap (OD-A01); each with acceptance + verification |
| **Demote to option (outline only)** | ASM thin work-sample (concierge first), CRD wallet/issuing, LRN partner/import, PAY single stream, CAR goals, PRJ structured projects | Re-entry evidence named per feature; owner + budget |
| **Cut from navigation/plans until gate** | SOC, COM, EVT, VEN, FRL, CAM, MNT, enterprise ORG, Plus, promotion, course marketplace, CRDT editor, live rooms, native apps | Paying/validated workflow + funded fixed costs + fresh owner approval |

R1 feature budget is a hard cap: adding a feature removes one. Deferred = no schema/API/event consumer/screen.

## 3. Architecture delta

Keep modular monolith, PostgreSQL system of record, outbox, one-writer, RLS, snapshots. Deltas: domain tiers (ARC-001); PLT split Kernel/Discovery/Comms/Intelligence/Integrations, TRS split Audit-Config/Safety-Support, separate queues/SLOs, no new services (ARC-002); interface contract per synchronous edge, three kernel callback points with startup completeness check, remove in-process timeout fiction (ARC-004); minimal topology (ARC-005); list contracts (ARC-006); normalize filterable/joined/constrained/revoked-by-ID attributes, JSON only frozen snapshots/opaque drafts with schema version, partial unique indexes, slug scope/history, canonical hash (ARC-007); event subject-version/correlation/system-consumer auth/schema registry/replay classes, orchestrated sagas for money/hiring/erasure (ARC-008); named API schemas + generated OpenAPI diff (ARC-009).

```mermaid
flowchart LR
  subgraph Active["R0/R1 active (one deployable)"]
    IDN[IDN] --- ORG[ORG] --- PRO[PRO] --- SKL[SKL evidence]
    JOB[JOB] --- REC[REC] --- TRS[TRS-minimal]
    PLTK[PLT-Kernel: outbox/files] --- PLTD[PLT-Discovery: search]
    PLTC[PLT-Comms: notifications]
  end
  PG[(PostgreSQL primary + standby<br/>records, outbox, jobs, search)]
  OBJ[(Object storage)]
  Active --> PG
  Active --> OBJ
  Deferred["Options: ASM CRD LRN PAY CAR PRJ<br/>Excluded: SOC COM EVT VEN FRL CAM enterprise<br/>no schema / API / event consumer"] -. gate evidence .-> Active
  Replica[Read replica] -. trigger only .-> PG
  Cache[Shared cache] -. trigger only .-> Active
  Analytics[Analytics DB] -. trigger only .-> PG
```

```mermaid
sequenceDiagram
  participant C as Candidate
  participant E as Employer (verified org)
  participant S as TalentSphere R1
  E->>S: Post with pay band, named contact (demand first)
  C->>S: Import proof, confirm per-section share
  C->>S: Evidence bundle (work sample + verification)
  S->>E: Application snapshot (levels labelled, unknowns shown)
  E->>S: Named human decision + reason (every applicant answered)
  S->>C: Status + reason; record stays candidate-owned/portable
  Note over S: Payment never changes evidence, fit, or reviews (GEN-B14)
```

Acceptance: dependency graph acyclic; search backlog drill does not delay security notifications; query count constant across page sizes 1/25/100; missing handler fails startup; contract tests for partial failure.

## 4. NFR / performance delta

Signed load statement before R1 sign-off (PERF-001): active users, peak concurrency, req/s by journey, largest tenant/pipeline, volumes, burst profile, cost ceiling. Per-journey budgets (p50/p95/p99, DB queries/time, payload, queue age, error rate, cost/1k journeys); universal 300/600 ms only simple CRUD. Search-as-product (PERF-002): index per filter family, capped totals, snapshot relevance cursor, promoted slots separate, one hiding SLA measured commit→absence incl. replica lag, 200-query judged set incl. Hindi/transliteration before R1. Two worker pools (critical/default) with concurrency/connection budgets, per-tenant caps, queue-age SLOs, jittered schedules, bounded alert matching. Capacity appendix: connection math sums, import rows/sec, autoscaling numeric triggers from load test, version-based read-after-write (not magic 10 s). Surface tiering: SSR public + signed-in app + SSE/polling; bundle/LCP budgets pipeline-enforced for public routes; field p75 only with minimum sample/segmentation. Heavy subsystems (code/media/AI) unit models before their release: burst, service time, concurrency, queue SLO, cost/1k, degradation order.
Acceptance: load test 1×/3× + burst on minimum topology; hiding synthetic zero breaches; heavy-tenant test cannot breach others' p95.

## 5. Security & privacy delta

Assurance matrix (SEC-002): derive required factor class from ACCESS sensitivity; phishing-resistant factor for every Sens.3/4-capable role; SMS sign-in only low-sensitivity, never step-up/recovery Sens.4; recovery combinations enumerated + cooling-off + notify-all. Sessions risk-tiered; step-up action+target bound. Break-glass self-grant; toxic-combination deny-list; Sens.4 excluded from custom roles absent owner+step-up+second person; delegation ≤30 d, external ≤90 d renewable. Isolation invariant register (SEC-003). File converter isolation = sandbox class; link revocation via version counter; identity-doc manual path default-off. Payment state machine, dual-secret rotation, connect-to-validated-IP, PCI scope blocking (SEC-006). Key inventory + restore-decrypt (SEC-007). Privacy (PRIV-001/002): per-flow controller/processor + lawful-basis register PROPOSED until counsel signs; erasure clock end-to-end incl. backups/processors/search/AI with date given to person; analytics differencing controls beyond k≥10 for pay/outcome; minors off until OD-A14; AI candidate-side, eval gates, injection corpus, appeal SLI. Abuse limits sized with surge exceptions + appeal SLA.
Acceptance: generated Sens.4 denial tests; planted-leak fails pipeline; webhook chaos (replay/reorder/forge/rebind/refund-after-payout) passes; erasure proof-by-search incl. restored backup. *No claim of security/compliance without implementation evidence and counsel/assessor sign-off.*

## 6. Reliability & operations delta

SLO register with status per objective (REL-001); good-event = success + latency; tenant/protected-window slicing; platform-caused 4xx counted bad. Recovery budget per store (DB/files/queues/search/providers/DNS/keys) summing to RTO, declare deadline inside it, RPO per store (REL-004). Backup/erasure/legal-hold one timeline; restore drill asserts erased absent + held present + ledger/audit intact. Counsel clock table; supplier ≤4 h notice for P3/P4 processors; pre-drafted notices; weekend game day blocking for R1. Canary minimum-sample + synthetic gates; safety-flag kill precedence; post-release invariant checks. Page-only-on-harm alerting with pages/week + action-rate budget. Log retention justification; keyed-hash IDs in non-security logs; planted-secret scan release-blocking.
Acceptance: timed drill incl. keys/files/search/webhook catch-up/comms; single-tenant synthetic outage alerts; rollback ≤10 min incl. contract-step scenario.

## 7. UX & accessibility delta

Per-release destination/depth budget counting header; defer spaces without paying users; task findability at depth 3 (≥30/audience, pre-registered pass, remediation if <80%). One visually dominant action. Screen×state matrix, no blank R1 cells. Offline decision table per action class; shared-device mode at sign-in/after inactivity, default no sensitive local persistence. Validation timing per field class; no mandatory prose minimum >20 chars without justification. Single small-screen chrome spec; adopt 320 px; compact density touch-gated. Accessibility exception register (surface/criterion/group/equal way/expiry); captions for all recorded speech (resolve 60 s contradiction); Hindi live-caption fallback named; shortcut registry + disable-all + AT-conflict check; undo ≥30 s or persistent for destructive-adjacent; delete particle feedback; focus target per navigation type. Launch-language decision recorded with exclusion impact; readability by task-based comprehension. Five–seven evidenced journeys with prototype tests before build; failure variants (interruption, wrong context, shared device, assisted use).
Acceptance: 320 px + 200% text + keyboard-open evidence for core screens; independent a11y audit scoped to exception register; seriousness-4 stops release via gate checklist.

## 8. Testing delta

Generated traceability + orphan gate (QA-001); risk-tiered criteria (security/privacy/money get negative + boundary; config values get range + authority). Tiered gates (QA-002): R1 = core E2E, tenant isolation, a11y primary matrix on core journeys, restore/rollback rehearsed; suite runtime/flake budgets; named owners; waiver register. Oracles + thresholds + fixture owners named per TSP/TSC set before feature release; AI/fairness thresholds pre-registered with stop-rules; seeded-defect checks prove money/tenant oracles can fail. Single severity crosswalk; UX ethical review (§10.1) and Hindi gate as release lines. Synthetic-data factory spec (generation/refresh/drift); restore tied to release train; test-account exclusion test. Risk-tiered code review; one merge rule; UX/a11y reviewer for screen changes; override log.
Acceptance: zero orphan R1 criteria or waived; gate metrics reported; breach triggers scope cut, not silent skipping.

## 9. Decision matrices for significant solutions

Scoring is judgement (H/M/L), not evidence; used to expose trade-offs, not to manufacture precision.

| Option | Suitability | Complexity | Security | Performance | Reliability | Maintainability | Effort | Ops cost | Vendor dep. | Flexibility |
|---|---|---|---|---|---|---|---|---|---|---|
| Modular monolith (chosen) | H | M | H | M | H | H | M | L | L | H |
| Microservices per domain | M | H | M | M | M | L | H | H | M | M |
| PostgreSQL search first (chosen) | M | L | H | M | H | H | L | L | L | M |
| Search cluster now | H | H | M | H | M | M | H | H | M | M |
| Concierge bundle (chosen) | H | L | M | — | M | H | L | M (human) | L | H |
| Full ASM in R1 | H | H | M | M | M | M | H | H | M | M |
| Partner assessment | M | M | M | M | M | M | L | M | H | L |
| Manual pilot invoicing (chosen) | H | L | H | — | H | H | L | L | L | H |
| Build PAY for pilot | M | H | M | M | M | M | H | M | H | M |
| Generated indexes (chosen) | H | M | H | — | H | H | M | L | L | H |
| Hand-sync corpus | L | H | M | — | L | L | H | M | L | L |

## 10. Acceptance criteria index (measurable, by requirement)

BUS-001 density per role + source/hours logged · BUS-003 paid cohort + BM-30 · PRD-001 not-now list inferable · PRD-002 every R1 claim traces ≤R1 · FUN-002 employer minutes reported · ARC-001 no deferred contract · ARC-004 query budget at max page · ARC-005 3× load on minimum topology · PERF-001 signed load statement · PERF-002 hiding zero breaches incl. lag · SEC-002 Sens.4 denial tests · SEC-003 planted leak fails pipeline · SEC-006 webhook chaos + reconciliation zero · PRIV-001 erasure proof incl. restored backup · REL-004 timed drill within per-store budget · UX-002 no blank R1 state cells · QA-001 zero orphan R1 criteria · OPS-001 acceptance ID cited identically in SSOT/PRD/AGENTS.
