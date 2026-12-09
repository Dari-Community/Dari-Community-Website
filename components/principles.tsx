import { SectionHeading } from "@/components/section-heading";
import { Icon, type IconName } from "@/components/icon";

const principles: { n: string; title: string; en: string; text: string; icon: IconName }[] = [
  { n: "01", title: "ساده شروع می‌کنیم", en: "START SIMPLE", text: "از ساده‌ترین ابزار مناسب آغاز می‌کنیم؛ بدون پیچیدگی و وابستگی غیرضروری.", icon: "arrow-up-right" },
  { n: "02", title: "متن‌باز می‌سازیم", en: "OPEN BY DEFAULT", text: "پروژه‌ها را تا جای ممکن آزاد، قابل بررسی، استفاده و توسعه نگه می‌داریم.", icon: "command" },
  { n: "03", title: "مسئله واقعی را حل می‌کنیم", en: "REAL PROBLEMS", text: "اول نیاز را می‌شناسیم و بعد سراغ ساخت راه‌حلی کاربردی می‌رویم.", icon: "target" },
  { n: "04", title: "با جامعه رشد می‌کنیم", en: "COMMUNITY DRIVEN", text: "ایده، بازخورد، دانش و مشارکت هر فرد می‌تواند مسیر پروژه را بهتر کند.", icon: "sparkle" },
  { n: "05", title: "از نیازهای محلی آغاز می‌کنیم", en: "LOCAL FIRST", text: "زبان دری و نیازهای جامعه افغانستان بخشی از نقطه شروع طراحی ما هستند.", icon: "bolt" },
];

export function Principles() {
  return (
    <section id="principles" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow="02 / OUR PRINCIPLES" title="اصولی که مسیر ما را می‌سازند." description="تکنولوژی برای ما یک ابزار است؛ چیزی که باید با هدف، سادگی و مسئولیت ساخته شود." />
        <p className="max-w-xs text-xs leading-7 text-[#77778F]">هر تصمیم و هر پروژه باید با این پنج اصل هماهنگ باشد.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {principles.map((p) => (
          <article key={p.n} className="dc-card group rounded-2xl border border-white/[.08] bg-[#0B0B16] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#606078]">{p.n}</span>
              <span className="text-[#55DFFF] transition duration-300 group-hover:scale-110 group-hover:text-[#A88BFF]"><Icon name={p.icon} className="h-6 w-6" /></span>
            </div>
            <p className="mt-10 text-[9px] font-bold tracking-[.15em] text-[#77778F]" dir="ltr">{p.en}</p>
            <h3 className="mt-3 text-base font-extrabold leading-7">{p.title}</h3>
            <p className="mt-3 text-xs leading-7 text-[#9292AA]">{p.text}</p>
            <div className="mt-7 h-px w-full dc-line opacity-40 transition group-hover:opacity-100" />
          </article>
        ))}
      </div>
    </section>
  );
}
