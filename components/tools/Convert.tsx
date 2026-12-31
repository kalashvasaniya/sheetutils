"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/components/i18n";
import {
  ACCEPT,
  baseName,
  FORMAT_LABEL,
  readSheets,
  serialize,
  TEXT_FORMATS,
  type Format,
  type OutFile,
  type Sheet,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Downloads,
  Dropzone,
  FileChip,
  Notice,
  Options,
  Preview,
  Select,
  useFileMeta,
  useIntake,
  useRun,
} from "./ui";

type Item = { file: File; sheets: Sheet[] };

const TARGETS: [Format, string][] = [
  ["xlsx", "Excel (.xlsx)"],
  ["csv", "CSV (.csv)"],
  ["json", "JSON (.json)"],
  ["tsv", "TSV (.tsv)"],
  ["md", "Markdown (.md)"],
  ["sql", "SQL (.sql)"],
  ["html", "HTML (.html)"],
  ["xml", "XML (.xml)"],
];
const PREVIEW_LIMIT = 256 * 1024;

export function Convert({ tool }: { tool: ToolDef }) {
  const { t, f } = useI18n();
  const meta = useFileMeta();
  const to = tool.to ?? "csv";
  const [items, setItems] = useState<Item[]>([]);
  const [target, setTarget] = useState<Format>(to);
  const [delimiter, setDelimiter] = useState(
    tool.mode === "delimiter" ? ";" : ",",
  );
  const [outputs, setOutputs] = useState<OutFile[]>([]);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const { busy, error, run } = useRun();

  const convert = useCallback(
    async (list: Item[], format: Format, sep: string) => {
      const files: OutFile[] = [];
      for (const { file, sheets } of list) {
        const base = baseName(file.name);
        // Same extension in and out (changing a delimiter) must not overwrite the source name.
        const name =
          format === "csv" && /\.csv$/i.test(file.name)
            ? `${base}-converted`
            : base;
        files.push(
          ...(await serialize(
            sheets,
            format,
            name,
            format === "csv" ? sep : undefined,
          )),
        );
      }
      setOutputs(files);
      setCopied(false);
      const single =
        files.length === 1 &&
        TEXT_FORMATS.includes(format) &&
        files[0].blob.size <= PREVIEW_LIMIT;
      setText(single ? await files[0].blob.text() : "");
    },
    [],
  );

  const update = useCallback(
    (next: Item[], format: Format, sep: string) =>
      run(async () => {
        setItems(next);
        setTarget(format);
        setDelimiter(sep);
        await convert(next, format, sep);
      }),
    [run, convert],
  );

  const add = (files: File[]) =>
    run(async () => {
      const loaded: Item[] = [];
      for (const file of files)
        loaded.push({ file, sheets: await readSheets(file) });
      const next = [...items, ...loaded];
      setItems(next);
      await convert(next, target, delimiter);
    });
  const sample = useIntake(tool, add);

  const first = items[0]?.sheets[0];

  return (
    <div className="space-y-5">
      <Dropzone
        accept={`${ACCEPT[tool.from]},${ACCEPT.any},${ACCEPT.md},${ACCEPT.html}`}
        multiple
        compact={items.length > 0}
        onFiles={add}
        onSample={sample}
        title={
          items.length
            ? t.common.addMore
            : f(t.drop.convert, { from: FORMAT_LABEL[tool.from] })
        }
        hint={
          items.length
            ? undefined
            : f(t.drop.convertHint, { to: FORMAT_LABEL[to] })
        }
      />
      {busy && <Notice tone="info">{t.convert.converting}</Notice>}
      {error && <Notice>{error}</Notice>}
      {items.length > 0 && (
        <>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={i}>
                <FileChip
                  name={it.file.name}
                  meta={meta(it.file, it.sheets)}
                  onRemove={() =>
                    update(
                      items.filter((_, j) => j !== i),
                      target,
                      delimiter,
                    )
                  }
                />
              </li>
            ))}
          </ul>
          <Options
            actions={<Downloads files={outputs} zipName="converted.zip" />}
          >
            <Select
              label={t.convert.to}
              value={target}
              onChange={(v) => update(items, v as Format, delimiter)}
              options={TARGETS}
            />
            {target === "csv" && (
              <Select
                label={t.convert.delimiter}
                value={delimiter}
                onChange={(v) => update(items, target, v)}
                options={[
                  [",", t.convert.delims.comma],
                  [";", t.convert.delims.semicolon],
                  ["\t", t.convert.delims.tab],
                  ["|", t.convert.delims.pipe],
                ]}
              />
            )}
          </Options>
          {text ? (
            <figure>
              <div className="mb-2 flex items-center justify-between gap-3">
                <figcaption className="eyebrow">{t.convert.output}</figcaption>
                <button
                  type="button"
                  className="btn btn-line btn-sm"
                  onClick={async () => {
                    await navigator.clipboard.writeText(text);
                    setCopied(true);
                  }}
                >
                  {copied ? t.common.copied : t.common.copy}
                </button>
              </div>
              <pre className="max-h-80 overflow-auto rounded-xl border border-line bg-white p-4 font-mono text-xs leading-5 text-ink-soft">
                {text.length > 6000 ? `${text.slice(0, 6000)}\n…` : text}
              </pre>
            </figure>
          ) : (
            first && <Preview rows={first.rows} />
          )}
        </>
      )}
    </div>
  );
}
