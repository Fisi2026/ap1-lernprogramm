# Große Prüfung Dezember 2026 – Auftrag für jeden Cloud-Lauf

Nutzer-Auftrag vom 21.12.2026 (drei Fragerunden in der Leit-Sitzung, Konto web.de). Jeder Lauf ist eine frische Cloud-Sitzung ohne
Vorwissen; der Stand steht nur auf dem Zweig `pruefung/2026-12`. Niemand sitzt am Rechner: nie eine Frage stellen, nie auf Antwort warten.
Unklares kommt nach `offen.md`, dann weiter.

## 1. Entscheide des Nutzers
- Umfang in der Reihenfolge der drei Listen `stand.txt`, `stand_b.txt`, `stand_c.txt`: alle Fragen und Fälle, Lehrtext und Katalog, App, Regeln und Werkzeuge.
- Selbst ändern erlaubt: Fragen neu fassen, neue Fragen schreiben, doppelte entfernen, Lehrtext berichtigen,
  App-Fehler beheben, Aussehen und Bedienung verbessern.
- Alles nur auf dem Sammelzweig. Kein PR, kein Merge, kein Push auf main, kein Release, kein Version-Bump: live entscheidet der Nutzer am Ende.
- **Fragetyp nicht wechseln, nur vorschlagen** (22.12.2026): ID, alter und neuer Typ, Grund und fertige neue Fassung nach `typvorschlaege.md`.
- **Doppelt prüfen** (22.12.2026): Jede geänderte Frage wird ein zweites Mal unabhängig geprüft (Z-Pakete). Der Nutzer sieht danach nur die
  wichtigen: geänderte Lösungen, neue und gelöschte Fragen, Uneiniges. Dafür muss die Spalte `Art` stimmen.
- Opus prüft und schreibt, Sonnet prüft jeden Fund und jede Änderung gegen.
- Das Wochenlimit beider Konten darf ganz verbraucht werden, und es soll so schnell wie möglich fertig werden, ohne Abstriche an der Qualität (22.12.2026).
  Darum arbeiten drei Spuren gleichzeitig (Abschnitt 2); fällt ein Konto aus, übernimmt das andere (regelt `lauf.py`).
- **Der Rest läuft nur auf gmail** (24.12.2026, web.de am Limit): gmail arbeitet in allen drei Spuren, `lauf.py start web.de` gibt 3 zurück (`PAUSE` in `lauf.py`).
- Eine Handy-Nachricht am Tag. Sind alle Pakete fertig: Zweitprüfung und Schluss (Abschnitt 6).

## 2. Ablauf eines Laufs
`D=docs/befunde/pruefung_2026-12`, `<konto>` steht im Startauftrag.
**Drei Spuren** laufen gleichzeitig, jede mit eigener Liste und Sperre:
| Spur | Dateien | Inhalt | zuerst |
|---|---|---|---|
| A | `stand.txt`, `sperre.json` | Fragen, Rechenwege, neue Fragen, ein Teil der Tipps, Tests und Vergleich (CR1, GV1, X06) | gmail, wenn C und B besetzt sind oder nichts Freies haben |
| B | `stand_b.txt`, `sperre_b.json` | Lehrtext, Recherche, Stichprobe, Listen, Tipps, Werkzeuge (WK1) | gmail, wenn C besetzt ist oder nichts Freies hat |
| C | `stand_c.txt`, `sperre_c.json` | Bewertung, App, Code, Sicherheit, alle Kontrollen | gmail |

`lauf.py start` weist die Spur zu, alle weiteren Befehle kennen sie. Wo unten „`stand.txt`“ steht, ist die Datei der eigenen Spur gemeint; Stand- und Sperrdateien der
anderen Spuren nie von Hand ändern. Abhängigkeiten kennt `lauf.py` (`BRAUCHT`), darum kann es Pakete überspringen. Steht eine Voraussetzung auf `klemmt`, ihr Ergebnis nicht annehmen: im eigenen Paket kurz selbst messen, sonst
ohne neue Inhalte abschließen und das nennen. Druckt es „MITCOMMITTEN“, alle drei Stand-Dateien zusammen committen. Meldet es „NICHTS FREI“, den Lauf sauber beenden.
Damit sich die Spuren nicht stören: `v2/`, `BERICHT.md`, Sollwerte in `check.sh` und alles unter `neu/src` ändert nur Spur C (Ausnahme: CR1, GV1 und X06 legen aus Spur A dort Testdateien an, möglichst als neue Dateien; App-Code ändern sie nicht, Fehler darin kommen mit Beleg nach `fuer_c.md`). `sollwerte.env` zieht jede Spur nach, wenn eine gewollte Ergänzung die Testzahl erhöht. Braucht ein Paket aus A oder B dort etwas, kommt es als
Zeile nach `fuer_c.md`; jedes Kontroll-Paket arbeitet diese Liste ab. In Pool- und Kursdateien nur die Zeilen des eigenen Pakets ändern, nie eine Datei neu formatieren
oder umsortieren. **Erzeugte Dateien** (`neu/src/kern/tabellen/`, `neu/src/server/fragen-ids.ts`) erzeugen A und B nie; das macht jedes Kontroll-Paket (Abschnitt 5).
Gelöschte oder neue Fragen, die in `neu/src` oder `pool/sets/` namentlich stehen, nach `fuer_c.md`. Bricht die eigene Prüfung an fremder Arbeit, nicht reparieren, sondern in `fuer_c.md` eintragen und weitermachen, solange `pruef_push.sh` grün ist.
1. `git fetch origin && git switch pruefung/2026-12 && git pull --ff-only`. Dann `python3 $D/lauf.py start <konto>`.
   Rückgabewert 3 = Sitzung sofort beenden, ein Satz genügt, nichts lesen, nichts einrichten.
2. `git config user.name Fisi2026`, `git config user.email 304312238+Fisi2026@users.noreply.github.com`. Dann `python3 $D/lauf.py naechstes`,
   committen, `bash $D/hoch.sh`. Rückgabewert 3 heißt: Ein anderer Lauf hat diese Spur, beenden.
3. Nur lesen, was das Paket braucht: Fragen/Lehrtext → `regeln/pool.md` und `regeln/messen.md` ganz; App → `EINSTIEG.md`, `SCHIENE_NEU.md`,
   passende `.claude/rules/`; dazu `lehren.md` hier. Der Skill `fisi:fisi-lernapp` und `tools/start.sh` gelten für diese Läufe nicht, ebenso nicht
   `check.sh` vor jedem Commit (statt dessen `pruef_push.sh`; der volle Lauf steht in den Kontroll-Paketen), `BUILD_LOG.md` und die Übergabe in Issue #3.
4. Paket bearbeiten (Abschnitt 3–5), Funde nach `$D/funde/<paket>.md`, jede Änderung als Zeile in `aenderungen.txt`,
   `python3 $D/lauf.py fertig <paket> "<Ergebnis mit Zahlen>"`, `python3 $D/lauf.py puls`, committen, pushen.
   **Lebenszeichen:** Nach 75 Minuten ohne gepushten Puls hält der nächste Lauf diesen für tot und übernimmt; eigene Arbeit ist dann verloren. Darum bei jedem Paket über
   20 Minuten alle 20 bis 30 Minuten `bash $D/puls.sh`. Das geht jederzeit, auch mit unfertiger Arbeit und rotem `check.sh`, denn es fasst den Arbeitsbaum nicht an.
   Lange Befehle (`check.sh`, Bau, Suiten) im Hintergrund starten und zwischendurch `puls.sh` rufen. Lauffähige Zwischenstände zusätzlich committen und mit `hoch.sh` sichern.
   `puls.sh` rc 3: wie bei `hoch.sh` eigene Arbeit verwerfen, beenden; rc 1: nochmal. War `pruef_push.sh` länger rot, vor `hoch.sh` nochmals `lauf.py puls` und committen.
   **Sammellisten** (`offen.md`, `fuer_c.md`, `lehren.md` …): nie bestehende Zeilen ändern, sondern unten anhängen, auch „erledigt: …“; mehrere Spuren schreiben hinein.
5. Nächstes Paket, solange der Kontext unter etwa der Hälfte liegt. Danach erst `lauf.py meldung`, dann `python3 $D/lauf.py frei`,
   beides zusammen committen, pushen, Sitzung beenden;
   der nächste stündliche Lauf macht weiter. Keine Wartezeiten, keine eigenen Zeitpläne, keine weiteren Sitzungen.

**Commit und Push:** Nur eigene Pfade adden,
`bash tools/gitc.sh commit -F <datei>` (Nachricht endet mit `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`), dann
`bash $D/hoch.sh`. Es fährt `pruef_push.sh` (Rot erst beheben), pusht und holt die Arbeit der anderen Spuren dazu, wenn sie schneller war. „Pushen“ heißt überall
dieses Skript. rc 3: eigene Arbeit verwerfen, beenden. rc 4: `git rebase origin/pruefung/2026-12` von Hand (weiter mit `GIT_EDITOR=true git rebase --continue`), beide Änderungen erhalten, betroffene Fragen neu lesen, dann nochmal.
rc 5: Ist nur `naechstes` in den lokalen Commits, `git reset --hard origin/pruefung/2026-12` und neu aufrufen (war es der erste Push, auch `lauf.py start <konto>` neu); steckt fertige Arbeit darin, wie rc 4 zusammenführen (steht das eigene Paket dort inzwischen auf `verschoben` oder `klemmt`: verwerfen). Darum `fertig` immer pushen, bevor `naechstes` läuft. rc 1 „nicht committet“: neue Berichte und Dateien
mit adden, Hilfsdateien löschen. **Rot erst nach dem Zusammenführen** behebt der Lauf, der pushen will, auch wenn fremde Arbeit beteiligt ist (häufig: Obergrenzen in
`tests/test_didaktik.js` auf den gemeinsamen Ist-Wert nachziehen, nie anheben).
`gitc.sh push` gilt hier nicht: Es verlangt den vollen Prüflauf und legt einen PR auf main an. Nie `--force`.
Bricht ein Lauf am Limit ab, ist nur das laufende Paket verloren.

**Meldung:** am Ende eines Laufs `python3 $D/lauf.py meldung`; bei JA `PushNotification` mit höchstens drei kurzen Sätzen: Pakete fertig von
gesamt, Funde und Änderungen, was klemmt. Ausnahme sofort: ein Paket steht neu auf `klemmt` oder Push/Einrichtung scheitert.

**Öffentlich:** Das Repo ist öffentlich. Keine Namen, Adressen, Rechnerpfade, keine wörtlichen Prüfungs- oder Buchtexte. **Ausnutzbare Lücke** (Pakete SI, CR,
EA und jedes andere): Steckt sie auch in `origin/main`, ist die Live-Seite noch offen. Dann weder Korrektur noch Test noch Beschreibung pushen, auch nicht in Commit,
`funde/`, `aenderungen.txt` oder Handy-Nachricht. Auf dem Zweig steht nur „1 Fund, Einzelheiten in der Sitzung“; die Einzelheiten samt Korrektur stehen in der letzten
Nachricht des Laufs, dazu sofort eine Handy-Nachricht „Sicherheitsfund, bitte Leitung fragen“. Diese Regel geht jeder Belegpflicht vor. Nur auf dem Zweig neu Entstandenes beheben.

## 3. Fragen prüfen (F, C, D, N; Gegenprüfung und Belegregeln gelten für jedes Paket, das Fragen oder Lehrtext ändert)
Jede Frage vollständig lesen: `node tools/pool_query.js` bzw. den Block aus der Pool-Datei. Zuerst selbst lösen, dann mit der Lösung vergleichen.
| Punkt | Frage |
|---|---|
| Richtigkeit | Stimmt die Lösung? Ist sie die einzig richtige? Rechnung mit Skript nachgerechnet, Einheiten und Rundung klar? |
| Sinn | Prüft sie etwas, das in der AP1 zählt, ist die Situation glaubwürdig und ohne Rätselraten lösbar? |
| Fragetyp | Passt der Typ zum Lernziel und zur Prüfung, oder prüft ein anderer besser? |
| Falsche Antworten | Plausibel, eindeutig falsch, ähnlich lang, ohne Hinweis auf die Lösung? |
| Erklärung | Sagt sie, warum richtig und warum die anderen falsch? Stimmt sie selbst? |
| Bewertung | Erfassen Punkteliste, Schreibweisen und Zahlenformate normale richtige Antworten? |
| Verweis | Zeigt er auf eine Stelle, die den Begriff wirklich behandelt? |
| Aktualität | Gesetz, Norm, Preis, Version: per Websuche mit Quelle prüfen |
| Sprache, Stufe | Rechtschreibung, Verständlichkeit, Schwierigkeit und AP1/AP2 richtig eingeordnet |

- Nur ändern, was messbar besser wird: Der Fund nennt den Mangel, der Beleg Kursstelle, Rechnung oder Quelle. Eine gute Frage bleibt, wie sie ist;
  „geprüft, ohne Fund“ ist ein volles Ergebnis. Entscheide in `regeln/pool.md` Abschnitt 3, 7 und 8 gelten weiter.
- **Frühere Entscheide gehen vor:** Vor jedem Paket, das etwas neu schreibt, umstellt oder umbaut, in `entscheide/`, `regeln/`, `docs/befunde/BEFUNDE_*.md`, `docs/plaene/` und am Code nach „Nutzer-Entscheid“ zum
  Thema suchen. Widerspricht die Paketzeile einem Entscheid oder dem, was der Code heute tut, gilt der Entscheid; Paket sinngemäß erfüllen, Abweichung in `funde/` und `offen.md` nennen.
  Bei mehreren Entscheiden zum selben Thema gilt der jüngste; „Bauen erlaubt“ in Abschnitt 8 (22.12.2026) geht älteren Streichungen vor, auch der des Lernplans vom 15.07.2026.
- **Nicht AP1 (Katalog 2025, Entscheide 17.12.2026 und FQ-1):** jedes Thema, dessen Fragen im Pool `wichtigkeit.ap1` 0 haben, dazu Struktogramm und PAP (Stand heute: RAID, SQL,
  ER-Modell und Datenbanken, Normalformen, Netzwerktopologien, IDS/IPS, Vertragsanbahnung, ganz M08). Dazu keine neue Frage, kein Fall, keine Aufgabe in PS1–PS3; Bestand und Stufe
  bleiben. Texte, die etwas anderes sagen (`00_Themenuebersicht.md` Zeile 64, Kursdatei 04 Zeilen 7, 1500, 1655, 1699, 1705, Kursdatei 03 um Zeile 128 beim Stern, Spickzettel beim ER-Modell),
  berichtigen L04, L03 und L99. Zu Netzwerktopologien zählen auch VLAN, NAT/PAT, STP und DHCPv6. Ebenso nicht AP1: Netz-Firewall-Regelwerk und DMZ (E092),
  Verteilerhierarchie Primär-, Sekundär-, Tertiärbereich (E091); Personal Firewall, Patchpanel und Kabellängen bleiben AP1. Subnetting ist AP1 (17.12.2026), `SCHEMA.md` ist dort überholt.
- **Neue Fragen** tragen `wichtigkeit` {ap1, ap2, grund}, ap1 mindestens 1, und `wissenspunkt` {id, naehe}; `tools/wichtigkeit.py --pruefe` und `tools/wissenspunkte_pruefen.py --pruefe`
  müssen grün sein, PR1 baut beides in die Fragenwerkstatt ein. `ap1` ab 1 nur, wenn der Katalog genau diesen Stoff nennt (E087): `grund` nennt die Katalogstelle einer vorhandenen Frage zum selben Stoff
  oder eine, die `docs/befunde/BEFUNDE_BUCH_KATALOG.md`, `QUALITAET_*.md` oder `00_Themenuebersicht.md` für AP1 nennt; gibt es keine, nach `offen.md` statt schreiben.
  Fälle tragen beide Felder nicht; dort jede Teilaufgabe von Hand gegen „Nicht AP1“ prüfen. Abkürzung ohne Lexikoneintrag in der Frage ausschreiben, Eintrag nach `fuer_c.md`.
- **Gegenprüfung vor dem Eintragen:** ein Subagent (`general-purpose`, `model: "sonnet"`) je Paket bekommt Fragen, Funde und neue Fassungen,
  löst jede geänderte Frage selbst und antwortet je Fund mit bestätigt/widerlegt samt Grund. Widerlegtes wird nicht umgesetzt. Bleiben beide
  uneins, kommt es mit beiden Gründen nach `offen.md`.
- **Gesetz, Norm, Standard, Preis, Version als Beleg:** vor der Änderung per `WebSearch` nachschlagen und die Fundstelle (Adresse) in die Spalte
  Beleg schreiben. Findet sich keine, steht dort „angenommen“, und die Frage kommt zusätzlich nach `offen.md`.
- Gleiche ID behalten, Typ nicht ändern. Löschen nur mit `tools/frage_loeschen.py` und nur, wenn eine bessere Frage dasselbe Lernziel deckt;
  im Zweifel stehen lassen und nach `offen.md`.
- Neue Fragen: für Lücken aus L-KAT und in den Paketen RT, ZF, E, G, PS, NEU, höchstens 10 je Paket (ZF1: 15), Zahlen und Firma eigen, nach den Pool-Regeln.
- Nach Pool-Änderungen `node tools/validate_pool.js` und die betroffene Suite (`bash tools/suite.sh <name>`).
- Eine Fehlerart, die mehr als einmal vorkommt, als Zeile in `lehren.md` und poolweit nachsuchen.

`aenderungen.txt` (Tabulator-getrennt): Zeit, Paket, ID, Art (`loesung` `bewertung` `text` `neu` `geloescht` `verweis` `tippfehler` `tipp` `stufe` `kurs` `app` `aussehen` `regel`), Feld,
vorher und nachher (je höchstens 200 Zeichen), Grund, Beleg. `bewertung` = Punkteliste, Pflichtbegriffe, akzeptierte Antworten; `regel` = Prüfregel oder Test; bei `kurs` steht in ID der Dateiname
(`03_….md`, auch Kurzseiten mit ihrer Kursnummer). Prüfungssatz: Art `app`, ID `PS1`, jede neue Frage darin eine eigene Zeile `neu`. Glossar, Abkürzungen und Bewertungscode: Art `app`.
Jede ID einzeln nennen, nie einen Bereich („M01-002 bis M01-054“).
Danach sieht der Nutzer durch – ohne Zeile keine Änderung.

## 4. Lehrtext und App
- Lehrtext: abschnittsweise lesen; Fachfehler, Veraltetes und Widersprüche zu den Fragen mit Beleg berichtigen, sonst nichts umschreiben. L01–L08 dürfen zusätzlich
  Fachwörter erklären, lange Sätze teilen, Zwischenschritte und Warnkästen ergänzen; die Aussage bleibt gleich, nichts Richtiges fällt weg, je Änderung eine Zeile `kurs`.
- App-Fehler: erst nachstellen, dann ein Test, der rot ist, dann beheben. Aussehen: Bild vorher und nachher im Browser ansehen
  (390 und 1280 px; die App hat nur ein dunkles Aussehen, kein helles bauen), nur im bestehenden Stil verbessern, keine neuen Farben, Schriften oder Abhängigkeiten.
- **Für alle Pakete:** `.github/`, `check.sh`, `tools/hooks/` und `tools/gitc.sh` nie ändern, nur messen und vorschlagen (auch X17, PR1, RG1; neue Prüfregeln als
  eigene Suite oder in vorhandenen Suiten). Sollwerte in `check.sh` nur nachziehen, wenn Abschnitt 5 es verlangt.
- Mutationstest nie starten, Workflows nicht von Hand auslösen, GitHub-Issues und PRs nicht anlegen, ändern oder schließen.

## 5. Kontrolle (K)
Kontroll-Pakete sind K, KX, KZ, KE und X19, alle in Spur C.
**Zuerst** `python3 tools/build_kurs.py`, `python3 tools/build_spick.py`, `node tools/melde_ids.js` und alle offenen Punkte aus `fuer_c.md`, dann der Rest.
Einrichten (auch für App- und Code-Pakete): `npm ci` in Wurzel, `neu/` und `.tooling/`; `pip install -r tools/requirements-werkzeuge.txt`; bei neu/ `cd neu && npx vite build`. Dann
`env -u CLAUDECODE -u AI_AGENT bash check.sh` im Hintergrund. Sollwerte (Zahl der Fragen je Typ usw.) nachziehen, wenn die Änderung gewollt ist;
eine Prüfregel nie abschwächen, damit sie grün wird.
**KX7, KZ0, KE1, KE2, LG1 und X19** fahren zusätzlich, was sonst nur GitHub fährt (`.github/workflows/ci.yml`; auf dem Sammelzweig läuft es nie): `check.sh` mit `CI=true` davor
(Testabdeckung), nach dem Bau `PW_KANAL=chrome node tools/sichtpruefung/rauch.js` und `PW_KANAL=chrome node tools/sichtpruefung/axe.js`, dazu `bash tools/semgrep/scan.sh` (Einrichtung wie im
Job `semgrep`). Fehlt Chrome: `npx playwright-core install chrome`. Rot beheben; Schwellen und `axe_grenzen.json` nie lockern. Lässt sich eine davon nicht starten, steht sie mit Grund in
`BERICHT.md` und `livegang.md` als „nicht gemessen“, und die Ampel ist dort höchstens Gelb. Ergebnis und Commit in `funde/K<n>.md`. Bleibt Rot übrig, die Ursache nach `offen.md`.

## 6. Zweitprüfung und Schluss (ganz am Ende, Nutzer-Entscheid 22.12.2026)
`BERICHT.md` wird bei jedem Kontroll-Paket nachgezogen, damit nie ein Bericht fehlt; was in `offen.md` als entschieden steht, dort streichen.
**Beginn:** seit 23.12.2026 (Nutzer-Entscheid „Ja, umbauen“) laufen die Z-Pakete in A und B neben den letzten App-Paketen in C. Ab 25.12.2026 um 00:00 UTC setzt `lauf.py naechstes` offene Pakete selbst
auf `verschoben`; im Bericht nennen: Geprüfte Änderungen sind wichtiger als weitere.
1. **Die Pakete `Z001` … stehen schon in den Listen**, erzeugt aus `aenderungen.txt` (Prüflauf davor: A8, voll grün; KX7 übernimmt KX4, KX6 und KZ0). Was X13, ZT1, FB1 und KX7 an Fragen oder Kursdateien ändern,
   legt `lauf.py naechstes` am Ende selbst als Nachtrag `Z201` … an. Aufteilung:
   Art `loesung` und `neu` zuerst, je 15 Fragen, reine Tipps je 40, dazu je geänderter Kursdatei ein Paket und zwei Prüfläufe `KZ1`, `KZ2` in Spur C. Darum muss jede Änderung mit
   richtiger ID (`M01-001`, `FALL-01c`) und Art in `aenderungen.txt` stehen, Tipps mit Feld `tipp`, Kursdateien mit Dateiname in der Spalte ID und Art `kurs`.
   Geprüft wird jede Frage in ihrer letzten Fassung mit allen Feldern, auch Tipp, Rechenweg und Punkteliste. Der Prüfer sieht nur die Frage, nicht den alten Grund. **Seit 23.12.2026, 15 Uhr gilt zusätzlich Abschnitt 13:** erst blind lösen, dann vergleichen; `Z2…` und `Z3…` nur mit Messung.
   Hier nur noch echte Fehler ändern (falsch, mehrdeutig, Lösung verraten, Bewertung lehnt Richtiges ab), nichts umformulieren. Wird dabei etwas geändert, prüft es
   ein anderer Subagent im selben Paket gegen. Ergebnis je Frage in `zweitpruefung.txt`: ID, `bestaetigt` / `berichtigt` / `uneinig`, Grund.
2. Sind alle Z fertig, hängt `lauf.py naechstes` den Inhalt von `schluss.txt` an (dritter Blick, Endprüfung, Livegang-Probe, Freigabeseite, letzter Prüflauf; Abschnitt 11).
   Ab hier nur noch echte Fehler beheben. Jede Änderung prüft ein anderer Subagent im selben Paket gegen, danach laufen die betroffenen Suiten neu.
   Nach FS1 ändert sich keine Frage und kein Code mehr, außer X19 ist rot; dann Ampel und Freigabeseite nachziehen.
   Ist am 27.12.2026 um 00:00 UTC noch etwas davon offen: `lauf.py` verschiebt den Rest und gibt nur noch LG1, FS1 und X19 aus, danach CG. Wer dann noch an etwas anderem arbeitet: sofort sauber abschließen, Rest mit `teile` abtrennen. Die Ampel zeigt jedes Paket (außer CG) mit `verschoben`, `klemmt` oder noch `offen` mindestens als Gelb;
   bei Z-Paketen nennt die Freigabeseite die betroffenen IDs als nicht zweitgeprüft.
3. Erst wenn LG1, FS1, X19 und alle CG-Pakete auf `fertig` stehen, oder wenn `lauf.py naechstes` „ALLES ERLEDIGT“ meldet (klemmt etwas, dann im Bericht nennen, was
   klemmt), eine leere Datei `SCHLUSS` anlegen und pushen. Danach beendet `lauf.py` jeden weiteren Lauf sofort.

## 7. Faire Bewertung offener Antworten (B, P; Nutzer-Auftrag 22.12.2026: „Bewertung zu streng“)
Ziel: Eine sinngemäß richtige Antwort bekommt ihre Punkte, auch wenn das erwartete Schlagwort fehlt. Eine falsche bekommt sie weiterhin nicht.
- **B1:** Websuche nach Quellen zur Korrektur der AP1: Prüfungsordnung, Hinweise der IHK, ZPA und AkA, Korrekturrichtlinien, Berichte von Prüfern.
  Fragen: Punkte je Teilaspekt, sinngemäße Antworten, Folgefehler, „nennen“ gegen „erläutern“, zu viele Nennungen, Stichworte statt Sätze,
  Rechtschreibung. Nach `BEWERTUNG.md`: Regel, Quelle mit Adresse, belegt oder angenommen, und was daraus für die App folgt. Nur sinngemäß, keine
  Prüfungstexte abschreiben.
- **B2:** Stand lesen: `neu/src/kern/freitext.ts`, `freitext-synonyme.ts`, `neutypen/begriffe.ts`, `neutypen/punkteliste.ts`, `tools/mess_freitext.js`,
  `docs/befunde/ZUGPROBE_2026-12.md` (Stichwortsalat galt bei 151 von 151 Fragen als richtig). Die App schlägt Punkte vor, der Lerner bestätigt.
  Testsatz für 40 Fragen quer durch die Themen, geschrieben von einem Subagenten, der nur die Frage sieht, nicht die Schlagwörter: je 3 richtige in
  eigenen Worten, 1 halbe, 2 falsche, 1 Wortsalat. Ein zweiter Subagent urteilt wie ein Prüfer nach BEWERTUNG.md. Als `bewertung_testsatz.json`
  sichern, danach nicht mehr ändern. Messwerte: zu Unrecht abgelehnt, zu Unrecht anerkannt.
- **B3:** Wege vergleichen und den besten umsetzen: mehr Umschreibungen je Kernpunkt, Kernpunkt statt Pflichtwort, Folgefehler, klare Anzeige „nicht
  erkannt, prüfe selbst“ statt „falsch“, leichteres Bestätigen neben Kernpunkt und Musterlösung. Die Kalibrierung in `freitext.ts` darf dafür
  geändert werden, `freitext.gleichheit.test.ts` dann mit Begründung nachziehen. Abnahme am Testsatz: zu Unrecht abgelehnt deutlich weniger, zu Unrecht
  anerkannt nicht mehr als vorher; vorher und nachher in `funde/B3.md`. Bewertung durch eine KI im Netz nur als Vorschlag nach `funktionen.md`
  (Kosten, Datenschutz, Offline), nicht bauen.
- **P:** je Frage die Kernpunkte nach BEWERTUNG.md, übliche Umschreibungen und Punkte prüfen und ergänzen; je Frage 3 richtige und 2 falsche Antworten
  durch die Bewertung schicken. Bis B3 fertig ist, ergänzen F-Pakete nur Begriffe und bauen an der Bewertung nichts um.
- **T:** jede Rechenfrage: vollständiger Weg mit Formel, Einsetzen, Zwischenwert, Einheit; Erklärung nennt den typischen Fehler und sein falsches Ergebnis.
- **G:** neue Fälle stehen als `neu` in `aenderungen.txt` und zusätzlich mit einem Satz in `offen.md`, weil der Nutzer sie einzeln freigibt.

## 8. Entscheide und Zusatzpakete vom 22.12.2026
- **U1:** (a) Löschen mit `tools/frage_loeschen.py`: M03-025, M03-741, M03-971, M03-973. Die anderen vier Paare (M04-901/940, M07-921/922, M04-007/313,
  M03-854/933) bleiben. (b) Blickwinkel (M03-206, M03-609, M03-610, Kurs 03): beide Werte nennen, 30–35° nach ASR A6 und 15–20° als verbreiteten älteren Wert;
  keine Frage verlangt einen genauen Wert, die Lösungen bleiben. Fundstelle vorher selbst nachschlagen. (c) OEM (M04-008, M04-021, M04-055, FALL-01c, Kurs 04):
  ein Satz, dass Prüfungen „an die Hardware gebunden“ erwarten, der Weiterverkauf nach BGH I ZR 244/97 aber erlaubt ist; Lösungen bleiben. (d) § 38 BDSG und
  72 Stunden: nur beobachten. In `offen.md` je Punkt eine Zeile „entschieden: …“ anhängen.
- **Bauen erlaubt** sind genau diese Funktionen: Tipps, Handy-Navigation und Filter, Fehlerheft, ähnliche Aufgabe, Kurzübung, Abkürzungen trainieren,
  Fehlererklärung je Antwort, Lernplan, Fortschritt, Suche, Notizen und Lesezeichen, Kurzseiten und Formelsammlung, Übungsprüfung auswählen, Lernstand sichern.
  Vorhanden und auszubauen statt neu zu bauen: `Fehlerdeck`, `Glossar`, `Statistik`, `Tagesserie`, `Klausurvorbereitung`, `Einzelfrage`, `Rechner` in `neu/src/schirme`,
  `UntereLeiste` (`huelle/`), Filter in `Einstieg`, `Markiert` (= Lesezeichen), Feld `notizen` im Lernstand, `LernstandDatei` in `Einstellungen`. HA1, SN1 und RO1 prüfen und ergänzen nur;
  Laden ersetzt den Lernstand und mischt nicht (Entscheid 26.09.). Das Tor `CONFIG.gate` (30 Antworten) bleibt, UE1 und SN1 zeigen davor denselben Hinweis wie das Glossar. Zuerst nachsehen, was es davon
  schon gibt, und darauf aufbauen. Nur vorhandene Farben, Bausteine und Abhängigkeiten, alter Lernstand muss weiter ladbar sein (Test), Tastatur und
  390 px prüfen, Bild vorher und nachher ansehen, je Funktion Art `app` in `aenderungen.txt`.
- **DL1** umfasst auch die Bewertung (Feld `punkteliste*`, `schluesselbegriffe*`, `akzeptiert`): eine richtige Antwort in eigenen Worten muss Punkte bekommen.
- **DL, ST:** Subagent bekommt nur Frage und Antwortmöglichkeiten, nicht Lösung und Erklärung. Abweichung: selbst klären, Ergebnis nach `zweitpruefung.txt`.
  ST1 zieht alle 200 IDs auf einmal (Startwert 2026, Fragen ohne Eintrag in `aenderungen.txt`) nach `stichprobe.txt`;
  jedes ST-Paket prüft die nächsten 50 daraus. Fehlerquote nennen; erst nach ST4 über alle 200 Fragen auswerten.
  Nur Module mit mindestens 3 echten Fehlern und über 4 % kommen als neue F-Pakete (ab `F113`, je 30 IDs) in die eigene Stand-Datei direkt nach ST4.
- **BW1, BR6:** Testsatz wie in B2 mit anderen Fragen. Eine Änderung an der Bewertung gilt nur, wenn auf beiden Testsätzen
  „zu Unrecht anerkannt“ oder „zu Unrecht abgelehnt“ sinkt und keiner der beiden Werte steigt; sonst
  zurücknehmen und das Ergebnis berichten.
- **TI:** Der Tipp nennt den Denkweg oder die Formel, nie die Lösung oder ein Wort, das nur in der richtigen Antwort steht. Höchstens 160 Zeichen.
  In Simulation und Prüfungssatz gibt es keine Tipps.
- **Ablage:** Kurzseiten `kurz/kurz_01.md` bis `kurz_08.md`, Formelsammlung `kurz/kurz_99_formeln.md`, Prüfungstag `kurz/kurz_99_pruefungstag.md`; nie `0X_*.md` im
  Wurzelordner (bricht `build_kurs.py`). KS5 liest `kurz/*.md` direkt beim Bau ein oder ergänzt einen Gleichheitstest und trägt den Bau-Befehl in Abschnitt 5 ein. In `aenderungen.txt` steht der Dateiname in ID. Ein Z-Paket „Kursdatei NN“ prüft auch `kurz/kurz_NN*`.
- **AB1:** Neue Glossar- und Abkürzungseinträge deckt die Auswahl des Nutzers vom 22.12.2026 („Alle Abkürzungen und Fachbegriffe sammeln, einheitlich erklären“); sie stehen in der Freigabe.
  Das Kontroll-Paket gibt neuen Begriffen in `neu/src/kern/glossar.ts` das richtige Modul (nicht M09); ein Test belegt, dass jeder neue Begriff im Lexikon erscheint.
- **GW1:** Sollanteile mit Quelle zuerst festhalten, vorher und nachher je 1.000 Ziehungen messen. Nur übernehmen, wenn die Abweichung sinkt und kein Thema ausfällt;
  die M08-Abweichung (`regeln/pool.md` Abschnitt 7) bleibt. `pruefung.gleichheit.test.ts` darf dafür als bewusste Abweichung mit Begründung nachgezogen werden, wie dort für A130,
  ebenso `auswahl.`, `lernen.` und `tabellen.gleichheit.test.ts`; nur die gewollte Abweichung benennen.
- **QL (Nutzer-Auftrag 22.12.2026, abends):** Quellen der Kursänderungen nachlesen; nur mit Konto web.de, denn gmail darf WebFetch nicht nutzen (`lauf.py` gibt gmail diese Pakete nicht).
  Durchgehen: jede Zeile der genannten Pakete in `aenderungen.txt` und jede Zeile dazu in `offen.md`, die Gesetz, Norm, Standard, Zahl, Frist, Version oder Technik behauptet und deren Beleg
  nur Fachwissen, ein Suchtreffer oder eine nicht gelesene Adresse ist. Fundstelle mit WebFetch öffnen, Primärquelle zuerst (Gesetzestext, BSI, Hersteller, Herausgeber der Norm), und mit dem Satz im Kurs vergleichen.
  Je Aussage eine Zeile in `quellen_gelesen.txt` (Tab: Paket, Stelle, Aussage, Adresse, `stimmt` / `berichtigt` / `nicht gefunden`), nur sinngemäß, kein Zitat. Falsch oder ungenau: Kurs berichtigen
  und wie üblich in `aenderungen.txt` eintragen, denselben Satz in `kurz/` und im Spickzettel mitziehen; ist eine Lösung betroffen, gilt Abschnitt 3. Nicht gefunden: Satz bleibt, Punkt steht in `offen.md`.
  Klärt die Quelle eine Frage aus `offen.md`, dort „geklärt: …“ anhängen. Über Berichtigungen hinaus nichts ergänzen.
- **L, KS, BSP:** nichts Richtiges kürzen, Überschriften und Verweisziele behalten, Beispiele nachrechnen.
- **PS:** vorhandene Fragen und Fälle zusammenstellen, höchstens ein Drittel neu; neue einzeln in `offen.md`, weil der Nutzer sie freigibt.
  Je Satz eine Datei `pool/sets/uebung_1.json` bis `uebung_3.json`: vier Aufgaben wie `AP1_AUFGABEN` (`neu/src/kern/tabellen/pruefung.ts`), feste Reihenfolge, IDs von Fragen und
  Fall-Teilaufgaben (`FALL-01c`, a = erste; PA1 übersetzt in die Kennung der Simulation `FALL-01-t2`), je Aufgabe 20 bis 30 Punkte, Summe 100, kein Ablaufdatum. PS1 legt das Format fest, PS2 und PS3 übernehmen es.
  Jede Frage steht in der Aufgabe, die `aufgabeVon` (`neu/src/kern/pruefung.ts`) ihr gibt, und hat einen Typ, den die Simulation zieht (`simtypen.ts`; also kein `code`).
  Nur Fragen mit `imTeil(f, "ap1")`, kein M08, kein M09, etwa 40 je Satz;
  innerhalb einer Aufgabe zählen alle Fragen gleich.
- **PA1:** die drei Sätze in der **Prüfungssimulation** auswählbar machen: Uhr immer 90 Minuten, auch bei anderem `simDauerMin` (Test), Ergebnis und Note wie dort, keine Tipps. Nicht in der Klausurvorbereitung, denn die ist
  seit dem 28.11.2026 ausgeblendet und zieht zufällig. Ein Test belegt je Satz: alle IDs gefunden, Teil AP1, Typ und Aufgabe passend, Summe 100, Satz sichtbar und startbar.
- **FS1:** eine Datei ohne fremde Quellen: geänderte Lösungen, neue und gelöschte Fragen, neue Fälle und Prüfungssätze, Uneiniges, Typvorschläge; je Eintrag
  vorher, nachher, Grund, Beleg; Filter nach Art und Modul. Dazu je ein eigener Teil: Kurs, App und Aussehen (mit Bild), Bewertung (Art `bewertung` sowie alte Zeilen mit Feld `punkteliste*`,
  `schluesselbegriffe*`, `akzeptiert`), Prüfregeln. Tipps, Stufen und reine Textkorrekturen als Zahl mit aufklappbarer Liste.

## 9. Vollprüfung der Bewertung (BR; Nutzer-Auftrag 22.12.2026)
Frage des Nutzers: Wie können wir die Bewertung anders oder besser machen? Antwort mit Recherche, Messung und Testprüfungen, nicht aus dem Gedächtnis.
- **BR1:** mindestens 12 Quellen, Primärquellen zuerst (Studien, Dokumentation), je mit Adresse und Datum. Vergleichen: Schlagwörter mit Umschreibungen, unscharfer
  Wortvergleich, Wortstamm und Verneinung im Deutschen, Kernaussagen als Checkliste, Satzähnlichkeit mit kleinem Modell im Browser, Bewertung durch
  ein Sprachmodell, geführte Selbstbewertung, Mischformen. Je Verfahren: Genauigkeit laut Quelle, Deutsch, ohne Netz, Größe, Kosten, Datenschutz, Aufwand,
  bekannte Fehler (Wortsalat, Verneinung). Nach `bewertung_recherche.md`.
- **BR2:** Erwartungshorizont, Punktvergabe in halben Schritten, Zweitkorrektur, Folgefehler, Ermessen; dazu, was Lernende nachweislich weiterbringt
  (Rückmeldung je Kernpunkt, Selbstbewertung mit Muster). In dieselbe Datei. Fremde Prüfungs- und Korrekturtexte nie abschreiben.
- **BR3, BR4:** für jeden der 28 Typen eine Zeile: heutige Regel (Datei und Zeile), Regel nach BEWERTUNG.md, Probe mit richtig, teilweise und falsch,
  Urteil fair, zu streng oder zu mild. Klare Fehler mit rotem Test beheben; Geschmacksfragen nach `offen.md`.
- **BR5:** gleiche Antworten, gleiche Maßzahlen für alle Verfahren: zu Unrecht abgelehnt, zu Unrecht anerkannt, Wortsalat, mittlere Punktabweichung zum Prüfer.
  KI-Urteil: Subagenten mit `model: "haiku"` und `"sonnet"` sehen nur Frage, Kernpunkte und Antwort, nicht das Prüferurteil. Das misst, was eine KI hinter
  der App brächte, ohne sie einzubauen. Satzähnlichkeit nur als Versuch außerhalb der App; ein Modell oder Paket kommt nicht ins Repo.
- **BR6:** nur Verfahren ohne Netz, Kosten und neue Abhängigkeit einbauen. Alles andere mit Messwert, Kosten und Datenschutz als Vorschlag nach `funktionen.md`.
- **BR7** misst zuerst beide Testsätze neu. Ist „zu Unrecht anerkannt“ höher als nach BR6, die verursachenden Umschreibungen aus P01–P08 zurücknehmen und die Fragen neu proben.
- **BR7, BR8:** je Testprüfung eine volle Simulation der App ziehen. Drei Subagenten schreiben Antworten als schwacher, mittlerer und starker Prüfling, ohne
  Lösungen zu sehen. Ein weiterer korrigiert wie ein Prüfer, ohne das App-Ergebnis zu kennen. Vergleich je Frage und Gesamtpunkte; Ziel: höchstens 5 von 100 Punkten
  Abstand. Selbstbestätigung einmal ohne Eingriff und einmal ehrlich ausgefüllt messen.
- **BR9:** eine Seite in einfacher Sprache: Was ist jetzt fair, was nicht, was brächte eine KI in Zahlen, was sollte der Nutzer entscheiden.
Grenze offen nennen: Testantworten und Prüferurteile stammen von einer KI, nicht von echten Prüflingen und Prüfern.

## 10. Code, Sicherheit und übrige Zusatzpakete (Nutzer-Auftrag 22.12.2026)
- **CR0:** Websuche, mindestens 12 Quellen mit Adresse: typische Fehler in von KI geschriebenem Code (Studien, Sicherheitsberichte), OWASP Top 10 und ASVS,
  React, Cloudflare Workers. Daraus `code_pruefliste.md`: Fehlerart, Suchweg in diesem Repo, Beleg. Mindestens: erfundene oder veraltete Schnittstellen,
  verschluckte Fehler, Tests, die nur die Umsetzung nachsprechen, doppelte Hilfsfunktionen, tote Zweige, unnötige Schichten, falsche Kommentare, fehlende
  Prüfung von Eingaben, Wettläufe, unnötige Pakete.
- **CR1 vor CR2–CK2:** zuerst Tests, dann ändern. Ein neuer Test muss bei einem eingebauten Fehler rot werden.
- **CR2, CR3, SI1, SI2:** je Fund Datei:Zeile, Auslöser, Wirkung; ein Sonnet-Subagent bestätigt durch Nachstellen. Klare Fehler mit rotem Test beheben.
- **SI1, SI2:** nur gegen einen lokal gestarteten Stand testen, nie gegen die Live-Seite, Cloudflare oder die echte Datenbank. Keine Einstellungen, Rechte, Workflows
  oder Geheimnisse ändern, nur vorschlagen. Offene Lücken nie öffentlich beschreiben (Abschnitt 2).
- **CK1–CK3, WK1:** kürzer nur, wenn es zugleich klarer ist. Gleiche Funktion: alle Tests vorher und nachher grün, kein Test gelöscht oder abgeschwächt (Ausnahme nur TA1), Bündel nicht
  größer. Schrittweise, je Schritt ein Commit. Kalibrierte Werte und Kommentare mit Begründung bleiben. Bericht: Zeilen vorher und nachher, was bewusst blieb.
- **SE:** Subagent schätzt nur nach dem Fragetext, ohne die alte Stufe. TI überspringt Fragen, die danach unter Stufe 3 liegen. TI1–TI19 bearbeiten nur ihre Liste;
  TI20 schreibt für seine Liste unabhängig von der Stufe und nimmt alle übrigen Fragen ab Stufe 3 ohne Tipp.
  Maßstab: 1 Begriff erkennen, 2 verstehen oder ein Rechenschritt, 3 auf einen Fall anwenden, 4 mehrere Angaben abwägen oder mehrschrittig rechnen (K2-E29).
- **L-KAT:** zuerst `docs/plaene/PLAN_INHALT.md`: Alle sieben Katalogbereiche sind seit 11.10.2026 durch, die Lückentabelle in `COVERAGE.md` ist vom Juli und überholt. Jeden Punkt am
  heutigen Pool nachmessen (`node tools/pool_query.js suche`); die Katalogdaten selbst fehlen in der Cloud. Nur echte Lücken (Entscheid 10.10.2026). Eine kurze oder leere Liste ist ein
  volles Ergebnis; dann enden N1–N4 mit „keine Lücke“, und G1–G3 nehmen AP1-Themen, die noch keinen Fall haben.
- **KS, BSP:** AP2-Stoff steht getrennt unter „Nur AP2“, Kurzseite 08 trägt den Hinweis oben.
- **RT4** fragt in `offen.md`: Pseudocode-Fragen in die Simulation aufnehmen (Entscheid F4: ab 3 Fragen)?
- **PR1** steht vor allen neuen Fragen: N, RT, ZF, E, G und PS müssen das Werkzeug bestehen.
- **LG1:** `origin/main` in einen Wegwerf-Zweig ohne Push einmischen, Konflikte beschreiben, vollen Prüflauf fahren, Lernstand der Live-Fassung laden, Rückweg proben.
  Auch umgekehrt: einen Lernstand der neuen Fassung mit der Live-Fassung laden; Fehlerdeck, Statistik, Markierungen und Verlauf bleiben, sonst steht der Verlust in `livegang.md` und in der Ampel.
  Neue Datenbank-Migrationen (`ci.yml`) im Rückweg nennen. Ebenso: Mutationswert auf dem Zweig nicht gemessen, den ersten Nachtlauf nach dem Livegang lesen (Schwelle 91 %).
  `livegang.md`: Schritte für die Leitung samt Rückweg. Kein Merge auf den Sammelzweig, kein Livegang.
- **Umfang:** Schafft ein Lauf ein großes Paket nicht: `lauf.py teile <paket> "<was noch fehlt>"`, dann `fertig` für den erledigten Teil. Stand-Dateien nie von Hand ändern.
  Einzige Ausnahme sind neue F-Pakete nach ST4; danach `lauf.py --probe`.

## 11. Kürzen, Angriffsprobe und Endprüfung (Nutzer-Auftrag 22.12.2026)
Gemessen am 22.12.: App 29.024, tools/ 25.288, Tests 36.958 Zeilen; wörtlich doppelt ist fast nichts (42, 48 und 34 gleiche Sechs-Zeilen-Fenster). Kürzer wird
es durch einfacheren Aufbau, nicht durch Suchen nach Kopien. Keine Zielzahl: „nichts zu kürzen“ ist ein volles Ergebnis.
- **KR0, EP0:** je mindestens 10 Quellen mit Adresse und Datum. KR0 trennt echte von scheinbarer Kürzung (verschachtelte Ausdrücke, zu frühe Verallgemeinerung).
- **GV1 vor jedem CK** (Aufzeichnung und Vergleich gegen eine Kopie des Pools aus einem festen Commit, Kennung notieren; `hoch.sh` holt laufend fremde Pool-Änderungen)**:** Bewertung, Ziehung, Verbuchung, Generatoren, Freitext und alle 28 Typen mit festem Startwert, Eingaben richtig, teilweise, falsch, leer, kaputt.
  Aufzeichnung klein halten (Prüfsummen je Gruppe), vor jedem CK-Paket frisch ziehen, danach vergleichen. Jede Abweichung ist ein Fehler, nie die Aufzeichnung anpassen.
- **CK, WK1:** Ein Sonnet-Subagent, der das Ziel nicht kennt, beurteilt jede Änderung über 30 Zeilen: klarer, gleich oder schlechter. Nur „klarer“ bleibt. Kein neues Paket.
  CK3 beginnt mit zwei Typen; bringt das nichts, aufhören und berichten.
- **App-Pakete, FB1, X13, A7, EP:** nur den lokal gebauten Stand des Zweigs testen, nie die Live-Adresse; Melden nur gegen eine lokale Kopie.
- **CR1:** überlebende Mutanten nur aus dem jüngsten Nachtlauf lesen; nicht erreichbar: nach Testabdeckung und eingebauten Fehlern vorgehen und das nennen.
- **WK1:** Von jedem geänderten Werkzeug vorher und nachher `--probe` oder `--selbsttest` fahren; was nur `.github/workflows/` aufruft und keine Probe hat, bleibt. Nicht ändern: `tools/hooks/`, `tools/gitc.sh`, `check.sh`, `tools/stryker_lauf.sh`, `tools/plugin/`, `pruef_push.sh`, `lauf.py` und alles, was etwas sperrt.
- **TA1:** Ein Test fällt nur weg, wenn ein anderer denselben eingebauten Fehler nachweislich fängt; je Test beide Läufe notieren. Riegel- und Sicherheitstests bleiben.
  `*.gleichheit.test.ts` und `*.mutanten.test.ts` nicht löschen, nur vorschlagen (`docs/plaene/PLAN_REFERENZ_ABLOESEN.md`).
- **SI3:** nur auf 127.0.0.1 mit Wegwerf-Datenbank und Testschlüssel: Schadcode in Meldung, Import und Suche, Umgehen der Grenzen, Verwaltungsbereich ohne und mit falscher Anmeldung.
- **SI4:** vorher `git fetch --unshallow`, falls flach. Auf dem Zweig steht nur die Zahl der Funde; Commit und Art kommen in die letzte Nachricht des Laufs, der Wert nirgends.
  Verlauf nicht umschreiben. Ein echter Schlüssel ist eine Sofortmeldung ohne Einzelheiten.
- **EF1:** 15 Fehler in Fragen, 15 im Code, von einem Subagenten gewählt, den die Prüfer nicht kennen. Kopie außerhalb des Arbeitsbaums, nie committen oder pushen. Nicht Stryker.
  Je Lücke eine Prüfregel ergänzen oder die Grenze im Bericht nennen.
- **EP1, EP2** spielen mit leerem Lernstand und mit mehr als 30 Antworten.
- **EP1, EP2, EV1:** vorher lokal `build_kurs.py`, `build_spick.py` und den Bau laufen lassen, in Spur A und B das Erzeugte nicht committen (verwerfen). Nach `endpruefung.md`, je Punkt Ergebnis und Bild (Bilder nicht ins Repo; Ausnahme: FS1 nimmt sie selbst neu auf und bettet sie verkleinert in `freigabe.html` ein). EV1 baut `origin/main` lokal; Abweichungen ohne Eintrag in `aenderungen.txt` klären.
- **EA2, EA4 (Spur B), EV1 (Spur A):** Den Bau lokal machen und verwerfen, `neu/src` und `v2/` nicht ändern. App- und Code-Funde mit Beleg nach `fuer_c.md`, KE2 behebt sie.
- **EA1–EA4:** drei frische Prüfer mit getrenntem Kontext, sie bekommen weder Berichte noch Begründungen. Uneiniges nach `offen.md`.
  EA3 prüft zusätzlich jeden neuen oder geänderten Glossar- und Abkürzungseintrag fachlich.
- **LG1 zusätzlich:** Einmischen von main nur in einem eigenen `git worktree` außerhalb des Baums, dort nie `hoch.sh`. Livegang in mehreren kleinen Schritten mit Rückweg je Schritt, dazu eine Checkliste für die ersten sieben Tage: was ansehen, ab wann zurück.
- **FS1 zusätzlich:** oben Ampel je Bereich mit Beleg und eine Empfehlung: live, erst nachbessern oder nicht. Bis X19 steht oben „Letzter Prüflauf (X19) steht noch aus“
  und die Gesamtampel höchstens auf Gelb; erst X19 setzt beides auf das gemessene Ergebnis. Rot bei offenem Fachfehler, offener Lücke, rotem Test oder verlorenem Lernstand.
  Direkt unter der Ampel der Teil **„Deine Entscheide“**: jede noch offene Zeile aus `offen.md`, nach Thema gebündelt zu höchstens 15 Entscheiden in einfacher Sprache, wichtigste zuerst, je mit Empfehlung, Grund und was ohne Antwort geschieht.
  Entschiedenes und Geklärtes weglassen, die Einzelzeilen aufklappbar darunter; die Zahl der offenen Zeilen und der gezeigten muss übereinstimmen.
- **X19 zusätzlich:** Der Commit mit dem grünen Prüflauf ist der Stand für den Livegang; seine Kennung nach `livegang.md` und auf die Freigabeseite. Spätere Commits (CG-Pakete) gehören nicht dazu.

## 12. Werkzeugtest nach dem Plan (CG1 bis CG11; Nutzer-Auftrag 23.12.2026: „den Test, nachdem der aktuelle Plan durch ist, als neues Paket“)
Frage: Spart CodeGraph (`@colbymchenry/codegraph`, Landkarte des Codes, läuft lokal) bei uns Tokens, ohne dass Antworten und Änderungen schlechter werden? Beginnt erst, wenn X19 erledigt ist. 236 Läufe:
30 Fragen × 2 Arten × 3, 6 Aufgaben × 2 × 3, dazu 5 Fragen × 2 × 2 mit Opus.
Gehört nicht zur Freigabe: ändert weder Ampel noch `freigabe.html`, keine Frage, keinen Code, keine Einstellung. Geschrieben werden nur `cg/`, `funde/CG*.md`, eine Zeile in `offen.md` und der Stand.
- **CG1, Aufbau:** `cg/aufbau.sh` legt außerhalb des Repos zwei Kopien des Zweigs auf einem festen Commit an (Kennung notieren). In die Kopie „mit“: `npm install --prefix <temp> @colbymchenry/codegraph@1.6.7`, `CODEGRAPH_TELEMETRY=0`,
  `DO_NOT_TRACK=1`, dann `codegraph init --local-only`. Nie `codegraph install` (schreibt in Einstellungen und CLAUDE.md), nichts davon ins Repo. Lässt es sich nicht installieren: Grund nennen; alle CG-Pakete mit „nicht gemessen“ abschließen.
- **CG1, Index:** Dauer, Größe, erkannte Dateien je Sprache (`.ts`, `.tsx`, `.js`, `.py`, `.sh`), ob der gebaute Ordner `v2/` stört. Eine Datei ändern und einen Zweig wechseln: Was antwortet CodeGraph vor und nach `codegraph sync`?
- **CG1, Fragen:** 30 Stück mit Lösung nach `cg/fragen.json`, vor dem ersten Lauf festgelegt und danach nicht mehr geändert. 24 zum Code, je 6 der Arten: Wo steht es, wer ruft es auf, Ablauf von A nach B, was bricht bei einer Änderung.
  Darunter mindestens 6 mit TSX, 5 mit Python oder JavaScript in `tools/`, 3 mit `neu/src/server`; leicht, mittel und schwer gemischt. 6 zu Pool, Regeln oder Shell als Gegenprobe, weil CodeGraph dort wenig beitragen dürfte.
  Je Paket CG2 bis CG7 vier Code-Fragen und eine Gegenprobe. Lösungen mit `git grep` und Lesen belegen, nicht mit CodeGraph; ein Subagent prüft sie gegen.
- **CG1, Aufgaben:** 6 kleine echte Änderungen nach `cg/aufgaben.json`: 3 eingebaute Fehler finden und beheben, 2 Umbauten über mehrere Dateien, 1 kleine Ergänzung. Je Aufgabe ein Test, der vorher rot und mit der richtigen Lösung grün ist; der Subagent kennt den Test nicht.
- **Läufe (CG2 bis CG10):** jeder Lauf ein frischer Subagent (`general-purpose`, `model: "sonnet"`; CG10 `"opus"`), gleicher Wortlaut, Antwort höchstens 150 Wörter, Reihenfolge mit und ohne abwechselnd. „Mit“ arbeitet in der Kopie mit Index und bekommt
  zusätzlich nur den Satz, dass `codegraph explore`, `node`, `callers` und `impact` bereitstehen; `grep` und Lesen bleiben erlaubt. „Ohne“ arbeitet in der anderen Kopie, ohne das Werkzeug. Keiner darf den Ordner `cg/` sehen.
  Aufgaben: je Lauf eine frische Kopie, danach den verborgenen Test, `tsc` und die betroffenen Tests fahren. Alle Läufe einer Frage im selben Paket. Höchstens 6 Subagenten gleichzeitig.
  Je Lauf eine Zeile in `cg/laeufe_CG<n>.jsonl`: Frage, Art, Tokens, Werkzeugaufrufe, Dauer, ob CodeGraph benutzt wurde, Antwort. Fehlt eine Zahl, „nicht gemessen“, nie schätzen. Ein abgebrochener Lauf (Limit, Fehler) wird wiederholt und gezählt.
  Nach jeder Frage committen; reicht das Limit nicht, mit `teile` abtrennen.
- **CG11, Auswertung:** Ein Subagent beurteilt jede Antwort gegen die Lösung (richtig, teilweise, falsch), ohne zu wissen, welche mit CodeGraph entstand; ein zweiter prüft 40 zufällige nach, Abweichungen nennen. Rechnen per Skript: je Frage Median mit
  gegen ohne, dann Median und Spannweite über die Fragen, getrennt nach Art der Frage, Gegenprobe, Aufgaben und Opus. Nennen, bei wie vielen Fragen CodeGraph sparsamer war und wie stark die Läufe streuen.
- **Empfehlung „einbauen“** nur, wenn alles zutrifft: bei den Code-Fragen mindestens 25 % weniger Tokens im Median, sparsamer bei mindestens 16 von 24 Code-Fragen, bei Fragen und Aufgaben nicht mehr Fehler, und bei Aufgaben und Gegenprobe nicht mehr als 10 % Mehrverbrauch.
  Sonst „lassen“. Grenzen nennen (Linux statt Windows, eine Fassung des Werkzeugs). Ergebnis in einfacher Sprache nach `funde/CG11.md`, dazu in `offen.md` eine Zeile: Einbauen, ja oder nein, mit den Zahlen. Eingebaut wird nichts, das entscheidet der Nutzer.

## 13. Dritte Prüfung und schärfere Regeln für Z-Pakete (Nutzer-Auftrag 23.12.2026: „Ja, einbauen“)
**Warum:** Bei offenen Fragen berichtigte gmail in der Zweitprüfung 17 von 60, web.de 1 von 85. gmail hatte eigene Antworten durch die Bewertung geschickt, web.de selten. Verlangt war es nicht. Jetzt ist es Pflicht und wird gemessen.
**Gilt für** alle Pakete `Z2…` und `Z3…`: `lauf.py fertig` lehnt ab, solange die Messung fehlt. Für offene `Z0…` gilt nur Nr. 1; ihre offenen und getippten Fragen kommen in `Z319` und `Z321` noch einmal dran.
1. **Blind lösen:** Ein Subagent (`general-purpose`, `model: "sonnet"`) bekommt nur Fragetext, Bild und Antwortmöglichkeiten, höchstens 12 Fragen auf einmal, und löst sie. Er bekommt weder Lösung noch Erklärung, Punkteliste, `funde/` oder
   `zweitpruefung.txt` und darf nicht im Repo suchen. Erst danach vergleichen. Weicht er ab: selbst nachrechnen oder nachschlagen, nie die App im Zweifel für richtig halten.
2. **Offene Fragen** (`erklaeren`, `freitext`): Derselbe Subagent schreibt je Frage 3 richtige Antworten (Fachsprache, Alltagssprache, Stichworte), 1 halbe und 3 falsche: vertauschte Seiten, wo es zwei gibt, ein typischer Irrtum, richtige Fachwörter mit falscher Aussage.
   Hat die Punkteliste `nennungen`, ist jede Nennung ein eigenes Feld; alles in einem Text ergibt einen Scheinfehler.
   **Getippte Fragen** (`konsole`, `lueckentext`, `felder`, `rechenweg`, `dropdown` mit `freitext`): 3 andere richtige Schreibweisen oder Rechenwege und 2 falsche; die Musterantwort selbst zählt nicht dazu.
3. **Messen:** alles nach `d3/<paket>.json`, dann `node $D/mess_d3.js <paket>`; Form im Dateikopf, `--muster <ID>` zeigt sie je Frage. `bestaetigt` gibt es nur mit dieser Messung.
4. **Auffällig** ist eine richtige Antwort unter 0,75, eine falsche oder der abgeschriebene Fragetext ab 0,5. Dann beheben oder im Feld `grund` sagen, warum nicht. Wenn der Subagent selbst irrte, ist das der Grund, nicht die App.
   **Vertauschte Begriffe beheben, wo es einfach geht** (Nutzer 23.12.2026): Kernpunkte so schärfen, dass keine richtige Antwort Punkte verliert. Sonst lassen und mit ID in `offen.md` als bekannte Grenze nennen.
   **Kernpunkt, den die Frage nicht verlangt** (Nutzer 23.12.2026: „Frage ergänzen“): nicht streichen, sondern den Fragetext so ergänzen, dass er danach fragt; Tipp und Musterlösung müssen dazu passen. Schon Gestrichenes (M04-212, M07-302, M07-408) bleibt.
   **Konsole** (Nutzer 23.12.2026): Alle fachlich gleichwertigen Schreibweisen zählen, auch mit `sudo` davor.
5. Weiter gilt: nur echte Fehler ändern, jede Änderung in `aenderungen.txt` und von einem anderen Subagenten gegengeprüft. Nach Änderungen an der Bewertung `mess_bewertung.js` mit beiden Testsätzen, vorher und nachher; keiner der vier Werte
   (zu streng, zu milde, je Satz) darf steigen. Danach `mess_d3.js <paket>` neu. Ergebnis wie bisher in `zweitpruefung.txt` (neue Zeile, die alte bleibt; es gilt die letzte) und `funde/<paket>.md` mit Zahlen: geprüft, berichtigt, Grenzen.

**Z300 (gmail) und Z320 (web.de), Eichung:** Findet dieses Konto echte Fehler? `d3/eichung_1.json` enthält 40 Fragen, 20 davon mit einem echten, inzwischen behobenen Fehler. Ein Subagent prüft je 10 Fragen nach Nr. 1, 2 und den Punkten in Abschnitt 3; er bekommt nur
Fragen aus dieser Datei, die Regeln und die Bewerter der App, nicht den Pool, die Git-Geschichte oder andere Berichte. Bei den Eichfragen darf er die ganze Frage sehen, aber erst nach dem blinden Lösen. Sein Urteil je Nummer (Fehler ja oder nein, welcher) nach `d3/eich_<paket>.json`,
committen. **Erst dann** `node $D/mess_d3.js --eichung 1` ansehen. Treffer = derselbe Mangel genannt, nicht nur „irgendetwas“. Eintragen: `"ergebnis": {"satz": 1, "treffer": n, "fehlalarm": n}`.
Ab 16 von 20 weiter. Sonst die verpassten Fehlerarten als Zeilen in `lehren.md`, den Prüfauftrag nachschärfen und einmal mit `eichung_2.json` (14 Fehler, nötig 11) wiederholen. Reicht auch das nicht: nicht schönen, eine Handy-Nachricht schicken und den Lauf beenden;
das Paket bleibt offen. Vorher bekommt dieses Konto keine Pakete `Z301` bis `Z321`.
**Z301–Z307** (offene Fragen, die web.de bestätigt hat) prüft gmail; ab 24.12.2026 18:00 UTC darf es jedes Konto, ebenso die Eichung des anderen. **Z316** löst 60 zufällige geschlossene Fragen blind: Sind 2 oder mehr Lösungen wirklich falsch, alle bestätigten geschlossenen Fragen als neue Zeilen mit `teile` anlegen, je 40 IDs.
**Z317** (Spur C): In `befehlSchluessel` (`neu/src/kern/befehl.ts`) ein vorangestelltes `sudo` überlesen, auf beiden Seiten gleich; Test zuerst rot; `sudo` allein oder vor einem falschen Befehl bleibt falsch. Den Vorschlag zu `nbtstat -A` aus `fuer_c.md` gleich mit erledigen.
**Z318:** kleine Textstellen aus `offen.md` nach der dort genannten Empfehlung berichtigen (Nutzer 23.12.2026: „Ja, alle“): M01-702, M03-010, M03-085, M03-086, M07-002, M07-536, M07-604, M01-985. Bei M02-202, M03-115, M04-212, M06-016 und M08-111 die Frage ergänzen (Nr. 4).
Danach je Punkt in `offen.md` unten „entschieden: …“ anhängen.
**FS1** nennt zusätzlich: Ergebnis der Eichung je Konto, Zahl der dritten Prüfung, bekannte Grenzen.

## 14. Vierte Runde: alle Fragen, und nichts Falsches darf als richtig zählen (Nutzer-Auftrag 23.12.2026, abends)
**Wortlaut:** „nachprüfen, aber nochmal eine komplette Runde. Es darf nicht passieren, dass eine falsche Antwort als richtig zählt“, dazu „separat noch einen Test, um Rechtschreibfehler in Antworten oder unklare Formulierungen zu testen“.
**Gemessen vorher:** Nur 449 von 1.672 Fragen hatten einen Beleg, dass jemand sie blind gelöst hat; 428 bekamen nie einen zweiten Blick; 99 Fragen trugen denselben Begründungssatz. 38 von 369 absichtlich falschen Antworten auf offene Fragen bekamen volle Punkte vorgeschlagen.
Jede Frage kommt deshalb noch einmal dran, möglichst beim anderen Konto als zuletzt. Abschnitt 13 Nr. 1 bis 5 und `d3/pruefauftrag.md` gelten, dazu:
1. **Belege je Frage**, geprüft von `lauf.py fertig` für `Z4…`: `blind` und `stimmt` in `d3/<paket>.json`; bei `mc`, `bild` mit Antwortmöglichkeiten und `mehrfach` zusätzlich `optionen`: je Antwortmöglichkeit in der Reihenfolge des Pools ein eigener Satz, warum sie richtig oder falsch ist, geschrieben
   nach dem blinden Lösen. In `zweitpruefung.txt` je Frage eine neue Zeile `Z4xx: …` mit einem Grund, der nur zu dieser Frage passt. Gleichlautende Gründe lehnt der Riegel ab.
2. **Jede falsche Antwortmöglichkeit einzeln angreifen:** Könnte ein Ausbilder sie vertreten? Dann ist die Frage fehlerhaft, auch wenn die Lösung stimmt. Umgekehrt: Ist die hinterlegte Lösung wirklich ohne Einschränkung richtig?
3. **Offene und getippte Fragen:** neue Antworten, die in keiner älteren Datei unter `d3/` stehen (prüft das Werkzeug). Bekommt eine falsche Antwort volle Punkte, müssen die Kernpunkte geschärft werden, solange keine richtige verliert. Geht das nicht: `grund` beginnt mit „Grenze:“, dazu eine Zeile in `offen.md`.
4. Erklärung, Fehlererklärungen, Tipp und Musterlösung Satz für Satz lesen, nie nur die Lösung vergleichen. Ein Fund gilt erst nach Nachprüfung und Gegenprüfung (Fehlalarme waren häufig).
**Z400** (Spur C, App): Der Nutzer will nicht, dass Falsches mit einem Klick zählt. In `Bestaetigung.tsx` fällt „Vorschläge übernehmen“ weg, sobald ein unsicherer Punkt vorgeschlagen ist; jeder Punkt wird einzeln angehakt, die Musterlösung steht daneben. „Nichts davon trifft zu“ bleibt.
Abschließen geht erst, wenn zu jedem vorgeschlagenen Punkt entschieden ist (trifft zu oder trifft nicht zu, beides mit Tastatur und Screenreader bedienbar). Vorschläge heißen „Wörter erkannt, prüfe selbst“, nicht „richtig“. Tests zuerst rot, dann v2/ neu bauen.
Dazu `falsch_probe.js` (liegt hier, `node --no-warnings $D/falsch_probe.js . <Ausgabe.json>`) auf alle Fragetypen erweitern: Zuordnung, Reihenfolge, Trace, Matrix, Kalkulation, Rechenassistent, Fehlersuche, Baukasten, Beschriftung, Kreuztabelle, Wahr/Falsch, Szenario, Hotspot, Netzplan, Gantt, Diagramm, Code, Struktogramm.
Sicher falsche Eingaben dürfen nie voll zählen. Schon gefunden: Rundungstoleranz bei Rechenwegen (M03-917, M03-983, M07-982: 7,1 statt 7,2 zählt voll). Toleranz nur so weit, wie sie durch gerundete Zwischenwerte wirklich entsteht; je Frage nachrechnen. Verneinungen in Textfeldern (M06-998, M06-999) ebenso.
**Z480 (Spur C) und Z481 ff., Antworten der Prüflinge:** Getrennt von der Fachprüfung, nur offene und getippte Fragen. Gemeint sind Fehler in den **Antworten des Lerners**, nicht in den Fragen. Ein kleiner Tippfehler oder ein holpriger Satz soll keine Punkte kosten, aber nie darf dadurch etwas Falsches zählen.
Gemessen am 23.12.: Ein Buchstabendreher kostet in 111 von 377 offenen Antworten Punkte, ein fehlender Buchstabe in 44 von 378; Umlaute und Kleinschreibung kosten nichts.
Z480 misst zuerst mechanisch über alle offenen und getippten Fragen (Buchstabendreher, fehlender, doppelter oder falscher Buchstabe, ae statt ä, ss statt ß, Groß- und Kleinschreibung, zusammen oder getrennt, fehlende Satzzeichen) und bessert den Bewerter nach, wo es ohne Schaden geht; Test zuerst rot.
Nie verziehen werden Verwechslungen, die ein anderes Fachwort, eine andere Zahl oder ein anderer Befehl sind (RAID 5 und RAID 6, IMAP und SMTP, Router und Routen, HDD und SSD, `-a` und `-A`, inkrementell und differenziell, Verneinungen). Befehle bleiben streng: Ein Tippfehler im Befehl läuft auch in echt nicht.
Z481 ff.: Ein Sonnet-Subagent schreibt je Frage als Prüfling unter Zeitdruck nach `d3/<paket>.json`: 2 Antworten `art: "tippfehler"` mit `sauber` (dieselbe Antwort fehlerfrei) und `a` (mit üblichen Fehlern), 1 `art: "holprig"` (fachlich richtig, aber umständlich, unvollständige Sätze, Umgangssprache, Denglisch) und
2 `art: "aehnlich"` (sieht fast richtig aus, ist aber fachlich falsch oder so unklar, dass ein Prüfer keine vollen Punkte gäbe). Gemessen und verlangt: `tippfehler` nicht weniger Punkte als `sauber`, `holprig` mindestens 0,75, `aehnlich` nie volle Punkte. Bei Konsolenbefehlen gilt für `tippfehler` nur Groß- und Kleinschreibung
und Leerzeichen. Sonst beheben oder `grund` angeben. Fallen beim Schreiben Tippfehler in der Frage selbst auf, gleich mit berichtigen.
**KZ3:** voller `check.sh` samt Bau v2/, `falsch_probe.js` ohne Vollzähler (Ausnahme nennen), beide Testsätze der Bewertung. Danach erst EF1.
**FS1** nennt zusätzlich: Ergebnis der vierten Runde, verbliebene Grenzen bei offenen Fragen mit ID und den neuen Ablauf beim Bestätigen.
