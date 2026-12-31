"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/components/i18n";
import { mergeTables } from "@/lib/ops";
import {
  ACCEPT,
  baseName,
  readSheets,
  serialize,
  type Format,
  type OutFile,
  type Rows,
  type Sheet,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Check,
  Downloads,
  Dropzone,
  FileChip,
  Notice,
  Options,
  OutputFormat,
  Preview,
  RunButton,
  useFileMeta,
  useIntake,
  useRun,
} from "./ui";

type Item = { file: File; sheets: Sheet[] };

export function Merge({ tool }: { tool: ToolDef }) {
  const { t, n, f } = useI18n();
  const meta = useFileMeta();
  const [items, setItems] = useState<Item[]>([]);
  const [allSheets, setAllSheets] = useState(true);
  const [byHeader, setByHeader] = useState(true);
  const [addSource, setAddSource] = useState(false);
  const [separate, setSeparate] = useState(tool.mode === "sheets");
  const [out, setOut] = useState<string>(tool.to ?? "csv");
  const [result, setResult] = useState<{
    rows: Rows;
    sheets: number;
    files: OutFile[];
  } | null>(null);
  const { busy, error, run } = useRun();

  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setResult(null);
    };

  const add = useCallback(
    (files: File[]) =>
      run(async () => {
        setResult(null);
        const loaded: Item[] = [];
        for (const file of files)
          loaded.push({ file, sheets: await readSheets(file) });
        setItems((prev) => [...prev, ...loaded]);
      }),
    [run],
  );
  const sample = useIntake(tool, add);

  const merge = () =>
    run(async () => {
      const tables = items.flatMap(({ file, sheets }) =>
        (allSheets ? sheets : sheets.slice(0, 1)).map((s) => ({
          name:
            allSheets && sheets.length > 1
              ? `${file.name} / ${s.name}`
              : file.name,
          sheet:
            allSheets && sheets.length > 1
              ? `${baseName(file.name)} ${s.name}`
              : baseName(file.name),
          rows: s.rows,
        })),
      );
      if (separate && out === "xlsx") {
        const sheets = tables.map((x) => ({ name: x.sheet, rows: x.rows }));
        const files = await serialize(sheets, "xlsx", "combined");
        setResult({
          rows: sheets[0]?.rows ?? [],
          sheets: sheets.length,
          files,
        });
        return;
      }
      const rows = mergeTables(tables, { byHeader, addSource });
      const files = await serialize(
        [{ name: "Merged", rows }],
        out as Format,
        "merged",
      );
      setResult({ rows, sheets: 0, files });
    });

  const hasWorkbook = items.some((i) => i.sheets.length > 1);
  const stacking = !(separate && out === "xlsx");

  return (
    <div className="space-y-5">
      <Dropzone
        accept={ACCEPT.table}
        multiple
        compact={items.length > 0}
        onFiles={add}
        onSample={sample}
        title={
          items.length
            ? t.common.addMore
            : tool.slug === "merge-excel-sheets"
              ? t.drop.mergeSheets
              : t.drop.merge
        }
        hint={items.length ? undefined : t.drop.mergeHint}
      />
      {items.length > 0 && (
        <>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={i}>
                <FileChip
                  name={it.file.name}
                  meta={meta(it.file, it.sheets)}
                  onRemove={() =>
                    change(setItems)(items.filter((_, j) => j !== i))
                  }
                />
              </li>
            ))}
          </ul>
          <Options
            actions={
              <>
                <OutputFormat value={out} onChange={change(setOut)} />
                <RunButton busy={busy} onClick={merge}>
                  {t.merge.run}
                </RunButton>
              </>
            }
          >
            <div>
              {out === "xlsx" && (
                <Check checked={separate} onChange={change(setSeparate)}>
                  {t.merge.separateSheets}
                </Check>
              )}
              {stacking && (
                <>
                  <Check checked={byHeader} onChange={change(setByHeader)}>
                    {t.merge.byHeader}
                  </Check>
                  <Check checked={addSource} onChange={change(setAddSource)}>
                    {t.merge.addSource}
                  </Check>
                </>
              )}
              {hasWorkbook && (
                <Check checked={allSheets} onChange={change(setAllSheets)}>
                  {t.merge.allSheets}
                </Check>
              )}
            </div>
          </Options>
        </>
      )}
      {error && <Notice>{error}</Notice>}
      {result && (
        <div className="space-y-4">
          <Notice tone="info">
            {result.sheets
              ? f(t.merge.doneSheets, { n: result.sheets })
              : f(t.merge.done, {
                  rows: n(Math.max(0, result.rows.length - 1)),
                  cols: result.rows[0]?.length ?? 0,
                })}
          </Notice>
          <Downloads files={result.files} zipName="merged.zip" />
          <Preview rows={result.rows} />
        </div>
      )}
    </div>
  );
}
