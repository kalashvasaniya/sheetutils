// Markdown versions of every page, for AI agents and answer engines.
//
// A request with `Accept: text/markdown`, or for a page's `.md` twin
// (/sort-csv.md, /index.md), gets this instead of HTML. It is built from the
// same copy as the page, so the two cannot drift apart.

import { GUIDES, getGuide } from "./guides.ts";
import { fill, getDict, href, LOCALE_META, LOCALES, type Block, type Dict, type Pair } from "./i18n/index.ts";
import { site } from "./site.ts";
import { GROUPS, getTool, relatedTools, TOOLS, toolsOfGroup } from "./tools.ts";

const abs = (locale: string, page = "/") => {
  const path = href(locale, page);
  return site.url + (path === "/" ? "" : path);
};
const plain = (h1: readonly string[]) => `${h1[0]} ${h1[1]}`;

export function blockMarkdown(b: Block): string {
  if ("h2" in b) return `## ${b.h2}`;
  if ("h3" in b) return `### ${b.h3}`;
  if ("p" in b) return b.p;
  if ("tip" in b) return `> ${b.tip}`;
  if ("figure" in b) return `_${b.caption}_`;
  if ("ul" in b) return b.ul.map((x) => `- ${x}`).join("\n");
  if ("ol" in b) return b.ol.map((x, i) => `${i + 1}. ${x}`).join("\n");
  if ("code" in b) return "```\n" + b.code + "\n```";
  const line = (r: string[]) => `| ${r.map((c) => c.replace(/\|/g, "\\|")).join(" | ")} |`;
  return [line(b.table.head), line(b.table.head.map(() => "---")), ...b.table.rows.map(line)].join("\n");
}

const faq = (dict: Dict, items: Pair[]) => [
  `## ${dict.ui.toolPage.faq} ${dict.ui.toolPage.faqAccent}`,
  "",
  ...items.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
];

function footer(locale: string, dict: Dict, page: string): string[] {
  const others = LOCALES.filter((l) => l !== locale).map((l) => `[${LOCALE_META[l].name}](${abs(l, page)})`);
  return [
    "---",
    "",
    `${site.name}: ${dict.ui.footer.blurb}`,
    "",
    `[${dict.ui.nav.allTools}](${abs(locale, "/tools")}) · [${dict.ui.nav.guides}](${abs(locale, "/guides")}) · [${dict.ui.nav.about}](${abs(locale, "/about")}) · [${dict.ui.nav.privacy}](${abs(locale, "/privacy")}) · [${dict.ui.nav.contact}](${abs(locale, "/contact")})`,
    ...(others.length ? ["", others.join(" · ")] : []),
    "",
    `[${dict.ui.footer.source}](${site.github})`,
    "",
  ];
}

function toolList(locale: string, dict: Dict): string[] {
  return GROUPS.flatMap((group) => [
    `### ${dict.ui.groups[group]}`,
    "",
    ...toolsOfGroup(group).map((t) => `- [${dict.tools[t.slug].name}](${abs(locale, `/${t.slug}`)}): ${dict.tools[t.slug].description}`),
    "",
  ]);
}

/** The Markdown for a page, or null when the path is not a page. `page` is "/" or "/slug". */
export function pageMarkdown(locale: string, page: string): string | null {
  const dict = getDict(locale);
  const { ui, pages, tools, guides } = dict;
  const out: string[] = [];
  const done = () => [...out, ...footer(locale, dict, page)].join("\n");

  if (page === "/") {
    const home = pages.home;
    out.push(`# ${site.name}: ${plain(home.h1)}`, "", home.description, "", `${home.sub} ${home.subStrong}`, "");
    out.push(`## ${ui.nav.allTools}`, "", ...toolList(locale, dict));
    out.push(`## ${plain(dict.extra.how.title)}`, "", ...home.steps.map(([t, b], i) => `${i + 1}. **${t}** ${b}`), "");
    out.push(`## ${plain(home.privacy.title)}`, "", home.privacy.body, "", ...home.privacy.points.map((p) => `- ${p}`), "");
    out.push(`## ${ui.nav.guides}`, "", ...GUIDES.map((g) => `- [${guides[g.slug].title}](${abs(locale, `/guides/${g.slug}`)}): ${guides[g.slug].description}`), "");
    out.push(...faq(dict, home.faqs as Pair[]));
    return done();
  }

  if (page === "/tools") {
    out.push(`# ${plain(pages.tools.h1)}`, "", fill(pages.tools.lede, { n: TOOLS.length }), "", ...toolList(locale, dict));
    return done();
  }

  if (page === "/guides") {
    out.push(`# ${plain(pages.guides.h1)}`, "", pages.guides.lede, "");
    out.push(...GUIDES.map((g) => `- [${guides[g.slug].title}](${abs(locale, `/guides/${g.slug}`)}): ${guides[g.slug].description}`), "");
    return done();
  }

  if (page === "/about" || page === "/privacy" || page === "/contact") {
    const copy = page === "/about" ? pages.about : page === "/privacy" ? pages.privacy : pages.contact;
    out.push(`# ${plain(copy.h1)}`, "", copy.description, "");
    for (const [title, body] of copy.sections) out.push(`## ${title}`, "", fill(body, { email: site.email }), "");
    if (page === "/about") out.push(`[${pages.about.sourceCta}](${site.github})`, "");
    return done();
  }

  if (page.startsWith("/guides/")) {
    const def = getGuide(page.slice("/guides/".length));
    if (!def) return null;
    const copy = guides[def.slug];
    out.push(`# ${plain(copy.h1)}`, "", copy.answer, "");
    if (copy.takeaways) out.push(`**${dict.extra.guide.inShort}**`, "", ...copy.takeaways.map((t) => `- ${t}`), "");
    for (const b of copy.blocks) out.push(blockMarkdown(b), "");
    out.push(...faq(dict, copy.faqs));
    out.push(`## ${pages.guides.related}`, "", ...def.tools.map((slug) => `- [${tools[slug].name}](${abs(locale, `/${slug}`)}): ${tools[slug].description}`), "");
    return done();
  }

  const tool = getTool(page.slice(1));
  if (!tool) return null;
  const copy = tools[tool.slug];
  const facts = ui.toolPage.facts;
  out.push(`# ${plain(copy.h1)}`, "", copy.lede, "", `${abs(locale, page)}`, "");
  out.push(`## ${fill(ui.toolPage.how, { title: plain(copy.h1).replace(/[.:]$/, "") })}`, "", ...copy.steps.map(([t, b], i) => `${i + 1}. **${t}** ${b}`), "");
  out.push(`## ${ui.toolPage.why} ${ui.toolPage.whyAccent}`, "", ...copy.points.map(([t, b]) => `- **${t}** ${b}`), "");
  out.push(`## ${facts.title}`, "", `- ${facts.price}: ${facts.priceValue}`, `- ${facts.privacy}: ${facts.privacyValue}`, "");
  out.push(...faq(dict, copy.faqs));
  out.push(`## ${ui.toolPage.more} ${ui.toolPage.moreAccent}`, "", ...relatedTools(tool).map((t) => `- [${tools[t.slug].name}](${abs(locale, `/${t.slug}`)})`), "");
  return done();
}

/** A helpful body for a 404, so an agent knows where to look instead. */
export function notFoundMarkdown(locale: string): string {
  const dict = getDict(locale);
  const copy = dict.pages.notFound;
  return [
    `# ${copy.title}`,
    "",
    `${plain(copy.h1)} ${copy.text}`,
    "",
    `- [${dict.ui.nav.allTools}](${abs(locale, "/tools")})`,
    `- [${dict.ui.nav.guides}](${abs(locale, "/guides")})`,
    `- [Sitemap](${site.url}/sitemap.xml)`,
    `- [llms.txt](${site.url}/llms.txt)`,
    "",
  ].join("\n");
}
