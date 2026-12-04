# NACHLAUF_BEFUNDE – Hatten alle Befunde Folgen? (04.12.2026, Stand main `1cbcd4a`)

Auftrag (Nutzer): prüfen, ob Befunde liegengeblieben sind. Gelesen: die 33 Dateien in `docs/befunde/` ohne
`BEFUNDE_AUDIT_N46.md` (läuft als A75) und `BEFUNDE_INDEX.md`. Nichts am Pool, Kurs oder Code geändert.

## Wie gemessen – und was nicht

- **Qualitätsrunden vollständig:** jede Ä- und L-Zeile der Tabellen in `QUALITAET_M01`–`M08` gegen den Pool am Stand `30f0589`
  (vor den Runden) und heute: **291 Ä-Fragen alle verändert, 37 L-Fragen alle gelöscht, 0 Ausreißer**; `QUALITAET_FAELLE`
  27 Ä-Teilaufgaben alle verändert. ⚠️ Das belegt „Frage wurde angefasst“, nicht „genau dieser Fix“. Inhaltlich nachgesehen:
  M03-743 („FK03“ weg, `grep "FK0[0-9]" pool/` leer), M06-942 („Cluster/RAID“ weg), M07-117 („IT-Leiter überwacht“ weg), K7 ARP-Marke in Kurs 03.
- **Übrige Dateien:** Suche nach Offen-Wörtern (offen, zurückgestellt, nicht umgesetzt/geprüft/gemessen/gelesen, Kandidat,
  vorgemerkt, später, Entscheidungsbedarf) und Lesen der Fundstellen. ⚠️ Die Dateien wurden **nicht ganz** gelesen; ein offener
  Punkt ohne eines dieser Wörter kann fehlen.

## Liegengeblieben (7)

| Datei | Befund | Stand (gemessen 04.12.) | Vorschlag · Aufwand |
|---|---|---|---|
| ETAPPE3_M07_BEFUNDE A10, F, G | **M03-533** nennt dem Lerner eine interne Frage-ID: „siehe M03-953, das diesen Weg konsequent geht“ | liegengeblieben, dreimal notiert; einzige Frage-ID im Lernertext poolweit (alle Felder ohne `id`, `svg`, `wichtigkeit`) | Satz ersetzen (`tools/opt_ersatz.py`); dazu Wächter „keine `M0x-nnn` im Lernertext“ · **S** |
| BEFUNDE_BEGRIFFE B46 | Abkürzungen **AVE, AWS, AP** „offen gelassen und nicht entschieden“ | liegengeblieben: kein Eintrag in `neu/src/kern/tabellen/abkuerzungen.ts` (`grep -cw` je 0); AVE steht in `pool_m08.json`, AWS in M01–M04. AP1 ist kein Lexikonfall | Nutzer fragen, dann 2–3 Einträge · **S** |
| BEFUNDE_WERKZEUGE (um Z. 241) | Python-Werkzeuge, die ohne `newline=` schreiben (CRLF unter Windows) | teils erledigt (`opt_ersatz`, `schluessel_setzen`, `rotiere`, `apply_batch`); **`verweis_setzen.py:90` und `firmen_umlaut_setzen.py:109` ohne `newline=`** | zwei Zeilen `newline=""` · **S** |
| QUALITAET_M03 Teil 6/10, NACHSCAN_KLASSEN (B-Hinweise) | **„Break-even“** (M03-712/714/715, M02-213) steht in keiner Kursdatei; „gehört zu KURS_ABGLEICH“ | liegengeblieben: `grep -ci break.even 0[1-8]_*.md` = 0, kein Eintrag in `KURS_ABGLEICH.md` | kurzer Absatz in Kurs 03, 3.4 (Wirtschaftlichkeit; Katalogstelle vorher prüfen) · **S** |
| ETAPPE3_M01_BEFUNDE H2 | gerade Apostrophe als Anführungszeichen, „eigener Kosmetik-Durchlauf vorgemerkt“ | liegengeblieben: in 93 Fragen `'…'` in Frage/Erklärung; kein Folgeeintrag in `BUILD_LOG*.md` gefunden | Ersatz durch „…“ mit Skript, Code-/Befehlstexte ausnehmen – oder Nutzer-Entscheid „bleibt“ · **M** |
| COVERAGE Abschnitt 3 (Prio-Liste) | Katalog-Dünnstellen: Medienkompetenz (empfohlen 3–4 Fragen), Kundenbefragung | nur teils gefolgt: Wortsuche im Pool „Medienkompetenz“ 1, „Fragebogen“ 1, „Quellenbewertung/seriöse Quelle“ 1 (Wortzählung, kein Urteil). `TASKLIST_ARCHIV` Z. 687 (18.07.) meldet „keine dünnen Themen“ auf Themenebene | erst gegen den Katalog Teil 1 nachmessen (E087), dann entscheiden; COVERAGE nachziehen · **M** |
| ETAPPE3_M07_BEFUNDE F (C6) | **M04-019** „Schadenersatzforderungen“ ohne Fugen-s | liegengeblieben, kosmetisch (beide Schreibweisen gebräuchlich – angenommen) | bei der nächsten M04-Änderung mitnehmen oder schließen · **S** |

## Die genannten Kandidaten

| Datei | Befund | Stand | Beleg |
|---|---|---|---|
| QUALITAET_M03 | 743 „FK03“ | erledigt | `grep "FK0[0-9]" pool/` leer; E091, BUILD_LOG 345 |
| QUALITAET_M03 Teil 9 | poolweiter Nachscan offen | erledigt | Teil 10 derselben Datei; 5 Zusatz-Ä + K7 in E091 umgesetzt |
| KURS_ABGLEICH | M07-950: Modul 01 nicht gelesen | erledigt | Abschnitt A65 (03.12.): Kurs 01, 1.3 ergänzt |
| BEFUNDE_LERNUNTERLAGE (Z. 508) | ISO 9241-110: Fassung 2020 hat andere Namen | bewusst offen | `QUALITAET_M04.md:35`: kein Ä, Prüfungsaufgaben nutzen die alten Namen (Urteil des Befundlaufs, **kein** Nutzer-Entscheid). Die Katalog-OCR nennt die Norm nicht (`grep 9241` = 0). Lernförderlichkeit (B109) ergänzt |
| BEFUNDE_BUCH_KATALOG (Z. 118) | „Kunden einweisen“: AP1 oder AP2? | erledigt (faktisch) | `QUALITAET_M07` ordnet die Einweisungsfragen T1-07.06 (AP1) zu; kein eigener Entscheid |
| BEFUNDE_WERKZEUGE (Z. 135) | `validate_batch.js` durch `apply_batch.py` abgelöst? | bewusst offen | Werkzeug besteht, README/SCHEMA/`prompts/fragen_batch.md` nennen es; `apply_batch.py` ruft es nicht auf |
| BEFUNDE_WERKZEUGE (Z. 241) | `newline=` bei schreibenden Werkzeugen | **liegengeblieben** | siehe oben |
| BEFUNDE_FAELLE | „OFFEN: DIE INHALTLICHE PRÜFUNG“ | erledigt | „Runde II“ in derselben Datei (27.08.), danach Q9 `QUALITAET_FAELLE` |
| QUALITAET_M06 | „Kurs 7.4“ (Sparten, Prokura, § 54 Abs. 2) | erledigt | E089; Kurs 07 Z. 446, 514, 529 |

## Je Datei – Stand der übrigen offenen Nennungen

| Datei | Befund / offene Nennung | Stand | Beleg |
|---|---|---|---|
| QUALITAET_M01 | 33 Ä, 1 L; Nebenbefund FALL-04-Verweise | erledigt | Pool-Vergleich; FALL-04 zeigt auf 1.1/1.2 |
| QUALITAET_M02 | 19 Ä, 10 L; Nachscans | erledigt | Pool-Vergleich; BUILD_LOG 329 |
| QUALITAET_M03 | 50 Ä + 5 Zusatz-Ä, K1–K7 | erledigt; themengleich 11 bewusst offen | E091; Nutzer 01.12. „11 hinnehmen“ |
| QUALITAET_M04 | 43 Ä, K1–K4 | erledigt; 3 Zusatz-Ä bewusst nicht (Fehlalarm, gemessen) | E090, BUILD_LOG 342 |
| QUALITAET_M05 | 10 Ä, 14 L; FALL-06 nicht geprüft | erledigt | BUILD_LOG 324; FALL-06 in `QUALITAET_FAELLE` |
| QUALITAET_M06 | 39 Ä, Kurs 06 + 7.4 | erledigt | E089, BUILD_LOG 338 |
| QUALITAET_M07 | 52 Ä; Kursbefunde 312/710–714; RTO/RPO-Verweis 461 | erledigt | E088; E089 (Kurs 7.4) |
| QUALITAET_M08 | 45 Ä, 12 L; Lücke M08-615 | erledigt | BUILD_LOG 328; E092 N2 |
| QUALITAET_FAELLE | 27 Ä; N1 FALL-02-e; N2 Kurslücken | erledigt | E092; KF1–KF6 in Paket 2 / A61 |
| NACHSCAN_KLASSEN | 15 Ä, N1–N3, Zweige löschen | erledigt; B-Hinweise bewusst offen (Break-even siehe oben) | E092, BUILD_LOG 350/351; A60 |
| KURS_ABGLEICH | F1–F4, KA/KB/KC/KF, A65-Pool-Punkt M07-117 | erledigt | E092, BUILD_LOG 351/352, A61; M07-117 in `fd2ff29` (BUILD_LOG 361) |
| KURS_ABGLEICH | KA22–KA29 (Kurs 08) | erledigt | A59, BUILD_LOG 356/357; Kurs 08 führt UG, Beständigkeit, Prokura |
| KURS_ABGLEICH | M03-964, M03-772, M05-306, M06-960 | bewusst offen | Nutzer 02.12. (Abschnitt „Umsetzung A61“) |
| ETAPPE3_M01_BEFUNDE | M01-117 Längen-Tell | bewusst offen | Nutzer 27.07. |
| ETAPPE3_M01_BEFUNDE | leere `erklaerungLang` 954/955; M01-003/462 ähnlich | erledigt / bewusst offen | 0 Fragen ohne `erklaerungLang`; Q4 bewertet 003 und 462 mit B. Apostrophe siehe oben |
| ETAPPE3_M02_BEFUNDE | 70 fehlende `verweis`; Firmennamen | erledigt | heute 0 ohne `verweis`; Nachscan `pool_query.js firmen` A 0 · B 0 |
| ETAPPE3_M03_BEFUNDE | M06-542 1.024; Optionsverweise; 29 fehlende `erklaerungLang` | erledigt | 542 nennt MiB/GiB richtig; 0 ohne `erklaerungLang`; verbliebene „Option n“ sind DHCP-Optionsnummern |
| ETAPPE3_M07_BEFUNDE | 50 Verweise, B15/B16, M08-603 | erledigt | 0 ohne `verweis`; Q5 bewertet 401/750/770/771 mit B; M08-603 ohne „Abs. 2“. M03-533 und M04-019 siehe oben |
| ETAPPE3_M08_BEFUNDE | M08-113 Berufsschulzeit „nicht abschließend geprüft“ | erledigt | Q2-Ä (§ 15 BBiG am Wortlaut), BUILD_LOG 328 |
| E3_M01_VERWEISE | M01 ohne Abschnitt; Eisenhower fehlt; Wächter-Empfehlung | erledigt | 0 ohne `verweis`; Kurs 01 führt Eisenhower; 4e2 + `e3_gegenprobe.py` |
| VERWEISE_BEFUNDE | E2 weiche/leere, E3 „falscher Abschnitt“, Doku-Lücken | erledigt | 0 leer; Q-Runden lasen jeden Verweis; Störungs-Management, Serverraum, Art. 33, Einweisung stehen im Kurs |
| BEFUNDE_LERNUNTERLAGE | B108–B119 „Entscheidungsbedarf“ | erledigt (Stichworte im Kurs gefunden: VPN-Architektur, Lernförderlichkeit, Zählschleife, Qualitätskosten, Audits, DIN 69901, Kritischer Weg, Fehlersuche, Open-Source-Merksatz) | `grep` in `0*_*.md`; Etappe VI laut Datei ohne offenen Punkt |
| BEFUNDE_BUCH_KATALOG | UML-Notation (Ermessensfrage); Musterbeleg S. 47 | erledigt | Pool nennt Aggregation (9), Komposition (5); §16 „kein Befund“ |
| BEFUNDE_FAELLE | Wächter lasen Fälle nicht | erledigt | „LOESUNG 1–3“ in der Datei |
| BEFUNDE_LERNFLUSS | `konsole` 0,3 % der Ziehungen, „Kandidat, kein Urteil“ | bewusst offen | `BUILD_LOG_ARCHIV` Z. 12379 „Offene Zahlen ohne Vorschlag“ |
| BEFUNDE_AUDIT | AUD-/N-Punkte | erledigt; Hinweise (NA5, NB4, ND2, ND6, ND7) bewusst offen | Datei „Offen aus den Audits: keine“, Umsetzung BUILD_LOG 117; ND2 Nutzer-Entscheid; N34 T0–T6 fertig |
| BEFUNDE_MELDUNGEN | N1–N4 | erledigt | `BUILD_LOG_ARCHIV` 260 „Pool-Prüfung N1–N4 fertig“; Subnetting ohne Rechner bewusst (Nutzer) |
| BEFUNDE_M04-M06 | Treffer nur im Fließtext | kein offener Punkt gefunden | Wortsuche |
| BEFUNDE_BILDFRAGEN | Hinweise (M03-051, M05-701, M08-335) | bewusst offen | Datei: „kein Befund“ |
| UNTERRICHT_MATRIX | Offene Fragen 1 (`konsole` für WiSo) und 2 (Themenbilanz M09) | erledigt / überholt | M09 aufgelöst; Q2 und E092 N3 zum Typ `konsole` |
| M08_PRUEFLISTE_GESETZE, SORTIERUNG_PRUEFUNGSORDNUNG | keine offenen Nennungen (Wortsuche 0) | kein offener Punkt gefunden | – |

## Zählung (Zeilen der Tabellen, ohne die Kandidatentabelle)

- **liegengeblieben: 7** (5 × S: M03-533, Abkürzungen, `newline=`, Break-even, M04-019 · 2 × M: Apostrophe, COVERAGE-Dünnstellen)
- Dateien mit mindestens einem liegengebliebenen Punkt: BEGRIFFE, WERKZEUGE, COVERAGE, ETAPPE3_M01, ETAPPE3_M07, QUALITAET_M03/NACHSCAN.
- Alle Ä-/L-Listen der Qualitätsrunden sind im Pool angekommen.
