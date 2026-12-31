// Vergleichen und prüfen.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE } from "./tools.shared.ts";

export const inspect = {
  "compare-csv-files": {
    name: "CSV vergleichen",
    title: "Zwei CSV-Dateien vergleichen - kostenloses Diff-Tool",
    h1: ["Zwei CSV-Dateien vergleichen", "und Änderungen sehen."],
    description:
      "Vergleiche zwei CSV-Dateien und sieh hinzugefügte, entfernte und geänderte Zeilen, mit hervorgehobenen Zellen. Läuft im Browser, ganz ohne Upload deiner Daten.",
    lede: "Finde genau heraus, worin sich der Export von letzter Woche vom heutigen unterscheidet. Zeilen werden über eine Schlüsselspalte zugeordnet, eine andere Sortierung taucht also nicht als Rauschen auf.",
    steps: [
      ["Beide Dateien hinzufügen", "Leg links die ursprüngliche Datei ab und rechts die neuere."],
      ["Zuordnung der Zeilen wählen", "Wähle eine Schlüsselspalte wie eine ID oder E-Mail-Adresse, oder vergleiche Zeile für Zeile der Reihe nach."],
      ["Unterschiede prüfen", "Hinzugefügte, entfernte und geänderte Zeilen werden aufgelistet, die geänderten Zellen sind markiert. Lade das Ergebnis als Bericht herunter."],
    ],
    points: [
      ["Zuordnung über Schlüssel, nicht über Zeilennummer", "Zeilen werden über eine Spalte deiner Wahl gepaart. Eine umsortierte Datei gilt also nicht als komplett verschieden."],
      ["Änderungen auf Zellebene", "Bei geänderten Zeilen siehst du alten und neuen Wert nebeneinander, genau in der betroffenen Zelle."],
      ["Bericht zum Exportieren", "Speichere jeden Unterschied als CSV, zum Weitergeben oder als Nachweis."],
    ],
    faqs: [
      ["Wie werden die Zeilen der beiden Dateien einander zugeordnet?", "Wähle eine Schlüsselspalte, die jeden Datensatz kennzeichnet, etwa eine ID. Zeilen mit demselben Schlüssel werden Zelle für Zelle verglichen. Gibt es keine solche Spalte, wähle die Zeilenposition, und die Dateien werden Zeile für Zeile verglichen."],
      ["Was ist, wenn die Zeilen in anderer Reihenfolge stehen?", "Nimm eine Schlüsselspalte. Zeilen werden dann über ihren Schlüsselwert zugeordnet, egal wo sie stehen. Die Reihenfolge spielt keine Rolle."],
      ["Was ist, wenn die Spalten in anderer Reihenfolge stehen?", "Spalten werden nach Überschrift zugeordnet, nicht nach Position. Eine Spalte, die es nur in einer Datei gibt, erscheint als hinzugefügte oder entfernte Werte."],
      PRIVATE,
      FREE,
    ],
  },
  "compare-excel-files": {
    name: "Excel vergleichen",
    title: "Zwei Excel-Dateien vergleichen - Unterschiede finden",
    h1: ["Zwei Excel-Dateien vergleichen", "und Unterschiede finden."],
    description:
      "Vergleiche zwei Excel-Tabellen und hebe die Unterschiede hervor: hinzugefügte Zeilen, entfernte Zeilen, geänderte Zellen. Kostenlos im Browser, ohne Upload.",
    lede: "Zwei Versionen derselben Arbeitsmappe und keine Ahnung, was sich geändert hat? Leg beide ab und du bekommst eine klare Liste der neuen, fehlenden und bearbeiteten Zeilen.",
    steps: [
      ["Beide Arbeitsmappen hinzufügen", "Leg links die ältere Version ab und rechts die neuere, dann wähle in jeder das Tabellenblatt."],
      ["Zuordnung der Zeilen wählen", "Ordne über eine Schlüsselspalte wie eine Rechnungsnummer zu oder vergleiche nach Zeilenposition."],
      ["Unterschiede prüfen", "Jede hinzugefügte, entfernte und geänderte Zeile wird aufgelistet, bei bearbeiteten Zellen mit altem und neuem Wert."],
    ],
    points: [
      ["Versionsvergleich ohne Add-Ins", "Kein Inquire-Add-In, keine Formeln, kein Makro. Nur zwei Dateien und ein Ergebnis."],
      ["Tabellenblätter wählen", "Vergleiche ein beliebiges Tabellenblatt der ersten Arbeitsmappe mit einem beliebigen der zweiten."],
      ["Diff-Bericht zum Weitergeben", "Lade die Unterschiede als Datei herunter, die du an Kolleginnen und Kollegen schicken kannst."],
    ],
    faqs: [
      ["Werden Formeln oder Werte verglichen?", "Werte. Der Vergleich betrachtet, was jede Zelle anzeigt. Eine Formel, die jetzt ein anderes Ergebnis liefert, wird also als geänderter Wert gemeldet."],
      ["Kann ich zwei Tabellenblätter derselben Arbeitsmappe vergleichen?", "Ja. Füge dieselbe Arbeitsmappe auf beiden Seiten hinzu und wähle auf jeder ein anderes Tabellenblatt."],
      ["Zählt Formatierung als Unterschied?", "Nein. Farben, Schriftarten und Spaltenbreiten werden ignoriert. Verglichen werden nur die Zellinhalte."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-viewer": {
    name: "CSV-Viewer",
    title: "Große CSV-Datei öffnen - Online-Viewer für riesige CSVs",
    h1: ["CSV-Datei öffnen,", "die für Excel zu groß ist."],
    description:
      "Öffne und durchsuche CSV-Dateien mit Millionen Zeilen, die Excel nicht laden kann. Ein kostenloser Online-Viewer, der im Browser läuft, ohne Upload der Datei.",
    lede: "Excel hört bei 1.048.576 Zeilen auf und wird schon lange vorher langsam. Dieser Viewer indexiert die Datei auf deinem Datenträger und zeigt jede Zeile sofort an, selbst in einer Datei mit mehreren Gigabyte.",
    steps: [
      ["CSV-Datei ablegen", "Wähle die Datei. Sie bleibt auf deinem Computer und wird in kleinen Stücken gelesen."],
      ["Auf den Index warten", "SheetUtils durchläuft die Datei einmal, um die Zeilen zu zählen. Ein Gigabyte dauert meist ein paar Sekunden."],
      ["Scrollen oder zu einer Zeile springen", "Blättere durch die ganze Tabelle oder tippe eine Zeilennummer ein, um direkt dorthin zu springen."],
    ],
    points: [
      ["Kein Zeilenlimit", "Zig Millionen Zeilen sind kein Problem, weil immer nur die Zeilen auf dem Bildschirm in den Arbeitsspeicher gelesen werden."],
      ["Sofort zur Zeile springen", "Geh direkt zu Zeile 5.000.000, ohne dich durch alles davor zu scrollen."],
      ["Öffnet auch andere Formate", "Excel-, TSV- und JSON-Dateien lassen sich im selben Raster ansehen."],
    ],
    faqs: [
      ["Wie kann es Dateien öffnen, die Excel nicht schafft?", "Excel lädt eine Datei komplett in den Arbeitsspeicher und hat eine harte Grenze von 1.048.576 Zeilen. Dieser Viewer baut einen schlanken Index dafür auf, wo jede Zeile beginnt, und liest dann nur die paar Zeilen, die gerade sichtbar sind."],
      ["Wie groß darf die CSV-Datei sein?", "Dateien mit mehreren Gigabyte und zig Millionen Zeilen funktionieren auf einem gewöhnlichen Laptop, weil die Datei selbst nie im Arbeitsspeicher liegt."],
      ["Kann ich die Datei bearbeiten?", "Nein, der Viewer zeigt nur an. Um eine riesige Datei in Excel zu bearbeiten, zerleg sie mit dem Tool zum Aufteilen in Teile unterhalb des Zeilenlimits."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-viewer": {
    name: "Excel-Viewer",
    title: "Excel-Viewer online - XLSX ohne Excel öffnen",
    h1: ["Excel-Datei", "ohne Excel öffnen."],
    description:
      "Sieh dir .xlsx- und .xls-Dateien online an, ohne Microsoft Excel. Ein kostenloser Viewer, der im Browser läuft. Deine Arbeitsmappe wird nie hochgeladen.",
    lede: "Jemand hat dir eine Tabelle geschickt, und auf diesem Computer gibt es kein Office. Leg die Datei ab und lies jedes Tabellenblatt, ohne etwas zu installieren oder hochzuladen.",
    steps: [
      ["Arbeitsmappe ablegen", "Wähle eine .xlsx-, .xls-, .xlsm-, .xlsb- oder .ods-Datei. Sie wird in deinem Browser geöffnet."],
      ["Tabellenblatt wählen", "Wechsle über das Tabellenblatt-Menü zwischen den Tabellenblättern der Arbeitsmappe."],
      ["Daten durchsehen", "Scrolle durch die Zeilen oder spring zu einer Zeilennummer."],
    ],
    points: [
      ["Keine Office-Lizenz nötig", "Lies Tabellen auf jedem Gerät mit Browser, auch auf Chromebooks und gemeinsam genutzten Computern."],
      ["Von Grund auf privat", "Anders als bei Cloud-Viewern wird die Arbeitsmappe zum Anzeigen an keinen fremden Server geschickt."],
      ["Alle Tabellenblätter verfügbar", "Jedes Tabellenblatt der Arbeitsmappe lässt sich öffnen, nicht nur das erste."],
    ],
    faqs: [
      ["Kann ich eine .xlsx-Datei öffnen, ohne Excel installiert zu haben?", "Ja. Der Viewer liest die Arbeitsmappe direkt in deinem Browser. Du brauchst also weder Excel noch ein Microsoft-Konto noch andere Software."],
      ["Welche Excel-Formate kann er öffnen?", "Er öffnet .xlsx, .xls, .xlsm, .xlsb und OpenDocument-Dateien (.ods), außerdem CSV, TSV und JSON."],
      ["Zeigt er Formatierung und Diagramme?", "Nein. Er zeigt die Werte jeder Zelle als schlichtes Raster. Farben, Diagramme und Bilder werden nicht dargestellt."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-row-counter": {
    name: "CSV-Zeilen zählen",
    title: "Zeilen einer CSV-Datei zählen - online, jede Größe",
    h1: ["Zeilen einer CSV-Datei", "zählen."],
    description:
      "Zähle Zeilen und Spalten in CSV-, Excel- und JSON-Dateien jeder Größe im Browser. Klappt auch bei Dateien, die zum Öffnen zu groß sind. Kostenlos, ohne Upload.",
    lede: "Finde heraus, wie viele Datensätze eine Datei enthält, ohne sie zu öffnen. CSV-Dateien mit mehreren Gigabyte sind in Sekunden gezählt, und mehrere Dateien lassen sich auf einmal zusammenzählen.",
    steps: [
      ["Dateien ablegen", "Füge eine Datei hinzu oder viele. CSV-Dateien werden stückweise direkt von deinem Datenträger gelesen."],
      ["Kurz warten", "Die Zeilen werden gezählt, während die Datei gelesen wird. Auch sehr große Dateien sind schnell fertig."],
      ["Summen ablesen", "Sieh die Zahl der Zeilen und Spalten für jede Datei und die Summe über alle."],
    ],
    points: [
      ["Zählt Datensätze, nicht Textzeilen", "Zeilenumbrüche in Zellen mit Anführungszeichen werden richtig behandelt. Das Ergebnis entspricht also der Zahl der Datensätze."],
      ["Jede Größe", "Dateien weit jenseits der Excel-Grenze von 1.048.576 Zeilen werden gezählt, ohne sie in den Arbeitsspeicher zu laden."],
      ["Mehrere Dateien auf einmal", "Leg einen ganzen Stapel ab und du bekommst die Zahl pro Datei und eine Gesamtsumme."],
    ],
    faqs: [
      ["Wird die Kopfzeile mitgezählt?", "Nein. Gezählt werden die Datenzeilen, die Kopfzeile bleibt außen vor."],
      ["Warum weicht das Ergebnis von der Zahl der Textzeilen ab?", "Eine Zelle kann Zeilenumbrüche enthalten, wenn sie in Anführungszeichen steht. Beim Zählen der Textzeilen würde so ein Datensatz mehrfach gezählt. Dieses Tool zählt Datensätze, also das, was eine Datenbank oder Excel sehen würde."],
      ["Woran erkenne ich, ob meine Datei für Excel zu groß ist?", "Liegt die Zeilenzahl über 1.048.575 Datenzeilen, passt die Datei nicht auf ein Excel-Tabellenblatt. Zerleg sie mit dem Tool zum Aufteilen in Teile oder öffne sie mit dem Viewer."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
