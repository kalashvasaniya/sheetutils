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

/** True when the client would rather have Markdown than HTML. */
function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const types = accept.toLowerCase();
  return types.includes("text/markdown") && !types.includes("text/html");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const twin = pathname.endsWith(".md");
  const markdown = twin || wantsMarkdown(request.headers.get("accept"));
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

  if (markdown && !OG.test(rest)) {
    url.pathname = known ? `/md/${locale}${rest === "/" ? "" : rest}` : `/md/${locale}/404`;
    return NextResponse.rewrite(url);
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
