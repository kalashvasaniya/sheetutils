// Static product mock-ups for the home page feature rows. They are drawn in
// HTML so they stay sharp, translate with the page and cost no image request.

import type { ReactNode } from "react";
import { fill, type Dict } from "@/lib/i18n";
import type { Group } from "@/lib/tools";
import { Window } from "@/components/tools/ToolRunner";
import { ArrowRight, FileIcon } from "./icons";

const th = "border-b border-line px-3 py-2 text-left font-semibold";
const td = "px-3 py-1.5 text-ink-soft";

function Table({
  head,
  rows,
  mark,
}: {
  head: string[];
  rows: string[][];
  mark?: (r: number, c: number) => string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white text-[0.78rem]">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-sand/70">
            {head.map((h) => (
              <th key={h} className={th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-b border-line/60 last:border-0">
              {r.map((cell, ci) => (
                <td
                  key={ci}
                  className={`${td} whitespace-nowrap ${mark?.(ri, ci) ?? ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Chip = ({ name, meta }: { name: string; meta: string }) => (
  <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2">
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sage text-olive-deep">
      <FileIcon width={14} height={14} />
    </span>
    <span className="min-w-0">
      <span className="block truncate text-[0.8rem] font-semibold">{name}</span>
      <span className="block text-[0.7rem] text-mute">{meta}</span>
    </span>
  </div>
);

const Badge = ({ tone, children }: { tone: string; children: ReactNode }) => (
  <span
    className={`rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${tone}`}
  >
    {children}
  </span>
);

export function GroupMock({ group, dict }: { group: Group; dict: Dict }) {
  const { extra, ui, tools } = dict;
  const m = extra.mock;
  const rows = (n: number) => fill(m.rows, { n: n.toLocaleString("en-US") });
  const badge = (
    <>
      <span className="hidden sm:inline">{ui.common.runsLocal} ·</span>{" "}
      {ui.common.nothingUploaded}
    </>
  );

  if (group === "combine") {
    return (
      <Window title={tools["merge-csv-files"].name} badge={badge}>
        <div className="grid items-center gap-4 p-4 sm:grid-cols-[minmax(0,13rem)_auto_1fr] sm:p-6">
          <div className="space-y-2">
            <Chip name="orders-january.csv" meta={rows(1204)} />
            <Chip name="orders-february.csv" meta={rows(1187)} />
            <Chip name="orders-march.csv" meta={rows(1342)} />
          </div>
          <ArrowRight className="nudge mx-auto rotate-90 text-olive sm:rotate-0" />
          <div className="min-w-0 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-[0.8rem] font-semibold">
                {m.merged}
              </span>
              <Badge tone="bg-leaf text-olive-deep">{rows(3733)}</Badge>
            </div>
            <Table
              head={["order_id", "customer", "total", "source_file"]}
              rows={[
                ["5001", "Ana Silva", "49", "orders-january.csv"],
                ["5002", "Grace Lee", "199", "orders-january.csv"],
                ["5004", "Jonas Weber", "199", "orders-february.csv"],
                ["5007", "Ines Garcia", "49", "orders-march.csv"],
              ]}
              mark={(_, c) => (c === 3 ? "text-mute" : "")}
            />
          </div>
        </div>
      </Window>
    );
  }

  if (group === "clean") {
    return (
      <Window title={tools["remove-duplicates-csv"].name} badge={badge}>
        <div className="space-y-3 p-4 sm:p-6">
          <div className="flex flex-wrap gap-2 text-[0.78rem]">
            {["email"].map((c) => (
              <span
                key={c}
                className="rounded-full border border-olive bg-olive px-3 py-1 text-paper"
              >
                {c}
              </span>
            ))}
            {["name", "country", "plan"].map((c) => (
              <span
                key={c}
                className="rounded-full border border-line bg-white px-3 py-1 text-ink-soft"
              >
                {c}
              </span>
            ))}
          </div>
          <Table
            head={["name", "email", "country", ""]}
            rows={[
              ["Ana Silva", "ana@example.com", "Brazil", ""],
              ["Ben Carter", "ben@example.com", "USA", ""],
              ["Ben Carter", "BEN@example.com ", "USA", m.duplicate],
              ["Chloe Martin", "chloe@example.com", "France", ""],
              ["Chloe Martin", "chloe@example.com", "France", m.duplicate],
            ]}
            mark={(r, c) =>
              r === 2 || r === 4
                ? c === 3
                  ? "bg-rose/40 text-[0.68rem] font-semibold text-[#7a2b2f]"
                  : "bg-rose/40 line-through decoration-[#b5654a]/60"
                : ""
            }
          />
          <div className="flex gap-2">
            <Badge tone="bg-rose/70 text-[#7a2b2f]">2 {m.removed}</Badge>
            <Badge tone="bg-leaf text-olive-deep">3 {m.kept}</Badge>
          </div>
        </div>
      </Window>
    );
  }

  if (group === "convert") {
    return (
      <Window title={tools["csv-to-json"].name} badge={badge}>
        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
          <div className="min-w-0 space-y-2">
            <span className="eyebrow">customers.csv</span>
            <Table
              head={["id", "name", "zip"]}
              rows={[
                ["1001", "Ana Silva", "01310"],
                ["1002", "Ben Carter", "94103"],
                ["1003", "Chloe Martin", "75011"],
              ]}
              mark={(_, c) =>
                c === 2 ? "bg-butter/50 font-medium text-ink" : ""
              }
            />
          </div>
          <div className="min-w-0 space-y-2">
            <div className="flex gap-1.5 text-[0.7rem] font-semibold">
              {["JSON", "SQL", "Markdown", "XML"].map((f, i) => (
                <span
                  key={f}
                  className={`rounded-full px-2.5 py-1 ${i === 0 ? "bg-ink text-paper" : "bg-sand text-ink-soft"}`}
                >
                  {f}
                </span>
              ))}
            </div>
            <pre className="overflow-hidden rounded-xl bg-ink p-4 font-mono text-[0.72rem] leading-5 text-paper/90">
              {`[
  {
    "id": 1001,
    "name": "Ana Silva",
    "zip": "01310"
  },
  …
]`}
            </pre>
          </div>
        </div>
      </Window>
    );
  }

  const status = {
    a: ui.compare.statusAdded,
    r: ui.compare.statusRemoved,
    c: ui.compare.statusChanged,
  };
  return (
    <Window title={tools["compare-csv-files"].name} badge={badge}>
      <div className="space-y-3 p-4 sm:p-6">
        <div className="grid grid-cols-3 gap-2 text-center">
          {(
            [
              ["1", ui.compare.added, "bg-leaf"],
              ["1", ui.compare.removed, "bg-rose/70"],
              ["2", ui.compare.changed, "bg-butter/70"],
            ] as const
          ).map(([n, label, tone]) => (
            <div key={label} className={`rounded-xl px-2 py-2.5 ${tone}`}>
              <p className="font-display text-xl tracking-[-0.03em]">{n}</p>
              <p className="truncate text-[0.68rem] text-ink-soft">{label}</p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-white text-[0.78rem]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-sand/70">
                {[ui.compare.status, "id", "name", "plan"].map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ["c", "1001", "Ana Silva", ["Pro", "Team"]],
                  ["c", "1005", "Emma Schulz", ["Free", "Pro"]],
                  ["r", "1004", "Dev Patel", "Team"],
                  ["a", "1011", "Kira Novak", "Pro"],
                ] as const
              ).map(([s, id, name, plan]) => (
                <tr key={id} className="border-b border-line/60 last:border-0">
                  <td className="px-3 py-1.5">
                    <Badge
                      tone={
                        s === "a"
                          ? "bg-leaf text-olive-deep"
                          : s === "r"
                            ? "bg-rose text-[#7a2b2f]"
                            : "bg-butter text-[#6b4e0a]"
                      }
                    >
                      {status[s]}
                    </Badge>
                  </td>
                  <td className={`${td} font-mono text-[0.72rem]`}>{id}</td>
                  <td className={`${td} whitespace-nowrap`}>{name}</td>
                  {typeof plan === "string" ? (
                    <td className={td}>{plan}</td>
                  ) : (
                    <td className="whitespace-nowrap bg-butter/40 px-3 py-1.5">
                      <span className="text-[#9a3b33] line-through decoration-1">
                        {plan[0]}
                      </span>{" "}
                      <span className="font-semibold text-olive-deep">
                        {plan[1]}
                      </span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Window>
  );
}
