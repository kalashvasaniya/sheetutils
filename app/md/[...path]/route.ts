import { isLocale } from "@/lib/i18n";
import { notFoundMarkdown, pageMarkdown } from "@/lib/markdown";

// Markdown versions of the pages. proxy.ts rewrites here when a request asks
// for `Accept: text/markdown` or for a page's `.md` twin; the path is
// /md/<locale>/<page path>, and /md/<locale>/404 for anything unknown.

const headers = {
  "content-type": "text/markdown; charset=utf-8",
  vary: "Accept",
  "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
  "x-robots-tag": "noindex",
};

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const [first, ...rest] = (await params).path;
  const locale = isLocale(first) ? first : "en";
  const page = `/${rest.join("/")}`;
  const body = rest[0] === "404" ? null : pageMarkdown(locale, page);
  if (body === null) return new Response(notFoundMarkdown(locale), { status: 404, headers });
  return new Response(body, { headers });
}
