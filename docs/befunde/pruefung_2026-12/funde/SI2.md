# SI2 – Lieferkette: Workflows, Rechte, Bau, Fremdpakete (23.12.2026)

**1 Fund, Einzelheiten in der Sitzung.** Sonst: ein Paket gehoben, nichts zu ersetzen. Ein Sonnet-Prüfer hat unabhängig nachgemessen.

## Workflows (7 Dateien, nur gelesen)
| Punkt | Ergebnis |
|---|---|
| Fremde Aktionen | alle auf einen vollen Commit festgenagelt |
| Rechte | überall oben `permissions: {}`, je Job nur das Nötige; alle 17 Checkouts ohne gespeicherte Anmeldung |
| Text von außen in Befehlen | kein PR-Titel, Zweigname oder Issue-Text; kein `pull_request_target`, kein `workflow_run` |
| Geheimnisse | nur in den Schritten, die sie brauchen, nie in Läufen zu Pull Requests |
| Ausliefern | nur von main, nach grünem `check` und `semgrep`, mit `--ignore-scripts` |

## Pakete
| Messung | Ergebnis |
|---|---|
| Sperrdateien | 137, 539 und 88 Pakete (Wurzel, `neu/`, `.tooling/`): alle mit Prüfsumme, alle aus der npm-Registry |
| Bekannte Lücken | `npm audit`: dreimal 0 |
| Installationsskripte | nur esbuild, fsevents, workerd |
| Nötig? | Alle direkten Pakete werden benutzt. `knip` nennt nur die zwei Dateien der Ratschen-Probe, das ist gewollt |
| Größe | Im Bündel vor dem Verkleinern: react-dom 537 kB, `cn` 44 kB, lucide 21 kB; der eigene Teil (Pool, Kurs, Code) 6.030 kB. Ein Ersatz brächte kaum etwas |
| Gepflegt? | Laufzeitpakete 2026 aktualisiert, nur `class-variance-authority` zuletzt im November 2024: klein, in 10 Dateien, ohne bekannte Lücke, bleibt |

## Geändert
`wcmatch` 12.0.4 auf 13.0 (nur Prüfwerkzeug Semgrep, nicht Teil der App). Die übrigen Pakete der Datei sind unverändert, die Prüfsummen stimmen mit PyPI überein.
`scan.sh` mit beiden Fassungen: gleich viele Dateien geprüft und ausgeschlossen, 0 Funde. Gegenprobe: Ein eingebauter Fehler wird gemeldet.

## Vorschläge (`.github/` wird hier nicht geändert)
In `offen.md`: Zeitgrenze für die Jobs in `ci.yml`, kleine Paket-Updates nach dem Livegang.

## Nicht gemessen
Signaturen der Pakete (`npm audit signatures`: Gegenstelle hier gesperrt), Einstellungen des Repos auf GitHub (kein Zugriff). Die Semgrep-Regeln decken JavaScript, React und Workflows ab, nicht die Python-Werkzeuge.
