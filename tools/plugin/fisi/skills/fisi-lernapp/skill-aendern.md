# Skill ändern (Nachschlagedatei zu fisi-lernapp)

Gilt für alle Dateien des Plugins `fisi` (Skill-Ordner mit `SKILL.md` und Nachschlagedateien, Hook). Nie im Konto von Hand ändern.

```
- [ ] tools/plugin/fisi/skills/<skill>/*.md ändern (Belege nach regeln/*.md, nicht in den Skill); Nachschlagedateien nur eine Ebene tief, im Kern verlinkt
- [ ] Version in tools/plugin/fisi/.claude-plugin/plugin.json UND `FASSUNG` in tools/plugin/fisi/hooks/limits.ts erhöhen (die Probe verlangt Gleichstand)
- [ ] python3 tools/plugin/packen.py; bash check.sh doku; Commit, Push
- [ ] Nach dem Merge am PC, im eigenen Bash (braucht gh-Anmeldung; Training Shell nur ohne eigenes Bash). Im Worktree zuerst
      HEAD auf origin/main setzen, Befehl in regeln/git.md Abschnitt 2 (sonst ABBRUCH „nicht committet/gepusht“: der Squash hat eine andere SHA)
- [ ] bash tools/werkzeug_release.sh, nach grünem Workflow --pruefe = „ok … (signiert)“
- [ ] .plugin per SendUserFile an den Nutzer; er installiert sie in beiden Konten; ist tools/plugin/projekt_einstieg.md geändert, dort auch das Projekt-Dokument ersetzen
- [ ] Hash gegen die Startausgabe (plugin-abgleich.md); tools/plugin/installiert.txt nachziehen
```

Kürzen oder Verschieben nur ohne Funktionsverlust: Abgleich alt→neu Zeile für Zeile + Subagent `pruefer`, ohne Beleg kein Commit.
