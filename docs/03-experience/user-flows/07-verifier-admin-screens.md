# Verifier and Platform Admin/Support Screens (PROPOSED)

**Status:** PROPOSED · Documentation only · Batch 2 · Base `main` `3df812f`
(after PR #523). Nothing here approves a decision or authorises
implementation. Inventory: Batch 1 file 01; flows/rules: Batch 1 file 03.
Invariants: verifier independence and conflict controls, never paid per
positive outcome, artefact↔claim checking only, appeals adjudicated by
someone other than the original verifier, least-privilege admin/support,
every privileged access logged.

## VER-001 — Verification queue [Full spec]

- **Purpose/role:** Verifier. Assigned CHECK_REQUESTED cases only.
  **Entry:** AUTH-S20, nav; invite-only account, MFA per OD-UF-01.
- **Interactions:** view assigned queue (age-ordered), claim/open case →
  VER-002 after COI declaration, recuse with reason, view own history →
  VER-004.
- **Decisions:** Conflict of interest or insufficient access? → return to
  queue for reassignment, candidate not penalised, no case content retained
  by recused verifier. Case already claimed/completed? → read-only status,
  no duplicate decision. Queue empty? → empty state.
- **States:** loading, empty, populated, error/retry. **Exits:** VER-002/004,
  SYS-001. **Rules:** BR-EV-03/04. **Acceptance:** unassigned cases and
  application outcomes are invisible; queue order carries no candidate score.

## VER-002 — Case detail & source-check workspace [Full spec]

- **Purpose:** Claim, artefact, source-contact record, candidate RFI thread.
  **Entry:** VER-001 after COI gate; direct access without assignment →
  SYS-003, no existence leak.
- **Interactions:** examine artefact against stated claim only, record source
  checks, send RFI to candidate (CAN-005), draft decision → VER-003,
  escalate suspected falsification to integrity review (UNDER_REVIEW).
- **Decisions:** Artefact contains third-party personal data? → flagged
  handling per Batch 1 file 03 §5 open policy; do not copy into notes
  unnecessarily. Candidate amends during checking? → case resets to amended
  claim or returns CHECK_RETURNED; never check a superseded claim silently.
  Source/attestor contact needed? → within case record only; attestor
  consent flow is unspecified and must not be assumed (open decision).
- **States:** in-check, awaiting candidate RFI, awaiting source, escalated,
  error (notes draft preserved). **Exits:** VER-003/001.
- **Rules/acceptance:** BR-EV-04 — no judgement of candidate quality,
  potential, or employability is recorded; candidate-visible wording is
  separated from internal process notes, and no hidden score exists.

## VER-003 — Decision workflow [Full spec]

- **Purpose:** Record verify / request information / cannot-verify /
  escalate, each with reason codes and candidate-visible wording.
  **Entry:** VER-002.
- **Interactions:** choose outcome, reason code (taxonomy OD-UF-05),
  candidate-visible explanation (exact gap for CHECK_RETURNED), confirm.
- **Decisions:** Artefact fully supports claim? → CHECKED with date/method
  label. Partly/overstated? → CHECK_RETURNED with exact gap. Cannot
  determine? → CHECK_INCONCLUSIVE with why. Appears falsified? →
  UNDER_REVIEW, item hidden from shares, integrity path (ADM-004).
  Incomplete reason/wording? → cannot submit; vague "insufficient evidence"
  alone is invalid (dead-end refusal, Batch 1 file 03 §5).
- **States:** drafting, submitting (idempotent; timeout → verify state on
  VER-001 before retry), submitted (read-only, correction via ADM-004 QA),
  error. **Exits:** VER-001 next case; candidate notified SYS-001.
- **Rules/acceptance:** BR-EV-02/03/04/07. No outcome is purchasable,
  expedited, or influenced by employer/candidate payment or application state.

## VER-004 — My decisions, QA & recusal history [Outline — OD-UF-04]

- **Purpose:** Verifier's past decisions, QA sampling outcomes, recusals.
  Outline pending verifier model/QA rate (OD-UF-04).
- **Entry/exit:** VER-001 ↔ decision detail (read-only). **Key states:** no
  decisions, QA pending/passed/flagged (flag routes to ADM-004, verifier
  sees outcome and learning note, candidate remedy handled in ADM-004).
  No league table, pass-rate target, or per-positive incentive is displayed
  or implied.

## ADM-001 — Operations home [Outline]

- **Purpose/role:** Platform admin. Vetting backlog (ADM-002), overdue
  employer answers, appeal queue (ADM-004), abuse reports, support load
  (ADM-003). Outline: aggregation only, no new decisions on this screen.
- **Entry/exit:** AUTH-S20 → ADM-002/003/004/005. **Key states:** all-clear,
  backlog aged by waiting time, error (stale labelled). Counts never include
  a candidate/employer quality score.

## ADM-002 — Employer vetting & organisation management [Full spec]

- **Purpose:** Approve/reject/suspend employers; gate to packet access.
  **Entry:** ADM-001, SYS-001; admin only, support → SYS-003.
- **Interactions:** review EMP-001 submission, named accountable contact,
  micro-cluster fit (OD-UF-15), commitments; request information; approve,
  reject with reason, suspend, remove, reinstate after remediation.
- **Decisions:** Outside micro-cluster? → waitlist, no account access
  (BR-EMP-04). Commitments refused? → decline with reason. Breach
  (overdue answers, consent misuse, ghosting)? → SUSPENDED, existing
  applicants still owed answers; remediation accepted? → ACTIVE, else
  REMOVED with candidate notification and shared-access end (BR-EMP-07).
- **States:** pending, RFI, approved, rejected, waitlisted, suspended,
  removed, error/retry. **Exits:** ADM-001, EMP-001 status mirrors outcome.
- **Rules/acceptance:** BR-EMP-04/05/06/07. No approval path grants candidate
  access before vetting + setup complete; every action attributed/logged.

## ADM-003 — Account & support case management [Full spec]

- **Purpose/role:** Platform support (narrower) and admin. Help cases from
  SYS-002, account-recovery assistance (AUTH-S15), guidance.
  **Entry:** ADM-001, SYS-002 case creation.
- **Interactions:** triage, reply, request identity proofing per OD-AUTH-06,
  escalate to admin (suspension, appeals, vetting), close with resolution.
- **Decisions:** Support role? → cannot vet employers, adjudicate appeals,
  suspend accounts, or view evidence content by default; escalation required.
  Packet/evidence access claimed necessary? → admin-only, logged reason,
  time-boxed (PROPOSED), candidate-visible in audit where policy requires.
  Recovery proofing insufficient? → no bypass; explain options (AUTH-S15).
- **States:** new, awaiting user, awaiting proofing, escalated, resolved,
  error. **Exits:** ADM-001/004, SYS-002 thread.
- **Rules/acceptance:** Least privilege; support never alters evidence,
  levels, consent, or decisions directly.

## ADM-004 — Abuse, appeals & verification QA oversight [Full spec]

- **Purpose/role:** Platform admin. Integrity appeals, abuse reports,
  verification QA sampling and remedy. **Entry:** ADM-001, CAN-005 appeal,
  VER-004 QA flag.
- **Interactions:** review case with original decision and evidence history,
  uphold/overturn, order re-check by a different verifier, QA sample review,
  account consequence per policy with stated reason.
- **Decisions:** Adjudicator is original verifier? → blocked, reassign
  (BR-EV-07). Falsification appeal cleared? → item returns to checking
  (VER-001), candidate notified. QA finds wrong level? → correct label
  everywhere, notify candidate and any employer who received the item in a
  share (remedy detail PROPOSED), history retained. Appeal SLA OD-UF-11.
- **States:** queued, in-review, awaiting information, decided, error.
  **Exits:** ADM-001, CAN-005 status, VER-001 re-check.
- **Rules/acceptance:** No appeal routes to its original decision-maker;
  outcomes carry reasons; admin cannot edit evidence content, only state
  via recorded decisions.

## ADM-005 — Audit log, access review & micro-cluster configuration [Outline — OD-UF-15]

- **Purpose:** Who accessed what (packet views, privileged access, state
  transitions), access review, eligibility/cluster parameters. Outline
  pending OD-UF-15 and retention OD-UF-12.
- **Entry/exit:** ADM-001; admin only. **Key states:** log search/filter,
  export for review, configuration draft vs effective (changes prospective,
  announced, never retroactively widen consent or access). Audit records are
  append-only in the flow model; no edit/delete interaction exists.
