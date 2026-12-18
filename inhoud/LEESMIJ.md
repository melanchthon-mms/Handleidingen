# Handleidingen als tekstbestand

Elke handleiding is één bestand: `inhoud/<naam>.md`. De naam is dezelfde als in `src/catalogus.json` (slug).
Plaatjes staan in `inhoud/beeld/<naam>/`. Filmpjes staan in `public/extra/`.

## Zo schrijf je het

```
---
titel: Tinkercad
sub: Maak je eigen 3D-ontwerp
versie: 28.01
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

- Knopnummer: `[24]` blauw, `[g1]` groen, `[o24]` oranje, `[r5]` rood.
- Vet: `**Opslaan**`. Tabel: regels die met `|` beginnen; de eerste regel is de kop.
- Klein plaatje: `![bijschrift](beeld/...webp){klein}`.
- Taken met de titel Alle knoppen, Er gaat iets mis, Begrippen, Snelkaart of Extra komen in het menu onder **Opzoeken**.

## Regels
- Hooguit 5 stappen per taak, één korte zin per stap. Het plaatje of filmpje doet het werk.
- Hooguit één kader per taak. Uitleg en achtergrond gaan onder `??? Meer weten`.
- Inloggen is geen taak: één zin bij `start:`.
