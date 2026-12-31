import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks, outline, readingTime } from "@/components/site/Article";
import { Faq, faqSchema, JsonLd } from "@/components/site/Faq";
import { Figure } from "@/components/site/Figures";
import { ArrowRight } from "@/components/site/icons";
import { Breadcrumb, H2, Heading, ToolCard } from "@/components/site/parts";
import { Toc } from "@/components/site/Toc";
import { getGuide, GUIDE_FIGURE, GUIDES } from "@/lib/guides";
import { fill, getDict, href, LOCALE_META, LOCALES } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { getTool } from "@/lib/tools";

// Every valid URL for this route is prerendered at build time and unknown ones
// are answered with a 404 by proxy.ts, so there is no slow path to guard with
// a loading state.
export const instant = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => GUIDES.map((g) => ({ lang, guide: g.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guides/[guide]">): Promise<Metadata> {
  const { lang, guide } = await params;
  const def = getGuide(guide);
  if (!def) return {};
  const copy = getDict(lang).guides[def.slug];
  const meta = pageMeta(lang, `/guides/${def.slug}`, copy.title, copy.description);
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", modifiedTime: site.updated } };
}

const Tick = () => (
  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-olive text-paper">
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="m2.5 6.5 2.5 2.5 4.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default async function GuidePage({ params }: PageProps<"/[lang]/guides/[guide]">) {
  const { lang, guide } = await params;
  const def = getGuide(guide);
  if (!def) notFound();
  const dict = getDict(lang);
  const copy = dict.guides[def.slug];
  const labels = dict.pages.guides;
  const g = dict.extra.guide;
  const url = abs(lang, `/guides/${def.slug}`);
  const updated = new Intl.DateTimeFormat(LOCALE_META[lang]?.html, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(site.updated),
  );
  const toc = outline(copy.blocks);
  const minutes = readingTime([copy.answer, ...(copy.takeaways ?? [])], copy.blocks);
  const index = GUIDES.findIndex((x) => x.slug === def.slug);
  const next = GUIDES[(index + 1) % GUIDES.length];
  const others = GUIDES.filter((x) => x.slug !== def.slug && x.slug !== next.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: copy.title,
              description: copy.description,
              inLanguage: LOCALE_META[lang]?.html,
              mainEntityOfPage: url,
              datePublished: site.published,
              dateModified: site.updated,
              timeRequired: `PT${minutes}M`,
              author: { "@type": "Organization", name: site.name, url: site.url },
              publisher: { "@id": `${site.url}/#org` },
              image: `${url}/opengraph-image`,
            },
            faqSchema(copy.faqs),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: site.name, item: abs(lang) },
                { "@type": "ListItem", position: 2, name: dict.ui.nav.guides, item: abs(lang, "/guides") },
                { "@type": "ListItem", position: 3, name: copy.title, item: url },
              ],
            },
          ],
        }}
      />

      <div className="wrap pt-6 sm:pt-10">
        <Breadcrumb
          items={[
            { label: dict.ui.nav.home, href: href(lang) },
            { label: dict.ui.nav.guides, href: href(lang, "/guides") },
            { label: copy.title },
          ]}
        />

        {/* Header: the question on the left, its picture on the right */}
        <header className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mute">
              <span className="rounded-full bg-ink px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-paper">
                {g.label}
              </span>
              <span>{fill(g.minRead, { n: minutes })}</span>
              <span aria-hidden>·</span>
              <time dateTime={site.updated}>{fill(labels.updated, { date: updated })}</time>
            </p>
            <Heading as="h1" parts={copy.h1} className="mt-5 text-[clamp(2.2rem,4.8vw,3.75rem)]" />
            <p className="mt-5 text-sm text-mute">{fill(labels.by, { name: site.name })}</p>
          </div>
          <div className="pop-in min-w-0">
            <Figure id={GUIDE_FIGURE[def.slug]} dict={dict} />
          </div>
        </header>

        {/* Body: the article, with the outline following along on the right */}
        <div className="mt-12 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_15rem] xl:gap-x-20">
          <article id="article" className="min-w-0 max-w-3xl">
            <div className="rounded-3xl bg-butter/60 p-6 sm:p-8">
              <p className="text-[1.15rem] font-medium leading-8 text-ink">{copy.answer}</p>
              {copy.takeaways && (
                <div className="mt-6 border-t border-ink/10 pt-5">
                  <p className="eyebrow !text-ink-soft">{g.inShort}</p>
                  <ul className="mt-3 space-y-2.5 text-[0.98rem] leading-7 text-ink">
                    {copy.takeaways.map((t) => (
                      <li key={t} className="flex gap-3">
                        <Tick />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* On small screens the outline is a collapsible list above the article. */}
            <details className="mt-6 rounded-2xl border border-line bg-paper/70 lg:hidden">
              <summary className="flex items-center justify-between px-5 py-4 text-sm font-semibold">
                {g.onThisPage}
                <span className="font-mono text-xs text-mute">{toc.filter((t) => t.level === 2).length}</span>
              </summary>
              <ol className="border-t border-line px-5 py-3 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className={`block py-1.5 text-ink-soft ${t.level === 3 ? "pl-4 text-[0.82rem]" : ""}`}>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <div className="mt-10">
              <Blocks blocks={copy.blocks} dict={dict} tipLabel={g.tip} />
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <Toc items={toc} title={g.onThisPage} />
              <div className="mt-8 border-t border-line pt-6">
                <p className="eyebrow">{labels.related}</p>
                <ul className="mt-3 space-y-1">
                  {def.tools.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={href(lang, `/${slug}`)}
                        className="group flex items-center justify-between gap-3 py-1.5 text-[0.875rem] font-medium text-ink-soft transition-colors hover:text-ink"
                      >
                        {dict.tools[slug].name}
                        <ArrowRight width={14} height={14} className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="wrap mt-24">
        <h2 className={`display ${H2}`}>{labels.related}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {def.tools.map((slug) => (
            <li key={slug} className="reveal">
              <ToolCard tool={getTool(slug)!} locale={lang} dict={dict} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-24 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Heading parts={[dict.ui.toolPage.faq, dict.ui.toolPage.faqAccent]} className="text-[clamp(2.25rem,5vw,4rem)]" />
        </div>
        <Faq items={copy.faqs} />
      </section>

      <section className="wrap mt-24">
        <Heading parts={labels.more} className={H2} />
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Link
            href={href(lang, `/guides/${next.slug}`)}
            className="reveal group relative flex flex-col overflow-hidden rounded-3xl bg-sage p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9"
          >
            <span className="cells absolute inset-0" aria-hidden />
            <span className="relative font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-tight tracking-[-0.035em]">
              {dict.guides[next.slug].title}
            </span>
            <span className="relative mt-3 max-w-xl leading-7 text-ink-soft">{dict.guides[next.slug].description}</span>
            <span className="relative mt-auto flex items-center gap-2 pt-8 text-sm font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-1">
                <ArrowRight width={15} height={15} />
              </span>
              {labels.read}
            </span>
          </Link>
          <ul className="grid gap-3">
            {others.map((x) => (
              <li key={x.slug} className="reveal">
                <Link
                  href={href(lang, `/guides/${x.slug}`)}
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-paper p-5 font-semibold transition-colors hover:border-ink"
                >
                  {dict.guides[x.slug].title}
                  <ArrowRight className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
