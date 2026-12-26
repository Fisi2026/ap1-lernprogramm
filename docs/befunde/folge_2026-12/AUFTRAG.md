# Folgeplan nach v2.15.0 – Auftrag für jeden Cloud-Lauf
Nutzer-Auftrag vom 25.12.2026 (Leit-Sitzung, Konto gmail). Jeder Lauf ist eine frische Sitzung ohne Vorwissen, der Stand steht nur auf dem Zweig `folge/2026-12`.
Niemand sitzt am Rechner: keine Fragen, nie warten. Unklares nach `offen.md`, dann weiter. `D=docs/befunde/folge_2026-12`, `P=docs/befunde/pruefung_2026-12` (große Prüfung, nur lesen).

## 1. Entscheide des Nutzers vom 25.12.2026 (alle 15 Punkte der Freigabeseite)
| Nr. | Entscheid |
|---|---|
| 1, 2, 14 | v2.15.0 ist live, neue Inhalte und Datenschutztext freigegeben. Gerätekennung nach 1 Tag löschen: ja |
| 3 | Vorgeschlagene Punkte vorläufig zählen: ja. Folgefehler nur einmal: ja. Runden auf ganze Punkte: nein. Raten: siehe Abschnitt 3 |
| 4 | Bekannte Grenzen der Bewertung so lassen, kein Warnhinweis |
| 5 | Alle rund 30 Ungenauigkeiten berichtigen, auch M07-304 und M08-613 |
| 6 | Alle vier Umbauten: Bewertung bei 5 Fragen, 4 Fälle ohne Verrat, Rechen-Generator, Schritt 2 erst nach Schritt 1. So lassen: Stufe von M06-033, M03-909, Anrede Sie und du |
| 7 | Die vier wichtigen Sätze, das Zusatzwissen und der Hinweis zum Bestehen von Teil 1 |
| 8, 9 | Quellen nachlesen. Gesetze vor der Prüfung prüfen: macht die Leitung |
| 10 | KI-Prüfer: nichts bauen |
| 11 | Zufallsaufgaben mitzählen, Karte nach Fehlklick entfernen, Übungsprüfung nur mit erstem Durchgang schätzen. **Nicht** gewählt: Tempo nach Übungstagen, das bleibt wie es ist. „Kann ich schon“ und Tipps zählen weiter wie heute |
| 12 | Zwei leichte Subnetting-Fragen, feste Zahl je Thema, Pseudocode in der Simulation |
| 13 | Abgelaufene Prüfung auswerten, Komma im Taschenrechner, Fallaufgaben einzeln, Prüfung nacharbeiten, Zeit je Aufgabe, dazu „Wie sicher bist du?“ |
| 15 | Alle vier Aufräumblöcke, alte Schnappschuss-Dateien löschen (hebt E043 auf), Probe-Sammlung mit 5 Fällen. **Nicht** gewählt: Commit-Regel in CLAUDE.md lockern |

Den genauen Wortlaut der Einzelzeilen findest du in `$P/offen.md` (die Zeilennummern auf der Freigabeseite zählen dort) und lesbar in `$P/freigabe.html`, Teil „Deine Entscheide“. Was hier nicht steht, wird nicht gebaut.

### Nachtrag, Entscheide des Nutzers vom 26.12.2026
- **Simulation:** leere offene Aufgabe zählt sofort 0; Wahr/Falsch per zweitem Klick leeren (nur Simulation); „nicht beantwortet“ und „richtig weitergerechnet“ in der Auswertung.
- **Texte:** „20 % Reserve auf die Summe“ im Rechen-Generator, „ältere Fassung“ in M04-734.
- **Fallaufgaben:** Melden-Knopf, Stern und Notiz, direkter Sprung in den Fall. Sie zählen weiter nicht in die Bereitschaft.
- **Kreuztabelle:** Der Minuspunkt gilt nur innerhalb der Zeile, jede Zeile nie unter 0 (nimmt die Auslegung aus S2 zurück). Wahr/Falsch und Mehrfachauswahl bleiben bei der ganzen Aufgabe.
- **Punktelisten:** Paare aus zwei Teilen geben je Teil 1 Punkt (M03-843, M03-619, M01-774). Verlangt die Frage eine Erklärung, zählt sie mit (M08-610, M03-111, M06-107).
- **Letzte Prüfung:** Es bleibt bei einer gespeicherten Prüfung.
- **Statistik:** nichts weiter ändern (Zufallsaufgaben und geraten bleiben, wie sie gebaut sind).
- **Gliederung:** alles in einem Livegang. Danach Bericht zeigen und fragen, Vorschlag 2.16.0. AP1-Termin 24.02.2027 bestätigt.
- **ER-Modell ist AP1-Stoff** (Fund des Nutzers): Der Katalog nennt unter Teil 1 „Relationale Datenbanken: einfache ER-Modelle“ (`docs/befunde/QUALITAET_M04.md`, T1-04.08). Nur SQL steht allein in Teil 2. ERM kam im Herbst 2025, Frühjahr 2026 und Herbst 2026 dran. Die Einordnung vom 17.12. (BUILD_LOG 426) war hier falsch, bei RAID und Topologien bleibt sie.
- **16 neue Fragen** (I14, I15), Themenwahl nach den Stichworten auf https://it-berufe-podcast.de/vorbereitung-auf-die-ihk-abschlusspruefung-der-it-berufe/themen-der-schriftlichen-ihk-pruefungen-der-it-berufe/
- **USV-Text** wie beim Netzteil (N4), **§ 19 BBiG** in M08-610 (Wortlaut gelesen: Fortzahlung der Vergütung für die Freistellung nach § 15).
- **Konten:** web.de arbeitet ab Sonntag, 27.12.2026, mit.

### Phasen
| Phase | Pakete | Was |
|---|---|---|
| 1 Bauen | I10 bis I17, N1 bis N4 | die letzten Inhalte und Verbesserungen; daneben schon W1, W2, W3 |
| 2 Kontrolle | K1 | alles aus Phase 1 zusammen grün, `v2/` gebaut |
| 3 Aufräumen | W4, W6, W7, dann P1 allein, dann W5 und K4 | Updates, Barrierefreiheit, Fragendateien auf 8, CI |
| 4 Endprüfung | Z1 bis Z7 | auf dem endgültigen Stand: Fragen blind, Code, Durchspielen, alt gegen neu |
| 5 Abschluss | K2, K3 | Funde beheben, letzter voller Lauf, Bericht; danach entscheidet der Nutzer |

## 2. Ablauf eines Laufs
| Spur | Dateien | Inhalt |
|---|---|---|
| A | `stand.txt`, `sperre.json` | Fragen, Kurs, Kurzseiten; später Aufräumen in `tools/` und `docs/` |
| B | `stand_b.txt`, `sperre_b.json` | neue und geänderte Bildschirme (`neu/src/schirme`, `huelle`, Generator) |
| C | `stand_c.txt`, `sperre_c.json` | Rechenkern, Bewertung, Statistik, Ziehung, Server, alle Kontrollen |

1. `git fetch origin && git switch folge/2026-12 && git pull --ff-only`, `python3 $D/lauf.py start <konto>` (`gmail` oder `web.de`, steht im Prompt des Laufs). Rückgabewert 3 = Sitzung sofort mit einem Satz beenden.
2. `git config user.name Fisi2026`, `git config user.email 304312238+Fisi2026@users.noreply.github.com`. `python3 $D/lauf.py naechstes`, committen, `bash $D/hoch.sh` (rc 3 = ein anderer Lauf hat die Spur, beenden).
3. Lesen, was das Paket braucht: Fragen und Lehrtext → `regeln/pool.md`, `regeln/messen.md` ganz, `$P/lehren.md`; App → `EINSTIEG.md`, `SCHIENE_NEU.md`, passende `.claude/rules/`. Der Skill `fisi:fisi-lernapp` und `tools/start.sh` gelten hier nicht, ebenso nicht `BUILD_LOG.md` und die Übergabe in Issue #3 (macht die Leitung).
4. Paket bearbeiten, Bericht nach `$D/funde/<paket>.md`, jede Änderung als Zeile in `aenderungen.txt` (Format wie `$P/AUFTRAG.md` Abschnitt 3), `lauf.py fertig <paket> "<Ergebnis mit Zahlen>"`, `lauf.py puls`, committen, `hoch.sh`. Erst danach `naechstes`.
5. Weitere Pakete, solange der Kontext unter etwa der Hälfte und das 5-Stunden-Limit unter 90 % liegt. Danach `lauf.py meldung` (bei JA eine `PushNotification`, höchstens drei kurze Sätze), `lauf.py frei`, committen, `hoch.sh`, beenden.

- **Oft sichern:** Gestern ging ein ganzes Paket am Limit verloren. Lauffähige Zwischenstände spätestens alle 20 Minuten committen und mit `hoch.sh` hochladen, sonst wenigstens `bash $D/puls.sh`. Nach 75 Minuten ohne Puls übernimmt ein anderer Lauf.
- **Zu groß:** `lauf.py teile <paket> "<Rest>"`, dann `fertig` für den erledigten Teil. Geht etwas nicht: `lauf.py klemmt <paket> "<Grund>"`. Stand-Dateien nie von Hand ändern.
- **Commit:** nur eigene Pfade adden, `bash tools/gitc.sh commit -F <datei>`, Nachricht endet mit `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`. `gitc.sh push` gilt hier nicht.
- **hoch.sh:** rc 1 Rot beheben; rc 3 eigene Arbeit verwerfen, beenden; rc 4 `git rebase origin/folge/2026-12` von Hand, beide Änderungen erhalten; rc 5 enthält der lokale Commit nur `naechstes`: `git reset --hard origin/folge/2026-12`, sonst wie rc 4.
- **Getrennte Dateien:** `v2/`, `neu/src/kern/tabellen/`, `neu/src/server/fragen-ids.ts` und Sollwerte in `check.sh` erzeugt nur ein Kontroll-Paket (K1, K4, K2, K3). Pool- und Kursdateien ändert Spur A; braucht B oder C dort etwas (oder A etwas in `neu/src`), kommt eine Zeile nach `fuer_c.md`, die das nächste Kontroll-Paket erledigt. Sammellisten nur unten ergänzen. In Pool-Dateien nie neu formatieren, Weg: `tools/opt_ersatz.py` oder Rohtext-Ersatz je Frageblock.
- **Grenzen:** nur Zweig `folge/2026-12`. Kein PR, kein Merge, kein Push auf main, kein `--force`, kein Release, kein Versionssprung, keine Plugin-Version, keine weiteren Sitzungen oder Zeitpläne. Kein `WebFetch` (fragt nach Erlaubnis), nur `WebSearch`.
- **Öffentlich:** Das Repo ist öffentlich. Keine Namen, Adressen, Rechnerpfade, Prüfungs- oder Buchtexte. Eine ausnutzbare Lücke, die auch live ist, nie auf dem Zweig beschreiben: nur „1 Fund, Einzelheiten in der Sitzung“, dazu sofort `PushNotification` „Sicherheitsfund, bitte Leitung fragen“.

## 3. Regeln zu einzelnen Paketen
- **Jede geänderte oder neue Frage** prüft vor dem Eintragen ein Subagent (`general-purpose`, `model: "sonnet"`), der sie zuerst blind löst. Widerlegtes nicht umsetzen, Uneiniges nach `offen.md`. Danach `node tools/validate_pool.js` und die betroffene Suite.
- **I1 bis I3, I6, I7:** zuerst `quellen.md`. Was dort „offen“ ist, mit `WebSearch` nachsuchen. Ohne Beleg keine fachliche Änderung, reine Wortwahl nach der Empfehlung schon.
- **App-Pakete:** Test zuerst rot, dann bauen. Nur vorhandene Farben, Bausteine und Abhängigkeiten, alter Lernstand muss weiter laden (Test), Tastatur, Vorleseprogramm und 390 px prüfen, Bild vorher und nachher ansehen.
- **S2, Wortlaut des Nutzers:** „falsch angekreuzt gibt einen minus punkt innerhalb der aufgabe. aber für die gesamtpunktzahl zählt nur die gesamtpunkte der aufgabe, diese kann aber nicht unter 0 fallen“.
  Mehrfachauswahl rechnet heute schon so (`teilMehrfach` in `neu/src/kern/teilpunkte.ts`: Treffer minus Fehlgriffe, nie unter 0) und bleibt. Neu gilt es für Wahr/Falsch (`mtf`): richtige minus falsche Aussagen, geteilt durch alle, nie unter 0; nicht beantwortet zählt 0.
  Bei `kreuztabelle` nachmessen, ob dasselbe gilt. Nur Simulation; das Üben bleibt. Der Erklärtext in der Simulation nennt die Regel in einem Satz.
- **S1:** Sobald der Lerner einen Punkt bestätigt oder ablehnt, gilt sein Urteil. Das Ergebnis heißt bis dahin sichtbar „vorläufig“; in den Verlauf und die Schätzung geht erst das bestätigte.
- **S3, I9, I10:** S3 baut den Rechenkern und das Format und belegt beides an je zwei Fragen; I9 und I10 ergänzen die übrigen. Wer falsch startet und richtig weiterrechnet, verliert nur den ersten Punkt.
- **S5:** Ein Test legt den heutigen Vorrang fest; er wird mit Begründung auf den Entscheid umgestellt. Über 200 Folgen zu je 20 Prüfungen messen, vorher und nachher.
- **S8:** Entscheide vom 26.09. und 04.12.2026 zu den Fristen in `entscheide/` und `DEPLOY.md` nachziehen. Keine Änderung an gespeicherten Meldungen selbst.
- **U4:** standardmäßig aus, in den Einstellungen als Versuch einschaltbar; so stört der zusätzliche Klick niemanden. Das als Annahme in `offen.md` nennen.
- **N1:** „Leer“ heißt: kein Zeichen und kein Kreuz. Eine leere Aufgabe steht als „nicht beantwortet, 0 Punkte“ da und lässt sich weiter anhaken, falls der Lerner sie auf Papier gelöst hat. Der zweite Klick muss auch mit Tastatur und Vorleseprogramm gehen.
- **I12:** Ein Teil ohne passenden Partner darf nicht für zwei Paare zählen; „je Nennung“ und Höchstpunktzahl müssen zum Fragetext passen. Reicht das Format der Punkteliste dafür nicht, Änderung am Bewerter als Zeile nach `fuer_c.md` und den Rest mit `teile` abtrennen. Je Frage eine volle, eine halbe und eine falsche Antwort messen.
- **N2:** Kennungen der Teilaufgaben (`FALL-…`) müssen beim Server als gültig gelten; `fragen-ids.ts` erzeugt K1, dafür eine Zeile in `fuer_c.md`. Alter Lernstand ohne diese Felder lädt weiter (Test). Kein neues Feld mit freiem Text an den Server.
- **W1:** Vor dem Löschen je Datei `git grep` nach Aufrufern. Ein Treffer = stehen lassen und nennen. **W2:** CLAUDE.md nur in den Punkten ändern, die R3 nennt, nicht die Commit-Regel.
- **W5:** Lehnt GitHub den Push von `.github/` ab, die Änderung als Patch nach `$D/funde/W5.patch` legen und `klemmt` melden; die Leitung übernimmt.
- **W7:** Das Verhalten der Tests bleibt gleich; `falsch_probe.js` soll absichtlich nur ein Zeichen vertauschen, dort genügt ein Kommentar.
- **P1** allein und vor der Endprüfung: Während P1 arbeitet keine andere Spur (regelt `lauf.py`). Fragen vorher und nachher Feld für Feld vergleichen.
- **Z5:** Einrichten wie in `$P/funde/X13.md` (Browser aus conda-forge). Lassen sie sich nicht laden, `klemmt` melden, nicht ersatzweise Chromium nehmen. Besonders: zweiter Klick bei Wahr/Falsch, Kreuztabelle, Schritt 2 nach Schritt 1, Fallaufgaben, Zeit je Aufgabe.
- **Z6:** (a) Prüfung in v2.15.0 beginnen, auf den Zweig aktualisieren, weitermachen und abgeben; dazu eine schon abgelaufene. (b) Browserspeicher fast füllen: Passt die gespeicherte letzte Prüfung (rund 100 KB) nicht mehr hinein, darf kein Lernstand verloren gehen. (c) Serie und Prüfung über Mitternacht. (d) Lokaler Server mit lokaler Datenbank: Melden eines Fall-Teils kommt an, das tägliche Aufräumen leert nur Kennungen älter als 1 Tag und lässt die Mengenbremse heil. Nie die echte Datenbank.
- **Z7:** Musterlösung = volle Punkte, leer = 0, ein Fehler = weniger als voll, nie unter 0. Jede Frage, deren Punkte sich gegenüber v2.15.0 ändern, gehört zu einem Entscheid; der Rest ist ein Fund.
- Z5 bis Z7 bauen nichts um. Funde nach `fuer_c.md`, K2 behebt sie.
- **I13:** `pruefungsteil`, `wichtigkeit` (ap1 3, `grund` mit T1-04.08) und Gebiet A3 für M04-014, -016, -205, -206, -306, -307, -308, -309, -486, -562, -957, -958, -959. Verlangt eine davon mehr als ein einfaches ER-Modell (Normalformen, SQL), bleibt sie AP2, mit Begründung. Alle Sätze „nur AP2“ zu ER-Modellen in `00_Themenuebersicht.md` (4.8), Kurs 04, `99_Spickzettel.md`, Kurzseiten und Regeln berichtigen; Normalformen und SQL bleiben als AP2 gekennzeichnet. Zuordnung Thema zu Gebiet (`gebiete.ts`, Referenz), Sollwerte und Prüfungssimulation als Zeile nach `fuer_c.md`: ER muss im AP1-Modus beim Üben, in Bereitschaft und Simulation vorkommen (Test).
- **I14, I15:** Vor dem Eintragen `node tools/fragenwerkstatt.js --batch <datei>` grün; geprüft wird danach voll in I16, von einem anderen Lauf. Fragen selbst schreiben, nie Prüfungsaufgaben nachbauen oder zitieren. Zuerst den Bestand lesen, keine Dublette. Formen mischen (zeichnen, zuordnen, Fall mit Begründung), Stufen 1 bis 3, Regeln `regeln/pool.md`, Kursstelle und Erklärung dazu; fehlt der Stoff im Kurs, dort ergänzen. Jede Frage zweimal unabhängig blind lösen lassen. ER: selbst zeichnen, Fehler im Modell finden, Kardinalitäten aus Text. BPMN nur einfach (Start, Aufgabe, Verzweigung, Ende).
- **K4:** wie K1, auf dem Stand nach P1 und W5. Erst danach beginnt die Endprüfung.
- **W4:** auch PR 155 (jscpd 5.4.4) mitnehmen.
- **K3** nennt im Bericht, welche Punkte in `aufgaben.json` erledigt sind (mindestens A149, A170, A171).
- **K1, K2, K3:** Einrichten und Umfang wie `$P/AUFTRAG.md` Abschnitt 5, `fuer_c.md` ganz abarbeiten. Nie eine Prüfregel abschwächen. K3 schreibt `BERICHT.md` (was sich ändert, was offen ist, einfache Sprache) und den Entwurf für den CHANGELOG; danach leere Datei `SCHLUSS`.
- Danach übernimmt die Leitung: Nutzer nach der Version fragen, PR, Livegang.

## 4. Volle Prüfung neuer und umgebauter Fragen (I16, I17; Nutzer 26.12.2026: „bei neuen Fragen alles getestet, was wir in der großen Prüfung auch hatten“)
Maßgeblich sind `$P/AUFTRAG.md` Abschnitt 3, 13 und 14 und `$P/d3/pruefauftrag.md`. **Eine Ausnahme:** Die Sperrliste „Nicht AP1“ dort nennt noch ER-Modell und Datenbanken; das ist überholt (Abschnitt 1, Nachtrag). SQL, Normalformen und der Rest der Liste bleiben gesperrt.
I16 macht nicht der Lauf, der die Fragen geschrieben hat (Kennung in den Commits von I14 und I15 vergleichen); geht es nicht anders, dann nur mit frischen Subagenten, die weder Lösung noch Bericht kennen.

| Stufe | Was | Womit |
|---|---|---|
| 1 Zwei blinde Löser | unabhängig, nur Frage, Bild und Antwortmöglichkeiten; beide müssen auf die Lösung kommen | zwei Subagenten (Sonnet), Abschnitt 13 Nr. 1 |
| 2 Jede falsche Antwort angreifen | Könnte ein Ausbilder sie vertreten? Je Antwortmöglichkeit ein eigener Satz | Abschnitt 14 Nr. 1, 2 |
| 3 Bewertung messen | offen: 3 richtige, 1 halbe, 3 falsche Antworten; getippt: 3 andere richtige Schreibweisen, 2 falsche | `$P/d3/<paket>.json`, `node $P/mess_d3.js <paket>` |
| 4 Antworten der Prüflinge | Tippfehler kosten nichts, holprige Sätze mindestens 0,75, fast Richtiges nie voll | Abschnitt 14, Z481 |
| 5 Falsche Eingaben | keine sicher falsche Eingabe zählt voll | `$P/falsch_probe.js` |
| 6 Ohne Wissen erratbar? | Länge, Wortwahl, Position, eine Lücke verrät die andere, Lösung im Fragetext; dazu alle Muster aus `$P/lehren.md` | `fragenwerkstatt.js`, Optionen ohne Frage lesen |
| 7 Fach und Quelle | Zahlen mit Skript nachrechnen, Norm oder Version mit Fundstelle, AP1 laut Katalogstelle, Stufe blind geschätzt | `WebSearch`, `quellen.md`, `tools/wichtigkeit.py --pruefe` |
| 8 Lehrtext | Erklärung, Fehlererklärung je falscher Antwort, Tipp ohne Verrat, Verweis und Kursstelle, Wissenspunkt, Lexikon für Abkürzungen | Satz für Satz lesen, `tools/wissenspunkte_pruefen.py --pruefe` |
| 9 Dublette und Widerspruch | gegen den ganzen Bestand, Kurs und Spickzettel | `pool_query.js suche` |
| 10 Bild | gerendert ansehen: Bild, Frage, Lösung und Alternativtext gleich, nichts abgeschnitten, 390 und 1280 px | `tools/svg_bilder.py --id` |
| 11 In der App | mit richtiger, halber und falscher Antwort durchspielen: Üben, Simulation, Fehler-Deck, Tastatur | gebauter Stand, Chromium |

- `funde/I16.md` und `funde/I17.md` enthalten eine Tabelle: jede ID eine Zeile, jede Stufe eine Spalte mit „ok“, „Fund, behoben“ oder „entfällt“ mit Grund. Eine leere Zelle heißt: Paket nicht fertig.
- Eine Frage, die eine Stufe nicht besteht und sich nicht sauber berichtigen lässt, kommt nicht in die Fassung: aus dem Pool nehmen, Zeile in `offen.md`.
- Jede Änderung nach dieser Prüfung beginnt für die Frage wieder bei Stufe 1. **K4** prüft, dass beide Tabellen vollständig sind; **Z1** löst alle noch einmal blind, **Z7** vergleicht ihre Bewertung.
