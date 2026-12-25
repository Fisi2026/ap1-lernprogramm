# KZ1 – Kontrolle nach der ersten Hälfte der Zweitprüfung (23.12.2026)

Voller `check.sh`: **ALLES GRÜN** mit 4702 Tests (vorher 4669, Untergrenze nachgezogen), `v2/` neu gebaut. Rauchtest in Chrome grün. Kurs, Spickzettel und Fragenkennungen neu erzeugt. Im ersten Lauf waren zwei Schnappschüsse rot; keine Prüfregel abgeschwächt.

## Behoben
- **Lexikon:** „Pseudonymisierung“ war verschwunden, weil Z305 den Fragetext von M06-007 verlängert hatte. Der Zusatz steht jetzt in einem eigenen Satz, der Begriff ist wieder da.
- **M02-990:** Das Feld zeigt nun die Einheit „Punkte“ (gewollt, Z312); Schnappschuss erneuert.
- **Einheiten im Zahlenfeld** (Z312, Z314): „Prozent“, „sec“, „Mon.“ und „Pkt.“ gelten wie %, s, Monate und Punkte.
- **Worte neben dem Ergebnis:** „GP = 4 Tage“ oder „620 € teurer“ galten als falsch. Die App schlägt sie jetzt vor, der Lerner bestätigt. Bei Verneinung, „oder“ und anderen Einheiten schlägt sie nichts vor.

Messung: In Z312 und Z314 steigen 10 richtige Antworten; eine falsche bekommt 0,2 statt 0. Dort passt die Einheit jetzt, ihre Zahl folgt aus dem eigenen Rechenfehler. Gegenprüfung (Sonnet) an 92 Rechenweg-Fragen mit 6.430 Vergleichen: keine vorher richtige Antwort verliert Punkte. Beim ersten Durchgang schlug die App auch „nicht: 3360 €“ vor, das ist behoben.

## Grenzen
- Eine fremde Einheit als Vorspann, die die App nicht kennt („kW: 1950“ im W-Feld), wird zum Bestätigen vorgeschlagen.
- Nur im Rechenweg gelten Worte neben der Zahl als „bitte bestätigen“, in Tabellenfeldern nicht.
