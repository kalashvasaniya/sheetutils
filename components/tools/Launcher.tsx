"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/components/i18n";
import { ArrowRight } from "@/components/site/icons";
import { KindGlyph, TONE } from "@/components/site/KindGlyph";
import { setHandoff } from "@/lib/handoff";
import { href } from "@/lib/i18n/config";
import { peek } from "@/lib/scan";
import { formatOf, readSheets, type Rows } from "@/lib/sheet";
import { KIND_ORDER, KINDS, TOOLS, type Kind, type Slug } from "@/lib/tools";
import { Dropzone, FileChip, fmtBytes } from "./ui";

const PREVIEW_LIMIT = 25 * 1024 * 1024;

/** Pick the page of a kind that matches the dropped file's format. */
function target(kind: Kind, format: string | null): Slug {
  const family = format === "xlsx" ? "xlsx" : format === "json" ? "json" : format === "tsv" ? "tsv" : "csv";
  const of = TOOLS.filter((t) => t.kind === kind && !t.mode);
  return (of.find((t) => t.from === family) ?? of.find((t) => t.from === "csv") ?? of[0]).slug;
}

/** A glimpse of the file, without reading more of it than needed. */
async function glimpse(file: File): Promise<Rows | undefined> {
  try {
    const format = formatOf(file.name);
    if (format === "csv" || format === "tsv") return await peek(file, 3);
    if (format && file.size <= PREVIEW_LIMIT) return (await readSheets(file))[0]?.rows.slice(0, 4);
  } catch {
    // A preview is a nicety. The tool the file is handed to reports real errors.
  }
  return undefined;
}

/**
 * The home page launcher. Without a file, the job tiles are plain links to
 * each tool. Once a file is dropped on the left, the same tiles hand that
 * file straight to the tool, so the choice is only ever made in one place.
 */
export function Launcher({ title, hint, choose, pick }: { title: string; hint: string; choose: string; pick: string }) {
  const { t, n, f, locale } = useI18n();
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [preview, setPreview] = useState<Rows>();

  const take = (next: File[]) => {
    setFiles(next);
    setPreview(undefined);
    if (next.length === 1) glimpse(next[0]).then(setPreview);
  };

  const loaded = files.length > 0;
  const format = loaded ? formatOf(files[0].name) : null;
  const size = fmtBytes(files.reduce((sum, x) => sum + x.size, 0));
  const columns = preview?.[0]?.length;
  const tile =
    "group flex h-full w-full flex-col items-center gap-2 rounded-2xl p-2 text-center transition-all duration-200 hover:bg-sand/70";

  return (
    <div className="grid lg:grid-cols-[1fr_1.35fr]">
      <div className="flex flex-col justify-center border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r">
        {loaded ? (
          <div className="space-y-4">
            {files.length === 1 ? (
              <FileChip
                name={files[0].name}
                meta={columns ? `${size} · ${f(t.common.columns, { n: n(columns) })}` : size}
                preview={preview}
                onRemove={() => take([])}
              />
            ) : (
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {files.slice(0, 6).map((file, i) => (
                  <li key={i}>
                    <FileChip name={file.name} meta={fmtBytes(file.size)} />
                  </li>
                ))}
              </ul>
            )}
            <p className="flex items-center gap-3 rounded-2xl bg-leaf px-4 py-3 text-sm font-semibold leading-6 text-olive-deep">
              <span className="min-w-0 flex-1 break-words">
                {f(choose, { name: files.length > 1 ? `${files[0].name} + ${files.length - 1}` : files[0].name })}
              </span>
              <span className="shrink-0 max-lg:rotate-90">
                <ArrowRight className="nudge" />
              </span>
            </p>
            {files.length > 1 && (
              <button
                type="button"
                className="text-sm text-mute underline underline-offset-4 hover:text-ink"
                onClick={() => take([])}
              >
                {t.common.startOver}
              </button>
            )}
          </div>
        ) : (
          <Dropzone accept="" multiple onFiles={take} title={title} hint={hint} />
        )}
      </div>

      <div className={`p-4 transition-colors duration-300 sm:p-6 ${loaded ? "bg-leaf/40" : ""}`}>
        <p className="eyebrow">{pick}</p>
        <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {KIND_ORDER.map((k) => {
            const inner = (
              <>
                <span className={`flex h-14 w-full items-center justify-center rounded-xl ${TONE[KINDS[k].tone]}`}>
                  <KindGlyph kind={k} className="h-8 text-ink transition-transform group-hover:scale-110" />
                </span>
                <span className="text-[0.8rem] font-semibold leading-tight">{t.kinds[k].label}</span>
              </>
            );
            return (
              <li key={k}>
                {loaded ? (
                  <button
                    type="button"
                    className={`${tile} bg-white/70 shadow-soft hover:-translate-y-0.5`}
                    onClick={() => {
                      setHandoff(files);
                      router.push(href(locale, `/${target(k, format)}`));
                    }}
                  >
                    {inner}
                  </button>
                ) : (
                  <Link href={href(locale, `/${KINDS[k].hub}`)} className={tile}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
