---
name: pr
description: Verify, commit, push and open an English pull request from the current branch into development (into main for hotfix branches), with the project's title convention and template, then wait for checks and handle review comments. Use when a change is done; merging is /ship (or /release for main).
argument-hint: "[issue number]"
---

# /pr: a pull request with the checks done

Issue (may be empty): $ARGUMENTS

Policy: [git-workflow.md](../../policy/git-workflow.md) → Commits, Pull requests.

Branch: !`git branch --show-current`

State: !`git status -sb`

## 1. Preconditions

- You are not on `main` or `development`. If you are, move the work with `/new-branch` first.
- Run `git fetch origin`, then look at the whole change: `git diff --stat origin/development...HEAD`, plus the uncommitted work.
  - One PR holds one change. If unrelated changes are mixed in, propose a split.
- Comments and identifiers are in English, and the UI copy follows [language.md](../../rules/language.md).
- A decision that is hard to reverse, surprising and a real trade-off has its ADR in `docs/adr/`, and new domain terms are in `GLOSSARY.md` (the `domain-modeling` skill).

## 2. Verify

- Run the rows of `docs/agents/project.md` → Checks that match the diff, and record the exact results.
  - **Read the Checks row yourself,** even when a brief or a GO names a shorter command. Rebase first, so every check runs on the head you push.
- **Prove it on the real thing** ([engineering.md](../../rules/engineering.md)): the repro from `/fix` now passes, or the feature works on the running app. "It compiles" isn't proof.
- **Blast radius:** name what else the change could break beyond the diff (other callers, stored data, an API's JSON, a migration under the old code) and the one fact it's safe because of. Check that fact by running code when it's cheap.
- Delegate the bulky checks to subagents (`ui-verifier` for UI) and keep their tables, not their logs.
- Run `/code-review` on your own diff for bugs, and call the Skill tool with `two-axis-review` (fixed point `origin/development`) to check it against the issue (Spec) and the repo's standards. Fix the real findings and note the rest in the PR. For a risky change, also call the Skill tool with `blast-radius`. For a contested one, use `interrogate` through the `library` skill.
- Never open a PR with a failing check. Fix it, or tell the user if the failure isn't yours. A check that can't run is named in the PR with the reason.

## 3. Commit and push

The commit message is an English Conventional Commit, written to a file. It ends with the attribution trailer.

```
git add <files>
git commit -F <file>
git push -u origin HEAD
```

- **Run the push without a pipe, then confirm it on the remote:** `git ls-remote origin <branch>` equals `git rev-parse HEAD`. The pre-push hook runs `pnpm check`, so a push can be refused minutes later, and `git push … | tail` still exits 0.
- **Push every commit meant for this PR before you open it.** A reviewer or the orchestrator may merge as soon as the PR exists.

## 4. Title and description (English)

- **Title:** `<type>(<scope>): <summary> [#N]`, where the suffix lists exactly the issues under `Closes` / `Refs`. Write the description file first, then check the title:

  ```
  node .claude/scripts/pr-title.mjs "<title>" <body-file>
  ```

  - Exit 0: the title is fine.
  - Exit 1: fix what the message says.
  - Exit 2: the call is wrong. Fix the call, not the title.
- **Description:** lead `## What` with the smallest visual that makes the change clear (pseudocode, a call tree, a diff sketch, Mermaid), and give evidence as before → after (`pr-body` in the `library` skill has the menu). Use the structure of [.github/pull_request_template.md](../../../.github/pull_request_template.md):
  - `## How it was tested` holds the real results from step 2.
  - `## Diagrams` holds a copy of every diagram the PR adds or changes. A PR that changes a flow, a contract, a route, a schema or the topology updates its diagram in `docs/architecture/` and the index row ([diagram-guide.md](../../../docs/architecture/diagram-guide.md) → Keeping diagrams true). `pnpm check` parses every Mermaid block; when a diagram's layout matters, also render it with `pnpm docs:diagrams`.
  - `## Blast radius` holds what it could break and the fact it's safe because of (proven or unproven).
  - `## Before merge` holds only the unchecked items that still block the merge.
  - `## Production` says what changes in production, or "Nothing". What only the owner can do there (a migration to apply, an env var, a hosted setting, a one-off command) goes under a `Before release (owner)` heading, as plain bullets, and into the release checklist issue when the project has one. Never write those as unchecked boxes under `## Before merge`: nothing deploys from `development`, and an open box there makes `gh-meta.mjs check` block `/ship`. What ships must let the owner do each one: a screen, a script or a documented command.
  - The last line is `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- **The issue link:** `## Why` says `Closes #N`. The metadata (assignee, type label, milestone, board) is set in step 5, from that issue.

## 5. Create, then checks and reviews

```
gh pr create --base development --title "<title>" --body-file <file>    # --base main for hotfix/*
gh pr checks <N> --watch --interval 15
```

- **`<N>` is the number `gh pr create` printed,** never a guessed "next" number: a PATCH with a wrong number once replaced another PR's body. Before any write by number, check `gh api repos/{owner}/{repo}/pulls/<N> --jq .head.ref` is your branch.
- **Metadata:** `node .claude/scripts/gh-meta.mjs pr <N>`. It assigns the author, adds the type label of the title, copies the issue's milestone, puts the PR on the board as `In review`, and moves the issue it closes to `In review` (an issue it only refs stays where it is). (Priority and Effort stay on the issue: GitHub's issue fields don't exist on PRs.) It must print `metadata: ok`; then tick the metadata box of the checklist.
- **Reviewers:** as `docs/agents/project.md` → GitHub says.
- Comment the PR on the issue (the `github-workflow` skill).
- **Editing the PR later:** `gh api -X PATCH repos/{owner}/{repo}/pulls/<N> -F body=@<file>`, not `gh pr edit` (`docs/agents/issue-tracker.md` → Metadata → Editing a PR).
- `--watch` can return before the deploy check has registered. Run `gh pr checks <N>` again until every check shows.
- Read the review threads:

  ```
  gh api repos/{owner}/{repo}/pulls/<N>/comments
  gh api repos/{owner}/{repo}/pulls/<N>/reviews
  ```

- Fix the valid findings in new commits, and reply to the others in the comment's language.

## 6. Report (in Romanian) and next step

- Give the PR URL, two lines on what it changes, the checks, and the preview URL if there is one.
- **The task came from an orchestrator's brief:** send it `DONE` ([worker.md](../orchestrate/worker.md)) and stop. Keep the worktree.
- **Otherwise, into `development`:** leave the worktree (ExitWorktree, `keep`), then run `/ship <N>` once the checks are green and the owner has agreed to the merge (or there is a standing permission).
- **`hotfix/*`:** continue with `/release hotfix <N>`.
