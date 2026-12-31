// Textes des pages d'outils, en français. Les titres (h1) commencent toujours
// par un verbe à l'infinitif.

import type { ToolsCopy } from "../types.ts";
import { clean } from "./tools.clean.ts";
import { combine } from "./tools.combine.ts";
import { convert } from "./tools.convert.ts";
import { inspect } from "./tools.inspect.ts";

export const tools: ToolsCopy = { ...combine, ...clean, ...convert, ...inspect };
