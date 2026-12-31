import { GUIDES } from "@/lib/guides";
import { getDict } from "@/lib/i18n";
import { site } from "@/lib/site";
import { GROUPS, toolsOfGroup } from "@/lib/tools";

// A plain-text map of the site for AI assistants and answer engines.
export function GET() {
  const { ui, tools, guides, pages } = getDict("en");
  const body = [
    `# ${site.name}`,
    "",
    `> ${pages.home.description}`,
    "",
    "All tools are free to use and the site is open source (MIT). Files are processed locally in the visitor's browser with JavaScript and are never uploaded to a server. No account is required. A longer version with every FAQ is at /llms-full.txt. Every page is also available as Markdown: add .md to its URL (for example /csv-to-excel.md, or /index.md for the home page), or request it with Accept: text/markdown.",
    "",
    ...GROUPS.flatMap((group) => [
      `## ${ui.groups[group]}`,
      "",
      ...toolsOfGroup(group).map((t) => `- [${tools[t.slug].name}](${site.url}/${t.slug}): ${tools[t.slug].description}`),
      "",
    ]),
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${guides[g.slug].title}](${site.url}/guides/${g.slug}): ${guides[g.slug].description}`),
    "",
    "## About",
    "",
    `- [About](${site.url}/about): ${pages.about.description}`,
    `- [Privacy](${site.url}/privacy): ${pages.privacy.description}`,
    `- [Contact](${site.url}/contact): ${pages.contact.description}`,
    `- [Source code](${site.github}): The site is open source under the MIT licence.`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
