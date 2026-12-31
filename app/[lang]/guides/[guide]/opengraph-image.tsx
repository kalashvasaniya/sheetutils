import { getGuide, GUIDES } from "@/lib/guides";
import { getDict } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

// Only one card is drawn at build time, to prove the route works. The rest
// are drawn the first time each is requested and cached from then on, which
// keeps deploys fast: drawing every card for every language took minutes.
export function generateStaticParams() {
  return [{ lang: "en", guide: GUIDES[0].slug }];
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
