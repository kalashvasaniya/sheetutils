import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Faq, faqSchema, JsonLd } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/icons";
import { Breadcrumb, Decor, H1, H2, Heading, Steps, ToolCard } from "@/components/site/parts";
import { ToolRunner } from "@/components/tools/ToolRunner";
import { GUIDES } from "@/lib/guides";
import { fill, getDict, href, LOCALE_META, LOCALES } from "@/lib/i18n";
import { abs, pageMeta, plain } from "@/lib/seo";
import { FORMAT_LABEL } from "@/lib/sheet";
import { site } from "@/lib/site";
import { getTool, relatedTools, TOOLS, type Tool } from "@/lib/tools";

// Every valid URL for this route is prerendered at build time and unknown ones
// are answered with a 404 by proxy.ts, so there is no slow path to guard with
// a loading state.
export const instant = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TOOLS.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  const copy = getDict(lang).tools[tool.slug];
  return pageMeta(lang, `/${tool.slug}`, copy.title, copy.description);
}

const TABLES = "CSV, TSV, Excel (.xlsx, .xls, .ods)";
const STREAMED = new Set(["split-csv", "csv-viewer", "csv-row-counter"]);

function formats(tool: Tool): { input: string; output: string | null } {
  if (tool.kind === "convert") {
    return {
      input: FORMAT_LABEL[tool.from],
      output: FORMAT_LABEL[tool.to ?? "csv"],
    };
  }
  if (tool.kind === "view" || tool.kind === "count")
    return { input: `${TABLES}, JSON`, output: null };
  return {
    input: TABLES,
    output: tool.kind === "compare" ? "CSV" : "CSV, Excel (.xlsx)",
  };
}

export default async function ToolPage({
  params,
}: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const dict = getDict(lang);
  const { ui } = dict;
  const copy = dict.tools[tool.slug];
  const page = ui.toolPage;
  const url = abs(lang, `/${tool.slug}`);
  const io = formats(tool);

  // Sibling pages: the same tool for another format, or other targets for the same source.
  const variants = TOOLS.filter(
    (t) =>
      t.kind === tool.kind &&
      (tool.kind !== "convert" || t.from === tool.from || t.slug === tool.slug),
  );
  const direct = GUIDES.filter((g) => g.tools.includes(tool.slug));
  const relatedGuides = [
    ...direct,
    ...GUIDES.filter((g) => !direct.includes(g)),
  ].slice(0, 3);

  const headline = plain(copy.h1);
  const how = fill(page.how, {
    title:
      page.howLowercase === "yes"
        ? headline.replace(/^./, (c) => c.toLowerCase())
        : headline,
  });
  const updated = new Intl.DateTimeFormat(LOCALE_META[lang]?.html, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(site.updated));

  const facts: [string, string][] = [
    [page.facts.input, io.input],
    ...(io.output
      ? ([[page.facts.output, io.output]] as [string, string][])
      : []),
    [page.facts.price, page.facts.priceValue],
    [page.facts.privacy, page.facts.privacyValue],
    [
      page.facts.limit,
      STREAMED.has(tool.slug)
        ? page.facts.limitStreamed
        : page.facts.limitMemory,
    ],
    [page.facts.updated, updated],
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: `${copy.name} - ${site.name}`,
        url,
        description: copy.description,
        inLanguage: LOCALE_META[lang]?.html,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements:
          "Requires a modern web browser with JavaScript enabled.",
        isAccessibleForFree: true,
        license: "https://opensource.org/licenses/MIT",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: copy.points.map(([title]) => title),
        dateModified: site.updated,
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "HowTo",
        name: how,
        inLanguage: LOCALE_META[lang]?.html,
        totalTime: "PT1M",
        tool: { "@type": "HowToTool", name: site.name },
        step: copy.steps.map(([name, text], i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name,
          text,
          url: `${url}#how`,
        })),
      },
      faqSchema(copy.faqs),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.name,
            item: abs(lang),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: ui.nav.tools,
            item: abs(lang, "/tools"),
          },
          { "@type": "ListItem", position: 3, name: copy.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />

      <div className="wrap pt-6 sm:pt-10">
        <Breadcrumb
          items={[
            { label: ui.nav.home, href: href(lang) },
            { label: ui.nav.tools, href: href(lang, "/tools") },
            { label: copy.name },
          ]}
        />
        <div className="mt-7 grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <Heading as="h1" parts={copy.h1} className={H1} />
          <p className="text-lg leading-8 text-ink-soft lg:pb-1.5">
            {copy.lede}
          </p>
        </div>

        {/* One bar above the tool: sibling versions on the left, the promises on the right. */}
        <div className={variants.length > 1 ? "mt-9 border-t border-line pt-4" : "mt-6"}>
          {variants.length > 1 && (
            <nav
              aria-label={dict.extra.toolPage.variants}
              className="-mx-5 max-w-[100vw] overflow-x-auto px-5 sm:mx-0 sm:max-w-full sm:px-0"
            >
              <ul className="flex w-max gap-1 text-sm font-medium">
                {variants.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={href(lang, `/${t.slug}`)}
                      aria-current={t.slug === tool.slug ? "page" : undefined}
                      className={`block whitespace-nowrap rounded-full px-3.5 py-2 transition-colors ${
                        t.slug === tool.slug
                          ? "bg-ink text-paper"
                          : "text-ink-soft hover:bg-sand hover:text-ink"
                      }`}
                    >
                      {dict.tools[t.slug].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-4">
          <ToolRunner tool={tool} name={copy.name} ui={ui} />
        </div>
      </div>

      <section id="how" className="wrap mt-24 scroll-mt-24">
        <Heading parts={[how, page.howAccent]} className={H2} />
        <Steps items={copy.steps} label={(n) => fill(page.step, { n })} />
      </section>

      <section className="wrap mt-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-sage/80 p-6 sm:p-12">
          <div className="cells absolute inset-0" aria-hidden />
          <Decor className="absolute -top-5 right-10 hidden lg:flex" files={["a.csv", "a.xlsx"]} />
          <div className="relative">
          <Heading
            parts={[page.why, page.whyAccent]}
            className={`max-w-3xl ${H2}`}
            accent="text-olive"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {copy.points.map(([title, text]) => (
              <div key={title} className="reveal rounded-2xl bg-paper p-6 shadow-soft">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
          <dl className="mt-4 grid gap-x-8 gap-y-4 rounded-2xl bg-paper/70 p-6 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt className="eyebrow">{term}</dt>
                <dd className="mt-1 text-[0.95rem] leading-6">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        </div>
      </section>

      <section className="wrap mt-24 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Heading parts={[page.faq, page.faqAccent]} className="text-[clamp(2.25rem,5vw,4rem)]" />
          <Decor className="mt-10 hidden lg:flex" files={["a.csv", "a.md", "a.xlsx"]} />
        </div>
        <Faq items={copy.faqs} />
      </section>

      <section className="wrap mt-24">
        <Heading parts={dict.extra.toolPage.guides} className={H2} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {relatedGuides.map((g, i) => (
            <li key={g.slug}>
              <Link
                href={href(lang, `/guides/${g.slug}`)}
                className={`group flex h-full flex-col rounded-3xl p-6 reveal transition-transform duration-300 hover:-translate-y-1 ${
                  ["bg-butter/60", "bg-mist", "bg-sand"][i]
                }`}
              >
                <span className="font-display text-[1.35rem] leading-tight tracking-[-0.03em]">
                  {dict.guides[g.slug].title}
                </span>
                <span className="mt-3 line-clamp-3 text-sm leading-6 text-ink-soft">
                  {dict.guides[g.slug].description}
                </span>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold">
                  {dict.pages.guides.read}
                  <ArrowRight
                    width={16}
                    height={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-24">
        <Heading parts={[page.more, page.moreAccent]} className={H2} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedTools(tool).map((t) => (
            <li key={t.slug}>
              <ToolCard tool={t} locale={lang} dict={dict} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
