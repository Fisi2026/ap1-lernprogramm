# UP1 – Offene Update-PRs nachgebildet (22.12.2026)

| PR | Inhalt | Ergebnis |
|---|---|---|
| 137 | `wrangler` 4.173.1 → 4.176.0, `playwright-core` 1.66.0 → 1.66.1 | übernommen, Lockfile wie im PR |
| 135 | `jsdom` 31.2.0 → 31.3.0 | übernommen |
| 135 | `jscpd` 5.4.3 → 5.4.4 | **weggelassen, rot** |
| 136 | `codeql-action` 4.39.6 → 4.39.7 in zwei Workflows | **nicht nachgebildet**: `.github/` darf hier nicht geändert werden (AUFTRAG.md Abschnitt 4). Vorschlag: den PR selbst übernehmen |

**Warum `jscpd` rot ist:** 5.4.4 zählt am selben Code 15 statt 13 doppelte Stellen, die Qualitäts-Ratsche erlaubt nur sinkende Werte. Mit 5.4.3 sind es wieder 13.
Der Code ist also nicht schlechter geworden, das Werkzeug zählt anders. Deshalb ist auch die Prüfung am PR 135 rot.
Zwei Wege für den Nutzer: bei 5.4.3 bleiben oder die Grenze einmalig auf 15 setzen. Steht in `offen.md`.

**Tests:** voller `check.sh` mit frisch gebautem `v2/`: ALLES GRÜN. Der erste Lauf hatte zwei rote Punkte, beide Folgen von U1 und dem Neubau:
Gebietszahlen (`gebiete_stand.py --setze`) und alte Bündel, die noch in der Git-Liste standen. `npm audit`: 0 bekannte Lücken in Wurzel und `.tooling/`.
Die PRs selbst wurden nicht angefasst.
