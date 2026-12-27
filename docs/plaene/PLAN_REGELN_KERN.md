# PLAN – Regeldateien in Regelkern + Belege teilen (A156)

Stand 21.12.2026, BUILD_LOG 433. **Nur Plan – Umsetzung im nächsten Chat** (Nutzer 21.12.: „gut prüfen … vorsichtig sein, da ich die
Regeln nicht verlieren will. Plane das, aber mache es erst im nächsten Chat“). Modell: Opus (Entscheid- und Abgleich-Etappe).

## 1. Befund (gemessen 21.12.2026, `wc -c`)

| Datei | Zeichen | wann ganz gelesen | `►►`-Regelzeilen |
|---|---|---|---|
| `regeln/git.md` | 35.480 | jeder Commit/Push (`.claude/rules/git.md`) | 4.322 (12 %) |
| `regeln/bruecke.md` | 31.759 | Brücke, Rechnerwechsel, Skripte, die Projektdateien schreiben | 2.407 (7 %) |
| `regeln/messen.md` | 25.091 | jede Prüfung, jedes Messwerkzeug, jede Kennzahl, jede Pool-Arbeit | 1.798 (7 %) |
| `regeln/pool.md` | 25.117 | jede Pool-, Frage-, Verweis-, Lehrtext-Arbeit | 1.329 (5 %) |
| `START_PROMPT.md` | 15.179 | Pool-Arbeit (Kern) | – |
| Skill `fisi-lernapp` SKILL.md | 13.007 | jede Leit-Sitzung | – |

Pool-Sitzung ≈ 65.000 Zeichen Pflichtlesen (START_PROMPT + pool + messen), Commit-Sitzung zusätzlich 35.000 (git). Bei ~3,5 Zeichen/Token
(Annahme aus `docs/befunde/kontext_sparen_2026-12.md`) ≈ 19k bzw. 10k Token, die bis zum Sitzungsende im Kontext bleiben.
Die `►►`-Zählung ist eine Untergrenze: ältere Blöcke tragen Regeln als `# ⚠️ **…**`-Zeilen ohne `►►`.
Beispiel für Ballast: Block „06.12.2026 – alles in der Cloud“ in `regeln/git.md` ist seit 07.12. aufgehoben und wird trotzdem jedes Mal gelesen.
Das Postfach war kein Kostentreiber: Start-Hook 1.605 Zeichen vor BUILD_LOG 432, danach 3.240 (mit der letzten Übergabe).

## 2. Was Anthropic empfiehlt (gelesen 21.12.2026)

- Claude Code Doku „Memory“ (https://code.claude.com/docs/en/memory): CLAUDE.md und Regeln sind Kontext, keine erzwungene Konfiguration;
  je knapper und konkreter, desto verlässlicher befolgt; Ziel unter 200 Zeilen je CLAUDE.md. Imports ordnen nur, sie sparen keinen Kontext
  (importierte Dateien laden mit). `.claude/rules/` mit Pfadbindung lädt nur, wenn passende Dateien angefasst werden.
- Engineering-Blog „Effective context engineering for AI agents“ (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents):
  Kontext ist ein endliches Aufmerksamkeitsbudget, mit wachsender Länge sinkt die Trefferquote („context rot“); Ziel ist die kleinste Menge
  Information, die das gewünschte Verhalten vollständig beschreibt; Details „just in time“ nachladen statt vorab.
- Folgerung für dieses Repo: Ganz-Lesen ist richtig für die REGEL (sie muss vollständig im Kontext sein), aber nicht für Herleitung,
  Beleg und Geschichte – die braucht nur, wer eine Regel ändern oder anzweifeln will.

## 3. Zielbild

Je Themendatei zwei Dateien:
- `regeln/<thema>.md` – **Regelkern**, ganz gelesen: jede gültige Regel als knapper Satz, mit Datum und Verweis `(Beleg: B-<thema>-<nr>)`.
- `regeln/belege/<thema>.md` – **Belege**, nur bei Bedarf gelesen: die bisherigen Blöcke **wörtlich und vollständig** (Verschieben mit
  `tools/rotiere.py`, Gegenprobe 0 – wie bei N49 W1), jeder Block mit Anker `B-<thema>-<nr>`.
Aufgehobene Regeln stehen nicht im Kern, sondern nur als Beleg mit Vermerk „aufgehoben am …, durch …“.
`CLAUDE.md` Z. 19 und `.claude/rules/*.md` sagen danach: „Regelkern ganz lesen; Belege nur, wenn eine Regel geändert oder angezweifelt wird.“

## 4. Sicherungen gegen Regelverlust (Nutzer: „nicht verlieren“)

1. **Nichts wird gelöscht:** Belege-Datei = bisherige Datei wörtlich (`rotiere.py`, Gegenprobe 0 = jede Zeile wiedergefunden).
2. **Jede Regel hat einen Kernsatz:** Werkzeug `tools/regelkern.py --pruefe` (neu, mit `--probe`) – jeder Beleg-Block trägt entweder einen
   Kern-Verweis `B-…` oder den Vermerk „aufgehoben“; rot, wenn ein Block ohne beides ist oder ein Kern-Verweis ins Leere zeigt. In `check.sh` aufnehmen.
3. **Abgleich Zeile für Zeile** (Projektregel „Kürzen ohne Funktionsverlust“, `skill-aendern.md`): Tabelle alter Block → Kernsatz, als Datei
   unter `_to_delete/helfer/regelkern/abgleich_<thema>.md`.
4. **Frischer Gegenprüfer:** Subagent `pruefer` (Opus) bekommt alte Datei + Kern und sucht Regeln, die im Kern fehlen oder verfälscht sind.
5. **Nutzer sieht vorher:** je Datei den Kern als Entwurf (AskUserQuestion: übernehmen / ändern), bevor die Verweise umgestellt werden.
6. **In Etappen:** zuerst `regeln/git.md` (am häufigsten gelesen), messen, dann die nächste. Jede Datei ein eigener Commit.

## 5. Ablauf im nächsten Chat

1. Skill laden, `start.sh`, diesen Plan und `docs/befunde/kontext_sparen_2026-12.md` lesen.
2. `tools/regelkern.py` mit `--probe` bauen (≥ 5 Fälle, einer rot: Block ohne Verweis).
3. `regeln/git.md`: Belege-Datei per `rotiere.py`, Kern entwerfen, Abgleich, `pruefer`, Nutzer-Entscheid, Verweise umstellen, `check.sh`, Commit.
4. Messen: Zeichen vorher/nachher; Wächter grün.
5. Mit Nutzer-OK dieselbe Runde für `messen.md`, `pool.md`, `bruecke.md` – je eigener Commit.
6. Skill-Text (`fisi-lernapp`, Tabelle „Was lesen“) folgt mit der nächsten Plugin-Version (zusammen mit A155; Bump vorher erfragen).
7. **Am PC (Nutzer-Entscheid 21.12.2026: „auch noch planen am PC doctor zu machen“):** in einer Claude-Code-Sitzung im Training-Repo
   `/doctor prompt-audit` laufen lassen (Anthropic Doku „Memory“, Abschnitt „Audit your instruction files“: findet veraltete Anweisungen,
   Verweise auf fehlende Dateien, Widersprüche). Erwarteter Fund: Skill `uebergabe.md` Schritt 6 (PR 1/2) gegen Issue #3. Ergebnis als Datei
   unter `docs/befunde/`, Funde je mit Nutzer-Entscheid. Zuerst nach `regeln/git.md`, danach je geteilter Datei erneut.

**Stand 21.12.2026 (BUILD_LOG 434):** Schritte 1–4 für `regeln/git.md` erledigt – 36.539 → 14.983 Zeichen (330 → 120 Zeilen), Gegenprobe 0,
Wächter 4e21 grün (27 Belege, 1 aufgehoben), Gegenprüfer 8 Funde eingearbeitet, Nutzer-Entscheid „Übernehmen“. Abgleich mit Best practices / Memory /
Context Engineering in BUILD_LOG 434. Schritt 5 erledigt mit A156 (BUILD_LOG 438), Schritt 7 mit A157
(BUILD_LOG 441). Offen: Schritt 6 (Skill-Text) mit A173, bei der nächsten Plugin-Version.

## 6. Offen / nicht gemessen

- Echte Token-Zahl je Sitzung (nur am PC aus den Transkripten messbar, Muster in `kontext_sparen_2026-12.md`).
- Ersparnis angenommen 60–80 % der vier Dateien, erst nach Schritt 3 gemessen.
