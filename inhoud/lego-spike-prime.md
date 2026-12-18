---
titel: Programmeren met LEGO SPIKE Prime
sub: Van hub tot robot op de wedstrijdtafel
versie: 28.02
start: Open de **SPIKE**-app (Windows-toets, typ **spike**) en kies **SPIKE Prime**. Engels? **Settings**, **Language**, **Nederlands**.
---
Je bouwt een robot en programmeert hem met blokken. Aan het eind rijdt hij zelf over de wedstrijdtafel van **FIRST LEGO League**.
![Een wedstrijdrobot: een rijbasis met een arm](beeld/lego-spike-prime/10-beeld.webp){klein}

# Bouw een rijbasis
+ Klik links op **Bouwen** [g8].
  ![Bouwen](beeld/lego-spike-prime/08-beeld.webp){klein}
+ Kies **Geavanceerde rijbasis bouwen** en volg de instructie.
  ![Geavanceerde rijbasis bouwen](beeld/lego-spike-prime/09-beeld.webp)
+ Schrijf op welke motor op welke poort (A tot F) zit.

# Verbind je hub
+ Klik op **Nieuw project** [9], typ een naam met je naam erin, kies **Woordblokken** en **CREËREN**.
  ![Nieuw project](beeld/lego-spike-prime/11-beeld.webp) ![Woordblokken, CREËREN](beeld/lego-spike-prime/12-beeld.webp)
+ Steek de USB-kabel in de hub en de laptop. Druk op de middelste knop [g3] van de hub.
  ![De knoppen van de hub](beeld/lego-spike-prime/04-beeld.webp){klein}
+ Klik op **Verbinden** [17], kies **USB** en je hub.
  ![Verbinden](beeld/lego-spike-prime/15-beeld.webp){klein}
+ Vraagt de app een kleur? Klik op de kleur van de knop. Wit = bijwerken: kabel er niet uit.
  ![Welke kleur heeft de knop?](beeld/lego-spike-prime/16-beeld.webp){klein}
!letop | Gebruik de kabel, geen Bluetooth. Dat mag niet bij de wedstrijd.

# Laat je naam zien
+ Klik op **Licht** en sleep **aanzetten** onder het startblok [18].
+ Sleep **schrijven** eronder en typ je naam.
  ![Je eerste programma](beeld/lego-spike-prime/17-beeld.webp){klein}
+ Klik rechtsonder op **starten** [g20] en kijk naar de hub.
  ![Starten](beeld/lego-spike-prime/18-beeld.webp){klein}

# Laat je robot rijden
+ Klik op **Beweging**. Sleep **beweging motoren instellen op** [21] onder het startblok. Kies je twee wielpoorten.
+ Sleep **bewegen … gedurende** [22] eronder: pijltje omhoog, **20 cm**.
+ Sleep **beweeg … gedurende** [23] eronder met **rechts: 100**. Nu draait hij op zijn plek.
  ![Blokken voor rijden](beeld/lego-spike-prime/19-beeld.webp){klein}
+ Zet de robot op tafel en klik op **starten** [g20].
!tip | **rechts: 0** = rechtdoor. Hoe hoger, hoe scherper de bocht.

# Rijd precies
+ Meet hoeveel cm je robot rijdt bij 1 rotatie. Vul dat in bij **stel 1 motorrotatie in op** [27], bovenaan.
+ Zet **snelheid beweging instellen op** [26] op **30 tot 50%**.
+ Start altijd op **precies dezelfde plek**, bijvoorbeeld tegen de rand.

# Stop bij een lijn
+ Sleep **bewegen starten** [24] onder het startblok.
+ Sleep uit **Bediening** het blok **wacht tot** [30] eronder.
  ![Bediening: wacht tot](beeld/lego-spike-prime/21-beeld.webp){klein}
+ Sleep uit **Sensoren** het blok **is kleur?** [28] in het gat. Kies de poort en **zwart**.
+ Sleep **stoppen met bewegen** [25] eronder.
  ![Stoppen bij een lijn](beeld/lego-spike-prime/20-beeld.webp){klein}
!tip | Stoppen voor een muur? Gebruik **is dichterbij dan** [29] met de afstandsensor.

# Beweeg een arm
+ Sluit de armmotor aan op een vrije poort.
+ Klik op **Motoren** en sleep **laten lopen … op** [31] in je programma.
+ Kies de poort, **graden** en bijvoorbeeld **90**. Test en pas het getal aan.
  ![Een arm laten bewegen](beeld/lego-spike-prime/22-beeld.webp){klein}

# Zet je programma op de hub
+ Sla je project op: **Bestand**, **Opslaan als**, in **OneDrive**.
+ Klik rechtsonder op het icoontje van de hub, kies een plek en klik op **Downloaden naar Hub** [19].
  ![Downloaden naar de hub](beeld/lego-spike-prime/23-beeld.webp){klein}
+ Op de hub: kies het nummer met links [2] en rechts [4], start met de middelste knop [g3].
  ![De knoppen van de hub](beeld/lego-spike-prime/24-beeld.webp){klein}
!info: Klaar voor de wedstrijd? | Hub opgeladen. | Elke opdracht een eigen nummer op de hub. | Robot start altijd op dezelfde plek in de thuisbasis. | Projecten staan in OneDrive.

# Ruim op
+ Zet de hub uit: middelste knop **5 seconden** ingedrukt.
+ Haal je robot uit elkaar, tenzij je docent zegt dat hij mag blijven.
+ Leg elk onderdeel op zijn plek, zoals op de kaart in de bak.
  ![De kaart in de bak](beeld/lego-spike-prime/25-beeld.webp)

# Alle knoppen
![Het programmeerscherm](beeld/lego-spike-prime/13-beeld.webp){klein}
| Nr | Knop | Wat doe je ermee? |
| [2] [4] | Links / rechts op de hub | Programma kiezen |
| [g3] | Middelste knop | Aan, starten. 5 seconden: uit |
| [g5] | Home | Beginscherm |
| [g6] | Starten | Zes korte oefenlessen |
| [g8] | Bouwen | Bouwinstructies |
| [9] | Nieuw project | Zelf programmeren |
| [15] | Groepen | Beweging, Licht, Sensoren … |
| [17] | Verbinden | Hub verbinden |
| [18] | Startblok | Hier begint je programma |
| [19] | Downloaden naar Hub | Programma op de hub zetten |
| [g20] | Starten | Programma uitvoeren |

# Er gaat iets mis
| Probleem | Wat doe je? |
| Hub gaat niet aan | Batterij leeg. Laad op met de USB-kabel (ongeveer 2 uur). |
| Hub verbindt niet | Hub aan, kabel opnieuw erin, kies **USB**. |
| Robot draait de verkeerde kant op | Wissel de poorten in **beweging motoren instellen op**. |
| Robot rijdt steeds anders | Langzamer rijden, zelfde startplek, volle batterij. |
| Stopt niet op de lijn | Zit de kleursensor dicht boven de tafel? Klopt de poort? |
| Project is weg | Andere laptop. Open je bestand uit OneDrive. |

# Begrippen
| Woord | Betekenis |
| Hub | Het brein van je robot. |
| Poort | Aansluiting op de hub: A tot F. |
| Rijbasis | Robot met twee wielmotoren. |
| Rotatie | Eén keer helemaal rond. |
| Sensor | Meet iets, zoals kleur of afstand. |
| Thuisbasis | Plek op de tafel waar je robot start. |
