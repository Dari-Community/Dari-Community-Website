'use client'

import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n-provider";

type Theme = "dark" | "light";

/**
 * Day/night switch: a tiny sky with stars or clouds, and a sun that becomes a moon.
 * The new theme sweeps across the page as a growing circle from the switch.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("dc-theme", next); } catch {}
      setTheme(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) { apply(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.documentElement.classList.add("dc-theme-switching");
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      ).finished.finally(() => document.documentElement.classList.remove("dc-theme-switching"));
    }).catch(() => document.documentElement.classList.remove("dc-theme-switching"));
  };

  const light = theme === "light";
  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={light}
      aria-label={light ? t.nav.toDark : t.nav.toLight}
      data-state={theme}
      dir="ltr"
      className={`dc-sky relative h-9 w-[68px] shrink-0 overflow-hidden rounded-full ${className}`}
    >
      <span className="dc-sky-stars" />
      <span className="dc-sky-cloud dc-sky-cloud-1" />
      <span className="dc-sky-cloud dc-sky-cloud-2" />
      <span className="dc-orb">
        <span className="dc-orb-crater dc-orb-crater-1" />
        <span className="dc-orb-crater dc-orb-crater-2" />
        <span className="dc-orb-crater dc-orb-crater-3" />
      </span>
    </button>
  );
}
