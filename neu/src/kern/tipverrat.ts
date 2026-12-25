/* CR2 (23.12.2026): VERRAET DIE ERKLAERUNG EINES BEGRIFFS DIE LOESUNG?
   Der Schutz aus der alten App prueft nur, ob der BEGRIFF in der Antwort steht. „Lastenheft: … des Auftraggebers (das Was)“ nannte
   so die Antwort auf „Wer erstellt das Lastenheft?“. Hier zaehlt der Text der Erklaerung gegen das, was NUR in der richtigen
   Antwort steht. Im Zweifel kein Tooltip: Er ist eine Hilfe, die Frage soll Wissen pruefen. */
import type { Frage } from "@/daten/typen";
import { istObjekt, istText, istZahl } from "./pruefe.ts";

const FUELL = new Set(("aber alle allen aller auch beide beim bzw. dann dass dem den denn der des die dies diese dieser durch eine einem einen einer eines etwa für gibt " +
  "haben hat ihre immer ist jede jeder jedes kann kein keine können mehr mehrere mit muss müssen nach nicht noch nur oder ohne sein seine sich sie sind soll sowie über und unter " +
  "vom von vor wenn werden wie wird zum zur zwischen").split(" "));
/* Zweimal: „Auftragnehmers“ und „Auftragnehmer“ sollen gleich sein. */
const ENDUNG = /(ern|en|er|es|em|e|n|s)$/;
const stamm = (w: string): string => [1, 2].reduce((x) => (x.length > 5 ? x.replace(ENDUNG, "") : x), w);
/** Bedeutungstragende Woerter ab 4 Buchstaben, ohne Endung. */
const woerter = (t: string): Set<string> =>
  new Set((t.toLowerCase().match(/[a-zäöüß]{4,}/g) ?? []).filter((w) => !FUELL.has(w)).map(stamm));

/** Je Auswahlliste die richtigen und falschen Texte; Luecken zum Tippen haben keine falschen. */
function listen(f: Record<string, unknown>): { ja: string[]; nein: string[] }[] {
  const teile = (optionen: unknown, richtig: unknown) => {
    if (!Array.isArray(optionen)) return [];
    const r = Array.isArray(richtig) ? richtig : [richtig];
    const texte = optionen.map(String);
    return [{ ja: texte.filter((_, i) => r.includes(i)), nein: texte.filter((_, i) => !r.includes(i)) }];
  };
  const luecken = Array.isArray(f.luecken) ? f.luecken : [];
  return [
    ...teile(f.optionen, f.loesungIndizes ?? f.loesungIndex),
    ...luecken.flatMap((l: unknown) => (istObjekt(l) ? teile(l.optionen, l.loesung)
      : Array.isArray(l) ? [{ ja: l.filter((x) => istText(x) || istZahl(x)).map(String), nein: [] }] : [])),
  ];
}

export function verraetLoesung(f: Frage, erklaerung: string): boolean {
  /* EA1: Bei Wahr/Falsch steht die Loesung in den Aussagen selbst; „Referenzmodell mit 7 Schichten“ beantwortete eine davon (M03-930). */
  if (Array.isArray((f as Record<string, unknown>).aussagen)) return true;
  const def = woerter(erklaerung), klein = ` ${erklaerung.toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ")} `;
  const frage = woerter(f.frage);
  return listen({ ...f }).some(({ ja, nein }) => {
    /* Ein kurzer Lueckentext („einen“, „WAS“) zaehlt als ganzes Wort, auch wenn er sonst ein Fuellwort ist. */
    if (ja.some((x) => x.length >= 3 && klein.includes(` ${x.toLowerCase().trim()} `))) return true;
    const bekannt = woerter(nein.join(" "));
    return [...woerter(ja.join(" "))].some((w) => def.has(w) && !bekannt.has(w) && !frage.has(w));
  });
}
