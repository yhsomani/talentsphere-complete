# Batch 2 Coverage Update (PROPOSED)

**Status:** PROPOSED · Documentation only · Batch 2 · Base `main` `3df812f`
(after PR #523, Batch 1). Nothing here approves a decision or authorises
implementation. This file updates the Batch 1 coverage register
(file 04 §5); it does not claim 100% completion of TalentSphere
documentation.

## Coverage after Batch 2

| Measure | Count |
|---|---|
| Screens identified (wedge) | 44 |
| Full-spec tier | 35 |
| Full-spec screens with individual flow/spec | 35 / 35 |
| — of which exemplar specs in Batch 1 file 04 | 2 (CAN-007, EMP-007), summarised in Batch 2 files 05/06 |
| — of which individual specs in Batch 2 files 05–08 | 33 |
| Outline tier with purpose/entry/exit/key states | 8 (CAN-009, EMP-009, VER-004, ADM-001, ADM-005, AUTH-007, AUTH-008, SYS-002) |
| Deferred (recorded, no screen) | 1 (EMP-010 candidate search/browse) |
| Diagrams | 5 Mermaid in Batch 1 (platform, auth, evidence, consent/apply, employer onboarding); Batch 2 is per-screen decision/destination specs referencing those flows |
| State-transition tables | 2 (evidence item, application), Batch 1 file 03 §4 |
| Business rules | 19 proposed `BR-` rules, Batch 1 file 03 |

Per-file contents: file 05 candidate CAN-001…013; file 06 employer
EMP-001…010; file 07 verifier VER-001…004 and platform ADM-001…005;
file 08 auth AUTH-001…008 and shared SYS-001…004. Every full-spec screen
spec covers purpose/role, entry (incl. direct access), interactions,
decision branches with destination IDs, states, exits, governing rules, and
acceptance constraints, per the Batch 1 file 04 §1 template. Outline screens
cover purpose, entry/exit, and key states only, pending their open decisions.

## Remaining gaps (explicit, not hidden)

1. **Notifications catalogue detail** — SYS-001 defines the inbox and the
   rule that every state change has a named notification or stated reason
   for none; the full event-by-event catalogue (trigger, recipient, channel,
   copy constraints, timing/escalation) is not yet written. Blocked partly
   by OD-UF-13 (channels/languages).
2. **Consolidation with existing experience docs** — overlap with
   `docs/03-experience/INFORMATION_ARCHITECTURE.md` and
   `SCREEN_SPECIFICATIONS.md` (and DESIGN_SYSTEM/ACCESSIBILITY references)
   is unresolved; Batch 1/2 add files without modifying them. One
   authoritative location per subject still needs a consolidation PR.
3. **Mermaid render check** — Batch 1 diagrams were syntax-checked by
   inspection, not rendered in GitHub/CI as part of this batch; confirm
   rendering on the PR and in any docs CI.
4. **Open decisions OD-UF-01…15** (Batch 1 file 04 §6) and OD-AUTH-01…10
   (Batch 1 file 02) remain unapproved, including the Batch 2 blockers:
   OD-UF-01 auth methods/social/MFA, OD-UF-07 reason taxonomy + answer
   deadline + overdue consequence, OD-UF-14 governing spec template
   (Spec Kit vs 23-point; OD-A01…A03 approval status), OD-UF-15
   micro-cluster definition. Outline screens stay outline until theirs close.
5. **Flagged cross-role branches** (Batch 1 file 03 §5): candidate
   suspension mid-application, reviewer-departure reassignment rule,
   third-party-PII artefact handling, attestor consent flow, consent expiry
   mid-review, duplicate-account merge, assisted/proxy access — each needs
   an owner/policy decision before its flow can be specified.
6. **No implementation claim** — these specs are documentation only; no
   code, schema, configuration, or build was touched, and no screen is
   "done" in product terms.

## Suggested next batch (PROPOSED)

Batch 3, one branch/PR: notifications catalogue + consolidation proposal for
INFORMATION_ARCHITECTURE/SCREEN_SPECIFICATIONS, after OD-UF-01/07/13/14
decisions. Implementation briefs per screen remain a separate, owner-gated
step under the GitHub-bridge workflow.
