import type { Metadata } from "next";
import { JsonLd } from "@/components/site/Faq";
import { Breadcrumb, Decor, H1, Heading } from "@/components/site/parts";
import { getDict, href } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  const copy = getDict(lang).pages.privacy;
  return pageMeta(lang, "/privacy", copy.title, copy.description);
}

export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const copy = dict.pages.privacy;

  return (
    <article className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: copy.title,
          description: copy.description,
          url: abs(lang, "/privacy"),
          about: { "@id": `${site.url}/#org` },
        }}
      />
      <Breadcrumb
        items={[
          { label: dict.ui.nav.home, href: href(lang) },
          { label: dict.ui.nav.privacy },
        ]}
      />
      <Decor className="float-right -mt-2 mr-6 hidden lg:flex" files={["a.csv", "a.xlsx", "a.tsv"]} />
      <Heading as="h1" parts={copy.h1} className={`mt-7 max-w-4xl ${H1}`} />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {copy.sections.map(([title, body]) => (
          <section
            key={title}
            className="reveal rounded-3xl border border-line bg-paper p-7"
          >
            <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.035em]">
              {title}
            </h2>
            <p className="mt-3 leading-7 text-ink-soft">{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
