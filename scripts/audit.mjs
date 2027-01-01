// Launch audit: fetches every URL in the sitemap from a running build and
// checks the things that are easy to break without noticing.
//
//   npx next start -p 4317 &
//   node scripts/audit.mjs

const BASE = process.env.BASE ?? "http://localhost:4317";
const ORIGIN = "https://www.sheetutils.com";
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
  const lang = pick(/<html[^>]*\slang="([^"]*)"/); // hosts may add their own attributes first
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
  if (!html.includes("github.com/kalashvasaniya/sheetutils")) problems.push(`${url}: no link to the source code`);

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

// --- Markdown for agents: content negotiation, .md twins, and Markdown 404s
const md = { accept: "text/markdown" };
const notes = new Set();
let agentChecks = 0;
for (const path of ["/", "/csv-to-excel", "/guides/excel-row-limit", "/tools", "/es", "/de/sort-csv"]) {
  const viaAccept = await get(BASE + path, { headers: md });
  const type = viaAccept.headers.get("content-type") ?? "";
  const body = await viaAccept.text();
  if (viaAccept.status !== 200 || !type.startsWith("text/markdown")) problems.push(`markdown ${path}: ${viaAccept.status} ${type}`);
  if (!/(^|,\s*)accept(\s*,|$)/i.test(viaAccept.headers.get("vary") ?? "")) problems.push(`markdown ${path}: Vary does not include Accept`);
  if (!body.startsWith("# ") || body.length < 400 || /<[a-z]+[ >]/.test(body.slice(0, 300))) problems.push(`markdown ${path}: body is not Markdown`);

  const twinPath = path === "/" ? "/index.md" : path === "/es" ? "/es/index.md" : `${path}.md`;
  const twin = await get(BASE + twinPath);
  if (twin.status !== 200 || !(twin.headers.get("content-type") ?? "").startsWith("text/markdown")) problems.push(`twin ${twinPath}: ${twin.status}`);
  if ((await twin.text()) !== body) problems.push(`twin ${twinPath}: differs from the negotiated version`);

  const html = await get(BASE + path, { headers: { accept: "text/html" } });
  if (!(html.headers.get("content-type") ?? "").startsWith("text/html")) problems.push(`html ${path}: not HTML by default`);
  // Next.js sets its own Vary on HTML pages and drops ours when run with
  // `next start`, so this is reported as a note rather than a failure.
  if (!/(^|,\s*)accept(\s*,|$)/i.test(html.headers.get("vary") ?? "")) notes.add("HTML responses do not send Vary: Accept");
  if (!/rel="alternate"; type="text\/markdown"/.test(html.headers.get("link") ?? "")) problems.push(`html ${path}: no Link header to the Markdown twin`);
  agentChecks += 3;
}
for (const path of ["/definitely-not-a-page", "/nope.md", "/fr/nope"]) {
  const res = await get(BASE + path, { headers: md });
  const body = await res.text();
  if (res.status !== 404 || !(res.headers.get("content-type") ?? "").startsWith("text/markdown")) problems.push(`markdown 404 ${path}: ${res.status} ${res.headers.get("content-type")}`);
  if (body.length < 20 || !body.includes("llms.txt")) problems.push(`markdown 404 ${path}: body does not point anywhere useful`);
  agentChecks++;
}
// headers on the Markdown version, AI crawlers, and clients that accept neither format
{
  const res = await get(BASE + "/csv-to-excel", { headers: md });
  if (!(Number(res.headers.get("x-markdown-tokens")) > 0)) problems.push("markdown: X-Markdown-Tokens missing or not a positive number");
  if (!res.headers.get("x-aeo-version")) problems.push("markdown: X-AEO-Version missing");
  if (!(res.headers.get("link") ?? "").includes(`<${ORIGIN}/csv-to-excel>; rel="canonical"`)) problems.push("markdown: no canonical Link to the HTML page");
  if (/noindex/.test(res.headers.get("x-robots-tag") ?? "")) problems.push("markdown at the page's own address is marked noindex");
  for (const twin of ["/csv-to-excel.md", "/index.md", "/es/csv-to-excel.md"]) {
    const t = await get(BASE + twin);
    if (!/noindex/.test(t.headers.get("x-robots-tag") ?? "")) problems.push(`${twin}: the .md twin is not marked noindex`);
  }
  const probe = await get(BASE + "/.well-known/api-catalog", { headers: { accept: "application/linkset+json" } });
  if (probe.status !== 404) problems.push(`/.well-known/api-catalog returned ${probe.status}, expected 404`);

  for (const ua of ["Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)", "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)", "PerplexityBot/1.0"]) {
    const bot = await get(BASE + "/csv-to-excel", { headers: { "user-agent": ua, accept: "*/*" } });
    if (!(bot.headers.get("content-type") ?? "").startsWith("text/markdown")) problems.push(`AI crawler ${ua.slice(0, 30)}: got ${bot.headers.get("content-type")}`);
  }
  for (const ua of ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 (compatible; bingbot/2.0)", "Mozilla/5.0 (Macintosh) Chrome/140 Safari/537.36", "facebookexternalhit/1.1"]) {
    const page = await get(BASE + "/csv-to-excel", { headers: { "user-agent": ua, accept: "*/*" } });
    if (!(page.headers.get("content-type") ?? "").startsWith("text/html")) problems.push(`${ua.slice(0, 40)}: expected HTML, got ${page.headers.get("content-type")}`);
  }
  const browser = await get(BASE + "/csv-to-excel", { headers: { "user-agent": "GPTBot", accept: "text/html,application/xhtml+xml" } });
  if (!(browser.headers.get("content-type") ?? "").startsWith("text/html")) problems.push("an AI crawler that asks for HTML first should get HTML");

  const neither = await get(BASE + "/csv-to-excel", { headers: { accept: "application/json" } });
  if (neither.status !== 406) problems.push(`Accept: application/json returned ${neither.status}, expected 406`);
  const rsc = await get(BASE + "/csv-to-excel", { headers: { accept: "text/x-component", rsc: "1" } });
  // Next.js answers a bare data request in its own way; it only must not be refused.
  if (rsc.status === 406) problems.push("a Next.js data request was refused with 406");
  const card = await get(BASE + "/csv-to-excel/opengraph-image", { headers: { accept: "image/png" } });
  if (card.status !== 200) problems.push(`social card with Accept: image/png returned ${card.status}`);
  agentChecks += 15;
}

for (const path of ["/about", "/contact", "/privacy"]) {
  const text = (await (await get(BASE + path)).text()).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  if (text.replace(/\s+/g, " ").length < 500) problems.push(`${path}: less than 500 characters of content`);
}
if (!(await (await get(BASE + "/contact")).text()).includes("mailto:")) problems.push("/contact: no email link");
if (!/"contactPoint"/.test(await (await get(BASE + "/")).text())) problems.push("home page: Organization has no contactPoint");

const robots = await (await get(BASE + "/robots.txt")).text();
if (!/^Content-Signal: .*search=yes/m.test(robots)) problems.push("robots.txt: no Content-Signal line");
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) problems.push("robots.txt: sitemap line missing or wrong host");
const direct = await get(BASE + "/md/en/tools");
if (direct.status !== 404) problems.push(`/md/... is reachable directly (${direct.status})`);

console.log(`${checked} pages, ${paths.length} internal links, ${cards.length} social cards, ${agentChecks} agent checks`);
console.log(`${problems.length} problems`);
for (const n of notes) console.log(`  note ${n}`);
for (const p of problems.slice(0, 60)) console.log(`  PROBLEM ${p}`);
process.exit(problems.length ? 1 : 0);
