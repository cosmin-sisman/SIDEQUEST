# Git workflow: tickets, branches, commits, PRs, merges, releases

The full policy, read on demand (the always-loaded summary is `.claude/rules/git-workflow.md`). The procedures are skills: `ticket`, `new-branch`, `pr`, `ship` and `release`; this file is the policy they follow. `gh` runs as the owner, and `{owner}/{repo}` in `gh api` paths is filled in from the checkout's remote.

## Attribution

Several people and agents work here, so every decision and note says who made it.

- **The person:** the SessionStart hook shows the session's GitHub login (`gh api user`) and `git config user.name`, and warns when `gh` isn't authenticated or the login isn't in `docs/agents/project.md` → Maintainers.
- **The format:** `Decided by \`<login>\`, <YYYY-MM-DD>`, with the person's words verbatim when they said it. Romanian text may say `Decis de`. Use it in specs, in ADRs (the `deciders` field), in issue and PR text that quotes a decision, in briefs, and in the agent's notes ("Recorded by").
- **An orchestrator deciding while a person is away** signs `Decided by the orchestrator \`<session name>\`, delegated by \`<login>\`, <YYYY-MM-DD>`, never as the person, and only for technical, reversible choices. A summary copies each attribution from its source and never rewrites an older one under today's session name.
- **No notifications by accident:** a login is written in backticks, never as a bare `@login`.
- **Approvals belong to a login:** a standing permission or an approval is valid for the person who gave it. Another person's request needs their own approval. Maintainers and what each may approve: `docs/agents/project.md` → Maintainers.
- **Questions for the owner** live in GitHub issues labelled `needs-owner`, with the options and a recommendation, not in a local file.

## Branches

| Branch | Role |
|---|---|
| `main` | Production. It changes only through a release PR (`development` → `main`) or a hotfix PR. |
| `development` | The integration branch and GitHub's default branch. Every feature or fix PR targets it. |
| `feat/…`, `fix/…`, `docs/…`, `chore/…`, `refactor/…`, `perf/…`, `test/…` | One change each, cut from a fresh `origin/development`. |
| `hotfix/…` | An urgent production fix, cut from `main`, with its PR into `main`. |

- No commits or pushes go straight to `main` or `development`. Every change goes through a PR, including the `main` → `development` sync after a hotfix.
- Every branch lives in its own worktree, `.claude/worktrees/<branch with / → ->`. `/new-branch` creates it with `worktree.mjs`, and the main checkout stays on a clean `development`. Don't use `claude --worktree` or EnterWorktree with a `name`. They name the branch `worktree-<name>`, cut it from the default branch whatever the change, and link no issue. Enter a worktree with EnterWorktree and its `path`.
- **Naming:** `<type>/<issue>-<slug>` when there is an issue (`fix/42-slot-overlap`), otherwise `<type>/<slug>`. Use English, lowercase kebab-case, 2–5 words.

## Tickets (GitHub issues)

- Anything worth tracking becomes an issue: a bug, a missing piece, tech debt, a misleading doc, a security concern. While you work on something else, don't fix it silently and don't let it die in chat. **Propose a ticket** (a title, plus one line on why it matters) and create it once the owner agrees. A direct request ("fă un ticket…") counts as agreement.
- **Language and title:** write the issue in Romanian with diacritics, using the structure of the template for its type in [.github/ISSUE_TEMPLATE/](../../.github/ISSUE_TEMPLATE/): `feature.md`, `bug.md` or `chore.md`. The title is `<Zonă>: <problema pe scurt>`, at most 70 characters, with the zones from `docs/agents/project.md` → Project.
- **Duplicates:** search first (`gh issue list --state all --search "<cuvinte>"`). If an issue already covers it, comment on that one or extend it instead of opening a twin.
- **Type and labels:** the native Issue Type: `Feature` (the `feature.md` template), `Bug` (`bug.md`) or `Task` (`chore.md`: tooling, dependencies, infrastructure, agents, documentation). Issues carry no type label; labels are for triage states and `question` (a decision only the owner can make). The area goes in the title, not in a label. The assignee is `@me`.
- **Complete at creation:** type, milestone, assignee, the organization's issue fields (`Priority`, `Effort`, and `Start date` / `Target date` when known), the board Status, the parent for an epic's part and the native "blocked by" links. `.claude/scripts/gh-meta.mjs` sets them and checks them; what goes in each field is in `docs/agents/issue-tracker.md` → Metadata.
- **Work always comes from an issue.** Every issue and every PR goes on the repo's Project board (`docs/agents/project.md` → GitHub), and its Status follows the work: the `github-workflow` skill.
- **One PR closes one issue.** Work too big for one PR becomes an epic with sub-issues, and each branch links its own sub-issue. A PR from a linked branch closes that issue when it merges, so linking the parent would close it after the first part.
- Checkboxes are only for work (`## Taskuri`) and checks (`## Verificare`).

## Milestones

- Every issue has exactly one milestone. A PR takes the milestone of the issue it closes.
- **The plan's milestones** (phases, in order) are listed in `docs/agents/project.md` → GitHub.
- **Placement:** an issue goes into the milestone it serves. Cross-cutting work (infrastructure, tooling, agents) goes into the earliest milestone still open. A child issue takes its epic's milestone.
- A milestone is closed once all its issues and PRs are closed, and it had some: a phase with no tickets yet stays open (`/release verify` does it).

## Commits

- Use English Conventional Commits: `<type>(<scope>): <summary>`, imperative, lowercase, no final period, at most 72 characters. The scopes are listed in `docs/agents/project.md` → Project.
- An optional body says *why*. End the message with the attribution trailer from the system reminder.
- Pass multi-line messages through a file (`git commit -F <file>`).

## Pull requests

- **Base:** `development`. Only release PRs (`development` → `main`) and `hotfix/*` PRs target `main`.
- **Title:** the title becomes the squash commit: `<type>(<scope>): <summary> [#N]`. The bracket lists exactly the issues the description closes or refs, ascending (`[#12, #15]`), and it is omitted when the PR names no issue. The 72 characters include the suffix, so shorten the summary, never the list. Check the title with `node .claude/scripts/pr-title.mjs`.
- **Description:** in English, with the structure of [.github/pull_request_template.md](../../.github/pull_request_template.md). Use `Closes #N`, or `Refs #N` when the issue stays open. GitHub closes any issue that follows `fix`, `close` or `resolve` anywhere in the body, so mention other issues without those words in front.
- One PR holds one change. Open it when the change is done and verified (`docs/agents/project.md` → Checks), after `/code-review` on your own diff.
- **Metadata:** the author as assignee, the type label of its title (`docs/agents/issue-tracker.md` → Metadata; it sorts the release notes), its issue's milestone, and the board item with Status `In review`. `/pr` sets it with `gh-meta.mjs pr <N>`; `/ship` refuses a PR whose `gh-meta.mjs check <N>` fails, which includes an unchecked box.
- **Reviewers on GitHub:** as `docs/agents/project.md` → GitHub says.
- **Reviews:** read every review comment before merging. Fix what is right and answer the rest with the reason, in the comment's language. A finding outside the PR's scope becomes a ticket proposal, not scope creep.

## Merging

| PR | Method | Commit subject |
|---|---|---|
| feature/fix → `development` | **squash** | `<PR title> (#N)` |
| release `development` → `main` | **merge commit**, never squash, never delete `development` | `<PR title> (#N)` |
| hotfix → `main` | **merge commit** | `<PR title> (#N)` |

- **Into `development`:** merge after the owner agrees in chat, or under a standing permission. A standing permission, if any, is recorded in `docs/agents/project.md` → GitHub, with the owner's words and the date. It never covers `main`. A PR is merged under it only when both hold:
  - **Reviewed:** when an orchestrator is active, it has reviewed the PR and asked for no more changes.
  - **Green:** every row of `docs/agents/project.md` → Checks that matches the diff passed, and the `/code-review` findings are fixed or answered. A row whose command is `none yet` doesn't apply; while every app check is `none yet`, green means `node --test .claude/scripts/` passes and `/code-review` is handled.
- **Into `main`:** the owner clicks the merge, because the auto-mode classifier refuses an agent's production deploy. The agent opens and checks the release PR, then verifies the result (`/release verify`). Always ask first when the release has a destructive migration (a dropped or renamed table or column, a type change that loses data, a mass update or delete), changes auth or permissions broadly, or needs an env var that isn't set yet.

## Releases

- **The version** is a semver tag, `vMAJOR.MINOR.PATCH`. `node .claude/scripts/release-version.mjs` computes it from the latest tag on GitHub.
  - **Before launch:** each release from `development` is `v0.MINOR.0`, MINOR + 1. The first release is `v0.1.0`.
  - **A hotfix** on `main` adds 1 to PATCH (`--hotfix`).
  - **`v1.0.0`** is the go-live. Only the owner decides it (`--major`). After it, a release adds 1 to MINOR and a hotfix adds 1 to PATCH.
- **The release PR's title** is `release-vX.Y.Z: <summary> [#a, #b]`, with no length limit. The bracket lists every issue from the suffixes of the PRs it ships.
- **The tag** goes on the merge commit in `main`. It is created on GitHub with its GitHub Release (`gh release create vX.Y.Z … --generate-notes`), never pushed from a checkout. `.github/release.yml` sorts the notes by the PR type labels.
- **Milestones are the plan's phases, not releases.** After a release, `/release verify` closes every milestone whose issues and PRs are all closed (an empty future phase stays open). Nothing creates or rolls a milestone.
- **After a hotfix:** open `chore: sync main into development` (`main` → `development`) and merge it with a merge commit.

How do the branches and tags move?

```mermaid
gitGraph
  commit id: "start"
  branch development
  checkout development
  commit id: "feat A [#11]"
  commit id: "feat B [#12]"
  checkout main
  merge development tag: "v0.1.0"
  branch hotfix
  checkout hotfix
  commit id: "fix: urgent [#14]"
  checkout main
  merge hotfix tag: "v0.1.1"
  checkout development
  merge main id: "sync main into development"
  commit id: "feat C [#13]"
  checkout main
  merge development tag: "v0.2.0"
```

Which version does the next tag get?

```mermaid
flowchart TD
  s0(["Something merges into main"]) --> q1{"A hotfix branched from main?"}
  q1 -->|yes| patch["PATCH + 1: v0.1.0 → v0.1.1"]
  q1 -->|no, a release from development| q2{"Did the owner call it the go-live?"}
  q2 -->|yes| major["v1.0.0 (later: MAJOR + 1)"]
  q2 -->|no| minor["MINOR + 1, PATCH 0: v0.1.1 → v0.2.0"]
  minor --> title["Release PR title: release-vX.Y.Z: summary [#a, #b]"]
  major --> title
  patch --> fixtitle["Hotfix PR keeps its fix(scope): title; the tag gets the version"]
```

## Closing issues

- `Closes #N` closes the issue when the PR merges into `development`, the default branch. `/ship` then comments on the issue exactly this, with the PR number typed in:

  ```
  Rezolvat în #<PR>, pe `development`; ajunge în producție la următorul release.
  ```

- A hotfix into `main` closes nothing by itself, so `/release hotfix` closes its issues.
- **A question stays open until its answers are applied** (Decided by the owner, 2026-11-29). Whoever answers a `needs-owner` issue swaps the label for `ready-for-agent` and leaves it open. It closes through the PR that applies the answers (`Closes #N`), or, with nothing to build, by the orchestrator with a comment that starts `Răspunsurile au intrat în:` and links where they went. `gh-meta.mjs check <N>` warns otherwise. The full rule: [docs/agents/triage-labels.md](../../docs/agents/triage-labels.md).
