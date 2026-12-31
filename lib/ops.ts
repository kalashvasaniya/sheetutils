// Pure table operations shared by the tools. No DOM, no I/O.

import type { Rows } from "./sheet.ts";

export type NamedTable = { name: string; rows: Rows };

export function mergeTables(
  tables: NamedTable[],
  opts: { byHeader: boolean; addSource: boolean },
): Rows {
  const filled = tables.filter((t) => t.rows.length > 0);
  if (filled.length === 0) return [];

  let headers: string[];
  let body: Rows = [];

  if (opts.byHeader) {
    // Union of all columns, in first-seen order. Matching ignores case and
    // surrounding spaces so "Email" and " email" land in the same column.
    const position = new Map<string, number>();
    headers = [];
    for (const t of filled) {
      for (const h of t.rows[0]) {
        const key = h.trim().toLowerCase();
        if (!position.has(key)) {
          position.set(key, headers.length);
          headers.push(h.trim());
        }
      }
    }
    for (const t of filled) {
      const map = t.rows[0].map((h) => position.get(h.trim().toLowerCase())!);
      for (let r = 1; r < t.rows.length; r++) {
        const out = new Array<string>(headers.length).fill("");
        const row = t.rows[r];
        for (let c = 0; c < map.length; c++) out[map[c]] = row[c] ?? "";
        if (opts.addSource) out.push(t.name);
        body.push(out);
      }
    }
  } else {
    // Stack rows as they are and keep the header from the first file only.
    headers = [...filled[0].rows[0]];
    const width = Math.max(...filled.map((t) => t.rows[0].length));
    while (headers.length < width) headers.push(`column_${headers.length + 1}`);
    for (const t of filled) {
      for (let r = 1; r < t.rows.length; r++) {
        const out = [...t.rows[r]];
        while (out.length < width) out.push("");
        if (opts.addSource) out.push(t.name);
        body.push(out);
      }
    }
  }

  if (opts.addSource) headers = [...headers, "source_file"];
  body = [headers, ...body];
  return body;
}

export type DedupeOptions = {
  /** Column indexes to compare. Empty means the whole row. */
  cols: number[];
  ignoreCase: boolean;
  trim: boolean;
  keep: "first" | "last";
};

export function dedupeRows(rows: Rows, opts: DedupeOptions): { rows: Rows; removed: number } {
  if (rows.length <= 1) return { rows, removed: 0 };
  const width = rows[0].length;
  const cols = opts.cols.length > 0 ? opts.cols : Array.from({ length: width }, (_, i) => i);
  const keyOf = (row: string[]) => {
    let key = "";
    for (const c of cols) {
      let v = row[c] ?? "";
      if (opts.trim) v = v.trim();
      if (opts.ignoreCase) v = v.toLowerCase();
      key += v.length + ":" + v;
    }
    return key;
  };
  const body = rows.slice(1);
  const order = opts.keep === "last" ? body.slice().reverse() : body;
  const seen = new Set<string>();
  const kept: Rows = [];
  for (const row of order) {
    const key = keyOf(row);
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(row);
  }
  if (opts.keep === "last") kept.reverse();
  return { rows: [rows[0], ...kept], removed: body.length - kept.length };
}

export type DiffItem = {
  status: "added" | "removed" | "changed";
  /** Key value, or the 1-based data row number when comparing by position. */
  key: string;
  before: string[] | null;
  after: string[] | null;
  /** Indexes into `headers` whose value changed. */
  changed: number[];
};

export type Diff = {
  headers: string[];
  items: DiffItem[];
  counts: { added: number; removed: number; changed: number; same: number };
  duplicateKeys: number;
};

/**
 * Compare two tables. With `key`, rows are paired by that column so reordered
 * rows still match. Without it, rows are paired by position.
 */
export function diffTables(a: Rows, b: Rows, key: string | null): Diff {
  const ha = (a[0] ?? []).map((h) => h.trim());
  const hb = (b[0] ?? []).map((h) => h.trim());
  const headers = [...ha];
  for (const h of hb) if (!headers.includes(h)) headers.push(h);
  const ia = headers.map((h) => ha.indexOf(h));
  const ib = headers.map((h) => hb.indexOf(h));
  const project = (row: string[], idx: number[]) => idx.map((i) => (i < 0 ? "" : (row[i] ?? "")));

  const items: DiffItem[] = [];
  const counts = { added: 0, removed: 0, changed: 0, same: 0 };
  let duplicateKeys = 0;

  const compare = (id: string, ra: string[] | null, rb: string[] | null) => {
    if (ra && rb) {
      const changed: number[] = [];
      for (let c = 0; c < headers.length; c++) if (ra[c] !== rb[c]) changed.push(c);
      if (changed.length === 0) counts.same++;
      else {
        counts.changed++;
        items.push({ status: "changed", key: id, before: ra, after: rb, changed });
      }
    } else if (ra) {
      counts.removed++;
      items.push({ status: "removed", key: id, before: ra, after: null, changed: [] });
    } else if (rb) {
      counts.added++;
      items.push({ status: "added", key: id, before: null, after: rb, changed: [] });
    }
  };

  if (key === null) {
    const n = Math.max(a.length, b.length);
    for (let r = 1; r < n; r++) {
      compare(String(r), a[r] ? project(a[r], ia) : null, b[r] ? project(b[r], ib) : null);
    }
  } else {
    const ka = ha.indexOf(key);
    const kb = hb.indexOf(key);
    if (ka < 0 || kb < 0) throw new Error(`Both files need a "${key}" column to match rows on.`);
    const right = new Map<string, string[]>();
    for (let r = 1; r < b.length; r++) {
      const id = b[r][kb] ?? "";
      if (right.has(id)) duplicateKeys++;
      else right.set(id, b[r]);
    }
    const seen = new Set<string>();
    for (let r = 1; r < a.length; r++) {
      const id = a[r][ka] ?? "";
      if (seen.has(id)) {
        duplicateKeys++;
        continue;
      }
      seen.add(id);
      const match = right.get(id);
      compare(id, project(a[r], ia), match ? project(match, ib) : null);
    }
    for (const [id, row] of right) {
      if (!seen.has(id)) compare(id, null, project(row, ib));
    }
  }

  return { headers, items, counts, duplicateKeys };
}

/** Flatten a diff into a table that can be saved as a report. */
export function diffReport(diff: Diff, keyLabel: string): Rows {
  const out: Rows = [["status", keyLabel, ...diff.headers]];
  for (const item of diff.items) {
    const cells = diff.headers.map((_, c) => {
      const before = item.before?.[c] ?? "";
      const after = item.after?.[c] ?? "";
      if (item.status === "changed" && item.changed.includes(c)) return `${before} → ${after}`;
      return item.after ? after : before;
    });
    out.push([item.status, item.key, ...cells]);
  }
  return out;
}

export function splitRows(rows: Rows, perPart: number, keepHeader: boolean): Rows[] {
  const header = keepHeader ? rows[0] : null;
  const body = keepHeader ? rows.slice(1) : rows;
  const parts: Rows[] = [];
  for (let i = 0; i < body.length; i += perPart) {
    const chunk = body.slice(i, i + perPart);
    parts.push(header ? [header, ...chunk] : chunk);
  }
  return parts;
}

// ---------------------------------------------------------------- transforms

const NUM = /^-?\d+(\.\d+)?$/;

function compareCells(a: string, b: string): number {
  if (NUM.test(a) && NUM.test(b)) return Number(a) - Number(b);
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

export type SortKey = { col: number; dir: "asc" | "desc" };

/** Sort data rows. Numbers sort numerically and blank cells always go last. */
export function sortRows(rows: Rows, keys: SortKey[]): Rows {
  if (rows.length <= 2 || keys.length === 0) return rows;
  const body = rows.slice(1);
  body.sort((x, y) => {
    for (const k of keys) {
      const a = x[k.col] ?? "";
      const b = y[k.col] ?? "";
      if (a === b) continue;
      if (a === "") return 1;
      if (b === "") return -1;
      const c = compareCells(a, b);
      if (c !== 0) return k.dir === "asc" ? c : -c;
    }
    return 0;
  });
  return [rows[0], ...body];
}

export type FilterOp =
  | "contains"
  | "notContains"
  | "equals"
  | "notEquals"
  | "startsWith"
  | "endsWith"
  | "empty"
  | "notEmpty"
  | "greater"
  | "less"
  | "regex";

export type FilterOptions = {
  /** Column index, or -1 to test every column. */
  col: number;
  op: FilterOp;
  value: string;
  caseSensitive: boolean;
};

export function filterRows(rows: Rows, o: FilterOptions): Rows {
  if (rows.length <= 1) return rows;
  const fold = (v: string) => (o.caseSensitive ? v : v.toLowerCase());
  const needle = fold(o.value);
  const pattern = o.op === "regex" ? new RegExp(o.value, o.caseSensitive ? "" : "i") : null;
  const limit = Number(o.value);
  const test = (raw: string): boolean => {
    const v = fold(raw);
    switch (o.op) {
      case "contains":
        return v.includes(needle);
      case "notContains":
        return !v.includes(needle);
      case "equals":
        return v === needle;
      case "notEquals":
        return v !== needle;
      case "startsWith":
        return v.startsWith(needle);
      case "endsWith":
        return v.endsWith(needle);
      case "empty":
        return raw.trim() === "";
      case "notEmpty":
        return raw.trim() !== "";
      case "greater":
        return raw.trim() !== "" && Number(raw) > limit;
      case "less":
        return raw.trim() !== "" && Number(raw) < limit;
      case "regex":
        return pattern!.test(raw);
    }
  };
  // Negative tests must hold for every cell, positive ones for any cell.
  const all = o.op === "notContains" || o.op === "notEquals" || o.op === "empty";
  const body = rows.slice(1).filter((r) => {
    if (o.col >= 0) return test(r[o.col] ?? "");
    const cells = rows[0].map((_, c) => r[c] ?? "");
    return all ? cells.every(test) : cells.some(test);
  });
  return [rows[0], ...body];
}

/** Keep the given columns, in the given order, optionally renaming them. */
export function pickColumns(rows: Rows, order: number[], names: Record<number, string> = {}): Rows {
  return rows.map((r, i) => order.map((c) => (i === 0 ? names[c]?.trim() || r[c] || "" : (r[c] ?? ""))));
}

export type CleanOptions = { trim: boolean; collapse: boolean; emptyRows: boolean; emptyCols: boolean };

export function cleanRows(rows: Rows, o: CleanOptions): { rows: Rows; changed: number } {
  let changed = 0;
  let out = rows.map((r) =>
    r.map((cell) => {
      let v = cell;
      if (o.trim) v = v.trim();
      if (o.collapse) v = v.replace(/[ \t ]{2,}/g, " ");
      if (v !== cell) changed++;
      return v;
    }),
  );
  if (o.emptyRows) {
    const kept = out.filter((r, i) => i === 0 || r.some((c) => c.trim() !== ""));
    changed += out.length - kept.length;
    out = kept;
  }
  if (o.emptyCols && out.length > 0) {
    const width = Math.max(...out.map((r) => r.length));
    const keep: number[] = [];
    for (let c = 0; c < width; c++) {
      if (out.some((r, i) => i > 0 && (r[c] ?? "").trim() !== "")) keep.push(c);
    }
    if (keep.length < width && keep.length > 0) {
      changed += width - keep.length;
      out = out.map((r) => keep.map((c) => r[c] ?? ""));
    }
  }
  return { rows: out, changed };
}

export function transposeRows(rows: Rows): Rows {
  const width = rows.reduce((n, r) => Math.max(n, r.length), 0);
  return Array.from({ length: width }, (_, c) => rows.map((r) => r[c] ?? ""));
}

export type ReplaceOptions = {
  find: string;
  replace: string;
  /** Column index, or -1 for every column. */
  col: number;
  regex: boolean;
  caseSensitive: boolean;
  wholeCell: boolean;
};

export function replaceInRows(rows: Rows, o: ReplaceOptions): { rows: Rows; changed: number } {
  if (o.find === "") return { rows, changed: 0 };
  const source = o.regex ? o.find : o.find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(o.wholeCell ? `^(?:${source})$` : source, o.caseSensitive ? "g" : "gi");
  // In plain-text mode "$" in the replacement must not be read as a group reference.
  const replacement = o.regex ? o.replace : o.replace.replace(/\$/g, "$$$$");
  let changed = 0;
  const out = rows.map((r, i) =>
    i === 0
      ? r
      : r.map((cell, c) => {
          if (o.col >= 0 && c !== o.col) return cell;
          const next = cell.replace(pattern, replacement);
          if (next !== cell) changed++;
          return next;
        }),
  );
  return { rows: out, changed };
}

/** Pick `n` random data rows, keeping their original order. */
export function sampleRows(rows: Rows, n: number, random: () => number = Math.random): Rows {
  const body = rows.slice(1);
  if (n >= body.length) return rows;
  const index = body.map((_, i) => i);
  for (let i = index.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [index[i], index[j]] = [index[j], index[i]];
  }
  const picked = index.slice(0, Math.max(0, n)).sort((a, b) => a - b);
  return [rows[0], ...picked.map((i) => body[i])];
}

export function shuffleRows(rows: Rows, random: () => number = Math.random): Rows {
  const body = rows.slice(1);
  for (let i = body.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [body[i], body[j]] = [body[j], body[i]];
  }
  return rows.length ? [rows[0], ...body] : rows;
}

/** One table per distinct value in a column, in first-seen order. */
export function splitByColumn(rows: Rows, col: number): { value: string; rows: Rows }[] {
  const groups = new Map<string, Rows>();
  for (const r of rows.slice(1)) {
    const value = r[col] ?? "";
    let g = groups.get(value);
    if (!g) groups.set(value, (g = [rows[0]]));
    g.push(r);
  }
  return Array.from(groups, ([value, rows]) => ({ value, rows }));
}

/**
 * Look up each row of `a` in `b` by key and append b's other columns, like
 * VLOOKUP. When a key appears more than once in `b`, the first match wins.
 */
export function joinTables(
  a: Rows,
  b: Rows,
  keyA: number,
  keyB: number,
  opts: { matchedOnly: boolean; ignoreCase: boolean },
): { rows: Rows; matched: number; unmatched: number } {
  const norm = (v: string) => (opts.ignoreCase ? v.trim().toLowerCase() : v.trim());
  const extra = (b[0] ?? []).map((_, i) => i).filter((i) => i !== keyB);
  const lookup = new Map<string, string[]>();
  for (const r of b.slice(1)) {
    const k = norm(r[keyB] ?? "");
    if (!lookup.has(k)) lookup.set(k, r);
  }
  const taken = new Set((a[0] ?? []).map((h) => h.trim().toLowerCase()));
  const header = [
    ...(a[0] ?? []),
    ...extra.map((i) => {
      const h = b[0][i] ?? "";
      return taken.has(h.trim().toLowerCase()) ? `${h}_2` : h;
    }),
  ];
  const width = (a[0] ?? []).length;
  const out: Rows = [header];
  let matched = 0;
  let unmatched = 0;
  for (const r of a.slice(1)) {
    const hit = lookup.get(norm(r[keyA] ?? ""));
    if (hit) matched++;
    else unmatched++;
    if (!hit && opts.matchedOnly) continue;
    const left = Array.from({ length: width }, (_, i) => r[i] ?? "");
    out.push([...left, ...extra.map((i) => (hit ? (hit[i] ?? "") : ""))]);
  }
  return { rows: out, matched, unmatched };
}
