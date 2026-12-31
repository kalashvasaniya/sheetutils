// Zusammenführen, aufteilen und verknüpfen.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, VALUES_ONLY, WHICH_SHEET } from "./tools.shared.ts";

export const combine = {
  "merge-csv-files": {
    name: "CSV zusammenführen",
    title: "CSV-Dateien zusammenführen - kostenlos, ohne Upload",
    h1: ["CSV-Dateien", "zusammenführen."],
    description:
      "Führe mehrere CSV-Dateien im Browser zu einer Datei zusammen. Spalten werden nach Überschrift zugeordnet, die Kopfzeile steht nur einmal da. Ohne Upload.",
    lede: "Leg zehn Monatsexporte ab und du bekommst eine saubere CSV-Datei zurück. Spalten werden nach ihrer Überschrift ausgerichtet, deshalb klappt das auch bei Dateien mit zusätzlichen oder anders angeordneten Spalten.",
    steps: [
      ["CSV-Dateien hinzufügen", "Leg so viele Dateien ab, wie du brauchst. Jede wird auf deinem Gerät gelesen und mit ihrer Zeilenzahl aufgelistet."],
      ["Art des Zusammenführens wählen", "Ordne Spalten nach Überschrift zu oder häng die Zeilen einfach untereinander. Auf Wunsch kommt eine Spalte dazu, die festhält, aus welcher Datei jede Zeile stammt."],
      ["Zusammengeführte Datei herunterladen", "Speichere das Ergebnis als eine CSV-Datei oder als Excel-Arbeitsmappe, wenn es dort weitergeht."],
    ],
    points: [
      ["Kopfzeile nur einmal", "Die Kopfzeile steht ein einziges Mal ganz oben und nicht für jede Datei erneut mitten in deinen Daten."],
      ["Spalten nach Namen zugeordnet", "Dateien mit anderer Spaltenreihenfolge oder mit einer Spalte, die nur manche Dateien haben, werden ausgerichtet statt verschoben."],
      ["Spalte mit der Quelldatei", "Schalte die Quellspalte ein, um nachzuhalten, zu welcher Originaldatei jede Zeile gehört."],
    ],
    faqs: [
      ["Was passiert, wenn meine CSV-Dateien unterschiedliche Spalten haben?", "Ist die Spaltenzuordnung eingeschaltet, enthält die zusammengeführte Datei jede Spalte, die in irgendeiner Eingabedatei vorkommt. Zeilen aus einer Datei, der eine Spalte fehlt, bekommen dort eine leere Zelle. Groß- und Kleinschreibung sowie überflüssige Leerzeichen um die Überschriften werden bei der Zuordnung ignoriert."],
      ["Wird die Kopfzeile für jede Datei wiederholt?", "Nein. Die erste Zeile jeder Datei gilt als ihre Kopfzeile, und die zusammengeführte Datei bekommt eine einzige Kopfzeile ganz oben."],
      ["Kann ich CSV-Dateien zu einer Excel-Datei zusammenführen?", "Ja. Wähle Excel als Ausgabeformat, und die zusammengeführten Zeilen werden als ein .xlsx-Tabellenblatt gespeichert. Du kannst als Eingabe auch CSV- und Excel-Dateien mischen."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-files": {
    name: "Excel zusammenführen",
    title: "Excel-Dateien zusammenführen - kostenlos, ohne Upload",
    h1: ["Excel-Dateien", "zusammenführen."],
    description:
      "Führe mehrere Excel-Arbeitsmappen direkt im Browser in einer Tabelle zusammen. Für .xlsx und .xls, mit Spaltenzuordnung nach Überschrift und ohne Upload.",
    lede: "Schluss mit Kopieren und Einfügen zwischen Arbeitsmappen. Füge deine .xlsx- oder .xls-Dateien hinzu, und SheetUtils hängt alle Tabellenblätter untereinander und richtet die Spalten nach ihren Überschriften aus.",
    steps: [
      ["Arbeitsmappen hinzufügen", "Leg deine Excel-Dateien ab. Jede Arbeitsmappe wird lokal geöffnet, ihre Tabellenblätter und Zeilenzahlen werden aufgelistet."],
      ["Art des Zusammenführens wählen", "Häng alle Tabellenblätter aller Arbeitsmappen untereinander oder nur das jeweils erste. Ordne Spalten nach Überschrift zu, damit nichts verrutscht."],
      ["Eine Arbeitsmappe herunterladen", "Speichere eine einzige .xlsx-Datei mit allen Zeilen in einem Tabellenblatt oder exportiere stattdessen CSV."],
    ],
    points: [
      ["Jedes Tabellenblatt, jede Arbeitsmappe", "Führe alle Tabellenblätter aller Dateien in einem Durchgang zusammen, ohne Excel zu öffnen oder ein Makro zu schreiben."],
      ["Zahlen bleiben Zahlen", "Numerische Zellen bleiben numerisch. IDs mit führenden Nullen und lange Kontonummern bleiben als Text erhalten."],
      ["Liest auch alte Formate", "Liest .xlsx, .xls, .xlsm, .xlsb und .ods, und du kannst auch CSV-Dateien dazumischen."],
    ],
    faqs: [
      ["Werden alle Tabellenblätter jeder Arbeitsmappe zusammengeführt?", "Standardmäßig ja: Jedes Tabellenblatt jeder Arbeitsmappe landet untereinander in einem Tabellenblatt. Schalte die Option für alle Tabellenblätter aus, um nur das erste jeder Datei zu verwenden."],
      VALUES_ONLY,
      ["Kann ich Excel- und CSV-Dateien gemeinsam zusammenführen?", "Ja. Als Eingabe geht jede Mischung aus Excel-, CSV- und TSV-Dateien. Alle werden als Tabellen gelesen und auf dieselbe Weise zusammengeführt."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-sheets": {
    name: "Excel-Blätter verbinden",
    title: "Excel-Tabellenblätter zusammenführen - kostenlos",
    h1: ["Excel-Tabellenblätter", "zusammenführen."],
    description:
      "Führe alle Tabellenblätter einer Excel-Arbeitsmappe im Browser in einem einzigen zusammen. Spalten werden nach Überschrift zugeordnet. Ohne Upload, ohne Makro.",
    lede: "Aus einer Arbeitsmappe mit einem Blatt pro Monat, Region oder Team wird eine lange Tabelle. Leg sie ab, und alle Tabellenblätter landen untereinander in einem einzigen, die Spalten nach Namen ausgerichtet.",
    steps: [
      ["Arbeitsmappe ablegen", "Füge die Excel-Datei mit den Tabellenblättern hinzu. Alle Blätter werden erkannt und gezählt."],
      ["Art des Zusammenführens wählen", "Lass die Option für alle Tabellenblätter eingeschaltet, ordne Spalten nach Überschrift zu und ergänze auf Wunsch eine Spalte, die festhält, aus welchem Tabellenblatt jede Zeile stammt."],
      ["Ein Tabellenblatt herunterladen", "Speichere eine Arbeitsmappe mit allen Zeilen in einem Tabellenblatt oder exportiere sie als CSV."],
    ],
    points: [
      ["Kein VBA, kein Power Query", "Die üblichen Antworten laufen auf ein Makro oder eine Abfrage hinaus. Hier reichen einmal Ablegen und ein Klick."],
      ["Merkt sich das Quellblatt", "Die Quellspalte speichert Datei- und Blattnamen. So kannst du Januar und Februar weiterhin auseinanderhalten."],
      ["Kommt mit ungleichen Blättern klar", "Tabellenblätter mit zusätzlichen oder fehlenden Spalten werden nach Überschrift ausgerichtet, statt verschobene Daten zu liefern."],
    ],
    faqs: [
      ["Kann ich Tabellenblätter aus mehreren Arbeitsmappen auf einmal zusammenführen?", "Ja. Füge mehr als eine Arbeitsmappe hinzu, und alle Tabellenblätter aus allen Dateien landen im selben Tabellenblatt."],
      ["Was ist, wenn die Tabellenblätter unterschiedliche Spalten haben?", "Das Ergebnis enthält jede Spalte, die in irgendeinem Tabellenblatt vorkommt. Zeilen aus einem Blatt, dem eine Spalte fehlt, bleiben in dieser Spalte leer."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "csv-files-to-excel-sheets": {
    name: "CSVs in Excel-Blätter",
    title: "Mehrere CSV-Dateien in eine Excel-Arbeitsmappe packen",
    h1: ["CSV-Dateien in einer", "Excel-Arbeitsmappe bündeln."],
    description:
      "Pack mehrere CSV-Dateien in eine einzige Excel-Arbeitsmappe, jede auf ein eigenes Tabellenblatt. Läuft im Browser, erhält führende Nullen, ohne Upload.",
    lede: "Mach aus einem Ordner voller CSV-Exporte eine aufgeräumte .xlsx-Datei mit einem eigenen Tabellenblatt für jede Datei. Die Blattnamen kommen von den Dateinamen.",
    steps: [
      ["CSV-Dateien hinzufügen", "Leg alle CSV-Dateien ab, die zusammengehören. Jede wird lokal gelesen."],
      ["Jede Datei auf ein eigenes Tabellenblatt", "Die Option für getrennte Tabellenblätter ist standardmäßig eingeschaltet. Schalte sie aus, wenn du lieber alles in einem Tabellenblatt untereinander haben willst."],
      ["Arbeitsmappe herunterladen", "Speichere eine einzige .xlsx-Datei mit einem Tabellenblatt pro CSV-Datei."],
    ],
    points: [
      ["Ein Blatt pro Datei", "Jede CSV-Datei wird zu einem Tabellenblatt mit dem Namen der Datei. So findest du dich in der Arbeitsmappe leicht zurecht."],
      ["Führende Nullen bleiben", "Codes wie 00123 werden als Text gespeichert, und lange IDs landen nicht in wissenschaftlicher Schreibweise."],
      ["Jedes Trennzeichen", "Dateien mit Komma, Semikolon, Tabulator oder senkrechtem Strich als Trennzeichen werden automatisch erkannt."],
    ],
    faqs: [
      ["Wie werden die Tabellenblätter benannt?", "Jedes Tabellenblatt bekommt den Namen seiner CSV-Datei ohne Endung, gekürzt auf die Excel-Grenze von 31 Zeichen. Doppelte Namen bekommen eine Nummer angehängt."],
      ["Dürfen die Dateien unterschiedliche Spalten haben?", "Ja. Weil jede Datei auf ein eigenes Tabellenblatt kommt, müssen die Dateien keinerlei gemeinsame Struktur haben."],
      ["Gibt es eine Grenze für Zeilen pro Tabellenblatt?", "Ein Excel-Tabellenblatt fasst höchstens 1.048.576 Zeilen. Eine CSV-Datei mit mehr Zeilen muss vorher aufgeteilt werden."],
      PRIVATE,
      FREE,
    ],
  },
  "split-csv": {
    name: "CSV aufteilen",
    title: "CSV-Datei aufteilen - online, kostenlos, jede Größe",
    h1: ["Große CSV-Datei", "in kleinere aufteilen."],
    description:
      "Teile eine große CSV-Datei nach Zeilenzahl oder Anzahl der Teile in kleinere auf. Schafft mehrere Gigabyte im Browser, behält die Kopfzeile, ohne Upload.",
    lede: "Wenn eine CSV-Datei für Excel oder ein Importformular zu groß ist, zerleg sie in Stücke. Leg die Zeilen pro Datei fest, behalte die Kopfzeile in jedem Teil und lade alles herunter.",
    steps: [
      ["CSV-Datei ablegen", "Wähle die Datei, die du aufteilen willst. Sie wird in kleinen Stücken direkt von deinem Datenträger gelesen, deshalb lassen sich auch sehr große Dateien öffnen."],
      ["Größe der Teile festlegen", "Wähle eine Zeilenzahl pro Datei oder eine Anzahl gleich großer Dateien. Behalte die Kopfzeile in jedem Teil, wenn du sie brauchst."],
      ["Teile herunterladen", "Speichere jeden Teil einzeln oder hol dir alle in einem einzigen ZIP."],
    ],
    points: [
      ["Für riesige Dateien gebaut", "Die Datei wird nie am Stück in den Arbeitsspeicher geladen. So lassen sich CSV-Dateien mit mehreren Gigabyte auf einem gewöhnlichen Laptop aufteilen."],
      ["Kopfzeile in jedem Teil", "Jede Ausgabedatei kann mit der ursprünglichen Kopfzeile beginnen und lässt sich so für sich allein importieren."],
      ["Zeilen werden nie zerschnitten", "Zellen in Anführungszeichen, die Zeilenumbrüche enthalten, werden erkannt. Ein Datensatz bleibt also immer ganz."],
    ],
    faqs: [
      ["Wie teile ich eine CSV-Datei auf, die für Excel zu groß ist?", "Excel kann höchstens 1.048.576 Zeilen pro Tabellenblatt anzeigen. Stell die Zeilen pro Datei auf 1.000.000, dann lässt sich jeder Teil in Excel öffnen, mit Platz für die Kopfzeile."],
      ["Behält jede Teildatei die Kopfzeile?", "Ja, wenn die Option zum Behalten der Kopfzeile eingeschaltet ist, und das ist der Standard. Jeder Teil beginnt mit der Kopfzeile der Originaldatei."],
      ["Wie groß darf die CSV-Datei sein?", "Dateien mit mehreren Gigabyte funktionieren. Das Tool durchsucht die Datei stückweise und schneidet sie an Zeilengrenzen, ohne sie ganz zu laden. Der Speicherbedarf bleibt daher gering."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel": {
    name: "Excel aufteilen",
    title: "Excel-Datei in mehrere Dateien aufteilen - kostenlos",
    h1: ["Excel-Tabelle", "in mehrere Dateien aufteilen."],
    description:
      "Teile eine Excel-Tabelle im Browser nach Zeilenzahl in mehrere kleinere Arbeitsmappen auf. Die Kopfzeile bleibt in jeder Datei. Ohne Upload, ohne Anmeldung.",
    lede: "Mach aus einem langen Tabellenblatt mehrere kleinere Arbeitsmappen. Du legst fest, wie viele Zeilen in jede Datei kommen, und jeder Teil behält die Kopfzeile.",
    steps: [
      ["Arbeitsmappe ablegen", "Füge eine .xlsx- oder .xls-Datei hinzu und wähle das Tabellenblatt, das du aufteilen willst."],
      ["Größe der Teile festlegen", "Gib die Zeilen pro Datei ein oder die Anzahl der Dateien, die du haben willst."],
      ["Teile herunterladen", "Jeder Teil wird als eigene Arbeitsmappe gespeichert. Lade sie einzeln oder zusammen als ZIP herunter."],
    ],
    points: [
      ["Tabellenblatt auswählen", "Bei Arbeitsmappen mit mehreren Tabellenblättern wählst du, welches aufgeteilt wird."],
      ["Ausgabe als Excel oder CSV", "Die Teile werden standardmäßig als .xlsx geschrieben, oder als CSV, wenn ein anderes System sie einlesen soll."],
      ["Kopfzeile in jedem Teil", "Jede Datei beginnt mit der ursprünglichen Kopfzeile und ist damit für sich allein verständlich."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Kann ich eine Excel-Datei in gleich große Teile aufteilen?", "Ja. Wechsle von Zeilen pro Datei auf Anzahl der Dateien, und die Zeilen werden so gleichmäßig wie möglich verteilt."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-sheets": {
    name: "Excel-Blätter trennen",
    title: "Excel-Tabellenblätter einzeln speichern - kostenlos",
    h1: ["Excel-Tabellenblätter", "als einzelne Dateien speichern."],
    description:
      "Speichere jedes Tabellenblatt einer Excel-Arbeitsmappe im Browser als eigene Datei. Exportiere jedes Blatt als .xlsx oder CSV. Ohne Upload und ohne Makro.",
    lede: "Eine Arbeitsmappe, viele Blätter, und du brauchst jedes als eigene Datei. Leg sie ab, und jedes Tabellenblatt wird einzeln gespeichert und nach seinem Blatt benannt.",
    steps: [
      ["Arbeitsmappe ablegen", "Füge die Excel-Datei hinzu. Alle ihre Tabellenblätter werden erkannt."],
      ["Eine Datei pro Tabellenblatt wählen", "Dieser Modus ist bereits für dich ausgewählt. Entscheide, ob jedes Tabellenblatt als Excel oder CSV gespeichert wird."],
      ["Dateien herunterladen", "Du bekommst eine Datei pro Tabellenblatt, einzeln oder gebündelt in einem ZIP."],
    ],
    points: [
      ["Nach den Blättern benannt", "Jede Ausgabedatei trägt den Namen der Arbeitsmappe und des Tabellenblatts. Du musst nichts von Hand umbenennen."],
      ["Excel oder CSV", "Behalte die Tabellenblätter als .xlsx-Arbeitsmappen oder mach aus jedem eine CSV-Datei für den Import anderswo."],
      ["Kein Makro nötig", "Die klassische Lösung ist ein VBA-Skript. Das hier erledigt dasselbe, ohne Makros zu aktivieren."],
    ],
    faqs: [
      ["Wie werden die Dateien benannt?", "Jede Datei heißt wie die ursprüngliche Arbeitsmappe, gefolgt vom Namen des Tabellenblatts, zum Beispiel budget-January.xlsx."],
      ["Kann ich jedes Tabellenblatt als CSV exportieren?", "Ja. Wähle CSV als Ausgabeformat, und jedes Tabellenblatt wird zu einer eigenen CSV-Datei in UTF-8."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-csv-by-column": {
    name: "CSV nach Spalte teilen",
    title: "CSV nach Spaltenwert aufteilen - kostenloses Online-Tool",
    h1: ["CSV-Datei", "nach Spaltenwerten aufteilen."],
    description:
      "Teile eine CSV-Datei anhand der Werte einer Spalte in einzelne Dateien auf: eine Datei pro Land, Kunde oder Kategorie. Läuft im Browser, ohne Upload.",
    lede: "Du bekommst eine Datei für jede Region, jeden Kunden oder jeden Status. Wähle eine Spalte, und jeder unterschiedliche Wert darin wird zu einer eigenen CSV-Datei, samt Kopfzeile.",
    steps: [
      ["CSV-Datei ablegen", "Die Datei wird auf deinem Gerät geöffnet, und ihre Spalten werden aufgelistet."],
      ["Spalte zum Aufteilen wählen", "Wähle die Spalte, deren Werte die Gruppen bilden, zum Beispiel Land oder Abteilung."],
      ["Eine Datei pro Wert herunterladen", "Jede Gruppe wird als eigene Datei gespeichert und nach dem Wert benannt. Lade alle zusammen als ZIP herunter."],
    ],
    points: [
      ["Eine Datei pro Wert", "Zeilen mit demselben Wert in der gewählten Spalte landen gemeinsam in derselben Datei."],
      ["Dateien fertig benannt", "Jede Datei heißt wie der Wert, den sie enthält. Du siehst auf einen Blick, welche welche ist."],
      ["Kopfzeile überall dabei", "Jede Ausgabedatei beginnt mit der ursprünglichen Kopfzeile."],
    ],
    faqs: [
      ["Was passiert mit Zeilen, in denen die Spalte leer ist?", "Sie werden in einer eigenen Datei zusammengefasst. Es gehen also keine Zeilen verloren."],
      ["Wie viele Dateien können entstehen?", "Bis zu 2.000. Hat die Spalte mehr unterschiedliche Werte, ist sie vermutlich eine ID-Spalte und keine Kategorie, und das Tool bittet dich, eine andere zu wählen."],
      ["Werden Werte exakt verglichen?", "Ja. Werte werden so verglichen, wie sie geschrieben sind, Paris und paris gelten also als zwei Gruppen. Schick die Datei vorher durch das Tool zum Bereinigen oder zum Suchen und Ersetzen, wenn du sie vereinheitlichen musst."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-by-column": {
    name: "Excel nach Spalte teilen",
    title: "Excel nach Spaltenwert in Dateien aufteilen - kostenlos",
    h1: ["Excel-Tabelle", "nach Spaltenwerten aufteilen."],
    description:
      "Teile eine Excel-Tabelle anhand der Werte einer Spalte in mehrere Dateien auf, eine Arbeitsmappe pro Gruppe. Kostenlos im Browser, ohne Upload und ohne VBA.",
    lede: "Schick jeder Führungskraft nur ihre eigenen Zeilen. Wähle eine Spalte, und die Tabelle wird in eine Arbeitsmappe pro unterschiedlichem Wert zerlegt.",
    steps: [
      ["Arbeitsmappe ablegen", "Füge eine .xlsx- oder .xls-Datei hinzu und wähle das Tabellenblatt, mit dem du arbeiten willst."],
      ["Spalte zum Aufteilen wählen", "Wähle die Spalte, die die Gruppen bildet, zum Beispiel Region, Verantwortlicher oder Monat."],
      ["Eine Datei pro Wert herunterladen", "Jede Gruppe wird zu einer eigenen Arbeitsmappe, benannt nach dem Wert. Lade sie als ZIP herunter."],
    ],
    points: [
      ["Ersetzt ein VBA-Makro", "Für diese Aufgabe schreibt man normalerweise ein Skript. Hier dauert sie ein paar Sekunden und braucht keinen Code."],
      ["Ausgabe als Excel oder CSV", "Speichere jede Gruppe als .xlsx-Arbeitsmappe oder als CSV-Datei."],
      ["Kopfzeile in jeder Datei", "Jede Ausgabe beginnt mit der Kopfzeile des ursprünglichen Tabellenblatts."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Wie viele Dateien können entstehen?", "Bis zu 2.000, eine für jeden unterschiedlichen Wert in der gewählten Spalte."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "join-csv-files": {
    name: "CSV verknüpfen",
    title: "Zwei CSV-Dateien über eine Spalte verknüpfen - kostenlos",
    h1: ["Zwei CSV-Dateien", "über eine gemeinsame Spalte verknüpfen."],
    description:
      "Verknüpfe zwei CSV-Dateien im Browser über eine gemeinsame Schlüsselspalte, wie SVERWEIS oder ein SQL-Join. Spalten der einen Datei kommen in die andere.",
    lede: "Hol den Kundennamen in die Bestelldatei oder die Preise in eine Produktliste. Wähle in jeder Datei die Schlüsselspalte, und die passenden Spalten werden in jeder Zeile ergänzt.",
    steps: [
      ["Beide Dateien hinzufügen", "Leg links die Hauptdatei ab und rechts die Datei, in der Werte nachgeschlagen werden."],
      ["Schlüsselspalten wählen", "Wähle in jeder Datei die Spalte mit dem gemeinsamen Wert, zum Beispiel eine ID, Artikelnummer oder E-Mail-Adresse."],
      ["Verknüpfte Datei herunterladen", "Jede Zeile der Hauptdatei bekommt die passenden Spalten aus der Nachschlagedatei. Speichere sie als CSV oder Excel."],
    ],
    points: [
      ["SVERWEIS ohne Formel", "Keine Bereiche, keine Spaltenindizes und keine #NV-Fehler, denen du nachjagen musst."],
      ["Schlüssel dürfen verschieden heißen", "Die Schlüsselspalte braucht nicht in beiden Dateien dieselbe Überschrift. Du wählst jede einzeln."],
      ["Sieh, was nicht gepasst hat", "Das Ergebnis zeigt, wie viele Zeilen einen Treffer hatten und wie viele nicht."],
    ],
    faqs: [
      ["Ist das ein Left Join oder ein Inner Join?", "Standardmäßig ein Left Join: Jede Zeile der Hauptdatei bleibt erhalten, und die ergänzten Spalten bleiben leer, wo es keinen Treffer gibt. Setze das Häkchen bei der Option für Zeilen mit Treffer, um Zeilen ohne Treffer zu verwerfen. Das ergibt einen Inner Join."],
      ["Was ist, wenn ein Schlüssel in der Nachschlagedatei mehrfach vorkommt?", "Es wird die erste passende Zeile verwendet. So verhält sich auch SVERWEIS (VLOOKUP)."],
      ["Müssen die Schlüsselspalten gleich heißen?", "Nein. Du wählst die Schlüsselspalte in jeder Datei getrennt. So lässt sich customer_id in der einen Datei mit id in der anderen abgleichen."],
      PRIVATE,
      FREE,
    ],
  },
  "join-excel-files": {
    name: "SVERWEIS ohne Formel",
    title: "SVERWEIS zwischen zwei Excel-Dateien online - kostenlos",
    h1: ["Zwei Excel-Dateien", "ohne SVERWEIS verknüpfen."],
    description:
      "Schlage Werte zwischen zwei Excel-Dateien nach und ergänze die passenden Spalten, ohne SVERWEIS (VLOOKUP) oder XVERWEIS zu schreiben. Im Browser, ohne Upload.",
    lede: "Spar dir die Formel, die absoluten Bezüge und die #NV-Fehler. Leg zwei Arbeitsmappen ab, wähle die Spalte, die sie gemeinsam haben, und die passenden Daten werden in einem Tabellenblatt zusammengeführt.",
    steps: [
      ["Beide Arbeitsmappen hinzufügen", "Leg links die Hauptmappe ab und rechts die Nachschlagemappe, dann wähle in jeder das Tabellenblatt."],
      ["Schlüsselspalten wählen", "Wähle in jedem Tabellenblatt die Spalte, die den gemeinsamen Wert enthält."],
      ["Verknüpftes Tabellenblatt herunterladen", "Das Haupttabellenblatt wird gespeichert, ergänzt um die Nachschlagespalten in jeder passenden Zeile."],
    ],
    points: [
      ["Alle Spalten auf einmal", "Ein SVERWEIS liefert eine Spalte pro Formel. Hier kommen alle Spalten des Nachschlageblatts in einem Schritt herüber."],
      ["Keine kaputten Bezüge", "Das Ergebnis besteht aus reinen Werten. Nichts geht kaputt, wenn die andere Arbeitsmappe verschoben oder geschlossen wird."],
      ["Toleranter Abgleich", "Groß- und Kleinschreibung lässt sich auf Wunsch ignorieren, Leerzeichen am Rand werden immer ignoriert."],
    ],
    faqs: [
      ["Worin unterscheidet sich das von SVERWEIS (VLOOKUP)?", "Das Ergebnis ist dasselbe, als würdest du jede Spalte mit SVERWEIS nachschlagen und dann als Werte einfügen. Du schreibst keine Formel, die Schlüsselspalte kann irgendwo im Tabellenblatt stehen, und die Ausgabe hängt nicht davon ab, dass die andere Arbeitsmappe geöffnet bleibt."],
      ["Was passiert mit Zeilen ohne Treffer?", "Sie bleiben erhalten, die ergänzten Spalten bleiben leer. Es sei denn, du setzt das Häkchen bei der Option, nur Zeilen mit Treffer zu behalten."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
