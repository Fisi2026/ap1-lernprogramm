# QUALITAET_M01 – Qualitätsrunde Q4 (E083/E084/E087), 30.11.2026, gmail, Opus

**Nenner:** 154 Fragen mit `modul == "M01"` (`tools/pool_laden.js`), alle `pruefungsteil: AP1` (A1/A5) – E087 greift nicht.
**Gelesen (Teil 1):** Index 0–71 der nach ID sortierten Liste (M01-001 … M01-403), je Frage das ganze JSON inkl. Erklärungen,
Verweis, Schlüsselbegriffe, `svg`. **Teil 2 (Index 72–153, M01-431 … M01-992) steht aus** – eigene Sitzung (Kontext-Schwelle).
Kurs `01_Projektmanagement_und_Arbeitsorganisation.md` ganz gelesen.
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024). **Alle Rechnungen nachgerechnet** (Netzpläne
vorwärts/rückwärts, Puffer, Kalkulationen, Verfügbarkeit); Gantt M01-113 am SVG nachgemessen (30 px je Tag).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-01.01 | AP1 | 357–375 | Merkmale/Methoden PM: Projektmerkmale, Strukturplan, Netzplan, Gantt, kritischer Weg, Pufferzeiten, fristgerechte Terminierung, Lösungen bei Terminproblemen, SMART, Meilensteine, Wasserfall/Scrum, Teambildung, Reflektionsmethoden (Feedback-Kultur, Lessons Learned) |
| T1-01.02 | AP1 | 377–382 | Machbarkeitsanalyse mit Budgetvorgabe, Vor-/Nachkalkulation, Einfluss der Stakeholder, Risikoanalyse |
| T1-01.03 | AP1 | 384–394 | Kundenkommunikation, Fehler-/Störungsmanagement, Bearbeitungsstatus (Ticketsystem), KI-Unterstützung, First-/Second-/Third-Level-Support |
| – | AP2 | 1525–1529, 2361–2367, 2381–2387 | Incident Management, Eskalation, Ticket-Systeme, 1st/2nd/3rd-Level, SLA → E2 = 2 für Ticket/Support/Störung |
| – | AP2 (WiSo) | 2611, 1894 | „Arbeitsplanung- und Projektplanungstechniken“, Team; Stakeholder-Analyse (Change) → E2 = 1 für PM-Methoden, Team, Risiko/Stakeholder |
| – | – | – | KI-Unterstützung und Machbarkeit/Kalkulation nennt der AP2-Katalog nicht → E2 = 0 |

**Skala:** Ebel 0–3 je Teil (E084). F1/F2 nicht mehr vergeben („–“); die Spalten bleiben für `tools/wichtigkeit.py`.
E1 = 3 fast durchgehend: Der AP1-Katalog nennt jedes M01-Thema wörtlich (Fragenkomplex 01, Z. 357–394).

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – **noch nicht vorgelegt** (Vorlage nach Teil 2).

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M01-001 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | DIN-69901-Merkmale wie Kurs 1.1, sauber |
| M01-002 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | 10 Tage nachgerechnet (C ab max(3;2)), B GP 1; Distraktoren 9/12 erklärt |
| M01-003 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | GP = SAZ − FAZ, sauber |
| M01-004 | 3 | 1 | – | – | Ä | T1-01.01 SMART | erklaerungKurz „'Verbessern' ist unspezifisch“ widerspricht DistrErkl 1 („Spezifisch ist erfüllt“) → „ist nicht messbar“ |
| M01-005 | 3 | 1 | – | – | B | T1-01.01 Wasserfall/Scrum | sauber |
| M01-006 | 3 | 1 | – | – | B | T1-01.01 Teambildung | Tuckman 1965/1977 stimmt, sauber |
| M01-007 | 3 | 1 | – | – | Ä | T1-01.02 Risikoanalyse | Musterlösung R2 „Vermindern oder Vermeiden“: Zweitlieferant/früh bestellen senkt E = Vermindern (Kurs-Tabelle Z. 349); Vermeiden = Risiko nicht eingehen → „oder Vermeiden“ streichen |
| M01-008 | 3 | 0 | – | – | Ä | T1-01.02 Vor-/Nachkalkulation | 800 € / 8,3 % nachgerechnet; Erklärungen „8,3 % ist üblich“, „noch akzeptabel (unter 10 %)“ widersprechen Kurs 1.2 (Faustregel bis ~5 % tolerierbar, Modul 07 7.7) → anpassen |
| M01-009 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | Power-Interest, sauber |
| M01-010 | 3 | 2 | – | – | Ä | T1-01.03 Support-Level | Lösung richtig; DistrErkl 1 „L1 hat zu viel Zeit investiert“ passt nicht zu 10 Minuten → „L1 soll nicht weitersuchen, wenn Spezialwissen (SSO) nötig ist“ |
| M01-011 | 3 | 1 | – | – | B | T1-01.01 Gantt | sauber |
| M01-012 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | sauber (pflicht-Synonym „längste“ doppelt, harmlos) |
| M01-013 | 3 | 1 | – | – | B | T1-01.01 Reflektionsmethoden | Lessons Learned, sauber |
| M01-014 | 2 | 2 | – | – | B | T1-01.03 Support | 60–70 % wie Kurs 1.3 (Faustwert), sauber |
| M01-015 | 3 | 2 | – | – | Ä | T1-01.03 Ticketsystem | erklaerungLang „höchste Priorität → sofortige Eskalation zu L3“ falsch: Priorität bestimmt die Reihenfolge, nicht die Support-Stufe (L3 = Entwickler/Hersteller, Kurs 1.3) → „sofortige Bearbeitung, ggf. Major Incident“ |
| M01-016 | 3 | 0 | – | – | L | T1-01.02 Machbarkeit | **Vorschlag löschen statt umschreiben – Dublette zu 118** (gleiche Frage „welche Dimension“, mc Stufe 3, 118 eindeutig organisatorisch); **mehrdeutig:** „Betriebsrat lehnt ab“ ist auch rechtlich (Mitbestimmung § 87 Abs. 1 Nr. 6 BetrVG bei ERP/Überwachung), DistrErkl 4 „rechtlich keine Hindernisse“ stimmt dann nicht → Szenario auf organisatorisch nach Kurs 1.2 umstellen (kein Personal mit ERP-Know-how frei / Akzeptanz der Belegschaft), „Veto“ streichen |
| M01-017 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | Routine vs. Projekt, sauber |
| M01-018 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | Lücken eindeutig über die Klammern, sauber |
| M01-019 | 3 | 1 | – | – | B | T1-01.01 SMART | sauber |
| M01-020 | 3 | 1 | – | – | B | T1-01.01 SMART | je Satz genau ein Verstoß, geprüft |
| M01-021 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | sauber |
| M01-022 | 3 | 1 | – | – | B | T1-01.02 Risikoanalyse | 10/12 nachgerechnet, sauber |
| M01-023 | 3 | 0 | – | – | B | T1-01.02 Vor-/Nachkalkulation | sauber |
| M01-024 | 3 | 0 | – | – | Ä | T1-01.02 Machbarkeit | **Bestand widerspricht sich:** „fünf Richtungen“ (technisch, wirtschaftlich, terminlich, personell, rechtlich) gegen Kurs 1.2 und M01-016 (vier Dimensionen: technisch, wirtschaftlich, organisatorisch, rechtlich/zeitlich) → Paar „Personelle“ → „Organisatorische Machbarkeit“ (Personal, Know-how), Erklärungen auf die vier Dimensionen des Kurses (terminlich = Teil von rechtlich/zeitlich) |
| M01-025 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | sauber |
| M01-026 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | sauber |
| M01-050 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | FAZ/FEZ 0/3, 3/7, 3/9, 7/9, 9/14 nachgerechnet; zwei gleich lange Wege, richtig erklärt |
| M01-051 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | Quadranten 0–3 geprüft (oben links = Zufriedenstellen), sauber |
| M01-052 | 3 | 0 | – | – | Ä | T1-01.02 Machbarkeit mit Budgetvorgabe | Musterlösung stimmig (60.000 Material > 45.000 Budget); **Verweisziel leer:** „magisches Dreieck“ steht in keiner Kursdatei und nicht im Spickzettel (`grep -i magisch 0*.md 99_Spickzettel.md` = 0), im Pool nur hier, aber Pflichtbegriff → Kurs 1.2 um das magische Dreieck (Umfang–Zeit–Kosten) ergänzen oder Verweis/Pflicht umstellen (Entscheid) |
| M01-053 | 3 | 2 | – | – | B | T1-01.03 Support-Level | vier Zuordnungen eindeutig, SLA-Falle sauber erklärt |
| M01-054 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg, Puffer | A–C–D–E 16 → 19, B Puffer 2 nachgerechnet |
| M01-101 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | 14 / SEZ 7 / SAZ 5 / FAZ 4 / GP 1 nachgerechnet |
| M01-102 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | FP/GP, sauber |
| M01-103 | 3 | 1 | – | – | Ä | T1-01.01 Meilensteine | DistrErkl 1 „Meilensteine sind an Dauer nicht gebunden“ widerspricht der Lösung („Dauer null“) → „Meilensteine haben keine Dauer, sie sind Kontrollpunkte“ |
| M01-104 | 3 | 1 | – | – | B | T1-01.01 Strukturplan/Netzplan/Gantt | Paare 3/4 teilen „Abhängigkeiten“ (Gantt vs. Netzplan), über „Berechnung/Engpässe“ vs. „visuell“ noch trennbar |
| M01-105 | 3 | 1 | – | – | B | T1-01.01 Scrum | Rollen/Events wie Kurs 1.1, sauber |
| M01-106 | 3 | 1 | – | – | B | T1-01.01 SMART | Musterlösung stimmig, sauber |
| M01-107 | 3 | 0 | – | – | Ä | T1-01.02 Vorkalkulation | 2.040 + 1.200 + 120 = 3.360 € (brutto 3.998,40) nachgerechnet; erklaerungLang „85 €/h, Standard für IT-Fachkräfte“ und „typisch 15–25 % Marge“ unbelegt → streichen (Klasse wie M02-314) |
| M01-108 | 3 | 1 | – | – | Ä | T1-01.02 Risikoanalyse | Zuordnung wie Kurs-Tabelle; „mobiles Hotspot“ → „mobiler Hotspot“ |
| M01-109 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | Betriebsrat = Zufriedenstellen wie Kurs Z. 332, sauber |
| M01-110 | 3 | 2 | – | – | B | T1-01.03 Ticketsystem | Lebenszyklus wie Kurs 1.3; „(oft 48 h)“ schwach, kein Fehler |
| M01-111 | 3 | 2 | – | – | Ä | T1-01.03 KI-Unterstützung | Musterlösung „KI kann Kundenfrust nicht erkennen“ widerspricht Kurs 1.3 (Stimmungsanalyse erkennt Kundenfrust) → „erkennt Frust nicht zuverlässig, Empathie fehlt“; erklaerungLang „lösen 60–70 % der FAQ-Fragen sofort“ erfunden (Zahl ist der L1-Anteil) → streichen |
| M01-112 | 3 | 2 | – | – | B | T1-01.03 Support-Level | Eskalation L1→L2, sauber |
| M01-113 | 3 | 1 | – | – | Ä | T1-01.01 Gantt, Meilensteine | SVG nachgemessen (30 px/Tag): 9 Balken, Freigabe Tag 19–20, Raute nach Tag 14; DistrErkl 1 „Feinentwurf endet nach Tag 8 – im ersten Drittel“ (8/20 = 40 %) → „in der ersten Hälfte“ |
| M01-114 | 3 | 1 | – | – | B | T1-01.01 Meilensteine | sauber |
| M01-115 | 3 | 1 | – | – | B | T1-01.01 Scrum | sauber |
| M01-116 | 3 | 1 | – | – | Ä | T1-01.01 Pufferzeiten | 11 − 8 = 3 richtig; DistrErkl 4 („lokale Nachfolger, nicht globale Endergebnisse“) passt nicht zur Option „11 Tage = FAZ von D“ → „FP ist die Differenz FAZ(D) − FEZ(C), nicht FAZ(D) allein“ |
| M01-117 | 3 | 0 | – | – | B | T1-01.02 Vorkalkulation | 9.300 / 5.635 / 6.800 / 6.545 nachgerechnet; Längen-Ausnahme laut regeln/pool.md – bleibt |
| M01-118 | 3 | 0 | – | – | B | T1-01.02 Machbarkeit | organisatorisch (Schlüsselperson geht) eindeutig nach Kurs 1.2; Bezugsfrage für 016 |
| M01-119 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | Pfadpuffer richtig erklärt, sauber |
| M01-120 | 3 | 2 | – | – | B | T1-01.03 Ticketsystem | Urgency mittel/Impact niedrig wie Kurs-Selbsttest; Merke „Drucker-Treiber reparieren“ passt schlecht zu „offline“, kein Fehler |
| M01-201 | 3 | 1 | – | – | Ä | T1-01.01 SMART | 87,6 h = 1 % von 8.760 h, 99,99 % ≈ 53 min nachgerechnet; erklaerungKurz beginnt kleingeschrieben und doppelt („die vollständig SMART formulierte Zielsetzung erfüllt SMART“) → „Das Ziel mit 95 % → 99 % erfüllt alle fünf Punkte“ |
| M01-202 | 3 | 1 | – | – | B | T1-01.01 SMART | sauber |
| M01-203 | 3 | 1 | – | – | B | T1-01.01 Teambildung | Storming, sauber |
| M01-204 | 3 | 1 | – | – | B | T1-01.01 Reflektionsmethoden | Start–Stop–Continue wie Kurs, sauber |
| M01-205 | 3 | 1 | – | – | Ä | T1-01.01 Strukturplan | Lösung richtig; Option 3 „Kostenverteilung … (wer bezahlt was?)“ irreführend – der PSP budgetiert je Arbeitspaket, er sagt nicht, wer zahlt → „(Budget je Arbeitspaket)“, Länge messen |
| M01-206 | 3 | 1 | – | – | B | T1-01.01 Gantt | Achsen wie Kurs, sauber |
| M01-207 | 3 | 1 | – | – | Ä | T1-01.01 Wasserfall/Scrum | Lösung richtig; DistrErkl 3 „plananbietendes Modell“ → „plangetriebenes Modell“ |
| M01-208 | 3 | 1 | – | – | B | T1-01.01 Feedback-Kultur | Regeln wie Kurs 1.1, sauber |
| M01-209 | 3 | 1 | – | – | B | T1-01.01 Feedback-Kultur | vier Regelverstöße eindeutig, sauber |
| M01-210 | 3 | 1 | – | – | B | T1-01.01 Feedback-Kultur | 360°-Feedback wie Kurs, sauber |
| M01-211 | 3 | 2 | – | – | B | T1-01.03 Fehlermanagement | fünf Schritte wie Kurs 1.3, eindeutig |
| M01-212 | 3 | 2 | – | – | B | T1-01.03 Fehlermanagement | Workaround, sauber |
| M01-213 | 3 | 2 | – | – | B | T1-01.03 Fehlermanagement | sauber |
| M01-214 | 3 | 1 | – | – | B | T1-01.01 Strukturplan | Gliederungsarten wie Kurs, sauber |
| M01-215 | 3 | 1 | – | – | B | T1-01.01 Strukturplan | Arbeitspaket, sauber |
| M01-216 | 3 | 1 | – | – | B | T1-01.01 Terminprobleme | nur kritischer Weg verkürzt, sauber |
| M01-217 | 3 | 1 | – | – | B | T1-01.01 Terminprobleme | wie Kurs Z. 56–61, sauber |
| M01-400 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | sechs Merkmale einzeln geprüft, sauber |
| M01-401 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | sauber |
| M01-402 | 3 | 1 | – | – | B | T1-01.01 SMART | T fehlt in der Auswahl, ausdrücklich erklärt |
| M01-403 | 3 | 1 | – | – | B | T1-01.01 Projektmerkmale | Zusatzwunsch/Change, sauber |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (72 Fragen)

- **B 55 · Ä 16 · L 1** (016, Dublette zu 118 und mehrdeutig).
- **Fehlerklassen zum poolweiten Nachscan (Teil 2 / Umsetzung):** Toleranzschwelle „unter 10 %“ gegen Kurs „bis ~5 %“ (008) ·
  Priorität = Support-Stufe („Eskalation zu L3“, 015) · Machbarkeit „fünf Richtungen“ gegen vier Dimensionen (024) ·
  „Vermeiden“ für Maßnahmen, die E senken (007) · KI „erkennt Kundenfrust nicht“ gegen Stimmungsanalyse im Kurs (111) ·
  unbelegte Margen-/Stundensatz-Zahlen (107) · „magisches Dreieck“ ohne Lehrtext (052).
- **Vorzumerken für die Umsetzung:** bei 016 messen, was daran hängt (Stichprobe `eingabe.stichprobe.ts`, `pool/sets/*.json`,
  Stufen des Feinthemas „Machbarkeit & Kalkulation“, Gebiet A1).
