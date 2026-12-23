# Vorschläge für Funktionen (nichts davon ist gebaut)

## 1. Sprachmodell als zweite Meinung bei offenen Antworten (BR5, BR6)
- **Nutzen, gemessen an 560 Testantworten:** falsche Aussagen anerkannt 31 % heute, 2 % mit Haiku, 0 % mit Sonnet; richtige zu streng 20 % heute, 0 % mit beiden.
  Das ist eine Obergrenze: Antworten und Prüferurteile stammen selbst von einem Sprachmodell (`funde/BR5.md`).
- **Kosten:** etwa 0,18 US-Dollar (Haiku) oder 3,60 US-Dollar (Sonnet) je 1.000 Antworten, Mengen angenommen (`bewertung_recherche.md`).
- **Datenschutz:** Die Antwort verlässt das Gerät und geht an einen Anbieter. Nötig wären Einwilligung, Datenschutzhinweis und Schutz vor Missbrauch des Zugangs.
- **Offline:** geht dort nicht, der heutige Vorschlag bliebe als Ersatz.
- **Vorher:** mit 50 bis 100 echten Antworten und dem Urteil eines echten Prüfers nachmessen.

## 2. Satzmodell im Browser – nicht empfohlen
118 MB Übertragung, hält 64 % der falschen Aussagen für richtig (heute 31 %).

## 3. Typische falsche Aussagen je Frage hinterlegen – nicht empfohlen
Senkt falsche Anerkennungen von 31 auf 27 %, kostet rund 1.500 zu prüfende Einträge im Pool (`funde/BR6.md`).

---

# Sieben weitere Vorschläge mit Rang (Paket V1, 23.12.2026, nichts davon ist gebaut)

Zuerst am Code gemessen, was die App schon kann. Nicht mehr vorgeschlagen ist darum: Lernplan, Fehler-Deck nach Thema, Kurzübung, Suche, Notizen, Kurzseiten, Übungsprüfungen, Vorlesen einer Frage.
Alle sieben kommen ohne Netz, laufende Kosten und neue Pakete aus; die Daten bleiben auf dem Gerät. Der Aufwand (klein, mittel) ist geschätzt, nicht gemessen.

| Rang | Funktion | Nutzen | Aufwand | Empfehlung |
|---|---|---|---|---|
| 1 | Fallaufgaben einzeln üben | hoch | mittel | ja |
| 2 | Prüfung nacharbeiten | hoch | mittel | ja |
| 3 | Zeit je Aufgabe zeigen | mittel bis hoch | klein | ja, zusammen mit Rang 2 |
| 4 | „Wie sicher bist du?“ | mittel | mittel | erst ausprobieren |
| 5 | Übungsprüfung auf Papier | mittel | mittel | ja, wenn deine IHK auf Papier prüft |
| 6 | Lerntermine in den Kalender | klein bis mittel | klein | bei Bedarf |
| 7 | Kurzseiten anhören | klein bis mittel | klein bis mittel | bei Bedarf |

## V1-1. Fallaufgaben einzeln üben
- **Lücke, gemessen:** Es gibt 15 Fälle mit 75 Teilaufgaben, aber nur in der Prüfungssimulation: höchstens einer je gezogener Prüfung (`baueAP1Pruefung`, `kern/pruefung.ts`), mehrere in den drei festen Übungsprüfungen. Ein Fehler darin wird nie gezielt wiederholt: `verbucheSimulation`
  (`kern/simulation.ts`) lässt Teilaufgaben beim Fehler-Deck bewusst aus, weil keine Ziehung sie finden könnte.
- **Skizze:** Startseite → „Fallaufgabe üben“ → Liste der 15 Fälle mit Thema und „noch nicht / 3 von 5 / alle richtig“ → Ausgangslage bleibt oben stehen, darunter a) bis e) mit sofortiger Erklärung.
- **Aufwand:** mittel. Eingaben und Bewertung der fünf vorkommenden Typen gibt es schon. Neu sind ein Schirm, die Buchung und ein Feld im Lernstand samt Test, dass alte Stände weiter laden.
- **Vorgeschichte:** Die alte App hatte ein Menü „Fallaufgaben“; es wurde später entfernt (`docs/archiv/PLAENE.md`). Seitdem sind 6 der 15 Fälle neu dazugekommen.
- **Risiko:** Geübte Fälle sind in der Simulation nicht mehr neu. Abhilfe: Die Simulation bevorzugt ungeübte.

## V1-2. Prüfung nacharbeiten
- **Lücke, gemessen:** Nach der Abgabe steht nur „Zurück zum Start“. Fragen unter der Hälfte der Punkte liegen zwar im Fehler-Deck, aber gemischt mit allen anderen. Gespeichert werden nur Datum, Punkte, Note und Zeit;
  wer die Auswertung verlässt, kann sie nicht mehr öffnen.
- **Skizze:** Unter dem Ergebnis ein Kasten „Hier hast du die meisten Punkte verloren“: drei Themen, je Punkte und die Knöpfe „Üben“ und „Kurzseite“. In der Statistik ist die letzte Prüfung noch einmal aufklappbar.
- **Aufwand:** mittel. Die Übungsrunden je Thema gibt es (`themenRunde`, `planRunde`); neu sind die verlorenen Punkte je Thema, die Zuordnung vom Thema zur Kurzseite und das Speichern der letzten Prüfung.
- **Beleg:** gemischt. Fragebögen zum Nachdenken über die eigene Prüfung zeigten in mehreren Kursen keinen Unterschied in den Noten; ein Überblick über 30 Arbeiten sieht trotzdem Möglichkeiten (Q1). Darum hier kein Fragebogen, sondern gleich die passenden Aufgaben.

## V1-3. Zeit je Aufgabe zeigen
- **Lücke, gemessen:** Die App kennt nur die Gesamtzeit (`zeitSek`). Wer sich an einer Frage festbeißt, erfährt es nicht.
- **Skizze:** In der Auswertung je Aufgabe „24 Punkte, 31 Minuten“, dazu der Richtwert 0,9 Minuten je Punkt (90 Minuten für 100 Punkte) und die drei Fragen, die am längsten gedauert haben. Während der Prüfung keine Anzeige, sie würde nur drängen.
- **Aufwand:** klein. Beim Wechsel der Frage die Zeit dazuzählen; der Zwischenstand der Prüfung (`simmerker.ts`) muss sie mitnehmen.
- **Grenze:** Liegt das Handy zur Seite, zählt die Zeit mit. Kein Beleg für bessere Noten gesucht.

## V1-4. „Wie sicher bist du?“
- **Lücke, gemessen:** Eine geratene richtige Antwort zählt wie eine gewusste. Eine Frage nach der Sicherheit gibt es nirgends.
- **Skizze:** Neben „Prüfen“ zwei Knöpfe: „Sicher“ und „Geraten“. Richtig, aber geraten: Die Frage kommt nach einigen Tagen noch einmal. Falsch, aber sicher: „Das hast du sicher geglaubt, lies die Erklärung genau.“ Abschaltbar. Dort steht schon „Kann ich schon“; der Platz am Handy ist vorher zu prüfen.
- **Beleg:** Irrtümer, bei denen man sich sicher war, werden nach der Erklärung häufiger berichtigt als unsichere (Q2: 94 Studierende in drei Versuchen). Sie kommen nach einer Woche aber teilweise zurück (Q3), das Wiederholen lohnt also.
  Dass schon das Abfragen der Sicherheit hilft, ist damit nicht gezeigt.
- **Aufwand:** mittel. Ein Klick mehr je Frage kann stören; außerdem ändert sich, was im Fehler-Deck landet. Darum erst zwei Wochen ausprobieren.

## V1-5. Übungsprüfung auf Papier
- **Lücke, gemessen:** Im Neubau gibt es keine Druckansicht (keine einzige Druckregel im Code). Die alte App konnte Spickzettel und Statistik drucken.
- **Skizze:** Bei den drei Übungsprüfungen „Drucken“: Aufgaben mit Schreiblinien, Lösungen auf eigenen Seiten am Ende. Dazu Spickzettel und Formelsammlung druckbar.
- **Aufwand:** mittel. Zuordnen, Lücken und Bildfragen brauchen je eine Papierform; dafür ist jede der drei Prüfungen einzeln anzusehen. Nur Spickzettel und Formelsammlung: klein.
- **Offen:** Ob deine IHK auf Papier oder am Bildschirm prüfen lässt, ließ sich mit der Websuche nicht klären. Das steht auf der Einladung oder sagt der Ausbilder.

## V1-6. Lerntermine in den Kalender
- **Lücke, gemessen:** Die App erinnert nicht. Echte Benachrichtigungen bräuchten einen Dienst im Netz.
- **Skizze:** Einstellungen → „Lerntermine speichern“ → Wochentage und Uhrzeit wählen → eine Kalenderdatei mit Terminen bis zur Prüfung. Das Handy übernimmt das Erinnern.
- **Beleg:** gemischt. In vier großen Versuchen mit Online-Kursen führten Aufforderungen zum Planen insgesamt nicht gesichert zu mehr Abschlüssen, nur in einem Kurs (Q4, vorläufige Arbeit von 2018). Erinnerungen über den Kalender hat keine gefundene Studie geprüft.
- **Aufwand:** klein. Verschiebt sich der Prüfungstermin, muss die Datei neu gespeichert werden.

## V1-7. Kurzseiten anhören
- **Lücke, gemessen:** Vorlesen gibt es nur für eine einzelne Frage (`schirme/Vorlesen.tsx`), nicht für die Kurzseiten 01 bis 08 (rund 20.000 Wörter).
- **Skizze:** Knopf „Vorlesen“ je Thema, der gelesene Absatz ist hervorgehoben, Tabellen werden übersprungen und genannt.
- **Vorgeschichte:** Ein früherer Vorlese-Knopf wurde auf deinen Wunsch gestrichen, für Fragen kam er mit einer Meldung im November zurück. Darum nur bauen, wenn du ihn wirklich willst.
- **Aufwand:** klein bis mittel, die Stimme des Geräts wird schon genutzt. **Grenze:** Am Handy hört das Vorlesen bei gesperrtem Bildschirm vermutlich auf (angenommen, nicht geprüft); für unterwegs wäre es dann wenig wert. Das zuerst ausprobieren.

## Quellen zu V1 (Websuche am 23.12.2026; Q2 größtenteils gelesen, die übrigen nur als Suchausschnitt)
- Q1 Nachbereitung von Prüfungen, uneinheitliche Ergebnisse: https://peer.asee.org/37120.pdf und https://aalhe.scholasticahq.com/article/129036.pdf
- Q2 Sichere Irrtümer werden eher berichtigt: https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415
- Q3 Der Vorteil hält eine Woche, aber sichere Irrtümer kehren zurück: https://pubmed.ncbi.nlm.nih.gov/21989771/
- Q4 Planen in Online-Kursen, vier Versuche, vorläufige Arbeit: https://rem.rc.iseg.ulisboa.pt/lese/5e3/files/Papers/planning-prompts_Rzepka.pdf

## Fragen schneller da: lange Erklärungen getrennt laden (A7, 23.12.2026)
- **Was:** Die langen Erklärungen in eine zweite Datei legen, die direkt nach den Fragen lädt. Offline liegt weiter alles auf dem Gerät.
- **Messwert:** Sie machen 305 von 1.039 KB gepackt aus. Gerechnet wären die Fragen beim ersten Besuch bei langsamem 4G etwa 1,5 s und bei schwachem 3G etwa 6 s früher da. Spätere Besuche ändern sich nicht.
- **Aufwand:** mittel. Bis die zweite Datei da ist, muss die Rückseite „Erklärung lädt …“ zeigen; Aufgaben mit gewürfelten Werten behalten ihre Erklärung in der ersten Datei.
- **Warum nicht gebaut:** Der Pool liegt bewusst in einem Stück (E31, `vite.config.ts`), und kurz vor der Zweitprüfung lohnt das Risiko nicht. **Empfehlung:** nach dem Livegang, falls der erste Start am Handy stört.
