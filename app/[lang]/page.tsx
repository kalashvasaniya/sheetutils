import type { Metadata } from "next";
import Link from "next/link";
import { Faq, faqSchema, JsonLd } from "@/components/site/Faq";
import { HeroArt } from "@/components/site/HeroArt";
import { ArrowRight, Lock } from "@/components/site/icons";
import { KindGlyph, TONE } from "@/components/site/KindGlyph";
import { GroupMock } from "@/components/site/Mocks";
import { Decor, H2, Heading, Steps } from "@/components/site/parts";
import { Launcher } from "@/components/tools/Launcher";
import { FormatTile } from "@/components/tools/ui";
import { Window } from "@/components/tools/ToolRunner";
import { GUIDES } from "@/lib/guides";
import {
  fill,
  getDict,
  href,
  LOCALE_META,
  LOCALES,
  type Pair,
} from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  GROUPS,
  KIND_ORDER,
  KINDS,
  TOOLS,
  toolsOfGroup,
  type Group,
  type Slug,
} from "@/lib/tools";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const { home } = getDict(lang).pages;
  return pageMeta(lang, "/", home.metaTitle, home.description, true);
}

const FORMATS = ["CSV", "XLSX", "JSON", "SQL", "MD"];
const FORMAT_TONES = [
  "bg-butter",
  "bg-sage",
  "bg-clay/80",
  "bg-mist",
  "bg-[#cfd3ae]",
  "bg-sand",
];
const GUIDE_TONES = [
  "bg-butter/70",
  "bg-mist",
  "bg-clay/60",
  "bg-sage",
  "bg-sand",
  "bg-butter/40",
];
const kindsOf = (group: Group) =>
  KIND_ORDER.filter((k) => KINDS[k].group === group);

// The bento: one tile per group, wider tiles for the larger groups.
const BENTO: Record<Group, { span: string; tone: string }> = {
  combine: { span: "lg:col-span-2", tone: "bg-butter/70" },
  convert: { span: "lg:col-span-3", tone: "bg-mist" },
  clean: { span: "lg:col-span-3", tone: "bg-sage" },
  inspect: { span: "lg:col-span-2", tone: "bg-clay/60" },
};
// Loose file tiles that decorate each feature row's stage.
const STAGE_FILES: Record<Group, [string, string]> = {
  combine: ["a.csv", "a.xlsx"],
  clean: ["a.xlsx", "a.csv"],
  convert: ["a.json", "a.sql"],
  inspect: ["a.csv", "a.tsv"],
};
const BENTO_ORDER: Group[] = ["combine", "convert", "clean", "inspect"];
// File types fanned out on the convert tile, each linking to a converter for it.
const CONVERT_TILES: [string, Slug][] = [
  ["a.csv", "excel-to-csv"],
  ["a.xlsx", "csv-to-excel"],
  ["a.json", "csv-to-json"],
  ["a.sql", "csv-to-sql"],
  ["a.md", "csv-to-markdown"],
  ["a.html", "csv-to-html"],
  ["a.xml", "csv-to-xml"],
  ["a.tsv", "csv-to-tsv"],
];

// The tools named under each feature row.
const ROW_TOOLS: Record<Group, Slug[]> = {
  combine: [
    "merge-csv-files",
    "merge-excel-files",
    "split-csv",
    "join-csv-files",
  ],
  clean: [
    "remove-duplicates-csv",
    "clean-csv",
    "find-and-replace-csv",
    "sort-csv",
  ],
  convert: ["csv-to-json", "csv-to-sql", "csv-to-markdown", "excel-to-csv"],
  inspect: [
    "compare-csv-files",
    "compare-excel-files",
    "csv-viewer",
    "csv-row-counter",
  ],
};

const Tick = () => (
  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-olive text-paper">
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="m2.5 6.5 2.5 2.5 4.5-5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const { ui, tools, guides, extra } = dict;
  const home = dict.pages.home;
  const to = (page: string) => href(lang, page);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        sameAs: [site.github],
        email: site.email,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          url: abs(lang, "/contact"),
          availableLanguage: ["English", "Spanish", "Portuguese", "French", "German"],
        },
        description: home.description,
        knowsAbout: ["CSV files", "Excel spreadsheets", "CSV to Excel conversion", "merging CSV files", "removing duplicate rows", "comparing spreadsheets"],
      },
      {
        "@type": "WebSite",
        "@id": `${abs(lang)}#website`,
        name: site.name,
        url: abs(lang),
        description: home.description,
        publisher: { "@id": `${site.url}/#org` },
        inLanguage: LOCALE_META[lang]?.html,
      },
      {
        "@type": "ItemList",
        name: ui.nav.allTools,
        itemListElement: TOOLS.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: tools[t.slug].name,
          url: abs(lang, `/${t.slug}`),
        })),
      },
      faqSchema(home.faqs as Pair[]),
    ],
  };

  const stats: [string, string][] = [
    [String(TOOLS.length), extra.stats.tools],
    ["0", extra.stats.uploads],
    [String(LOCALES.length), extra.stats.languages],
    ["100%", extra.stats.local],
  ];

  // Three rows of tool links for the marquee, dealt out evenly.
  const lanes: (typeof TOOLS)[number][][] = [[], [], []];
  TOOLS.forEach((t, i) => lanes[i % 3].push(t));

  return (
    <>
      <JsonLd data={schema} />
      <HeroArt />

      {/* Headline */}
      <section className="wrap pt-10 sm:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1.65fr_1fr]">
          <h1 className="display text-[clamp(2.6rem,5.6vw,4.75rem)]">
            {home.h1[0]} <span className="block text-tan">{home.h1[1]}</span>
          </h1>
          <div className="lg:pb-3 lg:text-right">
            <p className="text-lg leading-8 text-ink-soft">
              {home.sub}{" "}
              <strong className="font-semibold text-ink">
                {home.subStrong}
              </strong>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 lg:justify-end">
              <ul
                aria-label={extra.hero.worksWith}
                className="flex shrink-0 items-center rounded-full border border-line bg-paper/80 py-1 pl-1 pr-2.5 shadow-soft"
              >
                {FORMATS.map((f, i) => (
                  <li
                    key={f}
                    className={`-mr-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-paper font-mono text-[0.56rem] font-semibold tracking-tight ${FORMAT_TONES[i]}`}
                  >
                    {f}
                  </li>
                ))}
                <li className="ml-3.5 text-sm text-mute">+</li>
              </ul>
              <Link
                href="#tools"
                className="btn btn-ink h-12 shrink-0 px-5 text-base"
              >
                {home.cta} <ArrowRight />
              </Link>
            </div>
            <p className="mt-3 text-sm text-mute">{home.promise}</p>
          </div>
        </div>
      </section>

      {/* The launcher: drop a file, or pick a job */}
      <section id="tools" className="wrap mt-10 scroll-mt-20 sm:mt-14">
        <Window
          title={<h2>{home.launcher}</h2>}
          badge={
            <span className="hidden min-[460px]:inline">{home.filesStay}</span>
          }
        >
          <Launcher
            title={home.dropTitle}
            hint={home.dropHint}
            choose={home.dropChoose}
            pick={extra.launcher.pick}
          />
        </Window>
      </section>

      {/* Bento: the four kinds of job */}
      <section className="wrap mt-24 sm:mt-32">
        <div className="text-center">
          <Heading
            parts={extra.bento.title}
            className={`mx-auto max-w-4xl ${H2}`}
          />
          <p className="mx-auto mt-5 max-w-xl leading-7 text-ink-soft">
            {extra.bento.sub}
          </p>
        </div>
        <ul className="mt-12 grid gap-3 lg:grid-cols-5">
          {BENTO_ORDER.map((group) => {
            const [title, line] = extra.bento[group];
            const count = toolsOfGroup(group).length;
            return (
              <li
                key={group}
                className={`reveal group/tile relative overflow-hidden rounded-3xl ${BENTO[group].span} ${BENTO[group].tone}`}
              >
                <div className="cells absolute inset-0" aria-hidden />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-3 -top-9 select-none font-display text-[11rem] leading-none tracking-[-0.06em] text-ink/[0.07] transition-transform duration-500 group-hover/tile:-translate-y-1 group-hover/tile:scale-105"
                >
                  {count}
                </span>
                <div className="relative flex h-full min-h-[21rem] flex-col p-6 sm:p-7">
                  <p className="eyebrow !text-ink-soft">
                    {ui.groups[group]} · {fill(extra.bento.count, { n: count })}
                  </p>

                  {group === "convert" ? (
                    <ul className="my-auto flex flex-wrap items-end gap-2 py-8">
                      {CONVERT_TILES.map(([file, slug], i) => (
                        <li
                          key={file}
                          className={`float ${i % 2 ? "translate-y-2 rotate-3" : "-rotate-3"}`}
                          style={{ animationDelay: `${i * 0.35}s` }}
                        >
                          <Link
                            href={to(`/${slug}`)}
                            aria-label={tools[slug].name}
                            title={tools[slug].name}
                            className="block transition-transform duration-300 hover:-translate-y-2 hover:rotate-0"
                          >
                            <FormatTile name={file} size="lg" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="my-auto flex flex-wrap gap-2.5 py-8">
                      {kindsOf(group).map((k, i) => (
                        <li
                          key={k}
                          className={i % 2 ? "rotate-2" : "-rotate-2"}
                        >
                          <Link
                            href={to(`/${KINDS[k].hub}`)}
                            className="flex w-[6.25rem] flex-col items-center gap-2 rounded-2xl bg-paper/90 p-2.5 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0"
                          >
                            <span
                              className={`flex h-12 w-full items-center justify-center rounded-xl ${TONE[KINDS[k].tone]}`}
                            >
                              <KindGlyph kind={k} className="h-7 text-ink" />
                            </span>
                            <span className="text-xs font-semibold leading-tight">
                              {ui.kinds[k].label}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={to(`/tools#${group}`)}
                    className="group flex items-end justify-between gap-4"
                  >
                    <span>
                      <span className="block font-display text-[1.7rem] leading-tight tracking-[-0.035em]">
                        {title}
                      </span>
                      <span className="mt-1.5 block max-w-md text-sm leading-6 text-ink-soft">
                        {line}
                      </span>
                    </span>
                    <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-1">
                      <ArrowRight width={16} height={16} />
                    </span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        <dl className="mt-10 grid grid-cols-2 gap-y-6 border-y border-line py-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {stats.map(([value, label]) => (
            <div
              key={label}
              className="flex flex-col-reverse px-2 text-center sm:px-6"
            >
              <dt className="mt-2 text-sm text-ink-soft">{label}</dt>
              <dd className="font-display text-[2.5rem] leading-none tracking-[-0.04em]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Privacy */}
      <section className="wrap mt-24 sm:mt-32">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-sage/80">
          <div className="cells absolute inset-0" aria-hidden />
          <div className="relative p-6 sm:p-12">
            <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <p className="flex w-max items-center gap-2 rounded-full bg-paper/80 px-3 py-1.5 text-xs font-semibold text-olive-deep shadow-soft">
                  <Lock width={13} height={13} /> {home.filesStay}
                </p>
                <Heading parts={home.privacy.title} className={`mt-5 ${H2}`} accent="text-olive" />
              </div>
              <p className="leading-7 text-ink-soft lg:pb-1.5">{home.privacy.body}</p>
            </div>

            {/* One card: the journey of the file on top, the three promises underneath. */}
            <div className="mt-10 overflow-hidden rounded-3xl bg-paper shadow-card">
              <div className="px-5 pb-8 pt-6 sm:px-10 sm:pt-8">
                <p className="eyebrow text-center">{home.privacy.diagram}</p>
                <div className="mx-auto mt-8 grid max-w-4xl grid-cols-[1fr_auto_1.15fr_auto_1fr] items-start text-center text-[0.8rem] sm:text-sm">
                {/* your file */}
                <div className="flex flex-col items-center">
                  <span className="flex h-24 items-center">
                    <span className="float">
                      <FormatTile name="a.csv" size="lg" />
                    </span>
                  </span>
                  <p className="mt-2 font-semibold">{home.privacy.yourFile}</p>
                  <p className="text-xs text-mute">{home.privacy.onDisk}</p>
                </div>
                {/* read one way, save back the other */}
                <div className="flex h-24 w-8 flex-col justify-center gap-2 sm:w-16" aria-hidden>
                  <span className="flow h-[3px] rounded-full" />
                  <span className="flow h-[3px] rounded-full" style={{ animationDirection: "reverse" }} />
                </div>
                {/* the browser tab does the work */}
                <div className="flex flex-col items-center rounded-2xl border border-olive/40 bg-leaf px-2 pb-3 sm:px-3">
                  <span className="flex h-24 items-center">
                    <span className="flex h-[4.5rem] w-24 flex-col overflow-hidden rounded-xl border border-olive/30 bg-white shadow-soft">
                      <span className="flex gap-1 border-b border-line px-2 py-1.5">
                        <i className="h-1.5 w-1.5 rounded-full bg-clay" />
                        <i className="h-1.5 w-1.5 rounded-full bg-butter" />
                        <i className="h-1.5 w-1.5 rounded-full bg-[#b9c296]" />
                      </span>
                      <KindGlyph kind="convert" className="m-auto h-8 text-olive-deep" />
                    </span>
                  </span>
                  <p className="font-semibold">{home.privacy.yourTab}</p>
                  <p className="text-xs text-mute">{home.privacy.doesWork}</p>
                </div>
                {/* the path that is never taken */}
                <div className="relative flex h-24 w-8 items-center sm:w-16" aria-hidden>
                  <span className="blocked h-[3px] w-full rounded-full" />
                  <span className="absolute left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-rose text-[#7a2b2f] ring-4 ring-paper">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="m3 3 6 6m0-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                {/* our servers */}
                <div className="flex flex-col items-center opacity-70">
                  <span className="flex h-24 items-center">
                    <span className="flex h-[4.5rem] w-16 flex-col justify-center gap-1.5 rounded-xl border border-dashed border-tan bg-sand/60 px-2.5">
                      {[0, 1, 2].map((i) => (
                        <i key={i} className="flex h-3 items-center gap-1 rounded-[3px] bg-ink/10 px-1">
                          <b className="h-1 w-1 rounded-full bg-ink/30" />
                          <b className="h-[2px] flex-1 rounded bg-ink/15" />
                        </i>
                      ))}
                    </span>
                  </span>
                  <p className="mt-2 font-semibold">{site.domain}</p>
                  <p className="text-xs text-mute line-through decoration-[#b5654a]/70">{home.privacy.yourFile}</p>
                </div>
              </div>
                <p className="mx-auto mt-8 flex w-max max-w-full items-center gap-2.5 rounded-full bg-sand/70 px-4 py-2 text-sm text-ink-soft">
                  <Lock width={14} height={14} className="shrink-0 text-olive" />
                  {home.privacy.servers}
                </p>
              </div>
              <ul className="grid divide-y divide-line border-t border-line bg-cream/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {home.privacy.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 px-5 py-5 text-[0.95rem] leading-6 sm:px-7">
                    <Tick />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Every tool, drifting past */}
      <section className="relative mt-24 sm:mt-32">
        <div className="wrap relative text-center">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-16 select-none font-display text-[clamp(9rem,26vw,19rem)] leading-none tracking-[-0.06em] text-ink/[0.05]"
          >
            {TOOLS.length}
          </span>
          <Heading parts={extra.marquee.title} className={`relative mx-auto max-w-3xl ${H2}`} />
          <p className="relative mx-auto mt-5 max-w-xl leading-7 text-ink-soft">
            {fill(home.everySub, { n: TOOLS.length })} {extra.marquee.sub}
          </p>
        </div>
        <div className="relative mt-12 space-y-4 py-2">
          {lanes.map((lane, i) => (
            <div key={i} className="marquee" style={{ ["--marquee-speed" as string]: `${80 + i * 14}s` }}>
              <div className="marquee-track py-1.5" style={{ animationDirection: i === 1 ? "reverse" : "normal" }}>
                {[0, 1].map((copy) => (
                  <ul key={copy} className="flex gap-3" aria-hidden={copy === 1 || undefined}>
                    {lane.map((t, j) => (
                      <li key={t.slug}>
                        <Link
                          href={to(`/${t.slug}`)}
                          tabIndex={copy === 1 ? -1 : undefined}
                          className={`group flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-paper py-2 pl-2 pr-5 text-[0.95rem] font-semibold shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-card ${
                            j % 2 ? "hover:rotate-1" : "hover:-rotate-1"
                          }`}
                        >
                          <span className={`flex h-10 w-14 items-center justify-center rounded-xl ${TONE[KINDS[t.kind].tone]}`}>
                            <KindGlyph kind={t.kind} className="h-6 text-ink transition-transform duration-300 group-hover:scale-110" />
                          </span>
                          {tools[t.slug].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link href={to("/tools")} className="btn btn-ink h-12 px-5 text-base">
            {ui.nav.allTools} <ArrowRight />
          </Link>
        </p>
      </section>

      {/* Feature rows: one per group, alternating sides, each mock-up on its own stage */}
      <div className="wrap mt-24 space-y-16 sm:mt-32 sm:space-y-24">
        {GROUPS.map((group, index) => {
          const row = extra.rows[group];
          const lead = kindsOf(group)[0];
          const flip = index % 2 === 1;
          return (
            <section key={group} className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                <p className="flex items-center gap-3">
                  <span className="font-display text-[2.75rem] leading-none tracking-[-0.05em] text-ink/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex h-9 w-12 items-center justify-center rounded-lg ${TONE[KINDS[lead].tone]}`}>
                    <KindGlyph kind={lead} className="h-5 text-ink" />
                  </span>
                  <span className="eyebrow">{row.eyebrow}</span>
                </p>
                <h2 className="display mt-5 text-[clamp(1.9rem,3.6vw,2.75rem)] !leading-[1.04]">{row.title}</h2>
                <p className="mt-4 max-w-md leading-7 text-ink-soft">{row.body}</p>
                <ul className="mt-7 grid max-w-md grid-cols-2 gap-x-8 border-t border-line">
                  {ROW_TOOLS[group].map((slug) => (
                    <li key={slug} className="border-b border-line">
                      <Link
                        href={to(`/${slug}`)}
                        className="group flex items-center justify-between gap-2 py-3 text-[0.95rem] font-medium transition-colors hover:text-olive"
                      >
                        <span className="truncate">{tools[slug].name}</span>
                        <ArrowRight
                          width={15}
                          height={15}
                          className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={to(`/${KINDS[lead].hub}`)} className="btn btn-ink mt-7">
                  {extra.rows.cta} <ArrowRight />
                </Link>
              </div>
              <div className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                <div className={`group/stage relative overflow-hidden rounded-[2rem] p-4 sm:p-8 ${BENTO[group].tone}`}>
                  <div className="cells absolute inset-0" aria-hidden />
                  <span
                    aria-hidden
                    className={`float absolute -top-3 ${flip ? "left-6 -rotate-12" : "right-6 rotate-12"} hidden sm:block`}
                  >
                    <FormatTile name={STAGE_FILES[group][0]} />
                  </span>
                  <span
                    aria-hidden
                    className={`float absolute -bottom-4 ${flip ? "right-10 rotate-6" : "left-10 -rotate-6"} hidden sm:block`}
                    style={{ animationDelay: "1.2s" }}
                  >
                    <FormatTile name={STAGE_FILES[group][1]} />
                  </span>
                  <div className="relative transition-transform duration-500 group-hover/stage:-translate-y-1">
                    <GroupMock group={group} dict={dict} />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* How it works */}
      <section className="wrap mt-24 sm:mt-32">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Heading parts={extra.how.title} className={H2} />
          <p className="max-w-lg leading-7 text-ink-soft lg:justify-self-end">{home.howSub}</p>
        </div>
        <Steps items={home.steps as Pair[]} label={(n) => fill(ui.toolPage.step, { n })} />
      </section>

      {/* Guides, as an uneven wall of cards */}
      <section className="wrap mt-24 sm:mt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading parts={home.guides} className={`max-w-3xl ${H2}`} />
          <Link href={to("/guides")} className="btn btn-line">
            {home.guidesAll} <ArrowRight />
          </Link>
        </div>
        <ul className="mt-10 gap-4 sm:columns-2 lg:columns-3">
          {GUIDES.slice(0, 6).map((g, i) => {
            const big = i % 3 === 0;
            return (
              <li key={g.slug} className="reveal mb-4 break-inside-avoid">
                <Link
                  href={to(`/guides/${g.slug}`)}
                  className={`group relative block overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                    i % 2 ? "hover:rotate-[0.6deg]" : "hover:-rotate-[0.6deg]"
                  } ${GUIDE_TONES[i]}`}
                >
                  <span className="cells absolute inset-0" aria-hidden />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-1 -top-6 select-none font-display text-[6.5rem] leading-none tracking-[-0.06em] text-ink/[0.07]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative block">
                    <span className={`block pr-10 font-display leading-tight tracking-[-0.03em] ${big ? "text-[1.8rem]" : "text-[1.4rem]"}`}>
                      {guides[g.slug].title}
                    </span>
                    <span className={`mt-3 block text-ink-soft ${big ? "leading-7" : "line-clamp-3 text-sm leading-6"}`}>
                      {big ? guides[g.slug].answer : guides[g.slug].description}
                    </span>
                    <span className="mt-5 flex items-center gap-2 text-sm font-semibold">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-1">
                        <ArrowRight width={14} height={14} />
                      </span>
                      {dict.pages.guides.read}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* FAQ */}
      <section className="wrap mt-24 grid gap-10 sm:mt-32 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Heading parts={[ui.toolPage.faq, ui.toolPage.faqAccent]} className="text-[clamp(2.25rem,5vw,4rem)]" />
          <Decor className="mt-10 hidden lg:flex" files={["a.csv", "a.md", "a.xlsx"]} />
        </div>
        <Faq items={home.faqs as Pair[]} />
      </section>

      {/* CTA */}
      <section className="wrap mt-24 sm:mt-32">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-clay/70 px-6 py-16 text-center sm:py-24">
          <div className="cells absolute inset-0" aria-hidden />
          <Decor className="absolute -bottom-5 left-8 hidden md:flex" files={["a.csv", "a.xlsx"]} />
          <Decor className="absolute -top-4 right-8 hidden md:flex" files={["a.json", "a.sql"]} />
          <div className="relative">
            <h2 className={`display mx-auto max-w-3xl ${H2}`}>{home.ctaTitle}</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="#tools" className="btn btn-ink h-12 px-5 text-base">
                {home.cta} <ArrowRight />
              </Link>
              <Link href={to("/tools")} className="btn btn-line h-12 px-5 text-base">
                {ui.nav.allTools}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
