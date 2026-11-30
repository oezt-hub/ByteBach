/* 12.1-M08 Parameter und Rückgabewerte – Inhalte für Lernende */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M08"] = {
  situation: {
    e: "Die Methode `zeigeRechnungsMenue()` zeigt immer dasselbe an. Die Buchhaltung der wheresoft GmbH braucht aber mehr. Sie will Rechnungszeilen für ganz verschiedene Artikel. Und sie will den Bruttobetrag für jeden Nettobetrag ausrechnen. Dafür müssen Methoden Werte **bekommen** und Ergebnisse **zurückgeben**.",
    s: "Die Methode `zeigeRechnungsMenue()` gibt immer genau dasselbe aus. Die Buchhaltung der wheresoft GmbH braucht mehr: Rechnungszeilen für ganz verschiedene Artikel und eine Berechnung des Bruttobetrags für beliebige Nettobeträge. Methoden müssen dafür Werte entgegennehmen und Ergebnisse zurückliefern.",
    f: "Die parameterlose Methode `zeigeRechnungsMenue()` liefert stets dieselbe Ausgabe. Die Buchhaltung der wheresoft GmbH benötigt jedoch flexible Methoden: Rechnungszeilen für beliebige Artikel und eine Bruttoberechnung für beliebige Nettobeträge. Dazu müssen Methoden über Parameter Eingangswerte übernehmen und über einen Rückgabewert Ergebnisse an den Aufrufer liefern."
  },
  ziel: {
    e: "Am Ende der Stunde können Sie Methoden schreiben, die Werte bekommen und ein Ergebnis zurückgeben. Sie können diese Methoden auch aufrufen.",
    s: "Am Ende der Stunde können Sie Methoden mit Parametern und mit Rückgabewert schreiben und aufrufen.",
    f: "Am Ende der Stunde können Sie Methoden mit Parameterliste und Rückgabetyp implementieren, aufrufen und den Rückgabewert weiterverarbeiten."
  },
  bild: {
    id: "IMG-12.1-M08-01",
    alt: "Ein freundlicher Rechen-Automat: Oben werden ein Preisschild und ein Artikel eingeworfen, unten kommt ein fertiger Beleg heraus.",
    cap: "Eine Methode als Automat: Werte hinein, Ergebnis heraus.",
    prompt: "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In einem kleinen, hellen Büro eines Softwarehauses steht ein freundlicher, kastenförmiger Rechen-Automat mit zwei Einwurfschlitzen oben. Eine junge Buchhalterin wirft in den linken Schlitz eine Karte mit einem Paket-Symbol und in den rechten Schlitz eine Karte mit einem Preisschild-Symbol. Aus der Ausgabeschale unten kommt ein Kassenbon heraus. Pfeile deuten an: hinein und heraus. Die Person ist divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
  },
  ablauf: [{ k: "E", l: "Einstieg", m: 10 }, { k: "I", l: "Information", m: 30 }, { k: "A", l: "Aufgaben", m: 40 }, { k: "K", l: "Sicherung", m: 7 }, { k: "R", l: "Reflexion", m: 3 }],
  ichkann: [
    { e: "Ich kann sagen, was ein [[Parameter]] und was ein [[Argument]] ist.", s: "Ich kann [[Parameter]] und [[Argument|Argumente]] unterscheiden.", f: "Ich kann formale [[Parameter]] und aktuelle Parameter ([[Argument|Argumente]]) unterscheiden." },
    { e: "Ich kann eine Methode mit Werten aufrufen.", s: "Ich kann eine Methode mit Parametern aufrufen.", f: "Ich kann eine Methode signaturgerecht aufrufen." },
    { e: "Ich kann eine Methode schreiben, die ein Ergebnis zurückgibt.", s: "Ich kann eine Methode mit [[Rückgabewert]] schreiben und das Ergebnis weiterverwenden.", f: "Ich kann Methoden mit [[Rückgabetyp]] implementieren und den Rückgabewert weiterverarbeiten." }
  ],
  begriffe: ["Methodenkopf", "Parameter", "Argument", "Rückgabewert", "Rückgabetyp", "void", "return", "Wertetabelle"],

  einstieg: [
    { id: "a", type: "field", lbl: "a", q: "Schreiben Sie den Methodenkopf einer Methode `zeigeKopf` auf, die nichts zurückgibt und keine Werte braucht.", kw: [["static"], ["void"], ["zeigekopf()"]], ph: "public …" },
    { id: "b", type: "field", lbl: "b", q: "Wie rufen Sie diese Methode in der main-Methode auf?", kw: [["zeigekopf()"]], ph: "Aufruf" },
    { id: "c", type: "mc", lbl: "c", q: "Darf eine Methode in eine andere Methode hineingeschrieben werden?", opts: ["Ja, das ist erlaubt.", "Nein. Jede Methode ist ein eigener Codeblock."], a: [1] }
  ],
  einstiegLsg: [{ t: "ul", items: ["a) `public static void zeigeKopf()`", "b) `zeigeKopf();`", "c) Nein. Jede Methode ist ein eigener Codeblock."] }],

  info: [
    { title: "Parameter: Werte an eine Methode übergeben",
      blocks: [
        { t: "code", title: "Rechnungszeilen.java", code: `public class Rechnungszeilen {

    public static void zeigeRechnungszeile(String artikel, double preis) {
        System.out.println(artikel + ": " + preis + " Euro");
    }

    public static void main(String[] args) {
        zeigeRechnungszeile("Kassensystem Start", 350.0);
        zeigeRechnungszeile("Schulung (1 Tag)", 680.0);
        double wartung = 59.0;
        zeigeRechnungszeile("Wartungsvertrag", wartung);
    }
}`, out: "Kassensystem Start: 350.0 Euro\nSchulung (1 Tag): 680.0 Euro\nWartungsvertrag: 59.0 Euro" },
        { t: "fig", key: "kopie", cap: "Beim Aufruf wird jedes Argument in den Parameter an derselben Stelle kopiert." },
        { t: "ul", items: [
          { e: "Ein **[[Parameter]]** ist eine Variable im [[Methodenkopf]]. Er hat einen Datentyp und einen Namen, zum Beispiel `String artikel`. Mehrere Parameter trennt man mit Kommas.",
            s: "Ein **[[Parameter]]** ist eine Variable im [[Methodenkopf]]. Er besteht aus Datentyp und Name: `String artikel`. Mehrere Parameter werden durch Kommas getrennt.",
            f: "Ein **formaler [[Parameter]]** ist eine lokale Variable, die in der Parameterliste des [[Methodenkopf|Methodenkopfs]] deklariert wird (Datentyp und Bezeichner, z. B. `String artikel`). Mehrere Parameter werden durch Kommas getrennt." },
          { e: "Ein **[[Argument]]** ist der Wert, den Sie beim Aufruf mitgeben, zum Beispiel `\"Kassensystem Start\"`. Das Argument kann auch eine Variable sein, wie `wartung`.",
            s: "Ein **[[Argument]]** ist der konkrete Wert beim Aufruf: `\"Kassensystem Start\"`. Das Argument kann auch eine Variable sein, wie `wartung`.",
            f: "Ein **[[Argument]]** (aktueller Parameter) ist der Ausdruck, der beim Aufruf übergeben wird, z. B. das Literal `\"Kassensystem Start\"` oder die Variable `wartung`. Ausgewertet wird jeweils sein Wert." },
          { e: "Beim Aufruf kopiert Java jedes Argument in den passenden Parameter: das erste in den ersten, das zweite in den zweiten.",
            s: "Beim Aufruf wird jedes Argument in den passenden Parameter kopiert: das erste Argument in den ersten Parameter, das zweite in den zweiten.",
            f: "Beim Aufruf wird der Wert jedes Arguments positionsweise in den zugehörigen formalen Parameter kopiert (Wertübergabe, englisch call by value)." }
        ] },
        { t: "box", kind: "merke", x: { e: "Die Argumente müssen genau zu den Parametern passen: gleiche Anzahl, gleiche Reihenfolge, passender Datentyp.", s: "Anzahl, Reihenfolge und Datentyp der Argumente müssen genau zu den Parametern passen.", f: "Anzahl, Reihenfolge und Datentypen der Argumente müssen der [[Signatur]] der Methode entsprechen." } },
        { t: "box", kind: "schritt", n: [1], title: "Schritt für Schritt: einen Aufruf lesen", ordered: true, items: ["Suchen Sie den Methodennamen, zum Beispiel `zeigeRechnungszeile`.", "Zählen Sie die Argumente in den Klammern von links nach rechts.", "Ordnen Sie jedes Argument dem Parameter an derselben Stelle im Methodenkopf zu.", "Prüfen Sie: Passt der Datentyp? Text gehört zu `String`, eine Kommazahl zu `double`."] },
        { t: "box", kind: "profi", n: [3], items: ["**Wertübergabe:** Java kopiert immer den Wert. Ändert die Methode ihren Parameter, bleibt die Variable beim Aufrufer unverändert.", "**Überladen:** Zwei Methoden dürfen gleich heißen, wenn sich ihre Parameterlisten unterscheiden, zum Beispiel `zeigeRechnungszeile(String artikel, double preis)` und `zeigeRechnungszeile(String artikel, double preis, int menge)`. Java wählt anhand der Argumente die passende Methode."] }
      ] },
    { title: "Rückgabewert: ein Ergebnis zurückliefern",
      blocks: [
        { t: "p", x: { e: "Manche Methoden sollen nichts anzeigen. Sie sollen etwas ausrechnen und das Ergebnis zurückgeben. Dann steht im Methodenkopf nicht `void`, sondern der Datentyp des Ergebnisses.", s: "Manche Methoden sollen nichts ausgeben, sondern etwas ausrechnen und das Ergebnis zurückgeben. Dann steht im Methodenkopf statt `void` der Datentyp des Ergebnisses.", f: "Soll eine Methode einen Wert berechnen und an den Aufrufer liefern, wird im Methodenkopf anstelle von `void` der [[Rückgabetyp]] angegeben." } },
        { t: "code", title: "Preisrechner.java", code: `public class Preisrechner {

    public static double berechneBrutto(double netto) {
        double brutto = netto * 1.19;
        return brutto; // Ergebnis zurückgeben
    }

    public static void main(String[] args) {
        double ergebnis = berechneBrutto(100.0); // Rückgabewert speichern
        System.out.println("Brutto: " + ergebnis + " Euro");

        System.out.println("Brutto: " + berechneBrutto(200.0) + " Euro"); // direkt ausgeben
    }
}`, out: "Brutto: 119.0 Euro\nBrutto: 238.0 Euro" },
        { t: "fig", key: "sprung", cap: "Sprung in die Methode und Rücksprung mit dem Ergebnis." },
        { t: "ul", items: [
          { e: "Der Datentyp vor dem Methodennamen heißt **[[Rückgabetyp]]**. Hier ist es `double`.", s: "Der Datentyp vor dem Methodennamen heißt **[[Rückgabetyp]]**. Hier ist es `double`.", f: "Der Datentyp vor dem Bezeichner der Methode ist der **[[Rückgabetyp]]**, hier `double`." },
          { e: "`return` gibt den Wert zurück. Danach ist die Methode sofort zu Ende.", s: "`return` gibt den Wert zurück und beendet die Methode sofort.", f: "Die Anweisung `return` liefert den Wert des Ausdrucks an den Aufrufer und beendet die Ausführung der Methode unmittelbar." },
          { e: "Das Ergebnis kommt an der Stelle an, wo die Methode aufgerufen wurde. Dort müssen Sie etwas damit tun: speichern, ausgeben oder weiterrechnen.", s: "Der Rückgabewert landet an der Stelle des Aufrufs. Dort muss etwas mit ihm geschehen: in einer Variablen speichern, ausgeben oder damit weiterrechnen.", f: "Der Methodenaufruf ist ein Ausdruck, der zum Rückgabewert ausgewertet wird. Dieser wird zugewiesen, ausgegeben oder in einem weiteren Ausdruck verwendet." }
        ] },
        { t: "box", kind: "merke", x: { e: "Steht `void` im Methodenkopf, gibt es kein Ergebnis. Steht dort ein Datentyp, muss die Methode mit `return` einen Wert von genau diesem Datentyp zurückgeben.", s: "Steht im Methodenkopf `void`, gibt es keinen Rückgabewert. Steht dort ein Datentyp, muss die Methode mit `return` einen Wert dieses Datentyps zurückgeben.", f: "Bei `void` gibt es keinen Rückgabewert. Bei jedem anderen Rückgabetyp muss jeder mögliche Ablauf der Methode mit `return` und einem typkompatiblen Wert enden." } },
        { t: "box", kind: "achtung", x: "Die Zeile `berechneBrutto(100.0);` allein ist für Java kein Fehler. Das Ergebnis wird aber nirgends gespeichert und geht verloren." },
        { t: "box", kind: "profi", n: [3], items: ["Eine `int`-Zahl darf zurückgegeben werden, wenn der Rückgabetyp `double` ist. Java wandelt sie automatisch um. Umgekehrt meldet BlueJ einen Fehler, weil Nachkommastellen verloren gingen.", "Auch eine `void`-Methode darf `return;` (ohne Wert) enthalten, um vorzeitig zu enden."] }
      ] },
    { title: "Der Ablauf in der Wertetabelle",
      blocks: [
        { t: "p", x: "Was passiert bei der Zeile `double ergebnis = berechneBrutto(100.0);`?" },
        { t: "table", head: ["Schritt", "netto", "brutto", "ergebnis"], mono: [1, 2, 3], rows: [
          ["Aufruf: 100.0 wird in den Parameter `netto` kopiert", "100.0", "–", "–"],
          ["`double brutto = netto * 1.19;`", "100.0", "119.0", "–"],
          ["`return brutto;` Rücksprung in die main-Methode, der Wert 119.0 wird in `ergebnis` gespeichert", "–", "–", "119.0"]] },
        { t: "p", x: { e: "Die Variablen `netto` und `brutto` gibt es nur, solange die Methode läuft. Danach sind sie weg.", s: "Die Variablen `netto` und `brutto` gibt es nur, solange die Methode läuft. Danach sind sie verschwunden.", f: "`netto` und `brutto` sind lokale Variablen: Ihr Gültigkeitsbereich ist der Methodenrumpf, ihre Lebensdauer endet mit dem Rücksprung." } }
      ] },
    { title: "Zwei Arten von Methoden im Vergleich",
      blocks: [
        { t: "table", head: ["", "void-Methode: **tut etwas**", "Methode mit Rückgabewert: **liefert etwas**"], rows: [
          ["Methodenkopf", "`public static void zeigeRechnungszeile(…)`", "`public static double berechneBrutto(…)`"],
          ["im Rumpf", "zum Beispiel eine Ausgabe", "`return` mit einem Wert"],
          ["Aufruf", "als eigene Anweisung:\n`zeigeRechnungszeile(\"Schulung (1 Tag)\", 680.0);`", "rechts vom Gleichheitszeichen oder in einer Ausgabe:\n`double b = berechneBrutto(100.0);`"]] },
        { t: "box", kind: "schritt", n: [1], title: "Schritt für Schritt: eine Methode mit Rückgabewert schreiben", ordered: true, items: ["Was soll herauskommen? Der Datentyp des Ergebnisses wird der Rückgabetyp, zum Beispiel `double`.", "Was braucht die Methode? Das werden die Parameter, zum Beispiel `double netto`.", "Im Rumpf rechnen Sie das Ergebnis aus.", "Am Ende steht `return` mit dem Ergebnis."] },
        { t: "box", kind: "bluej", x: "Auch Methoden mit Parametern können Sie per Rechtsklick auf die Klasse testen. BlueJ fragt in einem Fenster nach den Argumenten. Bei einer Methode mit Rückgabewert zeigt BlueJ das Ergebnis in einem eigenen Fenster an." }
      ] }
  ],

  aufgaben: [
    { id: "A1", nr: "1", tier: "basis", title: "Parameter und Argument unterscheiden", afb: "I", min: 4,
      x: "Gegeben sind ein Methodenkopf und ein Aufruf.",
      blocks: [{ t: "code", code: "public static void zeigeSkonto(double betrag, int prozent)\n\nzeigeSkonto(1190.0, 2);" }],
      items: [
        { id: "a", type: "field", lbl: "a", q: "Wie heißen die Parameter?", kw: [["betrag"], ["prozent"]] },
        { id: "b", type: "field", lbl: "b", q: "Welche Argumente werden übergeben?", kw: [["1190"], ["2"]] },
        { id: "c", type: "field", lbl: "c", q: "Welchen Wert hat `prozent`, während die Methode läuft?", num: 2 }],
      hints: ["Parameter stehen im Methodenkopf, jeweils mit ihrem Datentyp davor.", "Argumente stehen beim Aufruf in den runden Klammern. Das erste Argument gehört zum ersten Parameter."],
      solution: [{ t: "p", x: "a) `betrag` und `prozent`. b) `1190.0` und `2`. c) `2`. Das erste Argument wird in den ersten Parameter kopiert, das zweite in den zweiten." }] },

    { id: "A2", nr: "2", tier: "basis", title: "Ausgabe vorhersagen", afb: "I", min: 3,
      blocks: [{ t: "code", title: "Gruss.java", code: `public class Gruss {

    public static void begruesse(String firma) {
        System.out.println("Guten Tag, " + firma + "!");
    }

    public static void main(String[] args) {
        begruesse("Bäckerei Sonnenschein");
        begruesse("Zweirad Kettenblatt");
    }
}` }],
      items: [{ id: "a", type: "predict", q: "Was erscheint im Terminal? Schreiben Sie jede Ausgabezeile in eine eigene Zeile.", lines: ["Guten Tag, Bäckerei Sonnenschein!", "Guten Tag, Zweirad Kettenblatt!"] }],
      hints: ["Die Methode wird zweimal aufgerufen. Jeder Aufruf erzeugt eine Zeile.", "Setzen Sie für `firma` jeweils das Argument ein: \"Guten Tag, \" + firma + \"!\""],
      solution: [{ t: "out", x: "Guten Tag, Bäckerei Sonnenschein!\nGuten Tag, Zweirad Kettenblatt!" }, { t: "p", x: "Zwei Aufrufe, also zwei Zeilen. Für `firma` wird jeweils das Argument eingesetzt." }] },

    { id: "A3", nr: "3", tier: "basis", title: "Lückencode", afb: "I", min: 6, core: false,
      x: "Die Methode berechnet den Nettobetrag aus Menge und Einzelpreis. Ergänzen Sie die fünf Lücken.",
      items: [{ id: "a", type: "gaps", code: `public static ⟦⟧ berechneNetto(int menge, double einzelpreis) {
    double netto = menge * ⟦⟧;
    ⟦⟧ netto;
}

public static void main(String[] args) {
    double betrag = berechneNetto(3, ⟦⟧); // 3 Stück zu je 59.0 Euro
    System.out.println("Netto: " + ⟦⟧ + " Euro");
}`, gaps: [["double"], ["einzelpreis"], ["return"], ["59.0", "59"], ["betrag"]] }],
      hints: ["Die Methode liefert eine Kommazahl. Welcher Datentyp gehört dann vor den Methodennamen?", "Vor `netto;` fehlt das Schlüsselwort, das einen Wert zurückgibt. In der Ausgabe steht die Variable, in der das Ergebnis gespeichert wurde."],
      solution: [{ t: "p", x: "Die Lücken der Reihe nach: `double`, `einzelpreis`, `return`, `59.0`, `betrag`." }, { t: "code", out: "Netto: 177.0 Euro", code: `public class Nettorechner {

    public static double berechneNetto(int menge, double einzelpreis) {
        double netto = menge * einzelpreis;
        return netto;
    }

    public static void main(String[] args) {
        double betrag = berechneNetto(3, 59.0); // 3 Stück zu je 59.0 Euro
        System.out.println("Netto: " + betrag + " Euro");
    }
}` }, { t: "p", x: "Die Methode liefert eine Kommazahl, deshalb ist der Rückgabetyp `double`. Der Rückgabewert wird in `betrag` gespeichert und dann ausgegeben." }] },

    { id: "A4", nr: "4", tier: "standard", title: "Wertetabelle", afb: "II", min: 7,
      x: "Die Methode berechnet einen Rabatt in Euro. Füllen Sie die Tabelle für die drei Aufrufe aus.",
      blocks: [{ t: "code", code: `public static double berechneRabatt(double betrag, double prozent) {
    double rabatt = betrag * prozent / 100;
    return rabatt;
}` }],
      items: [{ id: "a", type: "trace", head: ["Aufruf", "betrag", "prozent", "rabatt", "Rückgabewert"], rows: [
        ["berechneRabatt(200.0, 10.0)", "200.0", "10.0", "20.0", "20.0"],
        ["berechneRabatt(1000.0, 3.0)", "1000.0", "3.0", "30.0", "30.0"],
        ["berechneRabatt(59.0, 0.0)", "59.0", "0.0", "0.0", "0.0"]] }],
      hints: ["Kopieren Sie die Argumente der Reihe nach in `betrag` und `prozent`.", "Rechnen Sie `betrag * prozent / 100`. Beispiel: 200.0 · 10.0 / 100 = 20.0. Der Rückgabewert ist der Wert von `rabatt`."],
      solution: [{ t: "table", head: ["Aufruf", "betrag", "prozent", "rabatt", "Rückgabewert"], mono: [0, 1, 2, 3, 4], rows: [["berechneRabatt(200.0, 10.0)", "200.0", "10.0", "20.0", "20.0"], ["berechneRabatt(1000.0, 3.0)", "1000.0", "3.0", "30.0", "30.0"], ["berechneRabatt(59.0, 0.0)", "59.0", "0.0", "0.0", "0.0"]] }, { t: "p", x: "Bei jedem Aufruf bekommen die Parameter neue Werte. Die Rechnung im Rumpf bleibt gleich." }] },

    { id: "A5", nr: "5", tier: "standard", title: "Fehlersuche", afb: "II", min: 8,
      x: "Das Programm enthält vier Fehler. Markieren Sie die Zeilen und notieren Sie zu jedem Fehler die Korrektur.",
      items: [
        { id: "a", type: "bugs", lines: ["public class Fehler {", "    public static void berechneBrutto(double netto) {", "        return netto * 1.19;", "    }", "    public static double berechneSkonto(double betrag) {", "        double skonto = betrag * 0.02;", "    }", "    public static void main(String[] args) {", "        double brutto = berechneBrutto(\"100.0\");", "        double skonto = berechneSkonto(1190.0, 2);", "    }", "}"],
          errors: { "2|3": "Rückgabetyp void, aber return mit Wert", "5|6|7": "Rückgabetyp double, aber kein return", "9": "Text statt Kommazahl", "10": "zwei Argumente, aber nur ein Parameter" } },
        { id: "b", type: "open", q: "Notieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.", ph: "Zeile 2: …", core: false }],
      hints: ["Vergleichen Sie bei jeder Methode: Passt der Rückgabetyp im Kopf zum `return` im Rumpf?", "Prüfen Sie bei jedem Aufruf die Anzahl und den Datentyp der Argumente. Ein Wert in Anführungszeichen ist ein Text."],
      solution: [{ t: "ul", items: ["**Zeile 2:** Die Methode gibt einen Wert zurück, im Kopf steht aber `void`. Richtig: `public static double berechneBrutto(double netto)`.", "**Zeilen 5 bis 7:** Der Rückgabetyp ist `double`, es fehlt aber `return skonto;`.", "**Zeile 9:** Das Argument `\"100.0\"` ist ein Text. Der Parameter erwartet eine Kommazahl: `100.0` ohne Anführungszeichen.", "**Zeile 10:** Es werden zwei Argumente übergeben, die Methode hat aber nur einen Parameter. Richtig: `berechneSkonto(1190.0)`."] },
        { t: "code", out: "119.0 und 23.8", code: `public class Fehler {
    public static double berechneBrutto(double netto) {
        return netto * 1.19;
    }
    public static double berechneSkonto(double betrag) {
        double skonto = betrag * 0.02;
        return skonto;
    }
    public static void main(String[] args) {
        double brutto = berechneBrutto(100.0);
        double skonto = berechneSkonto(1190.0);
        System.out.println(brutto + " und " + skonto);
    }
}` }] },

    { id: "A6", nr: "6", tier: "standard", title: "Rabattrechner programmieren", afb: "II", min: 13, pc: true, pa: true,
      x: { e: "Schreiben Sie die Klasse `Rabattrechner`. Sie enthält die Methode `berechneRabatt` aus Aufgabe 4 und eine main-Methode. Die main-Methode liest mit dem Scanner zwei Zahlen ein: den Rechnungsbetrag und den Rabatt in Prozent. Dann ruft sie die Methode auf. Am Ende gibt sie den Rabatt und den Endbetrag aus.",
        s: "Schreiben Sie die Klasse `Rabattrechner` mit der Methode `berechneRabatt` aus Aufgabe 4 und einer main-Methode. Die main-Methode liest mit dem Scanner den Rechnungsbetrag und den Rabatt in Prozent ein. Sie ruft die Methode auf und gibt den Rabatt und den Endbetrag aus.",
        f: "Implementieren Sie die Klasse `Rabattrechner` mit der Methode `berechneRabatt` aus Aufgabe 4. Die main-Methode liest Rechnungsbetrag und Rabattsatz über einen `Scanner` ein, ruft `berechneRabatt` auf und gibt Rabatt und Endbetrag aus." },
      items: [
        { id: "p", type: "parsons", n: [1], q: "Bringen Sie die Zeilen in die richtige Reihenfolge. Nutzen Sie die Pfeile.", lines: [
          "import java.util.Scanner;", "public class Rabattrechner {", "    public static double berechneRabatt(double betrag, double prozent) {", "        double rabatt = betrag * prozent / 100;", "        return rabatt;", "    }",
          "    public static void main(String[] args) {", "        Scanner scanner = new Scanner(System.in);", "        System.out.println(\"Rechnungsbetrag in Euro:\");", "        double betrag = scanner.nextDouble();",
          "        System.out.println(\"Rabatt in Prozent:\");", "        double prozent = scanner.nextDouble();", "        double rabatt = berechneRabatt(betrag, prozent);", "        double endbetrag = betrag - rabatt;",
          "        System.out.println(\"Rabatt: \" + rabatt + \" Euro\");", "        System.out.println(\"Endbetrag: \" + endbetrag + \" Euro\");", "        scanner.close();", "    }", "}"] },
        { id: "c", type: "code", n: [2, 3], q: "Schreiben Sie den Code. Testen Sie ihn danach in BlueJ.", starter: `import java.util.Scanner;

public class Rabattrechner {

    // Methode berechneRabatt aus Aufgabe 4


    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

    }
}`, out: "Rechnungsbetrag in Euro:\n> 1000,0\nRabatt in Prozent:\n> 3,0\nRabatt: 30.0 Euro\nEndbetrag: 970.0 Euro",
          checks: [
            { re: "public\\s+static\\s+double\\s+berechneRabatt\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)", ok: "Methodenkopf von berechneRabatt passt", bad: "Methodenkopf fehlt oder passt nicht: public static double berechneRabatt(double betrag, double prozent)" },
            { re: "return\\s+[^;]+;", ok: "return ist vorhanden", bad: "Die Methode braucht ein return mit dem Rabatt" },
            { re: "nextDouble\\s*\\(\\s*\\)[\\s\\S]*nextDouble\\s*\\(\\s*\\)", ok: "zwei Eingaben mit nextDouble()", bad: "Lesen Sie zwei Zahlen mit scanner.nextDouble() ein" },
            { re: "berechneRabatt\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)\\s*;", ok: "Aufruf von berechneRabatt mit zwei Argumenten", bad: "Rufen Sie berechneRabatt in main mit zwei Argumenten auf und speichern Sie das Ergebnis" },
            { re: "println\\s*\\(\\s*\"Endbetrag", ok: "Ausgabe des Endbetrags", bad: "Geben Sie den Endbetrag aus: \"Endbetrag: \" + … + \" Euro\"" }] }],
      hints: ["Übernehmen Sie die Methode `berechneRabatt` aus Aufgabe 4 fast wörtlich. Sie steht in der Klasse, aber außerhalb von main.", "In main: zwei Werte mit `scanner.nextDouble()` einlesen, dann `double rabatt = berechneRabatt(betrag, prozent);`. Der Endbetrag ist `betrag - rabatt`."],
      solution: [{ t: "code", title: "Rabattrechner.java", code: `import java.util.Scanner;

public class Rabattrechner {

    public static double berechneRabatt(double betrag, double prozent) {
        double rabatt = betrag * prozent / 100;
        return rabatt;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Rechnungsbetrag in Euro:");
        double betrag = scanner.nextDouble();
        System.out.println("Rabatt in Prozent:");
        double prozent = scanner.nextDouble();

        double rabatt = berechneRabatt(betrag, prozent);
        double endbetrag = betrag - rabatt;

        System.out.println("Rabatt: " + rabatt + " Euro");
        System.out.println("Endbetrag: " + endbetrag + " Euro");
        scanner.close();
    }
}`, out: "Rechnungsbetrag in Euro:\n> 1000,0\nRabatt in Prozent:\n> 3,0\nRabatt: 30.0 Euro\nEndbetrag: 970.0 Euro" },
        { t: "p", x: "Die Variablen in main dürfen genauso heißen wie die Parameter der Methode. Es sind trotzdem verschiedene Variablen. Beim Aufruf werden nur die Werte kopiert." }] },

    { id: "A7", nr: "7", tier: "experte", title: "Methoden verketten", afb: "II", min: 6,
      blocks: [{ t: "code", code: `public static double zieheRabattAb(double betrag, double prozent) {
    return betrag - betrag * prozent / 100;
}

public static double berechneBrutto(double netto) {
    return netto * 1.19;
}` }],
      items: [
        { id: "a", type: "field", lbl: "a", q: "Welchen Wert liefert `zieheRabattAb(1000.0, 10.0)`?", num: 900 },
        { id: "b", type: "field", lbl: "b", q: "Welchen Wert liefert `berechneBrutto(zieheRabattAb(1000.0, 10.0))`?", num: 1071 },
        { id: "c", type: "open", lbl: "c", q: "Beschreiben Sie, in welcher Reihenfolge Java rechnet.", core: false },
        { id: "d", type: "check", lbl: "d", q: "Überprüfen Sie Ihr Ergebnis in BlueJ.", list: ["Beide Methoden in BlueJ übernommen und den verketteten Aufruf getestet."], core: false }],
      hints: ["Rechnen Sie zuerst den inneren Aufruf aus: 1000.0 − 1000.0 · 10.0 / 100.", "Das Ergebnis des inneren Aufrufs wird zum Argument des äußeren Aufrufs: 900.0 · 1.19."],
      solution: [{ t: "p", x: "a) `900.0`. b) `1071.0`. c) Java rechnet von innen nach außen: Zuerst wird `zieheRabattAb(1000.0, 10.0)` ausgeführt und liefert 900.0. Dieser Wert wird als Argument an `berechneBrutto` übergeben: 900.0 · 1.19 = 1071.0." }] },

    { id: "A8", nr: "8", tier: "experte", title: "Eine Methode gibt wahr oder falsch zurück", afb: "III", min: 8, pc: true,
      x: "Ab 1000 Euro spricht die wheresoft GmbH von einem Großauftrag. Schreiben Sie die Methode `istGrossauftrag`. Sie bekommt einen Betrag und gibt einen Wahrheitswert zurück. Testen Sie die Methode mit 1250.0 und mit 89.5.",
      items: [
        { id: "c", type: "code", starter: "public static boolean istGrossauftrag(double betrag) {\n    \n}", checks: [
          { re: "public\\s+static\\s+boolean\\s+istGrossauftrag\\s*\\(\\s*double\\s+\\w+\\s*\\)", ok: "Methodenkopf mit Rückgabetyp boolean", bad: "Methodenkopf: public static boolean istGrossauftrag(double betrag)" },
          { re: "return[\\s\\S]*>=\\s*1000", ok: "Vergleich mit >= 1000", bad: "„Ab 1000 Euro“ heißt: 1000 gehört dazu. Welcher Vergleichsoperator passt?" }] },
        { id: "m", type: "mc", lbl: "Grenzfall", q: "Was liefert Ihre Methode für genau `1000.0`?", opts: ["true", "false"], a: [0] }],
      hints: ["Der Vergleich `betrag >= 1000.0` ergibt schon `true` oder `false`. Diesen Wert können Sie direkt zurückgeben.", "`return betrag >= 1000.0;` Testen Sie in main mit `System.out.println(istGrossauftrag(1250.0));`"],
      solution: [{ t: "code", title: "Auftrag.java", code: `public class Auftrag {

    public static boolean istGrossauftrag(double betrag) {
        return betrag >= 1000.0;
    }

    public static void main(String[] args) {
        System.out.println(istGrossauftrag(1250.0));
        System.out.println(istGrossauftrag(89.5));
    }
}`, out: "true\nfalse" }, { t: "p", x: "Der Rückgabetyp ist `boolean`. Der Vergleich ergibt `true` oder `false`, dieser Wert wird direkt zurückgegeben. Genau 1000.0 ist schon ein Großauftrag, deshalb `>=` und nicht `>`." }] },

    { id: "Z1", nr: "Z", tier: "zusatz", title: "Skonto-Rechner", afb: "II", min: 10, pc: true,
      x: "Zahlt ein Kunde innerhalb von 10 Tagen, darf er 2 % Skonto abziehen. Schreiben Sie die Methode `berechneSkonto(double betrag, double prozent)`, die das Skonto in Euro zurückgibt. Berechnen Sie damit in main den Zahlbetrag für eine Rechnung über 1190.0 Euro.",
      items: [
        { id: "a", type: "field", lbl: "a", q: "Wie viel Skonto in Euro ergibt sich bei 1190.0 Euro und 2 %?", num: 23.8 },
        { id: "b", type: "field", lbl: "b", q: "Wie hoch ist der Zahlbetrag?", num: 1166.2 },
        { id: "c", type: "code", lbl: "c", q: "Schreiben Sie die Methode und die main-Methode.", starter: "public class Skontorechner {\n\n}", checks: [
          { re: "public\\s+static\\s+double\\s+berechneSkonto\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)", ok: "Methodenkopf passt", bad: "Methodenkopf: public static double berechneSkonto(double betrag, double prozent)" },
          { re: "return\\s+[^;]+;", ok: "return vorhanden", bad: "return fehlt" },
          { re: "berechneSkonto\\s*\\(\\s*1190(\\.0)?\\s*,\\s*2(\\.0)?\\s*\\)", ok: "Aufruf mit 1190.0 und 2", bad: "Rufen Sie berechneSkonto(1190.0, 2.0) auf" }] }],
      hints: ["Skonto = Betrag · Prozent / 100. Der Zahlbetrag ist der Betrag minus Skonto."],
      solution: [{ t: "code", code: `public class Skontorechner {

    public static double berechneSkonto(double betrag, double prozent) {
        return betrag * prozent / 100;
    }

    public static void main(String[] args) {
        double betrag = 1190.0;
        double skonto = berechneSkonto(betrag, 2.0);
        System.out.println("Skonto: " + skonto + " Euro");
        System.out.println("Zahlbetrag: " + (betrag - skonto) + " Euro");
    }
}`, out: "Skonto: 23.8 Euro\nZahlbetrag: 1166.2 Euro" }] }
  ],

  quiz: [
    { type: "mc", q: "Im Methodenkopf `public static double berechneBrutto(double netto)` ist `netto` …", opts: ["ein Argument", "ein Parameter", "der Rückgabewert", "der Rückgabetyp"], a: [1], expl: "`netto` steht im Methodenkopf mit Datentyp davor. Das ist ein Parameter." },
    { type: "mc", q: "Welcher Methodenkopf passt zum Aufruf `zeigeSkonto(1190.0, 2);`?", opts: ["`public static void zeigeSkonto(double betrag)`", "`public static void zeigeSkonto(int prozent, double betrag)`", "`public static void zeigeSkonto(double betrag, int prozent)`", "`public static void zeigeSkonto(String betrag, int prozent)`"], a: [2], expl: "Zwei Argumente: zuerst eine Kommazahl, dann eine ganze Zahl. Anzahl, Reihenfolge und Datentyp müssen passen." },
    { type: "field", q: "Welchen Wert liefert `berechneRabatt(500.0, 4.0)` aus Aufgabe 4?", num: 20, expl: "500.0 · 4.0 / 100 = 20.0" },
    { type: "mc", q: "Was passiert bei `return`?", opts: ["Die Methode gibt den Wert zurück und endet sofort.", "Der Wert wird im Terminal ausgegeben.", "Die Methode startet von vorne.", "Das ganze Programm wird beendet."], a: [0], expl: "`return` liefert den Wert an die Stelle des Aufrufs und beendet die Methode. Ausgegeben wird dabei nichts." },
    { type: "mc", q: "Welche Aufrufe von `public static double berechneBrutto(double netto)` sind sinnvoll? (mehrere richtig)", opts: ["`double b = berechneBrutto(80.0);`", "`System.out.println(berechneBrutto(80.0));`", "`berechneBrutto(\"80.0\");`", "`double b = berechneBrutto(80.0, 19.0);`"], a: [0, 1], expl: "Das Ergebnis wird gespeichert oder ausgegeben. Ein Text als Argument und zwei Argumente passen nicht zum einen double-Parameter." }
  ],

  reflexion: {
    q: "Woran erkennen Sie am Methodenkopf, ob Sie den Aufruf als eigene Anweisung schreiben oder das Ergebnis weiterverwenden müssen?",
    a: "Steht im Methodenkopf `void`, wird der Aufruf als eigene Anweisung geschrieben. Steht dort ein Datentyp, liefert die Methode einen Wert. Dieser Wert muss gespeichert, ausgegeben oder weiterverrechnet werden."
  },

  fig: {
    kopie: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Die Argumente Kassensystem Start und 350.0 werden in die Parameter artikel und preis kopiert." font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-size="15">
  <defs><marker id="m8a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c25e15"/></marker></defs>
  <text x="20" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#c25e15">Aufruf in main: Argumente (Werte)</text>
  <text x="20" y="66" fill="#1f2a37" textLength="182" lengthAdjust="spacingAndGlyphs">zeigeRechnungszeile(</text>
  <rect x="208" y="44" width="208" height="32" rx="8" fill="#ffdcbc" stroke="#c25e15" stroke-width="2"/>
  <text x="218" y="66" fill="#1f2a37" textLength="188" lengthAdjust="spacingAndGlyphs">"Kassensystem Start"</text>
  <text x="421" y="66" fill="#1f2a37">,</text>
  <rect x="438" y="44" width="70" height="32" rx="8" fill="#ffdcbc" stroke="#c25e15" stroke-width="2"/>
  <text x="448" y="66" fill="#1f2a37" textLength="50" lengthAdjust="spacingAndGlyphs">350.0</text>
  <text x="512" y="66" fill="#1f2a37">);</text>
  <path d="M312,78 C312,118 444,108 452,150" fill="none" stroke="#c25e15" stroke-width="2.4" marker-end="url(#m8a)"/>
  <path d="M473,78 C473,112 614,110 620,150" fill="none" stroke="#c25e15" stroke-width="2.4" marker-end="url(#m8a)"/>
  <text x="352" y="128" text-anchor="end" font-family="system-ui, sans-serif" font-size="13" fill="#7a4a10">1. Argument → 1. Parameter</text>
  <text x="636" y="122" font-family="system-ui, sans-serif" font-size="13" fill="#7a4a10">2. → 2.</text>
  <text x="20" y="178" fill="#1f2a37" textLength="352" lengthAdjust="spacingAndGlyphs">public static void zeigeRechnungszeile(</text>
  <rect x="378" y="156" width="150" height="32" rx="8" fill="#cfe3ff" stroke="#2f5bd3" stroke-width="2"/>
  <text x="388" y="178" fill="#1f2a37" textLength="130" lengthAdjust="spacingAndGlyphs">String artikel</text>
  <text x="532" y="178" fill="#1f2a37">,</text>
  <rect x="548" y="156" width="134" height="32" rx="8" fill="#cfe3ff" stroke="#2f5bd3" stroke-width="2"/>
  <text x="558" y="178" fill="#1f2a37" textLength="114" lengthAdjust="spacingAndGlyphs">double preis</text>
  <text x="686" y="178" fill="#1f2a37">)</text>
  <text x="20" y="222" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#2f5bd3">Methodenkopf: Parameter (Variablen mit Datentyp)</text>
  <text x="378" y="222" font-family="system-ui, sans-serif" font-size="13" fill="#4a5568" dx="70">Text → String ✓   Kommazahl → double ✓</text>
</svg>`,
    sprung: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="main ruft berechneBrutto mit 100.0 auf, die Methode gibt 119.0 zurück, das in ergebnis gespeichert wird." font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-size="13.5">
  <defs><marker id="m8b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2f5bd3"/></marker>
  <marker id="m8c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f8a5b"/></marker></defs>
  <rect x="16" y="56" width="372" height="130" rx="10" fill="#fff" stroke="#2b3240" stroke-width="2"/>
  <rect x="16" y="56" width="372" height="32" rx="10" fill="#fff1a8" stroke="#2b3240" stroke-width="2"/>
  <text x="30" y="78" font-weight="700" fill="#1f2a37">main</text>
  <text x="30" y="118" fill="#1f2a37" textLength="345" lengthAdjust="spacingAndGlyphs">double ergebnis = berechneBrutto(100.0);</text>
  <text x="30" y="150" fill="#4a5568" textLength="300" lengthAdjust="spacingAndGlyphs">System.out.println(… ergebnis …);</text>
  <rect x="440" y="56" width="304" height="130" rx="10" fill="#fff" stroke="#2b3240" stroke-width="2"/>
  <rect x="440" y="56" width="304" height="32" rx="10" fill="#cfe3ff" stroke="#2b3240" stroke-width="2"/>
  <text x="454" y="78" font-weight="700" fill="#1f2a37" textLength="270" lengthAdjust="spacingAndGlyphs">berechneBrutto(double netto)</text>
  <text x="454" y="118" fill="#1f2a37" textLength="262" lengthAdjust="spacingAndGlyphs">double brutto = netto * 1.19;</text>
  <text x="454" y="150" fill="#1f2a37" textLength="126" lengthAdjust="spacingAndGlyphs">return brutto;</text>
  <path d="M330,100 C350,24 420,24 452,60" fill="none" stroke="#2f5bd3" stroke-width="2.6" marker-end="url(#m8b)"/>
  <text x="300" y="22" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#2f5bd3">① Sprung: 100.0 wird in netto kopiert</text>
  <path d="M452,160 C420,250 30,250 18,122" fill="none" stroke="#1f8a5b" stroke-width="2.6" marker-end="url(#m8c)"/>
  <text x="170" y="258" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1f8a5b">② Rücksprung: 119.0 kommt zurück und landet in ergebnis</text>
</svg>`
  }
};
