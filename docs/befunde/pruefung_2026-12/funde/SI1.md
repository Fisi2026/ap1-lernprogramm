# SI1 – Server, Eingaben, Kopfzeilen, Speicher, Datensparsamkeit (23.12.2026)

Gelesen: `neu/src/server/` samt Datenbankschritten, `wrangler.jsonc`, `v2/_headers`, Service Worker, Import, Meldeversand, Absturzbericht, Verwaltungsansicht.
Gemessen nur lokal (`wrangler dev` auf 127.0.0.1, Wegwerf-Datenbank, Testschlüssel). Keine von außen ausnutzbare Lücke gefunden.

## Behoben (3 Mängel, je Test vorher rot)
| Stelle | Mangel | Wirkung |
|---|---|---|
| `kern/lernstanddatei.ts` | Eine absichtlich zu tief verschachtelte Datei wurde angenommen | Bis zum Neuladen ließ sich nichts mehr speichern; der alte Stand blieb erhalten |
| `server/fehlerregeln.ts` | Kennungen von Fällen blieben im Absturzbericht lesbar | Widerspricht Entscheid E30 |
| `schirme/Datenschutz.tsx` | Eigene Notizen und die mitgeschickte Programmstelle fehlten | Hinweis unvollständig |

## Ohne Befund (52 Anfragen, alle wie erwartet beantwortet)
| Bereich (OWASP) | Ergebnis |
|---|---|
| Zugriff, Anmeldung | Ohne, mit falschem, gekürztem, verlängertem oder in die Adresse geschriebenem Schlüssel immer 401; sieben Pfad-Umwege führen nicht hinein |
| Mengenbremse | 25 gleichzeitige Meldungen einer Kennung: 10 angenommen; 40 Rateversuche einer Adresse: ab dem 31. gebremst |
| Eingaben | Skript- und SQL-Text wird nur als Text gespeichert; unbekannte Frage, Grund, Status, Nummer, Übergröße (auch ohne Längenangabe) abgewiesen |
| Fremde Seiten | Fremde Herkunft, `null`, cross-site und same-site: 403; falscher Inhaltstyp: 415 |
| Kopfzeilen | CSP, HSTS, nosniff, Frame-Sperre und Referrer-Policy auf 200, 307, 401 und 404; interne Dateien 404 |
| Protokoll | Weder Schlüssel noch IP-Adresse in den Zeilen |
| Import | `__proto__` und `constructor` ändern nichts außerhalb des Stands (Test) |

## Welche Daten, wie lange, nötig?
| Daten | Ort | Dauer | Nötig? |
|---|---|---|---|
| Lernstand, Notizen, Einstellungen, Sicherungen | nur Browser | bis zum Löschen | ja |
| Angefangene Prüfung | nur dieser Tab | bis zum Schließen | ja |
| Meldung (Frage, Grund, Text, Version, Zeit) | Server | 365 Tage | ja |
| Absturzbericht | Server | 90 Tage | ja |
| Gerätekennung | Server | wie die Zeile, also bis 365 Tage | nur eine Stunde lang; Vorschlag in `offen.md` |
| IP-Adresse | nur flüchtig bei Cloudflare | nicht gespeichert | ja, Mengenbremse |

## Grenzen
Bekannt und unverändert seit Audit N46: Ein Absender mit vielen Kennungen kann die Tagesgrenze für alle füllen. Die Live-Seite, TLS und das Cloudflare-Konto wurden nicht geprüft.
Der Text zum Datenschutz ist keine Rechtsberatung. Ein Sonnet-Prüfer hat die Änderungen gegengelesen; sein Einwand zu „ohne Adresse“ ist umgesetzt.
Tests: 4.339 grün, 2 übersprungen; Typen grün; `v2/` neu gebaut. Der volle `check.sh` folgt in K7.
