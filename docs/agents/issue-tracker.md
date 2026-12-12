# Issue tracker: GitHub

Read by every skill that says "publish to the issue tracker", "fetch the ticket" or "apply a triage label" (`to-spec`, `to-tickets`, `triage`, `wayfinder`, `implement`, `two-axis-review`, …). Issues live in this repo's GitHub Issues, through the `gh` CLI. The project rules win over a skill's own wording: [.claude/policy/git-workflow.md](../../.claude/policy/git-workflow.md) → Tickets, Milestones and [language.md](../../.claude/rules/language.md).

## House rules (always)

- **Romanian, with diacritics:** title `<Zonă>: <problema pe scurt>` (zones in `docs/agents/project.md` → Project). The body follows the template for its type in `.github/ISSUE_TEMPLATE/` (`feature.md`, `bug.md`, `chore.md`), or the skill's own template translated, for a spec or a tracer-bullet ticket.
- **Type, labels and assignee:** the native Issue Type (`Feature`, `Bug` or `Task`), never a type label. Labels are only for triage states (`docs/agents/triage-labels.md`) and `question`. Assignee `@me`.
- **Milestone:** exactly one, from `docs/agents/project.md` → GitHub, by the placement rule in the policy → Milestones.
- **Board and relations:** every issue goes on the repo's Project board with its fields, its parent and its blockers, through `gh-meta.mjs` (below).
- **Body files:** write the body to a file in the scratchpad and pass `--body-file`.
- **Own repo only:** before the first create of a session, run `gh repo view --json nameWithOwner`. File issues only into the owner's repo, never into `mattpocock/skills` or `cursor/plugins`.
- **Footer:** the last line is `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

## Operations

- **Create:** `gh issue create --title "…" --body-file <f> --assignee @me`, then complete it: `node .claude/scripts/gh-meta.mjs issue <n> --type … --milestone "<title>" --priority … --effort … [--parent <p>] [--blocked-by <a>,<b>]` (the `ticket` skill, step 5).
- **Read:** `gh issue view <n> --json number,title,body,labels,comments,milestone`; the type, issue fields and relations: `node .claude/scripts/gh-meta.mjs check <n>`.
- **List:** `gh issue list --state open --label <l> --json number,title,labels`.
- **Sub-issue and blocked by:** `node .claude/scripts/gh-meta.mjs issue <child> --parent <p> --blocked-by <n>,<m>`. It uses the native links (GraphQL `addSubIssue`, `addBlockedBy`), never a text line. The child's body also says `Parte din #<p>` on its first line.
- **Open blockers:** `gh api repos/{owner}/{repo}/issues/<n> --jq .issue_dependencies_summary.blocked_by` (0 = startable).
- **Comment, label, close:** `gh issue comment <n> --body-file <f>`, `gh issue edit <n> --add-label/--remove-label`, then `gh issue close <n>` after the comment.
- **Work an issue:** start it with `/new-branch <n>` and deliver it with `/pr`. Never commit on `development` or `main`.

## Metadata (what every issue and PR carries)

Only what GitHub has natively, in English. `gh-meta.mjs` sets it and `gh-meta.mjs check <n>` verifies it; `/ship` refuses a PR whose check fails.

| | Issue | Pull request |
|---|---|---|
| Type | native Issue Type: `Feature` ← `feature.md`, `Bug` ← `bug.md`, `Task` ← `chore.md` (tooling, infrastructure, agents, docs, questions) | label from the Conventional Commit type of the title: `feat` → `enhancement`, `fix` → `bug`, `docs` → `documentation` (GitHub's default labels), the rest → `chore`. It sorts the release notes (`.github/release.yml`) |
| Editing a PR | — | `gh pr edit` fails on repos that once had classic Projects (`projectCards` is gone). Edit the body or title with `gh api -X PATCH repos/{owner}/{repo}/pulls/<N> -F body=@<file>` (or `-f title=…`); labels, assignees and milestone go through `gh-meta.mjs pr <N>`. `gh issue edit` (and `--body-file`) works: only `gh pr edit` breaks |
| Assignee | `@me` | the author |
| Milestone | the one it serves (policy → Milestones) | its issue's |
| Board Status | follows the work (the `github-workflow` skill). GitHub keeps it in step with the state: Status `Done` closes an issue, and moving a closed issue's Status out of `Done` reopens it, so `gh-meta.mjs` moves a closed or merged item only to `Done` | `In review`, then `Done` |
| Priority (issue field) | `Urgent`: production or everyone's work is blocked · `High`: blocks other issues, or the next to take · `Medium`: in the phase's order (the default) · `Low`: when there is room | — (issue fields don't exist on PRs) |
| Effort (issue field) | `Low`: a short session · `Medium`: one session · `High`: several sessions; bigger than that, split it into sub-issues | — |
| Start date, Target date (issue fields) | `Start date` is set to the day work starts (`gh-meta.mjs status <n> "In progress"`); `Target date` only when there is a real deadline | — |
| Relations | parent (an epic's part) and native blocked by | `Closes #N`, which links it in the issue's Development panel |
| Reviewers | — | as `docs/agents/project.md` → GitHub says |

The work area isn't a field: the title's `<Zonă>:` prefix names it, and the assignee shows who has it. The issue fields are the organization's; `gh-meta.mjs setup` shows them as board columns.

What each step fills in, from ticket to merge:

```mermaid
sequenceDiagram
  participant A as agent
  participant M as gh-meta.mjs
  participant GH as GitHub (issue, PR, board)
  A->>GH: /ticket: gh issue create (title, body, assignee)
  A->>M: issue <n> --type --milestone --priority --effort --parent --blocked-by
  M->>GH: Issue Type, milestone, sub-issue, blocked by
  M->>GH: issue fields Priority and Effort, board item with Status Todo
  M-->>A: check: metadata ok
  A->>GH: /new-branch: worktree.mjs links the branch (gh issue develop)
  A->>M: status <n> "In progress"
  M->>GH: Status In progress, Start date = today
  A->>GH: /pr: gh pr create with Closes #N
  A->>M: pr <N>
  M->>GH: PR assignee, type label, the issue's milestone
  M->>GH: PR on the board as In review, and the issue In review
  A->>M: /ship: check <N>
  M-->>A: metadata ok, no unchecked box (else ship stops)
  A->>GH: squash merge, Closes #N closes the issue
  A->>M: status <n> Done, status <N> Done
```

How an issue moves on the board:

```mermaid
stateDiagram-v2
  state "In progress" as InProgress
  state "In review" as InReview
  [*] --> Todo: /ticket (gh-meta issue)
  Todo --> InProgress: /new-branch (gh-meta status)
  InProgress --> InProgress: paused or blocked, with a comment
  InProgress --> InReview: /pr (gh-meta pr)
  InReview --> InReview: review fixes on the same PR
  InReview --> Done: /ship merges into development
  Done --> [*]
```

## Pull requests as a triage surface

**PRs as a request surface: no.**

## Wayfinding (`wayfinder`)

- **The map:** one issue labelled `wayfinder:map`.
- **Its tickets:** sub-issues labelled `wayfinder:<research|prototype|grilling|task>`.
- **Claim a ticket:** `gh issue edit <n> --add-assignee @me`.
- **Resolve a ticket:** comment, close, then append the gist and link to the map's "Decisions so far".
