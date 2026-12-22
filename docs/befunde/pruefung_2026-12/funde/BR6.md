# BR6 – Bestes Verfahren ohne Netz eingebaut (22.12.2026)

**Kurz:** Kein Verfahren ohne Netz erkennt falsche Aussagen zuverlässig (BR5). Die App zeigt dem Lerner darum jetzt den eigenen Satz, auf dem ihr Vorschlag beruht,
damit er selbst prüft, ob die Aussage stimmt. Die Vorschläge selbst sind unverändert, die Messwerte auch.

## Versuch: typische falsche Aussagen je Frage hinterlegen
829 Muster für die 80 Testfragen („Lastenheft erstellt Auftragnehmer“), geschrieben von vier Subagenten, die nur Frage, Musterlösung und Kernpunkte sahen. 800 frische Übungsantworten
von vier anderen; was dort eine richtige Antwort traf, fiel weg (10 Muster). Erst danach am Testsatz gemessen. Trifft ein Muster, macht die App keinen Vorschlag.

| Falsche Aussage anerkannt | heute | mit Mustern |
|---|---|---|
| Testsatz 1 | 23 von 94 | 18 von 94 |
| Testsatz 2 | 30 von 75 | 27 von 75 |
| Übungsantworten | 162 von 400 | 140 von 400 |

Richtige Antworten kostet das in beiden Testsätzen keine. **Trotzdem nicht eingebaut:** 8 von 53 Fällen weniger, dafür rund 1.500 neue Einträge im Pool, die jemand prüfen und pflegen müsste.
Falsche Aussagen sind zu vielfältig, um sie aufzuzählen. Auch Satzbezug, Verneinung und Wortstamm sind nicht eingebaut (Zahlen in `BR5.md`).

## Eingebaut (`neu/src/kern/neutypen/punkteliste.ts`, `fragetypen/Bestaetigung.tsx`)
- Unter einem Vorschlag steht „gefunden in: „…““ mit dem eigenen Satz, direkt über der Lösung. Nur bei freiem Text mit mehreren Sätzen; bei Nennungen gab es das schon.
- Der Hinweis darüber sagt jetzt, dass auch ein falscher Satz einen Vorschlag auslösen kann.
- Fünf neue Tests; vor dem Einbau war die Fundstelle rot. Angesehen bei 390 und 1280 px, kein seitliches Schieben. Gebaut nur zum Ansehen, `v2/` zieht das nächste Kontroll-Paket nach.

## Gegenprüfung (Sonnet)
Vorschläge, Punkte und Buchung sind unverändert. Vier Einwände zum Zitat trafen zu und sind behoben, danach nicht noch einmal gegengeprüft:
- An „ggf.“, „inkl.“, „Nr. 5“ und „10. Mai“ wurde getrennt. Aus „gilt ggf. nicht für die Haftung“ wurde „nicht für die Haftung“.
- Ein Zeilenumbruch mitten im Satz schnitt „kein“ ab. Jetzt trennt nur der klare Fall, im Zweifel wird mehr zitiert.
- Sehr lange Sätze wurden hinten gekürzt, das Wort fehlte dann. Jetzt gibt es über 300 Zeichen kein Zitat.
- Mehrere Sätze mit „)“ oder „“““ am Ende wurden zusammengezogen.

Voller Testlauf in `neu/`: 27 Tests rot, dieselben 27 auch ohne diese Änderung (Kurs, Pool und Schnappschüsse nach Arbeit der Spuren A und B). Sie stehen in `fuer_c.md` für KX1.

## Grenzen
- Ob Lernende dadurch ehrlicher bestätigen, ist nicht gemessen; dafür bräuchte es echte Lernende. Dass der Vergleich mit einzelnen Gedanken der Lösung hilft, sagt R14 in `bewertung_recherche.md`.
- „Vorschläge übernehmen“ hakt weiter alles Vorgeschlagene auf einmal an, auch Falsches. Steht als Frage in `offen.md`.
- 18 der 80 Testfragen haben keine Punkteliste und damit keine Fundstelle; dort schlägt die App höchstens „Teilweise“ vor.
- Zu streng bleibt die App bei Fragen ohne ergänzte Umschreibungen (Testsatz 2: 36 %). Das lösen P01 bis P08.

Vorschläge mit Netz: `funktionen.md`.
