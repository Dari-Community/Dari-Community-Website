import { Icon } from "@/components/icon";
import { BgScene } from "@/components/bg-scene";
const contributionWays = ["پیشنهاد ایده و نیازهای واقعی", "گزارش خطا و ارائه بازخورد", "کمک در کدنویسی و طراحی", "بهبود مستندات و آموزش", "اشتراک دانش و معرفی پروژه‌ها"];

export function JoinCommunity() {
  return (
    <section id="contribute" className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
      <div className="dc-noise relative isolate mx-auto max-w-7xl overflow-hidden dc-border-run rounded-[2rem] border border-[#4269ff]/25 bg-[#0B0B18]/80 px-6 py-12 sm:px-12 lg:px-16">
        <BgScene variant="network" className="dc-net -z-10" />
        <div className="dc-aurora absolute -left-20 -top-32 -z-10 h-96 w-96 rounded-full bg-[#792BFF]/20 blur-[110px]" />
        <div className="dc-aurora dc-aurora-2 absolute -right-20 -bottom-40 -z-10 h-96 w-96 rounded-full bg-[#075BFF]/20 blur-[110px]" />
        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="text-[10px] font-extrabold tracking-[.22em] text-[#65E8FF]">05 / JOIN THE MOVEMENT</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-black leading-[1.65] sm:text-4xl">تکنولوژی آینده را <span className="dc-gradient-text">با هم می‌سازیم.</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#A5A5BC]">برای مشارکت لازم نیست حتماً برنامه‌نویس باشید. یک پیشنهاد خوب، یک گزارش دقیق یا رساندن این پروژه‌ها به دست فردی دیگر هم ارزشمند است.</p>
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer" data-magnetic className="dc-button dc-shine dc-cta-glow relative mt-8 inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-7 py-4 text-sm font-extrabold text-white">
              به دری کامیونیتی بپیوندید <Icon name="arrow-up-right" />
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#070711]/70 p-6 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-bold text-[#77778F]">هر مشارکتی می‌تواند نقطه شروع باشد</p>
            <ul className="mt-6 space-y-4">
              {contributionWays.map((way, i) => (
                <li key={way} className="flex items-center gap-3 text-xs font-semibold text-[#D6D6E5]">
                  <span className="grid h-6 w-6 place-items-center rounded-lg border border-[#00D9FF]/20 bg-[#00D9FF]/[.08] font-mono text-[9px] text-[#65E8FF]">{i + 1}</span>
                  {way}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
