# Lehren aus der Prüfung

Fehlerarten, die mehr als einmal vorkamen: Muster, Beispiel-ID, Suchweg.

- **Abgelaufenes Datum im Beispielziel** (M01-004, M01-020, M01-106, M01-201): `\d{1,2}\.\d{1,2}\.2026` über das ganze Frage-Objekt. Jahr weglassen oder „bis zum Jahresende“.
- **Lösung steht in der Formulierung** (M01-004, M01-005, M01-117): Nur eine Option beschreibt einen Mangel, der Methodenname steht in der Aussage, die Option zeigt den Rechenweg. Suchweg: Optionen ohne den Fragetext lesen.
- **Mitbestimmung und Zuständigkeit falsch** (M01-051, M01-109): Datenschutzbeauftragte beraten (Art. 39 DSGVO), der Betriebsrat bestimmt mit (§ 87 BetrVG). Suchweg: `Datenschutzbeauftragt|Betriebsrat` mit `zustimm|genehmig|Veto|einbezieh`.
- **Eigene Zahlen prüfen die Regel nicht** (M01-050): Trennt der falsche Weg vom richtigen? Den typischen Fehler einmal mitrechnen.
- **Falsche Option stimmt wörtlich** (M01-700, M01-462): Jede falsche Aussage einzeln als Wahr/Falsch-Satz lesen, ohne die Erklärung.
- **Fast gleiche Fragen** (M01-003/M01-462, M01-051/M01-551): Vor dem Umbau `pool_query.js suche` mit dem neuen Motiv.
- **Ablauf:** Nach Pool-Änderungen `suite.sh didaktik matrix gantt freitext wirtschaft` VOR dem Commit lesen; ``pruef_push.sh` fährt sie seit 22.12. mit. Matrixfragen: Die Kurzerklärung muss eine Zahl aus den Elementen nennen.
- **Umschreibungen ohne Gegenbeispiele machen die Bewertung zu milde** (B3): Erst Ergänzen allein hob falsche Aussagen von 23 auf 35 von 94. Immer frische falsche Antworten dagegenhalten, Verfahren in `funde/B3.md`.
- **„nicht“ zählt in Mehrwort-Begriffen nicht mit** (B3): „erfüllt nicht“ trifft auch „erfüllt“. Verneinte Gedanken als feste Wortfolge oder mit eigenem Wort fassen („kein Angebot“).
- **Etikett oder Zuordnung trägt das Wort der Lösung** (M01-960, M02-309): Klammerzusätze und Nachsätze in Etiketten, Paaren und Bildtexten gegeneinander lesen.
- **„Bewerten Sie“ ohne Maßstab** (M01-965): Steht der Grenzwert nur in der Lösung, gehört er in die Frage.
- **Einheit neben dem Feld, aber „7,15 Punkte“ gilt als falsch** (M02-535): Beim Rechenassistenten mit fester Lösungsliste zählt nur, was in der Liste steht. Für X05: Die übrigen Fälle stehen in `ALTLAST.einheit` (`bewertung.pool.test.ts`).
- **Kursdatei geändert:** danach `python3 tools/build_kurs.py`, sonst ist `kurs.gleichheit.test.ts` rot (K1).
- **Watt als „Stromverbrauch“** (M02-956, M03-007): Watt und Kilowatt sind Leistungsaufnahme, Verbrauch steht in kWh. Suchweg: `W Stromverbrauch|Stromverbrauch: \d+ W`, auch in den Kursdateien.
- **Anklickbild ohne Zonen für alle gezeichneten Felder** (M03-051): Nicht anklickbare Felder verraten sich als falsch. Suchweg: Zahl der Kästen im Bild gegen Zahl der Zonen. Poolweit erledigt (F036, F101).
- **Dateisystem-Schutz nicht verwechseln** (M03-606, M03-607): APFS und Btrfs arbeiten mit Copy-on-Write, Journaling haben NTFS, ext3, ext4 und XFS. Standard bei Red Hat ist XFS, nicht ext4. Suchweg: `APFS|Btrfs|CentOS`.
- **Kurzerklärung ohne Inhalt** (M03-309, M03-310): Sätze wie „… unterscheiden sich in …“ oder „haben spezialisierte Aufgaben“ durch die Lösung in einem Satz ersetzen.
- **Punkte in der Frage gegen die Punkteliste** (M03-618): Die Zahl im Text muss zum Höchstwert der `punkteliste` passen. Poolweit gemessen: Es bleibt M06-544 (Text 5, Liste 6), dort im eigenen Paket prüfen.
- **Artikel vor der Dropdown-Lücke verrät die Lösung** (M03-747, M01-603): „Eine ___“ passt nur zu einer Option. Suchweg: Artikel vor `___` gegen das Geschlecht aller Optionen halten. Poolweit durchgesehen (F038), sonst kein eindeutiger Fall.
- **Erklärung nennt Optionen, die es nicht gibt** (M03-627, M03-773, M03-907): Reste einer alten Fassung. Suchweg: jede verneinte Aussage der Erklärung in den Optionen suchen.
- **Vertauschbare Lücken** (M04-121): „zwei Teile: den ___ und den ___“ lehnt die umgekehrte richtige Antwort ab. Reihenfolge im Text festlegen („vorn“, „hinten“). Poolweit gemessen (F054): sonst kein Fall bei direkt benachbarten Lücken.
- **169.254 ohne Verbindung** (M04-044): Ohne Link zeigt Windows „Medium getrennt“, keine APIPA-Adresse. Suchweg: `169\.254` zusammen mit `LED|Kabel`. Poolweit durchgesehen (F051).
- **GPL „öffentlich machen“** (M04-009, M04-019): Der Quellcode steht den Empfängern zu, nicht der Öffentlichkeit. Suchweg: `GPL` mit `veröffentlich`.
- **Gleichwertiger Befehl gilt als falsch** (M04-913, M04-977, M04-983, M04-987): Der Bewerter kennt Reihenfolge und Bündel der Schalter, aber keine zusätzlichen Schalter (`netstat -ano`, `ls -la`) und keine zweiten Befehle (`netstat -r`). Suchweg: typ `konsole`, übliche Varianten durch `konsoleZeilen` schicken. Für M04-911 bis M04-987 erledigt.
- **Schreibtischtest ohne Schreibweise oder Startindex** (M04-944, M04-948, M04-953): Steht mehr als ein Wert in der Zelle, muss die Form in der Frage stehen; bei Listen der Index des ersten Elements. Poolweit gemessen (F066): sonst kein Fall.
- **Zwei Prüfungen nacheinander statt verschachtelt** (M04-974): Beim Struktogramm jeden Weg mit den vorhandenen Bausteinen suchen und unter `alternativ` ergänzen.
- **Spickzettel geändert:** danach `python3 tools/build_spick.py`, sonst ist `daten.gleichheit.test.ts` rot (K4).
- **Zutritt, Zugang, Zugriff vermischt** (M06-011, M06-079): Gebäude und Räume = Zutritt, Anmeldung am System = Zugang, Daten = Zugriff. Suchweg: `Zugang|Zutritt` mit `Gebäude|Ausweis`. Poolweit durchgesehen (F075).
- **Die Lösung ist eine Zahl aus der Aufgabe** (M06-010, M06-018): Das Ergebnis darf nicht schon als Angabe im Text stehen. Suchweg: richtige Option wörtlich in `frage` suchen.
- **IDS am falschen Segment** (M06-623): Ein NIDS sieht nur das Segment, an dem es hängt; am Core-Switch im LAN keinen DMZ-Verkehr.
- **Beauftragte „verantworten“ nicht** (M06-209): Datenschutzbeauftragte beraten und überwachen, verantwortlich bleibt das Unternehmen. Suchweg: `beauftragte.{0,40}verantwort`.
- **Erklärungen zweier falscher Optionen vertauscht** (M07-203, M07-205): Jede Erklärung gegen ihre eigene Option lesen. Poolweit über gemeinsame Wörter gemessen (F096): M07-205 war der einzige klare Treffer; M07-203 fiel nur beim Lesen auf, die Messung findet also nicht alle.
- **Das Verb nennt die Vertragsart** (M07-301, M07-302): „kauft“ oder „vermietet“ verrät die Lösung, wenn nach der Vertragsart gefragt wird. Neutral: „bezieht“, „stellt bereit“. Poolweit gesucht (F099): sonst kein Fall.
- **„Inhaber“ einer GmbH** (M07-405, M07-406): Eine GmbH wird von der Geschäftsführung vertreten. Suchweg: `Inhaber` zusammen mit `GmbH|AG|eG`. „Inhaber des Handelsgeschäfts“ (§ 48 HGB) ist dagegen richtig, das ist die Gesellschaft selbst (F103).
- **Rechenassistent ohne `dezimalen`** (M07-760): Dann gilt eine Toleranz von 0,01, also zwei Nachkommastellen. Zeigt die Erklärung nur eine, wird richtig Gerundetes abgelehnt. Rundung in den Schritttext und `dezimalen` setzen. Poolweit gemessen (F103): offen sind M03-532, M03-950 und M03-952 (Schritt 3, Rundung nicht genannt), dort in T01 bis T05.
- **Frage setzt eine andere voraus** (M07-717): „eines der gemieteten Geräte“. Jede Frage erscheint einzeln.
