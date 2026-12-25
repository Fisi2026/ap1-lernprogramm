# Kurzseite 07 – Leistungserbringung und Auftragsabschluss

Zehn Themen, je etwa 5 Minuten. Hier steht das Wichtigste. Ausführlich steht es in Kurs 07.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 7.1 Vertragsarten (Kurs 7.1)

| Vertrag | Kern | IT-Beispiel |
|---|---|---|
| **Kaufvertrag** | Eigentum gegen Preis | 10 Notebooks |
| **Mietvertrag** | Nutzung auf Zeit, der Vermieter hält instand | Serverplatz im Rechenzentrum |
| **Leasing** | Nutzung auf Zeit gegen Rate, Eigentum bleibt beim Leasinggeber | 20 PCs |
| **Lizenzvertrag** | Nutzungsrecht an Software | Microsoft 365 |
| **Werkvertrag** | ein **Ergebnis** ist versprochen | fertig installiertes Netzwerk |
| **Dienstvertrag** | nur das **Tätigwerden** ist versprochen | Beratung nach Stunden |

**Werkvertrag oder Dienstvertrag?**

| | Werkvertrag | Dienstvertrag |
|---|---|---|
| Geschuldet | Erfolg | sorgfältige Arbeit |
| Abnahme | ja | nicht vorgesehen |
| Gewährleistung | in der Regel 2 Jahre ab Abnahme | keine wie beim Kauf |

**Zwei Arten von Leasing**

| | Operating-Leasing | Finanzierungsleasing |
|---|---|---|
| Laufzeit | kurz, meist kündbar | lange Grundmietzeit, darin unkündbar |
| Wartung und Versicherung | **Leasinggeber** | **Leasingnehmer** |

**In den Vertrag gehören:** Leistungsbeschreibung, Termine, Entgelt und, falls gewollt, Vertragsstrafen.

⚠️ **Typische Fallen**
- Nach der Bezahlung entscheiden. Auch ein Werkvertrag kann nach Stunden abgerechnet werden. Es zählt, was **versprochen** ist.
- „Servicevertrag“ für eine eigene Vertragsart im BGB halten. Meist ist es ein Dienstvertrag.

**Merkhilfe:** **Werk** = das Werk ist fertig. **Dienst** = ich tue meinen Dienst.

**Frag dich ab**
1. Eine Firma verspricht, 500 Postfächer fertig umzuziehen, und rechnet nach Stunden ab. Welcher Vertrag? → Werkvertrag, versprochen ist ein Ergebnis
2. Wer zahlt beim Finanzierungsleasing die Reparatur? → der Leasingnehmer
3. Ein Berater hilft 20 Stunden im Monat bei der Cloud-Planung. Welcher Vertrag? → Dienstvertrag

## 7.1 SLA und Vertragsstrafe (Kurs 7.1)

**SLA (Service Level Agreement):** Vereinbarung über Dienstleistungen mit **messbaren** Werten.

| Kennzahl | Bedeutung |
|---|---|
| **Verfügbarkeit** | wie viel Prozent der Zeit der Dienst läuft |
| **Reaktionszeit** | bis die Bearbeitung **beginnt** |
| **Lösungszeit** (MTTR) | bis der Betrieb **wieder läuft** |
| **RTO** | wie lange der Wiederanlauf höchstens dauern darf |
| **RPO** | wie viel Datenverlust höchstens erlaubt ist, gemessen in Zeit |
| **Servicezeit** | wann die Zusagen gelten, zum Beispiel Mo–Fr 8–18 Uhr |

**Erlaubte Ausfallzeit = Gesamtzeit × (1 − Verfügbarkeit)**

Beispiel: 99,5 % in einem Monat mit 30 Tagen
1. Gesamtzeit: 30 × 24 h = 720 h
2. Erlaubt: 720 h × 0,5 % = **3,6 h** (= 216 Minuten)

**Erreichte Verfügbarkeit = (Gesamtzeit − Ausfallzeit) ÷ Gesamtzeit × 100 %**

Beispiel: 9 h Ausfall → (720 h − 9 h) ÷ 720 h × 100 % = **98,75 %**. Zugesagt waren 99,5 %, also nicht eingehalten.

**Pönale (Vertragsstrafe, Konventionalstrafe):** Sie gilt nur, wenn sie **vereinbart** ist. Oft gibt es eine Obergrenze (Deckel).

Beispiel: Auftrag 20.000 €, 0,5 % je Werktag, höchstens 5 %, 12 Werktage zu spät
1. Ohne Grenze: 20.000 € × 0,5 % = 100 € je Tag; 100 € × 12 = 1.200 €
2. Deckel: 20.000 € × 5 % = 1.000 €
3. Fällig ist der **kleinere** Betrag: **1.000 €**

⚠️ **Typische Fallen**
- Reaktionszeit und Lösungszeit verwechseln.
- Mit 30 Tagen rechnen, obwohl der Monat 31 hat, oder Stunden und Minuten mischen.
- Den Deckel vergessen.
- Geplante Wartung einfach abziehen. Das geht nur, wenn der Vertrag es so sagt.

**Merkhilfe:** **Rea**ktion = jemand **rea**giert. **Lösung** = Problem ge**löst**.

**Frag dich ab**
1. 99,9 % in 30 Tagen: Wie viele Minuten Ausfall sind erlaubt? → 720 h × 0,1 % = 0,72 h = 43,2 Minuten
2. Der Techniker meldet sich nach 20 Minuten, der Server läuft nach 3 Stunden. Reaktionszeit? → 20 Minuten
3. Im Vertrag steht nur „99,9 % Verfügbarkeit“. Gibt es bei Verstoß automatisch eine Pönale? → Nein, sie muss vereinbart sein.

## 7.1 Störungen, Mängel, Gewährleistung (Kurs 7.1 und 7.6)

**Was ist schiefgelaufen? Frag der Reihe nach:**

| Frage | Bei „nein“ |
|---|---|
| Kam überhaupt etwas? | **Nicht-Leistung** |
| Kam die vereinbarte Sache? | **Falschlieferung** |
| Kam genug davon? | **Minderlieferung** |
| Stimmt die Qualität? | **Schlechtleistung** |
| Kam es pünktlich? | **Lieferverzug** |

Ist nur der Termin überschritten und die Lieferung noch möglich, ist es Lieferverzug, auch wenn noch nichts da ist.

Daneben gibt es den **Zahlungsverzug** (der Kunde zahlt zu spät) und den **Annahmeverzug** (der Kunde nimmt die angebotene Leistung nicht an).

**Verzug:** In der Regel braucht es eine **Mahnung**. Sie ist nicht nötig, wenn der Termin nach dem Kalender feststeht („am 15. März“). Bei Rechnungen tritt der Verzug spätestens **30 Tage** nach Fälligkeit und Zugang ein, bei Verbrauchern nur, wenn die Rechnung darauf hinweist. Wer für die Verspätung nichts kann, ist nicht in Verzug.

**Rechte bei Lieferverzug:** Nachfrist setzen, danach **Rücktritt**. **Schadensersatz** bei Verschulden. Eine Vertragsstrafe nur, wenn sie vereinbart ist.

**Rechte bei einem Mangel, in dieser Reihenfolge:**
1. **Nacherfüllung** verlangen (reparieren oder neu liefern) und eine angemessene **Frist** setzen
2. Erst wenn die Frist erfolglos abläuft: **Minderung**, **Rücktritt** (nur bei erheblichem Mangel) oder **Schadensersatz** (nur bei Verschulden)

Ohne Frist geht es nur ausnahmsweise, zum Beispiel wenn der Verkäufer die Nacherfüllung endgültig verweigert.

Wer wählt zwischen Reparatur und Neulieferung? Beim **Kauf** der Käufer, beim **Werkvertrag** der Auftragnehmer.

| | Gewährleistung | Garantie |
|---|---|---|
| Grundlage | **Gesetz** | **freiwillige** Zusage |
| Wer steht ein | Verkäufer oder Auftragnehmer | wer sie gibt, oft der Hersteller |
| Dauer | in der Regel 2 Jahre | steht in der Zusage |

**Beginn der Gewährleistung:** beim Kauf mit der **Ablieferung**, beim Werkvertrag mit der **Abnahme**.

**Mängelrüge (§ 377 HGB):** Kaufen zwei Kaufleute voneinander, muss der Käufer die Ware **unverzüglich** prüfen und Mängel melden. Versteckte Mängel meldet er unverzüglich nach der Entdeckung. Sonst gilt die Ware als **genehmigt**, und die Rechte wegen dieses Mangels sind weg (außer der Verkäufer hat ihn arglistig verschwiegen).

⚠️ **Typische Fallen**
- Sofort zurücktreten oder die Rechnung selbst kürzen. Zuerst kommt die Nacherfüllung.
- Nacherfüllung als Recht bei Verzug nennen. Sie gehört zum Mangel.

**Merkhilfe:** Gewährleistung **muss**, Garantie **kann**.

**Frag dich ab**
1. Bestellt waren 10 Switches von Hersteller A, es kommen 10 gleich gute von Hersteller B. Was liegt vor? → Falschlieferung
2. Ein Systemhaus entdeckt beim Auspacken einen Schaden und meldet ihn dem Großhändler erst nach zwei Monaten. Folge? → Die Ware gilt als genehmigt, die Rechte wegen dieses Mangels sind verloren.
3. Welches Recht kommt bei einem Mangel zuerst? → Nacherfüllung mit Frist

## 7.2 Leitbild und Ziele (Kurs 7.2)

| Begriff | Frage |
|---|---|
| **Mission** | Was tun wir heute, für wen? |
| **Vision** | Wo wollen wir hin? |
| **Leitbild** | Nach welchen Grundsätzen arbeiten wir? |

**Drei Arten von Zielen (3-Säulen-Modell der Nachhaltigkeit)**

| Art | Beispiel |
|---|---|
| **Ökonomisch** (Geld) | Kosten um 5 % senken |
| **Ökologisch** (Umwelt) | Stromverbrauch der Server um 20 % senken |
| **Sozial** (Menschen) | Weiterbildung, flexible Arbeitszeit |

**Strategisch** = für mehrere Jahre. **Operativ** = für kurze Zeit, daraus abgeleitet.

**Wie stehen zwei Ziele zueinander?**

| Beziehung | Bedeutung | Beispiel |
|---|---|---|
| **Komplementär** | helfen sich | Strom sparen und Kosten senken |
| **Konkurrierend** | behindern sich | Kosten senken und höchste Sicherheit |
| **Neutral** | kein Einfluss | weniger Papier und schnellere Antworten im Helpdesk |

⚠️ **Typische Falle:** Ein Ziel allein als „konkurrierend“ bezeichnen. Es braucht immer **zwei** Ziele zum Vergleich.

**Merkhilfe:** Frag: Wenn ich A erreiche, wird B dann leichter, schwerer oder bleibt es gleich?

**Frag dich ab**
1. „Bis 2030 klimaneutral“: strategisch oder operativ? → strategisch
2. Energie sparen und mehr Serverleistung: welche Beziehung? → konkurrierend
3. Nenne ein soziales Ziel in der IT. → zum Beispiel ein jährliches Budget für Weiterbildung

## 7.3 Vor Ort oder Fernwartung (Kurs 7.3)

| | Onsite (vor Ort) | Remote (Fernwartung) |
|---|---|---|
| Vorteil | persönlicher Kontakt, Hardware greifbar | schnell, ohne Reisekosten |
| Nachteil | Reisezeit und Reisekosten | kein Tausch von Hardware, braucht stabiles Internet |
| Passt bei | defekter Festplatte, Rechner nicht erreichbar | falscher Einstellung |

**Hybrid:** beides mischen, vor Ort nur wenn nötig.

**Fernwartung nur mit Zustimmung des Kunden und über eine verschlüsselte Verbindung.**

**Vorgaben des Kunden**

| Vorgabe | Beispiel |
|---|---|
| **Termin** | fertig bis Ende März |
| **Erfüllungsort** | Arbeit in der Filiale des Kunden |
| **Technische Voraussetzung** | nur Windows 11 Enterprise |
| **Budget** | höchstens 20.000 € |

**Festpreis:** Mehraufwand trägt in der Regel der Auftragnehmer. Mehr Geld gibt es vor allem bei einer vereinbarten Änderung (**Change Request**). **Kulanz** heißt: freiwillig nacharbeiten, ohne Pflicht.

⚠️ **Typische Falle:** „Muss in einem deutschen Rechenzentrum laufen“ als Erfüllungsort einordnen. Das ist eine **technische Voraussetzung**.

**Merkhilfe:** Muss jemand etwas **anfassen**? Dann vor Ort.

**Frag dich ab**
1. Ein Drucker ist falsch eingestellt, der PC ist erreichbar. Vor Ort oder Fernwartung? → Fernwartung
2. Festpreis 5.000 €, du brauchst zehn Stunden mehr als geplant. Wer trägt das? → in der Regel dein Betrieb
3. Was brauchst du vor jeder Fernwartung? → die Zustimmung des Kunden und eine verschlüsselte Verbindung

## 7.4 Aufbau des Betriebs (Kurs 7.4)

| | Aufbauorganisation | Ablauforganisation |
|---|---|---|
| Frage | **Wer** ist zuständig? | **Wann** und **wo** geschieht was? |
| Bild | Organigramm | Netzplan, Gantt-Diagramm |

| Form | Merkmal | Vorteil | Nachteil |
|---|---|---|---|
| **Einlinie** | genau ein Vorgesetzter | klar, eindeutig | lange Wege |
| **Stablinie** | Einlinie mit Stabsstellen | klar und mit Fachrat | Stab berät nur |
| **Mehrlinie** | mehrere **Fach**vorgesetzte | viel Fachwissen | widersprüchliche Anweisungen |
| **Matrix** | Fachleitung **und** Projektleitung | flexibel | Konflikte, viel Abstimmung |
| **Sparten** | nach Produkt, Bereich oder Region | nah am Markt | vieles doppelt |

**Im Organigramm**
- **Instanz:** Stelle **mit** Weisungsbefugnis
- **Ausführende Stelle:** ohne Weisungsbefugnis
- **Stabsstelle:** berät, darf **nicht** anweisen, hängt an einer **gestrichelten** Linie. Beispiel: Datenschutzbeauftragte
- **Leitungsspanne:** Zahl der direkt unterstellten Mitarbeiter

**So entsteht der Aufbau:** Erst die **Aufgabenanalyse** (zerlegen), dann die **Aufgabensynthese** (zu Stellen bündeln).

**Aufträge bleiben liegen?** Weniger Stufen, klare Weisungswege, Entscheidungen bis zu einer festen Summe nach unten geben.

⚠️ **Typische Falle:** Mehrlinie und Matrix verwechseln. Nicht die Zahl der Chefs zählt, sondern woher sie kommen. Ist einer davon die **Projektleitung**, ist es die Matrix.

**Merkhilfe:** Der Stab **stützt**, die Linie **leitet**.

**Frag dich ab**
1. Ein Techniker hat einen Chef für Netzwerk und einen für Server. Welche Form? → Mehrliniensystem
2. Darf die Datenschutzbeauftragte dem Support eine Anweisung geben? → Nein, sie berät.
3. Was kommt zuerst, Analyse oder Synthese? → Analyse

## 7.4 Vollmachten (Kurs 7.4)

| | Handlungsvollmacht | Prokura |
|---|---|---|
| Umfang | **gewöhnliche** Geschäfte | nahezu alle Geschäfte, auch **außergewöhnliche** |
| Kredit aufnehmen | nur mit besonderer Befugnis | ja |
| Grundstück verkaufen oder belasten | nur mit besonderer Befugnis | nur mit besonderer Befugnis |
| Wer erteilt sie | Inhaber, Geschäftsführung oder ein dazu Bevollmächtigter | nur Inhaber oder gesetzlicher Vertreter |
| Form | formfrei, auch stillschweigend | nur **ausdrücklich** |
| Handelsregister | keine Eintragung | wird eingetragen |
| Unterschrift | **i. V.** | **ppa.** |

**i. A.** (im Auftrag) schreiben Mitarbeiter ohne Vollmacht dieser Art.

**Drei Stufen der Handlungsvollmacht**
- **Einzelvollmacht:** ein einzelnes Geschäft
- **Artvollmacht:** eine Art von Geschäften, zum Beispiel Material bestellen
- **Generalhandlungsvollmacht:** alle gewöhnlichen Geschäfte des Betriebs

**Prokura**
- Gilt schon mit der **Erteilung**. Der Eintrag macht sie nur bekannt.
- Nach außen **nicht** beschränkbar, **nicht** übertragbar, jederzeit widerruflich.
- Nicht erlaubt ist zum Beispiel, das Unternehmen zu verkaufen.

⚠️ **Typische Fallen**
- Eine interne Grenze („nur bis 10.000 €“) auch nach außen gelten lassen. Bei der Prokura bindet der Vertrag das Unternehmen trotzdem.
- Den Widerruf nicht eintragen. Wer davon nichts weiß, darf weiter auf die Prokura vertrauen.

**Merkhilfe:** **P**rokura = **pp**a. Handlungs**v**ollmacht = i. **V**.

**Frag dich ab**
1. Die Prokura ist erteilt, aber noch nicht eingetragen. Gilt sie? → Ja, ab der Erteilung.
2. Eine Mitarbeiterin darf nur Druckerpapier und Toner bestellen. Welche Vollmacht? → Artvollmacht
3. Darf ein Prokurist ein Firmengrundstück verkaufen? → nur mit besonderer Befugnis

## 7.5 Veränderungen begleiten (Kurs 7.5)

**Menschen mitnehmen:** Kick-off und Information → Pilotgruppe → Schulung und Rollout (Einführung bei allen) → Rückmeldungen auswerten

**Technische Änderung (Change Management nach ITIL):** Antrag → **Genehmigung** → Umsetzung → Monitoring (beobachten) → Dokumentation

ITIL ist eine Sammlung bewährter Verfahren, kein Gesetz und keine Norm.

| Typ | Verhalten | Umgang |
|---|---|---|
| **Promotor** | treibt an | als Multiplikator einsetzen |
| **Unterstützer** | dafür, aber nicht aktiv | regelmäßig informieren |
| **Skeptiker** | fragt nach, hört zu | Fragen offen beantworten |
| **Bremser** | zieht nur zögerlich mit | Bedenken ernst nehmen |
| **Widerständler** | lehnt offen ab | Einzelgespräch, Ursache klären |

**Ursachen von Widerstand und was hilft**

| Ursache | Hilfe |
|---|---|
| Angst, das eigene Können zählt nicht mehr | Schulung, neue Rolle als Ansprechperson |
| fehlendes Wissen | Schulung, Anleitung |
| schlechte Erfahrung | kleine Erfolge zeigen |
| Gewohnheit | erklären, warum es nötig ist |
| Angst um die Stelle | klare Zusage, neue Aufgaben (nur wenn sie stimmt) |

**Blended Learning:** Grundlagen im Selbststudium, Üben und Fragen gemeinsam vor Ort.
**Multiplikatoren:** Wenige werden geschult und geben ihr Wissen an Kollegen weiter.

⚠️ **Typische Fallen**
- Erst umsetzen, dann genehmigen lassen.
- Probleme verschweigen. Nenne den Nutzen **und** die Schwierigkeiten.

**Merkhilfe:** Skeptiker **fragen**, Bremser **zögern**, Widerständler sagen **Nein**.

**Frag dich ab**
1. Was steht beim Change vor der Umsetzung? → Antrag und Genehmigung
2. Ein Kollege nutzt still weiter die alten Ordner und beschwert sich nicht. Welcher Typ? → Bremser
3. Warum helfen Multiplikatoren bei fünf Standorten? → An jedem Standort hilft jemand, der geschult ist. Das spart Zeit und Reisen.

## 7.6 Abnahme und Einweisung (Kurs 7.6)

**Abnahme:** Der Auftraggeber erklärt, dass die Leistung **im Wesentlichen** dem Vertrag entspricht. Wegen unwesentlicher Mängel darf er sie nicht verweigern.

| Form | So geschieht sie |
|---|---|
| **Ausdrücklich** | Erklärung, meist mit Unterschrift |
| **Konkludent** (stillschweigend) | Kunde nutzt die Leistung im Betrieb und rügt keine Mängel |
| **Fiktiv** (gilt als abgenommen) | Leistung ist fertig, der Auftragnehmer setzt eine angemessene Frist zur Abnahme, der Kunde nennt bis dahin keinen Mangel |

Verbraucher müssen bei der fiktiven Abnahme vorher in Textform auf die Folgen hingewiesen werden.

**Vier Folgen der Abnahme**
1. Die **Gefahr** geht auf den Auftraggeber über.
2. Die **Gewährleistung** beginnt.
3. Die **Vergütung** wird fällig.
4. Die **Beweislast** für Mängel liegt jetzt beim Auftraggeber (nicht bei Mängeln, die er sich vorbehalten hat).

**Ins Abnahmeprotokoll:** Datum, Beteiligte, Leistungsumfang, Mängel mit Frist, Unterschriften.

**Bekannter Mangel?** Abnahme **unter Vorbehalt**. Ohne Vorbehalt gehen für diesen Mangel Nacherfüllung, Selbstvornahme (selbst beheben lassen und die Kosten verlangen), Minderung und Rücktritt verloren, nur Schadensersatz bleibt. Bis zur Behebung darf der Kunde in der Regel das **Doppelte** der Kosten für die Beseitigung zurückhalten.

**Welches Dokument?**

| Dokument | Frage | Für wen |
|---|---|---|
| **Übergabeprotokoll** | Was wurde übergeben? | beide Seiten |
| **Anwenderdokumentation** | Wie bediene ich es? | Anwender |
| **Systemdokumentation** | Wie ist es aufgebaut? | IT-Betrieb |
| **Schulungsunterlage** | Was üben wir? | Teilnehmer |

**Einweisung planen:** Zielgruppe → Lernziele → Unterlagen → durchführen → Erfolg prüfen. Am besten üben alle **selbst am Gerät**.

⚠️ **Typische Fallen**
- „Ohne Unterschrift keine Abnahme.“ Falsch. Die Unterschrift ist nur der beste Beweis.
- Kennwörter ins Protokoll schreiben. Dort steht nur, **dass** Zugänge übergeben wurden.
- Die Anwesenheitsliste als Lernerfolg werten. Es zählt, ob alle ohne Hilfe arbeiten können.
- Eine Schulung für später eingestellte Leute als Gewährleistung ansehen. Das ist ein neuer Auftrag.

**Merkhilfe:** Abnahme = **G**efahr, **G**ewährleistung, **G**eld, dazu die Beweislast.

**Frag dich ab**
1. Der Kunde arbeitet seit Monaten mit dem System, unterschrieben hat er nie. Ist es abgenommen? → in der Regel ja, durch die Nutzung (konkludent)
2. Einen Mangel zu beheben kostet 300 €. Wie viel darf der Kunde in der Regel zurückhalten? → 2 × 300 € = 600 €
3. Wohin gehören IP-Adressen und Schnittstellen? → in die Systemdokumentation
4. Du weißt die Antwort auf eine Frage in der Schulung nicht. Was tust du? → offen sagen, notieren, Antwort nachreichen

## 7.7 Auftrag auswerten (Kurs 7.7)

**Soll-Ist-Vergleich:** Geplantes und Tatsächliches gegenüberstellen: Umfang, Zeit, Kosten, Qualität. Danach die **Ursache** jeder Abweichung suchen.

**Nachkalkulation: zwei Kennzahlen**

| Kennzahl | Formel |
|---|---|
| **Kostenerreichungsgrad** | Ist ÷ Soll × 100 % |
| **Kostenabweichung** | (Ist − Soll) ÷ Soll × 100 % |

Beispiel: geplant 40 h, gebraucht 44 h, je 80 €
1. Soll: 40 × 80 € = 3.200 €; Ist: 44 × 80 € = 3.520 €
2. Erreichungsgrad: 3.520 € ÷ 3.200 € × 100 % = **110 %**
3. Abweichung: 320 € ÷ 3.200 € × 100 % = **+10 %**, also teurer als geplant

**Gewinn = Preis − Kosten.** Beim Festpreis von 4.000 €:
- geplant: 4.000 € − 3.200 € = 800 €
- tatsächlich: 4.000 € − 3.520 € = 480 €
- Rückgang: 320 € ÷ 800 € × 100 % = **40 %**

**Lessons Learned:** Was lief gut? Was nicht? Was machen wir beim nächsten Mal anders?

**Nachfolgeaufträge**

| Begriff | Bedeutung |
|---|---|
| **Cross-Selling** | etwas **Ergänzendes**: zum Netzwerk eine Sicherheitslösung |
| **Up-Selling** | etwas **Höherwertiges**: die größere Lizenz-Edition |
| **Wartungsvertrag** | laufende Betreuung gegen regelmäßige Zahlung |

⚠️ **Typische Fallen**
- 110 % als Abweichung nennen. Die Abweichung ist 10 %.
- Mehrkosten für einen Verlust halten. Verlust entsteht erst, wenn die Kosten **über dem Preis** liegen.
- Durch das Ist teilen. Unten steht immer das **Soll**.

**Merkhilfe:** **Cross** = quer zu etwas anderem. **Up** = eine Stufe höher.

**Frag dich ab**
1. Soll 2.000 €, Ist 1.900 €. Wie groß ist die Abweichung? → −100 € ÷ 2.000 € × 100 % = −5 %, also billiger als geplant
2. Kosten 3.520 €, Festpreis 4.000 €. Gewinn oder Verlust? → Gewinn, 480 €
3. Der Kunde kauft nach dem Server auch eine Backup-Lösung. Wie heißt das? → Cross-Selling
