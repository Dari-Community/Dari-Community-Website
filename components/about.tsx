import { SectionHeading } from "@/components/section-heading";
import { AboutMarquee } from "@/components/about-marquee";

const mission = [
  "تقویت زیرساخت تکنولوژی افغانستان",
  "دسترس‌پذیر ساختن ابزارهای دیجیتال مفید",
  "پررنگ‌تر کردن حضور زبان دری در تکنولوژی",
  "گسترش همکاری متن‌باز و فرصت‌های یادگیری",
];

export function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden border-y border-white/[.06] bg-[#090914] py-24 sm:py-32">
      <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-l from-transparent to-[#10102a]/40" />
      <AboutMarquee />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-10">
        <SectionHeading eyebrow="01 / ABOUT US" title="تکنولوژی باید به زبان و نیاز مردم نزدیک باشد." description="دری کامیونیتی فضایی برای شناسایی نیازهای دیجیتال، طراحی راه‌حل و ساخت پروژه‌های آزاد و کاربردی است." />
        <div>
          <p className="text-sm leading-9 text-[#A5A5BC]">
            ما می‌خواهیم حضور زبان‌های دری و پشتو در دنیای تکنولوژی پررنگ‌تر شود و ابزارها و منابع دیجیتال مفید برای مردم افغانستان در دسترس باشند.
            این مسیر فقط درباره کدنویسی نیست؛ درباره همکاری، یادگیری، مستندسازی و تبدیل ایده‌های کوچک به منابعی است که دیگران هم بتوانند از آن‌ها استفاده کنند و توسعه‌شان بدهند.
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {mission.map((item, i) => (
              <div key={item} className="flex items-start gap-3 border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-[#55DFFF]">0{i + 1}</span>
                <p className="text-xs font-semibold leading-7 text-[#D6D6E5]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
