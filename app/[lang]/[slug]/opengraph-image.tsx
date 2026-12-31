import { getDict, LOCALES } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getTool, GROUPS, KINDS, TOOLS } from "@/lib/tools";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TOOLS.map((t) => ({ lang, slug: t.slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const dict = getDict(lang);
  const tool = getTool(slug);
  if (!tool) return ogImage({ title: dict.pages.home.h1 as [string, string], tag: "Excel · CSV", chips: dict.ui.common.chips });

  // Converters show the source turning into the target; other tools show the files they accept.
  const other = tool.from === "xlsx" ? "csv" : "xlsx";
  const files = tool.kind === "convert" && tool.to && tool.to !== tool.from ? [tool.from, tool.to] : [other, tool.from, "json"];
  return ogImage({
    title: dict.tools[tool.slug].h1,
    tag: dict.ui.kinds[tool.kind].label,
    chips: dict.ui.common.chips,
    files,
    tone: GROUPS.indexOf(KINDS[tool.kind].group),
  });
}
