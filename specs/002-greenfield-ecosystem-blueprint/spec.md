# TalentSphere — Greenfield Ecosystem Product Blueprint

**Document ID:** DOC-PROD-002  
**Status:** PROPOSED — owner acceptance required  
**Version:** 0.1  
**Date:** 2026-12-26  
**Scope:** Greenfield product intent, ecosystem boundaries, actor model, domain architecture, cross-domain outcomes and decision gates  
**Authority:** This proposal does not supersede [SSOT.md](../../SSOT.md), the approved owner decisions, or the current canonical domain documents until the project owner accepts the relevant decisions.

## 1. Executive product thesis

TalentSphere should become an **evidence-centred learning-to-work platform and talent infrastructure layer**. It should help a person discover a direction, build capability, demonstrate it through attributable evidence, carry that evidence across contexts, and use it to access opportunities. It should help an organization define capability needs, develop people, identify relevant talent, make accountable decisions and measure outcomes.

The product is not intended to become a clone of every LMS, content marketplace, social network, ATS, HRIS, payroll system, freelance escrow provider, video platform or payment processor. It should own the connected evidence and opportunity workflows that create differentiation, and integrate mature commodity capabilities where ownership would add cost or risk without improving the core outcome.

**Core product loop**

`Intent → Skill/role gap → Learning and practice → Demonstrated work → Evidence review → Portable profile → Opportunity → Human decision → Work/learning outcome → New evidence`

Every proposed capability must improve a step in this loop, make it safer, or make it operable and commercially sustainable. Capabilities that do none of those things require a separate business case or should be rejected.

## 2. The user and buyer problems to prove

The following are hypotheses, not validated research findings:

- **HYP-001 — fragmented proof:** people repeat claims across courses, portfolios, assessments and applications; employers cannot efficiently interpret their provenance.
- **HYP-002 — weak learning-to-work connection:** course completion does not reliably show task competence or lead to an opportunity.
- **HYP-003 — costly early-career assessment:** small and mid-sized employers struggle to evaluate candidates beyond résumé proxies.
- **HYP-004 — institutional outcome fragmentation:** institutions lack a consistent, consent-respecting way to connect learning activity, capability and employment outcomes.
- **HYP-005 — talent mobility friction:** employers lack a shared, current picture of skills and internal opportunities.
- **HYP-006 — opportunity trust deficit:** learners and candidates need clearer signals about employers, jobs, paid work, credential issuers and commercial terms.

No hypothesis becomes a market fact because it appears in this document. The research plan in [research.md](./research.md) defines the validation required.

## 3. Intended outcomes

| ID        | Outcome                                                                                              | Primary beneficiary     | Evidence of success                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| TS-OUT-01 | A person can maintain a source-labelled, current and portable record of skills and work              | Individual              | Provenance, correction, export and consent tests pass; people can explain what each evidence item means |
| TS-OUT-02 | A person can turn a career goal into an actionable learning/practice plan                            | Learner / professional  | Gap-to-action completion and demonstrated capability change, not just content consumption               |
| TS-OUT-03 | An employer can identify and evaluate relevant candidates using attributable evidence                | Employer and candidate  | Human reviewers can trace every material signal; candidate receives accurate status and appeal route    |
| TS-OUT-04 | An institution can support learners and report outcomes without taking ownership of personal records | Institution and learner | Data minimization, scoped access, cohort outcome and learner control acceptance tests                   |
| TS-OUT-05 | An organization can develop and redeploy talent against changing skill needs                         | Employer and employee   | Skill demand, pathways, internal opportunities and workforce analytics are linked                       |
| TS-OUT-06 | Experts and creators can publish useful work under transparent rights and economics                  | Instructor / creator    | Content provenance, licensing, quality, settlement and complaint controls                               |
| TS-OUT-07 | The platform can prevent, detect, investigate and remedy abuse                                       | Every participant       | Measurable detection, response, appeals, audit and incident exercises                                   |
| TS-OUT-08 | The business can operate sustainably without selling access to jobs, private data or credibility     | Owner and customers     | Validated willingness to pay, gross contribution by stream, cost-to-serve and trust guardrails          |

## 4. Product principles and non-negotiable invariants

1. **Person-controlled record:** organization membership never transfers ownership of a person's identity, evidence or personal data.
2. **Provenance before persuasion:** claims show source, date, method, scope, status and limitations.
3. **Evidence is not inference:** declared, inferred, observed, assessed and independently verified signals remain distinct.
4. **Human accountability:** consequential decisions about admission, hiring, discipline, funding or access remain accountable to an identifiable human decision-maker.
5. **No universal human score:** no single opaque score represents a person's value or determines their opportunity.
6. **No paid credibility:** payment cannot buy verification, a better evidence level, hidden ranking advantage or favourable assessment.
7. **Purpose-bound data use:** purpose, lawful basis, notice, consent where applicable, scope and retention travel with the operation.
8. **One active authority context:** personal and organization authority do not merge implicitly.
9. **Accessible by design:** accessibility is a product requirement, not a final visual audit.
10. **Portable by design:** export, correction, revocation and interoperable exchange are first-class lifecycles.
11. **Reversible by default:** purchases, role changes, integrations, recommendations and AI-assisted actions have understandable cancellation or recovery paths where possible.
12. **Safety is not a paid tier:** reporting, blocking, appeals, privacy controls and core account recovery are not premium entitlements.

## 5. Strategic product boundary

### 5.1 Own and differentiate

TalentSphere should own the following capabilities because their connection is the central product proposition:

- Person identity, personal context, consent, evidence ownership and data rights.
- A provenance-aware evidence ledger and skill context.
- Evidence-to-role/skill mapping and explainable career gap planning.
- Work samples, practical assessment records, credential lifecycle and revocation.
- Person-controlled profile, portfolio, sharing and portable proof.
- Opportunity quality, candidate-facing application status and accountable hiring workflow.
- Organization membership, scoped permissions, auditable decisions and trust controls.
- Cross-domain outcome analytics built from consented and purpose-limited data.

### 5.2 Build selectively

Build only where a capability is required to make the core loop work or where it creates a differentiated workflow:

- A curated set of learning paths, practice tasks, projects and assessments.
- Instructor/mentor tools for structured content, cohort delivery and feedback.
- Lightweight employer and institution workspaces.
- Evidence-backed projects and work simulations.
- Moderation, appeals, case management and platform operations.
- AI-assisted discovery, tutoring, feedback and workflow preparation under strict controls.

### 5.3 Integrate rather than recreate

Prefer provider-neutral integrations for commodity or regulated infrastructure, subject to due diligence:

- Identity proofing and authentication factors.
- Payment processing, tax computation, payout rails and dispute networks.
- Video meetings, calendars, email, SMS and push delivery.
- Cloud media storage, transcoding and content delivery.
- Code execution sandboxes and specialized assessment environments.
- General-purpose course libraries and licensed content catalogues.
- HRIS, HCM, ATS, SIS, LMS, CRM, payroll and document-signing systems.
- Analytics destinations, data warehouses and business intelligence tools.
- AI model providers, with data and safety controls.
- Anti-fraud, sanctions and business verification sources where lawful.

No provider is selected by this proposal.

### 5.4 Defer until a demonstrated business case exists

- A massive open-ended consumer course marketplace.
- A general-purpose social network optimized for engagement.
- A complete HRIS, payroll or workforce-management suite.
- A full enterprise ATS/HCM replacement.
- A platform-owned video conferencing stack.
- A general gig marketplace with custody of project funds.
- Venture capital, lending, investment solicitation or securities transactions.
- Under-18 social or recruitment experiences before independent safeguarding and legal approval.
- Biometric or invasive proctoring as a default assessment model.
- Broad job-board expansion without employer quality and demand density.

### 5.5 Reject

- Pay-to-apply, paid candidate ranking or selling access to private candidate records.
- Buying a verified status, credential strength, assessment result or review outcome.
- Hidden automated rejection or unexplained candidate/person scores.
- Sale of personal evidence, private messages or behavioural profiles.
- Fake jobs, fake organizations, fabricated reviews, undisclosed sponsored outcomes or deceptive placement guarantees.
- Engagement mechanics that encourage spam, harassment, compulsive use or unnecessary exposure of personal data.

## 6. Ecosystem domain map

The domain map is a discovery model, not a promise to build every domain as a separate service. Detailed capability classification is in [ECOSYSTEM_CAPABILITY_MAP.md](../../docs/01-product/ECOSYSTEM_CAPABILITY_MAP.md).

| Domain family          | Required capability groups                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Person foundation      | Identity, account lifecycle, consent, privacy, profile, preferences, context switching                           |
| Evidence foundation    | Skills taxonomy, evidence ledger, verification, correction, dispute, credential wallet, portable credentials     |
| Learn and practise     | Learning discovery, LMS/course orchestration, authoring, cohorts, practice, assignments, assessment, simulations |
| Build and demonstrate  | Projects, work samples, portfolio, collaboration, peer review, contribution attribution                          |
| Career and opportunity | Career planning, opportunity discovery, job/internship, application, interview, offer, onboarding, mobility      |
| Organization ecosystem | Employer, institution, provider, community, partner, tenant and delegated administration                         |
| Workforce development  | Skills demand, capability planning, learning programmes, internal mobility, outcome reporting                    |
| Expert economy         | Instructor, mentor, reviewer, creator, consultant and freelance capability; marketplace gates apply              |
| Trust and support      | Verification, fraud controls, content/job quality, moderation, disputes, appeals, customer support               |
| Commerce               | Plans, entitlements, orders, invoices, refunds, settlement, payouts, tax and reconciliation                      |
| Intelligence           | Search, matching, recommendations, analytics, experimentation, AI assistance and governance                      |
| Platform foundation    | Integrations, developer platform, notifications, audit, policy, localization, accessibility, operations          |

## 7. User and organization model

The product must distinguish **person**, **account**, **persona**, **capability**, **role**, **permission**, **organization**, **membership**, **acting context**, **subscription**, **entitlement**, **verification status** and **account status**. These are not interchangeable.

A person can be a learner, mentor, employee, recruiter, creator and candidate at different times. A capability describes an eligible product function; a role is a scoped grant in one context; a permission is an action-level authorization. Subscription entitlements control paid limits and never create authority over another person's data.

The complete proposed actor taxonomy is in [USER_TYPE_AND_ROLE_CATALOG.md](../../docs/01-product/USER_TYPE_AND_ROLE_CATALOG.md).

## 8. Experience architecture

The product should provide distinct but connected surfaces:

1. Public discovery and credential verification.
2. Personal workspace for identity, goals, learning, evidence, portfolio and opportunities.
3. Organization workspace for employer, institution, provider, enterprise and community workflows.
4. Expert workspace for instructors, mentors, assessors and creators.
5. Commerce and account-management surfaces.
6. Trust, support and appeal surfaces.
7. Restricted platform operations console.
8. Partner/developer integration surface.

Navigation must make the acting context, organization, scope and permissions visible. Switching context is explicit and must not merge privileges. The screen universe is derived from journeys, not from the current screen count. The experience contract is in [Information Architecture, experience and context section](../../docs/03-experience/INFORMATION_ARCHITECTURE.md#16-experience-navigation-and-context-architecture-proposed).

## 9. Critical end-to-end lifecycle coverage

A coherent product must cover the whole lifecycle, including non-happy paths:

- Anonymous discovery → registration → proofed identity where needed → onboarding → profile and consent → role/capability activation.
- Goal → skill gap → learn/practise → submit work → review/assessment → evidence → credential → share/revoke/correct.
- Employer verification → requisition → job quality checks → publish → discover candidates → assess → interview → offer → hire/close → candidate notification and feedback.
- Institution onboarding → cohort import/consent → student activation → learning/placement → outcome reporting → data exit.
- Expert onboarding → qualification review → content/session publication → learner service → quality review → earnings/refund/dispute.
- Organization membership invite → permission grant → role changes → offboarding → access revocation → data continuity.
- Subscription/order → authorization → fulfillment → cancellation/refund → settlement/payout → reconciliation/chargeback/dispute.
- Report → triage → containment → investigation → decision → appeal → remedy → audit and learning.
- Privacy request → identity/authenticity check → search and legal hold → export/correction/deletion → processor propagation → completion notice.
- Integration onboarding → scopes/consent → test → production enablement → key rotation → failure/replay → revocation/exit.

The expanded journey catalogue is in [ECOSYSTEM_JOURNEY_ARCHITECTURE.md](../../docs/01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md).

## 10. AI and automation boundary

AI may assist with explanation, retrieval, study planning, content drafting, translation, feedback suggestions, skill/role mapping and workflow preparation. It must not silently determine who is hired, admitted, disciplined, verified, paid, sanctioned or allowed to appeal. Inferences must be labelled, explainable, contestable and separable from verified evidence. Every AI-enabled feature requires data-provenance, permissions, prompt-injection, evaluation, monitoring, fallback and human-override specifications. See [AI_GOVERNANCE_AND_QUALITY.md](../../docs/04-engineering/AI_GOVERNANCE_AND_QUALITY.md).

## 11. Trust, safety and global operation

Trust is a core product domain, not an administrative afterthought. The design must account for job scams, fake organizations, credential fraud, impersonation, assessment collusion, harassment, discrimination, spam, payment abuse, content rights, reviewer conflicts, insider misuse, AI misinformation, account takeover and vendor compromise.

Regional policies, age eligibility, legal bases, retention, tax, currency, payment custody, accessibility, localization and cross-border transfers require jurisdiction-by-jurisdiction review. This document is not a legal opinion or a compliance certification.

## 12. Quality and acceptance

Every feature and journey must define:

- A unique requirement ID, accountable owner and authority level.
- User problem, target segment, value and scope decision.
- Actors, identity/context, permissions, purpose and entitlements.
- Entry conditions, complete flow, decision rules and data changes.
- Loading, empty, success, failure, denied, pending, retry, cancellation and terminal outcomes.
- Notifications, analytics, audit events and external dependencies.
- Abuse, fraud, privacy, accessibility, localization and operational cases.
- Testable acceptance criteria and test scenario IDs.
- Release gate, rollback/containment and support ownership.

A screen without a journey, a requirement without a test, a rule without an owner, or a state without an exit/recovery path is incomplete.

## 13. Approval boundary

This is a proposed target-state design. Existing approved project-owner decisions remain in force until formally changed. All product defaults in this proposal need formal decision where they affect launch scope, spending, legal duties, minors, payment custody, vendor selection, external commitments or release sequencing.

**The master product blueprint is ready for delivery planning only when the owner accepts its scope, priority and decision register, and every critical/high gap is either resolved in the canonical documents or explicitly accepted as a release blocker.**
