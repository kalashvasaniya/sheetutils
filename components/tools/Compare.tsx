"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/components/i18n";
import { diffReport, diffTables, joinTables, type Diff } from "@/lib/ops";
import {
  readSheets,
  serialize,
  type Format,
  type OutFile,
  type Rows,
} from "@/lib/sheet";
import type { ToolDef } from "@/lib/tools";
import {
  Check,
  Downloads,
  FileSide,
  Notice,
  Options,
  OutputFormat,
  Preview,
  RunButton,
  Select,
  Stat,
  useColumnOptions,
  useIntake,
  useRun,
  type Side,
} from "./ui";

const POSITION = "\u0000position";
const SHOWN = 200;
const BADGE = {
  added: "bg-leaf text-olive-deep",
  removed: "bg-rose text-[#7a2b2f]",
  changed: "bg-butter text-[#6b4e0a]",
} as const;

const headersOf = (s: Side | null) =>
  (s?.sheets[s.sheet]?.rows[0] ?? []).map((h) => h.trim());

/** Two file slots plus loading, shared by compare and join. */
function usePair(tool: ToolDef, onChange: () => void) {
  const [a, setA] = useState<Side | null>(null);
  const [b, setB] = useState<Side | null>(null);
  const { busy, error, run } = useRun();

  const read = async (file: File): Promise<Side> => ({
    file,
    sheets: await readSheets(file),
    sheet: 0,
  });
  const loadA = useCallback(
    (files: File[]) =>
      run(async () => (setA(await read(files[0])), onChange())),
    [run, onChange],
  );
  const loadB = useCallback(
    (files: File[]) =>
      run(async () => (setB(await read(files[0])), onChange())),
    [run, onChange],
  );
  const loadBoth = useCallback(
    (files: File[]) =>
      run(async () => {
        setA(await read(files[0]));
        if (files[1]) setB(await read(files[1]));
        onChange();
      }),
    [run, onChange],
  );
  const sample = useIntake(tool, loadBoth);
  return { a, b, setA, setB, loadA, loadB, sample, busy, error, run };
}

function SampleLink({ onClick }: { onClick: () => void }) {
  const { t } = useI18n();
  return (
    <p className="text-center">
      <button
        type="button"
        onClick={onClick}
        className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
      >
        {t.common.sample}
      </button>
    </p>
  );
}

export function Compare({ tool }: { tool: ToolDef }) {
  const { t, n, f } = useI18n();
  const c = t.compare;
  const [key, setKey] = useState<string | null>(null);
  const [result, setResult] = useState<{
    diff: Diff;
    files: OutFile[];
    byKey: string | null;
  } | null>(null);
  const clear = useCallback(() => setResult(null), []);
  const { a, b, setA, setB, loadA, loadB, sample, busy, error, run } = usePair(
    tool,
    clear,
  );

  const common = headersOf(a).filter((h) => h && headersOf(b).includes(h));
  // Default to the first shared column, which is usually the ID.
  const active =
    key !== null && (key === POSITION || common.includes(key))
      ? key
      : (common[0] ?? POSITION);

  const compare = () =>
    run(async () => {
      const byKey = active === POSITION ? null : active;
      const diff = diffTables(
        a!.sheets[a!.sheet].rows,
        b!.sheets[b!.sheet].rows,
        byKey,
      );
      const report = diffReport(diff, byKey ?? c.row);
      const files = await serialize(
        [{ name: "Differences", rows: report }],
        "csv",
        "differences",
      );
      setResult({ diff, files, byKey });
    });

  const diff = result?.diff;
  const status = {
    added: c.statusAdded,
    removed: c.statusRemoved,
    changed: c.statusChanged,
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <FileSide
          label={c.original}
          dropTitle={t.drop.original}
          value={a}
          onLoad={loadA}
          onChange={(s) => (setA(s), clear())}
        />
        <FileSide
          label={c.newer}
          dropTitle={t.drop.newer}
          value={b}
          onLoad={loadB}
          onChange={(s) => (setB(s), clear())}
        />
      </div>
      {!a && !b && <SampleLink onClick={sample} />}
      {a && b && (
        <Options
          hint={c.hint}
          actions={
            <>
              <RunButton busy={busy} onClick={compare}>
                {c.run}
              </RunButton>
            </>
          }
        >
          <Select
            label={c.matchBy}
            value={active}
            onChange={(v) => (setKey(v), clear())}
            options={[
              ...common.map((h): [string, string] => [
                h,
                f(c.columnOption, { name: h }),
              ]),
              [POSITION, c.position],
            ]}
          />
        </Options>
      )}
      {error && <Notice>{error}</Notice>}
      {diff && result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label={c.added} value={n(diff.counts.added)} tone="bg-leaf" />
            <Stat
              label={c.removed}
              value={n(diff.counts.removed)}
              tone="bg-rose/70"
            />
            <Stat
              label={c.changed}
              value={n(diff.counts.changed)}
              tone="bg-butter/70"
            />
            <Stat label={c.same} value={n(diff.counts.same)} />
          </div>
          {diff.duplicateKeys > 0 && (
            <Notice>{f(c.duplicateKeys, { n: n(diff.duplicateKeys) })}</Notice>
          )}
          {diff.items.length === 0 ? (
            <Notice tone="info">{c.identical}</Notice>
          ) : (
            <>
              <Downloads files={result.files} zipName="differences.zip" />
              <div className="max-h-[32rem] overflow-auto rounded-xl border border-line bg-white">
                <table className="w-full border-collapse text-left text-[0.8rem]">
                  <thead className="sticky top-0 bg-sand">
                    <tr>
                      <th className="border-b border-line px-3 py-2 font-semibold">
                        {c.status}
                      </th>
                      <th className="border-b border-line px-3 py-2 font-semibold">
                        {result.byKey ?? c.row}
                      </th>
                      {diff.headers.map((h, i) => (
                        <th
                          key={i}
                          className="whitespace-nowrap border-b border-line px-3 py-2 font-semibold"
                        >
                          {h || f(t.common.column, { n: i + 1 })}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {diff.items.slice(0, SHOWN).map((item, r) => (
                      <tr
                        key={r}
                        className="border-b border-line/60 align-top last:border-0"
                      >
                        <td className="px-3 py-1.5">
                          <span
                            className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${BADGE[item.status]}`}
                          >
                            {status[item.status]}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-1.5 font-mono text-xs">
                          {item.key}
                        </td>
                        {diff.headers.map((_, col) => {
                          const before = item.before?.[col] ?? "";
                          const after = item.after?.[col] ?? "";
                          if (
                            item.status === "changed" &&
                            item.changed.includes(col)
                          ) {
                            return (
                              <td
                                key={col}
                                className="whitespace-nowrap bg-butter/40 px-3 py-1.5"
                              >
                                <span className="text-[#9a3b33] line-through decoration-1">
                                  {before || c.empty}
                                </span>{" "}
                                <span className="font-semibold text-olive-deep">
                                  {after || c.empty}
                                </span>
                              </td>
                            );
                          }
                          return (
                            <td
                              key={col}
                              className="max-w-56 truncate whitespace-nowrap px-3 py-1.5 text-ink-soft"
                            >
                              {item.after ? after : before}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {diff.items.length > SHOWN && (
                <p className="text-xs text-mute">
                  {f(c.more, { shown: SHOWN, total: n(diff.items.length) })}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function Join({ tool }: { tool: ToolDef }) {
  const { t, n } = useI18n();
  const j = t.join;
  const columnOptions = useColumnOptions();
  const [keys, setKeys] = useState<{ a: number; b: number } | null>(null);
  const [matchedOnly, setMatchedOnly] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [out, setOut] = useState(tool.from === "xlsx" ? "xlsx" : "csv");
  const [result, setResult] = useState<{
    rows: Rows;
    matched: number;
    unmatched: number;
    files: OutFile[];
  } | null>(null);
  const clear = useCallback(() => {
    setResult(null);
    setKeys(null);
  }, []);
  const { a, b, setA, setB, loadA, loadB, sample, busy, error, run } = usePair(
    tool,
    clear,
  );

  const ha = headersOf(a);
  const hb = headersOf(b);
  // Guess the key: the first header the two files share.
  const shared = ha.findIndex(
    (h) => h && hb.some((x) => x.toLowerCase() === h.toLowerCase()),
  );
  const guess = {
    a: Math.max(0, shared),
    b:
      shared < 0
        ? 0
        : hb.findIndex((x) => x.toLowerCase() === ha[shared].toLowerCase()),
  };
  const key = keys ?? guess;
  const pick = (patch: Partial<typeof key>) => {
    setKeys({ ...key, ...patch });
    setResult(null);
  };

  const join = () =>
    run(async () => {
      const res = joinTables(
        a!.sheets[a!.sheet].rows,
        b!.sheets[b!.sheet].rows,
        key.a,
        key.b,
        { matchedOnly, ignoreCase },
      );
      const files = await serialize(
        [{ name: "Joined", rows: res.rows }],
        out as Format,
        "joined",
      );
      setResult({ ...res, files });
    });

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <FileSide
          label={j.main}
          dropTitle={t.drop.main}
          value={a}
          onLoad={loadA}
          onChange={(s) => (setA(s), clear())}
        />
        <FileSide
          label={j.lookup}
          dropTitle={t.drop.lookup}
          value={b}
          onLoad={loadB}
          onChange={(s) => (setB(s), clear())}
        />
      </div>
      {!a && !b && <SampleLink onClick={sample} />}
      {a && b && (
        <Options
          hint={j.hint}
          actions={
            <>
              <OutputFormat
                value={out}
                onChange={(v) => (setOut(v), setResult(null))}
              />
              <RunButton busy={busy} onClick={join}>
                {j.run}
              </RunButton>
            </>
          }
        >
          <Select
            label={j.keyMain}
            value={key.a}
            onChange={(v) => pick({ a: Number(v) })}
            options={columnOptions(ha)}
          />
          <Select
            label={j.keyLookup}
            value={key.b}
            onChange={(v) => pick({ b: Number(v) })}
            options={columnOptions(hb)}
          />
          <div>
            <Check
              checked={matchedOnly}
              onChange={(v) => (setMatchedOnly(v), setResult(null))}
            >
              {j.matchedOnly}
            </Check>
            <Check
              checked={ignoreCase}
              onChange={(v) => (setIgnoreCase(v), setResult(null))}
            >
              {j.ignoreCase}
            </Check>
          </div>
        </Options>
      )}
      {error && <Notice>{error}</Notice>}
      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label={j.matched} value={n(result.matched)} tone="bg-leaf" />
            <Stat
              label={j.unmatched}
              value={n(result.unmatched)}
              tone={result.unmatched ? "bg-butter/70" : undefined}
            />
          </div>
          <Downloads files={result.files} zipName="joined.zip" />
          <Preview rows={result.rows} />
        </div>
      )}
    </div>
  );
}
