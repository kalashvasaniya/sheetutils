import type { MetadataRoute } from "next";
import { LOCALE_META, LOCALES } from "@/lib/i18n";
import { PAGES } from "@/lib/routes";
import { abs } from "@/lib/seo";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: abs(locale, page.path),
      lastModified: site.updated,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates:
        LOCALES.length > 1
          ? { languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].html, abs(l, page.path)])) }
          : undefined,
    })),
  );
}
