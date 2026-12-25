# Prüfliste: typische Fehler in KI-Code und in Web-Apps (Paket CR0, 22.12.2026)

Für CR1–CR3, SI1–SI4, EF1 und EA. Zu jeder Fehlerart: worauf achten, wo in diesem Repo suchen, Beleg. „Start“ ist die Trefferzahl vom
22.12.2026 (Commit b7eca2c, `neu/src` ohne Testdateien). Ein Treffer ist kein Fehler, nur eine Stelle zum Lesen.

Abkürzung für die Suche, aus dem Wurzelordner:
`G="grep -rnE --include=*.ts --include=*.tsx --exclude=*.test.ts --exclude=*.test.tsx"`
In den Tabellen steht `\|` für einen einfachen senkrechten Strich; beim Kopieren den Schrägstrich weglassen. „Ratsche“ = Wert aus `tools/qualitaet_ratsche.json`, nicht neu gemessen.

## 1. Was die Quellen messen
- Logikfehler führen, nicht Tippfehler: In PRs mit KI-Code fand CodeRabbit 10,83 statt 6,45 Punkte je PR, Logik 1,75-mal, Wartbarkeit 1,64-mal,
  Sicherheit 1,57-mal so oft (Q5). In der Übersicht über 72 Studien sind Funktionsfehler die größte Gruppe, neuere Modelle machen weniger
  einfache, aber mehr Bedeutungsfehler (Q1).
- 44 % der Testaufgaben enthielten eine bekannte Lücke; bei Cross-Site-Scripting waren nur 15 % der Lösungen sicher, bei Log-Einschleusung
  12 %, bei SQL-Einschleusung 83 % (Q4). Ausgabe und Protokoll verdienen hier also mehr Zeit als SQL.
- In 302.600 KI-Commits waren 89,3 % der Funde schlechter Stil, 6,0 % falsche Funktion, 4,7 % Sicherheit; 22,7 % blieben bis heute stehen (Q6).
- Doppelter Code 81 % häufiger, Umbau vorhandenen Codes 70 % seltener als vor der KI (Q7).
- KI-Tests halten oft fest, was der Code tut, nicht was er soll (Q8). Bei zwei Werkzeugen bestanden 59,6 % und 68,1 % der erzeugten Tests
  auf fehlerhaftem Code und scheiterten auf richtigem (Q9).

Grenze: Die Zahlen stammen aus anderen Sprachen und Projekten, Q4, Q5 und Q7 von Firmen mit eigenem Produkt. Sie ordnen die Suche, sie
sagen nichts über die Fehlerzahl in dieser App.

## 2. Fehlerarten von KI-Code
| Nr. | Fehlerart | Suchweg hier | Start | Beleg |
|---|---|---|---|---|
| K1 | Auftrag missverstanden, Randfall fehlt (leer, 0, 1, letzter, doppelt, Komma statt Punkt) | `neu/src/kern/*.ts` je Funktion mit leer, 0, 1, Höchstwert, kaputt aufrufen; Kommentar gegen Verhalten lesen | – | Q1, Q2 |
| K2 | Erfundene oder veraltete Schnittstelle | `cd neu && npx tsc -b --noEmit`; `$G 'as unknown as' neu/src` (dort schaut der Übersetzer weg); Browser-Funktionen gegen die unterstützten Browser halten | 4 | Q2, Q3 |
| K3 | Erfundenes oder überflüssiges Paket | jedes Paket in `package.json`, `neu/package.json`, `.tooling/package.json`: Herkunft und Nutzung; `npx knip` in `neu/`. `cn` ist geprüft (offizielles shadcn-Paket, `BEFUNDE_AUDIT.md` Zeile 17) | 0 (Ratsche) | Q10 |
| K4 | Verschluckter Fehler | `$G 'catch *(\([^)]*\))? *\{ *(/\*.*\*/)? *\}\|\.catch\(\(\) *=>' neu/src`: Bekommt der Lerner einen falschen Stand oder gar keine Meldung? | 11 | Q1, Q11 (A10) |
| K5 | Prüfung fällt bei einem Fehler auf „erlaubt“ oder „richtig“ | jeder `catch` in `neu/src/server`, `kern/teilpunkte.ts` und den Bewertern: Rückgabe im Fehlerfall lesen | – | Q11 (A10) |
| K6 | Test spricht nur die Umsetzung nach | Erwartungswert im Test aus derselben Funktion berechnet? Einen Fehler einbauen, der Test muss rot werden | – | Q8, Q9 |
| K7 | Test umgeht das Echte | `grep -rnE 'vi\.mock\(' neu/src --include=*.test.*`: Ist das Ersetzte gerade das, was geprüft werden soll? | 30 | Q9 |
| K8 | Doppelte Hilfsfunktion, nur leicht anders | wörtliche Kopien misst `jscpd` (`tools/qualitaet_ratsche.json`); gleiche Aufgabe mit anderem Namen: Exporte in `kern/` nach Runden, Normalisieren, Mischen, Datum gruppieren | 13 (Ratsche) | Q6, Q7 |
| K9 | Toter Zweig, nutzlose Anweisung | `npx knip`; Bedingungen, die der Typ schon ausschließt; Zweige ohne Testabdeckung | 0 (Ratsche) | Q3 |
| K10 | Unnötige Schicht, zu frühe Verallgemeinerung | Funktion mit nur einem Aufrufer, die nur weiterreicht; Parameter, der immer denselben Wert hat | – | Q6, dazu `kuerzen_regeln.md` |
| K11 | Kommentar stimmt nicht mehr | Zahlen, Dateinamen und Datumsangaben in Kommentaren gegen den Code halten; bekannt: `kern/tabellen/simtypen.ts` Zeile 21 (`fuer_c.md`) | – | Q3 |
| K12 | Abgeschaltete Prüfregel | `$G 'oxlint-disable\|eslint-disable' neu/src`: Steht der Grund daneben, stimmt er noch? | 89 | angenommen |
| K13 | Falscher Eingabetyp | jedes `JSON.parse` und jeder Import eines Lernstands: Wird die Form geprüft, bevor sie benutzt wird? | 10 | Q2 |

## 3. React
| Nr. | Fehlerart | Suchweg hier | Start | Beleg |
|---|---|---|---|---|
| R1 | Abgeleiteter Wert als Zustand, per Effekt nachgezogen | `$G 'useEffect\(' neu/src`: Setzt der Effekt nur Zustand aus anderem Zustand? | 16 | Q12 |
| R2 | Aktion eines Klicks steckt im Effekt | dieselben Stellen: Löst ein Klick den Effekt indirekt aus (doppeltes Buchen, doppeltes Senden)? | 16 | Q12 |
| R3 | Alte Antwort überschreibt neue | `fetch(` und Zustandswechsel nach `await`: Abbruch oder Merker im Aufräumen? | 7 | Q12, Q13 |
| R4 | Aufräumen fehlt | `setTimeout`, `setInterval`, `addEventListener`, `BroadcastChannel`: Gegenstück im Aufräumen? | 6 Zeitgeber | Q13 |
| R5 | Doppelstart mit einem Merker verdeckt statt aufgeräumt | `useRef` als „schon gelaufen“-Merker im Effekt | – | Q13 |
| R6 | Zustand der vorigen Frage bleibt stehen | Fragewechsel ohne `key`: Eingabe, Tipp und Ergebnis der alten Frage noch da? | – | Q12 |

## 4. Worker und Datenbank
| Nr. | Fehlerart | Suchweg hier | Start | Beleg |
|---|---|---|---|---|
| W1 | Zustand einer Anfrage in einer Modulvariable | `grep -nE '^(let\|var) ' neu/src/server/*.ts` | 2 | Q14 |
| W2 | Versprechen weder abgewartet noch an `waitUntil` gegeben | `neu/src/server/api.ts`: jeder Datenbankaufruf mit `await`? | – | Q14 |
| W3 | Großer Körper wird ganz gelesen, bevor die Größe geprüft ist | `.text()` und `.json()` in `api.ts`: Grenze davor, auch ohne `content-length`? | – | Q14 |
| W4 | Geheimnis mit `===` verglichen oder mit `Math.random` erzeugt | Vergleich des Schlüssels in `api.ts`; `$G 'Math\.random' neu/src` (für das Mischen erlaubt, für Kennungen nicht) | 23 | Q14 |
| W5 | Datenbankabfrage aus Text zusammengesetzt | `grep -n 'prepare(' neu/src/server/*.ts`: nur Platzhalter, keine eingesetzten Werte | 9 | Q4, Q11 (A05) |

## 5. Sicherheit nach OWASP Top 10:2025 (Q11) und ASVS 5.0.0 (Q15)
| Kategorie | Frage an diese App |
|---|---|
| A01 Zugriff | Verwaltungsbereich ohne und mit falscher Anmeldung; liefert jede Verwaltungsroute dieselbe Ablehnung? |
| A02 Konfiguration | Kopfzeilen in `v2/_headers`, Fehlertexte ohne Innenleben, keine Prüfhilfen in der ausgelieferten Fassung |
| A03 Lieferkette | Sperrdateien vollständig, Aktionen in `.github/` festgenagelt (nur lesen), keine unbenutzten Pakete |
| A04 Verschlüsselung | Wo liegt der Verwaltungsschlüssel im Browser, wann wird er gelöscht? |
| A05 Einschleusung | `$G 'dangerouslySetInnerHTML' neu/src`: jede Senke nur über `lib/vertrauen.ts`; Meldetext, Import und Suche mit Schadtext. Auch das Protokoll: nur als JSON |
| A06 Entwurf | Was passiert bei 1.000 Meldungen, was bei zwei offenen Fenstern? |
| A07 Anmeldung | Bremse gegen Durchprobieren, Vergleich in gleicher Zeit |
| A08 Unversehrtheit | Import eines Lernstands: Form, Größe, fremde Felder (`__proto__`) |
| A09 Protokoll | Wird ein Fehler gemeldet, ohne Inhalt oder Gerät zu nennen? |
| A10 Ausnahmefälle | K4 und K5; dazu Speicher voll, Netz weg, Datenbank weg |

Lücken nie hier beschreiben, sondern nach AUFTRAG.md Abschnitt 2 („Öffentlich“) behandeln.

## 6. Reihenfolge nach Ertrag
1. K1, K5, K13: falsche Punkte oder verlorener Lernstand treffen den Lerner direkt.
2. K6, K7: Ohne tragfähige Tests ist jeder spätere Umbau blind.
3. A05, W3, W4, A01. 4. R2, R3, R6. 5. K8 bis K12 (Lesbarkeit).

## 7. Quellen (abgerufen am 22.12.2026)
- Q1 Übersicht zu Fehlern in KI-Code, 72 Studien, arXiv 2512.05239, 12/2025: https://arxiv.org/html/2512.05239v1
- Q2 333 Fehler in Code von drei Modellen, zehn Muster, arXiv 2403.08937, 13.03.2024: https://arxiv.org/abs/2403.08937
- Q3 Erfindungen in KI-Code, 3 Gruppen und 12 Arten, arXiv 2404.00971: https://arxiv.org/pdf/2404.00971
- Q4 Veracode, GenAI Code Security Report 2026, 28.07.2026: https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk
- Q5 TechRadar über den Bericht von CodeRabbit, 18.12.2025: https://www.techradar.com/pro/security/ai-generated-code-contains-more-bugs-and-errors-than-human-output
- Q6 302.600 KI-Commits aus 6.299 Repos, arXiv 2603.28592, Fassung vom 13.10.2026: https://arxiv.org/html/2603.28592
- Q7 LeadDev über GitClear und GitKraken, 07.07.2026: https://leaddev.com/ai/code-maintainability-plummets-in-the-ai-coding-era
- Q8 Prüfen KI-Tests Ist oder Soll?, arXiv 2410.21136, 28.10.2024: https://arxiv.org/abs/2410.21136v1
- Q9 Testgeneratoren bestätigen Fehler, arXiv 2412.14137, 18.12.2024: https://arxiv.org/html/2412.14137v1
- Q10 Erfundene Pakete (5,2 % bei kommerziellen, 21,7 % bei offenen Modellen), USENIX Security 2025: https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen
- Q11 OWASP Top 10:2025: https://top10.owasp.org/2025/0x00_2025-Introduction/
- Q12 React, Effekte vermeiden: https://react.dev/learn/you-might-not-need-an-effect.md
- Q13 React, Effekte und Aufräumen: https://react.dev/learn/synchronizing-with-effects.md
- Q14 Cloudflare, Workers Best Practices, 18.11.2026: https://developers.cloudflare.com/workers/best-practices/workers-best-practices/index.md
- Q15 OWASP ASVS 5.0.0, Mai 2025 (nur die Startseite gelesen, nicht die Einzelpunkte): https://github.com/OWASP/ASVS
