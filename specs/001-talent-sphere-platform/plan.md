# Plan: TalentSphere Platform Product Blueprint

**Feature:** [spec.md](./spec.md)  
**Status:** Documentation plan — not implementation approval  
**Baseline:** Greenfield product definition; no source-code inspection is used as requirements evidence.  
**Authority:** [SSOT.md](../../SSOT.md)

## 1. Summary

The goal is to maintain one coherent product blueprint for TalentSphere using the established canonical documents under `docs/` and the Spec Kit artifacts under `specs/`. The platform specification defines cross-domain outcomes and acceptance. Canonical product, architecture, experience, engineering, and governance documents continue to own detailed requirements.

The first deliverable is documentation completeness, consistency, and traceability. No application code, database schema, test code, CI workflow, or deployment artifact is part of this plan.

## 2. Product structure

The target product is organized around one person-controlled evidence record and the complete learning-to-opportunity loop:

- Identity and professional profile.
- Skills, assessments, evidence, and credentials.
- Learning and practice.
- Projects and portfolio.
- Career planning and mentorship.
- Jobs, recruitment, and application lifecycle.
- Campus and institution workflows.
- Creator, freelance, venture, and service workflows.
- Organizations, memberships, and commerce.
- Network, messaging, communities, and events.
- Trust, safety, support, platform operations, and analytics.

The catalogue and nine domain feature specifications remain the detailed owners. This platform-level Spec Kit specification is a cross-domain acceptance layer, not a replacement for them.

## 3. Target solution decisions

The following are target architecture statements from the canonical architecture documents. They are not claims about a deployed or existing system.

| Area                 | Target direction                                                                                                                           | Canonical owner                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Application topology | One modular application with separately isolated background work, media processing, live rooms, and untrusted code execution when required | [System Architecture](../../docs/02-architecture/SYSTEM_ARCHITECTURE.md)                                       |
| Domain ownership     | One authoritative writer per entity; domains communicate through defined interfaces/events; no cross-domain write ownership                | [Domain Architecture](../../docs/02-architecture/DOMAIN_ARCHITECTURE.md)                                       |
| Data                 | PostgreSQL system of record in the current target design; explicit tenant, retention, deletion, and consistency controls                   | [Data Architecture](../../docs/02-architecture/DATA_ARCHITECTURE.md)                                           |
| API and events       | Versioned contracts, clear errors, idempotency, authorization, replay rules, and named event ownership                                     | [API Specification](../../docs/02-architecture/API_SPECIFICATION.md)                                           |
| Identity and access  | One personal account, multiple capabilities, explicit context selection, deny-by-default permissions                                       | [Access Control](../../docs/02-architecture/ACCESS_CONTROL.md)                                                 |
| Money                | Provider-confirmed payments, an append-only double-entry ledger, and licensed payment partner for custody or split settlement              | [Business Model](../../docs/01-product/BUSINESS_MODEL.md)                                                      |
| Search and discovery | Access-filtered search, visible ranking factors, privacy-protective counts, separate promoted treatment                                    | [PRD](../../docs/01-product/PRD.md) and [Trust and Platform](../../docs/01-product/features/trust-platform.md) |
| AI                   | Optional governed gateway, clear labels, user control, human confirmation, no final hiring decisions                                       | [Trust and Platform](../../docs/01-product/features/trust-platform.md)                                         |
| Security and privacy | Threat-based controls, purpose limitation, consent, audit, recovery, tenant isolation, erasure proof                                       | [Security Specification](../../docs/02-architecture/SECURITY_SPECIFICATION.md)                                 |
| User experience      | Responsive, accessible, low-bandwidth, explicit state and recovery behaviour                                                               | [UX Specification](../../docs/03-experience/UX_SPECIFICATION.md)                                               |
| Operations           | Measured workload, controlled release, backup/restore, observability, incident ownership                                                   | [Deployment and Operations](../../docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md)                            |

A target direction does not become an approved vendor choice, budget, SLO, SLA, legal position, or implementation task unless its owner records the decision.

## 4. Documentation architecture

| Layer                          | Location                                             | Role                                                                                    |
| ------------------------------ | ---------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Authority                      | `SSOT.md`                                            | Precedence, status, document ownership, identifiers                                     |
| Constitution                   | `.specify/memory/constitution.md`                    | Product and SDD principles                                                              |
| Platform outcome specification | `specs/001-talent-sphere-platform/spec.md`           | Cross-domain user outcomes and acceptance                                               |
| Product                        | `docs/01-product/`                                   | BRD, PRD, FRD, NFR, business rules, feature catalogue, journeys, domain feature details |
| Architecture                   | `docs/02-architecture/`                              | Domains, data, APIs, integrations, access control, security                             |
| Experience                     | `docs/03-experience/`                                | Information architecture, UX, screen specifications, design system, accessibility       |
| Quality and operations         | `docs/04-engineering/`                               | Standards, testing, readiness, observability, deployment                                |
| Delivery and governance        | `docs/00-governance/`, `docs/05-project-management/` | Decisions, risks, values, roadmap, dependencies, traceability                           |
| Feature-level SDD              | `specs/NNN-feature-name/`                            | Bounded future changes and their spec/plan/tasks/checklist                              |

Do not add new summaries that repeat a canonical source. If a subject is missing, extend its current owner document first. Create a new document only when it has a lasting subject, reader, and index entry.

## 5. Planning sequence

### Phase A — Establish authority

- Ratify the constitution if product-owner approval is required.
- Confirm the canonical SSOT and document map.
- Reconcile conflicting or outdated decision records.
- Keep all pending owner, counsel, finance, and assessor decisions visible.

### Phase B — Complete product definition

- Confirm actors, jobs-to-be-done, product goals, non-goals, and cross-domain journeys.
- Verify all feature IDs and feature-to-requirement traceability.
- Complete feature-level happy path, alternatives, errors, state transitions, permissions, and acceptance criteria.
- Define measures with sources and baselines; do not fabricate thresholds.

### Phase C — Complete architecture and experience contracts

- Reconcile domain ownership, conceptual data, APIs, events, and integrations.
- Complete role/context/tenant permission matrices.
- Complete key screen inventories and screen-state coverage.
- Map security, privacy, accessibility, and operations controls to release gates.

### Phase D — Quality review

- Run requirements-quality checklist.
- Run read-only cross-artifact consistency analysis.
- Resolve each critical/high conflict at the document that owns the subject.
- Re-run analysis and update traceability.
- Keep draft status until the named owner approves.

### Phase E — Future feature delivery

For each approved bounded feature, create a new numbered Spec Kit directory and follow specify → clarify → plan → checklist → tasks → analyze. Implementation is a separate approval and delivery step. Converge is used only after implementation has occurred.

## 6. Release and scope control

The full R1–R5 product roadmap remains the accepted scope decision in OD-A01. This plan does not reprioritize or remove it. The [Implementation Roadmap](../../docs/05-project-management/IMPLEMENTATION_ROADMAP.md) defines release sequencing and exit conditions. A feature's existence in the catalogue does not mean it is ready for a release or authorized to build.

No release can bypass a non-waivable security, privacy, child-safety, payment-integrity, legal, or accessibility gate. Numeric service objectives require workload evidence, operating ownership, budget, and explicit ratification.

## 7. Risks and dependencies

- Employer reliance on evidence and willingness to pay remain business hypotheses; validate before relying on them.
- Broad scope across many domains creates capacity and coordination risk; preserve release gates and dependency order.
- Under-18 support is gated by legal, guardian, staffing, and independent-review requirements.
- Payment, identity, AI, sandbox, and data-processing providers require due diligence and exit planning.
- Legal classification, lawful basis, statutory clocks, and payment compliance are counsel/assessor decisions.
- Performance and availability targets must be aligned to workload and cost, not treated as already measured.

Canonical risk and decision owners are [Risks and Open Decisions](../../docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md), [Decision Register](../../docs/00-governance/DECISION_REGISTER.md), and [Values Register](../../docs/00-governance/VALUES_REGISTER.md).

## 8. Constitution check

| Principle                            | Plan assessment                                                       |
| ------------------------------------ | --------------------------------------------------------------------- |
| Intent before implementation         | Pass — the deliverable is a product blueprint only                    |
| One source of truth                  | Pass — canonical document owners retained                             |
| Evidence and human accountability    | Pass — built into the platform spec and linked rules                  |
| Privacy and safeguarding             | Conditional — legal and operational decisions remain open             |
| Accessibility and dignity            | Conditional — release gates and verification evidence remain required |
| Simplicity and measured architecture | Conditional — workload and cost decisions remain open                 |
| Quality demonstrated, not declared   | Pass — no implementation or readiness claim is made                   |

## 9. Approval boundary

This plan authorizes no application implementation. A separate owner-approved feature scope, task list, and implementation authorization are required before any code, schema, migration, test, workflow, dependency, or deployment change.
