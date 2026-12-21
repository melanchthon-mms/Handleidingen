---
titel: Excel 1 · Start
sub: Je eerste rekenblad maken
versie: 28.06
start: Open **Excel**, klik op **Lege werkmap** en sla hem meteen op in **OneDrive**, met je naam in de bestandsnaam.
---
Je maakt de prijslijst van de **schoolkantine** en laat Excel voor je rekenen. Zo ziet hij eruit als hij af is:
![Zo ziet je prijslijst eruit als hij klaar is](beeld/excel-1-start/09-prijslijst-klaar.webp){echt}
!letop | Typ nooit zelf een uitkomst. Laat Excel rekenen met een **formule**.

# Typ de prijslijst
+ Klik op cel **A1** en typ **Product**. Druk op [[Tab]] en typ **Prijs**.
  ![Dit is cel B3: kolom B, rij 3](beeld/excel-1-start/06-cel-b3.webp){echt}
+ Typ daaronder de producten en prijzen. Een prijs typ je als getal: **1,75**. Maakt Excel van 1,40 zelf **1,4**? Dat is goed.
| Product | Prijs |
| Broodje kaas | 1,75 |
| Tosti ham-kaas | 2,25 |
| Croissant | 1,40 |
| Krentenbol | 0,95 |
| Flesje water | 1,20 |
| Chocomel | 1,50 |
+ Valt tekst eraf? Dubbelklik bovenin op het streepje tussen **A** en **B**.
  ![Dubbelklik op het streepje tussen A en B](beeld/excel-1-start/08-kolom-breder.webp){echt}
!tip | Staat een prijs links in de cel? Dan is het tekst en kan Excel er niet mee rekenen. Typ alleen het getal, met een komma.
![Goed: 1,75 staat rechts. Fout: 1,75 euro en 1.75 staan links](beeld/excel-1-start/07-getal-of-tekst.webp){echt}

# Maak het netjes
+ Klik op **A1**. Houd de muisknop ingedrukt en sleep naar **B1**. Zo **selecteer** je cellen.
+ Druk op [[Ctrl + B]]: de tekst wordt vet. Kies een kleur bij {{Opvulkleur}}.
+ Selecteer **A1** tot en met **B7**. Kies bij {{Randen}} **Alle randen**.
  ![Klik op het pijltje naast Randen en kies Alle randen](beeld/excel-1-start/10-randen.webp){echt}
+ Selecteer de prijzen. Kies bij {{Getalnotatie}} **Valuta**.
  ![Klik op het pijltje van de lijst en kies Valuta](beeld/excel-1-start/11-valuta.webp){echt}

# Laat Excel rekenen
Een leerling koopt een tosti en een chocomel. Wat moet hij betalen? Dat reken je uit op een nieuw blad.
+ Klik onderaan naast **Blad1** op het **plusje**. Typ deze bestelling over:
  ![Het plusje voor een nieuw blad](beeld/excel-1-start/15-nieuw-blad.webp){echt}
| | A | B |
| **1** | Bestelling | Prijs |
| **2** | Tosti ham-kaas | 2,25 |
| **3** | Chocomel | 1,50 |
| **4** | Totaal | |
+ Klik op **B4**. Daar komt het antwoord.
+ Typ **=**, klik op **B2**, typ **+** en klik op **B3**.
  ![De formule in cel B4](beeld/excel-1-start/12-formule-typen.webp){echt}
+ Druk op [[Enter]]. In de {{formulebalk}} zie je de formule.
  ![In de cel staat 3,75. In de formulebalk staat =B2+B3](beeld/excel-1-start/13-uitkomst.webp){echt}
+ Klik op **B2**, typ **2,50** en druk op [[Enter]]. Het totaal verandert vanzelf.
  ![Het totaal is nu 4](beeld/excel-1-start/14-rekent-mee.webp){echt}
??? Meer weten: rekenen met + − × ÷
| Teken | In Excel | Voorbeeld |
| Plus | + | =B2+B3 |
| Min | - | =B2-B3 |
| Keer | * | =B2*3 |
| Delen | / | =B2/2 |
???
!info: Klaar? | Prijzen staan rechts en in euro's. | Kopjes vet, lijst met randen. | Bij het totaal staat een formule met =. | Lever je werkmap in via [Teams](#/teams/lever-een-opdracht-in).

# Alle knoppen
| Knop | Naam | Uitleg |
| {{Tabbladen}} | Tabbladen | Bestand, Start, Invoegen |
| | Werkbladen | Blad1, nieuw blad met + |
| {{Opslaan, ongedaan maken}} | Opslaan, ongedaan maken | Ctrl + S, Ctrl + Z |
| | Naamvak | Welke cel je hebt gekozen |
| {{Formulebalk}} | Formulebalk | Wat er echt in de cel staat |
| | Kolommen | A, B, C |
| | Rijen | 1, 2, 3 |
| | Cel | Eén vakje, bijvoorbeeld A1 |
| {{Lettertype}} | Lettertype | Letters en grootte |
| {{Vet}} | Vet | Ctrl + B |
| {{Randen}} | Randen | Lijntjes om je cellen |
| {{Opvulkleur}} | Opvulkleur | Kleur van de cel |
| {{Getalnotatie}} | Getalnotatie | Getal, euro, procent |
??? Meer weten: waar zit alles op het scherm?
![Het scherm van Excel](beeld/excel-1-start/03-beeld.webp)
![De knoppen op het tabblad Start](beeld/excel-1-start/05-beeld.webp)
???


# Er gaat iets mis
| Probleem | Wat doe je? |
| Ik zie ##### in een cel | De kolom is te smal. Maak hem breder. |
| Mijn formule staat als tekst | Je bent het **=** vergeten. |
| Mijn prijs staat links | Typ alleen het getal, met een komma en zonder het woord euro. |
| Het totaal verandert niet mee | Je hebt de uitkomst zelf getypt. Maak er een formule van. |
| Iets fout gedaan | Druk op [[Ctrl + Z]]. |

# Begrippen
| Woord | Betekenis |
| Cel | Eén vakje, zoals B3: eerst de kolom, dan de rij. |
| Kolom | Van boven naar beneden, met een letter. |
| Rij | Van links naar rechts, met een nummer. |
| Formule | Een som die Excel uitrekent. Begint met =. |
| Valuta | Getallen als bedrag in euro's. |
