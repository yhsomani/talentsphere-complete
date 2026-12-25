# TalentSphere Blueprint Rebuild — Reconciliation Brief

**Date:** 2026-12-25 · **Status:** PROPOSED — awaiting Aarya's decision · **Scope:** documentation only; no code inspected, nothing pushed, no PR created.

## Verdict

Do not execute the 12-document rebuild exactly as written. Adopt its governance skeleton; reject its scope and its implied product identity. Executed literally, it recreates the audit's central finding — maximal specification before the core assumption is tested — inside 12 larger files instead of 110 smaller ones, and it redefines TalentSphere as a course marketplace without that pivot ever being decided.

## Evidence this rests on

- Documentation-only audit completed 2026-12-25 at main `5ac7eab`: 110 Markdown files, ~747k words, 38 consolidated findings (8 Critical, 20 High, 10 Medium). Verdict: over-complete, authoritative yet unapproved — 214 features / 22 domains specified before AS-B01 is tested, 43 open decisions, two requirement universes, 25 conflicts (CF-01–CF-25).
- Merged blueprint (PR #510/#511, then #514): `SSOT.md` lists fixed decisions — entry market, 18+ until R3, licensed partners holding funds, verification never sold — and #511's rule that a specification is not permission to build, and where documents disagree, check the conflicts register and ask rather than choose.
- Audit pack (local, `~/workspace/talentsphere-doc-audit-2026-12-25/pack/`): delta transformation, not a rewrite; top owner decisions OD-A01–OD-A05 (scope demotion, micro-cluster + evidence bundle, in-pilot payment test, adults-only launch slice + staffing, SSOT acceptance record).

## What the proposal gets right — adopt

1. Product identity before features; competitors as references, not a feature checklist.
2. One authoritative owner per subject; no duplicate PRDs/roadmaps.
3. Unique requirement IDs with justification, priority, preconditions, acceptance criteria, dependencies.
4. Traceability: business goal → requirement → feature → journey → data/architecture → acceptance test.
5. Explicit business rules decided before implementation, not improvised during it.
6. Role-based journeys with states (empty/loading/success/error), permissions, accessibility — behaviour, not screen pictures.
7. Architecture from requirements and trade-offs, not inferred from existing code.
8. Measurable NFRs and release gates; roadmap by outcomes, no invented dates.
9. Governance: unresolved decisions marked unresolved; no fake metrics or invented research; master architect approves, independent critic attacks.

## Where it collides — do not adopt as written

1. **It presupposes the answer to its own first question.** Section 1 asks whether TalentSphere is a marketplace, LMS, or career platform; Section 3 then specifies course marketplace, instructor studio, commissions, and instructor payouts. That is a Udemy-shaped product. It conflicts with the SSOT fixed decisions (verification never sold, licensed partners hold funds) and with the audit finding that a course marketplace runs against TalentSphere's own market finding. A pivot to a course marketplace is a legitimate owner decision — but it must be made explicitly as a pivot superseding SSOT, not smuggled in as documentation cleanup.
2. **Completeness is the disease, not the cure.** Fully specifying 14 domains × 12 sections each, before any employer has changed a decision, paid, or returned, is the 214-feature problem again. Fewer files does not mean less scope; one `FEATURE_SPECIFICATIONS.md` for 14 domains becomes an unreadable god-file that no new PM, designer, or engineer can hold in context — the opposite of the stated objective.
3. **The business-rule list misses TalentSphere's actual hard rules.** Refunds and commissions are generic. The rules that decide whether this product is trustworthy are absent: evidence levels and what each may claim, verification never sold, no person score, candidate consent and employer data access, certificate/evidence revocation, 18+ boundary, what an organization admin may never see.
4. **Architecture "from zero" discards decided ground without evidence.** Modular monolith, PostgreSQL-first, and the evidence model were kept by the audit on reasoning, not because code exists. Re-deciding them from a blank page spends effort to arrive back at the same place. Challenge decisions with evidence; do not reset them by default.
5. **Deleting history would delete governance.** Obsolete changelogs should go. But the conflicts register (CF-01–CF-25), open-decision register (OD-01–43, OD-A01–A15), assumption register with stop rules, and risk register are not history — they are the mechanism that keeps unresolved things visibly unresolved, which the proposal itself demands.
6. **Generic roadmap phases lose the evidence gates.** Foundation → Core → Expansion → Optimization has no falsification point. The audit roadmap (decide/discover → wedge with payment cohort → options one at a time, each with abandonment criteria) is stricter and should govern.

## Reconciled blueprint — recommended

Keep the proposal's 12-document reader-facing hierarchy as the **consolidation target**, with depth tiered by evidence, not uniform:

- **Full normative depth:** product charter, business/product requirements, and feature/UX/domain specs for the R0/R1 wedge only (the smallest loop that can falsify AS-B01/AS-B05/AS-B06), including an in-pilot real payment test.
- **Outline depth:** R2 capabilities — purpose, actors, key rules, entry evidence required.
- **Intent pages only:** R3–R5 / expansion domains (organization learning, communities, advanced marketplace) — problem, gate evidence, open decisions. Full 12-section specification is earned at the gate, not written in advance.
- **Feature specs split by domain** under one index and one owner per domain, not one mega-file; each active feature uses the proposal's 12-section template.
- **Governance retained:** SSOT acceptance record, values register, conflicts/open-decision/assumption/risk registers, generated index and traceability.
- **Identity stated once in the charter:** verified-evidence career platform (per current SSOT), explicitly not a course marketplace, unless Aarya decides the pivot in Option B below. All product/business/legal decisions remain PROPOSED until approved.

## Execution order (revised)

1. **Decide first (one session):** OD-A01–OD-A05. No document rebuild before scope and identity are decided; otherwise the rebuild encodes unapproved answers.
2. Charter + BRD/PRD consolidation into the 12-document hierarchy (docs-only bridge brief 1).
3. Wedge feature/UX/domain specs at full depth; R2 outline; R3–R5 intent pages (brief 2).
4. Architecture/NFR/security deltas from the audit pack; values register closing R0/R1 conflicts (brief 3).
5. Generated index/traceability, terminology and link checks, fresh-agent dry run: can a new PM/engineer answer "what is this, who is it for, what do I build first, what must I never do" from the charter + index alone?
6. Independent critic pass against the reconciled corpus; contradictions resolved or registered, never averaged.

Each step: one brief, one branch, one PR, Aarya merges, HEAD re-verified immediately before each brief. Nothing touches the repo until Aarya approves.

## Decision required from Aarya

- **Option A (recommended):** Adopt the reconciled blueprint above. Muse prepares the 12-document consolidation map (existing file → new home → keep/merge/retire) and a PROPOSED charter draft locally for review.
- **Option B:** Explicit pivot — TalentSphere becomes a course-marketplace-first product as the proposal specifies, superseding the SSOT fixed decisions. Requires confirming which fixed decisions are revoked (verification never sold, licensed partners hold funds, 18+ until R3, entry market) before any rebuild starts.
- **Option C:** Keep the audit pack path as-is (delta transformation, OD-A01–A05 first) and set this proposal aside.
