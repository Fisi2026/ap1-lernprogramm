/* M04-985 (28.12.2026, Nutzer-Entscheid): Beim Suchwort von `grep` zaehlt die Gross- und Kleinschreibung, ausser mit `-i`. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { befehlSchluessel } from "./befehl.ts";
import { konsoleZeilen, type BewertbareFrage } from "./bewertung.ts";

const f = FRAGEN.find((x) => x.id === "M04-985") as unknown as BewertbareFrage;
const LOG = "/var/log/syslog";
const dritte = (e: string): boolean => konsoleZeilen(f, ["", "", e])[2]!;

describe("grep: Schreibung des Suchworts", () => {
  it("jede hinterlegte Lösung zählt weiter", () => {
    f.aufgaben!.forEach((a, i) => a.akzeptiert!.forEach((x) => {
      expect(konsoleZeilen(f, f.aufgaben!.map((_, j) => (i === j ? x : "")))[i], String(x)).toBe(true);
    }));
  });
  it.each([`grep ERROR ${LOG}`, `grep 'ERROR' ${LOG}`, `sudo grep "ERROR" ${LOG}`, `Grep ERROR ${LOG}`, `grep -n ERROR ${LOG}`, `grep -R ERROR ${LOG}`,
    `cat ${LOG} | grep ERROR`, `cat ${LOG}|grep 'ERROR'`, `grep -i error ${LOG}`, `grep -i ERROR ${LOG}`, `grep -i "Error" ${LOG}`])("richtig: %s", (e) => {
    expect(dritte(e)).toBe(true);
  });
  it.each([`grep -E ERROR ${LOG}`, `grep -F "ERROR" ${LOG}`, `egrep ERROR ${LOG}`, `sudo fgrep 'ERROR' ${LOG}`, `grep --color ERROR ${LOG}`, `grep --color=auto -n ERROR ${LOG}`,
    `grep --line-number ERROR ${LOG}`, `grep ERROR < ${LOG}`, `grep -i error <${LOG}`, `grep -Hn ERROR ${LOG}`, `grep -Ei error ${LOG}`, `cat ${LOG} | grep -E ERROR`, `cat ${LOG} | egrep -i error`])("gleichwertig: %s", (e) => {
    expect(dritte(e)).toBe(true);
  });
  it.each([`grep -w ERROR ${LOG}`, `grep -v ERROR ${LOG}`, `grep -c ERROR ${LOG}`, `grep -l ERROR ${LOG}`, `egrep error ${LOG}`, `grep -F error ${LOG}`, `grep ERROR > ${LOG}`, `grep ERROR << ${LOG}`, `grep < ${LOG}`, `grep -r ERROR < ${LOG}`, `grep -Rn ERROR <${LOG}`, `grep ERROR -r < ${LOG}`, `grep --recursive ERROR < ${LOG}`, `grep -f ERROR ${LOG}`])("nicht gleichwertig: %s", (e) => {
    expect(dritte(e)).toBe(false);
  });
  it("`-E` und `-F` bleiben bei Sonderzeichen im Suchwort ein Unterschied", () => {
    for (const x of ["-E", "-F"]) expect(befehlSchluessel(`grep ${x} 'a.b+' f.txt`), x).not.toBe(befehlSchluessel("grep 'a.b+' f.txt"));
  });
  it.each(["mv -t /home/user/projekt bericht.txt", "mv -t /home/user/projekt/ bericht.txt", "mv -f bericht.txt /home/user/projekt"])("richtig verschoben: %s", (e) => {
    expect(konsoleZeilen(f, ["", e, ""])[1]).toBe(true);
  });
  it.each(["mv bericht.txt -t /home/user/projekt", "mv bericht.txt -t /home/user/projekt/", "mv -v -t /home/user/projekt bericht.txt", "mv -vt /home/user/projekt bericht.txt", "mv -t /home/user/projekt ./bericht.txt",
    'mv -t "/home/user/projekt" bericht.txt', "mv --target-directory /home/user/projekt bericht.txt", 'mv --target-directory="/home/user/projekt/" bericht.txt', "mv bericht.txt --target-directory=/home/user/projekt"])("Ziel mit -t, Reihenfolge frei: %s", (e) => {
    expect(konsoleZeilen(f, ["", e, ""])[1]).toBe(true);
  });
  it.each(["mv /home/user/projekt -t bericht.txt", "mv -t bericht.txt /home/user/projekt", "mv /home/user/projekt bericht.txt -t", "mv bericht.txt /home/user/projekt -t", "mv -t /home/user/projekt/bericht.txt bericht.txt",
    "mv -T /home/user/projekt bericht.txt", "mv -T bericht.txt /home/user/projekt", "mv -t /home/user/projekt", "mv --target-directory=bericht.txt /home/user/projekt"])("Ziel mit -t vertauscht oder ohne Wert ist falsch: %s", (e) => {
    expect(konsoleZeilen(f, ["", e, ""])[1]).toBe(false);
  });
  it.each([`grep error ${LOG}`, `grep "error" ${LOG}`, `grep Error ${LOG}`, `sudo grep error ${LOG}`, `grep -n error ${LOG}`, `grep -r error ${LOG}`,
    `cat ${LOG} | grep error`, `grep -I error ${LOG}`, `grep ERRORS ${LOG}`])("falsch: %s", (e) => {
    expect(dritte(e)).toBe(false);
  });
  it.each([`cat ${LOG} | grep -e ERROR`, `cat ${LOG} | grep -e "ERROR"`, `grep -n -e ERROR ${LOG}`, `grep -i -e error ${LOG}`, `grep -E -e ERROR ${LOG}`])("`-e` vor dem Suchwort ändert nichts: %s", (e) => {
    expect(dritte(e)).toBe(true);
  });
  it.each([`cat ${LOG} | grep -e error`, `grep -e error ${LOG}`, `grep -e ${LOG}`, `grep -e -n ERROR ${LOG}`, `cat ${LOG} | grep -e`, `grep -e ERROR -e WARN ${LOG}`])("`-e` ohne Suchwort, klein oder doppelt ist falsch: %s", (e) => {
    expect(dritte(e)).toBe(false);
  });
  it.each(["mv -iv bericht.txt /home/user/projekt", "mv -n bericht.txt /home/user/projekt", "mv -vf ./bericht.txt /home/user/projekt/", "mv --verbose --force ./bericht.txt /home/user/projekt"])("Schalter ohne Wirkung auf das Ergebnis: %s", (e) => {
    expect(konsoleZeilen(f, ["", e, ""])[1]).toBe(true);
  });
  it.each([["mkdir --parents --verbose a/b", "mkdir -p a/b"], ["cp --recursive --verbose /a /b", "cp -r /a /b"], ["cp --archive /a /b", "cp -a /a /b"], ["cp -rf ./a /b", "cp -r a /b"], ["rm -rv ./a", "rm --recursive a"], ["chmod --verbose 755 ./a.sh", "chmod 755 a.sh"], ["chown -v u:g ./a", "chown u:g a"]])("gleich: %s = %s", (a, b) => {
    expect(befehlSchluessel(a)).toBe(befehlSchluessel(b));
  });
  it.each([["mkdir a/b", "mkdir -p a/b"], ["cp /a /b", "cp -r /a /b"], ["rm a", "rm -r a"], ["rm -f a", "rm a"], ["mv -b a /b", "mv a /b"], ["chmod -r 755 a", "chmod 755 a"], ["cat -v a", "cat a"], ["mv ../a /b", "mv a /b"], ["rm -r ./", "rm -r"], ["rm -r .", "rm -r"]])("verschieden: %s ≠ %s", (a, b) => {
    expect(befehlSchluessel(a)).not.toBe(befehlSchluessel(b));
  });
  it.each([["grep ERROR /var/log/syslog/", "grep ERROR /var/log/syslog"], ["cat /var/log/syslog/ | grep ERROR", "cat /var/log/syslog | grep ERROR"], ["cat /etc/hosts/", "cat /etc/hosts"], ["less /etc/hosts//", "less /etc/hosts"], ["tail -n 5 /var/log/messages/", "tail -n 5 /var/log/messages"], ["nano /etc/passwd/", "nano /etc/passwd"]])("Schraegstrich hinter einer Datei scheitert: %s ≠ %s", (a, b) => {
    expect(befehlSchluessel(a)).not.toBe(befehlSchluessel(b));
  });
  it.each([["cd /var/log/", "cd /var/log"], ["find /var/log/ -name x", "find /var/log -name x"], ["rm -r /tmp/altdaten/", "rm -r /tmp/altdaten"], ["grep -r x /etc/", "grep -r x /etc"], ["cd /srv/hosts.d/", "cd /srv/hosts.d"]])("Schraegstrich hinter einem Ordner zählt nicht: %s = %s", (a, b) => {
    expect(befehlSchluessel(a)).toBe(befehlSchluessel(b));
  });
  it("Pfade und andere Befehle vergleichen wie bisher ohne Schreibung", () => {
    expect(befehlSchluessel("grep ERROR /VAR/log/syslog")).toBe(befehlSchluessel(`grep ERROR ${LOG}`));
    expect(befehlSchluessel("cd /VAR/log")).toBe(befehlSchluessel("cd /var/log"));
    expect(befehlSchluessel("IPCONFIG /ALL")).toBe(befehlSchluessel("ipconfig /all"));
  });
});

it("`mv --no-clobber` zählt wie `mv -n`", () => {
  expect(konsoleZeilen(f, ["", "mv --no-clobber bericht.txt /home/user/projekt/", ""])[1]).toBe(true);
});
