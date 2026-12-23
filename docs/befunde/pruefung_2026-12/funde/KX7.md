# KX7 – Kontrolle, übernimmt KX4, KX6 und KZ0 (23.12.2026)

Voller `check.sh` mit `CI=true`: **ALLES GRÜN**, Baum c1ce76947241, 4669 Tests, Testabdeckung 98,58 % der Anweisungen und 94,81 % der Zweige, `v2/` neu gebaut. Geprüft ist der Stand samt Z309; was andere Spuren danach gepusht haben, prüft KZ1.

| Zusätzlich (sonst nur auf GitHub) | Ergebnis |
|---|---|
| Rauchtest in Chrome | grün |
| axe in Chrome | grün, 78 Ansichten, 0 Verstöße |
| Semgrep | 80 Regeln, 0 Funde |
| Offline und Update (`offline.js`) | 8 von 8 Punkten, erstmals mit der Rückfrage „Jetzt abgeben“ |

**Rot war nichts.** Keine Prüfregel abgeschwächt. Kurs, Spickzettel und Fragenkennungen neu erzeugt: keine Änderung.

## Offene Punkte behoben (Tests zuerst rot)
- **Code-Aufgaben** (Z012): Eine richtige Zeile an falscher Stelle galt als sicher richtig, etwa der Zähler im falschen Block. Jetzt heißt es „prüfe den Ablauf“, und der Lerner bestätigt selbst. Gegenprüfung mit 793 Antworten: kein Punktvorschlag geändert, SQL unverändert.
- **Lexikon** (Z318): Direktvertrieb, Domäne und Zwei-Faktor-Authentifizierung fehlten und stehen wieder drin. Gegenprüfung über 85 Fragen: sonst nichts geändert.
- **Untergrenze der Testzahl:** 4546 auf 4669.

## Grenzen
- Auch gleichwertige Programme mit anderer Reihenfolge bekommen den Hinweis, etwa zwei vertauschte Startwerte. Sie verlieren keine Punkte, wenn der Lerner bestätigt.
- Bewusst nicht geändert, mit Grund in `fuer_c.md`: SQL-Name nach AS, Knopf „Mehr zu diesem Thema üben“, Meldung „keine Frage frei“.
- Mutationstest nicht gemessen (nur Nachtlauf).
