// Umwandeln zwischen Formaten.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, TSV_VS_CSV, convertSteps } from "./tools.shared.ts";

export const convert = {
  "csv-to-excel": {
    name: "CSV in Excel",
    title: "CSV in Excel umwandeln (XLSX) - kostenlos, ohne Upload",
    h1: ["CSV in Excel", "umwandeln."],
    description:
      "Wandle CSV im Browser in Excel (.xlsx) um. Führende Nullen und lange Zahlen bleiben erhalten, das Trennzeichen wird automatisch erkannt. Ohne Upload.",
    lede: "Mach aus jeder CSV-Datei eine echte .xlsx-Datei, ohne den Import-Assistenten von Excel. Postleitzahlen behalten ihre führenden Nullen, und lange IDs landen nicht in wissenschaftlicher Schreibweise.",
    steps: convertSteps("CSV", "Excel"),
    points: [
      ["Führende Nullen überleben", "Werte wie 00123 werden als Text gespeichert. Postleitzahlen, Telefonnummern und Artikelnummern sehen also aus, wie sie sollen."],
      ["Trennzeichen automatisch erkannt", "Dateien mit Komma, Semikolon, Tabulator oder senkrechtem Strich als Trennzeichen werden alle automatisch erkannt."],
      ["Mehrere Dateien auf einmal", "Wandle viele CSV-Dateien in einem Rutsch um und lade sie zusammen herunter."],
    ],
    faqs: [
      ["Bleiben führende Nullen erhalten?", "Ja. Ein Wert, der mit einer Null beginnt, etwa 00123, wird als Text statt als Zahl geschrieben. Excel entfernt die Nullen dann nicht."],
      ["Werden lange Zahlen zu wissenschaftlicher Schreibweise?", "Nein. Zahlen mit mehr als 15 Stellen, etwa Karten- oder Sendungsnummern, bleiben Text, weil Excel sie als Zahlen nicht exakt speichern kann."],
      ["Funktioniert es mit CSV-Dateien, die Semikolons als Trennzeichen haben?", "Ja. Das Trennzeichen wird automatisch erkannt. Das gilt auch für die Semikolon-CSVs, die ein deutsches Excel erzeugt."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-csv": {
    name: "Excel in CSV",
    title: "Excel in CSV umwandeln - online, kostenlos, ohne Upload",
    h1: ["Excel in CSV", "umwandeln."],
    description:
      "Wandle Excel (.xlsx, .xls) im Browser in CSV um. Jedes Tabellenblatt wird zu einer eigenen CSV-Datei in UTF-8. Ohne Anmeldung, ohne Upload deiner Arbeitsmappe.",
    lede: "Mach aus einer Arbeitsmappe sauberes UTF-8-CSV, das jede Datenbank, jedes Skript und jedes Importformular annimmt. Bei Arbeitsmappen mit mehreren Tabellenblättern bekommst du eine CSV-Datei pro Blatt.",
    steps: convertSteps("Excel", "CSV"),
    points: [
      ["Eine CSV-Datei pro Tabellenblatt", "Arbeitsmappen mit mehreren Tabellenblättern werden Blatt für Blatt exportiert, jede Datei nach ihrem Blatt benannt."],
      ["UTF-8, das Excel wieder richtig öffnet", "Umlaute, Akzente und nichtlateinische Zeichen bleiben erhalten und lesbar, auch wenn du die CSV-Datei wieder in Excel öffnest."],
      ["Liest ältere Formate", "Funktioniert mit .xlsx, .xls, .xlsm, .xlsb und OpenDocument-Dateien (.ods)."],
    ],
    faqs: [
      ["Was passiert bei einer Arbeitsmappe mit mehreren Tabellenblättern?", "Eine CSV-Datei enthält genau eine Tabelle. Deshalb wird jedes Tabellenblatt als eigene CSV-Datei gespeichert, benannt nach Arbeitsmappe und Blatt. Zum Herunterladen werden sie in einem ZIP gebündelt."],
      ["In welcher Kodierung wird die CSV-Datei gespeichert?", "In UTF-8. Enthalten die Daten Umlaute, Akzente oder nichtlateinische Zeichen, wird eine Bytereihenfolge-Marke (BOM) ergänzt, damit Excel sie richtig anzeigt."],
      ["Wie werden Datumswerte exportiert?", "Datumswerte werden in der Form Jahr-Monat-Tag geschrieben, zum Beispiel 2026-03-14. Das lässt sich richtig sortieren und wird von den meisten Systemen verstanden."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-json": {
    name: "CSV in JSON",
    title: "CSV in JSON umwandeln - online, kostenlos, ohne Upload",
    h1: ["CSV in JSON", "umwandeln."],
    description:
      "Wandle CSV im Browser in ein JSON-Array aus Objekten um. Spaltenüberschriften werden zu Schlüsseln, Zahlen bleiben Zahlen. Nichts verlässt deinen Computer.",
    lede: "Mach aus Zeilen ein Array aus Objekten, fertig für eine API oder ein Skript. Die Kopfzeile liefert die Schlüssel, und einfache Zahlen werden als JSON-Zahlen geschrieben.",
    steps: convertSteps("CSV", "JSON"),
    points: [
      ["Array aus Objekten", "Jede Zeile wird zu einem Objekt, dessen Schlüssel deine Spaltenüberschriften sind."],
      ["Sinnvolle Typen", "Einfache Zahlen werden zu JSON-Zahlen. Codes mit führenden Nullen bleiben Strings, damit sie nicht verfälscht werden."],
      ["Lesbare Ausgabe", "Das JSON ist eingerückt und lässt sich direkt in Code oder einen Request-Body einfügen."],
    ],
    faqs: [
      ["Wie sieht die JSON-Ausgabe aus?", "Ein Array mit einem Objekt pro Zeile. Jedes Objekt nimmt die Kopfzeile für seine Schlüssel, zum Beispiel [{\"id\": 1, \"name\": \"Ann\"}]."],
      ["Werden Zahlen in JSON-Zahlen umgewandelt?", "Einfache numerische Werte ja. Werte mit führenden Nullen und Zahlen mit mehr als 15 Stellen bleiben Strings, damit keine Information verloren geht."],
      ["Was ist, wenn eine Überschrift leer ist oder doppelt vorkommt?", "Leere Überschriften heißen column_1, column_2 und so weiter, doppelte bekommen eine Nummer angehängt. So ist jeder Schlüssel in einem Objekt eindeutig."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-csv": {
    name: "JSON in CSV",
    title: "JSON in CSV umwandeln - online, kostenlos, ohne Upload",
    h1: ["JSON in CSV", "umwandeln."],
    description:
      "Wandle ein JSON-Array im Browser in CSV um. Verschachtelte Objekte werden mit Punktnotation zu Spalten aufgelöst. Kostenlos, privat, nichts wird hochgeladen.",
    lede: "Mach aus einer API-Antwort eine Tabelle. Verschachtelte Objekte werden zu Spalten wie address.city aufgelöst, und Datensätze mit fehlenden Schlüsseln bekommen einfach leere Zellen.",
    steps: convertSteps("JSON", "CSV"),
    points: [
      ["Verschachtelte Daten aufgelöst", "Objekte in Objekten werden zu Spalten mit Punktnotation im Namen. Nichts verschwindet in einem unlesbaren Klumpen."],
      ["Kommt mit ungleichen Datensätzen klar", "Die Spalten sind die Vereinigung aller Schlüssel über alle Datensätze. Fehlende Werte werden zu leeren Zellen."],
      ["Versteht API-Hüllen", "Eine Antwort der Form {\"data\": [...]} wird erkannt, und die Liste darin wird verwendet."],
    ],
    faqs: [
      ["Wie werden verschachtelte Objekte behandelt?", "Sie werden aufgelöst. Ein Datensatz wie {\"user\": {\"name\": \"Ann\"}} ergibt eine Spalte namens user.name. Arrays innerhalb eines Datensatzes bleiben als JSON-Text in einer einzelnen Zelle."],
      ["Welche JSON-Struktur wird unterstützt?", "Der übliche Fall ist ein Array aus Objekten. Ein Array aus Arrays funktioniert ebenfalls, genauso ein Objekt, das ein einzelnes Array umschließt, etwa {\"data\": [...]}."],
      ["Was ist, wenn Datensätze unterschiedliche Schlüssel haben?", "Jeder Schlüssel, der in irgendeinem Datensatz vorkommt, wird zu einer Spalte, in der Reihenfolge des ersten Auftretens. Datensätze ohne diesen Schlüssel bekommen eine leere Zelle."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-json": {
    name: "Excel in JSON",
    title: "Excel in JSON umwandeln - online, kostenlos, ohne Upload",
    h1: ["Excel in JSON", "umwandeln."],
    description:
      "Wandle eine Excel-Tabelle im Browser in JSON um. Jede Zeile wird zu einem Objekt mit den Spaltenüberschriften als Schlüsseln. Ohne Upload, ohne Konto.",
    lede: "Exportiere ein Tabellenblatt als JSON für eine Web-App, eine Konfigurationsdatei oder ein Skript. Zeilen werden zu Objekten, Überschriften zu Schlüsseln, und mehrere Tabellenblätter werden nach Blattnamen gruppiert.",
    steps: convertSteps("Excel", "JSON"),
    points: [
      ["Zeilen werden zu Objekten", "Die erste Zeile des Tabellenblatts liefert die Schlüssel für jedes Objekt."],
      ["Kennt mehrere Tabellenblätter", "Eine Arbeitsmappe mit mehreren Tabellenblättern ergibt ein JSON-Objekt mit einem Array pro Blatt."],
      ["Typisierte Werte", "Numerische Zellen werden als Zahlen geschrieben, Text bleibt Text."],
    ],
    faqs: [
      ["Was passiert bei mehreren Tabellenblättern?", "Eine Arbeitsmappe mit einem Tabellenblatt wird zu einem JSON-Array. Bei mehreren ist die Ausgabe ein Objekt, dessen Schlüssel die Blattnamen und dessen Werte Arrays von Zeilen sind."],
      ["Wie werden Datumswerte geschrieben?", "Datumswerte werden als Text in der Form Jahr-Monat-Tag exportiert, etwa 2026-03-14."],
      ["Muss die erste Zeile eine Kopfzeile sein?", "Ja. Die erste Zeile liefert die Schlüssel der Objekte. Leere Überschriften bekommen Namen wie column_3."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-excel": {
    name: "JSON in Excel",
    title: "JSON in Excel umwandeln (XLSX) - kostenlos, ohne Upload",
    h1: ["JSON in Excel", "umwandeln."],
    description:
      "Wandle JSON im Browser in eine Excel-Datei (.xlsx) um. Verschachtelte Felder werden zu Spalten aufgelöst. Kostenlos, privat, ohne Anmeldung und ohne Upload.",
    lede: "Öffne einen API-Export in Excel, ohne ein Skript zu schreiben. Jeder Datensatz wird zu einer Zeile, und verschachtelte Felder bekommen eigene Spalten.",
    steps: convertSteps("JSON", "Excel"),
    points: [
      ["Direkt zu .xlsx", "Spar dir den Umweg über CSV und nimm eine Arbeitsmappe, die sich mit richtigen Spalten öffnet."],
      ["Verschachtelte Felder als Spalten", "Objekte innerhalb von Datensätzen werden mit Punktnotation aufgelöst, etwa customer.email."],
      ["Tabellenblätter aus Schlüsseln", "Ein JSON-Objekt aus mehreren benannten Arrays wird zu einer Arbeitsmappe mit einem Tabellenblatt pro Array."],
    ],
    faqs: [
      ["Wie erscheinen verschachtelte Objekte in Excel?", "Jedes verschachtelte Feld bekommt eine eigene Spalte, benannt mit Punktnotation. Aus {\"address\": {\"city\": \"Pune\"}} wird zum Beispiel eine Spalte namens address.city."],
      ["Kann eine JSON-Datei mehrere Tabellenblätter erzeugen?", "Ja. Ist die Datei ein Objekt, dessen Werte alle Arrays sind, etwa {\"orders\": [...], \"customers\": [...]}, wird jedes Array zu einem eigenen Tabellenblatt."],
      ["Gibt es ein Zeilenlimit?", "Ein Excel-Tabellenblatt fasst 1.048.576 Zeilen. Hat dein JSON mehr Datensätze, wandle es stattdessen in CSV um."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-csv": {
    name: "TSV in CSV",
    title: "TSV in CSV umwandeln - online, kostenlos, ohne Upload",
    h1: ["TSV in CSV", "umwandeln."],
    description:
      "Wandle tabulatorgetrennte TSV-Dateien im Browser in kommagetrenntes CSV um. Werte mit Kommas werden korrekt in Anführungszeichen gesetzt. Ohne Upload.",
    lede: "Stell einen tabulatorgetrennten Export auf übliches kommagetrenntes CSV um. Zellen mit Kommas oder Anführungszeichen werden sauber maskiert, damit die Spalten ausgerichtet bleiben.",
    steps: convertSteps("TSV", "CSV"),
    points: [
      ["Korrekte Anführungszeichen", "Werte mit Kommas, Anführungszeichen oder Zeilenumbrüchen werden nach dem CSV-Standard eingefasst und maskiert."],
      ["Geht auch mit .txt-Exporten", "Tabulatorgetrennte .txt- und .tab-Dateien werden genauso angenommen wie .tsv."],
      ["Mehrere Dateien auf einmal", "Wandle einen ganzen Ordner voller Dateien in einem Durchgang um."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["Was passiert mit Werten, die Kommas enthalten?", "Sie werden im CSV in doppelte Anführungszeichen gesetzt. Das ist der übliche Weg, ein Komma innerhalb einer einzelnen Zelle zu behalten."],
      ["Kann ich eine tabulatorgetrennte .txt-Datei umwandeln?", "Ja. Tabulatorgetrennte Textdateien mit der Endung .txt oder .tab werden genauso behandelt wie .tsv-Dateien."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-tsv": {
    name: "CSV in TSV",
    title: "CSV in TSV umwandeln - online, kostenlos, ohne Upload",
    h1: ["CSV in TSV", "umwandeln."],
    description:
      "Wandle kommagetrenntes CSV im Browser in tabulatorgetrenntes TSV um. Kostenlos und privat, ohne Upload. Ideal für Datenbankimporte und Bioinformatik-Tools.",
    lede: "Manche Datenbanken und Kommandozeilenprogramme wollen Tabulatoren, keine Kommas. Wandle eine CSV-Datei mit einem Klick in tabulatorgetrennte Werte um.",
    steps: convertSteps("CSV", "TSV"),
    points: [
      ["Bereit für Massenimporte", "Erzeugt den tabulatorgetrennten Aufbau, den viele Importbefehle von Datenbanken und Datenpipelines erwarten."],
      ["Trennzeichen erkannt", "Eingaben mit Komma oder Semikolon als Trennzeichen werden beide automatisch erkannt."],
      ["Sicher bei kniffligen Werten", "Zellen mit Tabulatoren oder Zeilenumbrüchen werden in Anführungszeichen gesetzt. So bleibt jeder Datensatz in seiner eigenen Zeile."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["Wann sollte ich TSV statt CSV nehmen?", "Nimm TSV, wenn deine Daten voller Kommas sind, etwa bei Adressen oder Freitext, oder wenn das Programm, in das du importierst, tabulatorgetrennte Eingaben verlangt."],
      ["Was ist, wenn eine Zelle schon einen Tabulator enthält?", "Diese Zelle wird in der Ausgabe in doppelte Anführungszeichen gesetzt, damit der Tabulator nicht für ein Spaltentrennzeichen gehalten wird."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-excel": {
    name: "TSV in Excel",
    title: "TSV in Excel umwandeln (XLSX) - kostenlos, ohne Upload",
    h1: ["TSV in Excel", "umwandeln."],
    description:
      "Wandle tabulatorgetrennte TSV- oder TXT-Dateien im Browser in Excel (.xlsx) um. Führende Nullen bleiben erhalten. Kostenlos, ohne Anmeldung und ohne Upload.",
    lede: "Mach aus einem tabulatorgetrennten Export eine richtige Excel-Arbeitsmappe. Kennungen und Codes bleiben genau so, wie sie geschrieben wurden.",
    steps: convertSteps("TSV", "Excel"),
    points: [
      ["Kein Import-Assistent", "Spar dir die Textimport-Schritte in Excel und nimm eine Arbeitsmappe, in der die Spalten schon getrennt sind."],
      ["Codes bleiben Text", "Führende Nullen und lange Kennungen bleiben erhalten, statt als Zahlen umformatiert zu werden."],
      ["Nimmt .txt und .tab an", "Jede tabulatorgetrennte Textdatei funktioniert, egal mit welcher Endung."],
    ],
    faqs: [
      ["Verändert Excel meine IDs oder Gennamen?", "Werte mit führenden Nullen und Zahlen mit mehr als 15 Stellen werden als Text gespeichert. Anderer Text wird genau so geschrieben, wie er dasteht. Der Konverter wandelt nichts automatisch in ein Datum um."],
      TSV_VS_CSV,
      ["Kann ich mehrere TSV-Dateien auf einmal umwandeln?", "Ja. Jede Datei wird zu einer eigenen Arbeitsmappe, und du kannst alle als ZIP herunterladen."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-tsv": {
    name: "Excel in TSV",
    title: "Excel in TSV umwandeln - online, kostenlos, ohne Upload",
    h1: ["Excel in TSV", "umwandeln."],
    description:
      "Wandle Excel (.xlsx, .xls) im Browser in tabulatorgetrenntes TSV um. Eine TSV-Datei pro Tabellenblatt, in UTF-8. Kostenlos, privat, und nichts wird hochgeladen.",
    lede: "Exportiere eine Arbeitsmappe als tabulatorgetrennten Text für einen Datenbankimport oder eine Analysepipeline. Jedes Tabellenblatt wird in eine eigene UTF-8-Datei geschrieben.",
    steps: convertSteps("Excel", "TSV"),
    points: [
      ["Eine Datei pro Tabellenblatt", "Jedes Tabellenblatt der Arbeitsmappe wird einzeln exportiert und nach dem Blatt benannt."],
      ["Ausgabe in UTF-8", "Sonderzeichen bleiben erhalten, in einer Kodierung, die moderne Programme standardmäßig lesen."],
      ["Liest ältere Formate", "Nimmt .xlsx, .xls, .xlsm, .xlsb und .ods an."],
    ],
    faqs: [
      ["Was passiert bei mehreren Tabellenblättern?", "Jedes Tabellenblatt wird zu einer eigenen .tsv-Datei. Bei mehr als einem Tabellenblatt werden die Dateien zusammen als ZIP angeboten."],
      TSV_VS_CSV,
      ["Wie werden Datumswerte exportiert?", "Als Text in der Form Jahr-Monat-Tag, zum Beispiel 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-markdown": {
    name: "CSV in Markdown",
    title: "CSV in Markdown-Tabelle umwandeln - kostenlos online",
    h1: ["CSV in eine Markdown-Tabelle", "umwandeln."],
    description:
      "Wandle CSV im Browser in eine Markdown-Tabelle um und kopiere sie direkt in ein README, ein GitHub-Issue oder eine Doku-Seite. Kostenlos, sofort, ohne Upload.",
    lede: "Füg Daten als richtige Tabelle in ein README, einen Pull Request oder ein Wiki ein. Die erste Zeile wird zur Kopfzeile, und senkrechte Striche werden für dich maskiert.",
    steps: convertSteps("CSV", "Markdown"),
    points: [
      ["Tabellen im GitHub-Stil", "Die Ausgabe nutzt die Pipe-Tabellen-Syntax, die GitHub, GitLab, Notion, Obsidian und die meisten Markdown-Programme verstehen."],
      ["Kopieren mit einem Klick", "Kopiere die Tabelle in die Zwischenablage, statt eine Datei herunterzuladen."],
      ["Sonderzeichen maskiert", "Senkrechte Striche in Zellen werden maskiert, und Zeilenumbrüche werden zu <br>. Die Tabelle bricht also nicht."],
    ],
    faqs: [
      ["Welche Markdown-Variante wird erzeugt?", "Pipe-Tabellen nach GitHub Flavored Markdown: eine Kopfzeile, eine Trennzeile aus Bindestrichen, dann eine Zeile pro Datenzeile. Das wird auf GitHub, GitLab, Bitbucket und in den meisten Dokumentationswerkzeugen dargestellt."],
      ["Was passiert mit Zellen, die einen senkrechten Strich enthalten?", "Der senkrechte Strich wird mit einem Backslash maskiert. So erscheint er als Text, statt eine neue Spalte zu beginnen."],
      ["Gibt es eine Größenbeschränkung für Markdown-Tabellen?", "Der Konverter hat keine Grenze, aber sehr lange Tabellen sind in Markdown schwer zu lesen. Ab ein paar hundert Zeilen ist ein Link auf eine CSV-Datei meist besser."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-markdown": {
    name: "Excel in Markdown",
    title: "Excel in Markdown-Tabelle umwandeln - kostenlos online",
    h1: ["Excel in eine Markdown-Tabelle", "umwandeln."],
    description:
      "Wandle eine Excel-Tabelle im Browser in eine Markdown-Tabelle um. Kopiere sie in ein README, Wiki oder Issue. Kostenlos, ohne Upload und ohne Add-In.",
    lede: "Bring eine Tabelle aus der Tabellenkalkulation in die Dokumentation, ohne sie abzutippen. Jedes Tabellenblatt wird zu einer Markdown-Tabelle, die du kopieren und einfügen kannst.",
    steps: convertSteps("Excel", "Markdown"),
    points: [
      ["Kein Add-In nötig", "In Excel muss nichts installiert werden. Arbeitsmappe ablegen und das Ergebnis kopieren."],
      ["Eine Tabelle pro Tabellenblatt", "Arbeitsmappen mit mehreren Tabellenblättern ergeben für jedes eine eigene Markdown-Datei."],
      ["Fertig für die Doku", "Die Ausgabe passt direkt in READMEs, Wikis, Issues und Seiten statischer Websites."],
    ],
    faqs: [
      ["Bleibt Zellformatierung wie Fettdruck erhalten?", "Nein. Umgewandelt werden die Werte, nicht ihre Formatierung. Ergänze Markdown-Hervorhebungen von Hand, wo du sie brauchst."],
      ["Was ist mit verbundenen Zellen?", "Markdown-Tabellen können verbundene Zellen nicht darstellen. Der Wert steht in der ersten Zelle des verbundenen Bereichs, die anderen bleiben leer."],
      ["Kann ich nur einen Teil eines Tabellenblatts umwandeln?", "Es wird das ganze Tabellenblatt umgewandelt. Um eine Auswahl zu exportieren, kopiere sie vorher in eine neue Arbeitsmappe oder entferne die unnötigen Spalten mit dem Spalten-Tool."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-csv": {
    name: "Markdown in CSV",
    title: "Markdown-Tabelle in CSV umwandeln - kostenlos online",
    h1: ["Markdown-Tabelle in CSV", "umwandeln."],
    description:
      "Lies Tabellen aus einer Markdown-Datei aus und wandle sie im Browser in CSV um. Funktioniert mit Pipe-Tabellen im GitHub-Stil. Kostenlos und ohne Upload.",
    lede: "Hol die Daten wieder aus einem README oder einer Wiki-Seite heraus. Jede Pipe-Tabelle in der Markdown-Datei wird gefunden und als CSV gespeichert.",
    steps: convertSteps("Markdown", "CSV"),
    points: [
      ["Findet jede Tabelle", "Alle Pipe-Tabellen im Dokument werden erkannt, und jede wird in eine eigene CSV-Datei exportiert."],
      ["Ignoriert den Rest", "Überschriften, Absätze und Code rund um die Tabellen werden übersprungen."],
      ["Hebt Maskierungen auf", "Maskierte senkrechte Striche und <br>-Zeilenumbrüche werden wieder zu normalen Zeichen."],
    ],
    faqs: [
      ["Welche Markdown-Tabellen werden erkannt?", "Pipe-Tabellen, wie GitHub, GitLab und die meisten Editoren sie verwenden: Spalten sind durch das Zeichen | getrennt, und auf die Kopfzeile folgt eine Zeile aus Bindestrichen."],
      ["Was ist, wenn die Datei mehrere Tabellen enthält?", "Jede Tabelle wird als eigene CSV-Datei exportiert, nummeriert in der Reihenfolge ihres Auftretens. Du kannst alle zusammen als ZIP herunterladen."],
      ["Wird Formatierung innerhalb der Zellen entfernt?", "Nein. Markdown wie **fett** oder Links in einer Zelle bleibt, wie es geschrieben ist. So entscheidest du selbst, was damit passiert."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-excel": {
    name: "Markdown in Excel",
    title: "Markdown-Tabelle in Excel umwandeln - kostenlos online",
    h1: ["Markdown-Tabelle in Excel", "umwandeln."],
    description:
      "Wandle Markdown-Tabellen im Browser in eine Excel-Arbeitsmappe (.xlsx) um. Jede Tabelle bekommt ein eigenes Tabellenblatt. Ohne Anmeldung und ohne Upload.",
    lede: "Hol eine Tabelle aus der Dokumentation in eine Tabellenkalkulation, zum Sortieren und Rechnen. Jede Tabelle in der Markdown-Datei wird zu einem Tabellenblatt in einer Arbeitsmappe.",
    steps: convertSteps("Markdown", "Excel"),
    points: [
      ["Ein Tabellenblatt pro Tabelle", "Ein Dokument mit mehreren Tabellen wird zu einer Arbeitsmappe mit einem Tabellenblatt für jede."],
      ["Zahlen sofort nutzbar", "Numerische Zellen werden als Zahlen gespeichert. Du kannst sie sofort summieren und in Diagrammen verwenden."],
      ["Geht mit jeder .md-Datei", "READMEs, Changelogs, Wiki-Exporte und Notizen funktionieren alle."],
    ],
    faqs: [
      ["Wie werden mehrere Tabellen behandelt?", "Jede Tabelle, die in der Datei gefunden wird, kommt auf ein eigenes Tabellenblatt mit dem Namen Table 1, Table 2 und so weiter."],
      ["Muss ich das Markdown vorher aufräumen?", "Nein. Text, der nicht zu einer Tabelle gehört, wird ignoriert. Du kannst also ein vollständiges Dokument ablegen."],
      ["Bleibt die Spaltenausrichtung erhalten?", "Nein. Die Ausrichtungszeichen in der Trennzeile werden gelesen, aber nicht angewendet, weil sie die Darstellung beschreiben und nicht die Daten."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-sql": {
    name: "CSV in SQL",
    title: "CSV in SQL-INSERT-Anweisungen umwandeln - kostenlos",
    h1: ["CSV in SQL-INSERTs", "umwandeln."],
    description:
      "Wandle CSV im Browser in SQL um: eine CREATE-TABLE-Anweisung plus INSERT-Anweisungen mit korrekter Maskierung und abgeleiteten Spaltentypen. Ohne Upload.",
    lede: "Lade eine CSV-Datei in eine Datenbank, ohne Import-Assistenten. Du bekommst eine CREATE-TABLE-Anweisung mit abgeleiteten Spaltentypen und gebündelte INSERT-Anweisungen, die du direkt ausführen kannst.",
    steps: convertSteps("CSV", "SQL"),
    points: [
      ["Typen abgeleitet", "Spalten, die nur ganze Zahlen enthalten, werden zu INTEGER, Dezimalzahlen zu REAL und alles andere zu TEXT."],
      ["Sichere Maskierung", "Einfache Anführungszeichen in Werten werden maskiert, und leere Zellen werden als NULL geschrieben."],
      ["Läuft fast überall", "Die Anweisungen nutzen Standard-SQL, das in PostgreSQL, MySQL, MariaDB und SQLite funktioniert."],
    ],
    faqs: [
      ["Mit welchen Datenbanken funktioniert das SQL?", "Die Ausgabe ist Standard-SQL mit mehrzeiligen INSERT-Anweisungen, die PostgreSQL, MySQL, MariaDB und SQLite alle annehmen. Bei SQL Server ist ein einzelnes INSERT auf 1.000 Zeilen begrenzt. Die Pakete mit je 500 Zeilen bleiben darunter."],
      ["Wie werden Tabellen- und Spaltennamen gewählt?", "Die Tabelle heißt wie die Datei, die Spalten wie die Kopfzeile. Namen werden kleingeschrieben, und alles außer Buchstaben, Ziffern und Unterstrichen wird durch einen Unterstrich ersetzt."],
      ["Wie werden leere Zellen behandelt?", "Leere Zellen werden als NULL geschrieben und nicht als leere Zeichenkette."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-sql": {
    name: "Excel in SQL",
    title: "Excel in SQL-INSERT-Anweisungen umwandeln - kostenlos",
    h1: ["Excel in SQL", "umwandeln."],
    description:
      "Wandle eine Excel-Tabelle im Browser in SQL-Anweisungen für CREATE TABLE und INSERT um. Jedes Tabellenblatt wird zu einer Tabelle. Ohne Upload.",
    lede: "Bring Tabellendaten in eine Datenbank. Jedes Tabellenblatt wird zu einer Tabelle, die Spaltentypen werden aus den Werten ermittelt, und die INSERT-Anweisungen sind fertig zum Ausführen.",
    steps: convertSteps("Excel", "SQL"),
    points: [
      ["Eine Tabelle pro Tabellenblatt", "Arbeitsmappen mit mehreren Tabellenblättern ergeben für jedes Blatt ein CREATE TABLE samt zugehörigen INSERTs."],
      ["Spaltentypen abgeleitet", "Numerische Spalten werden als INTEGER oder REAL deklariert, der Rest als TEXT."],
      ["Ein Skript zum Ausführen", "Alles landet in einer einzigen .sql-Datei, die du in deinem Datenbank-Client ausführen kannst."],
    ],
    faqs: [
      ["Wie werden Tabellenblätter den Tabellen zugeordnet?", "Bei einem Tabellenblatt bekommt die Tabelle den Dateinamen der Arbeitsmappe. Bei mehreren heißt jede Tabelle wie ihr Tabellenblatt."],
      ["Wie werden Datumswerte gespeichert?", "Datumswerte werden als Text in der Form Jahr-Monat-Tag geschrieben, etwa 2026-03-14. Jede gängige Datenbank kann das in einen Datumstyp umwandeln."],
      ["Welche Datenbanken werden unterstützt?", "Das SQL ist Standard und läuft ohne Änderungen auf PostgreSQL, MySQL, MariaDB und SQLite."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-html": {
    name: "CSV in HTML",
    title: "CSV in HTML-Tabelle umwandeln - kostenlos online",
    h1: ["CSV in eine HTML-Tabelle", "umwandeln."],
    description:
      "Wandle CSV im Browser in sauberes HTML-Tabellen-Markup um. Kopiere den Code in eine Webseite, E-Mail oder ein CMS. Ohne Upload und ohne Inline-Styles.",
    lede: "Mach aus einer CSV-Datei Tabellen-Markup, das du in eine Seite, eine E-Mail-Vorlage oder ein CMS einfügen kannst. Die Ausgabe ist schlichtes semantisches HTML mit Kopfzeile und Tabellenkörper.",
    steps: convertSteps("CSV", "HTML"),
    points: [
      ["Semantisches Markup", "Eine richtige Tabelle mit den Elementen thead, tbody, th und td. Das ist gut für die Barrierefreiheit und leicht zu gestalten."],
      ["Keine Inline-Styles", "Das Markup ist sauber und übernimmt die Gestaltung der Seite, in die du es einfügst."],
      ["Sicher maskiert", "Zeichen wie < und & in deinen Daten werden maskiert und erscheinen als Text."],
    ],
    faqs: [
      ["Wie sieht das HTML aus?", "Ein einzelnes table-Element mit einem thead, der eine Zeile aus th-Zellen für die Kopfzeile enthält, und einem tbody mit einem tr pro Datenzeile. Es gibt keine Klassen und keine Inline-Styles."],
      ["Kann ich den Code kopieren, statt ihn herunterzuladen?", "Ja. Mit der Schaltfläche zum Kopieren landet das Markup in deiner Zwischenablage."],
      ["Werden Sonderzeichen maskiert?", "Ja. Und-Zeichen, spitze Klammern und Anführungszeichen werden in HTML-Entities umgewandelt. Daten können das Markup also nicht zerstören."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-html": {
    name: "Excel in HTML",
    title: "Excel in HTML-Tabelle umwandeln - kostenlos online",
    h1: ["Excel in eine HTML-Tabelle", "umwandeln."],
    description:
      "Wandle eine Excel-Tabelle im Browser in sauberen HTML-Tabellencode um, ohne das aufgeblähte Markup des Excel-eigenen Exports. Kostenlos und ohne Upload.",
    lede: "Als Webseite speichern liefert in Excel seitenweise unbrauchbares Markup. Hier bekommst du eine kleine, saubere Tabelle, die du wirklich in eine Website einfügen kannst.",
    steps: convertSteps("Excel", "HTML"),
    points: [
      ["Sauber statt aufgebläht", "Keine Office-eigenen Attribute, keine eingebetteten Styles. Nur thead, tbody, Zeilen und Zellen."],
      ["Alle Tabellenblätter dabei", "Jedes Tabellenblatt der Arbeitsmappe wird als eigene Tabelle geschrieben."],
      ["Fertig für ein CMS", "Füg das Markup in WordPress, einen E-Mail-Baukasten oder einen beliebigen HTML-Editor ein."],
    ],
    faqs: [
      ["Warum nicht Als Webseite speichern in Excel benutzen?", "Dieser Export packt deine Daten in ein vollständiges Dokument mit hunderten Zeilen Office-eigener Styles. Dieser Konverter gibt nur die Tabelle selbst aus, und die lässt sich viel leichter einfügen und gestalten."],
      ["Bleibt Formatierung wie Farben erhalten?", "Nein. Die Ausgabe enthält die Werte in schlichtem Tabellen-Markup. Die Tabelle übernimmt also die Gestaltung deiner eigenen Website."],
      ["Was ist bei mehreren Tabellenblättern?", "Jedes Tabellenblatt wird zu einer eigenen Tabelle in derselben Datei, in der Reihenfolge der Tabellenblätter in der Arbeitsmappe."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-csv": {
    name: "HTML-Tabelle in CSV",
    title: "HTML-Tabelle in CSV umwandeln - kostenlos online",
    h1: ["HTML-Tabelle in CSV", "umwandeln."],
    description:
      "Lies Tabellen aus einer HTML-Datei aus und wandle sie im Browser in CSV um. Webseite speichern, Datei ablegen, Daten herunterladen. Nichts wird hochgeladen.",
    lede: "Hol die Daten aus einer Webseite heraus. Speichere die Seite als HTML, leg die Datei hier ab, und jede Tabelle darin wird in CSV umgewandelt.",
    steps: convertSteps("HTML", "CSV"),
    points: [
      ["Jede Tabelle gefunden", "Alle table-Elemente in der Datei werden erkannt und einzeln exportiert."],
      ["Nur Text", "Tags innerhalb von Zellen, etwa Links und Fettdruck, werden auf ihren sichtbaren Text reduziert."],
      ["Geht mit gespeicherten Seiten", "Nutze Seite speichern unter in deinem Browser und leg dann die .html-Datei ab."],
    ],
    faqs: [
      ["Wie bekomme ich eine Tabelle von einer Website?", "Öffne die Seite, wähle in deinem Browser Seite speichern unter und speichere sie als HTML. Leg die gespeicherte .html-Datei dann im Tool ab. Jede Tabelle auf der Seite wird zu einer CSV-Datei."],
      ["Was ist, wenn die Seite mehrere Tabellen hat?", "Jede Tabelle wird als eigene CSV-Datei exportiert, alle zusammen gibt es in einem ZIP. Kleine Layout-Tabellen können dabei sein. Sieh dir also die Zeilenzahlen an, um die gesuchte zu finden."],
      ["Bleiben Links in den Zellen erhalten?", "Es bleibt nur der sichtbare Text jeder Zelle. Linkadressen und andere Attribute fallen weg."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-excel": {
    name: "HTML-Tabelle in Excel",
    title: "HTML-Tabelle in Excel umwandeln - kostenlos online",
    h1: ["HTML-Tabelle in Excel", "umwandeln."],
    description:
      "Wandle die Tabellen einer HTML-Datei im Browser in eine Excel-Arbeitsmappe (.xlsx) um. Jede Tabelle wird zu einem Tabellenblatt. Ohne Upload, ohne Anmeldung.",
    lede: "Mach aus den Tabellen einer gespeicherten Webseite eine Arbeitsmappe, die du sortieren und auswerten kannst. Jede Tabelle bekommt ein eigenes Tabellenblatt.",
    steps: convertSteps("HTML", "Excel"),
    points: [
      ["Ein Tabellenblatt pro Tabelle", "Seiten mit mehreren Tabellen werden zu einer Arbeitsmappe mit einem Tabellenblatt für jede."],
      ["Zahlen als Zahlen", "Numerische Zellen werden als Zahlen gespeichert, bereit für Formeln und Diagramme."],
      ["Sauberer als Kopieren und Einfügen", "Spar dir die verirrte Formatierung und die verbundenen Zellen, die beim Einfügen aus dem Browser mitkommen."],
    ],
    faqs: [
      ["Wie exportiere ich eine Tabelle von einer Webseite nach Excel?", "Speichere die Seite in deinem Browser als HTML-Datei, leg diese Datei hier ab und lade die Arbeitsmappe herunter. Jede Tabelle auf der Seite kommt auf ein eigenes Tabellenblatt."],
      ["Bleiben verbundene Zellen erhalten?", "Nein. Zellen, die sich über mehrere Spalten oder Zeilen erstrecken, erscheinen einmal an ihrer ersten Position, und die Tabelle wird als einfaches Raster gelesen."],
      ["Funktioniert es mit Tabellen, die per JavaScript geladen werden?", "Gelesen werden die Tabellen, die in der gespeicherten Datei stehen. Wenn du die Seite im Browser speicherst, nachdem sie fertig geladen ist, sind sie meist enthalten."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-xml": {
    name: "CSV in XML",
    title: "CSV in XML umwandeln - online, kostenlos, ohne Upload",
    h1: ["CSV in XML", "umwandeln."],
    description:
      "Wandle CSV im Browser in wohlgeformtes XML um. Jede Zeile wird zu einem row-Element, jede Spalte zu einem Kindelement, benannt nach der Überschrift.",
    lede: "Erzeuge XML für einen Feed oder einen Altsystem-Import. Jede Zeile wird zu einem Element, mit einem Kindelement für jede Spalte, benannt nach deiner Überschrift.",
    steps: convertSteps("CSV", "XML"),
    points: [
      ["Wohlgeformte Ausgabe", "Sonderzeichen werden maskiert, und Elementnamen werden automatisch gültig gemacht."],
      ["Überschriften werden zu Tags", "Spaltenüberschriften dienen als Elementnamen, Leerzeichen werden durch Unterstriche ersetzt."],
      ["UTF-8 mit Deklaration", "Die Datei beginnt mit einer üblichen XML-Deklaration und ist in UTF-8 kodiert."],
    ],
    faqs: [
      ["Wie sieht das XML aus?", "Ein Wurzelelement data mit einem row-Element pro Datenzeile. In jedem row steht ein Element pro Spalte, benannt nach der Überschrift, mit dem Wert der Zelle."],
      ["Was ist, wenn eine Überschrift kein gültiger XML-Name ist?", "Zeichen, die in Elementnamen nicht erlaubt sind, werden durch Unterstriche ersetzt. Namen, die mit einer Ziffer beginnen, bekommen einen Unterstrich vorangestellt."],
      ["Werden Sonderzeichen maskiert?", "Ja. Und-Zeichen, spitze Klammern und Anführungszeichen werden als XML-Entities geschrieben. Das Dokument lässt sich also immer parsen."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-xml": {
    name: "Excel in XML",
    title: "Excel in XML umwandeln - online, kostenlos, ohne Upload",
    h1: ["Excel in XML", "umwandeln."],
    description:
      "Wandle eine Excel-Tabelle im Browser in sauberes XML um, ohne eine XML-Zuordnung anzulegen. Zeilen werden zu Elementen, benannt nach deinen Überschriften.",
    lede: "Der Excel-eigene XML-Export braucht ein Schema und eine XML-Zuordnung. Hier entfällt beides: Deine Überschriften werden zu den Elementnamen, und jede Zeile wird zu einem Datensatz.",
    steps: convertSteps("Excel", "XML"),
    points: [
      ["Keine XML-Zuordnung nötig", "Spar dir die Registerkarte Entwicklertools, die Schemadatei und den Zuordnungsschritt."],
      ["Einfache Struktur", "Ein flacher, vorhersehbarer Aufbau aus row-Elementen, der sich leicht transformieren oder importieren lässt."],
      ["Mehrere Tabellenblätter gruppiert", "Die Zeilen jedes Tabellenblatts stecken in einem sheet-Element, das den Blattnamen trägt."],
    ],
    faqs: [
      ["Brauche ich ein XML-Schema oder eine XML-Zuordnung?", "Nein. Die Struktur wird aus deinen Daten erzeugt: ein Element pro Zeile und ein Kindelement pro Spalte, benannt nach der Überschrift."],
      ["Wie werden mehrere Tabellenblätter dargestellt?", "Jedes Tabellenblatt steckt in einem sheet-Element mit einem name-Attribut, und seine Zeilen stehen darin."],
      ["Wie werden Datumswerte geschrieben?", "Als Text in der Form Jahr-Monat-Tag, zum Beispiel 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "change-csv-delimiter": {
    name: "CSV-Trennzeichen ändern",
    title: "CSV-Trennzeichen ändern - Semikolon in Komma, online",
    h1: ["Trennzeichen einer CSV-Datei", "ändern."],
    description:
      "Ändere das Trennzeichen einer CSV-Datei im Browser: Semikolon in Komma, Komma in Semikolon, Tabulator oder senkrechter Strich. Korrekt maskiert, ohne Upload.",
    lede: "Reparier die CSV-Datei, die komplett in einer einzigen Spalte landet. Wandle kommagetrennte Dateien in Semikolons um oder umgekehrt, mit sauber behandelten Anführungszeichen.",
    steps: [
      ["CSV-Datei ablegen", "Das aktuelle Trennzeichen wird automatisch erkannt, egal welches es ist."],
      ["Neues Trennzeichen wählen", "Wähle Komma, Semikolon, Tabulator oder senkrechten Strich für die Ausgabedatei."],
      ["Neue Datei herunterladen", "Speichere die CSV-Datei mit dem neuen Trennzeichen. Werte, die es enthalten, werden in Anführungszeichen gesetzt, damit die Spalten intakt bleiben."],
    ],
    points: [
      ["Behebt das Ein-Spalten-Problem", "Zeigt Excel alles in Spalte A, passt das Trennzeichen der Datei nicht zu deinen Regionaleinstellungen. Ein Wechsel löst das."],
      ["Echtes CSV-Parsing", "Das ist kein blindes Suchen und Ersetzen. Trennzeichen innerhalb von Werten in Anführungszeichen bleiben unberührt."],
      ["Vier Trennzeichen", "Komma, Semikolon, Tabulator und senkrechter Strich decken fast jedes System ab."],
    ],
    faqs: [
      ["Warum öffnet Excel meine CSV-Datei in einer einzigen Spalte?", "Excel nimmt das Listentrennzeichen aus deinen Regionaleinstellungen. In Deutschland und vielen anderen europäischen Ländern ist das ein Semikolon. Eine kommagetrennte Datei wird dann nicht in Spalten aufgeteilt, und anderswo passiert das Umgekehrte. Wandle die Datei in das Trennzeichen um, das dein Excel erwartet, und das Problem ist behoben."],
      ["Warum nicht einfach Suchen und Ersetzen benutzen?", "Wer jedes Komma ersetzt, ändert auch Kommas innerhalb von Werten wie Adressen oder Beträgen und macht die Datei kaputt. Dieses Tool parst die CSV-Datei richtig und ändert nur die Trennzeichen zwischen den Spalten."],
      ["Welche Trennzeichen werden unterstützt?", "Das Trennzeichen der Eingabe wird automatisch erkannt. Für die Ausgabe kannst du Komma, Semikolon, Tabulator oder senkrechten Strich wählen."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
