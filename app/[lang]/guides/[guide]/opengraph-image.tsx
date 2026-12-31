import { getGuide, GUIDES } from "@/lib/guides";
import { getDict, LOCALES } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => GUIDES.map((g) => ({ lang, guide: g.slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; guide: string }> }) {
  const { lang, guide } = await params;
  const dict = getDict(lang);
  const def = getGuide(guide);
  const index = def ? GUIDES.indexOf(def) : 0;
  return ogImage({
    title: def ? dict.guides[def.slug].h1 : (dict.pages.guides.h1 as [string, string]),
    tag: dict.extra.guide.label,
    chips: dict.ui.common.chips,
    files: ["csv", "xlsx", "md"],
    tone: index,
  });
}
