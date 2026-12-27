# K2b, erster Teil: Behebungen am Code, 27.12.2026
**Ergebnis:** Die vorrangigen Funde aus Z2, Z3, Z6 und fast alle übrigen am Code sind behoben, je mit Test. vitest 5684 grün (14 neue), Qualitätszahlen nicht gestiegen, `v2/` gebaut, Rauchtest grün. Fragen und Lehrtexte stehen noch aus (K2bb).

| Fund | Behebung | Beleg |
|---|---|---|
| Z3, Auswertung auf 34 px abgeschnitten | feste Höhe in `accordion.tsx` gestrichen | `rauch.js` klappt Übungsprüfung 1 auf: vorher 41 von 41 abgeschnitten, jetzt 0 bei 1280 und 390 px |
| Z2 Nr. 1, Z6 Nr. 1, voller Speicher | zweiter Versuch ohne die abgelegte Prüfung, Hinweis an den Lerner, Kopie der Prüfung erst nach dem Speichern gelöscht | Tests in `lernstandort`, `k2.pruefung`. **Im Browser noch nicht gemessen** |
| Z6 Nr. 2, kopierter Tab | `startTs` im Verlauf, dieselbe Prüfung wird nur einmal gebucht, die vorhandene Auswertung erscheint | Test laufend und abgelaufen, alter Verlauf ohne Feld lädt |
| Z2 Nr. 2, M04-944 und M04-945 | gleiche Zahlen gelten nicht als geraten, wenn die abgelesenen Zellen überwiegend stimmen | 15 statt 7 von 16; Grenze in `offen.md` |
| Z2 Nr. 3, zwei Tabs | Bewertung geht vom Lernstand aus, nicht von der Kopie im Schirm | Test |
| Z2 Nr. 4, fremdes Bild | es gilt nur das Bild aus dem Bestand | Test |
| Z2 Nr. 5, Fallaufgaben | Titel bekommt nach jedem Start den Fokus | Test |
| Z2 Nr. 6, kurze Prüfungen | bei 12, 16, 20 und 24 Fragen immer 1 bis 2 Schreibtischtests | je 200 Ziehungen |
| Z2 Nr. 8 | Verlauf nennt den Tag, an dem die Prüfung zu Ende war; Fehler-Deck rechnet ab jetzt | Test |
| Z2 Nr. 9 und Leitung Nr. 6, Rechenweg | „40 Mbit/s = 5 MB/s“ zählt, „5,31 Gbit/s = 5,31 GB/s“ ist falsch, nur Raten mit „/s“ | Test mit 13 Zeilen |
| Z4 | Datum deutsch in Statistik und Verlauf | Tests nachgezogen |
| Z3 klein | „Klausur K3“ gestrichen, Satz zum zweiten Klick nur beim Wählen | Test |
| Z5 | Hinweis unter der Notiz hat Platz für zwei Zeilen, Abstand unter Tabellen | **im Browser noch nicht gemessen** |

Ein frischer Prüfer las den ganzen Unterschied: ein Fund (Grenze bei M04-944, `offen.md`), sonst nichts.
