/** Umlaute und ß eines KLEIN geschriebenen Textes ausschreiben („ü“ → „ue“): am Handy tippt man sie oft so.
    Eine Stelle fuer Freitext, Luecken und Abkuerzungen (CK1, 23.12.2026). */
export const ohneUmlaute = (klein: string): string =>
  klein.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
