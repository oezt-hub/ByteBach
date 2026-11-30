# ByteBach – Wirtschaftsinformatik am Berufskolleg Bachstraße

Interaktives Lernportal für den Grundkurs Wirtschaftsinformatik (Berufliches Gymnasium Wirtschaft und Verwaltung, Jahrgang 12, Schuljahr 2026/27). Alle 44 Blätter aus 12.1 (Java mit BlueJ) und 12.2 (Datenbankentwurf und SQL) sind enthalten. Jede Doppelstunde ist eine Seite mit Situation und Ziel, Einstieg, Information, Aufgaben auf drei Niveaus, Sicherung und Reflexion.

Gedacht für den Unterricht am Lehrerrechner (LFD): Die Lehrkraft zeigt das Portal am Beamer und bearbeitet die interaktiven Aufgaben mit dem Kurs. Die Lernenden bekommen die Word-Fassungen der Blätter in Moodle.

## Was das Portal kann

- **Karte im Stil eines Klassendiagramms:** Jede Reihe ist eine Klasse, jede Doppelstunde eine Methode. 📍 markiert die Doppelstunde dieser Woche.
- **🧭 Reihenplan als Sequenzdiagramm** (Knopf in der Reglerleiste und oben in der Kopfzeile): Haupt-Lernsituation der Reihe mit Handlungsprodukt, jede Doppelstunde als Teil-Lernsituation („Auftrag“ der wheresoft GmbH → Beitrag zum Produkt), Phasen der vollständigen Handlung, Kompetenzen laut Bildungsplan, Schulwoche 1 bis 40 mit Kalenderwoche, „Hier sind wir“.
- **Plan anpassen (Lehrkraft-Modus):** Blätter eine Woche früher oder später legen, „ab hier alles +1 Woche“, Reserveblätter einplanen, „Hier sind wir“ von Hand setzen. Änderungen bleiben auf dem Gerät gespeichert und lassen sich als Datei sichern und laden.
- **Drei Regler pro Blatt:** Niveau (Basis, Standard, Experte), Sprache (einfach: Satzanfänge, Wortspeicher, Hinweise zum Vorgehen; fachlich: Operatoren mit Anforderungsbereich, Fachbegriffe), Umfang (kompakt: Information auf Merke-Kästen und Abbildungen verdichtet; ausführlich: Bonusaufgaben offen).
- **🗄️ SQL-Labor und SQL-Aufgaben:** Eine echte SQL-Datenbank im Browser mit genau den Daten des Startskripts. Sie verhält sich wie SQLite (geprüft an 286 Anweisungen aus den Blättern). Abfragen werden ausgeführt und mit der Musterlösung verglichen, Fehlermeldungen bekommen einen deutschen Hinweis.
- **Interaktive Aufgaben** mit Sofort-Rückmeldung: Lückencode, Wertetabellen, Fehlersuche, Kurzantworten, SQL; offene Aufgaben mit Lösung zum Vergleich und Selbsteinschätzung.
- **Sicherung:** „Das Wichtigste der Stunde“ (alle Merke-Kästen) und Blitzcheck. **Reflexion:** Selbsteinschätzung vorher und nachher, Reflexionsfrage, Exit-Ticket.
- **Lehrkraft-Modus:** Planung, Lernsituation, Kompetenzen, Ablauf, Kopien, Vorbereitung, Stolpersteine, QA-Check nach dem Unterrichtsbeobachtungsbogen NRW, Lösungen.
- **Überprüfung per Klick:** Aufgaben gemischt nach AFB I bis III, Gruppe A und B, Erwartungshorizont mit Teilpunkten, Notenschlüssel wie im Abitur.
- **Abbildungen** zum Vergrößern und Speichern (PNG oder SVG), **Druck und PDF** mit QR-Codes, **QR-Code für den Beamer**, **Word-Download** jedes Blatts.
- **IDs an jeder Stelle** (zum Beispiel `12.2-M09-A4`) für gezielte Änderungswünsche. Ein Klick auf die ID kopiert sie.

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein Repository anlegen (oder das bestehende verwenden).
2. Den **Inhalt** dieses Ordners hochladen (nicht den Ordner selbst): „Add file“ → „Upload files“. Bestehende Dateien werden ersetzt.
3. Unter **Settings → Pages**: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
4. Nach ein bis zwei Minuten ist das Portal unter `https://IHR-NAME.github.io/REPOSITORY/` erreichbar.

**Wichtig:** Ein öffentliches Repository ist für alle lesbar, auch die Lösungen und der Lehrkraft-Modus. Für bewertete Überprüfungen den Test vorher ausdrucken.

## Bilder einfügen

Unter „Bildaufträge“ (Lehrkraft-Modus, Kachel auf der Karte) gibt es die Liste aller Bildaufträge als Word-Datei (`downloads/Bildauftraege.docx`). Jeder Auftrag hat eine feste Bild-ID. Das erzeugte Bild unter genau diesem Namen in den Ordner `img/` legen, zum Beispiel `img/IMG-12.2-M09-01.png`, und neu bauen (oder die Bilder mit ihren IDs an Claude zurückgeben). Das Bild erscheint automatisch an der richtigen Stelle.

## Aufbau und Änderungen

- `data/course.js`: Karte, Reihen, Blätter, Glossar, QA-Kriterien, Notenschlüssel
- `data/plan.js`: 40 Schulwochen, Wochenbelegung, Lernsituationen, Teil-Lernsituationen, vollständige Handlung, Kompetenzen
- `data/12.x-…js`: Inhalte für Lernende, `data/12.x-….lk.js`: nur für die Lehrkraft
- `data/sql_start.js`: Startskript der Datenbank wheresoft, `data/figs.js`: zusätzliche Abbildungen

Quellordner und Werkzeuge (nicht Teil der Website): `tools/convert.py` übernimmt die Blätter aus den Word-Dateien, `tools/make_figs.py` zeichnet die Abbildungen, `tools/bildliste.py` erstellt die Bildliste, `build.py` baut die Website (`python3 build.py`, mit `--moodle` zusätzlich die SCORM-Pakete).
