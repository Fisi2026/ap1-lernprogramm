# K2bbb: Rest am Code und voller Lauf, 27.12.2026
**Ergebnis:** Alle Funde aus `fuer_c.md` sind erledigt. Voller `check.sh` mit `CI=true`: ALLES GRÜN, 5702 Tests, `v2/` neu gebaut.

| Prüfung | Ergebnis |
|---|---|
| `rauch.js`, `axe.js` (Chrome) | grün, 156 Ansichten, 0 Verstöße |
| `mess_alt_neu.mjs` | rc 0, keine Regel verletzt, jede Abweichung gehört zu einem Entscheid oder Fund |
| Skripte in `ausfuehrung/` | grün; `konsole_linux.py` nicht gefahren, hier fehlen `ip` und `ping` |
| Semgrep | **nicht gemessen**: Die Regeln liegen in einem fremden Repo, auf das dieser Lauf nicht zugreift |

## Behoben
- **Z2 Nr. 7:** „Sicher“ und „Geraten“ bleiben beim Zurückblättern stehen, in der Tagesserie auch nach Bereichswechsel und Neuladen. 2 Tests, zuerst rot.
- **Z7 Nr. 2:** Ist die ganze Antwort nur „keine Ahnung“ oder „weiß ich nicht“, schlägt die App nichts vor. „Die IT hat keine Ahnung“ zählt weiter. 16 Tests, zuerst rot. In `mess_alt_neu.mjs` als eigener Grund nur für genau diese zwei Antworten.
- **M06-016:** Der Begriff „zwei Faktoren Wissen Besitz“ aus K2bb ist wieder entfernt. Er hob zwei bekannte falsche Antworten („einer von zwei Faktoren reicht“) von 0,6 auf 0,8.

## Im Browser gemessen (Chrome, Zweig gegen v2.15.0)
**Voller Speicher:** Übungsprüfung 1 mit 26 bis 27 beantworteten Aufgaben abgegeben, 6 weitere Fragen geübt, neu geladen.

| Frei | v2.15.0 | Zweig |
|---|---|---|
| 300 KB | Prüfung, Fehler-Deck, Antworten da | ebenso, dazu die ausführliche Auswertung |
| 60, 20 und 4 KB | Prüfung, Fehler-Deck, alle 6 Antworten da | ebenso; die ausführliche Auswertung fehlt, die App sagt es |

- Damit ist der Verlust aus Z6 behoben, auch bei 4 KB.
- **Notiz, 390 px:** tippen, dann „Frage melden“ 0,15 s drücken. v2.15.0: Knopf rutscht 19,5 px weg, Klick verloren. Zweig: Knopf bleibt stehen, Bereich geht auf.
- **Tabelle M04-956, 390 px:** 8 px Abstand unter der letzten Zeile, vorher 0. Der Rollbalken selbst ist im Chrome ohne Fenster nicht zu sehen; mit WebKit nicht nachgemessen.

## Für V1
- **`simulation.jsdom.test.tsx` war im ersten vollen Lauf einmal rot** (1 Test, Name nicht festgehalten). Danach grün: 26 Läufe einzeln, zwei volle Läufe. Ursache offen, vermutet: Rechner unter Last oder Zufall der Ziehung. Wird er wieder rot, Namen und Meldung sichern.
- **M06-119:** Seit der neuen Fragestellung zählt „falsche Daten“ nicht mehr, weil es in der Frage steht. Antworten nur mit Kürzeln („C: hoch, I: hoch, A: normal“) bekommen dadurch 0,67 statt 1. Der Lerner kann den Punkt anhaken.
- Weil sich Bewertung, Ablauf und Tagesserie geändert haben, gelten für `wortsalat.ts`, `punkteliste.ts`, `uebenablauf.ts`, `serienlauf.ts`, `Karteikarte.tsx` die Vorgaben zu geändertem Code (AUFTRAG.md, V1). Ein zweiter Leser hat diese Änderungen noch nicht gesehen.
