# CK1bb – Fragetyp-Kern `neutypen/` klarer (23.12.2026)

Alle 27 Dateien ganz gelesen, in zwölf davon und in `pruefe.ts` vier Umbauten, je ein Commit. Kein Verhalten geändert. Kürzer wurde es praktisch nicht. Damit ist der Kern durch.

| Umbau | Vorher | Nachher |
|---|---|---|
| Einfache Prüfungen (`pruefe.ts`) | „Text mit Inhalt“, „ganze Zahl“ und „Texte einer Liste“ in zehn Dateien ausgeschrieben, zum Teil als eigene Helfer mit verschiedenen Namen | `istGefuellt`, `istGanz`, `texteAus` |
| Folgefehler (`netzplan.ts`, `gantt.ts`) | „richtig, sonst folgerichtig, sonst falsch“ viermal, der Hinweistext zweimal | `urteilMitFolge`; die Projektdauer nutzt `bezugsdauer` |
| Rechenweg (`rechenweg.ts`) | Soll-Werte je Schritt dreimal, zusammenfallende Schritte zweimal zusammengestellt; Treffer zweimal gerechnet | `sollWerte`, `setzeGleiche`, ein `treffer` |
| Diagrammvergleich (`diagramm_vergleich.ts`) | Nachbarn und Kardinalität an je zwei bis drei Stellen mit allen Einzelheiten abgefragt | `nachbarnSoll`, `nachbarnEigen`, `trifftKard` |

## Nachweis
- Vergleichslauf gegen 83f9bd9: 190.160 Ergebnisse in 60 Gruppen gleich, dazu 2923 Kern-Tests, Typen und oxlint grün, jeweils nach jedem Umbau. Kein Test geändert. Danach nur zwei Kommentare.
- Voller `check.sh` am Ende: ALLES GRÜN. Bündel 554,45 kB (vorher 554,53).
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt): alle vier Umbauten klarer. Zwei Hinweise zu Kommentaren umgesetzt. Seine offene Frage ist geklärt: `bezugsdauer` nimmt wie vorher das größte FEZ aller Vorgänge.
- Einziger denkbarer Unterschied: ein Schritt mit der Kennung `__proto__` im Rechenweg. Im Pool gibt es keinen, sie ist kein sinnvoller Name.

## Bewusst gelassen
- `validierung.ts` hat ein eigenes `nichtLeer`: Dort gelten Leerzeichen als Inhalt. Angleichen wäre eine andere Regel.
- `maximum` steht in sieben Typen als kurze Summe. Eine gemeinsame Funktion sagte nicht mehr als die Zeile selbst; Netzplan und Gantt runden zusätzlich.
- `pruefeGewichte` in Netzplan und Gantt: andere Felder, andere Meldungen (wie CK1).
- `besterWeg` und `besser` im Rechenweg sehen gleich aus, entscheiden Gleichstände aber verschieden.
