# TalentSphere — PRD.md v6.0

## Purpose

Product and business requirements. This document does not redefine technical implementation details; it points to `SSOT.md` for canonical system rules.

## 1. Product Definition

TalentSphere is a PWA-first Career Operating System centered on a Talent Graph and Evidence Graph. Its purpose is to connect career goals, learning, proof, verification, opportunities, hiring and outcomes.

### North-star loop

```text
GOAL → GAP → LEARN → PRACTICE → PROVE → VERIFY
→ DISCOVER → MATCH → APPLY → INTERVIEW → OUTCOME
→ NEW EVIDENCE → NEXT ACTION
```

## 2. Problem

Career information is fragmented across profiles, learning systems, job boards, assessments, portfolios, networking tools and employer workflows. Users repeatedly translate the same experience into claims without a unified evidence trail.

TalentSphere is designed to reduce that fragmentation by treating evidence and outcomes as first-class objects.

## 3. Target Users

Candidate/learner, career switcher, professional, recruiter, hiring manager, employer admin, instructor/course author, institution admin/faculty, mentor/expert, moderator, verification operator, support, finance and platform admin.

## 4. Core Jobs-to-be-Done

### Candidate
- Understand readiness for a goal.
- Identify gaps.
- Learn what matters.
- Produce evidence.
- Discover relevant opportunities.
- Apply with stronger proof.
- Learn from outcomes.

### Recruiter
- Find candidates using relevant capability/evidence signals.
- Understand why a candidate matches.
- Communicate, interview and decide efficiently.
- Preserve auditable hiring workflow.

### Instructor
- Deliver learning.
- Assess progress.
- Generate trustworthy achievement evidence.

### Institution
- Manage cohorts and permissions.
- Connect learning outcomes to employability.
- Preserve learner privacy and lifecycle.

## 5. Product Value Proposition

The strongest product promise is not “more features.” It is **a coherent evidence-backed career loop** where every meaningful action can improve future career decisions.

## 6. Goals

1. Create a trusted career identity.
2. Turn activity into attributable evidence.
3. Connect learning to opportunities.
4. Improve the quality and explainability of matching.
5. Close the feedback loop from application outcomes to future action.
6. Preserve privacy and human control.

## 7. Non-goals

- General social-media clone.
- General HR/payroll suite.
- Autonomous hiring engine.
- Guaranteed jobs or salary outcomes.
- General non-career services marketplace.
- Hardware/OS platform.
- Mandatory dependency on LinkedIn/Udemy/Coursera/Glassdoor/HackerRank.

## 8. GA Scope

GA requires the platform foundations plus a complete trusted career loop. The 173-feature portfolio is not a requirement to ship all 173 features before validating the core product.

### GA release path

```text
Identity
→ Profile + Goals
→ Skills + Evidence
→ Learning
→ Assessment/Practice
→ Portfolio/Proof
→ Jobs
→ Applications
→ Recruiter Review
→ Communication
→ Outcome
→ Career Graph
```

### Release-scope rules

The path above describes the intended core loop; it is not a claim that every step is currently implemented or approved for a release. Each release must have an explicit, owner-approved set of feature IDs and journey IDs. **Current state:** this PRD defines the core-loop path but does not yet contain an owner-ratified feature-ID/journey-ID membership list for GA. Therefore, no feature is declared GA by this document until that list is approved and recorded here. The 173-feature portfolio is an inventory, not an implicit GA commitment. The unratified blueprint is not authority to add scope.

| Release classification | Meaning |
| --- | --- |
| `GA` | Explicitly approved for the named general-availability release; all release gates apply. |
| `NEXT` | Approved for the next delivery increment, but not part of the current release. |
| `LATER` | Retained in the product portfolio without a committed release. |
| `DEFERRED` | Deliberately excluded until its stated dependency or decision is resolved. |
| `OUT_OF_SCOPE` | Not admitted to the product/release scope. |

These classifications describe release membership, not implementation or verification status. Do not infer release membership from a feature's priority, architecture tier, presence in a registry, screen specification, API route, or generated graph. An item with no explicit release decision is not in the committed release.

Record scope changes and their rationale in the existing product decision record and implementation tracker. A scope change must identify affected feature/journey IDs, dependencies, user outcomes, acceptance criteria, data/security/privacy implications and operational impact. Do not silently promote a proposed, parked, partial or unratified capability into GA.

### Stabilization mode: freeze scope before expansion (owner direction, 2026-12-20)

**Operating decision: stabilize before expanding.** Until an owner-approved release list identifies the exact feature IDs and journey IDs in PRD §8, the default work mode is stabilization, not feature expansion. Authorized work includes correcting defects, closing security/privacy gaps, proving persistence for release-scoped capabilities, completing existing critical journeys, improving reliability/accessibility/observability, and producing release evidence. New capability work outside an approved ID list is deferred unless the owner records a specific scope decision.

The following capability groups are **candidate classifications**, not release membership and not a substitute for feature/journey ID mapping:

| Candidate class | Capability groups from the owner direction | Release rule |
| --- | --- | --- |
| **A. Launch-critical candidates** | Registration, login, logout and account recovery; candidate profiles and verified work history; recruiter/organization onboarding; job creation and management; job discovery and applications; application tracking and communication; admin moderation; notifications; privacy and security controls. | Candidate for the first reliable user experience. Every included capability still needs a mapped feature ID, journey ID, implementation evidence and acceptance tests. |
| **B. Differentiating candidates** | Verified skills, referee verification, professional trust graph, technical interviews and candidate reputation. | Do not promote automatically into the first release. Require explicit scope approval plus approved trust/scoring rules and real execution evidence where relevant. |
| **C. Deferred candidates** | Capabilities that do not directly support the first complete and reliable candidate-to-recruiter experience. | Keep in the portfolio; do not remove or silently implement. Use the existing DEFERRED or LATER release classifications and record the decision. |

**No feature-name-only scope decisions.** The exact list must be reconciled against FEATURE_REGISTRY, JOURNEY_REGISTRY, the current route/screen implementation, durability declarations, acceptance criteria, security/privacy requirements and tests. In particular, J-02, J-03 and J-04 are target journeys with documented partial coverage; their names do not prove completion. The owner-approved feature-ID/journey-ID membership list is still absent, so this classification does not declare anything GA. The provisional mapping and owner decision checklist are in [STABILIZATION_WORK_PACKAGES.md §3](STABILIZATION_WORK_PACKAGES.md#3-wp-02--candidate-release-scope-reconciliation-proposal); this packet is non-authoritative until the founder records exact release classifications here.

**Decisions already recorded (do not reopen without new evidence):**
- Fastify and PostgreSQL are the architecture of record (ADR-017 ratifies ADR-015); the populated-database rehearsal for migration 00043 remains outstanding (T-003).
- Brevo is the selected transactional-email provider (ADR-018); account, sender-domain DNS, credentials and staging delivery evidence remain owner steps (T-001).
- Erasure uses a 14-day cancellation window and completion within 30 days of the request (ADR-024); the scheduled executor is recorded as built in ADR-044, while counsel review, published legal text and monitored privacy/security contacts remain outstanding (T-002).
- Oracle staging, one API replica, nightly backups and a monthly restore drill are the selected operating direction (ADR-025); initial staging deployment and the first restore drill remain outstanding (T-004).
- The launch business model is free-only (ADR-027); paid checkout is not a launch dependency and must not be simulated as available.
- Self-hosted Judge0 CE is the selected code-execution direction (ADR-021); the isolated runner host and adapter remain outstanding. Scoring must remain unavailable until a real isolated executor is provisioned and verified. Referee/trust-score semantics remain owner-gated where ADR-021 says so.

A stabilization review must report each remaining item as implemented, verified, blocked, deferred or owner-gated. A green CI run is not a production-readiness decision. The release acceptance evidence is controlled by [OPERATIONS.md §8](../quality/OPERATIONS.md#8-release).



### Release decision record — stabilization baseline (2026-12-20)

**Decision status: NOT YET RATIFIED.** This section records the proposed reconciliation work, not an approved GA membership list. No feature or journey is promoted to `GA` by this record. Owner approval is still required after the source, UI, persistence, authorization, tests and operational dependencies have been reconciled.

| Candidate journey | Existing registry identity | Current evidence and known limitations | Scope decision |
| --- | --- | --- | --- |
| Candidate identity and profile | F-01 (Authentication & Session), F-12 (Profile Management); candidate journeys J-02 and J-04 (relationship must be confirmed against journey contracts). | Registration/profile paths exist, but this table does not certify account lifecycle, profile completeness, data export/erasure or complete restart behavior. | **PENDING OWNER DECISION** |
| Evidence and work-history verification | F-94 (Verified Work History & References), F-96 (Skill Evidence & Digital Credentials); candidate journey relation J-01. | Evidence/verification and work-history records exist in the product portfolio; trust/referee semantics remain owner-gated where ADR-021 applies. | **PENDING OWNER DECISION** |
| Job discovery and application | J-02; candidate feature candidates include F-04, F-25 and F-36. | J-02 has a documented target journey but remains partial: profile-completeness gate is absent; draft ordering residual GAP-267; re-application policy conflict GAP-290. | **PENDING OWNER DECISION** |
| Recruiter job and hiring workflow | J-03 and J-04; registry candidates include F-05 and F-06. | J-03/J-04 are partial; organization member web flow is absent; job-close behavior OBS-5 remains unresolved; role/ownership route matrix GAP-261 remains open. | **PENDING OWNER DECISION** |
| Candidate/recruiter communication | F-14 (Notification Center); candidate journey J-02 and recruiter journey J-03 are target references, with exact communication-feature coverage still requiring reconciliation. | In-app notifications are distinct from transactional email. Brevo provider account, sender-domain DNS, secrets and real delivery remain owner steps (T-001). | **PENDING OWNER DECISION** |
| Admin moderation and privacy controls | Feature candidates must be mapped from the canonical registry and linked to applicable journeys/rules. | Admin journey and cross-tenant acceptance are not verified for release; legal publication and monitored privacy/security contacts remain owner steps (T-002). | **PENDING OWNER DECISION** |

The identifiers in the second column are existing registry references only; they do not constitute the final included list. Do not convert this table into a GA decision without a recorded owner approval that names the release, exact feature IDs, exact journey IDs, dependencies, excluded/parked items, acceptance criteria, evidence and operational/legal prerequisites.

**Current release posture:** stabilization-only. Existing T-001 through T-004 owner dependencies, T-085/GAP-263 repository enforcement, T-003 populated migration rehearsal, T-004 staging/recovery, T-002 privacy/legal actions, and the partial J-02/J-03/J-04 journeys remain explicit release blockers or owner-gated decisions. A passing CI run does not change these statuses.

### Release planning hierarchy

Use this practical delivery hierarchy:

`Product → Domain → Capability → Feature → User story / use case → Acceptance criteria → Engineering task`.

Use the architecture knowledge graph's deeper subfeature/micro-feature/nano-feature levels as decomposition and traceability metadata where they add value; do not require a separate backlog item for every field, control, validation or error branch. Cross-cutting journeys, rules, screens, data, APIs, NFRs and tests are linked to features rather than forced into a single-parent delivery tree.

## 9. Product Metrics

### Primary
**Verifiable Career Progress**

### Supporting
- activation;
- goal creation;
- skill coverage;
- evidence creation;
- verified evidence;
- learning completion;
- assessment improvement;
- qualified applications;
- interviews;
- offers;
- hires;
- outcome feedback;
- retention.

### Business
- paid conversion;
- recurring revenue;
- gross margin;
- infrastructure cost;
- AI cost by capability;
- enterprise expansion;
- support burden.

## 10. Product Rules

- Evidence is stronger than unsupported self-claims.
- Matching is explainable.
- AI is governed.
- Assessment AI restrictions are enforceable server-side.
- Free users do not create unplanned paid AI cost.
- Privacy is purpose-bound.
- Popularity is not professional credibility.
- Anomalies require review, not automatic guilt.

## 11. Feature Portfolio

The canonical 173-feature register and status/dependency metadata live in `FEATURE_REGISTRY.md`. Feature-specific implementation contracts live with the feature/domain artifacts.

## 12. Product Acceptance

A product increment is accepted only when the user outcome, journey, security/privacy constraints, accessibility behavior, operational readiness and measurable acceptance criteria are satisfied. Release go/no-go evidence is recorded in [OPERATIONS.md §8](../quality/OPERATIONS.md#8-release); implementation, verification and release approval remain separate statuses.
