// Reading and writing tabular files. Everything here runs on the user's
// device: files are parsed from memory and results are handed back as Blobs.

export type Rows = string[][];
export type Sheet = { name: string; rows: Rows };
export type Format = "csv" | "tsv" | "xlsx" | "json" | "md" | "html" | "sql" | "xml";
export type OutFile = { name: string; blob: Blob };

export const EXCEL_MAX_ROWS = 1_048_576;

const EXT: Record<string, Format> = {
  csv: "csv",
  txt: "csv",
  tsv: "tsv",
  tab: "tsv",
  xlsx: "xlsx",
  xls: "xlsx",
  xlsm: "xlsx",
  xlsb: "xlsx",
  ods: "xlsx",
  json: "json",
  md: "md",
  markdown: "md",
  html: "html",
  htm: "html",
};

/** Formats that can be read. SQL and XML are output only. */
export const READABLE: Format[] = ["csv", "tsv", "xlsx", "json", "md", "html"];

export const ACCEPT: Record<Format | "any" | "table", string> = {
  md: ".md,.markdown,.txt",
  html: ".html,.htm",
  sql: "",
  xml: "",
  csv: ".csv,.txt",
  tsv: ".tsv,.tab,.txt",
  xlsx: ".xlsx,.xls,.xlsm,.xlsb,.ods",
  json: ".json",
  table: ".csv,.tsv,.tab,.txt,.xlsx,.xls,.xlsm,.xlsb,.ods",
  any: ".csv,.tsv,.tab,.txt,.xlsx,.xls,.xlsm,.xlsb,.ods,.json",
};

export const FORMAT_LABEL: Record<Format, string> = {
  md: "Markdown",
  html: "HTML",
  sql: "SQL",
  xml: "XML",
  csv: "CSV",
  tsv: "TSV",
  xlsx: "Excel",
  json: "JSON",
};

export function extOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i < 0 ? "" : name.slice(i + 1).toLowerCase();
}

export function formatOf(name: string): Format | null {
  return EXT[extOf(name)] ?? null;
}

export function baseName(name: string): string {
  const i = name.lastIndexOf(".");
  return i <= 0 ? name : name.slice(0, i);
}

function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

export async function parseDelimited(text: string, delimiter?: string): Promise<Rows> {
  const Papa = (await import("papaparse")).default;
  const out = Papa.parse<string[]>(stripBom(text), {
    delimiter: delimiter ?? "",
    skipEmptyLines: true,
  });
  return out.data as Rows;
}

function cellText(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

function flatten(obj: Record<string, unknown>, prefix = "", into: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      flatten(v as Record<string, unknown>, key, into);
    } else {
      into[key] = cellText(v);
    }
  }
  return into;
}

function recordsToRows(items: unknown[]): Rows {
  if (items.every((r) => Array.isArray(r))) {
    return (items as unknown[][]).map((r) => r.map(cellText));
  }
  const flat = items.map((r) =>
    r && typeof r === "object" && !Array.isArray(r)
      ? flatten(r as Record<string, unknown>)
      : { value: cellText(r) },
  );
  const headers: string[] = [];
  const seen = new Set<string>();
  for (const r of flat) {
    for (const k of Object.keys(r)) {
      if (!seen.has(k)) {
        seen.add(k);
        headers.push(k);
      }
    }
  }
  return [headers, ...flat.map((r) => headers.map((h) => r[h] ?? ""))];
}

export function parseJson(text: string): Sheet[] {
  const data: unknown = JSON.parse(stripBom(text));
  if (Array.isArray(data)) return [{ name: "Sheet1", rows: recordsToRows(data) }];
  if (data && typeof data === "object") {
    const entries = Object.entries(data as Record<string, unknown>);
    const arrays = entries.filter(([, v]) => Array.isArray(v));
    // { "Sheet1": [...], "Sheet2": [...] } round-trips to one sheet per key.
    if (arrays.length > 0 && arrays.length === entries.length) {
      return arrays.map(([name, v]) => ({ name, rows: recordsToRows(v as unknown[]) }));
    }
    // { "data": [...], "meta": ... } - take the one array that holds the records.
    if (arrays.length === 1) {
      return [{ name: arrays[0][0], rows: recordsToRows(arrays[0][1] as unknown[]) }];
    }
    return [{ name: "Sheet1", rows: recordsToRows([data]) }];
  }
  throw new Error("This JSON file does not contain a list of records.");
}

/** Parse GitHub-style pipe tables. Each table in the text becomes a sheet. */
export function parseMarkdown(text: string): Sheet[] {
  const tables: Rows[] = [];
  let current: Rows | null = null;
  for (const raw of stripBom(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line.includes("|")) {
      current = null;
      continue;
    }
    const cells = line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split(/(?<!\\)\|/)
      .map((c) => c.trim().replace(/\\\|/g, "|").replace(/<br\s*\/?>/gi, "\n"));
    if (cells.every((c) => /^:?-{1,}:?$/.test(c))) continue; // the |---|---| divider
    if (!current) {
      current = [];
      tables.push(current);
    }
    current.push(cells);
  }
  if (tables.length === 0) throw new Error("No Markdown table found in this file.");
  return tables.map((rows, i) => ({ name: `Table ${i + 1}`, rows }));
}

/** Read every <table> in an HTML document. Browser only (needs DOMParser). */
export function parseHtml(text: string): Sheet[] {
  if (typeof DOMParser === "undefined") throw new Error("HTML files can only be read in a browser.");
  const doc = new DOMParser().parseFromString(text, "text/html");
  const sheets: Sheet[] = [];
  doc.querySelectorAll("table").forEach((table, i) => {
    const rows: Rows = [];
    table.querySelectorAll("tr").forEach((tr) => {
      const cells = Array.from(tr.querySelectorAll("th,td")).map((c) =>
        (c.textContent ?? "").replace(/\s+/g, " ").trim(),
      );
      if (cells.length) rows.push(cells);
    });
    if (rows.length) sheets.push({ name: table.caption?.textContent?.trim() || `Table ${i + 1}`, rows });
  });
  if (sheets.length === 0) throw new Error("No table found in this HTML file.");
  return sheets;
}

export async function readSheets(file: File): Promise<Sheet[]> {
  const format = formatOf(file.name);
  if (!format || !READABLE.includes(format)) {
    throw new Error(`${file.name}: unsupported file type.`);
  }
  if (format === "xlsx") {
    const XLSX = await import("xlsx");
    const wb = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
    const sheets = wb.SheetNames.map((name) => ({
      name,
      rows: (
        XLSX.utils.sheet_to_json(wb.Sheets[name], {
          header: 1,
          raw: false,
          defval: "",
          blankrows: false,
          dateNF: "yyyy-mm-dd",
        }) as unknown[][]
      ).map((r) => r.map(cellText)),
    }));
    if (sheets.length === 0) throw new Error(`${file.name}: this workbook has no sheets.`);
    return sheets;
  }
  const text = await file.text();
  if (format === "md" || format === "html") {
    try {
      return format === "md" ? parseMarkdown(text) : parseHtml(text);
    } catch (e) {
      throw new Error(`${file.name}: ${e instanceof Error ? e.message : "could not read tables"}`);
    }
  }
  if (format === "json") {
    try {
      return parseJson(text);
    } catch (e) {
      throw new Error(`${file.name}: ${e instanceof Error ? e.message : "invalid JSON"}`);
    }
  }
  const rows = await parseDelimited(text, format === "tsv" ? "\t" : undefined);
  return [{ name: baseName(file.name), rows }];
}

// Only plain numbers become numeric cells. Values with leading zeros (ZIP
// codes, phone numbers) and long IDs stay text so Excel cannot mangle them.
const NUMERIC = /^-?(0|[1-9]\d*)(\.\d+)?$/;
export function typed(value: string): string | number {
  if (value.length <= 15 && NUMERIC.test(value)) return Number(value);
  return value;
}

export function uniqueHeaders(headers: string[]): string[] {
  const seen = new Map<string, number>();
  return headers.map((h, i) => {
    const name = h.trim() || `column_${i + 1}`;
    const n = (seen.get(name) ?? 0) + 1;
    seen.set(name, n);
    return n === 1 ? name : `${name}_${n}`;
  });
}

export async function toDelimited(rows: Rows, delimiter = ","): Promise<Blob> {
  const Papa = (await import("papaparse")).default;
  const text = Papa.unparse(rows, { delimiter, newline: "\r\n" });
  // Excel only reads UTF-8 correctly with a byte order mark, so add one when
  // the data actually contains non-ASCII characters.
  const bom = /[^\x00-\x7f]/.test(text) ? "﻿" : "";
  return new Blob([bom, text], {
    type: delimiter === "\t" ? "text/tab-separated-values" : "text/csv",
  });
}

function sheetNames(sheets: Sheet[]): string[] {
  const used = new Set<string>();
  return sheets.map((s, i) => {
    const base = (s.name.replace(/[\[\]:*?/\\]/g, " ").trim() || `Sheet${i + 1}`).slice(0, 31);
    let name = base;
    for (let n = 2; used.has(name.toLowerCase()); n++) {
      const suffix = ` (${n})`;
      name = base.slice(0, 31 - suffix.length) + suffix;
    }
    used.add(name.toLowerCase());
    return name;
  });
}

export async function toXlsx(sheets: Sheet[]): Promise<Blob> {
  for (const s of sheets) {
    if (s.rows.length > EXCEL_MAX_ROWS) {
      throw new Error(
        `"${s.name}" has ${s.rows.length.toLocaleString("en-US")} rows, more than Excel's limit of 1,048,576. Split it first or export as CSV.`,
      );
    }
  }
  const XLSX = await import("xlsx");
  const wb = XLSX.utils.book_new();
  const names = sheetNames(sheets);
  sheets.forEach((s, i) => {
    const ws = XLSX.utils.aoa_to_sheet(s.rows.map((r) => r.map(typed)));
    XLSX.utils.book_append_sheet(wb, ws, names[i]);
  });
  const data = XLSX.write(wb, { type: "array", bookType: "xlsx", compression: true });
  return new Blob([data], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}

export function rowsToRecords(rows: Rows): Record<string, string | number>[] {
  if (rows.length === 0) return [];
  const headers = uniqueHeaders(rows[0]);
  return rows.slice(1).map((r) => {
    const rec: Record<string, string | number> = {};
    headers.forEach((h, i) => {
      rec[h] = typed(r[i] ?? "");
    });
    return rec;
  });
}

export function toJson(sheets: Sheet[]): Blob {
  const data =
    sheets.length === 1
      ? rowsToRecords(sheets[0].rows)
      : Object.fromEntries(sheets.map((s) => [s.name, rowsToRecords(s.rows)]));
  return new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
}

const blob = (text: string, type: string) => new Blob([text], { type });

export function toMarkdown(rows: Rows): string {
  if (rows.length === 0) return "";
  const width = Math.max(...rows.map((r) => r.length));
  const cell = (v: string) => (v ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
  const line = (r: string[]) => `| ${Array.from({ length: width }, (_, i) => cell(r[i] ?? "")).join(" | ")} |`;
  return [line(rows[0]), `| ${Array.from({ length: width }, () => "---").join(" | ")} |`, ...rows.slice(1).map(line)].join("\n") + "\n";
}

const escapeXml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function toHtml(sheets: Sheet[]): string {
  return (
    sheets
      .map((s) => {
        const [head, ...body] = s.rows;
        const tr = (r: string[], tag: string) =>
          `    <tr>${r.map((c) => `<${tag}>${escapeXml(c ?? "")}</${tag}>`).join("")}</tr>`;
        return [
          "<table>",
          "  <thead>",
          tr(head ?? [], "th"),
          "  </thead>",
          "  <tbody>",
          ...body.map((r) => tr(r, "td")),
          "  </tbody>",
          "</table>",
        ].join("\n");
      })
      .join("\n\n") + "\n"
  );
}

/** A valid XML element name derived from a header. */
function xmlName(header: string, fallback: string): string {
  const name = header.trim().replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "");
  if (!name) return fallback;
  return /^[A-Za-z_]/.test(name) ? name : `_${name}`;
}

export function toXml(sheets: Sheet[]): string {
  const out = ['<?xml version="1.0" encoding="UTF-8"?>', "<data>"];
  for (const s of sheets) {
    const names = uniqueHeaders(s.rows[0] ?? []).map((h, i) => xmlName(h, `column_${i + 1}`));
    const pad = sheets.length > 1 ? "    " : "  ";
    if (sheets.length > 1) out.push(`  <sheet name="${escapeXml(s.name)}">`);
    for (const r of s.rows.slice(1)) {
      out.push(`${pad}<row>`);
      names.forEach((n, i) => out.push(`${pad}  <${n}>${escapeXml(r[i] ?? "")}</${n}>`));
      out.push(`${pad}</row>`);
    }
    if (sheets.length > 1) out.push("  </sheet>");
  }
  out.push("</data>");
  return out.join("\n") + "\n";
}

function sqlName(value: string, fallback: string): string {
  const name = value.trim().toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  if (!name) return fallback;
  return /^[a-z_]/.test(name) ? name : `_${name}`;
}

/** CREATE TABLE plus batched INSERT statements in portable ANSI SQL. */
export function toSql(sheets: Sheet[], base: string): string {
  const out: string[] = [];
  sheets.forEach((s, si) => {
    const table = sqlName(sheets.length > 1 ? s.name : base, `table_${si + 1}`);
    const cols = uniqueHeaders((s.rows[0] ?? []).map((h, i) => sqlName(h, `column_${i + 1}`)));
    const body = s.rows.slice(1);
    const types = cols.map((_, c) => {
      let kind = "INTEGER";
      for (const r of body) {
        const v = r[c] ?? "";
        if (v === "") continue;
        const t = typed(v);
        if (typeof t !== "number") return "TEXT";
        if (!Number.isInteger(t)) kind = "REAL";
      }
      return kind;
    });
    out.push(`CREATE TABLE ${table} (`, cols.map((c, i) => `  ${c} ${types[i]}`).join(",\n"), ");", "");
    const value = (v: string, c: number) =>
      v === "" ? "NULL" : types[c] === "TEXT" ? `'${v.replace(/'/g, "''")}'` : v;
    for (let i = 0; i < body.length; i += 500) {
      out.push(`INSERT INTO ${table} (${cols.join(", ")}) VALUES`);
      out.push(
        body
          .slice(i, i + 500)
          .map((r) => `  (${cols.map((_, c) => value(r[c] ?? "", c)).join(", ")})`)
          .join(",\n") + ";",
        "",
      );
    }
  });
  return out.join("\n");
}

export const TEXT_FORMATS: Format[] = ["csv", "tsv", "json", "md", "html", "sql", "xml"];

function safeName(name: string): string {
  return name.replace(/[\\/:*?"<>|]+/g, "-").trim() || "sheet";
}

/** Serialize sheets into one or more downloadable files of the given format. */
export async function serialize(
  sheets: Sheet[],
  format: Format,
  base: string,
  delimiter: string = format === "tsv" ? "\t" : ",",
): Promise<OutFile[]> {
  if (format === "xlsx") return [{ name: `${base}.xlsx`, blob: await toXlsx(sheets) }];
  if (format === "json") return [{ name: `${base}.json`, blob: toJson(sheets) }];
  if (format === "html") return [{ name: `${base}.html`, blob: blob(toHtml(sheets), "text/html") }];
  if (format === "xml") return [{ name: `${base}.xml`, blob: blob(toXml(sheets), "application/xml") }];
  if (format === "sql") return [{ name: `${base}.sql`, blob: blob(toSql(sheets, base), "application/sql") }];
  if (format === "md") {
    return sheets.map((s) => ({
      name: `${sheets.length === 1 ? base : `${base}-${safeName(s.name)}`}.md`,
      blob: blob(toMarkdown(s.rows), "text/markdown"),
    }));
  }
  const out: OutFile[] = [];
  for (const s of sheets) {
    const name = sheets.length === 1 ? base : `${base}-${safeName(s.name)}`;
    out.push({ name: `${name}.${format}`, blob: await toDelimited(s.rows, delimiter) });
  }
  return out;
}

export async function zipFiles(files: OutFile[]): Promise<Blob> {
  const { zip } = await import("fflate");
  const entries: Record<string, Uint8Array> = {};
  const used = new Set<string>();
  for (const f of files) {
    let name = f.name;
    for (let n = 2; used.has(name); n++) {
      name = `${baseName(f.name)} (${n}).${extOf(f.name)}`;
    }
    used.add(name);
    entries[name] = new Uint8Array(await f.blob.arrayBuffer());
  }
  const data = await new Promise<Uint8Array>((resolve, reject) =>
    zip(entries, { level: 1 }, (err, out) => (err ? reject(err) : resolve(out))),
  );
  return new Blob([data as BlobPart], { type: "application/zip" });
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
