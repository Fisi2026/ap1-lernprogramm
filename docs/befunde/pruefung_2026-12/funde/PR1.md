# PR1 – Fragenwerkstatt (22.12.2026)

`tools/fragenwerkstatt.js`: ein Aufruf prüft eine Frage nach allen Regeln, rund 10 Sekunden.

- **Vorher:** etwa zehn Werkzeuge einzeln und die Liste `lehren.md` von Hand. Neue Fragen ließen sich erst prüfen, wenn sie schon im Pool standen.
- **Jetzt:** `--batch neu.json` trägt die Fragen in eine Wegwerf-Kopie ein. Dort laufen 21 vorhandene Prüfungen gleichzeitig, dazu 35 Textregeln
  (31 für alle Fragen, 4 nur für neue: AP1-Pflicht, gesperrter AP2-Stoff, Erklärung je falscher Antwort, Punkteliste).
- **FEHLER** macht rot, **LESEN** ist ein Verdacht zum Nachlesen. Fachlich prüft das Werkzeug nichts, die Gegenprüfung bleibt Pflicht.
- **Gegenprobe:** `--probe` hat je Regel einen roten und einen grünen Fall. Zwei gute Fragen mit neuer ID: grün. Zwei verdorbene: rot, jeder eingebaute Fehler genannt.

- **Gegenprüfung (Sonnet):** 13 eingebaute Fehler, vier Lücken im Werkzeug gefunden und behoben: umgeschriebene Fragen liefen nicht durch die Aufbauprüfung,
  Gleichungen hinter Satzzeichen blieben ungeprüft, „Grundgebühr“ galt als Rundungshinweis, vertippte IDs wurden still übergangen. Danach `--probe` 115 von 115.

Funde beim Lauf über den ganzen Pool (`--regeln`):

| ID | Fund | Ergebnis |
|---|---|---|
| M04-232 | Der Fragetext nannte „Linux-Alias“, die Lösung der ersten Lücke ist `alias` | Satz geändert, Gegenprüfung bestätigt |
| M03-532, M03-950, M03-761 | Schritt 3 rundet, der Text nennt es nicht | offen für T01 bis T05 |
| M03-078 | 29,4 W · 8.760 h ergibt 257,5 statt 257,6 kWh, weil mit ungerundeten 29,41 W gerechnet ist | als „≈“ gekennzeichnet, bleibt |

Alle anderen Gleichungen der Erklärungen und Rechenwege, die das Muster erfasst, gehen auf (M01-504 zeigt den Fehler absichtlich).
