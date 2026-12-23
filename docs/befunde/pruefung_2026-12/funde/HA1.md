# HA1 – Handy (23.12.2026)

**Ergebnis:** Untere Leiste und einklappbarer Filter gab es schon (A68). Gemessen wurden alle 18 Bereiche bei 390 und 320 px. Sechs Schwachstellen gefunden und behoben.

| Fund | Vorher | Jetzt |
|---|---|---|
| Simulation: Fragenübersicht | 40 Knöpfe füllten rund 420 px, die Frage begann erst am unteren Bildrand | zugeklappt („Alle Fragen · 3 von 40 beantwortet“), jede Frage beginnt oben |
| Simulation: Abgeben | ein Fehltipp beendete die Prüfung sofort | Rückfrage mit Zahl der offenen und markierten Fragen (auch am PC); läuft die Zeit ab, wird ohne Rückfrage abgegeben |
| Karteikarte | leere „Rückseite“, Notiz und Melden (131 px) standen zwischen Frage und Antworten | stehen unter den Antworten, die Erklärung folgt direkt auf das Urteil |
| Lupe | Bild 335 px breit, kaum größer als in der Karte | mindestens 640 px, seitlich schiebbar |
| „Mehr“ | Suche in der dritten Zeile | Suche zuerst |
| 320 px | Klausurvorbereitung und Einstellungen ragten 7 bis 8 px heraus | nichts ragt heraus |

## Prüfung
- 9 neue Tests (`ha1.jsdom.test.tsx`), 8 eingebaute Fehler alle erkannt. Alle Tests in `neu/`: 4246 bestanden, 2 übersprungen; danach nur eine Vereinfachung der Karte, dazu 106 betroffene Tests neu gefahren.
- Gegenprüfung (Sonnet) im Browser nannte drei Punkte, alle behoben: Beim Drehen des Handys gingen ein angefangener Meldetext und der Fokus verloren; das Drehen allein rollte nach oben; der Schließknopf hieß auf Englisch „Close“. Die korrigierte Fassung ist durch Tests belegt, nicht noch einmal gegengeprüft.
- Bilder vorher und nachher angesehen, dazu Handy quer und 1280 px. Am PC ändert sich nur die Rückfrage.
- Typprüfung, oxlint, Qualitätsgrenzen und Architektur sauber.
- Nicht gelaufen: `check.sh`, und `tools/sichtpruefung/offline.js` (um die Rückfrage ergänzt, nicht ausgeführt). `v2/` ist nicht neu gebaut, das macht KX2.

## Bewusst gelassen
- Handy quer (844 × 390): Kopf und Schiene lassen der Karte nur rund 130 px Höhe. Das war schon vorher so; für A3.
- Wer das Handy mitten in einer Karte dreht, sieht Rückseite und Notiz bis zur nächsten Karte noch auf der alten Seite.
