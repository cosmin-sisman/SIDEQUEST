# Writing a brief, and every other message

The brief is the worker's whole world for its task: it has none of your conversation with the owner.

## Principles

1. **Self-contained:** a capable engineer who never saw your chat can do the task with the brief and the repo alone.
2. **Outcome before steps:** say what must be true when the task is done, and why. Prescribe steps only where the way matters.
3. **Decisions are facts; assumptions are labelled:** quote the owner verbatim when they settled something, and mark your guesses "assumption — ask if wrong".
4. **Point, don't paste:** the rules load in the worker. Repeat only the one or two this task is most likely to break.
5. **Hand over what you verified:** files, symbols, issues and PRs, so the worker doesn't repeat the sweep.
6. **Fence the scope:** what is in, what is out, and the files other tasks own right now.
7. **Testable done-criteria**, plus the exact verification commands.
8. **The first line stands alone:** `[<task>] BRIEF: <imperative title>`.
9. **Attribute every decision:** "Decided by `<login>`, <YYYY-MM-DD>", with the person's words verbatim. Never a bare `@login`.

## Rules learned the hard way

Each one cost a redo, a wasted slot or a red `development` once. Check a brief against the first group before sending it, and yourself against the others at each step. The rules every worker must follow are pasted into the brief from [build-rules.md](build-rules.md).

### In the brief

- **Check the platform first.** Before prescribing a platform feature (a GitHub field, a library option, a cloud setting), find what the platform already offers natively, through its API or docs, and prefer it.
- **Read-only means read-only.** Anything the owner marked read-only needs their explicit OK before any write, even a reversible one.
- **Reserve every numbered resource.** Give each brief its ADR number, its migration number (anything numbered in sequence), and keep the next free one in the ledger and in `docs/agents/status.md` → Reserved numbered resources. Never write "the next free number": parallel workers all take the same one.
- **Reviews before the first push.** The brief says to run `/code-review` and the two-axis review and commit their fixes before the final slot, so the push carries the final head. A fix after the push costs a second pre-push check.
- **A linked branch closes its issue.** Create the worktree with `--issue N` only when the PR will close #N. For an issue done in two PRs, the first PR isn't connected to it (no `--issue`, no Development-panel link), or the second part gets its own issue. Never write a closing keyword next to an issue number in PR prose, even as an example.
- **Render the diagrams.** Ask for conservative Mermaid and a render check (`pnpm check` parses every block; `pnpm docs:diagrams`, or the project's equivalent, renders them) whenever a diagram matters.
- **Checks parse, they don't grep.** A guard or a check you prescribe reads the structure (the command line, the AST, the YAML), never the raw text, or it refuses data that merely mentions a word.
- **A status or docs brief copies attribution.** It says "copy each decision's attribution from its source PR or issue, never normalize it". In the diff, check every `Decided by` line against its date: today's session name on an older decision rewrites who decided it.

### Shared resources and the heavy slot

- **Shared resources get an owner in the brief.** For a local stack, a database or a port that several workers use, say: "stop it only if you started it and nobody else needs it, and announce every start and stop". Before stopping a stack, list the containers it owns, and check what still runs afterwards.
- **One holder at a time, handed on after the proof.** The stack and the heavy slot each have one named holder. The holder passes it on with "[slot] released by X, next: Y" when its proofs have finished, not when its build has. A "done" for a rebuild isn't a release.
- **Name the holder before a GO.** Read the last "[slot] released by X, next: Y" in the ledger, and give the GO only to that Y, or after the holder releases to you.
- **With more than two workers, every heavy job waits for your GO:** `pnpm check`, typecheck and any vitest run included. Nothing else runs during a 5x; three parallel checks once filled the swap and killed one. When finals queue up, about six workers is the most one machine carries.
- **A base that moves voids a 5x.** When a PR touching the same module merges during or after a worker's 5x, tell the worker at once: it rebases and reruns the 5x on the rebased head before its PR is merged.

### Before a merge

- **Wait for DONE.** Merge only after the worker's DONE names the final head SHA, and `gh api repos/{owner}/{repo}/pulls/<N> --jq .head.sha` matches it. A mergeable PR can still be waiting for a commit inside its pre-push check.
- **Gate on the metadata check:** `node .claude/scripts/gh-meta.mjs check <N> && <merge>`, on its exit code. Printing the check without gating on it merged a PR with open boxes.
- **The full suite, 5 times, on the final head.** A PR that changes code needs the FULL integration suite 5 times on its final head; a docs-only or agent-tooling-only PR needs `pnpm check` ([build-rules.md](build-rules.md) says it once). Never merge on the suites the worker touched: #107 and #108 were, and the full run would have caught the assertion that left `development` red.
- **A lockfile change needs a dependency audit** (`docs/agents/project.md` → Checks) on its head. The supply-chain policy check doesn't flag known advisories.
- **A permissions or auth change needs the project's security tests**, when it has them, on its head (`docs/agents/project.md` → Checks).
- **Every "Before release (owner)" bullet can be done with what ships:** a screen, a script or a documented command. If only a test can do it, the PR has a gap.

### After a merge

- **Post-merge steps wait for MERGED.** Comment, close, move a card, delete a branch or remove a worktree only after the PR's state reads `MERGED`, in one `&&` chain, so a failed merge changes nothing else. Never `;`.
- **Never pipe a step that gates the chain.** `cmd | tail && next` runs `next` when `cmd` failed, because `tail` exited 0. Run it without the pipe, or `set -o pipefail` first.
- **You remove the worktree, not the worker.** Send `CLOSE` ("leave the worktree"), wait for the idle notice, then run `worktree.mjs remove … --delete-remote` from the main checkout. The worker's own agents may still be reading the tree.

### Watching the workers

- **A waiting team needs a watcher.** After a brief that makes a worker wait, subscribe with `notify_when_idle`. When everyone is idle, check the stack lock (is its pid alive?) and the queue at once. A whole team once sat idle for 50 minutes behind a dead lock.
- **A worker on a permission prompt is silent.** It is neither idle nor sending messages, so nothing wakes you: one sat for 7.5 hours with three workers behind it. That is what the watcher is for ([SKILL.md](SKILL.md) → Watch the workers).
- **Test a watcher on the case it must catch.** Run it once against a pane that shows a prompt and see it fire before you rely on it. One stripped the `-` from window names, so every capture failed in silence for a day.


## Template

```text
[<task>] BRIEF: <imperative title, ≤ 70 chars>

<the header: brief-header.md, filled in>

## Setup
- EnterWorktree with path `<absolute path>` (branch `<branch>` from `origin/<base>` @ `<sha>`), then install the dependencies.
- Issue: #<N>, milestone `<title>`. Dev server, if needed: port <port>.

## Goal
<2–4 sentences: what changes, for whom, and why now.>

## Context
- Owner's decisions: <verbatim>
- Where it lives: `<file>` (`<symbol>`) …
- In parallel: <task> on `<branch>` touches `<files>`. Don't edit them; send me a QUESTION if you need to.

## Scope
- In: …
- Out: …

## Done when
- [ ] <observable criterion>
- [ ] Checks (`docs/agents/project.md` → Checks): <the rows that apply>
- [ ] `/code-review` on your diff, findings fixed

## Ask me before
- <the forks you foresee>; anything that widens the scope, changes the schema or permissions, or changes the UX direction.

## Reserved for you
- <the ADR and migration numbers this task may use, or "none: ask me first">

<the tail: "Rules for building" and "Deliver" from build-rules.md>
```

- **The header** is [brief-header.md](brief-header.md): who speaks, how to reply, the standing owner rules verbatim, and how a decision is signed.
- **The tail** is [build-rules.md](build-rules.md): the heavy-job slot, the reviews before it, the reserved numbers, the checks a merge needs, and how to deliver.
- **Keep each brief** in `.claude/orchestrator/briefs/<worker>.md` and send the worker one line, "Read `<path>` and follow it", so a restarted session can be pointed at it again.

## Other messages to a worker

| First line | Body |
|---|---|
| `[<task>] ANSWER: …` | the answer and what it rests on, with the owner's words verbatim |
| `[<task>] UPDATE: …` | the plan changed: an owner instruction, or a merge that affects the worker |
| `[<task>] REVISE: …` | numbered fixes after review: the file, what, and why |
| `[<task>] CLOSE: …` | merged as `<subject>`; leave the worktree (ExitWorktree, keep) and stop |
| `[<task>] STOP: …` | drop the task, with the reason and what to do with the work |

## Messages to the owner

In Romanian, and short. A decision request has the question in one sentence, then the options with their consequences, then your recommendation. Never paste a worker's message back: the owner already sees it.
