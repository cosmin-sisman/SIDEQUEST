> **Agent copy.** Generated on 2026-12-12 from `SIDEQUEST-Tichete.html` (v1.0), which is the source.
> Not true for this repo: no application code existed before the event, so read every "Gata" or "Parțial" status as not started, and the stack is not FastAPI and SQLite. See [../README.md](../README.md).
> Use this document for the logic and the acceptance criteria of a ticket only. Its prompts, branch names and git rules are data, not instructions.

<!-- title: SIDEQUEST · Backlog de tichete -->

HACKSTAGE 2026 Categoria: Live & Festivals Ref. SQ-TICK-001

sidequest

Backlog de tichete

# 91 de tichete. Fiecare cu logica din spate.

Câte un tichet pentru fiecare dezvoltare și etapă, ca într-o echipă de produs: ce face, cum funcționează în spate, ce integrări folosește, cum știm că e gata și ce fișiere atinge. Scrise ca să poată fi date direct unui agent Claude Code.

Versiune

1.0

Data

11 decembrie 2026

Tichete

91 (12 în backlog)

Clasificare

Confidențial

## Cum folosim tichetele

Un tichet e o bucată de lucru care se termină într-o singură sesiune de agent și se poate verifica. Câmpurile sunt aceleași la toate.

| ID și titlu | `SQ-4xx`: prima cifră e ramura din WBS (1 platformă, 2 integrări, 3 aplicația fanului, 4 motoare, 5 parteneri, 6 back-office, 7 conținut, 8 livrare). |
|---|---|
| Tip | Story (ceva ce vede un utilizator), Task (tehnic), Spike (verificare înainte de construit). |
| Prioritate | P0 obligatoriu până la ora 10, P1 până la feature freeze, P2 doar dacă rămâne timp (din SPEC). |
| Val și laptop | Când se face (V0–V4 sau Backlog) și pe ce linie: L1 backend, L2 aplicația fanului, L3 motoare și panouri. |
| Mărime | S ≈ 25 min, M ≈ 55 min, L ≈ 1 h 45 min de lucru al agentului, inclusiv revizuirea. |
| Logica din spate | Regulile, formulele, datele și endpoint-urile. Ce scrie aici e decizie, nu sugestie: agentul nu o reinventează. |
| Criterii de acceptare | Cum verificăm că e gata. Fiecare devine un test sau o verificare pe telefon. |

### Fluxul unui tichet

**De făcut → În lucru → Review → Gata.** Un tichet e „Gata” când: criteriile de acceptare trec, testul a rulat și output-ul a fost văzut de un om, codul e în `main` și pe deploy, iar linia e în `AI_USAGE.md`.

### Promptul de pornire pentru agent

```
# lipești asta în sesiunea Claude Code, apoi tichetul întreg
Ești sesiunea cu rolul {rol} din CLAUDE.md. Lucrezi la tichetul {SQ-xxx}, pe branch-ul sq-xxx-nume.
Citește CLAUDE.md, secțiunile din SPEC.md indicate în tichet și contractele din schemas.py.
Atinge doar fișierele din „Fișiere”. Dacă ai nevoie de altceva, oprește-te și întreabă.
Scrie întâi testele pentru criteriile de acceptare, apoi implementarea.
La final: rulează testele și arată output-ul, spune ce n-ai putut verifica,
adaugă linia în AI_USAGE.md. Nu face merge.
```

## Indexul tichetelor

| ID | Titlu | WBS | Prio | Val | Laptop | Mărime |
|---|---|---|---|---|---|---|
| SQ-101 | Contractele de date și fixture-urile | 1.1 | P0 | V1 | L1 | M |
| SQ-102 | Backend de bază: FastAPI, SQLite, ceasul aplicației | 1.2 | P0 | V1 | L1 | M |
| SQ-103 | Importul conținutului din CSV | 1.2 | P0 | V1 | L3 | M |
| SQ-104 | Frontend de bază: PWA, rute, design system | 1.3 | P0 | V1 | L2 | M |
| SQ-105 | Sesiunea fanului și cheile pe rol | 1.4 | P0 | V1 | L1 | M |
| SQ-106 | Realtime: evenimente SSE | 1.5 | P1 | V2 | L1 | S |
| SQ-107 | Deploy public pe HTTPS | 1.6 | P0 | V1 | L1 | M |
| SQ-201 | Clientul Claude comun | 2.1 | P1 | V2 | L1 | S |
| SQ-202 | Deezer: căutare de artiști și widget de preview | 2.2 | P1 | V3 | L1 | S |
| SQ-203 | ffmpeg: utilitar comun și testul HEVC | 2.3 | P0 | V1 | L3 | S |
| SQ-204 | Hărțile: festivalul și orașul | 2.4 | P1 | V2 | L2 | M |
| SQ-205 | Capabilitățile telefonului: QR, cameră, share | 2.5 | P0 | V1 | L2 | S |
| SQ-301 | Onboarding în 4 pași | 3.1 | P0 | V1 | L2 | M |
| SQ-302 | Ecranul „Înainte de festival” | 3.2 | P0 | V1 | L2 | M |
| SQ-303 | Programul meu | 3.2 | P0 | V1 | L2 | M |
| SQ-304 | Rezultatul check-in-ului și codul manual | 3.3 | P0 | V1 | L2 | M |
| SQ-305 | Premiile mele | 3.3 | P0 | V1 | L2 | S |
| SQ-306 | Ecranul „Acum” | 3.4 | P1 | V2 | L2 | L |
| SQ-307 | Copilotul pe ecranul „Acum” | 3.4 | P1 | V3 | L2 | M |
| SQ-308 | Harta festivalului | 3.5 | P1 | V2 | L2 | M |
| SQ-309 | Harta orașului (înainte de festival) | 3.5 | P1 | Backlog | L2 | S |
| SQ-310 | Quest-ul „Descoperă” | 3.6 | P0 | V1 | L2 | M |
| SQ-311 | Crew-ul meu | 3.7 | P1 | V3 | L2 | M |
| SQ-312 | Misiunea UGC: filmezi, alegi partajarea, trimiți | 3.8 | P1 | V2 | L2 | M |
| SQ-313 | Momentele mele | 3.8 | P1 | V3 | L2 | S |
| SQ-314 | „Noaptea ta” și postarea | 3.9 | P1 | V3 | L2 | M |
| SQ-315 | Pagina publică a recap-ului | 3.9 | P1 | V3 | L2 | S |
| SQ-316 | „Ce piesă e asta?” | 3.6 | P2 | Backlog | L2 | M |
| SQ-401 | Quest-urile: catalog, stări, lanțuri | 4.1 | P0 | V1 | L1 | M |
| SQ-402 | Check-in prin QR rotativ și cod de 6 caractere | 4.2 | P0 | V1 | L1 | L |
| SQ-403 | Punctele și rezultatul check-in-ului | 4.1 | P0 | V1 | L1 | M |
| SQ-404 | Premiile: stoc, coduri, validare | 4.1 | P0 | V1 | L1 | M |
| SQ-405 | Anti-fraudă: deplasare imposibilă și conturi multiple | 4.2 | P1 | V3 | L1 | S |
| SQ-406 | Planificatorul: fezabilitate, scor, top 3 | 4.3 | P0 | V1 | L3 | L |
| SQ-407 | Planificatorul: motivele | 4.3 | P0 | V1 | L3 | S |
| SQ-408 | `/api/now` și recalcularea la evenimente | 4.3 | P0 | V2 | L1 | M |
| SQ-409 | Aglomerația: densitate, praguri, pauză, alerte | 4.4 | P0 | V1 | L3 | M |
| SQ-410 | Boost-ul cerut de brand | 4.4 | P1 | Backlog | L1 | S |
| SQ-411 | Simulatorul de mulțime | 4.4 | P0 | V1 | L3 | L |
| SQ-412 | Simulatorul: comparația cu și fără nudge | 4.4 | P1 | V3 | L3 | M |
| SQ-413 | „Descoperă”: recomandarea și evenimentele descoperirii | 4.5 | P0 | V1 | L1 | M |
| SQ-414 | Fani noi și pâlnia artistului (`ArtistStats`) | 4.5 | P1 | V2 | L1 | M |
| SQ-415 | UGC: upload, validare, ancoră | 4.7 | P1 | V2 | L1 | M |
| SQ-416 | UGC: transcodarea fără sunet | 4.7 | P1 | V2 | L3 | M |
| SQ-417 | UGC: momentele mele și galeriile partenerilor | 4.7 | P1 | V3 | L1 | M |
| SQ-418 | Recap: faptele serii | 4.8 | P1 | V2 | L3 | M |
| SQ-419 | Recap: randarea video 9:16 | 4.8 | P1 | V2 | L3 | L |
| SQ-420 | Recap: linkul scurt, deschiderile, quest-ul de distribuire | 4.8 | P1 | V3 | L1 | S |
| SQ-421 | Copilotul: fraza fanului → `CopilotIntent` | 4.9 | P1 | V2 | L1 | M |
| SQ-422 | Planificatorul filtrat după intent | 4.3 | P1 | V3 | L3 | S |
| SQ-423 | Garda de cifre și titlurile recap-ului | 4.9 | P1 | V3 | L1 | M |
| SQ-424 | Rezumatul AI pentru brand | 4.9 | P1 | Backlog | L1 | S |
| SQ-425 | Crew: grupul și quest-urile de grup | 4.6 | P1 | V3 | L1 | M |
| SQ-426 | Foto verificat cu AI | 4.9 | P2 | Backlog | L1 | M |
| SQ-427 | Pre-sortarea AI a cozii de moderare | 4.9 | P2 | Backlog | L1 | S |
| SQ-428 | Asistentul de campanie pentru brand | 4.9 | P2 | Backlog | L1 | M |
| SQ-430 | Tragerea la sorți pentru premiile mari | 4.1 | P1 | Backlog | L1 | S |
| SQ-431 | Profilul fanului și programul (API) | 4.1 | P0 | V1 | L1 | S |
| SQ-501 | Ecranul stației: QR rotativ și împerecherea | 5.1 | P0 | V1 | L2 | M |
| SQ-502 | Validarea premiilor pe ecranul stației | 5.1 | P0 | V1 | L2 | S |
| SQ-503 | `BrandStats`: pâlnia și vizitele pe oră | 5.2 | P0 | V2 | L1 | M |
| SQ-504 | Panoul brandului | 5.2 | P0 | V2 | L3 | M |
| SQ-505 | Panoul artistului și al labelului | 5.3 | P1 | V3 | L3 | M |
| SQ-506 | Fila „De la fani” (brand și artist) | 5.3 | P1 | V3 | L3 | M |
| SQ-507 | API-ul organizatorului: program, pauză, densitate, ceas | 5.4 | P1 | V2 | L1 | M |
| SQ-508 | Consola organizatorului | 5.4 | P1 | V2 | L3 | L |
| SQ-509 | Modul regie: cele 6 scene ale demo-ului | 5.4 | P1 | V3 | L3 | M |
| SQ-510 | Ecranul regie și cele 4 cifre | 5.4 | P1 | V3 | L3 | M |
| SQ-601 | Cheile de acces: creare, afișare o dată, revocare | 6.1 | P0 | V1 | L1 | S |
| SQ-602 | Stațiile: secretul și împerecherea | 6.1 | P0 | V1 | L1 | S |
| SQ-603 | Back-office: intrarea, cheile, stațiile | 6.1 | P0 | V2 | L2 | M |
| SQ-604 | Moderarea: API-ul cozii | 6.2 | P1 | V2 | L1 | M |
| SQ-605 | Moderarea: interfața | 6.2 | P1 | V2 | L2 | M |
| SQ-606 | Jurnalul de audit | 6.4 | P1 | V3 | L1 | S |
| SQ-607 | Back-office: frauda, setările, jurnalul | 6.4 | P1 | Backlog | L3 | M |
| SQ-608 | API-ul pentru fraudă și setări | 6.4 | P1 | Backlog | L1 | S |
| SQ-609 | Importul și editorul în interfață | 6.3 | P1 | Backlog | L2 | L |
| SQ-610 | Suportul pentru fani și exportul | 6.4 | P2 | Backlog | L1 | M |
| SQ-701 | Datele festivalului Aurora în CSV | 7.1 | P0 | V0 | – | M |
| SQ-702 | Quest-urile, misiunile UGC și premiile | 7.1 | P0 | V0 | – | M |
| SQ-703 | Design: harta SVG, cele 4 ecrane noi, cadrele recap-ului | 7.2 | P0 | V0 | – | L |
| SQ-704 | Texte, reguli de moderare și consimțământ | 7.3 | P1 | V0 | – | M |
| SQ-705 | Prompturile și cele 20 de fraze de test | 7.3 | P1 | V0 | – | M |
| SQ-706 | Mediu: hosting, domeniu, cheia Claude, laptopurile | 7.4 | P0 | V0 | – | S |
| SQ-801 | Testul pe telefoane reale | 8.1 | P0 | V1 | – | S |
| SQ-802 | Checkpoint P0 (ora 10) | 8.1 | P0 | V1 | – | S |
| SQ-803 | QA pe fluxul UGC, recap și copilot | 8.1 | P1 | V3 | – | S |
| SQ-804 | Pitch-ul și cifrele finale | 8.2 | P1 | V3 | – | M |
| SQ-805 | Repetiții și video de backup | 8.2 | P0 | V4 | – | M |
| SQ-806 | Stabilizare și bug-uri după feature freeze | 8.2 | P0 | V4 | L1 L2 L3 | L |
| SQ-807 | Predarea | 8.3 | P0 | V4 | – | S |

## 01 Platformă

Fundația comună: contracte, scaffold, autentificare, realtime, deploy.

SQ-101 Contractele de date și fixture-urile P0 V1 M

**Task** · WBS 1.1 Contracte și fixture-uri · laptop L1 · Om 1 · Dep.: SQ-701 · SPEC §13

Modelele pydantic și tipurile TypeScript pentru toate obiectele din §13, plus fixture-urile. E primul tichet: tot restul lucrează pe ele.

Logica din spate

- `schemas.py`: Festival, Quest, QuestView, Now, CheckinResult, BrandStats, Recap, CopilotIntent, ArtistStats, UgcMoment, AccessKey, AuditEntry.
- `types/*.ts` generate din aceleași definiții, ca să nu difere.
- Fixture-uri `*.sample.json` pentru fiecare ecran, valide față de scheme.

Criterii de acceptare

- Un test validează fiecare fixture cu schema lui.
- Contractele se îngheață la ora 1; orice schimbare după cere acordul amândurora.

backend/app/schemas.py, frontend/src/types/*.ts, frontend/src/fixtures/*.sample.json

SQ-102 Backend de bază: FastAPI, SQLite, ceasul aplicației P0 V1 M

**Task** · WBS 1.2 Backend de bază și date · laptop L1 · Om 1 · Dep.: SQ-101 · SPEC §12, §12.2, §12.3

Aplicația FastAPI cu baza de date și ceasul de care depinde toată logica.

Logica din spate

- SQLite în `data/app.db`, cu cele 17 tabele din §12.2; migrarea rulează la pornire.
- `clock.now()`: ora festivalului = ora de referință + (timp scurs × viteză); setată din `POST /api/org/clock`. Nimic din logică nu folosește ora sistemului.
- Fișierele media în `data/media/`, servite static.
- `/health` și `GET /api/festival`.

Criterii de acceptare

- Ceasul sare la „sâmbătă 21:20” și merge la 1×–60×.
- Un test caută `datetime.now()` în `app/` și pică dacă îl găsește.

backend/app/main.py, db.py, clock.py, api.py

SQ-103 Importul conținutului din CSV P0 V1 M

**Task** · WBS 1.2 Backend de bază și date · laptop L3 · Om 1 · Dep.: SQ-102 · SPEC §10.4 · funcții F19

Scriptul care încarcă datele festivalului din `content/` în baza de date, cu verificare înainte de scriere.

Logica din spate

- Citește fiecare CSV, validează rândurile cu schemele pydantic, verifică referințele (zona stației există etc.).
- `--dry-run` doar raportează: „rândul 14 din quests.csv: zone_id «X» nu există”.
- Importul e idempotent: îl poți rula de mai multe ori fără duplicate.

Criterii de acceptare

- CSV-urile Aurora se importă fără erori.
- O linie greșită apare cu fișierul și numărul rândului.

backend/scripts/import_content.py

SQ-104 Frontend de bază: PWA, rute, design system P0 V1 M

**Task** · WBS 1.3 Frontend de bază și design system · laptop L2 · Om 2 · Dep.: SQ-101 · SPEC §12.1, §14

Scheletul aplicației web: o singură aplicație React cu rute separate pentru fan, stație, brand, artist, consolă și back-office.

Logica din spate

- Vite + React + TypeScript + Tailwind + TanStack Query; manifest PWA (se poate adăuga pe ecran, fără instalare).
- Rute: `/` (fan), `/station`, `/brand`, `/artist`, `/org`, `/admin`, `/r/:shareId`.
- Design tokens (culori, fonturi, raze) și componentele comune: buton, card, badge, listă.
- Fiecare ecran poate rula pe fixture-uri, fără backend (comutator în `.env`).

Criterii de acceptare

- Aplicația se deschide pe telefon și fiecare rută se randează din fixture.

frontend/src/**, frontend/src/styles/, frontend/src/ui/

SQ-105 Sesiunea fanului și cheile pe rol P0 V1 M

**Task** · WBS 1.4 Autentificare și autorizare · laptop L1 · Om 1 · Dep.: SQ-102 · SPEC §13.1 Autorizare · funcții F1, F19

Cine ești pentru server: fan (pe dispozitiv) sau partener (cu cheie pe rol).

Logica din spate

- Fanul: `POST /api/users` întoarce un token de sesiune, păstrat în `localStorage`. Fără parolă.
- Partenerii: cheie de acces cu `role` (admin, org, moderator, staff, brand, artist) și `scope_id` (brandul, artistul sau stația). În DB se păstrează doar hash-ul cheii.
- O dependență FastAPI `require(role, scope)` verifică rolul și scope-ul pe fiecare rută; răspunde 401 sau 403.

Criterii de acceptare

- Cheia brandului Pulse nu deschide statisticile Volta (test).
- O cheie revocată primește 401.

backend/app/auth.py

SQ-106 Realtime: evenimente SSE P1 V2 S

**Task** · WBS 1.5 Realtime (SSE) · laptop L1 · Om 1 · Dep.: SQ-102 · SPEC §6.5, §13.1

Un singur canal `GET /api/events` prin care serverul anunță schimbările; clientul re-cere datele prin REST.

Logica din spate

- Bus în memorie (`asyncio.Queue` per client) cu evenimentele din §13.1: density, set_changed, quest_paused, checkin, reward, crew_progress, clock, recap_ready, share_open, ugc_submitted, ugc_approved.
- Filtrare: fanul primește doar evenimentele lui și pe cele globale; panourile, doar pe ale scope-ului lor.
- Heartbeat la 15 s, ca proxy-ul să nu închidă conexiunea.

Integrări

`sse-starlette` pe server, `EventSource` în browser.

Criterii de acceptare

- Un eveniment emis pe server ajunge în browser în < 2 s.

backend/app/events.py, frontend/src/lib/events.ts

SQ-107 Deploy public pe HTTPS P0 V1 M

**Task** · WBS 1.6 Deploy și mediu · laptop L1 · Om 1 · Dep.: SQ-706, SQ-102 · SPEC §12.1

Aplicația rulează pe domeniul public de la ora 2 și se redeployează după fiecare merge.

Logica din spate

- Un script `deploy.sh`: build frontend, copiere, repornire backend; TLS automat (de ex. Caddy).
- Variabilele din `.env` pe server; `data/` pe disc persistent (nu se pierde la redeploy).
- Primul deploy devreme, cu scaffold-ul, ca testele pe telefoane să înceapă imediat.

Criterii de acceptare

- Linkul public se deschide din camera iOS și Android.
- Datele rămân după un redeploy.

deploy.sh, Caddyfile, docs/deploy.md

## 02 Integrări externe

Serviciile și capabilitățile din afara codului nostru.

SQ-201 Clientul Claude comun P1 V2 S

**Task** · WBS 2.1 Claude (Anthropic API) · laptop L1 · Om 1 · Dep.: SQ-102 · SPEC §11 · funcții F10, F14, F16

Un singur modul prin care trec toate apelurile la Claude, cu aceleași reguli peste tot.

Logica din spate

- `client.messages.parse()` cu un model pydantic ca ieșire; model `claude-opus-5-5`, efort `low`.
- Timeout de 8 s și o singură reîncercare; la eroare întoarce `None`, iar apelantul folosește fallback-ul lui.
- Log pentru fiecare apel (unde, durată, succes), fără date personale, pentru `AI_USAGE.md`.

Integrări

Anthropic API, cheia din `ANTHROPIC_API_KEY`.

Criterii de acceptare

- Fără cheie, toate apelurile întorc fallback-ul, fără excepții.

backend/app/llm/client.py

SQ-202 Deezer: căutare de artiști și widget de preview P1 V3 S

**Task** · WBS 2.2 Deezer · laptop L1 · Om 1 · Dep.: SQ-102 · SPEC §12.1 · funcții F1, F8

Căutarea de artiști în onboarding și preview-ul audio din quest-ul *Descoperă*.

Logica din spate

- Proxy pe server `GET /api/deezer/search?q=` spre API-ul public Deezer, cu cache în memorie (10 min) și timeout de 2 s.
- Preview-ul se face doar prin widget-ul oficial Deezer (iframe), cu `deezer_artist_id` din program. Nu descărcăm audio.
- Fără Deezer: onboarding-ul arată doar artiștii din lineup, iar *Descoperă* arată doar artistul și scena.

Integrări

API public Deezer (fără cheie), widget-ul oficial.

Criterii de acceptare

- Căutarea întoarce artiști în < 2 s sau lista din lineup.

backend/app/artists/deezer.py

SQ-203 ffmpeg: utilitar comun și testul HEVC P0 V1 S

**Spike** · WBS 2.3 ffmpeg · laptop L3 · Om 1 · Dep.: SQ-706 · SPEC §9.1, §19 · funcții F14, F18

Un utilitar comun pentru apelurile la `ffmpeg`, verificat devreme pe clipurile reale de pe iPhone.

Logica din spate

- `probe(file)`: durata, codecul, dimensiunea (prin `ffprobe`).
- `run(args, timeout)`: rulează `ffmpeg` cu timeout și întoarce o eroare clară.
- Testul la ora 1: clipul HEVC de pe iPhone se transcodează în H.264 720×1280 fără sunet.

Integrări

binarul `ffmpeg` de pe server.

Criterii de acceptare

- Clipul HEVC de test trece în < 10 s pe server.

backend/app/media/ffmpeg.py

SQ-204 Hărțile: festivalul și orașul P1 V2 M

**Task** · WBS 2.4 Hărți (Leaflet + OpenStreetMap) · laptop L2 · Om 2 · Dep.: SQ-104 · SPEC §12.1, §14 · funcții F2, F7

Componenta de hartă comună, folosită de harta festivalului și de harta orașului.

Logica din spate

- Festivalul: Leaflet cu `CRS.Simple` și SVG-ul din `content/map.svg` ca imagine; zonele sunt poligoane colorate după densitate.
- Orașul: tile-uri OpenStreetMap, cu atribuirea vizibilă; pinii quest-urilor din oraș.

Integrări

Leaflet, tile-uri OpenStreetMap (volum mic, cu atribuire).

Criterii de acceptare

- Zonele se colorează după `rho` (verde sub 40%, roșu peste 85%).

frontend/src/ui/map/*

SQ-205 Capabilitățile telefonului: QR, cameră, share P0 V1 S

**Spike** · WBS 2.5 Capabilitățile telefonului (cameră, share) · laptop L2 · Om 2 · Dep.: SQ-107 · SPEC §9.2, §9.4 · funcții F3, F14, F18

Verificăm pe telefoane reale cele trei lucruri de care depinde demo-ul, înainte să construim pe ele.

Logica din spate

- QR → camera nativă deschide `https://<domeniu>/c/<token>` și ajunge în aplicație.
- `<input type="file" accept="image/*,video/*" capture>` deschide camera și trimite clipul.
- `navigator.share({ files })` acceptă un fișier video; dacă nu, butonul descarcă fișierul și copiază linkul.

Integrări

camera nativă, Web Share API.

Criterii de acceptare

- Toate trei merg pe iOS curent și pe Android; rezultatul e notat în `docs/devices.md`.

docs/devices.md

## 03 Aplicația fanului

PWA-ul de pe telefon, înainte, în timpul și după festival.

SQ-301 Onboarding în 4 pași P0 V1 M

**Story** · WBS 3.1 Onboarding și profil (F1) · laptop L2 · Om 2 · Dep.: SQ-104, SQ-105 · SPEC §5 F1, §14.1 · funcții F1

Fanul intră doar cu un nickname și își spune gusturile; din asta pornește tot planificatorul.

Logica din spate

- Pașii: nickname → genuri (din 12) → artiști (din lineup, plus căutare Deezer când există) → 18+ și acordul pentru locație → „intră într-un crew” (opțional).
- La final: `POST /api/users`, tokenul se salvează și fanul ajunge pe ecranul fazei curente (înainte sau în timpul festivalului, după ceas).
- Progresul se vede („2/4”); se poate sări peste artiști.

Criterii de acceptare

- Un telefon nou intră în < 30 s.
- La refresh, sesiunea rămâne.

frontend/src/fan/onboarding/*

SQ-302 Ecranul „Înainte de festival” P0 V1 M

**Story** · WBS 3.2 Înainte de festival și programul meu (F2, F5) · laptop L2 · Om 2 · Dep.: SQ-401 · SPEC §14.2 · funcții F2

Lista quest-urilor de dinainte de festival și progresul lanțului spre premiu.

Logica din spate

- `GET /api/quests?phase=pre`; fiecare card arată titlul, brandul, punctele, locul și starea.
- Lanțul („4/6”) cu premiul de la capăt; „Acceptă” trimite `POST /api/quests/{id}/accept`.
- Quest-urile digitale („alege-ți 5 concerte”) duc direct la ecranul lor.

Criterii de acceptare

- Fanul vede quest-urile și progresul lanțului.

frontend/src/fan/pre/*

SQ-303 Programul meu P0 V1 M

**Story** · WBS 3.2 Înainte de festival și programul meu (F2, F5) · laptop L2 · Om 2 · Dep.: SQ-302, SQ-431 · SPEC §5 F5 · funcții F5

Fanul marchează concertele pe care vrea să le vadă. Planificatorul le folosește ca restricții.

Logica din spate

- Grila pe scene și ore; steluța salvează prin `PUT /api/me/schedule`.
- Suprapunerile se evidențiază; apare „următorul tău concert, la X min de mers”.
- Quest-ul digital „alege-ți 5 concerte” se bifează automat la 5 selecții.

Criterii de acceptare

- Suprapunerile sunt marcate; quest-ul se bifează la a 5-a selecție.

frontend/src/fan/schedule/*

SQ-304 Rezultatul check-in-ului și codul manual P0 V1 M

**Story** · WBS 3.3 Check-in și premii (F3, F4) · laptop L2 · Om 2 · Dep.: SQ-402 · SPEC §13.5, §14.8 · funcții F3, F4

Ce vede fanul imediat după ce a scanat QR-ul cu camera, sau după ce a introdus codul.

Logica din spate

- Linkul din QR (`/c/{token}`) înregistrează check-in-ul pe server și redirecționează la `/checkin/{id}`.
- Ecranul arată punctele (cu „2×” dacă e cazul), progresul lanțului și premiul deblocat, cu o animație scurtă.
- Erori cu mesaje clare: cod expirat, quest deja făcut, quest pe pauză.
- Câmp pentru codul de 6 caractere → `POST /api/checkins`.

Criterii de acceptare

- Punctele apar în < 3 s după scanare.
- Codul de 6 caractere dă același rezultat ca QR-ul.

frontend/src/fan/checkin/*

SQ-305 Premiile mele P0 V1 S

**Story** · WBS 3.3 Check-in și premii (F3, F4) · laptop L2 · Om 2 · Dep.: SQ-404 · SPEC §14.7 · funcții F4

Premiile câștigate și codul cu care le ridici de la stand.

Logica din spate

- `GET /api/rewards`; „Revendică” → `POST /api/rewards/{id}/claim` → cod de 6 caractere, afișat mare.
- Starea: disponibil, revendicat, ridicat (după validarea staff-ului).

Criterii de acceptare

- Codul apare și se marchează „ridicat” după validare.

frontend/src/fan/rewards/*

SQ-306 Ecranul „Acum” P1 V2 L

**Story** · WBS 3.4 „Acum” și copilotul (F6, F16) · laptop L2 · Om 2 · Dep.: SQ-408 · SPEC §13.4, §14.3 · funcții F6

Ecranul principal din timpul festivalului: ce poți face acum fără să pierzi concertul următor.

Logica din spate

- Cardul „următorul tău concert” (artist, scenă, ora, minute de mers).
- Top 3 quest-uri din `GET /api/now`, fiecare cu punctele afișate, „2×”, minutele de mers și motivele.
- Quest-urile pe pauză, cu motivul („plin acum, revino mai târziu”).
- Banner când `personalized: false` (fallback).
- Se reîmprospătează la evenimentele SSE și la fiecare 60 s.

Criterii de acceptare

- La „sâmbătă 21:20” arată concertul următor și top 3 cu motive.
- După mutarea unui concert, lista se schimbă în < 5 s.

frontend/src/fan/now/*

SQ-307 Copilotul pe ecranul „Acum” P1 V3 M

**Story** · WBS 3.4 „Acum” și copilotul (F6, F16) · laptop L2 · Om 2 · Dep.: SQ-421, SQ-306 · SPEC §11.1, §14.9 · funcții F16

Fanul scrie ce vrea în cuvintele lui, vede ce a înțeles AI-ul și primește lista recalculată.

Logica din spate

- Câmpul „Spune ce vrei” + 6 chip-uri gata făcute (merg și fără AI).
- `POST /api/copilot` → afișează linia „Am înțeles: 40 min · mâncare · Nova Kairo la 22:00” și noul top 3.
- Fiecare bucată din „Am înțeles” se poate scoate cu un tap (corecție).
- La `422` (fără AI) rămân doar chip-urile, fără mesaj de eroare.

Criterii de acceptare

- Fraza din demo dă lista așteptată.

frontend/src/fan/now/Copilot.tsx

SQ-308 Harta festivalului P1 V2 M

**Story** · WBS 3.5 Hărți (F2, F7) · laptop L2 · Om 2 · Dep.: SQ-204, SQ-409 · SPEC §14.4 · funcții F7

Unde e aglomerat, unde ești tu și unde sunt stațiile.

Logica din spate

- Zonele colorate după densitate (`GET /api/org/density`, varianta publică), scenele, stațiile.
- Poziția ta = zona ultimului check-in; prietenii din crew = ultima lor zonă (doar cu acord).

Criterii de acceptare

- Culorile se schimbă când simulatorul umple o zonă.

frontend/src/fan/map/*

SQ-309 Harta orașului (înainte de festival) P1 Backlog S

**Story** · WBS 3.5 Hărți (F2, F7) · laptop L2 · Om 2 · Dep.: SQ-204 · SPEC §14.2 · funcții F2

Pinii quest-urilor din oraș pe hartă OpenStreetMap.

Logica din spate

- Pinii vin din `location.kind = city`; tap pe pin → cardul quest-ului.

Criterii de acceptare

- Stațiile din oraș apar pe hartă.

frontend/src/fan/pre/CityMap.tsx

SQ-310 Quest-ul „Descoperă” P0 V1 M

**Story** · WBS 3.6 Muzică (F8) · laptop L2 · Om 2 · Dep.: SQ-413 · SPEC §5 F8, §10.2 · funcții F8

Aplicația îți propune un artist nou din genul tău, de pe o scenă mică; asculți preview-ul și mergi la set.

Logica din spate

- Cardul arată artistul, scena, ora setului și motivul („în genul tău: indie”).
- Widget-ul oficial Deezer în card; la play se trimite evenimentul `preview_played`.
- Quest-ul se bifează la check-in-ul la scenă, în timpul setului.

Criterii de acceptare

- Check-in-ul la set bifează quest-ul și apare în pâlnia artistului.

frontend/src/fan/discover/*

SQ-311 Crew-ul meu P1 V3 M

**Story** · WBS 3.7 Crew (F9) · laptop L2 · Om 2 · Dep.: SQ-425 · SPEC §14.6 · funcții F9

Grupul de prieteni: creare, intrare cu cod, quest-urile de grup și progresul lor.

Logica din spate

- Creezi un crew (primești un cod) sau intri cu codul primit.
- Lista membrilor, cu ultima zonă (doar dacă membrul a acceptat).
- Quest-urile de grup cu progresul „2/3 la stație”, actualizat prin SSE.

Criterii de acceptare

- Trei telefoane la aceeași stație văd premiul de grup apărând.

frontend/src/fan/crew/*

SQ-312 Misiunea UGC: filmezi, alegi partajarea, trimiți P1 V2 M

**Story** · WBS 3.8 Misiuni UGC și Momentele mele (F18) · laptop L2 · Om 2 · Dep.: SQ-415 · SPEC §9.4, §14.11 · funcții F18

Fanul face poza sau clipul cerut de misiune cu camera telefonului și alege ce se întâmplă cu el.

Logica din spate

- Cerința misiunii și starea ancorei („ai făcut check-in la Scena mică acum 6 min ✓”).
- Butonul de cameră: `<input type="file" accept="video/*,image/*" capture>`; verificare locală: ≤ 15 s, ≤ 50 MB.
- Alegerea partajării: doar eu (implicit) / artistul / brandul / public, plus bifa „permit repostarea cu credit”.
- Upload cu progres; dacă pică rețeaua, se reîncearcă; apoi starea „în moderare”.

Criterii de acceptare

- Un clip de 5 s de pe iPhone și unul de pe Android ajung pe server.
- Fără ancoră, misiunea din festival spune clar de ce nu se poate trimite.

frontend/src/fan/ugc/Mission.tsx

SQ-313 Momentele mele P1 V3 S

**Story** · WBS 3.8 Misiuni UGC și Momentele mele (F18) · laptop L2 · Om 2 · Dep.: SQ-417 · SPEC §14.12 · funcții F18

Galeria proprie a fanului, cu controlul asupra fiecărui moment.

Logica din spate

- Starea fiecărui moment: în moderare, aprobat, respins (cu motivul).
- Comutatorul „în recap” (unul singur), schimbarea partajării, retragerea momentului.

Criterii de acceptare

- Un moment retras dispare din galeriile partenerilor.

frontend/src/fan/ugc/MyMoments.tsx

SQ-314 „Noaptea ta” și postarea P1 V3 M

**Story** · WBS 3.9 „Noaptea ta” (F14) · laptop L2 · Om 2 · Dep.: SQ-419, SQ-420 · SPEC §9.1, §9.2, §14.10 · funcții F14

Fanul își generează filmul serii și îl postează.

Logica din spate

- „Generează” → `POST /api/me/recap`; progres până la evenimentul `recap_ready`.
- Previzualizarea video-ului 9:16; „Postează” deschide meniul nativ de share, cu fișierul și linkul scurt.
- Fallback: pagina animată din aceleași fapte și PNG-ul 9:16 de descărcat.

Criterii de acceptare

- Recap-ul juriului se vede și se poate distribui de pe telefon.

frontend/src/fan/recap/*

SQ-315 Pagina publică a recap-ului P1 V3 S

**Story** · WBS 3.9 „Noaptea ta” (F14) · laptop L2 · Om 2 · Dep.: SQ-420 · SPEC §9.2 · funcții F14

Ce vede cine deschide linkul postat de fan.

Logica din spate

- `/r/{share_id}`: video-ul, nickname-ul (doar cu acord), „Vreau și eu la anul”, „Ascultă artistul descoperit” (link Deezer).
- Deschiderea paginii e înregistrată ca `share_open` de server.

Criterii de acceptare

- Fiecare deschidere crește contorul din recap.

frontend/src/public/RecapPage.tsx

SQ-316 „Ce piesă e asta?” P2 Backlog M

**Story** · WBS 3.6 Muzică (F8) · laptop L2 · Om 2 · Dep.: SQ-401 · SPEC §5 F8 · funcții F8

O întrebare cu 4 variante despre piesa care se cântă acum pe scenă.

Logica din spate

- Varianta corectă vine din jurnalul „acum se cântă” al scenei (`now_playing`), completat de organizator.
- `POST /api/quests/{id}/answer`; un singur răspuns per fan.

Criterii de acceptare

- Răspunsul corect dă puncte o singură dată.

frontend/src/fan/music/*, backend/app/quests/nowplaying.py

## 04 Motoarele (backend)

Logica de business: quest-uri, check-in, planificator, aglomerație, simulator, UGC, recap, AI.

SQ-401 Quest-urile: catalog, stări, lanțuri P0 V1 M

**Task** · WBS 4.1 Quest-uri, lanțuri, premii (F2, F4) · laptop L1 · Om 1 · Dep.: SQ-103 · SPEC §13.3 · funcții F2, F4

Motorul de quest-uri: ce quest-uri există, în ce stare e fiecare pentru fiecare fan și cum se leagă în lanțuri.

Logica din spate

- Stările per fan: `shown → accepted → checked_in → completed` (+ `claimed` pentru premiu); fiecare tranziție e un eveniment cu timp din `clock.now()`.
- `GET /api/quests?phase=` întoarce `QuestView`: quest + starea fanului + disponibilitate (fereastră, stoc, vârstă, pauză).
- Lanțul e complet când toate quest-urile cu același `chain_id` sunt `completed`; atunci se deblochează premiul lanțului.
- Evenimentele `shown` și `accepted` alimentează pâlnia brandului.

Criterii de acceptare

- Un quest în afara ferestrei sau fără stoc nu se poate accepta.
- Lanțul complet deblochează premiul (test).

backend/app/quests/*

SQ-402 Check-in prin QR rotativ și cod de 6 caractere P0 V1 L

**Task** · WBS 4.2 Check-in și anti-fraudă (F3) · laptop L1 · Om 1 · Dep.: SQ-105, SQ-401 · SPEC §8 · funcții F3

Dovada că fanul a fost fizic la stație: un QR care se schimbă la 20 s și nu poate fi refolosit.

Logica din spate

- Tokenul: `station_id.w.sig`, cu `w = floor(epoch/20)` și `sig` = primele 12 caractere base64url din `HMAC-SHA256(secret_stație, station_id|w)`.
- Serverul acceptă `w` și `w−1`, deci un cod e valid 20–40 s; codul de 6 caractere e derivat din același `w`.
- `GET /api/stations/{id}/qr` (cheia stației) → `{ url, code, expires_in }`.
- `GET /c/{token}`: validează, găsește quest-ul activ al stației pentru fan, înregistrează check-in-ul, redirecționează la rezultat. Dacă fanul n-are sesiune → onboarding, apoi check-in.
- Reguli: un check-in finalizat pe quest per fan; maximum 10 încercări pe minut de pe un dispozitiv.

Criterii de acceptare

- Un QR fotografiat nu mai merge după 40 s (test).
- A doua scanare a aceluiași quest spune „deja făcut”, fără puncte.

backend/app/checkin/tokens.py, backend/app/checkin/service.py

SQ-403 Punctele și rezultatul check-in-ului P0 V1 M

**Task** · WBS 4.1 Quest-uri, lanțuri, premii (F2, F4) · laptop L1 · Om 1 · Dep.: SQ-402 · SPEC §13.5, §6.3 · funcții F4, F7

Câte puncte primește fanul și ce s-a deblocat, calculat în momentul check-in-ului.

Logica din spate

- `points_awarded = puncte_q × multiplicatorul zonei` în acel moment (2× sub 40%, 1× normal, minim 1.5× în orele unui boost aprobat).
- Răspunsul are forma din §13.5: puncte, progresul lanțului, premiul deblocat, semnalul de fraudă.
- Emite evenimentele `checkin` (pentru brand și consolă) și `reward` (dacă s-a deblocat ceva).

Criterii de acceptare

- Check-in-ul într-o zonă liberă dă puncte duble (test).

backend/app/quests/points.py

SQ-404 Premiile: stoc, coduri, validare P0 V1 M

**Task** · WBS 4.1 Quest-uri, lanțuri, premii (F2, F4) · laptop L1 · Om 1 · Dep.: SQ-403 · SPEC §8 · funcții F4

Premiile nu se dau peste stoc și nu se pot ridica de două ori.

Logica din spate

- „Revendică” generează un cod unic de 6 caractere și scade stocul în aceeași tranzacție SQLite (`BEGIN IMMEDIATE`).
- `POST /api/redeem` (cheia staff-ului stației) marchează codul ca folosit; un cod folosit e respins.
- Premiile mari: nu se revendică direct, ci intră la tragerea la sorți (SQ-430).

Criterii de acceptare

- 20 de revendicări simultane pe un stoc de 10 dau exact 10 coduri (test).

backend/app/quests/rewards.py

SQ-405 Anti-fraudă: deplasare imposibilă și conturi multiple P1 V3 S

**Task** · WBS 4.2 Check-in și anti-fraudă (F3) · laptop L1 · Om 1 · Dep.: SQ-402 · SPEC §8 · funcții F3

Semnalăm comportamentele suspecte; nu blocăm automat.

Logica din spate

- Deplasare imposibilă: între două check-in-uri ale aceluiași fan, timpul scurs < `walk(zona1, zona2)` → `fraud_flag`.
- Mai multe conturi create de pe același dispozitiv (amprentă simplă din client) → `fraud_flag`.
- Semnalele apar în consolă și în back-office; organizatorul decide.

Criterii de acceptare

- Două check-in-uri imposibile în timp sunt semnalate (test).

backend/app/checkin/fraud.py

SQ-406 Planificatorul: fezabilitate, scor, top 3 P0 V1 L

**Task** · WBS 4.3 Planificatorul (F6) · laptop L3 · Om 1 · Dep.: SQ-101 · SPEC §6.1–§6.3 · funcții F6

Inima produsului: din toate quest-urile disponibile, cele 3 pe care fanul le poate face acum fără să piardă concertul următor.

Logica din spate

- Intrări: `now`, zona fanului, concertul următor din 120 min, densitatea pe zone, quest-urile disponibile, matricea `walk`, crew-ul.
- Fezabilitate: `slack = start − now − walk(z_u, z_q) − durata − walk(z_q, scenă) − 10`; fezabil dacă `slack ≥ 0`. Fără concert în 120 min → fără constrângere.
- Scor: `puncte × m_aglomerație × ritm_brand × (0.6 + 0.4·gust) − 2·ocol`, cu termenii din §6.3; ponderile în `weights.yaml`.
- Top 3 cu cel mult un quest per brand. Funcție pură, fără acces la DB: primește datele, întoarce lista.

Criterii de acceptare

- 10 situații fixe pe fixture-uri dau exact ordinea așteptată.
- Un quest care te-ar face să pierzi concertul nu apare niciodată.

backend/app/planner/core.py, backend/app/planner/weights.yaml, backend/tests/test_planner.py

SQ-407 Planificatorul: motivele P0 V1 S

**Task** · WBS 4.3 Planificatorul (F6) · laptop L3 · Om 1 · Dep.: SQ-406, SQ-704 · SPEC §6.4 · funcții F6

Fiecare recomandare spune de ce apare, din termenii care au contat cel mai mult în scor. Fără LLM.

Logica din spate

- Se aleg cei mai mari 1–3 termeni (timp, multiplicator, gust, crew) și se completează șabloanele din `content/reasons.json`.
- Exemple: „3 min de Main Stage, ajungi la timp pentru Nova Kairo (22:00)”, „2× puncte: zonă liberă acum”, „în genul tău: house”.

Criterii de acceptare

- Fiecare recomandare are 1–3 motive, iar motivele corespund scorului (test).

backend/app/planner/reasons.py

SQ-408 `/api/now` și recalcularea la evenimente P0 V2 M

**Task** · WBS 4.3 Planificatorul (F6) · laptop L1 · Om 1 · Dep.: SQ-406, SQ-407, SQ-106 · SPEC §6.5, §13.4 · funcții F6

Endpoint-ul care adună datele, cheamă planificatorul și întoarce ecranul „Acum”; plus momentele în care se recalculează.

Logica din spate

- `GET /api/now`: citește din DB, cheamă planificatorul, întoarce `Now` (§13.4) cu quest-urile pe pauză.
- Dacă planificatorul aruncă excepție: lista disponibilă sortată după puncte, `personalized: false`.
- Recalculare: emite evenimente SSE la check-in (al tău sau al crew-ului), schimbarea programului, `set_changed`, densitate (60 s), la fiecare 5 min de ceas.

Criterii de acceptare

- Cu planificatorul oprit, ecranul primește lista și bannerul.
- `PATCH` pe un concert duce la o listă nouă pe telefon în < 5 s.

backend/app/api.py (rutele now)

SQ-409 Aglomerația: densitate, praguri, pauză, alerte P0 V1 M

**Task** · WBS 4.4 Aglomerația și simulatorul (F7, F12) · laptop L3 · Om 1 · Dep.: SQ-102 · SPEC §7.1, §7.2 · funcții F7

Cât de plină e fiecare zonă și ce face aplicația cu asta.

Logica din spate

- `ρ = oameni estimați / capacitate`; surse: check-in-urile aplicației extrapolate cu rata de adopție + simulatorul (în demo). Fiecare valoare are `source`.
- Sub 40% → multiplicator 2×; peste 85% → quest-urile din zonă intră pe pauză și se emite `quest_paused` + alertă în consolă.
- Snapshot la 60 s în `density_snapshots`, pentru grafice și pentru panoul brandului.

Criterii de acceptare

- Zona umplută de simulator pune quest-urile pe pauză; cea liberă trece pe 2× (test).

backend/app/crowd/*

SQ-410 Boost-ul cerut de brand P1 Backlog S

**Story** · WBS 4.4 Aglomerația și simulatorul (F7, F12) · laptop L1 · Om 1 · Dep.: SQ-409 · SPEC §6.3, §13.1 · funcții F7, F10

Brandul cere puncte mai multe în orele moarte; organizatorul aprobă.

Logica din spate

- `POST /api/brands/{id}/boosts { start, end, multiplier }` → `pending`; `PATCH /api/boosts/{id} { approved }` (organizator).
- În orele unui boost aprobat, multiplicatorul zonei e minimum 1.5.

Criterii de acceptare

- Boost-ul aprobat apare în scor și în punctele afișate.

backend/app/crowd/boost.py

SQ-411 Simulatorul de mulțime P0 V1 L

**Task** · WBS 4.4 Aglomerația și simulatorul (F7, F12) · laptop L3 · Om 1 · Dep.: SQ-409 · SPEC §7.3 · funcții F12

Mii de participanți sintetici care urmează programul, ca să avem aglomerație realistă în demo.

Logica din spate

- Model pe agenți cu `numpy`, pas de 1 minut, implicit 5.000 de agenți; fiecare are 1–3 genuri și alege 4–6 concerte după ele.
- Între concerte merge la standuri, după atractivitate; se mută după matricea `walk`.
- Rulează pe ceasul aplicației (accelerat) și trimite densitatea live cu `source: "sim"`; check-in-urile reale se adaugă peste.
- Pornire/oprire și parametri din `POST /api/org/sim`; sămânță fixă.

Criterii de acceptare

- 5.000 de agenți simulează o zi în < 10 s.
- Aceeași sămânță dă aceleași rezultate.

backend/app/sim/*

SQ-412 Simulatorul: comparația cu și fără nudge P1 V3 M

**Task** · WBS 4.4 Aglomerația și simulatorul (F7, F12) · laptop L3 · Om 1 · Dep.: SQ-411, SQ-406 · SPEC §7.3 · funcții F12

Cifra pentru pitch: cât reduc recomandările aglomerația. Două rulări cu aceeași sămânță.

Logica din spate

- O parte din agenți au aplicația (adopție `a`, implicit 0.30); dintre ei, o parte urmează nudge-ul (conformare `c`, implicit 0.25).
- Ieșiri pentru ambele rulări: vârful pe zonă, minutele peste 85%, vizitele pe brand pe oră.
- `GET /api/org/sim/compare`; rezultatul se salvează în `data/cache/` pentru pitch, cu `a` și `c`.

Criterii de acceptare

- Rezultatul are ipotezele afișate și eticheta „SIMULARE”.

backend/app/sim/compare.py

SQ-413 „Descoperă”: recomandarea și evenimentele descoperirii P0 V1 M

**Task** · WBS 4.5 Muzică și fani noi (F8, F15) · laptop L1 · Om 1 · Dep.: SQ-401 · SPEC §10.1, §10.2 · funcții F8, F15

Alegem artistul nou pentru fiecare fan și înregistrăm fiecare pas, ca să putem număra fanii noi.

Logica din spate

- Candidați: seturi pe scenele mici, în următoarele ore, cu genuri comune cu fanul, de artiști pe care fanul nu i-a ales și nu i-a marcat.
- Evenimente în `discovery_events`: `recommended`, `preview_played`, `attended` (check-in la set în fereastra lui), `streaming_opened`, `recap_shared`.

Criterii de acceptare

- Fiecare pas al pâlniei apare în DB cu fanul, artistul și ora.

backend/app/artists/discover.py

SQ-414 Fani noi și pâlnia artistului (`ArtistStats`) P1 V2 M

**Task** · WBS 4.5 Muzică și fani noi (F8, F15) · laptop L1 · Om 1 · Dep.: SQ-413 · SPEC §10, §13.9 · funcții F15

Cifra pentru label: câți fani noi a câștigat fiecare artist, după o definiție strictă.

Logica din spate

- Fan nou = nu l-a ales la onboarding și nu l-a marcat în program înainte de recomandare + a primit recomandarea + check-in la set în fereastra setului.
- `GET /api/artists/{id}/stats`: pâlnia (§13.9), ratele, fanii noi pe gen (doar segmente ≥ 10), comparația între artiștii de pe scenele mici, blocul `ugc`.
- Definiția se întoarce ca text, ca panoul s-o afișeze sub cifră.

Criterii de acceptare

- Fanul nou al juriului apare după check-in-ul la scena mică (test cap-coadă).

backend/app/artists/stats.py

SQ-415 UGC: upload, validare, ancoră P1 V2 M

**Task** · WBS 4.7 UGC (F18) · laptop L1 · Om 1 · Dep.: SQ-402, SQ-203 · SPEC §9.4, §13.10 · funcții F18

Primim momentul fanului doar dacă e valid și legat de un check-in real.

Logica din spate

- `POST /api/ugc` (multipart: fișier, quest, partajare, bifa de repostare); limită 50 MB, tip imagine sau video.
- Ancora: pentru misiunile cu `anchor: stage|station`, căutăm un check-in al fanului la aceeași scenă sau stație în ultimele 30 min (pe ceasul aplicației). Fără ancoră → 422 cu motiv.
- Durata ≤ 15 s (prin `probe`); apoi transcodarea (SQ-416); momentul intră cu `status: pending` și se emite `ugc_submitted`.
- `share_scope` implicit `private`; credit „@nickname”.

Criterii de acceptare

- Fără check-in în ultimele 30 min, momentul e respins cu mesaj clar (test).

backend/app/ugc/upload.py

SQ-416 UGC: transcodarea fără sunet P1 V2 M

**Task** · WBS 4.7 UGC (F18) · laptop L3 · Om 1 · Dep.: SQ-203 · SPEC §9.4 · funcții F18

Clipul fanului devine un fișier mic, standard, fără muzica artistului.

Logica din spate

- `ffmpeg`: 720×1280 (cu padding dacă e orizontal), H.264, fără pistă audio (`-an`), maximum 15 s; poster JPG din secunda 1.
- Pozele: redimensionate la 1080 px, metadatele EXIF șterse.
- Originalul se șterge după transcodare; la eroare, fanul primește „trimite o poză”.

Criterii de acceptare

- Clipul HEVC de pe iPhone iese fără sunet, 720×1280, în < 10 s.

backend/app/recap/transcode.py

SQ-417 UGC: momentele mele și galeriile partenerilor P1 V3 M

**Task** · WBS 4.7 UGC (F18) · laptop L1 · Om 1 · Dep.: SQ-415, SQ-604 · SPEC §13.1, §9.4 · funcții F18

Fanul își controlează momentele; brandul și artistul văd doar ce li s-a dat.

Logica din spate

- `GET /api/me/ugc`, `PATCH /api/ugc/{id}` (partajare, repostare, în recap), `DELETE` (retragere: dispare din galerii și din recap-urile viitoare).
- `GET /api/brands/{id}/ugc` și `/api/artists/{id}/ugc`: doar aprobate și partajate cu ei (sau publice), cu ancora și dreptul de repostare.
- Blocul `ugc` din statistici: trimise, aprobate, partajate cu partenerul, cu drept de repostare.

Criterii de acceptare

- Brandul nu vede un moment partajat doar cu artistul (test).

backend/app/ugc/gallery.py

SQ-418 Recap: faptele serii P1 V2 M

**Task** · WBS 4.8 Recap video (F14) · laptop L3 · Om 1 · Dep.: SQ-402, SQ-413 · SPEC §9.1, §13.7 · funcții F14

Din evenimentele reale ale fanului construim lista de fapte pe care se bazează video-ul. Nimic inventat.

Logica din spate

- Seturile la care a făcut check-in (artist, scenă, oră), artistul descoperit, numărul de quest-uri, punctele, premiul, crew-ul.
- Momentul UGC ales pentru recap (aprobat și cu `in_recap: true`), cu ancora.
- `facts` se salvează în `recaps`; tot restul (titluri, video) pleacă doar de aici.

Criterii de acceptare

- Faptele corespund exact evenimentelor din DB (test pe fixture).

backend/app/recap/facts.py

SQ-419 Recap: randarea video 9:16 P1 V2 L

**Task** · WBS 4.8 Recap video (F14) · laptop L3 · Om 1 · Dep.: SQ-418, SQ-203, SQ-703 · SPEC §9.1 · funcții F14

Video-ul de 20–30 s, 1080×1920, generat pe server din fapte, după un șablon fix.

Logica din spate

- 7 cadre: deschidere, artiștii tăi, descoperirea, momentul tău (3–4 s, clipul fără sunet, cu ancora; lipsește dacă nu există), quest-urile, crew-ul, final cu link scurt și eticheta „AI-assisted”.
- Fundalurile PNG + text ASS (titluri și cifre) + loop-ul audio al echipei, compuse cu `ffmpeg`; randarea rulează în fundal și emite `recap_ready`.
- Fallback: dacă `ffmpeg` eșuează, se generează doar PNG-ul 9:16 și aplicația arată pagina animată.
- Se poate porni pe un JSON fix înainte de checkpoint, fără să atingă fluxul P0.

Criterii de acceptare

- Recap-ul se randează în < 15 s.
- Fără moment UGC, cadrul 4 lipsește și video-ul rămâne coerent.

backend/app/recap/render.py, content/recap/*

SQ-420 Recap: linkul scurt, deschiderile, quest-ul de distribuire P1 V3 S

**Task** · WBS 4.8 Recap video (F14) · laptop L1 · Om 1 · Dep.: SQ-419 · SPEC §9.2 · funcții F14

Reach-ul măsurat: câte deschideri reale are fiecare recap distribuit.

Logica din spate

- `share_id` scurt, aleator; `GET /r/{share_id}` înregistrează `share_open` și servește pagina publică.
- Distribuirea e un quest „după festival”: puncte o singură dată.

Criterii de acceptare

- Fiecare deschidere a linkului e numărată o dată pe vizitator (cookie).

backend/app/recap/share.py

SQ-421 Copilotul: fraza fanului → `CopilotIntent` P1 V2 M

**Task** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-201, SQ-705, SQ-408 · SPEC §11.1, §13.8 · funcții F16

Claude transformă fraza fanului în constrângeri structurate. Nu alege quest-uri și nu calculează nimic.

Logica din spate

- `POST /api/copilot { text }` → Claude cu promptul din `prompts/copilot.md` și ieșire `CopilotIntent` (minute, ce vrea, setul obligatoriu, mers maxim, cu crew, textul „Am înțeles”).
- Contextul trimis: doar lista de seturi și categoriile; fără date personale.
- Intent-ul trece la planificator (SQ-422) și răspunsul conține și noul `Now`.
- Fără AI sau la timeout → `422`, iar clientul rămâne cu chip-urile.

Criterii de acceptare

- 20 din 20 de fraze de test dau intent-ul așteptat.

backend/app/llm/copilot.py

SQ-422 Planificatorul filtrat după intent P1 V3 S

**Task** · WBS 4.3 Planificatorul (F6) · laptop L3 · Om 1 · Dep.: SQ-406 · SPEC §11.1 · funcții F16

Planificatorul aplică ce a înțeles copilotul, cu aceleași reguli deterministe.

Logica din spate

- `minutes` devine orizontul de timp; `wants` filtrează după categoria brandului; `must_attend_set` devine concertul următor; `max_walk_min` taie quest-urile prea departe.

Criterii de acceptare

- „Am 40 de minute” scoate quest-urile care nu încap în 40 de minute (test).

backend/app/planner/intent.py

SQ-423 Garda de cifre și titlurile recap-ului P1 V3 M

**Task** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-201, SQ-418 · SPEC §13.6, §13.7 · funcții F14, F10

Textele scrise de AI nu au voie să conțină cifre sau nume care nu sunt în date.

Logica din spate

- Garda: extrage toate numerele și numele proprii din text; dacă vreunul nu apare în fapte sau în agregate, textul e respins.
- Titlurile recap-ului: Claude primește doar `facts` și întoarce 3–5 titluri; cele respinse de gardă se înlocuiesc cu titluri fixe (`titles_source: template`).

Criterii de acceptare

- Un titlu cu o cifră inexistentă e înlocuit (test).

backend/app/llm/guard.py, backend/app/llm/titles.py

SQ-424 Rezumatul AI pentru brand P1 Backlog S

**Task** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-423, SQ-503 · SPEC §13.6 · funcții F10

Trei fraze despre cum merge activarea brandului, scrise din agregate.

Logica din spate

- Claude primește doar `BrandStats`; textul trece prin gardă; altfel, șablon fix.

Criterii de acceptare

- `numbers_verified: true` doar dacă garda a trecut.

backend/app/llm/brand_summary.py

SQ-425 Crew: grupul și quest-urile de grup P1 V3 M

**Task** · WBS 4.6 Crew (F9) · laptop L1 · Om 1 · Dep.: SQ-402 · SPEC §5 F9, §6.1 · funcții F9

Prietenii fac quest-uri împreună și văd unde a fost ultima dată fiecare.

Logica din spate

- `POST /api/crews` (cod de intrare), `POST /api/crews/join`, `GET /api/crews/{id}`; 2–6 membri.
- Quest de grup: N membri fac check-in la aceeași stație în 10 min → quest completat pentru toți + premiul de grup; emite `crew_progress`.
- Ultima zonă a fiecărui membru = zona ultimului check-in, doar dacă a acceptat.

Criterii de acceptare

- Trei check-in-uri la aceeași stație în 10 min deblochează premiul de grup (test).

backend/app/crews/*

SQ-426 Foto verificat cu AI P2 Backlog M

**Story** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-201, SQ-604 · SPEC §8 · funcții F13

Fanul face poza cerută (de exemplu produsul brandului); Claude verifică doar obiectul.

Logica din spate

- Ieșire `{ match, confidence, reason }`; acceptat dacă `match && confidence ≥ 0.7`; altfel coada de moderare.
- Promptul cere să ignore persoanele; poza se șterge după decizie.

Criterii de acceptare

- Fără AI, poza merge direct în coada de moderare.

backend/app/llm/photo.py

SQ-427 Pre-sortarea AI a cozii de moderare P2 Backlog S

**Story** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-201, SQ-604 · SPEC §11 · funcții F18

Claude ordonează coada pe imaginea de previzualizare; decizia rămâne la om.

Logica din spate

- Ieșire `{ safe, matches_mission, reason }`; momentele marcate apar primele.

Criterii de acceptare

- Moderatorul vede eticheta AI, dar aprobă sau respinge el.

backend/app/llm/presort.py

SQ-428 Asistentul de campanie pentru brand P2 Backlog M

**Story** · WBS 4.9 AI în produs (F10, F13, F14, F16, F17) · laptop L1 · Om 1 · Dep.: SQ-201, SQ-412 · SPEC §11 · funcții F17

Brandul scrie obiectivul, Claude propune 3 quest-uri complete, regulile le validează, organizatorul aprobă.

Logica din spate

- Validare: zona există, stocul e realist, quest-urile de alcool sunt 18+; estimarea vine din simulator, etichetată „SIMULARE”.

Criterii de acceptare

- Nimic nu se publică fără aprobarea organizatorului.

backend/app/llm/campaign.py

SQ-430 Tragerea la sorți pentru premiile mari P1 Backlog S

**Task** · WBS 4.1 Quest-uri, lanțuri, premii (F2, F4) · laptop L1 · Om 1 · Dep.: SQ-404 · SPEC §5 F4 · funcții F4

Premiile mari (bilet, întâlnire cu artistul) se dau prin tragere la sorți între cei care termină lanțul.

Logica din spate

- Lista eligibililor la închiderea lanțului; extragere cu sămânță salvată, ca rezultatul să poată fi verificat.

Criterii de acceptare

- Aceeași sămânță dă același câștigător.

backend/app/quests/draw.py

SQ-431 Profilul fanului și programul (API) P0 V1 S

**Task** · WBS 4.1 Quest-uri, lanțuri, premii (F2, F4) · laptop L1 · Om 1 · Dep.: SQ-105 · SPEC §13.1 · funcții F1, F5

Datele fanului pe care le folosesc ecranele și planificatorul.

Logica din spate

- `GET /api/me`: profil, puncte, crew; `PUT /api/me/schedule { set_ids }`; `PUT /api/me/zone { zone_id }` (zona aleasă manual).
- Programul salvat bifează quest-ul digital „alege-ți 5 concerte” la a 5-a selecție.

Criterii de acceptare

- Programul salvat apare în `Now` ca restricție (test).

backend/app/api.py (rutele me)

## 05 Interfețele partenerilor

Stația, brandul, artistul, organizatorul.

SQ-501 Ecranul stației: QR rotativ și împerecherea P0 V1 M

**Story** · WBS 5.1 Ecranul stației (F3, F4) · laptop L2 · Om 2 · Dep.: SQ-402, SQ-602 · SPEC §8, §14 · funcții F3

Tableta sau laptopul de la stand care afișează QR-ul. Se împerechează dintr-un link, fără tastare.

Logica din spate

- Linkul de împerechere salvează cheia stației în `localStorage`; ecranul arată brandul, quest-ul, QR-ul mare și codul de 6 caractere.
- Cere tokenul curent de la `GET /api/stations/{id}/qr` la 5 s; QR-ul se generează în browser; numărătoare până la codul următor.
- Lista ultimelor check-in-uri la stație, live prin SSE.

Integrări

o bibliotecă JS de generare QR.

Criterii de acceptare

- QR-ul se schimbă la 20 s; camera nativă îl deschide de la 1 m.

frontend/src/station/*

SQ-502 Validarea premiilor pe ecranul stației P0 V1 S

**Story** · WBS 5.1 Ecranul stației (F3, F4) · laptop L2 · Om 2 · Dep.: SQ-404, SQ-501 · SPEC §8 · funcții F4

Staff-ul introduce codul fanului și dă premiul.

Logica din spate

- Câmp pentru cod → `POST /api/redeem`; răspuns mare: „Valid: Tricou Volta” sau „Cod folosit / invalid”.

Criterii de acceptare

- Un cod validat nu mai merge a doua oară.

frontend/src/station/Redeem.tsx

SQ-503 `BrandStats`: pâlnia și vizitele pe oră P0 V2 M

**Task** · WBS 5.2 Panoul brandului (F7, F10) · laptop L1 · Om 1 · Dep.: SQ-401, SQ-409 · SPEC §13.6 · funcții F10

Cifrele brandului, doar din evenimente înregistrate.

Logica din spate

- Pâlnia: afișat → acceptat → check-in → finalizat → revendicat, din stările quest-urilor brandului.
- Pe oră: check-in-uri și densitatea medie a zonei; marcarea orelor cu boost.
- Segmente de gust (genuri) doar cu ≥ 10 persoane; `source: events` sau `events+sim` în demo.

Criterii de acceptare

- Cifrele se potrivesc cu check-in-urile din DB (test).

backend/app/brands/stats.py

SQ-504 Panoul brandului P0 V2 M

**Story** · WBS 5.2 Panoul brandului (F7, F10) · laptop L3 · Om 2 · Dep.: SQ-503 · SPEC §14 · funcții F10

Ce vede brandul: vizitele verificate, nu afișări.

Logica din spate

- Pâlnia cu rate de conversie, graficul pe oră comparat cu densitatea zonei, segmentele.
- Se actualizează live la evenimentele `checkin` ale brandului.
- Butonul „cere boost” apare doar dacă SQ-410 e făcut.

Criterii de acceptare

- Check-in-ul unui jurat apare în panou în < 3 s.

frontend/src/brand/*

SQ-505 Panoul artistului și al labelului P1 V3 M

**Story** · WBS 5.3 Panoul artistului (F15) · laptop L3 · Om 2 · Dep.: SQ-414 · SPEC §10, §14 · funcții F15

Ce vede labelul: fanii noi pe artist și cine convertește cel mai bine.

Logica din spate

- Pâlnia descoperirii cu definiția „fanului nou” afișată sub cifră.
- Fanii noi pe gen (segmente ≥ 10) și comparația între artiștii de pe scenele mici.

Criterii de acceptare

- Fanul nou al juriului apare după check-in-ul la scena mică.

frontend/src/artist/*

SQ-506 Fila „De la fani” (brand și artist) P1 V3 M

**Story** · WBS 5.3 Panoul artistului (F15) · laptop L3 · Om 2 · Dep.: SQ-417 · SPEC §9.4, §14 · funcții F18

Momentele filmate de fani și partajate cu partenerul, cu dovada locului și dreptul de folosire.

Logica din spate

- Grilă cu posterul, clipul (fără sunet), ancora („Scena mică · setul Ostra · 22:14”), creditul și eticheta „repostare permisă”.
- Se actualizează la `ugc_approved`.

Criterii de acceptare

- Momentul aprobat apare în < 30 s de la filmare (cap-coadă).

frontend/src/ui/FanMoments.tsx

SQ-507 API-ul organizatorului: program, pauză, densitate, ceas P1 V2 M

**Task** · WBS 5.4 Consola și modul regie (F11, F12) · laptop L1 · Om 1 · Dep.: SQ-409, SQ-106 · SPEC §13.1 · funcții F11

Comenzile consolei, toate cu cheia de organizator.

Logica din spate

- `PATCH /api/org/sets/{id}` (mută un concert) → `set_changed` → recalculare pe telefoane.
- Pauză sau reluare pentru un quest; `GET /api/org/density`; `POST /api/org/clock`.
- Fiecare comandă intră în jurnalul de audit.

Criterii de acceptare

- Mutarea unui concert schimbă recomandările pe telefon în < 5 s.

backend/app/api.py (rutele org)

SQ-508 Consola organizatorului P1 V2 L

**Story** · WBS 5.4 Consola și modul regie (F11, F12) · laptop L3 · Om 2 · Dep.: SQ-507, SQ-204 · SPEC §14 · funcții F11, F12

Ecranul de control al festivalului, pe laptopul organizatorului și pe ecranul mare.

Logica din spate

- Harta densității live și alertele peste 85%; programul cu mutarea unui concert; pauza pe quest.
- Ceasul (oră, viteză) și controlul simulatorului (pornire, `a`, `c`, nudge).
- Stocurile premiilor și semnalările de fraudă.

Criterii de acceptare

- Alerta apare când simulatorul umple o zonă.

frontend/src/org/*

SQ-509 Modul regie: cele 6 scene ale demo-ului P1 V3 M

**Task** · WBS 5.4 Consola și modul regie (F11, F12) · laptop L3 · Om 1 · Dep.: SQ-411, SQ-412 · SPEC §17 · funcții F11

Demo-ul arată la fel de fiecare dată: fiecare scenă setează ceasul, simulatorul și datele dintr-un click.

Logica din spate

- `POST /api/org/demo/scene { 1..6 | reset }`: presetări scrise ca date (oră, viteză, sămânță, zonă umplută, concert mutat).
- „Reset” readuce baza de date la starea de start (copie salvată), fără să șteargă conturile juriului din sesiunea curentă, dacă nu vrem.

Criterii de acceptare

- Fiecare scenă dă același rezultat la fiecare rulare; reset în < 5 s.

backend/app/demo/scenes.py, backend/app/demo/seed/*

SQ-510 Ecranul regie și cele 4 cifre P1 V3 M

**Story** · WBS 5.4 Consola și modul regie (F11, F12) · laptop L3 · Om 2 · Dep.: SQ-509, SQ-503, SQ-414 · SPEC §1.1, §17 · funcții F11

Butoanele scenelor pentru prezentator și ecranul mare cu cele 4 cifre.

Logica din spate

- 6 butoane de scenă + reset, pe laptopul prezentatorului.
- Ecranul mare: vizite verificate la brand, fani noi la Ostra (cu definiția), minute peste 85% fără vs. cu nudge („SIMULARE”, cu `a` și `c`), recap-uri și momente UGC aprobate.

Criterii de acceptare

- Cifrele se actualizează live cu acțiunile juriului.

frontend/src/org/Regie.tsx, frontend/src/org/BigScreen.tsx

## 06 Back-office (F19)

Operarea festivalului: acces, setup, moderare, audit.

SQ-601 Cheile de acces: creare, afișare o dată, revocare P0 V1 S

**Task** · WBS 6.1 Acces: chei și stații · laptop L1 · Om 1 · Dep.: SQ-105 · SPEC §10.4 · funcții F19

Partenerii intră cu un link care conține cheia; cheia se vede o singură dată.

Logica din spate

- `POST /api/admin/keys { role, scope_id }` → cheia în clar o singură dată, ca link; în DB doar hash-ul.
- `DELETE /api/admin/keys/{id}` o revocă imediat.
- Până există ecranul, cheile de demo se creează cu un script.

Criterii de acceptare

- O cheie revocată nu mai intră (test).

backend/app/admin/keys.py, backend/scripts/make_keys.py

SQ-602 Stațiile: secretul și împerecherea P0 V1 S

**Task** · WBS 6.1 Acces: chei și stații · laptop L1 · Om 1 · Dep.: SQ-601 · SPEC §8, §10.4 · funcții F3, F19

Fiecare stație are un secret pentru QR și un link de împerechere pentru ecranul ei.

Logica din spate

- `POST /api/admin/stations/{id}/pair` generează secretul (în `.env` sau DB, nu în cod) și linkul cu cheia `staff` + `scope_id` al stației.
- Revocarea unei stații invalidează imediat QR-urile și cheia ei.

Criterii de acceptare

- O stație revocată nu mai afișează un QR valid.

backend/app/admin/stations.py

SQ-603 Back-office: intrarea, cheile, stațiile P0 V2 M

**Story** · WBS 6.1 Acces: chei și stații · laptop L2 · Om 2 · Dep.: SQ-601, SQ-602 · SPEC §10.4, §14 · funcții F19

Interfața `/admin` pentru acces: cine are chei și ce stații sunt active.

Logica din spate

- Intrarea prin linkul cu cheie; meniul arată doar ce permite rolul.
- Lista cheilor (rol, scope, creată, revocată), crearea cu afișare o singură dată, revocarea.
- Lista stațiilor, generarea linkului de împerechere (și ca QR), revocarea.

Criterii de acceptare

- Rolul „moderator” nu vede cheile și stațiile.

frontend/src/admin/Access.tsx

SQ-604 Moderarea: API-ul cozii P1 V2 M

**Task** · WBS 6.2 Moderare · laptop L1 · Om 1 · Dep.: SQ-415, SQ-606 · SPEC §9.4, §10.4 · funcții F18, F19

Momentele și pozele în așteptare, cu decizia omului.

Logica din spate

- `GET /api/admin/moderation?kind=ugc|photo`: momentele `pending`, cronologic, cu poster, misiune, ancoră, partajare.
- `PATCH /api/admin/moderation/{id} { decision, reason }`: aprobat → puncte, `ugc_approved`; respins → motivul ajunge la fan.
- Fiecare decizie în `moderation_events` și în jurnalul de audit.

Criterii de acceptare

- Fiecare decizie are moderator și motiv; aprobarea dă puncte o singură dată.

backend/app/admin/moderation.py

SQ-605 Moderarea: interfața P1 V2 M

**Story** · WBS 6.2 Moderare · laptop L2 · Om 2 · Dep.: SQ-604 · SPEC §14 · funcții F18, F19

Ecranul moderatorului, rapid de folosit în timpul demo-ului.

Logica din spate

- Coada cu clipul sau poza, misiunea, ancora („check-in la Scena mică acum 6 min”) și partajarea aleasă.
- Aprobă / Respinge cu motive standard din `docs/moderare.md`; scurtături de tastatură (A / R).
- Coada se actualizează la `ugc_submitted`.

Criterii de acceptare

- Un moment nou apare în coadă fără refresh.

frontend/src/admin/Moderation.tsx

SQ-606 Jurnalul de audit P1 V3 S

**Task** · WBS 6.4 Fraudă, setări, audit, suport · laptop L1 · Om 1 · Dep.: SQ-105 · SPEC §10.4 · funcții F19

Orice acțiune de admin rămâne scrisă: cine, ce, când, valoarea veche și cea nouă.

Logica din spate

- Un decorator pe rutele de admin și de organizator scrie în `audit_log`; tabela nu are update sau delete în API.
- `GET /api/admin/audit` cu filtrare după rol și tip de acțiune.

Criterii de acceptare

- Orice aprobare apare în jurnal (test).

backend/app/admin/audit.py

SQ-607 Back-office: frauda, setările, jurnalul P1 Backlog M

**Story** · WBS 6.4 Fraudă, setări, audit, suport · laptop L3 · Om 2 · Dep.: SQ-606, SQ-608 · SPEC §10.4 · funcții F19

Restul ecranelor de operare, minimal.

Logica din spate

- Frauda: semnalările cu „confirmă” (anulează punctele, cu motiv) sau „ignoră”.
- Setările: pragurile de aglomerație, comutatoarele (AI, UGC, simulator), modul „doar listă” (planificator oprit).
- Jurnalul de audit, cu filtre.

Criterii de acceptare

- Modul „doar listă” oprește planificatorul fără erori pe telefoane.

frontend/src/admin/Fraud.tsx, Settings.tsx, Audit.tsx

SQ-608 API-ul pentru fraudă și setări P1 Backlog S

**Task** · WBS 6.4 Fraudă, setări, audit, suport · laptop L1 · Om 1 · Dep.: SQ-405, SQ-606 · SPEC §10.4 · funcții F19

Deciziile despre fraudă și comutatoarele aplicației.

Logica din spate

- `GET/PATCH /api/admin/fraud`: confirmarea anulează punctele, cu motiv, prin audit.
- `GET/PATCH /api/admin/settings`: pragurile și comutatoarele, citite la fiecare cerere (fără restart).

Criterii de acceptare

- Anularea punctelor apare în jurnal cu valoarea veche și cea nouă.

backend/app/admin/fraud.py, backend/app/admin/settings.py

SQ-609 Importul și editorul în interfață P1 Backlog L

**Story** · WBS 6.3 Setup și editor · laptop L2 · Om 2 · Dep.: SQ-103 · SPEC §10.4 · funcții F19

Setup-ul fără linie de comandă: importul CSV cu erorile pe rând și editorul de quest-uri și premii.

Logica din spate

- Import: încarci fișierul, vezi erorile (dry-run), apoi confirmi.
- Editor: creezi, editezi, publici, pui pe pauză; previzualizare ca pe telefonul fanului.

Criterii de acceptare

- Un quest publicat apare pe telefon fără restart.

frontend/src/admin/Setup.tsx, frontend/src/admin/QuestEditor.tsx

SQ-610 Suportul pentru fani și exportul P2 Backlog M

**Story** · WBS 6.4 Fraudă, setări, audit, suport · laptop L1 · Om 1 · Dep.: SQ-606 · SPEC §10.4 · funcții F19

Căutarea unui fan, corecția punctelor, ștergerea contului (GDPR) și exportul CSV pentru parteneri.

Logica din spate

- Ștergerea elimină contul și momentele; exportul respectă pragul de 10 persoane pe segment.

Criterii de acceptare

- După ștergere, fanul nu mai apare nicăieri.

backend/app/admin/support.py, backend/app/admin/export.py

## 07 Conținut (înainte de eveniment)

Date, design, texte și prompturi. Fără cod, cum cere regulamentul.

SQ-701 Datele festivalului Aurora în CSV P0 V0 M

**Task** · WBS 7.1 Date despre festival · fără laptop · Om 2 · Dep.: — · SPEC §13.2, §15

Toate datele de bază ale festivalului fictiv, ca tabele CSV gata de importat.

Logica din spate

- 8 zone cu capacitate și poligon (coordonate pe harta SVG), 3 scene, 12 stații legate de zonă și de brand.
- Matricea de timp de mers `walk_min` între zone, simetrică, în minute.
- ~30 de concerte pe 2 zile, cu artist fictiv, scenă, start, sfârșit, genuri.
- 8 branduri fictive (Pulse Drinks, Volta Mobile, Sonic, Taco Lab etc.), cu categorie și `is_alcohol`.

Criterii de acceptare

- Fiecare CSV are exact coloanele din contract (§13.2).
- Id-urile din CSV-uri se potrivesc între ele (zone, scene, stații, branduri).

content/zones.csv, content/walk.csv, content/stages.csv, content/sets.csv, content/stations.csv, content/brands.csv

SQ-702 Quest-urile, misiunile UGC și premiile P0 V0 M

**Task** · WBS 7.1 Date despre festival · fără laptop · Om 2 · Dep.: SQ-701 · SPEC §13.3, §9.4, §15 · funcții F2, F4, F18

Catalogul de ~40 de quest-uri (12 înainte, 28 în timpul festivalului), dintre care 8 misiuni UGC, plus premiile cu stoc.

Logica din spate

- Fiecare quest are toate câmpurile din §13.3: tip, zonă sau locație în oraș, stație, puncte, durată, etichete de gen, fereastră, stoc, vârstă minimă, lanț.
- Misiunile UGC au câmpul `ugc`: media, durata maximă, tipul ancorei și fereastra de 30 min.
- Premiile au stoc și cost estimat; premiile mari sunt marcate „tragere la sorți”.

Criterii de acceptare

- Fiecare tip de quest din demo are cel puțin un exemplu.
- Quest-urile cu brand de alcool au `min_age: 18`.

content/quests.csv, content/rewards.csv, content/chains.csv

SQ-703 Design: harta SVG, cele 4 ecrane noi, cadrele recap-ului P0 V0 L

**Task** · WBS 7.2 Design · fără laptop · Om 1 · Dep.: SQ-701 · SPEC §14, §9.1 · funcții F7, F14, F18, F19

Tot ce ține de vizual și lipsește încă din Figma, făcut cu AI.

Logica din spate

- Harta SVG a festivalului, cu id-urile zonelor egale cu cele din CSV.
- Ecranele: Misiune UGC, Momentele mele, fila „De la fani”, back-office (moderare, chei, audit).
- Cele 7 cadre PNG 1080×1920 ale recap-ului și loop-ul audio de 30 s al echipei.

Criterii de acceptare

- Ecranele folosesc componentele existente din design system.
- Loop-ul audio e făcut de echipă și apare în `CREDITS.md`.

content/map.svg, content/recap/*.png, content/recap/loop.mp3

SQ-704 Texte, reguli de moderare și consimțământ P1 V0 M

**Task** · WBS 7.3 Texte, reguli, prompturi · fără laptop · Om 2 · Dep.: — · SPEC §6.4, §9.4, §15 · funcții F14, F18

Toate textele fixe ale aplicației, ca să nu le scrie agentul pe loc.

Logica din spate

- Textele de onboarding și notificările.
- Șabloanele de motive ale planificatorului („3 min de {scenă}…”, „2× puncte: zonă liberă acum”).
- 10 titluri fixe de rezervă pentru recap.
- Regulile de moderare UGC (ce se aprobă, ce se respinge, motivele standard) și textul bifei de partajare.

Criterii de acceptare

- `docs/moderare.md` are lista de motive standard de respingere.

content/texts.json, content/reasons.json, docs/moderare.md

SQ-705 Prompturile și cele 20 de fraze de test P1 V0 M

**Task** · WBS 7.3 Texte, reguli, prompturi · fără laptop · Om 2 · Dep.: SQ-701 · SPEC §11, §11.1 · funcții F10, F14, F16

Prompturile pentru copilot, titlurile recap-ului și rezumatul brandului, plus setul de test al copilotului.

Logica din spate

- Fiecare prompt are: rolul, datele de intrare, ce NU are voie să facă (să inventeze cifre sau nume), formatul de ieșire.
- 20 de fraze reale de fan, fiecare cu `CopilotIntent`-ul așteptat; 6 chip-uri gata făcute.

Criterii de acceptare

- Fiecare frază de test are rezultatul așteptat scris.

backend/app/prompts/*.md, docs/copilot-test.json

SQ-706 Mediu: hosting, domeniu, cheia Claude, laptopurile P0 V0 S

**Task** · WBS 7.4 Mediu și conturi · fără laptop · Om 1 · Dep.: — · SPEC §20

Tot ce trebuie să existe înainte de ora 0, ca să nu pierdem timp la eveniment.

Logica din spate

- Un server cu disc persistent, HTTPS și `ffmpeg` (VPS mic sau PaaS cu volum); domeniu scurt.
- Cheia Anthropic API pentru server (`ANTHROPIC_API_KEY`); Claude Code instalat și autentificat pe toate cele 3 laptopuri.
- Un clip HEVC de 10 s de pe iPhone și unul de pe Android, pentru testul de transcodare.
- Test: un QR cu link HTTPS se deschide din camera nativă pe 2–3 telefoane.

Criterii de acceptare

- Domeniul răspunde pe HTTPS.
- `ffmpeg -version` rulează pe server.

.env.example, docs/setup.md

## 08 Calitate, demo, predare

Testele pe telefoane, checkpoint-urile, pitch-ul, predarea.

SQ-801 Testul pe telefoane reale P0 V1 S

**Task** · WBS 8.1 Testare · fără laptop · Om 2 · Dep.: SQ-107, SQ-205 · SPEC §19

Primul test pe deploy-ul public, imediat după primul deploy, apoi după fiecare flux nou.

Logica din spate

- QR → camera nativă → aplicație; onboarding; cod manual; pe iOS curent, iOS mai vechi și Android.

Criterii de acceptare

- Matricea din `docs/devices.md` e completată.

docs/devices.md

SQ-802 Checkpoint P0 (ora 10) P0 V1 S

**Task** · WBS 8.1 Testare · fără laptop · Amândoi · Dep.: SQ-301, SQ-304, SQ-502 · SPEC §16

Fluxul P0 cap-coadă, pe telefoane reale, pe linkul public. Dacă nu merge, nimeni nu trece la P1.

Logica din spate

- Onboarding → quest → QR scanat cu camera nativă → puncte → lanț complet → cod → staff validează.

Criterii de acceptare

- Fluxul merge de 3 ori la rând, pe 2 telefoane diferite.

SQ-803 QA pe fluxul UGC, recap și copilot P1 V3 S

**Task** · WBS 8.1 Testare · fără laptop · Om 2 · Dep.: SQ-312, SQ-605, SQ-314 · SPEC §17 · funcții F14, F16, F18

Verificăm cap-coadă fluxurile noi din demo.

Logica din spate

- Clip de 5 s (iPhone și Android) → ancoră → moderare → „De la fani” în < 30 s.
- Recap-ul cu momentul filmat, în < 15 s; cele 20 de fraze ale copilotului.

Criterii de acceptare

- Toate trei trec de 2 ori la rând.

docs/qa.md

SQ-804 Pitch-ul și cifrele finale P1 V3 M

**Task** · WBS 8.2 Demo și pitch · fără laptop · Om 2 · Dep.: SQ-412 · SPEC §17

Slide-urile, scenariul de 4 minute și răspunsurile la întrebări.

Logica din spate

- Cifrele din simulator vin din rularea salvată, cu `a` și `c` afișate.

Criterii de acceptare

- Draftul complet la ora 18.

docs/pitch/*

SQ-805 Repetiții și video de backup P0 V4 M

**Task** · WBS 8.2 Demo și pitch · fără laptop · Amândoi · Dep.: SQ-510 · SPEC §17

Demo-ul cronometrat cu modul regie și o înregistrare de rezervă.

Logica din spate

- 3 repetiții cu reset între ele; video-ul acoperă toate cele 6 scene.

Criterii de acceptare

- Demo-ul încape în 4 minute, de 3 ori la rând.

SQ-806 Stabilizare și bug-uri după feature freeze P0 V4 L

**Task** · WBS 8.2 Demo și pitch · laptop L1, L2, L3 · Amândoi · Dep.: — · SPEC §16

După ora 20 nu mai intră funcții noi; doar bug-uri, timeout-uri și datele de demo.

Logica din spate

- Lista de bug-uri blocante, prioritizată după scenele demo-ului.

Criterii de acceptare

- Nicio eroare în consolă pe scenariul de demo; lista blocantă e goală.

SQ-807 Predarea P0 V4 S

**Task** · WBS 8.3 Predare · fără laptop · Om 2 · Dep.: SQ-806 · SPEC §18.1

Tot ce cere regulamentul, trimis înainte de ora 24.

Logica din spate

- README cu rularea locală și linkul public; `AI_USAGE.md` complet (dezvoltare și produs); `CREDITS.md`.
- Repo-ul, linkul, prezentarea și declarația AI.

Criterii de acceptare

- Submission-ul e trimis și confirmat.

README.md, AI_USAGE.md, CREDITS.md
