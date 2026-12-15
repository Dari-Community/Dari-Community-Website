'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { ThemeToggle } from "@/components/theme-toggle";
import { useI18n } from "@/components/i18n-provider";
import { LanguageSegments, LanguageSwitcher } from "@/components/language-switcher";
import { GITHUB, LOGO } from "@/lib/site";

export function SiteHeader() {
  const { t, href, lang } = useI18n();
  const n = t.nav;
  const items = [
    { label: n.home, href: href("/") },
    { label: n.about, href: href("/#about") },
    { label: n.projects, href: href("/#ecosystem") },
    { label: n.ideas, href: href("/ideas") },
  ];
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const name = lang === "en" ? "Laal Community" : t.meta.title.split(" | ")[1];

  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--bg)/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={href("/")} className="flex items-center gap-2.5" aria-label={n.homeAria}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="" width={20} height={42} className="h-10 w-auto" />
          <span className="text-base font-black">{name}</span>
        </Link>

        <nav aria-label={n.mainNav} className="hidden items-center gap-1 lg:flex">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="rounded-lg px-3.5 py-2 text-sm font-semibold text-(--muted) transition hover:text-(--accent)">{i.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href={GITHUB} target="_blank" rel="noreferrer" className="lc-btn lc-btn-primary hidden !px-4 !py-2.5 text-xs sm:inline-flex">{n.github} <Icon name="arrow-up-right" /></a>
          <button type="button" aria-label={open ? n.closeMenu : n.openMenu} aria-expanded={open} aria-controls="lc-mobile-menu" onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-(--line) bg-(--chip) lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="lc-mobile-menu" aria-label={n.mobileNav} className="border-t border-(--line) bg-(--bg) px-5 pb-6 pt-2 lg:hidden">
          <ul>
            {items.map((i) => (
              <li key={i.href}><Link href={i.href} onClick={() => setOpen(false)} className="block border-b border-(--line) py-3.5 text-lg font-bold">{i.label}</Link></li>
            ))}
          </ul>
          <div className="mt-5"><LanguageSegments tabIndex={0} /></div>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="lc-btn lc-btn-primary mt-5 w-full">{n.join} <Icon name="arrow-up-right" /></a>
        </nav>
      )}
    </header>
  );
}
