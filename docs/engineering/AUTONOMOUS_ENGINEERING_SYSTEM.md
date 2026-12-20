# TalentSphere autonomous engineering system

**Purpose:** record the rationale, target boundaries and known capability gaps for repository engineering automation. This is a design/rationale document, not an execution manual.

**Authority:** [repository-root AGENTS.md](../../AGENTS.md) owns permissions, risk classes, approvals and merge rules. The autonomous-engineering skill owns the task procedure. CODE_REVIEW_SPEC.md owns detailed review methodology. This document must not duplicate those procedures.

## Why this system exists

Substantial repository work spans product intent, implementation, data, security, tests, CI, documentation and operations. A single coding session can lose context or mistake a plan for evidence. The target is one accountable orchestrator that reconstructs the relevant system, makes evidence-backed decisions, coordinates bounded specialist analysis, implements within authority, verifies independently and leaves a durable handoff.

The objective is risk reduction and verified delivery, not agent count, token volume, code volume or report length. More agents do not automatically improve outcomes.

## Target architecture

1. **Policy:** root AGENTS.md is the single repository policy source. It defines risk, permissions, commands, completion and review authority.
2. **Adapters:** Claude, Gemini, Copilot and Cursor use their supported instruction-loading mechanisms. Adapters should remain short and must not duplicate policy.
3. **Local context:** nested AGENTS.md files hold subsystem facts; Claude sibling CLAUDE.md files import them.
4. **Specialist analysis:** only bounded, task-relevant review perspectives are used. Current Claude specialist subagents are read-only QA and security reviewers; other roles are analytical perspectives, not separate agents.
5. **Procedure:** the autonomous-engineering skill defines the execution lifecycle. It cannot grant authority.
6. **Review:** CODE_REVIEW_SPEC.md defines detailed review methodology. Codex is primary; Claude or the AI Gateway reviewer is only the explicit usage-limit fallback for the same exact revision. The gate accepts fallback only through an artifact from the trusted default-branch workflow, bound to the exact PR/head/base; a bot comment alone is not proof. Specialist or human assurance passes are supplemental only and never replace or satisfy the required Codex review.
7. **Enforcement:** CI, the trusted review check, repository settings, CODEOWNERS and owner-managed branch rules are separate controls. Prose is not a permission boundary.

## Responsibility boundaries

- The owner decides product policy, R3/R4 actions, secrets, repository rulesets and merge authorization.
- The implementing agent owns scoped changes, tests, documentation and truthful reporting.
- Read-only specialists identify evidence-backed findings; they do not edit production code or certify the change.
- CI enforces deterministic checks; it does not decide product intent.
- Review workflows request and verify review evidence; a request or bot receipt is not a completed review.
- GitHub issues track only durable follow-up work requiring distinct ownership or scope. Contained fixes remain in the current PR thread.

## Evidence and verification

The system must distinguish discovery from inspection, inspection from validation, and validation from production readiness. Every material claim should point to code, tests, migration evidence or an authoritative source. Every reported check must identify the exact commit and environment. Missing evidence is NOT RUN, BLOCKED or UNVERIFIED, never implied success.

The repository's existing unit, integration, security, PostgreSQL and browser suites remain the validation source. Performance tests currently enforce gross-regression guards; they do not establish a ratified numeric service SLO. Production readiness also requires owner-controlled deployment, restore, incident and operational evidence.

## Known limits and owner controls

- There is no persistent autonomous dispatcher, durable task queue, background execution service or guaranteed cross-session agent wake-up. A GitHub issue assignment or mention does not prove that an originating agent/session was invoked.
- The trusted review gate uses `workflow_run` after the CI workflow completes and executes from the trusted default-branch workflow; it verifies exact PR head/base evidence and never executes PR-supplied workflow code. The GitHub ruleset must separately require the check; repository policy files cannot enable a ruleset by themselves. The Main ruleset was observed as disabled on 2026-12-20 (GAP-263), so this remains a documented design with a live enforcement gap until the owner activates and verifies required checks.
- Claude project settings provide tool-level deny/ask rules for that client only. They are defense in depth, not OS sandboxing or a universal limit for Codex, Gemini, Copilot or Cursor.
- Live tool loading, user-level permissions, external CodeRabbit usage and third-party agent behavior require validation in those actual tools. A committed adapter is not proof that a client loaded it.
- Secrets, repository rulesets, production access and merge authorization remain owner-controlled.

## Measurement

Measure outcomes rather than activity: unresolved findings by severity, escaped regressions, repeat findings, exact-head review coverage, CI reliability, time to verified correction, stale documentation claims and owner interruptions. The previously recorded baseline of 50 findings across 41 PRs is historical, not a current rate. Re-measure after 20 subsequent PRs and compare like-for-like scopes.

## Acceptance boundary

The architecture is effective only when instruction loading is tested in each client, governance validation fails when a required adapter or control is removed, CI and review checks are required by an enabled ruleset, and actual review/fallback behavior is observed on real PRs. Until then, describe the system as documented or partially enforced, not fully autonomous or fully enforced.
