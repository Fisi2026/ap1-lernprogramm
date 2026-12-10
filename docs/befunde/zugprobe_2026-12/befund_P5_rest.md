# Befund P5 Rest – Verständlichkeit, Prüfungsnähe, Veraltetes, Erklärungsnutzen, Lösungsverrat, Stufe (10.12.2026)

Ergänzt `befund_P5.md` (149 von 250); diese Datei deckt die 101 IDs aus `probe_P5_rest.json` ab.

## Zusammenfassung
- **Gelesen 101 von 101** (M04-993 … M08-702), über `node tools/pool_laden.js --json fragen` und ein Ausgabeskript im Scratchpad.
  Lesetiefe: frage, optionen/Lösung, Distraktorerklärungen (auf ~70–110 Zeichen gekürzt), typspezifische Felder (gekürzt auf 220–350 Zeichen),
  erklaerungKurz; erklaerungLang nur bei den ersten 78 (auf 110–160 Zeichen gekürzt) und vollständig bei M08-006, M08-702. Bild-SVG als Text gelesen (M04-997, M06-120, M06-971, M07-701, M08-335), nicht gerendert. Kein Katalogabgleich, keine Websuche.
- Funde: Schwere 1: 0 · Schwere 2: 3 (alle vom `pruefer` bestätigt, M05-311/603 teilweise) · Schwere 3: 15 (nicht pruefer-pflichtig; M08-006 und M08-105 trotzdem gegengeprüft).
- pruefer-Urteil zu den drei alten Schwere-2-Funden aus `befund_P5.md` (M04-013, M02-018, M04-119): Abschnitt „Gegenprüfung“.
- Muster: (1) Aufbau verrät die Lösung (Präfixe im Reihenfolge-Typ, Lücke wiederholt eine frühere Lücke, Mehrfachauswahl mit nur einem Distraktor, SVG schreibt die Lösung aus). (2) Stufe 3 bei Fragen mit offensichtlich absurden Distraktoren (M05-102, M06-773, M06-738). (3) Rechtsangaben knapp unvollständig (Absatz, Altersgrenze).
- Ohne Rückfrage behebbar (Klasse tippfehler/verweis): M04-993, M04-994, M08-105 (pruefer bestätigt).
- Regel-Vorschläge: (1) `reihenfolge`: alle Schritte mit „Wort:“-Präfix UND die Präfixe stehen in der Frage in derselben Reihenfolge → Fehler (Skript-Scan über 29 reihenfolge-Fragen: genau 1 Treffer, M05-440; 4 weitere haben Präfixe, die nicht in der Frage stehen: M01-431, M02-434, M03-312, M04-437 – nicht gelesen, Verdacht schwächer). (2) `mehrfach` mit nur einem Distraktor → Hinweis. (3) EK enthält „(Index n)“ → Hinweis (interne Zählung).

## Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M05-440 | Lösung verraten | 2 | Frage nennt „(Plan–Do–Check–Act)“, jeder Schritt beginnt mit „Plan:“/„Do:“/„Check:“/„Act:“ – die Reihenfolge steht in der Frage | frage, schritte; Skript-Scan s. o. | Klammer aus der Frage und Präfixe aus den Schritten streichen | frage-nutzer |
| M06-008 | Verständlichkeit/Lösbarkeit | 2 | „8 Stunden Ausfall“ → „Sehr hoch“ nicht aus dem Stamm ableitbar (kein Schaden genannt); „Hoch“ ebenso vertretbar. Hinweis: ID steht auf der Längen-Ausnahmeliste (regeln/pool.md) – das betrifft nur die Länge, nicht diesen Inhalt | frage, optionen, EK | Stamm um die Folge ergänzen, z. B. „… Produktionsstillstand bedroht die Existenz“ | frage-nutzer |
| M08-006 | Richtigkeit/Verständlichkeit | 3 | Frage nennt „Auszubildende“, Lösung „mindestens jährlich“; für unter 18 gilt § 29 JArbSchG halbjährlich (steht nur in erklaerungLang und in 08_…md Z. 287) | frage, EL, 08_Wirtschafts_und_Sozialkunde.md:287 | „Beschäftigten und Auszubildenden“ → „volljährigen Beschäftigten“ | frage-nutzer |
| M08-105 | Verweis | 3 | Option zitiert „§ 22 Abs. 2 Nr. 1 BBiG“ für Schriftform und Grundangabe; die stehen in § 22 Abs. 3 (Fachwissen) | optionen[0] | „(§ 22 Abs. 2 Nr. 1 BBiG)“ → „(§ 22 Abs. 2 Nr. 1, Abs. 3 BBiG)“ | verweis |
| M05-311 / M05-603 | Richtigkeit | 2 | Qualitätssicherung als „prüfend, am Ende“ = Check-Phase; M05-603 EK: „jede Phase entspricht einer QM-Phase der ISO 9001“ – ISO 9001 legt keine solche Zuordnung fest (pruefer: nach ISO 9000:2015 schafft QS Vertrauen, ist keine Endprüfung; ISO 9001 ordnet PDCA ihren Kapiteln 4–10 zu, nicht den QM-Funktionen) | M05-311 musterloesung/EK, M05-603 frage + EK | M05-311: „Qualitätssicherung (prüfend, am Ende)“ → „Qualitätssicherung (schafft Vertrauen, dass Anforderungen erfüllt werden)“; M05-603: Bezug „ISO 9001“ aus Stamm und EK nehmen bzw. → „gängiges Lehrbuchmodell“ | frage-nutzer |
| M05-603 | Schwierigkeit/Verrat | 3 | S3, aber die vier Lücken stehen in PDCA-Reihenfolge – Antwort ist P, D, C, A | frage, luecken | S3 → S1 oder Lücken mischen | frage-nutzer |
| M05-007 | Lösung verraten | 3 | Lücke 3 („Nur die ___ ist zertifizierbar“) wiederholt die Antwort von Lücke 2 (ISO 9001) | luecken | Lücke 3 als Text fest: „Nur sie ist zertifizierbar“ | frage-nutzer |
| M04-993, M04-994 | Erklärung | 3 | EK „Zeile 2 (Index 1)“ / „Zeile 4 (Index 3)“ – der Index ist interne Zählung, der Lernende sieht nur Zeilennummern | EK | „(Index 1)“ / „(Index 3)“ streichen | tippfehler |
| M05-102 | Schwierigkeit | 3 | S3, Distraktoren 1 und 3 sind offensichtlich absurd („keine Fehler bei Fachkompetenz“, „beim Kunden reparieren ist günstiger“) | optionen | S3 → S2 oder Distraktoren schärfen | frage-nutzer |
| M06-773 | Schwierigkeit | 3 | S3, Distraktoren absurd („DSGVO benennt ein Antivirenprodukt“, „TOM unverbindlich“) | optionen | S3 → S1 | frage-nutzer |
| M06-738 | Lösung verraten | 3 | Mehrfachauswahl S3 mit 4 Optionen, einziger Distraktor „nachträgliche Dokumentation“ widerspricht schon dem Wort „by Design“ | optionen | zwei plausible Distraktoren ergänzen | frage-nutzer |
| M07-771 | Lösung verraten | 3 | Mehrfachauswahl S3, 4 von 5 richtig, einziger Distraktor „SLA … setzt BGB außer Kraft“ | optionen | plausiblen zweiten Distraktor ergänzen | frage-nutzer |
| M06-120 | Schwierigkeit | 3 | S3, das SVG schreibt die Lösung aus („AES verschlüsselt die Daten, RSA den AES-Schlüssel“) | svg-Text | S3 → S2 oder Satz aus dem Bild nehmen | frage-nutzer |
| M07-011 | Veraltet | 3 | Szenario „Windows-11-Migration, nutzt Windows 7 seit 15 Jahren“ – Win 7 ohne Support seit 2020 (Fachwissen); einzige Fundstelle „Windows 7“ im Pool | frage, Skript-Suche | „Windows 7 seit 15 Jahren“ → „Windows 10 seit vielen Jahren“ | frage-nutzer |
| M07-005 | Verständlichkeit | 3 | Distraktorerklärung 3 verdreht: „gehört zum Werkvertrag – die genannten Wirkungen treten aber gerade dort ein und nicht erst mit der Zahlung“ | distraktorErklaerungen[3] | „Die Wirkungen der Abnahme (§ 640 BGB) treten mit der Abnahme ein, nicht erst mit der Zahlung.“ | frage-nutzer |
| M06-545 | Bewertung | 3 | Pflichtbegriffe 16/12/8 TB; der RAID-1-Wert 4 TB (1 von 4 Punkten) wird nicht verlangt | schluesselbegriffe | Pflichtgruppe „4 TB“ ergänzen (Trennschärfe-Wächter beachten) | frage-nutzer |
| M07-016 | Bewertung | 3 | Pflichtgruppe „Nachfolgeaufträge/Kundenbindung“ – Lessons Learned zielt auf interne Verbesserung; der Begriff ist Kür, nicht Pflicht | schluesselbegriffe | Gruppe in `kuer` verschieben | frage-nutzer |
| M07-012, M07-313, M07-314, M07-921, M07-922 | Prüfungsnähe | 3 | „Kostenerreichungsgrad“ als Fachbegriff (angenommen: kein gängiger IHK-Begriff; nicht im Katalog geprüft) | Skript-Suche, 5 Treffer | Katalog/Lehrtext 07 prüfen; ggf. „Ist-Kosten in % der Soll-Kosten“ | frage-nutzer |

Ohne Befund gelesen (81; Probe-IDs mit Fund: 20): alle übrigen IDs aus `probe_P5_rest.json`.

## Gegenprüfung (Agent `pruefer`)
Agent `pruefer` (Opus, frischer Kontext, nur lesen), 10.12.2026. Urteile mit Fundstelle in `pool/pool_m0x.json`:

| Fund | Urteil | Schwere | Begründung (pruefer, gekürzt) |
|---|---|---|---|
| M04-013 (alt) | BESTÄTIGT | 2 | pool_m04.json:541 – EK zählt ER zur UML, die Langerklärung (Z. 542) sagt ausdrücklich das Gegenteil; Frage und Paare korrekt |
| M02-018 (alt) | BESTÄTIGT | 2 | pool_m02.json:626-631 – „vollständig“ im Stamm, drei Einzel-Optionen gegen eine Sammel-Option; ohne Fachwissen lösbar |
| M04-119 (alt) | BESTÄTIGT | 2 | pool_m04.json:3277-3279 – Stamm zählt die Elemente auf, nur Option 0 nennt genau diese; das Bild muss man nicht ansehen |
| M05-440 | BESTÄTIGT | 2 | pool_m05.json:1845-1850 – Reihenfolge steht wörtlich in der Frage |
| M06-008 | BESTÄTIGT | 2 | pool_m06.json:274-289 – Einstufung nach Schadensszenarien, Stamm nennt keine; „Insolvenz“ in der EL ist eine Annahme außerhalb des Stamms |
| M05-311 / M05-603 | TEILWEISE | 2 | QS ≠ Endprüfung (ISO 9000:2015); PDCA↔QM-Funktionen ist vertretbare Lehrbuch-Vereinfachung, aber nicht ISO 9001 zuzuschreiben (pool_m05.json:1718, 1719, 1977, 2016); Lösbarkeit von M05-603 nicht betroffen |
| M08-105 | BESTÄTIGT | 3 | pool_m08.json:626, 638 – inhaltlich richtig, nur Fundstelle ungenau (Abs. 3) |
| M08-006 | TEILWEISE | 3 | pool_m08.json:124-126 – beste der vier Optionen; Halbjährlich (§ 29 Abs. 2 JArbSchG) nur in der EL. Nebenbei: Frage ist als AP2 markiert (ap1: 0) |
| M08-702 | KEIN FUND | – | Option „Schriftform; elektronische Form ausgeschlossen“ fachlich richtig (§ 22 Abs. 3 BBiG; ob der Ausschluss wörtlich dort steht, ist unsicher – jedenfalls über § 10 Abs. 2 BBiG i. V. m. § 623 BGB). Nicht in die Fundtabelle aufgenommen |

Nicht vom pruefer geprüft: die übrigen 13 Schwere-3-Funde (Stufe, Verrat durch Aufbau, Kosmetik).
