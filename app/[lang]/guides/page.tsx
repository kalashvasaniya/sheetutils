import type { Metadata } from "next";
import Link from "next/link";
import { readingTime } from "@/components/site/Article";
import { JsonLd } from "@/components/site/Faq";
import { Figure } from "@/components/site/Figures";
import { ArrowRight } from "@/components/site/icons";
import { Breadcrumb, Decor, H1, Heading } from "@/components/site/parts";
import { GUIDE_FIGURE, GUIDES } from "@/lib/guides";
import { fill, getDict, href } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/guides">): Promise<Metadata> {
  const { lang } = await params;
  const copy = getDict(lang).pages.guides;
  return pageMeta(lang, "/guides", copy.title, copy.description);
}

const TONES = ["bg-mist", "bg-clay/50", "bg-sage", "bg-butter/60", "bg-sand", "bg-mist", "bg-butter/60"];

export default async function GuidesIndex({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const copy = dict.pages.guides;
  const g = dict.extra.guide;
  const [lead, ...rest] = GUIDES;
  const minutes = (slug: (typeof GUIDES)[number]["slug"]) => {
    const c = dict.guides[slug];
    return fill(g.minRead, { n: readingTime([c.answer, ...(c.takeaways ?? [])], c.blocks) });
  };
  const leadCopy = dict.guides[lead.slug];

  return (
    <div className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: copy.title,
          description: copy.description,
          url: abs(lang, "/guides"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: GUIDES.map((x, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: dict.guides[x.slug].title,
              url: abs(lang, `/guides/${x.slug}`),
            })),
          },
        }}
      />
      <Breadcrumb items={[{ label: dict.ui.nav.home, href: href(lang) }, { label: dict.ui.nav.guides }]} />
      <Decor className="float-right -mt-2 mr-6 hidden lg:flex" files={["a.md", "a.csv", "a.xlsx"]} />
      <Heading as="h1" parts={copy.h1} className={`mt-7 max-w-4xl ${H1}`} />
      <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{copy.lede}</p>

      {/* The first guide, large, with its illustration */}
      <Link
        href={href(lang, `/guides/${lead.slug}`)}
        className="reveal group relative mt-12 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-butter/60 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:grid-cols-[1fr_1.1fr]"
      >
        <span className="cells absolute inset-0" aria-hidden />
        <span className="relative block">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            {g.label} · {minutes(lead.slug)}
          </span>
          <span className="mt-4 block font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.05] tracking-[-0.04em]">
            {leadCopy.title}
          </span>
          <span className="mt-4 block max-w-xl leading-7 text-ink-soft">{leadCopy.answer}</span>
          <span className="mt-7 flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-1">
              <ArrowRight width={15} height={15} />
            </span>
            {copy.read}
          </span>
        </span>
        <span className="pointer-events-none relative block">
          <Figure id={GUIDE_FIGURE[lead.slug]} dict={dict} bare />
        </span>
      </Link>

      <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((x, i) => {
          const c = dict.guides[x.slug];
          return (
            <li key={x.slug} className="reveal">
              <Link
                href={href(lang, `/guides/${x.slug}`)}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper transition-transform duration-300 hover:-translate-y-1"
              >
                <span className={`pointer-events-none relative block h-56 overflow-hidden ${TONES[i % TONES.length]}`}>
                  <span className="cells absolute inset-0" aria-hidden />
                  <span className="absolute inset-x-6 top-6 block origin-top scale-[0.9] transition-transform duration-500 group-hover:scale-[0.94]">
                    <Figure id={GUIDE_FIGURE[x.slug]} dict={dict} bare />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[0.7rem] uppercase tracking-widest text-mute">
                    {String(i + 2).padStart(2, "0")} · {minutes(x.slug)}
                  </span>
                  <span className="mt-3 block font-display text-[1.45rem] leading-tight tracking-[-0.035em]">{c.title}</span>
                  <span className="mt-2 line-clamp-3 text-sm leading-6 text-ink-soft">{c.description}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold">
                    {copy.read}
                    <ArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
