# Plan A106: Geführter Einstieg + Wissenspunkte statt Wiederholung derselben Frage

Stand 07.12.2026, Leitung 7 (gmail), Opus. Entscheide des Nutzers aus drei Fragerunden am 07.12.2026, Wortlaut sinngemäß in „Entscheide“.

## Ziel
1. Wer die App öffnet oder in der Leiste auf „Üben“ klickt, wird gefragt, was er heute lernen will
   (erst Prüfungsteil, dann Gebiete/Themen, Mehrfachwahl, Suchfeld). Danach werden passende Fragen gezogen,
   gewichtet nach Relevanz für den gewählten Teil (bleibt wie heute).
2. Eine falsche Antwort heißt „Nachholbedarf in diesem Wissenspunkt“. Wiederholt wird nicht dieselbe Frage,
   sondern andere Fragen zum selben Wissenspunkt; erst wenn genug davon sitzen, kehrt das Original in den Pool zurück.

## Messungen (Grundlage)
| Befund | Befehl/Datei |
|---|---|
| 1460 Fragen, 1204 AP1, 256 AP2; Felder `modul`, `thema`, `gebiet`, `wichtigkeit{ap1,ap2}`, `schwierigkeit` 1–4, `verweis` | python über `pool/*.json` |
| Gebiete A1–A5 (AP1), B1–B3 (AP2); 1–27 Themen je Gebiet, jedes Thema ≥ 5 Fragen | `neu/src/kern/tabellen/gebiete.ts`, python |
| Kein Lernfeld-, kein Wissenspunkt-Feld | grep, python |
| `verweis`: 817 verschiedene, nur 191 mit ≥ 2 Fragen (825 Fragen); 626 Fragen allein → als Wissenspunkt ungeeignet | python |
| Ziehung: Serie → Fehler-Deck jede 5. → Generator → `deckPick` mit Gewicht Wichtigkeit 0–3 × Schwäche × Interleaving | `neu/src/kern/ziehen.ts`, `lernen.ts` 79–91 |
| Fehler-Deck heute: dieselbe Frage nach 1/3/7 Tagen, `fdStreakWeg` Treffer in Folge → raus | `neu/src/kern/fehlerdeck.ts`, `lernen.ts` |
| Punkte je Fragetyp 1–3 | `neu/src/kern/tabellen/fragetypen.ts` |
| Live 07.12.: „anderer Tab offen“ im eingebauten Browser = verwaiste Seite hält Web-Lock `fisi_ap1_stand`; „Hier weiterarbeiten“ löst es, kein App-Fehler | `navigator.locks.query()`, BroadcastChannel-Status |

## Entscheide (Nutzer, 07.12.2026)
- Einstieg: Schritt 1 Prüfungsteil (AP1/AP2/Beide), dann Gebiete **und/oder** Themen, **mehrere wählbar**, dazu ein **Suchfeld mit Vorschlägen (Gebiete + Themen)**.
- Der Dialog merkt sich die letzte Wahl (Vorbelegung); die Einstellung „Prüfungsteil“ wird zur Vorgabe des Dialogs.
- Startseite **ganz neu**, die heutige (Kacheln, „Dein Stand“) ist nicht mehr relevant. Seitenleiste bleibt. „Üben“ in der Leiste öffnet denselben Einstieg.
- Neues Feld **Wissenspunkt** je Frage, Größe **Unterthema** (eher wenige Punkte; Ziel: eine falsche Antwort zeigt Nachholbedarf in dem Punkt).
- Schwelle „Punkt sicher“: **je nach Nähe**, und **die Punkte der Aufgaben** zählen mit.
- Punkt ohne zweite Frage: **Original wie heute + Liste „fehlende Fragen“**.
- **Beides parallel**, Wissenspunkte mit einem Pilot-Modul.

## Vorschlag Schwelle (angenommen, Pilot misst; Nutzer bestätigt)
- Jede Frage trägt `wissenspunkt: { id, naehe: "kern" | "rand" }` (kern = prüft den Punkt direkt, rand = Teilaspekt).
- Gutschrift einer richtigen ähnlichen Frage = Typpunkte (1–3) × Nähe (kern 1, rand 0,5).
- Punkt sicher, wenn Gutschrift ≥ Ziel = max(2, Typpunkte der falsch beantworteten Frage). Eine falsche ähnliche Frage setzt Gutschrift auf 0 und den Rhythmus auf Tag 1.
- Rhythmus bleibt 1/3/7 Tage; das Original kommt im Deck nicht mehr, nach „sicher“ wieder normal in den Pool.

## Etappen
| Etappe | Inhalt | Dateien | Sitzung/Modell |
|---|---|---|---|
| E1 Einstieg | Neue Startseite als Assistent (Teil → Gebiete/Themen mit Fragezahlen, Suchfeld), Route „Üben“ → Einstieg, Auswahl im Stand (`uebenAuswahl`, ggf. `STAND_VERSION` 3 mit Migration), `passt()` = Teil ∧ (Gebiet ∈ G ∨ Thema ∈ T), Fehler-Deck-Einstreuung nach Auswahl (löst A107 `ziehen.ts` 141–144), Reiterleiste in Üben → „Auswahl ändern“, „Dein Stand“ nach Statistik | `neu/src/schirme/Startseite*`, `Ueben.tsx`, `useZiehung.ts`, `kern/auswahl.ts`, `kern/stand.ts`, `kern/uebenablauf.ts`, `kern/startseite.ts`, `App.tsx` + Tests | Worktree A, Sonnet |
| E2 Pilot Wissenspunkte | Feld `wissenspunkt` in einem Modul (Vorschlag M06, 233 Fragen), Prüfer-Skript (jede Frage hat genau einen Punkt, Kennungen gültig), Messbericht: Punkte, Fragen je Punkt, Anteil Punkte mit 1 Frage, Hochrechnung fehlender Fragen | `pool/pool_m06.json`, `tools/wissenspunkte_*.py`, Suite | Worktree B, Opus (Urteil je Frage) + pruefer |
| E3 Deck auf Wissenspunkte | Fehler-Deck-Eintrag trägt Punkt, Gutschrift, Ziel; fällig → andere Frage desselben Punkts (kern bevorzugt); Liste „fehlende Fragen“; Migration bestehender Deck-Einträge; Anzeige im Fehler-Deck-Schirm | `kern/fehlerdeck.ts`, `lernen.ts`, `ziehen.ts`, `schirme/Fehlerdeck*` | nach E1+E2, Opus-Plan, Sonnet-Bau |
| E4 Ausrollen | Wissenspunkte in den übrigen Modulen (je Modul eine Sitzung), fehlende Fragen schreiben | `pool/*.json` | parallel je Modul, Release je Runde |

E1 und E2 berühren getrennte Dateien (neu/ ↔ pool/ + tools/) und laufen gleichzeitig. Die Leitung übernimmt per `cherry-pick -n`, fährt einen `check.sh`, einen Push.

## Bestätigt (Nutzer, 07.12.2026, vierte Runde)
- Schwellen-Formel oben: „Ja, so starten“ (Annahme, nach dem Pilot nachstellen).
- Pilot-Modul: **M05** (60 Fragen) statt M06 – E2 gilt damit für `pool/pool_m05.json`.
- E2-Rückfragen: eine ähnliche Frage zählt **nur einmal**; die zwei fehlenden M05-Fragen (Stichprobe, Verifizierung/Validierung) **werden geschrieben**.
- Neuladen auf #ueben: Auswahl mit Zeitstempel; **innerhalb von 2 h weiterüben, danach neue Auswahl** (Klick auf „Üben“ zeigt immer den Einstieg).

- 2-h-Timer: Nutzer 07.12. ~14:45 „In den Lernstand“ – E1b hatte ihn in localStorage `fisi_ap1_auswahl_zeit` gelegt; umbauen auf ein Stand-Feld MIT `STAND_VERSION`-Erhöhung + Migration, damit bestehende Stände keine Meldung „Feld fehlte – Vorgabe gesetzt“ auslösen (`kern/stand.ts` pruefe).

## Stand 07.12.2026 ~14:00
- E2: Zweig `claude/e2-wissenspunkte-m05-fd760d` (`e794c0a`), Folgeauftrag „zwei Fragen“ läuft in local_55296ade….
- E1: an der 50-%-Schwelle übergeben, Arbeit UNCOMMITTET im Worktree `nervous-fermi-bdf71d` (git_riegel sperrt direktes commit), 20 Tests rot. Nachfolge E1b als Karte vorgeschlagen (task_fadd74e9).
