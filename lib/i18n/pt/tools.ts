// Textos das páginas de ferramentas em português do Brasil, montados a partir
// dos arquivos por seção. Os títulos (h1) sempre começam com um verbo no
// infinitivo, para que "Como {title}" fique gramatical.

import type { ToolsCopy } from "../types.ts";
import { clean } from "./tools.clean.ts";
import { combine } from "./tools.combine.ts";
import { convert } from "./tools.convert.ts";
import { inspect } from "./tools.inspect.ts";

export const tools: ToolsCopy = { ...combine, ...clean, ...convert, ...inspect };
