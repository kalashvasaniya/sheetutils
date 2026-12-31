import type { Metadata } from "next";
import { ArrowRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/Faq";
import { Breadcrumb, Decor, H1, Heading } from "@/components/site/parts";
import { getDict, href } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const copy = getDict(lang).pages.about;
  return pageMeta(lang, "/about", copy.title, copy.description);
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const copy = dict.pages.about;
  // The last section is the open-source one: full width, with a link to the code.
  const last = (i: number) => i === copy.sections.length - 1;

  return (
    <article className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: copy.title,
          description: copy.description,
          url: abs(lang, "/about"),
          about: { "@id": `${site.url}/#org` },
        }}
      />
      <Breadcrumb
        items={[
          { label: dict.ui.nav.home, href: href(lang) },
          { label: dict.ui.nav.about },
        ]}
      />
      <Decor className="float-right -mt-2 mr-6 hidden lg:flex" files={["a.csv", "a.xlsx", "a.json"]} />
      <Heading as="h1" parts={copy.h1} className={`mt-7 max-w-4xl ${H1}`} />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {copy.sections.map(([title, body], i) => (
          <section
            key={title}
            className={`reveal rounded-3xl border border-line bg-paper p-7 ${last(i) ? "md:col-span-2" : ""}`}
          >
            <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.035em]">
              {title}
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-ink-soft">{body}</p>
            {last(i) && (
              <a href={site.github} rel="noopener" className="btn btn-ink mt-6 h-12 px-5">
                {copy.sourceCta} <ArrowRight />
              </a>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
