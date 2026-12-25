# FB1 – Fremder Blick, erster Teil: die Kritik (23.12.2026)

**Stand:** Zwei Prüfer ohne Vorwissen haben die gebaute App im Browser benutzt: ein „neuer Azubi“ (390 px, Fingerbedienung) und ein „Ausbilder“ (1280 px), beide KI. Hier stehen ihre Funde und eine erste Einordnung am Code. **Geändert ist noch nichts, gegengeprüft auch nicht.** Das Beheben ist FB1b; die beiden Durchgänge muss es nicht wiederholen: nachstellen, Test zuerst rot, beheben, gegenprüfen lassen.

Az = Azubi, Au = Ausbilder. Wenn nicht anders vermerkt, haben sie den Weg zweimal nachgestellt.

## Klare Stolperstellen, Vorschlag zum Beheben
1. **Geschriebene Antwort zählt still nicht** (Az, Au): Üben → Freitext → „Antwort prüfen“ → „Nächste Frage →“. „Bewertung abschließen“ liegt weit unter dem Bild; ohne den Knopf wird nichts gebucht und nichts gesagt. Vorschlag: In `Ueben.tsx` kennt der Ablauf `geprueft` und `beantwortet`. Ist die live-Karte geprüft, aber nicht gebucht, fragt der erste Klick auf „Nächste Frage“ nach („Zur Bewertung“ / „Trotzdem weiter“).
2. **Falsche Antwort lässt sich nicht abschließen** (Az): Ohne erkannten Treffer bleibt „Bewertung abschließen“ grau, ohne Grund. Die Sperre ist Absicht gegen Fehlklicks (`Bestaetigung.tsx`). Vorschlag: Gibt es keinen Vorschlag, statt „Vorschläge übernehmen“ einen Knopf „Nichts davon trifft zu“; dazu ein Satz, warum der Abschluss noch gesperrt ist.
3. **Prüfungsergebnis nach dem Verlassen weg** (Az): Offene Bestätigungen gehen verloren, die vorläufige Note bleibt stehen. Vorschlag: letzte Auswertung im Speicher der Seite halten (am Objekt `lernstand.quelle`, damit Tests getrennt bleiben) und auf dem Startschirm der Simulation wieder öffnen lassen. `ortVon` prüft Platz und Zeit beim Nachbuchen; auch nach einem ersetzten Lernstand testen.
4. **„Nur alles richtig zählt“ steht auch in der Prüfung** (Au, `Einfach.tsx`), dort gibt es aber Teilpunkte („teilweise (40 %)“).
5. **✗ „nicht richtig“ trotz voller Punktzahl** (Au, M06-997): Bei „Nennen Sie zwei“ steht die dritte mögliche Lösung als falsch da. Vorschlag: „auch möglich“, wenn die Höchstzahl erreicht ist (`Bestaetigung.tsx`, `hoechstens`).
6. **„Aufgaben insgesamt: 40“** neben „Vier Aufgaben“ (Az): gemeint sind Fragen. Eingabe 8 ergab 15 Fragen ohne Hinweis (einmal gesehen).
7. **„Später prüfen“ kaum zu sehen** (Az): Die markierte Nummer hat nur einen dunklen Rand.
8. **Hilfetexte passen nicht zu jeder Aufgabe** (Au, `typhilfe.ts`): Netzplan verlangt den kritischen Weg, bei M01-900 fehlt das Feld; Gantt verlangt Vorgänger, bei M01-905 sind sie vorgegeben.
9. **„Datenmodell“ im Titel der 2. Prüfungsaufgabe** (Au): ER-Modell ist nicht AP1 (Entscheid 17.12.). Steht in `kern/tabellen/pruefung.ts` und in allen drei `pool/sets/uebung_*.json`; vorher nachsehen, woher der Titel stammt und ob ein Gleichheitstest daran hängt.
10. **Netzplan-Training** (Au): Nach dem Prüfen rutschen Lösungswerte aus den Kästen. Im Bild nachmessen.
11. **Satz zum Fehler-Deck nach der Prüfung** (Au): „Fragen mit weniger als der Hälfte der Punkte liegen jetzt im Fehler-Deck“ stimmt nicht für Fallaufgaben (Prüfung 1: 28 solche Fragen, 13 im Deck). Text anpassen. Leer gelassene Fragen heißen „falsch“ statt „nicht beantwortet“ (Az, Au).
12. **„Nicht bestanden“ nach der AP1-Prüfung** (Au): Teil 1 muss nach seinem Fachwissen nicht einzeln bestanden werden. Erst per Websuche belegen (Ausbildungsordnung Fachinformatiker, Bestehensregel), dann einen Satz ergänzen.
13. **Rechen-Generator leer nach „Jetzt üben: A1“** (Az): Der Text nennt den Weg, ein Knopf dorthin fehlt.
14. **Ergebnis unter dem Bildrand** (Az): Bei Zuordnung und Lückentext steht „Nicht richtig.“ erst unter der langen Lösung.
15. **Fehler-Deck morgens** (Az, je einmal): „Jetzt fällig (0) – alles liegt in der Zukunft“, darunter 56 Karten mit „heute“. Uhrzeit nennen?

## Entschieden oder kein klarer Fehler: höchstens nach `offen.md`
- **„Kann ich schon“ zählt als richtig** (Az, Au): Nutzer-Entscheid 25.11.2026 (E081, `kern/gekonnt.ts`), bleibt. Messwert für eine neue Frage an den Nutzer: 120-mal gedrückt, nichts beantwortet, ergab „100 % richtig“ und „Bereitschaft AP1 46 %“.
- **Karten aus dem Verlauf sind nur Anzeige** (Az, „weitergeblätterte Frage ist verbrannt“): Nutzer-Entscheid 16.12.2026.
- **Angefangene Antwort weg beim Bereichswechsel** (Az): größerer Umbau.
- **„x geübt“ zählt gezogene statt beantwortete Karten** (Az, Au), Zufallsaufgaben und Prüfungen ändern die Bereitschaft nicht (Au), 20 Prüfungsfragen ändern „heute“ nicht (Az).
- **Keine Punkte je Frage in der Prüfung, Uhr rollt weg** (Au).
- **M02-500 ohne ✓/✗ je Schritt** (Au), gilt für den Typ Rechenassistent.
- **Andere richtige Lösungen:** M04-973 mit herunterzählendem n (Au); M04-052 lehnt `ping ::1` und `tracert -d 8.8.8.8` ab. Bei der Konsole wären zwei akzeptierte Schreibweisen mehr eine kleine Änderung (Art `bewertung`).
- **Begriffe** „Gutschrift 0 von 2“, „Nachprüfungen“, „Wissenspunkt“ im Fehler-Deck unerklärt; Abkürzungen erst nach 30 Antworten offen (Entscheid, bleibt) (Az).
- **Tagesserie** nahm A1, das einzige geübte Gebiet, obwohl der Text das am wenigsten geübte verspricht (Az): Ab fünf Antworten gilt laut `tagesserie.ts` die schlechteste Quote, der Text sagt „später dein schwächstes“. Text und Regel vergleichen.
- **Kurs 1.2, Unterpunkte durchnummeriert** (Az): Im Quelltext stehen Striche unter jeder Nummer; die Anzeige in `kursmd.ts` im Bild prüfen. Das wäre ein echter Anzeigefehler.

## Gelobt
Rechenweg und Netzplan mit Folgefehlern, die Erklärungen samt „Warum sind die anderen falsch?“, der Kursabschnitt über der Karte, die Kurzseite zum Prüfungstag.

## Nicht geprüft
Übungsprüfung 3, Zeitablauf, AP2, Lernplan über mehrere Tage, echtes Gerät.
