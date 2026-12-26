# How to use the TalentSphere product specification

This guide is for product owners, designers, architects, engineers, QA, security, operations, and AI agents. It explains where to find the answer; it is not an implementation setup guide.

## Read in this order

1. [SSOT.md](../../SSOT.md) — authority, precedence, decisions, and document ownership.
2. [TalentSphere Constitution](../../.specify/memory/constitution.md) — product and SDD guardrails.
3. [Platform Specification](./spec.md) — cross-domain outcomes and acceptance.
4. [BRD](../../docs/01-product/BRD.md) and [PRD](../../docs/01-product/PRD.md) — business and product definition.
5. [Feature Catalogue](../../docs/01-product/FEATURE_CATALOG.md) — domain and feature identities, scope, priority, and release.
6. The relevant detailed feature file under [docs/01-product/features/](../../docs/01-product/features/).
7. Relevant data, API, integration, security, screen, testing, operations, roadmap, and traceability owners listed in [docs/INDEX.md](../../docs/INDEX.md).

## For a bounded feature change

1. Create a new numbered folder under `specs/`.
2. Write the user outcome, actors, scope, user stories, acceptance scenarios, requirements, edge cases, and measurable success criteria in `spec.md`.
3. Use clarify to resolve uncertainties before plan.
4. Create a plan and link canonical architecture, UX, data, security, and operational requirements.
5. Create a requirements-quality checklist and review it.
6. Generate dependency-ordered tasks and run read-only analysis.
7. Update the canonical document that owns each affected requirement and update traceability.
8. Obtain owner authorization before implementation.
9. After implementation, use converge to assess gaps; do not use it as a substitute for tests or release approval.

## Status words

- **Draft:** content exists but has not passed review.
- **Needs clarification:** material behaviour or decision is unknown.
- **Ready for plan:** requirements are sufficiently testable to design.
- **Approved:** the named decision-maker accepted the stated scope.
- **Implemented / verified / released:** these statuses require separate implementation, test, or deployment evidence and are not granted by this specification.

## Rules

A document may be detailed without being approved. An assumption may be useful without becoming a fact. A feature in the catalogue may be planned without being released. Resolve disagreements at the canonical owner and preserve traceability.
