import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/icons";
import { KindGlyph, TONE } from "@/components/site/KindGlyph";
import { Breadcrumb, Decor, H1, Heading } from "@/components/site/parts";
import { fill, getDict, href } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import {
  GROUPS,
  KIND_ORDER,
  KINDS,
  TOOLS,
  toolsOfGroup,
  toolsOfKind,
} from "@/lib/tools";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/tools">): Promise<Metadata> {
  const { lang } = await params;
  const copy = getDict(lang).pages.tools;
  return pageMeta(lang, "/tools", copy.title, copy.description);
}

export default async function ToolsIndex({
  params,
}: PageProps<"/[lang]/tools">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const { ui, extra } = dict;
  const copy = dict.pages.tools;

  return (
    <div className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: copy.title,
          description: copy.description,
          url: abs(lang, "/tools"),
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: TOOLS.length,
            itemListElement: TOOLS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: dict.tools[t.slug].name,
              url: abs(lang, `/${t.slug}`),
            })),
          },
        }}
      />
      <Breadcrumb
        items={[
          { label: ui.nav.home, href: href(lang) },
          { label: ui.nav.tools },
        ]}
      />
      <Decor className="float-right -mt-2 mr-6 hidden lg:flex" files={["a.csv", "a.xlsx", "a.json"]} />
      <div className="mt-7 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Heading as="h1" parts={copy.h1} className={H1} />
        <p className="text-lg leading-8 text-ink-soft lg:pb-2">
          {fill(copy.lede, { n: TOOLS.length })}
        </p>
      </div>

      <nav
        aria-label={extra.toolsPage.jump}
        className="sticky top-[4.75rem] z-20 mt-10"
      >
        <ul className="flex w-max max-w-full gap-1.5 overflow-x-auto rounded-2xl border border-line bg-paper/90 p-1.5 text-sm font-medium shadow-soft backdrop-blur">
          {GROUPS.map((group) => (
            <li key={group}>
              <a
                href={`#${group}`}
                className="block whitespace-nowrap rounded-xl px-3.5 py-2 text-ink-soft hover:bg-sand hover:text-ink"
              >
                {ui.groups[group]}
                <span className="ml-2 font-mono text-xs text-mute">
                  {toolsOfGroup(group).length}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((group) => (
        <section key={group} id={group} className="mt-16 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 className="display text-[clamp(1.9rem,4vw,2.75rem)]">
              {ui.groups[group]}
            </h2>
            <p className="hidden max-w-md text-right text-sm leading-6 text-ink-soft sm:block">
              {extra.bento[group][1]}
            </p>
          </div>
          <div className="divide-y divide-line">
            {KIND_ORDER.filter((k) => KINDS[k].group === group).map((kind) => (
              <div
                key={kind}
                className="reveal grid gap-5 py-8 lg:grid-cols-[18rem_1fr] lg:gap-10"
              >
                <div className="flex gap-4 lg:flex-col">
                  <span
                    className={`flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl ${TONE[KINDS[kind].tone]}`}
                  >
                    <KindGlyph kind={kind} className="h-10 text-ink" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.6rem] leading-tight tracking-[-0.035em]">
                      {ui.kinds[kind].label}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">
                      {ui.kinds[kind].blurb}
                    </p>
                  </div>
                </div>
                <ul className="grid content-start gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                  {toolsOfKind(kind).map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={href(lang, `/${t.slug}`)}
                        className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3.5 transition-colors hover:border-ink"
                      >
                        <span className="min-w-0">
                          <span className="block font-semibold">
                            {dict.tools[t.slug].name}
                          </span>
                          <span className="line-clamp-1 text-sm text-mute">
                            {dict.tools[t.slug].title}
                          </span>
                        </span>
                        <ArrowRight className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
