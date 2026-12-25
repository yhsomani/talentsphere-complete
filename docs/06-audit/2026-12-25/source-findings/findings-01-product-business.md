# TalentSphere — Agents 1 + 9: Product Strategy and Business / Monetisation / Growth Criticism

**Scope obeyed:** documentation only. Evidence below is from Markdown sampled under `repo-docs/`: `SSOT.md`, `README.md`, `docs/INDEX.md`, `docs/01-product/PRD.md`, `docs/01-product/BUSINESS_MODEL.md`, `docs/PRICING.md`, `docs/01-product/BUSINESS_RULES.md`, and the headings/first and later sections of `BRD.md`, `FEATURE_CATALOG.md`, and `COMPETITIVE_STRATEGY.md`. No application code or configuration was inspected; nothing was pushed and no pull request was created. Statements in `docs/PRICING.md` about implementation are treated only as documentation claims in a file that itself declares it has no authority, not as verified implementation evidence.

**Owner-history context (not documentation evidence):** prior owner-side analysis recommended a narrow verified-evidence wedge over a full Career OS, with no receipts yet for users, demand, or willingness to pay. That context is consistent with the documents' own admissions — "no users, revenue or partners" (`BRD.md`, introduction; `COMPETITIVE_STRATEGY.md`, introduction) and "Nothing has been sold" (`BUSINESS_MODEL.md` §1) — but the findings below stand on the documents.

**Decision status:** every product/business recommendation in this file is **PROPOSED** and requires owner approval. No market data or financial projection is invented; competitor figures are cited only as the documents report them, with their stated limits.

## Executive verdict

The blueprint is unusually honest about being unproven: it names the central assumption (AS-B01, employers change decisions because of checked evidence), sets a stop rule if it fails (`BRD.md` §17), refuses to forecast (`BUSINESS_MODEL.md` §1), and refuses to sell credibility (`SSOT.md`, Fixed decisions; `BUSINESS_RULES.md` GEN-B14). Those are strengths and should be kept.

The residual problem is that honesty at the assumption level coexists with maximalism at the scope level. The documented product is still a Career OS: 22 domains, 214 features, nine domain groups, six releases (R0–R5), 16 audiences, 14 revenue streams. The wedge is described, but the blueprint's centre of gravity — catalogue, personas, revenue streams, operating model, roadmap promises — is the full platform. A team executing this blueprint will feel pulled to build the platform and treat the wedge as merely its first instalment, before any employer has changed a decision, paid, or returned. The single most valuable transformation is to demote R2–R5 from "planned releases" to "options that must re-earn their place," shrink R1 to the smallest loop that can falsify AS-B01/AS-B05/AS-B06, and move a real payment test into R1 instead of R2.

## Severity summary

| ID | Finding | Severity | Type |
|---|---|---|---|
| PB-01 | Full Career OS scope survives inside a "start narrow" blueprint | Critical | Product defect |
| PB-02 | R1 promises a "verified career loop" before the strong-evidence machinery exists (R2) | Critical | Product / requirements defect |
| PB-03 | "Cluster" is too broad to solve cold start; acquisition channel is founder effort, not a repeatable motion | Critical | Business defect |
| PB-04 | Free completeness plus five simultaneous R2 revenue streams: willingness to pay is deferred and then fragmented | High | Business defect |
| PB-05 | Two incompatible price universes in the corpus; test prices anchored on non-comparable references | High | Business / documentation defect |
| PB-06 | Differentiation is conduct and portability; no moat, and evidence validity is asserted, not demonstrated | High | Product defect |
| PB-07 | Audience and persona sprawl dilutes the entry segment the documents themselves choose | High | Product defect |
| PB-08 | The payer (small employer) carries most of the compliance burden; employer ROI is not measured against their current alternative | High | Business defect |
| PB-09 | Candidate proof burden and privacy friction create adverse-selection risk | High | Product defect |
| PB-10 | Human-operations cost structure is an org chart without a budget; unit economics have formulas but no inputs | High | Business defect |
| PB-11 | Episodic use on both sides fights monthly subscription retention | Medium | Business defect |
| PB-12 | Assumption tests are directionally right but small, founder-sourced, and weakly powered; success measures lack targets and counterfactuals | Medium | Requirements defect |
| PB-13 | R2 builds a full course marketplace against the documents' own finding that content is losing pricing power | Medium | Product defect |
| PB-14 | Plus, promotion, and sponsorship sit uneasily with "earn from value / never sell trust" | Medium | Business defect |
| PB-15 | Competitive evidence is search-summary grade; strategy detail exceeds evidence quality | Medium | Documentation defect |
| PB-16 | "Fixed decisions" that are not yet in effect: decision authority is ambiguous | Medium | Documentation / governance defect |
| PB-17 | Each later release is a new regulated business (minors, enterprise, held funds, new countries) with no abandonment criteria | Medium | Business defect |

---

## Findings

### PB-01 — Full Career OS scope survives inside a "start narrow" blueprint

- **Severity:** Critical. **Type:** Product defect. **Priority:** P0, before any build commitment.
- **Evidence:** `PRD.md` §5: "The product has 22 domains and 214 features" across nine groups; §4 lists 16 audiences from school students aged 13–17 to recruitment agencies and corporate learning departments; §8 promises R0–R5 ending in an "open marketplace." `FEATURE_CATALOG.md` catalogues all 22 domains (IDN…PLT) with releases and priorities, and notes "Eight domains go beyond the original brief." `BUSINESS_MODEL.md` §4 defines 14 revenue streams (RVS-01…RVS-14). Against this, `PRD.md` §3 principle 10 says "Start narrow, connect fully," and `COMPETITIVE_STRATEGY.md` §11.4 chooses a narrow entry wedge. Even R0+R1 alone span identity, profile, skills/evidence, credentials wallet and verification requests, messaging, jobs, recruitment pipeline, projects, career goals, organizations, trust operations, search, notifications, files, calendar/live rooms, localization, analytics, and help (catalogue rows marked R0/R1) — that is already several products.
- **Root cause:** The blueprint was written as a complete target architecture for a lifetime platform ("from their first course through a whole working life," `PRD.md` §1), and sequencing (R0–R5) was used as the answer to scope instead of exclusion. Nothing in the sampled documents states a team size, budget, or calendar against which 214 features could be judged feasible; funding amounts "depend on OD-02" (`BUSINESS_MODEL.md` §10).
- **Consequence:** Sunk-cost gravity. Detailed specifications for R3–R5 (communities, ventures, freelance held funds, enterprise) will be defended because they exist; engineering and design attention spreads across domains that cannot matter until AS-B01 passes; the R1 loop ships late or thin. This is exactly the failure mode the owner-history context warned against, and `BRD.md` §19 itself lists RSK-26, "The scope is too wide for the money and people available," without a documented mitigation stronger than release gates.
- **Preferred solution (PROPOSED):** Reclassify the catalogue: R1-minimum features are *committed candidates*; everything R2+ becomes *options* with explicit re-entry conditions (evidence threshold, named owner, budget) and a default of "not built." Publish a "not now" list naming whole domains (SOC, COM, EVT, VEN, FRL, enterprise ORG) as excluded until their gate evidence exists. Cap R1 by a feature budget derived from actual team/budget once OD-02 is answered, and force trade-offs inside R1 (e.g., messaging depth vs. verification operations).
- **Alternatives / trade-offs:** (a) Keep the full blueprint as a north star but add capacity-based release sizing — preserves coherence, but leaves the gravity problem. (b) Split the blueprint into a wedge document (authoritative) and a horizon document (explicitly non-authoritative) — clearer, but risks the horizon document rotting; acceptable, since rot is cheaper than building the wrong thing. (c) Narrow further to a B2B verification/assessment service sold into existing hiring flows (cf. `BUSINESS_MODEL.md` §11 scenario "Employers pay for tests and not for the pipeline") — fastest revenue test, but abandons candidate ownership of the record, which is the stated mission; only as a pivot if AS-B01 passes and AS-B06 fails.
- **Acceptance criteria:** Catalogue shows a status per feature (committed / option / excluded) distinct from release; R2+ options each name re-entry evidence; R1 feature count fits a stated team-and-time budget; SSOT "fixed decisions" no longer imply the full platform is decided.
- **Verification:** Document review against the catalogue; a reader can list what will *not* be built in the first year without inference.

### PB-02 — R1 promises a "verified career loop" before the strong-evidence machinery exists

- **Severity:** Critical. **Type:** Product / requirements defect. **Priority:** P0.
- **Evidence:** `PRD.md` §8: R1 acceptance is "A graduate shows checked evidence, applies and is hired by a verified small employer." But assessment (ASM-F01…F09), skill validation exams (ASM-F08), credential issuing (CRD-F02), public verification page (CRD-F03), and identity verification (CRD-F05) are all R2 in `FEATURE_CATALOG.md`. R1 evidence therefore rests on CRD-F04 (employment/education verification by the named organization answering a request), PRJ-F04 (collaborator contribution confirmation), and self-claims graded E0–E2. `BRD.md` §19 acknowledges RSK-02: "R1 has too little strong evidence, since tests come in R2." AS-B03 assumes at least half of 60 verification requests are answered within 10 working days (`BRD.md` §17) — untested.
- **Root cause:** Release slicing by domain completeness (learning+assessment together in R2) rather than by what the wedge hypothesis needs. AS-B01's manual trial (`BRD.md` §17) tests employers with *some* evidence pack, but the documents do not define the minimum evidence bundle that R1 can actually supply at scale, so a passed manual trial may not transfer to the shipped R1.
- **Consequence:** R1 can fail for supply-of-proof reasons even if the idea is right, or "succeed" on weak evidence (confirmed attendance, friendly collaborator confirmations — GEN-B12 caps participation at E1) that employers learn to ignore, poisoning the evidence brand at birth.
- **Preferred solution (PROPOSED):** Define the minimum viable evidence bundle for one role family (e.g., one inspected work sample + one structured reference/verification + identity/org checks that exist in R1) and run it concierge-style in the pilot before building ASM. If a work-sample assessment is the bundle's core, pull a thin, human-graded version of it into the pilot (not the full ASM domain). State plainly in PRD §8 what "checked" means in R1, level by level.
- **Alternatives / trade-offs:** (a) Move all of ASM into R1 — delays the loop by the hardest domain (item banks, integrity, code execution). (b) Reframe R1 as "verified employers + true status + structured projects" and drop "checked evidence" from the promise — honest, but then AS-B01 is not tested by R1 and differentiation thins to conduct. (c) Partner for assessment in the pilot — speed, but result ownership/portability must be contracted, and quality control is external.
- **Acceptance criteria:** R1 promise names the exact evidence types and levels available; pilot protocol uses only evidence R1 can produce repeatedly; AS-B01 threshold is evaluated on that bundle.
- **Verification:** Trace each R1 evidence claim in PRD/BRD to a catalogue feature with release ≤ R1; pilot records show bundle production time and cost per candidate.

### PB-03 — "Cluster" is too broad to solve cold start; acquisition is founder effort, not a motion

- **Severity:** Critical. **Type:** Business defect. **Priority:** P0.
- **Evidence:** `BRD.md` §6.1 entry segment: final-year students/graduates/up to three years' experience across India, English or Hindi, "first in software, data and digital roles"; employers 5–200 staff hiring at least two early-career people a year. §18 defines a cluster as "one role family, one region or remote, and one language pair," then sets pilot success at 20 real openings each with 5+ suitable applicants within 10 days (AS-B05). Phase 0 sourcing is "50 to 100 people found through student groups and training providers" and "10 to 20 firms known to the founder or introduced." No paid advertising to people before phase 2 (§18 spending rule). `BUSINESS_MODEL.md` defines acquisition cost (§8.1) but no channel, conversion, or sales-capacity assumption exists to estimate it.
- **Root cause:** Segment definition by demographics rather than by a dense, reachable micro-market (one role, one city or remote niche, one employer type, one supply source). "Software, data and digital" is at least three labour markets with different evidence forms; "India, remote" is not a place.
- **Consequence:** Thin liquidity everywhere: employers see few suitable candidates per role, candidates see few relevant openings, both churn, and the pilot "passes" AS-B05 numerically while proving nothing about repeatability. Founder-known employers also bias AS-B01/AS-B04/AS-B06 upward (relationship, not product, drives behaviour).
- **Preferred solution (PROPOSED):** Pick one micro-cluster for the pilot (single role family, single geography or tightly defined remote niche, single employer profile) and require demand commitments — real posts with pay bands and a named hiring contact — before inviting candidates, consistent with §18's employers-first rule and its 10-opening minimum, but at role-level density. Recruit supply through two or three anchor sources (specific institutions/training providers/communities) without building campus product. Record sourcing effort per employer and per candidate so CAC is measured from day one, including founder time at a stated rate.
- **Alternatives / trade-offs:** (a) Institution-first entry (`COMPETITIVE_STRATEGY.md` §11.4 option B, currently second step) — supply density and a payer, but slow yearly buying and the record risks belonging to the college; viable if employer-side cold start fails. (b) Assessment-led entry (option D) — clear buyer, crowded, result-ownership conflict. (c) Paid acquisition earlier — buys registrations the documents rightly distrust; only defensible per-cluster with employer demand already present.
- **Acceptance criteria:** Pilot cluster definition fits in one sentence with role, place, employer type, and supply source; density thresholds are per role, not aggregate; every pilot participant's source and acquisition effort are logged; at least some employers are not founder-known.
- **Verification:** Pilot report shows openings/applicants/interviews per role family, source mix, and hours spent per activated employer and per candidate with proof.

### PB-04 — Free completeness plus five simultaneous R2 revenue streams

- **Severity:** High. **Type:** Business defect. **Priority:** P0/P1.
- **Evidence:** `BUSINESS_MODEL.md` §3.1: employers get verification, pipeline, scorecards, and 3 open posts free; §5.1 paid tiers add posts (10/30), people search, talent pools, analytics. Entry employers hire "at least two early-career people a year" (`BRD.md` §6.1) — for them, 3 concurrent free posts with full pipeline may never bind. AS-M01 admits this is a guess. R1 earns nothing by design (`BRD.md` §16); then R2 launches five streams at once: employer plan, job promotion, assessment credits, individual Plus, course commission (§4, RVS-01…RVS-05), each with a different buyer and sales motion. Willingness to pay in R1 is tested only by signed agreements for later use (AS-B06: at least 5 pilot employers sign).
- **Root cause:** Principles 1–2 ("the side that saves money pays"; "free means complete enough to reach an outcome") are sound ethics but, combined with a low-frequency entry segment, they remove the upgrade trigger for exactly the customers the wedge targets. The paid differentiator with real pull — people search (AS-M02) — depends on candidates opting to be found, which privacy-by-default (PRD §6.7) limits.
- **Consequence:** A successful R1 pilot can still produce near-zero revenue in R2, discovered a year late; meanwhile five monetisation surfaces must be built, priced, supported, and reconciled (PAY domain, finance staffing in `BRD.md` §15.2) before any one is proven.
- **Preferred solution (PROPOSED):** Move one real payment into the R1 pilot: a paid pilot fee, prepaid assessment/work-sample pack, or success fee on confirmed start (the documents' own alternative, `BUSINESS_MODEL.md` §11), charged to a subset of pilot employers with the free path still available to others. Choose *one* primary R2 stream (employer plan or assessment credits) based on which behaviour the pilot actually monetises; defer Plus, promotion, and course commission until that stream shows contribution. Re-examine the free-post limit against observed posting frequency rather than judgement.
- **Alternatives / trade-offs:** (a) Success fee as primary model — aligns price with outcome and episodic hiring; risks off-platform hire concealment and a perceived interest in who is hired (documents note both; mitigation: same fee per post regardless of candidate). (b) Lower free limit for new organizations (documents' scenario response) — simple, but punishes the small firms the mission serves and may shrink job supply. (c) Institution contracts earlier — larger cheques, slow cycle, different product.
- **Acceptance criteria:** At least one cohort of employers has paid real money (not only signed) before R2 build commitment; one primary stream is named with the others explicitly deferred; free-tier limits are justified by pilot usage distributions.
- **Verification:** Payment records and signed terms in pilot report; BM-30 (paid share of active employers) reported from first charge.

### PB-05 — Two incompatible price universes; anchors are non-comparable

- **Severity:** High. **Type:** Business / documentation defect. **Priority:** P1.
- **Evidence:** `BUSINESS_MODEL.md` §7 test prices are INR, judgement-set "(config)," owner approval pending (OD-15): Small team ₹1,499/month, Growing team ₹4,999/month, assessment credit ₹99, promotion ₹499/7 days, Plus ₹199/month. References mix units and markets: a per-post price (Internshala premium post, as reported) against a monthly subscription; USD enterprise figures (Ashby, HackerRank, CodeSignal, Handshake, as reported) against Indian small-business prices. §6 commissions cite reported rates with the caveat "not like-for-like." Separately, `docs/PRICING.md` — declared non-authoritative in its own header and in `docs/INDEX.md` ("Files that tests read") — describes USD plans (Candidate Pro $19.99, Recruiter Starter $99, Recruiter Enterprise $299), AI-quota-based tiers, and unlimited free recruiter posting, contradicting the business model's payer philosophy ("A person looking for work does not [pay]," §2), its 3-post free limit, and its INR test prices.
- **Root cause:** A legacy pricing document retained for test-path reasons (per `INDEX.md`) alongside a new blueprint, plus price-setting by analogy to reported competitor numbers rather than by cost or customer research — which §1 and §7 honestly admit.
- **Consequence:** Anyone (founder, future hire, partner, agent) reading the corpus can extract two different answers to "what do we charge whom," in two currencies, with opposite treatment of candidates. Anchoring ₹1,499 against a ₹2,999 single post or USD 400/month enterprise tools gives false comfort in both directions.
- **Preferred solution (PROPOSED):** Quarantine `PRICING.md` visibly as legacy/test input wherever it is indexed, with a dated removal condition, and forbid its numbers in any pricing discussion. Maintain one price-test register: each test price with its hypothesis, the comparable unit (per post vs. per month vs. per hire), primary source and date for any reference, and the decision it informs. Derive floor prices from measured pilot costs (verification, moderation, support minutes) before testing ceiling prices with customers.
- **Alternatives / trade-offs:** (a) Delete the legacy file now — cleanest, but `INDEX.md` says tests read it by path; deletion is an engineering change outside this audit's scope, so schedule it. (b) Keep both and rely on authority labels — already the status quo; labels have not prevented the contradiction from existing.
- **Acceptance criteria:** One document answers pricing; every reference price is unit-matched and primary-sourced or removed; legacy numbers appear nowhere in product/business documents.
- **Verification:** Corpus search for price figures returns one consistent set; price-test register exists with owner approval status per price (OD-15).

### PB-06 — Differentiation is conduct and portability; no moat, validity unproven

- **Severity:** High. **Type:** Product defect. **Priority:** P1.
- **Evidence:** `COMPETITIVE_STRATEGY.md` §11.1: "No single capability in the last row is new." §11.6: "at launch TalentSphere has no moat. Portability is a promise to the person and it lowers switching cost on purpose." §11.7 rates incumbent responses (upGrad group joining its assets, Naukri checked shortlists, LinkedIn skill checks) as high/medium likelihood. Evidence levels E0–E4 (`SSOT.md`; GEN-B10) are a taxonomy; the sampled documents define no validity standard for what an E3/E4 result predicts, no inter-rater or item-quality thresholds, and BM-05 (interview rate by evidence level, `BRD.md` §14.3) measures employer behaviour, not job performance. AS-B08/AS-B09 (evidence → more interviews; reuse across employers) are R2 tests.
- **Root cause:** Differentiation defined by values (ownership, consent, no score, never sell trust) rather than by an accumulating asset. Values are copyable by incumbents at low cost and, per §11.6, the conduct moat is "available at once, but unproven."
- **Consequence:** If the wedge works, it educates the market for larger platforms with distribution; if evidence levels do not predict performance, employers revert to college/employer proxies and the core claim collapses.
- **Preferred solution (PROPOSED):** Name the intended accumulating assets and instrument them from the pilot: (1) verified outcome data by role and evidence type (with the ≥10 privacy floor, GEN-B63), (2) issuer/verifier network that answers inside the product each season, (3) assessment item bank with documented validity and leak/replacement process, (4) employer response-behaviour reputation that candidates can see. Add a validity workstream: define what each level claims, sample-check graded work, track 90-day retention/quality signals where employers agree to share them, and publish correction rates (BM-04) as a trust asset.
- **Alternatives / trade-offs:** (a) Compete on neutrality/portability as infrastructure (credential issuing for others, `BUSINESS_MODEL.md` §15) — smaller, defensible niche; lower ceiling. (b) Exclusive-ish distribution partnerships with institutions/communities — density without data lock-in; partner dependence. (c) Speed: win one cluster deeply before incumbents react — requires the focus of PB-01/PB-03.
- **Acceptance criteria:** Each claimed moat has a measurable accumulation metric reported quarterly; evidence-level definitions include validity evidence and known error rates, or are labelled unvalidated.
- **Verification:** BM-02/BM-03/BM-04 plus validity sampling records; competitor-response review at each release gate.

### PB-07 — Audience and persona sprawl

- **Severity:** High. **Type:** Product defect. **Priority:** P1.
- **Evidence:** `PRD.md` §4: 16 audiences. `BRD.md` §6.2–6.3: 16 individual segments and 14 organization segments; §9: 25 personas, admittedly "design tools built from reasoning. They are not interview results." §6.1 entry boundary is clear, but adds: "People outside this group may register. Product decisions, launch effort and support favour the entry segment until the R1 exit conditions are met." Non-technical professionals are "R1 basic" (§6.2) while the wedge is software/data/digital (`COMPETITIVE_STRATEGY.md` §11.4) and evidence forms for sales/operations/finance work are not defined in the sampled documents.
- **Root cause:** Lifetime-platform vision ("whole working life") translated into simultaneous audience commitments; personas generated for completeness of the blueprint rather than from research.
- **Consequence:** Support, moderation, localization, and metrics absorb non-entry users; product debates get settled by appealing to a persona who is not the customer; non-technical candidates get a code-shaped evidence model and churn, confirming a false negative about demand.
- **Preferred solution (PROPOSED):** Publish an ICP and anti-personas for R1 (who is actively turned away or waitlisted), gate registration or at least onboarding/support promises by cluster, and retire personas not tied to R1 journeys until their release is re-approved (PB-01). Define evidence templates per role family before admitting that family.
- **Alternatives / trade-offs:** (a) Open registration with entry-segment prioritisation (status quo) — growth optics, diluted learning. (b) Hard closed pilot — cleanest signal, slower supply; consistent with `BRD.md` §18 phase 1.
- **Acceptance criteria:** R1 documents name served and unserved segments; pilot metrics are reported only for the entry segment, with others counted separately.
- **Verification:** Persona list maps each persona to a release gate decision; registration flow copy matches the ICP.

### PB-08 — The payer carries the compliance burden; employer ROI unmeasured

- **Severity:** High. **Type:** Business defect. **Priority:** P1.
- **Evidence:** Employers must verify the organization before publishing or contacting candidates (GEN-B30), show pay or a stated reason, answer every applicant (BP-02 step 8: post cannot close with unanswered applicants), record named rejection reasons (GEN-B20/GEN-B23), and complete independent scorecards (`BRD.md` §13 BP-02). The entry employer is time-poor: persona PS-14 hires twice a year with "a few hours a week." AS-B04 tests only whether 12 of 20 publish under these rules — not whether they answer, hire, return, or pay. Employer measures BM-07/BM-08/BM-09 (time to first meeting, fill rate, return) have no baseline against the employer's current channel and no time-saved measure.
- **Root cause:** Candidate-protective rules were designed as principles first; the employer's cost of compliance and the concierge/automation help that offsets it are not specified as product requirements in the sampled documents.
- **Consequence:** Adverse selection among employers: the firms that accept the burden may be those with least hiring demand; good employers quietly stay with referrals and existing boards. Rejection-reason duties may also create legal/HR anxiety that deters adoption (a counsel question, not asserted here).
- **Preferred solution (PROPOSED):** Specify employer-effort budgets as requirements (minutes to publish a compliant post, minutes per applicant decision, bulk respectful-rejection tooling, draft reasons a human confirms — consistent with GEN-B20/B21). Measure employer time per shortlist and per hire against their stated current process in the pilot; make "saved work" (the thing AS-B06 says they pay for) a measured quantity, not a slogan.
- **Alternatives / trade-offs:** (a) Concierge service for pilot employers (staff chase answers, draft posts) — learns the burden, but masks product cost unless minutes are logged. (b) Tiered duties by employer size — complexity and fairness questions. (c) Soften duties (e.g., status without reasons) — trades candidate trust, the differentiator.
- **Acceptance criteria:** Pilot report includes employer minutes per post/decision/hire, answer-rate compliance without staff chasing, and a stated comparison to their previous channel.
- **Verification:** BM-22 (applicants left without answer) reported alongside employer effort; AS-B04 extended to behaviour after publishing.

### PB-09 — Candidate proof burden and privacy friction; adverse selection

- **Severity:** High. **Type:** Product defect. **Priority:** P1.
- **Evidence:** AS-B02 assumes ~30 minutes of proof creation before a result, threshold 25 of 50 finishing (`BRD.md` §17). Profiles are private by default, sharing is per-section and per-application snapshot (`PRD.md` §6.7); evidence may be hidden without disclosure (GEN-B16); fit explanations show unknowns and no total (`PRD.md` §6.5); free skill exams arrive only in R2 (`BUSINESS_MODEL.md` §3.1). Candidates with strong options face the highest opportunity cost for this effort; candidates with few options will invest regardless of pool quality.
- **Root cause:** Ownership/consent principles implemented as up-front friction, while the candidate's payoff (relevant openings, employer attention) depends on cluster density that does not yet exist.
- **Consequence:** The visible pool skews weak, employers' first impression confirms their proxy-based scepticism, and AS-B01 fails for composition reasons rather than idea reasons.
- **Preferred solution (PROPOSED):** Invert the order: show real demand first (named openings, pay, employer response record), import existing proof before asking for new proof (résumé import PRO-F03 is R1 — make it the default path), make the first evidence item completable in minutes with immediate visible use, and defer granular audience controls until first share. Track completion funnel by candidate strength proxies the candidate consents to share, to detect adverse selection early.
- **Alternatives / trade-offs:** (a) Employer-invited assessment as entry (candidate effort only when a real job is attached) — strong motivation, but supply depends on employer flow. (b) Institution-supplied records with student consent — low candidate effort, partner dependence and data-ownership negotiation (AS-B12/AS-B13).
- **Acceptance criteria:** Median time to first usable evidence item measured and falling; completion rates reported by source; candidates see real openings before proof tasks in the pilot journey.
- **Verification:** Funnel metrics in pilot report; AS-B02 re-run with the shipped journey, not a manual offer.

### PB-10 — Human-operations cost structure without a budget

- **Severity:** High. **Type:** Business defect. **Priority:** P1.
- **Evidence:** `BRD.md` §15.2 staffing by release: verification reviewer, moderators/support with legal-time-limit cover, grievance officer, Head of Trust and Safety, Hindi content (R1); assessment lead, subject experts, content reviewers, Head of Finance plus second finance person, tax adviser (R2); child-safety lead and institution onboarding (R3); enterprise sales/security responses (R4); dispute team and country leads (R5). Duties must be separated (§15.1) even though "the founder holds every role until a person is named." `BUSINESS_MODEL.md` §8 gives contribution formulas and §10 funding by release, but amounts depend on OD-02 and no input (verification minutes, moderation minutes, support contacts per employer) exists yet; §8.4 lists earliest sources. Cash rule (§10) references BM-21 thresholds the owner has not set in the sampled documents.
- **Root cause:** Operating model designed for the full platform's obligations (daily moderation, two-person finance, safeguarding) before the revenue or team to carry it is established.
- **Consequence:** Fixed-cost step-ups at each release (trust cover, finance, child safety) can consume runway before contribution turns positive; the R2 gate "positive contribution from paying employers, before fixed cost" (§10) can pass while the business still loses money every month.
- **Preferred solution (PROPOSED):** Build a bottom-up pilot P&L: minutes and cost per verified employer, per checked post, per candidate with proof, per hire, per report; state the minimum viable trust/support rota for pilot scale and its cost; set BM-21 cut/close thresholds before R1 opens. Require each release gate to show contribution *after* its step-up fixed costs, or an explicit owner decision to fund the gap with a stated runway.
- **Alternatives / trade-offs:** (a) Outsource night cover/moderation (documents allow outside help) — cost vs. quality/policy control. (b) Narrower pilot hours/scope to keep rota small — slower response vs. BM-23 targets. (c) Delay releases whose fixed costs are step-functions (R3 minors, R5 held funds) until contribution covers them.
- **Acceptance criteria:** Pilot unit costs measured; release gates include fixed-cost coverage or funded-gap decision; BM-21 thresholds recorded.
- **Verification:** Monthly close shows BM-20/BM-21/BM-28 with pilot actuals; gate checklists reference them.

### PB-11 — Episodic use vs. monthly subscription

- **Severity:** Medium. **Type:** Business defect. **Priority:** P2.
- **Evidence:** Entry employers hire at least twice a year (`BRD.md` §6.1); job search is episodic for candidates; institutions buy per season (`BUSINESS_MODEL.md` §5.3). Yet the main employer revenue is monthly subscription (§5.1), retention is measured at 90 days (BM-09) and 12 months (BM-19), and the product deliberately avoids engagement bait: "The product never sends a message only to bring someone back" (`PRD.md` §6.6). Retention machinery (network, communities, feed) is R3.
- **Root cause:** SaaS pricing pattern applied to a transactional, seasonal market.
- **Consequence:** Predictable churn between hires; monthly price must be low to survive idle months, capping revenue per employer; or employers subscribe only in hiring months, making revenue lumpy and BM-19 hard to interpret.
- **Preferred solution (PROPOSED):** Test episodic pricing alongside subscription: per-hire success fee, per-post paid tier, assessment packs that do not expire monthly, season passes for institutions (already the design). Design retention around real deadlines (evidence freshness SKL-F05, outcome check-ins CAR-F09) rather than feed engagement.
- **Alternatives / trade-offs:** Annual plan at 10 months' price (already in §7) smooths cash but raises the commitment ask for unproven value; usage-based pricing aligns cost with value but complicates forecasting.
- **Acceptance criteria:** Pilot pricing test includes at least one episodic option; churn/pause reasons recorded by hiring cycle.
- **Verification:** BM-09/BM-30 reported by pricing model; cancellation reasons coded.

### PB-12 — Assumption tests and measures: right direction, weak power

- **Severity:** Medium. **Type:** Requirements defect. **Priority:** P2.
- **Evidence:** `BRD.md` §17 thresholds: AS-B01 6 of 10 employers invite someone previously passed over; AS-B02 25 of 50 finish; AS-B04 12 of 20 publish; AS-B06 5 pilot employers sign. Samples are founder-sourced (Phase 0, §18). §3: "No target numbers are set here… The owner sets a target for each measure after the first 90 days." BM-03 counts opening evidence, not relying on it. BM-01 (verified career outcomes) is well-defined with anti-gaming exclusions (§14.1) but lagged and attribution-limited; "supported outcomes" rely on self-report plus confirmation. No measure captures candidate time cost, employer time saved, quality/retention of hire, or pay outcomes beyond "pays as stated" (BO-2).
- **Root cause:** Tests designed as existence proofs; decision thresholds not tied to cash, sample composition, or the cost of being wrong.
- **Consequence:** Passing weak thresholds with friendly samples triggers build commitment; failing them may kill a workable idea tested on the wrong cluster. Ninety days without targets means the first quarter cannot be judged.
- **Preferred solution (PROPOSED):** Pre-register each pilot test: sample source (including non-founder-known participants), threshold, decision it triggers, and what happens on a borderline result. Add measures for employer minutes saved, candidate minutes spent per outcome, and 90-day hire retention where obtainable. Set provisional targets before the pilot, explicitly labelled provisional, instead of after 90 days.
- **Alternatives / trade-offs:** Larger samples slow learning; qualitative depth (observed decision sessions) can substitute for some statistical power at pilot scale if recorded systematically.
- **Acceptance criteria:** Written pilot protocol exists before recruitment; every AS-B test names its decision consequence; provisional targets recorded.
- **Verification:** Pilot report compares results to pre-registered thresholds without post-hoc redefinition.

### PB-13 — R2 course marketplace vs. the documents' own market finding

- **Severity:** Medium. **Type:** Product defect. **Priority:** P2.
- **Evidence:** `COMPETITIVE_STRATEGY.md` §10.1 pattern 2: "Content is losing pricing power… Do not build the business on selling content." §2.3: never compete with public platforms on content price. Yet R2 includes a 20-feature learning domain (LRN-F01…F20: catalogue, player, authoring studio, quality review, analytics) and course commission at a reported-reference-based 20% (`BUSINESS_MODEL.md` §6), with AS-B10 requiring 10 good instructors to build for a named gap before an audience exists. Course completion alone is E1 (GEN-B12), so courses do not themselves create strong evidence.
- **Root cause:** "Learn and prove" release logic bundles supply of learning with supply of proof; the marketplace is needed for the loop narrative, not yet for demand.
- **Consequence:** The most build-heavy, review-heavy domain arrives exactly when the business should be proving employer payment; instructor acquisition without learners burns the supply side's goodwill.
- **Preferred solution (PROPOSED):** In R2, import/partner for learning (accept outside certificates as E1 evidence, link to gap-closing options including free public courses) and build only assessed projects/exams that create E3/E4. Revisit a course marketplace only when learner demand from the hiring loop is measured and instructors approach unsolicited.
- **Alternatives / trade-offs:** (a) Curated cohort programmes for specific gaps with employer-committed openings (`BUSINESS_MODEL.md` §15 opportunity) — narrower, outcome-tied, operationally heavy. (b) Full marketplace as documented — control and commission, at high cost and against the market finding.
- **Acceptance criteria:** R2 scope distinguishes proof-creating features (build) from content supply (partner/import); instructor recruitment starts only against measured learner demand.
- **Verification:** Catalogue status per PB-01; AS-B10 reframed as demand-first.

### PB-14 — Plus, promotion, sponsorship vs. trust principles

- **Severity:** Medium. **Type:** Business defect. **Priority:** P2.
- **Evidence:** Individual Plus (₹199/month test price) sells practice library, résumé variants, career plans, larger AI allowance (`BUSINESS_MODEL.md` §5.2), with the documents' own warning: "If people buy it out of fear about their job search, the offer is wrong." Job promotion (RVS-02) sells labelled visibility while §4 admits promotion that outweighs relevance damages the marketplace; GEN-B46 requires labelling. Sponsorship (RVS-09) sells funded places, prizes, and "marked presence." Principle: "Verification results, credibility, fit, reviews, personal data" are never sold (`SSOT.md`).
- **Root cause:** Revenue completeness — every audience gets a paid tier — pressing against the trust positioning that is the differentiation (PB-06).
- **Consequence:** Each stream is defensible alone; together they create a gradient toward pay-to-be-seen that candidates and employers will test at the edges, and support/moderation must police. Plus revenue from anxious job seekers would also mask employer-side failure (documents' scenario table flags this).
- **Preferred solution (PROPOSED):** Defer Plus and promotion until employer revenue is proven; if promotion is kept, cap its share of visible results and report its effect on suitable applications (the §7 test question) publicly in aggregate. Keep sponsorship restricted to funded access with no influence on ranking, evidence, or outcomes, stated in seller terms.
- **Alternatives / trade-offs:** Removing promotion entirely sacrifices a simple SMB revenue line; keeping it labelled is industry-normal but spends trust capital the brand has not yet earned.
- **Acceptance criteria:** Revenue mix reported by stream with a stated cap or review trigger for candidate-paid and visibility-paid share.
- **Verification:** BM-31-style concentration reporting extended to stream mix; promotion impact measured on suitable applications, not views.

### PB-15 — Competitive evidence quality vs. strategy detail

- **Severity:** Medium. **Type:** Documentation defect. **Priority:** P2.
- **Evidence:** `COMPETITIVE_STRATEGY.md` §1: research done 2026-12-25 by web search; "every reported fact comes from a search result summary, not from a page read in full"; no product used, no interviews; contradictions shown. Apna is "Not verified" across §4 tables. Despite this, §11 derives positioning, wedge choice, moats, and rival-response plans, and `BUSINESS_MODEL.md` §§6–7 derive commissions and test prices from the same reported figures.
- **Root cause:** Blueprint completeness pressure: strategy sections must be filled before primary research exists. The documents mitigate with marks ([F], [O], [A], [R]) and a recheck rule — good practice — but downstream documents still consume the numbers.
- **Consequence:** False precision in pricing and positioning; an unverified major Indian early-career competitor (Apna) leaves a hole exactly in the entry market.
- **Preferred solution (PROPOSED):** Treat competitive strategy as hypotheses with an expiry date; before any price or positioning is used externally, complete the recheck rule on primary pages and add employer/candidate interviews (the missing evidence class). Prioritise verifying direct entry-market rivals over global platform breadth.
- **Alternatives / trade-offs:** Narrower, deeper research on 5–6 entry-market rivals vs. the current 40+ platform survey — less impressive, more decision-grade.
- **Acceptance criteria:** Every externally used competitor claim has primary source and date; interview evidence exists for AS-B01/AS-B04 before build.
- **Verification:** Source audit against §12 list; recheck dates recorded.

### PB-16 — "Fixed decisions" not yet in effect

- **Severity:** Medium. **Type:** Documentation / governance defect. **Priority:** P2.
- **Evidence:** `SSOT.md`: "This is the target blueprint… It takes effect when the owner accepts it, and it does not by itself approve any work," while its table is headed "Fixed decisions." `PRD.md` introduction: "Everything here is proposed; nothing is built." `BUSINESS_MODEL.md` §1: prices need owner approval (OD-15); tax/role questions open (OD-13, OD-14). `BRD.md` §1: owner asked to decide entry plan, discovery budget, and pre-R1 open decisions.
- **Root cause:** Blueprint authored ahead of owner acceptance; status language hedges in introductions while decision tables read as settled.
- **Consequence:** Builders and agents may treat proposed scope/prices as approved (the PB-01 gravity problem), or conversely relitigate settled principles. Commercial commitments (prices, commissions, free-forever promises in §3.1, 12-month grandfathering) could be quoted externally before approval.
- **Preferred solution (PROPOSED):** A one-page owner decision record: accepted / accepted with changes / rejected per fixed decision, entry plan, discovery budget, and price-test authority; until then, watermark commercial promises as PROPOSED in any external-facing summary.
- **Alternatives / trade-offs:** Accepting the whole blueprint at once is faster but approves 214 features by default; decision-by-decision acceptance is slower and is the point.
- **Acceptance criteria:** Signed/dated decision record exists; SSOT status line updated to match.
- **Verification:** Document check; no external material quotes unapproved prices.

### PB-17 — Later releases are new regulated businesses without abandonment criteria

- **Severity:** Medium. **Type:** Business defect. **Priority:** P2.
- **Evidence:** R3 adds minors 13–17 with guardian consent (GEN-B06/B07), institutions, mentoring, communities, events. R4 adds enterprise identity/provisioning, agencies, connectors. R5 adds freelance held funds via licensed partner (GEN-B45), ventures, further countries (`PRD.md` §8; `FEATURE_CATALOG.md` release table). Dependencies include licensed payment partner, identity-check provider, institutions answering verification, taxonomy licences, legal review (`PRD.md` §11). Release gates are outcome-based (§8) and `COMPETITIVE_STRATEGY.md` §11.5 lists move-on evidence, but no sampled document states conditions under which a release is abandoned or the company pivots/stops, beyond AS-B01's stop rule and the cash rule (`BUSINESS_MODEL.md` §10).
- **Root cause:** Roadmap written as a success path; option value and kill criteria not documented per release.
- **Consequence:** Each release's fixed costs and regulatory exposure (child safety, held money, enterprise security review, new-country law) are incurred on momentum; a failing R3 can consume the contribution of a working R2.
- **Preferred solution (PROPOSED):** For each release, document: entry evidence, maximum funded loss, abandonment trigger, and what is protected if abandoned (user records, seller balances, credential checkability — extending the §10 closing plan). Require fresh owner approval per release, not blanket blueprint acceptance (PB-16).
- **Alternatives / trade-offs:** Committing publicly to the full roadmap aids partner/institution sales; private gates preserve optionality at some credibility cost.
- **Acceptance criteria:** Roadmap shows entry/abandon criteria per release; gate reviews record go/no-go against them.
- **Verification:** Gate checklist review at each release boundary.

---

## What to keep (do not let criticism delete these)

- AS-B01 as the named central assumption with a stop rule (`BRD.md` §§1, 17).
- Never-sold list and GEN-B14 (payment never changes evidence, verification, reviews, or fit).
- No single person score; named human decisions (GEN-B20); explained fit (`PRD.md` §6.5).
- Cluster-by-cluster cold start and employers-first sequencing (`BRD.md` §18), once the cluster is narrowed (PB-03).
- BM-01 definition discipline and guardrail rule (`BRD.md` §14), once targets and counterfactuals are added (PB-12).
- No forecast until inputs exist; contribution formulas; revenue reported net (`BUSINESS_MODEL.md` §§1, 8, 13).
- Evidence-marking and recheck rule in competitive research (`COMPETITIVE_STRATEGY.md` §1).

## Proposed owner decisions (all PROPOSED, none approved by this audit)

1. **OD-PB1:** Demote R2–R5 to options with re-entry evidence; cap R1 by team/budget (PB-01).
2. **OD-PB2:** Approve the minimum viable evidence bundle and concierge pilot design (PB-02).
3. **OD-PB3:** Choose the single micro-cluster and anchor supply sources (PB-03).
4. **OD-PB4:** Authorise one real payment test inside the R1 pilot and name the single primary R2 stream (PB-04).
5. **OD-PB5:** Quarantine legacy pricing; approve price-test register process (PB-05).
6. **OD-PB6:** Set BM-21 cash thresholds and pilot P&L reporting (PB-10).
7. **OD-PB7:** Sign the decision record for SSOT fixed decisions, entry plan, and discovery budget (PB-16).

## Expected disagreements from other critics (for Round 2 cross-criticism)

- **Architecture critic** will likely resist PB-01/PB-13 narrowing where it breaks domain coherence: e.g., deferring ASM/LRN/COM may strand the evidence ledger without producers, and "options" status may complicate the nine-group specification structure (features/data/API/screens/backlog per group). They may also argue the modular-monolith blueprint already contains scope, so feature count overstates cost. Product/business reply: coherence of a blueprint is not evidence of demand; producers of evidence can be concierge or partner-supplied until AS-B01/AS-B06 pass.
- **Security/privacy critic** will likely push back on PB-09 (reduce candidate friction) and PB-03 (anchor-institution supply): import-first onboarding, institution-supplied records, and employer-invited assessment all raise consent, data-minimisation, and minor-safety questions; people search as the paid differentiator (PB-04) is exactly where they will demand stricter limits than commerce wants. They may also defend R0's heavy identity/consent/audit scope against PB-01 feature caps. Product/business reply: friction should be moved, not removed — consent at moment of use (`PRD.md` §6.7) is compatible with demand-first journeys; but safety scope in R0/R1 is not negotiable for speed.
- **UX/accessibility critic** will likely challenge PB-08's employer-effort budgets if they are met by weakening candidate-facing duties (reasons, status, scorecards), and PB-09 if "minutes to first evidence" is achieved by hiding evidence-strength distinctions (E0–E4 must stay legible). They may also argue the 16-audience IA (five destinations, context switching, `PRD.md` §6.1–6.2) is already the simplification, and narrowing audiences (PB-07) is a business decision with exclusion costs, especially Hindi/regional-language and low-end-device users. Product/business reply: agree that duties and legibility stay; the argument is about sequencing and who is served first, not about lowering the bar for those served.
- **All three** may dispute PB-04's in-pilot payment (contaminates pilot behaviour, adds commerce/compliance scope to R1) — a fair challenge; the counter is that AS-B06 signed-but-unpaid agreements are weaker evidence than a small real charge, and the charge can be invoiced manually without building PAY.
