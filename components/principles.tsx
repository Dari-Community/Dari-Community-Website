import { SectionHeading } from "@/components/section-heading";
import { type IconName } from "@/components/icon";
import { PrinciplesDeck } from "@/components/principles-deck";

export type Principle = { n: string; title: string; en: string; text: string; icon: IconName };

const principles: Principle[] = [
  { n: "01", title: "ساده شروع می‌کنیم", en: "START SIMPLE", text: "از ساده‌ترین ابزار مناسب آغاز می‌کنیم؛ بدون پیچیدگی و وابستگی غیرضروری.", icon: "arrow-up-right" },
  { n: "02", title: "متن‌باز می‌سازیم", en: "OPEN BY DEFAULT", text: "پروژه‌ها را تا جای ممکن آزاد، قابل بررسی، استفاده و توسعه نگه می‌داریم.", icon: "command" },
  { n: "03", title: "مسئله واقعی را حل می‌کنیم", en: "REAL PROBLEMS", text: "اول نیاز را می‌شناسیم و بعد سراغ ساخت راه‌حلی کاربردی می‌رویم.", icon: "target" },
  { n: "04", title: "با جامعه رشد می‌کنیم", en: "COMMUNITY DRIVEN", text: "ایده، بازخورد، دانش و مشارکت هر فرد می‌تواند مسیر پروژه را بهتر کند.", icon: "sparkle" },
  { n: "05", title: "از نیازهای محلی آغاز می‌کنیم", en: "LOCAL FIRST", text: "زبان دری و نیازهای جامعه افغانستان بخشی از نقطه شروع طراحی ما هستند.", icon: "bolt" },
];

export function Principles() {
  return (
    <section id="principles" className="relative">
      <PrinciplesDeck principles={principles}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="02 / OUR PRINCIPLES" title="اصولی که مسیر ما را می‌سازند." description="تکنولوژی برای ما یک ابزار است؛ چیزی که باید با هدف، سادگی و مسئولیت ساخته شود." />
          <p className="hidden max-w-xs text-xs leading-7 text-[#77778F] md:block">هر تصمیم و هر پروژه باید با این پنج اصل هماهنگ باشد.</p>
        </div>
      </PrinciplesDeck>
    </section>
  );
}
