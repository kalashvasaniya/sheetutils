import { getDict } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

// Only one card is drawn at build time, to prove the route works. The rest
// are drawn the first time each is requested and cached from then on, which
// keeps deploys fast: drawing every card for every language took minutes.
export function generateStaticParams() {
  return [{ lang: "en" }];
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const dict = getDict((await params).lang);
  return ogImage({
    title: dict.pages.contact.h1 as [string, string],
    tag: dict.ui.nav.contact,
    chips: dict.ui.common.chips,
    files: ["csv", "xlsx", "json"],
    tone: 1,
  });
}
