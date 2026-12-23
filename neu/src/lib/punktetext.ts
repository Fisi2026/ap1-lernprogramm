/** Punkte und Prozente für die Anzeige: höchstens zwei Nachkommastellen, deutsch mit Komma („10,7“ statt „10.7“, X13). */
export const punkteText = (n: number): string => String(Math.round(n * 100) / 100).replace(".", ",");
