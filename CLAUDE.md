# Handleidingen · context voor Claude Code

Website met handleidingen voor leerlingen van Melanchthon Mavo Schiebroek. Eigenaar: Joey Bonte (j.bonte@cvo.nl).
Niet specifiek voor het vak PORT: op de site heet het gewoon "Handleidingen" (geen PORT in titels, logo of teksten).
"Bijschrift PORT" in de omzetter is de naam van een Word-stijl en blijft zo.
Communiceer in het Nederlands, kort en praktisch. Afspraken over inhoud, taal en opmaak van de handleidingen:
`../PORT_Handleidingen_v26_02/00_LEESMIJ_Doelen_en_werkwijze.md`.

## Opbouw
- Vervangt de Lovable-site (melanchthon.xyz). Inhoud, opmaak (src/styles.css) en de omzetter komen uit die export.
- **Word is de enige bron.** `word/*.docx` → `scripts/word-naar-json.py` (python-docx + Pillow) → `public/data/<slug>.json`
  + `public/i/*.webp`. Die uitvoer staat niet in git; GitHub Actions maakt hem bij elke push (.github/workflows/deploy.yml).
  Klopt de site niet? Word aanpassen of de omzetter verbeteren, nooit de uitvoer.
- `src/catalogus.json`: groepen, kaarten, iconen, Beta-label en extra's per handleiding. `bron` = bestandsnaam zonder `_vX_Y`;
  de omzetter kiest de hoogste versie en zoekt in de hele repo (ook als een upload in een verkeerde map belandt).
  Python én React lezen dit bestand.
- React 18 + Vite 5, geen router: hash-adressen `#/slug/hoofdstuk` (zelfde als de oude site). `public/handleidingen/index.html`
  stuurt oude links door.
- Extra's (3D-viewer, animaties, MakeCode-oefenpagina, Lovable-oefeningen) in `public/extra/`, als iframe op de pagina; de animaties laden three.js van jsDelivr.

## Word-sjabloon v27 (vanaf 24 oktober 2026)
Sjablonen: `../PORT_Handleidingen_v26_02/07_Werkwijze/Handleiding_SJABLOON_v27_01.docx` en `Informatie_SJABLOON_v27_01.docx`.
De omzetter herkent onderdelen aan de **Word-stijl**, niet aan tekst. Oude documenten (v26) werken via de oude regels nog steeds.

| Word | HTML |
|---|---|
| Kop 1 / Kop 2 | sectie / `h3` |
| Stap + tekenstijl `Stapletter` | `ol.steps` met `.badge` |
| tekenstijl `Knopnummer`, `KnopnummerGroen`, `KnopnummerOranje`, `KnopnummerRood` | `span.k.k-b / k-g / k-o / k-r` |
| Afbeelding: maat uit `wp:extent` (≥ 10 cm breed, staand = telefoon, anders klein) | `figure.shot` / `.shot.tel` / `.shot.small` |
| 2-koloms tabel: tekst links, afbeelding of "Screenshot volgt" rechts | `.mt` (`.mt-t` + `.mt-m`) |
| meerdere afbeeldingen in één alinea | `.mt-row` |
| 1-cel tabel, titel in stijl `Blok Tip / Blok Let op / Blok Veilig / Blok Info` (anders: celkleur, dan titeltekst) | `aside.blk.tip / warn / danger / info` |
| stijl `Code` | `.code pre` |
| 1-cel tabel "Screenshot volgt: …" | `aside.blk.ph` |
| Kop 1 "Bouwstenen…" | wordt overgeslagen, met alles erna |

Controle na een wijziging aan de omzetter: draai hem op alle `word/*.docx` en vergelijk met de vorige uitvoer: de tekst moet gelijk blijven.

## Voor beginners (dec 2026)
- catalogus.json: `vervolg` = slug van de handleiding die logisch volgt (na de laatste taak); `keuze: true` = de taken zijn een keuze
  (eduroam: één per apparaat), dus geen volgorde en geen knop Begin.
- src/wensen.js: lijst "Weet je niet welk programma je nodig hebt?" op de startpagina.
- Wie via zoeken of een link midden in een handleiding binnenkomt, ziet daar één keer "Programma nog niet open?" (tekst van `start:`).

## Online zetten
- **GitHub is de bron van waarheid, niet deze map.** Beheer (#/beheer) en Cowork zetten zelf bestanden in de repo
  (catalogus.json, Word). De Word-bestanden (word/deel-1..5 en word/*.docx) staan alleen in de repo, niet in deze map.
- Accounts (sinds 4 nov 2026): repo melanchthon-mms/Handleidingen (branch main), eigenaar PORTmelanchthon = j.bonte@melanchthon.nl.
  Supabase-project = dat van het MOL-portaal, in Supabase-organisatie "Melanchthon" (werkaccount).
- **Claude pusht zelf** (sinds nov 2026), met de tools van het MOL-project in %TEMP%\p010:
  `GIT_CONFIG_GLOBAL=$TEMP/p010/gitconfig GH_CONFIG_DIR=$TEMP/p010/ghconfig`, git = `$TEMP/p010/git/cmd/git.exe`,
  gh = `$TEMP/p010/gh/...` (ingelogd als PORTmelanchthon), node in `$TEMP/p010/node/node-v20.18.0-win-x64`.
  Kloon: `$TEMP/hl/repo` (bestaat hij niet: `git clone https://github.com/melanchthon-mms/Handleidingen.git "$TEMP/hl/repo"`).
  Werkwijze: **eerst `git pull`**, dan gewijzigde bestanden uit deze map kopiëren, alleen die paden committen, pushen,
  Actions-run "Online zetten" moet slagen (stap "Word naar site" toont per document hoofdstukken/afbeeldingen/ontbrekende alinea's),
  live testen met `?v=<iets>` achter de URL. Na afloop deze map gelijktrekken met de repo (vooral src/catalogus.json).
  Is %TEMP%\p010 weg: terugval = bestanden via github.com (editor of uploadpagina) in het browservenster, ingelogd als PORTmelanchthon.
- Live: https://melanchthon.xyz (eigen domein; DNS in Lovable, A-records naar GitHub Pages, CNAME www → melanchthon-mms.github.io).
  Certificaat: Let's Encrypt, geldig. Melding "ERR_CERT_AUTHORITY_INVALID" op school = HTTPS-inspectie van het schoolfilter
  (Fortinet), niet de site: ICT moet melanchthon.xyz uitzonderen.
- Archief (oude bronvideo Tinkercad 78 MB, Lovable-bron uit okt 2026): `../Archief Handleidingen/`.
- Zoekbalk in de bovenbalk (src/components/Zoek.jsx + src/zoek.js): haalt bij eerste klik alle data/*.json op en zoekt
  in de browser (typfouten, vraagwoorden genegeerd). Leerlingwoorden → handleidingwoorden: lijst SYNONIEMEN in src/zoek.js.
  Handleidingen met een code (slot) worden alleen op titel gevonden.
- src/opmaak.js (`verfraai`) werkt de HTML uit de omzetter bij vlak voor het tonen: alt-tekst uit bijschrift, kleine
  plaatjes niet uitrekken, klein plaatje + knopnummer + uitleg → lijst `.legenda`, h3 krijgt id `{hoofdstuk}--{n}` (submenu).
  "· PORT" wordt in Handleiding.jsx uit de ondertitel gehaald. Tabblad/menu/kruimelpad tonen de tegelnaam (catalogus).
- Filmpjes bij stappen: extra in catalogus met "video", "poster", "lus": true (speelt als gifje zolang in beeld), "na"
  (hoofdstuk-id) en "voor" (tekst van tussenkop/blok waar het vóór komt) of "bij"; zelfde plek = naast elkaar (.film-rij).
  Tinkercad heeft er 9 (public/extra/tinkercad-0*.mp4, 1280x702, 15 fps, geen geluid), geknipt uit "Video tinkercad.mp4"
  (nu in ../Archief Handleidingen). Er is geen ffmpeg: knippen ging in het browservenster (WebCodecs VideoEncoder + eigen
  minimale mp4-schrijver, pagina via een tijdelijke PowerShell-HttpListener op localhost). Externe scripts (CDN) laden
  in de pagina wordt geweigerd. Bijschriften van fragment 6–9 zijn ingeschat: gebruiker moet ze nog nakijken.
- Codeblokken (stijl Code) krijgen op de site een kopieerknop (src/pages/Handleiding.jsx); oude Arduino-code via src/arduino.js.

## Beheer (#/beheer)
- src/pages/Beheer.jsx (apart geladen) + src/supabase.js. Supabase-project = dat van het MOL-portaal (icwpaomwjwlcxzuircgh),
  zelfde wachtwoordaccounts, eigen opslagsleutel. Rechten: tabel `hl_beheerders` (e-mail), logboek `hl_logboek`.
- Edge Function `handleidingen-beheer` (bron in supabase/functions/) zet Word-bestanden en catalogus.json via de GitHub-API
  in de repo (secret `HL_GITHUB_TOKEN`: fine-grained token, alleen repo Handleidingen, Contents read/write + Actions read).
  Upload = hoogste versie + 1 in dezelfde map, oudere versies van die bron worden in dezelfde commit verwijderd.
- Functie staat sinds 9 nov 2026 op REPO melanchthon-mms/Handleidingen (versie 3) en HL_GITHUB_TOKEN is een token van
  PORTmelanchthon. Werkt: Beheer → Indeling aanpassen (slepen) en Opslaan getest.
- Beheerder toevoegen: `insert into hl_beheerders (email) values ('…');` (account met wachtwoord moet bestaan, zie MOL).

## Stand van zaken (29 nov 2026)
Live en getest: zoekbalk, Beheer-indeling met slepen, verbeterronde (tekenlijst Zermelo, portals als veegrij op telefoon,
tussenkoppen in het menu, "Naar boven", "Verder met…", tegelnaam in titel, "· PORT" weg, alt-teksten, melding bij onbekend adres),
Tinkercad-filmpjes.

## Open punten
- Nakijken door gebruiker: bijschriften Tinkercad-filmpje 6–9; 4 filmpjes tegelijk onder de tabel te druk?
- Inhoud (Cowork, in Word): xTool en Tinkercad herschrijven tot één opdracht in stappen (nu naslag met grote knoppentabellen);
  17× "Screenshot volgt" (Lovable 8, Cricut 6, Wat is Cricut 2, Tinkercad 1); Arduino splitsen; Bambu H5 per stap.
- Bambu Studio: versieverschillen op laptops; ICT regelt geen vaste versie → knoppen beschrijven op plek/icoon + tipblok.
- Optioneel: knop "Filmpje toevoegen" in Beheer; groepen hernoemen/toevoegen in Beheer.
- Schoolfilter: ICT vragen melanchthon.xyz + molgesprek.melanchthon.xyz uit te zonderen van HTTPS-inspectie.
- Domein verloopt 21 okt 2027 (auto-renew uit, via Lovable).

## Later
- Portaal voor projecten/lessen met Supabase op dezelfde site; handleidingen blijven openbaar.
