# Katalog-Dünnstellen Medienkompetenz / Kundenbefragung – Nachmessung 06.12.2026

**Ergebnis:** Keine harte Katalog-Lücke an beiden Stellen. Der Befund (COVERAGE Z. 70, 163, 165) ist überholt.
Übrig sind drei schmale Grenzfälle (unten), die der Katalog nicht wörtlich verlangt oder die nur dünn geprüft werden.

Stand: main `aacd298`. Der Pool hatte beim Messen uncommittete Änderungen der Leitung (`git status`: 12 × `pool/*.json`, Apostrophe).
Nur gelesen; eigene Hilfsdatei `_to_delete/helfer/duenn/q.js`.

## 1. Katalog Teil 1 (`../Buch/katalog/pruefungskatalog_ocr.txt`, Seite 10; ebenso `katalog_teil1.json`, Kreis 02/02 und 02/04)

| Zeile | Wortlaut |
|---|---|
| 458–462 | „Zielgruppengerechte Bedarfsanalyse …“ · „Eigene Datenerhebung, z. B. Kundenbefragung“ |
| 464–465 | „Auswertung vorhandener Daten, z. B. Anforderung an Büroarbeitsplätze“ |
| 478–485 | „Informationen aufbereiten und präsentieren sowie Quellen auswerten“ · „Präsentation und Medienkompetenz“ |

„Medienkompetenz“ hat im Teil 1 **keine** Unterpunkte. Diagrammarten, Bildbearbeitung, Visualisierung, Präsentationsprogramm
stehen erst in **Teil 2** (S. 17, Z. 1086–1097), also kein AP1-Auftrag.

## 2. Werkzeug (nur Wortabgleich, kein Urteil)

- `abdeckung.py --begriff Kundenbefragung`: 2 Fragen mit Prüfsubstanz (M02-003, M02-020).
- `abdeckung.py --begriff Medienkompetenz`: 0 mit Substanz, 1 Nebentext (M02-207, Verweis).
- Dasselbe Wort wurde schon früher als Fehlalarm eingeordnet: `BEFUNDE_BUCH_KATALOG.md` Z. 540–542 und 740–741.
  Inhaltsrunde 6 (11.10., BUILD_LOG 132) hat Katalog 02 geprüft; ihre Lücken waren andere.

## 3. Kundenbefragung – Frage für Frage (alle 16 Fragen des Themas „Bedarfsanalyse & Marktforschung“ gelesen)

| ID | prüft | Urteil |
|---|---|---|
| M02-020 | Primär-/Sekundärforschung, quantitative/qualitative Befragung | **ja**, Kern |
| M02-003 | offene/geschlossene Fragen bei einer Kundenbefragung | **ja** |
| M02-017 | Fragetyp erkennen (offen, Distraktor Skala) | **ja** |
| M02-401 | qualitative Methoden (Interview, Fokusgruppe, Beobachtung vs. Fragebogen) | **ja** |
| M02-115 | drei offene Fragen zum Druckerbedarf formulieren | **ja**, Anwendung (Gespräch) |
| M02-106 | Ticketdaten = Sekundärdaten | ja für Z. 464, nur Einordnung |
| 019, 200, 205 | Zweck/Maß der Bedarfsanalyse | Nachbarstoff, keine Erhebung |
| 107, 208–210 | Zielgruppen | andere Katalogstelle |
| 203, 204, 206 | Anfrage/Angebot | andere Katalogstelle |

**Urteil: keine Lücke.** Die Empfehlung von damals (Fragebogen offen/geschlossen) ist durch 003 und 017 erfüllt.
Nicht geprüft: „Rücklauf“ (0 Treffer im Pool).

Kurs `02_…md` Z. 253–279: Fragetypen + Befragungsleitfaden; Z. 281–298 Sekundärdaten + Priorisierungstabelle;
Selbsttest Z. 319–333. Spickzettel Z. 51–52: Fragetypen, Primär/Sekundär. **Nicht** im Kurs: Befragungsformen
(persönlich/telefonisch/schriftlich/online), Rücklauf, Suggestivfrage (Muster `suggestiv|r(ü|ue)cklauf` in `0*_*.md`: 0).

## 4. Medienkompetenz (alle 8 Fragen „Präsentation & Quellen“ gelesen)

| ID | prüft | Urteil |
|---|---|---|
| M02-009 | Quelle auswählen (BSI vs. Blog) | **ja** |
| M02-112 | Seriosität, Aktualität, Urheber | **ja** |
| M02-027 | warum Quellen angeben (Urheberrecht, Nachprüfbarkeit) | **ja** |
| M02-028 | Foliengestaltung | **ja** (Präsentation/Medium) |
| M02-110 | Präsentation je Zielgruppe | ja (Präsentation) |
| M02-207, 311, 434 | Aufbau/Phasen einer Präsentation | ja (Präsentation) |
| M01-026, 734, 733 | KI-Antworten prüfen, Halluzination | ja, Medienkritik (Thema Störungsmanagement) |
| M04-227–229 | KI-Software: Datenschutz, Vertraulichkeit, Prüfung | Nachbarstoff |

**Urteil: keine harte Lücke.** Von den drei damals empfohlenen Inhalten sind Quellenbewertung und KI-Ausgaben abgedeckt.
„Urheberrecht an Bildern“ berührt nur M02-027 (warum nennen), keine Frage wendet es an (Muster
`recht am eigenen|lizenzfrei|creative|cc-by|\bfotos?\b`: kein einschlägiger Treffer).

Kurs 2.4 Z. 536–600 deckt Präsentation, Folien/Grafiken und Quellenbewertung ab; Bildrechte fehlen.
Spickzettel Z. 59: nur Quellenbewertung (SAU), nichts zur Präsentation.

## 5. Grenzfälle und Vorschlag

**(Empfohlen) Befund schließen, keine neuen Fragen; `COVERAGE.md` nachziehen** (Z. 67, 70, 163, 165: Verweis auf diese Messung).
Beleg: Tabellen 3 und 4; `PLAN_INHALT.md` Entscheid 10.10. „nur ECHTE Lücken füllen“; E087 (AP1-Wichtigkeit nur für
Stoff, den der Katalog nennt – hier sinngemäß angewandt, E087 regelt Wichtigkeit, nicht neue Fragen).

Alternative, falls die Grenzfälle gefüllt werden sollen (je 1–2 Fragen + kurzer Kursabsatz, Preis: Pool-Runde mit Kursarbeit):

| # | Grenzfall | Fragen | Kurs | Gewicht (Urteil) |
|---|---|---|---|---|
| G1 | Vorhandene Anforderungsdaten zu Büroarbeitsplätzen **auswerten** (Z. 464 nennt das Beispiel; nur M02-106 streift es) | 1–2: Häufigkeit × Kritikalität → Basis/Standard/Optional (zuordnung oder mc) | Tabelle Z. 291–298 genügt | stärkster der drei |
| G2 | Bild aus dem Netz in der Kundenpräsentation | 1–2: mc/mehrfach (Lizenz prüfen, Namensnennung, abgebildete Personen) | Absatz in 2.4; Rechtssätze vorher am Gesetz belegen | mittel, Katalog nennt es nicht |
| G3 | Befragungsform wählen (persönlich, telefonisch, online), Rücklauf | 1–2: zuordnung/mc | Absatz in 2.2 | schwach |

## 6. Nebenfund (nicht Teil des Auftrags, nicht am Gesetz geprüft)

`02_Kundenberatung_Kommunikation_Marketing.md:619` nennt den Kostenvoranschlag „rechtlich bindend“.
**Angenommen** falsch bzw. zu pauschal (§ 649 BGB Kostenanschlag, ohne Gewähr für die Richtigkeit) – vor Änderung am
Gesetzestext prüfen und Spickzettel/Pool nachscannen.

**Nachtrag 06.12.2026 (A89, BUILD_LOG 378):** die Annahme zu `02_…:619` ist am Gesetzestext belegt (§§ 145, 632 Abs. 3, 649 BGB) und korrigiert.
