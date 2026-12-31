// Screenshots of the main page types at phone, tablet and desktop sizes,
// plus a check that no page scrolls sideways.
//
//   node scripts/shots.mjs [output-dir] [path ...]

import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { launch } from "./cdp.mjs";

const out = process.argv[2] ?? "shots";
const paths = process.argv.slice(3);
const PAGES = paths.length ? paths : ["/", "/tools", "/sort-csv", "/guides", "/guides/excel-row-limit", "/about", "/nope"];
const SIZES = [
  ["small-phone", { width: 320, height: 640, mobile: true }],
  ["phone", { width: 390, height: 844, mobile: true }],
  ["tablet", { width: 820, height: 1180, mobile: true }],
  ["laptop", { width: 1024, height: 768, mobile: false }],
  ["desktop", { width: 1440, height: 900, mobile: false }],
  ["wide", { width: 1920, height: 1080, mobile: false }],
];

mkdirSync(out, { recursive: true });
const b = await launch();
let bad = 0;
try {
  for (const path of PAGES) {
    for (const [name, size] of SIZES) {
      const file = join(out, `${path.replace(/\W+/g, "_") || "_home"}-${name}.png`);
      const overflow = await b.screenshot(path, file, { ...size, full: true });
      if (overflow > 0) bad++;
      console.log(`${overflow > 0 ? "OVERFLOW " + overflow + "px" : "ok"}  ${path}  ${name}`);
    }
  }
} finally {
  b.close();
}
process.exit(bad ? 1 : 0);
