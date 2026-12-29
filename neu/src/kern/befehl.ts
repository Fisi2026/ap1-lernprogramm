/* ============================================================================
   BEFEHLE VERGLEICHEN (Typ `konsole`): zwei Schreibweisen desselben Befehls bekommen denselben Schluessel.
   Der Einstieg ist `befehlSchluessel`; bewertet wird in `bewertung.ts` (`gradeKonsole`), woher diese Regeln stammen (CK1, 23.12.2026).
   ============================================================================ */
/** Nur noch fuer den Vergleich mit `referenz/logik.js` (`bewertung.gleichheit.test.ts`), siehe A138 unten. */
export function normBefehl(s: unknown): string {
  return String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ").replace(/\s*([/|])\s*/g, "$1");
}
/* A130 FT V5 (09.12.2026): Vergleichsschluessel fuer Befehle. Windows nimmt `-all` wie `/all`, `.exe` ist
   optional, die Reihenfolge der Schalter ist egal, und `-n 4` / `-c 4` (Anzahl) darf fehlen oder dazukommen
   (Befund FT: `ping -n 4 127.0.0.1` galt als falsch). Je Teil einer Pipe getrennt; Argumente bleiben geordnet. */
/* ZUGPROBE P3-Rest (10.12.2026, Nutzer-Entscheid „alle Funde umsetzen“), zusaetzlich im Schluessel:
   - ' und " sind gleich (`alias ll="ls -l"`, `grep 'ERROR'`); Anfuehrungszeichen bleiben aber stehen –
     `-name *.log` ohne bleibt falsch (die Shell expandiert vorher, pruefer 10.12.).
   - Schraegstrich am Pfadende zaehlt nicht (`cd /var/log/`, `rm -r /tmp/altdaten/`); „/“ allein bleibt.
   - kombinierte Kurzschalter werden zerlegt: `-la` = `-l -a`, `rm -fr` = `rm -rf` (auf BEIDEN Seiten gleich) –
     nur, wo der Befehl Buendel kennt; welche das sind, steht an `schalterAus` (A137).
   - `chmod 0755` = `chmod 755`, `systemctl status sshd.service` = `… sshd`, `kill -15`/`-term`/`-sigterm` = `kill` (SIGTERM ist Standard).
   - nmcli: Langform = Kurzform des Objekts (`nmcli device` = `nmcli d`, `connection` = `c`, `general` = `g`).
   - ANZAHL (M04-914 „genau 4 Pakete“): `mitAnzahl` = true laesst `-n 4`/`-c 4` stehen (als „-c:4“); `konsoleZeile`
     nimmt das, sobald die Loesung selbst eine Anzahl traegt. Ohne Anzahl in der Loesung bleibt sie optional (V5). */
const NMCLI_OBJEKT: Readonly<Record<string, string>> = {
  d: "device", dev: "device", device: "device", c: "connection", con: "connection", connection: "connection",
  g: "general", general: "general", r: "radio", radio: "radio", n: "networking", networking: "networking",
};
/* A137 (14.12.2026, Nutzer-Entscheid „Ja, beheben“): vorher galt jedes `/wort` und `-wort` als Buendel und wurde in
   sortierte Buchstaben zerlegt – „ipconfig /lla“ = „/all“, „cp -r /netad …“ = „/daten …“, „cp /ziel /quelle“ vertauscht.
   Nebenfunde, gleicher Entscheid: mehrere Schraegstriche am Pfadende (`/var/log//`) zaehlen nicht; die Anzahl ist nur
   bei `ping` optional („grep -c 404 …“ galt als „grep …“). */
/* A138 (14.12.2026, Nutzer-Entscheid „Ja, ganz beheben“): Leerzeichen um „/“ zaehlen. Vorher verglich `konsoleZeile` zuerst
   ueber `normBefehl`, das sie entfernt – „rm -rf / tmp/alt“ galt als „rm -rf /tmp/alt“, „cp -r /a/b“ als „cp -r /a /b“.
   Jetzt entscheidet nur noch der Schluessel; `normBefehl` bleibt fuer den Gleichheitsbeweis gegen `referenz/logik.js`. */
/** Befehle, bei denen `/wort` ein Schalter ist (gleich `-wort`); sonst ist `/wort` ein Pfad und behaelt seinen Platz. */
const WINDOWS_BEFEHLE: ReadonlySet<string> = new Set([
  "arp", "chkdsk", "dir", "getmac", "gpresult", "gpupdate", "ipconfig", "nbtstat", "netstat", "nslookup", "pathping",
  "ping", "route", "sfc", "shutdown", "systeminfo", "taskkill", "tasklist", "tracert",
]);
/** Linux-Befehle mit ganzen Woertern hinter einem `-` (`find -name`, `kill -kill`). */
const WORT_BEFEHLE: ReadonlySet<string> = new Set(["find", "kill"]);
/* Z317 (23.12.2026, Nutzer-Entscheid „alle gleichwertigen Schreibweisen“): ein `sudo` davor zaehlt nicht mit. */
/** Hier ist `sudo` nicht gleichwertig: Shell-eigene Befehle, `whoami` (zeigt dann root) und Befehle, die es nur unter Windows gibt. */
const NICHT_MIT_SUDO: ReadonlySet<string> = new Set([
  "alias", "cd", "unalias", "whoami",
  "chkdsk", "getmac", "gpresult", "gpupdate", "ipconfig", "nbtstat", "pathping", "sfc", "systeminfo", "taskkill", "tasklist", "tracert",
]);
export function befehlSchluessel(s: unknown, mitAnzahl = false): string {
  const roh = grosseSchalter(grepMuster(nbtstatSchalter(egrep(String(s ?? ""))))).trim().toLowerCase().replace(/\s+/g, " ").replace(/'/g, '"')
    .replace(/((?:[0-9]+\.){3}[0-9]+) ?\/ ?([0-9]+)(?= |$)/g, "$1/$2");   /* Netzmaske: `192.168.1.5 / 24` = `192.168.1.5/24` */
  return ohneUnnoetigeZeichen(roh).split("|").map((teil) => {
    const [kopf, ...t] = trenneSchalter(ohneSudo(teil.trim())).split(" ").filter(Boolean);
    if (kopf === undefined) return "";
    const befehl = kopf.replace(/\.exe$/, "");
    const schalter: string[] = [];
    const rest: string[] = [];
    let verzeichnis: string[] = [];
    const rekursiv = befehl === "grep" && t.some((x) => /^-[a-z^]*r|^--(?:dereference-)?recursive$/.test(x));
    for (let i = 0; i < t.length; i++) {
      let w = ohneEndSchraegstrich(t[i] ?? "", WINDOWS_BEFEHLE.has(befehl), NUR_DATEIEN.has(befehl));
      if (befehl === "grep") {
        w = grepArgument(w, t[i + 1] ?? "", rest.length === 0, rekursiv);
        if (w === "") continue;
      }
      const paar = schalterMitWert(befehl, w, t[i + 1], mitAnzahl);
      if (paar) { schalter.push(...paar.schalter); verzeichnis = paar.verzeichnis ?? verzeichnis; i += paar.woerter - 1; continue; }
      if (befehl === "kill" && /^-(15|term|sigterm)$/.test(w)) continue;
      const sch = schalterAus(befehl, w);
      if (sch) schalter.push(...sch);
      else rest.push(argumentNorm(befehl, w, rest.length === 0));
    }
    return [befehl, ...(befehl === "grep" ? grepSchalter(schalter, rest[0]) : dateiSchalter(befehl, schalter)).sort(), ...rest, ...verzeichnis].join(" ");
  }).join("|");
}
/** KE2 (DL1): Anfuehrungszeichen um ein einfaches Argument aendern in der Shell nichts (`mv "bericht.txt" "/home/user/"`); um Platzhalter,
    Variablen und Texte mit Leerzeichen bleiben sie stehen. */
const ohneUnnoetigeZeichen = (s: string): string => s.replace(/(^| )"([\p{L}0-9._/:-]+)"(?= |$|\|)/gu, "$1$2");
/** `sudo rm …` = `rm …`; `sudo` allein oder mit eigenen Schaltern (`sudo -u gast …`) bleibt stehen. */
function ohneSudo(teil: string): string {
  const befehl = /^sudo ([a-z][a-z0-9]*)/.exec(teil)?.[1];
  return befehl === undefined || befehl === "sudo" || NICHT_MIT_SUDO.has(befehl) ? teil : teil.slice(5);
}
/** `nbtstat -A` (IP-Adresse) ist ein anderer Schalter als `-a` (Name), ebenso `-R`/`-r`: grosse Schalter vor dem Kleinschreiben kennzeichnen. */
function nbtstatSchalter(s: string): string {
  return s.replace(/(^|\|)\s*nbtstat\b[^|]*/gi, (teil) => teil.replace(/(^\|?\s*\S*?|\s)([-/])([A-Z]+)(?=\s|$)/g, "$1$2gross-$3"));
}
/** M04-985 (28.12.2026, Nutzer-Entscheid): `grep error` findet „ERROR“ nicht. Grosse Buchstaben im Suchwort werden vor dem Kleinschreiben
    mit „ſ“ gekennzeichnet (ein Buchstabe, damit `ohneUnnoetigeZeichen` greift); mit `-i` zaehlt die Schreibung nicht. Pfade bleiben unberuehrt. */
function grepMuster(s: string): string {
  return s.split("|").map((teil) => {
    const m = /^(\s*(?:sudo\s+)?grep((?:\s+-\S+)*)\s+)("[^"]*"|'[^']*'|[^\s-]\S*)(.*)$/is.exec(teil);
    const ohneSchreibung = /^\s*[A-Z]{2,}(?![a-z])/.test(teil) ? /\s(?:-[a-z]*i[a-z]*|--ignore-case)(?=\s|$)/i : /\s(?:-[a-zA-Z]*i[a-zA-Z]*|--ignore-case)(?=\s|$)/;   // alles gross getippt: „-I“ gilt als „-i“
    if (!m || ohneSchreibung.test(m[2]! + m[4]!)) return teil;
    return m[1]! + m[3]!.replace(/\p{Lu}/gu, "ſ$&") + m[4]!;
  }).join("|");
}
/** 28.12.2026: `egrep`/`fgrep` sind `grep -E`/`grep -F`. */
const egrep = (s: string): string => s.replace(/((?:^|\|)\s*(?:sudo\s+)?)([ef])grep(?=\s)/gi, (_g, vor: string, b: string) => `${vor}grep -${b.toUpperCase()}`);
/** Lange Schalter von `grep` in der Kurzform (grosse gekennzeichnet wie in `grosseSchalter`). */
const GREP_LANG: Readonly<Record<string, string>> = { "--line-number": "-n", "--recursive": "-r", "--ignore-case": "-i", "--extended-regexp": "-e^", "--fixed-strings": "-f^" };
/** `--color` aendert nur die Farbe, `grep ERROR < datei` liest dieselbe Datei (mit `-r` nicht: dann sucht es im aktuellen Ordner); leer = Wort zaehlt nicht. */
const grepWort = (w: string, umleitung: boolean): string =>
  /^--colou?r(?:=\w+)?$/.test(w) ? "" : umleitung && w.startsWith("<") && !w.startsWith("<<") ? w.slice(1) : GREP_LANG[w] ?? w;
/** Wie `grepWort`; `-e` vor dem Suchwort leitet es nur ein und zaehlt auch nicht. */
const grepArgument = (w: string, naechstes: string, vorMuster: boolean, rekursiv: boolean): string => {
  const g = grepWort(w, !vorMuster && !rekursiv);
  return g === "-e" && vorMuster && /^[^-]/.test(naechstes) ? "" : g;
};
/** Bei einem Suchwort ohne Sonderzeichen finden `-E` und `-F` dieselben Zeilen; `-h`/`-H` betreffen nur den Dateinamen davor. `-w` nicht: es findet nur ganze Woerter. */
const grepSchalter = (schalter: readonly string[], muster: string | undefined): string[] =>
  schalter.filter((x) => !/^-h\^?$/.test(x) && !(/^-[ef]\^$/.test(x) && /^[\p{L}0-9_]+$/u.test(muster ?? "")));
/** KZ3 (Z418, Z487): Bei diesen Linux-Befehlen heisst ein grosser Schalter etwas anderes als der kleine (`grep -I` ist nicht `grep -i`,
    `ls -L` nicht `ls -l`, `chmod -r` nimmt Leserechte); jeder grosse Buchstabe wird deshalb gekennzeichnet. Ausnahmen: `GLEICH_GROSS`. */
const GROSS_ZAEHLT = /^(?:sudo\s+)?(cat|chgrp|chmod|chown|cp|df|du|grep|head|ls|mkdir|mv|ps|pwd|rm|ss|tail|tar|uname)$/i;
/** `rm -R` = `rm -r`, `cp -R` = `cp -r`. */
const GLEICH_GROSS: Readonly<Record<string, string>> = { rm: "R", cp: "R", grep: "R" };
function grosseSchalter(s: string): string {
  return s.split("|").map((teil) => {
    const befehl = GROSS_ZAEHLT.exec(/^\s*(?:sudo\s+)?\S+/i.exec(teil)?.[0].trim() ?? "")?.[1]?.toLowerCase();
    if (befehl === undefined || /^\s*[A-Z]{2,}(?![a-z])/.test(teil)) return teil;   // alles gross getippt: die Schreibung sagt nichts
    return teil.replace(/(\s)-([A-Za-z]+)(?=\s|$)/g, (_g, vor: string, b: string) =>
      vor + "-" + b.replace(/[A-Z]/g, (c) => (GLEICH_GROSS[befehl] === c ? c : `${c}^`)));
  }).join("|");
}
/** Ohne Leerzeichen getippter Schalter, wie Windows ihn annimmt: `ipconfig/all`, `cd/`, `chkdsk c:/f/r` (nur chkdsk trennt
    auch dahinter, `taskkill /f/pid 1` lehnt Windows ab). Ein Pfad klebt nie (`cat/etc/hosts` sucht die Shell als Programm). */
function trenneSchalter(teil: string): string {
  if (/^chkdsk(\.exe)?[ /]/.test(teil)) return teil.replace(/([^ ])(?=\/[a-z])/g, "$1 ");
  return teil.replace(/^([^ /]+)(\/[^ ]*)/, (ganz, kopf: string, rest: string) =>
    WINDOWS_BEFEHLE.has(kopf.replace(/\.exe$/, "")) || ganz === "cd/" ? kopf + " " + rest : ganz);
}
/** Schraegstriche am Pfadende weg (`/etc/`, `/etc//` = `/etc`), ein einzelnes `/` bleibt. */
/* A139 (15.12.2026, Nutzer-Entscheid „Beheben“): Schalter behalten den Schraegstrich – „ipconfig /all/“, „ls -l/“ sind falsch. */
/** Diese Befehle lesen nur Dateien; hinter einer Datei scheitert der Schraegstrich („Not a directory“), ebenso hinter bekannten Dateien ohne Endung. */
const NUR_DATEIEN: ReadonlySet<string> = new Set(["cat", "head", "less", "more", "tail"]);
function ohneEndSchraegstrich(w: string, windows: boolean, nurDateien = false): string {
  if (nurDateien || /\/(?:syslog|messages|hosts|hostname|passwd|shadow|group|fstab|resolv\.conf)\/+$/.test(w)) return w;
  if (w.startsWith("-") || (windows && w.startsWith("/"))) return w;
  if (/\/?[^/]+\.(?:txt|log|conf|cfg|csv|sh|bak)\/+$/.test(w)) return w;   /* KZ3 (Z487): hinter einer Datei scheitert der Befehl */
  return w.length > 1 && /[^/]\/+$/.test(w) ? w.replace(/\/+$/, "") : w;
}
/** Anzahl-Schalter von `ping`: `-n4`/`-c4` oder `-n 4`/`/n 4`: null = keiner; sonst die Schalter (nur bei mitAnzahl,
    sonst ist die Anzahl optional) und wie viele Woerter er verbraucht. */
function anzahlSchalter(w: string, naechstes: string, mitAnzahl: boolean): { schalter: string[]; woerter: number } | null {
  const fest = /^-([nc])([0-9]+)$/.exec(w);
  if (fest) return { schalter: mitAnzahl ? ["-" + fest[1] + ":" + fest[2]] : [], woerter: 1 };
  if (/^[-/][nc]$/.test(w) && /^[0-9]+$/.test(naechstes)) return { schalter: mitAnzahl ? ["-" + w.slice(1) + ":" + naechstes] : [], woerter: 2 };
  return null;
}
/** 28.12.2026: Schalter von Dateibefehlen, die am Ergebnis nichts aendern (`-v` meldet nur, `mv -i`/`-f`/`-n` und `cp -i`/`-f` betreffen nur das
    Ueberschreiben), und die Kurzform der langen Schalter. */
const OHNE_WIRKUNG: Readonly<Record<string, string>> = { chgrp: "-v", chmod: "-v", chown: "-v", cp: "-v -i -f", mkdir: "-v", mv: "-v -i -f -n", rm: "-v" };
const DATEI_LANG: Readonly<Record<string, string>> = { "--archive": "-a", "--force": "-f", "--interactive": "-i", "--no-clobber": "-n", "--parents": "-p", "--recursive": "-r", "--verbose": "-v" };
const dateiSchalter = (befehl: string, schalter: string[]): string[] => {
  const weg = OHNE_WIRKUNG[befehl]?.split(" ");
  if (!weg) return schalter;
  const kurz = befehl === "cp" || befehl === "mkdir" || befehl === "mv" || befehl === "rm";
  return schalter.map((x) => (x === "--verbose" || kurz ? DATEI_LANG[x] ?? x : x)).filter((x) => !weg.includes(x));
};
/** `mv -t ziel datei` = `mv datei -t ziel` = `mv datei ziel` (M04-985): `-t` gehoert zum Wort dahinter, das Ziel steht im Schluessel zuletzt.
    Fehlt der Wert oder ist er eine Datei (`-t bericht.txt`), scheitert der Befehl; dann bleibt `-t:` im Schluessel stehen. */
function zielSchalter(w: string, naechstes: string | undefined): { schalter: string[]; verzeichnis: string[]; woerter: number } | null {
  const m = /^-([a-su-z]*)t(?!\^)(.*)$/.exec(w) ?? /^--(target-directory)(?:=(.*))?$/.exec(w);
  if (!m) return null;
  const lang = m[1] === "target-directory", wert = ohneEndSchraegstrich((m[2] || naechstes || "").replace(/^"([^"$*?]+)"$/, "$1"), false);
  const schalter = lang ? [] : (m[1]!.match(/[a-z]/g) ?? []).map((c) => "-" + c), woerter = m[2] ? 1 : 2;
  return wert === "" || /\.[a-z0-9]+\/*$/.test(wert) ? { schalter: [...schalter, "-t:" + wert], verzeichnis: [], woerter } : { schalter, verzeichnis: [wert], woerter };
}
/** Schalter, zu denen das naechste Wort gehoeren kann: `mv -t ziel`, `ping -n 4`; null = keiner. */
function schalterMitWert(befehl: string, w: string, naechstes: string | undefined, mitAnzahl: boolean): { schalter: string[]; verzeichnis?: string[]; woerter: number } | null {
  if (befehl === "mv") return zielSchalter(w, naechstes);
  return befehl === "ping" ? anzahlSchalter(w, naechstes ?? "", mitAnzahl) : null;
}
/** KZ3 (Z487): Diese langen Schalter haben nie einen eigenen Wert und sind darum frei verschiebbar (`rm --force --recursive x`). */
const LANG_OHNE_WERT: ReadonlySet<string> = new Set(["--all", "--archive", "--force", "--human-readable", "--interactive", "--no-clobber", "--no-pager", "--parents", "--recursive", "--verbose"]);
const langschalter = (w: string): string[] | null => (LANG_OHNE_WERT.has(w) ? [w] : null);
/** Wort → Schalter, null = Argument. Zerlegt (`-al` = `-a -l`) wird nur ein `-`-Buendel eines Linux-Befehls und bei
    `netstat` (`-an` = `-a -n`, auch Windows); Wortschalter (`/all`, `-name`) bleiben ganz – vertauschte Buchstaben sind falsch. */
function schalterAus(befehl: string, w: string): string[] | null {
  const windows = WINDOWS_BEFEHLE.has(befehl);
  if (!(windows ? /^[-/][a-z?][a-z0-9-]*$/ : /^-[a-z?][a-z0-9^-]*$/).test(w)) return langschalter(w);
  const n = w.slice(1);
  const buendel = befehl === "netstat" || !(windows || WORT_BEFEHLE.has(befehl));
  return buendel && /^(?:[a-z]\^?)+$/.test(n) ? n.match(/[a-z]\^?/g)!.map((c) => "-" + c) : ["-" + n];
}
/** Argument je Befehl gleichgesetzt: `chmod 0755` = `755`, `sshd.service` = `sshd`, nmcli-Objekt Kurz = Lang. */
function argumentNorm(befehl: string, w: string, erstes: boolean): string {
  if (befehl === "chmod" && /^0[0-7]{3}$/.test(w)) return w.slice(1);
  if (OHNE_WIRKUNG[befehl]) return w.replace(/^\.\/(?=[^/-])/, "");   // `./bericht.txt` = `bericht.txt`
  if (befehl === "systemctl") return w.replace(/\.service$/, "");
  if (befehl === "nmcli" && erstes) return NMCLI_OBJEKT[w] ?? w;
  return w;
}
