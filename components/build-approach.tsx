import { SectionHeading } from "@/components/section-heading";
import { BgScene } from "@/components/bg-scene";

const steps = [
  { n: "01", title: "شناخت نیاز", text: "اول مشخص می‌کنیم چه مسئله‌ای وجود دارد و چه کسی به راه‌حل نیاز دارد." },
  { n: "02", title: "شروع ساده", text: "با HTML، CSS و JavaScript یا ساده‌ترین ابزار مناسب شروع می‌کنیم." },
  { n: "03", title: "ساخت و آزمایش", text: "راه‌حل را می‌سازیم، استفاده می‌کنیم و بر اساس بازخورد بهبود می‌دهیم." },
  { n: "04", title: "اشتراک با همه", text: "نتیجه را مستند و منتشر می‌کنیم تا دیگران هم استفاده و مشارکت کنند." },
];

export function BuildApproach() {
  return (
    <section id="approach" className="relative isolate overflow-hidden">
      <BgScene variant="wave" className="dc-wave-mask -z-10 opacity-80" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#050509] via-transparent to-[#050509]" />
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <div>
          <SectionHeading eyebrow="04 / HOW WE BUILD" title="پیچیدگی بیشتر، همیشه به معنی راه‌حل بهتر نیست." description="ما آگاهانه از پیچیده‌کردن پروژه‌ها دوری می‌کنیم. هدف ساخت تکنولوژی مفید است، نه استفاده از تکنولوژی صرفاً برای نمایش آن." />
          <div className="mt-8 rounded-2xl border border-[#075BFF]/20 bg-gradient-to-br from-[#075BFF]/10 to-[#792BFF]/[.06] p-5 backdrop-blur-md">
            <p className="text-xs leading-8 text-[#D7D7E8]">اگر HTML، CSS و JavaScript کافی باشند، از همان‌ها استفاده می‌کنیم. ابزارهای بزرگ‌تر زمانی وارد می‌شوند که واقعاً به آن‌ها نیاز داشته باشیم.</p>
          </div>
        </div>
        <div className="dc-steps relative space-y-0">
          <div className="absolute bottom-8 right-[17px] top-8 w-px bg-white/10" />
          <div className="dc-steps-fill absolute bottom-8 right-[17px] top-8 w-px origin-top bg-gradient-to-b from-[#00D9FF] via-[#345dff] to-[#792BFF] shadow-[0_0_12px_#00D9FF]" />
          {steps.map((step, i) => (
            <div key={step.n} className="relative flex gap-6 pb-9 last:pb-0">
              <div className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#00D9FF]/40 bg-[#0B0B16] font-mono text-[10px] font-bold text-[#6BE8FF] shadow-[0_0_22px_rgba(0,217,255,.12)]">{step.n}</div>
              <div className="flex-1 border-b border-white/[.08] pb-7 last:border-0">
                <p className="text-[9px] font-bold tracking-[.2em] text-[#77778F]" dir="ltr">STEP 0{i + 1}</p>
                <h3 className="mt-2 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-2 text-xs leading-8 text-[#9292AA]">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
