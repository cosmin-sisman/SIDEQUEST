# SIDEQUEST · HACKSTAGE 2026, Art. 5.2 statement

A statement of how and when this project was built, and of what it is made of: libraries, data, AI tools and the parts AI generated. English first, then Romanian. The dependency tables are in the annex at the end, shared by both languages.

Snapshot: repository `cosmin-sisman/SIDEQUEST`, branch `development` at `255c884` (2026-12-12 15:57). PRs merged after that are not listed here. All times are Romania local time (UTC+2). Each fact says where it comes from, and anything we could not check says so.

---

## English

### 1. Build window and proof

The build window opened on **12 December 2026 at 10:00**. Everything in this repository was committed after that, on the same day.

- **First commit:** `5387665`, 2026-12-12 **11:33**, "chore(agents): bootstrap the agent system". It holds no application code. It adds the team's agent workflow kit (`CLAUDE.md`, `.claude/`: rules, skills and agent instructions, part of them third-party, see §2), the issue and PR templates, empty project docs, and three generic repo check scripts (`scripts/check-english.mjs`, `scripts/check-diagrams.mjs`, `scripts/render-diagrams.mjs`, with tests). *Not checkable from git:* when the kit and these scripts were first written. Git shows only when they entered this repository.
- **Application code:** every package (`packages/engine`, `contracts`, `content`, `domain`) and both apps (`apps/web`, `apps/api`) arrived through the pull requests below. The first came at 14:42 (#15, the workspace skeleton).
- **The planning documents** in `docs/documents/v1/` (added in #6 at 13:34) are the team's specification and plans. Where they say an app already ran or code was started on 11 December, that is not true of this repository: no such code exists here. `docs/documents/README.md` records this, confirmed by `cosmin-sisman` on 2026-12-12.
- **History:** 31 commits on `development`, all by the team's GitHub account and all dated 2026-12-12. Source: `git log`.

Merged pull requests, from `gh pr list --state merged` (merge time, local):

| PR | Merged | Title |
|---|---|---|
| #2 | 11:55 | `chore(agents): memory and ledger archive in git [#1]` |
| #4 | 13:04 | `feat(design): add the design system from the Figma file [#3]` |
| #6 | 13:34 | `docs(documents): add the v1 documents with Markdown copies [#5]` |
| #15 | 14:42 | `chore(workspace): pnpm workspace skeleton with api deps [#7]` |
| #17 | 14:46 | `feat(engine): add the planner, crowd thresholds and station token [#11]` |
| #22 | 14:47 | `feat(contracts): zod schemas for content, api, events and sse [#9]` |
| #21 | 14:47 | `feat(web): add the PWA shell, typed api client and mock mode [#12]` |
| #23 | 14:52 | `feat(domain): add the domain kernel with slice stubs [#8]` |
| #24 | 14:55 | `feat(content): aurora festival as typed data [#10]` |
| #25 | 14:57 | `feat(domain): session slice for join, fan token and me [#8]` |
| #26 | 15:00 | `fix(scripts): split check-english lines on CRLF too [#19]` |
| #27 | 15:04 | `feat(api): nest host for the domain with routes, auth and sse [#8, #14]` |
| #28 | 15:04 | `feat(domain): console slices for clock, density, places and waves [#19]` |
| #29 | 15:08 | `fix(api): route the console endpoints to the merged slice names [#13]` |
| #30 | 15:11 | `feat(web): run the domain in the browser as the mock host [#16]` |
| #31 | 15:14 | `chore(web): deploy:web publishes the mock-mode web to vercel [#13]` |
| #32 | 15:15 | `feat(web): organizer screens and org, campaign mock handlers [#19]` |
| #33 | 15:17 | `feat(checkin): add the check-in slice and the station tablet [#18]` |
| #34 | 15:19 | `feat(web): fan slice, data hooks and join, now and quests screens [#16]` |
| #35 | 15:21 | `fix(web): console key check, set days and density presets [#19]` |
| #37 | 15:36 | `feat(web): fan schedule screen with day and stage line-up [#16]` |
| #38 | 15:38 | `fix(domain): refuse unavailable self-completion, close zone picker [#16]` |
| #36 | 15:39 | `feat(web): fan rewards screen with codes and locked chains [#16]` |
| #40 | 15:43 | `feat(api): postgres event log, fan reads and a phone tunnel [#13, #14]` |
| #41 | 15:52 | `fix(web): poll while the live stream stays silent [#14]` |
| #42 | 15:53 | `feat(brand): brand panel with funnel, hourly check-ins and summary [#20]` |
| #43 | 15:53 | `fix(console): pause the festival clock and label the place limits [#20]` |
| #39 | 15:55 | `feat(web): reset demo control and steady join chips [#16]` |
| #44 | 15:56 | `feat(sim): crowd simulator with and without notifications [#20]` |
| #45 | 15:57 | `feat(api): ai layer with model routing, failover, brand summary [#20]` |
| #47 | 15:58 | `docs(demo): add the 4-minute demo runbook for mock mode [#16]` |
| #46 | 15:59 | `feat(web): join QR on the big screen for the demo opening [#16]` |

### 2. Libraries

- **npm packages:** every direct dependency of each workspace package, with the installed version and the licence read from `node_modules/<package>/package.json`, is in the [annex](#annex-direct-dependencies--anexă-dependențe-directe). All are MIT or Apache-2.0.
- **Fonts:** Bricolage Grotesque, DM Sans and JetBrains Mono, loaded from Google Fonts (`apps/web/index.html`). *Not read from a file in this repo:* their licence. Google Fonts lists all three under the SIL Open Font License 1.1.
- **Third-party agent skills** (instructions for the coding agents, not part of the app), vendored in `.claude/library/` with their licences in `.claude/library/LICENSES.md`:
  - mattpocock/skills (MIT)
  - cursor/plugins pstack (MIT)
  - docker/skills (Apache-2.0)
  - amirtaherkhani/nestjs-skills (Apache-2.0)
  - wshobson/agents (MIT)
  - supabase/agent-skills (MIT)
- **Services:**
  - the mock-mode web deploys to Vercel (#31);
  - the API keeps its event log in Postgres (#40);
  - the AI summary can call model APIs (§4).

### 3. Datasets

- **Aurora 2027, the festival in the demo, is invented.** Its zones, stages, artists, brands, schedule, quests and rewards are typed data in `packages/content`, written for this project from the team's demo scenarios. The artists and brands are fictional: `packages/content/src/artists.ts` and `brands.ts` say "Invented".
- **No real data and no personal data.** The app imports no external dataset. Fans in the demo are created live by whoever joins: a nickname, plus optional music tastes and an "18 or older" box; no email, phone or real name (`packages/contracts/src/session.ts`, `JoinRequest`). Test fixtures use made-up names (rule in `.claude/rules/security.md`).
- **The crowd simulator's numbers are a model's,** labelled SIMULATION on screen, not measurements (#44).

### 4. AI tools

- **Code:** written by Claude Code agents (Anthropic's Claude models), directed and reviewed by the team. Every one of the 31 commits carries a `Co-Authored-By` trailer for a Claude model: 27 "Claude Opus 5.5" and 4 "Claude Fable 5.2" (`git log`). Several agent sessions worked in parallel, each on its own branch, with one session coordinating and merging.
- **Design:** the design system (`design-system/`: tokens, components, icons) and the screens come from the team's Figma file (#4). *Not checkable from this repo:* how the Figma file itself was made.
- **AI inside the product:** the brand panel's summary (`apps/api/src/ai/`) calls a language model through the Vercel AI SDK, trying in order Google `gemini-3.8-flash`, OpenAI `gpt-5.4-mini` and Anthropic `claude-haiku-5-5`. It calls a provider only when that provider's API key is set on the server. With no key, or if the model's text contains a number that isn't among the recorded facts, it answers with a fixed template built only from those facts (`apps/api/src/ai/router.ts`, tested in `ai.test.ts`). The mock-mode web calls no model: its brand panel has no summary (`packages/domain/src/brand.ts`, `aiSummary: null`).

### 5. What is AI-generated

- The code, tests and documentation in this repository (apps, packages, scripts, docs), written by the agents above under the team's direction.
- The invented festival content (Aurora) in `packages/content`, written by the agents from the team's demo scenarios.
- **Not AI-generated by the agents:** the planning documents in `docs/documents/` and the Figma design. These are the team's work; whether the team used AI tools to make them is not recorded in this repository.

---

## Română

### 1. Fereastra de lucru și dovada

Fereastra de lucru s-a deschis pe **12 decembrie 2026, la ora 10:00**. Tot ce e în acest repository a fost comis după această oră, în aceeași zi.

- **Primul commit:** `5387665`, 2026-12-12, ora **11:33**, „chore(agents): bootstrap the agent system”. Nu conține cod al aplicației. Aduce kitul echipei pentru lucrul cu agenți (`CLAUDE.md`, `.claude/`: reguli, skill-uri și instrucțiuni pentru agenți, o parte de la terți, vezi §2), șabloanele de issue și PR, documente de proiect goale și trei scripturi generice de verificare a repository-ului (`scripts/check-english.mjs`, `scripts/check-diagrams.mjs`, `scripts/render-diagrams.mjs`, cu teste). *Nu se poate verifica din git:* când au fost scrise prima dată kitul și aceste scripturi. Git arată doar când au intrat în acest repository.
- **Codul aplicației:** fiecare pachet (`packages/engine`, `contracts`, `content`, `domain`) și ambele aplicații (`apps/web`, `apps/api`) au intrat prin pull request-urile din tabelul de mai sus. Primul a fost la 14:42 (#15, scheletul workspace-ului).
- **Documentele de planificare** din `docs/documents/v1/` (adăugate în #6, la 13:34) sunt specificația și planurile echipei. Acolo unde spun că o aplicație rula deja sau că s-a început codul pe 11 decembrie, afirmația nu e adevărată pentru acest repository: un astfel de cod nu există aici. `docs/documents/README.md` notează acest lucru, confirmat de `cosmin-sisman` pe 2026-12-12.
- **Istoric:** 31 de commit-uri pe `development`, toate din contul de GitHub al echipei și toate datate 2026-12-12. Sursa: `git log`.
- **Pull request-urile îmbinate,** cu ora îmbinării: tabelul din secțiunea în engleză, §1 (sursa: `gh pr list --state merged`).

### 2. Biblioteci

- **Pachete npm:** fiecare dependență directă a fiecărui pachet din workspace, cu versiunea instalată și licența citită din `node_modules/<pachet>/package.json`, e în [anexă](#annex-direct-dependencies--anexă-dependențe-directe). Toate sunt MIT sau Apache-2.0.
- **Fonturi:** Bricolage Grotesque, DM Sans și JetBrains Mono, încărcate de pe Google Fonts (`apps/web/index.html`). *Licența nu e citită dintr-un fișier din repository:* Google Fonts le listează pe toate trei sub SIL Open Font License 1.1.
- **Skill-uri de la terți pentru agenți** (instrucțiuni pentru agenții care scriu cod, nu fac parte din aplicație), incluse în `.claude/library/`, cu licențele în `.claude/library/LICENSES.md`:
  - mattpocock/skills (MIT)
  - cursor/plugins pstack (MIT)
  - docker/skills (Apache-2.0)
  - amirtaherkhani/nestjs-skills (Apache-2.0)
  - wshobson/agents (MIT)
  - supabase/agent-skills (MIT)
- **Servicii:**
  - varianta web pe date mock se publică pe Vercel (#31);
  - API-ul își ține jurnalul de evenimente în Postgres (#40);
  - rezumatul AI poate apela API-uri de modele (§4).

### 3. Seturi de date

- **Aurora 2027, festivalul din demo, e inventat.** Zonele, scenele, artiștii, brandurile, programul, quest-urile și premiile sunt date tipizate în `packages/content`, scrise pentru acest proiect pornind de la scenariile de demo ale echipei. Artiștii și brandurile sunt fictive: `packages/content/src/artists.ts` și `brands.ts` o spun explicit („Invented”).
- **Nicio dată reală și nicio dată personală.** Aplicația nu importă niciun set de date extern. Fanii din demo sunt creați pe loc de cine intră: un pseudonim, plus, opțional, genurile preferate și bifa „am 18 ani sau mai mult”; fără email, telefon sau nume real (`packages/contracts/src/session.ts`, `JoinRequest`). Datele de test folosesc nume inventate (regula din `.claude/rules/security.md`).
- **Cifrele simulatorului de mulțime vin dintr-un model,** etichetate SIMULATION pe ecran; nu sunt măsurători (#44).

### 4. Unelte AI

- **Codul:** scris de agenți Claude Code (modele Claude de la Anthropic), coordonați și verificați de echipă. Fiecare dintre cele 31 de commit-uri are un trailer `Co-Authored-By` cu un model Claude: 27 „Claude Opus 5.5” și 4 „Claude Fable 5.2” (`git log`). Mai multe sesiuni de agenți au lucrat în paralel, fiecare pe ramura ei, iar o sesiune a coordonat și a îmbinat.
- **Designul:** design system-ul (`design-system/`: tokenuri, componente, iconițe) și ecranele vin din fișierul Figma al echipei (#4). *Nu se poate verifica din repository:* cum a fost făcut fișierul Figma.
- **AI în produs:** rezumatul din panoul brandului (`apps/api/src/ai/`) apelează un model de limbaj prin Vercel AI SDK. Încearcă, în ordine, Google `gemini-3.8-flash`, OpenAI `gpt-5.4-mini` și Anthropic `claude-haiku-5-5`. Un furnizor e apelat doar dacă cheia lui de API e setată pe server. Fără cheie, sau dacă textul modelului conține un număr care nu e printre faptele înregistrate, răspunde cu un șablon fix, construit doar din acele fapte (`apps/api/src/ai/router.ts`, testat în `ai.test.ts`). Varianta web pe date mock nu apelează niciun model: panoul brandului de acolo nu are rezumat (`packages/domain/src/brand.ts`, `aiSummary: null`).

### 5. Ce e generat de AI

- Codul, testele și documentația din acest repository (aplicațiile, pachetele, scripturile, documentele), scrise de agenții de mai sus, coordonați de echipă.
- Conținutul inventat al festivalului (Aurora) din `packages/content`, scris de agenți pornind de la scenariile de demo ale echipei.
- **Nu sunt generate de agenți:** documentele de planificare din `docs/documents/` și designul din Figma. Sunt munca echipei; dacă echipa a folosit unelte AI pentru ele nu e consemnat în acest repository.

---

## Annex: direct dependencies · Anexă: dependențe directe

Read from each `package.json` and from `node_modules/<package>/package.json` after `pnpm install --frozen-lockfile` on `255c884`. "workspace" means a package of this repository.

### `sidequest` (root)

| Package | Kind | Version | Licence |
|---|---|---|---|
| `@types/node` | dev | 26.6.12 | MIT |
| `typescript` | dev | 7.0.2 | Apache-2.0 |
| `vitest` | dev | 5.1.2 | MIT |

### `@sidequest/api` (`apps/api`)

| Package | Kind | Version | Licence |
|---|---|---|---|
| `@ai-sdk/anthropic` | runtime | 4.0.119 | Apache-2.0 |
| `@ai-sdk/google` | runtime | 4.0.138 | Apache-2.0 |
| `@ai-sdk/openai` | runtime | 4.0.133 | Apache-2.0 |
| `@nestjs/common` | runtime | 11.2.12 | MIT |
| `@nestjs/core` | runtime | 11.2.12 | MIT |
| `@nestjs/platform-fastify` | runtime | 11.2.12 | MIT |
| `ai` | runtime | 7.1.4 | Apache-2.0 |
| `pg` | runtime | 8.23.1 | MIT |
| `reflect-metadata` | runtime | 0.2.2 | Apache-2.0 |
| `rxjs` | runtime | 7.8.2 | Apache-2.0 |
| `zod` | runtime | 4.6.7 | MIT |
| `@sidequest/content`, `contracts`, `domain`, `engine` | runtime | workspace | this repo |
| `@nestjs/testing` | dev | 11.2.12 | MIT |
| `@swc/core` | dev | 1.16.30 | Apache-2.0 |
| `@types/pg` | dev | 8.23.1 | MIT |
| `tsup` | dev | 9.0.0 | MIT |
| `unplugin-swc` | dev | 2.0.0 | MIT |

### `@sidequest/web` (`apps/web`)

| Package | Kind | Version | Licence |
|---|---|---|---|
| `@tanstack/react-query` | runtime | 5.108.7 | MIT |
| `@tanstack/react-router` | runtime | 1.171.0 | MIT |
| `react` | runtime | 19.3.1 | MIT |
| `react-dom` | runtime | 19.3.1 | MIT |
| `uqr` | runtime | 0.1.3 | MIT |
| `zod` | runtime | 4.6.7 | MIT |
| `@sidequest/content`, `contracts`, `domain` | runtime | workspace | this repo |
| `@tanstack/router-cli` | dev | 1.168.2 | MIT |
| `@tanstack/router-plugin` | dev | 1.170.1 | MIT |
| `@types/react` | dev | 19.3.3 | MIT |
| `@types/react-dom` | dev | 19.3.0 | MIT |
| `@vitejs/plugin-react` | dev | 6.3.1 | MIT |
| `jsdom` | dev | 31.2.0 | MIT |
| `typescript` | dev | 7.0.2 | Apache-2.0 |
| `vite` | dev | 8.4.2 | MIT |
| `vitest` | dev | 5.1.2 | MIT |

### `@sidequest/contracts` (`packages/contracts`)

| Package | Kind | Version | Licence |
|---|---|---|---|
| `zod` | runtime | 4.6.7 | MIT |

### `@sidequest/content`, `@sidequest/domain`, `@sidequest/engine`

Only workspace packages: `content` depends on `contracts` (and `engine` for its tests); `domain` on `contracts` and `engine` (and `content` for its tests); `engine` has no dependencies.
