# Bewertung Lernstand, Statistik, Navigation, Lernhilfen – 09.12.2026

Sitzung `bew-lernstand-hilfen` (Unter-Sitzung, nur Bewertung, kein App-Code geändert). Stand: main `ff982c7` (v2.14.28), live
geprüft gegen https://ap1-lernprogramm.fisi2026lernapp.workers.dev/v2/ am 09.12.2026 ca. 10:10.
Abgebrochen an der 5h-Schwelle (85 %): was nicht gemessen wurde, steht unten unter „Nicht geprüft“.

## Kurzurteil

Die **Speicherung ist solide** (Migration, Feldprüfung, Sicherung kaputter Stände, Export/Import verlustfrei – alles per Probe
bestätigt). Die **Statistik ist das schwächste Glied**: die Zahl „Bereitschaft AP1“ misst nur die Trefferquote in den schon
geübten Themen – sie ignoriert Abdeckung und Zeit. Sie kann deshalb nach **einer einzigen richtigen Antwort „100 %“ grün** zeigen
und sagt „prüfungsreif“ nicht zuverlässig. Seit E1 (07.12.) fehlt außerdem jede Übersicht „wo stehe ich / was ist dran“ auf der
Startseite: der alte Startschirm mit „Dein Stand“ ist toter Code.

## Befunde

| # | Befund | Beleg | Wirkung auf den Lerner |
|---|---|---|---|
| B1 | Bereitschaft = gewichtetes Mittel der Quote **nur über geübte Themen**; ungeübte Themen zählen nicht (auch nicht als 0). | `neu/src/kern/lernen.ts:141-165` (Schleife nur über vorhandene `T:`-Schlüssel); Probe PROBE1 und JT1 (Rechenweg der Statistik `bereitschaftJeTeil(s, FRAGEN).ap1`, `schirme/Statistik.tsx:37`): 1 richtige Antwort (M04-001) → `{"score":100,"ampel":"gruen","themen":1,"antworten":1}` | „Bereitschaft AP1 100 %“ in Grün nach einer Frage. Falsche Sicherheit – das Gegenteil dessen, was ein Prüfling braucht. |
| B2 | Abdeckung fehlt auch bei realistischem Stand. | PROBE2/JT2: 300 Antworten, 90 % richtig, nur 29 von 85 Feinthemen berührt → Bereitschaft AP1 92 % grün | Wer immer dieselben Lieblingsthemen übt, sieht „grün“, obwohl zwei Drittel des Stoffs nie geprüft wurden. |
| B3 | Keine Zeitkomponente: alte Fehler zählen ewig gleich, Vergessen zählt nie. | PROBE3/JT3: 50 Fragen früher falsch, später alle 50 richtig → 50 % rot; `statistik` ist ein reiner Zähler `{richtig, gesamt}` (`kern/stand.ts:41`, `kern/verbuchen.ts:153-154`) | Fortschritt wird kaum sichtbar (demotivierend), und Gelerntes, das seit Wochen nicht geübt wurde, gilt weiter als sicher. |
| B4 | Startseite mit „Dein Stand“, Tagesserie-Hinweis „heute offen“, 14-Tage-Aktivität, „Letzte Simulation“ wird nirgends mehr gezeigt. | `neu/src/App.tsx:80-81` (start → `Einstieg`); `grep -rln "schirme/Startseite"` findet nur `schirme/startseite.faelle.test.tsx`; live `#start` zeigt nur die Auswahl „Welcher Prüfungsteil? / Was willst du lernen?“ | Kein Ort beantwortet „wo stehe ich, was ist als Nächstes dran“. Nur der Kopf zeigt `0/20 heute` und „Fehler-Deck fällig“. |
| B5 | Statistik zeigt keinen Verlauf und keine Simulationsergebnisse, obwohl die Kachel sie verspricht. | `kern/startseite.ts:88` „Stärken, Schwächen und Verlauf im Detail“; `schirme/Statistik.tsx` liest `simHistorie` nicht (nur `Simulation.tsx:144`) | Das beste Reife-Signal (Simulationsnote) steht nicht in der Statistik. |
| B6 | Zwei verschiedene Zahlen je Gebiet: Startseite (tot) rechnet rohe Quote je Gebiet (`quoteJeGebiet`), Statistik gewichtete Bereitschaft. | `kern/startseite.ts:141-154` vs. `kern/lernen.ts:134` | Nur relevant, falls B4 zurückkommt – dann nicht zwei Wahrheiten. |
| B7 | Prüfungsdatum leer ab Werk → keine „Tage bis zur Prüfung“. | `kern/stand.ts` `leererStand` `pruefungsdatum: ""`; `App.tsx:144-146` blendet die Zahl dann aus; live leerer Stand: Kopf ohne Tageszahl | Der wichtigste Zeitdruck (≈ 77 Tage bis ca. 24.02.2027) ist unsichtbar, bis man ihn in den Einstellungen findet. |
| B8 | Update-Hinweis „Neue Fassung verfügbar“ verdeckt bei 1280×800 den Knopf „Start – alles im Teil“. | Live: Klick auf den Knopf meldet „covered by another element (`<section>`)“; Screenshot unten mittig | Erstnutzer muss erst den Hinweis wegklicken; wirkt kaputt. |
| B9 | Kopf zeigt „Fehler-Deck fällig“ auf leerem Stand ohne Zahl bzw. mit 0. | Live `#stat` (Zeilen „0/20 heute“, „Fehler-Deck fällig“) | Kleinigkeit; Platz ohne Aussage. |
| B10 | Kommentare verweisen auf `logik.js` / `L.bereitschaft`, das es im Neubau nicht mehr gibt. | `schirme/Statistik.tsx:3-6`, `kern/kennzahlen.ts:9, 97-99` | Nur Wartung: wer die Rechnung sucht, sucht falsch. |

**Was gut ist (gemessen):**
- Lernstand-Laden: v1-Stand wandert ohne Reparatur (PROBE5 `gelesen [] [1,2]`); unlesbarer Text wird nach `fisi_ap1_stand_defekt`
  gesichert (PROBE6); kaputter Eintrag/unbekanntes Feld wird einzeln verworfen und gemeldet (PROBE6b).
- Export → Import verlustfrei inkl. `rev`, Markierungen, Notizen, Datum (PROBE4, `toEqual`). Import aus neuerer Fassung wird
  abgelehnt statt gekürzt (`kern/lernstanddatei.ts:44-51`).
- Größe unkritisch: 200 Antworten ≈ 6 KB; hochgerechnet 1 Jahr × 40 Fragen/Tag ≈ 83 KB (PROBE7) – weit unter 5 MB localStorage.
  `antworten` ist auf 30, `lastShown` auf 50 begrenzt (`kern/verbuchen.ts:159, 191`).
- Mehrere Tabs: Sperre + Zuschauer + `rev`-Schutz (`kern/lernstandort.ts`), gut durchdacht.
- Statistik zeigt ungeübte Gebiete als „noch nichts geübt“ statt 0 % – richtig.
- Ladezeit live: DOMContentLoaded 675 ms, keine Konsolenfehler beim Start (javascript_tool, `performance`).

**Tests:** vitest des Bereichs (55 Dateien, `src/kern/{stand,lernstand*,markiert,…}`, Schirme, `src/huelle`): zweiter Lauf
**55/55 Dateien, 653/653 Tests grün** (`_to_delete/helfer/bereich.txt`). Der erste Lauf (10:05, parallel zur Live-Prüfung) zählte
4 Dateien als fehlgeschlagen ohne roten Test – Ursache nicht aufgeklärt (angenommen: Lade-/Zeitgrenze unter Last).
Probe `_to_delete/probe_bewertung.test.ts`: 7/7; Nachmessung über den Statistik-Rechenweg `_to_delete/probe2_bewertung.test.ts` (Ausgabe `_to_delete/helfer/probe2.txt`). Gegenprüfung `pruefer` (Opus): B1–B10 bestätigt, zwei Zeilenangaben und der Rechenweg der Probe korrigiert.

## Vorschläge

| # | Art | Vorschlag | Nutzen | Aufwand | Risiko |
|---|---|---|---|---|---|
| V1 | ändern | Bereitschaft mit **Abdeckung**: ungeübte Themen zählen mit Gewicht und Quote 0 (oder Bereitschaft = Quote × Abdeckungsanteil); Mindestzahl Antworten je Thema (z. B. 3), bevor es „grün“ werden kann. Fuß der Kachel: „29 von 85 Themen geübt“. | hoch – behebt B1/B2, die Zahl wird ehrlich | M | Zahl fällt für bestehende Lerner sichtbar; ankündigen |
| V2 | verbessern | **Zeitfenster/Verfall**: Bereitschaft aus den letzten N Antworten je Thema (z. B. 10) statt Gesamtzählern; dafür je Thema eine kurze Liste wie `themaTrack` speichern (neue `STAND_VERSION` + Migration). | hoch – behebt B3, Fortschritt wird sichtbar | M | Schemaänderung; Migration aus Zählern nur näherungsweise |
| V3 | verbessern | Eine Zeile **„Als Nächstes“** oben auf dem Einstieg: fällige Fehler-Deck-Karten, schwächstes/ungeübtes Gebiet, Tagesziel, Tage bis AP1 – mit einem Knopf. Aus `Startseite.tsx`/`kern/startseite.ts` nehmen, was passt. | hoch – beantwortet „was ist dran“ | S–M | gering |
| V4 | entfernen | `schirme/Startseite.tsx` + Test (und ungenutzte Teile von `kern/startseite.ts`) löschen, sobald V3 entschieden ist. | mittel – kein toter Code, keine zweite Quote (B6) | S | gering |
| V5 | ändern | Prüfungsdatum mit **24.02.2027 vorbelegen** (änderbar), oder beim ersten Start abfragen. | mittel – Countdown sichtbar | S | Datum muss stimmen (angenommen „ca. 24.02.“) |
| V6 | verbessern | Statistik um **Simulationsverlauf** (letzte Noten) und **Aktivität 14 Tage** ergänzen; Kachelsatz „Verlauf“ sonst streichen. | mittel – bestes Reife-Signal sichtbar | S | gering |
| V7 | ändern | Update-Hinweis so platzieren, dass er keine Knöpfe verdeckt (oben oder mit Abstand zur Startleiste). | mittel (Erstkontakt) | S | gering |
| V8 | verbessern | Kommentare `logik.js`/`L.bereitschaft` auf `kern/lernen.ts` umschreiben. | gering | S | keins |

Die anklickbaren Kurs-Verweise (A67) plant eine andere Sitzung – hier nicht bewertet.

## Top-3

1. **V1 Bereitschaft mit Abdeckung** – heute zeigt eine richtige Antwort „AP1 100 % grün“ (PROBE1).
2. **V3 „Als Nächstes“-Zeile auf dem Einstieg** (+ V4 toten Startschirm entfernen) – seit E1 sagt die App nirgends, wo man steht.
3. **V2 Zeitfenster in der Bereitschaft** – alte Fehler drücken ewig, Vergessen bleibt unsichtbar (PROBE3).

## Nicht geprüft (angenommen / offen)

Wegen der 5h-Schwelle nicht gemessen: Kartenhilfen live (Glossar-Tipp, Typ-Hilfe, Spickzettel, Vorlesen, Merken ★, Melden,
Meldungsliste), wie oft Hilfen an Fragen hängen, Einstellungen/Datenschutz/Kennung live, 768 px, Barrierefreiheit (axe).
Urteil „welche Hilfen Ballast sind“ daher **offen**, nicht angenommen. Der Live-Klick auf „Start“ nach dem Neuladen meldete
„hidden or ignores clicks“ – nicht aufgeklärt (möglicherweise Übergang nach Reload; angenommen, kein Befund).
