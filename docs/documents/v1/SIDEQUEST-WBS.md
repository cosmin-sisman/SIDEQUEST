> **Agent copy.** Generated on 2026-12-12 from `SIDEQUEST-WBS.html` (v2.3), which is the source.
> Not true for this repo: no application code existed before the event, so read every "Gata" or "Parțial" status as not started, and the stack is not FastAPI and SQLite. See [../README.md](../README.md).

<!-- title: SIDEQUEST · Structura de dezvoltare (WBS) -->

HACKSTAGE 2026 Categoria: Live & Festivals Ref. SQ-WBS-002

sidequest

Structura de dezvoltare (WBS) · v2.3

# 2 oameni. 3 laptopuri. 22 funcții.

Toate funcțiile SIDEQUEST, inclusiv back-office-ul, și toate integrările, organizate pentru o echipă de 2 oameni care construiește totul cu Claude, pe 3 laptopuri. Fiecare element trimite la tichetele din documentul SQ-TICK-001.

Versiune

2.3

Data

12 decembrie 2026

Tichete

100

Echipă

2 oameni + Claude

## Pe scurt

WBS-ul are 9 ramuri: platforma, integrările, aplicația fanului, motoarele din backend, interfețele partenerilor, back-office-ul, conținutul, livrarea și funcțiile adăugate după v2. Fiecare element de la nivelul 2 se sparge în tichete; tichetele sunt unitatea de lucru pe care o primește un agent.

Funcții

22

F1–F22, de la onboarding la locația live.

Integrări

9

Claude, Deezer, ffmpeg, hărți, camera, share, SSE, hosting, QR.

Tichete în cele 24 h

79

Plus 6 de pregătire înainte de eveniment.

Backlog

15

Doar dacă rămâne timp.

### Ramurile

| ID | Ramură | Elemente | Tichete | P0 | P1 | P2 | Backlog |
|---|---|---|---|---|---|---|---|
| 1 | **Platformă** / Fundația comună: contracte, scaffold, autentificare, realtime, deploy. | 6 | 7 | 6 | 1 | – | – |
| 2 | **Integrări externe** / Serviciile și capabilitățile din afara codului nostru. | 5 | 5 | 2 | 3 | – | – |
| 3 | **Aplicația fanului** / PWA-ul de pe telefon, înainte, în timpul și după festival. | 9 | 16 | 6 | 9 | 1 | 2 |
| 4 | **Motoarele (backend)** / Logica de business: quest-uri, check-in, planificator, aglomerație, simulator, UGC, recap, AI. | 9 | 30 | 11 | 16 | 3 | 6 |
| 5 | **Interfețele partenerilor** / Stația, brandul, artistul, organizatorul. | 4 | 10 | 4 | 6 | – | – |
| 6 | **Back-office (F19)** / Operarea festivalului: acces, setup, moderare, audit. | 4 | 10 | 3 | 6 | 1 | 4 |
| 7 | **Conținut (înainte de eveniment)** / Date, design, texte și prompturi. | 4 | 6 | 4 | 2 | – | – |
| 8 | **Calitate, demo, predare** / Testele pe telefoane, checkpoint-urile, pitch-ul, predarea. | 3 | 7 | 5 | 2 | – | – |
| 9 | **Adăugate după v2 (F20–F22)** / Conturi și platformă, notificări, locația live, locuri și valuri. Estimările sunt orientative. | 4 | 9 | – | 8 | 1 | 3 |
|  | Total | 48 | 100 | 41 | 53 | 6 | 15 |

### Stadiul la 12 decembrie 2026

Tichete gata

31

Funcționează pe laptop.

Parțial

12

Lipsurile sunt în Excel.

Neîncepute

57

Din care 11 în backlog.

P0 neîncepute

12

Lista e mai jos.

Gata: funcționează în aplicație, pe laptop

Parțial

Neînceput

### Ce mai lipsește din P0

| Tichet | Ce e | Funcție | Stadiu | Observații |
|---|---|---|---|---|
| SQ-101 | Contractele de date și fixture-urile | toate | Parțial | Contractele P0 și de admin există; lipsesc fixture-urile |
| SQ-105 | Sesiunea fanului și cheile pe rol | F1, F19 | Parțial | Sesiunea fanului e gata; separarea datelor pe brand vine cu panoul brandului |
| SQ-107 | Deploy public pe HTTPS | — | Neînceput | Rulează doar pe laptop |
| SQ-203 | ffmpeg: utilitar comun și testul HEVC | F14, F18 | Neînceput | — |
| SQ-205 | Capabilitățile telefonului: QR, cameră, share | F3, F14, F18 | Neînceput | — |
| SQ-303 | Programul meu | F5 | Parțial | Nu marchează suprapunerile |
| SQ-310 | Quest-ul „Descoperă” | F8 | Parțial | Check-in la setul Ostra merge; fără preview și fără pâlnia artistului |
| SQ-401 | Quest-urile: catalog, stări, lanțuri | F2, F4 | Parțial | Lipsesc evenimentele „afișat” și „acceptat”, de care are nevoie pâlnia brandului |
| SQ-411 | Simulatorul de mulțime | F12 | Neînceput | — |
| SQ-413 | „Descoperă”: recomandarea și evenimentele descoperirii | F8, F15 | Neînceput | — |
| SQ-503 | BrandStats: pâlnia și vizitele pe oră | F10 | Neînceput | — |
| SQ-504 | Panoul brandului | F10 | Neînceput | — |
| SQ-702 | Quest-urile, misiunile UGC și premiile | F2, F4, F18 | Parțial | Fără misiuni UGC și quest foto |
| SQ-703 | Design: harta SVG, cele 4 ecrane noi, cadrele recap-ului | F7, F14, F18, F19 | Parțial | Ecranele sunt în Figma; lipsesc map.svg și cadrele recap-ului |
| SQ-706 | Mediu: hosting, domeniu, cheia Claude, laptopurile | — | Parțial | .env.example e gata; lipsesc hostingul și domeniul |
| SQ-801 | Testul pe telefoane reale | — | Neînceput | — |
| SQ-802 | Checkpoint P0 (ora 10) | — | Neînceput | — |
| SQ-805 | Repetiții și video de backup | — | Neînceput | — |
| SQ-806 | Stabilizare și bug-uri după feature freeze | — | Neînceput | — |
| SQ-807 | Predarea | — | Neînceput | — |

### Ordinea pentru orele rămase (de la 12 decembrie, ora 12)

Feature freeze: 13 decembrie, ora 06:00. Predare: ora 10:00. Contează traseul de demo din SPEC §17, nu numărul de tichete închise.

| # | Ce | Tichete | De ce |
|---|---|---|---|
| 1 | Panoul brandului: pâlnia și vizitele pe oră, live, plus rezumatul scris de AI | SQ-401, SQ-503, SQ-504, SQ-424 | Fără el, vizita juratului nu apare nicăieri. Rezumatul e singurul AI din produs. |
| 2 | Link public HTTPS și proba pe un iPhone și un Android | SQ-107 | Juriul scanează de pe telefoanele lui. Se pornește la decizia echipei. |
| 3 | Simulatorul și comparația cu și fără recomandări, pe trei ipoteze | SQ-411, SQ-412 | Singura cifră de impact pentru festival. |
| 4 | Fanii noi ai unui artist, ca o cifră pe consolă | SQ-414 | Povestea pentru label, fără tot panoul artistului (SQ-505). |
| 5 | Date de demo etichetate și „reset demo” | SQ-509 (parțial) | Cu 3–5 jurați, segmentele sub 10 persoane rămân goale. |
| 6 | Repetiții cronometrate și video de rezervă | SQ-805 | Demo-ul trebuie să iasă la fel de fiecare dată. |

Ce nu se mai construiește

Crew (F9), copilotul (F16), misiunile UGC (F18), recap-ul video (F14), foto cu AI (F13), asistentul de campanie (F17), locația live (F22), panoul complet al artistului (F15) și administrarea mai multor festivaluri (F20). Tichetele lor rămân în listă, ca backlog, iar ecranele se arată din Figma.

## 01 Echipa: 2 oameni, 3 laptopuri

Codul îl scriu agenții Claude Code; oamenii aleg tichetul, revizuiesc, testează pe telefoane și decid. Fiecare laptop e o linie de lucru, cu sesiunile ei. O sesiune de agent rămâne la un singur rol din `CLAUDE.md`.

| Laptop | Roluri (CLAUDE.md) | Ce construiește | Cine îl conduce |
|---|---|---|---|
| L1 Backend | C backend | API, baza de date, autentificare, check-in, premii, SSE, UGC, moderare, statistici, apelurile la Claude, deploy. | Om 1 |
| L2 Aplicația fanului | A aplicația fanului, plus ecranul stației și moderarea (B) | Toate ecranele de pe telefon, ecranul stației, coada de moderare, hărțile. | Om 2 |
| L3 Motoare și panouri | D planificator + simulator, E recap; după ora 10 și B panouri | Orele 0–10: planificatorul, aglomerația, simulatorul, importul, `ffmpeg`. Apoi: recap-ul video, panoul brandului și al artistului, consola, modul regie. | Om 1 până la ora 10, apoi Om 1 (motoare) și Om 2 (panouri) |

#### Om 1 · backend și motoare

- Conduce L1 și motoarele de pe L3.
- Ține contractele (`schemas.py`, `types/`) și face merge în `main` cel puțin o dată pe oră.
- Deploy după fiecare merge.

#### Om 2 · interfețe, conținut, calitate

- Conduce L2 și panourile de pe L3.
- Testează pe telefoane reale după fiecare flux nou.
- Prompturile, textele, moderarea în demo, pitch-ul, predarea.

### Cum lucrați

- **Un tichet = o sesiune de agent = un branch** (`sq-402-qr-rotativ`), în git worktree separat pe laptop. Promptul de pornire e în documentul de tichete.
- **Contractele întâi.** SQ-101 se face în prima oră; până atunci, nimeni nu scrie logică.
- **Frontend-ul merge pe fixture-uri**, deci L2 nu așteaptă după L1. Când endpoint-ul e gata, se schimbă sursa.
- **Merge mic și des.** Un tichet terminat intră în `main` doar cu criteriile de acceptare verificate.

### La demo

| L1 | Ecranul mare: consola și cele 4 cifre; modul regie la prezentator. |
|---|---|
| L2 | Back-office-ul: Om 2 moderează clipul filmat de jurat. |
| L3 | Ecranul stației („magazinul” sau scena mică). A doua stație poate rula pe un telefon al echipei. |

## 02 Valuri și încărcare

| Val | Ore | Obiectiv | Se termină cu | Tichete |
|---|---|---|---|---|
| V0 | până pe 12 dec | Date, design, texte, prompturi, conturi. | Conținutul în `content/`, domeniu, cheia Claude | 6 |
| V1 | 0–10 | Fluxul P0 cap-coadă și planificatorul pe fixture-uri. | **Checkpoint P0** (SQ-802) pe telefoane reale | 30 |
| V2 | 10–16 | „Acum” live, UGC și moderarea, recap-ul, panourile, consola. | **Demo intermediar:** primul moment UGC aprobat și primul recap | 20 |
| V3 | 16–20 | Copilotul, crew, „De la fani”, comparația din simulator, modul regie. | **Feature freeze** la ora 20 | 20 |
| V4 | 20–24 | Doar bug-uri, repetiții, predare. | Submission | 3 |

### Încărcarea pe laptop

Ore de lucru ale agentului, inclusiv revizuirea, după mărimea tichetelor (S ≈ 25 min, M ≈ 55 min, L ≈ 1 h 45 min), comparate cu durata valului.

| Laptop | V1 (10 h) | V2 (6 h) | V3 (4 h) |
|---|---|---|---|
| L1 | 10,2 h · 102% | 7,1 h · 118% | 4,3 h · 108% |
| L2 | 7,5 h · 75% | 6,3 h · 104% | 3,5 h · 88% |
| L3 | 6,1 h · 61% | 6,2 h · 103% | 4,9 h · 123% |

Unde e riscul

Backend-ul (L1) în valul 2 și laptopul 3 în valul 3 sunt peste durata valului. Dacă la ora 16 suntem în urmă, tăiem în ordinea asta: anti-frauda (SQ-405), Deezer în onboarding (SQ-202, rămâne lista din lineup), crew (SQ-311, SQ-425, iar scena 5 din demo se scoate), comparația din simulator (SQ-412, cifra 3 se citește din rularea de dimineață).

Ce se schimbă față de SPEC pentru 2 oameni (de confirmat)

- **Trec din P1 în backlog:** boost-ul brandului (SQ-410), rezumatul AI pentru brand (SQ-424), tragerea la sorți (SQ-430), harta orașului (SQ-309), importul și editorul în interfață (SQ-609), ecranele de fraudă și setări (SQ-607, SQ-608). Setup-ul se face cu scriptul de import, setările din `.env`.
- **Panoul brandului (F10, P0)** intră în valul 2, după checkpoint. Fluxul P0 nu depinde de el.
- **Rolurile din SPEC §16** (6 roluri, 4 oameni) devin cele 3 linii de mai sus.

## 03 Funcțiile pentru 2 oameni

Toate cele 22 de funcții rămân în WBS. Pentru fiecare: prioritatea din SPEC, valul în care intră și ce rămâne în backlog.

| # | Funcție | SPEC | Intră în | Rămâne în backlog |
|---|---|---|---|---|
| F1 | Onboarding | P0 | V1 | Căutarea Deezer în V3 (SQ-202) |
| F2 | Quest-uri înainte de festival | P0 | V1 | Harta orașului (SQ-309) |
| F3 | Check-in prin QR rotativ | P0 | V1, anti-frauda în V3 | — |
| F4 | Puncte, lanțuri, premii | P0 · P1 | V1 | Tragerea la sorți (SQ-430) |
| F5 | Programul meu | P0 | V1 | — |
| F6 | Planificatorul „Acum” | P0 | motor V1, ecran V2 | — |
| F7 | Echilibrarea aglomerației | P0 · P1 | V1, harta în V2 | Boost-ul brandului (SQ-410) |
| F8 | Quest-uri muzicale | P0 · P2 | „Descoperă” în V1 | „Ce piesă e asta?” (SQ-316) |
| F9 | Crew | P1 | V3 | — |
| F10 | Panoul brandului | P0 · P1 | V2 | Rezumatul AI (SQ-424) |
| F11 | Consola + modul regie | P0 · P1 | V2–V3 | — |
| F12 | Simulatorul de mulțime | P0 · P1 | V1, comparația în V3 | — |
| F13 | Quest foto verificat cu AI | P2 | — | Tot (SQ-426) |
| F14 | „Noaptea ta”: recap video | P1 | V2–V3 | — |
| F15 | Panoul artistului | P1 | V2–V3 | — |
| F16 | Copilotul „Spune ce vrei” | P1 | V2–V3 | — |
| F17 | Asistentul de campanie | P2 | — | Tot (SQ-428) |
| F18 | Misiuni UGC | P1 | V2–V3 | Pre-sortarea AI (SQ-427) |
| F19 | Back-office | P0 · P1 · P2 | chei și stații V1, moderare V2, audit V3 | Import/editor, fraudă/setări, suport/export (SQ-607–SQ-610) |
| F20 | Admin platformă | P0 · P1 · P2 | conturile din invitație în V2 | Mai multe festivaluri (SQ-902) |
| F21 | Notificări | P1 · P2 | anunțul în aplicație în V2 | Email, Web Push, SMS (SQ-904) |
| F22 | Locația live | P1 · P2 | zona din GPS în V3 | „Quest lângă tine” (SQ-906) |

### Integrările

| Integrare | Pentru ce | Cum | Cheie / cont | Dacă pică | Tichete |
|---|---|---|---|---|---|
| **Claude (Anthropic API)** | Copilotul, titlurile recap-ului; în backlog: rezumatul brandului, foto, pre-moderarea, asistentul de campanie. | SDK-ul `anthropic`, `messages.parse()` cu pydantic, `claude-opus-5-5`, efort low, timeout 8 s. Doar prin `llm/client.py`. | `ANTHROPIC_API_KEY` pe server | Chip-uri, titluri fixe, coada staff-ului. Fluxul P0 nu depinde de AI. | SQ-201, SQ-421, SQ-423 |
| **Deezer (API public)** | Căutarea de artiști la onboarding; preview-ul din „Descoperă”. | Proxy pe server cu cache de 10 min și timeout de 2 s; preview doar prin widget-ul oficial (iframe). Nu descărcăm audio. | Fără cheie; termenii widget-ului verificați | Lista din lineup; „Descoperă” fără preview. | SQ-202, SQ-310 |
| **ffmpeg** | Video-ul „Noaptea ta”; transcodarea clipurilor UGC. | Binarul de pe server, apelat cu timeout dintr-un singur utilitar. HEVC → H.264 720×1280, fără sunet. | Instalat pe server | PNG 9:16 și pagină animată; „trimite o poză”. | SQ-203, SQ-416, SQ-419 |
| **Leaflet + OpenStreetMap** | Harta festivalului (SVG) și harta orașului. | Festivalul cu `CRS.Simple` peste SVG-ul nostru; orașul pe tile-uri OSM, cu atribuire. | Fără cheie; volum mic | Lista fără hartă. | SQ-204, SQ-308, SQ-309 |
| **Camera nativă + QR** | Check-in-ul la stație. | QR-ul e un link HTTPS (`/c/{token}`); camera telefonului îl deschide. QR generat în browser pe ecranul stației. | — | Codul de 6 caractere. | SQ-205, SQ-402, SQ-501 |
| **Camera nativă (fișier)** | Clipurile și pozele UGC. | `<input type="file" capture>`; nu facem cameră în aplicație. | — | Poză în loc de clip; reîncercare la upload. | SQ-205, SQ-312 |
| **Web Share API** | Postarea recap-ului. | `navigator.share({ files })` cu video-ul și linkul scurt. | — | Descărcare + copierea linkului. | SQ-205, SQ-314 |
| **SSE** | Actualizări live: densitate, check-in-uri, moderare, recap gata. | `sse-starlette` pe server, `EventSource` în browser; clientul re-cere datele prin REST. | — | Reîmprospătare la 60 s. | SQ-106 |
| **Hosting HTTPS + domeniu** | Juriul scanează de pe telefoanele lui. | Server cu disc persistent și `ffmpeg`; TLS automat; deploy după fiecare merge. | Cont + domeniu | Hotspot mobil și video de backup. | SQ-706, SQ-107 |

Senzorii organizatorului (porți, cashless, Wi-Fi) sunt sursa reală de aglomerație la un festival. Nu îi construim; în pitch îi prezentăm ca endpoint de import. În demo, aglomerația vine din simulator, etichetată „SIMULARE”.

## 04 Arborele WBS

Nivelul 1 e ramura, nivelul 2 e elementul, iar sub fiecare element sunt tichetele lui, cu valul și laptopul.

1 Platformă 6 elemente · 7 tichete

Fundația comună: contracte, scaffold, autentificare, realtime, deploy.

| WBS | Element | Tichete |
|---|---|---|
| 1.1 | **Contracte și fixture-uri** | SQ-101 Contractele de date și fixture-urile V1 L1 |
| 1.2 | **Backend de bază și date** | SQ-102 Backend de bază: FastAPI, SQLite, ceasul aplicației V1 L1 / SQ-103 Importul conținutului din CSV V1 L3 |
| 1.3 | **Frontend de bază și design system** | SQ-104 Frontend de bază: PWA, rute, design system V1 L2 |
| 1.4 | **Autentificare și autorizare** | SQ-105 Sesiunea fanului și cheile pe rol V1 L1 |
| 1.5 | **Realtime (SSE)** | SQ-106 Realtime: evenimente SSE V2 L1 |
| 1.6 | **Deploy și mediu** | SQ-107 Deploy public pe HTTPS V1 L1 |

2 Integrări externe 5 elemente · 5 tichete

Serviciile și capabilitățile din afara codului nostru.

| WBS | Element | Tichete |
|---|---|---|
| 2.1 | **Claude (Anthropic API)** | SQ-201 Clientul Claude comun V2 L1 |
| 2.2 | **Deezer** | SQ-202 Deezer: căutare de artiști și widget de preview V3 L1 |
| 2.3 | **ffmpeg** | SQ-203 ffmpeg: utilitar comun și testul HEVC V1 L3 |
| 2.4 | **Hărți (Leaflet + OpenStreetMap)** | SQ-204 Hărțile: festivalul și orașul V2 L2 |
| 2.5 | **Capabilitățile telefonului (cameră, share)** | SQ-205 Capabilitățile telefonului: QR, cameră, share V1 L2 |

3 Aplicația fanului 9 elemente · 16 tichete

PWA-ul de pe telefon, înainte, în timpul și după festival.

| WBS | Element | Tichete |
|---|---|---|
| 3.1 | **Onboarding și profil (F1)** | SQ-301 Onboarding în 4 pași V1 L2 |
| 3.2 | **Înainte de festival și programul meu (F2, F5)** | SQ-302 Ecranul „Înainte de festival” V1 L2 / SQ-303 Programul meu V1 L2 |
| 3.3 | **Check-in și premii (F3, F4)** | SQ-304 Rezultatul check-in-ului și codul manual V1 L2 / SQ-305 Premiile mele V1 L2 |
| 3.4 | **„Acum” și copilotul (F6, F16)** | SQ-306 Ecranul „Acum” V2 L2 / SQ-307 Copilotul pe ecranul „Acum” V3 L2 |
| 3.5 | **Hărți (F2, F7)** | SQ-308 Harta festivalului V2 L2 / SQ-309 Harta orașului (înainte de festival) Backlog L2 |
| 3.6 | **Muzică (F8)** | SQ-310 Quest-ul „Descoperă” V1 L2 / SQ-316 „Ce piesă e asta?” Backlog L2 |
| 3.7 | **Crew (F9)** | SQ-311 Crew-ul meu V3 L2 |
| 3.8 | **Misiuni UGC și Momentele mele (F18)** | SQ-312 Misiunea UGC: filmezi, alegi partajarea, trimiți V2 L2 / SQ-313 Momentele mele V3 L2 |
| 3.9 | **„Noaptea ta” (F14)** | SQ-314 „Noaptea ta” și postarea V3 L2 / SQ-315 Pagina publică a recap-ului V3 L2 |

4 Motoarele (backend) 9 elemente · 30 tichete

Logica de business: quest-uri, check-in, planificator, aglomerație, simulator, UGC, recap, AI.

| WBS | Element | Tichete |
|---|---|---|
| 4.1 | **Quest-uri, lanțuri, premii (F2, F4)** | SQ-401 Quest-urile: catalog, stări, lanțuri V1 L1 / SQ-403 Punctele și rezultatul check-in-ului V1 L1 / SQ-404 Premiile: stoc, coduri, validare V1 L1 / SQ-430 Tragerea la sorți pentru premiile mari Backlog L1 / SQ-431 Profilul fanului și programul (API) V1 L1 |
| 4.2 | **Check-in și anti-fraudă (F3)** | SQ-402 Check-in prin QR rotativ și cod de 6 caractere V1 L1 / SQ-405 Anti-fraudă: deplasare imposibilă și conturi multiple V3 L1 |
| 4.3 | **Planificatorul (F6)** | SQ-406 Planificatorul: fezabilitate, scor, top 3 V1 L3 / SQ-407 Planificatorul: motivele V1 L3 / SQ-408 `/api/now` și recalcularea la evenimente V2 L1 / SQ-422 Planificatorul filtrat după intent V3 L3 |
| 4.4 | **Aglomerația și simulatorul (F7, F12)** | SQ-409 Aglomerația: densitate, praguri, pauză, alerte V1 L3 / SQ-410 Boost-ul cerut de brand Backlog L1 / SQ-411 Simulatorul de mulțime V1 L3 / SQ-412 Simulatorul: comparația cu și fără nudge V3 L3 |
| 4.5 | **Muzică și fani noi (F8, F15)** | SQ-413 „Descoperă”: recomandarea și evenimentele descoperirii V1 L1 / SQ-414 Fani noi și pâlnia artistului (`ArtistStats`) V2 L1 |
| 4.6 | **Crew (F9)** | SQ-425 Crew: grupul și quest-urile de grup V3 L1 |
| 4.7 | **UGC (F18)** | SQ-415 UGC: upload, validare, ancoră V2 L1 / SQ-416 UGC: transcodarea fără sunet V2 L3 / SQ-417 UGC: momentele mele și galeriile partenerilor V3 L1 |
| 4.8 | **Recap video (F14)** | SQ-418 Recap: faptele serii V2 L3 / SQ-419 Recap: randarea video 9:16 V2 L3 / SQ-420 Recap: linkul scurt, deschiderile, quest-ul de distribuire V3 L1 |
| 4.9 | **AI în produs (F10, F13, F14, F16, F17)** | SQ-421 Copilotul: fraza fanului → `CopilotIntent` V2 L1 / SQ-423 Garda de cifre și titlurile recap-ului V3 L1 / SQ-424 Rezumatul AI pentru brand Backlog L1 / SQ-426 Foto verificat cu AI Backlog L1 / SQ-427 Pre-sortarea AI a cozii de moderare Backlog L1 / SQ-428 Asistentul de campanie pentru brand Backlog L1 |

5 Interfețele partenerilor 4 elemente · 10 tichete

Stația, brandul, artistul, organizatorul.

| WBS | Element | Tichete |
|---|---|---|
| 5.1 | **Ecranul stației (F3, F4)** | SQ-501 Ecranul stației: QR rotativ și împerecherea V1 L2 / SQ-502 Validarea premiilor pe ecranul stației V1 L2 |
| 5.2 | **Panoul brandului (F7, F10)** | SQ-503 `BrandStats`: pâlnia și vizitele pe oră V2 L1 / SQ-504 Panoul brandului V2 L3 |
| 5.3 | **Panoul artistului (F15)** | SQ-505 Panoul artistului și al labelului V3 L3 / SQ-506 Fila „De la fani” (brand și artist) V3 L3 |
| 5.4 | **Consola și modul regie (F11, F12)** | SQ-507 API-ul organizatorului: program, pauză, densitate, ceas V2 L1 / SQ-508 Consola organizatorului V2 L3 / SQ-509 Modul regie: cele 6 scene ale demo-ului V3 L3 / SQ-510 Ecranul regie și cele 4 cifre V3 L3 |

6 Back-office (F19) 4 elemente · 10 tichete

Operarea festivalului: acces, setup, moderare, audit.

| WBS | Element | Tichete |
|---|---|---|
| 6.1 | **Acces: chei și stații** | SQ-601 Cheile de acces: creare, afișare o dată, revocare V1 L1 / SQ-602 Stațiile: secretul și împerecherea V1 L1 / SQ-603 Back-office: intrarea, cheile, stațiile V2 L2 |
| 6.2 | **Moderare** | SQ-604 Moderarea: API-ul cozii V2 L1 / SQ-605 Moderarea: interfața V2 L2 |
| 6.3 | **Setup și editor** | SQ-609 Importul și editorul în interfață Backlog L2 |
| 6.4 | **Fraudă, setări, audit, suport** | SQ-606 Jurnalul de audit V3 L1 / SQ-607 Back-office: frauda, setările, jurnalul Backlog L3 / SQ-608 API-ul pentru fraudă și setări Backlog L1 / SQ-610 Suportul pentru fani și exportul Backlog L1 |

7 Conținut (înainte de eveniment) 4 elemente · 6 tichete

Date, design, texte și prompturi.

| WBS | Element | Tichete |
|---|---|---|
| 7.1 | **Date despre festival** | SQ-701 Datele festivalului Aurora în CSV V0 / SQ-702 Quest-urile, misiunile UGC și premiile V0 |
| 7.2 | **Design** | SQ-703 Design: harta SVG, cele 4 ecrane noi, cadrele recap-ului V0 |
| 7.3 | **Texte, reguli, prompturi** | SQ-704 Texte, reguli de moderare și consimțământ V0 / SQ-705 Prompturile și cele 20 de fraze de test V0 |
| 7.4 | **Mediu și conturi** | SQ-706 Mediu: hosting, domeniu, cheia Claude, laptopurile V0 |

8 Calitate, demo, predare 3 elemente · 7 tichete

Testele pe telefoane, checkpoint-urile, pitch-ul, predarea.

| WBS | Element | Tichete |
|---|---|---|
| 8.1 | **Testare** | SQ-801 Testul pe telefoane reale V1 / SQ-802 Checkpoint P0 (ora 10) V1 / SQ-803 QA pe fluxul UGC, recap și copilot V3 |
| 8.2 | **Demo și pitch** | SQ-804 Pitch-ul și cifrele finale V3 / SQ-805 Repetiții și video de backup V4 / SQ-806 Stabilizare și bug-uri după feature freeze V4 L1, L2, L3 |
| 8.3 | **Predare** | SQ-807 Predarea V4 |

9 Adăugate după v2 (F20–F22) 4 elemente · 9 tichete

Intrate în specificație pe 11 și 12 decembrie. Tichetele nu au prompt de pornire. Elementul 9.4 e construit pe 12 decembrie.

| WBS | Element | Tichete |
|---|---|---|
| 9.1 | **Conturi și admin platformă (F20)** | SQ-901 Conturi din invitație, roluri pe server, sesiuni V2 L1 / SQ-902 Admin platformă: festivaluri, module, limite Backlog L2 |
| 9.2 | **Notificări (F21)** | SQ-903 Anunț în aplicație la mutarea unui concert V2 L1 / SQ-904 Email, Web Push și SMS Backlog L1 |
| 9.3 | **Locația live (F22)** | SQ-905 Zona din GPS, pe telefon, cu acord V3 L2 / SQ-906 „Quest lângă tine” și distanța pe alei Backlog L2 |
| 9.4 | **Locuri și notificări în valuri (F7, F21)** | SQ-907 Limite de persoane pe quest și pe zonă V2 L1 / SQ-908 „Start quest”: loc ținut 20 de minute V2 L1 / SQ-909 Notificări în valuri și pâlnia până la stand V2 L1 |

## 05 Planul pe valuri

Ce rulează pe fiecare laptop, în fiecare val. În interiorul unui val, ordinea vine din dependențele tichetelor.

### Val 0 · înainte de eveniment

| Fără laptop (conținut, test, pitch) | SQ-701 Datele festivalului Aurora în CSV · SQ-702 Quest-urile, misiunile UGC și premiile · SQ-703 Design: harta SVG, cele 4 ecrane noi, cadrele recap-ului · SQ-704 Texte, reguli de moderare și consimțământ · SQ-705 Prompturile și cele 20 de fraze de test · SQ-706 Mediu: hosting, domeniu, cheia Claude, laptopurile |
|---|---|

### Val 1 · orele 0–10

| L1 | SQ-101 Contractele de date și fixture-urile · SQ-102 Backend de bază: FastAPI, SQLite, ceasul aplicației · SQ-105 Sesiunea fanului și cheile pe rol · SQ-107 Deploy public pe HTTPS · SQ-401 Quest-urile: catalog, stări, lanțuri · SQ-402 Check-in prin QR rotativ și cod de 6 caractere · SQ-403 Punctele și rezultatul check-in-ului · SQ-404 Premiile: stoc, coduri, validare · SQ-413 „Descoperă”: recomandarea și evenimentele descoperirii · SQ-431 Profilul fanului și programul (API) · SQ-601 Cheile de acces: creare, afișare o dată, revocare · SQ-602 Stațiile: secretul și împerecherea |
|---|---|
| L2 | SQ-104 Frontend de bază: PWA, rute, design system · SQ-205 Capabilitățile telefonului: QR, cameră, share · SQ-301 Onboarding în 4 pași · SQ-302 Ecranul „Înainte de festival” · SQ-303 Programul meu · SQ-304 Rezultatul check-in-ului și codul manual · SQ-305 Premiile mele · SQ-310 Quest-ul „Descoperă” · SQ-501 Ecranul stației: QR rotativ și împerecherea · SQ-502 Validarea premiilor pe ecranul stației |
| L3 | SQ-103 Importul conținutului din CSV · SQ-203 ffmpeg: utilitar comun și testul HEVC · SQ-406 Planificatorul: fezabilitate, scor, top 3 · SQ-407 Planificatorul: motivele · SQ-409 Aglomerația: densitate, praguri, pauză, alerte · SQ-411 Simulatorul de mulțime |
| Fără laptop (conținut, test, pitch) | SQ-801 Testul pe telefoane reale · SQ-802 Checkpoint P0 (ora 10) |

### Val 2 · orele 10–16

| L1 | SQ-106 Realtime: evenimente SSE · SQ-201 Clientul Claude comun · SQ-408 `/api/now` și recalcularea la evenimente · SQ-414 Fani noi și pâlnia artistului (`ArtistStats`) · SQ-415 UGC: upload, validare, ancoră · SQ-421 Copilotul: fraza fanului → `CopilotIntent` · SQ-503 `BrandStats`: pâlnia și vizitele pe oră · SQ-507 API-ul organizatorului: program, pauză, densitate, ceas · SQ-604 Moderarea: API-ul cozii · SQ-901 Conturi din invitație, roluri pe server, sesiuni · SQ-903 Anunț în aplicație la mutarea unui concert · SQ-907 Limite de persoane pe quest și pe zonă · SQ-908 „Start quest”: loc ținut 20 de minute · SQ-909 Notificări în valuri și pâlnia până la stand |
|---|---|
| L2 | SQ-204 Hărțile: festivalul și orașul · SQ-306 Ecranul „Acum” · SQ-308 Harta festivalului · SQ-312 Misiunea UGC: filmezi, alegi partajarea, trimiți · SQ-603 Back-office: intrarea, cheile, stațiile · SQ-605 Moderarea: interfața |
| L3 | SQ-416 UGC: transcodarea fără sunet · SQ-418 Recap: faptele serii · SQ-419 Recap: randarea video 9:16 · SQ-504 Panoul brandului · SQ-508 Consola organizatorului |

### Val 3 · orele 16–20

| L1 | SQ-202 Deezer: căutare de artiști și widget de preview · SQ-405 Anti-fraudă: deplasare imposibilă și conturi multiple · SQ-417 UGC: momentele mele și galeriile partenerilor · SQ-420 Recap: linkul scurt, deschiderile, quest-ul de distribuire · SQ-423 Garda de cifre și titlurile recap-ului · SQ-425 Crew: grupul și quest-urile de grup · SQ-606 Jurnalul de audit |
|---|---|
| L2 | SQ-307 Copilotul pe ecranul „Acum” · SQ-311 Crew-ul meu · SQ-313 Momentele mele · SQ-314 „Noaptea ta” și postarea · SQ-315 Pagina publică a recap-ului · SQ-905 Zona din GPS, pe telefon, cu acord |
| L3 | SQ-412 Simulatorul: comparația cu și fără nudge · SQ-422 Planificatorul filtrat după intent · SQ-505 Panoul artistului și al labelului · SQ-506 Fila „De la fani” (brand și artist) · SQ-509 Modul regie: cele 6 scene ale demo-ului · SQ-510 Ecranul regie și cele 4 cifre |
| Fără laptop (conținut, test, pitch) | SQ-803 QA pe fluxul UGC, recap și copilot · SQ-804 Pitch-ul și cifrele finale |

### Val 4 · orele 20–24

| Fără laptop (conținut, test, pitch) | SQ-805 Repetiții și video de backup · SQ-807 Predarea |
|---|---|
| Toate | SQ-806 Stabilizare și bug-uri după feature freeze |

### Backlog · doar dacă rămâne timp

| L1 | SQ-410 Boost-ul cerut de brand · SQ-424 Rezumatul AI pentru brand · SQ-426 Foto verificat cu AI · SQ-427 Pre-sortarea AI a cozii de moderare · SQ-428 Asistentul de campanie pentru brand · SQ-430 Tragerea la sorți pentru premiile mari · SQ-608 API-ul pentru fraudă și setări · SQ-610 Suportul pentru fani și exportul · SQ-904 Email, Web Push și SMS |
|---|---|
| L2 | SQ-309 Harta orașului (înainte de festival) · SQ-316 „Ce piesă e asta?” · SQ-609 Importul și editorul în interfață · SQ-902 Admin platformă: festivaluri, module, limite · SQ-906 „Quest lângă tine” și distanța pe alei |
| L3 | SQ-607 Back-office: frauda, setările, jurnalul |
