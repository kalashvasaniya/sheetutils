import { isLocale } from "@/lib/i18n";
import { notFoundMarkdown, pageMarkdown } from "@/lib/markdown";
import { abs } from "@/lib/seo";

// Markdown versions of the pages. proxy.ts rewrites here when a request asks
// for `Accept: text/markdown` or for a page's `.md` twin; the path is
// /md/<locale>/<page path>, and /md/<locale>/404 for anything unknown.

function respond(body: string, canonical: string | null, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      // The same URL serves HTML or Markdown depending on who asks.
      vary: "Accept, User-Agent",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      // A rough size in tokens (about four characters each), so an agent can budget before reading.
      "x-markdown-tokens": String(Math.max(1, Math.ceil(body.length / 4))),
      "x-aeo-version": "1.0",
      // The HTML page is the canonical version; this keeps the twin out of search results.
      ...(canonical ? { link: `<${canonical}>; rel="canonical"` } : {}),
    },
  });
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const [first, ...rest] = (await params).path;
  const locale = isLocale(first) ? first : "en";
  const page = `/${rest.join("/")}`;
  const body = rest[0] === "404" ? null : pageMarkdown(locale, page);
  if (body === null) return respond(notFoundMarkdown(locale), null, 404);
  return respond(body, abs(locale, page));
}
