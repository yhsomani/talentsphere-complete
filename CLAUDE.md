# Claude Code adapter

@AGENTS.md

## Claude-specific context

- Scoped instructions are loaded through the sibling CLAUDE.md beside each nested AGENTS.md.
- Claude-specific specialist prompts live in .claude/agents/; reusable skill mirrors live in .claude/skills/. Use only the relevant role or skill.
- Project permission rules live in .claude/settings.json. They are tool-level defense in depth, not a substitute for host permissions or owner approval.
