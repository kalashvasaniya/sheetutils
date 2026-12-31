// Languages the site is published in. English lives at the root (/merge-csv-files),
// every other language under its prefix (/es/merge-csv-files).
//
// To add a language: add its code here, then create lib/i18n/<code>/ with the
// same four files as lib/i18n/en/ and register it in lib/i18n/index.ts.

export const LOCALES = ["en", "es", "pt", "fr", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<string, { name: string; html: string; og: string }> = {
  en: { name: "English", html: "en", og: "en_US" },
  es: { name: "Español", html: "es", og: "es_ES" },
  pt: { name: "Português", html: "pt-BR", og: "pt_BR" },
  fr: { name: "Français", html: "fr", og: "fr_FR" },
  de: { name: "Deutsch", html: "de", og: "de_DE" },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Site-relative URL for a page in a language. `page` is "/" or "/slug". */
export function href(locale: string, page = "/"): string {
  const clean = page === "/" ? "" : page;
  return locale === DEFAULT_LOCALE ? clean || "/" : `/${locale}${clean}`;
}

/** Fill `{name}` placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
