# Claude Code adapter

@AGENTS.md

The repository-wide policy is [AGENTS.md](AGENTS.md); this adapter adds only Claude-specific context.

## Claude-specific context

- Scoped instructions are loaded through the sibling CLAUDE.md beside each nested AGENTS.md.
- Claude-specific specialist prompts live in .claude/agents/; reusable skill mirrors live in .claude/skills/. Use only the relevant role or skill.
- Topic rules live in .claude/rules/ (governance, product quality, performance, security, reliability, experience, privacy, documentation). They point to the owning documents and grant nothing.
- Project permission rules live in .claude/settings.json. They are tool-level defense in depth, not a substitute for host permissions or owner approval.
