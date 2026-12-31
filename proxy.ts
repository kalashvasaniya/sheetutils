import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "./lib/i18n/config";
import { PAGE_PATHS } from "./lib/routes";

// Routing for languages and a real 404 for unknown URLs.
//
// English is served without a prefix: /merge-csv-files is rewritten to the
// internal route /en/merge-csv-files. Other languages keep their prefix.
// Unknown paths are rewritten to the not-found page with a 404 status, which a
// streamed notFound() inside a page cannot do (the 200 has already been sent).

const OG = /\/opengraph-image$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0] ?? "";

  // Social card images are referenced by their internal /en/... address in
  // page metadata, so they are served as they are rather than redirected.
  if (first === DEFAULT_LOCALE && OG.test(pathname)) return NextResponse.next();

  // /en/... is not a public URL. Send it to the unprefixed address.
  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = `/${parts.slice(1).join("/")}`;
    return NextResponse.redirect(url, 308);
  }

  const locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const rest = `/${(locale === first ? parts.slice(1) : parts).join("/")}`;
  const page = rest.replace(OG, "") || "/";
  const url = request.nextUrl.clone();

  if (PAGE_PATHS.has(page)) {
    url.pathname = `/${locale}${rest === "/" ? "" : rest}`;
    return NextResponse.rewrite(url);
  }
  url.pathname = `/${locale}/lost`;
  return NextResponse.rewrite(url, { status: 404 });
}

export const config = {
  // Everything except Next internals, the home-screen icon and files with an extension.
  matcher: "/((?!_next/|apple-icon$|.*\\.[a-zA-Z0-9]+$).*)",
};
