# Tests

Jeder Test **startet sich seinen eigenen Server** auf einem eigenen Port und legt seine eigene
Datenbank unter `/tmp` an; danach räumt er beides wieder weg. Es muss also **nichts vorbereitet
werden** — ein einzelner Test läuft so:

```bash
node tests/pause-beispiele.js
```

Alles auf einmal (dauert etwa eine Dreiviertelstunde):

```bash
for t in tests/*.js; do
  printf '%-40s' "$(basename "$t")"
  timeout 700 node "$t" >/dev/null 2>&1 && echo OK || echo FEHLER
done
```

Zwei Ausnahmen von „nichts vorbereiten":

* **Browser-Tests** brauchen einmalig `chrome-headless-shell` (siehe ganz unten).
* **`*-prodklon.js`** arbeiten gegen eine **Kopie** der Produktivdaten unter `/tmp/prodklon.db`.
  Fehlt die Kopie, überspringen sie sich mit Hinweis statt zu scheitern. Holen mit:

  ```bash
  scp <server>:/pfad/arbeitsdoku/data/arbeitsdoku.db /tmp/prodklon.db
  ```

  Die Kopie liegt bewusst außerhalb des Projekts und wird von den Tests **nie beschrieben**; sie
  prüfen das am Ende sogar per SHA-256 nach.

> Die frühere Anleitung („Server auf :3000 mit `npm run clone-db` vorbereiten, alle Passwörter
> `test`") galt nur noch für eine Handvoll alter Tests und führte in die Irre — sie ist ersetzt.
> Die wenigen Tests, die eine besondere Vorbereitung brauchen, sagen es im Kopf der Datei.

## Vollständige Liste

<!-- TESTLISTE:START — erzeugt von scripts/generate-test-index.js, nicht von Hand ändern -->

**308 Tests.** Die Beschreibung ist jeweils die erste Kommentarzeile der Datei.

| Test | prüft |
|---|---|
| `ablage-hinweis-ui.js` | Ablage (Dokumente): In jedem Ordner steht, dass alle Mitarbeiter sie sehen — und wer ablegen darf, liest, was nicht hineingehört. |
| `abnahme-undeployed-ui.js` | ABNAHME-TEST über ALLE noch nicht deployten Änderungen (Bugliste v6, Runden 1–4). |
| `abschluss-audit-ui.js` | Das Protokoll des Abrechnungs-Abschlusses — im Browser gelesen und gefiltert. |
| `abschluss-ausstellen.js` | Ausstellen von Mitarbeitern unter dem Abrechnungs-Abschluss. |
| `abschluss-gleichheit.js` | DIE zentrale Probe zum Abrechnungs-Abschluss: Ändert das Abschließen eine angezeigte Zahl? |
| `abschluss-haerte.js` | Härtetest für den Abrechnungs-Abschluss: gezielt die Fälle, in denen die Mechanik brechen KANN. |
| `abschluss-nachtrag.js` | Nachträge in einem bereits abgerechneten Monat: kommen die Stunden am Ende beim Mitarbeiter an? |
| `abschluss-posteingang.js` | Der Posteingang darf nach einem Abschluss nicht auf ewig verstopfen (Alex, 31.08.2026). |
| `abschluss-prodklon.js` | Abrechnungs-Abschluss gegen eine KOPIE der Produktivdaten. |
| `abschluss-statistik-monat-ui.js` | Der „abgerechnet"-Hinweis auf der Statistik gehört zum ANGEWÄHLTEN Zeitraum. |
| `abschluss-statistik-prodklon.js` | Der zeitraum-bezogene „abgerechnet"-Hinweis an ECHTEN Daten. |
| `abschluss-ui-knoepfe.js` | Jeder Knopf und jeder Dialog des Abrechnungs-Abschlusses — im echten Browser bedient. |
| `abschluss-ui.js` | Abrechnungs-Abschluss in der Oberfläche. |
| `abschluss.js` | Abrechnungs-Abschluss: Wächter, Abschluss-Ablauf und Admin-Ausweg. |
| `absence-conflict.js` | Test: Doppelbuchung innerhalb derselben Stufe wird verhindert, stufenübergreifend bleibt erlaubt. |
| `absence-overlap.js` | Regressionstest: prioritätsbewusste Abwesenheits-Zählung (gemeinsame Quelle für |
| `absence-reapply-ui.js` | UI-Smoke (Puppeteer): Abwesenheits-Papierkorb bietet „Neu beantragen" (kein „Wiederherstellen"), |
| `absturzschutz.js` | Absturz-Schutz (R2) und Mitarbeiter-Anlage ganz oder gar nicht (R19), 29.09.2026. |
| `abwesenheitskalender-ui.js` | Abwesenheitskalender: wer fehlt wann, alle Mitarbeiter auf einen Blick (Alex, 28.08.2026). |
| `alle-abmelden-ui.js` | „Auf allen Geräten abmelden" — der Knopf darf einen NICHT selbst hinauswerfen (Alex, 23.08.2026). |
| `altdb-spalten.js` | Ein sehr altes Backup einspielen — und trotzdem hineinkommen. |
| `anmelde-bremse-ui.js` | Anmeldemaske: Ist ein Konto gebremst, sagt die Maske, wie lange — und danach kommt der Richtige hinein. |
| `anmelde-bremse.js` | Anmelde-Bremsen: nach 10 Fehlversuchen kommt 429 mit deutscher Meldung — Login je Adresse, Code-Bestätigung je Konto. |
| `anmeldung-eingang.js` | Anmelde-Eingang: Eingaben müssen Text sein, der Name kommt gekürzt ins Protokoll, und viele Fehlversuche auf EIN Konto werden gebremst, nicht gesperrt. |
| `ansicht-erhalten-ui.js` | Puppeteer-Test (B10): Ansicht bleibt über Neuaufbauten hinweg erhalten. |
| `arbeitsbeginn-prodklon.js` | Abwaertskompatibilitaet des Arbeitsbeginns — der Aussperr-Fall. |
| `arbeitsbeginn-ui.js` | Arbeitsbeginn je Mitarbeiter + Zeit-Vorbelegung, die nie unmöglich ist. |
| `arbeitstage-ui.js` | Gearbeitete Tage in der Statistik — Oberfläche (Alex, 30.09.2026). |
| `arbeitstage.js` | Gearbeitete Tage und Spesen-Aufteilung — Statistik, Lohn-CSV, PDF (Alex, 30.09.2026). |
| `arbeitszeitrecht-regeln.js` | Die Gesetzesregeln selbst: ArbZG und JArbSchG als Falltabelle (Alex, 26.08.2026) |
| `audit-beschriftungen.js` | Jede protokollierte Aktion braucht eine Beschriftung (Alex, 26.08.2026) |
| `audit-events.js` | Audit-Events-Test: prüft, dass login_success, logout (manuell), session_expired (abgelaufenes |
| `auftrags-kategorien-ui.js` | Die drei Board-Ansichten: Alle · Mitarbeiter · Kategorien (Alex, 15.09.2026). |
| `auftrags-kategorien.js` | Auftrags-Kategorien: „Kleinarbeiten", „PV", „Zählerschrank" … (Alex, 15.09.2026) |
| `ausgeschiedene-zeitraum-ui.js` | Ausgeschiedene nur im Zeitraum ihrer Anstellung (29.09.2026). |
| `aushang-mitternacht-ui.js` | Ein Aushang, der kurz nach Mitternacht geschrieben wurde, muss auf der Willkommensseite stehen. |
| `aushang-sprung-ui.js` | Aushänge auf der Willkommensseite sind anklickbar (Alex, 07.08.2026). |
| `aussperren-prodklon.js` | Kann sich jemand aussperren? Gegen eine KOPIE der echten Produktivdaten (Alex, 23.08.2026). |
| `ausstellen-zweifaktor.js` | Was bleibt liegen, wenn jemand ausgestellt wird? (Alex, 25.08.2026) |
| `austritt-vormerken-ui.js` | Vorgemerkter Austritt in der Oberfläche (Alex, 04.09.2026). |
| `austritt-vormerken.js` | Ausstellen mit ZUKÜNFTIGEM Austrittsdatum: vormerken statt sofort aussperren. |
| `auszahlung-ablehnung.js` | Was passiert, wenn der Mitarbeiter eine Auszahlung ABLEHNT (Alex, 06.09.2026)? |
| `auszahlung-durchrechnung.js` | Alex' Szenario, Ende zu Ende durchgerechnet (06.09.2026): |
| `auszahlung-gesamtbild.js` | Das GESAMTBILD (Alex, 06.09.2026): mehrere Aufbau-Phasen, Freizeitausgleich dazwischen, |
| `auth-active-guard.js` | API-Test (B1): Ein bereits ausgestelltes JWT wird sofort abgelehnt (401), sobald der Nutzer ausgestellt ist — |
| `avatar-api.js` | Profilbilder: Hochladen, Ausliefern, Entfernen — und vor allem, wer sie NICHT sehen darf. |
| `avatar-fehlt-ui.js` | Profilbild fehlt auf der Platte: keine hängenden Verbindungen, ein Abruf je Person, nicht dauernd neu fragen. |
| `avatar-orte-ui.js` | Profilbild an den Stellen, die am 05.10.2026 dazugekommen sind (Alex: „konsistent auch in der Wochen- und |
| `avatar-ui.js` | Profilbilder in der Oberfläche: hochladen, in der Kopfzeile sehen, wieder entfernen. |
| `avatar-zuschnitt-ui.js` | Das Zuschnitt-Fenster im Browser: schieben, zoomen, mit dem Finger bedienen (Alex, 23.08.2026). |
| `avatar-zuschnitt.js` | Der Nutzer bestimmt den Ausschnitt seines Profilbilds (Alex, 23.08.2026). |
| `backup-altbestand.js` | Die einmalige Umstellung der vorhandenen Klartext-Sicherungen (Alex, 24.08.2026). |
| `backup-einspielen-ui.js` | Eine verschlüsselte Sicherung über die Oberfläche einspielen (Alex, 24.08.2026). |
| `backup-empfaenger-ui.js` | Die Empfängerliste, geklickt statt aufgerufen (Alex, 25.08.2026). |
| `backup-empfaenger.js` | Wer darf Sicherungen öffnen? — die Liste in der Backup-Karte (Alex, 25.08.2026) |
| `backup-entschluesseln-ui.js` | Das Hilfsprogramm für den Ernstfall — geöffnet wie durch einen Doppelklick. |
| `backup-krypto.js` | Der Container für verschlüsselte Sicherungen (Alex, 24.08.2026). |
| `backup-naechtlich.js` | Die nächtliche Sicherung: verschlüsselt sie, und was packt sie ein? |
| `backup-restore.js` | Backup-Round-Trip + dynamisches Restore-Limit: Backup herunterladen → wieder einspielen (200), |
| `backup-verschluesselt.js` | Die Sicherung verlässt den Server verschlüsselt — und der Server kann sie nicht öffnen. |
| `badge-nachziehen-ui.js` | Der Coin zeigte eine offene Bestellung an, obwohl die Liste leer war (Alex, 29.07.2026, Handy). |
| `barcode-haerte.js` | Barcode-Kette: die Grenzfälle, die im Lager irgendwann kommen. |
| `barrierefrei-prodklon.js` | Prod-Klon-Pruefung fuer B8b (Tastatur/Screenreader). |
| `barrierefrei-ui.js` | Puppeteer-Test (B8b): Bedienung per Tastatur und mit Screenreader. |
| `benachrichtigungen-umzug.js` | Die Benachrichtigungen sind von ihrer eigenen Seite nach „Mein Konto" umgezogen (Alex, |
| `bestellrecht-ui.js` | Das Bestellrecht, geklickt statt aufgerufen (Alex, 25.08.2026). |
| `bestellrecht.js` | Bestellen, wenn Chef und Chefin im Urlaub sind (Alex, 25.08.2026) |
| `bestellt-rueckweg.js` | „Bestellt" mit Rückweg, bestellte Einträge gesperrt (R12, 25.09.2026). |
| `board-archive-ampel-ui.js` | Archiv/Reopen + Dringlichkeitsampel (Chef/Admin). MA hat weder Ampel noch Archiv-Zugriff. |
| `board-assign-all-ui.js` | Zuteilbarkeit: ALLE Nutzer außer Admin (Chef, Buchhalter, Mitarbeiter) sind im Projekt-Formular auswählbar |
| `board-ausgeschieden-ui.js` | Was wird aus den Aufträgen, wenn jemand die Firma verlässt? |
| `board-live-buffer-ui.js` | Live-Test (3 Browser): ändert Client A einen Zielstatus, müssen Client B und C OHNE Reload |
| `board-live-ui.js` | Multi-Client-Live-Test (mehrere Puppeteer-Clients gleichzeitig): Chef legt/erledigt/öffnet einen Auftrag, |
| `board-mobile-ui.js` | Mobile-Ansicht des Boards (390×844): Spalten horizontal wischbar, vertikal scrollbar, Kachel/Detail, |
| `board-permissions-workflow.js` | Umfassender Rechte-/Workflow-Test (Puppeteer + API) rund um das Auftrags-Board: |
| `board-stelle-halten-ui.js` | Bleibt die Stelle, an der ich arbeite? (Alex, 15.09.2026) |
| `browser-absences.js` | Headless-Browser-Test (Puppeteer) für die Abwesenheits-Logik — echte UI-Klicks. |
| `browser-smoke.js` | Headless-Browser-Smoke-Test (Puppeteer) — klickt echte UI-Abläufe durch, rollenbasiert. |
| `bugliste-r15-r16-r17.js` | Drei kleine Punkte der Bugliste v7 (29.09.2026): |
| `bugliste-v6-api.js` | API-Test Bugliste v6: |
| `bugliste-v6-ui.js` | Puppeteer-Test Bugliste v6 (Frontend): |
| `bugliste-v6b-api.js` | Unit/API-Test Bugliste v6, Runde 2: |
| `bugliste-v6b-ui.js` | Test Bugliste v6, Runde 2 (API + UI): |
| `complex-saldo-versioning.js` | Komplexer Integrationstest: Berechnung (Soll/Ist/Ueber) + Versionierung (Papierkorb/History) |
| `csv-formeln.js` | CSV-Exporte: Zellen, die wie eine Formel beginnen, kommen entschärft in die Datei — Zahlen bleiben Zahlen. |
| `deploy-vollstaendigkeit.js` | Probe: Überträgt deploy.sh WIRKLICH alles, was der Server zum Starten braucht? |
| `doc-limits.js` | Dokument-Limits-Test: kombinierter /limits-Endpunkt (Validierung + Pro-Datei≤Gesamt) und das |
| `double-submit-ui.js` | Puppeteer-Test: globaler Doppel-Submit-Schutz. |
| `eintrag-doppelt-regie.js` | Doppelte Einträge (Rückfrage statt stillem Doppel) und der Regie-Filter mit allen Arten — Alex, 06.10.2026. |
| `entry-start-and-note-ui.js` | Puppeteer-Test: |
| `entwurf-prodklon.js` | Prod-Klon-Pruefung fuer B4 (Entwurfs-Sicherung). |
| `entwurf-sicherung-ui.js` | Puppeteer-Test (B4): Entwurfs-Sicherung fuer Formulare. |
| `express5-routen.js` | Express 5: Zahlen-Routen, Rückfall auf index.html, DELETE ohne Body, Startfehler und Absturz-Wächter verhalten sich wie vorher. |
| `form-hardening-ui.js` | Puppeteer-UI-Test (B3 + B4): |
| `geburtsdatum-feld-ui.js` | Das Geburtsdatums-FELD in Mitarbeiter → bearbeiten — über die echte Oberfläche bedient. |
| `geburtstag-eigener-ui.js` | Gratulation für das Geburtstagskind selbst (Alex, 08.08.2026). |
| `geburtstag-freigabe.js` | Geburtstags-Freigabe: Der Mitarbeiter sieht sein hinterlegtes Datum und entscheidet selbst, |
| `geburtstag-ui.js` | Geburtstags-Einblendung auf der Willkommensseite. |
| `geheimnis-krypto.js` | Verschlüsselung der TOTP-Geheimnisse und der Notfall-Schalter (geheimnis.js). |
| `handy-verlauf-ui.js` | Der Tagesverlauf auf dem Handy: Seite scrollt, Raster passt sich dem Tag an (Alex, 26.08.2026) |
| `hardening-b5b6.js` | API-Test (B5 + B6): |
| `hoechstarbeitszeit-ui.js` | Hinweis bei Überschreitung der gesetzlichen Höchstarbeitszeit. |
| `hoechstzeit-komplex-ui.js` | Die unangenehmen Fälle rund um Anwesenheit, Warnung und Pausenvorschlag. |
| `hoechstzeit-prodklon.js` | Die Höchstarbeitszeit-Warnung an ECHTEN Daten: warnt sie nur — oder verändert sie etwas? |
| `jugendschutz-uebergang-prodklon.js` | Der 18. Geburtstag am ECHTEN Datenstand: Kippt die Pausenregel am richtigen Tag? |
| `katalog-spiegel-ui.js` | Der Katalog-Spiegel auf dem Gerät (Alex, 09.09.2026). |
| `keine-echten-namen-prodklon.js` | Wächter: Keine echten Personen- oder Kundennamen im (öffentlichen) Repo. |
| `keine-geheimnisse.js` | Keine Geheimnisse im Repo (Alex, 01.10.2026). |
| `kleine-sackgassen-ui.js` | Kleine Sackgassen: Downloads, abgelaufener Zwei-Faktor-Schritt, Abmelden, neue Rechte |
| `kollab-buendel.js` | Das Bündel für die gemeinsamen Notizen (Etappe A, Schritt 2 — 26.09.2026). |
| `kollegen-ui.js` | Kollegen (Oberfläche): Menü mit den Kollegen als Unterpunkten, Übersicht, Seite einer Person, vCard, |
| `kollegen.js` | Kollegen (Server): wer drinsteht, was ohne Freigabe den Server NICHT verlässt, „Neu im Team", Werkzeug, vCard. |
| `konto-loeschen-ui.js` | Mitarbeiter endgültig löschen — Oberfläche (Alex, 28.09.2026). |
| `konto-loeschen.js` | Mitarbeiter endgültig löschen — Server (Alex, 28.09.2026; Regel in konto-loeschen.js). |
| `konto-pdf-ui.js` | Der PDF-Nachweis ist für Mitarbeiter nach „Mein Konto" gezogen (Alex, 23.08.2026). |
| `konto-rechte-ui.js` | „Zusätzliche Rechte" auf Mein Konto (Alex, 16.09.2026) |
| `konto-sitzung-daten.js` | „Auf allen Geräten abmelden" und die Datenauskunft (Art. 15 DSGVO). |
| `legal-pages-ui.js` | Puppeteer-UI-Test: Impressum/Datenschutz — Admin füllt in Einstellungen, Links auf Login-Seite (pre-login) |
| `legal-pages.js` | API-Test: Impressum/Datenschutz als admin/chef-konfigurierbare Settings + öffentlicher Endpunkt. |
| `lesbar-und-sicher-ui.js` | Lesen können, nichts verlieren: Meldungen, Sprechblase am Warnzeichen, Klick neben ein Fenster |
| `limits-ui.js` | UI-Test (Puppeteer) der Admin-Karte „Speicher- & Größenlimits": |
| `listen-suche-prodklon.js` | Prod-Klon-Pruefung fuer B6 (Suche in den Listen). |
| `listen-suche-ui.js` | Puppeteer-Test (B6): Suchfeld in den Listen. |
| `live-dashboard-and-rights-ui.js` | Puppeteer-UI-Test: |
| `logo-upload.js` | Firmenlogo: Der Server legt nie die hochgeladene Datei ab, sondern ein Bild, das er selbst daraus neu schreibt. |
| `lohn-export-prodklon.js` | Lohn-Export gegen eine KOPIE der Produktivdaten — nur lesend. |
| `lohn-export-ui.js` | Puppeteer-Test (C1): Bedienung des Lohn-Exports. |
| `lohn-export.js` | Lohn-Export (C1): Zahlen und Dateiformat. |
| `longpress-details-ui.js` | Puppeteer-Test (B7): Details per langem Druck auf dem Handy. |
| `longpress-prodklon.js` | Prod-Klon-Pruefung fuer B7 (langer Druck zeigt Details). |
| `manager-rights-api.js` | API-Test (#9): Beim Anlegen/Bearbeiten werden die Einzelrecht-Flags (can_plan/can_plan_all/ |
| `manager-rights-normalize.js` | Unit-Test (#9): normalizeManagerRights() nullt die redundanten Einzelrecht-Flags von Chef/Admin |
| `mcp-prodklon.js` | MCP-Werkzeuge gegen echte Daten (Prod-Kopie): jedes Werkzeug je Rolle, kleine Antworten, Stunden = App-Statistik. |
| `mcp-protokoll.js` | MCP-Schnittstelle /mcp: echter MCP-Client, Anmeldung, Rechte, Schreiben mit Vorschau, Protokoll, Bremsen. |
| `meldung-erinnerungen-ui.js` | Persönliche Erinnerungen an Meldungen — Oberfläche und echter Zeitplaner (Alex, 01.10.2026). |
| `meldung-erinnerungen.js` | Persönliche Erinnerungen an Meldungen — Server und Zeitplaner (Alex, 01.10.2026). |
| `meldung-klick-ui.js` | Der Klick auf eine Meldung landet im richtigen Menü — die Seite des Clients (Alex, 27.08.2026). |
| `meldung-regeln-api.js` | Regelmäßige Meldungen — Server und Zeitplaner (Etappe 3, 30.09.2026). |
| `meldung-regeln-ui.js` | Regelmäßige Meldungen — Oberfläche und echter Zeitplaner (Etappe 3, 30.09.2026). |
| `meldung-regeln.js` | Regelmäßige Meldungen — die Rechnung (Etappe 3, 30.09.2026). |
| `meldung-springen-ui.js` | Meldung antippen → genau dorthin, hervorgehoben (Alex, 29.09.2026). |
| `meldung-sw.js` | Der Service Worker beim Antippen einer Meldung (29.09.2026). |
| `meldung-ziel.js` | Ein Klick auf die Meldung muss in dem Menue landen, aus dem sie kam (Alex, 27.08.2026). |
| `meldungen-deutsch.js` | Meldungen auf Deutsch und ohne Innereien — Server und Oberfläche (R9, 25.09.2026). |
| `meldungen-hervor-ui.js` | Meldungen — Coin, „neu/geändert" und der Sprung aus der Push-Meldung (Etappe 2, 30.09.2026). |
| `meldungen-ui.js` | Meldungen — Oberfläche: Board, Melden, Knöpfe je Recht, Stand, History, Themen (Alex, 30.09.2026). |
| `meldungen-zaehler.js` | Meldungen — Zähler, Zusammenfassung und Push-Schalter (Etappe 2, 30.09.2026). |
| `meldungen.js` | Meldungen — Server: Themen, Melden, Rechte, Status, History (Alex, 30.09.2026). |
| `menue-abrechnung-ui.js` | Der Menüpunkt hinter #/pdf gehört Chef, Admin und Buchhaltung — und heißt „Abrechnung". |
| `menue-gruppen-ui.js` | Aufklappbare Menü-Gruppen (Papierkorb, Kollegen): auf UND wieder zu — mit Maus, Finger und Tastatur. |
| `milestone-days-input.js` | Test: Zwischenziel-Dauer akzeptiert Komma UND Punkt (1,5 === 1.5), ungültige Werte werden abgefangen |
| `nav-chooser.js` | Navigations-Auswahl-Test (Puppeteer, headless). Prüft Plattform-Optionen, URL-Builder, Auswahl-Dialog, |
| `neuzeichnen-ui.js` | Neu zeichnen nur auf der eigenen Seite (R23, 29.09.2026). |
| `note-leave-ui.js` | UI-Test (Puppeteer): Empfänger sieht bei einer geteilten Notiz den „Freigabe verlassen"-Button und |
| `note-leave.js` | API-Test „Freigabe verlassen": Empfänger entfernt sich selbst aus einer geteilten Notiz; beim |
| `notiz-erinnerungen-ui.js` | Persönliche Erinnerungen an Notizen — Oberfläche und echter Zeitplaner (Alex, 02.10.2026). |
| `notiz-erinnerungen.js` | Persönliche Erinnerungen an Notizen — Server und Zeitplaner (Alex, 02.10.2026). |
| `notiz-formate-ui.js` | Schriftfarbe, Schriftgröße und Durchstreichen in Notizen — Oberfläche (24.11.2026). |
| `notiz-formate.js` | Schriftfarbe, Schriftgröße und Durchstreichen in Notizen — Server und Dateien (24.11.2026). |
| `notiz-freigabe-datum.js` | Neue Freigabe leuchtet nur beim NEUEN Empfänger auf — nicht bei allen bisherigen (27.09.2026). |
| `notiz-gaeste-ui.js` | Gäste in Notizen — Oberfläche (Etappe C, 27.09.2026). |
| `notiz-gaeste.js` | Gäste in Notizen — Server (Etappe C, 27.09.2026). |
| `notiz-zeichnen-ui.js` | Zeichenflächen in Notizen — Oberfläche (24.11.2026). |
| `notiz-zeichnen.js` | Zeichenflächen in Notizen — Server, Prüfung und Dateien (24.11.2026). |
| `notizen-export-ui.js` | Drucken und „Speichern als" in der geöffneten Notiz — Oberfläche (Etappe B, 27.09.2026). |
| `notizen-export.js` | Notiz als PDF, Word, OpenDocument und „Stand als eigene Notiz" — Server (Etappe B, 27.09.2026). |
| `notizen-live-prodklon.js` | Live-Notizen am Prod-Klon: Umstellung der echten Notizen auf das gemeinsame Dokument (Etappe A, Schritt 3). |
| `notizen-live-ui.js` | Live-Notizen in der Oberfläche: Vorschau, Öffnen, gemeinsam schreiben, Cursor, Fertig (Etappe A, Schritt 4). |
| `notizen-live-zurueckspielen.js` | Live-Notizen und das Zurückspielen einer Sicherung: Der offene Stand im Speicher darf die zurückgespielte Notiz nicht überschreiben. |
| `notizen-live.js` | Live-Notizen auf dem Server: mehrere bearbeiten gleichzeitig, Rechte, Rauswurf, Speichern (Etappe A, Schritt 3). |
| `notizen-marken-ui.js` | Marken „neu" und „bearbeitet" in der Notizen-Übersicht (Alex, 02.10.2026: „wie bei den Meldungen"). |
| `password-policy-ui.js` | UI-Test (Puppeteer): Passwort-Policy im Anlege-Formular — Live-Checkliste (✓/✗), Feld-Einfärbung (rot/grün), |
| `password-policy.js` | API-Test (B3): Passwort-Policy beim Anlegen + Zurücksetzen. |
| `passwort-selbst-aendern.js` | Jeder darf sein eigenes Passwort ändern (PUT /api/auth/password). |
| `passwortwechsel-abmelden-ui.js` | Passwort im Browser gewechselt — DIESES Gerät bleibt drin, das andere fliegt hinaus. |
| `pause-beispiele.js` | Beispiel-Tabelle zur Pausenlogik — gemessen an der echten Oberfläche, nicht ausgerechnet. |
| `pause-gesetz-ui.js` | Gesetzliche Mindestpause (§ 4 ArbZG) in der Vorbelegung. |
| `pause-jugendschutz-ui.js` | Zwei Alterstabellen: § 4 ArbZG ab 18, § 11 JArbSchG darunter. |
| `pause-parallel-ui.js` | Zwei ZEITGLEICHE Aufträge und der Pausenvorschlag (Alex, 30.07.2026). |
| `pause-zu-lang-ui.js` | Pause schluckt die Arbeitszeit — die Oberflaeche (R6, Alex 24.09.2026). |
| `pause-zu-lang.js` | Pause schluckt die Arbeitszeit (R6, Alex 24.09.2026). |
| `pdf-projektfilter.js` | Arbeitsnachweis-PDF mit Projektfilter: Soll, Differenz und die Ist-Spalte je Mitarbeiter müssen |
| `pdf-zellen-kuerzen.js` | Arbeitsnachweis-PDF: zweizeilige Adressen stehen vollständig und ohne „…", nur wirklich zu lange Zellen werden gekürzt. |
| `permission-refresh.js` | Rechte-Aktualisierung ohne Re-Login: Gibt/Entzieht ein Admin das Planungsrecht, muss sich das |
| `planner-absences.js` | Planer-Sichtbarkeit-Test: Mitarbeiter mit „alle"-Planungsrecht (can_plan_all) sehen im Planungskontext |
| `planning-audit.js` | Audit-Test: Planungsrecht wird semantisch als EINE Stufe protokolliert (keins / nur sich / alle), |
| `planning-recurrence.js` | Unit-Tests der Serien-Engine (rein, ohne Server/DB). Start: node tests/planning-recurrence.js |
| `planning-reminder-time-lineage-api.js` | API-Test: Benachrichtigungs-ZEIT über Takt-Sprünge hinweg. Serie → Takt ab 5 → Takt ab 9 → Zeit ab 7 |
| `planning-reminders-api.js` | API-Test: Planungs-Erinnerungen (pro-Vorkommen-Modell). CRUD, Rechte, Serien-Scope (nur dieser/ |
| `planning-reminders-scheduler.js` | In-Process-Test der Erinnerungs-Feuerlogik (scheduler.firePlanningReminders + Digest-Bündelung in tick). |
| `planning-reminders-ui.js` | UI-Test: Erinnerungs-Punkt im ⋮-Menü der Tagesansicht + Dialog. MA ohne Planungsrecht sieht nur |
| `planning-replan-default-ui.js` | UI-Test: „Auftrag erneut planen" hat heute als Standardtag und ist mit einem Klick speicherbar |
| `planning-retakt-lineage-api.js` | API-Test: Mehrfaches Umtakten in EINER Herkunft. Ab dem 7./9. → 3 Taktungen; dann ab dem 5. → 2; dann ab |
| `planning-retakt-ma-api.js` | API-Test: Mehrfaches Umtakten MIT wechselnder MA-Zuweisung je Serie + eine Einzel-MA-Ausnahme. |
| `planning-right-transitions.js` | Planungsrecht-Übergänge (dynamisch, ohne Re-Login) für einen Mitarbeiter „Alex": |
| `planning-series-editdays-ui.js` | UI-Test: In einer mehrtägigen Serie im Bearbeiten-Formular einen Tag löschen und „Diesen + alle |
| `planning-series-editdelete-ui.js` | UI-Test: Der „Planung löschen"-Button IM Bearbeiten-Formular zeigt bei Serienterminen denselben |
| `planning-series-form-ui.js` | UI-Test: Serie über das Formular anlegen — Wiederholungs-Auswahl, Live-Vorschau, Absenden. |
| `planning-series-recur-edit-ui.js` | UI-Test: Wiederholung IM Bearbeiten-Formular — normale Planung → Serie machen; Serie umtakten |
| `planning-series-scheduler.js` | In-Process-Test der rollierenden Serien-Verlängerung (scheduler.extendSeries). |
| `planning-series-stophere-ui.js` | UI-Test: „Ab hier keine Wiederholung mehr" im Bearbeiten-Formular + geführter Folgeschritt. |
| `planning-series-ui.js` | UI-Test: Serien-Marker (🔁) + Scope-Dialog beim Löschen (nur dieser / folgende / Serie / beenden). |
| `planning-series.js` | API-Test: Serientermine anlegen (Materialisierung, Vorkommen, Overlap-Flag, never-Horizont, Rechte). |
| `planung-sprung-ui.js` | Termine auf der Willkommensseite sind anklickbar (Alex, 07.08.2026) — wie zuvor die Aushänge. |
| `platznutzung-ui.js` | Scrollflächen nutzen den Platz, der wirklich da ist (Alex, 07.08.2026). |
| `prodklon-daten-vollstaendig.js` | Übersteht der echte Datenbestand das Update unverändert? (Alex, 23.08.2026) |
| `produkte-live-ui.js` | Wächst das Verzeichnis live mit? (Alex, 09.09.2026) |
| `produktkatalog.js` | Produktverzeichnis: Kategorien, Produkte, Barcodes (1:n). |
| `produktpflege-ui.js` | Verzeichnis-Pflege und Großhändler, geklickt statt aufgerufen (Alex, 09.09.2026). |
| `produktpflege.js` | Verzeichnis-Pflege und Großhändler (Alex, 08./09.09.2026). |
| `produktsuche-ui.js` | Die Live-Suche im Produktfeld — geklickt und getippt, nicht behauptet. |
| `project-csv.js` | API-Test CSV-Export der Projekt-Einträge: nach Datum sortiert, Netto (ohne Pause), Summe, Admin |
| `project-due-ui.js` | UI-Test „Fällig bis" + Frist-Marker: Countdown-Badge (farbcodiert), Goal-Marker im Balken (Position), |
| `project-due.js` | API-Test „Fällig bis": gültiges/ungültiges/leeres Datum, GET liefert es, PUT ohne Feld unverändert. |
| `project-milestones-ui.js` | UI-Test Zwischenziele + Fortschrittsbalken: Editor im Formular, gewichteter Balken, Status-Picker-Rechte |
| `project-milestones.js` | API-Test Zwischenziele: CRUD via POST/PUT (Merge erhält Status), Status-PATCH (Rechte), Löschen kaskadiert. |
| `project-stats-ui.js` | UI-Test Statistik-Reiter: Manager (Admin/Chef/Buchhalter) sehen „📊 Statistik" auf der Kachel und |
| `project-stats.js` | API-Test Auftrags-Statistik: Netto-Stunden je Bucher (alle außer Admin), Dropdown + Freitext, |
| `project-trash-ui.js` | UI-Test Projekt-Papierkorb: Chef löscht vom Board → Papierkorb→Projekte → Wiederherstellen bzw. |
| `project-trash.js` | API-Test Projekt-Papierkorb: Soft-Delete, /deleted (Chef/Admin), Restore (Ziele/Zuweisungen bleiben), |
| `project-workdays-ui.js` | UI-Test: Fälligkeit rechnet in ARBEITSTAGEN — Sa/So UND globale Feiertage zählen nicht. |
| `projects-board-ui.js` | UI-Test (Puppeteer) Auftrags-Board: FAB-Formular, Spalten je MA + „Nicht zugewiesen", Dringlichkeits- |
| `projects-board.js` | API-Test Auftrags-Board: projects mit Kunde/Notiz/Dringlichkeit/Zuweisung/Erledigt; Rollen-Gating; |
| `projekt-suche-ui.js` | Projekte suchen: Suchleiste im Board + Projekt-Auswahl mit Suche in allen Formularen (Alex, 12.11.2026). |
| `projektnotiz-ui.js` | Projektnotiz — Oberfläche (28.09.2026): die gemeinsame Notiz eines Projekts, im Board unter Projekte. |
| `projektnotiz-umbau-prodklon.js` | Projektnotiz: Umbau der Notiz-Tabelle an echten Daten (Prod-Klon, 28.09.2026). |
| `projektnotiz.js` | Projektnotiz — Server (28.09.2026): eine gemeinsame Live-Notiz je Projekt. |
| `push-api.js` | Push-API-Test: startet einen echten Server (Kind-Prozess), meldet sich an und prueft |
| `push-summaries-ui.js` | UI-Test (Puppeteer) der Zusammenfassungs-Sektion: anlegen (+ mit Name), bearbeiten (Zeit ändern), |
| `push-summaries.js` | API-Test der geplanten Zusammenfassungen (Digest-Push): CRUD, Validierung, Ownership, Rollenfilter |
| `push-sw.js` | Service-Worker-Push-Test: lädt public/sw.js in einer Sandbox (kein Browser nötig) und prüft die |
| `push-targeting.js` | Push-Targeting-Test (in-process). Mockt web-push.sendNotification und prueft fuer jedes |
| `reste-prodklon.js` | Reste aufräumen an echten Daten (R27 + Altlasten gelöschter Konten, Prod-Klon, 28.09.2026). |
| `reste.js` | Reste beim Löschen (R27, 28.09.2026). |
| `restpause-firmenwert-ui.js` | Was passiert mit der Restpause, wenn die Firmenpause MITTEN im Betrieb umgestellt wird? |
| `restpause-ui.js` | Restpausen-Vorbelegung (#13): Die Pause wird nur noch mit dem REST zur Firmenpause vorbelegt. |
| `robustheit-v6-ui.js` | Test der Robustheits-Runde (letzte offene Punkte der Bugliste v6): |
| `rollen-audit.js` | Audit-Test: Jede Rollenänderung steht im Audit-Log — als „Rolle: alt → neu", mit dem, der sie vorgenommen hat. |
| `rueckspielen-abbruch.js` | Zurückspielen, das mittendrin scheitert: danach gilt eindeutig der alte Stand (R3, 25.09.2026). |
| `scanner-ausschnitt-ui.js` | Der Scanner liest nur noch, was im Rahmen liegt (Alex, 09.09.2026). |
| `scanner-formular-ui.js` | Der Scanner im Bestellformular — mit GESTELLTEM Decoder. |
| `scenario-shared-planning.js` | Komplexer Szenario-Test gegen den PROD-KLON (data/local.db, anonymisiert → Passwort 'test'). |
| `scheduler-tick.js` | In-Process-Test des Zusammenfassungs-Schedulers: reine Funktionen isDue()/buildSummaryText() + |
| `schluessel-rechte.js` | Zugangsschlüssel für Programme: Anlegen, Rechte, Grenzen, Widerruf — über die echte Schnittstelle. |
| `schluessel-ui.js` | Zugangsschlüssel auf „Mein Konto": anlegen, einmal sehen, kopieren, widerrufen — im Browser. |
| `scroll-ruckeln-prodklon.js` | Prod-Klon-Pruefung: Kein Zurueckspringen beim Scrollen — mit den ECHTEN Daten, |
| `scroll-ruckeln-ui.js` | Puppeteer-Test: Beim Scrollen darf die Seite NICHT zurückspringen. |
| `seite-laden-ui.js` | Seiten laden: Fehleranzeige und Veraltet-Waechter auf JEDER Seite (R4 + R5, 25.09.2026). |
| `self-planning-ui.js` | UI-Smoke (Puppeteer) für das zweistufige Planungsrecht: |
| `self-planning.js` | Self-Planung-Test: Planungsrecht-Stufen „sich" (can_plan) vs. „alle" (can_plan_all). |
| `server-haertung.js` | Härtung des Servers selbst: wo er lauscht, was er über sich verrät, was er auf unbekannte Adressen antwortet. |
| `shot-notifications.js` | Einmal-Screenshot der Benachrichtigungen-Seite — ein Werkzeug, kein Test. |
| `sitzung-entwurf-ui.js` | Abgelaufene Sitzung mitten im Formular (R1, Alex 24.09.2026). |
| `sitzung-gleitend.js` | Gleitende Sitzung (R1, Alex 24.09.2026): 3 Tage ohne Aktivitaet, hoechstens 30 Tage. |
| `sitzung-widerruf.js` | Passwort gewechselt — und der Mitleser ist wirklich draußen? Auch aus dem Live-Kanal? |
| `sitzung-zwischenspeicher-ui.js` | Anmelde-Schleife durch den Browser-Zwischenspeicher (Alex, 01.10.2026). |
| `sse-live-schutz-ui.js` | Zwei-BROWSER-Test (echtes SSE): Was passiert bei mir, wenn ein KOLLEGE in seinem eigenen Browser |
| `statistik-gesamt-kachel-ui.js` | Statistik: Die Kachel mit dem Überstundenstand steht IMMER da (Alex, 14.12.2026). |
| `stunden-vorher-nachher.js` | BEWEIS: Die ausgewiesenen Stunden und Überstunden ändern sich durch die Zusammenlegung der |
| `sw-aktualisieren-ui.js` | „Jetzt aktualisieren" — der Weg auf eine neue Fassung, einmal wirklich durchgespielt. |
| `targets-date-guard.js` | API-Test: Soll-Stunden-Routen validieren valid_from (Nachzug zu B4, gleiche Lösung wie beim Urlaubsanspruch). |
| `testliste-vollstaendigkeit.js` | Wächter über die Testliste in tests/README.md. |
| `token-haertung.js` | Sonder-Token dürfen keine Zugangs-Token sein — und was heute funktioniert, muss weiter gehen. |
| `tooltip-escape-ui.js` | Puppeteer-UI-Test (B2): Ein bösartiger Regie-Mitarbeitername darf im Eintrags-Tooltip NICHT als HTML landen. |
| `tooltip-seitenwechsel-ui.js` | Eine Sprechblase darf ihre Seite nicht überleben. |
| `totp-rfc.js` | TOTP-Kern gegen die NORM prüfen, nicht gegen sich selbst (RFC 6238 / RFC 4226 / RFC 4648). |
| `touch-ux-ui.js` | Puppeteer-Test (UX-Runde 1: B3 + B2 + B8a) |
| `trash-access.js` | Papierkorb-Zugriff: „Chef voll, Mitarbeiter Eigenes". |
| `trash-matrix-ui.js` | KOMPLEXER Papierkorb-/Lösch-Matrix-Test (Puppeteer) — Abwesenheits- UND Eintrags-Logik über alle Rollen. |
| `trash-nav-ui.js` | UI-Smoke (Puppeteer): Papierkorb-Navigation je Rolle. |
| `twofa-anmeldung.js` | Der ganze Weg: Authenticator einrichten, damit anmelden, Gerät merken, Einrichtung erzwingen. |
| `twofa-eigenes-intervall.js` | Wer sich FREIWILLIG absichert, bestimmt selbst, wie oft ein Code verlangt wird |
| `twofa-konto-ui.js` | Die Oberfläche: Seite „Mein Konto", Code-Abfrage beim Anmelden, Einrichtungs-Zwang. |
| `twofa-regeln.js` | Die Regeln der Zwei-Faktor-Anmeldung: Wer muss wie oft einen Code eingeben? |
| `twofa-scharfschalten.js` | Scharfschalten nur mit gültigem Code (Alex, 23.08.2026). |
| `twofa-schema.js` | Die 2FA-Tabellen müssen auf JEDEM Altstand crashfrei nachwachsen — und zwar auf BEIDEN Wegen. |
| `twofa-schluessel-bestand.js` | Der Schlüssel muss alle Umschaltungen überleben (Alex, 22.08.2026). |
| `uebernahme-zurueck-ui.js` | Puppeteer-Test: „Zurück" nach dem Übernehmen einer Planung führt dorthin zurück, wo das |
| `ueberschneidung-kette-ui.js` | Drei sich überschneidende Aufträge — Pausenvorschlag UND Arbeitszeit-Warnung, Schritt für Schritt. |
| `ueberstunden-auszahlung-ui.js` | Überstunden-Auszahlung in der Oberfläche. |
| `ueberstunden-auszahlung.js` | Überstunden auszahlen — Routen, Rechnung und die Regeln drumherum. |
| `uhr-hilfe-ui.js` | Zeit- und Datumsfeld am Handy: Antippen öffnet wieder Uhr bzw. Kalender — nur dort, wo es fehlt (R25, 25./26.09.2026). |
| `umlaute-in-texten.js` | Umlaute in Texten: kein „fuer", „geloescht", „Geraet" in dem, was Menschen lesen (R10, 25.09.2026). |
| `upload-robust.js` | Uploads: kaputte Anfragen bringen den Server nicht zu Fall, und das App-Icon prüft Größe, Typ und Mindestmaß. |
| `user-hours-gleichheit.js` | Gleichheitsbeweis fuer die Zusammenlegung der Stunden-Rechnung (C1). |
| `user-hours-nullprobe.js` | NULLPROBE: Eine Änderung an der Stunden-Rechnung darf bestehende Stände NICHT verschieben. |
| `user-role-guard.js` | API-Test (B1): Rollen-Absicherung von POST/PUT /api/users. |
| `ux-runde1-prodklon.js` | Prod-Klon-Pruefung der UX-Runde 1 (B3 Zoom + B2 Tap-Ziele + B8a Kontrast). |
| `vacation-account.js` | Unit-Test: Urlaubskonto-Berechnung (entitlementFor + vacationAccount) gegen eine frische Temp-DB. |
| `vacation-api.js` | API-Test: Urlaubskonto-Endpunkte. Entitlement-CRUD (+Rechte), summary.vacation, vacation-overview |
| `vacation-audit-ui.js` | UI-Test (Puppeteer): Audit-Protokollierung des Urlaubsanspruchs. |
| `vacation-comma-ui.js` | UI-Test (Puppeteer): Urlaubstage/Start-Resturlaub akzeptieren Komma UND Punkt als Dezimaltrenner, |
| `vacation-employment-gap.js` | Unit-Test: Anstellungslücke (ausgestellt→wieder eingestellt). Ein volles Jahr in der Lücke bekommt 0 Anspruch, |
| `vacation-multi-ui.js` | UI-Test (Puppeteer): mehrere Mitarbeiter parallel mit unterschiedlichem Anspruch/Verfall über Jahre. |
| `vacation-multi.js` | Unit-Test: mehrere Mitarbeiter PARALLEL, jeder mit eigenem Anspruchsverlauf über mehrere Jahre und |
| `vacation-ui.js` | UI-Test (Puppeteer) Urlaubskonto: |
| `verstoesse-uebersicht-ui.js` | Gesetzesverstöße in den Übersichten des Zeitnachweises (Alex, 26.08.2026) |
| `warn-schalter-ui.js` | Warnungen für sich selbst ausblenden (Alex, 26.08.2026) |
| `wetter-heute-ui.js` | Die Wetterkarte zeigte den heutigen Tag ZWEIMAL (Alex, 30.07.2026). |
| `willkommen-avatare-ui.js` | Profilbilder in der Wochenliste der Willkommensseite (Alex, 31.08.2026). |
| `willkommen-unveraendert-ui.js` | RÜCKSCHRITTS-PRÜFUNG der Willkommensseite (Alex, 07.08.2026). |
| `zeitnachweis-jahr-ui.js` | Zeitnachweis: „Jahr" und „Gesamt" (Alex, 06.10.2026) — zusätzlich zu Tag, Woche, Monat. |
| `zeitnachweis-netto-pause-ui.js` | Nettostunden und gebuchte Pause je Auftrag im Zeitnachweis (Alex, 26.08.2026) |
| `zeitnachweis-projekt-ui.js` | Zeitnachweis ↔ Projekt (Alex, 20.10.2026): Wer im Zeitnachweis ein Projekt wählt, sieht dessen |
| `zeitnachweis-summen-prodklon.js` | Prod-Klon: Die Summen im Zeitnachweis passen zusammen — Gesamt = Summe der Jahre, Jahr = Summe seiner Monate, |
| `zeitzonen.js` | Eine Zeitzone im ganzen Servercode (Alex, 06.09.2026: „Nicht dass noch irgendwo Zeiten um |
| `zurueck-dialog-ui.js` | Zurück schließt den Dialog (R28, 29.09.2026). |
| `zweifaktor-klickweg-prodklon.js` | Der ganze Zwei-Faktor-Weg GEKLICKT, an einer Kopie der echten Produktivdaten (Alex, 23.08.2026). |

<!-- TESTLISTE:ENDE -->

## Einzelne Tests im Detail

## Integrationstest (API/Berechnung)

```bash
node tests/complex-saldo-versioning.js
```
Prüft Soll/Ist/Überstunden + Revisionssicherheit (Soft-Delete, History, Papierkorb) über
ein komplexes Szenario (krank → FZA → löschen → Urlaub) inkl. Überlappung, Feiertag, Restore.

## Abwesenheits-Überschneidung (Logik, kein Server nötig)

```bash
node tests/absence-overlap.js
```
Prüft die prioritätsbewusste Tageszählung (`routes/absence-days.js`), die `/api/absences/summary`
**und** die PDF gemeinsam nutzen: Krank verdrängt Urlaub/FZA an überschnittenen Tagen, Feiertag
verdrängt alles, Wochenenden zählen nie — inkl. „Urlaubstage genommen (Jahr)". Läuft gegen eine
frische Temp-DB.

## Abwesenheits-Doppelbuchung (Logik, kein Server nötig)

```bash
node tests/absence-conflict.js
```
Prüft `sameTierConflict` (`routes/absences.js`): Doppelbuchung innerhalb derselben Stufe wird
verhindert (Urlaub/FZA/Sonderurlaub untereinander, Berufsschule/Innung, Krank gegen Krank),
während stufenübergreifende Überschneidungen (Krank über Urlaub usw.) erlaubt bleiben.

## Abwesenheiten im Browser (echte UI-Klicks, Puppeteer)

```bash
node tests/browser-absences.js   # BASE per ENV setzbar (Default :3000)
```
Fährt das komplette Szenario durch: FZA buchen (Soll bleibt 8) → Urlaub am selben Tag =
Fehlermeldung → FZA löschen, Urlaub buchen + als Admin genehmigen (Soll 0, 1 Urlaubstag) →
Krank am selben Tag (verdrängt Urlaub) → Krank+Krank und Berufsschule+Innung = Fehler.

Braucht eine **frische DB**, in der `max` und `admin` das Passwort `test` haben und `max` 8h
Mo-Fr hinterlegt hat. Setup-Skript (Beispiel, gegen eigene Temp-DB):

```js
// setup.js — dann:  DB_PATH=/tmp/bro.db JWT_SECRET=<32+ Zeichen> node setup.js
process.env.DB_PATH = '/tmp/bro.db';
const bcrypt = require('bcryptjs');
const { initDatabase, getDb, saveToFile } = require('./database/init');
(async () => {
  await initDatabase(); const db = getDb();
  const h = bcrypt.hashSync('test', 10);
  db.prepare("UPDATE users SET password_hash=? WHERE username IN ('max','admin')").run(h);
  const id = db.prepare("SELECT id FROM users WHERE username='max'").get().id;
  db.prepare('DELETE FROM user_target_hours WHERE user_id=?').run(id);
  db.prepare(`INSERT INTO user_target_hours (user_id,hours_per_week,hours_mon,hours_tue,hours_wed,hours_thu,hours_fri,valid_from)
    VALUES (?,40,8,8,8,8,8,'2020-01-01')`).run(id);
  saveToFile(); process.exit(0);
})();
```
Dann Server gegen diese DB starten und `BASE=http://localhost:<port> node tests/browser-absences.js`.

## Bedienung auf dem Handy: Zoom, Trefferflächen, Kontrast (Puppeteer)

```bash
node tests/touch-ux-ui.js          # frische Test-DB
node tests/ux-runde1-prodklon.js   # gegen eine KOPIE der Produktivdaten (nur lesend)
```

Beide Tests messen die **Wirklichkeit im Browser**, nicht die CSS-Angabe:

* **Trefferfläche** — der Test tastet mit `document.elementFromPoint()` rund um einen Knopf ab und
  ermittelt, wo ein Tipp den Knopf tatsächlich trifft. So fällt auch auf, wenn eine vergrößerte
  Fläche vom `overflow: hidden` des Eintrags beschnitten wird oder einen Nachbarknopf verschluckt.
* **Kontrast** — die gerenderten Farben werden ausgelesen, halbtransparente Hintergründe von unten
  nach oben überlagert (sonst misst man z. B. das Rollen-Abzeichen auf der farbigen Kopfleiste
  falsch) und daraus das WCAG-Verhältnis gerechnet. Gefordert sind 4,5:1 für graue Nebentexte.
* **Gegenprobe mit Maus** — mit `pointer: fine` darf sich nichts verändern; die Touch-Regeln greifen
  ausschließlich auf Touchgeräten.

Den Prod-Klon vorher holen (er liegt bewusst außerhalb des Projekts und wird nie beschrieben):

```bash
scp <server>:/pfad/arbeitsdoku/data/arbeitsdoku.db /tmp/prodklon.db
```

Fehlt die Kopie, überspringt sich `ux-runde1-prodklon.js` mit Hinweis statt zu scheitern.

## Browser-Smoke-Test (echte UI-Klicks, Puppeteer)

```bash
node tests/browser-smoke.js
```
Klickt durch: Login → Dokumente → Ordner anlegen → Datei hochladen → umbenennen → löschen.

**Chromium-Browser bereitstellen** (wird bewusst NICHT bei `npm install` geladen, siehe
`.puppeteerrc.cjs`). Einmalig `chrome-headless-shell` besorgen, z. B.:

```bash
# Variante A: ueber Puppeteer (braucht 'unzip' im PATH)
npx puppeteer browsers install chrome-headless-shell

# Variante B: manuell (falls unzip fehlt) — Zip laden + mit 7z/bsdtar entpacken
VER=$(node -p "require('puppeteer').PUPPETEER_REVISIONS['chrome-headless-shell']")
curl -sL -o /tmp/chs.zip "https://storage.googleapis.com/chrome-for-testing-public/$VER/linux64/chrome-headless-shell-linux64.zip"
DEST=~/.cache/puppeteer/chrome-headless-shell/linux-$VER
mkdir -p "$DEST" && 7z x /tmp/chs.zip -o"$DEST" -y
chmod +x "$DEST/chrome-headless-shell-linux64/chrome-headless-shell"
```

Den Pfad liefert `tests/hilfen/chrome.js` für alle Browser-Tests: Standard-Cache-Pfad in genau der Version, die
das installierte Puppeteer erwartet. Nach einem Puppeteer-Update also nur den neuen Browser laden (wie oben), an
den Tests ändert sich nichts. Fehlt er, scheitert der Test laut („Browser was not found") statt sich zu überspringen.
Ein anderer Browser geht über `CHROME_BIN`:

```bash
CHROME_BIN=/pfad/zu/chrome-headless-shell node tests/browser-smoke.js
```

> Hinweis: Puppeteer ist eine **devDependency** und kommt nie auf Prod (Deploy nutzt
> `npm install --omit=dev`).
