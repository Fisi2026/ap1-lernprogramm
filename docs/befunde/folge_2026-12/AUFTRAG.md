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
- **ER-Modell ist AP1-Stoff** (Fund des Nutzers): Der Katalog nennt unter Teil 1 „Relationale Datenbanken: einfache ER-Modelle“ (`docs/befunde/QUALITAET_M04.md`, T1-04.08). Nur SQL steht allein in Teil 2. ERM kam im Herbst 2024, Herbst 2025, Frühjahr 2026 und Herbst 2026 dran (vier der letzten fünf Termine). Die Einordnung vom 17.12. (BUILD_LOG 426) war hier falsch, bei RAID und Topologien bleibt sie.
- **16 neue Fragen** (I14, I15), Themenwahl nach den Stichworten auf https://it-berufe-podcast.de/vorbereitung-auf-die-ihk-abschlusspruefung-der-it-berufe/themen-der-schriftlichen-ihk-pruefungen-der-it-berufe/
- **USV-Text** wie beim Netzteil (N4), **§ 19 BBiG** in M08-610 (Wortlaut gelesen: Fortzahlung der Vergütung für die Freistellung nach § 15).
- **Simulation und Gewichtung:** Schreibtischtest-Tabellen aufnehmen (N5); Gewichtung an die letzten Termine anpassen (N6). Übungsprüfungen 1 bis 3 **nicht** ändern, auch keine ER-Aufgabe hinein. Restfehler an 300 Zufallsfragen messen (Z8 bis Z10).
- **Konten:** web.de arbeitet ab Sonntag, 27.12.2026, mit.

### Phasen
| Phase | Pakete | Was |
|---|---|---|
| 1 Bauen | I10 bis I17, N1 bis N6 | die letzten Inhalte und Verbesserungen; daneben schon W1, W2, W3 |
| 2 Kontrolle | K1 | alles aus Phase 1 zusammen grün, `v2/` gebaut |
| 3 Aufräumen | W4, W6, W7, dann P1 allein, dann W5 und K4 | Updates, Barrierefreiheit, Fragendateien auf 8, CI |
| 4 Endprüfung | Z1 bis Z11 | auf dem endgültigen Stand: Fragen blind, Code, Durchspielen, alt gegen neu |
| 5 Abschluss | K2, V1, K3 | Funde beheben, Geändertes nachprüfen, letzter voller Lauf, Bericht; danach entscheidet der Nutzer |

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
5. Weitere Pakete, solange der Kontext unter etwa der Hälfte und das 5-Stunden-Limit unter 90 % liegt. Danach `lauf.py meldung` (sagt auch dann sofort JA, wenn ein Paket neu klemmt, das den Plan anhält; dann in der Nachricht Paket und Grund nennen; bei JA eine `PushNotification`, höchstens drei kurze Sätze), `lauf.py frei`, committen, `hoch.sh`, beenden.

- **Oft sichern:** Gestern ging ein ganzes Paket am Limit verloren. Lauffähige Zwischenstände spätestens alle 20 Minuten committen und mit `hoch.sh` hochladen, sonst wenigstens `bash $D/puls.sh`. Nach 75 Minuten ohne Puls übernimmt ein anderer Lauf.
- **Zu groß:** `lauf.py teile <paket> "<Rest>"`, dann `fertig` für den erledigten Teil. Geht etwas nicht: `lauf.py klemmt <paket> "<Grund>"`. Stand-Dateien nie von Hand ändern.
- **Commit:** nur eigene Pfade adden, `bash tools/gitc.sh commit -F <datei>`, Nachricht endet mit `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`. `gitc.sh push` gilt hier nicht.
- **hoch.sh:** rc 1 Rot beheben; rc 3 eigene Arbeit verwerfen, beenden; rc 4 `git rebase origin/folge/2026-12` von Hand, beide Änderungen erhalten; rc 5 enthält der lokale Commit nur `naechstes`: `git reset --hard origin/folge/2026-12`, sonst wie rc 4.
- **Getrennte Dateien:** `v2/`, `neu/src/kern/tabellen/`, `neu/src/server/fragen-ids.ts` und Sollwerte in `check.sh` erzeugt nur ein Kontroll-Paket (K1, K4, K2, K3). Pool- und Kursdateien ändert Spur A; braucht B oder C dort etwas (oder A etwas in `neu/src`), kommt eine Zeile nach `fuer_c.md`, die das nächste Kontroll-Paket erledigt. **Ausnahmen, im selben Commit samt Tests:** I13 ändert `tabellen/gebiete.ts`, `tabellen/pruefung.ts` (Titel) und `kurzziel.ts`, N5 `tabellen/simtypen.ts`, N6 `tabellen/gebiete.ts`. Sammellisten nur unten ergänzen. In Pool-Dateien nie neu formatieren, Weg: `tools/opt_ersatz.py` oder Rohtext-Ersatz je Frageblock.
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
- **W7:** Das Verhalten der Tests bleibt gleich; `falsch_probe.js` soll absichtlich nur ein Zeichen vertauschen, dort genügt ein Kommentar. Die Meldung heißt überall „Incomplete string escaping“: `replace` mit Text ersetzt nur den ersten Treffer. Stellen (Stand v2.15.0): `neu/src/kern/ke2.test.ts` 25 und 29, `neu/src/kern/lernplan.test.ts` 25, `neu/src/schirme/a5.jsdom.test.tsx` 43, `neu/src/schirme/kurzseiten.jsdom.test.tsx` 41, `falsch_probe.js` 82.
- **P1** allein und vor der Endprüfung: Während P1 arbeitet keine andere Spur (regelt `lauf.py`). Fragen vorher und nachher Feld für Feld vergleichen. Zuerst `git grep` nach jedem Dateinamen, der entfällt: Der Plan ist vom 22.12., seitdem nennt auch `tools/regel_probe/regel_probe.py` eine solche Datei (`pool_m_l4.json`); umstellen, dessen `--probe` grün. `v2/` baut nicht P1, sondern K4, auch wenn der Plan es anders sagt.
- **Z5:** Einrichten wie in `$P/funde/X13.md` (Browser aus conda-forge). Lassen sie sich nicht laden, `klemmt` melden, nicht ersatzweise Chromium nehmen. Besonders: zweiter Klick bei Wahr/Falsch, Kreuztabelle, Schritt 2 nach Schritt 1, Fallaufgaben, Zeit je Aufgabe.
- **Z6:** (a) Prüfung in v2.15.0 beginnen, auf den Zweig aktualisieren, weitermachen und abgeben; dazu eine schon abgelaufene. (b) Browserspeicher fast füllen: Passt die gespeicherte letzte Prüfung (rund 100 KB) nicht mehr hinein, darf kein Lernstand verloren gehen. (c) Serie und Prüfung über Mitternacht. (d) Lokaler Server mit lokaler Datenbank: Melden eines Fall-Teils kommt an, das tägliche Aufräumen leert nur Kennungen älter als 1 Tag und lässt die Mengenbremse heil. Nie die echte Datenbank.
- **Z7:** Musterlösung = volle Punkte, leer = 0, ein Fehler = weniger als voll, nie unter 0. Jede Frage, deren Punkte sich gegenüber v2.15.0 ändern, gehört zu einem Entscheid; der Rest ist ein Fund.
- Z5 bis Z7 und Z11 bauen nichts um. Funde nach `fuer_c.md`, K2 behebt sie.
- **I13:** `pruefungsteil`, `wichtigkeit` (ap1 3, `grund` mit T1-04.08) und Gebiet A3 für M04-014, -016, -205, -206, -306, -307, -308, -309, -486, -562, -957, -958, -959. Verlangt eine davon mehr als ein einfaches ER-Modell (Normalformen, SQL), bleibt sie AP2, mit Begründung. Alle Sätze „nur AP2“ zu ER-Modellen in `00_Themenuebersicht.md` (4.8), Kurs 04, `99_Spickzettel.md`, Kurzseiten und `SCHEMA.md` Zeile 87 (nur „ER-Modell und Datenbanken“ streichen) berichtigen; Normalformen und SQL bleiben als AP2 gekennzeichnet. ER muss im AP1-Modus beim Üben, in Bereitschaft und Simulation vorkommen (Test).
  **Reihenfolge in I13, alles in einem Commit** (sonst ist `validate_pool.js` rot und I14, I15 kommen nicht durch die Werkstatt): (1) Ein Thema gehört zu genau einem Prüfungsteil und einem Gebiet (Teil-Guard, `gebiete_stand.py`). Darum neues AP2-Thema „SQL & Normalformen“ (Gebiet B1, `THEMA_RELEVANZ` 1); dorthin M04-988, M04-989 und jede ER-Frage, die AP2 bleibt. (2) `THEMA_GEBIET` für „M04|ER-Modell & Datenbanken“ von B1 auf A3. Weicht die App damit gewollt von `referenz/logik.js` ab, die Ausnahme in `tabellen.gleichheit.test.ts` mit Grund eintragen wie dort schon üblich, die Referenz nicht ändern. In `neu/src/daten/bestand.test.ts` die Untergrenze für B1 auf den neuen Bestand senken und A3 um dieselbe Zahl anheben, mit Grund (Umzug durch Nutzer-Entscheid 26.12.2026; nach E087 Nr. 2 erlaubt, keine abgeschwächte Regel). (3) `NICHT_AP1` in `tools/fragenwerkstatt.js`: nur „ER-Modell“, „ER-Diagramm“, „Entity-Relationship“ streichen; `--probe` grün. (4) `python3 tools/gebiete_stand.py --setze`, Themenlisten in Kurs- und Prüfwerkzeugen nachziehen (`git grep "ER-Modell & Datenbanken"`). (5) Titel der 2. Aufgabe wieder „UML, Datenmodell & Programmierung“, die Ausnahme `TITEL_FB1` samt Test entfernen; in `kurzziel.ts` das Ziel für „M04|ER-Modell & Datenbanken“ eintragen, fehlt der Abschnitt, auf der Kurzseite ergänzen. (6) `node tools/validate_pool.js`, `gebiete_stand.py --pruefe`, `wissenspunkte_pruefen.py --pruefe`, `wichtigkeit.py --pruefe`, die Suiten und der **ganze** vitest-Lauf in `neu/` grün, bevor hochgeladen wird (viele Tests kennen B1 oder das Thema); rot bleiben dürfen nur die Vergleiche der Kursdatei 04, der Kurzseiten und des Spickzettels mit ihren erzeugten Tabellen (`kurs.gleichheit`, `daten.gleichheit`), das erledigt K4. Nur `kurs.ts`, `spickzettel.ts`, `v2/` und Sollwerte in `check.sh` bleiben für K4.
- **I14, I15:** Vor dem Eintragen `node tools/fragenwerkstatt.js --batch <datei>` grün; geprüft wird danach voll in I16, von einem anderen Lauf. Fragen selbst schreiben, nie Prüfungsaufgaben nachbauen oder zitieren. Zuerst den Bestand lesen, keine Dublette. Formen mischen (zeichnen, zuordnen, Fall mit Begründung), Stufen 1 bis 3, Regeln `regeln/pool.md`, Kursstelle und Erklärung dazu; fehlt der Stoff im Kurs, dort ergänzen. Jede Frage zweimal unabhängig blind lösen lassen. ER: selbst zeichnen, Fehler im Modell finden, Kardinalitäten aus Text. BPMN nur einfach (Start, Aufgabe, Verzweigung, Ende).
  **Einordnung:** Die Themen aus I14 und I15 sind durch Nutzer-Entscheid vom 26.12.2026 AP1, E087 Nr. 1 gilt für sie nicht. Nennt der Katalog den Stoff selbst, steht seine Stelle im `grund`. Nennt er ihn nicht (BPMN steht nur in der Vorbemerkung, für QR-Codes ist keine Stelle bekannt), ist `ap1` 1 oder 2 und der `grund` ehrlich: „ZPA 2024: T1-<nächste Stelle> nur Nachbarstoff; Nutzer-Entscheid 26.12.2026, kam in <Termine> vor“. Termine: Prozessanalyse Herbst 2025 und Frühjahr 2026, QR-Codes Herbst 2025, Rollout Frühjahr 2026, Datentypen Herbst 2026, Webseiten Frühjahr 2025, Monitore (Daisy Chaining) Frühjahr 2026. Nie eine Katalogstelle behaupten, die den Stoff nicht nennt. BPMN-Zeichen erklärt die Frage selbst oder der Kurs.
- **K4:** wie K1, auf dem Stand nach P1 und W5. Legt `restfehler.json` an (Abschnitt 5) und prüft, dass die Tabellen in `funde/I16.md` und `I17.md` vollständig sind. Erst danach beginnt die Endprüfung.
- **W4:** auch PR 155 (jscpd 5.4.4) mitnehmen. Die Zahlen 13 und 15 sind überholt, die Grenze steht heute auf 6: am unveränderten Code mit 5.4.3 und 5.4.4 zählen und nur um diesen Unterschied anheben, genau auf den gemessenen Wert. K4 prüft das nach.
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
| 7 Fach und Quelle | Zahlen mit Skript nachrechnen, Norm oder Version mit Fundstelle, AP1 laut Katalogstelle oder Nutzer-Entscheid (I14, I15: Abschnitt 3), Stufe blind geschätzt | `WebSearch`, `quellen.md`, `tools/wichtigkeit.py --pruefe` |
| 8 Lehrtext | Erklärung, Fehlererklärung je falscher Antwort, Tipp ohne Verrat, Verweis und Kursstelle, Wissenspunkt, Lexikon für Abkürzungen | Satz für Satz lesen, `tools/wissenspunkte_pruefen.py --pruefe` |
| 9 Dublette und Widerspruch | gegen den ganzen Bestand, Kurs und Spickzettel | `pool_query.js suche` |
| 10 Bild | gerendert ansehen: Bild, Frage, Lösung und Alternativtext gleich, nichts abgeschnitten, 390 und 1280 px | `tools/svg_bilder.py --id` |
| 11 In der App | mit richtiger, halber und falscher Antwort durchspielen: Üben, Simulation, Fehler-Deck, Tastatur | gebauter Stand, Chromium |

- `funde/I16.md` und `funde/I17.md` enthalten eine Tabelle: jede ID eine Zeile, jede Stufe eine Spalte mit „ok“, „Fund, behoben“ oder „entfällt“ mit Grund. Eine leere Zelle heißt: Paket nicht fertig. „entfällt“ gilt auch, wo es nichts zu tippen gibt (M06-543 hat nur Auswahllisten); in der Datei dann `grund` mit „entfällt, nur Auswahl“, die Meldung des Werkzeugs dazu ist kein Fund. Zeichenfragen (`diagramm`): Stufe 3 heißt, zwei blind gezeichnete richtige Lösungen in anderer Anordnung und zwei falsche (Kardinalität vertauscht, Beziehung fehlt) durch die Bewertung schicken.
- **Stufe 3 bis 5, Dateien:** `$P/d3/I16.json` und `$P/d3/I17.json`, Stufe 4 in `$P/d3/I16s.json` und `I17s.json`. `mess_d3.js` nimmt bei `I…` und `V1` die IDs aus der Datei, auch Fall-Teile (`FALL-03a`). Dass keine fehlt, prüft der Lauf gegen die Paketzeile und die Zeilen `neu` von I14 und I15 in `aenderungen.txt`.
- **Stufe 11, Bau:** `v2/` ist zu dem Zeitpunkt alt. Darum `python3 tools/build_kurs.py`, `python3 tools/build_spick.py`, `cd neu && npx vite build`, prüfen, danach die erzeugten Dateien mit `git checkout -- v2 neu/src/kern/tabellen/kurs.ts neu/src/kern/tabellen/spickzettel.ts` und `git clean -fdq v2` zurücksetzen, nichts davon committen.
- Eine Frage, die eine Stufe nicht besteht und sich nicht sauber berichtigen lässt, kommt nicht in die Fassung: aus dem Pool nehmen, Zeile in `offen.md`.
- Jede Änderung nach dieser Prüfung beginnt für die Frage wieder bei Stufe 1. **K4** prüft, dass beide Tabellen vollständig sind; **Z1** löst alle noch einmal blind, **Z7** vergleicht ihre Bewertung.

## 5. Was der großen Prüfung fehlte (N5, N6, Z8 bis Z10; Nutzer 26.12.2026)
- **N5:** 24 Fragen des Typs `trace`, davon 21 echte Schreibtischtests. Die Simulation zog nie eine (1.000 Prüfungen: 0 %); laut `simtypen.ts` war der Typ nie gemessen, ein Entscheid dagegen steht dort nicht. Der Schreibtischtest kam in allen fünf Terminen von Herbst 2024 bis Herbst 2026 vor.
  Zuerst messen, je Frage: Musterlösung = voll, leer = 0, ein Fehler = weniger als voll, Folgefehler nur einmal (S3, I9, I10), überall dieselbe Zahl bringt keine Folgefehler-Punkte (zufällig richtige Zellen zählen weiter, so entschieden); höchsten Wert je Frage nennen, die Bewertung nicht umbauen. Dann `SIM_ZUSATZ` ergänzen, Test zuerst rot.
  Die Ziehung (`nachThema` in `pruefung.ts`) kennt keine Grenze je Typ und liefert allein durch die Ergänzung im Schnitt wohl unter einem, manchmal drei (gerechnet, nicht gemessen). Darum eine kleine Regel für echte Schreibtischtests: mindestens einer, höchstens zwei je Prüfung, Test über 1.000 Prüfungen. Punkte je Aufgabe, Vorrang ungesehener Fragen und die Zahl der Fragen bleiben. Die drei anderen `trace`-Fragen (M01-050, M01-514, M03-315) zählen dabei nicht als Schreibtischtest. Bedienung und Auswertung bei 390 und 1280 px und mit Tastatur ansehen, Richtzeit prüfen. `struktogramm` und SQL bleiben draußen.
- **N6** ändert nur die Simulation: Sie zieht nach `THEMA_RELEVANZ`. Üben und Bereitschaft gewichten nach `wichtigkeit` je Frage, dort stehen Schreibtischtest und Subnetting schon hoch und ER nach I13 auch; das nachmessen und im Bericht nennen, nicht ändern. Die Zählung hat die Leitung am 26.12. gemacht (Stichworte je Termin auf der Podcast-Seite, Herbst 2024 bis Herbst 2026; die Seite zählt Stichworte, keine Punkte). Nichts nachsuchen.
  Regel: vier oder fünf Termine = 3, zwei oder drei = mindestens 2, seltener = Wert bleibt; nur erhöhen, nie senken. Danach ändern sich genau vier Themen, alle übrigen erfüllen die Regel schon:
  | Thema | Termine | heute | neu |
  |---|---|---|---|
  | UML & Schreibtischtest | 5 von 5 | 2 | 3 |
  | ER-Modell & Datenbanken | 4 von 5 (nicht Frühjahr 2025) | 1 | 3 |
  | Subnetting | 2 von 5 (Herbst 2024, Frühjahr 2025) | 1 | 2 |
  | KI im Störungsmanagement | 2 von 5 (Stichwort „Künstliche Intelligenz“, Frühjahr und Herbst 2025) | 1 | 2 |
  Messen vorher und nachher mit `$P/mess_ziehung.mjs`: Kein Thema fällt weg, ER kommt mindestens in jeder dritten Prüfung vor (eigener Test über 1.000 Prüfungen, das Messskript zeigt es nicht). Die Punkte je Aufgabe (20 bis 30) bleiben, die Schreibtischtest-Regel aus N5 danach neu messen. Greift `THEMA_RELEVANZ` irgendwo als Ersatzwert in Bereitschaft oder Schätzung, nennen, wie stark sich alte Lernstände verschieben.
- **N5 und N6** enden erst mit grünem ganzem vitest-Lauf in `neu/` (rot bleiben darf nur, was I13 Schritt 6 oder `fuer_c.md` K4 überlässt); Tests, die einen alten Wert festhalten, mit Grund nachziehen.
- **Z1 zusätzlich:** M02-012, M03-116, M06-997, M01-487, M06-075, M07-716, M01-007, M04-731, M03-849, M01-902, M04-052, M04-911, M04-111, M06-045. Sie wurden in der großen Prüfung nach ihrem letzten Blindlösen noch geändert.
- **Z3 zusätzlich** (in EP1 und EP2 nicht gemessen): Filter beim Üben einzeln und kombiniert, am PC und bei 390 px; richtige Eingaben im Netzplan- und Gantt-Training bei 390 px; Hinweistexte im Rechen-Generator, die noch eine „Klausur K3“ nennen (`generatoren.ts`), als Fund aufnehmen.
- **Z7 zusätzlich:** `node $D/mess_zufallsaufgaben.mjs`. Am 26.12. auf dem Stand vor N4 ohne Abweichung (30.000 Aufgaben).
- **Z8, Z9, Z10:** Gelöst haben bisher fast nur Sonnet-Prüfer. Hier prüft das stärkste Modell (`model: "opus"`), je Subagent höchstens 14 Fragen. Zwei getrennte Prüfer mit je einer Aufgabe: der erste löst blind und sucht eine zweite vertretbare Lösung, der zweite liest Erklärung, Fehlererklärungen, Tipp und Bewertung. „Unsicher“ ist eine erlaubte Antwort und wird nachgeschlagen oder nachgerechnet, nicht geraten.
  Die Liste legt **K4** an: Startwert 2027, alle Fragen und Fall-Teile nach ID sortiert, nach Typ geschichtet, 300 ohne Doppelte, als `restfehler.json` mit drei festen Teilen zu 100 für Z8, Z9 und Z10. Fehlt sie, `klemmt` melden, nicht selbst ziehen. Dazu je Paket 12 Fragen von außerhalb der Liste, in die ein eigener Subagent je einen Fachfehler einbaut (falsche Lösung, zweite vertretbare Antwort, falsche Erklärung, Bewertung lehnt Richtiges ab).
  Die veränderten Fragen stehen **nur** in einer Kopie außerhalb des Repos, nie im Pool und nie in einem Commit. Die Prüfer wissen, dass Fehler eingebaut sein können, aber nicht wie viele. Erst blind lösen, dann mit Lösung, Erklärung, Tipp und Punkteliste vergleichen (`$P/d3/pruefauftrag.md`).
  Jeden echten Fund prüft ein zweiter Subagent nach. Ob ein eingebauter Fehler gefunden ist, entscheidet ein eigener Subagent anhand der vorher festgeschriebenen Liste, nicht der Lauf selbst; Fehlalarme mitzählen. Z10 läuft nach Z8 und Z9 und schreibt die Auswertung in `funde/Z10.md`: gefundene von 36 eingebauten Fehlern, echte Mängel in 300 nach Schwere (falsche Lösung, zweite Lösung, Bewertung, Text), Hochrechnung auf den Bestand mit Spanne. Ist auch nur **eine Lösung falsch**, steht das ganz oben im Bericht.
  Funde nach `fuer_c.md`, K2 behebt sie, V1 prüft danach jede geänderte Frage noch einmal voll.
- **V1, Nachprüfung:** In der großen Prüfung wurden 14 Fragen nach ihrer letzten Prüfung noch geändert und nie wieder angesehen. Darum: Liste aus `git diff` des Pools seit dem Commit von K4 bilden (nicht aus dem Gedächtnis) und jede geänderte Frage durch die Stufen 1 bis 11 aus Abschnitt 4 führen, soweit sie zutreffen. Dateien `$P/d3/V1.json` und `V1s.json`, `node $P/mess_d3.js V1`, nie `K2` (das Werkzeug meldet dort „ok“, ohne etwas zu messen).
  Hat K2 am Code der Bewertung oder der Ziehung etwas geändert: Z7 und die Messungen aus N5 und N6 wiederholen, dazu `mess_bewertung.js` mit beiden Testsätzen; keiner der vier Werte darf steigen. Kursstellen, die sich seit K4 geändert haben, liest ein frischer Subagent gegen die Fragen.
  Mängel an Fragen behebt V1 selbst und prüft sie wieder ab Stufe 1, höchstens drei Runden; was dann nicht hält, geht auf die Fassung vor der Änderung zurück oder kommt aus dem Pool, mit Zeile in `offen.md`. Mängel am Code nach `fuer_c.md`: K3 behebt sie und wiederholt dafür genau diese Messungen. Ergebnis: am Ende gibt es keine Frage, deren letzte Änderung jünger ist als ihre letzte Prüfung; Zahl in `funde/V1.md`.
- **Z11, Lösungen ausführen** (Nutzer 26.12.2026: Ja): Ein Programm teilt keinen Irrtum mit einem Sprachmodell. Der Prüfer liest zuerst nur die Aufgabe, schreibt daraus das Programm und vergleicht erst dann mit der Lösung im Pool, Zelle für Zelle. Nie die Lösung in das Programm übernehmen.
  1. **Schreibtischtests:** alle 24 `trace`-Fragen; dazu Pseudocode in M04-012, M04-106, M04-502, M04-503, M04-751, M04-993, in den sechs `code`-Fragen mit Pseudocode, den `struktogramm`-Fragen und den `baukasten`- und `fehlersuche`-Fragen mit Programmablauf (Themen „Programmiersprachen …“ und „UML & Schreibtischtest“). Bei `fehlersuche` zeigt der Lauf, dass die Fassung mit Fehler falsch und die berichtigte richtig arbeitet. Auch Grenzwerte: leere Liste, ein Element, gleiche Werte.
  2. **SQL** (M04-988, M04-989 und SQL in Kurs 04): Tabellen in `sqlite3` aus Python anlegen, Abfrage ausführen.
  3. **Konsole:** 24 Fragen, 12 Linux, 12 Windows. Linux-Befehle samt jeder akzeptierten Schreibweise in einer Shell in einem Wegwerf-Ordner ausführen, nichts am System ändern und keine fremden Rechner ansprechen; fehlt ein Programm, die Handbuchseite nehmen. Windows geht hier nicht: jede akzeptierte Schreibweise per `WebSearch` gegen die Microsoft-Anleitung, sonst „nicht ausgeführt“.
  4. **IP und Subnetz:** alle Fragen, die eine Adresse, Maske oder Hostzahl ausrechnen lassen (Themen Subnetting, IP-Adressierung, DHCP, Konsole), mit Pythons `ipaddress`, auch IPv6; dazu Zahlensysteme und Datenmengen.
  5. **Kurs:** Rechenbeispiele, Befehlsausgaben und Codebeispiele aus Kurs 03, 04, Formelsammlung und Spickzettel genauso.
  Skripte nach `$D/ausfuehrung/`, sie enden mit rc 1 bei Abweichung. Je Skript eine Gegenprobe mit einer absichtlich falschen Lösung, die rot werden muss. `funde/Z11.md`: je Gruppe geprüft, ausgeführt, abweichend, nicht ausführbar mit Grund. Funde nach `fuer_c.md`, K2 behebt sie.
