---
titel: 3D printen voor beginners
sub: Van STL-bestand naar print met Bambu Studio
versie: 28.04
start: Open **Bambu Studio** (Windows-toets, typ **bambu**). Klik op **Nieuw project maken**. Inloggen alleen als je docent dat zegt.
---
Je maakt van je 3D-ontwerp (STL) een opdracht voor de printer. Dat heet **slicen**. Daarna print je via een USB-stick of SD-kaart.
![Een bootje, geprint op onze X1C](beeld/3d-printen/24-een-bootje-geprint-op-onze-x1c.webp){klein}
!veilig | Het mondstuk is gloeiend heet. Raak het nooit aan. | Handen uit de printer, deur dicht. Lang haar vast. | Rook, rare geur of hard geluid? Druk op **stop** en roep je docent.

# Kies je printer
+ Klik op de printerkaart {{Printer}}.
+ Kies **Bambu Lab X1 Carbon** of **Creality K1C**.
  ![De lijst met printers](beeld/3d-printen/14-beeld.webp){klein}
+ Kijk bij filament {{Filament}}: vak 1 staat op **PLA**.
  ![Vak 1 op PLA](beeld/3d-printen/18-beeld.webp){klein}
??? Meer weten: printer staat niet in de lijst
Klik in de lijst op {{Printers selecteren/verwijderen}}. Vink jouw printer aan, klik op {{Volgende}} en dan op {{Voltooien}}.
![Printerselectie](beeld/3d-printen/15-beeld.webp)
???

# Laad je model en leg het plat
+ Sleep je STL-bestand in het venster.
+ Klik je model aan en druk op [[F]] of klik bovenin op {{Op vlak leggen}}.
+ Klik op het grootste platte vlak. Dat komt onderop.
  ![Leg het grootste platte vlak onderop](beeld/3d-printen/22-leg-het-grootste-platte-vlak-onderop.webp)
+ Is je model **rood**? Het is te groot. Druk op [[S]] en maak het kleiner.

# Controleer de instellingen
+ Klik links onderaan op het tabblad {{Veelgebruikt}}.
+ Kijk of hier staat: laaghoogte **0,2**, vulling **15**, wanden **2**.
  ![Laaghoogte, vulling en wanden](beeld/3d-printen/uit-laag-vulling-wanden.webp){klein}
+ Zweeft een deel in de lucht? Vink {{Support}} aan.
??? Meer weten: wanneer heb je support nodig?
De printer legt laag op laag. Zit er niets onder een stuk, dan zakt het plastic naar beneden. Support is tijdelijk steunmateriaal. Na het printen trek je het er met je handen af.
![Wanneer wel en wanneer geen support](beeld/3d-printen/25-wanneer-wel-en-wanneer-geen-support.webp)
Hoog en smal model? Zet **Brim** (extra randje) aan bij het tabblad **Andere**.
???

# Slice en bekijk je print
+ Klik rechtsboven op {{Slice printbed}}.
+ Kijk rechtsonder naar de **printtijd**.
  ![Voorvertoning](beeld/3d-printen/23-beeld.webp){klein}
+ Te lang voor je les? Maak je model kleiner of kies laaghoogte **0,28 mm**.
  ![Hetzelfde voorwerp met drie laaghoogtes](beeld/3d-printen/02-hetzelfde-voorwerp-drie-keer-geprint-met.webp){klein}

# Zet je print op de stick
+ Klik op het **pijltje** van {{Printplaat}}.
+ Kies het bestand voor jouw printer en sla het op de stick of kaart op.
  ![Micro-SD-kaart (X1C)](beeld/3d-printen/05-beeld.webp) ![USB-stick (K1C)](beeld/3d-printen/07-beeld.webp)
| Printer | Kies | Opslaan op |
| X1C | **Export plate sliced file** | micro SD-kaart |
| K1C | **Export G-code file** | USB-stick |
!letop | Vertel je docent dat je gaat printen. Hij of zij zet de print met je aan.

# Start de print
+ Is de bouwplaat schoon? Steek de stick of kaart in de printer.
+ X1C: tik op het **mapje**, **SD-kaart**, je bestand, **Start**. K1C: tik op **Print**, **USB**, je bestand, **Start**.
  ![Bambu Lab X1C](beeld/3d-printen/04-beeld.webp) ![Creality K1C](beeld/3d-printen/06-beeld.webp)
+ Blijf bij de printer tot de eerste laag klaar is. De lijntjes liggen plat en tegen elkaar.
+ Klaar en afgekoeld? Haal de plaat eruit, **buig hem een beetje** en je print springt los.
!info: Weetje | Valt er plastic uit de achterkant van de X1C? Dat is printer-poep: de printer spoelt plastic weg. Dat hoort zo.

# Alle knoppen
| Knop | Naam | Sneltoets of uitleg |
| {{Voorbereiden}} | Voorbereiden | Alles klaarzetten |
| {{Voorvertoning}} | Voorvertoning | Je print laag voor laag |
| {{Toevoegen}} | Toevoegen | Ctrl + I |
| {{Schikken}} | Schikken | A |
| {{Verplaatsen}} | Verplaatsen | M |
| {{Draaien}} | Draaien | R |
| {{Schalen}} | Schalen | S |
| {{Op vlak leggen}} | Op vlak leggen | F |
| {{Slice printbed}} | Slice printbed | Ctrl + R |
| {{Printplaat}} | Pijltje: exporteren | Naar USB of SD-kaart |
| {{Printer}} | Printer | X1 Carbon of K1C |
| {{Filament}} | Filament | Vak 1: PLA |
| {{Geavanceerd}} | Geavanceerd | Uit laten |
| {{Laaghoogte}} | Laaghoogte | 0,2 mm |
| {{Vulling}} | Vulling | 15% |
| {{Wanden}} | Wanden | 2 |
| {{Support}} | Support | Alleen als iets zweeft |
??? Meer weten: waar zit alles op het scherm?
![Het scherm van Bambu Studio](beeld/3d-printen/08-beeld.webp)
???


# Er gaat iets mis
| Probleem | Wat doe je? |
| Print laat los van de plaat | Stop. Vraag je docent de plaat schoon te maken. Leg je model plat {{Op vlak leggen}} en zet **Brim** aan. |
| Kluwen plastic (spaghetti) | **Stop direct** en haal je docent. |
| Er komt niets uit de printer | Haal je docent. Trek niet zelf aan het filament. |
| Stuk hangt los of is rommelig | Zet {{Support}} aan en slice opnieuw. |
| Model is rood | Te groot. Maak kleiner met [[S]]. |
| K1C ziet je bestand niet | Je hebt een **.gcode**-bestand nodig, geen .3mf. Geen spaties in de naam. |

# Begrippen
| Woord | Betekenis |
| STL | 3D-bestand met de vorm van je model. |
| Slicen | Je model in laagjes verdelen voor de printer. |
| G-code | De opdracht voor de printer. |
| Filament | Plastic draad. Wij printen met PLA. |
| Laag | Eén dun laagje plastic. Een print heeft er honderden. |
| Vulling | Hoe vol de binnenkant is. |
| Support | Steunmateriaal onder delen die zweven. |
| Brim | Extra randje zodat je print blijft staan. |
