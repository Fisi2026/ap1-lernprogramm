var e={"01":`# Modul 01 – Projektmanagement und Arbeitsorganisation

## Modulübersicht

Dieses Modul behandelt die Grundlagen des Projektmanagements und der Arbeitsorganisation gemäß IHK-Prüfungskatalog (Fragenkomplex 01). Es verbindet theoretische Methoden der Projektplanung mit praxisorientierter Anwendung im IT-Umfeld. Das Verständnis von Projektstrukturen, Machbarkeitsbewertungen und professioneller Arbeitsabwicklung ist zentral für die Abschlussprüfung Teil 1 (20 % Gewichtung, 90 Min).

## Inhaltsverzeichnis
- 1.1 Merkmale und Methoden des Projektmanagements
- 1.2 Machbarkeit und Wirtschaftlichkeit von Projekten
- 1.3 Arbeitsaufgaben im Rahmen von Geschäfts- und Leistungsprozessen

---

## 1.1 Merkmale und Methoden des Projektmanagements

**Einordnung:**
Fragenkomplex 01 (Taxonomiestufe: kennen, beurteilen, anwenden können). Projektmanagement ist Kernkompetenz bei der Planung und Durchführung von IT-Arbeitsaufgaben; die IHK erwartet sichere Beherrschung von Planungsmethoden und Phasenmodellen.

### Merkmale eines Projektes

Ein Projekt ist durch folgende Charakteristika definiert. Grundlage ist die
**DIN 69901**, die deutsche Norm für Projektmanagement; in der Prüfung wird oft
ausdrücklich nach diesen Merkmalen gefragt. Nur die Komplexität steht nicht in der Definition der Norm,
sie wird aber meist als weiteres Merkmal mitgenannt:
- **Einmaligkeit**: Kein Serienprodukt, jedes Projekt ist einzigartig
- **Zielvorgabe**: Klare, definierte Ziele (z. B. „Netzwerk in Zweigstelle einrichten")
- **Zeitliche Begrenzung**: Festgelegte Start- und Endtermine
- **Begrenzte Ressourcen**: Budget, Personal, Material sind limitiert
- **Komplexität**: Mehrere Teilaufgaben, Abhängigkeiten zwischen Arbeiten
- **Projektspezifische Organisation**: Eigens für das Projekt gebildetes Team mit klarer Struktur

### Projektplanung mit Strukturplan, Netzplan und Gantt-Diagramm

#### Strukturplan
- Der **Projektstrukturplan (PSP)** zerlegt das Gesamtprojekt schrittweise in Arbeitspakete (englisch Work Breakdown Structure, WBS)
- Ermöglicht Übersicht, Kostenschätzung, Ressourcenverteilung
- Baumstruktur: Projekt → Teilprojekte oder Phasen → Arbeitspakete. Die einzelnen Tätigkeiten stehen in der Beschreibung des Arbeitspakets, nicht im Baum
- **Arbeitspaket:** die unterste Ebene des PSP, die nicht weiter zerlegt wird. Es hat ein festgelegtes Ergebnis, einen Verantwortlichen, einen Termin und einen geschätzten Aufwand – darauf bauen Kostenplanung und Netzplan auf.
- **Gliederungsarten:** objektorientiert (nach Bestandteilen des Ergebnisses, z. B. Server, Netzwerk, Clients), funktionsorientiert (nach Tätigkeiten, z. B. Beschaffen, Installieren, Testen), phasenorientiert (nach Projektphasen, z. B. Analyse, Umsetzung, Abnahme). Gemischte Formen sind üblich.
- **Codierung:** Jedes Element erhält eine Nummer nach seiner Lage im Baum (z. B. 2.3 = drittes Arbeitspaket im zweiten Teilprojekt).
- ⚠️ Der PSP zeigt, **was** zu tun ist – keine Reihenfolge und keine Dauern. Die kommen erst im Netzplan und im Gantt-Diagramm dazu.

#### Netzplan (Zeitpunkt-Methode, IHK-Standard)
Zur **Terminplanung** werden folgende Parameter berechnet:

| Parameter | Bedeutung |
|-----------|-----------|
| **FAZ** | Frühester Anfangszeitpunkt (Vorwärtsrechnung) = größter FEZ aller Vorgänger; ohne Vorgänger 0 |
| **FEZ** | Frühester Endzeitpunkt (FEZ = FAZ + Dauer) |
| **SAZ** | Spätester Anfangszeitpunkt (Rückwärtsrechnung; SAZ = SEZ − Dauer) |
| **SEZ** | Spätester Endzeitpunkt = kleinster SAZ aller Nachfolger; beim letzten Vorgang = Projektende |
| **GP** | Gesamtpuffer = SAZ − FAZ (oder SEZ − FEZ) |
| **FP** | Freier Puffer = FAZ(Nachfolger) − FEZ(aktuell); bei mehreren Nachfolgern zählt der kleinste FAZ |

**Kritischer Weg (KW), auch kritischer Pfad (englisch *critical path*):** Kette von Vorgängen ohne Pufferzeit (GP = 0); bestimmt die Gesamtprojektdauer. ⚠️ **Beide Bezeichnungen meinen dasselbe** und kommen in Prüfungsaufgaben nebeneinander vor.

**Lösungsmöglichkeiten bei Terminproblemen:**
- Parallelisierung (Aufgaben nebeneinander statt hintereinander) – spart Zeit, erhöht aber das Risiko, weil ein Vorgang beginnt, bevor sein Vorgänger fertig ist
- Ressourcenumschichtung: zusätzliche Mitarbeiter, Überstunden oder externe Kräfte auf die Vorgänge des kritischen Wegs setzen – das kostet Geld; Personal aus Vorgängen mit Puffer kann dafür abgezogen werden, solange deren Puffer reicht
- Kürzung von Teilaufgaben (Scope Management): Umfang verringern oder Teile in eine spätere Ausbaustufe verschieben – nur in Absprache mit dem Auftraggeber
- Lässt sich der Termin nicht halten: den Auftraggeber frühzeitig informieren und einen neuen Termin vereinbaren
- ⚠️ **Nur Maßnahmen an Vorgängen des kritischen Wegs verkürzen die Projektdauer.** Wer einen Vorgang mit Puffer beschleunigt, gewinnt keinen Tag.

⚠️ **Typische Fallen beim Netzplan:**
- Bei mehreren Vorgängern den kleinsten statt den **größten** FEZ nehmen (vorwärts).
- Bei mehreren Nachfolgern den größten statt den **kleinsten** SAZ nehmen (rückwärts).
- Die Dauern aller Vorgänge addieren: Die Projektdauer ist der größte FEZ, nicht die Summe.

#### Gantt-Diagramm
- Balkendiagramm: y-Achse = Vorgänge, x-Achse = Zeit
- Visualisiert Dauer, Abhängigkeiten, Meilensteine (wichtige Etappenziele)
- Ideal zur Kommunikation mit Stakeholdern
- **Meilenstein = Raute (Diamant):** ein Ereignis oder Ergebnis (Deliverable) zu einem festen Termin, **Dauer 0** – er hat keinen Balken
- **Abhängigkeitspfeil:** ein Vorgang startet erst, wenn sein Vorgänger fertig ist
- **Überlappung** gibt es nur bei *gemeinsamen* Zeitabschnitten; Balken, die sich an der Grenze berühren, überlappen sich nicht
- **Lücke ≠ Gesamtdauer:** Die Gesamtdauer reicht vom Start des ersten bis zum Ende des letzten Balkens, die Lücke zwischen zwei Balken ist nur Leerlauf dazwischen – die Gesamtdauer ist nicht die Summe der Balkenlängen
- Puffer und kritischer Weg lassen sich aus dem Balkenplan nur lesen, wenn die Abhängigkeiten bekannt sind (Pfeile oder Text); berechnet werden sie im Netzplan

#### SMART-Prinzip für Ziele
- **S**pezifisch: Ziel ist klar und konkret formuliert
- **M**essbar: Ergebnis ist überprüfbar (z. B. Anzahl Server, Verfügbarkeit 99,9 %)
- **A**ttraktiv/Akzeptiert: Ziel wird vom Team unterstützt
- **R**ealistisch: Umsetzbar mit vorhandenen Ressourcen
- **T**erminiert: Fester Endtermin vorhanden

### Rechenbeispiel: Netzplan mit Zeitpunkt-Methode

**Projekt: „Windows-Rollout für 5 Arbeitsplätze"**

| VG | Tätigkeitsname | Dauer (T) | Vorgänger |
|----|---|---|---|
| A | Hardware-Bestellung | 2 | – |
| B | Windows-Lizenzen beschaffen | 1 | – |
| C | Hardware-Annahme prüfen | 1 | A |
| D | Windows auf Masterimage installieren | 3 | B, C |
| E | Software/Treiber-Tests | 2 | D |
| F | Rollout auf 5 Arbeitsplätze | 2 | E |

**Vorwärtsrechnung (FAZ, FEZ):**

| VG | FAZ | FEZ | Vorgänger |
|----|---|---|---|
| A | 0 | 2 | – |
| B | 0 | 1 | – |
| C | 2 | 3 | A (FAZ = 2) |
| D | 3 | 6 | C (FAZ = 3; B endet 1, hat Puffer) |
| E | 6 | 8 | D (FAZ = 6) |
| F | 8 | 10 | E (FAZ = 8) |

**Projektdauer: 10 Tage**

**Rückwärtsrechnung (SAZ, SEZ):** (Zielendtermin SEZ(F) = 10)

| VG | SAZ | SEZ | Nachfolger |
|----|---|---|---|
| F | 8 | 10 | – |
| E | 6 | 8 | F (SEZ = 8) |
| D | 3 | 6 | E (SEZ = 6) |
| C | 2 | 3 | D (SEZ = SAZ des Nachfolgers = 3; SAZ = 3 − 1 = 2) |
| B | 2 | 3 | D (SEZ = 3; SAZ = 3 − 1 = 2) |
| A | 0 | 2 | C (SEZ = 2; SAZ = 2 − 2 = 0) |

**Puffer:**

| VG | GP (SAZ − FAZ) | FP (FAZ Nachf. − FEZ) | Kritisch? |
|----|---|---|---|
| A | 0 | 0 | ✓ JA |
| B | 2 | 2 | nein |
| C | 0 | 0 | ✓ JA |
| D | 0 | 0 | ✓ JA |
| E | 0 | 0 | ✓ JA |
| F | 0 | – | ✓ JA |

**Kritischer Weg:** A → C → D → E → F (Gesamtpuffer = 0 Tage; Projektdauer = 10 Tage)  
**Puffervorgänge:** B hat 2 Tage Gesamtpuffer (B kann um bis zu 2 Tage verzögert werden, ohne Projektendtermin zu gefährden).

### Projektphasen: Wasserfallmodell vs. Scrum

#### Wasserfallmodell (klassisch)
1. **Anforderungsanalyse**: Anforderungen dokumentieren
2. **Entwurf**: Systemarchitektur planen
3. **Implementierung**: Code schreiben, Systeme aufbauen
4. **Test**: Prüfung auf Fehler
5. **Inbetriebnahme**: Deployment in Produktionsumgebung
6. **Wartung**: Bugfixes, Support

**Merkmale:** Sequenziell, Phase für Phase; Rückkehr zu früherer Phase schwierig; gesamte Anforderung muss am Anfang bekannt sein.

#### Scrum (agil)
- **Sprint**: Iterative Arbeitsblöcke (typisch 1–4 Wochen)
- **Product Owner**: Verwaltet Anforderungen, priorisiert Features
- **Scrum Master**: Prozessverantwortlicher, moderiert Rituale
- **Entwicklungsteam** (seit dem Scrum Guide 2020 „Developer“): setzt die Features um und organisiert sich dabei selbst
- **Product Backlog**: Alle Anforderungen und Verbesserungen
- **Sprint Backlog**: Aufgaben für aktuellen Sprint
- **Sprint Planning**: Zu Beginn des Sprints legt das Team fest, welche Aufgaben es übernimmt und wie es sie umsetzt
- **Daily (Daily Standup)**: Täglich 15 Min Austausch (Was habe ich gemacht? Was mache ich heute? Wo stecke ich fest?)
- **Sprint Review**: Das Team zeigt am Ende des Sprints das fertige Teilergebnis (**Inkrement**) und holt Rückmeldung ein
- **Sprint Retrospektive**: Team reflektiert Verbesserungspotenzial

**Merkmale:** Flexibel, iterativ; Anforderungen können sich ändern; regelmäßiges Feedback; ein nutzbares Ergebnis ist früher beim Kunden (kürzere *Time-to-Market*).

**Vergleich:**
| Aspekt | Wasserfall | Scrum |
|--------|---|---|
| Änderungen | Schwierig, teuer | Erwünscht, flexibel |
| Dokumentation | Umfassend, phasenweise | Schlanker, laufend |
| Kundenkontakt | V. a. am Anfang und Ende | Dauerhaft (über Product Owner) |
| Fehler/Risiken | Werden oft erst spät (Testphase) sichtbar | Werden früh sichtbar (jeder Sprint liefert Ergebnis) |
| Geeignet für | Klare, stabile Anforderungen | Unklare, sich ändernde Anforderungen |

#### Aufgaben je Phase bei einer Softwareeinführung

Ein Einführungsplan ordnet jede Aufgabe einer Phase zu. Beispiel: Werkstattsoftware löst eine bisherige Geräteliste ab.

| Phase | Typische Aufgaben | Typisches Risiko |
|-------|---|---|
| Planung | Lastenheft und Pflichtenheft abstimmen; bisherige Geräteliste exportieren und bereinigen; Schulungstermine legen | Unvollständige Anforderungen, Terminverzug |
| Durchführung | Software installieren; Daten übernehmen; Schnittstellen gegen die vorhandene Inventarliste testen; Anwender schulen | Fehlerhafte Altdaten, Leistungsprobleme, Widerstand der Anwender |
| Abschluss | Umstellung; Dokumentation; benannter Ansprechpartner; Retrospektive | Ausfall im Betrieb, Datenverlust |

- **Sicherung der Altdaten VOR der Umstellung:** Sie ist die Rückfallebene. Steht sie erst danach, schützt sie nicht in dem Moment, für den sie gedacht ist.
- **Schulung bleibt nötig, auch bei ähnlicher Oberfläche:** Die Abläufe dahinter ändern sich, nicht die Knöpfe.
- **Jede Phase endet mit einem Meilenstein und einem Test,** bevor die nächste beginnt.

### Phasen der Teambildung (Tuckman-Modell)

1. **Forming (Orientierungsphase)**: Team bildet sich, Rollenklärung, höflich-distanziert
2. **Storming (Konfrontationsphase)**: Konflikte, Machtkämpfe, Widerstände entstehen
3. **Norming (Kooperationsphase)**: Regeln etablieren sich, Zusammenhalt wächst
4. **Performing (Leistungsphase)**: Team arbeitet produktiv, autonom, mit Vertrauen
5. **(Adjourning)**: Projektende, Verabschiedung, Lessons Learned

### Reflektionsmethoden

- **Feedback-Kultur**: Konstruktives, regelmäßiges Feedback im Team (auch 360°-Feedback)
  - **Regeln für den Feedback-Geber:** Ich-Botschaften verwenden („Mir ist aufgefallen …“), konkretes und beobachtbares Verhalten beschreiben statt die Person zu bewerten, zeitnah und möglichst unter vier Augen rückmelden, mit einem Vorschlag für die Zukunft schließen
  - **Regeln für den Feedback-Nehmer:** zuhören und ausreden lassen, nicht rechtfertigen oder verteidigen, bei Unklarem nachfragen, sich bedanken – und selbst entscheiden, was er annimmt
  - **360°-Feedback:** Rückmeldung aus mehreren Richtungen – Vorgesetzte, Kollegen, Mitarbeiter, gegebenenfalls Kunden – plus eine Selbsteinschätzung
- **Lessons Learned**: Dokumentation von Erfolgen und Fehlern nach Projektabschluss (Was lief gut? Was hätte besser laufen können?)
- **Retrospektive (Scrum)**: z. B. „Start – Stop – Continue" (Was anfangen? Was beenden? Was beibehalten?)

### Typische IHK-Aufgabenstellungen

- Netzplan mit Vorgängen vervollständigen, FAZ/FEZ/SAZ/SEZ berechnen, kritischen Weg bestimmen
- Zwei Merkmale eines Projektes nennen und erläutern
- Gantt-Diagramm aus Netzplandaten zeichnen
- Pufferzeit-Berechnung und deren Bedeutung erklären
- Unterschied zwischen Wasserfall und Scrum beschreiben

### Merksätze

- **GP = SAZ − FAZ**: Gesamtpuffer aus Spätestem und Frühestem Anfang
- **Kritischer Weg = Longest Path**: Längste ununterbrochene Vorgangskette bestimmt Projektdauer
- **SMART-Ziele**: Erst Messgröße und Termin machen ein Ziel überprüfbar
- **Wasserfall = planbar; Scrum = flexibel**

### Selbsttest

1. **Was ist der kritische Weg und warum ist er wichtig?**
   <details><summary>Lösung anzeigen</summary>
   Der kritische Weg ist die längste Vorgangskette ohne Pufferzeit (Gesamtpuffer = 0). Er bestimmt die Gesamtprojektdauer. Verzögerungen auf dem kritischen Weg führen direkt zu Projektverzögerungen. Nicht-kritische Vorgänge haben Pufferzeit und können um diese Dauer verzögert werden, ohne das Projekt zu gefährden.
   </details>

2. **Unterschied zwischen Gesamtpuffer (GP) und Freiem Puffer (FP)?**
   <details><summary>Lösung anzeigen</summary>
   **Gesamtpuffer (GP):** Spielraum, den ein Vorgang hat, ohne den Gesamtprojekttermin zu beeinträchtigen (GP = SAZ − FAZ). **Freier Puffer (FP):** Spielraum, um die Nachfolgevorgänge nicht zu verzögern (FP = FAZ_Nachfolger − FEZ_aktuell). FP ≤ GP, da FP nur den lokalen Effekt berücksichtigt.
   </details>

3. **Nenne die fünf Phasen des Tuckman-Modells der Teambildung.**
   <details><summary>Lösung anzeigen</summary>
   Forming (Orientierung) → Storming (Konfrontation) → Norming (Kooperation) → Performing (Leistung) → Adjourning (Verabschiedung)
   </details>

4. **Wodurch unterscheiden sich Wasserfall und Scrum bei der Behandlung von Änderungen?**
   <details><summary>Lösung anzeigen</summary>
   Im Wasserfallmodell sind Änderungen an Anforderungen schwierig und teuer umzusetzen, da Phase für Phase linear durchlaufen wird. In Scrum werden Änderungen erwartet und flexibel in den nächsten Sprint aufgenommen; das Product Backlog wird laufend angepasst.
   </details>

---

## 1.2 Machbarkeit und Wirtschaftlichkeit von Projekten beurteilen

**Einordnung:**
Fragenkomplex 01 (Taxonomiestufe: beurteilen können). Vor Projektstart muss geklärt werden, ob ein Projekt überhaupt realisierbar und wirtschaftlich sinnvoll ist. Die IHK erwartet praktische Fähigkeit, Machbarkeitsanalysen und Kalkulationen durchzuführen.

### Machbarkeitsanalyse

Eine Machbarkeitsanalyse (Feasibility Study) prüft vier zentrale Dimensionen:

1. **Technische Machbarkeit:**
   - Gibt es Technologien, um die Anforderungen umzusetzen?
   - Sind Schnittstellenprobleme gelöst?
   - Sind Sicherheit und Performance realisierbar?

2. **Wirtschaftliche Machbarkeit:**
   - Liegen geschätzte Kosten unter dem Budget?
   - Lohnt sich die Investition? Amortisationszeit = Dauer, bis sie sich bezahlt macht; ROI (Return on Investment) = Gewinn im Verhältnis zum eingesetzten Geld
   - Welche Kostenrisiken bestehen?

3. **Organisatorische Machbarkeit:**
   - Hat die Organisation die notwendigen Ressourcen (Mitarbeiter, Zeit, Know-how)?
   - Sind Schnittstellen zu anderen Projekten geklärt?
   - Passen Projekt-Ziele zur Unternehmensstrategie?

4. **Rechtliche/Zeitliche Machbarkeit:**
   - Sind Compliance-Anforderungen erfüllbar (z. B. DSGVO (Datenschutz-Grundverordnung))?
   - Reicht die verfügbare Zeit zur Umsetzung?
   - Existieren vertragliche oder regulatorische Fristen?

#### Magisches Dreieck: Umfang – Zeit – Kosten

Drei Größen eines Projekts hängen voneinander ab: der **Umfang** (Leistung und Qualität), die **Zeit** (Termin) und
die **Kosten** (Budget). Wird eine davon festgelegt, müssen die anderen nachgeben – alle drei lassen sich nicht
gleichzeitig festhalten, wenn sie nicht zusammenpassen. Manche Darstellungen setzen statt „Umfang“ die **Qualität**
in die Ecke; gemeint ist dasselbe Spannungsfeld.

- **Budget fest, Umfang zu groß** → Umfang kürzen, stufenweise umsetzen oder Zahlungen strecken
- **Termin fest, Umfang wächst** → mehr Personal (Kosten steigen) oder Umfang kürzen
- **Umfang fest, Termin rückt näher** → mehr Kosten (Überstunden, externe Kräfte) oder späterer Termin

⚠️ **Für die Machbarkeit mit Budgetvorgabe heißt das:** Passen Budget, Termin und Umfang nicht zusammen, wird das
**vor** Vertragsschluss offengelegt und eine Variante schriftlich vereinbart (Angebot, Änderungsvereinbarung) –
nicht der Auftrag zum Wunschpreis angenommen und auf Nachträge gehofft.

### Vor- und Nachkalkulation

**Vorkalkulation (Planung):**
- Geschätzte Kosten und Aufwand vor Projektbeginn
- Basiert auf historischen Daten, Expertenschätzung, Parameterschätzung
- Dient als Budgetvorgabe

**Nachkalkulation (Abrechnung):**
- Tatsächliche Kosten und Aufwand nach Projektabschluss
- Vergleich mit Vorkalkulation zeigt Wirtschaftlichkeit

⚠️ **Eine Abweichung ist erst dann ausgewertet, wenn die URSACHE benannt ist.** Die
wiederkehrenden Ursachen bei IT-Projekten: **Datenqualität und Altlasten** (Bestandsdaten sind
schlechter als angenommen, die Bereinigung dauert länger als geschätzt), **Kompatibilitätsprobleme**,
die zusätzliche Tests erzwingen, und **zu optimistische Schätzungen** ohne Puffer für
komplexe Daten. ►► In der Prüfung genügt die Zahl nicht — **Abweichung in Euro UND Prozent, dann
zwei plausible Ursachen, dann die Lehre für die nächste Vorkalkulation.**

#### Rechenbeispiel: Kalkulation eines IT-Helpdesk-Projekts

**Vorkalkulation:**

| Position | Std./Einheit | Satz | Kosten |
|----------|---|---|---|
| Planung & Konzept | 40 h | 85 €/h | 3.400 € |
| Softwarelizenzen (Ticketsystem) | 12 Monate | 200 €/Monat | 2.400 € |
| Implementierung & Tests | 60 h | 85 €/h | 5.100 € |
| Schulung (3 Mitarbeiter × 8 h) | 24 h | 75 €/h | 1.800 € |
| **Gesamtbudget** | | | **12.700 €** |

**Nachkalkulation (real):**

| Position | Std./Einheit | Kosten (real) | Abweichung |
|----------|---|---|---|
| Planung & Konzept | 45 h | 3.825 € | +425 € |
| Softwarelizenzen | 12 Monate | 2.400 € | ±0 € |
| Implementierung & Tests | 75 h | 6.375 € | +1.275 € |
| Schulung | 20 h | 1.500 € | −300 € |
| **Gesamtkosten (real)** | | **14.100 €** | **+1.400 € (+11,0 %)** |

**Bewertung:** Das Projekt liegt mit **+1.400 €** rund **11 % über Budget** — Planung und
Implementierung waren aufwändiger, die Schulung effizienter als erwartet.
⚠️ **11 % sind keine Kleinigkeit:** Als Faustregel gilt eine Abweichung bis etwa **5 %** als
tolerierbar (siehe Modul 07, Abschnitt 7.7). Hier gehören die Ursachen in die Lessons Learned und
in die nächste Vorkalkulation — die Iststunden für die Implementierung lagen 25 % über der Schätzung (75 h statt 60 h).
⚠️ **Nachrechnen ist der Sinn der Übung:** Die Gesamtkosten sind die **Summe der Positionen**
(3.825 + 2.400 + 6.375 + 1.500), die Abweichung ihre Differenz zur Vorkalkulation
(14.100 − 12.700). Wer die Summenzeile nicht nachrechnet, übernimmt jeden Fehler darin.

⚠️ **Typische Falle bei der Prozentzahl:** Geteilt wird durch den **Planwert** aus der Vorkalkulation, nicht durch die tatsächlichen Kosten:
1.400 € ÷ 12.700 € × 100 = 11,0 %. Ein Plus heißt teurer als geplant, ein Minus günstiger.

### Aufgabenpriorisierung: die Eisenhower-Matrix

Wer mehr Aufgaben hat als Zeit, braucht eine Reihenfolge. Die **Eisenhower-Matrix** sortiert
nach zwei Kriterien, die man leicht verwechselt:

- **Dringlichkeit** erkennt man am **Zeitdruck** — läuft eine Frist, entsteht der Schaden jetzt?
- **Wichtigkeit** erkennt man an der **Wirkung auf das Geschäft** — was passiert langfristig,
  wenn es unterbleibt?

| | **dringend** | **nicht dringend** |
|---|---|---|
| **wichtig** | **A – sofort selbst erledigen** | **B – terminieren**, Termin fest einplanen |
| **nicht wichtig** | **C – delegieren** | **D – streichen** (Papierkorb) |

**Beispiele aus dem IT-Alltag:**

- Die Klimaanlage im Serverraum steigt auf 41 Grad → **dringend und wichtig, sofort selbst.**
- Die Migration auf ein sicheres System hat sechs Monate Vorlauf, entscheidet aber über die
  Sicherheit → **wichtig, nicht dringend: terminieren.**
- Eine Routineanfrage mit Frist heute, die jeder im Team beantworten kann → **dringend, nicht
  wichtig: delegieren.**

⚠️ **Die häufigste Falle: dringend mit wichtig gleichzusetzen.** Wer nur nach Dringlichkeit
arbeitet, erledigt den ganzen Tag Quadrant C und kommt nie zu B — genau dort liegt aber die
Arbeit, die spätere Notfälle verhindert.

### Aufwand-Nutzen-Matrix (Priorisierung von Vorhaben)

Die Eisenhower-Matrix ordnet **Aufgaben** nach Zeitdruck. Für **Vorhaben und Projekte** – welches packen wir
überhaupt an? – vergleicht die **Aufwand-Nutzen-Matrix** (auch Projektportfolio-Matrix) Einsatz und Ertrag:

| | **geringer Aufwand** | **hoher Aufwand** |
|---|---|---|
| **hoher Nutzen** | **Quick Win** – sofort umsetzen | **Strategisches Projekt** – sorgfältig planen, ggf. in Stufen |
| **geringer Nutzen** | **Lückenfüller** – nur bei freier Kapazität | **Vermeiden** – lohnt sich nicht |

- **Aufwand** steht in Personentagen, Laufzeit oder Budget.
- **Nutzen** ist, was das Vorhaben dauerhaft bewirkt: eingesparte Arbeit, eine beseitigte Fehlerquelle, ein
  vermiedenes Risiko oder eine erfüllte Anforderung (z. B. ein Zertifikat, das Kunden verlangen).
- Beispiele: Updates per Gruppenrichtlinie verteilen (zwei Tage Einrichtung, spart jede Woche Handarbeit) →
  **Quick Win** · ERP-Einführung, die doppelte Erfassung beseitigt → **strategisches Projekt** · Menü umsortieren,
  das niemand vermisst → **Lückenfüller** · eigene Software für einen Sonderfall mit wenigen Vorgängen im Jahr →
  **vermeiden**.

⚠️ **Entscheidend ist das Verhältnis, nicht der absolute Aufwand:** Das teuerste Vorhaben kann das richtige sein,
ein billiges kann nichts bewirken. Wer den Nutzen nicht belegen kann (Zahlen, Anforderung), ordnet nach Gefühl.

### Stakeholderanalyse

Stakeholder sind Personen/Gruppen, die vom Projekt betroffen sind oder Einfluss auf es haben.

**Einfluss/Interesse-Matrix (Power-Interest-Grid):**

| | Interesse hoch | Interesse niedrig |
|---|---|---|
| **Einfluss hoch** | Eng managen (Manage Closely) | Zufriedenstellen (Keep Satisfied) |
| **Einfluss niedrig** | Informieren (Keep Informed) | Beobachten (Monitor) |

- **Eng managen (Einfluss hoch, Interesse hoch):** z. B. Geschäftsführung, Auftraggeber → intensive Kommunikation, Entscheidungsbeteiligung
- **Zufriedenstellen (Einfluss hoch, Interesse niedrig):** z. B. Budgetverantwortliche, Betriebsrat → wichtige Infos gezielt liefern, nicht verärgern
- **Informieren (Einfluss niedrig, Interesse hoch):** z. B. betroffene Anwender → regelmäßige Updates
- **Beobachten (Einfluss niedrig, Interesse niedrig):** übrige Beteiligte → minimaler Aufwand

### Risikoanalyse

**Risiko = Eintrittswahrscheinlichkeit (E) × Schadenshöhe (S)**

Klassifizierung:
- **E:** 1 (sehr gering) bis 5 (sehr hoch)
- **S:** 1 (gering) bis 5 (sehr hoch)
- **Risikoprio = E × S:** 1–25 (höher = kritischer)

#### Risikomatrix (Priorisierung)

| Risiko | E | S | Prio (E×S) | Maßnahme (Typ) |
|--------|---|---|---|---|
| Hardware-Lieferung verzögert sich | 3 | 4 | 12 | Vermindern: früh bestellen, Zweitlieferant |
| Ausfall der einzigen Fachkraft | 2 | 5 | 10 | Vermindern: Dokumentation, Wissenstransfer, Vertretung |
| Anforderungsänderung durch Kunden | 4 | 3 | 12 | Akzeptieren: Änderungsprozess (Change Request) vereinbaren |
| Datenverlust bei Migration | 2 | 5 | 10 | Übertragen/Vermindern: externen Dienstleister mit Haftung beauftragen, Backup vorher |
| Einsatz ungetesteter Beta-Software | 3 | 4 | 12 | Vermeiden: nur stabile Version einsetzen |

**Grundregel Matrix → Maßnahme** (E = Eintrittswahrscheinlichkeit, S = Schaden):

| | **S niedrig** | **S hoch** |
|---|---|---|
| **E hoch** | Vermindern (z. B. 60 Tippfehler à 2 Minuten: Importlauf mit Prüfregeln statt manueller Erfassung) | Vermeiden (z. B. Urlaub des einzigen Administrators ist beantragt, Vertretung fehlt: die Umstellung nicht in die Urlaubswoche legen) |
| **E niedrig** | Akzeptieren | Übertragen (z. B. Brand, ein Fall in 2.000 Betriebsjahren: Versicherung) |

Die Tabelle ist die Faustregel für die Prüfung; in der Praxis zählt zusätzlich, was die Maßnahme kostet. Deshalb steht „Ausfall der einzigen Fachkraft" oben bei *Vermindern* (eine Vertretung einzuarbeiten senkt die Auswirkung), und „Anforderungsänderung" steht bei *Akzeptieren*, weil sie über einen Change Request beherrschbar ist. Bei mittleren Werten (E 3) entscheidet, ob sich die Ursache beseitigen lässt: Die Beta-Software kann man weglassen (Vermeiden), die Hardware-Lieferung nicht – sie lässt sich nur absichern (Vermindern).

**Vier Maßnahmentypen:**
1. **Vermeiden (Avoid):** Risiko wird nicht eingegangen (z. B. andere Technologie wählen)
2. **Vermindern (Mitigate):** Eintrittswahrscheinlichkeit oder Schadenshöhe reduzieren
3. **Übertragen (Transfer):** Risiko auf Dritte (z. B. Versicherung, Dienstleister)
4. **Akzeptieren (Accept):** Bewusst akzeptiert, mit Notfallplan (Contingency)

### Typische IHK-Aufgabenstellungen

- Machbarkeitsanalyse durchführen (4 Dimensionen bewerten)
- Vor- und Nachkalkulation vergleichen und Abweichungen analysieren
- Stakeholder in Matrix eintragen und Kommunikationsstrategie ableiten
- Risiken identifizieren, in Matrix eintragen, Maßnahmen vorschlagen
- Risikoprioritäten (E × S) berechnen

### Merksätze

- **Machbar ≠ Wirtschaftlich**: Ein Projekt kann technisch umsetzbar, aber zu teuer sein
- **Risiko = E × S**: Je höher beide Faktoren, desto kritischer das Risiko
- **Nachkalkulation offenbart Schwachstellen**: Abweichungen zur Vorkalkulation zeigen Schätzungsfehler und Optimierungspotenzial
- **Stakeholder-Management verhindert Überraschungen**: Frühzeitiges Einbinden reduziert Widerstand

### Selbsttest

1. **Erkläre die vier Dimensionen der Machbarkeitsanalyse kurz.**
   <details><summary>Lösung anzeigen</summary>
   **Technische:** Sind Technologien vorhanden? **Wirtschaftliche:** Kosten vs. Nutzen? **Organisatorische:** Ressourcen und Strategie? **Rechtliche/Zeitliche:** Compliance und Fristen erfüllbar?
   </details>

2. **Ein Projekt hat geplante Kosten von 50.000 € und tatsächliche Kosten von 48.000 €. Ist das ein Erfolg?**
   <details><summary>Lösung anzeigen</summary>
   Ja, monetär: Die Kosten liegen 4 % unter dem Budget (2.000 € ÷ 50.000 €), das ist günstig. Aber die Qualität muss geprüft werden: Wurde der vereinbarte Umfang (Scope) vollständig geliefert? Wurde an der Qualität gespart? Nachkalkulation allein sagt nicht alles.
   </details>

3. **Ein IT-Manager (hoher Einfluss, hohes Interesse) hat Zweifel am Projekt. Welche Strategie wählst du?**
   <details><summary>Lösung anzeigen</summary>
   Der Manager gehört zum Feld „Eng managen“ (Einfluss/Interesse-Matrix). Strategie: **Intensive Kommunikation**, regelmäßige Updates, aktive Einbindung in Entscheidungen, Bedenken ernst nehmen und lösungsorientiert adressieren. Ziel: Überzeugung und aktive Unterstützung.
   </details>

4. **Wie priorisierst du zwei Risiken: R1 (E=4, S=3) und R2 (E=2, S=5)?**
   <details><summary>Lösung anzeigen</summary>
   R1: 4 × 3 = 12; R2: 2 × 5 = 10. R1 hat höhere Priorität (12 > 10). Allerdings: R2 hat hohe Schadenshöhe (könnte Projekt scheitern lassen), daher sollte auch R2 beobachtet werden. Bei gleicher Priorität würde S (Schadenshöhe) höher gewichtet.
   </details>

---

## 1.3 Arbeitsaufgaben im Rahmen von Geschäfts- und Leistungsprozessen planen, vorbereiten und durchführen

**Einordnung:**
Fragenkomplex 01 (Taxonomiestufe: planen, vorbereiten und durchführen können). Dieses Thema verbindet Projektmanagement mit alltäglicher IT-Service-Erbringung. Die IHK prüft praktische Kommunikations-, Ticket- und Eskalationsfähigkeiten.

### Kundenkommunikation

Professionelle Kundenkommunikation ist Basis aller IT-Serviceaufgaben:

- **Anforderung verstehen:** Aktiv zuhören, Nachfragen stellen, Kundensituation erfassen
- **Erwartungen klären:** Zeitrahmen, Priorität, Budget abstimmen
- **Transparenz:** Regelmäßige Status-Updates, auch bei Problemen
- **Sprache:** Kunden-gerecht erklären (keine Fachjargon-Überflutung)
- **Dokumentation:** Absprachen schriftlich festhalten (Email, Ticket)
- **Problemlösung:** Lösungsvorschläge mit Pros/Contras präsentieren

**Häufige Fehler:** Keine Rückfragen, Versprechungen die nicht haltbar sind, fehlende Updates, Jargon statt Verständlichkeit.

### Fehlermanagement & Störungs-Management

**Störung (Incident):** jede ungeplante Unterbrechung eines IT-Services oder Minderung seiner Qualität – vom ausgefallenen Mailserver bis zum einzelnen Nutzer, der nicht drucken kann. Ziel des Störungs-Managements: den Betrieb so schnell wie möglich wiederherstellen, notfalls mit einem Workaround. Jede Störung wird nach **Dringlichkeit** (wie zeitkritisch?) und **Auswirkung** (Nutzeranzahl, Geschäftsschaden) eingestuft.

**Fehler (Problem):** die Ursache – oder mögliche Ursache – einer oder mehrerer Störungen. Ziel des Fehlermanagements (in ITIL: Problem Management): die Ursache finden und dauerhaft beseitigen. Ist die Ursache analysiert und dokumentiert, aber noch nicht behoben, spricht man von einem **bekannten Fehler (Known Error)**; bis zur Behebung hilft ein dokumentierter Workaround.

| Unterschied | Störung (Incident) | Fehler (Problem) |
|---|---|---|
| Blick | Symptom: Service fällt aus oder ist beeinträchtigt | Ursache hinter einer oder mehreren Störungen |
| Ziel | Betrieb schnell wiederherstellen | Ursache dauerhaft beseitigen, Wiederholung verhindern |
| Beispiel | Mailserver nicht erreichbar | volle Festplatte stoppt den Maildienst immer wieder |
| Typische Maßnahme | Workaround, z. B. Dienst neu starten | Ursachenanalyse (RCA), dauerhafte Lösung |

**Fehler-Management-Prozess:**
1. Fehler dokumentieren (Ticketsystem)
2. Ursache analysieren (Root Cause Analysis, RCA)
3. Behebung planen und testen
4. Implementieren
5. Verifikation und Dokumentation

**Workaround und dauerhafte Lösung:** Ein Workaround (Umgehungslösung) stellt den Betrieb schnell wieder her, beseitigt aber nicht die Ursache – z. B. an einem anderen Drucker drucken. Die dauerhafte Lösung entsteht erst durch die Ursachenanalyse. Wer nur das Symptom behebt (z. B. den Dienst immer wieder neu startet), bekommt denselben Fehler wieder. Lösung und Ursache werden im Ticket bzw. in der Wissensdatenbank festgehalten, damit der nächste Fall schneller gelöst wird.

### Ticketsystem & Ticket-Lebenszyklus

Ein Ticketsystem (z. B. Jira Service Management, osTicket, Zendesk) strukturiert Support-Anfragen:

**Ticket-Lebens­zyklus (Standard):**

1. **Neu (New)**: Anfrage eingegangen, noch nicht bearbeitet
2. **Offen (Open)**: Bestätigt, wartet auf Bearbeiter
3. **In Bearbeitung (In Progress)**: Techniker arbeitet daran
4. **Gelöst (Resolved)**: Lösung implementiert (Workaround oder endgültige Behebung), wartet auf Kundenbestätigung
5. **Geschlossen (Closed)**: Kunde bestätigt Lösung, Ticket archiviert

**Priorisierung nach:**
- **Dringlichkeit (Urgency):** Wie schnell muss es gelöst sein? 1 (niedrig) bis 4 (kritisch)
  - Kritisch: duldet keinen Aufschub, die Arbeit steht
  - Hoch: Arbeit stark behindert, noch am selben Tag lösen
  - Mittel: Workaround existiert, kann etwas warten
  - Niedrig: nicht zeitkritisch
  
- **Auswirkung (Impact):**
  - Hoch: Gesamtes Unternehmen oder Abteilung betroffen
  - Mittel: Team oder mehrere Nutzer
  - Niedrig: Einzelner Nutzer oder kosmetisches Problem

**Priorität ergibt sich aus der Kombination von Dringlichkeit und Auswirkung** (Prioritätsmatrix: hohe Dringlichkeit + hohe Auswirkung = höchste Priorität).

⚠️ **Die vereinfachte Matrix (je Achse hoch/gering) sortiert ein Ticket in vier Felder – beide Achsen werden getrennt gemessen:**
- **Auswirkung** zählt die **Betroffenen**, nicht den Rang des Meldenden: Fällt der Laptop der Geschäftsführung aus, während die übrigen Arbeitsplätze laufen, ist die Auswirkung **gering**; fällt der zentrale Mailserver für alle aus, ist sie **hoch**.
- **Dringlichkeit** liest man an der **verbleibenden Zeit** ab: ein Termin in einer Stunde oder eine laufende SLA-Reaktionsfrist ist hoch, eine Frist in vier Wochen niedrig.
- **Hohe Auswirkung, niedrige Dringlichkeit:** geplant beheben. **Geringe Auswirkung, hohe Dringlichkeit:** schnell lösen, verdrängt aber keine größere Störung. **Beides niedrig:** Standardbearbeitung. **Beides hoch:** höchste Priorität.
- **Hierarchie ist kein Priorisierungskriterium** – der Rang der betroffenen Person ersetzt weder Auswirkung noch Dringlichkeit.

### KI-Unterstützung im Support

KI ermöglicht Automatisierung und Effizienzsteigerung:

- **Chatbots**: Automatisierte Beantwortung häufiger Fragen (FAQ), legen auf Wunsch gleich ein Ticket an
- **Automatische Ticket-Klassifizierung**: KI erkennt Ticket-Kategorie, priorisiert und leitet an passende Warteschlange
- **Predictive Ticketing**: KI sagt anhand früherer Tickets voraus, welche Störungen bald auftreten, und schlägt Lösungen vor
- **Wissensbase-Integration**: KI durchsucht Lösungsdatenbank, präsentiert passende Artikel
- **Stimmungsanalyse (Sentiment Analysis)**: erkennt Anzeichen von Kundenfrust im Ticket-Text (unsicher, z. B. bei Ironie) und eskaliert kritische Fälle an Menschen – Frust wird nur begrenzt zuverlässig erkannt und nicht verstanden, Empathie fehlt der KI

**Vorsicht:** KI (Künstliche Intelligenz) ersetzt nicht die persönliche Kommunikation bei komplexen Problemen; Datenschutz beachten (DSGVO): Personenbezogene Daten gehen nur nach **Datenminimierung** und nur mit **Auftragsverarbeitungsvertrag** an einen externen KI-Dienst; keine sensiblen Kundendaten in öffentliche KI-APIs, sonst intern verarbeiten.

### Support-Levels: First-, Second-, Third-Level-Support

Die Zeiten und Anteile unten sind grobe Richtwerte. Verbindliche Zeiten legt der Betrieb fest, z. B. im SLA (Service Level Agreement, vereinbarte Servicequalität).

**First-Level-Support (1st-Line, L1):**
- Erste Kontaktperson des Kunden (Helpdesk)
- **Aufgaben:** Anfrage aufnehmen, Standard-Probleme lösen (Password Reset, Drucker-Treiber, Neustart), Dokumentation, einfache Troubleshooting
- **Eskalationskriterien:** Problem nicht nach 15–30 Min gelöst → L2
- **Kompetenz:** Kommunikation, Basis-IT-Wissen, Geduld
- **Anteil:** ~60–70 % aller Tickets gelöst auf L1

**Second-Level-Support (2nd-Line, L2):**
- Spezialisierte Techniker (z. B. für Netzwerk, Systeme, Datenbanken)
- **Aufgaben:** Komplexere Fehlersuche, Systemkonfiguration, Logs analysieren, Testumgebung nutzen
- **Eskalationskriterien:** Problem nicht nach 2–4 Std gelöst oder erfordert Architekt-Entscheidung → L3
- **Kompetenz:** Tiefes technisches Wissen in Spezialgebiet
- **Anteil:** ~20–30 % der Tickets

**Third-Level-Support (3rd-Line, L3):**
- Entwickler, Architekten, Hersteller-Support (Vendor Support)
- **Aufgaben:** Entwicklung neuer Hotfixes (schnelle Fehlerkorrekturen), Architektur-Änderungen, Koordination mit Herstellern
- **Eskalationskriterien:** Kritische Fehler, neue Probleme ohne Lösung in der Datenbank
- **Kompetenz:** Höchste technische Expertise, Systemkompetenz
- **Anteil:** ~5–10 % der Tickets

**Eskalationsweg (typisch):**
\`\`\`
Kunde → L1 (Helpdesk) 
       ↓ (Problem nicht lösbar)
       L2 (Spezialist)
       ↓ (Problem nicht lösbar)
       L3 (Entwickler/Vendor)
       ↓ (Fix entwickelt)
       → L2 (implementiert)
       → L1 (kommuniziert an Kunde)
\`\`\`

### Hardwarefehler im Support: Fehlerbilder und Ablauf

**Systematisches Vorgehen** (statt Raten und Neuinstallieren):
1. **Aufnehmen:** Fehlerbild, Zeitpunkt, Fehlermeldung (z. B. Stop-Code), letzte Änderungen (Update, Treiber, Umbau) im Ticket festhalten.
2. **Reproduzieren und eingrenzen:** Tritt der Fehler immer auf? Hardware oder Software? Ereignisanzeige lesen, Diagnosewerkzeuge nutzen.
3. **Ursache prüfen:** eine Hypothese nach der anderen testen – gezielt (Speichertest, SMART-Werte, Temperaturen) oder per Tausch gegen ein funktionierendes Teil.
4. **Beheben**, dann **mit dem Nutzer testen**.
5. **Dokumentieren** (Ursache und Lösung, Wissensdatenbank) und Ticket schließen.

**Fehlerbilder, Ursachen, Prüfungen:**

| Fehlerbild | mögliche Ursache | Prüfung / Maßnahme |
|---|---|---|
| keine Reaktion: keine LED, kein Lüfter | Stromversorgung: Kabel, Schalter, Netzteil | Kabel/Steckdose prüfen, Netzteil testen oder tauschen |
| Pieptöne, kein Bild, Start bricht ab | **POST** (Power-On Self-Test) findet einen Fehler, oft RAM oder Grafik | Piepcode im Mainboard-Handbuch nachschlagen (herstellerabhängig), RAM neu stecken, Riegel einzeln testen |
| wechselnde Bluescreens, Abstürze in verschiedenen Programmen | defekter Arbeitsspeicher | Speichertest (z. B. **Memtest86**, Windows-Speicherdiagnose) über mehrere Durchläufe |
| Lesefehler, langsamer Zugriff, „No bootable device“ | Datenträger defekt oder Bootreihenfolge falsch | **SMART**-Werte auslesen (z. B. neu zugewiesene Sektoren), Daten sichern, Datenträger tauschen; Bootreihenfolge im UEFI |
| Abschalten oder Drosseln unter Last, laute Lüfter | Überhitzung (Staub, Lüfter defekt, Wärmeleitpaste ausgetrocknet) | Temperaturen auslesen, Lüfter/Kühler reinigen, Wärmeleitpaste erneuern |
| Klackern, Schleifen, Vibration | Mechanik: HDD-Lager, Lüfter | Daten sofort sichern, Teil tauschen |
| Bluescreen nach Treiber-Update | fehlerhafter Treiber | abgesicherter Modus, Treiber zurücksetzen (Rollback), Stop-Code und Ereignisanzeige auswerten |
| Abstürze nur unter Volllast | Netzteil zu schwach | Leistungsbedarf gegen Nennleistung rechnen, stärkeres Netzteil |

**Support-Ablauf:** Der 1st Level (Helpdesk) nimmt auf, priorisiert und löst Standardfälle; was er nicht löst, **eskaliert**
er dokumentiert an den 2nd Level (Administration, z. B. RAM tauschen, Dump analysieren), dieser an den 3rd Level (Hersteller,
Systemhaus). Ein **SLA** (Service Level Agreement) legt messbar fest, wie schnell reagiert (**Reaktionszeit**) und wie schnell der
Service wiederhergestellt sein muss (**Lösungszeit**). Jeder einzelne Ausfall ist ein **Incident** (Störung); wiederholt sich
derselbe Fehler, wird die gemeinsame Ursache als **Problem** untersucht und dauerhaft beseitigt.

**ESD und Sicherheit beim Schrauben:** herunterfahren, **Netzstecker ziehen**, **Erdungsarmband** und ESD-Unterlage nutzen
(ESD = elektrostatische Entladung zerstört Bauteile, oft unbemerkt), Bauteile an den Kanten anfassen, in ESD-Beuteln lagern;
nie auf Teppich arbeiten, Netzteil nicht öffnen.

**Gewährleistung vs. Garantie:** Gewährleistung ist **gesetzlich** und richtet sich an den **Verkäufer** (in der Regel zwei
Jahre), die Garantie ist eine **freiwillige** Zusage, meist des Herstellers, und kommt obendrauf. Vor dem Einsenden eines
Datenträgers Firmendaten sichern und **sicher löschen** – oder den Datenträger einbehalten.

⚠️ **Merksatz:** Aufnehmen – eingrenzen – testen – beheben – dokumentieren; erst Daten sichern, dann schrauben.

### Typische IHK-Aufgabenstellungen

- Ticket-Lebens­zyklus erläutern (Zustände und Übergänge)
- Priorität eines Tickets bestimmen (Urgency + Impact)
- Eskalationsszenario beschreiben (welcher L-Level ist zuständig?)
- Kundenkommunikation strukturieren (Anfrage → Analyse → Lösung → Bestätigung)
- KI-Einsatz im Support bewerten (Chancen und Grenzen)
- Störung vs. Fehler unterscheiden und handhaben

### Merksätze

- **L1 = erste Anlaufstelle:** löst den größten Teil der Tickets selbst (Richtwert 60–70 %) und gibt nur schwierige weiter
- **Ticketsystem = goldenes Gedächtnis:** Jedes Problem wird dokumentiert; nächstes Mal schneller lösen
- **Priorität zuerst:** Kritische Tickets vor Nice-to-Have, sonst Chaos
- **KI hilft, ersetzt aber nicht:** Automatisierung für Routine, Mensch für Empathie und Komplexes
- **Kommunikation gewinnt Vertrauen:** Ehrliche, regelmäßige Updates halten Kunden zufrieden

### Selbsttest

1. **Definiere die Unterschiede zwischen Fehler und Störung an einem Beispiel.**
   <details><summary>Lösung anzeigen</summary>
   **Störung:** Die nächtliche Datensicherung läuft nicht durch – der Service ist beeinträchtigt. Sofortmaßnahme: die Sicherung von Hand nachholen (Workaround), damit keine Lücke entsteht. **Fehler (Problem):** die Ursache dahinter, z. B. ein Backup-Skript, das bei vollem Zielspeicher abbricht. Es wird analysiert und dauerhaft behoben – sonst kommt die Störung in der nächsten Nacht wieder.
   </details>

2. **Ein Ticket: Ein Nutzer kann nicht auf Netzlaufwerk zugreifen. Urgency: mittel (Workaround: lokal arbeiten). Impact: niedrig (nur dieser Nutzer). Welche Priorität?**
   <details><summary>Lösung anzeigen</summary>
   Priorität: niedrig/mittel. Nicht dringend (Workaround da), Auswirkung gering. Kann nach kritischen Tickets bearbeitet werden. L1 versucht zuerst einfache Lösungen (Netzverbindung prüfen, Rechte prüfen); wenn nicht, L2-Eskalation.
   </details>

3. **Wann eskaliert man vom First-Level zum Second-Level?**
   <details><summary>Lösung anzeigen</summary>
   Wenn nach **15–30 Minuten** (Richtwert) keine Lösung gefunden ist oder das Problem über die einfache Fehlersuche hinausgeht (z. B. Systemkonfiguration, Fehleranalyse in Logs, Hardware-Defekt). Kriterium: L1 kann es nicht lösen und es erfordert Spezial-Wissen.
   </details>

4. **Ein Chatbot-System klassifiziert automatisch Tickets. Welche Grenzen hat dieses System?**
   <details><summary>Lösung anzeigen</summary>
   KI kann Standardprobleme schnell klassifizieren, aber: (1) mehrdeutige Anfragen werden fehlinterpretiert, (2) neue Problemtypen werden nicht erkannt, (3) emotionale/kritische Kundenanliegen brauchen einen Menschen, (4) Fehlklassifizierungen sind möglich. Lösung: Mensch prüft nach, komplexe Fälle werden manuell eskaliert.
   </details>

---

**Viel Erfolg bei der Vorbereitung auf die IHK-Prüfung AP1!**
`,"02":`# Modul 02 – Kundenberatung, Kommunikation, Marketing

## Modulübersicht

Dieses Modul behandelt den Fragenkomplex 02 des IHK-Prüfungskatalogs (2. Auflage 2024): „Informieren und Beraten von Kunden und Kundinnen" (§ 4 Abs. 2 Nr. 2). Es umfasst die Lernfelder 1 und 2 und bezieht sich auf den Prüfungsbereich „Einrichten eines IT-gestützten Arbeitsplatzes" in der Abschlussprüfung Teil 1 (AP1) für Fachinformatiker Systemintegration.

Der Schwerpunkt liegt auf der Marktanalyse, Bedarfsermittlung, professionellen Kundenkommunikation, Informationsaufbereitung und Unterstützung von Marketingaktivitäten — alle Fähigkeiten, die für den IT-Berater essentiell sind.

---

## Inhaltsverzeichnis

1. [Marktsituationen bewerten können (2.1)](#21-marktsituationen-bewerten-können)
2. [Zielgruppengerechte Bedarfsanalyse durchführen können (2.2)](#22-zielgruppengerechte-bedarfsanalyse-durchführen-können)
3. [Zielgerichtete Methoden zur Kundenberatung kennen und beurteilen können (2.3)](#23-zielgerichtete-methoden-zur-kundenberatung-kennen-und-beurteilen-können)
4. [Informationen aufbereiten und präsentieren sowie Quellen auswerten können (2.4)](#24-informationen-aufbereiten-und-präsentieren-sowie-quellen-auswerten-können)
5. [Marketingaktivitäten unterstützen können (2.5)](#25-marketingaktivitäten-unterstützen-können)

---

## 2.1 Marktsituationen bewerten können

**Einordnung:** Fragenkomplex 02, Taxonomiestufe Analyse/Bewertung. Direkt prüfungsrelevant für die Beurteilung von Wettbewerbssituationen bei der Kundenberatung.

### Marktformen

Marktformen beschreiben die Struktur und Wettbewerbsintensität eines Marktes auf Basis der Anzahl von Anbietern und Nachfragern.

**Monopol (Monopoly)**
- Ein Anbieter, viele Nachfrager
- Anbieter bestimmt Preis und Menge
- Beispiel IT: Microsoft mit Betriebssystemen (historisch); heute eher selten reine Monopole

**Oligopol (Oligopoly)**
- Wenige Anbieter, viele Nachfrager
- Anbieter beeinflussen sich gegenseitig strategisch
- Beispiel IT: Cloud-Services (AWS, Microsoft Azure, Google Cloud); Prozessorhersteller (Intel, AMD)

**Polypol (Polypoly)**
- Viele Anbieter, viele Nachfrager
- Vollständiger Wettbewerb: Kein einzelner Anbieter kann den Preis bestimmen, jeder muss sich am Marktpreis ausrichten
- Beispiel IT: IT-Dienstleistungen, Softwareentwicklung, Systemintegration (regional fragmentiert)

**Raster nach beiden Marktseiten** (Anbieter × Nachfrager):

| | **ein Nachfrager** | **viele Nachfrager** |
|---|---|---|
| **ein Anbieter** | **Bilaterales (zweiseitiges) Monopol** | **Angebotsmonopol** (= das Monopol oben) |
| **viele Anbieter** | **Nachfragemonopol** (Monopson), z. B. 40 Anbieter gegen 1 Nachfrager | **Polypol** |

Wenige Anbieter gegen viele Nachfrager sind das Oligopol (siehe oben). Das Monopol im engeren Sinn ist das Angebotsmonopol; steht der Marktmacht eines Anbieters ein einziger Nachfrager gegenüber, ist es ein bilaterales Monopol.

**Käufermarkt vs. Verkäufermarkt**
- **Käufermarkt (Buyer's market):** Angebot > Nachfrage → Käufer verhandelt Preise nach unten; typisch in Rezessionen
  - IT-Beispiel: Nach Platzen der Dotcom-Blase (2000–2002), Preise für Hardware sanken
- **Verkäufermarkt (Seller's market):** Nachfrage > Angebot → Anbieter kann höhere Preise verlangen
  - IT-Beispiel: Chipkrise 2021, Grafikkarten und Server waren knapp, Preise stiegen stark

### Zielgruppendefinition und -abgrenzung

**Definition:** Zielgruppe = Kundensegment mit ähnlichen Bedürfnissen, Kaufkraft und Merkmalen (demografisch, psychografisch, verhaltensbezogen)

**Abgrenzung:**
- **Demografisch:** Alter, Geschlecht, Einkommen, Unternehmensgröße
- **Psychografisch:** Werte, Lebensstil, Technikaffinität (Interesse an Technik)
- **Verhaltensbezogen:** Kaufverhalten, Loyalität, Nutzungshäufigkeit
- **Geografisch:** Region, Standort, Einzugsgebiet (z. B. Betriebe im Umkreis von 50 km für Vor-Ort-Service)

**Geschäftskunden und Privatkunden:** B2B-Kunden (*Business-to-Business*: Unternehmen, Behörden) kaufen nach Wirtschaftlichkeit, oft mit mehreren Entscheidern und festen Beschaffungswegen; B2C-Kunden (*Business-to-Consumer*: Privatpersonen) entscheiden meist allein und stärker nach Preis und Bedienkomfort.

**Abgrenzung heißt auch: festlegen, wer NICHT zur Zielgruppe gehört.** Wer alle ansprechen will, erreicht keinen gezielt. Ein Systemhaus mit Vor-Ort-Service grenzt z. B. Großkonzerne mit eigener IT-Abteilung und Privatkunden aus und spricht KMU (kleine und mittlere Unternehmen) in der Region an – Werbung, Angebot und Sprache richten sich dann nach dieser Gruppe.

**Beispiel:** IT-Systemintegrator betreut
- **Zielgruppe A:** KMUs (Kleine und Mittlere Unternehmen) mit 20–100 Mitarbeitern, Kaufkraft 5.000–20.000 EUR pro Jahr für IT
- **Zielgruppe B:** Großunternehmen ab 500 Mitarbeitern, Kaufkraft 100.000+ EUR, Anforderung: SLAs (Service Level Agreements)

### Quantitative und qualitative Angebotsbewertung

**Quantitativ (messbar, Zahlen):**
- **Preis:** Anschaffungskosten, Lizenzkosten
- **Lieferzeit:** Lieferdauer in Tagen/Wochen
- **TCO (Total Cost of Ownership):** Gesamtkostenbetrachtung über Lebenszyklus (Kauf + Betrieb + Wartung + Entsorgung)

**Qualitativ (subjektiv, nicht direkt messbar):**
- **Service:** Qualität des Supports, Freundlichkeit und Kompetenz am Telefon
- **Qualität:** Eindruck von Zuverlässigkeit, Verarbeitung und Bedienbarkeit
- **Referenzen:** Kundenerfahrungen, Bewertungen, Fallstudien

⚠️ **Typische Falle:** Entscheidend ist, ob eine Zahl dahintersteht, nicht das Thema. „Guter Support" ist qualitativ, „Reaktionszeit höchstens 4 Stunden" oder „3 Jahre Garantie" ist quantitativ.

**Beispiel:** Vergleich zweier Netzwerk-Switches
| Kriterium | Angebot A | Angebot B |
|-----------|----------|----------|
| Preis | 2.500 EUR | 3.200 EUR |
| Lieferzeit | 4 Wochen | 2 Wochen |
| Garantie | 1 Jahr | 3 Jahre |
| Support | Mo–Fr 9–17 Uhr | 24/7 |
| Referenzen | 2 bekannte Kunden | 15+ DAX-Unternehmen |

**Bewertung:** Angebot B ist teurer, bietet aber mehr: längere Garantie, kürzere Lieferzeit, Support rund um die Uhr, mehr Referenzen → bei kritischen Systemen vorteilhaft.

**Zusammenführen:** Quantitative Kriterien lassen sich direkt vergleichen (z. B. Bezugspreis nach Rabatt und Skonto), qualitative nicht. Damit beide in eine Entscheidung eingehen, werden sie in einer **Nutzwertanalyse** gewichtet und mit Punkten bewertet (Abschnitt 2.5). Wer nur den Preis vergleicht, übersieht Service und Zuverlässigkeit.

### Bezugskalkulation: vom Listenpreis zum Einstandspreis

Zwei Angebote sind erst vergleichbar, wenn beide auf denselben Endbetrag heruntergerechnet sind.
Der Listenpreis taugt dafür nicht — er sagt nichts über Rabatt, Skonto und Frachtkosten. Der
vergleichbare Wert ist der **Bezugspreis** (auch **Einstandspreis**): der Betrag, mit dem die Ware
am Ende im Lager liegt.

Gerechnet wird **ohne Umsatzsteuer** (netto), denn ein Unternehmen bekommt sie in der Regel als Vorsteuer
vom Finanzamt zurück. Steht im Angebot ein Bruttopreis, zuerst die Umsatzsteuer herausrechnen: bei 19 % durch 1,19 teilen.

**Das Stufenschema — immer in dieser Reihenfolge:**

| Stufe | Rechenschritt | Was sie bedeutet |
|---|---|---|
| **Listeneinkaufspreis** | | Preis aus der Preisliste des Lieferanten, ohne jeden Abzug |
| − **Rabatt** | z. B. 20 % vom Listenpreis | Preisnachlass auf den Listenpreis, z. B. **Mengenrabatt** (z. B. 10 % für Großkunden), **Treuerabatt** oder **Handelsrabatt** (für Wiederverkäufer): gibt es für die Bestellung bzw. die Geschäftsbeziehung, unabhängig vom Zahlungszeitpunkt – nicht zu verwechseln mit Skonto |
| = **Zieleinkaufspreis** | | Preis nach Rabatt, noch vor Skonto |
| − **Skonto** | z. B. 2 % vom Zieleinkaufspreis | **Zahlungs**ermäßigung: gibt es nur bei schneller Zahlung |
| = **Bareinkaufspreis** | | der Betrag, der tatsächlich überwiesen wird |
| + **Bezugskosten** | Fracht, Verpackung, Versicherung, Zoll | Kosten, die die Ware ins Haus bringen (Zoll gehört dazu, die Einfuhrumsatzsteuer nicht – sie ist als Vorsteuer abziehbar) |
| = **Bezugspreis (Einstandspreis)** | | **der einzige Wert, mit dem man Angebote vergleicht** |

⚠️ **Die häufigste Falle: Skonto wird vom Zieleinkaufspreis gerechnet, nicht vom Listenpreis.**
Rabatt und Skonto lassen sich nicht addieren — 20 % und 2 % ergeben nicht 22 %.

**Rechenbeispiel:** Listeneinkaufspreis 5.000,00 EUR, 20 % Rabatt, 2 % Skonto, 100,00 EUR Fracht.

| | EUR |
|---|---|
| Listeneinkaufspreis | 5.000,00 |
| − Rabatt 20 % | 1.000,00 |
| = Zieleinkaufspreis | 4.000,00 |
| − Skonto 2 % (von 4.000,00) | 80,00 |
| = Bareinkaufspreis | 3.920,00 |
| + Bezugskosten | 100,00 |
| = **Bezugspreis** | **4.020,00** |

**Bezugspreis je Stück:** Bezugspreis ÷ Bestellmenge. Bei 1.750,00 EUR für 250 Stück sind das
7,00 EUR je Stück. Erst dieser Wert lässt sich mit dem Stückpreis eines anderen Angebots vergleichen.

### Zahlungsbedingungen lesen und Skonto bewerten

„**2 % Skonto bei Zahlung innerhalb von 10 Tagen, Zahlungsziel 30 Tage**" heißt: Wer innerhalb
von 10 Tagen zahlt, darf 2 % abziehen. Wer später zahlt, überweist den vollen Betrag, hat dafür
aber bis Tag 30 Zeit. **Die 20 Tage dazwischen sind ein Kredit des Lieferanten — und der ist teuer.**

**Effektiver Jahreszins des Skontoverzichts:**

\`\`\`
              Skontosatz                 360 Tage
Zinssatz  =  --------------  ×  --------------------------------  ×  100
             100 − Skontosatz    Zahlungsziel − Skontofrist
\`\`\`

**Zahlungsziel** heißt: bis zu diesem Tag muss spätestens gezahlt sein. **Skontofrist** heißt: bis dahin gibt es den Abzug.

**Beispiel:** 2 % Skonto in 10 Tagen, 50 Tage netto → Kreditdauer 50 − 10 = **40 Tage**.
2 ÷ 98 × 360 ÷ 40 × 100 = **18,4 % p. a.** (*per annum*, pro Jahr)
⚠️ **Das ×100 nicht vergessen** — ohne es steht dort 0,18 statt 18,4.

⚠️ **Ein Bankkredit zu 7 % ist billiger als 18,4 %.** Deshalb lautet die IHK-Antwort in solchen
Fällen fast immer: **Skonto ziehen, notfalls den Bankkredit dafür aufnehmen.** Nur wenn der
Skontovorteil unter den Kreditzinsen liegt, lohnt sich das Zahlungsziel.

**Derselbe Vergleich in Euro:** Rechnung 10.000,00 EUR, 3 % Skonto in 10 Tagen, sonst 30 Tage netto, Kredit zu 9 %.
1. Skonto: 10.000,00 × 3 % = **300,00 EUR**
2. Zahlbetrag, so hoch muss der Kredit sein: 10.000,00 − 300,00 = 9.700,00 EUR
3. Kreditzinsen für 20 Tage: 9.700,00 × 9 % × 20 ÷ 360 = **48,50 EUR**
4. Vorteil: 300,00 − 48,50 = **251,50 EUR**

### Vom Einstandspreis zum Verkaufspreis

Wer die Ware weiterverkauft, rechnet in dieselbe Richtung weiter:

| | Beispiel EUR |
|---|---|
| Bezugspreis | 4.020,00 |
| + Gewinnzuschlag 25 % | 1.005,00 |
| = **Nettoverkaufspreis** | **5.025,00** |
| + Umsatzsteuer 19 % | 954,75 |
| = **Bruttoverkaufspreis** | **5.979,75** |

⚠️ **Der Gewinnzuschlag wird auf den Bezugspreis gerechnet, die Umsatzsteuer auf den
Nettoverkaufspreis.** Wer die USt auf den Bezugspreis rechnet, weist zu wenig Umsatzsteuer aus.

Das ist das verkürzte Schema. In der ausführlichen Handelskalkulation kommen vor dem Gewinn noch die
**Handlungskosten** dazu (z. B. Miete, Löhne): Bezugspreis + Handlungskosten = **Selbstkosten**. Der Gewinnzuschlag
wird dann auf die Selbstkosten gerechnet. Welches Schema gilt, steht in der Aufgabe.

**Zusammenhang mit der Nachkalkulation:** Die Bezugskalkulation rechnet **vor** dem Kauf, die
Nachkalkulation (Modul 07, Abschnitt 7.7) rechnet **nach** dem Auftrag nach, ob die Annahmen
gestimmt haben. Wer beim Einkauf mit einem zu niedrigen Bezugspreis kalkuliert hat, sieht das
erst dort — im Kostenerreichungsgrad (Ist ÷ Soll × 100 %).

### Typische IHK-Aufgabenstellungen

- Marktform für ein Produktsegment bestimmen und begründen
- Käufer- vs. Verkäufermarkt anhand von Szenarien unterscheiden
- Zielgruppe aus einer Kundengeschichte herausarbeiten und abgrenzen
- Quantitative und qualitative Kriterien bei Angeboten gewichten
- Bezugskalkulation vom Listenpreis bis zum Bezugspreis vollständig durchrechnen
- Zwei Angebote mit unterschiedlichem Rabatt, Skonto und Fracht über den Einstandspreis vergleichen
- Den effektiven Jahreszins eines Skontoverzichts berechnen und die Zahlungsentscheidung begründen
- Aus dem Bezugspreis den Netto- und Bruttoverkaufspreis ermitteln

### Merksätze / Eselsbrücken

- **Mo-O-P:** **Mo**nopol (1 Anbieter), **O**ligopol (wenige), **P**olypol (viele) → Anbieteranzahl steigt
- **Käufermarkt:** Angebot > Nachfrage → Preise sinken, Käufer hat die Macht. **Verkäufermarkt:** Nachfrage > Angebot → Preise steigen, Verkäufer hat die Macht.
- **Li-Ra-Zi-Sk-Ba-Be-Be:** **Li**stenpreis − **Ra**batt = **Zi**eleinkaufspreis − **Sk**onto = **Ba**reinkaufspreis + **Be**zugskosten = **Be**zugspreis
- **Rabatt = Menge, Skonto = Schnelligkeit.** Der Rabatt hängt an der Bestellung, das Skonto am Zahlungstag.
- **Skonto immer vom Zieleinkaufspreis**, nie vom Listenpreis — sonst rechnet man Skonto auch auf den Rabattbetrag, den man gar nicht bezahlt.

### Selbsttest

**1. Ein Softwareunternehmen bietet ERP-Systeme an (Programme, die alle Abläufe eines Unternehmens steuern). Der Markt wird von 3–4 großen Herstellern beherrscht (SAP, Oracle, Infor, Workday). Welche Marktform liegt vor?**

<details>
<summary>Lösung anzeigen</summary>
**Oligopol** — wenige Anbieter (3–4) mit großer Marktmacht, beeinflussen sich gegenseitig strategisch. Standardantwort IHK.
</details>

**2. Ein Systemintegrator konkurriert mit 80 anderen regionalen Anbietern um IT-Dienstleistungen. Zurzeit vergeben die Betriebe der Region nur wenige Aufträge. Welche Marktform liegt vor, und welche Marktseite ist im Vorteil?**

<details>
<summary>Lösung anzeigen</summary>
**Polypol, und die Käufer sind im Vorteil** — viele Anbieter werben um wenige Aufträge. Der Wettbewerb ist stark, die Gewinnmarge niedrig, der Kunde kann verhandeln.
⚠️ Ein Polypol ist nicht automatisch ein Käufermarkt. Die Marktform zählt Anbieter und Nachfrager; Käufermarkt heißt, dass das **Angebot größer ist als die Nachfrage**.
</details>

**3. Nenne zwei Gründe, warum die Zielgruppendefinition für Kundenberatung wichtig ist.**

<details>
<summary>Lösung anzeigen</summary>
1. **Bedarfsgerechte Lösungen:** Nur wenn ich die Zielgruppe kenne (Größe, Budget, Technikaffinität), kann ich passende Angebote machen.
2. **Effiziente Ressourcennutzung:** Marketing und Beratung können gezielt eingesetzt werden, weniger Streuverluste.
</details>

**4. Listenpreis 2.000,00 EUR, 10 % Rabatt, 3 % Skonto, 50,00 EUR Fracht. Wie hoch ist der Bezugspreis?**

<details>
<summary>Lösung anzeigen</summary>
2.000,00 − 200,00 (10 %) = **1.800,00** Zieleinkaufspreis. Davon 3 % Skonto = 54,00 →
**1.746,00** Bareinkaufspreis. Plus 50,00 Fracht = **1.796,00 EUR Bezugspreis.**
⚠️ Skonto von 1.800,00, nicht von 2.000,00.
</details>

**5. „3 % Skonto in 10 Tagen, 30 Tage netto." Lohnt sich der Skontoabzug, wenn der Kontokorrentkredit (Überziehung des Geschäftskontos) 9 % kostet?**

<details>
<summary>Lösung anzeigen</summary>
3 ÷ 97 × 360 ÷ 20 × 100 = **55,7 % p. a.** Der Skontoverzicht ist dramatisch teurer als der Kredit zu
9 % → **Skonto ziehen, notfalls den Kredit dafür nutzen.**
</details>

---

## 2.2 Zielgruppengerechte Bedarfsanalyse durchführen können

**Einordnung:** Fragenkomplex 02, Taxonomiestufe Analyse. Kernkompetenz für präzise Kundenberatung und Lösungsdesign.

⚠️ **WARUM DIE ANFRAGEPHASE ÜBER DIE WERTSCHÖPFUNG ENTSCHEIDET.** Die Bedarfserhebung legt fest,
welche Leistung angeboten und später erbracht wird — **jeder Fehler hier wirkt auf alle folgenden
Schritte.** Wird der Bedarf zu knapp erfasst, entstehen im Projekt **Nacharbeit** und zusätzlich
zugekaufte **Vorleistungen**, die im Angebotspreis nicht enthalten sind; die Wertschöpfung sinkt.
Wird er zu großzügig erfasst, ist das Angebot zu teuer und der Auftrag geht verloren.

### Eigene Datenerhebung: Kundenbefragung

Primärdaten werden direkt beim Kunden erhoben — am häufigsten durch Befragung.

**Fragetypen:**

**Offene Fragen (Open Questions)**
- Antwortvorgaben: keine
- Vorteil: Nutzer kann frei antworten, kreative Lösungsansätze möglich
- Nachteil: Auswertung schwierig, zeitaufwändig
- Beispiel: „Welche Anforderungen haben Sie an einen neuen Büro-PC?"

**Geschlossene Fragen (Closed Questions)**
- Antwortvorgaben: ja/nein oder Multiple-Choice
- Vorteil: leicht auszuwerten, schnell zu beantworten
- Nachteil: kann wichtige Aspekte übersehen
- Beispiel: „Benötigen Sie eine hohe GPU-Leistung (ja/nein)?"

**Skalenfragen (Rating Scales)**
- Abstufung: z. B. 1–5 (Likert-Skala)
- Nutzung: Zufriedenheit, Wichtigkeit, Zustimmung messen
- Beispiel: „Wie wichtig ist Ihnen lange Akkulaufzeit (1=unwichtig … 5=sehr wichtig)?"

⚠️ **Typische Falle:** **Suggestivfragen** legen die Antwort schon in den Mund („Sie wollen doch sicher auch ein schnelleres Gerät?"). Sie verfälschen das Ergebnis und gehören nicht in eine Bedarfsanalyse.

**Zwei Arten, Daten zu erheben:**
- **Quantitativ:** Viele Teilnehmer beantworten dieselben geschlossenen Fragen, das Ergebnis lässt sich in Zahlen auswerten. Beispiel: Online-Fragebogen mit 1.000 Teilnehmern
- **Qualitativ:** Wenige Teilnehmer werden ausführlich befragt oder beobachtet, um Gründe und Wünsche zu verstehen. Beispiele: Interview mit Fachleuten, Gruppendiskussion (Fokusgruppe), Beobachtung am Arbeitsplatz

**Beispiel Befragungsleitfaden (Büroarbeitsplatz):**
1. Wie viele und welche Anwendungen nutzen Sie täglich? (offen)
2. Arbeiten Sie hauptsächlich mit Office, Design oder Programmierung? (Multiple-Choice)
3. Wie wichtig ist Mobilität (1–5)? (Skala)

### Auswertung vorhandener Daten

**Sekundärdaten:** bereits vorhandene Daten, die nur noch ausgewertet werden (z. B. aus früheren Projekten, Anforderungskataloge, Ticketdaten, Verkaufszahlen, Branchenstudien)

**Auswertung von Anforderungen an Büroarbeitsplätze:**
- Typische Anforderungen dokumentieren (z. B. „mind. 16 GB RAM", „Dual Monitor", „Videokonferenzen")
- Nach Häufigkeit ordnen (welche Anforderungen treten bei 80% der Benutzer auf?)
- Nach Kritikalität priorisieren (welche sind für Kernaufgaben essentiell?)

**Beispiel:**

| Anforderung | Häufigkeit | Kritikalität | Priorisierung |
|-------------|-----------|--------------|---------------|
| 2x 24" Monitor | 85% | hoch | 1 (Basis) |
| 16 GB RAM | 90% | hoch | 1 (Basis) |
| SSD 512 GB | 75% | mittel | 2 (Standard) |
| Dockingstation | 60% | mittel | 3 (Optional) |

### Typische IHK-Aufgabenstellungen

- Befragungsleitfaden entwerfen für ein Kundenszenario
- Offene vs. geschlossene Fragen szenariobezogen auswählen und begründen
- Daten aus Anforderungskatalog auswerten und Zielkonfiguration ableiten
- Häufigkeitsverteilung anhand Daten interpretieren

### Merksätze / Eselsbrücken

- **OGS:** **O**ffen (kreativ), **G**eschlossen (schnell), **S**kala (Nuancierung)
- **Primär = Neu erhoben; Sekundär = Schon vorhanden**

### Selbsttest

**1. Welcher Fragetyp ist am schnellsten auszuwerten, und warum?**

<details>
<summary>Lösung anzeigen</summary>
**Geschlossene Fragen** — feste Antwortkategorien ermöglichen automatische Auswertung und direkte Vergleichbarkeit. Offene Fragen erfordern manuelle Auswertung und Kategorisierung.
</details>

**2. Ein Kunde soll den aktuellen Arbeitsplatz bewerten. Welche Skala würde ich verwenden?**

<details>
<summary>Lösung anzeigen</summary>
**Skala von 1 bis 5 (Likert-Skala)** oder von 1 bis 10 — ermöglicht, Zufriedenheit oder Wichtigkeit abgestuft zu erfassen, nicht nur ja/nein.
</details>

**3. Aus früheren Projekten liegt eine Übersicht vor: „95% aller Büroarbeitsplätze haben einen 2. Monitor". Handelt es sich um Primär- oder Sekundärdaten?**

<details>
<summary>Lösung anzeigen</summary>
**Sekundärdaten** — bereits vorhandene, aus früheren Datensammlungen abgeleitete Informationen. Keine neue Befragung des aktuellen Kunden notwendig.
</details>

---

## 2.3 Zielgerichtete Methoden zur Kundenberatung kennen und beurteilen können

**Einordnung:** Fragenkomplex 02, Taxonomiestufe Verstehen/Anwendung. Professionelle Kommunikation ist Kern der Kundenberatung.

### Situationsgerechte Kundenkommunikation

Die Kommunikation muss an den Kontext angepasst werden:
- **Kommunikationskanal:** persönliches Gespräch, Telefon, E-Mail, Chat. Je weniger man vom anderen hört und sieht, desto leichter entstehen Missverständnisse
- **Gesprächskontext:** Erste Kontaktaufnahme, Problemlösung, Verkauf, Reklamation
- **Zielgruppe:** Technische vs. kaufmännische Entscheidungsträger, Expertise-Level

**Beispiel:** Neue Software soll erklärt werden
- **Techniker:** detaillierter Aufbau, Schnittstellen (APIs)
- **Geschäftsführung:** ROI (Return on Investment: Gewinn im Verhältnis zum eingesetzten Geld), Effizienzgewinne, Kosten
- **Endnutzer:** Bedienung, Schulung, Support

### Kommunikationsmodelle

#### Johari-Fenster — was ich von mir weiß und was die anderen sehen

Das Johari-Fenster kreuzt **zwei** Fragen: *Weiß ICH davon?* und *Wissen es die ANDEREN?* Daraus
entstehen vier Felder:

| | **mir bekannt** | **mir unbekannt** |
|---|---|---|
| **anderen bekannt** | **Öffentlich** (Arena) — was offen zutage liegt | **Blinder Fleck** — was alle sehen, nur ich nicht |
| **anderen unbekannt** | **Geheim** (Privatperson, Fassade) — was ich für mich behalte | **Unbekannt** — was noch niemand kennt |

⚠️ **Die Zuordnung hängt an den Signalwörtern, nicht am Gefühl.** „Ich war ehrlich überrascht,
als es angesprochen wurde" heißt **mir unbekannt**; „darüber habe ich mit niemandem gesprochen"
heißt **anderen unbekannt**. Beides zusammengelesen ergibt das Feld — deshalb ist eine
überraschende Rückmeldung aus dem Team der **blinde Fleck** und nicht das Geheime.
►► Nutzen im Beruf: **Rückmeldung verkleinert den blinden Fleck, eigenes Mitteilen das Geheime.**

#### 4-Ohren-Modell (Schulz von Thun) — Vier Seiten einer Nachricht

Jede Nachricht wird vom Empfänger auf vier Ebenen interpretiert:

| Ebene | Beschreibung | Filter des Empfängers |
|-------|-------------|----------------------|
| **Sachebene** (Content) | Die reinen Informationen, Fakten | „Was wird mir mitgeteilt?" |
| **Selbstoffenbarungsebene** (Self-Disclosure) | Was der Sender über sich selbst verrät | „Wer ist dieser Mensch, wie geht es ihm?" |
| **Beziehungsebene** (Relationship) | Wie der Sender zum Empfänger steht | „Wie schätzt mich der Sender? Respekt?" |
| **Appellebene** (Appeal/Request) | Was der Sender vom Empfänger möchte | „Was soll ich tun/denken/fühlen?" |

**Beispielsatz aus IT-Support:**

*„Ihre neue Firewall ist leider offline gegangen. Ich kümmere mich sofort darum!"*

1. **Sachebene:** Die Firewall ist ausgefallen; an der Behebung wird sofort gearbeitet
2. **Selbstoffenbarung:** Sender ist engagiert, zeigt Verantwortung
3. **Beziehung:** Sender signalisiert: „Du bist mir wichtig, ich kümmere mich um Dich"
4. **Appell:** „Vertrau mir, bleib ruhig, entspann dich"

**Missverständnisrisiko:** Wenn der Satz genervt gesagt wird (Tonfall), kann die Beziehungsebene negativ sein: „Der Techniker findet mich lästig."

#### Sender-Empfänger-Modell (Shannon & Weaver) — Informationsübertragung mit Störungen

\`\`\`
Sender → Nachricht → Kanal → Empfänger → Rückmeldung
         (codiert)    ↑       (decodiert)
                   Störquellen/Rauschen
\`\`\`

**Codieren** heißt: Der Sender fasst seinen Gedanken in Worte oder Zeichen. **Decodieren** heißt: Der Empfänger deutet sie.

**Störquellen (Noise):**
- **Technisch** (Übertragung): schlechte Telefonverbindung, E-Mail landet im Spam-Ordner
- **Semantisch** (Bedeutung): Fachbegriffe, die der Empfänger nicht versteht
- **Organisatorisch** (Ablauf): falscher Adressat

**Feedback (Rückkopplung):** Bestätigung, dass die Botschaft verstanden wurde. Im ursprünglichen Modell von Shannon und Weaver läuft die Nachricht nur in eine Richtung; die Rückmeldung im Schema oben ist eine spätere Ergänzung.
- Beispiel: Kunde wiederholt das Angebot in eigenen Worten → Sender erkennt Missverständnis früh

**Techniken des aktiven Zuhörens:**
- **Paraphrasieren:** das Gesagte in eigenen Worten wiederholen („Wenn ich Sie richtig verstehe, …")
- **Nachfragen:** gezielt eingrenzen („Wie oft passiert das, und auf welchen Rechnern?")
- **Empathie zeigen:** Verständnis für die Lage ausdrücken („Das ist ärgerlich, wenn die Arbeit stockt.")
- **Zusammenfassen:** am Ende die wichtigsten Punkte kurz nennen

**Aktives Zuhören im Konflikt (Deeskalation):**
- **Gefühl spiegeln** („Sie sind verärgert, weil …") und den Inhalt mit eigenen Worten wiederholen – das zeigt **Verständnis**, ohne dem Vorwurf zuzustimmen
- **Ich-Botschaft statt Schuldzuweisung:** „Ich möchte sicher sein, dass ich Sie richtig verstehe" statt „Sie haben sich unklar ausgedrückt"
- Erst danach zur Sache kommen; den Appell des Kunden („Machen Sie das heute noch") aufgreifen
- Die Störung liegt oft nicht im Übertragungskanal, sondern in der **Decodierung beim Empfänger**: Wer mit dem Beziehungsohr hört, versteht eine Sachaussage als Angriff

### Kundenbedarf ermitteln und Angebote unterbreiten

**Bedarfsermittlung:**
1. **Offene Fragen stellen** (nicht: „Brauchen Sie einen Monitor?", sondern: „Welche Arbeiten führen Sie täglich durch?")
2. **Aktiv zuhören** (Verständnisfragen stellen, Notizen machen)
3. **Bedarf priorisieren** (Musskriterien, Sollkriterien, Kannkriterien)

**Von der Anfrage zum Angebot, in dieser Reihenfolge:**
1. Anfrage aufnehmen, festhalten und den Eingang bestätigen
2. Bedarf erheben
3. Machbarkeit prüfen: eigene Kapazitäten und benötigte Fremdleistungen
4. Kalkulieren
5. Angebot schriftlich erstellen: Leistung, Preis, Lieferzeit, Bindefrist (bis wann das Angebot gilt)
6. Intern freigeben und versenden

**Angebote unterbreiten:**
- **Mehrere Alternativen anbieten** (Budget, Leistung, Service-Level)
- **Vorteilsorientiert erklären** (nicht Features, sondern Nutzen: nicht „CPU 8-Kern", sondern „schnelle parallele Verarbeitung = weniger Wartezeiten")
- **Schriftliche Bestätigung** (Angebotsdokument mit Konfiguration, Preis, Zahlungsbedingungen)

### Interpretation englischsprachiger Texte

Englische Fachbegriffe sind in IT-Datenblättern, Fehlermeldungen und Dokumentationen allgegenwärtig.

**Häufige Begriffe:**
- **Throughput:** Durchsatz (Datenrate in Bit/s)
- **Latency:** Latenz (Verzögerung in ms)
- **Bandwidth:** Bandbreite (verfügbare Kapazität)
- **SLA (Service Level Agreement):** Vereinbarung über Service-Qualität
- **Downtime:** Ausfallzeit

**Wortschatz nach Textsorten (EN → DE):**

| Textsorte | Englisch | Deutsch |
|---|---|---|
| Release Notes / Sicherheitsmeldung | vulnerability | Schwachstelle, Sicherheitslücke |
| | critical | kritisch (höchste der üblichen Einstufungen) |
| | strongly recommended | nachdrücklich empfohlen (nicht: abgeraten – das wäre „not recommended") |
| | fix(es) | behebt |
| | before installing / after the installation | vor der Installation / nach der Installation |
| | reboot | Neustart |
| Lieferung / Kaufmännisches | delayed by two weeks | um zwei Wochen verzögert (später als geplant) |
| | immediately | sofort |
| | invoice | Rechnung |
| | business days | Arbeitstage (Montag bis Freitag), Gegenteil: calendar days = Kalendertage |
| | within 4 weeks | innerhalb von 4 Wochen (spätestens) |
| Garantie / Rücksendung | warranty | Garantie, Gewährleistung |
| | parts and labor | Teile und Arbeit |
| | defect | Mangel, Defekt |
| | improper use | unsachgemäße Verwendung |
| | RMA (Return Merchandise Authorization) | Rücksendegenehmigung (RMA-Nummer vor der Rücksendung) |
| | refund | Erstattung |
| | borne by the customer | trägt der Kunde |
| SLA / Betrieb | 99.9 % uptime per calendar month | 99,9 % Verfügbarkeit je Kalendermonat |
| | Monday through Friday | Montag bis Freitag (einschließlich) |
| | excluded from this guarantee | von der Zusage ausgenommen (z. B. scheduled maintenance = geplante Wartung, force majeure = höhere Gewalt) |
| Datenblatt | throughput | Durchsatz, Leistung je Zeiteinheit |
| | operating temperature range | Betriebstemperaturbereich |
| | power consumption | Leistungsaufnahme (2.5 kW = 2,5 Kilowatt) |
| Sicherheitshinweise | **DANGER** | höchste Stufe: Wird die Gefahr nicht vermieden, führt sie zu Tod oder schwerer Verletzung |
| | **WARNING** | warnt vor Gefahren für Personen: schwere Verletzung oder Tod sind möglich |
| | **CAUTION** | warnt vor leichten bis mittelschweren Verletzungen |
| | **NOTICE** | warnt vor reinen Sachschäden |

**Pflicht, Rat oder Verbot** (kleine Wörter, große Wirkung):

| Englisch | Deutsch |
|---|---|
| must | muss (Pflicht) |
| **must not** | **darf nicht** (Verbot), nicht: „muss nicht" |
| should | soll, wird empfohlen |
| not required | nicht erforderlich |
| minimum requirements | Mindestanforderungen: Darunter sichert der Hersteller den Betrieb nicht zu |
| recommended | empfohlen: Damit läuft es gut, Pflicht ist es nicht |
| in writing | schriftlich |

**Falsche Freunde** (klingen deutsch, heißen aber etwas anderes):

| Englisch | bedeutet | nicht |
|---|---|---|
| actual | tatsächlich | aktuell (= current) |
| eventually | schließlich, nach einiger Zeit | eventuell (= possibly) |
| billion | Milliarde | Billion (= trillion) |
| sensitive | bei Daten: vertraulich, schutzbedürftig; bei Geräten: empfindlich | vernünftig (= sensible) |

⚠️ **Typische Falle bei Zahlen:** Punkt und Komma sind im Englischen vertauscht. „2,000 units" sind zweitausend Stück, „2.5 kW" sind zweieinhalb Kilowatt.

**Signalwörter für Bedingungen und Fristen:** *unless* (es sei denn), *no later than* (spätestens bis), *within* (innerhalb von), *before / after* (vor / nach), *only* (nur), *at least* (mindestens), *once* (sobald), *not … until* (erst wenn). Beispiel mit *unless*: „The contract renews unless cancelled in writing" heißt: Der Vertrag verlängert sich, **es sei denn**, er wird schriftlich gekündigt. Wer eine Frist oder Bedingung übersetzt, liest genau, **worauf** sie sich bezieht („immediately" in „notify you immediately once the shipment leaves" gilt für die Benachrichtigung, nicht für die Ankunft).

**Beispiel Fehlermeldung:**
*„Warning: Disk space low (< 5% free). Backup failed."*
→ Deutsch: Warnung, Festplatte fast voll (weniger als 5 % frei); Datensicherung fehlgeschlagen → **Sofortmaßnahme:** Speicherplatz freigeben, Backup wiederholen

### Typische IHK-Aufgabenstellungen

- 4-Ohren-Modell auf einen Kundensatz anwenden (alle vier Ebenen analysieren)
- Störquellen in einer Kommunikationskette identifizieren und Lösungsmaßnahmen vorschlagen
- Englische Fehlermeldung oder Datenblatt übersetzen und interpretieren
- Bedarfsermittlungsfragen formulieren (offen, situationsgerecht)

### Merksätze / Eselsbrücken

- **SSBA:** **S**achebene, **S**elbstoffenbarung, **B**eziehung, **A**ppell (4-Ohren-Modell)
- **Feedback = Missverständnisse früh erkennen**

### Selbsttest

**1. Ein Kunde sagt frustriert: „Der Support antwortet immer nach 48 Stunden!" Analysiere diese Aussage nach dem 4-Ohren-Modell.**

<details>
<summary>Lösung anzeigen</summary>
- **Sachebene:** Support hat 48-Stunden-Reaktionszeit
- **Selbstoffenbarung:** Kunde ist frustriert, hat Erwartungen nicht erfüllt gesehen
- **Beziehung:** Kunde signalisiert: „Ihr nehmt mich nicht ernst" / Vertrauensmangel
- **Appell:** „Verbessert den Support, erhöht die Priorität meiner Anfragen"
</details>

**2. Nenne zwei mögliche Störquellen im Sender-Empfänger-Modell beim Telefonat zwischen Systemintegrator und Kunden.**

<details>
<summary>Lösung anzeigen</summary>
1. **Technisch:** Telefonverbindung ist schlecht, Hintergrundgeräusche (Büro, Baustelle)
2. **Semantisch:** Systemintegrator nutzt Fachbegriffe (VLAN, QoS), die Kundenseite nicht versteht
</details>

**3. Übersetze folgende Zeile aus einem Datenblatt: „Max throughput: 1 Gbps, latency < 5ms"**

<details>
<summary>Lösung anzeigen</summary>
Maximaler Durchsatz: 1 Gigabit pro Sekunde, Verzögerung unter 5 Millisekunden. → Geeignet für Video-Streaming und VoIP (echtzeitkritische Anwendungen).
</details>

---

## 2.4 Informationen aufbereiten und präsentieren sowie Quellen auswerten können

**Einordnung:** Fragenkomplex 02, Taxonomiestufe Verstehen/Anwendung. Medienkompetenz und Quellenvertrauen sind für professionelle IT-Beratung essentiell.

### Technische und kaufmännische Texte in deutscher und englischer Sprache

**Technische Texte (z. B. Datenblätter, Fehlerprotokolle)**
- Merkmal: präzise, fachlich, Abkürzungen, formale Struktur
- Ziel: exakte Spezifikationen vermitteln
- Beispiel: „CPU: Intel Xeon Platinum 8490H, 60 Cores, 1.9 GHz, TDP 350W" (60 Rechenkerne, Grundtakt 1,9 GHz, Wärmeabgabe bei Dauerlast, für die die Kühlung ausgelegt sein muss, 350 Watt)
- Zielgruppe: Techniker, IT-Administratoren

**Kaufmännische Texte (z. B. Angebote, Kostenvoranschläge, Verträge)**
- Merkmal: rechtlich präzise, oft verbindlich (Vertrag ja, Angebot in der Regel, Kostenvoranschlag im Regelfall nicht), Preise/Konditionen, Klauseln
- Ziel: Vereinbarungen festhalten
- Beispiel: „Lieferfrist: 14 Tage ab Auftragsbestätigung, Zahlungsbedingungen: 30 Tage netto, 2% Skonto bei Zahlung innerhalb von 10 Tagen"
- Zielgruppe: Einkauf, Geschäftsführung, Vertragspartner

**Übersetzungskompetenz:**
- **Englisch → Deutsch:** Fachbegriffe korrekt lokalisieren (nicht wörtlich, sondern sinngemäß)
- **Deutsch → Englisch:** Präzision wahren (z. B. der Unterschied zwischen „Anforderung" = requirement und „Wunsch" = nice-to-have)

### Präsentation und Medienkompetenz

**Aufbau einer Präsentation:**

1. **Deckblatt/Titel:** Thema, Datum, Ansprechpartner
2. **Agenda/Inhaltsverzeichnis:** Übersicht für Zuhörer
3. **Problemdarstellung:** Kontext, Ausgangslage des Kunden
4. **Lösungsvorschlag:** Technische und wirtschaftliche Lösung
5. **Handlungsoptionen:** 2–3 Alternativen (Budget, Funktionalität)
6. **Nächste Schritte / Call-to-Action:** Was passiert jetzt?
7. **Anhang / Fragen:** Detaildaten, technische Spezifikationen, Kontakt

**Zielgruppenorientierung:**

| Zielgruppe | Fokus | Sprache | Zeit |
|-----------|-------|--------|------|
| Geschäftsführung | ROI, Kostenersparnis, Risiken | Wirtschaftlich, knapp | 15 min |
| IT-Team | Technologie, Integration, Wartbarkeit | Fachlich, detailliert | 45 min |
| Endnutzer | Bedienung, Support, Schulung | verständlich, praktisch | 30 min |

**Medienkompetenz (Folien, Grafiken):**
- **Textmenge:** max. 5–7 Zeilen pro Folie (keine Fließtexte)
- **Visualisierung:** Diagramme statt Tabellen (schneller zu erfassen)
- **Farben/Design:** einheitlich, im Erscheinungsbild der Firma (*Corporate Design*), hoher Kontrast zwischen Text und Hintergrund
- **Schrift:** so groß, dass auch die letzte Reihe sie lesen kann
- **Ein Gedanke je Folie:** Das Publikum kann nicht gleichzeitig viel lesen und zuhören
- **Grafiken:** scharf, nicht verpixelt
- **Quellen angeben:** Fremde Texte und Bilder sind urheberrechtlich geschützt, und nur mit Quelle lässt sich eine Aussage nachprüfen. Zur Quellenangabe gehören Urheber, Titel, Fundstelle und bei Internetseiten das Abrufdatum. Sie ersetzt keine Erlaubnis, wenn für ein Bild eine Lizenz nötig ist

### Bewertung von Quellen: Seriosität, Aktualität, Urheber

**Seriosität (Reliability):**
- **Quelle:** Hersteller-Website, wissenschaftliche Publikation, Wikipedia, Blog?
- **Autor:** Qualifikation, Vertrauenswürdigkeit (Hersteller > unbekannter Blogger)
- **Reputation:** Bekanntes Fachmagazin vs. anonyme Seite

**Kriterium:** Für technische Daten ist das Datenblatt des Herstellers die verlässlichste Quelle; anonyme Tipps im Forum sind es am wenigsten.

⚠️ **Typische Falle:** Für Werturteile („das beste Gerät am Markt") gilt das nicht. Der Hersteller will verkaufen; dafür eine unabhängige Quelle nehmen, z. B. einen Testbericht.

**Aktualität (Currency):**
- **Veröffentlichungsdatum:** Ist es noch relevant? (Technologie ändert sich schnell)
- **Update-Frequenz:** Wird die Seite gepflegt?
- **Gültigkeit:** Softwareversionen, Standards (z. B. DSGVO (Datenschutz-Grundverordnung, seit 2018) vs. veraltete Datenschutz-Ratgeber)

**Kriterium:** Ein Datenblatt aus dem laufenden oder vergangenen Jahr ist aktuell; ein Windows-XP-Guide aus der Zeit vor dem Support-Ende ist veraltet. ⚠️ **Feste Jahreszahlen taugen als Maßstab nicht** — sie altern mit. Gefragt ist der **Abstand zum heutigen Tag** und die Frage, ob sich die Sache seither geändert hat.

**Urheber (Authority):**
- **Impressum / Kontaktangaben:** Ist erkennbar, wer die Seite verantwortet?
- **Qualifikationen:** Zertifizierungen, Branchenerfahrung
- **Interessenskonflikte:** Verkauft der Autor selbst das Produkt? (Bias)

**Beispiel Bewertung: Vergleich zwei Quellen für „sichere Passwortrichtlinie"**

| Kriterium | Quelle A: bsi.bund.de (Bundesamt für Sicherheit in der Informationstechnik) | Quelle B: RandomBlog.net (anonym) |
|-----------|---------------------------------------------|----------------------------------|
| Seriosität | Sehr hoch (Behörde) | Sehr niedrig (anonym, Hobby) |
| Aktualität | im laufenden Jahr aktualisiert | letztes Update vor drei Jahren |
| Urheber | Fachleute einer Bundesbehörde | Unbekannt |
| **Eignung für Kundenberatung** | **Empfohlen** | **Nicht empfohlen** |

### Typische IHK-Aufgabenstellungen

- Englisches Datenblatt übersetzen und technische Spezifikationen extrahieren
- Präsentation für ein Kundenszenario konzeptionieren (Aufbau, Zielgruppe, Timing)
- Quellen bewerten nach Seriosität, Aktualität, Urheber-Kriterien
- Kaufmännische Vertragstexte interpretieren (Zahlungsbedingungen, Lieferfrist)

### Merksätze / Eselsbrücken

- **SAU-Kriterien:** **S**eriosität (Quelle?), **A**ktualität (Datum?), **U**rheber (Wer schreibt?)
- **Bei technischen Daten:** **Hersteller-Datenblatt > Magazin > Forum > Anonyme Blogs**

### Selbsttest

**1. Ein Kunde fragt nach Datensicherheit. Du findest zwei Quellen: (A) ein Ratgeber der Stiftung Warentest, drei Jahre alt, (B) ein Sicherheits-Blog eines bekannten Hackers, im letzten Jahr erschienen. Welche wählst Du für die Kundenberatung und warum?**

<details>
<summary>Lösung anzeigen</summary>
**(A) Stiftung Warentest** — unabhängige, vertrauenswürdige Quelle mit hohem Ruf. Der Blog ist zwar aktueller, aber Hacker könnten wirtschaftliche Interessen haben (eigene Security-Tools verkaufen). 
⚠️ Drei Jahre sind bei Sicherheitsthemen lang. Vor der Beratung prüfen, ob die Aussagen noch gelten, am besten auf der aktuellen Seite des BSI.
</details>

**2. Nenne zwei Unterschiede zwischen einem technischen Datenblatt und einem Kostenvoranschlag.**

<details>
<summary>Lösung anzeigen</summary>
1. **Datenblatt:** informativ, spezifiziert Technik, nicht rechtlich verbindlich | **Kostenvoranschlag** (Gesetz: Kostenanschlag): Berechnung der voraussichtlichen Kosten eines konkreten Auftrags, im Regelfall ohne Gewähr für die Richtigkeit, also kein Festpreis. Ist eine wesentliche Überschreitung zu erwarten, muss der Unternehmer sie unverzüglich anzeigen; der Kunde kann dann kündigen (§ 649 BGB). Im Zweifel ist er nicht zu vergüten (§ 632 Abs. 3 BGB). Anders das **Angebot:** daran ist man gebunden, wenn die Bindung nicht ausgeschlossen ist (§ 145 BGB)
2. **Zielgruppe:** Datenblatt für Techniker | Kostenvoranschlag für Einkauf/Geschäftsführung
</details>

**3. Ein Datenblatt einer Software stammt von 2019. Kann ich es noch für Kundenberatung nutzen?**

<details>
<summary>Lösung anzeigen</summary>
**Nur mit Vorsicht** — Softwareversionen, Schnittstellen (APIs) und Sicherheitsstandards ändern sich schnell. Vor einer Empfehlung: aktuelle Version/Dokumentation vom Hersteller einholen. Gerade bei Sicherheitsthemen ist veraltete Dokumentation problematisch.
</details>

---

## 2.5 Marketingaktivitäten unterstützen können

**Einordnung:** Fragenkomplex 02, Taxonomiestufe Anwendung/Analyse. Die Nutzwertanalyse ist eine der häufigsten Rechenaufgaben in IHK-Prüfungen.

### Nutzwertanalyse (Scoring-Modell / Scoring Matrix)

**Definition:** Strukturiertes Verfahren zur Bewertung mehrerer Alternativen nach definierten Kriterien. Es macht Entscheidungen nachvollziehbar. Gewichte und Punkte bleiben aber Einschätzungen, deshalb werden sie begründet.

**Schritte:**

1. **Alternativen/Angebote definieren:** mind. 2, üblich 3–4
2. **Bewertungskriterien festlegen:** z. B. Preis, Leistung, Service, Lieferzeit (4–5 Kriterien)
3. **Gewichtung festlegen:** wie wichtig ist jedes Kriterium? In Prozent mit der Summe 100 %, manchmal auch in ganzen Zahlen (z. B. 4, 3, 2, 1)
4. **Punkte vergeben:** jede Alternative pro Kriterium bewerten (1–10 Punkte)
5. **Gewichtete Summen berechnen:** Punkte × Gewichtung = Wertzahl
   ⚠️ Diese Wertzahl heißt **Teilnutzwert**: die gewichtete Bewertung **eines** Kriteriums für
   **eine** Alternative (Beispiel: Server A, Kriterium Preis: 8 Punkte × 0,30 = **2,4**).
6. **Gesamtpunktzahl summieren:** welche Alternative hat höchste Summe?
   ⚠️ Diese Summe aller Teilnutzwerte einer Alternative heißt **Gesamtnutzwert**.
   ►► **Ohne Gewichtung wären alle Kriterien gleich wichtig** — dann entschiede die Zahl der
   Kriterien statt ihrer Bedeutung. Die Gewichtung bildet ab, worauf es dem Kunden ankommt.
7. **Entscheidung treffen:** beste Alternative wählen

⚠️ **Typische Fallen bei der Nutzwertanalyse:**
- **Punkte und Preis verwechseln:** Viele Punkte heißen „gut". Das **billigste** Angebot bekommt beim Preis also die **meisten** Punkte.
- **Prozent nicht umrechnen:** 35 % sind 0,35. Also 8 × 0,35 = 2,8 und nicht 280.
- **Gewichte nicht prüfen:** Prozentgewichte müssen zusammen 100 % ergeben.

**VOLLSTÄNDIGES RECHENBEISPIEL: IT-Systemintegrator muss Monitoring-Software wählen**

**Ausgangslage:** Drei Angebote erhalten, folgende Kriterien wichtig:
- Preis (35% Gewicht)
- Benutzerfreundlichkeit (25%)
- Support-Qualität (25%)
- Integrationsfähigkeit mit bestehenden Systemen (15%)

**Bewertungstabelle:**

| Kriterium | Gewicht | Angebot A (Punkte) | A gewichtet | Angebot B (Punkte) | B gewichtet | Angebot C (Punkte) | C gewichtet |
|-----------|---------|-------------------|-------------|-------------------|-------------|-------------------|-------------|
| Preis | 35% | 8 | 2,8 | 6 | 2,1 | 9 | 3,15 |
| Benutzerfreundlichkeit | 25% | 7 | 1,75 | 9 | 2,25 | 6 | 1,5 |
| Support-Qualität | 25% | 6 | 1,5 | 8 | 2,0 | 7 | 1,75 |
| Integrationsfähigkeit | 15% | 9 | 1,35 | 7 | 1,05 | 8 | 1,2 |
| **GESAMTPUNKTE** | **100%** | — | **7,4** | — | **7,4** | — | **7,6** |

**Entscheidung:** **Angebot C gewinnt mit 7,6 Punkten.** Knapp vor Angebot A und B.

**Interpretation:**
- Angebot C hat den höchsten Gesamtnutzwert, obwohl es beim Support nicht vorn liegt
- Angebot A: beste Integrationsfähigkeit, aber teurer als C (8 statt 9 Punkte beim Preis)
- Angebot B: beste Benutzerfreundlichkeit, aber insgesamt nicht das beste Verhältnis

**Knappes Ergebnis: Sensitivitätsanalyse.** Liegen die Gesamtpunkte nah beieinander, verschiebt man die Gewichtung um einige Prozentpunkte und prüft, ob das Ergebnis kippt. Kippt es, ist die Entscheidung nicht robust: kritische Gewichtungen noch einmal mit dem Auftraggeber klären (ggf. neu verhandeln). Beispiel: Steigt „Preis" von 35 % auf 40 % und sinkt „Support" von 25 % auf 20 %, bleibt C vorn (7,7 gegen 7,5 und 7,3). Wird dagegen „Preis" auf 25 % gesenkt und „Support" auf 35 % erhöht, gewinnt B (7,6 gegen 7,4 und 7,2); bei 30 % / 30 % liegen B und C gleichauf (je 7,5) – die Entscheidung hängt dann an der Gewichtung.

### Vertriebsformen

**Direkter Vertrieb (Direct Sales / Direct Distribution)**
- **Definition:** Hersteller verkauft direkt an Endkunde, ohne Zwischenhändler
- **Vorteil:** hohe Gewinnmarge, direkte Kundenbeziehung, schnelle Feedbackschleifen, Markenkontrolle
- **Nachteil:** hohe Vertriebskosten (Verkäufer, Außendienste), breite Marktabdeckung teuer
- **IT-Beispiel:** Microsoft verkauft direkt an Unternehmen; Apple-Stores (direkter Einzelhandel)

**Indirekter Vertrieb (Indirect Sales / Channel Distribution)**
- **Definition:** Hersteller nutzt Handelspartner, z. B. Großhändler (Distributoren) und Wiederverkäufer (Reseller)
- **Vorteil:** niedrigere Vertriebskosten, breite Marktabdeckung, Partner kennt lokale Kunden
- **Nachteil:** geringere Gewinnmarge, geringere Kontrolle über Kundenbeziehung, Abhängigkeit von Partnern
- **IT-Beispiel:** HP verkauft über Distributoren, Fachhändler und Systemhäuser

**Hybridansatz (Multi-Channel):**
- Kombination aus direktem und indirektem Vertrieb
- Beispiel: Software als Mietangebot im Netz (SaaS, *Software as a Service*, direkt) + lokale Implementierungs-Partner (indirekt)
- **Kanalkonflikt:** Verkauft der Hersteller zusätzlich selbst online, verdient der Distributor weniger an derselben Ware – Partner fürchten dann den eigenen Hersteller als Wettbewerber

**Vertriebskette (indirekter Vertrieb):** Hersteller → **Distributor** (Großhändler: Logistik und hohes Volumen bei kleiner Gewinnmarge je Stück) → **Systemintegrator / Systemhaus** (Beratung, Lösung, Integration, Service; höhere Marge für seine Leistung) → Endkunde. Die „niedrigere Marge" in der Vergleichstabelle ist die des **Herstellers** gegenüber dem Direktvertrieb; die Margen der Händler in der Kette sind davon getrennt zu betrachten.

**Vergleichstabelle:**

| Aspekt | Direkter Vertrieb | Indirekter Vertrieb |
|--------|------------------|---------------------|
| Gewinnmarge | Höher (keine Mittler) | Niedriger (Partner-Marge) |
| Marktabdeckung | Intensiv in Kernmärkten | Flächendeckend, schneller |
| Kundenbeziehung | Eng, direkt | Vermittelt durch Partner |
| Vertriebskosten | Hoch (Eigenpersonal) | Niedriger (Partner trägt mit) |

### Typische IHK-Aufgabenstellungen

- Nutzwertanalyse mit 3 Angeboten, 4 Kriterien, Gewichtung durchführen und Entscheidung begründen
- Zwei Alternativen bewerten: welche Gewichtung führt zu anderer Entscheidung?
- Direkten vs. indirekten Vertrieb für ein Produktszenario vergleichen und Vor-/Nachteile nennen

### Merksätze / Eselsbrücken

- **NUTZWERT:** **N**utzen und **W**ert systematisch erfassen → **Alternative mit höchster Gesamtpunktzahl gewinnt**
- **Direkt = Hersteller ↔ Kunde; Indirekt = Hersteller → Partner → Kunde**

### Selbsttest

**1. In einer Nutzwertanalyse haben zwei Alternativen die gleiche Gesamtpunktzahl. Wie würde ich in der Praxis entscheiden?**

<details>
<summary>Lösung anzeigen</summary>
1. **Einzelne Kriterien priorisieren:** z. B. wenn Preis kritisch ist, Angebot mit besserem Preis-Subkriterium wählen
2. **Risikobewertung:** welche Alternative hat weniger Ausfallrisiko/bessere Referenzen?
3. **Langzeitkosten (TCO):** welche spart über 5 Jahre mehr?
4. **Verhandlung:** mit Favorit neu verhandeln, Rabatt oder bessere Konditionen erzielen
</details>

**2. Ein Softwarehersteller erwägt: Eigenes Sales-Team aufbauen (direkt) oder über regionale Systemintegratoren (indirekt). Nenne zwei Vor- und zwei Nachteile des direkten Vertriebs.**

<details>
<summary>Lösung anzeigen</summary>
**Vorteile:**
1. Höhere Gewinnmarge pro Verkauf (keine Partner-Marge zu zahlen)
2. Volle Kontrolle über Kundenbeziehung, schnelleres Feedback

**Nachteile:**
1. Hohe Fixkosten (Verkäufer, Schulung, Büros in mehreren Regionen)
2. Langsamere und geringere Marktabdeckung (mit eigenem Vertriebsteam kann man nicht überall präsent sein)
</details>

**3. Bei der Nutzwertanalyse für einen neuen Webserver erhält Angebot A bei „Preis" 9 Punkte, Angebot B 6 Punkte. Gewichtung: 40%. Wie groß ist der Unterschied in der Bewertung für dieses Kriterium?**

<details>
<summary>Lösung anzeigen</summary>
A: 9 × 0,4 = 3,6 | B: 6 × 0,4 = 2,4 | Differenz: 3,6 – 2,4 = **1,2 Punkte**
</details>

---

## Zusammenfassung

Dieses Modul vermittelt die Fähigkeiten für professionelle Kundenberatung in der IT-Systemintegration:
- **2.1:** Marktanalyse (Marktformen, Zielgruppen, Angebotsbewertung)
- **2.2:** Bedarfsermittlung durch Befragung und Datenauswertung
- **2.3:** Professionelle Kommunikation (4-Ohren-Modell, Sender-Empfänger, Englischkompetenz)
- **2.4:** Informationsaufbereitung und Medienkompetenz
- **2.5:** Entscheidungsunterstützung durch Nutzwertanalyse und Vertriebskanäle

**Prüfungsfokus:** Nutzwertanalyse ist die wichtigste Rechenaufgabe. 4-Ohren-Modell häufig als Fallanalyse.
`,"03":`# Modul 03 – IT-Systeme, Hardware, Wirtschaftlichkeit

**Fragenkomplex:** IHK-Prüfungskatalog 2. Auflage 2024, Fragenkomplex 03  
**Lernfelder:** 2 und 3  
**Prüfungsteil:** AP1 (Abschlussprüfung Teil 1)  
**Handlungsanforderungen laut Katalog:** kennen, unterscheiden, identifizieren, zuordnen, bestimmen, analysieren, beurteilen

## Modulübersicht

Dieses Modul behandelt die Kompetenz, marktgängige IT-Systeme und kundenspezifische Lösungen beurteilen zu können. Im Fokus stehen funktionale, ökonomische und ökologische Aspekte von Hardware und Software, die Identifikation von Einsatzbereichen, die Analyse von Leistungsfähigkeit und Energieeffizienz sowie die Beurteilung der Wirtschaftlichkeit. Absolute Tabus: RAID und SQL gehören zu AP2, nicht AP1.

### Inhaltsverzeichnis
1. [3.1 Marktgängige IT-Systeme kennen, unterscheiden und beurteilen](#31-marktgängige-it-systeme)
2. [3.2 Typische IT-Systeme und Einsatzbereiche identifizieren](#32-typische-it-systeme-und-einsatzbereiche)
3. [3.3 Leistungsfähigkeit und Energieeffizienz bestimmen und analysieren](#33-leistungsfähigkeit-und-energieeffizienz)
4. [3.4 Wirtschaftlichkeit von IT-Systemen beurteilen](#34-wirtschaftlichkeit-von-it-systemen)

---

## 3.1 Marktgängige IT-Systeme kennen, unterscheiden und beurteilen {#31-marktgängige-it-systeme}

**Einordnung:** Dies ist eine zentrale Kompetenz des Fragenkomplexes 03 (Taxonomiestufen 2–3). Die Fähigkeit, Hard- und Software nach funktionalen, ökonomischen und ökologischen Kriterien zu bewerten, ist Grundlage für alle weiteren Module und der Kundenberatung.

### Beurteilungskriterien für IT-Systeme

| Kriterium | Aspekt | Beispiele |
|-----------|--------|----------|
| **Funktional** | Erfüllung von Anforderungen | Leistung, Kompatibilität (passt zu Vorhandenem), Skalierbarkeit (wächst mit) |
| **Ökonomisch** | Kosteneffizienz | Anschaffungs- und Betriebskosten, ROI (Kapitalrendite, siehe 3.4) |
| **Ökologisch** | Umweltverträglichkeit | Energieverbrauch, Recyclingfähigkeit, Emissionen |

### Hardwareprodukte

**CPU (Central Processing Unit – Zentralprozessor)**  
Die CPU ist die **zentrale Recheneinheit** eines Computers. Sie besteht nach von Neumann aus **Rechenwerk** (ALU – rechnet und vergleicht) und **Steuerwerk** (holt Befehle, entschlüsselt sie, steuert den Ablauf). ⚠️ **Das Rechenwerk ist ein Teil der CPU, nicht ihr Synonym.** Beurteilungskriterien: Taktfrequenz (GHz), Anzahl Kerne und Threads, Cache-Größe, Leistungsaufnahme (W), Architektur (x86 in den meisten PCs, ARM in Smartphones und vielen sparsamen Geräten), Wärmeleistung (TDP – Thermal Design Power: Wärme in Watt, die der Kühler abführen muss). Kerne, Threads und Cache erklärt Abschnitt 3.3.

**Motherboard (Hauptplatine)**  
Verbindet alle Komponenten und verwaltet Datenfluss sowie Stromversorgung. Wichtig: Chipsatz (verbindet die CPU mit USB, SATA und weiteren Anschlüssen), Steckplätze (CPU-Sockel, RAM-Steckplätze, **PCIe** für Grafik- und Erweiterungskarten), BIOS/UEFI-Funktionen, Erweiterbarkeit.

⚠️ **Typische Falle:** CPU und RAM müssen zum Mainboard passen. Sockel und RAM-Typ (DDR4 oder DDR5) vor dem Kauf prüfen.

**Speicher (RAM – Random Access Memory)**  
Arbeitsspeicher für aktive Daten und Programme. Er ist **flüchtig**: Ohne Strom ist der Inhalt weg. Beurteilung nach: Kapazität (GB), Typ (DDR4/DDR5), Geschwindigkeit (in MT/s = Millionen Übertragungen pro Sekunde, im Handel oft als „MHz“ angegeben), Latenz (Wartezeit, bis die ersten Daten kommen), ECC (Error Correcting Code – erkennt und korrigiert einzelne Bitfehler, wichtig für Server).

**Datenspeicher**  
- **SSD (Solid State Drive):** Speichert Daten ohne bewegliche Teile, sehr schnell (viele IOPS = Lese- und Schreibvorgänge pro Sekunde, hoher Durchsatz in MB/s), geringerer Stromverbrauch, teurer pro GB als HDD.
- **HDD (Hard Disk Drive):** Magnetische Speicherung, langsamer aber kapazitätsreich und kostengünstig. Beurteilung: Umdrehungen (U/min), Zugriffszeit (ms), MTBF (Mean Time Between Failures – mittlere Zeit zwischen zwei Ausfällen).

**Netzteile (Power Supply Unit – PSU)**  
Wandelt Wechselstrom in Gleichstrom um. Beurteilung: Nennleistung (Watt), Wirkungsgrad (η, sprich „eta“, in %), Effizienzsiegel (80 PLUS), abnehmbare Kabel (modular), Redundanz (zweites Netzteil) bei Servern.

**Grafikkarte (GPU – Graphics Processing Unit)**  
Verarbeitet grafische Daten und entlastet die CPU. Wichtig: Kapazität des **VRAM** (Video-RAM, eigener Speicher der Grafikkarte, in GB), Schnittstellen (DisplayPort, HDMI), Leistungsaufnahme (W), bei Spielen und CAD (Konstruktion am Rechner) auch die Speicherbandbreite (GB/s).

**Peripheriegeräte**  
Drucker, Scanner, Tastaturen, Maus: Beurteilung nach Zuverlässigkeit, Kompatibilität, Ergonomie, Verfügbarkeit von Treibern und Wartungsteilen.

**Schnittstellen (Anschlüsse)**

| Anschluss | Wofür |
|---|---|
| **USB-C** | Steckerform für Daten, Bild und Laden |
| **HDMI** | Bild und Ton, z. B. Fernseher, Beamer, Monitor |
| **DisplayPort** | Bild und Ton mit hoher Auflösung, z. B. Monitore am Arbeitsplatz |
| **RJ45** | Netzwerkkabel (Ethernet) |
| **Thunderbolt** | sehr schnelle Verbindung (40 Gbit/s und mehr) über den USB-C-Stecker, z. B. für Docks |

⚠️ **Typische Falle:** USB-C ist nur die **Form des Steckers**, keine Geschwindigkeit. Auch „USB4“ allein sagt wenig: Bei
Notebooks sind nur 20 Gbit/s Pflicht, 40 Gbit/s und mehr sind freiwillig. Ins Datenblatt schauen.

**Mehrere Monitore anschließen (Daisy Chaining)**

Beim **Daisy Chaining** hängen Monitore in einer Reihe: Notebook → Monitor 1 → Monitor 2. Das Kabel vom Notebook steckt in Monitor 1 bei **DP IN** (DisplayPort-Eingang), das Kabel zu Monitor 2 bei **DP OUT** (DisplayPort-Ausgang).

- **Voraussetzungen:** Monitor 1 hat einen DisplayPort-Ausgang und reicht mehrere Bildsignale weiter. Grafikkarte und Betriebssystem des Notebooks senden mehrere Bildsignale über einen Anschluss, bei DisplayPort heißt das **MST** (Multi-Stream Transport). Manchmal schaltet man MST am Monitor erst im Menü ein.
- **Vorteil:** Am Notebook steckt nur ein Kabel, ein Bildausgang genügt.
- **Nachteil:** Ohne Monitor 1 bekommt auch Monitor 2 kein Bild, und alle teilen sich die Datenrate des Anschlusses.

**Reicht die Datenrate?** Bilddaten = Bildpunkte · Bit je Bildpunkt · Bilder pro Sekunde, dazu ein Zuschlag für Steuersignale. Beispiel mit 10 % Zuschlag: 1.920 · 1.080 · 24 · 60 = 2.985.984.000 Bit/s ≈ 2,99 Gbit/s, mit Zuschlag ≈ 3,28 Gbit/s je Monitor. Drei solche Monitore brauchen rund 9,9 Gbit/s.

**Sensoren und Aktoren**  
IoT-Geräte (Internet of Things), Bewegungsmelder, Temperaturfühler: Wichtig ist die Kommunikationsfähigkeit (Bluetooth, Zigbee, LoRaWAN), Messgenauigkeit, Batterielaufzeit. Ein **Sensor** erfasst eine physikalische Größe (z. B. Temperatur, Bewegung, Feuchte) und meldet sie als Messwert; ein **Aktor** setzt ein Steuersignal in eine Handlung um (z. B. Relais, Stellmotor, Lüfter, Türöffner).

**Netzwerkkomponenten**
- **WLAN-Router:** verbindet das Heim- oder Büronetz mit dem Internet und spannt zugleich ein WLAN auf (Router und Access Point in einem Gerät). Beurteilung: Frequenzband (2,4 GHz, 5 GHz, 6 GHz), Datenrate (Standard), Reichweite, QoS (Quality of Service – wichtige Daten wie Telefonie bekommen Vorrang).
- **Switch (Netzwerk-Switch):** Verbindet Geräte in LAN, leitet Frames nach MAC-Adresse weiter. Wichtig: Anzahl Ports, Durchsatz (Gbit/s), VLAN-Unterstützung, PoE (Power over Ethernet – Strom über das Netzwerkkabel, z. B. für Access Points und IP-Telefone). **PoE-Stufen:** 802.3af 15,4 W am Port / 12,95 W am Gerät · 802.3at (PoE+) 30 / 25,5 W · 802.3bt bis 90 / 71,3 W; ausgelegt wird nach dem Wert am Gerät.
- **Gateway:** Übergang zwischen Netzen (im Alltag der Router, im engeren Sinn ein Gerät, das Protokollwelten umsetzt, siehe 3.2). Beurteilung: Durchsatzfähigkeit, VPN-Funktionen, Firewall-Leistung, Redundanz.
- **Access Point (AP):** Funkzugangspunkt, verbindet WLAN-Geräte mit dem kabelgebundenen Netz. Wichtig: Standard (802.11n/ac/ax/be), Antennenkonfiguration, PoE-Verfügbarkeit.

### Serverraum und 19-Zoll-Rack

Server, Switches und Speicher stehen nicht auf Tischen, sondern in einem **19-Zoll-Rack**
(Serverschrank). Die Bezeichnung stammt von der Einbaubreite der Frontblenden.

**Die Höheneinheit (HE, englisch U):** Die Bauhöhe wird in **Höheneinheiten** gemessen.
**1 HE = 44,45 mm** (Standard IEC 60297). Ein Rack mit 42 HE bietet also gut 1,86 m nutzbare
Einbauhöhe.

⚠️ **Rechenaufgaben dazu sind reine Subtraktion:** belegte HE addieren, von der nutzbaren Höhe
abziehen. Ein Patchpanel mit 2 HE, zwei Switches mit je 1 HE, ein Server mit 4 HE und eine USV
mit 3 HE belegen 11 HE — in einem 42-HE-Schrank bleiben **31 HE** frei.

**Typische Einbaureihenfolge von oben nach unten:**

| Position | Komponente | Warum dort |
|---|---|---|
| oben | **Patchpanel** | Kabelmanagement, kurze Wege zu den Switches |
| | **Switch** | direkt unter dem Patchpanel |
| | **Server** | Mitte |
| unten | **USV** | ⚠️ **schwerste Komponente nach unten — Kippsicherheit** |

**Was ein Serverraum zusätzlich braucht:**

- **USV (unterbrechungsfreie Stromversorgung)** — überbrückt Stromausfälle und fährt die Systeme
  kontrolliert herunter. ⚠️ **Nicht mit einem Notstromaggregat verwechseln:** Die USV wirkt
  **sofort** aus Akkus, das Aggregat braucht Anlaufzeit und ist für lange Ausfälle gedacht.
- **Klimatisierung** — Server erzeugen Abwärme; ohne Kühlung drosseln oder sterben sie.
  Ein Deckenventilator genügt dafür nicht.
- **Zutrittskontrolle, Brandfrüherkennung, Kabelmanagement.**

### Strukturierte Verkabelung

> **Klausur 3 (LF3).** Die Strecke Anschlussdose → Patchpanel → Switch und die Wahl des Mediums nach der Länge sind
> AP1-Stoff; die Verteilerhierarchie (Primär-, Sekundär-, Tertiärbereich) geht darüber hinaus (AP2, Prüfungskatalog
> Teil 2: „Strukturierte Verkabelung“).

**Verteilerhierarchie (AP2):** Die Verkabelung eines Firmengeländes wird in **drei Bereiche** gegliedert — von außen nach innen:

| Bereich | Was er verbindet | Verteiler |
|---|---|---|
| **Primärbereich** | Gebäude untereinander (Geländeverkabelung) | **Standortverteiler** |
| **Sekundärbereich** | Etagen innerhalb eines Gebäudes (Steigbereich) | **Gebäudeverteiler** |
| **Tertiärbereich** | Etage bis zum Arbeitsplatz | **Etagenverteiler** |

⚠️ **Merkrichtung: Primär ist das Größte, Tertiär das Kleinste.** Der Primärbereich überbrückt
die längsten Strecken — dort liegt in der Regel Glasfaser.

**Die Strecke vom Arbeitsplatz zum aktiven Gerät (AP1)** besteht aus drei Gliedern:

**Anschlussdose (TO) am Arbeitsplatz → festverlegtes Kabel → Patchpanel im Etagenverteiler →
Patchkabel → Switch.**

**Länge und Kategorie:** Twisted-Pair-Kupfer trägt Ethernet höchstens **100 m** je Strecke – **90 m festverlegt** plus
zusammen rund 10 m Patchkabel an beiden Enden; längere Wege, etwa zwischen Gebäuden, laufen über Glasfaser. Eine zweite Möglichkeit: Ein Zwischenverteiler mit aktivem Gerät (Switch) teilt den Weg in zwei Strecken. Die
**Kategorie** bestimmt die Datenrate: **Cat 5e** reicht für 1 Gbit/s, **Cat 6** für 1 Gbit/s und 10 Gbit/s nur bis
rund **55 m**, **Cat 6a** für **10 Gbit/s auf vollen 100 m**. **Cat 7** ist durchgehend geschirmt und für 10 Gbit/s bis 100 m ausgelegt; Cat 6 hat gegenüber Cat 5e bessere Übertragungseigenschaften (höhere Frequenz, weniger Übersprechen): Cat 5e ist bis **100 MHz** spezifiziert, Cat 6 bis **250 MHz**, Cat 6a bis **500 MHz**.

⚠️ **Das Patchpanel ist passiv** — es rangiert nur Kabel und trifft keine Entscheidung. Aktiv
ist erst der Switch. Wer im Prüfungsbild das „aktive Gerät" sucht, meint den Switch.

### Netzwerktopologien

> **Klausur 3 (LF3).** Netzwerktopologien stehen im Prüfungskatalog in Teil 2 („Netzwerktopologie“), auch der Stern:
> Das ist AP2-Stoff. Aus diesem Abschnitt zählt für AP1 nur, was Switch, Router und Access Point tun und was passiert, wenn eine
> Komponente ohne Ersatz ausfällt (Single Point of Failure).

Die **Topologie** beschreibt, **wie** die Geräte eines Netzes miteinander verbunden sind. Sie
entscheidet nicht über die Geschwindigkeit, sondern über zwei andere Fragen: **Was passiert bei
einem Ausfall, und wie viel Kabel braucht man?**

| Topologie | Aufbau | Bei Ausfall | Heute |
|---|---|---|---|
| **Stern** | Alle Geräte hängen einzeln an einem zentralen Verteiler (Switch) | **Ein Endgerät oder Kabel fällt aus → nur dieses Gerät ist betroffen. Fällt der zentrale Switch aus → steht das ganze Netz.** | **LAN-Standard**, praktisch jedes Büronetz |
| **Bus** | Alle Geräte hängen an **einer** durchgehenden Leitung | **Ein Kabelbruch legt das ganze Segment lahm** | veraltet (Koaxialnetze), nur noch historisch und im Feldbus |
| **Ring** | Geräte sind kreisförmig verbunden, Daten laufen von Station zu Station | Ein unterbrochener Ring trennt das Netz — **Gegenmittel: Doppelring** | selten im LAN, noch im Backbone/WAN |
| **Mesh (vermascht)** | Jeder Knoten ist mit mehreren anderen verbunden | **Höchste Ausfallsicherheit**, es gibt Ausweichwege | WLAN-Mesh, Backbone; hoher Verkabelungsaufwand |

### Netzwerktopologien vertieft (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2: „Netzwerkkonzepte (-topologien, -infrastrukturen)“, „Geeignete Topologien
> und Übertragungswege bewerten“) – hier für die Klausur im LF3.

**Baum-Topologie:** Mehrere Sterne sind **hierarchisch** über Verteiler verbunden – typisch ein **Kern-Switch** an der
Wurzel und je Etage ein **Etagen-Switch**. Fällt ein Etagen-Switch aus, ist nur **sein Ast** (die Geräte dieser Etage)
getrennt; fällt die **Wurzel** aus, ist das ganze Netz betroffen. Ohne zweite Verkabelung gibt es keinen Ersatzweg.

**Physische und logische Topologie:** Die **physische** Topologie beschreibt, wie die **Leitungen** liegen; die
**logische**, wie die **Daten tatsächlich fließen**. Beispiel **Hub**: physisch ein **Stern** (alle Geräte hängen am
Hub), logisch ein **Bus**, weil der Hub jedes Signal an alle Ports weitergibt – alle teilen sich ein Medium.

**Vermaschung:** Im **vollvermaschten** Netz ist jeder Knoten mit jedem direkt verbunden. Zahl der Verbindungen:
**n × (n − 1) ÷ 2** – bei 5 Routern 5 × 4 ÷ 2 = **10**, bei 10 Routern **45**. Deshalb wird meist nur **teilvermascht**:
wichtige Knoten bekommen redundante Wege. **WLAN-Mesh:** mehrere Zugangspunkte sind **per Funk** über mehrere Wege
verbunden; fällt ein Knoten aus, suchen die anderen einen neuen Weg.

**Ring:** Ein einfacher Ring ist nach einer Unterbrechung offen. Beim **Doppelring** läuft ein zweiter Ring in
**Gegenrichtung**; an der Bruchstelle wird der Verkehr umgeleitet.

**Netzarten nach Ausdehnung:**

| Netzart | Ausdehnung | Beispiel |
|---|---|---|
| **PAN** (Personal Area Network) | wenige Meter rund um eine Person | Bluetooth |
| **LAN** (Local Area Network) | ein Gebäude oder Firmengelände | Büronetz |
| **MAN** (Metropolitan Area Network) | eine Stadt oder Region | Stadtnetz |
| **WAN** (Wide Area Network) | Länder und Kontinente | Standortvernetzung |
| **GAN** (Global Area Network) | weltweit | über Satelliten |

**Topologie bewerten** – drei Fragen: **Was fällt bei einem Ausfall aus** (Single Point of Failure)? **Wie viel Kabel
und Hardware kostet es?** **Wie leicht ist es zu erweitern und zu diagnostizieren?**
- Der **Stern** ist LAN-Standard: Ein Kabelfehler betrifft nur ein Gerät, neue Geräte lassen sich ohne Unterbrechung
  anschließen, Fehler lassen sich einem Port und Kabel zuordnen. Er braucht **mehr Kabel als ein Bus**, und der
  zentrale Switch bleibt der Schwachpunkt.
- **Ausfälle im Stern:** Patchkabel oder Netzwerkkarte defekt → nur dieses Gerät ist offline. Zentraler Switch ohne
  Strom → kein Gerät erreicht ein anderes. Router zum Internet ausgefallen → das LAN arbeitet intern weiter, nur das
  Internet fehlt (sofern Dienste wie DHCP nicht auf dem Router laufen).
- Wenn **Ausfallsicherheit vor Kosten** geht (Produktion, Steuerungsnetze): eine **(teil)vermaschte Struktur** mit
  redundanten Wegen zwischen den Switches – ohne Single Point of Failure.

### Die Stern-Topologie im Detail

Ein typisches Büronetz besteht aus vier Rollen:

- **Zentraler Switch** — verbindet alle Geräte im LAN miteinander
- **Client-PCs** — die Arbeitsplätze, jeder mit eigenem Kabel zum Switch
- **Server** — ebenfalls am Switch, nur mit anderer Aufgabe
- **Router** — das einzige Gerät, das **das LAN mit dem Internet** verbindet

⚠️ **Der zentrale Switch ist der Single Point of Failure.** Genau das ist der Preis der
Stern-Topologie: Sie ist robust gegen einzelne Kabelbrüche und empfindlich gegen den Ausfall
der Mitte. **Gegenmittel in der Praxis:** ein zweiter Switch (Redundanz) und eine
unterbrechungsfreie Stromversorgung für den Verteilerschrank.

⚠️ **Nicht verwechseln:** Fällt ein **PC** aus, merkt das Netz nichts. Fällt der **Switch** aus,
können auch die intakten PCs nicht mehr miteinander reden — obwohl sie selbst funktionieren.

### Netzwerkredundanz und USV

> **Klausur 3 (LF3).** SPOF, Redundanz und USV sind AP1-Stoff; Spanning Tree, Link-Bündelung, Gateway-Redundanz
> und USV-Bauarten gehen darüber hinaus (AP2).

**Single Point of Failure (SPOF):** eine Komponente **ohne Ersatz**, deren Ausfall das Ganze stilllegt.
**Redundanz** heißt: wichtige Komponenten und Wege sind **mehrfach** vorhanden, und bei Ausfall übernimmt der Ersatz
**automatisch**. ⚠️ Redundanz wirkt nur gegen Ursachen, die **nicht alle Kopien zugleich** treffen: Zwei Core-Switches
an **derselben USV** fallen bei leerem Akku **gemeinsam** aus – dann ist die USV der SPOF.

| Ebene | Maßnahme | Was sie abfängt |
|---|---|---|
| Wege | jeder Access-Switch mit je einem Uplink zu **beiden** Core-Switches (Dual-Homing) | Ausfall eines Core-Switches oder Kabels |
| Wege | **Link Aggregation (LACP)**: mehrere Leitungen als eine logische Verbindung | Ausfall einer Leitung, dazu mehr Bandbreite |
| Schleifen | **Spanning Tree (STP, schneller: RSTP)** blockiert redundante Ports logisch, gibt sie bei Ausfall frei | Broadcast-Sturm durch Schleifen |
| Geräte | zwei gleichwertige Core-Switches, ggf. **Stacking** (mehrere Switches wie ein Gerät) | Geräteausfall, Wartung |
| Gateway | **VRRP/HSRP**: virtuelle Gateway-Adresse, die der zweite L3-Switch/Router übernimmt | Ausfall des Standardgateways |
| Strom | zwei Netzteile je Gerät an **zwei USVs bzw. Stromkreisen** (A/B-Einspeisung) | Ausfall einer USV oder Sicherung |

**Warum Schleifen schaden:** Switches leiten Broadcasts an alle Ports weiter. In einer Schleife kreisen sie endlos,
weil Ethernet-Frames **keine Lebensdauer (TTL)** haben, und vervielfachen sich (**Broadcast-Sturm**); dieselbe
MAC-Adresse taucht an wechselnden Ports auf (**MAC-Flattern**). Spanning Tree macht daraus einen schleifenfreien Baum.

**USV (unterbrechungsfreie Stromversorgung) – das Konzept:**
- **Aufgabe:** überbrückt Ausfälle und Schwankungen **sofort** aus Akkus.
- **Überbrückungszeit:** hängt von **Last und Akkukapazität** ab; sie muss mindestens bis zum vollständigen
  Herunterfahren reichen (mit Reserve) oder bis ein Notstromaggregat angelaufen ist.
- **Automatisches Herunterfahren:** Die USV meldet Stromausfall und Restlaufzeit per **Netzwerkkarte** (oder USB);
  eine **Shutdown-Software** auf jedem Server fährt bei einem Schwellwert geordnet herunter. Ohne diese Software
  laufen die Server, bis der Akku leer ist, und gehen hart aus.
- **Redundanz:** eine einzige USV ist selbst ein SPOF.
- **Nicht an die USV:** Laserdrucker – ihre Fixiereinheit zieht beim Aufheizen hohe Anlaufströme und überlastet die USV.

**USV dimensionieren:** Leistungen addieren → Reserve aufschlagen → in **VA** umrechnen.
Beispiel: 450 + 550 + 80 + 80 + 4 × 40 + 60 + 180 = **1560 W**; mit 25 % Reserve 1560 W × 1,25 = **1950 W**.
USVs werden meist in **Voltampere (VA, Scheinleistung)** angegeben: **W = VA × Leistungsfaktor**, also
**VA = W ÷ Leistungsfaktor** (bei 0,8: 1950 W ÷ 0,8 ≈ 2438 VA). Die Watt-Zahl allein reicht für die Auswahl nicht –
auch Überbrückungszeit, Bauart und Shutdown-Schnittstelle müssen passen.

| Bauart (IEC 62040-3) | Arbeitsweise | Einsatz |
|---|---|---|
| **Offline (VFD)** | Last am Netz, bei Ausfall Umschaltung auf Akku (wenige ms) | Arbeitsplätze |
| **Line-Interactive (VI)** | zusätzlich Spannungsregelung bei Über-/Unterspannung | kleine Server, Netzwerktechnik |
| **Online / Doppelwandler (VFI)** | Strom läuft **ständig** über Gleich- und Wechselrichter, **keine Umschaltzeit** | Serverraum |

> **Merke:** Redundanz ist nur so stark wie ihre gemeinsamen Abhängigkeiten. Eine USV schützt nur, wenn sie lange
> genug hält **und** die Server rechtzeitig sauber herunterfährt.

### Die Kopplungselemente und ihre Rolle

| Gerät | Was es tut | Wichtig |
|---|---|---|
| **Hub** | verteilt jedes Signal an **alle** Ports | **veraltet** — erzeugt unnötigen Verkehr und Kollisionen; im Prüfungskontext die „falsche" Antwort |
| **Switch** | leitet Frames gezielt an den **richtigen** Port weiter, anhand der MAC-Adresse | das Herz der Stern-Topologie |
| **Router** | verbindet **verschiedene Netze** und leitet Pakete zwischen ihnen weiter | das Gerät an der Grenze zum Internet |
| **Access Point** | bringt WLAN-Geräte ins kabelgebundene Netz | erweitert den Stern drahtlos |

### Switch und Router im Detail

**MAC-Adresstabelle (Switch):** Der Switch merkt sich zu jedem Port die **Quell-MAC-Adresse** der Frames, die dort
ankommen. Steht die **Ziel-MAC-Adresse** in der Tabelle, geht der Frame nur an diesen einen Port. Ist sie unbekannt,
**flutet** der Switch den Frame an alle Ports außer dem Eingangsport; ein Broadcast geht ebenso an alle Ports.

**Bridge (Netzwerkbrücke, AP2):** verbindet zwei Netzsegmente und arbeitet wie der Switch auf Schicht 2. Sie lernt die
MAC-Adressen je Port (**Bridge Table**) und lässt einen Frame nur ins andere Segment, wenn das Ziel nicht im Segment des
Absenders liegt; ein unbekanntes Ziel leitet sie ebenfalls weiter. Ein Switch ist eine **Multiport-Bridge**.

| Gerät | Kollisionsdomäne | Broadcastdomäne |
|---|---|---|
| **Hub** | **eine gemeinsame** für alle Ports | eine für alle Ports |
| **Switch** | **eine eigene je Port** | eine für alle Ports – Broadcasts werden weitergeleitet |
| **Router** | eine eigene je Schnittstelle | **trennt** Broadcastdomänen – Broadcasts gehen nicht in andere Netze |

**Routingtabelle (Router):** Jeder Eintrag nennt ein **Zielnetz**, den **Next Hop** (das nächste Gateway) und die
Schnittstelle. Passen mehrere Einträge, gilt der **spezifischste** (das längste Präfix, z. B. /16 vor /8). Die
**Standardroute 0.0.0.0/0** greift nur, wenn kein anderer Eintrag passt.

**Standardgateway (Client):** Der Client prüft mit seiner Subnetzmaske, ob das Ziel im eigenen Netz liegt. Ja → er
stellt den Frame direkt zu. Nein → er schickt den Frame an das **Standardgateway** (den Router); die **Ziel-IP-Adresse
im Paket bleibt die des Ziels**, nur die Ziel-MAC-Adresse im Frame ist die des Routers.

**VLAN (Virtual Local Area Network – virtuelles LAN, AP2):** teilt einen physischen Switch logisch in getrennte
**Broadcastdomänen**. Geräte verschiedener VLANs erreichen sich nur über einen **Router oder Layer-3-Switch**, auch wenn
sie am selben Switch hängen. **Typischer Einsatzzweck:** Abteilungen (z. B. Verwaltung und Entwicklung) voneinander trennen, damit eine Abteilung nicht direkt auf die Daten einer anderen zugreift; welcher Verkehr zwischen den VLANs doch erlaubt ist, legt eine Zugriffsregel (ACL) am Übergang fest (z. B. auf dem Layer-3-Switch). Ein **Access-Port** gehört zu genau einem VLAN; die Frames zum Endgerät sind **ungetaggt**
(untagged). Ein **Trunk-Port** überträgt mehrere VLANs über ein Kabel; jeder Frame trägt dort ein **VLAN-Tag** nach
IEEE 802.1Q (**tagged**): 4 Byte im Ethernet-Header mit einer 12-Bit-VLAN-ID (nutzbar 1–4094; 0 und 4095 reserviert).
Das **native VLAN** eines Trunks ist die Ausnahme: seine Frames laufen **ohne Tag**; der Empfänger steckt jeden
ungetaggten Frame in sein natives VLAN – darum muss es an beiden Enden gleich eingestellt sein.

**Inter-VLAN-Routing (AP2):** Jedes VLAN ist ein eigenes IP-Netz; ein reiner Layer-2-Switch kann deshalb nicht zwischen
VLANs vermitteln. Zwei übliche Lösungen:

| Lösung | Aufbau | Bewertung |
|---|---|---|
| **SVI** (Switch Virtual Interface) auf dem **Layer-3-Switch** | je VLAN eine virtuelle Schnittstelle mit der Gateway-Adresse (z. B. 192.168.10.1 für VLAN 10) | routet intern mit Switch-Leistung – Standard im Firmennetz |
| **Router-on-a-Stick** | ein Router-Anschluss als Trunk, je VLAN eine Unterschnittstelle | günstig ohne Layer-3-Switch, aber jeder Verkehr zwischen VLANs läuft hin und zurück über **eine** Leitung (Engpass) |

**Paketweg zwischen VLANs:** Der Client erkennt mit der Subnetzmaske das fremde Netz → ARP auf das **Standardgateway** (SVI)
→ Frame an die Gateway-MAC, Ziel-IP = Server → der Layer-3-Switch routet laut Routingtabelle → ARP im Ziel-VLAN → **neuer
Frame** mit neuen MAC-Adressen. **Die IP-Adressen bleiben Ende zu Ende gleich, die MAC-Adressen gelten je Abschnitt.**

**VLAN-Fehlersuche – „im eigenen VLAN geht es, in andere VLANs nicht“:** Kabel und Access-Port sind dann in Ordnung; der
Fehler liegt am Übergang.

| Ursache | Prüfmaßnahme |
|---|---|
| Standardgateway am Client fehlt oder ist falsch | \`ipconfig /all\` lesen, Gateway anpingen |
| SVI fehlt, ist abgeschaltet, oder IP-Routing ist aus | Schnittstellenstatus und Routingtabelle des Layer-3-Switches |
| VLAN ist auf dem Trunk (Uplink) nicht erlaubt | Trunk-Übersicht: erlaubte VLANs am Uplink-Port |
| Zugriffsregel (ACL) sperrt den Verkehr | Regelwerk und Trefferzähler lesen |
| unklar, wo der Weg endet | \`tracert\` zum Ziel |

Merke: Fehlt ein VLAN auf dem Trunk, erreicht auch keine DHCP-Anfrage das Relay – nach Ablauf der Lease zeigen die Clients
eine APIPA-Adresse (169.254.x.x).

**STP (Spanning Tree Protocol, AP2):** Werden Switches zur Ausfallsicherheit redundant verbunden, entsteht eine Schleife,
in der Broadcasts endlos kreisen (**Broadcast-Sturm**). STP berechnet einen schleifenfreien Baum, **blockiert** die
überzähligen Ports und gibt einen davon frei, wenn eine aktive Verbindung ausfällt.

**ARP (Address Resolution Protocol – Adressauflösungsprotokoll; AP1: Grundprinzip und \`arp -a\` (Katalog Z. 708); vertieft AP2):** Um einen Frame im eigenen Netz zuzustellen,
braucht der Sender die **MAC-Adresse** zur bekannten **IP-Adresse**. Er fragt per **ARP-Request** als **Broadcast**
„Wer hat 192.168.10.1?“; nur das Gerät mit dieser IP antwortet per **ARP-Reply** (Unicast) mit seiner MAC-Adresse.
Das Paar speichert der Sender im **ARP-Cache** (anzeigen mit \`arp -a\`). Liegt das Ziel in einem anderen Netz, fragt
der Client per ARP nach der MAC-Adresse des **Standardgateways**, nicht des Ziels.

**NAT/PAT (Network Address Translation – Netzwerkadressübersetzung / Port Address Translation – Portadressübersetzung, AP2):**
Private IPv4-Adressen (z. B. 192.168.0.0/16) werden im Internet nicht geroutet. Der Router am Internetzugang **ersetzt
die private Absenderadresse** ausgehender Pakete durch **seine öffentliche Adresse** und merkt sich die Zuordnung in
einer **Übersetzungstabelle**; Antworten übersetzt er zurück. Bei **PAT** (auch NAT-Overload, Masquerading) teilen sich
**viele interne Geräte eine öffentliche Adresse** – unterschieden werden die Verbindungen über die **Portnummer**.
Folge: Von außen ist nur der Router sichtbar; ein interner Server ist aus dem Internet erst erreichbar, wenn eine
**Portweiterleitung** eingerichtet ist.

**Welcher Schicht des OSI-Modells welches Gerät zugeordnet ist, steht in Abschnitt 3.2** —
dort geht es um die Protokolle, hier um den physischen Aufbau.

### Softwareprodukte

**Standardsoftware**
- Office-Pakete: **MS Office** (Word, Excel, PowerPoint, Outlook) und **LibreOffice** (Writer, Calc, Impress) – gleiche Aufgaben, andere Produktnamen
- Datenbank-Managementsysteme (DBMS): z. B. MS Access, MySQL, MariaDB
- Browser: Firefox, Chrome, Safari – Beurteilung nach Sicherheit, Kompatibilität, Datenschutz

**Branchensoftware**
- **ERP (Enterprise Resource Planning):** Integriert Vertrieb, Produktion, Lagerwirtschaft, Finanzen (z. B. SAP, NetSuite)
- **SCM (Supply Chain Management):** Plant und steuert die Lieferkette vom Lieferanten bis zum Kunden (z. B. Kinaxis, Blue Yonder)
- **CRM (Customer Relationship Management):** Verwaltung von Kundenbeziehungen (z. B. Salesforce, HubSpot)

**Systemsoftware**
Betriebssysteme (Windows, Linux, macOS), Treiber, Firmware, BIOS/UEFI und Dienstprogramme (z. B. Datensicherung, Datenträgerprüfung) – bildet Basis für Hardwarenutzung. Systemsoftware betreibt und verwaltet den Rechner; **Anwendungssoftware** (Standard- und Branchensoftware) löst die Aufgaben des Benutzers.

**Entwicklungssysteme**
- **Compiler:** übersetzt den ganzen Quellcode vor dem Start in Maschinencode (z. B. gcc für C/C++)
- **Interpreter:** übersetzt und führt den Code Schritt für Schritt während der Laufzeit aus (z. B. für Python)
- **Editor und IDE:** Ein Editor ist zum Schreiben von Code da (z. B. Visual Studio Code). Eine **IDE** (Integrated Development Environment – Entwicklungsumgebung) vereint Editor, Compiler und Debugger (z. B. IntelliJ IDEA)
- **Debugger:** hält ein Programm an gewählten Stellen an und zeigt die Werte der Variablen, damit man Fehler findet
- **Virtuelle Maschinen (VM):** bilden einen kompletten Computer nach, z. B. zum gefahrlosen Testen (z. B. VirtualBox, Hyper-V)

### Cloudlösungen

Cloud-Angebote unterscheiden sich danach, **wie viel der Anbieter übernimmt und wie viel der
Kunde selbst betreibt.** Von IaaS über PaaS zu SaaS wächst der Anteil des Anbieters:

| Modell | Der Anbieter stellt | Der Kunde macht selbst | Beispiel |
|---|---|---|---|
| **IaaS** (Infrastructure as a Service) | virtuelle Server, Speicher, Netz | Betriebssystem, Middleware, Anwendung installieren und pflegen | AWS EC2, Azure Virtual Machines |
| **PaaS** (Platform as a Service) | zusätzlich Betriebssystem, Laufzeitumgebung, Datenbank | nur die eigene Anwendung entwickeln und einspielen | Azure App Service, Heroku |
| **SaaS** (Software as a Service) | die fertige Anwendung | nur Daten und Benutzer pflegen | Microsoft 365, Google Workspace |

⚠️ **Merkrichtung: von IaaS (viel selbst) bis SaaS (fast nichts selbst).** Wer in der Prüfung
das Modell bestimmen soll, fragt: *Wo verläuft die Grenze zwischen Anbieter und Kunde?*

**Bereitstellungsmodelle** – unabhängig von IaaS, PaaS oder SaaS: *wem gehört die Infrastruktur?*
- **Public Cloud:** geteilte Infrastruktur eines Anbieters für viele Kunden; bezahlt wird laufend nach Nutzung (**OPEX**, laufende Betriebskosten, siehe 3.4).
- **Private Cloud:** eigene, nur für ein Unternehmen betriebene Infrastruktur; die Anschaffung ist eine Investition (**CAPEX**, einmalige Anschaffungskosten).
- **Hybrid Cloud:** beides kombiniert – sensible Daten bleiben lokal bzw. in der Private Cloud, Lastspitzen und
  Standarddienste laufen in der Public Cloud.

**SaaS (Software as a Service):** Anwendungen über Internet, keine Installation nötig (z. B.
Microsoft 365, Google Workspace). Vorteil: skalierbar, wartungsfrei; Nachteil: Abhängigkeit von
der Internetanbindung, Datenschutz.

**DaaS (Desktop as a Service):** **kein viertes Modell in der Reihe, sondern ein Sonderfall** –
statt einer einzelnen Anwendung liefert der Anbieter einen vollständigen Desktop aus der Cloud
(z. B. Citrix, Omnissa Horizon Cloud – früher VMware Horizon Cloud). Beurteilung: Latenz,
Durchsatz, Zuverlässigkeit des Providers.

### Virtualisierung: Hypervisor, virtuelle Maschine und Container

**Virtualisierung** heißt: Auf einer physischen Maschine laufen mehrere voneinander getrennte
Systeme. Das ist die Technik unter den Cloud-Modellen — was ein Anbieter als IaaS verkauft, sind
virtuelle Server auf seiner Hardware.

**Der Hypervisor** ist die Schicht, die diese Trennung herstellt und die Hardware verteilt:

| Typ | Läuft auf | Typischer Einsatz |
|---|---|---|
| **Typ 1** (Bare-Metal) | direkt auf der Hardware, ohne Wirtsbetriebssystem | Rechenzentrum, Server-Virtualisierung |
| **Typ 2** (Hosted) | als Programm auf einem vorhandenen Betriebssystem | Laptop, Test- und Schulungsumgebung |

**Virtuelle Maschine (VM) gegen Container — der Unterschied ist die Isolationsebene:**

| | Virtuelle Maschine | Container |
|---|---|---|
| Betriebssystem | **eigenes, vollständiges** je VM, über virtuelle Hardware | **teilt sich den Kernel des Wirtssystems** |
| Gekapselt wird | eine ganze Maschine | nur die Anwendung samt ihren Abhängigkeiten |
| Start und Bedarf | langsamer, mehr Arbeitsspeicher und Plattenplatz | schnell, ressourcenarm |
| Trennung | **stark** — bis auf die Hardware-Ebene | **schwächer** — gemeinsamer Kernel |
| Ressourcen | **fest zuteilbar** — CPU-Kerne und Arbeitsspeicher gehören dieser VM | teilen sich die Ressourcen des Wirts und **beeinflussen sich gegenseitig**, solange keine Grenzen gesetzt sind |

⚠️ **Daraus folgt die Abwägung, und zwar in beide Richtungen.** Container gewinnen bei vielen
gleichartigen Diensten, die schnell starten und wenig kosten sollen. **Eine VM gewinnt in vier
Lagen:** hohe Sicherheitsanforderungen (Isolation), ein anderes Betriebssystem als der Wirt,
Altsoftware, die eine bestimmte Systemumgebung braucht (Kompatibilität, Treiber, Legacy) — **und
bei dauerhaft hoher Last**, weil sich einer VM CPU und Arbeitsspeicher **fest zuteilen** lassen.
„Container sind moderner" ist keine Begründung — gefragt ist, **wie stark getrennt werden muss
und wie verlässlich die Ressourcen gehören müssen**.
⚠️⚠️ **„Leichter" heißt nicht „leistungsfähiger".** Container brauchen *im Leerlauf* weniger,
teilen sich die Maschine aber mit allen anderen: Ohne gesetzte Grenzen für CPU und Arbeitsspeicher **bremsen
sie sich unter Last gegenseitig**, während eine VM mit fester Zuteilung ihren Anteil behält.

### KI-Software und virtuelle Desktops

- **KI-Lösungen:** Machine Learning Tools (TensorFlow, PyTorch), Sprachmodelle (ChatGPT, Copilot) – Beurteilung nach Genauigkeit, Rechenzeit, Interpretierbarkeit
- **Virtuelle Desktops:** VDI (Virtual Desktop Infrastructure) vor Ort oder in der Cloud – hohe Sicherheit durch zentralisierte Verwaltung, aber Infrastrukturkosten

---

## 3.2 Typische IT-Systeme und Einsatzbereiche identifizieren {#32-typische-it-systeme-und-einsatzbereiche}

**Einordnung:** Taxonomiestufe 2–3 (Analyse, Anwendung). Systemintegratoren müssen erkennen, welches System für welchen Zweck geeignet ist und wie es in Unternehmensarchitekturen passt.

### Kommunikationssysteme

**Videokonferenzsysteme:** Ermöglichen Echtzeit-Audio/Video (z. B. Zoom, Microsoft Teams, Cisco Webex). Anforderungen: Bandbreite (≥ 2,5 Mbit/s für HD), niedrige Latenz (Verzögerung < 150 ms, sonst fällt man sich ins Wort), Ende-zu-Ende-Verschlüsselung (nur die Teilnehmer können mithören, nicht der Anbieter).

**Social-Media-Systeme:** öffentliche Plattformen für Außendarstellung und Kontaktpflege (z. B. LinkedIn). Davon zu trennen sind **Kollaborationswerkzeuge** für den laufenden Austausch im Team (z. B. Slack, Mattermost, Rocket.Chat).

### Client-Server-Systeme und Domänen

**Architektur:** Ein zentraler Server verwaltet Ressourcen; viele Clients greifen darauf zu.  
**Einbindung in Domäne:** Eine **Domäne** ist ein zentral verwalteter Verbund von Benutzern und Computern. Die Rechner werden in die Domäne aufgenommen, die Benutzer melden sich beim **Domain Controller (DC)** an. Eine Windows-Domäne nutzt dafür **Active Directory (AD)**, ein Verzeichnis für Benutzer, Gruppen, Richtlinien und Berechtigungen. Vorteil: ein Konto für alle Rechner, Änderungen an einer Stelle. Nachteil: Gibt es nur **einen** DC, ist er ein Single Point of Failure; Gegenmittel ist ein zweiter DC.

### Mobile Geräte

**Smartphone:** Tragbarer Computer mit Mobilfunk, GPS, Kameras, Sensoren. Beurteilung: Betriebssystem (iOS/Android), Speicher, Akkulaufzeit, Konnektivität (4G/5G, Bluetooth).

**Tablet:** flaches Gerät mit großem Touchscreen, zwischen Smartphone und Laptop. Einsatz: mobile Anwendungen, Formulare ausfüllen, Inhalte ansehen, leichte Büroarbeit.

### Stationäre Geräteklassen

**Desktop-PC:** Rechner im eigenen Gehäuse mit separatem Monitor, Tastatur und Maus. Einsatz: fester Büroarbeitsplatz mit hohen Leistungsanforderungen (z. B. CAD, Videoschnitt). Beurteilung: viel Leistung fürs Geld, gut aufrüst- und reparierbar, braucht aber Platz und ist nicht mobil.

**All-in-One-PC:** Rechner und Monitor in **einem** Gehäuse, meist nur Strom- und Netzwerkkabel. Einsatz: Empfang, Schalter, Beratungsplätze mit wenig Platz. Beurteilung: platzsparend und aufgeräumt, aber kaum aufrüstbar und schwer zu reparieren – fällt der Bildschirm aus, ist der ganze Arbeitsplatz weg.

**Thin Client:** schlankes Endgerät mit wenig Rechenleistung und meist ohne eigene Datenhaltung. Anwendungen und Daten laufen auf einem **Terminalserver** oder in einer **VDI** (Virtual Desktop Infrastructure) im Rechenzentrum; der Thin Client zeigt nur das Bild und nimmt Tastatur- und Mauseingaben entgegen. Beurteilung: geringer Stromverbrauch, zentrale Verwaltung und Updates, keine Firmendaten auf dem Gerät (ein Diebstahl verrät nichts), lange Nutzungsdauer – aber **ohne Netz und Server kein Arbeiten**, und rechenintensive Arbeit am Platz (CAD, Videoschnitt) passt nicht.

⚠️ **Merke:** Desktop = Leistung am Platz, All-in-One = Platz sparen, Thin Client = alles zentral.

### Netzwerkprotokolle und OSI-Modell

**OSI-Modell (OSI-Referenzmodell, 7 Schichten):** Es zerlegt die Netzwerkkommunikation in sieben Teilaufgaben. Jede
Schicht erledigt eine davon und nutzt dafür die Schicht darunter. So lässt sich ein Fehler Schicht für Schicht eingrenzen.

| Schicht | Deutsch | English | Funktion | Beispiel |
|---------|---------|---------|----------|----------|
| 7 | Anwendung | Application | Benutzer-Programme, Dienste | HTTP, SMTP, FTP, SSH |
| 6 | Darstellung | Presentation | Datenformat, Verschlüsselung | TLS, JPEG, MPEG |
| 5 | Sitzung | Session | Dialog, Verbindung | NetBIOS, RPC |
| 4 | Transport | Transport | Ende-zu-Ende-Übertragung, Zuverlässigkeit | TCP, UDP |
| 3 | Vermittlung | Network | IP-Routing, logische Adressierung | IP, ICMP, Router |
| 2 | Sicherung | Data Link | MAC-Adressierung, Frames, Fehlerprüfung | Ethernet, PPP, MAC |
| 1 | Bitübertragung | Physical | Elektrische/optische Signale, Kabel | Kupferleitung, Glasfaser, LWL |

**Eselsbrücke für OSI-Schichten (von oben nach unten, Schicht 7 → 1):**  
*„**A**lle **P**riester **S**aufen **T**equila **N**ach **D**er **P**redigt"*
(**A**nwendung → **P** Darstellung (Presentation) → **S**itzung → **T**ransport → **N** Vermittlung (Network) → **D** Sicherung (Data Link) → **P** Bitübertragung (Physical))

**TCP/IP-Modell (4 Schichten):** Nach ihm arbeitet das Internet tatsächlich; es fasst OSI-Schichten zusammen.

| TCP/IP-Schicht | OSI-Schichten | Beispiel |
|---|---|---|
| Anwendung | 5–7 | HTTP, DNS, SMTP |
| Transport | 4 | TCP, UDP |
| Internet | 3 | IP, ICMP |
| Netzzugang | 1–2 | Ethernet, WLAN |

**Wichtige Protokolle:**
- **Ethernet (Schicht 2):** Lokale Netzwerkverbindung, adressiert über MAC-Adressen (48 Bit, Format: XX:XX:XX:XX:XX:XX)
- **IP (Schicht 3):** Internet Protocol, adressiert über IP-Adressen (IPv4: 32 Bit, z. B. 192.168.1.1; IPv6: 128 Bit)
- **DNS (Schicht 7):** Domain Name System, übersetzt Domänen in IP-Adressen (z. B. www.example.com → 192.0.2.1 – eine nach **RFC 5737** für Beispiele reservierte Adresse)

- **ARP (Schicht 2):** Address Resolution Protocol – ermittelt zu einer bekannten IP-Adresse die
  zugehörige MAC-Adresse im lokalen Netz. Es schlägt die Brücke von der Adressierung der Schicht 3
  zur Adressierung der Schicht 2. Anzeigen mit \`arp -a\`.
- **DHCP (Schicht 7):** vergibt IP-Adresse, Subnetzmaske, Gateway und DNS-Server automatisch an
  Clients. Ohne DHCP-Server vergibt Windows eine APIPA-Adresse aus 169.254.0.0/16.
- **HTTPS (Schicht 7):** HTTP, dessen Nutzdaten über TLS (Schicht 6) verschlüsselt werden. Port 443
  gegenüber Port 80 bei HTTP.

**Welches Gerät auf welcher Schicht arbeitet** (das ist die Zuordnung, auf die Abschnitt 3.1 verweist):

| Schicht | Gerät | Woran es entscheidet |
|---|---|---|
| 1 Bitübertragung | **Repeater, Hub**, Medienkonverter, Kabel | gar nichts – das Signal wird nur verstärkt bzw. an **alle** Ports verteilt |
| 2 Sicherung | **Switch**, Bridge, Access Point | **MAC-Adresse** – der Frame geht gezielt an einen Port |
| 3 Vermittlung | **Router**, Layer-3-Switch | **IP-Adresse** – das Paket wird zwischen Netzen weitergeleitet |
| 4–7 | **Gateway** im engeren Sinn, Proxy, Application-Firewall | Inhalt bis hinauf zur Anwendung |

⚠️ **„Gateway" wird doppelt benutzt:** im Alltag heißt der Router am Netzübergang „Standardgateway"
(englisch Default Gateway, Schicht 3); im engeren Sinn ist ein Gateway ein Gerät, das **unterschiedliche Protokollwelten**
verbindet und dafür bis Schicht 7 hinaufreicht.

**Die Dateneinheit heißt auf jeder Schicht anders (PDU):**

| Schicht | Name der Dateneinheit |
|---|---|
| 1 | Bit |
| 2 | **Frame** (Rahmen) |
| 3 | **Paket** |
| 4 | **Segment** (TCP) bzw. Datagramm (UDP) |
| 5–7 | Daten |

**Kapselung:** Jede Schicht packt die Einheit der darüberliegenden in ihren eigenen Kopf ein –
von außen nach innen also **Ethernet-Frame → IP-Paket → TCP-Segment → Nutzdaten**. Beim Empfänger
wird in umgekehrter Reihenfolge ausgepackt.

**TCP-Verbindungsaufbau (Drei-Wege-Handshake):** \`SYN\` (Client fragt an) → \`SYN-ACK\` (Server
bestätigt und fragt seinerseits) → \`ACK\` (Client bestätigt). Erst danach fließen Nutzdaten.
UDP kennt keinen Handshake und verschickt Datagramme ohne Verbindungsaufbau.

⚠️ **Wozu die drei Schritte da sind: beide Seiten tauschen dabei ihre Sequenznummern aus.** Jede
Seite nennt im \`SYN\` bzw. \`SYN-ACK\` die Nummer, mit der sie zu zählen beginnt, und bestätigt mit
dem \`ACK\` die des Gegenübers. Die **Sequenznummer** nummeriert die Bytes eines Datenstroms und ist
der Grund, warum TCP verlorene Segmente erkennen, erneut anfordern und die Reihenfolge beim
Empfänger wiederherstellen kann. **Ein Handshake ohne diesen Austausch wäre nur ein Klingeln** —
danach wüsste keine Seite, wo der Datenstrom anfängt.

**Ports und Weiterleitung:** TCP und UDP (Schicht 4) unterscheiden die Dienste eines Rechners über **Portnummern**
(z. B. 80 für HTTP, 443 für HTTPS). Die Portnummer steht im Segment; Switch (Schicht 2) und Router (Schicht 3)
entscheiden nach MAC- bzw. IP-Adresse und brauchen sie nicht. Der Router packt den Frame aus und baut für das
nächste Netz einen **neuen Frame** mit neuen MAC-Adressen; die IP-Adressen bleiben.

**Fehlereingrenzung entlang der Schichten (von unten nach oben):** Link-LED aus oder Kabel defekt → Schicht 1.
Doppelte MAC-Adresse → Schicht 2. Falsche IP-Adresse, Subnetzmaske oder Gateway, \`ping\` schlägt fehl → Schicht 3
(ICMP). \`ping\` klappt, aber ein Dienst ist nicht erreichbar, weil der Verbindungsaufbau zu einem Port ausbleibt
(gesperrter Port, Dienst läuft nicht) → Schicht 4. Zertifikats- oder Verschlüsselungsfehler (TLS) → Schicht 6, sie
setzen eine bestehende Verbindung voraus. **Die unterste Schicht, die nicht mehr funktioniert, ist der Fehlerort.**

**Was beim ersten Aufruf einer Webseite nacheinander geschieht:** **DHCP** liefert IP-Adresse, Maske, Gateway und
DNS-Server. Liegen DNS-Server und Webserver in anderen Netzen, fragt der PC per **ARP** nach der MAC-Adresse des
Standardgateways. **DNS** löst den Namen in die IP-Adresse des Servers auf. Dann folgen der **TCP-Handshake**, der
**TLS**-Aufbau und die **HTTP**-Anfrage. Jeder Schritt braucht das Ergebnis des vorigen.

---

## 3.3 Leistungsfähigkeit und Energieeffizienz bestimmen und analysieren {#33-leistungsfähigkeit-und-energieeffizienz}

**Einordnung:** Kernkompetenz Taxonomiestufe 3 (Analyse). Systemintegratoren müssen Systeme vermessen, Engpässe erkennen und energieeffiziente Lösungen bewerten können.

### Kenngrößen und Leistungsdaten

**BIOS/UEFI-Einstellungen:**  
UEFI (Unified Extensible Firmware Interface) ist das moderne Gegenstück zu BIOS (Basic Input/Output System). Beides ist **Firmware**: fest gespeicherte Software auf dem Mainboard, die beim Einschalten die Hardware startet. Im UEFI lassen sich Takt (Overclocking = höher takten), Spannung (Undervolting = Spannung senken), Hyperthreading, Secure Boot und Energiesparmodi einstellen. **Secure Boot** startet nur Bootloader und Betriebssysteme mit gültiger digitaler Signatur und hält so Schadsoftware ab, die sich vor dem Betriebssystem einnisten will (Bootkit). Diese Einstellungen gelten für die Hardware selbst, noch bevor ein Betriebssystem läuft.

**CPU-Parameter:**
- **Takt (GHz):** Arbeitsschritte pro Sekunde, 1 GHz = 1 Milliarde Takte. Bei gleicher Bauart gilt: mehr Takt = mehr Tempo.
- **Kerne (Cores):** eigenständige Recheneinheiten in einem Prozessor; 8 Kerne bearbeiten 8 Aufgaben wirklich gleichzeitig
- **Threads:** logische Prozessoren, die das Betriebssystem sieht. Mit Hyperthreading (Intel) bzw. SMT (AMD) bearbeitet ein Kern zwei Threads: 8 Kerne × 2 = 16 Threads
- **Cache (L1/L2/L3):** sehr schneller, kleiner Zwischenspeicher im Prozessor für häufig gebrauchte Daten

⚠️ **Typische Falle:** Mehr GHz heißt nicht immer schneller. Eine neuere CPU schafft oft mehr Arbeit je Takt. Und 16 Threads sind nicht 16 Kerne: Die Rechenleistung verdoppelt sich dadurch nicht.

**RAM:** Kapazität in GB (z. B. 16 GB DDR5), wichtig für Multitasking und große Datenmengen.

**Speicherpyramide – je schneller, desto kleiner und teurer je GB:**

| Speicher | Tempo | Größe (typisch) | Ohne Strom |
|---|---|---|---|
| **Cache** (in der CPU) | am schnellsten | KB bis MB | Inhalt weg |
| **RAM** | schnell | einige GB | Inhalt weg |
| **SSD / HDD** | am langsamsten | einige hundert GB bis viele TB | Inhalt bleibt |

**Datenspeicher:** SSD-Geschwindigkeit in IOPS (Input/Output Operations per Second, z. B. 100.000 IOPS) oder sequenzielle Leserate (z. B. 500 MB/s); HDD nach Umdrehungen und MTBF.

**Dateisysteme:**

| Dateisystem | Max. Dateigröße (theoretisch) | Einsatz | Besonderheiten |
|---|---|---|---|
| FAT32 | 4 GB | USB-Sticks, alte Systeme | Kompatibilität, einfach, veraltet |
| exFAT | 16 EB | Große USB-Sticks, SD-Karten, externe Platten | Nachfolger von FAT32: Dateien > 4 GB und von Windows, macOS und Linux les- und schreibbar — aber **keine Zugriffsrechte und kein Journaling** |
| NTFS | 16 EB | Windows-Standard | Journaling, Kompression, Verschlüsselung; unter macOS nur lesbar ohne Zusatztreiber |
| APFS | 8 EB | macOS/iOS | Optimiert für SSDs, Snapshots |
| ext4 | 16 TB | Linux-Standard | Zuverlässig, Journaling, Performance |

**Journaling:** Das Dateisystem schreibt Änderungen zuerst in ein Protokoll (Journal). Nach einem Absturz findet es so schnell
wieder einen heilen Zustand. **Snapshot:** ein festgehaltener Stand, zu dem man zurückkehren kann. 1 EB (Exabyte) = 1 Million TB.

⚠️ **Typische Falle:** Eine 5-GB-Datei passt nicht auf einen FAT32-Stick, auch wenn 30 GB frei sind. Die Grenze gilt je **Datei**, nicht für den ganzen Stick.

**Grafikkarte:** VRAM (z. B. 12 GB GDDR6X), Speicherbandbreite (z. B. 648 GB/s), CUDA-Kerne (bei NVIDIA) oder Stream-Prozessoren (bei AMD).

**Netzwerkkarte/Gateway/Router:** Durchsatz in Gbit/s (z. B. Gigabit Ethernet = 1 Gbit/s, 10 Gigabit = 10 Gbit/s).

**LWL (Lichtwellenleiter):** Glasfaserkabel für sehr hohe Übertragungsraten (bis mehrere Tbit/s), immun gegenüber elektromagnetischen Störungen. **Singlemode**-Faser trägt lange Strecken (zweistellige Kilometer, mit passender Optik 100+ km), **Multimode**-Faser einige hundert Meter bis rund 2 km und ist günstiger.

**Ethernet-Standards:**
- 100 Base-T: 100 Mbit/s
- Gigabit Ethernet: 1.000 Mbit/s = 1 Gbit/s
- 10 Gigabit Ethernet: 10 Gbit/s

(„Gbps“ und „Mbps“ sind die englischen Kürzel für Gbit/s und Mbit/s.)

**WLAN-Standards:**
- **Ältere Standards:** 802.11b (Wi-Fi 1) und 802.11g (Wi-Fi 3) nutzen nur 2,4 GHz, 802.11a nur 5 GHz.
- **802.11n (Wi-Fi 4):** bis 600 Mbit/s (2,4 GHz und 5 GHz)
- **802.11ac (Wi-Fi 5):** übliche Geräte bis 3,5 Gbit/s, laut Norm rund 7 Gbit/s (nur 5 GHz)
- **802.11ax (Wi-Fi 6):** bis 9.600 Mbit/s (≈ 10 Gbit/s), **2,4 GHz und 5 GHz**, OFDMA
- **Wi-Fi 6E:** kein eigener Standard, sondern 802.11ax **im zusätzlichen 6-GHz-Band**
- **802.11be (Wi-Fi 7, seit 2024):** 2,4, 5 und 6 GHz; **eine Verbindung** kann mehrere Bänder **gleichzeitig** nutzen (Multi-Link Operation), 4096-QAM, Kanalbreite bis **320 MHz** (Wi-Fi 6: 160 MHz), Spitzenrate rund 46 Gbit/s

**WLAN-Planung in einem Gebäude — drei Größen entscheiden:**
- **Reichweite:** 5 GHz trägt rund **15–30 m** und wird von Wänden und dicken Mauern stark
  gedämpft; 2,4 GHz trägt weiter, bietet aber weniger Kanäle und weniger Durchsatz.
  Im 2,4-GHz-Band liegen die Kanalmitten 5 MHz auseinander, ein Kanal belegt rund 20 MHz – üblich und überlappungsfrei sind die Kanäle **1, 6 und 11** (in Europa bei 20 MHz auch 1, 5, 9 und 13).
- **Kapazität:** Ein einzelner Access Point begrenzt den Gesamtdurchsatz — je mehr Clients, desto
  weniger Datenrate je Client. **Reichweite ist nicht das einzige Argument für einen zweiten AP.**
- **Nahtloser Übergang:** Mehrere APs bekommen **dieselbe SSID** (den WLAN-Namen), damit Geräte
  beim Gehen wechseln können — das ist **Roaming**. Bei getrennten SSIDs bleibt das Gerät am
  schwachen AP hängen oder es entstehen Handover-Latenzen, die in Telefonie hörbar werden.
- **Messen statt schätzen:** Eine **Ausleuchtungsmessung** vor dem Aufbau zeigt, wo Regale, Maschinen und Fremdnetze
  stören, und legt die Standorte der APs fest. Eine Kontrollmessung nach dem Aufbau prüft die Abdeckung.
  Geschlossene Metallschränke schirmen Funk ab.
- **Störungen gering halten:** Im 2,4-GHz-Band bei 20 MHz Kanalbreite bleiben, ein 40-MHz-Kanal belegt etwa die
  Hälfte des Bandes. Die Sendeleistung nur so hoch einstellen, dass sich Nachbarzellen leicht überlappen.
⚠️ **Merke für die Planung:** erst die Fläche und die Wände gegen die 5-GHz-Reichweite rechnen,
dann die Clientzahl gegen die Kapazität — und in beiden Fällen endet es bei **mehreren APs mit
einer SSID**, nicht bei einem stärkeren Gerät.

⚠️ **Das 6-GHz-Band kam erst mit Wi-Fi 6E, nicht mit Wi-Fi 6.** Das ist die klassische
Verwechslung: **Wi-Fi 6 = 2,4 + 5 GHz · Wi-Fi 6E = zusätzlich 6 GHz · Wi-Fi 7 = eine
Verbindung über mehrere Bänder gleichzeitig.**

### Hardwareplanung: SATA vs. NVMe, Engpässe, Netzteil

Typische Klausuraufgabe: zwei Systeme gegen **Anforderungen und Budget** bewerten und eine **begründete** Kaufentscheidung
treffen. Erst die Mussanforderungen prüfen (große CAD-Modelle, mehrere Anwendungen, 3D-Darstellung, Ladezeiten, Monitore),
dann das Budget. Ein System im Budget, das die Mindestanforderungen nicht erfüllt, ist eine **Fehlinvestition**; ein System
darüber braucht eine begründete Freigabe der Mehrkosten – oder ein angepasstes Angebot.

**Komponenten und was sie bringen:**

| Komponente | Kenngröße | Wofür entscheidend |
|---|---|---|
| CPU | Kerne / Threads (z. B. 12 / 24 durch Simultaneous Multithreading, bei Intel Hyperthreading), Takt | mehrere Anwendungen und Berechnungen **parallel**; ein Programm, das nur einen Kern nutzt, profitiert kaum von mehr Kernen |
| RAM | Kapazität (GB), DDR4 / DDR5 | große Modelle, Multitasking; DDR5 ist schneller, aber **nicht steckkompatibel** mit DDR4-Steckplätzen |
| Grafikkarte (GPU) | VRAM (GB) | 3D-Darstellung, mehrere hochauflösende Monitore – Modelle und Texturen liegen im Grafikspeicher (VRAM); die integrierte Grafik teilt sich den Arbeitsspeicher mit der CPU, eine dedizierte Karte hat eigenen VRAM |
| SSD | Schnittstelle SATA oder NVMe | Ladezeiten großer Dateien, Auslagerung, viele parallele Zugriffe |
| Netzteil | Nennleistung (W), 80 PLUS | stabile Versorgung auch in Lastspitzen |

**SATA-SSD vs. NVMe-SSD:**

| | SATA-SSD | NVMe-SSD |
|---|---|---|
| Schnittstelle | SATA III (6 Gbit/s), für Festplatten entworfen | **PCI Express (PCIe)**, meist 4 Lanes, direkt an CPU oder Chipsatz |
| Protokoll | **AHCI** (Advanced Host Controller Interface): 1 Befehlswarteschlange mit 32 Befehlen | **NVMe** (Non-Volatile Memory Express): bis 65.535 Warteschlangen mit je bis 65.536 Befehlen, für Flash gebaut |
| Leistung | ca. 550–600 MB/s | PCIe 3.0 x4 ca. 3.500 MB/s, PCIe 4.0 x4 ca. 7.000 MB/s, PCIe 5.0 x4 ca. 14.000 MB/s; mehr IOPS, geringere Latenz |
| Einsatzfälle | Büro-PC, Aufrüstung älterer Rechner (2,5-Zoll-Schacht), günstiger Datenspeicher | CAD/3D und Videoschnitt, Datenbank- und Virtualisierungsserver, schnelles Systemlaufwerk |

⚠️ **M.2 ist eine Bauform, kein Protokoll:** eine M.2-SSD kann über SATA **oder** über NVMe angebunden sein.
Jede PCIe-Generation verdoppelt ungefähr die Datenrate je Lane.

**Engpass (Flaschenhals) erkennen:** Der Engpass ist die Komponente, die zuerst an ihre Grenze kommt und das ganze System
bremst. Erst messen (Task-Manager / Ressourcenmonitor: Auslastung von CPU, Arbeitsspeicher, Datenträger, GPU-Speicher), dann kaufen.

| Symptom (z. B. mehrere CAD-Projekte offen) | Ursache | Maßnahme |
|---|---|---|
| Arbeitsspeicher ~100 %, Datenträger dauerhaft ausgelastet | RAM voll → Auslagerung (Swapping) auf die SSD | RAM aufrüsten (z. B. 32/64 GB) |
| GPU-Speicher voll, Darstellung ruckelt | VRAM zu klein | Grafikkarte mit mehr VRAM |
| Laden/Speichern dauert lange | SATA-SSD oder HDD zu langsam | NVMe-SSD |
| Takt fällt unter Dauerlast, Lüfter laut | Überhitzung (Thermal Throttling) | Kühlung reinigen, Wärmeleitpaste erneuern |
| CPU dauerhaft ~100 % | zu wenige Kerne/Threads | CPU mit mehr Kernen |

**Netzteil berechnen:** Leistung aller Komponenten addieren (CPU, Grafikkarte, Mainboard, RAM, SSD, Lüfter) und **20–30 %
Reserve** aufschlagen; dann die nächstgrößere übliche Netzteilgröße wählen.
Beispiel: 125 + 220 + 50 + 10 + 10 + 15 = 430 W · 1,3 = 559 W → **650-W-Netzteil**.
Das **80-PLUS-Siegel** (Bronze bis Titanium) beschreibt den **Wirkungsgrad**, nicht die Leistung: Gold verschwendet weniger
Energie als Wärme, liefert aber nicht mehr Watt.
Ein **zu schwaches Netzteil** führt zu Abstürzen, Neustarts oder Abschalten unter Last (Spannungseinbruch, Überlastschutz),
lässt stärkere Grafikkarten nicht zu und altert schneller (Dauerbetrieb an der Grenze, Hitze).

⚠️ **Merksatz:** Erst Anforderungen, dann Budget – und den Engpass messen, bevor eine Komponente gekauft wird.

### Binäre und dezimale Präfixe

Die häufigste Fehlerquelle beim Rechnen mit Datenmengen: **1 kB und 1 KiB sind nicht dasselbe.**

| | **Dezimal (SI)** | **Binär (IEC)** |
|---|---|---|
| Basis | Zehnerpotenzen | Zweierpotenzen |
| Kilo | **1 kB = 10³ = 1.000 Byte** | **1 KiB (Kibibyte) = 2¹⁰ = 1.024 Byte** |
| Mega | 1 MB = 10⁶ = 1.000.000 | 1 MiB (Mebibyte) = 2²⁰ = 1.048.576 |
| Giga | 1 GB = 10⁹ | 1 GiB (Gibibyte) = 2³⁰ = 1.073.741.824 |
| Tera | 1 TB = 10¹² | 1 TiB (Tebibyte) = 2⁴⁰ = 1.099.511.627.776 |

⚠️ **Merkregel: Das „bi" steht für binär.** Ki**bi**, Me**bi**, Gi**bi**, Te**bi** sind
Zweierpotenzen; k, M, G, T ohne „bi" sind Zehnerpotenzen.

⚠️ **Warum das praktisch wichtig ist:** Festplattenhersteller rechnen **dezimal** (1 TB =
10¹² Byte), Betriebssysteme zeigen oft **binär** an. Eine „1-TB"-Platte hat
deshalb rund **931 GiB** — sie ist nicht kleiner geworden, sie wird nur anders gezählt. Windows schreibt dabei
„931 **GB**", rechnet aber binär und meint GiB.
Rechenweg: 1.000.000.000.000 Byte ÷ 1.073.741.824 Byte ≈ **931 GiB**.

⚠️ **Und: 1 Byte = 8 Bit.** Übertragungsraten werden in **Bit** pro Sekunde angegeben
(100 Mbit/s), Dateigrößen in **Byte**. Wer das verwechselt, rechnet um den Faktor 8 falsch.

### Barrierefreier Zugriff

**Hilfsmittel am Arbeitsplatz — was bei stark herabgesetzter Sehschärfe konkret hilft:**
**Screenreader** (Vorlesesoftware wie **NVDA** oder **JAWS**), dazu Alt-Texte für Bilder und ein
Test aller Anwendungen auf Kompatibilität · **Bildschirmlupe/Zoom** auf 200–300 % · **hoher
Kontrast** und dunkle Themes · größerer Bildschirm mit hoher Auflösung · **Tastatur-Navigation**
statt Mausbedienung, ergänzend Trackball oder Spracheingabe · **Braillezeile** (zeigt den Text in fühlbarer Punktschrift).
⚠️ **Ein Hilfsmittel allein genügt nicht** — geprüft wird immer die Kette aus Ausgabe (sehen oder
hören), Eingabe (bedienen) und Software (unterstützt sie das überhaupt).

**Hilfsmittel bei Hörbehinderung und für die Bedienung per Sprache:** **Untertitel** bzw.
Live-Transkription in Videokonferenzen · **optische statt akustischer Signale** (ein Hinweis
blinkt, statt zu piepen) · **Headset oder Lautsprecher mit kräftiger Lautstärke**, bei
Hörgeräten eine direkte Kopplung per Bluetooth · **Mikrofon bzw. Headset für die
Spracheingabe**, wenn Tastatur und Maus nicht bedienbar sind. ⚠️ Bei Gehörlosigkeit hilft kein
Lautsprecher – dann zählen Text und Bild.

Die **BITV** (Barrierefreie-Informationstechnik-Verordnung) bindet **öffentliche Stellen des Bundes** und verlangt für deren Websites und IT-Anwendungen Barrierefreiheit. Daneben stehen zwei weitere Rechtsgrundlagen – sie regeln **verschiedene Dinge** und ersetzen einander nicht:

- **§ 164 Abs. 4 SGB IX – der Arbeitsplatz des Beschäftigten:** Der Arbeitgeber richtet den Arbeitsplatz eines schwerbehinderten Beschäftigten behinderungsgerecht ein. Das gilt in jedem Unternehmen.
- **BFSG (Barrierefreiheitsstärkungsgesetz) – das Produkt für den Verbraucher:** Seit dem **28.06.2025** müssen auch **private** Unternehmen bestimmte Produkte und Dienstleistungen barrierefrei anbieten – unter anderem Online-Shops, E-Books, Bankdienstleistungen und Selbstbedienungsterminals. Kleinstunternehmen (unter 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme) sind bei Dienstleistungen ausgenommen. Das BFSG setzt den European Accessibility Act um.

⚠️ **Merke die Zuordnung:** **BITV** = öffentliche Stellen des Bundes · **BFSG** = private Anbieter gegenüber Verbrauchern · **§ 164 SGB IX** = eigener Beschäftigter am Arbeitsplatz.

Die technischen Mittel sind in allen drei Fällen dieselben:
- Bildschirmvergrößerung, hoher Kontrast, Sprachausgabe (Text-to-Speech)
- Tastaturnavigation ohne Maus, Untertitel bei Videos
- Webseiten: WCAG (Web Content Accessibility Guidelines) 2.1, i. d. R. Konformitätsstufe AA

**Ergonomie am Bildschirmarbeitsplatz (ArbStättV, Anhang Nummer 6)**

Die **Arbeitsstättenverordnung** schreibt die Gestaltung von Bildschirmarbeitsplätzen vor.
Die Richtwerte, die in Prüfungen abgefragt werden:

| Maß | Richtwert |
|---|---|
| **Sehabstand** zum Bildschirm | **50–70 cm** |
| **Ellenbogenwinkel** | ca. **90°** |
| **Kniewinkel** | ca. **90°** |
| **Bildschirmoberkante** | auf oder **leicht unter** Augenhöhe |
| **Blickwinkel** | etwa 30–35° **unter** der Waagerechten (ASR A6); verbreitet ist auch der ältere Wert 15–20° |

⚠️ **Der Bildschirm muss ENTSPIEGELT sein, nicht spiegelnd.** Spiegelungen blenden und ermüden
die Augen — das ist die klassische Falschantwort in Prüfungsaufgaben.
Weiter gefordert: blendfreie Beleuchtung und ausreichend Bewegungsfläche.
Empfohlen (ASR A6): **höhenverstellbarer Tisch** (Wechsel zwischen Sitzen und Stehen).

Weitere Auswahlkriterien für Monitore: ausreichende **Größe und Auflösung** für die Arbeitsaufgabe (z. B. 24 Zoll, Full HD oder höher), **flimmerfrei**, Blaulichtfilter.
Der Bildschirm steht **seitlich** (im rechten Winkel) zum Fenster, nicht mit Blick zum Fenster und nicht mit dem Fenster im Rücken, sonst blenden oder spiegeln die Lichtquellen.

### Gütesiegel für Energieeffizienz

- **Energy Star:** International anerkannt, Mindestanforderungen für Stromverbrauch. Das Siegel stammt aus den USA und gilt dort weiter. Die EU machte bis Februar 2018 mit. Seitdem schreibt sie den Energy Star bei öffentlichen Einkäufen nicht mehr vor
- **Blauer Engel:** Deutsches Gütesiegel, hohe Umweltstandards, Langlebigkeit
- **EPEAT:** Electronic Product Environmental Assessment Tool, auch Recyclingfähigkeit bewertet
- **80 PLUS:** Effizienzsiegel für Netzteile; mit steigender Stufe (Bronze → Silver → Gold → Platinum → Titanium) steigt der garantierte Wirkungsgrad von ca. 82 % bis über 92 % (abhängig von Auslastung). Oberhalb von Titanium gibt es inzwischen die Stufe **Ruby**, die vor allem für Rechenzentren gedacht ist

### Übertragungsraten und Rechenbeispiele

**Formel:** Übertragungszeit = Datenmenge / Übertragungsrate

**Wichtig:** Unterscheidung zwischen dezimalen (kB = 1000 B) und binären (KiB = 1024 B) Einheiten; 1 Byte = 8 Bits.

**In drei Schritten:** 1. Datenmenge in Bit umrechnen (Byte × 8). 2. Beide Werte auf dieselbe Vorsilbe bringen (z. B. Mbit). 3. Teilen.

**Beispiel 1:**  
Eine 2,5 GB große Datei soll über eine 50 Mbit/s-Internetleitung übertragen werden.

- 2,5 GB = 2,5 × 1.000 × 1.000 × 1.000 Byte = 2.500.000.000 Byte
- 2.500.000.000 Byte × 8 = 20.000.000.000 Bit = 20.000 Mbit
- Zeit = 20.000 Mbit ÷ 50 Mbit/s = 400 Sekunden ≈ 6 Minuten 40 Sekunden

(Hinweis: IHK-Aufgaben können dezimal (GB = 1 Mrd. Byte) oder binär (GiB = 1024³ Byte) rechnen; Aufgabentext beachten!)

**Speicherbedarf unkomprimierter Bilder (Bilddaten):** Breite × Höhe × Farbtiefe ÷ 8 = Größe in Byte. Die **Farbtiefe** sagt, wie viele Bit
ein Bildpunkt (Pixel) braucht; üblich sind 24 Bit, also 3 Byte.

Beispiel: 1.920 × 1.080 Pixel mit 24 Bit
- 1.920 × 1.080 = 2.073.600 Pixel
- 2.073.600 × 24 Bit = 49.766.400 Bit
- 49.766.400 ÷ 8 = 6.220.800 Byte ≈ **6,22 MB**

**Speicherbedarf eines Videos:** Datenrate × Dauer in Sekunden ÷ 8. Beispiel: 8 Mbit/s über 10 Minuten: 8 × 600 = 4.800 Mbit, ÷ 8 = **600 MB**.

⚠️ **Typische Falle:** Die Farbtiefe steht in **Bit**, das Ergebnis wird in **Byte** verlangt. Das Teilen durch 8 nicht vergessen.

### Strom, Spannung, Leistung und Energiekosten

**Grundformeln:**
- P (Watt) = U (Volt) × I (Ampere)  
- E (Kilowattstunden) = P (Watt) ÷ 1000 × t (Stunden)  
- Kosten = E × Strompreis (€/kWh)

**Wirkungsgrad:** η (eta) = P_out / P_in × 100%  
P_out ist die nutzbare **Ausgangsleistung**, P_in die zugeführte **Eingangsleistung**; der
Wirkungsgrad ist also das **Verhältnis** der beiden. Die Differenz geht als Wärme verloren.
Beispiel 80 PLUS Gold (η = 90 %): Bei 1000 W Leistungsaufnahme werden nur 900 W genutzt, 100 W gehen als Wärme verloren.

**Rückwärts gerechnet:** P_in = P_out ÷ η. Braucht ein Server 450 W und hat sein Netzteil η = 90 %, zieht er
450 W ÷ 0,90 = **500 W** aus der Steckdose.

⚠️ **Typische Falle:** Hier 450 × 0,90 = 405 W zu rechnen, ist falsch. Aus der Steckdose kommt immer **mehr**, als das Gerät nutzt. Für die Stromkosten zählt die Eingangsleistung.

**Beispiel 2: Energiekosten eines Office-PCs**
- Leistungsaufnahme: 150 W
- Betriebsdauer: 8 Stunden täglich
- Arbeitstage pro Jahr: 220 Tage
- Strompreis: 0,35 €/kWh

Rechnung:
- Jahresbetrieb: 150 W × 8 h × 220 Tage = 264.000 Wh = 264 kWh/Jahr
- Jahreskosten: 264 kWh × 0,35 €/kWh = 92,40 €/Jahr
- **Nutzungsdauer (5 Jahre):** 92,40 € × 5 = 462,00 €

⚠️ **Typische Falle:** Watt durch 1.000 teilen, bevor mit dem Preis je kWh gerechnet wird. Und auf die Zeit achten: Ein Büro-PC läuft an etwa 220 Arbeitstagen, ein Server an 365 Tagen rund um die Uhr.

---

## 3.4 Wirtschaftlichkeit von IT-Systemen beurteilen {#34-wirtschaftlichkeit-von-it-systemen}

**Einordnung:** Taxonomiestufe 3–4 (Analyse, Beurteilung). Kundenberatung erfordert Kostenvergleiche und Rentabilitätsanalysen.

### Kostenarten

**Anschaffungskosten (CAPEX – Capital Expenditure)**  
Einmalige Ausgaben für Hard- und Software (z. B. Kauf eines Servers für 5.000 €).

**Betriebskosten (OPEX – Operational Expenditure)**
- Strom, Kühlung, Gebäudemiete für Datacenter
- Wartung, Support, Reparaturen
- Versicherungen, Lizenzgebühren
- Mitarbeiterschulungen

**Variable Kosten:** Hängen von der Nutzung ab (z. B. Pay-per-Use, Datenverkehr in der Cloud).

**Fixe Kosten:** Unabhängig von Auslastung (z. B. Server-Leasing 500 €/Monat).

**Lizenzkosten:** Ermäßigungen durch Volumenlizenzverträge (z. B. Microsoft Campus-Lizenz).

**Finanzierungskosten:** Bei einem Kredit kommen die Zinsen zum Kaufpreis dazu. Beispiel: 6.000 € zu 4 % im Jahr, Laufzeit 3 Jahre, Rückzahlung am Ende in einer Summe: 6.000 × 4 % = 240 € im Jahr, × 3 = 720 € Zinsen, zusammen **6.720 €**.

### Erwerbsmodelle im Vergleich

| Modell | Kaufpreis | Monatlich | Wartung | Eigentum | Flexibilität |
|--------|-----------|-----------|---------|----------|--------------|
| **Kauf** | Hoch | — | Selbst | Ja | Niedrig |
| **Leasing** | — | Mittel | Je nach Vertragsart | Nein | Mittel |
| **Finanzierung** | Teilweise | Mittel-Hoch | Selbst | Ab Bezahlung | Mittel |
| **Pay-per-Use** | — | Niedrig-Hoch | Provider | Nein | Hoch |

Zur Zeile Leasing: Beim **Operating-Leasing** wartet und versichert der Leasinggeber, beim **Finanzierungsleasing** der Leasingnehmer (Modul 07, Abschnitt 7.1 – Vertragsarten im IT-Kontext). In Rechenaufgaben deshalb zuerst nachsehen, ob die Betriebskosten in der Rate enthalten sind.

⚠️ **Typische Falle:** Leasingraten sind meist **monatlich**, Betriebskosten **jährlich** angegeben. Erst alles auf dieselbe Laufzeit bringen (Monate = Jahre × 12), dann vergleichen. Den Restwert nur beim Kauf abziehen, denn geleaste Geräte gehören dem Leasinggeber.

**Beispiel 3: Kostenvergleich Kauf vs. Leasing (3 Jahre)**

Szenario: Server-System für KMU, Anschaffungspreis 8.000 €

**Kauf:**
- Anschaffung: 8.000 €
- Betriebskosten pro Jahr: 1.500 € (Strom, Wartung, Support)
- 3 Jahre Betrieb: 8.000 € + (1.500 € × 3) = 12.500 €
- Restwert nach 3 Jahren (30%): −2.400 €
- **Gesamtkosten:** 10.100 €

**Leasing:**
- Leasingrate: 250 €/Monat
- 3 Jahre (36 Monate): 250 € × 36 = 9.000 €
- Betriebskosten: 500 €/Jahr (Support durch Leasinggeber)
- 3 Jahre: 500 € × 3 = 1.500 €
- **Gesamtkosten:** 10.500 €

**Ergebnis:** Der Kauf ist in diesem Fall um 400 € günstiger. Vorteil des Leasings: Flexibilität, Planungssicherheit, keine Kapitalbindung. Vorteil des Kaufs: geringere Gesamtkosten bei langen Laufzeiten, Eigentum/Restwert.

### Preis-Leistungs-Verhältnis und Angebotsvergleich

**Preis-Leistungs-Verhältnis (PLV):** (Leistung in Punkten) / (Preis in €)  
Je höher der Wert, desto mehr Leistung gibt es je Euro. Beispiel: 9.000 Punkte ÷ 600 € = 15 Punkte je Euro; 10.000 Punkte ÷ 800 € = 12,5 Punkte je Euro. Das erste Gerät hat das bessere Verhältnis, obwohl es langsamer ist.

**Qualitativer Vergleich:**
- Herstellerreputation, Sicherheit, Datenschutz
- Support-Qualität, Verfügbarkeit von Ersatzteilen
- Zukunftssicherheit (längere Software-Updates)

**Quantitativer Vergleich:**
- CPU-Leistung (Punkte aus einem Benchmark, also einem genormten Leistungstest)
- Speicher (GB RAM, TB Datenspeicher)
- Durchsatz (Mbit/s, Transaktionen/Sekunde)

**Nutzwertanalyse (NWA):** Gewichtet qualitative und quantitative Kriterien (wird ausführlich in Modul 02 behandelt; hier: Schema kennen).

Beispiel:

| Kriterium | Gewicht | Angebot A (Punkte) | Angebot B (Punkte) |
|-----------|---------|--------------------|--------------------|
| Leistung | 40% | 8 → 3,2 | 9 → 3,6 |
| Preis | 30% | 9 → 2,7 | 7 → 2,1 |
| Support | 20% | 7 → 1,4 | 9 → 1,8 |
| Energieeffizienz | 10% | 6 → 0,6 | 8 → 0,8 |
| **Gesamtnutzwert** | — | **7,9** | **8,3** |

So wird gerechnet: Punkte × Gewicht, z. B. Leistung bei A: 8 × 0,40 = 3,2. Die Spalte ergibt zusammen den Gesamtnutzwert.

→ Angebot B hat trotz des höheren Preises den höheren Nutzwert und passt besser zu den Anforderungen.

⚠️ **Typische Falle:** Der Nutzwert ist eine Punktzahl, kein Geldbetrag. Er sagt nicht, welches Angebot billiger ist; das zeigt die TCO.

### Break-even-Punkt

**Break-even** ist die Menge, ab der sich etwas rechnet. Klassisch (Gewinnschwelle) decken die
Erlöse dort genau die Kosten:

> **Break-even-Menge = Fixkosten ÷ Deckungsbeitrag je Stück** (Deckungsbeitrag = Preis je Stück − variable Kosten je Stück)

Im **Angebotsvergleich** ist es der Punkt, an dem zwei Angebote **gleich teuer** sind:

> **Break-even-Menge = Unterschied der Fixkosten ÷ Unterschied der variablen Kosten je Einheit**

**Beispiel:** Angebot A ist ein Kauf für einmalig 4.800 € ohne weitere Kosten, Angebot B kostet
0,25 € je Auswertung ohne Grundgebühr (Pay-per-Use). 4.800 € ÷ 0,25 € = **19.200 Auswertungen**.
Darunter ist B günstiger, bei genau 19.200 kosten beide gleich viel, darüber ist der Kauf
günstiger. Welches Angebot besser ist, hängt also von der erwarteten Nutzungsmenge ab.

### Total Cost of Ownership (TCO)

**Der Kaufpreis ist nicht der Preis.** Die TCO (Gesamtkosten des Eigentums) rechnet alle Kosten
zusammen, die ein System über seinen **Lebenszyklus** verursacht – von der Beschaffung bis zur
Entsorgung.

| Phase | Kostenpositionen |
|---|---|
| **Beschaffung** | Anschaffung, Lieferung, Installation, Erstschulung |
| **Betrieb** | Strom, Kühlung, Lizenzen, Wartung, Support, Ausfallkosten |
| **Ende der Nutzung** | Rückbau, Datenlöschung, **Entsorgung/Recycling** – abzüglich Restwert |

**Formel für Kostenvergleiche:**

> **TCO = Anschaffung + (Betriebskosten × Jahre) + Entsorgung − Restwert**

⚠️ **Die Entsorgung gehört dazu**, auch wenn sie in vielen Aufgaben mit 0 € angesetzt wird und
in der Kurzform deshalb fehlt. **Nicht** zur TCO gehören die Preise **anderer** Angebote – das ist
der Angebotsvergleich, nicht die TCO eines Systems.

**Beispiel (Zahlen aus Beispiel 3):** 8.000 € Anschaffung, 1.500 €/Jahr Betrieb, 30 % Restwert,
3 Jahre → 8.000 + 4.500 − 2.400 = **10.100 €** bei einer Entsorgung von 0 €. Fielen 300 €
Entsorgung an, wären es 10.400 €.

⚠️ **TCO ist eine Betrachtung über die ganze Nutzungsdauer.** Ein Gerät mit niedrigem Kaufpreis
und hohem Stromverbrauch kann über fünf Jahre teurer sein als das teurere, sparsamere – genau
darauf zielen die IHK-Aufgaben zum Gerätevergleich.

### ROI und Amortisationszeit

Die TCO zählt nur **Kosten**. ROI und Amortisationszeit beziehen zusätzlich die **Rückflüsse** ein –
das, was die Investition einspart oder zusätzlich einbringt (z. B. weniger Personal-, Lager- oder
Stromkosten).

- **ROI (Return on Investment – Kapitalrendite):** setzt die Rückflüsse ins Verhältnis zu den
  Investitionskosten. Je nach Formel als Faktor über die Nutzungsdauer (Rückflüsse ÷
  Investitionskosten) oder als Rendite in % pro Jahr.
- **Amortisationszeit** (Tilgungs-, Abzahlungsdauer): die Zeit, bis die Investitionskosten durch
  die Rückflüsse wieder hereingeholt sind.

> **Amortisationszeit = Investitionskosten ÷ jährliche Rückflüsse**

**Beispiel:** Ein Warenwirtschaftssystem kostet 100.000 € und spart jährlich 67.000 €;
Nutzungsdauer 3 Jahre. ROI = 3 × 67.000 ÷ 100.000 = **2,01** · Amortisationszeit = 100.000 ÷
67.000 ≈ **1,49 Jahre ≈ 17,9 Monate** (gleichwertig: 36 Monate ÷ 2,01).

Häufig wird der ROI als Prozentwert mit dem **Gewinn** gerechnet: **ROI = Gewinn ÷ eingesetztes Kapital × 100**.
Im Beispiel: Gewinn = 3 × 67.000 − 100.000 = 101.000 €, ROI = 101.000 ÷ 100.000 × 100 = **101 %** über drei Jahre.

⚠️ **Typische Falle:** Faktor 2,01 und 101 % beschreiben dieselbe Investition. Zuerst in der Aufgabe nachsehen, welche Formel gilt.

**Bewertung:**
- Die Amortisationszeit muss **kürzer als die Nutzungsdauer** sein – sonst ist das System ersetzt,
  bevor es sich bezahlt gemacht hat. Bei IT liegt die Nutzungsdauer oft nur bei rund drei Jahren.
- **Je kürzer, desto geringer das Risiko**, weil weniger von unsicheren Zukunftszahlen abhängt.
- ⚠️ **Grenze der statischen Rechnung:** Sie sagt nichts über die Rückflüsse **nach** der
  Amortisation – also nichts über den Gesamtgewinn – und lässt Zinsen außer Acht. Sie misst das
  Risiko, nicht die Rentabilität.

### Wertschöpfung

**Definition:** Wertschöpfung ist die **Differenz zwischen dem Wert der erbrachten Leistung und
den von Dritten bezogenen Vorleistungen.** **Vorleistungen** sind alles, was zugekauft und nicht
im eigenen Betrieb erzeugt wurde — Hardware, Lizenzen, Fremdleistungen.
►► **Rechenschema:** Verkaufserlös − Vorleistungen = Wertschöpfung. Wer 12.000 € Hardware und
3.000 € Lizenzen einkauft und die installierte Lösung für 22.000 € verkauft, schöpft **7.000 €**
Wert — das ist die eigene Leistung: Planung, Installation, Einweisung, Gewährleistung.
**Wertschöpfungsquote** = Wertschöpfung ÷ Gesamtleistung (hier der Verkaufserlös) × 100, also 7.000 ÷ 22.000 × 100 ≈ **31,8 %**.
⚠️ **Nicht mit Gewinn verwechseln:** von der Wertschöpfung gehen noch Löhne und Gemeinkosten ab.

**Wertschöpfungskette:** Die Leistung eines Unternehmens entsteht in einer Folge von **Kernprozessen** –
**Beschaffung → Produktion → Absatz** –, die direkt Wert am Produkt schaffen. **Unterstützungsprozesse** (IT, Personal,
Verwaltung) wirken nur indirekt: nicht weniger wichtig, aber ohne Wert am Produkt selbst.
**Wertschöpfungstiefe:** der Anteil der Leistung, den das Unternehmen selbst erbringt. Die Entscheidung **Make or Buy**
(selbst erstellen oder zukaufen) legt sie fest: **Outsourcing** – z. B. den IT-Betrieb an einen Dienstleister geben – macht
aus eigener Leistung eine Vorleistung und **senkt die Wertschöpfungstiefe**.
Typische **Kriterien für Make or Buy:** Kostenvergleich, Kernkompetenz (selbst, was Wettbewerbsvorteil bringt), Qualität, Abhängigkeit vom Dienstleister, Datenschutz, vorhandene Kapazität. Kernprozesse heißen auch primäre, Unterstützungsprozesse auch unterstützende Aktivitäten.

Nicht nur Kosten senken, sondern auch Mehrwert schaffen:
- Produktivitätssteigerung (Zeit pro Vorgang ↓)
- Fehlerreduktion (Audit-Kosten ↓)
- Skalierbarkeit (Zukünftiges Wachstum ermöglicht)
- Wettbewerbsvorteil (USP, *unique selling proposition*: ein Merkmal, das nur dieses Angebot hat)

---

## Typische IHK-Aufgabenstellungen

1. **"Vergleichen Sie zwei angebotene Laptops anhand von Leistung, Energieverbrauch und Kosten über 4 Jahre."**  
   → Berechnen Sie Gesamtbetriebskosten (TCO – Total Cost of Ownership), nutzen Sie Leistungsdaten aus Prospekten.

2. **"Welche Netzwerkkomponenten benötigt eine Filiale mit 50 Arbeitsplätzen?"**  
   → Skizzieren Sie Switch, Gateway, Access Points, berücksichtigen Sie Redundanz.

3. **"Begründen Sie, ob ein Unternehmen Software eher kaufen oder leasen sollte."**  
   → Stellen Sie wirtschaftliche und organisatorische Argumente dar (Flexibilität, Planbarkeit).

4. **"Berechnen Sie die Datenübertragungszeit für ein 10 GB Backup über 100 Mbps VDSL."**  
   → Achten Sie auf korrekte Bit/Byte-Umrechnung und Dezimal/Binär-Konvention.

5. **"Skizzieren Sie das Netz einer Filiale als Stern-Topologie und benennen Sie den Single Point of Failure."**  
   → (Die Topologie ist AP2-Stoff und kommt in der LF3-Klausur vor, der Single Point of Failure zählt auch für AP1.) Zentraler Switch, daran Client-PCs und Server, Router zum Internet. Ausfallpunkt ist der Switch; Gegenmittel Redundanz und USV.

---

## Merksätze und Eselsbrücken

- **OSI-Schichten (von oben, 7 → 1):** *Alle Priester Saufen Tequila Nach Der Predigt* (Anwendung → Darstellung/Presentation → Sitzung → Transport → Vermittlung/Network → Sicherung/Data Link → Bitübertragung/Physical)

- **Energieeffizienz:** *Je höher der Wirkungsgrad η, desto weniger Energie geht als Wärme verloren.*

- **Wirtschaftlichkeit:** *TCO = Anschaffung + (Betriebskosten × Jahre) + Entsorgung − Restwert*

- **Datenmengen-Umrechnung:** *1 kB = 1000 B (dezimal) oder 1 KiB = 1024 B (binär); 1 Byte = 8 Bit*

- **Topologien:** *Stern hat eine Mitte, Bus hat eine Leitung, Ring hat einen Kreis, Mesh hat viele Wege.*

- **Ausfall merken:** *Im **Stern** trifft ein Kabelbruch **einen**, im **Bus** trifft er **alle**.* Dafür steht im Stern bei Ausfall der Mitte das ganze Netz.

- **Hub gegen Switch:** *Der **Hub** ruft in den Raum, der **Switch** spricht den Richtigen an.*

---

## Selbsttest

<details>
<summary><strong>Frage 1: Hardware-Begriffe</strong></summary>

Ordnen Sie folgende Komponenten ihrer Funktion zu:
- UEFI
- SSD
- Gateway
- Grafikkarte

A) Schnittstelle zwischen zwei Netzwerkdomänen  
B) Speichermedium ohne bewegliche Teile  
C) Firmware für Hardware-Initialisierung  
D) Verarbeitet grafische Daten  

**Lösung:** UEFI → C, SSD → B, Gateway → A, Grafikkarte → D

</details>

<details>
<summary><strong>Frage 2: Datenübertragung</strong></summary>

Eine Datei von 3 GB soll über eine 25 Mbit/s-Leitung übertragen werden. Wie lange dauert das?

- 3 GB = 3 × 1.000.000.000 Byte = 3.000.000.000 Byte
- 3.000.000.000 Byte × 8 = 24.000.000.000 Bit = 24.000 Mbit
- Zeit = 24.000 Mbit ÷ 25 Mbit/s = 960 Sekunden = 16 Minuten

**Lösung:** 960 Sekunden oder 16 Minuten

</details>

<details>
<summary><strong>Frage 3: Energiekosten</strong></summary>

Ein Server nimmt durchgehend 400 W auf (24/7, 365 Tage). Strompreis: 0,40 €/kWh. Wie viel kostet der Betrieb im ersten Jahr?

- Jahresstunden: 24 h × 365 Tage = 8.760 h
- Jahresenergie: 400 W × 8.760 h = 3.504.000 Wh = 3.504 kWh
- Kosten: 3.504 kWh × 0,40 €/kWh = 1.401,60 €

**Lösung:** 1.401,60 €/Jahr

</details>

<details>
<summary><strong>Frage 4: OSI-Modell</strong></summary>

In welcher OSI-Schicht arbeiten folgende Protokolle?
- DNS
- Ethernet
- TCP
- IP
- SSH

**Lösung:**
- DNS: Schicht 7 (Anwendung)
- Ethernet: Schicht 2 (Sicherung) (und Schicht 1)
- TCP: Schicht 4 (Transport)
- IP: Schicht 3 (Vermittlung)
- SSH: Schicht 7 (Anwendung)

</details>

<details>
<summary><strong>Frage 5: Kauf vs. Leasing</strong></summary>

Ein Unternehmen plant Anschaffung von Workstations (je 2.000 € Kaufpreis) für 5 Jahre. Betriebskosten: 300 €/Jahr pro Workstation. Leasing-Alternative: 60 €/Monat pro Workstation (Betriebskosten inklusive). 

Welche Variante ist über 5 Jahre pro Workstation günstiger — und um wie viel?

**Lösung:**
- Kosten pro Workstation über 5 Jahre:
  - **Kauf:** 2.000 € + (300 € × 5) = 3.500 €
  - **Leasing:** 60 € × 60 Monate = 3.600 €
- **Der Kauf ist um 100 € pro Workstation günstiger** (bei 20 Workstations: 2.000 € Ersparnis).
- Zusatzargument: Beim Kauf käme ggf. noch ein Restwert hinzu; beim Leasing sind dafür Wartung/Austausch und Liquiditätsschonung Vorteile.

</details>

<details>
<summary><strong>Frage 6: Stern-Topologie und Ausfall</strong></summary>

In einem Büronetz sind zwölf Arbeitsplätze, ein Server und ein Router an einem zentralen Switch angeschlossen.

a) Welche Topologie liegt vor?
b) Was passiert, wenn das Kabel eines einzelnen Arbeitsplatzes bricht?
c) Was passiert, wenn der Switch ausfällt?
d) Nennen Sie zwei Maßnahmen gegen den Ausfall aus c).

---

**Lösung:**

a) **Stern-Topologie** — alle Geräte hängen einzeln an einem zentralen Verteiler.

b) **Nur dieser eine Arbeitsplatz ist offline.** Alle anderen Geräte kommunizieren unverändert weiter.

c) **Das gesamte Netz steht.** Auch intakte PCs erreichen einander nicht mehr, weil jede Verbindung über den Switch läuft — der Switch ist der **Single Point of Failure**.

d) **Redundanter zweiter Switch** (Ausweichpfad) und **USV für den Verteilerschrank** (Schutz gegen Stromausfall). Auch zulässig: Ersatzgerät vorhalten, Wartungsvertrag mit kurzer Reaktionszeit.
</details>

---

**Lernziele erreicht?**
- [x] Marktgängige Hard- und Software unterscheiden und beurteilen können
- [x] IT-Systeme Einsatzbereichen zuordnen
- [x] Leistungsdaten auslesen und interpretieren
- [x] Energieeffizienz quantifizieren
- [x] Wirtschaftlichkeit vergleichend darstellen
- [x] Rechenbeispiele (Datenübertragung, Energiekosten, Kostenvergleich) beherrschen
`,"04":`# Modul 04 – IT-Lösungen, Software, Programmierung

## Modulübersicht

Dieses Modul behandelt den IHK-Fragenkomplex 04 „Entwickeln, Erstellen und Betreuen von IT-Lösungen" aus dem Prüfungskatalog 2. Auflage 2024 für die Abschlussprüfung Teil 1 (AP1) Fachinformatiker Systemintegration. Der Schwerpunkt liegt auf der Konzeptionierung und Konfiguration von IT-Systemen, bedarfsgerechter Hardware- und Softwareauswahl, Lizenzierungsfragen, Installationsaktivitäten, Programmiergrundlagen. Dazu kommen einfache ER-Modelle für Datenbanken.

**Hinweis:** Nicht AP1 sind Normalformen und SQL in Abschnitt 4.8 sowie Struktogramm und PAP in 4.7. Einfache ER-Modelle (4.8) gehören zur AP1. Normalformen und SQL dienen als Grundlage für die AP2 und für die Übungen der App, Struktogramm und PAP stehen nur zur Ergänzung hier.

## Inhaltsverzeichnis

1. [4.1 IT-Systeme konzeptionieren, konfigurieren, testen und dokumentieren](#41-it-systeme-konzeptionieren)
2. [4.2 Bedarfsgerechte Hardware-Auswahl](#42-hardware-auswahl)
3. [4.3 Bedarfsgerechte Software-Auswahl](#43-software-auswahl)
4. [4.4 Urheberrecht und Lizenzmodelle](#44-urheberrecht-lizenzmodelle)
5. [4.5 Installation, Konfiguration und Netzwerk](#45-installation-konfiguration)
6. [4.6 Programmiersprachen kennen und einordnen](#46-programmiersprachen)
7. [4.7 Programmierwerkzeuge und UML](#47-programmierwerkzeuge)
8. [4.8 Grundlagen relationaler Datenbanken](#48-datenbanken)

---

## 4.1 IT-Systeme konzeptionieren, konfigurieren, testen und dokumentieren können {#41-it-systeme-konzeptionieren}

**Einordnung:** Zentrale Fähigkeit zur systematischen Planung und Umsetzung von IT-Projekten. Taxonomiestufe: Verstehen und Anwenden. Hohe Prüfungsrelevanz in der AP1.

### Bedarfsanalyse

Die Bedarfsanalyse ist die erste Phase eines IT-Projektes:
- **Ziel:** Feststellung, welche IT-Lösung der Auftraggeber benötigt
- **Vorgehen:** Interviews, Fragebogen, Analyse von Geschäftsprozessen
- **Ergebnis:** Klare Anforderungen und Erwartungen dokumentieren

### Lastenheft vs. Pflichtenheft

| Kriterium | Lastenheft | Pflichtenheft |
|-----------|-----------|---------------|
| **Frage** | WAS will der Auftraggeber? | WIE setzt der Auftragnehmer um? |
| **Ersteller** | Auftraggeber (Kunde) | Auftragnehmer (Dienstleister/IT-Unternehmen) |
| **Zweck** | Anforderungsspezifikation | Lösungsspezifikation |
| **Inhalt** | Fachliche Anforderungen, Ziele, Umfang | Technische Architektur, Implementierungsdetails, Termine, Kosten |
| **Verbindlichkeit** | Orientierungsvorgabe | Vertragsbestandteil, verbindlich |

**Merksatz:** Lastenheft = was? (Kunde), Pflichtenheft = wie? (Dienstleister)

**Typische Inhalte des Lastenhefts:** Ist-Zustand und Ziele (Soll-Zustand), funktionale und nichtfunktionale Anforderungen, Rahmenbedingungen (Termine, Budget, Schnittstellen). Servermodelle, Datenbank-Feinkonzept und Kalkulation legt erst der Auftragnehmer fest (Pflichtenheft bzw. Angebot).

| Kriterienart | Bedeutung | Beispiel |
|---|---|---|
| **Musskriterium** | unverzichtbar, wird bei der Abnahme geprüft | „Das System muss Lieferscheine als PDF erzeugen.“ |
| **Kannkriterium** (Wunschkriterium) | wünschenswert, verhandelbar nach Zeit und Budget | „Eine Smartphone-App wäre schön.“ |
| **Abgrenzungskriterium** | was ausdrücklich NICHT zum Auftrag gehört | „Die Lohnbuchhaltung ist nicht Teil des Projekts.“ |

**Funktionale Anforderungen** beschreiben, WAS das System tut (z. B. Belege hochladen). **Nichtfunktionale Anforderungen** beschreiben, WIE GUT es das tut (Antwortzeit, Verfügbarkeit, Sicherheit, Bedienbarkeit) – sie müssen messbar sein, sonst sind sie bei der Abnahme nicht prüfbar.

**Ablauf und Verbindlichkeit:** Bedarfsanalyse → Lastenheft (Auftraggeber) → Pflichtenheft (Auftragnehmer) → Prüfung und Freigabe durch den Auftraggeber → Umsetzung → Abnahme. Mit der Freigabe wird das Pflichtenheft verbindlich; Abweichungen vom Lastenheft muss der Auftraggeber VOR der Freigabe beanstanden, danach läuft eine Änderung über einen Änderungsantrag.

**Prüfen, auswählen, abnehmen:** Vor der Freigabe prüft der Auftraggeber das Pflichtenheft Punkt für Punkt: Ist jedes
Musskriterium aufgegriffen (nicht nur als spätere Option) und jede nichtfunktionale Anforderung **messbar** („99,5 %“
statt „hohe Verfügbarkeit“)? Beim Vergleich von Angeboten gilt: **Ein fehlendes Musskriterium schließt den Anbieter
aus**, auch bei niedrigerem Preis oder mehr erfüllten Kannkriterien – Muss- und Kannkriterien werden nicht gegeneinander
aufgerechnet. Muss das Budget gekürzt werden, entfallen zuerst **Kannkriterien** (nur so viele, wie die Kürzung
verlangt); Musskriterien bleiben. Bei der Abnahme gilt: Ein fehlendes Musskriterium ist nicht abnahmefähig, ein
Kannkriterium ohne Zusage und ein Abgrenzungskriterium sind kein Mangel, ein neuer Wunsch ist ein Änderungsantrag.

### Installation und Einrichtung von Systemen

#### Betriebssystem-Installation
- Wahl des BS (Windows, Linux, macOS) nach Einsatzzweck
- BIOS/UEFI: Firmware zum Hochfahren des Rechners
- Partitionierung: Festplatte in logische Bereiche aufteilen (z. B. C:, D:, Linux-Partitionen)
- Formatierung: Dateisystem erstellen (NTFS, ext4, FAT32)

#### Netzwerkanbindung und IP-Konfiguration

**IPv4 (32 Bit, dezimal):**
- Länge: 4 Oktette, also 4 Zahlen zu je 8 Bit (z. B. 192.168.1.100)
- Private Bereiche (RFC 1918):
  - 10.0.0.0/8 (10.0.0.0 – 10.255.255.255)
  - 172.16.0.0/12 (172.16.0.0 – 172.31.255.255)
  - 192.168.0.0/16 (192.168.0.0 – 192.168.255.255)

**IPv6 (128 Bit, hexadezimal):**
- Format: 8 Blöcke à 4 Hexziffern, durch Doppelpunkt getrennt (z. B. 2001:0db8:85a3::8a2e:0370:7334; \`::\` steht für weggelassene Nullblöcke)
- Link-Local-Adresse: fe80::/10 (Automatische Konfiguration ohne DHCP möglich)

#### Remote Desktop und KI-Software
- Remote Desktop: Fernzugriff auf die grafische Oberfläche eines Rechners (RDP). SSH führt dagegen auf die Kommandozeile.
- KI-Software (Künstliche Intelligenz): Integration von Sprachassistenten, Bildverarbeitung (z. B. ChatGPT, Copilot)

**Remote Desktop einrichten (Windows):** Das **Remote Desktop Protocol (RDP)** überträgt Bildschirm,
Tastatur und Maus eines entfernten Windows-Rechners; Standardport ist **3389** (TCP, zusätzlich UDP).
Schritte am Zielrechner:
1. **Remotedesktop aktivieren** (Einstellungen → System → Remotedesktop). ⚠️ Als Ziel taugt nur
   Windows **Pro, Enterprise oder Education**; Windows Home kann nur als Client eine Verbindung
   aufbauen, aber keine annehmen.
2. Berechtigte Konten in die Gruppe **Remotedesktopbenutzer** aufnehmen – nicht jedes Konto
   bekommt Zugriff.
3. **Netzwerkebenen-Authentifizierung (NLA)** eingeschaltet lassen: Die Anmeldung wird geprüft,
   **bevor** eine Sitzung mit Anmeldebildschirm aufgebaut wird.
4. Die Firewall-Regel für RDP nur aus dem internen Netz erlauben.

⛔ **Port 3389 nie direkt ins Internet freigeben** – offene RDP-Zugänge werden automatisiert nach
schwachen Passwörtern abgesucht. Von außen nur **über VPN** oder ein **RD-Gateway** (das RDP in
HTTPS über Port 443 verpackt).
**SSH** (Secure Shell, Port **22**) ist der verschlüsselte Fernzugriff auf die **Kommandozeile**,
typisch für Linux-Server – ohne grafische Oberfläche.

### IP-Adressierung: Aufbau, Klassen und private Bereiche

Eine **IPv4-Adresse ist 32 Bit lang** und wird als vier Dezimalzahlen von 0 bis 255 notiert
(z. B. 192.168.10.7). Sie zerfällt in zwei Teile: **Netzanteil** und **Hostanteil**. Wo die
Grenze liegt, sagt die **Subnetzmaske** — oder kurz die **CIDR-Notation** \`/24\`, die angibt,
wie viele der 32 Bit zum Netzanteil gehören.

**Adressklassen (am ersten Oktett erkennbar):**

| Klasse | Erstes Oktett | Standardmaske | Typischer Einsatz |
|---|---|---|---|
| **A** | 1 – 126 | /8 (255.0.0.0) | sehr große Netze |
| **B** | 128 – 191 | /16 (255.255.0.0) | mittlere Netze |
| **C** | 192 – 223 | /24 (255.255.255.0) | kleine Netze, Standard im Büro |

Heute legt allein die Subnetzmaske die Grenze fest, die Klassen sind nur noch eine Merkhilfe: \`10.1.2.0/24\` liegt im Bereich der Klasse A, ist aber ein kleines Netz.

⚠️ **127 fehlt in der Tabelle mit Absicht:** \`127.0.0.0/8\` ist für **Loopback** reserviert.
\`127.0.0.1\` ist immer der eigene Rechner — ein Ping darauf testet den TCP/IP-Stack, nicht das Netz.

**Private Adressbereiche nach RFC 1918** — im Internet nicht routbar, deshalb frei verwendbar (ins Internet gelangen die Geräte über **NAT** im Router, der private Adressen auf eine öffentliche umsetzt; siehe Modul 03, 3.1):

| Bereich | CIDR | Adressen |
|---|---|---|
| 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 16.777.216 |
| 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 1.048.576 |
| 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 65.536 |

**Dazu APIPA:** \`169.254.0.0/16\`. Diese Adresse vergibt sich ein Windows-Client **selbst**, wenn
er **keinen DHCP-Server erreicht**. ⚠️ **Eine 169.254er-Adresse ist deshalb ein Befund, keine
Konfiguration** — sie bedeutet fast immer: DHCP antwortet nicht.

### Subnetting: ein Netz in mehrere Netze teilen

Wer ein /24-Netz auf mehrere Abteilungen aufteilen will, **leiht sich Bits vom Hostanteil** und
schlägt sie dem Netzanteil zu. Jedes geliehene Bit **verdoppelt die Zahl der Subnetze und
halbiert die Hosts pro Subnetz**.

**Die drei Formeln:**

\`\`\`
Benötigte Bits n:        2^n ≥ gewünschte Anzahl Subnetze
Neues Präfix:            altes Präfix + n
Nutzbare Hosts:          2^(32 − Präfix) − 2
\`\`\`

⚠️ **Das „− 2" ist Pflicht:** Die **erste** Adresse eines Subnetzes ist die **Netzadresse**, die
**letzte** die **Broadcastadresse**. Beide lassen sich keinem Gerät zuweisen.

**Die Tabelle, die man im Kopf haben sollte (ausgehend von einem /24):**

| Präfix | Subnetzmaske | Subnetze aus einem /24 | Blockgröße | Nutzbare Hosts |
|---|---|---|---|---|
| /24 | 255.255.255.0 | 1 | 256 | 254 |
| /25 | 255.255.255.128 | 2 | 128 | 126 |
| /26 | 255.255.255.192 | 4 | 64 | 62 |
| /27 | 255.255.255.224 | 8 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 16 | 14 |
| /29 | 255.255.255.248 | 32 | 8 | 6 |
| /30 | 255.255.255.252 | 64 | 4 | 2 |

**Rechenbeispiel 1 — vier Subnetze aus 192.168.20.0/24:**
4 Subnetze → 2^2 = 4 → **2 Bits leihen** → neues Präfix **/26**, Maske **255.255.255.192**,
**62 nutzbare Hosts** je Subnetz. Die vier Subnetze beginnen bei **.0, .64, .128 und .192**
(Blockgröße 64).

**Rechenbeispiel 2 — acht Abteilungen aus 172.16.8.0/24:**
8 Subnetze → 2^3 = 8 → **3 Bits** → **/27**, Maske **255.255.255.224**, **30 Geräte** je Subnetz.

**Zu welchem Subnetz gehört ein Host?** Blockgröße bestimmen, dann abwärts runden.
Beispiel: \`192.168.20.135\` bei /26 → Blockgröße 64 → 135 ÷ 64 = 2 Rest 7 → 2 × 64 = 128 → **Subnetz
192.168.20.128/26** (es reicht von .128 bis .191).

**Die vier Eckwerte eines Subnetzes — am Beispiel 10.0.5.0/25:**

| | Adresse | |
|---|---|---|
| Netzadresse | 10.0.5.**0** | nicht vergebbar |
| Erste Host-Adresse | 10.0.5.**1** | |
| Letzte Host-Adresse | 10.0.5.**126** | |
| Broadcastadresse | 10.0.5.**127** | nicht vergebbar |

⚠️ **Häufigster Fehler in Prüfungsaufgaben:** die Netzadresse als „erste verwertbare
Host-Adresse" anzugeben. Die erste Host-Adresse ist **immer Netzadresse + 1.**

**Umgekehrt gefragt: „Ich brauche mindestens 100 Hosts — welches Präfix?"**
/26 hätte nur 62, /25 hat 126 → **/25 ist die geringste ausreichende Maske.** ⚠️ Nicht die
Zahl der Subnetze mit der Zahl der Hosts verwechseln: hier ist der Hostbedarf die Vorgabe.

**Passen Subnetzzahl und Hostbedarf nicht zusammen?** Beide Vorgaben getrennt rechnen. Beispiel: 5 Abteilungen mit
je bis zu 40 Geräten aus einem /24. Fünf Subnetze brauchen 3 Bit (/27, nur 30 Hosts); 40 Hosts brauchen mindestens
/26 (62 Hosts), das ergibt aber nur 4 Subnetze. Ist die Präfixzahl aus der
Subnetzzahl **größer** als die aus dem Hostbedarf (hier 27 > 26), ist der Adressblock zu klein – es braucht einen größeren
(z. B. ein /23, daraus entstehen acht /26-Subnetze). Ist sie kleiner oder gleich, passt beides: 4 Subnetze (/26) mit je
20 Geräten (/27 genügt) gehen mit /26 auf. ⚠️ Plant man mit Wachstum,
rechnet man den **künftigen** Bedarf (28 Geräte + 20 % = 34, aufgerundet) und wählt danach das Präfix.
Aus einer Subnetzmaske wird zuerst das Präfix bestimmt (255.255.255.240 = /28), dann der Block: Das Standardgateway
bekommt häufig die **erste Host-Adresse** (Netzadresse + 1), der DHCP-Bereich umfasst die übrigen Host-Adressen.

### IPv6 in Kürze

Eine **IPv6-Adresse ist 128 Bit lang** und wird als **acht durch Doppelpunkte getrennte Gruppen
zu je vier Hexadezimalziffern** notiert:
\`2001:0db8:0000:0000:0000:ff00:0042:8329\`

**Zwei Kurzschreibregeln:**
- Führende Nullen einer Gruppe dürfen entfallen: \`0042\` → \`42\`
- \`::\` ersetzt eine zusammenhängende Folge von Nullgruppen — ⚠️ **aber höchstens EINMAL pro
  Adresse**, sonst wäre die Länge nicht mehr eindeutig rekonstruierbar.

Kurzform des Beispiels: \`2001:db8::ff00:42:8329\`

**Was man sich merken sollte:**
- **\`fe80::/10\` = Link-Local.** Gilt nur im selben Netzsegment, wird **ohne DHCP** automatisch
  konfiguriert. Das IPv6-Gegenstück zu APIPA — aber im Gegensatz zu APIPA **normal und gewollt**.
- **\`/64\` ist der Regelfall für Endgeräte-Subnetze.** Die unteren 64 Bit bilden die Interface-ID.

### Praxisbeispiel 1: Bedarfsanalyse und Lastenheft

**Szenario:** Ein Mittelständler möchte sein Büronetzwerk modernisieren.
- **Bedarfsanalyse-Ergebnisse:** 25 Mitarbeiter, diverse Betriebssysteme, zentrale Datenverwaltung erforderlich
- **Lastenheft:** „Bereitstellung von aktuellen Windows-11-Arbeitsplätzen mit Netzwerkanbindung, zentrale Datenspeicherung mit Backuplösung, Remote-Zugriff für mobile Mitarbeiter"
- **Pflichtenheft (Auszug):** „Installation von 25 Windows-11-Systemen mit IPv4-Adressen aus dem Bereich 192.168.1.0/24, Dateiserver mit täglicher Datensicherung, VPN-Zugang via OpenVPN"

### Praxisbeispiel 2: IPv6-Konfiguration

Ein Unternehmen plant die Migration zu IPv6. Ein Client erhält die Link-Local-Adresse fe80::1 und kann damit ohne weitere Einstellung mit Geräten im selben Netzsegment sprechen. Für das Internet reicht das nicht: Dafür braucht er zusätzlich eine globale IPv6-Adresse.

### Typische IHK-Aufgabenstellungen

- Erläutern Sie den Unterschied zwischen Lastenheft und Pflichtenheft mit Beispielsinhalten.
- Ein Unternehmen hat 50 Arbeitsplätze. Welche private IPv4-Range wählen Sie? Begründen Sie.
- Beschreiben Sie die Schritte bei der Installation eines neuen Betriebssystems (Partitionierung, Formatierung, Netzwerk).
- Erklären Sie, warum Link-Local-IPv6-Adressen (fe80::/10) für lokale Kommunikation relevant sind.
- Ein /24-Netz in eine vorgegebene Zahl gleich großer Subnetze aufteilen: Präfix, Maske und nutzbare Hosts angeben
- Zu einer Host-Adresse das zugehörige Subnetz, die Netz- und die Broadcastadresse bestimmen
- Aus einem Hostbedarf die geringste ausreichende Subnetzmaske herleiten
- Eine IPv6-Adresse in die Kurzschreibweise überführen und begründen, warum \`::\` nur einmal vorkommen darf

### Merksätze

- **Lastenheft vor Pflichtenheft:** Erst die Anforderung (Lastenheft), dann die Lösung (Pflichtenheft).
- **Private IPv4-Ranges:** Drei Bereiche nach RFC 1918 auswendig lernen (10.x, 172.16–31.x, 192.168.x).
- **Ein Bit mehr Netz = doppelt so viele Subnetze, halb so viele Hosts.**
- **Nutzbare Hosts = 2^(32 − Präfix) − 2.** Die 2 sind Netzadresse und Broadcast — nie vergessen.
- **Blockgröße = 256 − letztes Oktett der Maske.** Bei /26 ist die Maske …192, also Blockgröße 64: die Subnetze beginnen bei 0, 64, 128, 192.
- **169.254.x.x ist kein Netz, sondern eine Fehlermeldung:** der Client hat keinen DHCP-Server gefunden.
- **\`::\` nur einmal.** Zweimal wäre mehrdeutig.

### Selbsttest

**Frage 1:** Was ist das Hauptziel des Lastenhefts?
<details>
<summary>Lösung anzeigen</summary>
Das Lastenheft dokumentiert die Anforderungen und Wünsche des Auftraggebers (WAS), bevor die technische Umsetzung geplant wird.
</details>

**Frage 2:** Nennen Sie zwei Unterschiede zwischen IPv4 und IPv6.
<details>
<summary>Lösung anzeigen</summary>
IPv4 ist 32 Bit lang und wird dezimal in 4 Oktetten geschrieben, IPv6 ist 128 Bit lang und wird hexadezimal in 8 Blöcken geschrieben. Außerdem: Eine Link-Local-Adresse (fe80::/10) ist bei IPv6 normal; bei IPv4 zeigt sie (169.254.x.x) meist einen DHCP-Fehler an.
</details>

**Frage 3:** Was ist eine Link-Local-IPv6-Adresse und wofür wird sie verwendet?
<details>
<summary>Lösung anzeigen</summary>
Link-Local-Adressen (fe80::/10) werden automatisch konfiguriert und ermöglichen die Kommunikation im lokalen Netz ohne DHCP-Server.
</details>

**Frage 4:** Das Netz 192.168.1.0/24 soll in 8 gleich große Subnetze aufgeteilt werden. Präfix, Maske, nutzbare Hosts?
<details>
<summary>Lösung anzeigen</summary>
8 Subnetze → 2^3 = 8 → **3 Bits** leihen → Präfix **/27**, Subnetzmaske **255.255.255.224**,
**30 nutzbare Hosts** je Subnetz (2^5 − 2). Blockgröße 32, die Subnetze beginnen bei
.0, .32, .64, .96, .128, .160, .192, .224.
⚠️ 255.255.255.128 wäre /25 und damit nur **zwei** Subnetze.
</details>

**Frage 5:** Welche Broadcastadresse hat das Subnetz 192.168.5.64/26?
<details>
<summary>Lösung anzeigen</summary>
/26 → Blockgröße 64 → das Subnetz reicht von 192.168.5.**64** bis 192.168.5.**127**.
Die Broadcastadresse ist die letzte: **192.168.5.127**. Nutzbar sind .65 bis .126.
</details>

---

## 4.2 Bedarfsgerechte Hardware-Auswahl {#42-hardware-auswahl}

**Einordnung:** Fähigkeit zur Analyse von Anforderungen und Auswahl geeigneter Geräte. Taxonomiestufe: Verstehen und Analyse. Mittlere bis hohe Prüfungsrelevanz.

### Geräteklassen und Einsatzszenarien

| Gerätetyp | Einsatzszenario | Vorteile | Nachteile |
|-----------|-----------------|---------|----------|
| **Desktop-PC** | Büro, Arbeitsplatz mit hohen Leistungsanforderungen | Gute Leistung, günstig, erweiterbar | Unflexibel, platzbedürftig |
| **Notebook** | Mobiles Arbeiten, Außendienst | Mobil, kompakt | Höherer Preis, begrenzte Leistung, Wärmeabfuhr |
| **All-in-One** | Platzlimitierte Büros, Empfangsbereich | Platzsparend, elegant | Schwer reparierbar, höherer Preis |
| **Thin Client** | Terminal-Arbeitsplätze, VDI (Virtual Desktop Infrastructure: Der Desktop läuft auf dem Server, das Gerät zeigt ihn nur an) | Stromsparend, günstig, zentrale Verwaltung | Abhängig von Server, geringe Offline-Fähigkeit |
| **Tablet** | Präsentationen, Vor-Ort-Arbeiten, Notizen | Mobil, intuitiv, leicht | Begrenzte Leistung, kleine Bildschirme |
| **Smartphone** | Mobile Kommunikation, Fernzugriff | Sehr mobil, vernetzt | Kleine Bildschirme, begrenzte Produktivität |

### Mobile und stationäre Arbeitsplatzsysteme

- **Stationäre Systeme:** Desktop-PC mit LAN-Anschluss (kabelgebunden, stabil)
- **Mobile Systeme:** Notebook, Tablet mit WLAN-Zugang
- **Terminal-Arbeitsplätze:** Thin Client, per LAN mit einem zentralen Server verbunden (z. B. über RDP)

### Barrierefreiheit

Hilfsmittel (Hardware und Software) für Menschen mit Behinderungen:
- **Sehbehinderung:** Größerer Monitor, Braillezeile (gibt Text als tastbare Punkte aus), Screenreader (liest den Bildschirm vor)
- **Motorische Behinderung:** Ergonomische Tastatur, Trackpad, Joystick-Maus
- **Hörbehinderung:** Sichtbare Signale (Blinken statt Ton), Untertitel, Lautsprecher mit hoher Lautstärke

### Praxisbeispiel 1: Büro mit Telearbeitsquote

**Szenario:** Ein Unternehmen mit 20 Mitarbeitern, davon 70 % im Homeoffice: 20 × 0,70 = 14 im Homeoffice, 6 im Büro.
- **Für Büro:** 6 Desktop-PCs mit LAN (stabil, günstig)
- **Für Homeoffice:** 14 Notebooks mit WLAN (mobil, flexibel)
- **Zusätzlich für einen gemeinsam genutzten Raum (VDI):** 4 Thin Clients mit zentraler Datenhaltung

### Praxisbeispiel 2: Barrierefreiheit am Arbeitsplatz

Ein Mitarbeiter mit Sehbehinderung benötigt:
- 32-Zoll-Monitor (statt 24-Zoll)
- Sprachausgabesoftware (Screenreader)
- Windows-Lupe für Texte

### Typische IHK-Aufgabenstellungen

- Wählen Sie für drei Szenarien (Büro, Außendienst, VDI) die geeignete Geräteklasse. Begründen Sie.
- Welche Nachteile hat ein Thin Client gegenüber einem Desktop-PC?
- Nennen Sie zwei Maßnahmen zur Gewährleistung von Barrierefreiheit.

### Merksätze

- **Desktop = Leistung, Notebook = Flexibilität, Thin Client = Zentralität**

⚠️ **Typische Fallen:** Ein Thin Client spart Strom am Arbeitsplatz, der Server braucht dafür mehr Leistung, und ohne Netz steht
der Arbeitsplatz still. Und: Die Wahl eines Geräts immer mit dem Bedarf aus der Aufgabe begründen, nicht mit „ist moderner“.

### Selbsttest

**Frage 1:** Warum ist ein Thin Client stromsparender als ein Desktop-PC?
<details>
<summary>Lösung anzeigen</summary>
Ein Thin Client hat kaum eigene Rechenkapazität; die Verarbeitung erfolgt zentral auf dem Server. Deshalb benötigt das Gerät deutlich weniger Energie.
</details>

**Frage 2:** Ein Mitarbeiter ist mobil unterwegs und braucht Internetanbindung. Welche Geräte sind geeignet?
<details>
<summary>Lösung anzeigen</summary>
Notebook oder Tablet mit WLAN. Ein Smartphone ist als Backup denkbar, aber nicht primär als Arbeitsgerät.
</details>

**Frage 3:** Nennen Sie ein Barrierefreiheits-Merkmal für Menschen mit Motorikbehinderung.
<details>
<summary>Lösung anzeigen</summary>
Ergonomische oder programmierbare Tastatur, Trackpad-Alternativen, oder externe Maus mit angepasster Ergonomie.
</details>

---

## 4.3 Bedarfsgerechte Software-Auswahl {#43-software-auswahl}

**Einordnung:** Entscheidungskompetenz für Softwareauswahl nach Anforderungen. Taxonomiestufe: Verstehen, Analyse und Synthese. Mittlere Prüfungsrelevanz.

### Kategorien von Anwendungssoftware

- **Bürosoftware:** MS Office, LibreOffice (Tabellenkalkulation, Textverarbeitung)
- **Kommunikation:** Outlook, Teams, Slack
- **Spezialisierte Software (Branchensoftware):** CAD (technisches Zeichnen), ERP (Warenwirtschaft, Buchhaltung und Personal in einem System), CRM (Kundenverwaltung)
- **Entwicklertools:** IDE (Integrated Development Environment), Compiler, Debugger
  ⚠️ Eine **IDE** vereint diese Werkzeuge in einer Oberfläche: **Editor** mit Syntax-Hervorhebung,
  **Compiler/Interpreter**, **Debugger** (Haltepunkte, Variablen inspizieren) und die
  **Versionskontrolle** (meist **Git**-Anbindung) samt Build-Werkzeugen.

### Betriebssysteme

| Aspekt | Windows | Linux | macOS |
|--------|---------|-------|-------|
| **Einsatzzweck** | Büro, Gaming, Enterprise | Server, Entwicklung, Open Source | Designer, Apple-Ökosystem |
| **Filemanagement** | Windows-Explorer | Dateimanager (Nautilus, Dolphin) | Finder |
| **Freigaben verwalten** | SMB-Freigaben, Rechte über NTFS | NFS, Samba | Sharing-Funktionen |
| **Lizenzmodell** | Proprietär | Meist GPL | Proprietär |

**Weitere Systeme und Ausgaben:**
- **Android** läuft auf Smartphones, Tablets und Handscannern vieler Hersteller, **iOS** nur auf dem iPhone.
- **macOS** ist für Apple-Rechner vorgesehen; Apps für das iPhone entwickelt man dort mit Xcode.
- **Windows 11 Pro** kann einer Domäne beitreten und Gruppenrichtlinien umsetzen (zentrale Vorgaben für viele PCs), **Windows 11 Home** nicht.

**Auswahl:** erst die nötigen Programme, dann vorhandene Geräte und Verwaltung, zuletzt die Lizenzkosten.
⚠️ **Typische Falle beim Wechsel zu Linux:** Gesparte Lizenzen sind nur ein Teil der Rechnung. Vorher prüfen: Gibt es die Fachprogramme
oder einen Ersatz, gibt es Treiber für Drucker und Scanner, was kosten Umstellung, Schulung und Betreuung?

**Die vier klassischen Hauptaufgaben eines Betriebssystems:**

| Aufgabe | Was verwaltet wird |
|---|---|
| **Prozessverwaltung** | die CPU — welcher Prozess wann rechnen darf |
| **Speicherverwaltung** | der RAM — welcher Prozess welchen Bereich bekommt |
| **Dateiverwaltung** | die Festplatte — Ordner, Dateien, Zugriffsrechte |
| **Geräteverwaltung** | die Peripherie — Drucker, USB, Grafik, über Treiber |

⚠️ **Benutzeroberfläche, Virenschutz und Netzwerkdienste gehören NICHT dazu** — sie sind
Programme, die auf dem Betriebssystem laufen, nicht seine Kernaufgaben.

### Standard- vs. Individualsoftware

| Kriterium | Standardsoftware | Individualsoftware |
|-----------|-----------------|-------------------|
| **Zweck** | Allgemeine Anforderungen mehrerer Kunden | Spezifische Anforderungen eines Kunden |
| **Kosten (initial)** | Niedrig | Hoch (Entwicklung) |
| **Kosten (Wartung)** | Auf viele Kunden verteilt | Hoch: Jede Änderung zahlt der eine Auftraggeber |
| **Flexibilität** | Begrenzt | Hoch, vollständig anpassbar |
| **Time-to-Market** (Zeit bis zum Einsatz) | Kurz (sofort verfügbar) | Lang (Entwicklungszeit) |
| **Beispiele** | MS Office, SAP, Adobe | eigens programmierte Auswertung für ein selbst entwickeltes Messverfahren |

### Open Source vs. Proprietäre Software

- **Open Source (z. B. Linux, Apache):** Quellcode öffentlich einsehbar und veränderbar, Lizenzen wie GPL, MIT oder Apache License, Community-Support. ⚠️ **Meist ohne Lizenzkosten erhältlich — aber „Open Source" heißt quelloffen, nicht kostenlos.** Es gibt bezahlte Distributionen (z. B. Red Hat Enterprise Linux), und professioneller Support kostet meist Geld.
- **Proprietär (z. B. Windows, SAP):** Quellcode verschlossen, kommerzielle Lizenzen, professioneller Support

### Beurteilungskriterien

- **Anpassbarkeit:** Kann die Software an spezifische Prozesse angepasst werden?
- **Wartbarkeit:** Sind Updates und Bugfixes regelmäßig verfügbar?
- **Schnittstellen:** Lässt sich die Software mit anderen Systemen integrieren (API, Datenimport/Export)?
- **Folgekosten:** Was kosten Wartung, Schulung, Betrieb und weitere Lizenzen nach dem Kauf?
- **Support:** Wer hilft bei Störungen, wie schnell und in welcher Sprache?
- **Bedienbarkeit:** Kommen die Beschäftigten ohne lange Schulung zurecht?

⚠️ **Typische Falle:** Nur den Kaufpreis zu vergleichen. In der Prüfung jedes Kriterium mit dem Betrieb aus der Aufgabe begründen.

### KI-Software auswählen

KI-Software (z. B. Chat-Assistenten, Übersetzung, Bild- und Spracherkennung, Automatisierung von Abläufen, Vorhersagen aus Daten = Predictive Analytics) wird wie jede Software
nach Bedarf, Kosten und Schnittstellen beurteilt. Dazu kommen Kriterien, die bei KI besonders zählen:
- **Datenschutz:** Werden personenbezogene Daten eingegeben, gilt die DSGVO. Bei einem Cloud-Dienst
  braucht es einen **Auftragsverarbeitungsvertrag**, und die Verarbeitung sollte möglichst in der EU
  stattfinden.
- **Vertraulichkeit:** Nutzungsbedingungen prüfen – verwendet der Anbieter die Eingaben **zum
  Training** seiner Modelle? Für Geschäftsgeheimnisse nur Angebote ohne Trainingsnutzung.
- **Betriebsart:** **Cloud** (schnell startklar, Abo je Nutzer oder Abrechnung nach Nutzung) oder
  **lokal/On-Premises** (die Daten bleiben im Haus, es braucht aber leistungsfähige Hardware, meist
  mit Grafikprozessoren, und eigenen Betrieb).
- **Qualität und Kontrolle:** KI kann überzeugend klingende, aber falsche Antworten erzeugen
  (**Halluzinationen**) – die Ergebnisse prüft ein Mensch, bevor sie verwendet werden.
- **Nutzungsrechte:** Darf das Unternehmen die Ergebnisse kommerziell nutzen, und was erlaubt die
  Lizenz des Modells?

⚠️ **Merke:** Bei KI-Software zuerst fragen, **welche Daten hineingehen** – daraus folgen Anbieter,
Betriebsart und Vertrag.

### Praxisbeispiel 1: Standardsoftware vs. Individualsoftware

**Szenario:** Ein Handelsbetrieb braucht ein Lagerverwaltungssystem (LVS).
- **Standardsoftware:** Kaufen Sie ein bekanntes LVS (z. B. SAP, Odoo). Preis ca. 20.000 €, schnelle Einführung, begrenzte Anpassung.
- **Individualsoftware:** Beauftragen Sie eine Agentur, das LVS zu entwickeln. Preis ca. 80.000 €, lange Entwicklung (6–12 Monate), aber perfekt angepasst.

### Praxisbeispiel 2: IDE für Programmierung

Ein Entwickler wählt zwischen:
- **Visual Studio Code (VS Code):** Schlanker, kostenfreier Editor, wird mit Erweiterungen fast zur IDE; Quellcode größtenteils offen, große Community
- **JetBrains IntelliJ:** Mächtig, ausgezeichneter Debugger für Java; Grundfunktionen kostenlos, volle Ausstattung nur mit Abo

### Typische IHK-Aufgabenstellungen

- Vergleichen Sie Standardsoftware und Individualsoftware hinsichtlich Kosten, Flexibilität und Time-to-Market.
- Ein Unternehmen erwägt Open-Source-Software. Nennen Sie zwei Vor- und zwei Nachteile.
- Welche Beurteilungskriterien sind bei der Softwareauswahl entscheidend?

### Merksätze

- **Standard = schnell & günstig, Individuell = flexibel & teuer**
- **Open Source = quelloffen & prüfbar, Proprietär = ein Ansprechpartner & Gewährleistung**
  ⚠️ **Nicht „proprietär = sicherer":** Offener Quellcode kann von vielen geprüft werden, geschlossener wird vom Hersteller geprüft. Sicherheit hängt an der Pflege, nicht am Lizenzmodell.

### Selbsttest

**Frage 1:** Ein Unternehmen benötigt ein ERP-System. Sollte es Standard- oder Individualsoftware wählen? Begründen Sie kurz.
<details>
<summary>Lösung anzeigen</summary>
Meist Standardsoftware, da ERP-Systeme komplexe, bewährte Prozesse implementieren. Individualsoftware nur, wenn spezifische Prozesse vorliegen, die von Standardsoftware nicht abgedeckt werden.
</details>

**Frage 2:** Nennen Sie zwei Vorteile von Open-Source-Software.
<details>
<summary>Lösung anzeigen</summary>
Quellcode ist einsehbar (Transparenz, Sicherheit), meist keine Lizenzkosten, Community-Support, Flexibilität bei Anpassungen.
</details>

**Frage 3:** Was ist eine API und warum ist sie bei der Softwareauswahl wichtig?
<details>
<summary>Lösung anzeigen</summary>
Eine API (Application Programming Interface) ermöglicht die Kommunikation zwischen Softwaresystemen. Sie ist wichtig für die Integration mit anderen Systemen (z. B. ERP mit Buchhaltung).
</details>

---

## 4.4 Urheberrecht und Lizenzmodelle {#44-urheberrecht-lizenzmodelle}

**Einordnung:** Rechtliche und wirtschaftliche Grundlagen. Taxonomiestufe: Verstehen und Wissen. Prüfungsrelevanz: Hoch (Compliance-Fragen).

### Grundlagen des Schutzes der Urheber (UrhG)

Das Urheberrechtsgesetz (UrhG) schützt automatisch:
- **Automatische Entstehung:** Der Schutz entsteht mit der Schöpfung, keine Registrierung nötig (anders als z. B. Patente).
- **Software ist geschützt:** Auch Quellcode unterliegt dem UrhG.
- **Schutzdauer:** Während des Lebens des Urhebers + 70 Jahre (in der Regel)
- **Konsequenzen:** Unerlaubte Kopie oder Weitergabe ist strafbar.
- **Nicht übertragbar, nur Nutzungsrechte:** Das Urheberrecht selbst ist in Deutschland nicht übertragbar (§ 29 UrhG); es bleibt beim Urheber. Übertragen bzw. verkauft werden nur **Nutzungsrechte**. Wer Software kauft, erwirbt in der Regel ein Nutzungsrecht (die Lizenz), nicht das Urheberrecht.

### Lizenzarten

#### EULA (End User License Agreement)

- **Zweck:** Regelwerk zwischen Hersteller und Endnutzer
- **Umfang:** Bestimmt, was der Nutzer darf (z. B. Installation auf wie vielen Rechnern)
- **Beispiel:** Installation von Windows auf nur einem Rechner, keine Weitergabe an Dritte

#### OEM (Original Equipment Manufacturer)

- **Zweck:** Lizenz für Hardware-Hersteller
- **Besonderheit:** Gebunden an ein bestimmtes Gerät (z. B. Laptop)
- **Vorteil:** Günstiger als Einzelplatzlizenz
- **Nachteil:** Nicht übertragbar auf andere Hardware
- **Rechtslage:** Prüfungen erwarten „an die Hardware gebunden“; rechtlich ist der Weiterverkauf ohne Gerät in Deutschland aber erlaubt (BGH, I ZR 244/97).

#### GNU GPL (General Public License)

- **Zweck:** Copyleft-Lizenz für Open Source (z. B. Linux, GIMP; der Apache HTTP Server steht dagegen unter der permissiven Apache License)
- **Verpflichtung (Copyleft-Klausel):** Wenn Sie eine geänderte Fassung **weitergeben**, müssen Sie den Empfängern den Quellcode dieser Fassung unter der GPL offenlegen. Auch bei unveränderter Weitergabe müssen die Empfänger an den Quellcode kommen. Wer GPL-Software nur im eigenen Betrieb anpasst und nicht weitergibt, muss nichts veröffentlichen.
- **Nicht verwechseln:** GPL heißt **nicht kostenlos**. Frei ist der Quellcode, nicht der Preis — GPL-Software darf verkauft werden.
- **Beispiel:** Linux ist GPL-lizenziert; jeder darf den Code nutzen und ändern. Wer eine geänderte Fassung als Produkt vertreibt, gibt den Quellcode mit heraus.
- **Weitere freie Lizenzen:** Auch **MPL** und **LGPL** gehören zu den freien Lizenzen mit abgeschwächtem Copyleft; z. B. steht LibreOffice unter MPL 2.0 / LGPLv3. Die Kernregel bleibt: Wer die Software nur einsetzt und nicht weitergibt, muss nichts offenlegen.

#### Pay-per-Use (Abrechnung nach Nutzung)

- **Zweck:** Abrechnung nach **tatsächlicher Nutzung** — Rechenzeit, Transaktionen, Datenmenge, Speicher
- **Beispiel:** Cloud-Rechenzeit je Stunde, Speicher je GB und Monat, API-Aufrufe je tausend
- **Vorteil:** Kein Grundpreis; wer nichts nutzt, zahlt nichts. Skaliert mit dem Bedarf
- **Nachteil:** Die Kosten sind vorab schwer zu beziffern und schwanken mit der Last
- ⚠️ **Nicht zu verwechseln mit Pay-per-Use ist die Subskription (Abo):** Microsoft 365 und Salesforce kosten eine **feste monatliche Gebühr je Nutzer** — unabhängig davon, wie viel damit gearbeitet wird. Das ist ein Abonnement, keine nutzungsabhängige Abrechnung.

### Unterscheidung von Lizenzmodellen

| Modell | Preis | Übertragbar | Quellcode | Beispiel |
|--------|-------|------------|-----------|----------|
| **Einzelplatzlizenz** | Mittelhoch | Laut Vertrag oft nein, siehe unten | Nein | MS Word Einzellizenz |
| **Volumenlizenz** | Gering (pro Platz) | Laut Vertrag oft nein, siehe unten | Nein | MS Office für 50 Mitarbeiter |
| **OEM-Lizenz** | Niedrig | Nur mit Hardware | Nein | Windows auf Neugerät |
| **GPL** | meist ohne Lizenzkosten — **nicht per Definition kostenlos** | Ja | Ja, offen | Linux |
| **Subskription (Abo)** | feste Gebühr je Nutzer und Zeitraum | Nein, endet mit dem Vertrag | Nein | MS 365, Adobe Creative Cloud |
| **Pay-per-Use** | schwankend, **nach tatsächlicher Nutzung** | Nein, an den Vertrag gebunden | Nein | Cloud-Rechenzeit je Stunde, API-Aufrufe je tausend |
| **Freeware** | Kostenlos | Je nach Lizenz | Nein | Adobe Acrobat Reader |
| **Shareware** | Probe kostenlos | Bedingt | Nein | WinRAR (Probeversion) |

**Rechtslage beim Weiterverkauf:** Eine **gekaufte**, zeitlich unbegrenzte Lizenz darf man weiterverkaufen, auch gegen den Vertrag, wenn man die eigene Kopie unbrauchbar macht (EuGH C-128/11). Das gilt auch für einzelne Lizenzen aus einer Volumenlizenz (BGH, I ZR 8/13). Gemietete Software (Abo) fällt nicht darunter.

### Praxisbeispiel 1: Lizenzauswahl für ein Unternehmen

**Szenario:** Ein Unternehmen mit 20 Mitarbeitern braucht Lizenzen.

**Option 1 – Einzellizenz:** 20 × 150 € = 3.000 € (teuer)
**Option 2 – Volumenlizenz:** 20 × 80 € = 1.600 € (wirtschaftlich)
**Option 3 – Subskription (Microsoft 365):** 20 × 10 € × 12 Monate = 2.400 €/Jahr (flexibel, aber dauerhaft). ⚠️ **Das ist ein Abo, kein Pay-per-Use** — der Betrag steht vorab fest.

### Praxisbeispiel 2: GPL-Verpflichtungen

Ein Unternehmen integriert Linux-Kernel (GPL) in ein Produkt. Mit dem Verkauf haben die Kunden Anspruch auf den Quellcode des Kernels samt den Änderungen (Copyleft-Pflicht).

### Typische IHK-Aufgabenstellungen

- Erläutern Sie die Unterschiede zwischen einer Einzelplatzlizenz und einer Volumenlizenz.
- Was ist die Copyleft-Klausel der GPL, und wann greift sie?
- Sie sollen 30 Lizenzen einkaufen. Welches Modell ist wirtschaftlich sinnvoll?
- Warum entsteht der Urheberrechtsschutz bei Software automatisch?

### Merksätze

- **UrhG: Schutz mit Schöpfung, keine Registrierung nötig**
- **GPL: Quellcode frei — und wer eine geänderte Fassung WEITERGIBT, gibt den Quellcode mit (Copyleft).** Wer nur intern anpasst, muss nichts veröffentlichen.
- **Pay-per-Use: flexibel, bei dauerhaft hoher Nutzung oft teurer**

⚠️ **Typische Fallen:** Freeware mit Open Source verwechseln (kostenlos gegen quelloffen) · „Ich habe die Software gekauft, also
gehört sie mir“ (gekauft ist ein Nutzungsrecht) · Abo mit Pay-per-Use gleichsetzen.

### Selbsttest

**Frage 1:** Wer muss eine EULA einhalten?
<details>
<summary>Lösung anzeigen</summary>
Der Endnutzer (Käufer). Die EULA regelt, wie die Software verwendet werden darf (z. B. Anzahl der Installationen).
</details>

**Frage 2:** Was ist der Vorteil einer Volumenlizenz gegenüber Einzelplatzlizenzen?
<details>
<summary>Lösung anzeigen</summary>
Volumenlizenz ist pro Platz günstiger, da der Hersteller Mengenrabatte gewährt (im Rechenbeispiel oben: 80 € statt 150 € pro Platz, also fast die Hälfte). Außerdem: einfachere zentrale Verwaltung der Lizenzen.
</details>

**Frage 3:** Sie verwenden GPL-Software in Ihrem Produkt und ändern den Quellcode. Was müssen Sie tun?
<details>
<summary>Lösung anzeigen</summary>
Das kommt darauf an, ob Sie das Produkt <strong>weitergeben</strong>.
<br>• <strong>Nur im eigenen Betrieb eingesetzt:</strong> Sie müssen nichts veröffentlichen. Die Copyleft-Pflicht wird erst durch die Weitergabe ausgelöst.
<br>• <strong>An Kunden ausgeliefert oder verkauft:</strong> Dann geben Sie den Quellcode Ihrer geänderten Fassung unter der GPL mit heraus — einsehbar und nutzbar für den Empfänger.
<br>⚠️ „Verkaufen" ist erlaubt. Die GPL verlangt einen offenen Quellcode, keinen Preis von null.
</details>

---

## 4.5 Installation, Konfiguration und Netzwerk {#45-installation-konfiguration}

**Einordnung:** Praktische Kompetenzen für IT-Fachkräfte. Taxonomiestufe: Anwenden und Analyse. Sehr hohe Prüfungsrelevanz.

### Installation und Konfiguration

- **Hardware:** BIOS/UEFI-Einstellungen, Speichererkennung, Boot-Reihenfolge
- **Betriebssystem:** Partitionierung, Formatierung, Installation, Treiber
- **Software:** Anwendungen installieren, Konfigurationsdateien anpassen
- **Netzwerk:** IP-Konfiguration, DHCP, DNS

### Arbeiten mit der Kommandozeile

**Befehlssyntax:** \`Befehl [Optionen] [Argumente]\`

**Beispiel:** \`ipconfig /all\` (Windows: zeigt alle Netzwerkadapter mit IP)

### Netzwerkkonfiguration: DHCP-DORA-Ablauf

DHCP (Dynamic Host Configuration Protocol) ermöglicht automatische IP-Zuweisung:

1. **Discover:** Client sendet Broadcast-Anfrage „Wer ist ein DHCP-Server?"
2. **Offer:** DHCP-Server antwortet mit Angebot (IP-Adresse, Subnetzmaske, Gateway, DNS-Server)
3. **Request:** Client nimmt ein Angebot an und fordert die IP an, wieder als Broadcast: So erfahren auch andere DHCP-Server, dass ihr Angebot nicht gebraucht wird
4. **Acknowledge:** Server bestätigt endgültig die IP-Zuweisung

**Gültigkeitsdauer:** Lease-Time (z. B. 24 Stunden), dann Erneuerung nötig.

### DHCP im Betrieb: Relay, Bereich, Ausfallsicherheit

**Transport:** DHCP ist ein Anwendungsprotokoll (OSI-Schicht 7) über **UDP – Server Port 67, Client Port 68**.
Der Client hat anfangs keine Adresse, deshalb geht **Discover als Broadcast** an 255.255.255.255.

**Relay (ip helper-address).** Broadcasts enden an der VLAN- bzw. Router-Grenze. Steht der Server in einem anderen
VLAN, arbeitet die Gateway-Schnittstelle des Client-VLANs als **DHCP-Relay-Agent**: Sie nimmt den Broadcast an, schickt
ihn als **Unicast** an den Server und trägt ihre eigene Adresse als **giaddr** ein – daran wählt der Server den passenden
Bereich. Beispiel: auf der Schnittstelle 192.168.40.1 \`ip helper-address 192.168.30.10\`.

| Begriff | Bedeutung |
|---|---|
| **Bereich (Scope)** | Adresspool je Netz, z. B. 192.168.40.100–.199 |
| **Ausschluss** | Adresse im Bereich, die nie vergeben wird (für statisch eingetragene Geräte) |
| **Reservierung** | feste Adresse für eine **MAC-Adresse**, trotzdem per DHCP (Drucker) |
| **Option 003 / 006 / 015 / 051** | Router (Gateway) / DNS-Server / DNS-Domänenname / Lease-Zeit |
| **statisch** | Server, Router, Switch-Schnittstellen – müssen ohne DHCP erreichbar sein |

**Lease erneuern:** bei **50 % (T1)** Request per Unicast an den eigenen Server, bei **87,5 % (T2)** per Broadcast an
jeden Server; nach Ablauf gibt der Client die Adresse auf und beginnt neu – ohne Antwort setzt Windows **169.254.x.x
(APIPA)**. Bei 8 h Lease: T1 nach 4 h, T2 nach 7 h.

**Ausfallsicherheit:** Fällt der einzige Server aus, trifft es **neue Geräte sofort**, laufende erst am **Ende ihrer
Lease**. Die Lease-Zeit ist also die Reparaturfrist: lang = mehr Puffer und weniger Verkehr, aber Änderungen kommen spät an.

| Verfahren | Arbeitsweise |
|---|---|
| **Split-Scope 80/20** | zwei Server, getrennte Teilbereiche (z. B. .100–.179 und .180–.199), **kein Abgleich** |
| **Failover – Lastenausgleich** | beide vergeben gleichzeitig aus einem gemeinsamen Bereich, Leases werden **synchronisiert** |
| **Failover – Hot-Standby** | ein Server aktiv, der Partner übernimmt erst bei dessen Ausfall |

**Rogue-DHCP und DHCP-Snooping:** Ein nicht autorisierter DHCP-Server (z. B. ein eingesteckter Heimrouter) beantwortet
Discover mit falschem Gateway – Ausfall oder Man-in-the-Middle. **DHCP-Snooping** am Switch lässt DHCP-Antworten nur über
**trusted** Ports (Uplink, Serverport) zu; Endgeräte-Ports sind **untrusted**.

**Fehlersuche am Client:** \`ipconfig /all\` zeigt DHCP-Server, „Lease erhalten“ und „Lease läuft ab“ ·
\`ipconfig /release\` gibt die Lease frei · \`ipconfig /renew\` fordert eine neue an. Bleibt nach \`/renew\` 169.254.x.x,
liegt der Fehler auf dem Weg zum Server (Kabel, Port, VLAN, Relay) oder am Server. Ein fremder Eintrag bei
„DHCP-Server“ deutet auf Rogue-DHCP.

**DHCPv6 und SLAAC (Überblick, AP2):** DHCPv6 nutzt UDP 546 (Client) / 547 (Server) und Multicast statt Broadcast.
Bei **SLAAC** (Stateless Address Autoconfiguration) nennt der Router per Router Advertisement nur das Präfix, die
Interface-ID bildet der Client selbst; **stateful DHCPv6** vergibt und verwaltet die Adressen wie DHCP bei IPv4.

**Merksätze:** Broadcast endet an der Layer-3-Grenze – darum Relay je Client-VLAN. · Reservierung = fest per MAC aus dem
DHCP, Ausschluss = gar nicht aus dem DHCP. · Split-Scope teilt ohne Abgleich, Failover gleicht ab. · Gegen Rogue-DHCP
hilft DHCP-Snooping.

### WLAN-Zugang

- **WPA2/WPA3 Pre-Shared Key (PSK):** Einfacher Passwortschutz, für Heimbüros ausreichend
- **WPA2/WPA3 Enterprise (802.1X/RADIUS):** Professionelle Authentifizierung mit Benutzername/Passwort pro Benutzer; zentrale Verwaltung via RADIUS-Server
- **Einzelne Personen aussperren:** Bei PSK kennt jeder Ausgeschiedene das gemeinsame Passwort weiter – es muss auf allen Geräten geändert werden. Bei Enterprise wird nur sein Benutzerkonto auf dem RADIUS-Server gesperrt.
- **RADIUS als „Triple-A-System“:** **Authentifizierung** (wer meldet sich an? Benutzername und Passwort), **Autorisierung** (was darf der Benutzer? Zugriffsrechte, z. B. Gäste nur Internet) und **Accounting** (was wurde genutzt? Dauer und Datenmenge, etwa für die Abrechnung).

### VPN (Virtual Private Network)

- **Zweck:** Sichere Verschlüsselung von Datenverkehr über unsichere Netze (z. B. öffentliches WLAN)
- **Use-Case:** Remote-Mitarbeiter verbinden sich vom Homeoffice ins Unternehmensnetz
- **Implementierung:** OpenVPN, WireGuard, IPsec. Bei IPsec werden die Sitzungsschlüssel mit **Diffie-Hellman** ausgehandelt, die Daten verschlüsselt meist **AES**.

**Zero-Trust — „Never Trust, Always Verify".** Klassische Netze arbeiten mit **Perimeter-
Sicherheit**: Wer drinnen ist (im WLAN, im VPN-Tunnel), gilt als vertrauenswürdig. Genau diese
**implizite Vertrauenswürdigkeit** gibt Zero-Trust auf: **jeder einzelne Zugriff wird erneut
authentifiziert und autorisiert** — geprüft werden Nutzer-Identität, Gerätestatus, Ort und Zeit.
►► **Der Unterschied in einem Satz:** Perimeter-Sicherheit fragt einmal an der Tür, Zero-Trust
fragt bei jeder Ressource. Ein gestohlener VPN-Zugang öffnet damit nicht mehr das ganze Netz.

**Der Tunnel — das Grundprinzip.** Ein VPN legt über das unsichere Netz einen **Tunnel**: einen
verschlüsselten Datenpfad zwischen zwei Endpunkten. Die ursprünglichen Pakete werden dabei in
neue Pakete verpackt (**Kapselung**) und erst am anderen Ende wieder ausgepackt. Wer unterwegs
mitliest, sieht nur den äußeren Umschlag. Vor dem Aufbau **authentifizieren sich beide Tunnelenden** (z. B. per Zertifikat, Schlüssel oder Benutzername mit zweitem Faktor); so ist der Zugang auch über fremde Netze wie Hotel-WLAN abhörsicher und nur für berechtigte Gegenstellen offen.
⚠️ **Das Ergebnis ist der eigentliche Zweck:** Der entfernte Client verhält sich, als wäre er
**Mitglied des internen Netzes** — mit interner IP-Adresse, Zugriff auf Freigaben und interne
Server.

**Zwei Architekturen, und die Prüfung fragt nach dem Unterschied:**

| Architektur | Wer wird verbunden | Typischer Fall |
|---|---|---|
| **End-to-Site** (auch Remote-Access, Client-to-Site) | **ein einzelnes Gerät** mit einem Netz | Außendienst oder Homeoffice-Notebook wählt sich in die Firma ein; VPN-Client auf dem Gerät |
| **Site-to-Site** | **zwei ganze Netze** miteinander | Zentrale und Filiale werden dauerhaft gekoppelt; der Tunnel endet an den beiden **Routern**, die Endgeräte merken nichts davon |

⚠️ **Der Unterschied liegt im Endpunkt, nicht in der Verschlüsselung.** Bei End-to-Site sitzt ein
Tunnelende auf dem **Gerät**, bei Site-to-Site auf dem **Router** — deshalb braucht bei
Site-to-Site kein einziger Arbeitsplatz eine VPN-Software.
**Ein dritter Fall am Rande:** End-to-End verschlüsselt zwischen zwei einzelnen Geräten.

### Konsolenbefehle-Tabelle

| Zweck | Windows | Linux |
|-------|---------|-------|
| **Verzeichnisinhalt anzeigen** | \`dir\` | \`ls\` |
| **Verzeichnis erstellen** | \`mkdir ordner\` | \`mkdir ordner\` |
| **IP-Konfiguration anzeigen** | \`ipconfig\` oder \`ipconfig /all\` | \`ifconfig\` oder \`ip addr show\` (iproute2) |
| **Alias (Kurznamen) setzen** | \`doskey ls=dir\` | \`alias ls='ls --color'\` |
| **ARP-Tabelle** | \`arp -a\` | \`arp -a\` oder \`ip neigh\` |
| **Datei/Ordner löschen** | \`del datei.txt\` oder \`rmdir /s ordner\` | \`rm datei.txt\` oder \`rm -r ordner\` |
| **Datei kopieren** | \`copy quelle ziel\` | \`cp quelle ziel\` |
| **Dateiberechtigungen/-attribute ändern** | \`icacls\` (Berechtigungen), \`attrib\` (Attribute) | \`chmod 755 datei\` |
| **Ping (Erreichbarkeit testen)** | \`ping 8.8.8.8\` | \`ping 8.8.8.8\` |
| **Netzwerkrouten tracen** | \`tracert 8.8.8.8\` | \`traceroute 8.8.8.8\` |
| **DNS-Abfrage** | \`nslookup example.com\` | \`nslookup example.com\` oder \`dig\` |
| **DNS-Zwischenspeicher leeren** | \`ipconfig /flushdns\` | \`resolvectl flush-caches\` |
| **Aktive Verbindungen und offene Ports** | \`netstat -an\` | \`netstat -an\` oder \`ss -tuna\`; nur lauschende Ports: \`ss -tuln\` (mit \`-p\` zusätzlich der Prozess: \`ss -tulpn\`) |
| **Routingtabelle anzeigen** | \`route print\` | \`ip route\` oder \`route -n\` |
| **MAC-Adressen der Adapter** | \`getmac\` | \`ip link\` |
| **NetBIOS-Namen eines Zielrechners** | \`nbtstat -a name\` | – (Windows-eigen) |
| **Laufende Prozesse anzeigen** | \`tasklist\` | \`ps aux\` |
| **Prozess beenden** | \`taskkill /PID 4321 /F\` | \`kill 4321\` (erzwungen: \`kill -9\`) |
| **Angemeldeten Benutzer anzeigen** | \`whoami\` | \`whoami\` |
| **Systeminformationen** | \`systeminfo\` | \`uname -a\` und \`lscpu\` |

⚠️ **\`netstat -an\` zeigt die Ports numerisch** — ohne \`-n\` löst Windows Namen auf, was bei der
Fehlersuche nur bremst. **\`tasklist\` liefert die PID (Process Identifier)**, die \`taskkill\` bzw.
\`kill\` anschließend braucht: erst nachsehen, dann beenden.

**Alias im Detail (Linux):** \`alias ll='ls -l'\` legt einen Kurznamen an · \`alias\` ohne Argument
listet alle gesetzten Aliase · \`unalias ll\` entfernt ihn wieder. ⚠️ **Ein so gesetzter Alias gilt
nur in der aktuellen Shell-Sitzung**; dauerhaft wird er erst durch einen Eintrag in der Datei
\`~/.bashrc\`. Unter Windows übernimmt \`doskey\` diese Rolle.

**Weitere Befehle:**

| Zweck | Windows | Linux |
|-------|---------|-------|
| **Verzeichnis wechseln** | \`cd /d C:\\Daten\` | \`cd /var/log\` |
| **Aktuelles Verzeichnis anzeigen** | \`cd\` (ohne Zusatz) | \`pwd\` |
| **Inhalt mit Rechten, Eigentümer, Größe** | \`dir /q\` (Eigentümer) | \`ls -l\` |
| **Ordner samt fehlenden Oberordnern anlegen** | \`mkdir a\\b\\c\` | \`mkdir -p a/b/c\` |
| **Ordner mit Inhalt kopieren** | \`xcopy quelle ziel /e\` | \`cp -r quelle ziel\` |
| **Datei verschieben** | \`move quelle ziel\` | \`mv quelle ziel\` |
| **Textdatei anzeigen** | \`type datei.txt\` | \`cat datei.txt\` |
| **Text in einer Datei suchen** | \`findstr "ERROR" datei.log\` | \`grep "ERROR" datei.log\` (beachtet Groß- und Kleinschreibung, \`grep -i\` nicht) |
| **Dateien nach Namen suchen** | \`dir *.log /s\` | \`find /var/log -name "*.log"\` |
| **Eigentümer und Gruppe ändern** | – | \`chown nutzer:gruppe datei\` |
| **Zustand eines Dienstes** | \`sc query dienst\` | \`systemctl status dienst\` |
| **Netzwerkgeräte und Profile (NetworkManager)** | – | \`nmcli device status\`, \`nmcli connection show\` |
| **Systemdateien prüfen und reparieren** | \`sfc /scannow\` | – |
| **Laufwerk prüfen und Fehler beheben** | \`chkdsk C: /f\` | – |
| **Gruppenrichtlinien sofort neu laden** | \`gpupdate /force\` | – |

**Linux-Rechte als Zahl:** lesen (r) = 4, schreiben (w) = 2, ausführen (x) = 1. Die drei Ziffern gelten für Eigentümer, Gruppe und
alle anderen. \`chmod 755\` heißt also: 7 = 4 + 2 + 1 (rwx) für den Eigentümer, 5 = 4 + 1 (r-x) für Gruppe und andere.

**Statische Route (Windows):** \`route add 192.168.20.0 mask 255.255.255.0 192.168.10.254\` schickt Pakete für das Netz 192.168.20.0/24
an den Router 192.168.10.254. ⚠️ Dieses Gateway muss im **eigenen** Subnetz liegen, sonst ist es nicht erreichbar.

### Praxisbeispiel 1: DHCP-Ablauf in einem Büro

**Szenario:** Neuer Mitarbeiter steckt sein Notebook ins LAN.

1. **Discover:** Notebook sendet Broadcast: „Ich brauche eine IP!"
2. **Offer:** DHCP-Server (192.168.1.1) antwortet: „Hier: 192.168.1.100, Gateway 192.168.1.1, DNS 8.8.8.8"
3. **Request:** Notebook bestätigt: „Ich nehme 192.168.1.100"
4. **Acknowledge:** Server: „OK, die IP ist für 24 Stunden dein"
5. **Nach 12 Stunden (50 % der Lease, T1):** Das Notebook verlängert mit Request und Acknowledge direkt beim Server; ein neuer DORA-Ablauf ist erst nach abgelaufener Lease nötig

### Praxisbeispiel 2: Kommandozeilendiagnose

Ein Mitarbeiter kann nicht ins Internet:
\`\`\`
C:\\> ipconfig /all
→ IP ist 169.254.x.x, kein Standardgateway (APIPA: keine Antwort vom DHCP-Server)
C:\\> ping 192.168.1.1
→ keine Antwort vom Router (er liegt in einem anderen Netz als die APIPA-Adresse, und ein Gateway fehlt)
\`\`\`

**Diagnose:** Der PC hat keine DHCP-Adresse erhalten – ein DHCP-Fehler, kein DNS-Problem. Ein gezogenes Kabel scheidet aus, dann stünde bei \`ipconfig\` „Medium getrennt“. Prüfen: Switchport, ob der DHCP-Dienst läuft und ob sein Adresspool erschöpft ist; danach \`ipconfig /renew\`. Erst mit gültiger IP-Adresse lohnen \`ping 8.8.8.8\` und \`nslookup\`.

### Die DNS-Zonendatei

Ein DNS-Server hält seine Namen in einer **Zonendatei** — je Zeile ein Eintrag aus Name, Klasse
(\`IN\`) und Eintragstyp:

| Typ | Bedeutung | Beispiel |
|---|---|---|
| **A** | Name → IPv4-Adresse | \`www  IN  A  192.168.1.20\` |
| **AAAA** | Name → IPv6-Adresse | \`www  IN  AAAA  2001:db8::20\` |
| **CNAME** | Name → **anderer Name** (Alias) | \`shop  IN  CNAME  www.example.com.\` |
| **MX** | zuständiger Mailserver der Zone | \`@  IN  MX 10  mail.example.com.\` |

⚠️⚠️ **DIE REGEL, AN DER DIE MEISTEN ZONENDATEIEN SCHEITERN: ein Name darf nicht gleichzeitig
einen A-Record und einen CNAME-Record haben** (RFC 1034 und RFC 2181). Steht \`www\` bereits als
A-Record in der Zone, ist ein zusätzliches \`www IN CNAME …\` unzulässig — **entweder das eine oder
das andere.** ⚠️ Dass ein CNAME auf einen Namen **außerhalb** der eigenen Zone zeigt, ist dagegen
völlig zulässig und der Normalfall bei Anbieterwechseln.

### Strukturierte Fehlersuche

⚠️⚠️ **EIN SPORADISCHER FEHLER WIDERLEGT DIE EINZELMESSUNG.** Meldet ein Nutzer „manchmal geht es
nicht", beweist ein einzelner erfolgreicher \`ping\` gar nichts — beobachtet werden muss **über die
Zeit**, bis ein Muster sichtbar wird:
- **Dauer-Ping mit Zeitstempel**: \`ping -t <IP>\` (Windows, dauerhaft) bzw. \`ping <IP>\` unter Linux,
  über Stunden mitprotokolliert. Die Uhrzeit gibt \`ping\` dabei nicht von selbst aus, sie wird zum Beispiel
  per Skript mitgeschrieben. Gesucht sind **Paketverluste und Ausreißer in der Antwortzeit**,
  nicht der Durchschnitt.
- **Logfiles und Auslastung** des betroffenen Servers zu genau diesen Zeitpunkten: Läuft ein
  Cronjob (zeitgesteuerter Auftrag unter Linux), ein Backup, ein Virenscan? Fallen die Aussetzer auf **Stoßzeiten**?
►► **Erst die Korrelation Zeitpunkt ↔ Last macht aus der Beobachtung eine Diagnose.**

„Das Netzwerk geht nicht" ist keine Fehlermeldung, sondern eine Beobachtung. Die Suche folgt
immer derselben Reihenfolge:

1. **Eingrenzen — vor jedem Befehl.** Was genau funktioniert nicht, **seit wann**, und ist
   **nur ein Arbeitsplatz betroffen oder alle**? Die Antwort auf die letzte Frage halbiert die
   Suche sofort: ein einzelner Rechner deutet auf das Gerät, alle auf Switch, Router oder
   Provider.
2. **Von unten nach oben prüfen** (entlang des OSI-Modells, siehe Modul 03, Abschnitt 3.2):
   Kabel und Verbindungs-LED → IP-Adresse (\`ipconfig\` / \`ip addr\`) → Gateway erreichbar
   (\`ping\` auf den Router) → Namensauflösung (\`nslookup\`) → Anwendung.
3. **Eine Ursache nach der anderen ausschließen** — immer nur **eine** Änderung auf einmal,
   sonst weiß am Ende niemand, was geholfen hat.
4. **Ergebnis dokumentieren**, damit derselbe Fall beim nächsten Mal schneller gelöst ist
   (Ticketsystem, siehe Modul 07, Abschnitt 7.3).

⚠️ **Die häufigste Falle ist der Sprung zur Vermutung:** Wer sofort den Treiber neu installiert,
ohne zu wissen, ob der Nachbarplatz auch betroffen ist, sucht am falschen Ende.
⚠️ **Zweite Falle:** Ein \`ping\` ohne Antwort beweist nicht, dass der Server aus ist; oft blockiert nur die Firewall den Ping. 
Außerdem: Klappt \`ping 8.8.8.8\`, aber keine Webseite über ihren Namen, liegt es meist am DNS.

### Typische IHK-Aufgabenstellungen

- Erklären Sie den DHCP-DORA-Ablauf Schritt für Schritt.
- Unterscheiden Sie WPA2-PSK und WPA2-Enterprise. Wann setzen Sie welches ein?
- Sie können kein Internet trotz LAN-Anschluss. Welche Befehle nutzen Sie zur Diagnose?
- Ordnen Sie Konsolenbefehle ihrem Zweck zu, z. B. \`ipconfig\` (Windows) und \`ip addr\` (Linux) zur Anzeige der IP-Konfiguration.

### Merksätze

- **DHCP: Discover → Offer → Request → Acknowledge (DORA)**
- **PSK = einfach & privat, Enterprise = sicher & professionell**

### Selbsttest

**Frage 1:** Ein Notebook erhält die IP 169.254.1.1. Was ist passiert?
<details>
<summary>Lösung anzeigen</summary>
Das Notebook konnte keine IP vom DHCP-Server erhalten und hat sich selbst eine Link-Local-Adresse (169.254.x.x) zugewiesen. Der DHCP-Server ist nicht erreichbar, ausgeschaltet oder hat keine freie Adresse mehr.
</details>

**Frage 2:** Welcher Befehl zeigt Dir unter Linux die aktuelle IP-Adresse?
<details>
<summary>Lösung anzeigen</summary>
\`ifconfig\` (alt) oder \`ip addr show\` (modern, iproute2). Unter Windows: \`ipconfig\`.
</details>

**Frage 3:** Wann würden Sie VPN einsetzen?
<details>
<summary>Lösung anzeigen</summary>
Wenn Mitarbeiter von extern (z. B. öffentliches WLAN, Homeoffice) sich sicher ins Unternehmensnetz verbinden müssen. VPN verschlüsselt die Daten.
</details>

---

## 4.6 Programmiersprachen kennen und einordnen {#46-programmiersprachen}

**Einordnung:** Verständnis von Programmierkonzepten und Sprachenklassifikation. Taxonomiestufe: Verstehen und Anwenden. Mittlere bis hohe Prüfungsrelevanz.

### Compiler, Linker, Interpreter

| Typ | Funktionsweise | Vorteile | Nachteile | Beispielsprachen |
|-----|---|---|---|---|
| **Compiler** | Übersetzt Quellcode einmalig zu Maschinencode (.exe, .bin) | Schnelle Ausführung, auf dem Zielrechner ist kein Compiler nötig | Längere Kompilierung, plattformabhängig | C, C++, Rust, Java (zu Bytecode) |
| **Interpreter** | Führt Quellcode zeilenweise aus (on-the-fly) | Plattformunabhängig, schnelle Fehlersuche | Langsamere Ausführung | Python, JavaScript, Bash, Ruby |
| **JIT (Just-in-Time)** | Hybridansatz: Kompilierung bei Ausführung | Balance zwischen Geschwindigkeit und Flexibilität | Komplexer | Java (JVM), C# (.NET) |

**Linker (Binder):** Er fügt die einzeln übersetzten Dateien (Objektdateien) und die benutzten Bibliotheken zu einem ausführbaren Programm
zusammen. Ablauf bei C: Quelldateien → Compiler → Objektdateien → **Linker** → Programm.
⚠️ **Typische Falle:** Meldet der Compiler keinen Fehler, entsteht aber trotzdem kein Programm, sucht man beim Linker: Oft fehlt eine Bibliothek.

### Prozedurale und objektorientierte Programmierung

**Prozedural (eine Form der imperativen, also anweisenden Programmierung):**
- Ablauf: Schritt-für-Schritt-Anweisungen
- Fokus: **Wie** soll es getan werden? Der Ablauf steht im Mittelpunkt. (HOW)
- Beispiele: C, Pascal, Bash, Fortran
- Nachteil: Code-Wiederholung, schwer wartbar bei großen Projekten

**Objektorientiert (OOP):**
- Ablauf: Objekte mit Attributen und Methoden
- Fokus: Was sind die Objekte? (WHAT)
- Beispiele: Java, C++, C#, Python, Smalltalk
- Vorteil: Modularität, Wiederverwendung, Wartbarkeit

### Variablen und Datentypen

| Datentyp | Größe (Beispiel) | Wertebereich | Beispiel |
|----------|---|---|---|
| **Integer (int)** | 32 Bit (oft) | -2.147.483.648 bis 2.147.483.647 | 42, -15 |
| **Float/Double** | 32/64 Bit | Dezimalzahlen | 3.14, -0.5 |
| **Boolean (bool)** | logisch 1 Bit | true, false | Bedingungen |
| **Char (char)** | 8/16 Bit | einzelnes Zeichen | 'A', '5' |
| **String** | Variabel | Text beliebiger Länge | "Hallo Welt" |
| **Date (Datum)** | je nach Sprache | Kalendertage | 14.03. eines Jahres |

⚠️ **Typische Fallen:** Ein \`int\` speichert keine Nachkommastellen: Beim Umwandeln und bei der Ganzzahldivision fallen sie weg. \`float\` und \`double\` speichern viele Dezimalbrüche nur angenähert, für
Geldbeträge nimmt man darum lieber einen Dezimaltyp (C#: \`decimal\`, Java: \`BigDecimal\`). \`'5'\` ist ein Zeichen und \`"5"\` ein Text, mit beiden rechnet man nicht wie mit der Zahl 5.

**Welcher Typ passt?** Zahl ist, womit man rechnet. Postleitzahl und Telefonnummer sind **Text**, denn als Zahl würde aus 01067 die 1067, und ein Pluszeichen ginge verloren. Ein Tag gehört in ein **Datum**, damit das Sortieren stimmt.

### Datenstrukturen

- **Array:** Feste Größe, gleiche Datentypen, Index 0..n-1
  \`\`\`
  int zahlen[5] = {10, 20, 30, 40, 50};
  zahlen[2]       // liefert 30, das dritte Element (Index 0, 1, 2)
  \`\`\`

- **Liste (dynamisch):** Variable Größe, auch unterschiedliche Datentypen
  \`\`\`
  Liste: [1, 'Hallo', 3.14]
  \`\`\`

### Kontrollstrukturen

#### Verzweigung (if/else, switch)

**if/else:**
\`\`\`
if (bedingung) {
    // Code wenn wahr
} else {
    // Code wenn falsch
}
\`\`\`

**switch:**
\`\`\`
switch (variable) {
    case 1:
        // Code für Wert 1
        break;
    case 2:
        // Code für Wert 2
        break;
    default:
        // Standardfall
}
\`\`\`
\`break\` beendet den Fall. Fehlt es, laufen in C und Java auch die folgenden Fälle mit. \`default\` gilt, wenn kein Fall passt.

#### Schleifen (for, while, do-while)

| Schleife | Typ | Syntax | Anwendung |
|----------|-----|--------|-----------|
| **for** (**Zählschleife**) | Kopfgesteuert | \`for (int i=0; i<10; i++) { }\` | **Bekannte** Anzahl Iterationen |
| **while** | Kopfgesteuert | \`while (bedingung) { }\` | Unbekannte Anzahl, vor Prüfung |
| **do-while** | Fußgesteuert | \`do { } while (bedingung);\` | Mindestens 1x Ausführung |

**Unterschied:** Kopfgesteuert (for, while) prüft die Bedingung **vor** der Ausführung; fußgesteuert (do-while) **nach** ihr — deshalb läuft do-while mindestens einmal.
⚠️ **Die Prüfung unterscheidet zusätzlich nach dem Abbruchgrund:** Die **Zählschleife** (\`for\`) läuft eine **vorher bekannte** Anzahl von Durchläufen; die **bedingungsgesteuerte** Schleife (\`while\`, \`do-while\`) läuft, bis eine Bedingung umschlägt. Im Pseudocode heißen sie \`FÜR i = 1 BIS n TUN\` und \`SOLANGE …\` bzw. \`WIEDERHOLE … BIS …\`.
⚠️ **Endlosschleife:** Sie entsteht, wenn die Bedingung zum Beenden nie eintritt, meist weil der Rumpf die geprüfte Variable nicht oder falsch ändert. Eine Schleife mit sehr vielen Durchläufen ist noch keine Endlosschleife, solange sie irgendwann endet.

### Prozeduren und Funktionen

| Merkmal | Prozedur | Funktion |
|---------|----------|----------|
| **Rückgabewert** | Keiner (void) | Genau ein Wert (ggf. strukturiert, z. B. Objekt/Array) |
| **Syntax (Java)** | \`void prozedur()\` | \`int funktion()\` |
| **Beispiel** | \`void print()\` | \`int add(int a, int b) { return a+b; }\` |

### Klassen, Objekte, Methoden, Sichtbarkeit

**Klasse:** Bauplan für Objekte

\`\`\`
class Auto {
    // Attribute (Sichtbarkeit)
    public String farbe;      // Öffentlich
    private int baujahr;      // Privat
    protected int ps;         // Geschützt (Subklassen, in Java auch dasselbe Paket)
    
    // Methoden
    public void fahren() {
        System.out.println("Fährt...");
    }
    
    private void warten() {
        System.out.println("Service...");
    }
}
\`\`\`

**Sichtbarkeit:**
- \`public (+)\`: Von überall sichtbar und nutzbar
- \`private (-)\`: Nur innerhalb der Klasse
- \`protected (#)\`: Innerhalb der Klasse und ihrer Subklassen (abgeleitete Klassen); in Java zusätzlich im selben Paket

### Bibliotheken und Frameworks

- **Bibliothek:** Sammlung von vordefinierten Funktionen (z. B. math.h in C, numpy in Python)
- **Framework:** Strukturierter Rahmen für Anwendungen (z. B. Spring in Java, Django in Python, Angular in TypeScript)

### Skriptsprachen

- **Shell-Skript (Bash):** Befehle für Linux/Unix-Automatisierung
- **PowerShell:** Befehle für Windows-Automatisierung
- **Python:** Universelle Skriptsprache, einfache Syntax, große Community

### Debugging und Fehlerarten

- **Formale Fehler (Syntaxfehler):** Falsche Grammatik, Compiler/Interpreter erkennt sie
- **Inhaltliche Fehler (Logikfehler):** Programm läuft, aber liefert falsche Ergebnisse
- **Laufzeitfehler:** Das Programm startet, bricht aber bei bestimmten Werten ab (z. B. Division durch 0)
  
**Debugging-Methoden:**
- Print-Statements (Variablen ausgeben)
- Debugger: an Haltepunkten (Breakpoints) anhalten, Zeile für Zeile weitergehen (Step-Over) oder in eine aufgerufene Funktion hineinspringen (Step-Into), Variablen beobachten (Watch)
- Unit-Tests (automatische Tests einzelner Funktionen)

**Fehler vermeiden und finden:**
- **Sprechende Bezeichner:** Variablen und Funktionen nach ihrer Aufgabe benennen (\`anzahlBestellungen\` statt \`x\`) – so fallen Logikfehler beim Lesen auf.
- **Grenzfälle testen:** leere Liste, genau ein Element, Höchst- und Mindestwert, Wert direkt an der Grenze.
- **Eingaben abfangen:** Ungültige oder fehlende Eingaben prüfen, bevor damit gerechnet wird.
- **Testfälle mit festem Soll:** Zu jeder Eingabe steht das erwartete Ergebnis vorher fest; Abweichung = Fehler.

### Algorithmen und typische Rechenverfahren

Ein **Algorithmus** ist eine endliche, eindeutige Folge von Schritten, die aus einer Eingabe eine
Ausgabe erzeugt. In der Prüfung tauchen immer dieselben Grundverfahren auf — meist als
Schreibtischtest (Abschnitt 4.7) oder als Pseudocode-Lücke.

**Suchen in einer Liste**

| Verfahren | Vorgehen | Voraussetzung | Aufwand |
|---|---|---|---|
| **Lineare Suche** | jedes Element der Reihe nach vergleichen | keine | im Mittel halbe Listenlänge |
| **Binäre Suche** | Mitte prüfen, dann die Hälfte verwerfen, wiederholen | **Liste muss sortiert sein** | sehr schnell, halbiert bei jedem Schritt |

**Minimum oder Maximum bestimmen** ist der Sonderfall der linearen Suche: Erstes Element als
vorläufiges Minimum merken, jedes weitere damit vergleichen, bei kleinerem Wert den Merker
ersetzen. ⚠️ **Der Merker wird mit dem ersten Element vorbelegt, nicht mit 0** — sonst findet
man in einer Liste positiver Zahlen nie ein Minimum.

**Sortieren durch Tauschen (Bubble-Prinzip):** Zwei benachbarte Elemente vergleichen und
vertauschen, wenn sie in der falschen Reihenfolge stehen; das wiederholen, bis kein Tausch mehr
nötig ist. ⚠️ **Zum Tauschen zweier Variablen braucht man eine dritte (Hilfsvariable):**
\`h = a; a = b; b = h\`. Ohne sie überschreibt die erste Zuweisung den Wert, den man noch braucht.

**Rekursion** heißt: eine Funktion ruft sich selbst auf. Jede Rekursion braucht eine
**Abbruchbedingung**, sonst läuft sie unendlich (Stack Overflow).
Beispiel Fakultät: \`n! = n × (n−1)!\`, Abbruch bei \`1! = 1\`.
Werte: 1! = 1 · 2! = 2 · 3! = 6 · 4! = 24 · 5! = 120.
Dieselbe Aufgabe lässt sich **iterativ** mit einer Schleife lösen — in der Prüfung ist meist die
Schleifenvariante gefragt, weil sie sich im Schreibtischtest nachvollziehen lässt.

**Ganzzahldivision (DIV) und Restwertbildung (MOD, „Modulo“)**

- \`17 DIV 5 = 3\` — wie oft passt 5 vollständig in 17
- \`17 MOD 5 = 2\` — was bleibt übrig

⚠️ **MOD ist das Werkzeug für „Ziffern zerlegen" und „gerade oder ungerade".**
\`zahl MOD 10\` liefert die letzte Ziffer, \`zahl DIV 10\` schneidet sie ab — wiederholt angewandt
ergibt das die **Quersumme**. \`zahl MOD 2 = 0\` bedeutet: die Zahl ist gerade.

**Euklidischer Algorithmus (größter gemeinsamer Teiler), Subtraktionsmethode:**
Solange a ≠ b: den größeren durch die Differenz ersetzen. Übrig bleibt der ggT.
Beispiel 6 und 18 → 6/12 → 6/6 → **ggT = 6.**

**Fibonacci-Folge:** Jede Zahl ist die Summe ihrer beiden Vorgänger, Start 0 und 1:
0, 1, 1, 2, 3, 5, 8, 13, … Im Pseudocode werden dafür **zwei Merker** mitgeführt und in jedem
Durchlauf weitergeschoben.

**Eingabevalidierung:** Eine Eingabe wird geprüft, **bevor** mit ihr gerechnet wird. Das Muster
ist die fußgesteuerte Schleife: einlesen, prüfen, **wiederhole bis** der Wert im gültigen
Bereich liegt.

\`\`\`
WIEDERHOLE
    Eingabe: zahl
    WENN zahl < 1 ODER zahl > 100 DANN
        Ausgabe: "Ungültige Eingabe"
    ENDE WENN
BIS zahl >= 1 UND zahl <= 100
Ausgabe: zahl
\`\`\`

⚠️⚠️ **In diesem Muster stehen ZWEI Bedingungen, und sie sind zueinander negiert:**
* hinter **WENN** die **Ungültigkeits**bedingung — sie löst die Fehlermeldung aus
  (\`zahl < 1 ODER zahl > 100\`),
* hinter **BIS** die **Gültigkeits**bedingung — sie beendet die Schleife
  (\`zahl >= 1 UND zahl <= 100\`).

**\`WIEDERHOLE … BIS\` wiederholt so lange, BIS die Bedingung WAHR wird.** Wer dort die
Ungültigkeitsbedingung einsetzt, bekommt das genaue Gegenteil: Die Schleife endet bei einer
falschen Eingabe und läuft bei einer richtigen weiter.
⚠️ **Merke auch die Umkehrung der Verknüpfung:** aus \`< 1 ODER > 100\` wird \`>= 1 UND <= 100\`.
Aus ODER wird UND, wenn man negiert.

### Praxisbeispiel 1: Prozedural vs. OOP

**Prozedural (C):**
\`\`\`c
int alter = 25;
char name[50] = "Max";
void person_info(char *n, int a) {
    printf("%s ist %d Jahre alt\\n", n, a);
}
\`\`\`

**Objektorientiert (Java):**
\`\`\`java
class Person {
    public String name;
    public int alter;
    
    public void info() {
        System.out.println(name + " ist " + alter + " Jahre alt");
    }
}
Person max = new Person();
max.name = "Max";
max.alter = 25;
max.info();
\`\`\`

### Praxisbeispiel 2: Compiler vs. Interpreter

**Compiler (Java):**
1. Quellcode → \`javac\` → Bytecode (.class)
2. Die JVM (Java Virtual Machine) führt den Bytecode aus und übersetzt häufig genutzte Teile dabei in Maschinencode (JIT). Der Bytecode ist plattformunabhängig, Java ist also eine Mischform
3. Schnell, aber Kompilierzeit

**Interpreter (Python):**
1. Quellcode → Python-Interpreter (zeilenweise)
2. Sofortige Ausführung und Fehlerdiagnose
3. Langsamer, aber flexibel

### Typische IHK-Aufgabenstellungen

- Unterscheiden Sie Compiler und Interpreter. Nennen Sie je zwei Beispielsprachen.
- Ein Programm soll 10x eine Datei verarbeiten. Welche Schleife nutzen Sie (for, while, do-while)?
- Erklären Sie die Unterschiede zwischen private, public und protected.
- Was ist ein Logikfehler? Nennen Sie ein Beispiel.

### Merksätze

- **Compiler = schnell, Interpreter = flexibel**
- **Prozedural = HOW, Objektorientiert = WHAT**
- **Kopfgesteuert prüft vor Ausführung, fußgesteuert nach**

### Selbsttest

**Frage 1:** Welche Schleife wird mindestens einmal durchlaufen?
<details>
<summary>Lösung anzeigen</summary>
Die do-while-Schleife (fußgesteuert), da die Bedingung erst nach der Ausführung geprüft wird.
</details>

**Frage 2:** Kann ich auf ein Attribut mit \`private\` von außerhalb der Klasse zugreifen?
<details>
<summary>Lösung anzeigen</summary>
Nein, private Attribute sind nur innerhalb der Klasse sichtbar. Von außen sind Getter/Setter-Methoden nötig.
</details>

**Frage 3:** Unterscheiden Sie Prozedur und Funktion.
<details>
<summary>Lösung anzeigen</summary>
Eine Prozedur hat keinen Rückgabewert (void), eine Funktion gibt einen Wert zurück (int, String, etc.).
</details>

---

## 4.7 Programmierwerkzeuge und UML {#47-programmierwerkzeuge}

**Einordnung:** Praktische Modellierung und Visualisierung von Software. Taxonomiestufe: kennen und anwenden. Sehr hohe Prüfungsrelevanz (Diagramme, Pseudocode und Schreibtischtest werden in der Prüfung erwartet).

### Pseudocode für Kontrollstrukturen

Pseudocode ist eine sprachunabhängige Darstellung von Algorithmen:

**Beispiel: Verzweigung und Schleife**

\`\`\`
Eingabe: Alter (in Jahren)

WENN Alter < 18 DANN
    Ausgabe: "Du bist minderjährig"
SONST WENN Alter >= 18 UND Alter < 65 DANN
    Ausgabe: "Du bist berufstätig"
SONST
    Ausgabe: "Du bist Rentner"
ENDE WENN

Summe = 0
FÜR i = 1 BIS 10 TUN
    Summe = Summe + i
    Ausgabe: "i = " + i + ", Summe = " + Summe
ENDE FÜR
\`\`\`

### Struktogramm und Programmablaufplan

> **Nicht AP1:** Struktogramm und PAP sind im Prüfungskatalog (2. Auflage) gestrichen. Für die AP1 zählen Pseudocode und UML.

Beides sind **grafische Darstellungen eines Algorithmus** — der Unterschied liegt in der Form,
nicht im Inhalt.

**Programmablaufplan (PAP) nach DIN 66001** — Ablauf als Flussdiagramm mit Pfeilen:

| Symbol | Bedeutung |
|---|---|
| **Oval / abgerundetes Rechteck** | **Start/Ende (Grenzstelle)** |
| **Parallelogramm** | **Eingabe/Ausgabe** |
| **Rechteck** | **Anweisung (Operation)** |
| **Raute** | **Verzweigung (Entscheidung)** — zwei Ausgänge, „ja" und „nein" |

**Struktogramm (Nassi-Shneiderman)** — dieselbe Logik als ineinander geschachtelte Kästen ohne
Pfeile. Sequenz = Kästen untereinander, Verzweigung = geteiltes Dreieckfeld, Schleife = Rahmen
um den wiederholten Block.

⚠️ **Merkregel:** **PAP fließt, Struktogramm schachtelt.** Ein Struktogramm kann keinen Sprung
darstellen — genau das ist der Zweck: es erzwingt strukturierte Programmierung.

### UML (Unified Modeling Language)

#### Use-Case-Diagramm (Anwendungsfalldiagramm)

**Zweck:** Zeigt Interaktion zwischen Akteuren und Systemen

**Elemente:**
- **Akteur (Actor):** Benutzer oder externes System (Strichmännchen)
- **Anwendungsfall (Use Case):** Funktionalität (Oval)
- **include:** Starke Abhängigkeit (wird immer mit ausgeführt, gestrichelter Pfeil, Beschriftung "<<include>>")
- **extend:** Optionale Abhängigkeit (kann ausgeführt werden, gestrichelt, Label "<<extend>>")
- **Pfeilrichtung:** <<include>> zeigt vom Basisfall zum eingebundenen Fall, <<extend>> vom erweiternden Fall zum Basisfall

**Beispiel: Online-Shop**

\`\`\`
[Kunde] -----> (Artikel anzeigen)
  |
  +-----> (Artikel kaufen) 
            |
            +--- <<include>> ---> (Zahlung verarbeiten)
            |
            +<-- <<extend>> --- (Rabatt anwenden) [optional]
  
[Admin] -----> (Benutzer verwalten)
\`\`\`

#### Klassendiagramm

**Zweck:** Struktur von Klassen und ihre Beziehungen darstellen

**Syntax:**

\`\`\`
+------------------+
|    ClassName     |
+------------------+
| + öffentlich: int|
| - privat: String|
| # geschützt: bool|
+------------------+
| + methode1()     |
| - methode2(): int|
+------------------+
\`\`\`

**Sichtbarkeit:**
- \`+\` public — von überall sichtbar
- \`-\` private — nur innerhalb der eigenen Klasse
- \`#\` protected — zusätzlich in abgeleiteten Klassen
- \`~\` package — innerhalb desselben Pakets

**Syntax laut Prüfungskatalog:**
- Attribut: \`Sichtbarkeit Attributname : Typ {Eigenschaften}\`
- Methode: \`Sichtbarkeit Methodenname( parameter1 : Typ, … ) : Rückgabetyp {Eigenschaften}\`
- Eigenschaften sind z. B. \`{static, final}\`

**Besondere Klassen:**
- **Abstrakte Klasse:** Name *kursiv* und mit \`{abstract}\` gekennzeichnet; sie kann nicht selbst
  instanziiert werden und kann abstrakte Methoden (Kopf ohne Rumpf) enthalten. Umgekehrt muss jede
  Klasse mit einer abstrakten Methode selbst abstrakt sein.
- **Schnittstelle:** mit \`<<interface>>\` über dem Namen; sie schreibt nur Methodenköpfe vor.
  Eine Klasse, die sie erfüllt, wird mit einer **gestrichelten** Linie und leerer Pfeilspitze
  verbunden (Implementierung) — im Unterschied zur durchgezogenen Linie bei der Vererbung.

**Beziehungen:**
- **Vererbung (Generalisierung):** Durchgezogene Linie mit leerer Pfeilspitze, die auf die Oberklasse zeigt (z. B. Auto → Fahrzeug)
- **Assoziation:** Verbindungslinie (z. B. Fahrer —— Auto), ggf. mit Pfeil für Navigationsrichtung; Multiplizitäten an den Enden (1, *, 0..1)
- **Komposition:** Volle Raute (z. B. Haus ◆ Zimmer, starke Abhängigkeit: ohne Haus kein Zimmer)
- **Aggregation:** Leere Raute (z. B. Team ◇ Spieler, schwache Abhängigkeit: der Spieler bleibt, wenn sich das Team auflöst)
- ⚠️ **Typische Falle:** Die Raute sitzt immer am **Ganzen** (Haus, Team), nie am Teil.

**Multiplizitäten:**
- \`1\` genau eine
- \`*\` beliebig viele (0..*)
- \`0..1\` keine oder eine
- \`1..*\` mindestens eine

**Beispiel: E-Commerce-Klassen**

\`\`\`
+------+ 1  erstellt  0..* +-----------+ 0..*  enthält  1..* +---------+
| User |-------------------| Order     |---------------------| Product |
+------+                   +-----------+                     +---------+
                           | - orderId |
                           | - date    |
                           +-----------+
\`\`\`
So liest man es: Ein User erstellt keine oder viele Orders, jede Order gehört zu genau einem User. Eine Order enthält mindestens ein
Product, ein Product kann in keiner oder in vielen Orders stehen. ⚠️ Die Zahl liest man am
anderen Ende: Wie viele Products gehören zu **einer** Order? Die Antwort (1..*) steht beim Product.

#### Aktivitätsdiagramm

**Zweck:** Ablauf von Prozessen, Entscheidungen, parallele Aktionen

**Elemente:**
- **Startknoten:** voll ausgefüllter Kreis (●)
- **Endknoten:** ausgefüllter Kreis in einem Ring (◉)
- **Aktion:** Rechteck mit abgerundeten Ecken
- **Entscheidung/Verzweigung:** Raute
- **Parallele Abläufe:** Dicke Balken (Synchronisierung); am ersten Balken teilt sich der Ablauf, am zweiten wartet er auf alle Teile
- ⚠️ **Typische Falle:** Hinter der Raute läuft nur **ein** Weg, hinter dem Balken laufen **alle** Wege. An den Ausgängen der Raute steht die Bedingung in eckigen Klammern.

**Beispiel: Bestellprozess**

\`\`\`
          ●
          |
          v
    (Artikel auswählen)
          |
          v
       Raute (Zahlungsart?)
       /              \\
   [online]        [Lastschrift]
     /                  \\
    v                    v
(Kreditkarte)      (Kontoinfo)
    \\                  /
     v                v
 (Bestellung verarbeiten)
    |
    v
   ◉
\`\`\`

### Bildschirmausgabemasken (UI-Entwurf)

**Zweck:** Visualisierung von Benutzeroberflächen vor Implementierung

**Prinzipien:**
- **Software-Ergonomie:** Einfach, intuitiv, keine Überladung
- **Corporate Identity:** Farben, Logos, Schriftzüge des Unternehmens
- **Barrierefreiheit:** Große Schriften, hoher Kontrast, Tastaturzugriff

**Beispiel: Login-Maske**

\`\`\`
+=========================+
|  MyCompany Login        |
+=========================+
| [Logo]                  |
|                         |
| Benutzername: [____]    |
| Passwort:     [____]    |
|                         |
|  [Anmelden]  [Zurück]   |
+=========================+
\`\`\`

**Die Grundsätze der Dialoggestaltung nach ISO 9241-110**

Die Norm nennt **sieben** Grundsätze dafür, wann eine Benutzeroberfläche gebrauchstauglich ist —
alle sieben werden geprüft. Die Tabelle nutzt die bekannten Namen der älteren Fassung. Seit 2020 heißt
Fehlertoleranz „Robustheit gegen Benutzungsfehler“ und Lernförderlichkeit „Erlernbarkeit“;
Individualisierbarkeit gehört zur Steuerbarkeit, neu ist die „Benutzerbindung“:

| Grundsatz | Bedeutung | Beispiel aus dem Maskenentwurf |
|---|---|---|
| **Aufgabenangemessenheit** | Der Dialog stellt genau die Funktionen bereit, die für die Aufgabe nötig sind — **ohne unnötige Schritte** | keine Pflichtfelder, die für den Vorgang belanglos sind |
| **Selbstbeschreibungsfähigkeit** | Verständlich **ohne Vorwissen**, jeder Schritt erklärt sich selbst | zu jedem Feld ein Hinweistext mit dem erwarteten Format |
| **Erwartungskonformität** | einheitlich und **konsistent** | der OK-Button steht in allen Masken an derselben Stelle |
| **Steuerbarkeit** | Der Nutzer bestimmt **Ablauf und Tempo** | jeder Schritt lässt sich rückgängig machen |
| **Fehlertoleranz** | Ein Fehler führt **nicht zum Abbruch**, sondern lässt sich korrigieren | ein falsches Datum erzeugt eine korrigierbare Meldung |
| **Individualisierbarkeit** | anpassbar an den einzelnen Nutzer | erfahrene Nutzer verwenden Tastenkürzel statt Menüs |
| **Lernförderlichkeit** | unterstützt beim **Erlernen** des Systems | ein Assistent führt beim ersten Mal durch den Vorgang, Tastenkürzel werden im Menü mit angezeigt |

⚠️ **Die häufigste Prüfungsfrage betrifft die Fehlermeldung.** Eine Meldung wie „Fehler 37"
nennt weder Ursache noch Lösungsweg — das verletzt die **Selbstbeschreibungsfähigkeit**, nicht
die Fehlertoleranz. **Fehlertoleranz heißt: der Fehler ist korrigierbar. Selbstbeschreibungs-
fähigkeit heißt: der Nutzer versteht, was zu tun ist.**

⚠️ **Aufgabenangemessenheit meint NICHT „möglichst viele Hilfetexte"** und auch nicht
„auf jedem Gerät gleich aussehen" — sondern **möglichst wenige Schritte für die Aufgabe**.

**Barrierefreiheit in der Maske** gehört dazu: ausreichender Kontrast, skalierbare Schrift,
vollständige **Tastaturbedienbarkeit** ohne Maus, Beschriftungen, die ein Screenreader vorlesen
kann (siehe auch Modul 03, Abschnitt 3.3).

### Webseiten beurteilen

| Beobachtung | Maßnahme |
|---|---|
| Auf dem Smartphone muss man seitlich schieben | **responsives Design:** Das Layout passt sich der Bildschirmbreite an |
| Die Seite lädt langsam | Bilder verkleinern und komprimieren |
| Der Browser meldet „nicht sicher“ | Zertifikat einrichten, Seite über **HTTPS** ausliefern |
| Das Vorleseprogramm kann Bilder nicht beschreiben | **Alternativtexte** hinterlegen |
| Wichtiges findet man erst nach vielen Klicks | Menü gliedern, häufig Gesuchtes auf die Startseite |

### QR-Codes einsetzen

Ein **QR-Code** ist ein quadratisches Muster aus Kästchen, das eine Kamera als Text liest, meist als Webadresse. Das erspart das Abtippen, z. B. auf Geräteaufklebern.

- **Fehlerkorrektur:** Zusätzliche Prüfdaten halten den Code lesbar, wenn ein Teil verschmutzt ist: Stufe L etwa 7 %, M 15 %, Q 25 %, H 30 %. Eine höhere Stufe braucht mehr Platz im Code.
- **Inhalt:** Eine gleichbleibende **Webadresse** speichern, nicht den ganzen Text. Der gedruckte Code bleibt dann gültig, auch wenn die Seite dahinter geändert wird.
- **Vorsicht:** Man sieht einem Code nicht an, wohin er führt. Vor dem Öffnen die angezeigte Adresse prüfen, denn Betrüger überkleben Codes.

### Fehler in Quellcode finden und Schreibtischtest

**Formaler Fehler (Syntaxfehler):**
\`\`\`java
int x = 5    // Fehler: Semikolon fehlt
\`\`\`

**Logischer Fehler:**
\`\`\`java
int summe = 0;
for (int i = 1; i <= 5; i++) {
    summe = i;  // Fehler: sollte summe += i sein
}
// Ergebnis: summe = 5 (statt 15)
\`\`\`

### Schreibtischtest-Beispiel (ZWINGEND!)

Der Schreibtischtest wird meist an einer **Zählschleife** (FÜR-Schleife) geführt: Die Zahl der
Durchläufe steht vorher fest, deshalb lässt sich jede Zeile der Tabelle nachvollziehen. Bei
verschachtelten oder bedingungsgesteuerten Schleifen wird jede Wiederholung einzeln eingetragen.

⚠️ **Typische Fallen:** mit dem alten statt dem neuen Wert weiterrechnen · den letzten Durchlauf vergessen (\`BIS n\` schließt n ein) · eine
Ausgabe **vor** der Änderung mit dem Wert **danach** eintragen. Immer Zeile für Zeile in der Reihenfolge des Codes arbeiten.

**Pseudocode-Programm:**

\`\`\`
Eingabe: n = 3

Summe = 0
FÜR i = 1 BIS n TUN
    Summe = Summe + i * 2
    Ausgabe: i, Summe
ENDE FÜR

Ausgabe: "Finale Summe: " + Summe
\`\`\`

**Schreibtischtest-Tabelle:**

| Iteration | i | Bedingung (i <= n) | Summe (alt) | i*2 | Summe (neu) | Ausgabe |
|-----------|---|---|---|---|---|---|
| Start | - | - | 0 | - | 0 | - |
| 1 | 1 | 1 <= 3? JA | 0 | 2 | 0+2=2 | "1, 2" |
| 2 | 2 | 2 <= 3? JA | 2 | 4 | 2+4=6 | "2, 6" |
| 3 | 3 | 3 <= 3? JA | 6 | 6 | 6+6=12 | "3, 12" |
| 4 | 4 | 4 <= 3? NEIN | - | - | - | Schleife endet |
| Ende | - | - | - | - | 12 | "Finale Summe: 12" |

**Ergebnis:** Finale Summe = 12

### Praxisbeispiel 1: Use-Case-Diagramm für Krankenhaus

\`\`\`
[Patient] -----> (Termin buchen)
  |
  +-----> (Behandlung)
            |
            +--- <<include>> ---> (Rechnung)

[Arzt] -----> (Diagnose stellen)
       |
       +-----> (Rezept ausstellen)
                 |
                 +<-- <<extend>> --- (Nebenwirkungswarnung) [optional]

[Admin] -----> (Benutzer verwalten)
\`\`\`

### Praxisbeispiel 2: Klassendiagramm für Bibliothek

\`\`\`
+----------+ 0..*   leiht   0..* +---------+
| Benutzer |---------------------|  Buch   |
+----------+                     +---------+
| - id     |                     | - isbn  |
| - name   |                     | - titel |
+----------+                     | - autor |
                                 | - jahr  |
                                 +---------+
\`\`\`
Ein Benutzer kann keine oder viele Bücher leihen, ein Buch wird nacheinander von keinem oder vielen Benutzern geliehen.

### Typische IHK-Aufgabenstellungen

- Erstellen Sie ein Use-Case-Diagramm für ein Geldautomaten-System (Kunde, Admin, Netzwerk).
- Zeichnen Sie ein Klassendiagramm mit Vererbung: Fahrzeug, Auto, Motorrad.
- Beschreiben Sie den Unterschied zwischen include und extend im Use-Case-Diagramm.
- Führen Sie einen Schreibtischtest für einen gegebenen Pseudocode durch.
- Entwerfen Sie eine Benutzeroberfläche (UI-Mockup) für eine Buchungssoftware.

### Merksätze

- **Use-Case: Wer macht Was mit dem System?**
- **Klasse: Was sind die Eigenschaften und Fähigkeiten?**
- **Aktivität: Wie läuft der Prozess ab?**
- **Schreibtischtest: Variable Schritt für Schritt nachvollziehen**

### Selbsttest

**Frage 1:** Unterscheiden Sie include und extend im Use-Case-Diagramm.
<details>
<summary>Lösung anzeigen</summary>
include: Starke, obligatorische Abhängigkeit (muss immer ausgeführt werden). extend: Optionale, bedingte Abhängigkeit (kann ausgeführt werden).
</details>

**Frage 2:** Was bedeutet die Multiplizität \`0..*\` in einem Klassendiagramm?
<details>
<summary>Lösung anzeigen</summary>
Keine oder beliebig viele (unbegrenzte Anzahl). Beispiel: Ein Kunde kann 0 bis unendlich viele Bestellungen haben.
</details>

**Frage 3:** Sie erstellen ein Aktivitätsdiagramm. Wie notieren Sie parallele Abläufe?
<details>
<summary>Lösung anzeigen</summary>
Mit dicken Balken (Synchronisierungsbalken) oben und unten. Sie teilen den Fluss in mehrere parallele Pfade und synchronisieren ihn am Ende wieder.
</details>

---

## 4.8 Grundlagen relationaler Datenbanken {#48-datenbanken}

**Einordnung:** Verständnis von Datenmodellierung für Anwendungssysteme. Taxonomiestufe: Verstehen und Anwenden.

> **AP1 und AP2:** Einfache ER-Modelle mit Kardinalitäten und Schlüsseln sind Stoff der AP1 und kamen zuletzt oft dran. Nur für die AP2 zählen die Teile **Normalisierung** und **SQL-Abfragen**. Wer nur für die AP1 lernt, kann diese beiden überspringen.

### ER-Modell (Entity-Relationship-Modell)

Das ER-Modell dient zur konzeptionellen Modellierung von Datenbanken.

**Elemente:**

- **Entität (Entity):** ein konkretes Ding oder ein Begriff (z. B. Kunde, Produkt, Bestellung)
  - Darstellung: Rechteck

- **Attribut:** Eigenschaft einer Entität (z. B. Name, Alter, Preis)
  - Darstellung: Oval, verbunden mit Entität

- **Beziehung (Relationship):** Verbindung zwischen Entitäten (z. B. „Kunde kauft Produkt")
  - Darstellung: Raute, verbunden mit Entitäten

- **Kardinalität (Multiplizität):** Wie viele Elemente einer Entität können sich auf ein Element einer anderen Entität beziehen?

### Kardinalitäten: 1:1, 1:n, m:n

| Kardinalität | Bedeutung | Beispiel |
|---|---|---|
| **1:1** | Ein Element A bezieht sich auf höchstens ein Element B und umgekehrt | Person — Personalausweis (eine Person hat höchstens einen Ausweis, ein Ausweis gehört genau einer Person) |
| **1:n** | Ein Element A bezieht sich auf mehrere Elemente B, aber ein B gehört nur zu einem A | Kunde — Bestellung (ein Kunde viele Bestellungen, aber eine Bestellung nur einem Kunden) |
| **m:n** | Viele Elemente A beziehen sich auf viele Elemente B | Schüler — Kurs (ein Schüler nimmt an vielen Kursen teil, ein Kurs hat viele Schüler) |

**Notation (Chen-Notation):**
\`\`\`
1 : n  →  1 ----- n (1 auf eine Seite, n auf die andere)
m : n  →  m -------- n
\`\`\`

**Min-Max-Schreibweise:** Manche Aufgaben verlangen statt 1, n und m ein Zahlenpaar (min,max). Es sagt, wie oft **ein einzelner** Datensatz
an der Beziehung mindestens und höchstens teilnimmt. Es steht an der Entität, für die es gilt.
Beispiel Kunde — Bestellung: Ein Kunde hat keine bis beliebig viele Bestellungen, also **(0,n)** beim Kunden. Jede Bestellung gehört zu genau
einem Kunden, also **(1,1)** bei der Bestellung. Achtung: Bei 1 : n steht das n bei der Bestellung, bei Min-Max steht es beim Kunden.

### Schlüssel und Zwischentabelle

**Primärschlüssel:** Der eindeutige Bezeichner einer Zeile. Zwei Bedingungen, beide zwingend:
**eindeutig pro Zeile** und **nicht leer (NOT NULL)**. Er kann auch aus mehreren Feldern bestehen. Im ER-Modell wird er **unterstrichen**.

**Fremdschlüssel:** Ein Feld, das auf den Primärschlüssel einer **anderen** Tabelle zeigt und so
die Beziehung herstellt. Er sichert die **referenzielle Integrität**: Es lässt sich kein Auftrag
zu einem Kunden anlegen, den es nicht gibt.

**Wo steht er?** Bei 1:n immer auf der **n-Seite**. Beispiel: Die KundenID steht in der Tabelle Bestellung, denn jede Bestellung hat genau einen Kunden.

⚠️ **m:n-Beziehungen lassen sich mit Fremdschlüsseln allein NICHT abbilden.** Ein Produkt kommt
in vielen Bestellungen vor, eine Bestellung enthält viele Produkte. Die Lösung ist eine
**Zwischentabelle** (auch Verknüpfungs- oder Beziehungstabelle), die zwei Fremdschlüssel führt —
je einen auf Produkt und auf Bestellung. **Aus einer m:n-Beziehung werden so zwei 1:n-Beziehungen.**

### Attribute an einer Beziehung

Manche Angaben gehören weder zur einen noch zur anderen Entität, sondern zu ihrer Verbindung. Probe: **Wofür gibt es genau einen Wert?**
Beispiel Produkt — Bestellung: Die **Menge** passt nicht zum Produkt (jede Bestellung hat eine andere) und nicht zur Bestellung (jedes Produkt darin
hat eine andere). Sie steht deshalb als Attribut an der Beziehung „enthält“, in der Datenbank also in der Zwischentabelle.

### Normalisierung (nur AP2)

**Normalisierung** heißt: Daten so aufteilen, dass nichts doppelt gespeichert wird. Redundanz
ist gefährlich, weil sie zu **Anomalien** führt — ändert man eine Kundenadresse an einer Stelle
und an der anderen nicht, widersprechen sich die Daten.

| Normalform | Regel in einem Satz |
|---|---|
| **1. NF** | Jedes Feld enthält nur **einen** Wert — keine Listen in einer Zelle |
| **2. NF** | 1. NF **und** jedes Nichtschlüsselfeld hängt vom **ganzen** Primärschlüssel ab |
| **3. NF** | 2. NF **und** kein Nichtschlüsselfeld hängt von einem **anderen Nichtschlüsselfeld** ab |

**Merksatz zur 3. NF:** *Jedes Feld beschreibt den Schlüssel, den ganzen Schlüssel und nichts
als den Schlüssel.*

### SQL-Abfragen (AP2 – in AP1 nur bis 2024)

> ⚠️ **Prüfungsteil:** Laut Prüfungskatalog (2. Auflage) ist SQL **ausschließlich Thema der AP2**. In AP1-Prüfungen
> kam es nur bis 2024 vor. Dieser Abschnitt ist die Grundlage für die SQL-Übungen der App.

Mit **SQL** (*Structured Query Language*) fragt man Daten aus Tabellen ab. Eine Abfrage hat eine feste
Reihenfolge der Klauseln:

| Klausel | Aufgabe | Beispiel |
|---|---|---|
| \`SELECT\` | welche **Spalten** ausgegeben werden (\`*\` = alle) | \`SELECT Bezeichnung, Baujahr\` |
| \`FROM\` | aus welcher **Tabelle** | \`FROM Geraet\` |
| \`WHERE\` | welche **Zeilen** (Bedingung vor dem Gruppieren) | \`WHERE Raum = 'R12'\` |
| \`GROUP BY\` | Zeilen mit gleichem Wert zu **Gruppen** zusammenfassen | \`GROUP BY Standort\` |
| \`HAVING\` | Bedingung **auf Gruppen** (nach dem Gruppieren) | \`HAVING COUNT(*) > 5\` |
| \`ORDER BY\` | **Sortierung**: \`ASC\` aufsteigend (Vorgabe), \`DESC\` absteigend | \`ORDER BY Baujahr ASC\` |

Text steht in einfachen Anführungszeichen (\`'R12'\`), Zahlen ohne. Bedingungen verknüpft man mit \`AND\`, \`OR\`
und \`NOT\`; \`LIKE 'Mü%'\` sucht nach Mustern (\`%\` = beliebig viele Zeichen).

**Aggregatfunktionen** fassen viele Zeilen zu einem Wert zusammen: \`COUNT(*)\` (Anzahl), \`SUM(Spalte)\`,
\`AVG(Spalte)\`, \`MIN(Spalte)\`, \`MAX(Spalte)\`. Jede Spalte im \`SELECT\`, die nicht in einer Aggregatfunktion steht,
muss im \`GROUP BY\` stehen.

\`\`\`sql
SELECT Standort, COUNT(*) AS Anzahl
FROM Ticket
WHERE Status = 'offen'
GROUP BY Standort
ORDER BY Anzahl DESC;
\`\`\`

*Zählt je Standort die offenen Tickets und zeigt die Standorte mit den meisten zuerst.*

**Tabellen verknüpfen (JOIN):** Über den Fremdschlüssel holt man Daten aus zwei Tabellen in eine Ausgabe.
\`INNER JOIN\` liefert nur Zeilen, die in **beiden** Tabellen einen Partner haben.

\`\`\`sql
SELECT Kunde.Name, Auftrag.Datum
FROM Kunde
INNER JOIN Auftrag ON Auftrag.KundenNr = Kunde.KundenNr
WHERE Auftrag.Datum >= '2026-01-01';
\`\`\`

⚠️ **WHERE vs. HAVING:** \`WHERE\` filtert einzelne Zeilen **vor** dem Gruppieren, \`HAVING\` filtert die
**Gruppen danach** – eine Bedingung mit \`COUNT(*)\` gehört deshalb ins \`HAVING\`.

### Praxisbeispiel 1: Online-Shop (Kunde–Auftrag–Produkt)

**Entitäten und Attribute:**
- **Kunde:** KundenID, Name, Email, Adresse
- **Auftrag:** AuftragID, AuftragDatum, Gesamtpreis, KundenID
- **Produkt:** ProduktID, Name, Preis, Lagerbestand
- **Auftragsposition:** Zwischentabelle zur Auflösung der m:n-Beziehung zwischen Auftrag und Produkt (AuftragID, ProduktID, Menge)

**Beziehungen:**
- Kunde — Auftrag: **1:n** (ein Kunde, viele Aufträge)
- Auftrag — Produkt: **m:n** (viele Produkte in einem Auftrag, ein Produkt in vielen Aufträgen)

**ER-Diagramm:**

\`\`\`
       +-------+  1        n  +-------+
       |Kunde  |-------------|Auftrag|
       +-------+             +-------+
       |KundenID|            |AuftragID|
       |Name   |             |Datum  |
       |Email  |             |Summe  |
       +-------+             +-------+
                                  |
                                  | m:n
                                  |
                             +----------+
                             |Produkt   |
                             +----------+
                             |ProduktID |
                             |Name      |
                             |Preis     |
                             +----------+
\`\`\`

### Praxisbeispiel 2: Bibliothek (Benutzer–Ausleihe–Buch)

**Entitäten:**
- **Benutzer:** UserID, Name, Adresse, Telefon
- **Buch:** BuchID, Titel, Autor, ISBN
- **Ausleihe:** AusleihID, UserID, BuchID, AusleihDatum, RückgabeDatum

**Beziehungen:**
- Benutzer — Ausleihe: **1:n** (ein Benutzer, viele Ausleihen)
- Buch — Ausleihe: **1:n** (ein Buch kann in vielen Ausleihen vorkommen — nacheinander; jede Ausleihe betrifft genau ein Buch)

### Typische IHK-Aufgabenstellungen

- Erstellen Sie ein ER-Modell für ein Flugverwaltungssystem (Flughafen, Flugzeug, Flug, Passagier).
- Unterscheiden Sie die Kardinalitäten 1:1, 1:n und m:n mit je einem Beispiel.
- Erklären Sie, warum m:n-Beziehungen durch eine Zwischentabelle aufgelöst werden.
- Für einen Online-Shop: Modellieren Sie Kunde, Bestellung, Produkt.

### Merksätze

- **1:1 = eindeutig, 1:n = hierarchisch, m:n = flexibel (Zwischentabelle)**
- **ER vor SQL:** Erst das Modell entwerfen, dann die Tabellen anlegen und abfragen (SQL ist AP2)

### Selbsttest

**Frage 1:** Erklären Sie die Kardinalität 1:n.
<details>
<summary>Lösung anzeigen</summary>
Ein Element auf der einen Seite kann sich auf mehrere Elemente der anderen Seite beziehen, aber umgekehrt nur auf ein Element. Beispiel: Ein <strong>Klassenlehrer</strong> betreut viele Schüler, aber jeder Schüler hat genau einen Klassenlehrer.
<br>⚠️ Achtung: „Ein Lehrer <em>unterrichtet</em> viele Schüler" wäre <strong>m:n</strong> — ein Schüler wird ja auch von mehreren Lehrern unterrichtet.
</details>

**Frage 2:** Warum ist m:n eine Beziehung, die durch eine Zwischentabelle aufgelöst wird?
<details>
<summary>Lösung anzeigen</summary>
In einem Relationalen DB-System (Tabellen) können m:n-Beziehungen nicht direkt dargestellt werden. Eine Zwischentabelle speichert die Paare (z. B. SchülerID, KursID) und erzeugt zwei 1:n-Beziehungen.
</details>

**Frage 3:** Geben Sie ein Beispiel für eine 1:1-Beziehung.
<details>
<summary>Lösung anzeigen</summary>
Person — Fahrerlaubnis: Eine Person hat höchstens eine Fahrerlaubnis, eine Fahrerlaubnis gehört genau einer Person. Oder: Patient — Krankenakte.
</details>

---

## Abschluss und Lernziele

Dieses Modul hat die acht zentralen Themen des Fragenkomplexes 04 der IHK AP1 Systemintegration abgedeckt:

- ✓ IT-Systeme konzeptionieren, konfigurieren, testen, dokumentieren (4.1)
- ✓ Hardware bedarfsgerecht auswählen (4.2)
- ✓ Software bedarfsgerecht auswählen (4.3)
- ✓ Urheberrecht und Lizenzmodelle kennen (4.4)
- ✓ Installation, Konfiguration, Netzwerk (4.5)
- ✓ Programmiersprachen kennen und einordnen (4.6)
- ✓ Programmierwerkzeuge: Pseudocode, UML, Schreibtischtest (4.7)
- ✓ Grundlagen relationaler Datenbanken: einfache ER-Modelle (4.8; Normalformen und SQL nur AP2)

**Vorbereitung auf die Prüfung:**
- Üben Sie Schreibtischtests und UML-Diagramme
- Lernen Sie DHCP-DORA-Ablauf auswendig
- Merken Sie sich RFC-1918-Bereiche und IPv6-Grundlagen
- Erstellen Sie einfache ER-Modelle für verschiedene Szenarien

**Viel Erfolg bei der IHK-Prüfung!**
`,"05":`# Modul 05 – Qualitätssicherung

## Modulübersicht
Dieses Modul behandelt die Grundlagen und praktische Anwendung von Qualitätsmanagementsystemen (QM-Systemen) im IT-Umfeld. Der Fokus liegt auf normativen Anforderungen (DIN EN ISO 9000er-Familie) und der Durchführung von Qualitätsmaßnahmen im eigenen Arbeitsbereich, insbesondere beim Einrichten von Arbeitsplätzen.

**Fragenkomplex:** IHK-Prüfungskatalog Fachinformatiker Systemintegration, AP1, Fragenkomplex 05  
**Lernfelder:** LF 3, 5, 6  
**Basis:** IHK-Katalog 2. Auflage 2024

### Inhaltsverzeichnis
1. [5.1 Fachbegriffe zu Qualitätsmanagementsystemen](#51-fachbegriffe-zu-qualitätsmanagementsystemen)
2. [5.2 QM-Maßnahmen planen und anwenden](#52-qm-maßnahmen-planen-und-anwenden)

---

## 5.1 Fachbegriffe zu Qualitätsmanagementsystemen

**Einordnung:**  
Fragenkomplex 05, Taxonomiestufe „Grundverständnis nachweisen". Grundlagen-Verständnis der QM-Begrifflichkeit ist zentral für die AP1. Häufige Aufgabenform: Definitionen zuordnen, Unterschiede erklären.

### Was ist ein Qualitätsmanagementsystem (QM-System)?

**Qualität** heißt: Ein Produkt oder eine Dienstleistung **erfüllt die festgelegten Anforderungen und die Erwartungen des Kunden**. Qualität heißt nicht „teuer“, „besonders langlebig“ oder „technisch das Beste“. Ein günstiger PC hat gute Qualität, wenn er alles kann, was vereinbart war.

Ein **Qualitätsmanagementsystem (QMS; Quality Management System)** ist die organisierte Gesamtheit aller Prozesse, Richtlinien und Verfahren. Es soll die Qualität von Produkten und Dienstleistungen sicherstellen und ständig verbessern.

**Kurzformen:** **QM** steht für Qualitätsmanagement, also alle Tätigkeiten rund um die Qualität. **QMS** ist das System dahinter. In Aufgaben steht „QM“ oft für beides.

**Ziele eines QM-Systems:**
- Kundenerwartungen erfüllen und übertreffen
- Fehler und Verschwendung minimieren
- Vertrauen und Verlässlichkeit aufbauen
- Kontinuierliche Verbesserung (KVP — Kontinuierlicher Verbesserungsprozess) verankern

**Woran misst man, ob es wirkt?** An messbaren Ergebnissen: weniger Fehler, erfüllte Kundenerwartungen, erreichte Kennzahlen. Die Zahl der geschriebenen Dokumente sagt darüber nichts aus.

**KVP (Kaizen):**  
Systematischer Prozess, bei dem Mitarbeiter regelmäßig kleine, nachhaltige Verbesserungen einbringen. „Kaizen“ ist das japanische Wort dafür. Vorschläge kommen von **allen** Beschäftigten, nicht nur von der Leitung. Im IT-Kontext: z. B. Optimierung von Ticketing-Prozessen, Automatisierung von Patches, ein fehlender Prüfpunkt wird fest in die Protokollvorlage aufgenommen.

### QS-Normen: DIN EN ISO 9000er-Familie

**ISO 9000 – Grundlagen und Begriffe**
- Definiert Kernbegriffe des Qualitätsmanagements (z. B. Qualität, Konformität = Anforderung erfüllt, Abweichung = Anforderung nicht erfüllt)
- Orientierungshilfe für QM-Verständnis, **nicht zertifizierbar**

**ISO 9001 – Anforderungen an QM-Systeme (zertifizierbar)**
- Verbindliche Anforderungen an Aufbau und Betrieb von QM-Systemen
- Die Anwendung ist freiwillig, sie ist kein Gesetz. Wer zertifiziert sein möchte, muss aber alle Anforderungen erfüllen
- Sie stellt Anforderungen an das **Managementsystem**, nicht an ein einzelnes Produkt. Sie garantiert keine Fehlerfreiheit und schreibt keine bestimmten Werkzeuge vor
- Gilt branchenübergreifend (Industrie, Dienstleistung, auch IT-Betriebe)
- **Neue Fassung:** 2026 ist die ISO 9001:2026 erschienen und ersetzt die Fassung von 2015. Für Zertifikate nach der alten Fassung gibt es eine Übergangszeit.

**Nutzen von Normen:**
- Einheitliche, überprüfbare Standards
- Schaffung von Vergleichbarkeit
- Rechtssicherheit und Nachvollziehbarkeit
- Basis für externe Zertifizierung

### Qualitätskosten: was Qualität kostet — und was ihr Fehlen kostet

Qualität ist keine kostenlose Zugabe. **Alle Kosten, die durch das Erreichen oder Verfehlen von
Qualität entstehen, heißen Qualitätskosten.** Sie zerfallen in vier Arten — und die Reihenfolge
ist die Aussage:

| Art | Wann sie anfallen | IT-Beispiel |
|---|---|---|
| **Fehlerverhütungskosten** (Prävention) | **bevor** etwas passiert | Schulung der Techniker, Checklisten und Standardprozesse entwickeln |
| **Prüfkosten** | **während bzw. nach** der Herstellung, vor der Übergabe | Testprotokoll je Arbeitsplatz, Abnahmeprüfung, internes Audit, Messmittel |
| **Interne Fehlerkosten** | Fehler wird **im Haus** entdeckt | Nacharbeit vor der Übergabe, Neuinstallation eines falsch aufgesetzten PCs, Ausschuss |
| **Externe Fehlerkosten** | Fehler erreicht den **Kunden** | Vor-Ort-Einsatz zur Nachbesserung, Gewährleistung, Kulanz (freiwilliges Entgegenkommen), Vertragsstrafe, Imageschaden |

⚠️ **Die ersten beiden sind gewollte Ausgaben, die letzten beiden sind Schäden.** Prävention und
Prüfung sind planbar; Fehlerkosten sind es nicht.

⚠️ **Typische Fallen:** Nacharbeit nach der Endkontrolle im Haus gehört zu den **internen Fehlerkosten**, nicht zu den Prüfkosten · entscheidend ist der **Zeitpunkt**, nicht die Höhe des Betrags · eine Checkliste **entwickeln** ist Verhütung, mit ihr **prüfen** sind Prüfkosten.

**Die Zehnerregel der Fehlerkosten (10er-Regel)**

> **Die Kosten der Fehlerbehebung verzehnfachen sich mit jeder Phase, in der ein Fehler
> unentdeckt bleibt.**

| Wo der Fehler entdeckt wird | Kosten |
|---|---|
| in der Planung | **1 €** |
| in der Umsetzung | **10 €** |
| bei der internen Prüfung | **100 €** |
| beim Kunden | **1.000 €** |

Die Regel ist eine **Faustregel**: Sie zeigt die Größenordnung, keine exakten Beträge.

**Faustregel (Prävention):** 1 € für Fehlerverhütung (Schulung, Checkliste) spart etwa 10 € Fehlerkosten.

**Beispiel:** Ein Konfigurationsfehler, der in der Planung 1 € gekostet hätte, kostet beim Kunden
etwa **1.000 €** — Anfahrt, Arbeitszeit, Stillstand beim Kunden, Vertrauensverlust.
⚠️ **Daraus folgt die ganze Logik des Qualitätsmanagements:** Geld für Prävention und Prüfung
auszugeben ist billiger, als Fehlerkosten zu tragen. **Wer an der Checkliste spart, zahlt beim
Kunden.**

### Zertifizierung

**Ablauf einer Zertifizierung:**
1. **Vorbereitung** – Unternehmen implementiert QM-System nach ISO 9001
2. **Internes Audit** – eigene Mitarbeiter suchen vorab nach Schwachstellen
3. **Externes Audit** – Akkreditierte Zertifizierungsstelle (ihre Eignung ist amtlich geprüft) prüft Konformität
4. **Zertifikatsvergabe** – Bei Bestehen (Gültigkeitsdauer i. d. R. **3 Jahre**)
5. **Überwachungsaudits** – i. d. R. jährlich, um Konformität zu bestätigen
6. **Rezertifizierung** – vor Ablauf der 3 Jahre ein neues, umfassendes Audit, sonst endet das Zertifikat

⚠️ **Typische Fallen:** Zertifikate gelten **nicht unbefristet** und nicht fünf Jahre · mit einem abgelaufenen Zertifikat darf der Betrieb nicht mehr werben · ISO 9000 und ISO 9001 verwechseln: Nur die **9001** ist zertifizierbar · das Unternehmen kann sich das Zertifikat nicht selbst ausstellen.

**Nutzen für das Unternehmen:**
- **Vertrauensaufbau:** Kunden sehen externe Bestätigung der Qualität
- **Wettbewerbsvorteil:** Differenzierung vom Markt
- **Kundenanforderung:** Viele große Auftraggeber fordern ISO 9001-Zertifikat als Geschäftsbedingung

### Audits und Prüfverfahren

Ein **Audit** ist eine **systematische, unabhängige Untersuchung**, ob Prozesse und Ergebnisse den
festgelegten Anforderungen entsprechen — und ob die Anforderungen wirksam umgesetzt sind. Geprüft wird
gegen einen Maßstab (Norm, Richtlinie, Vertrag), nicht nach Gefühl.

| | **Internes Audit** | **Externes Audit** |
|---|---|---|
| **Wer prüft** | eigene, geschulte Mitarbeiter — **nicht im eigenen Bereich** | Zertifizierungsstelle oder Kunde (er prüft seinen Lieferanten) |
| **Zweck** | Schwachstellen **selbst** finden, bevor es jemand anderes tut | Konformität nach außen belegen |
| **Folge** | Verbesserungsmaßnahmen | Zertifikat oder Auflagen |

⚠️ **Das interne Audit ist die Vorbereitung auf das externe.** Wer vor der ISO-9001-Zertifizierung
selbst prüft, findet die Lücken, solange sie noch nichts kosten.
⚠️ **Unabhängigkeit heißt: niemand auditiert die eigene Arbeit.** Sonst prüft man die eigene
Betriebsblindheit mit.

**Was nach dem Audit passiert:** Jede Abweichung wird dokumentiert. Dazu gehören eine **Maßnahme**, eine **zuständige Person** und ein **Termin**. Den Bericht bekommen auch die geprüften Fachbereiche, denn sie sollen die Mängel beheben. Ein internes Audit **ersetzt das externe nicht**.

**Verifizierung und Validierung — die Standardverwechslung**

| Begriff | Prüft | Leitfrage | Merksatz |
|---|---|---|---|
| **Verifizierung** | ob das Ergebnis der **Spezifikation** entspricht | „Haben wir es richtig gebaut?" | **das Produkt richtig gebaut** |
| **Validierung** | ob das Ergebnis den **Zweck** erfüllt | „Haben wir das Richtige gebaut?" | **das richtige Produkt gebaut** |

**Beispiel:** Ein Arbeitsplatz wird genau nach Vorgabe eingerichtet — 16 GB RAM, zwei Monitore,
Standardsoftware. Die **Verifizierung** ist bestanden: alles wie spezifiziert. Stellt sich heraus,
dass die Anwenderin ein CAD-Programm braucht, das damit nicht läuft, ist die **Validierung**
gescheitert: richtig gebaut, aber das Falsche.

⚠️ **Typische Falle:** Fehlt etwas, das für den Zweck nötig ist, aber **nicht in der Spezifikation stand**, kann die Verifizierung trotzdem bestanden sein. Gescheitert ist dann die Validierung.

**Vollprüfung oder Stichprobe?**

| | Wann sinnvoll |
|---|---|
| **Vollprüfung** | wenige Einheiten, hohes Risiko, sicherheitskritisch — jedes Stück wird geprüft |
| **Stichprobenprüfung** | **viele gleichartige Einheiten** — z. B. 50 Arbeitsplätze täglich. Wirtschaftlich, solange der Prozess stabil ist |

⚠️ **Die Stichprobe prüft den Prozess, nicht das Einzelstück.** Häufen sich Fehler in den
Stichproben, muss die Ursache im Prozess gesucht und behoben werden. Nur mehr Geräte zu prüfen
sichert ab, behebt aber nichts.

### Abgrenzung: QS und QM

| **Qualitätssicherung (QS)** | **Qualitätsmanagementsystem (QM)** |
|---|---|
| **Teil** des QM | **Ganzes System** |
| Fokus: Prüfen, Messen, Dokumentieren | Fokus: Planen, Umsetzen, Überprüfen, Verbessern |
| z. B. Testprotokolle, Checklisten | z. B. Prozessrichtlinien, Verantwortlichkeiten, KVP |

**Faustregel:** QM ist der Rahmen, QS ist ein Werkzeug *innerhalb* dieses Rahmens.

⚠️ **Typische Falle:** QS und QM sind nicht dasselbe. QS ist auch nicht die übergeordnete Strategie, das ist das QM.

### Typische IHK-Aufgabenstellungen
- „Ordne die Begriffe QM, QS, KVP und ISO 9001 sachgerecht zu."
- „Erläutere, warum ISO 9001-Zertifizierung für den IT-Service-Betrieb vorteilhaft ist."
- „Nenne zwei Unterschiede zwischen QS und QM."
- „Beschreibe den Ablauf eines Zertifizierungsaudits."

### Merksätze
- **„QM ist die Strategie, QS ist die Praxis."**
- **„ISO 9001 = die Spielregeln, die ein Unternehmen befolgen muss, wenn es zertifiziert sein will."**
- **„KVP = kleine Schritte, große Wirkung."**

### Selbsttest

**Frage 1:** Was versteht man unter einem Qualitätsmanagementsystem (QMS)?  
<details><summary>Lösung anzeigen</summary>
Gesamtheit aller Prozesse, Richtlinien und Verfahren, um die Qualität von Produkten/Dienstleistungen sicherzustellen und kontinuierlich zu verbessern. Ziel: Kundenerwartungen erfüllen, Fehler minimieren, Vertrauen aufbauen.
</details>

**Frage 2:** Welche ISO-Norm ist **zertifizierbar** und legt verbindliche Anforderungen fest?  
<details><summary>Lösung anzeigen</summary>
ISO 9001 – Anforderungen an Qualitätsmanagementsysteme. Sie legt die verbindlichen Anforderungen fest, die ein Unternehmen für eine Zertifizierung erfüllen muss.
</details>

**Frage 3:** Wie lange ist eine ISO 9001-Zertifizierung gültig, und wie wird sie überwacht?  
<details><summary>Lösung anzeigen</summary>
Gültigkeitsdauer: i. d. R. 3 Jahre. Überwachung durch jährliche Überwachungsaudits einer akkreditierten Zertifizierungsstelle. Vor Ablauf folgt die Rezertifizierung.
</details>

**Frage 4:** Nenne einen wesentlichen Unterschied zwischen Qualitätssicherung (QS) und Qualitätsmanagementsystem (QM).  
<details><summary>Lösung anzeigen</summary>
QS prüft und dokumentiert Ergebnisse (z. B. Testprotokoll); QM ist das gesamte System aus Planung, Umsetzung, Überprüfung und kontinuierlicher Verbesserung. QS ist **Teil** des QM.
</details>

**Frage 5:** Was ist KVP und gib ein IT-Beispiel.  
<details><summary>Lösung anzeigen</summary>
KVP = Kontinuierlicher Verbesserungsprozess (Kaizen). Beispiel IT: Regelmäßige Optimierung des Ticketing-Systems oder Automatisierung wiederkehrender Wartungsaufgaben.
</details>

---

## 5.2 QM-Maßnahmen planen und anwenden

**Einordnung:**  
Fragenkomplex 05, Taxonomiestufe „kennen, planen und anwenden". Die praktische Anwendung ist zentral. Häufige Aufgabenform: PDCA-Zyklus auf Szenarios anwenden, Testprotokolle erstellen und bewerten.

### Qualitätsplanung, Qualitätslenkung und Qualitätsverbesserung

**Qualitätsplanung (Quality Planning):**
- Ist-Zustand erfassen: Wie ist der aktuelle Prozess? Welche Probleme bestehen?
- Ziel-Zustand definieren: Messbare Qualitätsziele festlegen
- **Beispiel:** „Neue Arbeitsplatz-Installationen: Aktuell 8 % Fehlerquote → Ziel: max. 2 % Fehlerquote in 3 Monaten"

**Qualitätslenkung (Quality Control):**
- Maßnahmen umsetzen und steuern (Do-Phase)
- Prozesse korrigieren, wenn Abweichungen entstehen
- **Beispiel:** tägliche Qualitätschecks durchführen, bei Abweichung sofort korrigieren

**Qualitätssicherung (Quality Assurance):**
- Systematisch prüfen, ob Prozesse und Vorgaben eingehalten werden, und Abweichungen dokumentieren
- **Beispiel:** halbjährliches Audit der Backups – das **Audit ist ein Werkzeug der Qualitätssicherung**

**Qualitätsverbesserung (Quality Improvement):**
- Langfristige Optimierung aus abgeleiteten Erkenntnissen
- Prozessoptimierung, Automatisierung, Best-Practice-Dokumentation
- **Beispiel:** Audit-Befund „Backups unverschlüsselt“ → Verschlüsselung einführen

**Die vier Phasen im Überblick (Beispiel Backup):**

| Phase | Aufgabe | IT-Beispiel | PDCA-Phase (siehe unten) |
|---|---|---|---|
| **Planung** | Ziele festlegen, Prozess entwerfen | „Verfügbarkeit mind. 99,5 %“, tägliche Backups, Checkliste festlegen | Plan |
| **Lenkung** | laufend steuern, bei Abweichung eingreifen | Backup-Status täglich prüfen, bei Fehler sofort manuell sichern | Do |
| **Sicherung** | systematisch prüfen und dokumentieren | Audit alle sechs Monate | Check |
| **Verbesserung** | aus Befunden lernen | Verschlüsselung einführen | Act |

Die Zuordnung zu den PDCA-Phasen ist ein vereinfachtes Lehrbuchmodell. In Aufgaben wird sie so erwartet.

⚠️ **Typische Falle: Lenkung oder Sicherung?** Beide prüfen. **Lenkung** greift während der Arbeit **sofort** ein und korrigiert. **Sicherung** prüft **systematisch**, ob die Vorgaben eingehalten werden, und hält das fest (z. B. Audit, Testprotokoll).

**So wird ein Prozess im QM festgelegt:**
- Eine **Verfahrensanweisung** beschreibt schriftlich, wie eine wiederkehrende Tätigkeit auszuführen ist.
- Für jeden Prozess gibt es eine **verantwortliche Person**.
- **Kennzahlen** zeigen, ob der Prozess sein Ziel erreicht. Beispiel: der Anteil der Störungen, die beim ersten Kontakt gelöst werden (Ziel: mindestens 65 %).
- Die Beschreibung wird überprüft und angepasst. Rückmeldungen von Kunden zählen dabei mit.

### Prozesse darstellen und verbessern (BPMN)

Ein **Geschäftsprozess** ist eine Folge von Aufgaben mit einem Auslöser und einem Ergebnis, z. B. „Störung gemeldet“ bis „Störung behoben“. Wer ihn verbessern will, geht in drei Schritten vor:

1. **Ist-Prozess aufnehmen:** Wer macht was, in welcher Reihenfolge, womit und wie lange?
2. **Schwachstellen finden:** Wo wird gewartet, doppelt gearbeitet oder ein Fehler möglich?
3. **Soll-Prozess entwerfen:** Jede Änderung beseitigt eine genannte Schwachstelle.

**BPMN** (Business Process Model and Notation) ist eine genormte Bildsprache für solche Abläufe. Für einfache Diagramme reichen diese Zeichen:

| Zeichen | Bedeutung |
|---|---|
| Kreis mit **dünnem** Rand | Start |
| Rechteck mit runden Ecken | Aufgabe |
| Raute mit **X** | Verzweigung (Gateway): Es geht auf **genau einem** Weg weiter |
| Raute mit **Plus** | Verzweigung: Es geht auf **allen** Wegen zugleich weiter |
| Kreis mit **dickem** Rand | Ende (ein Diagramm darf mehrere haben) |
| Pfeil | Reihenfolge |

**Zeiten im Prozess:** Die **Durchlaufzeit** reicht vom Beginn des ersten bis zum Ende des letzten Schritts. Sie besteht aus **Bearbeitungszeit** (jemand arbeitet daran) und **Liegezeit** (der Vorgang wartet).

**Beispiel:** 30 min Bearbeitung und 270 min Liegezeit ergeben 300 min Durchlaufzeit. Der Anteil der Bearbeitung ist 30 / 300 · 100 = 10 %. Entfallen 90 min Liegezeit, sinkt die Durchlaufzeit um 90 / 300 · 100 = 30 %. Geteilt wird durch den alten Wert.

| Typische Schwachstelle | Woran man sie erkennt | Möglicher Soll-Prozess |
|---|---|---|
| **Medienbruch** | Angaben wechseln vom Papier in eine Datei und werden abgetippt | einmal digital erfassen, direkt weitergeben |
| **Doppelarbeit** | zwei Stellen erfassen oder prüfen dasselbe | eine Stelle zuständig machen |
| **Liegezeit** | der Vorgang wartet auf eine Freigabe | Wertgrenze ohne Freigabe, elektronische Freigabe, Vertretung |

### Der PDCA-Zyklus (Deming-Kreis)

Der **PDCA-Zyklus (Plan-Do-Check-Act, Deming-Kreis)** ist das Kernmodell des Qualitätsmanagements. Er ist iterativ, das heißt: Er wird immer wieder durchlaufen.

| **Phase** | **Erklärung** | **IT-Beispiel: Installation neuer Arbeitsplätze** |
|---|---|---|
| **P – Plan** | Ist-Zustand analysieren, Ziel setzen, Maßnahmen planen | Aktuelle Fehlerquote: 5 %. Ziel: 2 %. Maßnahme: Checkliste + Schulung |
| **D – Do** | Plan umsetzen, Prozess durchführen; am besten zuerst **im kleinen Rahmen** erproben | Checkliste einführen, Techniker schulen, erste 20 Installationen mit Checkliste durchführen |
| **C – Check** | Ergebnisse messen, prüfen, mit Ziel vergleichen | Fehlerquote nach 1 Monat messen: 3,5 % erreicht → Verbesserung, aber noch nicht am Ziel |
| **A – Act** | Erkenntnisse nutzen, Maßnahmen anpassen, standardisieren | Checkliste ergänzen (fehlende Prüfpunkte hinzufügen), weitere Schulung, Prozess standardisieren, nächsten PDCA-Zyklus starten |

**Wichtig:** Der Zyklus ist kein einmaliger Durchlauf, sondern **kontinuierlich** — nach Act folgt wieder Plan (spiralförmige Verbesserung).

**Was passiert in Act?**
- Maßnahme **wirkt**: Sie wird zum neuen Standard, z. B. als feste Vorlage oder Arbeitsanweisung.
- Maßnahme **wirkt, aber noch nicht genug**: Was sich bewährt hat, wird Standard. Für den Rest wird nachgebessert und der nächste Zyklus geplant.
- Maßnahme **wirkt nicht**: Sie wird nicht zum Standard, sondern neu geplant.

⚠️ **Typische Fallen:** Messen und mit dem Ziel vergleichen ist **Check**, daraus eine Maßnahme ableiten ist **Act** · auch wenn das Ziel erreicht ist, entfällt Act nicht · ohne messbares Ziel aus Plan ist kein sinnvoller Check möglich · die Reihenfolge ist immer Plan, Do, Check, Act.

### Testprotokoll für Arbeitsplatzeinrichtung

**Zweck eines Testprotokolls:**
- Dokumentation, dass alle erforderlichen Prüfpunkte durchgeführt wurden
- Nachweis der Konformität mit Qualitätsstandards
- Nachvollziehbarkeit bei Fehlern, Reklamationen und im Streitfall (Beleg, dass geprüft wurde; **Haftung** und Fehlerverfolgung)
- Grundlage für Audits (intern oder extern)

**Typische Inhalte eines Testprotokolls:**
- Prüfdatum, Prüfer (Name, Unterschrift)
- Arbeitsplatz-Identifikation (Raum, Benutzer, Arbeitsplatz-Nr.)
- Testumgebung (z. B. Betriebssystem, Softwareversion)
- Prüfpunkte (z. B. Boot = Systemstart, Netzwerk, Software, Peripherie = angeschlossene Geräte); bei Tests mit Testfällen Nummer und Bezeichnung des Testfalls
- Ergebnis je Prüfpunkt: OK / Fehler; bei Tests mit Testfällen erwartetes und tatsächliches Ergebnis (Soll und Ist)
- Bemerkungen / Abweichungen
- Gesamtergebnis: Freigegeben ja/nein

**Nicht hinein gehören** Projektkosten, Stundensätze und Lizenzschlüssel.

**Ein Protokoll je Arbeitsplatz:** Auch bei zwölf gleichen Arbeitsplätzen bekommt jeder geprüfte Arbeitsplatz sein eigenes Protokoll. Sonst lässt sich später nicht nachweisen, was dort geprüft wurde.

**Testfall:** Ein Testfall besteht aus **Vorbedingung** (z. B. „Drucker betriebsbereit“), Schritten bzw. Eingabe, **erwartetem Ergebnis (Soll)** und **tatsächlichem Ergebnis (Ist)**. Bestanden heißt: Ist gleich Soll.

**Ablauf eines Tests:**
1. Testfall festlegen (Vorbedingung, Schritte, erwartetes Ergebnis)
2. Testumgebung und Testdaten vorbereiten
3. Test durchführen und das Ist-Ergebnis protokollieren
4. Soll und Ist vergleichen
5. Abweichung als Fehler melden und den Nachtest planen

**Ist weicht vom Soll ab?** Dann ist der Testfall **nicht bestanden**, auch wenn die Abweichung harmlos wirkt. Sie wird als Mangel dokumentiert. Danach wird sie behoben, oder der Auftraggeber gibt die geänderte Vorgabe **schriftlich** frei. Eine mündliche Absprache reicht nicht.

**Vorbedingung nicht erfüllt?** Dann ist der Durchlauf **ungültig** (nicht „Fehler“): Vorbedingung herstellen, den Testfall **wiederholen** und **beide Läufe protokollieren** – den abgebrochenen mit Datum und Grund, den Wiederholungslauf mit Ergebnis.

⚠️ **Typische Fallen:** das Soll ohne schriftliche Freigabe nachträglich an das Ist anpassen · den Testfall löschen, weil das Ergebnis stört · nur den gelungenen zweiten Lauf notieren · den Test durchführen, aber kein Ergebnis eintragen.

### Beispiel: Testprotokoll Büroarbeitsplatz

**Arbeitsplatz:** Raum 2.14, Arbeitsplatz-Nr. 07, Benutzer j.mueller  
**Testumgebung:** Windows 11 Pro, Standardabbild der IT-Abteilung

| **Prüfpunkt** | **Beschreibung** | **Ergebnis** | **Bemerkungen** |
|---|---|---|---|
| **Boot** | Rechner startet, Windows lädt, Desktop erreichbar | ✓ OK | Startzeit ca. 45 Sekunden |
| **Netzwerk** | Netzwerkverbindung aktiv (LAN/WLAN), Ping Test erfolgreich | ✓ OK | IP: 192.168.1.45 zugewiesen |
| **Domänenanmeldung** | Anmeldung an AD-Domäne erfolgreich, Benutzerprofile geladen | ✓ OK | Benutzer: j.mueller |
| **Peripherie – Monitor** | Monitor erkannt, Auflösung 1920×1080 eingestellt | ✓ OK | DisplayPort-Kabel verwendet |
| **Peripherie – Drucker** | Netzwerkdrucker sichtbar, Testseite gedruckt | ✗ Fehler | Drucker nicht im Netzwerk erreichbar → IT-Support benachrichtigt |
| **Peripherie – Headset/USB** | USB-Ports funktionieren, Headset erkannt | ✓ OK | Alle 4 USB-3-Ports getestet |
| **Software – Office** | Microsoft 365 installiert, Outlook konfiguriert | ✓ OK | Lizenz aktiviert |
| **Software – VPN** | VPN-Client installiert, Test-Verbindung erfolgreich | ✓ OK | Verbindung stabil |
| **Software – Antivirus** | Microsoft Defender Antivirus aktiv, Signaturen aktuell | ✓ OK | Letzte Aktualisierung heute |
| **Benutzer-Ordner** | Persönlicher Ordner auf Dateiserver erreichbar (Z:\\) | ✓ OK | Vollzugriff bestätigt |

---

**Prüfdatum:** 2026-07-03  
**Prüfer:** Max Mustermann  
**Unterschrift Prüfer:** _______________

**Gesamtergebnis:**
- ✗ **Nicht freigegeben** – Drucker-Fehler beheben, Prüfpunkt wiederholen, danach Freigabe

---

### Typische IHK-Aufgabenstellungen
- „Ordne die folgenden Aktivitäten den PDCA-Phasen zu: Messung durchführen, Prozess optimieren, Checkliste erstellen, Ergebnisse prüfen."
- „Erstelle ein Testprotokoll für die Einrichtung eines Arbeitsplatzes mit mindestens 8 Prüfpunkten."
- „Beschreibe, wie ein fehlgeschlagener Drucktest in Phase C (Check) des PDCA-Zyklus zu Maßnahmen in Phase A (Act) führt."
- „Erkläre, warum die Dokumentation in einem Testprotokoll notwendig ist."

### Merksätze
- **„PDCA ist wie eine Wendeltreppe: immer höher, immer besser."**
- **„Plan ohne Do ist Theorie; Do ohne Check ist Glücksspiel; Check ohne Act ist sinnlos."**
- **„Ein Testprotokoll ist der Beweis, dass Qualität stattgefunden hat."**

### Selbsttest

**Frage 1:** Beschreibe die vier Phasen des PDCA-Zyklus stichwortartig.  
<details><summary>Lösung anzeigen</summary>
**P (Plan):** Ist-Zustand analysieren, Ziel setzen, Maßnahmen planen.  
**D (Do):** Maßnahmen umsetzen.  
**C (Check):** Ergebnisse messen und prüfen.  
**A (Act):** Erkenntnisse nutzen, anpassen, standardisieren, nächsten Zyklus starten.
</details>

**Frage 2:** Ein IT-Betrieb stellt fest, dass 7 % der neu eingerichteten Arbeitsplätze beim ersten Versuch nicht arbeitsfähig sind. Welche PDCA-Phase müsste mit einer Schulungsmaßnahme reagieren (Do oder Act)?  
<details><summary>Lösung anzeigen</summary>
**Act** – die Schulung ist eine Anpassungsmaßnahme, die aus den Erkenntnissen der Check-Phase (Messung der 7-%-Quote) abgeleitet wird. Würde die Schulung von Anfang an zum Plan gehören, wäre ihre Durchführung Teil der Do-Phase.
</details>

**Frage 3:** Nenne drei Prüfpunkte, die in ein Testprotokoll für einen neu eingerichteten Arbeitsplatz gehören.  
<details><summary>Lösung anzeigen</summary>
Z. B.: (1) Boot/Systemstart, (2) Netzwerkanmeldung/Domäne, (3) Peripherie (Drucker/Monitor), (4) Software-Installation, (5) Berechtigungen/Benutzerordner. Mindestens 3 davon nennen.
</details>

**Frage 4:** Warum ist die Dokumentation in einem Testprotokoll wichtig?  
<details><summary>Lösung anzeigen</summary>
(1) Nachweis, dass alle Prüfpunkte durchgeführt wurden, (2) Nachvollziehbarkeit bei Fehlern/Reklamationen, (3) Grundlage für interne/externe Audits, (4) Qualitätssicherung und Compliance (Einhaltung von Regeln und Vorgaben).
</details>

**Frage 5:** Der PDCA-Zyklus ist iterativ. Was bedeutet das praktisch für ein Unternehmen?  
<details><summary>Lösung anzeigen</summary>
Nach einem durchlaufenen Zyklus folgt sofort ein neuer Zyklus — es ist ein kontinuierlicher Prozess ohne Ende. Die Qualität verbessert sich spiralförmig, nicht einmalig. Beispiel: Nach der ersten Schulung und Messung folgt Anpassung der Checkliste, erneute Schulung, erneute Messung, etc.
</details>

---

## Zusammenfassung

Qualitätsmanagement ist in modernen IT-Abteilungen unverzichtbar. Die **ISO 9001-Zertifizierung** bildet den formalen Rahmen, während der **PDCA-Zyklus** das operative Werkzeug für ständige Verbesserung ist. **Testprotokolle** halten im Alltag fest, was geprüft wurde und mit welchem Ergebnis, zum Beispiel beim Einrichten von Arbeitsplätzen. Ziel ist nicht möglichst viel Papier, sondern **nachweisbar gute Arbeit.**
`,"06":`# Modul 06 – IT-Sicherheit und Datenschutz

## Modulübersicht
Dieses Modul behandelt die Umsetzung, Integration und Prüfung von Maßnahmen zur IT-Sicherheit und zum Datenschutz gemäß IHK-Prüfungskatalog (Fragenkomplex 06, Lernfeld 4). Es bildet einen Schwerpunkt der AP1-Prüfung und verknüpft technische, organisatorische und rechtliche Aspekte zu einem ganzheitlichen Verständnis von Informationssicherheit im Unternehmen.

## Inhaltsverzeichnis
- [6.1 Regelungen zur IT-Sicherheit auf Grundschutzniveau](#61-regelungen)
- [6.2 Schutzbedarfsanalyse nach BSI IT-Grundschutz](#62-schutzbedarfsanalyse)
- [6.3 Modellierung eines arbeitsplatzbezogenen Sicherheitskonzeptes](#63-modellierung)
- [6.4 Umsetzung des Sicherheitskonzeptes](#64-umsetzung)

---

## 6.1 Regelungen zur IT-Sicherheit auf Grundschutzniveau im eigenen Arbeitsbereich analysieren, anwenden und überprüfen {#61-regelungen}

**Einordnung:** Dieses Thema ist Grundlage für alle weiteren Sicherheitsmaßnahmen und gehört zu den häufigsten AP1-Aufgaben. Es verbindet theoretische Konzepte (CIA-Modell) mit praktischen Maßnahmen und rechtlichen Anforderungen.

### CIA-Schutzziele der Informationssicherheit

Die drei Schutzziele bilden das Fundament jeder IT-Sicherheitsstrategie:

| Schutzziel | Definition | IT-Beispiel | Typische Maßnahme |
|---|---|---|---|
| **Verfügbarkeit** (Availability) | Informationen/Systeme sind autorisiertem Personal rechtzeitig zugänglich | Produktivserver ist erreichbar, kein Ausfall | Redundante Systeme, regelmäßiges Backup, Monitoring |
| **Vertraulichkeit** (Confidentiality) | Nur berechtigte Personen können auf Daten zugreifen | Kundendaten bleiben privat, keine unbefugte Einsicht | Verschlüsselung, Zugriffsrechte, Authentifizierung |
| **Integrität** (Integrity) | Daten sind vollständig und unverändert | Datenbank wurde nicht manipuliert | Hashwerte, digitale Signaturen, Änderungsprotokolle |

**Merksatz:** CIA = drei Säulen der Sicherheit – keine darf wegfallen!

**So finden Sie das verletzte Schutzziel:** Fragen Sie, was mit den Daten passiert ist.
- Jemand **liest** sie unbefugt → **Vertraulichkeit**
- Jemand **ändert** sie unbefugt → **Integrität**
- Berechtigte **kommen nicht mehr heran** (Ausfall, Verschlüsselung durch Ransomware) → **Verfügbarkeit**

⚠️ **Typische Fallen:** Ein Vorfall kann mehrere Ziele zugleich verletzen, z. B. wenn Ransomware Daten vor dem Verschlüsseln kopiert. Und: Authentizität gehört **nicht** zu den drei CIA-Zielen, auch wenn sie oft daneben genannt wird.

Häufig wird als viertes Ziel die **Authentizität** genannt (Echtheit des Absenders; Maßnahmen: digitale Signatur, Zertifikat). Erweitert kommt die **Zurechenbarkeit (Verbindlichkeit)** hinzu: Protokolle, persönliche Konten und Zeitstempel weisen nach, WER gehandelt hat. Damit soll niemand seine Handlung später abstreiten können (Nichtabstreitbarkeit).

### Technische und organisatorische Maßnahmen (TOM)

**Rechtliche Grundlage:** Art. 32 DSGVO (Datenschutz-Grundverordnung) verpflichtet zu geeigneten technischen und organisatorischen Maßnahmen, die ein dem Risiko **angemessenes** Schutzniveau schaffen. **Angemessen** heißt: Der Schutz passt zum Risiko. Dabei zählen auch der Stand der Technik und die Kosten. Darum gibt es keine feste Liste: Wer Gesundheitsdaten vieler Patienten verarbeitet, muss mehr tun als ein Verein mit einer einfachen Mitgliederliste.

**So unterscheiden Sie die beiden Gruppen:** **Technisch** ist, was ein Gerät, ein Programm oder eine Vorrichtung (z. B. ein Türschloss) selbst durchsetzt. **Organisatorisch** ist, was Regeln, Abläufe und Schulung bei Menschen bewirken.

**Technische Maßnahmen (T):**
- **Verschlüsselung:** Symmetrisch (schnell, ein Schlüssel, z. B. AES), asymmetrisch (langsam, Schlüsselpaar öffentlich/privat, z. B. RSA), hybrid (Sitzungsschlüssel symmetrisch, Austausch asymmetrisch, z. B. TLS)
- Virenschutz und Malware-Protection
- Personal Firewall (Softwarezugriff auf Netzwerk limitieren)
- Backup und Notfallwiederherstellung (Verfügbarkeit)
- Netzwerk-Segmentierung (das Netz in getrennte Bereiche teilen) und DMZ (Demilitarisierte Zone; eigener Bereich für Server, die aus dem Internet erreichbar sind – Aufbau: AP2, siehe 6.4)
- **Pseudonymisierung** personenbezogener Daten, wo möglich (Art. 32 Abs. 1 lit. a DSGVO; Erklärung siehe unten)

**Organisatorische Maßnahmen (O):**
- IT-Sicherheitsrichtlinien und Policies (z. B. Passwort-Policy)
- Schulungen und Awareness-Programme (Phishing-Simulation, Sensibilisierung)
- Berechtigungskonzepte (Prinzip der minimalen Rechte)
- Regeln für Zutritt und Zugriff (wer darf wohin, wer darf was); die Durchsetzung mit Zutrittskarte oder Dateirechten ist technisch
- Berichtswesen und Incident Management (Umgang mit Sicherheitsvorfällen)

⚠️ **Typische Falle:** Die Passwort-**Richtlinie** ist organisatorisch, die technische **Prüfung** der Passwortlänge bei der Anmeldung ist technisch. Schulungen zählen zu den organisatorischen Maßnahmen; manche Quellen führen sie als eigene, personelle Gruppe.

**Wirkungszeitpunkt:** Jede TOM wirkt entweder **präventiv** (vorbeugend, bevor etwas passiert – Firewall, Verschlüsselung,
Schulung) oder **reaktiv** (nach dem Vorfall, um den Schaden zu begrenzen – Backup zurückspielen, Notfallplan aktivieren).
Art (technisch/organisatorisch) und Zeitpunkt sind unabhängig: Ein gutes Sicherheitskonzept besetzt alle vier Kombinationen.

**Datenschutz-Folgenabschätzung (DSFA):** Die DSFA ist eine **eigene Pflicht nach Art. 35 DSGVO** und **keine TOM nach Art. 32**. Sie ist durchzuführen, wenn eine Verarbeitung voraussichtlich ein **hohes Risiko** für die Rechte und Freiheiten der betroffenen Personen birgt (z. B. umfangreiche Videoüberwachung oder umfangreiche Verarbeitung besonderer Kategorien personenbezogener Daten nach Art. 9) – und zwar **vor** Beginn der Verarbeitung. Sie bewertet die Risiken und legt fest, welche Maßnahmen (TOM) zur Eindämmung nötig sind; die Maßnahmen selbst bleiben TOM nach Art. 32.

### Virenschutz (Malware-Schutz)

Virenschutz ist eine **technische Maßnahme** (TOM) gegen Schadsoftware (Malware). Die wichtigsten Arten:

| Art | Kennzeichen |
|---|---|
| **Virus** | hängt sich an eine Datei und verbreitet sich, wenn sie geöffnet oder weitergegeben wird |
| **Wurm** | verbreitet sich selbstständig über das Netz, ohne dass jemand eine Datei öffnet |
| **Trojaner** | tarnt sich als nützliches Programm und führt heimlich Schadfunktionen aus |
| **Ransomware** | verschlüsselt Daten und fordert Lösegeld |

Ein Virenschutzprogramm erkennt Schadsoftware auf drei Wegen:

| Verfahren | Wie es erkennt | Stärke / Grenze |
|---|---|---|
| **Signaturerkennung** | vergleicht Dateien mit bekannten Mustern (Signaturen) aus der Datenbank des Herstellers | zuverlässig bei bekannter Malware – erkennt nur, was schon bekannt ist |
| **Heuristik** | sucht verdächtige Merkmale im Programmcode, z. B. Befehle zum Verschlüsseln vieler Dateien | findet auch neue Varianten – mit Fehlalarmen |
| **Verhaltensanalyse** | beobachtet laufende Programme, z. B. massenhaftes Umbenennen von Dateien | fängt auch Unbekanntes – schlägt aber erst an, wenn das Programm schon läuft |

**Betrieb:**
- **Echtzeitschutz (On-Access):** prüft jede Datei beim Öffnen, Speichern oder Herunterladen.
- **Geplanter Scan (On-Demand):** durchsucht regelmäßig das ganze System.
- **Aktuelle Signaturen:** automatische Updates, mehrmals täglich – ein veralteter Virenschutz übersieht neue Schadsoftware.
- **Quarantäne:** Ein Fund wird isoliert statt sofort gelöscht – so lässt sich ein Fehlalarm rückgängig machen.
- **Zentrale Verwaltung:** Im Unternehmen meldet jeder Client an eine Verwaltungskonsole; die IT sieht veraltete Signaturen und Funde auf einen Blick.

**Grenze:** Virenschutz ersetzt weder Sicherheitsupdates noch Backups und Schulung. Auch eine Firewall ersetzt ihn nicht – beide ergänzen sich: Die Firewall sperrt Verbindungen nach Adressen, Ports und Regeln, der Virenschutz findet Schadcode in Dateien auf dem Rechner. Ein befallenes Gerät wird zuerst vom Netz getrennt (siehe Datenschutzverletzung).

**Merksatz:** Signatur = schon bekannt, Heuristik = sieht verdächtig aus, Verhalten = tut gerade etwas Verdächtiges.

### IT-Sicherheitsbeauftragter vs. Datenschutzbeauftragter

| Rolle | Aufgabe | Rechtsgrundlage | Pflicht? |
|---|---|---|---|
| **IT-Sicherheitsbeauftragter** | Informationssicherheit im Unternehmen generell (Schutzziele, Maßnahmen) | Unternehmensverantwortung, BSI-Empfehlungen | Meist freiwillig |
| **Datenschutzbeauftragter (DSB)** | berät beim Schutz personenbezogener Daten und überwacht, ob DSGVO und BDSG eingehalten werden | Art. 37 bis 39 DSGVO, § 38 BDSG | Pflicht in der Regel ab 20 Personen, die ständig mit der automatisierten Verarbeitung beschäftigt sind |

⚠️ **Typische Falle:** Beauftragte beraten und überwachen. **Verantwortlich bleibt das Unternehmen.**

### IT-Sicherheitsrichtlinien – Passwort-Policy

Moderne BSI-Empfehlungen (Stand 2024):
- **Länge statt Komplexität:** Mindestens 12 Zeichen sind ein verbreiteter Richtwert, lieber lange Passphrasen (z. B. „Blauer!Elefant-tanzt7x"). Das BSI selbst nennt zwei Wege: **kurz und komplex** (mindestens 8 Zeichen, vier Zeichenarten) oder **lang und einfacher** (mindestens 25 Zeichen, z. B. eine Wortfolge)
- **Keine erzwungenen regelmäßigen Wechsel** ohne Anlass (führt zu schwachen Passwörtern)
- **Passwort-Historie:** die letzten 5 Passwörter nicht erneut verwenden
- **Pro Dienst ein eigenes Passwort** – sonst öffnet ein Leak bei einem Dienst alle Konten (Credential-Stuffing: Angreifer probieren gestohlene Zugangsdaten bei vielen anderen Diensten aus)
- **Speicherung nur gehasht mit Salt** – gehasht heißt: Statt des Passworts wird ein nicht umkehrbarer Prüfwert gespeichert. Das **Salt** ist ein Zufallswert je Benutzer, der vor dem Hashen an das Passwort angehängt und mit dem Prüfwert gespeichert wird; dadurch nützen vorberechnete Hash-Tabellen (Rainbow Tables) nichts. Nötig ist ein bewusst langsames Verfahren wie **bcrypt, scrypt oder Argon2**;
  ein schneller Hash wie SHA-256 allein genügt für Passwörter nicht
- **Multi-Faktor-Authentifizierung (MFA)** bevorzugt (2. Faktor: SMS, Authenticator-App, Hardware-Token) – die SMS ist der schwächste davon, weil Angreifer eine Rufnummer auf eine eigene SIM-Karte übertragen lassen können (SIM-Swapping)
- **Passkeys** als Alternative: Anmeldung ohne Passwort. Der private Schlüssel bleibt beim Nutzer (z. B. auf dem Smartphone, freigegeben per PIN oder Fingerabdruck),
  der Dienst speichert nur den öffentlichen Schlüssel. Auf einer gefälschten Anmeldeseite funktioniert er nicht, weil er an die echte Webadresse gebunden ist; das schützt vor Phishing
- **Passwort-Manager** empfohlen: erzeugt für jeden Dienst ein eigenes zufälliges Passwort und legt alle in einem Tresor ab,
  der mit dem Master-Passwort verschlüsselt ist – das Master-Passwort selbst wird nirgends gespeichert

### Social Engineering: der Angriff auf den Menschen

Viele erfolgreiche Angriffe brechen keine Verschlüsselung — sie **umgehen die Technik
und sprechen den Menschen an**. Beim **Social Engineering** bringt der Angreifer ein Opfer dazu,
freiwillig Daten herauszugeben oder eine Handlung auszuführen. Ausgenutzt werden dabei vor allem
diese Hebel: **Autorität, Zeitdruck, Vertrauen, Hilfsbereitschaft und Neugier.**

⚠️ **Deshalb genügt gegen Social Engineering keine Firewall.** Am wichtigsten sind organisatorische
Maßnahmen: Schulung, klare Meldewege und feste Regeln für Ausnahmen. Technik wie Mailfilter, zweiter Faktor und Passkeys ergänzt sie.

**Die Angriffsarten, die man unterscheiden können muss:**

| Angriff | Vorgehen | Erkennungsmerkmal |
|---|---|---|
| **Phishing** | Massenhafte gefälschte E-Mails oder Webseiten, die zur Eingabe sensibler Daten verleiten | unpersönliche Anrede, generischer Text, an viele gleichzeitig |
| **Spear-Phishing** | **Gezielter** Angriff auf eine bestimmte Person, mit echtem Namen, Abteilung und Vorgang | wirkt persönlich und plausibel — deshalb gefährlicher |
| **CEO-Fraud / BEC** (Business Email Compromise) | Angeblicher Chef oder Geschäftspartner fordert eine **sofortige Überweisung** oder Daten | Autorität + extremer Zeitdruck, „streng vertraulich, keine Rückfragen" |
| **Pretexting** | Der Angreifer erfindet einen **Vorwand** und gibt sich als jemand anderes aus („Ich bin der IT-Support") | eine Rolle, die Vertrauen schafft, meist am Telefon |
| **Baiting** | Ein **Köder** wird ausgelegt, z. B. ein USB-Stick auf dem Parkplatz | „Gefundene" Datenträger, verlockende Downloads |
| **Shoulder Surfing** | Der Angreifer schaut **über die Schulter** mit — PIN, Passwort, Ausweis | physische Nähe, offene Bildschirme |
| **Tailgating / Piggybacking** | Der Angreifer **schlüpft hinterher** durch eine gesicherte Tür, ohne eigenen Ausweis | „Halten Sie mir bitte kurz die Tür auf, ich habe die Hände voll" |

⚠️ **Der Unterschied Phishing / Spear-Phishing ist eine Standardfrage:** **Phishing ist
Massenversand an viele, Spear-Phishing ist gezielt auf eine Person zugeschnitten** und nutzt
persönliche Daten. Beides läuft nicht nur per E-Mail — auch per SMS (Smishing) oder Telefon
(Vishing).

### Eine Phishing-Mail erkennen

Fünf Merkmale, von denen in einer Prüfungsaufgabe meist drei genannt werden sollen:

1. **Abweichende Absenderadresse** — sie sieht der echten zum Verwechseln ähnlich
   (\`chef@aschhorn.de\` gegen \`chef@aschhom.de\`). **Absenderadressen lassen sich leicht fälschen.**
2. **Dringlichkeit und Drohung** — „Ihr Konto wird in 24 Stunden gesperrt", „bitte sofort".
   **Handlungsdruck ist der Kern des Angriffs: Wer sich gehetzt fühlt, prüft nicht mehr.**
3. **Verdächtige Links oder Anhänge** — der angezeigte Text stimmt nicht mit dem echten Ziel
   überein. **Vor dem Klicken mit der Maus darüberfahren und das Linkziel lesen.**
4. **Unpersönliche Anrede** — „Sehr geehrter Kunde" bei einem Absender, der den Namen kennen müsste.
5. **Sprach- und Formatfehler** — bei automatisch übersetzten Massenmails häufig.
   ⚠️ **Aber: Fehlerfreie Mails sind kein Beweis für Echtheit.** Spear-Phishing ist sprachlich sauber.

**Richtiges Verhalten im Verdachtsfall:**
- **Nicht klicken, nicht antworten, keine Daten eingeben, Anhänge nicht öffnen.**
- **Über einen bekannten, zweiten Kanal rückfragen** — die Telefonnummer aus dem Vertrag, nicht
  die aus der Mail.
- **An die IT bzw. den IT-Sicherheitsbeauftragten melden**, auch wenn nichts passiert ist.
  ⚠️ **Eine gemeldete Mail schützt die Kollegen; eine gelöschte Mail schützt niemanden.**
- Wurde bereits geklickt oder ein Passwort eingegeben: **sofort melden und das Passwort ändern.**
  **Verschweigen ist der teuerste Fehler** — je später die Meldung, desto größer der Schaden.

**Organisatorische Gegenmaßnahmen im Unternehmen:**
- **Awareness-Schulungen und Phishing-Simulationen** (Awareness = Sicherheitsbewusstsein; siehe TOM, organisatorische Maßnahmen).
  Nach einer Simulation folgen Auswertung, gezielte Schulung und eine **neue Simulation**. Niemand wird bloßgestellt, sonst meldet keiner mehr etwas.
- **Vier-Augen-Prinzip bei Zahlungen** (zwei Personen müssen zustimmen) — besonders wirksam gegen CEO-Fraud
- **Feste Rückrufregel** bei Zahlungs- oder Datenanfragen per Mail
- **Besucherausweise und Zutrittsregeln** gegen Tailgating, **Clean Desk** (leerer Schreibtisch beim Verlassen des Platzes) und Blickschutzfilter
  gegen Shoulder Surfing

### Datenschutzgesetze: DSGVO und BDSG

Die DSGVO gilt als EU-Verordnung unmittelbar; das BDSG ergänzt sie dort, wo sie den Mitgliedstaaten Spielraum lässt (Öffnungsklauseln, z. B. Art. 37 Abs. 4 DSGVO → § 38 BDSG). Bei Widerspruch geht das Unionsrecht vor.

**Personenbezogene Daten (Art. 4 DSGVO):** Alle Informationen, die sich auf eine **identifizierte oder identifizierbare natürliche Person** (einen Menschen, keine Firma) beziehen. Identifizierbar heißt: Mit weiteren Angaben lässt sich herausfinden, wer es ist. Beispiele: Name, Adresse, dienstliche E-Mail-Adresse mit Namen, Kfz-Kennzeichen, IP-Adresse, Cookie-Kennung.

**Besondere Kategorien (Art. 9 DSGVO):** besonders schutzwürdige Daten, z. B. zu Gesundheit, Religion, Gewerkschaft oder biometrische Daten zur Identifizierung. Ihre Verarbeitung ist grundsätzlich verboten, außer eine Ausnahme erlaubt sie, z. B. eine ausdrückliche Einwilligung.

**Grundsätze (Art. 5 DSGVO):** Diese Regeln gelten für jede Verarbeitung, unter anderem:
- **Rechtmäßigkeit:** Es gibt eine Rechtsgrundlage (Art. 6), z. B. Vertrag, Gesetz, Einwilligung oder berechtigtes Interesse.
- **Zweckbindung:** Daten nur für den festgelegten Zweck nutzen.
- **Datenminimierung:** nur erheben, was für den Zweck nötig ist (früher „Datensparsamkeit“).
- **Speicherbegrenzung:** löschen, sobald der Zweck entfällt und keine Aufbewahrungspflicht besteht.

**Geltungsbereich – Marktortprinzip (Art. 3 DSGVO):** Die DSGVO gilt nicht nur für Stellen mit Sitz in der EU, sondern auch
für Anbieter außerhalb der EU, sobald sie Personen in der EU Waren oder Dienste anbieten oder ihr Verhalten beobachten.

**Rechte der Betroffenen:**
- **Auskunft:** Das Unternehmen muss offenlegen, welche Daten es speichert, **wozu** (Zwecke), **woher** sie stammen, **an wen** sie gehen (Empfänger) und **wie lange** sie gespeichert werden (Art. 15) – Antwort **binnen eines Monats**
  (Art. 12 Abs. 3), bei komplexen oder vielen Anträgen um zwei Monate verlängerbar
- **Berichtigung:** Fehlerhafte Daten müssen korrigiert werden
- **Löschung (Recht auf Vergessenwerden):** Daten müssen gelöscht werden, wenn der Grund für die Speicherung entfällt. ⚠️ Ausnahme: Gesetzliche Aufbewahrungspflichten gehen vor, z. B. für Rechnungen
- **Einschränkung der Verarbeitung:** Keine Nutzung, aber Speicherung
- **Datenübertragbarkeit:** die selbst bereitgestellten Daten in strukturierter Form erhalten und an eine andere Stelle übertragen lassen
- **Widerspruch:** Gegen bestimmte Verarbeitungen Widerspruch einlegen (z. B. Direktwerbung)

**Einwilligung (Art. 6 Abs. 1 lit. a und Art. 7 DSGVO):** eine von mehreren Rechtsgrundlagen – neben Vertragserfüllung, rechtlicher Verpflichtung und berechtigtem Interesse. Wirksam ist sie nur, wenn sie
- **freiwillig** erteilt wird – ein Vertrag darf nicht von der Einwilligung in eine Verarbeitung abhängen, die für ihn nicht nötig ist (Kopplungsverbot, Art. 7 Abs. 4),
- **für einen bestimmten Zweck**, **informiert** und **unmissverständlich** abgegeben wird – ein vorangekreuztes Kästchen genügt nicht,
- vom Verantwortlichen **nachgewiesen** werden kann (Art. 7 Abs. 1).

**Konsequenzen der Einwilligung:**
- Die betroffene Person kann sie **jederzeit widerrufen** – so einfach, wie sie sie erteilt hat (Art. 7 Abs. 3).
- Der Widerruf wirkt **nur für die Zukunft:** Was bis dahin verarbeitet wurde, bleibt rechtmäßig. Ab dem Widerruf endet die Verarbeitung für diesen Zweck; Daten ohne andere Rechtsgrundlage werden gelöscht.
- Wer ohne Rechtsgrundlage verarbeitet, riskiert Bußgeld und Schadensersatz.

**Anonymisierung vs. Pseudonymisierung:**

| Verfahren | Definition | Rückgängig machbar? | Beispiel |
|---|---|---|---|
| **Anonymisierung** | Personenbezug ist unmöglich herzustellen | Nein | Statistik: „5 Kunden kauften Produkt X" |
| **Pseudonymisierung** | Zuordnung nur mit separatem Schlüssel möglich | Ja | Kundennr. 12345 statt Name + separates ID-Mapping |

**Merksatz:** Anonymisiert = für immer weg; pseudonymisiert = Name ersetzt, mit dem Schlüssel wieder zuzuordnen.

⚠️ **Typische Falle:** Pseudonymisierte Daten **bleiben personenbezogen**, die DSGVO gilt weiter. Nur für wirklich anonyme Daten gilt sie nicht. Eine Liste mit Kundennummern statt Namen ist pseudonymisiert, solange es im Unternehmen die Zuordnung gibt.

### Datenschutzverletzung, Auftragsverarbeitung und Drittlandtransfer

**Meldepflicht bei einer Datenschutzverletzung (Art. 33 und 34 DSGVO)**

Geht ein unverschlüsseltes Notebook oder ein USB-Stick mit personenbezogenen Daten verloren, ist
das eine **Verletzung des Schutzes personenbezogener Daten**. Sie ist in der Regel meldepflichtig.

| Wem | Frist | Grundlage |
|---|---|---|
| **Aufsichtsbehörde** | **unverzüglich, möglichst binnen 72 Stunden** nach Bekanntwerden | Art. 33 DSGVO |
| **Betroffene Personen** | unverzüglich, **wenn ein hohes Risiko** für sie besteht | Art. 34 DSGVO |

⚠️ **Die 72 Stunden laufen ab Bekanntwerden, nicht ab dem Vorfall.** Eine Meldung entfällt nur,
wenn ein Risiko für die Betroffenen **unwahrscheinlich** ist. Wer nach 72 Stunden meldet, muss die Verzögerung begründen.
⚠️ **Verschlüsselung ist der Ausweg:** War das Gerät vollständig verschlüsselt, sind die Daten
für den Finder unzugänglich — das Risiko sinkt. Dann kann die Benachrichtigung der Betroffenen
entfallen, oft auch die Meldung an die Behörde. **Deshalb ist Geräteverschlüsselung keine Kür.**
Ein Anmeldekennwort allein genügt nicht: Wer die Festplatte ausbaut, liest sie an einem anderen Rechner aus.

**Ablauf bei einer Datenpanne:** (1) intern melden (Vorgesetzte, DSB) → (2) eindämmen, z. B. Zugänge sperren →
(3) Risiko für die Betroffenen bewerten → (4) bei Risiko Meldung an die Aufsichtsbehörde → (5) bei hohem Risiko
Betroffene benachrichtigen → (6) dokumentieren und Wiederholung verhindern. **Dokumentiert wird jede Verletzung**, auch
eine, die nicht gemeldet werden muss (Art. 33 Abs. 5 DSGVO).

**Erste Schritte bei einem Sicherheitsvorfall:** **melden und eindämmen** — betroffenes System
vom Netz trennen, Zuständige informieren, **Beweise sichern statt vernichten**.
⛔ **Nicht sofort neu aufsetzen und nicht neu starten** — das löscht die Spuren, die man für die Ursachenanalyse und
die Meldung braucht. Bei Ransomware **kein Lösegeld zahlen**: Niemand garantiert, dass die Daten zurückkommen.

**Incident Response in fünf Phasen:** (1) **Erkennen und Melden** → (2) **Eindämmen** (Containment, System isolieren) →
(3) **Beseitigen** (Eradication, Ursache entfernen) → (4) **Wiederherstellen** (Recovery, aus sauberem Backup zurück in den
Normalbetrieb) → (5) **Nachbereiten** (Lessons Learned: dokumentieren, Maßnahmen gegen Wiederholung ableiten).

**Auftragsverarbeitung (Art. 28 DSGVO)**

Verarbeitet ein Dienstleister personenbezogene Daten **im Auftrag** — Cloud-Hosting,
Newsletter-Versand, externe Lohnbuchhaltung —, braucht es einen **Auftragsverarbeitungsvertrag
(AVV)**. ⚠️ **Die Verantwortung bleibt beim Auftraggeber**; der Dienstleister ist weisungsgebunden. Im AVV
stehen unter anderem Gegenstand und Dauer der Verarbeitung, die Weisungsbindung, die Vertraulichkeit, die TOM des
Dienstleisters und Regeln für Unterauftragnehmer. Eine Geheimhaltungsvereinbarung oder ein SLA ersetzt den AVV nicht.

**Drittlandtransfer**

Ein **Drittland** ist jedes Land außerhalb der EU/des EWR. Werden Daten dorthin übermittelt,
reicht der AVV nicht — es braucht **zusätzlich** eine dieser Grundlagen:
- einen **Angemessenheitsbeschluss** der EU-Kommission: Sie stellt fest, dass das Datenschutzniveau dort vergleichbar ist (Art. 45 DSGVO). Für die USA
  gilt er nur bei Anbietern, die nach dem **EU-US Data Privacy Framework** zertifiziert sind.
- oder **geeignete Garantien**, vor allem **Standardvertragsklauseln (SCC)**: von der EU-Kommission vorgegebene Vertragstexte (Art. 46 DSGVO).

⚠️ **Ein US-Cloud-Anbieter ist deshalb nicht automatisch unzulässig, aber nie ohne Prüfung.**

### Beispiel: Datenschutz in der Praxis
Ein Unternehmen speichert Kundendaten (Name, E-Mail, Kaufhistorie). Maßnahmen:
- **Technisch:** Verschlüsselte Datenbank, regelmäßige Backups
- **Organisatorisch:** Berechtigungskonzept (Zugriff nur für den Vertrieb), Datenschutzrichtlinie, Schulung, DSB benannt, Ablauf für Sicherheitsvorfälle festgelegt

---

## 6.2 Schutzbedarfsanalyse im eigenen Arbeitsbereich nach BSI IT-Grundschutz {#62-schutzbedarfsanalyse}

**Einordnung:** Die Schutzbedarfsanalyse ist das Werkzeug, um Risiken systematisch zu erfassen und Ressourcen gezielt einzusetzen. Sie wird häufig in AP1-Aufgaben abgefragt.

### Vorgehen der Schutzbedarfsfeststellung

1. **Objekt definieren (Strukturanalyse):** Anwendung, IT-System, Raum/Infrastruktur, oder Kommunikationsverbindung – und welche Daten darauf liegen
2. **Schutzbedarf je Schutzziel bewerten:**
   - Verfügbarkeit: Wie gravierend ist Ausfall? (Produktionskosten, Rufschaden)
   - Vertraulichkeit: Wie sensibel sind Daten? (Geschäftsgeheimnis, personenbezogene Daten)
   - Integrität: Welcher Schaden durch Manipulation? (Falsche Finanzdaten)
3. **Vererbungsprinzip anwenden:**
   - **Maximumprinzip:** Der höchste Schutzbedarf einer Anwendung bestimmt den Schutzbedarf des IT-Systems, auf dem sie läuft
   - **Kumulationseffekt:** Viele Anwendungen mit normalem Bedarf auf einem System können in Summe einen höheren Schutzbedarf ergeben
   - **Verteilungseffekt:** Redundanz (z. B. gespiegelte Systeme) kann den Schutzbedarf eines einzelnen Systems senken

**Beispiel zur Vererbung:** Auf einem Server laufen Zeiterfassung (normal), E-Mail (hoch) und Kantinenplan (normal). Nach dem **Maximumprinzip** bekommt der Server **hoch**. Laufen dort 30 Anwendungen, die alle nur **normal** sind, fällt mit dem Server alles zugleich aus. Durch den **Kumulationseffekt** kann er trotzdem **hoch** bekommen.

⚠️ **Typische Fallen:**
- Der Schutzbedarf fragt nur: **Wie schlimm wäre der Schaden?** Die Eintrittswahrscheinlichkeit gehört erst zur Risikoanalyse (6.3).
- Zuerst kommt die Bestandsaufnahme (Anwendungen und Daten), nicht die Auswahl von Maßnahmen.
- Bewertet wird **jedes Schutzziel einzeln**, immer mit Begründung.

### Schutzbedarfskategorien

| Kategorie | Schadensausmaß | Beispiel |
|---|---|---|
| **Normal** | Überschaubare Schäden | Office-PC mit Standard-Dokumenten |
| **Hoch** | Beträchtliche Schäden (wirtschaftlich, reputational) | Server mit Kundendatenbank |
| **Sehr hoch** | Existenzbedrohend, katastrophal | Produktionssteuerungssystem, Finanzbuchhaltung |

### Beispiel: Schutzbedarfsanalyse Büro-Arbeitsplatz mit Kundendatenbank-Zugriff

| Objekt | Schutzziel | Kategorie | Begründung |
|---|---|---|---|
| **PC** | Verfügbarkeit | Normal | Ersatzgerät steht bereit, Daten liegen zentral; 1–2 Stunden Ausfall verkraftbar |
| **PC** | Vertraulichkeit | Hoch | Kundendaten (DSGVO), Geschäftsdaten |
| **PC** | Integrität | Hoch | Falsche Kundendaten → Geschäftsschaden |
| **Netzwerk** | Verfügbarkeit | Hoch | Kundenzugriff zentral abhängig |
| **Netzwerk** | Vertraulichkeit | Hoch | Kundendaten laufen über das Netz; Verschlüsselung nötig |

**Gesamtschutzbedarf: Hoch** (Maximumprinzip: Der höchste Einzelwert zählt)

---

## 6.3 Modellierung eines arbeitsplatzbezogenen Sicherheitskonzeptes nach BSI IT-Grundschutz {#63-modellierung}

**Einordnung:** Die Modellierung zeigt die praktische Anwendung des Grundschutz-Kompendiums und wird in AP1 oft mit Schutzbedarfsanalyse kombiniert.

**Ausblick:** Das BSI entwickelt den IT-Grundschutz unter dem Namen **Grundschutz++** weiter. Dieses Kapitel beschreibt den bisherigen IT-Grundschutz mit dem Kompendium.

### BSI IT-Grundschutz-Kompendium

Das BSI (Bundesamt für Sicherheit in der Informationstechnik) stellt im Kompendium standardisierte **Bausteine** bereit. Sie sind in **zehn Schichten** geordnet:

| Art | Schicht | Inhalt (Beispiel-Baustein) |
|---|---|---|
| Prozess | **ISMS** | Sicherheitsmanagement |
| Prozess | **ORP** | Organisation und Personal (z. B. Identitäts- und Berechtigungsmanagement) |
| Prozess | **CON** | Konzepte und Vorgehensweisen (z. B. Datensicherungskonzept) |
| Prozess | **OPS** | Betrieb (z. B. Patch- und Änderungsmanagement) |
| Prozess | **DER** | Detektion und Reaktion (z. B. Behandlung von Sicherheitsvorfällen) |
| System | **APP** | Anwendungen (z. B. Webbrowser) |
| System | **SYS** | IT-Systeme (z. B. SYS.2.1 Allgemeiner Client) |
| System | **IND** | Industrielle IT |
| System | **NET** | Netze und Kommunikation |
| System | **INF** | Infrastruktur (z. B. Serverraum) |

Jeder Baustein enthält:
- eine **Beschreibung** (Zielsetzung, Abgrenzung),
- die **Gefährdungslage** (typische Gefährdungen für das Zielobjekt),
- die **Anforderungen**, gegliedert in **Basis-Anforderungen** (vorrangig umzusetzen), **Standard-Anforderungen** (für normalen Schutzbedarf; zusammen mit den Basis-Anforderungen der Stand der Technik) und **Anforderungen bei erhöhtem Schutzbedarf**.

**Modellierung:** Jedem Zielobjekt des Informationsverbunds (Anwendung, IT-System, Raum, Verbindung) werden die passenden Bausteine zugeordnet – nach der Schutzbedarfsfeststellung. **Zielobjekt** heißt jedes Teil, das geschützt werden soll. Der **Informationsverbund** ist die Gesamtheit aller betrachteten Zielobjekte, z. B. eine Abteilung mit ihrer IT.

**Die Reihenfolge im Überblick:** Strukturanalyse (Was haben wir?) → Schutzbedarfsfeststellung (Wie wichtig ist es?) → Modellierung (Welche Bausteine passen?) → Grundschutz-Check (Welche Anforderungen sind schon erfüllt, welche fehlen?) → bei erhöhtem Schutzbedarf Risikoanalyse → fehlende Maßnahmen umsetzen.

**Beispiel Büro-Arbeitsplatz:** Der Rechner bekommt SYS.2.1 (Allgemeiner Client), der Browser einen Baustein aus APP, die Datensicherung einen aus CON.

⚠️ **Nicht verwechseln:** Basis-, Kern- und Standard-Absicherung sind die drei **Vorgehensweisen** nach BSI-Standard 200-2 – sie legen fest, wie umfassend eine Institution den IT-Grundschutz umsetzt. Anforderungsstufen eines Bausteins sind sie nicht.

### ISMS – Informations-Sicherheitsmanagementsystem

**Langform:** Informationssicherheits-Managementsystem.

**Zweck:** Ein geplanter, gesteuerter, kontinuierlicher Prozess zur Etablierung und Aufrechterhaltung der Informationssicherheit im Unternehmen.

**Merkmale:**
- Risikobasiert (Schutzbedarf analysieren, Restrisiken akzeptieren)
- Dokumentiert (Richtlinien, Verfahren, Maßnahmen)
- Regelmäßig überprüft und angepasst im PDCA-Zyklus: **Plan** (Risiken analysieren, Maßnahmen festlegen) → **Do** (umsetzen, schulen) → **Check** (mit Audits und Kennzahlen prüfen) → **Act** (Abweichungen beheben, verbessern)
- **Norm:** ISO/IEC 27001 (internationale Norm für ISMS)

⚠️ **Typische Falle:** Ein ISMS ist **keine Software** und keine einmalige Zertifizierung, sondern ein dauerhafter Prozess. Es ersetzt Firewall, Virenschutz und Backup nicht, sondern steuert sie.

### Risiko-Klassifikation

**Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe**

**Rechenbeispiel:** Ein Serverausfall tritt mit 10 % Wahrscheinlichkeit im Jahr ein und kostet 20.000 €. Risiko = 0,10 × 20.000 € = **2.000 € pro Jahr**. Eine Schutzmaßnahme für 500 € im Jahr lohnt sich, wenn sie das Risiko um mehr als 500 € im Jahr senkt, hier also um mehr als ein Viertel.

Meist schätzt man nur in Stufen. Die Prozentgrenzen in der Tabelle sind Beispielwerte, jedes Unternehmen legt eigene fest:

| Wahrscheinlichkeit | Schaden: normal | Schaden: hoch | Schaden: sehr hoch |
|---|---|---|---|
| **Hoch** (>50%) | Mittel | Hoch | Kritisch |
| **Mittel** (10–50%) | Niedrig | Mittel | Hoch |
| **Niedrig** (<10%) | Niedrig | Niedrig | Mittel |

**Maßnahmenstrategie:**
- **Kritisch:** Sofort beheben oder System abschalten
- **Hoch:** Priorisiert umsetzen
- **Mittel/Niedrig:** Überwachen, bei Gelegenheit beheben

⚠️ Seltene Ereignisse mit sehr hohem Schaden (z. B. Brand im Serverraum) landen hier nur bei „Mittel“. Abgesichert werden sollten sie trotzdem, z. B. durch eine Kopie außer Haus und eine Versicherung; siehe die Matrix im nächsten Abschnitt.

---

### Risikoanalyse und Risikomatrix

Nicht jedes Risiko verdient dieselbe Aufmerksamkeit. Die **Risikomatrix** ordnet Risiken nach
zwei Achsen: **Eintrittswahrscheinlichkeit** und **Schadenshöhe**.

| | **geringer Schaden** | **hoher Schaden** |
|---|---|---|
| **hohe Wahrscheinlichkeit** | **vermindern** — Standardmaßnahmen, Routine | ⛔ **sofort behandeln** — höchste Priorität |
| **geringe Wahrscheinlichkeit** | **akzeptieren** — bewusst tragen | **vermeiden oder übertragen** — riskante Lösung ersetzen, versichern |

**Die vier Strategien:**

- **Vermeiden** — die risikobehaftete Tätigkeit unterlassen oder ersetzen
- **Vermindern** — Eintrittswahrscheinlichkeit oder Schaden senken (technische Maßnahmen)
- **Übertragen** — auf einen Dritten verlagern (Versicherung, Dienstleistervertrag)
- **Akzeptieren** — bewusst tragen, dokumentiert und mit Restrisiko-Freigabe

**Beispiel:** Ein zwölf Jahre alter Switch fällt selten aus, sein Ausfall wäre aber teuer →
**geringe Wahrscheinlichkeit, hoher Schaden** → versichern oder per Wartungsvertrag
mit Austauschzusage abgeben (übertragen); rechtzeitiger Austausch oder ein Ersatzgerät senken zusätzlich
Wahrscheinlichkeit bzw. Schaden (vermindern).
Phishing dagegen passiert **häufig** und kann teuer werden → **sofort behandeln**: Schulung,
Filter, Meldewege.

⚠️ **Die Matrix ersetzt kein Urteil, sie ordnet es.** Zwei Risiken im selben Feld können
unterschiedlich dringend sein — die Einordnung ist der Anfang der Diskussion, nicht ihr Ende.

---


## 6.4 Umsetzung des arbeitsplatzbezogenen Sicherheitskonzeptes unterstützen {#64-umsetzung}

**Einordnung:** Die praktische Umsetzung ist das Ziel aller vorherigen Planungsschritte. AP1-Aufgaben fokussieren oft auf technische Härtung und Backup-Verfahren.

### Security by Design und Security by Default

- **Security by Design:** Sicherheit von Anfang an in Entwicklung und Planung einbeziehen (nicht nachträglich)
- **Security by Default:** Sichere Voreinstellungen ab Werk (z. B. Firewall aktiv, unnötige Ports geschlossen)

| | Security by **Design** | Security by **Default** |
|---|---|---|
| Wann? | während Planung und Entwicklung | im Auslieferungszustand |
| Beispiele | Rechtekonzept und Verschlüsselung schon im Pflichtenheft, Bedrohungsanalyse (Threat Modeling) im Entwurf, Prüfung aller Eingaben, Code-Reviews | eigenes Gerätepasswort statt „admin“, Fernzugriff aus, optionale Dienste aus |

Für den Datenschutz gilt dasselbe Paar als **Privacy by Design** und **Privacy by Default** (Art. 25 DSGVO): von Anfang an nur nötige Daten erheben, datenschutzfreundlich voreinstellen.

⚠️ **Typische Falle:** Ein Sicherheitstest (Penetrationstest) erst **nach** der Fertigstellung ist nützlich, aber kein Security by Design.

### Härtung des Betriebssystems

**Härten** heißt: ein System auf das Nötige reduzieren und den Rest absichern.

- Unnötige Dienste und Ports deaktivieren (Angriffsfläche minimieren, also die Zahl der Stellen, an denen man angreifen kann)
- Updates und Patches zeitnah einspielen (bekannte Schwachstellen schließen)
- **Standardpasswörter ersetzen** (sie sind allgemein bekannt)
- Minimale Rechte vergeben (**Least Privilege:** so viele Rechte wie nötig, so wenige wie möglich). Das gilt auch für Programme: Ein Webserver läuft unter einem eigenen Benutzer, nicht als Administrator oder root
- Fernwartung nur verschlüsselt (SSH statt Telnet) und nur aus dem Admin-Netz erlauben
- Audit-Logging aktivieren (Ereignisse protokollieren) **und die Protokolle auswerten**

### Datensicherung und Backup-Verfahren

**Definitionen:**

| Verfahren | Speicherbedarf | Wiederherstellungsaufwand |
|---|---|---|
| **Vollsicherung** | Maximal (kompletter Datenbestand pro Sicherung) | Minimal (nur eine Sicherung nötig) |
| **Differenzielle Sicherung** | Mittel (alle Änderungen seit der letzten VOLLsicherung — wächst von Tag zu Tag) | Gering (Vollsicherung + letzte differenzielle Sicherung) |
| **Inkrementelle Sicherung** | Minimal (nur Änderungen seit der letzten Sicherung, egal welcher Art) | Hoch (Vollsicherung + ALLE inkrementellen Sicherungen seit der Vollsicherung, in richtiger Reihenfolge) |

**Beispiel: Wochenplan (100 GB Daten, täglich 10 GB neue/geänderte Daten)**

| Tag | Verfahren | Größe | **Für den Restore nötig** | **Belegter Speicher (kumuliert)** |
|---|---|---|---|---|
| Mo 09:00 | Vollsicherung | 100 GB | 100 GB (nur die Vollsicherung) | 100 GB |
| Di 09:00 | Diff (seit Mo) | 10 GB | 110 GB (Voll + Di) | 110 GB |
| Mi 09:00 | Diff (seit Mo) | 20 GB | 120 GB (Voll + Mi) | 130 GB |
| Do 09:00 | Diff (seit Mo) | 30 GB | 130 GB (Voll + Do) | 160 GB |
| Fr 09:00 | Diff (seit Mo) | 40 GB | 140 GB (Voll + Fr) | 200 GB |
| Sa 09:00 | Vollsicherung | 100 GB | 100 GB (neue Vollsicherung) | 300 GB |

⚠️⚠️ **Zwei Zahlen, die man nicht verwechseln darf.** „Für den Restore nötig" ist der Umfang, den
man zum **Wiederherstellen** braucht — bei differenzieller Sicherung immer **Vollsicherung + die
eine letzte Differenz**, nie mehr. „Belegter Speicher" ist die **Summe aller geschriebenen
Sicherungen** und wächst über die Woche. **Prüfungsaufgaben fragen mal das eine, mal das andere —
lies genau, wonach gefragt ist.**

**Dieselbe Woche mit inkrementeller Sicherung:** Jeder Tag kostet nur 10 GB.

| Tag | Verfahren | Größe | **Für den Restore nötig** | **Belegter Speicher (kumuliert)** |
|---|---|---|---|---|
| Mo | Vollsicherung | 100 GB | 100 GB (Voll) | 100 GB |
| Di | Inkrement (seit Mo) | 10 GB | 110 GB (Voll + Di) | 110 GB |
| Mi | Inkrement (seit Di) | 10 GB | 120 GB (Voll + Di + Mi) | 120 GB |
| Do | Inkrement (seit Mi) | 10 GB | 130 GB (Voll + Di + Mi + Do) | 130 GB |
| Fr | Inkrement (seit Do) | 10 GB | 140 GB (Voll + Di + Mi + Do + Fr) | 140 GB |

Hier sind beide Spalten bis zur nächsten Vollsicherung **gleich**, weil der Restore **alle** Sätze braucht. Der
Vergleich am Freitag: differenziell 200 GB belegt, aber nur 2 Sätze einzuspielen; inkrementell 140 GB belegt, dafür
5 Sätze in der richtigen Reihenfolge. **Fehlt ein Inkrement oder ist es defekt, gehen alle Änderungen ab diesem Tag verloren.**

**Rechenweg mit Aufbewahrung** (häufige Aufgabe): sonntags Vollsicherung 100 GB, Montag bis Samstag je 10 GB inkrementell, Aufbewahrung 28 Tage.
1. Speicher je Woche: 100 GB + 6 × 10 GB = 160 GB
2. Zahl der Wochen: 28 Tage ÷ 7 = 4
3. Gesamt: 4 × 160 GB = **640 GB** = 0,64 TB (1 TB = 1.000 GB)

⚠️ **Typische Fallen:** bei „differenziell“ das tägliche Wachsen vergessen (Di–Fr sind 10 + 20 + 30 + 40 = 100 GB, nicht 4 × 10 GB) und die Vollsicherung mitzählen, obwohl nur nach den Tagessicherungen gefragt ist.

**3-2-1-Regel:** Mindestens 3 Kopien (Original + 2 Backups), auf 2 verschiedenen Medientypen (z. B. Festplatte + Tape), 1 Kopie offsite (räumlich getrennt, außer Haus). Brand, Wasser oder Diebstahl treffen sonst Original und Sicherung zugleich. Was das Haus verlässt, wird **verschlüsselt**.

**Ein Backup, das nie zurückgespielt wurde, ist kein Backup — es ist eine Hoffnung.**

- **Restore-Test:** Die Rücksicherung wird **regelmäßig geprobt und dokumentiert** — auf einem
  Testsystem, mit einer echten Datei, gegen eine Prüfsumme. Erst das belegt, dass die Daten
  **vollständig und unverändert** zurückkommen. ⚠️ **Die häufigsten Ausfälle merkt man sonst erst
  im Ernstfall:** ein Sicherungsjob, der seit Wochen mit Fehler endet, ein defektes Band, eine
  Sicherung ohne die entscheidende Datenbank.
- **Offline-Kopie (Air-Gap):** Mindestens eine Sicherung liegt **physisch getrennt vom Netz** —
  ausgeworfenes Band oder abgestecktes Laufwerk. Einen ähnlichen Schutz bietet unveränderbarer Cloud-Speicher (immutable):
  Er ist zwar online, die Sicherung lässt sich aber bis zum Ablauf einer Frist nicht ändern oder löschen. ⛔ **Ransomware
  verschlüsselt alles, was sie erreichen und beschreiben kann**, und das schließt ein online eingebundenes NAS ein.
- **Aufbewahrungsdauer** (Retention) und **Sicherungsfenster** gehören ins Konzept: Wie viele
  Generationen werden aufbewahrt, und wann darf gesichert werden, ohne den Betrieb zu stören?

**NAS (Network Attached Storage):** Zentraler Speicher mit Netzwerkanbindung — sichert die Verfügbarkeit von Daten und dient als Backup-Ziel. (Redundanz durch RAID-Level ist laut Katalog Stoff der AP2 – siehe „RAID-Systeme (AP2)“ direkt hier unten.)

### Wiederherstellungsziele, Generationenprinzip und Snapshots

| Begriff | Bedeutung | Folgt daraus | Beispiel |
|---|---|---|---|
| **RPO** (Recovery Point Objective) | maximal tolerierbarer **Datenverlust** – Zeit zwischen letzter Sicherung und Ausfall | **Sicherungstakt** | „höchstens die Daten der letzten Stunde“ → RPO 1 h → mindestens stündlich sichern |
| **RTO** (Recovery Time Objective) | maximal tolerierbare **Ausfallzeit** bis zum Wiederanlauf | Restore-Verfahren, Ersatzhardware, geprobter Ablauf | „in vier Stunden wieder verfügbar“ → RTO 4 h |

⚠️ Eine nächtliche Sicherung erfüllt kein RPO von einer Stunde: Fällt das System kurz vor der nächsten Sicherung
aus, fehlen fast 24 Stunden. **Merkhilfe:** **P**oint = wie viele Daten weg, **T**ime = wie lange Stillstand.

**Großvater-Vater-Sohn-Prinzip (Generationenprinzip):** regelt die **Aufbewahrung** der Sicherungsmedien.
- **Sohn:** tägliche Sicherungen (z. B. Mo–Do), Medien nach einer Woche wieder überschrieben.
- **Vater:** wöchentliche Sicherung (z. B. freitags), Medien nach einem Monat wieder überschrieben.
- **Großvater:** monatliche Sicherung, lange aufbewahrt (z. B. ein Jahr), gern außer Haus.
- **Vorteil:** Auch ein Stand von vor Wochen oder Monaten lässt sich zurückholen (etwa wenn eine Beschädigung erst
  spät auffällt) – mit einer überschaubaren Zahl von Medien. ⚠️ Nicht mit der 3-2-1-Regel verwechseln: 3-2-1 regelt
  die **Verteilung** der Kopien, das Generationenprinzip ihre **Aufbewahrungsdauer**.

**Snapshot vs. Backup:** Ein **Snapshot** friert den Zustand eines Datenträgers in Sekunden ein und speichert danach
nur die Änderungen – gut für einen **schnellen Rückgriff** und ein kurzes RPO. Er liegt aber **auf demselben
System**: Defekt, Brand oder Ransomware treffen ihn mit. Ein **Backup** ist eine Kopie auf ein **anderes Medium bzw.
an einen anderen Ort**. Snapshots ergänzen Backups, sie ersetzen sie nicht.

| Sicherungsziel | Stärke | Schwäche |
|---|---|---|
| **Band (Tape)** | günstig je TB, entnehmbar, offline lagerbar | Restore langsamer |
| **NAS** im eigenen Netz | schneller Restore | dauerhaft online → durch Ransomware erreichbar |
| **Cloud** | automatisch außer Haus | Restore hängt an der Internetbandbreite |
| **USB-Festplatte im Wechsel** | einfach offline zu lagern | abhängig vom manuellen Wechsel |

**Eine Strategie für RPO 1 h / RTO 4 h:** wöchentlich Vollsicherung, täglich inkrementell oder differenziell,
zusätzlich **stündliche Snapshots bzw. Inkremente** (Snapshots auch auf ein anderes System übertragen, sonst
gehen sie bei einem Defekt mit verloren); Ziel ein schnell zurückspielbares NAS **plus** eine Offline- bzw.
Offsite-Kopie (3-2-1); Rotation nach Großvater-Vater-Sohn; **Restore-Tests**, die die Wiederherstellungsdauer messen.

### RAID-Systeme (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3. In der AP1 wird RAID nicht geprüft.

**RAID** (Redundant Array of Independent Disks) fasst mehrere Festplatten zu einem **Verbund** zusammen.
Ziel ist **Verfügbarkeit** (eine Platte darf ausfallen) und/oder **Geschwindigkeit**. Grundtechniken:

- **Striping** – die Daten werden blockweise auf mehrere Platten **verteilt** (schneller, aber keine Redundanz).
- **Spiegelung (Mirroring)** – dieselben Daten liegen **identisch** auf zwei Platten.
- **Parität** – aus den Datenblöcken eines Streifens wird per **XOR-Verknüpfung** ein Prüfblock berechnet.
  Fehlt ein Block, ergibt die XOR-Verknüpfung der übrigen Blöcke mit der Parität genau diesen Block
  (Beispiel: 1 ⊕ 0 = 1; fehlt der erste Block, gilt 0 ⊕ 1 = 1).

| Level | Prinzip | Mindestens | Nettokapazität (n Platten gleicher Größe) | Verkraftet sicher |
|---|---|---|---|---|
| **RAID 0** | Striping ohne Redundanz | 2 | n × Kapazität (100 %) | **keinen** Ausfall – fällt eine Platte aus, ist der **ganze Verbund** verloren |
| **RAID 1** | Spiegelung | 2 | Kapazität **einer** Platte (50 %) | einen Ausfall |
| **RAID 5** | Striping mit **verteilter Parität** | 3 | (n − 1) × Kapazität | einen Ausfall |
| **RAID 6** | Striping mit **doppelter** verteilter Parität | 4 | (n − 2) × Kapazität | **zwei** Ausfälle |
| **RAID 10** | Striping über gespiegelte Paare (1 + 0) | 4 | Hälfte des Rohspeichers (50 %) | einen sicher; mit Glück einen **je Spiegelpaar** – fallen beide Platten **eines** Paares aus, sind die Daten verloren |

**Rechenbeispiele:** 4 × 2 TB → RAID 5 = 3 × 2 TB = **6 TB** (75 %), RAID 10 = 8 TB ÷ 2 = **4 TB**, RAID 6 = 2 × 2 TB = **4 TB** (50 %).
6 × 4 TB als RAID 6 = (6 − 2) × 4 TB = **16 TB**. ⚠️ **Ungleiche Platten:** Jede Platte zählt nur mit der Größe der
**kleinsten** – ein RAID 1 aus 2 TB und 4 TB hat **2 TB** netto.

**Welches Level wofür?**
- Viel Speicher, ein Ausfall darf nichts kosten → **RAID 5** (bei vier Platten 75 % nutzbar).
- Zwei Ausfälle sollen verkraftbar sein → **RAID 6** (kostet eine weitere Platte für die zweite Parität).
- Viele Schreibzugriffe (Datenbank) → **RAID 10**: Es muss beim Schreiben **keine Parität** berechnen. RAID 5 muss
  bei jedem Schreiben die Parität lesen und neu berechnen (**Write Penalty**); RAID 10 schreibt nur doppelt, und der
  Rebuild kopiert nur einen Spiegel.
- Nur Geschwindigkeit, Daten unwichtig (Videoschnitt-Zwischenspeicher) → **RAID 0**.

**Betrieb und Ausfall:**
- **degraded** – eine Platte ist ausgefallen, der Verbund arbeitet **ohne Redundanz** weiter. Bei RAID 5 kostet jetzt
  jeder weitere Ausfall alle Daten → Platte **sofort** tauschen.
- **Rebuild** – der Controller berechnet die Daten der ausgefallenen Platte aus **Spiegel oder Parität** und schreibt
  sie auf die Ersatzplatte (nicht aus dem Backup; ein Wechsel des Levels heißt Migration).
- **Hot Spare** – eine zusätzliche, im Betrieb bereitstehende Platte; fällt eine Platte aus, startet der Rebuild
  **automatisch**. Die Zeit ohne Redundanz wird kürzer.
  Die Hot Spare trägt keine Daten und zählt **nicht** zur Nettokapazität; sie ersetzt weder Parität noch Backup.
- ⚠️ **Platten derselben Charge** altern gleich. Der Rebuild liest alle Platten vollständig und belastet sie stark –
  genau dann fällt oft eine zweite aus.
- ⚠️ **Im Zustand degraded gilt:** Platte sofort tauschen, ein aktuelles Backup sicherstellen (fällt eine zweite
  Platte aus, ist bei RAID 5 alles verloren) und die Last während des Rebuilds gering halten. Ein Umwandeln in
  RAID 0 gibt die Redundanz endgültig auf.

**RAID 0+1 und RAID 10 – nicht dasselbe:** Beide kombinieren Striping und Spiegelung (mindestens vier Platten,
50 % netto), aber in **umgekehrter Reihenfolge**.
- **RAID 0+1:** erst zwei **Stripesätze** (RAID 0), dann werden diese **gespiegelt**. Fällt eine Platte aus, ist ihr
  **ganzer Stripesatz** außer Betrieb; jeder weitere Ausfall im anderen Satz kostet alles (bei vier Platten **2 von 3**
  möglichen Fällen). Der Rebuild muss den ganzen Stripesatz neu schreiben.
- **RAID 10 (1+0):** erst **Spiegelpaare** (RAID 1), dann Striping über die Paare. Tödlich ist nur noch der Ausfall
  des **Spiegelpartners** (**1 von 3**), der Rebuild kopiert eine Platte. → **RAID 10 ist robuster** und Praxisstandard.

| | **Hardware-RAID** | **Software-RAID** |
|---|---|---|
| Wer rechnet? | eigener **Controller** mit eigenem Prozessor | das **Betriebssystem** |
| Vorteil | entlastet die Server-CPU, oft mit Pufferspeicher (Cache) und Batterie- oder Flash-Schutz | keine Zusatzhardware |
| Nachteil | Kosten, Bindung an den Controller | belastet die CPU |

⛔ **RAID ist kein Backup.** RAID schützt vor dem **Ausfall einer Platte** – nicht vor versehentlichem Löschen,
Ransomware, Brand oder Diebstahl. Eine gelöschte oder verschlüsselte Datei ist **sofort auf allen Platten** gelöscht
bzw. verschlüsselt. Nur ein Backup hält **ältere Stände** getrennt vor (3-2-1-Regel oben). Gegen Stromausfall hilft
eine **USV**, nicht das RAID.

### Zugangs- vs. Zugriffskontrolle

**Wichtige Unterscheidung:**

| Kontrollart | Frage | Beispiel | Maßnahme |
|---|---|---|---|
| **Zutritt** (physisch) | Wer kommt in Gebäude und Räume? | Eingang, Serverraum | Ausweiskarte, Schlüssel, Pförtner |
| **Zugang** (Authentication) | Wer kommt an das System? | Login am PC | Passwort, PIN, Biometrie, 2FA |
| **Zugriff** (Authorization) | Wer darf welche Daten nutzen? | Dateiberechtigungen, DB-Rollen | ACL (Access Control List: Liste am Ordner, wer was darf), RBAC (Role-Based Access Control: Rechte hängen an Rollen wie „Buchhaltung“, Personen bekommen nur die Rolle) |

**Merksatz:** Zutritt ist die Tür zum Gebäude, Zugang die Anmeldung am System, Zugriff der Schlüssel zum einzelnen Aktenschrank (den Daten)!

⚠️ **Typische Falle:** Kann sich jemand anmelden, aber einen Ordner nicht öffnen, wirkt die **Zugriffs**kontrolle, nicht die Zugangskontrolle.

**Beispiel Dateiserver (Freigabe und NTFS):** Eine Netzfreigabe hat zwei Ebenen: die **Freigabeberechtigung** (wer über das Netz mit welcher Stufe zugreifen darf) und die **NTFS-Berechtigung** (wer darf im Dateisystem was). Beim Zugriff über das Netz gilt die **jeweils restriktivere**. Nach dem Prinzip der minimalen Rechte trägt auch die Freigabeebene nur die tatsächlich benötigte Gruppe ein; **Jeder – Vollzugriff** ist zu weit gefasst, weil der Schutz dann allein an den NTFS-Rechten hängt.

### Verschlüsselungstechniken (Wiederholung + Vertiefung)

- **Symmetrisch:** ein gemeinsamer Schlüssel, z. B. AES-256 (schnell, sicher). Geeignet für große Datenmengen und gespeicherte Daten („in Ruhe“, At-Rest). Problem: Der geheime Schlüssel muss sicher zum Empfänger kommen (Schlüsselaustausch)
- **Asymmetrisch:** Schlüsselpaar aus öffentlichem und privatem Schlüssel, z. B. RSA (langsam), für Schlüsselaustausch und Signaturen. Es löst das Austauschproblem, weil der öffentliche Schlüssel jedem bekannt sein darf. Das BSI empfiehlt für RSA seit 2024 mindestens 3.000 Bit; 2.048 Bit gelten als überholt
- **Hybrid:** TLS mit temporären Sessionkeys (praktischer Standard) – asymmetrisch für Authentifizierung und
  Schlüsselaustausch, symmetrisch (AES) für die Nutzdaten, weil asymmetrische Verfahren für große Datenmengen zu langsam sind
- **Schlüsselaustausch seit TLS 1.3:** Client und Server **berechnen** den Sitzungsschlüssel gemeinsam per **ECDHE** (Elliptic
  Curve Diffie-Hellman Ephemeral); er wird nie übertragen. Daraus folgt **Forward Secrecy (PFS):** Wer später den privaten
  Serverschlüssel stiehlt, kann alte Mitschnitte nicht entschlüsseln. Den früheren RSA-Schlüsseltransport hat TLS 1.3 gestrichen.

⚠️ **Typische Falle: Welcher Schlüssel wofür?** (asymmetrisch)

| Ziel | Absender benutzt | Empfänger benutzt |
|---|---|---|
| **Verschlüsseln** (nur der Empfänger soll lesen) | **öffentlichen** Schlüssel des **Empfängers** | eigenen **privaten** Schlüssel |
| **Signieren** (Herkunft und Unverändertheit belegen) | eigenen **privaten** Schlüssel | **öffentlichen** Schlüssel des **Absenders** |

Der private Schlüssel wird **nie** verschickt.

**Unsichere Protokolle und ihr sicherer Ersatz:** Telnet, HTTP, FTP und POP3 übertragen alles im Klartext – auch Passwörter.

| unsicher | sicherer Ersatz |
|---|---|
| Telnet (Konsole) | **SSH**, Port 22 |
| HTTP | **HTTPS** = HTTP über TLS, Port 443 |
| FTP | **SFTP** (Dateiübertragung über SSH) oder FTPS (FTP über TLS) |
| POP3 / IMAP | **POP3S** (Port 995) / **IMAPS** (Port 993) |

Netzfreigaben gibt man nie ins Internet frei. Außendienst und Homeoffice greifen über ein **VPN** zu (siehe Modul 04, Abschnitt „VPN“).

**Sicherheitsmaßnahme und OSI-Schicht:** VLAN-Trennung und Port-Security → Schicht 2 · Paketfilter → Schicht 3 und 4
(IP-Adresse, Port) · IPsec-VPN → Schicht 3 · TLS → Schicht 6 (Prüfungszuordnung) · Proxy-Firewall → Schicht 7.

### Hashwerte, Zertifikate, digitale Signaturen

| Konzept | Definition | Einsatz | Beispiel |
|---|---|---|---|
| **Hashwert** | Ergebnis einer Einwegfunktion, wie ein Fingerabdruck der Datei: gleiche Eingabe → gleicher Hashwert, schon eine kleine Änderung → völlig anderer Hashwert; nicht umkehrbar | Integritätsprüfung; Passwort-Speicherung nur mit langsamem Verfahren und Salt | SHA-256 (Integrität), bcrypt/scrypt/Argon2 (Passwörter) |
| **Zertifikat** | bestätigt, dass ein öffentlicher Schlüssel zu einer Person oder einem Server gehört; ausgestellt und signiert von einer Zertifizierungsstelle (CA = Certificate Authority) | Webseiten-Authentizität, Vertrauen | SSL/TLS-Zertifikat |
| **Digitale Signatur** | Hash wird mit privatem Schlüssel signiert → Authentizität + Integrität (Nichtabstreitbarkeit; rechtlich der Unterschrift gleichgestellt nur als qualifizierte Signatur nach eIDAS) | E-Mail-Authentizität, Vertragsunterzeichnung | Signierung mit privatem RSA-Schlüssel |

**Digitale Signatur Schritt für Schritt:**
1. Der Absender bildet den Hashwert des Dokuments.
2. Er verschlüsselt den Hashwert mit seinem **privaten** Schlüssel. Das Ergebnis ist die Signatur.
3. Dokument und Signatur gehen zusammen an den Empfänger.
4. Der Empfänger entschlüsselt die Signatur mit dem **öffentlichen** Schlüssel des Absenders und erhält den ursprünglichen Hashwert.
5. Er bildet den Hashwert des Dokuments selbst und vergleicht. Sind beide gleich, ist das Dokument unverändert und stammt vom Absender.

⚠️ **Typische Fallen:**
- Eine Signatur macht den Inhalt **nicht geheim**, dafür braucht es zusätzlich Verschlüsselung.
- Ein **selbstsigniertes Zertifikat** passt nur für Tests. Browser warnen davor, weil keine Zertifizierungsstelle die Identität bestätigt.
- Ein Zertifikat sagt nichts darüber, ob der Server frei von Schadsoftware ist.

### Authentifizierung und Autorisierung

**Authentifizierung** prüft, **wer** jemand ist (z. B. Anmeldung mit Passwort). **Autorisierung** legt danach fest, **was** er darf (z. B. Ordner lesen, aber nicht ändern).

**Authentifizierungs-Faktoren:**
1. **Wissen** (was ich weiß): Passwort, PIN, Geheimfrage. Schwäche: lässt sich erraten oder per Phishing abfangen
2. **Besitz** (was ich habe): Hardware-Token, Smartphone, Smartcard. Schwäche: kann verloren gehen
3. **Biometrie** (was ich bin): Fingerabdruck, Iris-Scan, Gesichtserkennung. Schwäche: lässt sich nach einem Diebstahl nicht zurücksetzen

**Zwei-Faktor-Authentifizierung (2FA):** Kombination von zwei **verschiedenen** Faktoren (z. B. Passwort + Authenticator-App oder Hardware-Token). Der Oberbegriff für zwei oder mehr Faktoren ist MFA.

⚠️ **Typische Falle:** Passwort + PIN ist **keine** Zwei-Faktor-Authentifizierung, denn beides ist Wissen.

**Passwort-Policy bewerten:**
- ✓ Mindestens 12 Zeichen, Passphrasen bevorzugt
- ✓ Keine erzwungenen Wechsel ohne Anlass
- ✓ Sichere Speicherung (gehasht mit Salt, langsames Verfahren)
- ✗ Viele Zeichenarten erzwingen statt Länge (führt zu Mustern wie „Sommer2026!“)
- ✗ Regelmäßiger Wechsel ohne Anlass (das BSI rät davon ab)

### Personal Firewall konfigurieren

Eine **Personal Firewall** (Host-Firewall, z. B. die Windows-Firewall) läuft **auf dem einzelnen Rechner** und schützt nur ihn. Anders als die Netzwerk-Firewall am Übergang zum Internet kennt sie die **Programme**: Ihre Regeln können für eine bestimmte Anwendung gelten.

- **Ein-/Ausgangsregeln definieren:** Welche Anwendung darf nach draußen, welche Verbindung darf herein?
- **Beispiel:** Webbrowser erlaubt, aber P2P-Software (Peer-to-Peer, z. B. Tauschbörsen) blockiert
- **Softwarezugriff auf das Internet sperren:** eine **ausgehende** Regel für das Programm (Programmpfad) mit der Aktion **Blockieren** – das Programm läuft weiter, kommt aber nicht mehr ins Netz. In der Werkseinstellung blockiert die Windows-Firewall eingehende und erlaubt ausgehende Verbindungen; darum braucht das Sperren eine ausgehende Regel.
- **Standardrichtung:** Deny by default (erst zulassen, was nötig ist)
- **Regelreihenfolge:** Ein Firewall-Regelwerk wird **von oben nach unten** geprüft; die **erste passende Regel** entscheidet, spätere werden nicht mehr gelesen. Ein breites Verbot vor einer engen Erlaubnis macht diese wirkungslos – darum stehen spezielle Regeln oben und die Standardregel (alles verbieten) ganz unten. So arbeiten die meisten Netzwerk-Firewalls und Paketfilter, und so rechnen Prüfungsaufgaben mit nummerierten Regeln. ⚠️ **Ausnahme Windows-Firewall:** Dort zählt nicht die Reihenfolge. Eine Blockieren-Regel hat Vorrang vor einer Zulassen-Regel.
- **Netzwerkprofile:** Windows unterscheidet Domäne, Privat und Öffentlich; im öffentlichen WLAN gelten die strengsten Regeln.
- **Zentral statt am Einzelplatz:** Im Unternehmen setzt die IT die Regeln per Gruppenrichtlinie, damit Benutzer sie nicht abschalten oder aufweichen.

**Merksatz:** Die Netzwerk-Firewall schützt das Netz an der Grenze, die Personal Firewall schützt den Rechner – und kennt die Programme.

### Netzwerk-Firewalls und DMZ (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3.

Eine **Netzwerk-Firewall** steht am Übergang zwischen Netzen (z. B. LAN ↔ Internet); über sie läuft der gesamte
Verkehr nach außen. Die Firewall-Arten unterscheiden sich darin, **wie tief** sie ein Paket prüfen:

| Art | prüft | Merkmal |
|---|---|---|
| **Paketfilter** (statisch, zustandslos) | jedes Paket **einzeln** nach IP-Adressen, Protokoll und **Ports** (Schicht 3/4) | schnell und einfach; kennt keine Verbindung – Antwortpakete brauchen eine eigene Regel |
| **Stateful Inspection** (zustandsorientierter Paketfilter) | wie der Paketfilter **plus Verbindungszustand** (Schicht 3/4) | führt eine **Verbindungstabelle**; Antworten auf eine erlaubte, von innen aufgebaute Verbindung lässt sie automatisch durch, unaufgeforderte Pakete von außen nicht |
| **Application-Level-Gateway** (Proxy-Firewall) | den **Inhalt** bis zur **Anwendungsschicht** (Schicht 7), z. B. HTTP | der Proxy baut **eigene** Verbindungen nach außen auf, Client und Server sprechen nie direkt; kann Inhalte filtern, ist aber langsamer |
| **Next-Generation Firewall** (NGFW) | Anwendungen und Inhalte (Deep Packet Inspection) | erkennt Anwendungen unabhängig vom Port, oft mit integriertem IPS (siehe unten) |

Im Netzplan der IHK steht das Firewall-Symbol für eine **Stateful Inspection Firewall** (bis Schicht 4).

Die Firewall arbeitet mit einem **Regelwerk** (Adressen, Ports, Verbindungszustand) und lässt nur ausdrücklich Erlaubtes durch (Deny by Default). ⚠️ **Sie sieht nur Verkehr, der über sie läuft:** Zugriffe zwischen zwei Abteilungen *innerhalb* des LAN laufen nicht über die Firewall am Internetzugang. Dafür trennt man die Abteilungen, z. B. mit VLANs und einer Zugriffsregel (ACL) am Übergang oder mit einer internen Firewall (siehe Modul 03, Abschnitt 3.1, VLAN).

**DMZ (Demilitarisierte Zone):** ein **eigenes Netzsegment** zwischen Internet und LAN für Server, die **aus dem
Internet erreichbar** sein müssen – Webserver, Mailserver, Shop. Wird ein solcher Server übernommen, steht der Angreifer
in der DMZ, **nicht im internen LAN**. Aufbau: **zwei Firewalls** (Internet → äußere Firewall → DMZ → innere Firewall →
LAN) oder **eine Firewall mit drei Schnittstellen** (Internet, DMZ, LAN). Typische Regeln:
- Internet → DMZ: nur die nötigen Dienste (z. B. TCP 443 zum Webserver, 25 zum Mailserver)
- Internet → LAN: **gesperrt**
- DMZ → LAN: gesperrt bis auf eng begrenzte Ausnahmen (z. B. Webserver → Datenbank auf genau einem Port)
- LAN → DMZ und LAN → Internet: nach Bedarf erlaubt

Interne Server (Dateiserver, Datenbank mit Kundendaten, Domänencontroller) gehören **nicht** in die DMZ.

**Merksatz:** Je tiefer die Firewall prüft, desto mehr erkennt sie – und desto langsamer ist sie. Was von außen
erreichbar sein muss, steht in der DMZ, nie im LAN.

### Angriffserkennung: IDS und IPS (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3.

Eine Firewall entscheidet nach **Regeln** (Adresse, Port), ob eine Verbindung erlaubt ist. Ein Angriff, der über
eine **erlaubte** Verbindung kommt (z. B. Port 443 zum Webserver), läuft durch. Dafür gibt es die Angriffserkennung – bei HTTPS sieht sie den Inhalt
allerdings nur mit **TLS-Inspection** (siehe ⚠️ Verschlüsselung unten):

| | **IDS** – Intrusion Detection System | **IPS** – Intrusion Prevention System |
|---|---|---|
| Aufgabe | erkennt Angriffe und **meldet** sie (Alarm) | erkennt Angriffe und **blockiert** sie (verwirft Pakete, unterbricht Verbindungen) |
| Lage | **passiv** – bekommt eine **Kopie** des Verkehrs über einen **Spiegelport** (Port Mirroring, SPAN) des Switches oder einen TAP | **inline** – liegt direkt im Datenstrom |
| Folge | bremst nichts, ein Ausfall unterbricht nichts; ein Fehlalarm stört den Betrieb nicht | jedes Paket läuft hindurch; ein **Fehlalarm kann legitime Verbindungen blockieren** |

**Bauformen:**
- **NIDS** (netzwerkbasiert) – beobachtet den Verkehr eines ganzen **Netzsegments**, z. B. am Spiegelport.
- **HIDS** (hostbasiert) – läuft als Software **auf einem Rechner** und wertet Logdateien, Prozesse und Dateien aus.
  Typisch ist die **Integritätsprüfung**: Das HIDS speichert **Prüfsummen (Hashes)** wichtiger Systemdateien und meldet,
  wenn sich eine Datei unerwartet ändert.

**Platzierung im Netzplan:** Ein NIDS sieht nur den Verkehr des Segments, an dem es hängt.
- **Hinter der Firewall** (im LAN bzw. in der DMZ): sieht nur, was die Firewall **durchgelassen** hat – also genau die
  Angriffe, die über erlaubte Verbindungen kommen; wenige, aussagekräftige Alarme. Üblicher Platz.
- **Vor der Firewall** (Richtung Internet): sieht **alle** Angriffsversuche, auch die, die die Firewall ohnehin
  abweist – viele Alarme ohne Handlungsbedarf.
- **In der DMZ:** überwacht die aus dem Internet erreichbaren Server, das häufigste Angriffsziel.
- Ein **IPS** steht **inline** zwischen Firewall und zu schützendem Netz; ein **HIDS** läuft auf dem einzelnen Server.

**Erkennungsmethoden** (beide Bauformen können beide nutzen):
- **Signaturbasiert** – vergleicht mit **Mustern bekannter Angriffe**; wenige Fehlalarme, braucht **regelmäßige Updates**,
  ist blind für Neues.
- **Anomaliebasiert** – lernt zuerst das **normale Verhalten** und meldet Abweichungen; erkennt auch neue Angriffe
  (Zero-Day), neigt aber zu mehr Fehlalarmen.

**Fehlalarme:** **False Positive** = Alarm, obwohl der Verkehr harmlos war. **False Negative** = ein echter Angriff wird
übersehen – der gefährlichere Fehler. Blockiert ein IPS nach einem Signatur-Update legitimen Verkehr, wird der Fall
**geprüft** und eine **gezielte Ausnahme** angelegt – nicht das IPS abgeschaltet oder auf Updates verzichtet.

**Typisches Muster:** Viele Verbindungsversuche auf **viele verschiedene Ports** von **einer** Adresse = **Portscan**
(Suche nach offenen Diensten, oft Vorbereitung eines Angriffs).

⚠️ **Verschlüsselung:** Bei HTTPS ist der Inhalt per **TLS** verschlüsselt. Ein NIDS sieht nur Verbindungsdaten
(Adressen, Ports, Zeitpunkte) – außer der Verkehr wird an einer Stelle entschlüsselt (**TLS-Inspection**) oder ein HIDS
prüft auf dem Server.

**Next-Generation Firewall (NGFW):** prüft nicht nur Adressen und Ports wie ein einfacher **Paketfilter**, sondern
erkennt **Anwendungen** und Inhalte (Deep Packet Inspection) und bringt oft ein **integriertes IPS** mit.

**Reaktion auf einen Alarm:** (1) Alarm prüfen – echter Angriff oder Fehlalarm? (2) betroffenes System eingrenzen,
z. B. vom Netz trennen (3) Ursache und Ausmaß analysieren, Spuren sichern – das System dafür eingeschaltet lassen, denn Ausschalten vernichtet
flüchtige Spuren im Arbeitsspeicher (RAM) (4) Schwachstelle beheben, System bereinigen
(5) Vorfall dokumentieren, Regeln anpassen.

| System | Hauptaufgabe |
|---|---|
| Firewall | erlaubt oder sperrt Verbindungen nach Regeln |
| IDS | erkennt Angriffe und meldet sie |
| IPS | erkennt Angriffe und blockiert sie im Datenstrom |
| Virenscanner | findet Schadsoftware in Dateien auf dem Rechner |

**Merksatz:** IDS und IPS **ergänzen** Firewall und Virenschutz, sie ersetzen sie nicht.

---

## Typische IHK-Aufgabenstellungen

1. **Schutzbedarfsanalyse für ein konkretes Szenario durchführen** (Tabelle ausfüllen, Begründungen geben)
2. **Unterschied zwischen Anonymisierung und Pseudonymisierung erklären** und DSGVO-Konsequenzen benennen
3. **Backup-Verfahren vergleichen** (Speicherbedarf, Wiederherstellung, Wochenplan berechnen)
4. **Sicherheitsmaßnahmen für einen Arbeitsplatz mit sensiblen Daten empfehlen** (technisch und organisatorisch)
5. **BSI IT-Grundschutz-Bausteine einem Szenario zuordnen** und Maßnahmen ableiten
6. **Social-Engineering-Angriffe unterscheiden und Gegenmaßnahmen ableiten** (Phishing, Spear-Phishing, CEO-Fraud, Pretexting, Baiting, Tailgating)
7. **Drei Erkennungsmerkmale einer Phishing-Mail nennen und begründen**, warum sie ein Warnsignal sind

---

## Selbsttest

**Frage 1:** Definieren Sie die CIA-Schutzziele und geben Sie je ein praktisches Beispiel aus Ihrem Arbeitsalltag.

<details>
<summary>Lösung anzeigen</summary>

- **Verfügbarkeit:** System ist verfügbar, wenn es angefordert wird (z. B. Webserver erreichbar). Maßnahme: Redundante Server, Backups.
- **Vertraulichkeit:** Nur Berechtigte können Daten einsehen (z. B. Gehälter). Maßnahme: Verschlüsselung, Zugriffskontrolle.
- **Integrität:** Daten sind unverfälscht (z. B. Rechnungsbetrag nicht manipuliert). Maßnahme: Hashwerte, digitale Signaturen.

</details>

**Frage 2:** Welcher Unterschied besteht zwischen einem IT-Sicherheitsbeauftragten und einem Datenschutzbeauftragten? Ist der DSB eine gesetzliche Pflicht?

<details>
<summary>Lösung anzeigen</summary>

- **IT-Sicherheitsbeauftragter:** Generelle Informationssicherheit (Schutzziele, Richtlinien), i. d. R. freiwillig.
- **Datenschutzbeauftragter:** Speziell personenbezogene Daten, DSGVO/BDSG-Compliance.
- **Pflicht:** Nicht für jeden Betrieb, sondern unter Bedingungen — nach § 38 BDSG i. d. R. ab 20 Personen, die ständig mit automatisierter Verarbeitung personenbezogener Daten beschäftigt sind; unabhängig davon nach Art. 37 DSGVO u. a. bei umfangreicher Verarbeitung besonderer Datenkategorien.

</details>

**Frage 3:** Sie sichern täglich 50 GB neue Daten. Welches Backup-Verfahren würden Sie für eine Wochenplanung empfehlen und warum?

<details>
<summary>Lösung anzeigen</summary>

Beide Varianten durchrechnen (Vollsicherung Mo: 500 GB Datenbestand, danach täglich 50 GB Änderungen):

**Differenziell** (sichert immer alles seit Mo — wächst täglich):
- Di 50, Mi 100, Do 150, Fr 200, Sa 250, So 300 GB → Summe Di–So: 1.050 GB (+ 500 GB Voll = 1.550 GB)
- Wiederherstellung: Voll + letzte differenzielle Sicherung (nur 2 Sätze) → einfach und schnell

**Inkrementell** (sichert nur seit der letzten Sicherung — konstant):
- Di–So: je 50 GB → Summe 300 GB (+ 500 GB Voll = 800 GB)
- Wiederherstellung: Voll + alle 6 inkrementellen Sätze in richtiger Reihenfolge → aufwendiger, fehleranfälliger

**Empfehlung:** Bei knappem Speicher inkrementell, bei Priorität auf schneller/einfacher Wiederherstellung differenziell. In der IHK-Prüfung: Rechenweg und Begründung zeigen!

</details>

**Frage 4:** Erklären Sie die 3-2-1-Backup-Regel und nennen Sie konkrete Medien für ein mittelständisches Unternehmen.

<details>
<summary>Lösung anzeigen</summary>

**3-2-1-Regel:**
- **3 Kopien:** Original + 2 Backups (Original + Backup1 vor Ort + Backup2 offsite)
- **2 Medientypen:** z. B. Festplatte (NAS) + Tape oder Cloud
- **1 Kopie offsite:** Schutz vor Brand, Wasserschaden, Diebstahl

**Beispiel für Mittelstand:**
- Backup1: NAS im Serverraum (täglich)
- Backup2: externe Festplatte oder Band, vom Netz getrennt und außer Haus gelagert (wöchentlich)
- Zusätzlich möglich, Backup3: Cloud-Speicher oder externes Rechenzentrum (monatlich)

</details>

**Frage 5:** Unterscheiden Sie Zugangs- und Zugriffskontrolle an einem Beispiel aus einem Unternehmen.

<details>
<summary>Lösung anzeigen</summary>

- **Zugang:** Wer kommt an das System? → Login mit Benutzername und Passwort. (Ins Gebäude zu kommen, z. B. mit Ausweiskarte, ist **Zutritt**.)
- **Zugriff:** Wer darf welche Daten sehen? → Dateirechte: Max (Entwickler) hat Zugriff auf Quellcode, Maria (HR) nicht.
- **Praxis:** Max kann sich am PC anmelden (Zugang), aber nicht die Personaldatenbank öffnen (Zugriff blockiert).

</details>

---

**Frage 6:** Eine Mitarbeiterin erhält eine E-Mail: „Ihr Konto wird in 24 Stunden gesperrt. Klicken Sie hier und bestätigen Sie Ihr Passwort." Um welchen Angriff handelt es sich, woran erkennt man ihn, und wie muss sie reagieren?

<details>
<summary>Lösung anzeigen</summary>

**Angriff:** **Phishing** — eine Form des Social Engineering. (Wäre die Mail mit Namen, Abteilung und einem echten Vorgang personalisiert, wäre es **Spear-Phishing**.)

**Erkennungsmerkmale:** künstlicher **Zeitdruck** („24 Stunden"), Aufforderung zur **Passworteingabe** über einen Link — kein seriöser Anbieter fragt so nach Zugangsdaten —, dazu meist eine **abweichende Absenderadresse** und eine **unpersönliche Anrede**.

**Reaktion:** nicht klicken, nicht antworten, keine Daten eingeben. **Über einen bekannten zweiten Kanal rückfragen** (Telefonnummer aus dem Vertrag, nicht aus der Mail) und die Mail **an die IT bzw. den IT-Sicherheitsbeauftragten melden** — auch dann, wenn nichts passiert ist. Falls doch geklickt wurde: **sofort melden und das Passwort ändern.**

</details>

## Zusammenfassung & Lernhilfen

**Eselsbrücken:**
- **CIA:** Vertraulichkeit (C), Integrität (I), Verfügbarkeit (A) — drei Säulen, auf keine kann man verzichten!
- **TOM:** Technische + Organisatorische Maßnahmen = Doppelschlag gegen Risiken
- **Zutritt, Zugang, Zugriff:** Zutritt = Tür zum Gebäude, Zugang = Anmeldung am System, Zugriff = Akte (Was darf?).
- **Anonymisierung:** Weg für immer; Pseudonymisierung: Wiederherstellbar mit Schlüssel.
- **3-2-1:** Drei Kopien, zwei Medien, eine offsite.

**Empfohlene Vertiefung:**
- BSI IT-Grundschutz-Kompendium (bsi.bund.de)
- DSGVO Art. 32, 37 (technische/organisatorische Maßnahmen, DSB-Pflichten)
- ISO 27001 Übersicht (Struktur ISMS)
`,"07":`# Modul 07 – Leistungserbringung und Auftragsabschluss

## Überblick
Dieses Modul behandelt die Erbringung von Leistungen gemäß Vertrag und den ordnungsgemäßen Auftragsabschluss. Es umfasst die rechtlichen Grundlagen (Vertragsarten, Vertragsstörungen), die Abstimmung mit Unternehmenszielen und der Aufbauorganisation, die Begleitung von Veränderungsprozessen, die Dokumentation der Leistungsübergabe und die abschließende Bewertung. Relevant für Lernfelder 2, 3, 6, 7 der Ausbildung zum Fachinformatiker Systemintegration.

**Inhaltsverzeichnis:**
- 7.1 Vertragsarten, Vertragsbestandteile und Vertragsstörungen
- 7.2 Zielsetzungen des Unternehmens und Leitbild
- 7.3 Umsetzungsvarianten der Leistungserbringung
- 7.4 Leistungserbringung und Aufbauorganisation
- 7.5 Veränderungsprozesse begleiten
- 7.6 Leistungsübergabe und Einweisungen planen
- 7.7 Leistungserbringung bewerten und dokumentieren

---

## 7.1 Vertragsarten, Vertragsbestandteile und Vertragsstörungen kennen und unterscheiden

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Wissen und Verständnis. Essenziell für die rechtliche Abwicklung von IT-Projekten und die Differenzierung von Haftungsumfang und Leistungspflichten.

### Vertragsarten im IT-Kontext

**Kaufvertrag**  
Kauf einer Ware (z. B. Server, Laptop). Der Verkäufer übergibt die Ware und verschafft dem Käufer das Eigentum daran, der Käufer zahlt den Preis (§ 433 BGB). Gewährleistung: 2 Jahre.

**Mietvertrag**  
Überlassung einer Sache zur Nutzung gegen Miete, Eigentum bleibt beim Vermieter. Beispiel: Miete einer Serverinfrastruktur im Rechenzentrum (aber ohne Service = reines Hosting). Geht die Mietsache während der Mietzeit ohne Schuld des Mieters kaputt, muss der **Vermieter** sie instand setzen (§ 535 BGB).

**Leasing**  
Nutzung auf Zeit gegen eine Rate, das Eigentum bleibt beim Leasinggeber. Wer Wartung, Versicherung und die Gefahr des Untergangs trägt, hängt von der Vertragsart ab – genau daran wird in der Prüfung unterschieden:
- **Operating-Leasing:** kurze Laufzeit, meist kündbar. Wartung, Versicherung und Restwertrisiko (das Risiko, dass das Gerät am Ende weniger wert ist als gedacht) bleiben beim **Leasinggeber**. Das ist das „Gesamtpaket mit Service". Beispiel: 20 Arbeitsplatzcomputer inklusive Wartung und Austausch defekter Geräte.
- **Finanzierungsleasing:** lange Grundmietzeit (fest vereinbarte Mindestlaufzeit), in dieser Zeit unkündbar, oft mit Kaufoption am Ende (Recht, das Gerät zu kaufen). Instandhaltung, Versicherung und Sachgefahr trägt der **Leasingnehmer**. Das ist der in der Praxis häufigere Fall.

Unterschied zur Miete: Beim Mietvertrag muss der Vermieter die Sache während der ganzen Mietzeit in vertragsgemäßem Zustand erhalten (§ 535 BGB). Beim Finanzierungsleasing ist genau diese Pflicht auf den Leasingnehmer abgewälzt – deshalb ist Leasing keine schlichte „Miete mit Service".

**Lizenzvertrag**  
Einräumung von Nutzungsrechten an Software oder immateriellen Gütern. Beispiel: Microsoft 365-Lizenz, Adobe CC. Eigentum bleibt beim Lizenzgeber.

**Servicevertrag mit SLA (Service Level Agreement)**  
Vereinbarung über Dienstleistungen mit messbaren Kennzahlen. Typische Größen:
- Verfügbarkeit: z. B. 99,9 % (Netzwerk sollte mindestens 99,9 % der Zeit erreichbar sein)
  **Erlaubte Ausfallzeit = Gesamtzeit × (1 − Verfügbarkeit).** Beispiel: 99,0 % im Monat mit 31 Tagen → 31 × 24 h = 744 h; 744 h × 1 % = **7,44 h**; 99,9 % im Monat mit 30 Tagen → 30 × 24 h = 720 h; 720 h × 0,1 % = 0,72 h = **43,2 Minuten**. Je mehr Neunen, desto kürzer die erlaubte Ausfallzeit.

  **Rückwärts gerechnet – wurde das SLA eingehalten?** Erreichte Verfügbarkeit = (Gesamtzeit − Ausfallzeit) ÷ Gesamtzeit × 100 %. Beispiel: 30 Tage, 2 h Ausfall → (720 h − 2 h) ÷ 720 h × 100 % = **99,72 %**. Zugesagt waren 99,9 %, also 43,2 Minuten; 120 Minuten − 43,2 Minuten = **76,8 Minuten zu viel**.

  ⚠️ **Typische Falle:** Mit dem Monat aus der Aufgabe rechnen (30 oder 31 Tage) und auf die Einheit achten (Stunden oder Minuten). Angekündigte Wartung zählt nur dann nicht als Ausfall, wenn der Vertrag das so sagt.
- Reaktionszeit: z. B. "Critical Issues innerhalb von 1 Stunde beantwortet" (= **Beginn der Bearbeitung**)
- Lösungszeit (MTTR – **Mean Time to Resolution**): z. B. 4 Stunden bei Standard-Tickets. Gleichbedeutend spricht man von **Wiederherstellungszeit**: bis der **Betrieb wieder verfügbar** ist (nicht bis zum Beginn der Bearbeitung).
  ⚠️ Dieselbe Abkürzung wird auch als *Mean Time To Repair* (reine Instandsetzungszeit)
  aufgelöst. *Mean* heißt Mittelwert: MTTR ist genau genommen der Durchschnitt über viele Störungen. **Im SLA ist die Lösungszeit gemeint** — die Zeit, bis der Kunde wieder arbeiten
  kann, nicht die Zeit am Schraubenzieher.
- **RTO** (Recovery Time Objective: Wie lange darf der Wiederanlauf höchstens dauern?) und **RPO** (Recovery Point Objective: Wie viel Datenverlust ist höchstens erlaubt, in Zeit gemessen?), siehe Modul 06, 6.4, werden ebenfalls als typische SLA-Kennzahlen vereinbart.
- Servicezeiten und Wartungsfenster: wann die zugesicherten Werte überhaupt gelten
  (z. B. Mo–Fr 8–18 Uhr) und wann geplant gewartet werden darf.
- **Pönale (Vertrags- oder Konventionalstrafe, in SLAs oft als Service-Credits ausgestaltet):** die im Vertrag vereinbarte Folge, wenn ein
  zugesicherter Wert nicht eingehalten wird — meist eine Gutschrift oder Minderung, gestaffelt
  nach dem Ausmaß der Unterschreitung.
  ⚠️ **Eine Pönale muss ausdrücklich vereinbart sein**; sie entsteht nicht von selbst aus einer
  Verfügbarkeitszusage. Und sie **ersetzt die Vertragsart nicht**: ob Erfolg (Werkvertrag) oder
  Tätigwerden (Dienstvertrag) geschuldet ist, entscheidet weiter der Vertrag — das SLA
  konkretisiert nur die messbare Servicegüte.

**Werkvertrag vs. Dienstvertrag (WICHTIGSTE Unterscheidung!)**

| Kriterium | Werkvertrag | Dienstvertrag |
|-----------|-------------|---------------|
| **Leistungspflicht** | Erfolg geschuldet | Tätigkeit/Bemühen geschuldet |
| **Haftung** | Unternehmer haftet für das vereinbarte Ergebnis | Dienstleister haftet nicht für Erfolg, muss aber sorgfältig arbeiten |
| **Beispiel (IT)** | Implementierung eines Netzwerks; Entwicklung einer Software; Datenmigration mit Abnahme | Beratungsstunden; Administrator-Support nach Stundensatz; Ticketbearbeitung |
| **Gewährleistung** | in der Regel 2 Jahre ab Abnahme (§ 634a BGB) | Keine Gewährleistung wie beim Kaufvertrag |
| **Abnahme** | Ja (§ 640 BGB) → Gefahrenübergang, Vergütung fällig, Gewährleistung beginnt | Nicht vorgesehen |

⚠️ **Typische Falle: Die Art der Bezahlung entscheidet nicht.** Fragen Sie immer: *Was ist versprochen?* Ist ein fertiges Ergebnis versprochen, ist es ein Werkvertrag, auch bei Abrechnung nach Stunden. Ist nur das Tätigwerden versprochen, ist es ein Dienstvertrag, auch bei einem festen Monatsbetrag.

⚠️ **„Servicevertrag" ist keine eigene Vertragsart im BGB.** Laufender Betrieb und Support sind meist ein Dienstvertrag. Verspricht der Vertrag ein Ergebnis, kann es auch ein Werkvertrag sein; werden Server zur Nutzung überlassen, steckt ein Mietvertrag darin.

### Vertragsbestandteile

1. **Leistungsbeschreibung:** Genaue Definition von Umfang, Qualität, technischen Anforderungen. Beispiel: "Installation von Windows Server 2022 auf 5 Servern, Konfiguration von Active Directory"
2. **Termine:** Fixtermin oder Lieferfrist. Beispiel: "Abschluss spätestens 30.11. des laufenden Jahres"
3. **Entgelte:** Festpreis oder Stundensatz. Beispiel: "Pauschalpreis 5.000 EUR" oder "80 EUR/h"
4. **Sanktionen/Konventionalstrafen:** Strafen bei Verzug oder Nichterfüllung. Beispiel: "Bei Verzug 100 EUR pro Tag, max. 10 % der Auftragssumme". Nimmt der Auftraggeber die verspätete Leistung an, muss er sich die Strafe dabei **vorbehalten**, sonst kann er sie nicht mehr verlangen (§ 341 Abs. 3 BGB)

**Konventionalstrafe berechnen – drei Schritte.** Beispiel: Auftragswert 50.000 EUR, 0,4 % je Werktag Verzug, höchstens 5 % der Auftragssumme, 15 Werktage Verzug.
1. Strafe ohne Grenze: 50.000 EUR × 0,4 % = 200 EUR je Werktag; 200 EUR × 15 = **3.000 EUR**
2. Obergrenze (Deckel): 50.000 EUR × 5 % = **2.500 EUR**
3. Der **kleinere** Betrag ist fällig: **2.500 EUR**

⚠️ **Typische Falle:** Schritt 2 wird vergessen. Der Deckel greift aber nur, wenn die errechnete Strafe höher ist: Bei 10 Werktagen sind es 2.000 EUR, also werden 2.000 EUR fällig.

### Vertragsstörungen

**Nicht-Leistung (Leistung nicht erbracht)**  
Der Schuldner erfüllt die Leistungspflicht überhaupt nicht. Beispiel: Der bestellte Server wird gar nicht geliefert.

**Schlechtleistung (mangelhafte Qualität)**  
Leistung wird erbracht, entspricht aber nicht den Anforderungen. Beispiel: Das Netzwerk ist installiert, erreicht aber statt der zugesagten 99,5 % nur 95 % Verfügbarkeit.

**Verzug**
- **Lieferverzug:** Ware/Leistung kommt zu spät an.
- **Zahlungsverzug:** Kunde zahlt nicht pünktlich.
- **Annahmeverzug:** Der Besteller nimmt die ordnungsgemäß angebotene Leistung nicht an, z. B. weil zum vereinbarten Termin niemand da ist.

**Ab wann liegt Liefer- oder Zahlungsverzug vor?** Die Leistung muss fällig sein, und in der Regel braucht es eine **Mahnung**. Wer für die Verspätung nichts kann, ist nicht in Verzug. Keine Mahnung ist nötig, wenn der Termin nach dem Kalender feststeht (z. B. „Lieferung am 15. März"). Bei Rechnungen tritt der Verzug auch ohne Mahnung spätestens **30 Tage** nach Fälligkeit und Zugang der Rechnung ein; gegenüber Verbrauchern nur, wenn die Rechnung darauf hinweist (§ 286 BGB).

**Rechte bei Lieferverzug:** Nachfrist zur Leistung setzen → bei Fristablauf **Rücktritt**; **Schadensersatz** bei Verschulden; eine vereinbarte **Konventionalstrafe** (z. B. je Woche, meist mit Deckel). **Nacherfüllung ist ein Mängelrecht, kein Verzugsrecht.**

**Rechte des Käufers bei mangelhafter Leistung (Mängelrechte, Kurzform):**
- **Zuerst:** Nacherfüllung (Nachbesserung = reparieren, oder Ersatzlieferung = neu liefern)
- **Erst danach:** Minderung (Preis herabsetzen), Rücktritt vom Vertrag (Vertrag rückgängig machen) oder Schadensersatz statt der Leistung

**Wer wählt zwischen Reparatur und Ersatz?** Beim Kauf der Käufer (§ 439 BGB), beim Werkvertrag der Auftragnehmer (§ 635 BGB). Beim Werkvertrag gibt es zusätzlich die **Selbstvornahme** (§ 637 BGB): Ist die Frist zur Nacherfüllung erfolglos abgelaufen, darf der Auftraggeber den Mangel selbst beheben oder beheben lassen und die Kosten verlangen.

⚠️ **Typische Falle:** Die Rechnung sofort selbst um einen geschätzten Betrag zu kürzen, ist kein zulässiger Weg. Erst Frist setzen, dann mindern. Etwas anderes ist es, bei einem Mangel einen angemessenen Teil vorläufig **zurückzuhalten**, bis er behoben ist (siehe 7.6).

### Gewährleistung, Garantie und die Mängelrüge

**Gewährleistung und Garantie sind nicht dasselbe** — die Verwechslung ist eine Standardfrage:

| | **Gewährleistung** | **Garantie** |
|---|---|---|
| **Grundlage** | **gesetzlich** vorgeschrieben (BGB), gilt automatisch | **freiwillige** Zusage des Herstellers oder Verkäufers |
| **Umfang** | gesetzlich festgelegt | frei bestimmbar, geht über die Gewährleistung hinaus |
| **Wer haftet** | beim Kauf der Verkäufer, beim Werkvertrag der Unternehmer (Auftragnehmer) | wer die Garantie gibt — oft der Hersteller |

⚠️ **Merksatz: Gewährleistung muss, Garantie kann.** Eine Garantie ersetzt die Gewährleistung
nicht, sie kommt obendrauf.

**Fristen:** Die Gewährleistung beginnt beim Werkvertrag mit der **Abnahme**, beim Kauf mit der **Ablieferung** der Ware (Werkvertrag: § 634a Abs. 2 BGB, Kauf: § 438 Abs. 2 BGB), und beträgt typischerweise
**zwei Jahre**. Nach Ablauf dieser Frist sind Mängelansprüche **verjährt** — der Auftraggeber
kann sie dann nicht mehr durchsetzen, wenn sich die Gegenseite auf die Verjährung beruft, auch wenn der Mangel echt ist.

**Neu für Kaufverträge ab dem 31.07.2026 (Recht auf Reparatur):** Kauft ein **Verbraucher** bei einem Unternehmer und wird die mangelhafte Ware
**repariert** statt ersetzt, verlängert sich die Frist einmalig um **12 Monate** (§ 475e BGB). Für Käufe zwischen zwei Unternehmen gilt das nicht. Die Grundregel bleibt: zwei Jahre.

**Die Mängelrüge nach § 377 HGB — nur beim beidseitigen Handelskauf**

Eine **Mängelrüge** ist die Mitteilung an den Verkäufer, welcher Mangel vorliegt. **Unverzüglich** heißt: ohne schuldhaftes Zögern. Kaufen zwei Kaufleute voneinander, gilt eine verschärfte Pflicht:

1. **Ware unverzüglich nach Eingang untersuchen**
2. **Erkennbare Mängel unverzüglich rügen**
3. **Nacherfüllung verlangen** — Nachbesserung oder Ersatzlieferung
4. **Angemessene Frist** zur Nacherfüllung setzen
5. **Erst nach erfolglosem Fristablauf:** Rücktritt, Minderung oder Schadensersatz

**Versteckte Mängel** zeigen sich erst später. Sie sind unverzüglich nach der **Entdeckung** zu rügen (§ 377 Abs. 3 HGB).

⛔⛔ **Wird die Rüge versäumt, gilt die Ware als genehmigt — die Gewährleistungsrechte
für diesen Mangel sind verloren** (außer der Verkäufer hat ihn arglistig verschwiegen). Das ist die härteste Rechtsfolge in diesem Modul und der Kern jeder
Prüfungsaufgabe dazu.

⚠️ **Die Rangfolge ist nicht wählbar:** Nacherfüllung kommt zuerst. Rücktritt, Minderung
und Schadensersatz statt der Leistung sind in der Regel erst möglich, wenn die Nachfrist erfolglos verstrichen ist. Wer sofort
zurücktritt, hat dazu meist kein Recht. Ausnahme: Die Frist ist entbehrlich, z. B. wenn der Verkäufer die Nacherfüllung endgültig verweigert.

⚠️ **Rücktritt nur bei erheblichem Mangel** (§ 323 Abs. 5 BGB): Bei einem geringfügigen Mangel ist der
Rücktritt ausgeschlossen, Minderung und Schadensersatz bleiben. **Schadensersatz setzt Verschulden
voraus** (§ 280 Abs. 1 BGB) – Nacherfüllung, Minderung und Rücktritt nicht.

### Übersichtstabelle aller Vertragsarten

| Vertragsart | Leistungsgegenstand | IT-Beispiel | Gewährleistung |
|------------|-------------------|-----------|----------------|
| Kaufvertrag | Ware | 10 × Notebook | 2 Jahre |
| Mietvertrag | Nutzung einer Sache | Rechenzentrum-Platz | Vermieter hält die Sache während der Mietzeit instand (§ 535 BGB) |
| Leasing | Nutzung auf Zeit gegen Rate | 20 × PCs; Wartung beim Geber (Operating) oder beim Nehmer (Finanzierung) | Nach Vertrag |
| Lizenzvertrag | Nutzungsrecht | Microsoft 365 | Nach Lizenzgeber |
| Servicevertrag (SLA) | Dienstleistung mit Kennzahlen | 24/7-Helpdesk, 99,9 % Verfügbarkeit | Nach SLA |
| Werkvertrag | Erfolg/Werk | Netzwerk-Installation komplett | in der Regel 2 Jahre ab Abnahme |
| Dienstvertrag | Tätigkeit | Admin-Support, 40 h/Monat | Nach Vereinbarung |

### Praxisnahe Beispiele

**Beispiel 1: Werkvertrag**  
Ein Unternehmen beauftragt eine IT-Firma mit der kompletten Umstellung eines Standortes von Windows 7 auf Windows 11. Zielleistung ist klar definiert: 100 Arbeitsplätze mit funktionierendem Windows 11, aktuellem Office, Netzwerkanbindung. Der IT-Dienstleister haftet für die Fertigstellung. Mit der Abnahme geht die Gefahr auf den Auftraggeber über, und die Gewährleistungsfrist beginnt.

**Beispiel 2: Dienstvertrag**  
Ein Unternehmen beschäftigt einen freiberuflichen IT-Consultant für 20 Stunden pro Monat zur Beratung bei Infrastruktur-Entscheidungen. Der Consultant schuldet keinen konkreten Erfolg, sondern die Durchführung der Beratung. Er muss sorgfältig beraten, ein bestimmtes Ergebnis ist nicht zugesagt.

### Typische IHK-Aufgabenstellungen

- Unterscheiden Sie: Ein Unternehmen kauft Server (welcher Vertragstyp?) vs. mietet Serverplatz mit Support (welcher Vertragstyp?).
- Sie sollen einen Werkvertrag für die Migration von 500 Benutzer-Daten aufsetzen. Welche Vertragsbestandteile sind mindestens erforderlich?
- Ein Softwareentwickler schuldete "Erfolg" einer Entwicklung – ist dies ein Werk- oder Dienstvertrag?
- Was bedeutet "Lieferverzug" und welche Rechte hat der Käufer?

### Merksätze / Eselsbrücken

- **Werkvertrag = Werk/Erfolg geschuldet** → Dienstleister haftet für die fertige Lösung.
- **Dienstvertrag = Dienst/Bemühen geschuldet** → Dienstleister haftet nur für Durchführung, nicht für Erfolg.
- **SLA = messbar** → Service Level Agreements müssen konkrete Zahlen (z. B. 99,9 %) enthalten.
- **Abnahme beim Werkvertrag** → Mit ihr beginnt die Gewährleistungszeit, und die Vergütung wird fällig. Die Unterschrift unter dem Protokoll beweist sie, nötig ist sie nicht (siehe 7.6).

### Selbsttest

<details>
<summary>Frage 1: Wer schuldet Erfolg – der Werkvertrag oder der Dienstvertrag?</summary>
Der Werkvertrag schuldet Erfolg. Der Dienstleister muss das Werk fertig abliefern (z. B. Netzwerk komplett installiert). Beim Dienstvertrag schuldet der Dienstleister nur die Tätigkeit, nicht den Erfolg.
</details>

<details>
<summary>Frage 2: Nennen Sie drei Bestandteile eines IT-Servicevertrags mit SLA.</summary>
- Verfügbarkeit (z. B. 99,9 %)
- Reaktionszeit (z. B. 1 Stunde für kritische Tickets)
- Lösezeit/MTTR (z. B. 4 Stunden für Standard-Tickets)
</details>

<details>
<summary>Frage 3: Welcher Unterschied besteht zwischen Leasing und Miete?</summary>
Beides ist Nutzung auf Zeit ohne Eigentumserwerb. Bei der Miete muss der Vermieter die Sache instand halten (§ 535 BGB). Beim Leasing hängt das von der Vertragsart ab: beim Operating-Leasing trägt der Leasinggeber Wartung und Versicherung, beim Finanzierungsleasing der Leasingnehmer.
</details>

<details>
<summary>Frage 4: Was ist die Folge einer mangelhaften Lieferung?</summary>
Es liegt eine Schlechtleistung vor. Der Käufer verlangt zuerst Nacherfüllung mit angemessener Frist. Bleibt sie erfolglos, kann er mindern, bei einem erheblichen Mangel zurücktreten oder bei Verschulden Schadensersatz verlangen.
</details>

<details>
<summary>Frage 5: Ein Unternehmen beauftragt einen Consultant mit strategischer Beratung zum Umstieg auf Cloud-Computing. Werkvertrag oder Dienstvertrag?</summary>
Dienstvertrag. Die Beratung ist eine Tätigkeit; es wird kein konkreter Erfolg (wie eine fertige Cloud-Migration) geschuldet.
</details>

---

## 7.2 Zielsetzungen des Unternehmens dem Leitbild entnehmen können

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Verständnis. Zeigt, dass IT-Leistungserbringung den strategischen Unternehmenszielen untergeordnet ist.

### Arten von Unternehmenszielen

**Vision, Mission und Leitbild — drei Ebenen, die in Prüfungsaufgaben oft vermischt werden:**
- **Mission:** *Was tun wir, für wen, womit?* Das Geschäft von heute in einem Satz.
- **Vision:** *Wo wollen wir hin?* Ein anzustrebender Zustand in der Zukunft, bewusst ambitioniert.
- **Leitbild:** *Nach welchen Grundsätzen?* Die Werte, an denen die Arbeit gemessen wird, samt **Kundenversprechen** (was wir unseren Kunden zusagen).
►► **Ein brauchbares Leitbild wird an messbaren Zielen festgemacht** — „bis 2030 klimaneutral
produzieren" ist prüfbar, „Verantwortung übernehmen" allein nicht.

**Strategische und operative Ziele:** Strategische Ziele gelten für mehrere Jahre (z. B. „bis 2030 klimaneutral"). Operative Ziele werden daraus abgeleitet und gelten für kurze Zeit, etwa ein Quartal oder ein Jahr (z. B. „bis Jahresende 20 alte Server ersetzen").

**Ökonomische Ziele**  
Gewinn-, Rentabilitäts- und Umsatzziele. Beispiele:
- Umsatzsteigerung von 10 % pro Jahr
- Kostenreduktion um 5 % durch Automatisierung
- Rentabilität von mindestens 12 % (Gewinn im Verhältnis zum eingesetzten Kapital oder zum Umsatz)

Im IT-Kontext: Projekte sollen kosteneffizient umgesetzt werden, Lizenzen sparen, Ausfallzeiten minimieren.

**Ökologische Ziele (Nachhaltigkeit)**  
Ressourcenschonung, Umweltschutz, Green IT. Beispiele:
- Energieverbrauch der Infrastruktur um 20 % senken
- Papierloses Büro durch Digitalisierung
- Recycling von Alt-Hardware, Rückgabe an zertifizierte Recycler
- Nutzung von Grünstrom für Rechenzentren

**Soziale Ziele**  
Arbeitsbedingungen, Mitarbeiter-Wohlbefinden, Weiterbildung. Der Begriff **Corporate Social Responsibility (CSR)** ist weiter: Er meint die Verantwortung eines Unternehmens für Gesellschaft **und** Umwelt. Beispiele für soziale Ziele:
- Flexible Arbeitszeiten, Home-Office-Optionen
- Jährliche Weiterbildungsbudgets für jeden Mitarbeiter
- Chancengleichheit und Vielfalt in der Belegschaft
- Gute Vereinbarkeit von Beruf und Familie

### Zielbeziehungen

**Komplementäre Ziele**  
Ziele unterstützen sich gegenseitig. Beispiel: Digitalisierung (ökonomisch) und Papierloses Büro (ökologisch) ergänzen sich.

**Konkurrierende Ziele**  
Ziele behindern sich gegenseitig. Beispiel: Kostensenkung (ökonomisch) vs. Höchstes Sicherheitsniveau (kann teuer sein).

**Neutrale Ziele**  
Ziele beeinflussen sich nicht gegenseitig. Beispiel: Papierverbrauch im Büro senken und die Antwortzeit im Helpdesk verkürzen – das eine wirkt nicht auf das andere.

⚠️ **Typische Falle:** Dasselbe Ziel kann komplementär oder konkurrierend sein, je nachdem, womit man es vergleicht. „Energieverbrauch senken" passt zu „Kosten senken" (**komplementär**), steht aber „mehr Serverleistung" im Weg (**konkurrierend**). Fragen Sie: *Wenn ich Ziel A erreiche, wird Ziel B dann leichter, schwerer oder bleibt es gleich?*

### Praxisbeispiel

Ein Unternehmen mit dem Leitbild "Nachhaltig wirtschaften, Mitarbeiter fördern, Kundenzufriedenheit maximieren":
- **Ökonomisch:** Digitalisierung zur Kosteneffizienz
- **Ökologisch:** Verlagerung in die Cloud statt eigenes Rechenzentrum
- **Sozial:** IT-Team erhält Schulung in Cloud-Architekturen, flexible Homeoffice-Regelung

### Typische IHK-Aufgabenstellungen

- Ordnen Sie Unternehmensziele der Leitbildstrategie zu.
- Erkennen Sie konkurrierende vs. komplementäre Ziele in einem Fallbeispiel.
- Begründen Sie, warum ökologische Ziele auch wirtschaftlich sinnvoll sind.

### Merksätze

- **Leitbild → Ziele → Projekte** → Alle IT-Maßnahmen leiten sich vom Leitbild ab.
- **Ökonomisch, Ökologisch, Sozial = 3-Säulen-Modell** → Nachhaltigkeit.

### Selbsttest

<details>
<summary>Frage 1: Nennen Sie je ein ökonomisches, ökologisches und soziales Ziel in der IT.</summary>
- Ökonomisch: Kostenreduktion durch Cloud-Migration
- Ökologisch: Energiesparmaßnahmen bei Servern
- Sozial: Weiterbildung des IT-Personals zu Cloud-Technologien
</details>

<details>
<summary>Frage 2: Sind Kosteneinsparung und maximale IT-Sicherheit komplementär oder konkurrierend?</summary>
Konkurrierend. Maximale Sicherheit ist in der Regel teurer (spezielle Software, Audits, Zertifizierungen).
</details>

---

## 7.3 Umsetzungsvarianten der Leistungserbringung kennen

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Wissen. Zentral für die praktische Planung von IT-Projekten.

### Leistungserbringung Onsite vs. Remote

**Onsite (vor Ort)**

| Vorteil | Nachteil |
|--------|---------|
| Direkter Kundenkontakt, schnelle Kommunikation | Reisezeit und Reisekosten |
| Tatsächliche Hardwareprobleme fassbar | Geografische Abhängigkeit |
| Vertrauen durch Präsenz | Weniger flexibel bei vielen Orten |

**Remote (Fernwartung, Remote Desktop)**

| Vorteil | Nachteil |
|--------|---------|
| Zeitersparnis, ortsunabhängig | Nicht bei Hardwareaustausch möglich |
| Kosteneffizienz | Abhängig von stabiler Internetverbindung |
| Schnelle Skalierbarkeit (ein Techniker kann viele Standorte betreuen) | Begrenzte Diagnose bei physischen Problemen |

⚠️ **Fernwartung nur mit Zustimmung des Kunden und über eine verschlüsselte Verbindung.** Faustregel: Muss etwas angefasst werden, oder ist das System über das Netz nicht erreichbar → **Onsite**. Ist nur eine Einstellung falsch und der Zugang vorhanden → **Remote**.

**Hybrid-Modell**  
Kombination: Initialer Onsite-Besuch zur Erfassung, dann regelmäßige Remote-Unterstützung, Onsite nur bei Hardware-Austausch.

### Ticketsystem

Verweis auf Modul 01: Das Ticketsystem strukturiert die Leistungserbringung durch:
- Zentrale Dokumentation von Anfragen
- Priorisierung (Critical, High, Medium, Low) nach Auswirkung (wie viele sind betroffen?) und Dringlichkeit (wie eilig ist es?), siehe Modul 01, 1.3
- Zuordnung an Techniker
- Nachverfolgung bis Abschluss
- Basis für SLA-Monitoring

### Kundenvorgaben bei der Umsetzung

**Termine:**  
Der Kunde gibt Lieferfristen vor (z. B. "Abschluss bis Ende des ersten Quartals"). Diese müssen in die Projektplanung einfließen.

**Erfüllungsort:**  
Wo findet die Leistung statt? Beim Kunden oder beim Dienstleister? Wichtig für Logistik, Reisen, Zeitzone (international).

**Technische Voraussetzungen:**  
- Betriebssystem: "Nur Windows 11 Enterprise"
- Softwarehersteller: "Nur Lösungen von Cisco für Netzwerk"
- Infrastruktur: "Muss in einem deutschen Rechenzentrum laufen" (Datenschutz)
- Sicherheit: "ISO 27001 zertifiziert"

⚠️ **Typische Falle:** „Muss in einem deutschen Rechenzentrum laufen" ist eine **technische Voraussetzung**, nicht der Erfüllungsort. Der Erfüllungsort sagt, wo der Dienstleister seine Arbeit erbringt.

**Einhaltung des Budgets:**  
Kosten dürfen Vereinbartes nicht übersteigen. Beim **Festpreis** trägt der Auftragnehmer den Mehraufwand selbst. Mehr Geld gibt es in der Regel nur, wenn der Kunde den Mehraufwand verursacht, vor allem durch eine vereinbarte Änderung (Change Request = Änderungsantrag). Aus **Kulanz** kann der Auftragnehmer auch freiwillig nacharbeiten, ohne dass er dazu verpflichtet ist.

### Praxisbeispiel

Ein Mittelständler beauftragt eine IT-Firma mit der Umstellung von 300 Rechnern von Windows 7 auf Windows 11:
- **Termine:** 8 Wochen, mit Meilenstein nach 4 Wochen (50 % Rechner migriert)
- **Erfüllungsort:** Beim Kunden vor Ort (3 Techniker 2 Wochen täglich)
- **Technische Vorgaben:** Nur Corporate-Windows-Versionen, Netzwerkanbindung über DHCP (Adressen werden automatisch vergeben), keine lokalen Admin-Accounts
- **Budget:** 20.400 EUR pauschal (3 Techniker × 10 Arbeitstage × 8 h = 240 h; 240 h × 85 EUR = 20.400 EUR)

### Typische IHK-Aufgabenstellungen

- Begründen Sie, wann Onsite vs. Remote sinnvoll ist.
- Welche Kundenanforderung ist technisch nicht umsetzbar – und wie kommunizieren Sie das?
- Planen Sie die Umsetzung unter Berücksichtigung aller Kundenvorgaben.

### Merksätze

- **Onsite = Hardware und persönlicher Kontakt, Remote = schnell und günstig** → Oft hybrid kombinieren.
- **Kundenvorgaben sind Nebenbedingungen** → Budget, Termin, Ort bestimmen Machbarkeit.

### Selbsttest

<details>
<summary>Frage 1: Nennen Sie ein Szenario, bei dem Remote-Support nicht ausreicht.</summary>
Hardware-Austausch (z. B. defekte Festplatte wechseln, Grafikkarte einbauen) erfordert physischen Zugriff.
</details>

<details>
<summary>Frage 2: Ein Kunde verlangt den Weiterbetrieb von Windows-7-Rechnern. Technisch ist das riskant (der Hersteller-Support ist längst ausgelaufen, keine Sicherheitsupdates mehr). Wie gehen Sie vor?</summary>
Dokumentieren Sie die Vorgabe, erklären Sie das Sicherheitsrisiko schriftlich und bieten Sie Alternativen (Migration auf ein aktuelles Betriebssystem) an. Bei Festhalten des Kunden: Risikoübernahme schriftlich klären, ggf. Netzsegmentierung als Schutzmaßnahme.
</details>

---

## 7.4 Leistungserbringung gemäß der Aufbauorganisation des eigenen Unternehmens abstimmen

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Verständnis. Zeigt, wie interne Organisationsstrukturen die Leistungserbringung beeinflussen.

### Organisationsformen

**Einliniensystem**

\`\`\`
        Geschäftsführung
              |
     +--------+--------+
     |                 |
   IT-Leiter      Vertriebsleiter
     |
 +---+---+
 |       |
Admin  Support
\`\`\`

**Merkmal:** Jeder Mitarbeiter hat genau einen Vorgesetzten (klare Befehlskette).

**Vorteile:**
- Klare Verantwortlichkeit
- Eindeutige Entscheidungswege

**Nachteile:**
- Langsame Kommunikation bei Querverbindungen
- Wenig Spezialisierung
- Engpässe möglich

**Mehrliniensystem**

\`\`\`
         Geschäftsführung
          /            \\
Leiter Netzwerk    Leiter Server
     |    \\          /    |
     |      \\      /      |
     |        \\  /        |
     |        /  \\        |
     |      /      \\      |
     |    /          \\    |
   Admin 1          Admin 2
   (beide haben zwei Fachvorgesetzte)
\`\`\`

**Merkmal:** Ein Mitarbeiter hat mehrere Fachvorgesetzte derselben Dimension, jeder weisungsbefugt für sein Sachgebiet
(Funktionsmeisterprinzip, z. B. ein Vorgesetzter für Netzwerk und einer für Server).
⚠️ Kommt die zweite Weisung von einem **Projektleiter**, ist das keine Mehrlinie, sondern die zweite Dimension der
**Matrixorganisation** (Funktion × Projekt). Nicht die Zahl der Chefs unterscheidet beide, sondern woher sie kommen.

**Vorteile:**
- Hohe Spezialisierung
- Flexibilität bei Ressourceneinsatz
- Kurze Wege: Fachfragen gehen direkt an den zuständigen Vorgesetzten

**Nachteile:**
- Kompetenzkonflikte ("Wer hat das Sagen?")
- Unklar, wem man Bericht erstattet
- Motivationsprobleme bei widersprechenden Anweisungen

**Matrixorganisation**

Unter der Geschäftsführung stehen zwei Arten von Leitung nebeneinander: Fachleitungen und Projektleitungen. Jeder Mitarbeiter steht an einem Kreuzungspunkt:

| | **Projektleitung 1** | **Projektleitung 2** |
|---|---|---|
| **Fachleitung Administration** | Mitarbeiterin A | Mitarbeiter B |
| **Fachleitung Netzwerk** | Mitarbeiter C | Mitarbeiterin D |

So lesen Sie das: Mitarbeiterin A bekommt Weisungen von der Fachleitung Administration (Zeile) **und** von Projektleitung 1 (Spalte).

**Merkmal:** Zwei Dimensionen (z. B. Funktion × Projekt). Mitarbeiter berichten an Funktionsleiter (Admin, Netzwerk) und Projektleiter parallel.

**Vorteile:**
- Optimale Ressourcennutzung
- Flexibilität und Spezialisierung kombiniert
- Projektübergreifendes Wissen

**Nachteile:**
- Hohes Konfliktpotenzial
- Aufwendige Koordination
- Verwirrung über Prioritäten möglich

**Sparten- / Divisionsorganisation**

**Merkmal:** Gliederung nach **Produktlinien, Geschäftsbereichen oder Regionen** (Sparten); jede Sparte hat ihre eigene
Struktur mit eigenen Funktionen (Einkauf, Vertrieb, IT) und wird oft als eigenes Ergebniszentrum geführt.

**Vorteile:**
- Marktnähe und schnelle Entscheidungen je Sparte
- Klare Ergebnisverantwortung

**Nachteile:**
- Doppelte Funktionen in jeder Sparte (höhere Kosten)
- Spartendenken, wenig Austausch zwischen den Sparten

### Aufbau- und Ablauforganisation

Zwei Begriffe, die in Prüfungen regelmäßig vertauscht werden. **Die Unterscheidung gelingt über
eine einzige Frage: Geht es um Personen und Zuständigkeiten oder um Zeit?**

| | **Aufbauorganisation** | **Ablauforganisation** |
|---|---|---|
| **Sicht** | statisch — **wer** ist wofür zuständig | dynamisch — **wann** und **wo** geschieht was |
| **Ergebnis** | Stellen, Abteilungen, Instanzen, Weisungswege | Arbeitsschritte in ihrer Reihenfolge |
| **Darstellung** | **Organigramm** | Ablaufdiagramm, **Netzplan**, Gantt-Diagramm |
| **Typische Begriffe** | Stelle, Instanz, Stabsstelle, Leitungsspanne | Reihenfolge, Durchlaufzeit, kritischer Pfad, Pufferzeit |

**Leitungsspanne** = Zahl der Mitarbeiter, die einer Instanz direkt unterstellt sind. **Durchlaufzeit** = Zeit vom Beginn bis zum Ende eines Auftrags, samt Wartezeiten.

**Wie eine Aufbauorganisation entsteht — Aufgabenanalyse und Aufgabensynthese:**

1. **Aufgabenanalyse:** Die Gesamtaufgabe des Betriebs wird in **Teilaufgaben zerlegt** —
   nach Verrichtung (was wird getan), Objekt (woran), Rang (Leitung oder Ausführung),
   Phase (Planung, Durchführung, Kontrolle).
2. **Aufgabensynthese:** Die Teilaufgaben werden zu **Stellen** zusammengefasst — eine Stelle ist
   das Aufgabenbündel für **eine** Person. Mehrere Stellen bilden eine Abteilung.

⚠️ **Merkrichtung: erst zerlegen (Analyse), dann bündeln (Synthese).** Wer die Reihenfolge
vertauscht, hat die Definition umgedreht.

### Das Organigramm

Das **Organigramm** ist die grafische Darstellung der Aufbauorganisation. Es zeigt:

- **Instanzen** — Stellen **mit** Weisungsbefugnis (Geschäftsführung, Abteilungsleitung)
- **Ausführende Stellen** — ohne Weisungsbefugnis (Sachbearbeitung, Administration)
- **Weisungswege** — durchgezogene Linien
- **Stabsstellen** — angehängt mit **gestrichelter** Linie

**Lesen eines Organigramms:** Die Autorität nimmt von oben nach unten ab. Wer direkt unter der
Geschäftsführung steht und selbst Untergebene hat, ist die höchste Instanz darunter.

**Stabsstelle und Stabliniensystem**

Eine **Stabsstelle** berät und unterstützt eine Instanz, **hat aber KEINE Weisungsbefugnis**
gegenüber Mitarbeitern. Typische Beispiele: Datenschutzbeauftragter, IT-Sicherheitsbeauftragter
(CISO), Justiziar, Assistenz der Geschäftsführung.

⚠️ **Das ist das Prüfungsmerkmal schlechthin: beraten ja, anweisen nein.** Im Organigramm
erkennt man die Stabsstelle an der **gestrichelten** Verbindung — sie steht **neben** der Linie,
nicht **in** ihr.

Das **Stabliniensystem** ist ein Einliniensystem, dem Stabsstellen zur Seite gestellt sind: die
klare Befehlskette der Linie bleibt erhalten, das Fachwissen des Stabs kommt hinzu.

### Handlungs- und Entscheidungsspielräume

Mitarbeiter benötigen klare Grenzen ihrer Entscheidungsbefugnisse:

**Handlungsvollmacht**  
Berechtigung, im Namen des Unternehmens tätig zu werden (z. B. Service-Leiter darf bis 2.000 EUR investieren ohne Geschäftsführung-Genehmigung).

**Prokura**  
Umfassende, gesetzlich geregelte Vollmacht (§§ 48 ff. HGB (Handelsgesetzbuch)): berechtigt zu nahezu allen Geschäften, die der Betrieb eines Handelsgewerbes mit sich bringt, auch zu **außergewöhnlichen** wie der Aufnahme eines Kredits (ausgenommen z. B. Verkauf des Unternehmens, Grundstücke verkaufen oder belasten nur mit besonderer Befugnis). Wird ins Handelsregister eingetragen. Seltener in IT-Abteilungen, eher im kaufmännischen Bereich.

⚠️ **Erteilung, Übertragbarkeit, Eintragung:** Prokura erteilt nur der **Inhaber** des Handelsgeschäfts oder sein gesetzlicher
Vertreter, und nur **ausdrücklich** (§ 48 Abs. 1 HGB). Sie ist **nicht übertragbar** (§ 52 Abs. 2) und **jederzeit widerruflich**
(§ 52 Abs. 1). Sie ist zur Eintragung ins Handelsregister anzumelden (§ 53), die Eintragung wirkt aber nur **deklaratorisch** (sie macht nur bekannt, was schon gilt):
Wirksam ist die Prokura schon mit der Erteilung. Auch der Widerruf wirkt sofort und braucht keine Form.

⚠️ **Typische Falle:** Solange das Erlöschen nicht im Handelsregister eingetragen und bekannt gemacht ist, darf ein Geschäftspartner,
der vom Widerruf nichts weiß, weiter auf die Prokura vertrauen (§ 15 Abs. 1 HGB). Der Vertrag bindet dann das Unternehmen.

⚠️ **Wie ein Prokurist zeichnet — drei Bestandteile, alle drei nötig:** die **Firma** (der Name
der Gesellschaft), ein Zusatz, der die Prokura andeutet, und der eigene Name. Üblich und
anerkannt ist die Abkürzung **\`ppa.\`** (per procura). *„Meyer GmbH, ppa. Schmidt"* ist damit
formal richtig. ⚠️ Die **Handlungsvollmacht** zeichnet dagegen mit **\`i. V.\`** (in Vollmacht)
(**\`i. A.\`** = im Auftrag, zeichnen Mitarbeiter ohne Vollmachtsstatus) — sie ist die kleinere, nicht eintragungspflichtige Vollmacht und
für einen begrenzten Kreis von Geschäften gedacht (**Artvollmacht** – auch **Art-Handlungsvollmacht** – für eine bestimmte Art von Geschäften, z. B. nur Rohstoffbestellungen,
**Einzelvollmacht** – auch **Einzelhandlungsvollmacht** – für ein einzelnes Geschäft).
⚠️ **Grenzen der Handlungsvollmacht (§ 54 Abs. 2 HGB):** Ohne besondere Befugnis darf der Handlungsbevollmächtigte
**keine Grundstücke veräußern oder belasten**, **keine Wechselverbindlichkeiten eingehen**, **keine Darlehen aufnehmen**
und **keine Prozesse führen**.

⚠️ **Handlungsvollmacht im Überblick:** Erteilt durch den Inhaber, bei der GmbH den Geschäftsführer, oder durch einen
selbst Bevollmächtigten (anders als die Prokura). **Formfrei** (ausdrücklich oder stillschweigend), **nicht eintragungsfähig**.
Eine interne Beschränkung wirkt nach außen nur, wenn der Dritte sie kannte oder kennen musste (§ 54 Abs. 3 HGB). Fehlt die
Befugnis auch nach außen, ist das Geschäft schwebend unwirksam (es gilt vorerst nicht) und wird erst durch **nachträgliche Genehmigung** des Inhabers wirksam (§ 177 BGB). Umfasst die Vollmacht
alle gewöhnlichen Geschäfte des Betriebs, heißt sie **Generalhandlungsvollmacht** (Artvollmacht: eine Art, Einzelvollmacht: ein
Geschäft). Die **Prokura** ist dagegen nach außen **nicht beschränkbar** (§ 50 HGB).

**Vertretungsregeln**  
Bei Abwesenheit des Vorgesetzten muss feststehen, wer entscheidet: eine benannte Stellvertretung oder eine Eskalationskette (feste Reihenfolge, wer als Nächstes gefragt wird).

**Aufbauorganisation als Hebel**  
⚠️ **Die Aufbauorganisation ist ein Hebel auf die Durchlaufzeit, nicht nur ein Schaubild.**
Zwei Ansatzpunkte, wenn Aufträge liegenbleiben: **(1) Hierarchiestufen verringern** — muss für
jede Ersatzteilbestellung eine Instanz höher gefragt werden, entstehen Liege- und Wartezeiten,
die **keine Wertschöpfung** erzeugen; **Entscheidungsbefugnisse bis zu einer festen Wertgrenze**
auf die Sachbearbeitung zu verlagern, beseitigt sie. **(2) Weisungswege eindeutig machen** —
widersprüchliche Anweisungen aus Fach- und Projektlinie (**Mehrfachunterstellung**) kosten
Rückfragen; eine klare Kompetenzregelung sagt, wer im Konflikt entscheidet.

### Praxisbeispiel

Ein IT-Unternehmen mit Matrixstruktur:
- **Funktional:** Admin-Team (Betriebssystem, User Management), Netzwerk-Team (Switches, Routing), Entwicklung (Apps)
- **Projekt:** Kunde A (Datenmigration), Kunde B (Netzwerk-Neubau)

Ein Admin wird 50 % für Kunde A (Projektleiter X) und 50 % für Stamm-IT (Admin-Leiter Y) eingeplant. Bei konfligierenden Prioritäten muss geklärt werden, wer entscheidet. Klassische Konfliktquelle!

### Typische IHK-Aufgabenstellungen

- Vergleichen Sie Einliniensystem und Matrixorganisation hinsichtlich der Effizienz bei IT-Projekten.
- Ein Techniker erhält widersprüchliche Anweisungen von zwei Vorgesetzten. Wie sollte die Organisation strukturiert sein, um dies zu vermeiden?
- Welche Vollmachten sind für einen IT-Projektleiter sinnvoll?

### Merksätze

- **Einlinie = Klarheit, aber Langsamkeit**
- **Matrix = Flexibilität, aber Komplexität**
- **Handlungsvollmacht = Entscheidungsfreiheit im definierten Rahmen**

### Selbsttest

<details>
<summary>Frage 1: Ein Support-Techniker hat zwei Vorgesetzte: den Support-Leiter und den Projektleiter. Welche Organisationsform ist das?</summary>
Matrixorganisation: Der Support-Leiter steht für die Funktion, der Projektleiter für das Projekt – zwei Dimensionen. Im Mehrliniensystem hätte der Techniker mehrere Fachvorgesetzte derselben Dimension (z. B. je einen für Netzwerk und für Server).
</details>

<details>
<summary>Frage 2: Nennen Sie einen Vorteil und einen Nachteil der Matrixorganisation.</summary>
Vorteil: Optimale Ressourcennutzung, Flexibilität. Nachteil: Konfliktpotenzial bei widersprechenden Prioritäten.
</details>

---

## 7.5 Veränderungsprozesse begleiten und unterstützen

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Verständnis und Handlung. Change Management ist zentral bei größeren IT-Projekten.

### Motivierte Herangehensweise

Der Schlüssel zu erfolgreicher Veränderung ist die **positive Grundhaltung**:
- Chancen und Vorteile betonen (z. B. "Sie sehen künftig auf einen Blick, welche Anfragen offen sind") – konkret für die eigene Arbeit
- Nicht nur Probleme aufzählen, sie aber auch nicht verschweigen
- Mitarbeiter als Partner, nicht Objekte sehen
- Unsicherheiten anerkennen und reduzieren

### Identifizierung und Darstellung von Veränderungsschritten

**Klare Roadmap erstellen:**
1. IST-Zustand dokumentieren (z. B. "Aktuell 200 PCs mit Windows 7, 50 mit Windows 10")
2. Zielzustand definieren (z. B. "Alle PCs auf Windows 11 bis zum 30.06. des Folgejahres")
3. Meilensteine festlegen (z. B. Monat 1: Pilot mit 10 PCs, Monat 2–3: Rollout in Wellen)
4. Termine, Verantwortliche, Ressourcen klar kommunizieren

**Visualisierung:** Gantt-Diagramme, Roadmaps, einfache Grafiken helfen, das "Große Bild" zu vermitteln.

**Eine Einführung läuft meist in dieser Reihenfolge:** (1) Kick-off und Information → (2) Pilot mit einer kleinen Testgruppe → (3) Schulung und Rollout (Einführung bei allen) → (4) Rückmeldungen auswerten.

### Der Rollout: neue Geräte ausbringen

Ein **Rollout** ist die geplante Ausgabe neuer Geräte oder Programme an alle. Vorher zeigt ein **Pilotbetrieb** mit wenigen Beschäftigten aus verschiedenen Abteilungen, ob alles funktioniert:

- Fehler treffen nur wenige, die übrigen arbeiten weiter.
- Zeitbedarf und häufige Fragen sind danach bekannt, Zeitplan und Anleitung werden angepasst.

**Je Gerät:** Termin absprechen → Daten des alten Geräts sichern oder übertragen → neues Gerät installieren, einrichten und testen → übergeben und kurz einweisen → altes Gerät zurücknehmen und seine Daten sicher löschen → Bestandsliste aktualisieren.

**Dauer berechnen:** Arbeitstage = übrige Geräte / (Techniker · Geräte je Techniker und Tag). Beispiel: 90 Geräte, davon 10 im Pilotbetrieb, 2 Techniker mit je 4 Geräten am Tag: 80 / 8 = 10 Arbeitstage. Geht es nicht auf, wird aufgerundet: 85 / 8 = 10,6, also 11 Arbeitstage.

### Der Change-Management-Prozess

Neben der menschlichen Seite hat jede Änderung eine formale: **Wer darf was wann ändern, und
wer hat es genehmigt?** Der strukturierte Ablauf in fünf Phasen:

**Antrag → Genehmigung → Umsetzung → Monitoring → Dokumentation**

⚠️ **Typische Falle: zwei Abläufe.** Die vier Schritte oben beschreiben, wie man **Menschen** mitnimmt. Die fünf Phasen hier beschreiben, wie eine **technische Änderung** beantragt, freigegeben und überwacht wird (Monitoring = beobachten, ob nach der Änderung alles läuft).

⚠️ **Die Genehmigung steht VOR der Umsetzung, die Dokumentation danach.** Ein Change ohne
Genehmigung ist ein unkontrolliertes Risiko; ein Change ohne Dokumentation ist beim nächsten
Störfall nicht nachvollziehbar.

Dieses Vorgehen stammt aus **ITIL** (IT Infrastructure Library), einer Sammlung bewährter
Verfahren für IT-Service-Management. ITIL beschreibt neben dem Change Management auch Incident
Management (Störungen schnell beheben) und Problem Management (Ursachen dauerhaft beseitigen).
⚠️ **ITIL ist kein Gesetz und keine Norm, sondern ein Rahmenwerk** — Unternehmen übernehmen
daraus, was zu ihnen passt.

### Einbeziehung der Mitarbeiter

**Qualifizierung durch Blended Learning**  
Kombination aus:
- Präsenz-Schulungen (1–2 Tage Workshop mit Hands-On)
- E-Learning (Online-Kurse, Videos zum Selbstlernen)
- Dokumentation, Hilfe-Center
- Post-Training-Support (FAQ, Helpdesk für Fragen)

**So wird aufgeteilt:** Gleiche Grundlagen für alle kommen in die Selbstlernphase, Fragen und Üben an echten Abläufen in die Präsenzphase. Das passt besonders gut zu Schichtbetrieb und mehreren Standorten.

**Einsatz von Multiplikatoren**  
Geschulte Mitarbeiter ("Botschafter", "Champions") werden intern Trainer:
- Pro Abteilung ein Power-User, der Windows 11 intensiv beherrscht
- Dieser Power-User schult Kolleginnen und Kollegen
- Schafft lokale Unterstützung und verringert Hürden
- Effizienter als externe Trainer für große Belegschaften

### Personentypen bei Veränderungen (Stakeholder-Analyse)

| Typ | Charakteristik | Umgang |
|-----|----------------|--------|
| **Promotoren** | Treiben die Veränderung aktiv voran; sehen Vorteile | Einbinden als Change Agents, Multiplikatoren nutzen |
| **Unterstützer** | Befürworten Veränderung, sind aber nicht aktiv | Regelmäßig informieren, Erfolgsgeschichten zeigen |
| **Skeptiker** | Haben Bedenken, sind aber offen für Diskussion | Transparente Kommunikation, Fragen beantworten, Versuchsphasen anbieten |
| **Bremser** | Sehen Risiken, sind passiv-resistent | Sachlich auf Argumente eingehen, Bedenken ernst nehmen, ggf. Zusicherungen treffen |
| **Widerständler** | Lehnen Veränderung aktiv ab | Einzelgespräch suchen, Ursachen klären, Unterstützung anbieten, ggf. Konsequenzen aufzeigen |

⚠️ **Typische Falle – Skeptiker, Bremser oder Widerständler?** Achten Sie auf das Verhalten: Er fragt nach und hört zu → **Skeptiker**. Er mahnt zur Vorsicht oder zieht nur zögerlich mit, arbeitet aber nicht offen dagegen → **Bremser**. Er lehnt offen und aktiv ab → **Widerständler**.

### Ursachen von Widerständen erkennen

- **Angst vor Kompetenzverlust:** "Ich kenne Windows 7, aber Windows 11 ist mir fremd" → Schulung + Mentoring, dazu eine Rolle als Key-User oder Multiplikator, damit die Erfahrung weiter zählt
- **Wissenslücken:** Mitarbeiter wissen nicht, wie das neue System bedient wird → Dokumentation, Schulung
- **Persönliche Historie:** Frühere Projekte sind schiefgelaufen → Vertrauensaufbau durch Kommunikation und Erfolge
- **Gewohnheit:** "Ich mache es immer so" → Erklären, warum Change notwendig ist
- **Angst um Job:** "Bin ich noch erforderlich?" → Klare Zusicherung und neue Aufgabenbereiche anbieten

### Praxisbeispiel: Windows 11-Migration

**Ausgangslage:** Unternehmen mit 300 Mitarbeitern, derzeit Windows 7/10. Viele ältere Mitarbeiter sind skeptisch oder widerstehen.

**Strategie:**
1. **Kick-Off-Veranstaltung:** Geschäftsführung erklärt Vorteile (Sicherheit, Leistung, langfristiger Hersteller-Support)
2. **Pilot-Phase:** 20 Volunteers aus verschiedenen Abteilungen bekommen Windows 11 zuerst
3. **Multiplikatoren:** Diese 20 werden zu Power-Usern geschult; jeder weist rund 15 Kolleginnen und Kollegen ein
4. **Blended Learning:** 1-Stunden-Workshop + 15-Min-Videos zum Selbstlernen
5. **FAQ-Hotline:** Support-Team antwortet auf Fragen
6. **Welle-für-Welle:** Rollout monatlich 75 PCs, damit IT-Team nicht überfordert ist
7. **Erfolgs-Stories:** Regelmäßige Kommunikation: "In Abteilung X gibt es nach zwei Wochen nur noch halb so viele Rückfragen" – nur echte, gemessene Werte nennen

### Typische IHK-Aufgabenstellungen

- Identifizieren Sie in einem Fallbeispiel Promotoren, Skeptiker, Bremser.
- Entwickeln Sie einen Change-Management-Plan für eine neue IT-Lösung.
- Welche Widerstände erwarten Sie und wie begegnen Sie ihnen?
- Erklären Sie den Nutzen von Multiplikatoren im Schulungsprozess.

### Merksätze

- **Chancen betonen, Probleme nicht verschweigen** → Motiviert statt frustriert
- **Multiplikatoren sparen Zeit und Kosten** → Geschulte Kollegen geben ihr Wissen weiter
- **Widerstand ist normal** → Vorausplanung und Kommunikation verringern ihn

### Selbsttest

<details>
<summary>Frage 1: Was ist der Unterschied zwischen Blended Learning und klassischer Präsenz-Schulung?</summary>
Blended Learning kombiniert Präsenztermine mit E-Learning. So kann der Mitarbeiter in eigenem Tempo lernen, die Präsenz ermöglicht Hands-On und Fragen. Flexibler und kosteneffizienter als reine Präsenz.
</details>

<details>
<summary>Frage 2: Ein Mitarbeiter arbeitet weiter mit Ordnern auf der Festplatte, obwohl die neue Dokumentenverwaltung läuft. Offen beschwert er sich nicht. Welcher Personentyp ist das und wie gehen Sie vor?</summary>
Ein Bremser: Er macht nicht mit, lehnt die Umstellung aber nicht offen ab (Ursache oft Gewohnheit oder Angst vor Kompetenzverlust). Vorgehen: Offenes Gespräch, zeigen, wie die neue Software Zeit spart, Schulung anbieten, Übergangsfrist setzen.
</details>

<details>
<summary>Frage 3: Nennen Sie zwei Ursachen von Widerständen bei IT-Veränderungen.</summary>
Z. B. Angst vor Kompetenzverlust, Wissenslücken, Angst um den Arbeitsplatz, Gewohnheit, frühere schlechte Erfahrungen.
</details>

---

## 7.6 Leistungsübergabe und Einweisungen planen und dokumentieren

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Wissen und Handlung. Die Abnahme hat rechtliche Folgen, das Abnahmeprotokoll beweist sie. Beides ist zentral für den Projektabschluss.

### Inhalt des Abnahmeprotokolls

Das Abnahmeprotokoll dokumentiert die formale Übergabe und Abnahme einer Leistung (besonders wichtig bei Werkverträgen):

| Element | Erklärung |
|---------|-----------|
| **Datum, Uhrzeit** | Zeitpunkt der Abnahme |
| **Beteiligte Personen** | Name, Titel, Unterschrift des Auftraggebers und Auftragnehmers (ggf. Zeugen) |
| **Leistungsumfang** | Was genau wurde abgeliefert? (z. B. "5 Server mit Windows Server 2022, Active Directory, DNS konfiguriert") |
| **Festgestellte Mängel** | Gibt es Abweichungen? (z. B. "Server 3: nur 16 GB RAM statt 32 GB vereinbart", "Dokumentation unvollständig") |
| **Frist zur Nachbesserung** | Wenn Mängel: Wie lange hat der Auftragnehmer Zeit diese zu beheben? (z. B. "2 Wochen") |
| **Unterschriften** | Beider Parteien (mit Datum) |

**Ablauf einer förmlichen Abnahme:** (1) Übergabe → (2) Prüfung gegen den Vertrag → (3) Protokoll: Abnahme oder Mängelliste → (4) Nachbesserung, falls nötig → (5) Nachprüfung.

### Formen der Abnahme

⚠️ **Eine Abnahme braucht nicht zwingend eine Unterschrift.** Das ist der häufigste Irrtum zu
diesem Abschnitt. § 640 BGB kennt drei Wege:

| Form | Wie sie geschieht | Beispiel |
|---|---|---|
| **ausdrückliche Abnahme** | Erklärung, in der Regel durch **Unterschrift** unter das Protokoll | Auftraggeber unterschreibt das Abnahmeprotokoll |
| **konkludente (stillschweigende) Abnahme** | durch **schlüssiges Verhalten** – der Auftraggeber nutzt die Leistung produktiv, ohne Mängel zu rügen | Kunde arbeitet täglich mit dem neuen System und zahlt die Rechnung |
| **fiktive Abnahme** (§ 640 Abs. 2 BGB) | Der Auftragnehmer setzt **nach der Fertigstellung** eine **angemessene Frist** zur Abnahme (Verbraucher muss er zusätzlich in Textform auf die Folgen hinweisen); verweigert der Auftraggeber sie nicht **unter Angabe mindestens eines Mangels**, gilt das Werk nach Fristablauf als abgenommen | Frist von zwei Wochen läuft ab, der Kunde schweigt |

⛔ **Die konkludente Abnahme ist rechtlich genauso wirksam wie die unterschriebene.** Wer die
Leistung in Betrieb nimmt und monatelang nutzt, kann später nicht sagen „abgenommen wurde nie".
Die Rechtsfolgen unten treten dann genauso ein – Gefahrenübergang, Gewährleistungsbeginn,
Fälligkeit der Vergütung.

⚠️ **Für den Auftragnehmer ist die Unterschrift trotzdem das Ziel** – nicht weil die Abnahme
sonst fehlt, sondern weil sie im Streitfall **beweisbar** ist. Konkludente und fiktive Abnahme
muss man erst darlegen; das unterschriebene Protokoll liegt vor.

**Abnahme unter Vorbehalt:** Der Auftraggeber nimmt ab, **obwohl** er einen Mangel kennt, und
vermerkt ihn ausdrücklich („unter Vorbehalt der Nachbesserung bis TT.MM.JJJJ"). Dann behält er
seine Mängelrechte. **Ohne diesen Vorbehalt verliert er für bekannte Mängel Nacherfüllung, Selbstvornahme, Minderung und Rücktritt; Schadensersatz bleibt** (§ 640 Abs. 3
BGB) – siehe Merksätze am Ende des Abschnitts.

### Rechtliche Bedeutung des Abnahmeprotokolls

**Was die Abnahme ist:** die Erklärung des Auftraggebers, dass die Leistung **im Wesentlichen vertragsgemäß** erbracht ist. Wegen **unwesentlicher Mängel** darf er die Abnahme nicht verweigern (§ 640 Abs. 1 Satz 2 BGB); die Mängel werden im Protokoll festgehalten und vorbehalten. Eine völlig mängelfreie Leistung ist also keine Wirksamkeitsvoraussetzung (gilt für den Werkvertrag; beim Kauf unter Kaufleuten gilt stattdessen die unverzügliche Mängelrüge, siehe 7.1). ⚠️ **Abnahme heißt nicht Haftungsende:** Für Mängel haftet der Auftragnehmer während der Verjährungsfrist weiter.

1. **Gefahrenübergang:** Mit der Abnahme (auch ohne Unterschrift, § 644 BGB) gehen Risiken vom Auftragnehmer auf Auftraggeber über. **Vor** der Abnahme trägt der Auftragnehmer die Gefahr: Wird das Werk ohne Verschulden eines Beteiligten zerstört (z. B. Wasserschaden), muss er neu leisten und erhält dafür keine zusätzliche Vergütung. **Nach** der Abnahme trägt der Auftraggeber das Risiko – wird der Server danach z. B. durch Blitzschlag zerstört, trägt er den Schaden (außer es war Folge eines schon vorher bestehenden Mangels); er sollte das Werk jetzt selbst versichern.
2. **Beginn Gewährleistungszeit:** Gewährleistung läuft ab Abnahme (z. B. 2 Jahre bei Werkvertrag).
3. **Fälligkeit der Vergütung:** Mit der Abnahme wird die Vergütung fällig (§ 641 BGB), der Auftraggeber muss jetzt zahlen. Bei Mängeln darf er einen angemessenen Teil zurückhalten, in der Regel das Doppelte der Kosten für die Beseitigung (§ 641 Abs. 3 BGB). Vor der Abnahme kann der Auftraggeber die Schlusszahlung verweigern; Abschlagszahlungen (Teilzahlungen für schon erbrachte Leistungen) sind möglich (§ 632a BGB).
4. **Beweismittel und Beweislast:** Im Streitfall ist das Protokoll Beweis für Leistungserbringung. Nach der Abnahme muss der Auftraggeber den Mangel beweisen (**Beweislastumkehr**; Beweislast für Mängel geht auf den Besteller über, außer bei Mängeln, die er sich vorbehalten hat); vorher muss der Auftragnehmer die Mangelfreiheit belegen.

### Mängel und Mängelarten

**Schlechtleistung (mangelhafte Qualität)**  
Die Leistung ist erbracht, entspricht aber nicht den Anforderungen.
- **IT-Beispiel:** Der Server ist installiert, erreicht aber statt der zugesagten 99,5 % nur 95 % Verfügbarkeit

**Falschlieferung (aliud — etwas anderes geliefert)**  
Der Auftragnehmer liefert eine andere Leistung als vereinbart.
- **IT-Beispiel:** Vertraglich vereinbart: "10 × Cisco Switches"; geliefert: "10 × D-Link Switches"
- **Rechtlich:** Beim Kauf steht die Falschlieferung einem Sachmangel gleich (§ 434 Abs. 5 BGB). Der Kunde hat also dieselben Rechte, zuerst Nacherfüllung.

**Minderlieferung**  
Zu wenig geliefert (quantitativ).
- **IT-Beispiel:** Vertraglich vereinbart: "100 Lizenzen Microsoft 365"; tatsächlich: "80 Lizenzen"

⚠️ **So unterscheiden Sie die Fälle – fragen Sie der Reihe nach:**
1. Kam überhaupt etwas? Nein → **Nicht-Leistung**
2. Kam die vereinbarte Sache? Nein → **Falschlieferung**, auch wenn das andere Fabrikat gleich gut ist
3. Kam genug davon? Nein → **Minderlieferung**
4. Hat sie die zugesagte Qualität? Nein → **Schlechtleistung** (z. B. richtiger PC, aber 16 GB statt 32 GB RAM)

Kommt alles richtig, aber zu spät, ist es **Lieferverzug**. Ein zusätzlicher Wunsch, der weder vereinbart noch üblicherweise zu erwarten war, ist kein Mangel, sondern ein Änderungswunsch.

### Beispielhaftes Abnahmeprotokoll als Tabelle

\`\`\`
============================================================
                    ABNAHMEPROTOKOLL
============================================================

Projekt:           Netzwerk-Migration Firma XYZ GmbH
Datum:             TT.MM.JJJJ, 14:00 Uhr
Ort:               Firma XYZ, IT-Raum, 3. Stock

BETEILIGTE:
Auftraggeber:      Hans Müller, IT-Leiter XYZ (Unterschrift: _____) 
Auftragnehmer:     Anna Schmidt, Projektleiter IT-Service (Unterschrift: _____)

LEISTUNGSUMFANG (Vereinbart):
- Austausch 5 × Switch gegen Cisco Catalyst 9300 (48 Ports, PoE+)
- Konfiguration VLAN 10 (Management), VLAN 20 (User), VLAN 30 (Drucker)
- Verkabelung CAT.6A, Dokumentation, Schulung IT-Team (2 Stunden)

LEISTUNGSUMFANG (Erbracht):
✓ 5 × Cisco Catalyst 9300 installiert und konfiguriert
✓ VLAN 10, 20, 30 aktiviert und getestet
✓ CAT.6A-Kabel verlegt (128 Ports, Durchgangsprüfung bestanden)
✓ Dokumentation übergeben (PDF, 45 Seiten)
✓ Schulung durchgeführt, IT-Team kann Basiskonfiguration ändern

FESTGESTELLTE MÄNGEL:
Bei gemeinsamer Begehung am Abnahmetag festgestellt:
- Abdeckung am Kabelkanal bei Schrank 3 gerissen (keine Auswirkung auf Funktionalität)
- Dokumentation erwähnt Failover-Konfiguration nicht (wird nötig für Redundanz)

Vereinbarte Nachbesserung:
1. Abdeckung ersetzen: bis TT.MM.JJJJ (zwei Wochen nach Abnahme)
2. Dokumentation Failover-Konfiguration ergänzen: bis TT.MM.JJJJ (zwei Wochen nach Abnahme)

ERKLÄRUNG:
Die Leistung wird abgenommen unter Vorbehalt der Rechte
wegen der oben genannten Mängel.

UNTERSCHRIFT:
Auftraggeber:    _________________ Datum: ____________
Auftragnehmer:   _________________ Datum: ____________
\`\`\`

### Praxisbeispiel: Abnahme einer Software-Lösung

Ein Unternehmen hat eine neue CRM-Software entwickelt. Im Abnahmeprotokoll wird dokumentiert:
- Alle vereinbarten Module (Kundenverwaltung, Reporting, Schnittstelle zu Buchhaltung) getestet
- Bug: "Druck-Funktion funktioniert nicht zuverlässig" → Nachbesserungsfrist 1 Woche
- Schulung der User durchgeführt und dokumentiert
- Mit Unterschrift **unter Vorbehalt der Nachbesserung**: Leistung abgenommen (trotz des kleinen Fehlers), Gewährleistung läuft 24 Monate, Rechnung wird fällig

### Einweisung der Anwender

Die Übergabe ist mit dem Protokoll formal erledigt — **nutzbar** wird die Leistung erst, wenn die
Anwender damit arbeiten können. Genau das ist der Zweck der Einweisung: **Die Anwender sollen das
System selbstständig für ihre täglichen Aufgaben nutzen können.** Sie ist eine Leistung für den
Kunden, keine Vorführung des eigenen Könnens.

**Die vier Dokumente des Projektabschlusses — und wofür jedes da ist:**

| Dokument | Beantwortet die Frage | Zielgruppe |
|---|---|---|
| **Übergabeprotokoll** | **Was** wurde übergeben? | beide Vertragsparteien |
| **Anwenderdokumentation** | **Wie bedient** man es? | Endanwender |
| **Systemdokumentation** | **Wie ist es aufgebaut?** | IT-Betrieb, Administration |
| **Schulungsunterlage** | Begleitmaterial **zur Einweisung** | Teilnehmer der Schulung |

**In das Übergabeprotokoll gehören:** Datum, Namen und Unterschriften beider Seiten, eine Liste der übergebenen Geräte (mit Seriennummern), Zugänge und Unterlagen sowie offene Punkte. **Nicht hinein gehören:** Kennwörter im Klartext, die interne Kalkulation und Bewertungen von Personen.

⚠️ **Anwender- und Systemdokumentation werden regelmäßig verwechselt.** Eine gute
**Anwender**dokumentation beschreibt **Arbeitsabläufe in der Sprache des Anwenders** und ist
gezielt **durchsuchbar**. Technische Details — Adressen, Konfigurationen, Schnittstellen —
gehören in die **System**dokumentation. In die **Schulungsunterlage** gehören die wichtigsten
Arbeitsschritte mit **Bildschirmfotos** und eine kurze Seite zum Nachschlagen; nicht Technik,
nicht Lizenzen, nicht der Projektplan.

**Eine Einweisung planen — fünf Schritte in dieser Reihenfolge:**

1. **Zielgruppe klären** — wer nimmt teil, mit welchem Vorwissen, in welcher Rolle?
2. **Lernziele festlegen** — was soll jeder danach *selbst tun können*?
3. **Unterlagen vorbereiten** — Schulungsunterlage und Anwenderdokumentation vor dem Termin
4. **Durchführen**
5. **Erfolg prüfen und nacharbeiten**

⚠️ **Die Reihenfolge ist die Aussage:** Wer die Unterlage vor den Lernzielen schreibt, schult den
Stoff statt die Aufgabe.

**Die wirksamste Methode: am eigenen Fall üben.** Die Teilnehmer führen die typischen
Arbeitsschritte **selbst am Gerät** an ihren eigenen Vorgängen aus, statt sie vorgeführt zu
bekommen. Vorführung erzeugt Zustimmung, Üben erzeugt Können.

**Große oder verteilte Gruppen: das Multiplikatorprinzip.** Bei vielen Anwendern an mehreren
Standorten wird **je Standort eine Schlüsselperson geschult**, die ihre Kollegen vor Ort einweist.
Das Verfahren und seine Wirkung stehen in **Abschnitt 7.5** („Einsatz von Multiplikatoren") —
dort im Zusammenhang mit Veränderungsprozessen, hier als Mittel der Übergabe.

**Einweisung per Fernwartung** ist möglich, aber an Bedingungen gebunden:
- **Zustimmung des Kunden** und **verschlüsselte** Verbindung
- **kleinere Gruppen** als vor Ort, damit alle aktiv mitarbeiten können
- **keine Echtdaten** in der Übung und **keine heimliche Aufzeichnung**
- ⚠️ Sie **ersetzt nicht jeden Vor-Ort-Termin** — Hardware-Handgriffe brauchen Anwesenheit.

**Umgang mit Teilnehmern und Rückfragen:**

| Situation | Angemessene Reaktion |
|---|---|
| Eine Frage, deren Antwort man **nicht sicher weiß** | **Offen sagen, dass man nachsieht**, die Frage notieren, die Antwort verbindlich nachreichen. ⚠️ **Raten beschädigt das Vertrauen stärker als Nichtwissen.** |
| Einzelne kommen **nicht mit** | Tempo herausnehmen, Einzelhilfe geben |
| Jemand **lehnt die Lösung ab** | Nicht im Termin ausdiskutieren — außerhalb klären (siehe 7.5, Widerstände) |
| **Dieselbe Frage kommt immer wieder** | Das ist ein Hinweis auf eine **Schwäche der Unterlage**, nicht auf die Teilnehmer |
| Ein Wunsch **außerhalb des Auftrags** | Aufnehmen und in ein **Angebot** überführen, nicht nebenbei erledigen |

**Erfolgskontrolle — woran man sie wirklich misst.** Erfolgsmaßstab ist die **selbstständige
Anwendung im Alltag**: Die Teilnehmer erledigen die eingeübten Aufgaben danach **ohne Rückfrage
zur Bedienung**. ⛔ **Anwesenheitslisten, gute Bewertungsbögen und ein vollständig abgearbeiteter
Stoffplan belegen das nicht** — sie sind die klassischen Falschantworten dazu.

**Übergabe von Zugangsdaten.** Werden bei der Übergabe administrative Zugänge ausgehändigt, gilt:
Im Protokoll wird **nur vermerkt, DASS** Zugangsdaten übergeben wurden — die **Kennwörter selbst
gehen getrennt über einen sicheren Weg**. Kennwörter gehören nie in den Protokolltext.

⚠️ **Abgrenzung: erbrachte Einweisung ist kein Mangel.** Ruft der Kunde Monate später an, weil
eine **neu eingestellte** Person das System nicht kennt, ist das eine **neue, zu beauftragende
Leistung** — nicht Gewährleistung. Gewährleistung greift nur bei Mängeln der **erbrachten**
Leistung. Dasselbe gilt für eine Nachschulung: **erst die Störungsmeldungen auswerten und den
Fehlertyp bestimmen** — liegt es an der Software, ist es ein Mangel; liegt es an der Bedienung
und war die Einweisung vertragsgemäß erbracht, ist die Nachschulung ein neuer Auftrag.

### Typische IHK-Aufgabenstellungen

- Erstellen Sie ein Abnahmeprotokoll für eine gegebene IT-Dienstleistung.
- Welche Auswirkung hat die Abnahme auf die Fälligkeit der Zahlung?
- Unterscheiden Sie: Schlechtleistung vs. Falschlieferung mit IT-Beispielen.
- Ein Auftraggeber möchte das Abnahmeprotokoll nicht unterzeichnen, da die vereinbarte Schulung noch fehlt. Wie ist die Rechtslage?

### Merksätze

- **Abnahmeprotokoll = Beweis der Abnahme** → Auch ohne Unterschrift kann abgenommen sein (durch Nutzung oder Fristablauf), das ist nur schwerer zu beweisen
- **Mit Abnahme → Gewährleistung läuft + Zahlung fällig** → Kritisch!
- **Bekannte Mängel immer ins Protokoll aufnehmen** → Wer einen bekannten Mangel bei der Abnahme nicht vorbehält (§ 640 Abs. 3 BGB), verliert dafür Nacherfüllung, Selbstvornahme, Minderung und Rücktritt (Schadensersatz bleibt)

### Selbsttest

<details>
<summary>Frage 1: Welche rechtliche Konsequenz hat die Unterzeichnung eines Abnahmeprotokolls?</summary>
1. Gefahrenübergang (Risiko wechselt zum Auftraggeber)
2. Beginn der Gewährleistungszeit
3. Fälligkeit der Rechnung/Zahlungsanspruch
4. Beweis der Leistungserbringung für Streitfall
</details>

<details>
<summary>Frage 2: Ein Unternehmen beauftragt die Installation von 20 Computern. Es werden nur 18 geliefert. Welche Mängelart liegt vor?</summary>
Minderlieferung. Quantitative Abweichung von der Vereinbarung.
</details>

<details>
<summary>Frage 3: Beim Abnahmeprotokoll wird ein Bug in der Software dokumentiert. Der Auftraggeber weigert sich, zu unterzeichnen. Kann der Auftragnehmer die Software trotzdem als "abgenommen" betrachten?</summary>
Nicht allein deshalb, weil er es möchte — aber die fehlende Unterschrift ist <strong>nicht</strong> das Ende der Sache. Drei Wege:
<br>1. <strong>Nachbesserung</strong> des Bugs, danach erneute Abnahme.
<br>2. <strong>Abnahme unter Vorbehalt</strong>: Unterschrift mit Vermerk "unter Vorbehalt der Nachbesserung bis TT.MM.JJJJ" — der Auftraggeber behält seine Mängelrechte (§ 640 Abs. 3 BGB).
<br>3. <strong>Abnahme ohne Unterschrift</strong>: Produktive Nutzung kann eine <strong>konkludente Abnahme</strong> sein, rechtlich genauso wirksam wie die unterschriebene. Hier reicht die Nutzung allein in der Regel nicht, denn der Auftraggeber hat den Bug gerügt und die Abnahme verweigert. Wenn der Auftragnehmer eine angemessene Frist setzt und der Auftraggeber die Abnahme nicht unter Angabe eines Mangels verweigert, greift die <strong>fiktive Abnahme</strong> (§ 640 Abs. 2 BGB). Hier greift sie nicht, weil der Bug als Mangel benannt ist.
<br>⚠️ Der Bug ist hier ein <strong>benannter</strong> Mangel — deshalb kann der Auftraggeber die Abnahme berechtigt verweigern, solange der Mangel wesentlich ist. Die Unterschrift bleibt für den Auftragnehmer das Ziel, weil sie <strong>beweisbar</strong> ist.
</details>

---

## 7.7 Leistungserbringung bewerten und dokumentieren können

**Einordnung:**  
Fragenkomplex 07, Taxonomiestufe Analyse und Evaluation. Schließt den Projektkreislauf und liefert Basis für Verbesserungen.

### Soll-Ist-Vergleich und Abweichungsanalyse

**Soll-Ist-Vergleich:**  
Gegenüberstellung vereinbarter (Soll) vs. tatsächlicher (Ist) Größen:

| Kriterium | Soll | Ist | Abweichung |
|-----------|------|-----|-----------|
| Umfang | 100 % | 100 % | keine ✓ |
| Zeitplan | 8 Wochen | 9 Wochen | 1 Woche Überschreitung ✗ |
| Budget | 50.000 EUR | 48.500 EUR | 1.500 EUR unterschritten ✓ |
| Qualität (Verfügbarkeit) | 99,5 % | 99,8 % | 0,3 Prozentpunkte besser ✓ |
| Fehleranzahl | max. 5 | 3 | 2 unter dem Limit ✓ |

**Abweichungsanalyse:**  
Warum gibt es Abweichungen? Ursachen identifizieren:

1. **Zeitverzug (+1 Woche über Plan):** Ursache: Kunde war 1 Woche nicht erreichbar zur Freigabe → Klassisch, externe Abhängigkeit
2. **Budget unterschritten (−1.500 EUR Abweichung):** Ursache: Einsatz eines Senior-Entwicklers (höherer Stundensatz, aber deutlich weniger Stunden) → Positiv, Effizienzgewinn
3. **Qualität übertroffen:** Ursache: Zusätzliche Testphase investiert (aus Eigeninitiative) → Gut, aber ggf. als Kalkulation nicht vorgesehen

### Nachkalkulation

(Verweis auf Modul 01: Kostenrechnung)

Die Nachkalkulation bewertet, wie wirtschaftlich das Projekt war:

**Formel:**  
⚠️ **Zwei Kennzahlen, die verwechselt werden — sie unterscheiden sich um genau 100 Punkte:**

| Kennzahl | Formel | im Beispiel unten |
|---|---|---|
| **Kostenerreichungsgrad** | Ist ÷ Soll × 100 % | **101,5 %** |
| **Kostenabweichung** | (Ist − Soll) ÷ Soll × 100 % | **+1,5 %** |

**Kostenerreichungsgrad in Worten:** Wie viel Prozent der geplanten Kosten sind tatsächlich angefallen?

⛔ **Wer nach „der prozentualen Abweichung" gefragt wird, meint die zweite Zeile.** Beide Werte
beschreiben dieselbe Lage, aber nur einer heißt Abweichung. Für Stunden gilt beides genauso
(Iststunden gegen Angebotsstunden).
⚠️ **Die Abweichung darf negativ sein** — ein Minus ist eine Kosten**unter**schreitung, kein
Rechenfehler.

**Bewertung am Erreichungsgrad:**
- < 100 % = wirtschaftlicher als geplant (beim Festpreis: Gewinn höher als kalkuliert). Bei sehr großer Unterschreitung prüfen, ob zu großzügig geplant wurde
- = 100 % = wie geplant kalkuliert
- > 100 % = unwirtschaftlicher als geplant (Kalkulation prüfen!)

### Zahlenbeispiel: Nachkalkulation

**Vorkalkulation (geplante Kosten):**
- Projektleiter: 10 h à 120 EUR
- Techniker: 30 h à 90 EUR
- **Gesamt: (10 × 120) + (30 × 90) = 1.200 + 2.700 = 3.900 EUR**

**Tatsächliche Aufwendungen:**
- Projektleiter: 12 h (2 h mehr wegen Kundenkommunikation) à 120 EUR
- Techniker: 28 h (2 h weniger, effizienter) à 90 EUR
- **Gesamt: (12 × 120) + (28 × 90) = 1.440 + 2.520 = 3.960 EUR**

**Nachkalkulation:**
- Abweichung: 3.960 EUR - 3.900 EUR = +60 EUR (Mehrkosten)
- Erreichungsgrad: (3.960 / 3.900) × 100 % = 101,5 % · **Abweichung: +60 / 3.900 = +1,5 %**
- **Bewertung:** 1,5 % über Plan → Leicht unwirtschaftlich, aber im Rahmen, wenn der Betrieb z. B. bis 5 % Abweichung akzeptiert

**Analyse:** Warum +60 EUR Mehrkosten?
- Projektleiter brauchte 2 h mehr (Kundenkommunikation war intensiver)
- Techniker sparte 2 h ein (effiziente Umsetzung)
- Netto: +60 EUR

**Kalkulation für Zukunft:** Kundentyp braucht intensivere Betreuung → In nächsten Angeboten bei der Projektleitung 20 % mehr Zeit einrechnen (hier waren es 12 h statt 10 h).

**Was bleibt als Gewinn?** Gewinn = Angebotspreis − Kosten. Angenommen, der Festpreis war 5.000 EUR (netto):
- geplanter Gewinn: 5.000 − 3.900 = **1.100 EUR**
- tatsächlicher Gewinn: 5.000 − 3.960 = **1.040 EUR**
- Rückgang: 60 EUR; 60 ÷ 1.100 × 100 % = **5,5 %**

⚠️ **Typische Falle:** Die Kosten stiegen nur um 1,5 %, der Gewinn sank aber um 5,5 %. Lesen Sie genau, **worauf** sich die Prozentzahl bezieht. Und: Was der Kunde zahlt, steht im Vertrag (Festpreis oder Stunden, manchmal mit Zuschlag); die Nachkalkulation zeigt nur, was der Auftrag gekostet hat.

### Lessons Learned

Systematische Dokumentation, was gut und schlecht lief:

| Was lief gut? | Was hätte besser sein können? | Maßnahme für nächstes Projekt |
|---------------|-------------------------------|------------------------------|
| Kundenkommunikation klar | Datenbeschaffung vom Kunden langsam | Frühzeitig Checkliste mit Kunde abstimmen |
| Technische Umsetzung zügig | Keine Testumgebung geplant | In Planung 1 Woche Testing einrechnen |
| Budget eingehalten | Schulung wurde unterschätzt | 4 h Schulung immer einkalkulieren |
| Dokumentation vollständig | – | Standard-Template für nächste Projekte |

**Nutzen:** Lessons Learned verhindern, dass gleiche Fehler wiederholt werden. Bessere Folgeprojekte stärken die Kundenbeziehung – das erhöht die Chance auf Nachfolgeaufträge (Kundenbindung). Lessons Learned sind damit ein Teil des kontinuierlichen Verbesserungsprozesses (KVP, japanisch Kaizen: Verbesserung in kleinen Schritten).

### Generierung von Nachfolgeaufträgen

Ein **Nachfolgeauftrag** ist ein weiterer Auftrag desselben Kunden, der sich aus einem abgeschlossenen Auftrag ergibt. Zufriedene Kunden sind die beste Quelle dafür:

**Cross-Selling**  
Der Kunde hat Problem A gelöst bekommen → Zeige Lösung für Problem B. Beispiel: "Sie haben jetzt modernes Netzwerk. Wie steht es mit Ihrer Cybersecurity?"

**Wartungsverträge**  
Nach Projektabschluss: Angebot eines SLA-Servicevertrags für laufende Wartung. Beispiel: "Für 500 EUR/Monat übernehmen wir 24/7-Monitoring, laufende Updates/Patches und Notfall-Support."
- **Inhalt:** Leistungen, SLA-Kennzahlen, Wartungsplan (feste Termine), Service-Credits, Laufzeit und Kündigung
- **Nutzen für den Anbieter:** regelmäßige Einnahmen (Recurring Revenue) und Kontakt zum Kunden. **Nutzen für den Kunden:** weniger Ausfälle, feste Ansprechpartner, planbare Kosten

**Upgrades und Erweiterungen (Up-Selling)**  
Bestehende Systeme erweitern oder aufwerten. Beispiel (höherwertige Variante): "Mit der nächsthöheren Lizenz-Edition bzw. einem leistungsstärkeren Server erhalten Sie mehr Funktionen und Reserven." Eine reine Mengenerweiterung ist etwas anderes: "Sie haben 100 User-Lizenzen. Mit 200 Lizenzen könnten Sie die Außenstelle anschließen."

**Zufriedenheit als Basis**  
Ohne positive Erfahrung keine Nachfolgeaufträge. Daher:
- Problemlos Abnahmeprotokoll unterzeichnen (Kunde zufrieden)
- Post-Project-Support anbieten (Fragen beantworten)
- Regelmäßiger Kontakt (Newsletter, Jahresgespräch)
- Kundenreferenzen einholen (später in Ausschreibungen verwenden)

### Praxisbeispiel: Komplette Nachkalkulation

**Projekt:** Windows 11-Migration für 100 PCs

**Geplant (Vorkalkulation):**
- Vorbereitung + Planung: 20 h
- Migration selbst: 80 h
- Testing und Dokumentation: 20 h
- Schulung: 10 h
- **Total: 130 h à 85 EUR = 11.050 EUR**

**Tatsächlich:**
- Vorbereitung: 18 h (2 h Ersparnis durch bessere Tools)
- Migration: 90 h (10 h mehr wegen Hardware-Inkompatibilität 5 PCs)
- Testing: 18 h (2 h Ersparnis durch Automation)
- Schulung: 12 h (2 h mehr, weil die Geschäftsführung mitgeschult werden wollte)
- **Total: 138 h à 85 EUR = 11.730 EUR**

**Nachkalkulation:**
- Abweichung: 11.730 - 11.050 = +680 EUR (Mehrkosten)
- Erreichungsgrad: (11.730 / 11.050) × 100 % = 106,2 % · **Abweichung: +680 / 11.050 = +6,2 %**
- **Bewertung:** 6,2 % über Plan → Leicht unwirtschaftlich

**Lessons Learned:**
- Hardware-Kompatibilität vor Projekt prüfen (wird in nächsten Angeboten berücksichtigt)
- Schulung für die Geschäftsführung extra einplanen
- Tools-Automation hat sich bewährt → Weiter nutzen

**Nachfolgeauftrag:**
- Kunde zufrieden → Wartungsvertrag angeboten: "500 EUR/Monat für 12 Monate" → Kunde akzeptiert
- Cross-Selling: "Jetzt auch Ihre Drucker ins Netzwerk?" → Neue Anfrage

### Typische IHK-Aufgabenstellungen

- Führen Sie einen Soll-Ist-Vergleich für ein gegebenes Projekt durch und analysieren Sie Abweichungen.
- Berechnen Sie die Nachkalkulation und bewerten Sie die Wirtschaftlichkeit.
- Dokumentieren Sie Lessons Learned für ein Projekt und leiten Sie Verbesserungen ab.
- Wie gewinnen Sie aus zufriedenen Kunden Nachfolgeaufträge?

### Merksätze

- **Soll-Ist-Vergleich = Transparenz über die Projektleistung** → Basis für kontinuierliche Verbesserung
- **Nachkalkulation > 100 % = Mehrkosten, Gewinn sinkt** → Verlust erst, wenn die Istkosten den Angebots-/Festpreis übersteigen; Kalkulationen überprüfen und anpassen
- **Lessons Learned vermeiden Wiederholungsfehler** → Systematisch dokumentieren
- **Zufriedener Kunde = beste Quelle für neue Aufträge** → In Nachbetreuung investieren

### Selbsttest

<details>
<summary>Frage 1: Ihre Vorkalkulation für ein Projekt ergibt Kosten von 10.000 EUR. Die Nachkalkulation ergibt 11.200 EUR. War das Projekt wirtschaftlich?</summary>
Nein. Kostenerreichungsgrad (11.200 / 10.000) × 100 % = 112 %: Das Projekt hat 1.200 EUR (12 %) mehr gekostet als kalkuliert → Mehrkosten, der Gewinn sinkt. Ein Verlust entsteht erst, wenn die Istkosten den Angebots- bzw. Festpreis übersteigen. Ursache ermitteln und in nächsten Angeboten berücksichtigen.
</details>

<details>
<summary>Frage 2: Nennen Sie drei Elemente einer Lessons-Learned-Dokumentation.</summary>
1. Was lief gut?
2. Was hätte besser sein können?
3. Konkrete Maßnahmen für nächste Projekte
(Optional: Risiken, die hätten verhindert werden können)
</details>

<details>
<summary>Frage 3: Ein Projekt war technisch erfolgreich, aber 20 % über Budget. Was tun Sie?</summary>
1. Ursachen analysieren (Nachkalkulation)
2. Prüfen, ob der Kunde den Mehraufwand verursacht hat, z. B. durch Änderungen. Beim Festpreis kommt in der Regel nur dann eine Zusatzrechnung in Frage (Change Request = Änderungsantrag)
3. Lessons Learned dokumentieren
4. Kalkulation überprüfen und in ähnlichen Projekten einen Puffer einrechnen
</details>

<details>
<summary>Frage 4: Welcher Unterschied besteht zwischen Cross-Selling und Wartungsvertrag?</summary>
Cross-Selling: ein ergänzendes Produkt aus einem anderen Bereich (Netzwerk → Sicherheitslösung). Up-Selling (Upselling): eine höherwertige Variante desselben Produkts. Wartungsvertrag: Laufende Betreuung des bestehenden Systems nach Projektabschluss (Recurring Revenue).
</details>

---

## Zusammenfassung Modul 07

| Thema | Kernpunkt | Merkregel |
|-------|-----------|-----------|
| 7.1 Verträge | Werkvertrag = Erfolg, Dienstvertrag = Bemühen | Ist ein Ergebnis oder eine Tätigkeit versprochen? |
| 7.2 Ziele | Ökonomisch, ökologisch, sozial | Leitbild bestimmt Maßnahmen |
| 7.3 Umsetzung | Onsite vs. Remote | Kundenvorgaben sind Nebenbedingungen |
| 7.4 Organisation | Einlinie, Mehrlinie, Matrix | Klare Vollmachten vermeiden Konflikte |
| 7.5 Veränderung | Chancen betonen, Multiplikatoren nutzen | Widerstand ist normal; proaktiv kommunizieren |
| 7.6 Übergabe | Abnahmeprotokoll dokumentiert Mängel | Abnahme (auch ohne Unterschrift) = Gefahrenübergang + Fälligkeit |
| 7.7 Bewertung | Soll-Ist, Nachkalkulation, Lessons Learned | Zufriedenheit schafft Nachfolgeaufträge |

---

**Viel Erfolg bei der Vorbereitung!**
`,"08":`# Modul 08 – Wirtschafts- und Sozialkunde

**Fragenkomplex:** Wirtschafts- und Sozialkunde (WiSo) – eigener Prüfungsbereich der Abschlussprüfung Teil 2  
**Prüfungsteil:** **AP2 / WiSo, für AP1 nicht prüfungsrelevant**  
**Basis:** IHK-Prüfungskatalog Fachinformatiker/-in, 2. Auflage 2024, Teil 2 Wirtschafts- und Sozialkunde (T2-WiSo)  
**Rechtsstand:** 02.12.2026 (u. a. BBiG mit Textform seit 1.8.2024, BetrVG nach dem Betriebsrätemodernisierungsgesetz 2021)

## Überblick
Dieses Modul ist das einzige AP2-Modul des Kurses. Es behandelt das Arbeits- und Ausbildungsrecht (Ausbildungsvertrag, Rechte und Pflichten,
Arbeitsschutz, Kündigung), die Mitbestimmung und das Tarifrecht sowie die handelsrechtlichen und betriebswirtschaftlichen Grundlagen
(Kaufmann, Firma, Handelsregister, Rechtsformen, Führung, Organisation, Vertragsanbahnung). In der AP1 kommt WiSo nicht als eigener
Bereich vor; wirtschaftliche Themen der AP1 stehen in den Modulen 02, 03 und 07. Wo ein Grundbegriff schon dort erklärt ist (Vollmachten
und Aufgabenanalyse in **Modul 07, Abschnitt 7.4**), führt dieses Modul nur die WiSo-Vertiefung und verweist zurück.

## Inhaltsverzeichnis
- [8.1 Berufsausbildung im dualen System und Ausbildungsvertrag](#81-ausbildung-bbig)
- [8.2 Rechte und Pflichten im Ausbildungsverhältnis](#82-rechte-pflichten)
- [8.3 Arbeitsschutz, Arbeitszeit und Urlaub](#83-arbeitsschutz-arbeitszeit)
- [8.4 Beendigung und Kündigung](#84-kuendigung)
- [8.5 Mitbestimmung: Betriebsrat und JAV](#85-mitbestimmung)
- [8.6 Tarifrecht](#86-tarifrecht)
- [8.7 Kaufmann, Firma und Handelsregister](#87-kaufmann-firma)
- [8.8 Rechtsformen](#88-rechtsformen)
- [8.9 Führung, Organisation und Vertragsanbahnung](#89-fuehrung-organisation)

---

## 8.1 Berufsausbildung im dualen System und Ausbildungsvertrag {#81-ausbildung-bbig}

**Einordnung:**  
Fragenkomplex 08 (WiSo), Taxonomiestufe Wissen und Verständnis. AP2 / WiSo, für AP1 nicht prüfungsrelevant. Dieser Abschnitt erklärt, wer die Ausbildung trägt, was im Ausbildungsvertrag stehen muss, wie lange die Probezeit dauert und wie Berufsschule und Prüfungen auf die Arbeitszeit wirken. Rechtsgrundlage ist das Berufsbildungsgesetz (BBiG), Stand nach der Änderung zum 1.8.2024 (BVaDiG).

### Das duale System: drei Akteure, getrennte Aufgaben
Die Ausbildung findet an zwei Lernorten statt (daher *dual*): im **Ausbildungsbetrieb** und in der **Berufsschule**. Die **Kammer** (IHK bzw. Handwerkskammer, das BBiG nennt sie die zuständige Stelle) sorgt dafür, dass beides ordnungsgemäß läuft.

| Akteur | Aufgabe | Beispiel Fachinformatiker |
|---|---|---|
| **Ausbildungsbetrieb** | Vermittelt praktische Fertigkeiten und fachliche Kenntnisse nach Ausbildungsordnung und betrieblichem Ausbildungsplan | Server einrichten, Tickets bearbeiten, Netzwerk dokumentieren |
| **Berufsschule** | Vermittelt theoretische Inhalte und allgemeine Bildung nach Rahmenlehrplan der Länder | Lernfelder, Wirtschafts- und Sozialkunde |
| **Kammer** | Überwacht und berät die Ausbildung (§ 76 BBiG), führt das Verzeichnis der Berufsausbildungsverhältnisse (§ 34 BBiG), errichtet die Prüfungsausschüsse | Eintragung des Vertrags, Ausbildungsberatung, Prüfungsorganisation |
| **Prüfungsausschuss der Kammer** | Nimmt die Zwischen- und Abschlussprüfungen ab und stellt das Ergebnis fest | Bewertung der Abschlussprüfung |

Zwei Abgrenzungen, die in Zuordnungsaufgaben als Falle vorkommen:
- Die Kammer **genehmigt keine Ausbildungspläne**. Sie überwacht die Durchführung und berät. Der betriebliche Ausbildungsplan wird dem Vertrag beigefügt, aber nicht von der Kammer genehmigt.
- Das **Bundesinstitut für Berufsbildung (BIBB)** gehört nicht zu den drei Akteuren. Es forscht und begleitet die Entwicklung von Ausbildungsordnungen, es bildet nicht aus und nimmt keine Prüfungen ab.

Die **Ausbildungsordnung** (für den Betrieb) erlässt der Bund, der **Rahmenlehrplan** (für die Berufsschule) kommt von den Ländern. Beide sind aufeinander abgestimmt. Wer ausbildet, braucht eine **Ausbildereignung** (persönlich und fachlich, §§ 28–30 BBiG), siehe Abschnitt 8.2.

### Ausbildungsvertrag: Abschluss, Textform und Mindestinhalt
Der Berufsausbildungsvertrag wird zwischen dem **Ausbildenden** (Betrieb) und dem **Auszubildenden** geschlossen. Bei Minderjährigen sind zusätzlich die gesetzlichen Vertreter (meist die Eltern) beteiligt, ihre Zustimmung wird gebraucht.

**Der Stand seit 1.8.2024 (§ 11 BBiG):**
- Der Vertrag selbst kommt durch Einigung zustande. Der Ausbildende muss aber den **wesentlichen Inhalt** unverzüglich nach Vertragsschluss, **spätestens vor Beginn der Ausbildung, in Textform** abfassen. Textform heißt: auf Papier oder elektronisch (z. B. PDF per E-Mail), dauerhaft les- und speicherbar. Eine eigenhändige Unterschrift ist dafür nicht mehr vorgeschrieben.
- Bei elektronischer Abfassung muss der Ausbildende den Zugang beim Auszubildenden (und bei Minderjährigen bei den gesetzlichen Vertretern) dokumentieren können.
- Früher stand dort die Schriftform mit Ausschluss der elektronischen Form. Aufgaben, die noch **schriftlich** als Pflicht für den Ausbildungsvertrag verlangen, folgen dem alten Stand.

⚠️ **Nicht verwechseln:** Die Textform gilt für die **Abfassung des Ausbildungsvertrags**. Die **Kündigung** verlangt weiter die **Schriftform** (§ 22 Abs. 3 BBiG, § 623 BGB), siehe Abschnitt 8.4.

**Mindestinhalt** (§ 11 BBiG, die Aufzählung nennt unter anderem), sinngemäß:
- Name und Anschrift des Ausbildenden und des Auszubildenden (bei Minderjährigen auch der gesetzlichen Vertreter)
- Art, sachliche und zeitliche Gliederung sowie Ziel der Berufsausbildung, insbesondere der angestrebte Beruf
- Beginn und Dauer der Berufsausbildung
- Ausbildungsstätte und Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte
- Dauer der täglichen Ausbildungszeit
- Dauer der Probezeit
- Zahlung und Höhe der Vergütung sowie Vergütung oder Ausgleich von Überstunden, Dauer des Urlaubs
- Form des Ausbildungsnachweises (Berichtsheft, § 13 Satz 2 Nr. 7 BBiG)
- Voraussetzungen, unter denen der Vertrag gekündigt werden kann
- Hinweis auf anzuwendende Tarifverträge und Betriebsvereinbarungen

**Nicht** zum Mindestinhalt gehören Steuernummer, Bankverbindung, Sozialversicherungsnummer, Schulabschluss oder Handelsregisternummer (typische falsche Lückenwörter).

**Vergütung und Geltungsbereich:** Der Ausbildende muss eine **angemessene Vergütung** zahlen (§ 17 BBiG, Einzelheiten in Abschnitt 8.2). Sie ist keine freiwillige Leistung. Das BBiG gilt **unabhängig vom Alter** der Auszubildenden, bei Minderjährigen kommt zusätzlich das Jugendarbeitsschutzgesetz hinzu.

**Nichtige (von Anfang an unwirksame) Vereinbarungen (§ 12 BBiG):** Dazu gehören u. a. Abreden, die den Auszubildenden für die Zeit nach der Ausbildung in der Berufsausübung beschränken (Ausnahme: Übernahmeabrede in den letzten sechs Monaten), Vertragsstrafen und pauschalierter Schadensersatz (ein vorab festgelegter Betrag, egal wie hoch der Schaden wirklich ist).

**Eintragung:** Der Ausbildende reicht den Vertrag bei der Kammer ein, die ihn in das **Verzeichnis der Berufsausbildungsverhältnisse** einträgt (§ 34 BBiG). Das ist keine Aufgabe der Agentur für Arbeit und nicht das Handelsregister. Die Eintragung ist eine **Voraussetzung für die Zulassung zur Abschlussprüfung** (§ 43 BBiG). Fehlt sie aus einem Grund, den der Auszubildende nicht zu vertreten hat, etwa weil der Betrieb sie versäumt hat, wird er trotzdem zugelassen, wenn die übrigen Voraussetzungen erfüllt sind (§ 43 Abs. 1 Nr. 3 BBiG).

### Probezeit
Das Berufsausbildungsverhältnis beginnt mit der Probezeit. Sie muss **mindestens einen Monat** und darf **höchstens vier Monate** betragen (§ 20 BBiG, die Vorschrift hat keine Absätze). Die genaue Dauer steht im Ausbildungsvertrag. Ein Vorvertrag macht sie nicht entbehrlich, und länger als vier Monate (etwa sechs oder zwölf) darf sie nicht vereinbart werden.

Während der Probezeit kann **jede Seite jederzeit ohne Frist und ohne Angabe von Gründen** kündigen (§ 22 Abs. 1 BBiG). Das gilt für Betrieb und Auszubildenden gleichermaßen. Nach der Probezeit gilt das strengere Recht aus Abschnitt 8.4.

⚠️ **Typische Falle:** Die Probezeit der **Ausbildung** (1 bis 4 Monate) ist nicht die Probezeit im **Arbeitsverhältnis** (höchstens 6 Monate, Frist zwei Wochen, Abschnitt 8.4). Antworten mit sechs Monaten oder zwei Wochen gehören zum Arbeitsverhältnis.

### Berufsschule, Freistellung und Anrechnung (§ 15 BBiG)
Der Ausbildende muss den Auszubildenden für die Berufsschule und für Prüfungen **freistellen** (bezahlt) und diese Zeiten **auf die Ausbildungszeit anrechnen**. Der Stand seit 1.8.2024:

- **Anrechnung der Berufsschulzeit:** Angerechnet werden die Unterrichtszeit **einschließlich der Pausen** und die **notwendigen Wegezeiten** zwischen Berufsschule und Ausbildungsstätte (§ 15 Abs. 2 Nr. 1 BBiG). Die Wegezeit ist neu seit 1.8.2024.
- **Langer Berufsschultag:** Hat ein Berufsschultag **mehr als fünf Unterrichtsstunden von mindestens je 45 Minuten**, wird er **einmal pro Woche** mit der **durchschnittlichen täglichen Ausbildungszeit** angerechnet. An diesem Tag muss der Auszubildende nicht mehr in den Betrieb. Ein zweiter langer Berufsschultag in derselben Woche zählt nur mit der tatsächlichen Unterrichtszeit samt Pausen und notwendiger Wegezeit.
- **Blockunterricht:** In Berufsschulwochen mit mindestens 25 Unterrichtsstunden an mindestens fünf Tagen wird die Woche mit der durchschnittlichen wöchentlichen Ausbildungszeit angerechnet.
- **Prüfungen:** Für die Teilnahme an Zwischen- und Abschlussprüfungen (bei der gestreckten Prüfung auch Teil 1) und an Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte wird bezahlt freigestellt.
- **Arbeitstag vor der schriftlichen Abschlussprüfung:** Seit der Gesetzesänderung (Novelle) zum 1.1.2020 hat **jeder** Auszubildende, nicht nur Jugendliche unter 18, an dem Arbeitstag frei, der der **schriftlichen** Abschlussprüfung unmittelbar vorangeht (§ 15 Abs. 1 Satz 2 Nr. 5 BBiG). Das gilt bei der gestreckten Prüfung auch vor dem schriftlichen Teil 1. Der Tag direkt vor der Prüfung muss aber ein Arbeitstag sein: Bei einer Prüfung am Montag nach einem arbeitsfreien Wochenende, nach einem Feiertag oder nach einem Berufsschultag gibt es nach Auslegung mehrerer IHKs keinen zusätzlichen freien Tag. Für Auszubildende unter 18 stehen Freistellung und derselbe freie Tag stattdessen in den §§ 9 und 10 JArbSchG (§ 15 Abs. 3 BBiG).
- **Kein allgemeiner Lerntag:** Einen gesetzlichen Anspruch auf mehrere Lerntage vor der Prüfung gibt es **nicht**. Tarifvertrag, Betriebsvereinbarung oder Ausbildungsvertrag können mehr gewähren.

**Rechenbeispiel (40-Stunden-Woche an 5 Tagen, durchschnittliche tägliche Ausbildungszeit 8 Stunden):**
- Montag: 6 Unterrichtsstunden, also ein langer Berufsschultag, angerechnet mit 8 Stunden, kein Betrieb.
- Dienstag: 3 Zeitstunden Unterricht einschließlich Pausen plus 1 Stunde notwendiger Weg zum Betrieb, angerechnet mit 4 Stunden, danach 4 Stunden im Betrieb.
- Mittwoch bis Freitag: je 8 Stunden im Betrieb.
- Im Betrieb bleiben 40 − 8 − 4 = **28 Stunden**. Probe: Dienstag 4 + Mittwoch bis Freitag 3 × 8 = 4 + 24 = 28.

### Gestreckte Abschlussprüfung
Bei Fachinformatikern ist die Abschlussprüfung **gestreckt** (§ 5 Abs. 2 BBiG, § 44 BBiG und Ausbildungsordnung): Sie besteht aus **Teil 1** (AP1) und **Teil 2** (AP2). Teil 1 findet im vierten Ausbildungshalbjahr statt (zweite Hälfte des zweiten Ausbildungsjahres) und **ersetzt die Zwischenprüfung**, ist aber schon ein Teil der Abschlussprüfung.
- **Gewichtung:** Teil 1 zählt mit **20 %**, Teil 2 mit **80 %** zum Gesamtergebnis. Die Gewichtung der Prüfungsbereiche innerhalb von Teil 2 regelt die Ausbildungsordnung.
- Die **Berufsschulnoten** fließen nicht in das Prüfungsergebnis ein.
- Die Zulassung zur Abschlussprüfung setzt u. a. die zurückgelegte Ausbildungszeit, vorgelegte Ausbildungsnachweise (Berichtsheft, Abschnitt 8.2) und die Eintragung im Verzeichnis voraus (§ 43 BBiG).
- Das Ausbildungsverhältnis endet mit Ablauf der Ausbildungsdauer, bei vorzeitigem Bestehen mit Bekanntgabe des Ergebnisses durch den Prüfungsausschuss. Besteht der Auszubildende nicht, kann er die Verlängerung bis zur nächstmöglichen Wiederholungsprüfung verlangen, höchstens um ein Jahr (§ 21 BBiG). Es braucht dafür keine Kündigung.

### Praxisbeispiel
Eine Auszubildende zur Fachinformatikerin für Systemintegration startet am 1. August in einem Systemhaus. Der Betrieb schickt ihr Mitte Juli den Vertrag als PDF per E-Mail und dokumentiert den Eingang (Textform, § 11 BBiG, rechtzeitig vor Beginn). Die Probezeit beträgt vier Monate. Die Kammer trägt den Vertrag in das Verzeichnis der Berufsausbildungsverhältnisse ein. Berufsschule ist montags (6 Unterrichtsstunden, langer Berufsschultag, angerechnet mit der durchschnittlichen täglichen Ausbildungszeit) und dienstags (3 Stunden plus 1 Stunde Fahrt in den Betrieb, angerechnet mit 4 Stunden). Am Arbeitstag vor der schriftlichen AP1 ist sie freigestellt, weil das seit 2020 für alle Auszubildenden gilt. Zwei zusätzliche Lerntage bekäme sie nur, wenn Tarifvertrag, Betriebsvereinbarung oder Ausbildungsvertrag das vorsehen.

### Typische IHK-Aufgabenstellungen
- Ordnen Sie Betrieb, Berufsschule, Kammer und Prüfungsausschuss ihre Aufgaben im dualen System zu.
- Ergänzen Sie die Mindestinhalte des Ausbildungsvertrags (Name und Anschrift der Parteien, Art und Dauer, tägliche Ausbildungszeit, Vergütung).
- In welcher Form ist der wesentliche Vertragsinhalt abzufassen, und wo wird der Vertrag eingetragen?
- Wie lang darf die Probezeit sein, und was gilt für die Kündigung in dieser Zeit?
- Wie viele Stunden Ausbildungszeit werden bei einem Berufsschultag mit Wegezeit angerechnet (Rechenaufgabe)?
- Darf der Betrieb die Freistellung am Tag vor der schriftlichen Prüfung verweigern? Gibt es zwei Lerntage?
- Mit welchem Prozentsatz zählen AP1 und AP2 zur Gesamtnote?

### Merksätze
- **Dual = Betrieb (Praxis) + Berufsschule (Theorie), Kammer überwacht und prüft.** Die Kammer genehmigt keine Ausbildungspläne.
- **Vertrag in Textform, spätestens vor Ausbildungsbeginn.** Eintragung bei der Kammer, nicht bei der Agentur für Arbeit.
- **Probezeit 1 bis 4 Monate, in dieser Zeit fristlos und ohne Grund kündbar.**
- **Berufsschule zählt mit Pausen und Wegezeit, der lange Berufsschultag (mehr als 5 Unterrichtsstunden) einmal pro Woche mit dem Tagesdurchschnitt.**
- **Freier Arbeitstag vor der schriftlichen Abschlussprüfung für alle, aber kein gesetzlicher Anspruch auf mehrere Lerntage.**
- **Gestreckte Prüfung: AP1 20 %, AP2 80 %.**

### Selbsttest

<details>
<summary>Frage 1: Welche Aufgaben haben Betrieb, Berufsschule und Kammer im dualen System?</summary>
Der Betrieb vermittelt die praktischen Fertigkeiten und fachlichen Kenntnisse, die Berufsschule die theoretischen Inhalte und die allgemeine Bildung. Die Kammer überwacht und berät die Ausbildung, führt das Verzeichnis der Berufsausbildungsverhältnisse und errichtet die Prüfungsausschüsse, die die Zwischen- und Abschlussprüfungen abnehmen. Das BIBB gehört nicht dazu.
</details>

<details>
<summary>Frage 2: In welcher Form ist der Ausbildungsvertrag abzufassen, und wann spätestens?</summary>
Der wesentliche Vertragsinhalt ist in Textform abzufassen (Papier oder elektronisch), unverzüglich nach Vertragsschluss und spätestens vor Beginn der Ausbildung (§ 11 BBiG, Stand seit 1.8.2024). Eingetragen wird er bei der zuständigen Kammer im Verzeichnis der Berufsausbildungsverhältnisse.
</details>

<details>
<summary>Frage 3: Ein Betrieb vereinbart eine Probezeit von sechs Monaten. Ist das zulässig? Wie ist die Kündigung in dieser Zeit?</summary>
Nein. Die Probezeit muss mindestens einen und darf höchstens vier Monate dauern (§ 20 BBiG). In der Probezeit kann jede Seite jederzeit ohne Frist und ohne Angabe von Gründen kündigen (§ 22 Abs. 1 BBiG).
</details>

<details>
<summary>Frage 4: 40-Stunden-Woche, 5 Tage. Montag 6 Unterrichtsstunden. Dienstag 3 Stunden Unterricht einschließlich Pausen und 1 Stunde Weg in den Betrieb. Wie viele Stunden bleiben im Betrieb?</summary>
Montag zählt als langer Berufsschultag mit der durchschnittlichen täglichen Ausbildungszeit von 8 Stunden. Dienstag werden 3 + 1 = 4 Stunden angerechnet. Im Betrieb bleiben 40 − 8 − 4 = 28 Stunden (Dienstag 4, Mittwoch bis Freitag je 8).
</details>

<details>
<summary>Frage 5: Der Betrieb verweigert einem 19-jährigen Azubi die Freistellung am Arbeitstag vor der schriftlichen AP1 und zwei weitere Lerntage. Was gilt?</summary>
Die Freistellung für die Prüfung selbst und für den Arbeitstag unmittelbar vor der schriftlichen Abschlussprüfung steht seit 2020 jedem Auszubildenden zu, auch Volljährigen, und bei der gestreckten Prüfung auch vor Teil 1 (§ 15 BBiG). Verweigert der Betrieb das, ist das unzulässig. Weitere Lerntage gibt es nur, wenn Tarifvertrag, Betriebsvereinbarung oder Ausbildungsvertrag sie vorsehen.
</details>

<details>
<summary>Frage 6: Mit wie viel Prozent zählen AP1 und AP2 bei der gestreckten Abschlussprüfung?</summary>
AP1 mit 20 %, AP2 mit 80 %.
</details>

---

## 8.2 Rechte und Pflichten im Ausbildungsverhältnis {#82-rechte-pflichten}

**Einordnung:**  
Fragenkomplex 08 (WiSo), Taxonomiestufe Wissen und Verständnis sowie Anwendung auf Fälle. AP2 / WiSo, für AP1 nicht prüfungsrelevant. Hier geht es um die gegenseitigen Pflichten aus den §§ 13 bis 17 BBiG und um die Frage, was ein Betrieb einem Auszubildenden übertragen darf.

### Pflichten des Auszubildenden (§ 13 BBiG)
Der Auszubildende hat sich zu bemühen, die Handlungsfähigkeit zu erwerben, die zum Erreichen des Ausbildungsziels nötig ist. Dazu gehören, sinngemäß:
- ihm aufgetragene Aufgaben **sorgfältig ausführen** und an Ausbildungsmaßnahmen und der **Berufsschule** teilnehmen (Lernpflicht),
- **Weisungen** befolgen, die im Rahmen der Berufsausbildung erteilt werden, und die **Ordnung** der Ausbildungsstätte beachten,
- Werkzeuge, Maschinen und Einrichtungen **pfleglich behandeln**,
- über **Betriebs- und Geschäftsgeheimnisse** Stillschweigen bewahren,
- einen **Ausbildungsnachweis (Berichtsheft)** führen (§ 13 Satz 2 Nr. 7 BBiG).

Die Weisungsgebundenheit ist **begrenzt**: Der Auszubildende folgt Weisungen nur, soweit sie im Rahmen der Ausbildung liegen. Eine Anweisung, die mit dem Ausbildungszweck nichts zu tun hat, muss er nicht befolgen.

### Pflichten des Ausbildenden (§§ 14–17 BBiG)
Der **Ausbildende** ist der Betrieb. Er bildet selbst aus oder beauftragt ausdrücklich einen geeigneten **Ausbilder** (§ 14 Abs. 1 Nr. 2 BBiG). Seine Pflichten, sinngemäß:

| Pflicht | Inhalt | Norm |
|---|---|---|
| **Fachgerechte Ausbildung** | Das Ausbildungsziel in einer geeigneten Ausbildungsstätte planmäßig, zeitlich und sachlich gegliedert so vermitteln, dass es in der vorgesehenen Zeit erreicht wird | § 14 Abs. 1 Nr. 1 BBiG |
| **Kostenlose Ausbildungsmittel** | Werkzeuge, Werkstoffe und Fachliteratur kostenlos bereitstellen, soweit für Ausbildung und Prüfungen erforderlich | § 14 Abs. 1 Nr. 3 BBiG |
| **Zum Berufsschulbesuch anhalten** und dafür **freistellen** | Freistellung und Anrechnung, siehe Abschnitt 8.1 | § 14 Abs. 1 Nr. 4, § 15 BBiG |
| **Charakterliche Förderung** | Auszubildende nicht sittlich oder körperlich gefährden | § 14 Abs. 1 Nr. 5 BBiG |
| **Ausbildungsnachweis begleiten** | Zum Führen des Berichtshefts anhalten, es **regelmäßig durchsehen** und Gelegenheit geben, es **am Arbeitsplatz** zu führen | § 14 Abs. 2 BBiG |
| **Nur ausbildungsdienliche Aufgaben** | Nur Aufgaben übertragen, die dem Ausbildungszweck dienen und den körperlichen Kräften angemessen sind | § 14 Abs. 3 BBiG |
| **Angemessene Vergütung** | Mit fortschreitender Ausbildung, mindestens jährlich ansteigend; gesetzliche Mindestausbildungsvergütung seit 1.1.2020 | § 17 BBiG |
| **Zeugnis** | Zum Ende der Ausbildung ein Zeugnis ausstellen | § 16 BBiG |
| **Eignung** | Wer ausbildet, braucht persönliche und fachliche Eignung | §§ 28–30 BBiG |
| **Vertrag abfassen** | Wesentlichen Inhalt in Textform vor Beginn | § 11 BBiG |

**Vergütung:** Eurobeträge der Mindestvergütung ändern sich jährlich und werden hier nicht gelernt. Wichtig sind die Regeln: **angemessen**, **jährlich steigend** und **nicht unter der gesetzlichen Mindestausbildungsvergütung** (§ 17 BBiG). Sie wird auch bei Freistellung fortgezahlt (§ 19 BBiG), ebenso bei Krankheit, dann bis zu sechs Wochen (Entgeltfortzahlungsgesetz, EFZG).

### Das Berichtsheft (Ausbildungsnachweis)
- **Pflicht des Auszubildenden:** Er führt den Ausbildungsnachweis schriftlich oder elektronisch (§ 13 Satz 2 Nr. 7 BBiG). Üblich ist wöchentlich oder täglich.
- **Pflicht des Betriebs:** Er hält zum Führen an, gibt Zeit und Gelegenheit **während der Ausbildungszeit** am Arbeitsplatz und **sieht es regelmäßig durch** (§ 14 Abs. 2 BBiG). Das Durchsehen und Abzeichnen macht der **Ausbildende bzw. Ausbilder**, nicht der Betriebsrat und nicht der Berufsschullehrer.
- **Folge:** Der vorgelegte Ausbildungsnachweis gehört zu den Voraussetzungen für die **Zulassung zur Abschlussprüfung** (§ 43 BBiG). Das Berichtsheft ist also nicht freiwillig.

### Ausbildungsfremde Tätigkeiten
Dem Auszubildenden dürfen nur Aufgaben übertragen werden, die dem **Ausbildungszweck** dienen (§ 14 Abs. 3 BBiG). Typisch **unzulässig**:
- **private Besorgungen** für den Ausbilder (Einkaufen, privater Faxversand),
- Aufträge für **private Kunden** des Ausbilders,
- dauerhaft berufsfremde Arbeiten, z. B. regelmäßig **Pakete ausliefern** in einem IT-Systemhaus.

**Grenzfälle:** Aufträge des regulären Geschäftsbetriebs sind zulässig, soweit sie für den Ausbildungsberuf relevant sind. Eine kurzzeitige, gelegentliche Mithilfe (Aufräumen nach dem Projekt) ist nicht ausgeschlossen, wenn sie das Ausbildungsziel nicht gefährdet. Reine Hilfsarbeiten als Dauerzustand sind dagegen unzulässig.

**Was der Auszubildende tun kann:**
- die Tätigkeit **ablehnen**, soweit sie ausbildungsfremd ist, und sich beschweren,
- zuerst den **Ausbilder** oder die Geschäftsleitung ansprechen,
- sich an die **Jugend- und Auszubildendenvertretung (JAV)** oder den **Betriebsrat** wenden, sofern vorhanden (Abschnitt 8.5),
- die **Ausbildungsberatung der Kammer** einschalten, die die Ausbildung überwacht und beraten muss (§ 76 BBiG).

Der Verstoß gegen § 14 BBiG kann als **Ordnungswidrigkeit** verfolgt werden (§ 101 BBiG); im Extremfall kann die zuständige Behörde dem Betrieb das Ausbilden untersagen (§ 33 BBiG).

### Überstunden und Mehrarbeit
- Überstunden sind in der Ausbildung **unüblich** und nur im Ausnahmefall zulässig, wenn sie dem Ausbildungszweck dienen. Ein Auszubildender ist keine billige Arbeitskraft.
- **Ausgleich:** Eine Beschäftigung über die vereinbarte regelmäßige tägliche Ausbildungszeit hinaus ist **besonders zu vergüten oder durch entsprechende Freizeit auszugleichen** (§ 17 Abs. 7 BBiG). Das Gesetz nennt keinen festen Zuschlag, Tarifverträge können Zuschläge vorsehen.
- **Jugendliche unter 18:** Es gelten zusätzlich die Grenzen des JArbSchG (in der Regel höchstens 8 Stunden täglich, 40 Stunden wöchentlich, § 8 JArbSchG). Mehrarbeit ist nur in engen Ausnahmen zulässig und binnen drei Wochen durch Freizeit auszugleichen (§ 21 JArbSchG). Siehe Abschnitt 8.3.

⚠️ **Typische Falle:** **Ausbildender** und **Ausbilder** sind nicht dasselbe. Der Ausbildende ist der Betrieb als Vertragspartner, der Ausbilder ist die Person, die im Auftrag des Betriebs ausbildet. Die Pflichten aus dem Vertrag treffen den Ausbildenden.

### Praxisbeispiel
Ein Systemhaus setzt eine Auszubildende zur Fachinformatikerin wöchentlich mehrere Stunden als Botin ein, sie soll Pakete zu Kunden bringen. Das dient dem Ausbildungsziel nicht und verstößt gegen § 14 Abs. 3 BBiG. Sie spricht zuerst mit dem Ausbilder, bleibt das folgenlos, wendet sie sich an die JAV oder den Betriebsrat und an die Ausbildungsberatung der Kammer. Ein anderer Fall: Der Ausbilder lässt am Montag, dem Arbeitstag vor der schriftlichen Prüfung am Dienstag, einen Auszubildenden für sich einkaufen und einen privaten Kundenauftrag bearbeiten. Beides ist ausbildungsfremd, und zusätzlich steht dem Auszubildenden an diesem Tag die Freistellung vor der schriftlichen Prüfung zu (Abschnitt 8.1). Bleibt ein Auszubildender wegen eines dringenden Kundentermins zwei Stunden länger, muss der Betrieb das vergüten oder durch Freizeit ausgleichen.

### Typische IHK-Aufgabenstellungen
- Ordnen Sie Rechte und Pflichten dem Auszubildenden oder dem Ausbildungsbetrieb zu.
- Nennen Sie mindestens vier Pflichten des Ausbildenden und begründen Sie, warum sie wichtig sind.
- Wer führt das Berichtsheft, wer kontrolliert es, und welche Folge hat es für die Prüfung?
- Darf ein Azubi zum Paketeausliefern oder für private Besorgungen eingesetzt werden? An wen kann er sich wenden?
- Wie sind Überstunden von Auszubildenden auszugleichen?

### Merksätze
- **Azubi: lernen, Weisungen im Ausbildungsrahmen befolgen, Berichtsheft führen, Geheimnisse wahren.**
- **Betrieb: ausbilden, Mittel kostenlos stellen, freistellen, angemessen vergüten, Berichtsheft durchsehen.**
- **Nur Aufgaben mit Ausbildungszweck (§ 14 Abs. 3 BBiG)**, private Besorgungen und private Kundenaufträge sind unzulässig.
- **Beschwerdeweg: Ausbilder, JAV oder Betriebsrat, Ausbildungsberatung der Kammer.**
- **Überstunden: besondere Vergütung oder Freizeitausgleich, kein gesetzlicher Zuschlagssatz.**

### Selbsttest

<details>
<summary>Frage 1: Wer muss das Berichtsheft führen, wer sieht es durch, und welche Rolle spielt es für die Prüfung?</summary>
Der Auszubildende führt den Ausbildungsnachweis (§ 13 Satz 2 Nr. 7 BBiG). Der Ausbildende, meist der Ausbilder, hält dazu an, gibt Zeit während der Ausbildung und sieht es regelmäßig durch (§ 14 Abs. 2 BBiG). Der vorgelegte Nachweis gehört zu den Zulassungsvoraussetzungen zur Abschlussprüfung (§ 43 BBiG).
</details>

<details>
<summary>Frage 2: Nennen Sie vier Pflichten des Ausbildungsbetriebs.</summary>
Fachgerechte Ausbildung, kostenlose Ausbildungsmittel, Freistellung für Berufsschule und Prüfungen, angemessene und jährlich steigende Vergütung. Weitere: Berichtsheft durchsehen, Zeugnis ausstellen, den Vertragsinhalt in Textform abfassen.
</details>

<details>
<summary>Frage 3: Ein Ausbilder lässt den Auszubildenden privat einkaufen und für einen privaten Kunden arbeiten. Ist das zulässig?</summary>
Nein. Dem Auszubildenden dürfen nur Aufgaben übertragen werden, die dem Ausbildungszweck dienen (§ 14 Abs. 3 BBiG). Private Besorgungen und private Kundenaufträge sind ausbildungsfremd. Der Auszubildende kann sie ablehnen und sich beim Ausbilder, bei JAV oder Betriebsrat und bei der Ausbildungsberatung der Kammer beschweren.
</details>

<details>
<summary>Frage 4: Ein volljähriger Azubi arbeitet wegen eines Kundenauftrags zwei Stunden länger. Was muss der Betrieb tun?</summary>
Die Mehrarbeit besonders vergüten oder durch Freizeit ausgleichen (§ 17 Abs. 7 BBiG). Ein fester Zuschlag ist gesetzlich nicht vorgeschrieben. Überstunden bleiben die Ausnahme und müssen dem Ausbildungszweck dienen.
</details>

<details>
<summary>Frage 5: Muss der Auszubildende jeder Weisung des Ausbilders folgen?</summary>
Nein, nur Weisungen, die im Rahmen der Berufsausbildung erteilt werden und rechtmäßig sind. Ausbildungsfremde Anweisungen darf er ablehnen.
</details>

---

## 8.3 Arbeitsschutz, Arbeitszeit und Urlaub {#83-arbeitsschutz-arbeitszeit}

**Einordnung:**  
Fragenkomplex 08 (WiSo), Taxonomiestufe Wissen und Verständnis. AP2 / WiSo, für AP1 nicht prüfungsrelevant. Dieser Abschnitt trennt sauber **Erwachsene** (Arbeitszeitgesetz, Bundesurlaubsgesetz) und **Jugendliche unter 18** (Jugendarbeitsschutzgesetz). Die meisten Fehler entstehen durch das Vermischen der beiden Regelwerke.

### Arbeitsschutz: Wer ist verantwortlich?
Verantwortlich für den Arbeitsschutz im Betrieb ist der **Arbeitgeber** (Arbeitsschutzgesetz, ArbSchG). Die Berufsgenossenschaft bzw. der Unfallversicherungsträger erlässt Unfallverhütungsvorschriften (DGUV) und berät und überwacht, sie führt aber nicht den Arbeitsschutz im Betrieb durch. Der Betriebsrat hat Mitbestimmungsrechte (§ 87 Abs. 1 Nr. 7 BetrVG), trägt aber nicht die Verantwortung des Arbeitgebers.

| Wer | Pflicht | Norm |
|---|---|---|
| **Arbeitgeber** | Gefährdungen beurteilen, Schutzmaßnahmen treffen, Arbeitsschutz organisieren; Kosten dürfen nicht den Beschäftigten auferlegt werden | §§ 3, 5 ArbSchG |
| **Arbeitgeber** | Persönliche Schutzausrüstung (PSA, z. B. Schutzbrille) kostenlos bereitstellen | ArbSchG und PSA-Benutzungsverordnung |
| **Arbeitgeber** | Beschäftigte und Auszubildende **unterweisen** | § 12 ArbSchG |
| **Beschäftigte, auch Auszubildende** | Nach ihren Möglichkeiten für die eigene Sicherheit und die anderer sorgen, Weisungen und Schutzvorschriften befolgen, PSA **benutzen** | § 15 ArbSchG |
| **Beschäftigte** | Erkannte **Gefahren und Mängel unverzüglich melden** | § 16 ArbSchG |

**Beispiel:** Ein Auszubildender schleift ohne Schutzbrille. Der Arbeitgeber (hier durch den Ausbilder) muss die Unterweisung wiederholen und das Tragen durchsetzen, der Auszubildende ist zum Tragen verpflichtet. Die Verantwortung liegt dennoch beim Arbeitgeber, es ist keine reine Eigenverantwortung der Beschäftigten.

### Unterweisung
- **Zeitpunkt:** **vor Aufnahme** der Tätigkeit, bei Veränderungen im Arbeitsbereich und danach **regelmäßig wiederholt** (§ 12 ArbSchG).
- **Erwachsene:** mindestens **einmal jährlich** nach der Unfallverhütungsvorschrift DGUV Vorschrift 1 (§ 4), und die Unterweisung ist zu **dokumentieren**.
- **Jugendliche unter 18:** mindestens **halbjährlich** (§ 29 JArbSchG). Die Unterweisung ist **vor Beginn der Beschäftigung** und bei wesentlicher Änderung der Arbeitsbedingungen nötig.
- Nicht nur nach Unfällen: Unterweisungen dienen der Vorbeugung.

### Jugendarbeitsschutz (JArbSchG)
Das JArbSchG gilt für **Jugendliche**, das sind Personen ab 15 und unter 18 Jahren (§ 2 JArbSchG), auch für Auszubildende in diesem Alter. Wichtige Grenzen:

| Thema | Regel | Norm |
|---|---|---|
| **Tägliche und wöchentliche Arbeitszeit** | höchstens **8 Stunden täglich** und **40 Stunden wöchentlich**; bis 8,5 Stunden am Tag, wenn an anderen Tagen derselben Woche weniger als 8 Stunden gearbeitet wird (Abs. 2a) | § 8 JArbSchG |
| **Fünf-Tage-Woche** | Jugendliche dürfen nur an fünf Tagen in der Woche beschäftigt werden | § 15 JArbSchG |
| **Ruhepausen** | mind. 30 Minuten bei mehr als 4,5 bis 6 Stunden, mind. 60 Minuten bei mehr als 6 Stunden | § 11 JArbSchG |
| **Tägliche Freizeit (Ruhezeit)** | mind. **12 Stunden** zwischen zwei Arbeitstagen | § 13 JArbSchG |
| **Nachtruhe** | Beschäftigung nur zwischen **6 und 20 Uhr**; Nachtarbeit **grundsätzlich verboten** | § 14 Abs. 1 JArbSchG |
| **Ausnahmen Nachtruhe (Beispiele)** | Über 16-Jährige im Gaststättengewerbe bis 22 Uhr, in mehrschichtigen Betrieben bis 23 Uhr, in Bäckereien und Konditoreien früherer Beginn | § 14 Abs. 2 JArbSchG |
| **Berufsschule und Prüfung** | Freistellung, Anrechnung | §§ 9, 10 JArbSchG |
| **Untersuchungen** | Erstuntersuchung **vor** Beginn der Beschäftigung, Nachuntersuchung nach einem Jahr | §§ 32, 33 JArbSchG |
| **Urlaub** | gestaffelt nach Alter (unten) | § 19 JArbSchG |

Nachtarbeit ist für typische Ausbildungen **nicht** erlaubt, die Ausnahmen betreffen bestimmte Branchen und Altersgruppen. Falsch ist auch die pauschale Aussage: „Jugendliche dürfen nur 4 Stunden täglich arbeiten.“

### Arbeitszeitgesetz (ArbZG) für Erwachsene
- **Tägliche Arbeitszeit:** höchstens **8 Stunden werktäglich** (§ 3 ArbZG). Werktage sind Montag bis Samstag, daher bis zu 48 Stunden in der Woche. Sie darf auf **bis zu 10 Stunden** verlängert werden, wenn innerhalb von **sechs Kalendermonaten oder 24 Wochen** im Durchschnitt 8 Stunden werktäglich nicht überschritten werden. Beispiel: Wer in einer Woche an sechs Werktagen je 10 Stunden arbeitet (60 Stunden), braucht zum Ausgleich etwa eine Woche mit 36 Stunden, denn (60 + 36) : 2 = 48.
- **Ruhepausen** (§ 4 ArbZG): bei **mehr als 6 bis 9 Stunden** Arbeitszeit mindestens **30 Minuten**, bei **mehr als 9 Stunden** mindestens **45 Minuten**. Nach höchstens sechs Stunden ohne Pause ist eine Pause fällig. Exakt 6 Stunden lösen noch keinen Anspruch aus.
- **Ruhezeit** (§ 5 ArbZG): nach Arbeitsende mindestens **11 Stunden** ununterbrochen, **nicht 8**. Das ist die am häufigsten verwechselte Zahl.
- **Sonn- und Feiertage:** grundsätzlich Beschäftigungsverbot mit Ausnahmen (§ 9 ArbZG).

**Direktvergleich:**

| | Erwachsene (ArbZG) | Jugendliche unter 18 (JArbSchG) |
|---|---|---|
| Täglich | 8 Std., auf 10 Std. verlängerbar bei Durchschnitt 8 | 8 Std. (ausnahmsweise 8,5) |
| Wöchentlich | bis 48 Std. (6 Werktage) | 40 Std. (5-Tage-Woche) |
| Pausen | 30 Min. (über 6 bis 9 Std.), 45 Min. (über 9 Std.) | 30 Min. (über 4,5 bis 6 Std.), 60 Min. (über 6 Std.) |
| Ruhezeit | 11 Std. | 12 Std. |
| Nachtarbeit | erlaubt mit Regeln (Nachtzeit 23 bis 6 Uhr) | grundsätzlich verboten (20 bis 6 Uhr) |

### Urlaub
- **Erwachsene (BUrlG):** gesetzlicher Mindesturlaub **24 Werktage** bei einer Sechstagewoche (§ 3 BUrlG). Bei einer **Fünftagewoche** sind das **20 Arbeitstage**, in beiden Fällen **vier Wochen**. Urlaub von nur 10 Tagen für alle ist falsch.
- **Jugendliche (JArbSchG § 19):** nach Alter **zu Beginn des Kalenderjahres** gestaffelt, mindestens **30 Werktage** (unter 16), **27 Werktage** (unter 17), **25 Werktage** (unter 18). Es gilt der bessere Schutz des JArbSchG, nicht allein das BUrlG.
- Urlaub ist **zusammenhängend** zu gewähren; eine Teilung ist nur bei dringenden betrieblichen oder in der Person liegenden Gründen zulässig, ein Teil muss mindestens 12 Werktage umfassen (§ 7 Abs. 2 BUrlG).
- ⚠️ **Typische Falle:** **Werktage** sind Montag bis Samstag (6 je Woche), **Arbeitstage** nur die Tage, an denen wirklich gearbeitet wird. Umrechnen: Werktage × Arbeitstage je Woche : 6, also 24 × 5 : 6 = 20.
- Der volle Urlaubsanspruch entsteht erstmals nach **sechs Monaten** Bestehen des Arbeitsverhältnisses (Wartezeit, § 4 BUrlG).
- **Tarifverträge** gewähren oft mehr, häufig 30 Arbeitstage.

### Fürsorgepflicht
Der Arbeitgeber ist verpflichtet, Leben und Gesundheit der Beschäftigten zu schützen (Fürsorgepflicht, vgl. §§ 241, 618 BGB). Arbeitsschutz, Unterweisung, Jugendschutz und Arbeitszeitgrenzen setzen diese Pflicht um.

### Praxisbeispiel
Ein Azubi im Systemhaus, der am 1.1. des Jahres 17 Jahre alt ist, beginnt zum 1.8. Vor der ersten Tätigkeit im Serverraum wird er unterwiesen (Brandschutz, Elektrosicherheit, Erste Hilfe), die Unterweisung wird dokumentiert und nach spätestens sechs Monaten wiederholt (§ 29 JArbSchG), bei den erwachsenen Kollegen reicht ein Jahr. Bis zu seinem 18. Geburtstag darf er in der Regel höchstens 8 Stunden am Tag und 40 Stunden in der Woche arbeiten, braucht ab einer Arbeitszeit über 6 Stunden eine Stunde Pause und zwischen zwei Arbeitstagen 12 Stunden Freizeit. Eine Nachtschicht um 22 Uhr ist nicht zulässig. Sein Jahresurlaub richtet sich nach dem Alter am 1.1.: 17 Jahre, also unter 18, das sind mindestens 25 Werktage. Im Eintrittsjahr bekommt er davon nur den Anteil für fünf volle Monate (August bis Dezember): 25 × 5 / 12 = rund 10,4 Werktage (§ 5 BUrlG). Am nächsten 1.1. ist er schon 18, dann gelten wie beim 30-jährigen Kollegen 24 Werktage bei Sechstagewoche (bei Fünftagewoche 20 Arbeitstage), tarifvertraglich oft mehr.

### Typische IHK-Aufgabenstellungen
- Wann und wie oft muss der Arbeitgeber in Arbeitssicherheit unterweisen (Erwachsene, Jugendliche)?
- Wer trägt die Verantwortung für den Arbeitsschutz, welche Pflicht haben die Beschäftigten?
- Welche Höchstarbeitszeit, Pausen und Ruhezeit gelten für Jugendliche und für Erwachsene? Welche Aussagen sind richtig (Mehrfachauswahl)?
- Wie viel Urlaub steht einem 16-Jährigen zu, wie viel einem Erwachsenen?
- Ist Nachtarbeit für Jugendliche erlaubt?

### Merksätze
- **Arbeitsschutz ist Arbeitgeberpflicht, Beschäftigte wirken mit** (befolgen, PSA nutzen, Gefahren melden).
- **Unterweisung: vor Beginn und regelmäßig, Erwachsene mindestens jährlich, Jugendliche halbjährlich.**
- **Jugendliche: 8 Std. am Tag, 40 Std. pro Woche, nur zwischen 6 und 20 Uhr.**
- **Erwachsene: 8 Std. werktäglich (bis 10 bei Ausgleich), Pause 30/45 Min., Ruhezeit 11 Std., nicht 8.**
- **Urlaub: 24 Werktage (= 20 Arbeitstage bei Fünftagewoche), Jugendliche 30/27/25 nach Alter.**

### Selbsttest

<details>
<summary>Frage 1: Wie oft muss unterwiesen werden?</summary>
Vor Aufnahme der Tätigkeit und danach regelmäßig, bei Erwachsenen mindestens einmal jährlich (DGUV Vorschrift 1, § 12 ArbSchG), bei Jugendlichen unter 18 mindestens halbjährlich (§ 29 JArbSchG). Dokumentieren.
</details>

<details>
<summary>Frage 2: Wer trägt die Verantwortung für den Arbeitsschutz, und was müssen Beschäftigte tun?</summary>
Der Arbeitgeber (Gefährdungsbeurteilung, Schutzausrüstung, Unterweisung). Die Beschäftigten müssen die Maßnahmen befolgen, die PSA benutzen und Gefahren unverzüglich melden (§§ 15, 16 ArbSchG). Die Berufsgenossenschaft und der Betriebsrat tragen nicht die Verantwortung des Arbeitgebers.
</details>

<details>
<summary>Frage 3: Ein 17-jähriger Azubi soll 9 Stunden pro Tag und bis 22 Uhr arbeiten. Zulässig?</summary>
Nein. Jugendliche dürfen höchstens 8 Stunden (bei Ausgleich in derselben Woche 8,5 Stunden) täglich und 40 Stunden wöchentlich arbeiten (§ 8 JArbSchG) und nur zwischen 6 und 20 Uhr beschäftigt werden (§ 14 JArbSchG, Ausnahmen für einzelne Branchen und Altersgruppen). Typisch für eine Ausbildung zum Fachinformatiker greift keine Ausnahme.
</details>

<details>
<summary>Frage 4: Welche Ruhezeit gilt für Erwachsene, welche Pause bei 7 Stunden Arbeit?</summary>
Ruhezeit mindestens 11 Stunden (§ 5 ArbZG). Bei mehr als 6 bis 9 Stunden Arbeit mindestens 30 Minuten Pause (§ 4 ArbZG).
</details>

<details>
<summary>Frage 5: Wie viel Mindesturlaub haben ein 16-jähriger und ein erwachsener Azubi bei Fünftagewoche?</summary>
Der Jugendliche (zu Jahresbeginn 16, also unter 17) mindestens 27 Werktage nach § 19 JArbSchG, bei Fünftagewoche umgerechnet 22,5 Arbeitstage (27 × 5 / 6). Der Erwachsene hat nach § 3 BUrlG 24 Werktage bei Sechstagewoche, das sind 20 Arbeitstage bei Fünftagewoche. Tarifverträge geben oft mehr.
</details>

---

## 8.4 Beendigung und Kündigung {#84-kuendigung}

**Einordnung:**  
Fragenkomplex 08 (WiSo), Taxonomiestufe Wissen und Anwendung auf Fälle. AP2 / WiSo, für AP1 nicht prüfungsrelevant. Wichtig ist die Trennung zwischen **Ausbildungsverhältnis** (BBiG, § 22) und **normalem Arbeitsverhältnis** (BGB, § 622 und § 626, Kündigungsschutzgesetz). Beide Regeln werden in Prüfungen gern vermischt.

### Arten der Beendigung
| Art | Kennzeichen |
|---|---|
| **Ordentliche Kündigung** | mit Kündigungsfrist; im Arbeitsverhältnis ohne Angabe von Gründen möglich (außer es greift das Kündigungsschutzgesetz) |
| **Außerordentliche (fristlose) Kündigung** | ohne Frist, nur bei **wichtigem Grund** (§ 626 BGB, im Ausbildungsverhältnis § 22 Abs. 2 Nr. 1 BBiG) |
| **Änderungskündigung** | Kündigung verbunden mit dem Angebot, zu geänderten Bedingungen weiterzuarbeiten (§ 2 KSchG) |
| **Aufhebungsvertrag** | Beide Seiten einigen sich auf die Beendigung, ohne Frist und Grund; schriftlich nötig (§ 623 BGB), elektronische Form ausgeschlossen |
| **Zeitablauf / Befristung** | endet mit dem vereinbarten Ende, ohne Kündigung |
| **Ablauf der Ausbildungsdauer / vorzeitiges Bestehen** | beendet das Ausbildungsverhältnis, ohne Kündigung; bei vorzeitigem Bestehen mit Bekanntgabe des Ergebnisses (§ 21 BBiG) |

Im **Ausbildungsverhältnis** ist die ordentliche Kündigung durch den Betrieb nach der Probezeit **nicht möglich** und kann auch nicht vertraglich vereinbart werden. Die Aussage, im Ausbildungsverhältnis seien alle vier Varianten möglich, ist falsch.

### Kündigung im Ausbildungsverhältnis (§ 22 BBiG)
| Zeitpunkt | Wer | Voraussetzung |
|---|---|---|
| **In der Probezeit** (§ 22 Abs. 1) | **beide Seiten** | jederzeit, **ohne Frist, ohne Angabe von Gründen** |
| **Nach der Probezeit**, wichtiger Grund (§ 22 Abs. 2 Nr. 1) | **beide Seiten** | **außerordentlich, ohne Frist**, nur bei wichtigem Grund |
| **Nach der Probezeit**, Berufsaufgabe oder -wechsel (§ 22 Abs. 2 Nr. 2) | **nur der Auszubildende** | **vier Wochen Frist**, ohne festen Endtermin (anders als § 622 BGB), Grund muss angegeben werden |

**Form und Frist (§ 22 Abs. 3 und 4 BBiG):**
- Die Kündigung muss **schriftlich** erfolgen, die elektronische Form ist ausgeschlossen. Nach der Probezeit sind die **Kündigungsgründe anzugeben**. Schlagworte genügen nicht. Gründe, die im Schreiben fehlen, lassen sich später nicht nachreichen.
- Eine Kündigung aus wichtigem Grund ist **unwirksam**, wenn die zugrunde liegenden Tatsachen dem Kündigungsberechtigten **länger als zwei Wochen bekannt** sind (§ 22 Abs. 4 BBiG, ebenso § 626 Abs. 2 BGB). Ist ein Güteverfahren (ein Einigungsversuch vor einer Schlichtungsstelle) eingeleitet, ruht die Frist bis zu dessen Ende.

**Beispiel Sparziel:** Ein Betrieb kündigt nach der Probezeit mit der Begründung, man müsse Geld sparen. Das ist **kein wichtiger Grund**, die Kündigung ist unwirksam. Betriebswirtschaftliche Gründe rechtfertigen im Ausbildungsverhältnis in der Regel keine Kündigung. Eine Ausnahme kann die Stilllegung des Betriebs sein.

**Beispiele für einen wichtigen Grund:** Diebstahl oder Unterschlagung, Weitergabe von Betriebsgeheimnissen, Gewalt, schwere Sicherheitsverstöße, beharrliche Arbeitsverweigerung, wiederholtes unentschuldigtes Fehlen nach Abmahnung.

**Gang zur Klage:** Besteht bei der Kammer ein **Schlichtungsausschuss** für Ausbildungsstreitigkeiten, muss er vor der Klage vor dem Arbeitsgericht angerufen werden (§ 111 Abs. 2 ArbGG). **Mit Ausschuss:** Für die Anrufung gilt die Drei-Wochen-Frist nicht, trotzdem sofort handeln. **Ohne Ausschuss:** Die Klage gegen die Kündigung muss binnen **drei Wochen** nach Zugang beim Arbeitsgericht sein (§ 4 KSchG). Beratung bietet die Ausbildungsberatung der Kammer.

### Kündigung im Arbeitsverhältnis (BGB)
**Kündigungsfristen (§ 622 BGB):**
- **Grundfrist:** **vier Wochen** zum **15. oder zum Ende eines Kalendermonats** (Abs. 1), für **beide Seiten**.
- **Verlängerte Fristen** nach Betriebszugehörigkeit gelten **nur für den Arbeitgeber** (Abs. 2), jeweils zum Monatsende: ab **2 Jahren 1 Monat**, ab 5 Jahren 2 Monate, ab 8 Jahren 3 Monate, ab 10 Jahren **4 Monate**, ab 12 Jahren 5 Monate, ab 15 Jahren 6 Monate, ab 20 Jahren 7 Monate.
- Der **Arbeitnehmer** behält auch nach 20 Jahren die Grundfrist von vier Wochen. Für ihn darf keine längere Frist vereinbart werden als für den Arbeitgeber (Abs. 6).
- **Probezeit im Arbeitsverhältnis:** bei vereinbarter Probezeit (höchstens sechs Monate) gilt eine Frist von **zwei Wochen** (Abs. 3). Das ist nicht die Probezeit der Ausbildung.

⚠️ **Typische Falle: vier Wochen sind nicht ein Monat.** Die Grundfrist beträgt 28 Tage zum 15. oder Monatsende. Erst ab zwei Jahren Betriebszugehörigkeit gilt für den Arbeitgeber **ein Monat zum Monatsende**.

**Außerordentliche Kündigung (§ 626 BGB):**
- Sie setzt einen **wichtigen Grund** voraus: Es liegen Tatsachen vor, die eine Fortsetzung bis zum Ablauf der Kündigungsfrist **unzumutbar** machen. Dabei werden die Interessen beider Seiten abgewogen (Abs. 1).
- Sie muss **innerhalb von zwei Wochen** ab Kenntnis der maßgebenden Tatsachen erklärt werden (Abs. 2). Das ist eine Frist zum **Erklären**, keine Kündigungsfrist: Die Kündigung wirkt sofort mit dem Zugang. Der Grund ist dem anderen Teil auf Verlangen unverzüglich schriftlich mitzuteilen.

**Kündigungsschutzgesetz (KSchG), Grundzüge:**
- gilt für Arbeitsverhältnisse, die länger als **sechs Monate** bestehen (§ 1 Abs. 1), in Betrieben mit **mehr als zehn Arbeitnehmern** (§ 23 Abs. 1, Auszubildende zählen nicht mit),
- die Kündigung muss **sozial gerechtfertigt** sein, also auf einem von drei anerkannten Gründen beruhen: **personenbedingt** (z. B. dauernde Krankheit), **verhaltensbedingt** (Pflichtverletzung, in der Regel nach Abmahnung) oder **betriebsbedingt** (dringende betriebliche Erfordernisse, mit sozialer Auswahl nach Betriebszugehörigkeit, Alter, Unterhaltspflichten und Schwerbehinderung) (§ 1 Abs. 2 und 3),
- Klage gegen die Kündigung binnen **drei Wochen** nach Zugang (§ 4 KSchG).

Dieser allgemeine Kündigungsschutz (§ 1 KSchG) gilt **nicht für das Berufsausbildungsverhältnis**, dort schützt § 22 BBiG.

**Betriebsrat und Sonderkündigungsschutz:** Besteht ein Betriebsrat, muss er **vor jeder Kündigung angehört** werden, sonst ist sie unwirksam (§ 102 BetrVG, Abschnitt 8.5). Besonderen Schutz haben u. a. Schwangere, Schwerbehinderte, Betriebsratsmitglieder und Beschäftigte in Elternzeit.

### Form der Kündigung: Schriftform (§ 623 BGB)
- Kündigung und Aufhebungsvertrag bedürfen zu ihrer Wirksamkeit der **Schriftform**, die **elektronische Form ist ausgeschlossen**. Schriftform bedeutet: Originaldokument mit **eigenhändiger Unterschrift** des Kündigenden oder eines Bevollmächtigten.
- **Mündlich, E-Mail, Telefax, Messenger: unwirksam**, auch bei schwerem Fehlverhalten wie Diebstahl oder Weitergabe von Betriebsgeheimnissen. Eine Ausnahme für die fristlose Kündigung gibt es nicht. Eine Beglaubigung heilt den Mangel nicht.
- Das Arbeitsverhältnis besteht bis zu einer **wirksamen schriftlichen Kündigung** fort, Lohn ist weiterzuzahlen.
- Im Ausbildungsverhältnis ergibt sich die Schriftform aus § 22 Abs. 3 BBiG.

⚠️ Die **Textform** gilt seit 1.8.2024 für den **Ausbildungsvertrag** (§ 11 BBiG), nicht für die Kündigung.

### Abmahnung und verhaltensbedingte Kündigung
- Die **Abmahnung** ist die formale Rüge einer **konkreten Pflichtverletzung** mit der **Warnung**, dass im Wiederholungsfall der Bestand des Verhältnisses gefährdet ist (Rüge-, Hinweis- und Warnfunktion). Sie gibt Gelegenheit zur Besserung. Eine feste Frist zur Besserung ist keine Wirksamkeitsvoraussetzung.
- Vor einer **verhaltensbedingten Kündigung**, auch der fristlosen im Ausbildungsverhältnis, ist **in der Regel mindestens eine einschlägige Abmahnung** nötig, weil die Kündigung das letzte Mittel sein muss. Wie viele Abmahnungen nötig sind, hängt von Schwere und Art des Verstoßes ab, eine feste Zahl gibt es nicht.
- **Ausnahme:** bei **schwersten Verstößen** (Diebstahl, Gewalt, Sabotage), die das Vertrauen zerstören, kann sofort gekündigt werden.
- Ein Vermerk im Berichtsheft ersetzt keine Abmahnung.

**Beispiel Unpünktlichkeit:** Ein Auszubildender kommt in zwei Monaten dreimal 15 Minuten zu spät. Ohne vorherige Abmahnung ist eine fristlose Kündigung in der Regel unwirksam. Eine ordentliche Kündigung mit zwei Wochen Frist steht dem Betrieb nach der Probezeit gar nicht offen.

**Beispiel dreimal unentschuldigt gefehlt und Anweisungen nicht befolgt:** Zuerst mahnt der Betrieb ab: Er beschreibt das Verhalten konkret und warnt vor der Kündigung. Wiederholt sich das Verhalten, kann der Betrieb schriftlich unter Angabe der Gründe außerordentlich kündigen, innerhalb der Zwei-Wochen-Frist ab Kenntnis. Der Auszubildende kann sich bei JAV, Betriebsrat und Ausbildungsberatung beraten lassen, vor einer Klage gegebenenfalls den Schlichtungsausschuss anrufen und die Abmahnung inhaltlich angreifen (z. B. weil die Fehlzeiten krankheitsbedingt und attestiert waren).

### Praxisbeispiel
Ein Auszubildender will nach acht Monaten (die Probezeit ist vorbei) in einen anderen Beruf wechseln. Er kündigt schriftlich, unterschrieben, mit vier Wochen Frist und Angabe des Grundes (Wechsel des Berufs). Einen festen Termin wie den 15. oder das Monatsende braucht er nicht. Der Betrieb hätte nur bei einem wichtigen Grund kündigen können. Ein Kollege im Arbeitsverhältnis, sechs Jahre im Betrieb, kündigt mit der Grundfrist von vier Wochen zum 15. oder Monatsende, sein Arbeitgeber müsste ihm dagegen mit zwei Monaten Frist zum Monatsende kündigen. Eine Mitarbeiterin, die Konstruktionspläne an einen Konkurrenten weitergibt, wird mündlich entlassen und bekommt danach eine E-Mail. Beides ist unwirksam, nötig ist ein unterschriebenes Kündigungsschreiben.

### Typische IHK-Aufgabenstellungen
- Welche Kündigungsmöglichkeit besteht in der Probezeit, welche danach (Betrieb und Auszubildender)?
- Ein Auszubildender will nach der Probezeit den Beruf wechseln: Frist, Form, Begründung?
- Ein Betrieb kündigt einem Auszubildenden aus Kostengründen: wirksam?
- Ordnen Sie ordentliche, außerordentliche, Änderungskündigung und Aufhebungsvertrag ihren Definitionen zu.
- Innerhalb welcher Frist muss eine fristlose Kündigung erklärt werden?
- Ergänzen Sie die Kündigungsfristen nach § 622 BGB (Grundfrist, verlängerte Fristen, für wen?).
- Ist eine mündliche Kündigung oder eine Kündigung per E-Mail wirksam?
- Ist eine fristlose Kündigung wegen wiederholten Zuspätkommens ohne Abmahnung zulässig? Welche Schritte sind nötig?

### Merksätze
- **Probezeit: jederzeit ohne Frist und Grund, beide Seiten.**
- **Nach der Probezeit: Betrieb nur aus wichtigem Grund, Auszubildender auch mit vier Wochen bei Berufsaufgabe oder -wechsel.**
- **Kündigung = schriftlich mit Unterschrift, nie E-Mail (§ 623 BGB, § 22 Abs. 3 BBiG).** Textform gilt nur für den Ausbildungsvertrag.
- **Fristlos nur innerhalb von zwei Wochen ab Kenntnis (§ 626 Abs. 2 BGB, § 22 Abs. 4 BBiG).**
- **§ 622 BGB: Grundfrist vier Wochen für beide, die Staffel nur für den Arbeitgeber.**
- **Abmahnung zuerst, außer bei schwersten Verstößen.**
- **Kostensparen ist kein wichtiger Grund im Ausbildungsverhältnis.**

### Selbsttest

<details>
<summary>Frage 1: Wie kann in der Probezeit gekündigt werden?</summary>
Von beiden Seiten jederzeit ohne Frist und ohne Angabe von Gründen (§ 22 Abs. 1 BBiG).
</details>

<details>
<summary>Frage 2: Ein Auszubildender will nach der Probezeit den Beruf wechseln. Welche Frist, welche Form?</summary>
Vier Wochen Frist, ohne festen Endtermin, schriftlich mit Angabe des Grundes (§ 22 Abs. 2 Nr. 2 und Abs. 3 BBiG). Die elektronische Form ist ausgeschlossen.
</details>

<details>
<summary>Frage 3: Ein Betrieb kündigt nach der Probezeit mit der Begründung, er wolle Kosten sparen. Wirksam?</summary>
Nein. Nach der Probezeit kann der Betrieb nur aus wichtigem Grund kündigen (§ 22 Abs. 2 Nr. 1 BBiG). Ein Kostensparmotiv ist kein wichtiger Grund.
</details>

<details>
<summary>Frage 4: Ein Auszubildender kommt dreimal zu spät. Darf der Betrieb sofort fristlos kündigen?</summary>
In der Regel nein. Zunächst ist eine Abmahnung nötig, mit konkreter Beschreibung des Verhaltens und der Warnung, dass im Wiederholungsfall die Kündigung droht. Ohne Abmahnung ist die fristlose Kündigung meist unwirksam. Ausnahme: schwerste Verstöße wie Diebstahl oder Gewalt.
</details>

<details>
<summary>Frage 5: Wie lange hat der Kündigungsberechtigte Zeit für eine fristlose Kündigung?</summary>
Zwei Wochen ab Kenntnis der maßgebenden Tatsachen (§ 626 Abs. 2 BGB, im Ausbildungsverhältnis § 22 Abs. 4 BBiG). Danach ist die Kündigung unwirksam.
</details>

<details>
<summary>Frage 6: Ergänzen Sie: § 622 BGB hat eine Grundfrist von ___ Wochen zum ___ oder Monatsende. Die verlängerten Fristen gelten nur für ___. Nach 10 Jahren beträgt die Frist ___ Monate.</summary>
Vier Wochen, zum Fünfzehnten oder zum Monatsende. Die verlängerten Fristen gelten nur für den Arbeitgeber. Nach zehn Jahren vier Monate zum Monatsende.
</details>

<details>
<summary>Frage 7: Ein Arbeitgeber entlässt eine Mitarbeiterin wegen Weitergabe von Betriebsgeheimnissen mündlich und bestätigt per E-Mail. Wirksam?</summary>
Nein. Die Kündigung braucht die Schriftform mit eigenhändiger Unterschrift (§ 623 BGB). Mündlich und E-Mail genügen nicht, auch nicht bei einem schweren Verstoß. Das Arbeitsverhältnis besteht bis zu einer wirksamen schriftlichen Kündigung fort.
</details>

<details>
<summary>Frage 8: Wodurch endet das Ausbildungsverhältnis, ohne dass gekündigt werden muss?</summary>
Mit Ablauf der Ausbildungsdauer und, bei vorzeitigem Bestehen, mit dem Bestehen der Abschlussprüfung (Bekanntgabe des Ergebnisses). Besteht der Auszubildende nicht, verlängert es sich auf sein Verlangen bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr (§ 21 BBiG).
</details>

---

## 8.5 Mitbestimmung: Betriebsrat und Jugend- und Auszubildendenvertretung (JAV) {#85-mitbestimmung}

**Einordnung:**  
AP2 / WiSo, für AP1 nicht prüfungsrelevant. Fragenkomplex 08 (Katalogstelle T2-WiSo-01.07), Taxonomiestufe Verständnis bis Anwendung. Behandelt, wer im Betrieb die Interessen der Beschäftigten vertritt, wann es dieses Gremium geben kann und wie stark seine Rechte sind. Grundlage ist das Betriebsverfassungsgesetz (BetrVG). Die Kündigung selbst steht in Abschnitt 8.4, die Arbeitszeitgrenzen in Abschnitt 8.3.

### Betriebsrat: Voraussetzung, Wahl und Amtszeit

- **Wann kann ein Betriebsrat gewählt werden?** In Betrieben mit in der Regel mindestens fünf ständigen wahlberechtigten Arbeitnehmern, von denen drei wählbar sind (§ 1 BetrVG). Die Schwelle ist **fünf**, nicht 20 und nicht 100.
- **Der Betriebsrat ist kein Pflichtgremium.** Der Arbeitgeber muss ihn nicht einrichten. Er entsteht nur, wenn die Belegschaft ihn wählt. Die Initiative geht von Beschäftigten oder einer im Betrieb vertretenen Gewerkschaft aus (§§ 16, 17 BetrVG); ein Wahlvorstand organisiert die Wahl.
- **Wahlverfahren:** In kleinen Betrieben (bis 100 Wahlberechtigte) läuft die Wahl zwingend im vereinfachten Wahlverfahren (§ 14a BetrVG), in Betrieben mit 101 bis 200 Wahlberechtigten nur, wenn Wahlvorstand und Arbeitgeber es vereinbaren.
- **Wer wählt, wer ist wählbar?** Wahlberechtigt sind Arbeitnehmer ab 16 Jahren (§ 7 BetrVG, seit dem Betriebsrätemodernisierungsgesetz 2021). Wählbar sind Wahlberechtigte ab 18 Jahren, die dem Betrieb seit sechs Monaten angehören (§ 8 BetrVG).
- **Amtszeit:** vier Jahre (§ 21 BetrVG); die regulären Wahlen finden alle vier Jahre zwischen dem 1. März und dem 31. Mai statt (§ 13 BetrVG). 2026 war ein solches Wahljahr.
- **Zahl der Mitglieder** steigt mit der Belegschaftsgröße (§ 9 BetrVG): Bei 5 bis 20 Wahlberechtigten besteht der Betriebsrat aus einer Person, bei 21 bis 50 aus drei.
- **Abgrenzung:** Der Betriebsrat vertritt **alle** Arbeitnehmer des Betriebs, auch die Auszubildenden (nicht aber leitende Angestellte, § 5 Abs. 3 BetrVG). Er ist **kein** Verhandlungspartner für Tarifverträge (das sind Gewerkschaft und Arbeitgeber, siehe 8.6), sondern schließt **Betriebsvereinbarungen** mit dem Arbeitgeber (§ 77 BetrVG).

### Die JAV: Gründung, Wahl, Amtszeit

- **Wann wird eine JAV gewählt?** In Betrieben, in denen ein Betriebsrat besteht und in der Regel mindestens fünf Arbeitnehmer unter 18 Jahren oder zu ihrer Berufsausbildung Beschäftigte tätig sind (§ 60 Abs. 1 BetrVG). Für Auszubildende gibt es **keine Altersgrenze** mehr: Bis Juni 2021 zählten nur Auszubildende unter 25 Jahren, das Betriebsrätemodernisierungsgesetz von 2021 hat diese Grenze gestrichen. Ältere Prüfungsaufgaben und Lehrbücher nennen noch „unter 25“ – das ist der alte Stand. Die JAV setzt also einen Betriebsrat voraus; ohne Betriebsrat gibt es keine JAV.
- **Wer wählt?** Die Betroffenen selbst: alle Arbeitnehmer unter 18 und alle Auszubildenden, gleich welchen Alters (§ 61 Abs. 1 BetrVG). Die JAV wird gewählt, nicht vom Betriebsrat ernannt oder vom Arbeitgeber bestimmt.
- **Wer ist wählbar?** Alle Arbeitnehmer des Betriebs, die das 25. Lebensjahr noch nicht vollendet haben, und alle Auszubildenden, gleich welchen Alters (§ 61 Abs. 2 BetrVG); Mitglieder des Betriebsrats sind nicht wählbar. Der Kreis der Wählbaren ist damit größer als der der Wahlberechtigten: Ein 23-jähriger Arbeitnehmer ohne Ausbildungsverhältnis darf kandidieren, aber nicht wählen.
- **Amtszeit:** zwei Jahre (§ 64 Abs. 2 BetrVG); die regulären Wahlen finden alle zwei Jahre zwischen dem 1. Oktober und dem 30. November statt (§ 64 Abs. 1 BetrVG). Die letzte Wahlperiode lag 2026, die nächste folgt 2028. Zum Vergleich: Der Betriebsrat amtiert vier Jahre.
- **Größe:** Bei 5 bis 20 Wahlberechtigten besteht die JAV aus einer Person (§ 62 BetrVG).

### Aufgaben der JAV und Verhältnis zum Betriebsrat

- Die JAV vertritt die besonderen Belange der jungen Beschäftigten, vor allem Fragen der Berufsbildung, der Übernahme nach der Ausbildung und des Jugendarbeitsschutzes (§ 70 BetrVG).
- **Sie hat keine eigenen Mitbestimmungsrechte.** Sie beantragt Maßnahmen **beim Betriebsrat**, überwacht die Einhaltung von Gesetzen und Verträgen zugunsten der jungen Beschäftigten und gibt Anregungen. Sie kann daher auch **keine Betriebsvereinbarungen** abschließen; das tut der Betriebsrat.
- Die JAV kann zu allen Sitzungen des Betriebsrats einen Vertreter entsenden. Geht es besonders um junge Beschäftigte, darf zu diesem Punkt die ganze JAV teilnehmen (§ 67 BetrVG). Betrifft ein Beschluss überwiegend junge Beschäftigte, haben die JAV-Vertreter dort Stimmrecht.
- Das Beratungs- und Mitwirkungsrecht bei der betrieblichen Berufsbildung, etwa zu Ausbildungsinhalten und zur Eignung von Ausbildern, liegt **beim Betriebsrat** (§§ 96 bis 98 BetrVG); die JAV wirkt über ihn mit. Die JAV greift das Thema auf (Ausbildungsinhalte, Qualifikation der Ausbilder). Das Recht dazu übt aber der Betriebsrat aus. Falsch ist deshalb die Aussage, die JAV berate selbst mit dem Arbeitgeber darüber.
- **Freistellung:** Betriebsrat und JAV üben ihr Amt als Ehrenamt aus. Notwendige Gremienarbeit in der Arbeitszeit ist ohne Minderung des Entgelts zu ermöglichen (§ 37 BetrVG, für die JAV über § 65 BetrVG). Eine dauerhafte Vollfreistellung kennt nur der Betriebsrat (§ 38 BetrVG, in der Regel ab 200 Arbeitnehmern).
- **Schutz:** Mitglieder beider Gremien dürfen wegen ihrer Tätigkeit nicht benachteiligt werden (§ 78 BetrVG). JAV-Mitglieder können nach der Ausbildung unter bestimmten Voraussetzungen die Weiterbeschäftigung verlangen (§ 78a BetrVG).

| Merkmal | Betriebsrat | JAV |
|---|---|---|
| Schwelle | 5 ständige wahlberechtigte Arbeitnehmer, davon 3 wählbar (§ 1) | 5 Arbeitnehmer unter 18 oder Auszubildende (jeden Alters), und ein Betriebsrat besteht (§ 60) |
| Vertritt | alle Arbeitnehmer | junge Beschäftigte und Auszubildende |
| Amtszeit | 4 Jahre (§ 21) | 2 Jahre (§ 64 Abs. 2) |
| Wahlzeitraum | 1. März bis 31. Mai | 1. Oktober bis 30. November |
| Mitbestimmung | ja (§§ 87, 99 ff.) | nein, nur Antrag, Beratung, Information (§ 70) |
| Betriebsvereinbarung | ja (§ 77) | nein, nur über den Betriebsrat |

### Beteiligungsrechte des Betriebsrats: drei Stärkestufen

Das Gesetz kennt nicht nur eine Mitbestimmung, sondern abgestufte Rechte:

1. **Echte Mitbestimmung (soziale Angelegenheiten, § 87 BetrVG).** Der Arbeitgeber kann nicht allein entscheiden; es ist eine Einigung nötig. Typische Felder: Beginn und Ende der täglichen Arbeitszeit **einschließlich der Pausen** und Verteilung auf die Wochentage (Nr. 2), die **vorübergehende** Verkürzung oder Verlängerung der betriebsüblichen Arbeitszeit (Nr. 3), technische Einrichtungen zur Leistungs- und Verhaltenskontrolle (Nr. 6), Regelungen zur Unfallverhütung und zum Gesundheitsschutz (Nr. 7), Fragen der betrieblichen Lohngestaltung (Nr. 10). Gilt für die Frage schon eine gesetzliche oder tarifliche Regelung, bleibt für die Mitbestimmung kein Raum.
   - Kommt keine Einigung zustande, entscheidet die **Einigungsstelle** (§ 76 BetrVG): gleich viele Beisitzer beider Seiten und ein unparteiischer Vorsitzender. Ihr Spruch ersetzt die Einigung (§ 87 Abs. 2 BetrVG).
   - **Folge bei Verstoß:** Eine Maßnahme, die der Arbeitgeber ohne die erforderliche Beteiligung einseitig anordnet, ist gegenüber den Beschäftigten unwirksam, denn die Beteiligung ist Voraussetzung für die Wirksamkeit (Fachausdruck: Theorie der Wirksamkeitsvoraussetzung). Die bisherigen Bedingungen gelten weiter.
2. **Anhörung vor jeder Kündigung (§ 102 BetrVG).** Der Betriebsrat muss vor **jeder** Kündigung angehört werden; auch bei Auszubildenden und in der Probezeit. Eine Kündigung ohne ordnungsgemäße Anhörung ist unwirksam. Der Betriebsrat kann Bedenken oder Widerspruch äußern; ein Vetorecht (Recht, die Kündigung allein zu verhindern) hat er damit nicht.
3. **Information und Beratung bei wirtschaftlichen Angelegenheiten.** Der Arbeitgeber muss informieren und sich beraten, entscheidet aber selbst. Bei **Betriebsänderungen**, etwa einer Schließung, gilt das gegenüber dem Betriebsrat in Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern (§ 111 BetrVG). Über die **wirtschaftliche Lage und Investitionen** unterrichtet der Unternehmer in Unternehmen mit mehr als 100 ständig Beschäftigten den Wirtschaftsausschuss, dessen Mitglieder der Betriebsrat bestimmt (§§ 106, 107 BetrVG). Einen **Interessenausgleich** (Einigung, ob, wann und wie die Änderung kommt) kann er nicht erzwingen. Einen **Sozialplan** (Ausgleich der Nachteile, z. B. Abfindungen) kann er in der Regel erzwingen (§ 112 BetrVG).

**Wichtig – was in der Mitte liegt:** Bei **Einstellungen und Versetzungen** (in Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern, § 99 BetrVG) kann der Betriebsrat die Zustimmung aus bestimmten gesetzlichen Gründen verweigern; der Arbeitgeber muss die Zustimmung dann beim Arbeitsgericht ersetzen lassen, wenn er bei seinem Plan bleibt. Der Betriebsrat entscheidet aber **nicht allein** über Einstellungen und schon gar nicht über Gehälter im Einzelfall; die Entscheidung bleibt Arbeitgebersache, das Recht ist ein Zustimmungsverweigerungsrecht.

⚠️ **Typische Falle bei den Zahlen:** **5** Arbeitnehmer reichen für die Wahl des Betriebsrats, **mehr als 20** braucht es für die Zustimmung bei Einstellungen (§ 99) und die Beratung bei Betriebsänderungen (§ 111), **mehr als 100** für den Wirtschaftsausschuss (§ 106). Die Anhörung vor Kündigungen (§ 102) gilt in jedem Betrieb mit Betriebsrat.

### Praxisbeispiel

Die Henstedter Verpackungswerk GmbH will die Wochenarbeitszeit ab April für drei Monate von 38 auf 42 Stunden anheben und die tägliche Pause von 60 auf 45 Minuten kürzen. Der Betriebsleiter veröffentlicht das in der Betriebszeitung und unterrichtet den Betriebsrat erst danach.

- Pausen und die Lage der Arbeitszeit fallen unter § 87 Abs. 1 Nr. 2, die **vorübergehende** Verlängerung unter Nr. 3 BetrVG. Es ist echte Mitbestimmung.
- Eine Ankündigung in der Zeitung ersetzt die Verhandlung nicht. Die Änderung ist unwirksam; weiter gelten 38 Stunden und 60 Minuten Pause.
- Einigen sich beide Seiten nicht, ruft eine Seite die Einigungsstelle an. Ihr Spruch ersetzt die Einigung.
- **Gegenprobe:** Eine **dauerhafte** Erhöhung der Wochenstundenzahl ist keine Frage des § 87, sondern des Arbeits- oder Tarifvertrags (Abschnitt 8.6).

Zweites Beispiel (Bramstedter Fördertechnik GmbH, 60 Personen, davon 12 Auszubildende): Ein Betriebsrat ist möglich (mehr als fünf Wahlberechtigte). Die JAV kann gewählt werden, sobald ein Betriebsrat besteht. Eine Betriebsvereinbarung schließt nur der Betriebsrat, nie die JAV.

### Typische IHK-Aufgabenstellungen

- Prüfen Sie, ob in einem Betrieb mit gegebener Beschäftigtenzahl und Zahl von Jugendlichen und Auszubildenden ein Betriebsrat und eine JAV gewählt werden können.
- Ordnen Sie Aufgaben und Rechte dem Betriebsrat, der JAV oder beiden zu.
- Unterscheiden Sie Mitbestimmung, Anhörung und Information und nennen Sie je ein Beispiel.
- Beurteilen Sie, ob eine einseitig angeordnete Arbeitszeit- oder Pausenänderung wirksam ist.
- Ergänzen Sie in einem Lückentext Schwelle, Wählerkreis, Wahlart und Amtszeit der JAV.

### Merksätze

- **5 für den Betriebsrat, 5 für die JAV** – aber die JAV braucht einen Betriebsrat.
- **Betriebsrat: alle, 4 Jahre, im Frühjahr. JAV: die Jungen, 2 Jahre, im Herbst.**
- **Die JAV wird gewählt, nicht ernannt – und sie hat keine eigene Mitbestimmung.** Sie geht über den Betriebsrat.
- **Betriebsvereinbarung = Betriebsrat. Tarifvertrag = Gewerkschaft.**
- **Vom stärksten zum schwächsten Recht: Mitbestimmung (§ 87), Anhörung (§ 102), Information.** Ohne Anhörung ist die Kündigung unwirksam.
- **Pausen und Lage der Arbeitszeit sind echte Mitbestimmung; die Betriebszeitung ersetzt keine Einigung.**

### Selbsttest

<details>
<summary>Frage 1: Ein Betrieb hat 80 Beschäftigte, darunter 25 Auszubildende. Welche Gremien können gewählt werden, und welches ist Pflicht?</summary>
Betriebsrat (ab fünf wahlberechtigten Arbeitnehmern) und JAV (ab fünf Jugendlichen oder Auszubildenden) können gewählt werden. Pflicht ist keines von beiden: Der Betriebsrat entsteht nur, wenn die Belegschaft ihn wählt. Die JAV setzt einen bestehenden Betriebsrat voraus (§§ 1, 60 BetrVG).
</details>

<details>
<summary>Frage 2: Nennen Sie Wahlberechtigte, Wahlart und Amtszeit der JAV. Wie lange amtiert dagegen der Betriebsrat?</summary>
Wahlberechtigt sind die Arbeitnehmer unter 18 und alle Auszubildenden (ohne Altersgrenze seit 2021); sie wählen die JAV selbst (nicht ernannt). Amtszeit zwei Jahre, Wahl im Herbst (1. Oktober bis 30. November). Der Betriebsrat amtiert vier Jahre (§ 21 BetrVG).
</details>

<details>
<summary>Frage 3: Darf die JAV allein eine Betriebsvereinbarung mit dem Arbeitgeber schließen? Was kann sie stattdessen tun?</summary>
Nein. Sie hat keine eigenen Mitbestimmungsrechte. Sie beantragt Maßnahmen beim Betriebsrat, überwacht Schutzvorschriften, entsendet einen Vertreter in dessen Sitzungen (bei Punkten, die besonders junge Beschäftigte betreffen, nimmt die ganze JAV teil) und hat Stimmrecht, wenn ein Beschluss überwiegend junge Beschäftigte betrifft (§§ 67, 70 BetrVG). Betriebsvereinbarungen schließt der Betriebsrat (§ 77 BetrVG).
</details>

<details>
<summary>Frage 4: Ordnen Sie zu: Anhörung vor Kündigungen · Pausenregelung · Beantragen von Berufsbildungsmaßnahmen beim Betriebsrat · Verhandeln einer Betriebsvereinbarung.</summary>
Anhörung vor Kündigungen: Betriebsrat (§ 102). Pausenregelung: Betriebsrat, echte Mitbestimmung (§ 87 Abs. 1 Nr. 2). Berufsbildungsmaßnahmen beantragen: JAV, aber sie wendet sich damit an den Betriebsrat (§ 70). Betriebsvereinbarung verhandeln: Betriebsrat, die JAV nur indirekt über ihn.
</details>

<details>
<summary>Frage 5: Der Arbeitgeber verlängert per Aushang die tägliche Arbeitszeit vorübergehend und kürzt die Pausen, ohne den Betriebsrat vorher zu beteiligen. Ist das wirksam?</summary>
Nein. Lage und Verteilung der Arbeitszeit samt Pausen und die vorübergehende Verlängerung unterliegen der echten Mitbestimmung (§ 87 Abs. 1 Nr. 2 und 3 BetrVG). Ohne Einigung oder Spruch der Einigungsstelle ist die Maßnahme unwirksam; die alten Bedingungen gelten weiter.
</details>

<details>
<summary>Frage 6: Darf der Betriebsrat allein über Einstellungen und Gehälter entscheiden?</summary>
Nein. Bei Einstellungen hat er in Unternehmen mit mehr als 20 wahlberechtigten Arbeitnehmern nur ein Zustimmungsverweigerungsrecht aus bestimmten Gründen (§ 99 BetrVG); die Entscheidung bleibt beim Arbeitgeber. Einzelne Gehälter sind Sache des Arbeitsvertrags.
</details>

---

## 8.6 Tarifrecht {#86-tarifrecht}

**Einordnung:**  
AP2 / WiSo, für AP1 nicht prüfungsrelevant. Fragenkomplex 08 (Katalogstelle T2-WiSo-01.08), Taxonomiestufe Verständnis bis Anwendung. Behandelt, wer Arbeitsbedingungen kollektiv aushandelt, für wen der Tarifvertrag gilt und wie er sich zum Arbeitsvertrag verhält. Rechtsgrundlagen sind Art. 9 Abs. 3 des Grundgesetzes (GG) und das Tarifvertragsgesetz (TVG). Die Beteiligungsrechte im Betrieb stehen in Abschnitt 8.5, der Ausbildungsvertrag in 8.1.

### Tarifautonomie und Tarifvertragsparteien

- **Tarifautonomie** heißt: Gewerkschaften und Arbeitgeber(verbände) regeln Löhne und Arbeitsbedingungen **selbst**, ohne dass der Staat sie festlegt. Verfassungsgrundlage ist die Koalitionsfreiheit in Art. 9 Abs. 3 GG: das Recht, zur Wahrung und Förderung der Arbeits- und Wirtschaftsbedingungen Vereinigungen zu bilden.
- Der Staat setzt nur einen Mindestschutz: den gesetzlichen Mindestlohn (MiLoG), die Höchstgrenzen der Arbeitszeit (ArbZG) und die Mindestausbildungsvergütung (§ 17 BBiG).
- **Tarifvertragsparteien** sind Gewerkschaften, einzelne Arbeitgeber und Vereinigungen von Arbeitgebern (§ 2 TVG). Der **Betriebsrat ist keine Tarifpartei.** Er verhandelt nicht über Tarifverträge, sondern schließt Betriebsvereinbarungen (8.5).
- Ein Tarifvertrag ist eine schriftliche Vereinbarung (§ 1 TVG). Sein **normativer Teil** wirkt wie ein Gesetz für die einzelnen Arbeitsverhältnisse (Inhalt, Abschluss, Beendigung). Der **schuldrechtliche Teil** regelt die Pflichten der Vertragsparteien untereinander, zum Beispiel die Friedenspflicht.

### Arten und Inhalte

| Art | Wer schließt ihn? | Wofür gilt er? |
|---|---|---|
| **Flächentarifvertrag** (Verbandstarifvertrag) | Gewerkschaft und Arbeitgeberverband | die tarifgebundenen Betriebe einer Branche in einer Region (zum Beispiel Metall- und Elektroindustrie NRW) |
| **Haus-/Firmentarifvertrag** | Gewerkschaft und einzelner Arbeitgeber | nur dieser Betrieb oder dieses Unternehmen |

Nach Gegenstand unterscheidet man **Manteltarifvertrag** (allgemeine Arbeitsbedingungen wie Arbeitszeit, Urlaub, Kündigungsfristen), **Entgelttarifvertrag** (Höhe von Löhnen und Gehältern, Zulagen) und Entgeltrahmentarifvertrag (Eingruppierung).

- **Typische Inhalte:** Entgelt, Arbeitszeit und Pausen, Urlaubsdauer, Sozialleistungen, Kündigungsfristen und Grundsätze des Arbeitsschutzes. Tarifverträge dürfen auch betriebliche und betriebsverfassungsrechtliche Fragen ordnen (§ 1 Abs. 1 TVG; § 3 Abs. 2 TVG lässt solche Normen im ganzen Betrieb wirken, sobald der Arbeitgeber tarifgebunden ist).
- **Typische Nicht-Inhalte:** Einzelentscheidungen wie die Beförderung einer bestimmten Person, ihre Versetzung oder ihre Projektzuordnung. Ein Tarifvertrag kann Mindestgehalt und Beförderungskriterien festlegen, nicht aber, dass eine bestimmte Person befördert wird. Das bleibt Sache des Arbeitgebers (und des Betriebsrats nach 8.5).

### Tarifbindung: für wen gilt der Tarifvertrag?

Der Tarifvertrag gilt **nicht für alle** Beschäftigten oder Betriebe einer Branche, sondern für die **tarifgebundenen**:

- **Tarifgebunden** sind die Mitglieder der Tarifvertragsparteien und der Arbeitgeber, der selbst Partei eines Haustarifvertrags ist (§ 3 Abs. 1 TVG). Der Tarifvertrag wirkt dann **unmittelbar und zwingend** (§ 4 Abs. 1 TVG): Er gilt direkt für das Arbeitsverhältnis, ohne dass der Arbeitsvertrag ihn erwähnen muss.
- Beide Seiten müssen gebunden sein: der Betrieb über die Verbandsmitgliedschaft (oder als Partei eines Haustarifvertrags) **und** der Beschäftigte über die Gewerkschaftsmitgliedschaft. Fehlt eine Seite, besteht keine unmittelbare Tarifwirkung.
- **Allgemeinverbindlicherklärung (AVE, § 5 TVG):** Das Bundesarbeitsministerium kann einen Tarifvertrag für allgemeinverbindlich erklären. Dafür müssen die Tarifvertragsparteien es gemeinsam beantragen, der Tarifausschuss muss zustimmen (Einvernehmen), und es muss im öffentlichen Interesse geboten sein. Der Tarifvertrag gilt dann im Geltungsbereich auch für Außenseiter, also für nicht gebundene Betriebe und Beschäftigte. Das ist die Ausnahme, nicht die Regel.
- **Weitere Wege zum Tarif:** Der Arbeitsvertrag kann auf den Tarifvertrag verweisen (Bezugnahmeklausel); viele tarifgebundene Betriebe wenden ihn so auch auf Nichtmitglieder an. Dann gilt er kraft Vertrag, nicht kraft Gesetzes.
- **Austritt aus dem Verband** befreit nicht von einem laufenden Tarifvertrag: Die Bindung bleibt bis zu dessen Ende bestehen (§ 3 Abs. 3 TVG). Danach gelten die Tarifregeln weiter, bis eine andere Abmachung sie ersetzt (§ 4 Abs. 5 TVG, Nachwirkung).
- **Ohne Tarifbindung** gilt der Einzelvertrag. Er darf aber nie die gesetzlichen Untergrenzen unterschreiten, etwa Mindestausbildungsvergütung (§ 17 BBiG), Mindestlohn oder gesetzlichen Mindesturlaub. Für Auszubildende gilt zusätzlich: Unterschreitet die Vergütung den einschlägigen Tarif um mehr als 20 Prozent, ist sie in der Regel nicht angemessen (§ 17 Abs. 4 BBiG), auch wenn der Betrieb nicht tarifgebunden ist. Ein Betrieb ohne Tarifbindung ist daher **nicht völlig frei**, aber auch nicht an die höheren Tarifwerte gebunden.

### Günstigkeitsprinzip: der Tarifvertrag als Untergrenze

- **Abweichungen vom Tarifvertrag sind nur zulässig, wenn sie den Arbeitnehmer besserstellen** oder der Tarifvertrag sie ausdrücklich gestattet (§ 4 Abs. 3 TVG).
- **Praktisch:** Der Tarifvertrag ist ein Mindeststandard, **keine Obergrenze.** Nach oben darf abgewichen werden, nach unten nur, wenn der Tarifvertrag das selbst erlaubt (Öffnungsklausel). Eine nicht erlaubte ungünstigere Klausel im Arbeitsvertrag ist insoweit unwirksam; der Rest des Vertrags bleibt bestehen.
- **Beispiel:** Tarifvertrag 30 Urlaubstage, Arbeitsvertrag 26 Tage, beide Seiten tarifgebunden → es gelten 30 Tage. Stünden im Arbeitsvertrag 32 Tage, gälten 32. Der gesetzliche Mindesturlaub wäre nur die Untergrenze und spielt hier keine Rolle. Ein Mittelwert oder der Vorrang der jüngeren Vereinbarung gilt im Tarifrecht nicht.
- **Rangfolge im Überblick:** Gesetz (Mindeststandard) → Tarifvertrag → Betriebsvereinbarung → Arbeitsvertrag; jeweils darf zugunsten der Beschäftigten abgewichen werden. Betriebsvereinbarungen über Entgelt und andere üblicherweise tariflich geregelte Arbeitsbedingungen sind allerdings grundsätzlich ausgeschlossen, wenn ein Tarifvertrag besteht oder üblich ist (Tarifvorrang, § 77 Abs. 3 BetrVG).

⚠️ **Typische Falle:** Erst die **Tarifbindung** prüfen, dann die **Günstigkeit**. Ist nur eine Seite gebunden und gibt es weder AVE noch Bezugnahmeklausel, gilt der Tarifvertrag für das Arbeitsverhältnis nicht, auch wenn er günstiger wäre (Ausnahme: betriebliche Regelungen, § 3 Abs. 2 TVG).

### Friedenspflicht und Arbeitskampf

- **Friedenspflicht:** Solange ein Tarifvertrag gilt, darf über die darin geregelten Gegenstände **nicht gestreikt** werden, und der Arbeitgeber darf nicht aussperren. Das ist die **relative** Friedenspflicht; sie ist jedem Tarifvertrag eigen. Eine **absolute** Friedenspflicht, die jeden Arbeitskampf ausschließt, müsste ausdrücklich vereinbart werden.
- **Ende der Friedenspflicht:** Sie endet mit dem Ablauf des Tarifvertrags. In den anschließenden Verhandlungen sind Warnstreiks und weitere Arbeitskämpfe zulässig, soweit das Kampfziel tariflich regelbar ist und die Maßnahmen verhältnismäßig bleiben.
- **Arbeitskampfmittel:** Streik der Arbeitnehmerseite, Aussperrung der Arbeitgeberseite (meist als Abwehr; das Arbeitsverhältnis ruht dann in der Regel nur, es endet nicht). Ein Streik wird in der Regel von einer Gewerkschaft getragen; ob eine **Urabstimmung** (Abstimmung der Mitglieder über den Streik) nötig ist, regelt deren Satzung. Warnstreiks sind kurze, befristete Arbeitsniederlegungen während der Verhandlungen.
- **Zusammenhang mit der Autonomie:** Beide Seiten tauschen Mitsprache (Tarifautonomie) gegen Planungssicherheit (Friedenspflicht). Die Gewerkschaft handelt für die Beschäftigten die Bedingungen aus, die Betriebe rechnen während der Laufzeit mit festen Kosten.

### Praxisbeispiel

Ein Flächentarifvertrag der Metall- und Elektroindustrie sieht 30 Urlaubstage und 1.300 Euro Vergütung für Auszubildende im dritten Ausbildungsjahr vor. Die Kaltenweider Metallbau GmbH ist kein Verbandsmitglied und zahlt 1.150 Euro bei 20 Urlaubstagen. Der Tarifvertrag ist **nicht** für allgemeinverbindlich erklärt.

- Ohne Verbandsmitgliedschaft und ohne AVE besteht keine Tarifbindung. Es gilt der Einzelvertrag.
- Er darf aber die gesetzlichen Untergrenzen nicht unterschreiten (§ 17 BBiG; gesetzlicher Mindesturlaub). Innerhalb dieser Grenzen sind 1.150 Euro zulässig: Die Grenze liegt bei 80 Prozent des Tarifs, also 1.300 × 0,8 = 1.040 Euro. 20 Tage sind bei Volljährigen mit Fünftagewoche zulässig; Jugendliche haben mehr Urlaub (Abschnitt 8.3).
- Wäre der Tarifvertrag für allgemeinverbindlich erklärt, müsste der Betrieb 30 Tage und 1.300 Euro gewähren. Wäre der Betrieb nur im Verband, gälte das unmittelbar allein für Auszubildende, die Mitglied der Gewerkschaft sind; für die anderen nur, wenn ihr Vertrag auf den Tarif verweist.
- **Gegenfall:** Ein IT-Systemhaus im Arbeitgeberverband und eine gewerkschaftlich organisierte Fachkraft mit 26 Urlaubstagen im Vertrag trotz tariflicher 30 Tage → Günstigkeitsprinzip, es gelten 30 Tage.

### Typische IHK-Aufgabenstellungen

- Erklären Sie Tarifautonomie und Friedenspflicht und beschreiben Sie, wie beide zusammenhängen.
- Entscheiden Sie in einem Fall, welche Regelung gilt (Tarifvertrag oder Arbeitsvertrag) und begründen Sie mit dem Günstigkeitsprinzip.
- Prüfen Sie, ob ein Betrieb ohne Verbandsmitgliedschaft an einen Flächentarifvertrag gebunden ist.
- Unterscheiden Sie Flächentarifvertrag, Haustarifvertrag und Betriebsvereinbarung.
- Nennen Sie Inhalte, die ein Tarifvertrag typischerweise regelt, und Inhalte, die er nicht regelt.

### Merksätze

- **Tarifautonomie: Die Sozialpartner regeln es, nicht der Staat** (Art. 9 Abs. 3 GG).
- **Tarifbindung braucht Mitgliedschaft auf beiden Seiten, oder AVE – nicht: gilt automatisch.**
- **Günstiger geht immer, schlechter nur, wenn der Tarifvertrag es selbst erlaubt** (§ 4 Abs. 3 TVG).
- **Friedenspflicht: Solange der Vertrag läuft, kein Streik um seine Inhalte.**
- **Betriebsrat ≠ Tarifpartei.** Tarifvertrag = Gewerkschaft; Betriebsvereinbarung = Betriebsrat.
- **Flächentarifvertrag: Verband, Branche. Haustarifvertrag: ein Unternehmen.**
- **Der Tarifvertrag regelt Standards, keine Einzelentscheidungen.**

### Selbsttest

<details>
<summary>Frage 1: Ein Tarifvertrag sieht 30 Urlaubstage vor, im Arbeitsvertrag stehen 26. Beide Seiten sind tarifgebunden. Welche Regelung gilt?</summary>
30 Tage. Nach dem Günstigkeitsprinzip (§ 4 Abs. 3 TVG) setzt sich die für den Beschäftigten günstigere Regelung durch. Die Klausel mit 26 Tagen ist insoweit unwirksam. Ein Mittelwert oder ein Vorrang der neueren Vereinbarung gelten nicht; der gesetzliche Mindesturlaub ist nur die Untergrenze.
</details>

<details>
<summary>Frage 2: Gilt ein nicht allgemeinverbindlicher Flächentarifvertrag für einen Betrieb, der nicht im Arbeitgeberverband ist?</summary>
Nein, es besteht keine Tarifbindung (§§ 3, 4, 5 TVG). Es gilt der Einzelvertrag, begrenzt durch die gesetzlichen Untergrenzen (zum Beispiel Mindestausbildungsvergütung, Mindesturlaub; bei Auszubildenden in der Regel höchstens 20 Prozent unter Tarif, § 17 Abs. 4 BBiG). Der Betrieb kann den Tarifvertrag freiwillig oder per Bezugnahme anwenden.
</details>

<details>
<summary>Frage 3: Erklären Sie Tarifautonomie und Friedenspflicht und ihren Zusammenhang.</summary>
Tarifautonomie (Art. 9 Abs. 3 GG): Gewerkschaften und Arbeitgeberseite handeln Arbeitsbedingungen ohne staatliche Vorgaben aus. Friedenspflicht: Während der Laufzeit darf über die geregelten Inhalte nicht gestreikt (und nicht ausgesperrt) werden. Zusammenhang: Mitsprache bei den Bedingungen im Tausch gegen Planungssicherheit. Mit dem Ablauf des Vertrags endet die Friedenspflicht, dann sind Warnstreiks möglich.
</details>

<details>
<summary>Frage 4: Welche Aussagen sind richtig? (a) Der Betriebsrat verhandelt Tarifverträge. (b) Der Arbeitsvertrag darf zugunsten der Beschäftigten abweichen. (c) Der Tarifvertrag gilt automatisch für alle Betriebe der Branche. (d) Entgelt, Arbeitszeit und Urlaub sind typische Tarifinhalte.</summary>
Richtig sind (b) und (d). (a) falsch: Tarifverhandlungen führen Gewerkschaft und Arbeitgeberseite; der Betriebsrat schließt Betriebsvereinbarungen. (c) falsch: Der Tarifvertrag bindet die Tarifgebundenen, andere nur über AVE oder Bezugnahme.
</details>

<details>
<summary>Frage 5: Nennen Sie den Unterschied zwischen Flächen- und Haustarifvertrag.</summary>
Flächentarifvertrag: zwischen Gewerkschaft und Arbeitgeberverband, für die tarifgebundenen Betriebe einer Branche in einer Region. Haustarifvertrag (Firmentarifvertrag): zwischen Gewerkschaft und einem einzelnen Arbeitgeber, nur für dieses Unternehmen.
</details>

<details>
<summary>Frage 6: Kann ein Tarifvertrag festlegen, dass eine bestimmte Mitarbeiterin zur Teamleiterin befördert wird?</summary>
Nein. Er regelt Standards (Mindestentgelt, Arbeitszeit, Urlaub, ggf. Kriterien für Beförderungen), aber keine individuellen Personalentscheidungen. Die Auswahl der Person bleibt Sache des Arbeitgebers.
</details>

---

## 8.7 Kaufmann, Firma und Handelsregister {#87-kaufmann-firma}

**Einordnung:** AP2 / WiSo, für AP1 nicht prüfungsrelevant. Thema der Wirtschafts- und Sozialkunde (HGB §§ 1–6, 8, 17–19, 29, 30);
Taxonomiestufe 1–3 (Begriffe zuordnen, Fälle prüfen, Namen beurteilen). Die Vollmachten (Prokura, Handlungsvollmacht) sind in
**Modul 07, Abschnitt 7.4** erklärt; hier steht nur, wie sie im Handelsregister auftauchen.

### Kaufmann, Gewerbebetrieb und Kleingewerbe

Das HGB kennt den **Kaufmann** als Träger besonderer Rechte und Pflichten (Buchführung, Firma, Handelsregister, Prokura möglich,
strengere Regeln bei der Rügepflicht, § 377 HGB, dafür weniger Formvorschriften, z. B. ist seine Bürgschaft auch mündlich wirksam, § 350 HGB). Kaufmann ist nach § 1 Abs. 1 HGB, wer ein **Handelsgewerbe** betreibt.

Ein **Gewerbebetrieb** liegt vor, wenn die Tätigkeit
- **selbstständig** ausgeübt wird (nicht als Arbeitnehmer),
- **planmäßig und auf Dauer** angelegt ist,
- **nach außen** am Markt auftritt,
- mit **Gewinnerzielungsabsicht** betrieben wird und
- **kein freier Beruf** ist (Arzt, Anwalt, Architekt).

Nach § 1 Abs. 2 HGB gilt jeder Gewerbebetrieb als Handelsgewerbe – **außer** er erfordert nach Art oder Umfang keinen
kaufmännisch eingerichteten Geschäftsbetrieb. Solche Betriebe heißen **Kleingewerbe**. Die Vermutung spricht also für den Kaufmann;
wer sich auf das Kleingewerbe beruft, muss das begründen und beweisen.

### Der Istkaufmann (§ 1 HGB)

Der **Istkaufmann** ist Kaufmann **kraft Gesetzes**: Er betreibt ein Gewerbe, das einen kaufmännisch eingerichteten Geschäftsbetrieb
erfordert. Es kommt weder auf seinen Willen noch auf die Eintragung an. Er ist aber verpflichtet, seine Firma zur Eintragung ins
Handelsregister anzumelden (§ 29 HGB).

### Kaufmännisch eingerichteter Geschäftsbetrieb – Gesamtbetrachtung

Ob ein **kaufmännisch eingerichteter Geschäftsbetrieb** erforderlich ist, entscheidet eine **Gesamtbetrachtung von Art und Umfang**.
Das HGB nennt **keine festen Schwellenwerte** – weder für Umsatz noch für Mitarbeiter. Typische **Indizien** (Anzeichen, die zusammen ein Bild ergeben):

| Indiz | spricht für kaufmännische Einrichtung | spricht für Kleingewerbe |
|---|---|---|
| Geschäftsvorfälle | viele, vielfältig, laufend | wenige, einfach |
| Buchführungsbedarf | geordnete Buchführung mit Bilanz nötig | Kassenbuch reicht |
| Organisation | Verwaltung, Ablage, Schriftverkehr, Personal | Inhaber erledigt alles allein |
| Lager und Kredit | Lagerhaltung, Kreditgeschäfte, Debitoren (Kunden mit offenen Rechnungen) | keine |
| Größe | hoher Umsatz, mehrere Mitarbeiter, mehrere Standorte | kleiner Umsatz, keine Mitarbeiter |

⚠️ **Typischer Fehler in der Klausur:** eine Umsatz- oder Mitarbeitergrenze nennen. Die Größe ist ein Indiz unter mehreren,
**kein** zwingendes Merkmal. Ein Ein-Mann-Betrieb kann Kaufmann sein, wenn Art und Umfang es erfordern; ein größerer Betrieb mit
einfachen Abläufen nicht unbedingt.

### Der Kannkaufmann (§ 2 HGB)

Der **Kannkaufmann** betreibt ein **Kleingewerbe**. Er ist nicht Kaufmann, kann es aber **freiwillig** werden: Er lässt seine
Firma ins Handelsregister eintragen. **Erst durch die Eintragung** ist er Kaufmann – die Eintragung ist hier **konstitutiv**
(rechtsbegründend). Ohne Eintragung bleibt er **Nichtkaufmann** und unterliegt den Sonderregeln des HGB nicht.
Für Land- und Forstwirtschaft gibt es eine ähnliche Wahlmöglichkeit (§ 3 HGB).

Ist die Firma eines Gewerbes eingetragen, zählt der Einwand nicht mehr, es sei nur ein Kleingewerbe: Wer sich auf die Eintragung beruft, darf den Inhaber als Kaufmann behandeln (§ 5 HGB).

### Der Formkaufmann (§ 6 HGB)

Der **Formkaufmann** ist Kaufmann **kraft Rechtsform**: **GmbH** (§ 13 Abs. 3 GmbHG), **AG** (§ 3 Abs. 1 AktG) und Genossenschaft sind
immer Kaufmann, **unabhängig von Art und Umfang ihrer Tätigkeit** – auch wenn sie noch kein Geschäft betreiben. Mit der Eintragung
ist die Gesellschaft als juristische Person entstanden und damit Kaufmann.

⚠️ **OHG und KG sind keine Formkaufleute.** Sie sind Handelsgesellschaften (§ 6 Abs. 1 HGB) und setzen ein Handelsgewerbe voraus;
übt die Gesellschaft nur ein Kleingewerbe (oder bloße Vermögensverwaltung) aus, ist sie bis zur Eintragung eine GbR und wird erst mit
der Eintragung zur OHG (§ 107 HGB).

### Wirkung der Eintragung: deklaratorisch oder konstitutiv

Die Handelsregistereintragung wirkt je nach Kaufmannsart unterschiedlich. Diese Unterscheidung wird in der Prüfung am häufigsten
abgefragt:

| Art | Rechtsgrundlage | Wann ist man Kaufmann? | Wirkung der Eintragung |
|---|---|---|---|
| **Istkaufmann** | § 1 HGB | schon durch das Handelsgewerbe | **deklaratorisch** (stellt nur fest) |
| **Kannkaufmann** | § 2 HGB | erst durch die freiwillige Eintragung | **konstitutiv** (begründet die Eigenschaft) |
| **Formkaufmann** | § 6 HGB | durch die Rechtsform (GmbH, AG) | die Gesellschaft entsteht mit der Eintragung |

**Eselsbrücke:** deklaratorisch = *erklärend* (der Kaufmann war es schon), konstitutiv = *schaffend* (die Eintragung macht ihn
erst dazu).

### Die Firma als Handelsname (§ 17 HGB)

Die **Firma** ist der **Handelsname des Kaufmanns**, unter dem er seine Geschäfte betreibt und unter dem er klagen und verklagt
werden kann (§ 17 HGB). Sie ist **nicht das Unternehmen selbst** (die wirtschaftliche Einheit), **nicht der Inhaber** und
**nicht die Rechtsform** – der Rechtsformzusatz ist nur ein Bestandteil der Firma. Die Firma kann den Inhabernamen
enthalten, muss es aber nicht. Der Kleingewerbetreibende und der Freiberufler haben keine Firma, sondern führen ihren
bürgerlichen Namen.

### Firmenarten

| Firmenart | Bildung | Beispiel |
|---|---|---|
| **Personenfirma** | Name eines oder mehrerer Inhaber | Hilde Brandt e.K. |
| **Sachfirma** | Gegenstand des Unternehmens | Kieler Netzwerktechnik GmbH |
| **Fantasiefirma** | frei erfundener Name | Lumavio GmbH |
| **Mischfirma** | Kombination daraus | Brandt Systemhaus GmbH (Name + Gegenstand) |

Seit der Handelsrechtsreform ist die Wahl weitgehend frei. Fantasienamen sind erlaubt, solange sie zur Kennzeichnung geeignet
sind und nicht irreführen. Der **Rechtsformzusatz ist immer Pflicht**.

### Firmengrundsätze

Die Firma muss bestimmten Grundsätzen genügen; das Registergericht prüft sie bei der Anmeldung. Im Kurs werden vier
Grundsätze unterschieden (bei fünf Grundsätzen kommt die Öffentlichkeit dazu):

| Grundsatz | Inhalt | Fundstelle |
|---|---|---|
| **Wahrheit** | Die Firma darf nicht über wesentliche geschäftliche Verhältnisse täuschen (Art, Umfang, Rechtsform, Preisstellung). | § 18 Abs. 2 HGB |
| **Klarheit** | Die Firma muss zur **Kennzeichnung geeignet** sein und **Unterscheidungskraft** besitzen. | § 18 Abs. 1 HGB |
| **Beständigkeit** | Die Firma darf bei Namensänderung, Inhaberwechsel oder Gesellschafterwechsel **fortgeführt** werden; sie wird nicht beliebig gewechselt. | §§ 21, 22, 24 HGB |
| **Ausschließlichkeit** | Die Firma muss sich von allen am selben Ort eingetragenen Firmen **deutlich unterscheiden**. | § 30 HGB |
| (**Öffentlichkeit**) | Die Firma wird im Handelsregister eingetragen und ist für jeden einsehbar. | §§ 8, 9, 29 HGB |

⚠️ **Klarheit gegen Ausschließlichkeit trennen:** Klarheit fragt, ob der Name den Kaufmann überhaupt **kennzeichnen** kann
(Unterscheidungskraft an sich). Ausschließlichkeit fragt, ob er sich von **anderen eingetragenen Firmen am Ort** unterscheidet.

⚠️ **Beständigkeit hat zwei Seiten:** Bei einem Inhaberwechsel muss die Firma **nicht geändert** werden – sie darf mit
Einwilligung fortgeführt werden. Und: Ein beliebig häufiger Firmenwechsel ist mit dem Grundsatz nicht vereinbar. Falsch wäre die
Aussage, der Inhaberwechsel erzwinge einen neuen Namen.

### Rechtsformzusatz (§ 19 HGB)

Jede Firma muss die **Rechtsform erkennbar** machen, damit Geschäftspartner die Haftungsverhältnisse einschätzen können:

- Einzelkaufmann: **e.K.**, e. Kfm., e. Kfr. oder die Bezeichnung eingetragener Kaufmann bzw. eingetragene Kauffrau
- OHG und KG: Zusatz **OHG** bzw. **KG** (oder gleichbedeutende Bezeichnung)
- GmbH: **GmbH**; Unternehmergesellschaft: **UG (haftungsbeschränkt)** (siehe 8.8); AG: **AG**

Ein **falscher** Rechtsformzusatz ist unwahr und damit unzulässig (Firmenwahrheit); ein **fehlender** macht die Firma nicht
eintragungsfähig.

### Beispiele zur Zulässigkeit (Firmenwahrheit)

- **Falscher Zusatz:** Eine GmbH darf nicht als AG auftreten. Der Zusatz AG würde über die Haftungsform und die Organe
  täuschen; es bleibt bei GmbH.
- **Irreführende Angaben:** Wertende Preisangaben wie Billig, Günstig oder Discount im Firmenkern versprechen etwas, das
  dauerhaft stimmen müsste. Sie sind heikel und werden vom Registergericht beanstandet. Werbeaussagen gehören in den
  **Slogan**, der nicht dem Firmenrecht unterliegt.
- **Täuschung über den Gegenstand:** Ein Metallbauer darf sich nicht als Softwarehaus firmieren.
- **Fehlender Zusatz:** Ein Name ohne Rechtsformzusatz ist für keine Rechtsform eintragungsfähig.

Zwei **Gestaltungsalternativen** für einen Einzelkaufmann Mustermann im IT-Service: Personenfirma mit sachlichem Zusatz
(Mustermann IT-Service e.K.) oder Fantasiefirma ohne wertende Aussage (NordIT e.K.).

### Das Handelsregister und der Registerauszug

Das **Handelsregister** ist das öffentliche Verzeichnis der Kaufleute und Handelsgesellschaften (§ 8 HGB), geführt vom
**Amtsgericht** als Registergericht. Jeder darf es einsehen (§ 9 HGB), heute online über das gemeinsame Registerportal der Länder.
Anmeldungen müssen **elektronisch in öffentlich beglaubigter Form** eingereicht werden (§ 12 HGB), in der Regel über den Notar.

Das Register ist in zwei Abteilungen gegliedert:

| Abteilung | Eintragungen | Kürzel |
|---|---|---|
| **A** | Einzelkaufleute (e.K.), OHG, KG | **HRA** |
| **B** | Kapitalgesellschaften (GmbH, UG, AG) | **HRB** |

Am Kürzel der Nummer erkennt man die Abteilung und damit die Rechtsformgruppe (Personenunternehmen oder Kapitalgesellschaft); welche
Rechtsform es genau ist, zeigt die Firma mit ihrem Zusatz.

⚠️ **Typische Falle:** Die **GmbH & Co. KG** steht in Abteilung **A**, denn sie ist eine KG. Ihre Komplementärin, die GmbH, hat zusätzlich einen eigenen Eintrag in Abteilung **B**.

**Inhalt eines Registerauszugs** (Beispiel, frei erfunden):

| Feld | Eintrag |
|---|---|
| Registergericht, Nummer | Amtsgericht Musterstadt, HRB 12345 |
| Firma | Lumavio GmbH |
| Sitz | Musterstadt |
| Stammkapital | 25.000 EUR |
| Geschäftsführer | Anna Muster |
| Prokura | Thomas Berg, allein vertretungsberechtigt |

Aus dem Auszug liest man:
- **Abteilung B**, weil HRB: Es ist eine Kapitalgesellschaft. Dass es eine **GmbH** ist, zeigen der Zusatz in der Firma und das Feld
  Stammkapital.
- **Prokura** (Vollmacht nach §§ 48 ff. HGB; Grundbegriffe in **Modul 07, Abschnitt 7.4 – Vollmachten**). Ist ein Prokurist **allein**
  vertretungsberechtigt, spricht man von **Einzelprokura**; müssten zwei Personen gemeinsam handeln, wäre es
  **Gesamtprokura** (§ 48 Abs. 2 HGB). Die Prokura wird zur Eintragung angemeldet (§ 53 HGB), wirksam ist sie aber schon mit
  der Erteilung – die Eintragung ist **deklaratorisch**.
- Die **Handlungsvollmacht** wird dagegen nicht eingetragen.

### Haftung des e.K.

Der eingetragene Kaufmann ist **keine juristische Person**, sondern eine **natürliche Person**. Die Firma (z. B. Hilde Brandt e.K.)
ist nur ihr Handelsname und **kein eigenes Rechtssubjekt** (sie kann selbst nichts besitzen oder schulden) **und kein Haftungsschild**. Verpflichtungen aus dem Betrieb treffen
daher den Inhaber persönlich:

- **unbeschränkt** (der Höhe nach unbegrenzt) und **unmittelbar** (kein Gesellschaftsvermögen, das vorher haften müsste),
- mit dem **gesamten Vermögen**: Geschäftsvermögen **und** Privatvermögen (private Konten, Fahrzeuge, Immobilien).

Die Trennung von Betriebs- und Privatvermögen gibt es nur **buchhalterisch und steuerlich**, nicht haftungsrechtlich.
Haftungsbeschränkung gibt es nur über die **Rechtsform** (siehe 8.8), nie über die Firmierung.

### Praxisbeispiel

Die Netzwerktechnikerin Ines Voss richtet allein einen IT-Servicebetrieb ein: ohne Mitarbeiter, ohne Lager, mit einfacher
Einnahmen-Überschuss-Rechnung. Sie ist **Kleingewerbetreibende** und damit zunächst **Nichtkaufmann**. Weil sie mehr Vertrauen
bei Firmenkunden gewinnen will, meldet sie ihre Firma zur Eintragung an (Voss IT-Service e.K.) und wird dadurch
**Kannkaufmann** – die Eintragung ist konstitutiv. Drei Jahre später beschäftigt sie acht Mitarbeitende, handelt mit
Lizenzen und braucht Buchführung mit Bilanz: Sie ist jetzt **Istkauffrau** nach § 1 HGB, und die Eintragung wirkt nur noch
feststellend. Gründet sie später die Voss IT Solutions GmbH, ist die GmbH **Formkaufmann** (Handelsregister **HRB**), und
für neue Schulden der GmbH haftet nur das Gesellschaftsvermögen. Für ihre alten Schulden als e.K. haftet Voss weiter persönlich.

### Typische IHK-Aufgabenstellungen

- Prüfen Sie, ob ein Betrieb Kaufmann im Sinne des HGB ist (Gewerbebetrieb, Art und Umfang, Kleingewerbe, Kannkaufmann).
- Ordnen Sie Istkaufmann, Kannkaufmann und Formkaufmann ihren Merkmalen zu; bewerten Sie Aussagen zur Wirkung der Eintragung
  (deklaratorisch oder konstitutiv).
- Ordnen Sie Firmennamen der Firmenart zu und beurteilen Sie, ob ein Firmenname zulässig ist (Rechtsformzusatz, Wahrheit).
- Nennen und erklären Sie die Firmengrundsätze.
- Lesen Sie einen Handelsregisterauszug (Abteilung, Rechtsform, Prokura).
- Begründen Sie, warum und womit der Einzelkaufmann haftet.

### Merksätze

- **Istkaufmann: Tätigkeit macht ihn zum Kaufmann – Eintragung nur deklaratorisch. Kannkaufmann: Eintragung macht ihn erst
  dazu – konstitutiv.**
- **Feste Schwellenwerte gibt es nicht** – Art und Umfang im Gesamtbild entscheiden.
- **Formkaufmann = Rechtsform** (GmbH, AG); OHG und KG sind es nicht.
- **Die Firma ist der Name, nicht das Unternehmen.** Der Rechtsformzusatz ist Pflicht und muss wahr sein.
- **Wahrheit, Klarheit, Beständigkeit, Ausschließlichkeit** – Klarheit = Unterscheidungskraft, Ausschließlichkeit = Unterschied
  zu den Firmen am Ort.
- **HRA = e.K., OHG, KG; HRB = Kapitalgesellschaften.**
- **Ein Name schützt nicht:** Haftungsbeschränkung gibt es nur über die Rechtsform.

### Selbsttest

<details>
<summary>Frage 1: Ein Handwerker betreibt allein, ohne Buchführung und Lager, ein kleines Metallbau-Gewerbe. Ist er Kaufmann?</summary>
Nein, zunächst nicht: Sein Gewerbe erfordert nach Art und Umfang keinen kaufmännisch eingerichteten Geschäftsbetrieb
(§ 1 Abs. 2 HGB), er ist **Kleingewerbetreibender** und damit kein **Istkaufmann**. Er kann sich aber freiwillig eintragen lassen
und wird dann **Kannkaufmann** (§ 2 HGB); die Eintragung wirkt **konstitutiv**. Ohne Eintragung bleibt er Nichtkaufmann.
</details>

<details>
<summary>Frage 2: Ein Online-Shop hat 8 Mitarbeitende und rund 600.000 EUR Umsatz. Welche Schritte führen zur Kaufmannseigenschaft?</summary>
(1) Gewerbebetrieb? Ja: selbstständig, planmäßig, nach außen, Gewinnerzielungsabsicht, kein freier Beruf. (2) Erfordert er einen
kaufmännisch eingerichteten Betrieb? Ja, nach Indizien wie Umsatz, Personal, vielen Einzelgeschäften, Lagerhaltung und
Buchführungsbedarf (Gesamtbetrachtung, keine feste Grenze). (3) Ergebnis: **Istkaufmann kraft Gesetzes**. (4) Die Eintragung ist
Pflicht, wirkt aber nur **deklaratorisch**.
</details>

<details>
<summary>Frage 3: Warum darf die Mustermann-Metall GmbH nicht als Mustermann-Metall Stahl AG auftreten?</summary>
Der Zusatz AG wäre **unwahr** und würde über Rechtsform und Haftung täuschen. Das verletzt den Grundsatz der **Firmenwahrheit**
(§ 18 Abs. 2 HGB); der **Rechtsformzusatz** (§ 19 HGB) muss die tatsächliche Rechtsform wiedergeben. Es bleibt bei GmbH, auch wenn
der andere Name werblich attraktiver wäre.
</details>

<details>
<summary>Frage 4: Warum könnte das Registergericht die Firma Billig-IT Mustermann ablehnen? Nennen Sie zwei Alternativen.</summary>
(1) **Firmenwahrheit:** Billig ist eine wertende Preisangabe, die dauerhaft stimmen müsste. (2) Es fehlt der zwingende
**Rechtsformzusatz** (hier e.K.). Alternativen: Mustermann IT-Service e.K. (Personenfirma mit sachlichem Zusatz) oder Mustermann
Systemhaus e.K. bzw. eine Fantasiefirma mit e.K.; die Preisaussage gehört in den Werbeslogan.
</details>

<details>
<summary>Frage 5: Was erkennt man am Kürzel HRB, und was bedeutet Einzelprokura im Registerauszug?</summary>
HRB = **Abteilung B**, also eine **Kapitalgesellschaft** (GmbH, UG, AG). **Einzelprokura** heißt: Der Prokurist ist **allein**
vertretungsberechtigt; bei Gesamtprokura nur gemeinsam mit einer weiteren Person. Die Eintragung der Prokura ist deklaratorisch.
</details>

<details>
<summary>Frage 6: Womit haftet der Einzelkaufmann Max Mustermann e.K.?</summary>
**Unbeschränkt und unmittelbar** mit Geschäfts- **und** Privatvermögen. Die Firma ist nur ein Name, kein eigenes Rechtssubjekt; die
Trennung von Betriebs- und Privatvermögen besteht nur buchhalterisch und steuerlich.
</details>

---

## 8.8 Rechtsformen {#88-rechtsformen}

**Einordnung:** AP2 / WiSo, für AP1 nicht prüfungsrelevant. Thema der Wirtschafts- und Sozialkunde (HGB, GmbHG, AktG);
Taxonomiestufe 1–4 (Merkmale zuordnen, Rechtsformen vergleichen und für einen Fall auswählen).

### Rechtsformen im Überblick: Haftung und Kapital

Die **Rechtsform** legt fest, **wer das Unternehmen trägt, wer haftet, wer leitet und wie viel Kapital nötig ist**.
Man unterscheidet:

- **Personenunternehmen** (e.K., OHG, KG): keine juristische Person; mindestens eine Person haftet persönlich; kein
  Mindestkapital. OHG und KG können zwar selbst Verträge schließen und klagen (sie sind rechtsfähig), ihre persönlich haftenden
  Gesellschafter haften aber mit.
- **Kapitalgesellschaften** (GmbH, UG, AG): **juristische Person** mit eigenem Vermögen; Haftung nur mit dem
  **Gesellschaftsvermögen**; Mindestkapital.

| Rechtsform | Gründer (mind.) | Mindestkapital | Haftung | Leitung | Register |
|---|---|---|---|---|---|
| **e.K.** | 1 | keines | unbeschränkt, auch privat | Inhaber allein | HRA |
| **OHG** | 2 | keines | **alle** unbeschränkt, persönlich, gesamtschuldnerisch | Gesellschafter | HRA |
| **KG** | 2 (Komplementär + Kommanditist) | keines | Komplementär unbeschränkt, Kommanditist bis zur Hafteinlage | Komplementär | HRA |
| **GmbH** | 1 | **25.000 EUR** Stammkapital | auf das Gesellschaftsvermögen | Geschäftsführer | HRB |
| **UG (haftungsbeschränkt)** | 1 | ab **1 EUR** | auf das Gesellschaftsvermögen | Geschäftsführer | HRB |
| **AG** | 1 | **50.000 EUR** Grundkapital | auf das Gesellschaftsvermögen | Vorstand (Aufsichtsrat, Hauptversammlung) | HRB |

Zur Haftung: Bei GmbH, UG und AG haften die **Gesellschafter bzw. Aktionäre nicht persönlich**; sie verlieren im Ernstfall ihre
Einlage (§ 13 Abs. 2 GmbHG). Bei OHG und KG gilt § 126 HGB (OHG) bzw. § 171 HGB (Kommanditist).

### OHG und KG

Die **offene Handelsgesellschaft (OHG)** ist eine Gesellschaft von **mindestens zwei Gesellschaftern**, die ein Handelsgewerbe
unter gemeinsamer Firma betreiben. **Alle** Gesellschafter haften den Gläubigern **unbeschränkt, persönlich und gesamtschuldnerisch**
(§ 126 HGB). Gesamtschuldnerisch (auch: solidarisch) heißt: Der Gläubiger darf die ganze Summe von einem einzigen Gesellschafter
verlangen; dieser holt sich den Anteil der anderen intern zurück. Alle sind grundsätzlich gleichberechtigt zur Geschäftsführung und Vertretung berufen.

Die **Kommanditgesellschaft (KG)** hat zwei Arten von Gesellschaftern (§ 161 HGB): mindestens einen **Komplementär**
(Vollhafter) und mindestens einen **Kommanditisten** (Teilhafter).

### Komplementär und Kommanditist

Leitgedanke: **Wer das Risiko trägt, entscheidet – wer nur Geld gibt, kontrolliert.**

| | **Komplementär** | **Kommanditist** |
|---|---|---|
| **Haftung** | unbeschränkt, unmittelbar, mit Privatvermögen | nur bis zur im Register eingetragenen **Hafteinlage** (§ 171 HGB); hat er sie voll eingezahlt und nicht zurückbekommen, haftet er nicht weiter (§ 172 Abs. 4 HGB). Beispiel: 10.000 EUR eingetragen, 6.000 EUR eingezahlt, also noch 4.000 EUR persönliche Haftung |
| **Geschäftsführung** | ja | **ausgeschlossen** (§ 164 HGB) |
| **Vertretung nach außen** | ja – nur er kann die KG verpflichten | **keine Vertretungsmacht** |
| **Rechte trotzdem** | – | **Zustimmungsrecht** bei außergewöhnlichen Geschäften (§§ 164, 116 Abs. 2 HGB), **Kontrollrecht** (Einsicht in den Jahresabschluss, § 166 HGB), Mitwirkung bei Grundlagengeschäften |

**Einsatzfall:** Ein unternehmerisch führender Gesellschafter will Kapital aufnehmen, ohne dass die Geldgeber die Geschäfte führen oder unbeschränkt mithaften.
Bei der **GmbH & Co. KG** ist eine GmbH Komplementärin; formal haftet der Komplementär weiter unbeschränkt – aber nur mit dem
Gesellschaftsvermögen der GmbH.

### GmbH

Die **GmbH** (Gesellschaft mit beschränkter Haftung) ist eine **juristische Person** und **Formkaufmann** (siehe 8.7).

- **Gründung:** durch eine oder mehrere Personen; der **Gesellschaftsvertrag** muss **notariell beurkundet** werden (§ 2 Abs. 1
  GmbHG). Das ist auch online per Videokommunikation möglich, der Notar bleibt aber beteiligt. Die GmbH **entsteht erst mit
  der Eintragung** ins Handelsregister (§ 11 GmbHG).
- **Stammkapital:** mindestens **25.000 EUR** (§ 5 GmbHG); bei der Anmeldung muss auf jeden Geschäftsanteil mindestens ein
  **Viertel** eingezahlt sein und insgesamt mindestens die **Hälfte des Mindeststammkapitals** (12.500 EUR) (§ 7 Abs. 2 GmbHG).
- **Haftung:** den Gläubigern haftet nur das **Gesellschaftsvermögen** (§ 13 Abs. 2 GmbHG).
- **Organe:** **Geschäftsführer** (leiten und vertreten, § 35 GmbHG), **Gesellschafterversammlung**; ein Aufsichtsrat nur bei
  bestimmter Größe.
- **Offenlegung (Publizität):** Die GmbH muss ihren Jahresabschluss offenlegen (§ 325 HGB): bis zu den Jahresabschlüssen für Geschäftsjahre vor 2022 im **Bundesanzeiger**, seither über das
  **Unternehmensregister** (DiRUG); kleine
  Gesellschaften dürfen erleichterte Angaben machen.

⚠️ **Typische Falle:** **Stammkapital** (GmbH, UG) und **Grundkapital** (AG) nicht vertauschen. Und: 12.500 EUR ist nur die Mindest**einzahlung** bei der Anmeldung, das Stammkapital bleibt 25.000 EUR. Den Rest schulden die Gesellschafter der GmbH.

### Ein-Personen-GmbH

Eine GmbH kann auch von **nur einer Person** gegründet werden (§ 1 GmbHG). Dann ist sie einziger Gesellschafter, haftet aber
**nicht privat**: Gläubigern haftet nur das Gesellschaftsvermögen. Deshalb gilt: **Allein gründen heißt nicht automatisch
unbeschränkt haften.** Wer allein 25.000 EUR Stammkapital aufbringt und den Gesellschaftsvertrag notariell beurkunden lässt,
gründet eine GmbH.

### UG (haftungsbeschränkt)

Die **Unternehmergesellschaft (haftungsbeschränkt)**, kurz UG oder Mini-GmbH, ist eine **Variante der GmbH** (§ 5a GmbHG) für
Gründer mit wenig Kapital:

- **Stammkapital ab 1 EUR**, aber unter 25.000 EUR; Haftung wie bei der GmbH auf das Gesellschaftsvermögen beschränkt.
- **Vollständige Bareinzahlung vor der Anmeldung; Sacheinlagen sind ausgeschlossen.**
- **Gesetzliche Rücklage:** Jährlich ist **ein Viertel (25 %) des Jahresüberschusses** zurückzulegen (**Thesaurierungspflicht**, Pflicht zum
  Ansparen). Ein Verlust aus dem Vorjahr wird vorher abgezogen. Die Pflicht endet erst, wenn das Stammkapital auf mindestens 25.000 EUR
  **erhöht** ist; eine Rücklage in dieser Höhe allein genügt nicht. Beispiel: 20.000 EUR Jahresüberschuss, also 5.000 EUR Rücklage.
- **Firma:** Zusatz **UG (haftungsbeschränkt)** (oder Unternehmergesellschaft (haftungsbeschränkt)); als GmbH darf sie sich
  erst nach Kapitalerhöhung auf mindestens 25.000 EUR bezeichnen. Eine **Zwangsumwandlung** nach einem Jahr gibt es nicht.
- Vereinfachte Gründung per **Musterprotokoll** bei höchstens drei Gesellschaftern und einem Geschäftsführer (§ 2 Abs. 1a GmbHG).

**Beurteilung:** Die UG passt bei **wenig Startkapital** und gewünschter **Haftungsbeschränkung**. Nachteile: Rücklagenbindung,
geringe Kapitalausstattung wirkt auf Banken und Lieferanten, voller Buchführungs- und Offenlegungsaufwand einer
Kapitalgesellschaft. Pauschalaussagen wie immer die beste Rechtsform sind falsch; bei viel Kapital passt die GmbH, bei zwei
Partnern ohne Haftungsbeschränkung die GbR oder OHG. Wer einen Geldgeber ohne Geschäftsführung will, wählt die KG (der Kommanditist steht im Handelsregister und haftet nach außen
bis zur Hafteinlage; die stille Gesellschaft ist etwas anderes).

### AG

Die **Aktiengesellschaft** ist eine **juristische Person** mit **Grundkapital von mindestens 50.000 EUR** (§ 7 AktG), das in
Aktien zerlegt ist. Sie kann auch von einer Person gegründet werden. Die **Satzung** muss notariell beurkundet werden. Die Aktionäre
haften **nicht persönlich**.

Die AG hat **drei Organe**:

| Organ | Aufgabe |
|---|---|
| **Vorstand** | leitet die Gesellschaft **unter eigener Verantwortung** (§ 76 AktG) und vertritt sie; wird vom Aufsichtsrat bestellt (§ 84 AktG) |
| **Aufsichtsrat** | **überwacht** den Vorstand (§ 111 AktG); mindestens **drei** Mitglieder (§ 95 AktG) |
| **Hauptversammlung** | Versammlung der **Aktionäre**; entscheidet über Satzungsänderungen, Gewinnverwendung, Kapitalmaßnahmen und wählt die Anteilseignervertreter im Aufsichtsrat |

Der Gewinn wird als **Dividende je Aktie** ausgeschüttet; über die Verwendung des Bilanzgewinns beschließt die Hauptversammlung
(§ 174 AktG).

### Kapitalerhöhung bei der AG

Die Ausgabe neuer Aktien ist eine **Kapitalerhöhung** und damit **Eigenfinanzierung (Beteiligungsfinanzierung)** von außen:

1. **Beschluss der Hauptversammlung** mit mindestens **Dreiviertelmehrheit des vertretenen Grundkapitals** (der Aktien, die bei der Abstimmung vertreten sind; § 182 AktG; die
   Satzung kann etwas anderes bestimmen).
2. **Zeichnung** der neuen Aktien und **Einzahlung** (§ 185 AktG).
3. **Anmeldung und Eintragung** ins Handelsregister; mit der Eintragung ist das Grundkapital erhöht (§§ 188, 189 AktG).

Den Altaktionären steht ein **Bezugsrecht** zu (§ 186 AktG), damit ihr Anteil am Unternehmen nicht ungewollt kleiner wird (Verwässerung).

**Vorteile gegenüber dem Bankkredit:** Es fließt **Eigenkapital statt Fremdkapital** zu – **keine Zinsen, keine Tilgung, keine
Sicherheiten**, unbefristet verfügbar; die **Eigenkapitalquote steigt**, was spätere Kredite erleichtert. **Nachteile:**
Gewinnbeteiligung der neuen Aktionäre und **Verschiebung der Stimmrechte**. **Merke:** Fremdkapital kostet Zinsen,
Eigenkapital kostet Einfluss.

### Gewinnverteilung und Haftung im Vergleich

| Rechtsform | Gewinn | Haftung |
|---|---|---|
| **e.K.** | zu 100 % an den Inhaber | unbeschränkt, privat |
| **OHG** | unter den Gesellschaftern nach Gesellschaftsvertrag; regelt er die Verteilung nicht, nach den vereinbarten Beteiligungen, sonst nach den Beiträgen, zuletzt zu gleichen Teilen (§ 120 HGB, § 709 Abs. 3 BGB) | alle persönlich |
| **KG** | Verteilung nach Vertrag; Kommanditist erhält seinen vertraglichen Anteil | Komplementär persönlich, Kommanditist nur bis zur Hafteinlage |
| **GmbH** | Ausschüttung an die Gesellschafter (§ 29 GmbHG) | nicht persönlich |
| **AG** | **Dividende je Aktie** | nicht persönlich |

### Einzelunternehmen und GmbH im Vergleich

Zu **jedem** Kriterium nennt man beide Seiten **und die praktische Folge**:

| Kriterium | Einzelunternehmen | GmbH | Folge für den Gründer |
|---|---|---|---|
| **Haftung** | unbeschränkt mit Geschäfts- und Privatvermögen | nur Gesellschaftsvermögen (eigene juristische Person) | Existenzrisiko gegen begrenzten Verlust; Banken verlangen vom GmbH-Gründer aber oft eine private Bürgschaft |
| **Mindestkapital** | keines | 25.000 EUR, bei Gründung mind. 12.500 EUR eingezahlt | schnelle, billige Gründung gegen gebundenes Kapital, Notar- und Registerkosten |
| **Publizität** (Pflicht, Zahlen zu veröffentlichen) | keine Offenlegung des Jahresabschlusses; als Kleingewerbe nicht einmal Buchführungspflicht nach HGB | Offenlegung des Jahresabschlusses (§ 325 HGB; früher Bundesanzeiger, heute Unternehmensregister; erleichtert für kleine Gesellschaften) | Diskretion gegen Vertrauensvorschuss bei Banken und Großkunden |

Ergänzend nennbar: Firma (e.K. gegen GmbH), Gründungsaufwand (Gewerbeanmeldung gegen Notar und Handelsregister), Besteuerung
(Einkommensteuer gegen Körperschaftsteuer). ⚠️ Die GmbH gilt nicht deshalb als seriöser, weil sie beschränkt haftet, sondern
weil sie Kapital nachweist und Zahlen offenlegt.

### Rechtsformwahl nach Gründerzahl und Haftung

Zur Wahl der Rechtsform ordnet man den Fall nach **zwei Fragen**: **Wie viele Gründer?** und **Wer haftet womit?**

| | **unbeschränkte Haftung (auch Privatvermögen)** | **beschränkte Haftung (nur Gesellschaftsvermögen)** |
|---|---|---|
| **eine Person** | Einzelunternehmen (e.K.) | **Ein-Personen-GmbH** (25.000 EUR, notarieller Vertrag) oder UG |
| **mehrere Personen** | **OHG** (Handelsgewerbe) bzw. GbR (sonst) | **GmbH** mit mehreren Gesellschaftern (oder UG) |

Die Gründerzahl steht im Fall; die Haftung folgt aus der Rechtsform. **Merke:** Wer mit weniger als 25.000 EUR beschränkt
haften will, kann eine UG ab 1 EUR gründen.

### Praxisbeispiel

Frau Keller und Herr Bosch wollen mit **15.000 EUR Startkapital** eine Konstruktionswerkstatt gründen und ihre Haftung auf die
Einlage beschränken. Eine **GmbH** ginge nur mit 25.000 EUR Stammkapital, von dem bei der Anmeldung mindestens 12.500 EUR eingezahlt
sein müssen (§ 7 Abs. 2 GmbHG); den Rest schulden sie der Gesellschaft – bei 15.000 EUR Kapital ist das knapp und riskant. **GbR und OHG** scheiden aus (unbeschränkte persönliche Haftung).
Naheliegend ist die **UG (haftungsbeschränkt)**: ab 1 EUR gründbar, Haftung auf das Gesellschaftsvermögen. Dafür müssen sie jährlich
**25 % des Jahresüberschusses** als Rücklage bilden, bis das Stammkapital auf mindestens 25.000 EUR erhöht ist, und im Außenverkehr den Zusatz
**UG (haftungsbeschränkt)** führen. Wächst die Firma, können sie das Stammkapital erhöhen und als GmbH firmieren.

### Typische IHK-Aufgabenstellungen

- Ordnen Sie Leitung und Haftung den Rechtsformen zu (Geschäftsführer; Vorstand, Aufsichtsrat, Hauptversammlung; Komplementär
  und Kommanditist).
- Ergänzen oder bewerten Sie Aussagen zu Haftung, Mindestkapital und Mindestgründerzahl (Kreuztabelle).
- Wählen Sie für einen Gründungsfall die passende Rechtsform und begründen Sie die Wahl (UG, GmbH, OHG).
- Erklären Sie den Unterschied zwischen Komplementär und Kommanditist und die Folgen für die Geschäftsführung.
- Vergleichen Sie Einzelunternehmen und GmbH nach Haftung, Mindestkapital und Publizität.
- Skizzieren Sie die Kapitalerhöhung bei der AG und nennen Sie Vorteile gegenüber einem Bankkredit.

### Merksätze

- **e.K. und OHG: alle persönlich. KG: Komplementär voll, Kommanditist nur bis zur Hafteinlage.**
- **GmbH 25.000 EUR, AG 50.000 EUR, UG ab 1 EUR** – GmbH, UG und AG sind juristische Personen.
- **OHG und KG brauchen mindestens zwei Gründer; e.K., GmbH, UG und AG gehen auch allein.**
- **UG: 25 % des Jahresüberschusses in die Rücklage, nur Bareinlagen, Zusatz UG (haftungsbeschränkt).**
- **Allein gründen ≠ unbeschränkt haften** (Ein-Personen-GmbH).
- **AG: Vorstand leitet, Aufsichtsrat überwacht, Hauptversammlung der Aktionäre.**
- **Kapitalerhöhung = Eigenkapital: kein Zins, keine Tilgung – kostet aber Gewinn und Einfluss.**
- **Bei Rechtsformfragen immer oder nie genau prüfen: Meist hängt die Antwort vom Einzelfall ab.**

### Selbsttest

<details>
<summary>Frage 1: Ordnen Sie zu: Geschäftsführer · Vorstand/Aufsichtsrat/Hauptversammlung · Komplementär und Kommanditist · Alleiniger Unternehmer.</summary>
GmbH · AG · KG · e.K. (Einzelunternehmer, volle persönliche Haftung).
</details>

<details>
<summary>Frage 2: Wie haften der Komplementär und der Kommanditist, und wer führt die Geschäfte?</summary>
Der **Komplementär** haftet unbeschränkt und persönlich und führt die Geschäfte; der **Kommanditist** haftet nur bis zur
eingetragenen Hafteinlage, ist von Geschäftsführung und Vertretung ausgeschlossen, hat aber Zustimmungs- und Kontrollrechte.
</details>

<details>
<summary>Frage 3: Eine Gründerin hat 4.000 EUR Startkapital und will beschränkt haften. Welche Rechtsform, und was muss sie beachten?</summary>
**UG (haftungsbeschränkt)** (§ 5a GmbHG): ab 1 EUR, nur Bareinlage, Zusatz im Firmennamen, jährlich **25 % des Jahresüberschusses**
in die Rücklage, bis das Stammkapital auf mindestens 25.000 EUR erhöht ist. Eine Pflicht zur Umwandlung nach einem Jahr gibt es nicht.
</details>

<details>
<summary>Frage 4: Ein Systemhaus-Gründer bringt allein 25.000 EUR auf, die Beurkundung erfolgt notariell. Welche Rechtsform, haftet er privat?</summary>
**Ein-Personen-GmbH** (§§ 1, 5 GmbHG). Er haftet nicht privat, den Gläubigern haftet nur das Gesellschaftsvermögen (§ 13 Abs. 2 GmbHG).
</details>

<details>
<summary>Frage 5: Nennen Sie Ablauf und Vorteil einer Kapitalerhöhung der AG gegenüber einem Bankkredit.</summary>
Beschluss der Hauptversammlung (Dreiviertelmehrheit), Zeichnung und Einzahlung, Eintragung ins Handelsregister; Altaktionäre haben
ein Bezugsrecht. Vorteil: Eigenkapital – keine Zinsen und Tilgung, keine Sicherheiten, unbefristet, bessere Eigenkapitalquote.
Nachteil: Gewinnbeteiligung und Stimmrechtsverwässerung.
</details>

<details>
<summary>Frage 6: Vergleichen Sie Einzelunternehmen und GmbH in Haftung, Mindestkapital und Publizität.</summary>
Haftung: unbeschränkt mit Privatvermögen gegen Gesellschaftsvermögen. Mindestkapital: keines gegen 25.000 EUR (bei Gründung mind. 12.500 EUR
eingezahlt). Publizität: keine Offenlegung gegen Offenlegung des Jahresabschlusses (früher Bundesanzeiger, heute Unternehmensregister). Jeweils mit praktischer
Folge nennen (Existenzrisiko, Kapitalbindung, Diskretion gegen Vertrauen).
</details>

---

## 8.9 Führung, Organisation und Vertragsanbahnung {#89-fuehrung-organisation}

**Einordnung:** AP2 / WiSo, für AP1 nicht prüfungsrelevant. Thema der Wirtschafts- und Sozialkunde (Führungslehre,
Organisationslehre nach Kosiol, BGB §§ 145–150); Taxonomiestufe 1–3. Die Grunddefinition von Aufgabenanalyse und
-synthese steht in **Modul 07, Abschnitt 7.4**, die Eisenhower-Matrix in **Modul 01, Abschnitt 1.2**; hier folgt nur die
WiSo-Vertiefung.

### Führungsstile

Der **Führungsstil** beschreibt, wie Vorgesetzte Entscheidungen treffen und Mitarbeitende einbeziehen.

| Stil | Merkmal | Vorteil | Nachteil | Eignung |
|---|---|---|---|---|
| **autoritär** | Chef entscheidet allein, klare Anweisungen | schnell | demotivierend, Bevormundung | Krise, unerfahrenes Team |
| **kooperativ** | Mitarbeitende werden einbezogen, Entscheidung im Dialog | motivierend, Fachwissen genutzt | zeitaufwendiger | stabile Lage, kompetentes Team |
| **Laissez-faire** | größtmögliche Freiheit, kaum Führung | Eigenverantwortung | Orientierungslosigkeit, Chaos ohne klare Linie | selbstorganisierte Teams |
| **situativ** | Stil wird an Person und Lage angepasst | flexibel | verlangt Urteilsvermögen | in der Praxis das Ideal |

**Kooperativer Führungsstil:** Er **bezieht die Mitarbeitenden in Entscheidungen ein**, erhöht **Motivation und Identifikation**.
Er führt **nicht** zu schnelleren Entscheidungen als der autoritäre Stil (Beteiligung braucht Zeit) und ist **nicht für alle
Situationen die beste Wahl** – bei Krisen kann Autorität nötig sein.

### Führungsstil für ein erfahrenes Team

Ein Team **erfahrener Ingenieure**, das **selbstständig** Bauteile entwickeln soll, wird **kooperativ** geführt (bei sehr hohem Reifegrad, also
viel Können und Wollen, mit Delegation): Die Fachleute werden beteiligt, ihr Wissen und ihre Motivation werden genutzt. **Autoritär** wäre ungeeignet,
weil es Eigenständigkeit bremst und Kompetenz ungenutzt lässt. **Laissez-faire** birgt bei gemeinsamen Projektzielen die Gefahr
unkoordinierter Arbeit.

### Verhaltensgitter nach Blake und Mouton

Das **Verhaltensgitter** (Managerial Grid) beschreibt Führung über **zwei unabhängige Dimensionen**: **Aufgaben- bzw.
Sachorientierung** (waagerecht) und **Mitarbeiter- bzw. Menschenorientierung** (senkrecht), jeweils von niedrig bis hoch.

| Position | Aufgabe | Mitarbeiter | Beschreibung |
|---|---|---|---|
| **Team-Stil (9,9)** | hoch | hoch | klare Ziele und ernst genommene Einwände – der **Idealfall** |
| **Befehl-Gehorsam-Stil (9,1)** | hoch | niedrig | Aufgabe maximal, Menschen kommen nicht zu Wort |
| **Glacéhandschuh-Stil (1,9)** | niedrig | hoch | Wohlfühlklima ohne Ergebnis, Leistungsvorgaben werden vermieden |
| **Überlebens-Stil (1,1)** | niedrig | niedrig | Dienst nach Vorschrift, nur verwalten – im Modell die schwächste Ausprägung |

Der Kerngedanke: Die beiden Dimensionen sind **kein Gegensatz** – man muss Menschlichkeit nicht gegen Ergebnisorientierung
eintauschen. Eine Mittelstellung (5,5) ist ein Kompromiss, kein Ideal.

### Will-Skill-Raster und situatives Führen

Das **Will-Skill-Raster** (Reifegrad) kreuzt **Können (Skill, Kompetenz)** und **Wollen (Will, Motivation)**. Beide müssen aus dem
**Verhalten** abgeleitet werden, nicht aus Sympathie. Das passende Führungsverhalten:

| Können | Wollen | Typisches Verhalten | Führungsverhalten |
|---|---|---|---|
| niedrig | niedrig | Einweisung verschoben, einsilbig | **eng anweisen und kontrollieren** (eng führen), überprüfbare Zwischenschritte |
| niedrig | hoch | bittet um Zusatzstunden, hat aber bisher nur zugesehen | **qualifizieren/fördern**, also **anleiten**, üben lassen, Erfolge bestätigen |
| hoch | niedrig | liefert nur noch, was beauftragt wird | **motivieren**, z. B. über **Zielvereinbarung** (Management by Objectives), Ursachen klären |
| hoch | hoch | übernimmt von sich aus Verantwortung | **delegieren** (Management by Delegation) |

⚠️ **Wortfalle Anleiten:** Im Raster steht **anleiten** für *will, kann noch nicht* (Qualifizieren). Für *kann nicht, will nicht*
heißt es **eng anweisen und kontrollieren**. Wer nur auf das Wort achtet, ordnet falsch zu.

**Merke:** Bei nachlassender Leistung zuerst prüfen, ob das **Können oder das Wollen** fehlt – die Maßnahmen sind gegensätzlich
(mehr Kontrolle verschlimmert ein Motivationsproblem).

### Management-by-Techniken

| Technik | Kern | Beispiel |
|---|---|---|
| **MbO** (by Objectives) | Führen durch **Zielvereinbarung**; Mitarbeitende gestalten die Ziele mit | Jahresziel je Mitarbeiter, Gespräch |
| **MbE** (by Exception) | Der Vorgesetzte greift **nur bei Abweichungen** ein; der Normalfall wird delegiert | Eingriff nur bei Überschreiten einer Toleranz |
| **MbD** (by Delegation) | **Aufgabe, Kompetenz und Verantwortung** werden gemeinsam übertragen | Mitarbeiter führt ein Teilprojekt eigenständig |

**MBWA** (by Walking Around) ist eine weitere Technik (Führen durch Anwesenheit und Gespräche vor Ort); sie gehört nicht zu den
drei oben genannten Definitionen.

**Eisenhower-Prinzip:** Die Matrix aus **Wichtigkeit und Dringlichkeit** steht in **Modul 01, Abschnitt 1.2**. Kurz: wichtig und
dringend → sofort selbst; **wichtig, nicht dringend → fest terminieren** (z. B. Konzepte); dringend, nicht wichtig → delegieren;
weder noch → streichen.

### Aufgabenanalyse und Aufgabensynthese – Vertiefung

Die Grunddefinition (**Analyse = zerlegen, Synthese = bündeln, immer erst Analyse, dann Synthese**) steht in **Modul 07,
Abschnitt 7.4**. Ergänzend gilt für die Vertiefung:

**Ablauf (Beispiel Kundenauftrag abwickeln):**
1. Gesamtaufgabe festlegen: Kundenauftrag abwickeln.
2. **Aufgabenanalyse:** Zerlegung in Teilaufgaben (Anfrage, Angebot, Produktion, Lieferung).
3. Weiterzerlegung in **Elementaraufgaben** (Mail schreiben, Preis kalkulieren, Termin prüfen).
4. **Aufgabensynthese:** Bündelung zu **Stellen** (Sachbearbeiter, Kalkulator, Logistiker).
5. Ergebnis: **Organigramm** mit Instanzen (Stellen mit Weisungsrecht), Abteilungen und Aufgabenzuordnung.

Die Analyse läuft **top-down** (vom Ganzen zum Einzelnen), die Synthese **bottom-up**. Eine Synthese ohne vorherige Analyse hätte
keine Aufgaben, die man bündeln könnte; die umgekehrte Reihenfolge ist daher falsch.

**Merkmale der Aufgabenanalyse nach Kosiol** – zerlegt wird nach fünf Gesichtspunkten (Modul 07, Abschnitt 7.4 nennt die ersten vier; die **Zweckbeziehung** ist die WiSo-Ergänzung):

| Merkmal | Frage | Beispiel |
|---|---|---|
| **Verrichtung** | Welche Tätigkeit ist auszuführen? | beschaffen, fertigen, verkaufen |
| **Objekt** | Woran wird gearbeitet? | Produkt, Material, Kunde |
| **Rang** | Entscheiden oder ausführen? | Leitung gegen Sachbearbeitung |
| **Phase** | Planung, Durchführung oder Kontrolle? | Planen, Umsetzen, Prüfen |
| **Zweckbeziehung** | Dient die Aufgabe **unmittelbar** dem Betriebszweck oder **unterstützt** sie ihn nur? | Fertigung gegen Verwaltung |

Der **Marktpreis** des Produkts ist **kein** Merkmal der Aufgabenanalyse; er gehört zum Absatz. Die Merkmale sagen, **wie
zerlegt wird**; die Synthese bündelt danach zu Stellen.

### Vertragsanbahnung: Anfrage

Die **Anfrage** des Kunden (z. B. nach Stahlträgern mit Menge und Termin) ist **rechtlich unverbindlich**. Sie bekundet nur ein
**Kaufinteresse** und bittet um ein Angebot. Weder der Kunde noch der Lieferant ist gebunden; der Kunde muss auch nach Erhalt
eines Angebots **nicht bestellen**. Ein Vertrag kommt erst durch **Angebot und Annahme** zustande.

Auch **Kataloge, Preislisten, Schaufenster, Webshop-Anzeigen mit Preis** und die **Bitte um ein Angebot** sind nur
**Aufforderungen zur Angebotsabgabe**. Der Grund: Wäre schon die Anzeige bindend, müsste der Händler jedem Besteller liefern, auch wenn der Vorrat erschöpft ist.

### Das Angebot als Antrag

Das **Angebot** ist rechtlich ein **Antrag** (§ 145 BGB): eine Willenserklärung, die erst wirkt, wenn sie beim Empfänger ankommt (empfangsbedürftig), und die den Anbieter **bindet**.
Es gilt als Antrag, wenn es
1. an eine **bestimmte Person** gerichtet ist,
2. dieser **zugegangen** ist und
3. **vollständig** (Ware, Menge und Preis stehen fest) und **verbindlich** ist (keine Freizeichnungsklausel wie „freibleibend“).

Dann ist der Anbieter an sein Angebot gebunden. Die Bindung ist durch Klauseln ausschließbar (siehe nächster Abschnitt).

### Freizeichnungsklauseln und freibleibend

**Freizeichnungsklauseln** heben die Bindung des Anbieters ganz oder teilweise auf. Typische Klauseln:

| Klausel | Wirkung |
|---|---|
| **Preis freibleibend** | Der Preis darf bis zur Bestellung noch geändert werden. |
| **Solange der Vorrat reicht** | Die Menge ist begrenzt; ist die Ware verkauft, entfällt die Bindung. |
| **Lieferzeit unverbindlich** | Die Lieferzeit ist aus der Bindung ausgenommen. |
| **freibleibend / ohne Obligo** | Das ganze Angebot ist unverbindlich; es gilt als Aufforderung, selbst ein Angebot abzugeben – erst die Bestellung ist der Antrag. |

**Keine** Freizeichnung sind **Lieferbedingungen** (Lieferung frei Haus: Verkäufer trägt die Beförderungskosten) und
**Zahlungsbedingungen** (zahlbar innerhalb von 30 Tagen netto; 2 % Skonto bei Zahlung binnen 10 Tagen): Das Angebot bleibt
verbindlich. Auch zzgl. MwSt. betrifft nur den Preis (Nettobetrag), nicht die Bindung, und eine Lieferfrist von vier Wochen
regelt die Leistungszeit, nicht die Annahmefrist.

⚠️ **Typische Falle, Folge von freibleibend:** Die Rollen kehren sich um. Das Angebot ist unverbindlich, die **Bestellung des Kunden** wird zum
Antrag, den der Anbieter erst noch **annehmen** muss.

### Bindefrist und Annahme

Wie lange der Antrag gilt, regeln §§ 147, 148 BGB:

| Fall | Bindefrist |
|---|---|
| **unter Anwesenden** (auch Telefon) | **nur sofort** (§ 147 Abs. 1 BGB) |
| **unter Abwesenden** (z. B. Brief) | so lange, wie eine Antwort **unter regelmäßigen Umständen** erwartet werden darf – beim Brief als Faustwert etwa **eine Woche**; bei E-Mail kürzer (§ 147 Abs. 2 BGB) |
| **mit gesetzter Frist** | **nur bis zum Fristablauf** (§ 148 BGB); danach erlischt der Antrag (§ 146 BGB) |

**Annahmefristen** sind notwendig, weil der Anbieter sonst **auf unbestimmte Zeit gebunden** wäre und nicht anderweitig über
seine Ware verfügen könnte.

Die **Annahme** ist die zustimmende Willenserklärung des Kunden: **fristgerecht und unverändert**. Wer das Angebot mit
Änderungen annimmt, **lehnt es ab und macht ein neues Angebot** (§ 150 Abs. 2 BGB). Auch eine **verspätete** Annahme gilt als neues
Angebot (§ 150 Abs. 1 BGB); der Anbieter kann es annehmen, muss es aber nicht. Mit der fristgerechten, unveränderten
Annahme ist der **Vertrag** (Kaufvertrag) zustande gekommen.

### Praxisbeispiel

Ein Webshop zeigt eine CRM-Lizenz mit Preis (Aufforderung zur Angebotsabgabe). Ein Kunde ruft an und bittet um ein Angebot
(Aufforderung). Der Dienstleister schickt ein Angebot mit Preis und Frist zum 15. des Monats (**Antrag**, gebunden bis zum
Fristablauf). Der Kunde bestätigt am 12. unverändert (**Annahme**): Der Vertrag ist zustande gekommen. Hätte der Dienstleister
sein Angebot insgesamt als freibleibend gekennzeichnet, wäre erst die Bestellung des Kunden der Antrag gewesen. Zur Führung: Die junge Auszubildende, die von
sich aus mehr arbeiten will, aber bisher nur zugesehen hat, wird **qualifiziert** (anleiten), ein erfahrener Meister, der von
sich aus Verantwortung sucht, bekommt eine Aufgabe **delegiert**.

### Typische IHK-Aufgabenstellungen

- Nennen und beurteilen Sie Führungsstile (autoritär, kooperativ, Laissez-faire, situativ) und wählen Sie für eine Situation den
  passenden Stil mit Begründung.
- Ordnen Sie Szenen in das Verhaltensgitter nach Blake und Mouton oder in das Will-Skill-Raster ein.
- Ordnen Sie Managementtechniken (MbO, MbE, MbD) und Eisenhower-Prinzip ihren Definitionen zu.
- Erklären Sie Aufgabenanalyse und -synthese am Beispiel; finden Sie den Fehler in der Reihenfolge; nennen Sie ein Merkmal, das
  nicht zu Kosiol gehört.
- Beurteilen Sie die rechtliche Wirkung einer Anfrage; ordnen Sie Vorgänge der Vertragsanbahnung zu (Aufforderung, Antrag, Annahme).
- Nennen Sie Freizeichnungsklauseln, erklären Sie freibleibend und geben Sie die Bindefristen an.

### Merksätze

- **Kooperativ motiviert, braucht aber Zeit; autoritär ist schnell, aber demotivierend; situativ ist das Ideal.**
- **Team-Stil (9,9) ist der Idealfall im Verhaltensgitter; Aufgabe und Mensch sind kein Gegensatz.**
- **Wie steht es um Können und Wollen? Erst klären, dann führen:** eng führen · qualifizieren · motivieren · delegieren.
- **MbO = Ziele vereinbaren, MbE = nur bei Abweichung, MbD = Aufgabe, Kompetenz und Verantwortung übertragen.**
- **Erst Analyse, dann Synthese.** Kosiol: Verrichtung, Objekt, Rang, Phase, Zweckbeziehung – nicht der Marktpreis.
- **Die Anfrage bindet niemanden. Bindung entsteht durch das Angebot (Antrag) und die Annahme.**
- **Freibleibend, unverbindlich, solange der Vorrat reicht = Freizeichnung; Liefer- und Zahlungsbedingungen binden weiter.**
- **Bindefrist: Anwesende sofort, Brief etwa eine Woche, gesetzte Frist bis zum Fristablauf.**
- **Annahme mit Änderung oder zu spät = neues Angebot.**

### Selbsttest

<details>
<summary>Frage 1: Welche Aussagen zum kooperativen Führungsstil stimmen: Mitarbeiter werden einbezogen · schnellere Entscheidungen als autoritär · erhöht Motivation · Best Practice für alle Situationen?</summary>
Richtig sind: Mitarbeiter werden einbezogen; der Stil erhöht Motivation und Identifikation. Falsch: schnellere Entscheidungen (Beteiligung
braucht Zeit) und Best Practice für alle Situationen (situativ wählen).
</details>

<details>
<summary>Frage 2: Welcher Führungsstil passt zu einem erfahrenen Ingenieurteam, das selbstständig entwickeln soll?</summary>
**Kooperativ** (bei hoher Reife mit Delegation): Beteiligung nutzt Fachwissen und Motivation. Autoritär bremst und demotiviert, Laissez-faire
birgt die Gefahr unkoordinierter Arbeit.
</details>

<details>
<summary>Frage 3: Ordnen Sie ein: Wer nur die Termine weiterleitet und seit 14 Monaten kein Mitarbeitergespräch geführt hat.</summary>
**Überlebens-Stil (1,1)**: Aufgaben- und Mitarbeiterorientierung beide niedrig, Dienst nach Vorschrift.
</details>

<details>
<summary>Frage 4: Ein erfahrener Konstrukteur liefert seit sechs Monaten nur noch das Beauftragte. Wie führen Sie?</summary>
Können hoch, Wollen niedrig: **motivieren** über eine echte **Zielvereinbarung (MbO)** und klären, was sich geändert hat. Mehr Kontrolle würde
die Lage verschlimmern.
</details>

<details>
<summary>Frage 5: Nennen Sie die fünf Merkmale der Aufgabenanalyse nach Kosiol und ein Gegenbeispiel.</summary>
Verrichtung, Objekt, Rang, Phase, Zweckbeziehung. Der **Marktpreis** des Produkts ist kein Merkmal. Die Reihenfolge ist immer erst
Analyse (zerlegen), dann Synthese (zu Stellen bündeln).
</details>

<details>
<summary>Frage 6: Ein Kunde sendet eine Anfrage nach Stahlträgern. Ist er zur Bestellung verpflichtet?</summary>
Nein. Die Anfrage ist **unverbindlich** und bekundet nur Kaufinteresse. Ein Vertrag entsteht erst durch Angebot (Antrag) und Annahme.
</details>

<details>
<summary>Frage 7: Welche Klauseln sind Freizeichnungsklauseln: Preis freibleibend · Solange der Vorrat reicht · Lieferzeit unverbindlich · Lieferung frei Haus · zahlbar in 30 Tagen netto · 2 % Skonto?</summary>
Die ersten drei. Lieferung frei Haus (Lieferbedingung) sowie Zahlungsziel und Skonto (Zahlungsbedingungen) binden den Anbieter weiter.
</details>

<details>
<summary>Frage 8: Welche Bindefristen gelten, und warum braucht ein Angebot eine Annahmefrist?</summary>
Unter Anwesenden nur sofort, per Brief etwa eine Woche, mit gesetzter Frist bis zum Fristablauf. Ohne Frist wäre der Anbieter unbegrenzt gebunden und
könnte die Ware nicht anderweitig verkaufen.
</details>

---

## Zusammenfassung Modul 08

| Thema | Kernpunkt | Merkregel |
|---|---|---|
| Duales System | Betrieb (Praxis), Berufsschule (Theorie), Kammer überwacht, führt Verzeichnis und errichtet Prüfungsausschüsse; keine Genehmigung von Ausbildungsplänen | Dual = Betrieb plus Schule, Kammer überwacht |
| Ausbildungsvertrag | Wesentlicher Inhalt in Textform (seit 1.8.2024) spätestens vor Beginn; Eintragung im Verzeichnis der Kammer | Textform, vor Beginn, Kammer |
| Probezeit | 1 bis 4 Monate (§ 20 BBiG); jederzeit fristlos ohne Grund kündbar | 1 bis 4, fristlos |
| Berufsschule und Prüfung | Unterricht mit Pausen und Wegezeit angerechnet; langer Berufsschultag (mehr als 5 Unterrichtsstunden) einmal pro Woche mit Tagesdurchschnitt; freier Tag vor der schriftlichen Prüfung für alle, kein Lerntage-Anspruch | Pause und Weg zählen, ein Tag vor der Prüfung |
| Gestreckte Prüfung | AP1 20 %, AP2 80 %; Teil 1 ersetzt die Zwischenprüfung | 20 zu 80 |
| Rechte und Pflichten | Azubi: lernen, Weisungen im Ausbildungsrahmen, Berichtsheft, Geheimhaltung; Betrieb: ausbilden, Mittel kostenlos, freistellen, angemessen vergüten | Nur Aufgaben mit Ausbildungszweck |
| Berichtsheft | Azubi führt es, Betrieb gibt Zeit und sieht es durch; Zulassungsvoraussetzung zur Abschlussprüfung | Pflicht, nicht freiwillig |
| Überstunden | Ausnahme, zu vergüten oder durch Freizeit auszugleichen (§ 17 Abs. 7 BBiG); Jugendliche zusätzlich JArbSchG | Vergüten oder Freizeit, kein fester Zuschlag |
| Arbeitsschutz | Verantwortlich ist der Arbeitgeber; Beschäftigte befolgen, nutzen PSA, melden Gefahren; Unterweisung vor Beginn, Erwachsene jährlich, Jugendliche halbjährlich | Arbeitgeber schützt, Beschäftigte wirken mit |
| Arbeitszeit | Erwachsene 8 Std. werktäglich (bis 10), Pause 30/45 Min., Ruhezeit 11 Std.; Jugendliche 8/40 Std., 6 bis 20 Uhr | Ruhezeit 11, nicht 8 |
| Urlaub | 24 Werktage (20 Arbeitstage bei Fünftagewoche); Jugendliche 30/27/25 nach Alter | 24 Werktage, Jugend gestaffelt |
| Kündigung im Ausbildungsverhältnis | Probezeit beiderseits fristlos; danach Betrieb nur aus wichtigem Grund, Azubi mit 4 Wochen bei Berufsaufgabe oder -wechsel; schriftlich mit Grund | Betrieb nur wichtiger Grund |
| Kündigung im Arbeitsverhältnis | § 622 BGB: 4 Wochen zum 15. oder Monatsende, Staffel nur für den Arbeitgeber; fristlos innerhalb 2 Wochen ab Kenntnis (§ 626 BGB); Schriftform (§ 623 BGB) | Schriftform, keine E-Mail |
| Abmahnung | Vor verhaltensbedingter Kündigung in der Regel nötig; entfällt bei schwersten Verstößen | Erst abmahnen, dann kündigen |
| Betriebsrat (8.5) | Wahl ab 5 ständigen wahlberechtigten Arbeitnehmern (3 wählbar), nicht Pflicht; Amtszeit 4 Jahre; Rechte gestuft: Mitbestimmung (§ 87), Anhörung (§ 102), Information | Betriebsrat: alle, 4 Jahre; Pausen und Arbeitszeitlage = echte Mitbestimmung |
| JAV (8.5) | Ab 5 Arbeitnehmern unter 18 / Azubis jeden Alters (Grenze 25 für Azubis 2021 gestrichen), setzt Betriebsrat voraus; von den Betroffenen gewählt; 2 Jahre; keine eigene Mitbestimmung, Antrag über den Betriebsrat | JAV: die Jungen, 2 Jahre, gewählt, nie ernannt |
| Tarifvertrag (8.6) | Tarifautonomie (Art. 9 Abs. 3 GG); Parteien: Gewerkschaft und Arbeitgeber(verband); Flächen- und Haustarif; Bindung für Tarifgebundene oder per AVE | Tarifbindung braucht Mitgliedschaft auf beiden Seiten, sonst gilt der Einzelvertrag |
| Günstigkeit und Friedenspflicht (8.6) | Abweichung nur zugunsten des Beschäftigten oder wenn der Tarifvertrag sie erlaubt (§ 4 Abs. 3 TVG); relative Friedenspflicht bis Vertragsende, danach Warnstreik möglich | Günstiger geht immer, schlechter nur mit Erlaubnis des Tarifvertrags; Friedenspflicht = Planungssicherheit |
| 8.7 Kaufmann, Firma, Handelsregister | Ist-/Kann-/Formkaufmann; Firma = Handelsname mit Rechtsformzusatz; HRA/HRB | Istkaufmann: Eintragung deklaratorisch, Kannkaufmann: konstitutiv; keine festen Schwellenwerte |
| 8.8 Rechtsformen | e.K./OHG/KG persönlich, GmbH/UG/AG beschränkt; 25.000 / ab 1 / 50.000 EUR | Wer Risiko trägt, entscheidet; allein gründen ≠ unbeschränkt haften |
| 8.9 Führung, Organisation, Vertragsanbahnung | Führungsstile, Will-Skill, MbO/MbE/MbD; Kosiol; Anfrage bindet nicht, Antrag bindet | Erst Analyse, dann Synthese; Freibleibend = unverbindlich |
`};export{e as t};