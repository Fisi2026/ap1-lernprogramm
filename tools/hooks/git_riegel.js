#!/usr/bin/env node
// git_riegel.js – PreToolUse-Hook (Claude Code) fuer Bash, PowerShell und die Training Shell.
// Neu 26.11.2026 (BUILD_LOG 296, Nutzer-Entscheid „Riegel als Hook“): die Regeln „committen nur ueber
// tools/gitc.sh“ und „nie --force“ standen bisher nur als Text in START_PROMPT/Skill. Laut Claude-Code-Doku
// (features-overview) ist eine Anweisung „a request, not a guarantee“ – dieser Hook macht sie deterministisch.
// Eingabe: JSON auf stdin ({tool_name, tool_input:{command}}). Sperre: rc 2 + Grund auf stderr.
// Force-Push auf main sperrt zusaetzlich der Ruleset „main“ auf GitHub (BUILD_LOG 285).
// Paket 1 (27.11.2026, BUILD_LOG 316): main nimmt nur noch PRs an (Ruleset: Pflicht-Checks). Direktes `git push … main`
// sperrt der Hook darum auch – der Weg ist `bash tools/gitc.sh push origin main` (PR-Zweig, gh pr create, Auto-Merge).
// 21.12.2026 (BUILD_LOG 440, Nutzer-Entscheide): Training Shell in einer Worktree-Sitzung gesperrt (V7: sie arbeitet immer im
// Hauptordner; 52 Aufrufe in 2 Sitzungen trotz Regel) · `git -C <…/ap1-postfach> commit` frei (dort gibt es kein check.sh).
// Selbsttest: node tools/hooks/git_riegel.js --probe   (regeln/messen.md: --probe vor dem Einsatz)
"use strict";

/** Genau EIN `-C <Ordner ap1-postfach>` vor `commit`, ohne weitere Git-Optionen: der Commit landet sicher im Postfach-Repo. */
const POSTFACH_COMMIT = /^git(\.exe)?\s+-C\s+(\S*[\\/])?ap1-postfach[\\/]?\s+commit(\s|$)/;

// Liefert den Sperrgrund oder "" (frei).
/** @param {unknown} befehl @param {string} [werkzeug] @param {string} [ordner] @returns {string} */
function pruefe(befehl, werkzeug = "", ordner = "") {
  if (werkzeug === "mcp__Training_Shell__run" && /[\\/]\.claude[\\/]worktrees[\\/]/.test(ordner))
    return "Training Shell ist in einer Worktree-Sitzung gesperrt (V7: sie arbeitet im Hauptordner, nicht hier) – das eigene Bash nehmen.";
  if (typeof befehl !== "string" || !befehl.trim()) return "";
  // Heredoc-Inhalte (cat > datei <<'EOF' … EOF) und Zeichenketten in Anfuehrungszeichen (Commit-Texte, echo)
  // nicht als Befehl lesen. Fehlalarm 26.11. ohne die Heredoc-Regel: eine Commit-NACHRICHT wurde gesperrt.
  const ohneText = befehl
    .replace(/<<-?\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\1[^\n]*\n[\s\S]*?\n[ \t]*\2[ \t]*(?=\n|$)/g, "<<HEREDOC")
    .replace(/'[^']*'/g, "''").replace(/"(?:\\.|[^"\\])*"/g, '""');
  // Einzelbefehle an ; && || | und Zeilenumbruch trennen.
  for (const teil of ohneText.split(/;|&&|\|\||\||\n/)) {
    const t = teil.trim();
    // git [-C pfad] [-c k=v]… commit  (nicht commit-tree, nicht gitc.sh)
    if (/(^|[\s(])git(\.exe)?(\s+-[Cc]\s+\S+)*\s+commit(\s|$)/.test(t) && !POSTFACH_COMMIT.test(t))
      return "git commit direkt ist gesperrt – committen nur ueber `bash tools/gitc.sh commit -F <datei>` (Stempel nach gruenem check.sh).";
    // Force-Push in jeder Form, auch ueber gitc.sh
    if (/(^|[\s(])(git(\.exe)?(\s+-[Cc]\s+\S+)*|bash\s+\S*gitc\.sh|\S*gitc\.sh)\s+push\b/.test(t)) {
      if (/\s(--force(-with-lease|-if-includes)?(=\S*)?|-[a-zA-Z]*f[a-zA-Z]*)(\s|$)/.test(t) || /\s\+\S+/.test(t))
        return "Force-Push ist gesperrt (Nutzer-Entscheid: nie --force; Ruleset main sperrt ihn auch auf GitHub).";
      if (/^(git(\.exe)?)(\s+-[Cc]\s+\S+)*\s+push\b/.test(t) && /\s(\S*:)?(refs\/heads\/)?main(\s|$)/.test(t))
        return "Push auf main direkt ist gesperrt (Ruleset verlangt PR + Checks) – Weg: `bash tools/gitc.sh push origin main` (PR, Auto-Merge Squash).";
    }
  }
  return "";
}

function probe() {
  const faelle = [
    ["bash tools/gitc.sh commit -F _to_delete/helfer/m.txt", ""],
    ["git commit -m 'x'", "commit"],
    ["cd /x && git -C neu commit -am fix", "commit"],
    ["git commit-tree abc", ""],
    ["echo 'git commit -m x' > notiz.txt", ""],
    ["git log --oneline -3; git status", ""],
    ["bash tools/gitc.sh push origin main", ""],
    ["git push origin main", "PR"],
    ["git push origin HEAD:main", "PR"],
    ["git push origin HEAD:refs/heads/main", "PR"],
    ["git -C neu push origin main", "PR"],
    ["git push origin HEAD:refs/heads/pr/2026-11-27-abc1234", ""],
    ["git push -u origin claude/sitzung-x", ""],
    ["git push origin feature/main", ""],
    ["git push origin main-alt", ""],
    ["bash tools/gitc.sh nachziehen", ""],
    ["git push --force origin main", "Force"],
    ["git push -f origin main", "Force"],
    ["bash tools/gitc.sh push --force-with-lease origin main", "Force"],
    ["git push origin +main", "Force"],
    ["git push origin --delete probe/x", ""],
    ["git push -u origin feature", ""],
    ["", ""],
    ["cat > m.txt <<'EOF'\nsperrt git commit an gitc.sh vorbei\nEOF\ngit status", ""],
    ["cat > m.txt <<EOF\ngit push --force\nEOF", ""],
    ["cat > m.txt <<'EOF'\nText\nEOF\ngit commit -F m.txt", "commit"],
  ];
  const WT = "C:\\x\\Training\\.claude\\worktrees\\a1", TS = "mcp__Training_Shell__run";
  /** @type {Array<[string, string, string?, string?]>} */
  const mitOrt = [
    ["git status", "Training Shell", TS, WT],
    ["git status", "Training Shell", TS, "/c/x/Training/.claude/worktrees/a1/neu"],
    ["git status", "", TS, "C:\\x\\Training"],
    ["git status", "", "Bash", WT],
    ["git commit -m x", "commit", "Bash", WT],
    ["git -C ../ap1-postfach commit -F m.txt", ""],
    ["cd /x && git -C C:/x/ap1-postfach/ commit -m 'y'", ""],
    ["git -C ap1-postfach commit -m x; git commit -m y", "commit"],
    ["git -C ap1-postfach -C ../Training commit -m x", "commit"],
    ["git -C ap1-postfach/../Training commit -m x", "commit"],
    ["git -C mein-ap1-postfach commit -m x", "commit"],
    ["git -C ap1-postfach push --force", "Force"],
  ];
  let fehler = 0;
  const alle = [...faelle, ...mitOrt];
  for (const [cmd, soll, werkzeug, ordner] of alle) {
    const ist = pruefe(cmd, werkzeug, ordner);
    const gut = soll === "" ? ist === "" : ist.includes(soll);
    if (!gut) { fehler++; console.log(`[git_riegel] FALSCH: ${JSON.stringify(cmd)} -> ${ist || "frei"} (soll ${soll || "frei"})`); }
  }
  const rot = alle.filter(f => f[1]).length;
  console.log(`[git_riegel] ${alle.length - fehler}/${alle.length} Faelle richtig (${rot} gesperrt erwartet)`);
  process.exit(fehler ? 1 : 0);
}

if (process.argv.includes("--probe")) probe();
else {
  let roh = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", d => { roh += d; });
  process.stdin.on("end", () => {
    let ein;
    try { ein = JSON.parse(roh); } catch { process.exit(0); } // kein JSON: nicht sperren
    const grund = pruefe(ein && ein.tool_input && ein.tool_input.command, String(ein?.tool_name ?? ""), String(ein?.cwd ?? ""));
    if (grund) { process.stderr.write(`[git_riegel] ${grund}\n`); process.exit(2); }
    process.exit(0);
  });
}
