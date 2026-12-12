---
name: new-branch
description: Start a change on a correctly named English branch in its own worktree, cut from fresh development (or main for a hotfix), linked to its GitHub issue when there is one. Use before the first edit of any change, including small fixes and doc edits.
argument-hint: "<issue number | short description> [hotfix] [in-place]"
---

# /new-branch: the branch and worktree for a new change

Input: $ARGUMENTS

Policy: [git-workflow.md](../../policy/git-workflow.md) → Branches.

State: !`git status -sb`

Worktrees: !`git worktree list`

## 1. Clean start

- **Already in a worktree whose branch is this work:** create nothing; continue the work.
- **Uncommitted changes in the main checkout:**
  - They aren't part of this work: leave them alone and tell the user.
  - They are this work (you started in the wrong place): ask the user before moving them.

## 2. Name and base

- **Base:** `development`. Use `main` only for a hotfix, when production is broken and the fix can't wait for the next release.
- **With an issue:** read it first with `gh issue view <N> --json title,body,milestone` and `node .claude/scripts/gh-meta.mjs check <N>` (its type, issue fields and blockers).
  - The type follows the Issue Type: `Bug` → `fix`, `Feature` → `feat`, `Task` → `chore`, or `docs` when only documentation changes.
  - A blocker the check shows as `open` must be merged first: tell the user instead of starting. A `closed` one is done.
  - The slug is the English gist of the issue, 2–5 words.
  - If the check names something missing (no milestone, no fields), complete it first with `gh-meta.mjs issue <N> …` (the `ticket` skill, step 5).
  - Once the branch exists, run `node .claude/scripts/gh-meta.mjs status <N> "In progress"` (it also sets an empty `Start date` to today) and comment the branch on the issue (the `github-workflow` skill).
  - An issue labelled `question` is answered by the owner, not branched.
- **For one part of a bigger ticket:** link the part's sub-issue, never the parent.
- **Without an issue:** take the type from the change.

## 3. Create the worktree

```
node .claude/scripts/worktree.mjs new <branch> [--issue <N>]
```

What the script does:

- It creates `.claude/worktrees/<branch with / → ->` from `origin/development` (`origin/main` for `hotfix/*`), so you never switch or pull the main checkout.
- With `--issue`, it creates the branch through `gh issue develop`, which links it in the issue's Development panel. GitHub then closes that issue when the PR merges, whatever the body says, so use `--issue` only when the PR will say `Closes #<N>`. Work that only refs an issue (`Refs #<N>`: the issue stays open) gets a branch without `--issue`.
- It refuses an issue that has open sub-issues, since each part links its own sub-issue. Pass `--parent` for the PR that finishes the parent.
- It copies the `.worktreeinclude` files (the gitignored env files) into the worktree.
- It prints the path. If the branch already has a worktree, it prints that one.

## 4. Enter it

- Call EnterWorktree with `path` set to the printed path. The script ran the project's `worktree:setup` script, when `package.json` has one (for instance an install with the frozen lockfile, then the local keys the integration runs need). If it printed `setup: … FAILED`, run it in the worktree; a project without that script installs its dependencies by hand (`docs/agents/project.md` → Project).
- If you need a dev server, use the next free port from 5174.
- **An orchestrator preparing a worktree for a worker** doesn't enter it. The path goes into the brief.

## In place (only when the user asks)

Same name and base, in the current checkout, without a worktree:

```
git fetch origin && git switch development && git pull --ff-only
gh issue develop <N> --base development --name <branch> --checkout   # or: git switch -c <branch>
```

## 5. Report (in Romanian)

- One line: the branch, its base, the worktree path, and the linked issue with its milestone.
- Then do the work with `/fix` (a bug) or `/feature` (new behavior). When it is done and verified, run `/pr`.
