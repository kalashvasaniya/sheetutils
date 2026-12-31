"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/components/i18n";
import { readRows, scanRows, sniff } from "@/lib/scan";
import {
  ACCEPT,
  formatOf,
  readSheets,
  type Rows,
  type Sheet,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Dropzone,
  FileChip,
  fmtBytes,
  Labeled,
  Notice,
  Progress,
  SheetPicker,
  useIntake,
  useRun,
} from "./ui";

/** A table that can hand out any window of data rows on request. */
type Source = {
  header: string[];
  total: number;
  get: (start: number, count: number) => Promise<Rows>;
};

const ROW_H = 32;
const VIEW_H = 544;
const VISIBLE = VIEW_H / ROW_H - 1; // minus the header row
const MAX_SCROLL = 8_000_000; // browsers cap element heights; scale beyond this
const COL_W = 176;
const MAX_COLS = 200;

function Grid({ source }: { source: Source }) {
  const { t, n, f } = useI18n();
  const scroller = useRef<HTMLDivElement>(null);
  const expected = useRef(-1);
  const firstRef = useRef(0);
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState<Rows>([]);
  const [goto, setGoto] = useState("");

  const maxFirst = Math.max(0, source.total - VISIBLE);
  const natural = (source.total + 1) * ROW_H;
  const scaled = natural > MAX_SCROLL;
  const spacer = scaled ? MAX_SCROLL : Math.max(natural, VIEW_H);
  const range = spacer - VIEW_H;
  const cols = Math.min(source.header.length, MAX_COLS);

  const show = useCallback(
    (row: number, sync: boolean) => {
      const next = Math.max(0, Math.min(maxFirst, Math.round(row)));
      firstRef.current = next;
      setFirst(next);
      const el = scroller.current;
      if (sync && el && maxFirst > 0) {
        expected.current = (next / maxFirst) * range;
        el.scrollTop = expected.current;
      }
    },
    [maxFirst, range],
  );

  // In scaled mode one wheel notch would skip thousands of rows, so the wheel
  // is handled by hand and moves a few rows at a time.
  useEffect(() => {
    const el = scroller.current;
    if (!el || !scaled) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      e.preventDefault();
      const delta =
        Math.sign(e.deltaY) *
        Math.max(1, Math.round(Math.abs(e.deltaY) / ROW_H));
      show(firstRef.current + delta, true);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [scaled, show]);

  useEffect(() => {
    let live = true;
    source.get(first, VISIBLE + 1).then((r) => {
      if (live) setRows(r);
    });
    return () => {
      live = false;
    };
  }, [source, first]);

  return (
    <div className="space-y-3">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const row = Number(goto.replace(/[^\d]/g, ""));
          if (row >= 1) show(row - 1, true);
        }}
      >
        <Labeled label={t.view.goTo}>
          <input
            className="field w-40"
            inputMode="numeric"
            placeholder={`1 – ${n(source.total)}`}
            value={goto}
            onChange={(e) => setGoto(e.target.value)}
          />
        </Labeled>
        <button type="submit" className="btn btn-line btn-sm h-[2.4rem]">
          {t.view.jump}
        </button>
        <p className="mb-2 text-xs text-mute sm:ml-auto">
          {f(t.view.range, {
            from: n(source.total ? first + 1 : 0),
            to: n(Math.min(source.total, first + VISIBLE)),
            total: n(source.total),
          })}
          {" · "}
          {f(t.view.cols, { n: n(source.header.length) })}
          {source.header.length > cols && ` ${f(t.view.showing, { n: cols })}`}
        </p>
      </form>
      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label={t.view.aria}
        className="overflow-y-auto overflow-x-hidden rounded-xl border border-line bg-white"
        style={{ height: VIEW_H }}
        onKeyDown={(e) => {
          const step = {
            ArrowDown: 1,
            ArrowUp: -1,
            PageDown: VISIBLE,
            PageUp: -VISIBLE,
          }[e.key];
          if (e.key === "Home") show(0, true);
          else if (e.key === "End") show(maxFirst, true);
          else if (step) show(firstRef.current + step, true);
          else return;
          e.preventDefault();
        }}
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop;
          if (Math.abs(top - expected.current) < 2) return;
          expected.current = -1;
          show(range > 0 ? (top / range) * maxFirst : 0, false);
        }}
      >
        <div style={{ height: spacer }}>
          <div
            className="sticky top-0 overflow-x-auto overflow-y-hidden"
            style={{ height: VIEW_H }}
          >
            <table
              className="border-collapse text-left text-[0.8rem]"
              style={{ tableLayout: "fixed", width: 88 + cols * COL_W }}
            >
              <colgroup>
                <col style={{ width: 88 }} />
                {Array.from({ length: cols }, (_, i) => (
                  <col key={i} style={{ width: COL_W }} />
                ))}
              </colgroup>
              <thead>
                <tr className="bg-sand" style={{ height: ROW_H }}>
                  <th className="border-b border-r border-line px-3 text-right font-mono text-[0.7rem] font-normal text-mute">
                    #
                  </th>
                  {source.header.slice(0, cols).map((h, i) => (
                    <th
                      key={i}
                      className="truncate border-b border-line px-3 font-semibold"
                      title={h}
                    >
                      {h || f(t.common.column, { n: i + 1 })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, VISIBLE).map((r, i) => (
                  <tr
                    key={i}
                    className="border-b border-line/50"
                    style={{ height: ROW_H }}
                  >
                    <td className="border-r border-line bg-cream/60 px-3 text-right font-mono text-[0.7rem] text-mute">
                      {n(first + i + 1)}
                    </td>
                    {Array.from({ length: cols }, (_, c) => (
                      <td
                        key={c}
                        className="truncate px-3 text-ink-soft"
                        title={r[c]}
                      >
                        {r[c] ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Viewer({ tool }: { tool: ToolDef }) {
  const { t, n, f } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [streamed, setStreamed] = useState<Source | null>(null);
  const [sheets, setSheets] = useState<Sheet[] | null>(null);
  const [sheet, setSheet] = useState(0);
  const [progress, setProgress] = useState<number | null>(null);
  const { busy, error, run } = useRun();

  const load = useCallback(
    (files: File[]) =>
      run(async () => {
        const next = files[0];
        const format = formatOf(next.name);
        setStreamed(null);
        setSheets(null);
        setSheet(0);
        setFile(next);
        if (format === "csv" || format === "tsv") {
          setProgress(0);
          try {
            const { delimiter, header } = await sniff(next);
            const index = await scanRows(next, {
              step: 256,
              onProgress: setProgress,
            });
            setStreamed({
              header,
              total: Math.max(0, index.totalRows - 1),
              get: (start, count) =>
                readRows(next, index, start + 1, count, delimiter),
            });
          } finally {
            setProgress(null);
          }
        } else {
          setSheets(await readSheets(next));
        }
      }),
    [run],
  );
  const sample = useIntake(tool, load);

  const source = useMemo<Source | null>(() => {
    if (streamed) return streamed;
    const rows = sheets?.[sheet]?.rows;
    if (!rows) return null;
    return {
      header: rows[0] ?? [],
      total: Math.max(0, rows.length - 1),
      get: async (start, count) => rows.slice(start + 1, start + 1 + count),
    };
  }, [streamed, sheets, sheet]);

  if (!file) {
    return (
      <div className="space-y-4">
        <Dropzone
          accept={ACCEPT.any}
          onFiles={load}
          onSample={sample}
          title={t.drop.view}
          hint={t.drop.viewHint}
        />
        {error && <Notice>{error}</Notice>}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <FileChip
            name={file.name}
            meta={`${fmtBytes(file.size)}${source ? ` · ${f(t.common.rows, { n: n(source.total) })}` : ""}`}
            onRemove={() => setFile(null)}
          />
        </div>
        {sheets && (
          <SheetPicker sheets={sheets} value={sheet} onChange={setSheet} />
        )}
      </div>
      {progress !== null && (
        <Progress
          value={progress}
          label={f(t.view.indexing, { pct: Math.round(progress * 100) })}
        />
      )}
      {busy && progress === null && (
        <Notice tone="info">{t.common.reading}</Notice>
      )}
      {error && <Notice>{error}</Notice>}
      {source && (
        <Grid key={`${file.name}-${file.size}-${sheet}`} source={source} />
      )}
    </div>
  );
}

type Counted = { name: string; size: number; rows: number; columns: number };

/** Row and column counts for any number of files. CSV files are streamed. */
export function Count({ tool }: { tool: ToolDef }) {
  const { t, n } = useI18n();
  const [items, setItems] = useState<Counted[]>([]);
  const [progress, setProgress] = useState<number | null>(null);
  const { error, run } = useRun();

  const load = useCallback(
    (files: File[]) =>
      run(async () => {
        try {
          for (const file of files) {
            const format = formatOf(file.name);
            setProgress(0);
            let counted: Counted[];
            if (format === "csv" || format === "tsv") {
              const [{ header }, index] = await Promise.all([
                sniff(file),
                scanRows(file, {
                  step: Number.MAX_SAFE_INTEGER,
                  onProgress: setProgress,
                }),
              ]);
              counted = [
                {
                  name: file.name,
                  size: file.size,
                  rows: Math.max(0, index.totalRows - 1),
                  columns: header.length,
                },
              ];
            } else {
              const sheets = await readSheets(file);
              counted = sheets.map((s) => ({
                name:
                  sheets.length > 1 ? `${file.name} / ${s.name}` : file.name,
                size: file.size,
                rows: Math.max(0, s.rows.length - 1),
                columns: s.rows[0]?.length ?? 0,
              }));
            }
            setItems((prev) => [...prev, ...counted]);
          }
        } finally {
          setProgress(null);
        }
      }),
    [run],
  );
  const sample = useIntake(tool, load);

  return (
    <div className="space-y-5">
      <Dropzone
        accept={ACCEPT.any}
        multiple
        compact={items.length > 0}
        onFiles={load}
        onSample={sample}
        title={items.length ? t.common.addMore : t.drop.count}
        hint={items.length ? undefined : t.drop.countHint}
      />
      {progress !== null && (
        <Progress value={progress} label={t.count.counting} />
      )}
      {error && <Notice>{error}</Notice>}
      {items.length > 0 && (
        <figure>
          <div className="overflow-auto rounded-xl border border-line bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-sand/70">
                  <th className="border-b border-line px-4 py-2.5 font-semibold">
                    {t.count.file}
                  </th>
                  <th className="border-b border-line px-4 py-2.5 text-right font-semibold">
                    {t.count.size}
                  </th>
                  <th className="border-b border-line px-4 py-2.5 text-right font-semibold">
                    {t.count.columns}
                  </th>
                  <th className="border-b border-line px-4 py-2.5 text-right font-semibold">
                    {t.count.rows}
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={i} className="border-b border-line/60">
                    <td className="max-w-64 truncate px-4 py-2.5">{it.name}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right text-mute">
                      {fmtBytes(it.size)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-ink-soft">
                      {n(it.columns)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-display text-xl tracking-[-0.03em]">
                      {n(it.rows)}
                    </td>
                  </tr>
                ))}
              </tbody>
              {items.length > 1 && (
                <tfoot>
                  <tr className="bg-leaf">
                    <td className="px-4 py-2.5 font-semibold" colSpan={3}>
                      {t.count.total}
                    </td>
                    <td className="px-4 py-2.5 text-right font-display text-xl tracking-[-0.03em]">
                      {n(items.reduce((sum, it) => sum + it.rows, 0))}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
          <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-mute">
            {t.count.note}
            <button
              type="button"
              className="underline underline-offset-2 hover:text-ink"
              onClick={() => setItems([])}
            >
              {t.common.startOver}
            </button>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
