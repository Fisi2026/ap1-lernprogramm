#!/usr/bin/env bash
# tools/werkzeug_release.sh [--pruefe|--zustand|--bauen] - die FERTIGEN Installationsdateien als GitHub-Release (Nutzer-Entscheid 27.09.2026).
#   Im Repo stehen nur die Quellen; `fisi-<v>.plugin` (packen.py) und `training-shell.mcpb` (einspielen.sh)
#   sind gebaut und gitignored. Damit man sie auf JEDEM Rechner und im Browser ohne Python/Node bekommt,
#   haengen sie an einem Release "werkzeuge-fisi<v>-shell<v>" (Repo-Seite -> Releases), dazu das
#   Projekt-Dokument (tools/plugin/projekt_einstieg.md).
#   bash tools/werkzeug_release.sh            fehlt das Release: startet den Workflow
#                                             .github/workflows/werkzeuge.yml (baut, bescheinigt, haengt an)
#   bash tools/werkzeug_release.sh --pruefe   nur vergleichen: rc 0 = Release passt, 1 = fehlt/Entwurf/veraltet/unsigniert, 2 = stumm
#   bash tools/werkzeug_release.sh --zustand  dasselbe Urteil fuer den Workflow: rc 0 = anlegen oder fertig (aktion=neu|nichts), sonst Abbruch
#   bash tools/werkzeug_release.sh --bauen    nur bauen nach _to_delete/helfer/werkzeuge (fuer den Workflow)
# 26.11.2026 (BUILD_LOG 292): gebaut wird in GitHub Actions statt auf dem PC – Herkunft per
#   actions/attest-build-provenance, das Sigstore-Buendel haengt als <tag>.sigstore.json am Release
#   (Scorecard „Signed-Releases“). Pruefen: gh attestation verify <datei> --repo Fisi2026/ap1-lernprogramm
# ⛔ Der FINGERABDRUCK (SHA-1 je Skill-Ordner, der index.js und des Projekt-Dokuments) steht in den Release-Notizen.
#    Weicht er bei GLEICHER Version ab, wurde geaendert ohne hochzuzaehlen -> Abbruch statt stillem Ueberschreiben:
#    Version in tools/plugin/fisi/.claude-plugin/plugin.json bzw. tools/training-shell/manifest.json erhoehen.
set -u
cd "$(dirname "$0")/.." || exit 2
MODUS=${1:-}
command -v gh >/dev/null 2>&1 || [ "$MODUS" = --bauen ] || { echo "RELEASE: STUMM (gh fehlt)"; exit 2; }
PV=$(python3 -c "import json;print(json.load(open('tools/plugin/fisi/.claude-plugin/plugin.json'))['version'])" 2>/dev/null)
SV=$(python3 -c "import json;print(json.load(open('tools/training-shell/manifest.json'))['version'])" 2>/dev/null)
[ -n "$PV" ] && [ -n "$SV" ] || { echo "RELEASE: STUMM (Versionen nicht lesbar)"; exit 2; }
# 09.12.2026 (fisi 1.3.34): je Skill der GANZE Ordner (SKILL.md + Nachschlagedateien), gleiche Rechnung wie tools/plugin/soll.sh.
# 10.12.2026: Rechnung nur in tools/plugin/ordnerhash.sh (Git Bash und Linux rechneten verschieden); hooks/ gehoert dazu.
ordnerhash() { bash tools/plugin/ordnerhash.sh "$1"; }
FP="skills=$(for d in tools/plugin/fisi/skills/*/; do printf '%s,' "$(ordnerhash "$d")"; done) hooks=$(ordnerhash tools/plugin/fisi/hooks) index=$(sha1sum tools/training-shell/index.js | cut -c1-8) doku=$(sha1sum tools/plugin/projekt_einstieg.md | cut -c1-8)"
TAG="werkzeuge-fisi$PV-shell$SV"

if [ "$MODUS" != --bauen ]; then
  # EINE Abfrage, EIN Urteil - fuer den PC und fuer werkzeuge.yml (--zustand). Erste Zeile „<Entwurf?> <Zahl der Signaturen>", dann die Notiz.
  LAGE=$(gh release view "$TAG" --json body,isDraft,assets -q '"\(.isDraft) \([.assets[].name|select(endswith(".sigstore.json"))]|length)", .body' 2>&1); DA=$?
  FP_REL=$(printf '%s\n' "$LAGE" | sed -n 's/^FINGERABDRUCK: //p' | tr -d '\r')
  if [ $DA -ne 0 ]; then
    case "$LAGE" in
      *"release not found"*) ZUSTAND=FEHLT ;;
      *) echo "RELEASE: STUMM (gh: $(printf '%s' "$LAGE" | tr '\n' ' ' | cut -c1-120))"; exit 2 ;;
    esac
  else
    case "$LAGE" in
      "true "*) ZUSTAND=ENTWURF ;;
      "false 0"*) ZUSTAND=UNSIGNIERT ;;
      "false "[1-9]*) ZUSTAND=DA ;;
      *) echo "RELEASE: STUMM (Antwort von gh nicht lesbar)"; exit 2 ;;
    esac
  fi
  # ⛔ T6 (30.12.2026): Ein veroeffentlichtes Release wird NIE geaendert. Passt es nicht, hilft nur eine neue Version.
  if [ "$ZUSTAND" = ENTWURF ]; then
    echo "RELEASE: ENTWURF $TAG - ein Lauf brach vor dem Veroeffentlichen ab -> Entwurf auf GitHub (Releases) loeschen, dann neu starten"; exit 1
  fi
  if [ "$ZUSTAND" != FEHLT ] && [ "$FP_REL" != "$FP" ]; then
    echo "RELEASE: VERALTET $TAG - Quellen geaendert ohne Versionssprung (Release: '$FP_REL', Repo: '$FP') -> Version erhoehen"; exit 1
  fi
  if [ "$ZUSTAND" = UNSIGNIERT ]; then
    echo "RELEASE: UNSIGNIERT $TAG - wird nicht nachsigniert, Releases bleiben unveraendert -> Version erhoehen"; exit 1
  fi
  if [ "$ZUSTAND" = DA ]; then
    [ "$MODUS" != --zustand ] || [ -z "${GITHUB_OUTPUT:-}" ] || echo "aktion=nichts" >> "$GITHUB_OUTPUT"
    echo "RELEASE: ok $TAG (signiert)"; exit 0
  fi
  if [ "$MODUS" = --zustand ]; then
    [ -z "${GITHUB_OUTPUT:-}" ] || echo "aktion=neu" >> "$GITHUB_OUTPUT"
    echo "RELEASE: FEHLT $TAG - wird angelegt"; exit 0
  fi
  if [ "$MODUS" = --pruefe ]; then echo "RELEASE: FEHLT $TAG -> bash tools/werkzeug_release.sh"; exit 1; fi
  # ⛔ Das Release zeigt auf main – die Quellen muessen DORT schon liegen (27.09.: das erste Release zeigte auf
  #    einen Commit ohne die neuen Quellen).
  git fetch -q origin main 2>/dev/null
  if [ -n "$(git status --porcelain -- tools/plugin tools/training-shell)" ] || [ -n "$(git log --oneline origin/main..HEAD -- tools/plugin tools/training-shell)" ]; then
    echo "RELEASE: ABBRUCH - tools/plugin oder tools/training-shell nicht committet/gepusht"; exit 1
  fi
  gh workflow run werkzeuge.yml --ref main >/dev/null || { echo "RELEASE: gh workflow run fehlgeschlagen"; exit 2; }
  echo "RELEASE: FEHLT $TAG -> Workflow werkzeuge.yml gestartet (gh run list --workflow werkzeuge.yml)"; exit 0
fi

python3 tools/plugin/packen.py >/dev/null || { echo "RELEASE: packen.py fehlgeschlagen"; exit 2; }
bash tools/training-shell/einspielen.sh --nur-packen >/dev/null 2>&1 || { echo "RELEASE: einspielen.sh --nur-packen fehlgeschlagen"; exit 2; }
W=_to_delete/helfer/werkzeuge; rm -rf "$W"; mkdir -p "$W"
cp "_to_delete/helfer/fisi-$PV.plugin" "$W/fisi-$PV.plugin" || exit 2
cp tools/training-shell/training-shell.mcpb "$W/training-shell-$SV.mcpb" || exit 2
cp tools/plugin/projekt_einstieg.md "$W/projekt_einstieg.md"
cat > "$W/notiz.md" <<NOTIZ
Fertige Installationsdateien zur FISI-Lern-App (gebaut in GitHub Actions aus Commit $(git rev-parse --short HEAD)).

* **fisi-$PV.plugin** – Plugin mit dem Skill fisi-lernapp (Kern + Nachschlagedateien, darin agenten.md) sowie dem Hook limits (Verbrauch). In der Claude-App im Konto installieren (in BEIDEN Konten), alte Konto-Skills gleichen Namens loeschen.
* **training-shell-$SV.mcpb** – Erweiterung Training Shell. In der Claude-Desktop-App MANUELL installieren (Doppelklick oeffnet nur einen Chat), danach App neu starten.
* **projekt_einstieg.md** – Projekt-Dokument fuer das claude.ai-Projekt "Training" (je Konto).
* **$TAG.sigstore.json** – Herkunftsnachweis (SLSA-Provenance, Sigstore) fuer die drei Dateien. Pruefen: gh attestation verify <datei> --repo Fisi2026/ap1-lernprogramm

Quelle: tools/plugin/, tools/training-shell/. Ablauf: tools/skill_nachtraege.md.

FINGERABDRUCK: $FP
NOTIZ
echo "RELEASE: gebaut $TAG in $W"
if [ -n "${GITHUB_OUTPUT:-}" ]; then
  { echo "tag=$TAG"; echo "fp=$FP"; echo "ordner=$W"; echo "titel=Werkzeuge: Plugin fisi $PV, Training Shell $SV"; } >> "$GITHUB_OUTPUT"
fi
