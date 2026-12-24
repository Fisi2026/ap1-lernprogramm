# LG1: Probe für den Livegang (24.12.2026)

Plan, Rückweg und Sieben-Tage-Liste stehen in `livegang.md`. Alles lief in Wegwerf-Kopien außerhalb des Arbeitsbaums; nichts wurde eingemischt oder ausgeliefert.

**Ergebnis:** Kein Hindernis gefunden. Kein Konflikt mit `main`, voller Prüflauf nach dem Einmischen grün (5039 Tests), Lernstand in beide Richtungen gleich, Rückweg geprobt.

| Checkliste | Ergebnis |
|---|---|
| F1 Bau wiederholbar | ok, zweimal gleich |
| F2, F3 Reihenfolge, Migrationen | ok, Ablauf unverändert, keine neue Migration |
| F4 kein Aufteilen des Verkehrs | steht im Plan |
| F5 Rückweg | geprobt: Geräte übernehmen die alte Fassung beim zweiten Öffnen, `git revert` ergibt den Stand davor. Die Kennung der Live-Version liest die Leitung ab |
| F6 Datenbank-Merker | steht im Plan, liest die Leitung ab |
| F7 Funktionen einzeln zurücknehmbar | **nicht erfüllt**: Inhalt und App lassen sich nicht trennen (26 oder 61 rote Tests) |
| F8 Sicherheit | SI1 bis SI4 und EA2 liegen vor, keine ausnutzbare Lücke gemeldet |
| F9 Zeitpunkt | Entscheid des Nutzers |

## Stolpersteine der Probe
- Der lokale Testserver `dienst.py` verglich Dateizeiten: War die neue Fassung früher ausgecheckt als die alte, kam „nicht geändert“, und das Update schien auszubleiben. Kein Fehler der App; mit abgeschaltetem Zeitvergleich ging jeder Umstieg.
- Schritt 1 enthielt zuerst alle Berichte. Der Gebiets-Wächter wurde rot, weil `SORTIERUNG_PRUEFUNGSORDNUNG.md` zum neuen Fragenbestand gehört. Die Datei geht jetzt mit Schritt 3.
- Antworten wurden als Lernstand eingesetzt, nicht einzeln in der Oberfläche getippt.
