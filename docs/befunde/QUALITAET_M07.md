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
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (22 Fragen)

- **22 gelesen: 13 B, 9 Ä, 0 L.**
- **Fehlerklassen für Teil 2 und den poolweiten Nachscan** (gemessen mit `pool_laden.js` über `JSON.stringify` jeder Frage):
  1. SLA-Verletzung → „Anspruch auf Kompensation“ ohne vereinbarte Pönale: **M07-007, M07-302**.
  2. Begriff „Nachkalkulationsquote“ statt Kostenerreichungsgrad (Kurs 7.7): **M07-012, 313, 314, 921, 922**; Lehrtext `02_Kundenberatung_Kommunikation_Marketing.md` 1×.
  3. „über 100 % = Verlust“: nur **M07-010** (Regex `(über|>) ?100 ?%[^.]{0,40}Verlust`; zweite Schreibweise in Teil 2 mitlesen).
  4. SLA-Beispielwerte (4 h Standard vs. hohe Priorität) – Bestand prüfen, sobald Teil 2 die übrigen SLA-Fragen gelesen hat.
  5. Mehrdeutige „z. B. ___“-Zahlenlücken (006) und Hybrid-Distraktor (014) – Teil 2 auf gleiche Muster achten.
