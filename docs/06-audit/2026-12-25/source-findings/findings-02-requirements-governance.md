# Agents 2+10 — Product Requirements + Documentation Governance Criticism

Scope/method: documentation only. Sampled via `muse.read`: `SSOT.md`, `AGENTS.md`, `CLAUDE.md`, `docs/INDEX.md`, `docs/governance/GOVERNANCE.md`, `docs/GLOSSARY.md`, `docs/01-product/PRD.md` (full), `BRD.md` §§1–10,14–21, `FRD.md` §§1–13,24–25, registries (heads), traceability §§1–5 (head), risks §§1–7, all eight `.claude/rules/*.md`, and `inventory.json` sizes. Feature-spec bodies, catalogue, NFR, journeys, architecture/experience/engineering bodies were **not** sampled; claims about them are marked verification gaps, not facts. No code/config inspected.

## Quantified bloat (from inventory.json sizes only)

- Parent brief: 110 files / ~747k words. Inventory corroborates scale, not word count.
- Nine domain groups × five subjects (features/data/API/screens/backlog, per INDEX): feature files 103,763–162,931 B each (~1.18 MB total), screens ~60,768–86,566 B (~0.64 MB), API ~36,850–48,645 B (~0.39 MB), data ~33,237–50,262 B (~0.37 MB), backlog ~17,423–23,292 B (~0.18 MB) — ≈2.75 MB for the quintuplicated domain set alone, before parents.
- Single parents rival books: `INTEGRATION_SPECIFICATION.md` 158,912 B, `ACCESS_CONTROL.md` 115,407 B, `SECURITY_SPECIFICATION.md` 79,622 B, `COMPETITIVE_STRATEGY.md` 75,098 B, `BRD.md` 74,781 B, `SYSTEM_ARCHITECTURE.md` 73,574 B, `USER_JOURNEYS.md` 72,493 B, `REQUIREMENTS_TRACEABILITY.md` 72,842 B. Against this, `GLOSSARY.md` is 4,269 B and each `.claude/rules/*` is 562–1,013 B: governance is pointer-thin, substance is unreadable-in-context.
- Exact mirror duplication admitted in INDEX/GOVERNANCE §6: `.agents/skills/` = `.claude/skills/`; identical sizes in inventory (12,767 + 15,677 + 8,198 + 3,794 + 5,017 = 45,453 B duplicated verbatim).
- Legacy test-input files retained with "no authority": `FEATURE_REGISTRY.md` 51,151 B + `BUSINESS_RULE_REGISTRY.md` 31,162 B + `API_CONTRACTS.md` 62,653 B + `PRICING.md` 7,454 B ≈ 152 KB of non-authoritative text that tests nonetheless enforce (INDEX, "Files that tests read").

---

## Findings

### RG-01 — The blueprint is simultaneously authoritative, unapproved, and not permission to build
- **Severity/Type:** Critical / Documentation + Requirements defect.
- **Evidence:** SSOT status: "takes effect when the owner accepts it, and it does not by itself approve any work"; PRD head: "Everything here is proposed; nothing is built"; BRD head: "Nothing described here is built… no users, revenue or partners"; RISKS §6 "Decisions taken: None has been taken yet" (empty table) despite 43 open decisions OD-01…OD-43; AGENTS: "Agents implement authorized work under SSOT.md… PRD §8 owns scope. During stabilization, no feature expansion outside owner-approved PRD §8 feature/journey IDs"; GOVERNANCE §1: "A specification is not permission to build."
- **Root cause:** A greenfield target blueprint was layered over a stabilization regime without an acceptance record, version, date, or approver in any sampled document (no doc sampled carries version/owner/status metadata).
- **Consequence:** An implementer cannot tell which requirements are binding, proposed, or forbidden to start. Every downstream "requirement" inherits this ambiguity; agents must either stall or silently treat proposals as approval — exactly what GOVERNANCE forbids.
- **Preferred solution:** One acceptance record in SSOT: version, date, owner decision per release (R0–R5), and explicit list of OD items blocking each release; mark every other document PROPOSED until its release is accepted. **Alternatives:** (a) declare blueprint aspirational and freeze a small R1 requirements subset as the only normative text (cheaper, loses completeness); (b) owner ratifies all 214 features at once (fast, reckless given OD-01/02/03 unanswered).
- **Acceptance:** SSOT names accepted scope + date + decider; PRD §8 and AGENTS stabilization clause cite the same acceptance ID. **Verification:** grep-able acceptance ID; RISKS §6 non-empty for OD-01/02. **Priority:** P0, before any implementation brief.

### RG-02 — Scope is defined at civilizational scale before the core assumption is tested
- **Severity/Type:** Critical / Requirements defect.
- **Evidence:** PRD §5: "22 domains and 214 features"; §4 lists 16 audiences from 13-year-olds to enterprises/agencies/communities; BRD §1/§17: core assumption AS-B01 (employers change decisions because of evidence) untested, stop rule "If AS-B01 fails, the build does not start"; RISKS RSK-26 (High/High): "214 features in 22 domains… Many half-finished parts"; RSK-02: R1 "verified" loop contains mostly claims because tests/credentials arrive in R2.
- **Root cause:** Completeness was valued over falsifiability; later-release domains (ventures, freelance, enterprise, minors) received full specification depth equal to R1.
- **Consequence:** ~747k words specify R3–R5 behaviour that AS-B01/AS-B05/AS-B06 results will likely invalidate; maintenance cost is incurred now, learning later. R1's own promise ("verified career loop") is undermined by its evidence supply (RSK-02, OD-03 undecided).
- **Preferred solution:** Tier specification depth by release: R0/R1 normative and testable; R2 outline; R3–R5 one-page intent + open decisions only, expanded at their gate. Decide OD-03 (hand-reviewed work sample vs bringing a test forward) before R1 build. **Alternatives:** keep full blueprint but freeze R3+ files (still invites agents to read/build them); delete later domains (loses design coherence for evidence model).
- **Acceptance:** Each feature file states release-tier depth; no R3+ feature has acceptance criteria before its gate. **Verification:** catalogue audit by release vs file size. **Priority:** P0.

### RG-03 — Two incompatible requirement universes coexist: blueprint IDs vs legacy registries
- **Severity/Type:** Critical / Documentation defect (SSOT violation).
- **Evidence:** PRD: 214 features, domain IDs (`LRN-F03`); FEATURE_REGISTRY head: "canonical 173-feature identities… implementation status… acceptance criteria of the first release," IDs `F-01…F-173`, phases Ph0–Ph10+, priorities P0–P10 — yet banner says "Test input, not product documentation… has no authority." BUSINESS_RULE_REGISTRY: "owns the number and text of every business rule BR-01…BR-248, BR-269…BR-281" vs blueprint `GEN-Bxx`/domain `LRN-Bxx` (SSOT identifiers). INDEX admits four legacy files stay because tests read them, "three of them security tests."
- **Root cause:** Tests were coupled to prose files; deprecation was declared in banners instead of migrating the tests/fixtures.
- **Consequence:** The least authoritative documents are the most mechanically enforced. An agent searching "feature" finds 173 vs 214, Phases vs Releases, BR vs GEN-B, with contradictory authority claims inside the same file (banner vs "Authority" section). Security behaviour is pinned to superseded text.
- **Preferred solution:** Extract test fixtures into test-owned data (IDs only), delete registries/API_CONTRACTS/PRICING from docs, publish a one-time old→new ID map in Git history/release note, not as living docs. **Alternatives:** keep registries but strip their Authority sections and rename `*.fixture.md` (half-measure; still searchable as requirements); regenerate registries from blueprint (violates GOVERNANCE no-generators rule — see RG-09).
- **Acceptance:** No non-authoritative Markdown is read by tests; one feature count, one rule-ID family in the repo. **Verification:** test suite passes with legacy files removed; ID-family census. **Priority:** P0.

### RG-04 — Legacy registries are internally duplicated, gapped, and self-contradictory (sampled head)
- **Severity/Type:** High / Requirements defect.
- **Evidence:** BUSINESS_RULE_REGISTRY sampled rows: BR-15 ≈ BR-39 (duplicate active application), BR-37 ≈ BR-61 (≥70% profile gate), BR-25 ≈ BR-60 (XP uniqueness), BR-03 ≈ BR-40 (recruiter scope); ID padding flips BR-01…BR-35 then BR-036…; BR-249…BR-268 "stay unused" because older text cites them "by mistake"; BR-35 "SUPERSEDED"; BR-07 flagged open conflict with BR-115; BR-24 depends on "TD-05 (its text exists nowhere in this repository)"; many rules annotated "not in force for the first release" inline. FEATURE_REGISTRY retains F-38/F-39 DEPRECATED, F-62/F-63 NOT RECOMMENDED, F-45/F-61 vendor/OD-gated.
- **Root cause:** Append-only numbering with no deduplication pass; status encoded as prose annotations.
- **Consequence:** Even as test input it teaches agents wrong/duplicate rules; "never reuse an identifier" (SSOT) has produced a minefield of dead IDs that must be carried forever.
- **Preferred solution:** Subsumed by RG-03 deletion; if retained short-term, add machine-readable status field per row and a duplicate-of pointer. **Alternative:** renumber cleanly — rejected: breaks citations, and SSOT forbids it, which is precisely why deletion beats repair.
- **Acceptance/Verification:** duplicate-rule pairs resolved to one ID or file removed; no rule cites a nonexistent document. **Priority:** P1 (P0 if registries survive RG-03).

### RG-05 — Traceability is range arithmetic, not traceability
- **Severity/Type:** High / Documentation defect.
- **Evidence:** REQUIREMENTS_TRACEABILITY §1: Requirements column is a range ("R1–R8 means LRN-F01.R1 to R1.R8"); Criteria/tests likewise ranges with "Each criterion has the test with the same number" assumed, not shown; §3: GEN-B, FR-01…FR-81, NFR, CTL, access control, AX "have no row… each feature inherits them"; universal integrations INT-35/36/37/40/60/61 apply "also where a row does not repeat them"; sampled row CRD-F05 integrations: "INT-55, none (addition proposed)"; §4 release gates use E2E-01…E2E-13 and INI-01…INI-07, ID families absent from SSOT's identifier table.
- **Root cause:** Matrix optimized for compactness/hand-maintenance (72,842 B already) over verifiability.
- **Consequence:** A missing R/A/T inside a range, an unimplemented inherited control, or a dangling INT is invisible. The matrix can be perfectly formatted and wholly false; it proves linkage syntax, not coverage. Inherited-everywhere requirements are exactly the ones (erasure, consent, audit) whose omission is catastrophic (RSK-21).
- **Preferred solution:** Generate the matrix from structured front-matter/ID declarations in owning docs (requires reversing GOVERNANCE's no-generator rule for indexes only), with per-ID rows and a dangling-reference check. **Alternatives:** keep ranges but add a periodic manual audit sampling ranges end-to-end (cheaper, weaker); shrink scope so hand traceability is feasible (see RG-02).
- **Acceptance:** Every R/A/T/INT/CTL ID resolves to exactly one definition; orphan and gap report is empty. **Verification:** automated ID census in CI (read-only check, allowed by GOVERNANCE §2). **Priority:** P1.

### RG-06 — Identifier families have proliferated beyond the SSOT registry
- **Severity/Type:** High / Documentation defect.
- **Evidence:** SSOT identifier table lists ~14 forms. Sampled docs additionally use: BO, SR, PS, BM, AS-B, UJ, FR, PAT, GEN-B, domain-B, CTL, TSP, DEC, OD, RSK, CF, MI, DPN, INI, E2E, AX, RT-LOG, RL-AUTH, GEN-W, plus legacy F-, BR-, MIG-, GAP-, ADR-, TD-. SSOT says DEC is defined in system architecture, AS in "the document that uses it," CF in risks, MI in design system — i.e., the registry itself delegates definition elsewhere.
- **Root cause:** Each document minted IDs locally; SSOT table was not a gate.
- **Consequence:** Agents cannot reliably parse, search, or cite requirements; collisions/near-collisions (R1 release vs R1 requirement suffix vs RSK; BR business rule vs BRD) invite silent misreference. "Never reused or renumbered" freezes the sprawl.
- **Preferred solution:** Freeze new families; SSOT table becomes exhaustive with owner + regex per family; merge/retire families with <10 instances (MI, TSP, DPN→OD/RSK). **Alternative:** accept sprawl, publish a decoder page — treats symptom.
- **Acceptance:** ID census matches SSOT table exactly. **Verification:** scripted scan (read-only). **Priority:** P1.

### RG-07 — BRD/PRD/FRD overlap each other and their neighbours despite one-owner rule
- **Severity/Type:** High / Requirements + Documentation defect.
- **Evidence:** SSOT rule 1: "One subject has one owner. Other documents link to it." Yet: vision/mission restated in SSOT, PRD §1, BRD §2; revenue intent in BRD §16 vs BUSINESS_MODEL owning it; legal summary BRD §20 vs SECURITY_SPECIFICATION/RISKS; risks BRD §19 vs RISKS register; operating model/policies BRD §15 vs engineering/ops docs; PRD §6 behaviour (navigation, homes, personalization, search, notifications, privacy, AI, analytics) restates FRD/PLT/TRS/UX-owned behaviour; PRD §10 acceptance vs feature acceptance criteria vs TEST_STRATEGY; FRD §1 itself needs a 9-row table redirecting to other owners, and FRD §§24 state machines are "patterns… A domain may leave out states and use names that fit" — a shared requirement that expressly permits divergence.
- **Root cause:** Each document was written to be self-contained for a different reader; linking discipline lost to readability.
- **Consequence:** Semantic duplicates drift (see RG-08 conflicts); a change must be hunted across BRD/PRD/FRD/feature/UX/API/screen/backlog/traceability — SSOT rule 3 already demands updating six places per feature change, admitting the duplication it forbids.
- **Preferred solution:** Demote BRD to business case + measures + assumptions (delete §§15,16,19,20 bodies to links); PRD §6 to principles + links; FRD state machines either normative (exact states) or moved to architecture as patterns. **Alternative:** keep redundancy but designate precedence per topic in SSOT (formalizes drift management instead of removing drift).
- **Acceptance:** Each sampled topic has one normative home; other mentions are one-line links. **Verification:** semantic-duplicate review per GOVERNANCE §2 table, recorded. **Priority:** P1.

### RG-08 — 25 recorded conflicts + 43 open decisions mean the blueprint contradicts itself on safety-critical values
- **Severity/Type:** Critical / Requirements defect.
- **Evidence:** RISKS §7 CF-01…CF-25 (2026-12-25): password length 10 vs 12, session lifetimes (three variants for staff), second-factor roles, private-link expiry, permission-cache staleness (next request vs 5 s vs 60 s), retry counts, search latency 500 vs 800 ms, offline queue vs disable, consent-record schema gaps (CF-18/19), account retention without end (CF-20), password-reset-by-link open (CF-22, echoed in `.claude/rules/30-security.md`). Mitigation stated only in RISKS §7: "Where a value protects people, build to the stricter side meanwhile" — not in SSOT/AGENTS/rules. OD working assumptions (e.g., OD-01 entry plan "Accepted," OD-38 brand "Accepted") are written into the blueprint as if decided while §6 says none taken.
- **Root cause:** Parallel authoring of domain files against shared parents without a values registry; assumptions used to keep text complete.
- **Consequence:** Two implementers following two owning documents build incompatible, individually "compliant" systems; security reviewers cannot pass/fail against contradictory controls. "Working assumption" text will be quoted as decision.
- **Preferred solution:** Single values/parameters register (config) owned by one document; CF items blocking R0/R1 decided before build; stricter-side rule promoted to SSOT + AGENTS; assumptions typographically distinct and excluded from acceptance criteria. **Alternatives:** decide conflicts ad hoc per PR (perpetuates); freeze blueprint until all 43 OD answered (unnecessary — most are R2+).
- **Acceptance:** CF-01…CF-13, CF-18/19/20/22/25 closed or explicitly deferred with stricter value named in owner doc. **Verification:** CF register empty for R0/R1 scope. **Priority:** P0 for R0/R1 subset.

### RG-09 — Governance rules make the corpus unmaintainable by design
- **Severity/Type:** High / Documentation defect.
- **Evidence:** GOVERNANCE §2: deduplication is manual ("A person or agent who reads both passages decides… A tool may find candidates; it does not decide, rewrite or delete"); "Documentation is authored by hand (no generators). No script, template or job generates, rewrites or synchronizes one"; AGENTS: "Write docs by hand from verified code, never via scripts or templates"; SSOT rule 3: feature change updates specification+data+API+screen+backlog+traceability in one change; GOVERNANCE §6: mirrors change together, AGENTS.md <8 KB (the only size budget in sampled docs). RISKS RSK-29: founder dependence, "All roles start with one person"; BRD §15.1: "The founder holds every role until a person is named," yet BO owners are CPO/Head of Hiring/Finance/etc.
- **Root cause:** Anti-slop rules written for a small doc set, retained at 747k words; roles specified for an organization that does not exist.
- **Consequence:** Consistency depends on heroic manual effort by one person; predictable result is CF-01…25. Hand-sync of five domain files + traceability per change guarantees stale rows. Named owner roles with no person = no owner (RISKS §1 itself requires named person for High-impact risks before exposure; sampled register has roles only).
- **Preferred solution:** Permit generated indexes/matrices/ID censuses (human-authored sources, machine-assembled views) with read-only checks; assign named owner + deputy per document in SSOT; add per-file size/reading budget. **Alternative:** drastically cut corpus (RG-02) until hand maintenance is honest.
- **Acceptance:** Traceability/INDEX generated or check-verified; every High risk has a named person before its release. **Verification:** CI doc checks; SSOT owner column. **Priority:** P1.

### RG-10 — BRD measures and stakeholder requirements are untestable as written
- **Severity/Type:** High / Requirements defect.
- **Evidence:** BRD §3: "No target numbers are set… owner sets a target after the first 90 days"; §14 defines BM-01…BM-29 precisely but with no thresholds, baselines, or stop values except AS thresholds in §17; SR-01…SR-21 "acceptance signals" are qualitative ("post again without being asked," "figures that can be explained"); personas PS-01…PS-25 "built from reasoning… not interview results"; §5: "No market size is given"; §20 legal: "No primary text was read" — contradicted by RISKS head claiming "limited primary-source check… as checked on 2026-12-26" (a date after the 2026-12-25 governance removal/conflict review; future-dated verification). PRD §8 release acceptance leans on journey IDs (UJ-xx) whose content was not sampled — verification gap.
- **Root cause:** Honesty about unknowns (commendable) without decision-forcing thresholds; documents updated at different times with no version stamps.
- **Consequence:** Releases can be declared successful against any outcome; guardrail rule ("worse for two months") has no magnitude. Future-dated legal check undermines trust in all dates.
- **Preferred solution:** Pre-register numeric gate thresholds for R1 (BM-02/03/06/22 + AS-B01…06) before pilot; correct/re-date legal verification note; stamp each doc with last-verified date + sources. **Alternative:** accept qualitative gates with owner sign-off recorded per release (weaker, still better than silence).
- **Acceptance:** R1 gate table with numbers + decider; no future-dated claims. **Verification:** BRD §14/§17 + RISKS head consistency check. **Priority:** P1 (P0 before pilot spend).

### RG-11 — FRD acceptance criteria are single-example and partly untestable; "(config)" is an unbounded escape hatch
- **Severity/Type:** Medium / Requirements defect.
- **Evidence:** FRD sampled §§2–13: exactly one Given/When/Then per FR (e.g., FR-14 typo tolerance tested by one "Postgress" case; FR-29 by one Berlin conversion); FR-25.A1 test level "manual" ("a type without one fails review"); pervasive "(config)" values (180-day drafts, 90-day consent re-ask, 15-min holds, reminder cadence) with FRD §1 delegating changes to TRS-F07, no range/owner/approval stated in FRD; exceptions delegate to domain rules (LRN-B09, JOB-B09, ASM-B08…) not sampled — completeness unverifiable from FRD alone; FR-15 bans fit-sorting in UI/API while PRD §6.5 permits explained ordering — boundary (sort vs order) ambiguous.
- **Root cause:** Criterion-per-requirement template symmetry over risk-based test design.
- **Consequence:** Passing FR-xx.T1 proves the example, not the requirement; config can silently change product behaviour without requirement change; negative/edge cases (the ones that leak data, cf. FR-16/FR-21) get one shot each.
- **Preferred solution:** Risk-tier criteria: security/privacy/money FRs get negative + boundary criteria; config values get allowed range + change authority in the values register (RG-08). **Alternative:** accept single-criterion for low-risk FRs explicitly, labelled as such.
- **Acceptance:** FR-03/08/12/16/21/34-class requirements have refusal-path criteria; every (config) resolves to register entry. **Verification:** FRD audit table. **Priority:** P2.

### RG-12 — Glossary and terminology cannot support 214 features; key terms are ambiguous by admission
- **Severity/Type:** Medium / Documentation defect.
- **Evidence:** GLOSSARY (4,269 B, ~55 terms) claims "One meaning for each term, in documents, in the product and in code," yet defines Recommendation as two meanings ("Always say which"), omits sampled load-bearing terms (cluster, release/gate, config, assumption, working assumption, fit vs readiness vs gap boundaries beyond one line, E0–E4 levels themselves, must/should/could, seller vs organization, context vs acting context usage), and defines Capability/Role/Permission/Membership/Tenant/Unit in ways whose distinctions live in ACCESS_CONTROL (115,407 B, not sampled). PRD/BRD use "verified," "checked," "strong evidence," "proof" interchangeably in sampled text.
- **Root cause:** Glossary written as summary, not as controlled vocabulary with forbidden synonyms.
- **Consequence:** Requirement ambiguity at the exact point of the product's core claim (what "verified" means); translators (Hindi-first, PRD §6.9) inherit the ambiguity.
- **Preferred solution:** Expand glossary with E-level table, banned-synonym list, and term-owner links; lint for banned terms. **Alternative:** shrink claims — glossary as "common terms" only, definitions owned by domain docs (but then SSOT must say so).
- **Acceptance:** Every ID-family and core noun in PRD §§1–8 defined or linked. **Verification:** term census vs glossary. **Priority:** P2.

### RG-13 — AI-agent rules are pointers without precedence, budget, or enforcement parity
- **Severity/Type:** High / Documentation defect.
- **Evidence:** Eight `.claude/rules/*.md` (562–1,013 B each) all repeat "Adds to AGENTS.md, which wins… Values live in the linked owner; do not copy them here" and link into multi-10-KB owners (e.g., security → SECURITY_SPECIFICATION controls; UX → UX §10.1 + Deployment §17). CLAUDE.md is an adapter importing AGENTS.md; INDEX lists further adapters (Gemini, Copilot, Cursor), nested AGENTS.md files, skills, reviewers, workflows, validators — none sampled, parity unverifiable. GOVERNANCE §8 priority order ("product outcome, evidence and truth, user and business requirements, security… documentation and governance" last; skill is "a baseline and not a limit") sits uneasily with SSOT authority and `.claude/rules/00-governance.md` "do not choose: ask" — no sampled rule resolves outcome-vs-governance conflict. Specifics leak into generic rules (30-security CF-22/CTL-73; 50-ux commercial-journey review record) with no expiry. No rule states context budget, which documents to load per task beyond INDEX task table, stop/escalation format, or what to do when linked owner contradicts AGENTS.
- **Root cause:** Rules designed as anti-duplication stubs; operational behaviour delegated to unsampled skills/workflows.
- **Consequence:** Agent compliance depends on loading huge owners and resolving unstated precedence — the failure mode already visible as CF conflicts and legacy-file authority confusion. Claude-specific rules risk diverging from other hosts' adapters.
- **Preferred solution:** One precedence ladder in AGENTS (owner decision > SSOT > AGENTS risk rules > topic rules > skills), per-task reading budgets with section anchors, dated expiry for CF-specific rules, parity check across adapters. **Alternative:** accept pointer rules and invest in validator checks (INDEX lists governance validator — content not sampled, verification gap).
- **Acceptance:** A new agent can determine, from AGENTS+rules alone, precedence, reading set, and escalation format for a feature change. **Verification:** dry-run task with fresh agent; adapter diff. **Priority:** P1.

### RG-14 — INDEX/SSOT/AGENTS disagree on who owns reading order and status; stale-entry risk
- **Severity/Type:** Medium / Documentation defect.
- **Evidence:** INDEX head: "The entry point… is SSOT.md… This page exists because agent instructions and checks read this path." AGENTS: "docs/INDEX.md owns document reading order and status." SSOT contains its own "How to read it" table and ownership tables duplicated in INDEX blueprint/agent tables. INDEX links paths outside sampled set (apps/*/AGENTS.md, workflows, scripts, settings) whose existence/status cannot be verified documentation-only — verification gap, and INDEX is thus partly a code/config index inside a documentation index. GOVERNANCE §7: pre-blueprint docs removed 2026-12-25, commit `4ed434a` holds them; SSOT rule 2: "No archives, dated reports or superseded versions; Git holds the past" — yet registries retain dated status ("implementation status 2026-12-22," audit 2026-12-20) and RISKS retains dated conflict review.
- **Root cause:** INDEX kept for tool compatibility, then re-promoted to owner in AGENTS.
- **Consequence:** Two entry points, two reading orders; agents following AGENTS vs INDEX start differently. "No dated reports" is honoured in blueprint, violated in retained legacy files that tests enforce.
- **Preferred solution:** SSOT sole entry; INDEX generated from SSOT (RG-09) or reduced to a redirect stub; AGENTS corrected. **Alternative:** INDEX sole entry, SSOT merged into it — larger change, same benefit.
- **Acceptance:** One entry point named identically in SSOT, INDEX, AGENTS, CLAUDE. **Verification:** cross-reference check. **Priority:** P2.

### RG-15 — Age/minors scope is inconsistent across sampled documents
- **Severity/Type:** High / Requirements defect.
- **Evidence:** SSOT fixed decisions: "18 and over until R3; then 13 to 17 with verified guardian consent"; PRD §4 audience table lists "School students aged 13 to 17" with domains CAR/LRN/CAM and no release qualifier; BRD §6.2: school students "First served well R4 (guardian accounts from R3)," guardians R3; BRD §6.1 entry boundary 18+; RISKS OD-12/OD-26 guardian verification undecided, RSK-14 High impact. (Feature-level IDN-F09 not sampled.)
- **Root cause:** Audience completeness in PRD vs release gating in BRD/SSOT.
- **Consequence:** A reader of PRD alone designs for minors in R1; safeguarding scope creep is the highest-harm ambiguity in the corpus.
- **Preferred solution:** PRD audience table gains "first release" column matching BRD; SSOT age decision repeated as link at every minors mention. **Alternative:** remove minors from PRD until R3 gate (cleaner; loses long-term design input).
- **Acceptance:** No sampled document implies under-18 access before R3. **Verification:** minors-mention audit. **Priority:** P1.

---

## What is genuinely strong (so arbitration does not destroy it)

SSOT ownership table and identifier discipline in intent; BRD assumption tests AS-B01…B21 with thresholds and stop rule; BM definitions with guardrails and anti-vanity measures; RISKS register candour (RSK-02/24/26 name the blueprint's own risks); CF conflict register existence; GOVERNANCE semantic-duplication classes; AGENTS risk classes R0–R4 and exact-head review rules; FRD behaviour tables with exceptions column. The defect is scale + unapproved status + duplication, not absence of rigour.

## Expected disagreements (for cross-agent rounds)

1. **Product Strategy (Agent 1) vs RG-02:** may argue full-scope blueprint is needed to design the evidence asset coherently / for investor or partner credibility. Counter: coherence needs the evidence model + R1 loop, not R5 freelance dispute criteria; depth-tiering preserves the asset design.
2. **Architecture (Agent 3) vs RG-07/RG-09:** may defend five-file domain split and hand-authored docs as boundary discipline. Counter: boundaries can live in one file per domain with sections; hand-sync across five files is the proven conflict generator (CF-01…25).
3. **Security (Agent 4) vs RG-03:** may resist deleting legacy registries because security tests read them. Counter: migrate fixtures first, keep tests, delete prose authority — sequencing, not loss of coverage. Security may also want CF items decided stricter than product wants (CF-01/02/05).
4. **UX (Agent 5) vs RG-11/RG-15:** may defend PRD §6 restatement as designer-readable summary and minors in audience table as inclusivity. Counter: summaries must be labelled non-normative; minors ambiguity is a safeguarding risk, not a readability trade.
5. **QA (Agent 8) vs RG-05:** may argue range traceability plus test strategy is sufficient. Counter: ranges cannot detect a missing criterion; if QA has a census tool, RG-05's preferred solution is already half-built — produce its output.
6. **Business (Agent 9) vs RG-10:** may resist numeric R1 thresholds pre-baseline. Counter: AS thresholds already accept pre-registered numbers; BM gates need the same or "success" is unfalsifiable.
7. **Master Architect vs RG-01/RG-09:** may prefer ratifying blueprint wholesale and keeping no-generator rule as anti-slop. Counter: ratification without OD-01/02/03 answers approves 214 features against RSK-26; generated indexes from human sources are not generated requirements.
