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
    title: dict.pages.contact.h1 as [string, string],
    tag: dict.ui.nav.contact,
    chips: dict.ui.common.chips,
    files: ["csv", "xlsx", "json"],
    tone: 1,
  });
}
