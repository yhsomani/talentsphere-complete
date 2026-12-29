# Spec Kit for TalentSphere

TalentSphere uses [GitHub Spec Kit](https://github.com/github/spec-kit) and its Spec-Driven Development (SDD) workflow to define product intent before implementation.

## Project structure

```text
.specify/
├── README.md
├── memory/
│   └── constitution.md
└── templates/
    ├── spec-template.md
    ├── plan-template.md
    ├── tasks-template.md
    └── checklist-template.md

specs/
├── 001-talent-sphere-platform/
│   └── spec.md
└── 002-greenfield-ecosystem-blueprint/   (proposal, not accepted)
```

## Authority boundary

- `SSOT.md` remains the top-level authority map and document precedence.
- `docs/01-product/` owns business requirements, product requirements, feature identities, detailed feature behaviour, cross-domain rules, and journeys.
- `docs/02-architecture/` owns target architecture, domain boundaries, data, API, integration, access control, and security specifications.
- `docs/03-experience/` owns information architecture, screen behaviour, design system, and accessibility.
- `docs/04-engineering/` owns engineering standards, test strategy, operational readiness, and reliability requirements.
- `docs/05-project-management/` owns roadmap, traceability, risks, dependencies, and open decisions.
- `specs/001-talent-sphere-platform/` is the Spec Kit entry specification for the complete product. It connects those owners through user outcomes and cross-domain acceptance; it does not replace or duplicate their detailed requirements.
- A future bounded feature gets its own numbered `specs/NNN-feature-name/` folder with `spec.md`, `plan.md`, `tasks.md`, and relevant research, data, contracts, quickstart, and checklists.

## Install the official toolkit

Spec Kit requires Python 3.11+, `uv`, and a supported coding-agent integration. Follow the current [official installation guide](https://github.github.io/spec-kit/installation.html). The usual installation is:

```bash
uv tool install specify-cli
```

For an existing repository, the official guide uses `specify init --here --force --integration <key>`. This project already contains project-local constitution and template overrides. Review the initialization diff carefully before accepting any overwrite; preserve the TalentSphere-specific files under `.specify/`.

Choose the integration key documented by the current Spec Kit release for your agent. Invoke the generated skills in the agent chat, not as terminal commands. Git integration is optional.

## Workflow

For each bounded feature, run the commands separately and review each artifact before continuing:

```text
/speckit-specify <user outcome and constraints>
/speckit-clarify <focus area>
/speckit-plan <architecture and technical constraints>
/speckit-checklist
/speckit-tasks
/speckit-analyze
/speckit-implement
/speckit-converge
```

The exact invocation syntax depends on the selected integration. GitHub Copilot's skills mode commonly uses `/speckit-*`; other agents may use a different prefix. Consult the [official command reference](https://github.github.io/spec-kit/reference/agentic-sdd.html).

A feature folder may add its own contract file only when it has a lasting consumer and a clear owner, and the canonical owner document links to it. One contract is never kept in two places.

### Status words

- **Draft:** content exists but has not passed review.
- **Needs clarification:** material behaviour or a decision is unknown.
- **Ready for plan:** requirements are testable enough to design.
- **Approved:** the named decision-maker accepted the stated scope.
- **Implemented, verified, released:** each needs its own implementation, test or deployment evidence; no specification grants them.

## TalentSphere-specific operating rules

1. Read the constitution, `SSOT.md`, and the owning canonical documents before changing a specification.
2. Specify the user-visible outcome first. Do not put stack choices in `spec.md`; put solution choices in `plan.md`.
3. Resolve ambiguities that materially affect privacy, safety, payments, legal exposure, permissions, or user outcomes before planning.
4. Keep existing domain IDs and requirement IDs. New IDs must follow the owning document's convention and be unique.
5. Link to the canonical feature, business-rule, journey, data, API, screen, test, and roadmap documents. Do not copy them into a second authority.
6. Keep assumptions, proposals, open decisions, and owner-approved decisions visibly distinct.
7. Use `/speckit-analyze` before implementation. It is a read-only quality gate.
8. Run `/speckit-implement` only after explicit authorization. A request to improve documents does not authorize code changes.
9. Run `/speckit-converge` only after the implementation tasks have been executed. It is not a substitute for requirements analysis.
10. Never treat a checklist as proof that code works or a product is compliant.

## Process provenance

The templates in this directory are project-local adaptations of the public Spec Kit SDD artifacts. The core method and command lifecycle are documented by [GitHub Spec Kit](https://github.com/github/spec-kit) and its [Agentic SDD reference](https://github.github.io/spec-kit/reference/agentic-sdd.html). Review upstream changes before upgrading local overrides.
