# Documentation and change governance

This page owns document lifecycle, creation, deduplication and change control. [docs/README.md](../README.md) is the documentation entry point; [docs/INDEX.md](../INDEX.md) is navigation; the [Document Registry](../00-governance/DOCUMENT_REGISTRY.md) owns document metadata and authority class. [AGENTS.md](../../AGENTS.md) owns agent permissions, risk classes R0 to R4 and merging. [CODE_REVIEW_SPEC.md](../engineering/CODE_REVIEW_SPEC.md) owns review method. [Engineering standards](../04-engineering/ENGINEERING_STANDARDS.md) own how software is built.

## 1. Authority

1. **What is intended?** [SSOT.md](../../SSOT.md) names the document that owns each subject. One document owns a subject; the others link to it.
2. **What exists?** The source, then migrations and configuration, then a test or deployment run that names its commit. No document proves that something exists.

A specification is not permission to build. The owner approves scope, R3 work and release. A document's place, length or a green check is not approval.

## 2. Documents

### Deterministic agent reading order

The deterministic sequence is: root [AGENTS.md](../../AGENTS.md) → [docs/README.md](../README.md) → scoped [docs/AGENTS.md](../AGENTS.md) and this Governance page → [SSOT.md](../../SSOT.md) → [docs/INDEX.md](../INDEX.md) and the [Document Registry](../00-governance/DOCUMENT_REGISTRY.md) → exact canonical owner → only affected dependencies. The README explains the hierarchy; the Index locates documents; the Registry records ownership, authority class and lifecycle. Do not treat a search excerpt, generated summary or stale crosswalk as an owner document.

The precedence of product truth is: applicable law and binding obligations; formal owner decisions in the Decision Register (which cannot waive law or safety); accepted SSOT direction and ownership map; the canonical owner document; derivative flow/crosswalk/index documents; then proposed and draft material. Root and scoped AGENTS files govern agent execution, not product meaning. Host adapters and skills cannot override them.

### Creating documents

Change an existing canonical document before creating one. A new file needs its own lasting subject and reader, a line in the SSOT and in the [index](../INDEX.md). Do not retain progress notes, dated audit packs, changelogs, or superseded document sets as current documentation; Git preserves revision history. Keep only current, useful requirements and their active SDD artifacts. Diagrams are Mermaid blocks in the document they explain.

### Manual semantic deduplication (required)

A person or agent who reads both passages decides whether they mean the same. A tool may find candidates; it does not decide, rewrite or delete.

| Class | What to do |
| --- | --- |
| Exact duplicate | Keep the owner's copy and link to it |
| Semantic duplicate: other words, same rule | Merge into the owner; keep what only the other text had |
| Partial overlap | Merge what is shared; keep each unique part |
| Contradiction | Do not choose silently. Ask the owner of the subject, or record it in [risks and open decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |
| Intentional repetition for another reader or tool | Keep it and name the owner |

Before removing a text, find the links, headings, identifiers and tools that depend on it and change them in the same change. A tool that cannot be changed in that change is named in the pull request. Removed text stays readable in Git.

### Human-owned specifications with Spec Kit support

A person accountable for the subject owns every requirement and approves its meaning. GitHub Spec Kit may structure drafts, guide clarification, create plans/tasks/checklists, and run read-only cross-artifact analysis. Template or agent output is a draft, never an authority: reviewers must verify facts, decisions, identifiers, links, and acceptance criteria against the canonical owners. Do not mechanically invent, rewrite, or synchronize requirement semantics. Read-only checks and searches are allowed. Any generated index or matrix requires owner approval, deterministic traceability to human-authored sources, and a documented validation path. Run implementation and convergence commands only when implementation is separately authorized and has actually occurred.

### Code references (no line numbers)

Never cite a line of a code file in a document. Name the file and the symbol, route, setting or table. A review comment on an exact head may point at a line.

### Identifiers

The [SSOT](../../SSOT.md) lists each family of identifiers and its owner. The [Document Registry](../00-governance/DOCUMENT_REGISTRY.md) records canonical document ownership and status. A number is never reused or renumbered.


## 3. Change classes

Use R0 to R4 in [AGENTS.md](../../AGENTS.md). The class follows the effect of the change, not its label. Every SQL migration is R3; production and destructive work is R4.

## 4. Traceability

A change to a feature updates its row in the [traceability matrix](../05-project-management/REQUIREMENTS_TRACEABILITY.md) in the same change. Never invent an identifier to fill a blank. The normative relationship contract and row-level minimum are in the [Traceability and Coverage Framework](../05-project-management/REQUIREMENTS_TRACEABILITY.md#9-traceability-and-coverage-framework-proposed).

For a behavior change, identify the affected business objectives, stakeholder requirements, feature/functional requirements, user types and roles, journeys, screens/actions, business rules and permissions, acceptance criteria, tests and release gates. Include system/automated actors, data, integrations, security and NFR references where relevant. If any link is not known, record the gap; do not infer or fabricate a link.


## 5. Status

Specified, built, verified and released are four different states, and none implies another. The blueprint holds only the first. The others are shown by source, exact test runs and deployment records.

## 6. Keeping documents in step

A change that alters behaviour changes its specification in the same change. Before editing, prepare an impact set: owner documents, identifiers, inbound/outbound links, journey and screen references, rules/permissions, acceptance criteria, tests, decisions, risks and integrations. Make all compatible updates in the same PR. Where an owner decision or professional input is missing, leave the affected status blocked and record the exact question.

When document ownership, path or lifecycle changes, update [SSOT.md](../../SSOT.md), [Document Registry](../00-governance/DOCUMENT_REGISTRY.md) and [docs/INDEX.md](../INDEX.md) together. Update [docs/README.md](../README.md) only when the hierarchy, reading order or source-authority boundaries change. A new canonical document must have a named accountable function, authority/status, update trigger and validation route. A document status change needs evidence; merge, formatting or link validation does not mean product approval.

An agent instruction file and its mirrors change together: `.agents/skills/` and `.claude/skills/` stay identical, and AGENTS.md stays under 8 KB.


## 7. Compatibility artifacts

A legacy file may remain only when a named consumer still depends on its path. It is not a source of product truth, must be labelled non-authoritative, and must have an owner and a removal condition. When that consumer can be updated safely, remove the compatibility artifact in the same reviewed change. Do not retain obsolete product specifications merely as an archive.

## 8. Decision records and glossary

The [Decision Register](../00-governance/DECISION_REGISTER.md) is the sole formal owner-decision record. A record includes ID, outcome, date, named decision-maker, material alternatives/rationale and affected canonical documents. Open decisions, assumptions, proposals and agent recommendations remain in their respective open registers; they are not approvals. A behavior change caused by a decision updates the SSOT acceptance record, owner document and traceability in the same PR.

The [Glossary](../GLOSSARY.md) owns canonical term meanings. New or changed terms require an owner, definition, distinction from adjacent concepts, preferred wording, affected documents and update date. Automated checks can detect duplicate term labels or explicit prohibited aliases; they cannot decide whether two passages have the same meaning. A suspected semantic conflict requires human review and must not be mass-replaced automatically.

## 9. What agent automation can and cannot do

The procedure is the autonomous-engineering skill; it grants no authority. By the owner's decision of 2026-12-24 it is a baseline and not a limit, and the order of priority is: product outcome, evidence and truth, user and business requirements, security and integrity, adaptive lifecycle, agent organization, tools and technology, documentation and governance. That decision removed no approval.

- Nothing runs between sessions unless it was scheduled. Assigning an issue does not start an agent.
- The review gate checks the exact head and base. The ruleset "Protect main" has required it since 2026-12-25, so a failed or missing gate blocks the merge.
- Client settings are a second line of defence, not a sandbox.
- Secrets, repository rules, production access and merging stay with the owner.
- The setup is judged by results: escaped defects, repeated findings, time to a verified fix.
