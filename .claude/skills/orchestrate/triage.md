# Weekly triage

Once a week, the orchestrator triages the open issues and reports to the owner in one comment on the triage issue (`docs/agents/project.md` → GitHub). Follow-ups from PRs pile up quickly; without the triage they turn into noise (duplicates, outdated work, old priorities) and hide what the current goal needs. Decided by the owner, 2026-11-29 („da, deschide tichetele pentru triaj”).

**The report recommends and the owner decides.** Nothing is closed, merged, moved or relabelled before the owner answers the report, except a duplicate the orchestrator opened by mistake. The reading itself goes to a subagent: it's ~60 issues and more than fits in a context.

## 1. The candidates

```
node .claude/scripts/triage-candidates.mjs              # 14 days idle, needs-owner 7 days
node .claude/scripts/triage-candidates.mjs --stale-days 3 --owner-days 2   # early in a project
```

The script only lists issues, it never changes one. It finds:
- issues with no activity for N days;
- pairs of titles that overlap (a possible duplicate or merge);
- issues with no milestone or no Priority;
- `needs-owner` issues waiting longer than M days.

## 2. The judgement, one per issue

Brief a read-only subagent with the goal from [docs/agents/status.md](../../../docs/agents/status.md) → Phase and goal, the script's output, and this list:

| Recommendation | When | The evidence it cites |
|---|---|---|
| **close** | done, obsolete or a duplicate | the merged PR or commit (`gh pr list --state merged --search …`, `git log --grep`), checked in the code; the ADR or decision that superseded it; the other issue |
| **merge** | the same cause as another issue | which issue keeps it |
| **defer** | a later milestone, or `wontfix` | why it doesn't serve the current goal |
| **reprioritize** | its Priority doesn't fit the current goal | the new Priority and why |
| **keep** | nothing to change | — |

- **An epic:** closes when its checklist is done; otherwise the recommendation says what remains.
- **A `needs-owner` question is never "done"** until its answers are applied ([triage-labels.md](../../../docs/agents/triage-labels.md)).
- **Each claim is labelled:** read in the code, read on GitHub, or a guess.

## 3. The report, a Romanian comment on the triage issue

```
## Triaj <YYYY-MM-DD> (<N> tichete deschise)

### De închis
- #N <titlu>: <de ce>, <dovada: PR/commit/ADR/tichetul dublat>
### De unit
- #N în #M: <aceeași cauză>
### De amânat
- #N → <milestone> / wontfix: <de ce>
### Priorități revăzute
- #N <Priority veche> → <nouă>: <de ce, față de obiectiv>
### Întrebări care te așteaptă (needs-owner)
- #N <întrebarea pe scurt>. Recomandare: <...>
### Restul
<numerele care rămân cum sunt>
```

- Only the sections that have rows.
- The owner answers in a comment, item by item or "ok pe toate".
- No personal data. Logins go in backticks, never as a bare `@login`.

## 4. After the owner answers

- **Apply what was agreed:**
  - close with a comment that names the evidence;
  - for a merge, comment on the one that goes and add the missing part to the one that stays;
  - set milestones and Priority with `gh-meta.mjs issue <N> …`.
- **Record it** in [docs/agents/status.md](../../../docs/agents/status.md) at the next update ("Triaj <date>: <n> închise, <m> amânate").
- **A recommendation the owner refused** isn't proposed again unless something changed; the report says what changed.
