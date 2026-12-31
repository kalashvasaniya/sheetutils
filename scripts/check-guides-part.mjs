// Checks one translated half of the guides against the English half.
//   node scripts/check-guides-part.mjs <locale> <a|b>
const [locale, part] = process.argv.slice(2);
const name = part === "a" ? "guidesA" : "guidesB";
const en = (await import(`../lib/i18n/en/guides.${part}.ts`))[name];
let tr;
try {
  tr = (await import(`../lib/i18n/${locale}/guides.${part}.ts`))[name];
} catch (e) {
  console.error(`cannot load: ${e.message}`);
  process.exit(1);
}
const problems = [];
const kind = (b) => Object.keys(b)[0];
for (const slug of Object.keys(en)) {
  const a = en[slug];
  const b = tr?.[slug];
  if (!b) {
    problems.push(`${slug}: missing`);
    continue;
  }
  for (const k of ["title", "description", "answer"]) if (!b[k]?.trim()) problems.push(`${slug}.${k}: empty`);
  if (b.title?.length > 62) problems.push(`${slug}.title: ${b.title.length} characters (max 60)`);
  if (b.h1?.length !== 2) problems.push(`${slug}.h1: needs two parts`);
  if (b.takeaways?.length !== a.takeaways.length) problems.push(`${slug}.takeaways: ${b.takeaways?.length} items, English has ${a.takeaways.length}`);
  if (b.faqs?.length !== a.faqs.length) problems.push(`${slug}.faqs: ${b.faqs?.length} items, English has ${a.faqs.length}`);
  if (b.blocks?.length !== a.blocks.length) problems.push(`${slug}.blocks: ${b.blocks?.length} blocks, English has ${a.blocks.length}`);
  let same = 0;
  a.blocks.forEach((x, i) => {
    const y = b.blocks?.[i];
    if (!y) return;
    const at = `${slug}.blocks[${i}]`;
    if (kind(x) !== kind(y)) return problems.push(`${at}: is "${kind(y)}", English has "${kind(x)}"`);
    if ("code" in x && x.code !== y.code) problems.push(`${at}: code block differs from English`);
    if ("figure" in x && x.figure !== y.figure) problems.push(`${at}: figure id differs`);
    if ("ul" in x && x.ul.length !== y.ul.length) problems.push(`${at}: list has ${y.ul.length} items, English has ${x.ul.length}`);
    if ("ol" in x && x.ol.length !== y.ol.length) problems.push(`${at}: list has ${y.ol.length} items, English has ${x.ol.length}`);
    if ("table" in x) {
      if (x.table.head.length !== y.table.head.length || x.table.rows.length !== y.table.rows.length || x.table.rows.some((r, n) => r.length !== y.table.rows[n]?.length)) {
        problems.push(`${at}: table shape differs from English`);
      }
    }
    if ("p" in x && x.p === y.p && x.p.length > 40) same++;
  });
  if (same > 3) problems.push(`${slug}: ${same} paragraphs are still in English`);
}
console.log(`${locale} guides.${part}: ${problems.length} problems`);
for (const p of problems.slice(0, 60)) console.log(`  PROBLEM ${p}`);
process.exit(problems.length ? 1 : 0);
