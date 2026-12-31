"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { fill, LOCALE_META } from "@/lib/i18n/config";
import type { Ui } from "@/lib/i18n/en/ui";

type Value = { locale: string; t: Ui };
const Context = createContext<Value | null>(null);

export function I18nProvider({ locale, ui, children }: { locale: string; ui: Ui; children: ReactNode }) {
  const value = useMemo(() => ({ locale, t: ui }), [locale, ui]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

/** Translated interface strings plus number and template formatting. */
export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return useMemo(
    () => ({
      ...value,
      n: (num: number) => num.toLocaleString(LOCALE_META[value.locale]?.html ?? value.locale),
      f: fill,
    }),
    [value],
  );
}
