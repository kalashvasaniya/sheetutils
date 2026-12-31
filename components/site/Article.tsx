import type { Block, Dict } from "@/lib/i18n";
import { Figure } from "./Figures";
import type { TocItem } from "./Toc";

const text = (b: Block): string => {
  if ("h2" in b) return b.h2;
  if ("h3" in b) return b.h3;
  if ("p" in b) return b.p;
  if ("tip" in b) return b.tip;
  if ("ul" in b) return b.ul.join(" ");
  if ("ol" in b) return b.ol.join(" ");
  if ("code" in b) return b.code;
  if ("figure" in b) return b.caption;
  return [...b.table.head, ...b.table.rows.flat()].join(" ");
};

/** The headings of an article, with the anchor ids the renderer gives them. */
export function outline(blocks: Block[]): TocItem[] {
  const items: TocItem[] = [];
  blocks.forEach((b, i) => {
    if ("h2" in b) items.push({ id: `s${i}`, label: b.h2, level: 2 });
    else if ("h3" in b) items.push({ id: `s${i}`, label: b.h3, level: 3 });
  });
  return items;
}

/** Reading time in minutes, at a comfortable 200 words a minute. */
export function readingTime(parts: string[], blocks: Block[]): number {
  const words = [...parts, ...blocks.map(text)].join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** Renders the block list of a guide as article prose. */
export function Blocks({ blocks, dict, tipLabel }: { blocks: Block[]; dict: Dict; tipLabel: string }) {
  return (
    <div className="space-y-5 text-[1.05rem] leading-8 text-ink-soft">
      {blocks.map((b, i) => {
        if ("h2" in b) {
          return (
            <h2
              key={i}
              id={`s${i}`}
              className="display scroll-mt-24 border-t border-line pt-10 text-[clamp(1.7rem,3.2vw,2.35rem)] !leading-[1.1] text-ink [&:not(:first-child)]:mt-12"
            >
              {b.h2}
            </h2>
          );
        }
        if ("h3" in b) {
          return (
            <h3 key={i} id={`s${i}`} className="scroll-mt-24 pt-4 font-display text-[1.45rem] leading-tight tracking-[-0.03em] text-ink">
              {b.h3}
            </h3>
          );
        }
        if ("p" in b) return <p key={i}>{b.p}</p>;
        if ("tip" in b) {
          return (
            <aside key={i} className="reveal flex gap-4 rounded-2xl border border-olive/30 bg-leaf p-5 text-[0.98rem] leading-7 text-ink">
              <span className="mt-0.5 flex h-7 shrink-0 items-center rounded-full bg-olive px-2.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-paper">
                {tipLabel}
              </span>
              <p>{b.tip}</p>
            </aside>
          );
        }
        if ("ul" in b) {
          return (
            <ul key={i} className="space-y-2.5">
              {b.ul.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-[0.8rem] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" aria-hidden />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          );
        }
        if ("ol" in b) {
          return (
            <ol key={i} className="space-y-3">
              {b.ol.map((x, n) => (
                <li key={x} className="flex gap-4 rounded-2xl border border-line bg-paper/70 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm text-paper">
                    {n + 1}
                  </span>
                  <span className="pt-0.5 text-[1rem] leading-7">{x}</span>
                </li>
              ))}
            </ol>
          );
        }
        if ("code" in b) {
          return (
            <pre key={i} className="overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-[0.85rem] leading-6 text-paper shadow-soft">
              <code>{b.code}</code>
            </pre>
          );
        }
        if ("figure" in b) return <Figure key={i} id={b.figure} caption={b.caption} dict={dict} />;
        return (
          <div key={i} className="reveal overflow-x-auto rounded-2xl border border-line bg-paper shadow-soft">
            <table className="w-full border-collapse text-left text-[0.95rem] leading-6">
              <thead>
                <tr className="bg-sand/70">
                  {b.table.head.map((h, c) => (
                    <th key={c} className="border-b border-line px-4 py-3 font-semibold text-ink">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map((r, ri) => (
                  <tr key={ri} className="border-b border-line/60 last:border-0">
                    {r.map((cell, c) => (
                      <td key={c} className={`px-4 py-3 ${c === 0 ? "font-medium text-ink" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
