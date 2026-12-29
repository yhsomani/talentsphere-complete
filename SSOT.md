# TalentSphere: single source of truth

Start here. This page says what TalentSphere is, which current design defaults guide the blueprint and which document owns each subject. When two documents disagree, the owner named here is right and the other is corrected.

**Status.** This is the target blueprint for a product planned from zero. It states what should be built. It takes effect when the owner accepts it, and it does not by itself approve any work. What the owner has accepted so far is listed in the acceptance record below. It is not a description of any software and says nothing about progress.

## Authority, Precedence, and Acceptance Record

- **Precedence ladder:** Applicable law and binding obligations > formal owner decision (which cannot waive law or safety) > `SSOT.md` acceptance record and document-ownership map > the subject's canonical owner document > derivative/supporting documents. For agent execution authority, root [AGENTS.md](AGENTS.md) and the nearest scoped AGENTS.md govern; host adapters and skills are subordinate.
- **Stricter-side rule:** Where two documents disagree and no ladder level resolves it, build to the stricter side wherever a value protects people (safety, privacy, security, accessibility), record the conflict in [Risks and open decisions](docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md), and escalate. Never silently choose.
- **Acceptance record:** Owner approved `OD-A01` (full `R1`–`R5` committed scope), `OD-A02` (broad Indian final-year student + startup launch), and `OD-A03` (in-pilot real payment test with one primary stream) on `2026-12-25`, and `OD-A16` (apply the 28 December proposals and settle CF-62 to CF-83, with confirmations still needed as listed in the register) on `2026-12-28`, and `OD-A17` (apply GAP-447 to GAP-530 from the 29 December document review; no legal advice taken) on `2026-12-29`. Pending owner decisions `OD-A04`…`OD-A15` and `OD-01`…`OD-44` are tracked in [Decision Register](docs/00-governance/DECISION_REGISTER.md) and [Risks and Open Decisions](docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md).

## The product in one paragraph

TalentSphere is one connected platform for learning, proving, showing and using skills. A person has one identity and one body of evidence. Courses, assessments, projects, internships, communities and work add to it. Employers, institutions and clients see what the person chooses to share, with its source and strength, and act on it. People who teach, mentor, organize or work independently earn through the same platform.

**Mission:** give everyone a fair way to prove what they can do, and give organizations a reliable reason to believe it.

## Current design defaults

The rows below are the current normative design defaults used to keep the blueprint coherent. They are **not evidence of project-owner approval** beyond the items recorded in the Acceptance Record above. The blueprint takes effect only when the owner accepts it. Formal project decisions are recorded in [Decision Register](docs/00-governance/DECISION_REGISTER.md) and [Risks and open decisions §6](docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md#6-decisions-taken), with a date, a named decision-maker and the documents changed. The Decision Register is the only formal owner-decision record; working assumptions never become approvals by appearing in a table.

| Subject | Current design default | Owner document |
| --- | --- | --- |
| Core asset | Evidence with a source, a date and a strength from E0 to E4 | [Domain architecture §7](docs/02-architecture/DOMAIN_ARCHITECTURE.md#7-evidence-strength) |
| Who decides about people | A named person. Software advises and explains | [Business rules](docs/01-product/BUSINESS_RULES.md) |
| Scores | No single score for a person | [PRD §3](docs/01-product/PRD.md#3-principles) |
| Entry market | Indian final-year students, graduates and early-career people, with startups and small businesses | [Competitive strategy](docs/01-product/COMPETITIVE_STRATEGY.md) |
| Accounts | One account, many capabilities, one active context | [Access control](docs/02-architecture/ACCESS_CONTROL.md) |
| Age | 18 and over until R3; then 13 to 17 with verified guardian consent and strong limits | [Security](docs/02-architecture/SECURITY_SPECIFICATION.md) |
| Architecture | One modular application; code execution, media, workers and live rooms run apart | [System architecture](docs/02-architecture/SYSTEM_ARCHITECTURE.md) |
| Money | Licensed partners hold and split funds; the platform keeps a double-entry ledger | [Business model](docs/01-product/BUSINESS_MODEL.md) |
| AI | One governed gateway; labelled, optional, confirmed by a person | [Trust and platform features](docs/01-product/features/trust-platform.md) |
| Never sold | Verification results, credibility, fit, reviews, personal data | [Business model](docs/01-product/BUSINESS_MODEL.md) |

## Spec-Driven Development

| Artifact | Owns |
| --- | --- |
| [TalentSphere Constitution](.specify/memory/constitution.md) | Product principles and the Spec Kit workflow guardrails |
| [Platform product specification](specs/001-talent-sphere-platform/spec.md) | Cross-domain user outcomes, requirements, acceptance, constraints, and traceability entry points |
| [Platform plan](specs/001-talent-sphere-platform/plan.md) | Target solution approach and document architecture; not implementation authorization |
| [Platform tasks](specs/001-talent-sphere-platform/tasks.md) | Current documentation-completeness tasks only |
| [Spec Kit operating guide](.specify/README.md) | Setup, commands, templates, and how to create future bounded feature specifications |

The Spec Kit platform specification is a cross-domain layer. The canonical documents below remain the detailed owners; Spec Kit artifacts must link to them rather than create competing copies.

**Greenfield proposal under review (not accepted):** [DOC-PROD-002](specs/002-greenfield-ecosystem-blueprint/spec.md) challenges the current product boundaries and adds a discovery/capability model. Its companion [research register](specs/002-greenfield-ecosystem-blueprint/research.md), [capability map](docs/01-product/ECOSYSTEM_CAPABILITY_MAP.md), [actor catalogue](docs/01-product/USER_TYPE_AND_ROLE_CATALOG.md), [actor lifecycle crosswalk](docs/01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md), [journey architecture](docs/01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md), [journey reconciliation crosswalk](docs/01-product/JOURNEY_RECONCILIATION_CROSSWALK.md), [master ecosystem flow](docs/03-experience/MASTER_ECOSYSTEM_FLOW.md), [screen transition catalogue](docs/03-experience/MASTER_SCREEN_TRANSITION_CATALOGUE.md), [cross-role swimlane register](docs/03-experience/CROSS_ROLE_HANDOFF_AND_SWIMLANE_REGISTER.md), [decision point catalogue](docs/03-experience/DECISION_POINT_CATALOGUE.md), [state/recovery audit](docs/03-experience/STATE_AND_RECOVERY_AUDIT_REGISTER.md), [flow traceability crosswalk](docs/03-experience/FLOW_TRACEABILITY_MATRIX.md#7-parent-flow-traceability-crosswalk-draft), [logical architecture](docs/02-architecture/DOMAIN_ARCHITECTURE.md#9-logical-product-architecture-proposed) and [gap register](docs/01-product/GAP_REGISTER.md) are review artifacts only, except that GAP-401 to GAP-440 were approved under `OD-A16`, and GAP-447 to GAP-530 under `OD-A17`, and are written into the owning specifications. Until the project owner records acceptance in the Decision Register and updates this SSOT acceptance record, existing accepted decisions and canonical document owners remain in force. No feature, release, legal position, budget or vendor is approved by the proposal.

## Documents and what each one owns

### Governance

| Document | Owns |
| --- | --- |
| [Documentation entry point](docs/README.md) | Deterministic reading order and architecture of the documentation ecosystem; no product authority |
| [Decision register](docs/00-governance/DECISION_REGISTER.md) | Recorded owner and counsel decisions (`OD-A*`) |
| [Values register](docs/00-governance/VALUES_REGISTER.md) | Thresholds, limits and safety values that several documents use, each with its status |
| [Documentation governance](docs/governance/GOVERNANCE.md) | Authority, deduplication, change control and hand-authoring rules |
| [Document registry](docs/00-governance/DOCUMENT_REGISTRY.md) | Canonical document owner, authority, status, update trigger and compatibility lifecycle |

### Product

| Document | Owns |
| --- | --- |
| [BRD](docs/01-product/BRD.md) | Business objectives, customers, stakeholders, processes, success measures |
| [Competitive strategy](docs/01-product/COMPETITIVE_STRATEGY.md) | Market evidence with sources, positioning, entry sequence |
| [Business model](docs/01-product/BUSINESS_MODEL.md) | Revenue streams, plans, commercial policy |
| [PRD](docs/01-product/PRD.md) | Vision, principles, scope, product behaviour, release promises |
| [Feature catalogue](docs/01-product/FEATURE_CATALOG.md) | Every feature's ID, release, priority and dependencies |
| [Feature specifications](docs/01-product/features/) | The full behaviour, rules, criteria and tests of each feature, in nine files |
| [Functional requirements](docs/01-product/FRD.md) | Behaviour shared by many features |
| [Non-functional requirements](docs/01-product/NFR.md) | Quality targets |
| [User journeys](docs/01-product/USER_JOURNEYS.md) | How people and organizations reach a goal across features |
| [Business rules](docs/01-product/BUSINESS_RULES.md) | Rules that bind every domain |

### Architecture

| Document | Owns |
| --- | --- |
| [System architecture](docs/02-architecture/SYSTEM_ARCHITECTURE.md) | Structure, technology decisions, product-specific cross-domain invariants and workload profiles |
| [Domain architecture](docs/02-architecture/DOMAIN_ARCHITECTURE.md) | Boundaries; registers of entities, events and integrations |
| [Data architecture](docs/02-architecture/DATA_ARCHITECTURE.md) | Storage, consistency, tenancy, protection of data |
| [Data dictionary](docs/02-architecture/DATA_DICTIONARY.md) | Data conventions, and each entity in nine parts |
| [API specification](docs/02-architecture/API_SPECIFICATION.md) | API and event conventions, and each contract in nine parts |
| [Integration specification](docs/02-architecture/INTEGRATION_SPECIFICATION.md) | Contracts between domains and with outside systems |
| [Access control](docs/02-architecture/ACCESS_CONTROL.md) | Capabilities, roles, permissions, delegation |
| [Security specification](docs/02-architecture/SECURITY_SPECIFICATION.md) | Threats, controls, privacy, legal design inputs |

### Experience

| Document | Owns |
| --- | --- |
| [Information architecture](docs/03-experience/INFORMATION_ARCHITECTURE.md) | Navigation, homes, addresses |
| [UX specification](docs/03-experience/UX_SPECIFICATION.md) | Interaction patterns, wording |
| [Screen specifications](docs/03-experience/SCREEN_SPECIFICATIONS.md) | Screen conventions, and each screen and field in nine parts |
| [Design system](docs/03-experience/DESIGN_SYSTEM.md) | Tokens and components |
| [Accessibility](docs/03-experience/ACCESSIBILITY.md) | Accessibility rules and checks |

### Engineering

| Document | Owns |
| --- | --- |
| [Engineering standards](docs/04-engineering/ENGINEERING_STANDARDS.md) | How software and documents are changed |
| [Test strategy](docs/04-engineering/TEST_STRATEGY.md) | How requirements are verified |
| [Production-readiness crosswalk](docs/04-engineering/PRODUCTION_READINESS_CROSSWALK.md) | Maps supplied engineering, interaction and launch requirements to their canonical owners; does not duplicate them |
| [Deployment and operations](docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md) | Environments, release, recovery, incidents |
| [Observability and reliability](docs/04-engineering/OBSERVABILITY_AND_RELIABILITY.md) | Signals, service objectives, alerts |

### Planning

| Document | Owns |
| --- | --- |
| [Roadmap](docs/05-project-management/IMPLEMENTATION_ROADMAP.md) | Initiatives, order, exit conditions; tasks in nine [backlog](docs/05-project-management/backlog/) files |
| [Traceability](docs/05-project-management/REQUIREMENTS_TRACEABILITY.md) | Links from objective to task for every feature |
| [Risks and open decisions](docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md) | Risks and top-level mitigations, assumptions to test, questions only the owner, counsel or finance can answer |
| [Glossary](docs/GLOSSARY.md) | The meaning of terms |

## How to read it

For agent and contributor reading order, first read [root AGENTS.md](AGENTS.md), then [docs/README.md](docs/README.md) for the documentation map. For docs work, also read [docs/AGENTS.md](docs/AGENTS.md) and [Documentation Governance](docs/governance/GOVERNANCE.md). Then read this SSOT, [docs/INDEX.md](docs/INDEX.md) for navigation, and the [Document Registry](docs/00-governance/DOCUMENT_REGISTRY.md) for owner, authority and lifecycle. Finally read the exact subject owner, its dependencies and relevant decision/risk records. The scoped policy defines task-specific sequences.

| You are | Read in this order |
| --- | --- |
| New to the project | This page, PRD, user journeys, glossary |
| Building a feature | Its catalogue row, its feature specification, then the data, API, screen and backlog parts with the same file name, then the FRD |
| Changing how two domains work together | Domain architecture, integration specification |
| Deciding a price, policy or legal question | Business model, risks and open decisions |
| Preparing a release | Roadmap, NFR, test strategy, deployment and operations |

## Identifiers

| Form | Meaning | Defined in |
| --- | --- | --- |
| `LRN-F03` | Feature | Feature catalogue |
| `LRN-F03.U1`, `.R1`, `.A1`, `.T1` | User story, requirement, acceptance criterion, test | Feature specification |
| `LRN-B01`, `GEN-B01` | Domain rule, general rule | Feature specification, business rules |
| `LRN-S01`, `LRN-S01.title` | Screen, field | Screen parts |
| `LRN-E01` | Entity | Domain architecture; attributes in data parts |
| `LRN-P01` | API operation | API parts |
| `LRN-V01` | Event | Domain architecture; payload in API parts |
| `INT-01` | Integration | Domain architecture; contract in integration specification |
| `LRN-K01`, `LRN-W01` | Epic, engineering task | Backlog parts |
| `BO-1`, `SR-01`, `UJ-01` | Business objective, stakeholder requirement, journey | BRD, BRD, user journeys |
| `FR-01`, `NFR-SEC-01` | Shared functional requirement, quality requirement | FRD, NFR |
| `CTL-01`…`CTL-73`, `TSP-01`…`TSP-07` | Security controls, TalentSphere-specific cross-domain test scenarios | Security specification, test strategy |
| `DEC-01`, `OD-01`, `RSK-01`, `AS-01` | Decision, open decision, risk, assumption (a letter may follow `AS-`) | System architecture; risks; the document that uses it |
| `CF-01`, `MI-01` | Recorded conflict, interaction record | Risks and open decisions; design system |

An identifier is never reused or renumbered.

## Rules for these documents

1. One subject has one owner. Other documents link to it.
2. Only the current blueprint is kept. No archives, dated reports or superseded versions; Git holds the past.
3. A change to a feature updates its specification, data, API, screen, backlog and traceability rows in one change.
4. "Requirement" is agreed. "Assumption" and "(config)" are not facts and carry a way to test them.
5. No document claims that something is built, tested, compliant or in use. Progress is tracked outside the blueprint.
6. Market and legal statements name their source and date, and are checked again before use.
