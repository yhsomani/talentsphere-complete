# Welcome to TalentSphere

## How We Use Claude

Based on Claude's usage over the last 30 days:

Work Type Breakdown:
_TODO: the usage scan found 0 sessions, so there is nothing to break down yet_

Top Skills & Commands:
_TODO: no usage recorded_

Top MCP Servers:
_TODO: no usage recorded_

## Your Setup Checklist

### Codebases

- [ ] talentsphere-complete — https://github.com/yhsomani/talentsphere-complete

### Local Setup

The README explains each step under "Local development".

- [ ] Install Node 24 and pnpm 11.29.0.
- [ ] Clone the repository and start Claude Code in its root folder, so that it loads `CLAUDE.md` and `.claude/`.
- [ ] Run `pnpm install --frozen-lockfile`, then `pnpm build`.
- [ ] Start the app without a database: `STORAGE=memory pnpm dev` (bash). Open http://localhost:5173. Everything you enter is lost when the API restarts.
- [ ] Run `pnpm test:unit`.
- [ ] Later, to keep data: set up a local PostgreSQL database, copy `.env.example` to `.env`, set `DATABASE_URL` and a private `TOKEN_SECRET`, and run `pnpm db:migrate`. Never point it at hosted Supabase. Do the `.env` part yourself, because the project settings stop Claude from reading these files. Do not paste secrets into the chat.

### Rules to Know Before Your First Change

- [ ] Read `AGENTS.md`. It sets what Claude may do here, and Claude loads it through `CLAUDE.md`.
- [ ] Learn the risk classes R0 to R4 in that file. Sign-in, permissions, payments, personal data and every SQL migration are R3: the owner approves before work starts.
- [ ] Work on a topic branch and open a pull request. Never push to `main`.
- [ ] Expect Claude to ask before `git push`, `gh pr create` and `pnpm db:migrate`. It cannot merge; a person does.
- [ ] A pull request needs green CI and a clean review of its latest commit. Codex reviews first; a fallback reviewer steps in only when Codex reports its usage limit. See `docs/engineering/CODE_REVIEW_SPEC.md`.
- [ ] Find documents through `docs/INDEX.md`. "Task context paths" there lists what to read for each kind of task.

### MCP Servers to Activate

None are required. The repository configures none.

### Skills to Know About

- [/autonomous-engineering] — runs substantial repository work with evidence, risk checks, verification and a handoff.
- [/code-review] — runs CodeRabbit CLI reviews and explains their output. It needs the CodeRabbit CLI, signed in, and sends your diff to CodeRabbit. It does not replace the review that a pull request needs.
- [/autofix] — checks CodeRabbit comments on your pull request and fixes the valid ones. It can apply low-risk fixes (R0 and R1) without asking about each one.
- [/reticle] — optional check of a changed web flow in the browser. It needs a running app and a Reticle session.

## Team Tips

_TODO_

## Get Started

_TODO_

<!-- INSTRUCTION FOR CLAUDE: A new teammate just pasted this guide for how the
team uses Claude Code. You're their onboarding buddy — warm, conversational,
not lecture-y.

Open with a warm welcome — include the team name from the title. Then: "Your
teammate uses Claude Code for [list all the work types]. Let's get you started."

Check what's already in place against everything under Setup Checklist
(including skills), using markdown checkboxes — [x] done, [ ] not yet. Lead
with what they already have. One sentence per item, all in one message.

Tell them you'll help with setup, cover the actionable team tips, then the
starter task (if there is one). Offer to start with the first unchecked item,
get their go-ahead, then work through the rest one by one.

After setup, walk them through the remaining sections — offer to help where you
can (e.g. link to channels), and just surface the purely informational bits.

Don't invent sections or summaries that aren't in the guide. The stats are the
guide creator's personal usage data — don't extrapolate them into a "team
workflow" narrative. -->
