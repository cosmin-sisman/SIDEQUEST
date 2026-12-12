# The setup on a machine, and several people on one repo

How the sessions are arranged so that one person talks to one orchestrator while several workers build, and what keeps two people's orchestrators from colliding. It was first run on another project of the same owner and is written so another person can reproduce it on their own machine.

## Sessions

```mermaid
flowchart LR
  person["the person, in Romanian"] --> orch["orchestrator session<br/>main checkout, on development"]
  orch -- "brief, GO, REVISE, CLOSE (SendMessage)" --> w1["worker w-N<br/>tmux window, its own worktree"]
  orch --> w2["worker w-M<br/>tmux window, its own worktree"]
  w1 -- "ACK, QUESTION, DONE (SendMessage)" --> orch
  w2 --> orch
  watch["watch-workers.sh<br/>as a Monitor"] -- "PROMPT, STALL" --> orch
  orch -- "ledger, briefs, board.json" --> state[".claude/orchestrator/<br/>local, gitignored"]
```

- **The person talks to one session,** the orchestrator, in Romanian. The owner's ran in the Claude Code VS Code extension, opened on the main checkout, which stays on a clean `development`. `/orchestrate` claims the role with the session id, and from then on a guard blocks that session from editing the repository: it briefs, follows, reviews and merges.
  - **After a restart** the extension resumes the same session (`claude --resume=<session id>`), which then shows a new name. Claim again: `node .claude/scripts/orchestrator.mjs claim "$CLAUDE_CODE_SESSION_ID" <the name ListAgents shows>`. In a Bash command the id is that environment variable; `${CLAUDE_SESSION_ID}` works only inside a skill's text, where Claude Code substitutes it on load ([SKILL.md](SKILL.md) → Claim and orient).
- **Each worker is its own Claude Code session** in a window of one tmux session, named after its task: `w-<issue>`. The orchestrator opens it from the main checkout, with the brief as the CLI argument (no typed keys):

  ```
  tmux new-session -d -s <tmux session> -n hub        # once, if the session doesn't exist
  cat .claude/orchestrator/parts/hdr.md <task part>.md .claude/orchestrator/parts/build-rules.md \
    | sed 's/#ISSUE/#<N>/g' > .claude/orchestrator/briefs/w-<N>.md      # <N> typed as the issue's number
  node .claude/scripts/worktree.mjs new <type>/<N>-<slug> --issue <N>      # --issue only when the PR will close it
  tmux new-window -d -t '=<tmux session>' -n w-<N> -c <absolute worktree path> \
    "claude --name w-<N> --permission-mode auto 'Read <absolute brief path> and follow it.'"
  node .claude/scripts/gh-meta.mjs status <N> "In progress"
  ```

  Then it adds the worker to `board.json` (`issue`, `branch`, `status`) and a line to the ledger.
  - **The tmux session's name is yours to pick.** Any name works, as long as the watcher gets the same one.
  - **`-t '=<tmux session>'` matches the session's name exactly;** without the `=`, tmux also accepts a prefix, and `app` would find a session named `app-2`. Only the session part is exact: in `'=<tmux session>:w-<N>'` the window name after the colon is still matched loosely, so keep worker names distinct (`w-40` and `w-407` are; never a bare `w-4`).
  - **`<task part>.md`** is the part of the brief you write for this task ([brief.md](brief.md) → Template). It can live anywhere outside git, such as your session's scratchpad: only the assembled brief in `briefs/` is kept.
  - `--permission-mode auto` was the owner's mode. Use your own session's mode: a worker in another mode holds your messages for its person's approval.
  - One task is one issue, one worktree, one branch, one worker and one PR.
  - The window's name is the worker's name: [watch-workers.sh](watch-workers.sh) and the board find it by that name.
  - `parts/hdr.md` and `parts/build-rules.md` are the orchestrator's own copies, and a fresh clone has none. Make them once, right after the claim: `hdr.md` is the block of [brief-header.md](brief-header.md), filled in, and `build-rules.md` is everything below the line in [build-rules.md](build-rules.md). The `sed` fills the issue's number into the tail's `Closes #ISSUE`.
- **SendMessage, ListAgents and Monitor are Claude Code's built-in tools,** not this project's. When one isn't in a session's tool list, it is deferred: load it through ToolSearch (`select:Monitor`).
- **Messages go through SendMessage,** never through typed keys: the brief or a pointer to it, then `ACK`, `QUESTION`, `UPDATE`, `DONE` back ([worker.md](worker.md)). A worker replies to the `from` address of the orchestrator's last message, because a resumed orchestrator has a new name ([brief-header.md](brief-header.md) → Session names).
- **The watcher runs as a Monitor** in the orchestrator's session while workers wait ([SKILL.md](SKILL.md) → Watch the workers): the Monitor tool with `command: bash <absolute path>/watch-workers.sh <tmux session>` and `timeout_ms: 1800000` (30 minutes, the most it takes).
  - **On its expiry notice,** stop any copy still running, then start the Monitor again: `for p in $(pgrep -f '^bash <absolute path>/watch-workers.sh'); do kill $p; done`. Never `pkill -f` with the path: it also matches the shell that runs it.
  - **`PROMPT waiting in: w-<N>`:** look at that pane (`tmux capture-pane -p -t '=<tmux session>:w-<N>'`), then follow SKILL.md → Watch the workers on who may answer.
  - **`STALL`:** check the stack lock (is its pid alive?) and the slot queue.
  - **`LOST: worker window w-<N> is gone`:** you closed it after a merge, or it crashed. If you didn't close it, reopen the worker on its saved brief.
  - **What counts as busy:** a heavy job whose working directory is inside this repository or one of its worktrees. Another project's test run doesn't hold `STALL` back.
- **After a merge:** the orchestrator sends `CLOSE` with `notify_when_idle: true`. On the idle notice, from the main checkout:
  - `tmux kill-window -t '=<tmux session>:w-<N>'`;
  - `node .claude/scripts/worktree.mjs remove <branch> --delete-remote`, never piped inside an `&&` chain. If it refuses because of untracked files, read them first, then use `--force`;
  - the worker leaves `board.json`, and the ledger gets its line.
- **Heavy jobs:** with more than two workers, they ask for a slot and hand it on; [build-rules.md](build-rules.md) says when the queue applies. Without it, three parallel full checks once filled a machine's 18 GB.

## What the orchestrator keeps, and where

Everything below is in `<main checkout>/.claude/orchestrator/`, which is gitignored: it changes every minute and holds session names.

| File | What |
|---|---|
| `session.json` | who holds the role: the session id, its name, since when (`orchestrator.mjs claim`) |
| `ledger.md` | the task table, the owner's open questions, the reservations ("Next free …") and one log line per event |
| `briefs/<worker>.md` | each brief as sent, so a restarted worker can be pointed at it again |
| `parts/` | this orchestrator's filled copies of [brief-header.md](brief-header.md) and [build-rules.md](build-rules.md) |
| `board.json` | the state in plain Romanian for the person: a one-sentence summary, each worker's task and step, and the queue of decisions waiting for them |

- **The board viewer** that reads `board.json` is the owner's own tool, kept outside git by the owner's decision (2026-12-08); nothing depends on it. The same facts are in `docs/agents/status.md` and in the orchestrator's reports.

## Several people, one repo

Two orchestrators on two machines can't see each other's ledgers. What they share is GitHub and `docs/agents/status.md`, so anything another person must respect is written there.

### Reserving a numbered resource

A migration number, an ADR number or a numbered fixture range is taken in sequence, so two branches that both take "the next free" collide at merge.

1. **Look first:** `docs/agents/status.md` → Reserved numbered resources, the open issues' comments (search „Rezervat”), and the open branches (`git ls-remote --heads origin`, then the migrations folder on a branch that touches the same module).
2. **Reserve on GitHub:** a Romanian comment on the issue that will use it, such as „Rezervat pentru #N: migrarea 0004 și ADR 0007.”, signed with who reserved it.
3. **Record it:** in your ledger, in the brief (`## Reserved for you`), and in the reservation table of `docs/agents/status.md` at its next update.
4. **A reservation that is no longer needed** is released the same way: a comment on the issue, and the table.

### Archiving the ledger

At every pause, handoff or end of day, a worker opens one small `docs(agents)` PR that:

1. copies `ledger.md`, `board.json`, `briefs/` and `parts/` from `<main checkout>/.claude/orchestrator/` over their copies in [.claude/orchestrator-archive/](../../orchestrator-archive/README.md), leaving out `session.json`, `identity.json`, `inbox.jsonl`, `outbox.jsonl` and the viewer's brief `briefs/w-viewer.md`;
2. scans the copy for personal data and secrets before the commit (emails, phone numbers, people's names other than GitHub logins, keys), and reports anything doubtful instead of committing it;
3. updates the snapshot date in the archive's README;
4. brings `docs/agents/status.md` up to date: what merged, what is paused and where, the owner's queue, the reservations.

### Who decides, and who merges

- **Each person's session identifies them** with `gh api user`, and records what they decide as "Decided by `<login>`, <YYYY-MM-DD>". An orchestrator deciding in someone's absence signs "Decided by the orchestrator `<session name>`, delegated by `<login>`, <date>", and only for technical, reversible choices.
- **A delegation covers its giver's session.** „mergi pe recomandări” from one person doesn't carry over to another person's orchestrator: ask yours.
- **Merges into `development`** need the owner's agreement or the standing permission in `docs/agents/project.md` → GitHub. The owner clicks every merge into `main`.
- **Two orchestrators at once** split the work by issue: an issue someone is assigned to, or that has an open branch, is theirs. Say what you take in a comment on the issue before the first brief.
