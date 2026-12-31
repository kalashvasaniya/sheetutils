// Checks a translation against the English source: same structure, same
// placeholders, nothing left untranslated, and titles/descriptions that fit
// in a search result.
//
//   node scripts/check-i18n.mjs es [pt fr de ...]

const FILES = ["ui", "tools", "pages", "guides", "extra"];
const placeholders = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");

async function load(locale) {
  const out = {};
  for (const f of FILES) out[f] = (await import(`../lib/i18n/${locale}/${f}.ts`))[f];
  return out;
}

function compare(en, tr, path, problems, stats) {
  if (typeof en === "string") {
    if (typeof tr !== "string") return problems.push(`${path}: expected a string`);
    if (!en.trim()) return;
    if (!tr.trim()) return problems.push(`${path}: empty`);
    if (placeholders(en) !== placeholders(tr)) {
      problems.push(`${path}: placeholders differ (${placeholders(en) || "none"} vs ${placeholders(tr) || "none"})`);
    }
    stats.total++;
    // Code samples, format lists and names are legitimately identical.
    if (en === tr && en.length > 28 && /[a-z] [a-z]/.test(en) && !path.includes(".code") && !/^[=`]|\bawk\b|^copy |import /.test(en)) {
      stats.same.push(path);
    }
    return;
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return problems.push(`${path}: expected an array`);
    if (en.length !== tr.length) problems.push(`${path}: ${tr.length} items, English has ${en.length}`);
    en.forEach((v, i) => i < tr.length && compare(v, tr[i], `${path}[${i}]`, problems, stats));
    return;
  }
  if (en && typeof en === "object") {
    if (!tr || typeof tr !== "object" || Array.isArray(tr)) return problems.push(`${path}: expected an object`);
    for (const k of Object.keys(en)) {
      if (!(k in tr)) problems.push(`${path}.${k}: missing`);
      else compare(en[k], tr[k], `${path}.${k}`, problems, stats);
    }
    for (const k of Object.keys(tr)) if (!(k in en)) problems.push(`${path}.${k}: not in English`);
  }
}

const en = await load("en");
let failed = false;

for (const locale of process.argv.slice(2)) {
  const problems = [];
  const warnings = [];
  const stats = { total: 0, same: [] };
  let tr;
  try {
    tr = await load(locale);
  } catch (e) {
    console.error(`${locale}: cannot load (${e.message})`);
    failed = true;
    continue;
  }
  for (const f of FILES) compare(en[f], tr[f], f, problems, stats);

  const meta = [
    ...Object.entries(tr.tools ?? {}).map(([k, v]) => [`tools.${k}`, v]),
    ...Object.entries(tr.guides ?? {}).map(([k, v]) => [`guides.${k}`, v]),
  ];
  for (const [path, v] of meta) {
    if (v.title?.length > 62) warnings.push(`${path}.title is ${v.title.length} characters (aim for 60 or fewer)`);
    if (v.description?.length > 170) warnings.push(`${path}.description is ${v.description.length} characters (aim for 160 or fewer)`);
    if (v.description?.length < 90) warnings.push(`${path}.description is only ${v.description.length} characters`);
  }
  if (stats.same.length > stats.total * 0.02) {
    problems.push(`${stats.same.length} strings are identical to English, e.g. ${stats.same.slice(0, 8).join(", ")}`);
  }

  console.log(`${locale}: ${stats.total} strings, ${problems.length} problems, ${warnings.length} warnings`);
  for (const p of problems.slice(0, 60)) console.log(`  PROBLEM ${p}`);
  for (const w of warnings.slice(0, 40)) console.log(`  warning ${w}`);
  if (problems.length) failed = true;
}

process.exit(failed ? 1 : 0);
