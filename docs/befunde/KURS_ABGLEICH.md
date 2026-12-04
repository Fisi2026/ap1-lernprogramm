# KURS_ABGLEICH – Kurs 01–08 und Spickzettel gegen die geänderten Fragen (Regel B106), 01.12.2026, gmail (Cloud-Orchestrator)

**Was:** Arbeitspaket 3 des Laufs vom 01.12.2026. Lehrtext (`0X_*.md`), `99_Spickzettel.md` und `WISO_SPICK_M08.md` gegen die als richtig
gewertete Aussage (Musterlösung, richtige Option, Erklärungen, Verweis) **aller Ä-Fragen aus `QUALITAET_M01`–`M08`** (291 Ä) und der
Fälle (`QUALITAET_FAELLE.md`) gelesen. **Nichts davon ist umgesetzt** – Kursänderungen und neue Klassen entscheidet der Nutzer.

**Wie:** drei `entwurf`-Agenten (Sonnet) parallel, je ein Kursblock, nur Lesen, Ausgabe in eine Kopie (`_to_delete/helfer/kurs/abgleich_A|B|C.md`);
Abschnitt KF aus der Fälle-Runde selbst. Agenten-Ergebnis ist Entwurf (Skill `fisi:agenten-orchestrierung`): **Stichprobe selbst
nachgemessen** (Kurszeile mit `sed -n`, Pool mit `pool_query.js frage`): KA16 (Kurs 05 Z. 79 „10 €“ gegen Tabelle 1 €) ✔ · KA23
(`WISO_SPICK_M08.md` Z. 50 „ohne kaufmännische Organisation“ statt § 1 Abs. 2 HGB „erfordert“) ✔ · KB16 (Spickzettel Z. 104 GPL ohne
Weitergabe) ✔ · KB17 (Kurs 04 Z. 650 Failover-Lastenausgleich gegen M04-319) ✔ · KC10 (Kurs 07 Z. 1098 Cross-Selling = „Upsell“) ✔ ·
KC15 (M07-016: Pflicht-Gruppe „Nachfolgeaufträge/Kundenbindung“ steht noch, obwohl `QUALITAET_M07` sie in die Kür legt) ✔.
Die übrigen Befunde sind **ungeprüfte Entwürfe** mit Kurs-Zeile und Pool-Zitat; vor dem Umsetzen je Befund nachmessen.

**KC15 gemessen (nicht umgesetzt):** Gruppe 3 von M07-016 in die Kür verschoben → `bash tools/suite.sh freitext` rot: „Themenfremde
Musterlösung gilt nie als richtig – 4 Durchrutscher bei M07-016“ (auch mit Ersatzgruppe [Verbesserungsmaßnahmen, Maßnahmen, besser]).
Zurückgesetzt (`git checkout`), Suite wieder 38/38. Die Ä aus E088 ist darum nur zur Hälfte umsetzbar – Frage an den Nutzer (unten F3).

## Für den Nutzer (Auswahl; je Befund steht unten die (Empfohlen)-Option mit Beleg)

- **F1 – Fachfehler im Lehrtext selbst (Klasse „Fachbegriff verdreht“, Kursänderung):** KA16 Kurs 05 Z. 79 (10 € → 1 €), KA17 Kurs 05 Z. 259,
  KA23 `WISO_SPICK_M08.md` Z. 50, KB16 Spickzettel Z. 104 (GPL), KB17 Kurs 04 Z. 650 ↔ M04-319 (hier ist der **Pool** zu eng, nicht der Kurs),
  KC10 Kurs 07 Z. 1098, KC7/KC19/KC20 (Kurs 06 Z. 264, Kurs 07 Z. 106, s. u.). **(Empfohlen) alle als ein Kurs-Paket mit Spickzettel
  umsetzen** – Beleg: je Befund die zitierte Kurszeile gegen die Pool-Aussage; Preis: ein Lauf mit `check.sh` (Verweisziele 4e2) und
  `e3_gegenprobe.py --streng`.
- **F2 – Begriff fehlt im Verweisziel (B90/B91):** u. a. KA1 Gantt-Raute, KA9 Nachfragemonopol, KA11 Englisch-Wortschatz, KB4–KB8, KC11–KC13
  (§ 640 Abs. 3, Beweislast, Verzugsrechte), KF1–KF6 (Fälle). **(Empfohlen) Kurs ergänzen, nicht Fragen kürzen** – Beleg: Lehre B106
  „Lehrtext gegen die Musterlösung schreiben“ (`regeln/pool.md`); Preis: Kursdateien wachsen.
- **F3 – M07-016 (KC15):** (Empfohlen) **Kurs 7.7 Z. 1004 „Nutzen“ um „stärkt die Kundenbindung und damit Nachfolgeaufträge“ ergänzen und
  die Pflicht-Gruppe stehen lassen** – Beleg: Verschieben in die Kür macht `test_freitext` rot (oben). Alternative: neue dritte
  Pflicht-Gruppe suchen, die themenfremde Antworten trennt (Preis: Probe je Kandidat mit `suite.sh freitext`).
- **F4 – M08 ohne Lehrtext (KA22):** 29 der 45 M08-Ä-Fragen haben keinen Lehrtext; „M08 hat ABSICHTLICH keine Kursdatei“ (Entscheid
  24.08., `regeln/pool.md`) – **kein Befund ohne neuen Entscheid**; nur KA23 (Fachfehler) gilt.


## Aus der Fälle-Runde Q9 (selbst gelesen, `QUALITAET_FAELLE.md`)

Begriffe, die eine Fall-Teilaufgabe als richtig wertet und die im (jetzt richtigen) Verweisziel nicht stehen (Klasse B90/B91). Gemessen mit `grep -n -i` in der Kursdatei.

- **KF1 – Kurs 03, 2,4-GHz-Kanäle 1/6/11 (FALL-08-a).** `grep "1, 6 und 11\|1/6/11" 03_*.md` = 0; nur Z. 606 „2,4 GHz … weniger Kanäle“. (Empfohlen) In 3.3 (WLAN, nach Z. 606) einen Satz: „Im 2,4-GHz-Band liegen die Kanalmitten 5 MHz auseinander, ein Kanal belegt rund 20 MHz – überlappungsfrei sind nur 1, 6 und 11.“ Beleg: FALL-08-a erklaerungKurz. Alternative: stehen lassen (Preis: Verweis führt ins Leere für die abgefragte Regel).
- **KF2 – Kurs 03, PoE-Stufen (FALL-08-b).** `grep "802.3at" 03_*.md` = 0; Z. 61–63 nennen PoE nur allgemein. (Empfohlen) Z. 63 um die Stufen ergänzen: „802.3af 15,4 W am Port / 12,95 W am Gerät · 802.3at (PoE+) 30 / 25,5 W · 802.3bt bis 90 / 71,3 W; ausgelegt wird nach dem Wert am Gerät.“ Alternative: Teilaufgabe auf „PoE ja/nein“ vereinfachen (Preis: Fall verliert die Rechenstufe).
- **KF3 – Kurs 06, Zurechenbarkeit (FALL-03-b).** `grep -i Zurechenbarkeit 06_*.md` = 0; 6.1 Z. 18 führt nur CIA. (Empfohlen) In 6.1 nach der CIA-Tabelle: „Erweitert kommen Authentizität und Zurechenbarkeit (Verbindlichkeit) hinzu – Protokolle, persönliche Konten, Zeitstempel weisen nach, WER gehandelt hat.“ Alternative: Paar in FALL-03-b auf ein CIA-Ziel umbauen (Preis: Fall verliert die häufige Verwechslung Protokoll ↔ Integrität).
- **KF4 – Kurs 07, Wiederherstellungszeit und Beweislast (FALL-07-c/d).** `grep -i "Wiederherstellungszeit\|Beweislast" 07_*.md` = 0. (Empfohlen) 7.1 SLA-Zeile (Z. 40–55) um „Reaktionszeit = Beginn der Bearbeitung, Wiederherstellungszeit = Betrieb wieder verfügbar“ ergänzen und 7.6 „Rechtliche Bedeutung des Abnahmeprotokolls“ (Z. 735) um „Beweislast für Mängel geht auf den Besteller über“. Alternative: nur 7.6 (Preis: SLA-Teil b/c weiter ohne Lehrtext).
- **KF5 – Kurs 05, Testfall (FALL-06-b).** `grep -i Testfall 05_*.md` = 0 (nur „Testprotokoll“). (Empfohlen) 5.2 „Testprotokoll für Arbeitsplatzeinrichtung“ (Z. 221) um die Bestandteile eines Testfalls ergänzen (Vorbedingung, Eingabe, erwartetes und tatsächliches Ergebnis; bestanden = Ist gleich Soll). Alternative: stehen lassen.
- **KF6 – Kurs 04, Einführungsplanung/Datenübernahme (FALL-01-e) und Grenzfälle/sprechende Namen (FALL-09-d).** `grep -i "Altdaten\|Datenübernahme\|sprechend\|Grenzf" 04_*.md` = 0. (Empfohlen) Für FALL-09-d einen Absatz in 4.6 „Debugging und Fehlerarten“ (Z. 981): sprechende Bezeichner, Grenzfälle (leere Liste, ein Element, Höchstwert), Eingaben abfangen, Testfälle mit festem Soll. FALL-01-e: Verweis auf Kurs 01 1.1 „Projektphasen“ umhängen statt Kurs 04 zu erweitern (Preis: Kurs 01 nennt Wasserfall-Phasen, nicht Einführung). Alternative: beides stehen lassen.

## Befundentwurf „Kurs gegen Pool“ (B106) – Abgleich A

Gegenstand: Kursdateien 01, 02, 05, 99_Spickzettel (M01, M02, M05) und WISO_SPICK_M08.md (der einzige M08-Lehrtext; im 99_Spickzettel gibt es kein Modul 08). Grundlage: alle 107 Ä-Zeilen aus docs/befunde/QUALITAET_M01/M02/M05/M08.md, gelesen gegen die aktuelle Pool-Fassung (Musterlösung bzw. richtige Option, erklaerungKurz/Lang, distraktorErklaerungen, verweis).
Nicht erneut gemeldet: alles, was schon umgesetzt ist (z. B. Magisches Dreieck, Aufwand-Nutzen-Matrix, Faustregel 5 % stehen jetzt im Kurs 1.2).
Lesetiefe: M01-501/502/503 (nur ASCII-Umlaute), M02-002/117 (Stamm-/SVG-Korrektur), M08-308 und M08-335 (nur Umlaut bzw. SVG) wurden nicht im Pool-Wortlaut gelesen, nur die Befundzeile. M08-335 steht deshalb in KA28 als „angenommen“.

---

### Kurs 01 – Projektmanagement (inkl. Spickzettel M01)

### KA1 – Gantt-Lesen: Raute, Dauer 0, Lücke, Überlappung stehen nicht im Kurs (M01-103, 484, 487, 513, 514)
- Kurs 01:63–66: „Balkendiagramm: y-Achse = Vorgänge, x-Achse = Zeit / Visualisiert Dauer, Abhängigkeiten, Meilensteine (wichtige Etappenziele)“. Das ist der gesamte Gantt-Abschnitt; das Verweisziel „1.1 – Gantt-Diagramm (lesen)“ ist damit dünn.
- Pool M01-103 (richtige Option): „… Ereignis oder Deliverable zu einem festen Termin … dessen Dauer null ist“; erklaerungLang: „Im Gantt-Diagramm wird er als Raute (Diamant) dargestellt.“ M01-484: „die LÜCKE zwischen zwei Balken und die GESAMTDAUER“ (Lücke ≠ Summe der Balken). M01-513/514: „Überlappung“ im Balkenplan.
- Warum: Der abgefragte Begriff (Meilenstein ohne Dauer, Raute, Lücke gegen Gesamtdauer, Überlappung) steht im Verweisziel nicht; er steht nur im 99_Spickzettel Z.20–24. Wer nur den Kurs liest, kann die fünf Fragen nicht herleiten.
- Vorschlag:
  - (Empfohlen) Kurs 1.1 „Gantt-Diagramm“ um vier Zeilen aus dem Spickzettel ergänzen: Meilenstein = Raute, Dauer 0; Abhängigkeitspfeil; Überschneidung nur bei gemeinsamen Zeitabschnitten; Lücke ≠ Gesamtdauer. Begründung: B106 verlangt, dass das Verweisziel die Aussage trägt; der Text liegt schon im Spickzettel, ist also nur umzuziehen. Preis: Kursdatei ändern, Spickzettel-Dopplung bleibt (gewollt, kompakt).
  - Alternative: Verweise der fünf Fragen auf „Spickzettel Modul 01“ umstellen. Preis: Der Spickzettel ist kein Lehrtext, der Verweis wirkt im Programm schwächer; fünf Pool-Einträge ändern.

### KA2 – Spickzettel widerspricht dem Puffer-Lesen aus dem Balkenplan (M01-487)
- 99_Spickzettel:24: „Gantt zeigt Zeit und Auslastung anschaulich, aber **keine Puffer und keinen kritischen Weg** – dafür der Netzplan“.
- Pool M01-487 (Lücken-Lösung 5 und 22): „Zweig A hat dadurch einen Puffer von ___ Tagen“; erklaerungLang: „Zweig B hat KEINEN Puffer und liegt auf dem kritischen Weg“; Stamm nennt die Abhängigkeit („Die Client-Verteilung kann erst beginnen, wenn BEIDE Zweige fertig sind“).
- Warum: Der Spickzettel sagt „zeigt keine Puffer / keinen kritischen Weg“, die Frage verlangt Puffer und kritischen Weg aus dem Balkenplan. Ohne Zusatz widerspricht sich das für Lernende.
- Vorschlag:
  - (Empfohlen) Spickzettel Z.24 ändern: „Gantt zeigt Puffer und kritischen Weg nur, wenn die Abhängigkeiten bekannt sind (Pfeile oder Text); berechnet werden sie im Netzplan.“ Begründung: trifft beide Seiten, die Frage bleibt unverändert, die Zahl der Änderungen ist minimal. Preis: Merksatz wird länger.
  - Alternative: Frage 487 auf „Zweig A endet früher als Zweig B“ umstellen und Puffer/kritischer Weg streichen. Preis: schwächt eine Frage, die laut Befund fachlich stimmt.

### KA3 – Risikomatrix: Quadrant → Maßnahme ist im Kurs nicht festgelegt (M01-702; Berührung M01-007/108)
- Kurs 01:386–387: „Ausfall der einzigen Fachkraft | 2 | 5 | 10 | Vermindern: Dokumentation, Wissenstransfer, Vertretung“ und „Anforderungsänderung durch Kunden | 4 | 3 | 12 | Akzeptieren“. Der Kurs nennt die vier Maßnahmetypen (Z.391–395), aber keine Regel, welcher Quadrant welchen Typ ergibt.
- Pool M01-702 verlangt die Zuordnung: „Brand … ein Fall in 2.000 Betriebsjahren … sechs Wochen still“ → übertragen; „Urlaub … beantragt … keine Vertretung“ → vermeiden; „60 Tippfehler … je zwei Minuten“ (hohe E, niedriger S) → vermindern; erklaerungLang „eine Vertretung einzuarbeiten wäre Vermindern“.
- Warum: Die Regel (niedrige E/hoher S → übertragen; hohe E/hoher S → vermeiden; hohe E/niedriger S → vermindern; niedrige E/niedriger S → akzeptieren) steht nirgends. Zusätzlich ordnet der Kurs „Fachkraft fällt aus“ (E=2) dem Vermindern zu, die Frage 702 „Fachadministrator im Urlaub, E≈1“ dem Vermeiden. Beides ist vertretbar, aber nur mit der Regel erkennbar. Zeile 387 (E=4, S=3 → Akzeptieren) liegt in 702-Logik eher beim Vermindern.
- Vorschlag:
  - (Empfohlen) Kurs 1.2 Risikomatrix um eine 4-Felder-Regel (Z.381–395) ergänzen und Z.387 mit „weil über Change Request beherrschbar“ begründen. Begründung: Die Pool-Frage prüft genau diese Regel, und die Kurszeile würde sonst gegen sie sprechen. Preis: etwa sechs Zeilen im Kurs.
  - Alternative: Frage 702 behalten, Quadrantenbeschriftungen mit „(E niedrig, S hoch)“ ergänzen. Preis: macht die Aufgabe leichter; Kurs bleibt lückenhaft.

### KA4 – 10 Minuten liegen nicht „im Fenster von 15–30 Minuten“ (M01-010)
- Kurs 01:526 „Problem nicht nach 15–30 Min gelöst → L2“; Selbsttest 3 (Z.618): „Wenn nach 15–30 Minuten kein Erfolg **oder** es geht über Basis-Troubleshooting hinaus“.
- Pool M01-010, distraktorErklaerungen[3]: „Nach 10 Minuten liegt die Eskalation im üblichen Fenster von 15–30 Minuten; 2 Stunden wären unnötige Verzögerung.“ Die erklaerungLang begründet „15–30-Minuten-Regel“ ohne zu sagen, dass sie hier nicht greift.
- Warum: 10 min < 15 min. Die richtige Antwort ergibt sich aus dem zweiten Kurskriterium (Spezialwissen SSO), nicht aus der Zeit; die Erklärung führt die Zeitregel als Grund an.
- Vorschlag:
  - (Empfohlen) distraktorErklaerungen[3] und erklaerungLang ändern: „Die 15–30-Minuten-Regel ist ein Richtwert; hier greift das zweite Kriterium: SSO geht über L1-Basis hinaus, deshalb schon nach 10 Minuten.“ Begründung: Kurs ist richtig, nur die Pool-Erklärung ist schief. Preis: ein Pool-Eintrag.
  - Alternative: Kurs 1.3 um „frühere Eskalation, sobald Spezialwissen nötig ist“ ergänzen. Preis: Kursänderung für etwas, das Selbsttest 3 schon sagt.

### KA5 – KI-Stimmungsanalyse: Kurs „erkennt Frust“, Pool „nicht zuverlässig“ (M01-111)
- Kurs 01:510: „**Stimmungsanalyse (Sentiment Analysis)**: erkennt Kundenfrust aus dem Ticket-Text, eskaliert kritische Fälle“.
- Pool M01-111 Musterlösung: „… KI erkennt Kundenfrust nicht zuverlässig (Stimmungsanalyse hilft nur begrenzt), Empathie fehlt“; erklaerungLang: „Kundenfrust erkennen sie schlecht“.
- Warum: Beide sind vereinbar, wirken aber gegensätzlich; die Musterlösung verlangt als Grenze, was der Kurs als Fähigkeit nennt. Pflichtbegriffe „Kundenerlebnis | Kundenfrust | Emotionale“ sind im Kurs nur über Z.510 gedeckt.
- Vorschlag:
  - (Empfohlen) Kurs Z.510 ändern: „erkennt Anzeichen von Kundenfrust im Ticket-Text (unsicher, z. B. bei Ironie), eskaliert kritische Fälle an Menschen“. Begründung: macht Chance und Grenze in einer Zeile sichtbar, Pool bleibt. Preis: eine Zeile Kurs.
  - Alternative: Pool-Musterlösung auf „Empathie fehlt, Frust wird erkannt, aber nicht verstanden“ umstellen. Preis: schwächt die Aussage zur Grenze.

### KA6 – KI-Datenschutz: Auftragsverarbeitung und Datenminimierung fehlen im Kurs; Option und Erklärung weichen ab (M01-735)
- Kurs 01:512: „Datenschutz beachten (DSGVO)“ – mehr nicht.
- Pool M01-735, richtige Option 4: „Datenschutz-konforme Verarbeitung (z.B. keine sensiblen Kundendaten in öffentliche KI-APIs)“; erklaerungLang (4): „personenbezogene Daten gehen nur mit Auftragsverarbeitungsvertrag und nach Datenminimierung an einen externen KI-Dienst, sonst werden sie intern verarbeitet“.
- Warum: Der Kurs nennt weder Auftragsverarbeitung noch Datenminimierung. Außerdem sagt die Option „keine sensiblen Daten in öffentliche APIs“, die Erklärung „mit AV-Vertrag und Minimierung doch extern“ – das sind zwei Aussagen.
- Vorschlag:
  - (Empfohlen) Kurs Z.512 um einen Satz erweitern: „Personenbezogene Daten nur nach Datenminimierung und nur mit Auftragsverarbeitungsvertrag an externe KI-Dienste; sonst intern verarbeiten.“ Option 4 an diesen Wortlaut angleichen. Begründung: einheitliche Aussage, Verweisziel trägt die Frage. Preis: Kurs + eine Option.
  - Alternative: Erklärung 4 auf „keine sensiblen Daten in öffentliche APIs; Details in Modul 06“ kürzen. Preis: verweist auf ein anderes Modul; weniger Lehrwert.

### KA7 – V-Modell und Hybridmodell kommen im Kurs nicht vor (M01-207)
- Kurs 01:126–158 behandelt nur Wasserfall und Scrum.
- Pool M01-207 distraktorErklaerungen[2]: „Das V-Modell ist ein plangetriebenes Modell mit festgeschriebenen Anforderungen …“; [3]: „… hybrides Vorgehen … IEC 61508“.
- Warum: Die Distraktoren argumentieren mit Eigenschaften, die der Kurs nicht lehrt. Die Lösung (Scrum) bleibt aus dem Kurs herleitbar; kein Widerspruch, nur ungelehrter Vergleich (niedrige Priorität).
- Vorschlag:
  - (Empfohlen) Nichts am Kurs ändern; Distraktor 3 so lassen, aber die IEC-Aussage streichen (nicht im Katalog). Begründung: Aufwand gering, kein Lernziel. Preis: Pool-Text kürzen.
  - Alternative: Kurs 1.1 um zwei Zeilen „V-Modell / Hybrid“ ergänzen. Preis: mehr Stoff ohne Katalogbezug.

### KA8 – „um 25 % zu niedrig“ im Kursbeispiel Nachkalkulation (Beobachtung beim Lesen)
- Kurs 01:304: „… die Schätzung für Implementierung war um 25 % zu niedrig.“ Tabelle Z.286/296: Plan 60 h (5.100 €), Ist 75 h (6.375 €).
- Beleg: 75 ÷ 60 = 1,25 (Ist liegt 25 % über Plan); 60 ÷ 75 = 0,80 (Plan liegt 20 % unter Ist). „Schätzung um 25 % zu niedrig“ stimmt nur, wenn man die Abweichung auf den Plan bezieht. Die Rechnung im Kurs (+1.275 €) ist richtig.
- Vorschlag:
  - (Empfohlen) „… die Ist-Stunden lagen 25 % über der Schätzung.“ Begründung: eindeutige Bezugsgröße, passt zu Z.300 „+11,0 %“ (bezogen auf Plan). Preis: ein Satz.
  - Alternative: so lassen. Preis: Lernende mischen Plan- und Ist-Bezug.

---

### Kurs 02 – Kundenberatung, Kommunikation, Marketing (inkl. Spickzettel M02)

### KA9 – Marktformen: Nachfragemonopol, bilaterales Monopol fehlen (M02-701)
- Kurs 02:29–42: „Monopol … Ein Anbieter, viele Nachfrager“, Oligopol, Polypol („Viele Anbieter, viele Nachfrager“); 99_Spickzettel:45 „Monopol (1 Anbieter) → Oligopol (wenige) → Polypol (viele)“.
- Pool M02-701 (Quadranten): „Bilaterales (zweiseitiges) Monopol“, „Angebotsmonopol“, „Nachfragemonopol“, „Polypol“; erklaerungKurz: „40 Anbieter gegen 1 Nachfrager = Nachfragemonopol“.
- Warum: Zwei der vier Lösungsbegriffe (Nachfragemonopol/Monopson, bilaterales Monopol) stehen weder im Kurs noch im Spickzettel; der Kurs definiert Marktformen nur über die Anbieterzahl, die Frage über beide Seiten. Verweisziel „2.1 – Marktformen“ trägt die Lösung nicht.
- Vorschlag:
  - (Empfohlen) Kurs 2.1 um ein kleines Raster ergänzen: Anbieter (einer/wenige/viele) × Nachfrager (einer/viele), mit Angebotsmonopol, Nachfragemonopol, bilateralem Monopol, Polypol. Begründung: Die Frage ist fachlich richtig und schwierig genug; der Kurs soll das tragen. Preis: acht Zeilen Kurs, Spickzettel bleibt kurz.
  - Alternative: Frage 701 auf die im Kurs vorhandenen Formen (Monopol, Oligopol, Polypol) umbauen. Preis: Frage neu, Befund-Aufwand erneut.

### KA10 – Sensitivitätsanalyse wird im Kurs nicht genannt (M02-103)
- Kurs 02:587–604 (Nutzwertanalyse, Schritte 1–7) und Selbsttest 1 (Z.671–679, gleiche Gesamtpunkte: Kriterien priorisieren, Risiko, TCO, Verhandlung).
- Pool M02-103 (richtige Option): „Sensitivitätsanalyse durchführen, um kritische Gewichtungen zu prüfen und ggf. neu zu verhandeln“; erklaerungLang: „Steigt ‚Preis‘ von 35 % auf 40 %, gewinnt dann A statt B?“.
- Warum: Der Fachbegriff steht im Verweisziel nicht. Der Gedanke („Gewichtung ändern, Ergebnis kippt?“) fehlt ebenfalls. Das Kursbeispiel nutzt zwar „Preis 35 %“, nennt aber den Test nicht.
- Vorschlag:
  - (Empfohlen) Kurs 2.5 nach Z.624 einen Absatz „Knappes Ergebnis: Sensitivitätsanalyse – Gewichtung um einige Prozentpunkte verschieben; kippt das Ergebnis, ist die Entscheidung nicht robust“ mit dem 35 %→40 %-Beispiel. Begründung: bildet exakt die Pool-Aussage ab. Preis: vier Zeilen.
  - Alternative: Frage 103 auf Antwort „Selbsttest-1-Vorgehen (Kriterien priorisieren, TCO, Verhandlung)“ umstellen. Preis: Frage verliert ihren Kern.

### KA11 – Englisch-Wortschatz: Kurs 2.3 nennt fünf Begriffe, die Fragen prüfen etwa zwanzig weitere (M02-024, 731, 733, 950, 953, 956, 959, 962)
- Kurs 02:411–424: Begriffsliste Throughput, Latency, Bandwidth, SLA, Downtime und die Meldung „Warning: Disk space low …“. Spickzettel M02 (Z.43–59) enthält keine Englisch-Begriffe.
- Pool-Aussagen (jeweils richtige Antwort):
  - M02-024: „vulnerability = Schwachstelle, Sicherheitslücke. Zusammen mit ‚critical‘ die höchste der üblichen Einstufungen“; „strongly recommended = nachdrücklich empfohlen“.
  - M02-733/959: „warranty (Garantie), invoice (Rechnung)“, „business days (Arbeitstage Montag bis Freitag …)“; M02-959 „RMA = Return Merchandise Authorization“.
  - M02-962: „‚WARNING‘ warnt vor Gefahren für Personen … ‚CAUTION‘ vor leichten bis mittelschweren Verletzungen, ‚NOTICE‘ vor reinen Sachschäden“.
  - M02-953: „99.9% uptime per calendar month … Monday through Friday“; M02-950: „delayed by two weeks“, „immediately“; M02-956: „within 4 weeks“, „Warranty: 24 months“.
- Warum: Die abgefragten Begriffe stehen im Verweisziel („2.3 – Interpretation englischsprachiger Texte“) nicht. Die Fragen sind fachlich richtig (Befund-Stand), aber der Lehrtext deckt etwa 10 % des geprüften Wortschatzes.
- Vorschlag:
  - (Empfohlen) Kurs 2.3 um einen Wortschatzblock ergänzen (Tabelle EN – DE, rund 25 Zeilen, nach Textsorten: Release Notes, Garantie/Rücksendung, Sicherheitshinweise WARNING/CAUTION/NOTICE, SLA/Betrieb) plus Signalwörter „unless, no later than, within, before/after“. Begründung: Der Katalogpunkt „Interpretation englischsprachiger Texte“ ist laut Pool wichtigkeit.ap1=2 und acht Ä-Fragen hängen daran; Wortschatz ist der einzige Weg, ihn ohne Vorwissen zu lernen. Preis: etwa 40 Zeilen Kurs; Wortliste muss aus dem Pool gezogen und geprüft werden.
  - Alternative: Pool-Fragen mit einer kurzen Vokabelhilfe im Stamm („vulnerability = Schwachstelle“) versehen. Preis: macht die Aufgabe leichter und verwässert die Prüfungsnähe.

### KA12 – Distributor und Vertriebskette: Definition fehlt (M02-314; ergänzend M02-114)
- Kurs 02:641: „Hersteller nutzt Handelspartner (Distributoren, Wiederverkäufer, Reseller)“; Z.643 „Dell verkauft über Distributoren und lokale Systemintegratoren“; Z.645–647 „Hybridansatz (Multi-Channel): Kombination aus direktem und indirektem Vertrieb“.
- Pool M02-314 Pflichtbegriffe: „Distributor | Großhändler“, „Systemintegrator | Systemhaus“, „Beratung | Lösung …“; Musterlösung: „Hersteller → Distributor → Systemintegrator → Endkunde“, „Distributor: kleine Gewinnmarge, aber hohes Volumen“. M02-114: Marktplätze, „Kanal-Konflikte (Distributor verdient weniger, wenn Hersteller auch online verkauft)“.
- Warum: Kein Widerspruch, aber die Rollen und die Kette stehen nicht im Kurs. Die Aussage „Systemintegrator: höhere Marge“ gegen Kurs Z.653 („Indirekter Vertrieb: niedrigere Marge“) bezieht sich auf einen anderen Marktteilnehmer (Hersteller gegen Händler) und kann Lernende verwirren.
- Vorschlag:
  - (Empfohlen) Kurs 2.5 nach Z.643 einen Kasten „Vertriebskette: Hersteller → Distributor (Großhandel, Logistik, Volumen) → Systemhaus (Beratung, Integration, Service) → Endkunde; Margen aus Sicht des Herstellers gegen Margen der Händler“ und einen Satz zu Kanalkonflikten bei Multi-Channel. Begründung: schließt die Lücke der beiden Fragen mit einem Block. Preis: sechs Zeilen.
  - Alternative: Pflichtbegriff „Distributor“ aus 314 streichen. Preis: Frage verliert den Kern (Unterschied Distributor/Systemintegrator).

### KA13 – Aktives Zuhören und Deeskalation: Techniken stehen nicht im Kurs 2.3 (M02-750)
- Kurs 02:403: „**Aktiv zuhören** (Verständnisfragen stellen, Notizen machen)“; Z.396 „Feedback (Rückkopplung)“; „Ich-Botschaften“ nur in Kurs 01:171.
- Pool M02-750 Pflichtbegriffe: „aktiv zuhören | aktives Zuhören | Ich-Botschaft | spiegeln | Verständnis“; Musterlösung: „Gefühl spiegeln, Appell aufgreifen, Ich-Botschaft statt Schuldzuweisung, erst danach zur Sache“; „Die Störung liegt nicht im Übertragungskanal, sondern in der Decodierung beim Empfänger.“
- Warum: „Spiegeln“, „Ich-Botschaft“ und die Zuordnung „Störung in der Decodierung“ fehlen in Kurs 2.3. Die vier Ohren und der Feedback-Begriff sind gedeckt. Folge: Der Pflichtbegriff „spiegeln“ ist aus dem Kurs nicht lernbar.
- Vorschlag:
  - (Empfohlen) Kurs 2.3 nach Z.397 drei Zeilen „Aktives Zuhören im Konflikt: Gefühl spiegeln, Inhalt mit eigenen Worten wiederholen, Ich-Botschaft statt Schuldzuweisung; die Störung liegt oft bei der Decodierung (Empfänger hört mit dem Beziehungsohr)“. Begründung: deckt die Pflicht-Gruppe 4 und die Sender-Empfänger-Einordnung. Preis: drei Zeilen.
  - Alternative: Pflichtgruppe 4 auf „aktiv zuhören | Verständnis“ verkürzen. Preis: Frage wird leichter zu bestehen, Lernziel „Deeskalation“ bleibt ungeprüft.

### KA14 – Kursbeispiel Bezugskalkulation enthält die Zufallsfalle, die in M02-940 beseitigt wurde (M02-940)
- Kurs 02:115–125: „Listeneinkaufspreis 5.000,00 EUR, 20 % Rabatt, 2 % Skonto, 80,00 EUR Fracht … = **Bezugspreis 4.000,00**“; danach Z.157–162 rechnet mit 4.000,00 weiter (Gewinnzuschlag 25 % → **5.000,00** Nettoverkaufspreis).
- Pool M02-940 (aktuell): gleiche Zahlen, aber „Bezugskosten von 120,00 EUR“ (Bezugspreis 4.040,00). Befundzeile: „Bezugskosten 80 = Skonto 80 → Bezugspreis 4.000 = Zieleinkaufspreis: wer nach dem Rabatt aufhört, trifft das Endfeld“.
- Warum: Im Kursbeispiel gilt genau das Problem: Bezugspreis = Zieleinkaufspreis = 4.000,00 und Nettoverkaufspreis = Listenpreis = 5.000,00. Wer im Kurs nach dem Rabatt aufhört, sieht dieselbe Zahl; das Beispiel bleibt didaktisch schwach, obwohl der Pool es schon behoben hat.
- Vorschlag:
  - (Empfohlen) Fracht im Kursbeispiel auf 100,00 EUR ändern: Bezugspreis 4.020,00; +25 % = 1.005,00 → Netto 5.025,00; USt 954,75 → Brutto 5.979,75 (Z.124, 125, 159–162 anpassen). Begründung: beseitigt beide Zufallsgleichheiten und kopiert nicht die Zahlen der Prüffrage 940 (120 €). Preis: sieben Zahlen im Kurs; Selbsttest/Spickzettel unberührt (nachgerechnet: 5.000 − 1.000 = 4.000; − 80 = 3.920; + 100 = 4.020).
  - Alternative: Fracht 120,00 wie Pool. Preis: Lösung der Frage 940 steht dann im Kurs.

### KA15 – Rabattarten: Kurs nur Mengenrabatt, Pool zusätzlich Handels-, Treue-, Konditionsrabatt (M02-435; geringe Priorität)
- Kurs 02:105: „**Rabatt** … **Mengen**ermäßigung: gibt es für die Bestellung, unabhängig vom Zahlungszeitpunkt“.
- Pool M02-435: Schritt „Handelsrabatt abziehen (z. B. 10 % für Großkunden)“, erklaerungLang „Rabatt: reduziert ihn (Mengen-, Treue-, Konditionsrabatt)“; „Einfuhrumsatzsteuer gehört nicht dazu – sie ist als Vorsteuer abziehbar“.
- Warum: „Handelsrabatt“, „Treue-“, „Konditionsrabatt“, Einfuhrumsatzsteuer stehen im Kurs nicht. Die Reihenfolge der Schritte stimmt mit dem Kurs-Stufenschema (Z.100–110) überein; es ist keine Lösungsabweichung.
- Vorschlag:
  - (Empfohlen) Kurs 2.1 Z.105 ergänzen: „Rabatt = Preisnachlass auf den Listenpreis (z. B. Mengen-, Treue-, Handelsrabatt); nicht zu verwechseln mit Skonto“; Zoll in den Bezugskosten, Einfuhrumsatzsteuer nicht (Vorsteuer). Begründung: Pool-Wortlaut deckt sich dann mit dem Kurs. Preis: zwei Zeilen.
  - Alternative: „Handelsrabatt/Treue-/Konditionsrabatt“ im Pool streichen. Preis: Pool-Eintrag, Kurs bleibt ohne Rabattarten.

---

### Kurs 05 – Qualitätssicherung (inkl. Spickzettel M05)

### KA16 – Zehnerregel: Kursbeispiel widerspricht der Kurstabelle (fachlicher Fehler im Lehrtext)
- Kurs 05:72–77 Tabelle: „in der Planung **1 €** / in der Umsetzung **10 €** / bei der internen Prüfung **100 €** / beim Kunden **1.000 €**“.
- Kurs 05:79–80 Beispiel: „Ein Konfigurationsfehler, der in der Planung **10 €** gekostet hätte, kostet beim Kunden etwa **1.000 €**“.
- Warum: Nach der eigenen Tabelle (Faktor 10 je Phase, Planung → Kunde = 3 Stufen = ×1.000) kostet ein Fehler, der in der Planung 10 € kostet, beim Kunden 10.000 €. Beispiel und Tabelle sind inkonsistent; Pool-Fragen zur Zehnerregel (M05-307) hängen am Verständnis „je Phase ×10“.
- Vorschlag:
  - (Empfohlen) Beispiel ändern: „… der in der Planung 1 € gekostet hätte, kostet beim Kunden etwa 1.000 €“ (oder „10 € → 10.000 €“). Begründung: Rechenbeispiel muss mit der Tabelle aufgehen; Änderung nur im Kurs. Preis: eine Zeile.
  - Alternative: Tabelle auf „10 / 100 / 1.000 / 10.000“ umschreiben. Preis: neues Zahlengerüst, Beispiel Z.79 dann „10 € → 10.000 €“; mehr Änderungen.

### KA17 – Testprotokoll-Beispiel gibt einen Arbeitsplatz mit offenem Fehler frei (fachlicher Fehler im Lehrtext; Bezug M05-107)
- Kurs 05:245 „Peripherie – Drucker | … | ○ Fehler | Drucker nicht im Netzwerk erreichbar → IT-Support benachrichtigt“ und Z.259: „✓ **Arbeitsplatz freigegeben** (mit Vermerk: Drucker-Fehler muss vor Benutzung behoben sein)“. Z.235: „Gesamtergebnis: Freigegeben ja/nein“.
- Pool M05-107 erklaerungLang: „Das Gesamtergebnis ist nicht nur Dokumentation, sondern auch eine Entscheidung: Wird ein Arbeitsplatz nicht freigegeben, darf er nicht in Betrieb gehen.“; Lösung der zweiten Lücke „Freigabe (ja oder nein)“.
- Warum: Das Beispiel zeigt „freigegeben“ bei einem Prüfpunkt mit Ergebnis „Fehler“ und zugleich „vor Benutzung beheben“ – das ist bedingte Freigabe ohne die Kategorie im Kurs. Lernende können daraus „Freigabe trotz Fehler“ ableiten, was zu Frage 107 („Freigabe ja/nein“) und zur Aussage der Erklärung im Widerspruch steht.
- Vorschlag:
  - (Empfohlen) Beispiel ändern: „Gesamtergebnis: **nicht freigegeben** – Drucker-Fehler beheben, Prüfpunkt wiederholen, danach Freigabe“. Begründung: passt zu „Freigegeben ja/nein“ und zu 107. Preis: eine Zeile, Beispiel zeigt auch den Kreislauf Fehler → Wiederholung.
  - Alternative: Kategorie „bedingt freigegeben (mit Auflage)“ einführen und im Kurs erklären. Preis: neuer Begriff, Pool-Fragen müssten ihn mittragen.

### KA18 – M05-307: Zehnerregel und Kostenarten im Pool weichen vom Kurs ab
- Kurs 05:69–70: „Die Kosten der Fehlerbehebung verzehnfachen sich mit jeder Phase, in der ein Fehler unentdeckt bleibt.“; Z.60: Prüfkosten „**während** der Herstellung“; Z.61–62: Fehlerkosten in zwei Arten (intern/extern).
- Pool M05-307 erklaerungLang: „Die 10er-Regel besagt: 1 Euro Fehlerverhütung spart etwa 10 Euro Fehlerkosten.“; „Prüfkosten (Appraisal Costs): Ausgaben für Tests und Kontrollen **nach** der Arbeit“; „Fehlerkosten (Failure Costs)“ als eine Gruppe; DistrErkl 2: „Prüfkosten entstehen nach Ausführung der Arbeit.“
- Warum: Die „10er-Regel“ ist im Pool eine andere Aussage (Prävention spart ×10) als im Kurs (Kosten ×10 je Phase). Der Kurs spricht von „während“, der Pool von „nach“. Die Lösung (Schulung/Checkliste = Fehlerverhütung) ist unstrittig.
- Vorschlag:
  - (Empfohlen) Pool-Texte an den Kurs angleichen: „Zehnerregel: Fehlerbehebung wird mit jeder Phase etwa zehnmal teurer – deshalb lohnt Prävention“; Prüfkosten „während bzw. nach der Herstellung, vor Übergabe“; Fehlerkosten in „intern/extern“ gliedern. Begründung: Der Kurs ist die Quelle der Wahrheit (B106), die Aussage dort ist die gängige. Preis: ein Pool-Eintrag.
  - Alternative: Kurs ergänzen („Faustregel: 1 € Prävention spart etwa 10 € Fehlerkosten“). Preis: eine zweite, nicht ganz übliche Formulierung der Regel neben der ersten.

### KA19 – „Vier QM-Phasen“ (Planung, Lenkung, Sicherung, Verbesserung): Kurs führt nur drei Unterabschnitte; Audit-Zuordnung fehlt (M05-601, 602)
- Kurs 05:192–206 „Qualitätsplanung, Qualitätslenkung und Qualitätsverbesserung“ (drei Absätze); QS nur Z.139–145 („Teil des QM … Prüfen, Messen, Dokumentieren“); Audit-Abschnitt Z.98–113 nennt keine Zuordnung zur QS.
- Pool M05-601 richtige Option: „Qualitätssicherung – Überprüfung der bestehenden Prozesse auf Einhaltung“; erklaerungLang: „Die vier QM-Teilbereiche nach ISO 9000: Planung, Lenkung, Sicherung, Verbesserung … das Audit gehört zur Qualitätssicherung“. M05-602 ordnet vier Phasen zu: Lenkung = „Backup-Status täglich prüfen, bei Fehler sofort manuell Backup“, Sicherung = „Halbjährliches Audit“.
- Warum: Der Kurs führt die vierte Phase nicht im Abschnitt „QM-Maßnahmen planen“ und ordnet Prüfen/Audit nicht der QS zu. Bei Lenkung nennt der Kurs „Checkliste erstellen, Schulung durchführen, tägliche Qualitätschecks“ (Z.202); Checkliste/Schulung sind laut Kurs Z.59 Fehlerverhütung und im Pool 602 Planung/Verbesserung – das kann Lernende bei der Zuordnung stören.
- Vorschlag:
  - (Empfohlen) Kurs 5.2 um eine Vier-Phasen-Tabelle ergänzen (Planung / Lenkung / Sicherung / Verbesserung, je ein IT-Beispiel inkl. „Audit = Sicherung“, „tägliche Statusprüfung = Lenkung“) und Z.202 anpassen („Checkliste einführen“ unter Planung/Verbesserung). Begründung: macht die Pool-Zuordnung herleitbar; Preis: ca. zehn Zeilen.
  - Alternative: Fragen 601/602 auf die drei Kurs-Phasen plus „Sicherung = prüfen“ umbauen. Preis: zwei Fragen neu.

### KA20 – Testfall, Vorbedingung und Wiederholungslauf fehlen (M05-964)
- Kurs 05:221–261 (Testprotokoll): Zweck, Inhalte (Z.229–235), Beispiel – aber nichts zu Vorbedingung, erwartetem Ergebnis, ungültigem Durchlauf, Wiederholung.
- Pool M05-964, Schritt 1: „Der Durchlauf ist ungültig: Die Vorbedingung war nicht erfüllt, der Testfall wird nach deren Herstellung wiederholt“; Schritt 2: „Beide Durchläufe: der abgebrochene mit Datum und Grund sowie der Wiederholungslauf“; verweis „Testprotokoll, Vorbedingungen und Wiederholungsläufe“.
- Warum: Das Verweisziel trägt den abgefragten Begriff „Vorbedingung“ und die Regel „beide Läufe ins Protokoll“ nicht.
- Vorschlag:
  - (Empfohlen) Kurs 5.2 nach Z.235 zwei Zeilen: „Testfall = Vorbedingung + Schritte + erwartetes Ergebnis; ist die Vorbedingung nicht erfüllt, ist der Durchlauf ungültig (nicht ‚Fehler‘): herstellen, wiederholen, beide Läufe protokollieren.“ Begründung: Frage ist richtig und alltagsnah; Kurs soll sie decken. Preis: zwei Zeilen.
  - Alternative: Verweis der Frage auf „Testprotokoll“ ohne Wiederholung kürzen. Preis: Verweis wird unscharf.

### KA21 – „Haftung, Rechtssicherheit, vor Gericht“ im Pool, im Kurs nicht (M05-306; geringe Priorität)
- Kurs 05:223–227: „Nachweis der Konformität … Nachvollziehbarkeit bei Fehlern oder Reklamationen, Grundlage für Audits“.
- Pool M05-306 Musterlösung (4): „Das unterschriebene Testprotokoll ist eine rechtliche Bestätigung … Im Streitfall kann das Testprotokoll vor Gericht verwendet werden.“; Pflichtgruppe 2: „Haftung | Fehlerverfolgung | Streitfall“.
- Warum: Kein Widerspruch (der Fehlschluss ist laut Befund behoben), aber „Haftung/Streitfall“ als Pflichtbegriff steht im Kurs nicht; „vor Gericht verwendet“ ist stärker als der Kurs.
- Vorschlag:
  - (Empfohlen) Kurs Z.226 ergänzen: „Nachvollziehbarkeit bei Fehlern, Reklamationen und im Streitfall (Beweis, dass geprüft wurde)“. Begründung: deckt Pflichtgruppe 2 ohne Rechtsberatung. Preis: eine Zeile; „vor Gericht“ im Pool auf „als Beleg im Streitfall“ abschwächen.
  - Alternative: Pflichtgruppe 2 um „Reklamation“ ergänzen. Preis: Prüfer-Treffer sinken nicht, Lehrtext bleibt ohne Begriff „Streitfall“.

---

## WISO_SPICK_M08.md (Spickzettel Modul 08; kein Kurs 08 vorhanden)

### KA22 – Für 29 der 45 Ä-Fragen gibt es keinen Lehrtext; die übrigen 16 haben ihn nur außerhalb der App
- WISO_SPICK_M08.md:3–5: „Noch nicht in der App verdrahtet. Modul 08 hatte bisher überhaupt keinen Spickzettel … Ob daraus eine eigene Ansicht wird, ist ein offener Nutzer-Entscheid“. Die Datei behandelt nur: Aufgabenanalyse/-synthese, Führungsstile/Reifegrad, Kaufmannseigenschaft, Firma, Rechtsformen.
- Ä-Fragen ohne irgendeinen Lehrtext (BBiG, JArbSchG, BUrlG, KSchG/§ 623 BGB, Tarif/TVG, BetrVG/JAV, ArbGG, Arbeitszeit): M08-006, 007, 008, 014, 030, 101, 103, 104, 105, 109, 111, 113, 202, 203, 204, 205, 366, 601, 603, 604, 605, 606, 607, 608, 610, 611, 613, 614, 700. Beispiele aus dem Pool: M08-109 „§ 11 BBiG erlaubt Textform“, M08-113 „§ 15 Abs. 2 Nr. 2 BBiG“, M08-030 „Tarifbindung braucht BEIDE Seiten (§ 3, § 4 Abs. 1 TVG)“.
- Warum: B106 verlangt einen Lehrtext, an dem die Musterlösung geprüft werden kann. Für diese Fragen existiert er weder im Repo noch in der App; die Lösungen stützen sich nur auf Gesetzesverweise im `verweis` (docs/befunde/M08_PRUEFLISTE_GESETZE.md ist Prüfliste, kein Lehrtext).
- Vorschlag:
  - (Empfohlen) Entscheid beim Nutzer: Spickzettel M08 um die fehlenden Themen erweitern (Berufsbildung, Jugendarbeitsschutz/Urlaub, Kündigung/Abmahnung, Tarifvertrag, Betriebsrat/JAV, Arbeitszeit) und in die App verdrahten. Begründung: AP2-Wichtigkeit liegt bei 2–3; jede Befund-Runde stößt sonst erneut an die Lücke. Preis: ca. 80–120 Zeilen, Gesetzesstand (BBiG seit 1.8.2024) muss geprüft werden.
  - Alternative: Die 29 Fragen auf „nur Verweis auf Gesetz“ lassen und im Pool als „ohne Lehrtext“ kennzeichnen. Preis: Lernende lernen die Inhalte nur über die Erklärung der Frage; B106 bleibt strukturell unerfüllbar.

### KA23 – „Ohne kaufmännische Organisation … kein Istkaufmann“ vermengt Ist-Zustand und Erfordernis (M08-321, 322, 328, 327)
- WISO_SPICK_M08.md:48–50: „Kaufmännische Einrichtung zeigt sich vor allem an geordneter Buchführung/Bilanzierung und kaufmännischer Organisation. Feste Schwellenwerte gibt es nicht … > Ohne kaufmännische Organisation ist jemand **Kleingewerbetreibender**, kein Istkaufmann.“
- Pool M08-328 Musterlösung: „Entscheidend ist damit allein, ob ein kaufmännisch eingerichteter Geschäftsbetrieb **erforderlich** ist.“; M08-321 richtige Option: „… das nach Art und Umfang einen kaufmännischen Geschäftsbetrieb **erfordert**“; Distraktor 3 von 322: „Gesetzlich vorgeschrieben sind mindestens zehn Mitarbeiter“ (falsch).
- Warum: § 1 Abs. 2 HGB fragt, ob der Betrieb eine kaufmännische Einrichtung **erfordert**, nicht ob der Inhaber sie tatsächlich hat. Ein großer Betrieb ohne Buchführung ist trotzdem Istkaufmann (verstößt nur gegen Pflichten). Der Spickzettelsatz nennt als Kriterium den tatsächlichen Zustand und passt nicht zur Pool-Lösung; Z.48 „vor allem Buchführung“ gegen die Pool-Indizien Umsatz, Mitarbeiter, Zahl der Geschäftsvorfälle, Lagerhaltung, Kreditvolumen (M08-328 erklaerungLang).
- Vorschlag:
  - (Empfohlen) Z.48–50 ändern: „Kaufmännisch eingerichtet muss der Betrieb sein, wenn Art und Umfang es erfordern (Indizien: Umsatz, Mitarbeiter, Zahl der Geschäftsvorfälle, Lagerhaltung, Buchführungsbedarf) – feste Schwellenwerte gibt es nicht. Ein Betrieb, der das nicht erfordert, ist Kleingewerbe (Kannkaufmann möglich).“ Begründung: deckt sich mit § 1 Abs. 2 HGB und den Pool-Lösungen. Preis: zwei Zeilen, Merksatz neu.
  - Alternative: Satz streichen. Preis: Lernende verlieren die Abgrenzung Kleingewerbe/Istkaufmann.

### KA24 – Rechtsformen: UG, Ein-Personen-GmbH, notarielle Gründung fehlen (M08-301, 344, 308)
- WISO_SPICK_M08.md:74–82 Tabelle (e.K., OHG, KG, GmbH 25.000 €, AG 50.000 €) und Z.82: „GmbH und AG sind juristische Personen. OHG und KG brauchen mindestens **zwei** Gründer.“
- Pool M08-344 (Zuordnung, Quadrant „Ein-Personen-GmbH“), erklaerungLang: „Eine GmbH kann auch eine einzelne Person gründen (§ 1 GmbHG) … wer mit weniger als 25.000 EUR beschränkt haften will, kann eine UG (haftungsbeschränkt) ab 1 EUR gründen (§ 5a GmbHG)“; Element 3: „lässt den Gesellschaftsvertrag notariell beurkunden“. M08-301 erklaerungLang: UG ab 1 EUR.
- Warum: UG, Ein-Personen-GmbH und notarielle Beurkundung sind der Lösungsweg von 344 und stehen nicht im Spickzettel. Z.82 sagt zu den Gründerzahlen nur etwas über OHG/KG; Lernende können die Frage 344 daraus nicht ableiten.
- Vorschlag:
  - (Empfohlen) Tabelle um „UG (haftungsbeschränkt): ab 1 €, § 5a GmbHG“ ergänzen und Z.82 um „GmbH/UG können von einer Person gegründet werden (notarieller Gesellschaftsvertrag)“. Begründung: Lehrtext deckt Pool 301/344. Preis: drei Zeilen.
  - Alternative: Lösungsweg von 344 auf Spickzettel-Wissen beschränken (nur e.K., OHG, GmbH mit mehreren Gesellschaftern). Preis: Frage 344 wird wieder Dublette zu 347 im Befund-Sinn nein, aber verliert Rechtsformwahl-Charakter.

### KA25 – Kosiol-Merkmale der Aufgabenanalyse stehen nicht im Spickzettel (M08-355)
- WISO_SPICK_M08.md:11–16: Analyse = Zerlegen (top-down) bis zu **Elementaraufgaben**, Synthese = Bündeln zu Stellen/Abteilungen. Keine Merkmale der Analyse.
- Pool M08-355 richtige Option: „Der Marktpreis des hergestellten Produkts“ (kein Merkmal); erklaerungKurz: „Zerlegt wird nach Kosiol nach Verrichtung, Objekt, Rang, Phase und Zweckbeziehung.“
- Warum: Verrichtung, Objekt, Rang (Distraktoren), Phase, Zweckbeziehung stehen im Lehrtext nicht. Die Lösung „Marktpreis“ ist ohne Kosiol-Kriterien nur durch Ausschluss erratbar. Zusätzlich endet erklaerungLang mit „Merke: Wer eine Aufgabe ausführt, legt erst die Aufgabensynthese fest …“ – das ergibt fachlich keinen Sinn (Pool-Fehler, siehe Vorschlag).
- Vorschlag:
  - (Empfohlen) Spickzettel nach Z.16 ergänzen: „Zerlegt wird nach Verrichtung (Tätigkeit), Objekt (woran), Rang (entscheiden/ausführen), Phase (planen/durchführen/kontrollieren), Zweckbeziehung (unmittelbar/unterstützend) – Kosiol.“ Den Merke-Satz in 355 durch „Die Merkmale sagen, wie zerlegt wird; die Synthese bündelt danach zu Stellen“ ersetzen. Begründung: Frage hat Stufe 1 und Wichtigkeit ap2=1; ein Satz im Lehrtext genügt. Preis: zwei Zeilen + ein Merksatz.
  - Alternative: Frage 355 streichen (nicht im Katalog, wichtigkeit 1). Preis: Pool-Zahl in Thema sinkt; Prüfung der Mindestmengen nötig.

### KA26 – Will-Skill: Begriffe „anleiten“ gegenläufig zum Spickzettel (M08-347)
- WISO_SPICK_M08.md:31–36 (Reifegrad): „Kompetenz niedrig / Motivation niedrig → **anweisen (eng führen)**“, „niedrig / hoch → **anleiten / überzeugen**“, „hoch / niedrig → **beteiligen, motivieren (z. B. Zielvereinbarung)**“, „hoch / hoch → delegieren“.
- Pool M08-347 Quadranten: „Qualifizieren/Fördern (will, kann noch nicht)“, „Eng anleiten und kontrollieren (kann nicht, will nicht)“, „Motivieren – z. B. über Zielvereinbarung/MbO (kann, will nicht)“, „Delegieren – Management by Delegation“; erklaerungLang: Aushilfe „hier bleibt zunächst enges Anleiten“.
- Warum: Sachlich gleich, aber „anleiten“ steht im Spickzettel für Fall niedrig/hoch (will, kann nicht) und im Pool für niedrig/niedrig. Wer dem Spickzettelwort folgt, ordnet „Anleiten“ dem falschen Feld zu (Verwechslungsgefahr), und „qualifizieren/fördern“ steht nicht im Spickzettel.
- Vorschlag:
  - (Empfohlen) Pool-Quadrant 3 umbenennen: „Eng anweisen und kontrollieren“ (wie Spickzettel „anweisen“) und Quadrant 1 „Anleiten/Qualifizieren“ (wie „anleiten“); Wortlaut in erklaerungLang angleichen. Begründung: Der Spickzettel ist der Lehrtext, die Frage soll dessen Wörter benutzen. Preis: zwei Quadrantentexte plus Erklärung.
  - Alternative: Spickzettel-Tabelle auf „qualifizieren“ und „eng anleiten“ umschreiben. Preis: Spickzettel weicht von verbreiteten Reifegrad-Begriffen ab.

### KA27 – „Beständigkeit“ meint im Spickzettel Fortführung bei Inhaberwechsel, im Pool „nicht beliebig wechseln“ (M08-332)
- WISO_SPICK_M08.md:62: „**Beständigkeit:** bleibt auch bei Inhaberwechsel bestehen“; Z.61 „**Klarheit:** muss verständlich und unterscheidbar sein“; Z.63 „**Ausschließlichkeit:** muss sich von bestehenden Firmen am Ort unterscheiden“.
- Pool M08-332: Option 3 (falsch) „Beständigkeit: Die Firma darf während der Geschäftstätigkeit beliebig oft gewechselt werden.“; distraktorErklaerungen[2]: „Die Beständigkeit bedeutet, dass die Firma NICHT beliebig wechseln sollte; Firmenwechsel sind selten und müssen begründet sein.“; Option 2 „Klarheit … Unterscheidungskraft“.
- Warum: Die Distraktor-Erklärung führt eine Bedeutung ein, die der Spickzettel nicht nennt („nicht beliebig wechseln“); Klarheit („unterscheidbar“) und Ausschließlichkeit („unterscheiden von … am Ort“) überlappen im Spickzettel, der Pool trennt sie (Kennzeichnungseignung gegen örtliche Unterscheidbarkeit).
- Vorschlag:
  - (Empfohlen) Spickzettel Z.61–63 schärfen: „Klarheit: zur Kennzeichnung geeignet, Unterscheidungskraft (§ 18 Abs. 1); Beständigkeit: Firma bleibt bei Inhaberwechsel/Umfirmierung des Geschäfts erhalten, kein beliebiger Wechsel; Ausschließlichkeit: deutlich unterscheidbar von Firmen am selben Ort (§ 30)“. Begründung: Spickzettel und Pool sagen dann dasselbe, Paragraphen stehen dabei. Preis: drei Zeilen.
  - Alternative: Distraktor 3 so umformulieren, dass er nur Inhaberwechsel anspricht („Bei Inhaberwechsel muss die Firma geändert werden“). Preis: Option neu; die Spickzettel-Unschärfe Klarheit/Ausschließlichkeit bleibt.

### KA28 – Prokura und Registerauszug fehlen im Spickzettel (M08-335; nach Befundzeile, Pool nicht gelesen = angenommen)
- WISO_SPICK_M08.md:68: „Handelsregister: Abteilung **A** = e.K., OHG, KG · Abteilung **B** = Kapitalgesellschaften (GmbH → HRB, AG).“ Kein Wort zu Prokura, Vertretungsbefugnis, Registerauszug.
- Befundzeile M08-335: „bild: alle drei Lösungen stehen wörtlich im Auszug („Abteilung B“, „GmbH“, „Einzelprokura“) … SVG: „Prokura: Thomas Berg, allein vertretungsberechtigt““.
- Warum: Nach Umsetzung der Befundzeile bleibt „Prokura“ als Lösungsbegriff stehen, der nicht im Lehrtext vorkommt (nur dort, wenn der SVG ihn nennt, wird er lesbar gebraucht).
- Vorschlag:
  - (Empfohlen) Spickzettel Z.68 um eine Zeile ergänzen: „Im Register stehen u. a. Firma, Sitz, Rechtsform, Geschäftsführer/Vorstand und Prokuristen (Prokura = umfassende Handlungsvollmacht, eintragungspflichtig).“ Begründung: Abgefragter Begriff im Lehrtext; Preis: eine Zeile; vorher M08-335 im Pool lesen.
  - Alternative: Option mit „Prokura“ im Pool streichen. Preis: Frage verliert den Lese-Teil.

### KA29 – Managementtechniken: MbD „Kompetenz“ und Eisenhower „vormerken“ weichen leicht ab (M08-346; geringe Priorität)
- 99_Spickzettel:26: „**MbD** (Aufgabe *und* Verantwortung delegieren)“; 99_Spickzettel:28 und Kurs 01:320: „wichtig+nicht dringend → terminieren“.
- Pool M08-346 (Paar): „Aufgabe + Kompetenz + Verantwortung an Mitarbeiter übertragen“; erklaerungLang: „Konzepte (wichtig, nicht dringend) vormerken“; Paar 4 „wichtig/nicht dringend → terminieren“.
- Warum: Der Pool nennt „Kompetenz“ als dritten Teil von MbD, der Spickzettel nicht (fachlich üblich ist das Dreieck Aufgabe–Kompetenz–Verantwortung); „vormerken“ (Erklärung) gegen „terminieren“ (Paar und Kurs) ist uneinheitlich.
- Vorschlag:
  - (Empfohlen) 99_Spickzettel Z.26: „Aufgabe, Kompetenz und Verantwortung“; erklaerungLang „vormerken“ → „fest terminieren“. Begründung: einheitlich und fachlich üblich. Preis: ein Wort im Spickzettel, ein Wort im Pool.
  - Alternative: Pool-Paar auf „Aufgabe und Verantwortung“ kürzen. Preis: Fachbegriff verliert die Kompetenz.

---

Geprüft: 107 Ä-Fragen, 29 Befunde (KA1–KA29)

Geprüfte IDs
- M01 (33): M01-004, 007, 008, 010, 015, 024, 052, 103, 107, 108, 111, 113, 116, 201, 205, 207, 433, 461, 484, 487, 501, 502, 503, 513, 514, 601, 702, 704, 705, 706, 735, 771, 953
- M02 (19): M02-002, 018, 024, 103, 114, 117, 314, 435, 701, 731, 733, 750, 926, 940, 950, 953, 956, 959, 962
- M05 (10): M05-107, 204, 306, 307, 309, 310, 601, 602, 604, 964
- M08 (45): M08-006, 007, 008, 014, 030, 101, 103, 104, 105, 109, 111, 113, 202, 203, 204, 205, 301, 303, 304, 308, 321, 322, 327, 331, 332, 335, 336, 344, 346, 347, 352, 355, 366, 601, 603, 604, 605, 606, 607, 608, 610, 611, 613, 614, 700

Ohne Befund geprüft (Kurs/Spickzettel trägt die Aussage): M01-004, 008 (5 %-Faustregel, Kurs 1.2 Z.302), 015 (Priorität = Dringlichkeit × Auswirkung, Z.500), 024 und 052 (vier Dimensionen, Magisches Dreieck Z.245–258), 107, 108, 116, 201, 205, 433, 461, 601, 704/953 (Aufwand-Nutzen Z.335–354), 705, 706; M02-002, 018, 926, 940 (Zahlen); M05-107, 204, 309, 310, 604; M08-303, 304, 321, 322, 327, 331, 336, 352.

## Abgleich B: Kurs gegen Pool (Regel B106), Module M03 und M04

Maßstab: Lehrtext gegen die als richtig gewertete Aussage (musterloesung, richtige Option, erklaerungKurz/Lang, distraktorErklaerungen, verweis), nicht gegen den Fragetext.
Zeilennummern = aktueller Stand der Kursdateien (sie weichen von den Zeilenangaben in QUALITAET_M03/M04 ab, weil die Kurs-Befunde K1–K7 inzwischen eingebaut sind).
Quellen: `03_IT-Systeme_Hardware_Wirtschaftlichkeit.md` (K03), `04_IT-Loesungen_Software_Programmierung.md` (K04), `99_Spickzettel.md` (SZ), `pool/*.json`.

## Vorprüfung der umgesetzten Kurs-Befunde (stehen so im Kurs)

M03: K1 (Wi-Fi 7 in der Standardliste) K03 Z. 602 ok. K2 (Wertschöpfungskette, Tiefe, Make or Buy) K03 Z. 933–938 ok. K3 (Public/Private/Hybrid) K03 Z. 374–378 ok. K4 (Laserdrucker nicht an die USV) K03 Z. 233 ok. K5 (100 m, Cat 5e/6/6a) K03 Z. 118–121 ok. K6 (TCP/IP-Tabelle) K03 Z. 479–486 ok. K7 (ARP-Marke „AP1: Grundprinzip und arp -a“) K03 Z. 321 ok.
M04: K1 (Apache aus GPL-Zeile) K04 Z. 518 ok. K2 (Praxisbeispiel 2, APIPA/ping) K04 Z. 757–764 stimmig. K3 (extend-Pfeilrichtung) K04 Z. 1198, 1209, 1433 ok. K4 (abstrakte Klasse) K04 Z. 1245–1247 ok.

### Kursdatei 03 (Hardware, Wirtschaftlichkeit)

### KB1 – „Anwendungssoftware“ fehlt im Verweisziel (M03-024)
- Kurs: K03 Z. 338–358 „Softwareprodukte“ kennt Standard-, Branchen-, Systemsoftware, Entwicklungssysteme. Z. 350–351: „Betriebssysteme (Windows, Linux, macOS), Treiber, Firmware, BIOS/UEFI“.
- Pool: M03-024 (verweis „Modul 03, Abschnitt 3.1 – Softwareprodukte“), richtige Option: „Systemsoftware betreibt und verwaltet den Rechner, Anwendungssoftware löst die Aufgaben des Benutzers“; erklaerungKurz: „Betriebssystem, Treiber, Dienstprogramme“.
- Widerspruch: Der Gegenbegriff „Anwendungssoftware“ und „Dienstprogramme“ steht in K03 nirgends (grep 0 Treffer); „Anwendungssoftware“ erscheint nur in K04 Z. 369.
- Optionen: (Empfohlen) Ein Satz in K03 Z. 350 ergänzen: „Systemsoftware betreibt den Rechner; Anwendungssoftware (Standard- und Branchensoftware) löst die Aufgaben des Benutzers.“ Grund: Prüfungsbegriff, Kosten ein Satz, Pool bleibt unverändert. Alternative: verweis auf Modul 04, 4.3 „Kategorien von Anwendungssoftware“ ändern; Preis: Systemsoftware dort nicht definiert, Verweis zerreißt das Paar.

### KB2 – Monitor-Kriterien Größe/Auflösung, Flimmerfreiheit, Blaulichtfilter nicht im Kurs (M03-010, M03-117)
- Kurs: K03 Z. 721–737 „Ergonomie am Bildschirmarbeitsplatz“ nennt Sehabstand, Winkel, Oberkante, entspiegelt, höhenverstellbar, blendfreie Beleuchtung. Größe, Auflösung, Flimmerfreiheit, Blaulichtfilter: 0 Treffer.
- Pool: M03-010 musterloesung „Mindestens 24" und 1920×1200 Pixel für längere Lesedistanzen ohne Kopfschmerzen … Zusatzpunkte: Flimmerfreiheit (Flicker-Free), Blaulichtfilter“; pflicht-Gruppe 1 [Größe, Auflösung, Zoll, Pixel]. M03-117 pflicht-Gruppe 1 ebenso.
- Widerspruch: Ein Pflichtkriterium der Bewertung ist im Verweisziel gar nicht enthalten; „24 Zoll/1920×1200“ ist eine Zahl ohne Kursbeleg.
- Optionen: (Empfohlen) Im Kurs unter Z. 737 einen Satz „Weitere Auswahlkriterien für Monitore: ausreichende Größe und Auflösung für die Arbeitsaufgabe (z. B. 24 Zoll, Full HD oder höher), flimmerfrei, Blaulichtfilter“ ergänzen. Grund: Kursdatei ist die Lernquelle, der Pool soll nicht Wissen voraussetzen, das nur in der Musterlösung steht. Alternative: Größe/Auflösung aus pflicht streichen und nur entspiegelt/verstellbar/Abstand verlangen; Preis: Bewertungsschlüssel und Trennschärfe-Wächter neu fahren, Musterlösung muss umgebaut werden.

### KB3 – Fensterposition zum Bildschirm nicht im Kurs (M03-206)
- Kurs: K03 Z. 734–737 „Der Bildschirm muss ENTSPIEGELT sein … blendfreie Beleuchtung und ausreichend Bewegungsfläche.“ Eine Aussage zur Lage des Bildschirms zum Fenster fehlt.
- Pool: M03-206, richtige Option: „… Blickrichtung zum Fenster ist parallel (nicht frontal), um Spiegelungen zu vermeiden. Sehabstand zum Monitor 50 bis 70 cm.“; Distraktor 4 „Ein Fenster im Rücken ist günstig …“ mit Erklärung „Fenster im Rücken spiegeln sich im Bildschirm; seitlich ist besser.“ Verweis: „Modul 03, Abschnitt 3.3 – Ergonomische Arbeitsplatzausstattung“ (die Überschrift gibt es nicht; es heißt „Ergonomie am Bildschirmarbeitsplatz“, Z. 721).
- Widerspruch: Die Unterscheidung der Antworten 2 und 4 hängt an einer Regel, die der Kurs nicht nennt.
- Optionen: (Empfohlen) Kurs Z. 737 ergänzen: „Der Bildschirm steht seitlich (im rechten Winkel) zum Fenster, nicht mit Blick zum Fenster und nicht mit dem Fenster im Rücken, sonst blenden oder spiegeln die Lichtquellen.“ und den verweis auf „Ergonomie am Bildschirmarbeitsplatz“ setzen. Alternative: Distraktor 4 und das Fenster-Argument aus Option 2 entfernen; Preis: Frage verliert den Trennscharfen Fensterbezug, Lösungsoptionen neu bauen.

### KB4 – LWL-Bauarten, Reichweiten, Cat 7, Schirmung nicht im Kurs (M03-109, M03-310)
- Kurs: K03 Z. 590 „LWL … Glasfaserkabel für sehr hohe Übertragungsraten (bis mehrere Tbit/s), immun gegenüber elektromagnetischen Störungen.“ Z. 118–121 Cat 5e/6/6a. Singlemode, Multimode, Cat 7, „Schirmung“ und alle LWL-Reichweiten: 0 Treffer in K03/K04.
- Pool: M03-109: „Glasfaser Singlemode … bis 100+ km“, „Glasfaser Multimode … einige hundert Meter bis ca. 2 km … günstiger als Singlemode“. M03-310: „Cat 6 … bessere Schirmung“, „Cat 7 … bis 10 Gbit/s, bis 100 Meter, vollständige Schirmung“, „Glasfaser … bis 100+ km“. Verweis in beiden: „3.1 und 3.3 – Strukturierte Verkabelung, Kenngrößen und Leistungsdaten“.
- Widerspruch: Als richtig gewertete Paar-Texte enthalten Begriffe und Zahlen, die das Verweisziel nicht liefert (in QUALITAET_M03 als „Hinweis“ ohne eigenes Ä geführt, im Kurs nicht nachgezogen).
- Optionen: (Empfohlen) In K03 nach Z. 121 zwei Sätze: „Cat 7 ist durchgehend geschirmt und für 10 Gbit/s bis 100 m ausgelegt.“ und nach Z. 590: „Singlemode-Faser trägt Strecken im zweistelligen Kilometerbereich, Multimode-Faser einige hundert Meter bis rund 2 km und ist günstiger.“ Grund: Zahlen aus Pool wörtlich gedeckt. Alternative: Paar-Texte im Pool auf Aussagen des Kurses kürzen (Singlemode „lange Strecken“, Multimode „kürzere Strecken“); Preis: M03-109 und 310 nochmals ändern und Rendertest.

### KB5 – WLAN-Reichweite 50–200 m gegen 15–30 m (M03-109)
- Kurs: K03 Z. 605–606 „5 GHz trägt rund 15–30 m und wird von Wänden und dicken Mauern stark gedämpft; 2,4 GHz trägt weiter“.
- Pool: M03-109, Paar „WLAN (drahtlos) → Funksignal 2,4 GHz/5 GHz/6 GHz, mobile Geräte, Reichweite 50−200 Meter“. Dazu M03-616 erklaerungKurz: „5-GHz-Reichweite kurz (15−30 m)“.
- Widerspruch: Zwei Zahlenangaben zur WLAN-Reichweite im selben Modul, ohne Hinweis auf Innen- und Außenbereich; die Paarzahl gilt für den Kurs-Fall 5 GHz im Gebäude nicht.
- Optionen: (Empfohlen) Pool-Text auf „Funksignal, mobile Geräte, im Gebäude je nach Band und Wänden nur wenige Meter bis einige zehn Meter“ ändern. Grund: Bleibt im Rahmen des Kurses, Fachlich unbestritten. Alternative: Kurs Z. 606 um „im Freien deutlich mehr (bis rund 100 m und darüber)“ ergänzen; Preis: neue Zahl ohne Messquelle, bleibt „angenommen“.

### KB6 – Kanalbreite 320 MHz (und 46 Gbit/s) nicht im Kurs (M03-906)
- Kurs: K03 Z. 602 „802.11be (Wi-Fi 7, seit 2024): alle drei Bänder gleichzeitig (Multi-Link Operation), 4096-QAM“. Kanalbreiten und Spitzenraten: 0 Treffer.
- Pool: M03-906, richtige Option 1 „Kanalbreiten von bis zu 320 MHz“, Distraktor 5 „bis zu 640 MHz“ mit Erklärung „Wi-Fi 7 erlaubt höchstens 320 MHz“; erklaerungKurz „verdoppelt die maximale Kanalbreite auf 320 MHz … rund 46 Gbit/s“. Verweis „Modul 03, Abschnitt 3.3 – WLAN-Standards“.
- Widerspruch: Eine von vier Lösungsoptionen und ein Distraktor beruhen auf einem Wert, der im Verweisziel fehlt (4096-QAM, MLO, 3 Bänder sind gedeckt).
- Optionen: (Empfohlen) K03 Z. 602 um „Kanalbreite bis 320 MHz (Wi-Fi 6: 160 MHz)“ ergänzen. Grund: ein Halbsatz, deckt Option und Distraktor. Alternative: Option 1 und 5 durch kursgedeckte Aussagen ersetzen; Preis: Frage umbauen, Lösungsindizes neu.

### KB7 – Wi-Fi 1–3 und 802.11a/b/g nicht im Kurs (M03-613)
- Kurs: K03 Z. 597–602 listet 802.11n, ac, ax, 6E, be. 802.11a, b, g und die Nummern Wi-Fi 1–3: 0 Treffer.
- Pool: M03-613 frage „(Wi-Fi 1 bis Wi-Fi 6)“, verweis „WLAN-Standards: 802.11b/g/n/ac/ax (Wi-Fi 1−6)“, Distraktorerklärungen „802.11g = Wi-Fi 3“, „802.11b/g nutzen nur 2,4 GHz, 802.11a/ac nur 5 GHz“. Richtige Option (Wi-Fi 4 = n, 5 = ac, 6 = ax) ist durch Z. 598–600 gedeckt.
- Widerspruch: Die Distraktorerklärungen führen Stoff, den der Verweis ankündigt und der Kurs nicht hat.
- Optionen: (Empfohlen) K03 um eine Zeile „Ältere Standards: 802.11b/g (Wi-Fi 1/3 nach heutiger Zählung, 2,4 GHz), 802.11a (5 GHz)“ ergänzen oder den Verweistext auf „WLAN-Standards: 802.11n/ac/ax“ kürzen. Alternative: Frage auf „Wi-Fi 4 bis 6“ einschränken; Preis: Distraktoren 2 und 3 neu formulieren.

### KB8 – Make-or-Buy-Kriterien und Begriffspaar „primär/unterstützend“ (M03-743)
- Kurs: K03 Z. 933–938 nennt Kernprozesse, Unterstützungsprozesse, Wertschöpfungstiefe, Make or Buy, Outsourcing senkt die Tiefe. Kriterien für die Entscheidung (Kosten, Kernkompetenz, Qualität, Abhängigkeit, Datenschutz, Kapazität): 0 Treffer.
- Pool: M03-743 pflicht-Gruppe 2 [Kosten, günstiger, wirtschaftlich, Kernkompetenz, Kerngeschäft, Know-how, Qualität, Abhängigkeit, Datenschutz, Kapazität]; erklaerungKurz „(primäre und unterstützende Aktivitäten)“.
- Widerspruch: Die Frage verlangt zwei Entscheidungskriterien, der Kurs liefert keines; Benennung „primäre Aktivitäten“ weicht von „Kernprozesse“ ab.
- Optionen: (Empfohlen) K03 nach Z. 938 ergänzen: „Typische Kriterien: Kostenvergleich, Kernkompetenz (selbst, was Wettbewerbsvorteil bringt), Qualität, Abhängigkeit vom Dienstleister, Datenschutz, vorhandene Kapazität.“ und im Pool „Kern- und Unterstützungsprozesse“ setzen. Alternative: nur Pool-Wortlaut ändern; Preis: Kriterien bleiben ohne Beleg im Kurs.

### KB9 – Proxy-Server: Schicht 7 gegen Zeile „4–7“ (M03-964)
- Kurs: K03 Z. 508 „4–7 | Gateway im engeren Sinn, Proxy, Application-Firewall | Inhalt bis hinauf zur Anwendung“.
- Pool: M03-964 erklaerungLang „Proxy-Server: arbeitet auf Schicht 7 (Anwendung) – hier nur Distraktor.“
- Widerspruch: Zahl abweichend (7 gegen 4–7). Die Richtigkeit der Aufgabe (Hub 1, Switch 2, Router 3) ist nicht berührt.
- Optionen: (Empfohlen) Pool-Satz auf „arbeitet oberhalb von Schicht 3 (Schicht 4–7) – hier nur Distraktor“ ändern. Grund: Kurs bleibt die Quelle, kein Eingriff in den Lehrtext. Alternative: Kurs-Zeile Z. 508 auf „7“ stellen; Preis: Gateway und Application-Firewall passen nicht auf reine Schicht 7.

### KB10 – Integrierte Grafik teilt sich den RAM (M03-907)
- Kurs: K03 Z. 633 „GPU: VRAM … Modelle und Texturen liegen im Grafikspeicher“; Z. 665–666 Netzteil und stärkere Grafikkarten. Integrierte Grafikeinheit: 0 Treffer.
- Pool: M03-907, richtige Option 1 „Dedizierte Grafikkarte … weil die integrierte Grafikeinheit sich den Arbeitsspeicher mit der CPU teilt“; Distraktor 6 mit gleicher Aussage. Option 2, 3, 5 sind gedeckt (Z. 654, 643, 665).
- Widerspruch: Begründung der Lösungsoption nicht im Kurs.
- Optionen: (Empfohlen) K03 Z. 633 um „Integrierte Grafik teilt sich den Arbeitsspeicher mit der CPU, eine dedizierte Karte hat eigenen VRAM“ ergänzen. Alternative: Pool-Begründung auf „… VRAM der Grafikkarte“ kürzen; Preis: Distraktor 6 muss neu begründet werden.

### KB11 – Lösungsweg „Strecke mit aktiver Komponente aufteilen“ (M03-909)
- Kurs: K03 Z. 118–119 „längere Wege, etwa zwischen Gebäuden, laufen über Glasfaser“. Zwischenverteiler mit aktiver Komponente: 0 Treffer.
- Pool: M03-909 Schritt 2, richtige Option „Die Strecke über einen Zwischenverteiler mit aktiver Komponente aufteilen oder als Lichtwellenleiter ausführen“; erklaerungKurz „… hilft nur, die Strecke mit einer aktiven Komponente aufzuteilen oder auf Lichtwellenleiter zu wechseln“.
- Widerspruch: Der Kurs nennt nur den LWL-Weg; die Alternative ist fachlich richtig, aber ungedeckt (Kupplung als Distraktor ist dagegen mit Z. 118 vereinbar).
- Optionen: (Empfohlen) Kurs Z. 119 ergänzen: „… oder die Strecke durch einen Zwischenverteiler mit aktivem Gerät (Switch) in zwei Strecken teilen“. Alternative: Pool-Option auf „… als Lichtwellenleiter ausführen“ kürzen; Preis: Option verliert eine fachlich richtige Variante, Distraktor 3 wird weniger trennscharf.

### KB12 – Dateisystem-Vergleich: Mac-Kompatibilität und APFS-Journaling (M03-606)
- Kurs: K03 Z. 576–584 Tabelle: NTFS „Windows-Standard; Journaling, Kompression, Verschlüsselung“, exFAT „von Windows, macOS und Linux les- und schreibbar“, APFS „Optimiert für SSDs, Snapshots“. NTFS unter macOS: 0 Treffer.
- Pool: M03-606, richtige Option 2 „NTFS – … auf Mac nur read-only, Schreib-Kompatibilität muss unterstützt werden“; erklaerungKurz „Mac-Schreibzugriff via Third-Party-Tools möglich“; Distraktor 4 „APFS – beste Sicherheit und Journaling“.
- Widerspruch: Die Mac-Einschränkung von NTFS ist Teil der Begründung der Lösung (Anforderung 3 „Kompatibilität mit Windows und Mac“) und steht nicht im Kurs; Kurs führt bei APFS kein Journaling.
- Optionen: (Empfohlen) In der Kurs-Tabelle bei NTFS „macOS: nur lesen ohne Zusatztreiber“ ergänzen. Alternative: Frage auf Anforderungen 1, 2, 4 beschränken; Preis: Lösung NTFS gegen exFAT neu abwägen.

### KB13 – BITV: „als Orientierung auch für Unternehmen“ (M03-020)
- Kurs: K03 Z. 709 „Die BITV … bindet öffentliche Stellen des Bundes und verlangt für deren Websites und IT-Anwendungen Barrierefreiheit.“ Z. 714 „BITV = öffentliche Stellen des Bundes · BFSG = private Anbieter · § 164 SGB IX = Beschäftigter“. Z. 716–719: die technischen Mittel gelten für alle drei Rechtsgrundlagen.
- Pool: M03-020 erklaerungLang „Verbindlich vor allem für öffentliche Stellen, als Orientierung auch für Unternehmen. Fordert u. a. Bildschirmvergrößerung, hohe Kontraste, Tastaturnavigation, Sprachausgabe, Untertitel.“
- Widerspruch: „Orientierung auch für Unternehmen“ und die Zuschreibung der Hilfsmittel an die BITV selbst stehen so nicht im Kurs; für Unternehmen gilt laut Kurs das BFSG bzw. § 164 SGB IX.
- Optionen: (Empfohlen) erklaerungLang auf „Verbindlich für öffentliche Stellen des Bundes; für private Anbieter gilt das BFSG, für den Arbeitsplatz § 164 SGB IX. Die technischen Mittel (Vergrößerung, Kontrast, Tastaturbedienung, Sprachausgabe, Untertitel) sind in allen Fällen dieselben.“ ändern. Alternative: Kursdatei lassen und nur „als Orientierung“ streichen; Preis: Rest der Aufzählung bleibt der BITV zugeschrieben.

### KB14 – TCO: Lizenzen unter Anschaffung, Garantiekosten (M03-772, M03-770)
- Kurs: K03 Z. 877–879 Tabelle: Beschaffung = Anschaffung, Lieferung, Installation, Erstschulung; Betrieb = „Strom, Kühlung, Lizenzen, Wartung, Support, Ausfallkosten“. Garantie: 0 Treffer; Z. 798 „Versicherungen, Lizenzgebühren“ unter OPEX.
- Pool: M03-772 Option 1 „Anschaffungskosten (Hardware und benötigte Lizenzen)“, richtig. M03-770 richtige Option „… inkl. Energie, Wartung, Ausfall-/Garantiekosten“.
- Widerspruch: Gering. Lizenzen stehen im Kurs in der Phase Betrieb, im Pool in der Anschaffung; „Garantiekosten“ führt der Kurs nicht. Beide Zuordnungen sind in TCO enthalten, die Frage bleibt richtig.
- Optionen: (Empfohlen) Pool-Option 1 auf „Anschaffungskosten (Hardware, Lieferung, Installation)“ setzen und Lizenzen in Option 3 aufnehmen. Alternative: nichts ändern und im Kurs „Lizenzen (einmalig) bei Beschaffung, laufend im Betrieb“ ergänzen; Preis: Kurs-Tabelle wird unübersichtlicher.

### KB15 – Interner Widerspruch im Kurs: Gateway (K03 Z. 62 gegen Z. 508–512)
- Kurs: Z. 62 „Gateway: Router an der Grenze zweier Netze, konvertiert Protokolle“. Z. 510–512 „im Alltag … Router am Netzübergang (Schicht 3); im engeren Sinn … unterschiedliche Protokollwelten … bis Schicht 7“. Z. 997–1001 (Selbsttest) „Gateway → Schnittstelle zwischen zwei Netzwerkdomänen“.
- Pool: nicht ursächlich, aber M03-977 (Firewall-Hotspot) und M03-964 benutzen den Doppelbegriff.
- Widerspruch: Z. 62 verbindet beide Bedeutungen in einem Satz („Router … konvertiert Protokolle“); für den Anfänger unscharf.
- Optionen: (Empfohlen) Z. 62 auf „Gateway: Übergang zwischen Netzen (im Alltag der Router, im engeren Sinn ein Gerät, das Protokollwelten umsetzt, siehe 3.2)“ ändern. Alternative: so lassen; Preis: Verwechslung bleibt eine Prüfungsfalle.

## Spickzettel Modul 03

Gelesen: SZ Z. 63–87. Keine Abweichung zu K03/Pool bei OSI, Twisted Pair, WLAN, Formeln, TCO (mit Entsorgung), Wertschöpfung. Hinweis ohne Befund: SZ Z. 71 listet exFAT nicht (M03-606 prüft es); kein Widerspruch.

### Kursdatei 04 (Software, Programmierung)

### KB16 – Spickzettel GPL ohne Weitergabe-Bedingung (M04-008, 009, 019, 310, 312, 703)
- Kurs: K04 Z. 519 „Wenn Sie eine geänderte Fassung weitergeben, müssen Sie den Quellcode dieser Fassung unter der GPL offenlegen. Wer GPL-Software nur im eigenen Betrieb anpasst und nicht weitergibt, muss nichts veröffentlichen.“; Z. 566 gleich.
- Spickzettel: SZ Z. 104 „GNU GPL (Copyleft: Änderungen müssen offen bleiben)“.
- Pool: M04-009 „wer GPL-Software geändert weitergibt, muss den Quellcode offenlegen“; M04-312 „Offenlegen muss nur, wer GPL-Software geändert weitergibt“; M04-703 „… bei Weitergabe“.
- Widerspruch: Der Spickzettel führt genau die Fehlerklasse A, die im Pool bereinigt wurde („Änderungen müssen offen bleiben“ liest sich als Pflicht ohne Weitergabe). Der Kurs ist richtig.
- Optionen: (Empfohlen) SZ Z. 104 ändern in „GNU GPL (Copyleft: wer eine geänderte Fassung weitergibt, muss den Quellcode offenlegen)“. Grund: Spickzettel und Pool sagen dann dasselbe wie Kurs Z. 519. Alternative: „GNU GPL (Copyleft, siehe 4.4)“; Preis: Spickzettel verliert die Kernaussage.

### KB17 – Failover mit gemeinsamem Pool wird als falsch gewertet (M04-319)
- Kurs: K04 Z. 647–651 „Failover – Lastenausgleich: beide vergeben gleichzeitig aus einem gemeinsamen Bereich, Leases werden synchronisiert“; „Split-Scope 80/20 … kein Abgleich“.
- Pool: M04-319, richtige Option 1 „Jeder DHCP-Server verwaltet einen eigenen Adresspool-Bereich (z. B. Server 1: .1–.127, Server 2: .128–.254)“; Option 2 „Beide DHCP-Server verwalten exakt denselben Adresspool und gleichen sich laufend ab“ gilt als falsch, Erklärung „Gleicher Pool bei beiden führt zu Doppelvergabe (zwei Clients bekommen .50).“; erklaerungKurz „Jeder Server hat einen ANDEREN Pool-Bereich“.
- Widerspruch: Option 2 beschreibt nach Kurs Z. 650 ein zulässiges, gängiges Verfahren (Failover mit Synchronisation); die Doppelvergabe tritt nur ohne Abgleich ein (Option 4). Außerdem liegt die Gateway-Adresse nach Kurs Z. 200–201 meist auf der ersten Host-Adresse (.1) und läge im Bereich von Server 1.
- Optionen: (Empfohlen) Option 2 als Distraktor entschärfen: „… denselben Adresspool, ohne dass sie sich abgleichen“ (Doppelvergabe) und die richtige Option um „oder gemeinsamer Bereich mit Lease-Abgleich (Failover)“ erweitern; Bereichsbeispiel .2–.127/.128–.254. Grund: Frage richtet sich dann nach Z. 649–651. Alternative: Frage auf „Split-Scope“ umtiteln; Preis: Frage wird enger, Verweistext „High Availability“ anpassen.

### KB18 – Urheberrecht „nicht übertragbar“, Nutzungsrecht (M04-703)
- Kurs: K04 Z. 493–499 „Das Urheberrechtsgesetz schützt automatisch … Software … 70 Jahre“. Nutzungsrecht, Übertragbarkeit, § 29 UrhG: 0 Treffer (nur Z. 437 „Nutzungsrechte“ bei KI-Ergebnissen).
- Pool: M04-703 richtige Option 3 „Bei proprietärer Software erwirbt der Kunde in der Regel nur ein Nutzungsrecht, nicht das Urheberrecht“; Distraktor 4 „Urheberrecht … kann … verkauft werden“, Erklärung „In Deutschland ist das Urheberrecht nicht übertragbar; verkauft werden können nur Nutzungsrechte.“
- Widerspruch: Zwei der Entscheidungen (richtig und falsch) beruhen auf einer Regel, die das Verweisziel nicht enthält.
- Optionen: (Empfohlen) K04 nach Z. 499 ergänzen: „Das Urheberrecht selbst ist in Deutschland nicht übertragbar (§ 29 UrhG); übertragen werden nur Nutzungsrechte. Wer Software kauft, erwirbt in der Regel ein Nutzungsrecht.“ Alternative: Option 3 und 4 aus der Frage nehmen; Preis: Frage verliert zwei Optionen, Ersatz nötig.

### KB19 – LibreOffice-Lizenz MPL 2.0 / LGPLv3 (M04-120)
- Kurs: K04 Z. 411–414 Open Source (GPL, MIT, Apache License), Z. 516–521 GPL. MPL, LGPL: 0 Treffer.
- Pool: M04-120, richtige Option „LibreOffice Draw ist kostenfrei und quelloffen (MPL 2.0 / LGPLv3); wer die Software nur einsetzt und nicht weitergibt, muss nichts offenlegen“; erklaerungKurz „LibreOffice steht unter MPL 2.0 / LGPLv3“.
- Widerspruch: Konkrete Lizenznamen ohne Kursbeleg; die Kernaussage (Pflicht erst bei Weitergabe) ist durch Z. 519 gedeckt.
- Optionen: (Empfohlen) Pool-Text auf „quelloffen (freie Lizenz, Pflichten nur bei Weitergabe veränderter Software)“ kürzen. Grund: Prüfstoff bleibt kursgedeckt, keine Kursänderung. Alternative: K04 Z. 413 um „MPL, LGPL (abgeschwächtes Copyleft, z. B. LibreOffice)“ ergänzen; Preis: neuer Stoff, Lizenzkunde wächst über den AP1-Rahmen hinaus.

### KB20 – `ss -tulpn` gegen Kursbefehl `ss -tuln` (M04-981)
- Kurs: K04 Z. 726 „Aktive Verbindungen und offene Ports … Linux: `netstat -an` oder `ss -tuln`“; Z. 724 `dig` ✓, Z. 723 `traceroute` ✓. Die Option `-p` (Prozess): 0 Treffer.
- Pool: M04-981 Aufgabe 1 „… lauschenden TCP- und UDP-Ports mit zugehörigem Prozessnamen und numerischen Adressen (Linux, ss)“, akzeptiert u. a. `ss -tulpn`, `ss -tulpen`.
- Widerspruch: Der Kurs lehrt `ss -tuln` (ohne Prozess); die Aufgabe verlangt `-p`, das der Kurs nicht nennt.
- Optionen: (Empfohlen) K04 Z. 726 auf „`ss -tuln` (mit `-p` zusätzlich der Prozess: `ss -tulpn`)“ ergänzen. Grund: ein Halbsatz, Aufgabe bleibt wie umgesetzt. Alternative: Prompt auf „ohne Prozessname“ ändern und `ss -tuln` akzeptieren; Preis: akzeptiert-Liste und Aufgabe nochmals ändern.

### KB21 – NAT im Verweisziel von IP-Adressen (M04-905)
- Kurs: K04 Z. 126–132 private Bereiche „im Internet nicht routbar“; NAT: 0 Treffer in K04 (K03 Z. 327–333 als AP2).
- Pool: M04-905 erklaerungKurz „… ins Internet gelangen die Geräte über NAT im Router“, verweis „Modul 04, Abschnitt 4.1 – Netzwerkkonfiguration und IP-Adressierung“.
- Widerspruch: Nebenaussage, nicht Lösungsgrund; Begriff steht in K03 (AP2-markiert), nicht im Verweisziel.
- Optionen: (Empfohlen) Satz in der Erklärung belassen und „(siehe Modul 03, 3.1 NAT/PAT)“ anhängen. Alternative: Satz streichen; Preis: Hinweis auf den Internetzugang geht verloren.

### Ohne Befund (K04, Kurs gegen Pool deckungsgleich)
M04-111 (include/extend, K04 Z. 1196–1198), M04-209 (abstrakte Klasse, Z. 1245–1247), M04-118 und M04-538 (Subnetting, Tabelle Z. 157–165, Beispiele Z. 167–177), M04-462 (Klasse A–C, Z. 117–121), M04-104 (IPv6 128 Bit, fe80::/10, Z. 82–84), M04-215 (PowerShell, Z. 978), M04-223 (Z. 862–872), M04-112/314/316 (VPN, Zero Trust, Z. 677–708), M04-204/438/322 (Befehlsfolge, Z. 723–764, 784–809), M04-516 (A/CNAME-Regel, Z. 778–782), M04-016/486 (1:n, Zwischentabelle, Z. 1511–1537), M04-017/117/201/301/305/461 (Lasten-/Pflichtenheft, Z. 33–63), M04-106/503 (Schreibtischtest, Z. 1387–1418), M04-996 (Klassendiagramm, Z. 1228–1237), M04-501/922/924/004/402/114/735 (soweit Kurs betroffen: Z. 897–935, 598–660, 1344–1369; M04-735 prüft Fehlertoleranz/CI, beides im Kurs Z. 1326, 1355).

## Spickzettel Modul 04

Gelesen: SZ Z. 91–118. Befund KB16 (GPL, Z. 104). Übrige Zeilen (Lastenheft/Pflichtenheft Z. 93, RFC 1918 Z. 95, APIPA Z. 96, DORA Z. 98, include/extend Z. 113, m:n Z. 117) stimmen mit K04 und Pool überein.

## Ergebnis

Geprüft: 93 Ä-Fragen (M03: 50, M04: 43), 21 Befunde (KB1–KB15 Kurs 03, KB16 Spickzettel M04, KB17–KB21 Kurs 04). Fachlich widersprüchlich (Zahl/Aussage gegen Kurs): KB5, KB9, KB13, KB16, KB17; Begriff oder Zahl fehlt im Verweisziel: die übrigen.
Tiefe (ehrlich): Alle 93 sind gegen Befundzeile und Kursabschnitt abgeglichen. Das ganze Pool-Objekt gelesen habe ich nur bei den inhaltlich relevanten (M03: 008, 010, 012, 020, 024, 067, 080, 103, 109, 113, 117, 206, 207, 310, 311, 603, 606, 608, 609, 612, 613, 616, 618, 619, 723, 743, 770, 771, 772, 774, 843, 854, 906, 907, 909, 964, 977; M04: 008, 009, 016, 019, 104, 111, 112, 114, 118, 120, 204, 209, 215, 223, 312, 316, 319, 322, 438, 461, 486, 501, 516, 703, 905, 981, 996). Nur gegen Befundzeile und Kursstelle geprüft (Tippfehler, Grammatik, Firmennamen, Rechen-Ä): M03 052, 105, 301, 304, 306, 314, 533, 541, 610, 776, 780, 908, 940; M04 004, 017, 106, 117, 201, 301, 305, 310, 314, 402, 462, 503, 538, 735, 922, 924. Die Rechen-Ä stimmen mit K03 Z. 761–771 und Z. 869–891 überein.

Geprüfte IDs M03 (50): 008, 010, 012, 020, 024, 052, 067, 080, 103, 105, 109, 113, 117, 206, 207, 301, 304, 306, 310, 311, 314, 533, 541, 603, 606, 608, 609, 610, 612, 613, 616, 618, 619, 723, 743, 770, 771, 772, 774, 776, 780, 843, 854, 906, 907, 908, 909, 940, 964, 977.
Geprüfte IDs M04 (43): 004, 008, 009, 016, 017, 019, 104, 106, 111, 112, 114, 117, 118, 120, 201, 204, 209, 215, 223, 301, 305, 310, 312, 314, 316, 319, 322, 402, 438, 461, 462, 486, 501, 503, 516, 538, 703, 735, 905, 922, 924, 981, 996.

## Abgleich C: Kurs gegen Pool (Regel B106) – Module 06 und 07, Stand 01.12.2026

Methode: Lehrtext (`06_…md`, `07_…md`, `99_Spickzettel.md` Abschnitte M06/M07) gegen die als richtig gewertete Aussage der Ä-Fragen
(musterloesung, richtige Option, erklaerungKurz/Lang) gelesen, nicht gegen den Fragetext. Nur lesend; keine Repo-Datei geändert.
Zeilennummern gelten für den Arbeitsbaum vom 01.12.2026 (`06_…md` Z. 1–793, `07_…md` Z. 1–1118).

## 0. Bereits umgesetzte Kurs-Befunde: im Kurs geprüft

| Befund laut QUALITAET | Kursstelle | Ergebnis |
|---|---|---|
| M06-006 Frist Art. 12 Abs. 3 | 06 Z. 157–158 „binnen eines Monats (Art. 12 Abs. 3) … um zwei Monate verlängerbar“ | steht so da |
| M06-030 Strukturanalyse | 06 Z. 238 „Objekt definieren (Strukturanalyse)“ | steht so da |
| M06-040/062 TLS-Inspection | 06 Z. 660–662 (⚠️ Verschlüsselung) | steht so da |
| M06-051 Quadrantennamen | 06 Z. 334–335 „vermindern“, „vermeiden oder übertragen“ | Pool nutzt dieselben Wörter |
| M07-007/101/302/310 Pönale | 07 Z. 53 „Eine Pönale muss ausdrücklich vereinbart sein“ | Pool-Texte sagen „sofern eine Pönale vereinbart ist“ (007, 101, 302 gelesen) |
| M07-006/309 Lösungszeit 4 h = Standard | 07 Z. 44 | Pool M07-006/309 stimmen überein |
| M07-010/012/313/314/921/922 Nachkalkulation | 07 Z. 951–967, 1068, 1076 „> 100 % = Mehrkosten / unwirtschaftlicher“, „Kostenerreichungsgrad“ | Pool: `Nachkalkulationsquote` hat 0 Treffer; M07-010, 313, 314 sagen „Kostenerreichungsgrad“ und „Mehrkosten“ |
| M07-204/222 fünf Personentypen | 07 Z. 631–637 | Pool nennt fünf Typen (204, 222 gelesen) |
| M07-116 Mission/Vision/Leitbild | 07 Z. 200–205 | Pool trennt sie |
| M07-461 RTO/RPO | 06 Z. 422–423 (Modul 06, 6.4) | Verweis zeigt jetzt auf 6.4, dort steht es |
| M07-950 Verweis Priorisierungsmatrix | Verweis auf Modul 01, 1.3 | nur Verweis geprüft, Modul 01 nicht gelesen (offen) |

## 1. Kursdatei 06_IT-Sicherheit_und_Datenschutz.md (und Spickzettel M06)

### KC1 – Verhältnis DSGVO ↔ BDSG fehlt (M06-208)
- Kurs: Z. 149 Überschrift „### Datenschutzgesetze: DSGVO und BDSG“; darunter (Z. 151–182) kein Satz zum Verhältnis. BDSG kommt nur in der Tabelle Z. 78 („Art. 37 DSGVO, § 38 BDSG“) vor.
- Pool M06-208, richtige Option: „Das BDSG ergänzt die DSGVO dort, wo sie den Staaten Spielraum lässt“ (erklaerungLang: Öffnungsklauseln, Unionsrecht geht vor, § 38 BDSG).
- Widerspruch: Kein Widerspruch, aber das Verweisziel (6.1 „Datenschutzgesetze: DSGVO und BDSG“) nennt weder Öffnungsklausel noch Vorrang; Begriff nicht im Kurs.
- Vorschlag: (Empfohlen) Zwei Sätze unter Z. 151 einfügen: „Die DSGVO gilt als EU-Verordnung unmittelbar; das BDSG ergänzt sie dort, wo sie den Mitgliedstaaten Spielraum lässt (Öffnungsklauseln, z. B. § 38 BDSG). Bei Widerspruch geht das Unionsrecht vor.“ Grund: Frage verweist ausdrücklich auf diesen Abschnitt, Preis: 2 Zeilen. Alternative: Verweis der Frage auf „6.1 Rechte der Betroffenen“ umbiegen, bringt nichts, weil dort auch nichts steht.

### KC2 – Inhalt der Auskunft nach Art. 15 (M06-020, M06-940)
- Kurs: Z. 157 „**Auskunftspflicht:** Unternehmen muss offenlegen, welche Daten es speichert – Antwort binnen eines Monats …“
- Pool M06-020 (musterloesung): „Herkunft der Daten …; Zweck der Verarbeitung …; Empfänger der Daten …; Speicherdauer; Betroffenenrechte (Berichtigung, Löschung, Widerspruch)“. M06-940 (erklaerungLang): „welche Daten … gespeichert sind, woher sie kommen und an wen sie weitergegeben werden“.
- Widerspruch: Der Kurs kennt nur „welche Daten“. Zwecke, Herkunft, Empfänger, Speicherdauer stehen nirgends in 06. Wer kursgetreu antwortet, trifft zwar „gespeicherte Daten“, die Pool-Liste ist aber nicht aus dem Kurs lernbar.
- Vorschlag: (Empfohlen) Z. 157 erweitern: „… welche Daten es speichert, **wozu** (Zwecke), **woher** sie stammen, **an wen** sie gehen (Empfänger) und **wie lange** sie gespeichert werden (Art. 15)“. Grund: Prüfungsrelevant, die Frage ist AP1-Stufe 2, Preis: 1 Zeile. Alternative: Musterlösung auf „gespeicherte Daten + Zweck“ kürzen; Preis: Pool-Änderung und Verlust von Prüfungsinhalt.

### KC3 – Pseudonymisierung als TOM (M06-774; verwandt M06-403)
- Kurs: Z. 34–46 TOM-Listen (technisch/organisatorisch) nennen Verschlüsselung, Virenschutz, Firewall, Backup, Segmentierung bzw. Richtlinien, Schulung, Berechtigungskonzepte, Zutritt, Incident Management. Pseudonymisierung steht nur in Z. 175–182 ohne Bezug zu Art. 32.
- Pool M06-774 (loesungIndizes 0–3): „Pseudonymisierung der Daten, wo dies möglich ist.“ ist richtig; erklaerungLang: „Art. 32 DSGVO nennt beispielhaft geeignete TOM: … Pseudonymisierung …“.
- Widerspruch: Der Kurs führt Pseudonymisierung nicht als TOM; ein Lerner, der nur die TOM-Liste kennt, wertet die Option als falsch.
- Vorschlag: (Empfohlen) In Z. 35 (Technische Maßnahmen) „Pseudonymisierung (siehe unten)“ ergänzen; Grund: Art. 32 Abs. 1 lit. a nennt sie ausdrücklich, Preis: 1 Zeile. Alternative: Option im Pool entfernen; Preis: Pool-Änderung, Art.-32-Inhalt geht verloren.
- Pool-seitiger Hinweis (kein Kurs-Befund): M06-403 erklaerungLang führt „Datenschutz-Folgenabschätzung“ unter organisatorischen TOM nach Art. 32; die DSFA ist eine eigene Pflicht (Art. 35). Wording im Pool prüfen.

### KC4 – „Authentizität“ als Schutzziel ohne Definition (M06-012)
- Kurs: Z. 22–26 CIA-Tabelle nennt drei Schutzziele; „Authentizität“ steht nur in Z. 556–557 als Wirkung von Zertifikat/Signatur.
- Pool M06-012 (paare): „Authentizität → Digitale Signatur und Zertifikat“ neben Vertraulichkeit/Integrität/Verfügbarkeit; Verweis „6.1 CIA-Schutzziele“.
- Widerspruch: Das Verweisziel kennt vier Ziele nicht. Die Zuordnung ist über Z. 556–557 lösbar, der Begriff wird aber im CIA-Abschnitt nicht eingeführt.
- Vorschlag: (Empfohlen) Unter Z. 28 einen Satz: „Häufig wird als viertes Ziel die **Authentizität** genannt (Echtheit des Absenders; Maßnahmen: digitale Signatur, Zertifikat).“ Grund: Pool und Kurs sprechen dieselbe Sprache, Preis: 1 Zeile. Alternative: Paar im Pool auf Vertraulichkeit/Integrität/Verfügbarkeit + Extra kürzen; Preis: Pool-Änderung.

### KC5 – Passwort-Wiederverwendung / Credential-Stuffing (M06-205)
- Kurs: Z. 85 „**Keine Wiederverwendung** der letzten 5 Passwörter“ (gemeint ist die Passwort-Historie beim selben Konto); Z. 89–90 Passwort-Manager „erzeugt für jeden Dienst ein eigenes zufälliges Passwort“. Das Wort „Credential-Stuffing“ fehlt in 06.
- Pool M06-205 (richtige Option): „Credential-Stuffing: Der Angreifer probiert das Passwort auf vielen anderen Services aus … Lösung: Passwort-Manager + eindeutige Passwörter + 2FA.“ Verweis 6.4 „Authentifizierung und Passwort-Sicherheit“.
- Widerspruch: Kein inhaltlicher Widerspruch; Begriff und Gefahr (dasselbe Passwort bei mehreren Diensten) stehen im Kurs nicht, und „Keine Wiederverwendung“ in Z. 85 ist doppeldeutig.
- Vorschlag: (Empfohlen) Z. 85 trennen: „Passwort-Historie: die letzten 5 nicht erneut verwenden“ und neu „**Pro Dienst ein eigenes Passwort** – sonst öffnet ein Leak bei einem Dienst alle Konten (Credential-Stuffing)“. Grund: schließt die Lücke und entschärft die Doppeldeutigkeit, Preis: 2 Zeilen. Alternative: nur Begriff in Z. 89 nachtragen; Preis: Doppeldeutigkeit bleibt.

### KC6 – Signatur: Nicht-Abstreitbarkeit und eIDAS (M06-112, M06-305)
- Kurs: Z. 557 „Hash wird mit privatem Schlüssel signiert → Authentizität + Integrität“. Kein Hinweis auf Nicht-Abstreitbarkeit oder qualifizierte Signatur.
- Pool M06-112/305 (erklaerungLang): „Auch die Nicht-Abstreitbarkeit ist damit gewährleistet“; „der eigenhändigen Unterschrift gleichgestellt ist sie nur als qualifizierte elektronische Signatur nach eIDAS“.
- Widerspruch: Nur Zusatzinhalt, der im Kurs fehlt; die Pflichtbegriffe der Frage hängen nicht daran. Niedrige Priorität.
- Vorschlag: (Empfohlen) Z. 557 um „(Nicht-Abstreitbarkeit; rechtlich der Unterschrift gleichgestellt nur als qualifizierte Signatur nach eIDAS)“ ergänzen, 1 Zeile. Alternative: Absatz in den Pool-Erklärungen streichen; Preis: Pool-Änderung, Lerninhalt weg.

### KC7 – Schutzbedarf „Netzwerk – Vertraulichkeit: Sehr hoch“ (Kurs-eigener Fachfehler, Beleg M06-119)
- Kurs: Z. 254 „Sehr hoch | Existenzbedrohend, katastrophal“ und Z. 264 „| **Netzwerk** | Vertraulichkeit | Sehr hoch | Datenübertragung über Internet möglich |“, daraus Z. 266 „Gesamtschutz: Sehr hoch (wegen Maximumprinzip)“.
- Pool M06-119 (musterloesung): Kundendaten → Vertraulichkeit **Hoch**; „Sehr hoch wäre der Bedarf erst bei besonders schutzwürdigen Daten wie Zahlungs- oder Gesundheitsdaten“; Gesamt „Hoch“.
- Widerspruch: Die Begründung „Übertragung über das Internet möglich“ erfüllt die eigene Definition „existenzbedrohend“ (Z. 254) nicht und ist strenger als die Pool-Logik für dieselben Kundendaten. Ein Lerner sieht zwei Maßstäbe.
- Vorschlag: (Empfohlen) Z. 264 auf „Hoch | Kundendaten laufen über das Netz; Verschlüsselung nötig“ und Z. 266 auf „gewählt nach Maximumprinzip: Hoch“ ändern. Grund: gleiche Skala wie Definition und Pool, Preis: 2 Zeilen; prüfen, ob „Sehr hoch“ des Gesamtschutzes anderswo zitiert wird (Grep nötig). Alternative: Begründung auf „Netz transportiert Zahlungsdaten“ ändern und „Sehr hoch“ behalten; Preis: Beispiel wird erfunden, Pool-Notebook (Hoch) bleibt widersprüchlich.

### KC8 – Meldefrist Art. 33: Begründung der Verspätung (M06-110, M06-313)
- Kurs: Z. 193 „unverzüglich, möglichst binnen 72 Stunden nach Bekanntwerden“; keine Aussage zur Verspätung.
- Pool M06-110/313 (erklaerungLang): „wer später meldet, muss die Verzögerung begründen (Art. 33 Abs. 1)“.
- Widerspruch: Keiner, nur Zusatz. Niedrige Priorität.
- Vorschlag: (Empfohlen) Z. 196 ergänzen: „Wer nach 72 Stunden meldet, muss die Verzögerung begründen.“ Alternative: Satz im Pool belassen (Kurs bleibt ohne), Preis: Stoff nur im Pool.

### KC9 – Incident Response: „neu aufgesetzt“ (M06-960, Hinweis)
- Kurs: Z. 204 „⛔ Nicht sofort neu aufsetzen“, Z. 208 „Wiederherstellen … aus sauberem Backup“.
- Pool M06-960 (erklaerungLang): „Systeme werden aus sauberen Backups wiederhergestellt **oder neu aufgesetzt**“.
- Widerspruch: Nur scheinbar (Kurs sagt „nicht sofort“; Pool spricht von Phase 4). Ein Lerner kann es als Widerspruch lesen.
- Vorschlag: (Empfohlen) Pool-Text auf „… nach Beweissicherung aus sauberem Backup oder durch Neuaufsetzen …“ präzisieren. Alternative: Kurs Z. 204 um „erst nach Beweissicherung und Ursachenklärung“ ergänzen.

### Geprüft ohne Befund (Kurs 06)
M06-006, 016 (Art.-32-Formel jetzt „gilt als Stand der Technik“; im Kurs steht MFA nur als „bevorzugt“, Z. 88 – optional „Stand der Technik“ nachtragen), 030, 040, 051, 073, 080, 081, 106, 107, 110 (Frist/Art. 34 stimmen mit Z. 193–197), 301 (Passwort-Manager, Z. 89–90 stimmt), 302/303 (Faktoren Z. 561–566 stimmen; SIM-Swap, Brute-Force im Kurs nicht, kein Widerspruch), 304 (TLS 1.3, Z. 535–537 stimmt wörtlich), 311 (Paare = Z. 106–112), 313, 403, 501 (Argon2/bcrypt Z. 86; „PBKDF2“ nur im Pool), 702 (Z. 48–50 stimmt), 750, 771 (Z. 405–412), 945, 950, 951 (Matrix-Logik Z. 329–350).

## 2. Kursdatei 07_Leistungserbringung_und_Auftragsabschluss.md (und Spickzettel M07)

### KC10 – Cross-Selling als „Upsell“ erklärt (Selbsttest 7.7, M07-602, M07-205)
- Kurs: Z. 1098 „Cross-Selling: Ein zusätzliches Problem des Kunden lösen (**Upsell** zu neuem Produkt/Service).“ Der Begriff Up-Selling kommt sonst im Kurs 07 nicht vor (Z. 1016 nur „Upgrades und Erweiterungen“).
- Pool M07-602 (Paare): „Cross-Selling – Zusatzprodukte aus anderem Bereich“; „Up-Selling – Upgrade zu einem höherwertigen Produkt derselben Art (z. B. 8 GB RAM statt 4 GB)“. M07-205 (richtige Option): „(1) ist Upselling (höherwertige Variante desselben Produkts), (2) ist Cross-Selling (komplementäres neues Produkt)“.
- Widerspruch: Der Kurs nennt Cross-Selling „Upsell“; der Pool trennt beides. Wer Z. 1098 lernt, vertauscht die Begriffe.
- Vorschlag: (Empfohlen) Z. 1098 ändern in „Cross-Selling: ein ergänzendes Produkt aus einem anderen Bereich (Netzwerk → Sicherheitslösung). Up-Selling: eine höherwertige Variante desselben Produkts.“ und in Z. 1016–1017 „Upgrades und Erweiterungen“ um „(Up-Selling)“ ergänzen. Grund: beseitigt den einzigen echten Begriffswiderspruch, Preis: 2 Zeilen. Alternative: Pool auf „Upgrade“ statt „Up-Selling“ umstellen; Preis: fünf Fragen ändern, Prüfungssprache ist aber „Upselling“.

### KC11 – Umfang des Rechtsverlusts nach § 640 Abs. 3 BGB (M07-039, 202, 217, 223, 306)
- Kurs: Z. 731–732 „Ohne diesen Vorbehalt verliert er **sie** [seine Mängelrechte] für bekannte Mängel (§ 640 Abs. 3 BGB)“; Z. 891 „verliert dafür wesentliche Mängelrechte“.
- Pool M07-039 (Distraktorerklärung 3, falsche Option) und M07-202/217/223/306 (richtige Aussagen): „Nacherfüllung, Minderung und Rücktritt gehen dafür verloren (§ 640 Abs. 3 BGB); Schadensersatz bleibt.“
- Widerspruch: Z. 732 liest sich wie ein Verlust aller Mängelrechte, Z. 891 sagt „wesentliche“ ohne Liste. Der Pool nennt drei Rechte und grenzt Schadensersatz aus. Die Prüfungsfragen verlangen genau diese Abgrenzung; der Kurs liefert sie nicht.
- Vorschlag: (Empfohlen) Z. 732 und Z. 891 auf „verliert dafür **Nacherfüllung, Minderung und Rücktritt**; Schadensersatz bleibt“ ändern. Grund: gleicht Kurs und fünf Pool-Fragen an, Preis: 2 Zeilen. Alternative: nur Z. 891 ändern; Preis: Z. 732 bleibt unscharf.

### KC12 – Rechte bei Verzug fehlen im Kurs (M07-118)
- Kurs: Z. 83–85 „Verzug – Lieferverzug … Zahlungsverzug“; Z. 87–91 „Rechte des Käufers bei Vertragsstörung (Kurzform): Nacherfüllung (Nachbesserung), Minderung, Rücktritt, Schadensersatz“; Z. 118 „Erst nach erfolglosem Fristablauf: Rücktritt, Minderung oder Schadensersatz“. In der Aufgabenliste Z. 153 steht „Was bedeutet ‚Lieferverzug‘ und welche Rechte hat der Käufer?“ ohne Antwort.
- Pool M07-118 (richtige Option und erklaerungLang): „Rücktritt nach erfolgloser Nachfrist + Konventionalstrafe (2.000 EUR für 4 Wochen) + Schadensersatz bei Verschulden“; „Beim Verzug heißt das nicht Nacherfüllung – die gehört zu den Mängelrechten.“
- Widerspruch: Der Kurs hängt Verzug unter dieselbe Rechteliste wie Mängel, inklusive „Nacherfüllung“. Der Pool sagt ausdrücklich, Nacherfüllung gehöre nicht zum Verzug; stattdessen Nachfrist zur Leistung und Konventionalstrafe (Z. 73 nennt die Strafe nur als Vertragsbestandteil, ohne Staffel/Deckel).
- Vorschlag: (Empfohlen) Nach Z. 85 einen Absatz „**Rechte bei Verzug:** Nachfrist zur Leistung setzen → bei Fristablauf Rücktritt; Schadensersatz bei Verschulden; vereinbarte Konventionalstrafe (je Woche, meist mit Deckel). Nacherfüllung ist ein Mängelrecht, kein Verzugsrecht.“ und Z. 87 „bei Vertragsstörung“ auf „bei mangelhafter Leistung (Mängelrechte)“ ändern. Grund: schließt die Lücke, die die Aufgabenliste Z. 153 selbst aufwirft, Preis: ca. 4 Zeilen. Alternative: Frage M07-118 aus der Verweiskette 7.1 lösen und auf Aufgabenliste verweisen; Preis: Stoff bleibt im Kurs offen.

### KC13 – Abnahme: Gefahrtragung (§ 644 BGB) und Beweislast (M07-306, M07-441)
- Kurs: Z. 737 „**Gefahrenübergang:** Mit **Unterzeichnung** gehen Risiken vom Auftragnehmer auf Auftraggeber über.“ Z. 740 „**Beweismittel:** Im Streitfall ist das Protokoll Beweis für Leistungserbringung.“ Eine Beweislastumkehr und § 644 BGB werden nicht genannt; Z. 721–724 sagt gleichzeitig, auch die konkludente Abnahme löst Gefahrenübergang aus.
- Pool M07-306 (Paare): „Beweislast für einen Mangel – Kehrt sich mit der Abnahme um und liegt danach beim Auftraggeber“; „Gefahrtragung – Liegt bis zur Abnahme beim Auftragnehmer und geht mit ihr auf den Auftraggeber über“. M07-441 (erklaerungLang): „Mängel können auch nach dem Abnahmeprotokoll noch reklamiert werden, aber die Beweislast liegt dann beim Auftraggeber.“
- Widerspruch: (a) Kurs „mit Unterzeichnung“ gegen Pool „mit der Abnahme“ (ohne Unterschrift möglich, siehe Kurs Z. 712–724); (b) „Beweismittel“ ist etwas anderes als „Beweislastumkehr“, der Begriff fehlt im Kurs.
- Vorschlag: (Empfohlen) Z. 737 „Mit der Abnahme (auch ohne Unterschrift, § 644 BGB) …“ und Z. 740 um „Nach der Abnahme muss der Auftraggeber den Mangel beweisen (Beweislastumkehr); vorher muss der Auftragnehmer die Mangelfreiheit belegen“ ergänzen. Grund: schließt die Abweichung zwischen Kurs-Text und Pool, Preis: 2 Zeilen. Alternative: Zeile „Beweislast“ im Pool streichen; Preis: Pool-Änderung, geprüfter Inhalt geht verloren.

### KC14 – SLA „ersetzt die Vertragsart nicht“ gegen Musterlösung Cloud-VMs (M07-302)
- Kurs: Z. 54–56 „Sie [die Pönale] **ersetzt die Vertragsart nicht**: ob Erfolg (Werkvertrag) oder Tätigwerden (Dienstvertrag) geschuldet ist, entscheidet weiter der Vertrag — das SLA konkretisiert nur die messbare Servicegüte.“
- Pool M07-302 (musterloesung): „Es ist NICHT … (3) Dienstvertrag im klassischen Sinne – es ist eine Dauerleistung mit definierten Qualitätsstandards … Das SLA mit Verfügbarkeitszusage ist typisch … und unterscheidet diese von klassischen BGB-Kategorien.“ erklaerungLang: „Mischform aus Miete, Dienstvertrag und vertraglicher Zusage.“
- Widerspruch: (a) Musterlösung grenzt den Dienstvertrag aus, die erklaerungLang zählt ihn als Bestandteil, intern widersprüchlich. (b) Der Kurs sagt, das SLA ändere die Vertragsart nicht und „Servicevertrag mit SLA“ ist dort eine eigene Zeile der Vertragsarten (Z. 40, 136); die Musterlösung begründet den Servicevertrag damit, dass er „klassische BGB-Kategorien“ verlasse.
- Vorschlag: (Empfohlen) Musterlösung und erklaerungLang gleichziehen: „Servicevertrag mit SLA (Kurs 7.1): laufende Leistung mit messbarer Verfügbarkeit; weder Kauf noch Werkvertrag; Mietanteil für die VMs, Service durch das SLA“; „Mischform aus Miete und Dienstvertrag“ streichen oder in beiden Texten gleich führen. Grund: Kurs bleibt Maßstab, Preis: zwei Pool-Absätze. Alternative: Kurs Z. 28 um „Cloud-/Hosting-Verträge mit SLA sind Mischverträge“ ergänzen; Preis: neue Kurs-Aussage, die erst belegt werden muss.

### KC15 – Lessons Learned und Kundenbindung (M07-016)
- Kurs: Z. 993–1004 „Lessons Learned“: Tabelle gut/besser/Maßnahme; „Nutzen: Lessons Learned verhindern, dass gleiche Fehler wiederholt werden. Kontinuierliche Verbesserung (KVP / Kaizen).“ Nachfolgeaufträge stehen erst in Z. 1006–1024, Kundenbindung/Kundenbeziehung nicht als Nutzen von Lessons Learned.
- Pool M07-016 (musterloesung): „Sie stärken zudem die Kundenbeziehung … steigt die Wahrscheinlichkeit von Nachfolgeaufträgen … ein Instrument der Kundenbindung.“ Pflichtbegriffe: Gruppe 3 „Nachfolgeaufträge / Kundenbindung / Kundenbeziehung“ ist weiterhin **Pflicht** (Z. 589–592), nicht Kür; QUALITAET_M07 verlangte Kür.
- Widerspruch: Eine kursgetreue Antwort (gut/schlecht/Maßnahmen, KVP) erfüllt Pflicht 3 nicht. Der V-Eintrag „Ä“ ist hier nicht (vollständig) umgesetzt.
- Vorschlag: (Empfohlen) Pflicht-Gruppe 3 in `kuer` verschieben und Pflicht 2 um „Fehler vermeiden“ erweitern (so wie QUALITAET_M07 es forderte); Kurs unverändert. Grund: Kurs bleibt Maßstab, Preis: kleine Pool-Änderung, Trennschärfe-Suite vorher messen. Alternative: Kurs Z. 1004 um „… und stärken das Vertrauen für Nachfolgeaufträge“ ergänzen; Preis: neue Kurs-Aussage, Pflicht bleibt hart.

### KC16 – Wartungsvertrag: „Updates/Patches“ als Pflicht (M07-604)
- Kurs: Z. 1013–1014 „Wartungsverträge: Nach Projektabschluss: Angebot eines SLA-Servicevertrag für laufende Wartung. Beispiel: ‚Für 500 EUR/Monat übernehmen wir 24/7-Monitoring und Notfall-Support.‘“ Updates/Patches stehen nicht in 7.7.
- Pool M07-604, Pflichtbegriffe Gruppe 1: „Updates / Patches / Sicherheits-Updates“; Musterlösung (1) „Laufende Sicherheits-Updates: Monatliche Patches …“.
- Widerspruch: Kursgetreue Antwort „24/7-Monitoring, Notfall-Support, SLA“ erfüllt Pflicht 1 nicht (Pflicht 2 nur über „Monitoring“). Pflicht 4 „präventive Wartung“ wurde bereits in die Kür verschoben (siehe Tabelle), Pflicht 1 ist offen.
- Vorschlag: (Empfohlen) Gruppe 1 in `kuer`, Pflicht 1 auf „SLA / Monitoring / Support / Notfall“; Kurs Z. 1014 um „Updates und Patches“ ergänzen ist die zweite Hälfte. Grund: macht die Pflichtbegriffe aus dem Verweisziel ableitbar, Preis: kleine Pool-Änderung plus 1 Kurszeile. Alternative: nur Kurs ergänzen („… 24/7-Monitoring, Updates/Patches, Notfall-Support“); Preis: Kurs-Erweiterung ohne Quellenbeleg.

### KC17 – Handlungsvollmacht: Erteilung, Form, Außenwirkung, Genehmigung (M07-405, M07-409)
- Kurs: Z. 507–527: Handlungsvollmacht „nicht eintragungspflichtig“ (Z. 522); Prokura erteilt nur Inhaber (Z. 513); § 54 Abs. 2 HGB (Z. 525–527). Nicht im Kurs: wer die Handlungsvollmacht erteilen darf, Formfreiheit, § 54 Abs. 3 (Beschränkung gegenüber gutgläubigen Dritten), Unbeschränkbarkeit der Prokura nach außen, nachträgliche Genehmigung, „Generalhandlungsvollmacht“.
- Pool M07-409 (musterloesung): „Erteilen darf … der Inhaber beziehungsweise bei der GmbH der Geschäftsführer; anders als bei der Prokura kann sie aber auch durch einen selbst Bevollmächtigten erteilt werden … Eine Form ist nicht vorgeschrieben … nicht eintragungsfähig … interne Grenze wirkt gegenüber einem gutgläubigen Dritten nur, wenn dieser sie kannte oder kennen musste.“ Pool M07-405 (richtige Option): „Mit besonderer Befugnis für Kreditgeschäfte oder durch nachträgliche Genehmigung des Inhabers“; Frage nennt „Generalhandlungsvollmacht“.
- Widerspruch: Kein Widerspruch, aber vier Aussagen der richtigen Antworten stehen nicht im Verweisziel 7.4 (Pflichtbegriffe von 409 hängen an Erteilung durch „Inhaber / Geschäftsführer / Bevollmächtigt“).
- Vorschlag: (Empfohlen) Nach Z. 527 einen Block „Handlungsvollmacht im Überblick“: Erteilung durch Inhaber, Geschäftsführer oder einen Bevollmächtigten; formfrei (ausdrücklich oder stillschweigend); nicht eintragungsfähig; interne Grenzen wirken nach außen nur bei Kenntnis oder Kennenmüssen (§ 54 Abs. 3 HGB); Überschreitung wird durch nachträgliche Genehmigung wirksam; Prokura nach außen nicht beschränkbar (§ 50 HGB). Grund: deckt 405 und 409 ab, Preis: ca. 6 Zeilen. Alternative: Pflicht von M07-409 auf „Inhaber/Geschäftsführer“ kürzen; Preis: Pool-Änderung, Rest bleibt prüfbar nur über Zusatzwissen.

### KC18 – Leitbild: „Kundenversprechen“ (M07-116)
- Kurs: Z. 200–206 „Leitbild: Nach welchen Grundsätzen? Die Werte, an denen die Arbeit gemessen wird. Ein brauchbares Leitbild wird an messbaren Zielen fest.“ „Kundenversprechen“ steht nicht im Kurs.
- Pool M07-116 (richtige Option): „Werte, Grundsätze, Kundenversprechen, messbare Ziele“; erklaerungLang Z. „Kundenversprechen: ‚Was leisten wir für unsere Kunden?‘“.
- Widerspruch: Keiner (Distraktoren eindeutig falsch); ein Bestandteil des richtigen Antwortsatzes ist im Kurs unbekannt. Niedrige Priorität.
- Vorschlag: (Empfohlen) Z. 204 „Leitbild: Werte, Grundsätze, **Kundenversprechen** (was wir Kunden zusagen)“. Alternative: Pool-Option auf „Werte, Grundsätze, messbare Ziele“ kürzen.

### KC19 – Gewährleistungsbeginn bei Kauf (Kurs-eigener Fachfehler, Beleg M07-301/M07-105)
- Kurs: Z. 106 „Die Gewährleistung beginnt mit der **Abnahme** und beträgt typischerweise zwei Jahre.“ (im Abschnitt, der nach Z. 25 und Z. 132 auch den Kauf einschließt).
- Beleg: Pool M07-301 (Kauf von Monitoren, „Gewährleistung beträgt beim Kauf 2 Jahre“), M07-105 (erklaerungLang „§§ 434 ff. BGB beim Kauf, §§ 633 ff. beim Werkvertrag“). Beim Kauf gibt es keine Abnahme; die Verjährung beginnt mit der Ablieferung (§ 438 Abs. 2 BGB).
- Vorschlag: (Empfohlen) Z. 106 ändern: „… beginnt beim Werkvertrag mit der Abnahme, beim Kauf mit der Ablieferung der Ware, und beträgt typischerweise zwei Jahre.“ Preis: 1 Zeile. Alternative: Satz auf Werkvertrag beschränken; Preis: Kauf bleibt ohne Fristbeginn.

### KC20 – „i. A.“ bei der Handlungsvollmacht (Kurs-eigener Fachfehler, Beleg: HGB)
- Kurs: Z. 521–522 „Die **Handlungsvollmacht** zeichnet dagegen mit `i. V.` (in Vollmacht) oder `i. A.` (im Auftrag)“.
- Beleg: „i. A.“ zeichnen Mitarbeiter ohne Vollmachtsstatus im Auftrag eines Vorgesetzten; Handlungsvollmacht zeichnet mit „i. V.“. Pool M07-405 nennt nur „i.V.“.
- Vorschlag: (Empfohlen) „oder (ohne Vollmacht, nur im Auftrag) `i. A.`“ abgrenzen oder „i. A.“ streichen. Preis: 1 Zeile. Hinweis: Fachlich geringer Einsatz, aber „i. A.“ taucht in IHK-Aufgaben gelegentlich als Falle auf.

### KC21 – SLA-Begriffe „Service-Credits“, RTO/RPO, „SLA mit Strafen“ (M07-310, M07-461, M07-106)
- Kurs: Z. 50–52 „Pönale … meist eine Gutschrift oder Minderung, gestaffelt“; „Service-Credits“ fehlt; Z. 41–49 SLA-Kennzahlen ohne RTO/RPO (stehen in 06 Z. 422–423).
- Pool: M07-310 (musterloesung) „Service-Credits sind im SLA vereinbarte, pauschale Kompensationen, die automatisch fällig werden“; M07-461 (richtige Antwort) RTO/RPO als „typische SLA-Kennzahlen“, Verweis zeigt auf 06 6.4; M07-106 (Paar) „SLA – Vertraglich – vereinbarte Kennzahlen und **Strafen**“.
- Widerspruch: Keiner im Kern (Pönale muss vereinbart sein: Kurs Z. 53; M07-310 sagt „im SLA vereinbart“). Aber „und Strafen“ in M07-106 stellt die Pönale als festen SLA-Bestandteil dar; Kurs sagt, sie sei optional.
- Vorschlag: (Empfohlen) Z. 50 „Pönale (Vertrags- oder Konventionalstrafe, in SLAs oft als **Service-Credits** ausgestaltet)“ ergänzen und M07-106 auf „vereinbarte Kennzahlen (und ggf. Pönalen)“ ändern; Preis: 1 Kurszeile, 1 Pool-Paar. Alternative: nur Pool-Paar ändern; Preis: Begriff Service-Credits bleibt außerhalb des Kurses.

### Spickzettel (99_Spickzettel.md)
- M06 (Z. 135–163): kein Widerspruch zu den Pool-Aussagen gefunden. Lücken (keine Fehler): Art. 12 Frist (1 Monat), 72-Stunden-Meldung, Phishing/Social Engineering, MFA fehlen; Pool fragt sie ab (M06-006, 110, 313, 106/107).
- M07 (Z. 167–199): Z. 199 „Nachkalkulation: Ist ÷ Soll × 100 % — über 100 % = unwirtschaftlicher als geplant“ stimmt mit Kurs 7.7 und Pool; der Begriff **Kostenerreichungsgrad** fehlt (Pool-Frage M07-313/314/921/922 benutzt ihn). Z. 180 „Bekannte Mängel immer vorbehalten (§ 640 Abs. 3 BGB)“ stimmt. Z. 197 listet nur Change-Typen „Promotoren, Skeptiker, Widerständler“ (Unterstützer/Bremser fehlen), kein Widerspruch.
- Vorschlag: (Empfohlen) Z. 199 „Kostenerreichungsgrad = Ist ÷ Soll × 100 % …“, Z. 180 „… (verliert sonst Nacherfüllung, Minderung, Rücktritt)“ und neu „Cross-Selling = anderes Produkt, Up-Selling = höherwertige Variante“. Preis: 3 Zeilen.

## 3. Nicht geprüft / offen
- Pool-Objekte nur in der QUALITAET-Zeile bewertet, nicht in der Pool-Datei gelesen: M07-014, 114, 117, 304, 404, 488, 601, 700, 703, 308, 115, 921, 922, 537 (nur Rechenassistent-Kopf), 933 (nur Kopf), zwei M07-Ä-Zeilen mit sehr langer Tabellenzeile (Zeile 145 und 185 in QUALITAET_M07.md; ID aus Grep nicht lesbar, wahrscheinlich M07-307 und M07-6xx), M06-972 (Hotspot, Freigabe „Jeder – Vollzugriff“; Kursbegriffe „Freigabe/NTFS“ nicht in 06, Verweisziel nicht gelesen).
- M06-620/621/622: Verweis geht zusätzlich auf Modul 03 (VLAN) und Modul 04 (VPN); diese Module nicht gelesen.
- M07-950: Verweis auf Modul 01, 1.3 nicht gegengelesen.
- Zeilennummern in Pool-Zitaten sind gekürzt wörtlich; Pool-Texte aus den Dateien `pool_m06.json`, `pool_m07.json`, `pool_m_transfer.json`, `pool_m_mtf.json`, `pool_m_szenario2.json`, `pool_m_k3_c.json`, `pool_m_ausbau.json`.

## 4. Zusammenfassung

Geprüft: 91 Ä-Fragen laut Tabellenzeilen (39 in M06, 52 in M07). Pool-Objekt tatsächlich gelesen: 59 (M06: 006, 012, 016, 020, 030, 040, 051, 073, 080, 081, 106, 107, 110, 112, 119, 205, 208, 301–305, 311, 313, 403, 501, 620–622, 702, 750, 771, 774, 940, 945, 950, 951, 960; M07: 006, 007, 010, 012, 016, 018, 039, 101, 102, 105, 106, 116, 118, 202, 204, 207, 217, 223, 222, 301–303, 306, 309, 310, 313, 314, 405, 409, 441, 461, 602, 604, 605, 950). Rest siehe Abschnitt 3.
Befunde: 11 Kurs-Befunde mit Widerspruch/Lücke (KC1–KC3, KC5, KC7, KC10–KC14, KC17) plus 10 niedrige/Zusatzbefunde (KC4, KC6, KC8, KC9, KC15, KC16, KC18–KC21). Davon Kurs-eigene Fachfehler: KC7, KC19, KC20.

**Geprüft: 91 Ä-Fragen, 21 Befunde**

Geprüfte IDs M06 (39): M06-006, 012, 016, 020, 030, 040, 051, 073, 080, 081, 106, 107, 110, 112, 119, 205, 208, 301, 302, 303, 304, 305, 311, 313, 403, 501, 620, 621, 622, 702, 750, 771, 774, 940, 945, 950, 951, 960, 972.
Geprüfte IDs M07 (52): M07-006, 007, 010, 012, 014, 016, 018, 039, 101, 102, 105, 106, 114, 115, 116, 117, 118, 202, 204, 207, 217, 222, 223, 301, 302, 303, 304, 306, 308, 309, 310, 313, 314, 404, 405, 409, 441, 461, 488, 537, 601, 602, 604, 605, 700, 703, 921, 922, 933, 950 (+ 2 Zeilen aus QUALITAET_M07.md Z. 145/185 mit nicht lesbarer ID).

## Umsetzung Paket 2 (02.12.2026)

**Wie:** Nutzer-Entscheid E092 F2 „Kurs ergänzen“ (A58). Fünf Arbeits-Sitzungen je Kursdatei (Sonnet), Leitung übernahm per `cherry-pick -n`
(Kurs 04+05, 07), `apply --3way` (Kurs 01+02) und exaktem Ersatz (Kurs 03, 06; Patch-Transport). Pool-Datei wurde **nicht** angefasst.
**Gemessen:** `python3 tools/e3_gegenprobe.py --streng` vorher (5cc3e34) → nachher: „Ohne jeden Stichwort-Treffer“ 6 → 5 (M07-750 behoben),
Begriffe mit fehlenden Stichworten 20 → 16 (Trefferzahl 59 → 47).

### Umgesetzt (im Kurs und, wo genannt, im Spickzettel)
- **Kurs 01/02:** KA1, KA2, KA3, KA5, KA6 (Kurs-Teil), KA8–KA15 (KA14 Fracht 100 €, Bezugspreis 4.020, Netto 5.025, brutto 5.979,75).
- **Kurs 03:** KB1–KB4, KB6–KB8, KB10–KB12, KB15, KF1, KF2.
- **Kurs 04/05:** KB18–KB21, KA18–KA21, KF5, KF6 (Kurs-04-Teil).
- **Kurs 06:** KC1–KC6, KC8, KF3.
- **Kurs 07:** KC11, KC12, KC13, KC16 (Kurs-Teil), KC17, KC18, KC21 (Kurs-Teil), KF4, „Wer haftet“ Kauf/Werkvertrag, 7.6 „ab Abnahme“.

### Nicht umgesetzt
- **KB13:** geprüft, Kurs passt, keine Änderung.
- **KA4, KA7, KB5, KB9, KB14, KC9, KC14, KC16/KC21 (Pool-Teil), KF6 (Pool-Teil), M05-306, M03-310, M06-403:** betreffen den Pool, nicht den Kurs – siehe unten.
- **KA22–KA29 (Kurs 08 / WISO_SPICK_M08):** Paket 3 (A59), nicht Teil von Paket 2.

### Für den Nutzer (Pool-Punkte, A61; Beleg je Punkt: die Pool-Zeile mit `node tools/pool_query.js frage <ID>` lesen, Wirkung mit `bash tools/suite.sh didaktik freitext wirtschaft` messen)
Empfehlung für alle: **umsetzen** – jede Zeile gleicht eine Frage an den jetzt ergänzten Kurswortlaut an. Gemessen sind sie noch nicht (Pool wurde in dieser Runde nicht angefasst); Preis je Punkt: ein Lauf `pool_laden.js --pruefe` + die genannten Suiten, bei Optionen `opt_ersatz.py` (Längen-Tell).
- **M01-010** (KA4): `distraktorErklaerungen[3]` + `erklaerungLang`: Eskalation wegen SSO über L1-Basis hinaus, nicht wegen der 15–30-Minuten-Regel.
- **M01-735** (KA6): Option 4 an Kurswortlaut „nur nach Datenminimierung und mit AV-Vertrag extern“.
- **M01-207** (KA7): Distraktor 3, die IEC-61508-Aussage streichen.
- **FALL-01, Teilaufgabe e** (KF6): Verweis auf Kurs 01, Abschnitt 1.1 umhängen (die Fall-ID heißt `FALL-01`, `FALL-01-e` gibt es als ID nicht).
- **M03-109** (KB5): Reichweite „50–200 m“ → „im Gebäude wenige Meter bis einige zehn Meter“.
- **M03-964** (KB9): `erklaerungLang` „Schicht 7“ → „oberhalb von Schicht 3 (4–7)“.
- **M03-772** (KB14): Option 1 „Hardware, Lieferung, Installation“, Lizenzen in Option 3.
- **M03-310:** „Cat 6 … bessere Schirmung“ fachlich ungenau (Kurs 03 sagt jetzt: höhere Frequenz, weniger Übersprechen).
- **M05-306** (KA21, optional): „vor Gericht“ → „als Beleg im Streitfall“.
- **M06-960** (KC9): `erklaerungLang` „… nach Beweissicherung aus sauberem Backup oder durch Neuaufsetzen …“.
- **M06-403:** `erklaerungLang` führt die DSFA unter organisatorischen TOM nach Art. 32; sie ist eine eigene Pflicht nach Art. 35.
- **M07-302** (KC14): Musterlösung und `erklaerungLang` gleichziehen.
- **M07-604** (KC16): Gruppe 1 in `kuer`, Pflicht 1 „SLA/Monitoring/Support/Notfall“.
- **M07-106** (KC21): „vereinbarte Kennzahlen (und ggf. Pönalen)“.

## Umsetzung A61 (02.12.2026)

**Nutzer-Entscheide (02.12., AskUserQuestion im Orchestrator):** alle 6 Korrekturen · alle 4 Angleichungen · M03-964, M03-772, M05-306, M06-960 unverändert · Patch v2.14.13.
**Umgesetzt (Rohtext-Ersatz über `tools/opt_ersatz.py`, Pool nie per json.dump):**
- **M01-010** (KA4): distraktorErklaerungen[3], erklaerungLang und erklaerungKurz: Eskalationsgrund ist das Spezialwissen (SSO), die 15–30 min nur Richtwert.
- **M01-735** (KA6): Option 3 → „… externe KI-Dienste nur nach Datenminimierung und mit Auftragsverarbeitungsvertrag“.
- **M01-207** (KA7): IEC-61508-Aussage aus distraktorErklaerungen[3] gestrichen.
- **FALL-01 e** (KF6): verweis → „Modul 01, Abschnitt 1.1 – Projektphasen: Wasserfallmodell vs. Scrum“.
- **M03-109** (KB5): WLAN „Reichweite im Gebäude wenige Meter bis einige zehn Meter“.
- **M03-310:** erklaerungLang und zusätzlich das Paar Cat 6: „höhere Frequenz (250 MHz), weniger Übersprechen“.
- **M06-403:** DSFA aus den organisatorischen TOM genommen, eigener Punkt „eigene Pflicht nach Art. 35 DSGVO“; keine Option wertet die DSFA als TOM.
- **M07-302** (KC14): erklaerungLang und letzter Satz der Musterlösung: Servicevertrag mit SLA / Mietvertrag mit Servicevereinbarung, „Mischform … Dienstvertrag“ gestrichen.
- **M07-106** (KC21): „vereinbarte Kennzahlen (und ggf. Pönalen)“; Paar Konventionalstrafe bleibt abgegrenzt (Strafzahlung bei Verzug).
- **M07-604** (KC16): Gruppe 1 (Updates/Patches/Sicherheits-Updates) in `kuer`. **Abweichung:** die wörtliche Fassung (neue Pflichtgruppe „SLA/Monitoring/Support/Notfall“ neben der alten Gruppe 2) war rot (test_freitext: Pflicht 1 und 2 teilen die Synonymgruppe „support“); stattdessen SLA und Notfall in die bestehende Gruppe 2 aufgenommen. Grün.
**Nicht geändert (Nutzer-Entscheid):** M03-964, M03-772, M05-306, M06-960.
**Gemessen:** `pool_laden.js --pruefe` POOL 1451 9 45 · didaktik 54/0, freitext 38/0, wirtschaft 32/0 · `pool_query.js begriffe` SUMME 0 · `e3_gegenprobe.py --streng` vorher = nachher.

## Abschnitt 3 „Nicht geprüft / offen“ – geprüft 03.12.2026 (A65)

**Wie:** je Frage `node tools/pool_query.js frage <ID>` (Musterlösung, richtige Option, Erklärungen, Verweis) gegen das Verweisziel im Kurs gelesen; Agent `pruefer` (Opus) auf den Kurs-Diff, Funde einzeln nachgemessen und übernommen.
**Gemessen:** `e3_gegenprobe.py --alle` 1451 Verweise, 0 ins Leere, 5 ohne Stichwort (vorher 5) · `--intern` 0/0 · `--streng` „in KEINEM Zielabschnitt“ 140 → 139.

| ID | Ergebnis |
|---|---|
| M07-014, 114, 304, 488, 115, 921, 922, 537, 608, 933 | Kurs passt (7.3 Hybrid, 7.7 Cross-Selling/Kostenerreichungsgrad, 7.1 Mängelrechte, 7.4 Organigramm, 7.2 Nachhaltigkeit, 7.1 Nacherfüllung/§ 377 HGB) |
| M07-404 | Kurs nannte nur „Artvollmacht“, Pool „Art-Handlungsvollmacht“ → Kurs 07 (7.4) um Synonyme ergänzt |
| M07-703 | Kurs passt (SLA-Inhalte 7.1) |
| M07-308 | Lücke: Rechnung Ausfallzeit aus Verfügbarkeit fehlte → Kurs 07 (7.1) ergänzt |
| M07-700, 307 | Lücke: Abnahme als „im Wesentlichen vertragsgemäß“, unwesentliche Mängel, Gefahr vor der Abnahme → Kurs 07 (7.6) ergänzt |
| M07-117 | Kurs passt (Einlinie 7.4); Pool-Punkt unten |
| M07-601 | nur Pool-Formulierung (QUALITAET), Kurs 7.3 passt |
| M07-307 (Tabellenzeile 145), M07-608 (Zeile 185) | IDs aufgelöst, siehe oben |
| M06-620/621/622 | Lücken: VLAN-Zweck (Abteilungen trennen, ACL am Übergang) → Kurs 03 3.1; Authentifizierung der VPN-Enden → Kurs 04 4.5; Firewall sieht nur Verkehr über sich/Regelwerk → Kurs 06 6.4 |
| M07-950 | Lücke: Auswirkung = Betroffene, Dringlichkeit = Zeit, Hierarchie kein Kriterium → Kurs 01 1.3 |
| M06-972 | Lücke: Freigabe- vs. NTFS-Berechtigung → Kurs 06 (Zugang/Zugriff) |

**Pool-/Spickzettel-Punkte (nur melden, nicht geändert):**
- M07-117 `erklaerungLang`: „der IT-Leiter überwacht Admin, Support und Netzwerk“ – das Bild zeigt „IT-Abteilung“ mit drei Teams; Beleg `pool_query.js frage M07-117` (svg-Texte). Vorschlag: „IT-Abteilung“, Nachteil-Satz entsprechend. Niedrig.
- Spickzettel: nichts Neues aus diesem Lauf.

## Nachlauf 04.12.2026 – Break-even (Paket A80-3)

| ID | Ergebnis |
|---|---|
| M03-712, 714, 715, M02-213 | Lücke: „Break-even“ stand in keiner Kursdatei (`grep -ci break.even 0[1-8]_*.md` = 0) → Kurs 03 (3.4) um Abschnitt „Break-even-Punkt“ ergänzt (Fixkosten ÷ Deckungsbeitrag je Stück; Angebotsvergleich mit Beispiel 4.800 € ÷ 0,25 € = 19.200 wie M03-715) |
