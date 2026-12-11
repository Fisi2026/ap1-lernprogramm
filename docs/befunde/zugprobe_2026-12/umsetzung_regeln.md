# Umsetzung Prüfregeln (S2), 11.12.2026 – Zweig claude/confident-rosalind-43a8b2

## Stand
Pakete 1–5 und der SVG-Wächter sind gebaut und grün auf dem Ist-Stand. **SVG-Fix 33 von 33** (S2: 11, S2b: 22).

| Paket | Wo | Ratsche (Ist, nur senken) | Ziel / was dafür zu ändern wäre |
|---|---|---|---|
| 1 Klammer-Tell | `tests/test_didaktik.js` Abschnitt 7 | 85,0 % | ≤ 40 (Pool, A132) |
| 1 Absolutwörter falsch − richtig | ebd. | 15,5 Punkte | ≤ 5 (Pool) |
| 1 Begründungswörter | ebd. | 15,0 | ≤ 5 (Pool) |
| 1 richtige Zahl ist 2./3. | ebd. | 86,5 % | ≤ 60 (Pool) |
| 1 mtf wahr / mehrfach häufigstes k | ebd. | 63,0 / 68,4 % | 40–60 / ≤ 50 (Pool) |
| 2 Bewertung poolweit | `neu/src/kern/bewertung.pool.test.ts` | 17 Rechenschritte lehnen „Zahl + eigene Einheit“ ab; tippbar, ohne Tausenderpunkt, gekürzt: 0 | `bewertung.ts` EINHEITEN (Punkte, kWh, Mbit, Wh, Stunden …) – Code, nicht angefasst. Ändert S3 das, meldet der Test „Ratsche nachziehen“: IDs aus ALTLAST streichen |
| 3 Unterabschnittsname | `neu/src/kern/verweis.bestand.test.ts` | 793 Verweise ohne passende Überschrift/Fettzeile | Pool-Verweise oder Kurs; `validate_pool.js` prüfte es nicht |
| 4 alte Rechtschreibung | test_didaktik | 0 (fest) | – |
| 5 x=/y= bei Grafikfragen; reihenfolge-Präfixe | test_didaktik | 0 (fest); ohne Grafik ist „x=10“ erlaubt | – |
| 6 SVG-Schrift ≥ 9 px (font-size × 415 / viewBox-Breite) | test_didaktik | 0 (vor der Liste: 33 statisch; Browser-Messung Leitung 39: 31) | nach `aenderungen_svg.json`: `SVG_ZU_KLEIN_MAX = 0` (gesetzt) |

`sollwerte.env`: didaktik 73 → 103.

## aenderungen_svg.json (35 Zeilen, Format wie Pool C: `pfad` ist eine Liste)
33 × `["svg"]` + 2 × `["zonen"]` (M01-483, M07-410: Klickflächen mit dem Bild verschoben – **zusammen mit dem svg einspielen**).
- S2 (11): M01-054 M01-510 M01-511 M01-512 M03-056 M03-313 M03-483 M04-016 M07-411 M07-488 M08-335 – `font-size` angehoben.
- S2b (22): M04-591 M07-410 (Kästen verbreitert, Schrift angehoben); die übrigen 20 umgebaut: viewBox schmaler, x-Lagen
  zusammengeschoben; lange Fußzeilen auf zwei Zeilen (M07-009, M03-851, M03-118), Legende zweizeilig (M04-119).
Inhalt: je Frage Textfolge im SVG vorher = nachher (22/22 wortgleich, automatisch verglichen); vorher/nachher bei 415 px
in Edge headless angesehen. y-Werte der Daten (Balken, Kurve) unverändert.
Probe-Einspielen (danach `git checkout -- pool`): 35/35 alt stimmt, `pool_query.js svg` A–D = 0, `validate_pool.js` OK,
`suite.sh didaktik` 103 OK bei `SVG_ZU_KLEIN_MAX = 0`.
**Ratsche steht auf 0: test_didaktik ist erst grün, wenn die Liste im Pool ist** (ohne Pool-Änderung 33 > 0).

## Nicht gemacht
Kein `pruefer` (keine inhaltlichen Funde Schwere 1/2, nur Zählregeln und Schriftgrößen). Kein voller `check.sh`.
