# Changelog

What changed in the agent blueprint. Each version is exported from a real project that used the previous one, so every change comes from work that needed it.

## v3

### Memory and the ledger in git, for several people

- **`.claude/memory/`** (new): the project's memory notes, one file per note with an index (`MEMORY.md`), added through PRs. Each note names its author by GitHub login (`author:` and `Recorded by: GitHub \`<login>\``). A note kept only in a personal `~/.claude` memory never reaches the other people and machines.
- **`.claude/orchestrator-archive/`** (new): the orchestrator's ledger, briefs and parts, copied from the gitignored `.claude/orchestrator/` at every pause, handoff or end of day, scanned for personal data first. The snapshot line names whose machine it came from.
- **`docs/agents/status.md`** (new): the durable state (phase, in progress, waiting for the owner, reservations, risks, decisions) and the steps for taking over on a fresh clone.
- **`orchestrate`:** `setup.md` (the sessions on a machine; several people on one repo: reserving numbered resources on GitHub, archiving the ledger, who decides and who merges), `brief-header.md` and `build-rules.md` (the header and the shared tail of every brief), `triage.md` with `triage-candidates.mjs` (the weekly triage), `watch-workers.sh` (a Monitor for permission prompts, stalls and lost worker windows), and 24 more rules learned the hard way in `brief.md`.
- **Attribution in blueprint files** says "Decided by the owner"; the login and the owner's words live in `docs/agents/project.md` → Principles, so the export isn't refused on the owner's login.

### Smaller changes

- **`pr`:** the push is confirmed with `git ls-remote`; the owner's production steps go under `Before release (owner)`, never as unchecked boxes; `<N>` is the number `gh pr create` printed.
- **A `needs-owner` question stays open until its answers are applied** (policy, `triage-labels.md`); `gh-meta.mjs check` warns about one closed too early.
- **`worktree.mjs new`** runs the project's `worktree:setup` script when `package.json` has one (through a shell, so `pnpm.cmd` works on Windows).
- **`security.md`:** imports and real accounts are the owner's; agents write and test the logic on invented data only.
- **`reflect`:** a lesson goes into git, as a rule or a memory note.
- **The export** leaves out the memory notes and the archived ledger, and ships blank `MEMORY.md`, archive README and `status.md` from `.claude/bootstrap/`.

## v2

### GitHub workflow: board, issue types, fields, relations

- **The board's views:** `gh-meta.mjs setup` creates or updates Overview, Board, Pull requests and Roadmap by name, and prints the settings only the UI has (grouping, the board column, the roadmap dates, the sub-issue hierarchy). `check` warns on a PR that only refs its issue and on an issue closed with no merged PR behind it.
- **`.claude/scripts/gh-meta.mjs`** (new, with tests) sets an issue's or a PR's metadata in one place, by name, with no stored IDs:
  - native Issue Types (Task, Bug, Feature);
  - the organization's issue fields (Priority, Effort, Start date, Target date);
  - milestone, assignee, parent (sub-issue), "blocked by";
  - the Project board Status.

  `check <n>` lists what an issue or PR is missing, including unchecked boxes.
- **`github-workflow`** (new skill): a thin index of where each step lives (`ticket`, `new-branch`, `pr`, `ship`, `release`) and of the board rules.
- **Issue templates:** `feature.md`, `bug.md` and `chore.md` replace the single `ticket.md`.
- **PR metadata:** `/pr` completes a PR from the issue it closes (assignee, type label, milestone, board Status). `/ship` refuses a PR whose metadata or checklist is incomplete.
- **`gh pr edit`** fails on repositories with retired Projects (classic), so the skills update a PR with `gh api -X PATCH` (`docs/agents/issue-tracker.md` → Metadata).

### Releases with semver tags

- **`vMAJOR.MINOR.PATCH` replaces `release-<N>`:**
  - before launch, each release is `v0.MINOR.0`;
  - a hotfix adds 1 to PATCH;
  - `v1.0.0` is the owner's go-live call.
- **`release-version.mjs`** (new, with tests) computes the next version from the tags on GitHub. `pr-title.mjs` checks `release-vX.Y.Z: <summary> [#a, #b]`.
- **Milestones are the plan's phases, not releases:** `/release verify` closes a milestone only when everything in it is closed, so an empty future phase stays open. Nothing creates or rolls milestones any more.
- **Release notes:** every release gets a GitHub Release with generated notes, sorted by the PR type labels (`.github/release.yml`).
- **Diagrams:** the branch and tag `gitGraph` and the version decision flowchart are in `.claude/policy/git-workflow.md` → Releases.

### Diagrams and their drift check

- **`docs/architecture/diagram-guide.md`** (new): which Mermaid type answers which question; the rules for sequence, state and decision diagrams; where diagrams live; how they stay true.
- **Repository scripts** (new, in `scripts/`; see README → Repository checks):
  - `check-diagrams.mjs` checks the names a diagram draws (message subjects, routes, workspace paths, packages, hosts) against the code;
  - `render-diagrams.mjs` renders every Mermaid block the way GitHub would.

### English-only code

- **`scripts/check-english.mjs`** (new) fails the check on a Romanian diacritic in code, schemas or SQL outside `**/locales/**`. It warns on common Romanian words used as identifiers.
- **The rule:** code, comments, identifiers, test names and route paths are English; Romanian lives only in the UI locale files (`.claude/rules/language.md`).

### Orchestrator and workers

- **Pause and resume across a restart:**
  - a worker's pause writes a resume note on disk, never only in the scratchpad;
  - after a machine restart, the orchestrator reclaims the role under its new session name and resends the briefs;
  - a brief must stand on its own.
- **The orchestrator guard reads commands where the shell runs them** (`orchestrator.mjs`, built on `guards.mjs`'s parser):
  - **No false alarms:** a forbidden word in a quoted argument, an issue body or a heredoc no longer trips it.
  - **What it follows:** `find -exec`, `watch`, `ssh`, `git submodule foreach`, `-c alias.…`, `npm/pnpm exec|dlx`, `npx` and `corepack`.
  - **What it blocks:** pnpm and yarn installs.
  - **Failing closed:** text it can't parse (a shell reading stdin, nesting past the limit) is matched as text, and the guard refuses everything if `guards.mjs` is missing.

### Guards and hooks

- **`guards.mjs`:** refuses `git push --no-verify` (the long flag; push's `-n` is `--dry-run`), a `PATH=` of its own for push, and the `core.hooksPath` or alias bypasses on push.
- **`.githooks/pre-push`** (new):
  - it runs the project's `check` script (`package.json` → `scripts.check`) before anything leaves the machine, and refuses when the pushed commit isn't the checked-out, clean tree;
  - without a `check` script, it lets the push through with a note.

### Lessons encoded as rules

- **`setup-project`:** the first commit of the blueprint is bigger than the secret scan's 2 MB cap, so commit it with `SECRET_SCAN_MAX_MB=8`, never `--no-verify`.
- **`.claude/rules/security.md`:**
  - stopping one Compose stack can take down another project's containers;
  - seeds and fixtures use only invented data (`@example.test`, made-up names and phones).

### Working context in git, with attribution

- **Attribution:** every decision says who made it, `Decided by \`<login>\`, <YYYY-MM-DD>`, never a bare `@login` (`.claude/rules/git-workflow.md`, the policy → Attribution). Approvals belong to the login that gave them: `docs/agents/project.md` → Maintainers (blank in the template).
- **The SessionStart hook shows the person:** the GitHub login (`gh api user`, cached 10 minutes for the same gh account and environment token) and `git config user.name`, and warns when `gh` isn't authenticated, the name is empty or the login isn't a maintainer.
- **Questions for the owner are GitHub issues** labelled `needs-owner` (created by `setup-project`), with options and a recommendation. The orchestrator's ledger is only a cache rebuilt from GitHub.
- **Orchestrator:** decides reversible things while the owner is away and queues the rest as `needs-owner`; `brief.md` → Rules learned the hard way (check the platform first, read-only means read-only, shared resources get an owner, reserve numbers, render diagrams, post-merge steps wait for MERGED, checks parse). `worker.md`: shared resources and attribution.
- **Dependency-provided agent skills are never approved** (`.claude/rules/security.md`).
- **`.vscode/`:** the project's TypeScript (`typescript.tsdk`), format and ESLint fix on save, and the recommended extensions.
- **The project template** gains Principles, Maintainers and "A new machine" sections to fill in.
- **The spec template** (`docs/specs/TEMPLATE.md`) ships with the blueprint.

### Skills

- **`supabase` and `supabase-postgres-best-practices`** (the official Supabase skills): conditional, listed only once a Supabase file is touched. Their references are in `.claude/library/supabase/`.
- **`gh-meta.mjs` reads what a PR closes from its body:** `Closes`, `Fixes` or `Resolves` close, `Refs` only names the issue. `check` refuses a PR that comes from a branch linked to an issue it doesn't close, since GitHub would close that issue on merge; `new-branch` links a branch to its issue only when the PR will close it.
- **Workflow skill updates:** `ticket`, `new-branch`, `feature`, `pr`, `ship`, `release`, `to-spec`, `to-tickets`, `two-axis-review` and `orchestrate` follow the GitHub, release and orchestrator changes above.

### The blueprint itself

- **`.gitignore`** also ignores `coverage/` (test coverage output).
- **`export-blueprint.sh --dir <path>`:** exports into a new folder; the zip mode stays.
- **The export refuses to write** when a project name appears in any file. The names are read from the project's own `docs/agents/project.md` (its title and its "Project names" row) and from the git remote, never written into the script.
- **This README and this CHANGELOG** ship at the root of every export.
- **Project template:** a "Project names (kept out of the blueprint export)" row.
