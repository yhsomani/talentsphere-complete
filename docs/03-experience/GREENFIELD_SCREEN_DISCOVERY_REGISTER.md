# Greenfield Screen Discovery Register

**Document ID:** DOC-SCREEN-DISC-002  
**Status:** OPEN — candidate screen discovery, not approved inventory  
**Owner:** Principal UX Architecture  
**Related:** [Current screen specifications](./SCREEN_SPECIFICATIONS.md), [existing screen inventory](./SCREEN_INVENTORY.md), [journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md)

## 1. Scope and method

Existing screen specifications are retained as source context, not treated as a ceiling or proof that every greenfield journey is covered. This register identifies candidate screen families implied by the newly proposed ecosystem journeys.

The identifiers use a temporary GSCR namespace. They are discovery IDs, not replacements for the canonical SCR namespace. They must be reconciled with the existing screen inventory before adoption. A candidate becomes canonical only when it has a stable purpose, distinct user task/state model, journey mapping, permission contract, screen specification, acceptance criteria and test scenarios.

Responsive layouts are variants of one screen unless the user task, navigation context, permissions or workflow is meaningfully different. Modal, drawer and sheet surfaces should be separate IDs only when they have independent lifecycle, state or navigation semantics.

## 2. Candidate screen families

| Candidate ID | Candidate screen / surface | Trigger and primary users | Journey links | Additional discovery questions |
|---|---|---|---|---|
| GSCR-001 | Public product / value explainer | Visitor, prospect | JRN-001 | What claims, evidence and pricing disclosures support informed choice? |
| GSCR-002 | Public search and discovery | Visitor, learner, candidate | JRN-001, JRN-012, JRN-024 | Which records are public, indexed, sponsored or hidden by region/eligibility? |
| GSCR-003 | Public credential verification | Verifier, employer, institution | JRN-020 | What can be disclosed without revealing private holder data? |
| GSCR-004 | Registration and identity setup | Prospect | JRN-002 | What is required now versus later; how to handle duplicate/recycled contacts? |
| GSCR-005 | Authentication and step-up | Account holder | JRN-002, JRN-005 | Passwordless, factor/device loss, suspicious login and accessibility? |
| GSCR-006 | Recovery and account re-entry | Locked-out or compromised person | JRN-002, JRN-008 | What proves ownership; how to prevent attacker-controlled recovery? |
| GSCR-007 | Onboarding and goal selection | New learner/professional | JRN-003, JRN-011 | Which steps are optional, resumable and useful without sensitive profiling? |
| GSCR-008 | Capability activation application | Instructor, mentor, expert, creator | JRN-004, JRN-036 | Criteria, review SLA, resubmission, rejection and appeal? |
| GSCR-009 | Personal home / task dashboard | Person | JRN-003–031 | How are recommendations separated from commitments and alerts? |
| GSCR-010 | Career goal and role explorer | Learner/professional | JRN-011, JRN-023 | Source/version of role requirements, confidence and alternatives? |
| GSCR-011 | Skill-gap and learning plan | Learner/professional | JRN-011 | How can a user challenge a gap inferred from incomplete evidence? |
| GSCR-012 | Learning discovery and comparison | Learner | JRN-012 | Provider rights, price, quality, prerequisites and accessibility? |
| GSCR-013 | Course / learning offering detail | Learner | JRN-012 | What constitutes completion and who issues the credential? |
| GSCR-014 | Learning player / offline resume | Learner | JRN-014, JRN-015 | Playback, notes, download rights, sync conflict and low bandwidth? |
| GSCR-015 | Assignment and feedback workspace | Learner, instructor, peer reviewer | JRN-016 | Blind review, late work, accommodation, AI feedback and appeal? |
| GSCR-016 | Project workspace and contribution view | Team member, reviewer | JRN-017 | Attribution, authorship dispute, rights and team exit? |
| GSCR-017 | Assessment rules and accommodation setup | Test taker, assessor | JRN-018 | Alternative formats, interruption, identity checks and consent? |
| GSCR-018 | Assessment attempt / practical environment | Test taker | JRN-018 | Save/resume, expiry, sandbox failure, autosave conflict and integrity signals? |
| GSCR-019 | Evaluation, rubric and appeal | Assessor, learner, appeal reviewer | JRN-016, JRN-018, JRN-019 | Reviewer conflict, double marking, grade correction and audit? |
| GSCR-020 | Evidence ledger and source detail | Person, permitted verifier | JRN-019, JRN-021, JRN-022 | Separate assertion, inference, assessed result and verified proof? |
| GSCR-021 | Evidence share preview and access grant | Person | JRN-006, JRN-020 | Who sees what, for what purpose, until when and how is access revoked? |
| GSCR-022 | Evidence dispute / correction / revocation | Person, issuer, reviewer | JRN-021 | Preserve source history while correcting derived displays and recipients? |
| GSCR-023 | Credential wallet and issuer view | Holder, issuer | JRN-019, JRN-020 | Status, expiry, signature, issuer authority and portability profile? |
| GSCR-024 | Portfolio builder / import review | Person | JRN-022 | Ownership, licenses, duplicates, external source and hidden metadata? |
| GSCR-025 | Opportunity listing and quality detail | Candidate | JRN-024 | Employer validation, pay range, accessibility, reporting and expiry? |
| GSCR-026 | Employer verification and representative authority | Employer, verification analyst | JRN-025, JRN-032 | Entity types, fraud flags, correction and restricted states? |
| GSCR-027 | Requisition/job creation and approval | Recruiter, hiring manager | JRN-026 | Required fields, pay transparency, policy and multi-party approval? |
| GSCR-028 | Candidate application workspace | Candidate | JRN-027 | Draft, submit, withdraw, consent, duplicate application and receipt? |
| GSCR-029 | Employer pipeline and evidence packet | Recruiter, hiring manager | JRN-027, JRN-028 | Data minimization, evidence expiry, search filters and audit? |
| GSCR-030 | Interview scheduling and interview handoff | Candidate, interviewer | JRN-028 | Accessibility, time-zone conflict, reschedule, outage and recording policy? |
| GSCR-031 | Interview scorecard / decision review | Interviewer, hiring manager | JRN-028, JRN-030 | Calibration, conflicts, human decision and appeal boundaries? |
| GSCR-032 | Offer and onboarding handoff | Candidate, employer | JRN-029 | Negotiation, documents, expiry and external HRIS handoff? |
| GSCR-033 | Organization setup / verification workspace | Owner, admin | JRN-025, JRN-032 | Legal entity hierarchy, domain proof, policy and billing authority? |
| GSCR-034 | Membership, roles and context switch | Owner, admin, member | JRN-005, JRN-033 | Delegation, temporary grants, leave, last owner and stale context? |
| GSCR-035 | Institution cohort / placement workspace | Placement officer, faculty | JRN-034 | Roster mismatch, student notice, legal basis and data export? |
| GSCR-036 | Workforce skills and internal mobility | Employee, manager, L&D admin | JRN-035 | Employee control, manager visibility and career privacy? |
| GSCR-037 | Expert content / service workspace | Instructor, mentor, reviewer | JRN-013, JRN-036, JRN-037 | Qualifications, rights, cancellations, quality and payout? |
| GSCR-038 | Commerce plan, quote and order | Buyer, billing admin | JRN-040, JRN-041 | Price version, tax, renewal, cancellation and entitlement timing? |
| GSCR-039 | Payment / refund / payout status | Buyer, seller, finance | JRN-041, JRN-042 | Pending, partial refund, chargeback, hold and reconciliation exception? |
| GSCR-040 | Trust report intake and safety controls | Reporter, subject | JRN-044, JRN-045 | Anonymous reports, blocking, urgency and reporter protection? |
| GSCR-041 | Trust case / appeal workbench | Moderator, investigator, appeal reviewer | JRN-044–046 | Separation of duties, evidence integrity, reason and remedy? |
| GSCR-042 | Support centre and case detail | Any user, support | JRN-007, JRN-008, JRN-043, JRN-046 | What is safe to disclose and how to request human support? |
| GSCR-043 | Data rights request centre | Person, privacy operations | JRN-007, JRN-009 | Export format, deletion hold, processor propagation and proof? |
| GSCR-044 | Integration and developer portal | Partner, developer | JRN-039, JRN-048 | App scopes, sandbox, key rotation, webhook replay, outage and exit? |
| GSCR-045 | Analytics and experiment workspace | Analyst, administrator | JRN-049 | Small-cell privacy, permission, metric definition and stop rules? |
| GSCR-046 | Platform operations / incident workspace | On-call, platform admin | JRN-047, JRN-050 | Degraded mode, incident comms, approvals, restore and postmortem? |

## 3. Global overlay and transient-surface discovery

Inventory the following interactions across applicable screens. This is not a count of overlays in the existing product.

- Confirmation dialogs for delete, revoke, submit, publish, withdraw, close, cancel, refund and payout.
- Consent and purpose sheets, including recipient/audience previews.
- Context-switch warning, organization selection and stale-grant denial.
- Step-up authentication, recovery challenge and suspicious-session notices.
- File import, upload, virus scan, processing and mapping review.
- Search/filter panels, saved searches and explainability popovers.
- Schedule picker, time-zone and accessibility accommodation dialogs.
- Rubric review, reviewer conflict declaration and appeal intake.
- Payment authentication, order review, failed/pending payment and refund status.
- Report intake, block/mute controls, evidence attachment and case status.
- AI source panel, uncertainty explanation, correction and opt-out controls.
- Integration scope consent, key display-once, webhook retry and provider outage banners.
- Toasts, inline field errors, banners, empty states, skeleton/loading, offline and notification centre.

For each overlay specify focus handling/restoration, Escape/outside-click behavior, keyboard navigation, announcements, responsive treatment, destructive-action confirmation and state after dismissal.

## 4. Cross-screen state matrix

| State family | Minimum questions |
|---|---|
| Initial/loading | Is skeleton, progress or delayed-result explanation needed? |
| Empty | Is the reason first use, no access, no data, no result or expired? |
| Partial | Which sections are available and which provider failed? |
| Success | What persisted, where can it be found and what happens next? |
| Validation error | Which field, rule, corrective action and focus target? |
| System error | Is retry safe; was the action committed? |
| Offline/degraded | Can a draft be preserved and resumed? |
| Unauthorized | Does refusal avoid leaking record existence? |
| Consent denied/withdrawn | What is blocked, what remains available and how to change later? |
| Entitlement limit | What limit applies and what non-paid alternative exists? |
| Moderated/restricted | What was limited, why, duration and appeal route? |
| Expired/revoked | Is historical evidence preserved and non-current? |
| Conflict/stale | How are competing versions shown and resolved safely? |
| Recovery | Can the user retry, resume, cancel, export or contact support? |
| Terminal | Is the end state clear and are remaining actions defined? |

## 5. Screen acceptance gate

A screen is SPECIFIED only when all applicable fields in [Experience Navigation and Context](./EXPERIENCE_NAVIGATION_AND_CONTEXT.md) are complete and it is traceable to canonical journeys, actor/context/permission/purpose, requirement and business-rule IDs, data owner and external dependencies, per-control action IDs, acceptance criteria and tests, accessibility/localization evidence, and failure/denied/pending/recovery/terminal states.

This register does not assert that all candidate surfaces are necessary, that the count is final, or that the existing screen corpus covers these journeys. Discovery and owner scope review determine the canonical inventory.
