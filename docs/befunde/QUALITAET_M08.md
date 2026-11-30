# QUALITAET_M08 – Qualitätsrunde Q2 (A28, E083/E084), 30.11.2026, web.de, Opus

**Nenner:** 103 Fragen mit `modul == "M08"` (`tools/pool_laden.js`), alle `pruefungsteil: AP2`, Gebiet B3 (WiSo).
**Reihenfolge der übrigen Module (Nutzer, 30.11., AskUserQuestion, E086):** nach Größe aufsteigend – M08 (103) → M02 (124)
→ M01 (154) → M07 (179) → M06 (232) → M04 (285) → M03 (337).
**Gelesen:** jede Frage vollständig (ganzes JSON inkl. Erklärungen, Verweis, Schlüsselbegriffe, `svg`), Batches zu 12–15.
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024). Gesetzesstände per WebSearch geprüft:
§ 11 BBiG „Vertragsabfassung“ in Textform seit BVaDiG (1.8.2024); § 15 Abs. 2 BBiG Wegezeit angerechnet seit 1.8.2024,
langer Berufsschultag (> 5 Unterrichtsstunden) einmal je Woche mit der durchschnittlichen täglichen Ausbildungszeit.

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T2-WiSo-01.01 | AP2 (WiSo) | 2413–2430 | Rechte und Pflichten aus dem Ausbildungsvertrag (§ 10 f. BBiG), Probezeit, Kündigung, Prüfungen |
| T2-WiSo-01.02/01.03 | AP2 (WiSo) | 2432–2450 | duales System; Aufgaben Betrieb/Berufsschule/Kammer, Berufsschulzeiten, Freistellung zur Prüfung |
| T2-WiSo-01.05 | AP2 (WiSo) | 2465–2495 | Individual-/Kollektivarbeitsrecht: BBiG, ArbSchG, KSchG, JArbSchG, ArbZG, BetrVG … |
| T2-WiSo-01.07 | AP2 (WiSo) | 2555–2563 | Betriebsräte: Wahl, Mitbestimmung, Einigungsstelle, JAV |
| T2-WiSo-01.08 | AP2 (WiSo) | 2565–2580 | Tarifrecht: Tarifverträge, Tarifautonomie, Arbeitskampf, Tarifbindung |
| T2-WiSo-01.12/01.14 | AP2 (WiSo) | 2614–2680 | Arbeitstechniken (Zeitmanagement); Team- und Führungsfähigkeit |
| T2-WiSo-02.03/02.04 | AP2 (WiSo) | 2737–2760 | Rechtsformen; Unternehmensstruktur, Arbeitsabläufe, Aufgabenteilung |
| T2-WiSo-03.01/03.02 | AP2 (WiSo) | 2835–2860 | Arbeitsschutzvorschriften (ArbSchG, ArbZG, JArbSchG), Fürsorgepflicht |
| T1-07.01 | AP1 | 941–949 | Vertragsarten, Vertragsbestandteile (Vertragsanbahnung: E1 = 1) |
| T2-01.02 | AP2 | 1072–1080 | Kundenbeziehungen unter BGB/HGB |
| – | – | – | **nicht ausdrücklich im Katalog:** Kaufmannseigenschaft, Firma/Handelsregister (HGB), Führungsmodelle (Blake/Mouton, Hersey/Blanchard, Will-Skill), Analysekriterien nach Kosiol, Kapitalerhöhung |

**Skala:** Ebel 0–3 je Teil (E084). AP1 ist für WiSo 0, außer Vertragsanbahnung (1). F1/F2 (1–5) nicht mehr vergeben („–“);
die Spalten bleiben, weil `tools/wichtigkeit.py` die Spaltenpositionen von QUALITAET_M05 liest.

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – **vom Nutzer am 30.11. so angenommen**.

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M08-001 | 0 | 3 | – | – | B | T2-WiSo-01.01 | Probezeit §20 BBiG, sauber; Bezugsfrage für 009 |
| M08-002 | 0 | 3 | – | – | B | T2-WiSo-01.01 | Kündigung Probezeit §22(1), sauber (Distraktor 3 ohne Punkt) |
| M08-003 | 0 | 3 | – | – | B | T2-WiSo-01.01 | Kündigung nach Probezeit §22(2) Nr.2, Distraktor 4 trennt gut |
| M08-004 | 0 | 3 | – | – | L | T2-WiSo-01.01 | **Dublette** zu 612 (dieselbe Zuordnung Azubi/Betrieb, 612 hat 10 statt 6 Paare); Paar „Prüfungen und Fortbildungen“ schief |
| M08-005 | 0 | 2 | – | – | L | T2-WiSo-01.07 | **Dublette** zu 608 (JAV ab 5, unter 18/25; 608 fragt zusätzlich Wahl und Amtszeit) |
| M08-006 | 0 | 3 | – | – | Ä | T2-WiSo-03.01 | DistrErkl 1 „ArbSchG und DGUV schreiben mindestens jährlich vor“ – ArbSchG §12 sagt nur „regelmäßig“, jährlich steht in DGUV V1 §4 |
| M08-007 | 0 | 2 | – | – | Ä | T2-WiSo-01.03 | **mehrdeutig**: drei Ziele „Kammer…“; erklaerungLang sagt „Kammern führen Prüfungen durch“ gegen Paar „Prüfungsausschuss“ → Beratungs-Paar streichen, Prüfungs-Paar „Abnahme der Prüfungen“, Erklärung angleichen |
| M08-008 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | **veraltet:** Stamm „muss schriftlich abgeschlossen werden“ – seit BVaDiG (1.8.2024) § 11 BBiG „Vertragsabfassung“ auch in Textform; Vertrag selbst formfrei → Stamm: „Der wesentliche Inhalt des Ausbildungsvertrags ist vor Beginn schriftlich oder in Textform festzuhalten …“ |
| M08-009 | 0 | 2 | – | – | L | T2-WiSo-01.01 | Dublette zu 001 (Probezeit 1–4 Monate) |
| M08-010 | 0 | 3 | – | – | B | T2-WiSo-01.01 | Berichtsheft §13 Nr.7, §43; Distraktor 3 „keinerlei“ (absolut, Distraktor) leicht |
| M08-011 | 0 | 2 | – | – | B | T2-WiSo-01.07 | erklaeren JAV, sauber |
| M08-012 | 0 | 2 | – | – | B | T2-WiSo-01.02 | erklaeren duales System; Kür „praktische Fertigkeiten“ doppelt zu Pflicht |
| M08-013 | 0 | 3 | – | – | B | T2-WiSo-03.01/03.02 | Verantwortung Arbeitgeber/Mitwirkung §§ 3,15,16 ArbSchG, gut |
| M08-014 | 0 | 3 | – | – | Ä | T2-WiSo-01.01/01.03 | § 14 Abs. 3 BBiG richtig; Musterlösung (4) „Gewerbeaufsicht“ ist für Arbeitsschutz zuständig, nicht für BBiG-Verstöße (zuständige Stelle = Kammer) → (4) streichen |
| M08-030 | 0 | 3 | – | – | Ä | T2-WiSo-01.08 | **unvollständig:** Tarifbindung braucht BEIDE Seiten (§ 3, § 4 Abs. 1 TVG); Stamm nennt nur den Betrieb → Satz „Die Fachkraft ist Mitglied der zuständigen Gewerkschaft.“; erklaerungLang angleichen |
| M08-101 | 0 | 3 | – | – | Ä | T2-WiSo-03.01/01.05 | Lösung „Nachtarbeit … nicht erlaubt“ → „grundsätzlich nicht erlaubt“ (Ausnahmen § 14 Abs. 2); Ausnahme-Beispiel „Krankenhäuser“ → „Gaststätten, Bäckereien“ (DistrErkl 3, erklaerungLang) |
| M08-102 | 0 | 2 | – | – | L | T2-WiSo-03.01 | Dublette zu 115 (8/10 h mit Ausgleich, 11 h Ruhezeit) – Distraktoren schwach („beliebig lange“); DistrErkl 3 widerspricht der Lösung („max. 8, nicht 12“) |
| M08-103 | 0 | 2 | – | – | Ä | T2-WiSo-01.05 | DistrErkl 4 zitiert „BUrlG § 5“ (Teilurlaub) – richtig § 7 Abs. 2 (zusammenhängend, Teilung aus dringenden Gründen) |
| M08-104 | 0 | 3 | – | – | Ä | T2-WiSo-01.05 | Stamm „Kündigungsarten“, Paar Aufhebungsvertrag ist keine Kündigung → „Arten der Beendigung eines Arbeitsverhältnisses“ |
| M08-105 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | erklaerungKurz „Auszubildende haben eine Schutzfrist von 4 Wochen“ falsch benannt → „können selbst mit 4 Wochen Frist kündigen, wenn sie die Ausbildung aufgeben oder den Beruf wechseln“ |
| M08-106 | 0 | 3 | – | – | L | T2-WiSo-01.07 | **Dublette** zu 703 (BR ab 5, Distraktor „ab 20“ wortgleich); erklaerungLang nennt § 102 (Anhörung) als soziale Mitbestimmung |
| M08-107 | 0 | 3 | – | – | L | T2-WiSo-01.08 | **Dublette** zu 701 (Parteien, Inhalte, nur günstigere Abweichung, „gilt für alle“); Verweis „BGB § 4 Tarifvertragsgesetz“, erklaerungLang „gelten für alle Arbeitnehmer der Branche“ falsch, Merke-Firma ohne Bezug |
| M08-108 | 0 | 2 | – | – | B | T2-WiSo-01.01 (Prüfungen) | Gewichtung 20/80 (FiSi-VO 2020), sauber |
| M08-109 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | **falsch seit 1.8.2024:** Lücke 1 „schriftlich“ gegen Distraktor „elektronisch“ – § 11 BBiG erlaubt Textform; erklaerungLang „Vertrag muss schriftlich abgeschlossen werden“, „nachträgliche Vereinbarung nicht zulässig“ falsch → Lücke 1 Optionen [mündlich, notariell, schriftlich oder in Textform, per Handschlag] o. ä.; Erklärung neu |
| M08-110 | 0 | 3 | – | – | B | T2-WiSo-01.03 (Freistellung zur Prüfung) | § 15 Abs. 1 Satz 2 Nr. 5 BBiG seit 2020, Musterlösung differenziert, gut |
| M08-111 | 0 | 2 | – | – | Ä | T2-WiSo-01.01/01.05 | § 17 Abs. 7 BBiG richtig; Musterlösung „Regelung muss schriftlich fixiert sein“ (steht nirgends) und „Ausgleichstage in derselben Woche“ widerspricht erklaerungLang (§ 21 JArbSchG: drei Wochen) → beide Sätze korrigieren |
| M08-112 | 0 | 3 | – | – | B | T2-WiSo-01.08 | erklaeren Günstigkeitsprinzip; Verweis „; BGB“ überflüssig |
| M08-113 | 0 | 3 | – | – | Ä | T2-WiSo-01.03 (Berufsschulzeiten) | **Beispiel falsch:** „6 h Unterricht + 1 h Weg = 7 h anzurechnen“ übergeht § 15 Abs. 2 Nr. 2 BBiG – ein Berufsschultag mit > 5 Unterrichtsstunden zählt einmal je Woche mit der durchschnittlichen täglichen Ausbildungszeit; Wegezeit seit 1.8.2024 angerechnet (Nr. 1) → Lösung und erklaerungLang neu |
| M08-114 | 0 | 2 | – | – | B | T2-WiSo-01.07 | Stufen der Beteiligung, sauber |
| M08-115 | 0 | 3 | – | – | B | T2-WiSo-03.01, 01.05 | mehrfach ArbZG/JArbSchG, sauber; Bezugsfrage für 102 |
| M08-201 | 0 | 3 | – | – | L | T2-WiSo-01.01 | **Dublette** zu 003 (Azubi, Berufswechsel nach Probezeit, vier Wochen); Stamm holprig („nicht die Firma, sondern Umschulung“) |
| M08-202 | 0 | 2 | – | – | Ä | T2-WiSo-01.05 | Inhalt richtig; Verweis „BBiG § 22 Abs. 1“ → „§ 22 Abs. 2 Nr. 1, Abs. 4“ (Zwei-Wochen-Frist für Azubis steht dort) |
| M08-203 | 0 | 3 | – | – | Ä | T2-WiSo-01.05 | DistrErkl 4 „Das ist richtig, aber unvollständig“ zu einem Distraktor; DistrErkl 3 „ordentliche Kündigung nur mit wichtigem Grund“ – nach der Probezeit kann der Betrieb gar nicht ordentlich kündigen; Verweis § 22 Abs. 1 → Abs. 2 Nr. 1 |
| M08-204 | 0 | 3 | – | – | Ä | T2-WiSo-01.08 | „Lockout“ → „Aussperrung“, „einzelnes großes Unternehmen“ → „einzelnes Unternehmen“; erklaerungLang **falsch**: „Staat schreibt nicht vor, wie hoch der Mindestlohn ist“ (MiLoG seit 2015), Flächentarif „gilt automatisch … auch ohne Gewerkschaftsmitgliedschaft“ → neu |
| M08-205 | 0 | 2 | – | – | Ä | T2-WiSo-01.08 | sauber; erklaerungLang Kunstwort „Mindestreservegehalt“ → „Mindestgehalt“ |
| M08-301 | 0 | 3 | – | – | Ä | T2-WiSo-02.03 | erklaerungLang **falsch** „15.000 EUR für die UG“ (UG ab 1 EUR, § 5a GmbHG); Merke-Firma „Windsheimer“ ohne Bezug; Verweis HGB §§ 105/161 (OHG/KG) → GmbHG §§ 5, 5a, 13 |
| M08-302 | 0 | 3 | – | – | B | T2-WiSo-02.03 | dropdown OHG/KG/AG, sauber |
| M08-303 | 0 | 3 | – | – | Ä | T2-WiSo-02.03 | Stamm „ihren Leitungsorganen“, aber OHG/e.K./KG-Paare beschreiben Haftung → „ihren Merkmalen“; GmbH-Paar „Einzelner Geschäftsführer“ → „ein oder mehrere Geschäftsführer“; erklaerungLang **falsch** „Kommanditisten (stille Gesellschafter …)“ (stille Gesellschaft § 230 HGB ist etwas anderes); Firma „Scheinfelder“ ohne Bezug |
| M08-304 | 0 | 3 | – | – | Ä | T2-WiSo-02.03 | Aussage 2 „haftet mit seinem Privatvermögen, aber nur bis zur Höhe seiner Einlage“ als wahr – nach voller Einlage haftet er nicht mehr (§ 171 HGB, so auch 311) → „haftet nur bis zur Höhe seiner im Handelsregister eingetragenen Einlage“ |
| M08-305 | 0 | 3 | – | – | B | T2-WiSo-02.03 | kreuztabelle Merkmale, sauber |
| M08-306 | 0 | 2 | – | – | B | T2-WiSo-02.03 | kreuztabelle Haftung/Gewinn, sauber |
| M08-307 | 0 | 1 | – | – | L | T2-WiSo-02.03 | Typ konsole für einen Fachbegriff („kein Konsolenbefehl“) – Typ-Fehlgriff; Inhalt = Paar e.K. in 303 und Spalte in 305 |
| M08-308 | 0 | 3 | – | – | Ä | T2-WiSo-02.03 | UG § 5a GmbHG richtig; „Iphofener Praezisionswerk“ → „Präzisionswerk“ (Umlaut); „Mitarbeiterinnen, Frau Keller und Herr Bosch“ → „Mitarbeitende“ |
| M08-309 | 0 | 1 | – | – | B | – | Bezug T2-WiSo-02.03, Finanzierung nicht im Katalog; Kapitalerhöhung AG, sachlich sauber, über den Katalog hinaus |
| M08-310 | 0 | 2 | – | – | B | T2-WiSo-02.03 | szenario2 UG-Bewertung, gut |
| M08-311 | 0 | 2 | – | – | B | T2-WiSo-02.03 | erklaeren Komplementär/Kommanditist, gut |
| M08-312 | 0 | 2 | – | – | B | T2-WiSo-02.03 | freitext e.K./GmbH-Vergleich, gut |
| M08-321 | 0 | 2 | – | – | Ä | – | Bezug T2-WiSo-02.03; HGB; erklaerungLang „Ansbacher Landhandel e.K. … betreibt Metallbau“ – Widerspruch und ohne Bezug zum Stamm → Satz streichen |
| M08-322 | 0 | 2 | – | – | Ä | – | Bezug HGB § 1; erklaerungLang „Ein-Mann-Handwerksbetrieb kann ohne kaufmännische Einrichtung keine Kaufmannseigenschaft haben“ – falsch, er kann Kannkaufmann werden (§ 2) → „ist … kein Istkaufmann“ |
| M08-323 | 0 | 2 | – | – | B | – | Bezug HGB §§ 1, 2, 6; lueckentext Ist/Kann/Form, sauber; Bezugsfrage für 326 |
| M08-324 | 0 | 2 | – | – | B | – | Bezug HGB §§ 1, 2, 6; mtf konstitutiv/deklaratorisch, sauber |
| M08-325 | 0 | 2 | – | – | B | – | Bezug HGB §§ 1, 2; freitext Kleingewerbe, sauber |
| M08-326 | 0 | 1 | – | – | L | – | Bezug HGB § 2; Typ konsole für einen Fachbegriff („keinen Konsolenbefehl“); Dublette zu 323 Lücke 2 |
| M08-327 | 0 | 2 | – | – | Ä | – | Bezug HGB §§ 1, 2, 6; **zweite falsche Zeile:** Zeile 5 „Die Dinkelsbühler Brauhaus KG ist als GmbH ein Formkaufmann“ ist ebenfalls falsch, fehlerZeile nennt nur 3 → Zeile 5 „… Brauhaus GmbH ist als Kapitalgesellschaft ein Formkaufmann nach § 6 HGB“ |
| M08-328 | 0 | 2 | – | – | B | – | Bezug HGB § 1; freitext Prüfschema Istkauffrau, gut |
| M08-331 | 0 | 2 | – | – | Ä | – | Bezug HGB § 17; DistrErkl 3 „ist aber mehr als das“ schief, DistrErkl 4 „ein separate Element“ → Grammatik |
| M08-332 | 0 | 2 | – | – | Ä | – | Bezug HGB §§ 18, 30; Option 4 „in der jeweiligen Kammer“ falsch → „am selben Ort bzw. in derselben Gemeinde (§ 30 HGB)“; Optionen 1/2 decken sich (beide „täuschen/irreführen“) → Wahrheit = § 18 Abs. 2, Klarheit = Kennzeichnungs-/Unterscheidungskraft § 18 Abs. 1 |
| M08-333 | 0 | 2 | – | – | B | – | Bezug HGB §§ 18, 19; Firmenarten, sauber |
| M08-334 | 0 | 2 | – | – | B | – | Bezug HGB §§ 18, 19; Zulässigkeit, sauber |
| M08-335 | 0 | 2 | – | – | Ä | – | Bezug HGB §§ 8, 48 ff.; bild: alle drei Lösungen stehen wörtlich im Auszug („Abteilung B“, „GmbH“, „Einzelprokura“) – reine Leseübung → SVG: „Abteilung B,“ streichen (HRB bleibt), „Einzelprokura erteilt, mit der Befugnis zur alleinigen Vertretung“ → „Prokura: Thomas Berg, allein vertretungsberechtigt“ |
| M08-336 | 0 | 2 | – | – | Ä | – | Bezug HGB §§ 18, 19; Firmenwahrheit/Rechtsformzusatz stehen in § 18 Abs. 2 und § 19 HGB, nicht § 17 (Musterlösung, erklaerungKurz); erklaerungKurz „die GmbH müsste als AG auftreten“ → „würde … auftreten“ |
| M08-337 | 0 | 1 | – | – | L | – | Bezug HGB § 8; Typ konsole für einen Fachbegriff („kein Konsolenbefehl“); Dublette zu 335 Lücke 1 (Abteilung B) |
| M08-338 | 0 | 2 | – | – | B | – | Bezug HGB §§ 18, 19; erklaeren Firmierung, gut |
| M08-339 | 0 | 2 | – | – | B | – | Bezug HGB § 17; freitext Haftung e.K., gut |
| M08-341 | 0 | 1 | – | – | B | – | Bezug T2-WiSo-01.14 Führungsfähigkeit; mehrfach kooperativ, sauber |
| M08-342 | 0 | 1 | – | – | B | – | Bezug T2-WiSo-01.14; zuordnung Führungsstile, sauber |
| M08-343 | 0 | 1 | – | – | B | – | Bezug nicht im Katalog; matrix Blake/Mouton, Quadranten geprüft, gut |
| M08-344 | 0 | 3 | – | – | Ä | T2-WiSo-02.03 | **neu geschrieben statt gelöscht** (Nutzer 30.11.: test_matrix verlangt ≥ 25 matrix-Fragen, 344 war die 25.): Dublette zu 347 ersetzt durch Rechtsformen-Matrix (Gründerzahl × Haftung → e.K., OHG, Ein-Personen-GmbH, GmbH mit mehreren Gesellschaftern); Thema Führung → Rechtsformen |
| M08-345 | 0 | 1 | – | – | B | – | Bezug T2-WiSo-01.14; erklaeren Führungsstil-Empfehlung, sauber |
| M08-346 | 0 | 2 | – | – | Ä | T2-WiSo-01.12 (Zeitmanagement) | Paar 1 Grammatik „Mitarbeiter mitgestalten die Ziele“ → „Mitarbeiter gestalten die Ziele mit“ |
| M08-347 | 0 | 1 | – | – | Ä | – | Bezug nicht im Katalog; Will-Skill, gut; erklaerungLang „zürst“ → „zuerst“ (Umlaut-Überkorrektur – poolweit scannen) |
| M08-351 | 0 | 2 | – | – | B | T2-WiSo-02.04 (Aufgabenteilung) | lueckentext Analyse/Synthese, sauber |
| M08-352 | 0 | 2 | – | – | Ä | T2-WiSo-02.04 | erklaerungLang „Bei Kirchbrunner Praezisionsteile: …“ – Firma ohne Bezug, Umlaut fehlt → Satz ohne Firma |
| M08-353 | 0 | 2 | – | – | B | T2-WiSo-02.04 | erklaeren Analyse/Synthese, sauber |
| M08-354 | 0 | 2 | – | – | B | T2-WiSo-02.04 | fehlersuche Reihenfolge, genau eine falsche Zeile, gut |
| M08-355 | 0 | 1 | – | – | Ä | – | Bezug nicht im Katalog; DistrErkl 4 nennt den Aufgabenträger „Ergebnis der späteren Synthese“ – widerspricht der Lösung, er sei eine Analyse-Dimension; „Aufgabenmenge“ ist kein klassisches Kriterium → Distraktoren auf Kosiol: Verrichtung, Objekt, Rang |
| M08-361 | 1 | 1 | – | – | L | – | Bezug Verkaufsgespräch: Katalog „nicht Bestandteil der schriftlichen Prüfung“; **Reihenfolge nicht eindeutig:** „Verhaltensmaßnahmen in Verkaufssituationen“ als Schritt 3 beliebig; „Angebotsvergleich mit Konkurrenz“ macht der Käufer, nicht der Anbieter |
| M08-362 | 0 | 2 | – | – | B | T1-07.01 Vertragsbestandteile; T2-01.02 BGB/HGB | Freizeichnungsklauseln, gut |
| M08-363 | 0 | 2 | – | – | B | T1-07.01; T2-01.02 | Bindefristen § 147 BGB, sauber |
| M08-364 | 0 | 2 | – | – | B | T1-07.01; T2-01.02 | Anfrage unverbindlich, sauber |
| M08-365 | 0 | 2 | – | – | B | T1-07.01; T2-01.02 | Antrag/Annahmefrist, sauber |
| M08-366 | 0 | 2 | – | – | Ä | T1-07.01; T2-01.02 | erklaerungLang „Wer das Angebot abändert annimmt“ → „Wer das Angebot mit Änderungen annimmt“ (§ 150 Abs. 2 BGB) |
| M08-367 | 0 | 2 | – | – | B | T1-07.01; T2-01.02 | freibleibend, gut |
| M08-601 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | Fall gut (Anwendung zu 105); Merke „Kündigung wäre anfechtbar … Schadensersatz“ – sie ist unwirksam; Weg über den Schlichtungsausschuss der Kammer (§ 111 Abs. 2 ArbGG) |
| M08-602 | 0 | 3 | – | – | B | T2-WiSo-01.05 | § 622 BGB, gut |
| M08-603 | 0 | 3 | – | – | Ä | T2-WiSo-01.05 | § 623 BGB richtig (auch nach BEG IV Schriftform); Stamm „bringt … an einen Konkurrenten weiter“ → „gibt … weiter“ |
| M08-604 | 0 | 3 | – | – | Ä | T2-WiSo-01.01/01.05 | Musterlösung und erklaerungLang verlangen für die Abmahnung eine „Fristsetzung zur Verbesserung“ – keine Wirksamkeitsvoraussetzung (Hinweis- und Warnfunktion genügen); Azubis müssen vor der Klage den Schlichtungsausschuss anrufen, falls vorhanden (§ 111 Abs. 2 ArbGG); Verweis „Verhaltensbedingter Kündigung“ |
| M08-605 | 0 | 2 | – | – | Ä | T2-WiSo-01.07 | Erklärungen „beide Gremien sind verpflichtend/erforderlich“ – Betriebsrat ist nicht Pflicht, JAV setzt einen Betriebsrat voraus (§ 60 Abs. 1 BetrVG); Stamm „Jugendliche unter 25“ → „Jugendliche unter 18 und Auszubildende unter 25“; fremde Abkürzung „(JArbSchG = …)“ |
| M08-606 | 0 | 2 | – | – | Ä | T2-WiSo-01.07 | Musterlösung: die DAUERHAFTE Erhöhung 38 → 42 h ist keine Mitbestimmungssache nach § 87 (Nr. 2 = Lage/Verteilung, Nr. 3 nur vorübergehend) → Stamm „ab April für drei Monate vorübergehend“; „Betriebsrat VOR einer Entscheidung anhören“ vermengt Anhörung und Mitbestimmung; Punkt (4) „Haftung … Betriebsrat-Sanktionen“ sinnlos → streichen |
| M08-607 | 0 | 2 | – | – | Ä | T2-WiSo-01.07 | Paar „Beratungsrecht bei Ausbildungsinhalten und Ausbilderqualifikation → JAV“ falsch – das Recht hat der Betriebsrat (§§ 96–98 BetrVG), die JAV beantragt nur über ihn (§ 70) → Paar „Maßnahmen der Berufsbildung beim Betriebsrat beantragen (§ 70 BetrVG)“; erklaerungLang „Freizeitgestaltung“, fremde Abkürzung |
| M08-608 | 0 | 2 | – | – | Ä | T2-WiSo-01.07 | sauber, Bezugsfrage für 005; Merke „Betriebsrat, der auch 4 Jahre Mandate haben kann“ → „dessen Amtszeit vier Jahre beträgt (§ 21 BetrVG)“ |
| M08-609 | 0 | 3 | – | – | B | T2-WiSo-01.01 | ausbildungsfremde Tätigkeit § 14 Abs. 3 (Anwendung zu 014), sauber |
| M08-610 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | Stamm „Pflichten nach § 14 BBiG“, Musterlösung nennt § 15/§ 17-Pflichten → Stamm „nach §§ 14–17 BBiG“; § 14 richtet sich an den Ausbildenden, nicht den Ausbilder; „Ausbildungsmittel (§ 14 Abs. 1 Nr. 2)“ → Nr. 3; (6) „schriftlichen Ausbildungsvertrag“ → schriftlich oder Textform; „Verstoß ist anfechtbar“ streichen |
| M08-611 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | Stamm „schriftlich führen“ – § 13 Satz 2 Nr. 7 „schriftlich oder elektronisch“; Verweis „§ 15 Abs. 2“ → § 14 Abs. 2 |
| M08-612 | 0 | 3 | – | – | B | T2-WiSo-01.01 | zuordnung Azubi/Betrieb (10 Paare), sauber; Bezugsfrage für 004 |
| M08-613 | 0 | 3 | – | – | Ä | T2-WiSo-01.08 | Stamm sagt nicht, ob der TV allgemeinverbindlich ist → „Der Tarifvertrag ist nicht allgemeinverbindlich.“; erklaerungLang widerspricht der Lösung („zahlt der Betrieb weniger, verstößt das gegen Tarifnormen“, „IHK kann sanktionieren“); Verweis „BGB § 4 TVG“; DistrErkl 4 „Vorrang … (Günstigkeitsprinzip)“ schief |
| M08-614 | 0 | 3 | – | – | Ä | T2-WiSo-01.08 | Musterlösung/erklaerungLang „Staat schreibt keinen Lohn vor / keine staatlich festgelegten Löhne“ – gesetzlicher Mindestlohn (MiLoG) → „abgesehen vom gesetzlichen Mindestlohn“; Friedenspflicht nur für die geregelten Gegenstände (relativ) |
| M08-615 | 0 | 3 | – | – | B | T2-WiSo-01.08 | dropdown Tarifvertrag/Flächen/Firmen, sauber |
| M08-616 | 0 | 2 | – | – | L | T2-WiSo-01.08 | **mehrdeutige Ziele** („Flächentarifvertrag“ neben „Flächentarifvertrag (typischerweise)“); Dublette zu 615/204; erklaerungLang „gilt für ALLE Metallbetriebe der Region“ falsch |
| M08-700 | 0 | 3 | – | – | Ä | T2-WiSo-01.01 | Option 1 „schriftlich niederzulegen“ → „schriftlich oder in Textform festzuhalten“ (§ 11 BBiG seit 1.8.2024), Erklärung angleichen |
| M08-701 | 0 | 3 | – | – | B | T2-WiSo-01.08 | mehrfach Tarifvertrag, gut; Bezugsfrage für 107 |
| M08-702 | 0 | 3 | – | – | B | T2-WiSo-01.01 | mehrfach Beendigung Ausbildung, gut (Option 2 „elektronische Form ausgeschlossen“: Wortlaut § 22 Abs. 3 BBiG am 30.11. nachgelesen: „die elektronische Form ist ausgeschlossen“ – stimmt) |
| M08-703 | 0 | 2 | – | – | B | T2-WiSo-01.07 | mehrfach BR/JAV, gut; Bezugsfrage für 106 |
<!-- BEWERTUNG-ENDE -->

## Löschliste (13) – was daran hängt (beim Umsetzen messen)

004, 005, 009, 102, 106, 107, 201, 307, 326, 337, 344, 361, 616. Vor dem Löschen je ID wie in M05 prüfen:
`neu/src/server/fragen-ids.ts` (neu erzeugen mit `tools/melde_ids.js`), `neu/src/fragetypen/eingabe.stichprobe.ts`
(feste Stichprobe; 347 steht dort und bleibt), Sets `pool/sets/*.json`, `begriffe_belegt.json`, Typ-Wächter (drei
`konsole`-Fragen fallen weg: Typ-Sollwerte in `sollwerte.env`), `test_matrix` (344 ist eine Matrix-Frage).
Werkzeug: `tools/frage_loeschen.py` (aus A26).

## Umsetzungshinweise

- Änderungen mit `tools/opt_ersatz.py` (Feld/Option, prüft den Längen-Tell) bzw. `tools/schluessel_setzen.py`; nie `json.load/dump`.
- Neue Optionstexte erst in ein Skript, Längen messen (113, 332 Optionen 1/2, 355 Distraktoren, 109 Lücke 1).
- Fehlerklassen poolweit nachscannen: „schriftlich“ beim Ausbildungsvertrag/Berichtsheft (Textform), Umlaut-Überkorrektur
  („zürst“), Firmen ohne Umlaut („Praezision“), „gilt für alle … der Branche“ beim Tarifvertrag, „Krankenhäuser“ als
  JArbSchG-Ausnahme, verwaiste Merke-Firmen.
- Danach `python3 tools/wichtigkeit.py --setze docs/befunde/QUALITAET_M08.md` (für Katalog „–“ ggf. `--begriff`).

## Umsetzung (30.11., BUILD_LOG 328)

- Gelöscht (12) mit `tools/frage_loeschen.py`: 004, 005, 009, 102, 106, 107, 201, 307, 326, 337, 361, 616 (`git diff` nach dem Schnitt:
  nur Löschzeilen, 347). Stichprobe ersetzt: konsole 307→M04-978, 326→M04-590; mc 107→M08-001; `fragen-ids.ts` neu (1461).
- **344 nicht gelöscht, sondern neu geschrieben** (Nutzer, AskUserQuestion): `tests/test_matrix.js:28` verlangt ≥ 25 matrix-Fragen,
  344 war die 25. Neu: Rechtsformen-Matrix (Zahl der Gründer × Haftung → e.K., OHG, Ein-Personen-GmbH, GmbH mit mehreren
  Gesellschaftern), Thema Führung → Rechtsformen (Nutzer-Wahl, E2 3 statt 1), Schwierigkeit 2.
- Geändert (44) mit `tools/opt_ersatz.py` (Felder, Optionen, Teilstrings im Frageblock; Längenfenster für 101, 113, 355, 700 vom
  Werkzeug geprüft). Gesetzesstände am Wortlaut (gesetze-im-internet.de, 30.11.): § 11 Abs. 1 BBiG „in Textform abzufassen“;
  § 13 Satz 2 Nr. 7 „schriftlichen oder elektronischen Ausbildungsnachweis“; § 15 Abs. 2 Nr. 1 „notwendigen Wegezeiten zwischen
  Berufsschule und Ausbildungsstätte“, Nr. 2 langer Berufsschultag mit der durchschnittlichen täglichen Ausbildungszeit;
  § 22 Abs. 3 „die elektronische Form ist ausgeschlossen“ (702 stimmt, bleibt B).
- **362–367 bleiben AP2/B3, AP1 = 0** (Nutzer, AskUserQuestion, nach zwei Messrunden): Die Tabelle gab AP1 = 1 (T1-07.01),
  `wichtigkeit.py` lehnte das nach E085 Regel 3 ab. Eine Umstellung auf AP1/A2 wurde gebaut und vom vollen `check.sh` verworfen:
  `neu/src/kern/tabellen/gebiete.ts:60-64` legt das Thema seit 04.08. auf B3 (Katalog: Vertragsanbahnung nicht in AP1). Fachlich:
  die AP1-Stelle „Angebote … einholen und bewerten“ (OCR Z. 618–627) meint den Angebotsvergleich (M02); die BGB-Bindung (§§ 145–150)
  führt der AP2-Katalog ausdrücklich (T2-01.02 BGB/HGB). E1 in der Tabelle daher 0 (E087 Punkt 1).
- `wichtigkeit` gesetzt: 91 von 91 (AP1 0/1/2/3 = 91/0/0/0, AP2 = 0/7/44/40, gleich der Tabelle); Begriff ohne Katalog per
  `--begriff` für 309, 341–343, 345, 347, 355.
- Nachscans (ganze Frage-Objekte, alle Pool-Dateien): „schriftlich“ beim Ausbildungsvertrag/Berichtsheft 0 · Umlaut-Überkorrektur
  (eü/aü/zürst) 0 · „Praezision“ 0 · „Krankenhäuser“ als JArbSchG-Ausnahme 0 (zwei Treffer M01-703/M06-203 themenfremd) ·
  „gilt für alle … Branche/Region“: nur M08-615 (Lücke „Ein ___ gilt für alle Betriebe einer Branche“ = Geltungsbereich des
  Flächentarifvertrags – vorgelegt, nicht geändert) · Kursdateien/Spickzettel ohne Fund.
