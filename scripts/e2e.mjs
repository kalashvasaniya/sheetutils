// End-to-end test: drives every tool in headless Chrome with real files.
//
//   npm run build && npx next start -p 4317 &
//   npm run test:e2e
//
// Env: BASE (default http://localhost:4317), CHROME (path to a Chrome binary).

import assert from "node:assert/strict";
import { fixtures, launch } from "./cdp.mjs";
import { TOOLS } from "../lib/tools.ts";

const b = await launch();
const f = fixtures(b.dir);
const SAMPLE = "No file handy? Try it with sample data";
const tool = (slug) => b.open(`/${slug}`, /Drop/);

let passed = 0;
const step = async (name, fn) => {
  try {
    await fn();
    passed++;
    console.log(`ok  ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}`);
    throw e;
  }
};

try {
  // ---------------------------------------------------------------- combine
  await step("merge csv", async () => {
    await tool("merge-csv-files");
    await b.setFiles([f.a, f.b]);
    await b.waitFor("Merge files");
    await b.click("Merge files");
    const t = await b.waitFor("Merged 6 rows and 3 columns");
    assert.match(t, /Download merged\.csv/);
  });

  await step("csv files to excel sheets", async () => {
    await tool("csv-files-to-excel-sheets");
    await b.click(SAMPLE);
    await b.waitFor("orders-february.csv");
    await b.click("Merge files");
    const t = await b.waitFor("Created one workbook with 2 sheets");
    assert.match(t, /Download combined\.xlsx/);
  });

  await step("merge excel sheets", async () => {
    await tool("merge-excel-sheets");
    await b.click(SAMPLE);
    await b.waitFor("2 sheets");
    await b.click("Merge files");
    await b.waitFor("Merged 6 rows and 5 columns");
  });

  await step("split csv (streamed, 300k rows)", async () => {
    await tool("split-csv");
    await b.setFiles([f.big]);
    await b.waitFor("streamed from disk");
    await b.click("Split file");
    const t = await b.waitFor("files created");
    assert.match(t, /300,000\s+data rows\s+3\s+files created/);
    assert.match(t, /big-part-1\.csv/);
  });

  await step("split csv by column", async () => {
    await tool("split-csv-by-column");
    await b.click(SAMPLE);
    await b.waitFor("customers.csv");
    await b.setField("Column", 3);
    await b.click("Split file");
    const t = await b.waitFor("files created");
    assert.match(t, /13\s+data rows\s+7\s+files created/);
    assert.match(t, /customers-Brazil\.csv/);
    assert.match(t, /customers-blank\.csv/);
  });

  await step("split excel sheets", async () => {
    await tool("split-excel-sheets");
    await b.click(SAMPLE);
    await b.waitFor("orders-2026.xlsx");
    await b.click("Split file");
    const t = await b.waitFor("files created");
    assert.match(t, /orders-2026-January\.xlsx/);
    assert.match(t, /orders-2026-February\.xlsx/);
  });

  await step("join (vlookup)", async () => {
    await tool("join-csv-files");
    await b.click(SAMPLE);
    await b.waitFor("Join files");
    await b.click("Join files");
    const t = await b.waitFor("rows matched");
    assert.match(t, /12\s+rows matched\s+1\s+rows without a match/);
    assert.match(t, /seats/);
    assert.match(t, /Priority/);
  });

  // ------------------------------------------------------------------ clean
  await step("dedupe", async () => {
    await tool("remove-duplicates-csv");
    await b.setFiles([f.dupes]);
    await b.waitFor("Whole row");
    await b.click("email");
    await b.click("Ignore upper and lower case");
    await b.click("Remove duplicates");
    const t = await b.waitFor("2 duplicate rows removed.");
    assert.match(t, /4\s+rows before\s+2\s+rows after/);
  });

  await step("clean", async () => {
    await tool("clean-csv");
    await b.click(SAMPLE);
    await b.waitFor("Clean file");
    await b.click("Clean file");
    const t = await b.waitFor("cleaned up.");
    assert.match(t, /13\s+rows before\s+12\s+rows after/);
  });

  await step("remove empty rows keeps spacing", async () => {
    await tool("remove-empty-rows-csv");
    await b.click(SAMPLE);
    await b.waitFor("Clean file");
    await b.click("Clean file");
    await b.waitFor("1 cells, rows or columns cleaned up.");
  });

  await step("find and replace", async () => {
    await tool("find-and-replace-csv");
    await b.click(SAMPLE);
    await b.waitFor("Replace all");
    await b.setField("Find", "example.com");
    await b.setField("Replace with", "test.org");
    await b.click("Replace all");
    const t = await b.waitFor("11 cells changed.");
    assert.match(t, /ana@test\.org/);
  });

  await step("filter", async () => {
    await tool("filter-csv");
    await b.click(SAMPLE);
    await b.waitFor("Filter rows");
    await b.setField("Keep rows where", 4);
    await b.setField("Value", "pro");
    await b.click("Filter rows");
    await b.waitFor("5 rows matched and were kept.");
  });

  await step("sort", async () => {
    await tool("sort-csv");
    await b.click(SAMPLE);
    await b.waitFor("Sort rows");
    await b.setField("Sort by", 5);
    await b.click("Sort rows");
    const t = await b.waitFor("13 rows sorted.");
    assert.ok(t.indexOf("Ben Carter") < t.indexOf("Dev Patel"), "0 sorts before 199");
  });

  await step("columns", async () => {
    await tool("remove-columns-csv");
    await b.click(SAMPLE);
    await b.waitFor("Apply changes");
    await b.js(`document.querySelector('main input[type=checkbox][aria-label="email"]').click()`);
    await b.click("Apply changes");
    const t = await b.waitFor("5 columns kept.");
    assert.doesNotMatch(t.split("5 columns kept.")[1], /ana@example\.com/);
  });

  await step("transpose", async () => {
    await tool("transpose-csv");
    await b.click(SAMPLE);
    await b.waitFor("Transpose");
    await b.click("Transpose");
    await b.waitFor("Rows and columns swapped.");
  });

  await step("sample and shuffle", async () => {
    await tool("random-sample-csv");
    await b.click(SAMPLE);
    await b.waitFor("Take sample");
    await b.setField("Rows in the sample", 5);
    await b.click("Take sample");
    await b.waitFor("5 random rows picked.");
    await tool("shuffle-csv");
    await b.click(SAMPLE);
    await b.waitFor("Shuffle rows");
    await b.click("Shuffle rows");
    await b.waitFor("13 rows shuffled.");
  });

  // ---------------------------------------------------------------- convert
  await step("convert batch + retarget", async () => {
    await tool("csv-to-excel");
    await b.setFiles([f.a, f.b]);
    const t = await b.waitFor("Download all 2 files");
    assert.match(t, /a\.xlsx/);
    await b.setField("Convert to", "json");
    await b.waitFor("a.json");
  });

  for (const [slug, expected] of [
    ["csv-to-markdown", "| id | name | email"],
    ["csv-to-sql", "CREATE TABLE customers ("],
    ["csv-to-html", "<th>id</th>"],
    ["csv-to-xml", "<name>Ana Silva</name>"],
    ["csv-to-json", '"name": "Ana Silva"'],
    ["excel-to-sql", "INSERT INTO customers"],
    ["change-csv-delimiter", "id;name;email"],
    ["markdown-to-csv", "order_id,customer,total"],
    ["html-to-csv", "5001,Ana Silva,49"],
    ["json-to-csv", "1001,Ana Silva"],
  ]) {
    await step(`convert ${slug}`, async () => {
      await tool(slug);
      await b.click(SAMPLE);
      await b.waitFor(expected);
    });
  }

  await step("convert to excel from html and markdown", async () => {
    await tool("html-to-excel");
    await b.click(SAMPLE);
    await b.waitFor("Download orders.xlsx");
    await tool("markdown-to-excel");
    await b.click(SAMPLE);
    await b.waitFor("Download orders.xlsx");
  });

  // ---------------------------------------------------------------- inspect
  await step("compare", async () => {
    await tool("compare-csv-files");
    await b.setFiles([f.a], 0);
    await b.waitFor("a.csv");
    await b.setFiles([f.b], 0); // the first drop zone is gone, so index 0 is now the right side
    await b.waitFor("Compare files");
    await b.click("Compare files");
    const t = await b.waitFor("rows identical");
    assert.match(t, /1\s+rows added\s+1\s+rows removed\s+1\s+rows changed\s+1\s+rows identical/);
  });

  await step("viewer (300k rows)", async () => {
    await tool("csv-viewer");
    await b.setFiles([f.big]);
    await b.waitFor("Rows 1–16 of 300,000");
    await b.setField("Go to row", "250000");
    await b.click("Jump");
    const t = await b.waitFor("row 250000");
    assert.match(t, /note, with comma 250000/);
    await b.js(`document.querySelector('[aria-label="Spreadsheet rows"]').scrollTop = 1e9`);
    await b.waitFor("row 300000");
  });

  await step("excel viewer", async () => {
    await tool("excel-viewer");
    await b.click(SAMPLE);
    const t = await b.waitFor("Rows 1–13 of 13");
    assert.match(t, /Ana Silva/);
  });

  await step("row counter", async () => {
    await tool("csv-row-counter");
    await b.setFiles([f.big, f.a]);
    const t = await b.waitFor("Total");
    assert.match(t, /300,000/);
    assert.match(t, /300,003/);
  });

  // ------------------------------------------------------------- site-wide
  await step("home page hands a dropped file to a tool", async () => {
    await b.open("/", /Drop a spreadsheet/);
    await b.setFiles([f.a]);
    await b.waitFor("What would you like to do with a.csv?");
    // The job tiles on the right now act on the dropped file.
    assert.equal(await b.js("document.querySelectorAll('#tools ul button').length"), 15);
    await b.click("Sort");
    const t = await b.waitFor("Sort rows");
    assert.match(t, /a\.csv/);
    assert.match(await b.js("location.pathname"), /^\/sort-csv$/);
  });

  await step(`sample data loads on all ${TOOLS.length} tool pages`, async () => {
    for (const t of TOOLS) {
      await tool(t.slug);
      await b.click(SAMPLE);
      await b.waitFor(/customers|orders/);
    }
  });

  assert.deepEqual(b.errors, [], "no page errors");
  console.log(`all ${passed} e2e checks passed`);
} finally {
  b.close();
}
