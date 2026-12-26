# Documentation Governance

Adds to [AGENTS.md](../../AGENTS.md) and is scoped by [docs/AGENTS.md](../../docs/AGENTS.md). Canonical owners: [SSOT.md](../../SSOT.md), [Document Registry](../../docs/00-governance/DOCUMENT_REGISTRY.md), [Governance](../../docs/governance/GOVERNANCE.md).

- Read root AGENTS → [docs/README](../../docs/README.md) → scoped [docs/AGENTS](../../docs/AGENTS.md) + [Governance](../../docs/governance/GOVERNANCE.md) → SSOT → [docs/INDEX](../../docs/INDEX.md) + [Document Registry](../../docs/00-governance/DOCUMENT_REGISTRY.md) → exact subject owner → impacted traceability/tests.
- The Decision Register is the only formal owner-approval record. Proposals, assumptions, specialist suggestions and draft diagrams are not approval.
- Hand-author requirements. Static checks can find duplicate IDs, exact duplicate wording, broken links, missing trace references and incomplete structures; semantic duplicates and contradictory policy require human adjudication.
- IDs come from the SSOT registry; never reuse/renumber. A requirement needs a goal/source, owner, status, actor, journey/system flow, action/screen, rule/permission, acceptance criterion and test reference.
- The Glossary owns canonical terms. Keep account/person, persona/user type/role, capability/role/permission, subscription/entitlement/permission, claim/evidence/credential and organization/job verification distinct.
- Values live in [Values Register](../../docs/00-governance/VALUES_REGISTER.md); configuration assumptions need range and authority. Assumptions are excluded from acceptance until resolved.
- Legacy/quarantined files are never product authority. Dated progress reports belong in Git history.
- Behavior changes update the owning specification, dependencies, traceability and verification references in the same PR. Update the Document Registry, SSOT and index when ownership/status/path changes.
