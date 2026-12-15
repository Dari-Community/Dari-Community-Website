'use client'

import { useI18n } from "@/components/i18n-provider";

/** Sun in dark mode, moon in light mode. The icon follows html[data-theme] through CSS, so there is no state to sync. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("dc-theme", next); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label={`${t.nav.toLight} / ${t.nav.toDark}`}
      className={`lc-theme grid h-10 w-10 place-items-center rounded-xl border border-(--line) bg-(--chip) text-(--muted) transition hover:text-(--accent) ${className}`}>
      <svg viewBox="0 0 24 24" className="lc-sun h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg viewBox="0 0 24 24" className="lc-moon h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
