# Triage labels

Canonical triage roles used by `triage`, `to-spec` and `to-tickets`, mapped to this repo's labels. They sit beside the native Issue Type (`Feature`, `Bug`, `Task`), which replaced the type labels; `question` stays a label, for a decision only the owner can make. Create them once: `/setup-project`.

| Role | Label here | Meaning |
|---|---|---|
| `needs-triage` | `needs-triage` | The owner needs to evaluate it |
| `needs-info` | `needs-info` | Waiting on the reporter for more information |
| `ready-for-agent` | `ready-for-agent` | Fully specified, an agent can take it unattended |
| `ready-for-human` | `ready-for-human` | Needs a person (a decision, access, a manual step) |
| `needs-owner` | `needs-owner` | A question only the owner can decide, with options and a recommendation |
| `wontfix` | `wontfix` | Will not be done |

## A question stays open until its answers are applied

Decided by the owner, 2026-11-29 („adaugă regula”): a closed issue looks done, and three questions were once closed by whoever answered them, before anything was built.

- **Whoever answers** a `needs-owner` issue removes `needs-owner`, adds `ready-for-agent` and leaves the issue **open**. If it still waits on a decision from elsewhere (a client or a partner), it keeps `needs-owner`, and the answer says what is still missing.
- **It closes only** through the PR that applies the answers (`Closes #N`), or, when there is nothing to build, by the orchestrator, with a comment that starts `Răspunsurile au intrat în:` and links where they went (a spec section, an ADR, new tickets).
- **Checked:** `node .claude/scripts/gh-meta.mjs check <N>` warns about a question closed as done with neither a PR that closed it nor that comment (`ANSWERS_APPLIED` in `.claude/scripts/gh-meta.mjs`).
