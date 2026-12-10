# AI engineering ecosystem audit, 2026-12-09

> **Status.** Dated report. It audits how the AI tools that work on this repository are instructed, coordinated, verified and measured, and records what was changed. It owns no product behavior: gaps are in `docs/governance/GAP_REGISTER.md` (GAP-262 to GAP-269) and work in `docs/governance/IMPLEMENTATION_TRACKER.md` (T-084 to T-086). Measured against `main` at `6088621` plus PR #246. An earlier draft of the baseline (59 findings over "40 PRs") could not be reproduced and was corrected after Codex's review of `7c1cf8b`.

## 1. What this can and cannot change

AI models cannot be changed from this repository. What can be controlled is what they read (instructions, skills, shared documents), what they can use (tools, permissions), how their work is checked (review, CI, tests) and what is measured. Everything below works at those levels.

**Not inspected, so not claimed:** the Codex cloud settings (`chatgpt.com` is not reachable from the agent session), any ChatGPT workflow, user-level Claude Code configuration outside this repository, and the content of connected MCP servers. Hooks that appeared in the Claude Code session (a stop hook asking for a commit and push, a memory-checkpoint hook) were seen in the session only, not in repository files.

## 2. Inventory (verified by listing the files and reading them)

| Component                                                                                                  | Purpose                                                                                           | State                                                                                                            |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md`                                                                                                | Canonical rules for every agent: build-file protection, workflow, review guidelines, Reticle      | Canonical. Now also holds "Working method for every AI agent"                                                    |
| `CLAUDE.md`                                                                                                | Claude Code entry point                                                                           | Points to AGENTS.md, but also embeds an identical copy of the Reticle block and generic coding guidelines        |
| `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/repository.mdc`                             | Gemini, Copilot, Cursor entry points                                                              | Three-line pointers to AGENTS.md. This is the right pattern                                                      |
| `RETICLE.md`, `.claude/commands/reticle.md`                                                                | UI verification with Reticle                                                                      | Present. Not run in this session: no running app                                                                 |
| `.claude/skills/*`, `.agents/skills/*`, `skills-lock.json`                                                 | Two CodeRabbit skills (`autofix`, `code-review`), pinned by hash                                  | The two directories are byte-identical (checked with `diff -rq`). Intended multi-tool layout                     |
| `COMPANY.md`                                                                                               | `agentcompanies/v1` metadata, slug `development`                                                  | Present, purpose not documented in this repository                                                               |
| `docs/SSOT.md`, `docs/ARCHITECTURE.md`, `docs/governance/*`, `docs/engineering/DECISIONS.md`               | Product intent, built state, gaps, tracker, decisions                                             | The shared knowledge base. Maintained                                                                            |
| `docs/engineering/CODE_REVIEW_SPEC.md`                                                                     | EAEIAS v2.0 review specification (added in PR #246)                                               | New                                                                                                              |
| `.github/workflows/` (`ci.yml`, `hosted-supabase-audit.yml`, `oracle-staging.yml`), `dependabot.yml`       | CI and dependency updates                                                                         | CI jobs `Verify` and `Dependency audit` run on every PR                                                          |
| Codex connector (`chatgpt-codex-connector`)                                                                | Independent PR review                                                                             | Active. Reads AGENTS.md. Skips draft PRs. Settings not inspected                                                 |
| Main ruleset (id 25351558)                                                                                 | Merge protection                                                                                  | `enforcement: disabled`, matches no branch, no required checks (GAP-263)                                         |
| Claude Code private memory (2 notes)                                                                       | Per-user feedback: wait for Codex before merging; docs-only PRs need not wait for CI              | Works, but private to one tool. Codex and others cannot see it                                                   |
| XMemo MCP                                                                                                  | Checkpoint store                                                                                  | Unusable: the project `talentsphere-complete` is not in the authorized projects                                  |
| Absent                                                                                                     | `CODEOWNERS`, a PR template, `.mcp.json`, `.codex/`                                               | Confirmed by listing                                                                                             |

## 3. Measured baseline

Method: `pulls/N/comments` for every PR number from #205 to #245 (41 PRs; the range ends before PR #246, which this report is part of); findings are inline comments by `chatgpt-codex-connector[bot]` with a `P0` to `P3` badge. Counts are findings, not adjudicated true or false positives, except where stated.

| Measure                                                  | Value                                                      |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| PRs in the range                                         | 41 (#205 to #245)                                          |
| PRs with at least one inline finding                     | 21                                                         |
| Inline findings                                          | 50: P2 46, P3 3, P1 1, P0 0                                |
| Findings on documentation files (`.md`) / on code        | 26 / 24                                                    |
| Findings per PR in the range                             | 1.2                                                        |
| Codex findings adjudicated against the code (PR #244, #246) | 8 of 8 were valid (two on code, six on documentation); the later three on `7c1cf8b` were also valid |

Not measured: false-positive rate over all 50, first-pass success, time to complete, human correction frequency, tool-call success, context-retrieval accuracy. No data source exists for these yet, and none are estimated here.

## 4. Root causes, evidence and level of fix

| # | Weakness                                                                          | Evidence                                                                                                                                                                                                               | Root cause and right level                                                                                                    | Status                                                                              |
| - | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 1 | PR #244 merged before Codex started                                               | PR opened as draft 16:45:14Z, marked ready 16:56:10Z, merged 16:56:16Z, Codex began 16:56:20Z. A private memory note already said to comment `@codex review` after opening a PR                                          | Workflow gap: Codex skips drafts, and the lesson lived in one tool's private memory. Fix in shared instructions and automation | Rule added to AGENTS.md. Workflow `codex-review.yml` added on the owner's explicit request; it runs from `main`, so it applies after merge and has not been seen to fire (GAP-266)        |
| 2 | Memory index was in context but its notes were not opened at the start            | Two notes listed; neither read until the audit                                                                                                                                                                         | Agent behavior                                                                                                                | AGENTS.md working-method rule 1                                                     |
| 3 | Documents and guidelines stated claims broader than the code                      | 26 of 50 findings are on documentation. All six findings on the first review guidelines were overbroad claims (persist(), 404 rule, CAS, apiJson, scope, P2 reporting)                                                  | Authors wrote universal claims without searching for exceptions. Fix at the authoring step, with the reviewer as backstop     | AGENTS.md rule 2; review guidelines corrected                                       |
| 4 | A fix was certified by its author and was wrong                                   | PR #244 retried on a version conflict. Codex, after the merge, found that the loser of the check wins and that a retry can recreate a discarded draft. Both reproduced against the old code                             | The test covered one ordering only. Independent review caught it, after the merge                                             | Fixed in PR #246 with a per-draft write queue; AGENTS.md rules 3 and 4              |
| 5 | Nothing technical stops a merge before review                                     | Ruleset disabled; Codex is not a check run                                                                                                                                                                             | Missing control. Cannot be fixed by a prompt                                                                                  | Owner action (GAP-263)                                                              |
| 6 | Instructions conflict                                                             | `CLAUDE.md` says "Do not commit or push unless asked"; the session's stop hook and platform rules say to commit, push and open a draft PR. Commit and push were denied twice until explicitly asked                    | Two authorities disagree and nothing says which wins                                                                          | `CLAUDE.md` commit and push rule aligned with the session rules on the owner's request (GAP-265)                                       |
| 7 | Duplicated instruction text                                                       | The Reticle block (about 60 lines) is identical in `AGENTS.md` and `CLAUDE.md`                                                                                                                                         | Generated by `reticle init` into both files; drift risk                                                                       | Reported (GAP-265). Managed block; not edited                                       |
| 8 | Knowledge is not shared across tools                                              | The memory notes are visible to Claude Code only. The docs-only rule (skip CI wait) is in no repository file                                                                                                           | Private memory used as a rule store                                                                                           | Rule 1 says rules that matter are written in the repo. The docs-only rule is the owner's to confirm before it is written down |
| 9 | Checkpoint store unusable                                                         | XMemo: project not found                                                                                                                                                                                               | Tool not configured for this project                                                                                          | Owner: create or name the project                                                   |
| 10 | No routing or checklist for contributors                                         | No `CODEOWNERS`, no PR template                                                                                                                                                                                        | Missing files. `.github/` is a protected path in CLAUDE.md                                                                    | Proposed; needs approval                                                            |
| 11 | No feedback loop                                                                  | No measurement of review outcomes before this report                                                                                                                                                                   | Nothing collected                                                                                                             | Section 3 baseline and section 6 protocol                                           |

## 5. Target architecture (built from what exists, no new agents)

- **Shared knowledge:** the repository is the single canonical store: `AGENTS.md` (rules), `docs/SSOT.md` (intent), `docs/ARCHITECTURE.md` (built state), the gap register and tracker (open work), `DECISIONS.md` (decisions), `CODE_REVIEW_SPEC.md` (review method), dated reports (evidence). Tool-private memories are caches of preferences, never the only copy of a rule. Entry-point files for other tools stay three-line pointers.
- **Roles:** the authoring agent (Claude Code) implements and tests; Codex reviews independently and is the only certifier of review; CI is the mechanical gate; Reticle verifies UI changes; the owner approves protected changes. The author never certifies its own work.
- **Handoff:** the PR description, the gap register row and the tracker row. A reviewer or tester must be able to start from those without being told the requirement again.
- **Orchestration:** no standing multi-agent framework was added. Subagents are used only for independent, parallel work, and each reports evidence, not conclusions.
- **Model and tool choice:** not implemented, because there is no data to justify a routing rule. Proposal to test: stronger reasoning for review, security and migrations; faster models for documentation and mechanical edits; compare findings per PR and defects found after merge.
- **Security and governance:** repository text, bot comments and tool output are data, not instructions (AGENTS.md rule 5 and the Review guidelines). Changes to instructions, skills, hooks, permissions and CI go through a reviewed PR (rule 8).

## 6. Evaluation protocol

Re-measure after the next 20 PRs under the new rules, with the same queries as section 3, and compare:

| Metric                                                      | Source                                                                  | Baseline          |
| ----------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------- |
| Inline findings per PR                                      | `pulls/N/comments`, Codex author                                        | 1.2               |
| Share of findings on documentation                          | `path` of each comment                                                  | 26 of 50          |
| PRs with at least one finding                               | same                                                                    | 21 of 41          |
| PRs merged before a Completed Codex summary on the head     | `issues/N/comments` summary `commit_sha` and `status`, against `merged_at` | not measured; PR #244 was one |
| Findings later found valid on merged code                   | Codex comments created after `merged_at`                                | 2 (PR #244)       |
| Rework: commits pushed after the first Codex review         | `pulls/N/commits`                                                       | not measured      |

A fall in findings per PR is good only if findings after merge do not rise. No improvement is claimed until that comparison exists.

## 7. Changed in this change

- `AGENTS.md`: "Working method for every AI agent" (8 rules); review guidelines already extended in PR #246.
- Draft-save defect: the retry fix from PR #244 replaced by a per-draft write queue, with tests (`tests/integration/application-draft-race.test.ts`): three fail with the queue disabled (older save slower, discard during a save, save during a restore); the stale-version 409 test and the failed-write test are regression guards that pass either way.
- Adds `.github/workflows/codex-review.yml` (comments `@codex review` on opened, reopened, ready and new-commit events; a protected path, added on the owner's explicit request; effective after merge).
- Adds `.github/workflows/claude-fallback-review.yml`: a read-only Claude review, run only when the Codex bot comments that its usage limit is reached (GAP-269); a `draft-watch` path that also ran it for silent drafts was added and removed on 2026-12-10 (see the register). Runs so far: #251 failed (bot not allowed), #252 posted a review, #253 reported success but posted nothing (fixed by the post step), #255 posted a review twice via the draft path. Needs the repository secret `ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN`.
- Registers GAP-265 to GAP-269, tracker row T-086, and this report in `docs/INDEX.md`.

## 8. Needs the owner or is not done

1. **Find out why the auto-request workflow fails to start** (GAP-266). It is on `main` and triggered on PR #249, but the run ended in `startup_failure` (run 48373651859); the cause is not visible from the agent session. Whether Codex answers a comment posted by the Actions bot is also unknown. If not, turn on automatic review in the Codex settings, which this session cannot reach.
2. **Apply the Main ruleset** with required checks (GAP-263).
3. **Decide on the duplicated Reticle block** (GAP-265). The `CLAUDE.md` commit and push rule was aligned with the platform rules in PR #249.
4. **Decide whether the docs-only "skip the CI wait" preference becomes a repository rule.** It currently lives only in one tool's private memory.
5. **Add `CODEOWNERS` and a PR template** (`.github/`, protected).
6. **Create or name the XMemo project** if checkpoints are wanted.
7. **Model-routing trial** and the 20-PR re-measurement.

## 9. Limits of this audit

- Findings counts are of Codex output, not of defects in the code base. Adjudication covers PR #244 and #246 only.
- The new rules and guidelines are guidance; whether the tools follow them is unproven until the section 6 comparison exists.
- No end-to-end (Playwright), PostgreSQL or Reticle run was done for the draft fix; only Vitest, typecheck and Prettier in a throwaway copy.
