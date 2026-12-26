# Employer Screens — Individual Flows and Specs (PROPOSED)

**Status:** PROPOSED · Documentation only · Batch 2 · Base `main` `3df812f`
(after PR #523). Nothing here approves a decision or authorises
implementation. Inventory: Batch 1 file 01; flows/rules: Batch 1 file 03.
EMP-007's full exemplar spec is in Batch 1 file 04 §3, summarised here.
Invariants: no candidate browsing/search in wedge, consented sections only,
no score/ranking/sort-by-quality, named human decision + specific reason for
every applicant, no AI screening/summarising/deciding, verification never
sold or bundled with employer fees.

## EMP-001 — Organisation onboarding & vetting status [Full spec]

- **Purpose/role:** Employer admin. Organisation profile, named accountable
  contact, commitments (answer everyone, named decisions, no off-platform
  misuse), vetting status. **Entry:** AUTH-002 employer branch, AUTH-S20.
- **Interactions:** complete org details, accept commitments, submit for
  vetting (ADM-002), view status, respond to vetting RFI, waitlist state if
  outside micro-cluster (OD-UF-15).
- **Decisions:** Not yet vetted/PROVISIONED? → zero candidate access, cannot
  publish roles (BR-EMP-06). Vetting rejected? → reason + re-apply path if
  remediable. Suspended? → EMP-002 restricted state, existing applicants
  still owed answers (BR-EMP-07). Setup incomplete (deadline, named
  reviewer)? → stays PROVISIONED.
- **States:** draft, submitted, RFI, approved/ACTIVE, rejected, waitlisted,
  suspended, error/retry (entries preserved). **Exits:** EMP-002 (only when
  ACTIVE), AUTH-001, SYS-002.
- **Rules/acceptance:** BR-EMP-04/05/06. No screen in this flow shows
  candidate data before vetting passes.

## EMP-002 — Employer home & answer-due queue [Full spec]

- **Purpose:** Accountability surface: unanswered applicants first, aged,
  deadline countdowns, overdue escalations. **Entry:** AUTH-S20, nav;
  requires ACTIVE workspace, else EMP-001.
- **Interactions:** open answer-due item → EMP-006/007, roles summary →
  EMP-003, team/settings → EMP-008 (admin), notifications → SYS-001.
- **Decisions:** Overdue items exist? → EMPLOYER_OVERDUE banner, consequence
  state per OD-UF-07, oldest first. No applicants? → empty state → EMP-004.
  Member (non-admin)? → assigned roles only, no org settings.
- **States:** loading, empty, populated, overdue, suspended (read/answer
  existing only), error (stale labelled). **Exits:** EMP-003/005/006/008.
- **Rules/acceptance:** BR-EMP-01/03, BR-EV-05. Ordering is waiting time;
  no quality sort, score, or paid priority.

## EMP-003 — Roles list [Full spec]

- **Purpose:** Draft/open/paused/closed roles with unanswered counts.
  **Entry:** EMP-002, nav. **Interactions:** create → EMP-004, open role →
  EMP-005, pause/close (close routes to EMP-004 decision), filter by state.
- **Decisions:** Role has unanswered applicants? → count and age prominent;
  closing blocked until answered (EMP-004). Workspace suspended? → no new
  roles, existing answer duties remain.
- **States:** loading, empty (→ EMP-004), populated, error/retry.
  **Exits:** EMP-004/005/002. **Rules:** BR-EMP-01/07.

## EMP-004 — Create / edit / close role [Full spec]

- **Purpose:** Role definition: title, description, required profile
  sections, response deadline commitment, assigned reviewers.
  **Entry:** EMP-003/002. Member/admin per assignment permissions.
- **Interactions:** form with validation, preview as candidate sees it
  (CAN-010), publish, pause, close, edit (material edits after applications
  exist are versioned and applicants notified — PROPOSED rule).
- **Decisions:** Required sections beyond minimum? → justification shown to
  candidate in CAN-007; blanket consent never requested (BR-CONSENT-02).
  Close with unanswered applicants? → blocked; answer all (EMP-007) or
  CLOSED_ROLE_WITHDRAWN path notifying every applicant. Deadline unset? →
  cannot publish (OD-UF-07).
- **States:** draft, published, paused, closing-blocked, closed, error
  (draft preserved). **Exits:** EMP-003/005, back with unsaved-changes confirm.
- **Rules/acceptance:** BR-EMP-01/02/06. No role publishes from a
  PROVISIONED/suspended workspace.

## EMP-005 — Applicants queue [Full spec]

- **Purpose:** Per-role queue ordered by waiting time. **Entry:** EMP-003,
  EMP-002. Assignment-scoped: members see assigned roles only.
- **Interactions:** open packet → EMP-006, filter by application state,
  reminder/escalation indicators, bulk actions limited to non-decision
  operations (assign reviewer); **no bulk reject**.
- **Decisions:** Not opened by deadline-1? → reminder + admin escalation
  (Batch 1 file 03 §2). Candidate withdrew? → row shows
  WITHDRAWN_BY_CANDIDATE, packet access ended, no decision possible.
  Reviewer departed with IN_REVIEW cases? → reassignment, deadline does not
  pause (proposed, Batch 1 file 03 §5).
- **States:** loading, empty, populated, overdue-present, error/retry.
  **Exits:** EMP-006/003/002.
- **Rules/acceptance:** BR-EV-05, BR-AI-01, BR-EMP-01. No score, match %,
  AI summary, or sort-by-quality control exists.

## EMP-006 — Applicant packet [Full spec]

- **Purpose:** Consented sections only, evidence with level labels, consent
  receipt reference, access logging. **Entry:** EMP-005/002; direct access
  requires assignment + ACTIVE vetted org, else SYS-003 without existence leak.
- **Interactions:** view sections, request additional section (candidate
  consent required, CAN-012), answer → EMP-007, view access log (admin,
  EMP-008). Download/print per OD-UF-06 (proposed view-only).
- **Decisions:** Consent revoked/expired mid-review? → access ends
  immediately, SYS-004 state, decision path closes as
  WITHDRAWN_BY_CANDIDATE. Section not consented? → absent, not greyed-out
  teaser; refusal of extra section never shown as negative
  (BR-CONSENT-04). Already answered? → read-only with attribution.
- **States:** loading, SUBMITTED/IN_REVIEW/overdue/answered/withdrawn,
  error/retry. Opening sets IN_REVIEW and logs access.
  **Exits:** EMP-007/005. **Rules:** BR-CONSENT-02/03/05, BR-EV-01/02/05.
- **Acceptance:** Packet content equals candidate CAN-007 preview for the
  frozen snapshot; every view is attributable (BR-SEC-01).

## EMP-007 — Answer applicant [Full spec — exemplar in Batch 1]

- Full spec: Batch 1 file 04 §3. Summary: advance (next step, named
  contact, timeframe) or not-progressing (taxonomy reason OD-UF-07 +
  optional note; template alone invalid), named reviewer is the signed-in
  person, extra-section request routes to consent, already-answered and
  candidate-withdrawn states block decisions, submit notifies candidate
  (SYS-001 + OD-UF-13 channel), no silent/bulk/AI rejection (BR-EMP-01/02,
  BR-AI-01), error never shows "sent" on failure.

## EMP-008 — Team, invitations, org settings & packet-access audit log [Full spec]

- **Purpose/role:** Employer admin only. Reviewer roster, per-person
  invites, deadline/settings, who accessed which packet and when.
  **Entry:** EMP-002; members → SYS-003.
- **Interactions:** invite reviewer (role-scoped), re-issue expired invite,
  deactivate leaver immediately (past decisions keep attribution), change
  deadline commitment (prospective only, existing applicants keep promised
  deadline — PROPOSED), view/export access log.
- **Decisions:** Invite email mismatch/already used? → AUTH-S07 generic
  state, no role granted. Last admin leaving? → blocked until successor
  named (BR-EMP-05). Settings change weakening commitments? → not permitted
  below platform floor (OD-UF-07).
- **States:** loading, empty team, invites pending/expired, error/retry.
  **Exits:** EMP-002/001. **Rules:** BR-SEC-01 (no shared logins),
  BR-EMP-05/07. **Acceptance:** every packet view and decision is
  attributable to a person; deactivation ends access immediately.

## EMP-009 — Pilot agreement & billing [Outline — OD-UF-09]

- **Purpose:** In-pilot payment test surface if approved. Outline only.
- **Entry/exit:** EMP-001/008 (admin) ↔ agreement status. **Key states:**
  no agreement, agreement pending, active, payment failed (candidate access
  and answer duties unaffected — suspension for non-payment must not strand
  applicants, BR-EMP-07 analogue). Never priced per verification, per
  verified outcome, per applicant answered favourably, or for visibility/
  ranking (BR-EV-03/05). Who pays for what is OD-UF-09/OD-A03-class and
  unapproved; no pricing is asserted here.

## EMP-010 — Candidate search / browse pool [Deferred — does not exist]

- Recorded to prevent silent reintroduction (OD-UF-10). No screen, route,
  search index, or people-search opt-in exists in the wedge. Any revival
  requires explicit owner decision and a new consent design; employer
  requests for profile views are impossible, not merely hidden
  (Batch 1 file 03 §2, BR-CONSENT-01).
