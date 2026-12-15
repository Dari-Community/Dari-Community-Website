export const locales = ["fa", "ps", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fa";

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; dir: "rtl" | "ltr"; og: string }> = {
  fa: { label: "فارسی", short: "فارسی", htmlLang: "fa-AF", dir: "rtl", og: "fa_AF" },
  ps: { label: "پښتو", short: "پښتو", htmlLang: "ps-AF", dir: "rtl", og: "ps_AF" },
  en: { label: "English", short: "EN", htmlLang: "en", dir: "ltr", og: "en_US" },
};

export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Persian lives at clean URLs; other languages get a prefix. `path` starts with "/" and may carry a hash. */
export function localePath(lang: Locale, path = "/") {
  if (lang === defaultLocale) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** Strip a locale prefix from a pathname. */
export function stripLocale(pathname: string) {
  const seg = pathname.split("/")[1];
  if (seg && hasLocale(seg)) return pathname.slice(seg.length + 1) || "/";
  return pathname || "/";
}
