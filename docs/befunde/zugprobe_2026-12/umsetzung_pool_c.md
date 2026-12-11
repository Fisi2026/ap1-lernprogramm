# Umsetzung Pool C (P2 + P3-Pool-Anteile), 10.12.2026 – TEILLIEFERUNG (Halt an der 50-%-Kontextgrenze)

Lieferung: `aenderungen_pool_c.json` (45 Zeilen), erzeugt von `aenderungen_pool_c_quelle.js` (liest den Pool, `alt` = exakter
Ist-Wert, jede Ersetzung muss genau einmal vorkommen, sonst Abbruch). Prüfen: `node docs/befunde/zugprobe_2026-12/pruefe_aenderungen.js`
(alt-Abgleich + Wirkprobe mit `tools/kern.js` am im Speicher geänderten Pool); `--probe` verfälscht eine Zeile und verlangt FEHLER.
Lauf 10.12.: `alt-Abgleich: 45 von 45 ok`, rc 0; `--probe` → „PROBE ok“, rc 0. Wirkprobe: 8 vorher rote Freitext-Antworten
(P3_rest_freitext_lauf.txt) jetzt „richtig“, 2 Gegenproben bleiben „unvollständig“; nmcli device/connection, kill -15/-term richtig, kill -9 falsch.
pool/*.json NICHT geändert. Einspielen macht die Leitung; danach `pool_laden.js --pruefe`, `validate_schema`, Suiten
`freitext`/`didaktik`, und RENDERN: `python3 tools/svg_bilder.py --id M06-019` und `--id M03-992` (SVG-Text geändert).

## P2 – Klasse frage-nutzer (23 Funde → 31 Zeilen; alle umgesetzt)
| Fund | Änderung | Abweichung vom Vorschlag |
|---|---|---|
| M04-945/953/954 | frage: Hinweis „(das erste Element/Zeichen hat den Index 1)“ | – |
| M04-310 | distraktorErklaerungen[1] neu (GPL: Quellcode bei Weitergabe; MIT permissiv) | – |
| M05-204 | distraktorErklaerungen[1] neu (Kosten sind nicht der Grund) | – |
| M06-019 (widerspruch) | SVG „Niedrig (&lt;10%)/Mittel (10-50%)/Hoch (&gt;50%)“ + erklaerungLang „(über 50 Prozent)“ | Farben nicht angefasst |
| M06-502 | frage „öffentlich erreichbaren Webserver“ | – |
| FALL-03/a | frage: Unbefugte lesen die Daten | – |
| M01-553 | „ist im Vergleich dazu selten“ | – |
| M04-004 | T1 ergänzt, „nach Ablauf“ bleibt als Neustart (pruefer P2: ergänzen statt ersetzen) | erweitert |
| M03-005 | paare[0][1], paare[4][1] neu; verweis → „3.1 – Hardwareprodukte“ | Kurslücke USB-C/Thunderbolt bleibt (Kurs nicht ergänzt) |
| M03-484 | frage „Speicher eines Computers“; verweis „3.1 – CPU und Speicherhierarchie“ → „3.3 – Kenngrößen und Leistungsdaten“ (Kurs 03:561, :570) | Kurs nicht um Speicherhierarchie ergänzt |
| M03-992 | frage „Zwei Gebäude“, SVG „Gebäudeverteilern“ | – |
| M02-961 | distraktorErklaerungen[4] + erklaerungLang (zweite Fundstelle, sonst Widerspruch) | erweitert |
| M04-053 | beide Sätze („liegt nicht am Notebook“, „Aussage über das Netz“) → „meist im Netz“ | – |
| M03-603 | „bildet virtuelle Hardware nach …“ | – |
| M04-485 | erklaerungKurz (privat nicht sichtbar, motor ergänzt) | – |
| M07-010 | frage „Kostenerreichungsgrad der Nachkalkulation“ (Kurs 07:972) | Pflicht nicht erweitert |
| M07-052 (widerspruch) | Zeile 0 „Erfolg (z. B. die mangelfreie Sache)“, Lösung bleibt Kauf=true | **abweichend**: P2 wollte Kauf=false; so passt es zur eigenen erklaerungKurz, keine Lösungsänderung |
| M08-322 | erklaerungLang § 1 Abs. 2 HGB; distraktorErklaerungen[3] „Art oder Umfang“ | – |
| FALL-01/b | frage „Von Geraet aus gelesen …“ | – |
| FALL-07/b+c | c/erklaerungLang: „Ausfälle außerhalb der Servicezeit zählen dann gar nicht“ | – |

## P3 / P3_rest / P3_rest2 – Pool-Anteile
Umgesetzt (15 Zeilen): M03-224, M03-226 Satz „die Zinsen werden jährlich gezahlt“ · M04-982 `nmcli device`, `nmcli dev`,
`nmcli connection`, `nmcli con` · M04-916 `kill -15 4321`, `kill -TERM 4321`, `kill -SIGTERM 4321` · Pflicht-Alternativen
M07-007, M02-016, M04-566, M01-007, M01-115, M06-007 · M08-325 „kein Istkaufmann“ · M08-014 „nicht zulässig“, „nicht erlaubt“.

Übersprungen als reiner Code (Code A/B): Tausenderpunkt-Kürzung (P3 S1, Nutzer-Entscheid schon umgesetzt), Prozent-Schritte
M07-536/543, Unicode-Minus/„+“, 151 Stichwortsalat, mehrfach/zuordnung „alles ankreuzen“ (Teilpunktlogik), konsole Anführungszeichen/
Schrägstrich/`-fr`, M04-914 ping-Anzahl, Generatoren (P3_rest2), Simulation (Note „vorläufig“, Dauer).

**OFFEN (nicht erarbeitet, Kontextgrenze)** – Übergabe-Notiz `zp_pool_c_uebergabe.md` im Notizordner:
1. Freitext-Synonyme der übrigen ~21 roten Fragen aus `P3_rest_freitext_lauf.txt` (M01-008, M01-013, M01-106, M01-111, M01-604,
   M02-006, M02-011, M02-115, M03-012, M03-117, M03-840, M04-112, M04-229, M04-316, M04-750, M05-001, M05-005, M06-546, M07-113,
   M08-610, M08-338) – je Frage die eigene Antwort in `P3_rest_freitext_antworten.json` gegen die fehlende Gruppe lesen.
2. lueckentext-Alternativen: M03-311, M04-121, M02-207, M05-114, M07-418, M07-224 (Synonyme; „Netzteil“ und M04-030 „Kannkriterien“ NICHT);
   Einheiten M04-058, M03-783, M06-092, M06-045, M06-551, M06-028; M04-030 l1 / M05-113 („ISO 9001:2015“, „KVP-Prozess“).
3. Tausenderpunkt-Schreibweise ohne Punkt (M03-315, M03-224, M03-722, M08-302) – erst messen, ob Code A/B `zahlAusText` übernimmt.
4. M01-514 trace „–“ → „-“, „keine“ (Pool oder Code klären) · M02-535 (s1/s2 numerisch, s3 teilen) · M04-538 („30 Hosts“, Maske) ·
   M06-542 (Szenario Sonntag-Vollbackup, NEUE Rechnung nötig).
5. Nicht frage-nutzer, aber offen: M02-104 erklaerungKurz „Gesamtpunktzahl“ → „Gesamtnutzwert“ (P3_rest2, Klasse tippfehler).

## Gegenprüfung pruefer
Agent `pruefer` (Opus, 10.12.): alle Schwere-2-Zeilen ok (M04-945/953/954, M04-310, M05-204, M06-019 inkl. 9 Zellfarben gegen Kurs 06:324-326, M06-502, FALL-03/a, M07-052 vertretbar, M08-325, M08-014, M04-982, M04-916). **Vier Einwände übernommen**, weil sonst falsche Antworten als „richtig“ gegolten hätten: M01-007 „verringern/senken/reduzieren“ gestrichen (passen zu jedem Maßnahmentyp) · M06-007 „bestimmbar“ gestrichen (Stamm „bestimm“ trifft „bestimmten“ = Anonymisierung), nur „wieder bestimmbar“ · M04-566 „nicht erlaubt“ gestrichen · M07-007 „Vertrag“ → „Servicevertrag“, „Vertrag zwischen“ (Stamm „vert“ trifft „vertraulich“). Gegenproben GP in `pruefe_aenderungen.js`: alle vier falschen Antworten jetzt „teilweise“. Folge: die P3-Antworten M01-007 („verringern“) und M07-007 („ein Vertrag über“) bleiben „teilweise“ – hier ist eine Anzeige-/Code-Lösung nötig, keine Pool-Alternative.

## Rest (11.12.)

Lieferung: `aenderungen_pool_c_rest.json` (56 Zeilen; Quelle `aenderungen_pool_c_rest_quelle.js`), Prüfung
`node docs/befunde/zugprobe_2026-12/pruefe_aenderungen_rest.js` (`--probe`, `--einspielen` = nur Probelauf).
Das ersetzt den Abschnitt „OFFEN“ oben. `pool/` ist NICHT geändert; einspielen macht die Leitung.

Gemessen auf f0da0af: Pool C ist eingespielt (einzige Abweichung M07-007 pflicht[1] = bewusste Rücknahme, `aenderungen_pool_d3.json`).

**In der Liste:** Freitext-Synonyme (18 von 19 geprüften Antworten danach „richtig“) · Lückentext M03-311, M04-121,
M02-207, M05-114, M07-418, M07-224, M05-113 · M02-535 s3 (samt Varianten) · M04-538 s2–s4 (samt Varianten) ·
M06-542 Vollbackup „jeden Sonntag“, s1 = tage/7 × vollMB (S1 prüft Rechenfragen: neuen Stand beachten).

**Schon durch Code A erledigt (gemessen):** Zahl ohne Tausenderpunkt, Zahl + Einheit, „-“/„keine“ in trace (M01-514),
„ISO 9001:2015“ bei M05-113. **M02-104:** erklaerungKurz sagt bereits „Gesamtnutzwert“.

**Bewusst nicht aufgenommen:**
| Fund | Grund |
|---|---|
| M03-840 „Schicht 2“/„Layer 2“ | pruefer: Fragetext enthält „Layer-2-Switch“, Wiederholen träfe; Antwort bleibt „teilweise“ |
| M04-112 „verschlüsselte Verbindung“ | Gegenprobe: „unverschlüsselte Verbindung“ galt als richtig |
| M07-113 „Updates“/„Überwachung“ | test_freitext rot (themenfremde Musterlösung gilt als richtig) |
| M05-001 | Antwort nennt den Ist-Zustand wirklich nicht |
| M02-535 s3 teilen | ändert die Schrittzahl; nur Schreibweisen ergänzt, „0,45“ allein reicht weiter |
| M04-030 „ISO …“ | M04-030 hat keine Norm-Lücke (vermutlich ID-Fehler im Befund; angenommen) |

**Bräuchte Code (nicht angefasst):** M04-975 – `ping 8.8.8.8` ist unter Windows richtig und bleibt in der Liste; ob
`ping -n 10 …` abgelehnt wird, entscheidet `befehlSchluessel` (hier nicht gemessen). „unverschlüsselt“ vs. Pflichtbegriff
„verschlüsselt“ (M04-112) ist eine Frage der Verneinungsregel in `freitext.ts` (nur die Gruppe „Tunnel“ gemessen).

**Prüflauf mit eingespielter Liste:** pruefe_aenderungen_rest rc 0 (56/56, 64/64 Schreibweisen, Gegenproben abgelehnt) ·
validate_schema OK · suite freitext 38/0, didaktik 73/0 · `vitest run src/kern` 1265/1265. test_matrix 31/0 mit dem
Zwischenstand (57 Zeilen). Kein voller check.sh, nicht im Browser geprüft.
Gegenprüfung `pruefer`: drei Einwände (M03-840, M01-106 „Frist“, M01-111 „keinen Menschen“) übernommen.
