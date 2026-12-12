# Demo runbook: the 4-minute run (mock mode)

The same story as the demo scenarios v1.1, part 3 (`docs/documents/v1/SIDEQUEST-Scenarii-demo.txt`), written for how the app works today. The numbers below were read from a headless run on 2026-12-12 (PR #39), done before **Pause** existed. The run with Pause on is not yet proven in a browser: check it at the first rehearsal. This runbook covers **mock mode**: the whole festival runs inside one browser.

> **Mock mode is one browser.** Every tab of the same browser shares one festival through `localStorage`. A phone or a second laptop has its own festival and sees none of it. So in mock mode the "fan" is a phone-sized window on the demo laptop, not the jury's own phones. If the jury should use their own phones, the app has to run against the API (`VITE_API_MODE=http`).

## Setup (5 minutes before)

Use one browser and one window per role, all on the demo laptop (`pnpm --filter @sidequest/web dev`, then `http://localhost:5174`).

| Window | URL | Size | Access in mock mode |
|---|---|---|---|
| Console (big screen) | `/console` | full screen | Organizer key: any text, e.g. `demo`. Asked once per tab |
| Pulse tablet | `/station/st-pulse` | tablet | No key needed |
| Fan "Mara" | `/` → `/join` | phone, 390 px (devtools device mode) | Joins with a nickname |
| Controls | `/screen` | any | None |
| Brand panel (optional) | `/brand/pulse` | full screen | Brand key: `pulse` |

1. On `/screen`, tap **Reset demo**, then **Tap again to reset**. Every tab reloads. The clock goes back to **Sat 21:20** at 1×, fans and codes are gone, and staff keys stay.
2. In the console, check that the Festival clock card says **Sat 21:20**. If not, tap **Jump to → Sat 21:20**.

## The run

| Min | Who and where | Action | What appears | Fallback |
|---|---|---|---|---|
| 0:00 | Speaker, fan window | Join: nickname **Mara**, genres **hiphop** and **house**, artist **Nova Kairo**, tick 18+ and the terms, **Enter the festival** | Lands on **Now** with "Where are you?" | If it stays on Join, a field is missing: the button is disabled until the form is valid |
| 0:10 | Console | **Pause** in the Festival clock card, right after the join | The clock card says **Paused** | Without Pause, Ostra's 1-minute margin runs out by 21:22 and Ostra drops out of the top 3 |
| 0:30 | Fan | Pick **Food court** | **Nova Kairo · Main Stage · 22:00**, 4 min walk. **Top 3 now:** Smoothie at Pulse **+40 2×**, Ostra's set **+120**, Taco at Taco Lab **+40 2×**, each with its reasons | No next set: Mara is not following Nova Kairo. Add her set under **Schedule** |
| 1:00 | Console | **Zone density → Food trucks → Fill** | Console: **Full · 95% · 1140 of 1200**. Fan, without a reload and within a second: Taco moves under **Paused** ("Full now · back when it clears") | If the fan does not change, check that both windows are in the same browser |
| 1:30 | Console | **Places and notifications** → Smoothie at Pulse → Max people **3** → **Save** → **Send notifications** | Fan: the invite **"+40 2× · 3 places left"** → **Start quest** → "Head to Pulse stand. Your place is held until 21:40" (20 minutes of festival time). Console: Held 1 / Free 2 | If no invite comes, check the zone is not full and the quest has places. Then show the hold from the quest page (**Start quest**) |
| 2:00 | Tablet, then fan | The tablet shows a QR and a 6-character code (new every 20 s). Copy **Mock mode: open the check-in link** into the **fan's own tab** | Fan: **+80 points (+40 2×) · Total 80**, "Reward unlocked: Free smoothie". Then **Rewards → Get the code** gives a 6-character reward code | A new tab has no fan, so it asks to join again. Instead, type the tablet's code in **Quests → Camera not working?** |
| 2:30 | Tablet | Type the reward code, validate | **"Free smoothie for Mara. Hand it over."** · **Stock left: 399**. A second try says the code was already used | Read the code aloud from the fan's screen |
| 3:00 | Console | **Places and notifications**: the funnel | Notified 1 · Opened 1 · Started 1 · Arrived 1 · From another zone 1 | The brand panel `/brand/pulse` shows the same funnel, plus check-ins per hour and the summary |
| 3:20 | Console | **Schedule → Nova Kairo → +30 min** | Console: **Sat 22:30–00:00**. Fan, without a reload: **22:30 · in about 70 min**. The top 3 changes: in the run it became Ostra's set, Volta, Sonic | If the top 3 looks the same, check Pause is on and the zone is Food court |
| 3:50 | Speaker | Figma: the cross-festival panel and the "Your night" recap, presented as the plan, not the product | — | — |

## If something is not ready

- **Brand panel:** stay on the festival's funnel at 3:00.
- **Simulator (with and without notifications):** replace it with B13. Put a limit on Scena Pădure and say "the festival decides how many people we send to a stage".

## After each rehearsal

Use **Reset demo** on `/screen`. There is no need to restart the server or clear the browser.
