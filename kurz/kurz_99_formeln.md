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
