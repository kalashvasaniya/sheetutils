import { GUIDES } from "@/lib/guides";
import { getDict } from "@/lib/i18n";
import { blockMarkdown as block } from "@/lib/markdown";
import { site } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

// The full text of every tool page and guide in one Markdown document.
export function GET() {
  const { tools, guides, pages } = getDict("en");
  const out: string[] = [`# ${site.name}`, "", `> ${pages.home.description}`, ""];

  for (const [q, a] of pages.home.faqs) out.push(`**${q}** ${a}`, "");

  out.push("# Tools", "");
  for (const t of TOOLS) {
    const c = tools[t.slug];
    out.push(`## ${c.name}`, "", `URL: ${site.url}/${t.slug}`, "", c.description, "", c.lede, "");
    c.steps.forEach(([title, text], i) => out.push(`${i + 1}. ${title}: ${text}`));
    out.push("");
    for (const [title, text] of c.points) out.push(`- ${title}: ${text}`);
    out.push("");
    for (const [q, a] of c.faqs.slice(0, -2)) out.push(`**${q}** ${a}`, "");
  }

  out.push("# Guides", "");
  for (const g of GUIDES) {
    const c = guides[g.slug];
    out.push(`## ${c.title}`, "", `URL: ${site.url}/guides/${g.slug}`, "", c.answer, "");
    for (const b of c.blocks) out.push(block(b), "");
    for (const [q, a] of c.faqs) out.push(`**${q}** ${a}`, "");
  }

  return new Response(out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
