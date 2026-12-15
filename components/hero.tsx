import { Icon } from "@/components/icon";
import type { Dictionary } from "@/dictionaries/fa";
import { localePath, type Locale } from "@/lib/i18n";
import { GITHUB, LOGO } from "@/lib/site";

export function Hero({ t, lang }: { t: Dictionary; lang: Locale }) {
  const h = t.hero;
  return (
    <section id="hero" className="relative isolate mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-12 sm:px-8 lg:min-h-[640px] lg:grid-cols-[1.15fr_.85fr] lg:pt-16">
      <div className="lc-rise">
        <p className="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--chip) px-4 py-1.5 text-[11px] font-bold text-(--accent)">
          <span className="h-1.5 w-1.5 rounded-full bg-(--ruby)" />{h.badge}
        </p>
        <h1 className="mt-6 text-[2.5rem] font-black leading-[1.5] tracking-tight sm:text-5xl lg:text-6xl">
          {h.line1}<br /><span className="text-(--accent)">{h.line2}</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-9 text-(--muted) sm:text-base">{h.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#about" className="lc-btn lc-btn-primary">{h.ctaAbout} <Icon name="arrow-left" className="lc-flip h-4 w-4" /></a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="lc-btn lc-btn-ghost">{h.ctaGithub} <Icon name="arrow-up-right" /></a>
          <a href={localePath(lang, "/ideas")} className="lc-btn lc-btn-ghost">{h.ctaIdeas} <Icon name="lightbulb" /></a>
        </div>
      </div>
      <div className="relative mx-auto flex h-[340px] w-full max-w-[420px] items-center justify-center sm:h-[460px]">
        <div className="lc-glow absolute inset-0 -z-10 rounded-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt={h.logoAlt} width={344} height={719} fetchPriority="high" className="lc-float h-full w-auto object-contain drop-shadow-[0_20px_40px_rgba(200,16,46,.35)]" />
      </div>
    </section>
  );
}
