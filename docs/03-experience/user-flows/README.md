# TalentSphere User Flows — Batch 1 (PROPOSED)

> **Scope and authority warning (26 December 2026):** This directory preserves a proposed 44-screen pilot/wedge flow set. It is not the canonical full-product user-flow architecture. The formal Decision Register records OD-A01 approving the complete multi-release R1–R5 scope and OD-A02 approving a broad final-year-student + startup entry wedge. The canonical PRD and Feature Catalogue define 22 domains and 214 features. Accordingly, statements in this proposed set that exclude student, instructor, learning, or social capabilities are not approved scope exclusions. Use the [full-product flow index](../flows/README.md), [programme plan](../FLOW_PROGRAM_PLAN.md), [screen inventory](../SCREEN_INVENTORY.md), and [role inventory](../ROLE_INVENTORY.md) for the controlling documentation programme. No proposal in this directory approves business/legal decisions or authorises implementation.


**Status:** PROPOSED, 2026-12-26. Documentation only. Nothing here approves a
product, business, or legal decision, and a specification is not permission
to build. Prepared against `main` at `f83b4a6` (PR #522, Spec Kit, merged).

## Scope decision (read first)

The originating request asked for exhaustive screen-by-screen flows for every
role and module, with student/instructor/course-discovery screens as examples.
That scope is **not** executed here, deliberately:

- The reconciled blueprint direction (PRs #517, #520, both merged) defines
  TalentSphere as a **verified-evidence career platform** — candidates 18+ and
  employers in one micro-cluster — explicitly not a course marketplace, LMS,
  or social network.
- The charter rule is: *no deferred domain gets a schema, API, event
  consumer, or screen.* Depth follows evidence: full specification for the
  active wedge, outline for the next release, intent only for options.
- Specifying student/instructor/ecosystem screens now would silently reopen
  the marketplace pivot. That requires an explicit owner decision naming
  which SSOT fixed decisions it revokes. Until then, those roles are recorded
  as excluded/deferred in `01-roles-and-screen-inventory.md`, with no screens.

What Batch 1 does instead: the genuine improvement in the request — reference-
image-level flow detail, decision diamonds with labelled branches, exception
and recovery paths, state architecture, cross-role handoffs, interaction
contracts, traceability, and an honest coverage register — applied to the
wedge only, in manageable batches.

## Contents

| File | Contents |
|---|---|
| `01-roles-and-screen-inventory.md` | Role inventory, excluded/deferred roles, 44-screen wedge inventory with IDs and tiers, platform overview diagram |
| `02-authentication-flow.md` | Auth/account-lifecycle flow at reference-image detail, exception/recovery table, auth open decisions |
| `03-cross-role-flows-and-states.md` | Evidence verification, consent share/apply → employer decision, employer onboarding; state-transition tables; business rules; critical review |
| `04-screen-specs-traceability-coverage.md` | Screen-specification template, two exemplar specs, traceability matrix, coverage register, consolidated open decisions, Batch 2 plan |

## ID reconciliation

Specialist drafts used overlapping ID schemes; the canonical scheme is:

- **Screens:** `AUTH-001…008`, `CAN-001…013`, `EMP-001…010`, `VER-001…004`,
  `ADM-001…005`, `SYS-001…004` (44 total, file 01).
- **Auth interfaces/states** (popups, link states, lockout) are sub-interfaces
  of those screens and keep their detailed IDs in file 02 as `AUTH-S01…S23`
  cross-referenced to the parent screen. (Drafts labelled them `AUTH-001…023`;
  renumbered here to avoid collision.)
- Cross-role draft IDs (`CAND-EV-01`, `EMP-REV-01`, `VER-Q-01`, …) map to
  canonical screens: `CAN-004`, `EMP-005/006`, `VER-001` respectively; the
  mapping is stated in file 03.

## Invariants every flow must preserve

1. Verification is never sold, expedited for payment, or bundled with fees.
2. No person score, evidence score, ranking, or percentile — including
   "just for sorting" an employer queue.
3. Evidence levels are honest and never conflated: self-reported is labelled
   as such at all times and is not a failure state.
4. Candidate-owned, portable evidence; per-section consent, unticked by
   default, before any share; people-search opt-in only (excluded in wedge).
5. Every applicant receives a named human decision with a specific reason.
   Silence is a policy breach state (`EMPLOYER_OVERDUE`), never an expiry.
6. AI is candidate-side drafting only; no AI screening, ranking, or deciding.
7. Adults only (18+) at launch; no account is created for under-18 users.

## How to review this PR

Merging records this proposal; it approves none of the open decisions in
file 04 and authorises no implementation. The decisions that block Batch 2
are OD-UF-01 (auth methods/social login), OD-UF-07 (answer deadline and
reason taxonomy), OD-UF-14 (which spec template governs: Spec Kit vs the
23-point template), and OD-UF-15 (micro-cluster definition).
