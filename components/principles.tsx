import { SectionHeading } from "@/components/section-heading";
import { type IconName } from "@/components/icon";
import { PrinciplesDeck } from "@/components/principles-deck";
import type { Dictionary } from "@/dictionaries/fa";

export type Principle = { n: string; title: string; en: string; text: string; icon: IconName };

const meta: Omit<Principle, "title" | "text">[] = [
  { n: "01", en: "START SIMPLE", icon: "arrow-up-right" },
  { n: "02", en: "OPEN BY DEFAULT", icon: "command" },
  { n: "03", en: "REAL PROBLEMS", icon: "target" },
  { n: "04", en: "COMMUNITY DRIVEN", icon: "sparkle" },
  { n: "05", en: "LOCAL FIRST", icon: "bolt" },
];

export function Principles({ t }: { t: Dictionary }) {
  const p = t.principles;
  const principles: Principle[] = meta.map((m, i) => ({ ...m, ...p.items[i] }));
  return (
    <section id="principles" className="relative">
      <PrinciplesDeck principles={principles}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="02 / OUR PRINCIPLES" title={p.title} description={p.description} />
          <p className="hidden max-w-xs text-xs leading-7 text-[#77778F] md:block">{p.note}</p>
        </div>
      </PrinciplesDeck>
    </section>
  );
}
