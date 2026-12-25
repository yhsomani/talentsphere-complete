# Claude Code adapter

@AGENTS.md

The repository-wide policy is [AGENTS.md](AGENTS.md); this adapter adds only Claude-specific context.

## Precedence and Core Rules

- **Entry point:** [SSOT.md](SSOT.md) (acceptance record governs scope). Rules: [AGENTS.md](AGENTS.md), then `.claude/rules/`.
- **Precedence:** owner decision > SSOT acceptance record > AGENTS risk rules > topic rules > skills.
- A specification is not permission to build. `PROPOSED` means not approved.
- Stricter side where a value protects people; record conflicts; ask on `OD` items.
- Never claim implemented, secure, or compliant without evidence. No fake data or metrics.
- One brief, one branch, one PR. Re-verify `HEAD` before starting; briefs go stale.

## Claude-specific context

- Scoped instructions are loaded through the sibling `CLAUDE.md` beside each nested `AGENTS.md`.
- Claude-specific specialist prompts live in `.claude/agents/`; reusable skill mirrors live in `.claude/skills/`. Use only the relevant role or skill.
- Topic rules live in `.claude/rules/` (governance, product quality, performance, security, reliability, experience, privacy, documentation). They point to the owning documents and grant nothing.
- Project permission rules live in `.claude/settings.json`. They are tool-level defense in depth, not a substitute for host permissions or owner approval.
