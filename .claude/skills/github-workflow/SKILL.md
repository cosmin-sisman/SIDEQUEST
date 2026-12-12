---
name: github-workflow
description: The GitHub layer the other workflow skills don't cover - the Project board (add every issue and PR, its Status and fields, through gh-meta.mjs), phase milestones, progress comments on the issue and the PR, keeping checklists and descriptions current, and checking the issue and board after a merge. Use at each step of ticket, new-branch, pr and ship, and whenever an issue or PR changes state.
---

# /github-workflow: the board, the phases and the paper trail

A thin index. The steps themselves live in `ticket`, `new-branch`, `pr`, `ship` and `release`, and the rules in [git-workflow.md](../../policy/git-workflow.md). This skill adds only what those skills don't do. The board and the milestone list are in [docs/agents/project.md](../../../docs/agents/project.md) → GitHub.

## The board follows the work

| When | Issue Status | PR |
|---|---|---|
| `ticket` creates it | `Todo` | — |
| `new-branch` links a branch to it | `In progress` | — |
| `pr` opens the PR | `In review` | added, `In review` |
| `ship` merges it into `development` | `Done` | `Done` |
| `release` merges the release PR into `main` | — (already `Done`) | release PR added, `Done` |
| `release hotfix` merges a hotfix PR into `main` | `Done` | hotfix PR `Done`; the `main` → `development` sync PR added, `Done` once merged |
| work stops without a merge (paused, blocked) | stays `In progress`, with a comment | stays `In review` |

```
node .claude/scripts/gh-meta.mjs status <n> "<Todo|In progress|In review|Done>"   # an issue or a PR: adds it to the board if needed
node .claude/scripts/gh-meta.mjs check <n>                                       # what it carries, and what it is missing
```

- `gh-meta.mjs` finds the board (the one Project linked to the repo) and its fields by name, so no skill holds a GraphQL ID. The fields and what goes in them: [docs/agents/issue-tracker.md](../../../docs/agents/issue-tracker.md) → Metadata.
- GitHub's built-in board automation may already set `Done` on close or merge. Check the Status anyway and set it when it didn't.
- **Token scope:** the board needs the `project` scope (`gh auth status` lists the token's scopes). Without it, `gh-meta.mjs` stops with a GraphQL scope error (`gh project …` with `missing required scopes [project]`), and the fix is `gh auth refresh -s project`. The refresh opens a browser login, so the owner runs it; report the step as blocked until then, and never work around it.

## The board's views

`node .claude/scripts/gh-meta.mjs setup` creates or updates them by name: Overview (issues, grouped by milestone), Board (issues by Status), Pull requests, and Roadmap (issues on their dates). Their filters and columns are `VIEWS` in the script, the one source. `setup` prints, per view, what only the UI can set (grouping, the board's column field, the roadmap's dates, the sub-issue hierarchy): do those once, by hand.

- **Why an issue seems missing:** a table with the sub-issue hierarchy on folds every sub-issue under its parent's collapsed row. With most issues under one epic, the table looks nearly empty. Turn the hierarchy off in Overview (the Parent issue column still names the epic), or expand the epic's row.
- **Linked pull requests** fills in for an issue only through a PR that closes it (`Closes #N`). `gh-meta.mjs check` warns on an issue closed with no PR behind it, and on a PR that only refs its issue.

## Phase milestones

- Every issue gets the milestone it serves, by the placement rule in the policy → Milestones. A PR gets its issue's milestone (`gh-meta.mjs pr <N>`).
- After a merge, if the issue's milestone has no open issues left, propose closing it to the orchestrator (or the owner): `gh api repos/{owner}/{repo}/milestones --jq '.[] | [.number, .title, .open_issues] | @tsv'`. REST `open_issues` counts open PRs too, so a milestone with only an open PR left isn't empty yet.

## Questions for the owner

- A decision only the owner can make becomes a `needs-owner` issue, assigned to them: the question, the options with their consequences, a recommendation, and who recorded it. When they answer, quote them ("Decided by `<login>`, <date>") in the issue, swap `needs-owner` for `ready-for-agent` and leave it open: it closes with the PR that applies the answers, or, with nothing to build, with the orchestrator's comment that starts `Răspunsurile au intrat în:` ([triage-labels.md](../../../docs/agents/triage-labels.md)).

## Progress comments

- **On the issue (Romanian):** one comment when work starts (the branch), one when the PR opens (its number and what it covers), and one on any pause, block or scope change (what is done, what is left, the exact next step). No comment per commit.
- **On the PR (English):** after you push fixes for review findings, one comment listing what changed and what you answered instead of changing.

## Keep the text current

- **The issue:** tick the `## Taskuri` and `## Verificare` boxes the work actually finished (`gh issue edit <n> --body-file <f>`). Work that moved out of scope becomes a new ticket, and its box gets a note pointing there instead of a tick.
- **Diagrams:** a diagram in an issue is a sketch. When the issue closes, the final one is in `docs/architecture/` and the issue links it ([diagram-guide.md](../../../docs/architecture/diagram-guide.md)).
- **The PR:** when the scope or the evidence changes, update the description (`gh api -X PATCH repos/{owner}/{repo}/pulls/<N> -F body=@<f>`, not `gh pr edit`: `docs/agents/issue-tracker.md` → Metadata): `## What`, `## How it was tested`, and the `## Checklist`.

## After a merge

- `ship` step 5 checks that the issue closed and comments on it. Then make sure the issue and the PR show `Done` on the board, and check the milestone (above).
- After a release or a hotfix into `main`: `release` handles the tag; set the board rows above. An issue's `Done` means "in `development`", so a release moves no issue.
