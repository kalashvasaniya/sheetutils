"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n";
import {
  cleanRows,
  dedupeRows,
  filterRows,
  pickColumns,
  replaceInRows,
  sampleRows,
  shuffleRows,
  sortRows,
  transposeRows,
  type FilterOp,
} from "@/lib/ops";
import {
  ACCEPT,
  baseName,
  serialize,
  type Format,
  type OutFile,
  type Rows,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Check,
  Downloads,
  Dropzone,
  FileChip,
  Labeled,
  Notice,
  Options,
  OutputFormat,
  Preview,
  RunButton,
  Select,
  SheetPicker,
  Stat,
  useColumnOptions,
  useFileMeta,
  useSheetFile,
} from "./ui";

type Op =
  | "dedupe"
  | "clean"
  | "replace"
  | "filter"
  | "sort"
  | "columns"
  | "transpose"
  | "sample"
  | "shuffle";

const FILTER_OPS: FilterOp[] = [
  "contains",
  "notContains",
  "equals",
  "notEquals",
  "startsWith",
  "endsWith",
  "empty",
  "notEmpty",
  "greater",
  "less",
  "regex",
];

const pill = (on: boolean, accent = false) =>
  `max-w-48 truncate rounded-full border px-3 py-1.5 text-sm ${
    on
      ? accent
        ? "border-olive bg-olive text-paper"
        : "border-ink bg-ink text-paper"
      : "border-line bg-white text-ink-soft hover:border-tan"
  }`;

/** Shell for every one-file-in, one-table-out tool. */
export function Transform({ tool }: { tool: ToolDef }) {
  const { t, n, f } = useI18n();
  const tt = t.transform;
  const op: Op =
    tool.kind === "sample" && tool.mode === "shuffle"
      ? "shuffle"
      : (tool.kind as Op);
  const src = useSheetFile(tool);
  const meta = useFileMeta();
  const columnOptions = useColumnOptions();
  const rowsOnly = tool.mode === "rows";

  const [o, setO] = useState({
    cols: [] as number[],
    ignoreCase: false,
    trim: true,
    keep: "first" as "first" | "last",
    cleanTrim: !rowsOnly,
    collapse: !rowsOnly,
    emptyRows: true,
    emptyCols: !rowsOnly,
    find: "",
    replace: "",
    replaceCol: -1,
    regex: false,
    matchCase: false,
    wholeCell: false,
    filterCol: 0,
    filterOp: "contains" as FilterOp,
    filterValue: "",
    sortCol: 0,
    sortDir: "asc" as "asc" | "desc",
    sortCol2: -1,
    sortDir2: "asc" as "asc" | "desc",
    order: [] as number[],
    off: [] as number[],
    names: {} as Record<number, string>,
    size: 100,
  });
  const [out, setOut] = useState(tool.from === "xlsx" ? "xlsx" : "csv");
  const [result, setResult] = useState<{
    rows: Rows;
    changed: number;
    files: OutFile[];
  } | null>(null);

  const set = (patch: Partial<typeof o>) => {
    setO((prev) => ({ ...prev, ...patch }));
    setResult(null);
  };
  const reset = () => {
    setResult(null);
    setO((prev) => ({
      ...prev,
      cols: [],
      order: [],
      off: [],
      names: {},
      filterCol: 0,
      sortCol: 0,
      sortCol2: -1,
      replaceCol: -1,
    }));
  };

  const { rows } = src;
  const header = rows[0] ?? [];
  const order =
    o.order.length === header.length ? o.order : header.map((_, i) => i);
  const label = (i: number) => header[i] || f(t.common.column, { n: i + 1 });

  const apply = (): { rows: Rows; changed: number } => {
    switch (op) {
      case "dedupe": {
        const r = dedupeRows(rows, {
          cols: o.cols,
          ignoreCase: o.ignoreCase,
          trim: o.trim,
          keep: o.keep,
        });
        return { rows: r.rows, changed: r.removed };
      }
      case "clean":
        return cleanRows(rows, {
          trim: o.cleanTrim,
          collapse: o.collapse,
          emptyRows: o.emptyRows,
          emptyCols: o.emptyCols,
        });
      case "replace":
        return replaceInRows(rows, {
          find: o.find,
          replace: o.replace,
          col: o.replaceCol,
          regex: o.regex,
          caseSensitive: o.matchCase,
          wholeCell: o.wholeCell,
        });
      case "filter": {
        const r = filterRows(rows, {
          col: o.filterCol,
          op: o.filterOp,
          value: o.filterValue,
          caseSensitive: o.matchCase,
        });
        return { rows: r, changed: r.length - 1 };
      }
      case "sort": {
        const keys = [{ col: o.sortCol, dir: o.sortDir }];
        if (o.sortCol2 >= 0) keys.push({ col: o.sortCol2, dir: o.sortDir2 });
        return { rows: sortRows(rows, keys), changed: rows.length - 1 };
      }
      case "columns": {
        const kept = order.filter((c) => !o.off.includes(c));
        if (kept.length === 0) throw new Error(tt.columns.needOne);
        return { rows: pickColumns(rows, kept, o.names), changed: kept.length };
      }
      case "transpose":
        return { rows: transposeRows(rows), changed: 0 };
      case "sample": {
        const r = sampleRows(rows, Math.max(1, Math.floor(o.size) || 1));
        return { rows: r, changed: r.length - 1 };
      }
      case "shuffle":
        return { rows: shuffleRows(rows), changed: rows.length - 1 };
    }
  };

  const go = () =>
    src.run(async () => {
      let res;
      try {
        res = apply();
      } catch (e) {
        throw e instanceof SyntaxError ? new Error(tt.replace.badRegex) : e;
      }
      const files = await serialize(
        [{ name: src.sheets[src.sheet].name, rows: res.rows }],
        out as Format,
        `${baseName(src.file!.name)}-${tool.kind}`,
      );
      setResult({ ...res, files });
    });

  if (!src.file) {
    return (
      <div className="space-y-4">
        <Dropzone
          accept={ACCEPT.table}
          onFiles={src.load}
          onSample={src.sample}
          title={t.drop.single}
          hint={t.drop.singleHint}
        />
        {src.busy && <Notice tone="info">{t.common.reading}</Notice>}
        {src.error && <Notice>{src.error}</Notice>}
      </div>
    );
  }

  const move = (index: number, by: number) => {
    const next = [...order];
    const target = index + by;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    set({ order: next });
  };

  return (
    <div className="space-y-5">
      <FileChip
        name={src.file.name}
        meta={`${meta(src.file, src.sheets, src.sheet)} · ${f(t.common.columns, { n: header.length })}`}
        preview={rows.slice(0, 4)}
        onRemove={() => {
          src.clear();
          reset();
        }}
      />

      {op === "dedupe" && (
        <div className="rounded-2xl bg-sand/60 p-4">
          <p className="eyebrow mb-2">{tt.dedupe.define}</p>
          <div className="flex max-h-40 flex-wrap gap-2 overflow-auto">
            <button
              type="button"
              onClick={() => set({ cols: [] })}
              className={pill(o.cols.length === 0)}
            >
              {tt.dedupe.wholeRow}
            </button>
            {header.map((_, i) => {
              const on = o.cols.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    set({
                      cols: on ? o.cols.filter((c) => c !== i) : [...o.cols, i],
                    })
                  }
                  className={pill(on, true)}
                >
                  {label(i)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {op === "columns" && (
        <div className="rounded-2xl bg-sand/60 p-4">
          <p className="mb-3 text-sm leading-6 text-ink-soft">
            {tt.columns.hint}
          </p>
          <ul className="max-h-80 space-y-1.5 overflow-auto">
            {order.map((c, index) => (
              <li
                key={c}
                className="flex items-center gap-2 rounded-xl border border-line bg-white px-2 py-1.5"
              >
                <input
                  type="checkbox"
                  aria-label={label(c)}
                  checked={!o.off.includes(c)}
                  onChange={(e) =>
                    set({
                      off: e.target.checked
                        ? o.off.filter((x) => x !== c)
                        : [...o.off, c],
                    })
                  }
                  className="ml-1 h-4 w-4 shrink-0 accent-olive"
                />
                <input
                  className={`min-w-0 flex-1 rounded-md bg-transparent px-2 py-1 text-sm hover:bg-cream focus:bg-cream ${
                    o.off.includes(c) ? "text-mute line-through" : ""
                  }`}
                  value={o.names[c] ?? header[c] ?? ""}
                  placeholder={label(c)}
                  aria-label={label(c)}
                  onChange={(e) =>
                    set({ names: { ...o.names, [c]: e.target.value } })
                  }
                />
                <button
                  type="button"
                  aria-label={f(tt.columns.moveUp, { name: label(c) })}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                  className="rounded-md px-2.5 py-1 text-mute hover:bg-sand hover:text-ink disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={f(tt.columns.moveDown, { name: label(c) })}
                  disabled={index === order.length - 1}
                  onClick={() => move(index, 1)}
                  className="rounded-md px-2.5 py-1 text-mute hover:bg-sand hover:text-ink disabled:opacity-30"
                >
                  ↓
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Options
        bare={
          !(
            ["dedupe", "clean", "replace", "filter", "sort", "sample"].includes(
              op,
            ) || src.sheets.length > 1
          )
        }
        actions={
          <>
            <OutputFormat
              value={out}
              onChange={(v) => {
                setOut(v);
                setResult(null);
              }}
            />
            <RunButton busy={src.busy} disabled={rows.length < 1} onClick={go}>
              {tt.run[op]}
            </RunButton>
          </>
        }
      >
        {op === "dedupe" && (
          <>
            <div>
              <Check checked={o.trim} onChange={(v) => set({ trim: v })}>
                {tt.dedupe.trim}
              </Check>
              <Check
                checked={o.ignoreCase}
                onChange={(v) => set({ ignoreCase: v })}
              >
                {tt.dedupe.ignoreCase}
              </Check>
            </div>
            <Select
              label={tt.dedupe.keep}
              value={o.keep}
              onChange={(v) => set({ keep: v as "first" | "last" })}
              options={[
                ["first", tt.dedupe.first],
                ["last", tt.dedupe.last],
              ]}
            />
          </>
        )}

        {op === "clean" && (
          <div className="grid gap-x-8 sm:grid-cols-2">
            <Check
              checked={o.cleanTrim}
              onChange={(v) => set({ cleanTrim: v })}
            >
              {tt.clean.trim}
            </Check>
            <Check
              checked={o.emptyRows}
              onChange={(v) => set({ emptyRows: v })}
            >
              {tt.clean.emptyRows}
            </Check>
            <Check checked={o.collapse} onChange={(v) => set({ collapse: v })}>
              {tt.clean.collapse}
            </Check>
            <Check
              checked={o.emptyCols}
              onChange={(v) => set({ emptyCols: v })}
            >
              {tt.clean.emptyCols}
            </Check>
          </div>
        )}

        {op === "replace" && (
          <>
            <Labeled label={tt.replace.find}>
              <input
                className="field w-44"
                value={o.find}
                onChange={(e) => set({ find: e.target.value })}
              />
            </Labeled>
            <Labeled label={tt.replace.replaceWith}>
              <input
                className="field w-44"
                value={o.replace}
                onChange={(e) => set({ replace: e.target.value })}
              />
            </Labeled>
            <Select
              label={tt.replace.within}
              value={o.replaceCol}
              onChange={(v) => set({ replaceCol: Number(v) })}
              options={columnOptions(header, [-1, t.common.allColumns])}
            />
            <div>
              <Check
                checked={o.matchCase}
                onChange={(v) => set({ matchCase: v })}
              >
                {tt.replace.caseSensitive}
              </Check>
              <Check
                checked={o.wholeCell}
                onChange={(v) => set({ wholeCell: v })}
              >
                {tt.replace.wholeCell}
              </Check>
              <Check checked={o.regex} onChange={(v) => set({ regex: v })}>
                {tt.replace.regex}
              </Check>
            </div>
          </>
        )}

        {op === "filter" && (
          <>
            <Select
              label={tt.filter.where}
              value={o.filterCol}
              onChange={(v) => set({ filterCol: Number(v) })}
              options={columnOptions(header, [-1, tt.filter.anyColumn])}
            />
            <Select
              label=" "
              value={o.filterOp}
              onChange={(v) => set({ filterOp: v as FilterOp })}
              options={FILTER_OPS.map((k) => [k, tt.filter.ops[k]])}
            />
            {o.filterOp !== "empty" && o.filterOp !== "notEmpty" && (
              <Labeled label={tt.filter.value}>
                <input
                  className="field w-44"
                  value={o.filterValue}
                  onChange={(e) => set({ filterValue: e.target.value })}
                />
              </Labeled>
            )}
            <div className="pb-2">
              <Check
                checked={o.matchCase}
                onChange={(v) => set({ matchCase: v })}
              >
                {tt.filter.caseSensitive}
              </Check>
            </div>
          </>
        )}

        {op === "sort" && (
          <>
            <Select
              label={tt.sort.by}
              value={o.sortCol}
              onChange={(v) => set({ sortCol: Number(v) })}
              options={columnOptions(header)}
            />
            <Select
              label=" "
              value={o.sortDir}
              onChange={(v) => set({ sortDir: v as "asc" | "desc" })}
              options={[
                ["asc", tt.sort.asc],
                ["desc", tt.sort.desc],
              ]}
            />
            <Select
              label={tt.sort.thenBy}
              value={o.sortCol2}
              onChange={(v) => set({ sortCol2: Number(v) })}
              options={columnOptions(header, [-1, tt.sort.none])}
            />
            {o.sortCol2 >= 0 && (
              <Select
                label=" "
                value={o.sortDir2}
                onChange={(v) => set({ sortDir2: v as "asc" | "desc" })}
                options={[
                  ["asc", tt.sort.asc],
                  ["desc", tt.sort.desc],
                ]}
              />
            )}
          </>
        )}

        {op === "sample" && (
          <Labeled label={tt.sample.size}>
            <input
              className="field w-36"
              type="number"
              min={1}
              value={Number.isFinite(o.size) ? o.size : ""}
              onChange={(e) => set({ size: e.target.valueAsNumber })}
            />
          </Labeled>
        )}

        <SheetPicker
          sheets={src.sheets}
          value={src.sheet}
          onChange={(i) => {
            src.setSheet(i);
            reset();
          }}
        />
      </Options>

      {src.error && <Notice>{src.error}</Notice>}
      {result && (
        <div className="space-y-4">
          <Notice tone="info">
            {f(tt.done[op], { n: n(result.changed) })}
          </Notice>
          {op !== "transpose" && op !== "columns" && (
            <div className="grid grid-cols-2 gap-3">
              <Stat
                label={t.common.rowsBefore}
                value={n(Math.max(0, rows.length - 1))}
              />
              <Stat
                label={t.common.rowsAfter}
                value={n(Math.max(0, result.rows.length - 1))}
                tone="bg-leaf"
              />
            </div>
          )}
          <Downloads files={result.files} zipName={`${tool.kind}.zip`} />
          <Preview rows={result.rows} />
        </div>
      )}
    </div>
  );
}
