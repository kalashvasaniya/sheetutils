// Preguntas frecuentes y pasos compartidos por varias herramientas.

import type { Pair } from "../types.ts";

export const PRIVATE: Pair = [
  "¿Mi archivo se sube a un servidor?",
  "No. SheetUtils no tiene ningún paso de subida. El archivo lo lee un código JavaScript que se ejecuta en la pestaña de tu propio navegador y el resultado se crea en tu dispositivo. Puedes comprobarlo tú mismo: abre el panel de red de tu navegador mientras usas la herramienta y verás que ninguna petición lleva tus datos.",
];
export const FREE: Pair = [
  "¿Es gratis de verdad?",
  "Sí. Todas las herramientas son gratuitas, sin cuenta, sin límite de archivos, sin cuota diaria y sin marca de agua.",
];
export const VALUES_ONLY: Pair = [
  "¿Se conservan las fórmulas y el formato?",
  "La herramienta trabaja con los valores de las celdas. Los resultados de las fórmulas se conservan como los valores que ves en Excel, pero las fórmulas en sí, los colores de las celdas, los gráficos y las tablas dinámicas no pasan al archivo de salida.",
];
export const TSV_VS_CSV: Pair = [
  "¿Qué diferencia hay entre TSV y CSV?",
  "Los dos son tablas en texto sin formato con una fila por línea. CSV separa las columnas con comas y TSV las separa con tabuladores. TSV es habitual en las exportaciones de bases de datos y de herramientas científicas, porque los tabuladores casi nunca aparecen dentro de los propios datos.",
];
export const WHICH_SHEET: Pair = [
  "¿Qué hoja se usa?",
  "Por defecto se selecciona la primera hoja. Si el libro tiene más de una, elige la que quieras en el menú de hojas que aparece después de añadir el archivo.",
];
export const ORIGINAL_SAFE: Pair = [
  "¿Se modifica mi archivo original?",
  "No. La herramienta lee tu archivo y crea uno nuevo para que lo descargues. El original que tienes en el disco no se modifica nunca.",
];

export const convertSteps = (from: string, to: string): Pair[] => [
  [`Suelta tu archivo ${from}`, `Elige un archivo ${from} o un lote entero. Se abren al instante porque no se envía nada por la red.`],
  ["Revisa la vista previa", "SheetUtils lee las filas y las columnas y muestra las primeras filas para que confirmes que los datos se han interpretado bien."],
  [`Descarga el archivo ${to}`, `Guarda el archivo ${to} convertido. Si son varios archivos, recibes todos los resultados en un ZIP.`],
];

export const editSteps = (file: string, optionTitle: string, optionBody: string): Pair[] => [
  [`Suelta tu ${file}`, "El archivo se abre en tu navegador y se muestra la lista de sus columnas. No se sube nada."],
  [optionTitle, optionBody],
  ["Descarga el resultado", "Revisa la vista previa y guarda el archivo nuevo como CSV o Excel. Tu archivo original queda intacto."],
];
