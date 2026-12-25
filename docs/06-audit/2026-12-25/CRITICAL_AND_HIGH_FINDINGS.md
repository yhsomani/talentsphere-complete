# Critical and High Findings (consolidated, deduplicated)

89 raw findings (PB 17, RG 15, ARC/PERF 17, F04 24, UXQ 16) deduplicate to **38: 8 Critical, 20 High, 10 Medium** (Medium listed in §3 for completeness; full text in source findings). Each entry: severity/type, evidence (documented), root cause, consequence. Solutions live in `SOLUTION_AND_DECISION_REGISTER.md`; traceability in `REQUIREMENT_TRACEABILITY.md`. "Verified" = stated in sampled Markdown. Nothing here asserts implementation state.

## 1. Critical (8)

### AUD-C01 — Career-OS scope survives inside a "start narrow" blueprint
*Product + Architecture + Business defect. Sources: PB-01, RG-02, ARC-01, F04-01 (part), UXQ-01/10.*
Evidence: 22 domains, 214 features, 16 audiences, 14 revenue streams, R0–R5 to "open marketplace" (PRD §§4–5,8; FEATURE_CATALOG; BUSINESS_MODEL §4); ~250 entities, ~100 events, 61 integrations (DOMAIN_ARCHITECTURE); AS-B01 untested with stop rule (BRD §17); RSK-26 names the risk. Even R0+R1 span ~17 capability areas. No team/budget/calendar in sampled docs against which to judge feasibility.
Root cause: sequencing (R0–R5) substituted for exclusion; every future area got full specification depth.
Consequence: sunk-cost gravity, thin/late R1, specification of R3–R5 behaviour that pilot results will likely invalidate; each domain taxes RLS/erasure/search/tests/on-call even unbuilt.

### AUD-C02 — R1 promises a "verified career loop" before strong-evidence machinery exists
*Product/Requirements defect. PB-02, RG-02 (RSK-02).*
Evidence: R1 acceptance "graduate shows checked evidence… hired" (PRD §8) while assessment, skill exams, credential issuing, public verification, identity verification are R2 (catalogue). R1 evidence = org-answered verification, collaborator confirmation, E0–E2 claims; participation capped E1 (GEN-B12); AS-B03 (half of 60 requests answered in 10 days) untested; OD-03 undecided.
Root cause: release slicing by domain completeness, not by wedge hypothesis.
Consequence: R1 fails on proof supply even if the idea is right, or "succeeds" on weak evidence employers learn to ignore — poisoning the evidence brand at birth.

### AUD-C03 — Cold start unsolved: "cluster" too broad, acquisition is founder effort
*Business defect. PB-03, PB-07 (part).*
Evidence: entry segment = final-year/≤3 yrs, India, English/Hindi, "software, data and digital" (BRD §6.1); cluster = role family + region/remote + language pair (§18); pilot bar 20 openings × 5 applicants; Phase 0 sourcing founder-known firms and student groups; no channel/conversion/sales-capacity assumption.
Root cause: segment defined demographically, not as a dense reachable micro-market.
Consequence: thin liquidity everywhere, churn both sides, pilot passes numerically while proving nothing repeatable; founder-known employers bias AS-B01/B04/B06 upward.

### AUD-C04 — Blueprint is authoritative, unapproved, and not permission to build — simultaneously
*Documentation/Requirements defect. RG-01, PB-16, RG-08 (part).*
Evidence: SSOT "takes effect when the owner accepts it… does not approve any work" under a "Fixed decisions" table; PRD/BRD "everything proposed, nothing built"; RISKS §6 "Decisions taken: None" beside 43 open decisions whose working assumptions are written as decided; AGENTS stabilization clause vs GOVERNANCE "specification is not permission to build." No sampled doc carries version/owner/status metadata.
Root cause: greenfield blueprint layered over a stabilization regime without an acceptance record.
Consequence: implementers/agents must stall or silently treat proposals as approval; commercial promises (free-forever, grandfathering, prices) quotable externally before approval.

### AUD-C05 — Two incompatible requirement universes; the non-authoritative one is mechanically enforced
*Documentation defect (SSOT violation). RG-03, RG-04, ARC-09, PB-05 (part).*
Evidence: blueprint 214 features/domain IDs vs FEATURE_REGISTRY 173 features F-01…F-173, Ph0–Ph10+, banner "no authority" over an "Authority" section; BR-01…281 vs GEN-B/domain-B; legacy `/api/v1` page/limit vs blueprint `/v1` cursor/RFC 9457/OpenAPI; PRICING.md USD candidate-pays vs BUSINESS_MODEL INR "job-seeker does not pay." ~152 KB legacy retained because tests read it (INDEX). Registry internally duplicated/gapped (BR-15≈BR-39 etc., dead ID ranges, citation to nonexistent TD-05).
Root cause: tests coupled to prose; deprecation declared in banners instead of migrating fixtures.
Consequence: contradictory answers to what to build/charge; security behaviour pinned to superseded text; agents copy the wrong contract.

### AUD-C06 — Safety-critical values contradict each other across owning documents
*Requirements/Security defect. RG-08, F04-02 (part), PERF-02/03 (part).*
Evidence: CF-01…CF-25: password 10 vs 12, three staff session lifetimes, second-factor roles, private-link expiry, permission-cache staleness (next request vs 5 s vs 60 s), retry counts, search 500 vs 800 ms, offline queue vs disable, consent-schema gaps, retention without end, reset-by-link open (CF-22). Search hiding "60 s always" (NFR-PERF-08) vs job-closed removal 5 min (JOB-V02) vs replica lag. Stricter-side mitigation exists only in RISKS §7, not SSOT/AGENTS/rules.
Root cause: parallel authoring without a values registry.
Consequence: two implementers build incompatible individually-"compliant" systems; security review cannot pass/fail.

### AUD-C07 — Enterprise control plane with no funded minimum viable security/reliability slice
*Security+Business+Reliability defect. F04-01, F04-16, F04-18, PB-10.*
Evidence: ASVS L2 everywhere/L3 slices, CTL-01…73 mostly R0; ≥6 staff-role holders, second holders or actions wait; 4-engineer on-call + deputy, 24/7 trust cover; SEV-1 answer 15 min any hour; CERT-In 6 h / Board 72 h clocks (as documented, counsel-unconfirmed) vs supplier notice "24 h target"; RPO 5 min/RTO 4 h asserted while AGENTS says no SLO ratified, readiness not established. Staffing table is an org chart without budget; unit-economics formulas without inputs; BM-21 thresholds unset.
Root cause: scope documented first; control cost never priced against a launch wedge.
Consequence: launch slips indefinitely or controls are silently skipped while docs imply protection; first incident breaches a legal clock or burns out the rota; fixed-cost step-ups consume runway.

### AUD-C08 — Authentication/recovery and tenant isolation: strong design, weakest-link gaps
*Security defect. F04-03, F04-06.*
Evidence: five sign-in methods; passkeys for everyone but second factor required only for listed roles — hiring_manager (offer approval), faculty (grading), interviewer, learning_admin, content_author absent; recovery "two independent proofs" undefined; CF-22 open. Tenant isolation (RLS, org_id everywhere, CTL-09) asserted, but per-store invariants for personal tables, search audience rebuild, AI context, jobs, exports, file links, and `X-Acting-Context` trust boundary are in unsampled docs (verification gap).
Root cause: method breadth for conversion; no assurance-level (method+factor → permitted sensitivity) table; isolation specified as principle, not per-store invariant list.
Consequence: SIM-swap/support-recovery against a privileged account makes passkeys irrelevant; the product-killing cross-tenant leak arrives via the one store that missed audience filtering.

## 2. High (20)

### AUD-H01 — Willingness to pay deferred, then fragmented across five R2 streams
*Business. PB-04.* Free tier (verification, pipeline, scorecards, 3 posts) may never bind for employers hiring ≥2/yr; R1 earns nothing; R2 launches employer plan + promotion + assessment credits + Plus + course commission simultaneously; AS-B06 tests signatures, not payment. Consequence: successful pilot, near-zero revenue discovered a year late.

### AUD-H02 — Two price universes; anchors non-comparable
*Business/Documentation. PB-05.* INR judgement test prices (OD-15 pending) anchored on per-post vs monthly and USD enterprise references; legacy PRICING.md contradicts payer philosophy, free limits, currency. Consequence: false comfort both directions; two answers to "what do we charge whom."

### AUD-H03 — Differentiation is conduct/portability; no moat, evidence validity unproven
*Product. PB-06.* Docs concede: no capability new, no moat at launch, portability lowers switching cost; incumbent responses rated likely. E0–E4 is a taxonomy with no validity standard, inter-rater/item thresholds; BM-05 measures employer behaviour, not job performance.

### AUD-H04 — Audience/persona sprawl dilutes the chosen entry segment
*Product. PB-07, RG-15.* 16 audiences, 25 reasoning-built personas; non-entry users may register; non-technical "R1 basic" without evidence forms; PRD audience table lists 13–17 with no release qualifier vs SSOT/BRD 18+ until R3 — highest-harm ambiguity in the corpus.

### AUD-H05 — Payer carries compliance burden; employer ROI unmeasured
*Business. PB-08.* Verify org, show pay, answer every applicant, named rejection reasons, independent scorecards — for a time-poor SMB hiring twice a year. AS-B04 tests publishing, not answering/hiring/returning/paying; no baseline vs current channel, no time-saved measure. Adverse selection among employers.

### AUD-H06 — Candidate proof burden + privacy friction → adverse selection
*Product. PB-09.* ~30 min proof before result (AS-B02), private-by-default per-section sharing, unknowns shown, free exams only R2. Strong candidates face highest opportunity cost; pool skews weak; AS-B01 fails on composition, not idea.

### AUD-H07 — Traceability is range arithmetic; identifier families proliferated
*Documentation. RG-05, RG-06, UXQ-11.* Ranges assume same-numbered criteria/tests; GEN-B/FR/NFR/CTL/AX have no rows ("inherited"); dangling INT references; ~30 ID families vs ~14 in SSOT table, registry delegates definitions elsewhere. A missing criterion inside a range is invisible; matrix proves syntax, not coverage.

### AUD-H08 — BRD/PRD/FRD overlap despite one-owner rule; measures untestable
*Requirements/Documentation. RG-07, RG-10, PB-12.* Vision, revenue, legal, risks, behaviour restated across owners; SSOT rule 3 admits six-place updates per feature change. No BM targets until after 90 days; qualitative acceptance signals; small founder-sourced assumption samples; future-dated legal-check note vs "no primary text read." Releases declarable successful against any outcome.

### AUD-H09 — Governance rules make the corpus unmaintainable by design
*Documentation. RG-09, RG-13, F04-22.* Hand-authored only, no generators, manual dedup, five domain files + traceability hand-synced per change, exact skill mirrors (45,453 B duplicated), pointer-thin agent rules (562–1,013 B) into 10-KB+ owners with no precedence ladder or reading budget; crosswalk "Covered" = documented, read as done; agent risk classes R0–R4 collide with releases R0–R5. Predictable result: CF-01…25.

### AUD-H10 — PLT and TRS are god domains
*Architecture. ARC-02.* PLT: 26 entities (search, notifications, files, AI, analytics, webhooks, calendar, rooms, outbox…); TRS mixes per-transaction audit/config with human moderation. Every module may call both synchronously. Failure/backlog/schema change touches everything.

### AUD-H11 — Synchronous graph + callback registry reintroduces cycles/hidden coupling
*Architecture. ARC-03.* Dense caller/callee matrix; startup-registered callbacks; `getMany` contract (auth, pagination, partial failure) undefined; fictional 2 s in-process timeout. List screens fan out across up to six domains; p95 = slowest module.

### AUD-H12 — PostgreSQL-first is right; pre-scaling it by release label is wrong
*Architecture/Performance. ARC-04, PERF-03, PERF-04.* Replica + analytics DB + shared cache + 16-partition relay + five worker pools mandated before any load figure exists, contradicting the docs' own trigger philosophy. Queue churn competes with hiring/payment transactions; cache invalidation SLAs unreconciled (see C06).

### AUD-H13 — Precise performance targets attached to an unknown workload
*Performance. PERF-01 (raw Critical; consolidated High because fix is a decision, not a redesign).* "No load figure is known" yet p95 300/600 ms, search 500 ms as Requirements from R1; 3× an unstated peak; no mix/concurrency/volume/skew. Universal p95 hides job page vs 10k pipeline vs people search.

### AUD-H14 — Search, lists, counts under-specified for the promised query shape
*Performance/Architecture. PERF-02, ARC-05, ARC-06.* Faceted/geo/pay/skill-set/relevance search with exact totals on PostgreSQL FTS, no index/query design; board counts, cursor signing/tie-breakers, scan budgets undefined; JSON `locations`/`required_skills` contradict "filterable → columns"; derived counters without writer/reconciliation; nullable-unique and slug rules missing.

### AUD-H15 — Event contracts lack causality, schema governance, consumer-auth model
*Architecture. ARC-07.* At-least-once, per-subject ordering, but cross-subject flows, system-consumer authorization (whose consent?), schema registry, replay side-effect classes missing; wall-clock ordering can resurrect closed postings; dead-letter replay window can expire silently.

### AUD-H16 — API tables are intentions, not contracts
*Architecture. ARC-08.* "Any JOB-E02 field" payloads leak internal/P1 fields, couple contract to storage; PATCH null semantics, enum extensibility, composite reads unpinned; OpenAPI generation asserted (DEC-03) with nothing exact to generate from.

### AUD-H17 — Escape hatches defeat controls: self-grant, sole approver, waivers, custom roles
*Security. F04-05, F04-07, F04-04.* Owner self-grants candidate-data role (audit-only); sole hirer approves own offer; owner waives release conditions; 90-day exceptions; custom roles/delegation (≤90 d, external ≤12 mo) without toxic-combination rules; 30 d/90 d personal sessions, blanket 10-min step-up for P3 data.

### AUD-H18 — File, payment, key, privacy machinery ahead of decisions
*Security/Privacy/Compliance-concern (PROPOSED, counsel). F04-08/09/10/11.* Bearer signed links live past withdrawal; parser isolation understated; webhook ordering/rotation/PCI SAQ scope assumed; "key service" unspecified (KMS level, backup, re-encryption); consent UX before lawful-basis/controller-processor register; erasure clock ambiguous (~65 d incl. backups); k≥10 analytics differencing unaddressed.

### AUD-H19 — Minors, AI/assessment integrity: Critical-risk surfaces, unspecified verification
*Security/Privacy. F04-12 (raw Critical, gated to R3), F04-14.* Self-declared DOB + vague guardian verification; docs admit age cannot be proved by declaration. AI bias/hallucination evaluation without thresholds/sample sizes; fairness-data paradox unresolved; wrongful cheating accusation risk.

### AUD-H20 — UX/QA universals without waiver, sampling, or staffing
*UX/QA/Governance. UXQ-03/04/07/10/12/14/15, F04-15/17/19/21.* Screen-state coverage defaulted therefore unverifiable; offline queue vs disable vs shared-device contradictions; caption/adjustment exceptions where users fail; invented journeys, one failure each; nightly-everything gates staffed by nobody named; release gates with no waiver path (except accessibility's honest one); enterprise review theatre with bot single-point-of-failure and contradictory merge authority; SLIs that hide single-tenant harm; alert volume beyond on-call capacity.

## 3. Medium (10, consolidated)

| ID | Finding | Sources |
|---|---|---|
| AUD-M01 | Episodic use vs monthly subscription; retention machinery is R3 | PB-11 |
| AUD-M02 | R2 course marketplace vs docs' own "content losing pricing power" | PB-13 |
| AUD-M03 | Plus/promotion/sponsorship press against never-sell-trust | PB-14 |
| AUD-M04 | Competitive evidence search-summary grade; Apna unverified; strategy detail exceeds evidence | PB-15 |
| AUD-M05 | Later releases are new regulated businesses, no abandonment criteria | PB-17 |
| AUD-M06 | FRD single-example criteria; "(config)" unbounded escape hatch | RG-11 |
| AUD-M07 | Glossary (~55 terms, 4,269 B) cannot support 214 features; verified/checked/proof interchangeable | RG-12 |
| AUD-M08 | INDEX/SSOT/AGENTS disagree on entry point; dated legacy vs "no archives" | RG-14 |
| AUD-M09 | Front-end/realtime breadth (CRDT, live rooms, native) vs performance budgets; heavy subsystems without capacity/cost models; DEC defaults without proof gates | ARC-10, ARC-11, PERF-05, PERF-06 |
| AUD-M10 | Observability privacy vs detection; supply-chain admission; abuse-limit sizing | F04-20, F04-23, F04-24; UXQ-02/05/06/08/09/13/16 |

## 4. What must not be destroyed

AS-B01 + stop rule; never-sold list/GEN-B14; no person score, named human decisions, explained fit; employers-first cluster sequencing; BM-01 anti-gaming definition; no-forecast honesty; modular monolith + PostgreSQL + outbox + one-writer + RLS + snapshots; threat model/73 controls/runbooks; state/empty/error coverage intent; accessibility exception honesty; CF register and RISKS candour. The defect is scale, unapproved status, and duplication — not absence of rigour.
