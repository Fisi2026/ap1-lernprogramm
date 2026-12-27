/* U2 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): die letzte Pruefung im Lernstand und die Themen mit den meisten verlorenen Punkten. */
import { bildMitId } from "@/daten/karten";
import { describe, expect, it } from "vitest";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import type { SimKarte } from "@/daten/typen";
import { fallKarten } from "./fallueben";
import { liesLetzte, merkeLetzte, verluste, zieheLetzteNach } from "./letztepruefung";
import { bereiteLauf, mitSelbst, werteAus, type Auswertung, type Lauf } from "./simablauf";
import { aufgabeVon, verbucheSelbstbewertung, verbucheSimulation } from "./simulation";
import { bestaetigbar, istOffen } from "./teilpunkte";
import { lade, leererStand, LS_SCHLUESSEL, type Lernstand } from "./stand";
import { satzLauf, startbareSaetze } from "./uebungssatz";

const JETZT = new Date(2026, 11, 25, 9).getTime();
const buche = (s: Lernstand, l: Lauf): { stand: Lernstand; a: Auswertung } => {
  const a = werteAus(l, 60);
  return { stand: merkeLetzte(verbucheSimulation(s, a.fragen, a.teil, a.erg, a.zeitSek, JETZT, a.selbst, a.antworten), a), a };
};
const lauf = (fragen: SimKarte[], antworten: Lauf["antworten"] = {}): Lauf =>
  ({ fragen, antworten, markiert: {}, idx: 0, dauerMin: 20, startTs: JETZT, punkte: [25, 25, 25, 25] });
/** Einmal durch den Speicher, wie nach dem Neuladen. */
const neuGeladen = (s: Lernstand): Lernstand => {
  localStorageErsatz.wert = JSON.stringify(s);
  const l = lade(localStorageErsatz as unknown as Storage, JETZT);
  expect(l.reparaturen).toEqual([]);
  return l.stand;
};
const localStorageErsatz = { wert: "", getItem(k: string) { return k === LS_SCHLUESSEL ? this.wert : null; }, setItem() { /* nur lesen */ } };

const MC = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2");
const richtig = (f: SimKarte) => (f as unknown as { loesungIndex: number }).loesungIndex;
const thema = (t: string) => MC.filter((f) => f.thema === t);

describe("U2: die letzte Prüfung im Lernstand", () => {
  it("eine gezogene Prüfung und jede Übungsprüfung kommen nach dem Neuladen mit gleichen Fragen, Punkten und gleicher Note zurück", () => {
    const gezogen = bereiteLauf(leererStand(), 40, [25, 25, 25, 25], FRAGEN, FAELLE, JETZT)!.lauf;
    const alle = [gezogen, ...startbareSaetze(FRAGEN, FAELLE).map((s) => satzLauf(s, JETZT))];
    expect(alle.length).toBeGreaterThan(3);
    for (const l of alle) {
      l.fragen.forEach((f, i) => { if (f.typ === "mc") l.antworten[i] = richtig(f); });
      const { stand, a } = buche(leererStand(), l);
      const da = liesLetzte(neuGeladen(stand), bildMitId)!;
      expect(da.fragen).toEqual(JSON.parse(JSON.stringify(a.fragen)));
      expect({ erg: da.erg, teil: da.teil, zeitSek: da.zeitSek, platz: da.platz }).toEqual({ erg: a.erg, teil: a.teil, zeitSek: a.zeitSek, platz: 0 });
    }
  });

  it("eine Selbstbewertung nach dem Neuladen zieht Verlauf und Ablage nach", () => {
    const offene = FRAGEN.find((f) => istOffen(f) && !bestaetigbar(f))!;
    const { stand } = buche(leererStand(), lauf([offene, ...MC.slice(0, 7)], { 0: { text: "Ein Satz" } }));
    expect(stand.simHistorie[0]!.vorlaeufig).toBe(true);
    const a = liesLetzte(neuGeladen(stand), bildMitId)!;
    const neu = mitSelbst(a, 0, 1);
    const s = zieheLetzteNach(verbucheSelbstbewertung(stand, offene, undefined, 1, neu.erg, JETZT, { platz: a.platz, zeitSek: a.zeitSek }), neu);
    expect(s.simHistorie[0]!.vorlaeufig).toBeUndefined();
    expect(liesLetzte(s, bildMitId)).toMatchObject({ selbst: { 0: 1 }, erg: { prozent: s.simHistorie[0]!.prozent } });
  });

  it("hat ein anderer Tab eine neuere Prüfung abgelegt, bleibt diese", () => {
    const erste = buche(leererStand(), lauf(MC.slice(0, 8)));
    const zweite = buche(erste.stand, lauf(MC.slice(8, 16)));
    expect(zieheLetzteNach(zweite.stand, { ...erste.a, platz: 0 })).toBe(zweite.stand);
  });

  it("Unlesbares und Fremdes ergibt null statt eines Fehlers", () => {
    const { stand } = buche(leererStand(), lauf(MC.slice(0, 8)));
    const l = stand.letztePruefung!;
    expect(liesLetzte(leererStand(), bildMitId)).toBeNull();
    expect(liesLetzte({ ...stand, simHistorie: [] }, bildMitId)).toBeNull();
    for (const kaputt of [{}, { ...l, fragen: [] }, { ...l, fragen: [{ id: 1 }] }, { ...l, punkte: "x" }, { ...l, antworten: null }, { ...l, zeitSek: 1 }]) {
      expect(liesLetzte({ ...stand, letztePruefung: kaputt }, bildMitId)).toBeNull();
    }
  });
});

describe("U2: wo die Punkte blieben", () => {
  const a1 = MC.filter((f) => aufgabeVon(f) === aufgabeVon(thema("Hardware-Komponenten")[0]!) && f.thema !== "Hardware-Komponenten")[0]!;
  const hw = thema("Hardware-Komponenten").slice(0, 3);

  it("zählt je Thema zusammen, das größte zuerst, ohne Themen mit voller Punktzahl", () => {
    const anders = MC.find((f) => aufgabeVon(f) !== aufgabeVon(a1))!;
    const fragen = [...hw, a1, anders];
    const { a } = buche(leererStand(), lauf(fragen, { 0: richtig(hw[0]!), 4: richtig(anders) }));
    /* Vier Fragen teilen sich 25 Punkte: 6,25 je Frage. Zwei von drei Hardware-Fragen fehlen, dazu die eine andere. */
    expect(verluste(a).map((v) => [v.titel, v.punkte])).toEqual([["Hardware-Komponenten", 12.5], [a1.thema, 6.3]]);
    expect(verluste(a)[0]!.kurz).toBe("03/hardware-im-rechner");
  });

  it("nennt höchstens drei", () => {
    const viele = [...new Map(MC.map((f) => [f.thema, f])).values()].slice(0, 9);
    expect(verluste(buche(leererStand(), lauf(viele)).a)).toHaveLength(3);
  });

  it("die Teile einer Fallaufgabe gehören zusammen und tragen deren Titel", () => {
    const fall = FAELLE.find((f) => fallKarten(f).every((k) => !istOffen(k) && !bestaetigbar(k)))!;
    const v = verluste(buche(leererStand(), lauf(fallKarten(fall))).a);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ fall: true, fallId: fall.id, titel: fall.titel, punkte: 25 });
  });

  it("was noch auf die Bewertung wartet, zählt nicht als verloren", () => {
    const offene = FRAGEN.find((f) => istOffen(f) && !bestaetigbar(f))!;
    const { a } = buche(leererStand(), lauf([offene], { 0: { text: "Ein Satz" } }));
    expect(verluste(a)).toEqual([]);
    expect(verluste(mitSelbst(a, 0, 0))).toHaveLength(1);
  });
});
