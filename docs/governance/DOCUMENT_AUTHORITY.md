# TalentSphere — Document authority model

> **Lifecycle:** PROPOSED  
> **Authority:** proposal aligned to the existing governance rules; not yet owner-ratified.  
> **Controlling documents until ratification:** docs/governance/GOVERNANCE.md, docs/INDEX.md and repository-root AGENTS.md.  
> **Baseline source:** main at `2ad1143bb934a65b482263ab1faca51738b447d6` (2026-12-21).

## 1. Purpose

This proposal makes the existing authority rules easier to apply during documentation changes. It does not replace the current governance policy, promote the unratified blueprint, certify implementation, allocate identifiers or make product decisions.

The proposed record-level owner map is in DOCUMENT_REGISTRY.md. That registry intentionally distinguishes a canonical document from a document that merely links to, summarizes or visualizes it.

## 2. Two different questions

Every documentation statement must answer both questions:

1. **What is intended?** Use SSOT and the specialist source that owns the relevant approved requirement, business rule, journey or decision. Approval is explicit and scoped; document location, completeness or age does not imply approval.
2. **What exists?** Use checked-in source, database migrations, configuration and exact-run test/deployment evidence. ARCHITECTURE.md is the maintained as-built explanation, but cannot override contrary source evidence.

Never use an old report, target blueprint, generated graph or implementation tracker as proof that an application behavior currently exists.

## 3. Authority precedence

Apply the following precedence only within the statement being evaluated.

### 3.1 Implementation and runtime claims

1. Checked-in implementation at the exact commit: route registration, domain logic, UI, state handling, database migrations/schema, authorization and configuration.
2. Exact-run automated or manual test evidence for the specific assertion and revision.
3. Environment-specific deployment and operational evidence for claims about a deployed environment.
4. docs/ARCHITECTURE.md as the maintained as-built narrative.
5. Generated technical maps and indexes, only as navigational aids.
6. Dated reports and history, as provenance that must be revalidated.

A source file or route is not proof that every edge case is correct. A passing test is evidence only for the assertions it executes. A route existing in code is not evidence that the corresponding UI journey is reachable.

### 3.2 Intended product behavior

1. docs/SSOT.md owns the canonical project and system definition.
2. The specialist owner documents listed in DOCUMENT_REGISTRY.md own their bounded subject, such as feature identity, business rules, journeys, API contracts, data, security and quality.
3. docs/product/PRD.md supplies product/business detail within the authority and approval rules already recorded in GOVERNANCE.md.
4. docs/blueprint/ and docs/archive/target-blueprint/ remain unratified proposals; they do not supersede SSOT.
5. Historical reports explain prior analysis, not current requirements unless a current owner has adopted the relevant content.

A specialist document may explain a requirement but must not create a competing definition. Conflicts remain visible until an authorized owner resolves them.

### 3.3 Decisions and identifiers

Decision identifiers are source-qualified where namespaces overlap. ADR-001 through ADR-011 in SSOT and ARCHITECTURE are not aliases. Detailed decision records remain in engineering/DECISIONS.md where the crosswalk points to them.

Feature, business-rule and journey identifiers remain owned by their existing registers. GAP and ADR collisions remain source-qualified. No renumbering, zero-padding, aliasing, re-use or global namespace migration is authorized by this proposal.

## 4. Authority matrix location

The single proposed record-level authority matrix is DOCUMENT_REGISTRY.md, section 2. The matrix defines a canonical owner per listed subject, its authority role, lifecycle, accountable owner state and verification scope.

The registry is intentionally conservative:
- It records repository paths as provisional document identities; no DOC-* identifiers are allocated.
- Accountable owners remain UNASSIGNED where the repository has no recorded assignment.
- UNVERIFIED is used where the baseline did not revalidate the document's full content.
- Generated and historical documents are not promoted to canonical owners.
- One subject must have no more than one canonical owner in the registered set.

The registry is currently a proposed control document. Until an owner ratifies it, existing GOVERNANCE.md and INDEX.md remain controlling. The required manual semantic-deduplication procedure is defined by controlling `GOVERNANCE.md` §2; this proposal does not create a second procedure. Structural validators cannot establish semantic equivalence, and no complete corpus-wide semantic review is claimed by this baseline.

## 5. Required lifecycle vocabulary

Use only the following lifecycle values when an owner-approved registry record is changed:

| Lifecycle | Meaning |
| --- | --- |
| CURRENT | Maintained document in active use; does not mean every statement is approved or implemented. |
| PROPOSED | Unratified proposal; cannot override an approved source. |
| APPROVED | Explicitly approved by the authorized owner for the stated scope. |
| SUPERSEDED | Replaced by a named successor; preserve the record and migration pointer. |
| HISTORICAL | Retained evidence/provenance; not current authority without revalidation. |
| GENERATED | Output of the documentation generators removed on 2026-12-21: a frozen snapshot of the commit it names, maintained by hand; its source inputs own its meaning. No new generated documents ([GOVERNANCE.md §2](GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)). |
| DEPRECATED | Retained but no longer recommended for new use; successor or reason must be stated. |
| UNVERIFIED | Ownership, accuracy, provenance or current status has not been re-established. |

Lifecycle applies to the document record. Requirement maturity, implementation state, verification state and release readiness remain separate dimensions as defined in GOVERNANCE.md.

## 6. Ownership rules

- Canonical ownership means one source owns the definition. It does not mean that an accountable human owner has been assigned.
- Record the accountable owner only when supported by CODEOWNERS, an explicit decision or another maintained owner record.
- The current GOVERNANCE.md records that accountable roles for canonical documents outside existing CODEOWNERS paths remain an owner decision. This proposal therefore does not assign a person or team.
- When ownership is missing, write UNASSIGNED — OWNER DECISION REQUIRED. Do not infer ownership from the last committer, document author, directory name or GitHub repository administrator.
- If a document moves, preserve its path history and create an explicit old-path to new-path mapping. Do not silently reuse a retired identity.

## 7. Evidence and conflict handling

For each material correction:

1. Cite the exact source path, symbol, migration, test assertion or dated decision.
2. Record the exact commit for source-derived claims.
3. Separate target intent from as-built facts.
4. Preserve competing statements when evidence or authority is unresolved.
5. Record the owner decision required, rather than choosing a business policy.
6. Update the canonical owner first, then update indexes and generated views.
7. Run structural and reference checks; report semantic, implementation and evidence checks separately.

A structural validator cannot prove semantic agreement. A valid link cannot prove that its target is authoritative. A green workflow cannot approve a product decision.

## 8. Agent context and read order

Use docs/INDEX.md for task-context paths. Load only:
- The relevant SSOT section.
- The authoritative feature, business-rule or journey record.
- The relevant API, database, security or architecture source.
- Implementation evidence and tests for the exact change.
- Applicable tracker and gap rows.
- The relevant decision and owner approvals.

Do not require agents to read the entire archive, all historical reports, the entire blueprint or all generated maps for every task.

## 9. Owner decisions still required

1. Ratify or amend this proposed authority model and its registry.
2. Assign accountable owners to canonical documentation subjects.
3. Decide whether a document-ID namespace is wanted; no DOC-* family is adopted.
4. Approve any metadata/frontmatter pilot and migration policy before requiring fields across legacy files.
5. Decide unresolved ADR, GAP and business-rule namespace conflicts only through their existing owner decisions.
6. Approve any archive, consolidation, supersession or deletion after a per-file information-preservation review.

Until these decisions are made, this document remains PROPOSED and does not supersede existing governance.
