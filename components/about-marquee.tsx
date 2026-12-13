const rows = [
  { words: ["دری", "پښتو", "متن‌باز", "جامعه", "افغانستان", "یادگیری", "همکاری"], dir: "a", style: "outline" },
  { words: ["OPEN SOURCE", "DARI", "PASHTO", "COMMUNITY", "BUILD TOGETHER", "LOCAL FIRST"], dir: "b", style: "soft" },
  { words: ["ابزار آزاد", "دیتاست باز", "زبان ما", "تکنولوژی برای همه", "ساختن با هم"], dir: "a", style: "outline" },
] as const;

/** Slow, giant words drifting behind the About section. Decorative only. */
export function AboutMarquee() {
  return (
    <div aria-hidden="true" className="dc-about-marquee pointer-events-none absolute inset-0 -z-10 flex flex-col justify-center gap-6 sm:gap-10" dir="ltr">
      {rows.map((row, i) => (
        <div key={i} className="flex overflow-hidden">
          {[0, 1].map((copy) => (
            <div key={copy} className={`dc-about-track flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16 ${row.dir === "b" ? "dc-about-rev" : ""}`} style={{ animationDuration: `${48 + i * 14}s` }}>
              {row.words.map((w) => (
                <span key={w} className={`dc-about-word whitespace-nowrap font-black leading-none ${row.style === "soft" ? "dc-about-soft" : ""}`}>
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
