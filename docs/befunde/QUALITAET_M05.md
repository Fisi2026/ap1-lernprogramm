# QUALITAET_M05 – Qualitätsrunde Q1 (A26, E083), 30.11.2026, gmail, Opus

**Nenner:** 73 Fragen mit `modul == "M05"` (`tools/pool_laden.js`), alle `pruefungsteil: AP1`, alle Gebiet A3.
Verteilt auf `pool_m05.json` und Sonderdateien (`pool_m_transfer.json` u. a.). FALL-06 (Modul M05) ist ein Fall,
kein Teil dieser 73 – nicht geprüft.
**Gelesen:** jede Frage vollständig (`node <scratch>/m05.js a:b`, ganzes JSON inkl. `svg`, Erklärungen, Verweis,
Schlüsselbegriffe), Batches zu 9–10.
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-05.01 | AP1 | 777–784 | Grundverständnis: betriebliche QM-Systeme, QS-Normen, Zertifizierung |
| T1-05.02 | AP1 | 785–796 | Qualitätsplanung/-ziele (Ist/Soll), Qualitätslenkung, PDCA, Testprotokoll Arbeitsplatz |
| T1-Abn | AP1 | 1009–1012 | Inhalt des Abnahmeprotokolls, Mängel und Mängelarten |
| T2-02.01 | AP2 | 1118–1128 | Software-Test, statisch/dynamisch, Testdaten, Komponenten-/Integrations-/Systemtest |
| T2-03.01 | AP2 | 1206–1212 | Methoden der Qualitätslenkung: Prüfverfahren, Software-Test, Testdaten |
| T2-03.02 | AP2 | 1214–1235 | Zielerreichung im QM-Prozess: PDCA, KVP, Kennzahlen, Soll-Ist, Testprotokolle, Abnahmeprotokoll, Ursachen von Qualitätsmängeln |
| T2-Risk | AP2 | 1448–1451 | Risiken identifizieren: PDCA-Zyklus, MTBF, Notfallkonzept (FISI) |
| – | – | – | **nicht im Katalog:** Qualitätskosten/Zehnerregel, Verifizierung/Validierung, Stichprobe/Vollprüfung, Audit als Begriff (nur über „Zertifizierung“) |

**Skalen (probeweise, E083):** Ebel 0–3 je Teil (3 essenziell, 2 wichtig, 1 ergänzend, 0 im Teil nicht relevant;
„fraglich“ = Löschliste) und 1–5 je Teil (5 Kern, 4 hoch, 3 mittel, 2 gering, 1 Rand). Für Fragen auf der Löschliste
sind die Werte trotzdem vergeben (Streuung über alle 73 und über die 59 verbleibenden gemessen).

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · F1/F2 = 1–5 AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen).

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M05-001 | 3 | 3 | 5 | 4 | B | T1-05.02, T2-03.02 | erklaeren PDCA, sauber |
| M05-002 | 3 | 2 | 4 | 3 | B | T1-05.02, T2-03.02 | zuordnung PDCA-Aktivitäten, sauber |
| M05-003 | 3 | 1 | 4 | 2 | B | T1-05.01 | zuordnung QM/QS/KVP/Zertifizierung; „Qualitätsmanagementsystem (QM)“ unscharf (QMS), poolweit so – kein Eingriff |
| M05-004 | 3 | 1 | 4 | 2 | B | T1-05.01 | ISO 9000/9001 + Gültigkeit; Bezugsfrage für die ISO-Dubletten |
| M05-005 | 3 | 2 | 5 | 3 | B | T1-05.02, T2-03.02 | freitext Prüfpunkte Testprotokoll – Katalog wörtlich |
| M05-006 | 3 | 2 | 4 | 3 | B | T1-05.02 | dropdown vier Phasen, Distraktoren Measure/Improve gut |
| M05-007 | 2 | 1 | 3 | 1 | B | T1-05.01 | Lücke 3 („Nur die ___ ist zertifizierbar“) wiederholt Lücke 2 – schwach, aber kein Fehler |
| M05-008 | 2 | 1 | 3 | 2 | B | T1-05.01 | Zertifizierungsverfahren, sauber |
| M05-009 | 2 | 1 | 3 | 2 | B | T1-05.02 | bild PDCA, SVG geprüft (Plan oben, ? rechts = Do) |
| M05-010 | 2 | 3 | 4 | 4 | B | T1-05.02, T2-03.02 | KVP, Distraktor länger als Lösung (gut) |
| M05-011 | 3 | 1 | 4 | 2 | B | T1-05.01 | QS als Teil des QM, sauber |
| M05-012 | 3 | 2 | 4 | 3 | B | T1-05.02, T2-03.02 | Zweck Testprotokoll; Bezugsfrage für 305 |
| M05-013 | 1 | 1 | 2 | 2 | B | – | Qualitätskosten zuordnung, sauber; Bezugsfrage für 202/308 |
| M05-014 | 1 | 1 | 2 | 2 | B | – | Zehnerregel, sauber |
| M05-101 | 2 | 1 | 3 | 2 | B | T1-05.01 | Qualitätsbegriff (Anforderungserfüllung) |
| M05-102 | 1 | 1 | 2 | 2 | B | – | Qualitätskosten mit Fallfirma, sauber |
| M05-103 | 2 | 1 | 3 | 2 | L | T1-05.01 | Dublette zu 309 (intern/extern Audit); richtige Option „Externe Audits führen zu Zertifikaten“ ungenau (Lieferanten-/Kundenaudit führt zu keinem) |
| M05-104 | 1 | 2 | 2 | 3 | B | T2-03.01 (Software-Test) | Verifizierung/Validierung, sauber |
| M05-105 | 1 | 1 | 2 | 2 | B | – | Stichprobe/Vollprüfung; „50 Arbeitsplätze täglich“ im Pflegeheim wenig realistisch, kein Fehler |
| M05-106 | 3 | 2 | 4 | 3 | B | T1-05.02, T2-03.02 | Check vs. Act, sauber |
| M05-107 | 3 | 2 | 4 | 3 | Ä | T1-05.02, T2-03.02 | **Widerspruch:** Stamm nennt Prüfdatum als Pflichtangabe, `erklaerungLang` „Optional gehören auch Prüfdatum …“ → Prüfdatum aus der Optional-Zeile streichen |
| M05-108 | 3 | 2 | 5 | 3 | B | T1-05.02, T2-03.01 | Qualitätsplanung/-lenkung/-sicherung/-verbesserung |
| M05-109 | 3 | 2 | 4 | 3 | B | T1-05.02, T2-03.02 | freitext Act-Phase, sauber |
| M05-110 | 2 | 1 | 3 | 2 | B | T1-05.01 | erklaeren Audit |
| M05-111 | 2 | 1 | 3 | 1 | B | T1-05.01 | Zertifikat abgelaufen – gute Anwendung |
| M05-112 | 2 | 2 | 3 | 3 | B | T1-05.01, T2-03.02 (Kennzahlen) | Wirksamkeit statt Dokumentenzahl, Stufe 4 berechtigt |
| M05-113 | 3 | 1 | 4 | 2 | B | T1-05.01 | lueckentext ISO 9000/9001/KVP |
| M05-114 | 1 | 1 | 2 | 2 | B | – | lueckentext Qualitätskosten, behalten als einzige freie Eingabe zum Thema |
| M05-201 | 1 | 1 | 1 | 1 | L | – | **Stamm verrät die Lösung** („verzehnfachen sich … mit jeder Phase“, gefragt: eine Phase später); Dublette zu 014 |
| M05-202 | 1 | 1 | 2 | 2 | L | – | Dublette zu 013/308; Stamm verspricht „Definition und Beispiel“, Paare nennen nur Beispiele; `erklaerungLang` Merke **sachlich falsch** („die ersten drei Kategorien zu maximieren“ – interne Fehlerkosten maximieren) |
| M05-203 | 3 | 2 | 4 | 3 | B | T1-05.02 | Planung/Lenkung, Katalog wörtlich |
| M05-204 | 3 | 2 | 4 | 3 | Ä | T1-05.02 | Antwort richtig; `erklaerungLang` **falsch**: „Auditoren – IHK, Kunden, Zertifizierungsstellen“ (IHK auditiert kein QM-System); `erklaerungKurz` Grammatik „Dies ist Qualitätsnachweise“ |
| M05-300 | 2 | 1 | 3 | 2 | B | T1-05.01 | Unabhängigkeit im internen Audit, gut |
| M05-301 | 3 | 3 | 4 | 4 | B | T1-05.02, T2-03.02 (Soll-Ist) | Check-Phase |
| M05-302 | 3 | 2 | 4 | 3 | B | T1-05.02, T2-03.02 | KVP als PDCA-Kette |
| M05-303 | 3 | 1 | 3 | 2 | L | T1-05.01 | **Dublette** zu 004 (gleiche Frage, gleiche Aussage); Distraktorerklärung mit Umlaut-Ersatz („unabhaengig“, „Betriebsgroesse“) und „Doppel-Zertifizierung gibt es nicht“ |
| M05-304 | 2 | 1 | 2 | 1 | L | T1-05.01 | Lücke 1 **mehrdeutig** („soll auditiert werden“ ist auch richtig); Lücke 3 „Zertifikat“ verrät Lücke 1; Dublette zu 008 |
| M05-305 | 3 | 2 | 3 | 2 | L | T1-05.02 | **Dublette** zu 012 (Zweck des Testprotokolls, gleiche Distraktormuster) |
| M05-306 | 3 | 2 | 4 | 3 | Ä | T1-05.02, T2-03.02 | `erklaerungLang` **Fehlschluss**: „Wenn das Problem jetzt auftritt, ist es durch den Benutzer verursacht worden“; Merke übertreibt („kann die Zertifizierung verlieren“) |
| M05-307 | 1 | 1 | 2 | 2 | Ä | – | Distraktor 4 (Audit-/Zertifizierungskosten) **mehrdeutig**: im klassischen Schema zählen Qualitätsaudits zu den Fehlerverhütungskosten (so auch `erklaerungLang` von 202) → Distraktor 4 durch interne Fehlerkosten ersetzen |
| M05-308 | 1 | 1 | 2 | 2 | L | – | Dublette zu 013 (gleiche vier Paare, gleiches Extra wie 202); Paar 4 verrät die Zehnerregel |
| M05-309 | 2 | 1 | 3 | 2 | Ä | T1-05.01 | „mindestens einmal jährlich“ interne Audits – ISO 9001 verlangt „in geplanten Abständen“ → „in geplanten Abständen, meist jährlich“ |
| M05-310 | 1 | 2 | 2 | 3 | Ä | T2-03.01 | **Grammatik-Tell:** „Ein ___ prüft“ – Lösung „Verifizierung“ ist feminin → „Eine ___ prüft“ |
| M05-311 | 3 | 2 | 5 | 3 | B | T1-05.02, T2-03.01 | erklaeren Qualitätslenkung, Katalog wörtlich |
| M05-312 | 1 | 2 | 2 | 3 | B | T2-03.02 (Ursachen von Qualitätsmängeln) | Stichprobe prüft den Prozess, Stufe 4 berechtigt |
| M05-401 | 3 | 2 | 4 | 3 | B | T1-05.02 | mehrfach PDCA-Tätigkeiten |
| M05-402 | 1 | 1 | 1 | 1 | L | – | **Item-Writing-Flaw:** absolute Begriffe nur in Distraktoren („immer niedriger“, „irrelevant“); `erklaerungLang` zählt „Tests“ zu den Präventionskosten (Widerspruch zu 013/114); Dublette |
| M05-440 | 3 | 2 | 4 | 3 | B | T1-05.02 | reihenfolge PDCA; Bezugsfrage für 960/961 |
| M05-461 | 3 | 2 | 3 | 2 | L | T1-05.02 | Dublette zu 006/952 (Phasen im Lückentext); Thema „QM-Begriffe & Normen“ statt PDCA; Verweis 5.1, PDCA steht in 5.2 (`05_Qualitaetssicherung.md` Z. 208) |
| M05-487 | 3 | 1 | 3 | 2 | L | T1-05.02 | Dublette zu 009 (Bild, fehlende Phase); SVG schwächer (zweimal „???“, Klasse `phase-label` ungenutzt) |
| M05-501 | 3 | 2 | 3 | 3 | B | T1-05.02, T2-03.02 | fehlersuche; Fehlerzeile benennt sich selbst („kein Ergebnis dokumentiert“) – leicht, kein Fehler |
| M05-601 | 2 | 2 | 3 | 3 | Ä | T1-05.02 | „IT-Sicherheit-Audit“ → „IT-Sicherheits-Audit“; `erklaerungLang` „Die vier QM-Phasen nach ISO 9001“ → nach ISO 9000 (Begriffsnorm) |
| M05-602 | 3 | 2 | 4 | 3 | Ä | T1-05.02 | Grammatik: „Halbjährliche Audit“ → „Halbjährliches Audit“, „AES-256-Verschlüsseln implementieren“ → „AES-256-Verschlüsselung einführen“ |
| M05-603 | 3 | 2 | 4 | 3 | B | T1-05.02 | PDCA ↔ QM-Funktionen |
| M05-604 | 3 | 2 | 4 | 3 | Ä | T1-05.02, T2-03.02 | **Bewertung:** zwei der drei Pflichtbegriffe („12 Stunden“, „4 Stunden“) stehen im Stamm; dritte Pflicht nur Musterlösungs-Maßnahmen (Knowledge-Base/Template/schulen) → Pflicht auf Phasen/Soll-Ist umstellen, Maßnahmen in Kür |
| M05-700 | 3 | 1 | 4 | 2 | B | T1-05.01 | mehrfach ISO 9001/Qualität |
| M05-701 | 3 | 2 | 3 | 3 | B | T1-05.02 | hotspot Act, SVG geprüft |
| M05-702 | 1 | 1 | 2 | 2 | B | – | matrix Qualitätskosten, gut |
| M05-703 | 2 | 3 | 3 | 4 | B | T1-05.02, T2-02.01 | reihenfolge Testdurchlauf |
| M05-704 | 3 | 3 | 4 | 4 | B | T1-05.02, T2-03.02 | mehrfach Angaben Testprotokoll; Bezugsfrage für 771 |
| M05-705 | 2 | 2 | 3 | 3 | B | T1-05.01, T2-03.02 (Kennzahlen) | QM-Prozesse |
| M05-706 | 2 | 1 | 3 | 2 | B | T1-05.01 | internes Audit, gut |
| M05-707 | 3 | 3 | 4 | 4 | B | T1-05.02, T2-03.02 | mehrfach PDCA/KVP, gut |
| M05-950 | 1 | 1 | 1 | 2 | L | (T2-Risk) | **Ebel fraglich:** „Fehlerkosten-Matrix“ ist kein QM-Begriff, sondern eine Risikomatrix (Häufigkeit × Schaden) – Thema falsch (Qualitätskosten); Element 4 (Uhrzeit ohne Sekunden) ist kein Fehler; Risikomatrix ist in M01/M06 belegt (`pool_query suche Risikomatrix`: M01-950, M06-950/951 u. a.) |
| M05-951 | 1 | 1 | 2 | 2 | B | – | matrix Aufwand/Nutzen von QM-Maßnahmen |
| M05-952 | 3 | 2 | 3 | 3 | B | T1-05.02 | dropdown mit Freitext, Bezugsfrage für 461 |
| M05-960 | 3 | 2 | 3 | 2 | L | T1-05.02 | **Dublette** zu 440 (dieselbe Reihenfolge Plan–Do–Check–Act) |
| M05-961 | 3 | 1 | 2 | 1 | L | T1-05.02 | beschriftung: vier leere, nummerierte Kästen – das Bild trägt nichts, Aufgabe = 440 |
| M05-962 | 3 | 3 | 5 | 4 | B | T1-05.02, T2-03.02 | mtf, Stufe 4, sehr gut |
| M05-963 | 2 | 3 | 4 | 4 | B | T1-05.02, T1-Abn, T2-03.02 | Abweichung trotz „bestanden“, gut |
| M05-964 | 2 | 3 | 3 | 4 | Ä | T1-05.02, T2-02.01 | szenario2 gut; `erklaerungLang` „Ein Fehlermeldung“ → „Eine Fehlermeldung“ |
| M05-770 | 2 | 3 | 3 | 4 | B | T1-05.02, T2-03.02 | Testprotokoll → Check/Act |
| M05-771 | 3 | 3 | 3 | 3 | L | T1-05.02, T2-03.02 | Dublette zu 704; drei Distraktoren mit absoluten/absurden Formeln („Ausschließlich …“, „ohne jede Bedeutung“, „Keine besonderen Angaben“) |
<!-- BEWERTUNG-ENDE -->

## Löschliste (14) – was daran hängt

Geprüft je ID mit `grep` über das Repo ohne `node_modules`/`v2/` (30.11.):
- **Alle 14:** `neu/src/server/fragen-ids.ts` (ERZEUGT von `tools/melde_ids.js` → neu erzeugen; Worker-Datei, `ungepusht.py` zählt sie als Wirkung beim Lerner).
- **`neu/src/fragetypen/eingabe.stichprobe.ts`** (feste Stichprobe, „Wird eine Frage gelöscht … hier ersetzen“): M05-202 (zuordnung), M05-960 (reihenfolge), M05-961 (beschriftung), M05-950 (matrix) → je eine andere ID desselben Typs eintragen.
- **`begriffe_belegt.json`** Eintrag „Testumgebung“ nennt M05-950 nur im Beleg/Abgrenzungstext; der Anker („zwei Pixel“) bleibt poolweit gültig.
- Sets `pool/sets/klausur_k2.json`, `klausur_k3.json`: **keine** der 14.
- Nur historische Protokolle (BEFUNDE_*, Migrationsdateien, Archive): bleiben unverändert.
- Gebiet: alle A3 (496 von 1224 AP1 = 40,52 %, `tools/gebiete_stand.py`); −14 senkt A3 auf rund 39,9 % und hebt die anderen Anteile – der A4-Wächter steigt, nicht fällt.
- Bilder: 487 (bild), 961 (beschriftung), 950 (matrix) – Typ- und SVG-Wächter nach dem Löschen messen.

## Streuung der Skalen (gemessen 30.11. aus der Tabelle oben, Skript `streuung.py` im Scratchpad)

| Nenner | Teil | Ebel 0/1/2/3 | 1–5: 1/2/3/4/5 | Paare gleicher Ebel-Wert | davon von 1–5 getrennt | gegenläufige Paare |
|---|---|---|---|---:|---:|---:|
| alle 73 | AP1 | 0/16/19/38 | 3/15/25/25/5 | 994 | 493 (49,6 %) | 36 |
| alle 73 | AP2 | 0/32/30/11 | 6/29/28/10/0 | 986 | 247 (25,1 %) | 0 |
| 59 verbleibende | AP1 | 0/11/17/31 | 0/11/18/25/5 | 656 | 229 (34,9 %) | 6 |
| 59 verbleibende | AP2 | 0/22/27/10 | 2/20/27/10/0 | 627 | 40 (6,4 %) | 0 |

1–5 je Ebel-Stufe (59, AP1): Ebel 1 → nur 2 · Ebel 2 → 3 (15), 4 (2) · Ebel 3 → 3 (3), 4 (23), 5 (5).
**Lesart:** Der Mehrwert von 1–5 liegt fast nur in der Unterteilung der AP1-Kernfragen; bei AP2 bildet 1–5 die
Ebel-Stufen beinahe eins zu eins ab. ⚠️ Ein Beurteiler, beide Werte zugleich vergeben – das misst die Unterscheidbarkeit
meiner Urteile, keine Reliabilität. **Entscheid (Nutzer, 30.11.): Ebel 0–3 → E084.**

## Umsetzung (30.11., BUILD_LOG 324)

- Gelöscht (14) mit `tools/frage_loeschen.py` (neu, `--probe` 7/7): 103, 201, 202, 303, 304, 305, 308, 402, 461, 487, 950,
  960, 961, 771. `git diff --stat pool/` nach dem Löschen: nur Löschzeilen (449). Stichprobe ersetzt: 202→M05-002,
  960→M06-050, 961→M07-960, 950→M08-347; `fragen-ids.ts` neu erzeugt (1473).
- Geändert (10) mit `tools/opt_ersatz.py` (Feld/Option) bzw. `tools/schluessel_setzen.py` (604): 107, 204, 306, 307, 309, 310,
  601, 602, 604, 964. M05-604: Pflicht jetzt [Knowledge-Base/Ticket-Template/Supporter/Helpdesk] · [Check/messen/Soll-Ist] ·
  [Act/standardisieren/Standard/Zyklus], Kür Plan, Do, Schulung, Lösungszeit, 12/4 Stunden. Zwei Zwischenstände fielen in
  `test_freitext` (themenfremde Durchrutscher 3 bzw. 1: „Lösungszeit“ wirkt über den Stamm „Lösung“), der dritte ist grün.
- Nebenbefund behoben: `schluessel_setzen.py` schrieb unter Windows CRLF (`open(…,"w")` ohne `newline=""`, 1780 von 1780
  Zeilen); jetzt `newline=""`, Datei zurück auf LF, Nullprobe ohne Änderung.
