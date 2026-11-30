/* Jahresplan, Lernsituationen und Kompetenzen.
   - wochen: die 40 Schulwochen des Schuljahres 2026/27 (SW 1–40) mit Kalenderwoche
   - belegung: welches Blatt in welcher Schulwoche liegt (Vorschlag „Stand November 2026“).
     Die Lehrkraft kann das im Reihenplan verschieben; Änderungen bleiben auf dem Gerät gespeichert
     und lassen sich als Datei sichern.
   - lernsituationen: je Reihe eine Haupt-Lernsituation mit Handlungsprodukt
   - schritte: je Blatt die Teil-Lernsituation (Auftrag), der Beitrag zum Ziel und die Phase(n)
     der vollständigen Handlung (1 Informieren/Planen, 2 Entscheiden, 3 Ausführen, 4 Kontrollieren, 5 Bewerten/Reflektieren)
   - kompetenzen: aus dem Bildungsplan Wirtschaftsinformatik GK (Kurshalbjahre 11.2, 12.1, 12.2) */
window.PLAN = {
  schuljahr: "2026/27",
  /* Schulwoche → Kalenderwoche. j = Jahr, hinweis = Besonderheit */
  wochen: [
    { sw: 1, kw: 36, j: 2026 }, { sw: 2, kw: 37, j: 2026 }, { sw: 3, kw: 38, j: 2026 }, { sw: 4, kw: 39, j: 2026 },
    { sw: 5, kw: 40, j: 2026 }, { sw: 6, kw: 41, j: 2026 }, { sw: 7, kw: 42, j: 2026, hinweis: "danach Herbstferien (17.–31.10.)" },
    { sw: 8, kw: 45, j: 2026 }, { sw: 9, kw: 46, j: 2026 }, { sw: 10, kw: 47, j: 2026 }, { sw: 11, kw: 48, j: 2026 },
    { sw: 12, kw: 49, j: 2026 }, { sw: 13, kw: 50, j: 2026 }, { sw: 14, kw: 51, j: 2026 },
    { sw: 15, kw: 52, j: 2026, hinweis: "nur Mo und Di (21./22.12.), dann Weihnachtsferien" },
    { sw: 16, kw: 1, j: 2027, hinweis: "nur Do und Fr (07./08.01.)" },
    { sw: 17, kw: 2, j: 2027 }, { sw: 18, kw: 3, j: 2027 }, { sw: 19, kw: 4, j: 2027 }, { sw: 20, kw: 5, j: 2027 },
    { sw: 21, kw: 6, j: 2027, hinweis: "Halbjahreszeugnisse am 12.02." },
    { sw: 22, kw: 7, j: 2027, hinweis: "Beginn 12.2" }, { sw: 23, kw: 8, j: 2027 }, { sw: 24, kw: 9, j: 2027 }, { sw: 25, kw: 10, j: 2027 },
    { sw: 26, kw: 11, j: 2027, hinweis: "danach Osterferien (22.03.–03.04.)" },
    { sw: 27, kw: 14, j: 2027 }, { sw: 28, kw: 15, j: 2027 }, { sw: 29, kw: 16, j: 2027 }, { sw: 30, kw: 17, j: 2027 },
    { sw: 31, kw: 18, j: 2027, hinweis: "Do 06.05. Himmelfahrt" }, { sw: 32, kw: 19, j: 2027 },
    { sw: 33, kw: 20, j: 2027, hinweis: "Mo 17.05. Pfingstmontag, Di 18.05. beweglicher Ferientag" },
    { sw: 34, kw: 21, j: 2027, hinweis: "Do 27.05. Fronleichnam" },
    { sw: 35, kw: 22, j: 2027 }, { sw: 36, kw: 23, j: 2027 }, { sw: 37, kw: 24, j: 2027 }, { sw: 38, kw: 25, j: 2027 },
    { sw: 39, kw: 26, j: 2027, hinweis: "letzte Unterrichtswoche laut Planung" },
    { sw: 40, kw: 27, j: 2027, hinweis: "Reserve" }
  ],
  ferien: [
    { nach: 7, text: "Herbstferien" }, { nach: 15, text: "Weihnachtsferien" }, { nach: 26, text: "Osterferien" }
  ],
  /* Vorschlag aus den Lösungen („Stand November 2026“). Mehrere Wochen: [w1, w2]. Nicht eingeplant = Reserve. */
  belegung: {
    "12.1-M01": 1, "12.1-M02": 2, "12.1-M03": 3, "12.1-M04": 4, "12.1-M05": 5,
    "12.1-M06": 10, "12.1-M07": 11, "12.1-M08": 12, "12.1-M09": 13, "12.1-S1": 14,
    "12.1-M10": 17, "12.1-R": [17, 21], "12.1-M12": 18, "12.1-M13": 19, "12.1-M11": 20, "12.1-M15": 21,
    "12.1-M17": 22, "12.1-S2": 22,
    "12.2-M01": 23, "12.2-M02": 24, "12.2-M03": 25, "12.2-M04": 26, "12.2-M05": 27, "12.2-M07": 28, "12.2-S1": 29,
    "12.2-M08": 30, "12.2-M09": 31, "12.2-R": [32, 38], "12.2-M10": 32, "12.2-M11": 33, "12.2-M12": 34,
    "12.2-M13": 35, "12.2-M14": 36, "12.2-S2": 37, "12.2-M06": 38, "12.2-P": 39
  },
  wochenNotiz: {
    6: "Verzug gegenüber dem ursprünglichen Plan: Laut „Stand November“ steht der Kurs Mitte November vor Blatt M06/M07.",
    7: "Verzug (siehe SW 6)", 8: "Verzug (siehe SW 6)", 9: "Verzug (siehe SW 6)",
    14: "Klausur 1 (Stoff M01 bis M09). Alle anderen: Selbstlernblatt S1.",
    15: "Zusatzstunde je nach Wochentag: Puffer, Sequenzdiagramm (M14) oder Präsentation (P).",
    16: "Zusatzstunde je nach Wochentag: Puffer, Sequenzdiagramm (M14) oder Präsentation (P).",
    17: "Rückgabe Klausur 1 in den letzten 30 Minuten (Blatt R).",
    20: "Klausur 2 (Stoff M10, M12, M13). Alle anderen bearbeiten M11.",
    21: "Rückgabe Klausur 2 in den letzten 30 Minuten (Blatt R).",
    22: "M17 wandert in die erste Stunde von 12.2. S2 dient als Übungsblatt.",
    29: "Klausur 1 in 12.2 (Stoff M01 bis M05). Alle anderen: Selbstlernblatt S1.",
    37: "Klausur 2 in 12.2 (Stoff M08, M09, M11 bis M14). Alle anderen: Selbstlernblatt S2.",
    40: "Reserve"
  },

  phasen: [
    { nr: 1, kurz: "Informieren", name: "Informieren / Planen" },
    { nr: 2, kurz: "Entscheiden", name: "Entscheiden" },
    { nr: 3, kurz: "Ausführen", name: "Ausführen" },
    { nr: 4, kurz: "Kontrollieren", name: "Kontrollieren" },
    { nr: 5, kurz: "Bewerten", name: "Bewerten / Reflektieren" }
  ],
  /* So verteilen sich die Phasen auch innerhalb jeder Doppelstunde */
  phasenImBlatt: { S: [1], E: [1], I: [1], A: [2, 3], K: [4], R: [5] },

  lernsituationen: {
    "12.1-R1": { titel: "Das erste Rechnungsprogramm der wheresoft GmbH", auftraggeber: "Buchhaltung", produkt: "Rechnungsprogramm 1.0",
      text: "Die Buchhaltung der wheresoft GmbH schreibt jede Rechnung von Hand in einer Textverarbeitung. Die Geschäftsführung beauftragt das Entwicklungsteam mit einem eigenen Java-Programm. Sie steigen neu ins Team ein und setzen das UML-Klassendiagramm der Klasse Rechnung Schritt für Schritt in ein lauffähiges Programm um.",
      ziel: "Ein BlueJ-Projekt mit der Klasse Rechnung: Attribute mit passenden Datentypen, ein Konstruktor und ein Programm, das Rechnungsdaten über die Tastatur einliest, den Bruttobetrag berechnet und alles im Terminal ausgibt." },
    "12.1-R2": { titel: "Menü, Rabatt und Rechnungsliste", auftraggeber: "Buchhaltung", produkt: "Rechnungsverwaltung mit Menü",
      text: "Das Rechnungsprogramm läuft, aber jede Zeile steht im main-Block, der Rabatt muss im Kopf ausgerechnet werden und das Programm endet nach einer Eingabe. Die Buchhaltung wünscht sich ein Menü, das so lange erscheint, bis sie „Beenden“ wählt, und eine automatische Rabattregel für treue Kunden.",
      ziel: "Eine menügesteuerte Rechnungsverwaltung: Methoden mit Parametern und Rückgabewerten, geschützte Attribute mit Gettern und Settern, eine Rabattregel mit if/else if und ein Menü in einer while-Schleife." },
    "12.1-R3": { titel: "Rechnungen mit Kunden und Positionen", auftraggeber: "Buchhaltung und Vertrieb", produkt: "Rechnungen mit Kunden-Objekt und Positionsliste",
      text: "Eine Rechnung kennt ihren Empfänger bisher nur als Text und kann nur einen Betrag speichern. Die Buchhaltung braucht den Ort für den Versand, den vereinbarten Rabatt und beliebig viele Positionen pro Rechnung. Außerdem soll man in der Artikelliste suchen können.",
      ziel: "Klassen, die zusammenarbeiten: Eine Rechnung kennt ein Kunden-Objekt, sammelt ihre Positionen in einer ArrayList, berechnet die Summe mit for-each und die Artikelliste lässt sich durchsuchen und aktualisieren. Der Ablauf ist im Sequenzdiagramm dokumentiert." },
    "12.1-R4": { titel: "Firmenkunden und Privatkunden", auftraggeber: "Vertrieb", produkt: "Kundenhierarchie mit Oberklasse Kunde",
      text: "Die wheresoft GmbH hat Firmenkunden mit Zahlungsziel und Privatkunden mit Newsletter. Ein Kollege hat zwei getrennte Klassen geschrieben und dabei die Hälfte des Codes doppelt. Sie sollen die Redundanz beseitigen, ohne dass eine Kundenart Funktionen verliert.",
      ziel: "Eine Oberklasse Kunde mit den Unterklassen Firmenkunde und Privatkunde: gemeinsame Attribute nur einmal, überschriebene Methoden für die Besonderheiten und eine gemischte Kundenliste." },
    "12.1-R5": { titel: "Eine robuste Rabatt-App mit Fenster", auftraggeber: "Buchhaltung", produkt: "Rabattrechner mit Fenster",
      text: "Tippfehler bringen das Programm zum Absturz, und die Buchhaltung arbeitet ungern im Terminalfenster. Gewünscht ist ein kleiner Rabattrechner mit Eingabefeld, Auswahlliste und Schaltfläche, der bei falschen Eingaben freundlich nachfragt.",
      ziel: "Ein Rabattrechner, der Eingabefehler mit try und catch abfängt und als Fenster mit Dialogen, Auswahlliste und Schaltfläche läuft." },
    "12.1-Q": { titel: "Aus Fehlern lernen und Wissen teilen", auftraggeber: "Entwicklungsteam", produkt: "Fehlerprotokoll und Technik-Tipp",
      text: "Im Entwicklungsteam geht kein Programm ungeprüft raus, und jede Woche stellt jemand einen Technik-Tipp vor. Diese Blätter begleiten das ganze Halbjahr.",
      ziel: "Ein vollständiges Fehlerprotokoll zur Klausur und auf Wunsch eine Präsentation als Zusatzleistung." },
    "12.2-R1": { titel: "Von der Excel-Liste zur Datenbank", auftraggeber: "Geschäftsführung", produkt: "Datenbank wheresoft (3. Normalform)",
      text: "Die Buchhaltung führt alle Rechnungen in einer einzigen großen Liste. Nach dem Umzug der Bäckerei Sonnenschein stehen zwei verschiedene Orte in den Daten, und niemand weiß, welcher stimmt. Die Geschäftsführung beauftragt Sie, die Rechnungsverwaltung als relationale Datenbank zu planen, zu prüfen und anzulegen.",
      ziel: "Ein ER-Modell mit Kardinalitäten, das daraus abgeleitete Relationenmodell in der dritten Normalform und die vier Tabellen kunde, artikel, rechnung und rechnungsposition, angelegt mit CREATE TABLE." },
    "12.2-R2": { titel: "Die Geschäftsführung fragt – die Datenbank antwortet", auftraggeber: "Geschäftsführung", produkt: "SQL-Abfragen für den Monatsbericht",
      text: "Die Datenbank ist angelegt und gefüllt. Jetzt kommen jede Woche neue Wünsche: Daten pflegen, Kunden in Köln finden, Kennzahlen für den Monatsbericht, Umsätze je Kunde, Kunden ohne Rechnung für eine Werbeaktion. Sie beantworten jede Frage mit einer passenden SQL-Anweisung.",
      ziel: "Eine geprüfte Sammlung von SQL-Anweisungen für den Monatsbericht: Datenpflege mit INSERT, UPDATE und DELETE, Abfragen mit Projektion und Selektion, Kennzahlen mit Aggregatfunktionen und GROUP BY sowie Auswertungen über mehrere Tabellen mit INNER JOIN und LEFT JOIN." },
    "12.2-Q": { titel: "Aus Fehlern lernen und Wissen teilen", auftraggeber: "Entwicklungsteam", produkt: "Fehlerprotokoll und Technik-Tipp",
      text: "Das Datenblatt der Datenbank wheresoft liegt immer daneben. Rückgabe und Präsentation begleiten das ganze Halbjahr.",
      ziel: "Ein vollständiges Fehlerprotokoll zur Klausur und auf Wunsch eine Präsentation als Zusatzleistung." }
  },

  /* a = Auftrag (Teil-Lernsituation), b = Beitrag zum Handlungsprodukt, vh = Phasen der vollständigen Handlung, k = Kompetenzen */
  schritte: {
    "12.1-M01": { a: "Rechnungen sollen per Programm entstehen", b: "Klassengerüst Rechnung in BlueJ", vh: [1], k: ["G1", "G2"] },
    "12.1-M02": { a: "Was muss eine Rechnung speichern?", b: "Attribute mit Datentypen", vh: [2], k: ["G1", "G2"] },
    "12.1-M03": { a: "Die Buchhaltung will etwas sehen", b: "Ausgabe des Rechnungskopfs, Bruttobetrag", vh: [3], k: ["G2", "G7"] },
    "12.1-M04": { a: "Beträge selbst eintippen", b: "Eingabe mit dem Scanner", vh: [3], k: ["G7"] },
    "12.1-M05": { a: "Echte Rechnungen erzeugen", b: "Konstruktor und Rechnungs-Objekte", vh: [3], k: ["G3"] },
    "12.1-M06": { a: "Fehlermeldungen der Buchhaltung", b: "Eingabe getestet und berichtigt", vh: [4, 5], k: ["G7"] },
    "12.1-M07": { a: "Ein Menü, das überall gebraucht wird", b: "Methode zeigeMenue()", vh: [1], k: ["G4"] },
    "12.1-M08": { a: "Rabatt und Brutto berechnen lassen", b: "Methoden mit Parametern und Rückgabe", vh: [2, 3], k: ["G4"] },
    "12.1-M09": { a: "Niemand darf den Betrag beliebig ändern", b: "Getter, Setter, private Attribute", vh: [3], k: ["G5", "G4"] },
    "12.1-S1": { a: "Neue Klasse Artikel (Klausurtag)", b: "Grundlagen selbstständig angewendet", vh: [4], k: ["G1", "G3", "G4", "G5", "G7"] },
    "12.1-M10": { a: "3 % Rabatt ab 1000 Euro", b: "Rabattregel mit if und else", vh: [3], k: ["G6"] },
    "12.1-M11": { a: "Rabattstaffel und Menüauswahl", b: "else if, && und ||", vh: [3], k: ["G6"] },
    "12.1-M12": { a: "Das Menü soll wiederkommen", b: "Menü in der while-Schleife", vh: [3, 4], k: ["V5", "G6"] },
    "12.1-M12b": { a: "Ratenplan für die Bäckerei", b: "Zählschleife for", vh: [3, 5], k: ["V5", "G6"] },
    "12.1-M13": { a: "Die Rechnung braucht den Kunden", b: "Assoziation Rechnung – Kunde", vh: [1, 2], k: ["V1"] },
    "12.1-M14": { a: "Was passiert bei r1.anzeigen()?", b: "Ablauf im Sequenzdiagramm", vh: [2], k: ["V2", "V1"] },
    "12.1-M15": { a: "Beliebig viele Positionen", b: "ArrayList und for-each", vh: [3], k: ["V3", "V4", "V5"] },
    "12.1-M16": { a: "Artikel finden und Preise anheben", b: "Suchen und Aktualisieren in Listen", vh: [3, 4], k: ["V5", "V4"] },
    "12.1-S2": { a: "Das Lagerprogramm (Klausurtag)", b: "Auswahl, Schleife und Liste angewendet", vh: [4, 5], k: ["G6", "V4", "V5"] },
    "12.1-M17": { a: "Doppelter Code bei zwei Kundenarten", b: "Oberklasse Kunde, extends", vh: [1, 2, 3], k: ["V6"] },
    "12.1-M18": { a: "Jede Kundenart rechnet anders", b: "Überschreiben, abstrakte Klasse", vh: [3, 4, 5], k: ["V7", "V6"] },
    "12.1-M19": { a: "„zwölf“ statt 12 – Absturz", b: "Eingabefehler mit try und catch", vh: [1, 2, 3], k: ["V9"] },
    "12.1-M20": { a: "Fenster statt Terminal", b: "Rabattrechner mit Fenster", vh: [3, 4, 5], k: ["V8", "V9"] },
    "12.1-R": { a: "Fehlerprotokoll zur Klausur", b: "Berichtigung und Fehleranalyse", vh: [4, 5], k: [] },
    "12.1-P": { a: "Technik-Tipp fürs Team", b: "Präsentation als Zusatzleistung", vh: [1, 2, 3, 4, 5], k: ["U1"] },

    "12.2-M01": { a: "Die Bäckerei ist umgezogen – zweimal?", b: "Redundanz erkannt, Liste in Tabellen zerlegt", vh: [1], k: ["D1", "D2"] },
    "12.2-M02": { a: "Erst der Plan, dann die Tabellen", b: "ER-Diagramm Kunde – Rechnung", vh: [1, 2], k: ["D3"] },
    "12.2-M03": { a: "Viele Artikel auf vielen Rechnungen", b: "Vollständiges ER-Modell mit n:m", vh: [2], k: ["D3"] },
    "12.2-M04": { a: "Die Datenbank kennt nur Tabellen", b: "Relationenmodell nach drei Regeln", vh: [3], k: ["D4", "D2"] },
    "12.2-M05": { a: "Die Riesentabelle des Praktikanten", b: "Tabellen in der 3. Normalform", vh: [4], k: ["D5", "D1"] },
    "12.2-M06": { a: "Die Schulungsverwaltung planen", b: "Ganzer Entwurf selbstständig", vh: [1, 2, 3, 4, 5], k: ["D3", "D4", "D5"] },
    "12.2-M07": { a: "Die Datenbank wirklich bauen", b: "Vier Tabellen mit CREATE TABLE", vh: [3], k: ["D6"] },
    "12.2-S1": { a: "Das Bestellwesen (Klausurtag)", b: "Entwurf an neuem Beispiel geprüft", vh: [4, 5], k: ["D1", "D3", "D4", "D5"] },
    "12.2-M08": { a: "Neuer Kunde, Umzug, Storno", b: "Datenpflege mit INSERT, UPDATE, DELETE", vh: [1, 3], k: ["D7"] },
    "12.2-M09": { a: "Welche Kunden sitzen in Köln?", b: "SELECT mit Projektion und Selektion", vh: [2, 3], k: ["D8"] },
    "12.2-M10": { a: "Sortiert, nach Muster, im Preisbereich", b: "ORDER BY, LIKE, BETWEEN, IN", vh: [3], k: ["D8"] },
    "12.2-M11": { a: "Kennzahlen für den Monatsbericht", b: "COUNT, SUM, AVG, MIN, MAX", vh: [3], k: ["D9"] },
    "12.2-M12": { a: "Zahlen je Kategorie und Kunde", b: "GROUP BY und HAVING", vh: [3], k: ["D9"] },
    "12.2-M13": { a: "Offene Rechnungen mit Firmennamen", b: "INNER JOIN über zwei und drei Tabellen", vh: [3], k: ["D10"] },
    "12.2-M14": { a: "Kunden ohne Rechnung für die Werbung", b: "LEFT JOIN und IS NULL", vh: [3, 4], k: ["D10"] },
    "12.2-S2": { a: "Neue Fragen der Geschäftsführung (Klausurtag)", b: "Alle SQL-Bausteine angewendet", vh: [4, 5], k: ["D7", "D8", "D9", "D10"] },
    "12.2-D": { a: "Die Datenbank auf einen Blick", b: "Datenblatt als Begleiter", vh: [1], k: ["D2"] },
    "12.2-R": { a: "Fehlerprotokoll zur Klausur", b: "Berichtigung und Fehleranalyse", vh: [4, 5], k: [] },
    "12.2-P": { a: "Technik-Tipp fürs Team", b: "Präsentation als Zusatzleistung", vh: [1, 2, 3, 4, 5], k: ["U1"] }
  },

  kompetenzen: {
    G1: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Klasse und Objekt unterscheiden, Attribute mit passenden Datentypen festlegen (Bezug zur Betriebswirtschaft, z. B. Rechnung, Kunde)" },
    G2: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Klassendiagramme mit der UML lesen und erstellen und in einer objektorientierten Programmiersprache implementieren" },
    G3: { hj: "11.2", bereich: "Grundelemente / Erweiterung der Objektorientierung", text: "Konstruktoren (auch mit Parametern) schreiben und Objekte erzeugen" },
    G4: { hj: "11.2", bereich: "Grundelemente der Objektorientierung", text: "Methoden (Operationen) mit Parametern und Rückgabewerten implementieren und aufrufen" },
    G5: { hj: "11.2", bereich: "Erweiterung der Objektorientierung", text: "Sichtbarkeit und Kapselung umsetzen (private Attribute, Getter und Setter)" },
    G6: { hj: "11.2", bereich: "Kontrollstrukturen in Methoden", text: "Sequenz und Auswahlstruktur einsetzen und Abläufe, z. B. mit Struktogrammen, modellieren" },
    G7: { hj: "11.2", bereich: "Implementierung", text: "Werte einlesen und ausgeben, notwendige Typkonvertierungen beachten, Programme testen und Fehler beheben (Debugging)" },
    V1: { hj: "12.1", bereich: "Botschaften zwischen Objekten verschiedener Klassen", text: "Interaktionen zwischen Objekten unterschiedlicher Klassen modellieren und implementieren" },
    V2: { hj: "12.1", bereich: "Botschaften zwischen Objekten verschiedener Klassen", text: "Dynamisches Verhalten mit Sequenzdiagrammen darstellen" },
    V3: { hj: "12.1", bereich: "Objektsammlungen", text: "1..*-Assoziationen im Klassendiagramm modellieren und implementieren" },
    V4: { hj: "12.1", bereich: "Objektsammlungen", text: "Die Objektsammlung ArrayList als dynamische Struktur nutzen" },
    V5: { hj: "12.1", bereich: "Objektsammlungen", text: "Kopfgesteuerte Schleifen (while, for-each) in Verbindung mit ArrayLists einsetzen, z. B. zur Suche oder Aktualisierung einer Liste" },
    V6: { hj: "12.1", bereich: "Generalisierung / Spezialisierung", text: "Vererbung in UML darstellen und Attribute und Methoden vererben, um Redundanzen zu verringern und Wiederverwendbarkeit zu gewährleisten" },
    V7: { hj: "12.1", bereich: "Generalisierung / Spezialisierung", text: "Methoden überschreiben und abstrakte Klassen einsetzen" },
    V8: { hj: "12.1", bereich: "Erweiterte grafische Benutzerschnittstellen", text: "Weitere GUI-Elemente (Dialogfenster, Combobox) nutzen und Ereignisse steuern" },
    V9: { hj: "12.1", bereich: "Erweiterte grafische Benutzerschnittstellen", text: "Eingabefehler mit Ausnahmebehandlung (try und catch) abfangen" },
    D1: { hj: "12.2", bereich: "Datenbankentwurf", text: "Redundanzen und Anomalien der konventionellen Datenspeicherung erkennen und durch redundanzfreie Speicherung vermeiden" },
    D2: { hj: "12.2", bereich: "Datenbankentwurf", text: "Grundelemente einer relationalen Datenbank benennen (Tabelle, Datensatz, Attribut, Primär- und Fremdschlüssel)" },
    D3: { hj: "12.2", bereich: "Datenbankentwurf", text: "Entity-Relationship-Modelle für betriebswirtschaftliche Aufgabenstellungen erstellen (Entitätstypen, Attribute, Beziehungen, Kardinalitäten)" },
    D4: { hj: "12.2", bereich: "Datenbankentwurf", text: "Aus ER-Modellen nach festen Regeln Relationenmodelle ableiten" },
    D5: { hj: "12.2", bereich: "Datenbankentwurf", text: "Relationenmodelle bis zur dritten Normalform normalisieren und unnötige Redundanzen ausschließen" },
    D6: { hj: "12.2", bereich: "Relationenmodell und Realisierung", text: "Relationenmodelle mit einem Datenbankmanagementsystem in physikalische Datenbanken umsetzen (CREATE TABLE)" },
    D7: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Änderungsabfragen (DML) entwickeln: Einfügen (INSERT), Ändern (UPDATE), Löschen (DELETE)" },
    D8: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Auswahlabfragen mit SELECT entwickeln: Projektion und Selektion" },
    D9: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Kennzahlen mit Aggregatfunktionen und Gruppierung ermitteln" },
    D10: { hj: "12.2", bereich: "Abfragen mit SQL", text: "Abfragen über mehrere Tabellen mit INNER JOIN und LEFT JOIN formulieren" },
    U1: { hj: "12", bereich: "übergreifend", text: "Den Softwareentwicklungsprozess (Modellierung und Implementierung) an betriebswirtschaftlichen Aufgabenstellungen anwenden und Ergebnisse präsentieren" }
  }
};
