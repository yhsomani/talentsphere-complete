# Documentation consolidation plan

A working plan for the owner's request of 2026-12-29: one source of truth in focused documents, so that a person or an agent reads the least needed for a task. It approves no product change. It is removed when the last batch is done.

## 1. Rules

- One fact has one owner; other places link to it. Identifiers never change.
- A file is removed only after its unique content, identifiers, incoming links and test or script readers have a new home.
- Each batch keeps the four documentation checks passing.
- `PROPOSED` and unapproved material keeps its label when it moves.

## 2. Decisions taken for the structure

The owner asked the agent to decide where possible. Each can be reversed.

| Choice | Reason |
| --- | --- |
| A folder per module, with one file per feature under `spec/`, not one `SPEC.md` | One file would be 59,000 to 79,000 words; a task about one feature needs about 3,000 |
| `core/` documents are short maps that link to the owners | The architecture documents alone are about 90,000 words; merging them recreates the problem |
| Access control, security, integrations, data, design system, accessibility and UX stay standalone | Each is a focused subject with its own readers |
| Business model, competitive strategy and journeys stay outside the six core documents | None of the six owns them |

## 3. Target

| Core map | Points to |
| --- | --- |
| `core/PRODUCT.md` | BRD, PRD, business model, competitive strategy |
| `core/REQUIREMENTS.md` | Feature catalogue, business rules, FRD, [feature modules](../features/README.md) |
| `core/EXPERIENCE.md` | Roles, journeys, information architecture, screen inventory, UX and accessibility |
| `core/ARCHITECTURE.md` | System, domain, data, API, integration, access and security documents |
| `core/QUALITY.md` | NFR, test strategy, observability, production readiness |
| `core/ROADMAP.md` | Implementation roadmap, backlogs, risks and open decisions |

`governance/DECISIONS.md` and `governance/RISKS.md` become the homes of decisions and risks, and `reference/GLOSSARY.md` of terms.

## 4. Batches

| Batch | Work | State |
| --- | --- | --- |
| 1 | One folder per module; links and validator follow; stale traceability ranges repaired | Done |
| 2 | Restore the `ADR-nnn` decisions that code and documents still cite, from `git show 044f6bbd^:docs/engineering/DECISIONS.md`, [history file](../governance/DECISIONS.md) | Done |
| 3 | Write the six [core maps](../core/PRODUCT.md) | Done |
| 4 | Split each `SPEC.md`: shared rules stay, one file per feature in `spec/` | Done |
| 5 | Retire the repeated parts of `FLOWS.md` after keeping every branch that the screen text does not state | Done |
| 6 | Fold unique items from `specs/` into their owners, then remove the old planning files | Waits for the owner: `specs/` is named in SSOT.md as an owner |
| 7 | Generate the screen inventory and traceability tables by script | Waits for the owner decision on generated indexes (`OD-A11`) |

## 5. Open findings

| Finding | Needs |
| --- | --- |
| `HYP-001` onwards means different things in two files under `specs/002-greenfield-ecosystem-blueprint/` | Owner: which numbering stays |
| Code cites `GAP-nnn` numbers of the removed register, and the current gap register reuses numbers with other meanings | Resolved: [cited gap numbers](../governance/CITED_GAPS.md) |
| Session and password design differ between the specifications and the code | A security decision; the specifications stay the target |
| Recovery point objective appears as 5 minutes and as 24 hours | Owner: which applies to which stage |
| Different risk class scales and merge wording exist across governance files | Reconcile with `AGENTS.md`, which wins |
