"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/components/i18n";
import { splitByColumn, splitRows } from "@/lib/ops";
import { peek, scanRows, splitDelimited } from "@/lib/scan";
import {
  ACCEPT,
  baseName,
  extOf,
  formatOf,
  readSheets,
  serialize,
  type Format,
  type OutFile,
  type Sheet,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Check,
  Downloads,
  Dropzone,
  FileChip,
  fmtBytes,
  Labeled,
  Notice,
  Options,
  OutputFormat,
  Progress,
  RunButton,
  Select,
  SheetPicker,
  Stat,
  TABLE_OUTPUTS,
  useColumnOptions,
  useFileMeta,
  useIntake,
  useRun,
} from "./ui";

type Mode = "rows" | "files" | "sheets" | "column";
const MAX_GROUPS = 2000;
const safe = (v: string) =>
  v
    .replace(/[\\/:*?"<>|\s]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

export function Split({ tool }: { tool: ToolDef }) {
  const { t, n, f } = useI18n();
  const meta = useFileMeta();
  const columnOptions = useColumnOptions();
  const [file, setFile] = useState<File | null>(null);
  // Workbooks are parsed into memory; delimited files are streamed from disk.
  const [sheets, setSheets] = useState<Sheet[] | null>(null);
  const [head, setHead] = useState<string[][]>([]);
  const [sheet, setSheet] = useState(0);
  const [mode, setMode] = useState<Mode>((tool.mode as Mode) ?? "rows");
  const [amount, setAmount] = useState(100_000);
  const [column, setColumn] = useState(0);
  const [keepHeader, setKeepHeader] = useState(true);
  const [out, setOut] = useState("xlsx");
  const [progress, setProgress] = useState<number | null>(null);
  const [result, setResult] = useState<{
    files: OutFile[];
    dataRows: number;
  } | null>(null);
  const { busy, error, run } = useRun();

  const load = useCallback(
    (files: File[]) =>
      run(async () => {
        setResult(null);
        const next = files[0];
        const format = formatOf(next.name);
        if (format === "csv" || format === "tsv") {
          setHead(await peek(next, 3));
          setSheets(null);
        } else {
          setSheets(await readSheets(next));
        }
        setSheet(0);
        setColumn(0);
        setFile(next);
      }),
    [run],
  );
  const sample = useIntake(tool, load);

  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setResult(null);
    };

  const split = () =>
    run(async () => {
      if (!file) return;
      const base = baseName(file.name);
      const count = Math.floor(amount);
      if ((mode === "rows" || mode === "files") && !(count >= 1))
        throw new Error(t.split.badNumber);
      const numbered = (i: number, total: number, ext: string) =>
        `${base}-part-${String(i + 1).padStart(String(total).length, "0")}.${ext}`;
      const perPart = (dataRows: number) =>
        mode === "rows" ? count : Math.max(1, Math.ceil(dataRows / count));
      const ext = sheets ? out : extOf(file.name) || "csv";
      const format = (sheets ? out : formatOf(file.name)) as Format;

      if (mode === "sheets" && sheets) {
        const files: OutFile[] = [];
        for (const s of sheets) {
          const [made] = await serialize([s], format, "sheet");
          files.push({
            name: `${base}-${safe(s.name) || "sheet"}.${ext}`,
            blob: made.blob,
          });
        }
        setResult({
          files,
          dataRows: sheets.reduce(
            (sum, s) => sum + Math.max(0, s.rows.length - 1),
            0,
          ),
        });
        return;
      }

      if (mode === "column") {
        const rows = sheets
          ? sheets[sheet].rows
          : (await readSheets(file))[0].rows;
        const groups = splitByColumn(rows, column);
        if (groups.length > MAX_GROUPS)
          throw new Error(f(t.split.tooMany, { n: n(groups.length) }));
        const files: OutFile[] = [];
        for (const g of groups) {
          const [made] = await serialize(
            [{ name: g.value || "blank", rows: g.rows }],
            format,
            "group",
          );
          files.push({
            name: `${base}-${safe(g.value) || "blank"}.${ext}`,
            blob: made.blob,
          });
        }
        setResult({ files, dataRows: Math.max(0, rows.length - 1) });
        return;
      }

      if (sheets) {
        const rows = sheets[sheet].rows;
        const dataRows = Math.max(0, rows.length - (keepHeader ? 1 : 0));
        const parts = splitRows(rows, perPart(dataRows), keepHeader);
        const files: OutFile[] = [];
        for (let i = 0; i < parts.length; i++) {
          const [made] = await serialize(
            [{ name: sheets[sheet].name, rows: parts[i] }],
            format,
            "part",
          );
          files.push({ name: numbered(i, parts.length, ext), blob: made.blob });
        }
        setResult({ files, dataRows });
        return;
      }

      setProgress(0);
      try {
        let per = count;
        if (mode === "files") {
          // Count the rows first so they can be divided evenly.
          const index = await scanRows(file, {
            step: Number.MAX_SAFE_INTEGER,
            onProgress: (p) => setProgress(p / 2),
          });
          per = perPart(Math.max(0, index.totalRows - (keepHeader ? 1 : 0)));
        }
        const { parts, dataRows } = await splitDelimited(
          file,
          per,
          keepHeader,
          (p) => setProgress(mode === "files" ? 0.5 + p / 2 : p),
        );
        setResult({
          dataRows,
          files: parts.map((p, i) => ({
            name: numbered(i, parts.length, ext),
            blob: p.blob,
          })),
        });
      } finally {
        setProgress(null);
      }
    });

  if (!file) {
    return (
      <div className="space-y-4">
        <Dropzone
          accept={ACCEPT.table}
          onFiles={load}
          onSample={sample}
          title={t.drop.split}
          hint={t.drop.splitHint}
        />
        {busy && <Notice tone="info">{t.common.reading}</Notice>}
        {error && <Notice>{error}</Notice>}
      </div>
    );
  }

  const header = sheets ? (sheets[sheet]?.rows[0] ?? []) : (head[0] ?? []);
  const modes: [Mode, string][] = [
    ["rows", t.split.rowsPer],
    ["files", t.split.files],
    ["column", t.split.perValue],
  ];
  if (sheets && sheets.length > 1) modes.push(["sheets", t.split.perSheet]);
  const active = modes.some(([m]) => m === mode) ? mode : "rows";
  const numeric = active === "rows" || active === "files";

  return (
    <div className="space-y-5">
      <FileChip
        name={file.name}
        meta={
          sheets
            ? meta(file, sheets)
            : `${fmtBytes(file.size)} · ${t.common.streamed}`
        }
        preview={sheets ? sheets[sheet]?.rows.slice(0, 4) : head}
        onRemove={() => {
          setFile(null);
          setResult(null);
        }}
      />
      <Options
        actions={
          <>
            {sheets && (
              <OutputFormat
                value={out}
                onChange={change(setOut)}
                options={[...TABLE_OUTPUTS].reverse()}
              />
            )}
            <RunButton busy={busy} onClick={split}>
              {t.split.run}
            </RunButton>
          </>
        }
      >
        <Select
          label={t.split.by}
          value={active}
          onChange={(v) => {
            setMode(v as Mode);
            setAmount(v === "files" ? 2 : 100_000);
            setResult(null);
          }}
          options={modes}
        />
        {numeric && (
          <Labeled label={active === "rows" ? t.split.rowsPer : t.split.files}>
            <input
              className="field w-36"
              type="number"
              min={1}
              value={Number.isFinite(amount) ? amount : ""}
              onChange={(e) => change(setAmount)(e.target.valueAsNumber)}
            />
          </Labeled>
        )}
        {active === "column" && (
          <Select
            label={t.split.column}
            value={column}
            onChange={(v) => change(setColumn)(Number(v))}
            options={columnOptions(header)}
          />
        )}
        {sheets && active !== "sheets" && (
          <SheetPicker
            sheets={sheets}
            value={sheet}
            onChange={change(setSheet)}
          />
        )}
        {numeric && (
          <div className="pb-2">
            <Check checked={keepHeader} onChange={change(setKeepHeader)}>
              {t.split.keepHeader}
            </Check>
          </div>
        )}
      </Options>
      {progress !== null && (
        <Progress value={progress} label={t.split.scanning} />
      )}
      {error && <Notice>{error}</Notice>}
      {result &&
        (result.files.length === 0 ? (
          <Notice>{t.split.none}</Notice>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t.split.dataRows} value={n(result.dataRows)} />
              <Stat
                label={t.split.filesCreated}
                value={n(result.files.length)}
                tone="bg-leaf"
              />
            </div>
            <Downloads
              files={result.files}
              zipName={`${baseName(file.name)}-split.zip`}
            />
          </div>
        ))}
    </div>
  );
}
