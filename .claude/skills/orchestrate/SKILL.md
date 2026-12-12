---
name: orchestrate
description: "Coordinate parallel worker sessions: brief them, follow, review and merge their PRs; never develop. Only when the owner explicitly asks this session to orchestrate (it blocks editing). Also status, stop."
argument-hint: "[status | stop]"
---

# /orchestrate: coordinate parallel sessions, never develop

Mode: $ARGUMENTS (empty = take or resume the role · `status` · `stop`)

How to write a brief and every other message: [brief.md](brief.md), with the header ([brief-header.md](brief-header.md)) and the shared rules ([build-rules.md](build-rules.md)) that every brief carries. What workers follow: [worker.md](worker.md). How the sessions are set up on a machine, and how several people share one repo: [setup.md](setup.md).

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
   - **The session id has two spellings.** `${CLAUDE_SESSION_ID}` is replaced with the id when Claude Code loads this skill's text, so the line above already holds it. In a Bash command written anywhere else (a later re-claim, a script), the environment variable is `$CLAUDE_CODE_SESSION_ID`; `$CLAUDE_SESSION_ID` is empty there.
   - If another live session holds the role, ask the owner.
   - If that session is gone, or it was you before a `/clear`, rerun with `--force`.
   - After a machine or WSL restart, every session is new and has no context. Claim with `--force` under this session's new name. Rebuild from the ledger, `git worktree list`, `gh pr list` and each task's resume note, then resend the briefs to the new sessions (a brief must stand on its own).
   - **A resumed session gets a new name.** When your process restarts (`claude --resume`), ListAgents shows a new name and address for the same session id, and workers can't reach the old name. Run `claim <session-id> <new name>` again, tell every live worker, and have them reply to the `from` address of your last message ([brief-header.md](brief-header.md) → Session names).
   - **On a machine that never ran this project's orchestrator** there is no ledger. Start from [docs/agents/status.md](../../../docs/agents/status.md) (what is in progress, the order, the reserved numbers, the owner's queue) and the last archived ledger in [.claude/orchestrator-archive/](../../orchestrator-archive/README.md).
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

1. **Pick a worker:** an idle peer in ListAgents with no active row. How many may run heavy jobs at once is said in one place, [build-rules.md](build-rules.md): at most two workers run their checks freely, and more than two go through its heavy-slot queue, where you give each GO.
   - If none is free, open one in a tmux window, or ask the owner to ([setup.md](setup.md) → Sessions), in **the same permission mode as yours**.
2. **Prepare the worktree:** `node .claude/scripts/worktree.mjs new <branch> --issue <N>`, with `--issue` only when the PR will close that issue (a branch that only refs it stays unlinked). Assign the next free dev-server port from 5174.
3. **Send the brief:** write it per [brief.md](brief.md), with its header and its shared rules, and save it as `.claude/orchestrator/briefs/<worker>.md`. Then SendMessage it with `to` set to the worker's name, or start the worker on "Read `<path>` and follow it".
   - **Reserve its numbers first:** the ADR number, the migration number and any numbered fixture range it may use ([setup.md](setup.md) → Reserving a numbered resource).
4. **Update the ledger:** set the row to `briefed`, with the worker, branch and port.
5. **Check the ACK:** correct the plan now, while it is cheap.

### 4. Follow

- **`QUESTION`:** answer from the code, the rules or the recorded decisions when you can, and say what the answer rests on.
  - A product or scope choice goes to the owner in Romanian: the question, the options and your recommendation.
  - **While the owner is away:** decide the technical and reversible choices yourself, and record them (the ledger, an ADR when it qualifies). A product, outward-facing or irreversible question becomes a `needs-owner` issue (`/ticket`, assigned to the owner): the question, the options with their consequences, your recommendation, and "Recorded by the orchestrator for `<login>`". Keep the workers on unblocked work, and ask the open `needs-owner` issues in one batch when the owner is back.
  - Relay the decision as `[<task>] ANSWER:`, with the owner's words verbatim.
- **`UPDATE` / `BLOCKED`:** unblock or re-plan, and warn the other workers it affects (a shared file, a migration, a DB reset).
- **Idle without a report:** look before you ask (`git -C <worktree> log --oneline origin/development..`, `gh pr list --head <branch>`). Never poll in a loop.
- **Watch the workers:** whenever you end a turn with workers waiting, [watch-workers.sh](watch-workers.sh) runs as a Monitor, started by its absolute path ([setup.md](setup.md) → Sessions has the call).
  - **What it reports:** `PROMPT waiting in: <windows>` when a worker's pane shows a permission prompt, `STALL: all <n> workers idle` after 15 minutes with no heavy job of this repository running, `LOST: worker window <name> is gone` when a window it saw disappears, and `GONE` (then it exits) when the tmux session doesn't exist.
  - **Re-arm it** each time the Monitor expires, and stop it for a pause.
  - **Test it before you rely on it,** on a throwaway tmux session whose window shows a prompt ([brief.md](brief.md) → Watching the workers). It can't see a job that looks busy but hangs, such as a stalled download, and text at the bottom of a pane that says "Do you want to" reads as a prompt: look at the pane before you act.
  - **A worker's permission prompt belongs to the owner.** You may not answer another session's prompt. The one exception: "Allow this read outside the working directories?" for a path inside this repository, answered with "Yes, but ask again next time", never the option that changes their settings. Decided by the owner, 2026-12-06, after a worker sat on such a prompt for 7.5 hours: „nu poti tu sa faci asta pentru mine?”, then „daca se blocheaza iar stii ce ai de facut”. Check the prompt's text and path first, and log each answer in the ledger. Every write, network, shell or settings prompt goes to the owner. On another person's machine, ask them before you use this.
- **Keep the ledger true:** update the row and add one Log line after every event. Write each owner decision as "Decided by `<login>`, <date>", with their words.
- **Keep [docs/agents/status.md](../../../docs/agents/status.md) current:** it's the durable copy of the ledger that the team reads.
  - **When:** after each group of merges, or at least daily.
  - **How:** a worker opens a small `docs(agents)` PR that refs the status issue (`docs/agents/project.md` → GitHub); it needs no independent review.
  - **What:** keep its sections, with facts read from GitHub (counts, states) and linked to issues, ADRs and specs. Each decision is attributed, and each owner question carries its recommendation in the issue.
  - **Not in it:** personal data, secrets, session names (except inside an attribution copied from its source, "Decided by the orchestrator `<session>`, delegated by …"), ports, or what only a worker needs. Those stay in the ledger.
  - **Why:** a lost machine or session keeps the state.
- **Follow-ups are filed and scheduled as they come,** by Priority, next to the roadmap slices, even when they take most of the capacity. Decided by the owner, 2026-12-07: „nu e nevoie sa inversezi proportia, mergem asa , e okay”. Don't propose throttling them again unless something changes, such as a deadline.
- **Review the whole architecture, not only each PR:** at the end of each phase, or about every 15 merged PRs, have an independent subagent with no anchoring review the whole system, and a person too when the owner can arrange one. Turn the findings into tickets, and when an outside review brings new requirements, confirm them with the owner before planning around them. A PR review judges its own diff, so privacy and retention, operations and cutover risks grow unseen: an outside review on 2026-11-26 found several that 17 merged PRs never raised.
- **Learn from your own mistakes:** note each one in the ledger with the rule that prevents it. A recurring one becomes a rule in [brief.md](brief.md) → Rules learned the hard way, or a check (`/reflect`, which also says how a lesson reaches git for everyone).
- **Triage weekly:** the open issues, a report to the owner on the triage issue (`docs/agents/project.md` → GitHub), applied only once they answer ([triage.md](triage.md)).
- **Pause** when usage or RAM runs low, or before a restart: every worker commits and pushes its WIP, writes a resume note on disk (never only in the scratchpad, which a restart can clear), leaves a Romanian status comment on its issue, replies `paused`, and stops. The ledger is current before you stop too.
- **Archive at every pause, handoff or end of day:** the live ledger stays local, because it changes every minute, so git holds only its last archive. A worker copies `.claude/orchestrator/` into [.claude/orchestrator-archive/](../../orchestrator-archive/README.md) and updates `docs/agents/status.md` in one small `docs(agents)` PR ([setup.md](setup.md) → Archiving the ledger). Whatever exists only on your machine is lost to the next person.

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
- **Imports, real accounts and production are the owner's:** no brief asks a worker to run an import, connect a real account or touch production, and no plan or PR makes it right ([security.md](../../rules/security.md) → Production goes through the owner).
- **The owner's word wins:** never ask a worker to do something the owner denied in your session. What the owner tells a worker directly wins over your plan.
- **Language:** chat with the owner in Romanian; briefs in English, quoting the owner verbatim.
