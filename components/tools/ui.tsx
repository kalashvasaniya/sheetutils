"use client";

import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { useI18n } from "@/components/i18n";
import { Close, Download, Upload } from "@/components/site/icons";
import { takeHandoff } from "@/lib/handoff";
import { sampleFiles } from "@/lib/sample";
import {
  download,
  extOf,
  formatOf,
  readSheets,
  zipFiles,
  type OutFile,
  type Rows,
  type Sheet,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";

export function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v >= 100 ? v.toFixed(0) : v.toFixed(1)} ${units[i]}`;
}

/** Tracks busy and error state around an async action. */
export function useRun() {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fallback = t.common.errorGeneric;

  const run = useCallback(
    async (action: () => Promise<void>) => {
      setBusy(true);
      setError("");
      try {
        await action();
      } catch (e) {
        setError(e instanceof Error && e.message ? e.message : fallback);
      } finally {
        setBusy(false);
      }
    },
    [fallback],
  );

  return { busy, error, run, setError };
}

/**
 * Wires a tool's file intake: files handed over from the home page are loaded
 * on mount, and `sample` loads the built-in example files.
 */
export function useIntake(tool: ToolDef, load: (files: File[]) => void) {
  useEffect(() => {
    const files = takeHandoff();
    if (files.length) Promise.resolve().then(() => load(files));
    // Only on mount: the handoff is consumed once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return useCallback(() => {
    sampleFiles(tool).then(load);
  }, [tool, load]);
}

/** One file, parsed into sheets, with a selected sheet. */
export function useSheetFile(tool: ToolDef) {
  const [file, setFile] = useState<File | null>(null);
  const [sheets, setSheets] = useState<Sheet[]>([]);
  const [sheet, setSheet] = useState(0);
  const { busy, error, run, setError } = useRun();

  const load = useCallback(
    (files: File[]) =>
      run(async () => {
        const next = await readSheets(files[0]);
        setFile(files[0]);
        setSheets(next);
        setSheet(0);
      }),
    [run],
  );
  const sample = useIntake(tool, load);
  const clear = useCallback(() => {
    setFile(null);
    setSheets([]);
  }, []);

  return {
    file,
    sheets,
    sheet,
    setSheet,
    rows: sheets[sheet]?.rows ?? [],
    load,
    sample,
    clear,
    busy,
    error,
    run,
    setError,
  };
}

export function Dropzone({
  accept,
  multiple,
  onFiles,
  onSample,
  title,
  hint,
  compact,
}: {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  onSample?: () => void;
  title: string;
  hint?: string;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const [over, setOver] = useState(false);
  const id = useId();

  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []);
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <div>
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files);
        }}
        className={`group/drop flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-colors ${
          compact ? "gap-2 px-4 py-6" : "gap-3 px-6 py-12 sm:py-16"
        } ${over ? "border-olive bg-leaf" : "border-line bg-cream/50 hover:border-tan hover:bg-cream"}`}
      >
        {compact ? (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper">
            <Upload width={16} height={16} />
          </span>
        ) : (
          <span
            className="relative mb-4 flex h-24 items-end justify-center"
            aria-hidden
          >
            {(
              [
                [
                  "a.csv",
                  "-rotate-12 -translate-x-9 translate-y-1 group-hover/drop:-translate-x-12 group-hover/drop:-rotate-[16deg]",
                ],
                [
                  "a.json",
                  "rotate-12 translate-x-9 translate-y-1 group-hover/drop:translate-x-12 group-hover/drop:rotate-[16deg]",
                ],
                ["a.xlsx", "group-hover/drop:-translate-y-1.5", 1.2],
              ] as const
            ).map(([file, pose, delay]) => (
              <span
                key={file}
                className={`absolute bottom-7 transition-transform duration-300 ${pose} ${over ? "!translate-y-[-6px]" : ""}`}
              >
                <span
                  className="float block"
                  style={{ animationDelay: `${delay}s` }}
                >
                  <FormatTile name={file} />
                </span>
              </span>
            ))}
            <span className="relative z-10 flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-ink text-paper shadow-soft ring-4 ring-paper">
              <Upload width={16} height={16} />
            </span>
          </span>
        )}
        <span
          className={
            compact
              ? "text-sm font-semibold"
              : "font-display text-2xl tracking-[-0.03em] sm:text-3xl"
          }
        >
          {title}
        </span>
        {hint && (
          <span className="max-w-md text-sm leading-6 text-mute">{hint}</span>
        )}
        <input
          id={id}
          type="file"
          accept={accept || undefined}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            take(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      {onSample && !compact && (
        <p className="mt-3 text-center">
          <button
            type="button"
            onClick={onSample}
            className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            {t.common.sample}
          </button>
        </p>
      )}
    </div>
  );
}

const TILE: Record<string, string> = {
  csv: "bg-butter",
  tsv: "bg-[#eadfcb]",
  xlsx: "bg-[#cfd3ae]",
  json: "bg-mist",
  md: "bg-clay/70",
  html: "bg-clay/70",
  sql: "bg-sage",
  xml: "bg-paper",
};

/** A coloured badge showing a file's type, like a small document. */
export function FormatTile({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const ext = extOf(name) || "file";
  const dims =
    size === "sm"
      ? "h-9 w-8 text-[0.5rem]"
      : size === "lg"
        ? "h-[4.5rem] w-14 text-[0.8rem]"
        : "h-12 w-10 text-[0.6rem]";
  return (
    <span
      className={`relative flex shrink-0 items-end justify-center rounded-[0.55rem] border border-ink/10 pb-1.5 font-mono font-bold uppercase tracking-tight text-ink shadow-soft ${dims} ${
        TILE[formatOf(name) ?? extOf(name)] ?? "bg-sand"
      }`}
    >
      <span className="absolute inset-x-1.5 top-1.5 space-y-[3px]" aria-hidden>
        <i className="block h-[2px] rounded bg-ink/25" />
        <i className="block h-[2px] w-2/3 rounded bg-ink/25" />
      </span>
      {ext.slice(0, 4)}
    </span>
  );
}

/**
 * A loaded file: type badge, name, facts, and when `preview` is given, a
 * glimpse of its first rows so it is obvious the right file was read.
 */
export function FileChip({
  name,
  meta,
  onRemove,
  preview,
}: {
  name: string;
  meta: string;
  onRemove?: () => void;
  preview?: Rows;
}) {
  const { t, f } = useI18n();
  const facts = meta.split(" · ").filter(Boolean);
  const head = preview?.[0] ?? [];
  const cols = Math.min(head.length, 8);
  const body = preview?.slice(1, 4) ?? [];

  return (
    <div className="pop-in overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div
        className={`flex items-center gap-3.5 ${preview ? "p-3.5 sm:p-4" : "px-3 py-2.5"}`}
      >
        <FormatTile name={name} size={preview ? "md" : "sm"} />
        <div className="min-w-0 flex-1">
          <p
            className={`truncate font-semibold ${preview ? "text-base" : "text-sm"}`}
          >
            {name}
          </p>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {facts.map((fact, i) => (
              <li
                key={i}
                className={`rounded-full px-2 py-0.5 text-[0.7rem] font-medium ${
                  i === 0 ? "bg-sand text-ink-soft" : "bg-leaf text-olive-deep"
                }`}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={f(t.common.remove, { name })}
            className="shrink-0 rounded-lg p-2 text-mute hover:bg-sand hover:text-ink"
          >
            <Close width={15} height={15} />
          </button>
        )}
      </div>
      {cols > 0 && body.length > 0 && (
        <div className="relative border-t border-line bg-cream/40" aria-hidden>
          <div className="overflow-hidden">
            <table className="w-full border-collapse text-left text-[0.72rem]">
              <thead>
                <tr>
                  {head.slice(0, cols).map((h, i) => (
                    <th
                      key={i}
                      className="max-w-40 truncate whitespace-nowrap border-b border-line/70 px-3 py-1.5 font-semibold text-ink-soft"
                    >
                      {h || f(t.common.column, { n: i + 1 })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri}>
                    {Array.from({ length: cols }, (_, ci) => (
                      <td
                        key={ci}
                        className="max-w-40 truncate whitespace-nowrap px-3 py-1 text-mute"
                      >
                        {r[ci] ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
        </div>
      )}
    </div>
  );
}

/** "12.3 KB · 3 sheets · 1,204 rows" */
export function useFileMeta() {
  const { t, n, f } = useI18n();
  return (file: File, sheets: Sheet[], only?: number) => {
    const used = only === undefined ? sheets : [sheets[only]];
    const rows = used.reduce(
      (sum, s) => sum + Math.max(0, (s?.rows.length ?? 0) - 1),
      0,
    );
    return [
      fmtBytes(file.size),
      only === undefined && sheets.length > 1
        ? f(t.common.sheets, { n: sheets.length })
        : "",
      f(t.common.rows, { n: n(rows) }),
    ]
      .filter(Boolean)
      .join(" · ");
  };
}

/** An on/off switch with its label. */
export function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-ink-soft has-[:checked]:text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-[1.375rem] w-10 shrink-0 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-[1.125rem] after:w-[1.125rem] after:rounded-full after:bg-white after:shadow-soft after:transition-transform peer-checked:bg-olive peer-checked:after:translate-x-[1.125rem] peer-focus-visible:ring-2 peer-focus-visible:ring-olive peer-focus-visible:ring-offset-2"
      />
      {children}
    </label>
  );
}

export function Labeled({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 ${className ?? ""}`}>
      <span className="min-h-[1.1rem] text-[0.8rem] font-medium text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  options: [string | number, string][];
  className?: string;
}) {
  return (
    <Labeled label={label} className={className}>
      <select
        className="field max-w-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </Labeled>
  );
}

/** Options for choosing a column by header, with an optional leading entry. */
export function useColumnOptions() {
  const { t, f } = useI18n();
  return (header: string[], first?: [number, string]): [number, string][] => [
    ...(first ? [first] : []),
    ...header.map((h, i): [number, string] => [
      i,
      h || f(t.common.column, { n: i + 1 }),
    ]),
  ];
}

export function SheetPicker({
  sheets,
  value,
  onChange,
}: {
  sheets: Sheet[];
  value: number;
  onChange: (i: number) => void;
}) {
  const { t, n, f } = useI18n();
  if (sheets.length < 2) return null;
  return (
    <Select
      label={t.common.sheet}
      value={value}
      onChange={(v) => onChange(Number(v))}
      options={sheets.map((s, i) => [
        i,
        `${s.name} (${f(t.common.rows, { n: n(Math.max(0, s.rows.length - 1)) })})`,
      ])}
    />
  );
}

export const TABLE_OUTPUTS: [string, string][] = [
  ["csv", "CSV (.csv)"],
  ["xlsx", "Excel (.xlsx)"],
];

export function OutputFormat({
  value,
  onChange,
  options = TABLE_OUTPUTS,
}: {
  value: string;
  onChange: (v: string) => void;
  options?: [string, string][];
}) {
  const { t } = useI18n();
  return (
    <Select
      label={t.common.saveAs}
      value={value}
      onChange={onChange}
      options={options}
    />
  );
}

export function Notice({
  tone = "error",
  children,
}: {
  tone?: "error" | "info";
  children: ReactNode;
}) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl px-4 py-3 text-sm leading-6 ${
        tone === "error"
          ? "bg-rose/60 text-[#7a2b2f]"
          : "bg-sage/70 text-olive-deep"
      }`}
    >
      {children}
    </p>
  );
}

export function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className={`pop-in rounded-xl px-4 py-3 ${tone ?? "bg-sand"}`}>
      <p className="font-display text-2xl tracking-[-0.03em]">{value}</p>
      <p className="text-xs text-ink-soft">{label}</p>
    </div>
  );
}

/**
 * A tool's settings: the fields laid out on a grid, then a bar holding the
 * output format and the button that runs the tool.
 */
export function Options({
  children,
  actions,
  hint,
  bare,
}: {
  children?: ReactNode;
  actions: ReactNode;
  hint?: string;
  /** No fields to show, only the action bar. */
  bare?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white/70 shadow-soft">
      {!bare && (
        <div className="grid items-start gap-x-6 gap-y-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3 [&_.field]:w-full">
          {children}
        </div>
      )}
      <div
        className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-3 bg-sand/50 px-4 py-3.5 sm:px-5 ${
          bare ? "" : "border-t border-line"
        }`}
      >
        <p className="max-w-md flex-1 basis-56 self-center text-[0.8rem] leading-5 text-mute">
          {hint}
        </p>
        <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto [&_.field]:min-w-40 max-sm:[&>*]:w-full max-sm:[&_.field]:w-full">
          {actions}
        </div>
      </div>
    </div>
  );
}

export function RunButton({
  busy,
  disabled,
  onClick,
  children,
}: {
  busy: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      className="btn btn-ink h-11 px-5"
      disabled={busy || disabled}
      onClick={onClick}
    >
      {busy ? t.common.working : children}
    </button>
  );
}

export function Preview({ rows, limit = 12 }: { rows: Rows; limit?: number }) {
  const { t, n, f } = useI18n();
  if (rows.length === 0) return null;
  const header = rows[0];
  const body = rows.slice(1, limit + 1);
  const cols = Math.min(header.length, 30);
  return (
    <figure>
      <div className="overflow-auto rounded-xl border border-line bg-white">
        <table className="w-full border-collapse text-left text-[0.8rem]">
          <thead>
            <tr className="bg-sand/70">
              {header.slice(0, cols).map((h, i) => (
                <th
                  key={i}
                  className="max-w-56 truncate whitespace-nowrap border-b border-line px-3 py-2 font-semibold"
                >
                  {h || (
                    <span className="text-mute">
                      {f(t.common.column, { n: i + 1 })}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((r, ri) => (
              <tr key={ri} className="border-b border-line/60 last:border-0">
                {Array.from({ length: cols }, (_, ci) => (
                  <td
                    key={ci}
                    className="max-w-56 truncate whitespace-nowrap px-3 py-1.5 text-ink-soft"
                  >
                    {r[ci] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-mute">
        {f(t.common.previewCaption, {
          shown: n(body.length),
          total: n(rows.length - 1),
        })}
        {header.length > cols &&
          ` ${f(t.common.previewCols, { shown: cols, total: header.length })}`}
      </figcaption>
    </figure>
  );
}

/** Download buttons for one or many result files. */
export function Downloads({
  files,
  zipName,
}: {
  files: OutFile[];
  zipName: string;
}) {
  const { t, f } = useI18n();
  const { busy, error, run } = useRun();
  if (files.length === 0) return null;
  const total = files.reduce((sum, file) => sum + file.blob.size, 0);
  // Zipping copies every file into memory, so only offer it when that is safe.
  const canZip = files.length > 1 && total < 1.5 * 1024 ** 3;

  return (
    <div className="min-w-0 space-y-3">
      {files.length === 1 ? (
        <button
          type="button"
          className="btn btn-ink h-auto min-h-11 max-w-full whitespace-normal py-2 text-left"
          onClick={() => download(files[0].blob, files[0].name)}
        >
          <Download className="shrink-0" />
          <span className="min-w-0 break-all">
            {f(t.common.download, { name: files[0].name })}
          </span>
          <span className="shrink-0 font-normal opacity-60">
            {fmtBytes(files[0].blob.size)}
          </span>
        </button>
      ) : (
        <>
          {canZip && (
            <button
              type="button"
              className="btn btn-ink"
              disabled={busy}
              onClick={() =>
                run(async () => download(await zipFiles(files), zipName))
              }
            >
              <Download />{" "}
              {busy
                ? t.common.zipping
                : f(t.common.downloadAll, { n: files.length })}
            </button>
          )}
          <ul className="grid max-h-72 gap-2 overflow-auto sm:grid-cols-2">
            {files.map((file, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => download(file.blob, file.name)}
                  className="flex w-full items-center gap-3 rounded-xl border border-line bg-white px-3 py-2 text-left hover:border-tan"
                >
                  <Download
                    width={15}
                    height={15}
                    className="shrink-0 text-mute"
                  />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">
                    {file.name}
                  </span>
                  <span className="text-xs text-mute">
                    {fmtBytes(file.blob.size)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {error && <Notice>{error}</Notice>}
    </div>
  );
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div role="status" className="space-y-2">
      <div className="h-2 overflow-hidden rounded-full bg-sand">
        <div
          className="h-full rounded-full bg-olive transition-[width]"
          style={{ width: `${Math.round(value * 100)}%` }}
        />
      </div>
      <p className="text-xs text-mute">{label}</p>
    </div>
  );
}

export type Side = { file: File; sheets: Sheet[]; sheet: number };

/** One of two file slots, used by the compare and join tools. */
export function FileSide({
  label,
  dropTitle,
  value,
  onLoad,
  onChange,
}: {
  label: string;
  dropTitle: string;
  value: Side | null;
  onLoad: (files: File[]) => void;
  onChange: (side: Side | null) => void;
}) {
  const { t } = useI18n();
  const meta = useFileMeta();
  return (
    <div className="space-y-3">
      <p className="eyebrow">{label}</p>
      {value ? (
        <>
          <FileChip
            name={value.file.name}
            meta={meta(value.file, value.sheets, value.sheet)}
            preview={value.sheets[value.sheet]?.rows.slice(0, 4)}
            onRemove={() => onChange(null)}
          />
          <SheetPicker
            sheets={value.sheets}
            value={value.sheet}
            onChange={(i) => onChange({ ...value, sheet: i })}
          />
        </>
      ) : (
        <Dropzone
          accept=""
          compact
          onFiles={onLoad}
          title={dropTitle}
          hint={t.drop.tableHint}
        />
      )}
    </div>
  );
}
