# Wissenspunkte – Pilot M05 (A106 Etappe E2, 07.12.2026)

Plan und Entscheide: `docs/plaene/PLAN_UEBEN_EINSTIEG.md` (Leitung 7). Zahlen hier sind gemessen mit
`python3 tools/wissenspunkte_pruefen.py --bericht M05` (Block unten ist dessen Ausgabe) und `--pruefe`.

## Was gebaut ist
| Teil | Datei |
|---|---|
| Feld `"wissenspunkt": {"id", "naehe": "kern" \| "rand"}` an allen 59 M05-Fragen | `pool/pool_m05.json` (54), `pool/pool_m_g2_st4.json` (M05-962, -963), `pool/pool_m_lueckenkette.json` (M05-952), `pool/pool_m_szenario2.json` (M05-964), `pool/pool_m_transfer.json` (M05-770) |
| Punkt-Liste (Kennung → Titel, ein Satz Inhalt) | `pool/wissenspunkte/M05.json` |
| Prüfskript `--probe` (21 Fälle, 11 rot/stumm; seit 08.12. mit Regel 5 „erreichbar im eigenen Thema“) · `--pruefe` · `--bericht` | `tools/wissenspunkte_pruefen.py` |
| Wächter 4e20 im vollen `check.sh` (Muster 4e19, Zweige ok/Befund/Probe rot/stumm) | `tools/waechter/4e20_wissenspunkte.sh`, Liste in `check.sh` |

**Nenner:** 59 Fragen mit `modul: "M05"` in `pool/pool_m*.json` (gemessen, alle Dateien). Die Auftragszahl „60“ zählt den
Fall FALL-06 (`pool/pool_faelle.json`) mit; Fälle haben keine IDs je Teilaufgabe und laufen nicht durchs Fehler-Deck
(nur Prüfungssimulation, `neu/src/kern/pruefung.ts`) – deshalb ohne Feld und nicht im Nenner.
**Abweichung vom Auftrag:** fünf der 59 Fragen liegen nicht in `pool/pool_m05.json`. Damit „jede Frage im Modul hat einen
Punkt“ gilt, tragen auch sie das Feld (nur Einfügung, Gegenprobe im Setzskript: jedes Objekt ohne Feld == alt).

**Warum die Liste in `pool/wissenspunkte/<Modul>.json` steht:** nicht als `pool/*.json` – `tools/gebiete_stand.py`,
`svg_breiter.py`, `svg_linien.py` lesen `pool/*.json` als Fragen (grep). Nicht in `tools/` – es sind Daten, die die App in E3
anzeigt. Ein Unterordner von `pool/` ist Eingabe wie der Pool (`.assetsignore` schließt `pool/**` aus), und eine Datei je
Modul lässt die Ausroll-Sitzungen in E4 (je Modul eine) nicht in dieselbe Datei schreiben.

**Schema:** `tools/schema/frage.schema.json` ist an der Wurzel offen (`additionalProperties` nicht gesetzt) –
`node tools/validate_schema.js`: „OK – Pool schema-valide“, `node tools/pool_laden.js --pruefe`: „POOL 1451 9 45“. Das Feld
ist im Schema (und damit in `neu/src/daten/frage.generiert.ts`) noch NICHT beschrieben; das gehört zu E3 (`neu/` war hier tabu).

## Schnitt der Punkte (11)
Größe = Unterthema. Die sechs `thema`-Werte von M05 wurden dort geteilt, wo eine falsche Antwort sonst auf ein anderes
Wissen zeigt: PDCA-Phasen abstrakt kennen (Namen, Reihenfolge, allgemeine Aufgabe) ↔ KVP-Begriff und jede Zuordnung konkreter Tätigkeiten zu Phasen; Testprotokoll-Inhalt ↔ Zweck und Bewertung;
„Audit & Prüfverfahren“ in Audit · Verifizierung/Validierung · Stichprobe/Vollprüfung. Kennungen dürfen Themengrenzen
kreuzen (M05-604 „QM-Prozesse“ → kvp-anwenden, M05-770 „Testprotokoll“ → kvp-anwenden, M05-705/-951 „QM-Prozesse“ → qm-grundbegriffe rand).

## Messung (Ausgabe `--bericht M05`)
<!-- BERICHT-START -->
## M05

- Fragen im Modul mit Feld: 65 · Punkte: 11
- Fragen je Punkt: min 3 · Median 6 · max 14
- Punkte mit nur 1 Frage: 0 · Punkte mit nur 1 kern-Frage: 0
- Fragen, deren Gutschrift-Ziel aus den uebrigen Fragen ihres Punkts erreichbar ist: 65 von 65
- Fehlende Fragen (neue kern-Fragen mit 1 Typpunkt, bis jede Frage jedes Punkts erreichbar ist): 0
- Erreichbar im eigenen Thema (engste Auswahl: nur das Thema der Frage, ein Pruefungsteil): 65 von 65

| Punkt | Titel | Fragen | kern | rand | Typpunkte (Fragen) | erreichbar | fehlend (mc-kern) |
|---|---|---|---|---|---|---|---|
| M05-kvp-anwenden | KVP und PDCA am Fall | 14 | 14 | 0 | 2/1/1/2/2/1/1/1/2/2/1/2/1/2 | 14/14 | 0 |
| M05-qm-grundbegriffe | Qualität, QM und QS | 7 | 4 | 3 | 2/1/1/1/1/2/2 | 7/7 | 0 |
| M05-iso9000-9001 | ISO 9000/9001 und Zertifizierung | 6 | 4 | 2 | 1/1/1/1/1/2 | 6/6 | 0 |
| M05-pdca-phasen | PDCA-Phasen | 6 | 6 | 0 | 3/1/1/2/2/1 | 6/6 | 0 |
| M05-qm-phasen | Qualitätsplanung, -lenkung, -sicherung, -verbesserung | 6 | 6 | 0 | 2/1/3/1/2/1 | 6/6 | 0 |
| M05-qualitaetskosten | Qualitätskosten | 6 | 6 | 0 | 2/1/1/1/1/2 | 6/6 | 0 |
| M05-testprotokoll-bewertung | Testprotokoll: Zweck und Bewertung | 5 | 5 | 0 | 1/1/2/1/2 | 5/5 | 0 |
| M05-testprotokoll-inhalt | Testprotokoll: Inhalt und Ablauf | 5 | 5 | 0 | 2/1/2/2/2 | 5/5 | 0 |
| M05-audit | Audit | 4 | 4 | 0 | 3/1/1/2 | 4/4 | 0 |
| M05-stichprobe | Stichprobe oder Vollprüfung | 3 | 3 | 0 | 1/1/1 | 3/3 | 0 |
| M05-verifizierung-validierung | Verifizierung und Validierung | 3 | 3 | 0 | 1/1/1 | 3/3 | 0 |

Fehlende Fragen:
- keine

Nicht erreichbar im eigenen Thema:
- keine
<!-- BERICHT-ENDE -->

## Bewertung der Formel bei M05
- **Annahme im Werkzeug:** jede andere Frage des Punkts zählt EINMAL. Darf dieselbe ähnliche Frage bei einer späteren
  Fälligkeit (Tag 3/7) erneut gutschreiben, ist jeder Punkt mit ≥ 2 Fragen erreichbar – dann fehlen in M05 0 Fragen.
- Die Formel trägt bei M05: vor dem Nachtrag 55 von 59 Fragen mit genug Gegenstücken; die vier übrigen lagen in zwei Punkten mit je
  zwei mc/dropdown-Fragen (1 Typpunkt): Ziel max(2, 1) = 2, verfügbar 1. Nach den zwei neuen Fragen (unten): **61 von 61, 0 fehlend**.
- Der Boden „max(2, …)“ heißt praktisch: ein Punkt braucht mindestens drei kern-Fragen mit 1 Typpunkt (oder zwei mit ≥ 2).

## Hochrechnung auf den ganzen Pool (schwach)
M05 (Stand vor dem Nachtrag): 2 fehlende auf 59 Fragen = 3,4 %. Auf 1451 Fragen (`pool/pool_m*.json`, Feld `modul`: M01 153 · M02 115 · M03 337 ·
M04 285 · M05 59 · M06 232 · M07 179 · M08 91) hochgerechnet ≈ **49 fehlende Fragen**.
⚠️ Hochrechnung aus EINEM Modul – `regeln/pool.md` warnt ausdrücklich davor (Verweise: 11 % in M01, 52 % in M04).
M05 ist das kleinste Modul; größere Module haben mehr Fragen je Thema, aber auch feinere Unterthemen. Belastbar wird die
Zahl erst nach dem zweiten Modul (Vorschlag: M06 mit 232 Fragen in E4 zuerst).

## Fehlende Fragen (Punkte ohne ausreichendes Gegenstück)
Vor dem Nachtrag: M05-stichprobe (M05-105, M05-312) und M05-verifizierung-validierung (M05-104, M05-310) – je eine kern-Frage fehlte.
**Nachtrag 07.12.2026 (Nutzer-Entscheid über die Leitung: „Zwei Fragen schreiben“):** M05-120 (Kassenarbeitsplatz nach Lastenheft,
Kartenterminal fehlt → Verifizierung bestanden, Validierung gescheitert) und M05-121 (80 Notebooks aus einem Installationsabbild,
Stichprobe genügt nur bei stabilem Prozess), beide mc, kern, Quelle `05_Qualitaetssicherung.md` Abschnitt 5.1. Eingesetzt mit
`tools/apply_batch.py` (zehn Prüfklassen bestanden); `validate_schema` OK, `pool_laden --pruefe` POOL 1453 9 45, `wichtigkeit.py --pruefe`
OK, `suite.sh didaktik` 69 OK, `pool_query` zitate/zufall/firmen/begriffe 0, verweise M05 und verrat ohne Treffer der neuen IDs.
⚠️ Pool 1451 → 1453 Fragen: Standzeile `START_PROMPT.md` zieht die Leitung beim Release nach.

## Nachtrag 08.12.2026 – erreichbar im eigenen Thema (Etappe E3)
**Anlass (Nutzer-Entscheid 08.12., Wortlaut: „prüfen wo diese fälle auftreten können und dort für diesen fall fragen neu schreiben“):**
E3 zieht für eine fällige Frage X eine andere Frage desselben Punkts, die zur aktuellen Auswahl passt (`neu/src/kern/auswahl.ts`
`uebenUndAuswahl`: Prüfungsteil ∧ (Gebiet ∈ G ∨ Thema ∈ T)). Bei der engsten Auswahl (nur das Thema von X, ein Prüfungsteil) braucht es
Gegenstücke im SELBEN `thema`: Gutschrift = Typpunkte × Nähe (kern 1, rand 0,5), Ziel = max(2, Typpunkte von X), jede Frage zählt einmal.
- **Werkzeug:** `tools/wissenspunkte_pruefen.py` Regel 5 – `--pruefe` meldet jede Frage, deren Ziel im eigenen Thema nicht erreichbar ist,
  als BEFUND (damit Wächter 4e20 rot); `--bericht` zeigt die Kopfzeile „Erreichbar im eigenen Thema“ und den Block „Nicht erreichbar im
  eigenen Thema“. Der Prüfungsteil folgt `imTeil` (`neu/src/kern/wichtigkeit.ts`): je Teil ap1/ap2, in dem X liegt, zählen nur Gegenstücke im
  selben Teil. `--probe` +6 Fälle (4 rot, 2 ok), 21/21; Gegenprobe an einer Kopie ohne Themenvergleich → PROBE ROT 20/21.
- **Vorher gemessen (`--pruefe`):** BEFUND 4 – M05-604 „QM-Prozesse“ 0 von 2 (kvp-anwenden) · M05-705 und M05-951 „QM-Prozesse“ je 1 von 2
  (qm-grundbegriffe, Gegenstück nur das andere rand) · M05-770 „Testprotokoll“ 0 von 2 (kvp-anwenden).
- **Kleinste Zahl neuer Fragen: 4.** QM-Prozesse: eine mc kern qm-grundbegriffe hebt 705/951 auf 1 + 1 = 2 und erreicht selbst 1 + 1 = 2;
  eine mehrfach (2 Typpunkte) kern kvp-anwenden gibt 604 die 2 und bekommt von 604 (freitext, 2) die 2. Testprotokoll: eine Frage allein
  bekäme von 770 (mc) nur 1 von 2 – deshalb zwei mc kern.
- **Neu:** M05-122 (mc, qm-grundbegriffe kern, QM-Prozesse: Wirkung eines Prozesses an Kennzahl gegen Ziel messen) · M05-123 (mehrfach,
  kvp-anwenden kern, QM-Prozesse: Act-Schritte am Fall „Benutzerkonto anlegen“) · M05-124 (mc, kvp-anwenden kern, Testprotokoll: Ergänzung
  der Checkliste aus Protokollbefund = Act) · M05-125 (mc, kvp-anwenden kern, Testprotokoll: KVP-Vorschlag eines Technikers zur
  Protokollvorlage). Quelle `05_Qualitaetssicherung.md` 5.1 (KVP) und 5.2 (Qualitätsplanung, PDCA-Zyklus, Testprotokoll).
- **Prüfweg (wie M05-120/121):** `tools/apply_batch.py` zehn Prüfklassen bestanden (M05-125 zuerst Längen-Tell, Distraktor verlängert) ·
  `validate_schema` OK · `pool_laden --pruefe` POOL 1457 9 45 · `wichtigkeit.py --pruefe` OK 1457 · `suite.sh didaktik` grün (zuerst rot:
  mehrfach „längste = richtig“ 91 > 90 durch M05-123, Distraktor verlängert) · `pool_query` zitate 0, zufall 0, firmen 0, begriffe 0, verrat ohne
  Treffer der neuen IDs · `verweise M05`: M05-125 zeigt auf 5.1 (Thema sonst 5.2) – Kandidat, kein Fehler: der KVP-Begriff steht in 5.1
  („KVP (Kaizen)“), Anker ist die Kursdatei, nicht die Verteilung.
- **Nachher:** `--pruefe` OK 65 Fragen, 11 Punkte; erreichbar im eigenen Thema 65 von 65.
⚠️ Pool 1453 → 1457 Fragen: Standzeile `START_PROMPT.md` zieht die Leitung beim Release nach.

## Gegenprüfung (pruefer)
`pruefer` (Opus, frischer Kontext) hat alle 59 Fragen gelesen (Auftrag ≥ 20, Grenzfälle vorgegeben). Eingearbeitet (eigene
Abwägung je Fund, danach `--pruefe` OK, `--bericht` neu):
| Fund | Gewicht | Umgesetzt |
|---|---|---|
| Trennung pdca-phasen ↔ kvp-anwenden unscharf: gleichartige Zuordnungsfragen auf beiden Seiten | mittel | harte Grenze: 002, 301, 701 → kvp-anwenden; pdca-phasen = 001, 006, 009, 401, 440, 952 |
| M05-010 prüft den KVP-Begriff, den kein Punkt-Inhalt nennt | mittel | Inhalt/Titel `M05-kvp-anwenden` um den KVP-Begriff ergänzt |
| M05-705, M05-951 prüfen keinen QM-Prozess, sondern messbare Wirkung | mittel | → qm-grundbegriffe rand; Inhalt um „und seiner Prozesse“ ergänzt |
| M05-014, M05-703, M05-770 prüfen genau den Punkt-Inhalt | gering | rand → kern |
| M05-113, M05-700, M05-003 gemischt (Teile gehören zu anderen Punkten) | gering | kern → rand |
| testprotokoll-inhalt ↔ -bewertung tragfähig; verifizierung-validierung ↔ stichprobe sachlich tragfähig, Zusammenlegen fachlich falsch | – | unverändert |
| audit ↔ iso9000-9001 überschneiden sich leicht (Zertifizierung) | gering | nicht umgesetzt, Wirkung gering |

Nachtrag: `pruefer` auf M05-120/121 (Richtigkeit, Distraktoren eindeutig falsch, Erklärungen, kern statt Dublette, Verweis, Wortlaut-Verrat) – **kein Befund**; Längen bestätigt `suite.sh didaktik` (69 OK).

Nachtrag 08.12.: `pruefer` auf M05-122 bis -125 – Lösungen richtig, keine Dublette, kern und Thema passen. Eingearbeitet: M05-123 Option B
„Einen neuen Zyklus planen …“ war über „planen“ mehrdeutig → „Den nächsten PDCA-Zyklus anstoßen, weil das Ziel von 95 % noch nicht erreicht
ist“ · M05-124 Verweis → „5.2 – Der PDCA-Zyklus (Act: Checkliste ergänzen, standardisieren)“ (Kursdatei, Act-Zeile) · M05-122/-125 Wortlaut-
Verrat (Ziel 65 % bzw. „KVP“ nur in der Lösung): nicht gestrichen (Regel „NIE die richtige Antwort kürzen“, Klasse 10), sondern gleich lang
ersetzt („vor der Einführung waren es 52 %“ bzw. „so wird die Vorlage laufend verbessert“). Danach didaktik grün, Schema, POOL 1457, `--pruefe` OK.
Bemerkung ohne Änderung: Distraktor E von M05-123 ähnelt M05-707 („allein Aufgabe der Führungskräfte“).

## Offen für den Nutzer
1. ~~Zählt eine ähnliche Frage mehrfach?~~ Entschieden 07.12.: nein, jede zählt einmal (Annahme im Werkzeug bleibt).
2. ~~Fragen schreiben oder zusammenlegen?~~ Entschieden 07.12.: zwei Fragen schreiben – erledigt (M05-120, M05-121).
3. Schema-Eintrag und Typ für `wissenspunkt` in E3 (berührt `tools/build_schema.js` und `neu/src/daten/frage.generiert.ts`).
