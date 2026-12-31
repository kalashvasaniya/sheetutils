// Illustrations for the guides. They are drawn in HTML so they are sharp at
// any size, need no image requests, and use only numbers, symbols and file
// names, which read the same in every language.

import type { ReactNode } from "react";
import { FormatTile } from "@/components/tools/ui";
import type { Dict, FigureId } from "@/lib/i18n";
import { KindGlyph, TONE } from "./KindGlyph";
import { GroupMock } from "./Mocks";

const cell = "border-b border-r border-line px-2.5 py-1.5 whitespace-nowrap";
const head = `${cell} bg-sand/70 text-center font-mono text-[0.68rem] text-mute`;

/** A spreadsheet that ends at row 1,048,576, with the overflow struck out. */
function GridLimit() {
  const rows: [string, string[], "ok" | "last" | "lost"][] = [
    ["1", ["id", "customer", "total"], "ok"],
    ["2", ["1001", "Ana Silva", "49"], "ok"],
    ["3", ["1002", "Ben Carter", "199"], "ok"],
    ["⋮", ["⋮", "⋮", "⋮"], "ok"],
    ["1,048,576", ["2049575", "Grace Lee", "49"], "last"],
    ["1,048,577", ["2049576", "Hugo Costa", "0"], "lost"],
    ["1,048,578", ["2049577", "Ines Garcia", "49"], "lost"],
  ];
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white text-[0.78rem] shadow-soft">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className={`${head} w-24`} />
            {["A", "B", "C"].map((c) => (
              <th key={c} className={head}>
                {c}
              </th>
            ))}
            <th className={`${head} border-r-0`}>… XFD</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, cells, state]) => (
            <tr
              key={n}
              className={state === "lost" ? "bg-rose/30 text-[#9a3b33] line-through decoration-[#b5654a]/60" : state === "last" ? "bg-butter/50" : ""}
            >
              <td className={`${cell} bg-sand/40 text-right font-mono text-[0.68rem] ${state === "last" ? "font-bold text-ink" : "text-mute"}`}>
                {n}
              </td>
              {cells.map((c, i) => (
                <td key={i} className={`${cell} ${n === "1" ? "font-semibold" : "text-ink-soft"}`}>
                  {c}
                </td>
              ))}
              <td className={`${cell} border-r-0`} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A huge file and the four ways to deal with it. */
function BigFile() {
  const routes = [
    ["view", "bg-[#cfd3ae]"],
    ["split", "bg-clay/80"],
    ["filter", "bg-butter"],
    ["count", "bg-mist"],
  ] as const;
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[auto_auto_1fr]">
      <div className="flex flex-col items-center gap-2">
        <span className="float">
          <FormatTile name="a.csv" size="lg" />
        </span>
        <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-paper">4.2 GB</span>
      </div>
      <div className="flow mx-auto h-[3px] w-16 rounded-full max-sm:hidden" aria-hidden />
      <ul className="grid grid-cols-2 gap-2.5">
        {routes.map(([kind, tone], i) => (
          <li key={kind} className={`flex items-center justify-center rounded-2xl p-4 ${tone}`}>
            <span className="float" style={{ animationDelay: `${i * 0.4}s` }}>
              <KindGlyph kind={kind} className="h-10 text-ink" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What the file holds against what Excel shows. */
function Zeros() {
  const rows = [
    ["00123", "123"],
    ["02134", "2134"],
    ["1234567890123456789", "1.23457E+18"],
    ["MAR1", "01-Mar"],
  ];
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 text-[0.8rem]">
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        <p className="flex items-center gap-2 border-b border-line bg-sand/60 px-3 py-2 font-mono text-[0.68rem] text-mute">
          <FormatTile name="a.csv" size="sm" /> codes.csv
        </p>
        {rows.map(([a]) => (
          <p key={a} className="truncate border-b border-line/60 px-3 py-2 font-mono last:border-0">
            {a}
          </p>
        ))}
      </div>
      <div className="flow my-auto h-[3px] w-8 rounded-full sm:w-14" aria-hidden />
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        <p className="flex items-center gap-2 border-b border-line bg-sand/60 px-3 py-2 font-mono text-[0.68rem] text-mute">
          <FormatTile name="a.xlsx" size="sm" /> Excel
        </p>
        {rows.map(([, b]) => (
          <p key={b} className="truncate border-b border-line/60 bg-rose/30 px-3 py-2 text-right font-mono text-[#9a3b33] last:border-0">
            {b}
          </p>
        ))}
      </div>
    </div>
  );
}

/** The same records as raw CSV text and as a formatted sheet. */
function CsvVsXlsx() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="overflow-hidden rounded-2xl bg-ink text-paper shadow-soft">
        <p className="flex items-center gap-2 border-b border-paper/15 px-4 py-2 font-mono text-[0.68rem] text-paper/60">orders.csv</p>
        <pre className="overflow-x-auto p-4 font-mono text-[0.75rem] leading-6">
          {'id,name,total\n1001,"Silva, Ana",49\n1002,Ben Carter,199\n1003,Chloe Martin,49'}
        </pre>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-white text-[0.78rem] shadow-soft">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {["id", "name", "total"].map((h) => (
                <th key={h} className={`${cell} bg-[#cfd3ae] text-left font-semibold last:border-r-0`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["1001", "Silva, Ana", "49.00"],
              ["1002", "Ben Carter", "199.00"],
              ["1003", "Chloe Martin", "49.00"],
            ].map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => (
                  <td key={i} className={`${cell} last:border-r-0 ${i === 2 ? "text-right font-mono" : "text-ink-soft"}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-butter/50 font-semibold">
              <td className={cell} colSpan={2}>
                =SUM(C2:C4)
              </td>
              <td className={`${cell} border-r-0 text-right font-mono`}>297.00</td>
            </tr>
          </tbody>
        </table>
        <p className="flex gap-1 border-t border-line bg-sand/50 px-2 py-1.5 text-[0.68rem]">
          {["Orders", "Customers", "Summary"].map((t, i) => (
            <span key={t} className={`rounded-md px-2 py-0.5 ${i === 0 ? "bg-white font-semibold shadow-soft" : "text-mute"}`}>
              {t}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

/** Two tables linked by a key column. */
function Lookup() {
  const table = (title: string, heads: string[], rows: string[][], keyCol: number) => (
    <div className="min-w-0 overflow-x-auto rounded-2xl border border-line bg-white text-[0.76rem] shadow-soft">
      <p className="border-b border-line bg-sand/60 px-3 py-2 font-mono text-[0.68rem] text-mute">{title}</p>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {heads.map((h, i) => (
              <th key={h} className={`${cell} text-left font-semibold last:border-r-0 ${i === keyCol ? "bg-[#cfd3ae]" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, i) => (
                <td key={i} className={`${cell} last:border-r-0 ${i === keyCol ? "bg-leaf font-medium" : "text-ink-soft"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      {table("orders.xlsx", ["order", "sku", "qty"], [["5001", "A-10", "2"], ["5002", "B-22", "1"], ["5003", "A-10", "5"]], 1)}
      <div className="flow mx-auto h-[3px] w-10 rounded-full max-sm:h-8 max-sm:w-[3px]" aria-hidden />
      {table("prices.xlsx", ["sku", "price"], [["A-10", "4.50"], ["B-22", "12.00"], ["C-07", "8.25"]], 0)}
    </div>
  );
}

const STAGE: Record<FigureId, string> = {
  "grid-limit": "bg-butter/60",
  "big-file": "bg-mist",
  zeros: "bg-clay/50",
  "csv-vs-xlsx": "bg-sage",
  lookup: "bg-mist",
  "mock-combine": TONE.butter,
  "mock-clean": TONE.sage,
  "mock-inspect": "bg-clay/50",
};

export function Figure({
  id,
  caption,
  dict,
  bare,
}: {
  id: FigureId;
  caption?: string;
  dict: Dict;
  /** Draw only the illustration, without its tinted stage. */
  bare?: boolean;
}) {
  let body: ReactNode;
  if (id === "grid-limit") body = <GridLimit />;
  else if (id === "big-file") body = <BigFile />;
  else if (id === "zeros") body = <Zeros />;
  else if (id === "csv-vs-xlsx") body = <CsvVsXlsx />;
  else if (id === "lookup") body = <Lookup />;
  else body = <GroupMock group={id === "mock-combine" ? "combine" : id === "mock-clean" ? "clean" : "inspect"} dict={dict} />;

  if (bare) return <div aria-hidden>{body}</div>;

  return (
    <figure className="reveal not-prose min-w-0">
      <div className={`relative overflow-hidden rounded-3xl p-4 sm:p-7 ${STAGE[id]}`}>
        <div className="cells absolute inset-0" aria-hidden />
        <div className="relative min-w-0">{body}</div>
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm leading-6 text-mute">{caption}</figcaption>}
    </figure>
  );
}
