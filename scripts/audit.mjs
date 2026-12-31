// Launch audit: fetches every URL in the sitemap from a running build and
// checks the things that are easy to break without noticing.
//
//   npx next start -p 4317 &
//   node scripts/audit.mjs

const BASE = process.env.BASE ?? "http://localhost:4317";
const ORIGIN = "https://sheetutils.com";
const local = (url) => url.replace(ORIGIN, BASE);
const get = (url, init) => fetch(url, { redirect: "manual", ...init });

const sitemap = await (await get(`${BASE}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const problems = [];
const titles = new Map();
const descriptions = new Map();
const links = new Set();
const images = new Set();
let checked = 0;

async function page(url) {
  const res = await get(local(url));
  if (res.status !== 200) return problems.push(`${url}: status ${res.status}`);
  const html = await res.text();
  const pick = (re) => html.match(re)?.[1];

  const decode = (v) => v?.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
  const title = decode(pick(/<title>([^<]*)<\/title>/));
  const description = pick(/<meta name="description" content="([^"]*)"/);
  const canonical = pick(/<link rel="canonical" href="([^"]*)"/);
  const ogImage = pick(/<meta property="og:image" content="([^"]*)"/);
  const lang = pick(/<html lang="([^"]*)"/);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;

  if (!title) problems.push(`${url}: no title`);
  else if (title.length > 70) problems.push(`${url}: title is ${title.length} characters`);
  if (!description) problems.push(`${url}: no description`);
  else if (description.length > 200) problems.push(`${url}: description is ${description.length} characters`);
  if (canonical !== url) problems.push(`${url}: canonical is ${canonical}`);
  if (!ogImage) problems.push(`${url}: no og:image`);
  else images.add(ogImage.replace(/&amp;/g, "&"));
  if (!lang) problems.push(`${url}: no html lang`);
  if (h1 !== 1) problems.push(`${url}: ${h1} h1 elements`);
  if (!html.includes('rel="alternate" hrefLang="x-default"') && !html.includes('hrefLang="x-default"')) {
    problems.push(`${url}: no x-default hreflang`);
  }
  if (!html.includes("application/ld+json")) problems.push(`${url}: no structured data`);
  if (/noindex/.test(pick(/<meta name="robots" content="([^"]*)"/) ?? "")) problems.push(`${url}: marked noindex`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      problems.push(`${url}: structured data is not valid JSON`);
    }
  }
  if (/open.source|github\.com|MIT licen/i.test(html)) problems.push(`${url}: mentions open source or GitHub`);

  if (title) titles.set(title, [...(titles.get(title) ?? []), url]);
  if (description) descriptions.set(description, [...(descriptions.get(description) ?? []), url]);
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(m[1]);
  checked++;
}

// pages, a few at a time
for (let i = 0; i < urls.length; i += 12) await Promise.all(urls.slice(i, i + 12).map(page));

for (const [title, where] of titles) if (where.length > 1) problems.push(`duplicate title "${title}" on ${where.length} pages, e.g. ${where[0]}`);
for (const [, where] of descriptions) if (where.length > 1) problems.push(`duplicate description on ${where.length} pages, e.g. ${where.slice(0, 2).join(" and ")}`);

// every internal link must resolve, and none should point at a redirect
const paths = [...links];
for (let i = 0; i < paths.length; i += 16) {
  await Promise.all(
    paths.slice(i, i + 16).map(async (path) => {
      const res = await get(BASE + path);
      if (res.status !== 200) problems.push(`link ${path}: status ${res.status}`);
    }),
  );
}

// every social card must be a real image served without a redirect
const cards = [...images];
for (let i = 0; i < cards.length; i += 8) {
  await Promise.all(
    cards.slice(i, i + 8).map(async (src) => {
      const res = await get(local(src));
      if (res.status !== 200 || !res.headers.get("content-type")?.startsWith("image/")) {
        problems.push(`card ${src}: status ${res.status} ${res.headers.get("content-type")}`);
      }
    }),
  );
}

// the supporting files
for (const [path, type] of [
  ["/robots.txt", "text/plain"],
  ["/sitemap.xml", "xml"],
  ["/manifest.webmanifest", "json"],
  ["/icon.svg", "image/svg"],
  ["/apple-icon", "image/png"],
  ["/llms.txt", "text/plain"],
  ["/llms-full.txt", "text/plain"],
]) {
  const res = await get(BASE + path);
  if (res.status !== 200 || !res.headers.get("content-type")?.includes(type)) problems.push(`${path}: ${res.status} ${res.headers.get("content-type")}`);
}
for (const path of ["/definitely-not-a-page", "/es/nope", "/guides/nope"]) {
  const res = await get(BASE + path);
  if (res.status !== 404) problems.push(`${path}: expected 404, got ${res.status}`);
}
const head = await get(BASE + "/");
for (const h of ["x-content-type-options", "referrer-policy", "strict-transport-security", "x-frame-options"]) {
  if (!head.headers.get(h)) problems.push(`missing header ${h}`);
}

console.log(`${checked} pages, ${paths.length} internal links, ${cards.length} social cards checked`);
console.log(`${problems.length} problems`);
for (const p of problems.slice(0, 60)) console.log(`  PROBLEM ${p}`);
process.exit(problems.length ? 1 : 0);
