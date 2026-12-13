import { Icon } from "@/components/icon";
import { HeroScene } from "@/components/hero-scene";

export function Hero() {
  return (
    <section id="hero" className="dc-hero dc-noise relative isolate mx-auto flex min-h-[calc(100svh-90px)] max-w-7xl items-center px-5 pb-28 pt-16 sm:px-8 lg:min-h-[820px] lg:px-10">
      <div className="dc-grid dc-grid-move absolute inset-x-0 top-0 -z-10 h-[760px]" />
      <div className="dc-spotlight pointer-events-none absolute inset-0 -z-10" />
      <div className="dc-aurora absolute -right-48 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-[#075BFF]/20 blur-[130px]" />
      <div className="dc-aurora dc-aurora-2 absolute -left-40 top-44 -z-10 h-[430px] w-[430px] rounded-full bg-[#792BFF]/20 blur-[130px]" />

      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
        <div className="relative z-10">
          <div className="dc-rise mb-7 inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/20 bg-[#00D9FF]/[.06] px-4 py-2 text-[11px] font-bold text-[#7cecff] backdrop-blur" style={{ animationDelay: ".1s" }}>
            <span className="dc-ping relative h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]" />
            یک حرکت متن‌باز برای آینده دیجیتال افغانستان
          </div>
          <h1 className="max-w-3xl text-[2.65rem] font-black leading-[1.55] tracking-tight sm:text-5xl lg:text-[4.1rem]">
            <span className="dc-line-mask"><span className="dc-hline" style={{ animationDelay: ".25s" }}>بخشی از اینترنت،</span></span>
            <span className="dc-line-mask"><span className="dc-hline" style={{ animationDelay: ".42s" }}><span className="dc-gradient-text dc-shimmer">برای دری‌زبان‌ها.</span></span></span>
          </h1>
          <p className="dc-rise mt-7 max-w-2xl text-sm leading-9 text-[#A5A5BC] sm:text-base sm:leading-10" style={{ animationDelay: ".65s" }}>
            دری کامیونیتی یک حرکت متن‌باز برای ساخت ابزارها، منابع و تجربه‌های دیجیتال مفید به زبان‌های دری و پشتو است؛
            با هدف تقویت زیرساخت تکنولوژی افغانستان.
          </p>
          <div className="dc-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".8s" }}>
            <a href="#about" data-magnetic className="dc-button dc-shine dc-cta-glow relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-950/50">
              آشنایی با ما <Icon name="arrow-left" />
            </a>
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer"
              className="dc-button inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[.04] px-6 py-3.5 text-sm font-bold text-[#E8E8F5] backdrop-blur hover:border-[#8b75ff]/50 hover:bg-white/[.08]">
              مشارکت در گیت‌هاب <Icon name="arrow-up-right" />
            </a>
            <a href="/ideas"
              className="dc-button inline-flex items-center gap-3 rounded-xl border border-[#8b65ff]/35 bg-[#792BFF]/10 px-6 py-3.5 text-sm font-bold text-[#E8E8F5] backdrop-blur hover:border-[#00D9FF]/50 hover:bg-[#792BFF]/20">
              ایده‌ها <Icon name="lightbulb" />
            </a>
          </div>
          <div className="dc-rise mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-medium text-[#77778F]" style={{ animationDelay: ".95s" }}>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />متن‌باز و در دسترس</span>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#8b65ff]" />ساخته‌شده برای نیازهای واقعی</span>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#2783ff]" />با مشارکت جامعه</span>
          </div>
        </div>

        <div className="dc-stage relative mx-auto flex min-h-[380px] w-full max-w-[520px] items-center justify-center sm:min-h-[520px]">
          <HeroScene />
          <div className="absolute h-[240px] w-[240px] rounded-full bg-[#075BFF]/25 blur-[90px] sm:h-[320px] sm:w-[320px]" />
          <div className="dc-tilt relative z-10 flex h-[230px] w-[230px] items-center justify-center sm:h-[310px] sm:w-[310px]">
            <div className="dc-float dc-pop h-full w-full">
              <img src="/dari-community-logo.webp" alt="لوگوی سه‌بعدی دری کامیونیتی" className="h-full w-full object-contain drop-shadow-[0_0_48px_rgba(0,140,255,.45)]" />
            </div>
          </div>
          <div className="dc-chip dc-chip-a absolute right-0 top-[12%] z-20 rounded-xl border border-white/10 bg-[#111222]/70 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] tracking-[.18em] text-[#77778F]" dir="ltr">OPEN SOURCE</p>
            <p className="mt-1 text-xs font-bold text-white">آزاد برای ساختن</p>
          </div>
          <div className="dc-chip dc-chip-b absolute bottom-[10%] left-0 z-20 rounded-xl border border-[#8b65ff]/20 bg-[#111222]/75 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] tracking-[.18em] text-[#8c7bcb]" dir="ltr">BUILT FOR COMMUNITY</p>
            <p className="mt-1 text-xs font-bold text-white">از جامعه، برای جامعه</p>
          </div>
        </div>
      </div>
      <a href="#about" className="dc-rise absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[.25em] text-[#686880]" style={{ animationDelay: "1.3s" }} aria-label="رفتن به بخش بعدی">
        <span>SCROLL TO EXPLORE</span>
        <span className="dc-mouse"><span className="dc-mouse-dot" /></span>
      </a>
    </section>
  );
}
