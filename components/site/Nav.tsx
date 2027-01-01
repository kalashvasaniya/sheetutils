import Link from "next/link";
import { fill, href, LOCALE_META, LOCALES, type Dict } from "@/lib/i18n";
import { site } from "@/lib/site";
import {
  GROUPS,
  KIND_ORDER,
  KINDS,
  toolsOfGroup,
  type Group,
} from "@/lib/tools";
import { Flag } from "./Flag";
import { ArrowRight, GitHub, Logo } from "./icons";
import { KindGlyph, TONE } from "./KindGlyph";

const Chevron = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden
    className="opacity-60 transition-transform group-hover/menu:rotate-180"
  >
    <path
      d="m3 4.5 3 3 3-3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const link =
  "rounded-lg px-3 py-2 text-[0.925rem] text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink";
const COLUMNS: Record<Group, string> = {
  combine: "columns-1",
  clean: "columns-2",
  convert: "columns-3",
  inspect: "columns-1",
};
const kindsOf = (group: Group) =>
  KIND_ORDER.filter((k) => KINDS[k].group === group);

export function Nav({ locale, dict }: { locale: string; dict: Dict }) {
  const { ui, tools, extra } = dict;
  const to = (page: string) => href(locale, page);

  return (
    <header className="nav-bar sticky top-0 z-40">
      <div className="wrap flex h-16 items-center gap-2 sm:gap-5">
        <Link
          href={to("/")}
          className="flex items-center gap-2 text-ink"
          aria-label={`${site.name} - ${ui.nav.home}`}
        >
          <Logo />
          <span className="font-display text-[1.35rem] font-medium tracking-[-0.04em]">
            {site.name}
          </span>
        </Link>

        {/* One dropdown per group. They open on hover and on keyboard focus, with no JavaScript. */}
        <nav
          aria-label={ui.nav.tools}
          className="hidden h-16 items-center lg:flex"
        >
          {GROUPS.map((group) => {
            const list = toolsOfGroup(group);
            const lead = kindsOf(group)[0];
            return (
              <div key={group} className="group/menu flex h-16 items-center">
                <Link
                  href={to(`/tools#${group}`)}
                  className={`${link} flex items-center gap-1.5`}
                >
                  {extra.nav[group]} <Chevron />
                </Link>
                <div className="invisible absolute inset-x-0 top-16 z-40 opacity-0 transition-opacity duration-150 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                  <div className="wrap">
                    <div className="flex w-max max-w-full gap-7 rounded-3xl border border-line bg-paper p-4 shadow-card">
                      <Link
                        href={to(`/tools#${group}`)}
                        className={`group/card flex w-60 shrink-0 flex-col rounded-2xl p-5 ${TONE[KINDS[lead].tone]}`}
                      >
                        <KindGlyph
                          kind={lead}
                          className="h-14 self-start text-ink"
                        />
                        <span className="mt-5 font-display text-[1.45rem] leading-tight tracking-[-0.035em]">
                          {extra.bento[group][0]}
                        </span>
                        <span className="mt-2 text-sm leading-6 text-ink-soft">
                          {extra.bento[group][1]}
                        </span>
                        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold">
                          {fill(extra.nav.seeAll, { n: list.length })}
                          <ArrowRight
                            width={15}
                            height={15}
                            className="transition-transform group-hover/card:translate-x-0.5"
                          />
                        </span>
                      </Link>
                      <div className="py-2 pr-4">
                        <p className="eyebrow">{ui.groups[group]}</p>
                        <ul className={`mt-3 gap-8 text-sm ${COLUMNS[group]}`}>
                          {list.map((tool) => (
                            <li key={tool.slug} className="break-inside-avoid">
                              <Link
                                href={to(`/${tool.slug}`)}
                                className="block whitespace-nowrap rounded-md py-[0.3rem] text-ink-soft hover:text-ink"
                              >
                                {tools[tool.slug].name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <Link href={to("/guides")} className={link}>
            {ui.nav.guides}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={site.github}
            rel="noopener"
            aria-label={`Star ${site.name} on GitHub`}
            title={ui.footer.source}
            className="group/star btn btn-line btn-sm hidden h-10 gap-2 px-3 min-[360px]:inline-flex"
          >
            <GitHub />
            <span className="hidden font-semibold xl:inline">Star</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              aria-hidden
              className="hidden fill-butter stroke-ink/60 transition-transform duration-300 group-hover/star:rotate-[72deg] group-hover/star:scale-125 xl:block"
              strokeWidth="1.6"
              strokeLinejoin="round"
            >
              <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8L12 3Z" />
            </svg>
          </a>
          {LOCALES.length > 1 && (
            <details className="relative hidden sm:block">
              <summary
                className="btn btn-line btn-sm h-10 px-3"
                aria-label={ui.nav.language}
              >
                <Flag locale={locale} />
                {locale.toUpperCase()}
              </summary>
              <ul className="absolute right-0 top-12 z-40 min-w-40 rounded-2xl border border-line bg-paper p-2 text-sm shadow-card">
                {LOCALES.map((l) => (
                  <li key={l}>
                    <a
                      href={href(l)}
                      hrefLang={LOCALE_META[l].html}
                      lang={LOCALE_META[l].html}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-sand ${l === locale ? "font-semibold" : "text-ink-soft"}`}
                    >
                      <Flag locale={l} />
                      {LOCALE_META[l].name}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <Link
            href={to("/tools")}
            className="btn btn-ink btn-sm hidden h-10 px-4 min-[420px]:inline-flex"
          >
            {ui.nav.allTools}
          </Link>

          <details className="lg:hidden">
            <summary
              className="btn btn-line btn-sm h-10 px-3"
              aria-label={ui.nav.menu}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <div className="absolute inset-x-0 top-16 z-40 px-4">
              <nav
                aria-label={ui.nav.menu}
                className="max-h-[calc(100vh-5rem)] overflow-auto rounded-3xl border border-line bg-paper p-5 shadow-card"
              >
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  {GROUPS.map((group) => (
                    <div key={group}>
                      <Link
                        href={to(`/tools#${group}`)}
                        className="eyebrow block"
                      >
                        {ui.groups[group]}
                      </Link>
                      <ul className="mt-1.5 text-[0.95rem]">
                        {kindsOf(group).map((k) => (
                          <li key={k}>
                            <Link
                              href={to(`/${KINDS[k].hub}`)}
                              className="block py-1.5 text-ink-soft"
                            >
                              {ui.kinds[k].label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-line pt-3 text-[0.95rem] font-semibold">
                  {(
                    [
                      ["/tools", ui.nav.allTools],
                      ["/guides", ui.nav.guides],
                      ["/about", ui.nav.about],
                      ["/contact", ui.nav.contact],
                      ["/privacy", ui.nav.privacy],
                    ] as const
                  ).map(([page, label]) => (
                    <li key={page}>
                      <Link href={to(page)} className="block py-2">
                        {label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a href={site.github} rel="noopener" className="flex items-center gap-2 py-2">
                      <GitHub width={16} height={16} /> GitHub
                    </a>
                  </li>
                </ul>
                {LOCALES.length > 1 && (
                  <ul className="mt-3 flex flex-wrap gap-2 border-t border-line pt-4 text-sm">
                    {LOCALES.map((l) => (
                      <li key={l}>
                        <a
                          href={href(l)}
                          hrefLang={LOCALE_META[l].html}
                          className={`flex items-center gap-2 rounded-full border border-line px-3 py-1.5 ${l === locale ? "bg-ink text-paper" : "text-ink-soft"}`}
                        >
                          <Flag locale={l} />
                      {LOCALE_META[l].name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
