# Modul 06 – IT-Sicherheit und Datenschutz

## Modulübersicht
Dieses Modul behandelt die Umsetzung, Integration und Prüfung von Maßnahmen zur IT-Sicherheit und zum Datenschutz gemäß IHK-Prüfungskatalog (Fragenkomplex 06, Lernfeld 4). Es bildet einen Schwerpunkt der AP1-Prüfung und verknüpft technische, organisatorische und rechtliche Aspekte zu einem ganzheitlichen Verständnis von Informationssicherheit im Unternehmen.

## Inhaltsverzeichnis
- [6.1 Regelungen zur IT-Sicherheit auf Grundschutzniveau](#61-regelungen)
- [6.2 Schutzbedarfsanalyse nach BSI IT-Grundschutz](#62-schutzbedarfsanalyse)
- [6.3 Modellierung eines arbeitsplatzbezogenen Sicherheitskonzeptes](#63-modellierung)
- [6.4 Umsetzung des Sicherheitskonzeptes](#64-umsetzung)

---

## 6.1 Regelungen zur IT-Sicherheit auf Grundschutzniveau im eigenen Arbeitsbereich analysieren, anwenden und überprüfen {#61-regelungen}

**Einordnung:** Dieses Thema ist Grundlage für alle weiteren Sicherheitsmaßnahmen und gehört zu den häufigsten AP1-Aufgaben. Es verbindet theoretische Konzepte (CIA-Modell) mit praktischen Maßnahmen und rechtlichen Anforderungen.

### CIA-Schutzziele der Informationssicherheit

Die drei Schutzziele bilden das Fundament jeder IT-Sicherheitsstrategie:

| Schutzziel | Definition | IT-Beispiel | Typische Maßnahme |
|---|---|---|---|
| **Verfügbarkeit** (Availability) | Informationen/Systeme sind autorisiertem Personal rechtzeitig zugänglich | Produktivserver ist erreichbar, kein Ausfall | Redundante Systeme, regelmäßiges Backup, Monitoring |
| **Vertraulichkeit** (Confidentiality) | Nur berechtigte Personen können auf Daten zugreifen | Kundendaten bleiben privat, keine unbefugte Einsicht | Verschlüsselung, Zugriffsrechte, Authentifizierung |
| **Integrität** (Integrity) | Daten sind vollständig und unverändert | Datenbank wurde nicht manipuliert | Hashwerte, digitale Signaturen, Änderungsprotokolle |

**Merksatz:** CIA = drei Säulen der Sicherheit – keine darf wegfallen!

**So finden Sie das verletzte Schutzziel:** Fragen Sie, was mit den Daten passiert ist.
- Jemand **liest** sie unbefugt → **Vertraulichkeit**
- Jemand **ändert** sie unbefugt → **Integrität**
- Berechtigte **kommen nicht mehr heran** (Ausfall, Verschlüsselung durch Ransomware) → **Verfügbarkeit**

⚠️ **Typische Fallen:** Ein Vorfall kann mehrere Ziele zugleich verletzen, z. B. wenn Ransomware Daten vor dem Verschlüsseln kopiert. Und: Authentizität gehört **nicht** zu den drei CIA-Zielen, auch wenn sie oft daneben genannt wird.

Häufig wird als viertes Ziel die **Authentizität** genannt (Echtheit des Absenders; Maßnahmen: digitale Signatur, Zertifikat). Erweitert kommt die **Zurechenbarkeit (Verbindlichkeit)** hinzu: Protokolle, persönliche Konten und Zeitstempel weisen nach, WER gehandelt hat. Damit soll niemand seine Handlung später abstreiten können (Nichtabstreitbarkeit).

### Technische und organisatorische Maßnahmen (TOM)

**Rechtliche Grundlage:** Art. 32 DSGVO (Datenschutz-Grundverordnung) verpflichtet zu geeigneten technischen und organisatorischen Maßnahmen, die ein dem Risiko **angemessenes** Schutzniveau schaffen. **Angemessen** heißt: Der Schutz passt zum Risiko. Dabei zählen auch der Stand der Technik und die Kosten. Darum gibt es keine feste Liste: Wer Gesundheitsdaten vieler Patienten verarbeitet, muss mehr tun als ein Verein mit einer einfachen Mitgliederliste.

**So unterscheiden Sie die beiden Gruppen:** **Technisch** ist, was ein Gerät, ein Programm oder eine Vorrichtung (z. B. ein Türschloss) selbst durchsetzt. **Organisatorisch** ist, was Regeln, Abläufe und Schulung bei Menschen bewirken.

**Technische Maßnahmen (T):**
- **Verschlüsselung:** Symmetrisch (schnell, ein Schlüssel, z. B. AES), asymmetrisch (langsam, Schlüsselpaar öffentlich/privat, z. B. RSA), hybrid (Sitzungsschlüssel symmetrisch, Austausch asymmetrisch, z. B. TLS)
- Virenschutz und Malware-Protection
- Personal Firewall (Softwarezugriff auf Netzwerk limitieren)
- Backup und Notfallwiederherstellung (Verfügbarkeit)
- Netzwerk-Segmentierung (das Netz in getrennte Bereiche teilen) und DMZ (Demilitarisierte Zone; eigener Bereich für Server, die aus dem Internet erreichbar sind – Aufbau: AP2, siehe 6.4)
- **Pseudonymisierung** personenbezogener Daten, wo möglich (Art. 32 Abs. 1 lit. a DSGVO; Erklärung siehe unten)

**Organisatorische Maßnahmen (O):**
- IT-Sicherheitsrichtlinien und Policies (z. B. Passwort-Policy)
- Schulungen und Awareness-Programme (Phishing-Simulation, Sensibilisierung)
- Berechtigungskonzepte (Prinzip der minimalen Rechte)
- Regeln für Zutritt und Zugriff (wer darf wohin, wer darf was); die Durchsetzung mit Zutrittskarte oder Dateirechten ist technisch
- Berichtswesen und Incident Management (Umgang mit Sicherheitsvorfällen)

⚠️ **Typische Falle:** Die Passwort-**Richtlinie** ist organisatorisch, die technische **Prüfung** der Passwortlänge bei der Anmeldung ist technisch. Schulungen zählen zu den organisatorischen Maßnahmen; manche Quellen führen sie als eigene, personelle Gruppe.

**Wirkungszeitpunkt:** Jede TOM wirkt entweder **präventiv** (vorbeugend, bevor etwas passiert – Firewall, Verschlüsselung,
Schulung) oder **reaktiv** (nach dem Vorfall, um den Schaden zu begrenzen – Backup zurückspielen, Notfallplan aktivieren).
Art (technisch/organisatorisch) und Zeitpunkt sind unabhängig: Ein gutes Sicherheitskonzept besetzt alle vier Kombinationen.

**Datenschutz-Folgenabschätzung (DSFA):** Die DSFA ist eine **eigene Pflicht nach Art. 35 DSGVO** und **keine TOM nach Art. 32**. Sie ist durchzuführen, wenn eine Verarbeitung voraussichtlich ein **hohes Risiko** für die Rechte und Freiheiten der betroffenen Personen birgt (z. B. umfangreiche Videoüberwachung oder umfangreiche Verarbeitung besonderer Kategorien personenbezogener Daten nach Art. 9) – und zwar **vor** Beginn der Verarbeitung. Sie bewertet die Risiken und legt fest, welche Maßnahmen (TOM) zur Eindämmung nötig sind; die Maßnahmen selbst bleiben TOM nach Art. 32.

### Virenschutz (Malware-Schutz)

Virenschutz ist eine **technische Maßnahme** (TOM) gegen Schadsoftware (Malware). Die wichtigsten Arten:

| Art | Kennzeichen |
|---|---|
| **Virus** | hängt sich an eine Datei und verbreitet sich, wenn sie geöffnet oder weitergegeben wird |
| **Wurm** | verbreitet sich selbstständig über das Netz, ohne dass jemand eine Datei öffnet |
| **Trojaner** | tarnt sich als nützliches Programm und führt heimlich Schadfunktionen aus |
| **Ransomware** | verschlüsselt Daten und fordert Lösegeld |

Ein Virenschutzprogramm erkennt Schadsoftware auf drei Wegen:

| Verfahren | Wie es erkennt | Stärke / Grenze |
|---|---|---|
| **Signaturerkennung** | vergleicht Dateien mit bekannten Mustern (Signaturen) aus der Datenbank des Herstellers | zuverlässig bei bekannter Malware – erkennt nur, was schon bekannt ist |
| **Heuristik** | sucht verdächtige Merkmale im Programmcode, z. B. Befehle zum Verschlüsseln vieler Dateien | findet auch neue Varianten – mit Fehlalarmen |
| **Verhaltensanalyse** | beobachtet laufende Programme, z. B. massenhaftes Umbenennen von Dateien | fängt auch Unbekanntes – schlägt aber erst an, wenn das Programm schon läuft |

**Betrieb:**
- **Echtzeitschutz (On-Access):** prüft jede Datei beim Öffnen, Speichern oder Herunterladen.
- **Geplanter Scan (On-Demand):** durchsucht regelmäßig das ganze System.
- **Aktuelle Signaturen:** automatische Updates, mehrmals täglich – ein veralteter Virenschutz übersieht neue Schadsoftware.
- **Quarantäne:** Ein Fund wird isoliert statt sofort gelöscht – so lässt sich ein Fehlalarm rückgängig machen.
- **Zentrale Verwaltung:** Im Unternehmen meldet jeder Client an eine Verwaltungskonsole; die IT sieht veraltete Signaturen und Funde auf einen Blick.

**Grenze:** Virenschutz ersetzt weder Sicherheitsupdates noch Backups und Schulung. Auch eine Firewall ersetzt ihn nicht – beide ergänzen sich: Die Firewall sperrt Verbindungen nach Adressen, Ports und Regeln, der Virenschutz findet Schadcode in Dateien auf dem Rechner. Ein befallenes Gerät wird zuerst vom Netz getrennt (siehe Datenschutzverletzung).

**Merksatz:** Signatur = schon bekannt, Heuristik = sieht verdächtig aus, Verhalten = tut gerade etwas Verdächtiges.

### IT-Sicherheitsbeauftragter vs. Datenschutzbeauftragter

| Rolle | Aufgabe | Rechtsgrundlage | Pflicht? |
|---|---|---|---|
| **IT-Sicherheitsbeauftragter** | Informationssicherheit im Unternehmen generell (Schutzziele, Maßnahmen) | Unternehmensverantwortung, BSI-Empfehlungen | Meist freiwillig |
| **Datenschutzbeauftragter (DSB)** | berät beim Schutz personenbezogener Daten und überwacht, ob DSGVO und BDSG eingehalten werden | Art. 37 bis 39 DSGVO, § 38 BDSG | Pflicht in der Regel ab 20 Personen, die ständig mit der automatisierten Verarbeitung beschäftigt sind |

⚠️ **Typische Falle:** Beauftragte beraten und überwachen. **Verantwortlich bleibt das Unternehmen.**

### IT-Sicherheitsrichtlinien – Passwort-Policy

Moderne BSI-Empfehlungen (Stand 2024):
- **Länge statt Komplexität:** Mindestens 12 Zeichen sind ein verbreiteter Richtwert, lieber lange Passphrasen (z. B. „Blauer!Elefant-tanzt7x"). Das BSI selbst nennt zwei Wege: **kurz und komplex** (mindestens 8 Zeichen, vier Zeichenarten) oder **lang und einfacher** (mindestens 25 Zeichen, z. B. eine Wortfolge)
- **Keine erzwungenen regelmäßigen Wechsel** ohne Anlass (führt zu schwachen Passwörtern)
- **Passwort-Historie:** die letzten 5 Passwörter nicht erneut verwenden
- **Pro Dienst ein eigenes Passwort** – sonst öffnet ein Leak bei einem Dienst alle Konten (Credential-Stuffing: Angreifer probieren gestohlene Zugangsdaten bei vielen anderen Diensten aus)
- **Speicherung nur gehasht mit Salt** – gehasht heißt: Statt des Passworts wird ein nicht umkehrbarer Prüfwert gespeichert. Das **Salt** ist ein Zufallswert je Benutzer, der vor dem Hashen an das Passwort angehängt und mit dem Prüfwert gespeichert wird; dadurch nützen vorberechnete Hash-Tabellen (Rainbow Tables) nichts. Nötig ist ein bewusst langsames Verfahren wie **bcrypt, scrypt oder Argon2**;
  ein schneller Hash wie SHA-256 allein genügt für Passwörter nicht
- **Multi-Faktor-Authentifizierung (MFA)** bevorzugt (2. Faktor: SMS, Authenticator-App, Hardware-Token) – die SMS ist der schwächste davon, weil Angreifer eine Rufnummer auf eine eigene SIM-Karte übertragen lassen können (SIM-Swapping)
- **Passkeys** als Alternative: Anmeldung ohne Passwort. Der private Schlüssel bleibt beim Nutzer (z. B. auf dem Smartphone, freigegeben per PIN oder Fingerabdruck),
  der Dienst speichert nur den öffentlichen Schlüssel. Auf einer gefälschten Anmeldeseite funktioniert er nicht, weil er an die echte Webadresse gebunden ist; das schützt vor Phishing
- **Passwort-Manager** empfohlen: erzeugt für jeden Dienst ein eigenes zufälliges Passwort und legt alle in einem Tresor ab,
  der mit dem Master-Passwort verschlüsselt ist – das Master-Passwort selbst wird nirgends gespeichert

### Social Engineering: der Angriff auf den Menschen

Viele erfolgreiche Angriffe brechen keine Verschlüsselung — sie **umgehen die Technik
und sprechen den Menschen an**. Beim **Social Engineering** bringt der Angreifer ein Opfer dazu,
freiwillig Daten herauszugeben oder eine Handlung auszuführen. Ausgenutzt werden dabei vor allem
diese Hebel: **Autorität, Zeitdruck, Vertrauen, Hilfsbereitschaft und Neugier.**

⚠️ **Deshalb genügt gegen Social Engineering keine Firewall.** Am wichtigsten sind organisatorische
Maßnahmen: Schulung, klare Meldewege und feste Regeln für Ausnahmen. Technik wie Mailfilter, zweiter Faktor und Passkeys ergänzt sie.

**Die Angriffsarten, die man unterscheiden können muss:**

| Angriff | Vorgehen | Erkennungsmerkmal |
|---|---|---|
| **Phishing** | Massenhafte gefälschte E-Mails oder Webseiten, die zur Eingabe sensibler Daten verleiten | unpersönliche Anrede, generischer Text, an viele gleichzeitig |
| **Spear-Phishing** | **Gezielter** Angriff auf eine bestimmte Person, mit echtem Namen, Abteilung und Vorgang | wirkt persönlich und plausibel — deshalb gefährlicher |
| **CEO-Fraud / BEC** (Business Email Compromise) | Angeblicher Chef oder Geschäftspartner fordert eine **sofortige Überweisung** oder Daten | Autorität + extremer Zeitdruck, „streng vertraulich, keine Rückfragen" |
| **Pretexting** | Der Angreifer erfindet einen **Vorwand** und gibt sich als jemand anderes aus („Ich bin der IT-Support") | eine Rolle, die Vertrauen schafft, meist am Telefon |
| **Baiting** | Ein **Köder** wird ausgelegt, z. B. ein USB-Stick auf dem Parkplatz | „Gefundene" Datenträger, verlockende Downloads |
| **Shoulder Surfing** | Der Angreifer schaut **über die Schulter** mit — PIN, Passwort, Ausweis | physische Nähe, offene Bildschirme |
| **Tailgating / Piggybacking** | Der Angreifer **schlüpft hinterher** durch eine gesicherte Tür, ohne eigenen Ausweis | „Halten Sie mir bitte kurz die Tür auf, ich habe die Hände voll" |

⚠️ **Der Unterschied Phishing / Spear-Phishing ist eine Standardfrage:** **Phishing ist
Massenversand an viele, Spear-Phishing ist gezielt auf eine Person zugeschnitten** und nutzt
persönliche Daten. Beides läuft nicht nur per E-Mail — auch per SMS (Smishing) oder Telefon
(Vishing).

### Eine Phishing-Mail erkennen

Fünf Merkmale, von denen in einer Prüfungsaufgabe meist drei genannt werden sollen:

1. **Abweichende Absenderadresse** — sie sieht der echten zum Verwechseln ähnlich
   (`chef@aschhorn.de` gegen `chef@aschhom.de`). **Absenderadressen lassen sich leicht fälschen.**
2. **Dringlichkeit und Drohung** — „Ihr Konto wird in 24 Stunden gesperrt", „bitte sofort".
   **Handlungsdruck ist der Kern des Angriffs: Wer sich gehetzt fühlt, prüft nicht mehr.**
3. **Verdächtige Links oder Anhänge** — der angezeigte Text stimmt nicht mit dem echten Ziel
   überein. **Vor dem Klicken mit der Maus darüberfahren und das Linkziel lesen.**
4. **Unpersönliche Anrede** — „Sehr geehrter Kunde" bei einem Absender, der den Namen kennen müsste.
5. **Sprach- und Formatfehler** — bei automatisch übersetzten Massenmails häufig.
   ⚠️ **Aber: Fehlerfreie Mails sind kein Beweis für Echtheit.** Spear-Phishing ist sprachlich sauber.

**Richtiges Verhalten im Verdachtsfall:**
- **Nicht klicken, nicht antworten, keine Daten eingeben, Anhänge nicht öffnen.**
- **Über einen bekannten, zweiten Kanal rückfragen** — die Telefonnummer aus dem Vertrag, nicht
  die aus der Mail.
- **An die IT bzw. den IT-Sicherheitsbeauftragten melden**, auch wenn nichts passiert ist.
  ⚠️ **Eine gemeldete Mail schützt die Kollegen; eine gelöschte Mail schützt niemanden.**
- Wurde bereits geklickt oder ein Passwort eingegeben: **sofort melden und das Passwort ändern.**
  **Verschweigen ist der teuerste Fehler** — je später die Meldung, desto größer der Schaden.

**Organisatorische Gegenmaßnahmen im Unternehmen:**
- **Awareness-Schulungen und Phishing-Simulationen** (Awareness = Sicherheitsbewusstsein; siehe TOM, organisatorische Maßnahmen).
  Nach einer Simulation folgen Auswertung, gezielte Schulung und eine **neue Simulation**. Niemand wird bloßgestellt, sonst meldet keiner mehr etwas.
- **Vier-Augen-Prinzip bei Zahlungen** (zwei Personen müssen zustimmen) — besonders wirksam gegen CEO-Fraud
- **Feste Rückrufregel** bei Zahlungs- oder Datenanfragen per Mail
- **Besucherausweise und Zutrittsregeln** gegen Tailgating, **Clean Desk** (leerer Schreibtisch beim Verlassen des Platzes) und Blickschutzfilter
  gegen Shoulder Surfing

### Datenschutzgesetze: DSGVO und BDSG

Die DSGVO gilt als EU-Verordnung unmittelbar; das BDSG ergänzt sie dort, wo sie den Mitgliedstaaten Spielraum lässt (Öffnungsklauseln, z. B. Art. 37 Abs. 4 DSGVO → § 38 BDSG). Bei Widerspruch geht das Unionsrecht vor.

**Personenbezogene Daten (Art. 4 DSGVO):** Alle Informationen, die sich auf eine **identifizierte oder identifizierbare natürliche Person** (einen Menschen, keine Firma) beziehen. Identifizierbar heißt: Mit weiteren Angaben lässt sich herausfinden, wer es ist. Beispiele: Name, Adresse, dienstliche E-Mail-Adresse mit Namen, Kfz-Kennzeichen, IP-Adresse, Cookie-Kennung.

**Besondere Kategorien (Art. 9 DSGVO):** besonders schutzwürdige Daten, z. B. zu Gesundheit, Religion, Gewerkschaft oder biometrische Daten zur Identifizierung. Ihre Verarbeitung ist grundsätzlich verboten, außer eine Ausnahme erlaubt sie, z. B. eine ausdrückliche Einwilligung.

**Grundsätze (Art. 5 DSGVO):** Diese Regeln gelten für jede Verarbeitung, unter anderem:
- **Rechtmäßigkeit:** Es gibt eine Rechtsgrundlage (Art. 6), z. B. Vertrag, Gesetz, Einwilligung oder berechtigtes Interesse.
- **Zweckbindung:** Daten nur für den festgelegten Zweck nutzen.
- **Datenminimierung:** nur erheben, was für den Zweck nötig ist (früher „Datensparsamkeit“).
- **Speicherbegrenzung:** löschen, sobald der Zweck entfällt und keine Aufbewahrungspflicht besteht.

**Geltungsbereich – Marktortprinzip (Art. 3 DSGVO):** Die DSGVO gilt nicht nur für Stellen mit Sitz in der EU, sondern auch
für Anbieter außerhalb der EU, sobald sie Personen in der EU Waren oder Dienste anbieten oder ihr Verhalten beobachten.

**Rechte der Betroffenen:**
- **Auskunft:** Das Unternehmen muss offenlegen, welche Daten es speichert, **wozu** (Zwecke), **woher** sie stammen, **an wen** sie gehen (Empfänger) und **wie lange** sie gespeichert werden (Art. 15) – Antwort **binnen eines Monats**
  (Art. 12 Abs. 3), bei komplexen oder vielen Anträgen um zwei Monate verlängerbar
- **Berichtigung:** Fehlerhafte Daten müssen korrigiert werden
- **Löschung (Recht auf Vergessenwerden):** Daten müssen gelöscht werden, wenn der Grund für die Speicherung entfällt. ⚠️ Ausnahme: Gesetzliche Aufbewahrungspflichten gehen vor, z. B. für Rechnungen
- **Einschränkung der Verarbeitung:** Keine Nutzung, aber Speicherung
- **Datenübertragbarkeit:** die selbst bereitgestellten Daten in strukturierter Form erhalten und an eine andere Stelle übertragen lassen
- **Widerspruch:** Gegen bestimmte Verarbeitungen Widerspruch einlegen (z. B. Direktwerbung)

**Einwilligung (Art. 6 Abs. 1 lit. a und Art. 7 DSGVO):** eine von mehreren Rechtsgrundlagen – neben Vertragserfüllung, rechtlicher Verpflichtung und berechtigtem Interesse. Wirksam ist sie nur, wenn sie
- **freiwillig** erteilt wird – ein Vertrag darf nicht von der Einwilligung in eine Verarbeitung abhängen, die für ihn nicht nötig ist (Kopplungsverbot, Art. 7 Abs. 4),
- **für einen bestimmten Zweck**, **informiert** und **unmissverständlich** abgegeben wird – ein vorangekreuztes Kästchen genügt nicht,
- vom Verantwortlichen **nachgewiesen** werden kann (Art. 7 Abs. 1).

**Konsequenzen der Einwilligung:**
- Die betroffene Person kann sie **jederzeit widerrufen** – so einfach, wie sie sie erteilt hat (Art. 7 Abs. 3).
- Der Widerruf wirkt **nur für die Zukunft:** Was bis dahin verarbeitet wurde, bleibt rechtmäßig. Ab dem Widerruf endet die Verarbeitung für diesen Zweck; Daten ohne andere Rechtsgrundlage werden gelöscht.
- Wer ohne Rechtsgrundlage verarbeitet, riskiert Bußgeld und Schadensersatz.

**Anonymisierung vs. Pseudonymisierung:**

| Verfahren | Definition | Rückgängig machbar? | Beispiel |
|---|---|---|---|
| **Anonymisierung** | Personenbezug ist unmöglich herzustellen | Nein | Statistik: „5 Kunden kauften Produkt X" |
| **Pseudonymisierung** | Zuordnung nur mit separatem Schlüssel möglich | Ja | Kundennr. 12345 statt Name + separates ID-Mapping |

**Merksatz:** Anonymisiert = für immer weg; pseudonymisiert = Name ersetzt, mit dem Schlüssel wieder zuzuordnen.

⚠️ **Typische Falle:** Pseudonymisierte Daten **bleiben personenbezogen**, die DSGVO gilt weiter. Nur für wirklich anonyme Daten gilt sie nicht. Eine Liste mit Kundennummern statt Namen ist pseudonymisiert, solange es im Unternehmen die Zuordnung gibt.

### Datenschutzverletzung, Auftragsverarbeitung und Drittlandtransfer

**Meldepflicht bei einer Datenschutzverletzung (Art. 33 und 34 DSGVO)**

Geht ein unverschlüsseltes Notebook oder ein USB-Stick mit personenbezogenen Daten verloren, ist
das eine **Verletzung des Schutzes personenbezogener Daten**. Sie ist in der Regel meldepflichtig.

| Wem | Frist | Grundlage |
|---|---|---|
| **Aufsichtsbehörde** | **unverzüglich, möglichst binnen 72 Stunden** nach Bekanntwerden | Art. 33 DSGVO |
| **Betroffene Personen** | unverzüglich, **wenn ein hohes Risiko** für sie besteht | Art. 34 DSGVO |

⚠️ **Die 72 Stunden laufen ab Bekanntwerden, nicht ab dem Vorfall.** Eine Meldung entfällt nur,
wenn ein Risiko für die Betroffenen **unwahrscheinlich** ist. Wer nach 72 Stunden meldet, muss die Verzögerung begründen.
⚠️ **Verschlüsselung ist der Ausweg:** War das Gerät vollständig verschlüsselt, sind die Daten
für den Finder unzugänglich — das Risiko sinkt. Dann kann die Benachrichtigung der Betroffenen
entfallen, oft auch die Meldung an die Behörde. **Deshalb ist Geräteverschlüsselung keine Kür.**
Ein Anmeldekennwort allein genügt nicht: Wer die Festplatte ausbaut, liest sie an einem anderen Rechner aus.

**Ablauf bei einer Datenpanne:** (1) intern melden (Vorgesetzte, DSB) → (2) eindämmen, z. B. Zugänge sperren →
(3) Risiko für die Betroffenen bewerten → (4) bei Risiko Meldung an die Aufsichtsbehörde → (5) bei hohem Risiko
Betroffene benachrichtigen → (6) dokumentieren und Wiederholung verhindern. **Dokumentiert wird jede Verletzung**, auch
eine, die nicht gemeldet werden muss (Art. 33 Abs. 5 DSGVO).

**Erste Schritte bei einem Sicherheitsvorfall:** **melden und eindämmen** — betroffenes System
vom Netz trennen, Zuständige informieren, **Beweise sichern statt vernichten**.
⛔ **Nicht sofort neu aufsetzen und nicht neu starten** — das löscht die Spuren, die man für die Ursachenanalyse und
die Meldung braucht. Bei Ransomware **kein Lösegeld zahlen**: Niemand garantiert, dass die Daten zurückkommen.

**Incident Response in fünf Phasen:** (1) **Erkennen und Melden** → (2) **Eindämmen** (Containment, System isolieren) →
(3) **Beseitigen** (Eradication, Ursache entfernen) → (4) **Wiederherstellen** (Recovery, aus sauberem Backup zurück in den
Normalbetrieb) → (5) **Nachbereiten** (Lessons Learned: dokumentieren, Maßnahmen gegen Wiederholung ableiten).

**Auftragsverarbeitung (Art. 28 DSGVO)**

Verarbeitet ein Dienstleister personenbezogene Daten **im Auftrag** — Cloud-Hosting,
Newsletter-Versand, externe Lohnbuchhaltung —, braucht es einen **Auftragsverarbeitungsvertrag
(AVV)**. ⚠️ **Die Verantwortung bleibt beim Auftraggeber**; der Dienstleister ist weisungsgebunden. Im AVV
stehen unter anderem Gegenstand und Dauer der Verarbeitung, die Weisungsbindung, die Vertraulichkeit, die TOM des
Dienstleisters und Regeln für Unterauftragnehmer. Eine Geheimhaltungsvereinbarung oder ein SLA ersetzt den AVV nicht.

**Drittlandtransfer**

Ein **Drittland** ist jedes Land außerhalb der EU/des EWR. Werden Daten dorthin übermittelt,
reicht der AVV nicht — es braucht **zusätzlich** eine dieser Grundlagen:
- einen **Angemessenheitsbeschluss** der EU-Kommission: Sie stellt fest, dass das Datenschutzniveau dort vergleichbar ist (Art. 45 DSGVO). Für die USA
  gilt er nur bei Anbietern, die nach dem **EU-US Data Privacy Framework** zertifiziert sind.
- oder **geeignete Garantien**, vor allem **Standardvertragsklauseln (SCC)**: von der EU-Kommission vorgegebene Vertragstexte (Art. 46 DSGVO).

⚠️ **Ein US-Cloud-Anbieter ist deshalb nicht automatisch unzulässig, aber nie ohne Prüfung.**

### Beispiel: Datenschutz in der Praxis
Ein Unternehmen speichert Kundendaten (Name, E-Mail, Kaufhistorie). Maßnahmen:
- **Technisch:** Verschlüsselte Datenbank, regelmäßige Backups
- **Organisatorisch:** Berechtigungskonzept (Zugriff nur für den Vertrieb), Datenschutzrichtlinie, Schulung, DSB benannt, Ablauf für Sicherheitsvorfälle festgelegt

---

## 6.2 Schutzbedarfsanalyse im eigenen Arbeitsbereich nach BSI IT-Grundschutz {#62-schutzbedarfsanalyse}

**Einordnung:** Die Schutzbedarfsanalyse ist das Werkzeug, um Risiken systematisch zu erfassen und Ressourcen gezielt einzusetzen. Sie wird häufig in AP1-Aufgaben abgefragt.

### Vorgehen der Schutzbedarfsfeststellung

1. **Objekt definieren (Strukturanalyse):** Anwendung, IT-System, Raum/Infrastruktur, oder Kommunikationsverbindung – und welche Daten darauf liegen
2. **Schutzbedarf je Schutzziel bewerten:**
   - Verfügbarkeit: Wie gravierend ist Ausfall? (Produktionskosten, Rufschaden)
   - Vertraulichkeit: Wie sensibel sind Daten? (Geschäftsgeheimnis, personenbezogene Daten)
   - Integrität: Welcher Schaden durch Manipulation? (Falsche Finanzdaten)
3. **Vererbungsprinzip anwenden:**
   - **Maximumprinzip:** Der höchste Schutzbedarf einer Anwendung bestimmt den Schutzbedarf des IT-Systems, auf dem sie läuft
   - **Kumulationseffekt:** Viele Anwendungen mit normalem Bedarf auf einem System können in Summe einen höheren Schutzbedarf ergeben
   - **Verteilungseffekt:** Redundanz (z. B. gespiegelte Systeme) kann den Schutzbedarf eines einzelnen Systems senken

**Beispiel zur Vererbung:** Auf einem Server laufen Zeiterfassung (normal), E-Mail (hoch) und Kantinenplan (normal). Nach dem **Maximumprinzip** bekommt der Server **hoch**. Laufen dort 30 Anwendungen, die alle nur **normal** sind, fällt mit dem Server alles zugleich aus. Durch den **Kumulationseffekt** kann er trotzdem **hoch** bekommen.

⚠️ **Typische Fallen:**
- Der Schutzbedarf fragt nur: **Wie schlimm wäre der Schaden?** Die Eintrittswahrscheinlichkeit gehört erst zur Risikoanalyse (6.3).
- Zuerst kommt die Bestandsaufnahme (Anwendungen und Daten), nicht die Auswahl von Maßnahmen.
- Bewertet wird **jedes Schutzziel einzeln**, immer mit Begründung.

### Schutzbedarfskategorien

| Kategorie | Schadensausmaß | Beispiel |
|---|---|---|
| **Normal** | Überschaubare Schäden | Office-PC mit Standard-Dokumenten |
| **Hoch** | Beträchtliche Schäden (wirtschaftlich, reputational) | Server mit Kundendatenbank |
| **Sehr hoch** | Existenzbedrohend, katastrophal | Produktionssteuerungssystem, Finanzbuchhaltung |

### Beispiel: Schutzbedarfsanalyse Büro-Arbeitsplatz mit Kundendatenbank-Zugriff

| Objekt | Schutzziel | Kategorie | Begründung |
|---|---|---|---|
| **PC** | Verfügbarkeit | Normal | Ersatzgerät steht bereit, Daten liegen zentral; 1–2 Stunden Ausfall verkraftbar |
| **PC** | Vertraulichkeit | Hoch | Kundendaten (DSGVO), Geschäftsdaten |
| **PC** | Integrität | Hoch | Falsche Kundendaten → Geschäftsschaden |
| **Netzwerk** | Verfügbarkeit | Hoch | Kundenzugriff zentral abhängig |
| **Netzwerk** | Vertraulichkeit | Hoch | Kundendaten laufen über das Netz; Verschlüsselung nötig |

**Gesamtschutzbedarf: Hoch** (Maximumprinzip: Der höchste Einzelwert zählt)

---

## 6.3 Modellierung eines arbeitsplatzbezogenen Sicherheitskonzeptes nach BSI IT-Grundschutz {#63-modellierung}

**Einordnung:** Die Modellierung zeigt die praktische Anwendung des Grundschutz-Kompendiums und wird in AP1 oft mit Schutzbedarfsanalyse kombiniert.

**Ausblick:** Das BSI entwickelt den IT-Grundschutz unter dem Namen **Grundschutz++** weiter. Dieses Kapitel beschreibt den bisherigen IT-Grundschutz mit dem Kompendium.

### BSI IT-Grundschutz-Kompendium

Das BSI (Bundesamt für Sicherheit in der Informationstechnik) stellt im Kompendium standardisierte **Bausteine** bereit. Sie sind in **zehn Schichten** geordnet:

| Art | Schicht | Inhalt (Beispiel-Baustein) |
|---|---|---|
| Prozess | **ISMS** | Sicherheitsmanagement |
| Prozess | **ORP** | Organisation und Personal (z. B. Identitäts- und Berechtigungsmanagement) |
| Prozess | **CON** | Konzepte und Vorgehensweisen (z. B. Datensicherungskonzept) |
| Prozess | **OPS** | Betrieb (z. B. Patch- und Änderungsmanagement) |
| Prozess | **DER** | Detektion und Reaktion (z. B. Behandlung von Sicherheitsvorfällen) |
| System | **APP** | Anwendungen (z. B. Webbrowser) |
| System | **SYS** | IT-Systeme (z. B. SYS.2.1 Allgemeiner Client) |
| System | **IND** | Industrielle IT |
| System | **NET** | Netze und Kommunikation |
| System | **INF** | Infrastruktur (z. B. Serverraum) |

Jeder Baustein enthält:
- eine **Beschreibung** (Zielsetzung, Abgrenzung),
- die **Gefährdungslage** (typische Gefährdungen für das Zielobjekt),
- die **Anforderungen**, gegliedert in **Basis-Anforderungen** (vorrangig umzusetzen), **Standard-Anforderungen** (für normalen Schutzbedarf; zusammen mit den Basis-Anforderungen der Stand der Technik) und **Anforderungen bei erhöhtem Schutzbedarf**.

**Modellierung:** Jedem Zielobjekt des Informationsverbunds (Anwendung, IT-System, Raum, Verbindung) werden die passenden Bausteine zugeordnet – nach der Schutzbedarfsfeststellung. **Zielobjekt** heißt jedes Teil, das geschützt werden soll. Der **Informationsverbund** ist die Gesamtheit aller betrachteten Zielobjekte, z. B. eine Abteilung mit ihrer IT.

**Die Reihenfolge im Überblick:** Strukturanalyse (Was haben wir?) → Schutzbedarfsfeststellung (Wie wichtig ist es?) → Modellierung (Welche Bausteine passen?) → Grundschutz-Check (Welche Anforderungen sind schon erfüllt, welche fehlen?) → bei erhöhtem Schutzbedarf Risikoanalyse → fehlende Maßnahmen umsetzen.

**Beispiel Büro-Arbeitsplatz:** Der Rechner bekommt SYS.2.1 (Allgemeiner Client), der Browser einen Baustein aus APP, die Datensicherung einen aus CON.

⚠️ **Nicht verwechseln:** Basis-, Kern- und Standard-Absicherung sind die drei **Vorgehensweisen** nach BSI-Standard 200-2 – sie legen fest, wie umfassend eine Institution den IT-Grundschutz umsetzt. Anforderungsstufen eines Bausteins sind sie nicht.

### ISMS – Informations-Sicherheitsmanagementsystem

**Langform:** Informationssicherheits-Managementsystem.

**Zweck:** Ein geplanter, gesteuerter, kontinuierlicher Prozess zur Etablierung und Aufrechterhaltung der Informationssicherheit im Unternehmen.

**Merkmale:**
- Risikobasiert (Schutzbedarf analysieren, Restrisiken akzeptieren)
- Dokumentiert (Richtlinien, Verfahren, Maßnahmen)
- Regelmäßig überprüft und angepasst im PDCA-Zyklus: **Plan** (Risiken analysieren, Maßnahmen festlegen) → **Do** (umsetzen, schulen) → **Check** (mit Audits und Kennzahlen prüfen) → **Act** (Abweichungen beheben, verbessern)
- **Norm:** ISO/IEC 27001 (internationale Norm für ISMS)

⚠️ **Typische Falle:** Ein ISMS ist **keine Software** und keine einmalige Zertifizierung, sondern ein dauerhafter Prozess. Es ersetzt Firewall, Virenschutz und Backup nicht, sondern steuert sie.

### Risiko-Klassifikation

**Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe**

**Rechenbeispiel:** Ein Serverausfall tritt mit 10 % Wahrscheinlichkeit im Jahr ein und kostet 20.000 €. Risiko = 0,10 × 20.000 € = **2.000 € pro Jahr**. Eine Schutzmaßnahme für 500 € im Jahr lohnt sich, wenn sie das Risiko um mehr als 500 € im Jahr senkt, hier also um mehr als ein Viertel.

Meist schätzt man nur in Stufen. Die Prozentgrenzen in der Tabelle sind Beispielwerte, jedes Unternehmen legt eigene fest:

| Wahrscheinlichkeit | Schaden: normal | Schaden: hoch | Schaden: sehr hoch |
|---|---|---|---|
| **Hoch** (>50%) | Mittel | Hoch | Kritisch |
| **Mittel** (10–50%) | Niedrig | Mittel | Hoch |
| **Niedrig** (<10%) | Niedrig | Niedrig | Mittel |

**Maßnahmenstrategie:**
- **Kritisch:** Sofort beheben oder System abschalten
- **Hoch:** Priorisiert umsetzen
- **Mittel/Niedrig:** Überwachen, bei Gelegenheit beheben

⚠️ Seltene Ereignisse mit sehr hohem Schaden (z. B. Brand im Serverraum) landen hier nur bei „Mittel“. Abgesichert werden sollten sie trotzdem, z. B. durch eine Kopie außer Haus und eine Versicherung; siehe die Matrix im nächsten Abschnitt.

---

### Risikoanalyse und Risikomatrix

Nicht jedes Risiko verdient dieselbe Aufmerksamkeit. Die **Risikomatrix** ordnet Risiken nach
zwei Achsen: **Eintrittswahrscheinlichkeit** und **Schadenshöhe**.

| | **geringer Schaden** | **hoher Schaden** |
|---|---|---|
| **hohe Wahrscheinlichkeit** | **vermindern** — Standardmaßnahmen, Routine | ⛔ **sofort behandeln** — höchste Priorität |
| **geringe Wahrscheinlichkeit** | **akzeptieren** — bewusst tragen | **vermeiden oder übertragen** — riskante Lösung ersetzen, versichern |

**Die vier Strategien:**

- **Vermeiden** — die risikobehaftete Tätigkeit unterlassen oder ersetzen
- **Vermindern** — Eintrittswahrscheinlichkeit oder Schaden senken (technische Maßnahmen)
- **Übertragen** — auf einen Dritten verlagern (Versicherung, Dienstleistervertrag)
- **Akzeptieren** — bewusst tragen, dokumentiert und mit Restrisiko-Freigabe

**Beispiel:** Ein zwölf Jahre alter Switch fällt selten aus, sein Ausfall wäre aber teuer →
**geringe Wahrscheinlichkeit, hoher Schaden** → versichern oder per Wartungsvertrag
mit Austauschzusage abgeben (übertragen); rechtzeitiger Austausch oder ein Ersatzgerät senken zusätzlich
Wahrscheinlichkeit bzw. Schaden (vermindern).
Phishing dagegen passiert **häufig** und kann teuer werden → **sofort behandeln**: Schulung,
Filter, Meldewege.

⚠️ **Die Matrix ersetzt kein Urteil, sie ordnet es.** Zwei Risiken im selben Feld können
unterschiedlich dringend sein — die Einordnung ist der Anfang der Diskussion, nicht ihr Ende.

---


## 6.4 Umsetzung des arbeitsplatzbezogenen Sicherheitskonzeptes unterstützen {#64-umsetzung}

**Einordnung:** Die praktische Umsetzung ist das Ziel aller vorherigen Planungsschritte. AP1-Aufgaben fokussieren oft auf technische Härtung und Backup-Verfahren.

### Security by Design und Security by Default

- **Security by Design:** Sicherheit von Anfang an in Entwicklung und Planung einbeziehen (nicht nachträglich)
- **Security by Default:** Sichere Voreinstellungen ab Werk (z. B. Firewall aktiv, unnötige Ports geschlossen)

| | Security by **Design** | Security by **Default** |
|---|---|---|
| Wann? | während Planung und Entwicklung | im Auslieferungszustand |
| Beispiele | Rechtekonzept und Verschlüsselung schon im Pflichtenheft, Bedrohungsanalyse (Threat Modeling) im Entwurf, Prüfung aller Eingaben, Code-Reviews | eigenes Gerätepasswort statt „admin“, Fernzugriff aus, optionale Dienste aus |

Für den Datenschutz gilt dasselbe Paar als **Privacy by Design** und **Privacy by Default** (Art. 25 DSGVO): von Anfang an nur nötige Daten erheben, datenschutzfreundlich voreinstellen.

⚠️ **Typische Falle:** Ein Sicherheitstest (Penetrationstest) erst **nach** der Fertigstellung ist nützlich, aber kein Security by Design.

### Härtung des Betriebssystems

**Härten** heißt: ein System auf das Nötige reduzieren und den Rest absichern.

- Unnötige Dienste und Ports deaktivieren (Angriffsfläche minimieren, also die Zahl der Stellen, an denen man angreifen kann)
- Updates und Patches zeitnah einspielen (bekannte Schwachstellen schließen)
- **Standardpasswörter ersetzen** (sie sind allgemein bekannt)
- Minimale Rechte vergeben (**Least Privilege:** so viele Rechte wie nötig, so wenige wie möglich). Das gilt auch für Programme: Ein Webserver läuft unter einem eigenen Benutzer, nicht als Administrator oder root
- Fernwartung nur verschlüsselt (SSH statt Telnet) und nur aus dem Admin-Netz erlauben
- Audit-Logging aktivieren (Ereignisse protokollieren) **und die Protokolle auswerten**

### Datensicherung und Backup-Verfahren

**Definitionen:**

| Verfahren | Speicherbedarf | Wiederherstellungsaufwand |
|---|---|---|
| **Vollsicherung** | Maximal (kompletter Datenbestand pro Sicherung) | Minimal (nur eine Sicherung nötig) |
| **Differenzielle Sicherung** | Mittel (alle Änderungen seit der letzten VOLLsicherung — wächst von Tag zu Tag) | Gering (Vollsicherung + letzte differenzielle Sicherung) |
| **Inkrementelle Sicherung** | Minimal (nur Änderungen seit der letzten Sicherung, egal welcher Art) | Hoch (Vollsicherung + ALLE inkrementellen Sicherungen seit der Vollsicherung, in richtiger Reihenfolge) |

**Beispiel: Wochenplan (100 GB Daten, täglich 10 GB neue/geänderte Daten)**

| Tag | Verfahren | Größe | **Für den Restore nötig** | **Belegter Speicher (kumuliert)** |
|---|---|---|---|---|
| Mo 09:00 | Vollsicherung | 100 GB | 100 GB (nur die Vollsicherung) | 100 GB |
| Di 09:00 | Diff (seit Mo) | 10 GB | 110 GB (Voll + Di) | 110 GB |
| Mi 09:00 | Diff (seit Mo) | 20 GB | 120 GB (Voll + Mi) | 130 GB |
| Do 09:00 | Diff (seit Mo) | 30 GB | 130 GB (Voll + Do) | 160 GB |
| Fr 09:00 | Diff (seit Mo) | 40 GB | 140 GB (Voll + Fr) | 200 GB |
| Sa 09:00 | Vollsicherung | 100 GB | 100 GB (neue Vollsicherung) | 300 GB |

⚠️⚠️ **Zwei Zahlen, die man nicht verwechseln darf.** „Für den Restore nötig" ist der Umfang, den
man zum **Wiederherstellen** braucht — bei differenzieller Sicherung immer **Vollsicherung + die
eine letzte Differenz**, nie mehr. „Belegter Speicher" ist die **Summe aller geschriebenen
Sicherungen** und wächst über die Woche. **Prüfungsaufgaben fragen mal das eine, mal das andere —
lies genau, wonach gefragt ist.**

**Dieselbe Woche mit inkrementeller Sicherung:** Jeder Tag kostet nur 10 GB.

| Tag | Verfahren | Größe | **Für den Restore nötig** | **Belegter Speicher (kumuliert)** |
|---|---|---|---|---|
| Mo | Vollsicherung | 100 GB | 100 GB (Voll) | 100 GB |
| Di | Inkrement (seit Mo) | 10 GB | 110 GB (Voll + Di) | 110 GB |
| Mi | Inkrement (seit Di) | 10 GB | 120 GB (Voll + Di + Mi) | 120 GB |
| Do | Inkrement (seit Mi) | 10 GB | 130 GB (Voll + Di + Mi + Do) | 130 GB |
| Fr | Inkrement (seit Do) | 10 GB | 140 GB (Voll + Di + Mi + Do + Fr) | 140 GB |

Hier sind beide Spalten bis zur nächsten Vollsicherung **gleich**, weil der Restore **alle** Sätze braucht. Der
Vergleich am Freitag: differenziell 200 GB belegt, aber nur 2 Sätze einzuspielen; inkrementell 140 GB belegt, dafür
5 Sätze in der richtigen Reihenfolge. **Fehlt ein Inkrement oder ist es defekt, gehen alle Änderungen ab diesem Tag verloren.**

**Rechenweg mit Aufbewahrung** (häufige Aufgabe): sonntags Vollsicherung 100 GB, Montag bis Samstag je 10 GB inkrementell, Aufbewahrung 28 Tage.
1. Speicher je Woche: 100 GB + 6 × 10 GB = 160 GB
2. Zahl der Wochen: 28 Tage ÷ 7 = 4
3. Gesamt: 4 × 160 GB = **640 GB** = 0,64 TB (1 TB = 1.000 GB)

⚠️ **Typische Fallen:** bei „differenziell“ das tägliche Wachsen vergessen (Di–Fr sind 10 + 20 + 30 + 40 = 100 GB, nicht 4 × 10 GB) und die Vollsicherung mitzählen, obwohl nur nach den Tagessicherungen gefragt ist.

**3-2-1-Regel:** Mindestens 3 Kopien (Original + 2 Backups), auf 2 verschiedenen Medientypen (z. B. Festplatte + Tape), 1 Kopie offsite (räumlich getrennt, außer Haus). Brand, Wasser oder Diebstahl treffen sonst Original und Sicherung zugleich. Was das Haus verlässt, wird **verschlüsselt**.

**Ein Backup, das nie zurückgespielt wurde, ist kein Backup — es ist eine Hoffnung.**

- **Restore-Test:** Die Rücksicherung wird **regelmäßig geprobt und dokumentiert** — auf einem
  Testsystem, mit einer echten Datei, gegen eine Prüfsumme. Erst das belegt, dass die Daten
  **vollständig und unverändert** zurückkommen. ⚠️ **Die häufigsten Ausfälle merkt man sonst erst
  im Ernstfall:** ein Sicherungsjob, der seit Wochen mit Fehler endet, ein defektes Band, eine
  Sicherung ohne die entscheidende Datenbank.
- **Offline-Kopie (Air-Gap):** Mindestens eine Sicherung liegt **physisch getrennt vom Netz** —
  ausgeworfenes Band oder abgestecktes Laufwerk. Einen ähnlichen Schutz bietet unveränderbarer Cloud-Speicher (immutable):
  Er ist zwar online, die Sicherung lässt sich aber bis zum Ablauf einer Frist nicht ändern oder löschen. ⛔ **Ransomware
  verschlüsselt alles, was sie erreichen und beschreiben kann**, und das schließt ein online eingebundenes NAS ein.
- **Aufbewahrungsdauer** (Retention) und **Sicherungsfenster** gehören ins Konzept: Wie viele
  Generationen werden aufbewahrt, und wann darf gesichert werden, ohne den Betrieb zu stören?

**NAS (Network Attached Storage):** Zentraler Speicher mit Netzwerkanbindung — sichert die Verfügbarkeit von Daten und dient als Backup-Ziel. (Redundanz durch RAID-Level ist laut Katalog Stoff der AP2 – siehe „RAID-Systeme (AP2)“ direkt hier unten.)

### Wiederherstellungsziele, Generationenprinzip und Snapshots

| Begriff | Bedeutung | Folgt daraus | Beispiel |
|---|---|---|---|
| **RPO** (Recovery Point Objective) | maximal tolerierbarer **Datenverlust** – Zeit zwischen letzter Sicherung und Ausfall | **Sicherungstakt** | „höchstens die Daten der letzten Stunde“ → RPO 1 h → mindestens stündlich sichern |
| **RTO** (Recovery Time Objective) | maximal tolerierbare **Ausfallzeit** bis zum Wiederanlauf | Restore-Verfahren, Ersatzhardware, geprobter Ablauf | „in vier Stunden wieder verfügbar“ → RTO 4 h |

⚠️ Eine nächtliche Sicherung erfüllt kein RPO von einer Stunde: Fällt das System kurz vor der nächsten Sicherung
aus, fehlen fast 24 Stunden. **Merkhilfe:** **P**oint = wie viele Daten weg, **T**ime = wie lange Stillstand.

**Großvater-Vater-Sohn-Prinzip (Generationenprinzip):** regelt die **Aufbewahrung** der Sicherungsmedien.
- **Sohn:** tägliche Sicherungen (z. B. Mo–Do), Medien nach einer Woche wieder überschrieben.
- **Vater:** wöchentliche Sicherung (z. B. freitags), Medien nach einem Monat wieder überschrieben.
- **Großvater:** monatliche Sicherung, lange aufbewahrt (z. B. ein Jahr), gern außer Haus.
- **Vorteil:** Auch ein Stand von vor Wochen oder Monaten lässt sich zurückholen (etwa wenn eine Beschädigung erst
  spät auffällt) – mit einer überschaubaren Zahl von Medien. ⚠️ Nicht mit der 3-2-1-Regel verwechseln: 3-2-1 regelt
  die **Verteilung** der Kopien, das Generationenprinzip ihre **Aufbewahrungsdauer**.

**Snapshot vs. Backup:** Ein **Snapshot** friert den Zustand eines Datenträgers in Sekunden ein und speichert danach
nur die Änderungen – gut für einen **schnellen Rückgriff** und ein kurzes RPO. Er liegt aber **auf demselben
System**: Defekt, Brand oder Ransomware treffen ihn mit. Ein **Backup** ist eine Kopie auf ein **anderes Medium bzw.
an einen anderen Ort**. Snapshots ergänzen Backups, sie ersetzen sie nicht.

| Sicherungsziel | Stärke | Schwäche |
|---|---|---|
| **Band (Tape)** | günstig je TB, entnehmbar, offline lagerbar | Restore langsamer |
| **NAS** im eigenen Netz | schneller Restore | dauerhaft online → durch Ransomware erreichbar |
| **Cloud** | automatisch außer Haus | Restore hängt an der Internetbandbreite |
| **USB-Festplatte im Wechsel** | einfach offline zu lagern | abhängig vom manuellen Wechsel |

**Eine Strategie für RPO 1 h / RTO 4 h:** wöchentlich Vollsicherung, täglich inkrementell oder differenziell,
zusätzlich **stündliche Snapshots bzw. Inkremente** (Snapshots auch auf ein anderes System übertragen, sonst
gehen sie bei einem Defekt mit verloren); Ziel ein schnell zurückspielbares NAS **plus** eine Offline- bzw.
Offsite-Kopie (3-2-1); Rotation nach Großvater-Vater-Sohn; **Restore-Tests**, die die Wiederherstellungsdauer messen.

### RAID-Systeme (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3. In der AP1 wird RAID nicht geprüft.

**RAID** (Redundant Array of Independent Disks) fasst mehrere Festplatten zu einem **Verbund** zusammen.
Ziel ist **Verfügbarkeit** (eine Platte darf ausfallen) und/oder **Geschwindigkeit**. Grundtechniken:

- **Striping** – die Daten werden blockweise auf mehrere Platten **verteilt** (schneller, aber keine Redundanz).
- **Spiegelung (Mirroring)** – dieselben Daten liegen **identisch** auf zwei Platten.
- **Parität** – aus den Datenblöcken eines Streifens wird per **XOR-Verknüpfung** ein Prüfblock berechnet.
  Fehlt ein Block, ergibt die XOR-Verknüpfung der übrigen Blöcke mit der Parität genau diesen Block
  (Beispiel: 1 ⊕ 0 = 1; fehlt der erste Block, gilt 0 ⊕ 1 = 1).

| Level | Prinzip | Mindestens | Nettokapazität (n Platten gleicher Größe) | Verkraftet sicher |
|---|---|---|---|---|
| **RAID 0** | Striping ohne Redundanz | 2 | n × Kapazität (100 %) | **keinen** Ausfall – fällt eine Platte aus, ist der **ganze Verbund** verloren |
| **RAID 1** | Spiegelung | 2 | Kapazität **einer** Platte (50 %) | einen Ausfall |
| **RAID 5** | Striping mit **verteilter Parität** | 3 | (n − 1) × Kapazität | einen Ausfall |
| **RAID 6** | Striping mit **doppelter** verteilter Parität | 4 | (n − 2) × Kapazität | **zwei** Ausfälle |
| **RAID 10** | Striping über gespiegelte Paare (1 + 0) | 4 | Hälfte des Rohspeichers (50 %) | einen sicher; mit Glück einen **je Spiegelpaar** – fallen beide Platten **eines** Paares aus, sind die Daten verloren |

**Rechenbeispiele:** 4 × 2 TB → RAID 5 = 3 × 2 TB = **6 TB** (75 %), RAID 10 = 8 TB ÷ 2 = **4 TB**, RAID 6 = 2 × 2 TB = **4 TB** (50 %).
6 × 4 TB als RAID 6 = (6 − 2) × 4 TB = **16 TB**. ⚠️ **Ungleiche Platten:** Jede Platte zählt nur mit der Größe der
**kleinsten** – ein RAID 1 aus 2 TB und 4 TB hat **2 TB** netto.

**Welches Level wofür?**
- Viel Speicher, ein Ausfall darf nichts kosten → **RAID 5** (bei vier Platten 75 % nutzbar).
- Zwei Ausfälle sollen verkraftbar sein → **RAID 6** (kostet eine weitere Platte für die zweite Parität).
- Viele Schreibzugriffe (Datenbank) → **RAID 10**: Es muss beim Schreiben **keine Parität** berechnen. RAID 5 muss
  bei jedem Schreiben die Parität lesen und neu berechnen (**Write Penalty**); RAID 10 schreibt nur doppelt, und der
  Rebuild kopiert nur einen Spiegel.
- Nur Geschwindigkeit, Daten unwichtig (Videoschnitt-Zwischenspeicher) → **RAID 0**.

**Betrieb und Ausfall:**
- **degraded** – eine Platte ist ausgefallen, der Verbund arbeitet **ohne Redundanz** weiter. Bei RAID 5 kostet jetzt
  jeder weitere Ausfall alle Daten → Platte **sofort** tauschen.
- **Rebuild** – der Controller berechnet die Daten der ausgefallenen Platte aus **Spiegel oder Parität** und schreibt
  sie auf die Ersatzplatte (nicht aus dem Backup; ein Wechsel des Levels heißt Migration).
- **Hot Spare** – eine zusätzliche, im Betrieb bereitstehende Platte; fällt eine Platte aus, startet der Rebuild
  **automatisch**. Die Zeit ohne Redundanz wird kürzer.
  Die Hot Spare trägt keine Daten und zählt **nicht** zur Nettokapazität; sie ersetzt weder Parität noch Backup.
- ⚠️ **Platten derselben Charge** altern gleich. Der Rebuild liest alle Platten vollständig und belastet sie stark –
  genau dann fällt oft eine zweite aus.
- ⚠️ **Im Zustand degraded gilt:** Platte sofort tauschen, ein aktuelles Backup sicherstellen (fällt eine zweite
  Platte aus, ist bei RAID 5 alles verloren) und die Last während des Rebuilds gering halten. Ein Umwandeln in
  RAID 0 gibt die Redundanz endgültig auf.

**RAID 0+1 und RAID 10 – nicht dasselbe:** Beide kombinieren Striping und Spiegelung (mindestens vier Platten,
50 % netto), aber in **umgekehrter Reihenfolge**.
- **RAID 0+1:** erst zwei **Stripesätze** (RAID 0), dann werden diese **gespiegelt**. Fällt eine Platte aus, ist ihr
  **ganzer Stripesatz** außer Betrieb; jeder weitere Ausfall im anderen Satz kostet alles (bei vier Platten **2 von 3**
  möglichen Fällen). Der Rebuild muss den ganzen Stripesatz neu schreiben.
- **RAID 10 (1+0):** erst **Spiegelpaare** (RAID 1), dann Striping über die Paare. Tödlich ist nur noch der Ausfall
  des **Spiegelpartners** (**1 von 3**), der Rebuild kopiert eine Platte. → **RAID 10 ist robuster** und Praxisstandard.

| | **Hardware-RAID** | **Software-RAID** |
|---|---|---|
| Wer rechnet? | eigener **Controller** mit eigenem Prozessor | das **Betriebssystem** |
| Vorteil | entlastet die Server-CPU, oft mit Pufferspeicher (Cache) und Batterie- oder Flash-Schutz | keine Zusatzhardware |
| Nachteil | Kosten, Bindung an den Controller | belastet die CPU |

⛔ **RAID ist kein Backup.** RAID schützt vor dem **Ausfall einer Platte** – nicht vor versehentlichem Löschen,
Ransomware, Brand oder Diebstahl. Eine gelöschte oder verschlüsselte Datei ist **sofort auf allen Platten** gelöscht
bzw. verschlüsselt. Nur ein Backup hält **ältere Stände** getrennt vor (3-2-1-Regel oben). Gegen Stromausfall hilft
eine **USV**, nicht das RAID.

### Zugangs- vs. Zugriffskontrolle

**Wichtige Unterscheidung:**

| Kontrollart | Frage | Beispiel | Maßnahme |
|---|---|---|---|
| **Zutritt** (physisch) | Wer kommt in Gebäude und Räume? | Eingang, Serverraum | Ausweiskarte, Schlüssel, Pförtner |
| **Zugang** (Authentication) | Wer kommt an das System? | Login am PC | Passwort, PIN, Biometrie, 2FA |
| **Zugriff** (Authorization) | Wer darf welche Daten nutzen? | Dateiberechtigungen, DB-Rollen | ACL (Access Control List: Liste am Ordner, wer was darf), RBAC (Role-Based Access Control: Rechte hängen an Rollen wie „Buchhaltung“, Personen bekommen nur die Rolle) |

**Merksatz:** Zutritt ist die Tür zum Gebäude, Zugang die Anmeldung am System, Zugriff der Schlüssel zum einzelnen Aktenschrank (den Daten)!

⚠️ **Typische Falle:** Kann sich jemand anmelden, aber einen Ordner nicht öffnen, wirkt die **Zugriffs**kontrolle, nicht die Zugangskontrolle.

**Beispiel Dateiserver (Freigabe und NTFS):** Eine Netzfreigabe hat zwei Ebenen: die **Freigabeberechtigung** (wer über das Netz mit welcher Stufe zugreifen darf) und die **NTFS-Berechtigung** (wer darf im Dateisystem was). Beim Zugriff über das Netz gilt die **jeweils restriktivere**. Nach dem Prinzip der minimalen Rechte trägt auch die Freigabeebene nur die tatsächlich benötigte Gruppe ein; **Jeder – Vollzugriff** ist zu weit gefasst, weil der Schutz dann allein an den NTFS-Rechten hängt.

### Verschlüsselungstechniken (Wiederholung + Vertiefung)

- **Symmetrisch:** ein gemeinsamer Schlüssel, z. B. AES-256 (schnell, sicher). Geeignet für große Datenmengen und gespeicherte Daten („in Ruhe“, At-Rest). Problem: Der geheime Schlüssel muss sicher zum Empfänger kommen (Schlüsselaustausch)
- **Asymmetrisch:** Schlüsselpaar aus öffentlichem und privatem Schlüssel, z. B. RSA (langsam), für Schlüsselaustausch und Signaturen. Es löst das Austauschproblem, weil der öffentliche Schlüssel jedem bekannt sein darf. Das BSI empfiehlt für RSA seit 2024 mindestens 3.000 Bit; 2.048 Bit gelten als überholt
- **Hybrid:** TLS mit temporären Sessionkeys (praktischer Standard) – asymmetrisch für Authentifizierung und
  Schlüsselaustausch, symmetrisch (AES) für die Nutzdaten, weil asymmetrische Verfahren für große Datenmengen zu langsam sind
- **Schlüsselaustausch seit TLS 1.3:** Client und Server **berechnen** den Sitzungsschlüssel gemeinsam per **ECDHE** (Elliptic
  Curve Diffie-Hellman Ephemeral); er wird nie übertragen. Daraus folgt **Forward Secrecy (PFS):** Wer später den privaten
  Serverschlüssel stiehlt, kann alte Mitschnitte nicht entschlüsseln. Den früheren RSA-Schlüsseltransport hat TLS 1.3 gestrichen.

⚠️ **Typische Falle: Welcher Schlüssel wofür?** (asymmetrisch)

| Ziel | Absender benutzt | Empfänger benutzt |
|---|---|---|
| **Verschlüsseln** (nur der Empfänger soll lesen) | **öffentlichen** Schlüssel des **Empfängers** | eigenen **privaten** Schlüssel |
| **Signieren** (Herkunft und Unverändertheit belegen) | eigenen **privaten** Schlüssel | **öffentlichen** Schlüssel des **Absenders** |

Der private Schlüssel wird **nie** verschickt.

**Unsichere Protokolle und ihr sicherer Ersatz:** Telnet, HTTP, FTP und POP3 übertragen alles im Klartext – auch Passwörter.

| unsicher | sicherer Ersatz |
|---|---|
| Telnet (Konsole) | **SSH**, Port 22 |
| HTTP | **HTTPS** = HTTP über TLS, Port 443 |
| FTP | **SFTP** (Dateiübertragung über SSH) oder FTPS (FTP über TLS) |
| POP3 / IMAP | **POP3S** (Port 995) / **IMAPS** (Port 993) |

Netzfreigaben gibt man nie ins Internet frei. Außendienst und Homeoffice greifen über ein **VPN** zu (siehe Modul 04, Abschnitt „VPN“).

**Sicherheitsmaßnahme und OSI-Schicht:** VLAN-Trennung und Port-Security → Schicht 2 · Paketfilter → Schicht 3 und 4
(IP-Adresse, Port) · IPsec-VPN → Schicht 3 · TLS → Schicht 6 (Prüfungszuordnung) · Proxy-Firewall → Schicht 7.

### Hashwerte, Zertifikate, digitale Signaturen

| Konzept | Definition | Einsatz | Beispiel |
|---|---|---|---|
| **Hashwert** | Ergebnis einer Einwegfunktion, wie ein Fingerabdruck der Datei: gleiche Eingabe → gleicher Hashwert, schon eine kleine Änderung → völlig anderer Hashwert; nicht umkehrbar | Integritätsprüfung; Passwort-Speicherung nur mit langsamem Verfahren und Salt | SHA-256 (Integrität), bcrypt/scrypt/Argon2 (Passwörter) |
| **Zertifikat** | bestätigt, dass ein öffentlicher Schlüssel zu einer Person oder einem Server gehört; ausgestellt und signiert von einer Zertifizierungsstelle (CA = Certificate Authority) | Webseiten-Authentizität, Vertrauen | SSL/TLS-Zertifikat |
| **Digitale Signatur** | Hash wird mit privatem Schlüssel signiert → Authentizität + Integrität (Nichtabstreitbarkeit; rechtlich der Unterschrift gleichgestellt nur als qualifizierte Signatur nach eIDAS) | E-Mail-Authentizität, Vertragsunterzeichnung | Signierung mit privatem RSA-Schlüssel |

**Digitale Signatur Schritt für Schritt:**
1. Der Absender bildet den Hashwert des Dokuments.
2. Er verschlüsselt den Hashwert mit seinem **privaten** Schlüssel. Das Ergebnis ist die Signatur.
3. Dokument und Signatur gehen zusammen an den Empfänger.
4. Der Empfänger entschlüsselt die Signatur mit dem **öffentlichen** Schlüssel des Absenders und erhält den ursprünglichen Hashwert.
5. Er bildet den Hashwert des Dokuments selbst und vergleicht. Sind beide gleich, ist das Dokument unverändert und stammt vom Absender.

⚠️ **Typische Fallen:**
- Eine Signatur macht den Inhalt **nicht geheim**, dafür braucht es zusätzlich Verschlüsselung.
- Ein **selbstsigniertes Zertifikat** passt nur für Tests. Browser warnen davor, weil keine Zertifizierungsstelle die Identität bestätigt.
- Ein Zertifikat sagt nichts darüber, ob der Server frei von Schadsoftware ist.

### Authentifizierung und Autorisierung

**Authentifizierung** prüft, **wer** jemand ist (z. B. Anmeldung mit Passwort). **Autorisierung** legt danach fest, **was** er darf (z. B. Ordner lesen, aber nicht ändern).

**Authentifizierungs-Faktoren:**
1. **Wissen** (was ich weiß): Passwort, PIN, Geheimfrage. Schwäche: lässt sich erraten oder per Phishing abfangen
2. **Besitz** (was ich habe): Hardware-Token, Smartphone, Smartcard. Schwäche: kann verloren gehen
3. **Biometrie** (was ich bin): Fingerabdruck, Iris-Scan, Gesichtserkennung. Schwäche: lässt sich nach einem Diebstahl nicht zurücksetzen

**Zwei-Faktor-Authentifizierung (2FA):** Kombination von zwei **verschiedenen** Faktoren (z. B. Passwort + Authenticator-App oder Hardware-Token). Der Oberbegriff für zwei oder mehr Faktoren ist MFA.

⚠️ **Typische Falle:** Passwort + PIN ist **keine** Zwei-Faktor-Authentifizierung, denn beides ist Wissen.

**Passwort-Policy bewerten:**
- ✓ Mindestens 12 Zeichen, Passphrasen bevorzugt
- ✓ Keine erzwungenen Wechsel ohne Anlass
- ✓ Sichere Speicherung (gehasht mit Salt, langsames Verfahren)
- ✗ Viele Zeichenarten erzwingen statt Länge (führt zu Mustern wie „Sommer2026!“)
- ✗ Regelmäßiger Wechsel ohne Anlass (das BSI rät davon ab)

### Personal Firewall konfigurieren

Eine **Personal Firewall** (Host-Firewall, z. B. die Windows-Firewall) läuft **auf dem einzelnen Rechner** und schützt nur ihn. Anders als die Netzwerk-Firewall am Übergang zum Internet kennt sie die **Programme**: Ihre Regeln können für eine bestimmte Anwendung gelten.

- **Ein-/Ausgangsregeln definieren:** Welche Anwendung darf nach draußen, welche Verbindung darf herein?
- **Beispiel:** Webbrowser erlaubt, aber P2P-Software (Peer-to-Peer, z. B. Tauschbörsen) blockiert
- **Softwarezugriff auf das Internet sperren:** eine **ausgehende** Regel für das Programm (Programmpfad) mit der Aktion **Blockieren** – das Programm läuft weiter, kommt aber nicht mehr ins Netz. In der Werkseinstellung blockiert die Windows-Firewall eingehende und erlaubt ausgehende Verbindungen; darum braucht das Sperren eine ausgehende Regel.
- **Standardrichtung:** Deny by default (erst zulassen, was nötig ist)
- **Regelreihenfolge:** Ein Firewall-Regelwerk wird **von oben nach unten** geprüft; die **erste passende Regel** entscheidet, spätere werden nicht mehr gelesen. Ein breites Verbot vor einer engen Erlaubnis macht diese wirkungslos – darum stehen spezielle Regeln oben und die Standardregel (alles verbieten) ganz unten. So arbeiten die meisten Netzwerk-Firewalls und Paketfilter, und so rechnen Prüfungsaufgaben mit nummerierten Regeln. ⚠️ **Ausnahme Windows-Firewall:** Dort zählt nicht die Reihenfolge. Eine Blockieren-Regel hat Vorrang vor einer Zulassen-Regel.
- **Netzwerkprofile:** Windows unterscheidet Domäne, Privat und Öffentlich; im öffentlichen WLAN gelten die strengsten Regeln.
- **Zentral statt am Einzelplatz:** Im Unternehmen setzt die IT die Regeln per Gruppenrichtlinie, damit Benutzer sie nicht abschalten oder aufweichen.

**Merksatz:** Die Netzwerk-Firewall schützt das Netz an der Grenze, die Personal Firewall schützt den Rechner – und kennt die Programme.

### Netzwerk-Firewalls und DMZ (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3.

Eine **Netzwerk-Firewall** steht am Übergang zwischen Netzen (z. B. LAN ↔ Internet); über sie läuft der gesamte
Verkehr nach außen. Die Firewall-Arten unterscheiden sich darin, **wie tief** sie ein Paket prüfen:

| Art | prüft | Merkmal |
|---|---|---|
| **Paketfilter** (statisch, zustandslos) | jedes Paket **einzeln** nach IP-Adressen, Protokoll und **Ports** (Schicht 3/4) | schnell und einfach; kennt keine Verbindung – Antwortpakete brauchen eine eigene Regel |
| **Stateful Inspection** (zustandsorientierter Paketfilter) | wie der Paketfilter **plus Verbindungszustand** (Schicht 3/4) | führt eine **Verbindungstabelle**; Antworten auf eine erlaubte, von innen aufgebaute Verbindung lässt sie automatisch durch, unaufgeforderte Pakete von außen nicht |
| **Application-Level-Gateway** (Proxy-Firewall) | den **Inhalt** bis zur **Anwendungsschicht** (Schicht 7), z. B. HTTP | der Proxy baut **eigene** Verbindungen nach außen auf, Client und Server sprechen nie direkt; kann Inhalte filtern, ist aber langsamer |
| **Next-Generation Firewall** (NGFW) | Anwendungen und Inhalte (Deep Packet Inspection) | erkennt Anwendungen unabhängig vom Port, oft mit integriertem IPS (siehe unten) |

Im Netzplan der IHK steht das Firewall-Symbol für eine **Stateful Inspection Firewall** (bis Schicht 4).

Die Firewall arbeitet mit einem **Regelwerk** (Adressen, Ports, Verbindungszustand) und lässt nur ausdrücklich Erlaubtes durch (Deny by Default). ⚠️ **Sie sieht nur Verkehr, der über sie läuft:** Zugriffe zwischen zwei Abteilungen *innerhalb* des LAN laufen nicht über die Firewall am Internetzugang. Dafür trennt man die Abteilungen, z. B. mit VLANs und einer Zugriffsregel (ACL) am Übergang oder mit einer internen Firewall (siehe Modul 03, Abschnitt 3.1, VLAN).

**DMZ (Demilitarisierte Zone):** ein **eigenes Netzsegment** zwischen Internet und LAN für Server, die **aus dem
Internet erreichbar** sein müssen – Webserver, Mailserver, Shop. Wird ein solcher Server übernommen, steht der Angreifer
in der DMZ, **nicht im internen LAN**. Aufbau: **zwei Firewalls** (Internet → äußere Firewall → DMZ → innere Firewall →
LAN) oder **eine Firewall mit drei Schnittstellen** (Internet, DMZ, LAN). Typische Regeln:
- Internet → DMZ: nur die nötigen Dienste (z. B. TCP 443 zum Webserver, 25 zum Mailserver)
- Internet → LAN: **gesperrt**
- DMZ → LAN: gesperrt bis auf eng begrenzte Ausnahmen (z. B. Webserver → Datenbank auf genau einem Port)
- LAN → DMZ und LAN → Internet: nach Bedarf erlaubt

Interne Server (Dateiserver, Datenbank mit Kundendaten, Domänencontroller) gehören **nicht** in die DMZ.

**Merksatz:** Je tiefer die Firewall prüft, desto mehr erkennt sie – und desto langsamer ist sie. Was von außen
erreichbar sein muss, steht in der DMZ, nie im LAN.

### Angriffserkennung: IDS und IPS (AP2)

> **AP2-Stoff** (Prüfungskatalog Teil 2) – hier für die Klausur im LF3.

Eine Firewall entscheidet nach **Regeln** (Adresse, Port), ob eine Verbindung erlaubt ist. Ein Angriff, der über
eine **erlaubte** Verbindung kommt (z. B. Port 443 zum Webserver), läuft durch. Dafür gibt es die Angriffserkennung – bei HTTPS sieht sie den Inhalt
allerdings nur mit **TLS-Inspection** (siehe ⚠️ Verschlüsselung unten):

| | **IDS** – Intrusion Detection System | **IPS** – Intrusion Prevention System |
|---|---|---|
| Aufgabe | erkennt Angriffe und **meldet** sie (Alarm) | erkennt Angriffe und **blockiert** sie (verwirft Pakete, unterbricht Verbindungen) |
| Lage | **passiv** – bekommt eine **Kopie** des Verkehrs über einen **Spiegelport** (Port Mirroring, SPAN) des Switches oder einen TAP | **inline** – liegt direkt im Datenstrom |
| Folge | bremst nichts, ein Ausfall unterbricht nichts; ein Fehlalarm stört den Betrieb nicht | jedes Paket läuft hindurch; ein **Fehlalarm kann legitime Verbindungen blockieren** |

**Bauformen:**
- **NIDS** (netzwerkbasiert) – beobachtet den Verkehr eines ganzen **Netzsegments**, z. B. am Spiegelport.
- **HIDS** (hostbasiert) – läuft als Software **auf einem Rechner** und wertet Logdateien, Prozesse und Dateien aus.
  Typisch ist die **Integritätsprüfung**: Das HIDS speichert **Prüfsummen (Hashes)** wichtiger Systemdateien und meldet,
  wenn sich eine Datei unerwartet ändert.

**Platzierung im Netzplan:** Ein NIDS sieht nur den Verkehr des Segments, an dem es hängt.
- **Hinter der Firewall** (im LAN bzw. in der DMZ): sieht nur, was die Firewall **durchgelassen** hat – also genau die
  Angriffe, die über erlaubte Verbindungen kommen; wenige, aussagekräftige Alarme. Üblicher Platz.
- **Vor der Firewall** (Richtung Internet): sieht **alle** Angriffsversuche, auch die, die die Firewall ohnehin
  abweist – viele Alarme ohne Handlungsbedarf.
- **In der DMZ:** überwacht die aus dem Internet erreichbaren Server, das häufigste Angriffsziel.
- Ein **IPS** steht **inline** zwischen Firewall und zu schützendem Netz; ein **HIDS** läuft auf dem einzelnen Server.

**Erkennungsmethoden** (beide Bauformen können beide nutzen):
- **Signaturbasiert** – vergleicht mit **Mustern bekannter Angriffe**; wenige Fehlalarme, braucht **regelmäßige Updates**,
  ist blind für Neues.
- **Anomaliebasiert** – lernt zuerst das **normale Verhalten** und meldet Abweichungen; erkennt auch neue Angriffe
  (Zero-Day), neigt aber zu mehr Fehlalarmen.

**Fehlalarme:** **False Positive** = Alarm, obwohl der Verkehr harmlos war. **False Negative** = ein echter Angriff wird
übersehen – der gefährlichere Fehler. Blockiert ein IPS nach einem Signatur-Update legitimen Verkehr, wird der Fall
**geprüft** und eine **gezielte Ausnahme** angelegt – nicht das IPS abgeschaltet oder auf Updates verzichtet.

**Typisches Muster:** Viele Verbindungsversuche auf **viele verschiedene Ports** von **einer** Adresse = **Portscan**
(Suche nach offenen Diensten, oft Vorbereitung eines Angriffs).

⚠️ **Verschlüsselung:** Bei HTTPS ist der Inhalt per **TLS** verschlüsselt. Ein NIDS sieht nur Verbindungsdaten
(Adressen, Ports, Zeitpunkte) – außer der Verkehr wird an einer Stelle entschlüsselt (**TLS-Inspection**) oder ein HIDS
prüft auf dem Server.

**Next-Generation Firewall (NGFW):** prüft nicht nur Adressen und Ports wie ein einfacher **Paketfilter**, sondern
erkennt **Anwendungen** und Inhalte (Deep Packet Inspection) und bringt oft ein **integriertes IPS** mit.

**Reaktion auf einen Alarm:** (1) Alarm prüfen – echter Angriff oder Fehlalarm? (2) betroffenes System eingrenzen,
z. B. vom Netz trennen (3) Ursache und Ausmaß analysieren, Spuren sichern – das System dafür eingeschaltet lassen, denn Ausschalten vernichtet
flüchtige Spuren im Arbeitsspeicher (RAM) (4) Schwachstelle beheben, System bereinigen
(5) Vorfall dokumentieren, Regeln anpassen.

| System | Hauptaufgabe |
|---|---|
| Firewall | erlaubt oder sperrt Verbindungen nach Regeln |
| IDS | erkennt Angriffe und meldet sie |
| IPS | erkennt Angriffe und blockiert sie im Datenstrom |
| Virenscanner | findet Schadsoftware in Dateien auf dem Rechner |

**Merksatz:** IDS und IPS **ergänzen** Firewall und Virenschutz, sie ersetzen sie nicht.

---

## Typische IHK-Aufgabenstellungen

1. **Schutzbedarfsanalyse für ein konkretes Szenario durchführen** (Tabelle ausfüllen, Begründungen geben)
2. **Unterschied zwischen Anonymisierung und Pseudonymisierung erklären** und DSGVO-Konsequenzen benennen
3. **Backup-Verfahren vergleichen** (Speicherbedarf, Wiederherstellung, Wochenplan berechnen)
4. **Sicherheitsmaßnahmen für einen Arbeitsplatz mit sensiblen Daten empfehlen** (technisch und organisatorisch)
5. **BSI IT-Grundschutz-Bausteine einem Szenario zuordnen** und Maßnahmen ableiten
6. **Social-Engineering-Angriffe unterscheiden und Gegenmaßnahmen ableiten** (Phishing, Spear-Phishing, CEO-Fraud, Pretexting, Baiting, Tailgating)
7. **Drei Erkennungsmerkmale einer Phishing-Mail nennen und begründen**, warum sie ein Warnsignal sind

---

## Selbsttest

**Frage 1:** Definieren Sie die CIA-Schutzziele und geben Sie je ein praktisches Beispiel aus Ihrem Arbeitsalltag.

<details>
<summary>Lösung anzeigen</summary>

- **Verfügbarkeit:** System ist verfügbar, wenn es angefordert wird (z. B. Webserver erreichbar). Maßnahme: Redundante Server, Backups.
- **Vertraulichkeit:** Nur Berechtigte können Daten einsehen (z. B. Gehälter). Maßnahme: Verschlüsselung, Zugriffskontrolle.
- **Integrität:** Daten sind unverfälscht (z. B. Rechnungsbetrag nicht manipuliert). Maßnahme: Hashwerte, digitale Signaturen.

</details>

**Frage 2:** Welcher Unterschied besteht zwischen einem IT-Sicherheitsbeauftragten und einem Datenschutzbeauftragten? Ist der DSB eine gesetzliche Pflicht?

<details>
<summary>Lösung anzeigen</summary>

- **IT-Sicherheitsbeauftragter:** Generelle Informationssicherheit (Schutzziele, Richtlinien), i. d. R. freiwillig.
- **Datenschutzbeauftragter:** Speziell personenbezogene Daten, DSGVO/BDSG-Compliance.
- **Pflicht:** Nicht für jeden Betrieb, sondern unter Bedingungen — nach § 38 BDSG i. d. R. ab 20 Personen, die ständig mit automatisierter Verarbeitung personenbezogener Daten beschäftigt sind; unabhängig davon nach Art. 37 DSGVO u. a. bei umfangreicher Verarbeitung besonderer Datenkategorien.

</details>

**Frage 3:** Sie sichern täglich 50 GB neue Daten. Welches Backup-Verfahren würden Sie für eine Wochenplanung empfehlen und warum?

<details>
<summary>Lösung anzeigen</summary>

Beide Varianten durchrechnen (Vollsicherung Mo: 500 GB Datenbestand, danach täglich 50 GB Änderungen):

**Differenziell** (sichert immer alles seit Mo — wächst täglich):
- Di 50, Mi 100, Do 150, Fr 200, Sa 250, So 300 GB → Summe Di–So: 1.050 GB (+ 500 GB Voll = 1.550 GB)
- Wiederherstellung: Voll + letzte differenzielle Sicherung (nur 2 Sätze) → einfach und schnell

**Inkrementell** (sichert nur seit der letzten Sicherung — konstant):
- Di–So: je 50 GB → Summe 300 GB (+ 500 GB Voll = 800 GB)
- Wiederherstellung: Voll + alle 6 inkrementellen Sätze in richtiger Reihenfolge → aufwendiger, fehleranfälliger

**Empfehlung:** Bei knappem Speicher inkrementell, bei Priorität auf schneller/einfacher Wiederherstellung differenziell. In der IHK-Prüfung: Rechenweg und Begründung zeigen!

</details>

**Frage 4:** Erklären Sie die 3-2-1-Backup-Regel und nennen Sie konkrete Medien für ein mittelständisches Unternehmen.

<details>
<summary>Lösung anzeigen</summary>

**3-2-1-Regel:**
- **3 Kopien:** Original + 2 Backups (Original + Backup1 vor Ort + Backup2 offsite)
- **2 Medientypen:** z. B. Festplatte (NAS) + Tape oder Cloud
- **1 Kopie offsite:** Schutz vor Brand, Wasserschaden, Diebstahl

**Beispiel für Mittelstand:**
- Backup1: NAS im Serverraum (täglich)
- Backup2: externe Festplatte oder Band, vom Netz getrennt und außer Haus gelagert (wöchentlich)
- Zusätzlich möglich, Backup3: Cloud-Speicher oder externes Rechenzentrum (monatlich)

</details>

**Frage 5:** Unterscheiden Sie Zugangs- und Zugriffskontrolle an einem Beispiel aus einem Unternehmen.

<details>
<summary>Lösung anzeigen</summary>

- **Zugang:** Wer kommt an das System? → Login mit Benutzername und Passwort. (Ins Gebäude zu kommen, z. B. mit Ausweiskarte, ist **Zutritt**.)
- **Zugriff:** Wer darf welche Daten sehen? → Dateirechte: Max (Entwickler) hat Zugriff auf Quellcode, Maria (HR) nicht.
- **Praxis:** Max kann sich am PC anmelden (Zugang), aber nicht die Personaldatenbank öffnen (Zugriff blockiert).

</details>

---

**Frage 6:** Eine Mitarbeiterin erhält eine E-Mail: „Ihr Konto wird in 24 Stunden gesperrt. Klicken Sie hier und bestätigen Sie Ihr Passwort." Um welchen Angriff handelt es sich, woran erkennt man ihn, und wie muss sie reagieren?

<details>
<summary>Lösung anzeigen</summary>

**Angriff:** **Phishing** — eine Form des Social Engineering. (Wäre die Mail mit Namen, Abteilung und einem echten Vorgang personalisiert, wäre es **Spear-Phishing**.)

**Erkennungsmerkmale:** künstlicher **Zeitdruck** („24 Stunden"), Aufforderung zur **Passworteingabe** über einen Link — kein seriöser Anbieter fragt so nach Zugangsdaten —, dazu meist eine **abweichende Absenderadresse** und eine **unpersönliche Anrede**.

**Reaktion:** nicht klicken, nicht antworten, keine Daten eingeben. **Über einen bekannten zweiten Kanal rückfragen** (Telefonnummer aus dem Vertrag, nicht aus der Mail) und die Mail **an die IT bzw. den IT-Sicherheitsbeauftragten melden** — auch dann, wenn nichts passiert ist. Falls doch geklickt wurde: **sofort melden und das Passwort ändern.**

</details>

## Zusammenfassung & Lernhilfen

**Eselsbrücken:**
- **CIA:** Vertraulichkeit (C), Integrität (I), Verfügbarkeit (A) — drei Säulen, auf keine kann man verzichten!
- **TOM:** Technische + Organisatorische Maßnahmen = Doppelschlag gegen Risiken
- **Zutritt, Zugang, Zugriff:** Zutritt = Tür zum Gebäude, Zugang = Anmeldung am System, Zugriff = Akte (Was darf?).
- **Anonymisierung:** Weg für immer; Pseudonymisierung: Wiederherstellbar mit Schlüssel.
- **3-2-1:** Drei Kopien, zwei Medien, eine offsite.

**Empfohlene Vertiefung:**
- BSI IT-Grundschutz-Kompendium (bsi.bund.de)
- DSGVO Art. 32, 37 (technische/organisatorische Maßnahmen, DSB-Pflichten)
- ISO 27001 Übersicht (Struktur ISMS)
