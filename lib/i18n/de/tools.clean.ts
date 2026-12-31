// Bereinigen und bearbeiten.

import type { ToolCopy } from "../types.ts";
import { FREE, ORIGINAL_SAFE, PRIVATE, VALUES_ONLY, WHICH_SHEET, editSteps } from "./tools.shared.ts";

export const clean = {
  "remove-duplicates-csv": {
    name: "CSV: Duplikate löschen",
    title: "Doppelte Zeilen aus CSV entfernen - online, kostenlos",
    h1: ["Doppelte Zeilen", "aus einer CSV-Datei entfernen."],
    description:
      "Lösche doppelte Zeilen aus einer CSV-Datei im Browser. Vergleiche ganze Zeilen oder nur gewählte Spalten, ignoriere Großschreibung und Leerzeichen. Ohne Upload.",
    lede: "Bereinige einen E-Mail-Verteiler oder einen Export in einem Schritt. Vergleiche ganze Zeilen oder nur eine Spalte wie die E-Mail-Adresse und entscheide, ob das erste oder das letzte Exemplar bleibt.",
    steps: editSteps("CSV-Datei", "Festlegen, was als Duplikat gilt", "Vergleiche ganze Zeilen oder setze das Häkchen nur bei den Spalten, die einen Datensatz kennzeichnen. Großbuchstaben und überflüssige Leerzeichen kannst du ignorieren lassen."),
    points: [
      ["Duplikate nach Spalte", "Behandle Zeilen als Duplikate, wenn nur die E-Mail-Adresse, die ID oder eine beliebige Gruppe von Spalten übereinstimmt."],
      ["Toleranter Vergleich", "Ignoriere auf Wunsch Groß- und Kleinschreibung sowie Leerzeichen am Anfang oder Ende. So findest du die Duplikate, die man sonst übersieht."],
      ["Reihenfolge bleibt", "Die übrigen Zeilen behalten ihre ursprüngliche Reihenfolge. Nichts wird sortiert oder gemischt."],
    ],
    faqs: [
      ["Wie wird entschieden, dass zwei Zeilen Duplikate sind?", "Standardmäßig sind zwei Zeilen Duplikate, wenn jede Zelle übereinstimmt. Wählst du bestimmte Spalten aus, werden nur diese verglichen, der Rest der Zeile wird ignoriert."],
      ["Kann ich Duplikate anhand einer Spalte entfernen, etwa der E-Mail-Adresse?", "Ja. Setze das Häkchen nur bei dieser Spalte. Zeilen mit demselben Wert darin werden auf eine einzige reduziert."],
      ["Welches Exemplar bleibt, das erste oder das letzte?", "Das entscheidest du. Mit dem ersten Vorkommen bleibt die früheste Zeile, mit dem letzten die neueste. Das ist praktisch, wenn spätere Zeilen aktualisierte Daten enthalten."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-duplicates-excel": {
    name: "Excel: Duplikate löschen",
    title: "Duplikate in Excel entfernen - online und kostenlos",
    h1: ["Duplikate", "aus einer Excel-Tabelle entfernen."],
    description:
      "Entferne doppelte Zeilen aus einer Excel-Datei online, ohne Excel zu öffnen. Vergleiche ganze Zeilen oder gewählte Spalten. Läuft im Browser, ohne Upload.",
    lede: "Leg eine Arbeitsmappe ab, wähle die Spalten, die ein Duplikat ausmachen, und lade eine bereinigte Kopie herunter. Deine Originaldatei wird nie verändert.",
    steps: editSteps("Arbeitsmappe", "Festlegen, was als Duplikat gilt", "Vergleiche ganze Zeilen oder nur die Schlüsselspalten. Groß- und Kleinschreibung sowie Leerzeichen am Rand kannst du ignorieren lassen."),
    points: [
      ["Dein Original bleibt unversehrt", "Das Ergebnis ist eine neue Datei. Nichts wird überschrieben, du kannst also nicht versehentlich Zeilen verlieren."],
      ["Findet auch Beinahe-Duplikate", "Wenn Leerzeichen entfernt und Großschreibung ignoriert werden, fallen auch Duplikate auf, die sich nur durch ein versehentliches Leerzeichen oder einen Großbuchstaben unterscheiden."],
      ["Kein Excel nötig", "Läuft auf jedem Computer mit Browser, auch ohne installiertes Office."],
    ],
    faqs: [
      ["Worin unterscheidet sich das von Duplikate entfernen in Excel?", "Der eingebaute Excel-Befehl bearbeitet dein Tabellenblatt direkt und behandelt Zellen, die sich nur durch ein Leerzeichen am Ende unterscheiden, als verschieden. Hier bleibt die Originaldatei unangetastet, du kannst Leerzeichen vor dem Vergleich entfernen lassen und statt des ersten das letzte Exemplar behalten."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "clean-csv": {
    name: "CSV bereinigen",
    title: "CSV-Datei bereinigen - Leerzeichen und Leerzeilen weg",
    h1: ["Unsaubere CSV-Datei", "bereinigen."],
    description:
      "Bereinige eine CSV-Datei im Browser: Leerzeichen am Rand entfernen, doppelte Leerzeichen zusammenfassen, leere Zeilen und Spalten löschen. Privat, ohne Upload.",
    lede: "Behebe die kleinen Probleme, an denen Importe und Verweise scheitern. Entferne überflüssige Leerzeichen aus jeder Zelle und wirf die leeren Zeilen und Spalten raus, die Exporte hinterlassen.",
    steps: editSteps("CSV-Datei", "Festlegen, was bereinigt wird", "Entferne Leerzeichen um Werte, fasse mehrfache Leerzeichen zusammen und lösche Zeilen oder Spalten, die komplett leer sind."),
    points: [
      ["Unsichtbare Leerzeichen entfernt", "Leerzeichen am Anfang und Ende sind der übliche Grund, warum zwei Werte, die gleich aussehen, nicht übereinstimmen."],
      ["Leere Zeilen und Spalten weg", "Zeilen und Spalten ohne Daten werden entfernt, sodass die Tabelle ein zusammenhängender Block ist."],
      ["Standardmäßig sicher", "Nur Leerraum wird geändert. Deine eigentlichen Werte bleiben genau, wie sie waren."],
    ],
    faqs: [
      ["Was genau wird beim Entfernen der Leerzeichen gemacht?", "Leerzeichen, Tabulatoren und geschützte Leerzeichen am Anfang und Ende jeder Zelle werden entfernt. Text in der Mitte eines Werts bleibt unberührt, außer du lässt zusätzlich mehrfache Leerzeichen zusammenfassen."],
      ["Wann gilt eine Zeile als leer?", "Wenn jede Zelle darin leer ist oder nur Leerzeichen enthält. Zeilen mit mindestens einem Wert bleiben immer erhalten."],
      ["Werden meine Zahlen oder Datumswerte verändert?", "Nein. Werte werden als Text behandelt, und nur Leerraum wird entfernt. Zahlen, Datumswerte und Codes behalten exakt ihre Zeichen."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-csv": {
    name: "Leere Zeilen (CSV)",
    title: "Leere Zeilen aus CSV entfernen - kostenloses Online-Tool",
    h1: ["Leere Zeilen", "aus einer CSV-Datei entfernen."],
    description:
      "Lösche leere Zeilen aus einer CSV-Datei im Browser. Zeilen, die nur leere Zellen oder Leerzeichen enthalten, werden entfernt. Kostenlos, sofort, ohne Upload.",
    lede: "Leerzeilen lassen Importe scheitern und verfälschen Zeilenzahlen. Leg deine CSV-Datei ab, und jede Zeile ohne Daten wird in einem Rutsch entfernt.",
    steps: editSteps("CSV-Datei", "Bestätigen, was entfernt wird", "Leere Zeilen sind bereits ausgewählt. Im selben Durchgang kannst du auch leere Spalten entfernen und Leerzeichen am Rand abschneiden."),
    points: [
      ["Findet Zeilen, die nur leer aussehen", "Zeilen, die nur aus Kommas bestehen oder deren Zellen nichts als Leerzeichen enthalten, gelten ebenfalls als leer."],
      ["Reihenfolge bleibt", "Die übrigen Zeilen behalten ihre ursprüngliche Reihenfolge."],
      ["Schafft große Dateien", "Hunderttausende Zeilen sind in einem Augenblick bereinigt."],
    ],
    faqs: [
      ["Werden auch Zeilen entfernt, die nur teilweise leer sind?", "Nein. Eine Zeile wird nur entfernt, wenn alle ihre Zellen leer sind. Willst du Zeilen verwerfen, in denen eine bestimmte Spalte leer ist, nimm das Filter-Tool mit der Bedingung ist nicht leer."],
      ["Werden Zeilen entfernt, die nur Leerzeichen enthalten?", "Ja. Zellen, die nichts als Leerzeichen oder Tabulatoren enthalten, zählen als leer."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-excel": {
    name: "Leere Zeilen (Excel)",
    title: "Leere Zeilen in Excel löschen - online und kostenlos",
    h1: ["Leere Zeilen", "aus einer Excel-Tabelle löschen."],
    description:
      "Lösche leere Zeilen aus einer Excel-Tabelle online, ohne Inhalte auswählen und ohne Filter. Läuft im Browser, lässt dein Original unberührt, ohne Upload.",
    lede: "Spar dir den Trick mit Gehe zu, Inhalte auswählen und das Risiko, die falschen Zellen zu löschen. Leg deine Arbeitsmappe ab und lade eine Kopie ohne Leerzeilen herunter.",
    steps: editSteps("Arbeitsmappe", "Bestätigen, was entfernt wird", "Leere Zeilen sind bereits ausgewählt. Nimm leere Spalten oder das Entfernen von Leerzeichen dazu, wenn du gründlicher aufräumen willst."),
    points: [
      ["Sicherer als Inhalte auswählen", "Wer in Excel Leerzellen markiert, löscht leicht Zeilen, die in anderen Spalten Daten haben. Hier werden nur vollständig leere Zeilen entfernt."],
      ["Auch leere Spalten", "Entferne Spalten, die zwar einen Platz in der Kopfzeile haben, aber keinerlei Werte."],
      ["Original unangetastet", "Du bekommst eine neue Datei und kannst jederzeit zur Quelle zurück."],
    ],
    faqs: [
      ["Warum nicht einfach Inhalte auswählen in Excel benutzen?", "Gehe zu, Inhalte auswählen (Go To Special) markiert jede leere Zelle. Löschst du diese Zeilen, verschwinden auch Zeilen, die in einer Spalte leer, in anderen aber gefüllt sind. Dieses Tool entfernt eine Zeile nur, wenn jede Zelle darin leer ist."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-csv": {
    name: "Suchen/Ersetzen (CSV)",
    title: "Suchen und Ersetzen in CSV - online, mit Regex",
    h1: ["Text in einer CSV-Datei", "suchen und ersetzen."],
    description:
      "Suche und ersetze Text in einer ganzen CSV-Datei im Browser. In einer Spalte oder allen, mit Groß-/Kleinschreibung, ganzen Zellen oder Regex. Ohne Upload.",
    lede: "Vereinheitliche eine Schreibweise, korrigiere ein Präfix oder leere einen Platzhalter in tausenden Zeilen. Beschränke die Änderung auf eine Spalte, damit nichts anderes versehentlich angefasst wird.",
    steps: editSteps("CSV-Datei", "Suchtext und Ersatz eingeben", "Tippe den gesuchten Text ein und das, was ihn ersetzen soll. Grenze auf eine Spalte ein, vergleiche nur ganze Zellen oder schalte reguläre Ausdrücke ein."),
    points: [
      ["Eine Spalte oder alle", "Beschränke das Ersetzen auf eine einzelne Spalte, damit derselbe Text an anderer Stelle stehen bleibt."],
      ["Nur ganze Zellen", "Ersetze NA nur dort, wo es der gesamte Wert ist, und nicht innerhalb von Wörtern wie NASA."],
      ["Reguläre Ausdrücke", "Nutze Muster und Gruppen für Änderungen, die sich mit reinem Text nicht beschreiben lassen."],
    ],
    faqs: [
      ["Kann ich Text nur in einer Spalte ersetzen?", "Ja. Wähle die Spalte im Menü Suchen in, und andere Spalten bleiben unverändert, auch wenn sie denselben Text enthalten."],
      ["Werden reguläre Ausdrücke unterstützt?", "Ja. Schalte die Option für reguläre Ausdrücke ein, um die Regex-Syntax von JavaScript zu verwenden. Im Ersatztext kannst du mit $1, $2 und so weiter auf Gruppen verweisen."],
      ["Wird die Kopfzeile verändert?", "Nein. Ersetzt wird nur in Datenzeilen, deine Spaltennamen bleiben, wie sie sind. Um eine Spalte umzubenennen, nimm das Spalten-Tool."],
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-excel": {
    name: "Suchen/Ersetzen (Excel)",
    title: "Suchen und Ersetzen in Excel-Dateien - online, kostenlos",
    h1: ["In einer Excel-Tabelle", "suchen und ersetzen."],
    description:
      "Suche und ersetze Werte in einer Excel-Tabelle online. Beschränke es auf eine Spalte, vergleiche ganze Zellen oder nutze Regex, das Excel fehlt. Ohne Upload.",
    lede: "Mach die Ersetzungen, die der Excel-eigene Dialog nicht kann: Beschränke sie über den Namen auf eine einzelne Spalte oder forme Werte mit einem regulären Ausdruck um.",
    steps: editSteps("Arbeitsmappe", "Suchtext und Ersatz eingeben", "Tippe den Suchtext und seinen Ersatz ein. Wähle eine Spalte, vergleiche nur ganze Zellen oder aktiviere reguläre Ausdrücke."),
    points: [
      ["Regex, das Excel fehlt", "Suchen und Ersetzen in Excel kennt nur einfache Platzhalter. Hier bekommst du vollwertige reguläre Ausdrücke mit Gruppen."],
      ["Zahl der Änderungen", "Sieh, wie viele Zellen geändert wurden, bevor du etwas herunterlädst."],
      ["Original unangetastet", "Das Ergebnis ist eine neue Arbeitsmappe. Es gibt nichts rückgängig zu machen."],
    ],
    faqs: [
      ["Kann ich Platzhalter oder reguläre Ausdrücke verwenden?", "Ja. Aktiviere die Option für reguläre Ausdrücke, um Muster wie ^\\s+ oder (\\d{3})-(\\d{4}) zu verwenden, und verweise im Ersatztext mit $1 und $2 auf Gruppen."],
      ["Wird auch in Formeln gesucht?", "Nein. Das Tool arbeitet mit den Werten, die jede Zelle anzeigt. Die Ausgabedatei enthält Werte, keine Formeln."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "filter-csv": {
    name: "CSV filtern",
    title: "CSV-Zeilen filtern - online, kostenlos, ohne Upload",
    h1: ["Zeilen einer CSV-Datei", "filtern."],
    description:
      "Filtere eine CSV-Datei nach einer Bedingung und lade nur die passenden Zeilen herunter. Enthält, ist gleich, größer als, leer oder Regex. Ohne Upload.",
    lede: "Zieh aus einem großen Export nur die Zeilen heraus, die du brauchst: ein Land, Bestellungen über einem Betrag oder Datensätze ohne E-Mail-Adresse. Die passenden Zeilen werden als neue Datei gespeichert.",
    steps: editSteps("CSV-Datei", "Bedingung festlegen", "Wähle eine Spalte, einen Vergleich wie enthält oder ist größer als und den Wert, gegen den geprüft wird."),
    points: [
      ["Elf Arten von Bedingungen", "Textvergleiche, Zahlenvergleiche, Prüfungen auf leer und reguläre Ausdrücke decken die meisten Fälle ab."],
      ["Alle Spalten durchsuchen", "Wähle Beliebige Spalte, um Zeilen zu behalten, in denen der Wert irgendwo in der Zeile vorkommt."],
      ["Eine kleinere Datei zum Arbeiten", "Vorher zu filtern ist oft der einfachste Weg, eine riesige Datei klein genug für Excel zu machen."],
    ],
    faqs: [
      ["Kann ich nach Zahlen filtern, etwa Beträge über 100?", "Ja. Nimm ist größer als oder ist kleiner als. Die Werte werden als Zahlen verglichen, leere Zellen bleiben außen vor."],
      ["Wie behalte ich nur Zeilen, in denen eine Spalte ausgefüllt ist?", "Wähle diese Spalte und die Bedingung ist nicht leer. Zeilen mit einem leeren Wert dort fallen weg."],
      ["Kann ich mehrere Bedingungen kombinieren?", "Jeder Durchlauf wendet eine Bedingung an. Um Bedingungen zu kombinieren, filtere die Datei und schick das Ergebnis mit der nächsten Bedingung noch einmal durch das Tool."],
      PRIVATE,
      FREE,
    ],
  },
  "filter-excel": {
    name: "Excel filtern",
    title: "Excel-Zeilen filtern und exportieren - kostenlos online",
    h1: ["Excel-Tabelle filtern", "und Treffer exportieren."],
    description:
      "Filtere eine Excel-Tabelle nach einer Bedingung und speichere nur die passenden Zeilen als neue Datei. Im Browser, ohne Upload, ohne Kopieren und Einfügen.",
    lede: "In Excel heißt gefilterte Zeilen speichern: sichtbare Zellen in eine neue Arbeitsmappe kopieren. Hier legst du eine Bedingung fest und lädst die passenden Zeilen direkt herunter.",
    steps: editSteps("Arbeitsmappe", "Bedingung festlegen", "Wähle eine Spalte und einen Vergleich und gib den Wert ein. Zahlen werden als Zahlen verglichen."),
    points: [
      ["Gefilterte Zeilen als echte Datei", "Der Download enthält nur die Zeilen, die gepasst haben. Nichts ist bloß ausgeblendet."],
      ["Kein Kopieren und Einfügen", "Spar dir die Prozedur mit Nur sichtbare Zellen und die Fehler, die dabei passieren."],
      ["Ausgabe als Excel oder CSV", "Speichere das Ergebnis als Arbeitsmappe oder als CSV."],
    ],
    faqs: [
      ["Worin unterscheidet sich das vom AutoFilter in Excel?", "Der AutoFilter blendet die nicht passenden Zeilen nur aus, sie stecken also weiterhin in der Datei. Dieses Tool schreibt eine neue Datei, die nur die passenden Zeilen enthält."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "sort-csv": {
    name: "CSV sortieren",
    title: "CSV-Datei nach Spalte sortieren - online, kostenlos",
    h1: ["CSV-Datei", "nach beliebiger Spalte sortieren."],
    description:
      "Sortiere eine CSV-Datei im Browser nach einer oder zwei Spalten. Zahlen werden numerisch sortiert, Text alphabetisch, die Kopfzeile bleibt oben. Ohne Upload.",
    lede: "Ordne eine Datei nach Datum, Betrag oder Name, ohne ein Tabellenprogramm zu öffnen. Zahlen werden als Zahlen sortiert, 9 kommt also vor 10, und die Kopfzeile bleibt, wo sie hingehört.",
    steps: editSteps("CSV-Datei", "Spalte und Richtung wählen", "Wähle die Spalte, nach der sortiert wird, aufsteigend oder absteigend. Nimm eine zweite Spalte dazu, um bei Gleichstand zu entscheiden."),
    points: [
      ["Zahlen als Zahlen sortiert", "Sind die Werte Zahlen, werden sie numerisch verglichen. 2 kommt also vor 10 und nicht danach."],
      ["Sortieren auf zwei Ebenen", "Sortiere nach einer Spalte und dann nach einer weiteren, zum Beispiel nach Land und dann nach Stadt."],
      ["Leere Zellen zuletzt", "Zeilen mit leerem Wert in der Sortierspalte stehen in beiden Richtungen am Ende."],
    ],
    faqs: [
      ["Bleibt die Kopfzeile oben?", "Ja. Die erste Zeile gilt als Kopfzeile und wird nie mit den Daten sortiert."],
      ["Wie werden Datumswerte sortiert?", "Datumswerte mit dem Jahr vorn, etwa 2026-03-14, werden richtig sortiert. Datumswerte in anderer Schreibweise werden als Text sortiert. Wandle sie für eine echte zeitliche Reihenfolge vorher in Jahr-Monat-Tag um."],
      ["Ist die Sortierung stabil?", "Ja. Zeilen, die in den Sortierspalten gleich sind, behalten ihre ursprüngliche Reihenfolge zueinander."],
      PRIVATE,
      FREE,
    ],
  },
  "sort-excel": {
    name: "Excel sortieren",
    title: "Excel-Tabelle nach Spalte sortieren - online, kostenlos",
    h1: ["Excel-Tabelle", "nach beliebiger Spalte sortieren."],
    description:
      "Sortiere eine Excel-Tabelle online nach einer oder zwei Spalten und lade das Ergebnis herunter. Ganze Zeilen bleiben zusammen, die Kopfzeile bleibt oben.",
    lede: "Sortiere eine Arbeitsmappe ohne das Risiko, eine Spalte zu sortieren und den Rest durcheinanderzubringen. Ganze Zeilen wandern immer gemeinsam.",
    steps: editSteps("Arbeitsmappe", "Spalte und Richtung wählen", "Wähle die Sortierspalte und ob auf- oder absteigend sortiert wird. Nimm bei Bedarf eine zweite Spalte dazu."),
    points: [
      ["Zeilen bleiben intakt", "Jede Zeile wandert als Einheit. Daten können zwischen den Spalten nie verrutschen."],
      ["Sortieren auf zwei Ebenen", "Sortiere nach einer Hauptspalte und dann nach einer zweiten, um die Zeilen innerhalb jeder Gruppe zu ordnen."],
      ["Original unangetastet", "Du lädst eine sortierte Kopie herunter. Die ursprüngliche Arbeitsmappe wird nicht verändert."],
    ],
    faqs: [
      ["Kann das Sortieren meine Zeilen durcheinanderbringen?", "Nein. Anders als beim Sortieren einer einzelnen markierten Spalte in Excel werden hier immer vollständige Zeilen umgeordnet. Die Werte jeder Zeile bleiben also zusammen."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-csv": {
    name: "CSV-Spalten entfernen",
    title: "Spalten aus CSV entfernen - online und kostenlos",
    h1: ["Spalten", "aus einer CSV-Datei entfernen."],
    description:
      "Lösche Spalten in einer CSV-Datei im Browser, ordne sie neu an und benenne sie um. Häkchen bei unnötigen Spalten entfernen, den Rest herunterladen. Ohne Upload.",
    lede: "Wirf die Spalten raus, die du nicht brauchst, bevor du eine Datei weitergibst oder importierst. Entferne ihr Häkchen und ordne oder benenne die übrigen auf Wunsch neu.",
    steps: editSteps("CSV-Datei", "Häkchen bei unnötigen Spalten entfernen", "Jede Spalte ist mit einem Kontrollkästchen aufgelistet. Entferne das Häkchen bei denen, die wegfallen sollen, und nutze die Pfeile oder das Namensfeld zum Umordnen und Umbenennen."),
    points: [
      ["Sensible Spalten entfernen", "Lösche personenbezogene Daten wie Telefonnummern, bevor eine Datei deine Hände verlässt, ohne sie irgendwohin hochzuladen."],
      ["Gleichzeitig neu anordnen", "Verschiebe Spalten nach oben oder unten, bis sie zu dem Aufbau passen, den ein anderes System erwartet."],
      ["Überschriften umbenennen", "Tippe für jede Spalte einen neuen Namen ein, passend zu einer Importvorlage."],
    ],
    faqs: [
      ["Kann ich aus einer breiten Datei nur ein paar Spalten behalten?", "Ja. Entferne das Häkchen bei allem, was du nicht brauchst. Nur die Spalten mit Häkchen werden in die neue Datei geschrieben."],
      ["Kann ich Spalten auch umbenennen?", "Ja. Tippe einen neuen Namen in das Feld neben einer Spalte, und die Kopfzeile der Ausgabedatei verwendet ihn."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-excel": {
    name: "Excel-Spalten entfernen",
    title: "Spalten aus Excel entfernen - online und kostenlos",
    h1: ["Spalten", "aus einer Excel-Tabelle entfernen."],
    description:
      "Lösche Spalten in einer Excel-Tabelle online, ordne sie neu an und benenne sie um. Wähle die Spalten, die bleiben, und lade eine neue Arbeitsmappe herunter.",
    lede: "Erstelle eine schlankere Kopie einer Arbeitsmappe zum Weitergeben. Wähle die Spalten, die bleiben sollen, bring sie in die gewünschte Reihenfolge und lade das Ergebnis herunter.",
    steps: editSteps("Arbeitsmappe", "Häkchen bei unnötigen Spalten entfernen", "Entferne das Häkchen bei den Spalten, die wegfallen sollen. Ordne mit den Pfeilen neu an und benenne über die Textfelder um."),
    points: [
      ["Nur das Nötige weitergeben", "Entferne interne oder personenbezogene Spalten, bevor du eine Tabelle an jemand anderen schickst."],
      ["Keine versteckten Daten", "Anders als ausgeblendete Spalten in Excel sind entfernte Spalten aus der Ausgabedatei wirklich verschwunden."],
      ["Neu anordnen und umbenennen", "Ordne und beschrifte die übrigen Spalten im selben Schritt."],
    ],
    faqs: [
      ["Ist das etwas anderes als Spalten in Excel auszublenden?", "Ja. Ausgeblendete Spalten stecken weiterhin in der Datei, und jeder kann sie wieder einblenden. Hier werden die Spalten ohne Häkchen gar nicht erst in die neue Datei geschrieben."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "reorder-csv-columns": {
    name: "CSV-Spalten anordnen",
    title: "CSV-Spalten neu anordnen - online, ohne Upload",
    h1: ["Spalten einer CSV-Datei", "neu anordnen."],
    description:
      "Ordne die Spalten einer CSV-Datei im Browser neu an. Verschiebe Spalten nach oben oder unten, benenne Überschriften um und lade die Datei herunter. Ohne Upload.",
    lede: "Triff die Spaltenreihenfolge, die eine Importvorlage verlangt. Schieb jede Spalte an ihren Platz, benenne Überschriften bei Bedarf um und speichere die umgeordnete Datei.",
    steps: editSteps("CSV-Datei", "Spalten in Reihenfolge bringen", "Leg mit den Pfeilen nach oben und unten neben jeder Spalte die neue Reihenfolge fest. Dabei kannst du Spalten auch gleich umbenennen oder entfernen."),
    points: [
      ["Passt zu jeder Importvorlage", "Bring Spalten in genau die Reihenfolge, die ein CRM, ein Shop oder ein Bank-Upload erwartet."],
      ["Nebenbei umbenennen", "Ändere Überschriften in die Namen, die das andere System verlangt."],
      ["Jede Zeile zieht mit", "Die Daten jeder Spalte wandern mit ihrer Überschrift, in jeder Zeile der Datei."],
    ],
    faqs: [
      ["Ändert das Umordnen die Daten?", "Nein. Nur die Position der Spalten ändert sich. Jeder Wert bleibt in seiner Zeile und unter seiner Überschrift."],
      ["Kann ich eine Spalte ganz nach vorn holen?", "Ja. Drück den Pfeil nach oben neben der Spalte, bis sie ganz oben in der Liste steht. Das ist die erste Position in der Datei."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "transpose-csv": {
    name: "CSV transponieren",
    title: "CSV transponieren - Zeilen und Spalten tauschen",
    h1: ["Zeilen und Spalten", "einer CSV-Datei tauschen."],
    description:
      "Transponiere eine CSV-Datei im Browser: Aus Zeilen werden Spalten und aus Spalten Zeilen. Kostenlos, sofort, und deine Datei wird nie hochgeladen.",
    lede: "Kipp eine Tabelle auf die Seite. Die erste Zeile wird zur ersten Spalte, die zweite Zeile zur zweiten Spalte und so weiter.",
    steps: editSteps("CSV-Datei", "Auf Transponieren klicken", "Es gibt nichts einzustellen. Die Tabelle wird gedreht, sodass Zeilen und Spalten die Plätze tauschen."),
    points: [
      ["Ein Klick", "Keine Optionen, die du lernen musst. Datei ablegen, Schaltfläche klicken, herunterladen."],
      ["Kommt mit ungleichen Zeilen klar", "Zeilen, die kürzer sind als die breiteste, werden mit leeren Zellen aufgefüllt. Das Ergebnis ist ein sauberes Rechteck."],
      ["Geht in beide Richtungen", "Transponiere das Ergebnis noch einmal, und du hast wieder den ursprünglichen Aufbau."],
    ],
    faqs: [
      ["Was macht Transponieren?", "Es vertauscht die beiden Achsen einer Tabelle. Aus einer Datei mit 3 Spalten und 100 Zeilen wird eine mit 100 Spalten und 3 Zeilen, jede ursprüngliche Zeile wird zu einer Spalte."],
      ["Wann ist Transponieren nützlich?", "Wenn Daten mit einem Datensatz pro Spalte statt pro Zeile ankommen oder wenn ein Programm die Feldnamen an der Seite statt oben erwartet."],
      ["Gibt es eine Grenze für Spalten?", "CSV kennt kein Spaltenlimit, Excel-Tabellenblätter enden aber bei 16.384 Spalten. Eine Datei mit mehr Datenzeilen lässt sich nach dem Transponieren nicht als Excel speichern, speichere sie dann als CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "transpose-excel": {
    name: "Excel transponieren",
    title: "Excel-Tabelle transponieren - Zeilen in Spalten",
    h1: ["Zeilen und Spalten", "einer Excel-Tabelle tauschen."],
    description:
      "Transponiere eine Excel-Tabelle online und mach Zeilen zu Spalten, ohne Inhalte einfügen und ohne die Funktion MTRANS (TRANSPOSE). Im Browser, ohne Upload.",
    lede: "Dreh ein ganzes Tabellenblatt, ohne Bereiche zu markieren oder eine Matrixformel einzugeben. Leg die Arbeitsmappe ab und lade die transponierte Kopie herunter.",
    steps: editSteps("Arbeitsmappe", "Auf Transponieren klicken", "Wähle das Tabellenblatt, falls es mehrere gibt, und transponiere. Zeilen und Spalten tauschen die Plätze."),
    points: [
      ["Ohne Inhalte einfügen", "Spar dir das Kopieren, das Auswählen eines Ziels und das Häkchen bei Transponieren."],
      ["Feste Werte", "Das Ergebnis besteht aus reinen Werten und nicht aus einer MTRANS-Formel, die vom Quellbereich abhängt."],
      ["Das ganze Blatt auf einmal", "Der gesamte verwendete Bereich wird in einem einzigen Schritt gedreht."],
    ],
    faqs: [
      ["Worin unterscheidet sich das von Inhalte einfügen, Transponieren?", "Das Ergebnis ist dasselbe, aber du musst nichts markieren oder einfügen. Du bekommst eine neue Arbeitsmappe mit den gedrehten Werten."],
      ["Gibt es eine Größenbeschränkung?", "Ein Excel-Tabellenblatt hat höchstens 16.384 Spalten. Ein Blatt mit mehr Zeilen lässt sich also nicht ins Excel-Format transponieren. Wähle in dem Fall CSV als Ausgabe."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "random-sample-csv": {
    name: "Zufallsstichprobe",
    title: "Zufallsstichprobe aus CSV-Zeilen ziehen - kostenlos",
    h1: ["Zufallsstichprobe", "aus einer CSV-Datei ziehen."],
    description:
      "Zieh eine zufällige Stichprobe von Zeilen aus einer CSV- oder Excel-Datei im Browser. Du bestimmst die Zeilenzahl, die Kopfzeile bleibt. Kostenlos, ohne Upload.",
    lede: "Zieh 100 oder 10.000 zufällige Zeilen aus einer großen Datei, zum Testen, für eine Prüfung oder einen schnellen Blick. Jede Zeile hat dieselbe Chance, ausgewählt zu werden.",
    steps: editSteps("CSV-Datei", "Größe der Stichprobe eingeben", "Tippe ein, wie viele Zeilen du willst. Sie werden zufällig ausgewählt und bleiben in ihrer ursprünglichen Reihenfolge."),
    points: [
      ["Unverzerrte Auswahl", "Die Zeilen werden mit einem sauberen Mischverfahren gewählt. Jede landet mit gleicher Wahrscheinlichkeit in der Stichprobe."],
      ["Reihenfolge bleibt", "Die gezogenen Zeilen stehen in derselben Reihenfolge wie in der Quelldatei."],
      ["Gut für Testdaten", "Erstelle eine kleine, realistische Datei, um einen Import auszuprobieren oder ein Beispiel zu teilen, ohne alles zu verschicken."],
    ],
    faqs: [
      ["Ist die Stichprobe wirklich zufällig?", "Die Zeilen werden mit einem Fisher-Yates-Mischverfahren und dem Zufallszahlengenerator deines Browsers ausgewählt. So hat jede Zeile die gleiche Chance. Jeder Durchlauf ergibt eine andere Stichprobe."],
      ["Kann dieselbe Zeile zweimal gezogen werden?", "Nein. Gezogen wird ohne Zurücklegen, eine Zeile kommt also höchstens einmal vor."],
      ["Was ist, wenn ich mehr Zeilen anfordere, als die Datei hat?", "Du bekommst alle Zeilen. Die Stichprobe kann nie größer sein als die Datei."],
      PRIVATE,
      FREE,
    ],
  },
  "shuffle-csv": {
    name: "CSV mischen",
    title: "CSV-Zeilen mischen - zufällige Reihenfolge, online",
    h1: ["Zeilen einer CSV-Datei", "zufällig mischen."],
    description:
      "Bring die Zeilen einer CSV- oder Excel-Datei im Browser in eine zufällige Reihenfolge. Die Kopfzeile bleibt oben. Kostenlos, sofort, ohne Upload deiner Daten.",
    lede: "Bring die Zeilen einer Datei in zufällige Reihenfolge, für eine Verlosung, eine faire Aufteilung in Gruppen oder zur Vorbereitung von Trainingsdaten. Die Kopfzeile bleibt ganz oben.",
    steps: editSteps("CSV-Datei", "Auf Mischen klicken", "Es gibt nichts einzustellen. Die Datenzeilen kommen in eine zufällige Reihenfolge, die Kopfzeile bleibt an erster Stelle."),
    points: [
      ["Faires Mischen", "Jede mögliche Reihenfolge ist gleich wahrscheinlich, von der Originaldatei bleibt kein Muster zurück."],
      ["Kopfzeile bleibt stehen", "Nur Datenzeilen bewegen sich. Die erste Zeile bleibt die Kopfzeile."],
      ["Noch einmal für eine neue Reihenfolge", "Jedes Mischen ist unabhängig. Eine Wiederholung ergibt also eine andere Anordnung."],
    ],
    faqs: [
      ["Ist das Mischen fair?", "Ja. Es verwendet den Fisher-Yates-Algorithmus, der jede mögliche Reihenfolge mit gleicher Wahrscheinlichkeit erzeugt."],
      ["Bewegt sich die Kopfzeile?", "Nein. Die erste Zeile bleibt an ihrem Platz, nur die Zeilen darunter werden gemischt."],
      ["Kann ich dieselbe Reihenfolge noch einmal bekommen?", "Nein. Das Mischen hat keinen festen Startwert, jeder Durchlauf ist also anders. Behalte die heruntergeladene Datei, wenn du eine Reihenfolge wiederverwenden musst."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
