# Document registry

This registry identifies the authoritative documents, their owners, status and change triggers. It is a governance index, not a second copy of their contents. [SSOT.md](../../SSOT.md) remains the product source-of-truth map; [docs/INDEX.md](../INDEX.md) remains the navigation index.

## Status vocabulary

| Status | Meaning | What it does not mean |
| --- | --- | --- |
| **AUTHORITATIVE** | Owns the named subject and is the source other documents must cite | Owner approval of every proposed detail, build permission or implementation evidence |
| **PROPOSED** | A structured proposal awaiting formal acceptance or required evidence | Approved product scope or policy |
| **DRAFT** | Work in progress; content may be incomplete or contradictory | Validated or ready for implementation |
| **WORKING** | Operational checklist/register whose open items are not product decisions | A substitute for the formal Decision Register |
| **COMPATIBILITY / NON-AUTHORITATIVE** | Retained only for a named automated consumer or transition; not product truth | A current specification |

Status is checked against the document's own header and latest evidence. A registry row must not silently upgrade a document's status.

## Authoritative document catalogue

| Document | Subject owned | Accountable owner | Current status | Update when |
| --- | --- | --- | --- | --- |
| [SSOT.md](../../SSOT.md) | Accepted product intent, document precedence, ownership map and acceptance record | Project owner | AUTHORITATIVE | Owner accepts or changes product direction, scope, precedence or canonical ownership |
| [Repository agent policy](../../AGENTS.md) | Agent authority, risk classification, safeguards, review and merge rules | Engineering / project owner | AUTHORITATIVE | Agent authority, risk boundary, merge or execution policy changes |
| [Scoped documentation agent policy](../AGENTS.md) | Documentation reading order, source precedence application and docs-only change procedure | Documentation governance | AUTHORITATIVE | Documentation workflows, owners, status rules or validation requirements change |
| [Documentation index](../INDEX.md) | Entry point and deterministic links to project documentation and agent instructions | Documentation governance | AUTHORITATIVE | A document is added, moved, retired or changes owner |
| [Decision Register](DECISION_REGISTER.md) | Formal project-owner decisions and approval record | Project owner | AUTHORITATIVE | A formal decision is made, changed or superseded |
| [Risk Register](RISK_REGISTER.md) | Top-level risks and mitigation ownership | Risk / governance owner | AUTHORITATIVE | Risk likelihood, impact, treatment or accountability changes |
| [Values Register](VALUES_REGISTER.md) | Product values and ethical boundaries | Project owner / Product | AUTHORITATIVE | A value or non-negotiable boundary changes |
| [Product Blueprint Decision Model](PRODUCT_BLUEPRINT_DECISION_MODEL.md) | Decision-making model for product blueprint proposals | Product architecture | PROPOSED | Product decision rights or proposal/acceptance process changes |
| [Documentation and change governance](../governance/GOVERNANCE.md) | Document creation, ownership, change, deduplication and status rules | Documentation governance | AUTHORITATIVE | Documentation process or governance controls change |
| [Business Requirements Document](../01-product/BRD.md) | Business goals, stakeholder needs, processes and outcomes | Product / Business Analysis | AUTHORITATIVE | Business outcome, stakeholder need or process changes |
| [Product Requirements Document](../01-product/PRD.md) | Product scope, principles, user outcomes and release promises | Product owner | AUTHORITATIVE | Product scope, outcome, release promise or user-facing behavior changes |
| [Feature catalogue](../01-product/FEATURE_CATALOG.md) | Feature IDs, release, priority and dependencies | Product operations | AUTHORITATIVE | Feature is added, changed, deferred, dropped or dependency changes |
| [Feature specifications](../01-product/features/) | Detailed feature behavior, requirements, domain rules, acceptance criteria and tests across nine domain files | Named domain product owner | AUTHORITATIVE | Any feature behavior, requirement, decision, rule, criterion or test changes |
| [General business rules](../01-product/BUSINESS_RULES.md) | Cross-domain business rules (GEN-B) | Product / Business Analysis | AUTHORITATIVE | A rule is introduced, revised, retired or conflicts with another rule |
| [Functional Requirements Document](../01-product/FRD.md) | Behavior shared across multiple features | Product architecture | AUTHORITATIVE | Cross-feature behavior or shared functional state machine changes |
| [Non-functional requirements](../01-product/NFR.md) | Quality requirements, targets and constraints | Product + Engineering | AUTHORITATIVE | Quality target, measurement, scope or exception changes |
| [User journeys](../01-product/USER_JOURNEYS.md) | Canonical journey narratives and intended outcomes | UX / Product | AUTHORITATIVE | Actor path, user goal, decision, failure path or outcome changes |
| [User type and role catalogue](../01-product/USER_TYPE_AND_ROLE_CATALOG.md) | Persona, organization, role and system-actor taxonomy | Product + Identity/Access | PROPOSED | Actor taxonomy or purpose changes; formal role approval remains separate |
| [Actor lifecycle crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md) | Actor lifecycle routes and applicability mapping | Product + Identity/Access | DRAFT | Actor entry, activation, restriction, recovery or closure behavior changes |
| [Access control](../02-architecture/ACCESS_CONTROL.md) | Capability, role, permission, scope, grant, delegation and authorization rules | Identity / Security Architecture | AUTHORITATIVE | Any protected action, permission, role, scope or authorization condition changes |
| [System and domain architecture](../02-architecture/SYSTEM_ARCHITECTURE.md), [domain architecture](../02-architecture/DOMAIN_ARCHITECTURE.md) | System boundaries, product domains and cross-domain invariants | Principal Architect | AUTHORITATIVE | Domain boundary, system responsibility or cross-domain invariant changes |
| [Data architecture](../02-architecture/DATA_ARCHITECTURE.md), [data dictionary](../02-architecture/DATA_DICTIONARY.md) | Data ownership, storage/consistency model and entity definitions | Data Architecture | AUTHORITATIVE | Entity, field, source-of-truth, sensitivity, retention or deletion behavior changes |
| [API specification](../02-architecture/API_SPECIFICATION.md) | API and event contracts | API / Platform Architecture | AUTHORITATIVE | Operation, schema, event, error or compatibility contract changes |
| [Integration specification](../02-architecture/INTEGRATION_SPECIFICATION.md) | External and cross-domain integration contracts | Integration Architecture | AUTHORITATIVE | Provider, exchanged data, purpose, security, failure or exit contract changes |
| [Security specification](../02-architecture/SECURITY_SPECIFICATION.md) | Threat model, security controls and privacy design requirements | Security / Privacy | AUTHORITATIVE | Threat, control, trust boundary, data class or security requirement changes |
| [Master ecosystem flow](../03-experience/MASTER_ECOSYSTEM_FLOW.md) | Parent flow and cross-domain relationships | Principal Product / UX Architect | DRAFT | User entry, domain relationship, major transition or outcome changes |
| [Master screen transition catalogue](../03-experience/MASTER_SCREEN_TRANSITION_CATALOGUE.md) | Screen-to-screen edge inventory and transition contracts | UX Architecture | DRAFT | Screen entry/exit, action trigger, permission, destination or recovery path changes |
| [Screen inventory and specifications](../03-experience/SCREEN_INVENTORY.md), [screen specifications](../03-experience/SCREEN_SPECIFICATIONS.md) | Canonical screen identity, purpose and per-screen interaction contract | UX Architecture | AUTHORITATIVE | Screen, field, validation, state, responsive or accessibility behavior changes |
| [Information architecture](../03-experience/INFORMATION_ARCHITECTURE.md), [UX specification](../03-experience/UX_SPECIFICATION.md) | Navigation, interaction patterns and user-facing language | UX Architecture | AUTHORITATIVE | Navigation, interaction, wording or system-feedback patterns change |
| [Accessibility specification](../03-experience/ACCESSIBILITY.md) | Accessibility requirements and review methods | Accessibility owner / UX | AUTHORITATIVE | Standard, target, testing method or acceptance requirement changes |
| [Product traceability matrix](../05-project-management/REQUIREMENTS_TRACEABILITY.md) | Feature-level links across objectives, requirements, journeys, screens, rules, criteria and tests | Product Operations / Requirements Architecture | AUTHORITATIVE | Any linked feature artifact or requirement/verification reference changes |
| [Traceability and coverage framework](../05-project-management/TRACEABILITY_AND_COVERAGE_FRAMEWORK.md) | Required traceability relationships, status vocabulary and audit method | Requirements Architecture | PROPOSED | Traceability schema, coverage evidence or status semantics change |
| [Flow traceability matrix](../03-experience/FLOW_TRACEABILITY_MATRIX.md) | Journey, screen and flow mapping | UX / Requirements Architecture | DRAFT | Flow, screen, actor or test mapping changes |
| [Test strategy](../04-engineering/TEST_STRATEGY.md) | Verification methods, test levels, quality gates and product journey scenarios | Quality Engineering | AUTHORITATIVE | Test method, acceptance evidence or release gate changes |
| [Glossary](../GLOSSARY.md) | Canonical product, domain and technical terminology | Documentation governance + domain owners | AUTHORITATIVE | A term is introduced, changed, deprecated or found to be ambiguous |
| [Risk and open-decision crosswalk](../05-project-management/RISKS_AND_OPEN_DECISIONS.md) | Open decisions, assumptions, conflicts and risks requiring owner/professional input | Project owner / Risk owner | AUTHORITATIVE | An open question is answered, changed, blocked or escalated |
| [Greenfield blueprint audit](../05-project-management/GREENFIELD_BLUEPRINT_AUDIT.md) | Evidence-scoped audit of proposal coverage and limitations | Documentation governance | WORKING | New audit evidence changes coverage, validation or blocker status |

## Compatibility and non-authoritative files

| Document | Why it remains | Consumer / removal condition |
| --- | --- | --- |
| [Legacy feature registry](../registries/FEATURE_REGISTRY.md) | Automated tests still read its path | Remove only when every named test is migrated to canonical feature sources |
| [Legacy business-rule registry](../registries/BUSINESS_RULE_REGISTRY.md) | Automated tests still read its path | Remove only when every named test is migrated to canonical general/domain rules |

The compatibility files above must not be used as product requirements sources. Their status is deliberately separate from canonical rules and feature documents.

## Registration and change rules

1. Every current document under `docs/` must be reachable from [docs/INDEX.md](../INDEX.md), directly or through a clearly named sub-index. The index is navigation; this registry is ownership/status.
2. Every canonical subject has exactly one authoritative owner. Supporting documents link to that owner and identify themselves as derivative, draft or working.
3. A new canonical document requires a lasting subject, accountable owner, explicit status, update trigger, stable ID if required, a row in this registry, an entry in docs/INDEX.md and any affected SSOT ownership entry.
4. A rename, split, merge or retirement updates all links, index entries, ownership rows and automated consumers in the same change. Do not silently orphan a compatibility path.
5. PRs changing product behavior update the owning requirement/specification, business rule, journey, screen, decision, traceability and test references that are affected. Only affected records are changed; do not create speculative links.
6. A status change requires evidence. A document is not VALIDATED because it has been written, indexed, linted or merged.
7. Dated progress reports belong in Git history unless they are the current evidence record named by the registry. Superseded sources are labelled non-authoritative and removed when their consumer is migrated.
8. Reviewers check this registry whenever canonical ownership or document lifecycle changes. A registry row must never be the sole definition of product behavior.
