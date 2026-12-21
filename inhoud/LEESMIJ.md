# Handleidingen als tekstbestand

Elke handleiding is één bestand: `inhoud/<naam>.md`. De naam is dezelfde als in `src/catalogus.json` (slug).
Plaatjes staan in `inhoud/beeld/<naam>/`. Filmpjes staan in `public/extra/`.

## Zo schrijf je het

```
---
titel: Tinkercad
sub: Maak je eigen 3D-ontwerp
versie: 28.03
start: Ga naar tinkercad.com/joinclass en log in met je klascode.
---
Eén of twee zinnen: wat ga je maken?

# Maak een gat                         ← een taak (begin met een werkwoord)
!film[Een gat maken](extra/tinkercad-07-gat-maken)
+ Klik op **Gat** [o24].               ← een stap; letters A, B, C gaan vanzelf
  ![Bijschrift](beeld/tinkercad/gat.webp)   ← twee spaties ervoor: plaatje hoort bij de stap
+ Druk op [[Ctrl + G]].                ← toets
!tip | Korte tip.                      ← kader: !tip, !letop, !veilig of !info (met !tip: Titel | tekst)
??? Meer weten: titel                  ← dichtgeklapt stuk voor wie meer wil weten
Tekst, plaatjes of een tabel.
???
```

- Knop: `{{Weld}}` toont het plaatje van de echte knop uit `beeld/<slug>/knoppen/weld.webp` (bestandsnaam = knopnaam in kleine letters, spaties worden streepjes). Is er geen plaatje, dan staat de naam als knopje. `{{!Create AI}}` = rode rand: niet aanklikken. Geen nummers meer in de tekst.
- "Alle knoppen": tabel `| Knop | Naam | Uitleg |` met `{{Naam}}` in de eerste kolom; de grote screenshot gaat onder `??? Meer weten: waar zit alles op het scherm?`.
- Link: `[Teams](#/teams)` naar een andere handleiding, `[Lever in](#/teams/lever-een-opdracht-in)` naar een taak, `[tinkercad.com](https://www.tinkercad.com)` naar buiten.
- `!plek Foto van ...` = hier komt nog een beeld. Leerlingen zien dit niet; het staat in het logboek van de omzetter.
- Vet: `**Opslaan**`. Tabel: regels die met `|` beginnen; de eerste regel is de kop.
- Klein plaatje: `![bijschrift](beeld/...webp){klein}`.
- Schermafbeelding op vaste schaal: `![bijschrift](beeld/...webp){echt}`. Daardoor zijn de letters in elk plaatje even groot. Knip alleen het stuk van het scherm uit dat bij de stap hoort, op volle scherpte (niet verkleinen).
- Genummerde lijst: regels die met `1. ` beginnen (bijvoorbeeld bij Test jezelf).
- Taken met de titel Alle knoppen, Er gaat iets mis, Begrippen, Snelkaart of Extra komen in het menu onder **Opzoeken**.

## Regels
- Hooguit 5 stappen per taak, één korte zin per stap. Het plaatje of filmpje doet het werk.
- Hooguit één kader per taak. Uitleg en achtergrond gaan onder `??? Meer weten`.
- Inloggen is geen taak: één zin bij `start:`. Die staat boven de knop Begin.
- Lees elke taak na als leerling die het programma nooit zag: op welk tabblad zit de knop, waar staat het bestand, wat staat er al op het scherm uit de vorige taak?
