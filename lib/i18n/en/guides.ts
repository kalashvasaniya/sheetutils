// Guides, in English. Each starts with a direct answer so that both people
// and answer engines get the fact first and the detail after.
//
// The text lives in two part files to keep each one a manageable size.
// Block types: h2 and h3 headings, p paragraphs, ul / ol lists, code samples,
// tables, tip call-outs, and figures (an illustration id plus its caption).

import type { GuidesCopy } from "../types.ts";
import { guidesA } from "./guides.a.ts";
import { guidesB } from "./guides.b.ts";

export const guides: GuidesCopy = { ...guidesA, ...guidesB };
