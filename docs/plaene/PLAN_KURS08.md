# PLAN_KURS08 – Kurs 08 (WiSo) anlegen (A59, E092 F4, Paket 3)

**Stand:** 02.12.2026, Unterchat (Konto gmail), nur geplant, nichts gebaut. **Grundlage:** E092 F4 („Kurs 08 wird angelegt“,
hebt den Entscheid vom 24.08. auf; `regeln/pool.md` ist angepasst). Jede Ist-Aussage nennt ihren Befehl oder ihre Datei;
Schätzungen sind als **angenommen** markiert.

## 1. Ziel

1. Eine Kursdatei `08_Wirtschafts_und_Sozialkunde.md` (Name: Vorschlag) im Schema der Kurse 01–07, die **alle 91 M08-Fragen**
   als Verweisziel trägt (heute zeigt keine einzige auf einen Abschnitt).
2. Alle 91 `verweis`-Texte auf „Modul 08, Abschnitt 8.x – <Stichwort>“ umstellen, sodass der vorhandene Verweis-Wächter
   (`check.sh` 4e2 Verweis-Ziele, `tools/e3_gegenprobe.py --alle`) sie prüft.
3. Die M08-Ausnahme in den Werkzeugen aufheben (sonst bleibt M08 still ungeprüft) und die Lücke „Kursdatei fehlt → still
   übersprungen“ hart machen.
4. Die offenen Kurs-Befunde KA22, KA24–KA29 (`docs/befunde/KURS_ABGLEICH.md`) im neuen Lehrtext erledigen.

## 2. Gemessener Ist-Stand

### 2.1 Aufbau der Kurse 01–07 (gelesen: `05_Qualitaetssicherung.md`, `07_Leistungserbringung_und_Auftragsabschluss.md`)
- Kopf `# Modul 0X – <Titel>`, dann `## Überblick` (07) bzw. `## Modulübersicht` (05) mit Fragenkomplex, Lernfeldern, Basis
  „IHK-Katalog 2. Auflage 2024“ und **Inhaltsverzeichnis** (07: Spiegelstriche, 05: Markdown-Links auf Auto-Anker).
- Abschnitte `## X.n <Katalog-Wortlaut>`; je Abschnitt `**Einordnung:**` (Fragenkomplex, Taxonomiestufe), Inhalts-`###`, dann
  `### Praxisbeispiel`, `### Typische IHK-Aufgabenstellungen`, `### Merksätze`, `### Selbsttest` (`<details>`-Lösungen)
  (`grep -n '^#' 07_*.md`).
- Abschluss: `## Zusammenfassung Modul 07` als Tabelle Thema | Kernpunkt | Merkregel (07 Z. 1113 ff.); 05 als Fließtext.
- **Anker `{#…}`** tragen nur 03, 04, 06 (`grep -c '{#' 0*.md`: 4/8/4; 01, 02, 05, 07: 0). Die Werkzeuge brauchen sie nicht:
  `e3_gegenprobe.py` `abschnitte()` matcht `^## (8\.\d)\b` mit oder ohne Anker. → Kurs 08 bekommt Anker wie 03/04/06
  (`{#81-ausbildung-bbig}` usw.), weil das Inhaltsverzeichnis dann stabil verlinkt.
- Größe: 05 = 328 Zeilen / 2 Abschnitte, 07 = 1127 Zeilen / 7 Abschnitte (`wc -l`).

### 2.2 ⛔ Harte Grenze: höchstens neun Abschnitte (8.1–8.9)
`e3_gegenprobe.py` liest Abschnitte und Verweise mit `\d\.\d` (Z. 55 `^## (…\.\d)\b`, Z. 89 `Abschnitte?\s+(\d\.\d)`),
`pool_query.js verweise` ebenso (`/Abschnitte?\s+(\d\.\d)/`). Ein „8.10“ würde als 8.1 gelesen bzw. als Überschrift gar nicht
erkannt. **Die Gliederung unten hat deshalb 9 Abschnitte**; mehr nur mit Werkzeugumbau.

### 2.3 Wie Verweise geprüft werden – und wo M08 heute ausgenommen ist
| Stelle | Was sie tut | M08 heute |
|---|---|---|
| `tools/waechter/4e2e_verweise.sh` (check.sh 4e2) | `e3_gegenprobe.py --alle`: FEHLER bei „ABSCHNITT EXISTIERT NICHT“; Hinweis ab > 25 Verweisen ohne Stichwort-Treffer; `--intern` prüft Kurs→Kurs-Verweise | nicht ausgenommen, aber M08-Verweise nennen keinen Abschnitt → werden übersprungen (`if not flach: continue`, Z. 93) |
| `tools/e3_gegenprobe.py` `kursdatei()` (Z. 45) | `glob(<nn>_*.md)` | findet `08_*.md` **von selbst** |
| `e3_gegenprobe.py` Z. 98/165/307 | `if not pfad: continue` | ⚠️ **Ein Verweis auf eine fehlende Kursdatei wird STILL übersprungen**, nicht rot |
| `e3_gegenprobe.py --e2` Z. 161 | `if modul == "M08": continue` (Entscheid 24.08.) | ausgenommen – muss weg |
| `tools/pool_query.js verweise` Z. 452–461 | E2-Zählung „ohne M08“, Satz „dauerhaft ausgenommen“ | ausgenommen – muss weg |
| `pool_query.js` `LEHRTEXT` Z. 154 ff. | liest `/^(0\d\|99)_.*\.md$/` als Bestand T für `begriffe`, `zitate`, `firmen`, `kontext`, `suche` | `08_*.md` wird **von selbst** Bestand T → 4e3/4e4/4e6 prüfen den neuen Text mit |
| `tools/lehrtext_pool.py` Z. 49, `e3_gegenprobe.py --intern` Z. 240 | `glob("0?_*.md")` | von selbst dabei |
| `tools/verweis_nachbar.py` `kursdatei()` | wie e3 | von selbst dabei |

Heutige Messwerte: `e3_gegenprobe.py --alle` → „POOLWEIT geprueft: 1360 … Ohne jeden Stichwort-Treffer: 5“; `--intern` →
11 geprüft, 0 ins Leere; `pool_query.js verweise M08` → 91 Fragen, 0 mit Abschnitt, „M08 ausgenommen: 91“.

**Was die App braucht:** nichts am Code. Die Kursdateien werden nicht ausgeliefert (`neu/src/schirme/Rueckseite.tsx` Z. 9–12:
„DER VERWEIS IST TEXT, KEIN LINK“, Cloudflare liefert nur `./v2`). **Aber der `verweis`-Text steht im App-Bündel**
(`grep -l 'WiSo-Grundlagen: Probezeit' v2/assets/*` → `pooldaten-*.js`) – die Umstellung der 91 Verweise ist eine
**Änderung beim Lerner und braucht ein Release.** Die Kursdatei allein nicht.

Weitere Stellen, die einen Kurs 08 kennen müssen: `00_Themenuebersicht.md` (Tabelle Z. 10–19 endet bei 07, Abgrenzungssatz
Z. 6 „WiSo … eigener Prüfungsbereich der AP2“), `regeln/pool.md` (Zeile „bis dahin gibt es keine Kursdatei 08“),
`aufgaben.json` A59 (macht die Leitung). Kein Werkzeug und kein App-Code liest `WISO_SPICK_M08.md`
(`grep -rn WISO_SPICK tools neu/src check.sh` → 0).

### 2.4 Die M08-Fragen (`tools/pool_laden.js`, Filter `modul == "M08"`)
- **91 Fragen**, alle in `pool/pool_m08.json`, alle `pruefungsteil: AP2`, Gebiet B3, `wichtigkeit.ap1 = 0`; ap2: 3 → 40,
  2 → 44, 1 → 7. Keine Fall-Teilaufgabe nennt M08.
- **Verweise:** 90 von 91 enden auf „… WiSo-Grundlagen: <Thema>“ (46 verschiedene Thementexte), M08-108 auf „Prüfungsordnung
  Fachinformatiker FiSi — gestreckte Abschlussprüfung“. **Keiner nennt eine Datei oder einen Abschnitt** – „WiSo-Grundlagen“
  existiert nirgends. Die Gesetzesangaben davor (BBiG §, HGB §§ …) bleiben erhalten.
- Themen (`thema`): Ausbildungsvertrag & BBiG 13 · Rechte & Pflichten 6 · Arbeitsschutz & Arbeitszeit 5 · Kündigung 8 ·
  Mitbestimmung: JAV & Betriebsrat 7 · Tarifrecht 8 · Kaufmannseigenschaft 7 · Firma & Handelsregister 8 · Rechtsformen 12 ·
  Führung & Managementtechniken 6 · Aufgabenanalyse & -synthese 5 · Vertragsanbahnung: Anfrage & Angebot 6 (Summe 91).

### 2.5 Befunde, die der Kurs erledigt (`docs/befunde/KURS_ABGLEICH.md`, `QUALITAET_M08.md`)
- **KA22:** 29 der 45 Ä-Fragen ohne jeden Lehrtext (BBiG, JArbSchG, BUrlG, Kündigung, TVG, BetrVG/JAV, ArbZG) – Liste dort Z. 242.
- KA23 (Kaufmann „erfordert“) ist in Paket 1 erledigt (`WISO_SPICK_M08.md` Z. 50 sagt jetzt „wenn Art und Umfang es erfordern“).
- **Offen:** KA24 UG/Ein-Personen-GmbH/notarielle Gründung · KA25 Kosiol-Merkmale · KA26 Will-Skill „anleiten“ gegenläufig ·
  KA27 „Beständigkeit“ · KA28 Prokura/Registerauszug · KA29 MbD/Eisenhower (gering).
- **Überschneidung mit vorhandenen Kursen (gemessen):** Aufgabenanalyse/-synthese steht schon in Kurs 07 Z. 470–477
  (vier Kosiol-Merkmale, „Zweckbeziehung“ fehlt); Prokura/„ppa.“ in Kurs 07 Z. 523; Eisenhower-Matrix in Kurs 01 Z. 314 ff.
  Vertragsanbahnung (Antrag/Annahme, freibleibend) steht in keinem Kurs (`grep -i 'antrag\|annahme\|freibleibend' 07_*.md 02_*.md`
  → nur Change-Antrag Z. 611).
- **Maßstab Gesetzesstand:** QUALITAET_M08 Kopf – § 11 BBiG Textform seit 1.8.2024 (BVaDiG), § 15 Abs. 2 BBiG Wegezeit;
  Prüfliste `docs/befunde/M08_PRUEFLISTE_GESETZE.md`; Klassen K40–K42 in `tools/nachscan_klassen.js` (Schriftform,
  „gilt für alle“, Krankenhäuser).

### 2.6 `WISO_SPICK_M08.md` (85 Zeilen, ganz gelesen)
Fünf Abschnitte: Aufgabenanalyse & -synthese · Führungsstile (+ Blake/Mouton, Reifegrad-Tabelle) · Kaufmannseigenschaft (Tabelle
Ist-/Kann-/Formkaufmann) · Die Firma (Grundsätze, Firmenarten, HR A/B) · Rechtsformen (Tabelle e.K. … AG). Eigener Vermerk Z. 5:
„Noch nicht in der App verdrahtet … offener Nutzer-Entscheid“. Deckt 5 der 12 Themen (38 der 91 Fragen) – das gesamte
Arbeits- und Ausbildungsrecht (53 Fragen) fehlt.

## 3. Vorgeschlagene Gliederung (9 Abschnitte, Katalog-Reihenfolge T2-WiSo)

| Abschnitt / Anker | Inhalt (Katalogstelle aus QUALITAET_M08) | M08-Themen → Fragen |
|---|---|---|
| **8.1** Berufsausbildung im dualen System und Ausbildungsvertrag `{#81-ausbildung-bbig}` | Duales System, Lernorte, Kammer; Ausbildungsvertrag § 10 f. BBiG (Textform seit 1.8.2024), Probezeit, Berichtsheft/Ausbildungsnachweis, gestreckte Abschlussprüfung, Freistellung, Berufsschulzeit-Anrechnung (WiSo-01.01–01.03) | Ausbildungsvertrag & BBiG 13 (inkl. M08-108) |
| **8.2** Rechte und Pflichten im Ausbildungsverhältnis `{#82-rechte-pflichten}` | Pflichten Ausbildender/Auszubildender §§ 13–16 BBiG, ausbildungsfremde Tätigkeiten, Ausbilderpflichten, Vergütung, Überstunden | Rechte & Pflichten 6 |
| **8.3** Arbeitsschutz, Arbeitszeit und Urlaub `{#83-arbeitsschutz-arbeitszeit}` | ArbSchG, ArbZG, JArbSchG, BUrlG, Fürsorgepflicht (WiSo-03.01/03.02) | Arbeitsschutz & Arbeitszeit 5 |
| **8.4** Beendigung und Kündigung `{#84-kuendigung}` | Kündigung in/nach Probezeit (§ 22 BBiG), Form (§ 623 BGB), Fristen, außerordentliche/verhaltensbedingte Kündigung, Abmahnung, KSchG-Grundzüge | Kündigung 8 |
| **8.5** Mitbestimmung: Betriebsrat und JAV `{#85-mitbestimmung}` | BetrVG: Wahl, Mitbestimmungs-/Mitwirkungsrechte, JAV-Gründung und Wahl (WiSo-01.07) | Mitbestimmung 7 |
| **8.6** Tarifrecht `{#86-tarifrecht}` | Tarifautonomie (Art. 9 Abs. 3 GG), Tarifbindung (§§ 3, 4 TVG – „tarifgebundene Betriebe“, E092 N2), Günstigkeitsprinzip, Friedenspflicht, Arbeitskampf (WiSo-01.08) | Tarifrecht 8 |
| **8.7** Kaufmann, Firma und Handelsregister `{#87-kaufmann-firma}` | Ist-/Kann-/Formkaufmann (§§ 1–6 HGB), Firma § 17 HGB, Firmengrundsätze (KA27), Firmenarten, HR A/B, Registerauszug und Prokura (KA28; Grundbegriff ppa. → Verweis auf 7.4) | Kaufmannseigenschaft 7 + Firma & Handelsregister 8 = 15 |
| **8.8** Rechtsformen `{#88-rechtsformen}` | e.K., OHG, KG, GmbH, UG (haftungsbeschränkt), Ein-Personen-GmbH, notarielle Gründung, AG (Organe, Kapitalerhöhung) (WiSo-02.03; KA24) | Rechtsformen 12 |
| **8.9** Führung, Organisation und Vertragsanbahnung `{#89-fuehrung-organisation}` | Führungsstile, Blake/Mouton, Reifegrad/Will-Skill (KA26), Management-by-Techniken (KA29), Aufgabenanalyse nach Kosiol mit 5 Merkmalen (KA25; Grunddefinition → Verweis auf 7.4), Anfrage/Angebot/Annahme (§§ 145 ff. BGB) | Führung 6 + Aufgabenanalyse 5 + Vertragsanbahnung 6 = 17 |

Summe 13 + 6 + 5 + 8 + 7 + 8 + 15 + 12 + 17 = **91**. 8.9 ist ein Sammelabschnitt nur wegen der Neun-Grenze (2.2); Alternative
ohne Werkzeugumbau: Vertragsanbahnung als Unterabschnitt in 8.8 statt 8.9 – inhaltlich schwächer.

Je Abschnitt das Schema aus 2.1 (Einordnung mit **„AP2 / WiSo, für AP1 nicht prüfungsrelevant“**, Inhalt, Praxisbeispiel,
Typische IHK-Aufgaben, Merksätze, Selbsttest), Kopf mit Inhaltsverzeichnis und Abgrenzung, Schluss `## Zusammenfassung Modul 08`
als Tabelle wie Kurs 07. **Keine wörtlichen Gesetzeszitate in Anführungszeichen** – sonst verlangt 4e4 (`pool_query.js zitate`
liest Bestand T) je Zitat einen Beleg in `zitate_belegt.json`; Paraphrase mit Paragrafenangabe genügt.

**Geschrieben wird gegen die Musterlösung, nicht gegen den Fragetext** (Lehre 07.09. Nr. 2): jede Sitzung liest ihre Fragen
vollständig (`node tools/pool_query.js frage <id>`, 6–8 je Aufruf) und prüft Gesetzesstände per WebSearch.

## 4. Umgang mit `WISO_SPICK_M08.md`
**Vorschlag:** Der Inhalt geht in 8.7–8.9 auf (korrigiert um KA24–KA29), die Datei wird danach gelöscht. Beleg: kein Werkzeug und
kein App-Code liest sie (2.3), sie ist eine zweite Quelle für dieselben Sätze – genau die Klasse aus B106 („denselben Satz im
Spickzettel suchen – dort stand die fünfte Stelle“). Ein Modul-08-Teil in `99_Spickzettel.md` wird **nicht** vorgeschlagen:
dessen Kopf (Z. 3) grenzt WiSo ausdrücklich aus, und er wird über `tools/build_spick.py` in die App gebaut (AP1-Spickzettel).
→ Entscheid-Frage E1.

## 5. Nötige Code- und Wächter-Änderungen
| Datei | Änderung | Probe |
|---|---|---|
| `tools/e3_gegenprobe.py` | `--e2`: Zeile `if modul == "M08": continue` und „(ohne M08)“ entfernen; `alle_verweise` (Z. 98): ein Verweis, dessen Kursdatei fehlt, wird als „ABSCHNITT EXISTIERT NICHT“ gemeldet statt übersprungen; Kommentar Z. 307 anpassen | `bash tools/sabotage.sh` an einer Probekopie: (a) ein Verweis „Modul 08, Abschnitt 8.3“ bei fehlender `08_*.md` → 4e2 rot; (b) „Abschnitt 8.9“ bei Datei ohne 8.9 → rot; (c) Ist-Zustand → grün |
| `tools/pool_query.js` `verweise` | M08-Sonderzählung und Satz „dauerhaft ausgenommen“ (Z. 452–461) entfernen; E2 zählt M08 normal | Ist vorher: „E2 (ohne M08): 0 + M08 ausgenommen: 91“; nach Umstellung muss „E2: 0“ stehen, eine absichtlich abschnittlose M08-Probe muss „E2: 1“ geben |
| `tools/probe_lernfluss.js`, Kommentare in `pool_query.js` Z. 253 | nur Wortlaut prüfen (Regel: „wer eine Messung widerlegt, sucht ihren Wortlaut in den Werkzeugen“, `regeln/messen.md`) | `grep -rn '24.08' tools/` |
| `00_Themenuebersicht.md` | Zeile 08 in der Kurstabelle, Themenliste Modul 08 mit Status, Abgrenzungssatz Z. 6 ergänzen („Kurs 08 ist AP2-Stoff“) | `e3_gegenprobe.py --intern` |
| `regeln/pool.md` | Zeile „bis dahin gibt es keine Kursdatei 08“ → „Kurs 08 seit <Datum>“ (Lehre bleibt) | `check.sh doku` |
| `begriffe_belegt.json` | nur falls beim Schreiben ein Fachfehler im alten Text korrigiert wird (KA24–KA27) – Anker am Wort der Fehlerstelle, Gegenprobe 0 → 1 → 0 (Lehre 11.10.) | `pool_query.js begriffe` |

**Kein Eingriff** in `neu/src` (2.3), `check.sh` selbst oder `inhaltstraeger.json` (Bestand „lernunterlagen“ ist per Muster
`^(0\d|99)#` schon allgemein; Matrix trotzdem einmal lesen – angenommen, nicht gemessen, ob dort Einzeldateien stehen).

## 6. Umstellung der M08-Verweise
- **91 Verweise**, neues Format wie Kurs 07: `Modul 08, Abschnitt 8.x – <Stichwort>`; Gesetzesangabe bleibt hinten
  (z. B. „Modul 08, Abschnitt 8.4 – Kündigung in der Probezeit (§ 22 Abs. 1 BBiG)“). Das Stichwort muss im Zielabschnitt
  stehen – sonst steigt „Ohne jeden Stichwort-Treffer“ (heute 5, Hinweis ab 26).
- Setzen nur mit `python3 tools/verweis_setzen.py --batch <datei> --trocken`, dann ohne `--trocken` (kein `json.dump`).
- **Prüfen:** `python3 tools/e3_gegenprobe.py --alle` (Soll: geprüft 1360 + 91 = 1451, 0 ins Leere, Stichwortlose ≤ 25) ·
  `--streng` (Einzel-Kandidaten mitlesen, B136) · `node tools/pool_query.js verweise M08` (91 mit Abschnitt, 0 ohne) ·
  `pool_laden.js --pruefe` · `bash check.sh` voll. Stichprobe von Hand: je Abschnitt zwei Fragen gegen den Lehrtext (B106).
- **Reihenfolge zwingend:** erst Kursdatei + Werkzeugänderung (5.) gemerged, dann Verweise. Umgekehrt würde ein Verweis auf
  die noch fehlende Datei heute still übersprungen (2.3).

## 7. Zerlegung in Sitzungen und Reihenfolge
Getrennte Dateien = konfliktfrei parallel. Die Kursdatei ist **eine** Datei – darum schreiben die Teil-Sitzungen in
Entwurfsdateien, die Leitung fügt zusammen.

| Schritt | Wer | Schreibt (nur diese Dateien) | parallel? |
|---|---|---|---|
| **S1** Werkzeuge | Leitung oder 1 Sitzung | `tools/e3_gegenprobe.py`, `tools/pool_query.js` (5.), Sabotage-Proben | ‖ S2 |
| **S2a** Arbeitsrecht | Sitzung A | `docs/entwurf/kurs08/teil_a.md` (8.1–8.4, 32 Fragen) + `teil_a_verweise.json` (Batch für 32 IDs) | ‖ S2b, S2c, S1 |
| **S2b** Kollektivrecht | Sitzung B | `teil_b.md` (8.5–8.6, 15 Fragen) + `teil_b_verweise.json` | ‖ |
| **S2c** HGB, Rechtsformen, Führung | Sitzung C | `teil_c.md` (8.7–8.9, 44 Fragen; Grundlage `WISO_SPICK_M08.md` + KA24–KA29) + `teil_c_verweise.json` | ‖ |
| **S3** Zusammenführen | Leitung | `08_*.md` (Kopf, Inhaltsverzeichnis, Zusammenfassung + Teile), `00_Themenuebersicht.md`, `regeln/pool.md`, `WISO_SPICK_M08.md` löschen, Entwürfe löschen | nach S1+S2 |
| **S4** Prüfen + Commit 1 | Leitung | `bash check.sh` voll, `e3_gegenprobe.py --intern/--alle`, `pool_query.js zitate/begriffe/firmen` (neuer Bestand T); Gegenprüf-Agent `pruefer` auf den Lehrtext; Commit/PR **ohne Release** (nur `.md`/`tools/`) | – |
| **S5** Verweise + Commit 2 | Leitung | drei Batch-Dateien zusammen über `verweis_setzen.py`, Prüfung nach 6., `check.sh`, **Patch-Release** | nach S4-Merge |

## 8. Release-Folge
- Commit 1 (Kurs + Werkzeuge): **kein Release** – `.md` und `tools/` gehen nicht an den Lerner (2.3, `tools/ungepusht.py` zählt
  `v2/`, Worker, Konfig).
- Commit 2 (91 Verweise): ändert `pooldaten-*.js` im Bündel → **Patch-Release** (nächste nach v2.14.13, z. B. v2.14.14) –
  **vorher beim Nutzer erfragen** (CLAUDE.md „Version-Bump vorher erfragen“). Muster: E092 Paket 1 = v2.14.11.

## 9. Kosten und Risiken (angenommen, wo nicht gemessen)
| Posten | Schätzung |
|---|---|
| Umfang Kursdatei | **angenommen** 900–1300 Zeilen (Kurs 07: 1127 Zeilen / 7 Abschnitte gemessen; 9 Abschnitte, aber WiSo bei AP1 = 0) |
| S2a/b/c | **angenommen** je eine Sitzung mittlerer Länge; Lesen von 32/15/44 Fragen in 6–8er-Aufrufen = 4–6 Aufrufe je Sitzung |
| S1 | **angenommen** klein (zwei Ausnahmen entfernen, eine Zeile hart machen, drei Sabotagefälle) |
| S3–S5 | **angenommen** zwei volle `check.sh`-Läufe, zwei PRs, ein Release |

Risiken:
1. **Fachfehler im neuen Rechtstext** (größtes Risiko; KA23/E092 N2/K40–K42 zeigen, dass M08 schon dreimal falsch lag). Gegenmittel:
   gegen Musterlösung schreiben, Gesetzesstand per WebSearch, `pruefer`-Agent nur zum Finden, jeder Fund selbst nachgemessen.
2. **Der neue Text widerspricht dem Pool** (B106) – der Wächter sieht es nicht; nur die Handstichprobe in S5.
3. **Bestand T wächst** → 4e3 Firmen, 4e4 Zitate, 4e6 Begriffe können beim ersten Lauf anschlagen (gewollt; „die Wächter sind klüger
   als ich“).
4. **Abschnitte > 9** brechen die Verweis-Erkennung still (2.2).
5. **Doppelter Lehrtext** zu Kurs 07 (Aufgabenanalyse, Prokura) driftet auseinander → Entscheid E2.
6. Stichwort-Hinweis > 25 (heute 5), wenn Verweis-Stichworte nicht wörtlich im Abschnitt stehen.

## 10. Entscheide für den Nutzer
**Alle vier getroffen am 02.12.2026 (Nutzer, AskUserQuestion, jeweils die Empfehlung) – siehe `entscheide/E093-kurs08-plan.md`.**
Gemessen wie oben; je Frage zuerst die Empfehlung mit Beleg, dann der Preis der anderen Wege.

**E1 – Was wird aus `WISO_SPICK_M08.md`?** → **getroffen (E093)**
- **(Empfohlen) In Kurs 08 aufgehen lassen und löschen.** Beleg: `grep -rn WISO_SPICK tools neu/src check.sh` = 0 (nichts liest sie);
  sie deckt nur 38 der 91 Fragen; eine zweite Fassung derselben Sätze ist die B106-Fehlerklasse.
- Als eigener WiSo-Spickzettel stehen lassen und in die App verdrahten – Preis: App-Code (`neu/src`, neuer Schirm), Release,
  zwei Textquellen mit Gleichheitswächter (wie `build_spick.py`).
- Unverdrahtet neben Kurs 08 stehen lassen – Preis: zwei Quellen ohne Wächter; KA24–KA29 müssten zweimal korrigiert werden.

**E2 – Überschneidung mit Kurs 07/01 (Aufgabenanalyse 07 Z. 470, Prokura 07 Z. 523, Eisenhower 01 Z. 314)?** → **getroffen (E093)**
- **(Empfohlen) Kurs 08 führt nur die WiSo-Vertiefung (Kosiol-Merkmal Zweckbeziehung, Registerauszug, Will-Skill) und verweist für
  die Grunddefinition auf 7.4 bzw. 1.x; alle M08-Fragen zeigen auf 8.x.** Beleg: Kurs 07 Z. 472–474 nennt vier der fünf Kosiol-Merkmale,
  Kurs-Verweise prüft `e3_gegenprobe.py --intern` (heute 11, 0 ins Leere). Eine Definition, eine Stelle.
- Die 5 Aufgabenanalyse-Fragen auf „Modul 07, Abschnitt 7.4“ zeigen lassen (kein eigener Teil in 8.9) – Preis: Kurs 07 (AP1) muss
  um AP2-Stoff (Zweckbeziehung) wachsen; Modulgrenze im Verweis.
- Volltext doppelt in Kurs 08 – Preis: zwei Fassungen, die driften (B106).

**E3 – Tiefe des Kurses?** → **getroffen (E093)**
- **(Empfohlen) Volles Schema wie Kurs 07 (Einordnung, Inhalt, Praxisbeispiel, Typische Aufgaben, Merksätze, Selbsttest).**
  Beleg: 84 der 91 Fragen stehen auf ap2-Wichtigkeit 2–3 (`pool_laden.js`); einheitliches Schema hält die Werkzeuge (`abschnitte()`)
  und das Lesen gleich. Preis: angenommen 900–1300 Zeilen, drei parallele Sitzungen.
- Kompakt (nur Inhalt + Merksätze, angenommen 400–500 Zeilen) – Preis: kein Selbsttest, Abweichung vom Schema 01–07; für die 29
  KA22-Fragen reicht es als Verweisziel.

**E4 – Release-Schnitt?** → **getroffen (E093)**
- **(Empfohlen) Zwei Commits: erst Kurs + Werkzeuge ohne Release, danach die 91 Verweise mit Patch-Release.** Beleg: Kursdateien
  werden nicht ausgeliefert (`Rueckseite.tsx` Z. 9–12), der `verweis`-Text schon (`v2/assets/pooldaten-*.js`); die Reihenfolge ist
  ohnehin zwingend (6.: fehlende Datei = still übersprungen).
- Alles in einem Commit mit einem Release – Preis: ein großer Diff (Kurs + 91 Pool-Zeilen + Werkzeuge) in einer Prüfung; scheitert
  `check.sh` am Lehrtext, hängt auch die Verweis-Umstellung.
