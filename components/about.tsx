import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/dictionaries/fa";

export function About({ t }: { t: Dictionary }) {
  const a = t.about;
  return (
    <section id="about" className="border-y border-(--line) bg-(--surface-2) py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <SectionHeading eyebrow="ABOUT" title={a.title} description={a.description} />
        <ul className="grid content-center gap-3 sm:grid-cols-2">
          {a.mission.map((item, i) => (
            <li key={item} className="lc-card flex items-start gap-3 p-5">
              <span className="font-mono text-xs font-bold text-(--accent)">0{i + 1}</span>
              <p className="text-sm font-semibold leading-7">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
