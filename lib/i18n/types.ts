import type { GuideSlug } from "../guides.ts";
import type { Slug } from "../tools.ts";
import type { Extra } from "./en/extra.ts";
import type { Ui } from "./en/ui.ts";
import type { pages } from "./en/pages.ts";

export type Pair = [title: string, body: string];

export type ToolCopy = {
  /** Short label used in navigation and cards. */
  name: string;
  /** <title>, without the site suffix. Keep under about 50 characters. */
  title: string;
  /** Headline in two parts for the two-tone treatment. Starts with a verb. */
  h1: [string, string];
  /** Meta description, 140 to 160 characters. */
  description: string;
  lede: string;
  steps: Pair[];
  points: Pair[];
  faqs: Pair[];
};

export type ToolsCopy = Record<Slug, ToolCopy>;

export type FigureId = "grid-limit" | "big-file" | "zeros" | "csv-vs-xlsx" | "lookup" | "mock-combine" | "mock-clean" | "mock-inspect";

export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { code: string }
  | { tip: string }
  | { figure: FigureId; caption: string }
  | { table: { head: string[]; rows: string[][] } };

export type GuideCopy = {
  title: string;
  description: string;
  h1: [string, string];
  /** The direct answer, shown first. Two or three sentences. */
  answer: string;
  /** Three one-line takeaways shown under the answer. */
  takeaways?: string[];
  blocks: Block[];
  faqs: Pair[];
};

export type GuidesCopy = Record<GuideSlug, GuideCopy>;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Pages = Widen<typeof pages>;

export type Dict = { ui: Ui; tools: ToolsCopy; pages: Pages; guides: GuidesCopy; extra: Extra };
export type { Extra };
