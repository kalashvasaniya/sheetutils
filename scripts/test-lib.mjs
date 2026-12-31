// Smoke tests for the processing core. Run with: npm test
import assert from "node:assert/strict";
import { readSheets, serialize, parseJson, typed, zipFiles } from "../lib/sheet.ts";
import { scanRows, readRows, splitDelimited, sniff } from "../lib/scan.ts";
import { mergeTables, dedupeRows, diffTables, diffReport, splitRows } from "../lib/ops.ts";

const f = (name, text) => new File([text], name);

// --- read / write round trips
const csv = 'id,name,note\r\n001,"Ann, A.","line1\nline2"\r\n2,Bob,é\r\n';
const [sheet] = await readSheets(f("a.csv", csv));
assert.deepEqual(sheet.rows, [
  ["id", "name", "note"],
  ["001", "Ann, A.", "line1\nline2"],
  ["2", "Bob", "é"],
]);

const [xlsx] = await serialize([sheet], "xlsx", "a");
const back = await readSheets(new File([xlsx.blob], "a.xlsx"));
assert.deepEqual(back[0].rows, sheet.rows, "xlsx round trip keeps leading zeros");

const [json] = await serialize([sheet], "json", "a");
const parsed = JSON.parse(await json.blob.text());
assert.equal(parsed[0].id, "001");
assert.equal(parsed[1].id, 2);
assert.deepEqual((await readSheets(new File([json.blob], "a.json")))[0].rows, sheet.rows);

const [tsv] = await serialize([sheet], "tsv", "a");
assert.deepEqual((await readSheets(new File([tsv.blob], "a.tsv")))[0].rows, sheet.rows);
const [csvOut] = await serialize([sheet], "csv", "a");
assert.equal(new Uint8Array(await csvOut.blob.arrayBuffer())[0], 0xef, "BOM added for non-ASCII");

assert.deepEqual(parseJson('[{"a":{"b":1},"c":[1,2]},{"d":null}]')[0].rows, [
  ["a.b", "c", "d"],
  ["1", "[1,2]", ""],
  ["", "", ""],
]);
assert.equal(parseJson('{"data":[{"x":1}],"total":1}')[0].rows[1][0], "1");
assert.equal(typed("00123"), "00123");
assert.equal(typed("12.50"), 12.5);
assert.equal(typed("1234567890123456789"), "1234567890123456789");

const zipped = await zipFiles([csvOut, { name: "a.csv", blob: csvOut.blob }]);
assert.ok(zipped.size > 0);

// --- byte scanner
const lines = ["h1,h2"];
for (let i = 0; i < 1000; i++) {
  lines.push(i % 7 === 0 ? `${i},"multi\nline ""q"" ${i}"` : `${i},v${i}`);
}
const variants = [
  ["trailing newline", lines.join("\n") + "\n"],
  ["no trailing newline", lines.join("\r\n")],
  ["bom", "﻿" + lines.join("\n")],
];
for (const [label, text] of variants) {
  const file = f("big.csv", text);
  const idx = await scanRows(file, { step: 64 });
  assert.equal(idx.totalRows, 1001, label);
  const rows = await readRows(file, idx, 498, 5, ",");
  assert.deepEqual(rows.map((r) => r[0]), ["497", "498", "499", "500", "501"], label);
  assert.deepEqual(await readRows(file, idx, 0, 1, ","), [["h1", "h2"]], label);
  const tail = await readRows(file, idx, 1000, 50, ",");
  assert.equal(tail.length, 1, label);
  assert.equal(tail[0][0], "999", label);

  const { parts, dataRows } = await splitDelimited(file, 300, true);
  assert.equal(dataRows, 1000, label);
  assert.deepEqual(parts.map((p) => p.rows), [300, 300, 300, 100], label);
  let n = 0;
  for (const p of parts) {
    const [s] = await readSheets(new File([p.blob], "p.csv"));
    assert.deepEqual(s.rows[0], ["h1", "h2"], label);
    assert.equal(s.rows[1][0], String(n), label);
    n += s.rows.length - 1;
  }
  assert.equal(n, 1000, label);
  const noHeader = await splitDelimited(file, 500, false);
  assert.deepEqual(noHeader.parts.map((p) => p.rows), [500, 500, 1], label);
}
assert.equal((await scanRows(f("e.csv", ""))).totalRows, 0);
assert.equal((await splitDelimited(f("h.csv", "a,b\n"), 10, true)).parts.length, 0);
assert.equal((await sniff(f("s.csv", "a;b\n1;2\n"))).delimiter, ";");

// --- ops
const merged = mergeTables(
  [
    { name: "a.csv", rows: [["id", "Email"], ["1", "a@x"]] },
    { name: "b.csv", rows: [[" email", "city"], ["b@x", "Pune"]] },
  ],
  { byHeader: true, addSource: true },
);
assert.deepEqual(merged, [
  ["id", "Email", "city", "source_file"],
  ["1", "a@x", "", "a.csv"],
  ["", "b@x", "Pune", "b.csv"],
]);
assert.deepEqual(
  mergeTables(
    [
      { name: "a", rows: [["x"], ["1"]] },
      { name: "b", rows: [["y", "z"], ["2", "3"]] },
    ],
    { byHeader: false, addSource: false },
  ),
  [["x", "column_2"], ["1", ""], ["2", "3"]],
);

const d = dedupeRows([["e", "n"], ["A@x ", "1"], ["a@x", "2"], ["b@x", "3"]], {
  cols: [0],
  ignoreCase: true,
  trim: true,
  keep: "last",
});
assert.deepEqual(d, { rows: [["e", "n"], ["a@x", "2"], ["b@x", "3"]], removed: 1 });
assert.equal(
  dedupeRows([["a", "b"], ["ab", ""], ["a", "b"]], { cols: [], ignoreCase: false, trim: false, keep: "first" }).removed,
  0,
);

const A = [["id", "name", "qty"], ["1", "pen", "5"], ["2", "ink", "1"], ["3", "pad", "9"]];
const B = [["id", "qty", "name"], ["3", "9", "pad"], ["1", "6", "pen"], ["4", "2", "cap"]];
const diff = diffTables(A, B, "id");
assert.deepEqual(diff.counts, { added: 1, removed: 1, changed: 1, same: 1 });
assert.deepEqual(diffReport(diff, "id")[1], ["changed", "1", "1", "pen", "5 → 6"]);
assert.deepEqual(diffTables(A, A, null).counts, { added: 0, removed: 0, changed: 0, same: 3 });
assert.equal(diffTables(A, A.slice(0, 3), null).counts.removed, 1);
assert.deepEqual(splitRows(A, 2, true).map((p) => p.length), [3, 2]);

// --- transforms and extra formats
{
  const ops = await import("../lib/ops.ts");
  const { toMarkdown, parseMarkdown, toSql, toXml, toHtml } = await import("../lib/sheet.ts");
  const T = [
    ["name", "qty", "city"],
    ["pen", "10", "Pune"],
    ["ink", "9", ""],
    ["Pad", "", "Goa"],
    ["cap", "100", "Pune"],
  ];
  const col = (rows, c) => rows.map((r) => r[c]);

  assert.deepEqual(col(ops.sortRows(T, [{ col: 1, dir: "asc" }]), 1), ["qty", "9", "10", "100", ""]);
  assert.deepEqual(col(ops.sortRows(T, [{ col: 1, dir: "desc" }]), 1), ["qty", "100", "10", "9", ""]);
  assert.deepEqual(
    col(ops.sortRows(T, [{ col: 2, dir: "asc" }, { col: 0, dir: "desc" }]), 0),
    ["name", "Pad", "pen", "cap", "ink"],
  );
  assert.equal(ops.filterRows(T, { col: 2, op: "equals", value: "pune", caseSensitive: false }).length, 3);
  assert.deepEqual(col(ops.filterRows(T, { col: 1, op: "greater", value: "9", caseSensitive: false }), 0), ["name", "pen", "cap"]);
  assert.deepEqual(col(ops.filterRows(T, { col: -1, op: "contains", value: "p", caseSensitive: true }), 0), ["name", "pen", "cap"]);
  assert.deepEqual(col(ops.filterRows(T, { col: 2, op: "empty", value: "", caseSensitive: false }), 0), ["name", "ink"]);
  assert.equal(ops.filterRows(T, { col: 0, op: "regex", value: "^p", caseSensitive: false }).length, 3);
  assert.deepEqual(ops.pickColumns(T, [2, 0], { 2: "town" })[0], ["town", "name"]);
  assert.deepEqual(ops.pickColumns(T, [2, 0])[1], ["Pune", "pen"]);
  const cleaned = ops.cleanRows(
    [["a", "b", "c"], [" x  y ", "", ""], ["", " ", ""], ["z", "", ""]],
    { trim: true, collapse: true, emptyRows: true, emptyCols: true },
  );
  assert.deepEqual(cleaned.rows, [["a"], ["x y"], ["z"]]);
  assert.deepEqual(ops.transposeRows([["a", "b"], ["1", "2"], ["3"]]), [["a", "1", "3"], ["b", "2", ""]]);
  const rep = ops.replaceInRows(T, { find: "pune", replace: "$1 Mumbai", col: -1, regex: false, caseSensitive: false, wholeCell: true });
  assert.equal(rep.changed, 2);
  assert.equal(rep.rows[1][2], "$1 Mumbai");
  assert.equal(
    ops.replaceInRows(T, { find: "(\\d)0", replace: "$1.0", col: 1, regex: true, caseSensitive: true, wholeCell: false }).rows[4][1],
    "1.00",
  );
  assert.equal(ops.replaceInRows(T, { find: "a.c", replace: "x", col: -1, regex: false, caseSensitive: true, wholeCell: false }).changed, 0);
  assert.equal(ops.sampleRows(T, 2).length, 3);
  assert.deepEqual(ops.sampleRows(T, 99), T);
  assert.deepEqual(col(ops.shuffleRows(T), 0).sort(), col(T, 0).sort());
  assert.deepEqual(ops.splitByColumn(T, 2).map((g) => [g.value, g.rows.length]), [["Pune", 3], ["", 2], ["Goa", 2]]);
  const joined = ops.joinTables(T, [["City", "name", "state"], ["pune", "x", "MH"], ["Pune", "y", "dup"]], 2, 0, {
    matchedOnly: false,
    ignoreCase: true,
  });
  assert.deepEqual(joined.rows[0], ["name", "qty", "city", "name_2", "state"]);
  assert.deepEqual(joined.rows[1], ["pen", "10", "Pune", "x", "MH"]);
  assert.deepEqual([joined.matched, joined.unmatched, joined.rows.length], [2, 2, 5]);
  assert.equal(ops.joinTables(T, [["c"], ["Goa"]], 2, 0, { matchedOnly: true, ignoreCase: false }).rows.length, 2);

  const md = toMarkdown([["a", "b"], ["x|y", "l1\nl2"]]);
  assert.equal(md, "| a | b |\n| --- | --- |\n| x\\|y | l1<br>l2 |\n");
  assert.deepEqual(parseMarkdown(md)[0].rows, [["a", "b"], ["x|y", "l1\nl2"]]);
  assert.equal(parseMarkdown("intro\n\n|a|\n|-|\n|1|\n\ntext\n\n|b|\n|:-:|\n|2|\n").length, 2);
  const sql = toSql([{ name: "s", rows: [["Id", "Unit Price", "note"], ["1", "2.5", "it's"], ["2", "", ""]] }], "My Orders");
  assert.match(sql, /CREATE TABLE my_orders \(\n  id INTEGER,\n  unit_price REAL,\n  note TEXT\n\);/);
  assert.match(sql, /\(1, 2\.5, 'it''s'\),\n  \(2, NULL, NULL\);/);
  assert.match(
    toXml([{ name: "s", rows: [["First Name", "1st"], ["A&B", "<x>"]] }]),
    /<row>\n    <First_Name>A&amp;B<\/First_Name>\n    <_1st>&lt;x&gt;<\/_1st>\n  <\/row>/,
  );
  assert.match(toHtml([{ name: "s", rows: [["h"], ["<b>"]] }]), /<th>h<\/th>[\s\S]*<td>&lt;b&gt;<\/td>/);
}

console.log("all lib tests passed");
