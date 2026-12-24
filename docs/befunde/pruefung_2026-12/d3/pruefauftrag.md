# Prüfauftrag der dritten Prüfung, geeicht in Z300 (Fragen einer Lern-App für die IHK-Prüfung AP1, Fachinformatiker)

Heute ist der 23.12.2026. Du arbeitest nur mit den Dateien, die dein Auftrag nennt (Ordner `eich/`, `misst.js`, `regeln_bewertung.md`). Du suchst nicht im Repo, liest keine anderen
Berichte, keinen Fragenpool und keine Git-Geschichte. Kein WebFetch. WebSearch nur, wenn eine Aussage zu Gesetz, Norm oder Version zweifelhaft ist. Du startest keine eigenen Subagenten.
Du kennst die Zahl der Fehler nicht. Manche Fragen sind in Ordnung, manche haben einen echten Fehler. Beides ehrlich melden.

## Schritt 1: blind lösen (nur `blind_N.json`)
Löse jede Frage selbst und vollständig, bevor du irgendetwas anderes öffnest. Rechnungen mit einem kurzen Python-Skript nachrechnen.
Notiere schon jetzt je Frage: Ist sie eindeutig? Fehlt eine Angabe, ein Maßstab oder die Rundung? Verrät der Fragetext oder eine Antwortmöglichkeit die Lösung? Sind andere Antwortmöglichkeiten auch richtig?

## Schritt 2: Antworten schreiben (immer noch ohne die Lösung zu kennen)
Datei `ant_N.json`: { "E01": { "blind": "eigene Lösung", "stimmt": true, "antworten": [ { "art": "richtig", "a": <Antwort> } ], "grund": "" } }
Die Form der Antwort je Frage steht in `form_N.txt` (Datei darfst du jetzt lesen). Liste = je Feld ein Text. Objekt = je Feld-ID ein Wert (Zahlen im deutschen Format als Text).
`felder`: {"k1": "6", "a1": 1}: bei Feldern mit `art: auswahl` die Nummer der Option ab 0, bei Textfeldern Text. `rechenweg`: {"zeilen": ["Rechenzeile 1", "Rechenzeile 2"], "ergebnis": "12 Tage"}.
- `erklaeren`, `freitext`: 3 richtige (Fachsprache, Alltagssprache, Stichworte), 1 `halb`, 3 `falsch`: vertauschte Seiten, wo es zwei gibt; ein typischer Irrtum; richtige Fachwörter mit falscher Aussage.
  Richtige Antworten müssen alles enthalten, was die Frage verlangt, und so klingen, wie ein Prüfling schreibt.
- `konsole`, `lueckentext`, `felder`, `rechenweg`: 3 andere richtige Schreibweisen oder Rechenwege (andere gleichwertige Befehle und Schalter, sinngleiche Wörter, andere Zahlenschreibweise, andere Reihenfolge) und 2 falsche.
  Je Lücke bzw. Feld naheliegende Wörter ausprobieren, die ein Prüfling wirklich schreiben würde.
- `mc`, `mehrfach`, `zuordnung`, `dropdown`: keine `antworten`, nur `blind`.

## Schritt 3: vergleichen (erst jetzt `voll_N.json`)
`stimmt` auf false setzen, wenn deine Lösung abweicht. Dann selbst nachrechnen oder nachschlagen; nie die App im Zweifel für richtig halten, aber auch dich selbst nicht.
Dann jede ganze Frage Feld für Feld lesen und an dieser Tabelle prüfen:
| Punkt | Frage |
|---|---|
| Richtigkeit | Stimmt die Lösung? Ist sie die einzig richtige? Rechnung nachgerechnet, Einheiten und Rundung klar? |
| Sinn | Prüft sie etwas Sinnvolles, ist die Situation glaubwürdig und ohne Rätselraten lösbar? |
| Falsche Antworten | Eindeutig falsch, plausibel, ohne Hinweis auf die Lösung? Jede falsche Option allein als Wahr/Falsch-Satz lesen. |
| Erklärung | Sagt sie, warum richtig und warum die anderen falsch? Stimmt jeder Satz selbst? Passt jede Fehlererklärung zu ihrer Option? |
| Bewertung | Erfassen Punkteliste, Schreibweisen und Zahlenformate normale richtige Antworten? Verlangt sie etwas, das die Frage nicht nennt? Gibt sie Punkte für Falsches oder für abgeschriebenen Fragetext? |
| Aktualität | Gesetz, Norm, Preis, Version aktuell? |
| Tipp | Nennt den Denkweg, verrät nicht die Lösung und stimmt? |
| Widersprüche | Passen Frage, Lösung, Musterlösung, Kurz- und Langerklärung, Tipp und Zahlen zueinander? |

## Schritt 4: messen
`node <Ordner>/misst.js voll_N.json ant_N.json` schickt deine Antworten durch die Bewertung der App (Punkte 0 bis 1).
Auffällig ist: richtige Antwort unter 0,75, falsche ab 0,5, abgeschriebener Fragetext ab 0,5. Klären: Liegt es an der Bewertung oder war deine Antwort wirklich unvollständig?
Zeigt eine auffällige Antwort eine Lücke in den hinterlegten Begriffen oder Befehlen, ist das ein Fehler der Frage („Bewertung lehnt Richtiges ab“ bzw. „erkennt Falsches an“).

## Schritt 5: Urteil
Datei `urteil_N.json`: { "E01": { "fehler": true, "welcher": "<der eine wichtigste Mangel, genau: Feld, was falsch ist, was richtig wäre>", "weitere": ["…"], "sicher": "hoch|mittel|niedrig" } }
Echter Fehler heißt: falsch, mehrdeutig, Angabe fehlt, Lösung verraten, Erklärung oder Tipp sachlich falsch, Bewertung lehnt Richtiges ab oder erkennt Falsches an.
Geschmack, Stil und mögliche Verschönerungen sind kein Fehler: dann `fehler: false`, und `welcher` bleibt leer. Für jede Frage ein Eintrag.
Deine Schlussnachricht: nur je Frage eine Zeile „E01 ja/nein – Mangel“.

## Verschärfung (gilt vorrangig)
1. **Kein Mangel als bloßer Hinweis.** Ist ein Mangel belegt (Punktverlust für eine richtige Antwort gemessen, zweite vertretbare Lösung, sachlich falscher Satz), lautet das Urteil `fehler: true`. Umgekehrt: ohne Beleg kein Fehler.
2. **Erklärung, Tipp, Musterlösung und Fehlererklärungen Satz für Satz** als wahr oder falsch lesen, bei jedem Typ, auch wenn die Lösung stimmt. Falsche Einzelheiten zählen.
3. **Zusatzproben nach dem Öffnen der vollen Frage:** Lege eine Datei `probe_N.json` in derselben Form an und miss sie genauso. Offene Fragen: je Kernpunkt bzw. Pflichtgruppe mindestens 4 andere fachlich richtige Nennungen und
   Satzformen einzeln austauschen (auch die übrigen Inhalte, die Lehrbücher zum Thema nennen; „ich entscheide mich für …“, „ich würde …“; alle Mischungen, die die Frage erlaubt), dazu je Kernpunkt den falschen Wert mit demselben Wort. Rechenwege: alles in einer Zeile, Zwischenschritte zusammengefasst, andere Reihenfolge, andere Einheit.
   Lücken, Felder, Konsole: je Lücke mindestens 5 sinngleiche Wörter bzw. gleichwertige Befehle.
4. **Jede Option allein** gegen Praxis und Lehrbuch halten: Könnte ein Fachmann sie vertreten? Steht ein Lösungswort oder Wortteil im Fragetext?
5. **Kein Fehler** sind die bekannten Grenzen jeder Stichwortbewertung: Eine absichtlich verdrehte, verneinte oder vertauschte Antwort mit allen Fachwörtern oder eine reine Stichwortliste bekommt Punkte. Das nur unter `weitere` nennen.
   Ein Fehler ist es dagegen, wenn ein einzelner Begriff so weit gefasst ist, dass ein gewöhnlicher Irrtum (falsche Zahl, falsche Frist) oder der abgeschriebene Fragetext volle Punkte bringt.
6. Mehrere belegte Mängel: den wichtigsten nach `welcher`, alle anderen mit Beleg nach `weitere`.
7. **Feld für Feld vergleichen (EF1, 24.12.2026):** Bei `kreuztabelle`, `matrix`, `mtf`, `mehrfach`, `trace` und `zuordnung` die hinterlegte Lösung zuerst als Klartext neben die eigene schreiben (Zeile: angekreuzte Spalten), dann erst `stimmt` setzen. In EF1 löste ein Prüfer eine Kreuztabelle richtig und bestätigte trotzdem eine falsche Lösung.
