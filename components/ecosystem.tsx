'use client'

import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon";

const GH = "https://github.com/Dari-Community/";

type Dataset = { name: string; en: string; desc: string; stat: string; site: string; repo: string };
type App = { name: string; desc: string; site: string; repo: string; icon: string; color: string; tags: string[] };
type Project = { name: string; en: string; desc: string; site?: string; repo: string; kind: string };

const datasets: Dataset[] = [
  { name: "ولسوالی‌های افغانستان", en: "Afghanistan Districts", desc: "اطلاعات ابتدایی ولسوالی‌ها در ۳۴ ولایت، به دری، پشتو و انگلیسی.", stat: "۴۲۲ ولسوالی", site: "https://dari-community.github.io/datasets-afghanistan-woluswali/", repo: GH + "datasets-afghanistan-woluswali" },
  { name: "ولایات افغانستان", en: "Afghanistan Provinces", desc: "اطلاعات ابتدایی همهٔ ولایات؛ بدون سرور، کلید API یا فریم‌ورک.", stat: "۳۴ ولایت", site: "https://dari-community.github.io/dataset-afghanistan-provinces/", repo: GH + "dataset-afghanistan-provinces" },
  { name: "تقویم هجری شمسی", en: "Solar Hijri Calendar", desc: "نام ماه‌ها، روزهای هفته و فصل‌ها به دری، پشتو و انگلیسی با تطبیق میلادی.", stat: "API عمومی", site: "https://dari-community.github.io/dataset-solar-hijri-calendar/", repo: GH + "dataset-solar-hijri-calendar" },
  { name: "کدهای کشورها", en: "Country Codes", desc: "نام کشورها و قلمروها به سه زبان، با کدهای ISO و کد تماس بین‌المللی.", stat: "API عمومی", site: "https://dari-community.github.io/dataset-country-codes/", repo: GH + "dataset-country-codes" },
  { name: "تفاوت‌های دری و فارسی", en: "Dari–Persian Differences", desc: "واژه‌ها، کاربردها و تلفظ‌هایی که در دری و فارسی ایران فرق دارند، با منبع.", stat: "API عمومی", site: "https://dari-community.github.io/dataset-dari-persian-differences/", repo: GH + "dataset-dari-persian-differences" },
  { name: "داده‌های نقشهٔ SVG", en: "SVG World Maps Data", desc: "فایل‌های خام نقشه‌های SVG که کتابخانهٔ svg-world-maps را پشتیبانی می‌کنند.", stat: "SVG", site: "https://svg-world-maps.vercel.app/", repo: GH + "svg-world-maps-data" },
];

const apps: App[] = [
  { name: "قیمت‌چاپ", desc: "برچسب قیمت با بارکد بسازید و روی A4 چاپ کنید.", site: "https://dari-community.github.io/Gheymat-Chap/", repo: GH + "Gheymat-Chap", icon: "https://dari-community.github.io/Gheymat-Chap/assets/android-chrome-192x192.png", color: "#059669", tags: ["آفلاین", "دری و پښتو"] },
  { name: "میما مترجم", desc: "ترجمهٔ انگلیسی، دری و پشتو به زبان تخصص شما.", site: "https://mima-translator.vercel.app", repo: GH + "mima-translator", icon: "https://mima-translator.vercel.app/icons/icon-192.png", color: "#c9a46a", tags: ["سه زبان", "رایگان"] },
  { name: "زکات و عشر", desc: "حساب زکات مال و عشر زراعت بر پایهٔ فقه حنفی.", site: "https://dari-community.github.io/zakat-ushr-calculator/", repo: GH + "zakat-ushr-calculator", icon: "https://dari-community.github.io/zakat-ushr-calculator/icons/icon-192.png", color: "#0A362D", tags: ["آفلاین", "بدون سرور"] },
  { name: "پیمانه", desc: "تبدیل سیر، من، جریب و گز به کیلوگرام، هکتار و متر.", site: "https://dari-community.github.io/paymana/", repo: GH + "paymana", icon: "https://dari-community.github.io/paymana/icons/icon-192.png", color: "#0F2557", tags: ["آفلاین", "دری و پښتو"] },
];

const projects: Project[] = [
  { name: "مبانی برنامه‌نویسی", en: "Programming Fundamentals", desc: "آموزش تعاملی مفاهیم بنیادی برنامه‌نویسی به دری و پشتو، از صفر.", site: "https://dari-community.github.io/Programming-Fundamentals/", repo: GH + "Programming-Fundamentals", kind: "آموزش" },
  { name: "واژه‌یاب", en: "Vajeyab", desc: "گنجینهٔ واژه‌های دری برای جست‌وجو و یافتن واژه.", site: "https://dari-community.github.io/vajeyab/", repo: GH + "vajeyab", kind: "زبان" },
  { name: "طرح‌ساز", en: "Tarhsaz", desc: "ساخت پوستر متنی فارسی/دری در مرورگر با خروجی PNG.", site: "https://dari-community.github.io/Tarhsaz/", repo: GH + "Tarhsaz", kind: "طراحی" },
  { name: "رسیدخوان", en: "Rasid Khan", desc: "حساب خرید: کالا وارد کنید و مجموع و تخفیف را ببینید.", site: "https://dari-community.github.io/Rasid-Khan/", repo: GH + "Rasid-Khan", kind: "ابزار" },
  { name: "نقشه‌های SVG جهان", en: "SVG World Maps", desc: "نقشه‌های SVG سبک و قابل شخصی‌سازی برای پروژه‌های جاوااسکریپت.", site: "https://svg-world-maps.vercel.app/", repo: GH + "svg-world-maps", kind: "کتابخانه" },
  { name: "داشبورد Issueها", en: "Issues Dashboard", desc: "مشاهدهٔ یک‌جای Issueهای همهٔ مخزن‌های یک سازمان گیت‌هاب.", site: "https://dari-community.github.io/Issues-Dashboard/", repo: GH + "Issues-Dashboard", kind: "ابزار" },
  { name: "قالب شروع", en: "Starter", desc: "قالب یک‌دست برای شروع پروژه‌های متن‌باز دری کامیونیتی.", repo: GH + "starter", kind: "قالب" },
];

const tabs = [
  { id: "datasets", label: "دیتاست‌ها", en: "DATASETS", count: datasets.length },
  { id: "apps", label: "فروشگاه اپ", en: "APP STORE", count: apps.length },
  { id: "projects", label: "پروژه‌ها", en: "PROJECTS", count: projects.length },
] as const;
type TabId = (typeof tabs)[number]["id"];

export function Ecosystem() {
  const [tab, setTab] = useState<TabId>("datasets");
  const idx = tabs.findIndex((t) => t.id === tab);

  return (
    <section id="ecosystem" className="relative border-y border-white/[.06] bg-[#080812] py-24 sm:py-32">
      <div className="dc-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="03 / OUR ECOSYSTEM" title="هرچه ساخته‌ایم، آزاد برای همه." description="دیتاست‌های باز، اپ‌هایی که مثل یک برنامه نصب می‌شوند، و پروژه‌هایی که هر کسی می‌تواند از آن‌ها استفاده کند یا در ساختشان سهم بگیرد." />

          <div role="tablist" aria-label="بخش‌های اکوسیستم" data-no-reveal className="dc-tabs relative grid w-full grid-cols-3 rounded-2xl border border-white/10 bg-white/[.03] p-1.5 backdrop-blur lg:w-[440px]">
            <span className="dc-tab-pill absolute inset-y-1.5 rounded-xl" style={{ width: "calc((100% - 12px) / 3)", insetInlineStart: `calc(6px + ${idx} * (100% - 12px) / 3)` }} />
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`relative z-10 flex flex-col items-center gap-0.5 rounded-xl px-2 py-2.5 transition-colors ${tab === t.id ? "text-white" : "text-[#8a8aa3] hover:text-white"}`}>
                <span className="text-xs font-extrabold sm:text-sm">{t.label} <span className="font-mono text-[10px] opacity-60">{t.count}</span></span>
                <span className="text-[8px] tracking-[.2em] opacity-60" dir="ltr">{t.en}</span>
              </button>
            ))}
          </div>
        </div>

        <div key={tab} role="tabpanel" data-no-reveal className="mt-12">
          {tab === "datasets" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {datasets.map((d, i) => (
                <article key={d.repo} className="dc-card dc-pop-in flex flex-col rounded-2xl border border-white/[.08] bg-[#0B0B16] p-6" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/25 bg-gradient-to-br from-[#00D9FF]/15 to-[#075BFF]/10 text-[#55DFFF]"><Icon name="list" className="h-5 w-5" /></span>
                    <span className="rounded-full border border-[#8b65ff]/30 bg-[#792BFF]/10 px-3 py-1 text-[10px] font-bold text-[#c4b0ff]">{d.stat}</span>
                  </div>
                  <p className="mt-6 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{d.en}</p>
                  <h3 className="mt-2 text-lg font-extrabold">{d.name}</h3>
                  <p className="mt-2 flex-1 text-xs leading-7 text-[#9292AA]">{d.desc}</p>
                  <div className="mt-6 flex gap-2">
                    <a href={d.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-4 py-2.5 text-xs font-extrabold text-white">مشاهده و API <Icon name="arrow-up-right" className="h-3.5 w-3.5" /></a>
                    <a href={d.repo} target="_blank" rel="noreferrer" aria-label={`کد ${d.name} در گیت‌هاب`} className="dc-button inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[.04] px-3.5 text-[#cfcfe0] hover:bg-white/[.08]"><Icon name="code" /></a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === "apps" && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {apps.map((a, i) => (
                  <article key={a.repo} className="dc-card dc-pop-in group flex items-center gap-4 rounded-3xl border border-white/[.08] bg-[#0B0B16] p-4 sm:gap-5 sm:p-5" style={{ animationDelay: `${i * 80}ms` }}>
                    <div className="relative shrink-0">
                      <div className="absolute inset-0 rounded-[22px] opacity-60 blur-xl transition group-hover:opacity-100" style={{ background: a.color }} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.icon} alt="" width={76} height={76} loading="lazy" className="relative h-16 w-16 rounded-[20px] border border-white/10 object-cover shadow-xl transition duration-500 group-hover:-rotate-6 group-hover:scale-105 sm:h-[76px] sm:w-[76px] sm:rounded-[22px]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-base font-extrabold sm:text-lg">{a.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-6 text-[#9292AA] sm:text-xs">{a.desc}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {a.tags.map((t) => <span key={t} className="rounded-md bg-white/[.06] px-2 py-0.5 text-[9px] text-[#b5b5c9]">{t}</span>)}
                        <span className="rounded-md bg-[#00D9FF]/10 px-2 py-0.5 text-[9px] font-bold text-[#7cecff]" dir="ltr">PWA</span>
                      </div>
                    </div>
                    <a href={a.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative shrink-0 overflow-hidden rounded-full bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-5 py-2 text-xs font-extrabold text-white shadow-lg shadow-blue-900/40">نصب</a>
                  </article>
                ))}
              </div>
              <p className="mt-6 flex items-center gap-2 text-[11px] leading-6 text-[#77778F]">
                <Icon name="lightbulb" className="h-3.5 w-3.5 text-[#55DFFF]" />
                با «نصب» اپ باز می‌شود؛ از منوی مرورگر «Install app» یا «Add to Home Screen» را بزنید تا مثل یک برنامه روی گوشی یا کمپیوتر شما بماند و بدون انترنت هم کار کند.
              </p>
            </div>
          )}

          {tab === "projects" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <article key={p.repo} className="dc-card dc-pop-in flex flex-col rounded-2xl border border-white/[.08] bg-[#0B0B16] p-6" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-[10px] font-bold text-[#cfcfe0]">{p.kind}</span>
                    <span className="font-mono text-[10px] text-[#606078]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-6 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{p.en}</p>
                  <h3 className="mt-2 text-lg font-extrabold">{p.name}</h3>
                  <p className="mt-2 flex-1 text-xs leading-7 text-[#9292AA]">{p.desc}</p>
                  <div className="mt-6 flex gap-2">
                    {p.site && <a href={p.site} target="_blank" rel="noreferrer" className="dc-button dc-shine relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-4 py-2.5 text-xs font-extrabold text-white">باز کردن <Icon name="arrow-up-right" className="h-3.5 w-3.5" /></a>}
                    <a href={p.repo} target="_blank" rel="noreferrer" className={`dc-button inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-3.5 py-2.5 text-xs font-bold text-[#cfcfe0] hover:bg-white/[.08] ${p.site ? "" : "flex-1"}`}><Icon name="code" />{p.site ? "" : "گیت‌هاب"}</a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
