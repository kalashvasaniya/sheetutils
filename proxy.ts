import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "./lib/i18n/config";
import { PAGE_PATHS } from "./lib/routes";

// Routing for languages, Markdown for agents, and a real 404 for unknown URLs.
//
// English is served without a prefix: /merge-csv-files is rewritten to the
// internal route /en/merge-csv-files. Other languages keep their prefix.
// A request that asks for Markdown (Accept: text/markdown, or a .md twin such
// as /merge-csv-files.md and /index.md) is rewritten to the Markdown route.
// Unknown paths are rewritten to the not-found page with a 404 status, which a
// streamed notFound() inside a page cannot do (the 200 has already been sent).

const OG = /\/opengraph-image$/;

// AI crawlers and assistants that read pages on a person's behalf. They get
// the Markdown version by default: the same content without the page chrome.
// Search engine crawlers (Googlebot, Bingbot) are deliberately not listed and
// always receive the HTML page.
const AI_AGENTS = /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|CCBot/i;

/** Which representation of a page this request should get. */
function negotiate(request: NextRequest): "markdown" | "html" | "none" {
  // Next.js fetches its own page data with these headers; never interfere.
  if (request.headers.has("rsc") || request.headers.has("next-router-prefetch") || request.nextUrl.searchParams.has("_rsc")) {
    return "html";
  }
  const accept = (request.headers.get("accept") ?? "").toLowerCase();
  if (accept.includes("text/x-component")) return "html";
  const agent = AI_AGENTS.test(request.headers.get("user-agent") ?? "");
  if (!accept) return agent ? "markdown" : "html";
  const markdown = accept.includes("text/markdown");
  const html = accept.includes("text/html") || accept.includes("application/xhtml+xml");
  const anything = accept.includes("*/*") || accept.includes("text/*");
  if (markdown && !html) return "markdown";
  if (agent && !accept.startsWith("text/html") && (anything || markdown)) return "markdown";
  if (html || anything) return "html";
  return "none";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const twin = pathname.endsWith(".md");
  const wanted = twin ? "markdown" : negotiate(request);
  const markdown = wanted === "markdown";
  const clean = twin ? pathname.replace(/\/index\.md$/, "/").replace(/\.md$/, "") : pathname;
  const parts = clean.split("/").filter(Boolean);
  const first = parts[0] ?? "";

  // Social card images are referenced by their internal /en/... address in
  // page metadata, so they are served as they are rather than redirected.
  if (first === DEFAULT_LOCALE && OG.test(clean)) return NextResponse.next();

  // /en/... is not a public URL. Send it to the unprefixed address.
  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = `/${parts.slice(1).join("/")}${twin && parts.length > 1 ? ".md" : ""}`;
    return NextResponse.redirect(url, 308);
  }

  const locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const rest = `/${(locale === first ? parts.slice(1) : parts).join("/")}`;
  const page = rest.replace(OG, "") || "/";
  const known = PAGE_PATHS.has(page);
  const url = request.nextUrl.clone();

  // Pages exist as HTML and as Markdown. A client that accepts neither is told
  // so. Addresses that are not pages fall through to a plain 404 instead, so a
  // probe for something like /.well-known/api-catalog learns it does not exist.
  if (wanted === "none" && known && !OG.test(rest)) {
    return new NextResponse("Not Acceptable. This page is available as text/html or text/markdown.\n", {
      status: 406,
      headers: { "content-type": "text/plain; charset=utf-8", vary: "Accept" },
    });
  }

  if (markdown && !OG.test(rest)) {
    url.pathname = known ? `/md/${locale}${rest === "/" ? "" : rest}` : `/md/${locale}/404`;
    const response = NextResponse.rewrite(url);
    // A .md twin is a second address for the same content, so search engines
    // are asked not to list it. Markdown served at the page's own address (to
    // an AI crawler, or on request) is left indexable: that address is the page.
    if (twin) response.headers.set("X-Robots-Tag", "noindex, follow");
    return response;
  }

  if (known) {
    url.pathname = `/${locale}${rest === "/" ? "" : rest}`;
    const response = NextResponse.rewrite(url);
    if (!OG.test(rest)) {
      // Tell caches the HTML and Markdown versions apart, and point agents at
      // the Markdown twin of this page and at the site-wide guides for them.
      const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
      const md = rest === "/" ? `${prefix}/index.md` : `${prefix}${rest}.md`;
      response.headers.append("Vary", "Accept");
      response.headers.set(
        "Link",
        [
          `<${md}>; rel="alternate"; type="text/markdown"`,
          `</llms.txt>; rel="describedby"; type="text/plain"`,
          `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
        ].join(", "),
      );
    }
    return response;
  }
  url.pathname = `/${locale}/lost`;
  return NextResponse.rewrite(url, { status: 404 });
}

export const config = {
  // Everything except Next internals, the home-screen icon and files with an
  // extension. Markdown twins (.md) are the one extension that is handled here.
  matcher: "/((?!_next/|apple-icon$|.*\\.(?!md$)[a-zA-Z0-9]+$).*)",
};
