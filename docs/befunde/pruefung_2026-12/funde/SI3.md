# SI3 – Angriff auf eine lokale Kopie, Verwaltungsbereich (23.12.2026)

Nur gegen 127.0.0.1: frisch gebaute App unter `wrangler dev`, Wegwerf-Datenbank, Testschlüssel, Chromium. Ergebnis: **keine Lücke, keine Änderung.**
SI1 hatte die Schnittstelle allein befragt; hier lief zusätzlich die Oberfläche im echten Browser mit den ausgelieferten Kopfzeilen.

## Schadcode
| Weg | Probe | Ergebnis |
|---|---|---|
| Meldung | Skript-, Bild- und SVG-Text gemeldet, danach in der Verwaltungsansicht geöffnet | steht als reiner Text da, nichts ausgeführt |
| Import | Lernstand mit Schadtext in 9 Feldern über „Lernstand laden“ und „Ersetzen“ | übernommen, in Markiert, Statistik, Fehler-Deck und Frage nur als Text; je 12 Klicks in Üben, Simulation, Fehler-Deck und Serie ohne Absturz |
| Kaputter Stand | 225 Lernstände (30 Felder mit Schadtext, falscher Form, Riesenzahl, 1 Million Zeichen), je alle 18 Bereiche und eine Frage geöffnet | kein Absturz, kein Seitenfehler, kein CSP-Verstoß |
| Suche | Schadtext, Suchmuster, `__proto__`, 5.000 Klammern, 200.000 Zeichen | nichts ausgeführt, kein Hänger |
| Adresse | 9 verfälschte Sprungziele | nichts ausgeführt, keine leere Seite |
| Gegenprobe | HTML-Senke an der Politik vorbei beschrieben | vom Browser gesperrt |

## Verwaltungsbereich
| Punkt | Ergebnis |
|---|---|
| Anmeldung | Ohne Schlüssel geht keine Anfrage hinaus; mit falschem erscheint „Der Schlüssel ist falsch.“ und keine Zeile |
| Schlüssel im Browser | weder in Speicher, Adresse noch Verlauf; nach „Zurück“ ist die Ansicht wieder gesperrt |
| Rechte | Ohne Schlüssel, als Cookie oder mit zwei Anmeldeköpfen: 401. Drei Pfad-Umwege: 404. Andere Methoden, auch per Zusatzkopf: 405 |
| Eingaben mit Schlüssel | SQL in Filter und Nummer, Riesennummer, `__proto__`, 3.500 Ebenen tief: 400 oder 404, kein Serverfehler |
| Fehlversuche | 35 Versuche mit wechselnder vorgetäuschter Adresse (`x-forwarded-for`): Die Bremse greift trotzdem (19-mal 429) |
| Protokoll | je Abweisung eine Zeile mit Ereignis, Pfad und Zeit; der Schlüssel steht nirgends |

## Grenzen
Nicht geprüft: Live-Seite, Cloudflare-Konto, andere Browser. Erfolgreiche Anmeldungen und Statuswechsel stehen nicht im Protokoll (so gewollt, N46-8, ein Betreiber).
Die 225 Lernstände wurden direkt in den Speicher gelegt; der Import nutzt dieselbe Prüfung (`stand.ts`, `pruefe`), dort lief eine Stichprobe.
