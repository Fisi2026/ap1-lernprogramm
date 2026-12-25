/* Eine Textdatei zum Speichern anbieten — wie `downloadDatei` in app_frage.js.
   ⚠️ Ein Fehler wird zurueckgegeben, nicht per alert() gemeldet: der Aufrufer
      zeigt ihn dort an, wo geklickt wurde. */
/* X13 (23.12.2026): Safari auf iPhone und iPad fragt vor dem Laden nach und liest die Adresse erst danach. Wurde sie sofort
   freigegeben, scheitert das Speichern ohne Meldung in der App. Beleg: https://developer.apple.com/forums/thread/700639 */
const FREIGABE_MS = 60_000;

export function bieteDateiAn(name: string, text: string, mime = "text/plain;charset=utf-8"): string | null {
  try {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), FREIGABE_MS);
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}
