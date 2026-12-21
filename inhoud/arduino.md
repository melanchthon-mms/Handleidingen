---
titel: Programmeren met Arduino
sub: Deel 1. LEDs, knoppen en sensoren
versie: 28.05
start: Open **Edge**, ga naar [tinkercad.com/joinclass](https://www.tinkercad.com/joinclass), typ de klascode en log in met je bijnaam.
---
Je bouwt een schakeling eerst in **Tinkercad Circuits** en test hem. Werkt het? Dan bouw je hem echt, met een Arduino en een breadboard.
![Een Arduino Uno met een breadboard en LEDs](beeld/arduino/01-een-arduino-uno-met-een-breadboard-en-le.webp){klein}
!veilig | Haal de USB-kabel los **voordat** je iets aan de schakeling verandert. | Altijd een **weerstand** bij een LED. | Wordt iets warm of ruik je iets? Kabel los en roep je docent.

# Bouw in Tinkercad
+ Klik op **+ Maken** en kies **Circuit**.
+ Sleep een **Arduino Uno** en een **breadboard** naar het werkvlak.
+ Klik op een gaatje en sleep naar een ander gaatje: dat is een draad.
  ![Tinkercad Circuits](beeld/arduino/16-tinkercad-circuits-links-de-schakeling-r.webp)
+ Klik op **Code**, kies **Blokken** en sleep blokken naar het werkvlak.
  ![Het codevenster in Tinkercad](beeld/arduino/17-het-codevenster-in-tinkercad.webp)
+ Klik op **Simulatie starten**.
??? Meer weten: hoe werkt een breadboard?
De lange rijen aan de zijkant zijn **+** (rood) en **−** (blauw, GND). In het midden is elk rijtje van **vijf gaatjes** verbonden. Over de gleuf in het midden is niets verbonden.
![De stroomrails en de rijtjes](beeld/arduino/13-rood-de-stroomrails-zwart-de-rijtjes-van.webp){klein}
???

# Laat een LED knipperen
+ Zet een LED in het breadboard. **Lange pootje** via een weerstand naar **pin 13**.
+ Klik op de weerstand. Typ **330** en kies **Ω** (ohm). Dat is hoe sterk hij de stroom remt.
+ **Korte pootje** naar **GND**.
  ![De schakeling](beeld/arduino/19-de-schakeling-van-project-1.webp)
+ Maak de blokken zoals op de afbeelding.
  ![De blokken](beeld/arduino/20-de-blokken-van-project-1.webp){klein}
+ Start de simulatie. Knippert de LED?
??? De code in tekst
```
void setup() {
  pinMode(13, OUTPUT);      // pin 13 is een uitgang
}
void loop() {
  digitalWrite(13, HIGH);   // LED aan
  delay(1000);              // wacht 1 seconde
  digitalWrite(13, LOW);    // LED uit
  delay(1000);              // wacht 1 seconde
}
```
???
!tip: Zelf proberen | Laat de LED twee keer zo snel knipperen.

# Zet je code op de Arduino
+ Klik in Tinkercad bij **Code** op **Code downloaden** en open het bestand. Het opent in de **Arduino IDE**.
  ![De Arduino IDE](beeld/arduino/03-beeld.webp){klein}
+ Bouw de schakeling echt na: **dezelfde pinnen**, dezelfde gaatjes.
+ Sluit de Arduino aan met de USB-kabel. Kies bij **Bord selecteren** de **Arduino Uno**.
  ![De balk bovenaan de Arduino IDE](beeld/arduino/18-de-balk-bovenaan-de-arduino-ide.webp)
+ Klik op **Uploaden** (pijltje naar rechts). Je schakeling doet nu hetzelfde als in Tinkercad.
!info | Zo zet je vanaf nu elk project op de echte Arduino.

# Laat twee LEDs om de beurt knipperen
+ Sluit een tweede LED aan op **pin 12**, net als de eerste.
  ![De schakeling](beeld/arduino/21-de-schakeling-van-project-2.webp)
+ Maak de blokken: pin 13 aan en 12 uit, wachten, dan andersom.
  ![De blokken](beeld/arduino/22-de-blokken-van-project-2.webp){klein}
+ Start de simulatie.
+ Klik bij **Code** op **Tekst** en verander **1000** in **250**. Wat zie je?
??? De code in tekst
```
int ledPin1 = 13;   // de eerste LED zit op pin 13
int ledPin2 = 12;   // de tweede LED zit op pin 12
void setup() {
  pinMode(ledPin1, OUTPUT);
  pinMode(ledPin2, OUTPUT);
}
void loop() {
  digitalWrite(ledPin1, HIGH);   // LED 1 aan
  digitalWrite(ledPin2, LOW);    // LED 2 uit
  delay(1000);
  digitalWrite(ledPin1, LOW);    // LED 1 uit
  digitalWrite(ledPin2, HIGH);   // LED 2 aan
  delay(1000);
}
```
???
!tip: Zelf proberen | Voeg een derde LED toe op pin 11 en maak een looplicht.

# Zet een LED aan met een knop
+ Zet een drukknop **over de gleuf** van het breadboard.
+ Eén kant naar **5V**. Andere kant naar **pin 2** én via 10 kΩ naar **GND**.
  ![De schakeling](beeld/arduino/24-de-schakeling-van-project-4.webp)
+ Maak de blokken met **als … anders**.
  ![De blokken](beeld/arduino/25-de-blokken-van-project-4.webp){klein}
+ Start de simulatie en klik op de knop.
??? Meer weten: als … anders
**Als** het regent, neem je een paraplu mee, **anders** niet. Zo beslist de Arduino ook.
![Als … dan … anders (bij Besturen)](beeld/arduino/23-de-blokken-als-dan-en-als-dan-anders-bij.webp){klein}
```
int buttonPin = 2;   // de drukknop zit op pin 2
int ledPin = 13;     // de LED zit op pin 13
void setup() {
  pinMode(buttonPin, INPUT);    // de knop is een ingang
  pinMode(ledPin, OUTPUT);      // de LED is een uitgang
}
void loop() {
  if (digitalRead(buttonPin) == HIGH) {   // is de knop ingedrukt?
    digitalWrite(ledPin, HIGH);           // ja: LED aan
  } else {
    digitalWrite(ledPin, LOW);            // nee: LED uit
  }
}
```
???

# Gebruik twee knoppen
+ Zet er een tweede knop bij op **pin 3**.
  ![De schakeling](beeld/arduino/27-de-schakeling-van-project-5.webp)
+ Maak de blokken: LED aan als knop 1 **of** knop 2 is ingedrukt.
  ![De blokken](beeld/arduino/28-de-blokken-van-project-5.webp)
+ Start de simulatie en probeer beide knoppen.
??? Meer weten: en, of en vergelijken
| Teken | Betekent |
| == | is gelijk aan |
| != | is niet gelijk aan |
| > en < | groter dan, kleiner dan |
| && | en: allebei waar |
| twee rechte strepen | of: minstens één waar |
```
int buttonPin1 = 2;   // eerste knop
int buttonPin2 = 3;   // tweede knop
int ledPin = 13;      // LED
void setup() {
  pinMode(buttonPin1, INPUT);
  pinMode(buttonPin2, INPUT);
  pinMode(ledPin, OUTPUT);
}
void loop() {
  // LED aan als knop 1 OF knop 2 is ingedrukt
  if (digitalRead(buttonPin1) == HIGH || digitalRead(buttonPin2) == HIGH) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}
```
???
!tip: Zelf proberen | Laat de LED alleen aangaan als je **beide** knoppen indrukt.

# Maak een LED fel of zacht
+ Zet de LED-draad op **pin 9**. Pinnen met een **~** kunnen een LED half laten branden.
  ![De PWM-pinnen met een ~](beeld/arduino/29-beeld.webp){klein}
+ Maak de blokken: knop 1 = zacht (25), knop 2 = fel (255).
  ![De blokken](beeld/arduino/31-de-blokken-van-project-6.webp){klein}
+ Start de simulatie en druk om de beurt.
??? De code in tekst
```
const int knopZacht = 2;   // deze knop maakt de LED zacht
const int knopFel = 3;     // deze knop maakt de LED fel
const int ledPin = 9;      // PWM-pin met een ~
void setup() {
  pinMode(knopZacht, INPUT);
  pinMode(knopFel, INPUT);
  pinMode(ledPin, OUTPUT);
}
void loop() {
  if (digitalRead(knopZacht) == HIGH) {
    analogWrite(ledPin, 25);    // zacht: 25 van de 255
  }
  if (digitalRead(knopFel) == HIGH) {
    analogWrite(ledPin, 255);   // fel: helemaal aan
  }
  delay(10);
}
```
???

# Laat een LED langzaam aan en uit gaan
+ Sluit een LED aan op **pin 9**.
  ![De schakeling](beeld/arduino/33-de-schakeling-van-project-7.webp)
+ Maak de blokken met **tellen**: van 0 tot 255 in stapjes van 5.
  ![De blokken](beeld/arduino/34-de-blokken-van-project-7.webp){klein}
+ Start de simulatie. Wordt de LED langzaam feller en weer zachter?
??? De code in tekst
```
int brightness = 0;   // de felheid van de LED
void setup() {
  pinMode(9, OUTPUT);
}
void loop() {
  // feller: van 0 tot 255, in stapjes van 5
  for (brightness = 0; brightness <= 255; brightness += 5) {
    analogWrite(9, brightness);
    delay(30);   // wacht 30 milliseconden
  }
  // zachter: van 255 terug naar 0
  for (brightness = 255; brightness >= 0; brightness -= 5) {
    analogWrite(9, brightness);
    delay(30);
  }
}
```
???
!tip: Zelf proberen | Verander het wachten (30) en kijk wat er gebeurt.

# Lees een draaiknop uit
+ Zet een draaiknop op het breadboard. Buitenste pootjes naar **5V** en **GND**, middelste naar **A0**.
  ![De drie pootjes van de draaiknop](beeld/arduino/37-een-potentiometer-en-zijn-drie-pootjes.webp){klein}
  ![De schakeling](beeld/arduino/38-de-schakeling-van-project-8.webp)
+ Maak de blokken zoals op de afbeelding.
  ![De blokken](beeld/arduino/39-de-blokken-van-project-8.webp){klein}
+ Start de simulatie en klik onder de code op **Seriële monitor**.
  ![Seriële monitor](beeld/arduino/36-beeld.webp){klein}
+ Draai aan de knop. Je ziet een getal van 0 tot 1023.
??? De code in tekst
```
int sensorValue = 0;   // hierin bewaar je de meting
void setup() {
  pinMode(A0, INPUT);
  Serial.begin(9600);   // start de seriële monitor
}
void loop() {
  sensorValue = analogRead(A0);   // lees de draaiknop
  Serial.println(sensorValue);    // zet het getal op je scherm
  delay(10);
}
```
???

# Dim een LED met een draaiknop
+ Zet bij de draaiknop een LED op **pin 9**.
  ![De schakeling](beeld/arduino/40-de-schakeling-van-project-9.webp)
+ Maak de blokken met **map**: 0–1023 wordt 0–255.
  ![De blokken](beeld/arduino/41-de-blokken-van-project-9.webp)
+ Start de simulatie en draai aan de knop.
??? De code in tekst
```
int sensorValue = 0;
void setup() {
  pinMode(A0, INPUT);   // draaiknop
  pinMode(9, OUTPUT);   // LED
  Serial.begin(9600);
}
void loop() {
  // 0-1023 van de draaiknop omrekenen naar 0-255 voor de LED
  sensorValue = map(analogRead(A0), 0, 1023, 0, 255);
  Serial.println(sensorValue);
  analogWrite(9, sensorValue);
  delay(10);
}
```
???

# Meet licht
+ LDR: één pootje naar **5V**, het andere naar **A0** én via 10 kΩ naar **GND**.
  ![De schakeling](beeld/arduino/42-de-schakeling-van-project-10.webp)
+ Maak de blokken en open de **Seriële monitor**.
  ![De blokken](beeld/arduino/43-de-blokken-van-project-10.webp){klein}
+ Klik op de LDR en schuif: meer of minder licht.
??? De code in tekst
```
int ldrValue = 0;   // de meting van de lichtsensor
void setup() {
  pinMode(A0, INPUT);
  Serial.begin(9600);
}
void loop() {
  ldrValue = analogRead(A0);    // lees de lichtsensor
  Serial.println(ldrValue);     // zet het getal op je scherm
  delay(10);
}
```
???
!tip: Zelf proberen | LED op pin 13 aan als de waarde onder 500 komt. Een straatlamp!

# Meet afstand
+ Sensor: **VCC** naar 5V, **GND** naar GND, **Trig** naar pin 2, **Echo** naar pin 3.
  ![De schakeling](beeld/arduino/44-de-schakeling-van-project-11.webp)
+ Maak de blokken en open de **Seriële monitor**.
  ![De blokken](beeld/arduino/45-de-blokken-van-project-11.webp)
+ Klik op de sensor en sleep het bolletje dichterbij en verder weg.
??? De code in tekst
```
const int trigPin = 2;   // Trig: stuurt het geluid
const int echoPin = 3;   // Echo: hoort de echo
int duration, distance;
void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}
void loop() {
  digitalWrite(trigPin, LOW);    // stuur een kort geluidje
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  duration = pulseIn(echoPin, HIGH);    // hoe lang duurt de echo?
  distance = duration * 0.034 / 2;      // reken om naar centimeters
  Serial.print(distance);
  Serial.println(" cm");
  delay(1000);   // 1 keer per seconde meten
}
```
???
!tip: Zelf proberen | LED aan als iets dichterbij dan 30 cm is. Een parkeersensor!

# Meng kleuren met een RGB-LED
+ Zet de RGB-LED neer. **Langste pootje** naar **GND**.
  ![Een RGB-LED: drie kleuren in één lampje](beeld/arduino/46-een-rgb-led-drie-kleuren-in-n-lampje.webp){klein}
+ Rood, groen en blauw via 330 Ω naar **pin 9, 10 en 11**.
  ![De schakeling](beeld/arduino/47-de-schakeling-van-project-12.webp)
+ Maak de blokken: eerst rood, dan paars (rood + blauw).
  ![De blokken](beeld/arduino/48-de-blokken-van-project-12.webp){klein}
+ Start de simulatie.
??? De code in tekst
```
const int redPin = 9;      // rood
const int greenPin = 10;   // groen
const int bluePin = 11;    // blauw
void setup() {
  pinMode(redPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  pinMode(bluePin, OUTPUT);
}
void loop() {
  // rood
  analogWrite(redPin, 255);
  analogWrite(greenPin, 0);
  analogWrite(bluePin, 0);
  delay(1000);
  // paars = rood + blauw
  analogWrite(redPin, 255);
  analogWrite(greenPin, 0);
  analogWrite(bluePin, 255);
  delay(1000);
}
```
???
!tip: Zelf proberen | Maak oranje: veel rood en een beetje groen.

# Alle onderdelen
![Arduino Uno](beeld/arduino/04-beeld.webp) ![Breadboard](beeld/arduino/05-beeld.webp) ![Draadjes](beeld/arduino/06-beeld.webp) ![LEDs](beeld/arduino/07-beeld.webp)
![Weerstanden](beeld/arduino/08-beeld.webp) ![Drukknop](beeld/arduino/09-beeld.webp) ![Draaiknop](beeld/arduino/10-beeld.webp) ![LDR](beeld/arduino/11-beeld.webp) ![Afstandssensor](beeld/arduino/12-beeld.webp)
| Onderdeel | Wat doet het? |
| Arduino Uno | De kleine computer. |
| Breadboard | Plank met gaatjes, bouwen zonder solderen. |
| LED | Lampje. Lang pootje = plus, kort = min. |
| Weerstand | Remt de stroom. Bij een LED: 330 Ω. |
| Drukknop | Contact zolang je drukt. |
| Potentiometer | Draaiknop: 0 tot 1023. |
| LDR | Lichtsensor. |
| Afstandssensor | Meet afstand met geluid, zoals een vleermuis. |
## Code lezen
| In de code | Betekent |
| void setup() | Eén keer bij de start. |
| void loop() | Steeds opnieuw. |
| digitalWrite(13, HIGH) | Pin 13 aan. LOW = uit. |
| delay(1000) | Wacht 1 seconde. |
| // tekst | Uitleg, de Arduino slaat het over. |

# Er gaat iets mis
| Probleem | Wat doe je? |
| LED gaat niet aan | Draai de LED om: lang pootje naar de pin. Zit de weerstand goed? |
| Rode foutmelding | Vaak een vergeten **;** of **}** op de regel erboven. |
| Uploaden lukt niet | **Bord selecteren**: Arduino Uno en de goede COM-poort. Kabel opnieuw erin. |
| Knop doet niets | Staat de knop over de gleuf? Zit de 10 kΩ naar GND? |
| Seriële monitor leeg | Staat **Serial.begin(9600)** in setup? |
| Tinkercad werkt, echt niet | Vergelijk draad voor draad. Zitten alle pootjes stevig? |

# Begrippen
| Woord | Betekenis |
| Pin | Aansluiting op de Arduino, zoals 13 of A0. |
| GND | De min (−). |
| Digitaal | Twee standen: aan of uit. |
| Analoog | Veel standen ertussen. |
| PWM | LED half laten branden, op pinnen met een ~. |
| Seriële monitor | Venster met berichten van de Arduino. |
| Uploaden | Code naar de echte Arduino sturen. |
