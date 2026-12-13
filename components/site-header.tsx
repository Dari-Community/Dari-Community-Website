'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "خانه", en: "HOME", href: "/" },
  { label: "ایده‌ها", en: "IDEAS", href: "/ideas" },
  { label: "درباره ما", en: "ABOUT", href: "/#about" },
  { label: "پروژه‌ها", en: "PROJECTS", href: "/#ecosystem" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header data-scrolled={scrolled ? "1" : "0"} className="dc-header sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <div className="dc-header-bar mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/[.09] bg-[#0b0b16]/75 px-3 py-2.5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-5 sm:py-3">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Dari Community - خانه" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dari-community-logo.webp" alt="Dari Community" className="dc-header-logo h-9 w-9 object-contain sm:h-10 sm:w-10" />
            <span className="text-sm font-extrabold tracking-tight sm:text-base" dir="ltr">Dari Community</span>
          </Link>

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 rounded-xl border border-white/[.06] bg-white/[.03] p-1 lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="dc-navlink rounded-lg px-4 py-2 text-xs font-semibold text-[#A5A5BC] transition hover:text-white">{item.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer"
              className="dc-button dc-shine relative hidden items-center gap-2 overflow-hidden rounded-xl border border-[#287dff]/40 bg-[#075BFF]/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#075BFF]/20 sm:inline-flex">
              <span>گیت‌هاب</span><Icon name="arrow-up-right" />
            </a>
            <button type="button" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} aria-controls="dc-mobile-menu"
              onClick={() => setOpen((v) => !v)} data-open={open ? "1" : "0"}
              className="dc-burger relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[.04] lg:hidden">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="dc-mobile-menu" data-open={open ? "1" : "0"} aria-hidden={!open} className="dc-menu fixed inset-0 z-40 lg:hidden" dir="rtl">
        <div className="dc-menu-bg absolute inset-0 bg-[#050509]" onClick={() => setOpen(false)} />
        <div className="dc-menu-orb absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#792BFF]/20 blur-[80px]" />
        <div className="dc-menu-orb absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#075BFF]/20 blur-[80px]" />
        <nav aria-label="ناوبری موبایل" className="relative flex h-full flex-col px-6 pb-10 pt-28">
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li key={item.href} className="dc-menu-item" style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}>
                <Link href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                  className="group flex items-baseline justify-between border-b border-white/[.08] py-5">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#55DFFF]">0{i + 1}</span>
                    <span className="text-3xl font-black text-white transition group-active:translate-x-[-6px]">{item.label}</span>
                  </span>
                  <span className="text-[10px] font-bold tracking-[.25em] text-[#606078]" dir="ltr">{item.en}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="dc-menu-item mt-auto" style={{ transitionDelay: open ? "420ms" : "0ms" }}>
            <a href="https://github.com/Dari-Community" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}
              className="dc-button dc-shine dc-cta-glow relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-l from-[#075BFF] to-[#792BFF] px-6 py-4 text-sm font-extrabold text-white">
              به دری کامیونیتی بپیوندید <Icon name="arrow-up-right" />
            </a>
            <p className="mt-5 text-center text-[11px] text-[#606078]">ابزار و منابع آزاد به زبان‌های دری و پشتو</p>
          </div>
        </nav>
      </div>
    </>
  );
}
