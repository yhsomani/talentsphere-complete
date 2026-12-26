# Ecosystem Capability Map

**Document ID:** DOC-CAP-001  
**Status:** PROPOSED — greenfield discovery register  
**Owner:** Product strategy  
**Authority:** Product intent is proposed. Formal scope, funding and release decisions remain in the Decision Register.  
**Companion:** [Master product blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Decision vocabulary

- **OWN / CORE:** TalentSphere should own the product policy, core data and user experience because it is differentiating or safety-critical.
- **BUILD SELECTIVELY:** Build only the narrow workflow required for the learning-to-work loop; do not attempt broad category replacement.
- **INTEGRATE:** Provide a provider-neutral connector and let a specialist system remain authoritative for its domain.
- **DEFER:** Keep the concept in the product architecture, but do not commit it to a release until demand, economics and operational ownership are proven.
- **REJECT:** Do not build because the incentive, risk or duplication conflicts with product principles.

Priority is a proposed strategic priority, not release approval: **P0** foundational / differentiation; **P1** essential workflow; **P2** expansion; **P3** gated adjacency.

## 2. Core ecosystem capabilities

| ID | Capability | User problem / beneficiaries | Decision | Priority | Dependencies and rationale |
|---|---|---|---|---|---|
| CAP-001 | Person identity, account lifecycle and recovery | People need one accountable identity and safe access | OWN / CORE | P0 | Consent, session and recovery; identity is the base for every trusted transaction |
| CAP-002 | Personal data rights, consent and privacy controls | People need to know, control, correct, export and delete personal data | OWN / CORE | P0 | Data inventory, lawful-purpose model, processor contracts and audit |
| CAP-003 | Acting context and organization membership | People need to act as themselves or for a specific organization without privilege leakage | OWN / CORE | P0 | Identity, grant/permission model, tenant boundaries and membership lifecycle |
| CAP-004 | Skills taxonomy and role/skill ontology | Users and organizations need shared, governed skill language | OWN / CORE | P0 | Governance, synonyms, versioning, regional and occupational mapping |
| CAP-005 | Evidence ledger and provenance | People need a truthful record separating self-claims, activity, assessment and verification | OWN / CORE | P0 | Data lineage, source integrity, dispute/correction/revocation and sharing |
| CAP-006 | Evidence verification and issuer trust | Employers and individuals need to interpret who asserted what and how it was checked | OWN + INTEGRATE | P0 | Verification policy, issuer registry, identity provider adapters and appeals |
| CAP-007 | Portable credentials and evidence exchange | People need proof to work outside a single platform | OWN + STANDARDS | P1 | Open standards, holder consent, key/issuer lifecycle, verifier experience |
| CAP-008 | Career goals and skill gap planning | People need a practical route from current evidence to a desired role | BUILD SELECTIVELY | P1 | Skills graph, role requirements, learning/practice catalogue, explainable suggestions |
| CAP-009 | Profile, portfolio and sharing | People need a coherent representation of work and controlled sharing | OWN / CORE | P0 | Evidence ledger, visibility, audience, expiry and revocation |
| CAP-010 | Projects, work samples and collaboration | People need to demonstrate capability through attributable outcomes | BUILD SELECTIVELY | P1 | Project templates, authorship/consent, peer contribution, review and IP rights |
| CAP-011 | Learning discovery and curation | Learners need relevant, quality-filtered resources across sources | OWN THE ORCHESTRATION; INTEGRATE CONTENT | P1 | Skill context, content metadata, licensing, recommendation transparency |
| CAP-012 | Learning management and course delivery | Providers need enrolment, progress, assignments and completion records | INTEGRATE FIRST; BUILD SELECTIVELY | P2 | LMS interoperability, course standards, service-provider and content economics |
| CAP-013 | Instructor and content-author workspace | Experts need to author, maintain and deliver quality learning | BUILD SELECTIVELY | P2 | Rights, review, versioning, accessibility and content moderation |
| CAP-014 | Assessment, practice and simulations | Learners and employers need credible, job-relevant demonstrations | BUILD SELECTIVELY + INTEGRATE | P1 | Rubrics, validity, accessibility, secure sandbox, integrity and appeals |
| CAP-015 | Mentorship and expert guidance | People need structured access to qualified human support | BUILD SELECTIVELY | P2 | Screening, conflicts, safeguarding, scheduling, cancellation and feedback |
| CAP-016 | Opportunity discovery and quality | Candidates need relevant, legitimate, transparent jobs, internships and projects | OWN / CORE | P0 | Employer verification, job moderation, fair search, reporting and scam controls |
| CAP-017 | Candidate application and hiring workflow | Candidates need status; employers need an accountable, efficient pipeline | OWN THE EVIDENCE-LED WORKFLOW; INTEGRATE ATS | P0 | Job lifecycle, consented evidence, audit, candidate communication and human decisions |
| CAP-018 | Employer talent intelligence | Employers need role requirements and evidence signals, not opaque universal scores | BUILD SELECTIVELY | P1 | Skills ontology, structured evidence, fairness evaluation and explainability |
| CAP-019 | Institution and campus lifecycle | Institutions need scoped cohort/placement workflows and outcome reporting | BUILD SELECTIVELY; INTEGRATE SIS | P2 | Consent, institutional authority, cohort, data-sharing agreement and audit |
| CAP-020 | Enterprise learning and internal mobility | Employers need capability development and internal opportunity workflows | INTEGRATE FIRST; BUILD SELECTIVELY | P3 | HCM/LMS/skills integrations, data governance, SSO and customer success |
| CAP-021 | Community, events and professional collaboration | People need relevant community, events and learning with safety controls | BUILD SELECTIVELY | P2 | Moderation, group ownership, reporting and messaging safety |
| CAP-022 | Creator, freelancer and service marketplace | Experts need paid opportunity; buyers need quality and delivery assurance | DEFER full marketplace; pilot curated services | P3 | Demand density, contract/IP terms, payment custody, dispute and seller economics |
| CAP-023 | Commerce, billing, subscriptions and entitlements | Buyers need clear pricing and auditable transactions | OWN POLICY + INTEGRATE RAILS | P0 | Orders, tax, refunds, payouts, accounting, entitlement and support |
| CAP-024 | Trust, safety, fraud and platform governance | All participants need prevention, response, appeal and remediation | OWN / CORE | P0 | Abuse taxonomy, staffing, case management, risk, evidence and incident response |
| CAP-025 | Customer support and dispute resolution | Users need an accessible route to resolve access, money, safety and data issues | OWN / CORE | P0 | Case intake, prioritization, SLA policy, escalation and audit |
| CAP-026 | Search, matching and recommendations | People need useful discovery with transparent factors and controls | OWN POLICY; BUILD SELECTIVELY | P1 | Search quality, consent, bias testing, freshness and explainability |
| CAP-027 | Analytics, measurement and experimentation | Teams need to measure outcomes without invasive surveillance | OWN SEMANTICS; INTEGRATE BI | P1 | Event taxonomy, privacy budget, cohort definitions and governance |
| CAP-028 | AI assistance and workflow agents | Users need lower-friction discovery, feedback and administration | BUILD SELECTIVELY / INTEGRATE MODELS | P2 | Permission-aware context, evaluation, human oversight, audit and opt-out |
| CAP-029 | Integration and developer ecosystem | Customers and partners need reliable exchange with their existing systems | OWN PLATFORM CONTRACTS; INTEGRATE ADAPTERS | P1 | API governance, partner lifecycle, consent, scopes, versioning and support |
| CAP-030 | Accessibility, localization and regional policy | People need usable, lawful, culturally appropriate experiences | OWN / CORE | P0 | Design system, language operations, regional rule matrix and assistive testing |
| CAP-031 | Platform operations and reliability | Users and staff need reliable, observable and recoverable service | OWN / CORE | P0 | Incident, change, backup, restore, monitoring, on-call and vendor continuity |
| CAP-032 | Procurement, vendor and partner governance | The business needs safe, reversible third-party dependencies | OWN / CORE | P1 | Due diligence, data-processing terms, security, concentration and exit planning |

## 3. Deliberate exclusions and deferred adjacencies

| ID | Capability | Decision | Reason / re-entry condition |
|---|---|---|---|
| CAP-X01 | Full HRIS, payroll and employee benefits | INTEGRATE / DEFER | Not core differentiation; re-enter only if repeated buyer demand and economics justify owning regulated workflows |
| CAP-X02 | Complete ATS replacement for large enterprises | INTEGRATE / DEFER | Existing systems have deep workflow and compliance footprints; provide evidence and candidate experience integrations first |
| CAP-X03 | General-purpose social feed | REJECT as a core growth loop | Engagement is not the outcome; only add focused communities tied to learning, work or professional support |
| CAP-X04 | Massive uncurated open course catalogue | DEFER | Content acquisition, rights, quality and discovery create a costly low-differentiation marketplace |
| CAP-X05 | Platform-owned payment custody / escrow | DEFER | Requires jurisdiction-specific legal, financial, fraud, safeguarding and operational approvals |
| CAP-X06 | Investment, lending, capital raising and securities marketplace | REJECT from current product thesis | Materially different regulatory and fiduciary risk; no validated connection to core outcome |
| CAP-X07 | Native video meeting stack | INTEGRATE | Commodity infrastructure; own scheduling, participation records and user experience only where needed |
| CAP-X08 | Invasive biometric proctoring by default | REJECT as default | Disproportionate privacy/accessibility risk; use least-intrusive assessment integrity controls and human review |
| CAP-X09 | Paid boosts to candidate visibility or evidence rank | REJECT | Conflicts with fair access and paid-credibility invariants |
| CAP-X10 | Under-18 open social or recruitment | BLOCKED / DEFER | Needs independent child-safety assessment, legal approval, guardian model and operating cover first |

## 4. Capability selection scorecard

Before adding a capability, the proposal must answer:

1. Which measurable user or buyer problem does it solve?
2. Does it improve the core loop or reduce a material safety/operational risk?
3. Who is the user, buyer and accountable owner?
4. What evidence supports demand and willingness to pay?
5. What is the simplest partner/integration alternative?
6. What data, rights, permission and legal duties does it introduce?
7. What happens when the capability fails, is abused or is discontinued?
8. What is the support cost and ongoing operating burden?
9. How will success and negative externalities be measured?
10. What is the explicit defer/reject condition?

A capability with no owner, dependency, acceptance criteria or measurable outcome is not approved scope.
