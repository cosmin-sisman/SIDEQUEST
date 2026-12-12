> **Agent copy.** Generated on 2026-12-12 from `SIDEQUEST-Functionalitati.html` (v1.5), which is the source.
> Not true for this repo: no application code existed before the event, so read every "Gata" or "Parțial" status as not started, and the stack is not FastAPI and SQLite. See [../README.md](../README.md).

<!-- title: SIDEQUEST · Funcționalitățile aplicației -->

HACKSTAGE 2026 Categoria: Live & Festivals Ref. SQ-FUNC-001

sidequest

Funcționalitățile aplicației

# 22 de funcții. 4 care fac diferența.

Lista completă a funcțiilor SIDEQUEST, grupate pe faze: ce face fiecare, cum funcționează și cât de originală este față de ce există deja pe piață. Document însoțitor pentru specificația SQ-SPEC-001 v2.5. Include stadiul dezvoltării.

Versiune

1.5

Data

12 decembrie 2026

Funcții

22 (13 cu parte P0)

Clasificare

Confidențial

## Pe scurt

Nicio funcție luată separat nu e o premieră. Originalitatea SIDEQUEST vine din combinația a patru dintre ele. Restul este infrastructură standard, necesară ca să meargă cele patru.

Stadiul la 12 decembrie

Din cele patru, **planificatorul (F6)** și **echilibrarea aglomerației (F7)** funcționează în aplicație. **Recap-ul (F14)** și **fanii noi (F15)** nu sunt începute. În total: 5 funcții gata, 7 parțiale, 10 neîncepute.

**Până la predare se mai construiesc, în ordine:** panoul brandului cu rezumatul scris de AI, linkul public și proba pe telefoane, simulatorul, fanii noi ai unui artist ca o singură cifră. **Se arată din Figma, ca plan:** crew, copilotul, clipurile fanilor, recap-ul video, foto cu AI, asistentul de campanie și locația live.

Aplicația nu folosește încă AI nicăieri; rezumatul pentru brand ar fi primul.

F6 · în timpul festivalului

Planificatorul adaptiv

Recomandă ce poți face acum, după programul tău, timpul rămas și gusturi, fără să pierzi concertul următor.

F7 · în timpul festivalului

Aglomerația echilibrată prin puncte

Fanul câștigă puncte, brandul primește vizite, festivalul scapă de supraaglomerare.

F14 · după festival

„Noaptea ta”: seara devine conținut

Un video 9:16 făcut din ce ai trăit cu adevărat, inclusiv momentul filmat de tine (F18), gata de postat, cu link care măsoară deschiderile.

F15 · pentru artiști și label

Fani noi, măsurați

Labelul vede câți fani noi a câștigat fiecare artist, nu doar câți oameni au trecut pe lângă scenă.

### Legendă

P0obligatoriu până la ora 10

P1înainte de feature freeze (ora 20)

P2doar dacă rămâne timp

Originalitate:

scăzută

scăzută–medie

medie

medie–ridicată

ridicată

### Toate funcțiile

| # | Funcție | Fază | Prioritate | Originalitate |
|---|---|---|---|---|
| F1 | Onboarding | Înainte | P0 | scăzută |
| F2 | Quest-uri înainte de festival | Înainte | P0 | scăzută–medie |
| F5 | Programul meu | Înainte | P0 | scăzută |
| F3 | Check-in prin QR rotativ | În timpul | P0 | medie |
| F4 | Puncte, lanțuri, premii | În timpul | P0 P1 | scăzută |
| F6 | **Planificatorul „Acum”** | În timpul | P0 | ridicată |
| F7 | **Echilibrarea aglomerației** | În timpul | P0 P1 | ridicată |
| F8 | Quest-uri muzicale | În timpul | P0 P2 | medie–ridicată |
| F9 | Crew | În timpul | P1 | medie |
| F16 | Copilotul „Spune ce vrei” | În timpul | P1 | medie |
| F13 | Quest foto verificat cu AI | În timpul | P2 | scăzută–medie |
| F14 | **„Noaptea ta”: recap video** | După | P1 | ridicată |
| F18 | Misiuni UGC ancorate de check-in | Înainte, în timpul, după | P1 P2 | medie–ridicată |
| F10 | Panoul brandului | Branduri | P0 P1 | medie |
| F15 | **Panoul artistului și al labelului** | Artiști, label | P1 | ridicată |
| F17 | Asistentul de campanie | Branduri | P2 | medie |
| F11 | Consola organizatorului + modul regie | Organizator | P0 P1 | medie |
| F12 | Simulatorul de mulțime | Organizator | P0 P1 | medie–ridicată |
| F19 | Back-office (admin) | Organizator | P0 P1 P2 | scăzută |
| F20 | Admin platformă | Platformă | P0 P1 P2 | scăzută |
| F21 | Notificări push, email, SMS | Platformă | P1 P2 | scăzută |
| F22 | Locația live | În timpul | P1 P2 | scăzută–medie |

## 01 Înainte de festival

Fanul își construiește profilul și programul. Tot ce face aici alimentează planificatorul din timpul festivalului.

F1 Onboarding Gata P0 scăzută

Intri cu un nickname, fără parolă. Alegi genurile și artiștii preferați, confirmi că ai 18+ și, dacă vrei, dai acces la locație la nivel de zonă.

**Logică:** din aceste alegeri se face profilul de gust, pe care îl folosesc planificatorul și quest-urile „Descoperă”.

F2 Quest-uri înainte de festival Parțial P0 scăzută–medie

Quest-uri în oraș, la magazinele brandurilor (cu QR), și quest-uri digitale: „alege-ți 5 concerte”, „invită un prieten”, „ascultă un artist nou”. Un lanț complet aduce un premiu.

**Ce e nou:** quest-urile digitale completează programul tău, deci planificatorul te cunoaște înainte să ajungi la festival. Vânătorile de comori cu branduri există deja (de exemplu, la Coachella).

F5 Programul meu Parțial P0 scăzută

Marchezi concertele pe care vrei să le vezi. Aplicația arată suprapunerile și cât mai e până la următorul concert, inclusiv drumul pe jos.

**Logică:** o au aproape toate aplicațiile de festival. Aici e baza de care are nevoie planificatorul.

## 02 În timpul festivalului

Aici e inima produsului: recomandări care se recalculează live, după program, aglomerație, gusturi și grup.

F6 Planificatorul „Acum” Gata P0 ridicată

Calculează ce poți face acum fără să pierzi următorul concert. Ține cont de timpul rămas, de drum, de durata quest-ului și de o marjă de 10 minute.

- Păstrează doar quest-urile pe care chiar le poți face.
- Le punctează după puncte, aglomerație, gusturile tale și distanță.
- Îți arată primele 3, fiecare cu motivul („3 min de Main Stage”, „2× puncte: zonă liberă”).

**Logică:** recalculează la fiecare check-in, schimbare de program sau actualizare a aglomerației. Calculul este determinist, fără AI, deci e rapid și se poate testa.

F7 Echilibrarea aglomerației Gata P0 P1 ridicată

Fiecare zonă are o densitate (câți oameni sunt acolo față de capacitate).

- Sub 40%: quest-urile din zonă dau puncte duble.
- Peste 85%: quest-urile din zonă intră pe pauză, iar organizatorul primește o alertă.

**Logică:** brandul poate cere un „boost” pe orele liniștite, iar organizatorul îl aprobă. Astfel, punctele mută oamenii spre zonele libere. Din 12 decembrie, organizatorul poate limita câți oameni trimitem la un quest și într-o zonă (fiecare scenă e o zonă), iar „Start quest” ține un loc 20 de minute. Limita numără doar oamenii trimiși de noi, nu pe toți cei din zonă.

F3 Check-in prin QR rotativ Gata P0 medie

Tableta de la stand arată un QR care se schimbă la 20 de secunde și e semnat de server. Îl scanezi cu camera telefonului, pentru că e un link HTTPS, deci nu ai nevoie de scanner în aplicație.

**Logică:** un QR fotografiat nu mai merge după aproximativ 40 de secunde. Dacă nu merge camera, ai un cod de 6 caractere.

F4 Puncte, lanțuri, premii Gata P0 P1 scăzută

Fiecare quest aduce puncte. Un lanț terminat deblochează un premiu cu stoc limitat și un cod unic, pe care staff-ul îl validează pe tabletă.

**Logică:** premiile mari, ca biletele sau întâlnirile cu artiștii, se dau prin tragere la sorți, ca să rămână costul sub control.

F8 Quest-uri muzicale Parțial P0 P2 medie–ridicată

- **„Descoperă”:** primești un artist nou din genul tău, de pe o scenă mică. Asculți preview-ul în widgetul oficial Deezer și faci check-in la scenă în timpul setului.
- **„Ce piesă e asta?”** (P2): o întrebare cu 4 variante, verificată cu lista „acum se cântă” a scenei.

**Logică:** „Descoperă” e sursa metricii „fani noi” din panoul artistului (F15).

F9 Crew Neînceput P1 medie

Un grup de 2–6 prieteni, cu cod de intrare. Quest-urile de grup cer ca N membri să facă check-in la aceeași stație în 10 minute, iar premiul e comun.

**Logică:** vezi doar zona ultimului check-in al fiecărui prieten, nu locația GPS în timp real, și doar dacă e de acord.

F16 Copilotul „Spune ce vrei” Neînceput P1 medie

Scrii „am 40 de minute, vreau să mănânc și să prind Nova Kairo”. Claude transformă fraza în constrângeri (timp, dorință, concert, cu sau fără crew), iar planificatorul face calculul. Ecranul arată „Am înțeles: …” cu chip-uri pe care le poți corecta.

**Ce e nou:** asistenți conversaționali există mulți. Aici AI-ul doar înțelege fraza, nu calculează și nu inventează nimic. Dacă AI-ul nu răspunde, rămân chip-urile.

F13 Quest foto verificat cu AI Neînceput P2 scăzută–medie

Faci poza cerută, de exemplu produsul brandului. Claude verifică dacă obiectul apare în poză.

**Logică:** peste un prag de încredere, quest-ul se acceptă. Sub prag, decide staff-ul. Poza se șterge după decizie.

## 03 După festival

Bucla se închide: ce a făcut fanul la festival devine conținut, iar conținutul aduce reach măsurat pentru festival, artiști și branduri.

F14 „Noaptea ta”: recap video Neînceput P1 ridicată

Din ce ai făcut cu adevărat (concertele la care ai făcut check-in, artistul descoperit, quest-urile, punctele, crew-ul), serverul face cu ffmpeg un video 9:16 de 20–30 de secunde.

- Titlurile scurte le scrie Claude, numai din aceste fapte.
- Un filtru verifică fiecare cifră și nume înainte să apară în video.
- Postarea se face printr-un link scurt care numără deschiderile, iar distribuirea e și ea un quest.
- Video-ul are eticheta „AI-assisted” și nu conține fețe sau voci generate.

**Ce e nou:** formatul de recap personal e cunoscut (Spotify Wrapped). Nou e recap-ul unei singure seri, construit din comportamentul real la festival.

F18 Misiuni UGC: înainte, în timpul și după Neînceput P1 P2 medie–ridicată

Quest-uri în care fanul face o poză sau un clip de 5–15 s cu camera telefonului. Înainte: „fitul tău de festival”, „crew reveal”. În timpul: „momentul tău” la o scenă sau la un stand. După: momentul ales intră în „Noaptea ta”.

- Un moment din festival e acceptat doar dacă fanul a făcut check-in acolo în ultimele 30 de minute (ancora).
- Fanul alege: doar eu, artistul, brandul sau public, și dacă permite repostarea cu credit.
- Clipul se transcodează fără sunet, apoi trece prin moderare umană înainte de orice galerie.
- Artistul și brandul primesc fila „De la fani”, cu momentele partajate cu ei.

**Ce e nou:** campaniile de UGC pentru branduri există. Nou e conținutul verificat: fiecare moment e legat de un check-in real, la locul și ora setului, cu drepturile alese de fan.

## 04 Pentru branduri, artiști și organizator

Fiecare client vede o cifră a lui, venită doar din evenimente înregistrate. Ce vine din simulator e etichetat „SIMULARE”.

F15 Panoul artistului și al labelului Neînceput P1 ridicată

Pâlnia descoperirii pentru fiecare artist: recomandat → preview ascultat → fan nou → link de streaming deschis → recap distribuit. „Fan nou” are o definiție strictă:

- nu l-a ales pe artist la onboarding;
- a primit recomandarea în aplicație;
- a făcut check-in la set.

**Logică:** labelul poate compara artiștii de pe scenele mici după aceeași regulă. Segmentele sub 10 persoane nu se afișează.

F10 Panoul brandului Neînceput P0 P1 medie

Brandul vede pâlnia: afișat → acceptat → check-in → finalizat → premiu revendicat. Mai vede vizitele pe oră, comparate cu aglomerația zonei, efectul boost-ului și segmentele de gust (doar grupuri de cel puțin 10 persoane).

**Logică:** rezumatul AI folosește doar cifrele din pagină. Dacă apare un număr care nu e în date, rezumatul e înlocuit cu un text fix.

F17 Asistentul de campanie Neînceput P2 medie

Brandul scrie obiectivul, de exemplu „300 de vizite între 15 și 18, public hip-hop”. Claude propune 3 quest-uri complete, pe care regulile le validează (zonă, stoc, vârstă).

**Logică:** simulatorul estimează rezultatul (etichetat „SIMULARE”), iar organizatorul aprobă. Nimic nu se publică fără aprobare.

F11 Consola organizatorului + modul regie Parțial P0 P1 medie

Consola arată harta densității, alertele peste 85% și stocurile premiilor. Organizatorul poate pune quest-uri pe pauză și poate muta un concert; mutarea recalculează recomandările pe toate telefoanele în câteva secunde. Tot aici apar fraudele semnalate.

**Modul regie (pentru demo):** 6 butoane, unul pentru fiecare scenă a pitch-ului. Fiecare setează ceasul, simulatorul și datele dintr-un click, cu aceleași rezultate de fiecare dată, iar „reset demo” readuce totul la start.

F19 Back-office (admin) Parțial P0 P1 P2 scăzută

Partea din spate a festivalului: importul din CSV (cu erori pe rând), editorul de quest-uri și premii, stațiile și tabletele lor, cheile de acces pe rol (admin, organizator, moderator, staff, brand, artist), coada de moderare, frauda, setările și jurnalul de audit.

**Logică:** fiecare cheie vede doar ce îi aparține, verificat pe server. Orice aprobare sau corecție de puncte rămâne în jurnal. Nu e o funcție originală, dar fără ea produsul nu poate fi operat la un festival real.

F12 Simulatorul de mulțime Neînceput P0 P1 medie–ridicată

Mii de participanți sintetici se plimbă minut cu minut după program. Rulează o dată fără sugestiile aplicației și o dată cu ele, cu aceeași configurație aleatorie, apoi compară vârfurile de aglomerație.

**Logică:** toate cifrele sunt etichetate „SIMULARE”. Simulările de mulțime există la nivel profesional; într-un hackathon, comparația live cu/fără nudge e rară.

Notă despre originalitate

Estimările sunt ale echipei, pe baza unei căutări publice a soluțiilor existente (vezi Anexa D din specificație). Nu susținem că „nimeni nu face quest-uri la festivaluri”; susținem că nimeni nu le replanifică după program și aglomerație și nu închide bucla cu conținut și cu fani noi măsurați.

## 05 Platformă, notificări, locație

Adăugate în specificație pe 11 decembrie.

F20 Admin platformă Parțial P0 P1 P2 scăzută

Panoul echipei SIDEQUEST, peste toate festivalurile: cereri noi, aprobare, module pornite, utilizatori, roluri, integrări, audit. Organizatorii, brandurile și artiștii primesc cont doar din link de invitație.

**Logică:** rolurile se verifică pe server la fiecare cerere, iar fiecare tabel are `festival_id`, ca datele festivalurilor să nu se amestece.

F21 Notificări push, email, SMS Parțial P1 P2 scăzută

Festivalul anunță o schimbare de program sau o veste. Alege canalul și publicul: urmăritorii unui artist, oamenii dintr-o zonă sau toți. Pentru un quest cu locuri limitate, notificările pleacă în valuri și se opresc când se umplu locurile.

**Logică:** limite pe zi, ore de liniște și confirmare dublă pentru „toți”. Pe telefon ajung cu acordul fanului, și cu aplicația închisă.

F22 Locația live Neînceput P1 P2 scăzută–medie

Cu acordul tău și doar cât aplicația e deschisă, telefonul află în ce zonă ești. Nu mai alegi zona de mână, iar lângă un stand apare „Quest lângă tine”.

**Logică:** poziția se calculează pe telefon. Pe server ajung doar zona și stația, niciodată coordonatele. Punctele vin tot din QR.

## 06 Stadiul dezvoltării

La 12 decembrie 2026: 5 funcții gata pe partea lor P0, 7 parțiale, 10 neîncepute. „Gata” înseamnă că funcționează în aplicație, pe laptop; testul pe telefoane reale și linkul public nu s-au făcut.

| # | Funcție | Prioritate | Stadiu | Ce merge | Ce lipsește |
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
| F21 | **Notificări** | P1 · P2 | Parțial | Notificări în aplicație și pe telefon, în valuri, până se umplu locurile | Testul pe telefoane reale, anunțul la mutarea unui concert, email, SMS |
| F22 | **Locația live** | P1 · P2 | Neînceput | Zona din check-in sau aleasă manual | GPS, harta, „Quest lângă tine” |
