---
titel: Programmeren met MakeCode
sub: Met blokjes in Edge en een USB-kabel
versie: 28.05
start: Open **Edge** en ga naar [makecode.microbit.org](https://makecode.microbit.org/). Een account heb je niet nodig. Engels? Tandwiel, **Language**, **Nederlands**.
---
Je bouwt een programma met blokjes, test het op je scherm en zet het op een **micro:bit**.
![Zo ziet je programma eruit](beeld/microbit/10-zo-ziet-je-programma-eruit.webp){klein}

# Maak een project
+ Klik op {{Nieuw project}}.
  ![Nieuw project](beeld/microbit/03-beeld.webp){klein}
+ Typ een naam, bijvoorbeeld **Hart**, en klik op {{Aanmaken}}.
  ![Een project maken](beeld/microbit/04-het-venster-een-project-maken.webp){klein}
+ Zie je een blauw vak in het Engels? Klik op het **kruisje**.
  ![De rondleiding sluiten](beeld/microbit/05-de-rondleiding-in-het-engels.webp){klein}
  ![Het werkscherm](beeld/microbit/06-het-werkscherm-van-makecode.webp)

# Bouw een kloppend hart
+ Klik op {{Basis}} en sleep {{toon pictogram}} in het blok **de hele tijd**. Klik op het plaatje in het blok en kies het grote hart.
  ![De groep Basis](beeld/microbit/09-blokken-in-de-groep-basis.webp){klein}
+ Sleep {{pauzeer (ms)}} eronder en typ **75**.
+ Sleep nog een **toon pictogram** eronder. Kies het kleine hart.
+ Sleep nog een **pauzeer (ms)** eronder en typ **75**.
+ Kijk naar de simulator: het hart klopt.
  ![De simulator](beeld/microbit/11-de-simulator-laat-het-hart-zien.webp)
!tip | 1000 ms is 1 seconde. Groter getal = langzamer hart.

# Zet het op de micro:bit
+ Steek de USB-kabel in de micro:bit en in je laptop.
  ![De micro:bit met de USB-kabel](beeld/microbit/14-de-micro-bit-met-de-usb-kabel.webp){klein}
+ Klik op de {{drie puntjes}} naast {{Downloaden}} en kies **Verbind het apparaat**.
  ![Het menu bij de drie puntjes](beeld/microbit/15-het-menu-bij-de-drie-puntjes.webp){klein}
+ Klik op {{Volgende}}, {{Koppelen}}, **BBC micro:bit CMSIS-DAP** en {{Connect}}.
  ![Volgende](beeld/microbit/16-beeld.webp) ![Koppelen](beeld/microbit/17-beeld.webp)
  ![Het venster van je browser](beeld/microbit/18-het-venster-van-je-browser.webp){klein}
+ Klik op {{Downloaden}}. Het lampje knippert en je programma start.
!tip | Koppelen doe je één keer. Daarna klik je alleen op **Downloaden**.
??? Meer weten: koppelen lukt niet
Klik op de drie puntjes en kies **Download als bestand**. Open de **Verkenner** en sleep het **.hex**-bestand uit **Downloads** naar de schijf **MICROBIT**.
![Download voltooid: Klaar](beeld/microbit/19-het-venster-download-voltooid.webp) ![De micro:bit in de Verkenner](beeld/microbit/20-de-micro-bit-in-de-verkenner.webp)
???

# Gebruik de knoppen
+ Klik bovenin op het **huisje** en maak een nieuw project **Knoppen**.
+ Klik op {{Invoer}} en sleep {{wanneer knop A wordt ingedrukt}} naar het werkgebied.
  ![De groep Invoer](beeld/microbit/21-de-groep-invoer.webp){klein}
+ Sleep uit {{Basis}} het blok **toon lichtjes** erin en klik de letter **A** aan.
+ Doe hetzelfde met de letter **B**. Klik in het nieuwe blok op **A** en kies **B**.
  ![Knop A is ingedrukt](beeld/microbit/22-beeld.webp) ![De twee blokken](beeld/microbit/23-beeld.webp)
+ Test: klik in de simulator op **A** en **B**.

# Bewaar je project
+ Klik op {{Opslaan}}. Je krijgt een **.hex**-bestand.
  ![Downloaden, naam en Opslaan](beeld/microbit/08-onderaan.webp){klein}
+ Zet dat bestand in je OneDrive. [Zo doe je dat](#/onedrive/zet-een-bestand-uit-downloads-in-onedrive).
+ Weer openen? Klik op het **huisje**, {{Importeren}} en kies je bestand.
  ![Importeren](beeld/microbit/24-de-startpagina.webp) ![Bestand importeren](beeld/microbit/25-het-venster-importeren.webp)
!letop | MakeCode bewaart alleen in de browser. Geschiedenis gewist = project weg. Bewaar dus altijd het bestand.

# Alle knoppen
| Knop | Naam | Wat doe je ermee? |
| | Tandwiel | Instellingen, zoals de taal |
| | Simulator | Testen op je scherm |
| | Blokken | Alle blokjes in groepen |
| | Werkgebied | Hier bouw je je programma |
| {{Blokken code}} | Blokken / code | Wisselen naar JavaScript of Python |
| {{Downloaden}} | Downloaden | Op de micro:bit zetten |
| {{Drie puntjes}} | Drie puntjes | Verbinden of download als bestand |
| {{Opslaan}} | Opslaan | Project als bestand |
| | Huisje | Startpagina |

## Welke groep heb je nodig?
| Ik wil … | Kijk bij |
| iets laten zien | **Basis** |
| iets doen bij een knop of schudden | **Invoer** |
| geluid maken | **Muziek** |
| iets herhalen | **Lussen** |
| als dit, dan dat | **Logisch** |
| een score onthouden | **Variabelen** |
??? Meer weten: waar zit alles op het scherm?
![Het werkscherm](beeld/microbit/06-het-werkscherm-van-makecode.webp)
???


# Er gaat iets mis
| Probleem | Wat doe je? |
| Micro:bit staat niet in de lijst | Kabel goed erin, andere poort of andere kabel. Of **Download als bestand**. |
| Er gebeurt niets op de micro:bit | Wacht tot het lampje stopt. Kabel eruit en erin, opnieuw **Downloaden**. |
| Simulator staat stil | Klik op de **groene driehoek**. |
| Blokje doet niets | Het staat los. Zet het vast in een blok zoals **de hele tijd**. |
| Blokje te veel | Sleep het terug naar de blokken. |
| Iets weggehaald | Klik rechtsonder op het pijltje terug. |

# Begrippen
| Woord | Betekenis |
| Blok | Puzzelstukje met een opdracht. |
| Simulator | Een micro:bit op je scherm. |
| Pictogram | Plaatje op de 25 lampjes. |
| ms | Milliseconde. 1000 ms = 1 seconde. |
| Invoer | Iets wat de micro:bit voelt, zoals een knop. |
| Uitvoer | Iets wat de micro:bit doet, zoals lampjes aan. |
| .hex | Bestand met je programma. |
