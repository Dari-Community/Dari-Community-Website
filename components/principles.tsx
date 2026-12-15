import { SectionHeading } from "@/components/section-heading";
import { Icon, type IconName } from "@/components/icon";
import type { Dictionary } from "@/dictionaries/fa";

const icons: IconName[] = ["arrow-up-right", "command", "target", "sparkle", "bolt"];

export function Principles({ t }: { t: Dictionary }) {
  const p = t.principles;
  return (
    <section id="principles" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="PRINCIPLES" title={p.title} description={p.description} />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {p.items.map((item, i) => (
            <article key={item.title} className="lc-card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-(--ruby)/15 text-(--accent)"><Icon name={icons[i]} className="h-5 w-5" /></span>
              <h3 className="mt-4 text-sm font-extrabold">{item.title}</h3>
              <p className="mt-2 text-xs leading-7 text-(--muted)">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
