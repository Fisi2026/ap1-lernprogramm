# Bewertung: Wissenspunkte + Fehler-Deck (09.12.2026)

Unabhängige Bewertung (Sitzung bew-wissenspunkte, Opus), Stand main `ff982c7` (v2.14.28). Nur bewertet, nichts am App-Code geändert.
Bereich: `neu/src/kern/deckpunkt.ts`, `fehlerdeck.ts`, `verbuchen.ts`, `ziehen.ts` (Deck-Zweig), `gekonnt.ts`,
`neu/src/schirme/Fehlerdeck.tsx`, `useKartenbuchung.ts`, `pool/wissenspunkte/*.json`, `docs/plaene/PLAN_E3_DECK_WISSENSPUNKTE.md`.

## Kurzurteil

Die Idee trägt: Nach einem Fehler kommt nicht dieselbe Frage wieder, sondern eine **andere Frage zum selben Wissenspunkt**.
Das prüft, ob der Lerner den Stoff verstanden hat. Die Antwort wird nicht einfach wiedererkannt. Die Daten sind sauber: 1513 von 1513
Pool-Fragen haben einen Punkt, kein Punkt ist ohne Frage und jedes Ziel ist im eigenen Thema erreichbar. Die Suiten sind grün.
**Drei Schwächen gibt es im Zusammenspiel mit anderen Wegen und beim Abstand:**
1. Drückt der Lerner auf „Kann ich schon“, bleibt die Karte für immer im Deck liegen. Simuliert wurden 15 % „Kann ich schon“ bei
   richtigen Antworten: Nach 30 Tagen waren das 67 von 69 Deck-Karten.
2. Ein Punkt gilt nach nur 2 Treffern als „sicher“. Im Median verlässt eine Karte das Deck nach 4 Tagen, ein 7-Tage-Abstand
   wird bei MC-Karten nie geprüft. Für eine Prüfung in ca. 11 Wochen ist das kurz.
3. Wer wenig übt, bei dem staut sich das Deck. Bei 20 Fragen pro Tag lagen nach 30 Tagen 40 Karten fällig an, und die Zahl stieg weiter.

## Messungen

| # | Was | Ergebnis | Beleg |
|---|---|---|---|
| M1 | Abdeckung | 1513/1513 Pool-Fragen mit Punkt (M01–M08); ohne Punkt nur die 9 Fälle `FALL-01..09` (eigene Art, kein Deck-Zug über Punkte). 233 Punkte, 0 ohne Frage, 0 unbekannte IDs | `python _to_delete/bew_wp/abdeckung.py`; `python tools/wissenspunkte_pruefen.py --pruefe` → „OK 1513 Fragen … 233 Punkte“ |
| M2 | Fragen je Punkt | min 2 (`M01-aufwand-nutzen` u. a., 4 Punkte mit ≤ 2), Median 6, max 24 (`M04-schreibtischtest`); 58 Punkte mit ≤ 3 Fragen | dasselbe Skript |
| M3 | Nähe | kern 1473, rand 40; jede Frage hat ≥ 1 kern-Gegenstück | dasselbe Skript |
| M4 | Ziel | Ziel 2: 1380 Fragen, Ziel 3: 133. Erwartete Treffer bis „sicher“ (Mittel der kern-Gegenstücke): 1 Treffer bei 186, 2 bei 1292, 3 bei 35 | dasselbe Skript |
| M5 | Erreichbarkeit | 0 Fragen mit unerreichbarem Ziel, gesamt und im eigenen Thema. **114 Fragen „knapp“**: Das Ziel wird nur erreicht, wenn ALLE Gegenstücke im Thema richtig beantwortet werden | dasselbe Skript, Abschnitt „Erreichbarkeit“; `wissenspunkte_pruefen.py --bericht`: „Nicht erreichbar im eigenen Thema: keine“ |
| M6 | Punkte über Themen | 204 Punkte in 1 Thema, 28 in 2, 1 in 3 | dasselbe Skript |
| M7 | Suiten | 11 Testdateien, 113 Tests grün (deckpunkt, fehlerdeck.*, verbuchen.*, gekonnt.*, schirme/fehlerdeck.*, schirme/gekonnt.*) | `cd neu && npx vitest run src/kern/deckpunkt.test.ts src/kern/fehlerdeck src/kern/verbuchen src/kern/gekonnt src/schirme/fehlerdeck src/schirme/gekonnt --reporter=dot` |
| M8 | Simulation | echter Pool, echte `ziehe`/`verbuche`/`ueberspringe`, AP1, Startquote 65 % richtig, +15 Punkte Können je Deck-Zug oder Fehler, fester Zufall | Wegwerf-Test `neu/src/_bew_wp/sim.test.ts` (nicht committet), Ausgabe `_to_delete/bew_wp/sim.txt`; Tabelle unten |
| M9 | Live | v2 erreichbar, Startseite „Fehler-Deck fällig 0“, 1513 Fragen im Teil; Deck-Durchlauf live **nicht** gefahren (Browser-Pane verdeckt, Klick abgelehnt; 5h-Budget bei 88 %) | eingebauter Browser, `get_page_text` auf `…/v2/` |

### Simulation (M8)

| Szenario | Deck nach 30 T. | fällig roh / ziehbar am Tag 30 | Deck-Züge | Ein- / Austritte | Median Verweildauer | > 7 T. überfällig | Punkte mit > 1 Karte |
|---|---|---|---|---|---|---|---|
| E3, alles AP1, 40/Tag | 58 | 2 / 2 | 208 | 153 / 95 | 4 Tage | 0 | 6 von 51 |
| E3, 20/Tag | 66 | **40 / 40** (steigend: 15→28→33→40) | 116 | 120 / 54 | 5 Tage | **7** | 9 von 56 |
| E3, nur Gebiet A3 | 36 | 0 / 0 | 68 | 57 / 21 | 2 Tage | 0 | 1 von 35 |
| E3, „Kann ich schon“ bei 15 % der richtigen | 69 | **45 / 0** | 164 | 135 / 66 | 4 Tage | **22** | 4 von 65; **67 gekonnte Karten im Deck** |
| E3, 60 Tage, 40/Tag | 48 (Tag 60) | 0 / 0 | 284 | 186 / 138 | 4 Tage | 0 | 5 von 43 |
| Ziehen ohne `punktDeck` (wie Klausur/Tagesserie), 40/Tag | 111 | 0 / 0 | 202 | 111 / **0** | – | 0 | 9 von 102 |

Das Lernmodell ist **angenommen** (fester Zuwachs, kein Vergessen). Die Zahlen zeigen Mechanik und Größenordnung, keine
echten Lernerfolge. Gemessen ist die Mechanik: wer wann zieht, bucht und austritt.

## Befunde

**B1 – „Kann ich schon“ hält Punkt-Karten für immer im Deck (Zombie-Karten).**
Beleg: `useKartenbuchung.ts` 35–40 → `gekonnt.ts` `ueberspringe` → `verbuche(s, frage, true, {heute})` ohne `deckFuer`.
Bei einer Frage mit Punkt bucht `verbuchen.ts` `bucheEigeneKarte` dann `fdPunktOriginalRichtig`: Die Karte geht im Rhythmus weiter, tritt aber nicht aus.
`setzeGekonnt` blendet sie danach aus, `faelligeAusDeck`/`gegenstuecke` ziehen sie nie mehr (`ziehen.ts` 129, 142).
Vor E3 hat derselbe Klick `fdOnCorrect` gebucht. Austreten konnte die Karte damit nur, wenn ihre Serie schon bei 2 stand.
Das Problem gab es also schon vorher, seit E3 betrifft es aber jede Punkt-Karte ausnahmslos. Simulation: 67 von 69 Karten sind gekonnt, 45 sind
fällig, ziehbar sind 0. Wirkung auf den Lerner: Der Schirm zeigt eine wachsende Liste „Fällig, aber nicht in deiner Übungsauswahl“.
Der Lerner hat die Fragen aber selbst als gekonnt markiert. Die Liste verwirrt und täuscht Arbeit vor, die nie kommt.

**B2 – „Kann ich schon“ auf ein Gegenstück: keine Gutschrift, und das Gegenstück ist für die Karte verbraucht.**
Beleg: Es ist derselbe Weg wie bei B1. Der Klick bucht ohne `deckFuer`, die Karte K bekommt also nichts.
`gegenstuecke` filtert gekonnte Fragen heraus (`ziehen.ts` 148). Bei den 114 „knappen“ Fragen (M5) wartet K danach für immer.
Das betrifft vor allem Punkte mit 2–3 Fragen, also 58 Punkte. Wirkung: Der Lerner zeigt „kann ich“, und das System wertet
genau das als fehlenden Nachweis.

**B3 – „Sicher“ nach 2 Treffern binnen ~4 Tagen. Ein langer Abstand wird nicht geprüft.**
Beleg: `deckpunkt.ts` 29–41 (Ziel = max(2, Typpunkte), Austritt sofort bei gut ≥ Ziel), Rhythmus 1 → 3 Tage.
Für 1292 Fragen reichen 2 Treffer (M4), für 186 reicht 1 Treffer (Gegenstück mit Typpunkten ≥ Ziel, z. B. erklaeren 3).
Simulation: Die Verweildauer liegt im Median bei 4 Tagen. Vorher galt `fdStreakWeg` = 3 über 1 + 3 + 7 Tage, also mindestens ein
7-Tage-Abstand. Wirkung: Der Punkt verlässt das Deck, bevor geprüft ist, ob das Wissen über eine Woche hält.
Bis zur Prüfung (ca. 24.02.2027) sind es noch ~11 Wochen. Das Vergessen in dieser Zeit fängt das Deck nicht auf. Dass das schadet, ist
**angenommen** (Vergessenskurve, nicht am Lerner gemessen).

**B4 – Bei wenig Übung staut sich das Deck.**
Beleg: `ziehen.ts` 196: Nur jede 5. Ziehung darf aus dem Deck kommen. Jede Karte braucht ≥ 1–2 Deck-Züge.
Bei 20 Fragen pro Tag kommen höchstens 4 Deck-Züge am Tag zustande. Simulation 20/Tag: Fällig waren am Tag 5 15 Karten, am Tag 30 40,
7 davon > 7 Tage überfällig. Bei 40/Tag pendelt es sich bei ~50–70 Karten ein. Wirkung: Wer wenig übt, sieht die Zahl
„Fehler-Deck fällig“ wachsen. Abarbeiten kann er sie nicht gezielt, denn der Schirm ist bewusst eine reine Liste
(`Fehlerdeck.tsx` 1–5) und hat keinen „Deck jetzt üben“-Weg.

**B5 – Ein Wissenspunkt mit mehreren falschen Fragen braucht mehrfache Arbeit.**
Beleg: Entscheid „ein Eintrag je Frage“ (PLAN_E3, Tabelle Entscheide 08.12.). Ein Treffer schreibt nur der Karte `fuer` gut
(`verbuchen.ts` `bucheGegenstueck`). Hat Punkt P drei Karten, braucht er ~6 Deck-Züge für dasselbe Wissen.
Simulation: Bei 6–9 von 51–102 Punkten lagen am Ende mehrere Karten (bis 19 Karten). Wirkung: gering bis mittel. Bei einem
schwachen Punkt kommt der Stoff öfter, das ist didaktisch vertretbar. Es kostet aber Deck-Kapazität (B4).

**B6 – Ein Deck-Treffer außerhalb von Üben löst die Karte nie.**
Beleg: `verbuchen.ts` `bucheEigeneKarte`: Hat die Frage einen Punkt, wird bei richtig `fdPunktOriginalRichtig` gebucht, ohne Austritt.
Simulation „ohne punktDeck“: 0 Austritte in 30 Tagen, das Deck wächst auf 111. Heute betrifft das Klausurvorbereitung und
Tagesserie, die das Original ziehen. Gewollt laut Entscheid 08.12. „Austritt nur wenn Punkt sicher“. Wirkung: Wer überwiegend in
Tagesserie oder Klausur übt, baut ein Deck auf, das nur Üben abbaut. Das ist nicht falsch, steht aber für den Lerner nirgends.

**B7 – Der Lerner sieht nicht, für welche Karte ein Gegenstück kommt.**
Beleg: `Fehlerdeck.tsx` 49–53 nennt den Mechanismus einmal oben („Wiederholt wird mit anderen Fragen zum selben Wissenspunkt.“).
In der Übung ist eine Deck-Ziehung über `herkunft: "fehlerdeck"` markiert (`ziehen.ts` 201). Ob der Hinweis den Punkt-Titel nennt,
ist **angenommen** (Karteikarte nicht live gefahren). Wirkung: Kommt eine *andere* Frage, ist der Bezug zum eigenen Fehler
schwer zu erkennen. Die Gutschrift „1 von 2“ steht nur im Deck-Schirm.

**B8 – Die Daten sind gesund, der Wächter hält sie.**
Beleg: M1–M6, `wissenspunkte_pruefen.py --pruefe` OK, Wächter 4e20. Das ist eine Stärke, nicht anfassen.

**B9 – Lernstand aus alter Version läuft ohne Migration.**
Beleg: PLAN_E3 §3; `deckStand` liest fehlendes `gut` als 0 (`fehlerdeck.ts` 104), `gegenstuecke` fehlendes `gez` als [] (`ziehen.ts` 144).
Abgedeckt laut Plan von `stand.test.ts`, den ich nicht eigens gefahren habe (**angenommen** grün, er ist Teil der Suiten von `check.sh`).
Nebenwirkung: Eine alte Karte mit Serie 2, die vor E3 nach einem weiteren Treffer ausgetreten wäre, braucht jetzt wieder
volle Gutschrift. Das ist gering.

**B10 – Randfälle sind abgedeckt.**
Ein leeres Deck zeigt einen klaren Leertext mit „jede fünfte Frage“ (`Fehlerdeck.tsx` 23–33). Verwaiste Kennungen werden
gezeigt und lassen sich per Klick entfernen. Eine Karte ohne freies Gegenstück wartet, statt das Original zu bringen.
Ein Punkt mit 2 Fragen funktioniert (A120: andere Deck-Karte als Gegenstück), getestet in `deckpunkt.test.ts`.

## Vorschläge

| # | Art | Vorschlag | Nutzen | Aufwand | Risiko |
|---|---|---|---|---|---|
| V1 | ändern | „Kann ich schon“ auf eine Karte mit Punkt (Original) **nimmt die Karte aus dem Deck** (wie „Punkt sicher“). Auf ein Gegenstück wird es mit `deckFuer` gebucht, die Karte bekommt also volle Gutschrift (B1, B2) | hoch: keine Zombie-Karten, Zähler ehrlich | S | gering (ein Weg in `ueberspringe`/`useKartenbuchung`, Tests in `gekonnt.faelle.test.ts`) |
| V2 | ändern | Austritt erst bei gut ≥ Ziel **und** mindestens einem Treffer nach einem Abstand ≥ 7 Tage. Andere Form: Bei „sicher“ verlässt die Karte das Deck nicht, sondern bekommt eine letzte Prüfung in 7 Tagen (B3) | hoch: Langzeitbehalten bis Februar | M | mittel (Regeländerung, Nutzer-Entscheid 07.12. betroffen; Deck wird länger, verschärft B4) |
| V3 | verbessern | Deck-Anteil anpassen: Liegen viele Karten fällig an (z. B. > 10), jede 3. statt jede 5. Ziehung aus dem Deck. Oder einen Knopf „Fällige jetzt üben“ im Deck-Schirm, der Üben mit Deck-Vorrang startet (B4) | mittel–hoch für Wenig-Übende | S–M | gering–mittel (Gleichheitstest gegen `referenz/logik.js` prüfen; der Schirm „Liste, kein zweiter Weg“ ist ein bewusster Entscheid) |
| V4 | verbessern | Im Hinweis der Karteikarte bei Deck-Zug: „Wiederholung zu *<Punkt-Titel>* (Gutschrift 1 von 2)“ (B7) | mittel: Bezug zum Fehler wird sichtbar | S | gering |
| V5 | ändern | Ein Treffer schreibt **allen** Karten desselben Punkts gut, nicht nur `fuer`. Statt „je Frage“ dann „je Punkt“ (B5) | mittel: weniger Doppelarbeit, mehr Kapazität | M | mittel (Nutzer-Entscheid 08.12. „ein Eintrag je Frage“; Austrittsregel) |
| V6 | verbessern | Im Deck-Schirm oder der Hilfe einen Satz: „Aus dem Deck kommen Karten nur über Üben. Tagesserie und Klausur verschieben sie nur.“ (B6) | gering–mittel | S | gering |
| V7 | verbessern | Werkzeug: `wissenspunkte_pruefen.py --bericht` zusätzlich „knappe“ Fragen zählen (alle Gegenstücke nötig, 114 Stück). Für Punkte mit ≤ 3 Fragen bei der nächsten Inhaltsrunde je 1 Gegenstück ergänzen | gering–mittel (federt B2 und „gekonnt“ ab) | M (Inhalt) | gering |
| – | entfernen | Nichts zum Entfernen empfohlen. Das System ist schlank und die Daten sind vollständig. Die alte Serienanzeige „x / 3“ erscheint bei Punkt-Karten schon heute nicht mehr | – | – | – |

## Top-3-Empfehlung

1. **V1** – „Kann ich schon“ richtig ans Punkt-Deck anbinden (S, behebt B1 + B2; in der Simulation 67 Zombie-Karten).
2. **V2** – Eine 7-Tage-Bestätigung vor dem Austritt (M). Das schließt die Lücke beim Langzeitbehalten bis zur Prüfung. Vorher
   Nutzer-Entscheid einholen, denn die Formel vom 07.12. ändert sich.
3. **V3** – Deck-Kapazität bei Rückstau erhöhen oder „Fällige jetzt üben“ anbieten (S–M, behebt B4 für Lerner mit ~20 Fragen pro Tag).

Ungemessen bzw. angenommen: das Lernmodell der Simulation, die Wirkung von B3 auf echte Lerner, die Karteikarten-Hinweise im
Live-Durchlauf (M9) und dass `stand.test.ts` grün ist.
