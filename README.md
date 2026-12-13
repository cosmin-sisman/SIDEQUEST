# SIDEQUEST

Side quests for live events. Fans of the (fictional) festival **Aurora** prove small steps around the site
(scan a QR, be at a place, take a photo, answer a quiz, catch a live moment), earn XP and points, and win
limited-stock prizes they collect at a brand stand, where the crew scans their ticket. The organiser runs it all
from a console: quests, stock, moderation, fraud, live ops.

A working full-stack prototype: every screen of the design is a real page backed by the database.

| | |
| --- | --- |
| Live demo | https://sidequest-demo-inky.vercel.app |
| Presentation video | [SIDEQUEST VIDEO.mp4](https://drive.google.com/file/d/1PZ2ns9y3PV5E7C785TlXrnkAr3SmO1ti/view?usp=sharing) |
| Presentation (PDF) | [SIDEQUEST · Ideea, pe scurt](https://drive.google.com/file/d/1sY1fVbWiiUeoYp5teWv0AKypVxJRI2IF/view?usp=sharing) |
| Demo accounts | [Try the live demo](#try-the-live-demo) |
| How the work was tracked | [How we work with tickets](#how-we-work-with-tickets), [The history of the tickets](#the-history-of-the-tickets) |
| Why NestJS first and Next.js now | [Why there are two architectures](#why-there-are-two-architectures) |

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions), TypeScript, deployed on **Vercel** (`fra1`)
- **Supabase**: Postgres (data + SQL functions for the money paths), Auth (email code for fans, password for
  staff), Storage (`media` public catalogue images, `proofs` private fan uploads), Realtime (live wall)
- No UI framework: the screens are the design's own markup and CSS (`app/design.css`), generated once from the
  design export and then wired to data

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the Supabase URL and keys, choose DEMO_PASSWORD
npm run seed                 # demo data in the database + images in Storage
npm run dev
```

Demo accounts are created by the seed: see `supabase/seed/demo-accounts.md`. With `DEMO_HINTS=1` the console sign-in screen lists the four staff accounts (a click fills the form), the crew sign-in screen lists the stand codes with their PINs, and the fan verify screen shows the one-time code (there is no mail server in the demo). The fan login does not list the fan emails.

The database schema lives in `supabase/migrations/` (tables, row level security, the `award`, `spend_points`,
`issue_ticket` and `redeem_ticket` functions, storage buckets). Apply the files in order to a new Supabase project.
`npm run seed` can be run again at any time: it puts the demo back to its starting state (it wipes fan activity).

## Deploy

Production runs on Vercel (project `sidequest-demo`, region `fra1`) and is connected to this repository: work is
merged into `development` through pull requests, and a release into `main` builds and deploys it. The five variables from `.env.example` are set in the Vercel project. Set
`DEMO_HINTS=0` there to hide the demo accounts and codes on the sign-in screens.

## Try the live demo

Everything here is demo data for a fictional festival, so the accounts are public on purpose. The staff accounts and
the crew stands are also shown on the sign-in screens of the live demo while `DEMO_HINTS=1`, and the full list is in
[`supabase/seed/demo-accounts.md`](supabase/seed/demo-accounts.md).

| Side | Open | Sign in with |
| --- | --- | --- |
| Fan app (phone first, desktop too) | [`/login`](https://sidequest-demo-inky.vercel.app/login) | `ana@example.com`, then the one-time code shown on the verify screen (the demo has no mail server) |
| Organiser console | [`/console/sign-in`](https://sidequest-demo-inky.vercel.app/console/sign-in) | `organizer@example.com` and the staff password |
| Moderator | [`/console/sign-in`](https://sidequest-demo-inky.vercel.app/console/sign-in) | `moderator@example.com` and the staff password (lands on `/console`; the review queue is at `/console/moderation`) |
| Brand portal | [`/console/sign-in`](https://sidequest-demo-inky.vercel.app/console/sign-in) | `brand@example.com` and the staff password (lands on `/brand`) |
| Artist panel | [`/console/sign-in`](https://sidequest-demo-inky.vercel.app/console/sign-in) | `artist@example.com` and the staff password (lands on `/artist`) |
| Stand crew scanner | [`/crew`](https://sidequest-demo-inky.vercel.app/crew) | a stand code and its PIN, for example `NORD-1` and `7305` |
| Live wall (big screen) | [`/wall`](https://sidequest-demo-inky.vercel.app/wall) | public, no account |

**Staff password** (the same for the four staff accounts): `Aurora-bE9CYD99`

| Stand code | PIN | Stand |
| --- | --- | --- |
| `BRISA-1` | `4821` | Brisa stand |
| `NORD-1` | `7305` | Nord stand |
| `LUMEN-1` | `1964` | Lumen |
| `MAR-1` | `5270` | Mar Cafe |
| `AURORA-1` | `3618` | Prize desk |

Codes to type while trying it:

- **Step codes for a fan:** `BRISA-SIP` in the quest "Brisa Sunset Sip", `AURORA-GATE` in "First through the gate",
  `MAR-5X2K` in the second step of "The code on the receipt". These three quests pay XP and points and have no prize.
- **A prize ticket of your own:** buy an item in the shop with the fan's points, or finish a quest that has a prize,
  for example "Brisa's secret recipe". Its code is on the ticket page.
- **Ticket codes at the crew scanner** (`/crew/scan`): type the code of your own ticket. The seeded tickets `MRC-QTX`,
  `BRS-KLN`, `LMN-TRV` and `TTE-BGA` are held only for a few hours after the last `npm run seed` (95 minutes to
  5 hours); after that the scanner answers that the hold ran out. `NRD-FVE` is already redeemed and `ESP-ELN` is
  expired, so both are always refused.

The demo is shared: a ticket that someone hands over stays redeemed, and points that someone spends stay spent.
`npm run seed` puts everything back to the starting state.

The loop to try: sign in as a fan, finish a quest that has a prize (or buy an item in the shop), open the prize ticket
(`/rewards`), then scan or type its code at `/crew/scan` and watch the stock drop and the wall update.

## How it is built

- `app/<route>/page.tsx` loads data on the server and renders the phone (`screens/Sq*M.tsx`) and desktop
  (`screens/Sq*D.tsx`) screen; CSS shows one of them.
- `features/<zone>/` holds each zone's queries, server actions and small client components.
- `lib/engine.ts` is the quest engine: one `submitProof()` verifies any of the 22 proof types, records the
  completion, pays XP / points, issues the prize ticket and posts to the live feed.
- All data access is server side with the service role; row level security is on for every table and the
  browser can only read the live feed and the live moments (`feed` and `live_moments`).
- Stock is safe under load: holding a prize (`issue_ticket`) and handing it over (`redeem_ticket`) are single
  SQL functions.

More detail for contributors (and coding agents) is in `AGENTS.md`.

## Why there are two architectures

SIDEQUEST was first built as a system meant to grow past a demo: a pnpm workspace with a framework-free domain kernel
over an event log, a **NestJS** API that hosts it (routes, auth, live updates over SSE, Postgres), Zod contracts
shared with the web client, a calculation engine with its own tests, and a Vite web app. We chose NestJS for that
reason: an API that can be deployed, scaled and tested on its own, apart from any one front end. Milestones 1 to 6
are that work.

The cost of that choice showed the night before the hand-in. The public link ran the web app in mock mode, so each browser had its own festival, kept only in that browser, and nothing reached a server. Sharing one festival between phones needed the API, a database
and a host running together, and that deployment was still an unmerged pull request
([#82](https://github.com/cosmin-sisman/SIDEQUEST/pull/82)). The full app design was drawn as screens, but those screens were not wired to the engine yet.

With a few hours left, we built a second, smaller thing for the presentation: one **Next.js** app on **Supabase**.
Server Components and Server Actions take the place of the separate API; Supabase gives Postgres, auth, storage and
realtime with no servers to run; the whole app deploys to Vercel as one unit. Every zone of the design reads and writes real data in Supabase. The main path (account, quest, proof, prize, ticket scanned at the stand, moderation, publishing a quest) was checked end to end; what was simplified or not checked is listed in milestone 8. It is a presentation prototype: it gives up the event log, the shared contracts and the test suite
of the first architecture in exchange for being finished in time. Milestone 7 is that work.

The NestJS line is not thrown away. It is kept, with its documents, tests and tooling, on the branch
[`archive/nestjs-prototype`](https://github.com/cosmin-sisman/SIDEQUEST/tree/archive/nestjs-prototype), and its commits remain in the history of
`development` and `main`.

## How we work with tickets

A change starts as a ticket and ends as a pull request that closes it.

1. **Issue**, in Romanian, titled `<Zonă>: <what must be possible>` (the zone names the area, for example Fan, Consolă, Crew, Brand, Platformă, Date, Infra). It has a type (Feature, Bug or Task), an assignee, exactly one milestone and a place
   on the project board. Its body follows the template of its type. A feature has the sections *Problema*, *Context*, *Propunere*, *În afara scopului*, *Diagramă* and *Verificare*, a checklist of things that can be observed; a bug has *Așteptat*, *Cum se reproduce* and *Impact* as well; sections that do not apply are left out.
2. **Branch**, one per change, cut from `development`: `feat/<issue>-<slug>`, `fix/…`, `docs/…`, `chore/…`.
3. **Pull request** into `development`, in English, titled as a Conventional Commit with the issue in brackets, for
   example `feat(web): fan schedule screen with day and stage line-up [#16]`. Its description has the sections
   *What*, *Why* (with `Closes #N`), *Diagrams*, *How it was tested*, *Blast radius* and *Production*. Feature and fix pull requests are squash-merged. The exceptions are [#83](https://github.com/cosmin-sisman/SIDEQUEST/pull/83) to [#88](https://github.com/cosmin-sisman/SIDEQUEST/pull/88) and [#108](https://github.com/cosmin-sisman/SIDEQUEST/pull/108), merged with merge commits to keep the commit history they brought in.
4. **Release** from `development` into `main`, with a merge commit and a version tag
   ([`v0.1.0`](https://github.com/cosmin-sisman/SIDEQUEST/releases/tag/v0.1.0) is the first). Production is deployed from `main`.

Milestones are the phases of the plan. A milestone is closed when all its issues and pull requests are closed.
Much of the code, and the text of many tickets and pull requests, was written with Claude Code under this workflow;
those end with the line "Generated with Claude Code".

## The history of the tickets

| Milestone | What it delivered | State |
| --- | --- | --- |
| [1 · Fundația](https://github.com/cosmin-sisman/SIDEQUEST/milestone/1?closed=1) | the workspace, the design system, the v1 documents, the contracts, the Aurora content, the calculation engine and the web shell with mock mode | closed, 14 items |
| [2 · Frontend complet pe date mock](https://github.com/cosmin-sisman/SIDEQUEST/milestone/2?closed=1) | the demo path in one browser on mock data: the fan, the stand tablet, the console | closed, 21 items |
| [3 · Backend live între dispozitive](https://github.com/cosmin-sisman/SIDEQUEST/milestone/3?closed=1) | the domain kernel and the NestJS API that hosts it, with SSE and Postgres, and a public link for phones | closed, 10 items |
| [4 · Brand, AI și simulator](https://github.com/cosmin-sisman/SIDEQUEST/milestone/4?closed=1) | the brand panel with a summary written by AI, the crowd simulator, fraud flags | closed, 6 items |
| [5 · Repetiție și predare](https://github.com/cosmin-sisman/SIDEQUEST/milestone/5?closed=1) | the demo runbook, the pitch, the release and the hand-in | open until the hand-in is sent |
| [6 · Ecranele din Figma](https://github.com/cosmin-sisman/SIDEQUEST/milestone/6?closed=1) | the artist panel, the night recap, the quest editor, the zone map, the fan desktop layout, the staff hub, the fan copilot, the campaign assistant, UGC missions and recaps | closed, 26 items |
| [7 · Aplicația funcțională pe Next.js și Supabase](https://github.com/cosmin-sisman/SIDEQUEST/milestone/7?closed=1) | the Next.js app on Supabase: 16 issues, grouped by zone, closed by one pull request | closed, 17 items |
| [8 · După predare](https://github.com/cosmin-sisman/SIDEQUEST/milestone/8) | what was left out of the hand-in, written down as open issues | open, 3 issues |

An item is an issue or a pull request; GitHub counts both in a milestone.

Milestones 1 to 6 were worked ticket by ticket: an issue, a branch, a pull request, a merge, for each change. One exception: the full app design as screens (pull requests [#83](https://github.com/cosmin-sisman/SIDEQUEST/pull/83) to [#88](https://github.com/cosmin-sisman/SIDEQUEST/pull/88)) was merged after milestone 6, against the deadline, with no issue and no milestone.

Milestone 7 was written differently, and we say so. The Next.js app was built during the last night in a separate
repository and brought here with its commit history in a single pull request ([#108](https://github.com/cosmin-sisman/SIDEQUEST/pull/108)). Its 16 issues
([#89](https://github.com/cosmin-sisman/SIDEQUEST/issues/89) to [#104](https://github.com/cosmin-sisman/SIDEQUEST/issues/104)) were written from the finished code at that moment, grouped by zone,
and their *Verificare* lists hold only what was actually checked. What was not checked, or was simplified against
the design, is in milestone 8 ([#105](https://github.com/cosmin-sisman/SIDEQUEST/issues/105) to [#107](https://github.com/cosmin-sisman/SIDEQUEST/issues/107)).
