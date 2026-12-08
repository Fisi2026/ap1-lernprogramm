# Wissenspunkte – Pilot M05 (A106 Etappe E2, 07.12.2026)

Plan und Entscheide: `docs/plaene/PLAN_UEBEN_EINSTIEG.md` (Leitung 7). Zahlen hier sind gemessen mit
`python3 tools/wissenspunkte_pruefen.py --bericht M05` (Block unten ist dessen Ausgabe) und `--pruefe`.

## Was gebaut ist
| Teil | Datei |
|---|---|
| Feld `"wissenspunkt": {"id", "naehe": "kern" \| "rand"}` an allen 59 M05-Fragen | `pool/pool_m05.json` (54), `pool/pool_m_g2_st4.json` (M05-962, -963), `pool/pool_m_lueckenkette.json` (M05-952), `pool/pool_m_szenario2.json` (M05-964), `pool/pool_m_transfer.json` (M05-770) |
| Punkt-Liste (Kennung → Titel, ein Satz Inhalt) | `pool/wissenspunkte/M05.json` |
| Prüfskript `--probe` (15 Fälle, 7 rot/stumm) · `--pruefe` · `--bericht` | `tools/wissenspunkte_pruefen.py` |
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

- Fragen im Modul mit Feld: 61 · Punkte: 11
- Fragen je Punkt: min 3 · Median 6 · max 11
- Punkte mit nur 1 Frage: 0 · Punkte mit nur 1 kern-Frage: 0
- Fragen, deren Gutschrift-Ziel aus den uebrigen Fragen ihres Punkts erreichbar ist: 61 von 61
- Fehlende Fragen (neue kern-Fragen mit 1 Typpunkt, bis jede Frage jedes Punkts erreichbar ist): 0

| Punkt | Titel | Fragen | kern | rand | Typpunkte (Fragen) | erreichbar | fehlend (mc-kern) |
|---|---|---|---|---|---|---|---|
| M05-kvp-anwenden | KVP und PDCA am Fall | 11 | 11 | 0 | 2/1/1/2/1/2/2/1/2/1/2 | 11/11 | 0 |
| M05-iso9000-9001 | ISO 9000/9001 und Zertifizierung | 6 | 4 | 2 | 1/1/1/1/1/2 | 6/6 | 0 |
| M05-pdca-phasen | PDCA-Phasen | 6 | 6 | 0 | 3/1/1/2/2/1 | 6/6 | 0 |
| M05-qm-grundbegriffe | Qualität, QM und QS | 6 | 3 | 3 | 2/1/1/1/2/2 | 6/6 | 0 |
| M05-qm-phasen | Qualitätsplanung, -lenkung, -sicherung, -verbesserung | 6 | 6 | 0 | 2/1/3/1/2/1 | 6/6 | 0 |
| M05-qualitaetskosten | Qualitätskosten | 6 | 6 | 0 | 2/1/1/1/1/2 | 6/6 | 0 |
| M05-testprotokoll-bewertung | Testprotokoll: Zweck und Bewertung | 5 | 5 | 0 | 1/1/2/1/2 | 5/5 | 0 |
| M05-testprotokoll-inhalt | Testprotokoll: Inhalt und Ablauf | 5 | 5 | 0 | 2/1/2/2/2 | 5/5 | 0 |
| M05-audit | Audit | 4 | 4 | 0 | 3/1/1/2 | 4/4 | 0 |
| M05-stichprobe | Stichprobe oder Vollprüfung | 3 | 3 | 0 | 1/1/1 | 3/3 | 0 |
| M05-verifizierung-validierung | Verifizierung und Validierung | 3 | 3 | 0 | 1/1/1 | 3/3 | 0 |

Fehlende Fragen:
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

## Offen für den Nutzer
1. ~~Zählt eine ähnliche Frage mehrfach?~~ Entschieden 07.12.: nein, jede zählt einmal (Annahme im Werkzeug bleibt).
2. ~~Fragen schreiben oder zusammenlegen?~~ Entschieden 07.12.: zwei Fragen schreiben – erledigt (M05-120, M05-121).
3. Schema-Eintrag und Typ für `wissenspunkt` in E3 (berührt `tools/build_schema.js` und `neu/src/daten/frage.generiert.ts`).
