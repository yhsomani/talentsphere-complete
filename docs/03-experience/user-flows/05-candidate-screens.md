# Candidate Screens — Individual Flows and Specs (PROPOSED)

**Status:** PROPOSED · Documentation only · Batch 2 · Base `main` `3df812f`
(after PR #523). Nothing here approves a product, business, or legal
decision or authorises implementation. Canonical inventory: Batch 1 file 01;
cross-role flows and `BR-` rules: Batch 1 file 03; spec template: Batch 1
file 04 §1. CAN-007's full exemplar spec is in Batch 1 file 04 §2 and is
summarised here for completeness. Invariants: verification never sold, no
person score/ranking, honest evidence levels, per-section consent unticked
by default, every applicant answered by a named human, AI candidate-side
drafting only, candidates 18+.

## CAN-001 — Onboarding, eligibility & 18+ attestation [Full spec]

- **Purpose/role:** Candidate. Age and micro-cluster eligibility gate before
  any evidence creation. **Entry:** AUTH-002 registration, AUTH-S20 router for
  incomplete onboarding; direct access requires auth, else AUTH-003.
- **Interactions:** attest 18+ (method OD-UF-02), confirm micro-cluster
  eligibility (OD-UF-15), accept terms, optional communications consent
  (separate, unticked), save-and-exit.
- **Decisions:** Under 18? → AUTH-S16 ineligibility, no account progression,
  minimal data retained, exit AUTH-001. Outside micro-cluster? → waitlist
  state, honest expectation, no evidence creation (BR-EMP-04 analogue).
  Terms not accepted? → stay, inline explanation. Complete? → CAN-002.
- **States:** first-time, partially complete (resume), waitlisted, error
  (retry, entries preserved). **Exits:** CAN-002, AUTH-001 (logout),
  AUTH-008 (session expiry, progress preserved, never auto-submitted).
- **Rules/acceptance:** BR-AUTH-01. No evidence, share, or application is
  reachable before this gate passes; attestation is never presented as
  identity verification or evidence checking.

## CAN-002 — Candidate home [Full spec]

- **Purpose:** Next actions only: verification status changes, RFIs,
  applications awaiting answer with elapsed time, consent receipts expiring.
  **Entry:** CAN-001, AUTH-S20, global nav. Direct access: auth + candidate
  role, else SYS-003/AUTH-003.
- **Interactions:** action cards → CAN-005 (RFI/status), CAN-011 (awaiting
  answer), CAN-008 (expiring share), CAN-004 (add evidence), CAN-009
  (opportunities), SYS-001 (notifications).
- **Decisions:** Onboarding incomplete? → CAN-001. Account suspended? →
  restricted state with reason and SYS-002 support path, evidence export
  still available (BR-EV-08). No items yet? → empty state → CAN-004.
- **States:** loading, empty (first-time), populated, error (retry; stale
  data labelled with timestamp). **Exits:** all CAN screens, CAN-013,
  AUTH-008 logout.
- **Rules/acceptance:** BR-EV-05 — no score, percentage-complete-as-worth,
  rank, or percentile anywhere on this screen; self-reported items never
  rendered as failure (Batch 1 file 03 §4).

## CAN-003 — Evidence portfolio [Full spec]

- **Purpose:** All evidence items grouped/labelled by state: DRAFT,
  SELF_REPORTED, CHECK_REQUESTED, CHECKED, CHECK_RETURNED,
  CHECK_INCONCLUSIVE, UNDER_REVIEW, WITHDRAWN. **Entry:** CAN-002, nav.
- **Interactions:** filter by state/type, open item → CAN-005, add → CAN-004,
  request checking → CAN-006, withdraw (confirm dialog, consequences stated).
- **Decisions:** Item UNDER_REVIEW? → visible to candidate, hidden from
  shares, appeal/status shown. Withdrawn? → history only, never shareable.
  Empty portfolio? → empty state explaining self-reported vs checked honestly.
- **States:** loading, empty, populated, filter-no-results, error/retry.
  **Exits:** CAN-004/005/006/007, CAN-002, session expiry → AUTH-008.
- **Rules/acceptance:** BR-EV-01/02 — every item always labelled by level;
  levels never blended, averaged, or badged as one "verified" state.

## CAN-004 — Add / edit evidence draft [Full spec]

- **Purpose:** One evidence item: type (taxonomy OD-UF-05), claim, source,
  artefact/link, date, context. **Entry:** CAN-002/003, CAN-005 amend path.
- **Interactions:** form fields with inline validation, file upload
  (type/size limits stated before upload), link entry, no-third-party-PII
  attestation, save draft, discard (confirm), submit → SELF_REPORTED.
  AI drafting help for claim wording only, candidate-edited, labelled
  (BR-AI-01); AI never asserts facts or levels.
- **Decisions:** Invalid/missing? → inline errors, draft preserved.
  Duplicate of submitted/checked item? → warn, link existing CAN-005, return.
  Editing a CHECKED item? → warning that saving voids the check
  (BR-EV-06) before confirm; cancel keeps checked version. Artefact contains
  third-party personal data? → flagged path per Batch 1 file 03 §5 (redaction
  vs rejection is an open policy decision; do not silently accept).
- **States:** new, editing draft, editing checked (void warning), upload
  progress/failure (retry, no partial item), autosave indicator.
  **Exits:** CAN-003, CAN-005, CAN-006 after submit; back with unsaved
  changes → confirm dialog.
- **Rules/acceptance:** BR-EV-01/02/06/08. Submitted item is immediately
  labelled "Self-reported — not checked"; no path creates a checked label here.

## CAN-005 — Evidence detail & verification status [Full spec]

- **Purpose:** Single item: claim, artefact, level label with checked
  date/method where applicable, verifier RFI thread, correction/appeal entry.
  **Entry:** CAN-003, SYS-001 notification, CAN-008 receipt reference.
- **Interactions:** respond to RFI (add artefact/amend → CAN-004), accept
  self-reported after CHECK_RETURNED/INCONCLUSIVE, request checking →
  CAN-006, withdraw, appeal integrity outcome → ADM-004 queue, view history
  (state changes, check voiding).
- **Decisions:** CHECK_RETURNED? → exact gap shown (never vague
  "insufficient"), options amend/accept/withdraw. REJECTED_INTEGRITY? →
  reason + appeal to independent reviewer (BR-EV-07); appeal window state
  shown. Stale check? → age shown, re-check offered, never silently dropped
  or upgraded. Item shared in active application? → edit/withdraw warns
  which shares are affected; already-viewed limit stated (BR-CONSENT-05).
- **States:** per evidence state (Batch 1 file 03 §4), RFI pending, appeal
  pending, error/retry. **Exits:** CAN-003/004/006/008, SYS-002.
- **Rules/acceptance:** BR-EV-02/04/06/07. Candidate-visible verifier wording
  is the recorded reason; no hidden scores or verifier notes about quality.

## CAN-006 — Submit for verification [Full spec]

- **Purpose:** Attestation and consent-to-verify confirmation for one
  SELF_REPORTED item. **Entry:** CAN-003/005. Workflow-bearing modal/screen.
- **Interactions:** review claim/artefact exactly as verifier will see it,
  attest truthfulness and right to share artefact, confirm or cancel.
  Plain statement: verification cannot be bought, expedited, or guaranteed;
  outcomes include cannot-verify.
- **Decisions:** Type not checkable (OD-UF-05)? → explain, item stays
  SELF_REPORTED, return CAN-005. Already CHECK_REQUESTED? → status shown, no
  duplicate queue entry. Cancel? → no state change. Confirm? →
  CHECK_REQUESTED, candidate notified of queueing (SYS-001).
- **States:** review, submitting (idempotent; timeout → check status on
  CAN-005, never double-queue), error/retry. **Exits:** CAN-005, CAN-003.
- **Rules/acceptance:** BR-EV-03/04. No payment, priority, or employer-fee
  language anywhere in this flow.

## CAN-007 — Share builder & employer-view preview [Full spec — exemplar in Batch 1]

- Full spec: Batch 1 file 04 §2. Summary: per-section consent toggles
  default off (BR-CONSENT-02), exact EMP-006 preview incl. level labels,
  minimum-sections decision, revocation-limit notice (BR-CONSENT-05),
  confirm → frozen consent snapshot → CAN-011, receipt in CAN-008;
  cancel/back → CAN-010 with nothing sent; session expiry preserves
  selections, never auto-shares.

## CAN-008 — Shares & consent receipts [Full spec]

- **Purpose:** Active/expired/revoked shares, frozen snapshots (what, to
  whom, when), one-action revoke. **Entry:** CAN-002, CAN-012, nav.
- **Interactions:** view receipt, revoke (confirm, effect stated: future
  access ends immediately, viewed material cannot be recalled), export
  receipts → CAN-013.
- **Decisions:** Share tied to undecided application? → revoke withdraws
  application (WITHDRAWN_BY_CANDIDATE), employer access ends. Share expired?
  → SYS-004 state on employer side; candidate sees expiry, may re-share via
  CAN-007 as a new consent, never silent renewal. No shares? → empty state.
- **States:** loading, empty, active/expiring-soon/expired/revoked, error.
  **Exits:** CAN-007, CAN-011/012, CAN-013.
- **Rules/acceptance:** BR-CONSENT-03/05. Receipts are candidate-visible and
  exportable without employer/platform permission (BR-EV-08).

## CAN-009 — Opportunities in the micro-cluster [Outline — OD-UF-08]

- **Purpose:** Roles from vetted employers only. Outline pending OD-UF-08
  (employer-posted only proposed; no cold shares) and OD-UF-15 (cluster).
- **Entry/exit:** CAN-002 → CAN-010. **Key states:** no roles (honest empty
  state, no fake listings), roles open, role closed since viewed → CAN-010
  closed state. No ranking, match %, or paid placement (BR-EV-05, BR-EV-03
  analogue); order is stated (e.g. closing date) and not personalised by score.

## CAN-010 — Opportunity detail & apply [Full spec]

- **Purpose:** Role detail and application via consented packet.
  **Entry:** CAN-009, SYS-001. Direct access: auth + eligibility, else
  AUTH-003/CAN-001; closed role → closed state, no application possible.
- **Interactions:** view role, required sections, employer identity,
  response-deadline commitment; apply → CAN-007; save for later (PROPOSED
  convenience, no employer visibility).
- **Decisions:** Already applied? → CAN-011/012, no duplicate application.
  Employer suspended/removed since posting? → role unavailable, honest
  message, no packet sent. Minimum evidence/sections unmet? → CAN-007
  explains; candidate may consent, add evidence (CAN-004), or abandon.
- **States:** open, closing soon, closed/filled, withdrawn, error/retry.
  **Exits:** CAN-007, CAN-009, CAN-011.
- **Rules/acceptance:** BR-EMP-01 commitment (deadline) displayed before
  applying; no application exists without CAN-007 consent snapshot.

## CAN-011 — My applications [Full spec]

- **Purpose:** Applications by state: SUBMITTED, IN_REVIEW,
  EMPLOYER_OVERDUE, ADVANCED, REJECTED, CLOSED_ROLE_WITHDRAWN,
  WITHDRAWN_BY_CANDIDATE. **Entry:** CAN-002, CAN-007 confirm, SYS-001.
- **Interactions:** open → CAN-012, filter by state, withdraw (confirm;
  access ends), view consent receipt → CAN-008.
- **Decisions:** Awaiting answer? → elapsed time and deadline shown;
  overdue → honest "employer has not answered by DATE" (BR-EMP-01/03),
  never silent expiry. Empty? → CAN-009 empty-state path.
- **States:** loading, empty, populated, error (stale labelled).
  **Exits:** CAN-012/008/009/002.
- **Rules/acceptance:** No state hides employer silence; lateness remains
  visible after a late decision.

## CAN-012 — Application detail & employer answer [Full spec]

- **Purpose:** One application: shared snapshot reference, timeline,
  employer answer. **Entry:** CAN-011, SYS-001.
- **Interactions:** view answer (advance: next step, named contact,
  timeframe; reject: named human + specific reason), accept next step,
  withdraw, request extra-section consent response (approve/refuse in
  CAN-007 pattern), view receipt → CAN-008.
- **Decisions:** Extra section requested? → consent or refuse; refusal never
  recorded as negative (BR-CONSENT-04). Role withdrawn? →
  CLOSED_ROLE_WITHDRAWN with notification, not disappearance. No answer by
  deadline? → EMPLOYER_OVERDUE state (CAN-011). Candidate withdraws after
  ADVANCED? → WITHDRAWN_BY_CANDIDATE, employer access ends.
- **States:** each application state (Batch 1 file 03 §4), decision pending,
  error/retry. **Exits:** CAN-011/008, SYS-002 (dispute/support).
- **Rules/acceptance:** BR-EMP-01/02 — no silent closure state exists in UI,
  data, or notifications; template-only rejection is invalid.

## CAN-013 — Profile, privacy, export & deletion [Full spec]

- **Purpose:** Profile sections, privacy controls (people-search opt-in if
  ever enabled — excluded in wedge, EMP-010/OD-UF-10), portable export,
  account deactivation/deletion. **Entry:** nav, CAN-008, AUTH-S19.
- **Interactions:** edit profile sections (evidence edits route to CAN-004
  with BR-EV-06 voiding), export evidence + receipts (format OD-UF-12),
  security settings (AUTH-S19), deactivate/delete (AUTH-S21, retention
  OD-AUTH-08/OD-UF-12).
- **Decisions:** Delete with active applications/shares? → consequences
  listed, shares revoked, employers notified of withdrawal, audit/legal-hold
  limits stated honestly without invented retention terms. Export failure? →
  retry, partial export never presented as complete.
- **States:** loading, export preparing/ready/failed, deletion pending,
  error. **Exits:** CAN-002, AUTH-001 after deletion/logout.
- **Rules/acceptance:** BR-EV-08, BR-CONSENT-01. Export/deletion never
  require employer permission; identity re-authentication required (AUTH-008).
