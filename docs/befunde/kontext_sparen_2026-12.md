# Kontext sparen – 5 Maßnahmen geprüft (10.12.2026)

Auftrag: Nutzer 10.12.2026 „1-5 umsetzen nachdem du es geprüft hast“ (Recherche Leitung 40). Unter-Sitzung zen-hertz-85e432, nichts committet.
Doku gelesen am 10.12.2026 über den Abruf-Agenten: code.claude.com/docs/en/costs (ganz), /settings, /settings-reference, /env-vars,
/hooks (je die ersten ~40k Zeichen wörtlich, Rest als Zusammenfassung), /cross-session-messaging (ganz).
Transkript-Messung: 262 `.jsonl` unter `~/.claude/projects/C--Users-Winterberg-Claude-Projects-Training*` (Skript im Scratchpad, unten beschrieben).

| # | Maßnahme | Ergebnis der Prüfung | Umgesetzt |
|---|---|---|---|
| 1 | `[regeln]`/`[limits]` bei prompt.submit drosseln | Hook-Code `tools/plugin/fisi/hooks/limits.ts` (alt :65, :184-196) setzte beide Zeilen an JEDEN Prompt | **ja** |
| 2 | `crossSessionInbound: "hold"` | Schlüssel existiert, hält Meldungen aber bis zur **Nutzer-Freigabe** zurück | **nein** |
| 3 | `CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION=false`, `CLAUDE_CODE_GOAL_CHECKIN_MINUTES=0` | beide in der Doku vorhanden | **ja** |
| 4 | `BASH_MAX_OUTPUT_LENGTH` auf 15000 senken, PreToolUse-Filter | Großteil der langen Ausgaben ist Pflicht-Lesen ganzer Dateien | **nein** |
| 5 | unbenutzte MCP-Server abschalten | nur App-/Connector-Schalter, kein `.mcp.json`; Rückfrage an die Leitung | **nein (Rückfrage)** |

## 1 Hook drosseln – umgesetzt
- Geprüft: `limits.ts` alt :184-196 – `extra = ['[limits] …', ...offen, REGELN]` bei jedem prompt.submit; tool.call (alt :212-214) meldet nur bei Bewegung ≥ SCHRITT.
- Neu: `[limits]` bei prompt.submit nur beim ersten Prompt der Sitzung, nach Bewegung ≥ SCHRITT (dieselbe Funktion `bewegt` wie tool.call) oder bei Riegel
  (offene SCHWELLE, ÜBERGABE FÄLLIG, ETAPPE FERTIG). `[regeln]` nur beim ersten Prompt oder bei Riegel. „Erster Prompt“ (`gesehen`) liegt im Store
  (Container-Neustart zählt nicht als neue Sitzung). Ohne Messwerte: `[regeln]` einmal je Modul.
- Nebenfund behoben: `PUSH_MUSTER` traf jeden Text mit `[gitc] Zweig pr/… = HEAD … gepusht` – gemessen in DIESER Sitzung: `cat tools/plugin/limits_probe.mjs`
  zeigte die Probe-Konstante, der Hook setzte ETAPPE FERTIG ohne Push (seitdem trägt jede Zeile das Präfix). Jetzt nur am Zeilenanfang (`/^…/m`; gitc.sh:142 schreibt per `echo`).
- Probe `tools/plugin/limits_probe.mjs`: 46 → 54 Fälle, alle ok. Neu: Fälle L (7) + „Muster trifft Quelltext-Zitat nicht“. Gegenprobe: neue Probe gegen den alten Hook
  (`git show HEAD:…limits.ts`) → 5 von 53 rot (die L-Fälle).
- Gemessene Grundlage der Wirkung: Transkripte enthalten 2529 `[regeln]`-Zeilen in 142 Sitzungsdateien (≈ 17,8 je Sitzung; Hook seit 01.12.). `REGELN` = 250 Zeichen,
  `[limits]`-Zeile ≈ 100-150 Zeichen. Wirkung angenommen (nicht gemessen, ~3,5 Zeichen/Token): ≈ 100-110 Token je ruhigem Prompt weniger, ≈ 1,7k Token je Sitzung
  direkter Kontext; jede Cross-Session-Nachricht ist ein Prompt und spart dasselbe.
- **Plugin-Version-Bump nötig** (Hook-Hash in `tools/plugin/soll.sh:18-20`) – nicht durchgeführt, Leitung fragt den Nutzer (skill-aendern.md).

## 2 crossSessionInbound – nicht umgesetzt
- Doku: Werte `accept < hold < refuse`, jede Datei; Projekt-/Local-Wert gilt nur, wenn strenger. „A held message reaches Claude only when you approve it or a later
  mode or settings change allows it.“ (cross-session-messaging). Explizites hold verfällt nicht, max. 100, älteste fallen weg.
- Folge: Im Projekt-`settings.json` gälte hold für Leitung UND Unter-Sitzungen – Meldungen der Unter-Sitzungen (SendMessage, Memory „postfach-kanaele“: PR #2 stumm,
  SendMessage stattdessen) bekäme die Leitung erst nach Klick des Nutzers. Das bricht den Orchestrator-Ablauf. Nicht „als eigene Runde verzögert“, sondern gesperrt.
- Stattdessen (Vorschlag für die Leitung, gemeinsame Datei `regeln/git.md` bzw. Skill-Brief-Vorlage): „Meldungen an die Leitung ≤ 2 Zeilen; Inhalt als Datei im Notizordner.“

## 3 Env-Variablen – umgesetzt
- Doku env-vars: `CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION` „Set to `false` to turn off prompt suggestions“; costs: „To turn check-ins off, set
  CLAUDE_CODE_GOAL_CHECKIN_MINUTES to 0“ (Standard 30 min).
- Gesetzt in `.claude/settings.json` `env` (Projekt, gilt für alle Sitzungen dieses Repos). JSON geprüft (`node -e JSON.parse`).
- Wirkung: nicht messbar in dieser Sitzung (wirkt ab der nächsten Sitzung). Vorschlags-Generierung kostet Kontingent, nicht Kontext (angenommen); Goal-Check-ins
  sind eigene Runden im Kontext.

## 4 Laute Ausgaben – nicht umgesetzt
- Doku: `BASH_MAX_OUTPUT_LENGTH` „default: 30000; maximum: 150000“; Verhalten beim Überschreiten nicht dokumentiert gefunden.
- Messung (Transkripte): Bash 8667 Ergebnisse, 299 > 15000 Zeichen (3,4 %), Überhang über 15000 zusammen 1,72 Mio. Zeichen. Nach Befehl:
  `.md` lesen (cat/sed/head) 124× / 804k = 47 %, JSON/Pool 73× / 355k = 21 %, sonst 92× / 514k, git diff/log 6× / 37k, check.sh 4× / 7k.
- Pflichtdateien sind größer als 15000: `regeln/git.md` 33472 B, `regeln/bruecke.md` 32616, `regeln/messen.md` 26239, `regeln/pool.md` 25232, `START_PROMPT.md` 15179
  (`wc -c`). CLAUDE.md: „Die Themendateien `regeln/*.md` werden ganz gelesen.“ Bei 15000 würden genau diese Lesungen gekappt → Nachlesen in Teilen (keine Ersparnis)
  oder überlesene Regeln. Darum nicht gesenkt.
- PreToolUse-Filter: `updatedInput` ist dokumentiert (costs-Beispiel mit jq), aber es gibt keine laute Befehlsklasse, die sich ohne Sinnverlust filtern ließe
  (check.sh nur 4×). Weggelassen; `tools/hooks/git_riegel.js` unberührt.
- Besserer Hebel (Vorschlag): Pflichtdateien mit dem Read-Werkzeug statt `cat` lesen ist nicht kleiner; echte Ersparnis nur durch kürzere Pflichtdateien
  (eigene Etappe, Regel „Kürzen ohne Funktionsverlust“).

## 5 MCP-Server – Rückfrage an die Leitung
- Doku: `disabledMcpjsonServers` gilt nur für Server aus `.mcp.json` – das Repo hat keine (`ls -a`). `disableClaudeAiConnectors` schaltet ALLE claude.ai-Connectors ab
  (zu breit). costs: „MCP tool definitions are deferred by default“ – unbenutzte Server kosten nur Namensliste + Server-Anleitung je Sitzung.
- `session_connectors_status` (diese Sitzung): claude-artifacts (42 Werkzeuge), Claude Docs (Connector, 8), scheduled-tasks (6), Training Shell (desktop, 2).
  computer-use, claude-in-chrome, Claude_Browser, mcp-registry, visualize, terminal sind App-eingebaut (nicht in der Liste, kein Projektschalter gefunden).
- Nutzung (Aufrufe / Sitzungsdateien): Claude_Browser 776/55, Training_Shell 630/13, claude-artifacts 6/1, visualize 5/2, PDF_Tools 7/4, terminal 15/4,
  claude-in-chrome 17/1, Claude Docs 42/1, **computer-use 0, scheduled-tasks 0, mcp-registry 0**.
- Kandidaten: computer-use (0; Anleitung ≈ 2,9k Zeichen + 24 Namen je Sitzung), scheduled-tasks (0), Claude Docs (1 Sitzung), claude-in-chrome (1 Sitzung).
  Schalter: Desktop-App-Einstellungen (computer-use, Chrome) bzw. Connector im +-Menü – Entscheid des Nutzers, nicht abgeschaltet.

Damit offen: Plugin-Bump für den Hook (Nutzer fragen), Brief-Regel „≤ 2 Zeilen“ in regeln/git.md (Leitung), MCP-Abschaltung (Nutzer-Entscheid).
