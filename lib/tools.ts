// The tool registry: structure only. All wording lives in lib/i18n/<locale>.
// Every entry becomes a statically rendered page at /<slug> in each language.

import type { Format } from "./sheet.ts";

export type Kind =
  | "merge"
  | "split"
  | "join"
  | "dedupe"
  | "clean"
  | "replace"
  | "filter"
  | "sort"
  | "columns"
  | "transpose"
  | "sample"
  | "convert"
  | "compare"
  | "view"
  | "count";

export type Group = "combine" | "clean" | "convert" | "inspect";
export type Tone = "butter" | "clay" | "sage" | "mist" | "sand" | "olive";

export type ToolDef = {
  slug: string;
  kind: Kind;
  /** The input format the page is about. Tools still accept the others. */
  from: Format;
  to?: Format;
  /** Variant of the tool, e.g. split "sheets" or "column". */
  mode?: string;
};

const def = <const S extends string>(slug: S, kind: Kind, from: Format, to?: Format, mode?: string) => ({
  slug,
  kind,
  from,
  to,
  mode,
});

export const TOOL_DEFS = [
  // combine
  def("merge-csv-files", "merge", "csv", "csv"),
  def("merge-excel-files", "merge", "xlsx", "xlsx"),
  def("merge-excel-sheets", "merge", "xlsx", "xlsx"),
  def("csv-files-to-excel-sheets", "merge", "csv", "xlsx", "sheets"),
  def("split-csv", "split", "csv"),
  def("split-excel", "split", "xlsx"),
  def("split-excel-sheets", "split", "xlsx", undefined, "sheets"),
  def("split-csv-by-column", "split", "csv", undefined, "column"),
  def("split-excel-by-column", "split", "xlsx", undefined, "column"),
  def("join-csv-files", "join", "csv"),
  def("join-excel-files", "join", "xlsx"),
  // clean
  def("remove-duplicates-csv", "dedupe", "csv"),
  def("remove-duplicates-excel", "dedupe", "xlsx"),
  def("clean-csv", "clean", "csv"),
  def("remove-empty-rows-csv", "clean", "csv", undefined, "rows"),
  def("remove-empty-rows-excel", "clean", "xlsx", undefined, "rows"),
  def("find-and-replace-csv", "replace", "csv"),
  def("find-and-replace-excel", "replace", "xlsx"),
  def("filter-csv", "filter", "csv"),
  def("filter-excel", "filter", "xlsx"),
  def("sort-csv", "sort", "csv"),
  def("sort-excel", "sort", "xlsx"),
  def("remove-columns-csv", "columns", "csv"),
  def("remove-columns-excel", "columns", "xlsx"),
  def("reorder-csv-columns", "columns", "csv", undefined, "reorder"),
  def("transpose-csv", "transpose", "csv"),
  def("transpose-excel", "transpose", "xlsx"),
  def("random-sample-csv", "sample", "csv"),
  def("shuffle-csv", "sample", "csv", undefined, "shuffle"),
  // convert
  def("csv-to-excel", "convert", "csv", "xlsx"),
  def("excel-to-csv", "convert", "xlsx", "csv"),
  def("csv-to-json", "convert", "csv", "json"),
  def("json-to-csv", "convert", "json", "csv"),
  def("excel-to-json", "convert", "xlsx", "json"),
  def("json-to-excel", "convert", "json", "xlsx"),
  def("tsv-to-csv", "convert", "tsv", "csv"),
  def("csv-to-tsv", "convert", "csv", "tsv"),
  def("tsv-to-excel", "convert", "tsv", "xlsx"),
  def("excel-to-tsv", "convert", "xlsx", "tsv"),
  def("csv-to-markdown", "convert", "csv", "md"),
  def("excel-to-markdown", "convert", "xlsx", "md"),
  def("markdown-to-csv", "convert", "md", "csv"),
  def("markdown-to-excel", "convert", "md", "xlsx"),
  def("csv-to-sql", "convert", "csv", "sql"),
  def("excel-to-sql", "convert", "xlsx", "sql"),
  def("csv-to-html", "convert", "csv", "html"),
  def("excel-to-html", "convert", "xlsx", "html"),
  def("html-to-csv", "convert", "html", "csv"),
  def("html-to-excel", "convert", "html", "xlsx"),
  def("csv-to-xml", "convert", "csv", "xml"),
  def("excel-to-xml", "convert", "xlsx", "xml"),
  def("change-csv-delimiter", "convert", "csv", "csv", "delimiter"),
  // inspect
  def("compare-csv-files", "compare", "csv"),
  def("compare-excel-files", "compare", "xlsx"),
  def("csv-viewer", "view", "csv"),
  def("excel-viewer", "view", "xlsx"),
  def("csv-row-counter", "count", "csv"),
] as const satisfies readonly ToolDef[];

export type Slug = (typeof TOOL_DEFS)[number]["slug"];
export type Tool = ToolDef & { slug: Slug };

export const TOOLS: readonly Tool[] = TOOL_DEFS;

export const KINDS: Record<Kind, { tone: Tone; hub: Slug; group: Group }> = {
  merge: { tone: "butter", hub: "merge-csv-files", group: "combine" },
  split: { tone: "clay", hub: "split-csv", group: "combine" },
  join: { tone: "mist", hub: "join-csv-files", group: "combine" },
  dedupe: { tone: "sage", hub: "remove-duplicates-csv", group: "clean" },
  clean: { tone: "butter", hub: "clean-csv", group: "clean" },
  replace: { tone: "mist", hub: "find-and-replace-csv", group: "clean" },
  filter: { tone: "clay", hub: "filter-csv", group: "clean" },
  sort: { tone: "olive", hub: "sort-csv", group: "clean" },
  columns: { tone: "sand", hub: "remove-columns-csv", group: "clean" },
  transpose: { tone: "sage", hub: "transpose-csv", group: "clean" },
  sample: { tone: "butter", hub: "random-sample-csv", group: "clean" },
  convert: { tone: "sand", hub: "csv-to-excel", group: "convert" },
  compare: { tone: "mist", hub: "compare-csv-files", group: "inspect" },
  view: { tone: "olive", hub: "csv-viewer", group: "inspect" },
  count: { tone: "clay", hub: "csv-row-counter", group: "inspect" },
};

export const KIND_ORDER = Object.keys(KINDS) as Kind[];
export const GROUPS: Group[] = ["combine", "clean", "convert", "inspect"];

const BY_SLUG = new Map<string, Tool>(TOOLS.map((t) => [t.slug, t]));

export function getTool(slug: string): Tool | undefined {
  return BY_SLUG.get(slug);
}

export function toolsOfKind(kind: Kind): Tool[] {
  return TOOLS.filter((t) => t.kind === kind);
}

export function toolsOfGroup(group: Group): Tool[] {
  return TOOLS.filter((t) => KINDS[t.kind].group === group);
}

/** Related pages: same kind first, then tools that share a file format. */
export function relatedTools(tool: Tool, limit = 6): Tool[] {
  const score = (t: Tool) =>
    (t.kind === tool.kind ? 3 : 0) +
    (t.from === tool.from ? 2 : 0) +
    (KINDS[t.kind].group === KINDS[tool.kind].group ? 1 : 0) +
    (t.from === tool.to || t.to === tool.from ? 1 : 0);
  return TOOLS.filter((t) => t.slug !== tool.slug)
    .map((t, i) => ({ t, s: score(t), i }))
    .sort((x, y) => y.s - x.s || x.i - y.i)
    .slice(0, limit)
    .map((x) => x.t);
}
