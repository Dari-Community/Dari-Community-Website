'use client'

import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";
import { useI18n } from "@/components/i18n-provider";

const GH = "https://github.com/Dari-Community/";

type DatasetKey = keyof ReturnType<typeof useI18n>["t"]["ecosystem"]["datasets"];
type AppKey = keyof ReturnType<typeof useI18n>["t"]["ecosystem"]["apps"];
type ProjectKey = keyof ReturnType<typeof useI18n>["t"]["ecosystem"]["projects"];

const datasets: { key: DatasetKey; en: string; site: string; repo: string }[] = [
  { key: "woluswali", en: "Afghanistan Districts", site: "https://dari-community.github.io/datasets-afghanistan-woluswali/", repo: GH + "datasets-afghanistan-woluswali" },
  { key: "provinces", en: "Afghanistan Provinces", site: "https://dari-community.github.io/dataset-afghanistan-provinces/", repo: GH + "dataset-afghanistan-provinces" },
  { key: "calendar", en: "Solar Hijri Calendar", site: "https://dari-community.github.io/dataset-solar-hijri-calendar/", repo: GH + "dataset-solar-hijri-calendar" },
  { key: "countries", en: "Country Codes", site: "https://dari-community.github.io/dataset-country-codes/", repo: GH + "dataset-country-codes" },
  { key: "differences", en: "Dari–Persian Differences", site: "https://dari-community.github.io/dataset-dari-persian-differences/", repo: GH + "dataset-dari-persian-differences" },
  { key: "svgData", en: "SVG World Maps Data", site: "https://svg-world-maps.vercel.app/", repo: GH + "svg-world-maps-data" },
];

const apps: { key: AppKey; site: string; repo: string; icon: string; color: string }[] = [
  { key: "gheymat", site: "https://dari-community.github.io/Gheymat-Chap/", repo: GH + "Gheymat-Chap", icon: "https://dari-community.github.io/Gheymat-Chap/assets/android-chrome-192x192.png", color: "#059669" },
  { key: "mima", site: "https://mima-translator.vercel.app", repo: GH + "mima-translator", icon: "https://mima-translator.vercel.app/icons/icon-192.png", color: "#c9a46a" },
  { key: "zakat", site: "https://dari-community.github.io/zakat-ushr-calculator/", repo: GH + "zakat-ushr-calculator", icon: "https://dari-community.github.io/zakat-ushr-calculator/icons/icon-192.png", color: "#0A362D" },
  { key: "paymana", site: "https://dari-community.github.io/paymana/", repo: GH + "paymana", icon: "https://dari-community.github.io/paymana/icons/icon-192.png", color: "#0F2557" },
];

const projects: { key: ProjectKey; en: string; site?: string; repo: string }[] = [
  { key: "fundamentals", en: "Programming Fundamentals", site: "https://dari-community.github.io/Programming-Fundamentals/", repo: GH + "Programming-Fundamentals" },
  { key: "tarhsaz", en: "Tarhsaz", site: "https://dari-community.github.io/Tarhsaz/", repo: GH + "Tarhsaz" },
  { key: "rasid", en: "Rasid Khan", site: "https://dari-community.github.io/Rasid-Khan/", repo: GH + "Rasid-Khan" },
  { key: "svgMaps", en: "SVG World Maps", site: "https://svg-world-maps.vercel.app/", repo: GH + "svg-world-maps" },
  { key: "starter", en: "Starter", repo: GH + "starter" },
];

const tabIds = ["datasets", "apps", "projects"] as const;
const tabEn = { datasets: "DATASETS", apps: "APP STORE", projects: "PROJECTS" };
const counts = { datasets: datasets.length, apps: apps.length, projects: projects.length };
type TabId = (typeof tabIds)[number];

export function Ecosystem() {
  const { t: dict } = useI18n();
  const e = dict.ecosystem;
  const [tab, setTab] = useState<TabId>("datasets");
  const idx = tabIds.indexOf(tab);
  const tabs = tabIds.map((id) => ({ id, label: e.tabs[id], en: tabEn[id], count: counts[id] }));

  return (
    <section id="ecosystem" className="relative border-y border-white/[.06] bg-[#080812] py-24 sm:py-32">
      <div className="dc-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="03 / OUR ECOSYSTEM" title={e.title} description={e.description} />

          <div role="tablist" aria-label={e.tabsLabel} data-no-reveal className="dc-tabs relative grid w-full grid-cols-3 rounded-2xl border border-white/10 bg-white/[.03] p-1.5 backdrop-blur lg:w-[440px]">
            <span className="dc-tab-pill absolute inset-y-1.5 rounded-xl" style={{ width: "calc((100% - 12px) / 3)", insetInlineStart: `calc(6px + ${idx} * (100% - 12px) / 3)` }} />
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`relative z-10 flex flex-col items-center gap-0.5 rounded-xl px-2 py-2.5 transition-colors ${tab === t.id ? "dc-tab-on text-white" : "text-[#8a8aa3] hover:text-white"}`}>
                <span className="text-xs font-extrabold sm:text-sm">{t.label} <span className="font-mono text-[10px] opacity-60">{t.count}</span></span>
                <span className="text-[8px] tracking-[.2em] opacity-60" dir="ltr">{t.en}</span>
              </button>
            ))}
          </div>
        </div>

        <div key={tab} role="tabpanel" data-no-reveal className="mt-12">
          {tab === "datasets" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {datasets.map((d, i) => { const x = e.datasets[d.key]; return (
                <article key={d.repo} className="dc-card dc-pop-in flex flex-col rounded-2xl border border-white/[.08] bg-[#0B0B16] p-6" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/25 bg-gradient-to-br from-[#00D9FF]/15 to-[#075BFF]/10 text-[#55DFFF]"><Icon name="list" className="h-5 w-5" /></span>
                    <span className="rounded-full border border-[#8b65ff]/30 bg-[#792BFF]/10 px-3 py-1 text-[10px] font-bold text-[#c4b0ff]">{x.stat}</span>
                  </div>
                  <p className="mt-6 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{d.en}</p>
                  <h3 className="mt-2 text-lg font-extrabold">{x.name}</h3>
                  <p className="mt-2 flex-1 text-xs leading-7 text-[#9292AA]">{x.desc}</p>
                  <div className="mt-6 flex gap-2">
                    <a href={d.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-4 py-2.5 text-xs font-extrabold text-white">{e.viewApi} <Icon name="arrow-up-right" className="h-3.5 w-3.5" /></a>
                    <a href={d.repo} target="_blank" rel="noreferrer" aria-label={`${e.codeOn}: ${x.name}`} className="dc-button inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[.04] px-3.5 text-[#cfcfe0] hover:bg-white/[.08]"><Icon name="code" /></a>
                  </div>
                </article>
              ); })}
            </div>
          )}

          {tab === "apps" && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {apps.map((a, i) => { const x = e.apps[a.key]; return (
                  <article key={a.repo} className="dc-card dc-pop-in group flex items-center gap-4 rounded-3xl border border-white/[.08] bg-[#0B0B16] p-4 sm:gap-5 sm:p-5" style={{ animationDelay: `${i * 80}ms` }}>
                    <div className="relative shrink-0">
                      <div className="absolute inset-0 rounded-[22px] opacity-60 blur-xl transition group-hover:opacity-100" style={{ background: a.color }} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.icon} alt="" width={76} height={76} loading="lazy" className="relative h-16 w-16 rounded-[20px] border border-white/10 object-cover shadow-xl transition duration-500 group-hover:-rotate-6 group-hover:scale-105 sm:h-[76px] sm:w-[76px] sm:rounded-[22px]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-extrabold sm:text-lg">{x.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-6 text-[#9292AA] sm:text-xs">{x.desc}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {x.tags.map((t) => <span key={t} className="rounded-md bg-white/[.06] px-2 py-0.5 text-[9px] text-[#b5b5c9]">{t}</span>)}
                        <span className="rounded-md bg-[#00D9FF]/10 px-2 py-0.5 text-[9px] font-bold text-[#7cecff]" dir="ltr">PWA</span>
                      </div>
                    </div>
                    <a href={a.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative shrink-0 overflow-hidden rounded-full bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-5 py-2 text-xs font-extrabold text-white shadow-lg shadow-blue-900/40">{e.install}</a>
                  </article>
                ); })}
              </div>
              <p className="mt-6 flex items-center gap-2 text-[11px] leading-6 text-[#77778F]">
                <Icon name="lightbulb" className="h-3.5 w-3.5 text-[#55DFFF]" />
                {e.installHint}
              </p>
            </div>
          )}

          {tab === "projects" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => { const x = e.projects[p.key]; return (
                <article key={p.repo} className="dc-card dc-pop-in flex flex-col rounded-2xl border border-white/[.08] bg-[#0B0B16] p-6" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-[10px] font-bold text-[#cfcfe0]">{x.kind}</span>
                    <span className="font-mono text-[10px] text-[#606078]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-6 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{p.en}</p>
                  <h3 className="mt-2 text-lg font-extrabold">{x.name}</h3>
                  <p className="mt-2 flex-1 text-xs leading-7 text-[#9292AA]">{x.desc}</p>
                  <div className="mt-6 flex gap-2">
                    {p.site && <a href={p.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-4 py-2.5 text-xs font-extrabold text-white">{e.open} <Icon name="arrow-up-right" className="h-3.5 w-3.5" /></a>}
                    <a href={p.repo} target="_blank" rel="noreferrer" className={`dc-button inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-3.5 py-2.5 text-xs font-bold text-[#cfcfe0] hover:bg-white/[.08] ${p.site ? "" : "flex-1"}`}><Icon name="code" />{p.site ? "" : e.github}</a>
                  </div>
                </article>
              ); })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
