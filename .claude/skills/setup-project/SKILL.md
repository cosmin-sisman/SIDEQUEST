---
name: setup-project
description: Bootstrap this agent blueprint in a new or existing repo. Interview the owner (with recommendations read from the repo), fill docs/agents/project.md (stack, commands, checks, environments, zones, scopes), then set up git, GitHub labels, the milestones, the Project board and the development branch. Use when project.md still says _TBD_, or the owner says "setup", "bootstrap" or "proiect nou".
argument-hint: "[what the project is, in a sentence]"
---

# /setup-project: make the blueprint this project's

Input: $ARGUMENTS

## 1. Read before you ask

- **The project file:** read `docs/agents/project.md`. If it doesn't exist, copy it from `.claude/bootstrap/project.md`.
- **Read the repo:** `git status`, `git remote -v`, `package.json` scripts, lockfiles, framework config, `Dockerfile` / compose, CI workflows and the README.
- **Draft every value you can infer:** the install, dev, typecheck, lint, test and build commands; the dev port; the stack; the deploy target.

## 2. Interview

Call the Skill tool with `grilling` and settle, with your draft as the recommended answer for each item:

1. **The product:** the project's name and 2–3 sentences on what it is and for whom.
2. **The stack and commands:** the stack, plus the install, dev-server, typecheck/lint, test and build commands.
3. **Language and naming:** the UI language, the ticket zones (title prefixes, in Romanian) and the commit scopes.
4. **Environments:** where `main` and `development` deploy, how to verify a deploy, and how migrations reach production and who runs them.
5. **GitHub:** the repository, the plan's milestones in order (e.g. phases), whether there is a Project board, and which CI runs on GitHub.
6. **Merges:** whether the owner grants a standing permission to merge into `development`. Write the answer into `docs/agents/project.md` → GitHub → Merge permission: `none`, or their words quoted, with the date. Never into the policy, which ships with the blueprint.

## 3. Write

- **The project file:** fill `docs/agents/project.md` and replace every `_TBD_`. A check that doesn't exist yet stays as a row whose command reads `none yet`.
- **Stack skills:**
  - A web app: suggest `fuzz setup` once it runs.
  - A NestJS or Docker project: its skills turn on by themselves (`paths:`). Nothing to do.
  - A stack with no matching skill: say so. Look in the `library` skill, and suggest finding one with `find-skills` if needed.

## 4. Repo setup (each step only if it's missing)

```
git init -b main                                   # ask first if there is no repo
gh repo view --json nameWithOwner                  # a GitHub remote; if none, ask the owner for one
for l in question needs-triage needs-info ready-for-agent ready-for-human needs-owner wontfix; do gh label create $l --force; done   # the PR type labels: gh-meta.mjs setup, below
gh api repos/{owner}/{repo}/milestones -f title="<title>"     # once per milestone in docs/agents/project.md → GitHub, in order
git switch -c development && git push -u origin development
gh repo edit --default-branch development
n=$(gh project create --owner <owner> --title "<repo>" --format json --jq .number)   # the board's number
gh project link "$n" --owner <owner> --repo <owner>/<repo>
```

- **The `project` token scope:** board commands (`gh project …`) need it ([github-workflow](../github-workflow/SKILL.md) → The board follows the work).
- **The board's Status field:** set its options to `Todo`, `In progress`, `In review`, `Done` (GraphQL `updateProjectV2Field` with `singleSelectOptions`), then note the project id, the field id and the option ids in `docs/agents/project.md` → GitHub, for reference only: `gh-meta.mjs` looks them up by name (`gh project field-list <number> --owner <owner> --format json`).
- **The issue fields and the PR type labels:** `node .claude/scripts/gh-meta.mjs setup` adds the organization's issue fields (`Priority`, `Effort`, `Start date`, `Target date`) to the board as columns, creates the PR type labels `enhancement`, `bug`, `documentation` (GitHub's defaults) and `chore` when they are missing, and says whether the owner has Issue Types (`Task`, `Bug`, `Feature`). Issue Types and issue fields are organization settings: the owner manages them, never an agent. A personal repo has neither, and issues then go without them.

**The owner runs one step themselves:** `git config core.hooksPath .githooks`, which arms the commit secret scan. The guard refuses it to agents.

**The first commit is bigger than the scan's 2 MB cap:** the blueprint alone is about 5 MB, so the hook refuses it. Commit it with the documented override, `SECRET_SCAN_MAX_MB=8 git commit …`. The scan still reads every byte, so never use `--no-verify`.

## 5. Prove it

- `node --test .claude/scripts/` passes.
- `node .claude/scripts/pr-title.mjs "chore(agents): bootstrap the agent system" /dev/null` prints `title: ok`.

## 6. Report (in Romanian)

- What you filled in, what is still `none yet`, and the one command the owner must run.
- The first step: `ticket` for the first piece of work.
