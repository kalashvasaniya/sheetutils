// Textos de las páginas de todas las herramientas, en español. Los titulares
// (h1) empiezan siempre por un verbo en infinitivo. Las entradas están
// repartidas en archivos por sección para que cada uno sea manejable.

import type { ToolsCopy } from "../types.ts";
import { clean } from "./tools.clean.ts";
import { combine } from "./tools.combine.ts";
import { convert } from "./tools.convert.ts";
import { inspect } from "./tools.inspect.ts";

export const tools: ToolsCopy = { ...combine, ...clean, ...convert, ...inspect };
