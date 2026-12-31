import { getDict, LOCALES } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const dict = getDict((await params).lang);
  return ogImage({
    title: dict.pages.privacy.h1 as [string, string],
    tag: dict.ui.nav.privacy,
    chips: dict.ui.common.chips,
    files: ["csv", "xlsx", "tsv"],
    tone: 0,
  });
}
