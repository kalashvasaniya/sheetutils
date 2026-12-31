import { getDict } from "@/lib/i18n";
import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getTool, GROUPS, KINDS, TOOLS } from "@/lib/tools";

export const alt = "SheetUtils";
export const size = ogSize;
export const contentType = ogContentType;

// Only one card is drawn at build time, to prove the route works. The rest
// are drawn the first time each is requested and cached from then on, which
// keeps deploys fast: drawing every card for every language took minutes.
export function generateStaticParams() {
  return [{ lang: "en", slug: TOOLS[0].slug }];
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
