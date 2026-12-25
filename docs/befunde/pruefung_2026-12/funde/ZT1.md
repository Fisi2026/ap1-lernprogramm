# ZT1 – Zufallstest (23.12.2026)

**Ergebnis:** Rund 116.000 zufällige Klicks, 21.000 Tastendrücke und 11.000 Eingaben brachten die App nie zum Absturz. **Kein Fehler der App gefunden, am Code ist nichts geändert.** Neu ist nur das Messwerkzeug `mess_zufall.mjs`.

## Womit gemessen
Gebauter Stand `v2/` in Chromium, mit den Sicherheitsregeln aus `_headers`, nur auf 127.0.0.1. Klicks und Tasten kommen aus einem festen Startwert. Dazu Eingaben wie „1e999“, Klammern ohne Ende, 1.000 Zeichen Text, Emoji und `<b>`, Wechsel von Bereich und Frage, Zurück, Neuladen, Breiten von 320 bis 1280 px und Zeitsprünge bis 22 Tage.

| Lauf | Schritte | Umfang |
|---|---|---|
| Freies Klicken, 24 Läufe zu 3.000 Schritten (21 Startwerte, drei davon doppelt) | 72.000 | alle Bereiche, 701-mal neu geladen, 1.132 Zeitsprünge; jeder dritte Lauf der letzten Reihe um den Prüfungstag |
| Jede der 1.672 Fragen geöffnet und 15-mal hineingeklickt, drei Durchgänge | 85.000 | im letzten Durchgang 1.612 Fragen auch geprüft |

Nach jedem Schritt gesucht: Seiten- und Konsolenfehler, Verstoß gegen die Sicherheitsregeln, Absturzkasten, leerer Bereich, „NaN“, „undefined“ oder „[object“ im Text, seitliches Rollen, Stillstand über 5 Sekunden. Alle 50 Schritte dazu: ein Lernstand, den die App beim nächsten Laden reparieren müsste.

**Gegenprobe:** Sieben eingebaute Fehlerarten werden alle gemeldet. Verstoß gegen die Sicherheitsregeln und Stillstand sind nicht gegengeprobt.

## Meldungen, die keine App-Fehler waren
- **„Wird geladen …“ bleibt nach dem Neuladen stehen** (31 Meldungen): kommt von der gestellten Uhr des Testwerkzeugs. Springt sie zusammen über 24,8 Tage (2^31 Millisekunden) vor, stehen nachgeladene Bereiche still. Belegt mit denselben Bereichen: mit echter Uhr 0 von 50, mit gestellter Uhr ohne Sprung 0 von 50, mit 24 Tagen Vorsprung 0 von 9, nach 44 Tagen Vorsprung 25 von 25 beim Fehler-Deck. Das Werkzeug springt jetzt höchstens 23 Tage vor; danach trat es in 36.000 Schritten nicht mehr auf.
- **„NaN“ im Text:** war die eigene Eingabe des Tests in einem Antwortfeld.
- **Leere Seite nach „Zurück“ im ersten Schritt:** Der Browser verließ die App, wie es sein soll.

## Grenzen
- Zufall findet Abstürze, keine falschen Punkte und keine unverständlichen Texte.
- 60 der 1.672 Fragen wurden geöffnet und bedient, aber nicht geprüft.
- Die drei Fehlalarme sind im Werkzeug behoben. Die letzte Änderung („Zurück“ aus der App heraus) kam nach den großen Läufen; sie lief nur in der Gegenprobe und in neun kurzen Läufen.
- Nur Chromium mit Maus und Tastatur, ohne Finger, ohne Offline-Betrieb und mit einem Fenster. Laden beschädigter Dateien ist nicht dabei, das deckt SI3 ab.
- Kein neuer Test in `neu/`, weil es keinen Fehler zu sichern gab. `check.sh` ist nicht gelaufen: Es wurde kein Code geändert.

Wiederholen: `node docs/befunde/pruefung_2026-12/mess_zufall.mjs 3000 201,202` oder `--alle`, Gegenprobe `--probe 200`.
