"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string; level: 2 | 3 };

/**
 * "On this page": the article's sections down a thin rail. The rail fills as
 * the reader moves through the article, the current section is marked, and
 * sub-sections only appear for the section being read, so the list stays short.
 */
export function Toc({ items, title }: { items: TocItem[]; title: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last heading that has passed the top third of the screen.
      const line = window.innerHeight * 0.3;
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= line) current = h.id;
        else break;
      }
      setActive(current);
      const article = document.getElementById("article");
      if (article) {
        const box = article.getBoundingClientRect();
        const span = box.height - window.innerHeight * 0.6;
        setProgress(Math.max(0, Math.min(1, (line - box.top) / Math.max(1, span))));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Group sub-headings under the section they belong to.
  const sections: { item: TocItem; children: TocItem[] }[] = [];
  for (const item of items) {
    if (item.level === 2 || sections.length === 0) sections.push({ item, children: [] });
    else sections[sections.length - 1].children.push(item);
  }
  const current = sections.findIndex((s) => s.item.id === active || s.children.some((c) => c.id === active));

  return (
    <nav aria-label={title}>
      <p className="eyebrow">{title}</p>
      <div className="relative mt-4 max-h-[calc(100vh-22rem)] overflow-y-auto pr-1">
        {/* the rail and how far along it the reader is */}
        <span className="absolute bottom-0 left-0 top-0 w-px bg-line" aria-hidden />
        <span
          className="absolute left-0 top-0 w-px origin-top bg-olive transition-[height] duration-200"
          style={{ height: `${progress * 100}%` }}
          aria-hidden
        />
        <ol className="space-y-0.5 text-[0.875rem] leading-5">
          {sections.map((section, i) => {
            const open = i === current;
            return (
              <li key={section.item.id}>
                <a
                  href={`#${section.item.id}`}
                  aria-current={section.item.id === active ? "location" : undefined}
                  className={`relative block py-1.5 pl-4 transition-colors ${
                    open ? "font-semibold text-ink" : i < current ? "text-ink-soft hover:text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  {open && <span className="absolute -left-[3px] top-[0.7rem] h-[7px] w-[7px] rounded-full bg-olive" aria-hidden />}
                  {section.item.label}
                </a>
                {open && section.children.length > 0 && (
                  <ol className="pb-1.5">
                    {section.children.map((child) => (
                      <li key={child.id}>
                        <a
                          href={`#${child.id}`}
                          aria-current={child.id === active ? "location" : undefined}
                          className={`block py-1 pl-7 text-[0.8rem] transition-colors ${
                            child.id === active ? "font-medium text-olive-deep" : "text-mute hover:text-ink"
                          }`}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
