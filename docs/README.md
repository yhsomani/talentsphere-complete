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

The current blueprint is mixed-maturity: OD-A01 through OD-A03 are recorded as approved; OD-A04 through OD-A15 and numbered open decisions remain pending. The full blueprint is not approved for delivery merely because the SSOT or a subject document exists. Check the [SSOT acceptance record](../SSOT.md#authority-precedence-and-acceptance-record) and [Decision Register](00-governance/DECISION_REGISTER.md).

## Existing documentation hierarchy

| Location | Canonical purpose |
| --- | --- |
| [00-governance/](00-governance/) | Formal decisions, document ownership/status, risk summary, values and blueprint decision process. |
| [01-product/](01-product/) | Business case, product requirements, feature catalogue, cross-domain business rules, FRD/NFR, journeys and actor taxonomy. Nine files in [features/](01-product/features/) own detailed domain feature specifications. |
| [02-architecture/](02-architecture/) | System/domain architecture, data ownership, API/event contracts, integrations, access control and security. Domain slices are in [api/](02-architecture/api/) and [data/](02-architecture/data/). |
| [03-experience/](03-experience/) | Navigation, UX, design system, accessibility, screen inventory/specifications, flows, transitions and state/recovery records. |
| [04-engineering/](04-engineering/) | Engineering standards, test strategy, assurance, operations, deployment, observability and reliability. |
| [05-project-management/](05-project-management/) | Delivery roadmap, backlogs, requirements traceability, coverage, gaps, risks and open decisions. |
| [governance/](governance/) | Documentation lifecycle, deduplication and change governance; process, not product behaviour. |
| [engineering/](engineering/) | Cross-cutting engineering references. API_CONTRACTS is a quarantined implementation-derived test input, not intended API documentation. |
| [registries/](registries/) | Quarantined legacy feature/rule fixtures retained only while tests consume their paths. |
| [../specs/](../specs/) | Root-level Spec Kit packages that structure proposals; they do not replace canonical product owners. |

The numbered folders are navigation categories, not an authority ranking. The folder holding a file does not grant product approval.

## Canonical ownership boundaries

| Subject | Canonical owner | Supporting material must not override it |
| --- | --- | --- |
| Business case vs product behaviour | BRD owns business rationale and stakeholder/process needs; PRD owns product scope and release promises. | Competitive strategy and business model provide evidence/commercial inputs; feature specs provide detail. |
| Feature identity vs behaviour | Feature Catalogue owns IDs, release, priority and dependencies; domain feature specs own detailed requirements, rules, acceptance and tests. | Flow and screen maps link features; they do not redefine them. |
| Rules | Business Rules owns cross-domain GEN-B rules; domain rules stay with their feature owners. | Legacy Business Rule Registry is test data only. |
| Actor taxonomy vs authorization | User Type and Role Catalogue owns proposed actor taxonomy; Access Control owns capabilities, roles, permissions, scopes and grants. | Lifecycle crosswalks do not create permissions. |
| Journeys and screens | User Journeys owns narratives; Screen Inventory owns screen IDs; Screen Specifications and domain screen files own screen contracts. | Master flows, transition catalogues and flow crosswalks remain supporting drafts. |
| API intent vs implementation snapshot | API Specification owns intended API/event contracts. | API_CONTRACTS is a quarantined implementation-derived test fixture. |
| Data boundaries | Data Architecture owns storage/tenancy; Data Dictionary owns entity and field definitions. | Data Interoperability and Privacy Blueprint is proposed; legal/privacy interpretation requires qualified review. |
| Traceability | Requirements Traceability owns feature-level requirement links. | Framework and flow matrices provide proposed method/mapping; they do not create or validate requirements. |
| Formal decisions | Decision Register owns owner approvals. | Decision Point Catalogue models product/system branches, not owner approvals. |
| Risk and gap tracking | Risks and Open Decisions owns detailed questions/conflicts; Risk Register is top-level summary; GAP_REGISTER owns product-spec gaps. | Audits/crosswalks provide evidence, not closure. |
| Delivery scope | Implementation Roadmap owns R0–R5 delivery sequence. | Product Roadmap and Gates remains proposed and cannot silently change release commitments. |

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
- Actor and organization taxonomy proposals still need reconciliation with the legacy role inventory before one final role set can be claimed.
- The master screen transition catalogue distinguishes candidate edges from complete contracts; open destinations and unvalidated transitions remain open.
- Flow traceability maps relationships but does not prove every exact requirement/rule/data/API/test join.
- Release workload, SLO, legal/privacy, payment custody, pricing, safeguarding and vendor decisions remain gated by their named owner or professional reviews.

Use [GAP_REGISTER.md](01-product/GAP_REGISTER.md), [FLOW_OPEN_ITEMS.md](03-experience/FLOW_OPEN_ITEMS.md), [FLOW_COVERAGE_REGISTER.md](03-experience/FLOW_COVERAGE_REGISTER.md), [RISKS_AND_OPEN_DECISIONS.md](05-project-management/RISKS_AND_OPEN_DECISIONS.md) and the [Decision Register](00-governance/DECISION_REGISTER.md) for item-level status. Do not duplicate their changing counts here.
