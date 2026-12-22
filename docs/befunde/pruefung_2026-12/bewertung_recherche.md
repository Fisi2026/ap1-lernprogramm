# Offene Antworten bewerten: Recherche (Pakete BR1 und BR2, 22.12.2026)

„Original“ = Text oder Tabelle selbst gelesen. „Kurzfassung“ = nur Zusammenfassung oder Suchauszug gelesen, Zahl vor einer Entscheidung nachprüfen.

## Das Wichtigste
1. **Ein Wortabgleich ist brauchbar, aber nur für kurze Antworten** und nur, wenn die Muster an echten Antworten entstanden sind (R1, R2). Bei Antworten, die
   Richtiges und Falsches mischen, sind Menschen besser (R2). Genau das zeigt unsere Messung: 24 % der falschen Aussagen kommen durch (`funde/B3.md`).
2. **Ein starkes Sprachmodell kommt nahe an IHK-Prüfer heran** (R3: im Mittel 0,40 Punkte Abstand je Teilaufgabe, 18 Klausuren). Andere Studien finden kaum
   Übereinstimmung (R5). Es hängt an Modell, Aufgabe und Bewertungsraster. Ohne eigene Messung ist keine Zahl übertragbar.
3. **Satzähnlichkeit im Browser lohnt nicht:** 118 MB Übertragung, und Verneinungen erkennt das Verfahren schlecht (R8, R9).
4. **Checkliste schlägt Gesamturteil.** Einzelne, klar gefasste Kernpunkte werden zuverlässiger bewertet als ein Gesamteindruck, von KI (R5) und vom Lerner selbst (R14).
5. **Der Lerner darf mitbewerten.** Selbst vergebene Noten liegen im Mittel fast gleich mit denen der Lehrkraft, und das Bewerten selbst hilft beim Lernen (R13).

## BR1: Verfahren im Vergleich
| Verfahren | Genauigkeit laut Quelle | Deutsch | Ohne Netz | Größe | Kosten | Datenschutz | Aufwand | Bekannte Fehler |
|---|---|---|---|---|---|---|---|---|
| Schlagwörter mit Umschreibungen (heute) | wie Menschen bei kurzen Antworten bis etwa 20 Wörter (R1, R2) | ja | ja | 0 | 0 | nichts verlässt das Gerät | hoch: Umschreibungen je Frage | unerwartete Synonyme, falsche Aussage mit richtigen Wörtern, Wortsalat |
| Unscharfer Wortvergleich (heute, Tippfehler) | keine eigene Zahl gefunden | ja | ja | 0 | 0 | wie oben | gering | ähnliche Wörter mit anderem Sinn |
| Wortstamm (Snowball, CISTEM) | F1 beim Zusammenfassen von Wortformen: CISTEM 93,2 und 94,4 %, Snowball 89,6 und 86,3 % (R7) | ja | ja | wenige KB (angenommen) | 0 | wie oben | gering | löst nur Beugung, keine Synonyme |
| Verneinung per Regel | keine Zahl für Deutsch gefunden | selbst zu bauen | ja | 0 | 0 | wie oben | mittel | Reichweite von „nicht“ und „kein“ |
| Kernaussagen als Checkliste | Checklisten-Punkte am besten, Gesamturteile am schlechtesten (R5) | ja | ja | 0 | 0 | wie oben | vorhanden | nur so gut wie die Kernpunkte |
| Satzähnlichkeit, kleines Modell im Browser | verneinter Satz liegt oft näher als die echte Umschreibung: 51,6 % der Fälle im mittleren Ähnlichkeitsbereich, Englisch (R8) | mehrsprachig | ja, nach dem Laden | **118 MB** (kleinste Fassung, R9) | 0 | nichts verlässt das Gerät | hoch | Verneinung, Gegenteil |
| Eigenes angelerntes Modell | Deutsch: 85 % bei bekannten, **55 %** bei neuen Fragen; stur die häufigste Klasse raten: 46 % (R6) | ja | nein | groß | Betrieb | Server nötig | sehr hoch | neue Fragen, Wortsalat (R10) |
| Sprachmodell über Netz | von sehr gut (R3) bis keine Übereinstimmung (R5) | ja | **nein** | 0 | siehe unten | **Antwort verlässt das Gerät** | mittel: Server, Schlüssel, Missbrauchsschutz | schwankt, mal zu streng, empfindlich für Umformulierung (R4, R11) |
| Geführte Selbstbewertung (heute: bestätigen) | Zusammenhang mit der Lehrkraft r = 0,67, im Mittel kein Unterschied (R13) | ja | ja | 0 | 0 | wie heute | gering | Überschätzung bei falschen Antworten (R14) |

**Kosten eines Sprachmodells** (Preise R12, Mengen angenommen: 800 Tokens hinein, 200 heraus, je Antwort):
Haiku 5.5 rund 0,18 US-Dollar je 1.000 Antworten, Sonnet 5.6 rund 3,60 US-Dollar. Die Kosten sind klein, Netzpflicht und Datenschutz wiegen schwerer.

**Recht:** Eine App zum freiwilligen Üben gilt laut Beispielliste der EU-Kommission nicht als Hochrisiko-System, solange keine Bildungseinrichtung sie vorschreibt und
das Ergebnis nicht in eine Note eingeht. Sobald ein Ausbildungsbetrieb oder eine Schule damit benotet, kippt das (R15). Das ist eine Auslegungshilfe, keine Rechtsberatung.

**Was die Quellen zu Wortsalat sagen:** Zufällig gemischte Wörter aus echten Antworten nahm ein damals führendes System in bis zu 60 % der Fälle an (R10). In einem
deutschen Datensatz wies das Vergleichsmodell solche Antworten je nach Aufgabe nur zu 34 bis 82 % ab (R16). Unsere Sperre lässt 28 % durch (`funde/B3.md`).

## BR2: Wie Prüfer, Prüfungssoftware und Lern-Apps vorgehen
| Thema | Befund | Quelle | Folge für die App |
|---|---|---|---|
| Erwartungshorizont | Rahmen, keine Musterlösung; begründete andere Lösung zählt | BEWERTUNG.md Q1, Q3 | „nicht erkannt“ statt „falsch“: gebaut |
| Halbe Schritte | Teilpunkte üblich, halbe Punkte möglich | BEWERTUNG.md Q1 | gebaut |
| Zweitkorrektur | Zwei Prüfende bewerten unabhängig. Bis 10 % Abstand zählt der Durchschnitt, sonst entscheidet eine dritte Person | R17, R18 Folie 19 | Ziel „höchstens 5 von 100 Punkten Abstand“ (BR7) ist strenger als die amtliche Grenze |
| Folgefehler | Der Grundfehler kostet nur einmal | R18 Folie 30 | bei Rechenwegen gebaut, in BR4 je Typ prüfen |
| Begründung | Kurz notieren, was fehlt; je schlechter die Bewertung, desto ausführlicher | R18 Folie 31 | je fehlendem Kernpunkt sagen, was fehlt |
| Automatische Auswertung | Im Gesetz nur für Antwort-Wahl-Aufgaben vorgesehen, mit vorher festgelegten Lösungen | R17 | offene Antworten: nur vorschlagen |
| KI in der Prüfung | Nie allein über Note oder Bestehen; als Gegenleser erlaubt, anonymisiert und abgesprochen | R19 | KI höchstens als zweite Meinung |
| Moodle, Freitext | keine automatische Punktzahl, Lehrkraft bewertet mit hinterlegtem Raster | R20 | – |
| Moodle, Mustervergleich | Muster aus echten, bewerteten Antworten bauen, oft 200 oder mehr; Ziel über 95 % | R1 | unsere Umschreibungen stammen aus erdachten Antworten, das ist die größte Schwäche |
| Quizlet | Lerner kann „war richtig“ sagen; Tippfehler-Nachsicht und Bedeutungsvergleich halbierten diese Einsprüche | R21 | Einspruch gibt es (bestätigen); Einsprüche zählen wäre die beste Quelle für fehlende Umschreibungen |

**Was Lernende weiterbringt**
- Rückmeldung wirkt umso stärker, je mehr Inhalt sie hat: Lob oder Tadel d = 0,24, richtig/falsch mit Korrektur 0,46, ausführliche Rückmeldung 0,99 (R22).
- Am Rechner ebenso: nur „richtig/falsch“ 0,05, richtige Antwort zeigen 0,32, erklären 0,49 (R23).
- Sich selbst bewerten hebt das spätere Testergebnis (g = 0,34), am meisten mit klarem Raster, etwas Übung und ohne Note (R13).
- Eigene Antwort gegen einzelne Gedanken der Lösung zu prüfen, senkt die Selbstüberschätzung bei falschen Antworten (R14). Bei selbst erfundenen Beispielen half
  das nicht, dort halfen Musterbeispiele (R14b).

## Vorschlag für BR5 und BR6 (noch nicht gemessen)
1. Ohne Netz zuerst testen: Verneinung und Gegenteil je Kernpunkt, Satzbezug (Begriffe eines Kernpunkts im selben Satz), CISTEM statt des heutigen Wortstamms.
2. Anzeige: je Kernpunkt eine Ja/Nein-Frage neben der eigenen Antwort. Bei „nicht erkannt“ den fehlenden Gedanken nennen.
3. Sprachmodell nur messen (BR5, Haiku und Sonnet). Einbau ist ein Nutzer-Entscheid.
4. Satzähnlichkeit nicht einbauen: Größe und Verneinung sprechen dagegen. Ein Versuch außerhalb der App ist entbehrlich, wenn die Zeit knapp wird.

## Quellen
| Nr. | Quelle | Datum | Gelesen |
|---|---|---|---|
| R1 | Moodle, Fragetyp Pattern match: https://docs.moodle.org/503/en/Pattern-match_question_type_detailed_documentation | Fassung 5.3 | Original |
| R2 | S. Jordan, Open University: https://www.open.ac.uk/blogs/SallyJordan/?p=1225 | 01.01.2013 | Original (Eigenbericht der Entwickler) |
| R3 | Uni Duisburg-Essen, AI Assisted Grading: https://www.uni-due.de/biwi/vet/ki-labor/aiassistedgrading.php – 18 IHK-Klausuren Industriekaufleute, Claude Opus 4.6, r = 0,973, ICC 0,875, 14 von 18 Noten gleich, alle Bestehensentscheide gleich | Prüfung Sommer 2025 | Original (Projektseite, kleine Stichprobe, nicht begutachtet) |
| R4 | Hardy, Meta-Analyse über 890 Ergebnisse: https://arxiv.org/abs/2603.04820 – reine Textgeneratoren im Schnitt 0,37 schlechter (QWK) als angelernte Lesemodelle | 26.03.2026 | Kurzfassung |
| R5 | ChatGPT gegen Prüfer, 557 Antworten Medizin: https://arxiv.org/html/2505.04645v1 – ICC1 0,086, im Mittel 1,34 von 10 Punkten zu streng; Checkliste 0,164, analytische Punkte −0,014 | 05.05.2025 | Original (Text und Tabelle widersprechen sich bei der Streuung) |
| R6 | Filighera u. a., deutsch-englischer Datensatz, ACL 2022: https://www.kom.tu-darmstadt.de/papers/FPS+22-1.pdf, Tabelle 5 | Mai 2022 | Original |
| R7 | Weißweiler, Fraser, Wortstamm-Verfahren im Vergleich: https://www.cis.lmu.de/~fraser/pubs/weissweiler_gscl2017.pdf | 2017 | Original |
| R8 | Verneinung in Satzvektoren: https://arxiv.org/html/2504.00584v2 | 16.07.2025 | Original (nur Englisch) |
| R9 | Modellgrößen: https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2/tree/main/onnx | Abruf 22.12.2026 | Original |
| R10 | Ding u. a., COLING 2020: https://aclanthology.org/2020.coling-main.76 | Dezember 2020 | Kurzfassung |
| R11 | Bewertung mit Raster durch ein Sprachmodell: https://arxiv.org/html/2601.08843v1 – 76 % bei zwei Stufen, 57 % bei fünf; unsichere Fälle abzugeben hebt die Trefferquote auf 81 % | 21.12.2025 | Original (Englisch) |
| R12 | Preise: https://platform.claude.com/docs/en/about-claude/pricing | Abruf 22.12.2026 | Original |
| R13 | Sanchez u. a. 2017, Selbst- und Mitschülerbewertung, Klassen 3 bis 12: https://scholars.duke.edu/publication/1241756 | 2017 | Kurzfassung |
| R14 | Dunlosky u. a., Vergleich mit einzelnen Gedanken: https://www.bohrium.com/paper-details/improving-college-students-evaluation-of-text-learning-using-idea-unit-standards/811757475983261697-5727 | 2011 | Kurzfassung (Suchauszug) |
| R14b | Froese, Roelle: https://link.springer.com/10.1007/s11409-022-09293-z | 2022 | Kurzfassung (Suchauszug) |
| R15 | EU-Kommission, Beispiele Bildung zum AI Act: https://ai-act-service-desk.ec.europa.eu/en/education-and-vocational-training | Abruf 22.12.2026 | Original |
| R16 | Laarmann-Quante u. a., KONVENS 2024, Tabelle 8: https://aclanthology.org/2024.konvens-main.33.pdf | 2024 | Original |
| R17 | § 42 BBiG: https://www.gesetze-im-internet.de/bbig_2005/__42.html | Abruf 22.12.2026 | Original |
| R18 | IHK Gera, Prüferschulung: Adresse in BEWERTUNG.md Q3 | 17.09.2026 | Original |
| R19 | IHK-Prüfungspraxis, E-Letter 1/2026: https://www.ihk.de/blueprint/servlet/resource/blob/7038066/78b0af3a472c89ef5d83cc463093668e/ihk-pruefungspraxis-e-letter-1-26-data.pdf | 2026 | Original |
| R20 | Moodle, Freitext: https://docs.moodle.org/de/Fragetyp_Freitext | Abruf 22.12.2026 | Original |
| R21 | Quizlet, Smart Grading: https://medium.com/tech-quizlet/how-quizlet-does-smarter-grading-using-ml-and-nlp-to-grade-millions-of-answers-86514323e332 | Datum nicht ermittelt | Kurzfassung (Suchauszug, Seite gesperrt) |
| R22 | Wisniewski, Zierer, Hattie: https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full | 2020 | Original |
| R23 | Van der Kleij u. a. 2015, Zahlen über https://scite.ai/authors/fabienne-van-der-kleij-5G8ErD | 2015 | Kurzfassung (Suchauszug) |

Keine deutsche Zahl gefunden für: Verneinungsregeln, unscharfen Wortvergleich, Satzähnlichkeit bei Prüfungsantworten. Diese Lücken schließt nur die eigene Messung in BR5.
