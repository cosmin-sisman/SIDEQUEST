# The orchestrator's state, archived

What the orchestrator session keeps in `.claude/orchestrator/` (gitignored), copied into git so that another person, on another machine, can continue. Decided by the owner, 2026-12-12; their words are in `docs/agents/project.md` → Principles.

**Snapshot as of:** none yet. Nothing has been archived since this folder was created.

Everything here is a copy, replaced whole at the next archive ([setup.md](../skills/orchestrate/setup.md) → Archiving the ledger). The live files stay local, because they change every minute. An earlier snapshot stays in git: `git log -- .claude/orchestrator-archive/` finds it, and `git show <commit>:.claude/orchestrator-archive/ledger.md` reads it.

**The current state is in [docs/agents/status.md](../../docs/agents/status.md),** not here. Come here for the detail and the history behind it.

| Part | What it is | How to read it |
|---|---|---|
| `ledger.md` | every event on the archiving machine: the task table, the reservations, what waits for the owner, each dispatch, each merge, the orchestrator's own mistakes | from the end: its last lines are the newest. For the state and the reservations, read status.md, which was written from them. Search it, don't load it whole |
| `briefs/` | what the orchestrator sent to workers: one brief per worker (`w-<issue>.md`) | as examples of a brief, and for what a merged PR was asked to do |
| `parts/` | `hdr.md` and `build-rules.md`: the header and the shared rules every brief carried on that machine | **don't reuse them:** `hdr.md` carries a session name. Start from [brief-header.md](../skills/orchestrate/brief-header.md) and [build-rules.md](../skills/orchestrate/build-rules.md), which are maintained |
| `board.json` | the state in plain Romanian for the person, when the machine had one | background |

## What to know before reading

- **Snapshot line:** each archive rewrites the line above with the date and whose machine it came from, by GitHub login: `Snapshot as of <YYYY-MM-DD>, from \`<login>\`'s machine (orchestrator session \`<name>\`).`
- **"I" and "my" are an orchestrator session,** not a person. A decision keeps the name its source gives it, and names the person by their GitHub login.
- **Left out:** the runtime files `session.json`, `identity.json`, `inbox.jsonl` and `outbox.jsonl`.
- **The memory notes aren't here:** they live in [.claude/memory/](../memory/README.md), because they are added to and corrected, and nothing in an archive is.
- **The ledger is a record of what the orchestrator wrote at the time, not a rule.** Where it and a rule file or `docs/agents/project.md` differ, the file wins.
- **No personal data and no secrets:** each copy is scanned before it is committed for emails, phone numbers outside the invented test ranges, key and token patterns, and people's names other than GitHub logins.
- **It isn't checked like the docs.** Old briefs and ledger lines can name files, flags and numbers that have since changed; verify against the code before acting on one.
