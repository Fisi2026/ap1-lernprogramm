/* DATENSCHUTZHINWEIS (Audit 26.09.2026, AUD-A2; Art. 13 DSGVO).
   Inhalt vom Nutzer freigegeben am 26.09.2026 (Verantwortlicher: „J. Winterberg", web.de-Adresse).
   ⛔ Die Fristen stehen hier als Text – `datenschutz.jsdom.test.tsx` vergleicht sie mit
      `AUFBEWAHRUNG` in server/api.ts. Den Server hier zu importieren zoege alle Kennungen
      ins Buendel.
   ⛔ Wer an Melden, Fehlerbericht, Worker oder Hosting etwas aendert, liest diesen Text mit. */
import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import { FRIST_TEXT, VERANTWORTLICH, WIEDERHERSTELLUNG_TAGE } from "@/kern/datenschutz";

function AnDenServer() {
  return (
    <Field data-teil="datenschutz-server">
      <FieldTitle>An den Server – nur wenn es ausgelöst wird</FieldTitle>
      <FieldDescription>
        „Frage melden“: Frage-Kennung, Grund, dein Text, App-Version, Zeitpunkt und eine zufällige
        Gerätekennung (nur gegen Massen-Meldungen). Kein Name. Offene Meldungen werden
        nach {FRIST_TEXT.offenTage} Tagen gelöscht, erledigte nach {FRIST_TEXT.erledigtTage} Tagen ab
        Erledigung. Schreib nichts Persönliches in den Text.
      </FieldDescription>
      <FieldDescription>
        Absturzbericht (automatisch, wenn ein Bereich abstürzt): Bereich, Fehlermeldung und Stelle im Programm
        (ohne Kennung der Frage), App-Version, Zeitpunkt, Gerätekennung. Gelöscht nach {FRIST_TEXT.fehlerTage} Tagen.
      </FieldDescription>
      <FieldDescription>
        Die Gerätekennung wird schon beim täglichen Aufräumen nach {FRIST_TEXT.geraetTage} Tag gelöscht, die Meldung
        oder der Bericht bleibt ohne sie stehen. Gelöschte Daten lassen sich noch bis zu {WIEDERHERSTELLUNG_TAGE} Tage über die
        Datenbank-Wiederherstellung (Cloudflare D1 Time Travel) rekonstruieren.
      </FieldDescription>
    </Field>
  );
}

export function DatenschutzHinweis() {
  return (
    <>
      <Field>
        <FieldTitle>Verantwortlich</FieldTitle>
        <FieldDescription>
          {VERANTWORTLICH.name},{" "}
          <a className="underline underline-offset-2" href={`mailto:${VERANTWORTLICH.mail}`}>{VERANTWORTLICH.mail}</a>
        </FieldDescription>
      </Field>
      <Field>
        <FieldTitle>Auf diesem Gerät</FieldTitle>
        <FieldDescription>
          Lernstand, eigene Notizen und Einstellungen liegen nur im Speicher dieses Browsers – sie gehen an keinen Server.
        </FieldDescription>
      </Field>
      <AnDenServer />
      <Field>
        <FieldTitle>Hosting</FieldTitle>
        <FieldDescription>
          Cloudflare, Inc. (USA, zertifiziert nach dem EU-U.S. Data Privacy Framework) liefert die App aus
          und verarbeitet dabei technisch deine IP-Adresse, auch um zu viele Anfragen abzuwehren. Die App selbst
          speichert keine IP-Adresse.
        </FieldDescription>
      </Field>
      <Field>
        <FieldTitle>Rechtsgrundlage und Rechte</FieldTitle>
        <FieldDescription>
          Berechtigtes Interesse an einer funktionierenden, fehlerarmen Lern-App (Art. 6 Abs. 1 lit. f DSGVO).
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung und Widerspruch
          (Art. 15–21 DSGVO) – per E-Mail an die Adresse oben – und auf Beschwerde bei einer
          Datenschutz-Aufsichtsbehörde.
        </FieldDescription>
      </Field>
    </>
  );
}
