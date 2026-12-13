# Demo runbook (mock mode, one laptop)

> The newer demo, with the road before, live and after the festival, is in [runbook-journey.md](runbook-journey.md).

Written for the team at the table. The values come from a full headless run on 2026-12-12 on `development` @ `ecd37af`, with Pause on: all 16 steps passed, with no errors on any screen. Every screen answered a click in **under 0.6 s**, so the timings below are talking time, not waiting time.

> **Mock mode is one browser.** The festival lives in that browser's `localStorage`. Every window and tab of the same browser shares it; a phone or another laptop has its own empty festival. So the fan is a phone-sized window on the demo laptop. The QR on `/screen` points to `localhost:5174/join`, so it works only on this laptop.

## Setup (before the jurors arrive)

Run `pnpm --filter @sidequest/web dev`, then open `http://localhost:5174`. Use one browser with two windows side by side:

| Window | Tabs | Key (mock mode) |
|---|---|---|
| Left, wide | `/console` · `/campaigns` · `/station/st-pulse` · `/brand/pulse` | Console: any text, e.g. `demo`. Brand: `pulse`. Tablet: none. Each tab asks once: enter them now |
| Right, phone-sized (devtools device mode, 390 px) | the fan: `/join` | none |

1. `/screen` → **Reset demo** → **Tap again to reset**. Every tab reloads. The clock is back to **Sat 21:20 and already paused**: the console card reads **Paused · Sat 21:20**. Fans and codes are gone, and staff keys stay.
2. Nothing to do for the clock: Reset freezes it at exactly 21:20:00, so the plan stays exactly as below and Ostra reads **1 min to spare**. If someone sets the speed to 1× again, Console → Festival clock → **Pause** freezes it again, but seconds lost before the Pause can turn Ostra's 1 into 0. In that case reset again.

## The 3-minute version (pre-judging: 3 min demo, then 2 min of questions)

| Time | Where | Action | What appears (measured) |
|---|---|---|---|
| 0:00–0:25 | Fan | Join: **Mara**, genres **hiphop** and **house**, artist **Nova Kairo**, 18+ and terms ticked, then **Enter the festival** | **Now**: "Hi, Mara · +0 · Where are you?" |
| 0:25–0:50 | Fan | **Food court** | Next set **Nova Kairo · Main Stage · 22:00**, "in 40 min · 4 min walk". **Top 3 now**: Smoothie at Pulse **+40 2×**, Be at Ostra's set **+120**, Taco at Taco Lab **+40 2×**. Each has its reasons ("2 min walk, in time for Nova Kairo (22:00)", "2× points: quiet zone right now", "Your kind of music: hiphop") and its minutes to spare before Nova Kairo: Smoothie **19 min to spare**, Ostra **1 min to spare** (warning tone), Taco **14 min to spare** |
| 0:50–1:10 | Console | Zone density → **Food trucks → Fill** | Console: **Full · 95% · 1140 of 1200 people**. Fan, no reload (0.4 s): Taco moves to **Paused**, "Full now · back when it clears", and Volta **+30 2×** takes its place |
| 1:10–1:45 | `/campaigns`, then fan | Smoothie at Pulse → Max people **3** → **Save** → **Send notifications** | Fan: **"The festival invites you · Smoothie at Pulse · +40 2× · 3 places left"** → **Start quest** → "Head to Pulse stand. Your place is held until 21:40." Console: Held 1 / Free 2, "1 wave sent" |
| 1:45–2:20 | Tablet, then fan, then tablet | Copy the tablet's **mock check-in link** into the **fan's window** (not a new tab: a new tab has no fan). Then **Get the code**, and type that code on the tablet | Fan: **+80 points · +40 2× · Total 80**, "Reward unlocked: Free smoothie", a 6-character code. Tablet: **"Free smoothie for Mara. Hand it over." · Stock left: 399** |
| 2:20–2:45 | `/brand/pulse` | Read the summary | "Smoothie at Pulse: Pulse Drinks asked for 3 people at the stand. We notified 1, 1 started, 1 arrived, from another zone. 1 check-in at the stand so far. Free smoothie: 1 claimed, 1 handed out, 399 left." |
| 2:45–3:00 | Console | Schedule → **Nova Kairo → +30 min** | Console **Sat 22:30–00:00**. Fan, no reload (0.3 s): **22:30 · in 70 min**. Say: *"Nova Kairo moves 30 minutes later: Ostra's slack goes from 1 to 31 minutes, so the fan no longer risks missing Nova Kairo."* Point at Ostra's chip on the fan: **1 min to spare** becomes **31 min to spare**, out of the warning tone. |

**What the 3-minute version cuts:**
- The jurors scanning the QR. In mock mode their phones would get their own festival.
- The funnel on `/campaigns`. The brand summary says the same numbers.
- The simulator.
- The two Figma screens.
- Pause: Reset already leaves the clock paused at 21:20.

Use them for the questions if asked.

**Fallbacks:**
- The link opens Join: it went to a new tab. Type the tablet's 6-character code in the fan's **Quests → Camera not working?**
- No next set: Mara isn't following Nova Kairo. Add her set under **Schedule**.
- Nothing updates on the fan: the windows are in different browsers.
- With the clock paused, "median minutes to the stand" reads 0. If a juror asks, say that time is stopped for the demo.

## The 4-minute version (the scenarios' full story)

The same steps, plus:
- **0:00:** the jurors scan the QR on `/screen` (only with the API, see the box above).
- **after Redeem:** the festival funnel on `/campaigns`: Notified 1 · Opened 1 · Started 1 · Arrived 1 · From another zone 1, and the button turns into **Stop notifications**.
- **3:50:** `/simulator` (organizer key again in a new tab, results in under 1 s). Without vs with notifications (c = 0.25):
  - stand visits **2,138 vs 4,033**;
  - zone-minutes over 85% between sets **65 vs 62**;
  - new fans for Ostra **0 vs 5**.
- Then the two Figma screens, presented as the plan, not the product.

If the brand panel or the simulator is not ready, follow scenario B13: put a limit on Scena Pădure and say "the festival decides how many people we send to a stage".

## After each rehearsal

**Reset demo** on `/screen`; it leaves the clock paused at Sat 21:20. There is no need to restart the server or clear the browser.
