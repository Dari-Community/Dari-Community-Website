import { Suspense } from "react";
import { CurrentYear } from "./current-year";
import type { Dictionary } from "@/dictionaries/fa";
import { localePath, type Locale } from "@/lib/i18n";
import { GITHUB, LOGO } from "@/lib/site";

export function SiteFooter({ t, lang }: { t: Dictionary; lang: Locale }) {
  const f = t.footer;
  const L = f.links;
  const links: [string, string][] = [
    [L.about, localePath(lang, "/#about")],
    [L.principles, localePath(lang, "/#principles")],
    [L.ecosystem, localePath(lang, "/#ecosystem")],
    [L.ideas, localePath(lang, "/ideas")],
    [L.contribute, localePath(lang, "/#contribute")],
    [L.github, GITHUB],
  ];
  return (
    <footer className="border-t border-(--line) bg-(--surface-2)">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" width={24} height={50} className="h-12 w-auto" />
          <div>
            <p className="font-extrabold">{t.meta.title.split(" | ")[lang === "en" ? 0 : 1]}</p>
            <p className="mt-1 text-xs text-(--faint)">{f.tagline}</p>
          </div>
        </div>
        <nav aria-label={f.explore}>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-(--muted)">
            {links.map(([l, h]) => (
              <li key={l + h}><a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:text-(--accent)">{l}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-(--line) py-5 text-center text-[11px] text-(--faint)">
        © <Suspense fallback={null}><CurrentYear /></Suspense> Laal Community · {f.rights}
      </p>
    </footer>
  );
}
