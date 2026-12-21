# Prompt-Audit der Claude-Code-Konfiguration (A157, 21.12.2026)

Auftrag: `/doctor prompt-audit`. Der Bericht unten ist der Stand vor jeder Änderung.

**Nutzer-Entscheid 21.12.2026 („Ja, alle acht“):** F1–F7 und F9 umgesetzt (BUILD_LOG 441). F8, F10 und F11 bleiben wie sie sind. P1–P3 kommen mit der nächsten Plugin-Version (A173).

## Annahmen und Grenzen

- **Umfang:** `CLAUDE.md`, `.claude/rules/*.md` (5), `.claude/agents/*.md` (4), die Memory-Regeln des Projekts, dazu nur als Bericht die Skills der Plugins im Konto web.de. Wurzel: der Worktree der Leitung; `CLAUDE.md` im Hauptordner ist byte-gleich.
- **Nicht vorhanden:** weitere `CLAUDE.md`/`AGENTS.md`, `CLAUDE.local.md`, Projekt-Skills, Commands, Output-Styles, Dateien unter `~/.claude`, Managed Policy, `@`-Importe.
- **Zielmodell:** Claude Opus 5.6 (`claude-opus-5-6`). Agenten nach ihrem eigenen Modell: `Explore`/`recherche` Haiku, `entwurf` Sonnet, `pruefer` Opus.
- **Ohne Git-Historie:** `.git` ist im Worktree eine Datei, die Anleitung verbietet dann `blame`. Im Hauptordner gäbe es Historie. Alter ist deshalb nur aus Datumsangaben im Text belegt.
- **Abweichung von der Anleitung:** ein `python3`-Einzeiler las `START_PROMPT.md` und `BUILD_LOG.md` (nur lesend); die Anleitung erlaubt keine Laufzeit.
- **Nicht oder nur teilweise gelesen:** die Nachschlagedateien der fremden Plugins; `prompt-engineer`, `create-cowork-plugin` und `cowork-plugin-customizer` nur in Ausschnitten und per Mustersuche; sehr lange Zeilen der übrigen fremden Skills gekürzt; die mit der App gelieferten `anthropic-skills:*` gar nicht.
- **Memory:** Die zwei Funde dort stehen ohne Wortlaut hier, weil dieses Repo öffentlich ist; Wortlaut und Diff gingen an den Nutzer im Chat.
- .env files, credential files, private keys, and a coding agent's settings and MCP files are outside this audit, so a prompt or model ID kept in one may not have been checked.

## Kurzfassung

Am meisten wiegen drei Stellen: Die Regel zur Brücke nennt eine Grenze, die seit Shell 1.2.0 nicht mehr gilt (F1). Für die Arbeit an `neu/` sagen zwei Dateien Verschiedenes, der Unterschied sind rund 90 KB Pflichtlektüre (F9). Der fisi-Skill verlangt für das Werkzeug-Release die Training Shell, die der eigene Hook in jeder Worktree-Leitung sperrt (P1).

Gruppe 1 (veraltete Prompt-Texte): 2 · Gruppe 2 (Konfigurationsdateien): 8 · Gruppe 3 (Werkzeugbeschreibungen): nicht zutreffend · Gruppe 4: 1 (nur Agentenliste). Dazu 9 Funde in Plugins, nur Bericht.

This audit did not run your code or prompts, so it has not measured what any change does on your project. Test each change before you rely on it.

## Funde mit Änderungsvorschlag

| Nr | Stelle | Beleg im Text | Muster | Warum überholt (gemessen) | Sicherheit | Aktion |
|---|---|---|---|---|---|---|
| F1 | `.claude/rules/bruecke.md:9` | „60-s- und 8190-Zeichen-Deckel der Training Shell“ | Volatile specifics | `regeln/bruecke.md:33`: seit Shell 1.2.0 geht der Befehl als Datei an bash; es gilt nur noch `#ENDE` über 4000 Zeichen | hoch | rewrite |
| F2 | `.claude/agents/entwurf.md:7` | „oder /tmp“ | Volatile specifics | Der Agent hat `Write`, keine Shell; auf Windows legt `Write` `/tmp/…` auf dem aktuellen Laufwerk ab, nicht im Temp-Ordner von Git Bash (Angabe der Claude-Code-Umgebung, nicht nachgestellt) | mittel | rewrite |
| F3 | Memory, Kontext-Fenster | Bedingung „Plugin < 1.3.28“ | Model-version workarounds (Versions-Umgehung) | geladen sind 1.3.39 (web.de) und 1.3.38 (gmail), gelesen aus beiden `plugin.json`; die Bedingung trifft nie mehr zu | hoch | rewrite |
| F4 | `CLAUDE.md:46-47` | „wieder auf dem Desktop … hebt … vom 06.12. auf“ | History narratives, Migration-relative phrasing | Die Geschichte der Regel lädt in jeder Sitzung; die geltende Regel steht in `regeln/git.md:65` in einem Satz | mittel | rewrite |
| F5 | `CLAUDE.md:43-45` | „IMMER (auch)“ neben „der einzige Kanal; PR 1/2 sind geschlossen“ | History narratives | „auch“ und „einziger“ stehen gegeneinander; geschlossene Kanäle muss niemand kennen. Regel: `regeln/git.md:110` | mittel | rewrite |
| F6 | `CLAUDE.md:19-20` | „Ist eine davon schon … geteilt (…, A156)“ | Migration-relative phrasing | Die Teilung ist fertig (BUILD_LOG 438); `regeln/belege/` hat genau diese vier | mittel | rewrite |
| F7 | Memory, zwei Postfach-Notizen + Index | erloschene Freigabe, aufgehobene Cloud-Anweisung | History narratives | beschreibt Kanäle und Anweisungen, die nicht mehr gelten; die geltende Regel bleibt stehen | mittel | rewrite |
| F8 | `.claude/agents/entwurf.md:8` | „höchstens 10 Zeilen“ | Output-shaping choreography | feste Zeilenzahl statt Zweck. Gegenargument: der Deckel schützt den Hauptkontext und steht gleich in `agenten.md:81-82` | mittel | rewrite |

## Funde zur Entscheidung (kein Diff)

| Nr | Stelle | Muster | Sachverhalt | Sicherheit |
|---|---|---|---|---|
| F9 | `.claude/rules/neu.md:7` gegen `CLAUDE.md:16` und `EINSTIEG.md:5` | Widerspruch | Die Regel verlangt vor jeder Arbeit an `neu/` `SCHIENE_NEU.md` (9 333 B) und `PLAN_NEUBAU.md` (81 622 B); die anderen sagen, `EINSTIEG.md` (6 577 B) reicht. Fast alle Etappen im Plan sind als erledigt markiert. Für das Bauen gelten daraus Abschnitt 4 (1 382 B) und die Arbeitsanleitung N25 (8 705 B), auf die auch `START_PROMPT.md:75` zeigt. Kein Diff, weil es eine Lesepflicht lockert. Enger gefasst: `SCHIENE_NEU.md`, letzter BUILD_LOG-Eintrag und aus dem Plan nur diese zwei Abschnitte. Mitziehen: `START_PROMPT.md:163`, SKILL.md:58 | hoch |
| F10 | `CLAUDE.md:38` | Approval rules scoped to a category | „Entscheidungen mit mehreren sinnvollen Wegen: erst fragen“ trifft auch umkehrbare Kleinigkeiten; Opus 5.6 kann vorsichtiger sein als nötig. Die Regel ist ein Nutzer-Entscheid (`START_PROMPT.md:96-106`), daher nur Hinweis. Enger gefasst: fragen, wenn die Wahl Umfang, Inhalt für Lerner, Kosten oder etwas Unumkehrbares betrifft | niedrig |
| F11 | `.claude/agents/recherche.md:3`, `Explore.md:3` | Redundant specialist sub-agents | Beide nennen „Fundstellensuche im Repo“, beide Haiku/medium; der echte Unterschied ist das Web. Trennschärfer: `recherche` nur für Web und Doku-Abgleich | niedrig |

## Plugins (nur Bericht)

| Nr | Stelle | Sachverhalt | Sicherheit |
|---|---|---|---|
| P1 | fisi `skill-aendern.md:9` (ebenso `regeln/git.md:59`) | „`werkzeug_release.sh` (über die Training Shell)“. `git_riegel.js:21-22` sperrt sie in Worktree-Sitzungen, und Leitungen starten „IMMER use_worktree: true“ (`uebergabe.md:20`). Nach dem Text kann eine Leitung kein Werkzeug-Release starten | hoch |
| P2 | fisi `SKILL.md:41`, `plugin-abgleich.md:4,14` | „Die Skill-Liste enthält nur `fisi:`-Skills“ – die Liste dieser Sitzung enthält Dutzende andere. Gemeint ist: kein `fisi-…` ohne Präfix | hoch |
| P3 | fisi `SKILL.md:44` | „hängt jeder Nachricht `[limits]` an“; `hooks/limits.ts:4-5`: nur der ersten, danach bei Bewegung | hoch |
| P4 | fisi `SKILL.md:103-108` | Pflicht, „jeden abtrennbaren Teil SOFORT“ als Sitzung zu starten (Standing delegation mandate). BUILD_LOG 416–440: von 25 Einträgen 13 „nicht geteilt“, 10 geteilt, 1 gemischt, 1 ohne Angabe. Nutzer-Entscheid 01.12.2026; Vorschlag wäre „teilen, wenn die Teile groß genug sind und keine Datei teilen“ | mittel |
| P5 | fisi `agenten.md:81`, `uebergabe.md:31-41` | `/tmp/agent_…` wie F2; die Überschrift „Modell je Etappe“ ist durch den Absatz zur PC-Sicherung von ihrer Tabelle getrennt | mittel |
| P6 | `prompt-engineer` (:268, :297, :471, :1041, :1281) | „Think step by step“, erzwungenes JSON im Prompt, sichtbare „Thought:“-Schritte, `temperature 0–0.3`. Bei Opus 5.6 ergibt `temperature` einen 400-Fehler; ausgeschriebenes Denken kann abgelehnt werden | hoch |
| P7 | `codex-grade-coding` (:3, :9, :13) | laut eigenem Text für „weaker models“; die Beschreibung greift bei jeder Programmieraufgabe | mittel |
| P8 | `deep-research-team` (:126, :187-194, :210-220) | feste Agentenkette mit 4 bis 13 Agenten, Großbuchstaben-Regeln; doppelt zu `anthropic-skills:deep-research` und `recherche` | mittel |
| P9 | `code-reviewer` (:43, :68), `impeccable` (:12-14) | Checklisten allgemeinen Wissens und feste Obergrenzen, doppelt zu `/code-review` und `pruefer`; „Go all out“-Verstärker | niedrig |

## Außerhalb des Umfangs aufgefallen

Die 8190-Grenze steht als geltend auch in `EINSTIEG.md` Abschnitt 4 (erzeugt aus `tools/einstieg.py`) und in `START_PROMPT.md:73`. Wer F1 übernimmt, zieht sie mit.

## Vorgeschlagener Diff

Je Fund ein Block, einzeln übernehmbar. F4, F5 und F6 ändern getrennte Zeilen in `CLAUDE.md`, F2 und F8 getrennte Zeilen in `entwurf.md`. F3 und F7 (Memory) stehen nicht hier.

**F1**

```diff
--- a/.claude/rules/bruecke.md
+++ b/.claude/rules/bruecke.md
@@ -6,5 +6,5 @@ paths:
   - "tools/postfach.sh"
 ---
 # Skripte, die Projektdateien schreiben; Brücke; Rechner- oder Kontowechsel
-Pflicht vorher: `regeln/bruecke.md` GANZ lesen (CRLF, 60-s- und 8190-Zeichen-Deckel der Training Shell);
+Pflicht vorher: `regeln/bruecke.md` GANZ lesen (CRLF; Training Shell: 60 s je Aufruf, Befehle über 4000 Zeichen mit Schlusszeile `#ENDE`);
 `regeln/belege/bruecke.md` nur, wenn eine Regel geändert oder angezweifelt wird.
```

**F2**

```diff
--- a/.claude/agents/entwurf.md
+++ b/.claude/agents/entwurf.md
@@ -4,5 +4,5 @@ description: Code- oder Textentwurf mit Kontextbedarf auf einer Kopie (z. B. nac
 model: sonnet
 tools: Read, Grep, Glob, Write, Edit
 ---
-Du schreibst Entwürfe NUR unter dem Pfad, den der Auftrag nennt (Kopie, z. B. `_to_delete/helfer/entwurf_<thema>/` oder /tmp) –
+Du schreibst Entwürfe NUR unter dem Pfad, den der Auftrag nennt (Kopie, z. B. `_to_delete/helfer/entwurf_<thema>/`) –
 NIE in Projektdateien. Kein git, keine Shell, keine weiteren Agenten. Gib zurück: Pfad der Ergebnisse, was offen ist, höchstens 10 Zeilen.
```

**F4**

```diff
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -43,5 +43,5 @@ Feste Projekt-Agenten in `.claude/agents/` (Modell und Werkzeuge stehen dort): `
 - Übergaben gehen IMMER (auch) ins Postfach `Fisi2026/ap1-postfach`, **Issue #3 „an nächste Leitung“ – egal, welches Konto weiterarbeitet**
   (`gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei>`; Nutzer-Entscheid 21.12.2026, `regeln/git.md`). Der Start zeigt die letzte Übergabe
   ganz oben. Es ist der einzige Kanal; PR 1/2 sind geschlossen (Nutzer-Entscheid 21.12.2026, BUILD_LOG 439).
-- Seit 07.12.2026 laufen Leit- und Unter-Sitzungen wieder auf dem Desktop (Nutzer: „arbeite auf dem desktop“, hebt „mache ab jetzt alles in der cloud“ vom
-  06.12. auf): `target: "local"`; Cloud-Sitzungen nur auf ausdrücklichen Zuruf. Eine Cloud-Sitzung kann sich nicht auf den PC umhängen – neu starten.
+- Leit- und Unter-Sitzungen laufen auf dem Desktop (`target: "local"`), Cloud-Sitzungen nur auf ausdrücklichen Zuruf (Nutzer-Entscheid 07.12.2026,
+  `regeln/git.md`). Eine Cloud-Sitzung kann sich nicht auf den PC umhängen – neu starten.
```

**F5**

```diff
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -40,8 +40,8 @@ Feste Projekt-Agenten in `.claude/agents/` (Modell und Werkzeuge stehen dort): `
 - Lese-Schritte, die nicht voneinander abhängen (Read, Grep, `git log`, `wc`), in EINEM Schritt abschicken – jeder einzelne Schritt liest den ganzen Kontext neu.
 - Nach einer Änderung an der Live-Seite selbst im eingebauten Browser prüfen (`regeln/git.md`, 26.11.2026).
 - Am Ende einer Runde: `BUILD_LOG.md`-Eintrag mit Schlusszeile „Damit offen: …“.
-- Übergaben gehen IMMER (auch) ins Postfach `Fisi2026/ap1-postfach`, **Issue #3 „an nächste Leitung“ – egal, welches Konto weiterarbeitet**
-  (`gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei>`; Nutzer-Entscheid 21.12.2026, `regeln/git.md`). Der Start zeigt die letzte Übergabe
-  ganz oben. Es ist der einzige Kanal; PR 1/2 sind geschlossen (Nutzer-Entscheid 21.12.2026, BUILD_LOG 439).
+- Jede Übergabe geht als Kommentar in **Issue #3 „an nächste Leitung“** von `Fisi2026/ap1-postfach`, egal welches Konto weiterarbeitet
+  (`gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei>`; Nutzer-Entscheid 21.12.2026, `regeln/git.md`). Das ist der einzige Kanal;
+  der Start zeigt die letzte Übergabe ganz oben.
 - Seit 07.12.2026 laufen Leit- und Unter-Sitzungen wieder auf dem Desktop (Nutzer: „arbeite auf dem desktop“, hebt „mache ab jetzt alles in der cloud“ vom
   06.12. auf): `target: "local"`; Cloud-Sitzungen nur auf ausdrücklichen Zuruf. Eine Cloud-Sitzung kann sich nicht auf den PC umhängen – neu starten.
```

**F6**

```diff
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -16,8 +16,8 @@ ausgeliefert als `v2/` über Cloudflare; der Fragenpool liegt in `pool/`.
 3. Nur lesen, was der nächste Griff braucht: Werkzeug/Neubau → `EINSTIEG.md`; sonst `START_PROMPT.md` (Kern).
 
 ## Was wann gelesen wird
-Die Pflichttabelle steht in `START_PROMPT.md` Abschnitt 6. Die Themendateien `regeln/*.md` werden ganz gelesen. Ist eine davon schon in Regelkern + Belege geteilt (`git`, `messen`, `pool`, `bruecke`, A156),
-steht die Herleitung in `regeln/belege/<thema>.md` – nur lesen, wenn eine Regel geändert, angezweifelt oder im Einzelfall ausgelegt wird.
+Die Pflichttabelle steht in `START_PROMPT.md` Abschnitt 6. Die Themendateien `regeln/*.md` werden ganz gelesen. Die Herleitung zu `git`, `messen`, `pool`
+und `bruecke` steht in `regeln/belege/<thema>.md` – nur lesen, wenn eine Regel geändert, angezweifelt oder im Einzelfall ausgelegt wird.
 Beim Arbeiten an passenden Pfaden erinnern die pfadbezogenen Regeln in `.claude/rules/` daran.
 
 ## Riegel (deterministisch, nicht verhandelbar)
```

**F8**

```diff
--- a/.claude/agents/entwurf.md
+++ b/.claude/agents/entwurf.md
@@ -5,4 +5,4 @@ model: sonnet
 tools: Read, Grep, Glob, Write, Edit
 ---
 Du schreibst Entwürfe NUR unter dem Pfad, den der Auftrag nennt (Kopie, z. B. `_to_delete/helfer/entwurf_<thema>/` oder /tmp) –
-NIE in Projektdateien. Kein git, keine Shell, keine weiteren Agenten. Gib zurück: Pfad der Ergebnisse, was offen ist, höchstens 10 Zeilen.
+NIE in Projektdateien. Kein git, keine Shell, keine weiteren Agenten. Gib nur den Pfad der Ergebnisse und die offenen Punkte zurück; der Entwurf selbst bleibt in der Datei.
```

## Prüfen nach der Übernahme

- F1, F2, F4–F6: Kein Skript in `check.sh` oder `tools/` liest `CLAUDE.md`, `.claude/rules` oder `.claude/agents` ein (nur ein Kommentar in `tools/offen.py:8`).
- F8, F9, P4 ändern Verhalten: vorher und nachher an echten Aufgaben vergleichen (Probe-Sammlung A171).
