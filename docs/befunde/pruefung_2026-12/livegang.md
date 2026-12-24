# Livegang: Plan für die Leitung (Probe LG1, 24.12.2026)

**Kurz:** Die Probe ist grün. Der Zweig lässt sich ohne Konflikt auf `main` bringen, der volle Prüflauf auf dem zusammengeführten Stand ist grün, und kein Lernstand ging verloren, weder beim Umstieg noch beim Rückweg.
**Nicht hier entschieden:** ob, wann und unter welcher Versionsnummer der Zweig live geht. Das entscheidet der Nutzer.

**Kennung für den Livegang:** `1259924032c888b4c3a04f7db9f5fc7bd46406ba` (kurz 12599240, letzter grüner Prüflauf X19 vom 24.12.2026, `funde/X19.md`). Unten steht dafür `<X19>`. Spätere Commits gehören nicht dazu.

## 1. Was die Probe gemessen hat
Stand: Zweig 01ca11d2, `main` 4207bb04. Seitdem kamen bis `<X19>` nur Berichte dazu, und `main` steht unverändert (X19 gemessen). Der letzte Prüflauf X19 ist grün.

| Punkt | Ergebnis | Messung |
|---|---|---|
| Einmischen | ok | Kein Konflikt. `main` hat seit dem Abzweig einen Commit (#152: `BUILD_LOG.md`, `tools/live_waechter.py`) |
| Voller Prüflauf nach dem Einmischen | grün | `check.sh` mit `CI=true`: 5039 Tests; Abdeckung Anweisungen 98,62 %, Zweige 95,02 % |
| Echter Browser (Chrome) | grün | `rauch.js` samt offline, `axe.js` 78 Ansichten ohne Verstoß |
| Semgrep | grün | 80 Regeln, 0 Funde. Die Regeln von semgrep.dev waren gesperrt, gefahren wurden die fest hinterlegten |
| F1 Bau wiederholbar | ok | zweimal gebaut, beide Male gleich dem committeten `v2/` |
| F2 Reihenfolge der Auslieferung | ok | `.github/` ist auf dem Zweig unverändert, es gilt der Ablauf in `DEPLOY.md` |
| F3 Datenbank | ok | Keine neue Migration. Der alte Code verträgt die Datenbank, der Rückweg braucht dort nichts |
| Auslieferung trocken | ok | `wrangler deploy --dry-run` mit der neuen Fassung 4.176.0: 93 Dateien, gleiche Bindungen |
| Server lokal | ok | Verwaltung ohne Schlüssel 401, ungültige Meldung 400 |
| Versionssprung trocken | ok | `release.sh 2.15.0 --trocken` ändert genau Version, CHANGELOG und Standzeilen |

### Lernstand und Umstieg
Gleiche Adresse, gleiches Browserprofil, rund 200 Antworten, dazu Fehler-Deck, Notizen, Markierungen, Prüfungsverlauf und die vier gelöschten Fragen:

| Weg | Lernstand | Umstieg des Geräts |
|---|---|---|
| Live-Fassung → neue Fassung | 21 verglichene Felder gleich | beim zweiten Öffnen, alter Zwischenspeicher weg |
| neue Fassung → Live-Fassung (Rückweg) | gleich, auch Karten, Notizen und Markierungen zu 20 neuen Fragen bleiben gespeichert | beim zweiten Öffnen |
| Lernstand-Datei aus „neu“ in „alt“ laden | gleich | – |
| wieder vor auf die neue Fassung | gleich | beim zweiten Öffnen |

Kein Seitenfehler, keine Reparatur am Lernstand. **Verlust: keiner.** Während eines Rückwegs zeigt die alte Fassung die neuen Fragen nicht an; die Einträge bleiben liegen und sind danach wieder da.
Umstieg mit zwei Fenstern und laufender Prüfung: gemessen in EP2, kein erzwungenes Neuladen.

### Schritt für Schritt geprobt
- Schritt 1 und 2 zusammen: voller Prüflauf mit einem einzigen Rot, dem Gebiets-Wächter. Ursache waren zwei Dateien, die jetzt zu Schritt 3 gehören; ohne sie ist der volle Prüflauf grün (`CI=true`, 3969 Tests der alten App).
- Schritt 3 darauf: kein Konflikt, 0 Dateien Unterschied zum voll geprüften Stand.
- Ein Sonnet-Prüfer las den Plan gegen `DEPLOY.md`, `ci.yml` und die Skripte: 7 Lücken in den Befehlen, alle ergänzt. Die ergänzten Befehle sind gelesen, nicht gefahren.

### Nicht gemessen
- `live_waechter.py --rauchtest`: verlangt https, lief lokal nicht. Er läuft bei der Auslieferung von selbst **vor** der Freigabe; ist er rot, bleibt die alte Fassung live.
- Mutationswert (Schwelle 91 %): auf dem Zweig nicht gemessen, den ersten Nachtlauf nach dem Livegang lesen.
- Echtes iPhone, echte Cloudflare-Auslieferung.

## 2. Warum nicht viele kleine Schritte
Gewünscht waren kleine Schritte mit eigenem Rückweg. Gemessen wurde, ob sich Inhalt und App trennen lassen:

| Teilung | Rote Tests | Folge für Lerner |
|---|---|---|
| zuerst neue Fragen und Kurs, alte App | 26 in 8 Dateien | Die alte Bewertung lehnt bei 8 Rechenschritten richtige Einheiten ab (z. B. M03-500, M03-503), M04-992 passt nicht zu ihren Regeln |
| zuerst neue App, alte Fragen | 61 in 17 Dateien | Die drei Übungsprüfungen verweisen auf Fragen, die noch fehlen |

**Folgerung:** Inhalt und App gehen zusammen in einem Schritt. Davor gehen zwei Schritte ohne Wirkung auf Lerner. Punkt F7 der Checkliste (jede große Funktion einzeln zurücknehmbar) ist damit **nicht** erfüllt: Zurück geht nur alles oder eine gezielte Korrektur.

## 3. Voraussetzungen
1. X19 ist grün, seine Kennung steht oben, die Freigabeseite ist gelesen, der Nutzer hat Ja gesagt.
2. Der Nutzer hat die Versionsnummer bestätigt (Vorschlag 2.15.0, weil neue Funktionen dazukommen).
3. Bis zum Ende von Schritt 3 geht nichts anderes auf `main`, auch keine offenen Update-PRs. Hat `main` sich seit 4207bb04 bewegt: Probe-Einmischen wiederholen.
4. Sicherheitsfunde: letzte Nachrichten der Läufe zu SI1 bis SI4 und EA2 lesen.
5. Zeitpunkt (F9): ein Tag, an dem danach jemand hinschaut, und nicht in den zwei Wochen vor der Prüfung.
6. Werte notieren, vor Schritt 1 (nur lesen):
   - `npx wrangler deployments list`: Kennung der jetzigen Version = **Rückweg-Kennung**: `________`
   - `npx wrangler d1 time-travel info ap1-meldungen --json`: Merker der Datenbank: `________`
   - `curl -s "https://ap1-lernprogramm.fisi2026lernapp.workers.dev/app-sw.js?v=$(date +%s)" | grep -o 'var CACHE = "[^"]*"'`: erwartet `ap1-app-2.14.39-f31bc37f`

## 4. Schritte
**Ausgangslage:** `<X19>` außerhalb des Repos notieren (die Fassung dieser Datei im Commit `<X19>` selbst trägt noch den Platzhalter). Dann:
```
git fetch origin && git checkout main && bash tools/gitc.sh nachziehen
git status --porcelain          # muss leer sein
```
**Abschluss jedes Schritts** (Hilfsdateien nur unter `_to_delete/helfer/`):
```
env -u CLAUDECODE -u AI_AGENT bash check.sh                    # voll, grün
bash tools/gitc.sh commit -F _to_delete/helfer/<msg>.txt
bash tools/gitc.sh push origin main                            # legt den PR an, übernimmt bei Grün
bash tools/gitc.sh nachziehen                                  # nach dem Merge
bash ci2.sh                                                    # URTEIL für main: grün
npx wrangler deployments status                                # Text nennt „main <Commit dieses Schritts>“
```
Der grüne PR allein genügt nicht: Ausgeliefert wird erst im Lauf auf `main`. Fehlt der Schlüssel für Cloudflare, bleibt der Job grün, ohne auszuliefern; darum der letzte Befehl.
Ist die Auslieferung rot: Ursache lesen, dann `gh workflow run CI --ref main` oder zurück. In Schritt 3 kann der Tag dann schon da sein, obwohl die alte Fassung live ist; die Standzeile in `START_PROMPT.md` stimmt so lange nicht.
Erst nach Grün folgt der nächste Schritt.

**Schritt 1: Berichte** (629 Dateien, keine Wirkung auf Lerner)
```
git checkout <X19> -- docs/befunde/pruefung_2026-12 docs/plaene
```
Nur diese zwei Ordner. `SORTIERUNG_PRUEFUNGSORDNUNG.md` und `COVERAGE.md` gehören zu Schritt 3, sonst wird der Gebiets-Wächter rot (in der Probe so gemessen). `check.sh doku` lehnt den Schritt ab, weil Skripte dabei sind: voll fahren.
Rückweg: wie Abschnitt 5 Nr. 2.

**Schritt 2: Betriebswerkzeuge** (Wrangler 4.176.0, Playwright 1.66.1, Pakete in `.tooling/` und Semgrep)
```
git checkout <X19> -- package.json package-lock.json .tooling tools/semgrep
npm ci && (cd .tooling && npm ci)               # sonst bricht check.sh ab oder misst mit alten Werkzeugen
```
Liefert die alte App mit dem neuen Auslieferungswerkzeug aus. Klemmt etwas an der Auslieferung, zeigt es sich hier und nicht zusammen mit der neuen App. Sind die Paketordner auf dem PC Verknüpfungen in den Hauptbaum (Junctions), diese vorher lösen (`regeln/git.md` Abschnitt 7).
Prüfen: `deployments status` nennt den neuen Commit, die Live-Seite sieht aus wie vorher.
Rückweg: wie Abschnitt 5 Nr. 2, danach dieselben `npm ci` noch einmal.

**Schritt 3: Fragen, Kurs und App** (alles Übrige, wirkt bei Lernern)
```
git merge --squash <X19>
(cd neu && npm ci)
# BUILD_LOG.md-Eintrag schreiben
bash tools/release.sh 2.15.0 --text _to_delete/helfer/<text>.txt     # nur nach Ja des Nutzers; Textentwurf unten
python3 tools/einstieg.py --setze
bash tools/gitc.sh add BUILD_LOG.md EINSTIEG.md
```
- Danach der Abschluss wie oben. In der Probe war der Baum nach Schritt 1 bis 3 (ohne Versionssprung) **gleich** dem geprüften Stand.
- Während der CI nicht eingreifen. Reihenfolge dort: Migration (nichts zu tun), Version ohne Verkehr, Rauchtest, Freigabe, Zeitplan.
- Verkehr nie nach Prozent aufteilen (F4): Ein Gerät könnte Dateien aus zwei Fassungen bekommen.
- Danach Live-Seite im Browser mit `?v=<commit>`: Start, Üben, eine Übungsprüfung, Statistik, Kurzseiten, Suche; Konsole ohne Fehler; Zwischenspeicher `ap1-app-2.15.0-…`.

## 5. Rückweg nach Schritt 3
1. **Sofort (etwa 10 Sekunden):** `npx wrangler rollback <Rückweg-Kennung> -m "<Grund>" -y`, danach mit dem `curl` aus Abschnitt 3 prüfen. Wer: die Leitung am PC mit Wrangler-Anmeldung.
2. **Gleich danach** den Commit auch auf `main` zurücknehmen, sonst liefert der nächste Push die neue Fassung wieder aus:
   ```
   bash tools/gitc.sh nachziehen && git log --oneline -5 origin/main     # Kennung des Schritts auf main ablesen
   bash tools/gitc.sh revert --no-edit <Kennung>
   ```
   Der Revert nimmt auch den Eintrag in `BUILD_LOG.md` mit: neuen Eintrag zum Rückweg schreiben, `python3 tools/einstieg.py --setze`, dann der Abschluss aus Abschnitt 4 (ohne grünen Prüflauf sperrt `gitc.sh` den Push). In der Probe (ohne `BUILD_LOG.md`-Eintrag) war der Baum nach dem Revert gleich dem Stand nach Schritt 2.
   Der Tag `v2.15.0` bleibt. Die nächste Fassung heißt mindestens 2.15.1: `release.sh` nähme 2.15.0 noch einmal an, die CI ließe das Release dann still aus.
3. Datenbank **nicht** zurücksetzen. Es gab keine Migration, und ein Zurücksetzen löscht neue Meldungen.
4. Geräte übernehmen die alte Fassung beim zweiten Öffnen. Der Lernstand bleibt.

Ein einzelner Fehler in einer Frage ist kein Grund für den Rückweg: Frage berichtigen, kleiner PR.

## 6. Die ersten sieben Tage
| Wann | Ansehen | Zurück, wenn |
|---|---|---|
| Tag 1, gleich nach der Freigabe | Live-Seite wie in Schritt 3, am Handy und PC; Tabelle `fehler` | weiße Seite, ein Bereich stürzt ab, Lernstand fehlt |
| Tag 1, nach etwa 2 Stunden | Tabelle `fehler` und `meldungen` | dieselbe **neue** Fehlermeldung von mehreren Geräten |
| Tag 2, morgens | Nachtlauf Mutationstest (Schwelle 91 %), Live-Wächter | Live-Wächter rot und nicht in einer Stunde geklärt; der Mutationswert allein ist kein Grund |
| Tag 2 bis 7, täglich | Live-Wächter, `fehler`, `meldungen`; jede Meldung zu einer falschen Lösung am selben Tag prüfen | richtige Antworten werden bei einem ganzen Fragetyp als falsch gewertet |
| Tag 7 | Zahl der Fehlerberichte gegen die Woche davor; Ergebnis in `BUILD_LOG.md` | – |

Abfragen dazu stehen in `DEPLOY.md`, Abschnitt „Server-Teil“ (nur lesen).
Erst nach Tag 7: offene Update-PRs, Fragendateien zusammenlegen (`PLAN_POOL_ORDNUNG.md`), Zweig `pruefung/2026-12` löschen.

## 7. Entwurf für den CHANGELOG-Text (v2.15.0)
Vor dem Einsetzen gegen die Freigabeseite prüfen, vor allem die Zahlen; nicht Freigegebenes streichen.
- 53 neue Fragen und 6 neue Fallaufgaben. Der ganze Bestand wurde geprüft und an vielen Stellen berichtigt; vier doppelte Fragen sind weg.
- Drei feste Übungsprüfungen in der Prüfungssimulation, immer 90 Minuten.
- Tipp-Knopf bei schwierigen Fragen.
- Tagesplan auf der Startseite, geschätzte Punkte und Wochenverlauf in der Statistik.
- Neu zum Üben: Fehler-Deck nach Thema, ähnliche Aufgabe, Kurzübung und Abkürzungstraining.
- Suche über Kurs, Lexikon, Spickzettel und Fragen; eigene Notizen je Frage; Kurzseiten und Formelsammlung.
- Offene Antworten werden fairer bewertet, kleine Tippfehler kosten seltener Punkte. Erkannte Punkte bestätigst du einzeln.
- Bessere Bedienung am Handy, mit Tastatur und Vorleseprogramm.
