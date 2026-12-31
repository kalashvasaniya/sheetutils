import type { Metadata } from "next";
import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { Decor, H1, Heading } from "@/components/site/parts";
import { getDict, href } from "@/lib/i18n";
import { TOOLS } from "@/lib/tools";

// The 404 page, in the language of the URL it was reached from.
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: getDict(await rootLang()).pages.notFound.title,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  const lang = await rootLang();
  const dict = getDict(lang);
  const copy = dict.pages.notFound;
  return (
    <section className="wrap py-20 text-center">
      <Decor className="mb-8 justify-center" files={["a.csv", "a.xlsx", "a.json"]} />
      <p className="eyebrow">404</p>
      <Heading as="h1" parts={copy.h1} className={`mt-4 ${H1}`} />
      <p className="mx-auto mt-5 max-w-md leading-7 text-ink-soft">
        {copy.text}
      </p>
      <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
        {TOOLS.map((t) => (
          <li key={t.slug}>
            <Link
              href={href(lang, `/${t.slug}`)}
              className="block rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-medium hover:border-ink"
            >
              {dict.tools[t.slug].name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
