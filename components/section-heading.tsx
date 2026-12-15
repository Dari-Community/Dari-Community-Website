type SectionHeadingProps = { eyebrow: string; title: string; description?: string; align?: "start" | "center" };

export function SectionHeading({ eyebrow, title, description, align = "start" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="lc-eyebrow" dir="ltr">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black leading-[1.6] tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-sm leading-8 text-(--muted)">{description}</p>}
    </div>
  );
}
