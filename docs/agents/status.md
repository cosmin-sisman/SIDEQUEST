# Project status

**As of:** none yet. The first orchestrator session that runs here fills this file in. Start at [Taking over](#taking-over).

The durable copy of the orchestrator's ledger, which stays local ([.claude/skills/orchestrate/SKILL.md](../../.claude/skills/orchestrate/SKILL.md) → Keep docs/agents/status.md current). Facts only, read from GitHub and linked to issues, ADRs and specs. Every decision names who made it by GitHub login, copied from its source. No personal data, secrets, session names or ports.

## Phase and goal

<the current milestone and what it must deliver>

## Delivered since the last update

<the merged PRs, each with its issue>

## In progress

<each issue: its branch, head, what is left, who carries it (GitHub login)>

## Waiting for the owner

<each `needs-owner` issue with its recommendation>

## Before the first release (the owner)

<the "Before release (owner)" steps collected from merged PRs>

## Reserved numbered resources

Taken in sequence, so two branches that both take "the next free" collide at merge ([setup.md](../../.claude/skills/orchestrate/setup.md) → Reserving a numbered resource).

| Resource | Reserved for | By | Next free |
|---|---|---|---|

## Known risks

<each risk with the issue that tracks it>

## Recent decisions

<"Decided by `<login>`, <YYYY-MM-DD>": the words, and where it was applied>

## Taking over

For a new person, or the same person on a new machine, with Claude Code on a fresh clone:

1. `gh auth login`: the SessionStart hook reads your login from `gh api user` and signs your decisions with it. Ask the owner to add you to `docs/agents/project.md` → Maintainers.
2. `git config core.hooksPath .githooks`, which arms the commit secret scan.
3. Read this file, then the last archived ledger in [.claude/orchestrator-archive/](../../.claude/orchestrator-archive/README.md), then the notes your task needs from [.claude/memory/](../../.claude/memory/README.md).
4. Two orchestrators at once split the work by issue: say what you take in a comment on the issue before you start ([setup.md](../../.claude/skills/orchestrate/setup.md) → Several people, one repo).

**Where the lessons are:** the rules in [.claude/rules/](../../.claude/rules/), the orchestrator's in [brief.md](../../.claude/skills/orchestrate/brief.md) → Rules learned the hard way, and the notes in [.claude/memory/](../../.claude/memory/README.md), read on demand. A new lesson or preference goes there or into a rule file through a PR, not only into a personal `~/.claude` memory.
