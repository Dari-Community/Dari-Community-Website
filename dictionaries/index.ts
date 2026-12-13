import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "./fa";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fa: () => import("./fa").then((m) => m.default),
  ps: () => import("./ps").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
};

export const getDictionary = (lang: Locale) => dictionaries[lang]();
export type { Dictionary };
