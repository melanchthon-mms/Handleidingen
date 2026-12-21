---
titel: Excel 2 · Basis
sub: Rekenen met hele rijen tegelijk
versie: 28.06
start: Open **Excel**, klik op **Lege werkmap** en sla hem meteen op in **OneDrive**, met je naam in de bestandsnaam.
---
De schoolkantine is open. Je laat Excel uitrekenen hoeveel de kantine verdient, en maakt er een grafiek van:
![Zo ziet je grafiek eruit](beeld/excel-2-basis/17-grafiek.webp){echt}
!letop | Typ nooit zelf een uitkomst. Laat Excel rekenen met een **formule**.

# Typ de verkoop van maandag
+ Open je bestand van Excel 1. Heb je dat niet? Typ de kolommen **Product** en **Prijs** over van het plaatje hieronder.
+ Typ in **C1** **Verkocht** en in **D1** **Omzet**.
+ Typ de aantallen in kolom C: **34, 27, 18, 22, 41, 29**.
  ![Je begint met deze tabel: kolom D is nog leeg](beeld/excel-2-basis/03-begin.webp){echt}

# Reken de omzet uit
**Omzet** is al het geld dat binnenkomt: prijs keer aantal.
+ Klik op **D2** en typ **=B2*C2**. Druk op [[Enter]].
  ![Prijs keer aantal](beeld/excel-2-basis/06-prijs-keer-aantal.webp){echt}
+ Klik op **D2**. Sleep het groene **blokje** rechtsonder naar **D7**.
  ![Sleep dit groene blokje naar beneden](beeld/excel-2-basis/07-vulgreep.webp){echt}
+ Excel past de formule zelf aan voor elke rij.
  ![In D3 staat vanzelf =B3*C3](beeld/excel-2-basis/09-doorgetrokken.webp){echt}

# Tel alles op met SOM
+ Typ in **A8** **Totaal** en klik op **D8**.
+ Klik op {{AutoSom}} of druk op [[Alt + =]].
+ Staat er **D2:D7**? Druk op [[Enter]].
  ![D2:D7 betekent: van D2 tot en met D7](beeld/excel-2-basis/10-som.webp){echt}
+ Klik op **C3**, typ **35** en druk op [[Enter]]. Alles rekent vanzelf opnieuw.
  ![Omzet en totaal rekenen vanzelf mee](beeld/excel-2-basis/11-rekent-mee.webp){echt}
??? Meer weten: GEMIDDELDE, MAX en MIN
| Typ | Wat rekent Excel uit? |
| =SOM(C2:C7) | Alle aantallen opgeteld |
| =GEMIDDELDE(C2:C7) | Gemiddeld verkocht per product |
| =MAX(B2:B7) | De hoogste prijs |
| =MIN(B2:B7) | De laagste prijs |
![Het gemiddelde rekent Excel uit](beeld/excel-2-basis/12-gemiddelde.webp){echt}
Naam vergeten? Klik op {{fx}} naast de formulebalk en zoek de functie.
![Functie invoegen](beeld/excel-2-basis/13-beeld.webp){klein}
???

# Sorteer: wat verkoopt het best?
+ Klik op **D1**. Houd de muisknop ingedrukt en sleep naar **A7**. De rij **Totaal** doet niet mee.
+ Klik op het tabblad **Start** op {{Sorteren en filteren}} en kies **Sorteren van hoog naar laag**.
  ![Sorteren van hoog naar laag](beeld/excel-2-basis/14-sorteren.webp){echt}
+ Bovenaan staat nu wat het meeste geld opbrengt.
  ![De tosti's brengen het meeste geld op](beeld/excel-2-basis/15-gesorteerd.webp){echt}
!letop | Staat er **van Z naar A**? Dan begon je niet bij **D1**. Selecteer opnieuw. Selecteer ook nooit maar één kolom. Dan raken de prijzen los van de producten. Mis? Druk op [[Ctrl + Z]].

# Maak een grafiek
+ Selecteer **A1** tot en met **A7**.
+ Houd [[Ctrl]] ingedrukt en selecteer **D1** tot en met **D7**.
  ![Kolom A en kolom D zijn geselecteerd](beeld/excel-2-basis/18-selectie.webp){echt}
+ Klik op **Invoegen** en {{Aanbevolen grafieken}}. Kies **Gegroepeerde kolom** en klik op **OK**.
  ![De knop Aanbevolen grafieken](beeld/excel-2-basis/16-aanbevolen.webp){echt}
+ Klik op de titel en typ **Omzet maandag**. Druk op [[Enter]].
!info: Klaar? | Bij elk product staat een formule. | Het totaal is een SOM. | Na sorteren hoort alles nog bij elkaar. | Je grafiek heeft een titel. | Lever je werkmap in via [Teams](#/teams/lever-een-opdracht-in).

# Alle knoppen
| Knop | Naam | Sneltoets of uitleg |
| {{AutoSom}} | AutoSom | Alt + = |
| {{Sorteren en filteren}} | Sorteren en filteren | Ctrl + Shift + L (filter) |
| {{fx}} | Functie invoegen (fx) | Alle functies op een rij |
| {{Aanbevolen grafieken}} | Grafieken | Tabblad Invoegen |
??? Meer weten: waar zit alles op het scherm?
![Tabblad Start en de formulebalk](beeld/excel-2-basis/04-tabblad-start-en-de-formulebalk.webp)
![Tabblad Invoegen](beeld/excel-2-basis/05-tabblad-invoegen.webp)
???


# Er gaat iets mis
| Probleem | Wat doe je? |
| Ik zie #NAAM? | De naam van de functie is fout getypt. Verbeter met [[F2]]. |
| Ik zie #WAARDE! | Er staat tekst, zoals "34 stuks". Typ alleen het getal. |
| Ik zie ##### | De kolom is te smal. Maak hem breder. |
| Mijn totaal klopt niet | Kijk in de formulebalk of het bereik klopt. |
| Na sorteren klopt niets meer | Druk meteen op [[Ctrl + Z]]. |

# Begrippen
| Woord | Betekenis |
| Functie | Een kant-en-klare som met een naam, zoals SOM. |
| Bereik | Een groep cellen, zoals D2:D7. |
| Doortrekken | Een formule kopiëren met het blokje rechtsonder (de vulgreep). |
| Omzet | Al het geld dat binnenkomt: prijs keer aantal. |

# Snelkaart
| Sneltoets | Wat doet het? |
| Alt + = | AutoSom |
| Ctrl + D | Formule naar beneden doortrekken |
| Ctrl + Shift + L | Filter aan of uit |
| Ctrl + ` | Formules laten zien |
