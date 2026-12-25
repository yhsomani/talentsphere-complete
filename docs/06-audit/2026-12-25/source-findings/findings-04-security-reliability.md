# Agents 4+7 — Security/Privacy + Reliability/Operations Criticism

**Scope obeyed:** documentation only. Read only Markdown under `repo-docs/`: `docs/02-architecture/SECURITY_SPECIFICATION.md`, `docs/02-architecture/ACCESS_CONTROL.md`, `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md`, `docs/04-engineering/OBSERVABILITY_AND_RELIABILITY.md`, `docs/04-engineering/PRODUCTION_READINESS_CROSSWALK.md`, `.claude/rules/30-security.md`, `40-reliability-operations.md`, `60-privacy-compliance.md` (plus `repo-docs/AGENTS.md` as house rules). No code/config/env inspected. Referenced owners not in sample (NFR, DATA_ARCHITECTURE, DATA_DICTIONARY, SYSTEM_ARCHITECTURE, API_SPECIFICATION, BUSINESS_RULES, TEST_STRATEGY, RISKS_AND_OPEN_DECISIONS) are **verification gaps**, not assumed correct.

**Verdict:** This is not weak documentation — threat model (54 threats), 73 controls, 9-step authorization, tenant/RLS defence-in-depth, file quarantine, webhook provider-lookup, runbooks RB-01..28, correctness zero-tolerance list are above typical startup standard. The criticism is therefore sharper: **(a)** it specifies an enterprise trust platform (ASVS L2 everywhere/L3 slices, minors, payments, sandbox, credentials, AI, marketplace) with enterprise staffing (≥6 staff-role holders, 4-engineer on-call, 24/7 trust) that no sampled document funds or sequences against a narrow launch slice; **(b)** several escape hatches (owner waiver, sole approver, owner self-grant, 90-day exceptions, error-budget lift) quietly defeat the controls they sit beside; **(c)** reliability numbers are asserted while `AGENTS.md` says *"No service SLO is ratified"* and *"Production readiness is not established"* — the docs disagree about whether targets exist. **Nothing here claims the product is secure, compliant, or implemented; there is no implementation evidence in scope. All legal items are PROPOSED / professional-review.**

Severity: Critical/High/Medium/Low. Priority: P0 before any public/personal-data launch, P1 before relevant release (R1–R5 as cited), P2 hardening.

---

## F04-01 — Unfunded enterprise control plane; no minimum viable security slice
- **Severity/Type:** Critical / Security+Business defect. **Priority:** P0 (decision), P1 (staffing).
- **Evidence:** SECURITY §1 ASVS L2 whole platform, L3 payments/credentials/staff/minors; CTL-01..73 mostly R0; ACCESS §17 "at least six people" for staff roles, second holders or actions wait; DEPLOY AS-A11 four engineers + deputy on-call from R1, AS-A12 24/7 legal-limit trust cover; OBS 42 alerts, 12 dashboards.
- **Root cause:** Scope (hiring+learning+assessment+credentials+social+campus+payments+minors) was documented first; control cost was never priced against a launch wedge.
- **Consequence:** Either launch slips indefinitely, or controls are silently skipped — the worst outcome, because docs then falsely imply protection. Exceptions (§1, ≤90 days, dual sign) become the de-facto operating mode.
- **Preferred:** Owner-approved **launch slice + control baseline per slice**: e.g. adults-only, no payments/minors/sandbox/social at first public release ⇒ defer CTL-25..27, 34–35, 42–44, 61 and staff roles they need; publish a funded staffing table (named roles, hours, cost) as a release gate. **Alternatives:** (i) fund the full plane (slow, expensive, safest); (ii) narrow product permanently (cheapest, loses Career-OS vision); (iii) managed/MSSP for SOC/moderation (vendor risk, still needs internal approvers).
- **Acceptance:** Each release gate lists controls in force, staffed roles with named holders+deputies, and explicitly deferred surfaces disabled by flag/route absence — not merely unmarketed.
- **Verification:** Gate review against roster + flag/route inventory; drill SEV-1 + urgent-report queue simultaneously at night.

## F04-02 — SLO contradiction: ratified in one file, unratified in another
- **Severity/Type:** High / Reliability+Documentation defect. **Priority:** P0.
- **Evidence:** OBS §3 99.5% R1 → 99.9%, journey objectives, error budgets; DEPLOY §10 RPO 5 min, RTO 4h R1/1h R4. `AGENTS.md`: "No service SLO is ratified; report measurements, not invented targets." OBS itself: AS-A14 objectives are assumptions, "No figure has been measured."
- **Root cause:** Target-state blueprint and current-state agent policy were never reconciled with a status field per objective (proposed/ratified/measured/contractual).
- **Consequence:** Sales/support may quote 99.9%; engineering may ignore it as unratified; error-budget freezes (OBS §4) have no legitimate authority.
- **Preferred:** Single SLO register: each SLI = PROPOSED until owner ratifies after 4-week pilot measurement (AS-A14 test), then INTERNAL, then CONTRACTUAL only with exclusions/credits counsel-approved. **Alternatives:** delete numbers until measured (honest, loses design target); ratify now unmeasured (rejected).
- **Acceptance:** No external commitment cites a PROPOSED objective; DEPLOY §17 "published commitments match measurement" checks register status.
- **Verification:** Doc audit + status-page/contract text search against register.

## F04-03 — Authentication weakest link: many methods, recovery and SMS undermine passkeys
- **Severity/Type:** Critical / Security defect. **Priority:** P0.
- **Evidence:** SECURITY §8.1 email/phone code, password, passkey, IdP, enterprise SSO; 6-digit/10-min/5-try codes; CTL-02 "Passkeys for everyone" but second factor *required* only for listed org roles + sellers — `hiring_manager` (approves offers, Sens.4), `faculty` (grades, adjustments P4), `interviewer`, `learning_admin`, `content_author` absent; CTL-05 recovery "two independent proofs" undefined; CF-22 reset-link decision open (CTL-73 conditional, well-specified).
- **Root cause:** Method breadth for conversion; assurance level per account/action never defined (no AAL-style table mapping method+factor → permitted sensitivity).
- **Consequence:** Attacker uses SMS SIM-swap (THR-02) or support recovery (THR-03) against an HM/faculty account; passkey strength is irrelevant. Undefined "independent proofs" will be improvised by support under pressure.
- **Preferred:** Assurance matrix: Sens.3/4 actions require phishing-resistant factor enrolment for *every* role that can perform them (derive list from ACCESS §8, don't hand-list); SMS code = sign-in only for low-sensitivity personal context, never step-up/recovery for Sens.4; enumerate recovery proof combinations + cooling-off + notify-all-contacts; decide CF-22 (recommend approve CTL-73 as specified — it is stronger than code-only if mailbox is the recovery root anyway, but record that mailbox compromise = account compromise). **Alternatives:** passwordless-only (best security, exclusion risk in India/shared devices); keep SMS step-up (rejected for payout/offer/export).
- **Acceptance:** Generated test: each Sens.4 permission denied without required factor class; recovery matrix cases incl. lost passkey+lost phone.
- **Verification:** Auth pen test (R1 gate already requires), support social-engineering exercise.

## F04-04 — Session lifetime too long for the data; step-up window gameable
- **Severity/Type:** High / Security+UX defect. **Priority:** P1 (R1).
- **Evidence:** CTL-06 personal session 30d idle/90d absolute, org 12h idle, staff 15min/8h; CTL-04 step-up valid 10 min for SU/P4.
- **Root cause:** Consumer-convenience defaults applied to P3 career/pay/application data (AST-03).
- **Consequence:** Stolen/shared-device session (THR-04/47) reads applications/messages for weeks; 10-min step-up lets a hijacked session batch exports/payout changes after one legit prompt.
- **Preferred:** Risk-tiered: personal idle 7d/absolute 30d (config, owner decision), Sens.3 reads after 24h require fresh factor, step-up bound to *action+target* for export/payout/grant (not a blanket 10-min window). **Alternatives:** keep 90d + device binding/anomaly re-auth (CTL-07) — acceptable only with measured false-positive data.
- **Acceptance/Verification:** Session-theft tabletop + auto tests for idle/absolute/step-up-scope; UX measures re-auth abandonment before tightening further.

## F04-05 — Owner self-grant and sole-approver exceptions defeat least privilege / SoD
- **Severity/Type:** High / Security defect. **Priority:** P0 decision.
- **Evidence:** ACCESS §1.6 owner/admin don't see candidate/student data "They can give themselves that role, and the audit log shows it"; §9.2 sole hirer may approve own offer ("sole approver" audit); §17 SoD #1 only "when more than one person may hire"; SECURITY §13 owner may waive release conditions except minors/tenant/payment-truth.
- **Root cause:** Small-org usability prioritised; detective control (audit) substituted for preventive control without alerting/notice to affected people.
- **Consequence:** Curious owner (ACT-05) reads all candidates/pay; audit nobody reviews is not a control. Waiver path normalises shipping without pen test.
- **Preferred:** Self-grant = step-up + reason + immediate notice to other owners/admins + 24h delay for Sens.3/4 data roles (break-glass style for genuine sole operator, reviewed); sole-approver offers capped by pay band + candidate-visible record; waivers time-boxed ≤30d, published internally, non-renewable without `staff_security` co-sign. **Alternatives:** prohibit self-grant (blocks 1-person orgs — product decision); keep + weekly auditor review (needs F04-01 staffing).
- **Acceptance/Verification:** Tests for self-grant delay/notice; waiver register reviewed at each gate; zero expired waivers.

## F04-06 — Tenant isolation strong on paper, unproven at the seams (personal data, search, AI, jobs, partner)
- **Severity/Type:** Critical / Security defect. **Priority:** P0.
- **Evidence:** CTL-21/22 RLS + org_id in path/context/query/cache; ACCESS §11 cross-tenant only via recorded acts copying "named fields"; §5 decision order; CTL-09 generated record-access tests; OBS ALT-18 canary tenant. Gaps in sample: non-tenant personal tables' RLS policy, nullable org_id, search-index audience rebuild on consent withdrawal, AI context (CTL-22 asserted), background job re-decision (§16 asserted), notification/export/file-link paths each need own proof; `X-Acting-Context` header trust boundary unspecified in sample.
- **Root cause:** Isolation specified as principle + DB mechanism; per-store invariant list lives in unsampled docs (verification gap).
- **Consequence:** THR-05/06 — the product-killing breach — via the one store (search/cache/export/AI) that missed audience filtering; OBS §3 correctly calls any case an incident.
- **Preferred:** Isolation invariant register: every store/queue/index/cache/file/AI path × tenant key × audience check × negative test ID; context derived server-side from session+membership, header only selects among held contexts (state explicitly); consent/visibility narrowing propagates ≤60s to search/edge (already objective — extend to AI/embeddings/exports-in-flight). **Alternatives:** schema-per-tenant (rejected: cost/complexity at this scale); app-only checks (rejected).
- **Acceptance:** CTL-09 suite covers every operation × other-person/other-tenant/other-parent; planted-leak test (DEPLOY R0 gate) fails pipeline.
- **Verification:** Independent pen test R1/R4 as gated; canary tenant synthetic every 5 min (OBS §7) alerting SEV-1.

## F04-07 — Custom roles + delegation are privilege-escalation surface
- **Severity/Type:** High / Security defect. **Priority:** P1 (before custom roles ship).
- **Evidence:** ACCESS §7 custom roles from org permissions, author can't grant unheld/staff/personal; §13 delegation ≤90d, `recruitment.offer.approve` delegable, temporary external roles ≤12 months; not-delegable list is good.
- **Root cause:** Bundling risk not addressed: author holding each permission individually ≠ safe to combine (e.g. candidate.read+export+search+outreach = bulk exfiltration kit); no Sens. ceiling or toxic-combination rules in sample.
- **Consequence:** ACT-05 creates/obtains a compliant-looking role that aggregates Sens.3/4; 12-month external recruiter outlives engagement.
- **Preferred:** Toxic-combination deny-list, Sens.4 permissions excluded from custom roles unless owner+step-up+second person, delegation ≤30d with weekly digest to lender, external grants ≤90d renewable. **Alternatives:** no custom roles until R4 enterprise demand proven (preferred if wedge is SMB/institutions).
- **Acceptance/Verification:** Role-creation tests for toxic combos; access-review (§19) reports custom-role Sens.4 holders; unused-grant auto-propose removal enforced, not just proposed.

## F04-08 — File pipeline: good quarantine, bearer-link and parser residual risk understated
- **Severity/Type:** High / Security defect. **Priority:** P1 (R0/R1).
- **Evidence:** CTL-15/16/67/68/69 quarantine, content-type, re-encode images, no SVG, 5-min signed links, separate domain; CTL-68 admits issued links live until expiry after withdrawal; §8.5 original downloadable "on purpose", identity docs manual view watermarked, deleted 30d after decision; scanner down ⇒ quarantine holds (RB-16 never skip scan).
- **Root cause:** AV+parser trust; no content-disarm/reconstruction for documents, no stated parser sandbox equivalence to code sandbox (Zone 5 media conversion, limits in CTL-67 only).
- **Consequence:** THR-11/49–54: zero-day in converter, polyglot, or forwarded 5-min link exposes résumé/ID; fail-closed scanning becomes availability incident during drive deadlines.
- **Preferred:** Converter in same isolation class as sandbox (no network, ephemeral, resource caps — state it), CDR/rebuild for office docs or download-only with warning, link revocation via version counter checked at file domain (accept latency cost), identity-doc manual path default-off (provider-only) unless counsel/ops approve. **Alternatives:** accept bearer risk with 60s links (UX cost); block originals entirely (breaks recruiter workflow).
- **Acceptance/Verification:** §8.5 test table automated + fuzz corpus for parsers; link-after-revocation test; scanner-outage game day with queue-age alert ALT-30.

## F04-09 — Payments/webhooks: provider-lookup is right; ordering, rotation, PCI scope are assumptions
- **Severity/Type:** High / Security+Compliance-concern (PROPOSED, counsel/assessor review). **Priority:** P1 (R2 gate).
- **Evidence:** CTL-19 signature+5min+message-ID+provider query; CTL-34/35 ledger, reconciliation, payout hold; §8.10 card data never touches platform, "aim is smallest PCI DSS self-assessment… It is reported that this form has an added condition on script attacks… partner and an assessor confirm"; CTL-20 outgoing HMAC, IDs only, CTL-14 address checks; ACCESS sole-approver + payout permissions Sens.4.
- **Root cause:** Event semantics (out-of-order, duplicate, amount/currency mismatch, partial capture/refund races) and inbound secret rotation overlap not in sample; PCI SAQ type treated as design aim, not confirmed scope.
- **Consequence:** THR-13/23–25 double-credit, payout to changed account inside 24h wait if notification missed, SSRF via webhook URL DNS-rebinding TOCTOU (check-then-connect gap in CTL-14/20 as written).
- **Preferred:** Payment state machine + invariant tests (no access without captured+reconciled, idempotency per order+attempt), inbound dual-secret rotation procedure, connect-to-validated-IP with Host/SNI pinning for outgoing webhooks/fetches, written PCI scope confirmation from partner/assessor before R2 (already gate — make it blocking, non-waivable like payment truth). **Alternatives:** polling-only reconciliation (slower access, simpler trust); accept SAQ assumption (rejected).
- **Acceptance/Verification:** Chaos tests: replayed/reordered/forged webhooks, DNS-rebind attempt, refund-after-payout; daily reconciliation zero unexplained (R5 pilot criterion applied from R2).

## F04-10 — Secrets/keys: "key service" is doing too much unspecified work
- **Severity/Type:** High / Security defect. **Priority:** P1 (R0/R2).
- **Evidence:** CTL-28/29/30/63 managed store, P4 field encryption per purpose, signing keys non-exportable, two-person rotation; DEPLOY §9 rotation 90d provider/30d DB, overlap; RB-11 exposure playbook; §8.9 signing-key compromise re-issue. Gaps: KMS/HSM assurance level, key backup/DR across regions, field-key rotation/re-encryption cadence, pepper rotation (CTL-01/66), sealed emergency accounts (§2 DEPLOY) custody.
- **Root cause:** Provider undecided (AS-A13/DEC-21) so key architecture deferred — but credential trust (AST-04) depends on it.
- **Consequence:** THR-15/16/42: key loss = unrecoverable P4/credentials; key compromise without rehearsed re-encryption = permanent exposure; DR restore without keys meets RTO on paper only.
- **Preferred:** Key inventory table (purpose, store, exportability, rotation, backup, DR, compromise playbook) as R0 artefact; restore drill must decrypt P4 + verify credential with restored keys. **Alternatives:** cloud KMS default (likely right; still document); external HSM (cost, only if assessor/enterprise demands).
- **Acceptance/Verification:** RB-11 drill per key type; weekly restore (DEPLOY §10) includes key-use test, not just counts/ledger/audit.

## F04-11 — Privacy: consent architecture ahead of lawful-basis decisions; retention unverifiable in sample
- **Severity/Type:** High / Privacy+Compliance-concern (PROPOSED, counsel). **Priority:** P0 decision, P1 build.
- **Evidence:** §8.15 granular purposes, withdrawal ≤24h, export ≤72h, deletion 14d cooling + complete 30d + backups gone 35d *after erasure* (⇒ up to ~65d total, ambiguous vs CTL-60 35d write-once); consent invalid where employee can't refuse — alternative ground "chosen with counsel, or left out" (undecided, affects workforce/student records AST-08); §8.16 retention classes in unsampled DATA_DICTIONARY; CTL-58 analytics groups ≥10 (differencing across overlapping queries not addressed beyond "refusal of queries that isolate"); §11 staged DPDP commencement, publication-date ambiguity — correctly flagged, unresolved.
- **Root cause:** Rights machinery specified before controller/processor roles per flow (employer/institution/platform) and per-purpose lawful basis are decided.
- **Consequence:** Building consent UX that counsel later rejects; erasure promise breached by backups/legal hold/audit (RT-AUD unknown in sample); re-identification via small-group analytics (THR-37).
- **Preferred:** Per-flow role+basis register (PROPOSED until counsel signs), retention table in sampled scope for launch entities only, erasure clock defined end-to-end incl. backups/processors/search/AI, analytics query auditing + noise/suppression beyond k=10 for pay/outcome data. **Alternatives:** adults-only B2C wedge first (defers employee/student basis problem); consent-everywhere (rejected by own doc).
- **Acceptance/Verification:** Erasure proof-by-search (CTL-57) incl. restored backup; DSAR/export drill; counsel sign-off recorded in DEPLOY §17 gate — no compliance claim before it.

## F04-12 — Minors: self-declared age + vague guardian verification carries Critical risk
- **Severity/Type:** Critical / Security+Privacy+Compliance-concern (PROPOSED, counsel + independent safeguarding review). **Priority:** P1 — hard gate before R3, non-waivable (already §13; keep).
- **Evidence:** CTL-43 neutral DOB, no retry 24h same device, recheck on contradiction; §8.14 13–17 from R3, verified guardian, strict defaults, no behavioural analytics/ads, adult safeguarding checks, switchable by age/state; ACCESS §3.3 guardian limits; residual risk admitted: "Age cannot be proved by a declared date of birth"; THR-30/31 Critical/High.
- **Root cause:** Guardian-link verification method, false-guardian dispute, institution-mediated enrolment trust, and state/country age rules (§11 L-confidence) unspecified in sample.
- **Consequence:** Adult posing as guardian or minor posing as adult defeats every downstream default; harm is irreversible and existential for the company.
- **Preferred:** Keep under-18 **off** until: verifiable guardian consent method counsel-approved, safeguarding team staffed 24/7 (F04-01), independent review passed, age-assurance proportionate to feature (messaging/social stricter than course consumption). **Alternatives:** 18+ permanently (simplest, loses campus/school wedge); institution-only minors with institution as verified intermediary (narrower, still counsel-gated).
- **Acceptance/Verification:** Red-team age/guardian bypass attempts; §20 test 11 minor limits via direct API; kill-switch drill by age band/state without release.

## F04-13 — Staff access & audit: strong design, concentration and review-capacity risk
- **Severity/Type:** High / Security defect. **Priority:** P1 (R1).
- **Evidence:** CTL-45/46/49 separate host, managed device, hardware passkeys, case grants 60min–8h, masking, hash-chained audit + daily write-once anchor; ACCESS §14 bulk >50 records/h stops session, person sees staff access unless held (review 90d); §17 forbidden role pairs, ≤2 roles/person; ALT-19/20 anchor/break-glass alerts.
- **Root cause:** With minimum staffing (F04-01), same few people hold approver+auditor-adjacent roles across time; audit review sampling (5% moderation, monthly break-glass sample) has no stated reviewer capacity or SLA for acting on findings.
- **Consequence:** THR-32/33/34 insider misuse detected late; hash chain proves tampering after the fact but anchor is daily — up to 24h of entries contestable.
- **Preferred:** Anchor hourly for security/audit (cost check), staff-access digest to `staff_auditor` weekly with disposition SLA, rotation so approver pools don't collapse to one person, P4 reveal = two-person for bulk/export. **Alternatives:** external audit retainer quarterly (cost, independence).
- **Acceptance/Verification:** Planted staff-misuse drill detected+dispositioned within SLA; anchor-gap SEV-1 drill (RB-23).

## F04-14 — AI + assessment integrity: privacy/fairness controls asserted, evaluation unspecified
- **Severity/Type:** High / Security+Privacy defect. **Priority:** P1 (R2).
- **Evidence:** CTL-36/37 gateway, no data-changing tools, schema-checked output, evaluation for bias/hallucination/prompt-injection; §8.11 field minimisation, no training by supplier contract; §8.8 signals disclosed, camera off by default, E4-only supervised, no emotion/biometric; THR-19/20/26/27. Gaps: evaluation set size/thresholds/pass-fail, subgroup definition (collecting protected data to test bias vs CTL-38 prohibition), supplier region/retention verification, résumé hidden-text flag false positives.
- **Root cause:** Principles without measurable gates; bias testing paradox unresolved in sample.
- **Consequence:** Discriminatory screening advice or wrongful cheating accusation (AST-03/05) with no defensible evidence trail; prompt-injection via résumé (THR-26) reaches recruiter decisions.
- **Preferred:** Pre-registered eval gates per use case (thresholds, sample sizes, who signs), voluntary separated fairness-audit dataset counsel-approved (PROPOSED), AI off-switch drill ≤5min (already required — test it), human-decision record must cite non-AI evidence. **Alternatives:** no AI in hiring decisions at launch, AI only for candidate-side drafting (much lower risk — recommend for wedge).
- **Acceptance/Verification:** Eval report per model/prompt change; injection corpus in CI; appeal overturn rate monitored as SLI.

## F04-15 — SLI design can hide harm: 10-second "good", 4xx excluded, averages over tenants/time
- **Severity/Type:** High / Reliability defect. **Priority:** P1.
- **Evidence:** OBS §3 core availability = no server error within 10s; 4xx not bad except 429 to "ordinary user" (undefined); 28-day rolling; journey objectives e.g. messages 99% within 5s, interview joins 99%, placement drive 99.9% "within window" (small-N statistics); correctness zero-tolerance list is excellent.
- **Root cause:** Server-centric SLIs; no per-tenant/per-drive/per-exam slicing, no latency objective tied to availability good-event, auth failures caused by platform counted how?
- **Consequence:** A drive/exam ruined for one institution (AST-14, unrepeatable chance) while global SLO stays green; slow-but-200 responses burn user trust uncounted.
- **Preferred:** Good-event = success **and** within journey latency budget; slice SLIs by tenant cohort + protected windows (exam/drive) with minimum-N rules and absolute incident thresholds; count platform-caused 4xx (auth/config) as bad. **Alternatives:** keep global + manual incident declaration (current; relies on organizer complaint).
- **Acceptance/Verification:** Replay a synthetic single-tenant outage — alert fires; SLI definitions reviewed with support/trust, not only engineering.

## F04-16 — RPO/RTO: database-centric; files, queues, search, providers, DNS, keys not in the number
- **Severity/Type:** Critical / Reliability defect. **Priority:** P0 decision, P1 drill-proven.
- **Evidence:** DEPLOY §10 RPO ≤5min, RTO 4h R1/1h R4; §11 Stage A restore-from-backup must prove 4h before R1 or owner chooses delay vs Stage B; Stage B warm replica R4 (replica lag ⇒ RPO unstated); weekly auto-restore, quarterly human drill, second-region yearly→twice-yearly; RB-12 order of recovery, provider address changes, erasure register reapplied.
- **Root cause:** Targets inherited from NFR (unsampled) without per-store recovery budget; decision-to-declare region loss (RB-12 step 1, owner+lead) consumes RTO unbudgeted.
- **Consequence:** DB restored in 4h but file store/search index/webhook backlog/secrets/DNS make journeys unusable; payment messages during outage reconciled manually (RB-03 step 7) — money correctness vs RTO conflict.
- **Preferred:** Recovery budget table per store/service summing to RTO, declare-decision deadline (e.g. 30min) inside it, RPO stated per store incl. replica lag alarm (ALT-07 60s — reconcile with 5min RPO), Stage A drill at production-like volume before R1 as blocking gate. **Alternatives:** Stage B warm from R1 (cost vs 4h risk — owner decision with priced options); accept longer RTO with contractual honesty (cheaper, loses enterprise/drive trust).
- **Acceptance/Verification:** Timed drill incl. keys (F04-10), files, search rebuild-or-degrade, webhook catch-up, status-page comms; missed target = SEV-2 defect (already stated — enforce).

## F04-17 — Backup vs erasure vs ransomware: three duties, one 35-day write-once store
- **Severity/Type:** High / Reliability+Privacy defect. **Priority:** P1.
- **Evidence:** CTL-60 separate account/credentials, encrypted, write-once 35d, weekly restore, erasure register after restore; §8.15 backups gone 35d after erasure; THR-36/42; DEPLOY §1 backup/log accounts prod admins read-not-delete.
- **Root cause:** Immutability window, erasure deadline, and legal-hold (§8.16 ≤6mo review) not reconciled into one timeline; backup deletion proof unspecified.
- **Consequence:** Either erased data resurrects / persists past promise, or write-once shortened and ransomware (ACT-11/06) destroys recovery.
- **Preferred:** Crypto-shredding per-subject/per-tenant keys for backups where feasible, or explicit counsel-approved timeline stating erasure completes in live systems 30d + backup expiry date given to person; restore-time erasure-register application tested with planted erased subject. **Alternatives:** shorter immutable window + offline copy (operational burden).
- **Acceptance/Verification:** Restore drill asserts erased subject absent, held records present, ledger/audit intact — all three in one drill.

## F04-18 — Incident response assumes people who may not exist; legal clocks vs supplier clock mismatch
- **Severity/Type:** Critical / Reliability+Compliance-concern (PROPOSED, counsel). **Priority:** P0.
- **Evidence:** DEPLOY §12 SEV-1 first answer 15min any hour, SEV-2 30min; AS-A11/A12 staffing assumptions; SECURITY §10 CERT-In 6h, Board detailed 72h, org notice 24h, supplier breach notice "within 24 hours (target for negotiation)" §9.3; §8.13 reported 2h/3h content clocks; crosswalk §7 staged commencement unresolved dates.
- **Root cause:** Clocks copied from reported law into runbooks before counsel classification and before rota funding; supplier 24h notice can consume the entire 6h regulator clock.
- **Consequence:** First real incident breaches a legal clock or burns out a 4-person rota (OBS/DEPLOY night-call limits then halt feature work — correctly, but unbudgeted).
- **Preferred:** Counsel-confirmed clock table (trigger, recipient, content, staged filing) as PROPOSED until signed; supplier contracts ≤4h notice for P3/P4 processors or accept+document residual; rota costed with follow-the-sun or managed first-response options; pre-drafted notices + contact tree tested weekend (already §10 exercises — make blocking for R1). **Alternatives:** launch hours-limited beta with honest support hours (doesn't remove legal clocks once personal data held).
- **Acceptance/Verification:** Weekend game day: declare ≤15min, clock started, draft notice produced, supplier simulated late — gaps logged as defects.

## F04-19 — Rollback story breaks at schema contract, flags, events, and mobile
- **Severity/Type:** High / Reliability defect. **Priority:** P1.
- **Evidence:** DEPLOY §§4–7 canary 5/25/100% with auto-return thresholds, flag-first, expand-contract with 7-day contract wait, "no way back by image" after contract, event old/new handler compatibility, mobile API current+2 versions ≥6mo (R4); OBS ALT-04.
- **Root cause:** Auto-return thresholds (errors >1% and 2× old, p95 +30%) insensitive at low R1 traffic; flag last-known-value (§6) can resurrect a killed feature on config outage; data written by faulty version needs RB-04 repair — no stated detection SLA.
- **Consequence:** Bad release at low volume passes canary; contract-step fault forces fix-forward under incident pressure; wrong data (offers, grades, ledger-adjacent) persists silently.
- **Preferred:** Minimum-sample + synthetic-journey gates before promotion, flag kill-switch precedence over last-known for safety flags, post-release data-invariant checks (ledger, application counts, credential status) as promotion criteria. **Alternatives:** slower manual releases R0–R1 (already approval-gated; keep until traffic justifies automation).
- **Acceptance/Verification:** Monthly planted-fault rollback ≤10min (OBS §10) incl. one contract-step and one flag-kill scenario.

## F04-20 — Observability privacy vs detection: IDs everywhere, sampling and field data need justification
- **Severity/Type:** Medium / Privacy+Reliability defect. **Priority:** P2, P1 for log-leak controls.
- **Evidence:** OBS §2 allow-listed log fields, never-list, 4-layer leak protection, traces 14d (all errors/payments/applications, 5% rest), error reports pseudonymous account ID 90d, field measurements "needed to run service… no person key", security logs 12mo India copy; SECURITY §8.17 RT-LOG period in unsampled doc; CERT-In 180d India logs (§11).
- **Root cause:** Retention periods per signal set without per-purpose justification in sample; pseudonymous ≠ anonymous (joinable via account_id in logs).
- **Consequence:** Log store becomes P2/P3 honeypot (THR-44); field-measurement consent position challenged (PROPOSED, counsel); trace sampling misses rare tenant-isolation faults.
- **Preferred:** Retention justification table, keyed-hash account/org IDs in all non-security logs (already for exported — extend), planted-secret scan must-find test in pipeline (already daily — make release-blocking), canary-tenant + correctness signals unsampled. **Alternatives:** shorter trace retention (debuggability cost).
- **Acceptance/Verification:** Log-leak drill RB-11/RB-06; access to log account itself audited + reviewed (§19-style).

## F04-21 — Alert/runbook volume exceeds plausible on-call capacity; baselines undefined at launch
- **Severity/Type:** High / Reliability defect. **Priority:** P1.
- **Evidence:** OBS ALT-01..42, AS-A15 limits are assumptions, "usual level learned per hour of week; until 4 weeks fixed limit by owner"; DEPLOY §12 alert hygiene rules, RB-01..28; §17 each alert fired once on purpose.
- **Root cause:** Completeness-first alerting; no alert budget (pages/week) or severity calibration against staffing (F04-01/18).
- **Consequence:** Page fatigue ⇒ SEV-1 missed; or alerts muted ⇒ SLO theatre.
- **Preferred:** Page only on user-harm/correctness/security (ALT-01,05,18,19,24,27,28 class), rest ticket/digest until baselined; publish pages/week + action-rate per alert, delete/demote no-action alerts (already rule — enforce with owner). **Alternatives:** managed NOC triage (cost, context loss).
- **Acceptance/Verification:** 4-week pilot alert review (AS-A15 test) with keep/demote/delete decisions recorded.

## F04-22 — Crosswalk "Covered" manufactures assurance; agent rules too thin to enforce the spec
- **Severity/Type:** High / Documentation+Governance defect. **Priority:** P0.
- **Evidence:** CROSSWALK 124 items mostly "Covered" = documented in owner doc (its own §1 definition), verification checklist §10 unchecked, legal §7 future-dated instruments with counsel caveats; `.claude/rules/30/40/60` total ~15 bullets pointing at owners; `AGENTS.md` risk classes R0–R4 (note: collides with release names R0–R5 — confusion risk in every gate discussion).
- **Root cause:** Mapping completeness mistaken for readiness; rules optimised for brevity over the 73-control reality; identifier collision R0–R4 vs R0–R5 never disambiguated in sample.
- **Consequence:** Owner/agent reads "Covered" as done; agent touching webhooks/payments gets 6 bullets and may never open SECURITY §6; "R3" means minors-release or auth-change-risk depending on file.
- **Preferred:** Crosswalk status renamed Documented/Partial/Decision/Open with evidence link required to advance; rules files add trigger table (touch X ⇒ must read CTL-Y + refused-case tests) without copying values; rename agent risk classes (e.g. CR-0..4) or releases. **Alternatives:** delete crosswalk after mapping (loses traceability); keep + banner (weak).
- **Acceptance/Verification:** No launch gate cites crosswalk alone; sampled agent task test shows correct owner docs opened; terminology grep clean.

## F04-23 — Supply chain & edge: signed artefacts without admission policy; CDN/SSRF details partial
- **Severity/Type:** Medium / Security defect. **Priority:** P2 (P1 before R1 pen test).
- **Evidence:** CTL-51/52/53 lockfile, SBOM, daily scan, protected main, isolated signed builds, deploy only signed; §9.2 patch clocks Critical 7d/High 30d; CROSSWALK #28/#33 OpenTelemetry/CDN Partial; CTL-13/64/65 CSP/HSTS strong; CTL-14 fetch role.
- **Root cause:** Provenance level, admission verification, dependency age/licence thresholds, CDN private-content exclusion/purge proof left to unsampled docs/decisions.
- **Consequence:** THR-39 poisoned dependency reaches prod despite SBOM (inventory ≠ prevention); cached private page served cross-tenant (cf. RB-21 purge).
- **Preferred:** Admission controller verifies signature+provenance+SBOM policy; dependency cooldown + maintainer-change alerts; CDN cache-key/purge tests incl. hide-profile ≤60s (already objective) and private-route no-store assertions in CI. **Alternatives:** accept + pen test (detective only).
- **Acceptance/Verification:** Unsigned artefact deploy attempt fails; cache-poisoning test suite; patch-clock compliance report.

## F04-24 — Abuse economics: rate/cost limits referenced, not sized; fraud automation limits may harm legit users
- **Severity/Type:** Medium / Security+Business defect. **Priority:** P1 (R1).
- **Evidence:** CTL-17 RL classes in unsampled API spec; CTL-38 automatic limits ≤72h, measured error rate; §8.12 fraud table, signals never use protected characteristics; DEPLOY §14 AI/SMS/upload/code-run spend limits; OBS ALT-40 new-account surge.
- **Root cause:** Limits without launch-traffic model (AS-A02 unsampled) or appeal capacity sizing.
- **Consequence:** THR-21/28/41 fake employers/scraping/cost exhaustion, or false-positive limits blocking genuine candidates/employers during drives with 72h appeal backlog.
- **Preferred:** Limit table with per-class values + drive/exam surge exceptions pre-approved, fraud-limit appeal SLA + staffing, cost kill-switches tested. **Alternatives:** stricter new-account limits (growth cost — Product disagreement expected).
- **Acceptance/Verification:** Load/abuse test at 3× peak (DEPLOY §17) incl. scraping + SMS-pumping simulation; false-positive rate reported weekly.

---

## Expected disagreements (for Master Architect arbitration)

1. **UX vs Security (F04-03/04/08/11):** UX will resist mandatory phishing-resistant factors for HM/faculty, shorter sessions, action-bound step-up, 60s file links, granular consent. Security position: derive friction from ACCESS sensitivity, not role prestige; measure abandonment, but Sens.4 actions don't get convenience exemptions. Compromise zone: risk-based step-up + passkey-first onboarding.
2. **Product vs Security/Reliability (F04-01/12/14/16/18):** Product will want full Career-OS scope, minors/campus, AI hiring help, 99.9% marketing claim at R1. Security/Reliability: narrow wedge, 18+ first, AI candidate-side only, PROPOSED SLOs until measured, Stage-A DR proven or launch delayed. This is the central arbitration: **scope vs funded trust**.
3. **Product vs Privacy (F04-11/20):** growth analytics/personalisation vs consent granularity, k≥10 suppression, field-measurement position. Privacy: no non-essential tracking pre-consent (already documented — hold the line), fairness data separated and counsel-gated.
4. **UX/Product vs Reliability (F04-15/19/21):** faster releases/flags vs canary minimum samples, contract-step caution, page-only-on-harm alerting. Reliability: automation earned by traffic + measured budgets, not assumed.
5. **Business vs Security (F04-05/09/24):** sole-operator orgs, instant payouts, frictionless employer posting vs self-grant delay, payout holds, verified-poster checks (CTL-40). Security: fake-employer harm (THR-21, Critical) is the brand-killer; friction there is the product.

**Unresolved owner/counsel decisions (PROPOSED, not approved):** launch slice + staffing budget (F04-01); SLO ratification (F04-02); CF-22 reset links (F04-03); lawful-basis/role register + DPDP commencement dates + e-commerce/intermediary classification (F04-11/18, crosswalk §7); PCI SAQ scope (F04-09); minors go/no-go (F04-12); DR stage A vs B pricing (F04-16).
