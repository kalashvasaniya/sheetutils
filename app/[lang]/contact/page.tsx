import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/icons";
import { Breadcrumb, Decor, H1, Heading } from "@/components/site/parts";
import { fill, getDict, href } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const copy = getDict(lang).pages.contact;
  return pageMeta(lang, "/contact", copy.title, copy.description);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const dict = getDict(lang);
  const copy = dict.pages.contact;

  return (
    <article className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: copy.title,
          description: copy.description,
          url: abs(lang, "/contact"),
          mainEntity: {
            "@type": "Organization",
            "@id": `${site.url}/#org`,
            name: site.name,
            url: site.url,
            email: site.email,
            contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email },
          },
        }}
      />
      <Breadcrumb items={[{ label: dict.ui.nav.home, href: href(lang) }, { label: dict.ui.nav.contact }]} />
      <Decor className="float-right -mt-2 mr-6 hidden lg:flex" files={["a.csv", "a.xlsx", "a.json"]} />
      <Heading as="h1" parts={copy.h1} className={`mt-7 max-w-4xl ${H1}`} />
      <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={`mailto:${site.email}`} className="btn btn-ink h-12 px-5 text-base">
          {copy.cta} <ArrowRight />
        </a>
        <a href={`mailto:${site.email}`} className="break-all text-lg font-medium underline decoration-line underline-offset-4 hover:decoration-ink">
          {site.email}
        </a>
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {copy.sections.map(([title, body], i) => (
          <section key={title} className="reveal rounded-3xl border border-line bg-paper p-7">
            <h2 className="font-display text-[1.6rem] leading-tight tracking-[-0.035em]">{title}</h2>
            <p className="mt-3 leading-7 text-ink-soft">{fill(body, { email: site.email })}</p>
            {i === 3 && (
              <Link
                href={href(lang, "/privacy")}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {dict.ui.nav.privacy} <ArrowRight width={15} height={15} />
              </Link>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
