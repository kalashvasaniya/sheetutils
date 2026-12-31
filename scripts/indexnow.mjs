// Tells IndexNow (Bing, Yandex, Seznam, Naver and the engines that read from
// them) which URLs exist or have changed, so they are crawled within minutes
// rather than days. Run it after a deploy that changes content:
//
//   npm run indexnow            # every URL in the live sitemap
//   npm run indexnow -- /tools  # only the paths given
//
// The key is public by design: the engines fetch /<key>.txt to confirm that
// the request comes from the site owner.

import { site } from "../lib/site.ts";

const host = new URL(site.url).host;
const keyLocation = `${site.url}/${site.indexNowKey}.txt`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== site.indexNowKey) {
  console.error(`The key file is not live at ${keyLocation} yet. Deploy first, then run this again.`);
  process.exit(1);
}

const paths = process.argv.slice(2);
let urlList = paths.map((p) => site.url + (p === "/" ? "" : p));
if (urlList.length === 0) {
  const sitemap = await (await fetch(`${site.url}/sitemap.xml`)).text();
  urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: site.indexNowKey, keyLocation, urlList }),
});
console.log(`${urlList.length} URLs submitted, IndexNow answered ${res.status} ${res.statusText}`);
process.exit(res.ok ? 0 : 1);
