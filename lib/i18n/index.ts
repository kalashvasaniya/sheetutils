import { DEFAULT_LOCALE, isLocale, type Locale } from "./config.ts";
import { extra as enExtra } from "./en/extra.ts";
import { guides as enGuides } from "./en/guides.ts";
import { pages as enPages } from "./en/pages.ts";
import { tools as enTools } from "./en/tools.ts";
import { ui as enUi } from "./en/ui.ts";
import { extra as esExtra } from "./es/extra.ts";
import { guides as esGuides } from "./es/guides.ts";
import { pages as esPages } from "./es/pages.ts";
import { tools as esTools } from "./es/tools.ts";
import { ui as esUi } from "./es/ui.ts";
import { extra as ptExtra } from "./pt/extra.ts";
import { guides as ptGuides } from "./pt/guides.ts";
import { pages as ptPages } from "./pt/pages.ts";
import { tools as ptTools } from "./pt/tools.ts";
import { ui as ptUi } from "./pt/ui.ts";
import { extra as frExtra } from "./fr/extra.ts";
import { guides as frGuides } from "./fr/guides.ts";
import { pages as frPages } from "./fr/pages.ts";
import { tools as frTools } from "./fr/tools.ts";
import { ui as frUi } from "./fr/ui.ts";
import { extra as deExtra } from "./de/extra.ts";
import { guides as deGuides } from "./de/guides.ts";
import { pages as dePages } from "./de/pages.ts";
import { tools as deTools } from "./de/tools.ts";
import { ui as deUi } from "./de/ui.ts";
import type { Dict } from "./types.ts";

const DICTS: Record<Locale, Dict> = {
  en: { ui: enUi, tools: enTools, pages: enPages, guides: enGuides, extra: enExtra },
  es: { ui: esUi, tools: esTools, pages: esPages, guides: esGuides, extra: esExtra },
  pt: { ui: ptUi, tools: ptTools, pages: ptPages, guides: ptGuides, extra: ptExtra },
  fr: { ui: frUi, tools: frTools, pages: frPages, guides: frGuides, extra: frExtra },
  de: { ui: deUi, tools: deTools, pages: dePages, guides: deGuides, extra: deExtra },
};

export function getDict(locale: string): Dict {
  return DICTS[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

export * from "./config.ts";
export type * from "./types.ts";
