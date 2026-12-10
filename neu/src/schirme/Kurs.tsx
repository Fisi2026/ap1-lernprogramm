/* ============================================================================
   KURS – der Lehrtext in der App (A67, E094). Adresse `#kurs` (Uebersicht) und `#kurs=3.1` (Modul 03, Sprung auf 3.1).
   ⛔ Ein Ziel, das es nicht gibt, sagt es selbst (Lehre N8) und faellt NICHT still auf die Startseite.
   ⚠️ Die Ueberschrift des Ziels bekommt den Fokus (Bildschirmleser); `App.tsx` laesst dafuer die h1 aus.
   ============================================================================ */
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { abschnitte } from "@/kern/kursmd";
import { KursAbschnitte } from "./KursAbschnitte";
import { KURS, modulText } from "./kursmodul";
import { zurueck } from "@/huelle/useRoute";

type GeheZu = (b: "kurs" | "start", frageId?: string | null, ziel?: string) => void;

const MODULE = Object.keys(KURS).sort();

function modulTitel(md: string): string {
  const m = /^#\s+(.*)$/m.exec(md);
  return (m?.[1] ?? "").replace(/\s*\{#[^}]*\}\s*$/, "").trim();
}

/** "3.1" → { modul: "03", id: "kurs-3-1" }, sonst null. */
function lese(ziel: string): { modul: string; id: string } | null {
  const m = /^(\d)\.(\d)$/.exec(ziel);
  return m ? { modul: `0${m[1]}`, id: `kurs-${m[1]}-${m[2]}` } : null;
}

/* Sprung: nach dem Zeichnen zur Ueberschrift, Fokus, Ring 2,5 s; ohne weiches Scrollen bei `prefers-reduced-motion`. */
function useSprung(zid: string | null, da: boolean): void {
  useEffect(() => {
    if (!zid || !da) return undefined;
    const el = document.getElementById(zid);
    if (!el) return undefined;
    const ruhig = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView?.({ behavior: ruhig ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
    const ring = ["ring-2", "ring-primary", "rounded", "outline-none"];
    el.classList.add(...ring);
    const t = window.setTimeout(() => el.classList.remove(...ring), 2500);
    return () => { window.clearTimeout(t); el.classList.remove(...ring); };
  }, [zid, da]);
}

function Uebersicht({ onSprung }: { onSprung: (a: string) => void }) {
  const md = (m: string) => modulText(m) ?? "";
  return (
    <nav aria-label="Module" className="grid gap-4">
      {MODULE.map((m) => (
        <section key={m} className="grid gap-1.5">
          <h2 className="text-base font-semibold text-foreground">{modulTitel(md(m)) || `Modul ${m}`}</h2>
          <ul className="flex flex-wrap gap-1.5">
            {abschnitte(md(m)).map((a) => (
              <li key={a.id}>
                <Button type="button" variant="ghost" size="sm" className="h-auto whitespace-normal py-1 text-left"
                        onClick={() => onSprung(a.nummer)}>{a.nummer} {a.titel}</Button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}

export function Kurs({ ziel, geheZu }: { ziel: string | null; geheZu: GeheZu }) {
  const z = ziel ? lese(ziel) : null;
  const md = z ? modulText(z.modul) : undefined;
  const zid = z?.id ?? null;
  const da = !!z && !!md && abschnitte(md).some((a) => a.id === z.id);

  useSprung(zid, da);

  const springe = (a: string) => geheZu("kurs", null, a);

  return (
    <div className="min-h-0 overflow-y-auto p-5" data-teil="kurs">
      <div className="mx-auto grid max-w-[72ch] gap-4">
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => zurueck(geheZu)}>Zurück</Button>
          {ziel !== null && <Button type="button" variant="outline" size="sm" onClick={() => geheZu("kurs")}>Alle Module</Button>}
        </div>
        {ziel !== null && !da && (
          <p role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-foreground">
            Abschnitt {ziel} gibt es nicht.
          </p>
        )}
        {z && da
          ? <KursAbschnitte modul={z.modul} onSprung={springe} />
          : <Uebersicht onSprung={springe} />}
      </div>
    </div>
  );
}
