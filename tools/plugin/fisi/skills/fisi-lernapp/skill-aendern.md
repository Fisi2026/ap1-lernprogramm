# Skill ändern (Nachschlagedatei zu fisi-lernapp)

Gilt für alle Dateien des Plugins `fisi` (Skill-Ordner mit `SKILL.md` und Nachschlagedateien, Hook). Nie im Konto von Hand ändern.

```
- [ ] tools/plugin/fisi/skills/<skill>/*.md ändern (Belege nach regeln/*.md, nicht in den Skill); Nachschlagedateien nur eine Ebene tief, im Kern verlinkt
- [ ] Version in tools/plugin/fisi/.claude-plugin/plugin.json erhöhen
- [ ] python3 tools/plugin/packen.py; bash check.sh doku; Commit, Push
- [ ] bash tools/werkzeug_release.sh (über die Training Shell), danach --pruefe = „ok … (signiert)“
- [ ] .plugin per SendUserFile an den Nutzer; er installiert sie in beiden Konten
- [ ] Hash gegen die Startausgabe (plugin-abgleich.md); tools/plugin/installiert.txt nachziehen
```

Kürzen oder Verschieben nur ohne Funktionsverlust: Abgleich alt→neu Zeile für Zeile + Subagent `pruefer`, ohne Beleg kein Commit.
