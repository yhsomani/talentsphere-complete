# Documentation and change governance

This page owns the rules that agents and checks need about authority and documents. [AGENTS.md](../../AGENTS.md) owns what an agent may do, risk classes R0 to R4 and merging. [CODE_REVIEW_SPEC.md](../engineering/CODE_REVIEW_SPEC.md) owns how a change is reviewed. [Engineering standards](../04-engineering/ENGINEERING_STANDARDS.md) own how the product is built.

## 1. Authority

1. **What is intended?** [SSOT.md](../../SSOT.md) names the document that owns each subject. One document owns a subject; the others link to it.
2. **What exists?** The source, then migrations and configuration, then a test or deployment run that names its commit. No document proves that something exists.

A specification is not permission to build. The owner approves scope, R3 work and release. A document's place, length or a green check is not approval.

## 2. Documents

### Creating documents

Change an existing document before creating one. A new file needs its own lasting subject and reader, a line in the SSOT and in the [index](../INDEX.md). Progress notes, summaries, dated reports and archives are not kept in the repository (except owner-authorized audit packs under `docs/06-audit/<date>/`). Diagrams are Mermaid blocks in the document they explain.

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

### Documentation is authored by hand (no generators)

Someone who understands the subject writes every document. No script, template or job generates, rewrites or synchronizes one. Read-only checks and searches are allowed, and so are editing tools that apply text an agent has written.

### Code references (no line numbers)

Never cite a line of a code file in a document. Name the file and the symbol, route, setting or table. A review comment on an exact head may point at a line.

### Identifiers

The [SSOT](../../SSOT.md) lists each family of identifiers and its owner. A number is never reused or renumbered.

## 3. Change classes

Use R0 to R4 in [AGENTS.md](../../AGENTS.md). The class follows the effect of the change, not its label. Every SQL migration is R3; production and destructive work is R4.

## 4. Traceability

A change to a feature updates its row in the [traceability matrix](../05-project-management/REQUIREMENTS_TRACEABILITY.md) in the same change. Never invent an identifier to fill a blank.

## 5. Status

Specified, built, verified and released are four different states, and none implies another. The blueprint holds only the first. The others are shown by source, exact test runs and deployment records.

## 6. Keeping documents in step

A change that alters behaviour changes its specification in the same change. An agent instruction file and its mirrors change together: `.agents/skills/` and `.claude/skills/` stay identical, and AGENTS.md stays under 8 KB.

## 7. Earlier documents

Documents from before the blueprint were removed on 2026-12-25 on the owner's instruction. Four of them stay as inputs of tests and are listed in the [index](../INDEX.md#files-that-tests-read). They have no authority. Commit `4ed434a` on `main` is the last that holds them all.

## 8. What agent automation can and cannot do

The procedure is the autonomous-engineering skill; it grants no authority. By the owner's decision of 2026-12-24 it is a baseline and not a limit, and the order of priority is: product outcome, evidence and truth, user and business requirements, security and integrity, adaptive lifecycle, agent organization, tools and technology, documentation and governance. That decision removed no approval.

- Nothing runs between sessions unless it was scheduled. Assigning an issue does not start an agent.
- The review gate checks the exact head and base. The ruleset "Protect main" has required it since 2026-12-25, so a failed or missing gate blocks the merge.
- Client settings are a second line of defence, not a sandbox.
- Secrets, repository rules, production access and merging stay with the owner.
- The setup is judged by results: escaped defects, repeated findings, time to a verified fix.
