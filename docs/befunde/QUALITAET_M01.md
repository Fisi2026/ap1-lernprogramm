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
| M01-431 | 3 | 1 | – | – | B | T1-01.01 Wasserfall | Phasen wie Kurs 1.1, sauber |
| M01-432 | 3 | 2 | – | – | B | T1-01.03 Support-Level | Eskalation L1→L2→L3→Rückmeldung wie Kurs-Eskalationsweg |
| M01-433 | 3 | 1 | – | – | Ä | T1-01.01 Netzplan | Reihenfolge richtig; erklaerungLang „Vorwärtspfad (bottom-up)“/„Rückwärtspfad (top-down)“ erfindet eine Bedeutung (Netzplan rechnet links→rechts bzw. rechts→links, keine Hierarchie) → Klammern streichen |
| M01-461 | 3 | 1 | – | – | Ä | T1-01.01 Projektmerkmale | Lücke 2 „einmalige Durchführung“ doppelt Lücke 1 „einmalig“ und lässt die zeitliche Begrenzung (DIN 69901, Kurs 1.1) weg → Lücke 2 „zeitlich begrenzte“ (Distraktoren unbefristete/fortlaufende/routinemäßige) |
| M01-462 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | GP = SAZ − FAZ, sauber |
| M01-471 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | A–B–D 12, A–C–D 9, GP(C) 3 nachgerechnet |
| M01-481 | 3 | 1 | – | – | B | T1-01.01 Gantt | SVG nachgemessen (30 px/Tag, Tag 1 ab x=162): Entwicklung 312–612 = Tag 6–15 = 10; Code-Review 11–15; alle DistrErkl stimmen |
| M01-482 | 3 | 1 | – | – | B | T1-01.01 Gantt | Switch 462–612 = Tag 11–15; Überlappungen 8–9, 11–12, ab 16 nachgemessen |
| M01-483 | 3 | 1 | – | – | B | T1-01.01 Gantt | Paketierung 342–582 = Tag 7–14, Sicherung 10–11, Image bis 7, Test bis 8 nachgemessen |
| M01-484 | 3 | 1 | – | – | Ä | T1-01.01 Gantt | Lücke 14–16 = 3, Gesamt 20, Balkensumme 2+3+1+3+2+2+2+2 = 17 nachgemessen; erklaerungLang „der Beton der Kernbohrung muss aushärten“ erfindet eine Bedeutung (Kernbohrung = Bohren, kein Betonguss) → neutral „z. B. Wartezeit auf Fachbetrieb oder Material“ |
| M01-485 | 3 | 1 | – | – | B | T1-01.01 Gantt | Programmierung 7–14, Testbetrieb 13–17, Migration 12–14, Schulung 15–17, Abnahme 20 nachgemessen |
| M01-486 | 3 | 1 | – | – | B | T1-01.01 Gantt, Terminprobleme | Plan lückenlos 1–20 nachgemessen; +4 → Echtmigration 20, Ende 24 |
| M01-487 | 3 | 1 | – | – | Ä | T1-01.01 Gantt, Puffer | Zweig A bis 8, B bis 13 → Puffer 5; +2 → 22 nachgemessen; Lücke 1 akzeptiert „fünf“ doppelt, erklaerungKurz „LAENGEREN“ → „LÄNGEREN“ |
| M01-500 | 3 | 1 | – | – | B | T1-01.01 Netzplan | Kette FEZ, sauber |
| M01-501 | 3 | 1 | – | – | Ä | T1-01.01 Pufferzeiten | Formeln stimmen (dauerC 7–11 > dauerB 2–5); Schritt 4 „laengere/kritische … verzoegern“ ASCII-Umlaute → ä/ö |
| M01-502 | 3 | 1 | – | – | Ä | T1-01.01 kritischer Weg | Pfad 1 (≥12) immer > Pfad 2 (≤8) geprüft; Fragetext „enthaelt“, Schritt 3 „laengeren“ ASCII-Umlaute |
| M01-503 | 3 | 1 | – | – | Ä | T1-01.01 Netzplan | Tabelle vorwärts/rückwärts nachgerechnet (A-C-D 11, GP B 2); Fragetext „Vervollstaendige“ → „Vervollständige“ |
| M01-504 | 3 | 1 | – | – | B | T1-01.01 Netzplan | 10 + 3 = 13, Fehlerzeile 3 richtig |
| M01-505 | 3 | 1 | – | – | B | T1-01.01 Netzplan | Bausteine eindeutig, sauber |
| M01-506 | 3 | 1 | – | – | B | T1-01.01 Terminprobleme | wie Kurs Z. 56–61, sauber |
| M01-507 | 3 | 1 | – | – | B | T1-01.01 Strukturplan | PSP vor Gantt wie Kurs Z. 40, sauber |
| M01-510 | 3 | 1 | – | – | B | T1-01.01 Meilensteine | Raute bei x=460 = Grenze nach W4 nachgemessen; trägt eine der Gantt-Rauten (test_gantt) |
| M01-511 | 3 | 1 | – | – | B | T1-01.01 Gantt | vier Marker an den richtigen Elementen nachgemessen |
| M01-512 | 3 | 1 | – | – | B | T1-01.01 Gantt | B 190–550 = W2–W5 = 4 nachgemessen |
| M01-513 | 3 | 1 | – | – | Ä | T1-01.01 Gantt | Formeln stimmen; Schritt 1 „Ueberlappung“ ASCII-Umlaut |
| M01-514 | 3 | 1 | – | – | Ä | T1-01.01 Gantt | **Bestand widerspricht sich:** C „Start Woche 4 … beginnt erst nach Ende von B“, B läuft aber bis Woche 4 → „überlappt mit B in Woche 4“ (Tabelle bleibt); dazu durchgehend ASCII-Umlaute (Vorgaenge, ueberlappt, ablaeuft, laeuft, betraegt) |
| M01-515 | 3 | 1 | – | – | B | T1-01.01 Netzplan/Gantt | sauber |
| M01-520 | 3 | 1 | – | – | B | T1-01.01 SMART | Fehlerzeile 4 (T) eindeutig |
| M01-521 | 3 | 1 | – | – | B | T1-01.02 Eisenhower | Quadranten 0–3 geprüft, sechs Einträge eindeutig |
| M01-539 | 3 | 0 | – | – | B | T1-01.02 Vorkalkulation | Zuschlagsrechnung stimmt, Handelsspanne richtig abgegrenzt |
| M01-551 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | § 87 Abs. 1 Nr. 6 BetrVG richtig (Eignung genügt), Quadranten geprüft |
| M01-552 | 3 | 1 | – | – | B | T1-01.02 Eisenhower | wie Kurs-Beispiel (41 Grad), 12.8.→30.11. ≈ 3½ Monate |
| M01-553 | 3 | 1 | – | – | B | T1-01.02 Risikoanalyse | Quadranten/Strategien geprüft, sauber |
| M01-561 | 3 | 1 | – | – | B | T1-01.01 Netzplan | Knotenaufbau in der Frage festgelegt, eindeutig |
| M01-601 | 3 | 1 | – | – | Ä | T1-01.01 Teambildung | Lösung richtig; Fragetext „Nach welcher Tuckman-Phase befinden sich“ → „In welcher“ |
| M01-602 | 3 | 1 | – | – | B | T1-01.01 Teambildung | sauber |
| M01-603 | 3 | 1 | – | – | B | T1-01.01 Reflektionsmethoden | Retro/Review/Lessons Learned eindeutig |
| M01-604 | 3 | 1 | – | – | B | T1-01.01 Teambildung | Pflichtbegriffe passen zur Musterlösung |
| M01-700 | 3 | 1 | – | – | B | T1-01.01 Wasserfall | sechs Optionen einzeln geprüft |
| M01-701 | 3 | 2 | – | – | B | T1-01.03 Support-Level | L3 = Hersteller wie Kurs |
| M01-702 | 3 | 1 | – | – | Ä | T1-01.02 Risikoanalyse | Quadranten richtig; Frage „Urlaub beantragt“, erklaerungKurz „bereits genehmigter Urlaub“ widerspricht; erklaerungLang „VERMEIDEN (… oder Vertretung einarbeiten)“ – Vertretung = Vermindern (Kurs Z. 350, Klasse wie 007) → „oder Vertretung einarbeiten“ streichen, „beantragt“ einheitlich |
| M01-703 | 3 | 2 | – | – | B | T1-01.03 Ticketsystem | Impact/Urgency-Quadranten geprüft |
| M01-704 | 3 | 0 | – | – | Ä | T1-01.02 Machbarkeit | Zuordnung stimmig; **Verweisziel leer:** Aufwand-Nutzen-Matrix/Quick Win steht in keiner Kursdatei und nicht im Spickzettel (`grep -il "Aufwand-Nutzen\|Portfolio\|Quick Win" 0*.md 99_Spickzettel.md` = 0); Pool: 704, 953, M05-951 → Kurs 1.2 ergänzen oder Verweis umstellen (Entscheid, wie 052) |
| M01-705 | 3 | 2 | – | – | Ä | T1-01.03 Ticketsystem | **Erklärung driftet von den Optionen:** erklaerungLang begründet „Ticket bei unbekannter Ursache erfassen“ (keine Option), die Option „Reihenfolge des Eingangs“ fehlt dort → Satz ersetzen |
| M01-706 | 3 | 1 | – | – | Ä | T1-01.02 Stakeholder | DistrErkl 5 nennt den Betriebsrat als Stakeholder „außerhalb des Unternehmens“ – er ist intern → „oder der Betriebsrat“ streichen |
| M01-707 | 3 | 1 | – | – | B | T1-01.01 Teambildung | Tuckman 1965/1977 stimmt |
| M01-731 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | sauber |
| M01-732 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | sauber |
| M01-733 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | Pflichtbegriffe passen |
| M01-734 | 3 | 0 | – | – | B | T1-01.03 KI-Unterstützung | Halluzination, sauber |
| M01-735 | 3 | 0 | – | – | Ä | T1-01.03 KI-Unterstützung | **Bestand widerspricht sich:** erklaerungLang „dürfen nicht in öffentliche KI-APIs (wie OpenAI) … müssen lokal/intern verarbeitet werden“ gegen M01-733 (Cloud-KI mit Auftragsverarbeitung, Datenminimierung) → „nur mit Auftragsverarbeitungsvertrag und Datenminimierung, sonst intern“, Markenname streichen; Fragetext „z.B. bei Bad Neustädter Servicecenter“ holprig |
| M01-770 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg + T1-01.02 Risiko | sauber |
| M01-771 | 3 | 1 | – | – | Ä | T1-01.01 Pufferzeiten | 8 − 5 = 3, 4 − 3 = 1 nachgerechnet; „um die überschießenden 1 Tag“ → „um den überschießenden einen Tag“ |
| M01-772 | 3 | 1 | – | – | B | T1-01.01/01.02 | fünf Optionen geprüft |
| M01-773 | 3 | 2 | – | – | B | T1-01.03 Fehlermanagement | fünf Schritte wie Kurs 1.3, Pflichtbegriffe passen |
| M01-774 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Fehlerbilder wie Kurs-Tabelle |
| M01-775 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Zuordnungen wie Kurs-Tabelle |
| M01-776 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | POST, sauber |
| M01-777 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | SMART: sichern vor tauschen, sauber |
| M01-778 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Memtest, sauber |
| M01-779 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | sauber |
| M01-780 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Rollback, sauber |
| M01-781 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Reihenfolge wie Kurs Z. 515–520 |
| M01-782 | 3 | 2 | – | – | B | T1-01.03 Support-Level | wie Kurs Z. 535–537 |
| M01-783 | 3 | 2 | – | – | B | T1-01.03 Support/SLA | Reaktions-/Lösungszeit wie Kurs |
| M01-784 | 3 | 2 | – | – | B | T1-01.03 Störungsmanagement | Incident/Problem wie Kurs |
| M01-785 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | ESD wie Kurs |
| M01-786 | 3 | 1 | – | – | B | T1-01.03 Fehlermanagement | Gewährleistung/Garantie wie Kurs |
| M01-787 | 3 | 2 | – | – | B | T1-01.03 Support-Level | Priorität und Eskalation stimmig |
| M01-788 | 3 | 2 | – | – | B | T1-01.03 Support-Level | sauber |
| M01-950 | 3 | 1 | – | – | B | T1-01.02 Risikoanalyse | Quadranten geprüft |
| M01-951 | 3 | 1 | – | – | B | T1-01.02 Stakeholder | Quadranten geprüft |
| M01-952 | 3 | 1 | – | – | B | T1-01.02 Eisenhower | Quadranten geprüft |
| M01-953 | 3 | 0 | – | – | Ä | T1-01.02 Machbarkeit | Zuordnung stimmig (6 h / 2 h je Monat = 3 Monate); **Verweisziel leer** wie 704 („Projektportfolio-Matrix“ in keiner Kursdatei); Thema „Risiko & Stakeholder“ gegen 704 „Machbarkeit & Kalkulation“ |
| M01-954 | 3 | 1 | – | – | B | T1-01.01 Wasserfall/Scrum | sauber |
| M01-955 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | „Lage“ (DIN-Begriff) mit akzeptiert-Synonymen, sauber |
| M01-956 | 3 | 2 | – | – | B | T1-01.03 Support-Level | sauber |
| M01-960 | 3 | 1 | – | – | B | T1-01.01 Gantt | sauber (Bild nur Textkästen, leicht) |
| M01-970 | 3 | 1 | – | – | B | T1-01.01 Netzplan | Zonen decken die sechs Felder, sauber |
| M01-990 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | 7 − 5 = 2, Kontrolle 11 − 9 nachgerechnet |
| M01-991 | 3 | 1 | – | – | B | T1-01.01 Pufferzeiten | 8 + 3 = 11, Kontrolle 17 − 14 nachgerechnet |
| M01-992 | 3 | 1 | – | – | B | T1-01.01 kritischer Weg | A-B-D 12, GP C 3 nachgerechnet |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (72 Fragen)

- **B 55 · Ä 16 · L 1** (016, Dublette zu 118 und mehrdeutig).
- **Fehlerklassen zum poolweiten Nachscan (Teil 2 / Umsetzung):** Toleranzschwelle „unter 10 %“ gegen Kurs „bis ~5 %“ (008) ·
  Priorität = Support-Stufe („Eskalation zu L3“, 015) · Machbarkeit „fünf Richtungen“ gegen vier Dimensionen (024) ·
  „Vermeiden“ für Maßnahmen, die E senken (007) · KI „erkennt Kundenfrust nicht“ gegen Stimmungsanalyse im Kurs (111) ·
  unbelegte Margen-/Stundensatz-Zahlen (107) · „magisches Dreieck“ ohne Lehrtext (052).
## Stand gesamt (154 Fragen, Teil 2 gelesen 30.11.2026, gmail, Opus)

- **Teil 2 (82 Fragen, M01-431 … M01-992): B 65 · Ä 17 · L 0.** Alle Gantt-SVGs nachgemessen (30 px je Tag, Tag 1 ab x = 162),
  alle Netzpläne vorwärts/rückwärts nachgerechnet, Generator-Wertebereiche (501, 502) gegen die feste Pfadwahl geprüft.
- **Gesamt: B 120 · Ä 33 · L 1** (Zählung `awk` über den BEWERTUNG-Block).
- **Neue Fehlerklassen aus Teil 2, poolweit nachgescannt** (`tools/pool_laden.js`, ganzes Frage-Objekt ohne `svg`):
  ASCII-Umlaute in Anzeige-Texten (M01-501/502/503/513/514, 487 „LAENGEREN“; **Zusatzfunde außerhalb M01: M03-314
  „Vervollstaendige“, M03-315 „durchlaeuft“, M05-001 kuer „Massnahmen planen“/„Qualitaet“, M07-313 „betraegt“**) ·
  „bottom-up/top-down“ für Netzplan-Richtungen (nur 433; M05-010/M08-352 nutzen die Begriffe richtig) ·
  Aufwand-Nutzen-/Portfolio-Matrix ohne Lehrtext (704, 953, **M05-951**) · Vertretung als „Vermeiden“ (702, Klasse 007) ·
  Betriebsrat „außerhalb des Unternehmens“ (nur 706) · „müssen lokal verarbeitet werden“/Markenname OpenAI (nur 735) ·
  Erklärung zu einer nicht vorhandenen Option (705) · erfundener Sachgrund „Beton aushärten“ (484; weitere „Beton“-Treffer
  M02-004/704, M07-228/229, M08-108 sind andere Zusammenhänge, nicht geprüft).
- **Teil-1-Klassen poolweit:** je genau ein Treffer, jeweils die Teil-1-Fundstelle (unter 10 % → 008, Eskalation L3 → 015,
  fünf Richtungen → 024, Vermindern oder Vermeiden → 007, Frust nicht erkennen → 111, Stundensatz/Marge → 107, magisch → 052).
- **Vorzumerken für die Umsetzung:** bei 016 messen, was daran hängt (Stichprobe `eingabe.stichprobe.ts`, `pool/sets/*.json`,
  Stufen des Feinthemas „Machbarkeit & Kalkulation“, Gebiet A1).

## Entscheide des Nutzers (30.11.2026, AskUserQuestion)

- **016 löschen** (Dublette zu 118; hängt nur an der erzeugten `neu/src/server/fragen-ids.ts`, nicht an Stichprobe oder `pool/sets`;
  im Feinthema „Machbarkeit & Kalkulation“ bleiben 2 mc Stufe 3).
- **052: Kurs 1.2 um das magische Dreieck ergänzen** (Umfang–Zeit–Kosten, unter Machbarkeit); Pflichtbegriff und Verweis bleiben.
- **Aufwand-Nutzen-Matrix: Kurs 1.2 ergänzen** (kurzer Abschnitt neben der Eisenhower-Matrix: Quick Win / strategisches Projekt /
  Lückenfüller / vermeiden); Verweise von 704, 953 und M05-951 dorthin; 953 bekommt das Thema von 704. Grund gegen Löschen:
  Pool hat genau 25 matrix-Fragen, `tests/test_matrix.js` Z. 28 verlangt ≥ 25.
- **Alle übrigen Ä wie im BEWERTUNG-Block** (31 in M01) **plus ASCII-Umlaut-Zusatzfunde M03-314, M03-315, M05-001, M07-313**.
- **Nachtrag 30.11. (Umsetzungssitzung, AskUserQuestion):** M01-024 **angleichen** – der Entscheid vom 27.07. („aufteilung so
  lassen“, `ETAPPE3_M01_BEFUNDE.md` A1) stand dem Ä entgegen und wurde gemessen vorgelegt (Katalog Z. 377–382 und Lehrbuch LF2-10/LF5-32
  ohne Schema; Kurs 1.2 und M01-118 vier Dimensionen; 024 einzige Fundstelle für personell/terminlich) – dort als überholt vermerkt.
  **M07-313** (zweite Schreibweise der Klasse 008: „oft ist ±10 % Toleranzbereich“) mitändern. **Release v2.14.3.**

## Umsetzung (30.11.2026, gmail, Opus)

- **Gelöscht:** M01-016 (`tools/frage_loeschen.py`), `neu/src/server/fragen-ids.ts` neu (`tools/melde_ids.js`, 1451).
- **Geändert:** alle 33 Ä aus dem BEWERTUNG-Block plus M07-313 (Toleranz und Umlaut), M03-314, M03-315, M05-001 (ASCII-Umlaute) –
  65 Rohtext-Ersetzungen über `tools/opt_ersatz.Ersatzlauf` (je Stelle genau eine Fundstelle, Längenprüfung; Probelauf ohne Abbruch).
  M01-205 Option „(Budget je Arbeitspaket)“; M01-461 Lücke 2 „zeitlich begrenzte“ / „unbefristet laufende“; M01-487 doppeltes „fünf“ raus.
- **Kurs 1.2:** neu „Magisches Dreieck: Umfang – Zeit – Kosten“ (nach der Machbarkeitsanalyse) und „Aufwand-Nutzen-Matrix
  (Priorisierung von Vorhaben)“ (nach Eisenhower); `99_Spickzettel.md` eine Zeile, `tools/build_spick.py`. Verweise M01-704, M01-953,
  M05-951 dorthin; M01-953 Thema „Machbarkeit & Kalkulation“ (wie 704).
- **Wichtigkeit:** `wichtigkeit.py --setze` für 153 M01-Fragen; `--pruefe` OK 418 bewertet von 1451.
- **Anker `begriffe_belegt.json`:** Abweichung (±10 %/unter 10 %), Machbarkeit (fünf Richtungen), Vermeiden („Vermindern oder Vermeiden“);
  Gegenprobe im Wegwerf-Klon am Ur-Zustand 4 Treffer (M01-008, M07-313, M01-024, M01-007) → Arbeitsbaum 0.
- **Gemessen:** `pool_laden.js --pruefe` POOL 1451 9 45 · Suiten wirtschaft 32/0, freitext 38/0, didaktik 54/0, matrix 31/0 ·
  `pool_query laengen M01` Tell 1 (M01-117, Bestandsausnahme), überlang 0 · vitest daten/fragetypen/huelle grün nach Schnappschuss
  `-u` (ueben A1 174 → 173, serie andere Tagesfrage).
- **Nebenbefund, nicht angefasst:** FALL-04-t3/t4/t5 verweisen auf falsche Abschnitte (1.3 „Risikomanagement“, 1.2 „Vorgehensmodelle“,
  1.2 „SMART-Ziele“) – Folgeaufgabe. M05-951 zeigt gewollt auf Modul 01 (meldet `pool_query verweise M05` als Ausreißer).
