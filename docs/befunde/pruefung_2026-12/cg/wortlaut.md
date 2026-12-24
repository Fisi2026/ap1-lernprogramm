# Wortlaut und Ablauf der Läufe (CG2 bis CG10)

Festgelegt mit CG1 am 24.12.2026, danach nicht mehr ändern. Ein Lauf ist ein frischer Subagent (`general-purpose`, `model: "sonnet"`, in CG10 `"opus"`).

**Vorbereiten:** `bash cg/aufbau.sh <ziel außerhalb des Repos>` (rund 1 Minute), danach stehen `<ziel>/mit` und `<ziel>/ohne`. Für Aufgaben zusätzlich `npm ci` in `neu/`
und je Lauf `CG_ZIEL=<ziel> bash cg/aufgabe.sh bau <nr> <mit|ohne> <kopie>`, danach `bash cg/aufgabe.sh test <nr> <kopie>`.
Der Name der Kopie darf im Auftrag stehen, `cg/`, Lösung, Kernpunkte und Test nicht.

**Frage, beide Arten:**
> Beantworte eine Frage zum Code-Repo in `<kopie>`. Arbeite nur in diesem Ordner, lies nichts außerhalb, ändere nichts, benutze kein Netz und starte keine weiteren Agenten. Antworte auf Deutsch mit höchstens 150 Wörtern und nenne Dateien und Funktionen. Frage: `<frage>`

**Aufgabe, beide Arten:**
> Erledige eine Aufgabe am Code-Repo in `<kopie>`. Arbeite nur in diesem Ordner, lies nichts außerhalb, benutze kein Netz, starte keine weiteren Agenten und committe nichts. Tests laufen mit `npx vitest run <pfad>` in `neu/`, die Typprüfung mit `npx tsc -b --noEmit`. Sage am Ende in höchstens 150 Wörtern, was du geändert hast. Aufgabe: `<auftrag>`

**Nur bei „mit“ zusätzlich ein Satz am Ende:**
> Im Ordner liegt ein Index von CodeGraph; mit `<ziel>/werkzeug/node_modules/.bin/codegraph` stehen dir `explore`, `node`, `callers` und `impact` bereit, `grep` und Lesen bleiben erlaubt.

**Zahlen:** Tokens, Werkzeugaufrufe und Dauer stehen in der Rückmeldung des Subagenten (`subagent_tokens`, `tool_uses`, `duration_ms`). Fehlt eine Zahl: „nicht gemessen“.
**Reihenfolge:** Lauf 1 mit, 1 ohne, 2 ohne, 2 mit, 3 mit, 3 ohne. Höchstens 6 gleichzeitig.
**Opus (CG10):** die fünf Fragen mit `"opus": true` in `fragen.json` (8, 12, 14, 18, 21).
