// Byte-level row index for delimited files of any size.
//
// Instead of loading a CSV into memory, we walk it in chunks and remember the
// byte offset where rows begin. Rows can then be read on demand with
// File.slice(), which is what lets the viewer open multi-gigabyte files and
// lets the splitter cut a file without ever copying it.

import type { Rows } from "./sheet.ts";

export type RowIndex = {
  /** offsets[i] is the byte where row `first + i * step` starts. */
  offsets: number[];
  first: number;
  step: number;
  totalRows: number;
  size: number;
};

const CHUNK = 8 * 1024 * 1024;
const QUOTE = 0x22;
const NEWLINE = 0x0a;

export async function bomLength(file: Blob): Promise<number> {
  const head = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  return head[0] === 0xef && head[1] === 0xbb && head[2] === 0xbf ? 3 : 0;
}

export async function scanRows(
  file: Blob,
  opts: { step?: number; first?: number; onProgress?: (fraction: number) => void } = {},
): Promise<RowIndex> {
  const step = Math.max(1, Math.floor(opts.step ?? 1));
  const first = opts.first ?? 0;
  const size = file.size;
  const offsets: number[] = [];

  const start = await bomLength(file);
  if (first === 0 && size > start) offsets.push(start);

  let row = 0;
  let inQuotes = false;
  let lastRowStart = start;

  for (let base = start; base < size; base += CHUNK) {
    const bytes = new Uint8Array(await file.slice(base, base + CHUNK).arrayBuffer());
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      if (b === QUOTE) {
        inQuotes = !inQuotes;
      } else if (b === NEWLINE && !inQuotes) {
        row++;
        lastRowStart = base + i + 1;
        if (lastRowStart < size && row >= first && (row - first) % step === 0) {
          offsets.push(lastRowStart);
        }
      }
    }
    opts.onProgress?.(Math.min(1, (base + bytes.length) / size));
  }

  const totalRows = row + (lastRowStart < size ? 1 : 0);
  return { offsets, first, step, totalRows, size };
}

/** Read `count` parsed rows starting at absolute row `start`. */
export async function readRows(
  file: Blob,
  index: RowIndex,
  start: number,
  count: number,
  delimiter?: string,
): Promise<Rows> {
  const from = Math.max(index.first, Math.min(start, index.totalRows));
  const to = Math.min(index.totalRows, from + count);
  if (to <= from) return [];
  const block = Math.floor((from - index.first) / index.step);
  const endBlock = Math.ceil((to - index.first) / index.step);
  const a = index.offsets[block];
  const b = endBlock < index.offsets.length ? index.offsets[endBlock] : index.size;
  const text = await file.slice(a, b).text();
  const Papa = (await import("papaparse")).default;
  const rows = Papa.parse<string[]>(text, { delimiter: delimiter ?? "" }).data as Rows;
  const skip = from - (index.first + block * index.step);
  return rows.slice(skip, skip + (to - from));
}

/** Sniff the delimiter and header row from the start of a file. */
export async function sniff(file: Blob): Promise<{ delimiter: string; header: string[] }> {
  const text = await file.slice(0, 256 * 1024).text();
  const Papa = (await import("papaparse")).default;
  const out = Papa.parse<string[]>(text.replace(/^﻿/, ""), { preview: 5, skipEmptyLines: true });
  return { delimiter: out.meta.delimiter || ",", header: (out.data[0] as string[]) ?? [] };
}

/** The header and first few rows of a delimited file, read from its first bytes only. */
export async function peek(file: Blob, count = 5): Promise<Rows> {
  const text = await file.slice(0, 256 * 1024).text();
  const Papa = (await import("papaparse")).default;
  return Papa.parse<string[]>(text.replace(/^\ufeff/, ""), { preview: count + 1, skipEmptyLines: true }).data as Rows;
}

export type SplitPart = { blob: Blob; rows: number };

/**
 * Cut a delimited file into parts of `rowsPerPart` data rows. Parts are Blob
 * views over the original file, so nothing is copied into memory.
 */
export async function splitDelimited(
  file: Blob,
  rowsPerPart: number,
  keepHeader: boolean,
  onProgress?: (fraction: number) => void,
): Promise<{ parts: SplitPart[]; dataRows: number }> {
  const first = keepHeader ? 1 : 0;
  const index = await scanRows(file, { step: rowsPerPart, first, onProgress });
  const dataRows = Math.max(0, index.totalRows - first);
  if (index.offsets.length === 0) return { parts: [], dataRows: 0 };

  const header = keepHeader ? file.slice(await bomLength(file), index.offsets[0]) : null;
  const parts: SplitPart[] = index.offsets.map((offset, i) => {
    const end = i + 1 < index.offsets.length ? index.offsets[i + 1] : index.size;
    const body = file.slice(offset, end);
    return {
      blob: new Blob(header ? [header, body] : [body], { type: "text/csv" }),
      rows: Math.min(rowsPerPart, dataRows - i * rowsPerPart),
    };
  });
  return { parts, dataRows };
}
