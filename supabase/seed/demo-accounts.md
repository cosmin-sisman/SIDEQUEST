# Demo accounts (written by `npm run seed`)

All of this is fictional demo data for the event Aurora (organiser Northlight Events).

## Fans (email + one-time code, no password)

| Email | Fan | Notes |
| --- | --- | --- |
| ana@example.com | Ana Ionescu | The demo fan. Silver, 2,180 XP, 640 points, streak 6. |
| ioana@example.com | Ioana Radu | Friend of Ana, Gold, holds a backstage tour ticket |
| vlad@example.com | Vlad Munteanu | Friend of Ana |
| matei@example.com | Matei Stoica | Friend of Ana, Gold, one photo in review |
| dan@example.com | Dan Petrescu | Friend of Ana, Bronze, one photo in review |
| ruxi@example.com | Ruxi Enache | Friend of Ana |
| elena@example.com | Elena Dumitru | Friend of Ana |
| bogdan@example.com | Bogdan Ilie | Platinum, top of the leaderboard |
| mara@example.com | Mara Georgescu | Gold |
| tudor@example.com | Tudor Pavel | Open fraud flag |
| irina@example.com | Irina Neagu | Open fraud flag |
| sorin@example.com | Sorin Voicu | Open fraud flag, with a reply |
| andrei@example.com | Andrei Constantin | Account on hold |

With `DEMO_HINTS=1` the verify screen shows the sign-in code (there is no mail server in the demo).

## Staff (email + password)

The password for every staff account is the value of `DEMO_PASSWORD` in `.env.local`. It is not written here.

| Email | Name | Role | Lands on |
| --- | --- | --- | --- |
| organizer@example.com | Radu Pop | owner, Northlight Events | /console |
| moderator@example.com | Tibi Rusu | moderator | /console/moderation |
| brand@example.com | Dana Marin | brand, Brisa | /brand |
| artist@example.com | Luna Vale | artist | /artist |

## Crew (stand code + PIN at /crew, no email)

| Stand code | PIN | Name | Role | Stand |
| --- | --- | --- | --- | --- |
| BRISA-1 | 4821 | Paul Enache | crew_lead | Brisa stand |
| NORD-1 | 7305 | Mara Stan | crew | Nord stand |
| LUMEN-1 | 1964 | Sorin Vasile | crew | Lumen |
| MAR-1 | 5270 | Ilinca Dobre | crew | Mar Cafe |
| AURORA-1 | 3618 | Tudor Iacob | crew | Prize desk |

## Tickets to try at the crew scanner

| Code | Fan | Prize | State |
| --- | --- | --- | --- |
| BRS-KLN | Ana | Brisa collectible can (shop) | held |
| MRC-QTX | Ana | A free espresso | held |
| LMN-TRV | Ioana | A backstage tour | held |
| TTE-BGA | Matei | Nord tote bag (shop) | held |
| NRD-FVE | Ana | 15% off at Nord | already redeemed |
| ESP-ELN | Elena | A free espresso | expired |

## Codes that pass a step (quest_steps.config, server side only)

| Quest | Step | Proof | Code |
| --- | --- | --- | --- |
| First through the gate | 1 | qr_scan | AURORA-GATE |
| The code on the receipt | 2 | hidden_code | MAR-5X2K |
| Brisa Sunset Sip | 1 | crew_scan | BRISA-SIP (or the stand code BRISA-1) |
| Brisa's secret recipe | 1 | qr_scan | BRISA-RECIPE |
| Brisa's secret recipe | 2 | hidden_code | CITRUS-7 |
| The light behind the stage | 1 | photo_clue | LUMEN-TUNNEL (or pick the place Lumen) |
| The light behind the stage | 2 | nfc_tap | LUMEN-POST |
| Road to Aurora | 4 | nfc_tap | AURORA-FRONT |
| Aurora stages | 1 to 6 | nfc_tap | AURORA-MAIN, AURORA-SMALL, AURORA-FOREST, AURORA-LAKE, AURORA-TENT, AURORA-DECK |
| Bring a friend for coffee | 2 | meet_someone | a friend's invite code, for example IOANA-77 |

Local check without typing credentials (development only):
`curl -s -c JAR -b JAR -L "http://localhost:3000/api/dev/login?as=fan"` (or `organizer`, `moderator`, `brand`, `artist`, `crew`).
