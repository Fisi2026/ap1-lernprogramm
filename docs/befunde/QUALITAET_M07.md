# QUALITAET_M07 – Qualitätsrunde Q5 (E083/E084/E087), 30.11.2026, gmail, Opus

**Nenner:** 179 Fragen mit `modul == "M07"` (`tools/pool_laden.js`): 171 in `pool/pool_m07.json`, 8 in Sonderdateien
(`pool_m_ausbau` 2, `pool_m_transfer` 2, `pool_m_kreuztabelle`, `pool_m_lueckenkette`, `pool_m_mtf`, `pool_m_szenario2` je 1).
Alle `pruefungsteil: AP1` (A4/A5) – E087 greift nicht.
**Gelesen (Teil 1):** Index 0–21 der nach ID sortierten Liste (M07-001 … M07-022), je Frage das ganze JSON inkl. Erklärungen,
Verweis, Schlüsselbegriffe, `svg`. **Teil 2 (Index 22–178, M07-023 … M07-960, 157 Fragen) steht aus** – eigene Sitzung(en)
(Kontext-Schwelle; Pflichtlektüre ~165 KB kostete den Großteil dieser Sitzung).
Kurs `07_Leistungserbringung_und_Auftragsabschluss.md` ganz gelesen.
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024). Rechnungen nachgerechnet (010: 48 × 90 = 4.320,
4.320/3.600 = 120 %; 006: 0,1 % von 30 Tagen = 43,2 min). Bild M07-009 an den `<text>`-Koordinaten des SVG nachgemessen
(Fachleiter links in Zeilen y=172/237, Projekte als Spalten x=290/460, „MA“ an allen vier Kreuzungen, Legende durchgezogen/gestrichelt) –
**nicht gerendert**; Teil 2 rendert die Bildfragen (`tools/svg_bilder.py --id`).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-07.01 | AP1 | 922–935 | Vertragsarten (Kauf, Miete, Leasing, Lizenz, Service/SLA, Werk, Dienst), Vertragsbestandteile, Vertragsstörungen |
| T1-07.02 | AP1 | 936 ff. | Zielsetzungen des Unternehmens / Leitbild |
| T1-07.03 | AP1 | (Block 922–1027) | Umsetzungsvarianten (Onsite/Remote, Ticketsystem, Kundenvorgaben) |
| T1-07.04 | AP1 | (Block 922–1027) | Aufbauorganisation, Handlungsspielräume |
| T1-07.05 | AP1 | ~1005–1009 | Veränderungsprozesse: Angst vor Kompetenzverlust, Wissenslücken, persönliche Historie |
| T1-07.06 | AP1 | 1010–1016 | Inhalt Abnahmeprotokoll, Mängelarten (Schlecht-, Falsch-, Minderlieferung) |
| T1-07.07 | AP1 | 1017–1022 | Soll-Ist-Vergleich, Abweichungsanalyse, Nachkalkulation, Lessons Learned, Nachfolgeaufträge |
| – | AP2 | 1220, 1227, 1234 | Soll-Ist-Vergleich, Abnahmeprotokoll → E2 = 1–2 |
| – | AP2 | 1525 | SLA, Service Level 1–3 → E2 = 2 |
| – | AP2 | 1878, 1887, 1898 | Changeprozess, Planung von Changes → E2 = 1 |
| – | AP2 (WiSo) | 2706–2755 | Unternehmensstruktur und Organisationsform (Einlinien-/Mehrlinien-/Stabliniensystem, Sparten) → E2 = 2 |
| – | – | – | Vertragsarten, Leitbild/Unternehmensziele, Onsite/Remote nennt der AP2-Katalog nicht (`grep -n -i "vertrag\|leitbild\|ziel"` ab Z. 1053 nur Ausbildungs-/Tarifvertrag) → E2 = 0 |

**Skala:** Ebel 0–3 je Teil (E084). F1/F2 nicht mehr vergeben („–“); die Spalten bleiben für `tools/wichtigkeit.py`.

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – **noch nicht vorgelegt** (Vorlage nach Teil 2).

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M07-001 | 3 | 0 | – | – | B | T1-07.01 Werkvertrag | sauber |
| M07-002 | 3 | 0 | – | – | B | T1-07.01 Dienstvertrag | wie Kurs-Beispiel 2, sauber |
| M07-003 | 3 | 0 | – | – | B | T1-07.01 Vertragsarten | Extra = Leihe, guter Distraktor; Leasing-Paar wie Kurs (Instandhaltung je nach Vertragsart) |
| M07-004 | 3 | 2 | – | – | B | T1-07.06 Mängelarten | sauber |
| M07-005 | 3 | 2 | – | – | B | T1-07.06 Abnahmeprotokoll | drei Rechtsfolgen wie Kurs 7.6, sauber |
| M07-006 | 3 | 2 | – | – | Ä | T1-07.01 SLA | 43 min/Monat nachgerechnet. **Mehrdeutig:** „z. B. ___ %“ / „z. B. ___ Stunden“ – 95 % und 8 h sind ebenso gültige Beispielwerte; **Bestand widerspricht sich:** hier 4 h = hohe Priorität (Standard bis 24 h), Kurs 7.1 und M07-007: 4 h = **Standard**-Tickets → Lösungszeit-Lücke auf Kurs ausrichten und Distraktoren eindeutig unpassend machen (z. B. nur die Begriffslücke abfragen statt Zahl) |
| M07-007 | 3 | 2 | – | – | Ä | T1-07.01 SLA | Musterlösung „Wird das SLA nicht erfüllt, hat der Kunde Anspruch auf Kompensation“ gegen Kurs 7.1 (Pönale muss **ausdrücklich vereinbart** sein, entsteht nicht von selbst) → „sofern vereinbart (Pönale/Service-Credits)“; Fehlerklasse-Scan: auch **M07-302** (Teil 2 prüfen) |
| M07-008 | 3 | 0 | – | – | B | T1-07.02 Leitbild | 3-Säulen-Modell; Längenausnahme (Nutzer-Entscheid 27./28.07.) – stehen lassen |
| M07-009 | 3 | 2 | – | – | B | T1-07.04 Aufbauorganisation | Bild nachgemessen (s. Kopf), Matrix eindeutig, Abgrenzung Mehrlinie gut erklärt |
| M07-010 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | 4.320 € / 120 % nachgerechnet, richtig. erklaerungLang „Ein Wert über 100 % bedeutet **Verlust**“ gegen Kurs 7.7 (> 100 % = unwirtschaftlicher als geplant, Gewinn geringer – nicht zwingend Verlust) → „Mehrkosten, geringerer Gewinn“ |
| M07-011 | 3 | 1 | – | – | B | T1-07.05 Widerstände | Skeptiker/Bremser wie Kurs-Selbsttest 7.5, sauber |
| M07-012 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | Logik richtig. Begriff „**Nachkalkulationsquote**“ steht in keiner M07-Kursstelle – Kurs 7.7 nennt dieselbe Formel **Kostenerreichungsgrad** und warnt vor der Verwechslung mit der Kostenabweichung → Begriff angleichen (Fehlerklasse-Scan: 012, 313, 314, 921, 922; Lehrtext nur `02_…md` 1×) – Entscheid: Pool auf „Kostenerreichungsgrad“ ziehen oder Synonym im Kurs 7.7 nennen |
| M07-013 | 3 | 2 | – | – | B | T1-07.06 Mängelarten | sauber |
| M07-014 | 3 | 0 | – | – | Ä | T1-07.03 Onsite/Remote | **Mehrdeutig:** Distraktor „Hybrid – Remote, dann Onsite“ ist nach Kurs 7.3 („Hybrid … Onsite nur bei Hardware-Austausch“) ebenfalls vertretbar (Ferndiagnose, dann Tausch vor Ort) → Option ersetzen (z. B. „Remote – Kunde tauscht nach Anleitung selbst“) |
| M07-015 | 3 | 0 | – | – | B | T1-07.01 Werk-/Dienstvertrag | „best-effort“ macht es eindeutig zum Dienstvertrag, Stufe 4 passt |
| M07-016 | 3 | 1 | – | – | Ä | T1-07.07 Lessons Learned | **Thema „Change Management“ falsch** – Inhalt ist 7.7 (Verweis stimmt) → Thema „Soll-Ist & Nachkalkulation“ (Entscheid: wirkt auf Gebiet A4→A5 und `test_freitext`-Trennschärfe, vorher messen). **Pflichtbegriff 2** „Nachfolgeaufträge/Kundenbindung/Kundenbeziehung“: eine kursgetreue Antwort (gut/schlecht/Maßnahmen, KVP – Kurs 7.7 „Nutzen“) trifft ihn nicht → Pflicht 2 auf „Wiederholung/Fehler vermeiden/KVP“, Kundenbindung in die Kür |
| M07-017 | 3 | 0 | – | – | B | T1-07.02 Zielbeziehungen | sauber |
| M07-018 | 2 | 0 | – | – | Ä | T1-07.01 Vertragsbestandteile | Lösung „biografische Angaben zur Leitung“ ist absurd → ohne Fachwissen lösbar, Stufe 3 überhöht; plausibleren Nicht-Bestandteil wählen (z. B. „Organigramm des Auftragnehmers“) oder Stufe 1 |
| M07-019 | 3 | 0 | – | – | B | T1-07.03 Onsite/Remote | sauber, deckt sich mit 014 |
| M07-020 | 3 | 0 | – | – | B | T1-07.07 Nachfolgeaufträge | Abgrenzung Gewährleistung sauber |
| M07-021 | 3 | 1 | – | – | B | T1-07.07 Soll-Ist | sauber |
| M07-022 | 3 | 1 | – | – | B | T1-07.07 Abweichungsanalyse | sauber |
| M07-023 | 3 | 0 | – | – | B | T1-07.01 Vertragsstörungen | Annahmeverzug (Gefahrübergang), 30-Tage-Regel Zahlungsverzug richtig, sauber |
| M07-024 | 3 | 0 | – | – | B | T1-07.01 Rangfolge Mängelrechte | wie Kurs 7.1, sauber |
| M07-025 | 3 | 0 | – | – | B | T1-07.06 Einweisung | sauber |
| M07-026 | 3 | 1 | – | – | B | T1-07.06 Abschlussdokumente | vier Dokumente wie Kurs-Tabelle 7.6, sauber |
| M07-027 | 3 | 0 | – | – | B | T1-07.06 Einweisung | sauber |
| M07-028 | 3 | 1 | – | – | B | T1-07.06 Übergabeprotokoll | sauber |
| M07-029 | 3 | 0 | – | – | B | T1-07.06 Rückfragen | sauber |
| M07-030 | 3 | 0 | – | – | B | T1-07.06 Anwenderdokumentation | sauber |
| M07-031 | 3 | 0 | – | – | B | T1-07.06 Einweisung planen | fünf Schritte wie Kurs, sauber |
| M07-032 | 3 | 0 | – | – | B | T1-07.06 Multiplikatoren | sauber |
| M07-033 | 3 | 0 | – | – | B | T1-07.06 Fernwartung | sauber |
| M07-034 | 3 | 0 | – | – | B | T1-07.06 Erfolgskontrolle | sauber |
| M07-035 | 3 | 0 | – | – | B | T1-07.06 Zugangsdaten | sauber |
| M07-036 | 3 | 0 | – | – | B | T1-07.06 Rückfragen | sauber |
| M07-037 | 3 | 0 | – | – | B | T1-07.06 Schulungsunterlage | sauber |
| M07-038 | 3 | 1 | – | – | B | T1-07.06 Abgrenzung Gewährleistung | sauber |
| M07-039 | 3 | 2 | – | – | Ä | T1-07.06 Abnahme unter Vorbehalt | Distraktorerklärung 3 „die Ansprüche daraus gehen verloren“ zu pauschal: § 640 Abs. 3 BGB nimmt Nacherfüllung, Rücktritt, Minderung – Schadensersatz bleibt (Kurs 7.6: „wesentliche Mängelrechte“) → „die Rechte auf Nacherfüllung, Minderung und Rücktritt“ |
| M07-040 | 3 | 2 | – | – | B | T1-07.06 Abnahmeformen | sauber |
| M07-041 | 3 | 1 | – | – | B | T1-07.05 Widerstand | sauber |
| M07-042 | 3 | 1 | – | – | B | T1-07.05 Systemeinführung | sauber |
| M07-043 | 3 | 2 | – | – | B | T1-07.06 Mängelarten | Abgrenzung Änderungswunsch gut, sauber |
| M07-044 | 3 | 0 | – | – | B | T1-07.05 Blended Learning | Stufe 4 passt, Pflichtbegriffe kursnah |
| M07-045 | 3 | 0 | – | – | B | T1-07.05 Roadmap | sauber |
| M07-046 | 3 | 0 | – | – | B | T1-07.01 Leasing | Finanzierungsleasing wie Kurs 7.1, sauber |
| M07-050 | 3 | 2 | – | – | B | T1-07.06 Abnahmeformen | fünf Fälle, Beweislastumkehr richtig, sauber |
| M07-051 | 3 | 0 | – | – | B | T1-07.06 Nachschulung | deckt Kurs-Abgrenzung „Fehlertyp bestimmen“, sauber |
| M07-052 | 3 | 0 | – | – | B | T1-07.01 Vertragsarten | Kauf = Erfolg ja / § 437 nur Kauf in der Erklärung begründet, sauber |
| M07-053 | 3 | 2 | – | – | B | T1-07.01 Rangfolge Mängelrechte | sauber |
| M07-101 | 3 | 2 | – | – | Ä | T1-07.01 SLA | 3 h 36 min nachgerechnet (720 × 0,005), Distraktoren 7,2/1,8/≈5 h richtig. **Fehlerklasse 1:** Merke „kann der Kunde Schadensersatz oder Service-Credits verlangen“ ohne vereinbarte Pönale → „sofern eine Pönale vereinbart ist“ |
| M07-102 | 3 | 2 | – | – | Ä | T1-07.01 SLA | 43,2 min nachgerechnet. **Bestand widerspricht sich:** „nur für kritische Systeme wie Banken … üblich“ gegen Kurs 7.1 (99,9 % als Regelbeispiel fürs Netzwerk) → Satz streichen oder „hoher Wert, verlangt Redundanz“ |
| M07-103 | 3 | 0 | – | – | B | T1-07.01 Konventionalstrafe | 7.500 → Deckel 5.000 nachgerechnet, sauber |
| M07-104 | 3 | 0 | – | – | B | T1-07.01 Konventionalstrafe | 480 €, Deckel 1.000 €, Schwelle 17 Werktage nachgerechnet, sauber |
| M07-105 | 3 | 1 | – | – | Ä | T1-07.01 Gewährleistung/Garantie | **Neue Fehlerklasse 6:** „Gewährleistung ist ZWINGEND / zwingendes Recht“ – zwischen Unternehmen vertraglich abdingbar bzw. verkürzbar; Kurs 7.1 sagt „gesetzlich, gilt automatisch“ → so formulieren |
| M07-106 | 3 | 1 | – | – | Ä | T1-07.01 Rechtsquellen | Fehlerklasse 6 („Gesetzlich – zwingend“, Merke „Mindest-Gewährleistung muss man akzeptieren“); **erklaerungKurz widerspricht der eigenen Zuordnung** („Garantie … VEREINBART“, Paar sagt „Freiwillig“) → Kurz-Erklärung angleichen |
| M07-107 | 3 | 2 | – | – | B | T1-07.06 Vorbehalt | § 640 Abs. 3 BGB richtig wiedergegeben, sauber |
| M07-108 | 3 | 2 | – | – | B | T1-07.04 Einliniensystem | sauber |
| M07-109 | 3 | 2 | – | – | B | T1-07.04 Stabsstelle | CISO als Stab wie Kurs, sauber |
| M07-110 | 3 | 0 | – | – | B | T1-07.04 Vollmachten | sauber |
| M07-111 | 3 | 0 | – | – | B | T1-07.02 Zielbeziehungen | Leistung vs. Energie als konkurrierend vertretbar, Erklärung nennt Ausweg, sauber |
| M07-112 | 3 | 1 | – | – | B | T1-07.05 Multiplikator | sauber |
| M07-113 | 3 | 2 | – | – | B | T1-07.07 Wartungsvertrag | Kurs 7.7 „Wartungsverträge“, sauber („Verfügbarkeits-Garantie“ ist Umgangssprache, kein Garantie-Fehler) |
| M07-114 | 3 | 0 | – | – | Ä | T1-07.07 Cross-Selling | Inhalt wie Kurs 7.7. Tippfehler Distraktorerklärung 1 „anderesThema“ |
| M07-115 | 3 | 1 | – | – | Ä | T1-07.07 Soll-Ist | 7/6 = +16,7 %, 48/50 = 96 %, −4 % nachgerechnet. erklaerungLang „weil der Kunde nicht erreichbar war“ gegen Fragetext „verspätete Anforderungen des Kunden“ → angleichen |
| M07-116 | 3 | 0 | – | – | Ä | T1-07.02 Leitbild | **Neue Fehlerklasse 8:** Lösung „Vision, Werte, …“ und Erklärung „Vision: Wo wollen wir in 10 Jahren stehen?“ als Teil des Leitbilds – Kurs 7.2 trennt Mission/Vision/Leitbild ausdrücklich („oft vermischt“) → Option auf „Werte, Grundsätze, Kundenversprechen, messbare Ziele“ |
| M07-117 | 3 | 2 | – | – | Ä | T1-07.04 Einliniensystem | Bild gerendert (Browser): GF → IT/Vertrieb/Buchhaltung → Admin/Support/Netzwerk, eindeutig Einlinie. erklaerungKurz/-Lang nennen „→ Mitarbeiter“ / „unter den drei Teams stehen die einzelnen Mitarbeiter“ – im Bild nicht vorhanden → streichen |
| M07-118 | 3 | 0 | – | – | Ä | T1-07.01 Verzug | 4 × 500 = 2.000 €, Deckel 5 % = 4.000 € nachgerechnet. Lösung „Rücktritt wegen Verzug“ ohne Nachfrist, Erklärung nennt aber „Nacherfüllung mit Fristsetzung“ – **Nacherfüllung ist ein Mängelrecht, beim Verzug heißt es Nachfrist zur Leistung**; „Kündigung ist rechtlich ein Rücktritt“ zu pauschal → Option „Rücktritt nach erfolgloser Nachfrist“, Begriff korrigieren |
| M07-200 | 3 | 0 | – | – | B | T1-07.03 Kundenvorgaben | vier Vorgaben wie Kurs 7.3, sauber |
| M07-201 | 3 | 2 | – | – | B | T1-07.06 konkludente Abnahme | § 377 HGB richtig abgegrenzt, sauber |
| M07-202 | 3 | 2 | – | – | Ä | T1-07.06 Abnahmefolgen | Lücken richtig. **Fehlerklasse 7:** Fragetext „verliert er insoweit seine Mängelrechte“, erklaerungKurz „gehen diese Mängelrechte verloren“ – Schadensersatz bleibt → „Nacherfüllung, Minderung und Rücktritt“ |
| M07-203 | 3 | 1 | – | – | B | T1-07.05 Einführungsphasen | Reihenfolge wie Kurs-Praxisbeispiel 7.5, sauber (nicht mit dem ITIL-Changeprozess verwechseln – Verweistext „Change-Management-Phasen“ unscharf, kein Fehler) |
| M07-204 | 3 | 0 | – | – | Ä | T1-07.05 Personentypen | **Neue Fehlerklasse 9:** Paar „Promotor (Unterstützer)“ – Kurs 7.5 führt Promotoren und Unterstützer als zwei Typen (fünf statt vier); Extra „gleichgültig, durch Information aktivieren“ liegt nah am Unterstützer. erklaerungLang ordnet 15/35/35/15 % der **Diffusionstheorie nach Rogers** zu – Rogers hat 2,5/13,5/34/34/16 % und andere Kategorien (Quelle erfunden) → Absatz streichen, Label „Promotor“; Grammatik „mahnt zur Bedacht“ |
| M07-205 | 3 | 0 | – | – | B | T1-07.07 Up-/Cross-Selling | sauber |
| M07-206 | 3 | 0 | – | – | B | T1-07.01/07.06 Vertragsstörungen | Extra = Lieferverzug, sauber |
| M07-207 | 3 | 1 | – | – | Ä | T1-07.06 Minderlieferung | Einordnung richtig. erklaerungLang „Rechnung nur nach den Regeln der Minderung kürzen“ – laut Fragetext sind nur 80 Lizenzen berechnet, es gibt nichts zu kürzen → Satz streichen |
| M07-208 | 3 | 1 | – | – | B | T1-07.06 Falschlieferung | sauber |
| M07-209 | 3 | 1 | – | – | B | T1-07.06 Schlechtleistung | wie Kurs-Beispiel, sauber |
| M07-210 | 3 | 1 | – | – | B | T1-07.01 Rechte | Rangfolge in der Erklärung, sauber |
| M07-211 | 3 | 0 | – | – | B | T1-07.01 Lieferverzug | sauber |
| M07-212 | 3 | 0 | – | – | B | T1-07.01 Zahlungsverzug | sauber |
| M07-213 | 3 | 0 | – | – | B | T1-07.06 Nicht-Leistung | sauber |
| M07-214 | 3 | 1 | – | – | B | T1-07.06 Mängelarten | sauber |
| M07-215 | 3 | 1 | – | – | B | T1-07.06 Falschlieferung | Pflichtbegriffe kursnah, sauber |
| M07-216 | 3 | 0 | – | – | B | T1-07.03 Kundenvorgaben | RZ-Standort = technische Voraussetzung wie Kurs 7.3, sauber |
| M07-217 | 3 | 2 | – | – | Ä | T1-07.06 Abnahme | **Fehlerklasse 7:** Aussage 4 (wahr) „verliert dafür seine Mängelrechte“ – Erklärung sagt richtig „Nacherfüllung, Minderung und Rücktritt“ → Aussage angleichen |
| M07-218 | 3 | 1 | – | – | B | T1-07.06 Dokumente | sauber |
| M07-219 | 3 | 2 | – | – | B | T1-07.06 Abnahmeformen | Kreuztabelle eindeutig, sauber |
| M07-220 | 3 | 2 | – | – | B | T1-07.06 Abnahmeprotokoll | Erklärung präzise (§ 640 Abs. 3), sauber |
| M07-221 | 3 | 0 | – | – | B | T1-07.06 Einweisung | sauber |
| M07-222 | 3 | 0 | – | – | Ä | T1-07.05 Personentypen | Lösung richtig. **Fehlerklasse 9:** „Der Katalog verlangt, die **vier** Typen …“ – Katalog Z. ~1005 nennt Ursachen, keine Typen; Kurs 7.5 hat fünf → Satz neu fassen; Grammatik „mahnt zur Bedacht“ (feedback1, Erklärung) |
| M07-223 | 3 | 2 | – | – | Ä | T1-07.06 Vorbehalt | **Fehlerklasse 7:** Schritt-2-Lösung „verliert … ihre Mängelrechte“ – Erklärung präzise → Option angleichen |
| M07-224 | 3 | 2 | – | – | B | T1-07.06 Abnahmeformen | sauber |
| M07-225 | 3 | 1 | – | – | B | T1-07.05 Kompetenzverlust | sauber |
| M07-226 | 3 | 1 | – | – | B | T1-07.05 Widerstandsursachen | Paare wie Kurs 7.5, sauber |
| M07-227 | 3 | 1 | – | – | B | T1-07.05 Widerstandsursachen | sauber |
| M07-228 | 3 | 0 | – | – | B | T1-07.05 Motivierte Herangehensweise | sauber |
| M07-229 | 3 | 0 | – | – | B | T1-07.05 Motivierte Herangehensweise | sauber |
| M07-301 | 3 | 0 | – | – | Ä | T1-07.01 Kauf/Lizenz | **Fehlerklasse 5 (mehrdeutig):** „20 lizenzierte Kopien“ + „Eigentum geht über“ – nach Kurs 7.1 ist Software-Überlassung ein Lizenzvertrag (Eigentum bleibt beim Lizenzgeber); Lösung „Kauf“ nur durch die künstliche Eigentumsangabe → Fall als „Standardsoftware auf Dauer gegen Einmalzahlung (wie Kauf behandelt)“ fassen oder Hardware-Kauf |
| M07-302 | 3 | 2 | – | – | Ä | T1-07.01 Servicevertrag/SLA | **Fehlerklasse 1 bestätigt:** Merke „Fällt die Verfügbarkeit unter 99,5 %, hat der Kunde Anspruch auf Kompensation“ ohne vereinbarte Pönale → „sofern eine Pönale vereinbart ist“; erklaerungLang „Garantie: SLA“ gegen Kurs-Begriff Garantie (freiwillige Herstellerzusage) → „Zusage“ |
| M07-303 | 3 | 1 | – | – | Ä | T1-07.06 Falschlieferung | Einordnung vertretbar (anderes Produkt). Merke „schwerwiegender als Schlechtleistung“ – Rechtsfolgen gleich (Nacherfüllung zuerst, Kurs 7.1) → streichen; „zurückweisen und … Rücktritt verlangen“ ohne Nachfrist gegen Rangfolge Kurs 7.1 → „nach erfolgloser Nachfrist“; „Klienten-PCs“ → „Client-PCs“ |
| M07-304 | 3 | 2 | – | – | Ä | T1-07.01 Mängelrechte | Lücken richtig. Tippfehler im Verweis „Mängelansprücheen“ |
| M07-305 | 3 | 2 | – | – | B | T1-07.06 konkludente Abnahme | sauber |
| M07-306 | 3 | 2 | – | – | Ä | T1-07.06 Abnahmefolgen | **Fehlerklasse 7:** Paar 5 „Die Rechte daraus gehen verloren“ und erklaerungLang „verliert die Rechte daraus“ – Schadensersatz bleibt → „Nacherfüllung, Minderung und Rücktritt“ |
| M07-307 | 3 | 2 | – | – | Ä | T1-07.06 Gefahrenübergang | **Neue Fehlerklasse 11 (falsche Paragrafenangabe):** „AUTOMATISCH mit der Abnahme verbunden (§ 640 BGB)“ und Verweis „(§ 640 BGB)“ – den Gefahrübergang beim Werkvertrag regelt **§ 644 BGB**. Musterlösung „hat er es zu verschulden, wenn … Wasserschaden …, muss er einen neuen beschaffen“ vermischt Gefahrtragung (zufälliger Untergang, ohne Verschulden) mit Haftung → „geht das Werk vor der Abnahme ohne Verschulden unter, muss er neu leisten“ |
| M07-308 | 3 | 2 | – | – | Ä | T1-07.01 SLA | 744 h × 1 % = 7,44 h, Distraktoren 14,88/3,72/1,86 nachgerechnet. Fehlerklasse 1 schwach: Fragetext setzt Service-Credits als vereinbart voraus → „ohne dass die vereinbarten Service-Credits fällig werden“ |
| M07-309 | 3 | 2 | – | – | Ä | T1-07.01 SLA | **Fehlerklasse 5:** Zahlenlücken „Reaktionszeit ___ Stunden“ (2/1/8/24) und „Lösungszeit ___ Stunden“ (24/72/4/1) – jeder Wert kann vertraglich vereinbart sein, eindeutig sind nur die Lücken 3/4 (kürzer/länger). **Fehlerklasse 4:** erklaerungLang „4 Stunden für Critical und 24 Stunden für Standard“ gegen Kurs 7.1 (4 h = Standard-Tickets) → Zahlenlücken streichen oder als Kursbeispiel kennzeichnen |
| M07-310 | 3 | 2 | – | – | Ä | T1-07.01 Service-Credits/Pönale | **Fehlerklasse 1 bestätigt:** Merke „Zusätzlich kann Schadensersatz geltend gemacht werden“ pauschal – hängt vom Vertrag ab (Credits oft als abschließende Regelung); „automatisch fällig“ nur, weil vereinbart (Kurs 7.1: Pönale muss ausdrücklich vereinbart sein) → beides so formulieren. 10 % von 5.000 € = 500 € stimmt |
| M07-311 | 3 | 2 | – | – | B | T1-07.04 Mehrlinie | Abgrenzung Matrix gut, sauber |
| M07-312 | 3 | 2 | – | – | B | T1-07.04 Organisationsformen | Sparten stehen nicht in Kurs 7.4 (AP2 WiSo Z. 2706 ff.), Rest sauber |
| M07-313 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | 63.000/60.000 = 105 % nachgerechnet. **Fehlerklasse 2 bestätigt:** „Nachkalkulationsquote“ (Frage, Verweis) → Kostenerreichungsgrad (Kurs 7.7) |
| M07-314 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | 34.000 − 6.000 + 2.000 = 30.000, 75 % nachgerechnet. **Fehlerklasse 2** wie 313. Sachlich schief: „Kosteneinsparungen“ von den Ist-Kosten einer Zwischenabrechnung abziehen – Einsparungen stecken normalerweise schon im Ist → Fall eindeutig fassen (z. B. „noch nicht angefallene Restarbeiten von 6.000 € entfallen durch Automatisierung“) |
| M07-401 | 3 | 1 | – | – | B | T1-07.01 Vertragsbestandteile | sauber |
| M07-402 | 3 | 2 | – | – | B | T1-07.04 Vollmachten | § 49 II / § 54 II HGB richtig wiedergegeben, sauber |
| M07-403 | 3 | 2 | – | – | B | T1-07.04 Prokura | § 49 Abs. 2 HGB, schwebend unwirksam/Genehmigung richtig, sauber |
| M07-404 | 3 | 1 | – | – | Ä | T1-07.04 Artvollmacht | Begriff richtig. Fall unstimmig: „Gerolzhofener **Bürobedarf** GmbH“ bestellt **Rohstahl** → Branche oder Ware angleichen |
| M07-405 | 3 | 2 | – | – | Ä | T1-07.04 Handlungsvollmacht | § 54 II HGB richtig. **Bestand widerspricht sich:** Schritt-2-Lösung „**Nur** mit einer ausdrücklichen besonderen Befugnis“ – M07-403 sagt selbst, die nachträgliche Genehmigung macht das Geschäft wirksam (§ 177 BGB) → „mit besonderer Befugnis oder nachträglicher ausdrücklicher Genehmigung“ |
| M07-406 | 2 | 2 | – | – | B | T1-07.04 Prokura | § 15 Abs. 1, § 53 HGB richtig, sauber; Tiefe eher AP2 |
| M07-407 | 3 | 2 | – | – | B | T1-07.04 Vollmachten | Erwerb vs. Veräußerung sauber getrennt |
| M07-408 | 3 | 2 | – | – | B | T1-07.04 Zeichnung ppa. | wie Kurs 7.4, sauber |
| M07-409 | 3 | 2 | – | – | Ä | T1-07.04 Artvollmacht | Inhalt richtig (§ 54 Abs. 3 HGB). **Pflichtbegriff 3** sind ganze Sätze („Inhaber beziehungsweise bei der GmbH der Geschäftsführer“, „durch einen selbst Bevollmächtigten“) – eine richtige Antwort „der Geschäftsführer“ trifft sie nicht → auf Inhaber / Geschäftsführer / Bevollmächtigt kürzen |
| M07-410 | 3 | 2 | – | – | B | T1-07.04 Stabsstelle | Bild gerendert (Browser): Stab gestrichelt rechts neben GF; Zone Recht & Controlling (500/20) deckt sich mit dem Rechteck, sauber |
| M07-411 | 3 | 2 | – | – | B | T1-07.04 Mehrlinie | Bild gerendert: M. hat zwei einlaufende Linien, K. eine; Zonen = Rechtecke, sauber |
| M07-412 | 3 | 2 | – | – | B | T1-07.04 Leitungssysteme | Kreuztabelle eindeutig, sauber |
| M07-413 | 3 | 1 | – | – | B | T1-07.04 Organigramm | Aufsichtsrat GmbH (§ 52 GmbHG, DrittelbG ab 500) richtig, sauber |
| M07-414 | 3 | 2 | – | – | B | T1-07.04 Mehrlinie | sauber |
| M07-415 | 3 | 2 | – | – | B | T1-07.04 Aufbau/Ablauf | sauber |
| M07-416 | 3 | 2 | – | – | B | T1-07.04 Aufbau/Ablauf | sauber |
| M07-417 | 3 | 1 | – | – | B | T1-07.04 Hebel Aufbauorganisation | wie Kurs 7.4 „Vertretungsregeln“, sauber |
| M07-418 | 3 | 2 | – | – | B | T1-07.04 Aufbau/Ablauf | Lücke 2 akzeptiert auch „Stellenplan“ (keine Grafik) – vertretbar, sauber |
| M07-441 | 3 | 2 | – | – | Ä | T1-07.06 Abnahmeprozess | **Bestand widerspricht sich selbst:** Schritt 5 „Gefahrenübergang“ kommt NACH der Nachbesserung, die eigene Erklärung sagt „Bei Unterschrift gehen die Gefahren über“ (Schritt 3); „gehen … Verjährungsfrist … auf Auftraggeber über“ ist sinnlos → Schritt 5 ersetzen (z. B. „Nachprüfung und Abnahme der Nachbesserung“) |
| M07-442 | 3 | 1 | – | – | B | T1-07.05 Change-Prozess | fünf Phasen wie Kurs 7.5, sauber |
| M07-461 | 3 | 2 | – | – | Ä | T1-07.01 SLA | Lücken eindeutig. **Verweisziel ohne Begriff:** RTO/RPO stehen nicht in Kurs 7.1 → Verweis auf die Kursstelle mit RTO/RPO (vorher grep über die Kursdateien) oder Kurs 7.1 ergänzen |
| M07-488 | 3 | 1 | – | – | Ä | T1-07.04 Organigramm | Bild gerendert: GF → Vertriebsleiter → Innendienst/Außendienst → …, Lösung eindeutig. distraktorErklaerung zu Option „Buchhalter“ spricht von „Auftragsbearbeitung“ (passt nicht, Buchhalter fehlt im Bild); Satzbau Fragetext → angleichen |
| M07-536 | 3 | 2 | – | – | B | T1-07.01 SLA-Rechnung | Formeln nachgerechnet (8.760 h × Ausfall %), sauber |
| M07-537 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | Rechnung richtig (ist ≥ 65 > soll ≤ 60). erklaerungKurz „Überschreitungen werden **oft** mit Zuschlag (1,5×) berechnet“ – unbelegte Verallgemeinerung; Abrechnung an den Kunden ≠ Nachkalkulation (Kurs 7.7: interner Ist-Soll-Vergleich) → Begriffe trennen; Tippfehler „Istunden“ |
| M07-543 | 3 | 2 | – | – | B | T1-07.01 SLA-Rechnung | 43.200 min × Ausfall % nachgerechnet, sauber |
| M07-601 | 3 | 0 | – | – | Ä | T1-07.03 Onsite/Remote | Inhalt richtig. distraktorErklaerungen 2/3 „Ohne ‚immer‘ gleich formuliert; bleibt falsch …“ sind Bearbeitungsnotizen, keine Erklärungen → neu schreiben; Firmenname „Uetersen Bueroservice“ (ue statt ü, ohne Rechtsform) prüfen |
| M07-602 | 3 | 0 | – | – | Ä | T1-07.07 Nachfolgeaufträge | **Fehlerklasse 5 (mehrdeutig):** „Nachfolgeauftrag = wiederkehrende Wartung, Betrieb, Support“ vs. „Wartungsvertrag = Leistungspaket mit SLA“ – Kurs 7.7 führt Wartungsverträge als eine Form von Nachfolgeaufträgen → Paar „Nachfolgeauftrag“ ersetzen (z. B. „Upgrades und Erweiterungen“) |
| M07-603 | 3 | 2 | – | – | B | T1-07.01 Wartungsvertrag | Lücken eindeutig, sauber |
| M07-604 | 3 | 2 | – | – | Ä | T1-07.07 Wartungsvertrag | 50 × 40–60 = 2.000–3.000 €/Monat, × 60 Monate = 120.000–180.000 € nachgerechnet. **Pflichtbegriff 4** „präventive Wartung/quartalsweise“: eine kursgetreue Antwort (Kurs 7.7: „24/7-Monitoring und Notfall-Support“) trifft ihn nicht → in die Kür, „Monitoring“ in Pflicht 1 oder 2 aufnehmen. Thema „Onsite/Remote & Nachfolgeaufträge“ – Onsite/Remote kommt nicht vor (wie 016) → „Soll-Ist & Nachkalkulation“/Nachfolgeaufträge |
| M07-605 | 3 | 0 | – | – | Ä | T1-07.02 Zielbeziehungen | **Fehlerklasse 5 (mehrdeutig):** Fragetext nennt nur „Gewinn +15 %“, die Lösung setzt „höhere Produktion“ voraus; erklaerungLang selbst: „konkurrierend, WENN Wachstum durch höhere Produktion“ – damit ist Option 4 („ohne Detailinformationen nicht bestimmbar“) vertretbar → Fragetext ergänzen („Gewinnsteigerung über höhere Produktionsmenge“) oder Option 4 ersetzen; Distraktorerklärung 4 („lässt sich oft analysieren“) dann neu |
| M07-606 | 3 | 0 | – | – | B | T1-07.02 Vision/Mission/Leitbild | trennt Vision, Mission, Leitbild (Werte) wie Kurs 7.2 – Nachscan-Treffer der Klasse 8 ist ein Fehlalarm (nur Aufzählung „Vision, Mission, Leitbild“, jede Ebene eigenes Paar); Ziel-Beispiel „100 % Mitarbeiter-Zufriedenheit“ unrealistisch, kein Fehler; sauber |
| M07-607 | 3 | 0 | – | – | B | T1-07.02 3-Säulen-Modell | Lücken 1/2/3 = ökonomisch/ökologisch/sozial durch Klammerbeispiele eindeutig, wie Kurs-Merksatz 7.2; „Gesellschaftliches“ klein schreiben (Kleinigkeit), sauber |
| M07-608 | 3 | 0 | – | – | Ä | T1-07.02 Leitbild | **Fehlerklasse 8 bestätigt:** Fragetext „Leitbild, das Vision, Mission … integriert“ und Musterlösung „Leitbild: ‚… (Mission) … (Leitbild) … (Vision)‘“ machen Vision/Mission zu Teilen des Leitbilds – Kurs 7.2 trennt die drei Ebenen → „Formulieren Sie Mission, Vision und Leitbild …“. ebenso erklaerungKurz „Leitbild verbindet Mission, Vision …“ und erklaerungLang „Ein gutes Leitbild ist kohärent: Mission konkret, Vision inspirierend“ → als drei Ebenen formulieren. erklaerungLang „hier ökologisch (CO2)“ – Musterlösung nennt Energie/Wasser, kein CO2 → angleichen |
| M07-700 | 3 | 2 | – | – | Ä | T1-07.06 Abnahme | Lösung 0/1/2 richtig. **Veraltetes Zitat:** erklaerungLang „Warum ‚Ein Abnahmeprotokoll ist rechtlich bedeutungslos und …‘ nicht stimmt“ – diese Option gibt es nicht mehr (Option 6: „ersetzt den Werkvertrag und regelt allein die Vergütung“) → Absatz an Option 6 anpassen |
| M07-701 | 3 | 2 | – | – | B | T1-07.04 Organigramm | SVG an den Koordinaten nachgemessen (nicht gerendert): 1 oben (GL), 2 seitlich gestrichelt (Stab, 2× stroke-dasharray), 3 links unter der Querlinie neben „Abt. Fertigung“, 4 unter 3 – eindeutig; Distraktoren Externer Dienstleister/Kunde gut; sauber |
| M07-702 | 3 | 0 | – | – | B | T1-07.01 Mängelrüge § 377 HGB | Reihenfolge prüfen → rügen → Nacherfüllung → Frist → Rücktritt/Minderung/SE wie Kurs 7.1; Schritte 3/4 fallen praktisch zusammen (Nacherfüllung „unter Fristsetzung“), Reihenfolge trotzdem eindeutig; sauber |
| M07-703 | 3 | 2 | – | – | Ä | T1-07.01 SLA | Lösung 0/1/3/4 richtig, Pönale als vereinbarter SLA-Inhalt (Fehlerklasse 1 nicht). **Veraltetes Zitat:** erklaerungLang „Private Kontaktdaten von Mitarbeitern haben dort ebenfalls nichts zu suchen“ – keine solche Option (Option 6: Server übereignen) → Satz auf Eigentumsübergang umschreiben |
| M07-704 | 3 | 0 | – | – | B | T1-07.02 Leitbild/Ziele | sauber |
| M07-705 | 3 | 1 | – | – | B | T1-07.01 Mängelrechte Werkvertrag | Vorrang Nacherfüllung, Kosten beim Auftragnehmer (§ 635 Abs. 2 BGB) richtig, sauber |
| M07-706 | 3 | 2 | – | – | B | T1-07.04 Aufbauorganisation/Vollmachten | sauber |
| M07-707 | 3 | 2 | – | – | B | T1-07.04 Matrixorganisation | sauber |
| M07-708 | 3 | 2 | – | – | B | T1-07.04 Matrixorganisation | sauber |
| M07-709 | 3 | 2 | – | – | B | T1-07.04 Mehrlinie/Matrix | Frage richtig (Literatur: Mehrlinie = mehrere Fachvorgesetzte derselben Dimension, Matrix = Funktion × Projekt). **Kurs widerspricht:** 7.4 Mehrliniensystem „Merkmal: … (z. B. Fachverantwortlicher und Projektleiter)“ und Selbsttest 1 „Mehrlinien oder Matrix“ – nach Kurs wäre Distraktor „Mehrlinie“ vertretbar → **Kurs 7.4 angleichen**, nicht die Frage (neue Fehlerklasse 12; Nummer 11 ist in der Leitung schon § 640/644) |
| M07-710 | 2 | 0 | – | – | B | T1-07.04 Prokura | §§ 48 Abs. 1, 52, 53 HGB richtig (deklaratorisch), sauber; Erteilung/Übertragbarkeit geht über Kurs 7.4 hinaus |
| M07-711 | 2 | 0 | – | – | B | T1-07.04 Prokura Umfang | § 49 Abs. 2 HGB wie Kurs 7.4 („Grundstücksveräußerung nur mit besonderer Befugnis“), schwebende Unwirksamkeit richtig, sauber |
| M07-712 | 2 | 0 | – | – | B | T1-07.04 Prokura | sauber; Übertragbarkeit/deklaratorische Eintragung nicht im Kurs 7.4 |
| M07-713 | 2 | 0 | – | – | B | T1-07.04 Handlungsvollmacht | § 54 Abs. 1 HGB richtig; „Spezialvollmacht“ = Kurs „Einzelvollmacht“ (Synonym), sauber |
| M07-714 | 1 | 0 | – | – | B | T1-07.04 Handlungsvollmacht | vier Ausnahmen § 54 Abs. 2 HGB richtig; Detailwissen, das Kurs 7.4 nicht nennt → E1 1 |
| M07-715 | 3 | 0 | – | – | B | T1-07.04 Prokura/Handlungsvollmacht | Abgrenzung Umfang/Eintragung/Zeichnung (ppa./i. V.) wie Kurs 7.4, sauber |
| M07-716 | 3 | 0 | – | – | B | T1-07.01 Mietvertrag | § 535 BGB, Leasing-Abgrenzung wie Kurs 7.1, sauber |
| M07-717 | 3 | 0 | – | – | B | T1-07.01 Mietvertrag | Erhaltungspflicht des Vermieters wie Kurs 7.1, sauber |
| M07-718 | 3 | 0 | – | – | B | T1-07.01 Miete/Mietkauf/Leasing | sauber („KaufOPTION“ Schreibweise, Kleinigkeit) |
| M07-750 | 3 | 2 | – | – | B | T1-07.01 SLA-Gestaltung | 99 % Jahr = 87,6 h ≈ 3,65 Tage nachgerechnet; Service Credits als vereinbarte Klausel (Fehlerklasse 1 nicht); erklaerungLang ohne Aufzählungspunkte (Form), sauber |
| M07-760 | 3 | 1 | – | – | B | T1-07.07 Soll-Ist | Formeln istk−sollk und s1/sollk×100 = Kostenabweichung wie Kurs 7.7; negative Werte möglich und im Merke erklärt, sauber |
| M07-770 | 3 | 2 | – | – | B | T1-07.01 Dienstvertrag + SLA | „ggf. Pönalen“ – Fehlerklasse 1 nicht, sauber |
| M07-771 | 3 | 2 | – | – | B | T1-07.01 Vertragsart + SLA | „können vertraglich vereinbart werden“ wie Kurs 7.1 (Pönale ersetzt die Vertragsart nicht), sauber |
| M07-921 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | 55.000 − 50.000 = 5.000, 55.000/50.000 = 110 % nachgerechnet. **Fehlerklasse 2 bestätigt:** „Nachkalkulationsquote“ in Fragetext, Zeile 4 und beiden Erklärungen → „Kostenerreichungsgrad“ (Kurs 7.7). „über 100 % = teurer als geplant“ – Fehlerklasse 3 nicht |
| M07-922 | 3 | 1 | – | – | Ä | T1-07.07 Nachkalkulation | 63.000 − 60.000 = 3.000, 63.000/60.000 = 105 % nachgerechnet. **Fehlerklasse 2 bestätigt** (Frage, Zeile 4, Erklärungen) → „Kostenerreichungsgrad“; „über 100 % = Budgetüberschreitung“ – Fehlerklasse 3 nicht |
| M07-930 | 3 | 2 | – | – | B | T1-07.01 SLA | 99,9 % = 8,76 h ≈ 8 h 46 min, 99,99 % = 52,6 min ≈ 53 min nachgerechnet, sauber |
| M07-931 | 3 | 0 | – | – | B | T1-07.01 Vertragsarten | Kreuztabelle eindeutig, sauber |
| M07-932 | 3 | 2 | – | – | B | T1-07.01 SLA | sauber (freitext: Lücken 2/3 ohne Plural-Varianten, Kleinigkeit) |
| M07-933 | 3 | 0 | – | – | Ä | T1-07.01 Mängelrüge | Rangfolge richtig. **Fachlich angreifbar:** „erkennbarer Transportschaden“ beim beidseitigen Handelskauf – beim Versendungskauf geht die Gefahr mit Übergabe an den Transporteur über (§ 447 BGB), dann ist der Transportschaden kein Mangel bei Gefahrübergang → Klammer streichen („3 Geräte sichtbar beschädigt geliefert“) oder „mit eigenem Fahrzeug geliefert“ |
| M07-940 | 3 | 1 | – | – | B | T1-07.07 Soll-Ist | 800/−200/0, Summen 11.000/11.600/600 nachgerechnet, sauber |
| M07-941 | 3 | 1 | – | – | B | T1-07.07 Abweichungsanalyse | 1.500 €, 1.500/20.000 = 7,5 % nachgerechnet; „Abweichungsquote“ = Kurs „Kostenabweichung“, Formel im Fragetext, sauber |
| M07-942 | 3 | 1 | – | – | B | T1-07.07 Nachkalkulation | 7.500 + 3.200 + 1.300 = 12.000, 15.000 − 12.000 = 3.000 nachgerechnet, sauber |
| M07-950 | 3 | 2 | – | – | Ä | T1-07.03 Ticketsystem | Zuordnung eindeutig (Quadranten 0–3 nachgeprüft). **Verweis zeigt ins Leere:** „Abschnitt 7.1 – … Ticket-Priorisierung (Auswirkung × Dringlichkeit)“ – M07 nennt die Prioritätsmatrix nicht (`grep -i Dringlichkeit 07_…md` 0 Treffer), sie steht in `01_…md` Z. 456–500 → Verweis auf Modul 01 (Incident-Priorität) |
| M07-960 | 3 | 0 | – | – | B | T1-07.01 Vertragsarten | SVG-Texte nachgemessen (1 § 631, 2 § 611, 3 § 433, nicht gerendert), Extra Mietvertrag, sauber |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (22 Fragen)

- **22 gelesen: 13 B, 9 Ä, 0 L.**
- **Fehlerklassen für Teil 2 und den poolweiten Nachscan** (gemessen mit `pool_laden.js` über `JSON.stringify` jeder Frage):
  1. SLA-Verletzung → „Anspruch auf Kompensation“ ohne vereinbarte Pönale: **M07-007, M07-302**.
  2. Begriff „Nachkalkulationsquote“ statt Kostenerreichungsgrad (Kurs 7.7): **M07-012, 313, 314, 921, 922**; Lehrtext `02_Kundenberatung_Kommunikation_Marketing.md` 1×.
  3. „über 100 % = Verlust“: nur **M07-010** (Regex `(über|>) ?100 ?%[^.]{0,40}Verlust`; zweite Schreibweise in Teil 2 mitlesen).
  4. SLA-Beispielwerte (4 h Standard vs. hohe Priorität) – Bestand prüfen, sobald Teil 2 die übrigen SLA-Fragen gelesen hat.
  5. Mehrdeutige „z. B. ___“-Zahlenlücken (006) und Hybrid-Distraktor (014) – Teil 2 auf gleiche Muster achten.

## Stand Teil 2a (01.12.2026, gmail, Opus – 40 Fragen, Index 22–61 = M07-023 … M07-112)

- **40 gelesen: 35 B, 5 Ä, 0 L** (039, 101, 102, 105, 106). Gesamt bisher **62 von 179: 50 B, 12 Ä, 0 L** (gezählt aus der Tabelle, `awk -F'|' '/^\| M07-/{c[$7]++}'`; die Zeile „Stand Teil 1“ nennt 13 B/9 Ä, die Tabelle hat dort **15 B/7 Ä** – maßgeblich ist die Tabelle).
- **Offen: Index 62–178 = M07-113 … M07-960, 117 Fragen** (Kontext-Schwelle; Ausgabe je 20 Fragen ≈ 40 KB).
- **Fehlerklassen, Nachscan (`pool_laden.js`, `JSON.stringify` je M07-Frage, 01.12.):**
  1. erweitert: SLA-Verletzung → Schadensersatz/Service-Credits/Kompensation ohne vereinbarte Pönale – Regex
     `(Ausfallzeit|SLA|Verfügbarkeit).{0,120}(Schadensersatz|Service-Credits|Kompensation)` trifft **007, 101, 302, 308, 310** (302/308/310 in Teil 2b lesen).
  3. **Der Kurs selbst trägt die Klasse:** `07_…md` Z. 1044 Merksatz „Nachkalkulation > 100 % = Geld verloren“ und Z. 1052
     Selbsttest „→ Verlust von 1.200 EUR“ gegen Z. 943 (> 100 % = unwirtschaftlicher als geplant). Vor dem Entscheid zu M07-010
     klären: bei Festpreis-Angebot sind Ist-Kosten über dem Angebotspreis tatsächlich Verlust – Kurs und Pool auf EINE Lesart ziehen.
  6. **neu:** „Gewährleistung zwingend“ (zwischen Unternehmen abdingbar/verkürzbar; Kurs: „gesetzlich, gilt automatisch“) –
     Regex `Gewährleistung.{0,80}zwingend|zwingend.{0,60}Gewährleistung|ZWINGEND` trifft **002, 105**; **106** nur über die
     zweite Schreibweise (Paar-Grenze im JSON) – beim Poolweit-Scan beide Schreibweisen fahren.
  7. **neu (Kandidat):** § 640 Abs. 3 BGB pauschal als „alle Ansprüche verloren“ (039) – Schadensersatz bleibt; Teil 2b mitlesen.

## Stand Teil 2b1 (01.12.2026, gmail, Opus – 40 Fragen, Index 62–101 = M07-113 … M07-304)

- **40 gelesen: 25 B, 15 Ä, 0 L.** Gesamt bisher **102 von 179: 75 B, 27 Ä, 0 L** (aus der Tabelle gezählt, `awk -F'|' '/^\| M07-/{c[$7]++}'`).
- **Offen: Index 102–178 = M07-305 … M07-960, 77 Fragen** (Hook-Schwelle Start+140k; Ausgabe 102–122 lag schon bereit, ungelesen).
- **Bildfrage M07-117 gerendert:** `tools/svg_bilder.py` braucht `cairosvg` (fehlt auf dem PC: `ModuleNotFoundError`). Ersatzweg: SVG per
  `pool_laden.js` in eine HTML-Datei im Scratchpad (mit `<meta charset="utf-8">`!), `python3 -m http.server` auf 127.0.0.1, im eingebauten Browser ansehen
  (`file://` zeigt nur eine statische Ansicht ohne Screenshot).
- **Fehlerklassen, neu oder bestätigt:**
  1. bestätigt an **302** (Merke „Anspruch auf Kompensation“); 308, 310 in Teil 2b2 lesen.
  7. bestätigt: § 640 Abs. 3 pauschal „Mängelrechte verloren“ in **202, 217, 223** (Erklärungen dort meist präzise – nur Fragetext/Option angleichen); 220 sauber.
  8. **neu:** Vision als Teil des Leitbilds (**116**) gegen Kurs 7.2 (Mission/Vision/Leitbild getrennt) – poolweit `Leitbild.{0,80}Vision|Vision.{0,80}Leitbild` scannen.
  9. **neu:** Personentypen „vier“ bzw. „Promotor (Unterstützer)“ gegen Kurs 7.5 (fünf Typen) und erfundene Rogers-Prozente (**204, 222**) – poolweit `Rogers|vier Typen|Promotor \(Unterst` scannen.
  10. **neu (Kandidat):** Verzug ↔ Mängelrecht vermischt („Nacherfüllung“ beim Verzug, Rücktritt ohne Nachfrist: **118, 303**) – Teil 2b2 mitlesen.

## Stand Teil 2b2-A + poolweiter Nachscan (01.12.2026, gmail, Opus)

- **Block A gelesen (Index 102–139, M07-305 … M07-603, 38 Fragen): 22 B, 16 Ä, 0 L.** Bilder 410, 411, 488 im Browser gerendert, Hotspot-Zonen gegen die Rechtecke geprüft.
  Gesamt **140 von 179: 97 B, 43 Ä, 0 L**. Block B (Index 140–178, M07-604 … M07-960) liest eine Nebensitzung nach `_to_delete/helfer/m07_rows_2b2_b.txt`.
- **Neu:** Fehlerklasse 11 – falsche Paragrafenangabe „Gefahrübergang § 640 BGB“ (richtig § 644 BGB): **307**. Bestand widerspricht sich: **405** („nur“ mit vorheriger Befugnis) gegen **403** (nachträgliche Genehmigung), **441** (Gefahrübergang als Schritt nach der Nachbesserung).
- **Poolweiter Nachscan** (`_to_delete/helfer/scan.js`, `pool_laden.js`, `JSON.stringify` je Frage, alle Module):
  1. SLA → Kompensation: 007, 101, 302, 308, 310, 603 (603 sauber: Credits dort ausdrücklich vereinbart).
  2. Nachkalkulationsquote: 012, 313, 314, 921, 922 – nur M07.
  3. > 100 % = Verlust: nur 010 (plus Kurs 7.7 Z. 1044/1052).
  6. Gewährleistung zwingend: 002, 105, 106; **M03-904** ist Fehlalarm (Thunderbolt „zwingend vor“).
  7. § 640 Abs. 3 pauschal: 202, 217, 223, 306; 107 und 220 sind Fehlalarme (präzise Formulierung).
  8. Vision im Leitbild: 116, 606, 608 (606/608 in Block B).
  9. Rogers/vier Typen: 204, 222.
  10. Verzug ↔ Nacherfüllung: 053, 118, 209, 213 – 053/209/213 sind Fehlalarme (Abgrenzung korrekt), echt nur 118 (+ 303 über „Rücktritt ohne Nachfrist“).
  11. Gefahr § 640: nur 307.
  - RTO/RPO steht nur in `06_IT-Sicherheit_und_Datenschutz.md` → Verweis von **461** dorthin oder Kurs 7.1 ergänzen.

## Stand Teil 2b2-B – alle 179 gelesen (01.12.2026)

- **Block B (Index 140–178, M07-604 … M07-960, 39 Fragen): 30 B, 9 Ä, 0 L**, gelesen in der Nebensitzung „M07 Befund Block B“; Zeilen unverändert übernommen, IDs gegen den Dump geprüft (39/39).
- **Gesamt: 179 von 179 gelesen – 127 B, 52 Ä, 0 L.** Neue Einzelbefunde aus B: veraltete Zitate auf entfernte Optionen (700, 703), § 447 BGB beim Transportschaden (933), Verweis 950 auf eine Prioritätsmatrix, die M07 nicht führt.

## Stand Umsetzung (01.12.2026, gmail, Opus – E088, BUILD_LOG 336, v2.14.4)

- **Alle 52 Ä umgesetzt** (Rohtext-Ersatz je Frageblock, 143 Eingriffe in `pool_m07.json` und `pool_m_szenario2.json`; Gegenprobe: jede andere
  Frage unverändert, `validate_schema` ok, `pool_query.js laengen M07` Tell 1 = M07-008 (Bestandsentscheid), überlang 0).
- **Abweichungen von der Zeile, bewusst:** 301 als Hardware-Kauf (20 Monitore, Distraktor „Mietvertrag“ statt „Softwaremiete“) – die Software-Lesart
  bliebe gegen Kurs 7.1 mehrdeutig · 309 die zwei Zahlenlücken gestrichen, Kursbeispiele (1 h / 4 h) stehen im Fragetext · 006 Zahlenlücken durch
  Begriffslücken ersetzt (Verfügbarkeit, Lösungszeit) · 604 Thema bleibt „Onsite/Remote & Nachfolgeaufträge“ (Wartungsvertrag = Nachfolgeauftrag,
  der Thementitel trägt ihn); nur 016 wechselt auf „Soll-Ist & Nachkalkulation“ (Gebiet A4 → A5, Block in `SORTIERUNG_PRUEFUNGSORDNUNG.md` neu) ·
  602 Paar „Nachfolgeauftrag“ → „Folgeprojekt“ · 950/461 Verweis mit Zweitziel („siehe Modul 01, Abschnitt 1.3“ / „Modul 06, Abschnitt 6.4“).
- **Kurs:** 7.4 Mehrliniensystem = mehrere Fachvorgesetzte derselben Dimension, Projektleiter = zweite Dimension der Matrix; Selbsttest 1 → Matrix ·
  7.7 Merksatz und Selbsttest 1 auf „> 100 % = Mehrkosten, Gewinn sinkt; Verlust erst über dem Angebots-/Festpreis“ · `02_…md` „Kostenerreichungsgrad“.
  Spickzettel geprüft (Z. 182/195 stimmen schon).
- **Anker** `begriffe_belegt.json`: „Nachkalkulation“ (Nachbar „Nachkalkulationsquote“) und „Gefahrenübergang“ (§ 640) – Gegenprobe im Wegwerf-Klon
  am Ur-Zustand 6 + 1 Treffer, danach 0.
- **Wichtigkeit** 179/179 gesetzt (`tools/wichtigkeit.py --setze`). Nebenbefund Q4 FALL-04-t3/t4/t5: Verweise auf 1.2 Risikoanalyse, 1.1 Wasserfall/Scrum, 1.1 SMART.
- **Trennschärfe nachgeschärft (web.de, Nutzer-Entscheid):** `test_freitext` meldete nach der Umsetzung 4 themenfremde Durchrutscher (016 ← M05-001/M05-604/M06-114, 604 ← M07-113). 016 Pflicht 3 „Maßnahmen“ → „Nachfolgeaufträge/Kundenbindung/Kundenbeziehung“ (Kurs 7.7), 604 Pflicht 3 → „Kundenbindung/Langzeitbindung/Customer Lifetime Value/Cross-/Up-Selling/Nachfolgeaufträge“; danach 0.
- **Nicht angefasst (B mit Kursbefund, nur nach Rückfrage):** 312 „Sparten nicht in Kurs 7.4“, 710–714 Prokura-Details über Kurs 7.4 hinaus.
