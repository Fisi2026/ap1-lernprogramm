# regeln/pool.md – POOL: Fragen, Verweise, Lehrtext, Spickzettel (Regelkern)

**Wann lesen:** GANZ, Pflicht vor jedem Griff an `pool/*.json`, an eine Frage, einen Verweis, eine Kursdatei `0X_*.md` oder `99_Spickzettel.md`.
**Regelkern** (A156, 21.12.2026): hier steht jede gültige Regel knapp. Anlass, Messung, Wortlaut und Geschichte stehen wörtlich in
`regeln/belege/pool.md` – nur lesen, wenn eine Regel geändert, angezweifelt oder im Einzelfall ausgelegt wird.
`(Beleg: B-pool-<nr>)` zeigt auf den Block dort. ⛔ Neue Regel: Kernsatz hier + Beleg-Block dort am Ende, mit Datum (Wächter 4e21).
Diese Datei trägt keinen Stand (der steht in den zwei Standzeilen von `START_PROMPT.md`). Zahlen mit Datum sind der damalige Messwert.

## 1. Vor jeder Pool-Arbeit
- Je Modul genau eine Datei `pool/pool_m01.json` bis `pool_m08.json`, IDs aufsteigend, Fälle in `pool_faelle.json`; keine Zusatzdateien. `node tools/validate_pool.js` wird sonst rot. (26.12., Beleg: B-pool-34)
- Schreiben darf nur Python in genau dieser Form: `json.dump(..., ensure_ascii=False, indent=2)` + `sort(key=id)` + Schluss-Newline, wie `apply_batch.py --write`. Nie `JSON.stringify` (macht aus `360.0` eine `360`).
  Danach `git diff --stat`: nur die Zeilen der geänderten Fragen. (26.12., Beleg: B-pool-34)
- Korrektur einzelner Felder weiter als Rohtext: Block der Frage mit `raw_decode` abgrenzen (nicht von ID zu ID, siehe Abschnitt 9),
  alten Wert auf GENAU EINE Fundstelle prüfen, `json.loads` als Syntaxprobe VOR dem Schreiben, vorher sichern. (10.09./11.10., Beleg: B-pool-06, B-pool-11, B-pool-12)
- Nach JEDEM Hand-Eingriff `validate_schema` (`apply_batch` prüft nur den äußeren Feldtyp). (27.07., Beleg: B-pool-18)
- Verfahren je Modul: 1. Vorabmessung (`node tools/pool_query.js`) · 2. Batches von 8–12 Fragen VOLLSTÄNDIG ausgeben, einzeln prüfen (Antwort,
  Distraktoren, Längen, Erklärung) · 3. jeden Sachbefund poolweit als Fehlerklasse nachscannen · 4. Bildfragen selbst nachrechnen ·
  5. Befunde vorlegen → Entscheide → EIN Lauf → build → Suiten. (Beleg: B-pool-11, B-pool-12)
- Reihenfolge je Modul: erst Inhalt, dann NEU MESSEN, dann Längen. Gleichstand zählt als Treffer. (Beleg: B-pool-04)
- Vor jeder Löschung fragen „was hängt daran“ – eine Frage kann redundant und trotzdem Bestand sein. (25.08., Beleg: B-pool-01)
- Zeichen-Normalisierung per Regex ist erst fertig, wenn der Diff sie bestätigt. In `rechenassistent`-Fragen ist das Minus INNERHALB von `{…}`
  Formelsyntax und darf nie ersetzt werden (`test_rechner` fängt das). (Beleg: B-pool-11, B-pool-12)
- Arbeitsdateien nach `tools/`, nie in den Wurzelordner: `.assetsignore` schließt `tools/**` aus, aber weder `*.json` noch `*.txt` – eine solche Datei im Wurzelordner geht an den Lerner.
  Den Ungepusht-Guard nach jedem Commit LESEN. (06.09., Beleg: B-pool-10, B-pool-18)
- Gehört `/tmp` einem anderen Benutzer, laufen `check.sh`/`suite.sh` über `CHECK_NM_SPIEGEL`/`CHECK_WORK`/`SUITE_WORK` (Zeile in `TASKLIST.md`). (Beleg: B-pool-03)

## 2. Prüfen und Scannen
- VOR jeder Meldung über den Pool die auswertende Funktion lesen. Die Vorabmessung einer Runde ist selbst ein Messwert; Standzeilen neu ableiten,
  nie aus der Vorgängerzeile fortschreiben. Eine Messung gilt nur für das Gemessene (Beleg „34/34“ galt den Verweiszielen, nicht dem Inhalt). (Beleg: B-pool-03, B-pool-06)
- Fehlerklassen in dieser Reihenfolge suchen: erfundenes Gesetzeszitat · falsche Absatzangabe · Bestand widerspricht sich selbst (auch über Module) ·
  Distraktorerklärung erfindet eine Bedeutung · Zufallsaufgabe bricht erst beim Ziehen · Bild erst im Rendern kaputt · alternde Namen/Jahreszahlen ·
  Fachbegriff verdreht · Aufgabe und Bewertungsschlüssel driften (M04-735) · Verweisziel existiert, der Begriff der Frage fehlt darin. (Beleg: B-pool-03)
- Ein Sachbefund ist ein Verdacht auf eine Fehlerklasse: nach JEDEM fachlichen Befund poolweit nachscannen. (Beleg: B-pool-20)
- Pool-Scans IMMER über das GANZE Frage-Objekt (`json.dumps`: `verweis`, `optionen`, `distraktorErklaerungen`, `musterloesung`, `paare`); bei der
  Bewertung nur prüfen, was der Pool als WAHR behauptet – falsche Optionen sind absichtlich falsch. (Beleg: B-pool-22)
- Eine Korrektur, die nur den Scanner zufriedenstellt, ist keine: die Gegenprüfung darf nicht dieselbe sein, an der sich die Korrektur orientiert hat;
  wer eine Fehlerklasse scannt, sucht auch nach der ZWEITEN Schreibweise. (Beleg: B-pool-19)
- Eine Gegenprobe braucht eine Zusicherung, dass sie stattgefunden hat (`tools/sabotage.sh`). Jeder neue Filter braucht Gegenproben mit bekannter
  Antwort VOR dem ersten Urteil. (07.09., Beleg: B-pool-03, B-pool-06)
- Lehren 07.09.: Was ein Werkzeug nicht AUSDRUCKT, ist nicht geprüft · Lehrtext gegen die MUSTERLÖSUNG schreiben, nicht gegen den Fragetext ·
  wer einen fehlenden Begriff nachträgt, prüft die Nachbarn desselben Themas mit · „Begriff steht in anderem Abschnitt“ ≠ „Verweis falsch“. (Beleg: B-pool-06)
- Die Wächter sind meist klüger: schlägt beim Schreiben neuer Fragen einer an, nicht zuerst den Wächter verdächtigen. Nie das Gebiet raten
  (`apply_batch.py` sagt es). `test_matrix` verlangt: konkrete Zahl je Element · kein Beispielmotiv in mehr als 3 Matrix-Fragen · Kurzerklärung greift
  eine Zahl der Elemente auf. `schluesselbegriffe` ist ein Objekt `{pflicht:[[...]], kuer:[...]}`, `pflicht`-Einträge sind String ODER Liste mit
  mindestens zwei Synonymen. Der Abkürzungs-Wächter liest nur `f.frage` (Spaltenköpfe nicht): ins Lexikon nur nach Nutzer-Entscheid (vorher fragen) oder im Fragetext ausschreiben. (27.07., Beleg: B-pool-18)
- Jeder Pool-Wächter braucht einen „Werkzeug stumm“- und einen ok-Zweig (`check.sh` 4e10, `waechter_zusicherung.py`), keine Ausnahmeliste. Zwei
  Prüfungen heißen beide `4e2` – bekannt, Umbenennen wäre ein Entscheid. (10.09., Beleg: B-pool-06)

## 3. Längen (Antwortoptionen)
- mc-Poolfragen in den Modulen aus `laengen_ausnahmen.json` `rang_fenster.module` (seit 14.12.2026 M01–M08): richtige Antwort auf jedem Längenrang 1–4
  in 10–40 % der Fragen, Rang 1 höchstens 1,15 × längster Distraktor. Vor jeder Längenänderung `node tools/pool_query.js laengen`. `apply_batch.py`
  lässt dort „richtige = längste“ bis 1,15 × zu und prüft die Rangverteilung inklusive Batch. (11.12., Beleg: B-pool-28)
- Die 3-%-Schwelle „richtige = längste“ und die Rang-2-Ratsche gelten nur noch für ein künftiges Modul außerhalb des Fensters: Ratsche Ziel 3,0 ·
  Schwelle 3,0 (`test_didaktik.js`), NUR SENKEN, NIE ANHEBEN; der Nenner enthält Fall-Teilaufgaben, Stufenlücken und Gebietsanteile lesen nur `FRAGEN`. (27.08./11.12., Beleg: B-pool-04, B-pool-28)
- mc-Fall-Teilaufgaben (B86, gilt weiter): kein Längen-Tell – ein Distraktor ist LÄNGER als die richtige Antwort, höchstens 1,15 × (`test_didaktik.js` prüft für Fall-Teile: kein einziger Tell, Gleichstand zählt – strenger als die Ratsche). (Beleg: B-pool-03, B-pool-28)
- Der Tell entsteht beim Schreiben von selbst: VOR dem Einsortieren messen (`tools/apply_batch.py` weist zurück, Fenster-Module siehe oben). (Beleg: B-pool-17)
- Angleichen nicht übertreiben (Gleichstand ±15 %, der Wächter meldet Überlänge nicht); NIEMALS die richtige Antwort kürzen. (Beleg: B-pool-21)
- Stehen lassen, nicht melden (Nutzer-Entscheide 27./28.07.; die Länge steckt in der Sache; `check.sh` hält Prosa und `laengen_ausnahmen.json` bündig):
  **16 IDs BLEIBEN ABSICHTLICH STEHEN**: M01-117 · M02-017 · M02-301 · M03-001 · M03-002 · M03-018 · M03-020 · M03-715 · M04-308 · M04-317 ·
  M06-002 · M06-008 · M06-011 · M06-306 · M06-307 · M07-008. M04-317 ist ein Fehlalarm (DHCP-Option). (Beleg: B-pool-04, B-pool-06)
- Die richtige Antwort steht oft auf Platz 1 (71 %): kein Problem, die Optionen werden beim Anzeigen gemischt – nicht „reparieren“. (Beleg: B-pool-23)

## 4. Lehrtext, Verweise, Belege
- Lernunterlagen sind Bestand (Ziel der Verweise); `begriffe`, `zitate`, `firmen`, `kontext`, `suche` lesen sie mit. Wer einen Pool-Fehler behebt,
  sieht im Lehrtext nach. (27.08., Beleg: B-pool-03)
- Wer einen Fachsatz im Lehrtext anfasst, liest die Fragen dazu (`pool_query.js suche`) und sucht denselben Satz im Spickzettel. (02.09., Beleg: B-pool-14)
- Wer einen Fachfehler korrigiert, trägt den Begriff in `begriffe_belegt.json` ein. (27.08., Beleg: B-pool-03)
- Ein Anker prüft den Wortlaut, den er kennt, nicht die Aussage: Nachbarlisten so kurz wie möglich, Ursache messen statt vermuten. Den Anker nach dem
  Wort wählen, das AN der Fehlerstelle steht; `fenster: 0` fällt still auf 200 zurück; am Ur-Zustand gegenproben, BEVOR korrigiert wird, und erst
  eintragen, wenn die Gegenprobe die Fundstelle MELDET (0 → 1 → 0). (31.08./11.10., Beleg: B-pool-13, B-pool-26, B-pool-27)
- Ein Verweisziel kann existieren und leer sein (`verweis` prüft nur die Existenz): `python3 tools/e3_gegenprobe.py --alle`. Ziel da und Begriff drin
  heißt noch nicht richtig. (31.08., Beleg: B-pool-14)
- Vor jeder neuen Lehrtext-Runde `python3 tools/e3_gegenprobe.py --streng` – die nur gezählten Einzel-Kandidaten mitlesen (B136). (Beleg: B-pool-03)
- Titel ≠ Inhaltsverzeichnis: ein Abschnitt kann ein Thema, das der Titel nahelegt, nicht führen – es steht woanders (M03 3.1/3.2/3.3). (Beleg: B-pool-15)
- Ein Abschnitt mit dünnem Inhalt ist trotzdem der richtige: „kein Fundort“ ≠ „zu wenig Inhalt“. (Beleg: B-pool-16)
- 42 Verweise nennen absichtlich mehrere Abschnitte („3.1 und 3.3“) – kein Fehler. Anker ist die Kursdatei, nie die Mehrheit der Fragen (die kann
  falsch sein). Keine Hochrechnung aus einem Modul. Messen `pool_query.js verweise [modul]`, setzen `tools/verweis_setzen.py --batch <datei>`. (Beleg: B-pool-11, B-pool-12)
- `inhaltstraeger.json` ist Pflicht: jede Zelle `gelesen` oder `nein: <Grund>` (`check.sh` 4e7 zählt nach). (Beleg: B-pool-03)
- Freitext: je mehr Freitextfragen in EINEM Thema, desto enger der Trennschärfe-Wächter (`test_freitext`, Grenze 60) – Grenze nicht anheben,
  Pflichtbegriffe schärfen. Die Kür ist die zweite Hälfte der Schwelle; ein Pflichtbegriff wirkt über seinen STAMM. (09.09., Beleg: B-pool-02, B-pool-11, B-pool-12)
- `test_freitext`: themenfremde Paare = Fehler (0), Paare desselben Feinthemas = Hinweis mit Zahl (Stand 09.09.: 2) – steigt sie, wachsen zwei zusammen. (Beleg: B-pool-02)
- Grenze 6 und Ziffernsperre der Tippfehler-Toleranz sind gemessen: vor jeder Lockerung neu messen. (04.08., Beleg: B-pool-11, B-pool-12)

## 5. Bilder und Firmennamen
- Wer eine Grafik ändert: `pool_query.js svg` UND ansehen (`python3 tools/svg_bilder.py --id <ID>`). Wer eine Bildfrage prüft, rendert sie – die
  SVG-Wächter (`check.sh` 4e9) prüfen nie, ob das Bild die Frage BEANTWORTET. (07.09., Beleg: B-pool-03, B-pool-08)
- Beim Prüfen auf Vollständigkeit `svg` mitlesen (M08-335: der Aufgabentext steht dort). (Beleg: B-pool-08)
- Firmennamen mit Umlauten: messen `pool_query.js firmen`, setzen `tools/firmen_umlaut_setzen.py`; `check.sh` 4e3 meldet Rückfall als FEHLER,
  Ausnahmen stehen im Werkzeug. (25.08., Beleg: B-pool-08)

## 6. Externe Maßstäbe und Mengenaussagen
- Pflicht vor JEDER Ergänzung aus Katalog oder Buch: MASSGEBLICH ist der Prüfungskatalog, nicht das Lehrbuch (er führt die Lernfeld-Zuordnung amtlich).
  Gegen die geparste Struktur messen (`tools/katalog/abdeckung.py`, Daten privat in `../Buch/katalog`), nicht per `grep`. Sein Anhang ist Referenzmaterial,
  kein Umfangsverzeichnis – aus der Anwesenheit dort folgt nichts. (Beleg: B-pool-05, B-pool-09, B-pool-10)
- Eine Lücke gegenüber einer Quelle ist keine Lücke bei uns: vor jeder Ergänzung im Katalog nachschlagen UND den Teil (AP1/AP2) prüfen. (04.09., Beleg: B-pool-10)
- Das Lehrbuch (LF1-5) liegt außerhalb des Repos, deckt nur die Grundstufe, ist OCR: was eine Änderung auslöst, am Seitenbild bestätigen (`buch.py bild`);
  seine Ankerläufe sind ausgeschöpft. Das Buch kann falsch sein (B127): bei Widerspruch entscheidet die SACHE. Anker-Abgleich (Normen, Paragrafen,
  Fristen) trägt, Prosa-Abgleich nicht. (Beleg: B-pool-10)
- Vor JEDER Mengenaussage den Nenner benennen (Fälle: `json.dumps` zählte Felder statt Fragen · Stufen-Knappheit gilt je Thema, nie global · zwei
  verschiedene Nenner in EINEM Bericht). (09.09., Beleg: B-pool-10)
- Kandidatenfilter übersehen auch Lücken: in jeder Inhaltsrunde alle Katalogpunkte des Bereichs zusätzlich gegen `frage`/`optionen`/`paare`/
  `musterloesung` scannen; Fehlalarme UND verschluckte Treffer prüfen. (10.10., Beleg: B-pool-24, B-pool-25)
- Gebietsverteilung und A4-Vorrat: Zahlen nicht von Hand, nachrechnen mit `tools/gebiete_stand.py` (Block in `docs/befunde/SORTIERUNG_PRUEFUNGSORDNUNG.md`, 4e2b3). (Beleg: B-pool-03, B-pool-11, B-pool-12)
- Startlast: drei Viertel waren die Pool-Datei – die Poolgröße kostet Übertragung, keine Rechenzeit; der Gerätewert bleibt offen und wird NICHT nachgefragt. (27.07., Beleg: B-pool-11, B-pool-12)

## 7. Gemessen, verworfen oder durch – NICHT erneut vorschlagen, nachprüfen oder neu anfangen
- Durch: E3 (`verweis`-Ziele), doppelte Frage, M09-Auflösung und M09-Tabu (Kategorie bleibt) · Trennschärfe-Runde · Q1–Q3 · Etappe 3 (M01–M03, M07, M08) und
  poolweiter Längengriff · W1 „Werkzeuge, Wächter, Aufräumen“ (A–E; E1/E4 und F1/F2 gemessen und gestrichen) · Stufe-3/4-Lücken · `lueckentext` 6 → 12 ·
  alle 96 Bildfragen gerendert · 37 Firmennamen. (Beleg: B-pool-01, B-pool-02, B-pool-03, B-pool-04, B-pool-06, B-pool-08)
- Sieben gemessene Punkte: 1. die 96 `svg`-Fragen · 2. Katalog-Abdeckung und `--streng` · 3. Wächter Lehrtext↔Pool (G2, verworfen, ~200 Ausnahmen nötig;
  und überhaupt kein Wächter aus den fünf Lehren vom 07.09.) · 4. Dubletten-Filter über Wortüberlappung (misst Vokabular, nicht Aussage; `gradeTeilpunkte` kann das,
  `test_freitext` tut es) · 5. „A4 ist knapp“ (widerlegt) · 6. Stufe-4-Vorrat (kein Ausbau nötig) · 7. Modul-Abweichung der Lernfluss-Probe
  (M08 −5,9 Punkte ist Sollwert der Relevanzgewichtung, Gegenprobe `--ohne-relevanz`). (07.–10.09., Beleg: B-pool-03, B-pool-06)
- War der Griff getan, gibt es keinen Plan: keine Etappe erfinden, sondern MESSEN und vorlegen: `pool_query.js duenn|typen|stufe <1-4>` · `gebiete_stand.py` ·
  `probe_lernfluss.js <kopie> 60 50 --antworten 0.8 --kette` (misst die alte App aus `referenz/`, nicht den Neubau). Stand 10.09.: kein Handlungsbedarf am Pool; offen, keine Befunde: drei
  dünnste A3-Feinthemen (M04 WLAN & VPN, M04 GUI-Entwurf, M06 SbD), M05, Typ `konsole`. M08-Themen sind B3/AP2 – Dünne dort kein AP1-Befund. (Beleg: B-pool-06)
- M01 hat für „Meilenstein“ fast keinen Lehrtext – dort DIN 69901. M08 hat Kurs 08 (seit 02.12., E092); frühere Messungen galten dem Stand ohne. (Beleg: B-pool-06)

## 8. Nutzer-Entscheide – NICHT erneut vortragen
- Alle Entscheide vom 04./24./25.08. sind gefallen und umgesetzt. (Beleg: B-pool-08)
- 03./04.09.: Die Rechte am Lehrbuch liegen vor, auch für den Wortlaut – Urheberrecht nicht erneut aufwerfen. KEIN `buchbeleg`-Feld im Pool (Kursdateien
  bleiben einziges Verweisziel, Buchbelege nur in Protokollen). Die öffentliche Abrufbarkeit der App ist einmal benannt, die Entscheidung liegt beim Nutzer. B126 (Art. 33/72 h) und B129 (PAP/Struktogramm) stehen lassen. (Beleg: B-pool-08)
- 27./28.07.: „IHK-Standard“ = DIN 69901 · Eisenhower im Feinthema Risiko & Stakeholder · Umlaute auch in Firmennamen · Längengriff abgeschlossen ·
  CI auf `@v6` · Positionsverweise als Inhaltszitat. (Beleg: B-pool-08)

## 9. Fragen schreiben oder umschreiben (Große Prüfung Dezember 2026)
Aufträge an Agenten: `prompts/fragen_batch.md`. Felder je Typ: `SCHEMA.md`.
**Ablauf**
- `node tools/pool_query.js suche <Motiv>` (gibt es die Frage schon?) → schreiben → `node tools/fragenwerkstatt.js --batch <datei>` ohne FEHLER, jedes LESEN von Hand beurteilt →
  ein anderer Agent löst die Frage blind → eintragen. Das Werkzeug prüft Form und bekannte Muster, nie die Fachlichkeit. (22.12., Beleg: B-pool-29)
- Eintragen mit `apply_batch.py --write` oder als Textblock an der sortierten Stelle. `git diff --stat` darf bei neuen Fragen nur Einfügungen zeigen.
  Manche Fragen führen `verweis` vor `id`: Objektgrenzen mit `raw_decode` bestimmen. (22.12./26.12., Beleg: B-pool-29, B-pool-34)
- Danach `bash tools/suite.sh didaktik matrix gantt freitext wirtschaft`; bei Texten mit „§“ zusätzlich `node tools/pool_query.js zitate`. (22.12., Beleg: B-pool-29)
**Frage und Antworten**
- Jede Frage steht für sich: keine Anspielung auf andere Fragen, kein „erste Aussage“ (Optionen werden gemischt), kein Datum mit Jahr, das veraltet. Teile eines Falls nennen nie das Ergebnis eines früheren Teils. (Beleg: B-pool-30)
- Alles, was die Lösung braucht, steht in der Frage: Maßstab beim Bewerten, Rundung, Umrechnung (1.000 oder 1.024), Schreibweise mehrerer Werte in einer Zelle, Startindex, Erklärung eines Hausbegriffs. (Beleg: B-pool-30)
- Die Lösung verrät sich nicht durch Wortlaut der Frage, Artikel vor der Lücke, Verb (kauft, mietet), Klammer oder Doppelpunkt nur bei der richtigen Option, „weil“ nur bei den falschen, eine zweite Lücke,
  nicht anklickbare Kästen oder „alle bis auf eine“. Probe: Optionen ohne die Frage lesen. (Beleg: B-pool-30)
- Jede falsche Option allein als Wahr/Falsch-Satz lesen, besonders nach dem Streichen einer Begründung: Stimmt sie für sich, ist sie keine falsche Antwort. Vertauschbare Lücken und gleichwertige Etiketten vermeiden. (Beleg: B-pool-30)
- Rechenfrage: den typischen Fehler mitrechnen; er muss ein anderes Ergebnis geben, und das Ergebnis darf nicht schon in der Aufgabe stehen. Übliche andere Wege in `wege` eintragen (7 · 30 statt 7 · 0,30). (Beleg: B-pool-30)
- Erklärung: sagt den Grund, nicht „unterscheiden sich in …“; jede Fehlererklärung gehört zu ihrer eigenen Option; nichts erklären, was nicht zur Auswahl steht. Merksätze mit „immer“ oder „nie“: erst die Ausnahme suchen. Behauptet sie, ein Testwert finde einen Fehler, das durchrechnen. (Beleg: B-pool-30)
**Bewertung offener Antworten** (`punkteliste`, `schluesselbegriffe`)
- Nur verlangen, was die Frage verlangt, und nichts belohnen, was schon in ihr steht: Fragetext als Antwort durchschicken, er darf keinen Punkt bringen. Den Inhalt verlangen, nicht die Überschrift. (Beleg: B-pool-31)
- Je verlangter Nennung ein eigener Kernpunkt, zwei Gruppen teilen kein Wort. Bei „zwei Chancen und zwei Grenzen“ nie vier Kernpunkte einer Art anlegen. (Beleg: B-pool-31)
- Je Frage drei richtige und zwei falsche Antworten durchschicken, je Begriff einen falschen Satz mit demselben Wort. Die Bewertung vergleicht Wortanfänge („Vertrag“ trifft „vertraulich“), kennt keine Reihenfolge und überliest „nicht“, „nur“, „auch“, „nach“ in
  Mehrwort-Begriffen; direkt nach „kein“ oder „nicht“ zählt ein Begriff nicht, die Verneinung also als eigenen Begriff eintragen („keine Zinsen“). (Beleg: B-pool-31)
- Zahl mit Einheit in beiden Schreibweisen („16 TB“, „16TB“); bei Konsolenbefehlen übliche Schalter und Zweitbefehle prüfen; bei Diagrammen und Struktogrammen eine blind geschriebene Lösung bewerten lassen. (Beleg: B-pool-31)
**Tipp** (Feld `tipp`, höchstens 160 Zeichen)
- Nennt den Denkweg oder die Formel, nie die Lösung. Gegen alle Optionen halten: Passt er nur zu einer, streicht er welche oder zählt er Kernpunkte auf, ist er zu deutlich. Keine Warnung vor Signalwörtern,
  keine Zahlen bei Fragen mit `variablen`, nicht in Fällen. Prüfen: `node tools/tipp_regeln.js --stand`. (Beleg: B-pool-32)
**Fachfallen, die mehrfach vorkamen** (vor dem Schreiben zum Thema nachsehen)
- Recht: Datenschutzbeauftragte beraten, der Betriebsrat bestimmt mit · GmbH und AG haben keinen „Inhaber“ · keine feste Zahl an Abmahnungen · Tarifbindung braucht beide Seiten · Abnahme wirkt auch ohne Unterschrift ·
  Wartung kann Werkvertrag sein · GPL-Quellcode steht den Empfängern zu. (Beleg: B-pool-33)
- Technik: Watt ist Leistung, Verbrauch steht in kWh · Zutritt (Gebäude), Zugang (Anmeldung), Zugriff (Daten) · APFS und Btrfs arbeiten mit Copy-on-Write · ohne Kabel keine 169.254-Adresse · ein IDS sieht nur sein Segment. (Beleg: B-pool-33)
- Bild: `viewBox` mindestens 5 Einheiten größer als der letzte Kasten; Maße und Winkel im gerenderten Bild gegen die Lösung halten. „✗ Keine …“ in Kurs und Spickzettel sagt das Gegenteil. (Beleg: B-pool-33)
