// Seitentexte für jedes Tool, auf Deutsch. Die Einträge liegen in vier
// Teildateien, die den Abschnitten der englischen Quelle entsprechen.

import type { ToolsCopy } from "../types.ts";
import { combine } from "./tools.combine.ts";
import { clean } from "./tools.clean.ts";
import { convert } from "./tools.convert.ts";
import { inspect } from "./tools.inspect.ts";

export const tools: ToolsCopy = { ...combine, ...clean, ...convert, ...inspect };
