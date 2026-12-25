# Reconciliation — External Audit Report + PR #515 vs This Pack

**Date:** 2026-12-25 · **Status:** PROPOSED until owner approves. Nothing here approves building or OD items.

An independent documentation audit report was supplied by the owner on 2026-12-25, and PR #515 (`docs/product-critique-audit`) edits six existing documents in place. This note reconciles both with this pack so the repo does not end up with three competing verdicts.

## Where all three agree (treat as settled criticism)
- Scope overreach: 214 features / 22 domains specified before AS-B01 is validated; R2–R5 must be candidate/options, not committed.
- AS-B01 (employers change a decision because of proof) gates build spend; paid-pilot evidence before commerce.
- "Fixed decisions" / authoritative wording overclaims owner approval; formal approval belongs in a decision register (PR #515 fixes SSOT wording; this pack OD-A05 proposes an acceptance record).
- SLO/NFR targets must be distinguished from ratified external SLOs/SLAs (PR #515 OD-44/RSK-35; this pack F04-02/F04-15).
- Modular monolith direction is sound; do not replace with microservices.
- No implementation, security, or compliance is claimed by any of the three.

## Where they disagree — and the ruling proposed here
1. **RTO/RPO existence.** External report §2/§9: reliability doc lacks RTO/RPO. This pack's security/reliability critic found RPO 5m / RTO 4h asserted in the corpus (F04-16) but DB-centric, excluding files/queues/keys/DNS/providers. **Ruling:** do not add a second RTO/RPO table blind; first locate the existing targets, then extend them per data class (external report §9.1 table is a good starting draft, values PROPOSED). Verify at current HEAD before editing.
2. **"Approved transformation plan."** External report labels its §15 changes approved under Master Architect authority. Per this pack's governance finding, product/business/legal decisions require owner approval. **Ruling:** §15 items are PROPOSED (map to OD-A01 scope freeze, OD-A04 launch slice, OD-A05 acceptance record); only engineering-direction items (ADR file, evidence register format) are decided.
3. **Security exceptions.** External report F-05 (no exceptions for Critical controls) is stricter than this pack and is **adopted** — add to Brief 2. Its security-control-evidence register (§15.4) likewise adopted; it complements this pack's assurance-theatre finding (F04-22).
4. **Traceability completeness.** PR #515 verifies 214/214 features have spec headings + traceability rows and counts 1,406 requirement / 1,074 criteria / 1,074 test IDs. This pack's governance critic found the matrix is range arithmetic that cannot detect missing criteria. Both can be true: coverage of IDs ≠ verifiability of criteria. **Ruling:** keep PR #515 counts as inventory facts; keep this pack's requirement for a denominator + waiver register before claiming "every requirement verified."
5. **New files vs edits.** External report proposes `docs/00-governance/`, `docs/05-audit/` (note: collides in numbering with existing `05-project-management/`), ADR and recovery files. This pack proposes `docs/06-audit/2026-12-25/` for the audit record and delta edits thereafter. **Ruling:** audit record lives in 06-audit; permanent artifacts (ADR, R1 scope charter, decision register, recovery objectives, security evidence) should be created by Brief 2/3 in their permanent homes, not duplicated inside the audit folder.

## Sequencing proposed
1. Merge PR #515 (in-place wording fixes) and this pack PR (audit record) in either order — no file overlap.
2. Owner answers OD-A01…A05 (this pack) — these subsume external report Gate 0 (OD-01/02/03).
3. Brief 1: SSOT acceptance record + stricter-side rule + catalogue status column + PRICING.md quarantine.
4. Brief 2: R1 scope charter, ADR file, security evidence register + Critical-exception ban, RTO/RPO reconciliation, values register for CF conflicts.
5. Brief 3: tier R3–R5 specs to intent pages; legacy registry retirement only after separate test-fixture approval.
