> **Agent copy.** Generated on 2026-12-12 from `SIDEQUEST-Specificatie.html` (v2.5), which is the source.
> Not true for this repo: no application code existed before the event, so read every "Gata" or "Parțial" status as not started, and the stack is not FastAPI and SQLite. See [../README.md](../README.md).

<!-- title: SIDEQUEST · Specificație funcțională și tehnică · v2.5 -->

HACKSTAGE 2026 Categoria: Live & Festivals Ref. SQ-SPEC-001

sidequest

Specificație funcțională și tehnică

# Festivalul care se planifică în jurul tău.

Quest-uri adaptive înainte, în timpul și după festival, construite împreună cu brandurile și cu labelul. Documentul descrie produsul, cerințele, arhitectura, planul de livrare în 24 de ore și criteriile de acceptanță pentru prototipul prezentat la HACKSTAGE, 12–13 decembrie 2026.

Versiune

2.5

Data

12 decembrie 2026

Status

În dezvoltare

Clasificare

Confidențial

## Cuprins

01 Pe scurt

02 Ce există deja (verificat 10 și 11 dec 2026)

03 Regula de onestitate

04 Cine folosește aplicația

05 Funcții

06 Planificatorul adaptiv (F6)

07 Aglomerația (F7) și simulatorul (F12)

08 Verificare și anti-fraudă (F3, F13)

09 După festival: „Noaptea ta” (F14)

10 Artiști și label (F15)

11 AI în produs

12 Arhitectură

13 Contracte de date

14 Ecrane

15 Conținut de pregătit înainte de eveniment

16 Echipa și planul pe ore (24 h)

17 Demo (4 min)

18 Conformitate și calea spre producție

19 Riscuri și fallback-uri

20 Pregătiri dinaintea evenimentului

21 Întrebări deschise

**Nume de lucru:** SIDEQUEST. Se poate schimba. **Categorie:** **Live & Festivals** („Everything around a show: before, during and after”). Atinge și Brand Partnerships (quest-urile brandurilor), Fans & Audience (recap-ul distribuit) și Tools for Artists & Talents (panoul artistului). **Status:** v0.8, 12 dec 2026. Față de v0.7: **corecturi după review-ul de azi**: demo-ul refăcut pe ce există (§17), stadiul celor 4 cifre (§1.1), prioritățile pentru orele rămase (§16.1), scenele ca zone și sensul limitei (§7.5), simularea pe trei ipoteze (§7.3), conținutul real (§15), diferențele dintre Figma și aplicație (§14.1), riscurile de demo noi (§19). v0.7 (12 dec). Față de v0.6: **notificări pe telefon, cu aplicația închisă** (Web Push, §10.8). v0.6 (12 dec). Față de v0.5: **limite de persoane pe quest și pe zonă**, pop-up-ul **„Start quest”** (§7.5) și **notificări în valuri** până se umplu locurile (F21, §10.7). v0.5 (12 dec). Față de v0.4: **stadiul implementării** (§5.1) și regula despre codul scris înainte de eveniment, actualizată. v0.4 (11 dec). Față de v0.3: **platformă cu mai multe festivaluri** și **panou de admin al platformei** (F20, §10.5, ecranele A01–A18 din Figma); **conturi pentru parteneri** (organizator, brand, artist) create din link de invitație, cu email și parolă; **notificări** push, email și SMS, cu publicul ales (F21, §10.6); **locația live** a fanului, din GPS, doar cât aplicația e deschisă (F22, §7.4). v0.3 (11 dec). Față de v0.2: **misiuni UGC** înainte, în timpul și după festival (F18, §9.1–9.2) și **back-office-ul** (F19). Ca să încapă, Ce piesă e asta? trece în P2. v0.2 (10 dec): faza **după festival** (F14), **panoul artistului și al labelului** (F15), **copilotul** (F16), **asistentul de campanie** pentru branduri (F17), modul **regie** pentru demo, scope tăiat la karaoke și foto. **Regulă importantă:** regulamentul (Art. 5.2) cere ca tot codul să se scrie la eveniment. Echipa are **confirmarea scrisă a organizatorilor** că poate scrie cod și înainte; codul scris pe 11 decembrie e declarat în `AI_USAGE.md` și se spune deschis în pitch. **Folosirea AI e obligatorie** (regulament).

## 01 Pe scurt

O aplicație de quest-uri pentru festival, **înainte, în timpul și după** el, făcută împreună cu brandurile și cu labelul. Câștigă patru părți, fiecare cu o cifră pe care o poate măsura:

| Cine | Ce primește | Cifra lui |
|---|---|---|
| **Fanul** | quest-uri care se potrivesc serii lui, premii fără cozi, iar la final filmul nopții lui, gata de postat | puncte, premii, recap distribuit |
| **Brandul** | vizite verificate la stand, nu afișări; boost pe orele moarte; un asistent care îi scrie quest-urile | vizite verificate / oră, cost pe vizită |
| **Festivalul** | oameni trimiși spre zonele libere, mai puține vârfuri de aglomerație, reach organic din recap-uri | minute peste 85% pe zonă, distribuiri |
| **Artistul și labelul** | fani noi aduși la seturile de pe scenele mici, apoi la streaming | **fani noi** / artist (definiți în §10) |

**Diferențiatorul.** Quest-urile nu sunt o listă fixă. Un **planificator adaptiv** le rearanjează live după:

- concertele pe care vrei să le vezi;
- cât de aglomerată e fiecare zonă;
- gusturile tale;
- unde sunt prietenii din grupul tău.

Fiecare recomandare spune de ce apare: „3 min de scena ta”, „2× puncte: zonă liberă”, „în genul tău: house”. Poți și să-i spui ce vrei, în cuvintele tale: „am 40 de minute, vreau să mănânc și să prind Nova Kairo”. Copilotul (F16) transformă fraza în constrângeri, iar planificatorul face calculul.

**Bucla completă.** Ce faci la festival devine conținut: a doua zi primești **„Noaptea ta”** (F14), un video 9:16 cu artiștii pe care i-ai văzut, quest-urile, crew-ul și punctele tale. Îl postezi, iar fiecare distribuire aduce reach pentru festival, artiști și branduri. Așa că aplicația nu se termină când se termină festivalul.

**Conținut făcut de fani (UGC), în toate cele trei faze** (F18):

- **înainte:** misiuni de anticipare („fitul tău de festival”, „crew reveal”, unboxing-ul kitului unui brand);
- **în timpul:** „momentul tău” de 5–15 s, filmat la o scenă sau la un stand, acceptat doar dacă ai făcut check-in acolo;
- **după:** momentele tale intră în „Noaptea ta”, iar cele pe care alegi să le partajezi ajung la artist și la brand.

Fiecare moment e legat de un check-in real, deci e conținut verificat, nu postări la întâmplare. Brandul și artistul primesc doar ce a acceptat fanul să partajeze.

**Pitch într-o frază:** „Coachella are o listă de quest-uri. SIDEQUEST îți planifică seara în jurul artiștilor tăi, te ferește de aglomerație, îți aduce un artist nou și îți dă a doua zi filmul nopții, gata de postat. Brandul vede vizite reale, iar labelul vede fani noi.”

### 1.1 Cele 4 cifre pe care le arătăm live în demo

- **Vizite verificate** pe brand (din check-in-uri).
- **Fani noi** pe artist (§10.1).
- **Minute peste 85%** în zona plină, fără vs. cu nudge (din simulator, etichetat „SIMULARE”).
- **Recap-uri generate și distribuite**, plus **momentele UGC aprobate** (din evenimente, inclusiv ale juriului).

**Stadiul lor la 12 dec, ora 12.** Niciuna nu se poate arăta încă pe ecran:

| Cifra | Ce există | Ce lipsește |
|---|---|---|
| 1. Vizite verificate | check-in-urile se înregistrează | panoul brandului (F10) |
| 2. Fani noi | check-in la setul Ostra | calculul și afișarea (F15) |
| 3. Minute peste 85% | o densitate de bază, „SIMULARE” | simulatorul pe agenți și comparația (F12) |
| 4. Recap-uri și momente | nimic | F14 și F18; nu se mai construiesc (§16.1) |

**Ce se poate arăta deja:** pâlnia notificărilor în valuri, din evenimente reale: notificați → au deschis → au dat start → au ajuns → au venit din altă zonă (§10.7). În demo, ea ține locul cifrei 4.

## 02 Ce există deja (verificat 10 și 11 dec 2026)

| Produs | Ce face | Ce luăm / prin ce diferim |
|---|---|---|
| [Coachella Quests](https://eventmarketer.com/article/coachella-quests-gamified-scavenger-hunts) | Quest-uri cu puncte, coduri QR ascunse la activările brandurilor, quest-uri secundare cu parteneri. Aproape 50.000 de mini-quest-uri terminate în cele două weekenduri din 2024 ([Ticket Fairy](https://www.ticketfairy.com/blog/gamifying-the-festival-experience-interactive-challenges-to-boost-engagement)). | Mecanica e validată la scară mare și fanii o folosesc. Acolo lista e fixă; la noi se adaptează live. |
| Aplicațiile de festival la comandă ([CM.com Event App](https://cm.com/event-app), făcută de Appmiral; [Eventbase](https://www.eventbase.com/festival-app); [Amego](https://www.amego.com/solutions/festivals-gatherings)) | Line-up, program personal, hartă, notificări, spații pentru sponsori. Unele promit „date de locație pentru managementul mulțimii” și recomandări după gusturi ([Ticket Fairy](https://www.ticketfairy.com/blog/your-festival-your-itinerary-using-ai-to-personalize-attendee-schedules)). | Programul personal și recomandările „după gusturi” nu mai sunt o noutate. Diferența noastră e că recomandarea se schimbă după aglomerația din acel moment și că efectul se măsoară pentru brand și artist. |
| [Aplicația Beach, Please!](https://apps.apple.com/us/app/-/id6517347898) | Line-up, program personal cu notificări înainte de concert, hartă cu poziția live, premii. | Un festival mare are deja aplicația lui. Nu-i vindem o aplicație nouă, ci un modul care se pune în a lui (§18.2). |
| [PAX Prime](https://www.guidebook.com/post/real-life-event-app-game-pax-prime) | Vânătoare de QR-uri sponsorizată de Mountain Dew și Doritos, în aplicația evenimentului. | Brandurile plătesc pentru asta. |
| [Goosechase](https://goosechase.com/uses/conferences-events), [Scavify](https://scavify.com/qr-code-game), [Aloompa](https://aloompa.com/scavenger-hunt) | Platforme generale de vânătoare de comori, cu misiuni de brand. | Nu țin cont de program, de aglomerație sau de grup. |
| [Appmiral](https://appmiral.com/features/gamification) | Modul de gamification pentru aplicații de festival. | Cel mai apropiat concurent. N-am găsit planificare după program și aglomerație. |

**Concluzie:** „scanezi un QR, primești puncte” e o idee cunoscută. **Originalitatea noastră stă în combinație:**

- **planificatorul adaptiv** (program, aglomerație, gusturi, grup), cu motive explicite;
- **echilibrarea aglomerației** prin nudge-uri cu puncte;
- **bucla „comportament → conținut”**: recap-ul video e făcut din ce a făcut fanul real la festival, inclusiv din momentele filmate de el, nu dintr-un șablon generic. Platformele de UGC pentru branduri există; la noi fiecare moment e verificat printr-un check-in la locul și ora potrivite;
- **atribuirea descoperirii**: labelul vede câți fani noi a adus fiecare set, de la recomandare până la streaming.

N-am găsit niciun produs care să le lege pe toate patru. QR-ul e doar mijlocul prin care confirmi un quest. **În pitch nu spunem „nimeni nu face quest-uri”**, ci „nimeni nu leagă planificarea, aglomerația, conținutul și fanii noi”.

## 03 Regula de onestitate

- **Cifrele din panouri** vin doar din evenimente înregistrate: quest afișat, acceptat, check-in, finalizat, premiu revendicat. Nicio cifră nu e inventată sau scrisă de LLM fără sursă.
- **Aglomerația:** la un festival real vine din senzorii organizatorului (porți, plăți cashless, numărătoare Wi-Fi). În demo vine dintr-un **simulator**, iar tot ce provine din el poartă eticheta **„SIMULARE”**, cu ipotezele afișate.
- **Brandurile văd doar agregate**, cu un prag de minimum 10 persoane pe segment. Nu primesc date despre persoane. Festivalul alege ce statistici vede fiecare brand, dar nu poate coborî sub prag.
- **Locația:** poziția exactă a fanului nu pleacă de pe telefon. Serverul primește doar **zona** în care se află și **standul de lângă care e** (§7.4), și doar dacă fanul a acceptat.
- **Conținutul generat cu AI** e etichetat (Art. 9.2).

## 04 Cine folosește aplicația

| Utilizator | Ce aplicație | Pe ce |
|---|---|---|
| **Fan** | aplicație web pentru mobil (PWA, fără instalare) | telefonul lui |
| **Staff la stand** | „ecranul stației”: QR-ul rotativ + validarea premiilor | tabletă sau laptop la stand |
| **Brand** | panoul brandului | laptop |
| **Organizator** | consola: harta aglomerației, programul, premiile, frauda, plus ceasul și simulatorul pentru demo | laptop sau ecran mare |
| **Admin / moderator** (echipa organizatorului) | back-office-ul festivalului (F19): setup-ul festivalului, conținut, stații, coada de moderare UGC, jurnalul de audit | laptop |
| **Artist / label** | panoul artistului: fanii noi și pâlnia descoperirii | laptop |
| **Admin platformă** (echipa SIDEQUEST) | panoul de admin (F20): toate festivalurile, toți utilizatorii, roluri și permisiuni, integrări, setări globale, notificări, moderare escaladată, audit și securitate | laptop |

**Conturi:** fanul intră în continuare doar cu nickname (sesiune pe dispozitiv). Organizatorii, brandurile și artiștii au **cont cu email și parolă**, creat din **linkul de invitație** primit de la admin sau de la festival (§10.5). Staff-ul de la stații rămâne pe cheie de acces, fără cont.

## 05 Funcții

Prioritate: **P0** = trebuie să meargă cap-coadă până la ora 10. **P1** = după checkpoint, înainte de freeze. **P2** = doar dacă rămâne timp.

| # | Funcție | Ce înseamnă „gata” | Prio |
|---|---|---|---|
| F1 | **Onboarding** | Nickname (email opțional), genuri (din 12), artiști preferați (din lineup-urile trecute ale festivalului + căutare Deezer), „am 18+” da/nu, acord opțional pentru locație live (F22) și pentru notificări (F21). Telefonul, doar opțional și doar pentru SMS-uri despre schimbări de program (P2). Fără parolă: sesiune pe dispozitiv. | P0 |
| F2 | **Quest-uri înainte de festival** | Listă și hartă de oraș. Tipuri: vizită (magazin, cu QR), digital („alege-ți 5 concerte” — alimentează planificatorul; „invită un prieten”; „ascultă un artist nou”), foto (F13). Lanț complet → premiu. | P0 (vizită, digital) |
| F3 | **Check-in prin QR rotativ** | QR-ul de pe ecranul stației se schimbă la 20 s. Se scanează cu **camera nativă a telefonului** (codul e un link HTTPS), deci nu e nevoie de scanner în aplicație. Sub QR apare un cod de 6 caractere, pentru cazurile în care camera nu merge. | P0 |
| F4 | **Puncte, lanțuri, premii** | Puncte pe quest, lanțuri cu premiu, stoc pe premiu, cod unic de revendicare validat de staff pe ecranul stației. Premiile mari (bilet, întâlnire cu artistul) se dau prin tragere la sorți între cei care termină lanțul, ca să fie costul sub control. | P0 (puncte, cod) · P1 (tragere) |
| F5 | **Programul meu** | Marchezi concertele pe care vrei să le vezi; aplicația arată suprapunerile și „următorul tău concert, la X min de mers”. | P0 |
| F6 | **Planificatorul „Acum”** | Cele mai bune 3 quest-uri pe care le poți face acum fără să pierzi următorul concert, fiecare cu motive. Se recalculează la fiecare eveniment (§6). | **P0, inima produsului** |
| F7 | **Echilibrarea aglomerației** | Densitate pe zone. Zonă liberă → puncte duble. Zonă plină → quest-urile de acolo intră pe pauză. Brandul poate cere un boost pe ore liniștite, iar organizatorul îl aprobă (§7). Adminul poate limita câți oameni trimitem la un quest și într-o zonă; „Start quest” ține un loc 20 min (§7.5). | P0 (multiplicatori) · P1 (boost; limitele și „Start quest”, făcute pe 12 dec) |
| F8 | **Quest-uri muzicale** | Descoperă: un artist nou din genul tău, pe o scenă mică — asculți preview-ul (widget Deezer) și faci check-in la scenă în timpul setului. Alimentează metrica „fani noi” (§10). Ce piesă e asta?: o întrebare cu 4 variante, validată de jurnalul „acum se cântă” al scenei. | P0 (Descoperă) · P2 (Ce piesă e asta?, mutat din P1 ca să intre F18) · karaoke: tăiat |
| F9 | **Crew (grupul tău)** | Grup de 2–6 persoane, cu cod de intrare. Quest-uri de grup: N membri fac check-in la aceeași stație în 10 min. Vezi **zona** în care e fiecare prieten (din locația live sau din ultimul check-in), doar dacă e de acord. Prietenii nu văd poziția exactă. Premiu comun. | P1 |
| F10 | **Panoul brandului** | Pâlnia afișat → acceptat → check-in → finalizat → revendicat; vizite pe oră; segmente de gust (minimum 10 persoane); efectul boost-ului; rezumat AI cu cifre verificate (§13.6). | P0 (pâlnie, pe oră) · P1 (rest) |
| F11 | **Consola organizatorului** | Harta densității, alerte peste 85%, pauză pe quest, mutarea unui concert (declanșează replanificarea), stocul premiilor, semnalări de fraudă, ceasul de demo, simulatorul. **Modul regie:** butoane pentru scenele demo-ului (§17): fiecare setează ceasul, simulatorul și datele dintr-un singur click, cu sămânță fixă, plus „reset demo”. | P0 (hartă, ceas, program) · P1 (rest, regie) |
| F12 | **Simulatorul de mulțime** | Mii de participanți sintetici care urmează programul. Rulează cu și fără nudge-uri și compară vârfurile de aglomerație (§7.3). Toate rezultatele sunt etichetate „SIMULARE”. | P0 (densitate live) · P1 (comparația) |
| F13 | **Quest foto verificat cu AI** | Faci poza cerută (de ex. produsul brandului); Claude verifică dacă obiectul apare. Peste prag se acceptă; altfel merge la staff. Poza se șterge după decizie. | P2 |
| F14 | **„Noaptea ta”: recap video după festival** | Video 9:16 de 20–30 s, generat din evenimentele reale ale fanului: artiștii văzuți (check-in-uri la scene), quest-urile, punctele, crew-ul, artistul nou descoperit. Titlurile scurte le scrie Claude, doar din aceste fapte, cu garda de cifre. Se distribuie printr-un link scurt urmărit; distribuirea e și ea un quest. Etichetă „AI-assisted” în video. Varianta pentru crew: P2 (§9). | **P1** (recap individual) |
| F15 | **Panoul artistului și al labelului** | Pâlnia descoperirii pe artist: recomandat → preview ascultat → check-in la set → **fan nou** → link de streaming deschis → recap distribuit cu artistul în el. Comparație între artiștii de pe scenele mici (§10). | **P1** |
| F16 | **Copilotul „Spune ce vrei”** | Câmp de text (și chip-uri gata făcute) pe ecranul „Acum”. Claude transformă fraza în constrângeri structurate pentru planificator (`CopilotIntent`, §13.8). Calculul, cifrele și motivele rămân deterministe. Dacă LLM-ul nu răspunde, rămân chip-urile. | **P1** |
| F17 | **Asistentul de campanie pentru brand** | Brandul scrie obiectivul („300 de vizite între 15 și 18, public hip-hop, 200 de premii”). Claude propune 3 quest-uri cu toate câmpurile din §13.3, validate de reguli (zonă, stoc, vârstă). Simulatorul estimează vizitele (etichetat „SIMULARE”). Organizatorul aprobă. | P2 (în design și în pitch: P1 doar dacă P1 e gata la ora 16) |
| F18 | **Misiuni UGC: înainte, în timpul și după** | Quest-uri de tip `ugc`: fanul face o poză sau un clip de 5–15 s cerut de misiune. **Înainte:** „fitul tău de festival”, „crew reveal”, unboxing-ul kitului unui brand. **În timpul:** „momentul tău” la o scenă sau la un stand, acceptat doar dacă fanul are check-in acolo în ultimele 30 min (momentul e **ancorat** de check-in). **După:** momentele intră în „Noaptea ta”, iar cele partajate apar în galeria artistului și a brandului. Fanul alege pentru fiecare moment: privat, artist, brand sau public, și dacă permite repostarea cu credit. Moderare în coada staff-ului; Claude doar pre-sortează (P2). Detalii în §9.4. | **P1** (moment ancorat, recap, galerie, moderare manuală) · P2 (pre-moderare AI, vot „momentul serii”) |
| F19 | **Back-office-ul festivalului** | Setup-ul festivalului din CSV/JSON, cu validare pe rând; editor de quest-uri și premii (publicare, pauză, previzualizare); stații (secret, link de împerechere pentru tabletă, revocare); echipa festivalului și invitațiile pentru branduri și artiști (§10.5); chei de acces pentru staff-ul stațiilor; coada de moderare (F13, F18); revizuirea fraudei și anularea punctelor; căutarea unui fan, corecție de puncte cu motiv, ștergerea contului; setări și comutatoare (LLM, UGC, simulator); export CSV; **jurnal de audit** pentru orice acțiune de admin. Detalii în §10.4. | P0 (import, chei, stații) · P1 (editor, moderare, fraudă, audit, invitații) · P2 (suport fan, export) |
| F20 | **Admin platformă** | Panou pentru echipa SIDEQUEST, peste toate festivalurile: prezentare generală, festivaluri (cereri noi, aprobare, creare, module pornite, limite din contract), utilizatori (toate tipurile de cont), roluri și permisiuni (RBAC), integrări, setări globale, jurnalul global de notificări, moderare escaladată, audit și securitate (sesiuni, intrare ca alt utilizator, autentificări eșuate). Conturile partenerilor se creează din link de invitație. Detalii în §10.5. | P0 (`festival_id` peste tot în date, rolurile fixe pe server) · P1 (festivaluri, detaliu festival, utilizatori, invitație + cont cu parolă, audit) · P2 (matricea de roluri editabilă, intrare ca alt utilizator, 2FA, testul integrărilor) |
| F21 | **Notificări push, email, SMS** | Festivalul anunță o schimbare de program sau o veste. Alege canalele (push, email, SMS) și publicul: urmăritorii unui artist, participanții dintr-o zonă sau toți. Limite pe platformă: câte push-uri pe zi, ore de liniște, confirmare dublă pentru „toți”. Adminul vede totul și poate opri o trimitere. Detalii în §10.6. | P1 (push în aplicație la mutarea unui concert, email pentru invitații; notificările în valuri, făcute pe 12 dec, §10.7) · făcut pe 12 dec, deși era P2: Web Push cu aplicația închisă (§10.8) · P2 (email către fani, SMS) |
| F22 | **Locația live** | Cu acordul fanului, telefonul citește GPS-ul **cât timp aplicația e deschisă** și arată pe harta festivalului unde ești, quest-urile din jur și distanța până la ele. Zona ta se actualizează singură, fără check-in, iar lângă un stand apare cardul „Quest lângă tine”. Trei niveluri: zonă, lângă stand (GPS), la stand (QR). Pe fundal nu merge dintr-o aplicație web (§7.4). | P1 (poziție pe hartă, zona automată, „lângă stand”, distanța pe alei, poziția stațiilor măsurată pe teren) · P2 (recalibrarea la check-in) · P2 (mod „poziție simulată” pentru demo, dacă harta nu e pe sala de jurizare) |

**Ce am tăiat ca să încapă F14–F16:** karaoke (complet), foto (P1 → P2), asistentul de campanie rămâne P2. **Ca să încapă F18–F19:** Ce piesă e asta? (P1 → P2). **Ca să încapă F20–F22:** de decis de echipă (§21, întrebarea 8). Regula: **o funcție nouă intră doar dacă scoatem alta.**

**Conturi:** fanul intră cu nickname și are sesiune pe dispozitiv; login cu email sau cu biletul festivalului e pentru varianta reală. Partenerii (organizator, brand, artist) au cont cu email și parolă, creat din invitație (§10.5). În hackathon, cheile de acces pe rol rămân ca rezervă pentru demo, dacă invitațiile nu sunt gata.

### 5.1 Stadiul implementării (12 dec 2026)

„Gata” înseamnă că partea P0 funcționează în aplicație, pe laptop. Linkul public HTTPS și testul pe telefoane reale nu sunt făcute.

| # | Funcție | Prio | Stadiu | Ce merge | Ce lipsește |
|---|---|---|---|---|---|
| F1 | **Onboarding** | P0 | Gata | Nickname, genuri, artiști, 18+ | Căutarea Deezer; acordul pentru locație și notificări |
| F2 | **Quest-uri înainte de festival** | P0 | Parțial | Vizită cu QR, quest-uri digitale, lanț cu premiu | Harta orașului, „invită un prieten” |
| F3 | **Check-in prin QR rotativ** | P0 | Gata | QR la 20 s, cod de 6 caractere, anti-fraudă | Testul cu camera pe telefoane reale |
| F4 | **Puncte, lanțuri, premii** | P0 · P1 | Gata | Puncte, lanțuri, stoc, cod validat la stand | Tragerea la sorți (P1) |
| F5 | **Programul meu** | P0 | Parțial | Marcarea concertelor, următorul concert pe „Acum” | Suprapunerile |
| F6 | **Planificatorul „Acum”** | P0 | Gata | Top 3 fezabil, cu motive, recalculat live | — |
| F7 | **Echilibrarea aglomerației** | P0 · P1 | Gata | 2× sub 40%, pauză peste 85%, limite de persoane pe quest și pe zonă | Boost-ul brandului (P1), alerta, harta |
| F8 | **Quest-uri muzicale** | P0 · P2 | Parțial | Check-in la setul unui artist nou | Preview Deezer, pâlnia descoperirii, „Ce piesă e asta?” |
| F9 | **Crew** | P1 | Neînceput | — | Tot |
| F10 | **Panoul brandului** | P0 · P1 | Neînceput | — | Tot, inclusiv pâlnia și vizitele pe oră (P0) |
| F11 | **Consola organizatorului + regie** | P0 · P1 | Parțial | Ceas, aglomerație, mutarea concertelor | Harta, alertele, modul regie |
| F12 | **Simulatorul de mulțime** | P0 · P1 | Neînceput | O densitate de bază, etichetată „SIMULARE” | Simulatorul pe agenți (P0) și comparația cu/fără nudge |
| F13 | **Quest foto verificat cu AI** | P2 | Neînceput | — | Tot |
| F14 | **„Noaptea ta”: recap video** | P1 | Neînceput | — | Tot |
| F15 | **Panoul artistului și al labelului** | P1 | Neînceput | — | Tot, inclusiv metrica „fani noi” |
| F16 | **Copilotul „Spune ce vrei”** | P1 | Neînceput | — | Tot |
| F17 | **Asistentul de campanie** | P2 | Neînceput | — | Tot |
| F18 | **Misiuni UGC** | P1 · P2 | Neînceput | — | Tot |
| F19 | **Back-office** | P0 · P1 · P2 | Parțial | Quest-uri, premii, stații, import, fraudă, echipă, audit | Moderarea, setările, exportul, suportul |
| F20 | **Admin platformă** | P0 · P1 · P2 | Parțial | Conturi din invitație, roluri pe server, festival_id în date | Administrarea mai multor festivaluri |
| F21 | **Notificări** | P1 · P2 | Parțial | Notificări în aplicație și pe telefon (Web Push), în valuri, până se umplu locurile; pâlnia până la stand | Testul pe telefoane reale (cere link HTTPS), anunțul la mutarea unui concert, email, SMS |
| F22 | **Locația live** | P1 · P2 | Neînceput | Zona din check-in sau aleasă manual | GPS, harta, „Quest lângă tine” |

**Pe scurt:** 5 funcții gata, 7 parțiale, 10 neîncepute. Nu se mai construiesc toate; ordinea pentru orele rămase e în §16.1.

**Abateri de la specificație:** interfața folosește CSS simplu cu tokenii din Figma, nu Tailwind; partenerii intră cu cont din invitație, nu cu chei pe rol (a rămas doar `ORG_KEY`, ca rezervă pentru consolă); hărțile Leaflet nu sunt încă în aplicație.

## 06 Planificatorul adaptiv (F6)

Planificatorul e **determinist**, nu LLM. Așa e rapid, se poate testa și explică exact de ce a ales ceva.

### 6.1 Ce primește

- `now`, din ceasul aplicației (§12.3);
- zona în care ești (`z_u`), în ordinea asta: zona din locația live (F22, dacă e mai nouă de 3 min), ultimul check-in, zona aleasă de tine;
- programul tău (F5) și concertul următor din următoarele 120 min: scena, ora de start;
- densitatea pe zone (§7) și quest-urile disponibile, cu zonă, durată, puncte, etichete de gen, stoc și fereastră orară;
- matricea de timp de mers între zone, `walk(a, b)` în minute, pregătită ca date (§15);
- grupul tău: quest-urile de grup deschise și zona fiecărui membru (din locația live sau din ultimul check-in).

### 6.2 Fezabilitate

Dacă ai un concert care începe în următoarele 120 min, un quest `q` e fezabil doar dacă ajungi la timp:

```
slack = start(concert) − now − walk(z_u, z_q) − durata_q − walk(z_q, scena) − 10 min buffer
fezabil ⇔ slack ≥ 0
```

Dacă nu ai niciun concert marcat în acest interval, nu există constrângere de timp.

### 6.3 Scor

```
scor = puncte_q × m_aglomerație(z_q) × ritm_brand(q) × (0.6 + 0.4 · gust(u, q)) − 2 · ocol_min

gust(u, q)        = suprapunerea dintre genurile tale și etichetele quest-ului (Jaccard),
                    +0.5 dacă artistul sau brandul quest-ului e printre preferatele tale; limitat la 0–1
m_aglomerație(z)  = 2.0 dacă densitatea ρ < 0.40 · 1.0 dacă 0.40 ≤ ρ ≤ 0.85 · quest pe pauză dacă ρ > 0.85
                    (un boost aprobat ridică multiplicatorul la min. 1.5 în orele lui)
ritm_brand(q)     = vizite_țintă_până_acum / max(vizite_reale, 1), limitat la 0.8–1.5
                    (brandurile rămase sub ținta orară urcă puțin)
ocol_min          = walk(z_u, z_q) + walk(z_q, destinație) − walk(z_u, destinație),
                    unde destinația = scena următorului concert sau zona în care ești
```

- **Punctele afișate** = `puncte_q × m_aglomerație`, deci fanul vede „2×”.
- În top 3 intră **cel mult un quest de la același brand**.
- Ponderile sunt un punct de plecare și se calibrează în simulator.

### 6.4 Motive (fără LLM)

Motivele se construiesc din termenii care au contat cel mai mult în scor, după șabloane:

- „3 min de Main Stage, ajungi la timp pentru Artistul X (22:00)”;
- „2× puncte: zonă liberă acum”;
- „în genul tău: house”;
- „2 din crew-ul tău sunt deja în zona asta”.

### 6.5 Când se recalculează

- la orice check-in al tău sau al grupului;
- când îți schimbi programul;
- când organizatorul mută un concert;
- la actualizarea densității (la 60 s);
- la fiecare 5 min pe ceasul aplicației.

Clientul primește evenimentul prin SSE și cere din nou `GET /api/now`.

**Fallback:** dacă planificatorul dă eroare, se afișează quest-urile disponibile sortate după puncte, iar bannerul explică faptul că lista nu e personalizată.

## 07 Aglomerația (F7) și simulatorul (F12)

### 7.1 Densitate

`ρ(zonă) = oameni estimați în zonă / capacitatea zonei`. Capacitățile sunt date despre festival (§15).

| Sursă | La un festival real | În demo |
|---|---|---|
| Senzorii organizatorului (porți, cashless, Wi-Fi) | ✅ sursa principală, printr-un endpoint de import | ❌ |
| Check-in-urile și zona utilizatorilor aplicației (din locația live, §7.4), extrapolate cu rata de adopție | ✅ sursă secundară | ✅ |
| Simulatorul | ❌ | ✅, etichetat „SIMULARE” |

### 7.2 Praguri

- **sub 40%:** puncte duble;
- **peste 85%:** quest-urile din zonă intră pe pauză („plin acum, revino mai târziu”) și organizatorul primește o alertă.

### 7.3 Simulatorul

- **Model pe agenți**, cu pas de 1 minut. Implicit: 5.000 de participanți.
- Fiecare agent are 1–3 genuri, alege 4–6 concerte după genuri și se mișcă între zone după matricea de mers. Între concerte merge la standuri, după atractivitatea lor.
- O parte din agenți au aplicația (**adopție `a`**, implicit 0.30). Dintre ei, o parte urmează un nudge când îl văd (**conformare `c`**, implicit 0.25).
- **Ieșiri:** densitatea pe zone pe minut, vârful pe zonă, minutele peste 85% și vizitele pe brand pe oră. Toate se calculează **în două rulări, fără nudge și cu nudge**, cu aceeași sămânță aleatoare.
- **În pitch citim doar cifre ieșite dintr-o rulare reală a simulatorului**, cu `a` și `c` afișate. „Simulare cu ipoteze, nu măsurătoare.”
- **Trei ipoteze, nu una.** Rezultatul depinde aproape în întregime de `c`, pe care nu-l cunoaștem. Rulăm comparația pentru `c` = 0,10, 0,25 și 0,40 și arătăm toate trei rezultatele. Alături punem rata de start măsurată în valurile de notificări (§10.7), ca reper real. Ea nu înlocuiește `c`: măsoară cine apasă „Start quest”, nu cine își schimbă drumul.
- **În demo**, simulatorul trimite densitatea live, la ceas accelerat. Check-in-urile reale ale juriului se adaugă peste.

### 7.4 Locația live (F22)

**Ce se poate dintr-o aplicație web (PWA):**

| Situație | Merge? | De ce |
|---|---|---|
| Aplicația e deschisă pe ecran | ✅ | `navigator.geolocation.watchPosition`, pe HTTPS, după ce fanul acceptă în browser. Precizie tipică afară: 5–20 m; în mulțime și lângă scene metalice, mai slabă. |
| Aplicația e în fundal sau ecranul e blocat | ❌ | Browserele opresc GPS-ul paginilor care nu sunt pe ecran (iOS imediat, Android după câteva secunde). Nu există un API web de locație pe fundal. |
| Pe fundal, în varianta reală | doar aplicație nativă | iOS: permisiunea „Întotdeauna”; Android: locație pe fundal + notificare permanentă. Ambele trec prin review-ul magazinelor de aplicații și consumă baterie. Calea: un înveliș nativ (de ex. Capacitor) peste aceeași aplicație web, după hackathon. |

**Trei niveluri de proximitate.** GPS-ul singur nu poate spune „ești la standul Pulse”: afară greșește cu 5–20 m, iar standurile vecine sunt adesea mai aproape de atât. De aceea fiecare nivel folosește unealta potrivită:

| Nivel | Ce aflăm | Cu ce | Precizie | La ce folosește |
|---|---|---|---|---|
| **1. Zona** | „ești în Food Court” | GPS + poligonul zonei | bună afară (zonele au 50–150 m) | planificator (§6.1), densitate (§7.1), crew (F9) |
| **2. Lângă stand** | „ești la ~30 m de Pulse Drinks” | GPS + cerc în jurul stației | 15–30 m, după semnal | cardul „Quest lângă tine”, aglomerația la stand pentru brand |
| **3. La stand** | dovada prezenței | QR-ul rotativ de pe tabletă (§8) | exactă | puncte, premii, statistici verificate |

**Pregătirea hărții (o face festivalul în back-office):**

- **Harta e georeferențiată.** Organizatorul încarcă harta (SVG sau imagine) și fixează 3 puncte de control pe hartă și pe OpenStreetMap; din ele se calculează transformarea între pixeli și coordonate.
- **Pozițiile standurilor se măsoară pe teren, nu doar se desenează.** La montaj, cineva din staff stă 30 s la fiecare stație și apasă „Fixează poziția stației” pe ecranul stației. Telefonul sau tableta face media citirilor GPS din cele 30 s. Standurile și fanii sunt măsurați cu același GPS, în același loc, deci erorile se compensează parțial. Fără măsurare, rămâne poziția desenată, marcată „nemăsurată”.
- **Aleile se desenează ca un graf:** noduri la intersecții și la intrările în zone, muchii cu lungimea în metri. Graful înlocuiește matricea fixă `walk` dintre zone; matricea rămâne doar rezervă.

**Pe telefon, cât aplicația e deschisă:**

- **Citirea:** `watchPosition` cu precizie maximă și citiri de cel mult 5 s.
- **Filtrarea:** se ignoră citirile cu precizia peste 50 m și salturile mai rapide de ~3 m/s (mai repede decât merge un om). Poziția afișată e media ultimelor 4–5 citiri bune.
- **Precizia aproximativă:** pe iOS 14+ și Android 12+, fanul poate da doar locație aproximativă (eroare de kilometri). Dacă precizia e peste 1 km, aplicația explică ce trebuie pornit („Locație exactă”) și folosește zona din check-in până atunci.
- **Zona (nivelul 1):** zona se schimbă doar după 15 s în noul poligon sau când ești la cel puțin 10 m în interiorul lui, ca să nu sară la margine.
- **Lângă stand (nivelul 2):** cercul stației are raza `max(25 m, precizia citirii)`. Intri după 20 s în cerc; ieși abia la 10 m peste rază. Cât ești înăuntru, pe „Acum” apare cardul „Quest lângă tine: Pulse Drinks, 30 m”.
- **Recalibrarea la check-in:** când scanezi QR-ul unei stații, știm exact unde ești. Diferența dintre GPS și poziția măsurată a stației se aplică drept corecție pe următoarele 5 min, cât ești în aceeași zonă. Precizia crește exact când fanul circulă printre standuri.
- **Distanța afișată:** drumul cel mai scurt pe graful aleilor, de la poziția ta la stație, în metri și în minute (4 km/h ≈ 67 m/min): „2 min · 140 m”. Dacă precizia e slabă, textul devine „în zona standului”, fără metri.
- **Pe hartă:** un cerc de incertitudine, nu un punct fals de precis.

**Ce ajunge pe server:**

- `PUT /api/me/zone` cu `source: "gps"`, când se schimbă zona (cel mult o dată pe minut);
- `POST /api/me/proximity` `{ station_id, event: "enter" | "exit", accuracy_m }`, când intri în cercul unei stații sau ieși din el;
- **niciodată coordonatele.** Nici nu se trimit, nici nu se salvează.

Din aceste evenimente, serverul știe **ce utilizator e lângă ce stand** și de când. Le folosește pentru:

- **brand:** câți oameni sunt acum lângă standul lui și la scenele vecine, doar ca număr agregat (minimum 10, sub prag apare „sub 10”);
- **planificator:** quest-ul de lângă tine urcă în top;
- **anti-fraudă** (§8);
- **festival:** aglomerația pe stație, nu doar pe zonă.

Cine poate vedea lista nominală a celor de lângă un stand (doar sistemul, organizatorul, nimeni din exterior) e o decizie deschisă (§21, întrebarea 11). Până atunci, evenimentele nominale de proximitate se păstrează 24 h, apoi rămân doar agregatele pe oră.

**Fără acord, nimic nu se schimbă față de v0.3:** zona vine din ultimul check-in sau o alege fanul, iar nivelul 2 lipsește.

**Check-in-ul rămâne prin QR.** GPS-ul nu validează quest-uri: se poate falsifica ușor și nu deosebește două standuri vecine. Zona și proximitatea din GPS sunt doar semnale în plus la anti-fraudă.

**Ce nu merge dintr-o aplicație web (pentru varianta nativă):**

- **Beacon-uri Bluetooth la standuri** (precizie de 1–3 m): Safari nu poate scana Bluetooth, iar Chrome pe Android doar cu o setare experimentală. Intră în aplicația nativă, odată cu locația pe fundal.
- **NFC** („atinge telefonul de stand”): iPhone XS+ și Android deschid un link de pe un tag NFC fără aplicație, deci merge ca alternativă la QR. Un tag fix se poate însă copia, deci e un bonus, nu o dovadă mai bună decât QR-ul rotativ.

**În interior, GPS-ul practic nu merge.** Telefonul trece pe poziția din rețelele Wi-Fi, cu erori de 20–50 m. Asta contează pentru demo:

- **Înainte de eveniment (permis, nu e cod):** cu o aplicație de GPS de pe telefon, măsurăm precizia afară și în locul de jurizare.
- **Dacă locul are curte:** standurile de demo stau afară, iar harta Aurora se georeferențiază peste curte.
- **Altfel:** în sală arătăm nivelurile 1 și 3. Nivelul 2 îl arătăm cu comutatorul „Poziție simulată” din modul regie, etichetat „SIMULARE”, plus un video scurt filmat afară.

### 7.5 Locuri și „Start quest”

Adminul setează câți oameni vrea, pe quest și pe zonă. Fără limită setată, nu se schimbă nimic.

- **Limita pe quest** = persoane în total: cele cu loc ținut acum plus cele care au ajuns.
- **Limita pe zonă** = persoane trimise în același timp, prin toate quest-urile din zonă: cele cu loc ținut plus cele cu check-in în ultimele 30 min. Se eliberează singură.
- **„Start quest”** ține un loc 20 min. Dacă fanul renunță sau nu ajunge, locul se eliberează. Un fan ține un singur loc; dacă pornește alt quest, îl schimbă.
- Cine a pornit quest-ul primește punctele promise la start și intră chiar dacă zona s-a aglomerat între timp. Cine scanează fără start e refuzat doar dacă locurile quest-ului sunt ocupate.
- Numărarea și rezervarea sunt în aceeași tranzacție: ultimul loc îl ia un singur fan.

Duratele stau în `weights.yaml` (`places`).

**Scenele sunt zone.** Fiecare scenă are zona ei (Scena Mare = C, Scena Pădure = F, Scena Lac = G), deci limita se poate pune și pe o scenă. Limitele se setează în Admin → „Locuri și notificări” (ecranul Festival 22 din Figma).

**Ce înseamnă limita pe zonă.** Numără doar oamenii pe care îi trimitem noi acolo, prin quest-uri și notificări. Nu numără toți oamenii din zonă și nu oprește pe nimeni care merge singur la concert. Separat de ea, pauza automată de la 85% (§7.2) ține de aglomerația zonei, care în demo e simulată.

**În pitch spunem** „organizatorul decide câți oameni trimitem la fiecare scenă”, nu „limităm câți oameni sunt la scenă”.

## 08 Verificare și anti-fraudă (F3, F13)

- **Token QR:** `https://<host>/c/<station_id>.<w>.<sig>`, unde `w = floor(epoch / 20)` și `sig = HMAC-SHA256(secret_stație, station_id|w)`, primele 12 caractere în base64url. Serverul acceptă `w` și `w−1`, deci un cod e valid 20–40 s.
- **Codul de 6 caractere** de sub QR e derivat din același `w`, cu aceeași validitate.
- **Un singur check-in finalizat** pe utilizator, pe quest. Limită: maximum 10 încercări pe minut, de pe un dispozitiv.
- **Deplasare imposibilă:** două check-in-uri în zone la care nu se poate ajunge în timpul dintre ele (după matricea de mers) → check-in-ul primește un semnal de fraudă și apare în consola organizatorului. Nu se blochează automat.
- **Mai multe conturi pe același dispozitiv** → semnal de fraudă.
- **Check-in departe de zona GPS** (F22): dacă fanul are locația live pornită și ultima zonă GPS, mai nouă de 3 min, e la o distanță la care nu putea ajunge → semnal de fraudă. GPS-ul nu validează niciodată singur un quest.
- **Codurile de premiu** au 6 caractere, sunt de unică folosință, iar stocul scade într-o tranzacție, ca să nu se dea mai multe premii decât există. Staff-ul le validează pe ecranul stației.
- **Foto (F13):** Claude cu ieșire structurată `{ match, confidence, reason }`, prag `match && confidence ≥ 0.7`. Promptul cere să se verifice doar obiectul și să fie ignorate persoanele. Fără identificare de persoane. Poza se șterge după decizie. Dacă LLM-ul nu răspunde → merge la staff.
- **Ecranul stației:** în P0 cere tokenul curent de la server la 5 s. În P2 îl generează local, pentru Wi-Fi slab, cu secretul stației. Scanările făcute fără semnal se trimit când revine conexiunea; `w` din token dovedește când au fost făcute.

## 09 După festival: „Noaptea ta” (F14)

### 9.1 Ce conține

Un video vertical 9:16, 20–30 s, 1080×1920, generat pentru fiecare fan din **evenimentele lui reale**:

| Cadru | Durată | Conținut | Sursa |
|---|---|---|---|
| 1. Deschidere | 3 s | „Noaptea ta la Aurora, sâmbătă” | festivalul, ziua |
| 2. Artiștii tăi | 6–9 s | numele artiștilor la ale căror seturi ai făcut check-in, pe rând, cu scena și ora | check-in-uri la scene |
| 3. Descoperirea | 4 s | „Ai descoperit: Ostra” | quest Descoperă finalizat |
| 4. Momentul tău | 3–4 s | clipul sau poza aleasă de fan, fără sunet, cu ancora („Scena mică · 22:14”); cadrul lipsește dacă fanul n-are un moment aprobat | F18 |
| 5. Quest-urile | 4 s | numărul de quest-uri, punctele, premiul câștigat | evenimente |
| 6. Crew-ul | 3 s | nickname-urile din crew, premiul de grup | crew |
| 7. Final | 3 s | „Ne vedem la anul” + link scurt + eticheta **„AI-assisted”** | — |

- **Titlurile scurte** („O noapte de house, fără nicio coadă”) le scrie Claude, cu ieșire structurată, primind **doar** faptele de mai sus. Garda de cifre (§13.6) se aplică și aici. Dacă LLM-ul nu răspunde, se folosesc titluri fixe.
- **Vizual:** grafică animată din design system (culori, tipografie, forme), plus momentul filmat chiar de fan (F18), doar dacă l-a ales. **Fără fețe, voci sau imagini generate cu AI ale unor persoane reale.**
- **Audio:** un loop de 30 s făcut de echipă sau primit de la organizator (Art. 9.1: materialele oficiale Global Records se pot folosi doar în cadrul evenimentului). Nu folosim alte piese.
- **Randare:** `ffmpeg` pe server, cu șablon fix (cadre PNG + text ASS + audio). Țintă: < 15 s pe recap.
- **Fallback:** dacă `ffmpeg` eșuează, ecranul „Noaptea ta” se afișează ca pagină animată în aplicație și se poate descărca o imagine PNG 9:16.

### 9.2 Distribuirea

- Butonul „Postează” deschide meniul nativ de share al telefonului cu fișierul video și linkul scurt `/r/{share_id}`.
- Linkul scurt deschide o pagină publică cu recap-ul (fără date personale în afară de nickname, doar cu acordul fanului) și butoanele „Vreau și eu la anul” și „Ascultă artistul descoperit”.
- Fiecare deschidere a linkului e un eveniment `share_open`. **Reach-ul pe care îl afișăm = deschideri măsurate**, nu vizualizări estimate pe TikTok.
- Distribuirea e un quest de după festival: puncte și o intrare la tragerea la sorți.

### 9.3 Recap pentru crew și pentru artist

- **Crew (P2):** un singur video cu toți membrii și premiul de grup.
- **Artist (P2):** clip 9:16 „Fanii noi de aseară”, doar cu cifre agregate (≥ 10), pentru postat de artist sau de label.

### 9.4 Misiuni UGC (F18)

**Ideea:** brandurile și labelurile plătesc deja pentru conținut făcut de fani, dar nu pot verifica de unde vine. La noi, fiecare moment din festival e **legat de un check-in real**: știm că a fost filmat la scena X, în timpul setului lui Y. Pentru Global, asta înseamnă conținut verificat cu artiștii din roster, adică tema „Jackpot” de la HACKSTAGE.

| Faza | Misiuni (exemple) | Verificare | Puncte |
|---|---|---|---|
| **Înainte** | „Fitul tău de festival” (poză); „Crew reveal” (poză cu crew-ul, cel puțin 2 membri în aplicație); unboxing-ul kitului Pulse, după check-in-ul la magazin | moderare | la aprobare |
| **În timpul** | „Momentul tău la Ostra” (clip 5–15 s la scena mică); „Arată-ne standul Volta” (poză sau clip la stand) | **ancoră:** check-in la aceeași scenă sau stație în ultimele 30 min, plus moderare | la aprobare, 2× în zonele libere (F7) |
| **După** | „Alege momentul serii tale” (intră în recap); „Postează «Noaptea ta»” (F14); „Momentul serii” votat de crew sau ales de artist (P2) | evenimente | la distribuire sau la selecție |

**Fluxul unui moment:**

- Fanul deschide misiunea și filmează cu **camera nativă** (`<input type="file" accept="image/,video/" capture>`). Nu facem cameră în aplicație.
- Alege **cu cine partajează:** doar eu (implicit), artistul, brandul sau public. Separat, bifează dacă permite **repostarea cu credit** („@mara”). Fără bifă, momentul nu ajunge în nicio galerie.
- Serverul verifică ancora (check-in valid la locul misiunii, în ultimele 30 min) și lungimea (≤ 15 s, ≤ 50 MB). Apoi transcodează cu `ffmpeg` la 720×1280 H.264, **fără sunet**, și scoate o imagine de previzualizare.
- Momentul intră în **coada de moderare** (F19). Staff-ul aprobă sau respinge, cu un motiv. În P2, Claude pre-sortează (`{ safe, matches_mission, reason }`) și staff-ul vede întâi ce e marcat; decizia finală rămâne la om.
- Aprobat → puncte, eveniment `ugc_approved`. Momentul apare în galeria artistului sau a brandului **doar** dacă fanul a ales asta.

**În „Noaptea ta” (F14):** un cadru nou de 3–4 s, „Momentul tău”, cu primul moment aprobat ales de fan. Clipul rulează **fără sunetul original**: peste el merge loop-ul echipei, ca să nu redistribuim muzica artiștilor.

**Pentru branduri și artiști:** o filă „De la fani” în panoul lor, cu momentele aprobate și partajate cu ei, ancora („Scena mică, setul Ostra, 22:14”) și dreptul de repostare. Cifre noi, din evenimente: momente trimise, aprobate, partajate cu brandul sau artistul și cu drept de repostare.

**Reguli:**

- Momentele sunt **private implicit**. Fanul își poate retrage oricând un moment; atunci dispare din galerii și din recap-urile viitoare.
- **Fără identificare de persoane:** nici moderarea, nici AI-ul nu recunosc fețe. Momentele în care apar în prim-plan alte persoane decât crew-ul se resping (regulă de moderare).
- Fără muzică: sunetul original nu se păstrează nicăieri.
- Quest-urile UGC cu brand de alcool sunt doar 18+.
- **Fallback:** dacă transcodarea eșuează sau clipul e prea mare, se cere o poză; dacă upload-ul nu merge pe Wi-Fi slab, momentul rămâne în telefon și se reîncearcă.

## 10 Artiști și label (F15)

### 10.1 Definiția „fanului nou”

Un **fan nou** al artistului X este un utilizator care:

- **nu** a ales artistul X în onboarding și nu l-a marcat în program înainte de recomandare;
- a primit o recomandare cu X (quest Descoperă sau un motiv „în genul tău”);
- a făcut **check-in la setul lui X**, în fereastra setului.

E o definiție strictă și verificabilă. O afișăm exact așa în panou, ca labelul să știe ce numărăm.

**O singură definiție.** În Figma, ecranul Artist 03 folosește una mai largă („a scanat la setul tău sau te-a urmărit în aplicație”). Valabilă e cea de aici; textul din Figma se aliniază înainte de pitch.

### 10.2 Pâlnia descoperirii

`recomandat → preview ascultat (widget Deezer) → check-in la set (fan nou) → link de streaming deschis (după festival) → recap distribuit cu artistul în el`

- Pe artist: fiecare treaptă, rata de conversie, genurile din care vin fanii noi (doar segmente ≥ 10).
- **Comparația între artiștii de pe scenele mici:** cine convertește cel mai bine recomandarea în prezență la set. Pentru label, asta e informație de booking și de promovare.
- Linkul de streaming e un link spre profilul Deezer al artistului; măsurăm doar deschiderea linkului, nu ce se întâmplă după.

### 10.3 Cine vede panoul

Labelul și managementul artistului, doar pentru artiștii lor. În demo: artiști fictivi. Dacă organizatorul oferă materiale oficiale, putem încărca artiști reali din roster-ul Global Records, doar pe durata evenimentului.

### 10.4 Back-office (F19)

Aceeași aplicație web (`/admin`), pe laptop, pentru echipa unui festival. Intrarea se face cu **contul** primit prin invitație (§10.5); staff-ul stațiilor intră cu o cheie de acces legată de stație. Rolurile sunt cele din §10.5: Owner festival, Editor program și hartă, Moderator, Staff stație, Analist. Totul e limitat la festivalul lor.

| Modul | Ce face | Prio |
|---|---|---|
| **Setup festival** | importă zone, scene, program, stații, branduri, quest-uri și premii din CSV/JSON; arată erorile pe rând înainte să salveze | P0 (prin scriptul de import), P1 (în interfață) |
| **Quest-uri și premii** | creează, editează, publică, pune pe pauză; previzualizare ca pe telefonul fanului; stoc și ferestre orare | P1 |
| **Stații** | generează secretul stației și linkul de împerechere pentru tabletă; revocă o tabletă pierdută | P0 |
| **Echipa și partenerii** | invită membri în echipa festivalului; invită branduri și artiști (link); aprobă sau respinge brandurile care cer să intre; setează pe fiecare brand câte quest-uri și boost-uri are și ce statistici vede | P1 |
| **Chei de acces** | chei pentru stații și, ca rezervă de demo, chei pe rol; fiecare cheie se vede o singură dată | P0 |
| **Moderare** | coada de momente UGC și poze (F13, F18): aprobă, respinge cu motiv, vezi ancora | P1 |
| **Fraudă** | semnalările din §8: confirmă sau ignoră; anularea punctelor se face cu motiv | P1 |
| **Suport fan** | caută după nickname; corecție de puncte cu motiv; ștergerea contului și a momentelor (GDPR) | P2 |
| **Setări** | pragurile de aglomerație, comutatoare (LLM, UGC, simulator, pre-moderare AI), modul „doar listă” (planificator oprit) | P1 |
| **Export** | CSV cu agregatele pentru brand și artist (aceleași reguli: segmente ≥ 10) | P2 |
| **Jurnal de audit** | cine, ce, când, valoarea veche și cea nouă, pentru orice acțiune de admin; nu se poate edita | P1 |

Toate acțiunile de admin trec prin același API, cu verificarea rolului pe server. Interfața doar ascunde ce nu ai voie să faci.

### 10.5 Admin platformă (F20)

Panoul echipei SIDEQUEST, peste toate festivalurile. Ecranele sunt în Figma, pagina „Admin platformă” (A01–A18).

**Multi-festival.** Fiecare rând din baza de date are `festival_id`. Un festival trece prin stările `cerere → în pregătire → live → încheiat → arhivat`. Aplicația fanului se deschide pe un singur festival, după link (`/f/{slug}`). În demo, doar Aurora e live; celelalte festivaluri sunt date de exemplu.

**Ecranele:**

| # | Ecran | Ce face | Prio |
|---|---|---|---|
| A01 | Prezentare generală | festivaluri active, participanți acum, check-in-uri pe oră, costul AI față de plafon; starea integrărilor; „De rezolvat” | P1 |
| A02 | Festivaluri | lista pe stări; cererile noi (aprobă și invită, cere detalii, respinge); planul implicit pentru festivalurile noi | P1 |
| A03 | Detaliu festival | modulele pornite (oraș, planificator, locație live, simulator, UGC, recap, copilot, push, email, SMS, chat, foto AI); limitele din contract (participanți, branduri, quest-uri și boost-uri pe brand, emailuri, credite SMS, plafon AI, stocare); echipa; suspendare; ștergerea datelor | P1 |
| A04 | Utilizatori | toate conturile, pe tip; emailurile apar mascate; panou cu accesul pe festivaluri, 2FA, sesiuni; schimbă rolul, link de resetare a parolei, export GDPR, suspendare | P1 (listă, suspendare) · P2 (rest) |
| A05 | Roluri și permisiuni | rolurile de mai jos, cu matricea modul × acțiune (vede, creează, editează, aprobă, șterge) | P0 (roluri fixe în cod) · P1 (matricea afișată) · P2 (editabilă) |
| A06 | Integrări | Claude, Deezer, hărți OSM, email, SMS, Web Push, stocare media, ffmpeg, API pentru senzori: stare, ultimele 4 caractere ale cheii, consum, „Testează” | P1 (stare) · P2 (test, rotirea cheii) |
| A07 | Setări generale | valorile implicite: praguri de aglomerație, QR, confidențialitate, UGC, notificări, AI; cele cu lacăt nu pot fi schimbate de festival | P1 |
| A08 | Notificări | jurnalul tuturor trimiterilor (§10.6): canal, public, progres, cost, eșecuri; „Oprește trimiterea” | P1 |
| A09 | Moderare | coada globală: clipuri UGC, raportări, bannere de brand, cazuri escaladate de festivaluri | P1 |
| A10 | Audit și securitate | jurnalul de audit, sesiunile active, intrările ca alt utilizator, autentificările eșuate, cheile stațiilor | P1 (jurnal) · P2 (rest) |
| A11 | Adaugă festival | creează festivalul și trimite invitația owner-ului | P1 |
| A12 | Intră ca organizator | suport: vezi ce vede organizatorul, cu motiv obligatoriu, 30 min, email către el, totul în audit | P2 |
| A13 | Autentificare | email și parolă, mesajul de blocare după încercări greșite, „Resetează” (link de 30 min) | P1 |
| A14 | Invitația (`/invite/{token}`) | festivalul și rolul, emailul din invitație, parola nouă cu indicator, acordul, „Creează contul” | P1 |
| A15 | Contul meu | profil, schimbarea parolei, 2FA, sesiunile active | P1 (parola) · P2 (rest) |
| A16 | Parteneri | brandurile, artiștii și labelurile de pe toate festivalurile, cu festivalurile în care sunt aprobați | P2 |
| A17 | Consum și contracte | rolul Finanțe: cost AI, SMS, emailuri, stocare, pe festival și față de limitele din contract | P2 |
| A18 | Înscrie un festival (pagină publică) | formularul prin care un festival cere să intre; cererea apare în A02 | P2 |

**Roluri.** Rolurile sunt fixe pe server; matricea din A05 doar le arată și, în P2, le poate ajusta.

| Nivel | Rol | Scope | Ce poate, pe scurt |
|---|---|---|---|
| Platformă | **Super admin** | tot | tot; rolul nu se poate șterge |
|  | **Suport platformă** | tot, fără setări și integrări | utilizatori, moderare, intrare ca alt utilizator |
|  | **Finanțe** | tot, doar citire | contracte, limite, consum SMS și AI |
| Festival | **Owner festival** | festivalul lui | tot în festival: program, hartă, parteneri, notificări, echipă |
|  | **Editor program și hartă** | festivalul lui | program (inclusiv mutarea concertelor), hartă, quest-uri |
|  | **Moderator** | festivalul lui | coada de moderare, fraudă |
|  | **Staff stație** | stația lui | ecranul stației, validarea premiilor; fără statistici |
|  | **Analist** | festivalul lui | doar statistici |
| Parteneri | **Owner brand** | brandul lui, în festivalurile care l-au aprobat | pagina brandului, quest-uri în limita contractului, cereri de boost, statistici permise de festival, chat cu organizatorul |
|  | **Editor brand** | idem | ca Owner brand, fără echipă și fără ștergeri |
|  | **Artist** | el însuși | panoul artistului (F15), clipuri partajate cu el |
|  | **Manager artist / label** | artiștii lui | ca Artist, pentru mai mulți artiști |

**Reguli peste orice rol:**

- Permisiunea se verifică **pe server, la fiecare cerere**: rolul, plus `festival_id` și `scope_id` (brandul, artistul sau stația).
- Ce statistici vede un brand stabilește festivalul. Rolul dă doar plafonul. Segmentele sub 10 persoane nu apar nimănui.
- Notificările către participanți le trimite doar festivalul (Owner sau Editor). Brandurile și artiștii **cer**, festivalul aprobă.
- Orice schimbare de rol, limită, modul sau setare intră în jurnalul de audit, cu valoarea veche și cea nouă.

**Invitația și contul:**

- Adminul (pentru owner-ul unui festival) sau festivalul (pentru echipă, branduri, artiști) creează invitația: email, rol, scope.
- Serverul generează un token aleator, salvează doar hash-ul lui și trimite linkul `/invite/{token}` pe email. În hackathon linkul se poate și copia din interfață, o singură dată.
- Linkul expiră după 7 zile și e de unică folosință. Invitatul își alege parola (minimum 10 caractere) și intră direct în panoul lui.
- Parolele se salvează doar ca hash, cu `hashlib.scrypt` din biblioteca standard (fără dependență nouă). Adminul nu vede parole; resetarea trimite un link valabil 30 min.
- 2FA cu aplicație de autentificare (TOTP) e P2. Pentru Super admin și Owner festival devine obligatoriu în varianta reală.
- Sesiunea e un cookie `HttpOnly`, `Secure`, `SameSite=Lax`, valabil 12 h. După 10 parole greșite în 15 min, contul se blochează 15 min și apare în A10.

**Integrările și secretele.** Cheile (Claude, email, SMS, VAPID pentru Web Push, stocare) stau în `.env`, ca până acum. Ecranul A06 arată doar starea, ultimele 4 caractere și consumul; nu primește și nu afișează chei. Rotirea cheilor din interfață (salvate criptat cu o cheie-mamă din `.env`) e pentru varianta reală.

### 10.6 Notificări (F21)

**Cine trimite:** Owner festival sau Editor program. Brandurile și artiștii cer o notificare (de ex. sondajul artistului, happy hour-ul unui brand), iar festivalul o aprobă.

**Canale:**

| Canal | Cum | Limitări | Prio |
|---|---|---|---|
| **În aplicație** | evenimentul SSE `broadcast` + banner pe „Acum” | doar cu aplicația deschisă | P1 |
| **Web Push** | Service Worker + chei VAPID, cu acordul fanului | pe iPhone merge doar dacă fanul a adăugat aplicația pe ecranul principal (iOS 16.4+); pe Android merge din browser | făcut pe 12 dec (§10.8); era P2 |
| **Email** | furnizor de email tranzacțional, domeniu cu SPF și DKIM | doar fanii care și-au lăsat emailul; link de dezabonare în fiecare mesaj | P1 (invitații) · P2 (către fani) |
| **SMS** | gateway SMS, din creditele festivalului | doar fanii care și-au lăsat telefonul pentru asta; doar schimbări de program și siguranță | P2 |

**Publicul:**

- **urmăritorii unui artist:** fanii care l-au ales în onboarding, i-au marcat setul în program sau l-au urmărit din pagina lui;
- **participanții dintr-o zonă** (după zona din §7.4 sau din ultimul check-in);
- **toți participanții** festivalului.

**Fluxul la mutarea unui concert** (nefăcut încă: mutarea replanifică „Acum”, dar anunțul public nu există): Editorul mută setul în consolă → evenimentul `set_changed` replanifică „Acum” (§6.5) → apare propunerea „Anunță public”, cu textul gata scris din șablon („Nova Kairo urcă la 22:10, nu la 21:40”) → Editorul alege canalele și publicul → vede numărul de destinatari și costul SMS → confirmă (de două ori, dacă publicul e „toți”) → trimiterea apare în A08.

**Limite (setările globale, A07):** maximum 4 push-uri pe participant pe zi; ore de liniște 01:00–09:00, în afară de mesajele de siguranță; SMS doar pentru schimbări de program și siguranță; o trimitere începută se poate opri, dar ce a ajuns deja pe telefoane rămâne.

### 10.7 Notificări în valuri (F21)

Organizatorul apasă „Trimite notificări” la un quest care are o limită (pe quest sau pe zona lui). Apoi:

- **Câți:** locurile libere împărțite la rata de start. La primul val rata e o presupunere (30%); după aceea contează tot mai mult rata măsurată.
- **Cui:** fani cu aplicația deschisă sau cu notificările pe telefon pornite (§10.8), care n-au făcut quest-ul, n-au alt quest pornit și **nu ratează concertul următor**. Întâi cei din zone aglomerate, cărora le place genul și care sunt aproape.
- **Ce vede fanul:** notificarea → pop-up „Start quest” (`/q/{quest_id}`) → loc ținut → QR la stand.
- **Când pleacă valul următor:** după 3 min, dacă locurile rămase nu se pot umple din notificările încă deschise.
- **Când se oprește:** la limită. Reia singur dacă se eliberează un loc. Așteaptă și cât zona trece de 85%, cât quest-ul e pe pauză sau în orele de liniște.

Un fan primește o singură notificare pentru același quest și cel mult 4 pe zi. O notificare fără răspuns dispare după 10 min.

**Ce măsurăm:** notificați → au deschis → au dat start → au ajuns → au venit din altă zonă, plus timpul până la stand. Toate din evenimente înregistrate, fără estimări. Adminul vede doar totaluri, fără nume.

**Ce nu demonstrează:** că ar fi ajuns acolo din cauza notificării. Pentru asta, în pilot lăsăm un grup mic fără notificare și comparăm.

**Canale:** aplicația deschisă (banner) și telefonul (§10.8). Aceeași invitație, același link.

### 10.8 Web Push: cu aplicația închisă (F21)

- **Acordul:** fanul apasă „Pornește notificările” pe „Acum”; abia atunci întreabă browserul. Le poate opri oricând din același loc, iar abonarea se șterge de pe server.
- **Cui trimitem:** doar cui a folosit aplicația în ultimele 6 h. Altfel probabil nu mai e la festival.
- **De unde a plecat:** dacă zona fanului e mai veche de 60 min, o tratăm ca necunoscută. Nu apare distanța în notificare și nu e numărat la „din altă zonă”.
- **Fără dubluri:** cu aplicația în față, fanul vede doar bannerul (pe iPhone apar ambele, fiindcă Safari cere o notificare la fiecare trimitere).
- **Dacă nu ajunge:** telefonul dezabonat se șterge; după 3 eșecuri la rând nu mai încercăm până redeschide aplicația. Cine n-a primit-o pe niciun canal nu e numărat la „notificați”. „Trimise pe telefon” = acceptate de serviciul browserului; nu știm dacă fanul le-a și văzut.
- **Confidențialitate:** conținutul e criptat pentru telefonul fanului. Trimiterea trece prin serviciul browserului (Google, Apple, Mozilla, Microsoft), care vede doar adresa abonării. Serverul acceptă doar adresele acestor servicii.
- **Chei:** `VAPID_PRIVATE_KEY` în `.env`; fără ea, serverul generează una în `data/`. La o mutare a serverului se păstrează aceeași cheie, altfel telefoanele se re-abonează la prima deschidere.
- **Condiții:** link HTTPS (pe `localhost` merge fără). Pe iPhone, doar din aplicația adăugată pe ecranul principal (iOS 16.4+).

## 11 AI în produs

Regulamentul cere folosirea AI. Îl folosim unde aduce valoare reală, nu decorativ, și **niciodată ca sursă de cifre**.

| Unde | Ce face Claude | Ce NU face | Fallback | Prio |
|---|---|---|---|---|
| **Copilot** (F16) | transformă fraza fanului în `CopilotIntent`: timp disponibil, ce vrea (mâncare, merch, artist, liniște), cu cine, cât vrea să meargă | nu alege quest-urile, nu calculează timpi | chip-uri gata făcute | P1 |
| **Recap** (F14) | scrie 3–5 titluri scurte din faptele serii | nu inventează artiști sau cifre (garda §13.6) | titluri fixe | P1 |
| **Rezumat pentru brand** (F10) | rezumă agregatele în 3 fraze | nu adaugă cifre care nu sunt în date | șablon fix | P1 |
| **Asistent de campanie** (F17) | propune quest-uri cu toate câmpurile | nu le publică singur; organizatorul aprobă | formular manual | P2 |
| **Foto** (F13) | verifică dacă obiectul apare în poză | nu identifică persoane | coada staff-ului | P2 |
| **Pre-moderare UGC** (F18) | sortează coada: `{ safe, matches_mission, reason }` pe imaginea de previzualizare | nu aprobă singur, nu identifică persoane | coada staff-ului, în ordine cronologică | P2 |

- Toate apelurile: SDK-ul `anthropic`, model `claude-opus-5-5`, **structured outputs** (`client.messages.parse()` cu pydantic), efort `low`.
- **Nimic din fluxul P0 nu depinde de LLM.**
- **Stadiu la 12 dec: aplicația nu folosește încă AI nicăieri.** Niciunul dintre apelurile din tabel nu e construit. Dacă regulamentul cere AI în produs, nu doar la dezvoltare, cel mai ieftin de făcut e **rezumatul pentru brand**, odată cu panoul brandului (§16.1, punctul 1). Formularea exactă din regulament se verifică înainte.
- Fiecare apel e logat (fără date personale), ca să putem arăta în `AI_USAGE.md` unde și cum am folosit AI-ul în produs, nu doar în dezvoltare.

### 11.1 Copilotul, pas cu pas

- Fanul scrie: „am 40 de minute, vreau să mănânc și să prind Nova Kairo”.
- Claude întoarce `{ "minutes": 40, "wants": ["food"], "must_attend_set": "s-31", "max_walk_min": null, "with_crew": false }`.
- Planificatorul filtrează quest-urile după `wants`, aplică fezabilitatea cu concertul cerut și întoarce top 3, cu motive din șabloane.
- Ecranul arată „Am înțeles: 40 min · mâncare · Nova Kairo la 22:00”, ca fanul să vadă ce a înțeles AI-ul și să corecteze.

## 12 Arhitectură

```
 telefon fan (PWA)   ecran stație (tabletă)   panouri brand/artist · consolă · back-office
        │                       │                              │
        └────────── HTTPS REST + SSE (/api/events) ────────────┘
                                │
                ┌───────────────▼────────────────────────────────┐
                │ Backend FastAPI                                │
                │  quests/    catalog, stări, lanțuri, premii    │
                │  checkin/   tokenuri QR, anti-fraudă            │
                │  planner/   F6: fezabilitate, scor, motive     │
                │  crowd/     densitate, praguri, boost          │
                │  sim/       simulator pe agenți (F12)           │
                │  crews/     grupuri și quest-uri de grup        │
                │  llm/       copilot, titluri recap, rezumat, foto│
                │  recap/     F14: video 9:16 (ffmpeg), linkuri  │
                │  artists/   F15: fani noi, pâlnia descoperirii │
                │  ugc/       F18: upload, ancoră, transcodare   │
                │  admin/     F19: setup, chei, moderare, audit  │
                │  platform/  F20: festivaluri, utilizatori, RBAC │
                │  auth/      invitații, parole, sesiuni         │
                │  notify/    F21: în aplicație, push, email, SMS│
                │  clock.py   ceasul aplicației (§12.3)            │
                └───────────────┬────────────────────────────────┘
                                │
                 data/app.db (SQLite) · content/*.csv (festival, quest-uri, branduri)
```

### 12.1 Stack

- **Backend:** Python 3.11, FastAPI, `uv`, SQLite, SSE (`sse-starlette`), `numpy` pentru simulator, `pydantic`, **`ffmpeg`** pentru recap (instalat pe serverul de deploy; verificat la ora 1).
- **Frontend:** Vite, React, TypeScript, Tailwind, Leaflet (harta orașului cu tile-uri OpenStreetMap, cu atribuire; harta festivalului ca imagine SVG cu `CRS.Simple`), TanStack Query.
- **LLM:** Claude prin SDK-ul `anthropic`, model `claude-opus-5-5`, structured outputs (`client.messages.parse()` cu pydantic), efort `low`. Utilizările sunt în §11: copilot, titlurile recap-ului, rezumatul pentru brand (P1), asistentul de campanie și foto (P2). Planificatorul, cifrele și motivele sunt deterministe.
- **Deezer API** (public, fără cheie): artiști, genuri și widget-ul oficial de preview pentru quest-ul Descoperă. Nu descărcăm și nu redistribuim audio.
- **Notificări și conturi (F20, F21):** email printr-un furnizor tranzacțional (API HTTP, fără SDK nou, cheia în `.env`); Web Push cu chei VAPID (biblioteca `pywebpush`, aprobată și adăugată pe 12 dec); SMS printr-un gateway (P2). Parolele: `hashlib.scrypt` din biblioteca standard.
- **Locație (F22):** `navigator.geolocation.watchPosition` în browser, poligoanele zonelor verificate pe telefon. Fără serviciu extern.
- **Deploy:** **public, pe HTTPS, e obligatoriu**. Juriul scanează cu telefoanele lui, iar linkul din QR trebuie să se deschidă de oriunde. Plus hotspot mobil de rezervă și un video de backup al demo-ului.

### 12.2 Persistență

Un singur SQLite, `data/app.db`. Toate tabelele de festival au coloana `festival_id`. Tabele noi în v0.4: festivals, festival_modules, festival_limits, accounts (parteneri și admini), memberships (cont × rol × festival × scope), invitations, sessions, login_attempts, follows, broadcasts, broadcast_deliveries, proximity_events (păstrate 24 h), proximity_hourly (agregate), walk_graph (nodurile și muchiile aleilor). Tabelele din v0.3: users, crews, quests, quest_states, checkins, rewards, claims, boosts, density_snapshots, fraud_flags, recaps, share_events, discovery_events, ugc_moments, moderation_events, access_keys, audit_log. Fișierele (clipuri transcodate, previzualizări, recap-uri) stau în `data/media/`; originalele se șterg după transcodare.

### 12.3 Ceasul aplicației

Toată logica dependentă de timp folosește `clock.now()`, niciodată ceasul sistemului. Organizatorul poate seta ora festivalului (de ex. „sâmbătă 21:20”) și viteza (1×–60×). Fără asta, demo-ul nu poate arăta „festivalul în desfășurare” la ora jurizării.

## 13 Contracte de date

Se scriu **primele** la eveniment (pydantic + TS), cu fixture-uri: `festival.sample.json`, `quests.sample.json`, `now.sample.json`, `brandstats.sample.json`, `recap.sample.json`, `artiststats.sample.json`, `copilot.sample.json`, `ugc.sample.json`, plus în v0.4 `festivaladmin.sample.json`, `account.sample.json`, `broadcast.sample.json`.

### 13.1 API

| Metodă | Ruta | Ce face |
|---|---|---|
| `POST` | `/api/users` `{ nickname, email?, genres[], artists[], is_adult, location_consent }` | `{ user_id, token }` |
| `GET` | `/api/me` | profil, puncte, crew |
| `PUT` | `/api/me/schedule` `{ set_ids[] }` | programul meu (F5) |
| `PUT` | `/api/me/zone` `{ zone_id, source: "manual"\|"gps", accuracy_m? }` | zona aleasă manual sau calculată pe telefon din GPS (§7.4); fără coordonate |
| `POST` | `/api/me/proximity` `{ station_id, event: "enter"\|"exit", accuracy_m }` | F22: intrare în cercul unei stații sau ieșire din el (§7.4); fără coordonate |
| `POST` | `/api/admin/stations/{id}/position` `{ lat, lng, samples, accuracy_m }` | F22: poziția stației măsurată pe teren (media pe 30 s) |
| `PUT` | `/api/me/follows` `{ artist_ids[] }` · `PUT /api/me/notifications` `{ push?, email?, phone? }` | F21: artiștii urmăriți, canalele acceptate |
| `GET` | `/api/festival` | `Festival` (§13.2) |
| `GET` | `/api/quests?phase=pre\|festival` | `[QuestView]` |
| `GET` | `/api/now` | `Now` (§13.4) |
| `POST` | `/api/quests/{id}/start` · `/api/quests/{id}/cancel` | „Start quest” · renunță la loc → `StartResult { ok, hold_until, error }` (§7.5) |
| `GET` `POST` | `/api/invite` · `/api/invites/{id}` `{ action: "open"\|"dismiss" }` | notificarea deschisă a fanului (§10.7) |
| `GET` `PUT` `DELETE` | `/api/push/key` · `/api/me/push` `{ endpoint, keys }` | cheia publică · abonează sau dezabonează telefonul (§10.8) |
| `GET` | `/api/admin/flow` | locurile pe zone și quest-uri, pâlnia notificărilor |
| `PATCH` `POST` | `/api/admin/zones/{id}` `{ max_people }` · `/api/admin/quests/{id}/campaign` `{ active }` | limita zonei · pornește sau oprește notificările. Limita quest-ului: `PATCH /api/admin/quests/{id}` `{ max_people }` |
| `GET` | `/c/{token}` | linkul din QR: înregistrează check-in-ul și redirecționează în aplicație, la rezultat |
| `POST` | `/api/checkins` `{ token \| code }` | check-in din aplicație (cod de 6 caractere) |
| `POST` | `/api/quests/{id}/answer` `{ option }` | „Ce piesă e asta?” |
| `POST` | `/api/quests/{id}/photo` (multipart) | F13 |
| `GET` | `/api/rewards` · `POST /api/rewards/{id}/claim` | premii · `{ code }` |
| `POST` | `/api/redeem` `{ code }` (staff) | validează și scade stocul |
| `POST` | `/api/crews` · `POST /api/crews/join` `{ code }` · `GET /api/crews/{id}` | F9 |
| `GET` | `/api/stations/{id}/qr` (cheia stației) | `{ url, code, expires_in }` |
| `GET` | `/api/brands/{id}/stats` | `BrandStats` (§13.6) |
| `POST` | `/api/brands/{id}/boosts` `{ start, end, multiplier }` · `PATCH /api/boosts/{id}` `{ approved }` | F7 boost |
| `GET` | `/api/org/density` | `[{ zone_id, count, capacity, rho, source: "sensors"\|"app"\|"sim" }]` |
| `PATCH` | `/api/org/sets/{id}` `{ start, end }` | mută un concert → evenimentul `set_changed` |
| `POST` | `/api/org/stages/{id}/now_playing` `{ song }` | jurnalul „acum se cântă” |
| `POST` | `/api/org/clock` `{ festival_time?, speed? }` | §12.3 |
| `POST` | `/api/org/sim` `{ running, attendees, adoption, compliance, nudging, seed }` | F12 |
| `GET` | `/api/org/sim/compare` | rezultatul rulărilor fără/cu nudge |
| `POST` | `/api/copilot` `{ text }` | `{ intent: CopilotIntent, now: Now }` (§11.1, §13.8); fără LLM → `422` și clientul arată chip-urile |
| `POST` | `/api/me/recap` · `GET /api/me/recap` | pornește randarea · `Recap` (§13.7) |
| `GET` | `/r/{share_id}` | pagina publică a recap-ului; înregistrează `share_open` |
| `GET` | `/api/artists/{id}/stats` | `ArtistStats` (§13.9) |
| `POST` | `/api/org/demo/scene` `{ scene: 1..6 \| "reset" }` | modul regie (F11) |
| `POST` | `/api/ugc` (multipart: `file`, `quest_id`, `share_scope`, `repost_allowed`) | F18: verifică ancora, transcodează → `UgcMoment` (§13.10), `status: "pending"` |
| `GET` | `/api/me/ugc` · `PATCH /api/ugc/{id}` `{ share_scope?, repost_allowed?, in_recap? }` · `DELETE /api/ugc/{id}` | momentele mele; schimb partajarea; retrag un moment |
| `GET` | `/api/brands/{id}/ugc` · `/api/artists/{id}/ugc` | galeria „De la fani”: doar aprobate, partajate cu ei |
| `GET` | `/api/admin/moderation?kind=ugc\|photo` · `PATCH /api/admin/moderation/{id}` `{ decision, reason }` | F19: coada de moderare |
| `POST` | `/api/admin/import` (CSV/JSON, `dry_run`) | F19: setup festival, cu erori pe rând |
| `POST` `PATCH` | `/api/admin/quests` · `/api/admin/rewards` · `/api/admin/stations` | F19: editor; stația întoarce o singură dată secretul și linkul de împerechere |
| `POST` `DELETE` | `/api/admin/keys` `{ role, scope_id? }` | F19: chei de acces pe rol |
| `GET` `PATCH` | `/api/admin/fraud` · `/api/admin/users?q=` · `/api/admin/settings` | F19: fraudă, suport fan, comutatoare |
| `GET` | `/api/admin/audit` · `/api/admin/export/{brand\|artist}/{id}.csv` | F19: jurnal de audit, export |
| `POST` | `/api/auth/invitations` `{ email, role, festival_id?, scope_id? }` | F20: creează invitația; întoarce linkul o singură dată |
| `GET` `POST` | `/invite/{token}` · `/api/auth/accept` `{ token, password }` | pagina invitației · creează contul și sesiunea |
| `POST` | `/api/auth/login` `{ email, password }` · `/api/auth/logout` · `/api/auth/reset` `{ email }` | sesiuni pentru parteneri și admini |
| `GET` `POST` `PATCH` | `/api/platform/festivals` · `/api/platform/festivals/{id}` `{ status?, modules?, limits? }` | F20: lista, crearea, modulele, limitele |
| `GET` `PATCH` | `/api/platform/accounts?q=&type=` · `/api/platform/accounts/{id}` `{ status?, memberships? }` | F20: utilizatori, roluri, suspendare |
| `GET` | `/api/platform/roles` · `/api/platform/integrations` · `/api/platform/overview` | F20: matricea de roluri, starea integrărilor, cifrele din A01 |
| `GET` `PATCH` | `/api/platform/settings` | F20: setările globale (A07) |
| `POST` | `/api/platform/impersonate` `{ account_id, reason, minutes }` | F20, P2: intrare ca alt utilizator, scrisă în audit |
| `POST` | `/api/org/broadcasts` `{ title, body, channels[], audience: { kind: "artist_followers"\|"zone"\|"all", id? }, confirm? }` | F21: estimează destinatarii și costul; cu `confirm: true` trimite |
| `GET` `PATCH` | `/api/org/broadcasts` · `/api/platform/broadcasts/{id}` `{ stopped: true }` | F21: jurnalul pe festival · oprirea de către admin |
| `GET` | `/api/events` (SSE) | `density`, `set_changed`, `quest_paused`, `checkin`, `reward`, `crew_progress`, `clock`, `recap_ready`, `share_open`, `ugc_submitted`, `ugc_approved`, `broadcast`, `invite`, `places` |

**Autorizare:** fanul are tokenul de sesiune din `POST /api/users`. Partenerii și adminii au cookie-ul de sesiune din `/api/auth/*` (§10.5); staff-ul stațiilor trimite cheia stației în antetul `Authorization`. Serverul verifică rolul, `festival_id` și `scope_id` (brandul, artistul sau stația) la fiecare rută.

### 13.2 `Festival`

```
{
  "festival_id": "demo", "name": "…", "days": ["2026-07-10", "2026-07-11"],
  "zones": [{ "zone_id": "B", "name": "Food Court", "capacity": 1800, "polygon": [[x, y]] }],
  "walk_min": { "A": { "B": 4, "C": 7 } },                    // matrice simetrică, minute
  "stages": [{ "stage_id": "main", "name": "Main Stage", "zone_id": "A" }],
  "stations": [{ "station_id": "st-07", "name": "…", "zone_id": "D", "brand_id": "b-burger" }],
  "sets": [{ "set_id": "s-31", "artist": "…", "stage_id": "main", "start": "…", "end": "…",
             "genres": ["house"], "deezer_artist_id": null, "setlist": ["…"] }],
  "brands": [{ "brand_id": "b-burger", "name": "…", "category": "food", "is_alcohol": false }],
  "map": { "image_url": "/media/map-aurora.svg",                          // v0.4, F22
           "control_points": [{ "px": [120, 80], "lat": 44.4268, "lng": 26.1025 }] },   // 3 puncte → transformarea pixeli ↔ coordonate
  "modules": { "gps_live": true, "ugc": true, "recap": true, "push": true, "email": true, "sms": false }   // ce a pornit adminul (A03)
}
```

Zonele primesc, pe lângă `polygon` în pixeli, coordonatele calculate din `control_points`, ca telefonul să afle zona din GPS.

### 13.3 `Quest`

```
{
  "quest_id": "q-12", "phase": "pre | festival",
  "type": "visit | digital | photo | music_discover | music_nowplaying | crew | ugc",
  "brand_id": "b-burger", "title": "…", "description": "…",
  "location": { "kind": "city", "lat": 44.43, "lng": 26.10, "address": "…" },   // sau { "kind": "zone", "zone_id": "D" }
  "station_id": "st-07",
  "points": 50, "duration_min": 5, "tags": ["hiphop"],
  "window": { "start": "…", "end": "…" }, "stock": 300,
  "min_age": 0, "crew_size": null,
  "verification": { "method": "rotating_qr | photo_ai | answer | crew_qr | self | ugc_review", "target": null },
  "ugc": null,          // doar la type=ugc: { "media": "photo|video|any", "max_s": 15, "anchor": "station|stage|none", "anchor_window_min": 30 }
  "chain_id": "pre-main"
}
```

### 13.4 `Now`

```
{
  "generated_at": "…", "festival_time": "2026-07-11T21:20",
  "zone_id": "C",
  "next_set": { "set_id": "s-31", "artist": "…", "stage": "Main Stage", "start": "22:00", "walk_min": 6 },
  "items": [{
    "quest_id": "q-40", "title": "…", "zone_id": "D",
    "points": 50, "multiplier": 2.0, "points_shown": 100,
    "walk_min": 3, "slack_min": 12, "score": 87.5,
    "reasons": ["3 min de Main Stage, ajungi la timp pentru … (22:00)", "2× puncte: zonă liberă acum"]
  }],
  "paused": [{ "quest_id": "q-22", "reason": "zone_full", "zone_id": "B" }],   // zone_full | organizer | no_places
  "personalized": true                                   // false = fallback (listă după puncte)
}
```

### 13.5 Rezultatul unui check-in

```
{ "ok": true, "quest_id": "q-40", "points_awarded": 100, "chain_progress": { "done": 4, "total": 6 },
  "reward_unlocked": null, "fraud_flag": null }
```

### 13.6 `BrandStats`

```
{
  "brand_id": "b-burger", "window": { "from": "…", "to": "…" },
  "funnel": { "shown": 4120, "accepted": 1310, "checked_in": 802, "completed": 774, "claimed": 512 },
  "per_hour": [{ "hour": "14:00", "checkins": 41, "zone_rho_avg": 0.31, "boost": false }],
  "segments": [{ "genre": "hiphop", "users": 233 }],        // doar segmente cu ≥ 10 persoane
  "boost_effect": { "boost_hours_avg": 58, "baseline_hours_avg": 22, "n_hours": 3 },
  "proximity_now": { "near_stand": 34,                       // v0.4, F22: oameni în cercul stației acum; sub 10 → null
                     "nearby_stages": [{ "stage_id": "small", "rho": 0.62 }] },
  "ai_summary": { "text": "…", "numbers_verified": true },  // AI, etichetat
  "source": "events"                                         // sau "events+sim" în demo
}
```

**Garda pentru `ai_summary`:** LLM-ul primește doar agregatele de mai sus. Orice număr din textul lui care nu apare în date face ca rezumatul să fie respins, iar în locul lui se afișează un șablon fix. Aceeași gardă se aplică titlurilor din recap (§13.7): orice nume de artist sau cifră care nu e în fapte respinge titlul.

### 13.7 `Recap`

```
{
  "recap_id": "rc-91", "user_id": "u-7", "status": "rendering | ready | failed",
  "facts": {
    "festival": "Aurora", "day": "sâmbătă",
    "sets_attended": [{ "artist": "Nova Kairo", "stage": "Main Stage", "start": "22:00" }],
    "discovered": { "artist": "Ostra", "set_id": "s-12" },
    "quests_done": 7, "points": 1240, "reward": "Tricou Volta", "crew": ["mara", "ionut"]
  },
  "titles": ["O noapte de house, fără nicio coadă"],          // AI, trecute prin gardă
  "titles_source": "ai | template",
  "video_url": "/media/rc-91.mp4", "fallback_png_url": "/media/rc-91.png",
  "share_id": "k3Xq", "share_opens": 14
}
```

### 13.8 `CopilotIntent`

```
{ "minutes": 40, "wants": ["food"],                 // food | merch | drinks | discover | chill | brand_x
  "must_attend_set": "s-31", "max_walk_min": null, "with_crew": false,
  "understood": "40 min · mâncare · Nova Kairo la 22:00" }   // textul afișat fanului
```

### 13.9 `ArtistStats`

```
{
  "artist": "Ostra", "set_id": "s-12",
  "funnel": { "recommended": 640, "preview_played": 212, "attended_new_fans": 96,
              "streaming_link_opened": 41, "recaps_shared_with_artist": 18 },
  "new_fans_by_genre": [{ "genre": "indie", "users": 38 }],   // doar segmente cu ≥ 10
  "definition": "fan nou = nu l-a ales în onboarding, a primit recomandarea, a făcut check-in la set",
  "ugc": { "submitted": 64, "approved": 51, "shared_with_artist": 23, "repost_allowed": 17 },   // F18
  "source": "events"                                          // sau "events+sim" în demo
}
```

`BrandStats` primește același bloc `ugc` (partajate cu brandul în loc de artist).

### 13.10 `UgcMoment`

```
{
  "moment_id": "m-204", "user_id": "u-7", "nickname": "mara",
  "quest_id": "q-51", "phase": "pre | festival | post",
  "media": { "kind": "photo | video", "url": "/media/m-204.mp4", "poster_url": "/media/m-204.jpg", "duration_s": 9 },
  "anchor": { "checkin_id": "c-881", "zone_id": "E", "stage_id": "small", "set_id": "s-12",
              "station_id": null, "at": "2026-07-11T22:14" },          // null pentru misiunile fără ancoră
  "share_scope": "private | artist | brand | public",
  "repost_allowed": false, "credit": "@mara", "in_recap": true,
  "moderation": { "status": "pending | approved | rejected", "by": "staff | ai_presort", "reason": null,
                  "ai_presort": null },                                  // P2: { "safe": true, "matches_mission": true, "reason": "…" }
  "created_at": "…"
}
```

### 13.11 `FestivalAdmin` (F20)

```
{
  "festival_id": "aurora", "name": "Aurora", "city": "București", "status": "request | preparing | live | ended | archived",
  "days": ["2027-07-10", "2027-07-13"], "owner_account_id": "a-12",
  "modules": { "city_quests": true, "planner": true, "gps_live": true, "simulator": true, "ugc": true, "recap": true,
               "copilot": true, "push": true, "email": true, "sms": true, "chat": true, "photo_ai": false },
  "limits": { "attendees_est": 25000, "brands_max": 12, "quests_per_brand": 3, "boosts_per_brand": 2,
              "emails_per_month": 100000, "sms_credits": 20000, "sms_used": 4210, "ai_budget_eur": 150, "storage_gb": 200 },
  "counts": { "attendees": 18400, "online_now": 4812, "brands": 8, "artists": 30, "quests": 38, "quests_paused": 6 }   // din evenimente
}
```

### 13.12 `Account` și `Membership` (F20)

```
{
  "account_id": "a-12", "name": "Ana M.", "email_masked": "a•••m@•••.ro",
  "type": "platform | organizer | brand | artist", "status": "invited | active | suspended",
  "mfa": false, "last_login_at": "…",
  "memberships": [{ "role": "festival_owner", "festival_id": "aurora", "scope_id": null }]
  // role: super_admin | platform_support | finance | festival_owner | festival_editor | moderator
  //       | station_staff | analyst | brand_owner | brand_editor | artist | artist_manager
}
```

Emailul complet nu pleacă niciodată spre interfață, în afară de exportul GDPR al contului respectiv.

### 13.13 `Broadcast` (F21)

```
{
  "broadcast_id": "bc-44", "festival_id": "aurora", "kind": "schedule_change | announcement | safety | artist_poll | brand_boost",
  "title": "Nova Kairo urcă pe scenă la 22:10, nu la 21:40", "body": "…",
  "channels": ["in_app", "push", "sms"],
  "audience": { "kind": "artist_followers", "id": "nova-kairo", "recipients": 3420 },
  "requested_by": "a-31", "approved_by": "a-12",
  "status": "draft | scheduled | sending | sent | stopped | failed",
  "progress": { "delivered": 2910, "failed": 3, "by_channel": { "push": 2910, "sms": 0 } },
  "sms_cost_eur": 0, "created_at": "…"
}
```

## 14 Ecrane

**Aplicația fanului (mobil):**

- **Onboarding:** nickname → genuri → artiști (cu căutare) → 18+ și locație → „intră într-un crew” (opțional).
- **Înainte de festival:** progresul lanțului („4/6”), lista de quest-uri, harta orașului cu pinii quest-urilor, premiul de la capăt.
- **Acum** (în timpul festivalului, ecranul principal): cardul „următorul tău concert”, top 3 quest-uri cu motive și puncte (2× evidențiat), quest-urile pe pauză.
- **Harta festivalului:** zonele colorate după densitate, stațiile, scenele, poziția ta live (punct sau cerc de precizie, F22), quest-urile din jur cu „3 min de mers”, zona prietenilor din crew.
- **Programul meu:** concertele pe scene, cu steluțe și suprapuneri.
- **Crew:** membrii, quest-urile de grup, progresul.
- **Premii:** câștigate, codul de revendicare, tragerile la sorți.
- **Rezultatul check-in-ului:** puncte și progres, cu o animație scurtă.
- **Copilot** (pe „Acum”): câmpul „Spune ce vrei”, chip-urile, linia „Am înțeles: …”.
- **Noaptea ta:** previzualizarea video-ului, butonul „Postează”, progresul randării.
- **Misiune UGC** (F18): cerința, butonul de cameră, alegerea partajării (doar eu / artist / brand / public), bifa „permit repostarea cu credit”, starea moderării.
- **Momentele mele:** galeria proprie, ce e aprobat, ce intră în recap, retragere.

În Figma, pagina „Aplicația fanului”: Fan 01–31 (Fan 25–31, din 12 dec: notificarea în aplicație, „Start quest”, locul ținut, locurile ocupate, acordul pentru notificări, notificarea pe telefon). Pe lângă cele de mai sus: intrarea cu nickname, vârsta și acordurile, crew-ul la onboarding, explicația pentru locație, pagina artistului (preview, „Urmărește”), detaliul unui quest, check-in cu codul scris, notificări (anunț, sondajul artistului), pagina brandului în aplicație, profilul (acorduri, export, ștergere) și „Quest lângă tine” pe hartă.

**Panoul artistului și al labelului:** pâlnia descoperirii, fanii noi pe gen, comparația între artiștii de pe scenele mici, definiția „fanului nou” afișată sub cifră, fila **„De la fani”** (momentele partajate, cu ancoră și drept de repostare). În Figma, pagina „Stație și panouri”: Artist 01–08 (prezentare, line-up cu invitații și cerere de schimbare, urmăritori și fani noi cu sursa lor, sondaj nou cu previzualizare, rezultatele sondajelor, clipuri de la fani, cum apare artistul în recap, rapoarte pe festivaluri).

**Pagina publică a recap-ului** (`/r/{share_id}`): video-ul, „Vreau și eu la anul”, „Ascultă artistul descoperit”.

**Ecranul stației:** QR mare și codul de 6 caractere sub el, numele brandului și al quest-ului, numărătoarea până la următorul cod, câmpul pentru validarea premiilor.

**Panoul brandului:** pâlnia, vizitele pe oră față de densitatea zonei, segmentele, efectul boost-ului, rezumatul AI, butonul „cere boost”, fila **„De la fani”**. În Figma: Brand 01–11 (prezentare, pagina brandului din aplicație cu banner de aprobat, quest-uri și limita din contract, formularul de quest nou, cereri de boost, aglomerația lângă stand, premii și stoc, clipuri de la fani, mesaje cu festivalul, rapoarte și ce permite festivalul, echipa).

**Consola organizatorului:** harta densității live, alertele, programul (cu mutare prin drag), aprobarea boost-urilor, stocurile, semnalările de fraudă, ceasul, simulatorul (pornire/oprire, `a`, `c`, nudge on/off), comparația celor două rulări și **modul regie** (6 butoane de scenă + reset), plus cele 4 cifre live din §1.1, pentru ecranul mare.

**Back-office** (F19, `/admin`): setup și import cu erori pe rând, editorul de quest-uri și premii, stațiile (împerechere, revocare), echipa și invitațiile partenerilor, cheile stațiilor, **coada de moderare** (previzualizare, ancoră, aprobă / respinge cu motiv), fraudă, căutarea unui fan, setări și comutatoare, jurnalul de audit. În Figma, pagina „Panoul festivalului”, ecranele Festival 01–22 (Festival 22, din 12 dec: „Locuri și notificări în valuri”): prezentare, program (mutare + „Anunță public”), harta cu zone, puncte de control și distanțe, branduri, detaliul unui brand (limite, statistici permise, pagina din aplicație), mesaje cu brandurile (cerere de boost), artiști (invitații, sondaje de aprobat), quest-uri și editorul lor, stații, statistici, moderare, fraudă, echipa, invitarea unui partener, notificări, suport fan, setări, import, jurnal. „Consola live” e ecranul existent din pagina „Stație și panouri”.

**Admin platformă** (F20, `/admin`, cu rol de platformă): ecranele A01–A18 din §10.5, gata în Figma.

**Invitația** (`/invite/{token}`): numele festivalului și rolul, câmpul de parolă, „Creează contul”.

### 14.1 Figma față de aplicație (12 dec)

Figma are 92 de ecrane și arată produsul întreg. Aplicația acoperă o parte. Unde diferă, **valabilă e aplicația**, iar în pitch spunem clar ce e machetă.

| Ce | În Figma | În aplicație |
|---|---|---|
| Zonele | A Scena Mare, B Zona de mâncare, C Standuri Nord, D Standuri Sud, E Scena Pădure, F Zona de relaxare | A Intrare, B Food trucks, C Scena Mare, D Zona Pulse, E Food court, F Scena Pădure, G Scena Lac (`content/zones.csv`) |
| Meniul fanului | Acum, Hartă, Program, Crew, Premii | Acum, Quest-uri, Program, Premii |
| Quest-urile de exemplu | „Ia un smoothie de la Pulse”, +100; Cabina Sonic apare în zona B (Fan 03) și în zona F (Festival 09) | „Smoothie la Pulse”, 40 de puncte; Cabina Sonic e în zona F |
| Panoul brandului, panoul artistului, admin platformă | 11, 8 și 18 ecrane | neconstruite (F10, F15) sau parțial (F20) |
| „Fan nou” | definiție mai largă (Artist 03) | definiția din §10.1 |
| Editorul de quest (Festival 10) | fără „Maximum persoane” | câmpul există |
| Limite și valuri | Festival 22; meniul lateral nu are intrare separată, ecranul stă sub „Notificări” | Admin → „Locuri și notificări” |

Cifrele din ecranele Figma sunt exemple, nu rezultate.

## 15 Conținut de pregătit înainte de eveniment

**Ce există la 12 dec, în `content/`:** festivalul Aurora (10–13 iulie 2027), 7 zone, 3 scene, 6 stații, 4 branduri (Pulse Drinks, Volta Mobile, Sonic, Taco Lab), 8 quest-uri (3 înainte, 5 în timpul), 16 concerte, 4 premii, 2 lanțuri. Pentru demo ajunge. Lista de mai jos e ținta inițială și se completează doar dacă rămâne timp după §16.1.

- **Un festival fictiv**, cu nume de stabilit:
  - **harta SVG** (desenată în Figma): 8 zone cu capacități, 3 scene, 12 stații;
  - **matricea de timp de mers** între zone.
- **Programul pe 2 zile:** ~30 de concerte, cu genuri. Folosim artiști fictivi; dacă organizatorii sunt de acord, încărcăm un lineup real la eveniment.
- **8 branduri fictive:** burger, streetwear, băutură energizantă, telecom, bancă, apă, cosmetice, gaming. Fără nume sau logo-uri reale în aplicație. Brandurile reale apar doar ca exemplu, verbal, în pitch.
- **~40 de quest-uri:** 12 înainte de festival și 28 în timpul lui, cu toate câmpurile din §13.3. Dintre ele, **8 misiuni UGC**: 3 înainte, 4 în timpul, 1 după.
- **Regulile de moderare UGC** (o pagină: ce se aprobă, ce se respinge, motivele standard) și textul de consimțământ pentru partajare și repostare.
- **Premii, cu stoc și costul estimat.**
- **Totul ca tabele CSV în `content/`**, plus textele pentru onboarding și notificări.
- **Ecranele în Figma:** 14 ecrane, gata (inclusiv copilot, „Noaptea ta”, panoul artistului, pagina publică a recap-ului).
- **Pentru recap:** cadrele de fundal (PNG 1080×1920) desenate în Figma, un loop audio de 30 s făcut de echipă, 10 titluri fixe de rezervă.
- **Pentru copilot:** 6 chip-uri gata făcute și 20 de fraze de test (cu răspunsul așteptat), ca să verificăm promptul la eveniment.

## 16 Echipa și planul pe ore (24 h)

Tabelele de mai jos sunt planul inițial, pe 6 roluri, de la ora 0. De la 12 dec, ora 12, e valabil §16.1.

| Rol | Responsabil de | Cu 4 oameni |
|---|---|---|
| **A: aplicația fanului** | onboarding, quest-uri, „Acum”, copilot (UI), hărți, crew, premii, „Noaptea ta” (UI), **misiunile UGC și „Momentele mele”** | A |
| **B: panouri** | ecranul stației, panoul brandului, **panoul artistului**, consola organizatorului, **modul regie**, **back-office-ul** (F19), filele „De la fani” | B |
| **C: backend** | API, SQLite, sesiuni, **chei de acces pe rol (rezervă), invitații și conturi pentru parteneri (`auth/`), `platform/`, `notify/`**, check-in și tokenuri, premii, crew, SSE, ceasul, `llm/` (copilot, titluri, rezumat), `artists/`, **`ugc/`, `admin/`, jurnalul de audit** | C |
| **D: planificator + simulator** | F6, F7, F12, densitate, anti-fraudă (deplasare imposibilă), filtrarea după `CopilotIntent` | C + D |
| **E: design + conținut + recap** | design system, harta SVG, CSV-urile, textele, materialele printate, **`recap/` (șablonul ffmpeg, cadrul „Momentul tău”, transcodarea clipurilor)** | B + D |
| **F: produs/pitch/QA** | prompturi LLM, garda de cifre, regulamentul, **regulile de moderare UGC**, QA, pitch, submission | D |

| Ora | A fan | B panouri | C backend | D planificator/sim | E design/conținut/recap | F produs |
|---|---|---|---|---|---|---|
| 0–1 | Scaffold PWA, routing | Scaffold panouri | Contracte + fixture-uri, scaffold FastAPI, ceasul; **verifică `ffmpeg` pe server** | Structura planificatorului pe fixture | Import CSV, design tokens | Scenariul de demo, criteriile de test, cele 20 de fraze pentru copilot |
| 1–5 | Onboarding, lista pre-festival | Ecranul stației (QR rotativ), împerecherea tabletei | Users, chei de acces pe rol, quests, tokenuri QR, `/c/{token}`, puncte | Fezabilitate + scor + motive, cu teste | Harta SVG în Leaflet; șablonul recap randat dintr-un JSON fix | Teste pe telefoane iOS/Android: camera deschide linkul |
| 5–9 | Rezultat check-in, premii, quest-ul Descoperă | Validarea premiilor la stație | Premii + stoc tranzacțional, `discovery_events`, deploy HTTPS | Densitate din check-in-uri, multiplicatori | Recap din `facts` reale, < 15 s | QA pe fluxul P0 |
| **9–10** | **Checkpoint P0: onboarding → quest-uri → scanezi QR-ul de pe tabletă cu camera → puncte → lanț complet → cod → staff validează. Pe telefoane reale, pe deploy-ul public.** |  |  |  |  |  |
| 10–14 | „Acum”, programul meu, harta festivalului, **misiunea UGC (camera nativă + upload)** | Consola: densitate, ceas, mutare concert; **coada de moderare** | SSE, `set_changed`, quest-uri pe pauză, `/api/copilot`, **`/api/ugc` + ancora** | Simulatorul v1 (densitate live), filtrare după intent | Ecranul „Noaptea ta”, `/r/{share_id}`, **transcodarea clipurilor UGC (720×1280, fără sunet)** | Promptul copilotului (20/20 fraze), garda de cifre, regulile de moderare |
| 14–18 | Copilot (UI), crew, „Momentele mele” | Panoul brandului, **panoul artistului**, boost, filele „De la fani”, editorul de quest-uri, jurnalul de audit | Crew, `ArtistStats` (cu `ugc`), titlurile recap-ului, rutele `admin/` | Comparația cu/fără nudge, calibrare | Cadrul „Momentul tău” în recap; materialele de demo: semne printate cu QR de rezervă | Pitch draft, slide-uri |
| 18–20 | Fix-uri | **Modul regie** + ecranul cu cele 4 cifre | Hardening, date de demo | Rularea finală a simulării pentru pitch | Video de backup | Repetiții cronometrate cu modul regie |
| **20** | **Feature freeze** |  |  |  |  |  |
| 20–23 | Bug-uri | Bug-uri | Deploy final, README | Buffer | Buffer | Repetiții, `AI_USAGE.md` |
| 23–24 | — | — | — | — | — | **Predare:** repo, link, prezentare, declarația AI |

**Regula ordinii:** în orele 0–10 nimeni nu lucrează la P1 înainte să meargă fluxul P0 cap-coadă pe telefoane reale. Dacă checkpoint-ul nu e atins, toată echipa ajută până merge. Excepție: șablonul recap (E) se lucrează pe un JSON fix, fără să atingă fluxul P0.

### 16.1 Priorități pentru orele rămase (de la 12 dec, ora 12)

Feature freeze: 13 dec, ora 06:00. Predare: 13 dec, ora 10:00. Juriul notează ce vede în câteva minute, deci contează traseul de demo din §17, nu numărul de funcții.

| # | Ce | De ce | Stadiu |
|---|---|---|---|
| 1 | **Panoul brandului** (F10): pâlnia și vizitele pe oră, actualizate live, plus **rezumatul scris de AI**, cu garda de cifre (singurul AI din produs, §11) | fără el, vizita juratului nu apare nicăieri; e povestea pentru sponsor | neînceput; cere evenimentele „afișat” și „acceptat” și o cheie Claude în `.env` |
| 2 | **Link public HTTPS** și proba pe un iPhone și un Android (camera pe QR, notificarea pe telefon) | juriul scanează de pe telefoanele lui | nefăcut; se pornește la decizia echipei, cu timp pentru probă |
| 3 | **Simulatorul**: comparația cu și fără recomandări, pe trei ipoteze (§7.3) | singura cifră de impact pentru festival | neînceput |
| 4 | **Fani noi** pentru Ostra, ca o cifră pe consolă, cu definiția sub ea | povestea pentru label, fără tot panoul artistului | neînceput |
| 5 | **Date de demo** etichetate și „reset demo” | cu 3–5 jurați, segmentele sub 10 rămân goale (§19) | neînceput |
| 6 | **Repetiții** cronometrate (de cel puțin 5 ori) și video de rezervă | demo-ul trebuie să iasă la fel de fiecare dată | nefăcut |

**Nu se mai construiesc; se arată din Figma, spuse ca plan:** crew (F9), copilotul (F16), misiunile UGC (F18), recap-ul video (F14), foto cu AI (F13), asistentul de campanie (F17), locația live (F22), panoul complet al artistului (F15) și administrarea mai multor festivaluri (F20).

**Ce arătăm juriului în timpul build-ului** (funcționalitatea se notează și pe parcurs, Art. 6.2): la ora 10, fluxul P0 pe un telefon; la ora 16, copilotul, primul moment UGC aprobat și primul recap; la ora 20, demo-ul complet din modul regie.

## 17 Demo (4 min)

O singură poveste, cu juriul în ea. Scenariul folosește doar ce există sau ce e pe lista din §16.1. Durata prezentării și dacă juriul își poate folosi telefoanele se confirmă cu organizatorii.

| Timp | Ce vede juriul | Ce spunem | Stadiu |
|---|---|---|---|
| 0:00 | Un QR pe ecran; scanează și intră cu un nickname | „Brandurile plătesc logo-uri pe lângă care lumea trece, iar fanii stau la cozi și ratează concerte.” Tot aici: codul l-am început înainte, cu acordul organizatorilor. | merge pe laptop; cere link public |
| 0:30 | „Acum”, sâmbătă 21:20: concertul următor și top 3 quest-uri, cu motive | „Nu e o listă fixă. Știe ce concert urmează și cât timp ai.” | merge |
| 1:00 | Din consolă umplem zona B și golim zona D: Taco Lab intră pe pauză, Pulse dă puncte duble | „Mutăm oamenii cu puncte, nu cu garduri.” | merge |
| 1:30 | Organizatorul pune 3 locuri la „Smoothie la Pulse” și apasă „Trimite notificări”. Jurații primesc notificarea și apasă „Start quest”; locul le e ținut 20 min | „Trimitem doar câți oameni încap. Când se ocupă locurile, ne oprim.” | merge în aplicația deschisă; pe telefon cere link public |
| 2:00 | Un jurat scanează QR-ul de pe tableta Pulse, primește punctele și codul de premiu; îl validăm | „Asta e o vizită verificată, nu o afișare.” | merge; netestat pe telefon real |
| 2:30 | Pâlnia din admin: notificați → au dat start → au ajuns → au venit din altă zonă. Apoi panoul Pulse, cu vizita juratului în el | „Brandul plătește pentru asta.” | pâlnia merge; panoul brandului, de construit |
| 3:00 | Mutăm Nova Kairo cu 30 de minute; „Acum” se reface pe telefoane | „Programul s-a schimbat, iar seara ta s-a refăcut singură.” | merge |
| 3:20 | Pe ecranul mare: minute peste 85%, cu și fără recomandări, pe trei ipoteze; fanii noi ai Ostrei | „E o simulare, cu ipotezele pe ecran. Următorul pas: un pilot cu o zonă și 3 branduri.” | de construit |
| 3:50 | Două ecrane din Figma: recap-ul „Noaptea ta” și panoul artistului | „Aici ajunge produsul. Astea sunt machete, nu cod.” | în Figma |

**Momentul cheie e 1:00–2:30.** Acolo se vede ce e nou; lăsăm 2–3 secunde de liniște cât se schimbă telefoanele.

**Roluri:** unul vorbește, celălalt apasă butoanele. Repetăm de cel puțin 5 ori, cu cronometru.

**Ce poate strica demo-ul:**

- **Netul din sală:** hotspot, un telefon deja intrat în aplicație și un video de rezervă.
- **Camera nu citește QR-ul:** codul de 6 caractere de sub el.
- **Două standuri scanate prea repede:** anti-frauda semnalează „deplasare imposibilă”, dar nu blochează. Se poate arăta, dacă întreabă cineva de trișat.

**Scenariul inițial** avea 6 scene, cu copilot, crew, un clip filmat de jurat și recap-ul generat din ce a făcut juriul. Depinde de F9, F14, F16 și F18, care nu se mai construiesc (§16.1).

**Întrebări probabile de la juriu:**

- „Ce e construit și ce e machetă?” → „Construit: intrarea, planificatorul, QR-ul rotativ, premiile, aglomerația, limitele și notificările în valuri, adminul festivalului. Machetă în Figma: recap-ul, clipurile fanilor, crew-ul, copilotul și panoul complet al artistului.”
- „Ați scris cod înainte de eveniment?” → „Da, cu acordul scris al organizatorilor. E declarat în `AI_USAGE.md`.”
- „Coachella face asta.” → „Quest-urile cu QR și puncte există, la Coachella și la alții. Acolo lista e fixă. La noi recomandarea se schimbă după programul tău și după aglomerație, trimitem doar câți oameni încap și măsurăm cine a ajuns.”
- „De unde știți aglomerația?” → „La un festival real, din senzorii organizatorului, printr-un endpoint de import. Aici e o simulare, cu ipotezele afișate.”
- „Cum știți că oamenii chiar se mută?” → „Măsurăm câți au ajuns venind din altă zonă, după o notificare. Nu putem spune încă că au venit din cauza ei: pentru asta, în pilot lăsăm un grup fără notificare și comparăm (§10.7, §18.2).”
- „Nu fotografiază lumea QR-ul?” → „Se schimbă la 20 s și semnalăm deplasările imposibile.”
- „Cine deține clipurile fanilor?” → „Fanul. Le face private implicit și alege el cu cine le partajează și dacă pot fi repostate, cu credit. Sunetul original nu îl păstrăm.”
- „Ce face AI-ul, concret?” → „În produs, scrie rezumatul pentru brand, din cifre verificate. Nu calculează nimic și nu inventează cifre. Planificatorul e determinist, ca să poată explica fiecare recomandare. Copilotul și textele recap-ului sunt planificate.” (Valabil doar după ce rezumatul e construit, §11.)
- „Cât costă pentru un festival?” → „Modelul e pe vizită verificată pentru branduri și licență pe eveniment pentru festival. Prețurile le stabilim în pilot, nu le inventăm acum.”

## 18 Conformitate și calea spre producție

### 18.1 Hackathon

- ☐ Codul scris înainte de eveniment e declarat în `AI_USAGE.md`, cu confirmarea scrisă a organizatorilor la îndemână. Restul commit-urilor sunt între 12 dec 10:00 și 13 dec 10:00.
- ☐ **AI folosit în produs** (cerință din regulament): copilot, titlurile recap-ului, rezumatul pentru brand (§11). `AI_USAGE.md` declară și tool-urile AI folosite la dezvoltare, și ce părți sunt generate sau asistate.
- ☐ `CREDITS.md` listează: Leaflet (BSD-2), OpenStreetMap (ODbL, cu atribuire pe hartă), Deezer API și widget-ul Deezer, `ffmpeg` (LGPL/GPL, după build), librăriile, modelul LLM și sursa loop-ului audio din recap.
- ☐ Fără date personale reale la teste: juriul folosește nickname-uri, iar brandurile, festivalul și artiștii sunt fictivi.
- ☐ Fără voce sau imagine generată cu AI a unor persoane reale. Recap-ul folosește grafică, text și, doar dacă fanul l-a ales, momentul filmat de el.
- ☐ UGC: momente private implicit, partajare și repostare doar cu bifa fanului, moderare umană înainte de orice galerie, sunetul original eliminat, fără recunoaștere de fețe.
- ☐ Conținutul AI e etichetat (Art. 9.2): „AI-assisted” în recap, eticheta AI pe rezumatul brandului și pe linia „Am înțeles” a copilotului.
- ☐ Muzică: doar loop-ul făcut de echipă sau materiale primite de la organizator (Art. 9.1). Preview-urile Deezer se redau doar prin widget-ul oficial.
- ☐ Conturi de demo: doar emailuri ale echipei sau adrese de test; nicio invitație trimisă spre adrese reale ale juriului fără acordul lor.
- ☐ Locație: cererea de acord apare doar când fanul deschide harta, cu textul „Folosim locația doar cât aplicația e deschisă. Pe server ajunge doar zona.”

### 18.2 Calea spre producție (aplicabilitate)

- **Integrare, nu încă o aplicație:** SIDEQUEST rulează ca modul web în aplicația existentă a festivalului (web view sau link), cu lineup-ul și harta importate din CSV/JSON. Fanul nu instalează nimic în plus.
- **Date de aglomerație:** endpoint de import pentru senzorii organizatorului (porți, cashless, Wi-Fi), în același format ca `DensitySnapshot`.
- **Operare la stand:** o tabletă cu ecranul stației; staff-ul nu are nevoie de instruire.
- **Pilot propus:** o zonă a unui festival, 3 branduri, 2 scene mici, o zi. Ce măsurăm: vizite verificate / brand, fani noi / artist, minute peste 85% în zona pilot vs. ziua fără pilot, recap-uri distribuite și deschideri ale linkurilor. Criteriile de succes se stabilesc cu organizatorul înainte de pilot.
- **Model de business (ipoteze de validat în pilot):** brandurile plătesc pe vizită verificată și pentru boost; festivalul, licență pe eveniment; labelul, pentru promovarea artiștilor în quest-urile Descoperă. Nu dăm prețuri inventate.

### 18.3 Pentru varianta reală, de spus în pitch, nu de construit

- **Campanie promoțională:** premiile și tragerile la sorți au nevoie de un regulament oficial public, verificat juridic.
- **GDPR:**
  - locația e opțională; GPS-ul se citește doar cât aplicația e deschisă, iar pe server ajunge doar zona; locația pe fundal, doar într-o aplicație nativă, cu acord separat;
  - emailul și telefonul fanului sunt opționale, fiecare cu scopul lui (email: recap și anunțuri; telefon: doar schimbări de program), cu dezabonare în fiecare mesaj;
  - conturile partenerilor: parole doar ca hash, 2FA obligatoriu pentru Super admin și Owner festival, intrarea ca alt utilizator anunțată pe email și scrisă în audit;
  - pozele se șterg după verificare;
  - momentele UGC: originalul se șterge după transcodare; fanul le poate retrage oricând, iar ștergerea contului le șterge pe toate;
  - pentru repostarea de către brand sau artist: o licență scrisă clar, limitată în timp, cu credit obligatoriu;
  - brandurile și labelurile primesc doar agregate cu minimum 10 persoane;
  - pagina publică a recap-ului arată doar nickname-ul, doar cu acord;
  - fără vânzare de date individuale.
- **Vârstă:** quest-urile cu brand de alcool sunt doar pentru 18+.

## 19 Riscuri și fallback-uri

| Risc | Fallback |
|---|---|
| Wi-Fi-ul din sală e slab | Deploy public pe HTTPS și hotspot mobil. Video de backup al demo-ului. |
| Camera nu deschide linkul (telefoane vechi) | Codul de 6 caractere sub QR, introdus în aplicație. |
| Juriul nu vrea să instaleze nimic | PWA în browser, fără instalare, intrare cu un singur nickname. |
| Bug în planificator | Teste pe fixture-uri; fallback la lista sortată după puncte (`personalized: false`). |
| LLM-ul nu răspunde | Copilot → chip-uri; titluri recap → titluri fixe; rezumatul brandului → șablon fix. Nimic din fluxul P0 nu depinde de LLM. |
| Copilotul înțelege greșit | Linia „Am înțeles: …” e mereu afișată și se poate corecta cu un tap; 20 de fraze de test verificate înainte de ora 14. |
| Randarea video e lentă sau eșuează | Recap-ul final din demo se randează în timp ce jurații fac crew-ul; fallback: pagina animată și PNG-ul 9:16. |
| Clipurile de pe iPhone (HEVC, .mov) nu se transcodează sau sunt prea mari | Limită de 15 s și 50 MB; `ffmpeg` testat la ora 1 pe un clip HEVC real; fallback: se cere o poză. |
| Conținut nepotrivit trimis de juriu sau de public | Nimic nu ajunge într-o galerie sau pe ecranul mare fără aprobarea moderatorului. |
| Cheile de acces se scurg | Cheile se văd o singură dată, sunt pe rol și pe `scope_id`, se revocă din back-office; orice acțiune de admin intră în jurnalul de audit. |
| Deezer nu răspunde | Quest-ul Descoperă afișează doar artistul și scena, fără preview. |
| GPS-ul nu pune juriul pe harta festivalului (sala nu e festivalul) | Harta georeferențiată peste sala de jurizare; altfel comutatorul „poziție simulată” din modul regie, etichetat „SIMULARE”. Zona din check-in rămâne mereu valabilă. |
| GPS-ul e imprecis în mulțime | Sub precizia de 50 m zona nu se schimbă; pe hartă apare cercul de precizie. |
| Push-ul nu ajunge pe iPhone (aplicația nu e pe ecranul principal) | Anunțul apare oricum în aplicație (SSE + banner); în demo arătăm push pe un Android. |
| Emailul de invitație ajunge în spam sau nu pleacă | Linkul de invitație se poate copia din interfață, o singură dată; cheile de acces pe rol rămân rezervă. |
| Prea multe ecrane de admin pentru 24 h | Doar A02, A03 și A10 (jurnalul) sunt P1; restul ecranelor de admin se arată în pitch din Figma. |
| Prea mult scope | Ordinea P0 → P1 → P2 e strictă; P2 nu intră înainte de freeze dacă P1 nu e gata. O funcție nouă intră doar dacă scoatem alta. |
| Cu 3–5 jurați, segmentele pe genuri rămân sub pragul de 10 și panourile par goale | Totalurile (vizite, check-in-uri) nu au prag și arată live vizita juratului. Segmentele se umplu cu date de demo, etichetate „DATE DE DEMO”. |
| Juriul ia machetele din Figma drept produs și apoi vede că nu există | Spunem de la început ce e construit și ce e machetă (§14.1). Ecranele din Figma apar doar la „unde ajunge produsul”. |
| Notificarea pe telefon nu ajunge în sală (iPhone fără aplicația pe ecranul principal, link nepublic) | Bannerul din aplicația deschisă merge oricum. Pe telefon o arătăm pe un Android pregătit dinainte. |
| Demo-ul iese diferit de repetiții | Modul regie cu sămânță fixă și „reset demo” între repetiții. |

### 19.1 Riscuri de produs (pentru varianta reală, de spus în pitch)

Riscurile de mai sus sunt ale demo-ului. Cele de aici sunt ale produsului la un festival real. Le spunem deschis în pitch, fiecare cu răspunsul ei.

| Risc | Ce răspundem |
|---|---|
| Concurența face deja quest-uri, program personal și spații pentru sponsori (§2). | Nu concurăm cu aplicația festivalului, ne punem în ea. Ce aducem în plus: recomandarea se schimbă după aglomerația din acel moment, iar efectul se măsoară pentru brand (vizite cu boost față de fără) și pentru artist (fani noi). |
| Aglomerația adaptivă are nevoie de date pe care festivalul s-ar putea să nu le aibă. Din scanări aglomerația iese deformată: scanează doar cei care folosesc aplicația. | Importăm datele pe care organizatorul le are deja (porți, cashless, Wi-Fi), în formatul `DensitySnapshot`. Până atunci, scanările dau doar o estimare și apar etichetate ca atare. Pilotul începe cu o singură zonă (§18.2). |
| Mutarea mulțimii prin notificări e o chestiune de siguranță; echipa de siguranță a festivalului vrea control. | Nudge-ul doar recomandă, nu trimite oamenii nicăieri. Pragurile și pauza automată le setează festivalul (Festival 19), iar quest-urile dintr-o zonă plină se opresc singure. Orice mesaj de siguranță trece pe lângă limite. Un nudge nu duce oamenii spre o zonă pe care siguranța a închis-o. |
| Rețeaua mobilă cade la vârf (zeci de mii de telefoane în același loc). | Programul, harta și quest-urile se salvează pe telefon (PWA cu cache). Check-in-ul cu codul scris se poate trimite și mai târziu, cu ora reală a scanării. Tableta stației lucrează offline și sincronizează când revine rețeaua. De construit după hackathon. |
| Cozi la stand: un QR scanat pe rând și validare de staff. | Un QR rotativ se poate scana de mai mulți oameni deodată, pentru că e pe ecran, nu pe o persoană. Premiul se validează separat, cu codul de 6 caractere. La un festival foarte mare, standul are două ecrane. |
| Brandurile vor date de contact, nu doar agregate. | Fanul poate lăsa emailul direct brandului, cu bifă separată și scop clar. Implicit, brandul primește doar agregate (minimum 10 persoane). E un compromis: mai puțină valoare imediată pentru brand, dar fără risc GDPR pentru festival. |
| Moderarea umană a clipurilor nu ține pasul la zeci de mii de fani. | Doar clipurile pe care fanul vrea să le arate ajung la moderator. Pre-sortarea cu AI (P2) pune în față ce pare riscant. Până la moderare, clipul rămâne privat și intră doar în recap-ul fanului. |
| Public tânăr, mulți minori. | Vârsta se cere la intrare (Fan 12). Sub 16 ani nu se cer email, telefon sau locație. Quest-urile cu alcool sunt doar 18+. |
| Cine plătește: festivalul cumpără, dar banii vin de fapt de la branduri. Piața din România e mică și sezonieră. | Ipoteză de validat în pilot: festivalul plătește licența din bugetul de sponsorizare, pentru că poate vinde brandurilor vizite măsurate. Ținta după pilot sunt furnizorii de aplicații de festival, ca modul, nu festivalurile unul câte unul. |
| Prea multe funcții pentru prea multe tipuri de utilizatori. | În cod intră doar fluxul P0 și metricile pentru brand și artist. Adminul, sondajele și restul panourilor se arată din Figma, ca drum spre produs. |

## 20 Pregătiri dinaintea evenimentului

Lista a fost scrisă înainte de eveniment. Pentru demo mai contează: hardware-ul (2 tablete sau laptopuri, un ecran mare, hotspot), contul de deploy cu HTTPS, proba pe 2–3 telefoane și întrebările pentru organizatori. Restul ține de funcții care nu se mai construiesc (§16.1).

- ☐ Decideți echipa și rolurile (§16). Componența se poate schimba până pe **11 dec, ora 12:00**.
- ☐ Conținutul din §15, în `content/*.csv`.
- ☑ Ecranele în Figma: aplicația fanului, ecranul stației, panoul brandului, consola, plus cele noi (copilot, „Noaptea ta”, panoul artistului, pagina publică a recap-ului).
- ☐ Cadrele recap-ului în Figma și loop-ul audio de 30 s.
- ☑ Ecranele noi în Figma: misiunea UGC, „Momentele mele”, back-office-ul festivalului (Festival 01–21). Fila „De la fani” e acum ecran separat în ambele panouri (Brand 08, Artist 06).
- ☑ Ecranele panoului de admin al platformei în Figma (A01–A18).
- ☑ Ecranele festivalului în Figma (harta cu distanțe, program live cu „Anunță public”, parteneri, pagina brandului, sondajul artistului).
- ☑ Panourile pentru brand (Brand 01–11) și artist (Artist 01–08) în Figma.
- ☐ 3 puncte de control pentru georeferențierea hărții Aurora peste locul de jurizare (de luat de pe OpenStreetMap).
- ☐ Un cont de email tranzacțional de test și domeniul expeditor; cheia stă doar în `.env`.
- ☐ Regulile de moderare UGC și textul de consimțământ pentru partajare și repostare.
- ☐ Un clip HEVC de 10 s de pe iPhone și unul de pe Android, pentru testul de transcodare.
- ☐ Cele 20 de fraze de test pentru copilot, cu răspunsul așteptat.
- ☐ Hardware pentru demo: 2 tablete (magazin/stand + scenă mică), un ecran mare pentru consolă și cifre, hotspot.
- ☐ Cont de deploy cu HTTPS, domeniu scurt și `ffmpeg` disponibil.
- ☐ Cheie Claude (`ant auth login` sau `ANTHROPIC_API_KEY`).
- ☐ Verificați termenii Deezer pentru widget-ul de preview și pentru imaginile artiștilor.
- ☐ Testați pe 2–3 telefoane (iOS și Android) că un QR cu link HTTPS se deschide din camera nativă și că meniul de share acceptă un fișier video.
- ☐ Pregătiți întrebările pentru organizatori: putem folosi un lineup sau o hartă reală? Materiale oficiale ale artiștilor pentru recap? Branduri partenere reale?

## 21 Întrebări deschise

- **Numele:** decis. Aplicația e SIDEQUEST, festivalul fictiv e Aurora (10–13 iulie 2027).
- **Festival real sau fictiv în demo?** Recomandare: fictiv, cu posibilitatea de a încărca un lineup real dacă organizatorii îl oferă.
- **Premiile cu artiști** (poză semnată, întâlnire): le prezentăm ca propunere, condiționată de acordul organizatorului și al managementului artiștilor.
- **Artiști reali din roster în demo?** Doar dacă organizatorul oferă materialele (Art. 9.1). Altfel, artiști fictivi.
- **Recap pentru artist (P2):** îl construim doar dacă P1 e complet la ora 18.
- **Cine moderează în demo?** Recomandare: un membru al echipei, pe laptopul cu back-office-ul, în timpul demo-ului.
- **Licența de repostare pentru branduri și artiști:** o prezentăm ca propunere în pitch; varianta reală cere text juridic.
- **Ce scoatem ca să intre F20–F22?** Decis pe 12 dec: crew, copilot, UGC, recap, foto, asistentul de campanie și locația live nu se mai construiesc; se arată din Figma (§16.1).
- **Web Push:** decis pe 12 dec: da, cu `pywebpush` (§10.8).
- **Folosirea clipurilor fanilor în afara aplicației** (reclame ale brandului, pagini ale artistului): în Figma, brandul și artistul le pot pune doar în pagina lor din aplicație. Orice altă folosire cere o bifă separată a fanului și acordul festivalului. De decis de echipă.
- **Cine vede ce utilizator e lângă ce stand?** Serverul știe din evenimentele de proximitate (§7.4). Variante: (a) doar sistemul, pentru planificator și anti-fraudă; (b) și organizatorul, de exemplu pentru suport sau siguranță; (c) și brandul, doar pentru fanii care au acceptat explicit să fie văzuți de el. Brandurile văd oricum agregatele (minimum 10). De stabilit pe parcurs; până atunci rămâne (a), cu păstrare 24 h.
- **Linkul public HTTPS:** când îl pornim? Până acum aplicația a rulat doar pe laptop, la cererea echipei. Fără el, juriul nu poate scana de pe telefoanele lui; proba pe telefoane cere cel puțin o oră.
- **De întrebat organizatorii:** cât durează prezentarea și dacă juriul își poate folosi telefoanele. Cele 4 minute sunt presupunerea noastră.
- **AI în produs:** ce cere exact regulamentul? Dacă cere AI în aplicație, rezumatul pentru brand devine obligatoriu (§11).
- **Figma:** aliniem zonele, quest-urile de exemplu și definiția „fanului nou” cu aplicația (§14.1) sau le lăsăm ca machetă? De decis de echipă.
