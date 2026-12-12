# Demo runbook: the whole road (before, live, after)

One laptop, one browser tab, no server and no internet. Walked act by act in a headless Chrome on 2026-12-13.

Start: `pnpm --filter @sidequest/web dev`, then open `http://localhost:5174/demo` and press **Start the demo**. Two fan phones (Mara, Andrei) are on the left and the festival's own screens on the right. **Start again** (tap twice) resets everything between jurors.

The 60 fans around them are simulated and every staff screen says so. Mara, Andrei and everything tapped live are real events in the app.

## Four minutes

| Time | Act | Do | What appears |
|---|---|---|---|
| 0:00 | **Before** | Mara: **Start listening**, play, **I felt that** | Three songs with no names. Only then the name: **Ostra**. **Put it in my schedule** |
| 0:45 | | Mara: two more songs, then **People → Start a crew** | A crew of one, with a code |
| 1:05 | | Control room | What the crowd falls for before it knows the names |
| 1:20 | **Live** | Mara: "You chose this blind": Ostra is on stage now. Open **Forest Stage QR**, type its code in Mara's **Quests → Camera not working?** | +120 points |
| 1:50 | | Both phones: **People → Introduce me to someone** | They are matched on hip-hop, get a meeting place and a first question. Type Andrei's code on Mara's phone, then **Keep** on both |
| 2:30 | | Control room: **Launch the moment**, then **I'm in** on both phones (8 seconds), then **Big screen** | Every phone and the big screen turn the same slow colours, with a live count |
| 3:05 | **After** | Mara's phone, scrolling | What Mara came for and what Mara leaves with. Pick how it felt, then **This one** on the next chapter |
| 3:30 | | Andrei: **People → Join** with Mara's crew code | The stranger from Saturday is in the crew for the next festival |
| 3:45 | | **Ostra** tab | New fans, and how many came from a song with no name |

## If something goes wrong

- The moment lasts 24 seconds. Missed it? Launch it again.
- A station code changes every few seconds. Refused? Type the new one.
- Only one phone asked to meet someone? After 12 seconds that fan gets a simulated mate, marked as simulated, with the code on screen.

## Say it honestly

- The songs are sounds synthesised in the app from each artist's genres, not recordings.
- The simulated crowd shows what the screens look like when full. Its numbers are not results.
- Artists, brands and festivals are invented.

With the API running (`VITE_API_MODE=http`) matching and the moment also work between separate phones; that path was tested over HTTP with two fans, not yet on physical phones. The `/demo` stage itself is mock mode only.
