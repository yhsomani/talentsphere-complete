# TalentSphere documentation

**Purpose:** the entry point and architecture map for the documentation ecosystem. This page explains where authoritative information lives and how to retrieve it; it does not define product requirements or approve decisions.

## Deterministic reading order

1. Read repository [AGENTS.md](../AGENTS.md) for permitted actions, risk classes and approval boundaries.
2. Read this page for the documentation structure and authority model.
3. For documentation work, read [docs/AGENTS.md](AGENTS.md) and [Documentation Governance](governance/GOVERNANCE.md).
4. Read [SSOT.md](../SSOT.md) for product intent, precedence, acceptance record and subject-owner map.
5. Use [docs/INDEX.md](INDEX.md) to locate the domain, then [Document Registry](00-governance/DOCUMENT_REGISTRY.md) to confirm owner, authority class, lifecycle, dependencies and update trigger.
6. Check the [Decision Register](00-governance/DECISION_REGISTER.md), [Risks and Open Decisions](05-project-management/RISKS_AND_OPEN_DECISIONS.md) and [Glossary](GLOSSARY.md).
7. Read the complete canonical owner and only the dependencies required for the task; then update all impacted owners and cross-references.
8. Validate links, identifiers, traceability and relevant documentation checks; report anything not run as NOT RUN.

Do not scan the repository indiscriminately. The Index and Registry narrow retrieval to the responsible owner and its dependencies.

## Authority and evidence

- Product meaning follows applicable law and binding obligations, formal owner decisions, the accepted SSOT record and the canonical owner document. Supporting matrices, diagrams and crosswalks must not create competing requirements.
- Only the [Decision Register](00-governance/DECISION_REGISTER.md) records formal project-owner approval. Canonical ownership, completeness, indexing, merge or linting does not approve every statement.
- The [Document Registry](00-governance/DOCUMENT_REGISTRY.md) records document ownership and lifecycle. Product decision maturity must be checked in the source and Decision Register.
- Implementation, migrations, tests and exact-run deployment records describe what exists. They must not silently override intended product requirements. Quarantined legacy test fixtures are not product sources.
- Missing facts, taxonomy conflicts, legal/financial dependencies and unvalidated flows remain visible in the owning gap, risk or decision register; do not invent an answer.

The current blueprint is mixed-maturity: OD-A01 through OD-A03, OD-A11 and OD-A16 through OD-A23 are recorded as approved; OD-A04 to OD-A10, OD-A12 to OD-A15 and most numbered open decisions remain pending. The full blueprint is not approved for delivery merely because the SSOT or a subject document exists. Check the [SSOT acceptance record](../SSOT.md#authority-precedence-and-acceptance-record) and [Decision Register](00-governance/DECISION_REGISTER.md).

## Existing documentation hierarchy

| Location | Canonical purpose |
| --- | --- |
| [00-governance/](00-governance/) | Formal decisions, document ownership/status, shared thresholds and blueprint decision process. |
| [01-product/](01-product/) | Business case, product requirements, feature catalogue, cross-domain business rules, FRD/NFR, journeys and actor taxonomy. Detailed feature specifications are in [feature modules](features/README.md). |
| [02-architecture/](02-architecture/) | System/domain architecture, data ownership, API/event contracts, integrations, access control and security. Domain API and data slices are in the [feature modules](features/README.md). |
| [03-experience/](03-experience/) | Navigation, UX, design system, accessibility, screen inventory/specifications, flows, transitions and state/recovery records. |
| [04-engineering/](04-engineering/) | Engineering standards, test strategy, assurance, operations, deployment, observability and reliability. |
| [05-project-management/](05-project-management/) | Delivery roadmap, backlogs, requirements traceability, coverage, gaps, risks and open decisions. |
| [governance/](governance/) | Documentation lifecycle, deduplication and change governance; process, not product behaviour. |
| [engineering/](engineering/) | Cross-cutting engineering references. API_CONTRACTS is a quarantined implementation-derived test input, not intended API documentation. |
| [registries/](registries/) | Quarantined legacy feature/rule fixtures retained only while tests consume their paths. |
| [../specs/](../specs/) | Root-level Spec Kit packages that structure proposals; they do not replace canonical product owners. |

The numbered folders are navigation categories, not an authority ranking. The folder holding a file does not grant product approval.

## Canonical ownership boundaries

The [Document Registry](00-governance/DOCUMENT_REGISTRY.md#canonical-ownership-boundaries) states, for each subject, which document owns it and which supporting material must not override it. Read it before you change a subject that appears in more than one file.

## Consolidation rules

- Search the Registry and Index before creating, moving, splitting or deleting a document.
- Prefer updating an existing owner. A new subject needs a named owner, reader, lifecycle, dependencies, validation route, and Index/Registry/SSOT entries as applicable.
- Keep one canonical definition per subject. Supporting documents provide relationships and context rather than duplicate rules or criteria.
- Preserve stable IDs. Never invent identifiers to fill a matrix.
- Semantic duplicates and contradictions require human adjudication; automated checks cannot approve policy meaning.
- A move, merge or retirement must reconcile inbound links, IDs, Registry/Index/SSOT entries and named test consumers in the same reviewed change.
- If intent, owner approval or legal/financial authority is unresolved, log the exact question and accountable decision-maker.

## Known completeness boundaries

The corpus is extensive but is not uniformly delivery-ready or independently validated:
- The actor catalogue is joined to the authorization model, but the join is a proposal and nine records have no equivalent. [Access Control](02-architecture/ACCESS_CONTROL.md) stays the only authority for roles.
- The master screen transition catalogue distinguishes candidate edges from complete contracts; most transitions still lack a full contract.
- Flow traceability maps relationships but does not prove every exact requirement/rule/data/API/test join.
- Release workload, SLO, legal/privacy, payment custody, pricing, safeguarding and vendor decisions remain gated by their named owner or professional reviews.

Use [GAP_REGISTER.md](01-product/GAP_REGISTER.md), [flow open items](03-experience/FLOW_COVERAGE_REGISTER.md#7-flow-open-items), [FLOW_COVERAGE_REGISTER.md](03-experience/FLOW_COVERAGE_REGISTER.md), [RISKS_AND_OPEN_DECISIONS.md](05-project-management/RISKS_AND_OPEN_DECISIONS.md) and the [Decision Register](00-governance/DECISION_REGISTER.md) for item-level status. Do not duplicate their changing counts here.
