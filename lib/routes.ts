import { GUIDES } from "./guides.ts";
import { TOOLS } from "./tools.ts";

/** Every indexable page, as a site-relative path without a language prefix. */
export const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/tools", priority: 0.9, changeFrequency: "weekly" },
  ...TOOLS.map((t) => ({ path: `/${t.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/guides", priority: 0.6, changeFrequency: "weekly" },
  ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
  { path: "/about", priority: 0.3, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.3, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
];

export const PAGE_PATHS = new Set(PAGES.map((p) => p.path));
