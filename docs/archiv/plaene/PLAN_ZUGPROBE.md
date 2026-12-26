# Plan Zugprobe – Qualitätsprüfung der Fragen in fünf parallelen Sitzungen

Stand 10.12.2026, Leitung 36 (gmail, `local_2b250bc4-c07f-410d-a137-45769c6a9b37`). Entscheide: Nutzer, fünf Fragerunden am 10.12.2026.

## Entscheide des Nutzers
- Geprüft wird: Antwortmuster (Länge, Wortwahl, Anzahl richtiger, Position/Zahlenwerte) · Richtigkeit, Verständlichkeit,
  Prüfungsnähe, Erklärungen · Rechenfragen (nachrechnen, Eingabeformate, Unterschied zum Rest, Prüfungsform) · Aussehen
  (Darstellung, Bilder, Sprache, dunkel und schmal) · Bewertung durch die App (Freitext, Lücken/Konsole, Teilpunkte,
  Simulation) · Dubletten, Widersprüche, Schwierigkeit/Verteilung, Barrierefreiheit.
- Stichprobe ca. 250 je Leseprüfung, geschichtet; zählbare Muster zusätzlich über den ganzen Pool. AP1:AP2 ≈ 85:15.
- Beleg für Richtigkeit: Kurs und Prüfungskatalog, bei Gesetz/Norm/Zahl zusätzlich Websuche mit Quelle.
- Inhaltliche Funde bestätigt ein zweiter Prüfer.
- **Ohne Rückfrage beheben:** Tippfehler · falsche Lösung (nur wenn zwei Prüfer und eine Quelle übereinstimmen) · falsche
  Kursverweise. Alles andere nur berichten – auch fehlende Schreibweisen.
- Ein Release am Ende (Bump vorher erfragen). Zählbare Muster als Prüfregel vorschlagen. Ergebnis als Übersichtsseite
  plus Datei unter `docs/befunde/`.
- Die Überarbeitung der Antwortlängen (E096 F6, M08 zuerst) kommt NACH der Prüfung.
- 5 Sitzungen, Modelle gemischt.

## Teile
| # | Sitzung | Modell | Prüft | Menge |
|---|---|---|---|---|
| P1 | `zp-muster` | Sonnet | Länge, Wortwahl, Anzahl richtiger, Position/Mischen, Zahlenwerte; Rechen- gegen Wissensfragen; Schwierigkeit und Themenverteilung gegen Katalog | ganzer Pool per Skript, Treffer stichweise gelesen |
| P2 | `zp-richtigkeit` | Opus | Lösung, Distraktoren, Erklärung, Kursverweis; Widersprüche Frage ↔ Kurs ↔ Spickzettel; Fälle | `probe_richtigkeit.json` (250) + 9 Fälle |
| P3 | `zp-rechnen` | Sonnet | alle Rechenfragen nachrechnen, Eingabeformate, Prüfungsform; Bewertung Freitext, Lücken/Konsole, Teilpunkte, Simulation | alle Rechenfragen, Bewertungstypen im Pool |
| P4 | `zp-aussehen` | Sonnet | Darstellung, Bilder, Sprache, dunkel, schmal, Tastatur und Kontrast | `probe_aussehen.json` (250) |
| P5 | `zp-verstaendnis` | Sonnet | Verständlichkeit, Prüfungsnähe, Veraltetes, Erklärungsnutzen; Dubletten und Lösungsverrat | `probe_verstaendnis.json` (250, ohne Überschneidung mit P2); Dubletten ganzer Pool |

## Fundformat (alle)
`| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |`
Schwere: 1 falsch · 2 irreführend oder verrät die Lösung · 3 Kosmetik.
Klasse: `tippfehler` · `loesung` · `verweis` (diese drei darf die Leitung ohne Rückfrage beheben) · `frage-nutzer`.

## Danach (Leitung)
1. Befunde zusammenführen, klare Fehler in `pool/*.json` beheben, `check.sh`.
2. `docs/befunde/ZUGPROBE_2026-12.md` und Übersichtsseite; offene Funde und Regel-Vorschläge dem Nutzer vorlegen.
3. Release erfragen. Dann Antwortlängen, M08 zuerst.
