/* ============================================================================
   E1 „GEFÜHRTER EINSTIEG“ (Nutzer-Entscheide 07.12.2026, docs/plaene/PLAN_UEBEN_EINSTIEG.md)

   Die Startseite und der Klick auf „Üben“ fragen erst: welcher Prüfungsteil, dann welche Gebiete
   und/oder Themen (Mehrfachwahl, Suchfeld mit Vorschlägen). Gezogen wird danach nur aus der Auswahl
   (`kern/auswahl.ts` `uebenUndAuswahl`); die Gewichtung bleibt unverändert.
   ⛔ Kein neues Stand-Format: die Auswahl steht in den bisherigen Feldern `uebenAP`, `gebiete`, `themen`,
      `wirtschaftNur` (Bedeutung jetzt ODER, siehe `inAuswahl`). Der Dialog hält einen Entwurf und schreibt
      ihn erst mit „Start“ (`auswahlInStand`).
   ============================================================================ */
import type { Lernstand } from "./stand";
import { THEMA_GEBIET } from "./tabellen/gebiete.ts";
import { teilAus, type Teil } from "./wichtigkeit.ts";
import { GEBIETE } from "@/daten/typen";

export interface Auswahl {
  teil: Teil;
  gebiete: string[];
  themen: string[];
  wirtschaft: boolean;
}

/** Die Vorbelegung des Dialogs: die letzte Wahl aus dem Stand. */
export function auswahlAus(stand: Pick<Lernstand, "uebenAP" | "gebiete" | "themen" | "wirtschaftNur">): Auswahl {
  return {
    teil: teilAus(stand.uebenAP),
    gebiete: [...(stand.gebiete || [])],
    themen: [...(stand.themen || [])],
    wirtschaft: stand.wirtschaftNur,
  };
}

/** Schreibt die Auswahl in den Stand (Start-Knopf). `uebenAP` ist die bisherige Einstellung „Prüfungsteil“. */
export function auswahlInStand(s: Lernstand, a: Auswahl): Lernstand {
  return { ...s, uebenAP: a.teil, gebiete: [...a.gebiete], themen: [...a.themen], wirtschaftNur: a.wirtschaft };
}

export function auswahlLeer(a: Auswahl): boolean {
  return !a.gebiete.length && !a.themen.length && !a.wirtschaft;
}

/** A68 (18.12.2026): die eine Zeile über dem zugeklappten Filter am Handy – was gewählt ist.
    Gebiete als Code, „Wirtschaft", Themen mit Namen; ab dem vierten Eintrag „+ n weitere". */
export function auswahlKurz(a: Auswahl): string {
  if (auswahlLeer(a)) return "alles im Teil";
  const teile = [...a.gebiete, ...(a.wirtschaft ? ["Wirtschaft"] : []), ...a.themen.map((k) => k.slice(k.indexOf("|") + 1))];
  return teile.length <= 3 ? teile.join(", ") : `${teile.slice(0, 3).join(", ")} + ${teile.length - 3} weitere`;
}

/** Schaltet einen Eintrag der Mehrfachwahl um (Gebiet „A1“, Thema „M01|…“ oder „wirtschaft“). */
export function umschalten(a: Auswahl, art: "gebiet" | "thema" | "wirtschaft", key: string): Auswahl {
  if (art === "wirtschaft") return { ...a, wirtschaft: !a.wirtschaft };
  const feld = art === "gebiet" ? "gebiete" : "themen";
  const liste = a[feld];
  return { ...a, [feld]: liste.includes(key) ? liste.filter((x) => x !== key) : [...liste, key] };
}

/** Die Gebiete, die der Teil anbietet (AP1: A*, AP2: B*, beide: alle; M9 nie). */
export function gebieteImTeil(teil: Teil): Array<(typeof GEBIETE)[number]> {
  return GEBIETE.filter((g) => g.teil !== "M09" && (teil === "beide" || g.teil === teil.toUpperCase()));
}

export interface ThemaEintrag { key: string; modul: string; thema: string; gebiet: string }

/** Alle Feinthemen je Gebiet aus `THEMA_GEBIET` (der einzigen Zuordnung Thema → Gebiet), sortiert nach Name. */
export function themenJeGebiet(): Record<string, ThemaEintrag[]> {
  const out: Record<string, ThemaEintrag[]> = {};
  for (const [key, gebiet] of Object.entries(THEMA_GEBIET)) {
    if (gebiet === "M9") continue;
    const i = key.indexOf("|");
    (out[gebiet] ??= []).push({ key, modul: key.slice(0, i), thema: key.slice(i + 1), gebiet });
  }
  for (const l of Object.values(out)) l.sort((x, y) => x.thema.localeCompare(y.thema, "de") || x.modul.localeCompare(y.modul));
  return out;
}

export interface Vorschlag { art: "gebiet" | "thema" | "wirtschaft"; key: string; name: string; zusatz: string }

/** Suchfeld: Vorschläge aus Gebieten und Themen des Teils, Groß/klein egal, Treffer am Wortanfang zuerst.
    Nur Einträge mit ziehbaren Fragen (`zahl(key) > 0`) – ein Vorschlag ohne Frage führte ins Leere. */
export function vorschlaege(
  suche: string, teil: Teil, zahl: (art: Vorschlag["art"], key: string) => number, max = 8,
): Vorschlag[] {
  const q = suche.trim().toLocaleLowerCase("de");
  if (!q) return [];
  const alle: Vorschlag[] = [];
  for (const g of gebieteImTeil(teil)) alle.push({ art: "gebiet", key: g.id, name: g.name, zusatz: g.id });
  if (teil !== "ap2") alle.push({ art: "wirtschaft", key: "wirtschaft", name: "Wirtschaft (AP1)", zusatz: "quer" });
  const imTeil = new Set<string>(gebieteImTeil(teil).map((g) => g.id));
  for (const [gb, liste] of Object.entries(themenJeGebiet())) {
    if (!imTeil.has(gb)) continue;
    for (const t of liste) alle.push({ art: "thema", key: t.key, name: t.thema, zusatz: `${gb} · ${t.modul}` });
  }
  const rang = (v: Vorschlag) => {
    const n = v.name.toLocaleLowerCase("de");
    if (n.startsWith(q) || v.zusatz.toLocaleLowerCase("de").startsWith(q)) return 0;
    if (n.split(/[\s&/(),-]+/).some((w) => w.startsWith(q))) return 1;
    return n.includes(q) ? 2 : 3;
  };
  return alle
    .filter((v) => rang(v) < 3 && zahl(v.art, v.key) > 0)
    .sort((a, b) => rang(a) - rang(b) || a.name.localeCompare(b.name, "de"))
    .slice(0, max);
}

/* ---------------------------------------------------------------- Neuladen auf #ueben
   Nutzer-Entscheid 07.12.2026 (Wortlaut): „da möchte ich einen timer drin haben wenn möglich, in den selben
   2 stunden gespeichert und wenn es außerhalb der zeit ist dann neue auswahl“. Also: „Start“ merkt die Zeit;
   wer innerhalb von 2 h auf `#ueben` neu lädt, übt weiter, danach zeigt Üben den Einstieg (vorbelegt).
   Die Zeit steht im Lernstand (`auswahlZeit`, Nutzer-Entscheid 07.12.2026 „In den Lernstand“, Fassung 3 mit
   Migration in `stand.ts` – sonst meldete `pruefe` bei jedem bestehenden Stand „Feld fehlte“). */
export const WEITER_MS = 2 * 60 * 60 * 1000;

/** Übt ein Neuladen weiter? `zeit` = `auswahlZeit` (ms des letzten „Start“, 0 = nie), `jetzt` als Parameter. */
export function weiterUeben(zeit: number, jetzt: number): boolean {
  return zeit > 0 && Number.isFinite(zeit) && jetzt >= zeit && jetzt - zeit < WEITER_MS;
}

/** „Start“: merkt die Zeit im Stand (für `useLernstand.aendere`). */
export function merkeAuswahlZeit<S extends { auswahlZeit: number }>(s: S, jetzt: number): S {
  return { ...s, auswahlZeit: jetzt };
}
