# Git workflow (essentials)

The full policy is [.claude/policy/git-workflow.md](../policy/git-workflow.md): tickets, milestones, PR rules, merge methods, releases, closing issues. The skills `ticket`, `new-branch`, `pr`, `ship` and `release` follow it and read it when they run. Read it yourself before any git or GitHub step that none of those skills covers.

- **Branches:** `main` is production; `development` is the default and integration branch. Every change goes on `<type>/<issue>-<slug>`, cut from fresh `origin/development` (`hotfix/…` from `main`), in its own worktree created by `new-branch`. The main checkout stays on a clean `development`.
- **Never commit or push straight to `main` or `development`.** Everything goes through a PR.
- **Commits:** English Conventional Commits (`<type>(<scope>): <summary>`, lowercase, at most 72 chars, through `git commit -F <file>`), ending with the attribution trailer.
- **PRs:** into `development`. The title becomes the squash commit, `<type>(<scope>): <summary> [#N]`; check it with `node .claude/scripts/pr-title.mjs`. One PR holds one change and closes one issue (`Closes #N`), or refs it when the issue stays open (`Refs #N`, on a branch not linked to it).
- **Merges:** into `development`, only with the owner's agreement or a standing permission recorded in `docs/agents/project.md` → GitHub (policy → Merging says when it applies). The owner clicks the merge into `main`.
- **Tickets:** anything worth tracking becomes a Romanian GitHub issue (`ticket`). Propose one instead of fixing out of scope silently.
- **Attribution:** a decision names who made it, `Decided by \`<login>\`, <YYYY-MM-DD>` (the login the SessionStart hook shows), never a bare `@login`. Approvals belong to that login (`docs/agents/project.md` → Maintainers).
