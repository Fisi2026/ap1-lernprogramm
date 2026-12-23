# Kurzseite 06 – IT-Sicherheit und Datenschutz

Neun Themen, je etwa 5 Minuten, am Ende ein Teil nur für die AP2. Hier steht das Wichtigste. Ausführlich steht es in Kurs 06.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 6.1 Schutzziele und Maßnahmen (Kurs 6.1)

| Schutzziel | Verletzt, wenn | Maßnahme |
|---|---|---|
| **Vertraulichkeit** (Confidentiality) | Unbefugte **lesen** | Verschlüsselung, Zugriffsrechte |
| **Integrität** (Integrity) | jemand unbefugt **ändert** | Hashwert, digitale Signatur |
| **Verfügbarkeit** (Availability) | Berechtigte **kommen nicht heran** | Backup, Ersatzgerät, Überwachung |

Oft daneben genannt: **Authentizität** (der Absender ist echt) und **Verbindlichkeit** (niemand kann sein Handeln abstreiten). Zu den drei CIA-Zielen gehören sie nicht.

**TOM: technische und organisatorische Maßnahmen (Art. 32 DSGVO).** Sie müssen zum Risiko passen.

| | Technisch | Organisatorisch |
|---|---|---|
| Wirkt durch | Gerät, Programm, Schloss | Regeln und Menschen |
| **Vorbeugend** (präventiv) | Firewall, Verschlüsselung | Schulung, Passwort-Richtlinie |
| **Danach** (reaktiv) | Backup zurückspielen | Notfallplan anwenden |

**Zwei Beauftragte**

| | IT-Sicherheitsbeauftragter | Datenschutzbeauftragter (DSB) |
|---|---|---|
| Schützt | alle Informationen des Betriebs | Daten von **Personen** |
| Pflicht? | meist freiwillig | in der Regel ab **20 Personen**, die ständig automatisiert Personendaten verarbeiten; bei heiklen Daten in großem Umfang auch darunter |

⚠️ **Typische Fallen**
- Beauftragte für verantwortlich halten. Sie beraten und überwachen, verantwortlich bleibt das Unternehmen.
- Richtlinie und Technik verwechseln: Die Passwort-**Richtlinie** ist organisatorisch, die automatische **Prüfung** der Länge ist technisch.

**Merkhilfe:** **CIA** = **C**onfidentiality, **I**ntegrity, **A**vailability.

**Frag dich ab**
1. Ransomware verschlüsselt den Dateiserver, niemand kommt mehr an die Dateien. Welches Ziel ist vor allem verletzt? → Verfügbarkeit
2. Jemand ändert heimlich eine Kontonummer. Welches Ziel? → Integrität
3. Ist eine Schulung technisch oder organisatorisch? → organisatorisch

## 6.1 Schadsoftware und Virenschutz (Kurs 6.1)

| Art | Kennzeichen |
|---|---|
| **Virus** | hängt an einer Datei, braucht jemanden, der sie öffnet |
| **Wurm** | verbreitet sich **von selbst** über das Netz |
| **Trojaner** | tarnt sich als nützliches Programm |
| **Ransomware** | verschlüsselt Daten und fordert Lösegeld |

| Erkennung | Wie | Schwäche |
|---|---|---|
| **Signatur** | Vergleich mit bekannten Mustern | übersieht Neues |
| **Heuristik** | verdächtige Merkmale im Code | Fehlalarme |
| **Verhalten** | beobachtet laufende Programme | reagiert erst, wenn das Programm schon läuft |

- **Echtzeitschutz** prüft jede Datei beim Zugriff. Der **geplante Scan** durchsucht regelmäßig alles.
- **Quarantäne:** Der Fund wird weggesperrt, nicht gleich gelöscht. So lässt sich ein Fehlalarm zurücknehmen.
- Signaturen müssen automatisch aktuell bleiben.

**Gerät befallen? So gehst du vor**
1. Vom Netz trennen: Kabel ziehen, WLAN aus.
2. Sofort melden.
3. **Nicht** neu starten und **nicht sofort** neu aufsetzen. Erst Spuren sichern.
4. Ursache beseitigen, dann aus einem sauberen Backup wiederherstellen.
5. Dokumentieren und daraus lernen.

⚠️ **Typische Fallen**
- Lösegeld zahlen. Niemand garantiert, dass die Daten zurückkommen.
- Virenschutz für ausreichend halten. Updates, Backup und Schulung braucht es trotzdem.

**Merkhilfe:** Der **W**urm **w**andert allein. Der Virus fährt per Datei mit.

**Frag dich ab**
1. Welches Verfahren findet nur bekannte Schadsoftware? → die Signaturerkennung
2. Auf einem PC werden plötzlich massenhaft Dateien umbenannt. Was tust du zuerst? → vom Netz trennen und melden
3. Warum Quarantäne statt Löschen? → Ein Fehlalarm lässt sich rückgängig machen.

## 6.1 Angriffe auf Menschen (Kurs 6.1)

**Social Engineering:** Der Angreifer umgeht die Technik und bringt einen Menschen dazu, etwas preiszugeben oder zu tun. Er nutzt Autorität, Zeitdruck, Vertrauen, Hilfsbereitschaft und Neugier.

| Angriff | Daran erkennst du ihn |
|---|---|
| **Phishing** | gefälschte Mail an **viele**, unpersönlich |
| **Spear-Phishing** | **gezielt** an eine Person, mit echten Einzelheiten |
| **CEO-Fraud** | angeblicher Chef will eine sofortige Überweisung, „streng vertraulich“ |
| **Pretexting** | erfundene Rolle, zum Beispiel „Ich bin vom IT-Support“ |
| **Baiting** | Köder, zum Beispiel ein USB-Stick auf dem Parkplatz |
| **Shoulder Surfing** | jemand schaut dir beim Tippen zu |
| **Tailgating** | jemand schlüpft hinter dir durch die Tür |

**Smishing** kommt per SMS, **Vishing** per Telefon.

**Phishing-Mail: fünf Merkmale**
1. Absenderadresse weicht leicht ab
2. Zeitdruck oder Drohung
3. Link führt woandershin, als der Text sagt (Maus darüberhalten, nicht klicken); verdächtiger Anhang
4. unpersönliche Anrede
5. Sprachfehler

Eine fehlerfreie Mail mit richtiger Adresse ist kein Beweis für Echtheit. Absender lassen sich fälschen.

**Richtig reagieren:** nicht klicken, nicht antworten → über einen **bekannten** Kontaktweg nachfragen, nicht über die Nummer aus der Mail → der IT melden. Schon geklickt oder Passwort eingegeben: **sofort melden und Passwort ändern**.

**Im Betrieb hilft:** Schulung, Phishing-Übungen ohne Bloßstellen, vier Augen bei Zahlungen, Rückrufregel, Besucherausweise, aufgeräumter Schreibtisch (Clean Desk), Blickschutzfilter.

⚠️ **Typische Fallen**
- Eine Firewall als wichtigsten Schutz nennen. Am wichtigsten sind Schulung und klare Regeln.
- Die Mail nur löschen. Dann bleiben die Kollegen ungewarnt.

**Merkhilfe:** Phishing = Netz auswerfen. **Spear** = Speer, ein Ziel.

**Frag dich ab**
1. Die Mail nennt deinen Namen und dein laufendes Projekt. Welcher Angriff? → Spear-Phishing
2. Was schützt besonders gegen CEO-Fraud? → vier Augen bei Zahlungen und Rückruf unter bekannter Nummer
3. Nenne drei Merkmale einer Phishing-Mail. → zum Beispiel falsche Absenderadresse, Zeitdruck, unpersönliche Anrede

## 6.1 Datenschutz: Daten, Grundsätze, Rechte (Kurs 6.1)

**Personenbezogen** ist alles, was zu einem bestimmbaren **Menschen** gehört: Name, Adresse, Kfz-Kennzeichen, IP-Adresse. Reine Firmendaten zählen nicht dazu.

**Besonders geschützt (Art. 9 DSGVO):** zum Beispiel Gesundheit, Religion, Gewerkschaft, Biometrie zur Erkennung. Grundsätzlich verboten, außer eine Ausnahme erlaubt es.

| Wichtige Grundsätze (Art. 5) | Kurz gesagt |
|---|---|
| **Rechtmäßigkeit** | Es gibt eine Rechtsgrundlage, zum Beispiel Vertrag, Gesetz, Einwilligung oder berechtigtes Interesse |
| **Zweckbindung** | nur für den genannten Zweck |
| **Datenminimierung** | nur so viel wie nötig |
| **Speicherbegrenzung** | löschen, wenn der Zweck entfällt und keine Aufbewahrungspflicht besteht |

**Einwilligung:** freiwillig, für einen bestimmten Zweck, informiert, eindeutig. Ein vorangekreuztes Kästchen reicht nicht. Sie ist **jederzeit widerrufbar**, der Widerruf gilt für die Zukunft. Der Betrieb muss sie nachweisen können und darf einen Vertrag nicht von einer unnötigen Einwilligung abhängig machen (Kopplungsverbot).

**Rechte der Betroffenen**

| Recht | Inhalt |
|---|---|
| **Auskunft** | Welche Daten, wozu, woher, an wen, wie lange? Antwort binnen **eines Monats** |
| **Berichtigung** | Falsches korrigieren |
| **Löschung** | „Recht auf Vergessenwerden“ |
| **Einschränkung** | speichern ja, nutzen nein |
| **Übertragbarkeit** | eigene Daten in maschinenlesbarem Format mitnehmen |
| **Widerspruch** | zum Beispiel gegen Direktwerbung |

| | Anonymisiert | Pseudonymisiert |
|---|---|---|
| Rückweg zur Person | nein | ja, mit getrennt gelagertem Schlüssel |
| Gilt die DSGVO? | nein | **ja** |
| Beispiel | „5 Kunden kauften X“ | Kundennummer statt Name |

**Geltung:** Die DSGVO gilt direkt in der ganzen EU, das BDSG ergänzt sie. Sie gilt auch für Anbieter von außerhalb, wenn sie Menschen in der EU Waren oder Dienste anbieten oder ihr Verhalten beobachten.

⚠️ **Typische Fallen**
- Rechnungen auf Wunsch sofort löschen. Die gesetzliche Aufbewahrung geht vor.
- Die Einwilligung für die einzige Rechtsgrundlage halten.

**Merkhilfe:** **Pseudo**nym = Künstlername. Jemand weiß, wer dahintersteckt.

**Frag dich ab**
1. Eine Liste enthält Kundennummern statt Namen, die Zuordnung gibt es noch. Gilt die DSGVO? → Ja, das ist nur pseudonymisiert.
2. Ein Newsletter-Formular verlangt das Geburtsdatum ohne Grund. Welcher Grundsatz ist verletzt? → Datenminimierung
3. Wie schnell musst du auf eine Auskunft antworten? → binnen eines Monats, in schwierigen Fällen verlängerbar

## 6.1 Datenpanne und Dienstleister (Kurs 6.1)

**Beispiel:** Ein unverschlüsseltes Notebook mit Kundendaten ist weg.

| Wem melden | Wann |
|---|---|
| **Aufsichtsbehörde** (Art. 33) | unverzüglich, möglichst binnen **72 Stunden ab Bekanntwerden**. Entfällt nur, wenn ein Risiko unwahrscheinlich ist |
| **Betroffenen** (Art. 34) | unverzüglich, wenn das Risiko für sie **hoch** ist |

**Ablauf:** intern melden → eindämmen → Risiko bewerten → Behörde → bei hohem Risiko Betroffene → dokumentieren. **Jede** Panne wird dokumentiert, auch eine ohne Meldepflicht.

**Verschlüsselung hilft:** Auf einem voll verschlüsselten Gerät sind die Daten nicht lesbar, solange der Schlüssel sicher ist. Dann entfällt oft die Meldung. Ein Anmeldepasswort allein genügt nicht, denn die Festplatte lässt sich ausbauen.

**Auftragsverarbeitung (Art. 28):** Verarbeitet ein Dienstleister Personendaten für dich (Cloud, Newsletter), brauchst du einen **AVV** (Auftragsverarbeitungsvertrag). Verantwortlich bleibt der **Auftraggeber**.

**Drittland** = außerhalb von EU und EWR. Dann braucht es **zusätzlich** einen Angemessenheitsbeschluss der EU-Kommission oder Garantien wie **Standardvertragsklauseln**. Bei den USA gilt der Beschluss nur für Anbieter mit Zertifikat nach dem EU-US Data Privacy Framework.

**DSFA (Datenschutz-Folgenabschätzung, Art. 35):** Pflicht **vor** dem Start, wenn eine Verarbeitung voraussichtlich ein hohes Risiko bringt, zum Beispiel umfangreiche Videoüberwachung.

⚠️ **Typische Fallen**
- Die 72 Stunden ab dem Verlust zählen. Sie laufen ab dem **Bekanntwerden**.
- Einen Vertrag über Geheimhaltung oder Servicezeiten (SLA) für einen AVV halten.
- Einen US-Anbieter für generell verboten halten. Er ist möglich, aber nie ohne Prüfung.

**Merkhilfe:** 72 Stunden = **drei Tage**, auch am Wochenende.

**Frag dich ab**
1. Das Notebook verschwand am Freitag, bemerkt wurde es am Montag um 9 Uhr. Bis wann melden? → unverzüglich, möglichst bis Donnerstag, 9 Uhr
2. Eine Firma lässt ihren Newsletter von einem Dienstleister verschicken. Welcher Vertrag? → ein AVV
3. Ein Notebook mit Kundendaten ist weg. Unter welcher Bedingung musst du die Kunden informieren? → wenn das Risiko für sie hoch ist

## 6.2 und 6.3 Schutzbedarf, IT-Grundschutz und Risiko (Kurs 6.2 und 6.3)

**Schutzbedarf:** Wie schlimm wäre der Schaden? Bewertet wird **jedes Schutzziel einzeln**, mit Begründung.

| Stufe | Schaden |
|---|---|
| **normal** | überschaubar |
| **hoch** | beträchtlich |
| **sehr hoch** | bedroht die Existenz |

**Vom Programm zum Server**

| Regel | Bedeutung | Beispiel |
|---|---|---|
| **Maximumprinzip** | der höchste Wert zählt | normal, hoch, normal → Server: **hoch** |
| **Kumulationseffekt** | viele kleine Schäden ergeben einen großen | 30 Anwendungen „normal“ → Server womöglich **hoch** |
| **Verteilungseffekt** | mehrere Systeme teilen die Last | zwei gespiegelte Server → bei der Verfügbarkeit je Server weniger |

**Reihenfolge im IT-Grundschutz des BSI** (Bundesamt für Sicherheit in der Informationstechnik)
1. **Strukturanalyse:** Was haben wir?
2. **Schutzbedarfsfeststellung:** Wie wichtig ist es?
3. **Modellierung:** Welche Bausteine passen? Beispiel: SYS.2.1 für den Büro-PC.
4. **Grundschutz-Check:** Was ist erfüllt, was fehlt?
5. Bei erhöhtem Bedarf: **Risikoanalyse**
6. Fehlendes umsetzen

**Bausteine** gibt es für Abläufe (zum Beispiel CON für Datensicherung) und für Technik (zum Beispiel APP für Programme, SYS für Rechner, NET für Netze, INF für Räume). Jeder stellt **Basis-** und **Standard-Anforderungen**, dazu welche für **erhöhten Schutzbedarf**.

**ISMS:** das Managementsystem für Informationssicherheit. Ein dauerhafter Prozess nach PDCA, Norm **ISO/IEC 27001**. Es ist keine Software.

> **Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe**

**Beispiel:** 5 % im Jahr × 40.000 € = **2.000 € pro Jahr**.

| | geringer Schaden | hoher Schaden |
|---|---|---|
| **oft** | vermindern | sofort behandeln |
| **selten** | akzeptieren | vermeiden oder übertragen |

| Strategie | Beispiel |
|---|---|
| **Vermeiden** | den alten Dienst abschalten |
| **Vermindern** | Updates, Schulung, Filter |
| **Übertragen** | Versicherung |
| **Akzeptieren** | bewusst tragen und dokumentieren |

⚠️ **Typische Fallen**
- Beim Schutzbedarf die Wahrscheinlichkeit einrechnen. Sie gehört erst zur Risikoanalyse.
- Mit den Maßnahmen beginnen. Zuerst kommt die Bestandsaufnahme.

**Merkhilfe:** Was habe ich? Wie wichtig? Welcher Baustein? Was fehlt?

**Frag dich ab**
1. Auf einem Server laufen Kantinenplan (normal) und Personalakten (hoch). Schutzbedarf? → hoch, Maximumprinzip
2. Ein Ausfall kostet 15.000 € und kommt mit 20 % im Jahr. Risiko? → 0,2 × 15.000 € = 3.000 € pro Jahr
3. Ihr schließt eine Versicherung gegen Brand ab. Welche Strategie? → übertragen

## 6.4 Datensicherung (Kurs 6.4)

| Verfahren | Sichert | Zum Zurückholen nötig |
|---|---|---|
| **Voll** | alles | nur diese eine |
| **Differenziell** | alles seit der letzten **Voll**sicherung, wächst täglich | Voll + **letzte** differenzielle |
| **Inkrementell** | alles seit der letzten Sicherung **egal welcher Art** | Voll + **alle** inkrementellen seitdem, in richtiger Reihenfolge |

**Beispiel:** Jeden Sonntag Vollsicherung mit 200 GB, Montag bis Freitag ändern sich täglich andere 20 GB. Der Bestand bleibt gleich groß.

| | Differenziell | Inkrementell |
|---|---|---|
| Mo bis Fr | 20 + 40 + 60 + 80 + 100 = 300 GB | 5 × 20 = 100 GB |
| Belegt mit Vollsicherung | **500 GB** | **300 GB** |
| Zurückholen nach Freitag | 2 Sicherungen: 200 + 100 = 300 GB | 6 Sicherungen: 200 + 5 × 20 = 300 GB |

Also: Differenziell ist schneller zurückgeholt, inkrementell spart Platz.

**Mit Aufbewahrung:** Speicher je Woche × Zahl der Wochen. Inkrementell vier Wochen lang: 4 × 300 GB = 1.200 GB = 1,2 TB.

**3-2-1-Regel:** **3** Kopien (Original und zwei Sicherungen), **2** Medienarten, **1** außer Haus. Was das Haus verlässt, wird verschlüsselt.

| Begriff | Frage | Bestimmt |
|---|---|---|
| **RPO** | Wie viele Daten dürfen höchstens fehlen? | wie oft gesichert wird |
| **RTO** | Wie lange darf der Ausfall höchstens dauern? | wie schnell alles zurück sein muss |

**Generationen:** **Sohn** täglich, **Vater** wöchentlich, **Großvater** monatlich. So kommst du auch an ältere Stände.

- **Offline-Kopie:** Eine Sicherung ist vom Netz getrennt. Ransomware verschlüsselt sonst auch den Netzwerkspeicher (NAS).
- **Rücksicherung testen:** regelmäßig und mit Protokoll. Sonst merkst du Fehler erst im Ernstfall.
- **Snapshot:** schneller Zwischenstand auf **demselben** System. Er ersetzt kein Backup.

⚠️ **Typische Fallen**
- Die differenzielle Sicherung jeden Tag gleich groß rechnen. Sie wächst.
- Belegten Speicher und die Menge zum Zurückholen verwechseln. Lies genau, wonach gefragt ist.
- Mit einer Sicherung pro Nacht ein RPO von einer Stunde versprechen.

**Merkhilfe:** R**P**O: **P**oint = bis zu welchem Punkt sind die Daten weg? R**T**O: **T**ime = wie lange Stillstand?

**Frag dich ab**
1. Vollsicherung am Sonntag, dann inkrementell. Ausfall am Donnerstag vor der Sicherung. Was brauchst du? → Voll, Montag, Dienstag, Mittwoch
2. Dasselbe differenziell? → Voll und Mittwoch
3. Höchstens zwei Stunden Daten dürfen fehlen. Welcher Wert ist das und was folgt daraus? → RPO 2 Stunden, also mindestens alle zwei Stunden sichern

## 6.4 Anmelden, Rechte und Passwörter (Kurs 6.1 und 6.4)

| Kontrolle | Wohin | Beispiel |
|---|---|---|
| **Zutritt** | ins Gebäude, in den Raum | Ausweiskarte, Schlüssel |
| **Zugang** | ins System | Passwort, Fingerabdruck |
| **Zugriff** | auf die Daten | Rechte am Ordner |

**Authentifizierung:** Wer bist du? **Autorisierung:** Was darfst du?

| Faktor | Beispiel |
|---|---|
| **Wissen** | Passwort, PIN |
| **Besitz** | Smartphone, Chipkarte, Token |
| **Biometrie** | Fingerabdruck, Gesicht |

**2FA** heißt: zwei **verschiedene** Faktoren. Passwort + PIN ist keine 2FA, denn beides ist Wissen.

**Gute Passwörter**
- mindestens 12 Zeichen, Länge geht vor Sonderzeichen
- für jeden Dienst ein eigenes, am besten mit **Passwort-Manager**
- wechseln nur bei Anlass, nicht nach Kalender
- im System nur **gehasht mit Salt** gespeichert (Prüfwert statt Passwort, dazu ein Zufallswert je Benutzer), mit einem langsamen Verfahren wie bcrypt oder Argon2
- **Passkey** als Ersatz: kein Passwort nötig, schützt vor Phishing

**Rechte**
- **Least Privilege:** so viele Rechte wie nötig, so wenige wie möglich.
- **RBAC:** Rechte hängen an der Rolle („Buchhaltung“), nicht an der Person.
- **Netzfreigabe und NTFS** (Rechte im Windows-Dateisystem): Über das Netz gilt das jeweils **strengere** Recht.

⚠️ **Typische Falle:** Du kannst dich anmelden, aber einen Ordner nicht öffnen. Das ist die Kontrolle des **Zugriffs**, nicht des Zugangs.

**Merkhilfe:** Zu**tritt** = eintreten. Zu**gang** = ins System gehen. Zu**griff** = nach Daten greifen.

**Frag dich ab**
1. Karte für den Serverraum: Zutritt, Zugang oder Zugriff? → Zutritt
2. Passwort und Code aus der App auf dem Smartphone. Ist das 2FA? → Ja, Wissen und Besitz.
3. Die Freigabe erlaubt „Ändern“, NTFS nur „Lesen“. Was gilt über das Netz? → Lesen

## 6.4 Verschlüsseln, Härten, Personal Firewall (Kurs 6.4)

| | Symmetrisch | Asymmetrisch |
|---|---|---|
| Schlüssel | **ein** gemeinsamer | **Paar**: öffentlich und privat |
| Tempo | schnell | langsam |
| Beispiel | AES | RSA |
| Problem | Wie kommt der Schlüssel sicher zum anderen? | für große Datenmengen zu langsam |

**Hybrid** verbindet beides, zum Beispiel TLS, die Verschlüsselung hinter HTTPS: asymmetrisch, um den Server zu prüfen und den Schlüssel zu vereinbaren, symmetrisch für die Daten.

| Ziel | Absender nimmt | Empfänger nimmt |
|---|---|---|
| **Verschlüsseln** | **öffentlichen** Schlüssel des Empfängers | eigenen privaten |
| **Signieren** | eigenen **privaten** Schlüssel | öffentlichen Schlüssel des Absenders |

- **Hashwert:** Fingerabdruck einer Datei, nicht umkehrbar. Kleine Änderung, völlig anderer Wert. Zeigt Veränderungen.
- **Digitale Signatur:** Der Absender bildet den Hashwert und signiert ihn mit seinem privaten Schlüssel. Der Empfänger prüft mit dem öffentlichen und vergleicht. Das belegt Absender und Unverändertheit. Sie macht den Inhalt **nicht geheim**.
- **Zertifikat:** Eine Zertifizierungsstelle (CA) bestätigt, wem ein öffentlicher Schlüssel gehört.

| Unsicher | Sicherer Ersatz |
|---|---|
| Telnet | **SSH** (Port 22) |
| HTTP | **HTTPS** (Port 443) |
| FTP | **SFTP** oder FTPS |
| POP3, IMAP | **POP3S** (995), **IMAPS** (993) |

**Härten** heißt: das System auf das Nötige verkleinern. Unnötige Dienste und Ports aus, Updates einspielen, Standardpasswörter ersetzen, wenige Rechte, Protokolle auswerten.

**Security by Design:** Sicherheit von der ersten Planung an. **Security by Default:** sicher voreingestellt ab Werk. Beim Datenschutz heißt das Paar **Privacy by Design** und **Privacy by Default** (Art. 25 DSGVO).

**Personal Firewall:** läuft auf dem einzelnen PC und kennt die **Programme**. Ein Programm vom Internet aussperren: **ausgehende** Regel, Programm wählen, **blockieren**. Ab Werk sperrt die Windows-Firewall eingehende Verbindungen und erlaubt ausgehende. Grundsatz **Deny by default:** erst alles verbieten, dann nur Nötiges erlauben. Bei der Windows-Firewall geht Blockieren vor Zulassen.

⚠️ **Typische Fallen**
- Mit dem eigenen privaten Schlüssel „verschlüsseln“, damit nur der Empfänger liest. Dafür nimmst du **seinen öffentlichen**.
- Den privaten Schlüssel verschicken. Er bleibt immer bei dir.
- Ein selbstsigniertes Zertifikat auf einer öffentlichen Webseite nutzen. Browser warnen davor.

**Merkhilfe:** Der öffentliche Schlüssel ist ein Briefkasten: Jeder wirft ein, nur du öffnest.

**Frag dich ab**
1. Anna schickt Ben eine geheime Datei, asymmetrisch. Welcher Schlüssel? → Bens öffentlicher
2. Du willst prüfen, ob ein Download unverändert ist. Womit? → Hashwert mit dem des Herstellers vergleichen oder seine Signatur prüfen
3. Ein neuer Router hat ab Werk den Fernzugriff ausgeschaltet. Design oder Default? → Security by Default

## Nur AP2: RAID, Netzwerk-Firewall, DMZ, IDS und IPS (Kurs 6.4)

Lernst du nur für die AP1, überspringe diesen Teil.

| RAID | Prinzip | Mindestens | Nutzbar bei n gleichen Platten | Ausfälle sicher |
|---|---|---|---|---|
| **0** | verteilt | 2 | alle n | 0 |
| **1** | gespiegelt | 2 | eine Platte | 1 (bei zwei Platten) |
| **5** | verteilt mit Parität | 3 | n − 1 | 1 |
| **6** | doppelte Parität | 4 | n − 2 | 2 |
| **10** | Spiegelpaare, darüber verteilt | 4 | die Hälfte | 1, mit Glück mehr |

**Beispiel:** 4 Platten zu 2 TB. RAID 5: 3 × 2 = **6 TB**. RAID 6: 2 × 2 = **4 TB**. RAID 10: 8 ÷ 2 = **4 TB**.

**RAID ist kein Backup.** Gelöschtes und Verschlüsseltes ist sofort auf allen Platten weg. Eine **Hot Spare** ist eine Ersatzplatte, die von selbst einspringt.

| Netzwerk-Firewall | Prüft |
|---|---|
| **Paketfilter** | jedes Paket einzeln: Adresse und Port |
| **Stateful Inspection** | dazu, ob das Paket zu einer erlaubten Verbindung gehört |
| **Proxy-Firewall** | den Inhalt bis zur Anwendung |

Nummerierte Regeln gelten **von oben nach unten**, die erste passende entscheidet. Ganz unten steht „alles verbieten“.

**DMZ:** eigenes Netz zwischen Internet und LAN für Server, die von außen erreichbar sein müssen (Web, Mail). Interne Datenbanken gehören nicht hinein. Vom Internet ins LAN ist alles gesperrt.

| | IDS | IPS |
|---|---|---|
| Tut | erkennt und **meldet** | erkennt und **blockiert** |
| Sitzt | neben dem Datenstrom, bekommt eine Kopie | **im** Datenstrom |
| Fehlalarm | stört den Betrieb nicht | kann Erlaubtes sperren |

**Merkhilfe:** I**D**S = **D**etektiv. I**P**S = **P**olizist, greift ein.

**Frag dich ab**
1. 5 Platten zu 4 TB im RAID 5. Nutzbar? → 4 × 4 TB = 16 TB
2. Wohin gehört der öffentliche Webserver? → in die DMZ
3. Was ist gefährlicher: ein Fehlalarm oder ein übersehener Angriff? → der übersehene Angriff (False Negative: Angriff nicht erkannt)
