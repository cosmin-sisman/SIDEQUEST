# Shared rules for building (the tail of every build brief)

Paste everything below the line at the end of every brief whose worker writes code, and replace `#ISSUE` with the issue's number. A docs-only brief keeps the lines that apply (heavy jobs, reviews before the slot, notes, Deliver). A rule that every worker needs goes here, not into one brief: each line was added after a worker without it cost a slot or a red `development` ([brief.md](brief.md) → Rules learned the hard way).

- **Heavy jobs, said once, here:** with more than two workers on one machine, one heavy job runs at a time, on the orchestrator's GO. That is the queue of the first three rules below. With at most two workers, each runs its checks freely and those three rules are left out of the brief. CLAUDE.md's "only one heavy job at a time" is about one session's own subagents, and holds in every case.
- **The integration gate, said once, here:** a PR that changes code needs the project's full check and its integration suite (if it has one) run several times on its final head; a docs-only or agent-tooling-only PR needs the full check (and `node --test .claude/scripts/` when that folder changed). The gate is wide because PRs merged on the suites their workers had touched once left `development` red ([brief.md](brief.md) → Before a merge).
- **What workers follow anyway isn't repeated here:** [worker.md](worker.md) (read a result before reporting it, push every commit before the PR) and the `pr` skill (the push confirmed on the remote, the owner's steps in the PR).
- **The commands and paths are this project's** (`docs/agents/project.md` → Checks). Fill in the project's own lines below, and change this file through a PR when one of them changes.

---

## Rules for building

- **Heavy jobs only after my GO, one at a time on the machine.** Memory is short when several sessions share it. Heavy jobs are the full check, typecheck, any test run, integration, a dev host or browser, and any push (its pre-push runs the full check). Ask me when you need one, and say which and how long. Light work needs no GO: reading, writing code, `node scripts/check-english.mjs`, formatting your files. Review subagents are read-only: no builds or test runs in them.
- **Batch your heavy needs.** Code and tests first, then one slot for red → green, then one slot for the final: rebase first, then the full check + the integration gate on that head + the push. Hand the slot on with "[slot] released by X, next: Y" to Y and to me (or "next: orchestrator" to me only, if I said so).
- **Reviews BEFORE the final slot:** `/code-review` and the two-axis review, fixes committed, so the gate runs on the head you push.
- **Numbered resources are reserved by me:** a migration number, an ADR number, any numbered fixture range. Use the one your brief names; if it names none and you need one, ask me first. Parallel workers all take "the lowest free".
- Test behaviour, not mocks. Each new test is shown red without its fix. Invented data only (`@example.test`, `+40700000xxx`). Assert only your own ids.
- A lockfile change means a dependency audit in the final slot, reported in DONE.
- Mermaid diagrams in the PR for any flow (docs/architecture/diagram-guide.md). In `docs/`, write the issue's number, never a placeholder for the PR's own.
- The local stack: never `docker compose stop/down` without `-p`; other projects' stacks may run on the same machine ([security.md](../../rules/security.md) → Destructive commands).
- **Keep your notes inside your worktree or your scratchpad**, never in `.git/worktrees/`: reading there triggers a permission prompt that can stall you for hours.
- <this project's own lines: the checks a change to auth or permissions needs, the personal-data rule, the local stack's lock>

## Deliver

`/pr` into `development` with `Closes #ISSUE`, after every commit is pushed (check ls-remote). Send DONE with the PR number `gh pr create` printed, the head SHA, the red/green evidence and the gate's results. Don't /ship.
