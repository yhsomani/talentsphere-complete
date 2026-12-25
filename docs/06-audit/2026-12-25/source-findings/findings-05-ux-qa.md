# Agents 5+8 — UX/Accessibility + QA/Testing Criticism (documentation only)

**Scope sampled:** `docs/03-experience/{UX_SPECIFICATION,INFORMATION_ARCHITECTURE,ACCESSIBILITY,DESIGN_SYSTEM,SCREEN_SPECIFICATIONS}.md`, `docs/03-experience/screens/jobs-recruitment.md` (sample), `docs/01-product/USER_JOURNEYS.md` (sample), `docs/04-engineering/TEST_STRATEGY.md`, `docs/engineering/CODE_REVIEW_SPEC.md` (sample). No code/config inspected. Nothing below claims implementation exists; several files correctly say so themselves (ACCESSIBILITY §1, TEST_STRATEGY preamble, DESIGN_SYSTEM preamble).

**Overall verdict:** This is not weak documentation — it is *over-complete* documentation. The UX/a11y/test corpus specifies an exemplary product at a scale (21 domains, 27 journeys, 61 integrations, R0–R5) that its own verification regime cannot credibly staff, and it repeatedly converts hard product choices into universal rules ("every screen", "every requirement", "never") with no waiver, sampling, or prioritisation mechanism. The predictable failure mode is not ignorance; it is silent non-compliance discovered late, or gates so expensive they get bypassed. Most findings below are therefore about testability, internal contradiction, and gate economics — not missing states, which are unusually well covered.

---

## UX / Accessibility findings

### UXQ-01 — Five destinations is a relabelling, not a simplification
- **Severity/Type:** High / UX defect + Product defect. **Priority:** P1, before R1 IA freeze.
- **Evidence:** IA §1 "Twenty-one domains become at most five destinations"; §2.3–2.6 enumerate personal/professional (6 spaces)/organization (7 destinations, Reports+Manage "not counted")/staff; header adds search, messages, notifications, calendar, help, person menu "not counted as destinations"; §11 gradual exposure hides destinations but "Every page stays reachable by search and by address."
- **Root cause:** Complexity budget is spent on naming containers, not removing capability; accounting exclusions (header, Reports, Manage) make the "≤5" claim unfalsifiable.
- **Consequence:** Context-switching errors (the exact harm §4 tries to prevent), support burden, and tree tests that pass on top level while real tasks fail at depth 3–4.
- **Preferred:** Publish a per-release destination/depth budget counting header and lower groups; defer whole spaces (Create/Freelance/Ventures) out of navigation until their release has paying users; measure *task* findability, not destination count. **Alternatives:** (a) Keep IA, add persistent "where am I / acting as" chrome — cheaper, treats symptom. (b) Split staff/org into separate products — cleanest, highest cost.
- **Acceptance:** For each release, a table lists every first-level entry a named persona sees (header included) ≤ agreed cap; no destination exists before its journey's release.
- **Verification:** IA §15 tree test extended to depth-3 tasks (≥30/audience) with pre-registered pass/fail and a named remediation if <80%; task test for wrong-context actions with zero-tolerance criterion already in §15, reported per release.

### UXQ-02 — "One primary action" (UXP-01) contradicts homes, headers, and job pages
- **Severity/Type:** Medium / UX + Documentation defect. **Priority:** P2.
- **Evidence:** UXP-01 "at most one primary action… If two seem equal, the screen has two jobs and is split" vs IA §5 home "at most 6 blocks and one primary action" plus P1 items that are inherently actionable, header create/messages/notifications, JOB-S02 (Apply + save + referral + report + share + adjustments).
- **Root cause:** Principle written as absolute; real screens need a hierarchy of actions, so implementers will either violate it silently or split screens into click-chains.
- **Consequence:** Principle loses authority; review arguments become taste.
- **Preferred:** Rewrite as "one *visually dominant* action; secondary actions follow PAT/CMP hierarchy; P1 blocks may each carry one action." **Alternative:** Enforce literally and accept more screens — rejected: harms UXP-07 small-phone completion.
- **Acceptance/Verification:** Design review checklist cites the revised rule; sampled screens (JOB-S01/S02/S04) annotated with action hierarchy; usability task success (UX §12.3) not regressed.

### UXQ-03 — State coverage is defaulted, therefore unverifiable per screen
- **Severity/Type:** High / Requirements + QA defect. **Priority:** P1.
- **Evidence:** SCREEN_SPECIFICATIONS §3 "A screen entry states only what differs"; jobs-recruitment rows merge "Loading, empty, error, success" into one cell and often specify only empty (JOB-S03, S05, S07, S08, S12); TEST_STRATEGY §8 maps Screen `-S` to "component and journey tests" with no state-matrix requirement.
- **Root cause:** Inheritance-by-default optimises document size at the expense of a checkable matrix; nobody can enumerate which screens lack a designed error/offline/permission state.
- **Consequence:** The states most associated with trust loss (partial failure, stale data, permission-hidden vs not-found, degraded search — JOB-S01's "Search is limited" is a good exception) ship undesigned.
- **Preferred:** Generate (in docs) a screen × state matrix (loading/empty/no-match/partial-error/whole-error/no-permission/offline/stale/conflict/restricted) marking default vs specified vs N/A-with-reason. **Alternative:** Require every screen row to spell all states — rejected: duplication the corpus rightly avoids.
- **Acceptance:** Matrix exists for R1 screens; no blank cells. **Verification:** QA samples matrix cells as test cases; accessibility page tests (ACCESSIBILITY §9 "every state") trace to matrix IDs.

### UXQ-04 — Offline rules contradict themselves and shared-device reality
- **Severity/Type:** High / UX + Security-adjacent defect. **Priority:** P1.
- **Evidence:** SCREEN_SPECIFICATIONS §3 offline: "actions that need the network are disabled with a reason" vs PAT-24 queue ("Will be sent when you're online", cancellable) and PAT-05 autosave failure "kept on this device"; PAT-24 "Nothing is saved for offline use on a device marked as shared" — but who marks it, and UJ-01's Meera uses "a shared phone" with no marking step in the journey.
- **Root cause:** Three owners (screen defaults, PAT-05, PAT-24) describe one behaviour; shared-device is assumed self-declared.
- **Consequence:** Lost work (violates UXP-05), or private drafts/evidence persisting on shared phones — a safety issue for minors and job-seekers hiding search from employers (UJ-05).
- **Preferred:** Single offline decision table per action class (queue / disable / local-only) referenced by all three files; shared-device mode offered at sign-in and after inactivity, defaulting to no local persistence for sensitive drafts. **Alternative:** Disable queueing entirely pre-R3 — simpler, sacrifices UXP-07.
- **Acceptance:** Table covers apply, test answers, messages, consent, payment, deletion (PAT-24 never-queue list preserved). **Verification:** E2E with connection drop at each step of UJ-03/UJ-06; shared-device test asserting no recoverable draft after sign-out.

### UXQ-05 — Forms: always-enabled submit + blur validation + minimum-length prose exclude the stated audience
- **Severity/Type:** Medium / UX + Accessibility defect. **Priority:** P2.
- **Evidence:** PAT-03/CMP-01 primary button "always enabled and explains what is missing"; SCREEN_SPECIFICATIONS §4 validation "when leaving a field"; JOB-S09 review requires 50–3,000 chars twice, JOB-S11 statement 50–1,000, JOB-S06 review 20–2,000; UX §3.2 reading level "ten years of schooling… checked with readers" with no method/sample.
- **Root cause:** Anti-dark-pattern and anti-spam rules applied uniformly, without weighing low-literacy, Hindi-first, or screen-reader users who meet errors serially.
- **Consequence:** Abandonment of reviews/referrals/appeals — precisely the trust signals the product needs; error-summary focus jump (CMP-15) plus blur errors can double-announce.
- **Preferred:** Keep always-enabled submit; validate on blur only after first submit attempt or for format-only fields; replace prose minima with structured prompts + optional detail (quality via moderation, not length). **Alternative:** Keep minima, add dictation/assisted writing — costlier, AI-draft raises authenticity issues for reviews.
- **Acceptance:** Form pattern states validation timing per field class; no mandatory free-text minimum >20 chars without named justification. **Verification:** Task tests with Hindi-first and assistive-tech users (UX §12.2 quotas) measuring error-recovery rate (§12.1), not just completion.

### UXQ-06 — Responsive exceptions swallow the rule; fixed bars collide
- **Severity/Type:** Medium / UX + Accessibility defect. **Priority:** P2.
- **Evidence:** UXP-07 core journeys on "360 px" vs ACCESSIBILITY AX-07/UX §11.2 "320 CSS px"; sideways scrolling allowed for "tables, code and boards" (the densest recruiter/staff surfaces); compact density 36 px controls (DESIGN_SYSTEM §2.6) vs 44 px touch target (AX-11) with "pointer only" as the only guard; small-screen fixed primary action (UX §11.2) + bottom navigation (IA §3) + on-screen keyboard + bulk bar (MI-08) all claim the bottom edge.
- **Root cause:** Breakpoint/target rules written per-file; no single stacking/safe-area specification.
- **Consequence:** Focus obscured (WCAG 2.4.11, claimed in AX-05), unreachable primary actions on entry-level Android — the primary test device.
- **Preferred:** One normative small-screen chrome spec (header ≤64 px already in CMP-34, bottom bar, primary action, keyboard, toast, bulk bar: priority and mutual exclusion); reconcile 320 vs 360 (adopt 320); compact density gated by input modality detection with touch override. **Alternative:** Drop fixed primary action — loses apply conversion on long job pages.
- **Acceptance/Verification:** 320 px + 200% text + keyboard-open screenshots for JOB-S02/S04 and a board; automated focus-obscured checks plus manual TalkBack pass (ACCESSIBILITY §8 primary matrix).

### UXQ-07 — Accessibility target is AA, but the exceptions are where users actually fail
- **Severity/Type:** High / Accessibility + Compliance concern. **Priority:** P1 (owner decision).
- **Evidence:** ACCESSIBILITY §1 captions "for all published video over 60 seconds" vs §5.4 "Captions for all recorded speech" and paid courses needing *checked* captions; §5.5 live captions "where the language is supported" (Hindi live caption quality unaddressed); §1 suppliers accepted with "a current conformance report and our own test" but no named equal-way per supplier; §7 user-authored content duties with publication blocking only for courses (LRN-F12); §5.3 extra time 25/50% "without documents" while other adjustments may need them; timer announcement at 5 minutes cannot be turned off (§5.3/CMP-58) — an autonomy vs safety trade-off stated, not justified.
- **Root cause:** Corpus tries to be simultaneously maximalist and pragmatic; the seams are exactly the high-stakes surfaces (tests, live interviews, payment, identity).
- **Consequence:** Conformance claim risk (file rightly claims none yet), adjustment refusals, and Hindi-speaking deaf users discovering the gap at interview time.
- **Preferred:** Publish an explicit exception register (surface, criterion, affected group, equal way, expiry) — §9 already requires this for release exceptions; extend it to design-time exceptions above; resolve the 60-second caption contradiction in favour of §5.4. **Alternative:** Lower target to "AA except listed surfaces" — honest but weakens UXP-10.
- **Acceptance:** No internal contradiction on captions; every "where supported" has a fallback named. **Verification:** Independent audit before R1 (§9) scoped to exception register; adjustment-request answer-time metric (§6, 2 working days) reported.

### UXQ-08 — Keyboard/shortcut and motion design creates new barriers while removing others
- **Severity/Type:** Medium / Accessibility defect. **Priority:** P2.
- **Evidence:** Single-letter shortcuts: `/` and Ctrl/Cmd+K search (IA §7), `M` move card (CMP-42), `?` shortcuts (UX §11.2), F6 to toast (CMP-22), player C/M/F (CMP-52) vs AX-04 "Single-letter shortcuts act only inside a focused part, or can be turned off" — off-switch specified only for search field (CMP-35); PAT-09 undo toast 10 seconds (keyboard-reachable, pausable) is short for switch/voice users; MI-09 particle feedback and MI-07 hold-to-confirm (1.5 s) sit uneasily with §2.9 "Nothing moves by itself" and calm brand; PAT-31/AX-05 focus to `h1` on every view change can strand list users despite PAT-01 return-restoration.
- **Root cause:** Power-user patterns imported without a global shortcut registry or conflict test (browser/AT/screen-reader quick-nav keys).
- **Consequence:** Accidental actions, undiscoverable undo, vestibular/cognitive load.
- **Preferred:** Shortcut registry with scope, disable-all setting, and AT-conflict check; undo window extended (e.g. 30 s) or persistent until next action for destructive-adjacent items; delete MI-09 (particles) as brand-inconsistent; specify focus target per navigation type (new view vs return vs filter). **Alternative:** Keep patterns, document exceptions — perpetuates AX-04 breach.
- **Acceptance/Verification:** Registry published; keyboard-only + NVDA/TalkBack scripts exercise every shortcut; reduced-motion pass shows no particle/hold dependence.

### UXQ-09 — Language strategy: Hindi depth, everything-else absence, unmeasured readability
- **Severity/Type:** Medium / UX defect. **Priority:** P2, owner decision on launch languages.
- **Evidence:** UX §4 English+Hindi only, native-editor gate, 40% length allowance, transliteration search — excellent — but no criteria for adding languages beyond "configuration when it has…" and no plan for users whose first language is neither; §3.2 reading-level claim has no instrument; ACCESSIBILITY §8 requires Hindi screen-reader testing with "a Hindi voice" without naming voice quality/availability on entry-level Android.
- **Root cause:** Depth-over-breadth choice is defensible but never stated as a decision with consequences (who is excluded at launch).
- **Consequence:** Silent exclusion; machine-translation offer (§4) becomes the de facto path for other languages without quality gates.
- **Preferred:** Record launch-language decision + exclusion impact in assumptions; define readability check (sample, task-based comprehension, §12.1 "Understanding" measure) and Hindi TTS test fixtures. **Alternative:** Add a third language shallowly — rejected: violates own editor/help gate.
- **Acceptance/Verification:** Decision recorded as PROPOSED until owner approves; Hindi release gate evidence (editor review + task test) attached per release (§4 already requires it — make it a release-gate line item, see UXQ-14).

### UXQ-10 — Journeys are invented personas with one failure each; assisted/shared/low-literacy paths missing
- **Severity/Type:** High / Requirements defect. **Priority:** P1.
- **Evidence:** USER_JOURNEYS preamble: "not research subjects, and no behaviour described here has been observed yet"; each sampled journey has exactly one "Main alternative" and one "Failure and recovery"; "Evidence of success… Targets are set after the first release" yet UX §12.3 sets numeric targets (95% join, 90% apply…) labelled assumptions; no journey for assisted-digital (cyber-café/placement-cell operator), shared-device return, low-literacy voice-first, or cross-context interruption (applying while acting as recruiter).
- **Root cause:** Journey set optimised for domain coverage (27 journeys) over failure-mode coverage.
- **Consequence:** Build order follows happy paths; the moments that matter (§"Moment that matters") are asserted, not evidenced.
- **Preferred:** Keep 27 as coverage map; designate 5–7 *evidenced* journeys requiring prototype tests before build (UX §12.2 already promises 5–8 people/journey — tie release scope to completed tests); add failure variants for interruption, wrong context, shared device, assisted use. **Alternative:** Research all 27 — unaffordable, delays R1.
- **Acceptance:** R1 journeys (UJ-03, UJ-14, UJ-23, UJ-25, UJ-27) have test evidence or explicit risk acceptance. **Verification:** Usability reports with seriousness ratings (§12.2); seriousness-4 stops release — already stated, needs gate linkage.

---

## QA / Testing findings

### UXQ-11 — "Every requirement has a named way to verify it" is untestable as written
- **Severity/Type:** High / QA defect. **Priority:** P1.
- **Evidence:** TEST_STRATEGY §1.1, §8 verification table by ID type; §10 measure "Criteria with a passing test" with no denominator, sampling, or orphan-ID detection; TSC-01…16 sets (§3) may be left out "only with a reason" — no waiver owner, expiry, or register.
- **Root cause:** Traceability asserted by ID convention, not by a maintained matrix; conventions decay silently across 21 domains.
- **Consequence:** Coverage theatre: criteria counted where tests exist, invisible where they don't.
- **Preferred:** Requirement→criterion→test traceability matrix (generated from docs, reviewed by hand) with orphan report as a merge gate for R1 scope; TSC omissions recorded in a waiver register with owner+expiry. **Alternative:** Sample-based audit per release — cheaper, weaker; acceptable only if sampling frame is published.
- **Acceptance:** Zero orphan R1 criteria or waived with expiry. **Verification:** Independent QA audit reproduces matrix from IDs; escaped-defect analysis (§10) maps each escape to missing/weak test.

### UXQ-12 — Gate economics: nightly everything, manual everything, staffed by nobody named
- **Severity/Type:** High / QA + Reliability defect. **Priority:** P1.
- **Evidence:** TEST_STRATEGY §2: cross-domain INT-01…61 nightly with fault injection; E2E core on every merge; accessibility manual pass per feature with each primary screen reader (§5, ACCESSIBILITY §9) plus ≥5 assistive-tech users per release; performance weekly, reliability monthly, recovery quarterly; §9 responsibilities name roles (quality lead, security lead, designer) with no capacity/FTE assumption.
- **Root cause:** Strategy specifies ideal verification without a cost model or risk-based tiering by release.
- **Consequence:** Suites get slow/flaky, manual passes get pencil-whipped, gates get bypassed under deadline — worse than a smaller honest gate. §1.5 flaky-test rule (fix/remove in 5 days) will collide with nightly breadth.
- **Preferred:** Tier gates by release and risk (R1: E2E-01…04, tenant isolation, money n/a, a11y primary matrix on core journeys); publish suite time/flake budgets; name accountable owners. **Alternative:** Keep full matrix, accept slower releases — legitimate only as explicit owner decision.
- **Acceptance:** Per-release gate table with runtime budget and owner per suite. **Verification:** Gate metrics (§10: time change→result, unstable tests+age) reported; breach triggers scope cut, not silent skipping.

### UXQ-13 — Negative/failure testing is strong in taxonomy, weak in oracles
- **Severity/Type:** Medium / QA defect. **Priority:** P2.
- **Evidence:** TSC-03…16 and TSP-01…07 are genuinely good; but pass criteria lean on undefined targets ("meet NFR latency", "zero-staleness requirement", CTL-24/NFR-SEC-04 referenced, not sampled here); AI fairness/quality (§5) thresholds "agreed before release" — i.e. not yet agreed; search judged sets, fairness re-tests twice yearly with no disparity threshold or remediation trigger; provider sandbox fidelity assumed (§2 contract "recorded and live sandbox", §6) with no sandbox-vs-production divergence handling.
- **Root cause:** Scenario enumeration outran oracle definition.
- **Consequence:** Tests pass by construction; fairness/AI regressions have no tripwire.
- **Preferred:** For each TSP/TSC set, name oracle + threshold + data fixture owner before the feature's release; pre-register AI/fairness thresholds and stop-rules. **Alternative:** Exploratory charters for AI/fairness — useful supplement, not a gate.
- **Acceptance/Verification:** Threshold table approved by domain experts (§9 already assigns them); mutation/seeded-defect checks for money/tenant suites prove oracles can fail.

### UXQ-14 — Release gates have no waiver path — except accessibility, which has the only honest one
- **Severity/Type:** High / QA + Governance defect. **Priority:** P1.
- **Evidence:** TEST_STRATEGY §7 release gate: all journeys pass, no sev-1/2, a11y review done, restore+rollback rehearsed — no exception process, approver, or expiry; ACCESSIBILITY §9 by contrast defines exception (owner + a11y lead, equal way, end date, public statement, class-1 none); UX §10.1 commercial/consent review record and §12.2 seriousness-4 stop are not referenced in §7 gates; severity scales differ across files (TEST_STRATEGY sev 1–4, ACCESSIBILITY class 1–4, CODE_REVIEW_SPEC P0–P2 mapping) with no crosswalk.
- **Root cause:** Each discipline wrote its own gate; nobody integrated them.
- **Consequence:** First missed gate forces an undocumented bypass, normalising bypasses.
- **Preferred:** Single release-gate checklist integrating test, a11y, UX ethical review (§10.1), security, restore/rollback; one severity crosswalk; waiver = named approver + expiry + public/internal register, sev-1/class-1 non-waivable. **Alternative:** Keep separate gates with a release manager reconciling — person-dependent.
- **Acceptance/Verification:** Checklist exists; a tabletop exercise runs a failing gate through waiver and through stop.

### UXQ-15 — Review governance (CODE_REVIEW_SPEC) is enterprise theatre with a single point of failure
- **Severity/Type:** High / QA + Documentation defect. **Priority:** P1.
- **Evidence:** EAEIAS v2.0 spans 14 specialist perspectives, 10 operating modes, semantic-deduplication review; merge requires Codex machine-readable clean state on exact head/base, fallback only on explicit usage-limit, 50-minute polling gate (§27); internal contradiction: §2.17 "Merging is permitted only under the Merge gates" vs §27.7/merge-gate note "merging stays a human decision / open question for the owner"; enforcement status (§27, observed 2026-12-25) admits ruleset does not require approval/resolved conversations/up-to-date branch.
- **Root cause:** Assurance process designed for a large org, applied to a small team; bot availability becomes the critical path.
- **Consequence:** Review latency, fallback incompleteness (GAP-270/299 noted in-file), and process compliance substituting for judgement; UX/a11y review has no equivalent gate presence.
- **Preferred:** Shrink to risk-tiered review (R0–R3 already in AGENTS.md): human reviewer + automated checks for most, deep review for R3; resolve merge-authority contradiction by owner decision; add UX/a11y reviewer requirement for screen changes. **Alternative:** Keep Codex gate, add SLA/escalation — retains dependency.
- **Acceptance:** One unambiguous merge rule; gate failure modes have human override with recorded reason. **Verification:** Review lead-time and escaped-defect rate tracked (§21 metrics); override log reviewed monthly.

### UXQ-16 — Environments/data: production-shaped synthetic data and quarterly recovery are asserted, not planned
- **Severity/Type:** Medium / QA + Reliability defect. **Priority:** P2.
- **Evidence:** TEST_STRATEGY §6 staging "synthetic at production volume and shape", real data never leaves production (good), synthetic diversity listed; no data-generation/refresh cadence, cost, or shape-drift detection; §2 recovery quarterly vs §7 release requiring restore rehearsed "in the last quarter" — a release cadence faster than quarterly makes the gate stale by construction; test accounts in production "marked and excluded" with no exclusion verification.
- **Root cause:** Environment table describes intent, not operations.
- **Consequence:** Performance/recovery evidence that doesn't resemble production; metric contamination.
- **Preferred:** Data factory spec (generation, refresh, drift checks), restore rehearsal tied to release train not calendar, test-account exclusion test. **Alternative:** Smaller staging + production canary with guardrails (§7 widen-exposure) — shifts risk to real users, needs consent/privacy review.
- **Acceptance/Verification:** Restore drill report with RPO/RTO measured (targets owned elsewhere); synthetic-vs-prod shape comparison published per release.

---

## Expected disagreements (for Master Architect arbitration)

1. **Security vs UX (UXQ-04, UXQ-08):** Security will push step-up (PAT-16), no local persistence, short undo/session windows; UX pushes never-lose-work (UXP-05) and longer undo. Arbitration needed on shared-device defaults and draft encryption vs deletion — do not average; decide per data class.
2. **Product vs UX/QA (UXQ-01, UXQ-10, UXQ-12):** Product scope (27 journeys, R1–R5 breadth) vs evidenced-journey and gate-capacity limits. UX/QA position: cut destinations/journeys per release or fund verification; Product will argue breadth is the differentiation. Owner decision required — mark PROPOSED.
3. **Security vs Accessibility (UXQ-07):** Robot checks, identity/selfie verification, controlled-test monitoring vs AX rules and adjustment duties. ACCESSIBILITY §5.8/5.9 already sides with access; Security must name residual fraud risk accepted.
4. **Product/Business vs UX ethics (UX §10, UXQ-14):** Promoted placement, notifications, trial conversion vs ED-01…16 and §10.1 review gate. QA position: ethical review is a release gate, not advisory.
5. **QA vs Engineering velocity (UXQ-11/12/15):** Traceability matrix + tiered gates + smaller review process will be read as bureaucracy by one side and as weakening by the other; the disagreement is really about who may waive, which UXQ-14 forces into the open.
