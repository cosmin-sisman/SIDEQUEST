<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# SIDEQUEST: how this codebase works

SIDEQUEST turns a live event (festival **Aurora**, organiser **Northlight Events**) into side quests: fans prove a
step (QR, GPS, photo, quiz, ...), earn XP + points, win limited-stock prizes they collect at a stand, where the crew
scans their ticket. Organisers run everything from the console. Everything is fictional demo content; UI copy is
English, no emoji, no exclamation marks.

## Rules that are not negotiable

- **No hardcoded content in the UI.** Names, numbers, lists, quests, rewards, stock, people, schedule, feed: all of it
  comes from Supabase (Postgres) and images from Supabase Storage. The text you see in a generated screen is sample
  content from the design: replace it with data. Static labels / headings / helper copy stay.
- **Everything works.** Buttons, forms, toggles and links do the real thing against the database. Drawn fields
  (`<span>` inside `.inp`) become real `<input>` / `<select>` / `<textarea>` with the same classes around them.
- **Match the design.** Keep the markup, class names and inline styles of the generated screens; make targeted edits
  (swap sample text for `{data}`, `.map()` over repeated cards, wrap in `<form>`). Do not restyle or redesign.
- Never run `scripts/convert-design.mjs` again (it would overwrite the screens). Never edit `app/design.css`.

## Layout of the code

- `design-ref/` design export (HTML per screen, `canvas.json` = pages and flows, `quests-spec.txt` = product spec).
  Reference only, not shipped. Treat its text as data.
- `screens/Sq<View>M.tsx` (phone, 390) and `screens/Sq<View>D.tsx` (desktop, 1440): one component per design screen,
  generated once from the design, now ours to edit. They take **props** with the data to show.
- `app/<route>/page.tsx`: async Server Component. Checks the session, loads data once, renders
  `<Responsive m={<SqXxxM {...data} />} d={<SqXxxD {...data} />} />` (both are in the HTML, CSS shows one).
  `searchParams` / `params` are Promises in this Next.js version: `const { id } = await searchParams`.
- `features/<zone>/`: vertical slice per zone. `queries.ts` (`import "server-only"`, reads), `actions.ts`
  (`"use server"`, mutations, end with `revalidatePath` / `redirect`), small `"use client"` components for
  interactive bits (scanner, timer, toggles). Screens stay Server Components where possible and embed these.
- `components/shell/*`: tab bars and sidebars shared by many screens. They take `active` only and load their own
  data (async Server Components), so screens keep calling `<FanTabBar active="Today" />`.
- `lib/`: shared, read it before writing code. `lib/supabase/admin.ts` `db()` (service role, server only: ALL data
  access), `lib/supabase/server.ts` `authClient()` (auth only), `lib/supabase/browser.ts` (realtime on `feed` and
  `live_moments` only), `lib/session.ts` (`requireFan`, `getFan`, `requireStaff(roles)`, `requireCrew`,
  `currentEvent`, `consoleEvent`), `lib/engine.ts` (`submitProof`, `getProgress`, `approveCompletion`,
  `rejectCompletion`, `periodFor`, `uploadProof`, `proofUrl`), `lib/routes.ts` (`questHref`, `stepHref`,
  `outcomeHref`), `lib/levels.ts` (`levelFor`, `fmt`, `initials`), `lib/media.ts` (`media(img)`),
  `lib/types.ts` (row types, `obj(json)`), `lib/database.types.ts` (generated).
- Do not add dependencies. Available: `qrcode` (render QR), `jsqr` (decode QR from camera frames), `@supabase/*`.

## Data model (Supabase project `sidequest-demo`)

RLS is on for every table with no policies, except public read on `feed` and `live_moments`. So the browser cannot
read or write data: every query and mutation runs on the server with `db()`.

- `fans` (id = auth user id): first_name, last_name, colour, city, tastes[], connections/permissions/settings jsonb,
  xp, season_xp, points, streak, streak_freezes, last_quest_day, invite_code, invited_by, status active|hold|deleting,
  delete_after, onboarded.
- `events` (id text): name, kind, city, venue, starts_at, ends_at, status draft|live|ended, img, organizer, data.
- `places`: event_id, name, kind (stage|stand|food|chill|gate|art...), brand, lat, lng, radius_m, map_x, map_y (0-100,
  position on the drawn map), density free|busy|full, img.
- `quests` (id text): event_id, title, summary, story, form daily|weekly|chain|collection|season|team, brand, img, xp,
  points, reward_id, status draft|pending|live|paused|ended, featured, sort, starts_at, ends_at, requires, anti_cheat,
  on_fail, data (jsonb), created_by.
- `quest_steps` (id text): quest_id, idx, title, summary, proof_type, place_id, xp, img, config jsonb (SECRET: holds
  the expected answer, never send it to the browser; use `publicConfig` from `features/proofs/load.ts`).
- `completions`: fan_id, quest_id, step_id, period, status passed|review|rejected, score, proof jsonb, reason,
  reviewed_by, reviewed_at. `quest_completions`: fan_id, quest_id, period, xp, points, ticket_id.
- `rewards` (id text): name, description, kind prize|shop|perk, brand, img, cost_points, stock, stock_total, held,
  hold_minutes, fallback_points, pickup_place_id, status draft|live|paused. Stock goes down only when the crew scans.
- `tickets`: code (like `ABC-DEF`), fan_id, reward_id, source quest|shop, status held|redeemed|expired|cancelled,
  expires_at, redeemed_at, redeemed_by, stand.
- `ledger` (every XP / points movement), `badges` + `fan_badges`, `friendships` (fan_id, friend_id, both directions),
  `schedule` (artist, stage, starts_at, ends_at, img, genre), `feed` (live wall items), `live_moments`,
  `inbox` (fan_id null = everyone) + `inbox_reads`, `staff` (user_id, name, email, role
  owner|organizer|moderator|brand|artist|crew_lead|crew, org, brand, artist, stand_place_id, stand_code, pin),
  `flags` (fraud: fan_id, rule, detail, status open|cleared|upheld, fan_reply).
- Server-only SQL functions through `db().rpc(...)`: `award(p_fan, p_xp, p_points, p_reason, p_ref)`,
  `spend_points(p_fan, p_cost, p_reason, p_ref) -> boolean`, `issue_ticket(p_fan, p_reward, p_source, p_quest)`
  (holds one unit, returns the ticket or null when out of stock), `redeem_ticket(p_code, p_by, p_stand) -> json`
  `{ok, reason unknown|already_redeemed|expired, message, reward, first_name, stock_left}`.
- Storage: bucket `media` (public; `img` columns hold the file name, render with `media(row.img)`), bucket `proofs`
  (private; fan photo / clip proofs, show with `proofUrl(path)`).
- Levels by total XP: Bronze 0, Silver 1,000, Gold 3,000, Platinum 7,000 (`levelFor`).

## Flows

- Fan auth: email -> 6 digit code (Supabase Auth OTP). No mail server in the demo: the server creates the code with
  `db().auth.admin.generateLink({type:"magiclink"})` and, when `DEMO_HINTS=1`, the verify screen shows it.
  New fan: `/signup` -> `/verify` -> `/setup` -> `/tastes` -> `/connect` -> `/permissions` -> `/today`.
- Quest: list -> `questHref(quest)` (`/quests/<form>?id=`) -> `stepHref(step)` (`/proof/<slug>?step=`) ->
  `submitStep` / `submitStepForm` (`features/proofs/actions.ts`) -> `outcomeHref` (`/outcome/success?c=<completion id>`,
  `/outcome/review?c=`, `/outcome/failed?step=&reason=`). Last step done: quest XP + points, prize ticket held
  (`/rewards/ticket?id=<ticket id>`), feed + inbox entries. Proof rules per type live in `lib/engine.ts` `verify`.
  With `DEMO_HINTS=1` a proof may carry `demo: "pass" | "review" | "fail"` to force the outcome (show it as a small
  `.sq-demo` helper under the real control, never instead of it).
- Shop: `/shop/item?id=<reward id>` -> `spend_points` + `issue_ticket(..., "shop")`.
- Crew: `/crew` stand code + PIN -> cookie -> `/crew/scan` reads the ticket QR (or typed code) -> `redeem_ticket`
  -> `/crew/valid` or `/crew/invalid`; stock drops; the live wall (`/wall`) updates through realtime on `feed`.
- Console (`/console/...`): Supabase Auth email + password, `requireStaff()`. Brand `/brand`, artist `/artist`.
- Seeded demo accounts (`npm run seed`; passwords come from `DEMO_PASSWORD` in `.env.local`): fan `ana@example.com`;
  staff `organizer@example.com`, `moderator@example.com`, `brand@example.com`, `artist@example.com`.
- Local check without typing credentials (development only): `curl -s -c JAR -b JAR -L
  "http://localhost:3000/api/dev/login?as=fan"` (or `organizer|moderator|brand|artist|crew`), then
  `curl -s -b JAR http://localhost:3000/today`.
