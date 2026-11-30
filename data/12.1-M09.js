/* 12.1-M09 Getter, Setter und Datenkapselung – Inhalte für Lernende */
window.CONTENT = window.CONTENT || {};
window.CONTENT["12.1-M09"] = {
  situation: {
    e: "Die Rechnungen sollen jetzt von einem eigenen Programm verwaltet werden: der Klasse `Rechnungsprogramm`. Gleich der erste Auftrag macht Probleme. Die Bäckerei Sonnenschein bekommt nachträglich einen Nachlass. Der Betrag der Rechnung 1001 muss also geändert werden. Aber die Attribute der Klasse `Rechnung` sind `private`.",
    s: "Die Rechnungen sollen künftig von einem eigenen Programm verwaltet werden, der Klasse `Rechnungsprogramm`. Gleich der erste Auftrag macht Probleme: Die Bäckerei Sonnenschein erhält nachträglich einen Nachlass. Der Betrag der Rechnung 1001 muss geändert werden. Aber die Attribute der Klasse `Rechnung` sind `private`.",
    f: "Die Rechnungsverwaltung wird in eine eigene Klasse `Rechnungsprogramm` ausgelagert. Bereits der erste Geschäftsvorfall – ein nachträglicher Nachlass für die Bäckerei Sonnenschein – erfordert eine Änderung des Rechnungsbetrags der Rechnung 1001. Die Attribute der Klasse `Rechnung` sind jedoch als `private` deklariert und von außen nicht zugreifbar."
  },
  ziel: {
    e: "Am Ende der Stunde können Sie Getter und Setter schreiben. Sie können Methoden an einem Objekt aufrufen. Und Sie können erklären, was Datenkapselung bedeutet.",
    s: "Am Ende der Stunde können Sie Getter und Setter schreiben, Methoden an einem Objekt aufrufen und erklären, was Datenkapselung bedeutet.",
    f: "Am Ende der Stunde können Sie Zugriffsmethoden (Getter und Setter) implementieren, Objektmethoden in Punktnotation aufrufen und das Prinzip der Datenkapselung begründen."
  },
  bild: {
    id: "IMG-12.1-M09-01",
    alt: "Eine Rechnung liegt in einem gläsernen Tresor. Der direkte Griff durch das Glas ist gesperrt, am Schalter daneben wird der Betrag ordnungsgemäß geändert.",
    cap: "Datenkapselung: kein Griff durchs Glas, sondern über den Schalter.",
    prompt: "Flache Vektor-Illustration im freundlichen Lehrbuchstil, Pastellfarben (Gelb #FFF1A8, Hellblau #CFE3FF, Mintgrün #D3F2D9, Rosa #FFD6E2), klare dunkle Konturen, leicht verspielt, heller Hintergrund (#FBFAF6). Motiv: In der Mitte steht ein gläserner Tresor, in dem ein Blatt Papier mit angedeuteten Zeilen liegt (eine Rechnung, ohne lesbaren Text). Links versucht eine Person, mit einem langen Greifarm direkt durch das Glas an das Papier zu kommen; ein rundes rotes Verbotssymbol ohne Schrift zeigt, dass das nicht geht. Rechts am Tresor ist ein kleiner Bankschalter mit Fenster. Dort reicht eine freundliche Mitarbeiterin einer Bäckerin mit Schürze und Brötchenkorb ein Formular. Personen divers dargestellt. WICHTIG: keinerlei Text, Buchstaben, Zahlen oder Logos im Bild. Querformat 16:9."
  },
  ablauf: [{ k: "E", l: "Einstieg", m: 10 }, { k: "I", l: "Problem und Information", m: 30 }, { k: "A", l: "Aufgaben", m: 40 }, { k: "K", l: "Sicherung", m: 7 }, { k: "R", l: "Reflexion", m: 3 }],
  ichkann: [
    { e: "Ich kann erklären, warum Attribute `private` sind.", s: "Ich kann erklären, was [[Datenkapselung]] bedeutet.", f: "Ich kann das Prinzip der [[Datenkapselung]] begründen." },
    { e: "Ich kann einen [[Getter]] und einen [[Setter]] schreiben.", s: "Ich kann [[Getter]] und [[Setter]] schreiben.", f: "Ich kann Zugriffsmethoden ([[Getter]] und [[Setter]]) implementieren." },
    { e: "Ich kann eine Methode an einem Objekt aufrufen, zum Beispiel `r1.getRechnungsbetrag()`.", s: "Ich kann Methoden an einem Objekt aufrufen, zum Beispiel `r1.getRechnungsbetrag()`.", f: "Ich kann Objektmethoden in Punktnotation aufrufen und von statischen Methoden unterscheiden." }
  ],
  begriffe: ["Objekt", "Attribut", "private", "public", "Getter", "Setter", "Datenkapselung", "static", "this"],

  einstieg: [
    { id: "a", type: "open", lbl: "a", q: "Was ist der Unterschied zwischen einem Parameter und einem Argument?" },
    { id: "b", type: "mc", lbl: "b", q: "Was bewirkt das Schlüsselwort `return`?", opts: ["Es gibt einen Wert an den Aufrufer zurück und beendet die Methode.", "Es gibt einen Wert im Terminal aus.", "Es startet die Methode neu."], a: [0] },
    { id: "c", type: "field", lbl: "c", q: "Welchen Rückgabetyp hat die Methode `public static double berechneBrutto(double netto)`?", accept: ["double"] }
  ],
  einstiegLsg: [{ t: "ul", items: ["a) Der Parameter ist die Variable im Methodenkopf. Das Argument ist der Wert, der beim Aufruf übergeben wird.", "b) Es gibt einen Wert an den Aufrufer zurück und beendet die Methode.", "c) `double`"] }],

  info: [
    { title: "Das Problem",
      blocks: [
        { t: "code", title: "Rechnungsprogramm.java", code: `public class Rechnungsprogramm {
    public static void main(String[] args) {
        Rechnung r1 = new Rechnung(1001, "Bäckerei Sonnenschein", 150.0);
        System.out.println(r1.rechnungsbetrag); // Fehler!
    }
}` },
        { t: "p", x: { e: "BlueJ meldet: `rechnungsbetrag has private access in Rechnung`. Das heißt: Das Attribut ist `private`. Eine andere Klasse darf nicht direkt darauf zugreifen.", s: "BlueJ meldet: `rechnungsbetrag has private access in Rechnung`. Das bedeutet: Das Attribut ist `private`. Eine andere Klasse darf nicht direkt darauf zugreifen.", f: "Der Compiler meldet `rechnungsbetrag has private access in Rechnung`: Das Attribut ist mit dem Zugriffsmodifikator `private` deklariert und außerhalb der Klasse `Rechnung` nicht sichtbar." } }
      ] },
    { title: "Die Lösung: öffentliche Methoden",
      blocks: [
        { t: "p", x: { e: "Die Klasse `Rechnung` bekommt öffentliche Methoden. Über diese Methoden dürfen andere Klassen Werte lesen und ändern.", s: "Die Klasse `Rechnung` bekommt öffentliche Methoden. Über diese Methoden dürfen andere Klassen Werte lesen und ändern.", f: "Die Klasse `Rechnung` stellt öffentliche Zugriffsmethoden bereit, über die andere Klassen Attributwerte kontrolliert lesen und ändern können." } },
        { t: "code", title: "Rechnung.java", code: `public class Rechnung {
    private int rechnungsnummer;
    private String empfaenger;
    private double rechnungsbetrag;
    private boolean bezahlt;

    public Rechnung(int nummer, String name, double betrag) {
        this.rechnungsnummer = nummer;
        this.empfaenger = name;
        this.rechnungsbetrag = betrag;
        this.bezahlt = false;
    }

    // Getter: gibt den Wert eines Attributs zurück
    public double getRechnungsbetrag() {
        return this.rechnungsbetrag;
    }

    // Setter: ändert den Wert eines Attributs
    public void setRechnungsbetrag(double neuerBetrag) {
        this.rechnungsbetrag = neuerBetrag;
    }

    // weitere Methode: gibt die Daten der Rechnung aus
    public void anzeigen() {
        System.out.println("Rechnung " + this.rechnungsnummer + " an " + this.empfaenger
            + ": " + this.rechnungsbetrag + " Euro");
    }
}` },
        { t: "code", title: "Rechnungsprogramm.java", code: `public class Rechnungsprogramm {
    public static void main(String[] args) {
        Rechnung r1 = new Rechnung(1001, "Bäckerei Sonnenschein", 150.0);
        Rechnung r2 = new Rechnung(1002, "Zweirad Kettenblatt", 89.5);

        r1.anzeigen();
        r1.setRechnungsbetrag(135.0); // Nachlass: neuer Betrag
        System.out.println("Neuer Betrag: " + r1.getRechnungsbetrag() + " Euro");
        r1.anzeigen();
        r2.anzeigen(); // r2 ist unverändert
    }
}`, out: "Rechnung 1001 an Bäckerei Sonnenschein: 150.0 Euro\nNeuer Betrag: 135.0 Euro\nRechnung 1001 an Bäckerei Sonnenschein: 135.0 Euro\nRechnung 1002 an Zweirad Kettenblatt: 89.5 Euro" },
        { t: "fig", key: "kapsel", cap: "Datenkapselung: Der direkte Zugriff ist gesperrt, der Weg führt über die öffentlichen Methoden." }
      ] },
    { title: "So sind Getter und Setter aufgebaut",
      blocks: [
        { t: "table", head: ["", "**[[Getter]]**: liest einen Wert", "**[[Setter]]**: ändert einen Wert"], rows: [
          ["Name", "`get` + Attributname mit großem Anfangsbuchstaben", "`set` + Attributname mit großem Anfangsbuchstaben"],
          ["Rückgabetyp", "Datentyp des Attributs, z. B. `double`", "`void`"],
          ["Parameter", "keine", "einer, mit dem Datentyp des Attributs"],
          ["im Rumpf", "`return this.rechnungsbetrag;`", "`this.rechnungsbetrag = neuerBetrag;`"]] },
        { t: "ul", items: [
          { e: "Getter und Setter haben **kein `static`**. Sie gehören zu einem Objekt und arbeiten mit den Werten genau dieses Objekts.", s: "Diese Methoden haben **kein `static`**. Sie gehören zu einem Objekt und arbeiten mit den Attributwerten genau dieses Objekts.", f: "Getter und Setter sind **Objektmethoden** (ohne `static`). Sie operieren auf dem Zustand des Objekts, an dem sie aufgerufen werden; `this` verweist auf dieses Objekt." },
          { e: "So rufen Sie sie auf: Objektname, Punkt, Methodenname. `r1.getRechnungsbetrag()` heißt: „Rechnung r1, gib mir deinen Rechnungsbetrag.“", s: "Der Aufruf lautet: Objektname, Punkt, Methodenname. `r1.getRechnungsbetrag()` lesen Sie als „Rechnung r1, gib mir deinen Rechnungsbetrag“.", f: "Aufruf in Punktnotation: Referenz, Punkt, Methode, z. B. `r1.getRechnungsbetrag()` („Rechnung r1, liefere deinen Rechnungsbetrag“)." }
        ] },
        { t: "box", kind: "merke", title: "Merke: Datenkapselung", x: { e: "Die Attribute sind `private`. Von außen kommt man nur über öffentliche Methoden an die Daten. So behält die Klasse die Kontrolle über ihre Daten.", s: "Die Attribute sind `private`. Der Zugriff von außen ist nur über öffentliche Methoden möglich. So behält die Klasse die Kontrolle über ihre Daten.", f: "Attribute werden `private` deklariert; der Zugriff von außen erfolgt ausschließlich über eine öffentliche Schnittstelle aus Methoden. Die Klasse bleibt damit allein verantwortlich für einen gültigen Zustand ihrer Objekte." } },
        { t: "p", x: { e: "Methoden mit `static` (wie auf den Blättern M07 und M08) gehören zur Klasse. Sie brauchen kein Objekt. Methoden ohne `static` brauchen immer ein Objekt.", s: "Methoden mit `static` (wie auf den Blättern M07 und M08) gehören zur Klasse und brauchen kein Objekt. Methoden ohne `static` brauchen immer ein Objekt, an dem sie aufgerufen werden.", f: "Statische Methoden (M07, M08) sind Klassenmethoden und werden ohne Objekt aufgerufen. Objektmethoden benötigen eine Referenz auf ein Objekt." } },
        { t: "box", kind: "schritt", n: [1], title: "Schritt für Schritt: Getter und Setter schreiben", ordered: true, items: [
          "Welches Attribut? Zum Beispiel `private String empfaenger;`",
          "**Getter:** `public String getEmpfaenger() {` – Rückgabetyp wie das Attribut, keine Parameter.",
          "Im Getter steht nur: `return this.empfaenger;`",
          "**Setter:** `public void setEmpfaenger(String neuerName) {` – immer `void`, ein Parameter mit dem Datentyp des Attributs.",
          "Im Setter steht: `this.empfaenger = neuerName;`"] },
        { t: "box", kind: "profi", n: [3], items: [
          "Für `boolean`-Attribute heißt der Getter nach Java-Konvention oft `isBezahlt()` statt `getBezahlt()`.",
          "Ein Setter muss nicht jeden Wert annehmen. Mit `if` (Blatt M10) kann er ungültige Werte abweisen, zum Beispiel negative Beträge. Genau dafür lohnt sich die Kapselung.",
          "Nicht jedes Attribut braucht einen Setter. Eine Rechnungsnummer soll nach dem Erzeugen unveränderlich bleiben."] }
      ] },
    { title: "Die Klasse im Klassendiagramm",
      blocks: [{ t: "fig", key: "uml", cap: "Klassendiagramm der Klasse Rechnung mit Konstruktor, Getter, Setter und anzeigen()." }] },
    { title: "Methoden an einem Objekt in BlueJ aufrufen",
      blocks: [{ t: "box", kind: "bluej", ordered: true, items: ["Erzeugen Sie per Rechtsklick auf die Klasse ein Objekt. Es liegt als roter Kasten auf der Objektleiste.", "Ein Rechtsklick auf den roten Kasten zeigt alle öffentlichen Methoden des Objekts.", "Bei einem Getter zeigt BlueJ den Rückgabewert in einem Fenster. Bei einem Setter fragt BlueJ nach dem neuen Wert.", "Mit **Inspizieren** kontrollieren Sie, ob sich der Attributwert geändert hat."] }] }
  ],

  aufgaben: [
    { id: "A1", nr: "1", tier: "basis", title: "Getter oder Setter?", afb: "I", min: 5,
      items: [
        { id: "a", type: "match", q: "Ordnen Sie jedem Methodenkopf zu, ob es ein Getter oder ein Setter ist.", opts: ["Getter", "Setter"], rows: [
          { x: "public String getEmpfaenger()", a: "Getter" }, { x: "public void setEmpfaenger(String neuerName)", a: "Setter" },
          { x: "public boolean getBezahlt()", a: "Getter" }, { x: "public void setBezahlt(boolean wert)", a: "Setter" }] },
        { id: "b", type: "open", q: "Notieren Sie zu jeder Methode, was sie tut.", core: false }],
      hints: ["Ein Getter gibt etwas zurück: Vor dem Namen steht ein Datentyp, die Klammern sind leer.", "Ein Setter hat immer `void` und genau einen Parameter."],
      solution: [{ t: "ul", items: ["a) Getter: gibt den Empfänger als Text zurück.", "b) Setter: ändert den Empfänger auf den übergebenen Text.", "c) Getter: gibt zurück, ob die Rechnung bezahlt ist.", "d) Setter: ändert den Wahrheitswert des Attributs `bezahlt`."] }] },

    { id: "A2", nr: "2", tier: "basis", title: "Lückencode", afb: "I", min: 6,
      x: "Ergänzen Sie die sieben Lücken.",
      items: [{ id: "a", type: "gaps", code: `public ⟦⟧ getEmpfaenger() {
    ⟦⟧ this.empfaenger;
}

public void setEmpfaenger(⟦⟧ neuerName) {
    this.⟦⟧ = neuerName;
}

public boolean getBezahlt() {
    return this.⟦⟧;
}

public ⟦⟧ setBezahlt(boolean wert) {
    this.bezahlt = ⟦⟧;
}`, gaps: [["String"], ["return"], ["String"], ["empfaenger"], ["bezahlt"], ["void"], ["wert"]] }],
      hints: ["Der Rückgabetyp eines Getters und der Parametertyp eines Setters sind immer der Datentyp des Attributs.", "Setter haben den Rückgabetyp `void`. Im Setter wird dem Attribut der Wert des Parameters zugewiesen."],
      solution: [{ t: "p", x: "Die Lücken der Reihe nach: `String`, `return`, `String`, `empfaenger`, `bezahlt`, `void`, `wert`." }] },

    { id: "A3", nr: "3", tier: "basis", title: "Getter und Setter am Objekt testen", afb: "I", min: 8, pc: true, core: false,
      x: "Ergänzen Sie in Ihrer Klasse `Rechnung` die Methoden aus dem Informationsteil. Löschen Sie die alte main-Methode aus der Klasse `Rechnung`. Erzeugen Sie per Rechtsklick ein Objekt mit den Werten `1001`, `\"Bäckerei Sonnenschein\"`, `150.0`.",
      items: [
        { id: "k", type: "check", list: ["Getter, Setter und `anzeigen()` sind in der Klasse `Rechnung` ergänzt.", "Die alte main-Methode ist aus `Rechnung` gelöscht.", "Das Objekt liegt als roter Kasten auf der Objektleiste."] },
        { id: "a", type: "field", lbl: "a", q: "Rufen Sie `getRechnungsbetrag()` auf. Welchen Wert zeigt BlueJ?", num: 150 },
        { id: "b", type: "field", lbl: "b", q: "Rufen Sie `setRechnungsbetrag` mit `135.0` auf und danach `anzeigen()`. Was steht im Terminal?", accept: ["Rechnung 1001 an Bäckerei Sonnenschein: 135.0 Euro"] }],
      hints: ["Rechtsklick auf den roten Kasten des Objekts zeigt seine öffentlichen Methoden.", "Die Ausgabe hat die Form: Rechnung Nummer an Empfänger: Betrag Euro"],
      solution: [{ t: "p", x: "a) `150.0`. b) `Rechnung 1001 an Bäckerei Sonnenschein: 135.0 Euro`" }] },

    { id: "A4", nr: "4", tier: "standard", title: "Wertetabelle mit zwei Objekten", afb: "II", min: 7,
      x: "Verfolgen Sie, welchen Rechnungsbetrag die beiden Objekte nach jeder Zeile haben.",
      blocks: [{ t: "code", lines: true, code: `Rechnung r1 = new Rechnung(1001, "Bäckerei Sonnenschein", 150.0);
Rechnung r2 = new Rechnung(1002, "Zweirad Kettenblatt", 89.5);
r1.setRechnungsbetrag(200.0);
r2.setRechnungsbetrag(r1.getRechnungsbetrag() + 50.0);
r1.setRechnungsbetrag(r2.getRechnungsbetrag() - r1.getRechnungsbetrag());` }],
      items: [{ id: "a", type: "trace", head: ["Nach Zeile", "Rechnungsbetrag von r1", "Rechnungsbetrag von r2"], rows: [
        ["1", "150.0", "=–"], ["2", "150.0", "89.5"], ["3", "200.0", "89.5"], ["4", "200.0", "250.0"], ["5", "50.0", "250.0"]] }],
      hints: ["Jedes Objekt hat seinen eigenen Rechnungsbetrag. Ein Setter ändert nur das Objekt, an dem er aufgerufen wird.", "In Zeile 4 wird zuerst der Getter von r1 ausgeführt (200.0), dann 50.0 addiert. In Zeile 5: 250.0 − 200.0."],
      solution: [{ t: "table", head: ["Nach Zeile", "r1", "r2"], mono: [1, 2], rows: [["1", "150.0", "–"], ["2", "150.0", "89.5"], ["3", "200.0", "89.5"], ["4", "200.0", "250.0"], ["5", "50.0", "250.0"]] }, { t: "p", x: "Jedes Objekt hat seinen eigenen Rechnungsbetrag. In Zeile 4 wird zuerst der Getter von r1 ausgeführt (200.0), dann 50.0 addiert und das Ergebnis an den Setter von r2 übergeben. In Zeile 5: 250.0 minus 200.0 ergibt 50.0." }, { t: "out", x: "Kontrolle mit BlueJ (Beträge von r1 und r2 am Ende):\n50.0 und 250.0" }] },

    { id: "A5", nr: "5", tier: "standard", title: "Fehlersuche", afb: "II", min: 7,
      x: "Die Klasse `Rechnung` ist so programmiert wie im Informationsteil. Das Testprogramm enthält vier Fehler.",
      items: [
        { id: "a", type: "bugs", lines: ["public class Test {", "    public static void main(String[] args) {", "        Rechnung r1 = new Rechnung(1001, \"Bäckerei Sonnenschein\", 150.0);", "        r1.rechnungsbetrag = 135.0;", "        r1.setRechnungsbetrag(\"135.0\");", "        double betrag = r1.getRechnungsbetrag;", "        anzeigen();", "    }", "}"],
          errors: { "4": "direkter Zugriff auf private Attribut", "5": "Text statt Kommazahl", "6": "Klammern fehlen", "7": "Objekt fehlt" } },
        { id: "b", type: "open", q: "Notieren Sie für jeden Fehler: Zeile, Fehler, Korrektur.", core: false }],
      hints: ["Zwei Fehler haben mit Datenkapselung bzw. dem Datentyp zu tun, zwei mit der Schreibweise des Methodenaufrufs.", "Ein Methodenaufruf braucht immer runde Klammern. Eine Objektmethode braucht immer ein Objekt davor."],
      solution: [{ t: "ul", items: ["**Zeile 4:** Das Attribut ist `private`. Von außen geht die Änderung nur über den Setter: `r1.setRechnungsbetrag(135.0);`", "**Zeile 5:** Das Argument ist ein Text. Der Setter erwartet eine Kommazahl: `135.0` ohne Anführungszeichen.", "**Zeile 6:** Beim Methodenaufruf fehlen die runden Klammern: `r1.getRechnungsbetrag()`.", "**Zeile 7:** Es fehlt das Objekt, an dem die Methode aufgerufen wird: `r1.anzeigen();`"] }] },

    { id: "A6", nr: "6", tier: "standard", title: "Das Rechnungsprogramm schreiben", afb: "II", min: 12, pc: true, pa: true,
      x: { e: "Ergänzen Sie in der Klasse `Rechnung` die Methoden `getEmpfaenger` und `setEmpfaenger` aus Aufgabe 2. Schreiben Sie dann die Klasse `Rechnungsprogramm` mit einer main-Methode. Sie macht vier Dinge: 1. die Rechnung 1003 an „Blumenhaus Tulpe“ über 420.0 Euro erzeugen und anzeigen, 2. den Betrag auf 399.0 ändern, 3. den Empfänger auf „Blumenhaus Tulpe GmbH“ ändern, 4. die Rechnung noch einmal anzeigen.",
        s: "Ergänzen Sie in der Klasse `Rechnung` die Methoden `getEmpfaenger` und `setEmpfaenger` aus Aufgabe 2. Schreiben Sie dann die Klasse `Rechnungsprogramm` mit einer main-Methode: Sie erzeugt die Rechnung 1003 an „Blumenhaus Tulpe“ über 420.0 Euro und zeigt sie an. Danach ändert sie den Betrag auf 399.0 und den Empfänger auf „Blumenhaus Tulpe GmbH“ und zeigt die Rechnung erneut an.",
        f: "Erweitern Sie `Rechnung` um `getEmpfaenger` und `setEmpfaenger`. Implementieren Sie `Rechnungsprogramm`: Instanziieren Sie die Rechnung 1003 (Blumenhaus Tulpe, 420.0 Euro), geben Sie sie aus, ändern Sie Betrag (399.0) und Empfänger (Blumenhaus Tulpe GmbH) über die Setter und geben Sie sie erneut aus." },
      items: [
        { id: "p", type: "parsons", n: [1], q: "Bringen Sie die Zeilen der Klasse `Rechnungsprogramm` in die richtige Reihenfolge.", swap: [[4, 5]], lines: [
          "public class Rechnungsprogramm {", "    public static void main(String[] args) {", "        Rechnung r3 = new Rechnung(1003, \"Blumenhaus Tulpe\", 420.0);", "        r3.anzeigen();",
          "        r3.setRechnungsbetrag(399.0);", "        r3.setEmpfaenger(\"Blumenhaus Tulpe GmbH\");", "        r3.anzeigen();", "    }", "}"] },
        { id: "c", type: "code", n: [2, 3], q: "Schreiben Sie die beiden neuen Methoden und die Klasse `Rechnungsprogramm`.", starter: `// in der Klasse Rechnung ergänzen:


public class Rechnungsprogramm {
    public static void main(String[] args) {

    }
}`, out: "Rechnung 1003 an Blumenhaus Tulpe: 420.0 Euro\nRechnung 1003 an Blumenhaus Tulpe GmbH: 399.0 Euro",
          checks: [
            { re: "public\\s+String\\s+getEmpfaenger\\s*\\(\\s*\\)", ok: "Getter getEmpfaenger()", bad: "Getter fehlt: public String getEmpfaenger()" },
            { re: "public\\s+void\\s+setEmpfaenger\\s*\\(\\s*String\\s+\\w+\\s*\\)", ok: "Setter setEmpfaenger(String …)", bad: "Setter fehlt: public void setEmpfaenger(String neuerName)" },
            { re: "static\\s+\\w+\\s+(get|set)Empfaenger", ok: "Getter und Setter ohne static", bad: "Getter und Setter dürfen nicht static sein", not: true },
            { re: "new\\s+Rechnung\\s*\\(\\s*1003\\s*,\\s*\"Blumenhaus Tulpe\"\\s*,\\s*420(\\.0)?\\s*\\)", ok: "Rechnung 1003 erzeugt", bad: "Erzeugen Sie: new Rechnung(1003, \"Blumenhaus Tulpe\", 420.0)" },
            { re: "\\w+\\.setRechnungsbetrag\\s*\\(\\s*399(\\.0)?\\s*\\)", ok: "Betrag über den Setter geändert", bad: "Ändern Sie den Betrag am Objekt: r3.setRechnungsbetrag(399.0);" },
            { re: "\\w+\\.setEmpfaenger\\s*\\(\\s*\"Blumenhaus Tulpe GmbH\"\\s*\\)", ok: "Empfänger über den Setter geändert", bad: "Ändern Sie den Empfänger am Objekt: r3.setEmpfaenger(\"Blumenhaus Tulpe GmbH\");" },
            { re: "\\w+\\.anzeigen\\s*\\(\\s*\\)[\\s\\S]*\\w+\\.anzeigen\\s*\\(\\s*\\)", ok: "zweimal angezeigt", bad: "Rufen Sie anzeigen() vorher und nachher am Objekt auf" }] }],
      hints: ["Die beiden Methoden haben Sie in Aufgabe 2 schon vervollständigt. Sie gehören in die Klasse `Rechnung`, nicht ins Programm.", "In main: `Rechnung r3 = new Rechnung(1003, \"Blumenhaus Tulpe\", 420.0);` Danach immer am Objekt aufrufen: `r3.anzeigen();`, `r3.setRechnungsbetrag(399.0);` …"],
      solution: [{ t: "code", title: "Rechnung.java (Ausschnitt)", code: `public String getEmpfaenger() {
    return this.empfaenger;
}

public void setEmpfaenger(String neuerName) {
    this.empfaenger = neuerName;
}` }, { t: "code", title: "Rechnungsprogramm.java", code: `public class Rechnungsprogramm {
    public static void main(String[] args) {
        Rechnung r3 = new Rechnung(1003, "Blumenhaus Tulpe", 420.0);
        r3.anzeigen();
        r3.setRechnungsbetrag(399.0);
        r3.setEmpfaenger("Blumenhaus Tulpe GmbH");
        r3.anzeigen();
    }
}`, out: "Rechnung 1003 an Blumenhaus Tulpe: 420.0 Euro\nRechnung 1003 an Blumenhaus Tulpe GmbH: 399.0 Euro" }] },

    { id: "A7", nr: "7", tier: "experte", title: "Eine Rechnung kann rechnen", afb: "II", min: 8,
      x: "Ergänzen Sie in der Klasse `Rechnung` die Methode `berechneBruttobetrag()`. Sie hat keine Parameter und gibt den Rechnungsbetrag zuzüglich 19 Prozent Umsatzsteuer zurück.",
      items: [
        { id: "c", type: "code", lbl: "a", q: "Schreiben Sie die Methode auf.", starter: "public double berechneBruttobetrag() {\n    \n}", checks: [
          { re: "public\\s+double\\s+berechneBruttobetrag\\s*\\(\\s*\\)", ok: "Methodenkopf ohne Parameter mit Rückgabetyp double", bad: "Methodenkopf: public double berechneBruttobetrag()" },
          { re: "static", ok: "ohne static: Die Methode arbeitet mit dem Attribut des Objekts", bad: "Kein static: Die Methode braucht den Rechnungsbetrag eines Objekts", not: true },
          { re: "return\\s+(this\\.)?rechnungsbetrag\\s*\\*\\s*1\\.19", ok: "Rechnungsbetrag mal 1.19 wird zurückgegeben", bad: "Geben Sie this.rechnungsbetrag * 1.19 zurück" }] },
        { id: "b", type: "field", lbl: "b", q: "Ergänzen Sie das Klassendiagramm. Wie lautet die neue Zeile?", accept: ["+ berechneBruttobetrag(): double"] },
        { id: "d", type: "field", lbl: "c", q: "Welchen Wert liefert die Methode für eine Rechnung über 150.0 Euro?", num: 178.5 }],
      hints: ["Die Methode braucht keinen Parameter, weil sie den Rechnungsbetrag des eigenen Objekts benutzt: `this.rechnungsbetrag`.", "Klassendiagramm: Sichtbarkeit, Name mit Klammern, Doppelpunkt, Rückgabetyp."],
      solution: [{ t: "code", code: `public double berechneBruttobetrag() {
    return this.rechnungsbetrag * 1.19;
}` }, { t: "p", x: "b) `+ berechneBruttobetrag(): double` c) `178.5`" }] },

    { id: "A8", nr: "8", tier: "experte", title: "Bezahlen statt setzen", afb: "III", min: 10,
      x: "Ergänzen Sie in der Klasse `Rechnung` die Methode `bezahlen()`. Sie setzt das Attribut `bezahlt` auf `true` und gibt den Satz „Rechnung 1001 wurde bezahlt.“ aus (mit der Nummer der jeweiligen Rechnung).",
      items: [
        { id: "c", type: "code", lbl: "a", q: "Schreiben Sie die Methode auf.", starter: "public void bezahlen() {\n    \n}", checks: [
          { re: "public\\s+void\\s+bezahlen\\s*\\(\\s*\\)", ok: "Methodenkopf bezahlen()", bad: "Methodenkopf: public void bezahlen()" },
          { re: "(this\\.)?bezahlt\\s*=\\s*true", ok: "bezahlt wird auf true gesetzt", bad: "Setzen Sie this.bezahlt = true;" },
          { re: "println\\s*\\([\\s\\S]*rechnungsnummer[\\s\\S]*wurde bezahlt", ok: "Ausgabe mit der Rechnungsnummer", bad: "Ausgabe: \"Rechnung \" + this.rechnungsnummer + \" wurde bezahlt.\"" }] },
        { id: "b", type: "open", lbl: "b", q: "Eine Kollegin schlägt stattdessen einen Setter `setBezahlt(boolean wert)` vor. Welchen Vorteil hat die Methode `bezahlen()` für die Buchhaltung? Denken Sie daran, was ein Setter alles erlauben würde." }],
      hints: ["Die Ausgabe setzt sich aus Text und dem Attribut `this.rechnungsnummer` zusammen.", "Mit `setBezahlt(false)` könnte man eine bezahlte Rechnung wieder auf „offen“ setzen. Ist das in der Buchhaltung sinnvoll?"],
      solution: [{ t: "code", code: `public void bezahlen() {
    this.bezahlt = true;
    System.out.println("Rechnung " + this.rechnungsnummer + " wurde bezahlt.");
}`, out: "Rechnung 1001 wurde bezahlt." }, { t: "p", x: "b) Mit einem Setter könnte jedes Programm eine bezahlte Rechnung wieder auf „nicht bezahlt“ setzen. Die Methode `bezahlen()` erlaubt nur den einen sinnvollen Schritt. Die Klasse `Rechnung` legt also selbst fest, was mit ihren Daten geschehen darf. Das ist der Kern der Datenkapselung." }] },

    { id: "Z1", nr: "Z", tier: "zusatz", title: "Braucht jedes Attribut einen Setter?", afb: "III", min: 8,
      items: [
        { id: "c", type: "code", lbl: "a", q: "Ergänzen Sie in `Rechnung` den Getter `getRechnungsnummer()`.", starter: "public int getRechnungsnummer() {\n    \n}", checks: [
          { re: "public\\s+int\\s+getRechnungsnummer\\s*\\(\\s*\\)", ok: "Methodenkopf passt", bad: "Methodenkopf: public int getRechnungsnummer()" },
          { re: "return\\s+(this\\.)?rechnungsnummer\\s*;", ok: "return this.rechnungsnummer;", bad: "Im Rumpf: return this.rechnungsnummer;" }] },
        { id: "b", type: "open", lbl: "b", q: "Begründen Sie, warum es für die Rechnungsnummer keinen Setter geben sollte." }],
      hints: ["Denken Sie an die Buchhaltung: Unter welcher Nummer findet man eine Rechnung später wieder?"],
      solution: [{ t: "code", code: "public int getRechnungsnummer() {\n    return this.rechnungsnummer;\n}" }, { t: "p", x: "b) Eine Rechnungsnummer muss eindeutig sein und darf nach dem Ausstellen nicht mehr geändert werden, sonst ließe sich die Rechnung in der Buchhaltung nicht mehr eindeutig zuordnen. Ohne Setter wird sie nur einmal im Konstruktor gesetzt und kann danach nur gelesen werden." }] }
  ],

  quiz: [
    { type: "mc", q: "Warum meldet BlueJ bei `r1.rechnungsbetrag = 135.0;` in einer anderen Klasse einen Fehler?", opts: ["Das Attribut ist `private`.", "135.0 ist kein gültiger Wert.", "r1 wurde nicht erzeugt.", "Attribute dürfen nie geändert werden."], a: [0], expl: "Auf `private` Attribute darf nur die eigene Klasse zugreifen. Andere Klassen nutzen den Setter." },
    { type: "mc", q: "Welcher Methodenkopf ist ein korrekter Getter für `private String empfaenger`?", opts: ["`public void getEmpfaenger()`", "`public String getEmpfaenger()`", "`public String getEmpfaenger(String e)`", "`public static String getEmpfaenger()`"], a: [1], expl: "Rückgabetyp wie das Attribut, keine Parameter, kein `static`." },
    { type: "mc", q: "Welcher Aufruf ändert den Betrag der Rechnung `r2` richtig?", opts: ["`setRechnungsbetrag(r2, 99.0);`", "`r2.setRechnungsbetrag(99.0);`", "`Rechnung.setRechnungsbetrag(99.0);`", "`r2.rechnungsbetrag(99.0);`"], a: [1], expl: "Objektname, Punkt, Methodenname, Argument in Klammern." },
    { type: "field", q: "`r1` hat den Betrag 80.0. Wie hoch ist er nach `r1.setRechnungsbetrag(r1.getRechnungsbetrag() * 2);`?", num: 160, expl: "Zuerst liefert der Getter 80.0, mal 2 ergibt 160.0. Dieser Wert geht an den Setter." },
    { type: "mc", q: "Was gehört zur Datenkapselung? (mehrere richtig)", opts: ["Attribute sind `private`.", "Der Zugriff von außen läuft über öffentliche Methoden.", "Alle Methoden sind `static`.", "Die Klasse kontrolliert, was mit ihren Daten geschieht."], a: [0, 1, 3], expl: "Getter und Setter sind gerade nicht `static`: Sie gehören zum Objekt." }
  ],

  reflexion: {
    q: "Der Betrag einer Rechnung soll niemals negativ werden. Wo im Programm würden Sie das kontrollieren: in jedem Programm, das Rechnungen benutzt, oder an einer einzigen Stelle? An welcher?",
    a: "An einer einzigen Stelle: im Setter `setRechnungsbetrag` der Klasse `Rechnung`. Jedes Programm muss den Setter benutzen, also greift die Kontrolle immer. Wie man die Prüfung programmiert, ist Thema von Blatt M10."
  },

  fig: {
    uml: `<svg viewBox="0 0 600 286" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Klassendiagramm Rechnung" font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-size="16" fill="#1f2a37">
  <rect x="10" y="10" width="580" height="266" fill="#fff" stroke="#1f2a37" stroke-width="2.5"/>
  <rect x="10" y="10" width="580" height="42" fill="#cfe3ff" stroke="#1f2a37" stroke-width="2.5"/>
  <text x="300" y="38" text-anchor="middle" font-weight="700">Rechnung</text>
  <text x="24" y="76">- rechnungsnummer: int</text>
  <text x="24" y="98">- empfaenger: String</text>
  <text x="24" y="120">- rechnungsbetrag: double</text>
  <text x="24" y="142">- bezahlt: boolean</text>
  <line x1="10" y1="156" x2="590" y2="156" stroke="#1f2a37" stroke-width="2.5"/>
  <text x="24" y="180" textLength="530" lengthAdjust="spacingAndGlyphs">+ Rechnung(nummer: int, name: String, betrag: double)</text>
  <text x="24" y="206">+ getRechnungsbetrag(): double</text>
  <text x="24" y="232" textLength="460" lengthAdjust="spacingAndGlyphs">+ setRechnungsbetrag(neuerBetrag: double): void</text>
  <text x="24" y="258">+ anzeigen(): void</text>
  <text x="330" y="110" font-family="system-ui, sans-serif" font-size="13" fill="#4a5568">– private: nur die Klasse selbst</text>
  <text x="330" y="130" font-family="system-ui, sans-serif" font-size="13" fill="#4a5568">+ public: auch andere Klassen</text>
  <text x="400" y="206" font-family="system-ui, sans-serif" font-size="13" fill="#1f8a5b">‹ Getter</text>
  <text x="500" y="232" font-family="system-ui, sans-serif" font-size="13" fill="#c25e15">‹ Setter</text>
</svg>`,
    kapsel: `<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Das Rechnungsprogramm darf nicht direkt auf die privaten Attribute zugreifen, sondern nur über die öffentlichen Methoden." font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-size="13">
  <defs><marker id="m9g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f8a5b"/></marker>
  <marker id="m9r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker></defs>
  <rect x="10" y="110" width="244" height="104" rx="10" fill="#fff" stroke="#2b3240" stroke-width="2"/>
  <rect x="10" y="110" width="244" height="30" rx="10" fill="#fff1a8" stroke="#2b3240" stroke-width="2"/>
  <text x="22" y="130" font-weight="700" fill="#1f2a37">Rechnungsprogramm</text>
  <text x="22" y="166" fill="#c0392b" textLength="220" lengthAdjust="spacingAndGlyphs">r1.rechnungsbetrag = 135.0;</text>
  <text x="22" y="198" fill="#1f8a5b" textLength="226" lengthAdjust="spacingAndGlyphs">r1.setRechnungsbetrag(135.0);</text>
  <rect x="300" y="24" width="448" height="282" rx="40" fill="#f6f8fc" stroke="#2f5bd3" stroke-width="3" stroke-dasharray="10 6"/>
  <text x="330" y="54" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#2f5bd3">Objekt r1 der Klasse Rechnung</text>
  <rect x="520" y="72" width="214" height="200" rx="12" fill="#e7e9ee" stroke="#2b3240" stroke-width="2"/>
  <text x="627" y="98" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#2b3240">🔒 private Attribute</text>
  <text x="532" y="132" fill="#1f2a37" textLength="180" lengthAdjust="spacingAndGlyphs">rechnungsnummer = 1001</text>
  <text x="532" y="162" fill="#1f2a37" textLength="190" lengthAdjust="spacingAndGlyphs">empfaenger = "Bäckerei …"</text>
  <text x="532" y="192" fill="#1f2a37" textLength="190" lengthAdjust="spacingAndGlyphs">rechnungsbetrag = 150.0</text>
  <text x="532" y="222" fill="#1f2a37" textLength="130" lengthAdjust="spacingAndGlyphs">bezahlt = false</text>
  <rect x="312" y="82" width="190" height="34" rx="17" fill="#d3f2d9" stroke="#1f8a5b" stroke-width="2"/>
  <text x="324" y="104" fill="#1f2a37" textLength="166" lengthAdjust="spacingAndGlyphs">+ getRechnungsbetrag()</text>
  <rect x="312" y="150" width="190" height="34" rx="17" fill="#d3f2d9" stroke="#1f8a5b" stroke-width="2"/>
  <text x="324" y="172" fill="#1f2a37" textLength="166" lengthAdjust="spacingAndGlyphs">+ setRechnungsbetrag(…)</text>
  <rect x="312" y="218" width="190" height="34" rx="17" fill="#d3f2d9" stroke="#1f8a5b" stroke-width="2"/>
  <text x="324" y="240" fill="#1f2a37" textLength="100" lengthAdjust="spacingAndGlyphs">+ anzeigen()</text>
  <path d="M254,194 C278,190 284,170 310,167" fill="none" stroke="#1f8a5b" stroke-width="2.6" marker-end="url(#m9g)"/>
  <path d="M502,167 L518,182" fill="none" stroke="#1f8a5b" stroke-width="2.6" marker-end="url(#m9g)"/>
  <path d="M254,160 C270,150 280,140 296,136" fill="none" stroke="#c0392b" stroke-width="2.6" stroke-dasharray="5 4" marker-end="url(#m9r)"/>
  <g stroke="#c0392b" stroke-width="4" stroke-linecap="round"><line x1="290" y1="126" x2="306" y2="142"/><line x1="306" y1="126" x2="290" y2="142"/></g>
  <text x="22" y="246" font-family="system-ui, sans-serif" font-size="13" fill="#c0392b">✗ direkter Zugriff: private access</text>
  <text x="22" y="268" font-family="system-ui, sans-serif" font-size="13" fill="#1f8a5b">✓ über die öffentliche Methode</text>
</svg>`
  }
};
