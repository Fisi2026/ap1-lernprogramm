# CR2 – Audit des Kerns `neu/src/kern` (23.12.2026)

Alle Dateien nach `code_pruefliste.md` gelesen, von drei Prüfern mit getrenntem Bereich (große Datentabellen nur gemessen). Jeder Fund durch Ausführen nachgestellt. Breitprobe über 1.687 Fragen:
Musterantworten zählen voll, falsche nicht, kein Absturz. Eine von außen ausnutzbare Lücke wurde nicht gefunden (eigenes Paket SI1).

## Behoben, jeder mit Test, der vorher rot war (`cr2.test.ts`, `lernstandort.test.ts`)
| Bereich | Mangel |
|---|---|
| Netzplan | „14 Tage“ als Projektdauer galt als falsch, „14“ als richtig |
| Rechenschritt | „1.500 €/Monat“ wurde als 1,5 gelesen |
| Rechenweg | „2 / 98 = 2,04 %“ galt als Rechenfehler |
| Rechen-Generator | „4“ galt für 4000 GB; „4.000 Sekunden“ und „120 Adressen“ galten als falsch |
| Ziehung | Ein kleines Thema löschte, was in allen anderen schon dran war |
| Ziehung | In kleinen Themen wurde neu gemischt, obwohl noch Ungesehenes da war (229 von 856 Fällen) |
| Lernstand | Ein Stand aus einer neueren App konnte ungesichert überschrieben werden; ein alter Zuschauer-Tab füllte den Speicher mit Sicherungen |
| Lernstand | Eine fremde Datei mit riesiger Stufe konnte Üben anhalten |
| Tooltips | Erklärungen nannten die Lösung, etwa „Lastenheft: … des Auftraggebers“. 48 von 382 Tooltips fallen weg, im Zweifel lieber keiner |
| Kurs | 67 Stellen zeigten Sternchen statt Fettdruck, eine `<em>` |
| Fehler-Deck | „morgen“ für heute Abend, „in 4 Tagen“ für drei |
| Frage melden | Doppelter Versand, Versand trotz Rücknahme, bei vollem Speicher gar kein Versand (RO1) |
| Suchfelder | Lexikon und Spickzettel fanden „W-LAN“ und „Kaeufermarkt“ nicht; die Suche fand zerlegte Umlaute nicht |
| Lexikon | „Kritischer Weg“ und „Bezugspreis“ standen doppelt; bei UG galt „haftungsbeschränkt“ allein |
| Datei sichern | Nach Mitternacht trug die Datei das Datum von gestern |

Dazu rund 25 veraltete Kommentare berichtigt. Zwei alte Tests vergleichen Tooltips und Lexikon mit der früheren App; die gewollte Abweichung ist dort benannt und begrenzt.

## Gegenprüfung (Sonnet)
Alt gegen neu über Lücken-, Rechen-, Trace- und Kalkulationsfragen: Keine Musterantwort kippt. Ein neuer Test bewies nichts, ist berichtigt und jetzt ohne die Behebung rot.
Voller `check.sh`: **ALLES GRÜN**, Baum 8a2b529856c3, 4316 Tests, `v2/` neu gebaut.

## Bewusst gelassen
- Pseudocode in falscher Reihenfolge, spätere Selbstkorrektur in der Simulation: `offen.md`.
- Zwei Browserfenster können dieselbe Meldung weiter doppelt senden. `historieNachziehen` ändert immer den letzten Eintrag: Verdacht, kein Weg in der App nachgestellt.
- Schlüsselbegriff „Constructor“ ließe die Bewertung abstürzen; keine Frage benutzt ihn.
- Bei „€/Jahr“ statt „€/Monat“ zählt nur der Betrag.
