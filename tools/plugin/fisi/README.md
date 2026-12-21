# Plugin „fisi"

Skills und ein Hook fuer die Arbeit an der FISI-2026-Lern-App (Ordner Training):

- **fisi-lernapp** – wie ein Chat anfaengt (Bruecke, Ordner, `tools/start.sh`), liest, prueft, committet und pusht. Kern in
  `SKILL.md`, Seltenes in Nachschlagedateien daneben (`verbindung.md`, `plugin-abgleich.md`, `uebergabe.md`, `skill-aendern.md`)
  und `agenten.md` (wann und wie Subagenten eingesetzt werden; bis 1.3.33 eigener Skill agenten-orchestrierung).
- **hooks/limits.ts** – Kontext, 5h- und 7T-Limit als `[limits]`-Zeile; an Schwellen sagt die Zeile selbst, was zu tun ist
  (E077, ersetzt seit 1.3.2 den Skill token-wache).
  Der erste Prompt jeder Sitzung traegt dazu `[regeln]` und seit 1.3.38 `[postfach]` (Befehl fuer die letzte Uebergabe aus
  Issue #3 von Fisi2026/ap1-postfach - laeuft auch ohne Projektordner und auf einem alten Klon). Seit 1.3.39 nur in Projekt-Sitzungen und mit Plugin-Version.

Quelle ist dieses Verzeichnis im Repo (N36, E59). Die Training Shell bleibt die eigene `.mcpb`-Erweiterung
(`tools/training-shell/`). Bauen: `python3 tools/plugin/packen.py`.
