# Arbeitsdoku

Eine selbst-hostbare Web-App zur **Arbeitszeit- und Betriebsdokumentation** für kleine Handwerks-,
Service- oder Montagebetriebe. Mitarbeiter erfassen ihre Arbeitszeiten, beantragen Abwesenheiten und
sehen ihren Stundensaldo; Chef/Admin verwalten Team, Projekte, Planung, Dokumente und exportieren
revisionssichere Nachweise als PDF.

- **Single-Page-App** (Vanilla JS) + **Express-Backend** + **SQLite** (via `sql.js`, keine externe DB nötig)
- **PWA-fähig** – per Homescreen installierbar, mit Offline-Hinweis
- **White-Label** – App-Name, Farben und Icon ohne Code-Änderung konfigurierbar
- **DSGVO/GoBD-bewusst** – Soft-Delete mit Papierkorb, Änderungshistorie, Audit-Log
- **Kein Build-Schritt** – `npm install` und starten, fertig

> Lizenz: [MIT](LICENSE). Du darfst die App frei nutzen, anpassen und für andere Firmen ausrollen.

---

## Inhalt

- [Funktionsumfang](#funktionsumfang)
  - [Einstieg](#einstieg) · [Zeit erfassen und abrechnen](#zeit-erfassen-und-abrechnen) ·
    [Arbeit organisieren](#arbeit-organisieren) · [Zusammenarbeit](#zusammenarbeit) ·
    [Verwaltung](#verwaltung)
- [Was überall gilt](#was-überall-gilt)
- [📱 Für die Baustelle gedacht](#-für-die-baustelle-gedacht)
- [🔔 Push-Benachrichtigungen](#-push-benachrichtigungen-web-push)
- [🤖 KI-Assistenten und Programme (MCP, Zugangsschlüssel)](#-ki-assistenten-und-programme-mcp-zugangsschlüssel)
- [Rollen & Rechte](#rollen--rechte)
- [Schnellstart (lokal testen)](#schnellstart-lokal-testen)
- [Erster Start & Login](#erster-start--login)
- [Erste Schritte nach dem Login](#erste-schritte-nach-dem-login)
- [Konfiguration (ENV-Variablen)](#konfiguration-env-variablen)
- [Produktivbetrieb (Server, HTTPS, Autostart)](#produktivbetrieb-server-https-autostart)
- [Datenablage & Backup](#datenablage--backup)
- [White-Label-Branding](#white-label-branding)
- [Update auf eine neue Version](#update-auf-eine-neue-version)
- [Entwicklung & Tests](#entwicklung--tests)
- [Fehlerbehebung (FAQ)](#fehlerbehebung-faq)

> Diese Datei beschreibt den **aktuellen Stand**. Warum einzelnes so gebaut ist, wie es gebaut ist,
> und was sich wann geändert hat, steht in [`ENTWICKLUNG.md`](ENTWICKLUNG.md).

---

## Funktionsumfang

Jeder Punkt entspricht einem Menüpunkt in der App. Die Übersicht nennt in einem Satz, worum
es geht; die Abschnitte darunter beschreiben es im Einzelnen.

**Einstieg**

- [👤 Mein Konto](#-mein-konto) — Profilbild, eigenes Passwort, Zwei-Faktor-Anmeldung, Geburtstags-Freigabe, Benachrichtigungen, die eigenen Stammdaten und (für Mitarbeiter) der eigene PDF-Nachweis. Für **jede** Rolle.
- [🏠 Willkommen](#-willkommen) — Persönliches Dashboard: anstehende Planung, eigene Abwesenheiten, Wetter, Geburtstage.

**Zeit erfassen und abrechnen**

- [📊 Zeitnachweis](#-zeitnachweis) — Die Kern-Zeiterfassung samt Vorbelegung von Zeiten und Pausen; Übersicht nach Tag, Woche, Monat, Jahr und Gesamt.
- [🏖️ Abwesenheit](#-abwesenheit) — Krank, Urlaub, Freizeitausgleich und Co. — mit Genehmigungs-Ablauf.
- [📈 Statistik](#-statistik) — Ist/Soll/Überstunden je Zeitraum, als Diagramm und Zahl.
- [🧾 Abrechnung](#-abrechnung) *(Chef/Admin/Buchhalter)* — PDF-Nachweis, Lohn-Export und Monatsabschluss. Mitarbeiter finden ihren eigenen PDF-Nachweis unter [👤 Mein Konto](#-mein-konto).
- [🔒 Abrechnungs-Abschluss](#-abrechnungs-abschluss) — Abgerechnete Monate festschreiben, damit bezahlte Stunden sich nicht mehr verschieben.

**Arbeit organisieren**

- [📅 Planung](#-planung) — Einsatz- und Schichtplanung, auch als Serientermin mit Erinnerung.
- [📁 Projekte und Aufträge](#-projekte-und-aufträge) — Auftrags-Board mit Zuweisung, Kategorien, Zwischenzielen, Fristen, Statistik und einer gemeinsamen Projektnotiz je Auftrag.
- [🔧 Werkzeugliste](#-werkzeugliste) — Wer hat welches Werkzeug — mit Ausleih-Historie.
- [🛒 Bestellungen](#-bestellungen) — Was fehlt auf der Baustelle; Chef und Admin sehen es sofort.
- [📣 Meldungen](#-meldungen) — Probleme zu festen Themen melden („Auto 2 → Ölwechsel", „Papiermüll → voll"), mit Stand, Rückmeldung und History.
- [📦 Produktverzeichnis](#-produktverzeichnis-nur-mit-dem-recht-lagerdaten-pflegen) *(mit dem Recht „Lagerdaten pflegen")* — Artikel per Barcode, mit Hersteller und Großhändlern; Grundlage für schnelles Bestellen.

**Zusammenarbeit**

- [📌 Schwarzes Brett](#-schwarzes-brett) — Aushänge fürs Team, auf der Willkommensseite eingeblendet.
- [📝 Notizen](#-notizen) — Eigene Notizen, einzeln freigebbar, gemeinsam live bearbeitbar; Schriftfarbe und -größe, Zeichenflächen (Finger, Stift, Maus); drucken, als PDF/Word/ODT speichern, Gäste von außerhalb einladen.
- [🗂️ Dokumente](#-dokumente) — Dateiablage mit Ordnern und Speicherlimits.
- [🤝 Kollegen](#-kollegen) — Wer im Team ist, mit dem, was jeder selbst freigibt: Geburtstag, Telefon, E-Mail, ein paar Zeilen über sich; dazu das ausgeliehene Werkzeug und „Ins Telefonbuch übernehmen".

**Verwaltung**

- [👥 Mitarbeiter](#-mitarbeiter) — Konten, Soll-Stunden, Urlaubsanspruch, Ein- und Austritt.
- [⚙️ Einstellungen](#-einstellungen) — Arbeitszeit-Vorgaben, Zwei-Faktor-Pflicht je Rolle, Gäste in Notizen, Branding, Rechtstexte, Backup.
- [📜 Audit-Log](#-audit-log) — Wer hat wann was geändert.
- [🗑️ Papierkorb](#-papierkorb) — Gelöschtes bleibt erhalten und ist wiederherstellbar (GoBD).

### Einstieg

#### 🏠 Willkommen

Persönliches Dashboard: anstehende Planung, eigene Abwesenheiten, Schnellüberblick. **Karten sind anklickbar:** Ein Antippen führt beim **Termin** in die Tagesansicht der Planung zum richtigen Tag und hebt den angetippten Termin dort kurz hervor, beim **Aushang** zum Schwarzen Brett und dort zu diesem Eintrag — per Tastatur mit Enter oder Leertaste. Die Knöpfe *Navigieren* und *Übernehmen* in der Termin-Karte behalten ihre eigene Wirkung; Abwesenheiten sind bewusst nicht anklickbar. **Wetter** zum Firmenort (aus *Einstellungen → Firmen-Einstellungen*): aktuelle Lage, stündlicher Tagesverlauf und eine **7-Tage-Vorschau** mit je **früh / mittag / abend** (Symbol, Temperatur, Regenwahrscheinlichkeit). **Der heutige Tag steht nur oben** als stündlicher Verlauf; die Liste darunter beginnt mit
**morgen**. Jeder Tag der Liste lässt sich **antippen** und zeigt dann seinen **stündlichen** Verlauf – so weit reichen die hochauflösenden Modelle, darüber hinaus gibt es keine belastbaren Vorhersagedaten. Ohne hinterlegten Ort erscheint statt des Wetters ein Hinweis. **🎂 Eigener Geburtstag:** Wer selbst Geburtstag hat, sieht ganz oben *„Alles Gute zum Geburtstag! — Schön, dass du da bist."* — **jede** Person, auch Mitarbeiter, und **nur sie selbst**. Ohne Alter und ohne Absender, denn fremde Geburtstage bekommt das Team gar nicht angezeigt. Dafür wird nichts vom Server geholt: Das eigene Geburtsdatum liegt für die Pausen-Vorbelegung ohnehin im Browser. Wer am **29. Februar** geboren ist, wird in Nicht-Schaltjahren am 28. gefeiert, mit Vermerk. **🎂 Geburtstag heute:** Hat jemand Geburtstag, steht ganz oben *„Tina Torte wird heute 36 🎉"* — wie die Schwarzes-Brett-Einblendungen einfach da, nichts zum Wegklicken, am nächsten Tag von selbst weg. **Nur Chef/Admin/Buchhalter** sehen das: Diese drei bekommen das Geburtsdatum über die Mitarbeiterliste ohnehin, eine Anzeige für die **ganze Belegschaft** wäre dagegen einwilligungspflichtig (§ 26 BDSG trägt sie nicht). Der eigene Geburtstag wird ausgelassen, ausgestellte Mitarbeiter erscheinen nicht, und das Geburtsdatum selbst verlässt den Server nicht — übertragen werden nur Name und Alter. Wer am **29. Februar** geboren ist, erscheint in Nicht-Schaltjahren am 28. mit dem Vermerk „Geboren am 29. Februar — den gibt es dieses Jahr nicht, deshalb heute."

### Zeit erfassen und abrechnen

#### 👤 Mein Konto

Die persönliche Seite — für **alle** Rollen sichtbar, auch für Mitarbeiter.

**Drei Wege dorthin:** der Menüpunkt **👤 Mein Konto** im Seitenmenü, ein Klick auf das
eigene **Profilbild bzw. den Namen oben rechts** in der Kopfzeile, oder — mit Profilbild — ein Klick
auf das Bild **oben im Seitenmenü** neben Name und Rolle. Alle führen an dieselbe Stelle.

**Profilbild:** Jeder kann ein Bild hochladen. Es erscheint an zwei Arten von Stellen:
- **Spalten, Menü und Auswahl** — Kopfzeile, Menükopf (rechts neben Name und Rolle), Planung (Spaltenköpfe in
  Tag, Woche und Monat, Mitarbeiter-Auswahl im Planungsformular), Zeitnachweis (Spaltenköpfe in Tag, Woche und
  Monat, sobald mehrere Personen nebeneinanderstehen), Auftrags-Board-Spalten,
  Namensspalte im Abwesenheitskalender, Mitarbeiterliste. **Wer kein Bild hochlädt, ändert hier nichts** — die
  Ansicht bleibt genau wie vorher.
- **Listen, in denen ein Name steht** — Abwesenheitsanträge (beim Antragsteller), Meldungen („Gemeldet von"),
  Aushänge am Schwarzen Brett und auf der Willkommensseite (Verfasser), „mit …" bei Terminen auf der
  Willkommensseite, und die **Kollegen** (Menü, Übersicht, Seite — ein Personenverzeichnis). Hier steht ohne Bild ein **Kreis mit den Initialen** in der Personenfarbe, damit Namen mit
  und ohne Bild nicht durcheinander stehen. Gelöschte Konten und automatische Meldungen bekommen keinen Kreis.

Jedes Bild lässt sich jederzeit wieder **entfernen**. Sehen können es nur angemeldete Kolleginnen und Kollegen.
Fehlt eine Bilddatei auf dem Server (z. B. nach dem Zurückspielen einer Sicherung ohne Bilder), zeigt die App an
dieser Stelle Initialen bzw. nichts und fragt in derselben Sitzung nicht erneut nach — je Person und Größe gibt es
höchstens einen Abruf.

**Du wählst den Ausschnitt selbst.** Nach der Dateiwahl geht ein Fenster auf: Der Kreis steht
fest, das Foto wird darunter verschoben und gezoomt — am Rechner mit Maus, Mausrad oder Regler,
am Handy mit einem Finger zum Schieben und zwei zum Zoomen. Daneben stehen zwei Vorschauen, groß
wie auf dieser Seite und klein wie in Listen und Spalten, damit man gleich sieht, ob das Gesicht
auch als 26-px-Punkt noch erkennbar ist. Gespeichert wird erst mit **„Übernehmen"**; wer abbricht,
lädt nichts hoch.

**Später ändern geht ohne neues Foto.** Das Original bleibt auf dem Server liegen, deshalb gibt es
neben „Anderes Bild wählen" den Knopf **„Ausschnitt ändern"**. Ohne das wäre ein schiefer
Ausschnitt endgültig gewesen — man hätte das Foto von Hand zurechtschneiden und neu hochladen
müssen.

Technisch: Beim Hochladen wird das Foto auf zwei quadratische WebP-Größen gerechnet — **96 px** für
den Alltag (Kopfzeile, Spalten, Listen; rund 3 kB) und **512 px** für die Vorschau und eine
spätere Kollegen-Profilansicht. Dazu das **Original**, auf 1600 px längste Kante gerechnet
(typisch ein paar hundert kB; bei extrem unruhigen Fotos bis ~760 kB) — es ist die Grundlage für
jeden späteren Ausschnitt und wird bei „Entfernen" mitgelöscht. Ein 12-MB-Handyfoto landet damit
insgesamt als Bruchteil davon auf der Platte; über 12 MB lehnt der Server mit einer klaren Meldung
ab. Die Ausrichtung wird aus dem Foto übernommen (sonst lägen Handyfotos quer). Kommt kein
Ausschnitt mit — etwa bei einem direkten Aufruf der Schnittstelle —, rät die App wie früher auf
den „interessantesten" Bildbereich. **Die Bilder liegen hinter der Anmeldung** (nicht im
öffentlichen `uploads/` wie das Firmenlogo) — ohne Login kommt niemand heran, und das **Original
bekommt nur der Besitzer selbst**, nie ein Kollege: Es zeigt mehr als der Kreis, den man
freigegeben hat.

**Geburtstag:** Die Seite zeigt das Geburtsdatum, das die Verwaltung hinterlegt hat — damit ein
Zahlendreher demjenigen auffällt, den er betrifft (das Datum steuert auch die gesetzlichen
Pausenzeiten).

**Für die Kollegen:** Alles, was man freiwillig fürs Team freigibt, steht in einer Karte:
- **Infos für die Kollegen** — ein paar Zeilen über sich (bis 1000 Zeichen), z. B. „Ansprechpartner für Heizung ·
  spreche Polnisch". Sie erscheinen, sobald etwas drinsteht.
- **Telefon** und **E-Mail** — jeweils mit eigenem Haken **„für die Kollegen sichtbar"**. Eingetragen, aber ohne
  Haken, sieht sie niemand. Ohne Eintrag lässt sich der Haken gar nicht setzen.
- **Geburtstag** — **„meinen Geburtstag zeigen"** und darunter **„… und auch mein Alter"**. Ohne Freigabe sehen ihn
  nur Chef, Admin und Buchhaltung. Freigegeben steht er auf der Kollegen-Seite und am Tag selbst auf der
  Willkommensseite. Die zweite Stufe gibt es, weil „das Team darf gratulieren" nicht dasselbe ist wie „das Team
  darf mein Alter kennen".
- **„So sehen dich deine Kollegen"** zeigt die eigene Seite genau so, wie die anderen sie sehen.

Alles lässt sich jederzeit zurücknehmen; ins Protokoll kommt nur, *was* sichtbar ist, nie die Nummer oder der Text.

**Benachrichtigungen:** Die Push-Kategorien und die geplanten Zusammenfassungen sind seit dem
22.08.2026 hier zu finden statt auf einer eigenen Seite. An den Einstellungen selbst hat sich
nichts geändert.

**Meine Daten:** Soll-Stunden, Urlaubsanspruch, Eintritt, Personalnummer, Arbeitsbeginn und
zusätzliche Rechte — nur lesend, „so hat die Verwaltung dich hinterlegt". Bei den Rechten stehen
**alle** hinterlegten Zusatzrechte (Planung, Schwarzes Brett, Dateien hochladen, Bestellungen
abschließen, Lagerdaten pflegen, Artikel einlernen). Wo ein Recht ein kleineres einschließt, wird
nur das größere genannt — „Planung für alle" statt zusätzlich „eigene Planung", und „Lagerdaten
pflegen (schließt Einlernen ein)".

**Zeitnachweis als PDF** *(nur Mitarbeiter)*: Die eigenen erfassten Zeiten als druckfertiges PDF,
gefiltert nach Zeitraum und Projekt. Es ist dasselbe Formular wie unter [🧾 Abrechnung](#-abrechnung),
nur ohne die Mitarbeiter-Auswahl — hier gibt es ausschließlich die eigenen Zeiten. Wer Zugriff auf
die Abrechnung hat, findet es weiterhin dort: Neben Lohn-Export und Monatsabschluss hätte es auf
einer persönlichen Seite nichts zu suchen.

**Wie lange man angemeldet bleibt:** Solange man die App benutzt. Die Anmeldung erneuert sich dabei still im Hintergrund; abgemeldet wird erst, wer **3 Tage lang gar nicht** aktiv war — ein Wochenende überbrückt das also. Spätestens nach **30 Tagen** ist das Passwort wieder fällig. Wer den zweiten Faktor eingerichtet hat, wird öfter gefragt, wenn seine Stufe das verlangt (siehe **Zwei-Faktor-Anmeldung** weiter unten). Läuft eine Anmeldung ab, sagt die Anmeldeseite das ausdrücklich — und **nicht gespeicherte Eingaben bleiben erhalten**: Nach der Neuanmeldung landet man wieder im Formular, das den Entwurf zum Wiederherstellen anbietet. Ein Speichern, das in diesem Moment scheitert, meldet klar **„NICHT gespeichert"** — nie einen Erfolg. Antworten der Schnittstelle (`/api`) werden **nie zwischengespeichert** (kein ETag, `Cache-Control: no-store`), und die App übernimmt nur ein *neueres* Anmelde-Token. Sonst konnte der Browser ein altes Token aus einer gespeicherten Antwort wieder hervorholen, und man flog nach jeder Anmeldung sofort wieder heraus (R31).

**Sitzungen und Daten:** **„Auf allen Geräten abmelden"** macht jede andere Anmeldung sofort
ungültig — der Weg für ein verlorenes Handy, ohne auf jemanden warten zu müssen. Auf den anderen Geräten werden dabei auch die nicht gespeicherten Entwürfe gelöscht.

*Auf dem Gerät, von dem aus du klickst, bleibst du angemeldet.* Technisch wird auch dein eigenes
Anmelde-Zeichen entwertet; die Antwort liefert deshalb sofort ein frisches, das die App übernimmt —
auch in **weiteren offenen Tabs desselben Geräts**, die davon über den Browser-Speicher erfahren.
Sollte die Antwort einmal unterwegs verloren gehen (Funkloch im dümmsten Moment), bist du lediglich
abgemeldet, nicht ausgesperrt: einmal neu anmelden genügt.

Mit zurückgesetzt werden die **gemerkten Geräte** der Zwei-Faktor-Anmeldung — das ist der Sinn der
Sache, denn sonst käme das verlorene Handy weiterhin ohne Code hinein. Folge: Bei der nächsten
Anmeldung fragt die App auch auf **diesem** Gerät wieder nach einem Code.

**„Meine Daten herunterladen"** gibt alles Gespeicherte als Datei aus (Auskunft nach Art. 15 DSGVO),
ohne Passwort und ohne den Zwei-Faktor-Schlüssel — auch, was man unter *Für die Kollegen* eingetragen hat
(mit den Haken, also auch nicht freigegebene Telefonnummer oder E-Mail).

**Das einfache „Abmelden"** gilt dagegen nur für **dieses** Gerät — wer sich am Rechner abmeldet,
bleibt am Handy angemeldet. Für „alle raus" gibt es den Knopf oben oder den Passwortwechsel.

**Passwort ändern:** Jeder ändert sein eigenes Passwort selbst; das aktuelle Passwort ist dabei
Pflicht (sonst könnte an einem unbeaufsichtigten, noch angemeldeten Gerät jemand den Zugang
übernehmen). Es gelten dieselben Regeln wie beim Anlegen, mit derselben Live-Prüfliste.
**Der Weg über Chef/Admin bleibt daneben bestehen** — für vergessene Passwörter.

**Ein neues Passwort beendet alle anderen Anmeldungen** — genau wie „Auf allen Geräten abmelden",
samt der gemerkten Geräte der Zwei-Faktor-Anmeldung. Wer sein Passwort ändert, weil er einen
Verdacht hat, sperrt damit auch den aus, der sich mit dem alten schon angemeldet hatte; vorher
blieb eine solche Anmeldung bis zu 30 Tage gültig. Auf dem Gerät, an dem man wechselt, bleibt man
angemeldet (die Antwort bringt ein frisches Anmelde-Zeichen mit). **Setzen Chef oder Admin ein
Passwort zurück**, endet **jede** Anmeldung des betroffenen Kontos, auf jedem Gerät — die Person
meldet sich mit dem neuen Passwort an und wird, falls eingerichtet, wieder nach dem Code gefragt.

**Auch die Live-Verbindungen hängen an der Anmeldung:** Der Kanal für Zähler und Meldungen und der
einer geöffneten Live-Notiz prüfen beim Aufbau **und danach laufend** (etwa alle 30 Sekunden), ob
das Konto noch aktiv und die Anmeldung noch gültig ist. Nach „Überall abmelden", einem neuen
Passwort oder dem Ausstellen schließt der Server sie von selbst; ein offen liegen gelassenes Gerät
landet dadurch ohne Zutun in der Anmeldemaske.

**Fehlversuche bei der Anmeldung werden gebremst — gesperrt wird kein Konto.** Es gibt zwei Bremsen:

- **Je Adresse:** Nach 10 Fehlversuchen in 15 Minuten nimmt der Server von dieser Adresse eine
  Viertelstunde lang keine Anmeldung mehr an.
- **Je Konto** (seit 11.11.2026): Die ersten fünf Fehlversuche auf einen Benutzernamen kosten nichts.
  Danach verlangt der Server zwischen zwei Versuchen eine Pause, die sich jedes Mal verdoppelt —
  1, 2, 4 … Sekunden, **höchstens eine Minute**. Das gilt, egal von wie vielen Adressen die Versuche
  kommen: Ein Konto lässt sich so höchstens rund 1 400-mal am Tag durchprobieren statt beliebig oft.
  Wer in der Pause anklopft, liest *„Zu viele Fehlversuche für dieses Konto. Bitte in … Sekunden
  erneut versuchen."* — auch mit dem richtigen Passwort, sonst verriete die Antwort einen Treffer.
  Die richtige Anmeldung setzt den Zähler zurück, eine Viertelstunde Ruhe ebenfalls.

Ein Konto wird dadurch **nie zugehalten**: Anklopfen während der Pause verlängert sie nicht, und
spätestens eine Minute nach dem letzten Fehlversuch ist der Weg frei. Solange jemand ein Konto
ununterbrochen durchprobiert, kann die betroffene Person allerdings mehrere Anläufe brauchen. Im
**Audit-Log** steht dann „Login gebremst" (eine Zeile je Bremsphase, mit Adresse). Hört es nicht auf,
hilft ein **neuer Benutzername** (Mitarbeiter bearbeiten) — die Bremse hängt am getippten Namen.
Gezählt wird ein Name auch dann, wenn es das Konto gar nicht gibt: Die Bremse verrät nicht, welche
Benutzernamen existieren. Der Zählerstand liegt im Arbeitsspeicher und ist nach einem Neustart leer.

**Zwei-Faktor-Anmeldung (TOTP):** Zusätzlich zum Passwort ein 6-stelliger Code aus einer
Authenticator-App (Google Authenticator, Aegis, 2FAS, Microsoft Authenticator …). Einrichtung per
QR-Code; wer nicht scannen kann — etwa weil die App auf demselben Handy läuft — tippt den
darunter angezeigten Schlüssel ab. Erst ein gültiger Code macht die Einrichtung scharf; ein
Abbruch dazwischen verbaut nichts.

**Gemerkte Geräte:** Wer beim Anmelden „Diesem Gerät vertrauen" wählt, sieht das Gerät hier
aufgelistet und kann ihm das Vertrauen einzeln oder in einem Rutsch wieder entziehen. Ohne diese
Liste wäre ein verlorenes Handy bei „einmal pro Gerät" dauerhaft berechtigt. Die Karte sagt
darunter, was auf diesen Geräten **tatsächlich** gilt — bei „einmal pro Gerät" wird gar kein Code
mehr verlangt, bei „wöchentlich" eben höchstens einmal pro Woche. (Die Überschrift hieß bis zum
24.08.2026 „Geräte ohne Code-Abfrage" und war damit nur für eine der Stufen richtig.)

**Wie oft ein Code verlangt wird, entscheidet die Rolle** — einstellbar in
[⚙ Einstellungen](#-einstellungen): *aus · bei jeder Anmeldung · einmal pro Gerät · täglich ·
wöchentlich · monatlich*. Ist die Zwei-Faktor-Anmeldung für eine Rolle vorgeschrieben und noch
nicht eingerichtet, führt die App die betroffene Person auf diese Seite und lässt sie erst weiter,
wenn ein Code bestätigt wurde. Abschalten kann man den zweiten Faktor nur, wenn die eigene Rolle
ihn nicht verlangt — und nur mit gültigem Code.

**Wie oft ein Code nötig ist, wählt jeder selbst.** Auf „Mein Konto" stehen fünf Stufen zur Wahl:
*bei jeder Anmeldung · einmal pro Gerät · täglich · wöchentlich · monatlich*. Vorbelegt ist „einmal pro
Gerät", die mildeste. Das Umstellen verlangt einen gültigen Code — sonst könnte an einem
unbeaufsichtigten, noch angemeldeten Gerät jemand die Absicherung lockern —, und die gemerkten Geräte
werden dabei zurückgesetzt, damit eine strengere Einstellung sofort greift. **Gibt die Verwaltung für die
Rolle etwas vor, ist das das Minimum:** strenger darf man es jederzeit einstellen, milder nicht — es gilt
immer die **strengere** von Vorgabe und eigenem Wunsch (seit 03.10.2026; vorher gewann die Vorgabe in beide
Richtungen). Beispiel: Vorgabe „monatlich", eigener Wunsch „wöchentlich" → es wird wöchentlich gefragt; zur
Auswahl stehen dann nur *monatlich · wöchentlich · täglich · bei jeder Anmeldung*. Ein milderer Wunsch aus der
Zeit vor der Vorgabe bleibt gespeichert und gilt wieder, sobald die Pflicht aufgehoben wird.

**Pflicht und Freiwilligkeit sind ein ODER.** Gefragt wird, wer einen Authenticator eingerichtet
hat — egal ob die Rolle es verlangt oder er sich freiwillig abgesichert hat. Ohne Vorgabe gilt
dann die mildeste Stufe „einmal pro Gerät". Daraus folgt eine Einbahnstraße, die man kennen
sollte: **Solange die Rolle die Anmeldung verlangt, kann man eine einmal freiwillig eingerichtete
Zwei-Faktor-Anmeldung nicht mehr zurücknehmen** — auch ein Administrator kann sie nicht
abschalten, er kann den Schlüssel nur *zurücksetzen* (verlorenes Handy), woraufhin sofort ein
neuer einzurichten ist. Abschalten geht erst wieder, wenn die Pflicht für diese Rolle aufgehoben
wird. Der Moment, es sich anders zu überlegen, liegt also **vor** dem Scharfschalten.

**Der Schlüssel bleibt erhalten.** Wird die Zwei-Faktor-Anmeldung abgeschaltet — vom Nutzer selbst
oder weil die Verwaltung die Pflicht zurücknimmt —, wird der Schlüssel nur **stillgelegt**, nicht
gelöscht. Schaltet man später wieder ein, funktioniert **dieselbe Authenticator-App weiter**; es
genügt ein Code, ein neuer QR-Code ist nicht nötig. Nur die vertrauten Geräte werden dabei
zurückgesetzt.

**Neuen Schlüssel erzeugen** (z. B. beim Wechsel aufs neue Handy): Der Knopf würfelt einen neuen
Schlüssel und zeigt einen neuen QR-Code. **Der bisherige gilt so lange weiter, bis der neue mit
einem Code bestätigt ist** — man kann sich dabei also nicht aussperren, auch nicht, wenn man
mittendrin abbricht. Vorher fragt ein Dialog ausdrücklich nach.

**Handy verloren?** Chef oder Admin setzen die Zwei-Faktor-Anmeldung im Mitarbeiter-Dialog zurück
(neben „Passwort zurücksetzen"). Das löscht den Authenticator **und alle gemerkten Geräte**; die
Person richtet ihn danach neu ein. An ein **Admin-Konto** kommt nur ein Admin — wie beim Passwort.
Verliert der einzige Admin sein Handy, hilft der Notfall-Schalter
(siehe [Konfiguration](#konfiguration-env-variablen)).

#### 📊 Zeitnachweis

Kern-Zeiterfassung. Eintrag mit Datum, Von/Bis, Pause, Arbeitsort, Kunde, Projekt, Beschreibung und optionalem „Regie"-Vermerk. **Vorbelegung der Zeiten:** „Von" schließt an den letzten Eintrag des Tages an; gibt es keinen, gilt die geplante Startzeit, sonst der **Arbeitsbeginn** (je Mitarbeiter, sonst Firmenwert). „Bis" ist die aktuelle Uhrzeit — und **nie vor „Von"**: Wer um 06:30 bucht, obwohl der Arbeitsbeginn 07:00 ist, bekommt 06:30–06:30 statt einer unmöglichen Spanne. Läge die Endzeit eines bereits gebuchten Eintrags nach „jetzt" (Tag im Voraus gebucht), bleibt „Von" stehen und „Bis" zieht nach. **Die Pause wird mit dem REST zur Firmenpause vorbelegt:** `max(0, Firmenpause − heute schon erfasste Pausen)` für denselben Mitarbeiter am selben Tag. Firmenpause 30 → erster Auftrag 30, danach 0; wurden im ersten nur 15 genommen, schlägt der nächste 15 vor, davon 10 genommen → der dritte 5, bis 0. Es zählen **alle** Einträge des Tages, auch vom Chef nachgetragene: Es ist der Arbeitstag des Mitarbeiters, unabhängig davon, wer ihn erfasst hat. Steht schon etwas, erklärt eine kleine Zeile unter dem Feld warum („Firmenpause 30 min · heute schon 20 min erfasst"); beim ersten Eintrag bleibt sie leer. Bei **Übernahme aus der Planung** gilt der geplante Wert nur, solange der Tag leer ist; sonst gewinnt die Restpause. **Beim Bearbeiten** bleibt die gespeicherte Pause unangetastet. **Die Pause schluckt nie die ganze Arbeitszeit:** Passt die Tagespause nicht in einen kurzen Einsatz (z. B. 08:00–08:30 als erster Eintrag des Tages), schlägt die App 0 vor und sagt dazu, dass sie beim nächsten Eintrag des Tages vorgeschlagen wird — dieser rechnet die noch fehlende Pause ohnehin ein. Wer eine Pause einträgt, die so lang ist wie die Arbeitszeit oder länger, wird beim Speichern aufgehalten („von diesem Eintrag bliebe nichts übrig"); das prüft auch der Server, beim Anlegen wie beim Ändern. Früher wurde so ein Eintrag still mit 0 Stunden gespeichert.

**Denselben Eintrag gibt es schon?** Speichert man einen Eintrag, der einem vorhandenen desselben Tages in **jedem**
Inhaltsfeld gleicht (Von, Bis, Pause, Projekt, Kunde, Adresse, Beschreibung, Regie-Art), fragt die App nach: *„Diesen
Eintrag gibt es schon: 01.09.2026, 07:00–15:30, Heizung Müller. Trotzdem speichern?"* — beim Anlegen wie beim
Bearbeiten. Kein Verbot; wer bewusst zwei gleiche will, speichert trotzdem. Unterscheidet sich ein Feld, ist es kein
Doppel: Zeitgleiche Arbeit an zwei Aufträgen bleibt ohne Rückfrage möglich.

**Filter:** Projekt, Abwesenheit, Suchtext (durchsucht Beschreibung, Adresse, Kunde, Projekt — auch den Namen eines
aus der Liste gewählten Projekts — und den Namen der Person; Groß- und Kleinschreibung egal, auch bei Umlauten:
„übergabe" findet „Übergabe") und **Regie** — *Alle · Nein · jede Art · Ja · pauschal · Büro · Lager ·
Intern*. „jede Art" ist alles außer „Nein"; „Ja" ist nur echte Regie (bis 06.10.2026 umfasste „Ja" alle Arten, also
auch Büro-, Lager- und Interne Zeiten).

**Ansichten: Tag · Woche · Monat · Jahr · Gesamt.** Tag zeigt den Verlauf, Woche und Monat ein Raster mit den Personen
als Spalten. **Jahr** und **Gesamt** fassen zusammen: Beim Jahr ist jede Zeile ein Monat, bei Gesamt jede Zeile ein
Jahr seit dem ersten Eintrag. Eine Zelle zeigt *Nettostunden / Arbeitstage*, darunter die Abwesenheiten als Zeichen
mit der Zahl der Tage (Mo–Fr, z. B. „🌴 2") und wie viele Verstöße bzw. Hinweise darin liegen („⚠️ 1"). Im Spaltenkopf
steht die Summe des Zeitraums. **Mit Projekt-, Such- oder Regie-Filter zeigen Jahr und Gesamt nur die passenden
Stunden** — Abwesenheiten und ⚠️ gehören zum ganzen Tag, nicht zum Projekt (ein Satz über dem Raster sagt das).
**Antippen führt eine Stufe tiefer:** Gesamt → Jahr → Monat → Tag. Gesamt beginnt —
wie in der Statistik — beim ersten Eintrag („Gesamt · seit Juni 2024") und hat nichts zu blättern. Filter, Mitarbeiter-
Auswahl und die Kacheln oben (für Mitarbeiter Soll, Über/Unter und Überstunden gesamt) wirken in allen Ansichten
gleich; das Soll eines Jahres rechnet wie in der Statistik über das ganze Jahr.

**Am Handy scrollt die Seite, nicht der Kasten.** Bleibt für den Tagesverlauf weniger als rund 440 px
übrig, bekommt er keine Höhenbegrenzung mehr und die **Seite scrollt als Ganzes** — wie im Wochen-
und Monatsraster. Dazu zeichnet das Raster nur noch die Stunden, die der Tag wirklich braucht.
**Anker ist die Firmenvorgabe:** eine Stunde vor dem eingestellten *Arbeitsbeginn* bis eine Stunde
nach dem regulären Feierabend (Beginn + Arbeitszeit + Pause) — bei 07:00 / 8 Std / 30 min also
06:00 bis 17:00. Dadurch sieht ein Tag jeden Tag gleich aus, statt zu wandern. **Wer früher anfängt
oder später aufhört, zieht das Raster auf:** Ein Eintrag ab 04:00 lässt es bei 03:00 beginnen, ein
Feierabend um 23:30 bis 24:00 laufen. Vorher waren es immer 00:00–24:00, also oben sechs und unten
meist sieben Stunden leeres Raster, das man erst wegscrollen musste. Am Rechner ist genug Platz, dort bleibt die eigene Scrollfläche. **Die Zeitleiste der Planung folgt
derselben Regel** — durch den Zuschnitt passt sie dort meist ganz ins Fenster, ohne jedes Scrollen.

**Was am einzelnen Eintrag steht:** In der **Tagesansicht** zeigt ein Block die Spanne und daneben
die **Nettostunden** — `07:30 – 15:30 · 7:30`; die gebuchte Pause steht darunter. Ist ein Block zu
kurz für das volle Layout (unter einer Stunde), erscheinen Netto und Pause **nur dann**, wenn eine
Pause gebucht ist: Ohne Pause sagt „0:45" dasselbe wie „08:00–08:45", und die Zahl würde nur den
Projektnamen aus der engen Zeile drängen. In der **Wochenansicht** steht die Pause hinter den
Nettostunden (`9:00 · P30`).

**Was unter jedem Namen steht:** In allen drei Ansichten trägt der Spaltenkopf die Summe der Person
für den angezeigten Zeitraum — `8:15 · 30 min Pause` am Tag, `42:30 · 2:00 Pause` in der Woche,
`180:15 · 10:00 Pause` im Monat. Gerechnet wird mit derselben überlappungsfreien Rechnung wie die
große Zahl oben: **Die Spaltensummen ergeben zusammen genau die Gesamtsumme.** Spalten ohne Eintrag
bleiben leer statt „0:00" zu zeigen — ein leerer Tag soll nicht wie eine gebuchte Null aussehen.
Pausen unter einer Stunde stehen in Minuten, darüber als Zeit (`2:30 Pause` statt „150 min").

**Gesetzliche Mindestpause (§ 4 ArbZG):** Geht der Tag über **9 Stunden** Arbeitszeit, hebt die Vorbelegung von sich aus auf **45 Minuten** an — auch wenn der Firmenwert niedriger ist; der Firmenwert bleibt dabei die **Untergrenze**, das Gesetz kann ihn nur anheben. Ein Satz unter dem Feld erklärt es („Der Tag kommt auf 10 Std Anwesenheit. Ab 9 Stunden Arbeitszeit schreibt das Arbeitszeitgesetz 45 min Pause vor …"). Der Vorschlag zieht **beim Bearbeiten von „Von"/„Bis"** nach, sobald die Uhrzeit vollständig ist — nicht bei jedem Tastendruck.

**Zeitgleiche Aufträge zählen nur einmal.** Wer zwei Aufträge parallel dokumentiert (zweimal
07:00–12:00 — beim Kunden 10 Stunden), war trotzdem nur **5 Stunden anwesend**; gerechnet wird die
**überlappungsfreie** Anwesenheit. Liegen die Aufträge **nacheinander** (07:00–12:00 und
12:00–17:00), sind es echte 10 Stunden und die gesetzliche Anhebung greift.

Die Rechnung sucht die **kleinste** Pause, mit der die Vorschrift erfüllt ist — Pause und Arbeitszeit bedingen sich gegenseitig: Bei 9:45 Anwesenheit ergäben 30 Minuten Pause 9:15 Arbeitszeit (über 9 → 45 nötig), 45 Minuten aber 9:00 (nicht über 9 → 30 genügten). Damit ist auch die **Sechs-Stunden-Grenze** abgedeckt: 6:20 Anwesenheit ohne Pause wären 6:20 Arbeit am Stück, also sind 30 Minuten fällig.

**Warnung bei Überschreitung der Höchstarbeitszeit:** Geht der **ganze Tag** über die gesetzliche
Decke, erscheint unter den Netto-Stunden ein gelber Hinweis — bei Erwachsenen über **10 Stunden**
(§ 3 ArbZG), bei unter 18-Jährigen über **8 Stunden** (§ 8 JArbSchG, samt der Bedingung, unter der
8½ zulässig wären) und zusätzlich über **40 Stunden in der Woche**. Gerechnet werden **alle Einträge
des Tages überlappungsfrei**, nicht nur die aktuelle Buchung: Wer zwei Aufträge **zeitgleich**
dokumentiert (7–11 und noch einmal 7–11) und danach bis 15:30 weiterarbeitet, hat 12 abgerechnete,
aber nur **8 gearbeitete** Stunden — dann erscheint keine Warnung. Beim Bearbeiten wird der eigene
gespeicherte Eintrag herausgerechnet. **Es ist ein Hinweis, keine Sperre:** Wer elf Stunden
gearbeitet hat, muss das eintragen können. Der Hinweis gilt für neue Einträge wie fürs Bearbeiten.

**Verstöße in der Übersicht (Tag, Woche, Monat, Jahr, Gesamt):** Derselbe Maßstab greift nicht nur beim Buchen,
sondern auch beim Draufschauen. Wo eine Grenze gerissen ist, erscheint ein **gelbes Warnzeichen ⚠️
und ein Rahmen** — in der **Tagesansicht** am Spaltenkopf des Mitarbeiters, in der **Wochenansicht**
an der Tageszelle (und am Spaltenkopf, wenn die *Woche* zu lang ist), in der **Monatsansicht** an
der Tageszeile und an der Kalenderwoche, in **Jahr** und **Gesamt** als Anzahl je Zelle (antippen öffnet den
Zeitraum mit den Einzelheiten). **Mouseover oder langer Druck** (Handy) zeigt die
Erklärung samt Paragraf. Sichtbar für Chef, Buchhalter und Admin — und **für den Mitarbeiter in
seiner eigenen Ansicht**.

Geprüft wird gegen fünf Grenzen, je nach Alter am Tag des Eintrags:

| | ab 18 | unter 18 |
|---|---|---|
| Arbeitszeit je Tag | über 10 Std (§ 3 ArbZG) | über 8 Std (§ 8 JArbSchG) |
| Ruhepause | § 4 ArbZG (30 min ab 6 Std, 45 ab 9) | § 11 JArbSchG (30 min ab 4½ Std, 60 ab 6) |
| Ruhezeit bis zum nächsten Arbeitsbeginn | unter 11 Std (§ 5 ArbZG) | unter 12 Std (§ 13 JArbSchG) |
| Arbeitszeit je Woche | über 48 Std — **Hinweis**, kein Verstoß | über 40 Std (§ 8 JArbSchG) |

Die **48-Stunden-Woche** ist bewusst anders formuliert als der Rest: § 3 ArbZG erlaubt 10 Stunden
täglich und damit mehr als 48 in der Woche, **solange der Schnitt über 24 Wochen bei 8 Stunden
werktäglich bleibt**. Die App kennt diesen Zeitraum nicht und behauptet deshalb keinen Verstoß,
sondern nennt die Ausgleichspflicht.

Zwei Eigenheiten, die man kennen sollte: Für die Prüfung wird ein **etwas weiterer Zeitraum
geladen** als angezeigt wird — ein Tag davor (die Ruhezeit braucht den Feierabend des Vortags) und
volle Kalenderwochen (eine Wochengrenze ist nur an einer vollständigen Woche zu beurteilen). Im
Monatsraster kann eine Randwoche deshalb einen Rahmen tragen, obwohl die angezeigte Summe darunter
liegt; der Tooltip nennt dann beide Zahlen. Und: Die Marker rechnen **immer den ganzen Tag**,
unabhängig von einem gesetzten Projektfilter — das Gesetz kennt keinen Filter. Auch das sagt der
Tooltip.

**Warnungen für sich ausblenden:** Unter *Mein Konto → Gesetzliche Warnungen* kann jede Person drei
Häkchen setzen — **Pausen**, **Arbeitszeit**, **Ruhezeit**. Standard ist **an**; wer nichts
einstellt, bekommt die Hinweise, abschalten muss man bewusst. Zwei Dinge dazu:

- Es gilt die Einstellung des **Betrachters**, nicht der betroffenen Person. Wer die
  Pausen-Hinweise abschaltet, sieht sie nirgends mehr — auch nicht bei Kollegen. Umgekehrt kann
  **niemand seine eigenen Verstöße vor anderen verstecken**.
- Die Schalter betreffen **nur die Übersichten**. Beim **Eintragen einer Zeit** erscheint der
  Hinweis weiterhin und lässt sich dort nicht abschalten — das ist der Moment, in dem sich etwas
  richtigstellen lässt.

Ausblenden ändert keine Zahl und keine Pflicht; jede Änderung steht im Audit-Log. Gruppiert ist
nach **Thema** statt nach Gesetz, weil nach Gesetz bei jedem Menschen die Hälfte der Schalter
wirkungslos wäre (ein Erwachsener sieht nie eine JArbSchG-Warnung, ein Minderjähriger nie eine nach
ArbZG).

Es bleibt ein **Hinweis, keine Rechtsberatung**: Tarifverträge und § 7 ArbZG kennen Abweichungen,
die die App nicht kennt. Nicht geprüft werden der 24-Wochen-Ausgleich, die verkürzte Ruhezeit nach
§ 5 Abs. 2 ArbZG und die Fünf-Tage-Woche nach § 15 JArbSchG.

**Zwei Alterstabellen (§ 4 ArbZG / § 11 JArbSchG):** Für **Jugendliche unter 18** gelten längere Pausen — **30 Minuten ab 4½** und **60 Minuten ab 6 Stunden** Arbeitszeit. Die App entscheidet das selbst: Aus dem **Geburtsdatum** des Mitarbeiters (Mitarbeiter → bearbeiten) errechnet sie das Alter **am Tag des Eintrags**, nicht am heutigen Tag — wer im Juli 18 wird, bekommt für einen nachgetragenen Juni-Eintrag noch die Jugendschutz-Werte. Der Hinweis unter dem Feld nennt jeweils das **zutreffende** Gesetz. **Ist das Geburtsdatum leer, rechnet die App vorsichtshalber „unter 18"** und sagt das im Hinweis dazu — lieber eine zu lange Pause vorschlagen als eine unzulässig kurze. Praktische Folge: Solange keine Geburtsdaten gepflegt sind, schlägt schon ein normaler 8-Stunden-Tag **60 Minuten** vor. Das Geburtsdatum wird beim Öffnen des Formulars frisch ausgewertet; die Sitzung des Mitarbeiters holt einen nachgetragenen Wert beim nächsten Wechsel zurück in die App ab — ohne neues Anmelden. Keine Rechtsberatung; Tarifverträge können abweichen. Nettostunden werden automatisch berechnet; überlappende Einträge werden nicht doppelt gezählt.

#### 🏖️ Abwesenheit

Krank, Urlaub, Freizeitausgleich, Sonderurlaub, Feiertag, Berufsschule, Innung. Urlaub/FZA/Sonderurlaub durchlaufen einen **Genehmigungs-Workflow**. Prioritätsbewusste Tageszählung (Feiertag > Krank > Schule/Innung > Urlaub/FZA) und korrekte Soll-Stunden-/Überstunden-Verrechnung. **Arbeiten trotz Abwesenheit ist möglich** und wird sauber verrechnet: an Urlaub/Schule/Feiertag-Tagen zählt gebuchte Zeit voll als Überstunden, bei **FZA** sinkt nur der Abzug. **Krank** ist überstundenneutral bis zur normalen Tagesleistung (Soll = min(gearbeitete Stunden, Normal-Soll)) – Mehrarbeit darüber hinaus zählt als Überstunden. **Urlaubskonto** (sobald ein Anspruch hinterlegt ist – sonst bleibt es bei der alten Anzeige „Urlaub JAHR: X Arbeitstage"): jeder Mitarbeiter sieht im Kopf seinen Stand „Urlaub JAHR: X genommen · Y geplant · Z verbleibend". **Genommen** = genehmigt & in der Vergangenheit, **geplant** = genehmigt & in der Zukunft. Wird eine Abwesenheit **gelöscht**, fließen die Tage automatisch wieder zurück. Übersteigt ein Antrag den Resturlaub, erscheint ein **Warnhinweis** (blockiert aber nicht). **Chef/Admin/Buchhalter** haben zusätzlich den Reiter **„Urlaubsübersicht"** (erscheint erst, sobald irgendwo ein Anspruch gepflegt ist) mit einer Tabelle je Mitarbeiter (Jahr-Auswahl, Namenssuche, Stand-Datum, **PDF-Download**): Anspruch · Übriger Anspruch vom Vorjahr · Gesamtanspruch · Genommen · Geplant und akzeptiert · Noch zu planen · **Beantragt (offen)** · Krank · FZA. Mitarbeiter **ohne** hinterlegten Anspruch erscheinen mit **„–"** in den Anspruch-Spalten (ihre echten Abwesenheiten werden trotzdem gezählt). Auch der **Arbeitsnachweis-PDF** zeigt das Urlaubskonto (bzw. ohne Anspruch die alte Zeile „Urlaubstage genommen"). Der Anspruch samt Verfall-Regel und Start-Resturlaub wird je Mitarbeiter unter **👥 Mitarbeiter** gepflegt.

#### 📈 Statistik

Soll-/Ist-Stunden und Überstunden je Zeitraum und Mitarbeiter, mit Diagrammen.

**Kacheln oben:** Ist, Soll, **Zeitraum +/-** (nur der gewählte Tag, die Woche, der Monat …) und daneben **immer der
aufgelaufene Überstundenstand** — vom ersten Tag bis zum Ende des gewählten Zeitraums. Wer Überstunden mitgebracht
hat (Start-Überstunden in der Benutzerverwaltung), liest dort **„Gesamt (inkl. Start)“**; wer bei null angefangen
hat, **„Überstunden gesamt“**. Die Rechnung ist dieselbe, nur mit + 0. Wurde etwas ausgezahlt, steht zusätzlich
„davon ausgezahlt“ dabei.

**Gearbeitete Tage (für die Spesen):** Eine Karte zeigt die **Arbeitstage** im Zeitraum, darunter je Mitarbeiter
eine aufklappbare Zeile *„18 Arbeitstage · mehr als 8 Std.: 12 · bis 8 Std.: 6“* — aufgeklappt jeder Tag mit
Wochentag, Beginn – Ende, Anwesenheit, gearbeiteten Stunden und der Spesen-Einordnung.
- **Arbeitstag** = ein Tag mit gebuchter Arbeitszeit (mehr als 0 Stunden). Urlaub, Krank, Berufsschule sind keine
  Zeiteinträge und zählen nicht; Wochenenden und Feiertage zählen, wenn gearbeitet wurde.
- Für die **8-Stunden-Grenze** zählt die Zeit vom **ersten Beginn bis zum letzten Ende** des Tages — Pausen und
  Lücken eingerechnet, denn die Verpflegungspauschale richtet sich nach der Abwesenheit, nicht nach der reinen
  Arbeitszeit. **Genau 8:00** zählt zu „bis 8 Std.“ (die Grenze heißt „mehr als 8 Stunden“).
- Dieselben Zahlen stehen in der **Lohn-CSV** (drei Spalten ganz hinten) und im **PDF-Nachweis**; alle drei
  rechnen mit derselben Funktion (`routes/user-hours.js`, `arbeitstage`). Mitarbeiter sehen ihre eigenen Tage.

#### 🧾 Abrechnung

Der Menüpunkt ist **Chef, Admin und Buchhaltung vorbehalten**. Für einen Mitarbeiter war die Seite nur der PDF-Download seiner eigenen Zeiten — das ist eine persönliche Sache und sitzt deshalb seit dem 23.08.2026 als Karte **„Zeitnachweis als PDF" auf [👤 Mein Konto](#-mein-konto)**; die Adresse `#/pdf` führt ihn dorthin, alte Lesezeichen bleiben also heil. Sammelt beide Ausgabewege. **PDF:** druckfertiger Arbeitsnachweis (Einträge + Abwesenheiten + Stunden-Zusammenfassung), gefiltert nach Zeitraum/Mitarbeiter/Projekt. **Lohn-Export (CSV)** *(Chef/Admin/Buchhalter)*: Monat wählen (voreingestellt der Vormonat) → eine Tabelle mit **einer Zeile je Mitarbeiter** — Personalnummer, Soll-/Ist-Stunden, Saldo, Überstunden gesamt sowie Urlaubs-, Krank-, FZA-, Sonderurlaubs-, Berufsschul-, Innungs- und Feiertage, dazu eine Summenzeile. Semikolon-getrennt mit UTF-8-BOM, öffnet sich direkt in Excel. Enthalten sind alle Rollen außer Admin, die im Monat angestellt waren — **auch bereits ausgeschiedene**, mit Austrittsdatum in der Spalte „Beschäftigt bis" (sonst fehlte der letzte Monat in der Abrechnung). Ganz hinten stehen für die **Spesen** die **Arbeitstage** und davon die Tage mit **mehr als 8 Std.** bzw. **bis 8 Std.** (Beginn bis Ende, siehe [📈 Statistik](#-statistik)) — hinten angefügt, damit keine vorhandene Spalte ihren Platz wechselt. Der Export wird im Audit-Log vermerkt. Spart das monatliche Abtippen aus dem PDF — dort erscheinen Urlaubs-/Krank-/FZA-Tage nämlich nur, wenn man **einen einzelnen** Mitarbeiter auswählt. Die **Personalnummer** wird je Mitarbeiter unter *👥 Mitarbeiter* gepflegt (optional).

#### 🔒 Abrechnungs-Abschluss

Ein abgeschlossener Monat ist **schreibgeschützt** und seine Zahlen sind **festgehalten**. Hintergrund: Der Überstundenstand wurde bisher bei jeder Abfrage vom allerersten Tag an neu gerechnet — wer einen Mai-Eintrag korrigierte, veränderte damit seinen **heutigen** Stand, obwohl die Mai-Stunden längst bezahlt waren. Nach dem Abschluss rechnet der Stand auf dem festgehaltenen Wert weiter. **Auf der Statistik
gehört der Hinweis zum angewählten Zeitraum:** Wer den Mai ansieht, sieht den Mai-Abschluss samt
dessen Zahlen; ist der Monat noch offen, erscheint **gar kein** Hinweis. Bei Jahr/Gesamt
überschneiden sich mehrere Abschlüsse — dann bleibt es beim Satz „Abgerechnet bis …" mit dem
letzten davon. Bedient wird das auf der Seite **🧾 Abrechnung**, direkt unter dem Lohn-Export: Zielmonat wählen und
**„Abschließen bis einschließlich …"** — alle offenen Monate bis dahin werden der Reihe nach
festgeschrieben, damit man nach längerer Pause nicht Monat für Monat klicken muss. Ein dezenter
Hinweis nennt offene Monate; abgeschlossene Zeiträume stehen darunter mit **„Abweichungen prüfen"**.
Im **Zeitnachweis** zeigt ein gesperrter Eintrag statt der Knöpfe den Grund, und der Admin wird vorab
auf die Begründungspflicht hingewiesen. In der **📈 Statistik** sieht jeder den Stichtag, Mitarbeiter
zusätzlich ihre eigenen abgerechneten Zahlen. **Abschließen** dürfen Chef/Admin/Buchhalter, immer nur
den nächsten offenen Monat und nur **lückenlos**; offene Urlaubs-/Krankanträge im Zeitraum müssen vorher entschieden sein. Gesperrt sind **alle** Wege, die Zahlen rückwirkend verschieben — Zeiteinträge, Abwesenheiten, Soll-Stunden, Urlaubsanspruch, Ein-/Austrittsdaten, Start-Überstunden und das Wiederherstellen aus dem Papierkorb. **Gesperrt ist dabei genau das, was eine bezahlte Zahl bewegt, nicht der Vorgang an sich:** Gezählt werden nur laufende und genehmigte Abwesenheiten. Deshalb bleibt **Quittieren immer möglich** (Chef wie Mitarbeiter — es setzt nur ein Kennzeichen), und ein **offener Antrag lässt sich weiterhin ablehnen** (offen wie abgelehnt zählen beide nicht). Gesperrt bleiben **Genehmigen**, das **Ablehnen eines bereits gezählten Eintrags** und das **Annehmen eines Terminvorschlags**. Sonst hinge ein Vorgang, den der Abschluss übersehen hat, für immer im Posteingang und ließe sich von niemandem mehr wegräumen. **Der Ausweg:** Der **Admin** kommt weiterhin durch, aber nur mit **Pflichtbegründung**; der Eingriff steht im Audit-Log, der festgehaltene Wert bleibt stehen, und die Differenz wird als *„bezahlt X — heute berechnet Y"* ausgewiesen. **Und dann muss sie übernommen werden:** Ein Nachtrag im bezahlten Monat ist zwar sofort im Zeitnachweis und in der Monatsstatistik sichtbar, steckt aber in **keinem Überstundenstand** — genau der geht nächsten Monat ans Lohnbüro. Erst „Differenz übernehmen" schreibt die Stunden dem laufenden Zeitraum gut, womit sie in den nächsten Lohn-Export gehen; der abgeschlossene Monat bleibt als Beleg unverändert. Dabei ist ein **Kommentar Pflicht** — sonst stünden im Folgemonat Stunden, die niemand zuordnen kann. Gekennzeichnet wird an allen drei Stellen, an denen sie auftauchen: im Lohn-Export in **zwei eigenen Spalten** („Nachtrag Vormonat" und „Nachtrag Herkunft", z. B. *„April 2026: +4,00 h (Krankmeldung nachgereicht)"*) — bewusst **nicht** in den Ist-Stunden, denn gearbeitet wurden sie im Vormonat; beim Mitarbeiter in seiner Statistik mit Herkunftsmonat, Kommentar und dem, der übernommen hat; und im Audit-Log. Damit es niemand vergisst, **blockiert eine offene Differenz den nächsten Monatsabschluss** — wie ein unentschiedener Urlaubsantrag. Deshalb gibt es **zwei** Wege heraus: **übernehmen** (gutschreiben) oder **ablehnen** (bewusst *nicht* gutschreiben, etwa weil die Stunden bereits bar oder mit Freizeit abgegolten wurden). Beides verlangt eine Begründung und steht im Protokoll; abgelehnte Stunden erscheinen in **keinem** Lohn-Export, der Mitarbeiter sieht sie aber mit dem Grund — sonst verschwänden sie lautlos. Eine Sperre mit nur einem Ausgang wäre keine Entscheidung, sondern ein Zwang zur Buchung. Der Mitarbeiter sieht in seiner Statistik, dass sein Stand eine noch nicht übernommene Korrektur nicht enthält. Den **letzten** Abschluss kann der Admin mit Begründung wieder öffnen; dabei werden bereits übernommene Nachträge aus genau diesem Zeitraum **zurückgenommen** — sonst zählten dieselben Stunden doppelt, weil die Einträge des wieder offenen Monats erneut direkt mitrechnen. Mitarbeiter sehen den Stichtag und **ihre eigenen** abgerechneten Zahlen. Nicht abfangbar und deshalb bewusst offen: **Backup einspielen** — es vermerkt im Audit-Log, wenn abgerechnete Zeiträume betroffen sind. **Mitarbeiter endgültig löschen** ist für jeden **gesperrt**, der in einer abgeschlossenen Abrechnung, einem übernommenen Nachtrag oder einer Überstunden-Auszahlung steht — sonst käme die Abrechnung durcheinander; ausstellen genügt.

### Arbeit organisieren

**Abwesenheitskalender** *(Chef/Admin/Buchhalter)*: Der Reiter **Kalender** neben *Liste* und
*Urlaubsübersicht* zeigt, **wer wann fehlt** — eine Zeile je Mitarbeiter, eine Spalte je Tag,
umschaltbar zwischen **Monat** und **Jahr**.

*Was man sieht:* Zusammenhängende Zeiträume erscheinen als Balken in der Farbe ihrer Art (dieselben
Farben wie in Zeitnachweis und Planung); ein **noch nicht genehmigter** Antrag ist **schraffiert**.
Läuft ein Zeitraum über den Rand des Zeitfensters hinaus, ist die Schnittkante **gepunktet** — er
endet dort nicht, er geht weiter. **Feiertage** bekommen keine eigene Zeile, sondern färben die
ganze Spalte (sie gelten für alle), **heute** ist senkrecht markiert, und im Monat sind Wochenenden
hinterlegt. Mitarbeiter **ohne** Eintrag bleiben als leere Zeile stehen — sonst wüsste man nicht,
wer da ist.

*Wer eine Zeile bekommt:* **wer im dargestellten Zeitraum angestellt war**, nicht wer heute im Haus
ist. Wer Mitte März anfängt, erscheint ab März; wer Mitte Juni ausscheidet, im Juni noch und ab Juli
nicht mehr; wer wieder eingestellt wird, ab dann erneut. In der Jahresansicht steht jeder, der
irgendwann in diesem Jahr angestellt war.

*Bewegen:* Mit **‹ ›** blättert man Monate bzw. Jahre, **Heute** holt die Gegenwart zurück, und beim
Öffnen steht immer der laufende Monat bzw. das laufende Jahr — mit **heute im Bild**. Im Jahr führt
ein Klick auf einen **Monatsnamen** in genau diesen Monat. Der Name bleibt beim seitlichen Wischen
stehen; gewischt wird nur die Kalenderfläche, nie die Seite.

*Arbeiten statt nur schauen:* **Der Posteingang steht auch hier** — offene Urlaubsanträge genehmigen
oder ablehnen, Krankmeldungen quittieren, ohne in die Liste zu wechseln. Fährt man mit der Maus über
eine Anfrage, wird ihr Balken im Raster darunter hervorgehoben. Ein **Mouseover** (am Handy: langer
Druck) auf einen Balken nennt Name, Art, Zeitraum, Anzahl Tage und Kommentar. Ein **Klick** führt
dorthin, wo man etwas damit tun kann: Liegt der Eintrag im Posteingang, springt die Ansicht zu
dieser Anfrage und markiert sie; sonst geht es **in die Liste, genau zu diesem Eintrag** — zugeklappte
Abschnitte gehen dabei auf, und der Eintrag wird kurz grün umrandet (wie ein Termin, den man auf der
Willkommensseite antippt). **Neu eingetragen** wird weiterhin in der Liste.

*Live:* Genehmigt oder quittiert jemand anderes etwas, ändert sich die Ansicht sofort — in beide
Richtungen und über alle Chefs und Admins hinweg, ohne Neuladen. Der gezeigte Monat und die
Wischposition bleiben dabei stehen.

*Warum eine Matrix und kein Kalenderblatt:* An vollen Tagen sind hier acht von zwölf gleichzeitig
weg. Eine Tageszelle mit acht Namen endet bei „+5 weitere" — ausgerechnet die Tage, auf die es
ankommt, wären die unlesbaren. In der Matrix hat jeder seine eigene Zeile, und ein voller Tag ist
eine senkrechte Wand.

#### 📅 Planung

**Die Zeitleiste nutzt den vorhandenen Platz:** Ihre Höhe wird auf jedem Gerät gemessen — vom großen Monitor bis zum kleinen Handy reicht sie bis knapp an den unteren Rand, beim Drehen zieht sie nach. Am Rechner wird innerhalb der Leiste gescrollt, die Seite bleibt stehen. **Am Handy scrollt die Seite als Ganzes** — bleibt weniger als rund 440 px übrig, wäre der Kasten zu eng zum Wischen. Das Raster zeichnet dabei nur die gebrauchten Stunden, verankert an der Firmenvorgabe (*Arbeitsbeginn* − 1 Std bis regulärer Feierabend + 1 Std) und aufgezogen, wenn ein Termin früher beginnt oder später endet — dieselbe Regel wie im [Zeitnachweis](#-zeitnachweis).

Einsatz-/Schichtplanung: Termine mit Uhrzeit, Ort, Kunde, Projekt – einzeln oder als Gruppe, farblich markierbar. Mitarbeiter sehen ihre Einsätze. **Serientermine (Wiederholung):** ein Termin (auch mehrtägig) kann sich **wöchentlich**, **monatlich am Datum** (z. B. jeden 8.), **monatlich am n-ten Wochentag** (z. B. jeder 2. Mittwoch), **jährlich am Datum** oder **jährlich am n-ten Wochentag eines Monats** (z. B. 1. Montag im Februar) wiederholen. Das Muster wird aus dem Starttag abgeleitet; bei mehrtägigen Terminen wiederholt sich der **ganze Block** (Starttag + Folgetage). Ende **nie / nach N Terminen / bis Datum**; „nie" läuft rollierend ~24 Monate voraus (täglich nachgefüllt). Eine **Live-Vorschau** zeigt die nächsten Termine (mehrtägig als Bereich) und **warnt bei Überschneidung**; überlappende Termine erscheinen in der Ansicht **nebeneinander** (wie zwei gleichzeitige Termine). Serientermine tragen ein **🔁**; **Bearbeiten** und **Löschen** fragen den Umfang (**nur dieser / dieser + folgende / ganze Serie**); Feld-Änderungen (z. B. Mitarbeiter, Kunde) mit „dieser + folgende"/„ganze Serie" wirken über die **gesamte Herkunft** – also auch über eine umgetaktete Fortsetzung hinweg (durchgehend gleiche Zuweisung), zusätzlich **„Serie beenden"** (ab heute, Vergangenes bleibt). Setzt man die Wiederholung im Bearbeiten auf **„Keine"**, fragt die App **„ab diesem Termin beenden" (frühere bleiben)** oder **„nur diesen Termin behalten" (Serie auflösen, Rest löschen)**. Schrumpft eine Serie dadurch auf **ein** Vorkommen, wird daraus wieder eine **echte Einzelplanung** (kein 🔁 mehr). „Nur diesen behalten" erfasst dabei auch aus **Umtakten** hervorgegangene Folge-Serien derselben Herkunft (z. B. eine später monatliche Fortsetzung) – es bleibt wirklich nur der eine Termin. Rechte wie sonst: Selbstplaner nur eigene Serien. Über das **⋮-Menü** lassen sich pro Termin **Push-Erinnerungen** mit frei wählbarem Vorlauf setzen (siehe [Push-Benachrichtigungen](#-push-benachrichtigungen-web-push)).

#### 📁 Projekte und Aufträge

**Auftrags-Board** (für alle sichtbar): Mitarbeiter waagerecht, darunter ihre Aufträge als Kacheln – sortiert nach **Dringlichkeit** (🔴 dringend → 🟠 → 🟡 → 🟢, bei Gleichstand ältester oben). Aufträge ohne Zuweisung stehen in der Spalte **„Nicht zugewiesen"**, sodass sich jeder freie Arbeit ziehen kann. Ein Auftrag hat **Name, Kunde, Adresse, Kurzinfo, Dringlichkeit** und kann **mehreren Nutzern** zugedacht sein – **alle Rollen außer Admin** (auch Chef/Buchhalter, z. B. für Arbeiten im Haus). Der Auftrag erscheint unter jedem Zugewiesenen. Mitarbeiter haben immer eine Spalte; **Chef/Buchhalter erscheinen – wie in der Planung – erst als Spalte, sobald ihnen etwas zugewiesen ist.** Klick auf eine Kachel zeigt Details + Aktionen: **„In Planung übernehmen"** (Admin/Chef/Planungsberechtigte inkl. Selbstplaner) und **„Als Zeitnachweis übernehmen"** (alle) übertragen Projekt/Kunde/Adresse/Kurzinfo vorbefüllt ins jeweilige Formular; bei hinterlegter Adresse gibt es einen **Navigations-Button**. Anlegen über den großen **FAB „+"** mit vollem Formular; **Bearbeiten / Erledigt / Löschen** nur Chef/Admin. „Erledigt" nimmt den Auftrag vom Board (bleibt archiviert). **„Löschen" verschiebt in den Papierkorb** (Soft-Delete, inkl. Zuweisungen/Zwischenziele) – von dort können **Chef/Admin** ihn **wiederherstellen** oder **endgültig löschen** (mit Bestätigung); der Projektname wird **schon beim Löschen** (Papierkorb) in vorhandenen Planungen/Zeitnachweisen/Werkzeugen/Notizen als Freitext gesichert, bleibt also erhalten – nach Wiederherstellen hat der Live-Name wieder Vorrang. Die Projektauswahl im **Zeitnachweis-/Planungsformular** füllt Adresse/Kunde/Notiz automatisch. Chef/Admin können die **Dringlichkeit direkt über die Ampel** (Klick auf die Farbe) ändern und **erledigte Aufträge** über „Erledigte anzeigen" einsehen und **wieder öffnen**. Das Board **aktualisiert sich live** (SSE) über alle Geräte. **Zwischenziele & Fortschritt:** Chef/Admin legen im Bearbeiten-Formular **Zwischenziele** mit geschätzter **Dauer** an (z. B. „Hauptverteiler | 2 Tage"). Zugeteilte Nutzer (+ Chef/Admin) schalten je Ziel den Status **offen (rot) / in Arbeit (gelb) / erledigt (grün)**; daraus wird ein **nach Dauer gewichteter Fortschrittsbalken** („X % fertig · Y % in Arbeit · Z % offen") berechnet und – live für **jeden** sichtbar – angezeigt. Ohne Zwischenziele gibt es keinen Balken. Eine **Farb-Legende** im Board-Kopf erklärt die Dringlichkeits-, Fortschritts- und Termin-Farben (inkl. hellblauer „Luft bis Frist"). **Statistik-Reiter** (Admin/Chef/Buchhalter): auf der aufgeklappten Kachel zeigt „📊 Statistik" die **gebuchten Netto-Stunden je Nutzer** (alle Bucher außer Admin) + Anzahl Einträge + **Gesamtsumme** – gezählt werden Zeiteinträge mit dem Projekt (Dropdown) **oder** dem Projektnamen im Freitext, funktioniert also auch für Bestands-Aufträge und über ein zwischenzeitliches Löschen/Neu-Anlegen hinweg. Gerechnet wird **wie im Zeitnachweis**: Überschneiden sich Einträge derselben Person am selben Tag (zeitgleiche Aufträge, versehentliche Kopien), zählt die Zeit nur einmal — die Karte zeigt also dieselbe Zahl wie der Zeitnachweis mit diesem Projekt als Filter. Die **Anzahl** der Einträge und der CSV-Export führen weiter jeden Eintrag einzeln. Ein **CSV-Export** listet jeden Einzeleintrag (Benutzer, Datum, Uhrzeit von-bis, Pause, Netto) nach Datum sortiert samt Gesamtsumme. **Fällig bis:** optionales Termin-Datum je Auftrag → Kachel zeigt „noch X Arbeitstage" (bzw. „X Arbeitstage überfällig"). **Gerechnet wird in Arbeitstagen** – Samstag, Sonntag und die in der App gepflegten **Feiertage** zählen nicht (passend zu den Zwischenziel-Dauern, die ebenfalls Arbeitstage sind). Ohne Zwischenziele ist die Badge-Farbe rein kalendarisch (überfällig rot · ≤ 3 Arbeitstage orange · sonst neutral); mit Zwischenzielen färbt sie sich nach der **Zeit-Gesundheit**. Sind Zwischenziele gesetzt, erscheint im (weiter dreifarbigen) Fortschrittsbalken eine **Frist-Markierung**: liegt sie im offenen/in-Arbeit-Teil, reißt man die Frist (rot, „X AT über Frist"); ist Puffer da, wird der Arbeitsbalken kürzer und die restliche Zeit als **hellblaues „Luft"-Segment** bis zur Frist-Markierung gezeigt (grün, „X AT Luft"). Restaufwand = offene + in-Arbeit-Ziele in Arbeitstagen (erledigte zählen nicht); grün < 85 % der Restzeit · orange 85–99 % · rot ≥ 100 %. Alles rein visuell – **ändert die Kachel-Reihenfolge nicht** und aktualisiert sich **live** (SSE) über alle Geräte. Ungültige Datumsangaben (z. B. 30.02.) werden serverseitig abgewiesen. *(Erstellen/Ändern/Erledigen: Chef/Admin; Ziel-Status: Zugeteilte + Chef/Admin)*

**Drei Ansichten** (Knöpfe über dem Board): **Mitarbeiter** (die gewohnte Sicht – Spalte je Mitarbeiter plus „Nicht zugewiesen"), **Kategorien** (Spalte je Auftrags-Kategorie plus „Ohne Kategorie") und **Alle** (Mitarbeiter *und* Kategorien nebeneinander). Die zuletzt gewählte Ansicht bleibt beim Blättern erhalten – und wird **auf dem Gerät gemerkt**: nach dem Schließen und Wiederöffnen der App steht wieder derselbe Reiter an (bewusst geräte- und nicht kontobezogen, weil man am Rechner anders arbeitet als am Handy). Auch die **waagerechte Scroll-Stelle** bleibt: Wer weit rechts an einer Kategorie arbeitet, einen Auftrag bearbeitet und speichert oder abbricht, steht danach wieder genau dort. In **Alle** steht in „Nicht zugewiesen" nur, was **weder** Mitarbeiter **noch** Kategorie hat – ein Auftrag mit Kategorie taucht unter dieser auf. Dieselbe Kachel kann dadurch mehrfach erscheinen (einmal beim Mitarbeiter, einmal bei jeder Kategorie); jede Spalte ist so für sich vollständig. Die **Plaketten** unter dem Kundennamen zeigen dabei **alles, woran der Auftrag hängt, außer der Spalte, in der man gerade steht** – Mitarbeiter mit ihrem Farbpunkt, Kategorien grau. Ein Auftrag an Max und Anna in „PV" und „Zählerschrank" zeigt also unter *Max* die Plaketten *Anna · PV · Zählerschrank*, unter *PV* die Plaketten *Max · Anna · Zählerschrank* und so fort. So sieht man auf jeder Kachel auch, **mit wem** man sie teilt.

**Suche im Board:** Über der Legende steht ein Suchfeld. Jeder Buchstabe filtert sofort. Gesucht wird in **Name, Kunde, Adresse, Kurzinfo, Kategorien, zugeteilten Mitarbeitern und Zwischenzielen**; mehrere Wörter gelten zusammen und in beliebiger Reihenfolge („dach pv" findet „PV Anlage Dach"). Kacheln ohne Treffer verschwinden, die Zahl am Spaltenkopf zählt nur noch die Treffer, und **Spalten ganz ohne Treffer fallen weg** — am Handy wischt man sonst durch lauter leere Spalten. Der Zähler „2 von 30" zählt jeden Auftrag einmal, auch wenn er in mehreren Spalten steht. Findet sich nichts, sagt das Board es. Der Suchbegriff (und das Tippen darin) **übersteht Live-Aktualisierungen**; die Suche funktioniert auch bei „Erledigte anzeigen".

**Auftrags-Kategorien** (z. B. „Kleinarbeiten", „PV", „Zählerschrank"): **Chef/Admin** legen sie direkt im Board an (Knopf **„+ Kategorie"** in der Kategorie-Ansicht), benennen sie über **✎** im Spaltenkopf um oder löschen sie über **×**. **Löschen fragt einmal nach** und nennt dabei, wie viele Aufträge betroffen sind („An dieser Kategorie hängen noch 3 Aufträge. Die Aufträge selbst bleiben erhalten …"); die Aufträge bleiben unangetastet, nur die Zuordnung fällt weg. Nur wenn die Zahl auf dem Bildschirm veraltet war (jemand hat inzwischen zugeordnet), kommt eine zweite Frage mit der richtigen Zahl. Namen sind eindeutig: „PV" und „p.v." gelten als dasselbe und werden abgewiesen. Ein Auftrag kann **mehreren Kategorien** zugeordnet sein (Häkchen im Auftrags-Formular) und gleichzeitig mehreren Mitarbeitern – beides ist voneinander unabhängig. Kategorien ohne Auftrag bleiben sichtbar, damit niemand sie versehentlich ein zweites Mal anlegt. *(Auftrags-Kategorien haben nichts mit den **Produkt-Kategorien** im Lager zu tun – zwei getrennte Listen für zwei verschiedene Dinge.)*

**Wenn jemand die Firma verlässt:** Ausgestellte Mitarbeiter behalten ihre Aufträge – nichts fällt still auf „Nicht zugewiesen". Ihre Spalte bleibt stehen, solange ihr noch etwas zugewiesen ist, wird mit **„ausgeschieden"** gekennzeichnet und ans **Ende** sortiert; ist der letzte Auftrag umverteilt oder erledigt, verschwindet sie von allein. In der **Zuteilung** (neuer wie bestehender Auftrag) stehen nur **aktive** Mitarbeiter zur Auswahl – eine bestehende Zuweisung an einen Ausgeschiedenen bleibt sichtbar und erhalten, bis sie jemand bewusst entfernt.

**📝 Projektnotiz** — jeder Auftrag hat eine gemeinsame Notiz, anfangs leer. In der aufgeklappten Kachel steht sie als Vorschau (mit „bearbeitet … von …"); **„Öffnen und mitschreiben"** bzw. **„… mitlesen"** führt in denselben Live-Editor wie bei den [📝 Notizen](#-notizen) — gleichzeitig schreiben, Cursor, Checklisten, Schriftfarbe/-größe, Zeichenflächen, Drucken, Speichern als PDF/Word/ODT, „Stand als eigene Notiz" (die Kopie hängt am Projekt). **Lesen dürfen alle, schreiben dürfen Chef, Admin und die dem Auftrag Zugeteilten**; wird die Zuteilung oder eine Rolle geändert, gilt das sofort, auch für wen gerade drin ist. Auch erledigte Aufträge bleiben beschreibbar (Nachträge). Titel ist der Auftragsname, umbenennen zieht mit. An der Kachel zeigt **📝**, dass die Notiz Inhalt hat, und **✎ Name**, wer gerade drin ist. **Meldungen** (Push je Bearbeitungsrunde, Kategorie „Notizen") gehen **nur an die Zugeteilten**. **Gäste** von außerhalb (Bauherr, Architekt) laden **Chef und Admin** über „⋯ → Gäste verwalten" ein — wie bei den Notizen. Die Projektnotiz steht nicht im Menü Notizen; sie gehört zum Auftrag: gelöscht wandert sie mit in den Papierkorb, wiederhergestellt ist sie wieder da, endgültig gelöscht ist sie weg. Das kurze Feld **„Kurzinfo"** (früher „Notiz") bleibt daneben bestehen und wird beim Übernehmen in Planung und Zeitnachweis mitgenommen.

**⏱ Fortschritt direkt beim Zeit buchen** — wer im **Zeitnachweis-Formular** ein Projekt auswählt (neu, bearbeiten, aus Planung oder Board übernommen, fortsetzen), sieht unter den Eintragsfeldern den Bereich **„Projekt „…" — Fortschritt & Projektnotiz"**: die **Zwischenziele** mit Fortschrittsbalken und darunter die **Projektnotiz live** — derselbe Stand wie im Board, in beide Richtungen sofort. So hakt das Dach-Team „Dach" gleich beim Buchen ab und hinterlässt „Stringleitungen liegen im Dachboden"; wer danach die AC-Seite bucht, sieht beides im eigenen Formular. **Rechte wie im Projekt:** Zugeteilte, Chef und Admin ändern Ziele und schreiben mit; **nicht Zugeteilte lesen mit** (Ziele als Punkte, Notiz ohne Knopfleiste) — wer kurzfristig einspringt, weiß Bescheid. Gibt es die Notiz noch nicht, legt das Öffnen des Formulars sie **nicht** an: Wer schreiben darf, sieht ein leeres Feld „Hier tippen, um sie anzufangen“ — erst das Antippen legt sie an; wer nur liest, sieht „noch leer“, und sobald jemand anfängt, erscheint die Notiz von selbst. Änderungen im Bereich gelten **sofort**, unabhängig davon, ob der Eintrag gespeichert wird; sie gehören nicht zum Entwurf des Eintrags. Ändert jemand anderes einen Status, zieht der Bereich nach, ohne das Formular anzufassen. Wer das Formular offen hat, steht in der Notiz als „✎ Name". Beim Bearbeiten eines Eintrags, dessen Auftrag **erledigt** ist (oder im Papierkorb liegt), steht der Auftrag weiter im Projektfeld („… (erledigt)") — vorher sprang das Feld auf „Kein Projekt", und Speichern löschte still die Zuordnung.

#### 🔧 Werkzeugliste

Werkzeug-Inventar mit Ausleihe/Rückgabe: wer hat was wann entnommen, inkl. Historie und Übernahme.

#### 🛒 Bestellungen

Material-/Bestellanforderungen der Mitarbeiter; Chef sieht offene Bestellungen (Badge).

**„Bestellt" hat einen Rückweg.** Ein Tipp setzt die Position auf bestellt — ohne Rückfrage, damit
man zehn Positionen zügig abhaken kann. Die Meldung oben unter der Kopfleiste nennt Menge und Produkt
(*„50 Stk Wago 221-413 als bestellt markiert"*) und trägt 8 Sekunden lang den Knopf
**„Rückgängig"** — sie blockiert nichts, die nächste Position lässt sich sofort abhaken, und
„Rückgängig" gilt dann für diese. In den *letzten Bestellungen* trägt jede Position dauerhaft den Knopf
**„Doch nicht bestellt"**; sie wandert dann an ihre alte Stelle in der offenen Liste zurück.
Zurücknehmen darf, wer auch markieren darf (Recht „Bestellungen abschließen"). **Bestellte
Positionen lassen sich nicht mehr ändern** — auch nicht über die Schnittstelle —, damit in der Liste
immer steht, was tatsächlich bestellt wurde. Wer sich vertippt hat, nimmt erst zurück und ändert dann.

Zeigt eine Bestellung auf ein **Produkt aus dem Verzeichnis**, steht darunter der Knopf
**„📦 Großhändler"**: Er klappt Bestellnummer, Kommentar, Kundennummer und Ansprechpartner je
Händler auf, und der Link führt mit einem Klick zum Artikel im Webshop. Die **Domain steht sichtbar
daneben**, damit man vor dem Klick sieht, wohin es geht. Sichtbar ist der Ausklapper nur für die mit dem Recht
**„Bestellungen abschließen"** (Chef, Admin, Buchhalter per Rolle; sonst per Häkchen) — wer bloß
Material anfordert, braucht Kunden- und Bestellnummer des Händlers nicht, und das sind
Geschäftsdaten. Der Server verweigert sie ebenso, nicht nur die Anzeige. Wer zusätzlich
**Lagerdaten pflegen** darf, findet darin
**„✎ Großhändler-Infos bearbeiten"** und landet damit direkt bei diesem Produkt im Verzeichnis.
Eine **frei getippte** Bestellung hat kein Produkt und deshalb auch keinen Knopf — den Namen zu
erraten würde still die falsche Bestellnummer anhängen.

**Was gar nicht erst als Barcode gespeichert wird:** Codes über **200 Zeichen** (das ist keine
Artikelnummer, sondern ein QR mit Text oder einer langen Adresse — und er läge auf jedem Handy im
Offline-Spiegel) und Codes mit **Steuerzeichen** wie Zeilenumbruch oder Tabulator (Visitenkarten,
WLAN-Zugänge, Merkblatt-Texte). Beides wird abgewiesen und erklärt, nicht stillschweigend
abgeschnitten. Groß- und Kleinschreibung gelten dagegen als **verschiedene** Codes: Ein QR-Inhalt
ist eine Zeichenkette, und `id.abb/X` ist nicht `ID.ABB/x`.

**Sehr kurze Zahlen** (bis fünf Ziffern) werden abgewiesen und erklärt: Sie bezeichnen ein Fach,
eine Tour oder eine Lieferung und kleben auf vielen Etiketten – gespeichert zeigten verschiedene
Artikel auf denselben Eintrag.

**Lieferschein-Etiketten** tragen oft gar keinen Artikel-Barcode, sondern Etiketten-, Tour- und
Boxnummern. Eine rein numerische Angabe gilt deshalb nur dann als Artikelnummer, wenn sie die
GTIN-Prüfziffer erfüllt; sonst verliert sie den Vorrang. Der Hinweis sagt auch, wo stattdessen zu suchen ist: meist auf einer anderen Seite des Kartons, auf dem Etikett des Herstellers.

**Beim Anlegen wird nachgefragt, sobald der Code keine gültige GTIN ist** – abgewiesen wird er
nicht. Genannt werden die zwei Stellen, die regelmäßig in die Irre führen, weil dort etwas steht,
das sich mit jeder Lieferung ändert: Lieferschein-Etiketten (Etiketten-, Tour-, Boxnummer) und die
**Falz von Tuben bzw. der Boden von Flaschen** (Chargennummer, meist neben Füllmenge oder
Haltbarkeit). Eine Verbotsregel wäre hier falsch: „Buchstabe plus Ziffern" ist auch die Form
völlig normaler Artikelnummern – der Unterschied steckt nicht in der Zeichenkette, sondern in der
Stelle auf der Verpackung, und die sieht die App nicht.

**Chargen- und Werbecodes werden erklärt statt gespeichert.** Ein Data-Matrix wie
`*202511182 06/17/26` enthält Charge und Haltbarkeit – bei jeder Lieferung anders, als Barcode
gespeichert wäre jede neue Charge ein unbekanntes Produkt. Erkannt wird bewusst **nur ein Datum aus
drei durch Schrägstrich getrennten Zahlengruppen**; ein Bindestrich (`AEH-25-100`) oder ein
einzelner Schrägstrich (`LOT/2026`) bleibt unberührt.

**Wurde eine gültige Artikelnummer knapp zu selten gelesen, sagt die App es.** Gemessen an einem
WAGO-Etikett: eine EAN-13 mit gültiger Prüfziffer 2× (nötig: 3) und daneben ein Data-Matrix
`D23232512002001` 4× — die App nähme den Data-Matrix, also eine Serien- oder Chargennummer, die auf
der nächsten Packung anders lautet. Die Anlege-Maske nennt deshalb die knapp verfehlte Nummer und
rät, noch einmal ruhig draufzuhalten. **Die Schwelle wird dafür nicht gesenkt**: Im selben Lauf
erfüllte eine einmal gelesene Fehllesung (`043899941092`) ihre Prüfziffer einwandfrei – eine
Prüfziffer fängt zufällige Fehler ab, nicht die systematischen eines Decoders.

**Unter mehreren gelesenen Codes gewinnt die Artikelnummer.** Rangfolge: eine inhaltlich gültige
GTIN zuerst, dann ein 2D-Code (Fehlerkorrektur), dann Haus-/Bestellnummern, zuletzt Werbe- und
Chargencodes; innerhalb einer Stufe entscheidet, wie oft gelesen wurde. Eine **reine Zahl mit
weniger als acht Stellen** gilt dabei nicht als Artikelnummer – die kürzeste wäre eine EAN-8, und
die erfüllt eine Prüfziffer. Grund: Auf einer Etikette standen die
EAN (49 Lesungen) und ein Händler-QR (21) – die GTIN ist die Nummer, die *jeder* kennt, die Adresse
eines Händlers nicht.

**Gelesen wird nur, solange der Knopf gedrückt ist.** Unter dem Kamerabild sitzt „Zum Scannen
gedrückt halten": Erst beim Drücken beginnt das Entziffern, beim Loslassen hört es auf. Das hat
zwei Gründe – wer das Handy erst hochführt, liest sonst womöglich schon das Nachbaretikett, und
**jede Haltung ist genau eine Etikette**: Die Zählung beginnt bei jedem Druck von vorn, Codes
verschiedener Kartons können sich also nicht mehr vermischen. Der Rahmen leuchtet auf, solange
gelesen wird; per Tastatur geht es mit gehaltener Leertaste.

**Gelesen wird nur, was im grünen Rahmen liegt.** Der Rahmen war früher Dekoration – jetzt ist er
die Zusage: Das Bild wird auf ihn zugeschnitten, alles daneben ignoriert der Scanner. Vier
Eckwinkel, ein abgedunkeltes Umfeld und der Satz „Nur was im Rahmen liegt, wird gelesen" sagen
ohne Erklärung, wohin zu zielen ist. Anlass war ein QR-Code, der in zwei Läufen 16- bzw. 18-mal
gelesen wurde und zu keinem Produkt gehörte: Als 2D-Code hätte er jeden Strichcode geschlagen.

Kleben **mehrere Barcodes übereinander** (Großhändler-Etiketten tragen oft Artikelnummer,
Bestellnummer und Charge), wird die **Artikelnummer bevorzugt**: Ein Code mit gültiger
GTIN-Prüfziffer zählt doppelt. Die Zahl der Lesungen bleibt trotzdem ausschlaggebend, damit ein
schwach gelesener Code keinen deutlich sichereren verdrängt.

**Zusammengesetzte Codes** (Data-Matrix mit Artikelnummer, Charge und Menge) werden auf die reine
Artikelnummer zurückgeführt – aber nur, wenn deren Prüfziffer stimmt; ein Lageretikett mit Komma
bleibt unangetastet. **Werbe- und Info-QRs** (eine Herstelleradresse, ein Merkblatt-PDF) werden
nicht als Barcode übernommen, sondern erklärt: Sie kleben auf allen Produkten eines Herstellers,
zwei verschiedene Artikel zeigten sonst auf denselben Eintrag. Ein QR, dessen Adresse eine
**Artikelnummer** enthält (`id.abb/2CKA006800A3087`), gilt dagegen als vollwertiger Code.

**Der Katalog liegt gespiegelt auf dem Gerät.** Im Lager ist die Verbindung selten „da oder weg",
sondern zäh — das Handy hängt im WLAN, aber nichts kommt durch. Die App benutzt deshalb sofort die
Kopie im Gerätespeicher und holt die frische Fassung daneben; ist sie nach vier Sekunden nicht da,
wird mit der Kopie weitergearbeitet. **Suchen und Barcode-Nachschlagen gehen damit ohne
Verbindung**, und die Seite sagt es auch: „Katalog aus dem Gerätespeicher vom … – Absenden und
Anlegen nicht". Denn das stimmt: Eine Bestellung **absenden** und ein Produkt **anlegen** brauchen
den Server. Wer ohne Empfang einen unbekannten Code scannt, bekommt darum keine Anlegen-Maske
vorgesetzt, die beim Speichern scheitert, sondern eine Auskunft samt Code zum Notieren. Antwortet
der Server, gilt **immer seine Antwort** — er weiß zum Beispiel von gelöschten Produkten, die Kopie
nicht.

#### 📦 Produktverzeichnis (nur mit dem Recht „Lagerdaten pflegen")

**Reißt die Verbindung ab, sagt die App das auf Deutsch** – an *jeder* Stelle, nicht nur beim
Anlegen: „Keine Verbindung zum Server — es wurde nichts gespeichert. Sobald wieder Empfang da ist,
noch einmal versuchen." Das Eingetippte bleibt dabei stehen.

**Ohne Verbindung lässt sich nichts anlegen, und es wird auch nichts nachgeholt.** Es gibt keine
Warteschlange: Wer im Funkloch auf „Anlegen" tippt, bekommt eine deutliche Meldung, die Eingabe
bleibt im Formular stehen, und sobald wieder Empfang da ist, genügt ein zweiter Druck auf
„Anlegen". Wer schon vor dem Scannen ohne Verbindung ist, kommt gar nicht erst in die Maske –
die App sagt es vorher.

**Ein Scan fragt immer den Server** – wer im Lager einen Code einlernt, dessen Kollege kann ihn
**sofort** scannen, ohne irgendetwas zu aktualisieren. Die Gerätekopie ist nur der Rückfall ohne
Verbindung. Nach einem Funkloch oder aus dem Standby wird sie beim Wiederverbinden nachgezogen –
verpasste Signale sind sonst verloren.

**Live, aber ohne Datenverlust.** Ändert jemand das Verzeichnis, meldet der Server das sofort allen.
In den **Bestellungen** wird die Produktliste daraufhin still nachgezogen – wer gerade tippt,
findet das eben eingelernte Produkt beim nächsten Buchstaben, ohne dass ihm das Formular unter den
Fingern neu aufgebaut wird. In der **Pflege-Ansicht** wird dagegen bewusst *nicht* neu geladen,
sondern nur ein Hinweis eingeblendet („Ein Kollege hat das Verzeichnis geändert – Neu laden"):
Diese Seite besteht fast nur aus Eingabefeldern, und ein Neuaufbau vernichtete angefangene Arbeit
genau dann, wenn zwei Leute gleichzeitig aufräumen.

Eigener Menüpunkt, der nur erscheint, wenn man das Recht hat. Drei Reiter:

* **Produkte** — umbenennen, Kategorie und Einheit ändern, weitere **Barcodes** anlernen oder
  entfernen, Produkte **zusammenführen** und löschen — **jedes Löschen fragt vorher nach**, auch bei
  leeren Einträgen, und die Rückfrage nennt die Folge: Produkte und Großhändler landen im
  Papierkorb, **Kategorien nicht** (die Produkte bleiben, stehen danach aber ohne Kategorie da).
  Beim **letzten** Barcode fragt die App nach
  und sagt, was danach gilt: nicht mehr scannbar, über die Suche im Bestellformular aber weiterhin
  zu finden. Produkte ohne Code sind in der Liste als **„ohne Barcode — nur über die Suche"**
  gekennzeichnet. Ganz oben meldet die Ansicht **mögliche Doppel-Eintragungen** –
  Namen, die sich nur in Schreibweise, Leerzeichen oder Bindestrich unterscheiden („Kabelbinder
  200 mm" = „kabel-binder 200mm") – mit einem Knopf direkt zum Zusammenführen. Suche und
  Kategoriefilter arbeiten zusammen.
* **Großhändler** — Name, Homepage/Webshop, Kundennummer, Ansprechpartner mit Telefon und E-Mail,
  freie Notiz. Je **Produkt und Händler** kommen Bestellnummer, Link und Kommentar hinzu; sie
  stehen beim Produkt, nicht beim Händler. Zuordnen geht in **beide Richtungen**: beim Produkt der
  Händler – oder in der Händlerkarte über eine **Suche** das Produkt (schon Zugeordnetes wird dort
  nicht noch einmal angeboten). Was es noch gar nicht gibt, lässt sich gleich dort anlegen, und
  zwar **auch ohne Barcode**. Sortiert wird alphabetisch – es gibt bewusst keinen
  „Hauptlieferanten". Ein Händler mit hinterlegten Produkten wird nicht ohne Rückfrage gelöscht,
  und seine Einträge bleiben erhalten, damit sie beim Wiederherstellen zurückkommen.
* **Gelöscht** — der Zähler im Reiter nennt Produkte **und** Großhändler. Beides lässt sich
  zurückholen oder **endgültig löschen** (mit Rückfrage, die die Folge benennt: bei einem Produkt
  behalten geschriebene Bestellungen ihren Text und verlieren nur die Verknüpfung, die Barcodes
  werden wieder frei; bei einem Großhändler verschwinden auch seine Bestellnummern und Links).
  Endgültig löschen geht **nur aus dem Papierkorb** — ein lebender Eintrag lässt sich nicht in
  einem Schritt auslöschen. Jeder Vorgang steht im Protokoll. Gelöschte Produkte und Großhändler lassen sich zurückholen; beim Händler kommen die hinterlegten Bestellnummern mit. Gelöschtes lässt sich zurückholen. Wer einen Barcode eines gelöschten Produkts
  scannt, bekommt „gehörte zu …" statt „unbekannt". **Zusammengeführte** Produkte lassen sich
  dagegen nicht als eigene zurückholen – ihre Barcodes hängen am Nachfolger.

#### Von Hand anlegen und ausbessern

**Der gescannte Code lässt sich in der Anlege-Maske ändern.** Er steht dort in einem Eingabefeld,
nicht als starrer Text: Wer merkt, dass sich der Scanner verlesen hat, vergleicht mit der Zahl
unter dem Strichcode und bessert die Ziffer aus — abbrechen und neu scannen ist nicht nötig.
Gespeichert wird der korrigierte Wert, auch beim Anlernen an ein bestehendes Produkt.

**Die Prüfziffer wird dabei live nachgerechnet.** Verschwindet die Warnung beim Tippen, stimmt die
GTIN-Prüfziffer — beim Abtippen von dreizehn Ziffern ist das die beste Kontrolle, die ohne ein
zweites Paar Augen zu haben ist. Dieselbe Anzeige gibt es im Produktverzeichnis.

**Ein Katalog lässt sich auch komplett von Hand anlegen**, ganz ohne Scanner — im Produktverzeichnis
über **„+ Produkt anlegen"**: Name, Hersteller, Kategorie und Barcode eintippen. Fehlt die passende
Kategorie, legt die Auswahl **„＋ neue Kategorie anlegen …"** sie gleich mit an — ohne den Dialog zu
verlassen. Das entspricht dem
Weg im Supermarkt, wo Artikel im Büro angelegt werden und die Kasse nur noch nachschlägt.

#### Hersteller je Produkt

Jedes Produkt hat ein Feld **Hersteller**. Der Grund ist der Lageralltag: *Kabelbinder 200 mm* liegt
von zwei Herstellern im Regal, und das sind **zwei Artikel mit zwei EANs** – kein Doppel. Deshalb
darf derselbe Name mehrfach vorkommen, solange der Hersteller sich unterscheidet; die
**Doppel-Warnung** nimmt ihn in den Vergleich auf. Fehlt die Angabe bei einem der beiden, gilt das
sehr wohl als verdächtig – vermutlich wurde sie nur vergessen.

Das Feld ist **freiwillig** und ein Textfeld mit **Vorschlagsliste** aus den bereits benutzten
Namen. Wer etwas tippt, das einem vorhandenen Hersteller entspricht (Schreibweise, Leerzeichen,
Bindestrich), bekommt **dessen** Schreibweise gespeichert – so entstehen nicht „ABB", „abb" und
„A.B.B." nebeneinander. Neue Namen sind trotzdem jederzeit möglich, ohne vorher eine Liste zu
pflegen.

Der Hersteller steht **in der Produktliste, in der Bestell-Vorschlagsliste** (sonst wären zwei
gleichnamige Artikel dort nicht zu unterscheiden) und ist **selbst ein Suchbegriff** – im Lager
weiß man oft die Marke, nicht den genauen Artikelnamen. Beim **Zusammenführen** wandert er mit,
falls das Ziel keinen hat.

#### Produkte ohne Barcode

Beim **Scannen** entsteht ein Katalogeintrag nur mit Barcode und nur durch jemanden mit dem Recht
**„Artikel einlernen"**. Wer **„Lagerdaten pflegen"** darf, legt ein Produkt aber
auch **ohne** Code an, etwa beim Zuordnen zu einem Großhändler. Die Folge steht im Dialog: **nicht
scannbar, über die Suche im Bestellformular aber ganz normal bestellbar.**

Der Code kommt nach, wenn der Artikel im Lager auftaucht: Beim Scannen eines unbekannten Barcodes
schlägt die Anlege-Maske ähnliche Namen vor und kennzeichnet die codelosen als **„noch ohne
Barcode"** – ein Klick hängt den gescannten Code dort an. Das darf **jeder Mitarbeiter**, nicht nur
wer pflegen darf; sonst stünde er mit dem Karton in der Hand fest.

**Beim Zusammenführen** wandern Barcodes, Bestell-Verknüpfungen und Großhändler-Angaben mit. Haben
beide Produkte **denselben** Händler, wird die zweite Bestellnummer **an den Kommentar angehängt**
statt verworfen (`(aus „Kabelbinder 200": Best.-Nr. 88123)`) und steht so im Protokoll. Der
**Text** bereits geschriebener Bestellungen bleibt in jedem Fall unangetastet – er ist das, was ein
Mensch geschrieben hat.

**Links werden serverseitig geprüft:** nur `http://` und `https://`. Eine Adresse ohne Schema
(`shop.sonepar.de/123`) wird ergänzt; ein `javascript:`-Link wird abgewiesen, weil er beim Klick
Code im Anmelde-Kontext des Klickenden ausführen würde.

#### 📣 Meldungen

Probleme zu festen **Themen** melden: *Auto 2 → Ölwechsel*, *Papiermüll → voll*. Die Themen legen
**Chef und Admin** an (*Themen verwalten*: anlegen, umbenennen, mit ↑/↓ sortieren, löschen). Sie
stehen **nebeneinander** wie beim Auftrags-Board, die Meldungen darunter; am Handy wischt man
seitlich von Thema zu Thema.

- **Melden darf jeder** — über „+ Melden“ am Thema: Text und auf Wunsch **🔴 dringend**. Dringende
  stehen oben. Jede Karte zeigt **von wem, wann, was** und den **Stand** (*offen*, *in Arbeit · Name*,
  *erledigt · Name*).
- **Alle sehen alle offenen Meldungen** — so meldet niemand „Papiermüll voll“ doppelt, und jeder
  sieht, dass schon jemand dran ist.
- **Die eigene Meldung** lässt sich ändern oder **zurückziehen**, solange sie *offen* ist.
- **Chef und Admin** — und wer das Einzelrecht **„Meldungen bearbeiten“** hat (bei den
  Mitarbeitern, z. B. für einen Vorarbeiter) — ändern alle Meldungen, setzen sie auf **„in Arbeit“**
  oder **„erledigt“** (auch zurück: *wieder öffnen*) und schreiben eine **Rückmeldung**
  („Werkstatt am 05.10.“), die auf der Karte steht. Themen verwalten bleibt bei Chef und Admin.
- **Verlauf:** Jede Meldung trägt aufklappbar, wer sie gemeldet, geändert (mit dem vorherigen
  Text), auf welchen Stand gesetzt oder zurückgemeldet hat — und wann.
- **History:** Erledigte und zurückgezogene Meldungen stehen dort, **für immer**, mit Filter nach
  Thema und Suche (Text, Rückmeldung oder Name). **Wird ein Thema gelöscht**, das schon Meldungen
  hat, bleibt es mit ihnen in der History — auch mit noch offenen, die dort den Vermerk *Thema
  gelöscht* tragen und nur noch zu lesen sind. Ein Thema ohne Meldungen ist einfach weg.
- **Endgültig löschen** kann nur der **Admin** (zum Testen), mit Rückfrage; im Protokoll bleibt ein
  Vermerk mit dem Text.
- Alles aktualisiert sich **live** auf allen Geräten; jede Aktion steht im **Audit-Log**. Wird ein
  Konto endgültig gelöscht, **bleiben seine Meldungen** (als „Gelöschtes Konto“) — sie sind die
  Geschichte eines Autos oder einer Tonne.
- **Zähler (Coin) am Menüpunkt:** Wer bearbeiten darf, sieht jede neue oder geänderte Meldung seit
  dem letzten Besuch — auch was der zweite Chef getan hat, nie das Eigene. Alle anderen sehen, was
  ein anderer an **ihren eigenen** Meldungen getan hat (Stand, Rückmeldung). Beim **Betreten** der
  Seite ist genau das mit **„neu“** bzw. **„geändert“** markiert, für den ganzen Besuch; beim
  nächsten Betreten ist es gesehen.
- **Push:** eigene Kategorie **„Meldungen“** unter *Mein Konto* — bei jeder neuen oder geänderten
  Meldung an alle, die bearbeiten dürfen, und an den Melder (nie an den, der es getan hat). Antippen
  führt direkt zur Meldung und hebt sie ein paar Sekunden hervor; ist sie schon erledigt, in der
  History. Das Löschen eines Themas schickt bewusst **keine** Push (Aufräumen, keine Neuigkeit).
- **Geplante Zusammenfassung:** Kategorie **„Meldungen“** — wer bearbeitet, bekommt *„5 offene
  Meldungen (davon 2 neu)“*, alle anderen *„1 Neuigkeit zu deinen Meldungen“*.

**🔁 Regelmäßige Meldungen** (nur Chef und Admin, über **🔁** am Thema): Die App trägt eine Meldung zum
gewählten Termin **von selbst** ein — *„Auto 1 → alle 2 Jahre ab 01.03.2026 → TÜV“*. Eine Regel hat
**beliebig viele Auslöser**, jeder von einer der beiden Arten:

- **„alle N Tage / Wochen / Monate / Jahre ab Datum“** — ein Monatsende bleibt Monatsende (31.01. →
  28.02. → 31.03.), ein 29.02. wird im Folgejahr zum 28.02.;
- **„jeden 1. / 2. / 3. / 4. / letzten Wochentag, alle N Monate“** — für *1. und 3. Montag* also zwei
  Auslöser; mit „alle 12 Monate“ wird daraus *„jedes Jahr am 1. Montag im Februar“*.

Dazu **Vorlauf** (*„4 Wochen vorher“*, die Meldung nennt trotzdem den Fälligkeitstag), **Uhrzeit**
(Vorgabe 07:00), **Ende** (nie / nach N Mal / am Datum) und der **Takt**: *fest* (TÜV) oder *ab Erledigung
neu zählen* (Ölwechsel: 12 Monate nach dem letzten; nur mit genau einem „alle …“-Auslöser). Das Formular
zeigt beim Eintippen die nächsten fünf Fälligkeiten. Am Thema sehen **alle**, was demnächst kommt
(*„🔁 TÜV · 01.03.2028“*).

- Die Meldung kommt als **„🔁 automatisch“** mit *„fällig am …“* — Zähler, Push und Hervorheben wie
  jede andere, an alle, die bearbeiten dürfen.
- **Keine Doppelten:** Ist die letzte Meldung der Regel noch offen, wenn die nächste fällig wird, bekommt
  sie *„erneut fällig am …“*, leuchtet wieder auf und schickt eine Push.
- **Nach einem Ausfall** (Server aus, Neustart) kommt nur die **letzte** verpasste Fälligkeit, keine
  Flut; das Protokoll nennt die übersprungenen. **Vergangenes vor dem Anlegen** wird beim festen Takt
  nie nachgeholt; bei *ab Erledigung* ist eine zurückliegende Fälligkeit überfällig und kommt sofort.
- **Pausieren** hält die Regel an (beim Fortsetzen zählt es ab dem Tag des Fortsetzens), **Löschen**
  beendet sie — schon angelegte Meldungen bleiben. Wird das **Thema gelöscht**, enden seine Regeln.

**🔔 Erinnern** — wenn der Termin erst in vier Wochen ist: Wer Meldungen bearbeitet (Chef, Admin,
Einzelrecht), stellt sich im Detail einer Meldung unter **„Meine Erinnerungen“** eine oder mehrere
Erinnerungen mit **Datum und Uhrzeit** (vorbelegt: morgen zum Arbeitsbeginn; Schnellwahl *morgen / in 1 Woche
/ in 4 Wochen*) und auf Wunsch einem **Hinweis** (*„Werkstatt Müller, 9 Uhr“*).

- **Nur für dich:** Eine Erinnerung bekommt und sieht nur, wer sie gestellt hat — nicht der zweite Chef,
  nicht der Melder. Deshalb steht sie nicht im Verlauf der Meldung (den alle lesen), sondern nur im Protokoll.
- **Zur Zeit** kommt eine Push *„🔔 Erinnerung: Auto 2“* mit Hinweis und Meldungstext (Schalter
  **„Meldungen“**), der **Zähler** am Menü steigt, und die Karte trägt beim nächsten Betreten die Marke
  **„🔔 Erinnerung“**. An der Karte steht sonst die nächste: *„🔔 Di 27.10.2026, 07:00 +1“*.
- **Erledigt, zurückgezogen oder Thema gelöscht:** Die Erinnerungen **ruhen** (nichts wird gelöscht).
  Fällt ihre Zeit in diese Pause, **verfällt** sie (*„in der Pause verpasst“*) und kommt beim Wiederöffnen
  nicht nach; spätere sind nach dem Wiederöffnen wieder aktiv. **„Neues Datum“** macht eine verfallene oder
  schon gekommene Erinnerung wieder scharf.
- Wer das Recht verliert oder ausgestellt wird, bekommt keine mehr (*„verfallen — ohne Bearbeitungsrecht“*);
  löschen kann man die eigenen immer. Einmalig — Wiederkehrendes sind die regelmäßigen Meldungen. Höchstens
  20 je Person und Meldung. In der geplanten Zusammenfassung zählen Erinnerungen nicht mit (die Push kam schon).

### Zusammenarbeit

#### 📌 Schwarzes Brett

Aushänge/Ankündigungen fürs ganze Team, mit Benachrichtigungs-Badge. Ein **neuer** Aushang meldet sich bei allen außer dem Autor; beim **Bearbeiten** nur dann, wenn sich inhaltlich etwas geändert hat – wer einen Aushang nur aufmacht und speichert, löst weder Meldung noch Zähler aus. Aushänge lassen sich **bearbeiten und löschen** (Bleistift und ×, rechts neben dem Titel — Chef/Admin und wer das Einzelrecht hat). Wird ein Aushang auf der **Willkommensseite** eingeblendet, führt ein Antippen zum Schwarzen Brett und **direkt zu diesem Eintrag**, der dort kurz hervorgehoben wird; per Tastatur mit Enter oder Leertaste. In der Zeile **„mit …“** steht neben jedem Namen sein **Profilbild** — wer keines hinterlegt hat, bekommt seine Initialen in seiner Farbe. So sieht man auf einen Blick, mit wem man unterwegs ist. Dasselbe gilt für die **Termine** der eigenen Woche: Antippen führt in die **Tagesansicht der Planung** zum richtigen Tag, der angetippte Termin wird dort hervorgehoben. Die Knöpfe *Navigieren* und *Übernehmen* in der Karte behalten ihre eigene Wirkung.

#### 📝 Notizen

Persönliche und **geteilte** Notizen (Lese-/Schreibrechte pro Benutzer), die **mehrere gleichzeitig bearbeiten** können – wie in einem Etherpad:

- **Vorschau:** Eine Karte in der Übersicht antippen klappt die Notiz formatiert auf. Man ist dabei **nicht** „drin" – niemand sieht einen, und die eigenen Meldungen laufen weiter. An der Karte steht, wer gerade in der Notiz ist (**✎ Name**).
- **Öffnen** (✎ bzw. 👁 bei Leserecht) führt in die gemeinsame Bearbeitung: Alles, was jemand tippt, erscheint sofort bei allen. Oben steht, **wer gerade drin ist** – jede Person in eigener Farbe; ihr **Cursor** steht in dieser Farbe im Text, mit einem Namensfähnchen, das nach jeder Bewegung kurz erscheint (auch am Handy). Stehen mehrere an derselben Stelle, stapeln sich die Fähnchen; wen sie stören, der blendet sie mit dem Haken **„Namensschilder anzeigen“** aus (gemerkt je Gerät) – dann bleibt nur der farbige Strich. Knopfleiste: **fett, kursiv, unterstrichen, durchgestrichen, hochgestellt, tiefgestellt** (m², CO₂), **Schriftgröße** (Klein / Normal / Groß / Sehr groß), **Schriftfarbe** (Standard, Rot, Orange, Grün, Blau, Lila, Grau — feste Auswahl, alle auf Weiß gut lesbar), **Aufzählung, nummerierte Liste, Checkliste** (☐/☑ zum Abhaken). Farbe, Größe und Hoch-/Tiefstellung gehen mit in Vorschau, Druck, PDF, Word und ODT; abgehakte Punkte bleiben grau. Beim Einfügen aus Webseiten oder Word fallen fremde Farben und Größen weg (der Text bleibt). Rückgängig nimmt nur die **eigenen** Änderungen zurück.
- **Zeichnen:** Vorn in der Knopfleiste schaltet **Text / Zeichnen** um. Im Zeichenmodus ist das Schreibfeld gesperrt (am Handy springt keine Tastatur auf); was geschrieben ist, bleibt stehen. Gezeichnet wird auf **Zeichenflächen zwischen den Zeilen** – mit Finger, Stift oder Maus. Beim ersten Umschalten entsteht von selbst eine Fläche unter der Zeile, in der der Cursor stand; **„＋ Fläche"** setzt weitere dorthin (bis zu 200 je Notiz). Im Zeichenmodus wählt ein **Tippen auf den Text** die Stelle für die nächste Fläche – ohne Umschalten und ohne Tastatur; ein blinkender grüner Strich zeigt sie (Wischen zum Scrollen setzt nichts). Werkzeuge: **Stift** (frei), **Linie, Pfeil, Kasten, Kreis**, **Radierer** (nimmt ganze Striche weg, auch beim Darüberwischen) und **Hand** (Seite scrollen, ohne zu malen); **Farbe** (Schwarz + die sechs Schriftfarben) und **Dicke** (dünn/mittel/dick) über den Farbpunkt, gemerkt je Gerät. **Rückgängig/Wiederholen** (auch Strg+Z / Strg+Y, Esc zurück zum Text) nimmt nur die **eigenen** Zeichenschritte zurück. An jeder Fläche: **Größe** ziehen (Ecke unten rechts – höher beliebig, breiter höchstens bis zum Zeilenende des eigenen Geräts), **Einrücken** (⇔ oben links nach rechts ziehen), **Löschen** (🗑, mit Rückfrage, wenn etwas darauf ist; Rückgängig holt sie zurück). Alles kommt live bei den anderen an. Ist eine Fläche breiter als der Bildschirm (am Rechner angelegt, am Handy geöffnet), wird sie samt Einzug verkleinert gezeigt – gezeichnet wird in festen Einheiten, darum sieht sie überall gleich aus. Vorschau, Druck, PDF (als Vektorgrafik), Word und ODT (als Bild) zeigen die Zeichnungen im selben Verhältnis zum Text; leere Flächen fallen dort weg. In Suche, Push-Text und MCP steht an ihrer Stelle „[Zeichnung]". Eine kopierte Fläche wird beim Einfügen nicht mitgenommen. Mit Leserecht sieht man die Zeichnungen live, aber ohne Leiste und Griffe; Gäste mit Schreibrecht können mitzeichnen.
- **Kein Speichern:** Alles geht sofort an den Server (Anzeige oben rechts: „✓ Gespeichert"). **„← Fertig"** – oder jeder andere Seitenwechsel – beendet die Sitzung und führt an dieselbe Stelle der Übersicht zurück.
- **Leserecht:** keine Knopfleiste, nicht tippbar, aber live mitlesen. Wird eine Freigabe entzogen oder die Notiz gelöscht, ist man sofort draußen; Schreiben ↔ Lesen gilt sofort.
- **Löschen** kann nur die Eigentümerin. Es steht im **Audit-Log** (*Notiz gelöscht*) — mit Titel und mit wie vielen sie geteilt war, **ohne** den Inhalt.
- **Funkloch:** Änderungen bleiben auf dem Gerät („Keine Verbindung – wird nachgereicht") und werden nachgereicht, sobald wieder Empfang da ist – auch erst beim nächsten Öffnen. **Im Hintergrund** (Handy weggesteckt) meldet die App einen nach einer Minute aus der Notiz ab und beim Zurückkommen von selbst wieder an.
- **Neue Notiz:** „+" → Titel (und Projekt) → die Notiz öffnet sich zum Schreiben.
- **Drucken und Speichern als** (Knopf **„⋯"** neben „← Fertig", auch mit Leserecht): **Drucken** bringt nur die Notiz aufs Papier – Titel, darunter klein „Stand: TT.MM.JJJJ, HH:MM", dann der Inhalt; kein Menü, keine fremden Cursor, auch das eben Getippte. Öffnet der Browser kein Druckfenster, sagt die App es und bietet „Als PDF speichern" an. **Als PDF / Word (.docx) / OpenDocument (.odt) speichern** lädt eine Datei mit demselben Kopf herunter, Name z. B. „Übergabe – Stand 2026-09-27 14-32.pdf"; Formatierung, Listen und Checklisten (☐/☑) bleiben erhalten. Im PDF ist die Schrift eingebettet; Emojis kennt sie nicht, sie erscheinen dort als „□" (in Word/ODT bleiben sie). Im Funkloch gibt es keine Datei ohne die letzten Änderungen, sondern eine Meldung mit „Nochmal versuchen". **„Stand als eigene Notiz"** legt eine Kopie an, die dem gehört, der klickt (Titel „… (Stand TT.MM.JJJJ, HH:MM)", Projekt übernommen, **ohne** Freigaben), und öffnet sie zum Schreiben – auch mit bloßem Leserecht; das Original bleibt unberührt.
- Eingefügter Text (Word, Webseite, WhatsApp) behält nur die erlaubte Formatierung; Links, Bilder und Farben fallen weg.
- **Marken in der Übersicht** (wie bei den Meldungen): **„neu"** = dir seit deinem letzten Besuch neu freigegeben, **„bearbeitet"** = seitdem von jemand anderem geändert — auch von einem **Gast**; ändert ein Gast deine eigene Notiz, siehst auch du „bearbeitet". Eigene Änderungen markieren nichts, „neu" geht vor „bearbeitet", eine gekommene Erinnerung geht beiden vor. Hervorhebung und Marke bleiben **für den ganzen Besuch** stehen, auch wenn sich die Liste bei Live-Änderungen still auffrischt; erst beim nächsten Betreten gilt alles als gesehen.
- **🔔 Erinnern** (im Editor unter **„⋯ → 🔔 Erinnern"**, oder in der Übersicht mit der **🔔 an der Karte** — dort ohne die Notiz zu öffnen; wartet eine Erinnerung, ist die Glocke blau umrandet) — damit eine Notiz „bis Freitag erledigt" nicht in Vergessenheit gerät: eine oder mehrere Erinnerungen mit **Datum und Uhrzeit** (vorbelegt: morgen zum Arbeitsbeginn; Schnellwahl *morgen / in 1 Woche / in 4 Wochen*) und auf Wunsch einem **Hinweis**. Sie sind **persönlich** — jeder stellt sich seine eigenen und sieht nur diese; stellen darf **jeder, der die Notiz sehen kann** (auch mit Leserecht, bei einer Projektnotiz alle Leser). Unter dem Titel steht dann *„🔔 Deine Erinnerung: Mo 27.10.2026, 07:00"* (antippen → ändern, löschen, weitere), an der Karte in der Übersicht *„🔔 Mo 27.10.2026, 07:00 +1"*. **Zur Zeit** kommt eine Push *„🔔 Erinnerung: Titel"* mit dem Hinweis (Schalter **„Notizen"**), der Zähler am Menü steigt, und Antippen führt in die Notizen zur Notiz: hervorgehoben und mit der Marke **„🔔 Erinnerung"**, die für den ganzen Besuch stehen bleibt. Bei einer **Projektnotiz** führt sie zum Auftrag (sie steht nicht in der Übersicht). Kann man die Notiz zu der Zeit nicht sehen (Freigabe entzogen, Projekt im Papierkorb), **verfällt** die Erinnerung; wird die Notiz gelöscht, gehen ihre Erinnerungen mit. Nur für die ganze Notiz, nicht für einzelne Checklisten-Punkte; Gäste haben den Punkt nicht. Im Protokoll steht nur der Titel, nie der Inhalt.
- **Gäste von außerhalb** (🔗 an der eigenen Notiz, oder im Editor unter „⋯ → Gäste verwalten"): Die Eigentümerin lädt Leute **ohne Konto** ein – je Gast **Name** (erscheint überall als „Name (Gast)"), **Lesen oder Schreiben**, **Passwort** (mind. 8 Zeichen, „Vorschlagen" erzeugt eins) und freiwillig **„Gültig bis"**. Jeder Gast bekommt einen **eigenen Link** (`/gast#…`); Link und Passwort werden nach dem Einladen **einmal** angezeigt – mit dem Hinweis, sie auf getrennten Wegen zu schicken. Später lässt sich der Link erneut kopieren, das Passwort nur **neu setzen**. Der Gast gibt auf einer eigenen, schlanken Seite (ohne App) das Passwort ein und schreibt bzw. liest dann live mit – mit Cursor, Namensschildern, Drucken und „Speichern als" (keine Kopie, kein Titel, kein Projekt). Er sieht von Mitarbeitern **nur den Vornamen**. Das Gerät merkt sich den Zugang **7 Tage**. Sofort wirksam: **Lesen ↔ Schreiben**, **neues Passwort** (nur dieser Gast fliegt raus und muss das neue eingeben), **Entfernen**, Ablaufdatum, Löschen der Notiz, Ausstellen der Eigentümerin. **5 falsche Passwörter** sperren den Zugang für 15 Minuten; die Eigentümerin bekommt eine Push-Meldung. Änderungen eines Gasts zählen für die Mitarbeiter wie jede andere Änderung („Bearbeitet … von Herr Maier (Gast)", Zähler, Push je Bearbeitungsrunde). „Weitergeben" und „Stand als eigene Notiz" nehmen **keine** Gäste mit. **Einstellungen → „Gäste in Notizen erlauben"** (Chef/Admin, Standard: an): Ausschalten wirft alle Gäste sofort hinaus; die eingerichteten Zugänge bleiben gespeichert und gelten wieder, wenn es wieder eingeschaltet wird. Alles steht im Audit-Log (Anlegen, Ändern, neues Passwort, Entfernen, Anmeldungen, Fehlversuche, Sperre).

Empfänger können eine geteilte Notiz per **„Freigabe verlassen"** selbst aus ihrer Liste entfernen; beim Eigentümer verschwindet der Haken, er kann sie durch erneutes Anhaken wieder freigeben. **„Weitergeben"** legt beim Empfänger eine **Kopie** an (das Original bleibt). Filterbar nach **eigenen / freigegebenen** Notizen (sowie gezielt **nach jedem einzelnen Freigeber**), Projekt und Suchtext.

**Meldungen:** Eine Push-Meldung **je Bearbeitungsrunde**, nicht je Tastendruck („Notiz bearbeitet – Max Mustermann hat ‚Übergabe' bearbeitet"). Eine Runde endet, wenn der Bearbeiter die Notiz verlässt oder 2 Minuten nichts ändert. Gemeldet wird an Eigentümer und Mitleser, die **gerade nicht in der Notiz sind** – wer drin ist, hat es live gesehen –, nur bei einer echten Änderung (auch Umbenennen), nie an den Bearbeiter selbst, und nur mit eingeschaltetem Kategorie-Schalter „Notizen". **Zähler:** Nur hineinschauen löst nichts aus. Was man live in einer offenen Notiz gesehen hat, zählt danach nicht als neu. **Neue Freigabe:** Push-Meldung „Notiz geteilt", Zähler und Hervorhebung in der Liste – nur beim neu Hinzugekommenen; wer schon Zugriff hatte, bekommt nichts, auch nicht, wenn sich nur sein Recht (Lesen ↔ Schreiben) ändert.

*Technik:* Yjs (gemeinsames Dokument, das ohne Sperre zusammenführt) und Quill (Schreibfeld), mitgeliefert als `public/vendor/kollab.min.js` (siehe `public/vendor/HERKUNFT.md`), erst beim Öffnen geladen. Ein Ereignisstrom je geöffneter Notiz (SSE, 60-Sekunden-Ticket), Änderungen und Cursor als kurze Anfragen; der Server prüft bei **jeder** Änderung das Schreibrecht und den Inhalt (nur erlaubte Formatierung), speichert nach 1,5 s Ruhe und vor jedem Neustart. Beim ersten Start nach dem Update werden bestehende Notizen einmal umgestellt – Text und Zeitstempel bleiben unverändert. Ein noch nicht aktualisierter Programmstand wird beim Speichern mit dem Hinweis „bitte neu laden" abgewiesen, statt die Formatierung der anderen zu überschreiben. PDF, Word und ODT baut der Server (`notiz-export.js`, PDF mit pdfkit und der Schrift aus dem Paket `dejavu-fonts-ttf`, Word/ODT ohne weitere Bibliothek als ZIP) aus dem Stand von eben – auch aus noch nicht gespeicherten Änderungen im geöffneten Raum; gedruckt wird im Browser (`@media print`). Zeichenflächen: `public/js/zeichnung.js` (Aufbau, Prüfung, SVG – gemeinsam für Browser und Server) und `public/js/notiz-zeichnen.js` (Block im Schreibfeld, Werkzeuge); im Dokument steht im Text nur `{ zeichnung: '<id>' }`, der Inhalt in der Karte `zeichnungen` (Größe, Einzug, Striche); `body_delta` trägt ihn mit (Vorschau, Kopie). Der Server prüft jede Fläche und jeden Strich und begrenzt die ganze Notiz auf 2 MB (darüber: „zu groß“; Radieren gibt Platz frei). Gäste: Tabelle `note_gaeste` (Passwort nur als Hash, `pw_stand` entwertet alte Anmeldungen), eigenes Gast-Token, das keinen Mitarbeiter-Weg öffnet (auch nicht den Live-Draht der App), Wege unter `/api/gast`, Seite `public/gast.html` + `js/gast.js` mit derselben Live-Sitzung (`notiz-sitzung.js`); siehe `notiz-gaeste.js`.

#### 🤝 Kollegen

Ein Verzeichnis des Teams. Im Seitenmenü klappt **„🤝 Kollegen"** auf: zuerst **„Alle Kollegen"** (Übersicht mit
Karten), darunter jeder Kollege mit Bild. Drin stehen alle **aktiven** Konten — Mitarbeiter, Chef, Buchhaltung —,
**nicht** das Admin-Konto (meist ein technisches Konto) und nicht man selbst. Ausgestellte verschwinden sofort.

Die Seite eines Kollegen zeigt **Name, Bild und Rolle** und darüber hinaus nur, was er **selbst freigegeben** hat
(Mein Konto → *Für die Kollegen*): Geburtstag (auf Wunsch mit Alter), Telefon (antippen ruft an), E-Mail und seine
„Infos für die Kollegen". Dazu das **Werkzeug, das er gerade ausgeliehen hat** (mit Baustelle) — das zeigt die
Werkzeugliste ohnehin allen. Mit freigegebenem Telefon oder E-Mail gibt es **„📇 Ins Telefonbuch übernehmen"**: eine
Kontaktkarte (vCard) mit Name, Firma, Foto und den freigegebenen Angaben. Den Geburtstag enthält sie nur mit
freigegebenem Alter — eine vCard kennt keinen Geburtstag ohne Jahr, und das Jahr verriete das Alter.

**„Neu im Team"** steht in den ersten 4 Wochen nach dem **ersten** Eintritt an Menü, Karte und Seite. Wer wieder
eingestellt wird, ist nicht neu. Und beim Einführen der App, wenn alle Konten auf einmal angelegt werden, ist
niemand „neu": Die Marke gibt es erst für Eintritte ab 4 Wochen nach dem ersten Konto.

Bewusst **nicht** zu sehen: Abwesenheiten (Krankheit sind Gesundheitsdaten), Arbeitszeiten, Überstunden,
Urlaubskonto, Personalnummer, Eintrittsdatum. Was nicht freigegeben ist, **verlässt den Server nicht** — es steht
in keiner Antwort, auch nicht in der Kontaktkarte (`routes/kollegen.js`, Tests `kollegen.js` und `kollegen-ui.js`).

#### 🗂️ Dokumente

Dateiablage mit Ordnern/Unterordnern. Upload (PDF, MS-Office `docx/xlsx/pptx`, OpenDocument `odt/ods/odp`, Bilder PNG/JPG, `txt/csv/md`; max. Dateigröße standardmäßig 5 MB, vom Admin einstellbar, Magic-Byte-Prüfung gegen umbenannte `.exe`), Verschieben, Umbenennen, rekursives Löschen. Konfigurierbares Gesamt-Speicherlimit **und** Pro-Datei-Limit. Mitarbeiter laden nur herunter – außer sie bekommen das Upload-Recht.

> **Die Ablage ist für alle da.** Jeder angemeldete Mitarbeiter sieht **jeden** Ordner und kann
> **jede** Datei herunterladen — Rechte je Ordner gibt es nicht. Gedacht ist sie für das, was alle
> lesen sollen: Betriebsanweisungen, Formulare, Preislisten, Pläne. **Nicht** hinein gehören
> Lohnunterlagen, Verträge, Krankmeldungen oder andere Personalunterlagen. Die App sagt es auch
> selbst: In jedem Ordner steht „Diese Ablage sehen alle Mitarbeiter." — und wer Dateien ablegen
> darf, liest dazu „Bitte keine Lohnunterlagen, Verträge oder Krankmeldungen ablegen."

### Verwaltung

#### 👥 Mitarbeiter

Benutzerverwaltung (anlegen/bearbeiten/Rolle setzen), **Soll-Stunden pro Woche** (mit Historie), Start-Überstunden, Passwort zurücksetzen, Einzelrechte vergeben – darunter **Bestellungen abschließen**: Damit darf auch ein Mitarbeiter (z. B. Vorarbeiter oder Urlaubsvertretung) offene Bestellungen auf *Bestellt* setzen (und das mit *Doch nicht bestellt* zurücknehmen) und fremde Einträge korrigieren, was sonst Chef, Admin und Buchhalter vorbehalten ist. Bestellte Einträge löschen bleibt beim Admin. **Zähler und Push-Meldung folgen dem Recht** – sonst hätte man den Knopf, erführe aber nie, dass etwas zu bestellen ist. Das gilt **ausnahmslos für jeden, der bestellen darf**, den Buchhalter eingeschlossen: Wer den Knopf hat, bekommt auch den Zähler im Menü und die Push-Meldung. Wird das Recht entzogen (auch durch einen Rollenwechsel), schaltet der Server den Push-Schalter für Bestellungen ab und streicht die Kategorie aus geplanten Zusammenfassungen; bleibt dort keine Kategorie übrig, wird die Zusammenfassung gelöscht und der Vorgang protokolliert. **Lagerdaten pflegen**: Damit darf auch ein Mitarbeiter das Produktverzeichnis aufräumen – umbenennen, Kategorie wechseln, Barcodes umhängen oder entfernen, doppelte Einträge zusammenführen und löschen. Sonst können das nur Chef und Admin; der **Buchhalter hat es anders als beim Bestellen *nicht* per Rolle** – mit dem Lager hat er nichts zu tun, wer ihn trotzdem braucht, bekommt das Häkchen wie jeder andere. **Artikel einlernen**: eigenes, kleineres Recht für den Moment am Regal – einen unbekannten Barcode ins Verzeichnis aufnehmen. Auch hier hat der Buchhalter es *nicht* per Rolle. Wer „Lagerdaten pflegen" hat, hat es automatisch mit; das Häkchen bleibt dann leer. Ohne das Recht endet ein unbekannter Scan mit einer Auskunft statt einer Eingabemaske – **bestellen** geht unverändert als freier Text weiter. (Bis 13.09.2026 durfte *jeder* anlegen, mit der Begründung, wer im Lager nichts eintragen kann, umgehe die App. Die Abwägung ist zugunsten der Datenhygiene umgedreht worden.) **Arbeitsbeginn** je Mitarbeiter (optional, leer = Firmenwert aus den Einstellungen) — nur für Ausnahmen, die früher oder später anfangen. **Geburtsdatum** (optional): daraus entscheidet die App, ob das Arbeitszeitgesetz oder das Jugendarbeitsschutzgesetz gilt — für die Pausen-Vorbelegung **und** für die gesetzlichen Warnungen (Tages- und Wochengrenze, Ruhezeit). Gerechnet wird das Alter **am Tag des Eintrags**, nicht am heutigen. **Leer heißt „unter 18"**, nicht „unbekannt, also Erwachsener"; ein Hinweis am Feld sagt das. Zukünftige und unmögliche Daten werden abgewiesen, jede Änderung steht im Protokoll. Bei allen Stunden-/Tage-Feldern sind „**,**" und „**.**" als Dezimaltrenner erlaubt (z. B. `7,5`); eine unlesbare Eingabe wird **gemeldet** statt still als 0 gespeichert. **Passwort-Anforderungen** (beim Anlegen & Zurücksetzen, serverseitig erzwungen): mind. 8 Zeichen, je 1× Groß-/Kleinbuchstabe, Ziffer und Sonderzeichen, und ≠ Benutzername – die Bedingungen werden beim Tippen **live** angezeigt (grüner Haken/rotes ✗, Feld färbt sich rot/grün). Bestehende Passwörter bleiben von den Anforderungen unberührt. **Das Zurücksetzen selbst beendet alle Anmeldungen des Kontos** (auf jedem Gerät, samt gemerkter Zwei-Faktor-Geräte) — siehe *Mein Konto → Passwort ändern*. **Urlaubsanspruch (versioniert):** je Mitarbeiter lassen sich – analog zu den Soll-Stunden – **mehrere Anspruchszeilen** „X Tage, **gültig ab** Datum" per „+" anlegen und rückwirkend ändern/löschen (z. B. Start-Anspruch bei Eintritt, Erhöhung im 2. Jahr). **Ohne Eintrag zählt 0** (kein Default), und solange keine Zeile existiert, bleibt überall die **alte Ansicht** (nur genommene Tage) – die Resturlaub-Anzeigen erscheinen erst mit hinterlegtem Anspruch. Jede Zeile trägt ihre **eigene Verfall-Regel** – Resturlaub verfällt **nie / zum Jahreswechsel / an einem Datum im Folgejahr** –, sodass sich der Modus über die Zeit **umstellen lässt, ohne die Vergangenheit zu verändern** (ein Moduswechsel wirkt nur ab dem jeweiligen „gültig ab" vorwärts). Der Anspruch ist **jahresbezogen**: pro Jahr gilt die Zeile mit dem **jüngsten „gültig ab" bis Jahresende** (mehrere Zeilen im selben Jahr → die späteste gewinnt); die Rechnung beginnt am **frühesten** „gültig ab"-Jahr, nicht bei der Mitarbeiter-Anlage. Ein Feld **„Start-Resturlaub (Übertrag)"** trägt den Stand **vor** Einführung der App als einmaligen Übertrag ins erste erfasste Jahr (analog Start-Überstunden) – so lassen sich Bestands-Mitarbeiter ohne Nachtragen aller Vorjahre übernehmen. Eine Stand-Anzeige mit Jahr-Auswahl zeigt sofort genommen/geplant/verbleibend. **Ausstellen statt Löschen:** ausgeschiedene Mitarbeiter werden mit Austrittsdatum ausgestellt, ihre Zeiten/Abwesenheiten/Planungen bleiben aber vollständig erhalten und für ihren Anstellungszeitraum in Statistik und PDF berücksichtigt. Wiedereinstellen ist jederzeit möglich (auch mehrfach) – die Lücke zählt 0 Soll-Stunden.

**Überstunden auszahlen:** Beim Ausscheiden – oder wenn am Jahresende schlicht zu viel aufgelaufen ist – gibt es drei Wege: **abfeiern, stehen lassen, auszahlen**. Für den dritten steht bei jedem Mitarbeiter ein Knopf **„Überstunden auszahlen"**; der Ausstellen-Dialog nennt den Stand und fragt ausdrücklich danach. Der Chef trägt Stunden und Stichtag ein, **entscheiden tut der Mitarbeiter selbst** auf *Mein Konto* (Zähler am Menüpunkt, live). Bis er zustimmt, bewegt sich **keine Zahl** – die Anfrage wird nur als offen ausgewiesen, damit niemand dieselben Stunden zweimal verplant. Ablehnen geht mit Begründung, zurückziehen kann der Chef, solange nichts entschieden ist. **Auch Chef und Admin können nicht für ihn zustimmen:** Der Verzicht auf Stunden ist seine Entscheidung, keine Verwaltungshandlung. Liegt die Zustimmung unterschrieben vor, trägt der Chef sie als solche ein – dieser Weg ist dann **überall gekennzeichnet** („per Unterschrift"), im Protokoll wie in der Anzeige.

Ein Stichtag in einem **bereits abgeschlossenen Monat** wird auf den ersten noch offenen Tag **gezogen**, nicht rückwirkend verbucht (der gewünschte Tag steht im Protokoll) – ein Abschluss, der sich nachträglich bewegt, wäre das Gegenteil von revisionssicher. Mehr Stunden als vorhanden werden **gewarnt, aber zugelassen**: Ein Minus kann gewollt sein. Das **Ausstellen wird nie blockiert** – Überstunden mitnehmen ist ein normaler Ausgang; eine beim Vollzug noch offene Anfrage wird automatisch zurückgezogen (protokolliert), damit sie nicht ewig hängt, denn zustimmen kann nur der Betroffene selbst.

**Der Chef erfährt, was daraus wurde:** Am Menüpunkt *Mitarbeiter* steht ein **Zähler**, sobald ein Mitarbeiter entschieden hat — ohne ihn hätte niemand einen Anlass, dort überhaupt nachzusehen. In der Liste erscheint die Meldung „Auszahlung abgelehnt" bzw. „bestätigt" (mit der Begründung als Kurzinfo); sie verschwindet, **sobald der Chef die Liste einmal geöffnet hat**. Ein noch **offener** Hinweis bleibt dagegen stehen, solange er gilt — das ist ein Zustand, keine Meldung. Nachlesbar bleibt alles im aufklappbaren **Verlauf** unter der Liste: Stunden, Stichtag, Stand, wer angelegt und wer entschieden hat, samt Begründung. Jede Aktion steht zusätzlich im **Protokoll** (angelegt, bestätigt, abgelehnt, zurückgezogen, per Unterschrift, beim Ausstellen zurückgezogen).

Ausgewiesen wird die Auszahlung im **Lohn-Export in eigenen Spalten** („Auszahlung Stunden", „Auszahlung Beleg") – bewusst **nicht** in den Nachtrags-Spalten, die etwas anderes bedeuten: Ein Nachtrag heißt „hier fehlten Stunden", eine Auszahlung heißt „diese Stunden sind mit Geld abgegolten". In der Statistik erscheint „davon ausgezahlt", damit ein gesunkener Stand erklärbar bleibt, und auf *Mein Konto* steht der Verlauf. **Kein Geldbetrag und kein Stundensatz:** Die App liefert Stunden, das Lohnbüro rechnet.

**Liegt der letzte Arbeitstag noch in der Zukunft, wird der Austritt *vorgemerkt*:** Das Datum steht sofort fest und begrenzt die Soll-Stunden, der **Zugang bleibt aber bis einschließlich diesem Tag bestehen** — der Mitarbeiter kann bis zuletzt seine Stunden buchen. In der Nacht danach schließt die App das Konto von selbst und löscht erst dann Zwei-Faktor und Push-Abos. In der Mitarbeiterliste steht bis dahin *„scheidet aus zum …“*, und die Vormerkung lässt sich mit einem Klick wieder aufheben. Ein Austrittsdatum von **heute oder früher** wirkt wie bisher **sofort** — auch das Ausstellen ohne Datumsangabe, und eine laufende Sitzung fliegt dann sofort heraus. *Der Mitarbeiter sieht eine Vormerkung nicht:* Weder in der App noch in „Meine Daten“ erscheint ein noch nicht erreichtes Austrittsdatum — er soll nicht aus der Software von seiner Kündigung erfahren. Die formale **Datenauskunft** enthält den Zeitraum dagegen vollständig; dort etwas wegzulassen wäre das Verstecken von Daten.

*Warum das wichtig ist:* Vorher wurde das Konto **immer sofort** geschlossen. Wer am 5. den 30. als letzten Arbeitstag eintrug, sperrte den Mitarbeiter 25 Tage zu früh aus — während sein **Soll weiterlief**. Bei 18 Arbeitstagen sind das rund 144 Stunden Soll ohne Ist, die still vom Überstundenstand abgehen. **Beim Ausstellen werden zwei Dinge entfernt:** die Push-Abos der Geräte und die **Zwei-Faktor-Anmeldung** samt gemerkter Geräte. Letzteres, weil der Authenticator auf dem privaten Handy das Ausstellen sonst überlebt – käme der Account je versehentlich zurück, wäre das alte Handy sofort wieder ein gültiger zweiter Faktor, teils wochenlang ohne Code-Abfrage. Bei einer Wiedereinstellung wird er neu eingerichtet, wie beim Handywechsel. **Alles andere bleibt stehen** – Profilbild, Einzelrechte, Soll-Stunden, Start-Überstunden, Urlaubsanspruch, Personalnummer, Arbeitsbeginn, Geburtsdatum –, damit nach der Wiedereinstellung wirklich alles ist wie zuvor. *(Chef/Admin)*

#### ⚙️ Einstellungen

**Zwei-Faktor-Anmeldung je Rolle** *(Chef/Admin; die Zeile für Administratoren nur Admin)*: Für jede
der vier Rollen lässt sich einstellen, wie oft ein Code aus der Authenticator-App verlangt wird —
*aus · bei jeder Anmeldung · einmal pro Gerät · täglich · wöchentlich · monatlich*. Vorgabe ist
**aus**; nach einem Update ändert sich also für niemanden etwas, bis jemand bewusst umstellt.

Beim Scharfschalten fragt die App nach und nennt die betroffenen Rollen — denn ab diesem Moment
landet **jeder** in dieser Rolle, der noch keinen Authenticator hat, beim nächsten Aufruf auf
[👤 Mein Konto](#-mein-konto) und kommt vorher nicht weiter, auch mitten in der Arbeit.
Die Pflicht für **Administratoren** kann nur ein Administrator ändern — sonst könnte ein Chef
ausgerechnet die Absicherung des stärksten Kontos abschalten.

Zur Häufigkeit: Der Code wird beim **Anmelden** abgefragt, und eine Anmeldung bleibt bestehen, solange man die App benutzt. Damit die gewählte Stufe trotzdem gilt, **begrenzt sie die Anmeldung**: bei „bei jeder Anmeldung" und „täglich" nach spätestens einem Tag, bei „wöchentlich" nach 7, bei „monatlich" nach 30 Tagen — dann meldet man sich neu an und gibt den Code ein. „Einmal pro Gerät" begrenzt nichts. Stellt der Chef eine Rolle strenger, gilt das sofort, nicht erst nach Ablauf der laufenden Anmeldung.

**Gäste in Notizen** *(Chef/Admin)*: Schalter „Gäste in Notizen erlauben" (Vorgabe: an). Aus = alle Gäste fliegen sofort aus ihren Notizen, niemand kann sich als Gast anmelden oder neue einladen; vorher fragt die App nach. Die eingerichteten Zugänge bleiben gespeichert und gelten wieder, sobald der Schalter wieder an ist. Wie Gäste funktionieren: [📝 Notizen](#-notizen).

**Arbeitszeiten** (Arbeitsbeginn, Arbeitszeit pro Tag, Pause pro Tag — Vorgabe 07:00 / 8 h / 30 min): dienen als **Vorbelegung** für die Planung (von/bis/Pause) und für den ersten Zeiteintrag eines Tages. Eine Vorschauzeile zeigt beim Tippen, was die drei Werte zusammen ergeben. **Erfasste Zeiten und Soll-Stunden bleiben davon unberührt.** White-Label-Branding (Logo + App-Icon; **max. Bild-Dateigröße admin-einstellbar, Default 5 MB**), **Impressum & Datenschutz** (konfigurierbare Rechtstexte, erscheinen als Links auf Login-Seite + Menü), Dokumenten-Speicherlimit (Gesamt + pro Datei), Datenbank-Backup/Restore. *(Chef/Admin; Größenlimits nur Admin)*

#### 📜 Audit-Log

Revisionssicheres Protokoll: An-/Abmeldungen (Login erfolgreich/fehlgeschlagen, manuelle Abmeldung, Sitzungs-Timeout), Benutzeränderungen, Einstellungs-/Branding-Änderungen, Backups, **Gäste in Notizen** (eingeladen, geändert, neues Passwort, entfernt, Anmeldung mit Passwort, falsche Passwörter, Sperre — jeweils mit Gastname und Notiz), **gelöschte Aushänge und Bestellungen** (per Knopf ebenso wie das automatische Aufräumen abgelaufener Aushänge und erledigter Bestellungen, dann als „System"), **aufgeräumte Datenreste** u. a. Benutzeranlage mit allen Parametern, Änderungen feldgenau als „alt → neu" (Passwörter nie). Mit Filter (Aktion/Zeitraum), seitenweisem Nachladen und CSV-Export fürs Archiv. *(Admin)*

**CSV-Dateien und Formeln:** Tabellenprogramme werten eine Zelle als Formel aus, wenn sie mit `=`,
`+`, `-` oder `@` beginnt — auch in einer CSV-Datei. Alle drei CSV-Exporte (Audit-Log,
Projekt-Einträge, Lohn-Export) stellen solchen Zellen deshalb ein **Hochkomma** voran (`'=1+1`); die
Tabelle zeigt sie dann als Text. Das trifft nur Freitext — einen Namen, der mit „+49 …" beginnt, oder
den Benutzernamen einer Fehlanmeldung, den jemand ohne Konto eintippen kann. **Zahlen bleiben
Zahlen**, auch negative (Saldo „-3,5"). Überlange Benutzernamen kürzt das Protokoll auf 100 Zeichen
und vermerkt die ursprüngliche Länge.

#### 🗑️ Papierkorb

Gelöschte Einträge und Abwesenheiten bleiben mit Begründung erhalten (GoBD). **Gelöschte Zeit­einträge** können wiederhergestellt werden – jeder sieht/stellt wieder her, was er selbst gelöscht hat; Chef/Admin alles. **Gelöschte Abwesenheiten** werden für Chef/Mitarbeiter/Buchhalter **nicht** wiederhergestellt (das brächte sie als bereits genehmigt zurück und könnte mit zwischenzeitlicher Planung kollidieren) – stattdessen „**Neu beantragen**": ein frischer Antrag mit den alten Daten, der wieder durch die Genehmigung läuft. Nur der **Admin** kann eine Abwesenheit echt **wiederherstellen** (Ausnahme für versehentliche Löschungen). Im Unterreiter **Mitarbeiter** liegen ausgestellte Mitarbeiter zum Wiedereinstellen (**Chef/Admin** – Mitarbeiter haben darauf keinen Zugriff); **endgültiges Löschen** ist dort nur als **Admin** möglich, nur für zuvor ausgestellte Mitarbeiter und gedacht für **Testkonten** (der Chef kann nur ausstellen, dabei geht nichts verloren). Dann geht wirklich, was nur dieser Person gehört: Zeiteinträge (auch im Papierkorb) samt Verlauf, Abwesenheiten, eigene Notizen, Planungen, in denen nur sie eingeteilt ist, Werkzeug-Ausleihen, das Konto mit allen Einstellungen und Profilbild. **Es bleibt**, was andere betrifft: Planungen mit anderen (sie wird ausgetragen), Planungen, die sie für andere angelegt hat, Bestellungen und Aushänge (die löschen sich nach ihrer Frist selbst) — dort steht dann „Gelöschtes Konto". Der Dialog zählt vorher auf, was verschwindet und was bleibt; bestätigt wird durch **Eintippen des Namens**. **Gesperrt** ist es für jeden, der schon in einer abgeschlossenen Abrechnung steht. Im Unterreiter **Projekte** liegen gelöschte Aufträge (inkl. Zuweisungen/Zwischenziele); **Chef/Admin** können sie **wiederherstellen** oder **endgültig löschen** (mit Bestätigung).

---

## Was überall gilt

**Zeitzone:** Die App rechnet in **deutscher Ortszeit** (`Europe/Berlin`, mit Sommer-/Winterzeit). Der Server setzt `TZ` beim Start selbst, sofern nichts vorgegeben ist — die Anzeige stimmt damit unabhängig davon, wie der Wirt konfiguriert ist. Rein technische Zeitstempel in der Datenbank (Änderungszeiten für die „neu"-Erkennung) laufen wie in SQLite üblich in UTC; sie werden nur untereinander verglichen und tauchen nirgends in der Anzeige auf.


Echtzeit-Updates über alle Geräte (Server-Sent Events), **Push-Benachrichtigungen
aufs Handy auch bei geschlossener App** (Web Push, optional je Gerät aktivierbar), **Navigations-Button mit
freier Wahl der Karten-App/des -Dienstes** (Auswahl-Dialog statt fester Google-Bindung – Android zeigt die
Geräte-Auswahl der installierten Apps, iOS/Desktop eine kuratierte Liste; Wahl merkbar), rollenbasierte
Sichtbarkeit, mobil-optimiert/installierbar (PWA), Brute-Force-Schutz am Login, durchgehend
parametrisierte SQL-Abfragen und HTML-Escaping (XSS-Schutz).

**Meldungen sind deutsch und verständlich.** Auch wenn etwas schiefgeht, steht dort kein englischer
Rohtext und kein Pfad vom Server („EACCES … /home/…"), sondern was los ist — z. B. *„Hochladen
fehlgeschlagen: kein Speicherplatz mehr frei."* oder *„Die persönliche Notiz ist zu lang (höchstens
2000 Zeichen)."* Die Einzelheiten stehen für den Betreiber im Server-Protokoll.

## 📱 Für die Baustelle gedacht

Die App wird überwiegend mit dem Handy in der Hand bedient – teils in der Sonne, teils mit Handschuhen.
Darauf ist sie ausgelegt:

* **Entwürfe gehen nicht verloren.** Kommt mitten im Ausfüllen ein Anruf, geht die App in den Hintergrund –
  bei knappem Speicher **beendet das Betriebssystem sie**, ohne Rückfrage. Deshalb sichert die App den
  Formularinhalt in genau dem Moment, in dem sie in den Hintergrund geht (und nebenbei beim Tippen).
  Beim nächsten Öffnen desselben Formulars erscheint oben eine Leiste **„Nicht gespeicherter Entwurf von
  14:32 gefunden – Wiederherstellen / Verwerfen"**. Nichts wird heimlich eingesetzt. Gilt für **alle**
  Formulare (Zeiteintrag, Planung, Aushang, Notiz, Bestellung, Auftrag, Abwesenheit) – bei der Planung
  inklusive der Mehrtages-Auswahl. Entwürfe verfallen nach 24 Stunden, verschwinden nach dem Speichern
  und werden beim **bewussten Abmelden** gelöscht (geteilte Geräte). Läuft dagegen nur die Anmeldung ab, bleiben sie erhalten und werden nach der Neuanmeldung angeboten — meldet sich auf dem Gerät stattdessen jemand anderes an, werden sie gelöscht. Wer ein Formular versehentlich verlässt, sieht
  kurz **„Entwurf gesichert"** statt eines blockierenden Dialogs.
* **Details ohne Umweg ansehen:** Einen Eintrag im Zeitnachweis oder einen Termin in der Planung
  **gedrückt halten** zeigt Kunde, Ort, Beschreibung und Pause als Sprechblase – am Rechner erscheinen
  dieselben Angaben beim Drüberfahren mit der Maus. Kurz antippen öffnet wie gewohnt. Die Sprechblase
  bleibt am Handy stehen, **bis man irgendwo hintippt oder scrollt** – kein Zeitlimit beim Lesen. Das
  gilt auch für die Erklärung am **„!"** eines Eintrags (zu lange gearbeitet, Pause oder Ruhezeit zu
  kurz); am Rechner bleibt diese Erklärung offen, solange die Maus auf dem Zeichen **oder auf der
  Sprechblase** ist.
* **Meldungen lassen sich lesen:** Sie erscheinen **oben unter der Kopfleiste**, wo sie keine Knöpfe
  am unteren Rand verdecken. Wie lange eine Meldung steht, richtet sich nach ihrer Länge – Fehler
  mindestens 6, höchstens 15 Sekunden. **Antippen** schließt sie sofort.
* **Nichts Eingetipptes geht durch einen Fehltipp verloren:** Ein Tipp neben ein Fenster schließt es
  nur, solange darin noch nichts eingegeben wurde. Sonst bleibt es offen – verworfen wird mit
  „Abbrechen".
* **Suche in jeder langen Liste:** Werkzeuge, Mitarbeiter, Dokumente, Bestellungen und beide
  Papierkorb-Ansichten haben ein Suchfeld – **immer sichtbar**, direkt über der Liste. Gesucht wird über
  alle sichtbaren Angaben (beim Werkzeug also auch danach, **wer** es hat und **wo** es ist), mehrere
  Wörter werden UND-verknüpft, Groß-/Kleinschreibung ist egal. Gefiltert wird im Gerät – kein Nachladen,
  kein Warten. Der Zähler zeigt „3 von 34"; der Suchbegriff **überlebt Live-Aktualisierungen** durch
  Kollegen. Besonders im Papierkorb hilft das, weil der wegen der Revisionssicherheit dauerhaft wächst.
* **Projekt-Auswahl mit Suche:** Überall, wo man ein Projekt auswählt – Zeitnachweis- und
  Planungsformular, Filter der Zeitnachweis-Liste, Abrechnung/PDF, Notizen (Filter, neue Notiz,
  offene Notiz) und Werkzeug-Entnahme –, ist das Dropdown eine **Zeile zum Tippen**: Antippen öffnet die
  Liste, jeder Buchstabe filtert weiter (auch nach **Kunde** und **Adresse**; der Kunde steht klein
  daneben). Wählen per Tipp/Klick oder mit ↑ ↓ und Enter, Esc schließt, **×** setzt auf „Kein Projekt"
  zurück. Wer tippt und dann wegklickt, **behält die bisherige Wahl** – es geht nichts versehentlich
  verloren. Die Liste ist nie höher als der freie Platz darunter und scrollt in sich. **Am Handy**
  rollt die Zeile beim Antippen direkt unter die Kopfleiste, damit die Liste über der
  Bildschirmtastatur Platz hat (dafür hängt kurz unsichtbarer Platz unten an der Seite). Wo es ein Freitext-Feld daneben gibt, steht unten **„„…" als Freitext übernehmen"**: das
  trägt den getippten Text ins Freitext-Feld ein. Technisch bleibt das alte Dropdown unsichtbar als
  Wertquelle stehen; alles, was daran hängt (Kunde/Adresse übernehmen, Freitext sperren, Entwurf),
  läuft unverändert.
* **Kein Funkloch ohne Ausweg:** Scheitert das Laden einer Seite (Baustelle ohne Empfang, Server startet
  gerade neu), steht dort **„Konnte nicht geladen werden"** mit dem Grund und einem Knopf
  **„Erneut versuchen"** – kein ewig drehender Kreisel und keine leere Liste, die so aussieht, als gäbe
  es nichts. Menü und Adresszeile bleiben bedienbar. Wer bei langsamem Netz schon zur nächsten Seite
  weitertippt, bleibt auch dort: Die verspätete Antwort der vorigen Seite wird verworfen, statt die neue
  zu überschreiben. Dasselbe gilt fürs **Speichern und gleich weiter**: Wer nach „Umbenennen", „Hinzufügen"
  oder „Wiederherstellen" schon die nächste Seite öffnet, bevor die Antwort da ist, bleibt dort — gespeichert
  wird trotzdem, nur die alte Seite zeichnet sich nicht mehr darüber. Mit Absicht anders: Die **Bestellungen** erscheinen auch ohne Netz, mit dem Katalog
  aus dem Gerätespeicher.
* **Zurück schließt den Dialog:** Ist ein Fenster offen (Bestätigen, Begründung, Abwesenheitsantrag …),
  schließt die Zurück-Taste bzw. die Wischgeste am Handy **das Fenster** — die Seite darunter bleibt. Was
  in einem Formular schon getippt war, wird dabei als Entwurf gesichert und beim nächsten Öffnen angeboten;
  **„Abbrechen" verwirft** ihn dagegen. Entwürfe liegen nur im Gerät, gelten 24 Stunden und werden beim
  Speichern, beim Abmelden und beim nächsten App-Start nach Ablauf gelöscht.
* **Uhrzeit per Uhr, Datum per Kalender:** Antippen eines Uhrzeit-, Datums- oder Monatsfelds öffnet
  Uhr bzw. Kalender – auch in neueren Chrome-Versionen auf Android, die das von sich aus nicht mehr
  tun (dort markiert Antippen sonst nur Stunde, Tag oder Monat zum Eintippen). Das Symbol rechts im
  Feld funktioniert ebenfalls. Auf dem iPhone und am Rechner bleibt alles, wie der Browser es macht.
* **Downloads klappen auch auf dem iPhone:** PDF, CSV, Sicherung und Dokumente werden über einen
  gemeinsamen Weg heruntergeladen, der Safari genug Zeit lässt. Meldet der Server beim Sichern einen
  Fehler, wird er angezeigt – statt eine Fehlermeldung als „Sicherung" zu speichern.
* **Zoom ist nicht gesperrt** – Aufziehen mit zwei Fingern funktioniert überall.
* **Große Trefferflächen:** Auf Touchgeräten haben kleine Symbol- und Textknöpfe eine unsichtbar
  vergrößerte Fläche, ohne dass sich das Aussehen ändert. Mit Maus bleibt alles wie gewohnt.
* **Mit Tastatur und Screenreader bedienbar:** Dialoge sind als solche gekennzeichnet und tragen ihren
  Titel als Beschriftung; der Fokus **springt hinein und bleibt darin** (kein blindes Tippen in die Seite
  dahinter), **Escape** schließt, und danach kehrt der Fokus **zum auslösenden Knopf** zurück. Während ein
  Dialog offen ist, wird der Hintergrund für Screenreader ausgeblendet. Rückmeldungen („gespeichert",
  Fehlermeldungen) werden als Statusbereich **vorgelesen** statt nur eingeblendet. Kopfleiste, Navigation
  und Hauptbereich sind als Bereiche benannt, der aktive Menüpunkt als *aktuelle Seite*; Symbol-Knöpfe
  (‹ › ✎ ✕ ⋮) haben einen lesbaren Namen.
* **Lesbare Nebentexte:** Graue Zusatzangaben erfüllen den WCAG-AA-Kontrast (4,5:1) – auch auf den
  hellgrauen Flächen und den eingefärbten Karten, nicht nur auf Weiß.

**Die Zähler holen sich den Stand nach jeder Verbindungslücke selbst.** Sie leben von der
Live-Verbindung (SSE), die ein Handy kappt, sobald der Bildschirm ausgeht oder der Browser in den
Hintergrund rutscht. Deshalb wird der echte Stand **nach jedem Verbindungsaufbau** und **bei jeder
Rückkehr zum Tab** nachgeholt.

## 🔔 Push-Benachrichtigungen (Web Push)

Zusätzlich zu den Live-Zählern (die nur bei geöffneter App hochzählen) kann jeder Nutzer über den
Menüpunkt **„👤 Mein Konto"** echte Geräte-Benachrichtigungen aktivieren – sie kommen auch
an, wenn die App geschlossen ist. Gemeldet wird genau das, was auch den jeweiligen Zähler erhöhen würde,
**außer für den Auslöser selbst**:

| Ereignis | Benachrichtigt wird |
|---|---|
| Neue Bestellung | Chef + Admin |
| Neuer Aushang bzw. **inhaltlich geänderter** Aushang | alle außer dem Autor |
| Notiz geteilt/angeboten | die **neu** hinzugekommenen Empfänger (wer schon Zugriff hatte, bekommt nichts) |
| Geteilte Notiz **inhaltlich geändert** (einmal je Bearbeitungsrunde) — auch durch einen **Gast** („Herr Maier (Gast) hat … bearbeitet") | Eigentümer + Mitleser, die gerade nicht in der Notiz sind, außer dem Bearbeiter |
| [Projektnotiz](#-projekte-und-aufträge) **inhaltlich geändert** (einmal je Bearbeitungsrunde) | die dem Auftrag Zugeteilten, die gerade nicht in der Notiz sind, außer dem Bearbeiter |
| **🔔 Erinnerung** zu einer [Notiz](#-notizen) (zur eingestellten Zeit) | nur wer sie sich gestellt hat — sofern er die Notiz dann noch sehen kann |
| Gastzugang **gesperrt** (5 falsche Passwörter) | die Eigentümerin der Notiz |
| Neuer Abwesenheitsantrag bzw. Krank-/Schule-/Innung-Meldung | alle Manager (Chef/Admin/Buchhalter) |
| Urlaub genehmigt/abgelehnt bzw. Abwesenheit vom Chef bearbeitet | der betroffene Mitarbeiter |
| Neue oder geänderte [Meldung](#-meldungen) (auch Stand, Rückmeldung, zurückgezogen) | alle, die Meldungen bearbeiten dürfen, und der Melder — außer dem, der es getan hat |
| **🔔 Erinnerung** zu einer [Meldung](#-meldungen) (zur eingestellten Zeit, nicht solange sie erledigt ist) | nur wer sie sich gestellt hat |
| **🔔 Erinnerung** zu einem [Termin](#-planung) (siehe *Planungs-Erinnerungen* unten) | nur wer sie sich gestellt hat (Mitarbeiter an eigenen Terminen, Chef/Admin auch an fremden) |

Pro Nutzer lassen sich die Kategorien (Abwesenheiten / Schwarzes Brett / Notizen / **Planung** / **Meldungen**,
für Chef/Admin zusätzlich Bestellungen) einzeln ein- und ausschalten (wird sofort gespeichert).

**Meldung antippen:** Man landet genau bei dem, worum es geht, und es ist kurz **hervorgehoben**: die Notiz
(auch nach einer Änderung durch einen Gast), die Projektkachel (aufgeklappt, bei einer Projektnotiz), der
Aushang, die Bestellung, der Abwesenheitsantrag, die Meldung (eine erledigte in der History), bei einer Planungs-Erinnerung die **Tagesansicht am Tag des
Termins** mit dem Termin. Bei einer Erinnerung zu einer Notiz oder Meldung trägt sie zusätzlich die Marke
**„🔔 Erinnerung"**. Das gilt auch, wenn die App gerade zu war (sie öffnet sich direkt dort) oder man
abgemeldet war (nach der Anmeldung geht es dorthin statt zur Willkommensseite). Ist neben der App eine
**Gästeseite** offen, bleibt die unberührt. Zusammenfassung und Testmeldung holen nur die App nach vorn.

**Planungs-Erinnerungen:** Ist der Kategorie-Schalter **„Planung"** an, erscheint in der Tagesansicht im
**⋮-Menü** eines Termins der Punkt **„🔔 Benachrichtigung"** – auch für Mitarbeiter **ohne** Planungsrecht (die
bekommen dadurch überhaupt erst das Menü, mit nur diesem einen Punkt), aber nur an **eigenen** Terminen;
Chef/Admin an **allen** (um sich an Termine der Mitarbeiter erinnern zu lassen). Im Dialog lassen sich
**mehrere** Erinnerungen je Termin setzen – jeweils **Vorlauf (Zahl + Tage/Wochen/Monate)** und eine
**Uhrzeit**. Die Uhrzeit ist mit der **Beginn-Zeit des Termins** vorbelegt: „1 Woche vorher" kommt dann zur
Termin-Uhrzeit. Stellt man die Uhrzeit z. B. auf **18:00** (oder legt eine zweite Erinnerung damit an), erhält
man eine **Abend-Erinnerung**. Die Push lautet „Am Fr 10.07. um 07:00: Kunde XY" bzw. für Chef „Anna hat am
Fr 10.07. um 07:00 einen Termin: …". Bestehende Erinnerungen lassen sich im Dialog **bearbeiten (✏️)** und
**entfernen (✕)**. Bei **Serienterminen** wird bei Anlegen, Ändern und Löschen jeweils gefragt, für welche
Termine es gilt: **„nur dieser Termin" / „dieser + alle folgenden" / „ganze Serie"** — „nur dieser" ist dabei
eine echte **Ausnahme** auf genau diesem Vorkommen (die anderen bleiben). Löscht man „für alle", ist die
Erinnerung überall weg. Wird aus einer **Einzelplanung mit gesetzter Erinnerung** eine Serie gemacht, fragt die
App, wie die Erinnerung übernommen werden soll. Bei **nie endenden** Serien wächst eine „für alle" bzw.
„ab hier" gesetzte Erinnerung automatisch mit den rollierend nachgeschobenen Terminen mit. Wird ein Termin
**verschoben**, wandert die Erinnerung mit (der Tag folgt dem Termin, die eingestellte Uhrzeit bleibt); beim
**Umtakten** einer Serie (z. B. monatlich → wöchentlich) wird eine dauerhafte Erinnerung auf die neue Taktung
übernommen; „ab hier neu takten" ersetzt dabei alles ab dem gewählten Termin über die **gesamte Herkunft** (auch
eine bereits früher umgetaktete, jetzt überholte Fortsetzung). Hat ein Termin
**mindestens eine** Erinnerung, zeigen **Tages- und Wochenansicht** eine **🔔** – unabhängig vom **🔁** der
Serien (eine Serie mit Erinnerung trägt beide). Schaltet man „Planung" wieder **aus**, bleiben alle gesetzten Erinnerungen erhalten und sind nur
**pausiert**; nach dem Wieder-Einschalten kommen sie wieder (noch zukünftige Termine als Nachhol-Erinnerung).

**Geplante Zusammenfassung (Digest):** Als Alternative zu den ereignisgetriebenen Pushes kann jeder Nutzer
beliebig viele **Zusammenfassungen** anlegen (**+**) – je mit **Name** (z. B. „Einkaufen"), **Wochentagen**,
**Uhrzeit** und **Kategorien**. Zur gewählten Zeit kommt **eine** Push mit den offenen To-dos, z. B.
„Du hast noch 3 Bestellungen, 2 Abwesenheiten und 4 Notizen zu bearbeiten." bzw. **„Es gibt nichts zu tun."**
(der Name wird zum Titel). So kann man die normalen Kategorie-Pushes ausschalten und sich stattdessen zu
festen Zeiten erinnern lassen. Jeder Plan ist **bearbeitbar**, einzeln **pausierbar** (Pause/Fortsetzen) und
löschbar; zusätzlich lassen sich mit **„Alle pausieren"** sämtliche Pläne auf einmal aussetzen (z. B. im
Urlaub). Die Zusammenfassung wird **unabhängig** von den Kategorie-Schaltern zugestellt.

**Voraussetzung:** In der `.env`
müssen `VAPID_PUBLIC`/`VAPID_PRIVATE`/`VAPID_SUBJECT` gesetzt sein (siehe Konfiguration) – fehlen sie, ist
Push inaktiv; die Benachrichtigungen-Karte zeigt dann statt des „Aktivieren"-Buttons einen Hinweis (für
Admins mit Einrichtungstipp). **Auf iPhone/iPad** funktioniert Web Push nur, wenn die App über „Teilen → Zum
Home-Bildschirm" installiert ist (PWA, ab iOS 16.4); Android-Chrome und Desktop funktionieren auch im
Browser-Tab.

Ein Gerät/Browser hat genau **ein** Push-Abo. Ist die Browser-Erlaubnis erteilt, wird das Abo beim Login
automatisch dem **aktuell angemeldeten Nutzer** zugeordnet – auf einem geteilten Gerät gehen die
Benachrichtigungen also immer an den, der gerade eingeloggt ist. Beim **Abmelden** wird das Push-Abo dieses
Geräts entfernt (beim nächsten Login folgt es wieder dem Angemeldeten); ein bewusstes **„Ausschalten"** bleibt
dagegen aus, bis wieder „Aktivieren" gedrückt wird. **Ausgestellte Mitarbeiter** erhalten keine
Benachrichtigungen mehr.

**Hinweise zur Zustellung:** Web Push läuft über den Push-Dienst des Browsers (Google/Apple/Mozilla) und
wird bei fehlendem Empfang nachgeliefert (TTL 1 Tag), Priorität „normal". Zu beachten: Am **Desktop** muss
der Browser laufen (auch im Hintergrund). Auf **Android** kann die Akku-Optimierung einzelne Browser in den
Standby schicken und Meldungen verzögern → für den Empfangs-Browser ggf. „uneingeschränkt" einstellen. Pro
Gerät am besten **einen** Browser bzw. die installierte PWA nutzen (zwei Browser = zwei getrennte Abos, ggf.
doppelte Meldungen). Mehrere Meldungen stapeln sich einzeln (werden nicht zusammengefasst).

---

## 🤖 KI-Assistenten und Programme (MCP, Zugangsschlüssel)

Ein KI-Assistent (z. B. Hermes, Claude) oder ein anderes Programm kann auf die Arbeitsdoku zugreifen und Fragen
beantworten wie „Wie viele Stunden war Max im Oktober bei Kunde Müller?". Dafür gibt es die **MCP-Schnittstelle**
(Model Context Protocol) unter **`https://<eure-adresse>/mcp`** und **persönliche Zugangsschlüssel**.

**Zugangsschlüssel** — auf **„Mein Konto" → „Zugangsschlüssel für Programme"**:

* **Wer darf?** Im **Mitarbeiter-Dialog** steht je Konto **„Zugangsschlüssel für Programme"** mit drei Stufen:
  **keine** (Standard, auch für den Chef), **nur lesen**, **lesen + Zeiteinträge anlegen/ändern**. Der **Admin** darf
  per Rolle. Die Stufe begrenzt jeden Schlüssel **sofort**: Herabsetzen auf „nur lesen" nimmt vorhandenen
  Schreibschlüsseln das Schreiben, „keine" legt alle Schlüssel des Kontos still („ruht") — wieder hochsetzen weckt
  sie auf. Die Änderung steht im Änderungsprotokoll.
* Jeder legt Schlüssel **nur für sich selbst** an, im Rahmen seiner Stufe: Name (wofür?), Recht **„nur lesen"** oder
  **„lesen + Zeiteinträge anlegen/ändern"**, optional ein Ablaufdatum. Zur Bestätigung wird das **eigene Passwort**
  verlangt.
* Der Schlüssel (`adk_…`) wird **genau einmal** angezeigt (mit Kopierknopf). Auf dem Server liegt nur ein Hash —
  verloren ist verloren, dann einen neuen anlegen.
* Ein Schlüssel kann **nie mehr als sein Konto**: Ein Mitarbeiter-Schlüssel sieht nur die eigenen Zeiten, ein
  Chef-Schlüssel, was der Chef sieht. Er läuft durch dieselben Prüfungen wie die Oberfläche.
* **Nie** über einen Schlüssel: Löschen, Verwaltung (Benutzer, Rechte, Einstellungen, Sicherungen, Schlüssel,
  Zwei-Faktor, Passwort), Papierkorb, Änderungsverläufe, Exporte und Datei-Downloads. Die Liste des Erlaubten
  steht an EINER Stelle (`schluessel.js`) — was dort nicht steht, ist zu.
* **Widerrufen** jederzeit (wirkt sofort). Ein Schlüssel ist außerdem tot, wenn er abläuft oder das Konto
  ausgestellt/gelöscht wird. **Passwortwechsel und „Auf allen Geräten abmelden" lassen Schlüssel gültig** — sonst
  fiele der Assistent bei jedem Passwortwechsel still aus. Nach einem Passwortwechsel weist die Seite deshalb auf
  aktive Schlüssel hin, und beim Anlegen kommt eine **Push-Meldung** an den Besitzer.
* Die Liste zeigt je Schlüssel Anfang, Recht, Ablauf, **zuletzt benutzt** und Zustand (aktiv · ruht · abgelaufen ·
  widerrufen); widerrufene stehen eingeklappt darunter — sie bleiben für das Zugriffsprotokoll erhalten, nützen aber
  niemandem mehr. Der **Admin** sieht alle Schlüssel aller Konten (und kann jeden widerrufen) sowie das
  **Zugriffsprotokoll** von `/mcp`. Alle Schlüssel eines Kontos auf einmal stilllegen: Stufe auf „keine".

**MCP-Schnittstelle** (`/mcp`, „Streamable HTTP", zustandslos; Anmeldung per `Authorization: Bearer adk_…`):

* **Lesen** (23 Werkzeuge): `mein_konto` (alles von „Mein Konto": Stammdaten, Rechte, Benachrichtigungen,
  Zusammenfassungen, Gesetzeswarnungen, was die Kollegen sehen, eigene Auszahlungen — ohne Zugangsschlüssel, Passwort,
  Zwei-Faktor), `zeitnachweis_pdf` (dasselbe PDF wie in der App, als eingebettete Datei plus Download-Adresse, die mit
  demselben Schlüssel funktioniert; Mitarbeiter immer nur den eigenen), `angemeldet_als`, `mitarbeiter_liste`, `zeiteintraege_suchen`, `stunden_summe`,
  `kunden_suchen`, `auftraege_suchen`, `auftrag_anzeigen`, `planung_anzeigen`, `abwesenheiten`, `stundenkonto`,
  `urlaubskonto`, `notizen_suchen`, `notiz_lesen`, `aushaenge`, `werkzeuge_liste`, `bestellungen`, `lager_suchen`,
  `meldungen`, `ablage_liste`, `abrechnung_stand`, `kollegen`. Deutsche Beschreibungen, kompakte Antworten,
  seitenweise (höchstens 50 je Seite). `stunden_summe` rechnet **genau wie der Zeitnachweis** (zeitgleiche Einsätze
  derselben Person zählen einmal). „Kunden" sind die Kundennamen an Aufträgen und Zeiteinträgen — eine eigene
  Kundenliste hat die App nicht.
* **Schreiben** (nur mit Recht „lesen + schreiben"), jeweils mit **`vorschau: true`**, die alle Prüfungen der App
  durchläuft und nichts speichert:
  * `zeiteintrag_anlegen`, `zeiteintrag_aendern` — Zeiten, Pause, abgerechnete Monate, Doppel-Rückfrage wie im Formular.
  * `material_bestellen` — wie das Bestellformular (mit Auftrag für die Baustelle, ohne fürs Lager); Ändern,
    Abschließen und Löschen von Bestellungen gehen nicht.
  * `abwesenheit_eintragen` — nur für sich selbst: Urlaub, FZA, Sonderurlaub werden **beantragt** (Chef/Admin
    genehmigt in der App), Krank, Berufsschule, Innung sind sofort eingetragen; keine Feiertage, kein Genehmigen,
    kein Ändern. Die Vorschau zeigt, ob der Resturlaub reicht.
  * `werkzeug_entnehmen` (von einem Kollegen nur mit `uebernehmen: true`), `werkzeug_zurueckgeben`.
  * Eigene Einstellungen von „Mein Konto": `benachrichtigungen_einstellen` (Push je Kategorie),
    `gesetzeswarnungen_einstellen`, `kollegen_profil_aendern` (Infotext, Telefon, E-Mail, Geburtstag — jeweils mit
    sichtbar ja/nein), `zusammenfassung_planen` (anlegen/ändern/einzeln pausieren), `zusammenfassungen_pausieren`.
    Nicht über Schlüssel: Passwort, Zwei-Faktor, Zugangsschlüssel, „überall abmelden", Profilbild, Push-Gerät an/ab,
    Auszahlung bestätigen, Zusammenfassung löschen.
  * `aushang_anlegen`, `aushang_aendern` — Schwarzes Brett, **nur mit dem Recht „Schwarzes Brett"** (Chef/Admin per
    Rolle; die Route entscheidet). Löschen nicht. Wer ohne Recht fragt, bekommt das so gesagt. Jede Schreibaktion steht im Änderungsprotokoll („Schreibzugriff über
  Zugangsschlüssel", mit Name des Schlüssels und des Werkzeugs) und im Änderungsverlauf des Eintrags.
* **Schutz:** Anfragebremse 60/Min. je Schlüssel und 120/Min. je Adresse, 10 Fehlversuche/Min. je Adresse; fremde
  Browser-Herkunft (`Origin`) wird abgewiesen; jeder Parameter wird geprüft; Fehlermeldungen ohne Innenleben.
  **Zugriffsprotokoll** (`mcp_zugriffe`): Zeit, Schlüssel, Werkzeug, Ergebnis, Dauer, Adresse — **ohne Inhalte**,
  90 Tage aufbewahrt.
* Technik: Die Werkzeuge haben **keinen eigenen Datenbankzugriff** — sie rufen die Routen der App über
  `127.0.0.1` mit demselben Schlüssel auf (`mcp-werkzeuge.js`). Der Server ist ein schlanker Eigenbau
  (`routes/mcp.js`); das offizielle MCP-Paket ist nur Testwerkzeug (`tests/mcp-protokoll.js`).
* Dieselben Lese-Routen sind mit einem Schlüssel auch als **REST** erreichbar (z. B. `GET /api/entries` mit
  `Authorization: Bearer adk_…`) — Grundlage für Home Assistant / ioBroker. OAuth 2.1 ist vorbereitet, aber nicht
  gebaut.

**Anbinden** (Beispiel für einen MCP-Client): URL `https://<eure-adresse>/mcp`, Kopfzeile
`Authorization: Bearer <Schlüssel>`. Mehr ist nicht nötig; ein Proxy wie Caddy reicht `/mcp` ohne Zusatz durch.

---

## Rollen & Rechte

| Rolle | Sieht / darf |
|---|---|
| **Administrator** | Alles: Benutzer-, Projekt-, Einstellungsverwaltung, Audit-Log, kompletter Papierkorb/Wiederherstellung. |
| **Chef** | Wie Admin bei Team-/Projekt-/Einstellungs-Verwaltung und Sicht auf alle Daten – ohne Audit-Log. Papierkorb: **voller** Zugriff (alle gelöschten Einträge/Abwesenheiten + ausgestellte Mitarbeiter wiederherstellen). |
| **Buchhalter** | **Lesende** Manager-Sicht auf alle Mitarbeiterdaten/Statistiken/Nachweise (kein Verwalten von Stammdaten). Bei Abwesenheiten **read-only**: sieht alle, kann aber fremde **nicht** genehmigen/ablehnen/löschen/bearbeiten und keine Fremd-/Feiertagseinträge anlegen (eigene Abwesenheiten normal). Papierkorb: nur eigene. |
| **Mitarbeiter** | Nur die **eigenen** Daten (Zeiten, Abwesenheiten, Planung) + globale Feiertage. Papierkorb: sieht/stellt nur **selbst Gelöschtes** wieder her (kein Zugriff auf ausgestellte Mitarbeiter). Ausnahme: das **Auftrags-Board** ist bewusst für alle sichtbar (damit sich jeder freie Arbeit ziehen kann); anlegen/ändern/erledigen bleibt Chef/Admin. |

**Für alle Rollen:** Unter [🤝 Kollegen](#-kollegen) sieht jeder Name, Bild und Rolle aller aktiven Kollegen (ohne das
Admin-Konto) und dazu **nur**, was jeder **selbst** freigegeben hat (Geburtstag, Telefon, E-Mail, Infotext) sowie das
ausgeliehene Werkzeug, das die Werkzeugliste ohnehin allen zeigt. Zeiten, Abwesenheiten und Planung anderer bleiben,
wie in der Tabelle beschrieben, verborgen.

> **Der Chef ist Herr über die Daten.** Die Rolle *Chef* ist für die **Geschäftsführung** gedacht. Sie
> darf eine Sicherung zurückspielen, und eine Sicherung ersetzt die **gesamte** Datenbank — samt
> Konten, Rollen und Passwörtern. Wer Chef ist, kann sich auf diesem Weg also alles verschaffen, was
> ein Administrator darf; die Sperren, die Admin-Konten sonst vor dem Chef schützen, gelten dort
> nicht. Das ist so gewollt und kein Versehen: Die Rolle deshalb nur an Personen vergeben, denen die
> Firma ohnehin alle Daten anvertraut — für Vorarbeiter und Vertretungen gibt es die Einzelrechte.

> **Aussperr-Schutz:** Der **letzte** verbleibende (aktive) Admin kann weder herabgestuft noch ausgestellt werden – die App würde sonst ohne Administrator dastehen. Lege zuerst einen weiteren Admin an; bei mehreren Admins sind Herabstufen und Ausstellen ganz normal möglich.

**Zusätzliche Einzelrechte** (pro Benutzer unter *Mitarbeiter → Bearbeiten* vergebbar):

- **Planungsrecht** – zwei Stufen, getrennt vergebbar:
  - **sich** – darf nur sich selbst verplanen. In der Planung fällt die Mitarbeiter-Auswahl weg (Planung läuft auf den Nutzer selbst); fremde Abwesenheiten bleiben unsichtbar. Hat ein „alle"-Planer ihn einer **gemeinsamen** Planung zugewiesen, kann er diese für sich anpassen: Löschen klinkt nur ihn aus, eine Zeitänderung teilt den Eintrag auf (er bekommt seinen eigenen, die anderen bleiben unverändert).
  - **alle** – darf alle Mitarbeiter verplanen und sieht in der **Planungsansicht** deren Abwesenheiten (Typ, **ohne** Kommentar). Schließt „sich" automatisch ein.
- **Schwarzes Brett bearbeiten** – darf Aushänge verfassen
- **Dokumente hochladen** – darf in der Dateiablage hochladen/verwalten
- **Bestellungen abschließen** – darf offene Bestellungen auf *Bestellt* setzen und fremde Einträge
  korrigieren (Vorarbeiter, Urlaubsvertretung). Zähler und Push-Meldung folgen dem Recht.
- **Artikel einlernen** – darf einen unbekannten Barcode ins Verzeichnis aufnehmen (neues Produkt
  anlegen, einen Code an ein bestehendes anlernen, dabei eine Kategorie anlegen). Ohne dieses Recht
  endet ein unbekannter Scan mit einer **Auskunft** statt einer Eingabemaske: „Unbekannter Barcode
  … gib den Code deinem Admin durch." **Bestellen bleibt unverändert möglich** – als freier Text,
  wie vor dem Verzeichnis.
- **Lagerdaten pflegen** – darf das Produktverzeichnis aufräumen: umbenennen, Kategorie wechseln,
  Barcodes umhängen oder entfernen, Großhändler pflegen, zusammenführen, löschen – und als
  einziger ein Produkt **ohne Barcode** anlegen. **Schließt „Artikel einlernen" ein**; das Häkchen
  dort bleibt deshalb leer, damit nicht zwei Quellen dasselbe behaupten.
- **Meldungen bearbeiten** – darf alle [Meldungen](#-meldungen) ändern, auf *in Arbeit* oder
  *erledigt* setzen, wieder öffnen und eine Rückmeldung schreiben – z. B. ein Vorarbeiter. Themen
  anlegen und löschen bleibt bei Chef und Admin. **Melden darf jeder**, dafür braucht es kein Recht.

> Diese Einzelrechte gelten nur für **Mitarbeiter/Buchhalter**. **Chef und Admin** haben Planung, Schwarzes Brett und Datei-Upload ohnehin über ihre Rolle – im Bearbeiten-Formular werden die Checkboxen für sie darum ausgeblendet (und die Flags nicht gespeichert). Beim **Buchhalter** laufen die Rechte auseinander: *Bestellungen abschließen* hat er über seine Rolle, *Lagerdaten pflegen* und *Meldungen bearbeiten* **nicht** – wer ihn dafür braucht, gibt ihm das Häkchen wie jedem anderen.

> Geänderte Rechte greifen für den betroffenen Nutzer **ohne Ab-/Anmelden** – ein Seiten-Reload (F5) bzw. das Zurückkehren zum Tab genügt.

> **Gäste in Notizen sind keine Rolle.** Sie haben kein Konto und sehen genau **eine** Notiz – über einen eigenen Link mit Passwort, den die Eigentümerin der Notiz vergibt (Lesen oder Schreiben). Sonst sehen sie nichts aus der App, von Mitarbeitern nur den Vornamen. Ihre Anmeldung öffnet keinen einzigen Weg der App. Einzelheiten: [📝 Notizen](#-notizen).

---

## Schnellstart (lokal testen)

### Voraussetzungen

- **Node.js 18 oder neuer** (LTS empfohlen) inkl. `npm`. Prüfen mit:
  ```bash
  node --version    # sollte v18.x oder höher zeigen
  ```
  Node gibt es unter <https://nodejs.org> (Installer) oder über den Paketmanager des Systems.
- **git** (zum Klonen) – alternativ das Repo als ZIP herunterladen und entpacken.
- Es wird **keine** separate Datenbank, kein Webserver und kein Build-Tool benötigt.

### Installation

```bash
# 1) Code holen
git clone https://github.com/AlexGutzeit/arbeitsdoku.git
cd arbeitsdoku

# 2) Abhängigkeiten installieren
npm install

# 3) Konfiguration anlegen
cp .env.example .env

# 4) In .env einen sicheren JWT_SECRET eintragen (Pflicht, min. 32 Zeichen).
#    Einen Zufallswert erzeugen und in .env hinter JWT_SECRET= eintragen:
openssl rand -base64 48
#    (Kein openssl? Stattdessen: node -e "console.log(require('crypto').randomBytes(48).toString('base64'))")

# 4b) (Optional) Push-Benachrichtigungen aktivieren: VAPID-Schlüsselpaar erzeugen und die drei
#     Werte (VAPID_PUBLIC/VAPID_PRIVATE/VAPID_SUBJECT) in .env eintragen. Ohne sie ist Push inaktiv.
node -e "console.log(require('web-push').generateVAPIDKeys())"

# 5) Starten
npm start
```

Im Terminal erscheint:

```
Arbeitsdoku-Server läuft auf http://localhost:3000
Erreichbar nur von diesem Rechner (127.0.0.1) — gedacht für den Betrieb hinter einem Proxy. Direkt aus dem Netz: LISTEN_HOST=0.0.0.0 in der .env setzen.
```

App im Browser öffnen: **<http://localhost:3000>**

> **Von einem anderen Gerät aus?** Der Server nimmt von sich aus nur Verbindungen **vom selben
> Rechner** an. Für den echten Betrieb gehört ein Proxy mit HTTPS davor (siehe
> [Produktivbetrieb](#produktivbetrieb-server-https-autostart)) — der läuft auf demselben Rechner
> und erreicht die App. Wer sie zum Ausprobieren **ohne** Proxy im eigenen Netz öffnen will, setzt
> in der `.env` `LISTEN_HOST=0.0.0.0` und startet neu.

---

## Erster Start & Login

Beim allerersten Start (leere Datenbank) passiert automatisch:

- die Datenbank wird unter `data/arbeitsdoku.db` angelegt,
- **vier Test-Benutzer** werden erstellt: `admin`, `chef`, `buchhalter`, `max`,
- für jeden wird ein **zufälliges Passwort** erzeugt und **einmalig** im Terminal ausgegeben:

```
+--------------------------------------------------------+
| ERST-INIT: Zufaellige Passwoerter generiert            |
|  ! Werden NUR JETZT ausgegeben - bitte notieren !      |
+--------------------------------------------------------+
  admin        -> <zufälliges-Passwort>
  chef         -> ...
  ...
```

> ⚠️ **Diese Passwörter sofort notieren** – sie werden nicht erneut angezeigt.
> Melde dich anschließend als **`admin`** mit dem ausgegebenen Passwort an.
> Hast du das Admin-Passwort verloren, kannst du es zurücksetzen (siehe [FAQ](#fehlerbehebung-faq)).

---

## Erste Schritte nach dem Login

Damit die App produktiv nutzbar ist, als **Admin** der Reihe nach:

1. **Branding setzen** – *Einstellungen → App-Branding*: Firmenname, Farben, Logo/Icon.
2. **Mitarbeiter anlegen** – *Mitarbeiter → Neuer Mitarbeiter*: Name, Benutzername, Rolle.
3. **Soll-Stunden hinterlegen** – beim Bearbeiten jedes Mitarbeiters die **Wochen-Soll-Stunden**
   (pro Wochentag) eintragen. **Wichtig:** ohne Soll-Stunden kann die Über-/Minusstunden-Berechnung
   nicht korrekt rechnen.
4. (Optional) **Start-Überstunden** pro Mitarbeiter setzen.
5. (Optional) **Einzelrechte** vergeben (Planung/Schwarzes Brett/Dokumente).
6. **Eigenes Passwort ändern** und die nicht benötigten Test-Konten (`chef`/`buchhalter`/`max`)
   anpassen oder löschen.
7. (Optional) **Push-Benachrichtigungen:** Sind die `VAPID_*`-Schlüssel in der `.env` gesetzt (siehe
   [Installation](#installation)), kann jeder Nutzer sie selbst über den Seitenleisten-Punkt
   unter **👤 Mein Konto** die Benachrichtigungen aktivieren (am Handy am besten als installierte PWA). Details im Abschnitt
   [Push-Benachrichtigungen](#-push-benachrichtigungen-web-push).

---

## Konfiguration (ENV-Variablen)

Konfiguration über die Datei `.env` (Vorlage: `.env.example`).

| Variable | Pflicht | Default | Zweck |
|---|---|---|---|
| `JWT_SECRET` | **ja** | – | Geheimer Schlüssel für die Login-Tokens. **Min. 32 Zeichen**, sonst startet der Server nicht. Lang und zufällig wählen, geheim halten. |
| `PORT` | nein | `3000` | HTTP-Port des Servers. |
| `LISTEN_HOST` | nein | `127.0.0.1` | Adresse, auf der der Server lauscht. Vorgabe: **nur dieser Rechner** — richtig, wenn ein Proxy (Caddy, nginx) auf demselben Rechner davorsteht. **Ohne Proxy** und für den Zugriff aus dem Netz: `0.0.0.0` (IPv4) oder `::` (IPv4 und IPv6 — so verhielt sich die App bis November 2026). Läuft der Proxy in einem **anderen Container oder auf einem anderen Rechner**, ebenfalls `0.0.0.0` setzen und den Port per Firewall auf den Proxy beschränken. |
| `DB_PATH` | nein | `./data/arbeitsdoku.db` | Pfad der SQLite-Datenbankdatei. |
| `VAPID_PUBLIC` / `VAPID_PRIVATE` | nein | – | Schlüsselpaar für **Push-Benachrichtigungen** (Web Push). Einmalig erzeugen mit `node -e "console.log(require('web-push').generateVAPIDKeys())"`. Fehlen sie, ist Push inaktiv. |
| `VAPID_SUBJECT` | nein | `mailto:admin@example.com` | Kontaktangabe (`mailto:` oder `https:`) für den Push-Dienst. |
| `TWOFA_KEY` | nein, **empfohlen** | aus `JWT_SECRET` abgeleitet | Schlüssel, mit dem die Authenticator-Geheimnisse in der Datenbank verschlüsselt werden. 32 Byte als hex oder base64 (`openssl rand -base64 32`). Ohne diesen Wert wird einer aus `JWT_SECRET` abgeleitet — dann gilt: **Wer `JWT_SECRET` austauscht, macht alle Authenticator-Einrichtungen ungültig.** Der Wert gehört auf **jede** Anlage (auch die Zweitanlage) und liegt **nicht** im Backup. |
| `BACKUP_EMPFAENGER` | nein | leer → Klartext-ZIP | Öffentliche Schlüssel der Sicherungs-Empfänger, mit Komma getrennt (`minipc:MFkw…,offline:MFkw…`). Gesetzt ⇒ **sowohl Downloads als auch die nächtliche Sicherung** sind verschlüsselte `.adbk`-Dateien, die der Server selbst **nicht** lesen kann. Dasselbe bewirkt ein Eintrag unter *Einstellungen → Backup*. Nur dann wandert auch die **`.env`** mit – aber ausschliesslich in die **nächtliche** Sicherung (und die Sicherheitskopie vor dem Einspielen, die daneben liegt), nicht in den Download über die Oberfläche (der landet im Browser eines Menschen). Ohne Empfänger bleibt sie überall draussen, denn ein Klartext-Zip mit `TWOFA_KEY` läge am Ende in 60 Versionen auf zwei Rechnern. Paar erzeugen: `node scripts/backup-schluessel.js <name>`. |
| `BACKUP_OUT` | nein | `../arbeitsdoku-backups` (neben dem App-Ordner) | Ordner der **nächtlichen Sicherungen** (`scripts/make-backup.js`) — und der **Sicherheitskopie**, die vor jedem *Backup einspielen* entsteht. Relativ zum App-Ordner. Muss beschreibbar sein: Ohne Sicherheitskopie spielt die App nicht zurück. |
| `BACKUP_SCHLUESSEL` | nein | leer | **Privater** Schlüssel dieser Maschine. Gehört **nicht** auf den Hauptserver (der soll nur verschlüsseln können), wohl aber auf die Zweitanlage, damit `notfall-umschalten.sh` ohne Menschen entschlüsselt. |
| `TWOFA_AUS` | nein | – | **Notfall-Schalter.** Auf `1` gesetzt wird kein zweiter Faktor mehr verlangt: kein Code beim Anmelden, keine erzwungene Einrichtung. Es wird nichts gelöscht — Variable entfernen, Dienst neu starten, alles greift wie zuvor. |
| `CHROME_BIN` | nein | – | Nur für die Browser-Tests (Puppeteer), nicht für den Betrieb. |
| `SSE_PULS_MS` | nein | `30000` (Live-Notiz `25000`) | Takt in Millisekunden, in dem die Live-Verbindungen ihr Lebenszeichen senden und dabei die Anmeldung nachprüfen. Nur für die Tests gedacht (dort wenige hundert Millisekunden); im Betrieb nicht setzen. |

> **Ausgesperrt? So kommt man zurück.**
> Verliert der **einzige Administrator** sein Handy, kann ihn niemand zurücksetzen — er kommt ja
> nicht hinein, um es selbst zu tun. Der Weg zurück:
> 1. Auf dem Server in die `.env` die Zeile `TWOFA_AUS=1` eintragen
> 2. Dienst neu starten (`sudo systemctl restart arbeitsdoku`)
> 3. Normal anmelden, unter **Mein Konto** den Authenticator neu einrichten
> 4. `TWOFA_AUS` wieder entfernen und erneut neu starten
>
> Es geht dabei nichts verloren. Wer keinen Serverzugriff haben möchte, führt schlicht **zwei
> Administrator-Konten** — dann setzt einer den anderen zurück.

---

## Produktivbetrieb (Server, HTTPS, Autostart)

Für den echten Einsatz auf einem Server (z. B. ein Mini-PC, VPS oder NAS):

### 1. HTTPS über einen Reverse-Proxy (dringend empfohlen)

Die App liefert **reines HTTP** aus und legt das Login-Token im Browser ab. **Ohne HTTPS** könnte
das Token im Netzwerk mitgelesen werden. Setze daher einen Reverse-Proxy mit automatischem
Zertifikat davor. Beispiel mit **[Caddy](https://caddyserver.com)** (`Caddyfile`):

```caddy
arbeitsdoku.deine-domain.de {
    reverse_proxy localhost:3000
}
```

Caddy holt automatisch ein Let's-Encrypt-Zertifikat. (Analog mit nginx + certbot möglich.)
Wenn ein Proxy vor der App läuft, ist `app.set('trust proxy', 1)` bereits aktiv – die echte
Client-IP wird korrekt erkannt (für Login-Limit & Audit-Log).

**Die App lauscht nur auf dem eigenen Rechner** (`127.0.0.1`, einstellbar über `LISTEN_HOST`, siehe
[Konfiguration](#konfiguration-env-variablen)). Das gehört zu diesem Aufbau: Die App glaubt dem
Proxy, von welcher Adresse eine Anfrage kommt. Wäre ihr Port zusätzlich direkt aus dem Netz
erreichbar, könnte sich dort jeder eine Adresse aussuchen — und die Anmeldebremse je Adresse
umgehen. Der Proxy auf demselben Rechner erreicht sie über `localhost:3000` wie bisher.

**Sicherheits-Header:** Die App setzt selbst eine restriktive **Content-Security-Policy** sowie
`X-Frame-Options`, `X-Content-Type-Options` und `Referrer-Policy` (schützt u. a. gegen
eingeschleuste Skripte/XSS und Clickjacking). Kommt eine Anfrage über HTTPS an (der Proxy meldet das),
setzt sie außerdem **`Strict-Transport-Security`** (HSTS, ein Jahr): Der Browser fragt diese Adresse
danach gar nicht mehr unverschlüsselt an. Bewusst **ohne** `includeSubDomains` — unter derselben
Domain können andere Dienste hängen. Ohne HTTPS wird die Kopfzeile nicht gesetzt; niemand sperrt sich
aus. **Unbekannte Adressen unter `/api`** beantwortet die App mit `404` als JSON statt mit der
Startseite, und sie nennt ihr Grundgerüst nicht in den Kopfzeilen (`X-Powered-By` ist aus).

### 2. Automatischer Start (systemd, Linux)

Damit die App nach Neustart/Absturz von selbst läuft, eine systemd-Unit anlegen, z. B.
`~/.config/systemd/user/arbeitsdoku.service`:

```ini
[Unit]
Description=Arbeitsdoku
After=network.target

[Service]
WorkingDirectory=/pfad/zu/arbeitsdoku
ExecStart=/usr/bin/node server.js
Environment=PORT=3000
Environment=JWT_SECRET=DEIN_LANGER_GEHEIMER_WERT
Restart=on-failure

[Install]
WantedBy=default.target
```

Aktivieren:

```bash
systemctl --user daemon-reload
systemctl --user enable --now arbeitsdoku
loginctl enable-linger $USER   # damit der Dienst auch ohne aktive Sitzung läuft
```

> Tipp: ENV-Werte können auch aus der `.env` kommen statt in der Unit zu stehen.

### 3. Monitoring (optional)

Der Endpoint **`GET /health`** antwortet ohne Login mit `{"status":"ok","db":true}` (HTTP 200),
solange Server und Datenbank erreichbar sind, sonst HTTP 503. Ideal für Uptime-Checks
(z. B. Uptime-Robot, Load-Balancer oder ein Cron-Wächter).

### 4. Datensicherung einplanen

Siehe [Datenablage & Backup](#datenablage--backup). Mindestens die `data/`- und `uploads/`-Ordner
(und `storage/`, falls Dokumente genutzt werden) regelmäßig sichern.

---

## Datenablage & Backup

Alle veränderlichen Daten liegen im Projektordner (und sind aus der Versionsverwaltung ausgenommen):

| Ordner | Inhalt |
|---|---|
| `data/` | Die SQLite-Datenbank (`arbeitsdoku.db`) – Herzstück, **atomar** gespeichert (alle 5 s + beim Beenden). |
| `uploads/` | Firmenlogo und generierte App-Icons. |
| `storage/documents/` | Hochgeladene Dokumente (liegen **außerhalb** des öffentlichen Bereichs, nur per Login abrufbar). |
| `backups/` | Zwischenablage beim Hochladen einer Sicherung (wird danach geleert). |

**Backup über die UI** (*Einstellungen → Datenbank-Backup*):

- **Backup herunterladen** – erzeugt ein ZIP mit Datenbank **+** Uploads (Logo/Icons) **+** Dokumenten
  **+** Profilbildern.
- **Backup einspielen** – ersetzt die aktuellen Daten; vorher wird automatisch eine **Sicherheitskopie**
  des jetzigen Stands angelegt (siehe *Wiederherstellung* unten). Das Upload-Limit beim Einspielen ist **dynamisch** = konfiguriertes Dokumenten-
  Speicherlimit **+ Reserve** (für DB/Icons), damit ein selbst erzeugtes Backup immer wieder eingespielt
  werden kann – auch wenn die Dokumenten-Ablage groß ist.

Für Server-Betrieb zusätzlich eine **dateibasierte Sicherung** (z. B. nächtlicher `rsync`/Cron der
Ordner `data/`, `uploads/`, `storage/`) einrichten.

**Eine tägliche Kontrolle lohnt sich — und sollte sagen, *was* klemmt.** Bewährt hat sich ein
Cron-Skript auf einem zweiten, ständig laufenden Rechner, das beides an einer Stelle prüft: Liegt
dort eine Sicherung von *heute*, hat der Server nachts gesichert **und** das Abholen funktioniert.
Dazu ein Aufruf von `/health`. Das Ergebnis kommt als Push-Meldung.

Zwei Dinge machen den Unterschied zwischen einer nützlichen und einer nervigen Meldung:

- **Die Ursache benennen, nicht den Symptomcode.** `curl` liefert bei jedem Fehlschlag `000` — das
  kann Namensauflösung, Verbindung, Zeitüberschreitung oder TLS sein. Wer nur `000` meldet, weiß am
  nächsten Morgen nichts. Der **Rückgabecode** von `curl` unterscheidet das eindeutig (6 = Name,
  7 = Verbindung, 28 = Zeitüberschreitung, 35/51/60 = TLS); aus den *Zeiten* lässt es sich **nicht**
  ableiten, weil „Verbindung 0 s" sowohl „Name nicht aufgelöst" als auch „sofort abgewiesen"
  bedeuten kann. Nützlich ist außerdem, **IPv4 und IPv6 getrennt** zu prüfen — sonst bleibt offen,
  welcher Weg klemmt.
- **Einen einzelnen Aussetzer nicht zur Störung machen.** Ein zweiter Versuch nach ein paar Sekunden
  fängt kurze Netz- oder DNS-Hänger ab. Berichtet werden sollte er trotzdem („OK nach 2. Versuch"),
  damit Häufungen auffallen.

Wer den Server über einen **Namen** prüft, prüft die Namensauflösung gleich mit — was richtig ist,
aber bedacht sein will: Hängt der einzige Nameserver, meldet die Kontrolle einen Ausfall, obwohl
Server und App laufen.

**Den Wartungsstand gleich mitmelden.** Die automatischen Debian-Updates (`unattended-upgrades`)
erfassen nur Debian-Pakete. Liegen bleiben ohne Hinweis: der **Neustart** nach einem Kernel-Update
(`/var/run/reboot-required`), Pakete aus **Fremdquellen** wie Caddy und Node (`apt list --upgradable`)
und **Lücken in den Bibliotheken der App** (`npm audit --omit=dev`). Dazu lohnen ein Blick auf das
Ablaufdatum des Zertifikats, die Platte und das Alter der Paketlisten (älter als ein paar Tage heißt: Die
nächtliche Aktualisierung läuft gar nicht). Am besten prüft jeder Rechner das selbst und hängt eine Zeile an
die Morgenmeldung — dann steht dort „OK, Wartung fällig" statt eines stillen „OK". **Melden, nicht blind
einspielen:** Fremdquellen und App-Bibliotheken gehören erst nach einem Testlauf auf den Server.

**Wiederherstellung (getestet, auch der Abbruch):** Ein per *Backup herunterladen* (oder per Cron)
erzeugtes ZIP wird über *Einstellungen → Backup einspielen* hochgeladen. Der Server geht in fünf
Schritten vor und erledigt alles, was scheitern kann, **bevor** er etwas am Bestand ändert:

1. **Prüfen** – die Datenbank aus der Sicherung wird geöffnet und auf den aktuellen Stand gebracht.
2. **Sicherheitskopie** des jetzigen Stands – so vollständig wie die nächtliche Sicherung (Datenbank,
   Uploads, Dokumente, Profilbilder) und **verschlüsselt**, sobald Schlüssel hinterlegt sind. Sie liegt
   **bei den nächtlichen Sicherungen** (`BACKUP_OUT`, sonst `../arbeitsdoku-backups`) als
   `arbeitsdoku_backup_<Datum-Uhrzeit>_vor-rueckspielen.adbk`, wird also mit abgeholt und mit
   aufgeräumt. **Lässt sie sich nicht anlegen, wird nicht zurückgespielt.**
3. **Bereitlegen** – alle neuen Dateien werden neben ihr Ziel geschrieben. Eine volle Platte scheitert hier.
4. **Einsetzen** – nur noch Umbenennen. Scheitert ein Schritt, wird alles Getane zurückgenommen, und
   die Meldung sagt: *„Es gilt weiterhin der Stand von vorher."* Die laufende App wechselt erst ganz
   am Ende auf die neuen Daten – **kein Neustart nötig**.
5. **Aufräumen.**

Dateien, die nicht in der Sicherung stehen, bleiben liegen: Eine alte Sicherung ohne Dokumente
löscht nicht die Dokumentenablage. Nicht abgedeckt ist ein **Stromausfall mitten im Einsetzen** –
dann bleiben Arbeitsordner `.rueckspielen-…` neben den Dateien liegen, und der Weg zurück ist die
Sicherheitskopie. Wichtig: Das Backup enthält die **echten
Passwörter zum Sicherungszeitpunkt** – nach dem Einspielen gelten wieder genau diese Anmeldedaten. Bei
Totalverlust genügen die drei Ordner `data/`, `uploads/`, `storage/` aus einer Dateisicherung bzw. das
ZIP über die UI.

### Verschlüsselte Sicherungen

Ein Backup ist eine vollständige Kopie aller Kundendaten — Namen, Adressen, Geburtsdaten,
Abwesenheits-Kommentare. Solche Kopien liegen auf mehreren Rechnern und werden Jahre alt. Deshalb
lassen sie sich verschlüsseln, und zwar **asymmetrisch**: Der Server bekommt nur die *öffentlichen*
Schlüssel. Er kann Sicherungen erzeugen, aber keine mehr lesen. Wer den Server übernimmt, kommt an
den laufenden Datenbestand — nicht an die Historie.

Eingeschaltet wird das über die Liste **„Wer kann Sicherungen öffnen?"** in *Einstellungen →
Backup* — oder über `BACKUP_EMPFAENGER` in der `.env`. Ist beides leer, bleibt alles wie bisher
(Klartext-ZIP); Bestandsinstallationen müssen nichts ändern.

**Beide Quellen gelten gleichzeitig.** Der `.env`-Eintrag ist der feste Anker: Er hängt an der
Maschine, kein Restore verschiebt ihn, und über die Oberfläche kann ihn niemand entfernen oder
überschreiben. Die Liste in der Datenbank ist der bequeme Weg für alle, die keinen SSH-Zugang
haben.

**Rechte:** Sehen dürfen die Liste Chef und Admin (wie die ganze Backup-Karte). **Ändern darf sie
nur ein Admin** — wer sie ändert, entscheidet, wer den gesamten Datenbestand lesen kann, und
könnte im Vorbeigehen den Schlüssel der Zweitanlage entfernen und damit die Notfall-Umschaltung
stilllegen. Jede Änderung steht im Audit-Log. „Prüfen" darf auch der Chef, weil der Besitznachweis
am Zugriff nichts ändert.

Ein Schlüsselpaar entsteht auf drei Wegen:

```bash
node scripts/backup-schluessel.js minipc     # 1. mitgeliefertes Skript
```

2. **Im Browser**, direkt in der Backup-Karte („Schlüssel hier erzeugen"). Der private Teil wird
   einmal angezeigt — in die Zwischenablage oder als Datei — und danach vergessen; er geht an
   keinen Server. Zur Zwischenablage: Windows führt mit Win+V einen Verlauf, der auf Wunsch
   zwischen Geräten synchronisiert, und manche Programme lesen mit — also sofort in die
   Passwortverwaltung und danach etwas anderes kopieren.
3. **Mit `openssl`** (Linux, macOS, Windows über Git Bash oder WSL) — nachgemessen, nicht
   abgeschrieben:

```bash
openssl ecparam -name prime256v1 -genkey -noout -out privat.pem
openssl pkcs8 -topk8 -nocrypt -in privat.pem -outform der | base64 | tr -d '\n' > privat.txt
openssl ec -in privat.pem -pubout -outform der | base64 | tr -d '\n' > oeffentlich.txt
```

Ein hinterlegter Schlüssel lässt sich **prüfen**: Der Server verschlüsselt ein paar Zufallsbytes
an genau diesen Empfänger, der Browser entschlüsselt sie mit dem privaten Teil und schickt sie
zurück. Damit weiss der *Server*, dass der Schlüssel wirklich passt — ein Browser, der nur „hat
geklappt" meldet, würde nichts beweisen. So fällt ein Schlüssel auf, dessen privaten Teil niemand
mehr hat: die gefährlichste Störung dieses Verfahrens, weil die Sicherungen dann weiterlaufen und
unlesbar sind.

Zwei Empfänger sind der Regelfall: die Zweitanlage (damit `notfall-umschalten.sh` ohne Menschen
läuft) und ein Offline-Schlüssel in der Passwortverwaltung. Die Datei heißt dann `.adbk` statt
`.zip`; sie beginnt mit `ADBK1` und enthält AES-256-GCM über dem ZIP, dessen Schlüssel für jeden
Empfänger einzeln per ECDH P-256 + HKDF-SHA256 verpackt ist.

**Entschlüsselt wird nie auf dem Server** — das wäre der Widerspruch zum Zweck. Es gibt drei Wege:

| Lage | Weg |
|---|---|
| Normalfall | *Einstellungen → Backup einspielen*: Datei wählen, es erscheint ein Feld für den Schlüssel, einfügen, einspielen. Der **Browser** entschlüsselt; der Schlüssel verlässt das Gerät nicht, der Server bekommt nur das fertige ZIP. |
| Hauptanlage ausgefallen | Die Zweitanlage hält einen eigenen privaten Schlüssel (`BACKUP_SCHLUESSEL`) und entschlüsselt selbst — niemand muss etwas eingeben. |
| Beide Anlagen weg | `werkzeuge/sicherung-entschluesseln.html` — eine einzelne Datei, Doppelklick, ohne Installation und ohne Internet. In der App unter *Einstellungen → Backup* als **„Notfall-Entschlüsseler herunterladen"** erhältlich, **zusammen mit dem Schlüssel aufbewahren** (nicht auf dem Server, dort nützt sie im Ernstfall nichts). |

Landet ein `.adbk` doch einmal direkt beim Server, antwortet er mit dieser Erklärung statt mit
einem Fehler.

#### Die nächtliche Sicherung (Cron)

`scripts/make-backup.js` erzeugt eine Sicherung ohne laufenden Server — es liest die Datenbank
schreibgeschützt und verschlüsselt genauso, wie die Oberfläche es täte. Es schreibt zuerst nach
`.part` und benennt erst am Ende um, sodass nie eine halbe Datei abgeholt wird; `BACKUP_KEEP`
begrenzt die Zahl der Stände (`.zip` und `.adbk` zählen gemeinsam).

```
0 0,6,12,18 * * * /usr/bin/node /PFAD/ZUR/APP/scripts/make-backup.js >> ~/backup.log 2>&1
```

> **Die Falle beim Einrichten:** Cron startet im Heimatverzeichnis, nicht im App-Verzeichnis. Steht
> in der `.env` ein **relativer** Pfad (`DB_PATH=./data/arbeitsdoku.db`), findet ein Programm, das
> von woanders startet, die Datenbank nicht — die App selbst merkt nichts, weil systemd ihr
> Arbeitsverzeichnis setzt. Das Skript löst `.env`-Pfade deshalb gegen das App-Verzeichnis auf.
> Wer es **testet**, testet mit `cd ~ &&` und der Zeile aus dem crontab: Ein Probelauf aus dem
> App-Verzeichnis beweist nur, dass man selbst am richtigen Ort steht.

**Vorhandene Klartext-Sicherungen** stellt ein eigenes Skript um. Es verschlüsselt, entschlüsselt
sofort wieder, vergleicht Byte für Byte — und löscht das Klartext-ZIP **erst danach**. Scheitert
die Rückprobe, bleibt das ZIP unangetastet liegen. Ohne privaten Schlüssel (also auf dem Server)
wird verschlüsselt, aber nichts gelöscht.

```bash
node scripts/backup-altbestand-verschluesseln.js ~/arbeitsdoku-backups --trocken
node scripts/backup-altbestand-verschluesseln.js ~/arbeitsdoku-backups
```

**Die `.env` liegt in der nächtlichen Sicherung — aber nur in einer verschlüsselten.** Ohne sie
bringt ein Restore die Daten zurück, aber nicht die Geheimnisse: `TWOFA_KEY` entschlüsselt die
Zwei-Faktor-Geheimnisse in der Datenbank (ohne ihn kommt niemand mehr an einem zweiten Faktor
vorbei), die `VAPID_`-Schlüssel machen alle Push-Anmeldungen wertlos, `JWT_SECRET` wirft alle
Sitzungen weg. Ist **kein** Empfänger hinterlegt, bleibt die `.env` draußen — eine
Klartext-Sicherung mit allen Schlüsseln darin wäre schlimmer als gar keine. Die Regel steht als
verneinende Zusage in `tests/backup-naechtlich.js`.

Der **Download über die Oberfläche** enthält die `.env` **nicht**, auch verschlüsselt nicht: Er
landet im Browser eines Menschen, nicht in einer abgeschlossenen Kiste.

Auf der Zweitanlage steht in der `.env` zusätzlich der *private* Sicherungsschlüssel
(`BACKUP_SCHLUESSEL`). Er gehört trotzdem **auch** in die Passwortverwaltung — eine Sicherung, deren
einziger Schlüssel nur in ihr selbst liegt, ist keine.

> **Der eine wirklich gefährliche Punkt:** Wer *alle* privaten Schlüssel verliert, verliert die
> gesamte Sicherungs-Historie — endgültig, ohne Hintertür. Der zweite Schlüssel gehört deshalb an
> zwei getrennte Orte, bevor die erste verschlüsselte Sicherung entsteht.

---

## White-Label-Branding

App-Name, Theme-Farbe, Hintergrundfarbe und App-Icon sind über *Einstellungen → App-Branding*
konfigurierbar (Chef/Admin) – **ohne Code-Änderung**.

- **Defaults:** „Arbeitsdoku", grünes Theme, Icon „Uhr mit Haken" auf grünem Verlauf (wie im Werbefilm).
- **Icon-Upload:** PNG/JPG, mind. 256×256 px, beliebiges Seitenverhältnis (wird auf 512×512 quadratisch
  zugeschnitten). Alle PWA-Größen inkl. „maskable" werden automatisch erzeugt.
- **Reset-Button** stellt das Standard-Icon wieder her.
- **Firmenlogo** (*Einstellungen → Firmenlogo*, erscheint im PDF): PNG oder JPG. Die App legt nie die
  hochgeladene Datei ab, sondern schreibt das Bild **neu** — PNG bleibt PNG (Transparenz bleibt), JPG bleibt
  JPG, die längste Seite hat höchstens **1000 px** (kleinere Logos werden nicht vergrößert). Dabei fallen
  alle Zusatzdaten weg, bei Fotos also auch Aufnahmeort und Kamera (EXIF); die Ausrichtung wird vorher
  angewendet. **Der Inhalt zählt, nicht die Endung:** Ein SVG, GIF oder WebP, das sich `logo.png` nennt,
  wird abgelehnt — beim App-Icon genauso. Der Grund: `uploads/` ist der einzige Ordner, den der Server
  **ohne Anmeldung** ausliefert. Ein Logo, das schon hochgeladen ist, bleibt, wie es ist; neu geschrieben
  wird erst beim nächsten Hochladen (Test `logo-upload.js`).
- Nach Branding-Änderungen lädt die App automatisch neu. Bereits als PWA installierte Geräte müssen
  neu installiert werden, damit das neue Icon übernommen wird.

### Impressum & Datenschutz (rechtlich)

Da die App öffentlich erreichbar ist, sind in DE i. d. R. ein **Impressum** (§5 DDG) und eine
**Datenschutzerklärung** (Art. 13 DSGVO) nötig. Beide Texte sind **admin-/chef-konfigurierbar** (nicht
hartkodiert, white-label-tauglich): *Einstellungen → Rechtliches (Impressum & Datenschutz)*.

- Sobald ein Text hinterlegt ist, erscheint der jeweilige Link **auf der Anmeldeseite** (bewusst **ohne Login**
  erreichbar – Impressumspflicht) und **im Menü** (für alle Rollen). Leere Texte blenden den Link aus.
- Öffentlicher Endpunkt `GET /api/legal` (auth-frei) liefert die Texte; die Anzeige ist HTML-escaped
  (kein Rich-Text, XSS-sicher).
- **Hinweis:** Die App stellt nur die technische Möglichkeit bereit. Inhalte (v. a. wegen der Beschäftigten-
  und Krankheitsdaten) sollte der/die Datenschutzbeauftragte bzw. eine Rechtsberatung prüfen und einfügen.

---

## Wie eine neue Fassung bei den Leuten ankommt

Die App ist eine PWA mit Service Worker. Nach einem Deploy erscheint bei den Benutzern das Band
**„Neue Version verfügbar"** mit dem Knopf **„Jetzt aktualisieren"**.

**Von selbst lädt nichts neu.** Ein neuer Service Worker installiert sich still und *wartet*; er
übernimmt erst auf Knopfdruck — oder beim nächsten Start der App. Wer gerade ein Formular ausfüllt,
wird nicht unterbrochen.

**Und wenn doch geladen wird, überlebt die Eingabe.** Beim Neuladen feuert `pagehide`, und daran
hängt die Entwurfs-Sicherung: Offene Formulare wandern in den Gerätespeicher und werden beim
nächsten Öffnen wieder angeboten. (Ein Fall, in dem das greift: Die App ist zweimal offen —
installiert *und* im Browser — und der Knopf wird in einem der beiden gedrückt; dann lädt auch das
andere Fenster neu.)

**Der Knopf tut in jedem Fall etwas Sichtbares.** Er zeigt „Wird geladen …" und lädt notfalls nach
zwei Sekunden selbst neu. Grund: Vorher konnte er stillschweigend wirkungslos bleiben, wenn der
Controller-Wechsel ausblieb — und ein Knopf, der nichts tut, ist schlimmer als einer, der zu viel
tut. Geprüft wird der ganze Weg in `tests/sw-aktualisieren-ui.js`.

> **Beim Ändern dieser Strecke aufpassen:** Der erste Besuch darf **nicht** neu laden. Dort
> übernimmt der Service Worker die offene Seite per `clients.claim()`, was ebenfalls einen
> `controllerchange` auslöst — ein Reload würde dort eine gerade getippte Anmeldung verwerfen.
> Beide Seiten sind zugesichert.

---

## Update auf eine neue Version

```bash
cd arbeitsdoku
git pull
npm install            # falls sich Abhängigkeiten geändert haben
# Dienst neu starten, z. B.:
systemctl --user restart arbeitsdoku
```

Schema-Migrationen laufen **automatisch und abwärtskompatibel** beim Start – eine bestehende
Datenbank wird beim Hochziehen sicher aktualisiert. Trotzdem vor einem Update ein **Backup** ziehen.

> **Nach dem Update nicht mehr erreichbar? (ab November 2026)** Die App lauscht seither nur noch auf
> dem eigenen Rechner. Mit einem Proxy **auf demselben Rechner** ändert sich nichts. Wer sie bisher
> **direkt** über `http://<rechner>:3000` aufgerufen hat oder den Proxy in einem **anderen Container
> bzw. auf einem anderen Rechner** betreibt, trägt einmalig `LISTEN_HOST=0.0.0.0` in die `.env` ein
> und startet den Dienst neu. Der Server sagt es beim Start selbst („Erreichbar nur von diesem
> Rechner …"); die Daten sind davon nicht berührt.

---

## Entwicklung & Tests

| Befehl | Zweck |
|---|---|
| `npm start` | Produktionsbetrieb. |
| `npm run dev` | Dev-Server auf Port `3001` mit separater `data/local.db` und Dev-JWT. |
| `npm run clone-db` | Kopiert eine Datenbank per SSH und anonymisiert alle Passwörter zu `test` (interne Nutzung; Quelle in `.env.deploy`). |
| `node scripts/generate-icons.js` | Erzeugt die Standard-Icons aus `public/icons/source.svg` neu (die maskierbare Fassung aus `source-maskable.svg`, Apple-Symbol und Windows-Kachel randlos). |
| `node scripts/generate-test-index.js` | Schreibt die vollständige Testliste in `tests/README.md` (Beschreibung = erste Kommentarzeile jedes Tests). |
| `node scripts/kollab-buendeln.js` | Baut das Schreibfeld der gemeinsamen Notizen (`public/vendor/kollab.*`) aus den fest versionierten Paketen neu; mit `--pruefen` nur vergleichen. Herkunft und Lizenzen: `public/vendor/HERKUNFT.md`. |

Automatisierte Tests liegen unter `tests/` (Berechnungs-/Logiktests sowie echte Browser-Klick-Tests
mit Puppeteer). **Fast jeder Test startet sich seinen eigenen Server und legt seine eigene Datenbank an.**
Ausnahmen: `browser-absences`, `browser-smoke` und `complex-saldo-versioning` laufen gegen einen
**Dev-Server auf Port 3000** (`PORT=3000 DB_PATH=data/local.db node server.js`, Anmeldung `admin`/`test`).
Er muss laufen — und nach Änderungen am Server-Code **neu gestartet** werden, sonst testen diese drei den
alten Stand.

Die **vollständige Liste aller Tests** steht in [`tests/README.md`](tests/README.md) und wird erzeugt;
`node tests/testliste-vollstaendigkeit.js` schlägt an, sobald sie nicht mehr zum Stand von `tests/`
passt. Warum einzelne Tests so gebaut sind, wie sie gebaut sind, steht in
[`ENTWICKLUNG.md`](ENTWICKLUNG.md).

Ein einzelner Test:

```bash
node tests/pause-beispiele.js
```

Alle nacheinander (dauert gut eine Stunde, zuletzt rund 80 Minuten):

```bash
scripts/suite.sh          # Protokoll: /tmp/arbeitsdoku-suite.log
```

Das Skript nimmt zwei Erfahrungen vorweg. Es **sperrt** mit `flock` — zwei gleichzeitig laufende
Suiten streiten sich um die festen Testports und schreiben in dasselbe Protokoll; einmal meldete
das Ergebnis „248 von 151 durchgelaufen". Und sein **Rückgabecode kommt vom Testergebnis**, nicht
vom letzten Befehl, sonst meldet ein erfolgreicher Lauf „fehlgeschlagen", nur weil die letzte Zeile
eine nicht zutreffende Bedingung war.

Browser-Tests brauchen einmalig `chrome-headless-shell` (Anleitung in
[`tests/README.md`](tests/README.md)). Die Export-Tests der Notizen lesen PDF, Word und ODT wieder ein —
dafür `pdftotext`/`pdffonts` (poppler) und LibreOffice (`soffice`); fehlen sie, prüfen die Tests nur,
dass die Datei kommt, und sagen das.

Tests mit `-prodklon` im Namen arbeiten gegen eine **Kopie** der Produktivdaten unter `/tmp/prodklon.db`
und **überspringen sich, wenn die Kopie fehlt** — die Suite zählt sie dann trotzdem als „ok". Vor einem
Deploy deshalb im Protokoll nach „uebersprungen" suchen. So entsteht die Kopie (die Rohdaten werden nur
gelesen, `scripts/prodklon-vorbereiten.js` setzt alle Passwörter auf `test` und leert die Zwei-Faktor-Daten):

```bash
scp <server>:<pfad>/data/arbeitsdoku.db /tmp/prodklon-frisch-roh.db
node scripts/prodklon-vorbereiten.js /tmp/prodklon-frisch-roh.db /tmp/prodklon.db
```

**Löschen und abhängige Zeilen.** Die Datenbank läuft **ohne Fremdschlüssel-Schutz** — bewusst: `sql.js`
schaltet ihn beim Speichern ohnehin ab, und die `ON DELETE CASCADE`-Angaben im Schema wirken deshalb
**nicht**. Was beim Löschen mit abhängigen Zeilen geschieht, steht an einer Stelle, in `reste.js`: Jeder
Verweis ist dort entweder ein **Anhängsel** (Zuweisung, Merker, Einstellung — ohne Gegenstück sinnlos, geht
mit) oder **Inhalt** (Zeiteinträge, Abwesenheiten, Planungen, Notizen … — bleibt immer). Wer eine Tabelle mit
Anhängseln hart löscht, ruft danach `reste.nachLoeschen(db, '<tabelle>')`; Planungen löscht man nur über
`planungenLoeschen` in `routes/planning.js`. Was beim endgültigen Löschen eines **Kontos** mitgeht, steht in
`konto-loeschen.js`. Als Sicherheitsnetz räumt die App beim Start, beim
Zurückspielen einer Sicherung und einmal am Tag auf, was trotzdem liegen blieb (Audit-Log: „Datenreste
aufgeräumt"). `tests/reste.js` wird rot, sobald eine neue Tabelle einen Verweis hat, der in keiner der beiden
Listen steht, oder ein Lösch-Weg nicht aufräumt.

Technik-Stack: Node.js/Express 5 · `sql.js` (SQLite in WASM) · `pdfkit` (PDF) mit der Schrift aus
`dejavu-fonts-ttf` · `archiver`/`adm-zip` (Sicherungen, Word/ODT) · `sharp` (Bilder) · `bcryptjs` ·
`jsonwebtoken` · `express-rate-limit` · `multer` · `web-push` (Push) · `yjs`/`y-protocols` (gemeinsame
Notizen) · Vanilla-JS-Frontend (kein Framework). Einziger vorgebauter Teil: das Schreibfeld der Notizen
(Quill + Yjs, `public/vendor/kollab.min.js`, fest versioniert und mitgeliefert — neu bauen nur mit
`node scripts/kollab-buendeln.js`).

Für neue Routen gilt Express 5: Regex-Parameter wie `/:id(\d+)` gibt es nicht mehr — Parameter, die eine Zahl sein
müssen, prüft `middleware/nur-zahl.js` (`router.get('/:id', nurZahl('id'), authenticate, …)`; eine Nicht-Zahl gilt als
nicht getroffen und geht an die nächste Route). „Alles übrige" heißt `'/{*rest}'`. Fehlt der Body, ist `req.body`
trotzdem `{}` (eine Zeile in `server.js`). Fehler aus `async`-Routen fängt Express 5 selbst ab.

---

## Fehlerbehebung (FAQ)

**„FATAL: JWT_SECRET ist nicht gesetzt oder zu kurz" beim Start.**
In `.env` muss `JWT_SECRET=` mit mindestens 32 Zeichen gesetzt sein (siehe [Installation](#installation)).

**Port 3000 ist belegt.**
Mit anderem Port starten: `PORT=8080 npm start` (bzw. `PORT` in `.env`/systemd setzen).

**Die App läuft, ist aber von anderen Geräten aus nicht erreichbar („Verbindung abgelehnt").**
Sie lauscht von sich aus nur auf dem eigenen Rechner. Entweder einen Proxy davorsetzen (empfohlen,
siehe [Produktivbetrieb](#produktivbetrieb-server-https-autostart)) oder `LISTEN_HOST=0.0.0.0` in die
`.env` eintragen und neu starten.

**Admin-Passwort vergessen.**
Server stoppen und ein neues Passwort setzen (ersetzt das des Admin-Kontos):
```bash
node -e "const b=require('bcryptjs'),fs=require('fs'),i=require('sql.js'); i().then(S=>{const db=new S.Database(fs.readFileSync('./data/arbeitsdoku.db')); db.run('UPDATE users SET password_hash=? WHERE username=?',[b.hashSync('NeuesPasswort123!',10),'admin']); fs.writeFileSync('./data/arbeitsdoku.db',Buffer.from(db.export())); console.log('Admin-Passwort gesetzt.');});"
```
Danach mit `admin` / `NeuesPasswort123!` anmelden und in der App ändern.

**Mehrfach auf „Speichern" geklickt (langsames Netz) – wird jetzt doppelt angelegt?**
Nein. Die App fängt versehentliches Mehrfach-Speichern app-weit ab: Beim Absenden wird der Speichern-Button
gesperrt, und identische, gleichzeitig laufende Aktionen werden zu **einer** zusammengefasst – es entsteht nur
**ein** Eintrag. Für Planungen greift zusätzlich ein Server-Riegel (identische Planung innerhalb weniger
Sekunden wird nicht doppelt eingefügt), der auch bei Verbindungsabbruch mit automatischem Neuversuch schützt.

**Über-/Minusstunden stimmen nicht.**
Pro Mitarbeiter müssen **Soll-Stunden** hinterlegt sein (*Mitarbeiter → Bearbeiten*). Ohne sie kann
das Stundenkonto nicht korrekt berechnet werden. Man kann **mehrere „Gültig ab"-Einträge** hinterlegen,
wenn sich die Wochenstunden im Laufe der Anstellung ändern – ab dem jeweiligen Datum gilt dann der neue
Wert (Staffelung). Das **früheste „Gültig ab"-Datum** gilt als **Anstellungsbeginn**: davor werden keine
Soll-Stunden gerechnet (keine Minusstunden vor dem Eintritt). Setze das früheste auf den tatsächlichen
Eintrittstag – auch rückwirkend, um Altzeiten korrekt einzurechnen.

**Wie entferne ich einen ausgeschiedenen Mitarbeiter?**
Nicht löschen, sondern **ausstellen**: *Mitarbeiter → Ausstellen*, Austrittsdatum wählen. Der Account
kann sich nicht mehr anmelden, alle Zeiten/Abwesenheiten/Planungen bleiben aber erhalten und werden
für den Anstellungszeitraum weiter in Statistik und PDF berücksichtigt. **Überall, wo Mitarbeiter je Zeitraum
aufgelistet werden** — Statistik (Tag/Woche/Monat/Jahr/Gesamt samt Auswahlknöpfen), Planung, Urlaubsübersicht
(auch als PDF), Abwesenheitskalender, Lohn-Export, PDF-Nachweis-Auswahl —, steht jemand genau dann, wenn er im
gewählten Zeitraum **ganz oder teilweise angestellt** war: im Austrittsjahr also noch (mit „(ausgestellt)"), danach
nicht mehr, und wer neu anfängt, erst ab seinem Beginn. In der Statistik bleibt er außerdem sichtbar, wo er noch
Stunden gebucht hat, damit keine verschwinden. Für Neues (Zeiteintrag, Abwesenheit, Planung) stehen nur aktive
Mitarbeiter zur Wahl. Ausgestellte Mitarbeiter
liegen im *Papierkorb → Mitarbeiter*; dort kann man sie **wiedereinstellen** (Wiedereintrittsdatum;
die Lücke zählt 0 Soll-Stunden – auch mehrfach möglich) oder als Admin **endgültig löschen** (für Testkonten:
entfernt alles, was nur dieser Person gehört, unwiderruflich — gesperrt, sobald sie in einer abgeschlossenen
Abrechnung steht; Einzelheiten unter [🗑️ Papierkorb](#-papierkorb)).

**Warum hat der Admin kein Stundenkonto?**
Das **Admin-Konto** ist ein reines Verwaltungskonto und gilt nicht als Mitarbeiter – es erscheint
nicht in Zeiterfassung, Statistik oder Stundensalden. Nur Mitarbeiter, Chef und Buchhalter führen
ein Stundenkonto. (Beispiel: 13 Konten = 1 Admin + 12 Mitarbeiter-Konten mit Saldo.)

**Ein Gast kommt nicht in die Notiz.**
Was er sieht, sagt den Grund: *„Das Passwort stimmt nicht"* — Tippfehler, oder es wurde inzwischen ein
neues vergeben (dann steht dort *„Das Passwort wurde geändert"*). *„Zu viele falsche Passwörter"* — nach
5 Fehlversuchen 15 Minuten gesperrt; die Eigentümerin hat eine Push-Meldung bekommen und kann mit
„Neues Passwort" sofort entsperren. *„Dieser Zugang ist abgelaufen"* — „Gültig bis" liegt zurück.
*„Gastzugänge sind derzeit abgeschaltet"* — Schalter in den Einstellungen. *„Dieser Link gilt nicht
(mehr)"* — Gast entfernt, Notiz gelöscht oder der Link unvollständig kopiert (der Teil hinter dem `#`
gehört dazu). Ist die Eigentümerin ausgestellt, gelten ihre Gastzugänge ebenfalls nicht mehr.

**Daten weg nach Neuinstallation?**
Die Daten liegen in `data/`, `uploads/`, `storage/`. Beim Klonen/Neuaufsetzen diese Ordner aus dem
Backup zurückspielen.
