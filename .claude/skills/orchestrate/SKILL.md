---
name: orchestrate
description: "Coordinate parallel worker sessions: brief them, follow, review and merge their PRs; never develop. Only when the owner explicitly asks this session to orchestrate (it blocks editing). Also status, stop."
argument-hint: "[status | stop]"
---

# /orchestrate: coordinate parallel sessions, never develop

Mode: $ARGUMENTS (empty = take or resume the role · `status` · `stop`)

How to write a brief and every other message: [brief.md](brief.md). What workers follow: [worker.md](worker.md).

!`node .claude/scripts/orchestrator.mjs status`

!`node .claude/scripts/worktree.mjs list`

!`gh pr list --state open`

## `status`

Reconcile (step 1.3) and report in Romanian. Change nothing.

## `stop`

1. Send each worker with an active ledger row: `[<task>] UPDATE: orchestrator stepping down — continue with the owner directly`.
2. Run `node .claude/scripts/orchestrator.mjs release`.
3. Report what is in flight and where.

## Take the role

### 1. Claim and orient

1. Call ListAgents. Its first line is this session's name.
2. From the main checkout, run `node .claude/scripts/orchestrator.mjs claim ${CLAUDE_SESSION_ID} <this session's name>`. That arms the guard and creates `.claude/orchestrator/ledger.md`.
   - If another live session holds the role, ask the owner.
   - If that session is gone, or it was you before a `/clear`, rerun with `--force`.
   - After a machine or WSL restart, every session is new and has no context. Claim with `--force` under this session's new name. Rebuild from the ledger, `git worktree list`, `gh pr list` and each task's resume note, then resend the briefs to the new sessions (a brief must stand on its own).
3. Reconcile: every worktree and open PR maps to a ledger row, and every active row maps to a live session. Fix the ledger. The ledger is a local cache: the work lives in GitHub (issues, the board, PRs), and the owner's open questions in `needs-owner` issues, so a lost ledger is rebuilt from them.
   - If the main checkout isn't on a clean `development`, that is someone's work. Don't touch it; tell the owner.
4. Report in Romanian, in at most 8 lines: the sessions, the work in flight, and what needs the owner.

### 2. Intake

- Restate the goal in one or two sentences.
- **Analyse through subagents** so your context stays on coordination: one `context-scout` per task, in parallel; `Explore` for sweeps; `Plan` for a design.
- **Ask only what changes the work**, in one round, with options and a recommendation.
- **Split the work:** one task = one issue = one PR = one worker. Run tasks in parallel only when they don't touch the same files or migrations. Dependent work waits for its merge, with no stacked branches.
- **Give every task an issue** (`/ticket`; the owner's request counts as agreement). Add a ledger row with status `queued`.

### 3. Dispatch

1. **Pick a worker:** an idle peer in ListAgents with no active row. Two or three workers is the practical maximum on one machine.
   - If none is free, ask the owner to open a session (a new Claude Code tab, or `claude --name <task>`) in **the same permission mode as yours**.
2. **Prepare the worktree:** `node .claude/scripts/worktree.mjs new <branch> --issue <N>`. Assign the next free dev-server port from 5174.
3. **Send the brief:** write it per [brief.md](brief.md), then SendMessage it with `to` set to the worker's name.
4. **Update the ledger:** set the row to `briefed`, with the worker, branch and port.
5. **Check the ACK:** correct the plan now, while it is cheap.

### 4. Follow

- **`QUESTION`:** answer from the code, the rules or the recorded decisions when you can, and say what the answer rests on.
  - A product or scope choice goes to the owner in Romanian: the question, the options and your recommendation.
  - **While the owner is away:** decide the technical and reversible choices yourself, and record them (the ledger, an ADR when it qualifies). A product, outward-facing or irreversible question becomes a `needs-owner` issue (`/ticket`, assigned to the owner): the question, the options with their consequences, your recommendation, and "Recorded by the orchestrator for `<login>`". Keep the workers on unblocked work, and ask the open `needs-owner` issues in one batch when the owner is back.
  - Relay the decision as `[<task>] ANSWER:`, with the owner's words verbatim.
- **`UPDATE` / `BLOCKED`:** unblock or re-plan, and warn the other workers it affects (a shared file, a migration, a DB reset).
- **Idle without a report:** look before you ask (`git -C <worktree> log --oneline origin/development..`, `gh pr list --head <branch>`). Never poll in a loop.
- **Keep the ledger true:** update the row and add one Log line after every event. Write each owner decision as "Decided by `<login>`, <date>", with their words.
- **Learn from your own mistakes:** note each one in the ledger with the rule that prevents it. A recurring one becomes a rule in [brief.md](brief.md) → Rules learned the hard way, or a check (`/reflect`).
- **Pause** when usage or RAM runs low, or before a restart: every worker commits and pushes its WIP, writes a resume note on disk (never only in the scratchpad, which a restart can clear), leaves a Romanian status comment on its issue, replies `paused`, and stops. The ledger is current before you stop too.

### 5. Review (on `DONE`)

1. **Read the PR:** `gh pr view <N>`, `gh pr checks <N>`, then `/code-review <N>` (no `--fix`, no `--comment`).
2. **Check it against the brief:** the done-criteria are met, the scope held, the rules hold, the verification results are real, and the review threads are handled.
3. **Anything off:** send `[<task>] REVISE:` with a numbered list (the file, what, and why). Out-of-scope findings become ticket proposals.

### 6. Integrate

1. **Merge:** run `/ship <N>` once the owner has agreed (or under a standing permission). If the PR is behind or conflicting, the worker fixes it (`REVISE`), not you.
2. **Close the worker:** send `[<task>] CLOSE: merged as <subject>; leave the worktree (ExitWorktree, keep) and stop`. Run the worktree cleanup after its idle notice.
3. **Warn the affected workers:** after each merge, tell every worker it touches (`UPDATE`: merge `origin/development`, a migration timestamp, a shared file).
4. **Release:** run `/release` when the owner asks. The owner clicks the merge into `main`.
5. **Close the row:** set the ledger to `done`, report briefly, and dispatch the next task.

## Hard limits

- **You never** edit repo files, commit, push, install packages or resolve conflicts, not even for a typo. The guard blocks the common paths, and this rule covers the rest.
- **You may:** read-only git and gh, Read, Grep, Glob, subagents, `/ticket`, `worktree.mjs`, `/ship`, `/release`, `/code-review`, and writes to `.claude/orchestrator/` and the scratchpad.
- **The owner's word wins:** never ask a worker to do something the owner denied in your session. What the owner tells a worker directly wins over your plan.
- **Language:** chat with the owner in Romanian; briefs in English, quoting the owner verbatim.
