# SIDEQUEST

Side quests for live events. Fans of the (fictional) festival **Aurora** prove small steps around the site
(scan a QR, be at a place, take a photo, answer a quiz, catch a live moment), earn XP and points, and win
limited-stock prizes they collect at a brand stand, where the crew scans their ticket. The organiser runs it all
from a console: quests, stock, moderation, fraud, live ops.

A working full-stack prototype: every screen of the design is a real page backed by the database.

**Live demo:** https://sidequest-demo-inky.vercel.app (fan app at `/login`, organiser console at `/console/sign-in`,
crew stand at `/crew`, big screen at `/wall`). The sign-in screens list the demo accounts, and the verify screen shows
the one-time code, so nothing has to be typed from a document. See [The three sides](#the-three-sides).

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

Demo accounts are created by the seed: see `supabase/seed/demo-accounts.md`. With `DEMO_HINTS=1` the sign-in
screens show them, and the verify screen shows the one-time code (there is no mail server in the demo).

The database schema lives in `supabase/migrations/` (tables, row level security, the `award`, `spend_points`,
`issue_ticket` and `redeem_ticket` functions, storage buckets). Apply the files in order to a new Supabase project.
`npm run seed` can be run again at any time: it puts the demo back to its starting state (it wipes fan activity).

## Deploy

Production runs on Vercel (project `sidequest-demo`, region `fra1`) and is connected to this repository: work is
merged into `development` through pull requests, and a release into `main` builds and deploys it. The five variables from `.env.example` are set in the Vercel project. Set
`DEMO_HINTS=0` there to hide the demo accounts and codes on the sign-in screens.

## The three sides

| Side | Start at | Sign in |
| --- | --- | --- |
| Fan app (phone first, desktop too) | `/` | email + 6 digit code |
| Stand crew scanner | `/crew` | stand code + PIN |
| Organiser console | `/console` | email + password |
| Brand portal / artist | `/brand`, `/artist` | email + password |
| Live wall (big screen) | `/wall` | public |

The loop to try: sign in as a fan, open a quest, prove a step, finish the quest, open the prize ticket
(`/rewards`), then scan or type its code at `/crew/scan` and watch the stock drop and the wall update.

## How it is built

- `app/<route>/page.tsx` loads data on the server and renders the phone (`screens/Sq*M.tsx`) and desktop
  (`screens/Sq*D.tsx`) screen; CSS shows one of them.
- `features/<zone>/` holds each zone's queries, server actions and small client components.
- `lib/engine.ts` is the quest engine: one `submitProof()` verifies any of the 22 proof types, records the
  completion, pays XP / points, issues the prize ticket and posts to the live feed.
- All data access is server side with the service role; row level security is on for every table and the
  browser can only read the live feed.
- Stock is safe under load: holding a prize (`issue_ticket`) and handing it over (`redeem_ticket`) are single
  SQL functions.

More detail for contributors (and coding agents) is in `AGENTS.md`.

## Repository history

This repository started as a pnpm workspace: a NestJS API, a Vite web app and domain, engine, contracts and content
packages, which ran the demo on mock data. That prototype, its documents, the pitch deck and the pull requests behind
it are kept on the branch
[`archive/nestjs-prototype`](https://github.com/cosmin-sisman/SIDEQUEST/tree/archive/nestjs-prototype).

The app on `development` and `main` is the functional rebuild of the same product: one Next.js app on Supabase, where
every screen reads and writes the database. The work is tracked in
[milestones](https://github.com/cosmin-sisman/SIDEQUEST/milestones?state=closed) and issues (written in Romanian);
milestone 7 covers the rebuild, milestone 8 lists what was left for after the hand-in.
