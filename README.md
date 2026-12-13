# SIDEQUEST

Short quests between two concerts: a fan proves a quest, earns XP and points, and picks up a prize; an organizer, a brand, an artist and the crew at a stand run it from their own screens.

## The demo

The public demo runs in the browser, with made-up data (Aurora, Brisa, Nord, Lumen): <https://sidequest-alpha-ten.vercel.app>

| Address | What opens |
| --- | --- |
| [`/`](https://sidequest-alpha-ten.vercel.app/) | the app as designed: the launch screen, then welcome, sign-up and the fan's Today |
| [`/app/all`](https://sidequest-alpha-ten.vercel.app/app/all) | every screen (112, each for a phone and for a desktop) in 12 zones, and the 10 flows that go end to end |
| [`/app/console/sign-in`](https://sidequest-alpha-ten.vercel.app/app/console/sign-in), [`/app/crew/sign-in`](https://sidequest-alpha-ten.vercel.app/app/crew/sign-in), [`/app/brand/home`](https://sidequest-alpha-ten.vercel.app/app/brand/home), [`/app/artist`](https://sidequest-alpha-ten.vercel.app/app/artist), [`/app/wall`](https://sidequest-alpha-ten.vercel.app/app/wall) | the organizer console, the crew scanner, the brand portal, the artist panel and the live wall |
| [`/demo`](https://sidequest-alpha-ten.vercel.app/demo), [`/login`](https://sidequest-alpha-ten.vercel.app/login) | the festival engine with its own screens: quests, check-ins at a stand, rewards and the control room, live in one browser |

The screens under `/app` are made from the design by `node scripts/design-to-views.mjs <design-dir> <photos-dir>` (`apps/web/src/full/`). They show the design's example data and are not wired to the engine yet.

## Getting started (a second machine)

1. Install Node 24 or newer and pnpm 12.29 (`corepack enable` picks the version in `package.json`).
2. `git clone` the repository and `cd` into it.
3. `pnpm install`
4. Run once yourself: `git config core.hooksPath .githooks` (the secret scan and the pre-push check; agents may not run it).
5. `pnpm dev` starts the API and the web app; `pnpm check` runs the English check, typecheck and tests.
6. Publish the live app (one server, a fan address and a team address): `pnpm deploy:live`, see [docs/live.md](docs/live.md). Publish the web (mock mode) to Vercel: `pnpm deploy:web`. It needs `vercel login` and, once, `cd apps/web && vercel link --project sidequest` on the personal account.
7. Keep the events in Postgres: `supabase start` (only the db, on port 56322), then set `DATABASE_URL` in `apps/api/.env` (see `.env.example`).
8. A public link for phones: start the API, then `pnpm tunnel`. It prints a `trycloudflare.com` URL that serves the web in http mode and the API on one origin. Live updates (SSE) do not cross a quick tunnel, so the screens poll every 5 s.
9. The live demo in one command: `pnpm demo:live` starts the local db (if needed), the API on it, the web and the tunnel, and prints the URLs for fans, the console, the tablet, the big screen and the brand panel. `--reset` starts from an empty event log. Ctrl+C stops it all except the db.

## Agent blueprint

A reusable agent system for Claude Code:

- the git workflow (ticket → branch → PR → ship → release), with a GitHub Project board, native issue types, fields and relations, and semver releases;
- engineering, language and security rules;
- guards, a commit secret scan and a pre-push check;
- an orchestrator for parallel worker sessions;
- ~130 skills in three context tiers;
- Mermaid diagram rules, with checks that keep the diagrams true.

Nothing here is project-specific except `docs/agents/project.md`, which starts blank. What changed since the last version is in `CHANGELOG.md`.

## Use it in a new project

1. **Copy** this folder's contents into the new repository's root: `CLAUDE.md`, `.claude/`, `.github/`, `.githooks/`, `docs/`, `scripts/`, `.gitignore`, `.worktreeinclude`, and this README and CHANGELOG if you want them. Merge `.gitignore` if the repo already has one.
2. **`git init`**, if it isn't a repository yet, and add the GitHub remote.
3. **Open Claude Code there and say "setup"** (`/setup-project`). It:
   - reads the repo and interviews you, with a recommendation for each answer;
   - fills `docs/agents/project.md`: stack, commands, checks, environments, ticket zones, commit scopes, the project's names;
   - creates the labels, the milestones, the Project board and the `development` branch.
4. **Run once yourself:** `git config core.hooksPath .githooks`. It arms the secret scan and the pre-push check, and the guards refuse to do it for an agent.
5. **Commit the blueprint:** it is bigger than the secret scan's default cap, so use `SECRET_SCAN_MAX_MB=8 git commit …` (never `--no-verify`).

From then on, every change follows the same flow:

```mermaid
flowchart LR
  ticket["/ticket: a Romanian issue, its type, fields, milestone, board"] --> branch["/new-branch: its own worktree"]
  branch --> work["/fix or /feature: data shape first, proof on the real app"]
  work --> pr["/pr: checks, /code-review, the PR with its metadata"]
  pr --> ship["/ship: squash into development"]
  ship --> release["/release: release-vX.Y.Z into main, the owner merges"]
```

## The three skill tiers (why it is built this way)

Every session loads `CLAUDE.md`, `.claude/rules/*.md` and one description per listed skill and agent. Skill bodies load only when a skill is used.

| Tier | Where | Cost per session |
|---|---|---|
| Listed (~24) | `.claude/skills/` | their descriptions, ~5 KB |
| Conditional (~14) | `.claude/skills/` with `paths:` | nothing until a matching file is touched |
| Library (~90) | `.claude/library/` | nothing; one `library` description points at the index |

**Adding a skill:**

- **Used weekly** → `.claude/skills/`, with a short description.
- **Tied to one stack** → `.claude/skills/` with `paths:`.
- **Anything else** → `.claude/library/<source>/`, with a row in `.claude/skills/library/SKILL.md`.

## Repository checks

`scripts/` holds checks that run from the project's `package.json`, so they apply once the project uses Node:

| Script | Wire it as | What it does |
|---|---|---|
| `scripts/check-english.mjs` | `"check:english"`, in `"check"` | fails on a Romanian diacritic in code, schemas or SQL outside `**/locales/**`; warns on Romanian words used as identifiers. Its `CONFIG` lists the folders it reads and the warning words: set them for the project. |
| `scripts/check-diagrams.mjs` | `"check:diagrams"`, in `"check"` | checks the names that `docs/architecture/` diagrams draw against the code. Its `CONFIG.kinds` say where each kind of name lives; a kind whose source doesn't exist is skipped. |
| `scripts/render-diagrams.mjs` | `"docs:diagrams"`, run by `/pr` when a Mermaid block changes | renders every Mermaid block in headless Chromium, as GitHub does (needs `playwright`). |

- **The pre-push hook** runs `pnpm check` when `package.json` has a `check` script, and refuses the push if it fails. Without one, it lets the push through with a note.
- **The script tests** (`node --test .claude/scripts/`) need only Node.

## Export

From a repo that has it:

```
bash .claude/scripts/export-blueprint.sh --dir <new folder>   # a folder like this one
bash .claude/scripts/export-blueprint.sh [path]              # → <path>.zip (default ~/agent-blueprint-YYYYMMDD)
```

**What the export leaves out:**
- local state: `settings.local.json`, worktrees, the orchestrator's ledger;
- the project's own docs: ADRs, specs, architecture diagrams.

**What it ships:** a blank `docs/agents/project.md`, this README and the CHANGELOG.

**It refuses to write** when a project name appears in any file. The names come from `docs/agents/project.md` (the title and the "Project names" row) and the git remote.

## Sources

MIT and Apache-2.0. License texts and notices are in `.claude/library/LICENSES.md`.

- [mattpocock/skills](https://github.com/mattpocock/skills)
- [pstack](https://github.com/cursor/plugins/tree/main/pstack)
- [docker/skills](https://github.com/docker/skills)
- [nestjs-skills](https://github.com/amirtaherkhani/nestjs-skills)
- [wshobson/agents: backend-development](https://github.com/wshobson/agents/tree/main/plugins/backend-development)
- [supabase/agent-skills](https://github.com/supabase/agent-skills)
- [Bombadil](https://github.com/antithesishq/bombadil), driven by `fuzz`.
