# Modul 05 – Qualitätssicherung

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
| **Benutzer-Ordner** | Persönlicher Ordner auf Dateiserver erreichbar (Z:\) | ✓ OK | Vollzugriff bestätigt |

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
