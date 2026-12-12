---
name: ship
description: "Squash-merge a green, reviewed PR into development, remove its worktree and branches, and close its issues with the Romanian comment. Use when the owner agreed to the merge; PRs into main go through release."
argument-hint: "<PR number>"
---

# /ship: merge into `development` and close the loop

PR: $ARGUMENTS

Policy: [git-workflow.md](../../policy/git-workflow.md) → Merging, Closing issues. Run it from the main checkout, on `development`. When an orchestrator is active, only the orchestrator ships.

!`gh pr view $ARGUMENTS --json number,title,state,isDraft,baseRefName,headRefName,mergeable,mergeStateStatus,body`

## 1. May you merge?

Everything below must hold. Otherwise stop and say why.

- The owner agreed to this merge, or the standing permission in `docs/agents/project.md` → GitHub covers it, and the owner didn't ask to look first. Under the standing permission, the policy → Merging conditions hold too: when an orchestrator is active, it has reviewed the PR, and the checks are green as defined there.
- The base is `development`. A PR into `main` goes through `/release`.
- The PR is `OPEN` and not a draft.
- `node .claude/scripts/gh-meta.mjs check <N>` exits 0: the PR has its assignee, type label, its issue's milestone and a board Status, closes an issue (or refs one that stays open, from a branch not linked to it), and has no unchecked box (the `## Checklist` and `## Before merge` included). Exit 1: fix what it names (`gh-meta.mjs pr <N>`, or the PR body); tick a box only when its item is really done.
- `gh pr checks <N>` is all green (with no CI, it reports no checks; the local checks of the policy → Merging count instead).
- Every actionable review comment is fixed or answered.
- `node .claude/scripts/pr-title.mjs <N>` exits 0.
  - Exit 1: fix the title with `gh api -X PATCH repos/{owner}/{repo}/pulls/<N> -f title="…"` (not `gh pr edit`: `docs/agents/issue-tracker.md` → Metadata).
  - Exit 2: retry, and never change the title on exit 2.

## 2. Behind or conflicting

If `mergeable` isn't `MERGEABLE`, or `mergeStateStatus` is `BEHIND` or `DIRTY`:

1. Fix it in the PR's worktree, never in the main checkout:

   ```
   git fetch origin && git merge origin/development
   ```

2. Resolve the conflicts. Two branches that each added an ADR with the same number: keep both files and renumber yours to the next free one in `docs/adr/`.
3. Rerun the checks, push, and wait for the PR's checks again.

The orchestrator doesn't do this itself: it sends `REVISE` to the worker.

## 3. Merge (squash)

```
gh pr merge <N> --squash --subject "<PR title> (#<N>)"
gh pr view <N> --json state -q .state     # → MERGED
```

Don't pass `--delete-branch`: gh can't delete a branch that a worktree has checked out. Step 4 removes both branches.

## 4. Local `development` and cleanup

```
git switch development        # only if the main checkout isn't on it
git pull --ff-only
node .claude/scripts/worktree.mjs remove <head> --delete-remote
```

- The script removes the worktree, the local branch and the remote branch.
- It refuses while the worktree has uncommitted or unpushed work.
- It fails while a session or a dev server still uses the worktree. That session leaves it first (ExitWorktree, `keep`).

## 5. Issues

For every `Closes #n` in the body:

1. The merge into the default branch normally closed it already: `gh issue view <n> --json state,milestone`. If it has no milestone, give it one.
2. Comment with the PR number typed in, through a file in the scratchpad:

   ```
   Rezolvat în #<N>, pe `development`; ajunge în producție la următorul release.

   🤖 Generated with [Claude Code](https://claude.com/claude-code)
   ```

3. If the issue is still `OPEN`, run `gh issue close <n>`. Tick only the tasks this PR clearly did.
4. **Board:** `node .claude/scripts/gh-meta.mjs status <n> Done` and `… status <N> Done`, then check whether the milestone is empty (the `github-workflow` skill).

For every `Refs #n`:

- Leave the issue open, and comment on what went in and what is left.
- If the merge closed it anyway (a branch linked through `gh issue develop` closes its issue), reopen it: `gh issue reopen <n>`.

## 6. Report (in Romanian)

- Give the merge subject and the URLs of the issues it closed.
- Show what now waits for production: `git log --oneline origin/main..origin/development`.
- If the change fixes something users hit in production, propose `/release`.
