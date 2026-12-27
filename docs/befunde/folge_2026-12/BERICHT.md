# Folgeplan nach v2.15.0: Abschlussbericht (K3, 27.12.2026)

**Ergebnis:** Alle Pakete sind fertig, der volle Prüflauf auf dem Endstand ist grün. Nichts ist live, alles liegt auf dem Zweig `folge/2026-12`. Es fehlt dein Ja zum Livegang, Vorschlag Version **2.16.0**.
In 300 zufällig gezogenen Fragen war **keine Lösung falsch**. Die größte bekannte Schwäche: Offene Antworten werden oft zu streng vorbewertet.

## 1. Was du entscheiden musst
| Nr. | Frage | Empfehlung |
|---|---|---|
| 1 | Als 2.16.0 live stellen? | Ja, in einem Schritt |
| 2 | Offene Antworten: Bei 127 geprüften Fragen bekommen nur 46 % der richtigen Antworten sofort volle Punkte vorgeschlagen. Du kannst jeden Punkt selbst anhaken. | Nach dem Livegang als eigenes Paket: zuerst die Punktelisten, die mehr verlangen als die Frage (`funde/O1.md` und `O2.md`, je Abschnitt 4) |
| 3 | M06-119 (Schutzbedarf): Die App erkennt nicht, welche Stufe zu welchem Ziel gehört. | Auswahltabelle statt Freitext, mit Paket 2 |
| 4 | M03-620: Die Frage verlangt eine Begründung, die keinen Punkt bringt. | Dritten Punkt ergänzen |
| 5 | Stufen: Zwei Löser fanden M04-106, M06-543, FALL-03a, M06-107, M03-843 und M08-613 leichter als eingestuft. | Die ersten vier auf 2, die beiden anderen auf 3 |

Kleinere Punkte mit Empfehlung stehen in `offen.md`, keiner davon hält den Livegang auf.

## 2. Was sich für Lerner ändert
**Prüfungssimulation**
- Vorgeschlagene Punkte zählen vorläufig mit, bis du sie bestätigst. Leere offene Aufgaben zählen sofort 0.
- Falsch angekreuzt gibt einen Minuspunkt innerhalb der Aufgabe, nie unter 0. Bei der Kreuztabelle gilt das je Zeile.
- Wer falsch startet und richtig weiterrechnet, verliert nur den ersten Punkt. Das steht dann auch da.
- Schreibtischtests kommen jetzt vor, in jeder Prüfung mit 40 Fragen ein oder zwei. ER-Modell und Subnetting kommen häufiger.
- Nach der Abgabe: Zeit je Aufgabe, drei Themen zum Nacharbeiten. Die letzte Prüfung bleibt in der Statistik.
- Eine abgelaufene Prüfung lässt sich noch auswerten.

**Üben**
- 15 Fallaufgaben einzeln üben, mit Stern, Notiz und Melden.
- „Wie sicher bist du?“ als Versuch, ab Werk aus.
- Bei Fragen mit zwei Schritten erscheint Schritt 2 erst nach Schritt 1.

**Inhalt**
- 18 neue Fragen: ER-Modell, Prozessanalyse, Monitore, Rollout, Datentypen, QR-Code, Webseite, zwei leichte zu Subnetting.
- 148 vorhandene Fragen und 6 Teile von Fallaufgaben haben sich geändert, keine Frage ist weggefallen. Mitgezählt sind reine Ergänzungen für Folgefehler.
- Das ER-Modell ist wieder AP1-Stoff. SQL und Normalformen bleiben Teil 2.

**Datenschutz:** Die Gerätekennung in Meldungen und Absturzberichten wird nach 1 Tag gelöscht. Der Hinweis in der App sagt das.

## 3. Wie geprüft wurde
| Prüfung | Ergebnis |
|---|---|
| Voller `check.sh` mit `CI=true` auf dem Endstand | grün, 5712 Tests |
| Echter Browser: `rauch.js`, `axe.js` | grün, 156 Ansichten ohne Verstoß |
| Semgrep | 80 Regeln, 0 Funde |
| Bewertung alt gegen neu, 1.765 Aufgaben | jede Abweichung gehört zu einem Entscheid |
| Ganze Prüfungen durchgespielt (Übungsprüfung 1 bis 3 und frei, PC und Handy-Breite) | Punkte je Frage gleich dem Rechenkern |
| 300 Zufallsfragen, stärkstes Modell | 0 falsche Lösungen, 24 Mängel (20 in der Bewertung), behoben bis auf M04-212, M06-751 und einen Teil von M06-016 (Grund in `offen.md`); 36 von 36 eingebauten Fehlern gefunden |
| Lösungen als Programm ausgeführt (Schreibtischtests, SQL, Linux, IP) | keine falsche Lösung |
| Lernstand v2.15.0 und neu, in beide Richtungen | kein Verlust, auch bei fast vollem Speicher |
| Mutationstest (Stand K4) | 93,50 %, Schwelle 91; für den Endstand nicht neu gemessen |

0 falsche in 300 heißt nicht null im ganzen Bestand: Bis zu 18 von 1.765 wären damit noch vereinbar.

## 4. Zuletzt behoben (K3)
| Fund | Vorher | Jetzt |
|---|---|---|
| Klick auf „trifft zu“ in der Auswertung | 1,1 bis 1,7 s Stillstand | unter 40 ms (Messgrenze) |
| Rechenweg `5.000 Mbit/s = 5 Gbit/s · 60 s = 300 Gbit` | galt als Rechenfehler | wird zum Bestätigen vorgeschlagen |
| „Geraten“ nach dem Ausschalten der Abfrage | zählte unsichtbar weiter | zählt nicht mehr |
| Zeit läuft in einem zweiten Tab ab | Ergebnis ohne Hinweis nicht gespeichert | Hinweis, und die Prüfung lässt sich danach auswerten |
| Ein Test war zufällig rot | suchte das Wort „Rückseite“ auch in Fragen | prüft die Anzeige der App; wird rot, wenn sie etwas verrät |

Ein frischer Leser fand in diesen Änderungen eine Verschlechterung beim Rechenweg und drei kleine Lücken beim zweiten Tab. Sie sind behoben, danach wurde neu gemessen.

## 5. Nicht gemessen
- Echtes iPhone, echtes Safari, echte Auslieferung über Cloudflare.
- In WebKit (Technik hinter Safari) meldet die App manchmal „in einem anderen Tab offen“, obwohl es derselbe ist. Ein Druck auf „Hier weiterarbeiten“ hilft. Das war in v2.15.0 schon so.
- Windows-Befehle wurden nur gegen Anleitungen geprüft, nicht ausgeführt. Einige Paragrafen sind nicht im Wortlaut gelesen (`offen.md`).
- Ob GitHub die CodeQL-Meldungen schließt, zeigt erst der Lauf dort. Die Meldung zu `falsch_probe.js` bleibt vermutlich stehen, der Code vertauscht dort mit Absicht nur ein Zeichen: auf GitHub als „Absicht“ schließen.

## 6. Für die Leitung
- **Zusammenführen:** `main` steht auf `b89cfee7`, dort zweigt der Folgezweig ab. Probe mit `git merge-tree`: kein Konflikt. Keine neue Datenbank-Migration.
- **Erledigt in `aufgaben.json`:**
  - A149 (ER-Modell): entschieden, seit I13 AP1.
  - A170 (Mutationstest): 93,50 %. Die Meldung auf GitHub schließt der Nutzer oder die Leitung mit seinem OK.
  - A171 (Probe-Sammlung): fünf Fälle gebaut (W3), bei fünf bleibt es laut Entscheid.
  - A174 (dieser Plan): nach dem Livegang.
- **Offene Update-PRs:** Der Inhalt von 135, 136, 137, 151 und 155 ist übernommen. Offen sind auf GitHub noch 136, 137, 151 und 155, nach dem Livegang schließen.
- **`vite`** bleibt auf 8.3.7, die neuere Fassung macht den Einstieg der App deutlich größer.
- Drei Skill-Texte warten auf die nächste Plugin-Version (`funde/W2.md`).
- `BUILD_LOG.md` und die Übergabe in Issue #3 hat kein Lauf geschrieben.
- CHANGELOG-Text: `CHANGELOG_ENTWURF.md`.
