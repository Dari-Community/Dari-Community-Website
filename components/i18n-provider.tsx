'use client'

import { createContext, useContext, type ReactNode } from "react";
import type { Dictionary } from "@/dictionaries/fa";
import { localePath, type Locale } from "@/lib/i18n";

const I18nContext = createContext<{ lang: Locale; t: Dictionary } | null>(null);

export function I18nProvider({ lang, t, children }: { lang: Locale; t: Dictionary; children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return { ...ctx, href: (path: string) => localePath(ctx.lang, path) };
}
