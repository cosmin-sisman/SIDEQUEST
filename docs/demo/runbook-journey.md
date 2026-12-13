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
| 2:15 | | Control room, **Where the crowd is**: **Fill** next to Main Stage, then **Simulate them walking** | Both phones say Main Stage is full and show quests where there is room. The panel says how many people have to move for it to reopen; after the walk the quests close by themselves |
| 2:30 | | Control room: **Launch the moment**, then **I'm in** on both phones (8 seconds), then **Big screen** | Every phone and the big screen turn the same slow colours, with a live count. On a real phone the flash turns on at the same second, if the fan left the box ticked |
| 3:05 | **After** | Mara's phone, scrolling | What Mara came for and what Mara leaves with. Pick how it felt: **Picked for you, from your road** changes under it, with the reason on each idea. Then **This one** on the next chapter |
| 3:30 | | Andrei: **People → Join** with Mara's crew code | The stranger from Saturday is in the crew for the next festival |
| 3:45 | | **Ostra** tab | New fans, and how many came from a song with no name |

## More to show, if a juror asks

| Do | What appears |
|---|---|
| **After**, nobody played before: **Give Mara a full weekend** | Songs, a crew, two check-ins and a new friend, made with the same steps a person taps. The ideas for after then stand on them |
| **After → What they are based on**: tap a fact, or **Not for me** on an idea | The ideas are ordered again at once, by a model that runs in the browser |
| **Quests → Ask for a quest**: tap an example or type ("my battery is almost empty") | The closest open quests by meaning, read by a model that runs in the browser |
| **Quests → Refill, do not rebuy**: take a photo of a cup or a bottle | A box around the object, how sure the AI is, and the points at once. Not sure? The photo goes to **Photos**, where a person decides |
| **Quests → With your phone** (Before): calendar, wallet pass, music | A real calendar file; the pass and the music account are shown, not connected |
| **Quests → In the city** (Before): **Open in maps** | The phone's own map app, with the way there |
| **Quests → Share the ride home** (Live), then **Shuttle QR** | People going the same way, the phone's ride app, and points for the shuttle |
| **Schedule** tab (Live): **+30 min** next to Nova Kairo, **Tell the fans**, **Write it for me**, **Send** | The text is ready, and you see how many people get it before you send. A banner on both phones; the bell keeps it |
| **Messages to fans**: write to **Everyone**, send, then **Stop sending** | A second yes for everyone. The sending stops on the way; what arrived stays |
| **Pulse** tab: **To fans**, ask. **Messages to fans**: **Approve and send** | A brand asks, the festival decides, and the fan sees who it is from |
| On a real phone: open the app as a fan, **Turn on notifications**, bell, **Send me a test**, lock the phone | A real phone notification after 5 seconds |
| **Pulse** tab (Live): **Boosts → Ask for it**. **Brands** tab: **Open**, **Approve** | The brand asks, the festival decides. Mara's "Show us your smoothie" now pays 2× |
| **Pulse** tab: the other tabs | Results, quests to ask for (by form or from an objective), the crowd at the stand, photos from fans who agreed, the brand's page, messages, its team |
| **Platform** tab → **Roles and permissions → Moderator**: untick Moderation, See. Then the **Photos** tab | The moderator's screen closes. The server refuses the call too, not only the menu |
| **Platform** tab → **Reports**: **Fans**, **Fan by fan**, **Behaviour**, **Festival** | Groups, hours, every quest, zone, artist and brand; each block says what it means and downloads as a table. Opening one fan leaves a line in the audit log |
| **Roles and permissions → Analyst**: tick **Report: fans, in groups**, See. Then sign in as Sonia | The report appears in Sonia's menu. Until then only the super admin has it |
| **Platform** tab → **Aurora 2027 → Open**: turn **People** off | Both phones lose that part at once; the **Audit log** says who did it |
| **Platform** tab → **Accounts**: **See what they see** next to Bea, with a reason | Irina looks at Bea's panel, read only, for 30 minutes, and the log keeps the reason |
| `/login`: **Create an account**, then the code from the demo mailbox | A fan with an email. Sign out, then come back with the password, a code, or a demo Google or Apple account |
| **Accounts → Invite someone**, **Open the demo mailbox**, **Open the link** | First time by the link: set up the account. From then on, a code by email |
| Click the name in a staff screen's header | Sign out, or sign in as any of the 14 demo people: their code lands in the demo mailbox |

The first search and the first photo need a few seconds and a connection: about 10 MB each, once.

## If something goes wrong

- The moment lasts 24 seconds. Missed it? Launch it again.
- A station code changes every few seconds. Refused? Type the new one.
- Only one phone asked to meet someone? After 12 seconds that fan gets a simulated mate, marked as simulated, with the code on screen.

## Say it honestly

- The songs are sounds synthesised in the app from each artist's genres, not recordings.
- The photo AI recognises the kind of object (a cup, a bottle), never a brand or a person. The photo is read on the phone.
- How full each zone is, the people walking, the ride companions, the wallet pass, the music account and the wristband payment are simulated, and the screens say so.
- Signing in is real logic: codes that expire, a lock after wrong passwords, sessions that end, hashes only. What stands in for something else is marked: emails land in the demo mailbox (`/mail`), and the Google and Apple accounts are invented. A real email provider and real Google and Apple keys are the owner's step.
- The reports count the simulated fans unless you pick **Real fans**; the hours and days of the simulated ones are simulated too. Groups under 10 people are left out, and the report says how many.
- The staff people are invented. Messages to fans do not leave by email or SMS either: both need a provider.
- Phone notifications show while the app is open behind another one. Reaching a closed app needs a push server, which the demo does not have; the app is ready to receive from one. On iPhone they need the app on the Home Screen. Tested in desktop Chrome, not yet on a physical phone.
- Of the festivals on the platform only Aurora runs; the others are marked as samples.
- The flash in "Light up the night" needs a phone whose browser lets a page use it. Where it does not, the screen lights up alone, and it says so.
- The quest search understands English; a few Romanian words (food, drinks, quiet) work too.
- The simulated crowd shows what the screens look like when full. Its numbers are not results.
- Artists, brands and festivals are invented.

With the API running (`VITE_API_MODE=http`) matching and the moment also work between separate phones; that path was tested over HTTP with two fans, not yet on physical phones. The `/demo` stage itself is mock mode only.
