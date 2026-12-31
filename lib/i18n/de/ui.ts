import type { Ui } from "../en/ui.ts";

export const ui: Ui = {
  "nav": {
    "tools": "Tools",
    "guides": "Anleitungen",
    "about": "Über uns",
    "privacy": "Datenschutz",
    "allTools": "Alle Tools",
    "menu": "Menü",
    "home": "Startseite",
    "skip": "Zum Inhalt springen",
    "language": "Sprache",
    "contact": "Kontakt"
  },
  "groups": {
    "combine": "Zusammenführen & aufteilen",
    "clean": "Bereinigen & bearbeiten",
    "convert": "Umwandeln",
    "inspect": "Vergleichen & prüfen"
  },
  "kinds": {
    "merge": {
      "label": "Zusammenführen",
      "blurb": "Fasse viele Excel- oder CSV-Dateien zu einer zusammen, Spalten werden nach Namen zugeordnet."
    },
    "split": {
      "label": "Aufteilen",
      "blurb": "Zerlege eine riesige Datei in kleinere: nach Zeilen, nach Tabellenblatt oder nach den Werten einer Spalte."
    },
    "join": {
      "label": "Verknüpfen",
      "blurb": "Hole Zeilen aus einer zweiten Datei über einen gemeinsamen Schlüssel dazu, wie SVERWEIS ohne Formel."
    },
    "dedupe": {
      "label": "Duplikate",
      "blurb": "Entferne doppelte Zeilen, anhand der ganzen Zeile oder nur der Spalten, die du auswählst."
    },
    "clean": {
      "label": "Bereinigen",
      "blurb": "Entferne überflüssige Leerzeichen sowie leere Zeilen und Spalten in einem Durchgang."
    },
    "replace": {
      "label": "Suchen & Ersetzen",
      "blurb": "Ersetze Text in der ganzen Datei oder in einer Spalte, auf Wunsch mit regulären Ausdrücken."
    },
    "filter": {
      "label": "Filtern",
      "blurb": "Behalte nur die Zeilen, die eine Bedingung erfüllen, und speichere sie als neue Datei."
    },
    "sort": {
      "label": "Sortieren",
      "blurb": "Ordne Zeilen nach einer oder zwei Spalten, Zahlen werden als Zahlen sortiert."
    },
    "columns": {
      "label": "Spalten",
      "blurb": "Entferne Spalten, ordne sie neu an und benenne sie um, ganz ohne Tabellenprogramm."
    },
    "transpose": {
      "label": "Transponieren",
      "blurb": "Drehe eine Tabelle, sodass Zeilen zu Spalten und Spalten zu Zeilen werden."
    },
    "sample": {
      "label": "Stichprobe",
      "blurb": "Ziehe eine zufällige Stichprobe von Zeilen oder mische die ganze Datei."
    },
    "convert": {
      "label": "Umwandeln",
      "blurb": "CSV, Excel, JSON, Markdown, SQL, HTML und XML, einzeln oder gleich mehrere Dateien."
    },
    "compare": {
      "label": "Vergleichen",
      "blurb": "Sieh, welche Zeilen zwischen zwei Tabellen hinzugekommen, entfallen oder geändert sind."
    },
    "view": {
      "label": "Große Dateien öffnen",
      "blurb": "Blättere durch eine CSV-Datei mit Millionen Zeilen, die Excel nicht mehr lädt."
    },
    "count": {
      "label": "Zeilen zählen",
      "blurb": "Zähle Zeilen und Spalten in Dateien jeder Größe, in Sekunden."
    }
  },
  "common": {
    "runsLocal": "Läuft auf deinem Gerät",
    "nothingUploaded": "nichts wird hochgeladen",
    "chips": [
      "Kein Upload",
      "Ohne Anmeldung",
      "Dauerhaft kostenlos"
    ],
    "sample": "Keine Datei zur Hand? Probier es mit Beispieldaten",
    "addMore": "Weitere Dateien hinzufügen",
    "reading": "Datei wird gelesen…",
    "working": "Wird verarbeitet…",
    "rows": "{n} Zeilen",
    "columns": "{n} Spalten",
    "sheets": "{n} Tabellenblätter",
    "remove": "{name} entfernen",
    "sheet": "Tabellenblatt",
    "saveAs": "Speichern als",
    "download": "{name} herunterladen",
    "downloadAll": "Alle {n} Dateien herunterladen (.zip)",
    "zipping": "ZIP wird erstellt…",
    "previewCaption": "{shown} von {total} Zeilen",
    "previewCols": "und {shown} von {total} Spalten",
    "column": "Spalte {n}",
    "allColumns": "Alle Spalten",
    "rowsBefore": "Zeilen vorher",
    "rowsAfter": "Zeilen nachher",
    "streamed": "direkt vom Datenträger gelesen",
    "copy": "In die Zwischenablage kopieren",
    "copied": "Kopiert",
    "errorGeneric": "Beim Lesen dieser Datei ist etwas schiefgegangen.",
    "startOver": "Andere Datei wählen"
  },
  "drop": {
    "single": "Datei hier ablegen",
    "singleHint": "CSV, TSV oder Excel. Die erste Zeile gilt als Kopfzeile.",
    "merge": "Lege die Dateien ab, die du zusammenführen willst",
    "mergeHint": "CSV, TSV oder Excel. So viele du willst, auch gemischt.",
    "mergeSheets": "Lege die Arbeitsmappe ab, deren Tabellenblätter du zusammenführen willst",
    "split": "Lege die Datei ab, die du aufteilen willst",
    "splitHint": "Jede Größe. Große CSV-Dateien werden stückweise direkt von deinem Datenträger gelesen.",
    "convert": "{from}-Datei hier ablegen",
    "convertHint": "Sie wird auf deinem Gerät in {to} umgewandelt. Füge mehrere Dateien hinzu, um sie in einem Rutsch umzuwandeln.",
    "view": "Datei beliebiger Größe ablegen",
    "viewHint": "Millionen Zeilen sind kein Problem. Eine CSV-Datei wird auf deinem Datenträger indexiert und nie am Stück in den Arbeitsspeicher geladen.",
    "count": "Lege die Dateien ab, die du zählen willst",
    "countHint": "CSV, TSV, Excel oder JSON, beliebig viele und beliebig groß.",
    "tableHint": "CSV, TSV oder Excel",
    "original": "Ursprüngliche Datei ablegen",
    "newer": "Neue Datei ablegen",
    "main": "Hauptdatei ablegen",
    "lookup": "Nachschlagedatei ablegen"
  },
  "merge": {
    "byHeader": "Spalten nach Spaltenüberschrift zuordnen",
    "addSource": "Spalte mit dem Namen der Quelldatei hinzufügen",
    "allSheets": "Alle Tabellenblätter jeder Arbeitsmappe einbeziehen",
    "separateSheets": "Jede Datei auf ein eigenes Tabellenblatt legen",
    "run": "Dateien zusammenführen",
    "done": "{rows} Zeilen und {cols} Spalten in einer Datei zusammengeführt.",
    "doneSheets": "Eine Arbeitsmappe mit {n} Tabellenblättern erstellt."
  },
  "split": {
    "by": "Aufteilen nach",
    "rowsPer": "Zeilen pro Datei",
    "files": "Anzahl der Dateien",
    "perSheet": "Eine Datei pro Tabellenblatt",
    "perValue": "Werte einer Spalte",
    "column": "Spalte",
    "keepHeader": "Kopfzeile in jeder Datei behalten",
    "run": "Datei aufteilen",
    "running": "Wird aufgeteilt…",
    "scanning": "Datei wird nach Zeilengrenzen durchsucht…",
    "dataRows": "Datenzeilen",
    "filesCreated": "Dateien erstellt",
    "none": "Diese Datei enthält keine Datenzeilen zum Aufteilen.",
    "badNumber": "Gib eine ganze Zahl ab 1 ein.",
    "tooMany": "Diese Spalte enthält {n} verschiedene Werte, das ergäbe zu viele Dateien. Wähle eine Spalte mit weniger unterschiedlichen Werten."
  },
  "transform": {
    "run": {
      "dedupe": "Duplikate entfernen",
      "clean": "Datei bereinigen",
      "replace": "Alle ersetzen",
      "filter": "Zeilen filtern",
      "sort": "Zeilen sortieren",
      "columns": "Änderungen anwenden",
      "transpose": "Transponieren",
      "sample": "Stichprobe ziehen",
      "shuffle": "Zeilen mischen"
    },
    "done": {
      "dedupe": "{n} doppelte Zeilen entfernt.",
      "clean": "{n} Zellen, Zeilen oder Spalten bereinigt.",
      "replace": "{n} Zellen geändert.",
      "filter": "{n} Zeilen erfüllen die Bedingung und wurden behalten.",
      "sort": "{n} Zeilen sortiert.",
      "columns": "{n} Spalten behalten.",
      "transpose": "Zeilen und Spalten vertauscht.",
      "sample": "{n} zufällige Zeilen ausgewählt.",
      "shuffle": "{n} Zeilen gemischt."
    },
    "dedupe": {
      "define": "Spalten, die ein Duplikat ausmachen",
      "wholeRow": "Ganze Zeile",
      "trim": "Leerzeichen um Werte ignorieren",
      "ignoreCase": "Groß- und Kleinschreibung ignorieren",
      "keep": "Behalten",
      "first": "Erstes Vorkommen",
      "last": "Letztes Vorkommen"
    },
    "clean": {
      "trim": "Leerzeichen um Werte entfernen",
      "collapse": "Mehrfache Leerzeichen in Werten zusammenfassen",
      "emptyRows": "Leere Zeilen entfernen",
      "emptyCols": "Leere Spalten entfernen"
    },
    "replace": {
      "find": "Suchen nach",
      "replaceWith": "Ersetzen durch",
      "within": "Suchen in",
      "regex": "Regulären Ausdruck verwenden",
      "caseSensitive": "Groß-/Kleinschreibung beachten",
      "wholeCell": "Nur gesamten Zellinhalt vergleichen",
      "badRegex": "Dieser reguläre Ausdruck ist ungültig."
    },
    "filter": {
      "where": "Zeilen behalten, in denen",
      "anyColumn": "Beliebige Spalte",
      "value": "Wert",
      "caseSensitive": "Groß-/Kleinschreibung beachten",
      "ops": {
        "contains": "enthält",
        "notContains": "enthält nicht",
        "equals": "ist genau",
        "notEquals": "ist nicht",
        "startsWith": "beginnt mit",
        "endsWith": "endet mit",
        "empty": "ist leer",
        "notEmpty": "ist nicht leer",
        "greater": "ist größer als",
        "less": "ist kleiner als",
        "regex": "entspricht Regex"
      }
    },
    "sort": {
      "by": "Sortieren nach",
      "thenBy": "Dann nach",
      "none": "(keine)",
      "asc": "Aufsteigend (A bis Z, 1 bis 9)",
      "desc": "Absteigend (Z bis A, 9 bis 1)"
    },
    "columns": {
      "hint": "Entferne das Häkchen, um eine Spalte zu löschen. Mit den Pfeilen änderst du die Reihenfolge, mit einem neuen Namen benennst du sie um.",
      "moveUp": "{name} nach oben verschieben",
      "moveDown": "{name} nach unten verschieben",
      "needOne": "Behalte mindestens eine Spalte."
    },
    "sample": {
      "size": "Zeilen in der Stichprobe"
    }
  },
  "compare": {
    "original": "Ursprüngliche Datei",
    "newer": "Neue Datei",
    "matchBy": "Zeilen zuordnen über",
    "columnOption": "Spalte: {name}",
    "position": "Zeilenposition",
    "hint": "Wähle eine Spalte, deren Wert für jeden Datensatz eindeutig ist, zum Beispiel eine ID. Dann werden Zeilen auch zugeordnet, wenn die beiden Dateien unterschiedlich sortiert sind.",
    "run": "Dateien vergleichen",
    "running": "Wird verglichen…",
    "added": "Zeilen hinzugefügt",
    "removed": "Zeilen entfernt",
    "changed": "Zeilen geändert",
    "same": "Zeilen identisch",
    "duplicateKeys": "{n} Zeilen haben denselben Schlüsselwert wie eine frühere Zeile und wurden übersprungen. Wähle für einen exakten Vergleich eine Spalte mit eindeutigen Werten.",
    "identical": "Keine Unterschiede. Beide Tabellen enthalten dieselben Daten.",
    "status": "Status",
    "row": "Zeile",
    "empty": "(leer)",
    "more": "Die ersten {shown} von {total} Unterschieden werden angezeigt. Der heruntergeladene Bericht enthält alle.",
    "statusAdded": "hinzugefügt",
    "statusRemoved": "entfernt",
    "statusChanged": "geändert"
  },
  "join": {
    "main": "Hauptdatei",
    "lookup": "Nachschlagedatei",
    "keyMain": "Schlüsselspalte in der Hauptdatei",
    "keyLookup": "Schlüsselspalte in der Nachschlagedatei",
    "matchedOnly": "Nur Zeilen mit Treffer behalten",
    "ignoreCase": "Groß- und Kleinschreibung in Schlüsseln ignorieren",
    "hint": "Jede Zeile der Hauptdatei bleibt erhalten. Spalten aus der Nachschlagedatei werden dort ergänzt, wo der Schlüssel übereinstimmt.",
    "run": "Dateien verknüpfen",
    "matched": "Zeilen mit Treffer",
    "unmatched": "Zeilen ohne Treffer"
  },
  "convert": {
    "converting": "Wird umgewandelt…",
    "to": "Umwandeln in",
    "delimiter": "Trennzeichen",
    "delims": {
      "comma": "Komma ( , )",
      "semicolon": "Semikolon ( ; )",
      "tab": "Tabulator",
      "pipe": "Senkrechter Strich ( | )"
    },
    "output": "Ausgabe"
  },
  "view": {
    "goTo": "Gehe zu Zeile",
    "jump": "Springen",
    "range": "Zeilen {from} bis {to} von {total}",
    "cols": "{n} Spalten",
    "showing": "({n} angezeigt)",
    "indexing": "Zeilen werden indexiert… {pct}%",
    "aria": "Tabellenzeilen"
  },
  "count": {
    "file": "Datei",
    "size": "Größe",
    "rows": "Zeilen",
    "columns": "Spalten",
    "total": "Gesamt",
    "counting": "Zeilen werden gezählt…",
    "note": "Die Kopfzeile wird nicht mitgezählt."
  },
  "toolPage": {
    "how": "{title}:",
    "howLowercase": "no",
    "howAccent": "so geht’s in drei Schritten.",
    "step": "Schritt {n}",
    "why": "Für genau diese Aufgabe gemacht.",
    "whyAccent": "Von Grund auf privat.",
    "faq": "Gute",
    "faqAccent": "Fragen.",
    "more": "Weitere Tools",
    "moreAccent": "für deine Tabellen.",
    "facts": {
      "title": "Kurz und knapp",
      "input": "Eingabe",
      "output": "Ausgabe",
      "price": "Preis",
      "priceValue": "Kostenlos, kein Konto nötig",
      "privacy": "Datenschutz",
      "privacyValue": "Wird in deinem Browser verarbeitet, nie hochgeladen",
      "limit": "Dateigröße",
      "limitStreamed": "Keine feste Grenze. Große CSV-Dateien werden direkt vom Datenträger gelesen",
      "limitMemory": "Keine feste Grenze. Hängt vom Arbeitsspeicher deines Geräts ab",
      "updated": "Zuletzt aktualisiert"
    }
  },
  "footer": {
    "blurb": "Kostenlose Tabellen-Tools. Deine Dateien werden im Browser verarbeitet und verlassen deinen Computer nie.",
    "license": "© {name}. Open Source unter der MIT-Lizenz. Keine Cookies, kein Tracking deiner Dateien.",
    "tagline": "Gemacht für alle mit einem kleinen, lästigen Tabellenproblem.",
    "site": "SheetUtils",
    "languages": "Sprachen",
    "source": "Quellcode"
  }
};
