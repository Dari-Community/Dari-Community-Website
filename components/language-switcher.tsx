'use client'

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { localeMeta, localePath, locales, stripLocale, type Locale } from "@/lib/i18n";

function useTargets() {
  const pathname = usePathname() ?? "/";
  const rest = stripLocale(pathname);
  return (l: Locale) => localePath(l, rest);
}

function go(e: React.MouseEvent<HTMLAnchorElement>) {
  // keep the section the visitor is reading
  const hash = window.location.hash;
  if (hash) { e.preventDefault(); window.location.href = e.currentTarget.getAttribute("href") + hash; }
}

/** Desktop: a compact pill that opens a small card of languages. */
export function LanguageSwitcher() {
  const { lang, t } = useI18n();
  const target = useTargets();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("pointerdown", close); window.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={open} aria-label={t.nav.language}
        className="dc-lang-btn flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-3 text-xs font-bold text-[#D6D6E5] transition hover:border-[#00D9FF]/40">
        <svg viewBox="0 0 24 24" className="dc-globe h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span>{localeMeta[lang].short}</span>
      </button>
      <div role="listbox" data-open={open ? "1" : "0"} className="dc-lang-pop absolute end-0 top-[calc(100%+10px)] w-48 rounded-2xl border border-white/10 bg-[#0d0e1c]/95 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        {locales.map((l, i) => (
          <a key={l} href={target(l)} onClick={go} role="option" aria-selected={l === lang} hrefLang={localeMeta[l].htmlLang} lang={localeMeta[l].htmlLang}
            style={{ transitionDelay: open ? `${60 + i * 50}ms` : "0ms" }}
            className={`dc-lang-opt flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold transition ${l === lang ? "bg-gradient-to-l from-[#075BFF]/25 to-[#792BFF]/20 text-white" : "text-[#A5A5BC] hover:bg-white/[.06] hover:text-white"}`}>
            <span>{localeMeta[l].label}</span>
            <span className="font-mono text-[10px] uppercase opacity-60">{l === "fa" ? "prs" : l}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Mobile menu: a segmented control with a sliding highlight. */
export function LanguageSegments({ tabIndex }: { tabIndex: number }) {
  const { lang, t } = useI18n();
  const target = useTargets();
  const idx = locales.indexOf(lang);
  return (
    <div>
      <p className="mb-3 text-[10px] font-bold tracking-[.25em] text-[#606078]">{t.nav.language}</p>
      <div className="relative grid grid-cols-3 rounded-2xl border border-white/10 bg-white/[.04] p-1">
        <span className="dc-tab-pill absolute inset-y-1 rounded-xl" style={{ width: "calc((100% - 8px) / 3)", insetInlineStart: `calc(4px + ${idx} * (100% - 8px) / 3)` }} />
        {locales.map((l) => (
          <a key={l} href={target(l)} onClick={go} tabIndex={tabIndex} hrefLang={localeMeta[l].htmlLang} lang={localeMeta[l].htmlLang} aria-current={l === lang ? "true" : undefined}
            className={`dc-tab-on relative z-10 py-3 text-center text-sm font-extrabold ${l === lang ? "text-white" : "text-[#8a8aa3]"}`}>
            {localeMeta[l].label}
          </a>
        ))}
      </div>
    </div>
  );
}
