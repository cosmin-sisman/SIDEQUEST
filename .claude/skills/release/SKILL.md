---
name: release
description: "Put development into production: the release PR development → main with its semver version, the owner's merge click, production checks, the vX.Y.Z tag and GitHub Release, and closing finished milestones. Also verify (post-merge only) and hotfix <PR>."
argument-hint: "[verify | hotfix <PR number>]"
---

# /release: `development` → `main` (production)

Mode: $ARGUMENTS (empty = release · `verify` = post-merge steps · `hotfix <N>`)

Policy: [git-workflow.md](../../policy/git-workflow.md) → Merging (when to **ask first**), Milestones, Releases (the version rule and its diagrams). Production and how to verify it: `docs/agents/project.md` → Environments. Run from the main checkout, on `development`. When an orchestrator is active, only it releases.

Run `git fetch origin` first; these lists may be stale.

Waiting for release: !`git log --oneline origin/main..origin/development`

Open release PRs: !`gh pr list --base main --state open`

Next release version: !`node .claude/scripts/release-version.mjs || echo "unknown (origin unreachable): run it again in step 4"`

## Release (no argument)

### 1. Anything to release?

If the list is empty after the fetch, say so and stop.

### 2. Verify `development`

```
git switch development
git pull --ff-only
```

Run the full `docs/agents/project.md` → Checks and record the results.

### 3. Read what goes in

- **PRs:** `git log --format="%s" origin/main..origin/development`.
- **Migrations:** read every new migration file in `git diff --name-only origin/main origin/development` that belongs to the schema.
  - A destructive migration, or a broad auth or permission change, is the "ask first" case: describe it to the owner before going further.
  - List the migrations in the release PR, with who applies them to production and when (`docs/agents/project.md` → Environments). If the code needs a migration, production is broken until it runs: say so.
- **Env vars:** look for new or renamed variables in `*.example` and the host config files. They must exist on the hosts before the merge. Ask the owner to add them, and never handle secret values yourself.

### 4. The version

- **By default:** `node .claude/scripts/release-version.mjs`. It takes the latest `vX.Y.Z` tag and adds 1 to MINOR, with PATCH 0. With no tag yet, it gives `v0.1.0`.
- **The go-live** (the first release real users depend on) is `v1.0.0`. Only the owner makes that call. Use `--major` only when the owner said in so many words that this release is the go-live; otherwise don't ask, just use the default.

### 5. The PR

- **Title:** `release-vX.Y.Z: <3–6 words> [#a, #b]`. The bracket lists every issue from the suffixes of the shipped PRs, ascending.
- **Body (English):**
  - `## What`: one line per PR (`- #N <subject>`), then `Refs #a, #b, …` with the same issues as the title's bracket. `pr-title.mjs` compares the two.
  - `## Migrations`: the files, or "none", and who applies them.
  - `## Environment`: new variables, or "none".
  - `## How it was tested`: the results from step 2.
  - The footer: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- **Check the title:** `node .claude/scripts/pr-title.mjs "<title>" <body-file>`.
- **A release PR already open:** update it instead of opening another, with `gh api -X PATCH repos/{owner}/{repo}/pulls/<N> -F title=… -F body=@<file>`. Don't use `gh pr edit` (`docs/agents/issue-tracker.md` → Metadata). If something merged into `development` since, the version stays the same; only the body grows.
- **Release notes preview** (creates nothing): `gh api repos/{owner}/{repo}/releases/generate-notes -f tag_name=vX.Y.Z -f target_commitish=development -f previous_tag_name=<latest tag, if any> --jq .body`. The categories come from `.github/release.yml`, by the PR type labels.

```
gh pr create --base main --head development --title "release-vX.Y.Z: <summary> [#a, #b]" --body-file <file>
gh pr checks <N> --watch --interval 15
```

### 6. The owner merges

- The auto-mode classifier refuses an agent's merge into `main`. Don't work around it.
- Give the owner the link and ask them to click **Create a merge commit** (never Squash), then to apply the migrations if there are any.
- When they confirm, run Verify below.
- Never squash and never delete `development`.
- Hold merges into `development` while the release PR is open, because they would ride along undescribed.

## Verify (`verify`, and after every merge into `main`)

1. **Deployment:** follow `docs/agents/project.md` → Environments. Confirm that production runs `git rev-parse origin/main`.
   - Commit status: `gh api repos/{owner}/{repo}/commits/<sha>/status --jq ".statuses[] | .context + \" \" + .state"`.
   - The health URL returns 200.
   - If no deployment started after a few minutes, tell the owner.
2. **Database:** if the release had migrations, ask the owner whether they ran. Until they have, the report says production runs the new code on the old schema.
3. **Tag and publish the GitHub Release:**
   - **The merged PR:** the one whose merge commit is `main`'s head: `gh api repos/{owner}/{repo}/commits/$(git rev-parse origin/main)/pulls --jq ".[0] | [.number, .title] | @tsv"`.
   - **The version:**
     - For a release, it is in that title (`release-vX.Y.Z: …`). It must still equal `node .claude/scripts/release-version.mjs` (or `--major` for the go-live). If it doesn't, stop and tell the owner: someone released in between.
     - For a hotfix, it comes from Hotfix step 3.
   - **The tag already exists:** on this same commit, it's a rerun, so skip this step. On another commit, stop and tell the owner; never move a tag.
   - **Create it** on GitHub, on the merge commit, never pushed from a checkout:

   ```
   gh release create vX.Y.Z --target $(git rev-parse origin/main) --title "vX.Y.Z" --generate-notes
   ```

4. **Close the finished milestones** (after a release, not after a hotfix; safe to run twice):
   - List the open ones: `gh api "repos/{owner}/{repo}/milestones?state=open&per_page=100" --jq ".[] | [.number, .open_issues, .closed_issues, .title] | @tsv"`. `open_issues` counts open PRs too.
   - **Finished** means `open_issues` is 0 and `closed_issues` is above 0. A future phase with no tickets yet also shows 0 open, and it stays open.
   - Close each finished one: `gh api -X PATCH repos/{owner}/{repo}/milestones/<number> -f state=closed`.
   - Never create a milestone here and never move issues between milestones: milestones are the plan's phases (`docs/agents/project.md` → GitHub), not releases.
5. **Local:** `git switch development && git pull --ff-only`.
6. **Report (in Romanian):**
   - The release PR, the tag and its link, the PRs it shipped.
   - The milestones it closed.
   - The migrations, and whether they ran.
   - The deployment status.
   - Anything red: what failed and the next step.

## Hotfix (`hotfix <N>`)

The PR comes from `hotfix/*` with base `main`. Its title is an ordinary Conventional Commit (`fix(<scope>): … [#n]`).

1. The conditions of `/ship` step 1 apply, with base `main`. The owner clicks **Create a merge commit**.
2. `main` isn't the default branch, so `Closes` closes nothing. Close each issue yourself: `gh issue close <n> --comment "Rezolvat în #<N>, direct în producție (hotfix)."`.
3. The version: `node .claude/scripts/release-version.mjs --hotfix`, which adds 1 to PATCH on the latest tag (`v0.2.0` → `v0.2.1`). Run Verify steps 1–3 with it. Skip step 4: a hotfix closes no milestone.
4. Sync `main` back into `development`, and never pass `--delete-branch` here:

   ```
   gh pr create --base development --head main --title "chore: sync main into development" --body-file <file>
   gh pr merge <M> --merge --subject "chore: sync main into development (#<M>)"
   ```

5. Report in Romanian.
