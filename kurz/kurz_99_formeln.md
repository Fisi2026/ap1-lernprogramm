# Formelsammlung mit durchgerechneten Beispielen

Zu den Themen stehen hier Formel, Beispiel, typische Falle und Merkhilfe. Die ausführliche Erklärung findest du im Kurs an der genannten Stelle.

**So rechnest du jede Aufgabe:** Gegebenes notieren → Formel hinschreiben → Zahlen einsetzen → ausrechnen → Einheit dazu → Ergebnis abschätzen.

## 1. Netzplan (Kurs 1.1)

| Größe | Bedeutung | Formel |
|---|---|---|
| **FAZ** | frühester Anfang | größter FEZ aller Vorgänger; ohne Vorgänger 0 |
| **FEZ** | frühestes Ende | FAZ + Dauer |
| **SEZ** | spätestes Ende | kleinster SAZ aller Nachfolger; beim letzten Vorgang = Projektende |
| **SAZ** | spätester Anfang | SEZ − Dauer |
| **GP** | Gesamtpuffer | SAZ − FAZ (oder SEZ − FEZ) |
| **FP** | freier Puffer | kleinster FAZ der Nachfolger − eigener FEZ; beim letzten Vorgang Projektende − FEZ |

**Beispiel:** Ein Büro bekommt neue Rechner. Dauer in Tagen.

| Vorgang | Dauer | Vorgänger |
|---|---|---|
| A Bedarf aufnehmen | 3 | – |
| B Geräte bestellen und liefern | 4 | A |
| C Arbeitsplätze vorbereiten | 2 | A |
| D Rechner einrichten | 5 | B |
| E Drucker anschließen | 3 | C |
| F Übergabe | 2 | D und E |

**Schritt 1: vorwärts, von A nach F.** Bei F gibt es zwei Vorgänger. D endet an Tag 12, E an Tag 8. Es zählt der größere Wert: FAZ(F) = 12.

**Schritt 2: rückwärts, von F nach A.** Projektende ist 14. Bei A gibt es zwei Nachfolger. B muss spätestens bei 3 beginnen, C spätestens bei 7. Es zählt der kleinere Wert: SEZ(A) = 3.

**Schritt 3: Puffer.**

| Vorgang | FAZ | FEZ | SAZ | SEZ | GP | FP | kritisch |
|---|---|---|---|---|---|---|---|
| A | 0 | 3 | 0 | 3 | 0 | 0 | ja |
| B | 3 | 7 | 3 | 7 | 0 | 0 | ja |
| C | 3 | 5 | 7 | 9 | 4 | 0 | nein |
| D | 7 | 12 | 7 | 12 | 0 | 0 | ja |
| E | 5 | 8 | 9 | 12 | 4 | 4 | nein |
| F | 12 | 14 | 12 | 14 | 0 | 0 | ja |

**Ergebnis:** Projektdauer 14 Tage, kritischer Weg A – B – D – F.

**Warum hat C den Gesamtpuffer 4, aber den freien Puffer 0?** Beginnt C bis zu 4 Tage später, muss auch E später beginnen. Das Projektende hält trotzdem. C und E teilen sich dieselben 4 Tage.

⚠️ **Typische Falle:** alle Dauern addieren. Das ergibt 19 Tage und ist falsch, weil Vorgänge gleichzeitig laufen.

**Merkhilfe:** Vorwärts der größte Wert, rückwärts der kleinste. Kritisch heißt: kein Puffer.

## 2. Gantt-Diagramm (Kurs 1.1)

Dasselbe Projekt als Balkenplan. Ein Kästchen ist ein Tag.

```
Tag  1  2  3  4  5  6  7  8  9 10 11 12 13 14
A    ■  ■  ■
B             ■  ■  ■  ■
C             ■  ■
D                         ■  ■  ■  ■  ■
E                   ■  ■  ■
F                                        ■  ■
```

- **Erster Tag des Balkens = FAZ + 1**, letzter Tag = FEZ. Der Netzplan zählt ab 0, der Balkenplan zeigt Tag 1. B hat FAZ 3 und beginnt deshalb an Tag 4.
- **Dauer aus dem Balken = letzter Tag − erster Tag + 1.** B: 7 − 4 + 1 = 4 Tage.
- **Überschneidung:** B und C laufen an Tag 4 und 5 gleichzeitig, das sind 2 Tage. A und B überschneiden sich nicht: A endet mit Tag 3, B beginnt mit Tag 4.
- **Lücke:** E endet an Tag 8, F beginnt an Tag 13. Dazwischen liegen 4 freie Tage. Das ist der freie Puffer von E.
- **Meilenstein:** eine Raute ohne Dauer, hier zum Beispiel „Übergabe abgeschlossen“ am Ende von Tag 14.

⚠️ **Typische Falle:** beim Abzählen einen Tag verlieren. Von Tag 4 bis Tag 7 sind es 4 Tage, nicht 3.

**Merkhilfe:** Erster und letzter Tag zählen beide mit, darum + 1.

## 3. Nutzwertanalyse (Kurs 2.5)

> **Teilnutzwert = Punkte × Gewicht**
> **Gesamtnutzwert = Summe aller Teilnutzwerte**

**Beispiel:** Zwei Ticketsysteme, 1 bis 10 Punkte, 10 ist am besten.

| Kriterium | Gewicht | A Punkte | A Teilnutzwert | B Punkte | B Teilnutzwert |
|---|---|---|---|---|---|
| Preis | 50 % | 9 | 9 × 0,50 = 4,5 | 6 | 6 × 0,50 = 3,0 |
| Support | 30 % | 6 | 6 × 0,30 = 1,8 | 8 | 8 × 0,30 = 2,4 |
| Bedienung | 20 % | 5 | 5 × 0,20 = 1,0 | 8 | 8 × 0,20 = 1,6 |
| **Summe** | **100 %** | | **7,3** | | **7,0** |

**Ergebnis:** A gewinnt mit 7,3 zu 7,0. Ohne Gewichte läge B vorn (22 zu 20 Punkte). Die Gewichtung entscheidet also.

⚠️ **Typische Fallen**
- Das billigste Angebot bekommt beim Preis die **meisten** Punkte, nicht die wenigsten.
- Der Nutzwert ist eine Punktzahl und kein Geldbetrag.
- Prozentgewichte müssen zusammen 100 % ergeben. Prüfe das zuerst.

**Merkhilfe:** Erst mal, dann plus: malnehmen je Zeile, zusammenzählen je Spalte.

## 4. Kalkulation

### Bezugspreis (Kurs 2.1)

**Beispiel:** 12 Monitore zu je 250 €, 10 % Rabatt, 2 % Skonto, 90 € Fracht.

| Schritt | Rechnung | Betrag |
|---|---|---|
| Listeneinkaufspreis | 12 × 250 € | 3.000,00 € |
| − Rabatt 10 % | 3.000 € × 0,10 | 300,00 € |
| = Zieleinkaufspreis | | 2.700,00 € |
| − Skonto 2 % | **2.700 €** × 0,02 | 54,00 € |
| = Bareinkaufspreis | | 2.646,00 € |
| + Bezugskosten | Fracht | 90,00 € |
| = **Bezugspreis** | | **2.736,00 €** |
| Bezugspreis je Stück | 2.736 € ÷ 12 | 228,00 € |

⚠️ **Typische Falle:** Skonto vom Listenpreis rechnen. Das wären 60 € statt 54 €. Auch 10 % + 2 % = 12 % ist falsch.

**Merkhilfe:** **L**iste, **Z**iel, **B**ar, **B**ezug: erst Rabatt, dann Skonto, dann Fracht.

### Verkaufspreis (Kurs 2.1)

| Schritt | Rechnung | Betrag |
|---|---|---|
| Bezugspreis | | 2.736,00 € |
| + Gewinnzuschlag 25 % | 2.736 € × 0,25 | 684,00 € |
| = Nettoverkaufspreis | | 3.420,00 € |
| + Umsatzsteuer 19 % | 3.420 € × 0,19 | 649,80 € |
| = **Bruttoverkaufspreis** | | **4.069,80 €** |

Nennt die Aufgabe **Handlungskosten** (zum Beispiel Miete und Löhne), kommen sie vor dem Gewinn dazu: Bezugspreis + Handlungskosten = **Selbstkosten**. Der Gewinn wird dann auf die Selbstkosten gerechnet.

**Zurück von brutto zu netto:** durch 1,19 teilen. 4.069,80 € ÷ 1,19 = 3.420,00 €. ⚠️ Nicht 19 % vom Bruttobetrag abziehen.

### Lohnt sich Skonto? (Kurs 2.1)

> **Jahreszins in % = Skontosatz ÷ (100 − Skontosatz) × 360 ÷ (Zahlungsziel − Skontofrist) × 100**

**Beispiel:** 2 % Skonto in 10 Tagen, sonst 30 Tage netto. 2 ÷ 98 × 360 ÷ 20 × 100 = **36,7 % im Jahr**. So teuer ist es, auf das Skonto zu verzichten. Also Skonto ziehen, notfalls mit einem Bankkredit zu 9 %.

**In Euro bei 2.700 € Rechnung:**
1. Skonto: 2.700 € × 0,02 = 54,00 €
2. Zahlbetrag, dafür der Kredit: 2.700 € − 54 € = 2.646,00 €
3. Zinsen für 20 Tage: 2.646 € × 0,09 × 20 ÷ 360 = 13,23 €
4. Vorteil: 54,00 € − 13,23 € = **40,77 €**

**Merkhilfe:** Der Kredit läuft nur für die Tage **zwischen** Skontofrist und Zahlungsziel.

### Projekt: Vor- und Nachkalkulation (Kurs 1.2 und 7.7)

> **Abweichung in € = Ist − Soll**
> **Abweichung in % = (Ist − Soll) ÷ Soll × 100**
> **Kostenerreichungsgrad in % = Ist ÷ Soll × 100**

| Position | Soll | Ist |
|---|---|---|
| Arbeit zu 90 € je Stunde | 50 h × 90 € = 4.500 € | 58 h × 90 € = 5.220 € |
| Material | 1.500 € | 1.380 € |
| **Summe** | **6.000 €** | **6.600 €** |

- Abweichung: 6.600 € − 6.000 € = **+600 €**
- In Prozent: 600 € ÷ 6.000 € × 100 = **+10 %**
- Kostenerreichungsgrad: 6.600 € ÷ 6.000 € × 100 = **110 %**
- Festpreis 7.200 €: Der Gewinn sinkt von 1.200 € auf **600 €**.

⚠️ **Typische Falle:** durch das Ist teilen. Der geplante Wert (Soll) steht immer unten.

**Merkhilfe:** Soll steht **s**tets unten. Plus heißt teurer als geplant, Minus heißt günstiger.

### Kauf oder Leasing (Kurs 3.4)

> **Gesamtkosten (TCO) = Anschaffung + Betriebskosten × Jahre + Entsorgung − Restwert**

**Beispiel:** 5 Notebooks für 3 Jahre, alle Beträge für alle 5 zusammen, Entsorgung 0 €.
- **Kauf:** 6.000 € Anschaffung + 300 € Betrieb je Jahr × 3 − 600 € Restwert = **6.300 €**
- **Leasing:** 190 € je Monat, Betrieb enthalten: 190 € × 36 = **6.840 €**
- Der Kauf ist 540 € günstiger. Für das Leasing sprechen gleichmäßige Raten und kein hoher Betrag am Anfang.

⚠️ **Typische Falle:** Monat und Jahr mischen. Erst alles auf dieselbe Laufzeit bringen.

### Ab wann lohnt es sich? (Kurs 3.4)

> **Break-even-Menge (zwei Angebote) = Unterschied der Fixkosten ÷ Unterschied der Kosten je Stück**

**Beispiel:** Drucker A kostet 900 € und 0,02 € je Seite. Drucker B ist gemietet und kostet nur 0,05 € je Seite. 900 € ÷ (0,05 € − 0,02 €) = **30.000 Seiten**. Probe: A = 900 € + 600 € = 1.500 €, B = 30.000 × 0,05 € = 1.500 €. Bei mehr Seiten ist A günstiger.

> **Gewinnschwelle (eigenes Produkt) = Fixkosten ÷ (Preis je Stück − variable Kosten je Stück)**

**Beispiel:** 600 € Fixkosten, Preis 30 €, variable Kosten 18 €. 600 € ÷ 12 € = **50 Stück**. Ab dem 51. Stück entsteht Gewinn.

> **Amortisationszeit = Anschaffung ÷ jährliche Ersparnis**

**Beispiel:** 12.000 € ÷ 5.000 € je Jahr = **2,4 Jahre**. In Monaten: 2,4 × 12 = 28,8 Monate.

> **ROI in % = Gewinn ÷ eingesetztes Kapital × 100**

**Beispiel:** dieselbe Anschaffung über 3 Jahre. Gewinn = 3 × 5.000 € − 12.000 € = 3.000 €. 3.000 € ÷ 12.000 € × 100 = **25 %**. Manche Aufgaben nennen eine andere ROI-Formel, dann gilt diese.

⚠️ **Typische Fallen:** 2,4 Jahre sind nicht 2 Jahre und 4 Monate. Laufende Mehrkosten zuerst von der Ersparnis abziehen.

**Merkhilfe:** Break-even fragt nach der **Menge**, Amortisation nach der **Zeit**.

## 5. Zahlensysteme (gebraucht in Kurs 4.1)

Du brauchst das vor allem für Subnetzmasken und IPv6-Adressen.

| System | Ziffern | Stellenwerte |
|---|---|---|
| **Dezimal** (Basis 10) | 0 bis 9 | 1, 10, 100 … |
| **Binär** oder dual (Basis 2) | 0 und 1 | 1, 2, 4, 8, 16, 32, 64, 128 |
| **Hexadezimal** (Basis 16) | 0 bis 9, dann A = 10, B = 11, C = 12, D = 13, E = 14, F = 15 | 1, 16, 256 … |

**Beispiel: 202 in binär.** Von links den größten Stellenwert abziehen, der noch passt.

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |

202 − 128 = 74, 74 − 64 = 10, 10 − 8 = 2, 2 − 2 = 0. **Ergebnis: 1100 1010.**

- **Binär → dezimal:** Stellenwerte mit einer 1 addieren: 128 + 64 + 8 + 2 = 202.
- **Binär → hexadezimal:** von rechts Vierergruppen bilden. 1100 = 12 = C, 1010 = 10 = A. Ergebnis: **CA**.
- **Hexadezimal → dezimal:** CA = 12 × 16 + 10 × 1 = 202.

⚠️ **Typische Falle:** Nullen weglassen. Ein Oktett (8 Bit) hat immer acht Stellen: 10 ist 0000 1010.

**Merkhilfe:** Binär verdoppelt sich der Stellenwert mit jeder Stelle nach links. Eine Hexadezimalziffer sind genau 4 Bit.

## 6. Subnetz (Kurs 4.1)

> **Geliehene Bits n:** 2ⁿ ≥ gewünschte Zahl der Subnetze
> **Neues Präfix = altes Präfix + n**
> **Nutzbare Hosts = 2^(32 − Präfix) − 2**
> **Für eine gesuchte Hostzahl:** kleinstes h mit 2^h − 2 ≥ Hosts, dann Präfix = 32 − h
> **Blockgröße = 256 − Wert der Maske** im Oktett, in dem geteilt wird

| Präfix | Letztes Oktett der Maske | Binär | Blockgröße | Nutzbare Hosts |
|---|---|---|---|---|
| /24 | 0 | 0000 0000 | 256 | 254 |
| /25 | 128 | 1000 0000 | 128 | 126 |
| /26 | 192 | 1100 0000 | 64 | 62 |
| /27 | 224 | 1110 0000 | 32 | 30 |
| /28 | 240 | 1111 0000 | 16 | 14 |
| /29 | 248 | 1111 1000 | 8 | 6 |
| /30 | 252 | 1111 1100 | 4 | 2 |

Teilt man im dritten Oktett (/17 bis /23), gelten dort dieselben Maskenwerte und Blockgrößen, aber nicht die Hostzahlen.

**Beispiel 1: 192.168.50.0/24 für 6 Abteilungen teilen.**
1. 2² = 4 reicht nicht, 2³ = 8 reicht: **3 Bit** leihen.
2. Neues Präfix: 24 + 3 = **/27**, Maske 255.255.255.**224**.
3. Blockgröße: 256 − 224 = **32**. Die Subnetze beginnen bei .0, .32, .64, .96, .128, .160, .192 und .224. Zwei bleiben frei.
4. Nutzbare Hosts: 2⁵ − 2 = **30** je Subnetz.

**Beispiel 2: Zu welchem Subnetz gehört 192.168.50.100/27?** 100 ÷ 32 = 3 Rest 4, also 3 × 32 = 96.

| Netzadresse | erster Host | letzter Host | Broadcast |
|---|---|---|---|
| 192.168.50.96 | 192.168.50.97 | 192.168.50.126 | 192.168.50.127 |

Erster Host = Netzadresse + 1. Broadcast = nächste Netzadresse − 1. Letzter Host = Broadcast − 1.

**Beispiel 3: Platz für 45 Geräte und 20 % Wachstum.** 45 × 1,2 = 54 Geräte. 2⁵ − 2 = 30 reicht nicht, 2⁶ − 2 = 62 reicht. Also h = 6 und 32 − 6 = **/26**.

**Sind Zahl der Netze und Zahl der Geräte vorgegeben, beide getrennt rechnen.** 5 Abteilungen mit je 40 Geräten aus einem /24: 5 Netze brauchen /27, 40 Geräte brauchen /26. Ein /27 ist zu klein für 40 Geräte, das /24 reicht also nicht.

**Beispiel 4: 172.20.0.0/16 in 8 Netze teilen.** 3 Bit leihen: 16 + 3 = **/19**, Maske 255.255.**224**.0. Geteilt wird jetzt im dritten Oktett: 172.20.0.0, 172.20.32.0, 172.20.64.0 und so weiter.

⚠️ **Typische Fallen**
- Die Zahl der Subnetze zum Präfix addieren (24 + 6). Addiert werden die geliehenen **Bits**.
- Das „− 2“ vergessen. Netzadresse und Broadcastadresse bekommt kein Gerät.
- Das Standardgateway braucht auch eine Host-Adresse. Ist es bei den Geräten nicht mitgezählt, eins dazurechnen.

**Merkhilfe:** Ein Bit mehr im Präfix: doppelt so viele Netze, halb so große Blöcke.

## 7. Speicherbedarf (Kurs 3.3)

**Einheiten:** 1 Byte = 8 Bit.

| Dezimal, Schritt 1.000 | Binär, Schritt 1.024 |
|---|---|
| 1 kB = 1.000 Byte | 1 KiB = 1.024 Byte |
| 1 MB = 1.000 kB | 1 MiB = 1.024 KiB |
| 1 GB = 1.000 MB | 1 GiB = 1.024 MiB |
| 1 TB = 1.000 GB | 1 TiB = 1.024 GiB |

**Umrechnen von dezimal nach binär geht immer über Byte.** Beispiel: Eine Festplatte mit 2 TB hat 2.000.000.000.000 Byte. Geteilt durch 1.024 × 1.024 × 1.024 ergibt das rund **1.862,6 GiB**. Windows zeigt diese Zahl mit „GB“ an, meint aber GiB.

> **Bild in Byte = Breite × Höhe × Farbtiefe in Bit ÷ 8**

**Beispiel:** 400 unkomprimierte Fotos, 3.000 × 2.000 Pixel, 24 Bit Farbtiefe.
1. Pixel: 3.000 × 2.000 = 6.000.000
2. Bit: 6.000.000 × 24 = 144.000.000
3. Byte: 144.000.000 ÷ 8 = 18.000.000 = **18 MB** je Foto (binär: 18.000.000 ÷ 1.024 ÷ 1.024 ≈ 17,17 MiB)
4. Alle Fotos: 18 MB × 400 = 7.200 MB = **7,2 GB**

> **Video in Mbit = Datenrate in Mbit/s × Dauer in Sekunden**, danach ÷ 8 für MB

**Beispiel:** 3 Kameras mit je 4 Mbit/s zeichnen 7 Tage rund um die Uhr auf.
1. Datenrate: 3 × 4 = 12 Mbit/s
2. Dauer: 7 × 24 × 3.600 = 604.800 s
3. Menge: 12 × 604.800 = 7.257.600 Mbit
4. In Byte: 7.257.600 ÷ 8 = 907.200 MB = **907,2 GB**, also rund 0,91 TB

> **Speicher für Sicherungen = Summe aller aufbewahrten Sicherungen × Zahl der Kopien**

**Beispiel:** Jede Woche eine Vollsicherung mit 200 GB und 6 inkrementelle mit je 10 GB, 4 Wochen aufbewahrt, eine Kopie. Je Woche 200 + 6 × 10 = 260 GB. Für 4 Wochen 260 × 4 = 1.040 GB = **1,04 TB**.

⚠️ **Typische Fallen:** Durch 8 teilen vergessen. 1.000 und 1.024 mischen. Steht in der Aufgabe GiB, dann mit 1.024 rechnen.

**Merkhilfe:** Das „bi“ in Ki**bi**, Me**bi** und Gi**bi** steht für **bi**när.

## 8. Übertragungszeit (Kurs 3.3)

> **Zeit in s = Datenmenge in Mbit ÷ Datenrate in Mbit/s**
> **Datenrate in Mbit/s = Datenmenge in Mbit ÷ Zeit in s**
> **Datenmenge in Mbit = Datenmenge in MB × 8**

**Beispiel 1:** 4,5 GB über eine Leitung mit 100 Mbit/s.
1. In MB: 4,5 × 1.000 = 4.500 MB
2. In Mbit: 4.500 × 8 = 36.000 Mbit
3. Zeit: 36.000 ÷ 100 = 360 s = **6 Minuten**

**Beispiel 2: Nur 80 % der Leitung sind nutzbar.** 100 × 0,80 = 80 Mbit/s. 36.000 ÷ 80 = 450 s = 7,5 Minuten = **7 Minuten 30 Sekunden**.

**Beispiel 3: Datenrate gesucht.** 6 GB in 4 Minuten: 6 × 1.000 × 8 = 48.000 Mbit, 4 × 60 = 240 s. 48.000 ÷ 240 = **200 Mbit/s**.

⚠️ **Typische Fallen**
- Byte und Bit verwechseln. Ohne „× 8“ kämen in Beispiel 1 nur 45 Sekunden heraus.
- 7,5 Minuten sind nicht 7 Minuten und 5 Sekunden. Nachkommastelle × 60: 0,5 × 60 = 30 Sekunden.
- Beim Hochladen zählt die Upload-Rate, nicht die Download-Rate.

**Merkhilfe:** Großes **B** = **B**yte, kleines **b** = **b**it. Dateien in Byte, Leitungen in Bit.

## 9. Strom, Netzteil und USV (Kurs 3.3 und 3.1)

> **Leistung in W = Spannung in V × Stromstärke in A**
> **Energie in kWh = Leistung in W ÷ 1.000 × Stunden**
> **Stromkosten = Energie in kWh × Preis je kWh**

**Beispiel 1:** Ein Gerät an 230 V zieht 2 A. 230 × 2 = **460 W**. Das gilt bei Leistungsfaktor 1. Sonst ist Volt × Ampere die Scheinleistung in VA (siehe USV unten).

**Beispiel 2:** Ein Server nimmt 300 W auf und läuft das ganze Jahr, 0,35 € je kWh.
1. Stunden: 24 × 365 = 8.760 h
2. Energie: 300 ÷ 1.000 × 8.760 = 2.628 kWh
3. Kosten: 2.628 × 0,35 € = **919,80 €**

### Wirkungsgrad

> **Wirkungsgrad in % = Ausgangsleistung ÷ Eingangsleistung × 100**
> **Eingangsleistung = Ausgangsleistung ÷ Wirkungsgrad als Dezimalzahl** (80 % = 0,80)
> **Verlust = Eingangsleistung − Ausgangsleistung**

**Beispiel:** Ein Server braucht rund um die Uhr 360 W, eine kWh kostet 0,35 €. Netzteil A hat 80 % Wirkungsgrad, Netzteil B 90 % und kostet 90 € mehr.

| | Netzteil A | Netzteil B |
|---|---|---|
| Aus der Steckdose | 360 ÷ 0,80 = 450 W | 360 ÷ 0,90 = 400 W |
| Verlust | 90 W | 40 W |

- Ersparnis: 50 W × 8.760 h ÷ 1.000 = 438 kWh im Jahr
- In Euro: 438 × 0,35 € = **153,30 € im Jahr**
- Amortisationszeit = Mehrpreis ÷ Ersparnis im Jahr: Der Mehrpreis ist nach 90 ÷ 153,30 ≈ 0,59 Jahren wieder drin, das sind rund **7 Monate**.
- CO₂ = kWh × CO₂ je kWh. Bei angegebenen 400 g je kWh: 438 × 0,4 kg = **175,2 kg im Jahr**

⚠️ **Typische Falle:** 360 × 0,90 = 324 W rechnen. Aus der Steckdose kommt immer **mehr**, als das Gerät braucht. Also teilen.

### USV und Netzteil auslegen

> **Leistung mit Reserve = Summe aller Geräte × (1 + Reserve)**
> **Scheinleistung in VA = Leistung in W ÷ Leistungsfaktor**

**Beispiel USV:** 2 Server zu 500 W, 2 Switches zu 60 W, 25 % Reserve, Leistungsfaktor 0,8.
1. Summe: 2 × 500 + 2 × 60 = 1.120 W
2. Mit Reserve: 1.120 × 1,25 = 1.400 W
3. In VA: 1.400 ÷ 0,8 = **1.750 VA**
4. Nächstgrößeres Modell wählen, zum Beispiel 2.000 VA. Danach die Überbrückungszeit im Datenblatt prüfen.

**Beispiel PC-Netzteil:** 95 W + 200 W + 60 W + 25 W = 380 W. Üblich sind 20 bis 30 % Reserve. Mit 30 %: 380 × 1,3 = 494 W. Gewählt wird ein Netzteil mit **500 W**.

⚠️ **Typische Falle:** W und VA gleichsetzen. Eine USV mit 1.500 VA liefert bei Leistungsfaktor 0,8 nur 1.200 W.

**Merkhilfe:** VA ist die größere Zahl. Von W nach VA teilen, von VA nach W malnehmen.

## 10. Nur AP2: RAID (Kurs 6.4)

**In der AP1 wird RAID nicht geprüft.** Lerne diesen Abschnitt erst für die AP2.

n ist die Zahl der gleich großen Platten.

| Level | Nutzbar | Beispiel mit 4 Platten zu 3 TB | Ausfall sicher verkraftet |
|---|---|---|---|
| **RAID 0** (ab 2 Platten) | n × Größe | 4 × 3 = 12 TB | keiner |
| **RAID 1** (2 Platten) | 1 × Größe | mit nur 2 Platten: 3 TB | 1 Platte |
| **RAID 5** (ab 3 Platten) | (n − 1) × Größe | 3 × 3 = 9 TB | 1 Platte |
| **RAID 6** (ab 4 Platten) | (n − 2) × Größe | 2 × 3 = 6 TB | 2 Platten |
| **RAID 10** (ab 4 Platten, gerade Zahl) | n ÷ 2 × Größe | 2 × 3 = 6 TB | 1 Platte, mehr nur mit Glück |

**Rückwärts:** Gebraucht werden 10 TB mit RAID 5 und 3-TB-Platten. 10 ÷ 3 = 3,33, aufgerundet 4 Platten für Daten, plus 1 für die Parität = **5 Platten**.

⚠️ **Typische Fallen:** Bei ungleichen Platten zählt jede nur so viel wie die kleinste. Eine Ersatzplatte (Hot Spare) zählt nicht zum Speicher. RAID ersetzt keine Datensicherung.

**Merkhilfe:** RAID 5 kostet **eine** Platte, RAID 6 kostet **zwei**.
