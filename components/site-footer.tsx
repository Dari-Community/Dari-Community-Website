import { Suspense } from "react";
import { CurrentYear } from "./current-year";
import { Icon } from "@/components/icon";
import type { Dictionary } from "@/dictionaries/fa";
import { localePath, type Locale } from "@/lib/i18n";


export function SiteFooter({ t, lang }: { t: Dictionary; lang: Locale }) {
  const f = t.footer;
  const L = f.links;
  const explore: [string, string][] = [
    [L.about, localePath(lang, "/#about")],
    [L.principles, localePath(lang, "/#principles")],
    [L.ecosystem, localePath(lang, "/#ecosystem")],
    [L.approach, localePath(lang, "/#approach")],
    [L.contribute, localePath(lang, "/#contribute")],
  ];
  const build: [string, string][] = [
    [L.datasets, localePath(lang, "/#ecosystem")],
    [L.apps, localePath(lang, "/#ecosystem")],
    [L.ideas, localePath(lang, "/ideas")],
    [L.github, "https://github.com/Dari-Community"],
  ];
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[.07] bg-[#05050b]">
      <div className="dc-footer-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[900px] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(7,91,255,.28),rgba(121,43,255,.12),transparent)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/dari-community-logo.webp" alt="" className="h-12 w-12 object-contain" />
              <div>
                <p className="text-base font-extrabold" dir="ltr">Dari Community</p>
                <p className="mt-1 text-[11px] text-[#77778F]">{f.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-xs leading-8 text-[#9292AA]">{f.text}</p>
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer" data-magnetic
              className="dc-button dc-shine dc-cta-glow relative mt-7 inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-6 py-3.5 text-sm font-extrabold text-white">
              {f.cta} <Icon name="arrow-up-right" />
            </a>
          </div>
          <nav aria-label={f.explore}>
            <p className="text-[10px] font-extrabold tracking-[.22em] text-[#51DFFF]" dir="ltr">EXPLORE</p>
            <ul className="mt-5 space-y-3">
              {explore.map(([l, h]) => <li key={l + h}><a href={h} className="dc-flink text-sm text-[#A5A5BC]">{l}</a></li>)}
            </ul>
          </nav>
          <nav aria-label={f.build}>
            <p className="text-[10px] font-extrabold tracking-[.22em] text-[#51DFFF]" dir="ltr">BUILD</p>
            <ul className="mt-5 space-y-3">
              {build.map(([l, h]) => (
                <li key={l + h}>
                  <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="dc-flink inline-flex items-center gap-1.5 text-sm text-[#A5A5BC]">
                    {l}{h.startsWith("http") && <Icon name="arrow-up-right" className="h-3 w-3" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="dc-footer-word pointer-events-none select-none overflow-hidden text-center font-black leading-none tracking-tight" dir="ltr" aria-hidden="true">
        DARI COMMUNITY
      </div>
      <div className="border-t border-white/[.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-[11px] text-[#5F5F75] sm:flex-row sm:px-8 lg:px-10">
          <p>© <Suspense fallback={null}><CurrentYear /></Suspense> Dari Community · {f.rights}</p>
          <a href="#hero" className="dc-flink inline-flex items-center gap-2 text-[#8a8aa3]">{f.top} <Icon name="chevron-up" className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}
