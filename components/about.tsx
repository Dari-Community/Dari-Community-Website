import { SectionHeading } from "@/components/section-heading";
import { AboutMarquee } from "@/components/about-marquee";
import type { Dictionary } from "@/dictionaries/fa";

export function About({ t }: { t: Dictionary }) {
  const a = t.about;
  return (
    <section id="about" className="relative isolate overflow-hidden border-y border-white/[.06] bg-[#14090b] py-24 sm:py-32">
      <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-l from-transparent to-[#2a1015]/40" />
      <AboutMarquee rows={a.marquee} />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-10">
        <SectionHeading eyebrow="01 / ABOUT US" title={a.title} description={a.description} />
        <div>
          <p className="text-sm leading-9 text-[#BCA5A9]">
            {a.text}
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {a.mission.map((item, i) => (
              <div key={item} className="flex items-start gap-3 border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-[#FB5562]">0{i + 1}</span>
                <p className="text-xs font-semibold leading-7 text-[#E5D6D9]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
