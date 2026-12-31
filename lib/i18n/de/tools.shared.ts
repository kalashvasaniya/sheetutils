// Gemeinsame FAQ-Einträge und Schritt-Vorlagen für die deutschen Tool-Texte.

import type { Pair } from "../types.ts";

export const PRIVATE: Pair = [
  "Wird meine Datei auf einen Server hochgeladen?",
  "Nein. Bei SheetUtils gibt es überhaupt keinen Upload. Die Datei wird von JavaScript in deinem eigenen Browser-Tab gelesen, und das Ergebnis entsteht auf deinem Gerät. Du kannst das selbst prüfen: Öffne den Netzwerk-Tab deines Browsers, während du das Tool benutzt, und du siehst, dass keine Anfrage deine Daten enthält.",
];
export const FREE: Pair = [
  "Ist es wirklich kostenlos?",
  "Ja. Jedes Tool ist kostenlos, ohne Konto, ohne Dateilimit, ohne Tageskontingent und ohne Wasserzeichen.",
];
export const VALUES_ONLY: Pair = [
  "Bleiben Formeln und Formatierung erhalten?",
  "Das Tool arbeitet mit Zellwerten. Formelergebnisse bleiben als die Werte erhalten, die du in Excel siehst. Die Formeln selbst, Zellfarben, Diagramme und PivotTables werden nicht in die Ausgabedatei übernommen.",
];
export const TSV_VS_CSV: Pair = [
  "Was ist der Unterschied zwischen TSV und CSV?",
  "Beides sind Tabellen in reinem Text mit einer Zeile pro Datensatz. CSV trennt Spalten mit Kommas, TSV mit Tabulatorzeichen. TSV ist bei Exporten aus Datenbanken und wissenschaftlichen Programmen verbreitet, weil Tabulatoren in den Daten selbst kaum vorkommen.",
];
export const WHICH_SHEET: Pair = [
  "Welches Tabellenblatt wird verwendet?",
  "Standardmäßig ist das erste Tabellenblatt ausgewählt. Hat die Arbeitsmappe mehrere, wählst du das gewünschte im Tabellenblatt-Menü, das nach dem Hinzufügen der Datei erscheint.",
];
export const ORIGINAL_SAFE: Pair = [
  "Wird meine Originaldatei verändert?",
  "Nein. Das Tool liest deine Datei und erstellt eine neue zum Herunterladen. Das Original auf deinem Datenträger wird nie verändert.",
];

/** `from` und `to` sind Formatnamen wie "CSV" oder "Excel". */
export const convertSteps = (from: string, to: string): Pair[] => [
  [`${from}-Datei ablegen`, `Wähle eine ${from}-Datei oder gleich mehrere aus. Sie öffnen sich sofort, weil nichts über das Netz geschickt wird.`],
  ["Vorschau prüfen", "SheetUtils liest Zeilen und Spalten und zeigt die ersten Zeilen an. So siehst du, ob die Daten richtig erkannt wurden."],
  [`${to}-Datei herunterladen`, `Speichere die umgewandelte ${to}-Datei. Bei mehreren Dateien bekommst du alle Ergebnisse in einem ZIP.`],
];

/** `file` ist "CSV-Datei" oder "Arbeitsmappe". */
export const editSteps = (file: string, optionTitle: string, optionBody: string): Pair[] => [
  [`${file} ablegen`, "Die Datei wird in deinem Browser geöffnet, und ihre Spalten werden aufgelistet. Nichts wird hochgeladen."],
  [optionTitle, optionBody],
  ["Ergebnis herunterladen", "Prüfe die Vorschau und speichere die neue Datei als CSV oder Excel. Deine Originaldatei bleibt unangetastet."],
];
