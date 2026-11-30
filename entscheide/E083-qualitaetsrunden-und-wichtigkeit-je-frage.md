# E083 – Qualitätsrunden statt Katalog-Lückensuche; Wichtigkeit je Frage für AP1 und AP2
**Status:** angenommen (30.11.2026, Nutzer) · **Quelle:** BUILD_LOG 323

## Kontext
Offen war „Inhalt: AP1 komplett bis Frühjahr 2027“ (A09) ohne Maßstab. Gemessen am 30.11.: Alle sieben
Katalogbereiche wurden am 10./11.10. schon abgearbeitet (`docs/plaene/PLAN_INHALT.md`). Seitdem ist der Pool von
1131 auf 1487 Fragen + 9 Fälle gewachsen (Feld `pruefungsteil` über alle Pool-Einträge: 1233 AP1, 263 AP2). `abdeckung.py` meldet 109 Kandidaten;
im Oktober waren rund 85 % davon Fehlalarme. Die Wichtigkeit gibt es heute nur je Thema (`THEMA_RELEVANZ` in
`neu/src/kern/tabellen/gebiete.ts`, Werte 1–3). Der Katalog im Repo (`../Buch/katalog/pruefungskatalog_ocr.txt`,
48 Seiten, ZPA Nord-West 2024) enthält Teil 1 und Teil 2; geparst ist bisher nur Teil 1.

## Entscheid
Statt neuer Lückensuche werden die vorhandenen Fragen modulweise geprüft: Qualität heben, Schlechtes **löschen**
(nach Prüfung, was daran hängt) und die Wichtigkeit **je Frage** neu bewerten, getrennt für AP1 und AP2.
Ein Modul je Chat, **M05 zuerst** (73 Fragen). Die Skala ist noch offen: In M05 werden beide Kandidaten
probeweise vergeben – Ebel-Relevanz 0–3 je Teil (3 essenziell, 2 wichtig, 1 ergänzend, 0 im Teil nicht relevant)
und 1–5 je Teil. Danach wird nach der gemessenen Streuung entschieden. Ebel „fraglich“ geht auf die Löschliste,
nicht in die Skala.

## Folgen
Schema-Änderung im Pool (Feld `wichtigkeit`) und im Kern (Ziehung und Bereitschafts-Score je Teil) als eigene
Etappe nach M05 (A27). Recherche (Agent `recherche`, 30.11., nur Suchausschnitte): Blueprints gewichten je Test
getrennt; SuperMemo nutzt Priorität als Faktor der Ziehung; Reliabilität bei EINEM Beurteiler nicht gefunden.
