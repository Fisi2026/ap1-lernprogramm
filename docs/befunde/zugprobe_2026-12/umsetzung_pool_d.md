# Umsetzung Pool D – Zugprobe P4/P5, Klasse frage-nutzer (10.12.2026)

Lieferung: `aenderungen_pool_d.json` (51 Zeilen, 28 Fragen) · Prüfung `pruefe_aenderungen_d.js` (liest den Pool über `tools/pool_laden.js`).
Format je Zeile: `{id, pfad, alt, neu, fund, beleg}`; neues Feld/Element: `alt: null`; Feld/Element löschen: `entfernen: true` statt `neu`
(nur M02-018 `loesungIndex`). Jede Zeile ändert ein anderes Feld; ganze Arrays (`optionen`, `luecken`, `schritte`) werden als Ganzes ersetzt.

Prüflauf (10.12.2026, Stand eba76fc): `node pruefe_aenderungen_d.js --probe` → 6/6 · `node pruefe_aenderungen_d.js` →
„51 Zeilen, 28 Fragen … URTEIL: alle alt-Werte stimmen, Struktur nach Anwenden ok“ (Indizes im Bereich, Erklärungen = Optionen, `___` = Lücken).
NICHT gelaufen: `pool_laden.js --pruefe`, `validate_schema`, Suiten (`didaktik`, `freitext`) – das macht die Leitung nach dem Einspielen.

## Fund → Änderung
| Fund | Änderung | Beleg |
|---|---|---|
| P5 M04-013 (S2) | EK: „UML-Diagramme sind …“ → „Die vier Modelle … (ER-Modell ist keine UML)“ | EL derselben Frage |
| P5 M02-018 (S2) | mc → mehrfach: drei richtige Störquellen + zwei Telefonat-Störquellen als Distraktoren; Frage ohne „vollständig“ | 02_*.md:400-403 |
| P5 M04-119 (S2) | Frage „Welche Diagrammart ist dargestellt?“, Optionen nur noch Diagrammnamen | pruefer-Befund |
| P5 M01-207 | Wertungen („teuer“, „normal“, „nicht vorgesehen“) aus Optionen 0–2 | richtige jetzt 3.-längste (130/122/123/62) |
| P5 M03-118 | Stufe 3 → 1 | nur Ablesen |
| P5 M01-970 | Stufe 3 → 1 | |
| P5 M01-119 | Stufe 3 → 2 (nicht 1: Begründung verlangt das Konzept) | |
| P5 M03-613 | Frage nennt die Wi-Fi Alliance als Namensgeber | EL derselben Frage; 03_*.md:599-602 |
| P5 M03-606 | Option NTFS verständlich („ohne Zusatzsoftware nur lesbar“) | EK derselben Frage; Länge 117→111, war schon 2.-längste |
| P5 M04-318 | Prämisse: „kein DHCP-Server auf die Erneuerung antwortet“ | 04_*.md:134-135 |
| P5 M04-538 | „(je Subnet +32/+64/+16 Adressen)“ aus Schritt 4, Hauptfrage + 2 Varianten | nur P5-Anteil; P3-Anteil bei Pool C – Leitung: Zeilen auf dasselbe Feld abgleichen |
| P5 M06-940/M06-024 | Aussage 1 in 940 → Personenbezug (Art. 4 Nr. 1), EK und EL angepasst | Wissenspunkt M06-personenbezug |
| P5r M05-440 (S2) | Klammer aus der Frage, Präfixe aus den Schritten | pruefer bestätigt |
| P5r M06-008 (S2) | Stamm nennt die Folge (existenzbedrohend); „am ehesten“ raus | 06_*.md:262; Optionen unberührt (Längen-Ausnahme) |
| P5r M08-006 | „Beschäftigten und Auszubildenden“ → „volljährigen Beschäftigten“ | 08_*.md:286-287 |
| P5r M05-311 (S2) | QS nicht mehr „prüfend, am Ende“/„Prüfung am Ende“ (musterloesung, EK) | 05_*.md:206-207 |
| P5r M05-603 (S2+S3) | ISO-9001-Bezug aus Frage und EK; Sätze gemischt (Check, Plan, Act, Do), `luecken` mitsortiert; Stufe 3 → 2 | pruefer TEILWEISE |
| P5r M05-007 | Lücke 3 → fester Text „Nur sie ist zertifizierbar.“ | |
| P5r M05-102 | Stufe 3 → 2 | |
| P5r M06-773 | Stufe 3 → 2 (Befund schlug 1 vor; Distraktor „Einwilligung ersetzt TOM“ bleibt plausibel) | |
| P5r M06-738 | zwei Distraktoren ergänzt (Pentest nach Go-live; vorausgefüllte optionale Felder) | Art. 25 DSGVO |
| P5r M07-771 | Distraktor ergänzt (Abnahme beim Dienstvertrag) | § 640 / § 611 BGB |
| P5r M06-120 | Stufe 3 → 2 | SVG-Text „AES verschlüsselt die Daten, RSA den AES-Schlüssel.“ |
| P5r M07-011 | „Windows 7 seit 15 Jahren“ → „seit vielen Jahren mit Windows 10“ | |
| P5r M07-005 | Distraktorerklärung 3 neu gefasst | § 640 BGB |
| P5r M07-016 | Pflichtgruppe Kundenbindung → `Maßnahme(n)`; „Kundenbindung“ in die Kür (statt „Verbesserungsmaßnahmen“) | 07_*.md:1010-1019; **Leitung: `suite.sh freitext` (Trennschärfe)** |
| P4 M04-205 | Frage: „Welche zwei Eigenschaften hat der Primärschlüssel einer Datenbanktabelle?“ | |
| P4 M04-206 | „Zeichnen Sie“ → „Beschreiben Sie“ | typ freitext |

## Übersprungen (mit Grund)
| Fund | Grund |
|---|---|
| P5 M03-933 / M03-854 (Dublette) | Ersatzkomponenten aus Kurs 03 sind AP2 (Bridge, 03_*.md:265); Wissenspunkt angleichen braucht die Wissenspunkt-Registry `pool/wissenspunkte` – Entscheid Leitung/Nutzer |
| P5 M07-105 / M01-786 („verknüpfen“) | Pool hat kein Verknüpfungsfeld (Suche `gegenstueck` in `pool/*.json`: 0 Treffer) → Schema-Entscheid |
| P5r M06-545 (Pflicht „4 TB“) | „4 TB“ steht im Fragetext („je 4 TB“) und in jeder RAID-0-Rechnung (musterloesung „4 × 4 TB“) → Pflichtgruppe wäre wirkungslos |
| P5r M07-012/313/314/921/922 (Kostenerreichungsgrad) | Begriff ist im Kurs definiert: 07_*.md:972 (Ist ÷ Soll × 100 %), 07_*.md:1093, 02_*.md:179; im Katalog `tools/katalog/*.txt` 0 Treffer – bleibt als Kursbegriff |
| P4 Diagrammschrift (M01-481, M01-486, M05-009, M02-117, M08-335, M04-591, M01-054) | SVG-Änderung verlangt Rendern und Ansehen je Bild (`regeln/pool.md`: „wer eine Grafik ändert … ansehen“); hier nicht geleistet |
| P4 Querscrollen (M01-510, M02-943, M03-314, M03-941, M07-942, M01-050) | M02-943/M03-314 sind `kalkulation` (Tabelle zeichnet die App) → Darstellung = Code; SVG-Fälle wie oben |
| P4 Kontrast Einheiten (7 IDs) | Farbe kommt aus dem CSS der App, nicht aus dem Pool → Code |

## pruefer
Agent `pruefer` (Opus, nur lesen), 10.12.2026, über die Schwere-2-Zeilen: **M04-013, M02-018, M04-119, M05-440, M06-008, M05-311, M05-603 – alle OK**
(kein FALSCH, kein ÄNDERN; M05-603-Lückenzuordnung nachgerechnet: Check/Plan/Act/Do stimmt). Zwei Hinweise, NICHT umgesetzt (Leitung entscheidet):
- M04-119: SVG-Titel „UML-Diagramm: Login-Prozess (welcher Typ?)“ schließt ER-Modell weiter aus (war vorher schon so) → ggf. „Diagramm: Login-Prozess (welcher Typ?)“; SVG-Änderung = rendern.
- M05-603: `verweis` „… PDCA und ISO 9001 Prozessmodell“ nennt noch ISO 9001; Ersatz nur gegen die echte Kursüberschrift (check.sh prüft Verweisziele).
