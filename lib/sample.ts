// Small built-in example files, so every tool can be tried without a file.

import { toXlsx, type Format } from "./sheet.ts";
import type { ToolDef } from "./tools.ts";

const CUSTOMERS = `id,name,email,country,plan,amount
1001,Ana Silva,ana@example.com,Brazil,Pro,49
1002,Ben Carter,ben@example.com,USA,Free,0
1003,Chloe Martin,chloe@example.com,France,Pro,49
1004,Dev Patel , dev@example.com,India,Team,199
1002,Ben Carter,BEN@example.com,USA,Free,0
,,,,,
1005,Emma Schulz,emma@example.com,Germany,Free,0
1006,Farid  Khan,farid@example.com,India,Pro,49
1007,Grace Lee,grace@example.com,USA,Team,199
1003,Chloe Martin,chloe@example.com,France,Pro,49
1008,Hugo Costa,,Brazil,Free,0
1009,Ines Garcia,ines@example.com,Spain,Pro,49
1010,Jonas Weber,jonas@example.com,Germany,Team,199
`;

const UPDATED = `id,name,email,country,plan,amount
1001,Ana Silva,ana@example.com,Brazil,Team,199
1002,Ben Carter,ben@example.com,USA,Free,0
1003,Chloe Martin,chloe@example.com,France,Pro,49
1005,Emma Schulz,emma.schulz@example.com,Germany,Free,0
1006,Farid Khan,farid@example.com,India,Pro,49
1007,Grace Lee,grace@example.com,USA,Team,199
1008,Hugo Costa,hugo@example.com,Brazil,Free,0
1009,Ines Garcia,ines@example.com,Spain,Pro,49
1010,Jonas Weber,jonas@example.com,Germany,Team,199
1011,Kira Novak,kira@example.com,Czechia,Pro,49
`;

const PLANS = `plan,seats,support
Free,1,Community
Pro,5,Email
Team,25,Priority
`;

const JANUARY = `order_id,customer,total,date
5001,Ana Silva,49,2026-01-04
5002,Grace Lee,199,2026-01-11
5003,Ines Garcia,49,2026-01-19
`;

const FEBRUARY = `date,order_id,total,customer,coupon
2026-02-02,5004,199,Jonas Weber,
2026-02-09,5005,49,Chloe Martin,SPRING
2026-02-21,5006,49,Farid Khan,
`;

const text = (name: string, body: string) => new File([body], name, { type: "text/plain" });
const rows = (csv: string) =>
  csv
    .trim()
    .split("\n")
    .map((line) => line.split(","));
const tsv = (csv: string) => csv.replace(/,/g, "\t");

async function workbook(name: string, sheets: [string, string][]): Promise<File> {
  const blob = await toXlsx(sheets.map(([n, csv]) => ({ name: n, rows: rows(csv) })));
  return new File([blob], name);
}

function markdown(csv: string): string {
  const [head, ...body] = rows(csv);
  const line = (r: string[]) => `| ${r.join(" | ")} |`;
  return [`# Orders`, "", line(head), line(head.map(() => "---")), ...body.map(line), ""].join("\n");
}

function html(csv: string): string {
  const [head, ...body] = rows(csv);
  const tr = (r: string[], tag: string) => `<tr>${r.map((c) => `<${tag}>${c}</${tag}>`).join("")}</tr>`;
  return `<!doctype html><title>Orders</title><h1>Orders</h1><table><thead>${tr(head, "th")}</thead><tbody>${body
    .map((r) => tr(r, "td"))
    .join("")}</tbody></table>`;
}

function json(csv: string): string {
  const [head, ...body] = rows(csv);
  return JSON.stringify(
    body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))),
    null,
    2,
  );
}

async function one(format: Format, base: string, csv: string): Promise<File> {
  switch (format) {
    case "xlsx":
      return workbook(`${base}.xlsx`, [[base, csv]]);
    case "tsv":
      return text(`${base}.tsv`, tsv(csv));
    case "json":
      return text(`${base}.json`, json(csv));
    case "md":
      return text(`${base}.md`, markdown(csv));
    case "html":
      return text(`${base}.html`, html(csv));
    default:
      return text(`${base}.csv`, csv);
  }
}

/** Example input files suited to a tool. */
export async function sampleFiles(tool: Pick<ToolDef, "kind" | "from" | "mode" | "slug">): Promise<File[]> {
  const f = tool.from;
  switch (tool.kind) {
    case "merge":
      if (tool.slug === "merge-excel-sheets") {
        return [await workbook("orders-2026.xlsx", [["January", JANUARY], ["February", FEBRUARY]])];
      }
      return [await one(f, "orders-january", JANUARY), await one(f, "orders-february", FEBRUARY)];
    case "compare":
      return [await one(f, "customers", CUSTOMERS), await one(f, "customers-updated", UPDATED)];
    case "join":
      return [await one(f, "customers", CUSTOMERS), await one(f, "plans", PLANS)];
    case "split":
      if (tool.mode === "sheets") {
        return [await workbook("orders-2026.xlsx", [["January", JANUARY], ["February", FEBRUARY]])];
      }
      return [await one(f, "customers", CUSTOMERS)];
    case "convert":
      return [await one(f, f === "md" || f === "html" ? "orders" : "customers", f === "md" || f === "html" ? JANUARY : CUSTOMERS)];
    default:
      return [await one(f, "customers", CUSTOMERS)];
  }
}
