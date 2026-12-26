# Roles and Screen Inventory — Wedge (PROPOSED)

**Tier key:** *Full spec now* = detailed flow, states, and interaction
contracts in Batch 2. *Outline* = purpose, entry/exit, key states only,
pending an open decision. *Deferred* = excluded from the wedge; recorded
only to prevent silent reintroduction. Modals/drawers get their own ID only
when workflow-bearing (CAN-006, EMP-007); confirmation dialogs and
empty/loading/error states are states of their parent screen.

## 1. Role inventory

| Role | Type | Justification | Entry | Landing | Can | Cannot |
|---|---|---|---|---|---|---|
| Visitor | Transient, no account | Auth flow starts pre-account; defines entry and dead-link states | Public entry | AUTH-001 | View public pages, register, log in, accept invite | View any candidate evidence |
| Candidate | Account, 18+ | Owns the evidence; wedge exists to prove claims and control disclosure | Self-registration + age attestation | CAN-002 | Create/edit evidence, submit for verification, grant/revoke per-section consent, apply, appeal, export, delete | Buy/expedite verification; edit a checked claim without voiding the check; see other candidates |
| Employer member | Account, invited | Hiring reviewers who must answer applicants; least privilege vs org admin | Invite from employer admin | EMP-002 | Manage assigned roles, view consented packets for those roles, answer with named reasons | Browse/search candidates; view unconsented sections; invite team; silently reject |
| Employer admin | Account, org owner | Creates org, passes vetting, owns team access and answer accountability | Self-registration + vetting | EMP-002 | Member rights + team/invites, org settings, packet-access audit log | View packets before vetting passes; access data beyond applications to their roles |
| Verifier | Account, invited, independence-bound | Credibility requires separation from candidate and employer, with conflict controls; never a paid tier | Invite only; COI declaration before case access | VER-001 | Work assigned cases, check sources, request information, record decisions with reason codes, recuse | Verify own/connected persons; be paid per positive outcome; contact candidates outside case record; see application outcomes |
| Platform admin | Account, internal, least-privilege | Employer vetting, appeals, audit, micro-cluster config need an accountable operator | Invite only, MFA-gated (OD-UF-01) | ADM-001 | Vet employers, suspend/restore, adjudicate appeals, review audit logs | Edit evidence or verification decisions directly; view packets without logged reason |
| Platform support | Account, internal, narrower | Day-to-day help must not require full admin rights | Invite only | ADM-003 | Support cases, guide account recovery | Vet employers, adjudicate appeals, suspend, view evidence by default |
| System | Automated actor | Expiry, reminders, receipts, audit must be attributable | n/a | n/a | Notify, expire shares, escalate overdue answers, write audit records | Make verification, hiring, or consent decisions |

### Excluded / deferred roles

| Role | Disposition | Reason |
|---|---|---|
| Student | Excluded | Adults-only wedge; "student" implies minors and an LMS. The person is a *candidate*. |
| Instructor / creator | Deferred, gated | No courses in wedge; adding instructors reopens the marketplace pivot (needs explicit SSOT revocation). |
| Institution / college / placement cell | Deferred, gated | Consent-coercion risk (institution sharing for a candidate); unvalidated. |
| Evidence issuer / referee as account holder | Deferred | Verifiers contact sources within the case record in the wedge. |
| Public candidate browser / data buyer | Excluded | Incompatible with per-section consent; no browsing pool (EMP-010). |

## 2. Platform overview (Level 1)

```mermaid
flowchart TD
    V([Visitor]) --> AUTH001[AUTH-001 Entry]
    AUTH001 -->|New candidate| CAN001[CAN-001 Onboarding + 18+ gate]
    AUTH001 -->|New employer admin| EMP001[EMP-001 Org onboarding + vetting]
    AUTH001 -->|Invited member/verifier/admin| AUTH006[AUTH-006 Invite acceptance]
    AUTH001 -->|Returning user| AUTH003[AUTH-003 Login]
    CAN001 --> CAN002[CAN-002 Candidate home]
    CAN002 --> CAN003[CAN-003 Evidence portfolio]
    CAN003 --> CAN006[CAN-006 Submit for verification]
    CAN006 --> VER001[VER-001 Verifier queue]
    VER001 --> VER003[VER-003 Decision]
    VER003 -->|Level labelled, candidate notified| CAN005[CAN-005 Evidence detail]
    CAN002 --> CAN007[CAN-007 Share builder + preview]
    CAN007 --> CAN010[CAN-010 Apply with consented packet]
    CAN010 --> EMP005[EMP-005 Applicants queue]
    EMP001 -->|Vetting passes ADM-002| EMP002[EMP-002 Employer home]
    EMP002 --> EMP004[EMP-004 Roles]
    EMP004 --> EMP005
    EMP005 --> EMP006[EMP-006 Applicant packet]
    EMP006 --> EMP007[EMP-007 Answer applicant]
    EMP007 -->|Named decision + reason| CAN012[CAN-012 Application detail]
    EMP007 -->|Deadline missed| OVERDUE[EMPLOYER_OVERDUE state<br/>candidate notified, consequence applies]
    OVERDUE --> EMP007
    CAN002 --> SYS001[SYS-001 Notifications]
    EMP002 --> SYS001
    VER001 --> SYS001
    ADM001[ADM-001 Operations home] --> ADM002[ADM-002 Employer vetting]
    ADM001 --> ADM004[ADM-004 Appeals + QA]
    CAN005 -->|Appeal| ADM004
```

## 3. Screen inventory — 44 screens

### AUTH — Authentication and account entry (8)

| ID | Screen | Role | Purpose | Tier |
|---|---|---|---|---|
| AUTH-001 | Public landing & role entry | Visitor | Explain wedge, route candidate vs employer | Full spec now |
| AUTH-002 | Registration | Visitor → Candidate / Employer admin | Account creation with role branch | Full spec now |
| AUTH-003 | Login | All | Credentials, failure handling, role redirect | Full spec now |
| AUTH-004 | Email verification | Candidate / Employer admin | Pending, resend, expired, verified states | Full spec now |
| AUTH-005 | Password reset | All | Request link, set password, invalidate sessions | Full spec now |
| AUTH-006 | Invitation acceptance | Member / Verifier / Admin / Support | Accept invite, set credentials, land in context | Full spec now |
| AUTH-007 | MFA enrolment & step-up | Employer / Verifier / Admin / Support | Second factor for privileged roles | Outline (OD-UF-01) |
| AUTH-008 | Session expired, locked & recovery | All | Re-authentication without data loss | Outline (OD-UF-01) |

### CAN — Candidate (13)

| ID | Screen | Purpose | Tier |
|---|---|---|---|
| CAN-001 | Onboarding, eligibility & 18+ attestation | Age/eligibility gate before evidence creation | Full spec now |
| CAN-002 | Candidate home | Next actions only — no score, percentage, or rank | Full spec now |
| CAN-003 | Evidence portfolio | Items by state: draft, self-reported, checked, returned, withdrawn | Full spec now |
| CAN-004 | Add / edit evidence draft | Claim, source, supporting material | Full spec now |
| CAN-005 | Evidence detail & verification status | Checked wording, RFI response, correction/appeal entry | Full spec now |
| CAN-006 | Submit for verification | Attestation; states verification cannot be bought/expedited | Full spec now |
| CAN-007 | Share builder & employer-view preview | Per-section consent (default off), exact preview | Full spec now |
| CAN-008 | Shares & consent receipts | Active/expired/revoked shares, one-action revoke | Full spec now |
| CAN-009 | Opportunities in micro-cluster | Roles from vetted employers only | Outline (OD-UF-08) |
| CAN-010 | Opportunity detail & apply | Apply via consented packet (CAN-007) | Full spec now |
| CAN-011 | My applications | States incl. "awaiting answer" with elapsed time | Full spec now |
| CAN-012 | Application detail & employer answer | Advance or named reason; no silent closure | Full spec now |
| CAN-013 | Profile, privacy, export & deletion | Portable export; deletion and its limits | Full spec now |

### EMP — Employer (10)

| ID | Screen | Purpose | Tier |
|---|---|---|---|
| EMP-001 | Organisation onboarding & vetting status | No packet access until vetting passes | Full spec now |
| EMP-002 | Employer home & answer-due queue | Unanswered applicants first, aged | Full spec now |
| EMP-003 | Roles list | Draft/open/paused/closed with unanswered counts | Full spec now |
| EMP-004 | Create / edit / close role | Closing requires answering all open applicants | Full spec now |
| EMP-005 | Applicants queue | Ordered by waiting time; no score/ranking | Full spec now |
| EMP-006 | Applicant packet | Consented sections only, receipt ref, access log | Full spec now |
| EMP-007 | Answer applicant | Advance, or not-progressing with mandatory named reason | Full spec now |
| EMP-008 | Team, invitations, settings, access audit | Who can see packets, and who did | Full spec now |
| EMP-009 | Pilot agreement & billing | In-pilot payment test; never per verification/outcome | Outline (OD-UF-09) |
| EMP-010 | Candidate search / browse pool | **Does not exist in wedge**; recorded against reintroduction | Deferred |

### VER — Verifier (4) · ADM — Platform (5) · SYS — Shared (4)

| ID | Screen | Purpose | Tier |
|---|---|---|---|
| VER-001 | Verification queue | Assigned cases only, COI gate before opening | Full spec now |
| VER-002 | Case detail & source-check workspace | Claim, material, source record, RFI thread | Full spec now |
| VER-003 | Decision workflow | Verify / request info / cannot-verify, reason codes | Full spec now |
| VER-004 | My decisions, QA & recusal history | Past decisions, QA outcomes | Outline (OD-UF-04) |
| ADM-001 | Operations home | Vetting backlog, overdue answers, appeals, abuse | Outline |
| ADM-002 | Employer vetting & org management | Approve/reject/suspend; gate to packet access | Full spec now |
| ADM-003 | Account & support case management | Help cases, recovery assistance | Full spec now |
| ADM-004 | Abuse, appeals & verification QA | Adjudicator ≠ original verifier | Full spec now |
| ADM-005 | Audit log & micro-cluster configuration | Access review, eligibility parameters | Outline (OD-UF-15) |
| SYS-001 | Notifications inbox | Verification events, RFIs, answers, reminders | Full spec now |
| SYS-002 | Help & support request | Creates ADM-003 case | Outline |
| SYS-003 | Permission denied / not found / error | Safe failures leaking no other users' data | Full spec now |
| SYS-004 | Share link invalid/expired/revoked | Proves revocation and expiry work | Full spec now |

**Coverage count:** 44 screens — 35 full spec now, 8 outline, 1 deferred.
This is an inventory, not completion evidence; no screen counts as documented
until its Batch 2 flow passes the branch/destination checks in file 04.
