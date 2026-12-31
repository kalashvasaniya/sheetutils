import type { Metadata } from "next";
import { DEFAULT_LOCALE, href, LOCALE_META, LOCALES } from "./i18n/config.ts";
import { site } from "./site.ts";

/** Absolute URL of a page in a language. */
export function abs(locale: string, page = "/"): string {
  const path = href(locale, page);
  return site.url + (path === "/" ? "" : path);
}

/** Canonical URL plus hreflang alternates for every published language. */
export function alternates(locale: string, page = "/"): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  if (LOCALES.length > 1) {
    for (const l of LOCALES) languages[LOCALE_META[l].html] = abs(l, page);
    languages["x-default"] = abs(DEFAULT_LOCALE, page);
  }
  return {
    canonical: abs(locale, page),
    languages: LOCALES.length > 1 ? languages : undefined,
    // The Markdown twin of the page, for agents that prefer it.
    types: { "text/markdown": page === "/" ? `${abs(locale)}/index.md` : `${abs(locale, page)}.md` },
  };
}

export function pageMeta(locale: string, page: string, title: string, description: string, absoluteTitle = false): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternates(locale, page),
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: LOCALE_META[locale]?.og,
      url: abs(locale, page),
      title,
      description,
    },
  };
}

/** Split "Merge CSV files" + "into one." into a plain sentence without the final stop. */
export const plain = (h1: [string, string]) => `${h1[0]} ${h1[1]}`.replace(/[.:]$/, "");
