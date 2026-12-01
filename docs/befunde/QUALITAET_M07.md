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
