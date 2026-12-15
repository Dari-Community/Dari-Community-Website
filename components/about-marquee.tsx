const styles = ["outline", "soft", "outline"] as const;

/** Slow, giant words drifting behind the About section. Decorative only. */
export function AboutMarquee({ rows }: { rows: string[][] }) {
  return (
    <div aria-hidden="true" className="dc-about-marquee pointer-events-none absolute inset-0 -z-10 flex flex-col justify-center gap-6 sm:gap-10" dir="ltr">
      {rows.map((words, i) => (
        <div key={i} className="flex overflow-hidden">
          {[0, 1].map((copy) => (
            <div key={copy} className={`dc-about-track flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16 ${i % 2 ? "dc-about-rev" : ""}`} style={{ animationDuration: `${48 + i * 14}s` }}>
              {words.map((w) => (
                <span key={w} className={`dc-about-word whitespace-nowrap font-black leading-none ${styles[i % 3] === "soft" ? "dc-about-soft" : ""}`}>
                  {w}<span className="dc-about-star mx-6 sm:mx-10">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
