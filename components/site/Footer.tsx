import Link from "next/link";
import { fill, href, LOCALE_META, LOCALES, type Dict } from "@/lib/i18n";
import { GUIDES } from "@/lib/guides";
import { site } from "@/lib/site";
import { toolsOfGroup, type Group } from "@/lib/tools";
import { Flag } from "./Flag";
import { ArrowRight, Logo } from "./icons";

const item = "text-ink-soft transition-colors hover:text-ink";
const heading = "text-sm font-semibold text-ink";

export function Footer({ locale, dict }: { locale: string; dict: Dict }) {
  const { ui, tools, guides } = dict;
  const to = (page: string) => href(locale, page);

  const column = (group: Group, columns = "") => (
    <nav aria-label={ui.groups[group]}>
      <h2 className={heading}>
        <Link href={to(`/tools#${group}`)} className="hover:underline">
          {ui.groups[group]}
        </Link>
      </h2>
      <ul className={`mt-4 text-sm ${columns}`}>
        {toolsOfGroup(group).map((tool) => (
          <li key={tool.slug} className="break-inside-avoid pb-2.5">
            <Link href={to(`/${tool.slug}`)} className={item}>
              {tools[tool.slug].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  const pages = [
    ["/tools", ui.nav.allTools],
    ["/guides", ui.nav.guides],
    ["/about", ui.nav.about],
                      ["/contact", ui.nav.contact],
    ["/privacy", ui.nav.privacy],
  ] as const;

  return (
    <footer className="mt-28 overflow-hidden">
      <div className="wrap">
        <div className="rounded-[2rem] border border-line bg-paper/70 shadow-soft">
          {/* Brand strip */}
          <div className="relative grid gap-6 overflow-hidden rounded-t-[2rem] border-b border-line bg-sand/50 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="cells absolute inset-0" aria-hidden />
            
            <div>
              <Link href={to("/")} className="inline-flex items-center gap-2.5">
                <Logo width={28} height={28} />
                <span className="font-display text-[1.75rem] font-medium tracking-[-0.04em]">
                  {site.name}
                </span>
              </Link>
              <p className="mt-3 max-w-md leading-7 text-ink-soft">
                {ui.footer.blurb}
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[420px]:flex-row lg:justify-end">
              <Link href={to("/tools")} className="btn btn-ink h-12 px-5">
                {ui.nav.allTools} <ArrowRight />
              </Link>
            </div>
          </div>

          {/* Every tool */}
          <div className="grid gap-x-10 gap-y-10 p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1fr_1.7fr_2.3fr_1fr]">
            {column("combine", "columns-2 gap-6 sm:columns-1")}
            {column("clean", "columns-2 gap-6")}
            {column("convert", "columns-2 gap-6 lg:columns-3")}
            <div className="space-y-10">
              {column("inspect", "columns-2 gap-6 sm:columns-1")}
              <nav aria-label={ui.footer.site}>
                <h2 className={heading}>{ui.footer.site}</h2>
                <ul className="mt-4 columns-2 gap-6 text-sm sm:columns-1">
                  {pages.map(([page, label]) => (
                    <li key={page} className="pb-2.5">
                      <Link href={to(page)} className={item}>
                        {label}
                      </Link>
                    </li>
                  ))}
                  <li className="pb-2.5">
                    <a href={site.github} rel="noopener" className={item}>
                      {ui.footer.source}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          {/* Guides */}
          <nav
            aria-label={ui.nav.guides}
            className="border-t border-line p-6 sm:p-10"
          >
            <h2 className={heading}>
              <Link href={to("/guides")} className="hover:underline">
                {ui.nav.guides}
              </Link>
            </h2>
            <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-4">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={to(`/guides/${g.slug}`)} className={item}>
                    {guides[g.slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal line and languages */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-2 py-6 text-sm text-mute">
          <p>{fill(ui.footer.license, { name: site.name })}</p>
          {LOCALES.length > 1 ? (
            <nav aria-label={ui.footer.languages}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {LOCALES.map((l) => (
                  <li key={l}>
                    <a
                      href={href(l)}
                      hrefLang={LOCALE_META[l].html}
                      lang={LOCALE_META[l].html}
                      className={`flex items-center gap-2 ${l === locale ? "font-semibold text-ink" : "hover:text-ink"}`}
                    >
                      <Flag locale={l} />
                      {LOCALE_META[l].name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <p>{ui.footer.tagline}</p>
          )}
        </div>
      </div>

      <div
        aria-hidden
        className="display pointer-events-none -mb-[0.24em] mt-2 select-none text-center text-[23vw] leading-none text-ink/[0.06]"
      >
        {site.name}
      </div>
    </footer>
  );
}
