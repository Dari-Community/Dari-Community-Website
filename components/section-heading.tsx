type SectionHeadingProps = { eyebrow: string; title: string; description?: string; align?: "right" | "center" };

export function SectionHeading({ eyebrow, title, description, align = "right" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-[10px] font-extrabold tracking-[.24em] text-[#51DFFF]">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-black leading-[1.6] tracking-tight text-[#F5F5FF] sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-8 text-[#9292AA]">{description}</p>}
    </div>
  );
}
