# RO1 – Robustheit: Lernstand, Speicher, Absturz, offline, zwei Fenster (23.12.2026)

**Ergebnis:** Zwei Fenster und offline halten. Bei gesperrtem oder vollem Speicher hielt die App nicht; das ist behoben. Laden ersetzt weiter und mischt nicht (Entscheid 26.09.).

| Fall | Vorher (im Browser oder am Code gemessen) | Jetzt |
|---|---|---|
| Browser blockiert alle Websitedaten | in allen 18 Bereichen eine weiße Seite | App läuft und warnt, dass nichts gespeichert wird |
| ebenso, Sperre zwischen Fenstern | hätte sich nach dem ersten Fix endlos neu angestellt und einen anderen Tab gemeldet, den es nicht gibt | läuft ohne Sperre weiter |
| Speicher voll | Warnung nur in „Üben“ und Klausurvorbereitung; Simulation, Tagesserie und Notizen gingen still verloren | Warnung in jedem Bereich; sie verschwindet, sobald wieder gespeichert ist |
| Lernstand laden bei vollem Speicher | „Lernstand übernommen“, obwohl nichts gespeichert war | sagt, was wirklich gilt; scheitert die Sicherung, wird nichts ersetzt |
| Sicherungen eines kaputten Stands | nur genannt, nicht erreichbar | als Datei speichern, zurückholen, nach Rückfrage löschen |
| Kaputter Stand, kein Platz für die Sicherung | bis zum Neuladen nie wieder gespeichert, auch mit freiem Platz | holt die Sicherung nach und speichert dann |
| Absturz über den Bereichen (Kopf, Leiste) | weiße Seite | Kasten mit „Neu laden“ und „Lernstand als Datei sichern“; Fehlerbericht wie bei einem Bereich |

## Ohne Fund
- Fünf Sätze mit unsinnigen Werten im Lernstand, je 18 Bereiche: kein Absturz. Nur ein von Hand zerstörtes Datum zeigt in der Simulation „[object Object]“; bleibt so.
- Offline: 18 von 18 Bereichen nach dem Neuladen da.
- Zwei echte Fenster: nur eines schreibt, Übernahme und Rückgabe klappen.

## Prüfung
- 23 neue Tests, vier vorhandene Warnungstests zusammengelegt und umgezogen, zwei Tests bewusst angepasst (Warnung geht wieder weg; nur eine gestohlene Sperre macht zum Zuschauer).
- 17 eingebaute Fehler, 16 sofort erkannt; für den letzten (Grenze nicht eingebaut) kam ein Test dazu.
- Gegenprüfung (Sonnet) nannte 7 Punkte, 6 behoben, einer in `offen.md`. Die korrigierte Fassung ist nicht noch einmal gegengeprüft.
- Alle Tests in `neu/`: 4211 bestanden, 2 übersprungen. Typprüfung und oxlint sauber. Bilder bei 390 und 1280 px angesehen.
- Startpaket rund 170 KB gepackt (Grenze 190). `v2/` nicht neu gebaut, voller `check.sh` nicht gelaufen; beides macht KX2.
