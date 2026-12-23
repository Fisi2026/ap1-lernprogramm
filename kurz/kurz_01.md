# Kurzseite 01 – Projekte und Arbeitsorganisation

Drei Themen, je etwa 5 Minuten. Hier steht das Wichtigste. Ausführlich steht es in Kurs 01, alle Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 1.1 Projekt planen (Kurs 1.1)

**Projekt:** ein einmaliges Vorhaben mit klarem Ziel, festem Anfang und Ende, begrenzten Mitteln und eigenem Team. Tägliche Routine ist kein Projekt.

**SMART-Ziel:** **s**pezifisch, **m**essbar, **a**ttraktiv oder akzeptiert, **r**ealistisch, **t**erminiert. Beispiel: „Bis 30. Juni sind alle 20 Arbeitsplätze auf das neue System umgestellt und getestet.“

**Drei Pläne, drei Fragen**

| Plan | Beantwortet | Zeigt nicht |
|---|---|---|
| **Projektstrukturplan (PSP)** | Was ist zu tun? Baum bis zum Arbeitspaket | Reihenfolge und Dauer |
| **Netzplan** | Was hängt wovon ab? Wo ist Puffer? | den Kalender auf einen Blick |
| **Gantt-Diagramm** | Wann läuft was? Balken auf der Zeitachse | Puffer und kritischen Weg (ablesbar nur mit eingezeichneten Abhängigkeiten) |

- **Arbeitspaket:** unterste Ebene im PSP mit Ergebnis, Verantwortlichem, Termin und Aufwand.
- **Meilenstein:** wichtiges Zwischenziel mit Dauer 0, im Gantt-Diagramm eine Raute.
- **Kritischer Weg:** die Kette der Vorgänge ohne Puffer. Sie bestimmt die Projektdauer. Verzögert sich hier etwas, verschiebt sich das Ende.
- **Gesamtpuffer:** So weit darf sich ein Vorgang verschieben, ohne das Projektende zu gefährden. **Freier Puffer:** So weit, ohne einen Nachfolger zu verschieben.

**Wird die Zeit knapp:** Vorgänge auf dem kritischen Weg nebeneinander legen, dort mehr Personal einsetzen oder den Umfang mit dem Auftraggeber kürzen.

**Wasserfall und Scrum**

| | Wasserfall | Scrum |
|---|---|---|
| Ablauf | eine Phase nach der anderen | kurze Runden (Sprints, 1 bis 4 Wochen) |
| Änderungen | schwierig und teuer | erwünscht |
| Passt zu | klaren, festen Anforderungen | unklaren, wechselnden Anforderungen |
| Ergebnis | am Ende | nach jedem Sprint ein nutzbarer Teil |

**Wasserfall-Phasen:** Anforderungsanalyse → Entwurf → Implementierung → Test → Inbetriebnahme → Wartung.

**Scrum kurz:** Der **Product Owner** ordnet die Anforderungen im **Product Backlog**. Im **Sprint Planning** nimmt das Entwicklungsteam (Developer) daraus Aufgaben in den **Sprint Backlog**. Im **Daily** stimmt es sich jeden Tag 15 Minuten ab. Der **Scrum Master** achtet auf den Ablauf. Im **Review** wird das fertige Teilergebnis (**Inkrement**) gezeigt, in der **Retrospektive** die Zusammenarbeit verbessert.

**Teamphasen (Tuckman):** Forming (kennenlernen) → Storming (streiten) → Norming (Regeln finden) → Performing (leisten) → Adjourning (auseinandergehen).

**Feedback geben:** Ich-Botschaft, beobachtetes Verhalten statt Urteil über die Person, zeitnah. **Feedback nehmen:** zuhören, nachfragen, nicht rechtfertigen. **Lessons Learned:** am Projektende festhalten, was gut lief und was nicht.

⚠️ **Typische Fallen**
- Alle Dauern addieren. Vorgänge laufen auch gleichzeitig.
- Einen Vorgang mit Puffer beschleunigen. Das verkürzt das Projekt nicht.
- Die Altdaten erst nach der Umstellung sichern. Die Sicherung gehört davor.

**Merkhilfe:** PSP = **was**, Netzplan = **wovon abhängig**, Gantt = **wann**.

**Frag dich ab**
1. Welche Merkmale hat ein Projekt? Nenne vier. → einmalig, klares Ziel, zeitlich begrenzt, begrenzte Mittel (auch: komplex, eigene Organisation)
2. Was passiert, wenn ein Vorgang auf dem kritischen Weg 2 Tage länger dauert? → Das Projekt endet 2 Tage später, wenn man nicht gegensteuert.
3. Wann passt Scrum besser als Wasserfall? → Wenn die Anforderungen am Anfang unklar sind oder sich ändern.

## 1.2 Lohnt es sich, geht es, was kann schiefgehen? (Kurs 1.2)

**Machbarkeit prüfen: vier Fragen**

| Art | Frage |
|---|---|
| **technisch** | Gibt es die Technik, passen die Schnittstellen? |
| **wirtschaftlich** | Reicht das Budget, lohnt es sich? |
| **organisatorisch** | Haben wir Personal, Zeit und Wissen? |
| **rechtlich und zeitlich** | Können wir Gesetze (zum Beispiel DSGVO) und Fristen einhalten? |

**Magisches Dreieck:** Umfang, Zeit und Kosten hängen zusammen. Wird an einer Ecke mehr verlangt, zum Beispiel mehr Umfang oder ein früherer Termin, muss eine andere nachgeben. Beispiel: Termin fest, Umfang wächst → mehr Personal, also mehr Kosten.

**Vorkalkulation** schätzt die Kosten vor dem Projekt. **Nachkalkulation** vergleicht danach mit dem, was es wirklich gekostet hat.

> **Abweichung in % = (Ist − Soll) ÷ Soll × 100**

**Beispiel:** geplant 8.000 €, tatsächlich 8.600 €. Abweichung +600 €, 600 ÷ 8.000 × 100 = **+7,5 %**. Zur vollen Antwort gehören auch die Ursache und die Lehre für das nächste Projekt. Häufige Ursachen: schlechte Altdaten, Probleme mit der Kompatibilität, zu knappe Schätzung.

**Aufgaben ordnen: Eisenhower-Matrix**

| | dringend | nicht dringend |
|---|---|---|
| **wichtig** | sofort selbst erledigen | Termin fest einplanen |
| **nicht wichtig** | delegieren | streichen |

**Vorhaben ordnen: Aufwand-Nutzen-Matrix**

| | geringer Aufwand | hoher Aufwand |
|---|---|---|
| **hoher Nutzen** | Quick Win, sofort umsetzen | strategisches Projekt, gut planen |
| **geringer Nutzen** | Lückenfüller | vermeiden |

**Stakeholder** sind alle, die vom Projekt betroffen sind oder es beeinflussen.

| | Interesse hoch | Interesse niedrig |
|---|---|---|
| **Einfluss hoch** | eng einbinden | zufriedenstellen |
| **Einfluss niedrig** | informieren | beobachten |

**Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe.** Beispiel mit Stufen von 1 bis 5: 4 × 3 = 12 ist kritischer als 2 × 5 = 10.

| Maßnahme | Bedeutung | Beispiel |
|---|---|---|
| **Vermeiden** | Risiko gar nicht eingehen | keine Beta-Software einsetzen |
| **Vermindern** | seltener oder weniger schlimm machen | Vertretung einarbeiten |
| **Übertragen** | ein anderer trägt den Schaden | Versicherung |
| **Akzeptieren** | bewusst hinnehmen, mit Notfallplan | kleiner, seltener Schaden |

⚠️ **Typische Fallen**
- **Dringend** heißt Zeitdruck. **Wichtig** heißt große Wirkung. Das ist nicht dasselbe.
- Bei der Abweichung durch das Ist teilen. Unten steht immer das Soll.
- „Technisch möglich“ mit „lohnt sich“ gleichsetzen.

**Merkhilfe:** Vier Wege beim Risiko: weglassen, verkleinern, weitergeben, hinnehmen.

**Frag dich ab**
1. Eine Routineanfrage muss heute beantwortet werden, jeder im Team kann das. Wohin damit? → dringend, nicht wichtig: delegieren
2. Eine Versicherung gegen Brand: welche Maßnahme? → übertragen
3. Soll 5.000 €, Ist 4.800 €. Abweichung? → −200 €, −4 %, günstiger als geplant

## 1.3 Support und Tickets (Kurs 1.3)

**Störung und Fehler**

| | Störung (Incident) | Fehler (Problem) |
|---|---|---|
| Was ist es? | Ein Dienst fällt aus oder läuft schlecht | die Ursache dahinter |
| Ziel | Betrieb schnell wiederherstellen | Ursache dauerhaft beseitigen |
| Mittel | oft ein Workaround (Umgehung) | Ursachenanalyse |
| Beispiel | Mailserver nicht erreichbar | volle Festplatte stoppt den Maildienst |

**Bekannter Fehler (Known Error):** Die Ursache ist gefunden, aber noch nicht behoben. Bis dahin hilft ein Workaround.

**Weg eines Tickets:** neu → offen → in Bearbeitung → gelöst → geschlossen. Geschlossen wird erst, wenn der Kunde die Lösung bestätigt.

**Priorität = Dringlichkeit und Auswirkung zusammen.**
- **Dringlichkeit:** Wie viel Zeit bleibt?
- **Auswirkung:** Wie viele sind betroffen, wie groß ist der Schaden?
- Der Rang der Person zählt nicht. Ein Mailserver, der für alle ausfällt, geht vor dem Laptop der Chefin.

**Support-Stufen**

| Stufe | Wer | Aufgabe |
|---|---|---|
| **1st Level** | Helpdesk | Anfrage aufnehmen, Standardfälle lösen |
| **2nd Level** | Fachtechniker | schwierige Fehler, Konfiguration, Logs |
| **3rd Level** | Entwickler, Hersteller | neue Fehler, Korrekturen am Produkt |

**Eskalieren** heißt: an die nächste Stufe weitergeben, mit allem, was schon geprüft wurde. **SLA:** Vereinbarung über die Servicequalität. **Reaktionszeit** = bis jemand anfängt, **Lösungszeit** = bis der Dienst wieder läuft.

**Fehler suchen in fünf Schritten:** aufnehmen → eingrenzen → eine Ursache nach der anderen prüfen → beheben und mit dem Nutzer testen → dokumentieren.

**Häufige Hardwarefehler**

| Fehlerbild | Zuerst prüfen |
|---|---|
| keine LED, kein Lüfter | Kabel, Schalter, Netzteil |
| Pieptöne, kein Bild | Arbeitsspeicher, Grafik; Piepcode im Handbuch |
| wechselnde Bluescreens | Arbeitsspeicher testen |
| Klackern der Festplatte | sofort Daten sichern, dann tauschen |
| schaltet unter Last ab | Temperatur, Lüfter, Netzteil |

**Vor dem Öffnen des Geräts:** herunterfahren, Netzstecker ziehen, Erdungsarmband anlegen. Ein Netzteil nie öffnen.

**KI im Support:** hilft bei Standardfragen, beim Einordnen von Tickets und beim Suchen in der Wissensdatenbank. Grenzen: mehrdeutige oder neue Fälle, verärgerte Kunden. Keine sensiblen Kundendaten in öffentliche KI-Dienste eingeben.

⚠️ **Typische Fallen**
- Den Workaround für die Lösung halten. Die Ursache ist noch da.
- Reaktionszeit und Lösungszeit verwechseln.
- **Gewährleistung** ist gesetzlich, in der Regel zwei Jahre, und trifft den Verkäufer. **Garantie** ist freiwillig, meist vom Hersteller.

**Merkhilfe:** Die Störung **spürt** der Nutzer, den Fehler **sucht** die IT.

**Frag dich ab**
1. Der Drucker im Flur geht nicht, alle nutzen solange den im Nachbarraum. Wie heißt diese Ausweichlösung? → ein Workaround
2. Was entscheidet über die Priorität eines Tickets? → Dringlichkeit und Auswirkung
3. Wann gibt der 1st Level ab? → Wenn er den Fall nicht in der vereinbarten Zeit oder nicht mit seinem Wissen lösen kann.
