# TalentSphere Constitution

**Version:** 1.0  
**Status:** Effective for specification work; product-owner decisions remain governed by the Decision Register.  
**Scope:** Product intent, requirements quality, and the Spec-Driven Development process.  
**Authority:** This constitution is subordinate to explicit owner decisions recorded in [SSOT.md](../../SSOT.md) and [Decision Register](../../docs/00-governance/DECISION_REGISTER.md).

## Purpose

TalentSphere is specified as a greenfield product. Its intended behaviour must be defined from product outcomes, user needs, business rules, and approved decisions—not inferred from any existing implementation. This constitution governs how requirements are created, challenged, planned, and kept coherent.

## Core principles

### I. Product intent precedes implementation

- Define the problem, users, outcomes, behaviour, constraints, and acceptance criteria before implementation planning.
- Requirements describe what the product must do and why. Technical design belongs in plans and architecture documents.
- A repository, prototype, source file, database, or existing behaviour is not authority for product intent.
- A documentation-only request must remain documentation-only. Do not edit application code, configuration, migrations, tests, workflows, or dependencies unless separately authorized.

### II. One source of truth per subject

- [SSOT.md](../../SSOT.md) defines document authority and precedence.
- Existing canonical documents under `docs/` own their stated subjects. Spec Kit artifacts link to them instead of copying their detailed content.
- A conflict is recorded and resolved by the owner of the subject; it is never silently averaged or overwritten.
- Identifiers are stable. Never reuse, renumber, or silently redefine an existing identifier.

### III. Evidence is different from a claim

- Every claim presented as verified must identify its source, date, strength, and current status.
- A course completion or attendance record alone is not proof of demonstrated skill.
- Paid status, visibility, advertising, or platform influence must never increase evidence strength, credibility, verification outcome, or hiring fit.
- Missing evidence means "not shown" or "not yet verified", not that a person lacks ability.

### IV. People remain accountable for decisions about people

- A named, authorized human makes consequential decisions to reject, hire, offer, grade subjective work, sanction, suspend, or verify.
- Automated systems may support discovery, explain evidence, organize work, or draft content, but must expose relevant factors and uncertainty.
- An anomaly, risk signal, or recommendation is not a finding of fraud, misconduct, or unsuitability.
- A person affected by a consequential decision receives an understandable outcome and a route to contest it.

### V. Privacy, consent, and safeguarding are product requirements

- Collect only information needed for a stated purpose; explain that purpose at the point of use.
- Sharing is specific, visible before action, and revocable where applicable.
- Organization context never grants access to unrelated personal records. A person acts in one active context at a time.
- Least privilege, tenant isolation, secure recovery, auditability, deletion, and breach response are designed into the product.
- Users under 18 remain out of scope until the documented legal, guardian-consent, staffing, and independent-safeguarding gates are met. No convenience or growth target may waive those gates.

### VI. No single score defines a person

- Never create or expose a universal score, rank, or hidden profile of a person's worth.
- Explain fit through relevant evidence, missing information, unknowns, recency, and actionable next steps.
- Do not use protected characteristics or known proxies in matching, ranking, screening, or recommendations.

### VII. Accessibility and dignity are acceptance criteria

- Design for keyboard and assistive-technology use, small screens, low bandwidth, shared devices, and interrupted sessions.
- Specify loading, empty, success, error, permission-denied, stale, and recovery states.
- Avoid dark patterns, hidden costs, forced engagement, shame-based progress, and misleading performance or outcome claims.
- Support localization as a complete experience, not just translated labels.

### VIII. Money and marketplace trust must be explicit

- Show total price, taxes, renewal, cancellation, refunds, seller identity, and platform role before commitment.
- Keep a traceable, append-only financial record and reconcile provider events idempotently.
- The platform does not hold customer funds; any custody or split settlement requires an appropriately licensed partner and documented approval.
- Revenue must not depend on selling verification, credibility, personal data, or candidate visibility.

### IX. Prefer the simplest design that satisfies proven needs

- Keep domain ownership, interfaces, state transitions, and data lifecycles explicit.
- Do not introduce distributed services, caches, replicas, search infrastructure, or heavy subsystems without a measurable trigger and recorded decision.
- Numeric performance, availability, recovery, and cost targets remain proposed until workload, capacity, owner, and operating cover are approved.
- Every dependency and external provider has an owner, failure behaviour, data boundary, and exit path.

### X. Quality is demonstrated, not declared

- Every requirement is testable and linked to one or more acceptance criteria.
- Include negative, boundary, abuse, concurrency, partial-failure, recovery, privacy, accessibility, and operational scenarios where relevant.
- Specified, implemented, verified, released, and production-ready are distinct states.
- Never claim compliance, security assurance, successful testing, or production readiness without the evidence and approvals required by the owning documents.

## Decision and status rules

- Explicit owner decisions in the Decision Register take precedence over proposed defaults.
- `PROPOSED`, `ASSUMPTION`, `OPEN`, and `NEEDS COUNSEL` are not approvals.
- The current accepted scope and launch decisions are only those recorded in [SSOT.md](../../SSOT.md) and the Decision Register.
- Where a safety, privacy, security, accessibility, or legal conflict remains unresolved, apply the stricter protective constraint and block the affected release gate until the proper decision-maker resolves it.

## Specification workflow

Use the Spec Kit SDD sequence for each bounded product change:

1. `/speckit-constitution` — maintain principles (normally once, then only when governance changes).
2. `/speckit-specify` — define user outcomes and requirements.
3. `/speckit-clarify` — resolve material ambiguity.
4. `/speckit-plan` — define the solution approach and constraints.
5. `/speckit-checklist` — review requirement quality.
6. `/speckit-tasks` — create dependency-ordered work.
7. `/speckit-analyze` — read-only cross-artifact consistency review.
8. `/speckit-implement` — only when implementation is explicitly authorized.
9. `/speckit-converge` — only after implementation, to assess remaining gaps.

For the current documentation-only transformation, stop before implementation. Its tasks may update specifications and governance documents only.

## Governance

Amend this constitution only when the principle or decision authority changes. Record the reason, approver, date, and affected documents in the canonical Decision Register. A generated draft, checklist mark, plan, task list, or agent statement is not owner approval.
