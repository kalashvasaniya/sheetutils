// Guides: structure only. Wording lives in lib/i18n/<locale>/guides.ts.

import type { Slug } from "./tools.ts";

const guide = <const S extends string>(slug: S, tools: Slug[]) => ({ slug, tools });

export const GUIDE_DEFS = [
  guide("excel-row-limit", ["csv-viewer", "split-csv", "csv-row-counter"]),
  guide("open-large-csv-files", ["csv-viewer", "split-csv", "filter-csv"]),
  guide("how-to-merge-csv-files", ["merge-csv-files", "merge-excel-files", "csv-files-to-excel-sheets"]),
  guide("excel-leading-zeros", ["csv-to-excel", "tsv-to-excel", "csv-viewer"]),
  guide("csv-vs-excel", ["csv-to-excel", "excel-to-csv", "csv-to-json"]),
  guide("remove-duplicates-in-excel", ["remove-duplicates-excel", "remove-duplicates-csv", "compare-excel-files"]),
  guide("compare-two-excel-files", ["compare-excel-files", "compare-csv-files", "join-excel-files"]),
  guide("vlookup-between-two-files", ["join-excel-files", "join-csv-files", "compare-excel-files"]),
] as const;

export type GuideSlug = (typeof GUIDE_DEFS)[number]["slug"];
export const GUIDES: readonly { slug: GuideSlug; tools: readonly Slug[] }[] = GUIDE_DEFS;

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

/** The illustration shown at the top of each guide and on its card. */
export const GUIDE_FIGURE: Record<GuideSlug, "grid-limit" | "big-file" | "zeros" | "csv-vs-xlsx" | "lookup" | "mock-combine" | "mock-clean" | "mock-inspect"> = {
  "excel-row-limit": "grid-limit",
  "open-large-csv-files": "big-file",
  "how-to-merge-csv-files": "mock-combine",
  "excel-leading-zeros": "zeros",
  "csv-vs-excel": "csv-vs-xlsx",
  "remove-duplicates-in-excel": "mock-clean",
  "compare-two-excel-files": "mock-inspect",
  "vlookup-between-two-files": "lookup",
};
