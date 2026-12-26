# Screen Specs, Traceability, Coverage, Open Decisions (PROPOSED)

## 1. Screen-specification template (Batch 2 applies to all 35 full-spec screens)

Every screen spec contains: Screen ID · name · module · role · purpose ·
entry points (incl. direct access) · preconditions/permissions · UI
components · interaction contracts (per element: initial state, trigger,
preconditions, validation, system response, success, failure, navigation) ·
input fields and validation rules · business rules (`BR-` IDs) · states
(loading, empty, populated, error, permission-denied, first-time) · decision
branches with labelled destinations · exit conditions (success, alternative,
back, cancel, failure recovery, session expiry, external) · notifications ·
related screens/flows · acceptance criteria · dependencies · open decisions.
Applicable path checklist per screen: happy, alternative, validation failure,
system failure, permission denied, empty, loading/timeout, cancellation,
retry/recovery, back-navigation, direct access, session expiration — omit
only with a stated reason, never silently.

## 2. Exemplar spec — CAN-007 Share builder & employer-view preview

- **Role/module:** Candidate / consent. **Purpose:** per-section consent and
  exact preview before any disclosure; the screen where BR-CONSENT-02/05 live.
- **Entry:** CAN-010 apply, CAN-008 re-share; direct access requires auth +
  own packet only (else SYS-003, no existence leak). **Preconditions:**
  CAN-001 complete; at least one evidence item or profile section exists
  (else empty state → CAN-004).
- **Interactions:** section toggles (default off, BR-CONSENT-02); evidence
  item inclusion within a section; preview (renders exactly EMP-006 view,
  including level labels, BR-EV-01/02); confirm share; cancel (nothing sent,
  draft consent discarded after confirm dialog).
- **Validation/decisions:** minimum sections for role met? No → explain,
  stay. Preview viewed before confirm enabled? (PROPOSED interaction rule.)
  Revocation-limit notice shown pre-confirm (BR-CONSENT-05).
- **States:** loading (packet assembly), empty (no evidence → CAN-004),
  error (assembly failure, retry, consent selections preserved), success
  (snapshot frozen → CAN-011 with receipt in CAN-008).
- **Exits:** confirm → CAN-011; cancel/back → CAN-010; session expiry →
  AUTH-008 with selections preserved locally, never auto-shared on re-auth.
- **Acceptance:** no section shareable without explicit toggle; preview and
  employer view byte-equivalent in content; snapshot candidate-visible.

## 3. Exemplar spec — EMP-007 Answer applicant

- **Role/module:** Employer member/admin / decision. **Purpose:** discharge
  BR-EMP-01/02 — every applicant answered by a named human with a reason.
- **Entry:** EMP-005 queue, EMP-006 packet, EMP-002 answer-due; direct
  access requires assignment + vetted org (else SYS-003).
- **Interactions:** advance (next step, named contact, timeframe required);
  not-progressing (reason from taxonomy OD-UF-07 + optional note; template
  alone invalid); request extra section (→ consent flow, file 03 §2);
  save draft decision (not sent, clearly labelled).
- **Validation/decisions:** named reviewer = signed-in person (BR-SEC-01);
  reason present and specific; role closed meanwhile → CLOSED_ROLE_WITHDRAWN
  path still notifies; candidate withdrew meanwhile → decision blocked,
  packet access already ended.
- **States:** loading, already-answered (read-only, attribution shown),
  overdue banner (lateness recorded), error (decision not recorded, retry —
  never show "sent" on failure).
- **Exits:** submit → EMP-005 next unanswered; cancel → EMP-006.
  Notification to candidate is system-triggered on submit (SYS-001 + email
  per OD-UF-13), never optional.
- **Acceptance:** no path closes an application silently; no bulk-reject
  without per-applicant named reason; AI generates no decision or reason.

## 4. Traceability matrix (Batch 1 slice)

| Role | Module | Screens | Flow | Rules | Status |
|---|---|---|---|---|---|
| Visitor/all | Auth | AUTH-001…008 | File 02 | BR-AUTH-01, BR-SEC-01 | Diagram + exceptions done; per-screen specs Batch 2 |
| Candidate | Evidence | CAN-003…006 | File 03 §1 | BR-EV-01…08 | Flow + states done |
| Candidate | Consent/apply | CAN-007,008,010…012 | File 03 §2 | BR-CONSENT-01…05 | Flow done; CAN-007 exemplar spec |
| Employer | Review/decide | EMP-002,005,006,007 | File 03 §2 | BR-EMP-01…03, BR-AI-01 | Flow done; EMP-007 exemplar spec |
| Employer admin | Onboarding/team | EMP-001,008, ADM-002 | File 03 §3 | BR-EMP-04…07 | Flow done |
| Verifier | Verification | VER-001…003 | File 03 §1 | BR-EV-03,04,07 | Flow done |
| Platform admin | Vetting/appeals | ADM-001,002,004 | File 03 §1,§3 | BR-EMP-04, BR-EV-07 | Partial; ADM specs Batch 2 |
| All | Shared | SYS-001,003,004 | Files 02–03 | — | Referenced; specs Batch 2 |

Every Batch 1 flow destination references a screen ID in file 01 or an
explicit terminal state. Screens with no flow yet are listed in §5, not
claimed as covered.

## 5. Coverage register (honest; no 100% claim)

| Measure | Count |
|---|---|
| Screens identified (wedge) | 44 (35 full-spec tier, 8 outline, 1 deferred) |
| Screens with detailed flow in Batch 1 | Auth set (8, as one lifecycle flow) + evidence/consent/employer paths touching 16 screens |
| Screens with full individual spec | 2 exemplars (CAN-007, EMP-007) |
| Diagrams | 5 Mermaid (platform, auth, evidence, consent/apply, employer onboarding) |
| State-transition tables | 2 (evidence item, application) |
| Business rules proposed | 19 `BR-` rules |
| Exception cases tabled | 23 auth cases + 8 flagged cross-role gaps |
| Outstanding | Batch 2: individual flows/specs for remaining 33 full-spec screens; notifications catalogue; settings/lifecycle detail; admin operations; diagram rendering check in repo CI |

Batch 2 order (PROPOSED): candidate evidence/consent screens → employer
queue/decision screens → verifier screens → auth per-screen specs → admin/SYS.
One batch, one branch, one PR at a time; each batch updates this register.

## 6. Consolidated open decisions (none approved; defaults are proposals)

| ID | Decision | Blocks | Proposed default |
|---|---|---|---|
| OD-UF-01 | Auth methods: social login? MFA for whom? (incl. OD-AUTH-01/05/07/09) | AUTH-002/003/007/008 | Email+password; MFA mandatory employer/verifier/admin; social deferred (LinkedIn import contaminates evidence provenance) |
| OD-UF-02 | 18+ assurance method (legal review) | CAN-001 | Self-attestation; stronger only if counsel requires |
| OD-UF-03 | Employer vetting standard | EMP-001, ADM-002 | Manual vetting in pilot |
| OD-UF-04 | Verifier model, COI, QA rate, pay (never per positive) | VER-001…004, ADM-004 | Internal, salaried, blind to outcomes |
| OD-UF-05 | Verifiable evidence taxonomy | CAN-004, VER-002/003 | Small fixed taxonomy |
| OD-UF-06 | Share model, expiry, download/print | CAN-007/008, EMP-006, SYS-004 | Application-bound, time-boxed, view-only, logged |
| OD-UF-07 | Reason taxonomy, answer deadline, overdue consequence | EMP-002/005/007, CAN-011/012 | Fixed reasons + optional note; deadline/consequence agreed with pilot employers in writing |
| OD-UF-08 | Opportunity source; cold shares? | CAN-009/010 | Employer-posted only; no cold shares |
| OD-UF-09 | In-pilot payment test (never per verification/outcome) | EMP-009 | Outline until explicitly approved |
| OD-UF-10 | Candidate discovery pool | EMP-010 | Excluded in wedge; revival needs owner decision |
| OD-UF-11 | Appeal SLA, adjudicator independence | CAN-005, ADM-004 | Never original verifier; SLA published |
| OD-UF-12 | Retention, export format, deletion vs legal hold | CAN-013, EMP-006/008 | Packet access ends at answer + short window |
| OD-UF-13 | Notification channels/languages | SYS-001 | Email + in-app for pilot |
| OD-UF-14 | Governing spec template: Spec Kit (#522) vs 23-point (#520); OD-A01…A03 approval status claimed in #522 | All Batch 2 specs | Owner confirms one template; approval treated as unconfirmed in this set |
| OD-UF-15 | Micro-cluster definition | CAN-001/009, ADM-005 | One named cluster; outside it, waitlist |

## 7. Independent quality audit (Batch 1)

Checked: every decision diamond in files 01–03 has labelled branches with
destinations; no flow references a non-existent screen ID after the ID
reconciliation in README; invalid state transitions are enumerated, not just
valid ones; excluded roles have no screens; no rule permits paid verification,
person scores, blanket consent, or silent rejection. Not checked: Mermaid
rendering in GitHub (verify on the PR), consistency against every existing
docs/03-experience document (INFORMATION_ARCHITECTURE, SCREEN_SPECIFICATIONS
overlap is a Batch 2 consolidation task — this set does not modify them),
legal positions (all PROPOSED for counsel).
