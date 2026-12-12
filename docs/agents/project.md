# Project: <name>

<!-- Filled by /setup-project. The skills read these tables when they need them (it is not loaded every session). -->

<2–3 sentences: what the product is and for whom.>

## Principles

The owner's principles, each quoted with "Decided by `<login>`, <YYYY-MM-DD>" and linked to where it is enforced.

| Principle | The owner's words | Where it lives |
|---|---|---|
| Memory and the ledger live in git; each person is known by their GitHub login | Decided by `cosmin-sisman`, 2026-12-12: „Ce mă interesează pe mine cel mai mult este să avem acel ledger și memory în Git, pe repo și în proiect. Practic, lucrează mai multe persoane și să se identifice după userul de GitHub.” | `.claude/memory/README.md`, `.claude/orchestrator-archive/README.md`, `docs/agents/status.md`, the SessionStart hook (`Person: GitHub <login>`) |
| Imports and real accounts are the owner's | Decided by `cosmin-sisman`, 2026-12-03 (on an earlier project, carried over with the blueprint): „nu vreau sa te apuci tu sa faci importuri sau sa te conectezi la conturi sa afecta productia, lasa sistemul asta de import pe seama mea cand ajungem la el, tu doar scrie logica sa zic asa . chair nu vreau sa afectam productia” | `.claude/rules/security.md` → Production goes through the owner |

## Project

| What | Value |
|---|---|
| Project names (kept out of the blueprint export) | _TBD_ (the project, its organization, its owner's login and any old app it replaces, each in backticks; the blueprint export refuses a file that names one) |
| Stack | _TBD_ |
| Install dependencies | _TBD_ (e.g. `npm ci`; run it first in every new worktree) |
| Dev server | _TBD_ (the main checkout on 5173; worktrees on 5174, 5175 …) |
| UI language | _TBD_ (e.g. Romanian in the UI, English keys in the code) |
| Ticket zones (title prefix) | _TBD_ (e.g. `Auth`, `Programări`, `Pacienți`, `Admin`, `Infrastructură`, `Documentație`) |
| Commit scopes | _TBD_ (e.g. `auth`, `booking`, `db`, `ui`, `deploy`, `agents`, `deps`, `docs`) |
| Design system | [design-system/](../../design-system/). Sources: `tokens.json`, `icons.json`, `components/` (`bundle.css`, `bundle.js`, a `README.md` and a `preview.html` per component). `node design-system/build.mjs` regenerates `tokens.css`, `assets/Icons/*.svg`, the icon block of `components/bundle.js` and `index.html` (the page; it opens from disk). Read from the Figma file <https://www.figma.com/design/zOSG96gdzuwzKfE0q58HSy/> (page `Componente`). Also published as the Claude Design System artifact <https://claude.ai/artifact/DxS3BY6PRzVtF5X2hFwARq> (private to the owner); republish it after a change, as its type says (uploads first, the index last). |

## Checks (what `/pr` runs)

| When the diff touches | Command | Must be |
|---|---|---|
| always | _TBD_ typecheck / lint | 0 errors |
| app code or build config | _TBD_ build | passes |
| logic with tests | _TBD_ unit tests | all pass |
| UI | the `ui-verifier` subagent on your dev server | checklist all PASS |
| UI feature or fix, and before a release | `/fuzz` (Bombadil, 3 min, once set up) | 0 violations |
| `.claude/scripts/` | `node --test .claude/scripts/` | all pass |
| a Mermaid block in any Markdown file | `pnpm docs:diagrams` (renders every block in headless Chromium; needs network for the Mermaid script) | 0 failed |
| always, before committing | `/code-review` on your own diff (`high` for auth, data or money; `medium` otherwise) | no open real finding |

A check that can't run is named in the PR with the reason. It is never skipped silently.

## Environments

| Branch | Deploys to | Verify after a merge |
|---|---|---|
| `main` | _TBD_ production | _TBD_ (deployment status, health URL) |
| `development` | _TBD_ preview / staging | _TBD_ |
| database | _TBD_ (how migrations reach production, and who runs them) | — |

## Local machine

### A new machine (the person does these once)

_TBD_: the runtime and package manager, `git config core.hooksPath .githooks`, `gh auth login` then `gh auth refresh -s project`, `pnpm install` (also in the main checkout the editor opens), the local stack, and the account-level connectors.

## Maintainers

Who may decide and approve what. An approval belongs to the login that gave it. The SessionStart hook warns when the session's login isn't listed.

| Login | Role | May approve |
|---|---|---|
| `cosmin-sisman` | owner | everything, including the merges into `main` |

## GitHub

| What | Value |
|---|---|
| Repository | `cosmin-sisman/SIDEQUEST` (private; `main` = production, `development` = default) |
| Milestones, in order | _TBD_ (the plan's stages, e.g. `Faza 0 – Fundație`, `Faza 1 – …`) |
| Project board | _TBD_ (`<owner>` / number, id, linked to the repo; or `none`) |
| Board Status field | _TBD_ (field id; option ids for `Todo`, `In progress`, `In review`, `Done`) |
| Issue Types | `none` (a personal repo) |
| Issue fields | `none` (a personal repo) |
| Status issue | none yet (the issue that `docs(agents)` status PRs ref: [status.md](status.md) and the ledger archive) |
| Triage issue | none yet (the issue that gets the weekly triage report: `.claude/skills/orchestrate/triage.md`) |
| PR type labels | `enhancement`, `bug`, `documentation` (GitHub's defaults) and `chore` (`gh-meta.mjs setup` creates the missing ones) |
| Reviewers | _TBD_ (who is requested as a GitHub reviewer on a PR, or `none`: the owner's words and the date) |
| CI | _TBD_ (the workflows that run on GitHub, or `none`) |
| Merge permission | _TBD_ (`none`, or a standing permission into `development`: the owner's words and the date; never `main`) |
