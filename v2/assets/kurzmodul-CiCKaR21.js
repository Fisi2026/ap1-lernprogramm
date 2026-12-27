var e={ä:`ae`,ö:`oe`,ü:`ue`,ß:`ss`};function t(t){return t.toLowerCase().replace(/[äöüß]/g,t=>e[t]).replace(/^[\d. ]+(und [\d. ]+)?/,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}var n=/\s*\((?:gebraucht in )?Kurs (\d\.\d(?: und \d\.\d)*)\)\s*$/;function r(e){let t=n.exec(e);if(!t)return{titel:e,zeile:``};let r=t[1].split(` und `).map(e=>`[Kurs ${e}](#${e.replace(`.`,``)}-kurs)`);return{titel:e.slice(0,t.index),zeile:`Ausführlich: ${r.join(` und `)}`}}function i(e){let t=/^(\d+\. .+?) → (.+)$/.exec(e);return t?`<details>\n<summary>${t[1]}</summary>\n\n${t[2]}\n\n</details>`:e}function a(e){let t=!1,n=!1,a=[];for(let o of e){if(/^\s*```/.test(o)&&(t=!t),t){a.push(o);continue}if(o.trim()===`**Frag dich ab**`){n=!0,a.push(o,``);continue}n&&!/^\d+\. /.test(o)&&(n=!1);let e=/^(#{3,6} )(.+)$/.exec(o);if(e){let t=r(e[2]);a.push(e[1]+t.titel),t.zeile&&a.push(``,t.zeile)}else o.startsWith(`>`)?a.push(o+`  `):a.push(n?i(o):o.replace(/^(\s*[-*] )\[ \] /,`$1☐ `).replace(/\[([^\]]+)\]\(https:\/\/(?:www\.)?([^/)]+)[^)]*\)/g,`$1 ($2)`))}return a.join(`
`).trim()}function o(e,n){let i=[{titel:``,zeilen:[]}],o=``,s=!1;for(let e of n.replace(/\r\n?/g,`
`).split(`
`)){/^\s*```/.test(e)&&(s=!s);let t=s?null:/^(#{1,2}) (.+)$/.exec(e);t?.[1]===`#`?o=t[2].trim():t?i.push({titel:t[2].trim(),zeilen:[]}):i[i.length-1].zeilen.push(e)}let[c,...l]=i;return{id:e,titel:o,kopf:a(c.zeilen),name:/^\d/.test(e)?`Kurzseite ${e}`:/^[^\s–]+/.exec(o)?.[0]??e,abschnitte:l.map(e=>{let n=r(e.titel);return{id:t(n.titel),titel:n.titel,koerper:a([...n.zeile?[n.zeile,``]:[],...e.zeilen])}})}}function s(e){return Object.keys(e).sort().map(t=>o(/kurz_(?:99_)?([a-z0-9]+)\.md$/.exec(t)?.[1]??t,e[t]))}function c(e,t){let[n,r]=t.split(`/`),i=e.find(e=>e.id===n)??null,a=i?.abschnitte.find(e=>e.id===r)?.id??null;return{seite:i,abschnitt:a,da:!!i&&(r===void 0||a!==null)}}var l=s(Object.assign({"../../../kurz/kurz_01.md":`# Kurzseite 01 – Projekte und Arbeitsorganisation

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
`,"../../../kurz/kurz_02.md":`# Kurzseite 02 – Kunden beraten, Kommunikation, Marketing

Fünf Themen, je etwa 5 Minuten. Hier steht das Wichtigste. Ausführlich steht es in Kurs 02, alle Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 2.1 Markt und Angebote (Kurs 2.1)

**Marktformen**

| Form | Anbieter | Nachfrager | Beispiel |
|---|---|---|---|
| **Monopol** | einer | viele | heute selten |
| **Oligopol** | wenige | viele | Prozessorhersteller, große Cloud-Anbieter |
| **Polypol** | viele | viele | regionale IT-Dienstleister |

**Nachfragemonopol:** viele Anbieter, aber nur ein Nachfrager. **Zweiseitiges Monopol:** je einer auf beiden Seiten.

- **Käufermarkt:** Angebot größer als Nachfrage. Der Käufer kann den Preis drücken.
- **Verkäufermarkt:** Nachfrage größer als Angebot. Der Verkäufer kann mehr verlangen.

**Zielgruppe:** Kunden mit ähnlichen Merkmalen und Bedürfnissen. Man grenzt ab nach Alter oder Unternehmensgröße (demografisch), Werten (psychografisch), Kaufverhalten (verhaltensbezogen) und Region (geografisch). Abgrenzen heißt auch: festlegen, wer **nicht** dazugehört.

- **B2B:** Geschäftskunden. Wirtschaftlichkeit zählt, oft entscheiden mehrere.
- **B2C:** Privatkunden. Preis und einfache Bedienung zählen stärker.

**Angebote vergleichen**

| Quantitativ (Zahl dahinter) | Qualitativ (Einschätzung) |
|---|---|
| Preis, Lieferzeit in Tagen, Garantie in Jahren | Freundlichkeit, Eindruck, Referenzen |

**Vom Listenpreis zum Bezugspreis**

> Listeneinkaufspreis − **Rabatt** = Zieleinkaufspreis − **Skonto** = Bareinkaufspreis + **Bezugskosten** = **Bezugspreis**

**Beispiel:** 1.000 € Listenpreis, 10 % Rabatt, 2 % Skonto, 40 € Fracht.
1.000 − 100 = 900 €. 900 − 18 = 882 €. 882 + 40 = **922 €**.

**Skonto** ist ein Nachlass für schnelles Zahlen. Wer darauf verzichtet, zahlt sehr teuer für ein paar Tage Aufschub. Meist gilt: Skonto ziehen, notfalls mit Kredit.

⚠️ **Typische Fallen**
- Skonto vom Listenpreis rechnen. Richtig ist: vom Zieleinkaufspreis.
- Rabatt und Skonto addieren. 10 % und 2 % sind nicht 12 %.
- „Support ist qualitativ“ ankreuzen, obwohl eine Zahl dabeisteht. „Reaktion in 4 Stunden“ ist quantitativ.

**Merkhilfe:** **Rabatt** gibt es für die Bestellung, **Skonto** für schnelles Zahlen.

**Frag dich ab**
1. Drei große Hersteller teilen sich den Markt. Welche Form? → Oligopol
2. Grafikkarten sind knapp, die Preise steigen. Welcher Markt? → Verkäufermarkt
3. Welchen Preis vergleicht man bei zwei Angeboten? → den Bezugspreis, nicht den Listenpreis

## 2.2 Bedarf ermitteln (Kurs 2.2)

**Warum so wichtig?** Zu knapp erfasst: Es fehlt etwas, Nacharbeit kostet Geld. Zu großzügig erfasst: Das Angebot ist zu teuer, der Auftrag geht verloren.

| Fragetyp | Beispiel | Vorteil | Nachteil |
|---|---|---|---|
| **Offen** | „Welche Arbeiten erledigen Sie am PC?“ | viele Informationen | aufwendig auszuwerten |
| **Geschlossen** | „Brauchen Sie einen zweiten Monitor?“ | schnell auszuwerten | übersieht leicht etwas |
| **Skala** | „Wie wichtig ist Akkulaufzeit, 1 bis 5?“ | zeigt Abstufungen | nennt keinen Grund |

**Suggestivfrage:** „Sie wollen doch sicher ein schnelleres Gerät?“ Sie legt die Antwort nahe und verfälscht das Ergebnis.

- **Primärdaten:** neu erhoben, zum Beispiel durch Befragung oder Beobachtung.
- **Sekundärdaten:** schon vorhanden, zum Beispiel alte Tickets oder Studien.
- **Quantitativ erheben:** viele Personen, Ergebnis in Zahlen. **Qualitativ erheben:** wenige Personen, dafür Gründe und Wünsche.

**Beispiel:** Ein Büro bekommt neue Arbeitsplätze. Zuerst offen fragen, welche Programme genutzt werden. Dann geschlossen klären, ob unterwegs gearbeitet wird. Danach nach Häufigkeit und Wichtigkeit ordnen und in Muss, Soll und Kann einteilen.

⚠️ **Typische Falle:** Sekundärdaten für zweitklassig halten. Der Name sagt nur, dass sie schon vorhanden sind.

**Merkhilfe:** Offen zum **Öffnen** des Gesprächs, geschlossen zum **Abschließen** eines Punktes.

**Frag dich ab**
1. Du wertest Tickets vom letzten Jahr aus. Welche Daten? → Sekundärdaten
2. Mit welchem Fragetyp beginnst du ein Beratungsgespräch? → mit offenen Fragen
3. Warum keine Suggestivfragen? → Sie beeinflussen die Antwort.

## 2.3 Mit Kunden sprechen (Kurs 2.3)

**Vier Seiten einer Nachricht (Schulz von Thun).** Beispiel: Ein Kunde sagt „Der Drucker geht schon wieder nicht.“

| Seite | Was steckt darin? | Im Beispiel |
|---|---|---|
| **Sache** | die Information | Der Drucker ist erneut ausgefallen. |
| **Selbstoffenbarung** | etwas über den Sender | Ich bin genervt. |
| **Beziehung** | was der Sender vom Empfänger hält | Ihr habt es letztes Mal nicht richtig gemacht. |
| **Appell** | was der Sender erreichen will | Repariert ihn endlich dauerhaft. |

**Sender-Empfänger-Modell:** Der Sender **codiert** (fasst in Worte), der Kanal überträgt, der Empfänger **decodiert** (deutet). Störungen sind technisch (schlechte Leitung), semantisch (unbekanntes Fachwort) oder organisatorisch (falscher Adressat). Eine **Rückmeldung** zeigt, ob es richtig ankam.

**Johari-Fenster**

| | mir bekannt | mir unbekannt |
|---|---|---|
| **anderen bekannt** | öffentlich | **blinder Fleck** |
| **anderen unbekannt** | geheim | unbekannt |

Rückmeldung verkleinert den blinden Fleck.

**Aktiv zuhören:** in eigenen Worten wiederholen, nachfragen, Verständnis zeigen, zusammenfassen. **Bei Ärger:** erst das Gefühl ansprechen („Sie sind verärgert, weil …“), dann zur Sache. Ich-Botschaft statt Vorwurf.

**Von der Anfrage zum Angebot:** Anfrage bestätigen → Bedarf erheben → Machbarkeit prüfen → kalkulieren → Angebot schriftlich erstellen → intern freigeben und senden. Ins Angebot gehören Leistung, Preis, Lieferzeit und **Bindefrist** (bis wann es gilt).

**Nutzen statt Technik:** nicht „8 Kerne“, sondern „mehrere Programme laufen gleichzeitig mit weniger Wartezeit“. Vor der Geschäftsführung zählen Kosten, Nutzen und Risiken, vor Technikern Aufbau und Schnittstellen, vor Anwendern die Bedienung.

**Englisch: kleine Wörter, große Wirkung**

| Englisch | Deutsch |
|---|---|
| must / **must not** | muss / **darf nicht** |
| should, recommended | sollte, empfohlen |
| not required | nicht erforderlich |
| unless | es sei denn |
| within / no later than | innerhalb von / spätestens |
| actual | tatsächlich, nicht: aktuell |
| eventually | schließlich, nicht: eventuell |
| warranty / invoice | Garantie, Gewährleistung / Rechnung |

**Warnstufen:** DANGER = höchste Stufe, die Gefahr führt zu Tod oder schwerer Verletzung, wenn man sie nicht vermeidet; WARNING = Tod oder schwere Verletzung sind möglich; CAUTION = leichte bis mittlere Verletzung; NOTICE = Sachschaden.

⚠️ **Typische Fallen**
- „must not“ mit „muss nicht“ übersetzen. Es ist ein Verbot.
- 2,000 units sind zweitausend Stück, 2.5 kW sind zweieinhalb Kilowatt.
- Selbstoffenbarung und Beziehung verwechseln. Selbstoffenbarung: „So geht es **mir**.“ Beziehung: „So sehe ich **dich**.“

**Merkhilfe:** **SSBA** = **S**ache, **S**elbstoffenbarung, **B**eziehung, **A**ppell.

**Frag dich ab**
1. Ein Kunde versteht das Wort „VLAN“ nicht. Welche Störung? → semantisch
2. Das Team sieht etwas an dir, das du selbst nicht bemerkst. Welches Feld? → blinder Fleck
3. „The device must not be opened.“ → Das Gerät darf nicht geöffnet werden.

## 2.4 Informieren und präsentieren (Kurs 2.4)

**Zwei Textarten**

| | Technischer Text | Kaufmännischer Text |
|---|---|---|
| Beispiel | Datenblatt, Fehlerprotokoll | Angebot, Vertrag |
| Ziel | genaue technische Angaben | Preise und Bedingungen festhalten |
| Leser | Technik | Einkauf, Geschäftsführung |

**Angebot oder Kostenvoranschlag?** An ein Angebot ist man in der Regel gebunden. Ein Kostenvoranschlag schätzt die Kosten und ist im Regelfall kein Festpreis. Zeichnet sich ab, dass es deutlich teurer wird, muss man den Kunden sofort informieren. Er darf dann kündigen.

**Aufbau einer Präsentation:** Titel → Übersicht → Ausgangslage → Lösung → Möglichkeiten zur Auswahl → nächste Schritte → Fragen.

**Gute Folien:** ein Gedanke je Folie, höchstens 5 bis 7 Zeilen, große Schrift, starker Kontrast, einheitliches Aussehen, passendes Diagramm, Quellen angeben.

**Quellen prüfen: SAU**

| | Frage | Gutes Zeichen |
|---|---|---|
| **S**eriosität | Wie verlässlich ist die Quelle? | Behörde, Hersteller, Fachmagazin |
| **A**ktualität | Von wann ist sie, gilt sie noch? | gepflegt, passt zur heutigen Version |
| **U**rheber | Wer schreibt, mit welchem Interesse? | Name und Impressum sind da |

⚠️ **Typische Fallen**
- Technische Daten: Das Datenblatt des Herstellers ist die beste Quelle. „Das beste Gerät am Markt“: Hier ist der Hersteller **keine** neutrale Quelle, besser ist ein unabhängiger Test.
- Eine Quellenangabe ersetzt keine Erlaubnis, wenn ein Bild eine Lizenz braucht.

**Merkhilfe:** Erst fragen „Wer hört zu?“, dann die Folien bauen.

**Frag dich ab**
1. Was interessiert die Geschäftsführung an einer Präsentation am meisten? → Kosten, Nutzen, Risiken
2. Ein Blog ohne Impressum, drei Jahre alt. Welche Kriterien verletzt er? → Urheber und Seriosität. Bei der Aktualität prüfen, ob sich die Sache seitdem geändert hat.
3. Nenne drei Regeln für gute Folien. → wenig Text, große Schrift, ein Gedanke je Folie

## 2.5 Entscheiden und verkaufen (Kurs 2.5)

**Nutzwertanalyse:** vergleicht Angebote, wenn nicht nur der Preis zählt.

1. Kriterien festlegen
2. Gewichte verteilen, zusammen 100 %
3. Punkte je Angebot vergeben
4. Punkte × Gewicht = **Teilnutzwert**
5. Teilnutzwerte je Angebot addieren = **Gesamtnutzwert**, der höchste gewinnt

**Beispiel:**

| Kriterium | Gewicht | A | B |
|---|---|---|---|
| Preis | 60 % | 7 × 0,6 = 4,2 | 9 × 0,6 = 5,4 |
| Service | 40 % | 9 × 0,4 = 3,6 | 5 × 0,4 = 2,0 |
| **Summe** | 100 % | **7,8** | **7,4** |

A gewinnt, obwohl B beim Preis besser ist. **Liegen die Summen nah beieinander,** Gewichte leicht ändern und prüfen, ob das Ergebnis kippt (Sensitivitätsanalyse).

**Vertriebswege**

| | Direkt | Indirekt |
|---|---|---|
| Weg | Hersteller → Kunde | Hersteller → Händler oder Systemhaus → Kunde |
| Vorteil für den Hersteller | höhere Marge je Stück (kein Händleranteil), enger Kontakt | große Reichweite, weniger eigene Vertriebskosten |
| Nachteil für den Hersteller | eigener Vertrieb ist teuer | geringere Marge je Stück, weniger Kontrolle |

Viele Hersteller nutzen beide Wege. Dann kann ein **Kanalkonflikt** entstehen: Der Händler sieht den Hersteller als Konkurrenten.

⚠️ **Typische Fallen**
- Dem teuersten Angebot beim Preis die meisten Punkte geben. Das billigste bekommt die meisten.
- Prozent nicht umrechnen. 60 % sind 0,6, also 7 × 0,6 = 4,2 und nicht 420.

**Merkhilfe:** Gewicht = wie wichtig. Punkte = wie gut.

**Frag dich ab**
1. 8 Punkte bei 25 % Gewicht. Teilnutzwert? → 8 × 0,25 = 2,0
2. Warum gewichtet man? → Damit wichtige Kriterien stärker zählen.
3. Ein Hersteller verkauft über Systemhäuser. Welcher Vertrieb? → indirekt
`,"../../../kurz/kurz_03.md":`# Kurzseite 03 – IT-Systeme, Hardware, Wirtschaftlichkeit

Acht Themen, je etwa 5 Minuten, am Ende ein Teil nur für die AP2. Hier steht das Wichtigste. Ausführlich steht es in Kurs 03, die meisten Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 3.1 Hardware im Rechner (Kurs 3.1 und 3.3)

**Systeme beurteilen:** **funktional** (Leistung, passt zum Vorhandenen), **ökonomisch** (Anschaffung und Betrieb), **ökologisch** (Energie, Recycling).

| Bauteil | Aufgabe | Darauf achten |
|---|---|---|
| **CPU** | rechnet und steuert | Kerne, Threads, Takt, Cache, Wärmeleistung (TDP) |
| **RAM** | Arbeitsspeicher, **ohne Strom leer** | GB, DDR4 oder DDR5, bei Servern ECC (korrigiert einzelne Bitfehler) |
| **SSD** | speichert dauerhaft, keine beweglichen Teile | SATA oder NVMe, GB, Tempo |
| **HDD** | speichert dauerhaft auf Magnetscheiben | viel Platz für wenig Geld, langsamer |
| **Grafikkarte (GPU)** | Bilder und 3D | eigener Speicher (VRAM), Anschlüsse |
| **Netzteil** | macht aus Wechselstrom Gleichstrom | Watt, Wirkungsgrad (80 PLUS) |
| **Mainboard** | verbindet alles | Sockel, RAM-Typ, Steckplätze |

**Speicher nach Tempo:** Cache (in der CPU) → RAM → SSD → HDD. Je schneller, desto kleiner und teurer je GB.

**SATA oder NVMe:** Eine SATA-SSD schafft rund 550 MB/s, eine NVMe-SSD über PCIe mehrere Tausend MB/s. **M.2** ist nur die Bauform. Eine M.2-SSD kann SATA **oder** NVMe nutzen.

**Wo klemmt es?** Erst messen (Task-Manager), dann kaufen.

| Anzeichen | Ursache | Hilft |
|---|---|---|
| RAM voll, Datenträger dauernd beschäftigt | Daten werden ausgelagert | mehr RAM |
| Laden und Speichern dauert | langsamer Datenträger | SSD, am besten NVMe |
| 3D ruckelt, Grafikspeicher voll | zu wenig VRAM | andere Grafikkarte |
| CPU dauernd bei 100 % | zu wenig Rechenleistung | stärkere CPU |
| wird unter Last langsam und laut | Überhitzung | Kühlung reinigen |

**Dateisysteme:** **NTFS** für Windows (mit Zugriffsrechten), **ext4** für Linux, **APFS** für Apple, **exFAT** für große USB-Sticks. **FAT32** speichert je Datei höchstens 4 GB.

**UEFI** ist die Firmware, die beim Einschalten die Hardware startet. **Secure Boot** lässt nur Systeme mit gültiger Signatur starten.

**Anschlüsse:** HDMI und DisplayPort für das Bild, RJ45 für das Netzwerkkabel, USB-C für Daten, Bild und Laden, je nach Gerät.

**Sensor** misst etwas, zum Beispiel die Temperatur. **Aktor** führt etwas aus, zum Beispiel einen Lüfter einschalten.

⚠️ **Typische Fallen**
- **USB-C** beschreibt nur den Stecker, nicht das Tempo.
- 16 Threads sind nicht 16 Kerne.
- DDR5 passt nicht in einen DDR4-Steckplatz.

**Merkhilfe:** RAM ist der Schreibtisch, SSD und HDD sind der Schrank. Am Abend ist der Schreibtisch leer.

**Frag dich ab**
1. Eine 5-GB-Datei passt nicht auf den Stick, obwohl 20 GB frei sind. Warum? → Er hat FAT32, da sind höchstens 4 GB je Datei möglich.
2. Der RAM ist voll und der PC wird zäh. Was kaufst du? → mehr RAM, nicht zuerst eine neue CPU
3. Woran erkennst du, ob eine M.2-SSD schnell ist? → am Datenblatt: NVMe über PCIe statt SATA

## 3.1 Netzwerkgeräte, Kabel und WLAN (Kurs 3.1 und 3.3)

| Gerät | Aufgabe | Entscheidet nach |
|---|---|---|
| **Switch** | verbindet Geräte im selben Netz | MAC-Adresse |
| **Router** | verbindet verschiedene Netze, zum Beispiel mit dem Internet | IP-Adresse |
| **Access Point** | bringt WLAN-Geräte ins Kabelnetz | MAC-Adresse |
| **Patchpanel** | ordnet Kabel, ist **passiv** | gar nicht |
| **Hub** | schickt alles an alle, veraltet | gar nicht |

**PoE (Power over Ethernet):** Strom über das Netzwerkkabel, zum Beispiel für Access Points und IP-Telefone.

**Weg vom Arbeitsplatz:** Anschlussdose → festes Kabel → Patchpanel → Patchkabel → Switch.

| Kabel | Reicht für |
|---|---|
| **Cat 5e** | 1 Gbit/s bis 100 m |
| **Cat 6** | 1 Gbit/s bis 100 m, 10 Gbit/s nur bis rund 55 m |
| **Cat 6a** | 10 Gbit/s bis 100 m |
| **Glasfaser (LWL)** | lange Strecken, unempfindlich gegen elektrische Störungen |

**100 m Kupfer** heißt: 90 m fest verlegt plus rund 10 m Patchkabel. Wird es länger, nimmt man Glasfaser oder setzt einen Switch dazwischen.

**WLAN**

| Name | Norm | Bänder |
|---|---|---|
| Wi-Fi 4 | 802.11n | 2,4 und 5 GHz |
| Wi-Fi 5 | 802.11ac | nur 5 GHz |
| Wi-Fi 6 | 802.11ax | 2,4 und 5 GHz |
| Wi-Fi 6E | 802.11ax | zusätzlich 6 GHz |
| Wi-Fi 7 | 802.11be | 2,4, 5 und 6 GHz, eine Verbindung auch über mehrere Bänder gleichzeitig |

**2,4 GHz** reicht weiter, ist aber langsamer. Ohne Überlappung arbeiten zum Beispiel die Kanäle 1, 6 und 11. **5 GHz** ist schneller, Wände dämpfen es stärker. Mehrere Access Points mit **derselben SSID** erlauben den Wechsel beim Gehen (**Roaming**).

**Ausfall:** Ein **Single Point of Failure** ist ein Teil ohne Ersatz, dessen Ausfall alles stilllegt. Gegenmittel ist **Redundanz**, also ein zweites Gerät oder ein zweiter Weg.

**USV:** überbrückt einen Stromausfall **sofort** aus Akkus. Ist eine Abschaltsoftware eingerichtet, fahren die Server rechtzeitig geordnet herunter. Ohne sie gehen sie aus, sobald der Akku leer ist. Ein **Notstromaggregat** braucht Anlaufzeit, hält dafür lange durch. Im Rack kommt die USV nach unten, weil sie schwer ist. **1 HE** (Höheneinheit) = 44,45 mm.

⚠️ **Typische Fallen**
- Das Patchpanel für ein aktives Gerät halten. Aktiv ist der Switch.
- Laserdrucker an die USV hängen. Sie ziehen beim Aufheizen zu viel Strom.
- Zwei Server an **einer** USV sind nicht gegen deren Ausfall geschützt.

**Merkhilfe:** **S**witch = im **s**elben Netz. **R**outer = **r**aus in andere Netze.

**Frag dich ab**
1. Zwischen zwei Gebäuden liegen 180 m. Welches Kabel? → Glasfaser
2. 10 Gbit/s über 80 m Kupfer. Welche Kategorie mindestens? → Cat 6a
3. Der einzige Switch fällt aus. Wer ist betroffen? → alle Geräte, die an ihm hängen

## 3.1 Software, Cloud und Virtualisierung (Kurs 3.1)

- **Systemsoftware** betreibt den Rechner: Betriebssystem, Treiber, Firmware.
- **Anwendungssoftware** löst Aufgaben des Benutzers. **Standardsoftware** passt für viele, zum Beispiel Office. **Branchensoftware** deckt die Abläufe einer Branche oder eines Fachbereichs ab, zum Beispiel ERP.

| Kürzel | Verwaltet |
|---|---|
| **ERP** | das ganze Unternehmen: Einkauf, Lager, Verkauf, Finanzen |
| **CRM** | Kunden und Kontakte |
| **SCM** | die Lieferkette |

**Cloud: Wer macht was?**

| Modell | Der Anbieter liefert | Du kümmerst dich um | Beispiel |
|---|---|---|---|
| **IaaS** | virtuelle Server, Speicher, Netz | Betriebssystem, Programme, Daten | virtueller Server |
| **PaaS** | dazu Betriebssystem und Laufzeitumgebung | deine eigene Anwendung und Daten | Plattform für eine Web-App |
| **SaaS** | die fertige Anwendung | Daten und Benutzer | Microsoft 365 |

**DaaS** liefert einen ganzen Desktop aus der Cloud.

**Wem gehört die Cloud?** **Public:** viele Kunden teilen sich die Technik des Anbieters. **Private:** nur für ein Unternehmen. **Hybrid:** beides, zum Beispiel sensible Daten im eigenen Haus und der Rest öffentlich.

**Vorteile der Public Cloud:** wächst mit, keine hohe Anschaffung, der Anbieter wartet. **Nachteile:** ohne Internet geht nichts, Abhängigkeit vom Anbieter, Datenschutz klären.

**Virtualisierung:** Ein **Hypervisor** lässt mehrere getrennte Systeme auf einer Maschine laufen. **Typ 1** läuft direkt auf der Hardware (Rechenzentrum), **Typ 2** als Programm auf einem Betriebssystem (Testrechner).

| | Virtuelle Maschine (VM) | Container |
|---|---|---|
| Betriebssystem | eigenes, vollständiges | teilt sich den Kernel mit dem Wirt |
| Start und Bedarf | langsamer, braucht mehr | schnell, braucht wenig |
| Trennung | stark | schwächer |
| Gut für | hohe Sicherheit, anderes Betriebssystem, alte Software | viele gleichartige Dienste |

⚠️ **Typische Fallen**
- „Container sind moderner“ ist keine Begründung. Nenne Trennung, Bedarf und Betriebssystem.
- Auch bei SaaS bleibst du für deine Daten und Benutzerkonten zuständig.

**Merkhilfe:** **I**aaS = du **i**nstallierst. **P**aaS = du **p**rogrammierst. **S**aaS = du **s**tartest einfach.

**Frag dich ab**
1. Eine Firma mietet virtuelle Server und spielt das Betriebssystem selbst auf. Welches Modell? → IaaS
2. Du willst Linux auf deinem Windows-Laptop testen. Welcher Hypervisor? → Typ 2
3. Eine alte Anwendung läuft nur unter einem alten Windows. VM oder Container? → VM, sie bringt ihr eigenes Betriebssystem mit

## 3.2 Geräteklassen und Domäne (Kurs 3.2 und 4.2)

| Gerät | Stark bei | Schwach bei |
|---|---|---|
| **Desktop-PC** | Leistung fürs Geld, aufrüstbar | nicht mobil, braucht Platz |
| **Notebook** | unterwegs und im Homeoffice | teurer bei gleicher Leistung, schlecht aufrüstbar |
| **All-in-One** | wenig Platz, zum Beispiel am Empfang | kaum aufrüstbar, schwer zu reparieren |
| **Thin Client** | wenig Strom, zentrale Verwaltung, keine Daten auf dem Gerät | ohne Netz und Server geht nichts |
| **Tablet** | Formulare und Vorführen vor Ort | wenig Leistung, langes Tippen |

**Client und Server:** Der Client fragt an, der Server stellt Dienste bereit, zum Beispiel Dateien oder Drucker.

**Domäne:** zentral verwalteter Verbund von Benutzern und Rechnern. Man meldet sich beim **Domain Controller** an, unter Windows mit **Active Directory**. **Vorteil:** ein Konto für alle Rechner, Regeln an einer Stelle. **Nachteil:** Gibt es nur einen Domain Controller, legt sein Ausfall die Anmeldung lahm. Darum stellt man einen zweiten auf.

**Videokonferenz braucht:** genug Bandbreite, wenig Verzögerung (unter 150 ms), Verschlüsselung.

**So begründest du eine Wahl:** Angabe aus der Aufgabe nennen, dann die passende Eigenschaft. „Die Mitarbeiterin ist drei Tage pro Woche beim Kunden, **darum** ein Notebook.“

⚠️ **Typische Fallen**
- Das Gerät ohne Bezug zur Aufgabe wählen. „Ist moderner“ bringt keinen Punkt.
- Thin Clients für Videoschnitt oder CAD vorschlagen, obwohl die Rechenleistung am Platz gebraucht wird.

**Merkhilfe:** Desktop = Leistung am Platz, All-in-One = Platz sparen, Notebook = mitnehmen, Thin Client = alles zentral.

**Frag dich ab**
1. Ein Callcenter mit 40 gleichen Plätzen, alles soll zentral verwaltet werden. Welches Gerät? → Thin Client
2. Nenne einen Nachteil von All-in-One-PCs. → kaum aufrüstbar oder schwer zu reparieren
3. Was bringt eine Domäne den Benutzern? → ein Konto für alle Rechner

## 3.2 OSI-Modell und Protokolle (Kurs 3.2)

| Schicht | Name | Gerät oder Protokoll | Daten heißen |
|---|---|---|---|
| **7** | Anwendung | HTTP, DNS, DHCP, SSH | Daten |
| **6** | Darstellung | TLS, JPEG | Daten |
| **5** | Sitzung | NetBIOS | Daten |
| **4** | Transport | TCP, UDP, **Ports** | Segment (TCP), Datagramm (UDP) |
| **3** | Vermittlung | **Router**, IP, \`ping\` (ICMP) | Paket |
| **2** | Sicherung | **Switch**, Ethernet, MAC-Adresse | Frame |
| **1** | Bitübertragung | Kabel, Hub, Repeater | Bit |

**TCP/IP-Modell:** fasst zusammen: Anwendung (5 bis 7), Transport (4), Internet (3), Netzzugang (1 und 2).

**TCP oder UDP?** **TCP** baut zuerst eine Verbindung auf (SYN, SYN-ACK, ACK) und schickt Verlorenes neu. **UDP** sendet ohne Verbindung, schneller, aber ohne Garantie. Beispiel für UDP: Telefonie, DNS-Abfragen.

| Protokoll | Aufgabe |
|---|---|
| **DHCP** | verteilt IP-Adresse, Maske, Gateway und DNS-Server |
| **DNS** | macht aus einem Namen eine IP-Adresse |
| **ARP** | findet im eigenen Netz die MAC-Adresse zu einer IP-Adresse (\`arp -a\`) |
| **HTTP / HTTPS** | Webseiten, Port 80 / verschlüsselt mit TLS, Port 443 |

**Fehler Schicht für Schicht suchen, von unten nach oben**
- Lämpchen am Netzwerkanschluss aus → Schicht 1
- falsche IP-Adresse oder falsches Gateway → Schicht 3
- \`ping\` klappt, aber der Dienst auf seinem Port antwortet nicht → Schicht 4
- Warnung zum Zertifikat → Schicht 6

**Beispiel: eine Webseite aufrufen.** DHCP gibt dem PC seine Adresse → DNS findet die Adresse des Servers → TCP baut die Verbindung auf → TLS verschlüsselt → HTTP holt die Seite.

⚠️ **Typische Fallen**
- Switch und Router vertauschen. Switch ist Schicht 2, Router Schicht 3.
- Auf dem Weg durch die Router bleibt die Ziel-IP gleich, die MAC-Adressen wechseln in jedem Netz.

**Merkhilfe von 7 nach 1:** **A**lle **P**riester **S**aufen **T**equila **N**ach **D**er **P**redigt (Application, Presentation, Session, Transport, Network, Data Link, Physical).

**Frag dich ab**
1. Auf welcher Schicht arbeitet ein Router? → Schicht 3
2. Du kannst den Webserver anpingen, die Seite lädt aber nicht. Wo suchst du weiter? → ab Schicht 4: Port, Firewall, Dienst
3. Was macht DNS? → Es übersetzt Namen in IP-Adressen.

## 3.3 Datenmengen, Zeit und Strom rechnen (Kurs 3.3)

> **1 Byte = 8 Bit**
> **Übertragungszeit in s = Datenmenge in Mbit ÷ Datenrate in Mbit/s**
> **Bild in Byte = Breite × Höhe × Farbtiefe in Bit ÷ 8**
> **Video in Mbit = Datenrate in Mbit/s × Sekunden**, danach ÷ 8 für MB
> **Leistung in Watt = Volt × Ampere**
> **Energie in kWh = Watt ÷ 1.000 × Stunden**
> **Aus der Steckdose = genutzte Leistung ÷ Wirkungsgrad**

**Dezimal oder binär?** kB, MB, GB: immer × 1.000. KiB, MiB, GiB: immer × 1.024. Eine Platte mit 1 TB zeigt Windows darum mit rund 931 „GB“ an, gemeint sind GiB.

**Beispiel Übertragung:** 3 GB über 60 Mbit/s.
1. 3 × 1.000 = 3.000 MB
2. 3.000 × 8 = 24.000 Mbit
3. 24.000 ÷ 60 = 400 s = **6 Minuten 40 Sekunden**

**Beispiel Bild:** 1.920 × 1.080 Pixel mit 24 Bit. 1.920 × 1.080 × 24 ÷ 8 = 6.220.800 Byte ≈ **6,22 MB**.

**Beispiel Stromkosten:** PC mit 120 W, 8 Stunden an 220 Tagen, 0,35 € je kWh.
1. 8 × 220 = 1.760 h
2. 120 ÷ 1.000 × 1.760 = 211,2 kWh
3. 211,2 × 0,35 € = **73,92 € im Jahr**

**Beispiel Wirkungsgrad:** Der Rechner nutzt 270 W, das Netzteil hat 90 %. 270 ÷ 0,90 = **300 W** aus der Steckdose.

**Netzteil wählen:** alle Bauteile addieren, 20 bis 30 % Reserve dazu, nächstgrößeres Modell nehmen. Bei einer **USV** danach in VA umrechnen: Watt ÷ Leistungsfaktor. Beispiel: 1.200 W ÷ 0,8 = **1.500 VA**.

⚠️ **Typische Fallen**
- Das „× 8“ vergessen. Dateien stehen in Byte, Leitungen in Bit.
- Beim Wirkungsgrad malnehmen statt teilen. Die Steckdose liefert immer **mehr**, als genutzt wird.
- Beim Bürorechner mit 365 Tagen rechnen. Er läuft an Arbeitstagen, der Server das ganze Jahr.

**Merkhilfe:** Großes **B** = **B**yte, kleines **b** = **b**it.

**Frag dich ab**
1. 750 MB über 50 Mbit/s. Wie lange? → 750 × 8 = 6.000 Mbit, ÷ 50 = 120 s = 2 Minuten
2. Ein Server mit 200 W läuft ein Jahr durch. Wie viele kWh? → 0,2 × 8.760 = 1.752 kWh
3. Was bedeutet 80 PLUS Gold? → hoher Wirkungsgrad des Netzteils, nicht mehr Watt

## 3.3 Ergonomie, Barrierefreiheit und Siegel (Kurs 3.3)

**Bildschirmarbeitsplatz**

| Maß | Richtwert |
|---|---|
| Abstand Auge zum Bildschirm | 50 bis 70 cm |
| Ellenbogen und Knie | jeweils etwa 90° |
| Oberkante Bildschirm | in Augenhöhe oder leicht darunter |
| Fenster | seitlich vom Bildschirm |

Dazu gehören ein **entspiegelter**, flimmerfreier Bildschirm und blendfreies Licht. Empfohlen ist ein Tisch, der sich in der Höhe verstellen lässt.

**Hilfsmittel nach Bedarf**

| Einschränkung | Hilft |
|---|---|
| **Sehen** | Screenreader (liest vor), Braillezeile (tastbare Punkte), Bildschirmlupe, starker Kontrast |
| **Hören** | Untertitel, Blinken statt Ton |
| **Bewegen** | Spracheingabe, Tastatur statt Maus, besondere Eingabegeräte |

**Drei Regeln, drei Bereiche**

| Regel | Gilt für |
|---|---|
| **BITV** | öffentliche Stellen des Bundes, zum Beispiel ihre Webseiten |
| **BFSG** | private Anbieter gegenüber Verbrauchern, zum Beispiel Online-Shops, seit 28.06.2025 |
| **§ 164 SGB IX** | den Arbeitsplatz schwerbehinderter Beschäftigter |

**Siegel:** **Energy Star** = wenig Stromverbrauch. **Blauer Engel** = deutsches Umweltzeichen. **EPEAT** = Umweltbewertung von Elektronik, auch Recycling. **80 PLUS** = Wirkungsgrad von Netzteilen, von Bronze über Silber, Gold und Platin bis Titan, darüber noch Ruby.

⚠️ **Typische Fallen**
- Einen spiegelnden Bildschirm empfehlen. Er muss entspiegelt sein.
- Bei Gehörlosigkeit einen lauteren Lautsprecher vorschlagen. Es helfen Text und Bild.
- Nur die Ausgabe bedenken. Zu prüfen sind Ausgabe, Eingabe **und** Software.

**Merkhilfe:** **BITV** = **B**und. **BFSG** = private Anbieter für Verbraucher. **SGB IX** = eigene Beschäftigte.

**Frag dich ab**
1. Warum steht der Bildschirm seitlich zum Fenster? → damit nichts blendet und sich nichts spiegelt
2. Welche zwei Hilfsmittel passen für eine blinde Kollegin? → Screenreader und Braillezeile
3. Ein privater Online-Shop muss barrierefrei sein. Nach welchem Gesetz? → BFSG

## 3.4 Lohnt sich das? (Kurs 3.4)

- **CAPEX:** einmalige Anschaffung, zum Beispiel der Kauf eines Servers.
- **OPEX:** laufender Betrieb, zum Beispiel Strom, Wartung, Abo.
- **Fixe Kosten** bleiben gleich, **variable Kosten** wachsen mit der Nutzung.

> **TCO = Anschaffung + Betriebskosten × Jahre + Entsorgung − Restwert**
> **Amortisationszeit = Investition ÷ Ersparnis im Jahr**
> **ROI in % = Gewinn ÷ eingesetztes Kapital × 100**
> **Break-even-Menge = Unterschied der Fixkosten ÷ Unterschied der variablen Kosten je Stück** (zwei Angebote vergleichen)
> **Gewinnschwelle = Fixkosten ÷ (Preis − variable Kosten je Stück)**

**Beispiel TCO:** Server für 6.000 €, Betrieb 900 € im Jahr, 4 Jahre, Entsorgung 100 €, Restwert 500 €.
6.000 + 900 × 4 + 100 − 500 = **9.200 €**.

**Beispiel Amortisation und ROI:** Die Investition kostet 12.000 € und spart 5.000 € im Jahr, Nutzung 3 Jahre.
- Amortisation: 12.000 ÷ 5.000 = **2,4 Jahre**. Das ist kürzer als die Nutzung, also lohnt es sich.
- Gewinn: 3 × 5.000 − 12.000 = 3.000 €. ROI: 3.000 ÷ 12.000 × 100 = **25 %** über drei Jahre.

**Kaufen, leasen oder nach Nutzung zahlen?**

| | Kauf | Leasing | Pay-per-Use |
|---|---|---|---|
| Geld am Anfang | viel | wenig | keins |
| Eigentum | ja | nein | nein |
| Gut, wenn | lange genutzt wird | man planbare Raten und neue Geräte will | die Nutzung schwankt |

**Wertschöpfung = Verkaufserlös − Vorleistungen.** Vorleistungen sind alles Zugekaufte. Beispiel: verkauft für 22.000 €, zugekauft für 15.000 €, Wertschöpfung **7.000 €**. Das ist noch kein Gewinn, Löhne gehen davon ab. **Make or Buy:** selbst machen oder zukaufen. Wer auslagert (**Outsourcing**), senkt den eigenen Anteil an der Leistung.

⚠️ **Typische Fallen**
- Monatsrate und Jahreskosten mischen. Erst alles auf dieselbe Laufzeit bringen.
- Den Restwert auch beim Leasing abziehen. Geleaste Geräte gehören dir nicht.
- Nur den Kaufpreis vergleichen. Das sparsamere Gerät kann über die Jahre billiger sein.

**Merkhilfe:** **C**APEX = **C**heck auf einmal. **O**PEX = **O**hne Ende, Monat für Monat.

**Frag dich ab**
1. Leasing für 80 € im Monat, 3 Jahre. Wie viel zusammen? → 80 × 36 = 2.880 €
2. Kauf für 3.000 € ohne weitere Kosten oder 0,50 € je Vorgang. Ab wann lohnt der Kauf? → 3.000 ÷ 0,50 = 6.000 Vorgänge, darüber ist der Kauf günstiger
3. Die Amortisation dauert 5 Jahre, das Gerät wird 3 Jahre genutzt. Kaufen? → Nein, das Geld kommt in der Nutzungszeit nicht vollständig wieder herein.

## Nur AP2: Topologien, VLAN und mehr (Kurs 3.1)

Lernst du nur für die AP1, überspringe diesen Teil.

| Topologie | Aufbau | Bei einem Ausfall |
|---|---|---|
| **Stern** | alle an einem Switch | Kabel: ein Gerät fehlt. Switch: alles steht |
| **Bus** | alle an einer Leitung | Leitung: alles steht |
| **Ring** | im Kreis | Unterbrechung trennt den Ring, Hilfe: Doppelring |
| **Mesh** | mehrere Wege | Ausweichwege bleiben |
| **Baum** | mehrere Sterne übereinander | nur der betroffene Ast, an der Wurzel alles |

- **Vollvermascht:** Verbindungen = n × (n − 1) ÷ 2. Bei 6 Routern 6 × 5 ÷ 2 = **15**.
- **Netze nach Größe:** PAN (Person) → LAN (Gebäude) → MAN (Stadt) → WAN (Länder) → GAN (weltweit).
- **Verkabelung:** Primärbereich = zwischen Gebäuden, Sekundärbereich = zwischen Etagen, Tertiärbereich = bis zum Arbeitsplatz.
- **VLAN:** teilt einen Switch in getrennte Netze. Zwischen VLANs braucht es einen Router oder Layer-3-Switch. **Access-Port** = ein VLAN, **Trunk** = mehrere VLANs mit Kennzeichnung (Tag).
- **STP:** schaltet doppelte Wege ab, damit keine Schleife entsteht, und bei einem Ausfall wieder ein.
- **NAT/PAT:** viele private Adressen teilen sich eine öffentliche. Unterschieden wird nach Portnummern.
- **USV-Bauarten:** Offline (schaltet um), Line-Interactive (gleicht dazu Spannung aus), Online (läuft ständig über den Wandler, keine Umschaltzeit).

**Frag dich ab**
1. Bei welcher Topologie hängen alle Geräte an einer Leitung, sodass ein Kabelbruch alle trifft? → Bus
2. Zwei PCs am selben Switch, aber in verschiedenen VLANs, erreichen sich nicht. Was fehlt? → Routing zwischen den VLANs (und eine Regel, die es erlaubt)
`,"../../../kurz/kurz_04.md":`# Kurzseite 04 – IT-Lösungen, Software, Programmierung

Neun Themen, je etwa 5 Minuten, am Ende ein Teil, der für die AP1 nicht zählt. Hier steht das Wichtigste. Ausführlich steht es in Kurs 04, die meisten Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 4.1 Lastenheft und Pflichtenheft (Kurs 4.1)

| | Lastenheft | Pflichtenheft |
|---|---|---|
| **Frage** | **Was** wird gebraucht? | **Wie** wird es umgesetzt? |
| **Schreibt** | Auftraggeber (Kunde) | Auftragnehmer (IT-Firma) |
| **Enthält** | Ist-Zustand, Ziele, Anforderungen, Budget, Termine | technische Lösung, Aufbau, Zeitplan |

**Ablauf:** Bedarfsanalyse → Lastenheft → Pflichtenheft → Freigabe durch den Auftraggeber → Umsetzung → Abnahme. Mit der Freigabe wird das Pflichtenheft verbindlich. Danach läuft jede Änderung über einen **Änderungsantrag**.

| Kriterium | Bedeutung | Beispiel |
|---|---|---|
| **Muss** | unverzichtbar | „Das System muss Lieferscheine als PDF erzeugen.“ |
| **Kann** | schön, wenn Zeit und Geld reichen | „Eine App wäre gut.“ |
| **Abgrenzung** | gehört ausdrücklich nicht dazu | „Ohne Lohnbuchhaltung.“ |

- **Funktional:** was das System tut. Beispiel: Belege hochladen.
- **Nichtfunktional:** wie gut es das tut. Das muss **messbar** sein: „Antwort in unter 2 Sekunden“ statt „schnell“.

**Angebote prüfen:** Fehlt ein Musskriterium, scheidet das Angebot aus, auch wenn es billiger ist. Wird das Budget gekürzt, fallen zuerst Kannkriterien weg.

⚠️ **Typische Fallen**
- Technische Einzelheiten ins Lastenheft schreiben. Servermodelle legt der Auftragnehmer fest.
- Einen neuen Wunsch bei der Abnahme als Mangel werten. Er ist ein Änderungsantrag.

**Merkhilfe:** Der Kunde hat die **Last** und beschreibt sie. Die Firma hat die **Pflicht** und löst sie.

**Frag dich ab**
1. „Das System soll benutzerfreundlich sein.“ Was fehlt? → Es ist nicht messbar.
2. Wer schreibt das Pflichtenheft? → der Auftragnehmer
3. Ein Angebot ist 20 % billiger, ein Musskriterium fehlt. Nehmen? → Nein, es scheidet aus.

## 4.1 IP-Adressen und Subnetz (Kurs 4.1)

**IPv4:** 32 Bit, vier Zahlen von 0 bis 255. Die **Subnetzmaske** trennt Netzanteil und Hostanteil. \`/24\` heißt: 24 Bit gehören zum Netz.

| Bereich | Bedeutung |
|---|---|
| **10.0.0.0/8** | privat |
| **172.16.0.0/12** (172.16 bis 172.31) | privat |
| **192.168.0.0/16** | privat |
| **169.254.0.0/16** | APIPA: Der PC hat **keinen DHCP-Server** erreicht |
| **127.0.0.1** | der eigene Rechner (Loopback) |

Private Adressen werden im Internet nicht weitergeleitet. Der Router setzt sie auf eine öffentliche um (NAT).

**Subnetz rechnen**

> **Geliehene Bits n:** 2ⁿ ≥ Zahl der Subnetze
> **Neues Präfix = altes Präfix + n**
> **Nutzbare Hosts = 2^(32 − Präfix) − 2**

| Präfix | Maske | Blockgröße | Nutzbare Hosts |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |

**Beispiel:** 192.168.10.0/24 in 4 Netze teilen. 2² = 4, also 2 Bit leihen: 24 + 2 = **/26**. Die Netze beginnen bei .0, .64, .128 und .192. Jedes hat 62 nutzbare Adressen.

**Umgekehrt vom Bedarf her:** kleinstes h mit 2^h − 2 ≥ Hosts, dann Präfix = 32 − h. Sind Zahl der Netze **und** Geräte vorgegeben, beides getrennt prüfen. Das Gateway braucht auch eine Adresse.

**Zu welchem Netz gehört 192.168.10.150/26?** 150 ÷ 64 = 2 Rest 22, 2 × 64 = 128.
- Netzadresse **.128**
- erster Host **.129**, letzter Host **.190**
- Broadcast **.191**

**IPv6:** 128 Bit, acht Gruppen aus Hexadezimalziffern. Führende Nullen jeder Gruppe dürfen wegfallen. \`::\` ersetzt eine Folge von Nullgruppen, aber nur **einmal**. Adressen aus \`fe80::/10\` heißen Link-Local. Sie gelten nur im eigenen Netzsegment und sind normal, kein Fehler.

⚠️ **Typische Fallen**
- Die Netzadresse als ersten Host angeben. Der erste Host ist Netzadresse + 1.
- Das „− 2“ vergessen.
- 172.32.0.1 für privat halten. Privat ist nur 172.16 bis 172.31.

**Merkhilfe:** Ein Bit mehr im Präfix: doppelt so viele Netze, halb so große Blöcke.

**Frag dich ab**
1. Ein PC hat 169.254.8.3. Was ist los? → Er hat keine Adresse vom DHCP-Server bekommen.
2. Welches ist das kleinste Netz, das für 100 Geräte reicht? → /25 mit 126 Hosts, /26 hätte nur 62
3. Kürze 2001:0db8:0000:0000:0000:0000:0000:0015. → 2001:db8::15

## 4.2 und 4.3 Hardware und Software auswählen (Kurs 4.2 und 4.3)

Geräteklassen stehen auf Kurzseite 03.

**Vier Aufgaben eines Betriebssystems:** Prozesse, Speicher, Dateien und Geräte verwalten.

| System | Typischer Einsatz |
|---|---|
| **Windows** | Büro, viele Fachprogramme |
| **Linux** | Server, Entwicklung, meist ohne Lizenzkosten |
| **macOS** | Apple-Rechner, Gestaltung, Entwicklung von iPhone-Apps |
| **Android / iOS** | Mobilgeräte vieler Hersteller / nur iPhone |

**Installieren:** UEFI einstellen → Festplatte partitionieren → formatieren (Dateisystem anlegen) → Betriebssystem → Treiber → Updates → Programme.

**Windows 11 Pro** kann einer Domäne beitreten und Ziel für Remotedesktop sein. **Home** kann beides nicht.

| | Standardsoftware | Individualsoftware |
|---|---|---|
| Kosten am Anfang | niedrig | hoch |
| Einsatz | sofort | erst nach der Entwicklung |
| Anpassung | begrenzt | genau passend |
| Pflege | auf viele Kunden verteilt | zahlt einer allein |

**Open Source:** Der Quellcode ist offen und darf geändert werden. Das heißt **nicht** automatisch kostenlos. **Proprietär:** Der Quellcode ist geschlossen, der Hersteller ist Ansprechpartner.

**Software beurteilen:** Anpassbarkeit, Wartung und Updates, Schnittstellen, Folgekosten, Support, Bedienbarkeit.

**KI-Software prüfen:** Welche Daten gehen hinein? Bei Personendaten gilt die DSGVO, ein Cloud-Dienst braucht dann einen Vertrag zur Auftragsverarbeitung. Trainiert der Anbieter mit deinen Eingaben? Antworten können falsch sein (**Halluzination**), darum prüft ein Mensch.

**IDE:** Editor, Compiler oder Interpreter und Debugger in einem Programm.

⚠️ **Typische Fallen**
- Nur den Kaufpreis vergleichen. Schulung, Betrieb und Umstellung kosten auch.
- Zu Linux wechseln, ohne vorher Fachprogramme und Druckertreiber zu prüfen.
- Virenschutz oder Oberfläche als Kernaufgabe des Betriebssystems nennen.

**Merkhilfe:** Standard = schnell und günstig. Individuell = passend und teuer.

**Frag dich ab**
1. Eine Firma hat einen einmaligen Messablauf, den kein Produkt abdeckt. Welche Software? → Individualsoftware
2. Nenne zwei Kriterien für die Softwareauswahl. → zum Beispiel Schnittstellen und Support
3. Was prüfst du bei einem KI-Dienst zuerst? → welche Daten hineingehen

## 4.4 Urheberrecht und Lizenzen (Kurs 4.4)

**Urheberrecht:** entsteht **automatisch**, sobald das Werk geschaffen ist. Keine Anmeldung nötig. Es gilt auch für Software und endet 70 Jahre nach dem Tod des Urhebers. Es bleibt beim Urheber. Wer Software kauft, bekommt nur ein **Nutzungsrecht**.

| Lizenz | Kern |
|---|---|
| **Einzelplatz** | für einen Platz |
| **Volumenlizenz** | viele Plätze, je Platz günstiger |
| **OEM** | mit einem Gerät verkauft, günstiger |
| **Abo (Subskription)** | **feste** Gebühr je Nutzer und Zeitraum, endet mit dem Vertrag |
| **Pay-per-Use** | Preis nach **tatsächlicher** Nutzung, zum Beispiel je Rechenstunde |
| **Freeware** | kostenlos, Quellcode meist geschlossen |
| **Shareware** | erst testen, dann zahlen |
| **GPL** | freie Software mit offenem Quellcode |

**EULA:** Lizenzvertrag mit dem Endnutzer. Er regelt zum Beispiel, auf wie vielen Geräten man installieren darf.

**GPL und Copyleft:** Wer GPL-Software **weitergibt**, auch geändert, muss den Empfängern den Quellcode unter der GPL zugänglich machen. Wer sie nur im eigenen Betrieb nutzt oder anpasst, muss nichts herausgeben. Verkaufen ist erlaubt.

**OEM in der Prüfung:** Erwartet wird „an die Hardware gebunden“. Rechtlich ist der Weiterverkauf ohne Gerät in Deutschland erlaubt (BGH, I ZR 244/97).

**Beispiel:** 30 Plätze. Einzellizenz 30 × 150 € = 4.500 €. Volumenlizenz 30 × 80 € = **2.400 €**. Abo 30 × 10 € × 12 = 3.600 € **pro Jahr**.

⚠️ **Typische Fallen**
- Freeware und Open Source gleichsetzen. Kostenlos ist nicht dasselbe wie quelloffen.
- Microsoft 365 „Pay-per-Use“ nennen. Es ist ein Abo mit fester Gebühr.
- „Ich habe die Software gekauft, also gehört sie mir.“ Du hast ein Nutzungsrecht.

**Merkhilfe:** Free**ware** = Preis null. **Open** Source = Code offen.

**Frag dich ab**
1. Wann entsteht der Schutz für ein Programm? → mit der Schöpfung, ohne Anmeldung
2. Du änderst GPL-Software nur für den eigenen Betrieb. Musst du den Code veröffentlichen? → Nein, erst die Weitergabe löst die Pflicht aus.
3. Der Bedarf an Rechenzeit schwankt stark. Welches Modell passt? → Pay-per-Use

## 4.5 DHCP, DNS und Fehlersuche (Kurs 4.5)

**DHCP in vier Schritten: DORA**

| Schritt | Wer | Sagt |
|---|---|---|
| **D**iscover | Client an alle | „Ist hier ein DHCP-Server?“ |
| **O**ffer | Server | „Du kannst diese Adresse haben.“ |
| **R**equest | Client an alle | „Die nehme ich.“ |
| **A**cknowledge | Server | „Gilt, für diese Zeit.“ |

- **Lease:** Zeit, für die die Adresse gilt. Nach der Hälfte verlängert der Client.
- **Reservierung:** Ein Gerät bekommt über seine MAC-Adresse immer dieselbe Adresse, zum Beispiel ein Drucker.
- **Bereich (Scope):** die Adressen, die der Server vergeben darf. Server und Router bekommen feste Adressen außerhalb davon oder als Ausschluss.
- **Relay:** leitet die Anfrage weiter, wenn der DHCP-Server in einem anderen Netz steht.
- **DHCP-Snooping:** Der Switch blockt fremde DHCP-Server.

**DNS-Einträge:** **A** = Name zu IPv4, **AAAA** = Name zu IPv6, **CNAME** = zweiter Name für einen Namen, **MX** = Mailserver. Hat ein Name einen CNAME, darf er keinen A-Eintrag haben.

**Fehler suchen: immer dieselbe Reihenfolge**
1. **Eingrenzen:** Was geht nicht, seit wann, einer oder alle? Einer: eher das Gerät. Alle: eher Switch, Router oder Anbieter.
2. **Von unten nach oben prüfen:** Kabel und Lämpchen → IP-Adresse (\`ipconfig\`) → Router (\`ping\`) → Name (\`nslookup\`) → Anwendung.
3. Immer nur **eine** Sache ändern.
4. Lösung aufschreiben.

| Befund | Bedeutung |
|---|---|
| 169.254.x.x | keine Antwort vom DHCP-Server |
| \`ping 8.8.8.8\` geht, Webseite über den Namen nicht | meist DNS |
| Kein \`ping\`-Echo | kein Beweis, dass der Server aus ist: auch der Weg kann gestört sein oder eine Firewall sperrt \`ping\` |
| Fehler nur manchmal | länger beobachten: Dauer-Ping und Protokolle zur selben Zeit |

⚠️ **Typische Falle:** Sofort den Treiber neu installieren, ohne zu fragen, ob andere auch betroffen sind.

**Merkhilfe:** **DORA** = **D**iscover, **O**ffer, **R**equest, **A**cknowledge.

**Frag dich ab**
1. Der Drucker soll immer dieselbe Adresse bekommen, aber per DHCP. Wie? → mit einer Reservierung
2. Alle im Büro haben kein Internet. Suchst du zuerst am PC? → Nein, am gemeinsamen Teil: Switch, Router oder Anbieter.
3. Welcher Befehl prüft die Namensauflösung? → \`nslookup\`

## 4.5 Befehle, WLAN, VPN und Fernzugriff (Kurs 4.1 und 4.5)

| Zweck | Windows | Linux |
|---|---|---|
| IP-Adresse ansehen | \`ipconfig /all\` | \`ip addr\` |
| Erreichbar? | \`ping\` | \`ping\` |
| Weg zum Ziel | \`tracert\` | \`traceroute\` |
| Namen auflösen | \`nslookup\` | \`nslookup\`, \`dig\` |
| Neue DHCP-Adresse | \`ipconfig /release\`, dann \`/renew\` | je nach System |
| DNS-Speicher leeren | \`ipconfig /flushdns\` | \`resolvectl flush-caches\` |
| MAC-Adresse zu einer IP (ARP-Tabelle) | \`arp -a\` | \`ip neigh\` |
| Offene Ports | \`netstat -an\` | \`ss -tuln\` |
| Prozesse, beenden | \`tasklist\`, \`taskkill\` | \`ps aux\`, \`kill\` |
| Dateien auflisten | \`dir\` | \`ls -l\` |
| Kopieren, verschieben | \`copy\`, \`move\` | \`cp\`, \`mv\` |
| Löschen | \`del\` | \`rm\` |
| Text suchen | \`findstr\` | \`grep\` |
| Rechte ändern | \`icacls\` | \`chmod\` |

**Linux-Rechte:** lesen = 4, schreiben = 2, ausführen = 1. Die drei Ziffern stehen für Eigentümer, Gruppe, alle anderen. \`chmod 640\` = Eigentümer lesen und schreiben (4 + 2), Gruppe lesen (4), andere nichts (0).

**WLAN absichern**

| | PSK | Enterprise (802.1X) |
|---|---|---|
| Anmeldung | ein Passwort für alle | jeder mit eigenem Konto über einen **RADIUS**-Server |
| Jemand geht | Passwort überall ändern | nur sein Konto sperren |
| Passt zu | Zuhause, kleines Büro | Firma |

**RADIUS macht drei Dinge:** Wer bist du? Was darfst du? Was hast du genutzt? (Authentifizierung, Autorisierung, Accounting)

**VPN:** verschlüsselter Tunnel durch ein unsicheres Netz.
- **End-to-Site:** ein Gerät ins Firmennetz, zum Beispiel aus dem Homeoffice.
- **Site-to-Site:** zwei ganze Netze, zum Beispiel Zentrale und Filiale. Der Tunnel endet an den Routern, die PCs brauchen keine VPN-Software.

**Zero Trust:** Niemand gilt als sicher, nur weil er im Netz ist. Jeder Zugriff wird geprüft.

**Fernzugriff:** **RDP** (Port 3389) zeigt die Windows-Oberfläche. **SSH** (Port 22) öffnet die Kommandozeile, verschlüsselt.

⚠️ **Typische Fallen**
- Port 3389 direkt ins Internet öffnen. Von außen nur über VPN oder ein RD-Gateway.
- \`ipconfig\` unter Linux nennen. Dort heißt es \`ip addr\`.

**Merkhilfe:** **End**-to-Site = ein **End**gerät. **Site**-to-**Site** = zwei Standorte.

**Frag dich ab**
1. Was bedeutet \`chmod 755\`? → Eigentümer darf alles, Gruppe und andere dürfen lesen und ausführen
2. Eine Filiale soll dauerhaft mit der Zentrale verbunden sein. Welches VPN? → Site-to-Site
3. Warum nimmt eine Firma Enterprise statt PSK? → Einzelne Konten lassen sich sperren, ohne das Passwort für alle zu ändern.

## 4.6 Programmieren (Kurs 4.6)

| | Compiler | Interpreter |
|---|---|---|
| Übersetzt | das ganze Programm vor dem Start | Schritt für Schritt beim Ausführen |
| Vorteil | läuft schnell | sofort testen |
| Beispiel | C, C++ | Python, JavaScript |

Java ist eine Mischform: Zuerst entsteht Bytecode, die JVM führt ihn aus. Der **Linker** fügt übersetzte Teile und Bibliotheken zum fertigen Programm zusammen.

| Datentyp | Speichert | Beispiel |
|---|---|---|
| **int** | ganze Zahl | 42 |
| **float, double** | Kommazahl, manchmal nur angenähert | 3.14 |
| **boolean** | wahr oder falsch | true |
| **char** | ein Zeichen | 'A' |
| **String** | Text | "Hallo" |

**Array:** mehrere Werte vom selben Typ, die Zählung beginnt bei **0**. In {10, 20, 30} ist \`zahlen[2]\` = 30.

| Schleife | Prüft | Nimmst du, wenn |
|---|---|---|
| **for** (FÜR) | vor jedem Durchlauf | die Anzahl bekannt ist |
| **while** (SOLANGE) | vor jedem Durchlauf | die Anzahl offen ist |
| **do-while** (WIEDERHOLE) | danach | sie mindestens **einmal** laufen soll |

- **Prozedur** gibt nichts zurück, **Funktion** gibt einen Wert zurück.
- **Klasse** = Bauplan, **Objekt** = das gebaute Ding. **Attribut** = Eigenschaft, **Methode** = was es kann.
- **public** = von überall, **private** = nur in der Klasse, **protected** = auch in abgeleiteten Klassen.

| Fehler | Merkmal | Beispiel |
|---|---|---|
| **Syntaxfehler** | Übersetzer meldet ihn | Semikolon fehlt |
| **Laufzeitfehler** | bricht beim Ausführen ab | Division durch 0 |
| **Logikfehler** | läuft, Ergebnis ist falsch | \`<\` statt \`<=\` |

**Fehler finden:** im **Debugger** an einem Haltepunkt anhalten und Variablen ansehen. Grenzfälle testen (leer, kleinster und größter Wert). Das erwartete Ergebnis **vorher** festlegen.

**Verzweigung:** \`WENN … DANN … SONST … ENDE WENN\`. Bei vielen festen Werten nimmt man \`switch\`.

**Bedingung umkehren:** Aus ODER wird UND. Ungültig ist \`zahl < 1 ODER zahl > 100\`, gültig ist \`zahl >= 1 UND zahl <= 100\`.

**Prozedural oder objektorientiert?** Prozedural: eine Folge von Anweisungen. Objektorientiert: Objekte mit Eigenschaften und Methoden, besser wiederverwendbar.

**DIV und MOD:** 17 DIV 5 = 3 (passt dreimal), 17 MOD 5 = 2 (Rest). Ist \`zahl MOD 2\` gleich 0, ist die Zahl gerade.

**Suchen:** Die **lineare** Suche prüft eins nach dem anderen. Die **binäre** Suche halbiert jedes Mal, braucht aber eine **sortierte** Liste.

⚠️ **Typische Fallen**
- Beim Tauschen die Hilfsvariable vergessen: \`h = a; a = b; b = h\`.
- Beim Minimum mit 0 beginnen. Man beginnt mit dem ersten Element.
- \`WIEDERHOLE … BIS\` endet, wenn die Bedingung **wahr** wird. \`do-while\` läuft weiter, solange sie wahr ist.

**Merkhilfe:** Klasse = Plätzchenform, Objekt = Plätzchen.

**Frag dich ab**
1. Was ergibt 23 MOD 4? → 3, denn 4 passt fünfmal, Rest 3
2. Das Programm läuft, die Summe ist aber falsch. Welche Fehlerart? → Logikfehler
3. Welche Schleife läuft mindestens einmal? → do-while

## 4.7 UML, Schreibtischtest und Masken (Kurs 4.7)

**Drei UML-Diagramme**

| Diagramm | Zeigt | Zeichen |
|---|---|---|
| **Use Case** | wer was mit dem System tut | Strichmännchen, Oval |
| **Klasse** | Aufbau und Beziehungen | Kasten mit Name, Attributen, Methoden |
| **Aktivität** | Ablauf | Startpunkt, abgerundete Kästen, Raute, dicker Balken, Endpunkt im Ring |

- **include:** gehört **immer** dazu. Der Pfeil zeigt zum eingebundenen Fall.
- **extend:** kommt nur **manchmal** dazu. Der Pfeil zeigt zum Basisfall.
- Zeichen vor Attributen: **+** public, **−** private, **#** protected.
- **Vererbung:** leere Pfeilspitze zeigt auf die **Oberklasse**.
- **Aggregation:** leere Raute, das Teil besteht auch allein (Team und Spieler). **Komposition:** volle Raute, ohne Ganzes kein Teil (Haus und Zimmer). Die Raute sitzt am **Ganzen**.
- **Anzahl:** \`1\` genau eins, \`0..1\` höchstens eins, \`*\` beliebig viele, \`1..*\` mindestens eins.
- **Raute im Aktivitätsdiagramm:** nur **ein** Weg. **Dicker Balken:** **alle** Wege gleichzeitig.

**Schreibtischtest:** jede Variable Zeile für Zeile mitschreiben.

\`\`\`
Summe = 0
FÜR i = 1 BIS 3 TUN
    Summe = Summe + i * 2
ENDE FÜR
\`\`\`

| i | i * 2 | Summe danach |
|---|---|---|
| – | – | 0 |
| 1 | 2 | 2 |
| 2 | 4 | 6 |
| 3 | 6 | **12** |

**Gute Dialoge: sieben Grundsätze (ISO 9241-110, Namen der älteren Fassung; seit 2020 heißen einige anders)**

| Grundsatz | Kurz gesagt |
|---|---|
| Aufgabenangemessenheit | nur, was für die Aufgabe nötig ist |
| Selbstbeschreibungsfähigkeit | ich verstehe, was zu tun ist |
| Erwartungskonformität | überall gleich aufgebaut |
| Steuerbarkeit | ich bestimme Ablauf und Tempo |
| Fehlertoleranz | Fehler lassen sich korrigieren |
| Individualisierbarkeit | ich kann es anpassen |
| Lernförderlichkeit | es hilft mir beim Lernen |

⚠️ **Typische Fallen**
- „Fehler 37“ als Meldung verletzt die **Selbstbeschreibungsfähigkeit**, nicht die Fehlertoleranz.
- \`BIS 3\` schließt die 3 ein. Den letzten Durchlauf nicht vergessen.
- Die Anzahl am falschen Ende lesen. Sie steht bei der Klasse, die gezählt wird.

**Merkhilfe:** **in**clude = immer **in**begriffen. **ex**tend = **Ex**tra.

**Frag dich ab**
1. Beim Bezahlen wird immer die Karte geprüft. include oder extend? → include
2. Auto erbt von Fahrzeug. Wohin zeigt der Pfeil? → auf Fahrzeug
3. Im Beispiel oben läuft die Schleife bis 4. Welche Summe? → 12 + 8 = 20

## 4.8 ER-Modell (Kurs 4.8)

Ein **ER-Modell** zeigt, welche Daten gespeichert werden und wie sie zusammenhängen. Rechteck = **Entität** (Ding), Oval = **Attribut** (Eigenschaft), Raute = **Beziehung**.

| Beziehung | Beispiel |
|---|---|
| **1:1** | Person und Personalausweis |
| **1:n** | ein Kunde, viele Bestellungen |
| **m:n** | viele Schüler, viele Kurse. Braucht eine **Zwischentabelle** |

- **Primärschlüssel:** macht jede Zeile eindeutig und ist nie leer. Im ER-Modell wird er unterstrichen.
- **Fremdschlüssel:** zeigt auf den Primärschlüssel einer anderen Tabelle. Bei 1:n steht er auf der n-Seite.

**So findest du die Beziehung:** Lies den Satz in beide Richtungen. Wie viele Bestellungen hat ein Kunde? Viele. Wie viele Kunden hat eine Bestellung? Genau einen. Also 1:n, das n steht bei der Bestellung.

**Min-Max:** (0,n) beim Kunden heißt, ein Kunde hat keine bis beliebig viele Bestellungen. (1,1) bei der Bestellung heißt, sie gehört zu genau einem Kunden.

⚠️ **Typische Falle:** Bei 1:n steht das n bei der Bestellung, bei Min-Max steht es beim Kunden.

**Frag dich ab**
1. Ein Trainer leitet viele Kurse, jeder Kurs hat einen Trainer. Welche Beziehung? → 1:n, das n steht beim Kurs
2. Wie bildet man eine m:n-Beziehung in Tabellen ab? → mit einer Zwischentabelle und zwei Fremdschlüsseln

## Nicht AP1: Normalformen, SQL und Ablaufpläne (Kurs 4.7 und 4.8)

Lernst du nur für die AP1, überspringe diesen Teil. **Struktogramm und Programmablaufplan** sind aus dem Prüfungskatalog gestrichen. **Normalformen und SQL** sind Stoff der AP2.

**Normalformen:** 1. = je Feld nur ein Wert. 2. = dazu hängt jedes Nichtschlüsselfeld vom **ganzen** Schlüssel ab. 3. = dazu hängt kein Nichtschlüsselfeld von einem anderen Nichtschlüsselfeld ab.

**SQL, feste Reihenfolge:** SELECT (Spalten) → FROM (Tabelle) → WHERE (Zeilen) → GROUP BY (Gruppen) → HAVING (Bedingung für Gruppen) → ORDER BY (Sortierung).

**Programmablaufplan:** Oval = Start und Ende, Parallelogramm = Eingabe und Ausgabe, Rechteck = Anweisung, Raute = Verzweigung. **Struktogramm:** dieselbe Logik als geschachtelte Kästen ohne Pfeile.

**Frag dich ab**
1. WHERE oder HAVING: Was filtert Gruppen? → HAVING
`,"../../../kurz/kurz_05.md":`# Kurzseite 05 – Qualitätssicherung

Vier Themen, je etwa 5 Minuten. Hier steht das Wichtigste. Ausführlich steht es in Kurs 05.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 5.1 Qualität, Normen und Zertifikat (Kurs 5.1)

**Qualität:** Das Ergebnis erfüllt die vereinbarten Anforderungen und die Erwartungen des Kunden. Qualität heißt nicht „teuer“ oder „technisch das Beste“.

| Begriff | Bedeutung |
|---|---|
| **QM** (Qualitätsmanagement) | alles, was der Betrieb für die Qualität tut: planen, umsetzen, prüfen, verbessern |
| **QMS** (Qualitätsmanagementsystem) | die feste Ordnung dahinter: Abläufe, Regeln, Zuständigkeiten |
| **QS** (Qualitätssicherung) | ein **Teil** des QM: prüfen, messen, dokumentieren |
| **KVP** (Kontinuierlicher Verbesserungsprozess, Kaizen) | viele kleine Verbesserungen, Vorschläge kommen von **allen** |

**Ziele:** Erwartungen der Kunden erfüllen, Fehler und Verschwendung verringern, Vertrauen aufbauen, ständig besser werden.

**Zwei Normen**

| | ISO 9000 | ISO 9001 |
|---|---|---|
| Inhalt | Grundlagen und Begriffe | Anforderungen an das QM-System |
| Zertifikat möglich? | nein | **ja** |

- Die ISO 9001 ist **freiwillig**, kein Gesetz. Sie gilt für alle Branchen.
- Sie prüft das **System**, nicht das einzelne Produkt. Sie verspricht keine Fehlerfreiheit.

**Weg zum Zertifikat:** QM-System einführen → internes Audit → externes Audit durch eine akkreditierte (amtlich zugelassene) Stelle → Zertifikat, in der Regel **3 Jahre** gültig → dazwischen in der Regel jährlich ein Überwachungsaudit → vor Ablauf Rezertifizierung.

**Nutzen:** Vertrauen bei Kunden, Vorteil gegenüber Mitbewerbern, manche Auftraggeber verlangen das Zertifikat.

⚠️ **Typische Fallen**
- QS und QM gleichsetzen. QS ist nur ein Teil des QM.
- Das Zertifikat für unbefristet halten.
- Die Zahl der Dokumente als Erfolg werten. Es zählen weniger Fehler und erreichte Ziele.

**Merkhilfe:** 900**0** = **null** Zertifikat. 900**1** = das **eine** mit Zertifikat.

**Frag dich ab**
1. Nenne einen Unterschied zwischen QM und QS. → QM ist das Ganze, QS ist der Teil, der prüft und dokumentiert.
2. Wie lange gilt ein Zertifikat nach ISO 9001? → in der Regel 3 Jahre, mit jährlicher Überwachung
3. Garantiert ISO 9001 fehlerfreie PCs? → Nein, sie stellt Anforderungen an das System, nicht an das Produkt.

## 5.1 Qualitätskosten und Zehnerregel (Kurs 5.1)

| Art | Wann | Beispiel |
|---|---|---|
| **Fehlerverhütung** | bevor etwas passiert | Techniker schulen, Checkliste **entwickeln** |
| **Prüfkosten** | beim Prüfen, vor der Übergabe | mit der Checkliste **prüfen**, internes Audit |
| **Interne Fehlerkosten** | Fehler im Haus entdeckt | PC vor der Übergabe neu aufsetzen |
| **Externe Fehlerkosten** | Fehler beim Kunden | Anfahrt, Gewährleistung, Vertragsstrafe, schlechter Ruf |

Die ersten beiden sind geplante Ausgaben. Die letzten beiden sind Schäden.

**Zehnerregel:** Mit jeder Phase, in der ein Fehler unentdeckt bleibt, wird er etwa **zehnmal** so teuer.

| Entdeckt in | Kosten |
|---|---|
| Planung | 1 € |
| Umsetzung | 10 € |
| interner Prüfung | 100 € |
| beim Kunden | 1.000 € |

Das ist eine Faustregel, keine genaue Rechnung. **Folgerung:** Vorbeugen ist billiger als Nachbessern.

⚠️ **Typische Falle:** Nacharbeit nach der Endkontrolle zu den Prüfkosten zählen. Der Fehler ist schon da und noch im Haus, also **interne Fehlerkosten**.

**Merkhilfe:** Frag nach dem **Zeitpunkt**, nicht nach dem Betrag.

**Frag dich ab**
1. Nach der Übergabe fährt ein Techniker noch einmal zum Kunden, weil ein Treiber fehlt. Welche Kostenart? → externe Fehlerkosten
2. Ein Fehler kostet in der Planung 5 €. Was kostet er nach der Zehnerregel beim Kunden? → drei Phasen später: 5 € × 10 × 10 × 10 = 5.000 €
3. Du schulst das Team, bevor das Projekt startet. Welche Kostenart? → Fehlerverhütung

## 5.1 Audit und Prüfen (Kurs 5.1)

**Audit:** Jemand Unabhängiges untersucht planmäßig, ob die Arbeit den Vorgaben entspricht (Norm, Richtlinie, Vertrag).

| | Internes Audit | Externes Audit |
|---|---|---|
| Wer prüft | eigene, geschulte Leute, **nie den eigenen Bereich** | Zertifizierungsstelle oder Kunde |
| Wozu | Schwachstellen selbst finden | nach außen belegen, dass alles passt |
| Ergebnis | Verbesserungen | Zertifikat oder Auflagen |

**Nach dem Audit:** Zu jeder Abweichung gehören eine **Maßnahme**, eine **zuständige Person** und ein **Termin**.

| | Verifizierung | Validierung |
|---|---|---|
| Frage | Haben wir es **richtig gebaut**? | Haben wir **das Richtige** gebaut? |
| Maßstab | Spezifikation (die festgelegten Vorgaben) | Zweck beim Kunden |

**Beispiel:** Der PC hat genau die bestellten 16 GB RAM: verifiziert. Das CAD-Programm der Anwenderin läuft damit aber nicht: Validierung gescheitert.

| | Vollprüfung | Stichprobe |
|---|---|---|
| Passt bei | wenigen Stücken, hohem Risiko | vielen gleichen Stücken |
| Beispiel | drei Server für eine Klinik | 50 gleiche Arbeitsplätze am Tag |

⚠️ **Typische Fallen**
- Bei gehäuften Fehlern nur mehr Stichproben ziehen. Suche die Ursache im Ablauf.
- Das interne Audit als Ersatz für das externe ansehen. Es bereitet darauf vor.

**Merkhilfe:** Veri**fi**zieren = passt zur Spezi**fi**kation. Validieren = taugt für den Zweck.

**Frag dich ab**
1. Darf die Leiterin des Supports ihren Support intern auditieren? → Nein, niemand prüft die eigene Arbeit.
2. Alles wie bestellt, aber der Kunde kann damit nicht arbeiten. Was ist gescheitert? → die Validierung
3. 200 gleiche Notebooks, der Ablauf ist stabil. Wie prüfst du? → mit einer Stichprobe

## 5.2 PDCA und Testprotokoll (Kurs 5.2)

**PDCA-Zyklus (Deming-Kreis):** vier Schritte, die immer wieder von vorn beginnen.

| Schritt | Tun | Beispiel: PCs einrichten |
|---|---|---|
| **P**lan | Ist-Zustand ansehen, messbares Ziel setzen, Maßnahme planen | 8 % fehlerhaft, Ziel höchstens 2 %, Checkliste geplant |
| **D**o | umsetzen, am besten erst im Kleinen | 20 PCs mit Checkliste einrichten |
| **C**heck | messen und mit dem Ziel vergleichen | 5 % fehlerhaft: besser, Ziel verfehlt |
| **A**ct | Folgen ziehen: Gutes wird Standard, den Rest nachbessern | Checkliste bleibt und wird ergänzt, neuer Zyklus |

**Vier Begriffe, passend zu PDCA** (vereinfachtes Lehrbuchmodell, so wird es in Aufgaben erwartet)

| Begriff | Kern | PDCA |
|---|---|---|
| **Qualitätsplanung** | Ziele und Ablauf festlegen | Plan |
| **Qualitätslenkung** | laufend steuern, bei Abweichung **sofort** eingreifen | Do |
| **Qualitätssicherung** | **planmäßig** prüfen und festhalten, zum Beispiel per Audit | Check |
| **Qualitätsverbesserung** | aus Befunden lernen | Act |

**Einen Ablauf festlegen:** schriftliche **Verfahrensanweisung**, eine verantwortliche Person, **Kennzahlen** mit Ziel.

**Ablauf zeichnen (BPMN):** dünner Kreis = Start, dicker Kreis = Ende, Rechteck mit runden Ecken = Aufgabe, Raute mit X = genau ein Weg, Raute mit Plus = alle Wege zugleich.

**Durchlaufzeit** = Bearbeitungszeit + Liegezeit. Senkung in % = entfallene Zeit ÷ **alte** Durchlaufzeit · 100.

**Schwachstellen:** Medienbruch, Doppelarbeit, Liegezeit.

**Testprotokoll: das gehört hinein**
- Datum, Prüfer, Unterschrift
- Arbeitsplatz: Raum, Nummer, Benutzer
- Testumgebung, zum Beispiel Betriebssystem und Version
- Prüfpunkte mit Ergebnis: Systemstart, Netzwerk, Anmeldung, Drucker, Programme, Virenschutz
- Bemerkungen und Abweichungen
- Gesamtergebnis: freigegeben ja oder nein

**Wozu?** Nachweis, dass geprüft wurde, Hilfe bei Reklamationen, Grundlage für Audits. Jeder geprüfte Arbeitsplatz bekommt ein **eigenes** Protokoll. Preise und Lizenzschlüssel gehören nicht hinein.

**Testfall:** Vorbedingung, Schritte, **Soll** (erwartet), **Ist** (tatsächlich).

| Lage | Folge |
|---|---|
| Ist = Soll | bestanden |
| Ist weicht ab | nicht bestanden: beheben und nachtesten, oder der Auftraggeber gibt die Änderung **schriftlich** frei |
| Vorbedingung fehlt | Lauf **ungültig**: herstellen, wiederholen, **beide** Läufe notieren |

⚠️ **Typische Fallen**
- Check und Act verwechseln. Messen ist Check, eine Maßnahme daraus ableiten ist Act.
- Act weglassen, wenn das Ziel erreicht ist. Dann wird die Maßnahme zum Standard.
- Das Soll nachträglich an das Ist anpassen.

**Merkhilfe:** PDCA ist eine Wendeltreppe: immer im Kreis, aber jedes Mal höher.

**Frag dich ab**
1. Du vergleichst die Fehlerquote mit dem Ziel. Welcher Schritt? → Check
2. Ein Druckertest scheitert, weil der Drucker aus war. „Bereit“ war Vorbedingung. Was trägst du ein? → ungültiger Lauf mit Datum und Grund, danach den Wiederholungslauf mit Ergebnis
3. Ein Backup schlägt fehl, du startest es sofort neu. Qualitätslenkung oder Qualitätssicherung? → Qualitätslenkung
`,"../../../kurz/kurz_06.md":`# Kurzseite 06 – IT-Sicherheit und Datenschutz

Neun Themen, je etwa 5 Minuten, am Ende ein Teil nur für die AP2. Hier steht das Wichtigste. Ausführlich steht es in Kurs 06.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 6.1 Schutzziele und Maßnahmen (Kurs 6.1)

| Schutzziel | Verletzt, wenn | Maßnahme |
|---|---|---|
| **Vertraulichkeit** (Confidentiality) | Unbefugte **lesen** | Verschlüsselung, Zugriffsrechte |
| **Integrität** (Integrity) | jemand unbefugt **ändert** | Hashwert, digitale Signatur |
| **Verfügbarkeit** (Availability) | Berechtigte **kommen nicht heran** | Backup, Ersatzgerät, Überwachung |

Oft daneben genannt: **Authentizität** (der Absender ist echt) und **Verbindlichkeit** (niemand kann sein Handeln abstreiten). Zu den drei CIA-Zielen gehören sie nicht.

**TOM: technische und organisatorische Maßnahmen (Art. 32 DSGVO).** Sie müssen zum Risiko passen.

| | Technisch | Organisatorisch |
|---|---|---|
| Wirkt durch | Gerät, Programm, Schloss | Regeln und Menschen |
| **Vorbeugend** (präventiv) | Firewall, Verschlüsselung | Schulung, Passwort-Richtlinie |
| **Danach** (reaktiv) | Backup zurückspielen | Notfallplan anwenden |

**Zwei Beauftragte**

| | IT-Sicherheitsbeauftragter | Datenschutzbeauftragter (DSB) |
|---|---|---|
| Schützt | alle Informationen des Betriebs | Daten von **Personen** |
| Pflicht? | meist freiwillig | in der Regel ab **20 Personen**, die ständig automatisiert Personendaten verarbeiten; bei heiklen Daten in großem Umfang auch darunter |

⚠️ **Typische Fallen**
- Beauftragte für verantwortlich halten. Sie beraten und überwachen, verantwortlich bleibt das Unternehmen.
- Richtlinie und Technik verwechseln: Die Passwort-**Richtlinie** ist organisatorisch, die automatische **Prüfung** der Länge ist technisch.

**Merkhilfe:** **CIA** = **C**onfidentiality, **I**ntegrity, **A**vailability.

**Frag dich ab**
1. Ransomware verschlüsselt den Dateiserver, niemand kommt mehr an die Dateien. Welches Ziel ist vor allem verletzt? → Verfügbarkeit
2. Jemand ändert heimlich eine Kontonummer. Welches Ziel? → Integrität
3. Ist eine Schulung technisch oder organisatorisch? → organisatorisch

## 6.1 Schadsoftware und Virenschutz (Kurs 6.1)

| Art | Kennzeichen |
|---|---|
| **Virus** | hängt an einer Datei, braucht jemanden, der sie öffnet |
| **Wurm** | verbreitet sich **von selbst** über das Netz |
| **Trojaner** | tarnt sich als nützliches Programm |
| **Ransomware** | verschlüsselt Daten und fordert Lösegeld |

| Erkennung | Wie | Schwäche |
|---|---|---|
| **Signatur** | Vergleich mit bekannten Mustern | übersieht Neues |
| **Heuristik** | verdächtige Merkmale im Code | Fehlalarme |
| **Verhalten** | beobachtet laufende Programme | reagiert erst, wenn das Programm schon läuft |

- **Echtzeitschutz** prüft jede Datei beim Zugriff. Der **geplante Scan** durchsucht regelmäßig alles.
- **Quarantäne:** Der Fund wird weggesperrt, nicht gleich gelöscht. So lässt sich ein Fehlalarm zurücknehmen.
- Signaturen müssen automatisch aktuell bleiben.

**Gerät befallen? So gehst du vor**
1. Vom Netz trennen: Kabel ziehen, WLAN aus.
2. Sofort melden.
3. **Nicht** neu starten und **nicht sofort** neu aufsetzen. Erst Spuren sichern.
4. Ursache beseitigen, dann aus einem sauberen Backup wiederherstellen.
5. Dokumentieren und daraus lernen.

⚠️ **Typische Fallen**
- Lösegeld zahlen. Niemand garantiert, dass die Daten zurückkommen.
- Virenschutz für ausreichend halten. Updates, Backup und Schulung braucht es trotzdem.

**Merkhilfe:** Der **W**urm **w**andert allein. Der Virus fährt per Datei mit.

**Frag dich ab**
1. Welches Verfahren findet nur bekannte Schadsoftware? → die Signaturerkennung
2. Auf einem PC werden plötzlich massenhaft Dateien umbenannt. Was tust du zuerst? → vom Netz trennen und melden
3. Warum Quarantäne statt Löschen? → Ein Fehlalarm lässt sich rückgängig machen.

## 6.1 Angriffe auf Menschen (Kurs 6.1)

**Social Engineering:** Der Angreifer umgeht die Technik und bringt einen Menschen dazu, etwas preiszugeben oder zu tun. Er nutzt Autorität, Zeitdruck, Vertrauen, Hilfsbereitschaft und Neugier.

| Angriff | Daran erkennst du ihn |
|---|---|
| **Phishing** | gefälschte Mail an **viele**, unpersönlich |
| **Spear-Phishing** | **gezielt** an eine Person, mit echten Einzelheiten |
| **CEO-Fraud** | angeblicher Chef will eine sofortige Überweisung, „streng vertraulich“ |
| **Pretexting** | erfundene Rolle, zum Beispiel „Ich bin vom IT-Support“ |
| **Baiting** | Köder, zum Beispiel ein USB-Stick auf dem Parkplatz |
| **Shoulder Surfing** | jemand schaut dir beim Tippen zu |
| **Tailgating** | jemand schlüpft hinter dir durch die Tür |

**Smishing** kommt per SMS, **Vishing** per Telefon.

**Phishing-Mail: fünf Merkmale**
1. Absenderadresse weicht leicht ab
2. Zeitdruck oder Drohung
3. Link führt woandershin, als der Text sagt (Maus darüberhalten, nicht klicken); verdächtiger Anhang
4. unpersönliche Anrede
5. Sprachfehler

Eine fehlerfreie Mail mit richtiger Adresse ist kein Beweis für Echtheit. Absender lassen sich fälschen.

**Richtig reagieren:** nicht klicken, nicht antworten → über einen **bekannten** Kontaktweg nachfragen, nicht über die Nummer aus der Mail → der IT melden. Schon geklickt oder Passwort eingegeben: **sofort melden und Passwort ändern**.

**Im Betrieb hilft:** Schulung, Phishing-Übungen ohne Bloßstellen, vier Augen bei Zahlungen, Rückrufregel, Besucherausweise, aufgeräumter Schreibtisch (Clean Desk), Blickschutzfilter.

⚠️ **Typische Fallen**
- Eine Firewall als wichtigsten Schutz nennen. Am wichtigsten sind Schulung und klare Regeln.
- Die Mail nur löschen. Dann bleiben die Kollegen ungewarnt.

**Merkhilfe:** Phishing = Netz auswerfen. **Spear** = Speer, ein Ziel.

**Frag dich ab**
1. Die Mail nennt deinen Namen und dein laufendes Projekt. Welcher Angriff? → Spear-Phishing
2. Was schützt besonders gegen CEO-Fraud? → vier Augen bei Zahlungen und Rückruf unter bekannter Nummer
3. Nenne drei Merkmale einer Phishing-Mail. → zum Beispiel falsche Absenderadresse, Zeitdruck, unpersönliche Anrede

## 6.1 Datenschutz: Daten, Grundsätze, Rechte (Kurs 6.1)

**Personenbezogen** ist alles, was zu einem bestimmbaren **Menschen** gehört: Name, Adresse, Kfz-Kennzeichen, IP-Adresse. Reine Firmendaten zählen nicht dazu.

**Besonders geschützt (Art. 9 DSGVO):** zum Beispiel Gesundheit, Religion, Gewerkschaft, Biometrie zur Erkennung. Grundsätzlich verboten, außer eine Ausnahme erlaubt es.

| Wichtige Grundsätze (Art. 5) | Kurz gesagt |
|---|---|
| **Rechtmäßigkeit** | Es gibt eine Rechtsgrundlage, zum Beispiel Vertrag, Gesetz, Einwilligung oder berechtigtes Interesse |
| **Zweckbindung** | nur für den genannten Zweck |
| **Datenminimierung** | nur so viel wie nötig |
| **Speicherbegrenzung** | löschen, wenn der Zweck entfällt und keine Aufbewahrungspflicht besteht |

**Einwilligung:** freiwillig, für einen bestimmten Zweck, informiert, eindeutig. Ein vorangekreuztes Kästchen reicht nicht. Sie ist **jederzeit widerrufbar**, der Widerruf gilt für die Zukunft. Der Betrieb muss sie nachweisen können und darf einen Vertrag nicht von einer unnötigen Einwilligung abhängig machen (Kopplungsverbot).

**Rechte der Betroffenen**

| Recht | Inhalt |
|---|---|
| **Auskunft** | Welche Daten, wozu, woher, an wen, wie lange? Antwort binnen **eines Monats** |
| **Berichtigung** | Falsches korrigieren |
| **Löschung** | „Recht auf Vergessenwerden“ |
| **Einschränkung** | speichern ja, nutzen nein |
| **Übertragbarkeit** | eigene Daten in maschinenlesbarem Format mitnehmen |
| **Widerspruch** | zum Beispiel gegen Direktwerbung |

| | Anonymisiert | Pseudonymisiert |
|---|---|---|
| Rückweg zur Person | nein | ja, mit getrennt gelagertem Schlüssel |
| Gilt die DSGVO? | nein | **ja** |
| Beispiel | „5 Kunden kauften X“ | Kundennummer statt Name |

**Geltung:** Die DSGVO gilt direkt in der ganzen EU, das BDSG ergänzt sie. Sie gilt auch für Anbieter von außerhalb, wenn sie Menschen in der EU Waren oder Dienste anbieten oder ihr Verhalten beobachten.

⚠️ **Typische Fallen**
- Rechnungen auf Wunsch sofort löschen. Die gesetzliche Aufbewahrung geht vor.
- Die Einwilligung für die einzige Rechtsgrundlage halten.

**Merkhilfe:** **Pseudo**nym = Künstlername. Jemand weiß, wer dahintersteckt.

**Frag dich ab**
1. Eine Liste enthält Kundennummern statt Namen, die Zuordnung gibt es noch. Gilt die DSGVO? → Ja, das ist nur pseudonymisiert.
2. Ein Newsletter-Formular verlangt das Geburtsdatum ohne Grund. Welcher Grundsatz ist verletzt? → Datenminimierung
3. Wie schnell musst du auf eine Auskunft antworten? → binnen eines Monats, in schwierigen Fällen verlängerbar

## 6.1 Datenpanne und Dienstleister (Kurs 6.1)

**Beispiel:** Ein unverschlüsseltes Notebook mit Kundendaten ist weg.

| Wem melden | Wann |
|---|---|
| **Aufsichtsbehörde** (Art. 33) | unverzüglich, möglichst binnen **72 Stunden ab Bekanntwerden**. Entfällt nur, wenn ein Risiko unwahrscheinlich ist |
| **Betroffenen** (Art. 34) | unverzüglich, wenn das Risiko für sie **hoch** ist |

**Ablauf:** intern melden → eindämmen → Risiko bewerten → Behörde → bei hohem Risiko Betroffene → dokumentieren. **Jede** Panne wird dokumentiert, auch eine ohne Meldepflicht.

**Verschlüsselung hilft:** Auf einem voll verschlüsselten Gerät sind die Daten nicht lesbar, solange der Schlüssel sicher ist. Dann entfällt oft die Meldung. Ein Anmeldepasswort allein genügt nicht, denn die Festplatte lässt sich ausbauen.

**Auftragsverarbeitung (Art. 28):** Verarbeitet ein Dienstleister Personendaten für dich (Cloud, Newsletter), brauchst du einen **AVV** (Auftragsverarbeitungsvertrag). Verantwortlich bleibt der **Auftraggeber**.

**Drittland** = außerhalb von EU und EWR. Dann braucht es **zusätzlich** einen Angemessenheitsbeschluss der EU-Kommission oder Garantien wie **Standardvertragsklauseln**. Bei den USA gilt der Beschluss nur für Anbieter mit Zertifikat nach dem EU-US Data Privacy Framework.

**DSFA (Datenschutz-Folgenabschätzung, Art. 35):** Pflicht **vor** dem Start, wenn eine Verarbeitung voraussichtlich ein hohes Risiko bringt, zum Beispiel umfangreiche Videoüberwachung.

⚠️ **Typische Fallen**
- Die 72 Stunden ab dem Verlust zählen. Sie laufen ab dem **Bekanntwerden**.
- Einen Vertrag über Geheimhaltung oder Servicezeiten (SLA) für einen AVV halten.
- Einen US-Anbieter für generell verboten halten. Er ist möglich, aber nie ohne Prüfung.

**Merkhilfe:** 72 Stunden = **drei Tage**, auch am Wochenende.

**Frag dich ab**
1. Das Notebook verschwand am Freitag, bemerkt wurde es am Montag um 9 Uhr. Bis wann melden? → unverzüglich, möglichst bis Donnerstag, 9 Uhr
2. Eine Firma lässt ihren Newsletter von einem Dienstleister verschicken. Welcher Vertrag? → ein AVV
3. Ein Notebook mit Kundendaten ist weg. Unter welcher Bedingung musst du die Kunden informieren? → wenn das Risiko für sie hoch ist

## 6.2 und 6.3 Schutzbedarf, IT-Grundschutz und Risiko (Kurs 6.2 und 6.3)

**Schutzbedarf:** Wie schlimm wäre der Schaden? Bewertet wird **jedes Schutzziel einzeln**, mit Begründung.

| Stufe | Schaden |
|---|---|
| **normal** | überschaubar |
| **hoch** | beträchtlich |
| **sehr hoch** | bedroht die Existenz |

**Vom Programm zum Server**

| Regel | Bedeutung | Beispiel |
|---|---|---|
| **Maximumprinzip** | der höchste Wert zählt | normal, hoch, normal → Server: **hoch** |
| **Kumulationseffekt** | viele kleine Schäden ergeben einen großen | 30 Anwendungen „normal“ → Server womöglich **hoch** |
| **Verteilungseffekt** | mehrere Systeme teilen die Last | zwei gespiegelte Server → bei der Verfügbarkeit je Server weniger |

**Reihenfolge im IT-Grundschutz des BSI** (Bundesamt für Sicherheit in der Informationstechnik)
1. **Strukturanalyse:** Was haben wir?
2. **Schutzbedarfsfeststellung:** Wie wichtig ist es?
3. **Modellierung:** Welche Bausteine passen? Beispiel: SYS.2.1 für den Büro-PC.
4. **Grundschutz-Check:** Was ist erfüllt, was fehlt?
5. Bei erhöhtem Bedarf: **Risikoanalyse**
6. Fehlendes umsetzen

**Bausteine** gibt es für Abläufe (zum Beispiel CON für Datensicherung) und für Technik (zum Beispiel APP für Programme, SYS für Rechner, NET für Netze, INF für Räume). Jeder stellt **Basis-** und **Standard-Anforderungen**, dazu welche für **erhöhten Schutzbedarf**.

**ISMS:** das Managementsystem für Informationssicherheit. Ein dauerhafter Prozess nach PDCA, Norm **ISO/IEC 27001**. Es ist keine Software.

> **Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe**

**Beispiel:** 5 % im Jahr × 40.000 € = **2.000 € pro Jahr**.

| | geringer Schaden | hoher Schaden |
|---|---|---|
| **oft** | vermindern | sofort behandeln |
| **selten** | akzeptieren | vermeiden oder übertragen |

| Strategie | Beispiel |
|---|---|
| **Vermeiden** | den alten Dienst abschalten |
| **Vermindern** | Updates, Schulung, Filter |
| **Übertragen** | Versicherung |
| **Akzeptieren** | bewusst tragen und dokumentieren |

⚠️ **Typische Fallen**
- Beim Schutzbedarf die Wahrscheinlichkeit einrechnen. Sie gehört erst zur Risikoanalyse.
- Mit den Maßnahmen beginnen. Zuerst kommt die Bestandsaufnahme.

**Merkhilfe:** Was habe ich? Wie wichtig? Welcher Baustein? Was fehlt?

**Frag dich ab**
1. Auf einem Server laufen Kantinenplan (normal) und Personalakten (hoch). Schutzbedarf? → hoch, Maximumprinzip
2. Ein Ausfall kostet 15.000 € und kommt mit 20 % im Jahr. Risiko? → 0,2 × 15.000 € = 3.000 € pro Jahr
3. Ihr schließt eine Versicherung gegen Brand ab. Welche Strategie? → übertragen

## 6.4 Datensicherung (Kurs 6.4)

| Verfahren | Sichert | Zum Zurückholen nötig |
|---|---|---|
| **Voll** | alles | nur diese eine |
| **Differenziell** | alles seit der letzten **Voll**sicherung, wächst täglich | Voll + **letzte** differenzielle |
| **Inkrementell** | alles seit der letzten Sicherung **egal welcher Art** | Voll + **alle** inkrementellen seitdem, in richtiger Reihenfolge |

**Beispiel:** Jeden Sonntag Vollsicherung mit 200 GB, Montag bis Freitag ändern sich täglich andere 20 GB. Der Bestand bleibt gleich groß.

| | Differenziell | Inkrementell |
|---|---|---|
| Mo bis Fr | 20 + 40 + 60 + 80 + 100 = 300 GB | 5 × 20 = 100 GB |
| Belegt mit Vollsicherung | **500 GB** | **300 GB** |
| Zurückholen nach Freitag | 2 Sicherungen: 200 + 100 = 300 GB | 6 Sicherungen: 200 + 5 × 20 = 300 GB |

Also: Differenziell ist schneller zurückgeholt, inkrementell spart Platz.

**Mit Aufbewahrung:** Speicher je Woche × Zahl der Wochen. Inkrementell vier Wochen lang: 4 × 300 GB = 1.200 GB = 1,2 TB.

**3-2-1-Regel:** **3** Kopien (Original und zwei Sicherungen), **2** Medienarten, **1** außer Haus. Was das Haus verlässt, wird verschlüsselt.

| Begriff | Frage | Bestimmt |
|---|---|---|
| **RPO** | Wie viele Daten dürfen höchstens fehlen? | wie oft gesichert wird |
| **RTO** | Wie lange darf der Ausfall höchstens dauern? | wie schnell alles zurück sein muss |

**Generationen:** **Sohn** täglich, **Vater** wöchentlich, **Großvater** monatlich. So kommst du auch an ältere Stände.

- **Offline-Kopie:** Eine Sicherung ist vom Netz getrennt. Ransomware verschlüsselt sonst auch den Netzwerkspeicher (NAS).
- **Rücksicherung testen:** regelmäßig und mit Protokoll. Sonst merkst du Fehler erst im Ernstfall.
- **Snapshot:** schneller Zwischenstand auf **demselben** System. Er ersetzt kein Backup.

⚠️ **Typische Fallen**
- Die differenzielle Sicherung jeden Tag gleich groß rechnen. Sie wächst.
- Belegten Speicher und die Menge zum Zurückholen verwechseln. Lies genau, wonach gefragt ist.
- Mit einer Sicherung pro Nacht ein RPO von einer Stunde versprechen.

**Merkhilfe:** R**P**O: **P**oint = bis zu welchem Punkt sind die Daten weg? R**T**O: **T**ime = wie lange Stillstand?

**Frag dich ab**
1. Vollsicherung am Sonntag, dann inkrementell. Ausfall am Donnerstag vor der Sicherung. Was brauchst du? → Voll, Montag, Dienstag, Mittwoch
2. Dasselbe differenziell? → Voll und Mittwoch
3. Höchstens zwei Stunden Daten dürfen fehlen. Welcher Wert ist das und was folgt daraus? → RPO 2 Stunden, also mindestens alle zwei Stunden sichern

## 6.4 Anmelden, Rechte und Passwörter (Kurs 6.1 und 6.4)

| Kontrolle | Wohin | Beispiel |
|---|---|---|
| **Zutritt** | ins Gebäude, in den Raum | Ausweiskarte, Schlüssel |
| **Zugang** | ins System | Passwort, Fingerabdruck |
| **Zugriff** | auf die Daten | Rechte am Ordner |

**Authentifizierung:** Wer bist du? **Autorisierung:** Was darfst du?

| Faktor | Beispiel |
|---|---|
| **Wissen** | Passwort, PIN |
| **Besitz** | Smartphone, Chipkarte, Token |
| **Biometrie** | Fingerabdruck, Gesicht |

**2FA** heißt: zwei **verschiedene** Faktoren. Passwort + PIN ist keine 2FA, denn beides ist Wissen.

**Gute Passwörter**
- mindestens 12 Zeichen, Länge geht vor Sonderzeichen
- für jeden Dienst ein eigenes, am besten mit **Passwort-Manager**
- wechseln nur bei Anlass, nicht nach Kalender
- im System nur **gehasht mit Salt** gespeichert (Prüfwert statt Passwort, dazu ein Zufallswert je Benutzer), mit einem langsamen Verfahren wie bcrypt oder Argon2
- **Passkey** als Ersatz: kein Passwort nötig, schützt vor Phishing

**Rechte**
- **Least Privilege:** so viele Rechte wie nötig, so wenige wie möglich.
- **RBAC:** Rechte hängen an der Rolle („Buchhaltung“), nicht an der Person.
- **Netzfreigabe und NTFS** (Rechte im Windows-Dateisystem): Über das Netz gilt das jeweils **strengere** Recht.

⚠️ **Typische Falle:** Du kannst dich anmelden, aber einen Ordner nicht öffnen. Das ist die Kontrolle des **Zugriffs**, nicht des Zugangs.

**Merkhilfe:** Zu**tritt** = eintreten. Zu**gang** = ins System gehen. Zu**griff** = nach Daten greifen.

**Frag dich ab**
1. Karte für den Serverraum: Zutritt, Zugang oder Zugriff? → Zutritt
2. Passwort und Code aus der App auf dem Smartphone. Ist das 2FA? → Ja, Wissen und Besitz.
3. Die Freigabe erlaubt „Ändern“, NTFS nur „Lesen“. Was gilt über das Netz? → Lesen

## 6.4 Verschlüsseln, Härten, Personal Firewall (Kurs 6.4)

| | Symmetrisch | Asymmetrisch |
|---|---|---|
| Schlüssel | **ein** gemeinsamer | **Paar**: öffentlich und privat |
| Tempo | schnell | langsam |
| Beispiel | AES | RSA |
| Problem | Wie kommt der Schlüssel sicher zum anderen? | für große Datenmengen zu langsam |

**Hybrid** verbindet beides, zum Beispiel TLS, die Verschlüsselung hinter HTTPS: asymmetrisch, um den Server zu prüfen und den Schlüssel zu vereinbaren, symmetrisch für die Daten.

| Ziel | Absender nimmt | Empfänger nimmt |
|---|---|---|
| **Verschlüsseln** | **öffentlichen** Schlüssel des Empfängers | eigenen privaten |
| **Signieren** | eigenen **privaten** Schlüssel | öffentlichen Schlüssel des Absenders |

- **Hashwert:** Fingerabdruck einer Datei, nicht umkehrbar. Kleine Änderung, völlig anderer Wert. Zeigt Veränderungen.
- **Digitale Signatur:** Der Absender bildet den Hashwert und signiert ihn mit seinem privaten Schlüssel. Der Empfänger prüft mit dem öffentlichen und vergleicht. Das belegt Absender und Unverändertheit. Sie macht den Inhalt **nicht geheim**.
- **Zertifikat:** Eine Zertifizierungsstelle (CA) bestätigt, wem ein öffentlicher Schlüssel gehört.

| Unsicher | Sicherer Ersatz |
|---|---|
| Telnet | **SSH** (Port 22) |
| HTTP | **HTTPS** (Port 443) |
| FTP | **SFTP** oder FTPS |
| POP3, IMAP | **POP3S** (995), **IMAPS** (993) |

**Härten** heißt: das System auf das Nötige verkleinern. Unnötige Dienste und Ports aus, Updates einspielen, Standardpasswörter ersetzen, wenige Rechte, Protokolle auswerten.

**Security by Design:** Sicherheit von der ersten Planung an. **Security by Default:** sicher voreingestellt ab Werk. Beim Datenschutz heißt das Paar **Privacy by Design** und **Privacy by Default** (Art. 25 DSGVO).

**Personal Firewall:** läuft auf dem einzelnen PC und kennt die **Programme**. Ein Programm vom Internet aussperren: **ausgehende** Regel, Programm wählen, **blockieren**. Ab Werk sperrt die Windows-Firewall eingehende Verbindungen und erlaubt ausgehende. Grundsatz **Deny by default:** erst alles verbieten, dann nur Nötiges erlauben. Bei der Windows-Firewall geht Blockieren vor Zulassen.

⚠️ **Typische Fallen**
- Mit dem eigenen privaten Schlüssel „verschlüsseln“, damit nur der Empfänger liest. Dafür nimmst du **seinen öffentlichen**.
- Den privaten Schlüssel verschicken. Er bleibt immer bei dir.
- Ein selbstsigniertes Zertifikat auf einer öffentlichen Webseite nutzen. Browser warnen davor.

**Merkhilfe:** Der öffentliche Schlüssel ist ein Briefkasten: Jeder wirft ein, nur du öffnest.

**Frag dich ab**
1. Anna schickt Ben eine geheime Datei, asymmetrisch. Welcher Schlüssel? → Bens öffentlicher
2. Du willst prüfen, ob ein Download unverändert ist. Womit? → Hashwert mit dem des Herstellers vergleichen oder seine Signatur prüfen
3. Ein neuer Router hat ab Werk den Fernzugriff ausgeschaltet. Design oder Default? → Security by Default

## Nur AP2: RAID, Netzwerk-Firewall, DMZ, IDS und IPS (Kurs 6.4)

Lernst du nur für die AP1, überspringe diesen Teil.

| RAID | Prinzip | Mindestens | Nutzbar bei n gleichen Platten | Ausfälle sicher |
|---|---|---|---|---|
| **0** | verteilt | 2 | alle n | 0 |
| **1** | gespiegelt | 2 | eine Platte | 1 (bei zwei Platten) |
| **5** | verteilt mit Parität | 3 | n − 1 | 1 |
| **6** | doppelte Parität | 4 | n − 2 | 2 |
| **10** | Spiegelpaare, darüber verteilt | 4 | die Hälfte | 1, mit Glück mehr |

**Beispiel:** 4 Platten zu 2 TB. RAID 5: 3 × 2 = **6 TB**. RAID 6: 2 × 2 = **4 TB**. RAID 10: 8 ÷ 2 = **4 TB**.

**RAID ist kein Backup.** Gelöschtes und Verschlüsseltes ist sofort auf allen Platten weg. Eine **Hot Spare** ist eine Ersatzplatte, die von selbst einspringt.

| Netzwerk-Firewall | Prüft |
|---|---|
| **Paketfilter** | jedes Paket einzeln: Adresse und Port |
| **Stateful Inspection** | dazu, ob das Paket zu einer erlaubten Verbindung gehört |
| **Proxy-Firewall** | den Inhalt bis zur Anwendung |

Nummerierte Regeln gelten **von oben nach unten**, die erste passende entscheidet. Ganz unten steht „alles verbieten“.

**DMZ:** eigenes Netz zwischen Internet und LAN für Server, die von außen erreichbar sein müssen (Web, Mail). Interne Datenbanken gehören nicht hinein. Vom Internet ins LAN ist alles gesperrt.

| | IDS | IPS |
|---|---|---|
| Tut | erkennt und **meldet** | erkennt und **blockiert** |
| Sitzt | neben dem Datenstrom, bekommt eine Kopie | **im** Datenstrom |
| Fehlalarm | stört den Betrieb nicht | kann Erlaubtes sperren |

**Merkhilfe:** I**D**S = **D**etektiv. I**P**S = **P**olizist, greift ein.

**Frag dich ab**
1. 5 Platten zu 4 TB im RAID 5. Nutzbar? → 4 × 4 TB = 16 TB
2. Wohin gehört der öffentliche Webserver? → in die DMZ
3. Was ist gefährlicher: ein Fehlalarm oder ein übersehener Angriff? → der übersehene Angriff (False Negative: Angriff nicht erkannt)
`,"../../../kurz/kurz_07.md":`# Kurzseite 07 – Leistungserbringung und Auftragsabschluss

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
`,"../../../kurz/kurz_08.md":`# Kurzseite 08 – Wirtschafts- und Sozialkunde

⚠️ **Nur AP2:** Alles auf dieser Seite gehört zur Abschlussprüfung Teil 2. Lernst du nur für die AP1, überspringe sie.

Zehn Themen, je etwa 5 Minuten. Hier steht das Wichtigste. Ausführlich steht es in Kurs 08.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 8.1 Ausbildungsvertrag und Berufsschule (Kurs 8.1)

| Wer | Aufgabe im dualen System |
|---|---|
| **Betrieb** | Praxis nach der Ausbildungsordnung (vom Bund) |
| **Berufsschule** | Theorie nach dem Rahmenlehrplan (von den Ländern) |
| **Kammer** | überwacht, berät, trägt den Vertrag ein, bildet die Prüfungsausschüsse |

**Ausbildungsvertrag**
- Wesentlicher Inhalt in **Textform** (Papier oder elektronisch), spätestens **vor Beginn** der Ausbildung
- Bei Minderjährigen stimmen die gesetzlichen Vertreter zu
- Die Kammer trägt ihn in ihr Verzeichnis ein. Der Eintrag gehört zu den Voraussetzungen für die Prüfung.
- Hinein gehören unter anderem: Beruf, Beginn und Dauer, tägliche Ausbildungszeit, Probezeit, Vergütung, Urlaub, Kündigung

**Probezeit:** mindestens **1**, höchstens **4 Monate**

**Berufsschule und Prüfung**
- Der Betrieb stellt bezahlt frei. Pausen und nötige Wege zum Betrieb zählen mit.
- Ein Tag mit **mehr als 5** Unterrichtsstunden (je mindestens 45 Minuten) zählt **einmal pro Woche** wie ein ganzer durchschnittlicher Ausbildungstag.
- Frei ist auch der **Arbeitstag direkt vor** der schriftlichen Abschlussprüfung, in jedem Alter.

Beispiel: 40-Stunden-Woche, 8 h am Tag
1. Montag, 6 Unterrichtsstunden: zählt 8 h
2. Dienstag, 4 h Unterricht mit Pausen und 1 h Weg: zählt 5 h
3. Im Betrieb bleiben: 40 h − 8 h − 5 h = **27 h**

**Gestreckte Prüfung:** AP1 zählt **20 %**, AP2 zählt **80 %**.

⚠️ **Typische Fallen**
- Sechs Monate Probezeit. Das gilt für normale Arbeitsverträge, nicht für die Ausbildung.
- „Die Kammer genehmigt den Ausbildungsplan.“ Nein, sie überwacht und berät.
- Zwei Lerntage vor der Prüfung für gesetzlich halten. Gesetzlich ist es **ein** freier Arbeitstag.

**Merkhilfe:** **Ausbildungsvertrag** = **Text**form. **Kündigung** = **Schrift**form.

**Frag dich ab**
1. Darf der Ausbildungsvertrag als PDF per E-Mail kommen? → Ja, Textform genügt.
2. Wie lange darf die Probezeit höchstens dauern? → vier Monate
3. Wo wird der Vertrag eingetragen? → im Verzeichnis der Kammer

## 8.2 Rechte und Pflichten (Kurs 8.2)

| Auszubildende | Betrieb |
|---|---|
| sich bemühen zu lernen, Berufsschule besuchen | planmäßig ausbilden |
| Weisungen im Rahmen der Ausbildung befolgen | nur Aufgaben geben, die der Ausbildung dienen |
| Berichtsheft **führen** | Zeit dafür geben und es **durchsehen** |
| Geräte pfleglich behandeln | Ausbildungsmittel kostenlos stellen |
| Geschäftsgeheimnisse wahren | angemessen vergüten (nicht unter der gesetzlichen Mindestvergütung), mindestens jährlich mehr |
| | freistellen, am Ende ein Zeugnis geben |

**Berichtsheft:** Es gehört zu den Voraussetzungen für die Zulassung zur Prüfung.

**Nicht erlaubt:** private Einkäufe für den Ausbilder, private Kundenaufträge, dauernd berufsfremde Arbeit.

**An wen wendest du dich?** Ausbilder → Jugend- und Auszubildendenvertretung (JAV) oder Betriebsrat → Ausbildungsberatung der Kammer

**Überstunden:** nur ausnahmsweise. Sie werden **besonders vergütet** oder durch **Freizeit** ausgeglichen. Einen festen Zuschlag nennt das Gesetz nicht.

⚠️ **Typische Falle:** **Ausbildender** und **Ausbilder** verwechseln. Der Ausbildende ist der Betrieb als Vertragspartner. Der Ausbilder ist die Person, die dich anleitet.

**Merkhilfe:** Der Ausbil**der** ist **der**, der neben dir steht.

**Frag dich ab**
1. Eine Auszubildende im IT-Systemhaus soll jede Woche Pakete ausfahren. Erlaubt? → Nein, das dient nicht dem Ausbildungszweck.
2. Wer sieht das Berichtsheft durch? → der Ausbildende oder der Ausbilder
3. Du arbeitest zwei Stunden länger. Was steht dir zu? → besondere Vergütung oder Freizeit

## 8.3 Arbeitsschutz, Arbeitszeit, Urlaub (Kurs 8.3)

**Arbeitsschutz:** Verantwortlich ist der **Arbeitgeber**. Er beurteilt Gefahren, stellt Schutzausrüstung kostenlos und unterweist. **Beschäftigte** halten sich an die Regeln, benutzen die Ausrüstung und melden Gefahren sofort.

**Unterweisung:** vor Beginn der Arbeit, danach Erwachsene mindestens **jährlich**, Jugendliche mindestens **halbjährlich**.

| | Erwachsene | Jugendliche unter 18 |
|---|---|---|
| Pro Tag | 8 h, bis 10 h mit Ausgleich | 8 h, höchstens 8,5 h mit Ausgleich |
| Pro Woche | 48 h (Mo–Sa) im Durchschnitt | 40 h an 5 Tagen |
| Pause | über 6 h: 30 min, über 9 h: 45 min | über 4,5 h: 30 min, über 6 h: 60 min |
| Zwischen zwei Arbeitstagen | **11 h** | **12 h** |
| Nacht | erlaubt mit Regeln | nur 6 bis 20 Uhr, wenige Ausnahmen |

**Jugendliche:** ärztliche Untersuchung **vor** Beginn, eine zweite nach einem Jahr.

**Mindesturlaub im Jahr**

| Wer | Werktage |
|---|---|
| Erwachsene | 24 |
| zu Jahresbeginn unter 18 | 25 |
| zu Jahresbeginn unter 17 | 27 |
| zu Jahresbeginn unter 16 | 30 |

**Umrechnen:** Werktage × Arbeitstage je Woche ÷ 6. Beispiel: 24 × 5 ÷ 6 = **20 Arbeitstage** bei einer Fünf-Tage-Woche.

⚠️ **Typische Fallen**
- Werktage (Montag bis Samstag) und Arbeitstage verwechseln.
- 8 Stunden Ruhezeit nennen. Es sind 11.
- Beim Urlaub das Alter von heute nehmen. Es zählt das Alter **zu Beginn des Kalenderjahres**.

**Merkhilfe:** Ruhezeit: **11** für Große, **12** für Junge.

**Frag dich ab**
1. Eine Erwachsene arbeitet 7 Stunden. Wie lang muss die Pause sein? → mindestens 30 Minuten
2. Wie viele Urlaubstage sind 24 Werktage bei einer Vier-Tage-Woche? → 24 × 4 ÷ 6 = 16
3. Darf ein 17-jähriger Azubi im Systemhaus bis 22 Uhr arbeiten? → Nein, nur bis 20 Uhr.

## 8.4 Kündigung (Kurs 8.4)

**In der Ausbildung**

| Wann | Wer | Wie |
|---|---|---|
| In der Probezeit | beide | jederzeit, ohne Frist, ohne Grund |
| Danach, wichtiger Grund | beide | ohne Frist, Grund angeben |
| Danach, Beruf aufgeben oder wechseln | **nur Auszubildende** | **4 Wochen** Frist, Grund angeben |

**Im Arbeitsverhältnis**
- Grundfrist: **4 Wochen** zum **15.** oder zum **Monatsende**, für beide Seiten
- Vereinbarte Probezeit (höchstens 6 Monate): **2 Wochen**
- Längere Fristen gelten nach dem Gesetz nur für den **Arbeitgeber**, jeweils zum Monatsende:

| Betriebszugehörigkeit | Frist |
|---|---|
| ab 2 Jahren | 1 Monat |
| ab 5 Jahren | 2 Monate |
| ab 8 Jahren | 3 Monate |
| ab 10 Jahren | 4 Monate |
| ab 12 Jahren | 5 Monate |
| ab 15 Jahren | 6 Monate |
| ab 20 Jahren | 7 Monate |

**Ende ohne Kündigung:** Die Ausbildung endet mit Ablauf der Ausbildungszeit, bei früherem Bestehen mit der Bekanntgabe des Ergebnisses. Wer nicht besteht, kann eine Verlängerung bis zur nächsten Wiederholungsprüfung verlangen, höchstens um ein Jahr.

**Fristlos:** nur bei **wichtigem Grund** und nur innerhalb von **2 Wochen**, nachdem man davon erfahren hat.

**Form:** immer **schriftlich mit eigenhändiger Unterschrift**. Mündlich, E-Mail und Messenger sind unwirksam.

**Abmahnung:** Sie nennt den Verstoß genau und warnt vor der Kündigung. Vor einer Kündigung wegen Fehlverhaltens ist sie in der Regel nötig. Bei schwersten Verstößen wie Diebstahl kann sie entfallen.

**Kündigungsschutzgesetz:** gilt bei mehr als 6 Monaten im Betrieb und mehr als 10 Arbeitnehmern. Drei anerkannte Gründe: **personenbedingt**, **verhaltensbedingt**, **betriebsbedingt**. Klage binnen **3 Wochen** nach Zugang.

**Azubi will gegen die Kündigung klagen:** zuerst den **Schlichtungsausschuss** der Kammer anrufen, falls es einen gibt. Gibt es keinen: Klage binnen **3 Wochen** nach Zugang.

**Besonderer Schutz** gilt unter anderem für Schwangere, Schwerbehinderte, Mitglieder des Betriebsrats und Beschäftigte in Elternzeit.

⚠️ **Typische Fallen**
- 4 Wochen mit einem Monat gleichsetzen. 4 Wochen sind 28 Tage.
- „Der Betrieb muss sparen“ als wichtigen Grund in der Ausbildung ansehen. Das reicht nicht.
- Eine feste Zahl von Abmahnungen nennen. Es gibt keine.

**Merkhilfe:** Kündigung braucht **Tinte**.

**Frag dich ab**
1. Der Chef kündigt nach einem Diebstahl per E-Mail. Wirksam? → Nein, es fehlt die Schriftform.
2. Eine Angestellte ist 12 Jahre im Betrieb und will gehen. Welche gesetzliche Frist hat sie? → 4 Wochen zum 15. oder zum Monatsende
3. Ein Azubi will nach der Probezeit den Beruf wechseln. Wie kündigt er? → schriftlich, mit Grund, mit 4 Wochen Frist

## 8.5 Betriebsrat und JAV (Kurs 8.5)

**JAV** heißt Jugend- und Auszubildendenvertretung.

| | Betriebsrat | JAV |
|---|---|---|
| Möglich ab | 5 ständigen Wahlberechtigten, 3 davon wählbar | 5 Beschäftigten unter 18 oder Auszubildenden, **und** es gibt einen Betriebsrat |
| Vertritt | alle Arbeitnehmer außer leitenden Angestellten | Junge und Auszubildende |
| Amtszeit | **4 Jahre** | **2 Jahre** |
| Eigene Mitbestimmung | ja | **nein**, sie geht über den Betriebsrat |

Beide werden **gewählt**, keiner ist Pflicht. Für Auszubildende gibt es bei der JAV **keine Altersgrenze** mehr.

**Wie stark ist das Recht des Betriebsrats?**

| Stufe | Thema | Folge |
|---|---|---|
| **Mitbestimmung** (§ 87 BetrVG) | Lage der Arbeitszeit, Pausen, vorübergehende Überstunden, technische Überwachung | ohne Einigung unwirksam; im Streit entscheidet die **Einigungsstelle** (beide Seiten mit neutralem Vorsitz) |
| **Zustimmung** (§ 99 BetrVG) | Einstellung, Versetzung (über 20 Wahlberechtigte) | Ablehnung nur aus gesetzlichen Gründen |
| **Anhörung** (§ 102 BetrVG) | **jede** Kündigung | ohne Anhörung unwirksam, aber kein Veto |
| **Information und Beratung** | wirtschaftliche Lage, Schließung | der Arbeitgeber entscheidet; einen **Sozialplan** (Ausgleich der Nachteile) kann der Betriebsrat in der Regel erzwingen |

⚠️ **Typische Fallen**
- Den Betriebsrat Tarifverträge schließen lassen. Er schließt **Betriebsvereinbarungen**.
- Die JAV vom Betriebsrat ernennen lassen. Die Jungen wählen sie selbst.

**Merkhilfe:** **B**etriebsrat = **B**etriebsvereinbarung. Die JAV ist **halb** so lang im Amt.

**Frag dich ab**
1. Der Chef kürzt per Aushang die Pausen, ohne den Betriebsrat zu fragen. Wirksam? → Nein, Pausen unterliegen der Mitbestimmung.
2. Zehn Auszubildende, kein Betriebsrat. Kann eine JAV gewählt werden? → Nein, sie setzt einen Betriebsrat voraus.
3. Kann der Betriebsrat eine Kündigung verbieten? → Nein, er muss aber vorher angehört werden.

## 8.6 Tarifvertrag (Kurs 8.6)

**Tarifautonomie:** Gewerkschaften und Arbeitgeber regeln Löhne und Arbeitsbedingungen selbst, ohne den Staat (Art. 9 Abs. 3 GG).

| Art | Vertragspartner der Gewerkschaft | Gilt für |
|---|---|---|
| **Flächentarif** | Arbeitgeberverband | tarifgebundene Betriebe einer Branche und Region |
| **Haustarif** | ein einzelner Arbeitgeber | nur dieses Unternehmen |

**Manteltarif:** Arbeitszeit, Urlaub, Fristen. **Entgelttarif:** Lohn und Gehalt.

**Gilt der Tarif? Prüfe in dieser Reihenfolge:**
1. **Bindung:** Ist der Betrieb im Verband (oder hat er einen Haustarif) **und** die Person in der Gewerkschaft? Oder ist der Tarif **allgemeinverbindlich**? Oder verweist der Arbeitsvertrag darauf?
2. **Günstigkeit:** Was ist für die Person besser? Das gilt. Schlechter geht nur, wenn der Tarifvertrag es selbst erlaubt.

Beispiel: beide gebunden, Tarif 30 Urlaubstage, Vertrag 26 Tage → **30 Tage**. Stünden 32 im Vertrag, gälten 32.

**Friedenspflicht:** Solange der Tarifvertrag läuft, darf niemand um seine Inhalte streiken oder aussperren.

⚠️ **Typische Fallen**
- Denken, der Tarif gilt automatisch für die ganze Branche.
- Nur den Betrieb prüfen. Ist die Person nicht in der Gewerkschaft, wirkt der Tarif nicht von selbst.

**Merkhilfe:** Erst **Bindung**, dann **Günstigkeit**: B vor G.

**Frag dich ab**
1. Wer verhandelt Tarifverträge, Betriebsrat oder Gewerkschaft? → die Gewerkschaft
2. Der Betrieb ist nicht im Verband, der Tarif nicht allgemeinverbindlich, der Arbeitsvertrag verweist nicht darauf. Was gilt? → der Einzelvertrag, mindestens das Gesetz
3. Darf während der Laufzeit für mehr Lohn gestreikt werden, wenn der Tarif den Lohn regelt? → Nein, es gilt Friedenspflicht.

## 8.7 Kaufmann, Firma, Handelsregister (Kurs 8.7)

| Kaufmann | Wodurch | Eintragung wirkt |
|---|---|---|
| **Istkaufmann** | das Gewerbe braucht einen kaufmännischen Betrieb | **deklaratorisch**: stellt nur fest |
| **Kannkaufmann** | Kleingewerbe, freiwillig eingetragen | **konstitutiv**: macht ihn erst dazu |
| **Formkaufmann** | Rechtsform, zum Beispiel GmbH oder AG | Gesellschaft entsteht damit |

Ob ein kaufmännischer Betrieb nötig ist, zeigt das **Gesamtbild** (Umsatz, Personal, Lager, Buchführung). Feste Grenzen nennt das HGB nicht.

**Firma = der Name**, unter dem ein Kaufmann seine Geschäfte betreibt. Nicht das Unternehmen und nicht das Gebäude.

| Firmenart | Beispiel |
|---|---|
| **Personenfirma** | Hilde Brandt e.K. |
| **Sachfirma** | Kieler Netzwerktechnik GmbH |
| **Fantasiefirma** | Lumavio GmbH |
| **Mischfirma** | Brandt Systemhaus GmbH |

**Grundsätze:** **Wahrheit** (nicht täuschen), **Klarheit** (als Name geeignet), **Beständigkeit** (darf bei neuem Inhaber bleiben), **Ausschließlichkeit** (anders als die Firmen am Ort). Der Zusatz der Rechtsform ist **Pflicht**.

**Abkürzungen:** e.K. = eingetragener Kaufmann, OHG = offene Handelsgesellschaft, KG = Kommanditgesellschaft, UG = Unternehmergesellschaft

**Handelsregister** beim Amtsgericht, jeder darf es einsehen:

| Abteilung | Wer |
|---|---|
| **HRA** | e.K., OHG, KG, auch GmbH & Co. KG |
| **HRB** | GmbH, UG, AG |

⚠️ **Typische Fallen**
- OHG und KG als Formkaufmann einordnen. Das sind sie nicht.
- Glauben, „e.K.“ schütze das Privatvermögen. Der Kaufmann haftet mit allem.

**Merkhilfe:** **K**onstitutiv beim **K**annkaufmann.

**Frag dich ab**
1. Ein kleiner IT-Service ohne Personal lässt sich eintragen. Was ist er jetzt? → Kannkaufmann
2. Im Auszug steht HRB. Was für eine Gesellschaft ist es? → eine Kapitalgesellschaft
3. Darf eine GmbH sich „AG“ nennen? → Nein, das verstößt gegen die Firmenwahrheit.

## 8.8 Rechtsformen (Kurs 8.8)

| Form | Gründer | Mindestkapital | Haftung | Leitung |
|---|---|---|---|---|
| **e.K.** | 1 | keines | mit allem, auch privat | Inhaber |
| **OHG** | ab 2 | keines | **alle** mit allem | Gesellschafter |
| **KG** | ab 2 | keines | Komplementär mit allem, Kommanditist bis zur Hafteinlage | Komplementär |
| **GmbH** | ab 1 | 25.000 € Stammkapital | nur Gesellschaftsvermögen | Geschäftsführer |
| **UG** | ab 1 | ab 1 € | nur Gesellschaftsvermögen | Geschäftsführer |
| **AG** | ab 1 | 50.000 € Grundkapital | nur Gesellschaftsvermögen | Vorstand |

**Kommanditist:** Er haftet nur, soweit er die eingetragene Hafteinlage noch nicht eingezahlt oder wieder zurückbekommen hat. Beispiel: 20.000 € eingetragen, 15.000 € eingezahlt → noch **5.000 €**. Er führt keine Geschäfte, darf aber den Jahresabschluss prüfen.

**GmbH:** Vertrag beim **Notar**, sie entsteht mit der Eintragung. Bei der Anmeldung müssen mindestens **12.500 €** eingezahlt sein.

**UG (haftungsbeschränkt):** kleine Form der GmbH. Nur Bargeld, keine Sachwerte. Jedes Jahr kommen **25 %** des Jahresüberschusses (nach Abzug eines Verlusts aus dem Vorjahr) in die Rücklage, bis das Stammkapital auf 25.000 € **erhöht** ist. Beispiel ohne Vorjahresverlust: 12.000 € × 25 % = **3.000 €**.

**AG:** **Vorstand** leitet, **Aufsichtsrat** überwacht, **Hauptversammlung** der Aktionäre beschließt. Neue Aktien bringen Eigenkapital: keine Zinsen, keine Tilgung, aber neue Mitbesitzer.

**Welche Form passt?**

| | Haftung auch privat | Haftung beschränkt |
|---|---|---|
| eine Person | e.K. | GmbH oder UG |
| mehrere | OHG oder GbR (Gesellschaft bürgerlichen Rechts) | GmbH oder UG |

⚠️ **Typische Fallen**
- Stammkapital (GmbH) und Grundkapital (AG) vertauschen.
- 12.500 € für das Mindestkapital halten. Es bleibt bei 25.000 €.
- „Wer allein gründet, haftet privat.“ Nicht bei der Ein-Personen-GmbH.

**Merkhilfe:** **Kompl**ementär haftet **kompl**ett.

**Frag dich ab**
1. Allein gründen, 4.000 € Kapital, Haftung beschränkt. Welche Form? → UG (haftungsbeschränkt)
2. Wer überwacht den Vorstand einer AG? → der Aufsichtsrat
3. Eine OHG schuldet 30.000 €. Die Gläubigerin verlangt alles von einem Gesellschafter. Darf sie das? → Ja, jeder haftet für die ganze Summe.

## 8.9 Führen und Organisieren (Kurs 8.9)

| Führungsstil | Merkmal | Passt bei |
|---|---|---|
| **Autoritär** | Chef entscheidet allein, schnell | Krise |
| **Kooperativ** | Team wird einbezogen, motiviert, braucht Zeit | erfahrenem Team |
| **Laissez-faire** | kaum Führung | Teams, die sich selbst organisieren |
| **Situativ** | je nach Person und Lage | in der Praxis meist am besten |

**Können und Wollen (Will-Skill-Raster)**

| Können | Wollen | So führst du |
|---|---|---|
| niedrig | niedrig | eng anweisen und kontrollieren |
| niedrig | hoch | qualifizieren, anleiten |
| hoch | niedrig | motivieren, Ziele vereinbaren |
| hoch | hoch | delegieren |

**Verhaltensgitter (Blake und Mouton):** erste Zahl = Aufgabe, zweite Zahl = Mensch. **9,9** Team-Stil (Ideal), **9,1** Befehl und Gehorsam, **1,9** nur gutes Klima, **1,1** Dienst nach Vorschrift.

| Technik | Kern |
|---|---|
| **MbO** (Management by Objectives) | Ziele vereinbaren |
| **MbE** (Management by Exception) | nur bei Abweichung eingreifen |
| **MbD** (Management by Delegation) | Aufgabe, Befugnis und Verantwortung übertragen |

**Aufgabenanalyse nach Kosiol, fünf Merkmale:** Verrichtung, Objekt, Rang, Phase, Zweckbeziehung. Danach folgt die Synthese zu Stellen.

⚠️ **Typische Fallen**
- Den kooperativen Stil für den schnellsten halten. Beteiligung kostet Zeit.
- Bei fehlender Lust mehr kontrollieren. Erst klären: Fehlt Können oder Wollen?

**Merkhilfe:** **O**bjectives = **O**rientierung an Zielen. **E**xception = **E**ingriff im Ausnahmefall.

**Frag dich ab**
1. Eine neue Kollegin will viel, kann aber noch wenig. Wie führst du? → qualifizieren und anleiten
2. Der Chef greift nur ein, wenn das Budget um mehr als 10 % überschritten wird. Welche Technik? → Management by Exception
3. Ist der Marktpreis ein Merkmal nach Kosiol? → Nein.

## 8.9 Vom Angebot zum Vertrag (Kurs 8.9)

| Schritt | Bindet? |
|---|---|
| **Anfrage** des Kunden | nein |
| Katalog, Schaufenster, Webshop-Anzeige | nein, nur Aufforderung zum Angebot |
| **Angebot** (Antrag) an eine bestimmte Person, vollständig | **ja** |
| **Annahme**, rechtzeitig und unverändert | Vertrag ist geschlossen |

**Wie lange gilt ein Angebot?**

| Fall | Dauer |
|---|---|
| im Gespräch oder am Telefon | nur sofort |
| per Brief | etwa eine Woche (Faustwert), E-Mail kürzer |
| mit Frist | bis zum Ablauf der Frist |

**Freizeichnungsklauseln** heben die Bindung auf:
- „Freibleibend“: das ganze Angebot ist unverbindlich
- „Preis freibleibend“: nur der Preis
- „Solange der Vorrat reicht“: nur die Menge

**Keine** Freizeichnung: „frei Haus“, „2 % Skonto“, „zahlbar in 30 Tagen“.

⚠️ **Typische Fallen**
- Zu spät oder mit Änderung annehmen. Das ist ein **neues Angebot**, noch kein Vertrag.
- Bei „freibleibend“ die Bestellung für die Annahme halten. Sie ist dann erst der **Antrag**.

**Merkhilfe:** Vertrag = **zwei Ja** zum selben Inhalt.

**Frag dich ab**
1. Ein Kunde fragt nach dem Preis für 20 Notebooks. Muss er kaufen? → Nein, eine Anfrage bindet nicht.
2. Angebot: 20 Stück zu 800 €. Antwort: „Ja, aber zu 750 €.“ Gibt es einen Vertrag? → Nein, das ist ein neues Angebot.
3. Das Angebot gilt bis zum 15., die Zusage kommt am 17. an. Was ist sie? → ein neues Angebot, der Anbieter darf es annehmen
`,"../../../kurz/kurz_99_formeln.md":`# Formelsammlung mit durchgerechneten Beispielen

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

\`\`\`
Tag  1  2  3  4  5  6  7  8  9 10 11 12 13 14
A    ■  ■  ■
B             ■  ■  ■  ■
C             ■  ■
D                         ■  ■  ■  ■  ■
E                   ■  ■  ■
F                                        ■  ■
\`\`\`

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
`,"../../../kurz/kurz_99_pruefungstag.md":`# Prüfungstag – Aufgabenwörter, Zeitplan, Ablauf

Diese Seite hilft dir, dein Wissen in Punkte zu verwandeln. Sie gilt für die AP1 „Einrichten eines IT-gestützten Arbeitsplatzes“: **90 Minuten, 4 Aufgaben mit je 20 bis 30 Punkten, zusammen 100 Punkte.**

**Bestehen:** Teil 1 musst du nicht einzeln bestehen. Er zählt zu 20 % im Gesamtergebnis, und das muss mindestens ausreichend sein. Für Teil 2 gelten eigene Bedingungen: Er muss insgesamt und in mindestens drei Bereichen ausreichend sein, kein Bereich darf ungenügend sein.

## 1. Aufgabenwörter: Was wird verlangt?

Das Verb in der Aufgabe sagt dir, wie ausführlich du antworten sollst. Unterstreiche es zuerst, dann die verlangte Anzahl („**zwei** Vorteile“).

| Aufgabenwort | Was du schreibst | So lang |
|---|---|---|
| **Nennen**, angeben | Nur die Sache, ohne Begründung | Stichwort |
| **Beschreiben** | Wie etwas aussieht oder abläuft, geordnet, ohne Begründung | ganze Sätze |
| **Erläutern**, erklären | Den Zusammenhang in eigenen Worten: Was ist es, und wie oder warum wirkt es? Ein Schlagwort reicht nicht. | etwa zwei Sätze je verlangtem Vorteil, Grund oder Beispiel |
| **Begründen** | Eine Aussage und dazu das „weil“, passend zum Fall | ein bis zwei Sätze je Grund |
| **Vergleichen**, unterscheiden | Beide Seiten am selben Merkmal, zum Beispiel beide beim Preis: Was ist gleich, was ist anders? | Tabelle oder Satzpaare |
| **Beurteilen**, bewerten | Dafür und dagegen abwägen, dann ein klares Urteil | mehrere Sätze mit Schluss |
| **Empfehlen**, entscheiden | Eine Wahl treffen und mit Angaben aus dem Text stützen | Wahl und Grund |
| **Berechnen**, ermitteln | Rechenweg, Ergebnis und Einheit | alle Schritte |
| **Zuordnen**, ordnen, ergänzen | Nur das Verlangte eintragen | kein Satz |

### Ein Thema, sechs Aufgabenwörter

Thema: Im Arbeitsplatzrechner wird die Festplatte (HDD) durch eine SSD ersetzt.

- **Nennen Sie zwei Vorteile der SSD.** „Kürzere Zugriffszeit, stoßfest.“
- **Beschreiben Sie den Aufbau einer SSD.** „Eine SSD speichert Daten in Flash-Speicherbausteinen. Ein Controller verwaltet sie. Bewegliche Teile gibt es nicht.“
- **Erläutern Sie einen Vorteil der SSD.** „Die SSD hat keine beweglichen Teile. Sie muss keinen Lesekopf bewegen und greift deshalb viel schneller auf Daten zu.“
- **Begründen Sie, warum sich eine SSD für das Notebook im Außendienst eignet.** „Das Notebook wird oft bewegt. Die SSD ist besser geeignet, weil Stöße ihr kaum schaden, denn sie hat keine beweglichen Teile.“
- **Vergleichen Sie SSD und HDD bei Geschwindigkeit und Preis.** „Geschwindigkeit: Die SSD ist schneller, die HDD langsamer. Preis je Gigabyte: Die SSD ist teurer, die HDD günstiger.“
- **Berechnen Sie die Übertragungszeit für 6 GB bei 100 Mbit/s (1 GB = 10⁹ Byte).** „6 × 10⁹ Byte × 8 = 48 × 10⁹ bit. 48 × 10⁹ bit ÷ (100 × 10⁶ bit/s) = 480 s = 8 min.“

⚠️ **Typische Fallen**
- Bei „erläutern“ nur ein Schlagwort schreiben. Das ist eine Antwort auf „nennen“.
- Bei „nennen“ halbe Seiten schreiben. Das kostet Zeit und bringt keinen Punkt mehr.
- Mehr nennen als verlangt. Üblich ist: Bei „zwei Vorteile“ zählen nur die **ersten zwei**. Schreibe deine sichersten Antworten zuerst.
- Bei „vergleichen“ nur eine Seite beschreiben.
- Das Beispiel im Text übersehen. Steht dort „Außendienst“, gehört der Außendienst in die Begründung.

**Merkhilfe:** Nennen = **was**. Beschreiben = **wie sieht es aus**. Erläutern = **wie hängt es zusammen**. Begründen = **weil**.

## 2. Zeitplan für 90 Minuten

Rechne mit **0,8 Minuten je Punkt**. Dann bleiben 10 Minuten zum Lesen und Prüfen.

| Abschnitt | Zeit | Was du tust |
|---|---|---|
| Überblick | 5 min | Alle vier Aufgaben überfliegen, Punkte ansehen, mit der leichtesten beginnen |
| Bearbeiten | 80 min | 100 Punkte × 0,8 min |
| Kontrolle | 5 min | Lücken, Einheiten und verlangte Anzahl prüfen |

| Punkte der Aufgabe | Zeit |
|---|---|
| 20 | 16 min |
| 25 | 20 min |
| 30 | 24 min |

- Schreibe dir zu jeder Aufgabe die Uhrzeit auf, zu der du fertig sein willst.
- Hängst du fest: Platz lassen, markieren, weitergehen. Eine Teilaufgabe mit 4 Punkten darf nicht 15 Minuten kosten.
- Die Punkte zeigen den Umfang: 4 Punkte bei „zwei Gründe“ heißt meist 2 Punkte je Grund.

## 3. So holst du Teilpunkte

1. **Rechenweg immer aufschreiben:** Formel, Zahlen einsetzen, Zwischenwert, Ergebnis mit Einheit. Auch bei falschem Ergebnis kann der Weg Punkte bringen.
2. **Nicht an einem Zwischenwert hängen bleiben:** Fehlt er dir und die Zeit ist knapp, nimm einen glaubwürdigen Wert, schreibe „Annahme“ dazu und rechne weiter. Prüfer sollen einen Fehler möglichst nur einmal abziehen. Einen festen Anspruch darauf hast du nicht.
3. **Ergebnis abschätzen:** 6 GB in 0,48 Sekunden bei 100 Mbit/s? Das kann nicht sein, vermutlich ist eine Vorsilbe falsch (richtig: 480 s). Rechnest du mit einem offensichtlich unmöglichen Wert weiter, kann es auch bei den folgenden Schritten Abzug geben.
4. **Eigene Worte sind erlaubt.** Auch eine andere richtige und gut begründete Lösung bekommt Punkte. Fragt die Aufgabe nach dem Fachbegriff, brauchst du den Begriff.
5. **Rechtschreibung** kostet in der Regel keine Punkte, solange klar ist, was du meinst. Unklare Sätze gehen zu deinen Lasten.
6. **Nichts leer lassen.** Eine leere Stelle bringt sicher keinen Punkt.

## 4. Ablauf

**Eine Woche vorher**
- Einladung der IHK ganz lesen: Ort, Raum, Beginn, erlaubte Hilfsmittel, was du mitbringen musst. **Es gilt immer, was dort steht.** Diese Seite ersetzt sie nicht.
- Taschenrechner prüfen: Ist dieses Modell laut Einladung erlaubt? Sind die Batterien voll?
- Mindestens eine Prüfungssimulation am Stück machen, mit Uhr.

**Am Abend vorher**
- Tasche packen: Einladung, Ausweis, zwei Kugelschreiber (nicht radierbar), erlaubter Taschenrechner, Uhr ohne Funk, Getränk.
- Weg und Abfahrtszeit festlegen, mit Reserve. Nur noch den Spickzettel durchlesen, nichts Neues lernen.

**Am Morgen**
- So losfahren, dass du etwa 30 Minuten vor Beginn da bist.
- Handy und Smartwatch ausschalten und so weglegen, wie es die Aufsicht sagt. Den Spickzettel nicht mit in den Raum nehmen.

**Bei Krankheit oder Verspätung**
- Sofort die IHK anrufen (Nummer steht in der Einladung) und den Betrieb informieren. Frage, welchen Nachweis du bis wann brauchst. Ein Beispiel: Die IHK Köln verlangt die Meldung spätestens am Prüfungstag und ein Attest binnen drei Tagen. Deine IHK kann es anders regeln.
- Kommst du zu spät, rechne nicht mit Verlängerung: Die IHK Köln zum Beispiel gibt keine.
- Bist du schon vor Beginn krank, kläre das **vor** der Prüfung und nicht erst nach einem schlechten Ergebnis.

**In der Prüfung**
1. Prüfe, ob alle Seiten da sind, und trage deine Angaben ein.
2. Lies den Ausgangstext zuerst. Er gilt für mehrere Aufgaben.
3. Unterstreiche Aufgabenwort, Anzahl und Einheit.
4. Schreibe lesbar und mit der Nummer der Teilaufgabe. Streiche deutlich durch, was nicht gelten soll.
5. Ist etwas unklar, frage die Aufsicht. Zum Inhalt darf sie dir meist nichts sagen. Dann schreibe deine Annahme dazu.

## 5. Kontrolle in den letzten 5 Minuten

- [ ] Jede Teilaufgabe hat eine Antwort.
- [ ] Die verlangte Anzahl stimmt.
- [ ] Jedes Rechenergebnis hat eine Einheit und ist richtig gerundet.
- [ ] Bit und Byte sind nicht verwechselt.
- [ ] Bei „erläutern“ und „begründen“ stehen ganze Sätze.

## Quellen

- Dauer, Zahl der Aufgaben und Punkte: IHK-Prüfungskatalog Fachinformatiker/-in Systemintegration, 2. Auflage 2024.
- Gewicht von Teil 1 und Bestehen: [§ 24 FIAusbV](https://www.gesetze-im-internet.de/fiausbv/__24.html).
- Nennen, beschreiben, erläutern, erklären, vergleichen, beurteilen, berechnen: DIHK-Bildungs-GmbH, [Schnellübersicht Operatoren](https://www.dihk-bildungs-gmbh.de/resource/blob/176624/5a7122eb41a759a2bd412d995aa4461f/schnelluebersicht-data.pdf). Die übrigen Aufgabenwörter sind nach dem üblichen Sprachgebrauch erklärt.
- Nur die ersten Nennungen zählen: AkA, [Hinweise für Teilnehmer, Winter 2026/27](https://www.ihk-aka.de/fileadmin/AkA/Hinweise/hinweise_ap.pdf). Sie sind für kaufmännische Berufe geschrieben.
- Teilpunkte, Folgefehler, andere Lösungswege: IHK, [Leitlinien zur Korrektur, 2022](https://ihk.de/blueprint/servlet/resource/blob/6370510/2c5993564d1e6a95ef4db76e52d578a2/03-2-leitlinien-zur-korrektur-19-05-2022neu2-data.pdf). Eigene Korrekturregeln nur für die AP1 haben wir nicht gefunden. Dass die allgemeinen Regeln auch dort gelten, ist angenommen.
- Rechtschreibung: IHK Neubrandenburg, [Prüferkongress 2023](https://www.neubrandenburg.ihk.de/fileadmin/user_upload/Aus_und_Weiterbildung/Ausbildung/Pr%C3%A4sentation_Pr%C3%BCferkongress_2023_Eiling.pdf).
- Krankheit und Verspätung: IHK Köln, [Hinweise für die Teilnehmer an Abschlussprüfungen](https://www.ihk.de/koeln/hauptnavigation/ausbildung/pruefungen/hinweise-fuer-die-teilnehmer-an-abschlusspruefungen--5235944). Das ist die Regel einer einzelnen IHK.
- Zeitplan und Ablauf sind sonst Empfehlungen, keine Regeln der IHK.
`}));export{c as n,l as t};