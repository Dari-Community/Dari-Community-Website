import { Icon } from "@/components/icon";
import { BgScene } from "@/components/bg-scene";
import type { Dictionary } from "@/dictionaries/fa";

export function JoinCommunity({ t }: { t: Dictionary }) {
  const j = t.join;
  return (
    <section id="contribute" className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
      <div className="dc-noise relative isolate mx-auto max-w-7xl overflow-hidden dc-border-run rounded-[2rem] border border-[#fa4663]/25 bg-[#180B0D]/80 px-6 py-12 sm:px-12 lg:px-16">
        <BgScene variant="network" className="dc-net -z-10" />
        <div className="dc-aurora absolute -left-20 -top-32 -z-10 h-96 w-96 rounded-full bg-[#7D0A24]/20 blur-[110px]" />
        <div className="dc-aurora dc-aurora-2 absolute -right-20 -bottom-40 -z-10 h-96 w-96 rounded-full bg-[#C8102E]/20 blur-[110px]" />
        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="text-[10px] font-extrabold tracking-[.22em] text-[#FB616D]">05 / JOIN THE MOVEMENT</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-black leading-[1.65] sm:text-4xl">{j.titleA} <span className="dc-gradient-text">{j.titleB}</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-9 text-[#BCA5A9]">{j.text}</p>
            <a href="https://github.com/Laal-Community" target="_blank" rel="noreferrer" data-magnetic className="dc-button dc-shine dc-cta-glow relative mt-8 inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-l from-[#C8102E] to-[#7D0A24] px-7 py-4 text-sm font-extrabold text-white">
              {j.cta} <Icon name="arrow-up-right" />
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#110709]/70 p-6 backdrop-blur-xl sm:p-8">
            <p className="text-xs font-bold text-[#8F777C]">{j.listTitle}</p>
            <ul className="mt-6 space-y-4">
              {j.ways.map((way, i) => (
                <li key={way} className="flex items-center gap-3 text-xs font-semibold text-[#E5D6D9]">
                  <span className="grid h-6 w-6 place-items-center rounded-lg border border-[#FF3B5C]/20 bg-[#FF3B5C]/[.08] font-mono text-[9px] text-[#FB616D]">{i + 1}</span>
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
