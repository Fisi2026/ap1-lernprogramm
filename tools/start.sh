#!/usr/bin/env bash
# tools/start.sh - der ganze Chat-Start in EINEM Aufruf (BUILD_LOG 26, Nachtrag 9a, 21.09.2026).
# Ersetzt die drei Pflichtbefehle aus START_PROMPT Abschnitt 1 plus Push-Stand, CI-URTEIL,
# Token-Wache und die "Damit offen"-Zeile. Das Waermen laeuft im HINTERGRUND (Marke
# _to_delete/helfer/waermen.fertig) - der Aufruf bleibt so unter dem 60-s-Deckel.
# Benutzung: bash tools/start.sh --neuer-chat <gmail|web.de>
# ⛔ OHNE --neuer-chat wird die Wache NICHT neu gestartet. Grund (21.09.): ein Probelauf mitten im
#    Chat legte das Kassenbuch neu an - die Zaehlung begann bei 0, die Kontoablesungen waren weg.
#    Ein Chat kann sich selbst nicht erkennen; deshalb muss der Start es AUSDRUECKLICH sagen.
H=_to_delete/helfer; mkdir -p "$H"; rm -f "$H/waermen.fertig"
nohup bash -c "bash tools/suite.sh --waermen > $H/waermen.txt 2>&1; echo rc=\$? > $H/waermen.fertig" >/dev/null 2>&1 &
# 13.10.2026 (BUILD_LOG 153): ci2.sh (gh, ~16 s) laeuft parallel zu umgebung.sh (~18 s) statt danach - gemessen
#   warm 43 s fuer den ganzen Start, davon diese zwei nacheinander. Abgeholt wird im Abschnitt CI.
rm -f "$H/start_ci.fertig"
nohup bash -c "bash ci2.sh > $H/start_ci.txt 2>&1; echo rc=\$? > $H/start_ci.fertig" >/dev/null 2>&1 &
# 07.12.2026: In der Cloud (CLAUDE_CODE_REMOTE oder /root/.ccr) bringen die PC-Pruefungen nichts (node-Version, gh-Login,
#   .tooling, ../Buch, node_modules, Messwerkzeuge) - gemessen 9 Warnzeilen. Dort nur die Lock-Zeile.
if [ -n "$CLAUDE_CODE_REMOTE" ] || [ -d /root/.ccr ]; then CLOUD=1; else CLOUD=0; fi
echo "== UMGEBUNG (nur Warnungen)"
if [ "$CLOUD" = 1 ]; then echo "  Cloud-Sitzung: PC-Pruefungen uebersprungen (bash tools/umgebung.sh ruft sie bei Bedarf)"; bash tools/umgebung.sh 2>&1 | grep -E 'Lock|lock|BLOCK' | head -3
# 09.12.2026 (fisi 1.3.34, Option C): im Worktree fehlen .tooling/node_modules und der Spiegel meist (Worktree-Sitzungen
#   bauen selten; Bericht Plugin-Pruefung 09.12.) - gemessen 4 von 10 Zeilen Rauschen. Dort fallen diese Zeilen weg.
elif [ "$(git rev-parse --git-dir 2>/dev/null)" != "$(git rev-parse --git-common-dir 2>/dev/null)" ]; then
  echo "  Worktree: .tooling/node_modules/Spiegel nicht geprueft (fuer Tests/Bau im Worktree: bash tools/einrichten.sh)"
  bash tools/umgebung.sh 2>&1 | grep -E '⚠️|FEHLT|fehlt|NEIN|Lock|lock|BLOCK|Budget|Byte \(|Zeilen' | grep -vE 'node_modules|\.tooling|Spiegel' | head -12
else bash tools/umgebung.sh 2>&1 | grep -E '⚠️|FEHLT|fehlt|NEIN|Lock|lock|BLOCK|Budget|Byte \(|Zeilen' | head -12; fi
echo "== BAUM";  git status --porcelain; echo "(Ende Baum)"
echo "== LOG";   git log --oneline -3
bash tools/alt_klon_weiche.sh   # Umzug Schritt 6.1 (BUILD_LOG 284): alter Klon -> origin weg
echo "== REMOTE"; bash tools/gitc.sh fetch -q origin 2>&1 | tail -2
# 09.12.2026 (Option C): die Commit-Zeile von origin/main nur, wenn sie nicht schon als LOG-Zeile 1 (HEAD) dasteht.
if [ "$(git rev-parse origin/main 2>/dev/null)" = "$(git rev-parse HEAD)" ]; then echo "origin/main = HEAD"; else git log --oneline -1 origin/main; fi
# 14.10.2026 (BUILD_LOG 176): reiner Rueckstand bei sauberem Baum -> selbst vorspulen. Seit Paket 1 (27.11.2026,
#   BUILD_LOG 316) per `gitc.sh nachziehen`: das zieht main auch nach einem SQUASH-Merge nach (gleicher Baum, andere SHA)
#   und bricht laut ab, wenn Inhalte verschieden sind oder der Baum nicht sauber ist.
git branch -q --set-upstream-to=origin/main main 2>/dev/null || true
bash tools/gitc.sh nachziehen 2>&1 | sed 's/^/[start] /'
python3 tools/ungepusht.py 2>&1 | head -1
# 30.12.2026 (BUILD_LOG 457): der Hauptordner lag 17 Commits zurueck, seine Leseregeln fehlten allen Sitzungen - und nichts warnte.
[ "$CLOUD" = 1 ] || { echo "== HAUPTORDNER"; bash tools/hauptordner.sh 2>&1; }
# 30.12.2026 (BUILD_LOG 458, Nutzer: Luecken immer direkt patchen): offene Alarme und veraltete PC-Programme, rund 3 s.
[ "$CLOUD" = 1 ] || { echo "== LUECKEN UND UPDATES"; node tools/luecken.js 2>&1; }
echo "== CI"
# ⛔ 26.09.2026: hier stand nur `grep -i URTEIL` - ci2.sh bricht ohne gh-Anmeldung mit
#    "ABBRUCH" ab, und der Abschnitt blieb LEER statt zu warnen (frischer PC). Leer heisst jetzt laut.
for _i in $(seq 1 60); do [ -f "$H/start_ci.fertig" ] && break; sleep 0.5; done
if [ -f "$H/start_ci.fertig" ]; then CI="$(grep -iE 'URTEIL|ABBRUCH' "$H/start_ci.txt")"
else CI="⚠️ ci2.sh nach 30 s nicht fertig - Ausgabe folgt in $H/start_ci.txt"; fi
[ -n "$CI" ] && echo "$CI" || echo "⚠️ kein URTEIL - ci2.sh stumm; bash ci2.sh von Hand lesen"
# N51 A6 (12.10.2026, Nutzer-Entscheid BUILD_LOG 147): wache.py STILLGELEGT als Regelweg. Massgeblich sind die
#   [limits]-Zeilen des Plugin-Hooks (fisi >= 1.3.0: Kontext, 5h, 7T - echte Werte statt Schaetzung).
#   wache.py bleibt NOTFALL (Selbsttest haelt 4e11), wenn im Chat keine [limits]-Zeile ankommt.
# 09.12.2026 (Option C): eine Zeile statt drei (derselbe Notfallbefehl steht im Skill fisi-lernapp, Start Nr. 5).
echo "== WACHE: [limits]-Zeilen des Hooks (E077); schon am ersten Prompt keine Zeile -> python3 tools/wache.py start --konto ${2:-<gmail|web.de>}"
[ "$1" = "--neuer-chat" ] && [ -z "$2" ] && echo "Konto fehlt - Nutzer fragen (gmail|web.de); es steuert den Plugin-Abgleich unten"
echo "== PLUGIN (Konto/PC-Wechsel)"; bash tools/plugin/soll.sh "${2:-}" 2>&1 | head -7
echo "== DAMIT OFFEN (letzter BUILD_LOG-Eintrag)"; awk '/^## /{b=""} {b=b $0 "\n"} END{printf "%s", b}' BUILD_LOG.md | sed -n '/Damit offen/,$p' | head -30 | tr '
' ' ' | cut -c1-600; echo " [...] (ganz: BUILD_LOG.md, letzter Eintrag)"
# 07.12.2026 (BUILD_LOG 384): gekuerzt auf 600 Zeichen - gemessen ~2 000 Zeichen je Chatstart, die volle Zeile steht im BUILD_LOG.
# E4 (07.12.2026): Damit offen traegt nur wer=chat; was nur der Nutzer erledigen kann, steht getrennt (aufgaben.json wer=nutzer).
echo "== NUTZER (offen, nur vom Nutzer erledigbar)"; python3 tools/offen.py nutzer 2>&1 | head -5
