---
titel: Excel 3 · Gevorderd
sub: Excel laat zelf beslissen
versie: 28.05
start: Open **Excel**, klik op **Lege werkmap** en sla hem meteen op in **OneDrive**, met je naam in de bestandsnaam.
---
Maakt de kantine winst? Je laat Excel rekenen, beslissen en zelf kleuren:
![Alleen de croissant kleurt rood](beeld/excel-3-gevorderd/09-alleen-de-croissant-kleurt-rood.webp)

# Reken de winst uit
+ Typ rij 1 helemaal over. Typ daaronder alleen de kolommen **A** tot en met **D**. De rest rekent Excel uit.
  ![Winst = omzet min kosten](beeld/excel-3-gevorderd/03-winst-omzet-min-kosten-trek-de-formules-.webp)
+ Typ in **E2** **=B2*D2** (omzet), in **F2** **=C2*D2** (kosten) en in **G2** **=E2-F2** (winst).
+ Selecteer **E2** tot en met **G2**. Sleep het groene blokje rechtsonder naar rij 7. Dat heet **doortrekken**.
+ Typ in **A8** **Totaal** en in **E8** **=SOM(E2:E7)**. Trek **E8** door naar **G8**.
!tip | Kijk naar de croissant: hij kost de kantine meer dan hij oplevert.

# Laat Excel beslissen met ALS
+ Typ in **H2**: **=ALS(G2>0;"Winst";"Verlies")**
  ![Bij de croissant zegt Excel zelf Verlies](beeld/excel-3-gevorderd/04-trek-de-formule-door-bij-de-croissant-ze.webp)
+ Trek de formule door tot rij 7.
+ Hoeveel producten maken winst? Typ in **D10**: **=AANTAL.ALS(H2:H7;"Winst")**
  ![Excel telt 5 keer Winst](beeld/excel-3-gevorderd/05-excel-telt-5-keer-winst-in-h2-h7.webp)
!letop | Gebruik een puntkomma **;** tussen de delen. Woorden zet je tussen **" "**.
??? Meer weten: tekens in een vraag
| Teken | Betekenis |
| > | groter dan |
| < | kleiner dan |
| = | gelijk aan |
| >= | groter dan of gelijk aan |
| <= | kleiner dan of gelijk aan |
Niets laten zien bij nee? Typ **""**. Bijvoorbeeld **=ALS(D2>=30;"Topper";"")**.
???

# Laat verlies vanzelf rood kleuren
+ Selecteer **G2** tot en met **G7** en klik op het tabblad **Start** op **Voorwaardelijke opmaak**.
  ![Voorwaardelijke opmaak](beeld/excel-3-gevorderd/06-beeld.webp){klein}
+ Kies **Markeringsregels voor cellen** en **Kleiner dan...**
  ![Kies Kleiner dan...](beeld/excel-3-gevorderd/07-het-submenu-kies-kleiner-dan.webp){klein}
+ Typ **0** en klik op **OK**.
  ![Het venster Kleiner dan...](beeld/excel-3-gevorderd/08-het-venster-kleiner-dan.webp)
!tip | Maak de inkoop van de croissant **1,20**. Het rood verdwijnt vanzelf.

# Zet een cel vast met $
Alle prijzen gaan **20%** omhoog. Je rekent de nieuwe prijzen uit op een nieuw blad.
+ Klik onderaan op het **plusje**. Typ de producten in kolom **A** en de prijzen in kolom **B**.
+ Typ in **C1** **Nieuwe prijs**, in **D1** **Verhoging** en in **E1** **20%**.
+ Typ in **C2**: **=B2*(1+$E$1)**
+ Trek de formule door tot rij 7. Alle prijzen worden duurder.
  ![Zonder $ gaat het mis: Excel kijkt naar E2](beeld/excel-3-gevorderd/10-beeld.webp){klein} ![Met $E$1 blijft Excel naar E1 kijken](beeld/excel-3-gevorderd/11-beeld.webp){klein}
!info: Onthoud | **E1** schuift mee als je doortrekt. **$E$1** blijft staan. Klik in de formule op E1 en druk op [[F4]].

# Maak een blad per dag
+ Klik onderaan met de rechtermuisknop op **Blad1**. Kies **Naam wijzigen** en typ **Maandag**.
  ![Bladen per dag](beeld/excel-3-gevorderd/12-beeld.webp){klein}
+ Klik weer met rechts op **Maandag**. Kies **Verplaatsen of kopiëren**, vink **Kopie maken** aan en klik op **OK**.
+ Noem de kopie **Dinsdag** en typ andere aantallen in kolom **D**.
+ Maak met het **plusje** een blad **Week**. Typ kolom **A** en rij 1 over van het plaatje hieronder.
+ Klik op **B4** en typ **=**. Klik op blad **Maandag** op **G8**, typ **+**, klik op blad **Dinsdag** op **G8** en druk op [[Enter]].
  ![=Maandag!G8 is cel G8 op het blad Maandag](beeld/excel-3-gevorderd/13-maandag-g8-betekent-cel-g8-op-het-blad-m.webp){klein}
!info: Klaar? | Winst is een formule. | ALS zegt zelf Winst of Verlies. | Verlies kleurt vanzelf rood. | Nieuwe prijzen gebruiken $E$1. | Lever je werkmap in via [Teams](#/teams/lever-een-opdracht-in).

# Er gaat iets mis
| Probleem | Wat doe je? |
| #NAAM? bij ALS | Je bent de **" "** vergeten, of ALS is fout getypt. |
| Excel accepteert de formule niet | Gebruik een puntkomma **;**, geen komma. |
| Na doortrekken klopt rij 3 niet | Maak van E1 **$E$1** met [[F4]]. |
| De kleur verandert niet mee | Selecteer G2:G7 en maak de regel opnieuw. |
| #VERW! | De formule kijkt naar een cel of blad dat weg is. Maak hem opnieuw. |
| Een kleur die ik niet meer wil | **Voorwaardelijke opmaak**, **Regels wissen**. |

# Begrippen
| Woord | Betekenis |
| Winst | Omzet min kosten. Negatief = verlies. |
| ALS | Stelt een vraag en kiest tussen twee antwoorden. |
| AANTAL.ALS | Telt alleen cellen die aan een voorwaarde voldoen. |
| Voorwaardelijke opmaak | Een kleur die vanzelf verandert. |
| Vaste cel ($) | Een cel die niet meeschuift, zoals $E$1. |
| Werkblad | Eén blad in je werkmap, zoals Maandag. |
