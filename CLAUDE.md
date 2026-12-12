# Agent guide

This file is loaded every session, so it stays short. It holds the basics and pointers. What this project is, its stack, its commands, its checks and where it deploys live in [docs/agents/project.md](docs/agents/project.md). Open that file when a task needs it.

## Basics

- **Talk to the owner in Romanian.** Everything in git (code, comments, branches, commits, PRs) is in English, and GitHub issues are in Romanian. See [language.md](.claude/rules/language.md).
- **Every change follows the same flow:** `ticket` → `new-branch` (its own worktree) → `fix` or `feature` → `pr` into `development` → `ship` → `release` into `main`. Never commit on `main` or `development`. Policy: [git-workflow.md](.claude/rules/git-workflow.md).
- **How code is written:** the smallest change, data shape first, root causes, proven on the real app. See [engineering.md](.claude/rules/engineering.md).
- **Secrets and production go through the owner.** See [security.md](.claude/rules/security.md).
- **A new project:** if `docs/agents/project.md` still says `_TBD_`, run `setup-project` first.

## Session start (keep it light)

- The SessionStart hook says where you are (the main checkout or a worktree) and whether an orchestrator is active.
- **The owner opened with a task:** run `git status -sb`, mention only what affects the task, then `new-branch`.
- **No task:** run `gh issue list --state open --assignee @me --limit 15` and `gh pr list`, report in at most five lines, and ask where to start.
- Don't pre-read docs, plans or the whole repo "for context".

## Finding your way (search, don't index)

- **No file index:** use Grep or Glob for a symbol, a route or a file name, the `Explore` subagent for a wide sweep, and `context-scout` to map a task before its first edit.
- **Delegate bulk:** anything that would put more than ~150 lines into your context (wide reads, logs, test output, screenshots) goes to a subagent, and you keep its conclusion. Send independent subagents in one message.
- **What subagents never do:** commit, push, merge, open PRs or install packages. Only one heavy job (a build, a dev server, a headless browser) runs at a time.

## Skills: three tiers, so context stays small

1. **Listed:** the workflow and the everyday skills appear in your skill list. Call the Skill tool yourself when a task fits; don't wait to be told. When you brief a subagent, name the skills it should call.
2. **Conditional:** the Docker, NestJS, API-design, TypeScript and Supabase skills appear only after you touch a matching file.
3. **Library:** ~90 specialist skills and agents (mattpocock/skills, pstack, Docker Agent and Sandboxes, backend patterns) are not listed at all. The `library` skill is their index. Use it when no listed skill fits, or when a skill names one you can't find.

The skills' tracker, label and domain conventions are in [docs/agents/](docs/agents/): `issue-tracker.md`, `triage-labels.md`, `domain.md`. Where the project stands (phase, in progress, waiting for the owner, risks): `status.md`. Domain docs: `GLOSSARY.md` and `docs/adr/`, created lazily by `domain-modeling`.

## Where things live

| Path | What |
|---|---|
| `.claude/rules/` | always loaded: `language`, `git-workflow` (essentials), `engineering`, `security` |
| `.claude/policy/` | read on demand: the full `git-workflow.md` (tickets, milestones, PRs, merges, releases) |
| `.claude/skills/` | listed and conditional skills (the workflow lives here) |
| `.claude/library/` | unlisted skills and agents by source, with their licenses (`LICENSES.md`) |
| `.claude/memory/` | the project's memory notes in git, each signed with a GitHub login; read on demand, added through PRs ([README](.claude/memory/README.md)) |
| `.claude/orchestrator-archive/` | the last archived orchestrator ledger, briefs and parts; the live `.claude/orchestrator/` stays gitignored |
| `.claude/agents/` | `context-scout` (fact pack for a task), `ui-verifier` (headless Playwright pass) |
| `.claude/scripts/` | `worktree.mjs`, `pr-title.mjs`, `orchestrator.mjs`, `guards.mjs` (PreToolUse), `secret-scan*.mjs` (run by `.githooks/commit-msg`), `export-blueprint.sh`. Tests: `node --test .claude/scripts/` |
| `.claude/bootstrap/` | the blueprint: `README.md` (how to reuse it), `project.md` (the blank project template) |
| `.claude/settings.json` | hooks: SessionStart (where am I), PreToolUse (orchestrator guard, guards). Personal overrides go in `settings.local.json` (gitignored) |
| `.github/` | the PR template (English) and the issue templates per type: feature, bug, chore (Romanian) |

## Keeping it current

- **A lesson learned the hard way** gets one line and its why, in the rule file that owns the topic, or better, a check (`reflect`). With no owning file, it becomes a note in `.claude/memory/`, never only in a personal `~/.claude` memory.
- **A decision** that is hard to reverse, surprising and a real trade-off gets an ADR in `docs/adr/`.
- **A new skill:** listed only if it is used weekly; conditional if it belongs to one stack (`paths:`); otherwise it goes in `.claude/library/<source>/` with a row in the `library` index.
- **This file** stays under ~70 lines. Project facts go in `docs/agents/project.md`.
