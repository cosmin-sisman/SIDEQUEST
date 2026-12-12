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

Each one cost a redo once. Check the brief against them before sending it.

- **Check the platform first.** Before prescribing a platform feature (a GitHub field, a library option, a cloud setting), find what the platform already offers natively, through its API or docs, and prefer it.
- **Read-only means read-only.** Anything the owner marked read-only needs their explicit OK before any write, even a reversible one.
- **Shared resources get an owner in the brief.** For a local stack, a database or a port that several workers use, say: "stop it only if you started it and nobody else needs it, and announce every start and stop". Before stopping a stack, list the containers it owns, and check what still runs afterwards.
- **Reserve numbers.** Give each brief its ADR number (and anything else numbered in sequence). Keep the next free one in the ledger, never "the next free number".
- **Render the diagrams.** Ask for conservative Mermaid and a render check (`pnpm docs:diagrams`, or the project's equivalent) whenever a diagram matters.
- **Post-merge steps wait for MERGED.** Comment, close, move a card or delete a branch only after the PR's state reads `MERGED`, chained with `&&`, so a failed merge changes nothing else.
- **Checks parse, they don't grep.** A guard or a check you prescribe reads the structure (the command line, the AST, the YAML), never the raw text, or it refuses data that merely mentions a word.


## Template

```text
[<task>] BRIEF: <imperative title, ≤ 70 chars>

From the orchestrator (<your session name>), on the owner's behalf. Protocol: .claude/skills/orchestrate/worker.md. Reply with ACK first.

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

## Deliver
`/pr` into `development` with `Closes #<N>`, then DONE to me. Don't /ship.

## Ask me before
- <the forks you foresee>; anything that widens the scope, changes the schema or permissions, or changes the UX direction.
```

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
