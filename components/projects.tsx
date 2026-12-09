import { SectionHeading } from "@/components/section-heading";
import { Icon, type IconName } from "@/components/icon";

const projects: { id: string; name: string; type: string; desc: string; href: string; accent: string; glyph: IconName; label: string }[] = [
  {
    id: "01",
    name: "Afghanistan Provinces API",
    type: "DATA / API",
    desc: "داده‌ها و API چندزبانه برای دسترسی آسان به اطلاعات ولایت‌های افغانستان، با پشتیبانی از دری، انگلیسی و پشتو.",
    href: "https://github.com/Dari-Community/Afghanistan-Provinces-API",
    accent: "from-[#006bff]/25 to-[#00d9ff]/5",
    glyph: "command",
    label: "اطلاعات افغانستان",
  },
  {
    id: "02",
    name: "Country Codes API",
    type: "DATA / API",
    desc: "API عمومی و رایگان برای دریافت نام کشورها و قلمروها به زبان‌های دری، انگلیسی و پشتو، همراه با کدهای استاندارد ISO و کدهای تماس بین‌المللی.",
    href: "https://github.com/Dari-Community/Country-Codes-API",
    accent: "from-[#663bff]/25 to-[#168dff]/5",
    glyph: "hash",
    label: "داده‌های چندزبانه",
  },
  {
    id: "03",
    name: "Tarhsaz",
    type: "CREATIVE TOOL",
    desc: "ابزاری سبک و رایگان برای ساخت پوسترهای متنی با زبان فارسی/دری؛ با رابط ساده، خروجی PNG و اجرا مستقیم در مرورگر.",
    href: "https://github.com/Dari-Community/Tarhsaz",
    accent: "from-[#a12dff]/20 to-[#00d9ff]/5",
    glyph: "type",
    label: "ابزار طراحی",
  },
  {
    id: "04",
    name: "Rasid-Khan",
    type: "DAILY UTILITY",
    desc: "ابزاری ساده برای محاسبه خرید؛ کالاها را وارد کن، تعداد را تغییر بده و مجموع خرید و تخفیف را ببین.",
    href: "https://github.com/Dari-Community/Rasid-Khan",
    accent: "from-[#006bff]/20 to-[#a12dff]/10",
    glyph: "plus",
    label: "محاسبه خرید",
  },
  {
    id: "05",
    name: "Gheymat-Chap",
    type: "PRINTING TOOL",
    desc: "ابزار ساده و رایگان برای ساخت برچسب قیمت محصولات و چاپ چند برچسب روی یک برگه.",
    href: "https://github.com/Dari-Community/Gheymat-Chap",
    accent: "from-[#00a6c8]/20 to-[#075BFF]/10",
    glyph: "list",
    label: "چاپ برچسب قیمت",
  },
  {
    id: "06",
    name: "Programming Fundamentals",
    type: "EDUCATION",
    desc: "مسیر تعاملی برای آشنایی با مفاهیم بنیادین برنامه‌نویسی، با محتوای آموزشی به زبان دری و پشتو.",
    href: "https://github.com/Dari-Community/Programming-Fundamentals",
    accent: "from-[#a12dff]/20 to-[#00d9ff]/5",
    glyph: "code",
    label: "یادگیری برنامه‌نویسی",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden border-y border-white/[.06] bg-[#090914] py-24 sm:py-32">
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#075BFF]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="ایده‌ها در حال تبدیل‌شدن به ابزارند."
            description="از API و ابزارهای روزمره تا منابع آموزشی؛ پروژه‌هایی برای پاسخ به نیازهای واقعی جامعه."
          />
          <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer" className="mb-1 w-fit text-xs font-bold text-[#69DFFF] transition hover:text-white">
            همه پروژه‌ها در گیت‌هاب <Icon name="arrow-up-right" className="mr-1 inline-block h-3.5 w-3.5 align-middle" />
          </a>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="dc-card group relative overflow-hidden rounded-2xl border border-white/[.08] bg-[#0B0B16] p-6 sm:p-8"
            >
              <div className={`pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-gradient-to-br ${p.accent} blur-3xl transition duration-500 group-hover:scale-150`} />
              <div className="relative flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-mono text-[9px] tracking-[.15em] text-[#A5A5BC]" dir="ltr">
                  {p.type}
                </span>
                <span className="font-mono text-xs text-[#55556E]">{p.id}</span>
              </div>
              <div className="relative mt-9 flex items-end justify-between gap-5">
                <div>
                  <p className="text-[10px] font-bold text-[#63DFFF]">{p.label}</p>
                  <h3 className="mt-3 text-xl font-black leading-8 sm:text-2xl" dir="ltr">{p.name}</h3>
                  <p className="mt-3 max-w-lg text-xs leading-8 text-[#9292AA]">{p.desc}</p>
                </div>
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[.04] text-[#8A9BFF] transition group-hover:border-[#00D9FF]/40 group-hover:text-[#65E8FF]">
                  <Icon name={p.glyph} className="h-7 w-7" />
                </span>
              </div>
              <div className="relative mt-7 flex items-center justify-between border-t border-white/[.08] pt-5 text-[11px] font-bold text-[#B7B7CC]">
                <span>مشاهده مخزن پروژه</span>
                <span className="transition group-hover:-translate-x-1 group-hover:text-[#00D9FF]"><Icon name="arrow-left" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
