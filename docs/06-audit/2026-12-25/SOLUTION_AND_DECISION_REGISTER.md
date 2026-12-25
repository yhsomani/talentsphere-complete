# Solution and Decision Register

Rounds 2 (cross-criticism), 4 (solutions), 5 (arbitration). Engineering decisions are **decided** as documentation direction; product/business/legal items are **PROPOSED** for Aarya/counsel. No disagreement was resolved by averaging.

## 1. Round 2 — disagreements arbitrated (10)

### D-01 Scope: blueprint coherence vs wedge focus
*Product/Business + Requirements + Architecture + Security vs (anticipated) breadth defence.* Position A: 22 domains needed to design the evidence asset coherently and for partner credibility. Position B: coherence needs the evidence model + R1 loop, not R5 dispute criteria; breadth is paid every sprint (AUD-C01).
**Decision: B.** Catalogue gains status (committed candidate / option / excluded) distinct from release; R2+ options need re-entry evidence + named owner + budget, default not built; deferred domains keep a one-page boundary note — no schema/API/event consumer. A rejected: file grouping into nine parts does not reduce 22 boundaries; "build later" still leaks erasure/search/contract obligations into active design. Vision may stay broad in a non-authoritative horizon note; architecture and contracts stay narrow.

### D-02 R1 evidence: pull ASM forward vs concierge bundle vs reframe promise
Position A: move assessment into R1. B: thin human-graded work-sample bundle, concierge in pilot. C: drop "checked" from R1 promise.
**Decision: B** (PROPOSED, OD-A02). A rejected: item banks/integrity/code execution delay the loop by its hardest domain. C rejected: then R1 does not test AS-B01 and differentiation thins to conduct. PRD §8 must state level-by-level what "checked" means in R1; pilot uses only evidence R1 can produce repeatedly, with production time/cost logged.

### D-03 Payment test inside pilot vs contamination
Position A (Business): charge a subset real money in R1 (paid pilot / prepaid pack / success fee, invoiced manually, no PAY build). B (Product/Security/UX anticipated): contaminates behaviour, adds commerce scope.
**Decision: A** (PROPOSED, OD-A03). B rejected: signed-but-unpaid AS-B06 is weaker evidence than a small real charge; manual invoicing adds no product surface. Free path remains for other pilot employers; contamination is controlled by cohort comparison, which is itself data.

### D-04 Candidate friction vs security/privacy
Position A (Product): demand-first, import-first, minutes to first evidence, defer granular controls. B (Security/Privacy): import/institution records/people-search raise consent, minimisation, minor-safety risk; R0 identity/consent/audit scope non-negotiable.
**Decision: both, sequenced — friction moved, not removed.** Consent at moment of use; résumé import default path with per-section confirmation before any share; people search opt-in only, no paid widening of visibility; safety scope in R0/R1 not traded for speed. A-without-B rejected (consent debt); B-without-A rejected (adverse selection, AUD-H06). Shared-device: default no local persistence for sensitive drafts; queue/disable/local-only decided per action class and data class, never averaged (UXQ-04).

### D-05 Employer duties vs employer effort
Position A (UX/Security): answer-every-applicant, named reasons, scorecards are the differentiator; do not weaken. B (Business): time-poor SMB will not comply; adverse selection.
**Decision: A on duties, B on effort budget.** Duties stay; employer-effort budgets become requirements (minutes to publish compliant post, minutes per decision, bulk respectful rejection with human-confirmed draft reasons). Concierge help allowed in pilot only with minutes logged, so product cost is not masked. Softening duties rejected: it spends the trust that is the product.

### D-06 Minimal topology vs cache/replica for security SLAs
Position A (Architecture/Performance): no replica/shared cache/analytics DB/five pools until measured trigger. B (Security): rate-limit accuracy, permission invalidation, 60 s hiding need them day one.
**Decision: A, with B's SLAs as hard constraints.** One invalidation SLA table reconciles NFR-SEC-04/INT-03/PERF-08/edge purge; hiding/restriction/erasure fail closed via primary-side tombstone consulted by search; high-risk permission checks read primary; approximate search totals capped ("100+") unless exactness is paid for — and never where approximation leaks small-group data (security constraint wins there). Valkey/replica from day one rejected: operational cost before load; tombstones + primary checks meet the SLA at pilot volume and are testable.

### D-07 Hand-authored docs/no generators vs generated indexes; legacy deletion vs security tests
Position A (Governance as written): hand-sync everything, no generators. B (Requirements/QA): generated indexes/matrices from human sources, orphan checks. C (Security): keep legacy registries, tests read them.
**Decision: B + sequenced C.** Human-authored sources, machine-assembled views (INDEX, traceability, ID census) with read-only checks — generated *indexes* are not generated *requirements*. Legacy: migrate test fixtures to test-owned data first, keep tests, then delete prose authority; quarantine with owner + removal condition meanwhile. A rejected: hand-sync at 747k words is the proven conflict generator (CF-01…25). Immediate deletion rejected: unverifiable documentation-only and would break security tests.

### D-08 UX absolutes vs hierarchy; gate completeness vs gate economics
Position A: "one primary action," every screen/state/requirement verified, nightly INT-01…61. B: hierarchy of actions, screen×state matrix, risk-tiered gates.
**Decision: B.** One *visually dominant* action; matrix marks default/specified/N/A-with-reason, no blanks for R1; gates tiered by release/risk with runtime/flake budgets and named owners; single release-gate checklist integrating test/a11y/UX-ethics/security/restore, one severity crosswalk, waiver = approver + expiry + register, sev-1/class-1 non-waivable (generalising accessibility's honest exception model). A rejected: unstaffable universals produce silent non-compliance or bypassed gates — worse than a smaller honest gate.

### D-09 SLOs: ratify numbers vs measure first; AI scope
Position A: publish 99.5→99.9%, RPO/RTO as commitments. B: PROPOSED until 4-week pilot measurement, then INTERNAL, CONTRACTUAL only counsel-approved.
**Decision: B.** Ratifying unmeasured numbers rejected; deleting numbers also rejected (design target needed). Good-event = success *and* within journey latency; slice by tenant cohort/protected windows. AI: candidate-side drafting only at launch; no AI in hiring decisions until pre-registered eval gates (thresholds, samples, signer) pass. Product desire for AI hiring help does not override wrongful-accusation/discrimination risk.

### D-10 Minors, promotion/Plus, course marketplace: roadmap completeness vs trust/regulation
**Decision:** under-18 **off** until verifiable guardian consent (counsel-approved), staffed safeguarding, independent review — non-waivable. Plus/promotion deferred until employer revenue proven; promotion if kept is capped, labelled, impact-measured on suitable applications. R2 learning = partner/import + assessed proof-creating work; no course marketplace until learner demand measured. Each rejected alternative (18+ permanently; promotion now; full marketplace) is recorded in §3 — deferral preserves the option without paying its fixed costs.

## 2. Preferred solutions by finding (summary; specs in REPLACEMENT_SPECS.md)

| Finding | Preferred solution | Status |
|---|---|---|
| C01 | Status-tier catalogue; R2+ = options with re-entry evidence; cap R1 by team/budget; domain tiers Active/Designed-only/Excluded | PROPOSED (scope) / Decided (tiering mechanism) |
| C02 | Minimum viable evidence bundle, concierge pilot, honest R1 "checked" definition | PROPOSED |
| C03 | One micro-cluster (role+place+employer type+supply source); demand commitments before candidate invite; log acquisition effort incl. founder time | PROPOSED |
| C04 | SSOT acceptance record: version/date/decision per release/blocking ODs; everything else PROPOSED | PROPOSED |
| C05 | Quarantine legacy now; fixture migration then deletion; one price universe; contract migration map only if migration planned | Decided (quarantine) / PROPOSED (deletion timing) |
| C06 | Single values register; close R0/R1 CFs; stricter-side rule into SSOT+AGENTS; assumptions typographically distinct, excluded from acceptance | Decided |
| C07 | Launch slice + control baseline per slice; funded staffing table as gate; SLO register; counsel clock table; recovery budget per store | PROPOSED |
| C08 | Assurance matrix derived from sensitivity; SMS never step-up/recovery for Sens.4; enumerated recovery; isolation invariant register per store | Decided (design) |
| H01–H06 | In-pilot payment; one primary R2 stream; price-test register; moat instrumentation + validity workstream; ICP/anti-personas; effort budgets; demand-first candidate journey | PROPOSED |
| H07–H09 | Generated traceability/ID census; demote BRD/PRD overlaps to links; precedence ladder + reading budgets; crosswalk statuses renamed Documented/Partial/Decision/Open; rename risk classes CR-0…4 | Decided |
| H10–H16 | Split PLT/TRS logically; interface/list/event/API contract discipline; minimal topology with triggers; workload model + per-journey budgets; search as product; normalize filterable fields | Decided |
| H17–H19 | Break-glass self-grant with notice/delay; toxic-combination rules; action-bound step-up; converter isolation; payment state machine; key inventory; lawful-basis register; minors off; AI candidate-side | Decided / PROPOSED (legal) |
| H20/M01–M10 | State matrix; offline decision table; exception register; evidenced journeys; tiered gates; episodic pricing test; partner learning; defer Plus/promotion; primary-source recheck; abandonment criteria; risk-tiered criteria; controlled glossary; surface tiering; proof gates per DEC | Mixed as above |

## 3. Rejected alternatives (with reason)

Microservices/search cluster/broker/per-domain DBs (multiplies scope problem); full ASM in R1 (hardest domain first); reframe R1 without checked evidence (doesn't test AS-B01); institution-first or assessment-led entry as primary (kept as pivots if AS-B01 passes/AS-B06 fails, or employer cold start fails); paid acquisition before demand (buys registrations); success-fee-only as sole model (concealment/perceived-interest risk — test alongside); ratify blueprint wholesale (approves 214 features against RSK-26); renumber legacy IDs (breaks citations — deletion beats repair); cross-schema joins for tenant/personal reads (destroys isolation); GraphQL/BFF default (hides domain cost); shared cache/replica day one (cost before load); exact search totals by default (DB cost, small-group leak); fatter events with P3 data (erasure); passwordless-only (exclusion on shared devices); prohibit sole-operator orgs (product decision, break-glass instead); schema-per-tenant (cost); consent-everywhere (docs' own analysis rejects); 18+ permanently (loses campus option — defer, don't foreclose); shallow third language (violates editor/help gate); keep Codex merge gate as critical path (bot SPOF, contradictory authority).

## 4. Owner/counsel decisions — answer by quoting the OD number

**Top five first.** All PROPOSED; none approved by this audit.

- **OD-A01 (scope):** Demote R2–R5 to options with re-entry evidence; cap R1 by stated team/budget; publish not-now domain list. *Blocks: everything.*
- **OD-A02 (wedge):** Choose the single micro-cluster and approve minimum viable evidence bundle + concierge pilot (incl. OD-03: hand-reviewed work sample vs test forward).
- **OD-A03 (money):** Authorise one real payment test in the R1 pilot; name the single primary R2 stream; defer Plus/promotion/course commission.
- **OD-A04 (trust budget):** Approve launch slice (adults-only, no payments/minors/sandbox/social at first public release — or state otherwise) and funded staffing table; set BM-21 cash thresholds.
- **OD-A05 (authority):** Sign SSOT acceptance record (per release), entry plan, discovery budget, price-test authority (OD-15); quarantine legacy PRICING.md.
- **OD-A06:** ICP/anti-personas and registration gating by cluster; launch languages (English+Hindi) and exclusion impact.
- **OD-A07:** Load statement (peak, mix, largest tenant/pipeline, cost ceiling) — required before performance sign-off.
- **OD-A08:** SLO ratification path; DR Stage A (restore, 4 h) vs Stage B (warm) priced choice.
- **OD-A09:** CF-22 reset-by-link (recommend approve CTL-73 as specified); session lifetimes; self-grant break-glass terms.
- **OD-A10:** Abandonment criteria and maximum funded loss per release; pivot triggers (B2B verification service; institution-first).
- **OD-A11:** Reverse no-generator rule for indexes/matrices/censuses only; rename agent risk classes CR-0…4.
- **OD-A12 (counsel):** Lawful-basis/controller-processor register; DPDP commencement/classification; CERT-In/Board/content clocks; rejection-reason duties; employee/student consent alternatives.
- **OD-A13 (counsel/assessor):** PCI SAQ scope confirmation before R2 (blocking, non-waivable); held-funds partner model before R5.
- **OD-A14 (counsel + safeguarding):** Minors go/no-go and guardian-verification method before any R3 work; independent review.
- **OD-A15:** Vendor/spend approvals per DEC proof gate (payment, identity, sandbox, AI contracts first).

Existing OD-01…OD-43 remain open except where an OD-A item subsumes them; the acceptance record (OD-A05) must map each to a release gate or defer it explicitly.

## 5. Priority order

P0 before any build commitment: OD-A01…A05, values register/CF closure for R0/R1, assurance matrix, isolation invariants, load statement, pilot protocol pre-registration. P1 before relevant release: contract discipline, search/list design, payment/key/privacy machinery, state matrix, tiered gates, DR drill. P2 hardening: glossary completion, DEC proof gates, heavy-subsystem unit models, observability retention justification, supply-chain admission. Priority never overrides a non-waivable gate (minors, tenant isolation, payment truth, class-1 accessibility, sev-1).
