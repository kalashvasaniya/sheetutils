import { Plus } from "./icons";

/** Accordion built on <details>, so every answer is in the HTML for crawlers. */
export function Faq({
  items,
  openFirst = true,
}: {
  items: [string, string][];
  openFirst?: boolean;
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(([q, a], i) => (
        <details key={q} open={openFirst && i === 0} className="group py-5">
          <summary className="flex items-start justify-between gap-6 text-[1.05rem] font-semibold leading-7">
            <h3>{q}</h3>
            <Plus className="faq-plus mt-1 shrink-0 text-mute transition-transform" />
          </summary>
          <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function faqSchema(items: [string, string][]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
