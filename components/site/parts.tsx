import Link from "next/link";
import { href, type Dict } from "@/lib/i18n";
import { KINDS, type Tool } from "@/lib/tools";
import { FormatTile } from "@/components/tools/ui";
import { ArrowRight, Download, Upload } from "./icons";
import { KindGlyph, TONE } from "./KindGlyph";

/** Two-tone display heading: dark first part, muted second part. */
export function Heading({
  parts,
  as: Tag = "h2",
  className = "",
  accent = "text-tan",
}: {
  parts: [string, string] | string[];
  as?: "h1" | "h2";
  className?: string;
  accent?: string;
}) {
  return (
    <Tag className={`display ${className}`}>
      {parts[0]} <span className={accent}>{parts[1]}</span>
    </Tag>
  );
}

export const H2 = "text-[clamp(2rem,4.6vw,3.5rem)]";
export const H1 = "text-[clamp(2.4rem,5.8vw,4.5rem)]";

export function ToolCard({
  tool,
  locale,
  dict,
}: {
  tool: Tool;
  locale: string;
  dict: Dict;
}) {
  const copy = dict.tools[tool.slug];
  return (
    <Link
      href={href(locale, `/${tool.slug}`)}
      className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-tan"
    >
      <span
        className={`flex h-14 w-20 shrink-0 items-center justify-center rounded-xl ${TONE[KINDS[tool.kind].tone]}`}
      >
        <KindGlyph kind={tool.kind} className="h-9 text-ink" />
      </span>
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <span className="block font-semibold">{copy.name}</span>
        <span className="line-clamp-2 text-sm leading-5 text-mute">
          {copy.description}
        </span>
      </span>
      <ArrowRight className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
    </Link>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-mute">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 text-ink-soft">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const STEP_TONES = ["bg-butter/70", "bg-sage", "bg-clay/60"];

/** Three numbered step cards, each with a small floating illustration. */
export function Steps({ items, label }: { items: [string, string][]; label: (n: number) => string }) {
  const art = [
    <Upload key="u" width={20} height={20} />,
    <svg key="s" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </svg>,
    <Download key="d" width={20} height={20} />,
  ];
  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-3">
      {items.map(([title, text], i) => (
        <li key={title} className={`reveal group relative overflow-hidden rounded-3xl p-6 sm:p-7 ${STEP_TONES[i % 3]}`}>
          <div className="cells absolute inset-0" aria-hidden />
          <span
            aria-hidden
            className="pointer-events-none absolute -right-2 -top-8 select-none font-display text-[9rem] leading-none tracking-[-0.06em] text-ink/[0.07] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
          >
            {i + 1}
          </span>
          <div className="relative">
            <div className="flex items-center gap-3">
              <span
                className="float flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-paper shadow-soft"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {art[i % 3]}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">{label(i + 1)}</span>
            </div>
            <h3 className="mt-6 font-display text-[1.7rem] leading-tight tracking-[-0.035em] sm:mt-9">{title}</h3>
            <p className="mt-2 leading-7 text-ink-soft">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A loose cluster of floating file tiles, used to decorate page headers. */
export function Decor({ files = ["a.csv", "a.xlsx", "a.json"], className = "" }: { files?: string[]; className?: string }) {
  const pose = ["-rotate-12 translate-y-3", "rotate-3 -translate-y-2", "rotate-12 translate-y-4"];
  return (
    <div aria-hidden className={`pointer-events-none flex items-end gap-3 ${className}`}>
      {files.map((file, i) => (
        <span key={file} className={pose[i % 3]}>
          <span className="float block" style={{ animationDelay: `${i * 0.6}s` }}>
            <FormatTile name={file} size="lg" />
          </span>
        </span>
      ))}
    </div>
  );
}
