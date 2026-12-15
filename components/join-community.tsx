import { Icon } from "@/components/icon";
import type { Dictionary } from "@/dictionaries/fa";
import { GITHUB } from "@/lib/site";

export function JoinCommunity({ t }: { t: Dictionary }) {
  const j = t.join;
  return (
    <section id="contribute" className="px-5 pb-20 sm:px-8 sm:pb-24">
      <div className="relative isolate mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2rem] bg-linear-to-br from-(--ruby) to-(--ruby-deep) px-6 py-12 text-white sm:px-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div>
          <h2 className="text-3xl font-black leading-[1.6] sm:text-4xl">{j.titleA} {j.titleB}</h2>
          <p className="mt-4 max-w-xl text-sm leading-8 text-white/85">{j.text}</p>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="lc-btn mt-7 bg-white text-[#7d0a1f] shadow-lg">{j.cta} <Icon name="arrow-up-right" /></a>
        </div>
        <ul className="space-y-3 rounded-2xl bg-black/20 p-6 backdrop-blur">
          <li className="text-xs font-bold text-white/70">{j.listTitle}</li>
          {j.ways.map((way) => (
            <li key={way} className="flex items-center gap-3 text-sm font-semibold"><Icon name="check" className="h-4 w-4 text-white/80" />{way}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
