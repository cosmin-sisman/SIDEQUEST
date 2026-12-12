<!--
English. Title = the squash commit: <type>(<scope>): <summary> [#N]   (check: node .claude/scripts/pr-title.mjs)
[#N] = exactly the issues under Closes / Refs below; no suffix when there is no issue.
Base: development. Only release (development → main) and hotfix/* PRs target main.
Policy: .claude/policy/git-workflow.md · procedure: /pr
-->

## What

<!-- What changes, in a few bullets. -->

## Why

<!-- The problem or goal. Closes #N (or Refs #N if the issue stays open). The ADR in docs/adr/ if it records a decision. -->

## Diagrams

<!-- Every diagram this PR adds or changes, copied here so the reviewer sees it (docs/architecture/diagram-guide.md). "None: <why>" when the change has no flow, state, contract, route, schema or topology. -->

## How it was tested

<!-- Real results from `docs/agents/project.md` → Checks: commands and their output counts, what was checked in the browser (1440 / 390 px, light / dark). -->

## Blast radius

<!-- What else this could break beyond the diff, and the one fact it's safe because of (proven by running code, or marked unproven). -->

## Production

<!-- What changes in production: migrations, new env vars on the hosts. "Nothing" when nothing. The owner's own steps go under a "Before release (owner)" heading, as plain bullets, never as checkboxes; each one must be doable with what ships. -->

## Checklist

- [ ] One change, closing one issue (`Closes #N`)
- [ ] Metadata set by `node .claude/scripts/gh-meta.mjs pr <N>`: assignee, type label, the issue's milestone, board Status `In review` (`gh-meta.mjs check <N>` prints `metadata: ok`)
- [ ] The checks of `docs/agents/project.md` → Checks that match the diff ran, with their results above
- [ ] `/code-review` on the diff, real findings fixed
- [ ] No secrets, no personal data (test data is made up)
- [ ] Docs, ADR, `GLOSSARY.md` and new env vars (`*.example`) updated where the change needs it
- [ ] The affected diagrams in `docs/architecture/` are updated in this PR, with their index rows (or: not applicable, because …)

## Notes for reviewers

<!-- Optional: trade-offs, follow-ups, screenshots. Delete if empty. -->

## Before merge

<!-- Optional: only unchecked items that still block the merge. Delete if empty. -->
