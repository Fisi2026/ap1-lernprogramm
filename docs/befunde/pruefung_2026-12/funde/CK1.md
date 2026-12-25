# CK1 – Kern klarer, erster Teil (23.12.2026)

Vier Umbauten, je ein Commit, kein Verhalten geändert. Der Kern ist dabei **nicht kürzer** geworden: 15.438 auf 15.458 Zeilen (ohne Tests), weil fünf neue Dateien Köpfe und Kommentare haben. Gewinn: weniger gleiche Stellen und kleinere Dateien.

| Umbau | Vorher | Nachher |
|---|---|---|
| Zählen im Lernstand (`zaehlen.ts`) | Statistikzeile und Tageszähler in fünf Dateien gleich ausgeschrieben | zwei Funktionen, fünf Aufrufer |
| Umlaute (`umlaute.ts`), Typwächter (`pruefe.ts`) | Umlaut-Ersetzung dreimal; `stand.ts` hatte eigene Wächter, `istZahl` hieß dort anders als in `pruefe.ts` | je eine Stelle, `istEndlich` für Zahlen ohne NaN |
| Befehle vergleichen (`befehl.ts`) | in `bewertung.ts` (602 Zeilen) | eigene Datei, `bewertung.ts` 512 Zeilen |
| Netzplan und Balkenplan rechnen (`terminplan.ts`), Komma (`mitKomma`) | in `generatoren.ts` (631 Zeilen), auch für die Fragetypen | eigene Datei, `generatoren.ts` 541 Zeilen; Fragetypen laden die Zufallsaufgaben nicht mehr |

## Nachweis
- Vergleichslauf gegen f4d9552: 190.160 Ergebnisse in 60 Gruppen gleich, nach jedem Umbau. `vergleich.mjs` sucht verschobene Funktionen jetzt in alter und neuer Datei; Aufzeichnung und Eingaben sind unverändert.
- Voller `check.sh` vor den letzten Nachbesserungen: ALLES GRÜN, 4485 Tests, Bündel 554,96 statt 555,22 kB. Danach nur Kommentare und eine gleichwertige Zahlprüfung in `bewertung.ts`: Vergleich gleich, 2923 Kern-Tests, Typen, oxlint und Architektur grün, `v2/` neu gebaut.
- Kein Test gelöscht. Testimporte und die Listen der Exporte zeigen auf die neuen Dateien. Grenze für doppelten Code 11 auf 10 gesenkt.
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt): alle vier Umbauten „klarer“. Fünf Hinweise umgesetzt, vor allem Kommentare.

## Bewusst gelassen
- `gantt.ts` und `netzplan.ts`: `pruefe` ist ähnlich, aber nur zweimal da, mit anderen Feldern und bewusst anderer Zahlregel.
- `normBefehl`: nutzt nur noch der Vergleich mit der alten App; entfällt mit ihr (`PLAN_REFERENZ_ABLOESEN.md`).
- `ziehen.ts`, `pruefung.ts`, `teilpunkte.ts`, `stand.ts`: gelesen, nichts Klareres gefunden.

Noch nicht gelesen, daher Paket CK1b: `freitext`, `lernstandort`, `validierung`, `lernplan`, `lernen`, `auswahl`, `simulation`, `simablauf`, `klausur`, `uebenablauf`, `suche`, `rechner` und die übrigen Dateien in `neutypen/`.
