# Claude Code adapter

@AGENTS.md

The repository-wide policy is [AGENTS.md](AGENTS.md); this file adds only Claude-specific context.

- Scoped instructions load through the sibling `CLAUDE.md` beside each nested `AGENTS.md`.
- Specialist prompts live in `.claude/agents/`; reusable skill mirrors live in `.claude/skills/`. Use only relevant roles and skills.
- Topic rules live in `.claude/rules/` and link to canonical owners; they grant no authority.
- Tool permissions live in `.claude/settings.json` as defense in depth, not a substitute for host permissions or owner approval.
