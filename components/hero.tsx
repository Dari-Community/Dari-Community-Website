import { Icon } from "@/components/icon";
export function Hero() {
  return (
    <section className="dc-noise relative isolate mx-auto flex min-h-[780px] max-w-7xl items-center px-5 pb-24 pt-20 sm:px-8 lg:min-h-[820px] lg:px-10">
      <div className="dc-grid absolute inset-x-0 top-0 -z-10 h-[760px]" />
      <div className="absolute -right-48 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-[#075BFF]/15 blur-[130px] dc-pulse" />
      <div className="absolute -left-40 top-44 -z-10 h-[430px] w-[430px] rounded-full bg-[#792BFF]/15 blur-[130px] dc-pulse" />
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
        <div className="dc-enter relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/20 bg-[#00D9FF]/[.06] px-4 py-2 text-[11px] font-bold text-[#7cecff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]" />
            یک حرکت متن‌باز برای آینده دیجیتال افغانستان
          </div>
          <h1 className="max-w-3xl text-[2.65rem] font-black leading-[1.55] tracking-tight sm:text-5xl lg:text-[4.1rem]">
            بخشی از اینترنت،
            <span className="dc-gradient-text block">برای دری‌زبان‌ها.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-9 text-[#A5A5BC] sm:text-base sm:leading-10">
            دری کامیونیتی یک حرکت متن‌باز برای ساخت ابزارها، منابع و تجربه‌های دیجیتال مفید به زبان‌های دری و پشتو است؛
            با هدف تقویت زیرساخت تکنولوژی افغانستان.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="dc-button inline-flex items-center gap-3 rounded-xl bg-gradient-to-l from-[#075BFF] to-[#087eea] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-950/50">
              مشاهده پروژه‌ها <Icon name="arrow-left" />
            </a>
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer"
              className="dc-button inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/[.04] px-6 py-3.5 text-sm font-bold text-[#E8E8F5] hover:border-[#8b75ff]/50 hover:bg-white/[.08]">
              مشارکت در گیت‌هاب <Icon name="arrow-up-right" />
            </a>
            <a href="/ideas"
              className="dc-button inline-flex items-center gap-3 rounded-xl border border-[#8b65ff]/35 bg-[#792BFF]/10 px-6 py-3.5 text-sm font-bold text-[#E8E8F5] hover:border-[#00D9FF]/50 hover:bg-[#792BFF]/20">
              ایده‌ها <Icon name="lightbulb" />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-medium text-[#77778F]">
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />متن‌باز و در دسترس</span>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#8b65ff]" />ساخته‌شده برای نیازهای واقعی</span>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-[#2783ff]" />با مشارکت جامعه</span>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[390px] w-full max-w-[510px] items-center justify-center sm:min-h-[510px]">
          <div className="absolute h-[310px] w-[310px] rounded-full border border-[#287dff]/20 sm:h-[420px] sm:w-[420px]" />
          <div className="dc-orbit absolute h-[360px] w-[360px] rounded-full border border-dashed border-[#8a62ff]/25 sm:h-[490px] sm:w-[490px]" />
          <div className="absolute h-[270px] w-[270px] rounded-full bg-[#075BFF]/20 blur-[90px] sm:h-[350px] sm:w-[350px]" />
          <div className="dc-float relative z-10 flex h-[300px] w-[300px] items-center justify-center sm:h-[430px] sm:w-[430px]">
            <img src="/dari-community-logo.webp" alt="لوگوی سه‌بعدی دری کامیونیتی" className="dc-glow h-full w-full object-contain drop-shadow-[0_0_38px_rgba(0,105,255,.3)]" />
          </div>
          <div className="absolute right-0 top-[18%] rounded-xl border border-white/10 bg-[#111222]/80 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] tracking-[.18em] text-[#77778F]" dir="ltr">OPEN SOURCE</p>
            <p className="mt-1 text-xs font-bold text-white">آزاد برای ساختن</p>
          </div>
          <div className="absolute bottom-[13%] left-0 rounded-xl border border-[#8b65ff]/20 bg-[#111222]/85 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="text-[9px] tracking-[.18em] text-[#8c7bcb]" dir="ltr">BUILT FOR COMMUNITY</p>
            <p className="mt-1 text-xs font-bold text-white">از جامعه، برای جامعه</p>
          </div>
        </div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[.25em] text-[#686880]" aria-label="رفتن به بخش بعدی">
        <span>SCROLL TO EXPLORE</span><span className="dc-scroll text-[#00D9FF]"><Icon name="arrow-down" className="h-5 w-5" /></span>
      </a>
    </section>
  );
}
