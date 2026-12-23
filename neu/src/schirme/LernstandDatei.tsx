/* Lernstand als Datei und die Sicherungen auf diesem Geraet (Einstellungen → Speicher).
   Aus `Einstellungen.tsx` herausgezogen und ergaenzt mit RO1 (22.12.2026): bis dahin nannte die App ihre
   Sicherungen (E26), gab sie aber nicht heraus, und ein Laden galt auch dann als „übernommen“, wenn der
   Speicher voll war. ⛔ Laden ERSETZT, es mischt nicht (Nutzer-Entscheid 26.09.). */
import { useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import type { StandHaken } from "@/huelle/useLernstand";
import { alsDatei, ausDatei, dateiname, DATEI_GRENZE, rohAlsDatei, type Import } from "@/kern/lernstanddatei";
import { loescheSicherung, sichere, sichererSpeicher, type Sicherung } from "@/kern/stand";
import { bieteDateiAn } from "@/lib/download";

type Bereit = Extract<Import, { ok: true }>;
type Meldung = { art: "fehler" | "ok"; text: string };

/** Ein gelesener Stand WARTET auf die Rueckfrage, bevor er ersetzt. */
function useErsetzen(lernstand: StandHaken, neuLesen: () => void) {
  const [bereit, setBereit] = useState<Bereit | null>(null);
  const [meldung, setMeldung] = useState<Meldung | null>(null);

  function pruefe(r: Import) {
    setBereit(r.ok ? r : null);
    setMeldung(r.ok ? null : { art: "fehler", text: r.fehler });
  }
  function ersetze() {
    if (!bereit) return;
    setBereit(null);
    /* Der bisherige Stand wandert in die Sicherungen (E26) – ein falscher Klick ist so nicht endgueltig.
       Geht das nicht, wird nichts ersetzt: die Rueckfrage hat die Sicherung versprochen. */
    const sp = sichererSpeicher();
    if (sp && !sichere(sp, JSON.stringify(lernstand.stand), "vor dem Laden einer Lernstand-Datei", Date.now())) {
      setMeldung({ art: "fehler", text: "Nichts geändert: Der bisherige Stand ließ sich nicht sichern, der Speicher ist voll. Speichere ihn als Datei und lösche danach alte Sicherungen." });
      return;
    }
    const n = bereit.reparaturen.length;
    const konflikte = lernstand.konflikte;
    lernstand.aendere(() => bereit.stand);
    neuLesen();
    /* Was jetzt wirklich gilt, nicht was beabsichtigt war: die Quelle rechnet synchron, `lernstand` ist noch der alte Stand. */
    const danach = lernstand.quelle.zustand();
    if (danach.konflikte > konflikte) {   // ein anderer Tab hat das Schreiben verhindert (E27 (5))
      setMeldung({ art: "fehler", text: "Nicht übernommen: Ein anderer Tab hatte gerade einen neueren Stand gespeichert. Lade ihn bitte noch einmal." });
    } else if (danach.speicherFehler) {
      setMeldung({ art: "fehler", text: "Geladen, aber nicht gespeichert (Speicher voll oder blockiert). Nach dem Schließen gilt wieder der alte Stand." });
    } else {
      setMeldung({ art: "ok", text: "Lernstand übernommen" + (n ? ` – ${n === 1 ? "eine Stelle" : `${n} Stellen`} repariert.` : ".") });
    }
  }
  return { bereit, meldung, setMeldung, pruefe, ersetze, verwerfe: () => setBereit(null) };
}

function Rueckmeldung({ meldung }: { meldung: Meldung | null }) {
  if (!meldung) return null;
  return <output className={"block text-sm " + (meldung.art === "fehler" ? "text-destructive" : "text-muted-foreground")}>{meldung.text}</output>;
}

/** Tastatur und Vorlesen: eine Rueckfrage bekommt beim Erscheinen den Fokus … */
const fokussiere = (e: HTMLElement | null) => { e?.focus(); };

export function LernstandDatei({ lernstand, neuLesen }: { lernstand: StandHaken; neuLesen: () => void }) {
  const dateiWahl = useRef<HTMLInputElement>(null);
  const wahl = useRef(0);
  const feld = useRef<HTMLFieldSetElement>(null);
  /* … und gibt ihn danach an ihr Feld zurueck, sonst fiele er auf die Seite. */
  const zurueck = () => feld.current?.focus();
  const { bereit, meldung, setMeldung, pruefe, ersetze, verwerfe } = useErsetzen(lernstand, neuLesen);

  async function waehleDatei(e: ChangeEvent<HTMLInputElement>) {
    const datei = e.target.files?.[0];
    e.target.value = "";
    verwerfe();
    if (!datei) return;
    const nr = ++wahl.current;
    if (datei.size > DATEI_GRENZE) { pruefe({ ok: false, fehler: "Die Datei ist zu groß für einen Lernstand." }); return; }
    /* Das Lesen selbst kann scheitern (Datei verschoben, Cloud-Datei ohne Netz). */
    const text = await datei.text().catch(() => null);
    if (nr !== wahl.current) return;   // inzwischen ist eine andere Datei gewaehlt (CR3)
    pruefe(text === null ? { ok: false, fehler: "Die Datei ließ sich nicht lesen." } : ausDatei(text));
  }
  function speichere() {
    const zeitpunkt = Date.now();
    const f = bieteDateiAn(dateiname(zeitpunkt), alsDatei(lernstand.stand, zeitpunkt, __APP_VERSION__), "application/json;charset=utf-8");
    setMeldung(f ? { art: "fehler", text: "Speichern nicht möglich: " + f } : null);
  }

  return (
    <Field data-teil="lernstanddatei" ref={feld} tabIndex={-1} className="outline-none">
      <FieldTitle>Lernstand als Datei</FieldTitle>
      <FieldDescription>
        Der Lernstand liegt nur in diesem Browser. Als Datei nimmst du ihn auf ein anderes Gerät mit
        oder holst ihn nach dem Löschen der Browserdaten zurück.
      </FieldDescription>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={speichere}>
          Lernstand speichern
        </Button>
        <Button size="sm" variant="secondary" onClick={() => dateiWahl.current?.click()}>
          Lernstand laden …
        </Button>
        <input ref={dateiWahl} type="file" accept="application/json,.json" className="hidden"
               aria-label="Lernstand-Datei wählen" onChange={(e) => void waehleDatei(e)} />
      </div>
      {bereit && <ImportRueckfrage bereit={bereit} quelle="die Datei" ersetze={() => { ersetze(); zurueck(); }} abbrechen={() => { verwerfe(); zurueck(); }} />}
      <Rueckmeldung meldung={meldung} />
    </Field>
  );
}

/** Die Rueckfrage vor dem Ersetzen des Lernstands durch eine gelesene Datei oder eine Sicherung. */
function ImportRueckfrage({ bereit, quelle, ersetze, abbrechen }: {
  bereit: Bereit; quelle: string; ersetze: () => void; abbrechen: () => void;
}) {
  return (
    <fieldset ref={fokussiere} tabIndex={-1} aria-label="Lernstand ersetzen?" className="min-w-0 grid gap-2 rounded-md border border-destructive/40 p-3 text-sm">
      <p>
        Den Lernstand auf diesem Gerät durch {quelle} ersetzen
        {bereit.exportiert ? ` (gespeichert am ${new Date(bereit.exportiert).toLocaleString("de-DE")})` : ""}?
        {sichererSpeicher()
          ? " Der bisherige Stand wird vorher auf diesem Gerät gesichert."
          : " Der bisherige Stand kann hier nicht gesichert werden, der Browser blockiert den Speicher. Speichere ihn vorher als Datei."}
        {bereit.reparaturen.length > 0 && ` ${bereit.reparaturen.length === 1 ? "Eine Stelle wird" : `${bereit.reparaturen.length} Stellen werden`} dabei repariert.`}
      </p>
      <div className="flex gap-2">
        <Button size="sm" variant="destructive" onClick={ersetze}>Ersetzen</Button>
        <Button size="sm" variant="secondary" onClick={abbrechen}>Abbrechen</Button>
      </div>
    </fieldset>
  );
}

/** Zeitpunkt, Anlass und Groesse – der Name, unter dem der Lerner eine Sicherung wiederfindet. */
function bezeichnung(s: Sicherung): string {
  const ms = Date.parse(s.zeit);
  const zeit = Number.isNaN(ms) ? "ohne Datum" : new Date(ms).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" });
  return `${zeit} · ${s.grund} · ${Math.max(1, Math.round(s.roh.length / 1024))} KB`;
}

function LoeschRueckfrage({ name, loesche, abbrechen }: { name: string; loesche: () => void; abbrechen: () => void }) {
  return (
    <fieldset ref={fokussiere} tabIndex={-1} aria-label="Sicherung löschen?" className="min-w-0 grid gap-2 rounded-md border border-destructive/40 p-3 text-sm">
      <p>Die Sicherung „{name}“ endgültig löschen? Dein aktueller Lernstand bleibt.</p>
      <div className="flex gap-2">
        <Button size="sm" variant="destructive" onClick={loesche}>Endgültig löschen</Button>
        <Button size="sm" variant="secondary" onClick={abbrechen}>Abbrechen</Button>
      </div>
    </fieldset>
  );
}

export function Sicherungsliste({ lernstand, liste, neuLesen }: {
  lernstand: StandHaken; liste: Sicherung[]; neuLesen: () => void;
}) {
  const { bereit, meldung, setMeldung, pruefe, ersetze, verwerfe } = useErsetzen(lernstand, neuLesen);
  const [loeschen, setLoeschen] = useState<Sicherung | null>(null);
  const feld = useRef<HTMLFieldSetElement>(null);
  const zurueck = () => feld.current?.focus();
  if (liste.length === 0 && !meldung) return null;

  const datei = (s: Sicherung) => rohAlsDatei(s.roh, s.zeit, __APP_VERSION__);
  function speichere(s: Sicherung) {
    const d = datei(s);
    const f = bieteDateiAn(d.name, d.text, d.mime);
    setMeldung(f ? { art: "fehler", text: "Speichern nicht möglich: " + f } : null);
  }
  function hole(s: Sicherung) {
    setLoeschen(null);
    const d = datei(s);
    pruefe(d.name.endsWith(".json") ? ausDatei(d.text) : { ok: false, fehler: "Diese Sicherung ist nicht lesbar. Als Datei speichern geht trotzdem." });
  }
  function loesche(s: Sicherung) {
    setLoeschen(null);
    setMeldung(loescheSicherung(s) ? null : { art: "fehler", text: "Löschen nicht möglich." });
    neuLesen();
  }

  return (
    <Field data-teil="sicherungen" ref={feld} tabIndex={-1} className="outline-none">
      {liste.length > 0 && (
        <ul className="grid gap-3 text-sm">
          {liste.map((s, i) => {
            const name = bezeichnung(s);
            return (
              // oxlint-disable-next-line react/no-array-index-key -- zwei Sicherungen koennen denselben Zeitpunkt tragen; die Zeilen haben keinen eigenen Zustand
              <li key={`${s.zeit}-${i}`} className="grid gap-1.5">
                <span className="text-muted-foreground">{name}</span>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" aria-label={`Sicherung als Datei: ${name}`} onClick={() => speichere(s)}>Als Datei</Button>
                  <Button size="sm" variant="secondary" aria-label={`Sicherung zurückholen: ${name}`} onClick={() => hole(s)}>Zurückholen …</Button>
                  <Button size="sm" variant="secondary" aria-label={`Sicherung löschen: ${name}`} onClick={() => { verwerfe(); setLoeschen(s); }}>Löschen …</Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {bereit && <ImportRueckfrage bereit={bereit} quelle="diese Sicherung" ersetze={() => { ersetze(); zurueck(); }} abbrechen={() => { verwerfe(); zurueck(); }} />}
      {loeschen && <LoeschRueckfrage name={bezeichnung(loeschen)} loesche={() => { loesche(loeschen); zurueck(); }} abbrechen={() => { setLoeschen(null); zurueck(); }} />}
      <Rueckmeldung meldung={meldung} />
    </Field>
  );
}
